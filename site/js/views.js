/* Page views. Each view renders into <main> and may return a cleanup function. */
(function () {
  'use strict';
  const GED = window.GED;
  const h = GED.h;
  const Store = GED.store;
  const V = (GED.views = {});

  // ---------- shared helpers ----------
  const skipped = id => GED.planner.skipped(id, Store.data);
  function lessonStatus(id) {
    const l = Store.lesson(id);
    if (l?.done) return 'done';
    if (skipped(id)) return 'skipped';
    if (l?.visited) return 'started';
    return 'new';
  }
  function available(l) { return !!GED.lessons[l.id]; }
  function format(l) { return available(l) ? 'Full lesson' : GED.videos[l.id]?.length ? 'Video only' : 'Planned'; }
  function subjectProgress(s) {
    const all = GED.allLessons(s.id);
    const written = all.filter(x => available(x.lesson));
    const done = written.filter(x => Store.lesson(x.lesson.id)?.done).length;
    const skips = written.filter(x => lessonStatus(x.lesson.id) === 'skipped').length;
    const covered = done + skips;
    const total = written.length, planned = all.length - total;
    const summary = skips ? 'Lessons · ' + done + ' complete · ' + skips + ' skipped · ' + (total - covered) + ' left' :
      total ? done + ' of ' + total + ' available lessons complete' : 'No written lessons yet';
    return { done, total, planned, skips, covered, pct: total ? covered / total : 0,
      label: summary + (planned ? ' · ' + planned + ' planned' : '') };
  }
  function nextLesson(subjectId) {
    return GED.allLessons(subjectId).find(x => available(x.lesson) && GED.planner.pending(x.lesson.id, Store.data));
  }
  function subjectAction(s, pr, nx) {
    if (nx) return h('a.btn.btn-primary', { href: '#/lesson/' + nx.lesson.id }, pr.covered ? 'Next lesson' : 'Start lesson');
    if (pr.planned) return h('a.btn.btn-primary', { href: '#/subject/' + s.id }, 'Watch videos');
    return h('a.btn.btn-primary', { href: '#/practice/' + s.id }, 'Mixed practice');
  }
  function progressRing(pr, s) { return pr.total ? ring(pr.pct, s.color) : null; }
  function deckCounts() {
    const queue = Store.reviewQueue();
    const skips = queue.filter(r => r.reason === 'skipped').length;
    const due = queue.filter(r => r.reason !== 'skipped' && r.due <= Date.now()).length;
    return { due, skips, upcoming: queue.length - skips - due };
  }
  function deckSummary() {
    const { due, skips, upcoming } = deckCounts();
    return due + ' due · ' + skips + ' skipped · ' + upcoming + ' coming up';
  }
  function ring(pct, color, label) {
    const r = 26, c = 2 * Math.PI * r;
    return h('div.ring', { html:
      '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="#e5e9f0" stroke-width="7"/>' +
      '<circle cx="32" cy="32" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (c * pct) + ' ' + c + '" transform="rotate(-90 32 32)"/></svg>' +
      '<span class="ring-label">' + (label != null ? label : Math.round(pct * 100) + '%') + '</span>' });
  }
  function statusIcon(st) {
    const label = st === 'skipped' ? 'Skipped' : st === 'done' ? 'Completed' : st === 'started' ? 'Started' : 'Not started';
    return h('span.st.st-' + st, { title: label, 'aria-label': label, role: 'img' },
      st === 'done' ? '✓' : st === 'skipped' ? '–' : '');
  }
  function crumbs(list) {
    return h('nav.crumbs', { 'aria-label': 'Breadcrumb' }, list.map(function (c, i) {
      return [i ? h('span.sep', '›') : null, c.href ? h('a', { href: c.href }, c.label) : h('span', c.label)];
    }));
  }
  function comingSoon(what) {
    return h('div.card.soon', h('h3', 'Coming soon'), h('p', what + ' is being written. Check back soon, or keep studying with the lessons that are ready.'));
  }
  V.helpers = { lessonStatus: lessonStatus, subjectProgress: subjectProgress, nextLesson: nextLesson };

  // ---------- HOME / MY PLAN ----------
  V.browse = function (main) {
    const p = Store.currentProfile();
    const anyStarted = !GED.planner.unused(Store.data);
    const snap = GED.journey.snapshot();
    const reviewCount = Store.reviewQueue().length;

    const priority = x => GED.planner.resumePriority(x.lesson.id, Store.data);
    let cont = GED.allLessons().filter(x => available(x.lesson) && priority(x))
      .sort((a, b) => priority(b) - priority(a))[0];
    const last = Store.data.lastLesson && GED.findLessonMeta(Store.data.lastLesson);
    if (last && available(last.lesson) && !skipped(last.lesson.id) && Store.lesson(last.lesson.id)?.quizDraft) cont = last;
    if (!cont && last) cont = nextLesson(last.subject.id);
    if (!cont) cont = nextLesson();

    const hero = h('section.hero',
      h('div.hero-text',
        h('h1', anyStarted ? 'Welcome back, ' + p.name + '!' : 'Your path to a GED starts here.'),
        h('p.lead', anyStarted ? 'Pick up where you left off, or choose any subject below.' : 'Learn each topic with short lessons and videos, practice until it sticks, then take realistic practice tests. Your progress saves automatically on this computer.'),
        h('div.hero-actions',
          h('a.btn.btn-lg', { href: '#/plan/setup' }, 'Personalize my plan'),
          cont ? h('a.btn.btn-primary.btn-lg', { subjectTheme: cont.subject, href: GED.planner.lessonHref(cont.lesson.id, Store.data) }, (anyStarted ? 'Continue: ' : 'Start: ') + cont.lesson.title + ' →') : null,
          !anyStarted ? h('a.btn.btn-lg', { href: '#/start' }, 'How the GED works') : null)),
      anyStarted && h('div.hero-stats',
        h('div.stat', h('div.stat-num', String(snap.week.days.length)), h('div.stat-cap', 'study days')),
        h('div.stat', h('div.stat-num', String(Object.keys(GED.lessons).filter(id => Store.lesson(id)?.done).length)), h('div.stat-cap', 'lessons done')),
        h('a.stat', { href: '#/practice/review' }, h('div.stat-num', String(reviewCount)), h('div.stat-cap', 'to review'))));

    const steps = h('section.steps',
      h('h2', 'How to use this site'),
      h('ol.step-list',
        h('li', h('strong', 'Choose a subject.'), ' The GED is 4 separate tests. You can take them one at a time, in any order.'),
        h('li', h('strong', 'Work through the lessons.'), ' Each one has a short explanation, examples, a video, and a quiz. Score 80% to complete it.'),
        h('li', h('strong', 'Practice and review.'), ' Questions you miss go into your Review deck so you can try them again later.'),
        h('li', h('strong', 'Take a practice test.'), ' Check which skills need more practice and how long you took.')));

    main.appendChild(h('div.wrap', hero, anyStarted && GED.journeyUI.totals(snap),
      GED.challenges.cards(), anyStarted && GED.journeyUI.strip(snap), h('h2.section-title', 'Your subjects'), V.subjectCards(), steps));
  };

  V.subjectCards = function () {
    return h('div.subject-grid', GED.subjects.map(function (s) {
      const pr = subjectProgress(s);
      const nx = nextLesson(s.id);
      return h('div.subject-card', { subjectTheme: s },
        h('div.sc-top', h('span.sc-icon', s.icon), h('div', h('h3', h('a', { href: '#/subject/' + s.id }, s.name)), h('p.muted.small', s.blurb)), progressRing(pr, s)),
        h('div.sc-meta',
          h('span', pr.label)),
        h('div.sc-actions', subjectAction(s, pr, nx),
          pr.total ? h('a.btn.btn-ghost', { href: '#/subject/' + s.id }, 'View lessons') : null));
    }));
  };

  // ---------- GETTING STARTED ----------
  V.start = function (main) {
    main.appendChild(h('div.wrap.narrow',
      crumbs([{ label: 'My Plan', href: '#/' }, { label: 'How the GED works' }]),
      h('article.prose', { html: GED.md(`
        # How the GED works

        The GED is a high school equivalency credential. Passing it shows you have the same skills as a high school graduate, and it is accepted by employers, colleges and the military.

        ## Four tests, one at a time

        | Test | Time | What's on it |
        |---|---|---|
        | **Mathematical Reasoning** | 115 min | Number sense, percents, data, algebra, graphs, geometry |
        | **Reasoning Through Language Arts** | 150 min | Reading, grammar and editing, one essay |
        | **Science** | 90 min | Life, physical, and earth and space science, reading charts and experiments |
        | **Social Studies** | 70 min | Civics and government, U.S. history, economics, geography |

        You can take the tests **in any order** and **one at a time**. You only need to pass each test once.

        ## Scores

        Each test is scored from **100 to 200**.

        - **145**: passing
        - **165**: GED College Ready
        - **175 and up**: GED College Ready + Credit (some colleges give credit)

        There is no penalty for wrong answers. **Always answer every question.**

        ## Taking the real test

        - You can test **at a testing center** or **online from home** (with a webcam and a quiet room).
        - Rules, prices and age requirements are set by each state. Check the official GED website for your state's details.
        - The official site also sells **GED Ready®**, a short official practice test that tells you if you are "likely to pass." Many states require or recommend it before online testing.

        ## A study plan that works

        :::steps
        1. **Pick one subject** to focus on. Many people start with the subject they feel best about for an early win. Others start with Math because it usually takes the longest.
        2. **Study a little almost every day.** 30 to 45 minutes a day beats one long session a week.
        3. **Work through the lessons in order.** Score 80% or better on a lesson quiz to complete it. Already know a whole unit? Choose **Skip unit** on the subject page to move ahead without earning achievements.
        4. **Use the Review deck.** Practice any time. Return when due for two spaced checks.
        5. **Take a practice test** when you finish the lessons. Take it timed if you can.
        6. **Review your results** and practice the skills you missed.
        7. Read the [official GED Ready® guidance](https://www.ged.com/faqs/how-to-prepare-for-the-test.html) for help deciding when to test.
        :::

        > [!tip] Shared computer?
        > Click the name in the top-right corner to add your own learner profile. Each person's progress is kept separate in this browser.
      `) }),
      h('div.center', h('a.btn.btn-primary.btn-lg', { href: '#/subjects' }, 'Choose a subject →'))));
  };

  // ---------- SUBJECTS ----------
  V.subjects = function (main) {
    main.appendChild(h('div.wrap',
      h('h1', 'Lessons'),
      h('p.lead', 'Choose a subject. Lessons are in order: each one builds on the last.'),
      h('div.subject-list', GED.subjects.map(function (s) {
        const pr = subjectProgress(s);
        return h('a.subject-row', { href: '#/subject/' + s.id, subjectTheme: s },
          h('span.sc-icon', s.icon),
          h('div.sr-text', h('h3', s.name), h('p.muted', s.blurb), h('div.bar', h('div.bar-fill', { style: { width: (pr.pct * 100) + '%' } }))),
          h('div.sr-meta', h('span.small', pr.label)));
      }))));
  };

  function skipButton(main, subject, unit, isSkipped) {
    const label = isSkipped ? 'Undo skip' : 'Skip unit';
    const button = h('button.btn.btn-sm.unit-skip', { type: 'button', id: 'skip-' + unit.id,
      'aria-label': label + ' · ' + unit.title, onclick: () => {
        if (isSkipped) apply();
        else GED.confirm('Skip ' + unit.title + '?',
          'This marks the unit complete in your plan without earning achievements, skill mastery or study days. Your saved work stays available. You can undo this here anytime.',
          'Mark complete', apply);
      } }, label);
    function apply() {
      if (!button.isConnected) return;
      Store.setUnitSkipped(unit.id, !isSkipped);
      const top = button.getBoundingClientRect().top;
      const open = [...main.querySelectorAll('.j-skills')].map(el => el.open);
      main.replaceChildren();
      V.subject(main, subject.id);
      main.querySelectorAll('.j-skills').forEach((el, i) => { el.open = open[i]; });
      const next = document.getElementById(button.id);
      if (next) {
        next.focus({ preventScroll: true });
        window.scrollBy(0, next.getBoundingClientRect().top - top);
      }
      GED.toast(isSkipped ? 'Unit restored to your plan.' : 'Unit skipped. Your progress is saved.');
    }
    return button;
  }

  V.subject = function (main, id) {
    const s = GED.subject(id);
    if (!s) return V.notFound(main);
    const pr = subjectProgress(s);
    const nx = nextLesson(s.id);
    const tests = GED.testList.filter(t => t.subject === s.id);
    const skills = [...GED.journey.skills().values()].filter(r => r.subject === id);
    GED.setSubject(main, s);
    const f = s.format;
    main.appendChild(h('div.wrap',
      crumbs([{ label: 'Lessons', href: '#/subjects' }, { label: s.name }]),
      h('div.subject-head',
        h('span.sc-icon.big', s.icon),
        h('div', h('h1', s.name), h('p.lead', s.blurb), h('strong', pr.label),
          h('div.small', skills.filter(r => r.level === 4).length + ' of ' + skills.length + ' skills mastered')),
        progressRing(pr, s)),
      h('div.two-col',
        h('div.units', s.units.map(function (u, ui) {
          const written = u.lessons.filter(available);
          const done = written.filter(l => lessonStatus(l.id) === 'done').length;
          const isSkipped = Store.data.skippedUnits?.[u.id] === true;
          return h('section.unit-card' + (isSkipped ? '.unit-skipped' : written.length && done === written.length ? '.unit-complete' :
            nx?.unit === u ? '.unit-current' : ''),
            h('div.unit-head', h('div', h('div.unit-num', 'Unit ' + (ui + 1)), h('h2', u.title)),
              h('div.unit-status', h('span.small', isSkipped ? 'Skipped' : written.length ? done + '/' + written.length + ' done' : 'No written lessons yet'),
                (isSkipped || done < written.length) && skipButton(main, s, u, isSkipped))),
            h('ol.lesson-list', u.lessons.map(function (l) {
              const st = lessonStatus(l.id);
              const rec = Store.lesson(l.id);
              return h('li', h('a.lesson-link' + (nx && nx.lesson.id === l.id ? '.is-next' : ''), { href: '#/lesson/' + l.id },
                available(l) ? statusIcon(st) : null,
                h('span.ll-title', l.title),
                rec && rec.quizBest != null ? h('span.ll-score', Math.round(rec.quizBest * 100) + '%') : null,
                h('span.ll-min', format(l) + (available(l) ? ' · ' + l.min + ' min' : ''))));
            })),
            written.length > 0 && GED.journeyUI.unitFoot(s, u, skills.filter(r => r.unit === u.id)));
        })),
        h('aside.side',
          nx ? h('div.card.next-card', h('div.muted.small', pr.covered ? 'Up next' : 'Start here'), h('h3', nx.lesson.title),
            h('a.btn.btn-primary.btn-block', { href: '#/lesson/' + nx.lesson.id }, pr.covered ? 'Continue →' : 'Start →')) :
            h('div.card', h('h3', pr.skips ? 'No lessons left in this subject' : pr.total ? 'Available lessons complete' : 'Watch videos'),
              h('p', pr.planned ? 'Choose a video from the unit list.' : 'Try mixed practice.')),
          h('div.card', h('h3', 'About the test'),
            h('dl.facts',
              h('dt', 'Time'), h('dd', f.time),
              h('dt', 'Questions'), h('dd', f.questions),
              h('dt', 'Format'), h('dd', f.parts),
              h('dt', 'Question types'), h('dd', f.types),
              h('dt', 'Tools'), h('dd', f.tools),
              h('dt', 'Content'), h('dd', f.split))),
          h('div.card', h('h3', 'Practice tests'), tests.map(function (t) {
            const link = h('a.side-link', { href: '#/test/' + t.id }, t.title, h('span.muted.small', ' · ' + t.minutes + ' min'));
            GED.loadScript(t.file).then(function (ok) {
              if (!ok || !GED.tests[t.id]) link.replaceWith(h('p.small.muted', t.title + ' · Unable to load'));
            });
            return link;
          }), s.id === 'rla' ? h('a.side-link', { href: '#/essay' }, 'Essay practice') : null)))));
  };

  // ---------- LESSON ----------
  function videoBlock(lessonId) {
    const vids = (GED.videos && GED.videos[lessonId]) || [];
    if (!vids.length) return null;
    const v = vids[0];
    const isFile = location.protocol === 'file:';
    const box = h('div.video');
    if (isFile) {
      // YouTube refuses to play embeds on pages opened straight from a file. Show a link card instead.
      box.appendChild(h('a.video-thumb', { href: 'https://www.youtube.com/watch?v=' + v.id, target: '_blank', rel: 'noopener' },
        h('img', { src: 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg', alt: '', loading: 'lazy' }),
        h('span.play', '▶'), h('span.video-note', 'Opens on YouTube. (Run start-local to watch videos inside the lesson.)')));
    } else {
      const frame = h('div.video-frame');
      const load = function () {
        frame.innerHTML = '';
        frame.appendChild(h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0&modestbranding=1&autoplay=1', title: v.title, allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }));
      };
      frame.appendChild(h('button.video-thumb', { type: 'button', onclick: load, 'aria-label': 'Play video: ' + v.title },
        h('img', { src: 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg', alt: '', loading: 'lazy' }), h('span.play', '▶')));
      box.appendChild(frame);
    }
    box.appendChild(h('div.video-cap', h('span', '🎬 ', h('strong', v.title)), h('span.muted', ' · ' + v.channel + ' · '), h('a', { href: 'https://www.youtube.com/watch?v=' + v.id, target: '_blank', rel: 'noopener' }, 'YouTube ↗')));
    if (vids.length > 1) {
      box.appendChild(h('details.more-videos', h('summary', 'More videos on this topic'), h('ul', vids.slice(1).map(function (x) {
        return h('li', h('a', { href: 'https://www.youtube.com/watch?v=' + x.id, target: '_blank', rel: 'noopener' }, x.title), h('span.muted', ' · ' + x.channel));
      }))));
    }
    return box;
  }

  V.lesson = function (main, id, example, resume) {
    const meta = GED.findLessonMeta(id);
    if (!meta) return V.notFound(main);
    const s = meta.subject, u = meta.unit, l = meta.lesson;
    if (example) document.title = example + ' · GED Study Hub';
    if (s.id === 'math') GED.calcDock.enable();
    const all = GED.allLessons(s.id).filter(x => (x.unit === u || !skipped(x.lesson.id)) && (!available(l) || available(x.lesson)));
    const pos = all.findIndex(function (x) { return x.lesson.id === id; });
    const prev = all[pos - 1], next = all[pos + 1];
    const container = h('div.wrap.lesson-page', { subjectTheme: s });
    main.appendChild(container);
    container.appendChild(h('div.loading', 'Loading lesson…'));

    let cleanup;
    GED.loadLesson(id).then(function (lesson) {
      if (!container.isConnected) return;
      container.innerHTML = '';
      const side = h('aside.lesson-side',
        h('div.side-title', 'Unit ' + (s.units.indexOf(u) + 1) + ': ' + u.title),
        h('ol.side-lessons', u.lessons.map(function (x) {
          return h('li', h('a' + (x.id === id ? '.current' : ''), { href: '#/lesson/' + x.id }, statusIcon(lessonStatus(x.id)), h('span', x.title + (available(x) ? '' : ' · ' + format(x)))));
        })),
        h('a.btn.btn-ghost.btn-sm.btn-block', { href: '#/subject/' + s.id }, 'All ' + s.short + ' lessons'));

      const article = h('article.lesson');
      const lessonNum = u.lessons.findIndex(function (x) { return x.id === id; }) + 1;
      const metaRow = h('div.lesson-meta',
        h('span.meta-chip', lesson ? 'Full lesson · About ' + l.min + ' min' : format(l)),
        lessonStatus(id) === 'done' ? h('span.meta-chip.badge-done', '✓ Completed') :
          skipped(id) ? h('span.meta-chip', 'Unit skipped') : null);
      article.appendChild(h('header.lesson-head',
        crumbs([{ label: s.name, href: '#/subject/' + s.id }, { label: u.title }]),
        h('div.lesson-kicker', 'Unit ' + (s.units.indexOf(u) + 1) + ' · Lesson ' + lessonNum),
        h('h1', l.title),
        metaRow));

      if (!lesson) {
        article.appendChild(h('p', 'The written lesson and quiz are planned.'));
        const vb0 = videoBlock(id);
        if (vb0) { article.appendChild(h('h2', 'Watch videos')); article.appendChild(vb0); }
        container.appendChild(h('div.lesson-layout', article, side));
        navFoot(article, prev, next);
        return;
      }

      const plan = Store.data.settings?.plan;
      if (!example && GED.planner.valid(plan) && GED.planner.current(plan, Store.data) === s.id) {
        const model = GED.planner.build(plan, Store.data);
        const task = model.active && model.tasks.find(t => t.id === id && !t.done);
        if (task?.split) {
          article.append(h('p.plan-first', h('strong', 'Today’s plan · ' + task.minutes + ' min. '),
            'Pause at a section break. Your place saves as you scroll. ', h('a', { href: '#/' }, 'Return to My Plan')));
        }
      }
      Store.visitLesson(id);
      if (lesson.objectives && lesson.objectives.length) {
        article.appendChild(h('div.objectives', h('div.obj-title', '🎯 In this lesson you will learn to'), h('ul', lesson.objectives.map(function (o) { return h('li', { html: GED.mdInline(o) }); }))));
      }
      const body = h('div.prose.lesson-body', { html: GED.md(lesson.body) });
      article.appendChild(body);

      // video placement
      const vb = videoBlock(id);
      const vph = body.querySelector('.ph[data-ph="video"]');
      if (vb) {
        if (vph) vph.replaceWith(vb);
        else {
          const firstH = body.querySelector('h2, h3');
          if (firstH) body.insertBefore(vb, firstH); else body.prepend(vb);
        }
      } else if (vph) vph.remove();

      // inline "try it" checks
      body.querySelectorAll('.ph[data-ph="check"]').forEach(function (ph) {
        const q = lesson.checks && lesson.checks[+ph.dataset.arg];
        if (!q) { ph.remove(); return; }
        const card = h('div.try-it', h('div.try-title', '✋ Try it'));
        const mark = h('div');
        card.append(GED.renderQuestion(q, {
          mode: 'learn', guided: true, hideStimulus: q.contextInLesson,
          onChecked: function (g, response, help) {
            Store.recordAnswer(q, g.correct, q._src, { response, help });
            if (!g.correct || help || Store.data.review[q.id]) {
              mark.append(h('p.small', reviewLink('a', 'Saved in your review deck')));
              if (!g.correct) mark.append(nextProblem(q) || '', exampleLink(q) || '');
            }
          }
        }), mark);
        ph.replaceWith(card);
      });

      const toc = sectionize(body);
      if (lesson.keyPoints && lesson.keyPoints.length) {
        const kp = h('section.keypoints#sec-recap', h('h2', '✅ Key points to remember'), h('ul', lesson.keyPoints.map(function (k) { return h('li', { html: GED.mdInline(k) }); })));
        article.appendChild(kp);
        toc.push({ el: kp, label: 'Key points', kind: 'recap' });
      }

      let resumeQuiz;
      // quiz
      if (lesson.quiz && lesson.quiz.length) {
        const rec = Store.lesson(id);
        const quizBox = h('section.quiz-box');
        const saved = rec.quizDraft;
        let resumeButton;
        function startQuiz() {
          resumeButton?.remove();
          const order = saved?.order.map(key => lesson.quiz.find(q => q.id === key));
          if (order && !order.every(Boolean)) delete rec.quizDraft;
          const questions = rec.quizDraft ? order : lesson.quizOrder ? lesson.quizOrder.map(i => lesson.quiz[i]) : GED.shuffle(lesson.quiz);
          GED.practiceSession(quizBox, questions, {
            title: 'Lesson quiz · ' + l.title, quizId: id, ordered: !!lesson.quizOrder,
            onDone: function (pct) {
              const wasDone = !!rec.done;
              Store.recordQuiz(id, pct);
              if (pct >= 0.8 && !wasDone) GED.toast('Lesson complete! 🎉');
            },
            doneActions: function () {
              return next ? h('a.btn', { href: '#/lesson/' + next.lesson.id }, 'Next · ' + next.lesson.title + ' →') :
                h('a.btn', { href: '#/subject/' + s.id }, 'Back to ' + s.short);
            }
          });
        }
        quizBox.appendChild(h('div.quiz-intro',
          h('h2', 'Lesson quiz'),
          h('p', lesson.quiz.length + ' questions. Score 80% or higher on your first answers to complete this lesson. Revisions are for practice.' + (rec.quizBest != null ? ' Your best was ' + Math.round(rec.quizBest * 100) + '%.' : '')),
          h('button.btn.btn-primary', { type: 'button', onclick: startQuiz },
            saved ? 'Resume quiz · Question ' + (saved.i + 1) : rec.quizTries ? 'Retake quiz' : 'Start quiz')));
        if (saved) resumeQuiz = startQuiz;
        if (saved) metaRow.append(resumeButton = h('button.btn.btn-sm.btn-primary', { type: 'button', onclick: function () {
          startQuiz();
        } }, 'Resume quiz · Question ' + (saved.i + 1)));
        article.appendChild(quizBox);
        toc.push({ el: quizBox, label: 'Lesson quiz', kind: 'quiz' });
        if (lesson.practice && lesson.practice.length) {
          const extraBox = h('section.quiz-box.extra-practice');
          const pool = lesson.practice.filter(q => !q.lessonOnly);
          const sizes = [5, 10, pool.length].filter((n, i, a) => n <= pool.length && a.indexOf(n) === i);
          extraBox.appendChild(h('div.quiz-intro',
            h('h2', 'Extra practice'),
            h('p', pool.length + ' more questions on this lesson in GED test style. They do not change your quiz score. Missed answers go to your Review deck.'),
            h('div.btn-row', sizes.map(n => h('button.btn', { type: 'button', onclick: function () {
              GED.practiceSession(extraBox, GED.shuffle(pool).slice(0, n), { title: 'Extra practice · ' + l.title });
            } }, n === pool.length ? 'All ' + n : n + ' questions')))));
          article.appendChild(extraBox);
          toc.push({ el: extraBox, label: 'Extra practice', kind: 'quiz' });
        }
      } else {
        article.appendChild(h('div.center', h('button.btn' + (lessonStatus(id) === 'done' ? '' : '.btn-primary'), { type: 'button', onclick: function (e) {
          const done = lessonStatus(id) !== 'done';
          Store.markLessonDone(id, done);
          e.target.textContent = done ? '✓ Completed (click to undo)' : 'Mark lesson complete';
        } }, lessonStatus(id) === 'done' ? '✓ Completed (click to undo)' : 'Mark lesson complete')));
      }

      navFoot(article, prev, next);
      if (toc.length) {
        const rec = Store.lesson(id);
        const jump = h('select.jump-select', { 'aria-label': 'Jump to section', onchange: function () {
          const t = toc[Number(this.value)];
          if (t && this.value !== '') { t.el.scrollIntoView(); rec.section = t.label; Store.save(); }
          this.value = '';
        } }, h('option', { value: '' }, 'Jump to…'), toc.map((t, i) => h('option', { value: i }, t.label)));
        metaRow.append(jump);
        const saved = toc.find(t => t.label === rec.section);
        if (saved && !(saved.kind === 'quiz' && rec.quizDraft)) metaRow.append(h('button.btn.btn-sm', {
          type: 'button', onclick: () => saved.el.scrollIntoView()
        }, 'Resume · ' + saved.label));
        const remember = () => {
          const current = toc.filter(t => t.el.getBoundingClientRect().top <= window.innerHeight * 0.45).pop();
          if (current && rec.section !== current.label) { rec.section = current.label; Store.save(); }
        };
        window.addEventListener('scroll', remember, { passive: true });
        cleanup = () => window.removeEventListener('scroll', remember);
      }
      if (toc.length > 1) side.prepend(tocNav(toc));
      container.appendChild(h('div.lesson-layout', article, side));
      if (resume && resumeQuiz) resumeQuiz();
      else if (resume) toc.find(t => t.label === Store.lesson(id).section)?.el.scrollIntoView();
      if (example) toc.find(t => t.label === example)?.el.scrollIntoView();
    });
    return function () { if (cleanup) cleanup(); };
  };

  // Wrap each ## heading and the content under it in a numbered <section>, so long lessons read as steps.
  function sectionize(body) {
    const toc = [];
    const kids = Array.prototype.slice.call(body.children);
    let cur = null, n = 0;
    const intro = h('div.lsec-intro');
    kids.forEach(function (el) {
      if (el.tagName === 'H2') {
        n++;
        cur = h('section.lsec', { id: 'sec-' + n });
        const head = h('div.lsec-head', h('span.lsec-num', { 'aria-hidden': 'true' }, String(n)));
        el.replaceWith(cur);
        head.appendChild(el);
        cur.appendChild(head);
        toc.push({ el: cur, label: el.textContent, num: n });
      } else if (cur) cur.appendChild(el);
      else intro.appendChild(el);
    });
    if (intro.childNodes.length) body.prepend(intro);
    return toc;
  }

  // "On this page" list for the lesson sidebar; highlights the section being read.
  function tocNav(toc) {
    const links = toc.map(function (t) {
      return h('li', h('button.toc-link' + (t.kind ? '.toc-' + t.kind : ''), { type: 'button', onclick: function () {
        t.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } }, h('span.toc-num', t.num ? String(t.num) : t.kind === 'quiz' ? '★' : '✓'), h('span.toc-label', t.label)));
    });
    const nav = h('nav.lesson-toc', { 'aria-label': 'On this page' }, h('div.side-title', 'On this page'), h('ol', links));
    if ('IntersectionObserver' in window) {
      const vis = new Set();
      const io = new IntersectionObserver(function (entries) {
        if (!nav.isConnected) { io.disconnect(); return; }
        entries.forEach(function (e) { const i = toc.findIndex(function (t) { return t.el === e.target; }); if (e.isIntersecting) vis.add(i); else vis.delete(i); });
        if (!vis.size) return;
        const active = Math.min.apply(null, Array.from(vis));
        links.forEach(function (li, i) { li.firstChild.classList.toggle('active', i === active); });
      }, { rootMargin: '-90px 0px -55% 0px' });
      toc.forEach(function (t) { io.observe(t.el); });
    }
    return nav;
  }

  function navFoot(article, prev, next) {
    article.appendChild(h('nav.lesson-nav',
      prev ? h('a.btn', { href: '#/lesson/' + prev.lesson.id }, '‹ ' + prev.lesson.title) : h('span'),
      next ? h('a.btn', { href: '#/lesson/' + next.lesson.id }, next.lesson.title + ' ›') : h('span')));
  }

  function lessonQuestions(ids) {
    return ids.flatMap(id => {
      const l = GED.lessons[id];
      return l ? [...(l.quiz || []), ...(l.checks || []), ...(l.practice || [])].filter(q => !q.lessonOnly) : [];
    });
  }

  function skillName(q) { return q.skill || GED.findLessonMeta(q.lesson)?.lesson.title || q.area || 'Practice'; }

  function reviewLink(tag, label, href = '#/practice/review') {
    return h(tag, {
      href, target: '_blank', rel: 'noopener', title: 'Opens in a new tab',
      'aria-label': label + ' (opens in a new tab)',
      onclick: Store.flush, onauxclick: Store.flush
    }, label, h('span.new-tab', { 'aria-hidden': 'true' }, '↗'));
  }

  function exampleLink(q) {
    const label = GED.lessons[q.lesson]?.examples?.[q.skill];
    if (!label) return null;
    const href = '#/lesson/' + q.lesson + '/example/' + encodeURIComponent(label);
    const text = 'Review the example · ' + label;
    // A lesson quiz already has the example on the page.
    const head = Array.from(document.querySelectorAll('.lsec-head h2')).find(el => el.textContent === label);
    if (!head) return reviewLink('a.small', text, href);
    return h('a.small', { href, onclick: function (event) {
      event.preventDefault();
      head.closest('.lsec').scrollIntoView();
    } }, text);
  }

  function nextProblem(q, excluded = []) {
    const pool = lessonQuestions([q.lesson]).filter(x => x.id !== q.id && !excluded.includes(x));
    const other = pool.find(x => x.skill && x.skill === q.skill && !Store.seen(x.id)) ||
      pool.find(x => !Store.seen(x.id)) || pool.find(x => x.skill && x.skill === q.skill);
    if (!other) return null;
    const box = h('div');
    return h('div', h('button.btn.btn-primary', { type: 'button', onclick: function () {
      this.remove();
      GED.practiceSession(box, [other], { title: skillName(other), targeted: true });
    } }, 'Try a different problem'), box);
  }

  // The prediction is private and ungraded. Save it only with the unfinished quiz.
  function predictionStep(stage, q, draft, proceed) {
    const input = h('textarea.reflection', { rows: 3, maxlength: 500, oninput: function () {
      draft.prediction = this.value; Store.save();
    } });
    input.value = draft.prediction || '';
    const hint = GED.renderHint(q.predictionHint, draft.help, () => { draft.help = true; Store.save(); });
    stage.append(h('div.q-stimulus.prose', { html: GED.md(q.stimulus) }),
      h('label.reflection-label', q.prediction + ' (Optional)', input),
      h('div.q-actions', hint.button,
        h('button.btn.btn-primary', { type: 'button', onclick: function () { draft.continued = true; Store.save(); proceed(); } }, 'Continue to the details')),
      hint.box);
  }

  function questionSubject(q) {
    if (q._src?.startsWith('test:')) {
      return GED.subject(GED.testArchive.find(t => t.id === q._src.slice(5))?.subject);
    }
    return GED.findLessonMeta(q.lesson)?.subject;
  }

  GED.practiceSession = function (container, questions, opts = {}) {
    const rec = opts.quizId && Store.lesson(opts.quizId);
    const before = GED.journeyUI.baseline();
    const state = rec?.quizDraft || opts.daily?.draft || { order: questions.map(q => q.id), i: 0, results: [], current: {} };
    if (opts.daily) { opts.daily.draft = state; Store.save(); }
    if (rec) { rec.quizDraft = state; Store.save(); }
    const bar = h('div.bar.session-bar', h('div.bar-fill'));
    const count = h('span.session-count', { tabindex: '-1' });
    const stage = h('div.session-stage');
    const header = opts.set ? h('div.session-head', count, reviewLink('a', 'Review deck')) :
      h('div.session-head', h('span.session-title', opts.title || 'Practice'), count);
    const session = h('div.session', header, bar, stage);
    container.replaceChildren(session);
    function focusSession() {
      if (opts.set || opts.reviewIds || opts.challenge) count.focus({ preventScroll: true });
      session.scrollIntoView({ block: 'start' });
    }
    function advance() {
      state.current = {};
      state.i++;
      Store.save();
      if (state.i < questions.length) show(); else finish();
    }
    function show() {
      const i = state.i, draft = state.current;
      const original = questions[i];
      if (opts.reviewIds || opts.challenge) GED.setSubject(session, questionSubject(original));
      const reviewId = opts.reviewIds?.[i];
      const started = Date.now();
      const due = reviewId && Store.data.review[reviewId]?.due <= started;
      const variant = due && opts.delayed && GED.journey.variation(original, started);
      const q = variant || original;
      if (variant) questions[i] = q;
      stage.replaceChildren();
      count.textContent = 'Question ' + (i + 1) + ' of ' + questions.length;
      bar.firstChild.style.width = (i / questions.length * 100) + '%';
      focusSession();
      if (q.prediction && !draft.continued) {
        predictionStep(stage, q, draft, show);
        return;
      }
      const fresh = Store.present(q);
      if (reviewId) stage.append(h('p.muted.small', skillName(q) + (variant ? ' · New problem' : opts.delayed ? ' · Familiar problem' : ' · Practice')));
      if (draft.prediction) stage.append(h('p', h('strong', 'Your prediction · '), draft.prediction));
      const next = h('button.btn.btn-primary', { type: 'button', onclick: advance },
        i === questions.length - 1 ? 'See results' : 'Next question ›');
      const example = exampleLink(q);
      if (example) example.hidden = state.results[i]?.outcome === 'independent';
      const navigation = h('div.session-actions', { hidden: !state.results[i] }, next, example);
      function record(g, response, help, skipped) {
        if (example) example.hidden = g.correct && !help;
        const skill = opts.strengthen && GED.journey.skills().get(GED.journey.key(q));
        const scheduleSkill = skill && !skill.review && skill.level < 4;
        const outcome = Store.recordAnswer(q, g.correct, q._src || opts.source, { reviewId, started, fresh, help, skipped, response, delayed: opts.delayed, scheduleSkill });
        state.results[i] = { score: g.score, max: g.max, outcome, remembered: !!(variant && fresh && g.correct && !help) };
        skip.hidden = true;
        navigation.hidden = false;
        Store.save();
      }
      const skip = h('button.btn.btn-ghost.q-skip', { type: 'button', hidden: !!state.results[i], onclick: function () {
        record({ score: 0, max: q.points || 1, correct: false }, null, draft.help, true);
        advance();
      } }, 'Skip');
      const el = GED.renderQuestion(q, {
        mode: 'learn', guided: true, draft, response: draft.response, skipButton: skip,
        onChange: function (r) { draft.response = r; Store.save(); },
        onChecked: record,
        onRevised: function () { state.results[i].revised = true; Store.save(); }
      });
      stage.append(el, navigation);
    }
    function finish() {
      if (opts.reviewIds) GED.setSubject(session, null);
      if (rec) delete rec.quizDraft;
      bar.firstChild.style.width = '100%';
      count.textContent = 'Complete';
      const results = state.results;
      const score = results.reduce((n, r) => n + r.score, 0);
      const max = results.reduce((n, r) => n + r.max, 0);
      const pct = max ? score / max : 0;
      if (opts.onDone) opts.onDone(pct, results);
      const group = name => questions.filter((q, i) => results[i].outcome === name);
      const missed = group('missed'), skipped = group('skipped'), helped = group('helped');
      const focus = missed[0] || helped[0];
      function retry(list, title) {
        return list.length && h('button.btn', { type: 'button', onclick: function () {
          GED.practiceSession(container, list, {
            title, targeted: true, set: opts.set, doneActions: opts.challenge ? null : opts.doneActions,
            reviewIds: opts.reviewIds && list.map(q => opts.reviewIds[questions.indexOf(q)])
          });
        } }, title);
      }
      stage.replaceChildren(h('div.session-done',
        opts.summary && opts.summary(),
        GED.journeyUI.celebration(before),
        h('div.big-score' + (pct >= 0.8 ? '.ok' : ''), Math.round(pct * 100) + '%'),
        h('p', 'First answers · ' + Number(score.toFixed(2)) + ' of ' + max + ' points'),
        h('p', group('independent').length + ' independent · ' + helped.length + ' with help · ' + missed.length + ' missed · ' + skipped.length + ' skipped'),
        results.some(r => r.revised) && h('p', 'Solved after coaching · ' + results.filter(r => r.revised).length),
        opts.delayed && h('p', 'Remembered later on new problems · ' + results.filter(r => r.remembered).length),
        focus && h('p', 'Practice next · ', h('strong', skillName(focus))),
        focus && !opts.targeted && nextProblem(focus, questions),
        focus && exampleLink(focus),
        h('div.session-actions',
          missed.length > 0 && retry(missed, 'Retry missed questions'),
          skipped.length > 0 && retry(skipped, 'Revisit skipped questions'),
          opts.reviewIds ? h('button.btn', { type: 'button', onclick: function () {
            if (location.hash === '#/practice/review') GED.app.refresh();
            else location.hash = '#/practice/review';
          } }, 'Back to review deck') :
            !opts.set && reviewLink('a.btn', 'Review deck'),
          !opts.challenge && h('button.btn', { type: 'button', onclick: function () {
            if (opts.reviewIds) GED.practiceSession(container, questions, { ...opts, delayed: false });
            else GED.practiceSession(container, opts.ordered ? questions : GED.shuffle(questions), opts);
          } }, 'Try again'),
          opts.doneActions ? opts.doneActions(pct) : null,
          h('a.btn', { href: '#/' }, 'Return to My Plan'))));
      focusSession();
    }
    if (questions.length) show();
  };

  // ---------- PRACTICE HUB ----------
  function practiceIcon(name) {
    const paths = {
      math: 'M3 7h8M7 3v8M14 7h7M4 15l6 6M4 21l6-6M14 16h7M14 20h7',
      rla: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
      science: 'M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
      social: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
      mix: 'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
      deck: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
      essay: 'M14 5l5 5M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM13 21h8'
    };
    return h('span.practice-icon', { 'aria-hidden': 'true', html:
      '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[name] + '"/></svg>' });
  }

  function practiceHome(s) { return '#/practice?subject=' + s.id; }

  V.practice = function (main, subjectId) {
    document.title = 'Practice · GED Study Hub';
    const panel = h('section.card.practice-options', { 'aria-labelledby': 'mixed-title' });
    const subjects = h('div.practice-subjects', { role: 'group', 'aria-label': 'Choose a subject' },
      GED.subjects.map(s => {
        const button = h('button', { type: 'button', onclick: function () {
          history.replaceState(null, '', practiceHome(s));
          select(s);
        } }, practiceIcon(s.id), s.short);
        GED.setSubject(button, s);
        return button;
      }));
    function select(s) {
      GED.setSubject(panel, s);
      GED.subjects.forEach((subject, i) => subjects.children[i].setAttribute('aria-pressed', String(subject === s)));
      const units = s.units.map((unit, i) => ({
        unit, number: i + 1, count: lessonQuestions(unit.lessons.map(l => l.id)).length
      })).filter(u => u.count);
      if (!units.length) {
        panel.replaceChildren(h('h2#mixed-title', s.short), h('a', { href: '#/subject/' + s.id }, 'Watch videos · Practice planned'));
        return;
      }
      const route = '#/practice/' + s.id;
      panel.replaceChildren(
        h('div.practice-mix', practiceIcon('mix'),
          h('div', h('h2#mixed-title', 'Mixed ' + s.short + ' practice'),
            h('p.small', 'Draw questions from across ' + units.length + (units.length === 1 ? ' unit.' : ' units.'))),
          h('a.btn.btn-primary', { href: route }, 'Choose set size →')),
        h('h3.unit-list-title', 'Practice by unit'),
        h('ol.practice-units', units.map(({ unit, number, count }) =>
          h('li', h('a', { href: route + '/' + unit.id },
            h('span.unit-label', 'Unit ' + number), h('span', unit.title),
            h('span.unit-count', count + (count === 1 ? ' question' : ' questions')),
            h('span.unit-arrow', { 'aria-hidden': 'true' }, '›'))))));
    }
    select(GED.subject(subjectId) || GED.subjects[0]);

    const summary = h('div.deck-summary', { 'aria-live': 'polite' });
    function updateDeck() {
      const { due, skips, upcoming } = deckCounts();
      summary.replaceChildren(due + skips + upcoming ?
        h('div.deck-counts', [[due, 'Due now'], [skips, 'Skipped'], [upcoming, 'Coming up']].map(([n, label]) =>
          h('div', h('strong', String(n)), label))) :
        h('p', 'Your deck is empty. Questions you miss, skip or solve with help will appear here.'));
    }
    updateDeck();
    main.append(h('div.wrap.practice-hub',
      h('h1', 'Practice'), GED.challenges.cards(),
      h('p.lead', 'Choose a subject, then mix topics or focus on one unit.'),
      subjects,
      h('div.practice-layout', panel,
        h('section.card.practice-deck',
          h('h2', practiceIcon('deck'), 'Review deck'), summary,
          reviewLink('a.btn.btn-block', 'Open review deck'),
          h('div.deck-note', 'Opens in a new tab')),
        h('section.card.practice-essay', { subjectTheme: GED.subject('rla') },
          h('h2', practiceIcon('essay'), 'Essay practice'),
          h('p', 'Write a Language Arts response with an optional 45-minute timer and a scoring guide.'),
          h('a.btn.btn-block', { href: '#/essay' }, 'Practice writing →')))));
    window.addEventListener('ged-review-change', updateDeck);
    window.addEventListener('focus', updateDeck);
    return function () {
      window.removeEventListener('ged-review-change', updateDeck);
      window.removeEventListener('focus', updateDeck);
    };
  };

  V.practiceSet = function (main, subjectId, unitId) {
    const s = GED.subject(subjectId);
    if (!s) return V.notFound(main);
    const units = unitId ? s.units.filter(function (u) { return u.id === unitId; }) : s.units;
    if (!units.length) return V.notFound(main);
    if (s.id === 'math') GED.calcDock.enable();
    const title = unitId ? units[0].title : 'Mixed ' + s.short + ' practice';
    document.title = title + ' · GED Study Hub';
    const context = s.short + (unitId ? ' · Unit ' + (s.units.indexOf(units[0]) + 1) : ' · Mixed practice');
    const box = h('div.wrap.narrow.practice-set', { subjectTheme: s },
      crumbs([{ label: 'Practice', href: practiceHome(s) }, { label: context }]),
      h('h1', title));
    main.appendChild(box);
    const stage = h('div');
    box.appendChild(stage);
    const qs = lessonQuestions(units.flatMap(u => u.lessons.map(l => l.id)));
    if (!qs.length) { stage.appendChild(comingSoon('Practice for this unit')); return; }
    const sizes = [5, 10, 20, qs.length].filter((n, i, a) => n <= qs.length && a.indexOf(n) === i);
    stage.appendChild(h('section.card.set-size',
      h('h2', 'How many questions?'),
      h('p', 'Choose a set to start. Work at your own pace and get feedback after each answer.'),
      h('div.btn-row', sizes.map(function (n) {
        return h('button.btn', { type: 'button', onclick: function () {
          GED.practiceSession(stage, GED.shuffle(qs).slice(0, n), { title, set: true,
            doneActions: () => h('a.btn.btn-primary', { href: practiceHome(s) }, 'Choose another set')
          });
        } }, n === qs.length ? 'All ' + n : n + ' questions');
      })),
      h('p.small', 'Your first answers count toward this set’s score. Your lesson quiz scores stay the same.')));
  };

  // Short plan activities use the same question pool and delayed review rules as Practice.
  V.study = function (main, kind) {
    const plan = Store.data.settings?.plan;
    if (!GED.planner.valid(plan)) return V.home(main);
    const model = GED.planner.build(plan, Store.data);
    const task = model.tasks.find(t => t.kind === kind && !t.done);
    if (!task) return V.home(main);
    const count = Math.max(1, Math.floor(task.minutes / 2.5));
    if (kind === 'review') return renderDeck(main, { rows: model.due.slice(0, count) });
    const ids = task.lesson ? [task.lesson] : model.included.map(l => l.id);
    const pool = GED.shuffle(lessonQuestions(ids));
    const rank = q => (task.skill && q.skill === task.skill ? 2 : 0) + (Store.seen(q.id) ? 0 : 1);
    const questions = pool.sort((a, b) => rank(b) - rank(a)).slice(0, count);
    if (!questions.length) return V.practiceSet(main, model.subject);
    if (model.subject === 'math') GED.calcDock.enable();
    const stage = h('div');
    main.append(h('div.wrap.narrow.practice-set', { subjectTheme: GED.subject(model.subject) }, h('a', { href: '#/' }, '‹ My Plan'), h('h1', task.title), stage));
    GED.practiceSession(stage, questions, { title: task.title, set: true,
      onDone: () => Store.studyActivity('practice') });
  };

  V.review = function (main) {
    document.title = 'Review deck · GED Study Hub';
    // Keep an open list current without replacing a question being answered.
    function updateDeck() {
      if (!main.querySelector('.session')) renderDeck(main);
    }
    updateDeck();
    window.addEventListener('ged-review-change', updateDeck);
    return () => window.removeEventListener('ged-review-change', updateDeck);
  };

  async function reviewItems(queue) {
    const tests = new Set(queue.filter(r => r.src?.startsWith('test:')).map(r => r.src.slice(5)));
    await Promise.all(GED.testArchive.filter(t => tests.has(t.id)).map(t => GED.loadScript(t.file)));
    const lookup = new Map();
    for (const l of Object.values(GED.lessons)) {
      for (const q of [...lessonQuestions([l.id]), ...(l.recall || [])]) lookup.set(q.id, q);
    }
    for (const test of Object.values(GED.tests)) {
      const items = test.slots ? GED.bankItems(test).filter(q => !q.essayTask).map(q => ({ q, id: q.id })) : GED.flattenTest(test);
      for (const { q, id } of items) if (q) {
        q._src = 'test:' + test.id;
        lookup.set(id, q);
      }
    }
    return lookup;
  }
  V.reviewRound = async function (queue, launch) {
    const lookup = await reviewItems(queue);
    const rows = queue.filter(r => lookup.has(r.id) && Store.data.review[r.id]?.due <= Date.now());
    if (!rows.length) return GED.toast('No questions are ready. Check your review deck.');
    launch(rows.map(r => lookup.get(r.practiceId) || lookup.get(r.id)),
      { reviewIds: rows.map(r => r.id), delayed: true });
  };
  function renderDeck(main, planned) {
    const box = h('div.wrap.narrow.review-page', crumbs([{ label: 'Practice', href: '#/practice' }, { label: 'Review deck' }]), h('h1', 'Review deck'));
    main.replaceChildren(box);
    const queue = planned ? planned.rows : Store.reviewQueue();
    if (!queue.length) {
      box.appendChild(h('div.card', h('p', 'Nothing to review right now. Missed, assisted and skipped questions will appear here.'), h('a.btn.btn-primary', { href: '#/practice' }, 'Go practice')));
      return;
    }
    box.append(h('p.lead', 'Start with due questions, revisit skips or practice early without changing your schedule.'),
      h('details.deck-help', h('summary', 'How does review work?'),
        h('p', 'Questions you miss or solve with help usually come back tomorrow. Answer without help when due, then again a week later to finish.'),
        h('p', '“Remembered later” means you solved a new problem on the first try, without help, when it was due.')));
    reviewItems(queue).then(function (lookup) {
      if (!box.isConnected) return;
      const rows = queue.sort((a, b) => a.due - b.due).filter(r => lookup.has(r.id));
      if (rows.length < queue.length) box.append(h('p', 'Some saved questions are unavailable. They remain in your deck.'));
      if (planned && !rows.length) {
        box.append(h('a.btn', { href: '#/' }, 'Return to My Plan'));
        return;
      }
      const now = Date.now();
      function start(list, title, delayed) {
        const qs = list.map(r => lookup.get(r.practiceId) || lookup.get(r.id));
        if (qs.some(q => q.lesson?.startsWith('m-'))) GED.calcDock.enable();
        const stage = h('div');
        box.replaceChildren(planned ? h('a.btn', { href: '#/' }, '‹ My Plan') :
          h('button.btn', { type: 'button', onclick: GED.app.refresh }, '‹ Back to review deck'), stage);
        GED.practiceSession(stage, qs, { title, reviewIds: list.map(r => r.id), delayed,
          onDone: planned && (() => Store.studyActivity('review', list.length)) });
      }
      if (planned && rows.length) {
        start(rows, 'Review due questions', true);
        return;
      }
      function group(title, list, action, delayed) {
        if (!list.length) return;
        const section = h('section.card', h('div.deck-heading', h('h2', title + ' · ' + list.length),
          list.length > 1 && h('button.btn.btn-primary', { type: 'button', onclick: () => start(list, title, delayed) }, action + ' · All ' + list.length)));
        list.forEach(r => {
          const q = lookup.get(r.practiceId) || lookup.get(r.id);
          const date = new Date(r.due).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
          const reason = r.reason === 'helped' ? 'Solved with help' : r.reason === 'skipped' ? 'Skipped' :
            r.streak ? 'Second check' : r.reason === 'independent' ? 'Follow-up' : 'Missed';
          const subject = questionSubject(q);
          const prompt = GED.md((q.stem || '').replace(/\[\[\d+\]\]/g, '___'));
          section.append(h('div.deck-row', { subjectTheme: subject },
            h('div', h('div.small.deck-meta', [subject?.short, reason, r.reason !== 'skipped' && 'Due ' + date].filter(Boolean).join(' · ')),
              h('strong', skillName(q)), h('div.small.deck-preview', { html: prompt })),
            h('button.btn.btn-sm', { type: 'button', onclick: () => start([r], title, delayed) }, action)));
        });
        box.append(section);
      }
      group('Due today', rows.filter(r => r.reason !== 'skipped' && r.due <= now), 'Review now', true);
      group('Skipped questions', rows.filter(r => r.reason === 'skipped'), 'Revisit', false);
      group('Coming up', rows.filter(r => r.reason !== 'skipped' && r.due > now), 'Practice early', false);
      box.appendChild(h('div.center', h('button.btn.btn-ghost.btn-sm', { type: 'button', onclick: function () {
        GED.confirm('Clear review deck?', 'This removes all questions from your Review deck. Your lesson and test history are not affected.', 'Clear deck', function () { Store.clearReview(); location.hash = '#/practice'; }, true);
      } }, 'Clear review deck')));
    });
  }

  // ---------- PRACTICE TESTS ----------
  V.tests = function (main) {
    const box = h('div.wrap');
    main.appendChild(box);
    box.appendChild(h('h1', 'Practice Tests'));
    box.appendChild(h('p.lead', 'Choose a subject for a full-length GED-aligned practice simulation. Your first two tests in each subject use different questions. Later tests favor questions you’ve seen least.'));
    const grid = h('div.test-grid');
    box.appendChild(grid);
    GED.subjects.forEach(function (s) {
      GED.testList.filter(function (t) { return t.subject === s.id; }).forEach(function (t) {
        const atts = Store.attempts().filter(a=>a.subject===s.id);
        const latest = atts[atts.length - 1];
        const inprog = Store.getInProgress(t.id);
        const card = h('div.test-card', { subjectTheme: s },
          h('div.tc-subject', s.icon + ' ' + s.short),
          h('h3', t.title),
          h('p.muted.small', t.minutes + ' minutes · ' + t.count + ' questions' + (t.id==='rla'?' + essay':'')),
          h('div.tc-status', latest ? h('span.small', GED.attemptLabel(latest)) : h('span.muted.small', 'Not taken yet'), inprog ? h('span.pill-warn', 'In progress') : null),
          h('a.btn.btn-primary.btn-block', { href: '#/test/' + t.id }, inprog ? 'Resume test' : 'Start practice test'));
        grid.appendChild(card);
        if (s.id==='math' && Store.getInProgress('math-1')) card.append(h('a.side-link',{href:'#/test/math-1'},'Resume earlier Math test'));
      });
    });
    const hist = Store.attempts().slice().reverse();
    if (hist.length) {
      box.appendChild(h('h2.section-title', 'Recent results'));
      box.appendChild(h('div.table-wrap', h('table.history',
        h('thead', h('tr', h('th', 'Test'), h('th', 'Date'), h('th', 'Mode'), h('th', 'Points'), h('th', ''))),
        h('tbody', hist.map(function (a) {
          return h('tr', { subjectTheme: GED.subject(a.subject) }, h('td', a.title), h('td', GED.fmtDate(a.finishedAt)), h('td', a.mode), h('td', a.score + ' / ' + a.max), h('td', h('a', { href: '#/results/' + a.id }, 'Details')));
        })))));
    }
  };

  V.test = function (main, id) {
    if (['math-2','science-1','social-1','rla-1'].includes(id)) id=id.split('-')[0];
    const meta = GED.testArchive.find(function (t) { return t.id === id; });
    if (!meta) return V.notFound(main);
    const s = GED.subject(meta.subject);
    GED.setSubject(main, s);
    const box = h('div.wrap.narrow');
    main.appendChild(box);
    box.appendChild(h('div.loading', 'Loading test…'));
    let cleanup = null;
    GED.loadScript(meta.file).then(function () {
      if (!box.isConnected) return;
      const test = GED.tests[id];
      box.innerHTML = '';
      if (!test) { box.append(h('p','The question bank could not load. Your saved work is unchanged.'),h('a',{href:'#/tests'},'Back to practice tests')); return; }
      const inprog = Store.getInProgress(id);
      const begin = function (mode, resume) {
        let active=test;
        try {
          if (test.slots) {
            if(resume) active=GED.restoreForm(test,resume.form);
            else {
              const history=Store.formHistory(id);
              active=GED.generateForm(test,history,Math.random,q=>Store.seen(q.id));
              Store.recordForm(id,active.form);
            }
          }
        } catch(error) {
          GED.modal('Cannot start this test',h('p',error.message),[{label:'Close'}]);
          return;
        }
        main.innerHTML = '';
        main.classList.add('test-mode');
        cleanup = GED.runTest(main, active, mode, resume);
      };
      const modeCard = function (mode, title, desc, primary) {
        return h('button.mode-card' + (primary ? '.primary' : ''), { type: 'button', onclick: function () {
          if (inprog) GED.confirm('Start over?', 'You have a test in progress. Starting a new one will erase it.', 'Start new test', function () { begin(mode); }, true);
          else begin(mode);
        } }, h('strong', title), h('span', desc));
      };
      box.appendChild(crumbs([{ label: 'Practice Tests', href: '#/tests' }, { label: test.title }]));
      box.appendChild(h('h1', test.title));
      box.appendChild(h('div.prose', { html: GED.md(test.intro || '') }));
      box.appendChild(h('div.card', h('dl.facts',
        h('dt', 'Time'), h('dd', test.minutes + ' minutes (timed mode)'),
        h('dt', 'Questions'), h('dd', test.slots ? test.count + (id==='rla'?' + one essay':'') : String(GED.flattenTest(test).length)),
        h('dt', 'Sections'), h('dd', test.parts.map(function (p) { return p.title + (p.note ? ' (' + p.note + ')' : ''); }).join('; ')),
        h('dt', 'Tools'), h('dd', [test.tools && test.tools.calculator ? 'Calculator' : null, test.tools && test.tools.formulas ? 'Formula sheet' : null, test.tools && test.tools.symbols ? 'Symbol tool' : null].filter(Boolean).join(', ') || 'None'))));
      if (inprog) {
        box.appendChild(h('div.card.resume-card', h('div', h('strong', 'You have a test in progress'), h('p.muted.small', 'Started ' + GED.fmtDate(inprog.startedAt) + ' · ' + inprog.mode + ' · ' + GED.fmtTime(inprog.elapsed) + ' used')),
          h('div.btn-row',
            h('button.btn.btn-primary', { type: 'button', onclick: function () { begin(inprog.mode, inprog); } }, 'Resume test'),
            h('button.btn', { type: 'button', onclick: function () {
              cleanup = GED.promptTestExit(test, inprog);
            } }, 'Discard test'))));
      }
      box.appendChild(h('h2', 'Choose how to take it'));
      box.appendChild(h('div.mode-grid',
        modeCard('timed', '⏱ Timed', 'The clock counts down. Sections close when time runs out. See answers after submission.', true),
        modeCard('untimed', '∞ Untimed', 'Take as long as you need. The clock counts up so you can see your pace. No answers until the end.'),
        modeCard('study', '📖 Study mode', 'Untimed, and you can check each answer and see the explanation as you go.')));
      box.appendChild(h('p.muted.small', test.slots ? 'Timed practice reserves '+(id==='rla'?3:2)+' minutes for instructions and final review within the listed total. Resume keeps your exact questions, answers and flags. Question counts are practice targets. Later tests may reuse questions.' : 'Each new attempt shuffles the same questions within each section. When you resume, your question order, answers and flags stay in place.'));
    });
    return function () { if (cleanup) cleanup(); main.classList.remove('test-mode'); };
  };

  V.results = function (main, attemptId) {
    const a = Store.attempt(attemptId);
    if (!a) return V.notFound(main);
    const meta = GED.testArchive.find(function (t) { return t.id === a.testId; });
    GED.setSubject(main, GED.subject(meta.subject));
    const box = h('div');
    main.appendChild(box);
    GED.loadScript(meta.file).then(function () {
      if (!box.isConnected) return;
      const test = GED.tests[a.testId];
      if (!test) { box.appendChild(h('div.wrap', h('p', 'This test is no longer available.'))); return; }
      try { GED.renderResults(box, a, GED.restoreForm(test,a.form)); }
      catch (err) { box.append(h('p',err.message)); return; }
      box.querySelector('.review-actions')?.append(h('a.btn', { href: '#/' }, 'Return to My Plan'));
    });
  };

  // ---------- ESSAY PRACTICE ----------
  V.essayList = function (main) {
    GED.setSubject(main, GED.subject('rla'));
    const box = h('div.wrap.narrow', crumbs([{ label: 'Practice', href: '#/practice' }, { label: 'Essay practice' }]), h('h1', '✎ Essay practice'));
    main.appendChild(box);
    box.appendChild(h('p.lead', 'On the Language Arts test you get 45 minutes to read two short passages that disagree and write an essay explaining which argument is better supported.'));
    box.appendChild(h('p', h('a', { href: '#/lesson/r-essay-prompt' }, available({ id: 'r-essay-prompt' }) ? 'Start with the essay lessons →' : 'Watch the essay prompt video →')));
    const list = h('div.essay-list');
    box.appendChild(list);
    GED.loadScript('content/rla/essays.js').then(function () {
      const prompts = Object.values(GED.essayPrompts);
      if (!prompts.length) { list.appendChild(comingSoon('Essay prompts')); return; }
      prompts.forEach(function (p) {
        const mine = Store.data.essays.filter(function (e) { return e.promptId === p.id; });
        list.appendChild(h('div.card.essay-card', h('div', h('h3', p.title), h('p.muted.small', p.summary || '')),
          h('div.btn-row', mine.length ? h('span.muted.small', mine.length + ' saved') : null, h('a.btn.btn-primary', { href: '#/essay/' + p.id }, 'Write'))));
      });
      const saved = Store.data.essays.slice().reverse();
      if (saved.length) {
        box.appendChild(h('h2', 'Your saved essays'));
        box.appendChild(h('div', saved.map(function (e) {
          const p = GED.essayPrompts[e.promptId];
          const total = (e.scores || []).every(function (x) { return x != null; }) ? (e.scores.reduce(function (a, b) { return a + b; }, 0) + '/6') : 'not scored';
          return h('div.saved-essay', h('div', h('strong', p ? p.title : 'Essay'), h('span.muted.small', ' · ' + GED.fmtDate(e.savedAt) + ' · ' + (e.text || '').trim().split(/\s+/).filter(Boolean).length + ' words · ' + total)),
            h('div.btn-row', h('a.btn.btn-sm', { href: '#/essay/' + e.promptId + '/' + e.id }, 'Open'),
              h('button.btn.btn-sm.btn-ghost', { type: 'button', onclick: function () { GED.confirm('Delete this essay?', 'This permanently removes it from this browser.', 'Delete', function () { Store.deleteEssay(e.id); location.reload(); }, true); } }, 'Delete')));
        })));
      }
    });
  };

  V.essay = function (main, promptId, essayId) {
    GED.setSubject(main, GED.subject('rla'));
    const box = h('div.wrap');
    main.appendChild(box);
    let timer = null;
    GED.loadScript('content/rla/essays.js').then(function () {
      const p = GED.essayPrompts[promptId];
      if (!p) return V.notFound(box);
      let rec = essayId && Store.data.essays.find(function (e) { return e.id === essayId; });
      if (!rec) rec = { id: Store.uid(), promptId: promptId, text: '', savedAt: Date.now(), scores: [null, null, null], elapsed: 0 };
      const timerEl = h('span.timer');
      let timed = false, left = 45 * 60;
      const renderTime = function () { timerEl.textContent = timed ? '⏱ ' + GED.fmtTime(left) + ' left' : ''; timerEl.classList.toggle('low', timed && left < 300); };
      const editorHolder = h('div');
      const showReview = function () {
        clearInterval(timer);
        if (rec.text.trim()) { rec.finishedAt = Date.now(); Store.saveEssay(rec); }
        box.innerHTML = '';
        box.appendChild(crumbs([{ label: 'Essay practice', href: '#/essay' }, { label: p.title }]));
        box.appendChild(h('h1', 'Score your essay'));
        box.appendChild(GED.renderEssayReview(p, rec.text, rec.id));
        box.appendChild(h('div.btn-row', h('a.btn', { href: '#/essay/' + p.id + '/' + rec.id }, '‹ Keep editing'), h('a.btn', { href: '#/essay' }, 'All essay prompts')));
      };
      box.appendChild(crumbs([{ label: 'Essay practice', href: '#/essay' }, { label: p.title }]));
      box.appendChild(h('div.essay-head', h('h1', p.title), h('div.btn-row', timerEl,
        h('button.btn', { type: 'button', onclick: function (e) {
          if (timed) return;
          timed = true; e.target.remove(); renderTime();
          timer = setInterval(function () {
            left--; renderTime();
            if (left <= 0) { clearInterval(timer); GED.modal('Time is up', h('p', '45 minutes are over. On the real test your essay would be submitted now. Let\'s score it.'), [{ label: 'Score my essay', primary: true }]); showReview(); }
          }, 1000);
        } }, 'Start 45-minute timer'),
        h('button.btn.btn-primary', { type: 'button', onclick: function () { Store.saveEssay(rec); showReview(); } }, 'Finish & score'))));
      editorHolder.appendChild(GED.renderEssayEditor(p, rec.text, function (t) {
        if (rec.finishedAt && t !== rec.text) rec.revised = true;
        rec.text = t; rec.savedAt = Date.now(); Store.saveEssay(rec);
      }));
      box.appendChild(editorHolder);
    });
    return function () { clearInterval(timer); };
  };

  // ---------- PROGRESS ----------
  V.progress = function (main) {
    const d = Store.data;
    const box = h('div.wrap');
    main.appendChild(box);
    box.appendChild(h('h1', 'Your progress'));
    const snap = GED.journey.snapshot();
    box.append(GED.journeyUI.totals(snap), GED.journeyUI.history(snap.week));
    box.appendChild(h('div.subject-grid', GED.subjects.map(function (s) {
      const pr = subjectProgress(s);
      const atts = Store.attempts().filter(function (a) { return a.subject === s.id; });
      const last = atts[atts.length - 1];
      const nx = nextLesson(s.id);
      const target = Store.reviewQueue().map(r => d.items[r.id]).find(item => item && !skipped(item.lesson) && GED.findLessonMeta(item.lesson)?.subject.id === s.id);
      const title = target && GED.findLessonMeta(target.lesson).lesson.title;
      return h('div.subject-card', { subjectTheme: s },
        h('div.sc-top', h('span.sc-icon', s.icon), h('div', h('h3', s.name), h('p.small', pr.label)), progressRing(pr, s)),
        GED.journeyUI.skillSummary(snap.rows.filter(r => r.subject === s.id)),
        h('a.small', { href: '#/subject/' + s.id }, 'View learning path →'),
        last && h('a', { href: '#/results/' + last.id }, GED.attemptLabel(last)),
        last && h('p.small', GED.attemptContext(last)),
        last && Object.entries(last.byArea || {}).map(([area, a]) => h('div.small', area + ' · ' + a.score + '/' + a.max + ' pts')),
        h('div.sc-actions', target ? h('a.btn.btn-primary', { href: '#/lesson/' + target.lesson }, 'Review ' + (target.skill || title)) :
          nx ? h('a.btn', { href: '#/lesson/' + nx.lesson.id }, 'Study ' + nx.lesson.title) : subjectAction(s, pr, nx)));
    })));
    box.append(h('section.card', h('h2', 'What to practice next'),
      h('a', { href: '#/practice/review' }, 'Review deck · ' + deckSummary()),
      h('p.small', 'Practice points show what to work on. For help deciding when to test, see ', GED.readyLink(), '.')));
    const skills = new Map();
    Object.values(d.items).filter(item => item.first).forEach(item => {
      const name = skillName(item);
      if (!skills.has(name)) skills.set(name, { independent: 0, helped: 0, missed: 0, skipped: 0, remembered: 0, revised: 0 });
      const counts = skills.get(name);
      counts[item.first]++;
      if (item.remembered) counts.remembered++;
      if (item.first === 'missed' && item.revised) counts.revised++;
    });
    if (skills.size) box.append(h('section.card', h('h2', 'First answers by skill'),
      h('p.small', 'Each question counts once from when tracking began. Remembered later counts new problems solved independently when due. Revisions keep the original score.'),
      h('div.table-wrap', h('table.history',
        h('thead', h('tr', ['Skill', 'Solved independently', 'Solved with help', 'Missed', 'Skipped', 'Corrected with help', 'Remembered later'].map(x => h('th', x)))),
        h('tbody', [...skills].map(([name, c]) => h('tr', h('th', { scope: 'row' }, name),
          [c.independent, c.helped, c.missed, c.skipped, c.revised, c.remembered].map(n => h('td', String(n))))))))));

    box.appendChild(GED.journeyUI.strip(snap));

    const recentTests=Store.attempts().slice().reverse();
    if (recentTests.length) {
      const latest=GED.testList.map(t=>recentTests.find(a=>a.subject===t.subject)).filter(Boolean);
      box.append(h('section.card',h('h2','Latest practice tests'),
        latest.map(a=>h('p',h('a',{href:'#/results/'+a.id},a.title),' · '+GED.fmtDate(a.finishedAt)+' · '+GED.attemptLabel(a))),
        h('a',{href:'#/tests'},'Practice tests and history')));
    }

    // backup / restore
    const fileIn = h('input', { type: 'file', accept: '.json,application/json', hidden: true });
    fileIn.addEventListener('change', function () {
      const f = fileIn.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function () {
        GED.modal('Restore backup', h('p', 'Load this backup into the current learner (' + Store.currentProfile().name + '), replacing their progress, or add it as a new learner?'), [
          { label: 'Cancel' },
          { label: 'Add as new learner', onclick: function () { try { Store.importJSON(r.result, true); GED.toast('Backup restored as a new learner.'); GED.app.refresh(); } catch (e) { GED.toast(e.message); } } },
          { label: 'Replace current', danger: true, onclick: function () { try { Store.importJSON(r.result, false); GED.toast('Backup restored.'); GED.app.refresh(); } catch (e) { GED.toast(e.message); } } }
        ]);
      };
      r.readAsText(f);
      fileIn.value = '';
    });
    box.appendChild(h('section.card', h('h2', 'Back up and move your progress'),
      h('p', 'Your progress is stored in this web browser on this computer. Clearing browser data will erase it. Download a backup file to keep it safe, or to move to another computer or browser.'),
      h('div.btn-row',
        h('button.btn.btn-primary', { type: 'button', onclick: function () { GED.download('ged-progress-' + Store.currentProfile().name.replace(/\W+/g, '-').toLowerCase() + '-' + new Date().toISOString().slice(0, 10) + '.json', Store.exportJSON(), 'application/json'); } }, '⬇ Download backup'),
        h('button.btn', { type: 'button', onclick: function () { fileIn.click(); } }, '⬆ Restore from backup'),
        fileIn)));

    box.appendChild(h('section.card.danger-zone', h('h2', 'Start over'),
      h('p', 'Erase all progress for ' + Store.currentProfile().name + ' in this browser.'),
      h('button.btn.btn-danger', { type: 'button', onclick: function () {
        GED.confirm('Erase all progress?', 'This permanently deletes the study plan, lessons, test results, essays and the review deck for ' + Store.currentProfile().name + '. Download a backup first if you might want it back.', 'Erase everything', function () { Store.resetProgress(); GED.app.refresh(); GED.toast('Progress erased.'); }, true);
      } }, 'Erase my progress')));
  };

  // ---------- PROFILES ----------
  V.profiles = function () {
    const body = h('div.profiles');
    const render = function () {
      body.innerHTML = '';
      const cur = Store.currentProfile();
      Store.profiles().forEach(function (p) {
        body.appendChild(h('div.profile-row' + (p.id === cur.id ? '.current' : ''),
          h('span.avatar', { style: { background: p.color } }, p.name.slice(0, 1).toUpperCase()),
          h('span.pr-name', p.name, p.id === cur.id ? h('span.muted.small', ' (current)') : null),
          p.id !== cur.id ? h('button.btn.btn-sm', { type: 'button', onclick: function () { Store.switchProfile(p.id); closeM(); GED.app.refresh(); GED.toast('Switched to ' + p.name); } }, 'Switch') : null,
          h('button.btn.btn-sm.btn-ghost', { type: 'button', onclick: function () {
            const inp = h('input.text-input', { type: 'text', value: p.name, maxlength: '30' });
            GED.modal('Rename learner', inp, [{ label: 'Cancel' }, { label: 'Save', primary: true, onclick: function () { if (inp.value.trim()) { Store.renameProfile(p.id, inp.value.trim()); GED.app.refresh(); } } }]);
          } }, 'Rename'),
          h('button.btn.btn-sm.btn-ghost', { type: 'button', onclick: function () {
            GED.confirm('Remove ' + p.name + '?', 'This permanently deletes ' + p.name + "'s progress from this browser.", 'Remove', function () { Store.deleteProfile(p.id); closeM(); GED.app.refresh(); }, true);
          } }, 'Remove')));
      });
      const inp = h('input.text-input', { type: 'text', placeholder: 'New learner name', maxlength: '30' });
      body.appendChild(h('form.add-profile', { onsubmit: function (e) {
        e.preventDefault();
        if (!inp.value.trim()) return;
        Store.addProfile(inp.value.trim());
        closeM();
        if (location.hash && location.hash !== '#/') location.hash = '#/';
        else GED.app.refresh();
        GED.toast('Welcome, ' + inp.value.trim() + '!');
      } },
        inp, h('button.btn.btn-primary', { type: 'submit' }, 'Add learner')));
      body.appendChild(h('p.muted.small', 'No passwords needed. Each learner\'s progress is stored separately in this browser.'));
    };
    render();
    const closeM = GED.modal('Learners', body, []);
  };

  V.notFound = function (main) {
    main.appendChild(h('div.wrap.narrow', h('h1', 'Page not found'), h('p', 'That page does not exist.'), h('a.btn.btn-primary', { href: '#/' }, 'Go home')));
  };
})();
