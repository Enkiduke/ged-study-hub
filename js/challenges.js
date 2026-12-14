/* Short rounds share the lesson player and its review scheduler. */
(function (G) {
  'use strict';
  const { h, views: V, journey: J, journeyUI: UI, store: S } = G;
  const titles = { daily: 'Daily Five', comeback: 'Comeback Challenge', mixed: 'Mixed Challenge', unit: 'Unit Challenge', skills: 'Strengthen skills' };
  const icons = { daily: 'sun', comeback: 'loop', mixed: 'compass', unit: 'flag', skills: 'spark' };
  const bank = J.units.flatMap(u => u.lessons.flatMap(l => l.practice || [])).filter(q => !q.lessonOnly);
  const byId = new Map(bank.map(q => [q.id, q]));
  const dayRun = () => J.state().runs.find(r => r.kind === 'daily' && r.day === J.date() && r.complete);
  const findUnit = id => J.units.find(u => u.unit.id === id);
  function suggested() {
    const plan = S.data.settings?.plan;
    const subject = (G.planner.valid(plan) && G.subject(G.planner.current(plan, S.data))) ||
      G.findLessonMeta(S.data.lastLesson)?.subject || G.subjects[0];
    const available = J.units.filter(u => S.data.skippedUnits?.[u.unit.id] !== true);
    const units = available.filter(u => u.subject === subject);
    return units.find(u => !J.state().best[u.unit.id] && u.lessons.every(l => S.lesson(l.id)?.done)) ||
      units.find(u => u.lessons.some(l => l.id === S.data.lastLesson)) ||
      units.find(u => !J.state().best[u.unit.id]) || units[0] || available[0] || J.units[0];
  }
  function comebacks() {
    const seen = new Set();
    return S.reviewQueue().sort((a,b) => a.due - b.due).filter(r => {
      const item = S.data.items[r.id];
      if (!item || r.reason === 'skipped' || !(r.wrong || ['missed', 'helped'].includes(r.reason) || ['missed', 'helped'].includes(item.first))) return false;
      const id = item.skill ? J.key(item) : r.id;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }
  function cards() {
    const reviews = comebacks();
    const due = reviews.filter(r => r.due <= Date.now()).length;
    const unit = suggested();
    const day = J.state().daily;
    const labels = {
      daily: dayRun() ? '✓ Complete for today' : day?.day === J.date() && day.draft ? 'Resume today’s set' : '5 questions for today',
      comeback: due ? due + ' ready for review' : reviews.length ? 'Next review · ' + new Date(reviews[0].due).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'All caught up',
      unit: unit.unit.title, mixed: 'Choose subjects and length'
    };
    return h('section.j-challenges', h('h2', 'Quick challenges'), h('div.j-options',
      Object.keys(labels).map(kind => h('a.j-option.j-' + icons[kind], { href: '#/challenge/' + kind },
        UI.icon(icons[kind]), h('div', h('strong', titles[kind]), h('span', labels[kind]))))));
  }

  function preferred(pool) {
    return G.shuffle(pool).sort((a,b) => Number(S.seen(a.id)) - Number(S.seen(b.id)));
  }
  // Deal across groups, one item per group per pass.
  function deal(groups, n) {
    const out = [];
    while (out.length < n && groups.some(g => g.length)) {
      for (const g of groups) if (g.length && out.length < n) out.push(g.shift());
    }
    return out;
  }
  function unitSet(u) {
    const groups = G.shuffle(u.lessons).map(l => {
      const pool = preferred(bank.filter(q => q.lesson === l.id));
      const skills = new Set(pool.map(q => q.skill));
      return deal([...skills].map(s => pool.filter(q => q.skill === s)), 10);
    });
    return G.shuffle(deal(groups, 10));
  }
  function dailySet() {
    const j = J.state();
    if (j.daily?.day === J.date() && j.daily.ids.length === 5 && j.daily.ids.every(id => byId.has(id))) return j.daily;
    const skills = J.skills();
    const studied = new Set([...skills.values()].filter(r => r.level).map(r => r.lesson));
    const pool = preferred(bank.filter(q => (studied.has(q.lesson) || S.lesson(q.lesson)?.done) && !G.planner.skipped(q.lesson, S.data)));
    const selected = [];
    function take(list, n) {
      for (const q of list) if (!selected.includes(q)) {
        selected.push(q);
        if (!--n) break;
      }
    }
    take(pool.filter(q => skills.get(J.key(q))?.weak), 2);
    take(pool.filter(q => S.lesson(q.lesson)?.done), 2);
    take(pool.filter(q => q.lesson === S.data.lastLesson), 1);
    if (selected.length < 5) take(pool, 5 - selected.length);
    const plan = S.data.settings?.plan;
    const current = G.planner.valid(plan) && G.planner.current(plan, S.data);
    const start = (current && G.planner.subjects(plan).find(p => p.subject === current)?.start) || S.data.lastLesson;
    if (selected.length < 5 && start && !G.planner.skipped(start, S.data)) take(preferred(bank.filter(q => q.lesson === start)), 5 - selected.length);
    const first = suggested().lessons;
    if (selected.length < 5) take(preferred(bank.filter(q => first.some(l => l.id === q.lesson))), 5 - selected.length);
    j.daily = { day: J.date(), ids: G.shuffle(selected).map(q => q.id) };
    S.save();
    return j.daily;
  }

  function history(kind, unit) {
    const runs = J.state().runs.filter(a => a.kind === kind && (!unit || unit === a.unit)).reverse();
    if (!runs.length) return null;
    return h('details.card.j-results', h('summary', 'Previous rounds · ' + runs.length),
      runs.map(a => h('div.j-line', h('span', G.fmtDate(a.time)), h('span', a.answered + '/' + a.size + ' answered'),
        h('strong', Math.round(a.pct * 100) + '%' + (kind === 'unit' && a.complete && J.medal(a.pct) ? ' · ' + J.medals[J.medal(a.pct)] : '')))));
  }

  V.challenge = function (main, kind, id) {
    const title = titles[kind];
    document.title = title + ' · GED Study Hub';
    const u = id ? findUnit(id) : suggested();
    if (!u) return V.notFound(main);
    const stage = h('div');
    const box = h('div.wrap.narrow.j-round', h('a', { href: '#/practice' }, '‹ Practice'),
      h('h1.j-' + icons[kind], UI.icon(icons[kind]), title), stage);
    main.append(box);
    const start = (text, fn) => h('button.btn.btn-primary', { type: 'button', onclick: fn }, text);
    function launch(qs, opt = {}) {
      if (!qs.length || !stage.isConnected) return;
      if (qs.some(q => q.lesson?.startsWith('m-'))) G.calcDock.enable();
      let run;
      G.practiceSession(stage, qs, {
        title, ...opt, challenge: true,
        onDone: (pct, results) => {
          run = J.recordRun(kind, kind === 'unit' ? u.unit.id : undefined, pct, results, opt.daily?.day);
          if (opt.daily) { delete opt.daily.draft; S.flush(); }
        },
        summary: () => {
          if (!run.complete) return h('p', 'This round has skips. Answer every question in a round to earn completion credit.');
          if (kind === 'unit') {
            const m = J.medal(run.pct);
            return h('div.j-win', m ? UI.badge(m === 4 ? 'gem' : 'flag', m) : null,
              h('strong', m ? J.medals[m] + ' medal earned' : 'Reach 70% for bronze.'),
              h('span.small', 'Best medal · ' + (J.medals[J.state().best[u.unit.id]] || 'None yet')));
          }
          return h('p.j-success', kind === 'comeback' ? run.independent + ' of ' + run.size + ' solved independently on review.' :
            kind === 'daily' ? 'Daily Five complete. A new set arrives tomorrow.' : title + ' complete!');
        },
        doneActions: () => h('button.btn.btn-primary', { type: 'button', onclick: G.app.refresh },
          kind === 'daily' && run.complete ? 'View daily results' : kind === 'comeback' ? 'Check remaining reviews' : 'Choose another round')
      });
    }
    const intro = (...children) => stage.append(h('section.card.j-intro', ...children),
      history(kind, kind === 'unit' ? u.unit.id : null) || '');
    if (kind === 'daily') {
      const run = dayRun();
      if (run) return intro(h('h2', 'Today’s five are complete'), h('p', run.independent + ' solved independently · ' + Math.round(run.pct*100) + '% on first answers'),
        h('p', 'Come back tomorrow for a new set.'), h('a.btn', { href: '#/challenge/mixed' }, 'Try a mixed round'));
      const daily = dailySet();
      return intro(h('h2', 'Five questions at your pace'),
        h('p', 'Practice recent topics and skills that need another look. If you’re just starting, we’ll use your starting lesson or unit.'),
        h('p.small', 'Your place is saved until tomorrow. Answer all five to complete today’s set.'),
        start(daily.draft ? 'Resume Daily Five' : 'Start Daily Five', () => {
          if (daily.day !== J.date() || dayRun()) return G.app.refresh();
          launch(daily.ids.map(q => byId.get(q)), { daily });
        }));
    }
    if (kind === 'comeback') {
      const rows = comebacks();
      const due = rows.filter(r => r.due <= Date.now()).slice(0, 5);
      const list = due.length ? due : rows.slice(0, 5);
      if (!list.length) return intro(h('h2', 'You’re caught up'), h('p', 'Questions you miss or solve with help will appear here when it’s time to try again.'),
        h('a.btn', { href: '#/challenge/daily' }, 'Try Daily Five'));
      return intro(h('h2', due.length ? 'Ready for another try?' : 'Coming up'),
        h('p', due.length ? 'Try up to five due skills. Each answer updates your review deck.' : 'Give these skills some time. Early practice keeps the original due date.'),
        h('ul', list.map(r => h('li', S.data.items[r.id].skill || 'Review question', ' · ', new Date(r.due).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })))),
        due.length ? start('Start comeback', () => V.reviewRound(list, launch)) : h('a.btn', { href: '#/practice/review' }, 'Open review deck'));
    }
    if (kind === 'mixed') {
      const studied = new Set([...J.skills().values()].filter(r => r.level).map(r => r.lesson));
      const choices = G.subjects.map(s => {
        const pool = bank.filter(q => G.findLessonMeta(q.lesson).subject.id === s.id);
        const known = pool.filter(q => studied.has(q.lesson) || S.lesson(q.lesson)?.done);
        const input = h('input', { type: 'checkbox', checked: !!known.length });
        return { s, pool, known, input };
      });
      if (!choices.some(c => c.input.checked)) {
        const plan = S.data.settings?.plan;
        const chosen = G.planner.valid(plan) && G.planner.subjects(plan);
        choices.forEach(c => c.input.checked = !chosen || chosen.some(p => p.subject === c.s.id));
      }
      const size = h('select.text-input', [5, 10, 15, 20].map(n => h('option', { value: n, selected: n === 10 }, n + ' questions')));
      const err = h('p.setup-error', { role: 'alert' });
      return intro(h('h2', 'Build your round'), h('p', 'Choose one or more subjects. Studied topics come first, with new topics to fill the set.'),
        h('fieldset.plan-options.plan-subject', h('legend', 'Subjects'), choices.map(c => h('label', { subjectTheme: c.s }, c.input, G.subjectIcon(c.s), c.s.short))),
        h('label', 'Round length', size), err, start('Start mixed round', () => {
          const groups = choices.filter(c => c.input.checked).map(c =>
            preferred(c.known).concat(preferred(c.pool.filter(q => !c.known.includes(q)))));
          if (!groups.length) { err.textContent = 'Choose at least one subject.'; return; }
          launch(deal(G.shuffle(groups), Number(size.value)));
        }));
    }
    G.setSubject(box, u.subject);
    if (kind === 'skills') {
      const rows = [...J.skills().values()].filter(r => r.unit === u.unit.id);
      const pool = preferred(u.lessons.flatMap(l => [...(l.practice || []), ...l.checks, ...l.quiz]).filter(q => !q.lessonOnly));
      const targets = rows.filter(r => r.level < 4 || r.weak).sort((a,b) =>
        Number(!!b.weak) - Number(!!a.weak) || Number(!!a.review) - Number(!!b.review) || a.level-b.level || a.last-b.last);
      const qs = (targets.length ? targets : rows).map(r => pool.find(q => J.key(q) === r.id)).filter(Boolean).slice(0, 5);
      const due = rows.filter(r => r.review?.due <= Date.now()).map(r => r.review).slice(0,5);
      return intro(h('h2', u.unit.title), UI.skillSummary(rows),
        h('p', 'Build toward mastery with short practice rounds. Fresh questions at scheduled reviews are what count toward retention.'),
        h('div.btn-row', due.length ? start('Review due skills', () => V.reviewRound(due, launch)) : null,
          start('Practice ' + qs.length + (qs.length === 1 ? ' skill' : ' skills'), () => launch(qs, { strengthen: true }))));
    }
    const select = h('select.text-input', J.units.map(x => h('option', { value: x.unit.id, selected: x === u }, x.subject.short + ' · ' + x.unit.title)));
    select.onchange = () => { location.hash = '#/challenge/unit/' + select.value; };
    const best = J.state().best[u.unit.id];
    intro(h('h2.j-unit-name', u.unit.title), h('label', 'Choose a unit', select), h('p', 'Answer all 10 questions. Your first answers determine the medal, and your best medal stays yours. Lesson quiz scores stay the same.'),
      h('div.j-podium', [1,2,3,4].map(m => h('div', UI.badge(m === 4 ? 'gem' : 'flag', m), h('strong', J.medals[m]), ['','70%','80%','90%','100%'][m]))),
      best ? h('p', 'Best medal · ' + J.medals[best]) : null,
      h('div.btn-row', start('Start unit challenge', () => launch(unitSet(u))), h('a', { href: '#/subject/' + u.subject.id }, 'View learning path')));
  };
  G.challenges = { cards, history, unitSet, dailySet, comebacks };
})(window.GED);
