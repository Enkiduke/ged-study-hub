/* Calendar calculations and study suggestions. Never change grading or review records here. */
(function () {
  'use strict';
  const GED = window.GED;
  const durations = [15, 30, 45, 60];
  const goals = ['learn', 'focus', 'practice'];
  // Older plans used a separate goal for resuming. Keep their saved settings.
  const goal = p => p.goal === 'continue' ? 'learn' : p.goal;
  const pad = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  // Use local calendar days, including across daylight saving transitions.
  const shift = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
  function dateOf(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value)) return null;
    const d = new Date(value + 'T12:00:00');
    return key(d) === value ? d : null;
  }
  // Single-subject backups store the subject fields directly on the plan.
  function subjects(p) {
    return p.subjects ?? [{ subject: p.subject, start: p.start || '', target: p.target || '', topics: p.topics }];
  }
  function valid(p) {
    if (!p) return false;
    const list = subjects(p);
    return Array.isArray(list) && list.length > 0 && list.length <= 4 &&
      list.every(t => t && GED.subject(t.subject) && (!t.target || !!dateOf(t.target))) &&
      new Set(list.map(t => t.subject)).size === list.length &&
      goals.includes(goal(p)) && durations.includes(p.minutes) &&
      Array.isArray(p.days) && p.days.length > 0 && p.days.length <= 7 && new Set(p.days).size === p.days.length &&
      p.days.every(n => Number.isInteger(n) && n >= 0 && n <= 6);
  }
  function unused(data) {
    return !data.lastLesson && !['activity', 'lessons', 'items', 'attempts', 'review', 'essays', 'inProgress', 'skippedUnits']
      .some(k => Object.keys(data[k] || {}).length);
  }
  function lessons(subject) {
    return GED.allLessons(subject).map(x => x.lesson).filter(l => GED.lessons[l.id]);
  }
  function skipped(id, data) {
    return data.skippedUnits?.[GED.findLessonMeta(id)?.unit?.id] === true;
  }
  function pending(id, data) {
    return !data.lessons[id]?.done && !skipped(id, data);
  }
  function belongs(row, data, subject) {
    const lesson = data.items[row.id]?.lesson || (row.src?.startsWith('lesson:') && row.src.slice(7));
    return (GED.findLessonMeta(lesson)?.subject.id === subject && !skipped(lesson, data)) ||
      (GED.testArchive || GED.testList).some(t => t.subject === subject && row.src === 'test:' + t.id);
  }
  function topics(p, all) {
    if (p.goal !== 'focus' || !Array.isArray(p.topics)) return [];
    return [...new Set(p.topics)].map(id => all.find(l => l.id === id)).filter(Boolean);
  }
  function resumePriority(id, data) {
    const rec = data.lessons[id];
    if (!rec || !pending(id, data)) return 0;
    const last = id === data.lastLesson ? 1 : 0;
    if (rec.quizDraft) return 4 + last;
    if (rec.section) return 2 + last;
    return rec.visited ? last : 0;
  }
  function lessonHref(id, data) {
    const rec = data.lessons[id];
    return '#/lesson/' + id + (rec?.quizDraft || rec?.section ? '/resume' : '');
  }
  function ordered(p, data, all, chosen) {
    // Rotate before dropping completed lessons so finishing a chosen topic
    // advances to the next one. Earlier lessons remain in the workload.
    const start = all.findIndex(l => l.id === p.start);
    const sequence = start < 0 ? all : all.slice(start).concat(all.slice(0, start));
    const remaining = sequence.filter(l => pending(l.id, data));
    if (start >= 0 && pending(p.start, data)) return remaining;
    // Explicit topics lead. Resume unfinished work within each group, keeping
    // the learner's chosen order or curriculum order when there is no bookmark.
    const resume = (a, b) => resumePriority(b.id, data) - resumePriority(a.id, data);
    const selected = chosen.filter(l => !data.lessons[l.id]?.done);
    return selected.sort(resume).concat(remaining.filter(l => !selected.includes(l)).sort(resume));
  }

  function calendar(p, now, active, minutes, capacity) {
    const today = shift(now, 0);
    const target = dateOf(p.target);
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const d = shift(today, i);
      if (p.days.includes(d.getDay())) days.push(d);
    }
    const nth = i => shift(days[i % days.length], 7 * Math.floor(i / days.length));
    const needed = Math.ceil(Math.max(0, minutes - (active ? capacity.today : 0)) / capacity.full);
    const finish = needed ? nth(needed - 1) : today;
    const sessions = needed + (active && capacity.today > 0 && minutes > 0 ? 1 : 0);
    let available = null;
    if (target) {
      available = active && today < target && capacity.today > 0 ? 1 : 0;
      // Count full weeks arithmetically, even for distant dates in imported plans.
      const ordinal = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
      for (const d of days) available += Math.max(0, Math.ceil((ordinal(target) - ordinal(d)) / 7));
    }
    return { finish, sessions, available, next: days[0], target, tight: !!(target && minutes && finish >= target) };
  }

  function subjectModel(p, data, now, active, finished) {
    const today = key(now);
    const settings = data.settings || {};
    const day = settings.studyDay?.date === today && settings.studyDay.subject === p.subject ? settings.studyDay : {};
    const all = lessons(p.subject);
    const included = all.filter(l => !skipped(l.id, data));
    const chosen = topics(p, included);
    const remaining = ordered(p, data, all, chosen);
    const rows = Object.entries(data.review).map(([id, r]) => ({ ...r, id })).filter(r =>
      r.reason !== 'skipped' && belongs(r, data, p.subject)).sort((a, b) => a.due - b.due);
    const due = rows.filter(r => r.due <= now.getTime());
    const weak = Object.values(data.items).find(it => ['missed', 'helped'].includes(it.latest) &&
      included.some(l => l.id === it.lesson));
    const focus = all.find(l => l.id === weak?.lesson);
    const practiceFirst = p.goal === 'practice';
    const practiceBudget = Math.max(5, Math.round(p.minutes * (practiceFirst ? 0.6 : 0.2) / 5) * 5);
    const full = p.minutes - practiceBudget;
    const completed = all.filter(l => data.lessons[l.id]?.done && key(new Date(data.lessons[l.id].done)) === today);
    const left = Math.max(0, full - completed.reduce((sum, l) => sum + l.min, 0));
    const minutes = remaining.reduce((n, l) => n + l.min, 0);
    const timing = calendar(p, now, active, minutes, { full, today: left });
    const week = Array.from({ length: 7 }, (_, i) => {
      const date = shift(now, i);
      const done = settings.sessions?.[key(date)] === p.subject;
      return { date, done, study: done || p.days.includes(date.getDay()) || (!i && active) };
    });

    const tasks = [];
    const review = day.review || due.length;
    const reviewMinutes = review ? Math.min(practiceBudget, 5 * Math.ceil(review / 2)) : 0;
    if (reviewMinutes) tasks.push({ kind: 'review', title: 'Review due questions', minutes: reviewMinutes,
      href: '#/plan/review', done: !!day.review });
    let budget = full;
    for (const lesson of completed.concat(remaining)) {
      if (budget <= 0) break;
      const rec = data.lessons[lesson.id];
      const time = Math.min(budget, lesson.min);
      const resume = !rec?.done && (rec?.quizDraft || rec?.section);
      const label = rec?.done ? '' : rec?.quizDraft ? 'Resume quiz · ' : resume ? 'Continue · ' :
        time < lesson.min ? 'Start · ' : '';
      tasks.push({ kind: 'lesson', title: label + lesson.title, minutes: time, done: !!rec?.done,
        split: !rec?.done && time < lesson.min, id: lesson.id,
        href: lessonHref(lesson.id, data) });
      budget -= time;
    }
    const practiceMinutes = practiceBudget - reviewMinutes + budget;
    if (practiceMinutes && included.length) {
      const topic = practiceFirst ? focus : chosen.find(l => completed.includes(l)) ||
        (chosen.includes(remaining[0]) && remaining[0]);
      const task = { kind: 'practice', minutes: practiceMinutes, done: !!day.practice,
        title: topic ? 'Practice · ' + ((practiceFirst && weak.skill) || topic.title) : 'Mixed ' + GED.subject(p.subject).short + ' practice',
        lesson: topic?.id, skill: practiceFirst && weak?.skill, href: '#/plan/practice' };
      if (practiceFirst && (!p.start || !pending(p.start, data)) && !resumePriority(remaining[0]?.id, data)) tasks.splice(reviewMinutes ? 1 : 0, 0, task);
      else tasks.push(task);
    }
    return { ...timing, subject: p.subject, week, today, active, finished, remaining, all, included, chosen, tasks, due,
      upcoming: rows.length - due.length, first: tasks.find(t => !t.done) };
  }

  // Allocate a single session per study day. Rotate after actual study, not
  // after missed dates. Keep the active subject stable through quiz completion.
  function rotation(p, data, now = new Date()) {
    const list = subjects(p).slice().sort((a, b) => (a.target || '9999-12-31').localeCompare(b.target || '9999-12-31'));
    const today = key(now);
    const settings = data.settings || {};
    const sessions = settings.sessions || {};
    const selected = id => list.some(t => t.subject === id);
    const day = settings.studyDay;
    const finished = selected(sessions[today]);
    const started = day?.date === today && selected(day.subject) && !!day.started;
    const pinned = finished ? sessions[today] : started ? day.subject : null;
    const previous = Object.keys(sessions).filter(d => d < today && selected(sessions[d])).sort().pop();
    const last = day?.started && day.date < today && (!previous || day.date > previous) && selected(day.subject) ?
      day.subject : sessions[previous];
    const offset = pinned ? list.findIndex(t => t.subject === pinned) : list.findIndex(t => t.subject === last) + 1;
    const order = list.slice(offset).concat(list.slice(0, offset));
    // Keep a session pinned through completed work, but move on if the
    // learner opted out of every unit in the active subject.
    const unfinished = order.filter(t => (finished && t.subject === pinned) ||
      lessons(t.subject).some(l => !skipped(l.id, data) && (t.subject === pinned || !data.lessons[l.id]?.done)));
    return { order: unfinished.length ? unfinished : order, started, finished };
  }
  function current(p, data, now) {
    return rotation(p, data, now).order[0].subject;
  }

  function build(p, data, now = new Date(), startNow = false) {
    const { order, started, finished } = rotation(p, data, now);
    const active = !finished && (startNow || started || p.days.includes(now.getDay()));
    const focus = order[0].subject;
    const models = subjects(p).map(t => subjectModel({ ...p, ...t }, data, now,
      active && t.subject === focus, finished && t.subject === focus));
    const primary = models.find(m => m.subject === focus);
    if (models.length === 1) return { ...primary, models, nextSubject: focus };

    // Estimate each finish from its own share of the calendar. Reassign dates
    // as subjects finish so the same time never counts toward two subjects.
    const turns = order.map(t => models.find(m => m.subject === t.subject));
    const left = new Map(models.map(m => [m, m.sessions]));
    const schedule = [];
    function assign(m, date) {
      schedule.push({ subject: m.subject, date });
      if (left.get(m)) {
        left.set(m, left.get(m) - 1);
        m.finish = date;
      }
    }
    if (active || finished) {
      if (active && primary.sessions > 0 && primary.tasks.some(t => t.kind === 'lesson' && !t.done)) {
        assign(primary, shift(now, 0));
      }
      turns.push(turns.shift());
    }
    let date = shift(now, 0);
    const nextDay = () => {
      do { date = shift(date, 1); } while (!p.days.includes(date.getDay()));
      return date;
    };
    const queue = turns.filter(m => left.get(m));
    while (queue.length) {
      const m = queue.shift();
      assign(m, nextDay());
      if (left.get(m)) queue.push(m);
    }
    const future = schedule.filter(slot => key(slot.date) > primary.today);
    for (const m of models) {
      if (m.target && m.sessions) {
        m.tight = m.finish >= m.target;
        m.available = schedule.filter(slot => slot.subject === m.subject && slot.date < m.target).length;
      }
    }
    const upcoming = future.slice(0, Math.max(3, models.length));
    return { ...primary, models, upcomingSessions: upcoming, nextSubject: upcoming[0]?.subject || turns[0].subject };
  }

  GED.planner = { key, dateOf, valid, unused, lessons, skipped, pending, build, subjects, current, durations, goals, goal, topics, resumePriority, lessonHref };
})();
