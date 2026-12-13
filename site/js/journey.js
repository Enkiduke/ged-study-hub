/* Progress belongs to the learner profile. Keep mastery evidence separate from quiz marks. */
(function (G) {
  'use strict';
  const { store: S, planner: P } = G;
  const date = (d = new Date()) => P.key(d);
  const shift = (d, days) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days, 12);
  const monday = d => shift(d, -((d.getDay() + 6) % 7));
  const key = q => q.lesson + '/' + q.skill;
  const levels = ['Unexplored', 'Learning', 'Practicing', 'Retained', 'Mastered'];
  const course = new Map();
  const units = [];
  for (const subject of G.subjects) for (const unit of subject.units) {
    const lessons = unit.lessons.map(l => G.lessons[l.id]).filter(Boolean);
    if (!lessons.length) continue;
    units.push({ subject, unit, lessons });
    for (const lesson of lessons) {
      for (const q of [...lesson.checks, ...lesson.quiz]) {
        if (q.skill && !course.has(key(q))) course.set(key(q), {
          lesson: lesson.id, skill: q.skill, subject: subject.id, unit: unit.id
        });
      }
    }
  }

  function state() {
    const d = S.data;
    if (d.journey) return d.journey;
    const j = d.journey = { days: {}, goals: {}, pauses: [], badges: {}, runs: [], best: {} };
    // Old activity also counted page views. Only import dated evidence of work.
    const add = time => {
      if (Number.isFinite(time) && time > 0) j.days[date(new Date(time))] = true;
    };
    for (const l of Object.values(d.lessons)) add(l.done);
    for (const it of Object.values(d.items)) {
      add(it.remembered);
      add(it.answeredAt);
    }
    for (const row of Object.values(d.review)) if (row.reason !== 'skipped') add(row.last);
    for (const a of d.attempts) if (a.order?.length > a.skips) add(a.finishedAt);
    for (const e of d.essays) if (e.text?.trim()) add(e.savedAt);
    for (const day of Object.keys(d.settings?.sessions || {})) if (P.dateOf(day)) j.days[day] = true;
    if (P.valid(d.settings?.plan)) j.goals[date(monday(new Date()))] = d.settings.plan.days.length;
    S.save();
    return j;
  }

  function setGoal(n) {
    const j = state(), current = weeks();
    const start = monday(new Date());
    // An earned week survives an increase in frequency.
    const next = date(shift(start, 7));
    delete j.goals[next];
    j.goals[current.met ? next : date(start)] = n;
  }
  function pause() {
    const j = state(), today = date(monday(new Date()));
    const active = j.pauses.find(p => !p.end);
    if (active) active.end = today;
    else j.pauses.push({ start: today });
    S.flush();
  }

  function weeks(now = new Date()) {
    const j = state(), start = monday(now), first = Object.keys(j.goals).sort()[0];
    const days = Object.keys(j.days).filter(day => day <= date(now)).sort();
    const counts = {};
    for (const day of days) {
      const d = P.dateOf(day);
      if (!d) continue;
      const k = date(monday(d));
      counts[k] = (counts[k] || 0) + 1;
    }
    const history = [];
    let streak = 0, best = 0, metCount = 0, goal = 0;
    const from = shift(start, -77);
    for (let d = first && first < date(from) ? P.dateOf(first) || from : from; d <= start; d = shift(d, 7)) {
      const k = date(d), count = counts[k] || 0;
      goal = j.goals[k] || goal;
      const paused = j.pauses.some(p => p.start <= k && (!p.end || k < p.end));
      const met = !!goal && count >= goal;
      if (met) { streak++; metCount++; }
      else if (!paused && d < start) streak = 0;
      best = Math.max(best, streak);
      history.push({ k, count, goal, paused, met });
    }
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = shift(start, i);
      return { date: d, done: !!j.days[date(d)], today: date(d) === date(now) };
    });
    return { ...history.at(-1), history: history.slice(-12), streak, best, metCount, days, week };
  }

  function skills() {
    const map = new Map();
    for (const [id, meta] of course) map.set(id, { ...meta, id, level: 0, dates: [], last: 0 });
    for (const item of Object.values(S.data.items)) {
      const r = map.get(key(item));
      if (!r || !item.first) continue;
      const independent = item.independent || item.first === 'independent' || item.latest === 'independent';
      if (item.remembered) r.dates.push(item.remembered);
      r.level = Math.max(r.level, independent ? 2 : item.first !== 'skipped' || item.answeredAt ? 1 : 0);
      const time = item.answeredAt || item.remembered || item.seen || 0;
      if (time >= r.last && item.latest !== 'skipped') {
        r.last = time;
        r.weak = ['missed', 'helped'].includes(item.latest);
      }
    }
    for (const row of S.reviewQueue()) {
      if (row.reason === 'skipped') continue;
      const it = S.data.items[row.id];
      const r = it && map.get(key(it));
      if (r && (!r.review || r.review.due > row.due)) r.review = row;
    }
    for (const r of map.values()) if (r.dates.length) {
      const first = new Date(Math.min(...r.dates));
      first.setDate(first.getDate() + 7);
      r.next = first.getTime();
      r.level = Math.max(...r.dates) >= r.next ? 4 : 3;
      if (r.level === 4) r.masteredAt = Math.min(...r.dates.filter(t => t >= r.next));
    }
    return map;
  }
  function variation(q, now) {
    const lesson = G.lessons[q.lesson];
    if (!lesson || !q.skill) return;
    const r = skills().get(key(q));
    // Two rows for one skill may be due together. Save the next unseen problem for next week.
    if (r?.level === 3 && r.next > now) return;
    return [...(lesson.recall || []), ...(lesson.practice || [])]
      .find(x => !x.lessonOnly && x.skill === q.skill && !S.seen(x.id));
  }
  const medals = ['', 'Bronze', 'Silver', 'Gold', 'Perfect'];
  const medal = pct => pct === 1 ? 4 : pct >= .9 ? 3 : pct >= .8 ? 2 : pct >= .7 ? 1 : 0;
  function recordRun(kind, unit, pct, results, day) {
    const j = state();
    const answered = results.filter(r => r.outcome !== 'skipped').length;
    const complete = answered === results.length;
    const run = { kind, unit, pct, time: Date.now(), day: day || date(), answered, size: results.length,
      complete, independent: results.filter(r => r.outcome === 'independent').length };
    if (kind === 'daily' && j.runs.some(a => a.kind === kind && a.day === day && a.complete)) return run;
    j.runs.push(run);
    if (unit && kind === 'unit' && complete) j.best[unit] = Math.max(j.best[unit] || 0, medal(pct));
    award();
    S.flush();
    return run;
  }

  function catalogue(rows, week) {
    const d = S.data, j = state(), list = [];
    const items = Object.values(d.items);
    const completed = Object.values(d.lessons).filter(l => l.done).length;
    const subjects = G.subjects.map(s => {
      const lessons = P.lessons(s.id);
      return { s, total: lessons.length, count: lessons.filter(l => d.lessons[l.id]?.done).length };
    });
    const runs = j.runs.filter(r => r.complete);
    const add = (id, icon, title, text, n, goal = 1) => {
      if (goal) list.push({ id, icon, title, text, n: Math.min(n, goal), goal, earned: j.badges[id] });
    };
    const series = (id, icon, n, targets, names, text) => targets.forEach((target, i) =>
      add(id + target, icon, names[i], text.replace('%', target), n, target));
    add('answer', 'spark', 'First step', 'Answer your first question', items.filter(x => x.answeredAt || x.first && x.first !== 'skipped').length);
    add('lesson', 'book', 'Chapter one', 'Complete your first lesson', completed);
    add('review', 'loop', 'Still got it', 'Solve a new problem independently when due', rows.filter(x => x.level >= 3).length);
    add('all', 'compass', 'Well rounded', 'Complete a lesson in each subject', subjects.filter(x => x.count).length, 4);
    series('lesson', 'book', completed, [5, 15, 30, 60, 100],
      ['Finding a rhythm', 'Page turner', 'Deep dive', 'Going the distance', 'Century club'], 'Complete % lessons');
    for (const { s, total, count } of subjects) add('subject-' + s.id, 'flag', s.short + ' finish', 'Complete every available ' + s.short + ' lesson', count, total);
    series('days', 'sun', week.days.length, [3, 10, 30, 60, 100],
      ['Showing up', 'Steady start', 'A month of study', 'Day by day', 'One hundred days'], 'Study on % different days');
    series('weeks', 'fire', week.metCount, [1, 3, 6, 12], ['On target', 'Building momentum', 'Steady pace', 'In stride'],
      'Meet your weekly goal % times');
    list.find(b => b.id === 'weeks1').text = 'Meet your first weekly goal';
    add('streak', 'fire', 'Four in a row', 'Build a four-week streak', week.best, 4);
    add('return', 'sun', 'Welcome back', 'Study after a break of at least seven days',
      +week.days.some((x, i, a) => i && shift(P.dateOf(a[i-1]), 8) <= P.dateOf(x)));
    series('master', 'star', rows.filter(x => x.level === 4).length, [1, 10, 25, 50, 100, 250],
      ['First mastery', 'Long-term memory', 'Strong foundation', 'Lasting skills', 'A hundred strengths', 'A wealth of knowledge'], 'Master % skills');
    list.find(b => b.id === 'master1').text = 'Master your first skill';
    series('correct', 'loop', items.filter(x => x.revised).length, [1, 10, 25, 50],
      ['Second look', 'Persistence', 'Turning it around', 'Learning from feedback'], 'Correct % different questions after coaching');
    list.find(b => b.id === 'correct1').text = 'Correct an answer after coaching';
    series('solved', 'check', items.filter(x => x.independent || x.first === 'independent' || x.latest === 'independent').length,
      [10, 50, 100, 500, 1000], ['Ten strong', 'Fifty solutions', 'Independent thinker', 'Problem solver', 'A thousand answers'], 'Solve % different questions independently');
    for (const [kind, title, icon, names] of [
      ['daily', 'Daily Five', 'sun', ['Five for today', 'Daily habit', 'Twenty-five sets']],
      ['comeback', 'Comeback Challenge', 'loop', ['Back in action', 'Fresh start', 'Comeback regular']],
      ['unit', 'Unit Challenge', 'flag', ['Challenge accepted', 'Taking on units', 'Unit explorer']],
      ['mixed', 'Mixed Challenge', 'compass', ['Mix it up', 'Change of pace', 'Across the subjects']]
    ]) [1, 5, 25].forEach((n, i) => add(kind + n, icon, names[i], 'Finish ' + (n === 1 ? 'a ' + title : n + ' rounds of ' + title),
      runs.filter(a => a.kind === kind).length, n));
    add('medal', 'star', 'On the podium', 'Earn a unit medal', Object.values(j.best).filter(Boolean).length);
    add('perfect', 'gem', 'Flawless five', 'Earn a perfect medal in five units', Object.values(j.best).filter(x => x === 4).length, 5);
    add('sweep', 'gem', 'Clean sweep', 'Solve all five Daily Five questions independently',
      +runs.some(r => r.kind === 'daily' && r.independent === 5));
    add('rebound', 'loop', 'Full circle', 'Solve every question independently in a comeback of three or more',
      +runs.some(r => r.kind === 'comeback' && r.size >= 3 && r.independent === r.size));
    const essays = d.essays.filter(e => e.text?.trim());
    const scored = e => e.scores?.length === 3 && e.scores.every(n => n != null);
    add('essay', 'pen', 'Finding your voice', 'Finish an essay', essays.filter(e => e.finishedAt || scored(e)).length);
    add('edit', 'pen', 'Another draft', 'Revise a finished essay', essays.filter(e => e.revised).length);
    add('score', 'pen', 'Self review', 'Score all three traits of an essay', essays.filter(scored).length);
    add('test', 'flag', 'Full distance', 'Submit a practice test with every question answered', d.attempts.filter(a => a.skips === 0).length);
    return list;
  }

  function snapshot(announce = false) {
    const j = state(), week = weeks(), rows = [...skills().values()];
    const badges = catalogue(rows, week);
    const fresh = badges.filter(b => !b.earned && b.n >= b.goal);
    for (const b of fresh) b.earned = j.badges[b.id] = Date.now();
    if (fresh.length) {
      if (announce) G.toast('Achievement earned · ' + fresh[0].title + (fresh.length > 1 ? ' + ' + (fresh.length-1) : ''));
      S.save();
    }
    const earned = badges.filter(b => b.earned).sort((a,b) => b.earned - a.earned);
    for (const b of badges) {
      if (!b.earned && ['sweep', 'rebound'].includes(b.id)) {
        b.title = 'Hidden achievement';
        b.text = b.id === 'sweep' ? 'A surprise awaits in Daily Five' : 'A surprise awaits in the Comeback Challenge';
        b.icon = 'spark';
      }
    }
    const next = badges.filter(b => !b.earned && b.n).sort((a,b) => b.n/b.goal - a.n/a.goal)[0] ||
      badges.find(b => !b.earned);
    return { rows, badges, earned, next, week, mastered: rows.filter(x => x.level === 4) };
  }
  function award() { return snapshot(true); }
  function study(batch) {
    state().days[date()] = true;
    // Tests report all of their items together. Award once after submission.
    if (!batch) award();
  }
  G.journey = { state, study, weeks, setGoal, pause, skills, units, levels, snapshot, award, key, date,
    variation, medals, medal, recordRun };
})(window.GED);
