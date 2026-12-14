/* On-screen scientific calculator modeled on the features of the TI-30XS MultiView used on the GED test:
   order of operations, parentheses, negative key, squares, powers, roots, pi, percent, scientific notation,
   fraction <-> decimal answers, and a history you can scroll. Safe parser: no eval(). */
(function () {
  'use strict';
  const GED = window.GED;

  // ---------- parser ----------
  function tokenize(src) {
    const s = src.replace(/\s+/g, '')
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/–/g, '-')
      .replace(/π/g, 'p').replace(/√/g, 'r').replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/⁻/g, 'n').replace(/×10\^/g, 'E');
    const toks = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        let num = s.slice(i, j);
        if ((num.match(/\./g) || []).length > 1) throw new Error('SYNTAX');
        // scientific notation: 3E5, 3E-5
        if (s[j] === 'E' || s[j] === 'e') {
          let k = j + 1;
          if (s[k] === '-' || s[k] === 'n' || s[k] === '+') k++;
          let d = k;
          while (d < s.length && /[0-9]/.test(s[d])) d++;
          if (d === k) throw new Error('SYNTAX');
          num = num + 'e' + s.slice(j + 1, d).replace('n', '-');
          j = d;
        }
        toks.push({ t: 'num', v: parseFloat(num) });
        i = j;
      } else if (/[a-z]/i.test(c)) {
        const rest = s.slice(i).toLowerCase();
        const words = [['ans', { t: 'ans' }], ['sqrt', { t: 'fn', v: 'sqrt' }], ['pi', { t: 'num', v: Math.PI }],
          ['p', { t: 'num', v: Math.PI }], ['r', { t: 'fn', v: 'sqrt' }], ['n', { t: 'neg' }]];
        const hit = words.find(function (w) { return rest.indexOf(w[0]) === 0; });
        if (!hit) throw new Error('SYNTAX');
        toks.push(hit[1]);
        i += hit[0].length;
      } else if ('+-*/^()%!'.indexOf(c) >= 0) {
        toks.push({ t: 'op', v: c });
        i++;
      } else if (c === ',') { i++; }
      else throw new Error('SYNTAX');
    }
    return toks;
  }

  function parse(src, ans) {
    const toks = tokenize(src);
    let pos = 0;
    const peek = function () { return toks[pos]; };
    const next = function () { return toks[pos++]; };
    const isOp = function (tk, v) { return tk && tk.t === 'op' && tk.v === v; };
    const startsPrimary = function (tk) { return tk && (tk.t === 'num' || tk.t === 'fn' || tk.t === 'ans' || isOp(tk, '(')); };

    function expr() {
      let v = term();
      while (isOp(peek(), '+') || isOp(peek(), '-')) {
        const op = next().v;
        const r = term();
        v = op === '+' ? v + r : v - r;
      }
      return v;
    }
    function term() {
      let v = unary();
      for (;;) {
        const tk = peek();
        if (isOp(tk, '*') || isOp(tk, '/')) {
          next();
          const r = unary();
          if (tk.v === '/' && r === 0) throw new Error('DIVIDE BY 0');
          v = tk.v === '*' ? v * r : v / r;
        } else if (startsPrimary(tk) || (tk && tk.t === 'neg' && false)) {
          v = v * unary(); // implicit multiplication: 2π, 3(4), (2)(3)
        } else break;
      }
      return v;
    }
    function unary() {
      const tk = peek();
      if (tk && (tk.t === 'neg' || isOp(tk, '-'))) { next(); return -unary(); }
      if (isOp(tk, '+')) { next(); return unary(); }
      return power();
    }
    function power() {
      let base = postfix();
      if (isOp(peek(), '^')) {
        next();
        const e = unary(); // right associative, allows 2^-3
        base = Math.pow(base, e);
      }
      return base;
    }
    function postfix() {
      let v = primary();
      for (;;) {
        if (isOp(peek(), '%')) { next(); v = v / 100; }
        else if (isOp(peek(), '!')) { next(); v = fact(v); }
        else break;
      }
      return v;
    }
    function primary() {
      const tk = next();
      if (!tk) throw new Error('SYNTAX');
      if (tk.t === 'num') return tk.v;
      if (tk.t === 'ans') { if (ans == null) throw new Error('NO ANS'); return ans; }
      if (tk.t === 'fn') {
        let arg;
        if (isOp(peek(), '(')) { next(); arg = expr(); if (isOp(peek(), ')')) next(); }
        else arg = power();
        if (arg < 0) throw new Error('DOMAIN');
        return Math.sqrt(arg);
      }
      if (isOp(tk, '(')) {
        const v = expr();
        if (isOp(peek(), ')')) next(); // forgiving: missing ) at end is allowed, like the TI
        return v;
      }
      throw new Error('SYNTAX');
    }
    function fact(n) {
      if (n < 0 || n !== Math.floor(n) || n > 170) throw new Error('DOMAIN');
      let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;
    }

    if (!toks.length) throw new Error('SYNTAX');
    const v = expr();
    if (pos < toks.length) throw new Error('SYNTAX');
    if (!isFinite(v)) throw new Error('OVERFLOW');
    return v;
  }

  function toFraction(x) {
    if (!isFinite(x) || Number.isInteger(x)) return null;
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (let i = 0; i < 30; i++) {
      const a = Math.floor(b);
      const h2 = a * h1 + h0, k2 = a * k1 + k0;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      if (Math.abs(x - h1 / k1) < 1e-10 * Math.max(1, x)) break;
      b = 1 / (b - a);
      if (!isFinite(b)) break;
    }
    if (k1 > 10000) return null;
    return { n: sign * h1, d: k1 };
  }

  function fmt(v) {
    if (Object.is(v, -0)) v = 0;
    const a = Math.abs(v);
    if (a !== 0 && (a >= 1e10 || a < 1e-9)) {
      const [m, e] = v.toExponential(6).split('e');
      return parseFloat(m) + '×10^' + parseInt(e, 10);
    }
    return String(parseFloat(v.toPrecision(10)));
  }

  GED.calc = { evaluate: parse, toFraction: toFraction, format: fmt };

  // ---------- UI ----------
  // Builds one calculator (screen + keys). Each one keeps its own answer and history.
  function buildCalc() {
    let ans = null;
    let fracMode = false;
    const history = [];
    let hIdx = -1;

    const input = GED.h('input.calc-input', { type: 'text', spellcheck: 'false', autocomplete: 'off', 'aria-label': 'Calculator entry' });
    const out = GED.h('div.calc-out', { 'aria-live': 'polite' });
    const hist = GED.h('div.calc-hist');

    function insert(txt) {
      const s = input.selectionStart == null ? input.value.length : input.selectionStart;
      const e = input.selectionEnd == null ? input.value.length : input.selectionEnd;
      // start a new expression with ans if user hits an operator first after a result
      if (input.value === '' && ans != null && /^[+\-*/^%×÷²]/.test(txt) && txt !== '-') txt = 'ans' + txt;
      input.value = input.value.slice(0, s) + txt + input.value.slice(e);
      const c = s + txt.length;
      input.setSelectionRange(c, c);
      input.focus();
    }
    function showResult(v) {
      let disp = fmt(v);
      if (fracMode) {
        const f = toFraction(v);
        if (f) disp = f.n + '/' + f.d;
      }
      out.textContent = disp;
    }
    function enter() {
      const src = input.value.trim();
      if (!src) return;
      try {
        const v = parse(src, ans);
        ans = v;
        history.push({ src: src, v: v });
        hIdx = history.length;
        const row = GED.h('div.calc-row', GED.h('span.calc-row-src', src.replace(/\*/g, '×').replace(/\//g, '÷')), GED.h('span.calc-row-v', fmt(v)));
        hist.appendChild(row);
        while (hist.children.length > 6) hist.removeChild(hist.firstChild);
        showResult(v);
        input.value = '';
      } catch (err) {
        out.textContent = 'ERROR: ' + (err.message || 'SYNTAX');
        out.classList.add('err');
        setTimeout(function () { out.classList.remove('err'); }, 1200);
      }
      input.focus();
    }
    function del() {
      const s = input.selectionStart, e = input.selectionEnd;
      if (s !== e) { input.value = input.value.slice(0, s) + input.value.slice(e); input.setSelectionRange(s, s); }
      else if (s > 0) { input.value = input.value.slice(0, s - 1) + input.value.slice(s); input.setSelectionRange(s - 1, s - 1); }
      input.focus();
    }

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); enter(); }
      else if (e.key === 'ArrowUp' && history.length) { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx].src; }
      else if (e.key === 'ArrowDown' && history.length) { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = hIdx < history.length ? history[hIdx].src : ''; }
      else if (e.key === 'Escape') { input.value = ''; }
    });

    const K = function (label, action, cls, title) {
      return GED.h('button.ck' + (cls ? '.' + cls.split(' ').join('.') : ''), { type: 'button', title: title || '', onclick: action, html: label });
    };
    const ins = function (t) { return function () { insert(t); }; };
    const keys = GED.h('div.calc-keys',
      K('F◂▸D', function () { fracMode = !fracMode; if (ans != null) showResult(ans); input.focus(); }, 'fn', 'Toggle answer between fraction and decimal'),
      K('ans', ins('ans'), 'fn', 'Last answer'),
      K('del', del, 'fn', 'Delete'),
      K('clear', function () { input.value = ''; out.textContent = ''; input.focus(); }, 'fn warn', 'Clear entry'),
      K('x<sup>2</sup>', ins('^2'), 'fn', 'Square'),
      K('x<sup>■</sup>', ins('^'), 'fn', 'Power'),
      K('√', ins('√('), 'fn', 'Square root'),
      K('π', ins('π'), 'fn', 'Pi'),
      K('(', ins('('), 'fn'),
      K(')', ins(')'), 'fn'),
      K('%', ins('%'), 'fn', 'Percent (divides by 100)'),
      K('×10<sup>n</sup>', ins('E'), 'fn', 'Scientific notation'),
      K('7', ins('7')), K('8', ins('8')), K('9', ins('9')), K('÷', ins('÷'), 'op'),
      K('4', ins('4')), K('5', ins('5')), K('6', ins('6')), K('×', ins('×'), 'op'),
      K('1', ins('1')), K('2', ins('2')), K('3', ins('3')), K('−', ins('-'), 'op'),
      K('0', ins('0')), K('.', ins('.')), K('(−)', ins('⁻'), '', 'Negative number'), K('+', ins('+'), 'op'),
      K('enter', enter, 'enter')
    );

    const body = GED.h('div.calc.ti',
      GED.h('div.calc-brand', GED.h('span', 'GED Study Hub'), GED.h('span.calc-model', 'Scientific')),
      GED.h('div.calc-screen', hist, input, out),
      keys,
      GED.h('div.calc-help', 'Type with your keyboard or click keys. ↑/↓ recalls past entries.')
    );
    return { el: body, focus: function () { input.focus(); } };
  }

  // Floating window version (default across math lessons, practice, and practice tests).
  let activeCalc = null;
  let tab = null, enabled = false;

  function syncTab(isOpen) {
    if (!tab) return;
    tab.hidden = !enabled;
    tab.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    tab.title = isOpen ? 'Hide calculator' : 'Show calculator';
    tab.setAttribute('aria-label', isOpen ? 'Hide calculator' : 'Show calculator');
  }

  GED.openCalculator = function () {
    const c = buildCalc();
    const helpBtn = GED.h('button.link-btn', {
      type: 'button',
      onclick: function () { GED.openCalcReference && GED.openCalcReference(); }
    }, 'How to use');
    const win = GED.floatTool('calculator', 'Calculator', c.el, {
      width: 310,
      actions: helpBtn,
      onClose: function () {
        activeCalc = null;
        syncTab(false);
      }
    });
    if (win) {
      activeCalc = c;
      syncTab(true);
      setTimeout(c.focus, 30);
    }
    return win;
  };

  // Top-bar trigger for math lessons and practice. Views call enable();
  // the router calls disable() on every page change.
  function buildTab() {
    tab = GED.h('button.calc-dock-tab', {
      type: 'button',
      title: 'Show calculator',
      'aria-label': 'Show calculator',
      'aria-expanded': 'false',
      onclick: function () { GED.openCalculator(); }
    },
      GED.h('span.calc-icon', { 'aria-hidden': 'true', html: '<svg width="20" height="23" viewBox="0 0 20 23" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="1" width="16" height="21" rx="2"/><rect x="5" y="4" width="10" height="4"/><path stroke-width="2.2" stroke-linecap="round" d="M6 12h.1m4 0h.1m4 0h.1M6 16h.1m4 0h.1m4 0h.1"/></svg>' }),
      GED.h('span.calc-dock-tab-txt', 'Calculator'));
    document.querySelector('.topbar').appendChild(tab);
  }
  GED.calcDock = {
    enable: function () { if (!tab) buildTab(); enabled = true; syncTab(!!activeCalc); },
    disable: function () { enabled = false; syncTab(false); },
    focus: function () { if (activeCalc) activeCalc.focus(); }
  };
})();
