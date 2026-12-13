/* Floating test tools: draggable windows, the math formula sheet, the calculator reference, and the symbol tool. */
(function () {
  'use strict';
  const GED = window.GED;
  const open = {};

  function closeTool(key) {
    const entry = open[key];
    if (!entry) return;
    delete open[key];
    entry.win.remove();
    if (entry.onClose) entry.onClose();
  }

  GED.floatTool = function (key, title, body, opts) {
    opts = opts || {};
    if (open[key]) { closeTool(key); return null; }
    const root = document.getElementById('toolRoot');
    const idx = Object.keys(open).length;
    const win = GED.h('div.float-win', { role: 'dialog', 'aria-label': title, style: { width: (opts.width || 380) + 'px', top: (90 + idx * 28) + 'px', right: (24 + idx * 28) + 'px' } });
    const actions = GED.h('span.float-actions',
      opts.actions || null,
      GED.h('button.icon-btn', { type: 'button', 'aria-label': 'Close ' + title, title: 'Close ' + title, html: '&times;', onclick: function () { closeTool(key); } }));
    const head = GED.h('div.float-head', GED.h('span', title), actions);
    win.appendChild(head);
    win.appendChild(GED.h('div.float-body', body));
    root.appendChild(win);
    open[key] = { win: win, onClose: opts.onClose || null };

    // dragging
    let sx, sy, ox, oy;
    head.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      const r = win.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
      win.style.right = 'auto';
      win.style.left = ox + 'px'; win.style.top = oy + 'px';
      head.setPointerCapture(e.pointerId);
      const move = function (ev) {
        const nx = Math.min(window.innerWidth - 60, Math.max(-r.width + 80, ox + ev.clientX - sx));
        const ny = Math.min(window.innerHeight - 40, Math.max(0, oy + ev.clientY - sy));
        win.style.left = nx + 'px'; win.style.top = ny + 'px';
      };
      const up = function () { head.removeEventListener('pointermove', move); head.removeEventListener('pointerup', up); };
      head.addEventListener('pointermove', move);
      head.addEventListener('pointerup', up);
    });
    return win;
  };

  GED.closeTools = function () {
    Object.keys(open).forEach(closeTool);
  };

  GED.formulaSheetHTML = function () {
    return GED.md(`
      ### Area
      | Shape | Formula |
      |---|---|
      | Parallelogram | A = bh |
      | Trapezoid | A = \\frac{1}{2}h(b_{1} + b_{2}) |

      ### Surface area and volume
      | Solid | Surface area | Volume |
      |---|---|---|
      | Rectangular / right prism | SA = ph + 2B | V = Bh |
      | Cylinder | SA = 2πrh + 2πr^2 | V = πr^2h |
      | Pyramid | SA = \\frac{1}{2}ps + B | V = \\frac{1}{3}Bh |
      | Cone | SA = πrs + πr^2 | V = \\frac{1}{3}πr^2h |
      | Sphere | SA = 4πr^2 | V = \\frac{4}{3}πr^3 |

      *p = perimeter of base with area B; π ≈ 3.14; s = slant height*

      ### Data
      - **Mean**: the sum of the values divided by the number of values
      - **Median**: the middle value of an odd number of ordered values, or the mean of the two middle values of an even number of ordered values

      ### Algebra
      | | |
      |---|---|
      | Slope of a line | m = \\frac{y_{2} − y_{1}}{x_{2} − x_{1}} |
      | Slope-intercept form | y = mx + b |
      | Point-slope form | y − y_{1} = m(x − x_{1}) |
      | Standard form of a quadratic | y = ax^2 + bx + c |
      | Quadratic formula | x = \\frac{−b ± \\sqrt{b^2 − 4ac}}{2a} |
      | Pythagorean theorem | a^2 + b^2 = c^2 |
      | Simple interest | I = prt |
      | Distance | d = rt |
      | Total cost | (number of units) × (price per unit) |

      > [!warn] Not on the sheet: memorize these
      > Rectangle A = lw, P = 2l + 2w • Square A = s^2 • Triangle A = \\frac{1}{2}bh • Circle A = πr^2, C = 2πr or πd
    `);
  };

  GED.openFormulaSheet = function () {
    GED.floatTool('formulas', 'Formula Sheet', GED.h('div.formula-sheet.prose', { html: GED.formulaSheetHTML() }), { width: 460 });
  };

  GED.openCalcReference = function () {
    GED.floatTool('calcref', 'Calculator Reference', GED.h('div.prose', { html: GED.md(`
      | To do this | Press |
      |---|---|
      | Square a number | number, then **x²** |
      | Any power | number, **x^■**, power (e.g. 2 x^■ 5) |
      | Square root | **√**, number, **)** |
      | Negative number | **(−)** then the number (not the minus key) |
      | Percent | number then **%** (25% = 0.25) |
      | Scientific notation | number, **×10ⁿ**, exponent |
      | Fraction answer | **F◂▸D** switches the answer between fraction and decimal |
      | Use last answer | **ans** |

      The calculator follows the order of operations. Use parentheses to group, for example \`(5 + 3) ÷ 2\`.
    `) }), { width: 380 });
  };

  // Symbol tool: inserts math symbols into the most recently focused text box (like the GED's Σ tool).
  let lastField = null;
  document.addEventListener('focusin', function (e) {
    if (e.target.matches && e.target.matches('input.fill-input, textarea.essay-text')) lastField = e.target;
  });
  GED.openSymbols = function () {
    const syms = ['π', 'i', '²', '³', '√', '×', '÷', '±', '≠', '≤', '≥', '<', '>', '∞', '°', '|', '(', ')', '−'];
    const body = GED.h('div.sym-grid', syms.map(function (s) {
      return GED.h('button.ck', { type: 'button', onclick: function () {
        if (!lastField) { GED.toast('Click in an answer box first.'); return; }
        const f = lastField, a = f.selectionStart || f.value.length, b = f.selectionEnd || f.value.length;
        f.value = f.value.slice(0, a) + s + f.value.slice(b);
        f.setSelectionRange(a + s.length, a + s.length);
        f.dispatchEvent(new Event('input', { bubbles: true }));
        f.focus();
      } }, s);
    }));
    GED.floatTool('symbols', 'Symbols', GED.h('div', GED.h('p.muted.small', 'Click an answer box, then a symbol.'), body), { width: 260 });
  };
})();
