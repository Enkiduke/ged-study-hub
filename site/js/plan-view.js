/* First visit, plan editing and the learner's daily dashboard. */
(function () {
  'use strict';
  const GED = window.GED;
  const { h, store: Store, planner: P, views: V } = GED;
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const titles = ['What should we call you?', 'What would you like to accomplish?',
    'Which subjects would you like to study?', 'When can you study?'];
  const goalText = {
    learn: ['Learn from the beginning', 'Build your skills step by step, in lesson order.'],
    focus: ['Start where I need help', 'Choose specific topics to learn and practice first.'],
    practice: ['Practice and review', 'Spend more time on questions and skills you missed.']
  };
  const button = (text, onclick, style = '') => h('button.btn' + style, { type: 'button', onclick }, text);
  const dateLabel = date => date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  const nextDate = date => date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
  const nameOf = () => Store.currentProfile().name;
  const greeting = (message, name) => message + (name && name !== 'Learner' ? ', ' + name : '') + '!';
  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

  function goHome() {
    if (!location.hash || location.hash === '#/') GED.app.refresh();
    else location.hash = '#/';
  }

  function pace(plan, model) {
    if (!model.remaining.length) return h('p.plan-good', model.included.length < model.all.length ?
      'No lessons left in this subject. You can undo a skip on your learning path.' : 'You’ve completed all available lessons in this subject.');
    const box = h('div.plan-pace',
      h('p', h('strong', 'Estimated lesson finish · ' + dateLabel(model.finish))),
      h('p', plural(model.remaining.length, 'lesson') + ' left · About ' + plural(model.sessions, 'study session')));
    if (model.target) {
      const expired = P.key(model.target) <= model.today;
      const suggestions = [];
      if (plan.days.length < 7) suggestions.push('add a study day');
      if (plan.minutes < 60) suggestions.push('try longer sessions');
      suggestions.push('change your target date');
      box.append(h('p.' + (model.tight ? 'plan-warning' : 'plan-good'),
        expired ? 'Your target date is today or has passed. Choose a new date or keep studying at your own pace.' :
          model.tight ? 'Time is tight. You have ' + plural(model.available, 'study day') + ' before your test. You could ' +
            suggestions.join(' or ') + '.' :
            'On pace to cover the lessons before your test · ' + plural(model.available, 'study day') + ' available.'));
    }
    return box;
  }

  const subjectNames = model => model.models.map(m => GED.subject(m.subject).short).join(', ');

  function outlook(plan, model, paused = false) {
    const box = h('div.plan-outlook');
    for (const m of model.models) {
      const s = GED.subject(m.subject);
      box.append(h('div.plan-forecast', { subjectTheme: s },
        h('strong', GED.subjectIcon(s), s.short),
        m.target && h('span.small', ' · Target test date ' + dateLabel(m.target)),
        m.chosen.length > 0 && h('p.small', 'Your topics · ' + m.chosen.map(l =>
          (Store.lesson(l.id)?.done ? '✓ ' : '') + l.title).join(' · ')),
        !paused && pace(plan, m)));
    }
    if (!paused && model.models.some(m => m.remaining.length)) {
      box.append(h('p.small', 'Estimates include lesson time and practice. They can change as you study and don’t predict your test score.'));
    }
    return box;
  }

  function options(label, name, choices, selected, change, multiple = false) {
    const group = h('fieldset.plan-options.plan-' + name, h('legend', label));
    for (const [value, text, detail] of choices) {
      const input = h('input', { type: multiple ? 'checkbox' : 'radio', name, value: String(value),
        checked: multiple ? selected.includes(value) : value === selected,
        onchange: () => change(value, input.checked) });
      const subject = name === 'subject' && GED.subject(value);
      group.append(h('label', { subjectTheme: subject }, input, GED.subjectIcon(subject), h('span', h('strong', text), detail && h('span.small', detail))));
    }
    return group;
  }

  function topicPicker(subject, track, error) {
    const all = P.lessons(subject.id);
    const lookup = new Map(all.map(l => [l.id, l]));
    const topics = track.topics = P.topics({ goal: 'focus', topics: track.topics }, all).map(l => l.id);
    const list = h('ol.plan-topics', { 'aria-live': 'polite' });
    const select = h('select.text-input', { id: 'topics-' + subject.id, onchange: () => {
      if (!select.value) return;
      topics.push(select.value);
      error.hidden = true;
      render();
    } });
    function render() {
      select.replaceChildren(h('option', { value: '' }, topics.length ? 'Add another topic (optional)' : 'Choose a topic'));
      for (const unit of subject.units) {
        const options = unit.lessons.filter(l => lookup.has(l.id) && P.pending(l.id, Store.data) && !topics.includes(l.id));
        if (options.length) select.append(h('optgroup', { label: unit.title },
          options.map(l => h('option', { value: l.id }, l.title))));
      }
      select.disabled = select.options.length === 1;
      if (select.disabled) select.options[0].textContent = 'All remaining topics selected';
      list.replaceChildren(...topics.map((id, i) => {
        const title = lookup.get(id).title;
        const remove = button('Remove', () => {
          topics.splice(i, 1);
          render();
          select.focus();
        }, '.btn-ghost.btn-sm');
        remove.setAttribute('aria-label', 'Remove ' + title);
        return h('li', h('span', (P.skipped(id, Store.data) ? 'Skipped · ' : Store.lesson(id)?.done ? '✓ ' : '') + title), remove);
      }));
    }
    render();
    return h('div', h('label.plan-field', subject.short + ' topics', select), list);
  }

  V.setup = function (main) {
    document.title = 'Build your study plan · GED Study Hub';
    const data = Store.data;
    const existing = data.settings?.plan;
    const editing = !!P.valid(existing);
    const last = GED.findLessonMeta(data.lastLesson);
    const p = editing ? { goal: P.goal(existing), minutes: existing.minutes, days: existing.days.slice(),
      subjects: P.subjects(existing).map(t => ({ ...t })) } :
      { goal: 'learn', subjects: last ? [{ subject: last.subject.id, start: '', target: '' }] : [],
        days: [1, 3, 5], minutes: 30 };
    const choices = new Map(p.subjects.map(t => [t.subject, t]));
    const theme = () => GED.setSubject(panel, step >= 2 && p.subjects.length === 1 && GED.subject(p.subjects[0].subject));
    function savePlan() {
      const { subjects, ...shared } = p;
      if (p.goal !== 'focus') subjects.forEach(t => { delete t.topics; });
      Store.savePlan(subjects.length === 1 ? { ...shared, ...subjects[0] } : p, name || 'Learner');
    }
    let name = nameOf() === 'Learner' ? '' : nameOf();
    let step = 0;
    const panel = h('div.setup-panel');
    const frame = h('section.setup-frame',
      h('div.setup-intro',
        h('p.plan-kicker', 'GED Study Hub'),
        h('p.setup-headline', 'Your GED, one day at a time.'),
        h('p.setup-caption', 'Let’s make a study plan that fits your life.')),
      panel);
    main.append(h('div.wrap.setup', frame));

    function exit() {
      if (!editing) Store.savePlan(null);
      goHome();
    }
    function render(focus) {
      theme();
      const preview = step === 4;
      const focusTopics = p.goal === 'focus';
      const title = h('h1#setup-title', { tabindex: '-1' }, preview ? greeting('Your plan is ready', name) :
        step === 2 && focusTopics ? 'Where would you like some help?' : titles[step]);
      const form = h('form', { 'aria-labelledby': 'setup-title' });
      const heading = h('div.setup-meta',
        h('strong', preview ? 'Your study plan' : 'Step ' + (step + 1) + ' of 4'),
        button(editing ? 'Cancel' : 'Skip for now', exit, '.btn-ghost'));
      const error = h('p.setup-error', { role: 'alert', hidden: true });
      const report = (text, field) => {
        error.textContent = text;
        error.hidden = false;
        field.focus();
      };
      panel.replaceChildren(heading, h('div.setup-track', { 'aria-hidden': 'true' },
        titles.map((_, i) => h('span' + (i <= step ? '.filled' : '')))), form);
      form.append(title);
      let model;
      if (step === 0) {
        const input = h('input.text-input#plan-name', { type: 'text', maxlength: 30, autocomplete: 'nickname',
          placeholder: 'First name or nickname', value: name, oninput: () => { name = input.value.trim(); } });
        form.append(h('p.plan-note', 'We’ll use this name to greet you and keep your progress together.'),
          h('label.plan-field', 'Your name (optional)', input),
          h('p.small.plan-note', 'Your plan stays in this browser. Anyone using this device can switch profiles. You can leave this blank.'));
      } else if (step === 1) {
        form.append(options('Study goal', 'goal', P.goals.map(id => [id, ...goalText[id]]), p.goal, value => {
          p.goal = value;
          choices.forEach(t => { t.start = ''; });
        }), h('p.small.plan-note', 'Whichever goal you choose, we’ll save your place in lessons and quizzes.'));
      } else if (step === 2) {
        const fields = h('div.plan-fields');
        function refreshSubjects() {
          theme();
          fields.replaceChildren();
          const multiple = p.subjects.length > 1;
          for (const t of p.subjects) {
            const s = GED.subject(t.subject);
            const start = t.start && !P.pending(t.start, data) ? t.start : '';
            const suggested = P.build({ ...p, subjects: [{ ...t, start }] }, data).remaining[0];
            const select = h('select.text-input', { name: 'start', onchange: () => { t.start = select.value; } },
              suggested && h('option', { value: start }, 'Suggested · ' + suggested.title),
              P.lessons(s.id).filter(l => P.pending(l.id, data))
                .map(l => h('option', { value: l.id, selected: l.id === t.start }, l.title)));
            const date = h('input.text-input', { type: 'date', name: 'target', id: 'target-' + s.id,
              value: t.target || '', disabled: !t.target, oninput: () => { t.target = date.value; } });
            const useDate = h('input', { type: 'checkbox', checked: !!t.target, onchange: () => {
              dateField.hidden = !useDate.checked;
              date.disabled = !useDate.checked;
              t.target = useDate.checked ? date.value : '';
              error.hidden = true;
              if (useDate.checked) date.focus();
            } });
            const dateField = h('label.plan-field', { hidden: !t.target }, 'Target test date (optional)', date);
            const group = h('fieldset.plan-track', { subjectTheme: s },
              h('legend' + (multiple ? '' : '.sr-journey'), GED.subjectIcon(s), s.short),
              suggested ? (focusTopics ? topicPicker(s, t, error) : h('label.plan-field', 'Starting lesson', select)) :
                h('p.plan-good', 'No lessons left in this subject. You can keep practicing.'),
              h('label.plan-date', useDate, 'I have a target test date'), dateField);
            fields.append(group);
          }
        }
        form.append(options('Choose one or more', 'subject', GED.subjects.map(s => [s.id, s.short]),
          p.subjects.map(t => t.subject), (id, checked) => {
            if (!choices.has(id)) choices.set(id, { subject: id, start: '', target: '' });
            p.subjects = checked ? p.subjects.concat(choices.get(id)) : p.subjects.filter(t => t.subject !== id);
            error.hidden = true;
            refreshSubjects();
          }, true),
          h('p.small.plan-note', focusTopics ?
            'Choose one or more topics for each subject. You’ll study those first, then continue with the remaining lessons. Test dates are optional.' :
            'No test dates needed. We’ll take turns studying your subjects, one per study day.'), fields);
        refreshSubjects();
      } else if (step === 3) {
        const recap = h('p.plan-note');
        const daysLabel = [1, 2, 3, 4, 5, 6, 0].map(n => [n, weekdays[n].slice(0, 3)]);
        const frequency = h('select.text-input', { name: 'frequency', onchange: () => {
          const count = Number(frequency.value);
          p.days = Array.from({ length: count }, (_, i) => (new Date().getDay() + Math.floor(7 * i / count)) % 7);
          days.querySelectorAll('input').forEach(input => { input.checked = p.days.includes(Number(input.value)); });
          refresh();
        } }, h('option', { value: 0, disabled: true }, 'Choose study days'),
        daysLabel.map((_, i) => h('option', { value: i + 1 }, plural(i + 1, 'day') + ' a week')));
        const refresh = () => {
          frequency.value = String(p.days.length);
          recap.textContent = p.days.length ? plural(p.days.length, 'day') + ' a week · ' + p.days.length * p.minutes + ' minutes a week' :
            'Pick at least one study day.';
          error.hidden = true;
        };
        const days = options('Study days', 'days', daysLabel,
          p.days, (n, checked) => {
            p.days = checked ? p.days.concat(n) : p.days.filter(d => d !== n);
            refresh();
          }, true);
        form.append(h('label.plan-field', 'How many days a week?', frequency),
        h('p.small.plan-note', 'We’ve suggested study days. Tap any day to change it.'), days,
        options('Time per session', 'minutes', P.durations.map(n => [n, n + ' min']), p.minutes, n => {
          p.minutes = n;
          refresh();
        }), recap);
        refresh();
      } else {
        model = P.build(p, data);
        form.append(h('div.plan-summary',
          h('strong', subjectNames(model) + ' · ' + p.days.length * p.minutes + ' minutes a week'),
          h('p', [1, 2, 3, 4, 5, 6, 0].filter(i => p.days.includes(i)).map(i => weekdays[i].slice(0, 3)).join(', ') +
            ' · ' + p.minutes + ' minutes each')),
        model.first && h('p.plan-first', h('strong', 'Up first · ' + GED.subject(model.subject).short + ' · '),
          model.first.title + ' (' + model.first.minutes + ' min)',
          !model.active && !editing && h('span.small', ' Your schedule starts ' + nextDate(model.next) + ', or you can start now.')),
        outlook(p, model));
      }
      const submit = h('button.btn.btn-primary', { type: 'submit' }, preview ?
        (editing ? 'Save changes' : model.first ? 'Start my first session' : 'Save my plan') : step === 3 ? 'Preview my plan →' : 'Continue →');
      form.append(error, h('div.setup-actions',
        step > 0 && button('← Back', () => { step--; render(true); }, '.btn-ghost'), submit));
      if (preview && !editing && model.first) form.append(button('Save and view My Plan', () => {
        savePlan();
        goHome();
      }, '.btn-ghost.plan-later'));
      form.onsubmit = e => {
        e.preventDefault();
        if (step === 2 && !p.subjects.length) return report('Choose at least one subject.', form.querySelector('input'));
        if (step === 2) {
          if (focusTopics) {
            const missing = p.subjects.find(t => !t.topics?.length && form.querySelector('#topics-' + t.subject));
            if (missing) return report('Choose a topic for ' + GED.subject(missing.subject).short + '.',
              form.querySelector('#topics-' + missing.subject));
          }
          const invalid = p.subjects.find(t => t.target && (!P.dateOf(t.target) || t.target < P.key(new Date())));
          if (invalid) return report('Choose today or a future date for ' + GED.subject(invalid.subject).short +
            ', or leave it blank.', form.querySelector('#target-' + invalid.subject));
        }
        if (step === 3 && !p.days.length) return report('Choose at least one study day.', form.querySelector('input'));
        if (!preview) { step++; render(true); return; }
        savePlan();
        if (!editing && model.first) {
          Store.studyActivity('started');
          if (location.hash === '#/plan/setup') history.replaceState(null, '', '#/');
          location.hash = model.first.href;
        } else goHome();
      };
      if (focus) {
        window.scrollTo(0, 0);
        title.focus({ preventScroll: true });
      }
    }
    render(false);
  };

  function morePractice(subject) {
    const links = h('div.btn-row', h('a.btn', { href: '#/practice/' + subject }, 'Mixed practice'));
    GED.testList.filter(t => t.subject === subject && t.available).forEach(t => {
      links.append(h('a.btn', { href: '#/test/' + t.id }, t.title));
    });
    if (subject === 'rla') links.append(h('a.btn', { href: '#/essay' }, 'Essay practice'));
    return h('section.card', h('h2', 'Keep your ' + GED.subject(subject).short + ' skills fresh'), links,
      h('p', h('a', { href: '#/plan/setup' }, 'Choose your next subject →')));
  }

  function dashboard(main, plan) {
    document.title = 'My Plan · GED Study Hub';
    const model = P.build(plan, Store.data);
    const s = GED.subject(model.subject);
    const multiple = model.models.length > 1;
    const box = h('div.wrap.my-plan', { subjectTheme: s });
    const snap = GED.journey.snapshot();
    const next = 'Your next study day is ' + nextDate(model.next) +
      (multiple ? ' · ' + GED.subject(model.nextSubject).short : '') + '.';
    const edit = h('a.btn', { href: '#/plan/setup' }, 'Edit my plan');
    const banner = h('header.plan-header', h('div',
      h('h1', greeting('Welcome back', nameOf())),
      h('p', subjectNames(model) + ' · ' + plural(plan.days.length, 'day') + ' a week · ' +
        plan.minutes + ' minutes per session')), edit);
    const daily = h('section.card.plan-daily');
    const start = () => Store.studyActivity('started');
    const other = h('a', { href: '#/subjects' }, 'Study something else');
    if (snap.week.paused) {
      daily.append(h('p.plan-kicker', 'Taking a break'), h('h2', 'Your plan is paused'),
        h('p', 'Your weekly streak is protected until you resume. You can still study at your own pace.'),
        h('div.btn-row', h('a.btn', { href: '#/practice' }, 'Optional practice'), other));
    } else if (!model.tasks.length && !model.finished) {
      daily.append(h('h2', 'No activities left in ' + s.short),
        h('p', 'You can undo a skip on your learning path or choose another subject.'),
        h('div.btn-row', h('a.btn', { href: '#/subject/' + s.id }, 'View learning path'), other));
    } else if (model.finished || !model.active) {
      daily.append(h('p.plan-kicker', model.finished ? '✓ Session complete' : 'Rest day'),
        h('h2', model.finished ? greeting('Nice work', nameOf()) : 'Take today at your own pace.'),
        h('p', next + ' You can still practice today.'),
        h('div.btn-row', h('a.btn', { href: '#/practice/' + s.id }, 'Optional practice'),
          !model.finished && button('Study today', () => { start(); GED.app.refresh(); }, '.btn-primary'), other));
    } else {
      const list = h('ol.plan-tasks');
      for (const task of model.tasks) {
        list.append(h('li' + (task.done ? '.is-done' : ''),
          h('span.plan-mark', { 'aria-hidden': 'true' }, task.done ? '✓' : ''),
          h('div', task.done ? h('span', 'Done · ' + task.title) : h('a', { href: task.href, onclick: start }, task.title),
            task.split && h('div.small', 'Stop at a section break. You can pick up there next time.')),
          h('span.small', task.minutes + ' min')));
      }
      daily.append(h('p.plan-kicker', GED.subjectIcon(s), s.short + ' · ' + plan.minutes + ' minutes'),
        h('h2', model.first ? 'Today’s study session' : 'You finished today’s activities!'), list,
        h('div.btn-row', model.first && h('a.btn.btn-primary', { href: model.first.href, onclick: start }, 'Continue studying →'),
          button('I’m done for today', () => {
            Store.finishStudy();
            GED.app.refresh();
          }, model.first ? '' : '.btn-primary'), other));
    }
    const week = GED.journeyUI.weekCard(snap.week, plan);
    if (!snap.week.paused && model.upcomingSessions?.length) {
      week.append(h('div.plan-upcoming', h('strong', 'Upcoming sessions'),
        model.upcomingSessions.map(slot => {
          const subject = GED.subject(slot.subject);
          return h('div.small', { subjectTheme: subject }, nextDate(slot.date), h('strong', GED.subjectIcon(subject), subject.short));
        })));
    }
    const goal = h('section.card.plan-goal', h('h2', 'Your goal'),
      h('p', goalText[P.goal(plan)][0]), outlook(plan, model, snap.week.paused));
    const progress = h('section.card.plan-progress', h('h2', 'Your progress'),
      model.models.map(m => {
        const subject = GED.subject(m.subject);
        const pr = V.helpers.subjectProgress(subject);
        return h('div.plan-subprogress', { subjectTheme: subject },
          h('a', { href: '#/subject/' + subject.id }, h('strong', GED.subjectIcon(subject), subject.short + ' learning path →')),
          h('p', pr.skips ? pr.label : pr.done + ' of ' + pr.total + ' lessons complete'),
          h('progress', { value: pr.covered, max: pr.total || 1, 'aria-label': subject.short + ' learning path progress' }),
          h('p.small', m.due.length + ' due · ' + m.upcoming + ' upcoming'));
      }), h('a', { href: '#/practice/review' }, 'Open review deck'));
    box.append(banner, GED.journeyUI.totals(snap), h('div.j-today', daily, week),
      GED.challenges.cards(), GED.journeyUI.strip(snap), h('div.plan-details', goal, progress));
    for (const m of model.models) if (!m.remaining.length) box.append(morePractice(m.subject));
    box.append(h('h2.section-title', 'Explore subjects'), V.subjectCards(),
      h('p', h('a', { href: '#/start' }, 'How the GED works')));
    main.append(box);
    // Recalculate after an overnight break or a review in another tab.
    const refresh = () => { if (!document.hidden && box.isConnected) GED.app.refresh(); };
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const timer = setTimeout(refresh, Math.max(1, midnight.getTime() - Date.now()));
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('ged-review-change', refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('ged-review-change', refresh);
    };
  }

  V.home = function (main) {
    const data = Store.data;
    const plan = data.settings?.plan;
    if (P.valid(plan)) return dashboard(main, plan);
    if (!data.settings?.onboarding && P.unused(data)) return V.setup(main);
    V.browse(main);
  };
})();
