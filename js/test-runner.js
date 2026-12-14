/* Practice test runner: timed / untimed / study mode, flag for review, question navigator, review screen,
   locked sections (like the Math test's no-calculator part), tools, auto-save + resume, and scoring. */
(function () {
  'use strict';
  const GED = window.GED;
  const h = GED.h;
  const Store = GED.store;

  // Flatten a test into an ordered list of items with part info.
  GED.flattenTest = function (test) {
    const out = [];
    test.parts.forEach(function (p, pi) {
      if (p.essay) { out.push({ essay: p.essay, part: pi, id: p.essay.essayTask ? p.essay.id : test.id + '-essay-' + pi }); return; }
      p.items.forEach(function (q, qi) {
        if (!q.id) q.id = test.id + '-' + pi + '-' + qi;
        if (q.stim && test.stimuli && !q.stimulus) q.stimulus = test.stimuli[q.stim];
        out.push({ q: q, part: pi, id: q.id });
      });
    });
    return out;
  };

  // Assign IDs in published order first. Shuffle whole passage groups within
  // each part so section rules, essay placement and answer keys stay intact.
  function shuffledItems(items) {
    const parts = new Map();
    for (const item of items) {
      if (!parts.has(item.part)) parts.set(item.part, new Map());
      const groups = parts.get(item.part);
      const key = item.q?.stim || item.q?.stimulus || item;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return Array.from(parts.values()).flatMap(groups => GED.shuffle([...groups.values()]).flat());
  }

  function savedItems(items, order) {
    // Attempts saved before shuffling used the published order.
    if (!Array.isArray(order) || order.length !== items.length || new Set(order).size !== items.length) return items;
    const byId = new Map(items.map(item => [item.id, item]));
    const ordered = order.map(id => byId.get(id));
    return ordered.every((item, i) => item?.part === items[i].part) ? ordered : items;
  }

  GED.scoreTest = function (test, responses) {
    const items = GED.flattenTest(test);
    let score = 0, max = 0;
    const byArea = {};
    const detail = [];
    items.forEach(function (it) {
      if (it.essay) return;
      const g = GED.grade(it.q, responses[it.id]);
      score += g.score; max += g.max;
      const area = it.q.area || 'General';
      const a = byArea[area] || (byArea[area] = { score: 0, max: 0 });
      a.score += g.score; a.max += g.max;
      detail.push({ id: it.id, score: g.score, max: g.max, correct: g.correct });
    });
    const pct = max ? score / max : 0;
    return { score: Math.round(score * 100) / 100, max: max, pct: pct, byArea: byArea, detail: detail };
  };

  GED.attemptLabel = function (a) {
    return (a.mode === 'study' ? 'Study practice' : a.mode === 'timed' ? 'Timed practice' : 'Untimed practice') +
      ' · ' + a.score + '/' + a.max + ' points · ' + GED.fmtTime(a.elapsed);
  };
  GED.attemptContext = function (a) {
    const exposure = a.repeated == null ? 'Prior exposure unknown' :
      (a.repeatForm ? 'Repeated test · ' : '') + a.repeated + ' previously seen';
    const help = a.mode === 'study' ? (a.checked == null ? 'Checks unknown' : a.checked + (a.checked === 1 ? ' answer' : ' answers') + ' checked during practice · ' + (a.hints || 0) + ' hints used') : 'Feedback after submission';
    return exposure + ' · ' + help + (a.skips == null ? '' : ' · ' + a.skips + ' skipped');
  };

  // A saved test can also be discarded from the resume screen, without starting its clock.
  GED.promptTestExit = function (test, state, stop) {
    const buttons = [{ label: stop ? 'Keep working' : 'Keep test', primary: true }];
    if (stop) buttons.push({ label: 'Save and exit', onclick: function () {
      // Normal route cleanup saves the attempt for later.
      location.hash = '#/tests';
    } });
    buttons.push({ label: 'Discard test', danger: true, onclick: function () {
      // Stop autosave before clearing the draft, including the save on route change.
      if (stop) stop();
      if (Store.getInProgress(test.id) === state) Store.clearInProgress(test.id);
      location.hash = '#/tests';
    } });
    return GED.modal(stop ? 'Exit this test?' : 'Discard this test?', h('div',
      stop ? h('p', 'Save and exit to pause the test and resume later.') : null,
      h('p', 'If you discard this test, you can’t resume it or get a score. Your previous results and review deck stay the same.')), buttons);
  };

  GED.runTest = function (container, test, mode, resume) {
    const published = GED.flattenTest(test);
    const items = test.form ? published : resume ? savedItems(published, resume.order) : shuffledItems(published);
    const state = resume || {
      mode: mode, idx: 0, responses: {}, flags: {}, elapsed: 0, startedAt: Date.now(), lockedPart: -1, checked: {}
    };
    state.form = test.form;
    state.partTime ??= 0;
    state.order = items.map(item => item.id);
    mode = state.mode;
    if (!state.seenBefore) {
      state.seenBefore = {};
      const prior = Store.attempts(test.id);
      items.forEach(it => {
        state.seenBefore[it.id] = Store.seen(it.id) || prior.some(a => a.responses?.[it.id] != null);
      });
    }
    state.hints = state.hints || {};
    const timed = mode === 'timed';
    const sectional = test.form && test.subject === 'rla';
    const remaining = () => sectional ? currentPart().minutes*60-state.partTime : (test.work || test.minutes)*60-state.elapsed;
    const shell = () => container.querySelector('.test-shell');
    let closePrompt;
    function transition(next) {
      const pause = timed && test.form && currentPart().pause;
      state.lockedPart = partOf(state.idx);
      state.idx = next;
      state.partTime = 0;
      state.breakLeft = pause ? pause*60 : 0;
      showingReview = false;
      lastTick = Date.now();
      render();
      save();
    }
    function continueTest() {
      state.breakLeft=0;
      lastTick=Date.now();
      render();
      save();
    }
    let tickTimer = null;
    let lastTick = Date.now();
    let showingReview = false;
    let finished = false;
    let hideTimer = false;

    const save = function () { if (!finished) Store.saveInProgress(test.id, state); };

    const timerEl = h('span.timer');
    const counter = h('span.q-counter');
    const toolbar = h('div.test-tools');
    const header = h('div.test-header',
      h('div.test-title', h('strong', GED.subjectIcon(GED.subject(test.subject)), test.title), h('span.mode-pill', { text: mode === 'timed' ? 'Timed' : mode === 'study' ? 'Study mode' : 'Untimed' })),
      toolbar,
      h('div.test-meta', counter,
        h('button.timer-btn', { type: 'button', title: 'Hide or show the timer', onclick: function () { hideTimer = !hideTimer; renderTimer(); } }, timerEl),
        h('button.tool-btn', { type: 'button', onclick: function () {
          closePrompt = GED.promptTestExit(test, state, stop);
        } }, 'Exit test')));
    const stage = h('div.test-stage');
    const navPrev = h('button.btn', { type: 'button', onclick: function () { go(state.idx - 1); } }, '‹ Previous');
    const navNext = h('button.btn.btn-primary', { type: 'button', onclick: function () { go(state.idx + 1); } }, 'Next ›');
    const flagBtn = h('button.btn.btn-ghost.flag-btn', { type: 'button', onclick: function () {
      const id = items[state.idx].id; state.flags[id] = !state.flags[id]; save(); renderNav();
    } }, '⚑ Flag for review');
    const reviewBtn = h('button.btn.btn-ghost', { type: 'button', onclick: function () { showReview(); } }, test.form ? 'Review section' : 'Review all');
    const footer = h('div.test-footer', navPrev, flagBtn, reviewBtn, h('span.spacer'), navNext);
    const navGrid = h('div.q-navgrid', { 'aria-label': 'Question navigator' });

    container.innerHTML = '';
    container.appendChild(h('div.test-shell', header, h('div.test-body', stage, h('aside.test-side', h('div.side-title', 'Questions'), navGrid, h('div.nav-legend',
      h('span', h('i.lg.answered'), 'Answered'), h('span', h('i.lg.flagged'), 'Flagged'), h('span', h('i.lg'), 'Blank')))), footer));

    function label(it,i) {
      return it.essay ? 'Essay' : String(i+1-(test.subject==='rla' && test.form && it.part===2 ? 1 : 0));
    }
    function partOf(i) { return items[i] ? items[i].part : -1; }
    function partLocked(pi) { return pi <= state.lockedPart; }
    function currentPart() { return test.parts[partOf(state.idx)]; }

    function renderTools() {
      toolbar.innerHTML = '';
      const p = currentPart() || {};
      const t = test.tools || {};
      if (t.calculator && p.calculator !== false) {
        toolbar.appendChild(h('button.tool-btn', { type: 'button', onclick: GED.openCalculator }, '🖩 Calculator'));
        toolbar.appendChild(h('button.tool-btn', { type: 'button', onclick: GED.openCalcReference }, 'Calculator help'));
      }
      if (t.formulas) toolbar.appendChild(h('button.tool-btn', { type: 'button', onclick: GED.openFormulaSheet }, '📐 Formula sheet'));
      if (t.symbols) toolbar.appendChild(h('button.tool-btn', { type: 'button', onclick: GED.openSymbols }, 'Σ Symbols'));
      if (t.calculator && p.calculator === false) toolbar.appendChild(h('span.tool-note', 'No calculator in this part'));
    }

    function renderTimer() {
      if (hideTimer) { timerEl.textContent = 'Show time'; return; }
      if (state.breakLeft) { timerEl.textContent = 'Break · '+GED.fmtTime(state.breakLeft); return; }
      if (timed) {
        const left = Math.max(0,remaining());
        timerEl.textContent = '⏱ ' + GED.fmtTime(left) + ' left';
        timerEl.classList.toggle('low', left <= 300);
      } else timerEl.textContent = '⏱ ' + GED.fmtTime(state.elapsed);
    }

    function tick() {
      const now = Date.now();
      const d = Math.max(0,(now - lastTick) / 1000);
      lastTick = now;
      if (finished) return;
      if (state.breakLeft) {
        state.breakLeft=Math.max(0,state.breakLeft-d);
        if (!state.breakLeft) continueTest();
        else { renderTimer(); save(); }
        return;
      }
      const spent=timed ? Math.min(d,Math.max(0,remaining())) : d;
      state.elapsed+=spent; state.partTime+=spent;
      renderTimer();
      if (timed && remaining() <= 0) {
        closePrompt?.();
        if (sectional && partOf(state.idx)<test.parts.length-1) {
          transition(items.findIndex(it=>it.part===partOf(state.idx)+1));
          return;
        }
        GED.modal('Time is up', h('p', 'Your practice time has ended. Your answers have been submitted.'), [{ label: 'See my results', primary: true }]);
        submit();
        return;
      }
      if (Math.floor(state.elapsed) % 5 === 0) save();
    }

    function renderNav() {
      navGrid.innerHTML = '';
      let lastPart = -1;
      items.forEach(function (it, i) {
        if (it.part !== lastPart && test.parts.length > 1) {
          lastPart = it.part;
          navGrid.appendChild(h('div.nav-part', test.parts[it.part].title + (partLocked(it.part) ? ' (closed)' : '')));
        }
        const answered = it.essay ? !!(state.responses[it.id] && state.responses[it.id].trim()) : GED.isAnswered(it.q, state.responses[it.id]);
        const b = h('button.nav-cell', { type: 'button', disabled: partLocked(it.part) || (sectional && it.part > partOf(state.idx)+1), onclick: function () { go(i); } }, label(it,i));
        if (answered) b.classList.add('answered');
        if (state.flags[it.id]) b.classList.add('flagged');
        if (i === state.idx && !showingReview) b.classList.add('current');
        navGrid.appendChild(b);
      });
      flagBtn.classList.toggle('on', !!state.flags[items[state.idx] && items[state.idx].id]);
    }

    function go(i) {
      if (i < 0 || i >= items.length) {
        if (i >= items.length) showReview();
        return;
      }
      const from = partOf(state.idx), to = partOf(i);
      if (state.breakLeft || finished || partLocked(to) || (sectional && to>from+1)) return;
      if (to > from && test.parts[from].lockOnLeave) {
        closePrompt=GED.modal('Leave ' + test.parts[from].title + '?',h('p','You cannot return to this section. Check your answers before continuing.'),[
          {label:'Cancel'}, {label:'Continue',primary:true,onclick:()=>transition(i)}
        ]);
        return;
      }
      state.idx = i; showingReview = false; save(); render();
    }

    function render() {
      GED.closeTools();
      stage.scrollTop=0;
      window.scrollTo(0,0);
      renderTimer();
      shell().querySelector('.test-side').hidden=!!state.breakLeft;
      if(state.breakLeft){
        toolbar.innerHTML='';
        footer.hidden=true;
        navGrid.innerHTML='';
        counter.textContent='Break';
        stage.replaceChildren(h('h2','Take a break'),h('p','The next section starts automatically when the break ends.'),
          h('button.btn.btn-primary',{onclick:continueTest},'Start next section'));
        return;
      }
      renderTools();
      renderNav();
      const it = items[state.idx];
      counter.textContent = it.essay ? 'Extended response' :
        'Question ' + label(it,state.idx) + ' of ' + (test.count || items.length);
      navPrev.disabled = state.idx === 0 || partLocked(partOf(state.idx - 1));
      navNext.textContent = state.idx === items.length - 1 ? 'Review & submit ›' : 'Next ›';
      footer.hidden = false;
      stage.innerHTML = '';
      const p = test.parts[it.part];
      if (p.note && (state.idx === 0 || partOf(state.idx - 1) !== it.part)) stage.appendChild(h('div.part-note', { html: GED.mdInline('**' + p.title + ':** ' + p.note) }));

      if (it.essay) {
        stage.appendChild(GED.renderEssayEditor(it.essay, state.responses[it.id] || '', function (txt) {
          if (txt.trim()) Store.testActivity();
          state.responses[it.id] = txt; save(); renderNav();
        }));
        return;
      }
      const q = it.q;
      Store.present(q);
      const studyChecked = mode === 'study' && state.checked[it.id];
      const qel = GED.renderQuestion(q, {
        mode: mode === 'study' ? (studyChecked ? 'review' : 'learn') : 'test',
        response: state.responses[it.id],
        hideStimulus: !!q.stimulus,
        onHint: function () { state.hints[it.id] = true; save(); },
        onChange: function (r) {
          if (GED.isAnswered(q, r)) Store.testActivity();
          state.responses[it.id] = r; save(); renderNav();
        },
        onChecked: function (g, r) { state.responses[it.id] = r; state.checked[it.id] = true; save(); renderNav(); }
      });
      if (q.stimulus) {
        stage.appendChild(h('div.split',
          h('div.split-left.prose', { tabindex:0, role:'region', 'aria-label':'Source material', html: GED.md(q.stimulus) }),
          h('div.split-right', qel)));
      } else stage.appendChild(qel);
      stage.scrollTop = 0;
      window.scrollTo(0, 0);
    }

    function showReview() {
      showingReview = true;
      GED.closeTools();
      renderNav();
      footer.hidden = true;
      counter.textContent = 'Review';
      stage.innerHTML = '';
      const visible = test.form ? items.filter(it=>it.part===partOf(state.idx)) : items;
      const unanswered = visible.filter(function (it) { return it.essay ? !(state.responses[it.id] || '').trim() : !GED.isAnswered(it.q, state.responses[it.id]); });
      const flagged = visible.filter(function (it) { return state.flags[it.id]; });
      const list = h('div.review-grid');
      stage.scrollTop=0;
      window.scrollTo(0,0);
      items.forEach(function (it, i) {
        if(test.form && it.part!==partOf(state.idx)) return;
        const ans = it.essay ? !!(state.responses[it.id] || '').trim() : GED.isAnswered(it.q, state.responses[it.id]);
        list.appendChild(h('button.review-row', { type: 'button', disabled: partLocked(it.part), onclick: function () { go(i); } },
          h('span.rr-num', it.essay ? 'Essay' : 'Q' + label(it,i)),
          h('span.rr-status' + (ans ? '.ok' : '.blank'), ans ? 'Answered' : 'Not answered'),
          state.flags[it.id] ? h('span.rr-flag', '⚑ Flagged') : null));
      });
      stage.appendChild(h('div.review-screen',
        h('h2', 'Review your answers'),
        currentPart().essay ? h('p',unanswered.length?'Your essay is blank. Return to the editor to write your response.':'Your essay draft is saved. You can still revise it before continuing.') : h('p', 'Click any question to go back to it. ' + (unanswered.length ? 'You have ' + unanswered.length + ' unanswered question' + (unanswered.length > 1 ? 's' : '') + '. There is no penalty for guessing, so answer every question!' : 'You have answered every question.') + (flagged.length ? ' ' + flagged.length + ' flagged for review.' : '')),
        list,
        h('div.review-actions',
          h('button.btn', { type: 'button', onclick: function () { go(Math.min(state.idx, items.length - 1)); } }, '‹ Back to questions'),
          test.form && partOf(state.idx)<test.parts.length-1
            ? h('button.btn.btn-primary',{onclick:()=>go(items.findIndex(it=>it.part===partOf(state.idx)+1))},'Next section')
            : h('button.btn.btn-primary', { type: 'button', onclick: function () {
              closePrompt=GED.modal('Submit your test?',h('p','You cannot change your answers after submitting.'),[{label:'Cancel'},{label:'Submit test',primary:true,onclick:submit}]);
            } }, 'Submit test'))));
    }

    function stop() {
      finished = true;
      clearInterval(tickTimer);
      GED.closeTools();
    }

    function submit() {
      if (finished) return;
      stop();
      const result = GED.scoreTest(test, state.responses);
      let skips = items.filter(it=>it.essay && !state.responses[it.id]?.trim()).length;
      items.forEach(function (it) {
        if (it.essay) return;
        const response = state.responses[it.id];
        const skipped = !GED.isAnswered(it.q, response);
        if (skipped) skips++;
        const g = GED.grade(it.q, response);
        Store.recordAnswer(it.q, g.correct, 'test:' + test.id, { batch: true, skipped, response, help: !!state.hints[it.id], unseen: skipped && !Store.seen(it.id) });
      });
      Store.clearInProgress(test.id);
      const attemptId = Store.recordAttempt({
        testId: test.id, subject: test.subject, title: test.title, mode: mode,
        startedAt: state.startedAt, finishedAt: Date.now(), elapsed: Math.round(state.elapsed),
        score: result.score, max: result.max, pct: result.pct, byArea: result.byArea,
        form:test.form, repeatForm: test.form ? Store.attempts(test.id).some(a=>a.form?.ids.every(id=>state.order.includes(id))) : Store.attempts(test.id).length > 0, seenBefore: state.seenBefore,
        skips, repeated: Object.values(state.seenBefore).filter(Boolean).length, checked: Object.keys(state.checked).length,
        hints: Object.keys(state.hints).length,
        order: state.order, responses: state.responses, flags: state.flags
      });
      location.hash = '#/results/' + attemptId;
    }

    render();
    save();
    renderTimer();
    tickTimer = setInterval(tick, 1000);
    return function cleanup() { closePrompt?.(); clearInterval(tickTimer); GED.closeTools(); if (!finished) save(); };
  };

  // ---------- results ----------
  GED.renderResults = function (container, attempt, test) {
    const items = test.form ? GED.flattenTest(test) : savedItems(GED.flattenTest(test), attempt.order);
    const areaRows = Object.keys(attempt.byArea || {}).map(function (k) {
      const a = attempt.byArea[k];
      const pct = a.max ? Math.round(a.score / a.max * 100) : 0;
      return h('div.area-row', h('span.area-name', k), h('div.bar', h('div.bar-fill', { style: { width: pct + '%' } })), h('span.area-pct', pct + '%'), h('span.muted.small', a.score + ' / ' + a.max + ' pts'));
    });

    const missedLessons = {};
    items.forEach(function (it) {
      if (it.essay || !it.q.lesson) return;
      const g = GED.grade(it.q, attempt.responses[it.id]);
      if (!g.correct && GED.isAnswered(it.q, attempt.responses[it.id])) missedLessons[it.q.lesson] = (missedLessons[it.q.lesson] || 0) + 1;
    });
    const lessonLinks = Object.keys(missedLessons).sort(function (a, b) { return missedLessons[b] - missedLessons[a]; }).slice(0, 8).map(function (id) {
      const meta = GED.findLessonMeta(id);
      return meta ? h('a.chip', { href: '#/lesson/' + id }, meta.lesson.title + ' (' + missedLessons[id] + ' missed)') : null;
    });

    const qList = h('div.result-list');
    items.forEach(function (it, i) {
      if (it.essay) {
        qList.appendChild(h('div.result-item', h('div.result-head', h('span.rr-num', 'Essay'), h('span.muted', 'Score it yourself with the scoring guide')),
          h('div.essay-result', GED.renderEssayReview(it.essay, attempt.responses[it.id] || '', attempt.id))));
        return;
      }
      const g = GED.grade(it.q, attempt.responses[it.id]);
      const det = h('details.result-item' + (g.correct ? '.ok' : '.bad'),
        h('summary.result-head', h('span.rr-num', 'Q' + (i+1-(test.form && test.subject==='rla' && it.part===2 ? 1 : 0))), h('span.res-mark', !GED.isAnswered(it.q, attempt.responses[it.id]) ? 'Skipped' : g.correct ? '✓' : (g.score > 0 ? '◐' : '✗')),
          h('span.res-stem', stripMd(it.q.stem).slice(0, 110)), h('span.muted.small', g.score + '/' + g.max)));
      det.addEventListener('toggle', function () {
        if (det.open && !det._rendered) {
          det._rendered = true;
          Store.present(it.q);
          if (attempt.seenBefore) det.append(h('p.small.muted', attempt.seenBefore[it.id] ? 'Previously seen' : 'No prior view recorded'));
          det.appendChild(GED.renderQuestion(it.q, { mode: 'review', response: attempt.responses[it.id] }));
          if (it.q.lesson) {
            const meta = GED.findLessonMeta(it.q.lesson);
            if (meta) det.appendChild(h('p.small', h('a', { href: '#/lesson/' + it.q.lesson }, 'Review the lesson: ' + meta.lesson.title + ' →')));
          }
        }
      });
      qList.appendChild(det);
    });

    container.innerHTML = '';
    container.appendChild(h('div.wrap.results',
      h('a.back', { href: '#/tests' }, '‹ Practice tests'),
      h('h1', GED.subjectIcon(GED.subject(test.subject)), test.title + ': Results'),
      h('div.score-hero',
        h('div.score-info',
          h('h2', GED.attemptLabel(attempt)),
          h('p', GED.attemptContext(attempt)),
          h('p.small.muted', 'Use these results to choose your next skill. ', GED.readyLink()),
          h('a.btn.btn-primary', { href: '#/practice/review' }, 'Revisit missed and skipped questions'))),
      areaRows.length ? h('section.card', h('h2', 'How you did by skill area'), areaRows) : null,
      lessonLinks.length ? h('section.card', h('h2', 'Study these next'), h('p.muted', 'Lessons connected to the questions you missed:'), h('div.chips', lessonLinks)) : null,
      h('section', h('h2', 'Every question'), h('p.muted', 'Click a question to see your answer, the correct answer, and the explanation. Missed questions were added to your Review deck.'), qList),
      h('div.review-actions', h('a.btn', { href: '#/test/' + test.id }, test.form ? 'New practice test' : 'Retake this test'), h('a.btn.btn-primary', { href: '#/practice/review' }, 'Open review deck'))));
  };

  function stripMd(s) { const d = document.createElement('div'); d.innerHTML = GED.md(s || ''); return d.textContent.replace(/\s+/g, ' ').trim(); }
  GED.stripMd = stripMd;
})();
