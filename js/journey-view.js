(function (G) {
  'use strict';
  const { h, journey: J, views: V, store: S } = G;
  const paths = {
    spark: 'M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8z',
    book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    loop: 'M4 10a8 8 0 1 1 1 7M4 4v6h6m-1 3 2 2 5-5',
    compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
    fire: 'M13 2c2 7-5 7-5 12-2-1-2-3-2-5C0 17 7 22 12 22s13-6 1-20zM12 22c-3-2-1-5 2-8 3 4 1 7-2 8',
    flag: 'M5 22V4c5-5 9 5 15 0v11c-6 5-10-5-15 0',
    star: 'M12 2l3.1 6.2 6.9 1-5 4.9 1.2 6.9-6.2-3.3L5.8 21 7 14.1 2 9.2l6.9-1z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5',
    check: 'M3 12l6 6L21 6M3 19l3 3M14 20l7-7',
    gem: 'M2 9l5-6h10l5 6-10 12zM2 9h20M8 9l4 12 4-12-4-6z',
    pen: 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M4 16l4 4m4 1h9'
  };
  function icon(name) {
    return h('span.j-icon', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="' + paths[name] + '"/></svg>' });
  }
  function badge(name, tier = 0) {
    return h('span.j-badge.j-' + name + '.tier-' + tier, { 'aria-hidden': 'true' },
      h('span.j-ribbon'), h('span.j-coin', icon(name)));
  }
  const bar = (n, max, label) => h('progress.j-bar', { value: n, max, 'aria-label': label });
  const shortDate = d => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  function weekCard(w, plan) {
    const status = w.paused ? 'Plan paused' : w.met ? 'Weekly goal met' : 'This week';
    return h('section.card.plan-week',
      h('div.j-line', h('h2', status), h('strong', w.count + ' of ' + w.goal + (w.goal === 1 ? ' day' : ' days'))),
      h('ol', w.week.map(({ date, done, today }) => {
        const planned = !w.paused && plan.days.includes(date.getDay());
        return h('li.' + (done ? 'complete' : planned ? 'scheduled' : 'rest') + (today ? '.today' : ''),
          { title: shortDate(date), 'aria-current': today ? 'date' : null },
          h('span', date.toLocaleDateString(undefined, { weekday: 'short' })),
          h('strong', done ? '✓' : date.getDate()),
          h('span.sr-journey', done ? 'Studied' : planned ? 'Planned' : 'Rest'));
      })),
      h('div.j-week-meter', bar(Math.min(w.count, w.goal), w.goal, 'Weekly study goal')),
      h('p.small', w.paused ? 'Your streak is protected. Practice whenever you like.' :
        w.met && plan.days.length !== w.goal ? 'Your new weekly goal starts on Monday.' :
        w.met ? 'You reached your goal. Any extra practice is up to you.' :
        'Study on any ' + w.goal + (w.goal === 1 ? ' day' : ' days') + '. Every answer counts, even a miss.'),
      h('div.j-line', h('strong.j-streak', icon('fire'), w.streak ? w.streak + '-week streak' : 'Build a weekly streak'),
        h('button.btn.btn-sm', { type: 'button', onclick: () => { J.pause(); G.app.refresh(); } }, w.paused ? 'Resume plan' : 'Pause plan')));
  }

  function history(w) {
    const status = r => r.met ? 'Goal met' : r.paused ? 'Paused' : r.count ? 'Studied' : 'No activity';
    return h('section.card.j-history',
      h('div.j-line', h('h2', 'Study activity'), h('a', { href: w.goal ? '#/' : '#/plan/setup' }, w.goal ? 'My Plan →' : 'Set a weekly goal →')),
      h('div.j-stats', [[w.days.length, 'Study days'], [w.metCount, 'Goals met'], [w.streak, 'Week streak'], [w.best, 'Best streak']].map(([n, label]) =>
        h('div', h('strong', n), label))),
      h('div.j-weeks', w.history.map(r => {
        const title = 'Week of ' + shortDate(G.planner.dateOf(r.k)) + ' · ' + status(r) + ' · ' + r.count + (r.goal ? '/' + r.goal : '') + ' days';
        return h('span.' + (r.met ? 'met' : r.paused ? 'paused' : r.count ? 'partial' : 'empty'),
          { title, 'aria-label': title, role: 'img' }, r.met ? '✓' : r.paused ? 'Ⅱ' : r.count || '–');
      })),
      h('div.j-line.small', h('span', shortDate(G.planner.dateOf(w.history[0].k))), h('span', 'This week')),
      h('p.small', 'Each block is one Monday–Sunday week. A check means you met your goal. Numbers show study days. Paused weeks (Ⅱ) protect your streak.'),
      h('p.small', 'Answer a question or work on an essay to count a day. Rest days are yours. Earlier records include saved session check-ins and dated work.'));
  }

  function strip(snap) {
    const next = snap.next;
    const recent = [
      ...snap.earned.map(b => ({ time: b.earned, title: b.title, icon: b.icon })),
      ...snap.mastered.map(r => ({ time: r.masteredAt, title: 'Mastered · ' + r.skill, icon: 'star' })),
      ...J.state().runs.filter(a => a.unit && a.kind === 'unit' && a.complete && J.medal(a.pct)).map(a =>
        ({ time: a.time, title: J.medals[J.medal(a.pct)] + ' · ' + J.units.find(u => u.unit.id === a.unit)?.unit.title, icon: 'flag' }))
    ].sort((a,b) => b.time - a.time).slice(0, 3);
    return h('section.j-milestones',
      h('a.card.j-near', { href: '#/achievements' }, badge(next?.icon || 'star'),
        h('div', h('div.j-label', next ? 'Next achievement' : 'Collection complete'), h('strong', next?.title || 'All achievements earned'),
          next && h('div.small', next.text), next && h('div.j-meter', bar(next.n, next.goal, next.title), next.n + '/' + next.goal))),
      recent.length ? h('div.card.j-recent', h('h2', 'Recent accomplishments'),
        recent.map(r => h('div', icon(r.icon), h('span', r.title), h('time', shortDate(new Date(r.time)))))) : null);
  }
  function totals(snap) {
    return h('div.j-totals', h('a', { href: '#/achievements' }, icon('star'), snap.earned.length + (snap.earned.length === 1 ? ' achievement' : ' achievements')),
      h('a', { href: '#/progress' }, icon('check'), snap.mastered.length + (snap.mastered.length === 1 ? ' skill mastered' : ' skills mastered')));
  }
  function skillSummary(rows) {
    const mastered = rows.filter(r => r.level === 4).length;
    return h('details.j-skills', h('summary',
      h('span', mastered + ' of ' + rows.length + ' skills mastered'),
      h('span.j-track', { 'aria-hidden': 'true' }, rows.map(r => h('i.lvl-' + r.level)))),
      h('p.small', 'Attempt a skill to start Learning. Solve it independently to reach Practicing. A fresh problem solved without help when due earns Retained. Do that again at least a week later to earn Mastered.'),
      h('ul', rows.map(r => h('li', h('div',
        h('a', { href: '#/lesson/' + r.lesson }, r.skill),
        r.review && h('a.small', { href: '#/practice/review' }, r.review.due <= Date.now() ? 'Review due now' : 'Review · ' + shortDate(new Date(r.review.due)))),
        h('span.lvl-' + r.level, J.levels[r.level], r.weak && r.level === 4 ? ' · Needs a refresher' : '')))));
  }
  function unitFoot(subject, unit, rows) {
    const best = J.state().best[unit.id] || 0;
    return h('div.unit-foot', skillSummary(rows),
      h('div.j-line.j-unit-actions',
        h('a.j-medal', { href: '#/challenge/unit/' + unit.id }, badge(best === 4 ? 'gem' : 'flag', best),
          h('div', h('strong', 'Unit Challenge →'), h('div.small', best ? 'Best medal · ' + J.medals[best] : '10 questions · Earn a medal'))),
        h('div.btn-row', h('a.btn.btn-sm', { href: '#/challenge/skills/' + unit.id }, 'Strengthen skills'),
          h('a.btn.btn-ghost.btn-sm', { href: '#/practice/' + subject.id + '/' + unit.id }, 'Practice this unit'))));
  }
  function celebration(before) {
    const snap = J.snapshot();
    const fresh = snap.earned.filter(b => !before.badges.includes(b.id));
    const masters = snap.mastered.filter(r => !before.skills.includes(r.id));
    const retained = snap.rows.filter(r => r.level === 3 && !before.retained.includes(r.id));
    if (!fresh.length && !masters.length && !retained.length) return null;
    return h('a.j-celebrate', { href: fresh.length ? '#/achievements' : '#/progress' }, badge(fresh[0]?.icon || 'star'),
      h('div', masters.map(r => h('strong', 'Skill mastered · ' + r.skill)),
        retained.map(r => h('strong', 'Retained · ' + r.skill)),
        fresh.map(b => h('strong', 'Achievement earned · ' + b.title)),
        h('small', fresh.length ? 'View collection →' : 'View progress →')));
  }
  function baseline() {
    const snap = J.snapshot();
    return { badges: snap.earned.map(b => b.id), skills: snap.mastered.map(r => r.id),
      retained: snap.rows.filter(r => r.level === 3).map(r => r.id) };
  }
  V.achievements = function (main) {
    document.title = 'Achievements · GED Study Hub';
    const { badges, earned } = J.snapshot();
    const grid = h('div.j-grid');
    const filters = h('div.j-filters', { role: 'group', 'aria-label': 'Filter achievements' });
    const options = { All: () => true, Earned: b => b.earned, 'In progress': b => !b.earned && b.n, Locked: b => !b.earned && !b.n };
    const count = h('span.sr-journey', { role: 'status' });
    function select(name) {
      for (const b of filters.children) b.setAttribute('aria-pressed', String(b.textContent === name));
      const list = badges.filter(options[name]).sort((a,b) =>
        (+!!b.earned - +!!a.earned) || (b.earned || 0) - (a.earned || 0) || b.n/b.goal - a.n/a.goal);
      count.textContent = list.length + ' achievements';
      grid.replaceChildren(...list.map(b => h('article.card.j-award.' + (b.earned ? 'earned' : b.n ? 'started' : 'locked'),
        badge(b.icon), h('div', h('h2', b.title), h('p', b.text),
          b.earned ? h('strong.small', '✓ Earned') :
            b.n ? h('div.j-meter', bar(b.n, b.goal, b.title), b.n + '/' + b.goal) : h('span.small', 'Locked')))));
      if (!list.length) grid.append(h('p', name === 'Earned' ? 'Answer a question to earn your first achievement.' : 'No achievements in this group yet.'));
    }
    for (const name of Object.keys(options)) filters.append(h('button.btn', { type: 'button', onclick: () => select(name) }, name));
    select('All');
    main.append(h('div.wrap.j-collection', h('header.j-banner', badge('star', 3),
      h('div', h('h1', 'Achievements'), h('p', earned.length + ' of ' + badges.length + ' earned'),
        bar(earned.length, badges.length, 'Achievements earned'))),
      filters, count, grid));
  };
  G.journeyUI = { icon, badge, weekCard, history, strip, totals, unitFoot, skillSummary, celebration, baseline };
})(window.GED);
