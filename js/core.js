/* GED Study Hub - core helpers and content registry.
   Content files are plain <script> files that call GED.lesson({...}), GED.bank({...}) or GED.test({...}).
   That keeps the site working from file://, GitHub Pages, or any static web server, with no build step. */
(function () {
  'use strict';
  const GED = (window.GED = window.GED || {});

  GED.lessons = {};
  GED.banks = {};
  GED.tests = {};

  GED.lesson = function (l) {
    // Preserve positional IDs already used by learner backups. Append new items or assign explicit IDs.
    if (pendingPractice[l.id]) { l.practice = (l.practice || []).concat(pendingPractice[l.id]); delete pendingPractice[l.id]; }
    for (const [list, prefix] of [[l.quiz, 'q'], [l.checks, 'c'], [l.recall, 'r'], [l.practice, 'p']]) {
      (list || []).forEach(function (q, i) {
        q.id = q.id || l.id + '-' + prefix + i;
        q.lesson = q.lesson || l.id;
        q._src = 'lesson:' + l.id;
      });
    }
    GED.lessons[l.id] = l;
  };
  // Extra practice banks live in separate *-practice.js files: GED.practice('lesson-id', [questions]).
  // Items get positional IDs lesson-id-p0, -p1... so append only. They feed unit, mixed and lesson extra practice,
  // never the graded lesson quiz.
  const pendingPractice = {};
  GED.practice = function (lessonId, items) {
    const l = GED.lessons[lessonId];
    if (!l) { pendingPractice[lessonId] = (pendingPractice[lessonId] || []).concat(items); return; }
    const start = (l.practice || []).length;
    l.practice = (l.practice || []).concat(items);
    items.forEach(function (q, i) {
      q.id = q.id || lessonId + '-p' + (start + i);
      q.lesson = q.lesson || lessonId;
      q._src = 'lesson:' + lessonId;
    });
  };
  GED.bank = function (b) { GED.banks[b.id] = b; };
  GED.test = function (t) { GED.tests[t.id] = t; };

  // Load a content script once. Resolves even if the file is missing (content "coming soon").
  const loaded = {};
  GED.loadScript = function (src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (resolve) {
      const s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(true); };
      s.onerror = function () { delete loaded[src]; resolve(false); };
      document.head.appendChild(s);
    });
    return loaded[src];
  };

  // Scope the curriculum palette to a whole view or one card on a mixed page.
  GED.setSubject = function (el, subject) {
    el.classList.toggle('subject-theme', !!subject);
    if (subject) el.style.setProperty('--sc', subject.color);
    else el.style.removeProperty('--sc');
  };

  // Tiny DOM builder: h('div.card#id', {onclick: fn, html: '...'}, child, 'text', [children])
  GED.h = function (tag, attrs) {
    const parts = tag.split(/(?=[.#])/);
    const el = document.createElement(parts[0] || 'div');
    for (let i = 1; i < parts.length; i++) {
      const p = parts[i];
      if (p[0] === '.') p.slice(1).split(/\s+/).filter(Boolean).forEach(function (c) { el.classList.add(c); });
      else if (p[0] === '#') el.id = p.slice(1);
    }
    let start = 1;
    if (attrs && typeof attrs === 'object' && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      start = 2;
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'html') el.innerHTML = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'class') el.className += (el.className ? ' ' : '') + v;
        else if (k === 'subjectTheme') GED.setSubject(el, v);
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'dataset') Object.assign(el.dataset, v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      }
    }
    const add = function (c) {
      if (c == null || c === false) return;
      if (Array.isArray(c)) c.forEach(add);
      else el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    };
    for (let i = start; i < arguments.length; i++) add(arguments[i]);
    return el;
  };

  GED.lineIcon = function (path, className) {
    return GED.h('span.' + className, { 'aria-hidden': 'true', html:
      '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + GED.esc(path) + '"/></svg>' });
  };
  GED.subjectIcon = function (subject) {
    return subject && GED.lineIcon(subject.iconPath, 'subject-icon');
  };

  GED.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  GED.shuffle = function (arr, seed) {
    const a = arr.slice();
    let s = seed || Math.floor(Math.random() * 1e9);
    const rnd = function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  GED.fmtTime = function (sec) {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const mm = (h ? String(m).padStart(2, '0') : String(m));
    return (h ? h + ':' : '') + mm + ':' + String(s).padStart(2, '0');
  };

  GED.fmtDate = function (ts) {
    return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  GED.download = function (filename, text, type) {
    const blob = new Blob([text], { type: type || 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  GED.toast = function (msg) {
    let t = document.getElementById('toast');
    if (!t) { t = GED.h('div#toast.toast', { role: 'status' }); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  };

  // Simple modal. Returns a close function.
  GED.modal = function (title, body, buttons) {
    const root = document.getElementById('modalRoot');
    const close = function () { overlay.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = function (e) { if (e.key === 'Escape') close(); };
    const overlay = GED.h('div.modal-overlay', { onclick: function (e) { if (e.target === overlay) close(); } },
      GED.h('div.modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        GED.h('div.modal-head', GED.h('h2', title), GED.h('button.icon-btn', { type: 'button', 'aria-label': 'Close', onclick: close, html: '&times;' })),
        GED.h('div.modal-body', body),
        buttons && buttons.length ? GED.h('div.modal-foot', buttons.map(function (b) {
          return GED.h('button.btn' + (b.primary ? '.btn-primary' : '') + (b.danger ? '.btn-danger' : ''), {
            type: 'button', onclick: function () { if (b.onclick && b.onclick() === false) return; close(); }
          }, b.label);
        })) : null));
    root.appendChild(overlay);
    document.addEventListener('keydown', onKey);
    const f = overlay.querySelector('input, textarea, .btn-primary');
    if (f) setTimeout(function () { f.focus(); }, 30);
    return close;
  };

  GED.confirm = function (title, message, okLabel, onOk, danger) {
    GED.modal(title, GED.h('p', message), [
      { label: 'Cancel' },
      { label: okLabel || 'OK', primary: !danger, danger: !!danger, onclick: onOk }
    ]);
  };

  GED.readyLink = function () {
    return GED.h('a', { href: 'https://www.ged.com/faqs/how-to-prepare-for-the-test.html', target: '_blank', rel: 'noopener' }, 'Official GED Ready® guidance ↗');
  };
})();
