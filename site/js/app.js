/* Router: hash-based so it works from file://, GitHub Pages and any static server without rewrites. */
(function () {
  'use strict';
  const GED = window.GED;
  const V = GED.views;
  const main = document.getElementById('main');
  let cleanup = null;

  const routes = [
    [/^\/?$/, V.home, 'home'],
    [/^\/plan\/setup$/, V.setup, 'home'],
    [/^\/plan\/(practice|review)$/, V.study, 'home'],
    [/^\/start$/, V.start, 'home'],
    [/^\/subjects$/, V.subjects, 'subjects'],
    [/^\/subject\/([\w-]+)$/, V.subject, 'subjects'],
    [/^\/lesson\/([\w-]+)\/resume$/, (main, id) => V.lesson(main, id, null, true), 'subjects'],
    [/^\/lesson\/([\w-]+)(?:\/example\/([^/]+))?$/, V.lesson, 'subjects'],
    [/^\/practice(?:\?subject=([\w-]+))?$/, V.practice, 'practice'],
    [/^\/practice\/review$/, V.review, 'practice'],
    [/^\/practice\/([\w-]+)(?:\/([\w-]+))?$/, V.practiceSet, 'practice'],
    [/^\/tests$/, V.tests, 'tests'],
    [/^\/test\/([\w-]+)$/, V.test, 'tests'],
    [/^\/results\/([\w-]+)$/, V.results, 'tests'],
    [/^\/essay$/, V.essayList, 'practice'],
    [/^\/essay\/([\w-]+)(?:\/([\w-]+))?$/, V.essay, 'practice'],
    [/^\/progress$/, V.progress, 'progress'],
    [/^\/achievements$/, V.achievements, 'achievements'],
    [/^\/challenge\/(daily|comeback|unit|mixed|skills)(?:\/([\w-]+))?$/, V.challenge, 'practice']
  ];

  function renderProfile() {
    const p = GED.store.currentProfile();
    document.getElementById('profileName').textContent = p.name;
    const av = document.getElementById('profileAvatar');
    av.textContent = p.name.slice(0, 1).toUpperCase();
    av.style.background = p.color;
  }

  function route() {
    GED.journey.snapshot();
    if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { console.error(e); } }
    cleanup = null;
    GED.closeTools && GED.closeTools();
    GED.calcDock && GED.calcDock.disable();
    GED.setSubject(main, null);
    main.className = '';
    main.innerHTML = '';
    document.title = 'GED Study Hub';
    const path = decodeURIComponent((location.hash || '#/').slice(1));
    let matched = false;
    for (const r of routes) {
      const m = path.match(r[0]);
      if (m) {
        document.querySelectorAll('.mainnav a').forEach(function (a) { a.classList.toggle('active', a.dataset.nav === r[2]); });
        try { cleanup = r[1].apply(null, [main].concat(m.slice(1))); }
        catch (e) { console.error(e); main.innerHTML = '<div class="wrap"><h1>Something went wrong</h1><p>' + GED.esc(e.message) + '</p></div>'; }
        matched = true;
        break;
      }
    }
    if (!matched) V.notFound(main);
    renderProfile();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  GED.app = { refresh: route };
  document.getElementById('profileBtn').addEventListener('click', V.profiles);
  window.addEventListener('hashchange', route);
  route();
})();
