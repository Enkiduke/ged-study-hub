/* Question engine. Renders and grades the item types used on the real GED test:
   - mc        multiple choice (one answer)
   - multi     select all that apply
   - fill      fill-in-the-blank (numbers or words); inline blanks with [[0]], [[1]] in the stem
   - dropdown  drop-down menus inside text: [[0]] in the stem, blanks: [{options:[...], answer: i}]
   - drag      drag-and-drop tiles into boxes (also works with click-to-place)
   - plot      click a point on a coordinate grid
   - hotspot   click a region of a picture/diagram (SVG elements with data-hs="id")

   Modes: 'learn' (Check button + instant feedback), 'test' (silent), 'review' (shows answers). */
(function () {
  'use strict';
  const GED = window.GED;
  const h = GED.h;

  // ---------- normalization / grading ----------
  function normText(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[−–]/g, '-')
      .replace(/[$,\s]/g, '')
      .replace(/[.]$/, '');
  }
  function toNumber(s) {
    let t = String(s == null ? '' : s).trim().replace(/[$,\s]/g, '').replace(/[−–]/g, '-').replace(/%$/, '');
    if (!t) return null;
    // mixed number "2 1/2" -> 2+1/2 (spaces were stripped, so handle "2_1/2" style via original)
    const mixed = String(s).trim().match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
    if (mixed) { const w = parseInt(mixed[1], 10); const f = parseInt(mixed[2], 10) / parseInt(mixed[3], 10); return w < 0 ? w - f : w + f; }
    t = t.replace(/[a-z°]+$/i, ''); // trailing units like "cm", "ft", "°"
    if (!/^[-+]?[\d.]+(\/[\d.]+)?$|^[-+]?[\d.]*π$|^[-+]?[\d.]+e[-+]?\d+$/i.test(t)) return null;
    try { return GED.calc.evaluate(t.replace(/^\+/, '')); } catch (e) { return null; }
  }
  function blankCorrect(blank, val) {
    if (blank.options) return val === blank.answer;
    if (val == null || String(val).trim() === '') return false;
    const answers = Array.isArray(blank.answer) ? blank.answer : [blank.answer];
    for (let i = 0; i < answers.length; i++) {
      const a = answers[i];
      if (typeof a === 'number') {
        const n = toNumber(val);
        if (n != null && Math.abs(n - a) <= (blank.tol != null ? blank.tol : 1e-6 + Math.abs(a) * 1e-9)) return true;
      } else {
        if (normText(val) === normText(a)) return true;
        if (blank.exact) continue;
        const na = toNumber(a), nv = toNumber(val);
        if (na != null && nv != null && Math.abs(na - nv) <= (blank.tol != null ? blank.tol : 1e-9)) return true;
      }
    }
    return false;
  }

  function blanksOf(q) {
    if (q.blanks) return q.blanks;
    if (q.type === 'fill') return [{ answer: q.answer, tol: q.tol, exact: q.exact }];
    return [];
  }

  function sameSet(a, b) {
    a = (a || []).slice().sort(); b = (b || []).slice().sort();
    return a.length === b.length && a.every(function (x, i) { return x === b[i]; });
  }

  // Returns {score, max, correct, parts:[bool]}
  GED.grade = function (q, r) {
    const pts = q.points || 1;
    let parts = [];
    switch (q.type) {
      case 'mc': parts = [r === q.answer]; break;
      case 'multi': {
        const sel = r || [];
        parts = q.choices.map(function (_, i) { return (sel.indexOf(i) >= 0) === (q.answer.indexOf(i) >= 0); });
        // all-or-nothing on a 1-point item; per-choice partial credit if points > 1
        if (pts === 1) parts = [parts.every(Boolean)];
        break;
      }
      case 'fill':
      case 'dropdown': {
        const bl = blanksOf(q); const vals = r || [];
        parts = bl.map(function (b, i) { return blankCorrect(b, vals[i]); });
        break;
      }
      case 'drag': {
        const placed = r || {};
        parts = q.targets.map(function (t, i) {
          const got = placed[i] || [];
          return t.ordered ? JSON.stringify(got) === JSON.stringify(t.answer) : sameSet(got, t.answer);
        });
        break;
      }
      case 'plot': {
        const pts2 = r || [];
        const want = q.answer;
        parts = want.map(function (w) { return pts2.some(function (p) { return p.x === w.x && p.y === w.y; }); });
        if (pts2.length > want.length) parts.push(false);
        break;
      }
      case 'hotspot': {
        const want = Array.isArray(q.answer) ? q.answer : [q.answer];
        const sel = r || [];
        parts = [sameSet(sel, want)];
        break;
      }
      default: parts = [false];
    }
    const nParts = parts.length || 1;
    const correctParts = parts.filter(Boolean).length;
    const max = pts;
    const score = pts === 1 && nParts > 1 ? (correctParts === nParts ? 1 : 0) : Math.round((correctParts / nParts) * pts * 100) / 100;
    return { score: score, max: max, correct: correctParts === nParts, parts: parts };
  };

  GED.isAnswered = function (q, r) {
    if (r == null) return false;
    switch (q.type) {
      case 'mc': return typeof r === 'number';
      case 'multi': return r.length > 0;
      case 'fill': case 'dropdown': return r.some(function (v) { return v != null && String(v).trim() !== ''; });
      case 'drag': return Object.keys(r).some(function (k) { return r[k] && r[k].length; });
      case 'plot': case 'hotspot': return r.length > 0;
      default: return false;
    }
  };

  GED.correctAnswerText = function (q) {
    const L = 'ABCDEFGH';
    switch (q.type) {
      case 'mc': return L[q.answer] + '. ' + stripTags(GED.mdInline(q.choices[q.answer]));
      case 'multi': return q.answer.map(function (i) { return L[i]; }).join(', ');
      case 'fill': case 'dropdown': return blanksOf(q).map(function (b) {
        if (b.options) return b.options[b.answer];
        const a = Array.isArray(b.answer) ? b.answer[0] : b.answer;
        return String(a);
      }).join(' | ');
      case 'plot': return q.answer.map(function (p) { return '(' + p.x + ', ' + p.y + ')'; }).join(', ');
      default: return '';
    }
  };
  function stripTags(s) { const d = document.createElement('div'); d.innerHTML = s; return d.textContent; }

  // ---------- rendering ----------
  let hintId = 0;
  GED.renderHint = function (text, expanded, onOpen) {
    const box = h('div.q-hintbox.prose', {
      id: 'q-hint-' + ++hintId, html: GED.md(text), hidden: !expanded
    });
    const button = h('button.btn.btn-ghost.q-hint-toggle', {
      type: 'button', 'aria-controls': box.id, 'aria-expanded': String(!box.hidden),
      onclick: function () {
        box.hidden = !box.hidden;
        this.setAttribute('aria-expanded', String(!box.hidden));
        if (!box.hidden) onOpen();
      }
    }, 'Hint');
    return { button, box };
  };

  GED.renderQuestion = function (q, opts) {
    opts = opts || {};
    const mode = opts.mode || 'learn';
    let resp = opts.response != null ? JSON.parse(JSON.stringify(opts.response)) : null;
    let locked = mode === 'review';
    const wrap = h('div.q.q-' + q.type);
    const change = function (r) { resp = r; if (opts.onChange) opts.onChange(r); if (checkBtn) checkBtn.disabled = !GED.isAnswered(q, r); };

    if (opts.number) wrap.appendChild(h('div.q-num', opts.numberLabel || ('Question ' + opts.number)));
    if (q.stimulus && !opts.hideStimulus) wrap.appendChild(h('div.q-stimulus.prose', { html: GED.md(q.stimulus) }));

    if (q.illustration) wrap.append(h('div.test-art',{html:q.illustration}));
    const body = h('div.q-body');
    wrap.appendChild(body);
    let widget;

    const stemHTML = function (stem) { return GED.md(stem || ''); };

    if (q.type === 'mc' || q.type === 'multi') {
      body.appendChild(h('div.q-stem.prose', { html: stemHTML(q.stem) }));
      if (q.type === 'multi') body.appendChild(h('div.q-hint-line', 'Select all that apply.'));
      const L = 'ABCDEFGH';
      const list = h('div.choices', { role: q.type === 'mc' ? 'radiogroup' : 'group' });
      const sel = function () { return q.type === 'mc' ? (resp == null ? [] : [resp]) : (resp || []); };
      q.choices.forEach(function (c, i) {
        const btn = h('button.choice', { type: 'button', role: q.type === 'mc' ? 'radio' : 'checkbox', dataset: { i: i } },
          h('span.choice-letter', L[i]), h('span.choice-text', { html: GED.mdInline(c) }));
        btn.addEventListener('click', function () {
          if (locked) return;
          if (q.type === 'mc') change(i);
          else {
            const s = sel().slice(); const k = s.indexOf(i);
            if (k >= 0) s.splice(k, 1); else s.push(i);
            change(s.sort());
          }
          paint();
        });
        list.appendChild(btn);
      });
      const paint = function () {
        const s = sel();
        list.querySelectorAll('.choice').forEach(function (b, i) {
          const on = s.indexOf(i) >= 0;
          b.classList.toggle('selected', on);
          b.setAttribute('aria-checked', on ? 'true' : 'false');
        });
      };
      paint();
      body.appendChild(list);
      widget = {
        reveal: function () {
          const correct = q.type === 'mc' ? [q.answer] : q.answer;
          const s = sel();
          list.querySelectorAll('.choice').forEach(function (b, i) {
            if (correct.indexOf(i) >= 0) b.classList.add('is-correct');
            else if (s.indexOf(i) >= 0) b.classList.add('is-wrong');
            if (q.why && q.why[i]) b.appendChild(h('span.choice-why', { html: GED.mdInline(q.why[i]) }));
          });
        }
      };
    } else if (q.type === 'fill' || q.type === 'dropdown') {
      const bl = blanksOf(q);
      const vals = Array.isArray(resp) ? resp.slice() : bl.map(function () { return q.type === 'dropdown' ? null : ''; });
      const controls = [];
      const makeControl = function (b, i) {
        let el;
        if (b.options) {
          el = h('select.dd-select', { 'aria-label': 'Choice ' + (i + 1) },
            h('option', { value: '' }, 'Select…'),
            b.options.map(function (o, k) { return h('option', { value: k, html: GED.esc(o) }); }));
          if (vals[i] != null) el.value = String(vals[i]);
          el.addEventListener('change', function () { vals[i] = el.value === '' ? null : parseInt(el.value, 10); change(vals.slice()); });
        } else {
          el = h('input.fill-input', { type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Answer ' + (i + 1), placeholder: b.placeholder || '', style: b.width ? { width: b.width } : null });
          el.value = vals[i] || '';
          el.addEventListener('input', function () { vals[i] = el.value; change(vals.slice()); });
          el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && checkBtn && !checkBtn.disabled) checkBtn.click(); });
        }
        if (locked) el.disabled = true;
        controls[i] = el;
        return el;
      };
      if (/\[\[\d+\]\]/.test(q.stem || '')) {
        const stem = h('div.q-stem.prose', { html: stemHTML(String(q.stem).replace(/\[\[(\d+)\]\]/g, '<span class="slot" data-slot="$1"></span>')) });
        stem.querySelectorAll('.slot').forEach(function (s) { const i = +s.dataset.slot; s.appendChild(makeControl(bl[i], i)); });
        body.appendChild(stem);
      } else {
        body.appendChild(h('div.q-stem.prose', { html: stemHTML(q.stem) }));
        body.appendChild(h('div.fill-row', q.prefix ? h('span.fill-affix', q.prefix) : null, makeControl(bl[0], 0), q.suffix ? h('span.fill-affix', { html: GED.mdInline(q.suffix) }) : null));
      }
      widget = {
        reveal: function () {
          bl.forEach(function (b, i) {
            const ok = blankCorrect(b, vals[i]);
            const el = controls[i];
            el.classList.add(ok ? 'is-correct' : 'is-wrong');
            el.disabled = true;
            if (!ok) {
              const ans = b.options ? b.options[b.answer] : String(Array.isArray(b.answer) ? b.answer[0] : b.answer);
              el.insertAdjacentElement('afterend', h('span.fill-correct', '✓ ' + ans));
            }
          });
        }
      };
    } else if (q.type === 'drag') {
      body.appendChild(h('div.q-stem.prose', { html: stemHTML(q.stem) }));
      const placed = resp && typeof resp === 'object' ? JSON.parse(JSON.stringify(resp)) : {};
      let picked = null;
      const bank = h('div.drag-bank', { 'aria-label': 'Answer tiles' });
      const targets = h('div.drag-targets' + (q.layout === 'row' ? '.row' : ''));
      const usedSomewhere = function (i) { return Object.keys(placed).some(function (k) { return (placed[k] || []).indexOf(i) >= 0; }); };
      const tile = function (i, inTarget, ti) {
        const t = h('button.tile', { type: 'button', draggable: locked ? 'false' : 'true', html: GED.mdInline(q.items[i]), dataset: { i: i } });
        t.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', JSON.stringify({ i: i, from: inTarget ? ti : null })); });
        t.addEventListener('click', function (e) {
          e.stopPropagation();
          if (locked) return;
          if (inTarget) { // remove from target back to bank
            placed[ti] = (placed[ti] || []).filter(function (x) { return x !== i; });
            change(JSON.parse(JSON.stringify(placed))); paintDrag(); return;
          }
          picked = picked === i ? null : i; paintDrag();
        });
        if (!inTarget && picked === i) t.classList.add('picked');
        return t;
      };
      const drop = function (ti, i, from) {
        if (locked) return;
        const tgt = q.targets[ti];
        if (from != null) placed[from] = (placed[from] || []).filter(function (x) { return x !== i; });
        if (!q.reuse) Object.keys(placed).forEach(function (k) { placed[k] = (placed[k] || []).filter(function (x) { return x !== i; }); });
        const arr = placed[ti] || (placed[ti] = []);
        const cap = tgt.max || (tgt.ordered ? tgt.answer.length : Infinity);
        if (arr.indexOf(i) < 0) { if (arr.length >= cap) arr.shift(); arr.push(i); }
        picked = null;
        change(JSON.parse(JSON.stringify(placed)));
        paintDrag();
      };
      const paintDrag = function () {
        bank.innerHTML = '';
        q.items.forEach(function (_, i) { if (q.reuse || !usedSomewhere(i)) bank.appendChild(tile(i, false)); });
        if (!bank.children.length) bank.appendChild(h('span.muted.small', 'All tiles placed. Click a placed tile to move it back.'));
        targets.innerHTML = '';
        q.targets.forEach(function (tg, ti) {
          const zone = h('div.drop-zone', { tabindex: '0', role: 'button', 'aria-label': 'Drop into ' + tg.label },
            h('div.drop-label', { html: GED.mdInline(tg.label) }),
            h('div.drop-items', (placed[ti] || []).map(function (i) { return tile(i, true, ti); })));
          zone.addEventListener('click', function () { if (picked != null) drop(ti, picked, null); });
          zone.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && picked != null) { e.preventDefault(); drop(ti, picked, null); } });
          zone.addEventListener('dragover', function (e) { e.preventDefault(); zone.classList.add('over'); });
          zone.addEventListener('dragleave', function () { zone.classList.remove('over'); });
          zone.addEventListener('drop', function (e) {
            e.preventDefault(); zone.classList.remove('over');
            try { const d = JSON.parse(e.dataTransfer.getData('text/plain')); drop(ti, d.i, d.from); } catch (err) { /* ignore */ }
          });
          if (picked != null) zone.classList.add('armed');
          targets.appendChild(zone);
        });
      };
      paintDrag();
      body.appendChild(h('div.q-hint-line', 'Drag tiles into the boxes, or click a tile and then click a box.'));
      body.appendChild(bank);
      body.appendChild(targets);
      widget = {
        reveal: function () {
          locked = true; paintDrag();
          const g = GED.grade(q, placed);
          targets.querySelectorAll('.drop-zone').forEach(function (z, ti) {
            z.classList.add(g.parts[ti] ? 'is-correct' : 'is-wrong');
            if (!g.parts[ti]) z.appendChild(h('div.fill-correct', { html: '✓ ' + q.targets[ti].answer.map(function (i) { return GED.mdInline(q.items[i]); }).join(', ') }));
          });
        }
      };
    } else if (q.type === 'plot') {
      body.appendChild(h('div.q-stem.prose', { html: stemHTML(q.stem) }));
      const pts = Array.isArray(resp) ? resp.slice() : [];
      const g = q.grid || { min: -10, max: 10 };
      const max = q.answer.length;
      const svgWrap = h('div.plot-wrap');
      const draw = function (reveal) {
        svgWrap.innerHTML = GED.gridSVG(g, pts, reveal ? q.answer : null, q.lines);
        const svg = svgWrap.querySelector('svg');
        if (locked) return;
        svg.addEventListener('click', function (e) {
          const r = svg.getBoundingClientRect();
          const vb = svg.viewBox.baseVal;
          const px = (e.clientX - r.left) / r.width * vb.width + vb.x;
          const py = (e.clientY - r.top) / r.height * vb.height + vb.y;
          const p = GED.gridFromPx(g, px, py);
          if (p.x < g.min || p.x > g.max || p.y < (g.ymin != null ? g.ymin : g.min) || p.y > (g.ymax != null ? g.ymax : g.max)) return;
          const k = pts.findIndex(function (q2) { return q2.x === p.x && q2.y === p.y; });
          if (k >= 0) pts.splice(k, 1);
          else { if (pts.length >= max) pts.shift(); pts.push(p); }
          change(pts.slice());
          draw();
          readout.textContent = pts.length ? 'Your point' + (pts.length > 1 ? 's' : '') + ': ' + pts.map(function (q2) { return '(' + q2.x + ', ' + q2.y + ')'; }).join(', ') : 'Click the grid to plot a point.';
        });
      };
      const readout = h('div.q-hint-line', pts.length ? 'Your point: ' + pts.map(function (q2) { return '(' + q2.x + ', ' + q2.y + ')'; }).join(', ') : 'Click the grid to plot ' + (max > 1 ? max + ' points.' : 'a point.') + ' Click a point again to remove it.');
      draw();
      body.appendChild(svgWrap);
      body.appendChild(readout);
      widget = { reveal: function () { locked = true; draw(true); readout.textContent = 'Correct: ' + GED.correctAnswerText(q); } };
    } else if (q.type === 'hotspot') {
      body.appendChild(h('div.q-stem.prose', { html: stemHTML(q.stem) }));
      const sel = Array.isArray(resp) ? resp.slice() : [];
      const max = Array.isArray(q.answer) ? q.answer.length : 1;
      const fig = h('div.hotspot-wrap', { html: q.svg });
      fig.querySelector('svg')?.setAttribute('role','group');
      const paintHS = function () {
        fig.querySelectorAll('[data-hs]').forEach(function (el) { el.classList.toggle('hs-on', sel.indexOf(el.dataset.hs) >= 0); el.setAttribute('aria-pressed',String(sel.includes(el.dataset.hs))); });
      };
      fig.querySelectorAll('[data-hs]').forEach(function (el) {
        el.classList.add('hs');
        el.setAttribute('role','button');
        if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label',el.dataset.hs);
        el.setAttribute('tabindex', '0');
        const act = function () {
          if (locked) return;
          const id = el.dataset.hs, k = sel.indexOf(id);
          if (k >= 0) sel.splice(k, 1); else { if (sel.length >= max) sel.shift(); sel.push(id); }
          change(sel.slice()); paintHS();
        };
        el.addEventListener('click', act);
        el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
      });
      paintHS();
      body.appendChild(fig);
      body.appendChild(h('div.q-hint-line', 'Click on the picture to choose ' + (max > 1 ? max + ' areas.' : 'an area.')));
      widget = {
        reveal: function () {
          locked = true;
          const want = Array.isArray(q.answer) ? q.answer : [q.answer];
          fig.querySelectorAll('[data-hs]').forEach(function (el) {
            if (want.indexOf(el.dataset.hs) >= 0) el.classList.add('hs-correct');
            else if (sel.indexOf(el.dataset.hs) >= 0) el.classList.add('hs-wrong');
          });
        }
      };
    }

    // ---- feedback area ----
    const feedback = h('div.q-feedback', { 'aria-live': 'polite' });
    let checkBtn = null;
    const showFeedback = function () {
      const g = GED.grade(q, resp);
      widget && widget.reveal();
      feedback.innerHTML = '';
      feedback.className = 'q-feedback ' + (g.correct ? 'ok' : (g.score > 0 ? 'partial' : 'bad'));
      feedback.appendChild(h('div.q-verdict', g.correct ? '✓ Correct!' : (g.score > 0 ? '◐ Partly correct' : (GED.isAnswered(q, resp) ? '✗ Not quite' : '— Not answered'))));
      if (q.explain) feedback.appendChild(h('div.q-explain.prose', { html: GED.md(q.explain) }));
      return g;
    };

    if (mode === 'learn') {
      const draft = opts.draft || {};
      const guided = !!(opts.guided && (q.coach || q.hint || GED.lessons[q.lesson]?.guided));
      const actions = h('div.q-actions');
      const save = () => { if (opts.draft) GED.store.save(); };
      const useHint = () => { draft.help = true; save(); if (opts.onHint) opts.onHint(); };
      const hint = q.hint && GED.renderHint(q.hint, draft.help, useHint);
      if (hint) actions.append(hint.button);
      if (opts.skipButton) actions.append(opts.skipButton);
      if (q.reflect) {
        const note = h('textarea.reflection', { rows: 2, maxlength: 500, oninput: function () { draft.note = this.value; save(); } });
        note.value = draft.note || '';
        body.appendChild(h('label.reflection-label', q.reflect + ' (Optional, self-check)', note));
      }
      function reveal() {
        locked = true;
        draft.revealed = true;
        actions.remove();
        const g = showFeedback();
        if (g.correct && (draft.help || draft.missed)) feedback.firstChild.textContent = '✓ Solved with help';
        if (g.correct && q.coach && q.coach[resp]) feedback.appendChild(h('p', { html: GED.mdInline(q.coach[resp]) }));
        save();
      }
      function coach() {
        feedback.className = 'q-feedback partial';
        // Coaching and hints may contain fractions or emphasis, so render them like the rest of the question.
        feedback.replaceChildren(h('strong', 'Try another answer. '), h('span', {
          html: GED.mdInline(q.coach?.[resp] || q.hint || 'Read the question again. Which detail or number matters most here?')
        }));
        checkBtn.textContent = 'Check revision';
        feedback.append(h('button.btn.solution', { type: 'button', onclick: reveal }, 'Show worked solution'));
      }
      checkBtn = h('button.btn.btn-primary', { type: 'button', disabled: !GED.isAnswered(q, resp), onclick: function () {
        if (locked) return;
        const g = GED.grade(q, resp);
        const revision = draft.missed;
        if (guided && !g.correct) { draft.missed = true; coach(); }
        else reveal();
        if (!revision && opts.onChecked) opts.onChecked(g, resp, !!draft.help);
        if (revision && g.correct) {
          GED.store.recordRevision(q);
          if (opts.onRevised) opts.onRevised();
        }
        save();
      } }, 'Check answer');
      actions.appendChild(checkBtn);
      body.appendChild(actions);
      if (hint) body.append(hint.box);
      if (draft.revealed) reveal();
      else if (draft.missed) coach();
    } else if (mode === 'review') {
      setTimeout(showFeedback, 0);
    }
    body.appendChild(feedback);
    wrap.getResponse = function () { return resp; };
    return wrap;
  };

  // ---------- coordinate grid SVG ----------
  const PAD = 26, SIZE = 340;
  GED.gridToPx = function (g, x, y) {
    const ymin = g.ymin != null ? g.ymin : g.min, ymax = g.ymax != null ? g.ymax : g.max;
    const sx = (SIZE - 2 * PAD) / (g.max - g.min), sy = (SIZE - 2 * PAD) / (ymax - ymin);
    return { x: PAD + (x - g.min) * sx, y: SIZE - PAD - (y - ymin) * sy };
  };
  GED.gridFromPx = function (g, px, py) {
    const ymin = g.ymin != null ? g.ymin : g.min, ymax = g.ymax != null ? g.ymax : g.max;
    const sx = (SIZE - 2 * PAD) / (g.max - g.min), sy = (SIZE - 2 * PAD) / (ymax - ymin);
    return { x: Math.round((px - PAD) / sx + g.min), y: Math.round((SIZE - PAD - py) / sy + ymin) };
  };
  GED.gridSVG = function (g, pts, answer, lines) {
    const ymin = g.ymin != null ? g.ymin : g.min, ymax = g.ymax != null ? g.ymax : g.max;
    let s = '<svg viewBox="0 0 ' + SIZE + ' ' + SIZE + '" class="grid-svg" role="img" aria-label="Coordinate grid">';
    s += '<rect x="0" y="0" width="' + SIZE + '" height="' + SIZE + '" fill="#fff"/>';
    for (let x = g.min; x <= g.max; x++) {
      const a = GED.gridToPx(g, x, ymin), b = GED.gridToPx(g, x, ymax);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + (x === 0 ? '#1f2937' : '#e2e8f0') + '" stroke-width="' + (x === 0 ? 1.6 : 1) + '"/>';
      if (x !== 0 && (g.max - g.min <= 12 || x % 2 === 0)) s += '<text x="' + a.x + '" y="' + (GED.gridToPx(g, 0, 0).y + 14) + '" font-size="10" text-anchor="middle" fill="#64748b">' + x + '</text>';
    }
    for (let y = ymin; y <= ymax; y++) {
      const a = GED.gridToPx(g, g.min, y), b = GED.gridToPx(g, g.max, y);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + (y === 0 ? '#1f2937' : '#e2e8f0') + '" stroke-width="' + (y === 0 ? 1.6 : 1) + '"/>';
      if (y !== 0 && (ymax - ymin <= 12 || y % 2 === 0)) s += '<text x="' + (GED.gridToPx(g, 0, 0).x - 6) + '" y="' + (a.y + 3.5) + '" font-size="10" text-anchor="end" fill="#64748b">' + y + '</text>';
    }
    s += '<text x="' + (SIZE - 10) + '" y="' + (GED.gridToPx(g, 0, 0).y - 6) + '" font-size="11" font-style="italic" fill="#1f2937">x</text>';
    s += '<text x="' + (GED.gridToPx(g, 0, 0).x + 6) + '" y="14" font-size="11" font-style="italic" fill="#1f2937">y</text>';
    (lines || []).forEach(function (ln) {
      const a = GED.gridToPx(g, ln[0], ln[1]), b = GED.gridToPx(g, ln[2], ln[3]);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#2563eb" stroke-width="2.2"/>';
    });
    (answer || []).forEach(function (p) {
      const c = GED.gridToPx(g, p.x, p.y);
      s += '<circle cx="' + c.x + '" cy="' + c.y + '" r="9" fill="none" stroke="#16a34a" stroke-width="3"/>';
    });
    (pts || []).forEach(function (p) {
      const c = GED.gridToPx(g, p.x, p.y);
      s += '<circle cx="' + c.x + '" cy="' + c.y + '" r="6" fill="#1f3a5f"/>';
    });
    return s + '</svg>';
  };
})();
