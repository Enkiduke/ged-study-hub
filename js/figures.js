/* Figure helpers for lessons: coordinate graphs, data charts, 3-D solids and nets.
   Every helper returns one line of HTML (no blank lines) so it can be dropped into a lesson body with ${...}.
   GED.fig.fig(svg, caption) wraps a drawing with a caption; GED.fig.row(a, b, ...) puts figures side by side. */
(function () {
  'use strict';
  const GED = window.GED;
  const esc = GED.esc;

  const C = {
    ink: '#1b2533', soft: '#475569', grid: '#e5e9f0', axis: '#1f2937',
    blue: '#2563eb', orange: '#ea580c', green: '#15803d', purple: '#7c3aed', red: '#b91c1c', gray: '#64748b',
    fill: '#dbeafe', stroke: '#1e3a8a', base: '#fcd34d',
    series: ['#2563eb', '#ea580c', '#16a34a', '#9333ea', '#db2777', '#0891b2', '#64748b']
  };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  let uid = 0;

  function svg(w, h, label, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + esc(label) + '">' + inner + '</svg>';
  }
  function text(x, y, s, o) {
    o = o || {};
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (o.size || 12) + '"' +
      (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.weight ? ' font-weight="' + o.weight + '"' : '') +
      (o.italic ? ' font-style="italic"' : '') + ' fill="' + (o.color || C.ink) + '"' +
      (o.halo ? ' stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"' : '') +
      (o.rotate ? ' transform="rotate(' + o.rotate + ' ' + r1(x) + ' ' + r1(y) + ')"' : '') + '>' + s + '</text>';
  }
  function line(x1, y1, x2, y2, color, width, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (color || C.ink) + '" stroke-width="' + (width || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  // small square marking a right angle at (x, y); (ux, uy) and (vx, vy) are unit directions along the two sides
  function rightAngle(x, y, ux, uy, vx, vy, s, color) {
    s = s || 10;
    return '<polyline points="' + r1(x + ux * s) + ',' + r1(y + uy * s) + ' ' + r1(x + ux * s + vx * s) + ',' + r1(y + uy * s + vy * s) + ' ' + r1(x + vx * s) + ',' + r1(y + vy * s) + '" fill="none" stroke="' + (color || C.red) + '" stroke-width="1.4"/>';
  }
  function fig(content, caption) {
    return '<figure class="figure">' + content + (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
  }
  function row() {
    return '<div class="fig-row">' + Array.prototype.slice.call(arguments).join('') + '</div>';
  }
  function niceStep(range) { return range <= 12 ? 1 : range <= 24 ? 2 : range <= 60 ? 5 : 10; }

  // ---------- coordinate graph ----------
  // o: { xmin, xmax, ymin, ymax, size, height, xtick, ytick, label,
  //      curves: [{ f(x) | fx(t)+fy(t)+t0+t1, color, width, dash, label, lx, ly }],
  //      points: [{ x, y, label, color, dx, dy, anchor }], vlines: [{ x, color, dash }], extra(X, Y) }
  function graph(o) {
    const W = o.size || 300, H = o.height || W, P = 26;
    const sx = (W - 2 * P) / (o.xmax - o.xmin), sy = (H - 2 * P) / (o.ymax - o.ymin);
    const X = function (x) { return P + (x - o.xmin) * sx; };
    const Y = function (y) { return H - P - (y - o.ymin) * sy; };
    const id = 'gclip' + (++uid);
    const xt = o.xtick || niceStep(o.xmax - o.xmin), yt = o.ytick || niceStep(o.ymax - o.ymin);
    const gx = (o.xmax - o.xmin) <= 24 ? 1 : xt, gy = (o.ymax - o.ymin) <= 24 ? 1 : yt;
    let s = '<defs><clipPath id="' + id + '"><rect x="' + P + '" y="' + P + '" width="' + (W - 2 * P) + '" height="' + (H - 2 * P) + '"/></clipPath></defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    for (let x = Math.ceil(o.xmin / gx) * gx; x <= o.xmax; x += gx) s += line(X(x), Y(o.ymin), X(x), Y(o.ymax), C.grid, 1);
    for (let y = Math.ceil(o.ymin / gy) * gy; y <= o.ymax; y += gy) s += line(X(o.xmin), Y(y), X(o.xmax), Y(y), C.grid, 1);
    const ax = o.xmin <= 0 && o.xmax >= 0 ? 0 : o.xmin, ay = o.ymin <= 0 && o.ymax >= 0 ? 0 : o.ymin;
    s += line(X(o.xmin), Y(ay), X(o.xmax), Y(ay), C.axis, 1.6) + line(X(ax), Y(o.ymin), X(ax), Y(o.ymax), C.axis, 1.6);
    for (let x = Math.ceil(o.xmin / xt) * xt; x <= o.xmax; x += xt) if (x !== ax || ax !== 0) { if (x !== 0) s += text(X(x), Y(ay) + 14, String(x).replace('-', '−'), { size: 10, anchor: 'middle', color: C.gray }); }
    for (let y = Math.ceil(o.ymin / yt) * yt; y <= o.ymax; y += yt) if (y !== 0) s += text(X(ax) - 5, Y(y) + 3.5, String(y).replace('-', '−'), { size: 10, anchor: 'end', color: C.gray });
    s += text(W - 10, Y(ay) - 6, 'x', { size: 12, italic: true }) + text(X(ax) + 6, 16, 'y', { size: 12, italic: true });

    let body = '';
    (o.vlines || []).forEach(function (v) { body += line(X(v.x), Y(o.ymin), X(v.x), Y(o.ymax), v.color || C.gray, 2, v.dash || '6 4'); });
    (o.curves || []).forEach(function (c, i) {
      const N = 300, span = o.ymax - o.ymin;
      const t0 = c.t0 != null ? c.t0 : o.xmin, t1 = c.t1 != null ? c.t1 : o.xmax;
      let d = '', pen = false;
      for (let k = 0; k <= N; k++) {
        const t = t0 + (t1 - t0) * k / N;
        const x = c.f ? t : c.fx(t), y = c.f ? c.f(t) : c.fy(t);
        if (!isFinite(y) || y < o.ymin - span || y > o.ymax + span) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + r1(X(x)) + ' ' + r1(Y(y));
        pen = true;
      }
      body += '<path d="' + d + '" fill="none" stroke="' + (c.color || C.series[i]) + '" stroke-width="' + (c.width || 2.6) + '"' + (c.dash ? ' stroke-dasharray="' + c.dash + '"' : '') + ' stroke-linecap="round" stroke-linejoin="round"/>';
    });
    s += '<g clip-path="url(#' + id + ')">' + body + '</g>';
    if (o.extra) s += o.extra(X, Y);
    (o.curves || []).forEach(function (c, i) {
      if (c.label) s += text(X(c.lx), Y(c.ly), c.label, { size: 12, weight: 700, color: c.color || C.series[i], halo: true, anchor: c.anchor });
    });
    (o.points || []).forEach(function (p) {
      s += '<circle cx="' + r1(X(p.x)) + '" cy="' + r1(Y(p.y)) + '" r="' + (p.r || 5) + '" fill="' + (p.color || C.ink) + '" stroke="#fff" stroke-width="1.5"/>';
      if (p.label) s += text(X(p.x) + (p.dx != null ? p.dx : 8), Y(p.y) + (p.dy != null ? p.dy : -8), p.label, { size: 12, weight: 700, color: p.color || C.ink, halo: true, anchor: p.anchor });
    });
    return svg(W, H, o.label || 'Coordinate graph', s);
  }

  // ---------- data charts ----------
  function frame(o, W, H, L, B, T, R) {
    // axes box with y gridlines; returns { s, X(i, n), Y(v) }
    const plotH = H - T - B, plotW = W - L - R;
    const Y = function (v) { return T + plotH - (v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0)) * plotH; };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += text(W / 2, 18, esc(o.title), { size: 14, weight: 700, anchor: 'middle' });
    for (let v = o.ymin || 0; v <= o.ymax; v += o.ystep) {
      s += line(L, Y(v), W - R, Y(v), C.grid, 1) + text(L - 6, Y(v) + 4, String(v), { size: 11, anchor: 'end', color: C.soft });
    }
    s += line(L, T + plotH, W - R, T + plotH, C.axis, 1.5) + line(L, T, L, T + plotH, C.axis, 1.5);
    if (o.ylabel) s += text(14, T + plotH / 2, esc(o.ylabel), { size: 11, anchor: 'middle', color: C.soft, rotate: -90 });
    if (o.xlabel) s += text(L + plotW / 2, H - 6, esc(o.xlabel), { size: 11, anchor: 'middle', color: C.soft });
    return { s: s, Y: Y, L: L, T: T, plotW: plotW, plotH: plotH };
  }

  // line graph; segments are colored by direction (up / flat / down) when o.colorTrend is set
  function lineChart(o) {
    const W = o.width || 460, H = o.height || 270;
    const f = frame(o, W, H, 50, 44, 34, 18);
    const n = o.values.length, step = f.plotW / (n - 1 + 0.6);
    const X = function (i) { return f.L + step * (0.3 + i); };
    let s = f.s;
    o.labels.forEach(function (lb, i) { s += text(X(i), f.T + f.plotH + 16, esc(lb), { size: 11, anchor: 'middle', color: C.soft }); });
    for (let i = 0; i < n - 1; i++) {
      const d = o.values[i + 1] - o.values[i];
      const col = !o.colorTrend ? C.blue : d > 0 ? C.green : d < 0 ? C.orange : C.gray;
      s += line(X(i), f.Y(o.values[i]), X(i + 1), f.Y(o.values[i + 1]), col, o.steepest === i ? 5 : 3);
    }
    o.values.forEach(function (v, i) { s += '<circle cx="' + r1(X(i)) + '" cy="' + r1(f.Y(v)) + '" r="4" fill="#fff" stroke="' + C.ink + '" stroke-width="2"/>'; });
    (o.notes || []).forEach(function (nt) {
      const x = (X(nt.i) + X(nt.i + 1)) / 2, y = (f.Y(o.values[nt.i]) + f.Y(o.values[nt.i + 1])) / 2;
      s += text(x + (nt.dx || 0), y + (nt.dy || 0), nt.text, { size: 11.5, weight: 700, color: nt.color || C.ink, anchor: nt.anchor || 'middle', halo: true });
    });
    return svg(W, H, o.title || 'Line graph', s);
  }

  function pieChart(o) {
    const W = o.width || 440, H = o.height || 250, cx = 125, cy = 138, R = 95;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += text(W / 2, 20, esc(o.title), { size: 14, weight: 700, anchor: 'middle' });
    let a = -Math.PI / 2;
    o.slices.forEach(function (sl, i) {
      const a1 = a + sl.pct / 100 * 2 * Math.PI, col = sl.color || C.series[i];
      const p0 = [cx + R * Math.cos(a), cy + R * Math.sin(a)], p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
      s += '<path d="M' + cx + ' ' + cy + ' L' + r1(p0[0]) + ' ' + r1(p0[1]) + ' A' + R + ' ' + R + ' 0 ' + (a1 - a > Math.PI ? 1 : 0) + ' 1 ' + r1(p1[0]) + ' ' + r1(p1[1]) + ' Z" fill="' + col + '" stroke="#fff" stroke-width="2"/>';
      const am = (a + a1) / 2;
      if (sl.pct >= 8) s += text(cx + R * 0.64 * Math.cos(am), cy + R * 0.64 * Math.sin(am) + 4, sl.pct + '%', { size: 12.5, weight: 700, anchor: 'middle', color: '#fff' });
      const ly = 56 + i * 26;
      s += '<rect x="262" y="' + (ly - 11) + '" width="14" height="14" rx="3" fill="' + col + '"/>' + text(284, ly, esc(sl.label) + ' <tspan font-weight="700">' + sl.pct + '%</tspan>', { size: 12.5 });
      a = a1;
    });
    return svg(W, H, o.title || 'Circle graph', s);
  }

  function dotPlot(o) {
    const mk = o.markers || [], W = o.width || 400, H = (o.height || 210) + (mk.length ? 30 : 0), L = 30, R = 30, base = H - 46 - (mk.length ? 30 : 0);
    const n = o.max - o.min, X = function (v) { return L + (v - o.min) / n * (W - L - R); };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += text(W / 2, 18, esc(o.title), { size: 14, weight: 700, anchor: 'middle' });
    s += line(L - 12, base, W - R + 12, base, C.axis, 1.6);
    const le = o.labelEvery || 1;
    for (let v = o.min; v <= o.max; v++) s += line(X(v), base - 4, X(v), base + 4, C.axis, 1.4) + ((v - o.min) % le === 0 ? text(X(v), base + 18, String(v), { size: 11.5, anchor: 'middle', color: C.soft }) : '');
    mk.forEach(function (m, i) {
      const col = m.color || C.orange, y = base + 30 + (m.row || 0) * 0;
      s += arrowHead(X(m.v), base + 6, 0, -1, col, 9) + line(X(m.v), base + 6, X(m.v), y, col, 2);
      s += text(X(m.v), y + 14, m.label, { size: 12, anchor: m.anchor || 'middle', weight: 700, color: col, halo: true });
    });
    Object.keys(o.counts).forEach(function (k) {
      for (let j = 0; j < o.counts[k]; j++) s += '<circle cx="' + r1(X(+k)) + '" cy="' + r1(base - 12 - j * 17) + '" r="7" fill="' + C.blue + '"/>';
    });
    if (o.xlabel) s += text(W / 2, H - 6, esc(o.xlabel), { size: 11, anchor: 'middle', color: C.soft });
    return svg(W, H, o.title || 'Dot plot', s);
  }

  function histogram(o) {
    const W = o.width || 400, H = o.height || 230;
    const f = frame(o, W, H, 46, 44, 32, 14);
    const n = o.counts.length, bw = f.plotW / n;
    let s = f.s;
    o.counts.forEach(function (c, i) {
      s += '<rect x="' + r1(f.L + i * bw) + '" y="' + r1(f.Y(c)) + '" width="' + r1(bw) + '" height="' + r1(f.T + f.plotH - f.Y(c)) + '" fill="#93c5fd" stroke="' + C.stroke + '" stroke-width="1.5"/>';
      s += text(f.L + i * bw + bw / 2, f.T + f.plotH + 15, esc(o.bins[i]), { size: 11, anchor: 'middle', color: C.soft });
    });
    return svg(W, H, o.title || 'Histogram', s);
  }

  function scatter(o) {
    const W = o.width || 260, H = o.height || 230, L = 40, B = 40, T = 30, R = 14;
    const pw = W - L - R, ph = H - T - B;
    const X = function (x) { return L + (x - o.xmin) / (o.xmax - o.xmin) * pw; };
    const Y = function (y) { return T + ph - (y - o.ymin) / (o.ymax - o.ymin) * ph; };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += text(W / 2, 18, esc(o.title), { size: 13, weight: 700, anchor: 'middle' });
    for (let y = o.ymin; y <= o.ymax; y += o.ystep) s += line(L, Y(y), W - R, Y(y), C.grid, 1) + text(L - 5, Y(y) + 4, String(y), { size: 10, anchor: 'end', color: C.soft });
    for (let x = o.xmin; x <= o.xmax; x += o.xstep) s += text(X(x), T + ph + 14, String(x), { size: 10, anchor: 'middle', color: C.soft });
    s += line(L, T + ph, W - R, T + ph, C.axis, 1.5) + line(L, T, L, T + ph, C.axis, 1.5);
    if (o.trend) s += line(X(o.trend[0]), Y(o.trend[1]), X(o.trend[2]), Y(o.trend[3]), o.color || C.blue, 2, '6 4');
    o.pts.forEach(function (p) { s += '<circle cx="' + r1(X(p[0])) + '" cy="' + r1(Y(p[1])) + '" r="4.5" fill="' + (o.color || C.blue) + '" fill-opacity=".85"/>'; });
    if (o.xlabel) s += text(L + pw / 2, H - 6, esc(o.xlabel), { size: 11, anchor: 'middle', color: C.soft });
    if (o.ylabel) s += text(12, T + ph / 2, esc(o.ylabel), { size: 11, anchor: 'middle', color: C.soft, rotate: -90 });
    return svg(W, H, o.title || 'Scatter plot', s);
  }

  // ---------- 3-D solids (base shaded yellow so "B = area of the base" is visible) ----------
  const face = 'fill="' + C.fill + '" fill-opacity=".55" stroke="' + C.stroke + '" stroke-width="2" stroke-linejoin="round"';
  const baseFill = 'fill="' + C.base + '" fill-opacity=".85"';
  const hidden = function (x1, y1, x2, y2) { return line(x1, y1, x2, y2, C.gray, 1.4, '5 4'); };
  function lab(o, k, d) { return o && o[k] != null ? o[k] : d; }

  function box(o) {
    let s = '<polygon points="30,150 180,150 240,110 90,110" ' + baseFill + '/>';
    s += hidden(90, 110, 30, 150) + hidden(90, 110, 240, 110) + hidden(90, 110, 90, 20);
    s += '<polygon points="30,60 180,60 240,20 90,20" ' + face + '/>';
    s += '<polygon points="180,150 240,110 240,20 180,60" ' + face + '/>';
    s += '<polygon points="30,150 180,150 180,60 30,60" ' + face + '/>';
    s += text(105, 170, lab(o, 'l', 'l'), { size: 14, anchor: 'middle', italic: true, weight: 700 });
    s += text(222, 144, lab(o, 'w', 'w'), { size: 14, anchor: 'middle', italic: true, weight: 700 });
    s += text(22, 110, lab(o, 'h', 'h'), { size: 14, anchor: 'end', italic: true, weight: 700, color: C.red });
    return svg(290, 180, 'Rectangular prism with length, width and height labeled; base shaded', '<g transform="translate(26,0)">' + s + '</g>');
  }

  function cylinder(o) {
    let s = '<ellipse cx="110" cy="168" rx="70" ry="18" ' + baseFill + '/>';
    s += '<path d="M40 40 L40 168 A70 18 0 0 0 180 168 L180 40 Z" fill="' + C.fill + '" fill-opacity=".55"/>';
    s += '<path d="M40 168 A70 18 0 0 1 180 168" fill="none" stroke="' + C.gray + '" stroke-width="1.4" stroke-dasharray="5 4"/>';
    s += '<path d="M40 168 A70 18 0 0 0 180 168" fill="none" stroke="' + C.stroke + '" stroke-width="2"/>';
    s += line(40, 40, 40, 168, C.stroke, 2) + line(180, 40, 180, 168, C.stroke, 2);
    s += '<ellipse cx="110" cy="40" rx="70" ry="18" fill="#eef4fe" stroke="' + C.stroke + '" stroke-width="2"/>';
    s += line(110, 40, 180, 40, C.ink, 1.8) + '<circle cx="110" cy="40" r="2.5" fill="' + C.ink + '"/>';
    s += text(145, 34, lab(o, 'r', 'r'), { size: 14, anchor: 'middle', italic: true, weight: 700 });
    s += text(196, 108, lab(o, 'h', 'h'), { size: 14, anchor: 'middle', italic: true, weight: 700, color: C.red });
    return svg(220, 200, 'Cylinder with radius and height labeled; circular base shaded', s);
  }

  function cone(o) {
    let s = '<ellipse cx="110" cy="165" rx="75" ry="18" ' + baseFill + '/>';
    s += '<path d="M35 165 L110 22 L185 165 A75 18 0 0 1 35 165 Z" fill="' + C.fill + '" fill-opacity=".55"/>';
    s += '<path d="M35 165 A75 18 0 0 1 185 165" fill="none" stroke="' + C.gray + '" stroke-width="1.4" stroke-dasharray="5 4"/>';
    s += '<path d="M35 165 A75 18 0 0 0 185 165" fill="none" stroke="' + C.stroke + '" stroke-width="2"/>';
    s += line(110, 22, 35, 165, C.stroke, 2) + line(110, 22, 185, 165, C.stroke, 2);
    s += line(110, 22, 110, 165, C.red, 1.6, '5 4') + rightAngle(110, 165, 1, 0, 0, -1, 9);
    s += line(110, 165, 185, 165, C.ink, 1.8) + '<circle cx="110" cy="165" r="2.5" fill="' + C.ink + '"/>';
    s += text(100, 100, lab(o, 'h', 'h'), { size: 14, anchor: 'middle', italic: true, weight: 700, color: C.red });
    s += text(150, 159, lab(o, 'r', 'r'), { size: 14, anchor: 'middle', italic: true, weight: 700 });
    if (o && o.slant) s += text(160, 92, lab(o, 's', 's'), { size: 14, anchor: 'middle', italic: true, weight: 700, color: C.purple });
    return svg(220, 195, 'Cone with height and radius labeled; circular base shaded', s);
  }

  function pyramid(o) {
    let s = '<polygon points="40,170 170,170 215,135 85,135" ' + baseFill + '/>';
    s += hidden(85, 135, 40, 170) + hidden(85, 135, 215, 135) + hidden(128, 25, 85, 135);
    s += '<polygon points="128,25 40,170 170,170" ' + face + '/>';
    s += '<polygon points="128,25 170,170 215,135" ' + face + '/>';
    s += line(128, 25, 127.5, 152.5, C.red, 1.6, '5 4') + '<circle cx="127.5" cy="152.5" r="2.5" fill="' + C.red + '"/>';
    s += text(118, 100, lab(o, 'h', 'h'), { size: 14, anchor: 'middle', italic: true, weight: 700, color: C.red, halo: true });
    if (o && o.slant) s += text(208, 86, lab(o, 's', 's'), { size: 14, anchor: 'middle', italic: true, weight: 700, color: C.purple });
    return svg(240, 190, 'Square pyramid with height labeled; square base shaded', s);
  }

  function sphere(o) {
    let s = '<circle cx="110" cy="100" r="75" fill="' + C.fill + '" fill-opacity=".7" stroke="' + C.stroke + '" stroke-width="2"/>';
    s += '<path d="M35 100 A75 18 0 0 1 185 100" fill="none" stroke="' + C.gray + '" stroke-width="1.4" stroke-dasharray="5 4"/>';
    s += '<path d="M35 100 A75 18 0 0 0 185 100" fill="none" stroke="' + C.stroke + '" stroke-width="1.6"/>';
    s += line(110, 100, 185, 100, C.ink, 1.8) + '<circle cx="110" cy="100" r="2.5" fill="' + C.ink + '"/>';
    s += text(148, 94, lab(o, 'r', 'r'), { size: 14, anchor: 'middle', italic: true, weight: 700 });
    return svg(220, 195, 'Sphere with radius labeled', s);
  }

  // ---------- nets ----------
  // unfolded box l x w x h: matching faces share a color, each face shows its area
  function boxNet(l, w, h, unit) {
    const S = 20, P = 10, X0 = P + h * S;
    const faces = [
      { x: X0, y: P, w: l, h: h, c: '#fde68a' },                     // back
      { x: X0, y: P + h * S, w: l, h: w, c: '#bfdbfe' },             // top
      { x: X0, y: P + (h + w) * S, w: l, h: h, c: '#fde68a' },       // front
      { x: X0, y: P + (2 * h + w) * S, w: l, h: w, c: '#bfdbfe' },   // bottom
      { x: P, y: P + h * S, w: h, h: w, c: '#bbf7d0' },              // left
      { x: X0 + l * S, y: P + h * S, w: h, h: w, c: '#bbf7d0' }      // right
    ];
    let s = '';
    faces.forEach(function (f) {
      const pw = f.w * S, ph = f.h * S, cx = f.x + pw / 2, cy = f.y + ph / 2;
      s += '<rect x="' + f.x + '" y="' + f.y + '" width="' + pw + '" height="' + ph + '" fill="' + f.c + '" stroke="' + C.stroke + '" stroke-width="1.8"/>';
      s += text(cx, cy - 2, f.w + ' × ' + f.h, { size: 11.5, anchor: 'middle' }) + text(cx, cy + 13, '= ' + (f.w * f.h), { size: 11.5, anchor: 'middle', weight: 700 });
    });
    const W = 2 * P + (2 * h + l) * S, H = 2 * P + (2 * h + 2 * w) * S;
    return svg(W, H, 'Net of a ' + l + ' by ' + w + ' by ' + h + ' ' + (unit || '') + ' box: six rectangles', s);
  }

  function cylinderNet() {
    const s =
      '<circle cx="150" cy="44" r="34" ' + baseFill + ' stroke="' + C.stroke + '" stroke-width="1.8"/>' +
      '<rect x="40" y="78" width="220" height="104" fill="' + C.fill + '" stroke="' + C.stroke + '" stroke-width="1.8"/>' +
      '<circle cx="150" cy="216" r="34" ' + baseFill + ' stroke="' + C.stroke + '" stroke-width="1.8"/>' +
      text(150, 49, 'πr²', { size: 13, anchor: 'middle', weight: 700 }) + text(150, 221, 'πr²', { size: 13, anchor: 'middle', weight: 700 }) +
      text(150, 128, '2πr × h', { size: 14, anchor: 'middle', weight: 700 }) + text(150, 147, '(the label of a can)', { size: 11, anchor: 'middle', color: C.soft }) +
      text(272, 134, 'h', { size: 14, anchor: 'middle', italic: true, weight: 700, color: C.red }) +
      text(56, 172, 'length = circumference = 2πr', { size: 11, color: C.stroke, weight: 700 });
    return svg(300, 256, 'Net of a cylinder: two circles and a rectangle whose length is the circumference', s);
  }

  // ---------- arithmetic and fraction models ----------
  function arrowHead(x, y, ux, uy, color, size) {
    size = size || 8;
    const px = -uy, py = ux;
    return '<polygon points="' + r1(x) + ',' + r1(y) + ' ' + r1(x - ux * size + px * size * 0.5) + ',' + r1(y - uy * size + py * size * 0.5) + ' ' + r1(x - ux * size - px * size * 0.5) + ',' + r1(y - uy * size - py * size * 0.5) + '" fill="' + color + '"/>';
  }
  function fmtNum(v, o) {
    if (o && o.fmt) return o.fmt(v);
    return String(v).replace('-', '−');
  }

  // number line. o: { min, max, step, labelEvery, width, label, fmt(v),
  //   points: [{ v, label, color, below }], jumps: [{ from, to, label, color, level }],
  //   spans: [{ from, to, label, color }] (thick colored stretch under a brace label), marks: [{ v, label, color }] (dashed tick) }
  function numberLine(o) {
    const W = o.width || 520, L = 30, R = 30;
    const hasJumps = (o.jumps || []).length, top = hasJumps ? 20 + 34 * Math.max.apply(null, o.jumps.map(function (j) { return j.level || 1; })) : (o.spans ? 40 : 26);
    const base = top + 20, H = base + 46 + ((o.points || []).some(function (p) { return p.below; }) ? 16 : 0);
    const X = function (v) { return L + (v - o.min) / (o.max - o.min) * (W - L - R); };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += line(L - 14, base, W - R + 14, base, C.axis, 2) + arrowHead(W - R + 18, base, 1, 0, C.axis, 9) + arrowHead(L - 18, base, -1, 0, C.axis, 9);
    const step = o.step || 1, le = o.labelEvery || step;
    const nTicks = Math.round((o.max - o.min) / step);
    for (let k = 0; k <= nTicks; k++) {
      const v = o.min + k * step, isLab = Math.abs(Math.round((v - o.min) / le) * le - (v - o.min)) < step / 100;
      const vv = Math.round(v * 1e6) / 1e6;
      s += line(X(vv), base - (isLab ? 7 : 4), X(vv), base + (isLab ? 7 : 4), C.axis, vv === 0 ? 2.2 : 1.3);
      if (isLab) s += text(X(vv), base + 22, fmtNum(vv, o), { size: 12, anchor: 'middle', weight: vv === 0 ? 700 : 400, color: C.soft });
    }
    (o.spans || []).forEach(function (sp) {
      const col = sp.color || C.blue;
      s += '<rect x="' + r1(Math.min(X(sp.from), X(sp.to))) + '" y="' + (base - 4) + '" width="' + r1(Math.abs(X(sp.to) - X(sp.from))) + '" height="8" rx="4" fill="' + col + '" fill-opacity=".55"/>';
      if (sp.label) s += text((X(sp.from) + X(sp.to)) / 2, base - 12, sp.label, { size: 12, anchor: 'middle', weight: 700, color: col, halo: true });
    });
    (o.marks || []).forEach(function (m) {
      s += line(X(m.v), base - 26, X(m.v), base + 4, m.color || C.gray, 1.6, '4 3');
      if (m.label) s += text(X(m.v), base - 30, m.label, { size: 11.5, anchor: 'middle', weight: 700, color: m.color || C.gray, halo: true });
    });
    (o.jumps || []).forEach(function (j) {
      const col = j.color || C.orange, x1 = X(j.from), x2 = X(j.to), h = 30 * (j.level || 1), xm = (x1 + x2) / 2, yc = base - 4 - h * 1.6;
      s += '<path d="M' + r1(x1) + ' ' + (base - 4) + ' Q' + r1(xm) + ' ' + r1(yc) + ' ' + r1(x2) + ' ' + (base - 4) + '" fill="none" stroke="' + col + '" stroke-width="2.4"/>';
      const tx = x2 - xm, ty = (base - 4) - yc, tl = Math.sqrt(tx * tx + ty * ty);
      s += arrowHead(x2, base - 4, tx / tl, ty / tl, col, 9);
      if (j.label) s += text(xm, base - 4 - h * 0.8 - 6, j.label, { size: 12.5, anchor: 'middle', weight: 700, color: col, halo: true });
    });
    (o.points || []).forEach(function (p) {
      const col = p.color || C.ink;
      s += '<circle cx="' + r1(X(p.v)) + '" cy="' + base + '" r="6" fill="' + (p.open ? '#fff' : col) + '" stroke="' + col + '" stroke-width="2.2"/>';
      if (p.label) s += text(X(p.v), p.below ? base + 40 : base - 14, p.label, { size: 12.5, anchor: 'middle', weight: 700, color: col, halo: true });
    });
    return svg(W, H, o.label || 'Number line', s);
  }

  // stacked fraction bars that share one width. rows: [{ parts, shaded, label, color, numbered }]; o.guide = fraction for a dashed guide line
  function fractionBars(o) {
    const W = o.width || 440, LW = o.labelWidth || 60, BW = W - LW - 12, RH = 34, GAP = 12;
    const H = o.rows.length * (RH + GAP) + 8;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    o.rows.forEach(function (rw, i) {
      const y = 6 + i * (RH + GAP), pw = BW / rw.parts, col = rw.color || C.blue;
      for (let k = 0; k < rw.parts; k++) {
        s += '<rect x="' + r1(LW + k * pw) + '" y="' + y + '" width="' + r1(pw) + '" height="' + RH + '" fill="' + (k < rw.shaded ? col : '#fff') + '" fill-opacity="' + (k < rw.shaded ? '.75' : '1') + '" stroke="' + C.stroke + '" stroke-width="1.5"/>';
        if (rw.numbered && k < rw.shaded) s += text(LW + k * pw + pw / 2, y + RH / 2 + 5, String(k + 1), { size: 13, anchor: 'middle', weight: 700, color: '#fff' });
      }
      if (rw.label) s += text(LW - 10, y + RH / 2 + 5, rw.label, { size: 14, anchor: 'end', weight: 700 });
    });
    if (o.guide != null) { const gx = LW + BW * o.guide; s += line(gx, 0, gx, H, C.red, 2, '6 4'); }
    return svg(W, H, o.label || 'Fraction bars', s);
  }

  // one circle cut into equal slices, the first `shaded` filled
  function fractionCircle(parts, shaded, color, r) {
    r = r || 46;
    const c = r + 4;
    let s = '';
    for (let k = 0; k < parts; k++) {
      const a0 = -Math.PI / 2 + k * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
      s += '<path d="M' + c + ' ' + c + ' L' + r1(c + r * Math.cos(a0)) + ' ' + r1(c + r * Math.sin(a0)) + ' A' + r + ' ' + r + ' 0 0 1 ' + r1(c + r * Math.cos(a1)) + ' ' + r1(c + r * Math.sin(a1)) + ' Z" fill="' + (k < shaded ? (color || C.blue) : '#fff') + '" fill-opacity="' + (k < shaded ? '.75' : '1') + '" stroke="' + C.stroke + '" stroke-width="1.6"/>';
    }
    return svg(2 * c, 2 * c, shaded + ' of ' + parts + ' slices shaded', s);
  }

  // 10 x 10 grid with the first n squares shaded (row by row)
  function hundredGrid(n, color) {
    const S = 20, P = 4;
    let s = '';
    for (let i = 0; i < 100; i++) {
      const x = P + (i % 10) * S, y = P + Math.floor(i / 10) * S;
      s += '<rect x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '" fill="' + (i < n ? (color || C.blue) : '#fff') + '" fill-opacity="' + (i < n ? '.75' : '1') + '" stroke="#94a3b8" stroke-width="1"/>';
    }
    s += '<rect x="' + P + '" y="' + P + '" width="' + 10 * S + '" height="' + 10 * S + '" fill="none" stroke="' + C.stroke + '" stroke-width="2"/>';
    return svg(10 * S + 2 * P, 10 * S + 2 * P, n + ' of 100 squares shaded', s);
  }

  // tape diagram: groups of equal blocks with a brace for the total. o: { groups: [{ n, label, color, each }], total }
  function tape(o) {
    const count = o.groups.reduce(function (a, g) { return a + g.n; }, 0);
    const W = o.width || 460, L = 90, BW = (W - L - 12) / count, BH = 40;
    const H = o.groups.length * (BH + 16) + 48;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    let k = 0;
    o.groups.forEach(function (g, gi) {
      const y = 40 + gi * (BH + 16);
      for (let j = 0; j < g.n; j++) {
        s += '<rect x="' + r1(L + (k + j) * BW) + '" y="' + y + '" width="' + r1(BW) + '" height="' + BH + '" fill="' + (g.color || C.series[gi]) + '" fill-opacity=".8" stroke="#fff" stroke-width="3"/>';
        if (g.each != null) s += text(L + (k + j) * BW + BW / 2, y + BH / 2 + 5, String(g.each), { size: 14, anchor: 'middle', weight: 700, color: '#fff' });
      }
      s += text(L - 10, y + BH / 2 + 5, g.label, { size: 13.5, anchor: 'end', weight: 700, color: g.color || C.series[gi] });
      k += g.n;
    });
    if (o.total) {
      const x1 = L, x2 = L + count * BW;
      s += '<path d="M' + x1 + ' 32 L' + x1 + ' 24 L' + x2 + ' 24 L' + x2 + ' 32" fill="none" stroke="' + C.ink + '" stroke-width="1.6"/>';
      s += text((x1 + x2) / 2, 16, o.total, { size: 13, anchor: 'middle', weight: 700, halo: true });
    }
    return svg(W, H, o.label || 'Tape diagram', s);
  }

  // horizontal bars for comparing amounts. rows: [{ label, value, color, text, extra: { from, to, color, text } }]
  function compareBars(o) {
    const W = o.width || 460, L = o.labelWidth || 90, RW = W - L - 70, BH = 30, GAP = 14;
    const H = o.rows.length * (BH + GAP) + 10;
    const X = function (v) { return L + v / o.max * RW; };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    o.rows.forEach(function (rw, i) {
      const y = 6 + i * (BH + GAP);
      s += '<rect x="' + L + '" y="' + y + '" width="' + r1(X(rw.value) - L) + '" height="' + BH + '" rx="4" fill="' + (rw.color || C.blue) + '" fill-opacity=".8"/>';
      if (rw.extra) s += '<rect x="' + r1(X(rw.extra.from)) + '" y="' + y + '" width="' + r1(X(rw.extra.to) - X(rw.extra.from)) + '" height="' + BH + '" fill="' + (rw.extra.color || C.orange) + '" fill-opacity=".9"/>' +
        (rw.extra.text ? text((X(rw.extra.from) + X(rw.extra.to)) / 2, y + BH / 2 + 5, rw.extra.text, { size: 12, anchor: 'middle', weight: 700, color: '#fff' }) : '');
      s += text(L - 10, y + BH / 2 + 5, rw.label, { size: 13, anchor: 'end', weight: 700 });
      s += text(X(rw.value) + 8, y + BH / 2 + 5, rw.text || String(rw.value), { size: 13, weight: 700, color: C.ink });
    });
    return svg(W, H, o.label || 'Bar comparison', s);
  }

  // tree diagram drawn left to right. levels: [['H','T'], ['1',...]]; highlight: one label per level to trace in color
  function tree(o) {
    const lv = o.levels, leaves = lv.reduce(function (a, l) { return a * l.length; }, 1);
    const RH = o.rowHeight || 20, colW = o.colWidth || 110, W = 30 + colW * lv.length + (o.leafWidth || 90), H = leaves * RH + 16;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    const leafTexts = [];
    function draw(depth, x, y, y0, y1, path, hot) {
      if (depth === lv.length) {
        if (o.leaf) leafTexts.push(text(x + 12 + path[path.length - 1].length * 4, y + 4, o.leaf(path), { size: 11.5, color: hot ? C.green : C.soft, weight: hot ? 700 : 400 }));
        return;
      }
      const opts = lv[depth], span = (y1 - y0) / opts.length;
      opts.forEach(function (lab, i) {
        const cy = y0 + span * (i + 0.5), cx = x + colW, h = hot && o.highlight && o.highlight[depth] === lab;
        s += line(x + 6, y, cx - 12, cy, h ? C.green : '#94a3b8', h ? 2.6 : 1.3);
        s += text(cx - 4, cy + 4, lab, { size: 12.5, anchor: 'middle', weight: 700, color: h ? C.green : C.ink, halo: true });
        draw(depth + 1, cx, cy, y0 + span * i, y0 + span * (i + 1), path.concat(lab), h);
      });
    }
    s += '<circle cx="18" cy="' + H / 2 + '" r="5" fill="' + C.ink + '"/>';
    draw(0, 18, H / 2, 8, H - 8, [], true);
    return svg(W, H, o.label || 'Tree diagram', s + leafTexts.join(''));
  }

  // multiplication box (area model). cols / rows: header labels; cells[r][c]: text; colors[r][c] optional
  function areaBox(o) {
    const CW = o.cellWidth || 90, CH = o.cellHeight || 56, L = 56, T = 36;
    const W = L + CW * o.cols.length + 8, H = T + CH * o.rows.length + 8;
    let s = '';
    o.cols.forEach(function (c, j) { s += text(L + CW * j + CW / 2, T - 12, c, { size: 15, anchor: 'middle', weight: 700, color: C.blue }); });
    o.rows.forEach(function (rw, i) {
      s += text(L - 12, T + CH * i + CH / 2 + 5, rw, { size: 15, anchor: 'end', weight: 700, color: C.orange });
      o.cols.forEach(function (c, j) {
        const col = (o.colors && o.colors[i] && o.colors[i][j]) || '#f1f5f9';
        s += '<rect x="' + (L + CW * j) + '" y="' + (T + CH * i) + '" width="' + CW + '" height="' + CH + '" fill="' + col + '" stroke="' + C.stroke + '" stroke-width="1.8"/>';
        s += text(L + CW * j + CW / 2, T + CH * i + CH / 2 + 6, o.cells[i][j], { size: 16, anchor: 'middle', weight: 700 });
      });
    });
    return svg(W, H, o.label || 'Multiplication box', s);
  }

  // decimal point hopping: digits in boxes, hops from gap `from` to gap `to` (gap k = just after the k-th digit)
  function decimalHops(o) {
    const D = o.digits, S = 30, L = 16, base = 70, W = L * 2 + D.length * S, H = 104;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    for (let i = 0; i < D.length; i++) {
      s += '<rect x="' + (L + i * S + 2) + '" y="' + (base - 24) + '" width="' + (S - 4) + '" height="32" rx="5" fill="' + (o.lead === i ? '#dbeafe' : '#f8fafc') + '" stroke="#cbd5e1"/>';
      s += text(L + i * S + S / 2, base - 1, D[i], { size: 18, anchor: 'middle', weight: 700 });
    }
    const gx = function (g) { return L + g * S; };
    s += '<circle cx="' + gx(o.from) + '" cy="' + (base + 6) + '" r="3.5" fill="#94a3b8"/>';
    s += '<circle cx="' + gx(o.to) + '" cy="' + (base + 6) + '" r="4.5" fill="' + C.red + '"/>';
    const dir = o.to < o.from ? -1 : 1;
    for (let g = o.from, k = 1; g !== o.to; g += dir, k++) {
      const x1 = gx(g), x2 = gx(g + dir), xm = (x1 + x2) / 2;
      s += '<path d="M' + x1 + ' ' + (base - 28) + ' Q' + xm + ' ' + (base - 50) + ' ' + x2 + ' ' + (base - 28) + '" fill="none" stroke="' + C.orange + '" stroke-width="2"/>';
      s += arrowHead(x2, base - 28, dir * 0.6, 0.8, C.orange, 7);
      s += text(xm, base - 46, String(k), { size: 11, anchor: 'middle', weight: 700, color: C.orange });
    }
    if (o.caption) s += text(W / 2, H - 6, o.caption, { size: 12.5, anchor: 'middle', weight: 700, color: C.ink });
    return svg(W, H, o.label || 'Moving the decimal point', s);
  }

  GED.fig = {
    C: C, svg: svg, text: text, line: line, rightAngle: rightAngle, arrowHead: arrowHead, fig: fig, row: row,
    graph: graph, lineChart: lineChart, pieChart: pieChart, dotPlot: dotPlot, histogram: histogram, scatter: scatter,
    box: box, cylinder: cylinder, cone: cone, pyramid: pyramid, sphere: sphere, boxNet: boxNet, cylinderNet: cylinderNet,
    numberLine: numberLine, fractionBars: fractionBars, fractionCircle: fractionCircle, hundredGrid: hundredGrid,
    tape: tape, compareBars: compareBars, tree: tree, areaBox: areaBox, decimalHops: decimalHops
  };
})();
