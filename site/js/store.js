/* Progress storage. Everything lives in this browser's localStorage, one record per learner profile.
   No accounts, no server. Learners can back up / restore their progress as a JSON file. */
(function () {
  'use strict';
  const GED = window.GED;
  const INDEX_KEY = 'ged.profiles';
  const COLORS = ['#2563eb', '#16a34a', '#c2410c', '#9333ea', '#0891b2', '#be123c', '#4d7c0f', '#b45309'];

  let memoryFallback = {};
  const ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return memoryFallback[k] || null; } },
    set: function (k, v) {
      try { localStorage.setItem(k, v); return true; }
      catch (e) { memoryFallback[k] = v; GED.toast && GED.toast('Could not save progress (browser storage is full or blocked).'); }
    },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { delete memoryFallback[k]; } }
  };

  function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  function blank(name) {
    return { version: 1, name: name, created: Date.now(), lessons: {}, attempts: [], inProgress: {}, review: {}, items: {}, essays: [], activity: {}, lastLesson: null, settings: {} };
  }

  function readIndex() {
    let idx = null;
    try { idx = JSON.parse(ls.get(INDEX_KEY)); } catch (e) { idx = null; }
    if (!idx || !Array.isArray(idx.list) || !idx.list.length) {
      const id = uid();
      idx = { current: id, list: [{ id: id, name: 'Learner', color: COLORS[0] }] };
      ls.set(INDEX_KEY, JSON.stringify(idx));
      ls.set('ged.p.' + id, JSON.stringify(blank('Learner')));
    }
    if (!idx.list.some(function (p) { return p.id === idx.current; })) idx.current = idx.list[0].id;
    return idx;
  }

  let index = readIndex();
  let saved;
  let data = load(index.current);

  function load(id) {
    let d = null;
    saved = ls.get('ged.p.' + id);
    try { d = JSON.parse(saved); } catch (e) { d = null; }
    const p = index.list.find(function (x) { return x.id === id; });
    const base = blank(p ? p.name : 'Learner');
    if (!d || typeof d !== 'object') return base;
    for (const k in base) if (d[k] === undefined) d[k] = base[k];
    return d;
  }

  // Review and examples can run in another tab. Apply its edits in place so
  // an open quiz keeps its draft references and any answers still being saved.
  function mergeUpdates(local, before, after) {
    const record = v => v && typeof v === 'object' && !Array.isArray(v);
    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
      if (key === '__proto__') continue;
      const old = before[key], next = after[key];
      if (old === next || (Array.isArray(old) && JSON.stringify(old) === JSON.stringify(next))) continue;
      if (record(local[key]) && record(old) && record(next)) {
        mergeUpdates(local[key], old, next);
      } else if (JSON.stringify(local[key]) === JSON.stringify(old)) {
        if (next === undefined) delete local[key];
        else local[key] = next;
      }
    }
  }
  function sync() {
    const latest = ls.get('ged.p.' + index.current);
    if (!latest || latest === saved) return;
    let before, after;
    try {
      before = JSON.parse(saved || '{}');
      after = JSON.parse(latest);
    } catch (e) { return; }
    if (!before || !after || !after.review) return;
    mergeUpdates(data, before, after);
    saved = latest;
    if (JSON.stringify(before.review) !== JSON.stringify(after.review)) window.dispatchEvent(new Event('ged-review-change'));
  }
  window.addEventListener('storage', function (event) {
    if (event.key === 'ged.p.' + index.current) sync();
  });

  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 150);
  }
  function flush() {
    clearTimeout(saveTimer);
    sync();
    const value = JSON.stringify(data);
    if (value === saved) return;
    if (ls.set('ged.p.' + index.current, value)) saved = value;
  }
  window.addEventListener('beforeunload', flush);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) flush();
    else sync();
  });

  function touch(batch = false) {
    const d = today();
    data.activity[d] = (data.activity[d] || 0) + 1;
    GED.journey?.study(batch);
  }

  const Store = (GED.store = {
    get data() { return data; },
    profiles: function () { return index.list.slice(); },
    currentProfile: function () { return index.list.find(function (p) { return p.id === index.current; }); },

    addProfile: function (name) {
      const id = uid();
      const color = COLORS[index.list.length % COLORS.length];
      index.list.push({ id: id, name: name, color: color });
      ls.set('ged.p.' + id, JSON.stringify(blank(name)));
      Store.switchProfile(id);
      return id;
    },
    renameProfile: function (id, name) {
      const p = index.list.find(function (x) { return x.id === id; });
      if (!p) return;
      p.name = name;
      if (id === index.current) data.name = name;
      ls.set(INDEX_KEY, JSON.stringify(index));
      flush();
    },
    deleteProfile: function (id) {
      if (index.list.length <= 1) { Store.resetProgress(); return; }
      index.list = index.list.filter(function (x) { return x.id !== id; });
      ls.del('ged.p.' + id);
      if (index.current === id) index.current = index.list[0].id;
      ls.set(INDEX_KEY, JSON.stringify(index));
      data = load(index.current);
    },
    switchProfile: function (id) {
      flush();
      index.current = id;
      ls.set(INDEX_KEY, JSON.stringify(index));
      data = load(id);
    },
    resetProgress: function () {
      const name = data.name;
      data = blank(name);
      flush();
    },

    // Study preferences travel with the profile in backups. A session is a
    // learner's check-in, independent of quiz scores and review intervals.
    savePlan: function (plan, name) {
      if (!data.settings || typeof data.settings !== 'object' || Array.isArray(data.settings)) data.settings = {};
      data.settings.onboarding = plan ? 'complete' : 'skipped';
      if (plan) data.settings.plan = plan;
      if (plan) GED.journey?.setGoal(plan.days.length);
      if (name && name !== Store.currentProfile().name) Store.renameProfile(index.current, name);
      else flush();
    },
    studyActivity: function (kind, value = true) {
      const settings = data.settings;
      if (!GED.planner.valid(settings?.plan)) return;
      const date = today(), subject = GED.planner.current(settings.plan, data);
      if (settings.studyDay?.date !== date || settings.studyDay.subject !== subject) {
        settings.studyDay = { date, subject, started: true };
      }
      settings.studyDay[kind] = value;
      flush();
    },
    finishStudy: function () {
      const settings = data.settings;
      if (!GED.planner.valid(settings?.plan)) return;
      if (!settings.sessions || typeof settings.sessions !== 'object' || Array.isArray(settings.sessions)) settings.sessions = {};
      settings.sessions[today()] = GED.planner.current(settings.plan, data);
      flush();
    },

    // ---- lessons ----
    // A unit skip changes the path only. Keep all evidence of work intact.
    setUnitSkipped: function (unitId, skipped) {
      const units = data.skippedUnits || (data.skippedUnits = {});
      if (skipped) units[unitId] = true;
      else delete units[unitId];
      flush();
    },
    lesson: function (id) { return data.lessons[id] || null; },
    visitLesson: function (id) {
      const l = data.lessons[id] || (data.lessons[id] = {});
      l.visited = l.visited || Date.now();
      data.lastLesson = id;
      save();
    },
    recordQuiz: function (id, pct) {
      const l = data.lessons[id] || (data.lessons[id] = {});
      l.quizTries = (l.quizTries || 0) + 1;
      l.quizBest = Math.max(l.quizBest || 0, pct);
      l.quizLast = pct;
      if (pct >= 0.8 && !l.done) l.done = Date.now();
      GED.journey?.award();
      save();
    },
    markLessonDone: function (id, done) {
      const l = data.lessons[id] || (data.lessons[id] = {});
      if (done) l.done = l.done || Date.now(); else delete l.done;
      if (done) touch();
      save();
    },

    // Each item keeps its original outcome. Revisions and early practice never replace it.
    seen: function (id) { return !!(data.items[id]?.seen || (data.review[id] && data.review[id].reason !== 'skipped')); },
    present: function (q) {
      const fresh = !Store.seen(q.id);
      if (!data.items[q.id]) {
        data.items[q.id] = { lesson: q.lesson, skill: q.skill };
      }
      if (!data.items[q.id].seen) {
        data.items[q.id].seen = Date.now();
        save();
      }
      return fresh;
    },
    recordAnswer: function (q, correct, source, options = {}) {
      if (!q || !q.id) return;
      if (!options.unseen) Store.present(q);
      const item = data.items[q.id] || (data.items[q.id] = { lesson: q.lesson, skill: q.skill });
      const key = options.reviewId || q.id;
      const r = data.review[key];
      const now = Date.now();
      const state = options.skipped ? 'skipped' : !correct ? 'missed' : options.help ? 'helped' : 'independent';
      if (!item.first) {
        item.first = state;
        item.response = options.response;
        item.usedHelp = !!options.help;
      }
      item.latest = state;
      if (!options.skipped) {
        item.answeredAt = now;
        if (state === 'independent') item.independent = true;
      }
      const schedule = function (days, streak) {
        const due = new Date(now);
        due.setDate(due.getDate() + days);
        data.review[key] = {
          wrong: ((r && r.wrong) || 0) + (state === 'missed' ? 1 : 0),
          src: (r && r.src) || source || q._src, reason: state,
          last: now, due: due.getTime(), streak: streak,
          practiceId: q.id !== key && !correct ? q.id : undefined
        };
      };
      if (options.skipped) {
        if (!r) schedule(0, 0);
        else if (q.id !== key && !data.review[q.id]) {
          // Keep the skipped variation accessible without replacing the original due check.
          data.review[q.id] = { reason: 'skipped', src: q._src, last: now, due: now, streak: 0, wrong: 0 };
        }
      } else if (r && r.reason !== 'skipped' && now < r.due) {
        // Practice between reviews never brings a scheduled check forward or postpones it.
        if (!correct) r.wrong = (r.wrong || 0) + 1;
      } else if (state === 'missed' || state === 'helped') {
        schedule(1, 0);
      } else if (r && r.reason === 'skipped') {
        delete data.review[key];
      } else if (r && options.delayed && options.reviewId && now >= r.due && options.started >= r.due) {
        // Familiar reviews may leave the deck, but only new problems measure transfer.
        if (options.fresh && q.id !== key) item.remembered = now;
        if (r.streak >= 1) delete data.review[key];
        else schedule(7, 1);
      } else if (!r && ((q.followUp && !item.scheduled) || options.scheduleSkill)) {
        schedule(1, 0);
      }
      if (q.followUp) item.scheduled = true;
      if (!options.skipped) touch(!!options.batch);
      save();
      return state;
    },
    recordRevision: function (q) {
      const item = data.items[q.id];
      if (item) { item.latest = 'helped'; item.revised = true; item.answeredAt = Date.now(); touch(); save(); }
    },
    reviewQueue: function () {
      return Object.keys(data.review).map(function (id) { return Object.assign({ id: id }, data.review[id]); });
    },
    clearReview: function () { data.review = {}; save(); },

    // ---- practice tests ----
    testActivity: function () {
      const j = GED.journey?.state();
      if (j && !j.days[today()]) { touch(true); save(); }
    },
    // One counter per ID survives the 200-result cap and deliberate restarts.
    formHistory: function (id) {
      if (data.testDraws?.[id]) return data.testDraws[id];
      const forms=Store.attempts(id).map(a=>a.form).filter(Boolean);
      if(data.inProgress[id]?.form) forms.push(data.inProgress[id].form);
      const counts={};
      for(const form of forms) for(const key of form.ids) counts[key]=(counts[key]||0)+1;
      return {last:forms.at(-1),counts};
    },
    recordForm: function (id,form) {
      const {counts}=Store.formHistory(id);
      for(const key of form.ids) counts[key]=(counts[key]||0)+1;
      data.testDraws ??= {};
      data.testDraws[id]={last:form,counts};
      save();
    },
    saveInProgress: function (testId, state) { data.inProgress[testId] = state; save(); },
    getInProgress: function (testId) { return data.inProgress[testId] || null; },
    clearInProgress: function (testId) { delete data.inProgress[testId]; save(); },
    recordAttempt: function (a) {
      a.id = uid();
      data.attempts.push(a);
      if (data.attempts.length > 200) data.attempts = data.attempts.slice(-200);
      GED.journey?.award();
      flush();
      return a.id;
    },
    attempts: function (testId) {
      return data.attempts.filter(function (a) { return !testId || a.testId === testId; });
    },
    attempt: function (id) { return data.attempts.find(function (a) { return a.id === id; }); },

    // ---- essays ----
    saveEssay: function (e) {
      const i = data.essays.findIndex(function (x) { return x.id === e.id; });
      if (i >= 0) data.essays[i] = e; else data.essays.push(e);
      if (data.essays.length > 50) data.essays = data.essays.slice(-50);
      if (e.text?.trim()) {
        const j = GED.journey?.state();
        if (j && !j.days[today()]) touch();
        else if (j && ((e.finishedAt && !j.badges.essay) || (e.revised && !j.badges.edit) ||
          (e.scores?.every(x => x != null) && !j.badges.score))) GED.journey.award();
      }
      save();
    },
    deleteEssay: function (id) { data.essays = data.essays.filter(function (x) { return x.id !== id; }); save(); },

    // ---- activity ----
    streak: function () { return GED.journey.weeks().streak; },

    // ---- backup ----
    exportJSON: function () {
      flush();
      return JSON.stringify({ app: 'ged-study-hub', exported: new Date().toISOString(), profile: data }, null, 2);
    },
    importJSON: function (text, asNew) {
      const obj = JSON.parse(text);
      const p = obj && obj.app === 'ged-study-hub' ? obj.profile : null;
      if (!p || typeof p !== 'object' || !p.lessons) throw new Error('This file is not a GED Study Hub backup.');
      if (asNew) {
        const id = Store.addProfile(p.name || 'Imported');
        data = Object.assign(blank(p.name || 'Imported'), p);
        flush();
        return id;
      }
      data = Object.assign(blank(data.name), p, { name: data.name });
      flush();
      return index.current;
    },
    save: save,
    flush: flush,
    uid: uid
  });
})();
