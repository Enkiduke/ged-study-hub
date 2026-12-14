/* Math Unit 5: Data, Statistics, and Probability */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  const outlierPlot = F.fig(F.dotPlot({ title: 'Hours of Exercise Last Week', min: 0, max: 20, labelEvery: 2, width: 460, counts: { 2: 1, 3: 2, 4: 2, 5: 1, 6: 1, 19: 1 },
    markers: [{ v: 4, label: 'median 4', color: '#15803d', anchor: 'end' }, { v: 5.75, label: 'mean 5.75', color: '#ea580c', anchor: 'start' }] }),
    'One person exercised 19 hours: an <strong>outlier</strong>. It pulls the mean up to 5.75, but the median stays at 4.');

  const marbleBag = (function () {
    const cols = ['#dc2626', '#dc2626', '#dc2626', '#2563eb', '#2563eb', '#2563eb', '#2563eb', '#2563eb', '#16a34a', '#16a34a'];
    let s = '<path d="M60 40 Q40 40 38 70 L30 150 Q30 176 60 176 L200 176 Q230 176 230 150 L222 70 Q220 40 200 40 Z" fill="#f5efe6" stroke="#a16207" stroke-width="2"/>';
    s += '<path d="M70 40 Q130 22 190 40" fill="none" stroke="#a16207" stroke-width="3"/>';
    cols.forEach(function (c, i) { const x = 66 + (i % 5) * 32, y = 92 + Math.floor(i / 5) * 38; s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + c + '" stroke="#fff" stroke-width="2"/>'; });
    s += F.text(290, 80, '3 red', { size: 13, weight: 700, color: '#dc2626' }) + F.text(290, 104, '5 blue', { size: 13, weight: 700, color: '#2563eb' }) + F.text(290, 128, '2 green', { size: 13, weight: 700, color: '#16a34a' });
    s += F.line(286, 138, 350, 138, '#1b2533', 1.4) + F.text(290, 156, '10 total', { size: 13, weight: 700 });
    return F.fig(F.svg(360, 190, 'A bag with 3 red, 5 blue and 2 green marbles', s), 'P(blue) = 5 blue out of 10 marbles = 5/10 = <strong>1/2</strong>.');
  })();

  const coinDie = F.fig(F.tree({ label: 'Tree diagram for a coin flip and a number cube: 12 outcomes', levels: [['H', 'T'], ['1', '2', '3', '4', '5', '6']], highlight: ['H', '6'],
    rowHeight: 19, colWidth: 90, leafWidth: 60, leaf: function (p) { return p.join(''); } }),
    '2 × 6 = 12 equally likely outcomes. Only one, <strong>H6</strong>, is heads and a 6: P = 1/12.');

  const mealTree = F.fig(F.tree({ label: 'Tree diagram: 3 sandwiches times 2 sides makes 6 meals', levels: [['Turkey', 'Ham', 'Veggie'], ['Fries', 'Salad']], highlight: [],
    rowHeight: 24, colWidth: 110, leafWidth: 160, leaf: function (p) { return p.join(' + '); } }),
    'A smaller menu: 3 sandwiches × 2 sides = <strong>6 meals</strong>. Each path through the tree is one meal.');

  const podium = (function () {
    let s = '';
    [['1st', 6], ['2nd', 5], ['3rd', 4]].forEach(function (p, i) {
      const x = 20 + i * 100;
      s += '<rect x="' + x + '" y="30" width="62" height="54" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>';
      s += F.text(x + 31, 64, String(p[1]), { size: 22, anchor: 'middle', weight: 700 }) + F.text(x + 31, 20, p[0], { size: 12.5, anchor: 'middle', weight: 700, color: '#475569' });
      s += F.text(x + 31, 104, p[1] + ' choices', { size: 11, anchor: 'middle', color: '#475569' });
      if (i < 2) s += F.text(x + 81, 64, '×', { size: 20, anchor: 'middle', weight: 700, color: '#ea580c' });
    });
    s += F.text(310, 64, '= 120', { size: 20, weight: 700, color: '#15803d' });
    return F.fig(F.svg(390, 112, 'Three places: 6 times 5 times 4 equals 120', s), 'Each place you fill leaves one fewer runner for the next.');
  })();

  const lineGraph = F.fig(F.lineChart({
    title: 'Visitors to a City Park', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    values: [12, 18, 18, 30, 26, 20, 22], ymax: 35, ystep: 5, ylabel: 'Visitors (thousands)', colorTrend: true, steepest: 2,
    notes: [{ i: 0, text: 'up', dx: -10, dy: -8, color: '#15803d' }, { i: 1, text: 'flat', dy: -10, color: '#64748b' },
      { i: 2, text: 'steepest', dx: 10, dy: 12, anchor: 'start', color: '#15803d' }, { i: 4, text: 'down', dx: 8, dy: -10, color: '#ea580c' }]
  }), '<strong>Green</strong> = increase, <strong>gray</strong> = no change, <strong>orange</strong> = decrease. The steepest segment (March to April, up 12 thousand) is the fastest change.');

  const budgetPie = F.fig(F.pieChart({
    title: 'Monthly Family Budget: $3,000',
    slices: [{ label: 'Housing', pct: 35 }, { label: 'Food', pct: 15 }, { label: 'Transportation', pct: 15 }, { label: 'Other', pct: 15 }, { label: 'Savings', pct: 10 }, { label: 'Utilities', pct: 10 }]
  }), 'The slices add up to 100% of the $3,000.');

  const otherDisplays = F.row(
    F.fig(F.dotPlot({ title: 'Hours of Sleep Last Night', min: 4, max: 10, counts: { 5: 1, 6: 3, 7: 5, 8: 4, 9: 2 }, xlabel: 'Hours (each dot = 1 person)' }),
      '<strong>Dot plot:</strong> the tallest stack (7 hours) is the mode.'),
    F.fig(F.histogram({ title: 'Ages of Gym Members', bins: ['10–19', '20–29', '30–39', '40–49', '50–59'], counts: [4, 9, 12, 7, 3], ymax: 14, ystep: 2, ylabel: 'Number of members', xlabel: 'Age range' }),
      '<strong>Histogram:</strong> 9 members are in their 20s. You cannot tell their exact ages.')
  ) + F.row(
    F.fig(F.scatter({ title: 'Study Time and Test Score', xmin: 0, xmax: 10, xstep: 2, ymin: 50, ymax: 100, ystep: 10, xlabel: 'Hours studied', ylabel: 'Score',
      pts: [[1, 58], [2, 62], [2, 70], [3, 66], [4, 72], [5, 70], [5, 79], [6, 80], [7, 78], [7, 86], [8, 88], [9, 90], [10, 95]], trend: [0.5, 57, 10, 95], color: '#15803d' }),
      '<strong>Positive:</strong> points go up to the right.'),
    F.fig(F.scatter({ title: 'Price and Cups Sold', xmin: 0, xmax: 5, xstep: 1, ymin: 0, ymax: 100, ystep: 20, xlabel: 'Price ($)', ylabel: 'Cups sold',
      pts: [[0.5, 92], [1, 85], [1.5, 80], [1.5, 70], [2, 66], [2.5, 60], [3, 48], [3, 55], [3.5, 40], [4, 30], [4.5, 26], [5, 15]], trend: [0.3, 95, 5, 15], color: '#ea580c' }),
      '<strong>Negative:</strong> points go down to the right.')
  );

  const barChart = `<div class="figure"><svg viewBox="0 0 420 250" width="420" role="img" aria-label="Bar chart of books sold Monday to Friday">
    <text x="210" y="18" text-anchor="middle" font-size="14" font-weight="700">Books Sold This Week</text>
    <g stroke="#e2e8f0">${[0, 1, 2, 3, 4, 5].map(function (i) { const y = 210 - i * 34; return '<line x1="50" x2="400" y1="' + y + '" y2="' + y + '"/>'; }).join('')}</g>
    <g font-size="11" fill="#475569" text-anchor="end">${[0, 10, 20, 30, 40, 50].map(function (v, i) { return '<text x="44" y="' + (214 - i * 34) + '">' + v + '</text>'; }).join('')}</g>
    <g fill="#3b82f6">
      <rect x="70" y="${210 - 25 * 3.4}" width="44" height="${25 * 3.4}"/>
      <rect x="136" y="${210 - 40 * 3.4}" width="44" height="${40 * 3.4}"/>
      <rect x="202" y="${210 - 15 * 3.4}" width="44" height="${15 * 3.4}"/>
      <rect x="268" y="${210 - 35 * 3.4}" width="44" height="${35 * 3.4}"/>
      <rect x="334" y="${210 - 45 * 3.4}" width="44" height="${45 * 3.4}"/>
    </g>
    <g font-size="12" text-anchor="middle"><text x="92" y="228">Mon</text><text x="158" y="228">Tue</text><text x="224" y="228">Wed</text><text x="290" y="228">Thu</text><text x="356" y="228">Fri</text></g>
    <line x1="50" y1="210" x2="400" y2="210" stroke="#1b2533"/><line x1="50" y1="30" x2="50" y2="210" stroke="#1b2533"/>
    <text x="14" y="120" font-size="11" transform="rotate(-90 14 120)" text-anchor="middle">Number of books</text>
  </svg><p>Books sold by day · Monday 25, Tuesday 40, Wednesday 15, Thursday 35, Friday 45.</p></div>`;

  function r1(v) { return Math.round(v * 10) / 10; }

  function boxPlotSVG(o) {
    const groups = o.groups || [{ name: '', summary: o.summary, color: '#1e3a8a', fill: '#93c5fd' }];
    const hasNames = groups.some(function (g) { return !!g.name; });
    const W = o.width || 480, L = o.left || (hasNames ? 82 : 28), R = 24, plotW = W - L - R;
    const top = (o.title ? 34 : 14), rowH = o.annotate ? 72 : 52, axisPad = o.xlabel ? 44 : 32;
    const H = top + groups.length * rowH + axisPad, axisY = top + groups.length * rowH + 2;
    const X = function (v) { return L + (v - o.axisMin) / (o.axisMax - o.axisMin) * plotW; };
    const esc = window.GED.esc;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += F.text(W / 2, 20, esc(o.title), { size: 13.5, weight: 700, anchor: 'middle' });
    const nTicks = Math.round((o.axisMax - o.axisMin) / o.step);
    for (let k = 0; k <= nTicks; k++) {
      const v = Math.round((o.axisMin + k * o.step) * 1e6) / 1e6;
      const isLab = Math.abs(Math.round((v - o.axisMin) / o.labelEvery) * o.labelEvery - (v - o.axisMin)) < o.step / 100;
      s += F.line(X(v), top, X(v), axisY, isLab ? '#cbd5e1' : '#f1f5f9', isLab ? 1.2 : 1);
      s += F.line(X(v), axisY - 4, X(v), axisY + (isLab ? 7 : 4), '#1f2937', isLab ? 1.5 : 1);
      if (isLab) s += F.text(X(v), axisY + 21, String(v), { size: 11, anchor: 'middle', color: '#475569' });
    }
    s += F.line(L, axisY, W - R, axisY, '#1f2937', 1.6);
    if (o.xlabel) s += F.text(L + plotW / 2, H - 5, esc(o.xlabel), { size: 11, anchor: 'middle', color: '#475569' });
    groups.forEach(function (g, gi) {
      const cy = top + gi * rowH + (o.annotate ? 44 : 26);
      const mn = g.summary[0], q1 = g.summary[1], med = g.summary[2], q3 = g.summary[3], mx = g.summary[4];
      const col = g.color || '#1e3a8a', fill = g.fill || '#93c5fd';
      if (g.name) s += F.text(L - 10, cy + 4, esc(g.name), { size: 12, anchor: 'end', weight: 700 });
      s += F.line(X(mn), cy, X(q1), cy, col, 2) + F.line(X(mn), cy - 9, X(mn), cy + 9, col, 2.2);
      s += F.line(X(q3), cy, X(mx), cy, col, 2) + F.line(X(mx), cy - 9, X(mx), cy + 9, col, 2.2);
      s += '<rect x="' + r1(X(q1)) + '" y="' + (cy - 14) + '" width="' + r1(X(q3) - X(q1)) + '" height="28" fill="' + fill + '" fill-opacity=".85" stroke="' + col + '" stroke-width="2"/>';
      s += F.line(X(med), cy - 14, X(med), cy + 14, '#1b2533', 3.2);
      if (o.annotate) {
        s += F.text(X(mn), cy - 19, 'Min ' + mn, { size: 10.5, anchor: 'middle', weight: 700, color: '#475569', halo: true });
        s += F.text(X(q1), cy - 33, 'Q1 ' + q1, { size: 10.5, anchor: 'middle', weight: 700, color: col, halo: true });
        s += F.text(X(med), cy - 19, 'Med ' + med, { size: 10.5, anchor: 'middle', weight: 700, color: '#1b2533', halo: true });
        s += F.text(X(q3), cy - 33, 'Q3 ' + q3, { size: 10.5, anchor: 'middle', weight: 700, color: col, halo: true });
        s += F.text(X(mx), cy - 19, 'Max ' + mx, { size: 10.5, anchor: 'middle', weight: 700, color: '#475569', halo: true });
      }
    });
    return F.fig(F.svg(W, H, o.aria || o.title || 'Box plot', s), o.caption);
  }

  function pictographSVG(o) {
    const esc = window.GED.esc, col = o.color || '#2563eb', stroke = '#1e3a8a';
    const maxC = Math.max.apply(null, o.rows.map(function (rw) { return Math.ceil(rw.count); }));
    const LW = o.labelWidth || 100, stepX = 30, W = Math.max(380, LW + maxC * stepX + 36);
    const rowH = 34, top = o.title ? 34 : 12, H = top + o.rows.length * rowH + 40;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += F.text(W / 2, 20, esc(o.title), { size: 13.5, weight: 700, anchor: 'middle' });
    o.rows.forEach(function (rw, i) {
      const cy = top + i * rowH + 17;
      s += '<rect x="8" y="' + (top + i * rowH + 1) + '" width="' + (W - 16) + '" height="' + (rowH - 2) + '" rx="4" fill="' + (i % 2 ? '#f8fafc' : '#fff') + '" stroke="#e2e8f0"/>';
      s += F.text(LW - 12, cy + 5, esc(rw.label), { size: 12.5, anchor: 'end', weight: 700 });
      const full = Math.floor(rw.count), half = (rw.count - full) >= 0.4;
      for (let k = 0; k < full; k++) {
        const cx = LW + 14 + k * stepX;
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="' + col + '" fill-opacity=".85" stroke="' + stroke + '" stroke-width="1.6"/>';
      }
      if (half) {
        const cx = LW + 14 + full * stepX;
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#fff" stroke="' + col + '" stroke-dasharray="3 2" stroke-width="1.4"/>';
        s += '<path d="M' + cx + ' ' + (cy - 10) + ' A10 10 0 0 0 ' + cx + ' ' + (cy + 10) + ' Z" fill="' + col + '" fill-opacity=".85" stroke="' + stroke + '" stroke-width="1.6"/>';
      }
    });
    const ky = top + o.rows.length * rowH + 20;
    s += '<circle cx="' + (LW - 12) + '" cy="' + (ky - 4) + '" r="8" fill="' + col + '" fill-opacity=".85" stroke="' + stroke + '" stroke-width="1.5"/>';
    s += F.text(LW + 4, ky, 'Key: 1 full symbol = ' + esc(o.keyText), { size: 12, weight: 700, color: '#1b2533' });
    return F.fig(F.svg(W, H, o.aria || o.title || 'Pictograph', s), o.caption);
  }

  const boxEx = boxPlotSVG({
    title: 'Hub A Delivery Times (Minutes)', axisMin: 10, axisMax: 40, step: 1, labelEvery: 5, annotate: true,
    summary: [12, 15, 20, 29, 36], xlabel: 'Minutes',
    aria: 'Box plot of Hub A delivery times: Min 12, Q1 15, Median 20, Q3 29, Max 36',
    caption: 'Five-number summary for 12, 15, 18, 20, 24, 29, 36: Min = 12, Q1 = 15, Median = 20, Q3 = 29, Max = 36 (IQR = 29 − 15 = 14).'
  });
  const boxCheck1 = boxPlotSVG({
    title: 'Commute Times for 32 Workers', axisMin: 0, axisMax: 50, step: 2, labelEvery: 10,
    summary: [10, 18, 24, 32, 44], xlabel: 'Minutes',
    aria: 'Box plot on 0 to 50 axis with gridlines every 2 units: left cap at 10, left box edge at 18, center line at 24, right box edge at 32, right cap at 44',
    caption: 'Each gridline marks 2 minutes.'
  });
  const boxQuiz1 = boxPlotSVG({
    title: 'Store Wait Times (Minutes)', axisMin: 0, axisMax: 50, step: 2, labelEvery: 10,
    summary: [8, 16, 22, 34, 46], xlabel: 'Minutes',
    aria: 'Box plot on 0 to 50 axis with gridlines every 2 units: left cap at 8, left box edge at 16, center line at 22, right box edge at 34, right cap at 46',
    caption: 'Each gridline marks 2 minutes.'
  });
  const boxQuiz2 = boxPlotSVG({
    title: 'Daily Packages Packed by Shift', axisMin: 15, axisMax: 55, step: 2, labelEvery: 5,
    groups: [
      { name: 'Shift 1', summary: [20, 28, 34, 40, 48], color: '#1e3a8a', fill: '#93c5fd' },
      { name: 'Shift 2', summary: [18, 24, 30, 44, 52], color: '#9a3412', fill: '#fdba74' }
    ], xlabel: 'Packages packed',
    aria: 'Two box plots on 15 to 55 axis: Shift 1 has min 20, Q1 28, median 34, Q3 40, max 48; Shift 2 has min 18, Q1 24, median 30, Q3 44, max 52',
    caption: 'Gridlines every 2 packages.'
  });
  const boxQuiz3 = boxPlotSVG({
    title: 'Test Scores in Class C', axisMin: 40, axisMax: 100, step: 5, labelEvery: 10,
    summary: [45, 60, 75, 85, 95], xlabel: 'Score',
    aria: 'Box plot on 40 to 100 axis with gridlines every 5 points: left cap at 45, left box edge at 60, center line at 75, right box edge at 85, right cap at 95',
    caption: 'Gridlines every 5 points.'
  });
  const boxRec1 = boxPlotSVG({
    title: 'Quiz Scores', axisMin: 50, axisMax: 100, step: 2, labelEvery: 10,
    summary: [54, 64, 74, 86, 98], xlabel: 'Score',
    aria: 'Box plot on 50 to 100 axis with gridlines every 2 points: left cap at 54, left box edge at 64, center line at 74, right box edge at 86, right cap at 98',
    caption: 'Gridlines every 2 points.'
  });
  const boxRec2 = boxPlotSVG({
    title: 'Customer Wait Times', axisMin: 0, axisMax: 40, step: 2, labelEvery: 10,
    summary: [4, 10, 16, 24, 38], xlabel: 'Minutes',
    aria: 'Box plot on 0 to 40 axis with gridlines every 2 minutes: left cap at 4, left box edge at 10, center line at 16, right box edge at 24, right cap at 38',
    caption: 'Gridlines every 2 minutes.'
  });

  const quizScoreHist = F.fig(F.histogram({ title: 'Quiz Scores (40 Students)', bins: ['50–59', '60–69', '70–79', '80–89', '90–99'], counts: [3, 7, 14, 11, 5], ymax: 16, ystep: 2, ylabel: 'Number of students', xlabel: 'Score range' }),
    'Counts by range: 50–59 (3), 60–69 (7), 70–79 (14), 80–89 (11), 90–99 (5).');
  const relHistEx = F.fig(F.histogram({ title: 'Delivery Time (60 Orders)', bins: ['1–2', '3–4', '5–6', '7–8'], counts: [25, 45, 20, 10], ymax: 50, ystep: 10, ylabel: 'Percent of orders (%)', xlabel: 'Days to arrive' }),
    'Relative-frequency histogram: 1–2 days (25%), 3–4 days (45%), 5–6 days (20%), 7–8 days (10%).');
  const histEx = F.row(quizScoreHist, relHistEx);
  const relHistQuiz = F.fig(F.histogram({ title: 'Commute Times (80 Workers)', bins: ['0–14', '15–29', '30–44', '45–59'], counts: [15, 35, 30, 20], ymax: 40, ystep: 5, ylabel: 'Percent of workers (%)', xlabel: 'Minutes' }),
    'Relative frequencies: 0–14 min (15%), 15–29 min (35%), 30–44 min (30%), 45–59 min (20%).');
  const relHistRec = F.fig(F.histogram({ title: 'Parcel Weights (120 Parcels)', bins: ['0–4', '5–9', '10–14', '15–19'], counts: [30, 45, 15, 10], ymax: 50, ystep: 10, ylabel: 'Percent of parcels (%)', xlabel: 'Weight (lb)' }),
    'Relative frequencies: 0–4 lb (30%), 5–9 lb (45%), 10–14 lb (15%), 15–19 lb (10%).');

  const picEx = pictographSVG({
    title: 'Weekly Deliveries by Driver',
    rows: [{ label: 'Ana', count: 3 }, { label: 'Ben', count: 2.5 }, { label: 'Cara', count: 4 }],
    keyText: '20 deliveries (half symbol = 10)', color: '#2563eb',
    aria: 'Pictograph: Key 1 full circle equals 20 deliveries. Ana has 3 full circles, Ben has 2 full and 1 half circle, Cara has 4 full circles.',
    caption: 'Ana: 3 × 20 = 60; Ben: 2.5 × 20 = 50; Cara: 4 × 20 = 80.'
  });
  const picCheck = pictographSVG({
    title: 'Bikes Sold This Month',
    rows: [{ label: 'North', count: 3 }, { label: 'South', count: 2.5 }, { label: 'East', count: 4 }, { label: 'West', count: 1.5 }],
    keyText: '20 bikes', color: '#16a34a',
    aria: 'Pictograph: Key 1 full circle equals 20 bikes. North has 3 full circles, South has 2 full and 1 half, East has 4 full, West has 1 full and 1 half.',
    caption: 'Each full circle stands for 20 bikes; a half circle stands for half as many.'
  });
  const picQuiz = pictographSVG({
    title: 'Boxes Packed This Week',
    rows: [{ label: 'Mon', count: 2.5 }, { label: 'Tue', count: 4 }, { label: 'Wed', count: 1.5 }, { label: 'Thu', count: 3 }],
    keyText: '40 boxes', color: '#ea580c',
    aria: 'Pictograph: Key 1 full circle equals 40 boxes. Mon has 2 full and 1 half circles, Tue has 4 full, Wed has 1 full and 1 half, Thu has 3 full.',
    caption: 'Each full circle stands for 40 boxes.'
  });
  const picRec = pictographSVG({
    title: 'Trees Planted by Park',
    rows: [{ label: 'Oak Park', count: 3 }, { label: 'Pine Park', count: 2.5 }, { label: 'River Park', count: 3.5 }],
    keyText: '16 trees', color: '#15803d',
    aria: 'Pictograph: Key 1 full circle equals 16 trees. Oak Park has 3 full circles, Pine Park has 2 full and 1 half, River Park has 3 full and 1 half.',
    caption: 'Each full circle stands for 16 trees.'
  });

  const dotEx = F.fig(F.dotPlot({ title: 'Books Read This Summer', min: 7, max: 12, counts: { 7: 1, 8: 2, 9: 1, 10: 2, 11: 2, 12: 1 }, xlabel: 'Books (each dot = 1 reader)' }),
    '9 dots total: ordered values 7, 8, 8, 9, <strong>10</strong>, 10, 11, 11, 12. The 5th dot from the left is 10.');
  const dotCheck = F.fig(F.dotPlot({ title: 'Quiz Questions Missed', min: 2, max: 8, counts: { 3: 1, 4: 2, 5: 1, 6: 2, 7: 3 }, xlabel: 'Questions missed (each dot = 1 student)' }),
    'Counts: 3 (1 dot), 4 (2 dots), 5 (1 dot), 6 (2 dots), 7 (3 dots).');
  const dotQuiz = F.fig(F.dotPlot({ title: 'Minutes Spent Waiting', min: 10, max: 16, counts: { 10: 1, 11: 3, 12: 2, 13: 1, 14: 1, 15: 2, 16: 1 }, xlabel: 'Minutes (each dot = 1 caller)' }),
    'Counts: 10 (1), 11 (3), 12 (2), 13 (1), 14 (1), 15 (2), 16 (1).');
  const dotRec = F.fig(F.dotPlot({ title: 'Hours Worked Saturday', min: 4, max: 10, counts: { 4: 1, 5: 1, 6: 1, 7: 1, 8: 2, 9: 2, 10: 1 }, xlabel: 'Hours (each dot = 1 worker)' }),
    'Counts: 4 (1), 5 (1), 6 (1), 7 (1), 8 (2), 9 (2), 10 (1).');

  const grRead = 'Read values from a graph or table';
  const grTrend = 'Describe change over time';
  const grPie = 'Find an amount from a circle graph';
  const grChoose = 'Choose and interpret a display';

  L({
    id: 'm-graphs',
    guided: true,
    objectives: ['Read values from tables, bar graphs, line graphs and circle graphs', 'Spot trends', 'Choose the right graph for the data'],
    examples: {
      [grRead]: 'Bar graphs compare amounts',
      [grTrend]: 'Line graphs show change over time',
      [grPie]: 'Circle graphs (pie charts) show parts of a whole',
      [grChoose]: 'Other displays'
    },
    body: `
      **Quick check** · On a graph, each grid line counts 5. A bar stops 3 grid lines above the line marked 20. What value does the bar show?

      :::solution Check the scale
      Three lines of 5 is 15 more than 20, so the bar shows **35**. Always check what one grid line is worth.
      :::

      A local news site posts the park graph below with the headline “Park visits climbed all year.” Before you trust a headline like that — or a claim about a budget — what would you check on the graph?

      :::solution Check what to look for
      Check the **title**, the **axis labels and units**, and whether the data actually supports the claim across every part of the graph. You’ll test the park headline — and a family budget claim — as you work through this lesson.
      :::

      Many GED questions in Math, Science **and** Social Studies give you a table or graph. Reading it carefully is half the work.

      ## Read the graph before the question

      A **graph** displays numbers visually along an **axis** (a labeled reference line) using a **scale** (how much each grid line counts for). Because a misread unit or scale can change an answer by a factor of 10 or 1,000, reading the frame first keeps you from being misled by a headline or a quick glance.

      :::steps
      1. Read the **title**: what is this about?
      2. Read the **labels** on each axis and their **units** (dollars? thousands of people?).
      3. Check the **scale**: how much does each grid line count for?
      4. Then read the question and find the exact bar, point or slice you need.
      :::

      ## Bar graphs compare amounts

      A **bar graph** uses separate bars to compare amounts across distinct categories, such as days of the week. Because every bar starts from zero on the same scale, taller bars directly represent larger amounts, making comparisons quick to see.

      ${barChart}

      :::example How many more books sold on Friday than on Wednesday?
      The title tells me the bars count books sold each day. Each grid line is 10 books. Friday’s bar reaches 45 and Wednesday’s reaches 15, so **30 more books** sold on Friday. The week’s total is 25 + 40 + 15 + 35 + 45 = 160.
      :::

      {{check:2}}

      {{check:0}}

      ## Line graphs show change over time

      A **line graph** connects data points in time order to show a **trend** — how a quantity rises, falls or holds steady over time. Because each segment bridges one time period to the next, its direction shows whether the amount increased (**up**), decreased (**down**) or stayed the same (**flat**), and the **steepest** segment shows the fastest change because it covers the biggest jump in the same amount of time.

      ${lineGraph}

      :::example Between which two months did park visits increase the fastest?
      I check the green (upward) segments and compare how much each rises. January to February rises from 12 to 18 (+6 thousand), March to April rises from 18 to 30 (**+12 thousand**), and June to July rises from 20 to 22 (+2 thousand). The steepest rise is **March to April**.
      :::

      If you watch the video, listen for how the speaker checks the scale before reading a value.

      {{video}}

      {{check:3}}

      ### Does the headline match the graph?

      {{check:4}}

      ## Circle graphs (pie charts) show parts of a whole

      A **circle graph** (or **pie chart**) divides one whole into slices to show each category’s percent share of a total, such as a monthly budget. Because the full circle represents 100% of the total, each slice’s dollar amount or count is that same percent of the whole — so you multiply the percent (written as a decimal) by the total.

      ${budgetPie}

      :::example A family budget of $3,000 per month is shown in a circle graph. Housing is 35%. How much is spent on housing?
      The slice gives a percent, and the title gives the whole. 0.35 × 3,000 = **$1,050**. That’s a bit more than a third of $3,000, which fits a slice a bit more than a third of the circle.
      :::

      {{check:7}}

      {{check:5}}

      {{check:8}}

      ## Other displays

      A **data display** is any visual chart built to highlight a specific pattern in data. Choosing the right display starts with asking what you want to see — individual values, grouped ranges or a relationship between two measurements — because each chart type makes one pattern clear and hides others.

      - **Dot plots / line plots:** each dot is one data value. Useful for seeing the mode and spread.
      - **Histograms:** bars show how many values fall in each *range* (like ages 20–29).
      - **Scatter plots:** show whether two things are related (**correlation**). If the points go up to the right, both quantities increase together (**positive** relationship); down to the right means one falls as the other rises (**negative**).

      ${otherDisplays}

      {{check:1}}

      {{check:9}}

      ## Is the family saving enough?

      Returning to the opening question about checking claims against a graph: you already tested the park headline on a line graph, and now you can test a budget goal on a circle graph. Use the budget graph to check whether the family meets its savings target.

      {{check:6}}
    `,
    checks: [
      { type: 'mc', skill: grRead, stimulus: barChart, contextInLesson: true, stem: 'Using the bar graph, on which day were **twice** as many books sold as on Monday?', choices: ['Tuesday', 'Wednesday', 'Thursday', 'None of the days'], answer: 3,
        hint: 'Find Monday’s value and double it. Does any bar reach that value?',
        coach: ['Tuesday is 40. Is that twice Monday’s 25?', 'Wednesday is less than Monday. Can it be twice as many?', 'Thursday is 35. What is twice 25?', null],
        explain: 'Monday = 25, so twice that is 50. No day had 50. (Tuesday had 40.) **None of the days**.' },
      { type: 'mc', skill: grChoose, stem: 'In a scatter plot, hours studied is on the x-axis and test score is on the y-axis. The points generally rise from left to right. What does this show?', choices: ['No relationship', 'A positive relationship: more study, higher scores', 'A negative relationship', 'Studying causes lower scores'], answer: 1,
        hint: 'As you move right (more hours), what happens to the scores?',
        coach: ['The points follow a clear upward pattern. Is that no relationship?', null, 'A negative relationship falls to the right. Which way do these points go?', 'Do the scores go down as study time goes up?'],
        explain: 'Points rising to the right show a **positive** relationship (correlation).' },
      { type: 'fill', skill: grRead, stimulus: barChart, contextInLesson: true, stem: 'Using the bar graph, how many more books were sold on Thursday than on Monday?', suffix: 'books', answer: [10],
        hint: 'Read Thursday’s bar and Monday’s bar, then subtract.',
        explain: 'Thursday 35 − Monday 25 = **10 books**.' },
      { type: 'mc', skill: grTrend, stimulus: lineGraph, contextInLesson: true, stem: 'Using the park graph, between which two months did visitors **decrease** the most?', choices: ['March to April', 'April to May', 'May to June', 'June to July'], answer: 2,
        hint: 'Find the segments that go down. Which one drops farther?',
        coach: ['That segment goes up. Which segments go down?', 'April to May falls 4 thousand. Is there a bigger drop?', null, 'That segment goes up slightly. Look for a downward segment.'],
        explain: 'Visitors fell from 30 to 26 (4 thousand) and then from 26 to 20 (**6 thousand**). The bigger drop is **May to June**.' },
      { type: 'mc', skill: grTrend, stimulus: lineGraph, contextInLesson: true, stem: 'A headline says, “Park visits climbed every month from January to July.” What is wrong with it?',
        choices: ['Visits fell from April to June, and stayed flat from February to March.', 'Nothing. Visits climbed every month.', 'Visits fell every month.', 'The graph shows only one month.'], answer: 0, reflect: 'Which part of the graph would you point to if you wrote to the editor?',
        hint: 'Look at each segment. Do they all go up?',
        coach: [null, 'Trace the line from April onward. Does it keep rising?', 'January to April goes up. Does it fall every month?', 'Count the labels on the horizontal axis.'],
        explain: 'July is higher than January, but the line is **flat from February to March** and **falls from April to June**. The headline ignores those months.' },
      { type: 'fill', skill: grPie, stimulus: budgetPie, contextInLesson: true, stem: 'Using the budget circle graph, how much does the family spend on food each month?', prefix: '$', answer: [450],
        hint: 'Food is 15% of $3,000.',
        explain: '0.15 × 3,000 = **$450**.' },
      { type: 'mc', skill: grPie, stimulus: budgetPie, contextInLesson: true, stem: 'The family wants to save at least $400 a month. Using the budget circle graph, are they meeting that goal?',
        choices: ['Yes. They save $400.', 'Yes. They save $1,050.', 'No. They save $300, which is $100 short.', 'No. They save $10, which is $390 short.'], answer: 2, reflect: 'Which slice could they shrink to reach the goal?',
        hint: 'Find the savings slice and multiply its percent by $3,000.',
        coach: ['Savings is 10%. What is 10% of $3,000?', 'That is the housing amount. Which slice is savings?', null, 'The slice shows 10%, not $10. Multiply by the total.'],
        explain: 'Savings is 10%: 0.10 × 3,000 = **$300**. That is **$100 short** of the goal.' },
      { type: 'fill', skill: grPie, stimulus: budgetPie, contextInLesson: true, stem: 'Using the budget circle graph, utilities is 10% of $3,000. Write the percent as a decimal to set up the calculation: [[0]] × 3,000', answer: [0.1],
        hint: 'Move the decimal point two places left to change 10% into a decimal.',
        explain: '10% = **0.10** (or 0.1), so 0.10 × 3,000 = $300.' },
      { type: 'mc', skill: grPie, stem: 'A circle graph shows a $2,000 monthly budget where childcare is 25%. Nora says, “The family spends $25 on childcare.” What went wrong?',
        choices: ['Nothing. The slice says 25, so childcare costs $25.', 'She should divide $2,000 by 25 to get $80.', 'She read the percent as dollars instead of taking 25% of $2,000 ($500).', 'She should add 25 to $2,000.'], answer: 2,
        hint: 'What do the numbers on a circle graph slice represent?',
        coach: ['A circle graph slice gives a percent of the total, not a dollar amount. What is 25% of $2,000?', 'Dividing by 25 does not find 25% of a total. Write 25% as a decimal and multiply.', null, 'Adding 25 treats the percent as $25. Multiply 0.25 by the total budget.'],
        explain: 'The slice shows **25%**, not $25. 0.25 × 2,000 = **$500**.' },
      { type: 'mc', skill: grChoose, stem: 'A clinic wants to show how its monthly patient visits changed from January to December. Marcus suggests a circle graph. Why is a line graph a better choice?',
        choices: ['A line graph always shows larger numbers than a circle graph.', 'A line graph connects points in time order to show increases, decreases and trends.', 'A circle graph cannot use percents.', 'A line graph only needs one month of data.'], answer: 1,
        hint: 'What is each graph designed to show: parts of one whole, or change over time?',
        coach: ['Both graphs can display any size numbers. Focus on what pattern the clinic wants to see.', null, 'Circle graphs are built around percents of a whole — that is why they do not show time trends well.', 'Change over time requires multiple months, which is what a line graph connects.'],
        explain: 'A **line graph** shows how visits rise or fall from month to month. A circle graph shows shares of one whole, not a trend over time.' }
    ],
    keyPoints: ['Always read the title, labels, units and scale first.', 'Bar graphs compare; line graphs show change over time; circle graphs show parts of 100%.', 'Find an amount from a circle graph: percent × total.', 'Scatter plots show relationships (positive, negative, or none).'],
    quiz: [
      { stimulus: barChart, type: 'fill', skill: grRead, followUp: true, stem: 'Using the graph, what was the **mean** (average) number of books sold per day?', answer: [32],
        hint: 'Add the five bars, then divide by 5.',
        explain: 'Total 160 ÷ 5 days = **32**.' },
      { stimulus: barChart, type: 'mc', skill: grRead, stem: 'By what percent did sales increase from Wednesday to Thursday?', choices: ['20%', '57%', '133%', '233%'], answer: 2,
        hint: 'Find the change, then divide by Wednesday’s value.',
        coach: ['20 is the difference in books, not the percent. Divide 20 by Wednesday’s 15.', 'That divides the change by Thursday’s 35. For percent increase, divide by the starting value (Wednesday).', null, '233% is Thursday divided by Wednesday (35 ÷ 15). Divide the *change* (20) by 15.'],
        explain: 'Change 35 − 15 = 20. 20 ÷ 15 ≈ 1.33 = **133%**.' },
      {
        type: 'mc', skill: grTrend, followUp: true,
        stimulus: `| Month | Rainfall (in.) |
        |---|---|
        | March | 3.6 |
        | April | 4.1 |
        | May | 4.8 |
        | June | 3.2 |`,
        stem: 'Between which two months did rainfall **decrease** the most?', choices: ['March to April', 'April to May', 'May to June', 'It never decreased'], answer: 2,
        hint: 'Compare each month with the next. Which change is a drop?',
        coach: ['Rainfall went up from 3.6 to 4.1. Look for a drop.', 'Rainfall went up from 4.1 to 4.8. Which pair goes down?', null, 'Check the last two rows: did rainfall go up or down from May to June?'],
        explain: 'May to June: 4.8 − 3.2 = **1.6 inches** decrease. It is the only decrease.'
      },
      { type: 'fill', skill: grPie, followUp: true, stem: 'A circle graph shows how 400 students get to school. 15% walk. How many students walk?', answer: [60],
        hint: 'Multiply the percent by the total.',
        explain: '0.15 × 400 = **60**.' },
      { type: 'mc', skill: grChoose, followUp: true, stem: 'Which type of graph is best for showing how a city\'s population changed every year from 2000 to 2020?', choices: ['Circle graph', 'Line graph', 'Pictograph of one year', 'Venn diagram'], answer: 1,
        hint: 'Which display shows change over time?',
        coach: ['A circle graph shows parts of a single whole, not change across years.', null, 'A single year cannot show a 20-year trend.', 'A Venn diagram shows overlapping groups, not change over time.'],
        explain: 'Change over time → **line graph**.' },
      { type: 'mc', skill: grPie, stem: 'In a circle graph, one slice is 90° of the circle. What percent of the whole does it show?', choices: ['9%', '25%', '45%', '90%'], answer: 1,
        hint: 'A full circle is 360°.',
        coach: ['90° is a quarter of 360°, not 9%. Divide 90 by 360.', null, '45% is nearly half a circle (180°). What fraction of 360° is 90°?', '90 is the angle in degrees, not the percent. Divide 90 by 360.'],
        explain: 'A full circle is 360°. 90 ÷ 360 = **25%**.' }
    ],
    recall: [
      { type: 'fill', skill: grRead, stimulus: `| Day | Orders shipped |
        |---|---|
        | Mon | 48 |
        | Tue | 62 |
        | Wed | 55 |
        | Thu | 70 |`, stem: 'How many orders were shipped from Monday through Thursday in total?', suffix: 'orders', answer: [235],
        hint: 'Add all four rows.',
        explain: '48 + 62 + 55 + 70 = **235 orders**.' },
      { type: 'fill', skill: grRead, stimulus: `| Store | Sales ($ thousands) |
        |---|---|
        | North | 120 |
        | South | 85 |
        | East | 140 |`, stem: 'How many thousand dollars more did East sell than South?', suffix: 'thousand dollars', answer: [55],
        hint: 'Read the units: the table already counts thousands.',
        explain: '140 − 85 = **55 thousand dollars**.' },
      { type: 'mc', skill: grTrend, stimulus: `| Year | Members |
        |---|---|
        | 2021 | 210 |
        | 2022 | 260 |
        | 2023 | 250 |
        | 2024 | 310 |`, stem: 'Between which two years did membership grow the most?', choices: ['2021 to 2022', '2022 to 2023', '2023 to 2024'], answer: 2,
        hint: 'Find each change.',
        coach: ['2021 to 2022 grew by 50. Compare that with 2023 to 2024.', 'Membership dropped from 260 to 250 there. Look for the largest increase.', null],
        explain: '+50, −10 and **+60**. The biggest growth was **2023 to 2024**.' },
      { type: 'mc', skill: grTrend, stem: 'A line graph of a store’s weekly sales is flat from week 3 to week 5. What does that show?', choices: ['Sales were zero.', 'Sales did not change.', 'Sales rose quickly.', 'Sales fell slowly.'], answer: 1,
        hint: 'What does a flat line mean on a graph of change over time?',
        coach: ['A flat line only means zero if it sits on the zero line. What does staying at the same height mean?', null, 'A rising line slopes upward. This segment is horizontal.', 'A falling line slopes downward. This segment stays level.'],
        explain: 'A flat segment means **no change** in sales, not zero sales.' },
      { type: 'fill', skill: grPie, stem: 'A circle graph shows a $2,400 monthly budget. Rent is 40%. How much is rent?', prefix: '$', answer: [960],
        hint: 'Multiply 0.40 by the total.',
        explain: '0.40 × 2,400 = **$960**.' },
      { type: 'fill', skill: grPie, stem: 'In a survey of 250 people shown in a circle graph, 18% chose “bus.” How many people chose bus?', suffix: 'people', answer: [45],
        hint: 'Percent × total.',
        explain: '0.18 × 250 = **45 people**.' },
      { type: 'mc', skill: grChoose, stem: 'Which display best shows what fraction of a company’s spending goes to each department?', choices: ['Line graph', 'Circle graph', 'Scatter plot', 'Dot plot'], answer: 1,
        hint: 'Which graph shows parts of a whole?',
        coach: ['A line graph tracks change over time, not shares of a single total.', null, 'A scatter plot compares two paired measurements, not parts of a budget.', 'A dot plot lists individual data values, not percent shares of a whole.'],
        explain: 'Parts of a whole → **circle graph**.' },
      { type: 'mc', skill: grChoose, stem: 'A scatter plot of car age (x) and resale value (y) shows points falling from left to right. What does that suggest?', choices: ['A positive relationship', 'A negative relationship: older cars tend to be worth less', 'No relationship', 'Older cars are worth more'], answer: 1,
        hint: 'Points falling to the right mean what?',
        coach: ['A positive relationship rises from left to right. Which way do these points go?', null, 'The points follow a clear downward pattern rather than scattering randomly.', 'As car age increases to the right, the height (value) goes down, not up.'],
        explain: 'Falling to the right is a **negative** relationship: as age goes up, value tends to go down.' }
    ]
  });

  const ddBox = 'Read and interpret box plots';
  const ddFreq = 'Read frequency tables and histograms';
  const ddPicDot = 'Read pictographs and dot plots';
  const ddCompare = 'Compare proportions across displays';

  L({
    id: 'm-data-displays',
    guided: true,
    objectives: [
      'Read the 5-number summary and interquartile range (IQR) from a box plot',
      'Read tally tables, grouped frequency tables, and relative-frequency histograms',
      'Interpret pictographs with half-symbol keys and find measures on dot plots',
      'Compare proportions across tables, graphs, and text'
    ],
    examples: {
      [ddBox]: 'Box plots and quartiles',
      [ddFreq]: 'Frequency tables and histograms',
      [ddPicDot]: 'Pictographs and dot plots',
      [ddCompare]: 'Comparing displays across formats'
    },
    body: `
      **Quick check** · Find the median and range of this ordered list: 12, 14, 15, 18, 21, 24, 30.

      :::solution Check your measures
      There are 7 values in order, so the middle (4th) value is **median = 18**. The range is 30 − 12 = **18**.
      :::

      Two delivery hubs compare their performance. Hub A sends a **box plot** with a long whisker stretching to 68 minutes, plus a table showing 12 of 40 deliveries arrived late. Hub B reports in a circle graph that 25% of its 80 deliveries arrived late. A manager says, “Hub A’s long right whisker proves most of its packages sat in that top stretch, and Hub A did better overall because 12 late is fewer than 20.” Do you agree? Keep your prediction in mind as you learn to read each display.

      ## Box plots and quartiles

      A **box plot** (or box-and-whisker plot) displays how ordered numerical data is spread across four equal quarters. It uses the **five-number summary**: the **minimum** (lowest value), **first quartile (Q1)** (median of the lower half), **median (Q2)** (middle of all data), **third quartile (Q3)** (median of the upper half), and **maximum** (highest value). The **interquartile range (IQR = Q3 − Q1)** measures the width of the middle 50% box.

      | Summary part | What it marks | Hub A example (12, 15, 18, 20, 24, 29, 36) |
      |---|---|---|
      | **Minimum** | Lowest value | 12 |
      | **Q1** | Median of lower half (25% mark) | 15 (middle of 12, 15, 18) |
      | **Median (Q2)** | Middle value (50% mark) | 20 (middle of all 7 values) |
      | **Q3** | Median of upper half (75% mark) | 29 (middle of 24, 29, 36) |
      | **Maximum** | Highest value | 36 |
      | **IQR** | Middle spread (Q3 − Q1) | 29 − 15 = 14 |

      ${boxEx}

      :::example How to read any box plot (and avoid the length trap)
      Each of the four pieces — left whisker, left half of box, right half of box, and right whisker — holds roughly **25% (one quarter)** of the data values. When a half has an even count (like 10, 14, 16, 18), average its two middle numbers ((14 + 16) ÷ 2 = 15) for that quartile. Notice that a longer whisker or wider box means those values are **more spread out**, *not* that more data points sit there.
      :::

      {{check:0}}

      {{check:1}}

      ## Frequency tables and histograms

      A **frequency table** lists how often each value or range appears, often starting with **tally marks** (|||| for 4, <s>||||</s> for 5) before counting totals. When numerical data spans a wide range, a **grouped frequency table** splits the scale into non-overlapping **intervals** like 10–19 and 20–29, and a **histogram** draws touching bars for those intervals. A **relative-frequency histogram** places the **percent** of the total (interval count ÷ total × 100) on the vertical axis so you can compare groups of different total sizes.

      | Score interval | Tally | Frequency |
      |---|---|---|
      | 50–59 | ||| | 3 |
      | 60–69 | <s>||||</s> || | 7 |
      | 70–79 | <s>||||</s> <s>||||</s> |||| | 14 |
      | 80–89 | <s>||||</s> <s>||||</s> | | 11 |
      | 90–99 | <s>||||</s> | 5 |

      ${histEx}

      :::example Watch interval boundaries and read relative frequencies
      - **Boundary rule:** Intervals never overlap. A score of **70** belongs in **70–79**, not 60–69. To find scores *below 70*, add 50–59 and 60–69: 3 + 7 = **10 students**.
      - **Relative frequency to count:** On the delivery histogram of 60 orders, 3–4 days is 45%. Count = 0.45 × 60 = **27 orders**. Check: 25% + 45% + 20% + 10% = 100%.
      :::

      If you watch the video, listen for how quartiles split data and how grouped intervals avoid overlapping endpoints.

      {{video}}

      {{check:2}}

      {{check:3}}

      ## Pictographs and dot plots

      A **pictograph** uses repeated icons to show category totals, paired with a **key** telling how many items each full symbol — and each **half symbol** — stands for. A **dot plot** (or **line plot**) places one dot above a number line for every individual data point, so you can read the **mode** (tallest stack), **range** (highest dot minus lowest dot), and **median** directly.

      ${picEx}

      :::example Read a half-symbol in a pictograph and find the median on a dot plot
      - **Pictograph scale:** Ben shows 2 full circles and 1 half circle. With 1 circle = 20 deliveries, a half circle = 10, so Ben made 2(20) + 10 = **50 deliveries**. Forgetting the key and reporting “2.5” is the classic scale trap.
      - **Dot plot median:** Count total dots first (N = 9), then find the middle position (9 + 1) ÷ 2 = **5th** dot from the left — don’t just pick the middle number printed on the axis!
      :::

      ${dotEx}

      {{check:4}}

      {{check:5}}

      ## Comparing displays across formats

      When one group’s data is in a **frequency table** or **histogram** and another’s is in a **circle graph** or **text**, comparing raw counts is misleading whenever the group totals differ. Convert each share into a **proportion** — a percent (part ÷ whole × 100) or simplified fraction — before deciding which group has the higher rate.

      {{check:6}}

      ### Back to the delivery hubs

      Return to your opening prediction about Hub A and Hub B, and test both of the manager’s claims against the displays.

      {{check:7}}
    `,
    checks: [
      { type: 'fill', skill: ddBox, stimulus: boxCheck1, contextInLesson: true,
        stem: 'Using the box plot of commute times, what is the **interquartile range (IQR)**?', suffix: 'minutes', answer: [14],
        hint: 'Read Q1 (left edge of the box) and Q3 (right edge of the box), then find Q3 − Q1.',
        explain: 'Q1 = 18 and Q3 = 32, so IQR = 32 − 18 = **14 minutes**.' },
      { type: 'mc', skill: ddBox,
        stem: 'A box plot of 40 test scores has a short left whisker (55 to 70) and a long right whisker (84 to 100). A student says, “More students scored between 84 and 100 than between 55 and 70 because that whisker is longer.” What went wrong?',
        choices: ['Nothing. A longer whisker always contains more scores.', 'Each whisker holds 25% of the scores (10 students); the right whisker is longer only because the top scores are more spread out.', 'The left whisker holds 50% of the scores and the right holds 25%.', 'You can only read the median from a box plot, not quarters of the data.'],
        answer: 1,
        hint: 'What fraction of the data sits inside *each* of the four sections of a box plot?',
        coach: ['Box plot widths show spread, not count. How much of the data lies in each whisker?', null,
          'Every whisker and every half of the box holds one quarter (25%) of the values.',
          'The 5-number summary splits the data at 25%, 50%, and 75%.'],
        explain: 'Both whiskers hold **25% (10 scores)** each. A longer whisker means wider **spread**, not more students.' },
      { type: 'fill', skill: ddFreq, stimulus: quizScoreHist, contextInLesson: true,
        stem: 'Using the quiz-score histogram (40 students total), how many students scored **70 or higher**?', suffix: 'students', answer: [30],
        hint: 'Check which intervals include 70 and above (70–79, 80–89, and 90–99), then add their frequencies.',
        explain: '70 starts the 70–79 interval: 14 + 11 + 5 = **30 students**.' },
      { type: 'mc', skill: ddFreq, stimulus: relHistEx, contextInLesson: true,
        stem: 'Using the relative-frequency histogram of 60 delivery orders, how many orders arrived in **4 days or fewer**?',
        choices: ['15', '27', '42', '70'], answer: 2,
        hint: 'Add the percents for 1–2 days and 3–4 days, then multiply by the 60 total orders.',
        coach: ['15 orders is 25% of 60 (only 1–2 days). Include 3–4 days too.',
          '27 orders is 45% of 60 (only 3–4 days). Include 1–2 days too.', null,
          '70 is the percent (70%), not the number of orders out of 60. Multiply 0.70 × 60.'],
        explain: '25% + 45% = 70% of 60 orders: 0.70 × 60 = **42 orders**.' },
      { type: 'mc', skill: ddPicDot, stimulus: picCheck, contextInLesson: true,
        stem: 'Using the pictograph, how many bikes did the **South and West** shops sell **combined**?',
        choices: ['4', '40', '70', '80'], answer: 3,
        hint: 'Add the symbols for South (2.5) and West (1.5), then multiply by the key (20 bikes per symbol).',
        coach: ['4 is the number of symbols, not the number of bikes. Multiply by 20.',
          'One symbol is 20 bikes, so 4 symbols equal more than 40.',
          'South is 2.5 × 20 = 50 and West is 1.5 × 20 = 30. Add those together.', null],
        explain: 'South = 2.5 × 20 = 50 bikes and West = 1.5 × 20 = 30 bikes. Total = **80 bikes**.' },
      { type: 'mc', skill: ddPicDot, stimulus: dotCheck, contextInLesson: true,
        stem: 'What is the **median** of the data shown in the dot plot of quiz questions missed?',
        choices: ['4', '5', '6', '7'], answer: 2,
        hint: 'Count the total number of dots (9), then count from the left to find the 5th dot.',
        coach: ['4 is the 2nd and 3rd dot, not the middle of 9 dots.',
          '5 is the middle number printed on the axis, not the middle dot. Count 5 dots from the left.', null,
          '7 is the mode (tallest stack), not the median.'],
        explain: 'Ordered values: 3, 4, 4, 5, **6**, 6, 7, 7, 7. The 5th dot out of 9 is **6**.' },
      { type: 'mc', skill: ddCompare,
        stem: 'Warehouse A’s frequency table shows 42 on-time deliveries and 18 late deliveries. A report states that 24% of Warehouse B’s 150 deliveries were late. Which warehouse had the **higher proportion** of late deliveries?',
        choices: ['Warehouse B, because 36 late deliveries is twice as many as 18', 'Warehouse A, because 30% of its deliveries were late compared with 24% at Warehouse B', 'Both had the same proportion of late deliveries', 'There is not enough information because the totals differ'],
        answer: 1,
        hint: 'Find Warehouse A’s total deliveries (42 + 18), compute 18 ÷ total as a percent, and compare with 24%.',
        coach: ['Raw counts mislead when totals differ (150 vs. 60). Compare both as percents.', null,
          'Compute 18 ÷ 60 as a percent and compare with 24%.',
          'Converting each group to a percent lets you compare unequal totals fairly.'],
        explain: 'Warehouse A: 18 ÷ (42 + 18) = 18 ÷ 60 = **30%** late, which is higher than Warehouse B’s **24%**.' },
      { type: 'mc', skill: ddCompare,
        stem: 'Hub A’s box plot (40 deliveries) has Q3 = 42 and Max = 68 minutes, and a table shows 12 of Hub A’s 40 deliveries arrived late. Hub B’s circle graph shows 25% of its 80 deliveries arrived late. Which statement is supported by both displays?',
        choices: ['Hub A had a lower late rate (12% vs. 25%) and fewer than 25% of times above 42 minutes.', 'Hub A had a higher late rate (30% vs. 25%), and its long right whisker only shows wider spread in the top 25% of times.', 'Hub B had a higher late rate because 20 late deliveries is more than 12.', 'Hub A’s right whisker proves most of Hub A’s deliveries took over 42 minutes.'],
        answer: 1,
        reflect: 'Why did converting 12 of 40 into a percent change the comparison with 25%?',
        hint: 'Convert 12 out of 40 to a percent, and remember how much of a data set sits in any whisker.',
        coach: ['12 out of 40 is 12 ÷ 40 = 30%, not 12%.', null,
          '20 vs. 12 compares raw counts from unequal totals (80 vs. 40), not late rates.',
          'The right whisker holds only 25% of Hub A’s deliveries, not most of them.'],
        explain: 'Hub A’s late rate is 12 ÷ 40 = **30%** (higher than Hub B’s 25%), and the long right whisker only reflects wider spread among the top 25%.' }
    ],
    keyPoints: [
      'Box plot 5-number summary: Min, Q1 (25%), Median (50%), Q3 (75%), Max. IQR = Q3 − Q1.',
      'Each of the four box-plot sections holds ~25% of the values; longer sections show wider spread, not more items.',
      'Grouped intervals (like 10–19 and 20–29) never overlap; relative-frequency histograms show percents of the total.',
      'Always multiply pictograph counts (including half symbols) by the key, and count dots from the left for dot-plot median.',
      'Convert counts from different displays into percents or fractions before comparing groups of different sizes.'
    ],
    quiz: [
      { type: 'fill', skill: ddBox, followUp: true, stimulus: boxQuiz1,
        stem: 'Using the box plot of store wait times, what is the **interquartile range (IQR)**?', suffix: 'minutes', answer: [18],
        hint: 'Subtract Q1 (left edge of the box) from Q3 (right edge of the box).',
        explain: 'Q1 = 16 and Q3 = 34, so IQR = 34 − 16 = **18 minutes**.' },
      { type: 'mc', skill: ddBox, stimulus: boxQuiz2,
        stem: 'Using the box plots of daily packages packed by Shift 1 and Shift 2, which statement **must** be true?',
        choices: ['Shift 2 has a higher median than Shift 1.', 'Shift 1 has a smaller interquartile range (12) than Shift 2 (20).', 'Shift 2 packed more total packages than Shift 1.', 'Every worker on Shift 1 packed at least 28 packages.'],
        answer: 1,
        hint: 'Check the medians (vertical lines inside each box) and the box widths (Q3 − Q1).',
        coach: ['Shift 1’s median is 34, which is higher than Shift 2’s median of 30.', null,
          'Box plots show spread and quartiles, not how many total workers or packages were recorded.',
          'Shift 1’s minimum is 20, so at least one value is below 28.'],
        explain: 'Shift 1’s IQR is 40 − 28 = **12**, which is smaller than Shift 2’s IQR of 44 − 24 = **20**.' },
      { type: 'fill', skill: ddFreq, followUp: true,
        stimulus: `| Call length (min) | Frequency |
|---|---|
| 0–9 | 4 |
| 10–19 | 8 |
| 20–29 | 14 |
| 30–39 | 10 |
| 40–49 | 4 |`,
        stem: 'What **percent** of customer calls lasted **20 minutes or longer**?', suffix: '%', answer: ['70%', 70],
        hint: 'Add the frequencies for 20–29, 30–39, and 40–49, then divide by the total of all 40 calls.',
        explain: 'Calls ≥ 20 min: 14 + 10 + 4 = 28. Total calls: 4 + 8 + 14 + 10 + 4 = 40. 28 ÷ 40 = 0.70 = **70%**.' },
      { type: 'fill', skill: ddFreq, stimulus: relHistQuiz,
        stem: 'Using the relative-frequency histogram of 80 workers, how many commuters travel **30 minutes or more**?', suffix: 'commuters', answer: [40],
        hint: 'Add the percents for 30–44 and 45–59 minutes, then multiply by 80.',
        explain: '30% + 20% = 50% of 80 workers: 0.50 × 80 = **40 commuters**.' },
      { type: 'fill', skill: ddPicDot, followUp: true, stimulus: picQuiz,
        stem: 'Using the pictograph, how many **more** boxes were packed on Tuesday than on Wednesday?', suffix: 'boxes', answer: [100],
        hint: 'Multiply Tuesday (4 symbols) and Wednesday (1.5 symbols) by 40 boxes per symbol, then subtract.',
        explain: 'Tuesday: 4 × 40 = 160 boxes. Wednesday: 1.5 × 40 = 60 boxes. 160 − 60 = **100 boxes**.' },
      { type: 'fill', skill: ddPicDot, stimulus: dotQuiz,
        stem: 'What is the **median** wait time in the dot plot?', suffix: 'minutes', answer: [12],
        hint: 'Count all 11 dots, then count from the left to reach the 6th dot.',
        explain: 'Ordered values: 10, 11, 11, 11, 12, **12**, 13, 14, 15, 15, 16. The 6th dot is **12**.' },
      { type: 'mc', skill: ddCompare, followUp: true,
        stimulus: `**Library A Visitor Ages (Table)**
| Age group | Visitors |
|---|---|
| Under 18 | 28 |
| 18–64 | 36 |
| 65+ | 16 |
**Library B:** In a survey of visitors, \\frac{2}{5} were under 18.`,
        stem: 'Which library had the higher proportion of visitors under 18, and by how many percentage points?',
        choices: ['Library A, by 5 percentage points', 'Library B, by 5 percentage points', 'Library A, by 12 percentage points', 'Both libraries have the exact same proportion.'],
        answer: 1,
        hint: 'Convert Library A’s share (`28 ÷ 80`) and Library B’s fraction (`2/5`) into percents.',
        coach: ['Check 28 ÷ 80 = 35% vs. 2/5 = 40%. Which is larger?', null,
          '28 is a raw count out of 80 visitors, not 28%. Convert both to percents.',
          '35% and 40% are not equal.'],
        explain: 'Library A: 28 ÷ 80 = 35%. Library B: \\frac{2}{5} = 40%. **Library B** is higher by **5 percentage points**.' },
      { type: 'mc', skill: ddBox, stimulus: boxQuiz3,
        stem: 'Using the box plot of test scores in Class C, what is the median, and which score marks Q3 (the 75% mark)?',
        choices: ['Median 75; Q3 is 85', 'Median 70; Q3 is 85', 'Median 75; Q3 is 95', 'Median 85; Q3 is 95'],
        answer: 0,
        hint: 'The line inside the box marks the median, and the right edge of the box marks Q3.',
        coach: [null, 'Check the vertical line inside the box on the 40–100 grid: it sits halfway between 70 and 80.',
          '95 is the maximum (right whisker cap), while Q3 is the right edge of the box.',
          '85 is the right edge of the box (Q3), not the median line inside the box.'],
        explain: 'The center line sits at **75** (median), and the right edge of the box sits at **85** (Q3).' }
    ],
    recall: [
      { type: 'fill', skill: ddBox, stimulus: boxRec1,
        stem: 'Using the box plot of quiz scores, what is the **interquartile range (IQR)**?', answer: [22],
        hint: 'Read Q1 (left edge of the box) and Q3 (right edge), then subtract Q3 − Q1.',
        explain: 'Q1 = 64 and Q3 = 86, so IQR = 86 − 64 = **22**.' },
      { type: 'fill', skill: ddBox, stimulus: boxRec2,
        stem: 'Using the box plot of wait times, approximately what **percent** of values lie inside the box between 10 and 24 minutes?', suffix: '%', answer: ['50%', 50],
        hint: 'The box spans from Q1 (25% mark) to Q3 (75% mark).',
        explain: 'The box holds the middle two quarters: 75% − 25% = **50%**.' },
      { type: 'fill', skill: ddFreq,
        stimulus: `| Age group | Tally | Frequency |
|---|---|---|
| 10–19 | <s>||||</s> | | 6 |
| 20–29 | <s>||||</s> <s>||||</s> | 10 |
| 30–39 | <s>||||</s> <s>||||</s> |||| | 14 |
| 40–49 | <s>||||</s> <s>||||</s> | 10 |`,
        stem: 'What **percent** of club members are **under age 30**?', suffix: '%', answer: ['40%', 40],
        hint: 'Combine the 10–19 and 20–29 intervals, then divide by the total of 40 members.',
        explain: 'Under 30: 6 + 10 = 16 out of 40 members. 16 ÷ 40 = 0.40 = **40%**.' },
      { type: 'fill', skill: ddFreq, stimulus: relHistRec,
        stem: 'Using the relative-frequency histogram of 120 parcels, how many parcels weigh **less than 10 pounds**?', suffix: 'parcels', answer: [90],
        hint: 'Combine the percents for 0–4 lb and 5–9 lb, then multiply by 120.',
        explain: '30% + 45% = 75% of 120 parcels: 0.75 × 120 = **90 parcels**.' },
      { type: 'fill', skill: ddPicDot, stimulus: picRec,
        stem: 'Using the pictograph, how many trees were planted across **all three parks** in total?', suffix: 'trees', answer: [144],
        hint: 'Add all symbols (including half symbols), then multiply by 16 trees per symbol.',
        explain: 'Total symbols = 3 + 2.5 + 3.5 = 9. Total trees = 9 × 16 = **144 trees**.' },
      { type: 'fill', skill: ddPicDot, stimulus: dotRec,
        stem: 'What is the **median** number of hours worked Saturday in the dot plot?', suffix: 'hours', answer: [8],
        hint: 'Count the 9 dots total, then find the 5th dot from the left.',
        explain: 'Ordered values: 4, 5, 6, 7, **8**, 8, 9, 9, 10. The 5th dot is **8**.' },
      { type: 'mc', skill: ddCompare,
        stimulus: `**Route 1 Log (Table)**
| Status | Trips |
|---|---|
| On time | 21 |
| Delayed | 9 |
**Route 2 Report:** Out of 50 trips, 12 were delayed.`,
        stem: 'Which route had the **lower proportion** of delays?',
        choices: ['Route 1 (30%)', 'Route 2 (24%)', 'Route 1 (9%)', 'Both had the same delay rate'],
        answer: 1,
        hint: 'Divide delayed trips by total trips for each route and compare as percents.',
        coach: ['30% is higher than 24%, not lower.', null,
          '9 is the count of delayed trips on Route 1 out of 30 total trips (30%), not 9%.',
          'Route 1 is 9 ÷ 30 = 30%, while Route 2 is 12 ÷ 50 = 24%.'],
        explain: 'Route 1: 9 ÷ 30 = 30% delayed. Route 2: 12 ÷ 50 = **24%** delayed, which is lower.' },
      { type: 'fill', skill: ddCompare,
        stimulus: `**Class A Test Scores (Histogram Summary)**
| Score range | Students |
|---|---|
| 50–69 | 6 |
| 70–84 | 22 |
| 85–100 | 12 |
**Class B Report:** 35% of the 60 students scored 85 or higher.`,
        stem: 'By how many **percentage points** is Class B’s rate of scoring 85+ higher than Class A’s?', suffix: 'percentage points', answer: [5],
        hint: 'Find Class A’s total students (`6 + 22 + 12`) and convert Class A’s 85–100 count into a percent first.',
        explain: 'Class A: 12 ÷ 40 = 30%. Class B: 35%. Difference = 35 − 30 = **5 percentage points**.' }
    ]
  });

  const ctFind = 'Find mean, median, mode and range';
  const ctMiss = 'Find a missing value from the mean';
  const ctChoose = 'Choose the best measure';

  L({
    id: 'm-central-tendency',
    guided: true,
    objectives: ['Find the mean, median, mode and range', 'Find a missing value when you know the mean', 'Decide which measure best describes data'],
    examples: {
      [ctFind]: 'The four measures',
      [ctMiss]: 'Finding a missing value',
      [ctChoose]: 'Outliers'
    },
    body: `
      **Quick check** · Put these in order from least to greatest: 14, 9, 21, 12.

      :::solution Check the order
      **9, 12, 14, 21**. Ordering comes first whenever you need the middle value.
      :::

      A job listing says “average pay: $62,000.” The five people in the job earn $38,000, $40,000, $41,000, $43,000 and $148,000. Does $62,000 describe what most of them earn? Keep that question in mind.

      :::solution Check your hunch
      **No.** Four of the five workers earn around $40,000, while one $148,000 salary pulls the average far above them. By the end of this lesson, you’ll name the measure that shows what is actually typical here.
      :::

      ## The four measures

      A **measure of center** summarizes a list of numbers with one typical value, while a **measure of spread** tells how far apart the numbers are. Each measure answers a different question: the **mean** shares the total equally across every item, the **median** finds the middle position once values are in order, the **mode** spots the most frequent value, and the **range** measures the gap from lowest to highest.

      | Measure | What it is | How to find it |
      |---|---|---|
      | **Mean** | the average | Add all values, divide by how many there are |
      | **Median** | the middle | Put the values in order, find the middle one (or average the two middle ones) |
      | **Mode** | the most common | The value that appears most often (there can be more than one, or none) |
      | **Range** | the spread | Largest − smallest |

      The mean and median definitions are on the GED formula sheet.

      :::example Data: 8, 3, 10, 3, 6
      - **Mean:** I add all five and divide by 5: 30 ÷ 5 = **6**
      - **Median:** I put them in order first: 3, 3, **6**, 8, 10 → **6**
      - **Mode:** **3** (appears twice)
      - **Range:** 10 − 3 = **7**
      :::

      :::example Median of an even number of values: 2, 5, 9, 12
      There’s no single middle value, so I average the two middle ones: 5 and 9. Median = (5 + 9) ÷ 2 = **7**.
      :::

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      If you watch the video, listen for what the speaker does before finding the median.

      {{video}}

      ### Mean and median from a frequency table

      In a **frequency table**, each row gives a value and how many times it occurred (**frequency**). To find the **mean**, multiply each value by its frequency, add those products, and divide by the **total frequency** (never the number of rows!). To find the **median**, find the middle position (N + 1) ÷ 2 and count down the frequency column until you land on it.

      :::example Shirts bought per customer: 1 shirt (6 customers), 2 shirts (9 customers), 3 shirts (5 customers)
      - **Mean:** Total shirts = (1 × 6) + (2 × 9) + (3 × 5) = 6 + 18 + 15 = 39. Total customers = 6 + 9 + 5 = 20. Mean = 39 ÷ 20 = **1.95 shirts**. (Dividing 39 by 3 rows would wrongly give 13!)
      - **Median:** With 20 customers, average the 10th and 11th. Customers 1–6 bought 1 shirt; customers 7–15 bought 2 shirts — so both the 10th and 11th bought **2 shirts**.
      :::

      {{check:9}}

      {{check:10}}

      ### Weighted mean

      A **weighted mean** gives different items different **weights** — such as pounds purchased, credit hours, or grading percents — instead of averaging raw numbers equally. Multiply each value by its weight, add the products, and divide by the **sum of the weights** (if the weights are percents totaling 100% = 1, dividing by 1 leaves just the sum of value × decimal weight).

      :::example Blend 2 lb of $8/lb coffee with 3 lb of $12/lb coffee. What is the mean price per pound?
      Total cost = (2 × $8) + (3 × $12) = $16 + $36 = $52. Total weight = 2 + 3 = 5 lb. Weighted mean = 52 ÷ 5 = **$10.40 per pound** (closer to $12 because there are more pounds of it, not the simple average $10).
      :::

      {{check:11}}

      ## Finding a missing value

      Sometimes you know the **target mean** you want — such as the test average needed to pass — and need to find one **missing value** that hits it. Because mean = total ÷ count, multiplying back by the count reverses the division: **total = mean × number of values**. Once you know the total all the values must reach, subtracting what you already have leaves the missing value.

      :::example Sam’s first four test scores were 82, 90, 76 and 88. What score does he need on the fifth test to average 85?
      An average of 85 over 5 tests means the scores must add up to a set total.
      - Needed total: 85 × 5 = 425
      - Current total: 82 + 90 + 76 + 88 = 336
      - Needed score: 425 − 336 = **89**

      I check: (336 + 89) ÷ 5 = 85.
      :::

      {{check:6}}

      {{check:4}}

      {{check:7}}

      ## Outliers

      An **outlier** is a value far higher or lower than the rest of the data. Because the **mean** adds every number’s size into the total, one extreme value drags the mean toward it. The **median** looks only at the middle position in order, so an extreme number at the end barely shifts it — which is why the median is often used for home prices and incomes.

      ${outlierPlot}

      {{check:1}}

      {{check:8}}

      ## Is the average pay typical?

      Return to the job listing from the start of the lesson. Now that you know how outliers affect each measure, choose the one that best reflects what most workers earn.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: ctFind, stem: 'Find the median: 14, 9, 21, 9, 17, 12', answer: [13],
        hint: 'Put the values in order. With six values, average the two in the middle.',
        explain: 'In order: 9, 9, 12, 14, 17, 21. Middle two: 12 and 14. (12 + 14) ÷ 2 = **13**.' },
      { type: 'mc', skill: ctChoose, stem: 'Five houses on a street sold for $210k, $225k, $198k, $240k and $1.2 million. Which measure best describes a typical price?', choices: ['Mean', 'Median', 'Range', 'Mode'], answer: 1,
        hint: 'One price is far from the others. Which measure does it barely affect?',
        coach: ['The $1.2 million sale pulls the mean far above the other four. Is that typical?', null, 'The range describes spread, not a typical value.', 'No price repeats, so there is no mode.'],
        explain: 'The $1.2 million outlier pulls the mean way up. The **median** ($225k) is more typical.' },
      { type: 'fill', skill: ctFind, stem: 'Find the mean of 7, 9, 4 and 12. The sum is 32. Divide by the number of values: 32 ÷ [[0]]', answer: [4],
        hint: 'How many values are in the list?',
        explain: 'There are **4** values. 32 ÷ 4 = 8, so the mean is 8.' },
      { type: 'mc', skill: ctFind, stem: 'Dev says the median of 7, 2, 9, 4, 6 is 9 because 9 is in the middle of the list. What went wrong?',
        choices: ['He didn’t put the values in order first. In order, the median is 6.', 'Nothing. The median is 9.', 'He should have averaged all five values.'], answer: 0,
        hint: 'What must you do to the values before finding the middle?',
        coach: [null, 'Write the list from least to greatest. Is 9 still in the middle?', 'Averaging gives the mean, not the median.'],
        explain: 'In order: 2, 4, **6**, 7, 9. The median is **6**.' },
      { type: 'fill', skill: ctMiss, stem: 'Your first three test scores are 78, 85 and 92. What do you need on the fourth test to average 86?', answer: [89],
        hint: 'Find the total needed for four tests, then subtract what you have.',
        explain: 'Needed total: 86 × 4 = 344. Current: 78 + 85 + 92 = 255. You need **89**.' },
      { type: 'mc', skill: ctChoose, stem: 'Five workers earn $38,000, $40,000, $41,000, $43,000 and $148,000. A job listing says “average pay: $62,000.” Which measure gives a more typical picture?',
        choices: ['The mean, $62,000', 'The median, $41,000', 'The range, $110,000', 'There is no better measure.'], answer: 1, reflect: 'If you were applying for this job, what question would you ask about the pay?',
        hint: 'Four of the five earn about $40,000. Which measure stays near them?',
        coach: ['$62,000 is correct as a mean, but how many workers earn that much?', null, 'The range shows how spread out pay is, not what is typical.', 'One salary is far from the rest. Which measure resists it?'],
        explain: 'The mean is 310,000 ÷ 5 = $62,000, but four workers earn less than $44,000. The **median, $41,000**, is more typical.' },
      { type: 'fill', skill: ctMiss, stem: 'Your first 3 quiz scores add up to 230. To average 80 across 4 quizzes, first find the total needed for all 4 quizzes: 80 × 4 = [[0]]', answer: [320],
        hint: 'Multiply the target mean by the total number of quizzes.',
        explain: '80 × 4 = **320** total points needed (meaning a 90 on the fourth quiz).' },
      { type: 'mc', skill: ctMiss, stem: 'Maya wants an average of 90 across 5 labs. Her first 4 scores add up to 352. She multiplies 90 × 4 = 360 and says she needs an 8 on the fifth lab. What went wrong?',
        choices: ['Nothing. Multiplying by 4 gives the right total.', 'She should divide 352 by 5 instead of multiplying.', 'She multiplied by 4 instead of 5. Five labs need 90 × 5 = 450 points, so she needs 98.', 'She should add 90 to 352.'], answer: 2,
        hint: 'How many total labs are included in the 90 average?',
        coach: ['Check (352 + 8) ÷ 5 = 72. Does that give an average of 90?', 'Dividing 352 by 5 leaves out the fifth lab. Find the total needed for all 5 labs first.', null, 'Adding 90 to 352 gives 442, which is not the needed 5-lab total. Multiply 90 by 5.'],
        explain: 'The average covers all **5 labs**, so the needed total is 90 × 5 = 450. She needs 450 − 352 = **98**.' },
      { type: 'mc', skill: ctChoose, stem: 'A small store’s daily sales for a week were $410, $430, $420, $440, $400, $450 and $1,650 (a holiday sale). A report says the mean ($600) is the best typical daily sale because it uses every day’s number. What is the flaw in that claim?',
        choices: ['The mean was calculated wrong; it is actually $430.', 'The $1,650 outlier pulls the mean up to $600, which is higher than six of the seven days. The median ($430) is more typical.', 'The range should be used as the typical daily sale instead.', 'Using every number always makes the mean the best choice.'], answer: 1,
        hint: 'Compare $600 with the six regular days.',
        coach: ['The sum is $4,200 and $4,200 ÷ 7 = $600, so the arithmetic is right. Is $600 typical?', null, 'The range ($1,250) measures spread, not a typical daily sale.', 'Using every number is exactly why an extreme outlier distorts the mean.'],
        explain: 'The $1,650 holiday outlier pulls the mean up to $600 — higher than six of the seven days. The **median ($430)** better describes a typical day.' },
      { type: 'fill', skill: ctFind,
        stimulus: `| Pets per home | Number of homes |
|---|---|
| 0 | 4 |
| 1 | 7 |
| 2 | 6 |
| 3 | 3 |`,
        stem: 'Using the frequency table, what is the **mean** number of pets per home?', answer: [1.4],
        hint: 'Multiply each pet count by its number of homes, add those totals, and divide by all 20 homes.',
        explain: 'Total pets = (0 × 4) + (1 × 7) + (2 × 6) + (3 × 3) = 28. Total homes = 4 + 7 + 6 + 3 = 20. Mean = 28 ÷ 20 = **1.4**.' },
      { type: 'fill', skill: ctFind,
        stimulus: `| Quiz score | Students |
|---|---|
| 70 | 3 |
| 80 | 5 |
| 90 | 6 |
| 100 | 1 |`,
        stem: 'Using the frequency table, what is the **median** quiz score?', answer: [80],
        hint: 'Find the total number of students (15), then locate the 8th score from the lowest.',
        explain: 'Students 1–3 scored 70, and students 4–8 scored 80. The 8th (middle) score is **80**.' },
      { type: 'mc', skill: ctFind,
        stem: 'A trail mix uses 3 pounds of peanuts at $4 per pound and 1 pound of cashews at $12 per pound. Pat averages the prices: (4 + 12) ÷ 2 = $8 per pound. What went wrong?',
        choices: ['Nothing. The average price is $8 per pound.', 'Pat gave both nuts equal weight instead of weighting by pounds. Total cost $24 ÷ 4 lb = $6 per pound.', 'Pat should divide $24 by 2 kinds of nuts to get $12 per pound.', 'Pat should divide 4 pounds by 2 to get $2 per pound.'],
        answer: 1,
        hint: 'Find the total cost of all 4 pounds, then divide by 4 pounds.',
        coach: ['There are 3 pounds of the cheaper peanuts and only 1 pound of cashews, so the average must be closer to $4.', null,
          'Dividing by 2 kinds of nuts ignores that you bought 4 pounds in total.',
          'Each pound costs between $4 and $12, so the mix cannot cost $2 per pound.'],
        explain: 'Total cost = 3($4) + 1($12) = $24 across 4 pounds, so the weighted mean is 24 ÷ 4 = **$6 per pound**.' }
    ],
    keyPoints: ['Mean = sum ÷ count. Median = middle value in order. Mode = most frequent. Range = max − min.', 'Put values in order before finding the median.', 'For a missing value: needed total = mean × count.', 'Outliers affect the mean much more than the median.'],
    quiz: [
      { type: 'fill', skill: ctFind, followUp: true, stem: 'Find the mean: 12, 15, 18, 20, 25', answer: [18],
        hint: 'Add the values, then divide by how many there are.',
        explain: 'Sum = 90. 90 ÷ 5 = **18**.' },
      { type: 'fill', skill: ctFind, stem: 'Find the range: 34, 17, 52, 41, 28', answer: [35],
        hint: 'Largest minus smallest.',
        explain: '52 − 17 = **35**.' },
      { type: 'mc', skill: ctFind, stem: 'What is the mode of 4, 7, 2, 7, 9, 4, 7?', choices: ['4', '6', '7', '9'], answer: 2,
        hint: 'Which value appears most often?',
        coach: ['4 appears twice. Does another number appear more often?', '6 is not in the list (6 is close to the mean). Which value repeats the most?', null, '9 appears only once. Count how many times each value appears.'],
        explain: '7 appears three times: **7**.' },
      { type: 'mc', skill: ctMiss, followUp: true, stem: 'A worker earned $620, $580 and $710 in three weeks. How much must she earn in the fourth week to average $650 per week?', choices: ['$650', '$690', '$700', '$1,910'], answer: 1,
        hint: 'Find the total needed for four weeks first.',
        coach: ['Earning $650 gives a total of $2,560, which averages $640. Find 650 × 4 first.', null, 'Check the subtraction: what is 2,600 − 1,910?', '$1,910 is the sum of the first three weeks, not the fourth week’s pay.'],
        explain: 'Total needed: 650 × 4 = 2,600. So far: 1,910. Need: **$690**.' },
      { type: 'mc', skill: ctChoose, followUp: true, stem: 'The data set 5, 6, 6, 7, 8 has one more value added: 40. Which changes the **most**?', choices: ['The median', 'The mode', 'The mean', 'None of them change'], answer: 2,
        hint: 'Which measure uses the size of every value?',
        coach: ['The median moves only from 6 to 6.5 because it depends on position, not size.', 'The mode stays 6 because 6 still appears most often.', null, 'Adding a far-off value like 40 definitely pulls one of the measures up. Which one?'],
        explain: 'The outlier 40 pulls the **mean** from 6.4 up to 12. The median only moves from 6 to 6.5, and the mode stays 6.' },
      { type: 'fill', skill: ctMiss, stem: 'The mean of 6 numbers is 15. What is their sum?', answer: [90],
        hint: 'Sum = mean × count.',
        explain: 'Sum = mean × count = 15 × 6 = **90**.' },
      { type: 'fill', skill: ctFind,
        stimulus: `| Volunteer hours | Students |
|---|---|
| 2 | 5 |
| 4 | 8 |
| 6 | 5 |
| 8 | 2 |`,
        stem: 'Using the frequency table, what is the **mean** number of hours volunteered?', suffix: 'hours', answer: [4.4],
        hint: 'Multiply hours × students for each row, add, and divide by 20 students.',
        explain: 'Total hours = 2(5) + 4(8) + 6(5) + 8(2) = 88. Total students = 20. Mean = 88 ÷ 20 = **4.4 hours**.' },
      { type: 'fill', skill: ctFind,
        stem: 'In a training course, exams count for 70% of the final grade and labs count for 30%. If a student has an 80 exam average and a 90 lab average, what is the weighted final grade?',
        answer: [83], hint: 'Multiply each average by its decimal weight (0.70 and 0.30) and add.',
        explain: '0.70(80) + 0.30(90) = 56 + 27 = **83**.' }
    ],
    recall: [
      { type: 'fill', skill: ctFind, stem: 'Find the median: 31, 18, 25, 40, 22', answer: [25],
        hint: 'Order the values first.',
        explain: '18, 22, **25**, 31, 40. The median is **25**.' },
      { type: 'fill', skill: ctFind, stem: 'A driver’s daily miles were 42, 38, 51 and 45. What is the mean?', suffix: 'miles', answer: [44],
        hint: 'Add, then divide by 4.',
        explain: '176 ÷ 4 = **44 miles**.' },
      { type: 'fill', skill: ctMiss, stem: 'Four bowling scores average 150. Three of them are 140, 162 and 155. What is the fourth?', answer: [143],
        hint: 'Total needed = 150 × 4.',
        explain: '600 − (140 + 162 + 155) = 600 − 457 = **143**.' },
      { type: 'fill', skill: ctMiss, stem: 'The mean of 5 package weights is 12 pounds. What is the total weight?', suffix: 'pounds', answer: [60],
        hint: 'Mean × count.',
        explain: '12 × 5 = **60 pounds**.' },
      { type: 'mc', skill: ctChoose, stem: 'Monthly rents in a building are $900, $950, $925, $975 and $3,200. Which measure best describes a typical rent?', choices: ['Mean', 'Median', 'Range'], answer: 1,
        hint: 'Is there an outlier?',
        coach: ['The $3,200 rent pulls the mean up to $1,390 — higher than four of the five apartments.', null, 'The range ($2,300) measures spread, not a typical rent.'],
        explain: 'The $3,200 rent is an outlier, so the **median** ($950) is more typical.' },
      { type: 'mc', skill: ctChoose, stem: 'One very high value is added to a data set. What happens?', choices: ['The mean rises more than the median.', 'The median rises more than the mean.', 'Neither changes.'], answer: 0,
        hint: 'Which measure depends on the size of each value?',
        coach: [null, 'The median only shifts at most one position in the ordered list. Which measure adds the full size of the new value?', 'Adding a very high value increases the total, so at least one measure must rise.'],
        explain: 'The **mean rises more**. The median moves at most one position.' },
      { type: 'fill', skill: ctFind,
        stimulus: `| Packages delivered | Days |
|---|---|
| 1 | 2 |
| 2 | 4 |
| 3 | 5 |
| 4 | 2 |`,
        stem: 'Using the frequency table, what is the **median** number of packages delivered per day?', suffix: 'packages', answer: [3],
        hint: 'There are 13 days total; count from the lowest row to find the 7th day.',
        explain: 'Days 1–2 had 1 package, days 3–6 had 2, and days 7–11 had 3. The 7th day is **3 packages**.' },
      { type: 'fill', skill: ctFind,
        stem: 'A shop blends 4 pounds of tea costing $6 per pound with 6 pounds of tea costing $11 per pound. What is the weighted mean price per pound of the blend?',
        prefix: '$', answer: [9], hint: 'Divide total cost (4 × 6 + 6 × 11) by total weight (10 lb).',
        explain: 'Total cost = $24 + $66 = $90. Total weight = 10 lb. 90 ÷ 10 = **$9 per pound**.' }
    ]
  });

  const pbOne = 'Find the probability of one event';
  const pbTwo = 'Find the probability of two events';
  const pbPredict = 'Predict with probability';

  L({
    id: 'm-probability',
    guided: true,
    objectives: ['Find the probability of a single event', 'Find the probability of two independent events', 'Use probability to make predictions'],
    examples: {
      [pbOne]: 'Probability of one event',
      [pbTwo]: 'Two events',
      [pbPredict]: 'Predictions'
    },
    body: `
      **Quick check** · Write 5 out of 20 as a fraction in simplest form.

      :::solution Check the fraction
      \\frac{5}{20}: divide the top and bottom by 5 to get **\\frac{1}{4}**.
      :::

      A shipping company finds that 2% of packages arrive damaged. You are sending 500 packages this week. Should you plan for about 1, 10 or 100 replacements? Make a guess.

      :::solution Check your guess
      2% means 2 out of every 100 packages. Because you are shipping several hundred packages, you can use that rate to scale up from 100 to 500. You’ll calculate the exact expected count at the end of the lesson.
      :::

      **Probability** is how likely something is to happen. It is a number from **0** (impossible) to **1** (certain). It can be written as a fraction, a decimal or a percent.

      ## Probability of one event

      An **outcome** is one possible result of an action, and an **event** is the outcome (or group of outcomes) you are looking for. When every outcome is equally likely, the **probability of one event** measures what fraction of all possible outcomes match what you want — which is why you divide the favorable count by the total count.

      :::key
      **P(event) = \\frac{\\text{number of favorable outcomes}}{\\text{total number of possible outcomes}}**
      :::

      :::example A bag has 3 red, 5 blue and 2 green marbles. What is the probability of picking a blue marble?
      “Favorable” means the outcomes I want: 5 blue. The total counts every marble: 3 + 5 + 2 = 10. P(blue) = \\frac{5}{10} = **\\frac{1}{2}** = 0.5 = 50%
      :::

      ${marbleBag}

      Because an event either happens or does not happen, those two probabilities always add up to 1 (100%). That is why **P(not blue)** = 1 − P(blue) = 1 − \\frac{1}{2} = \\frac{1}{2}.

      {{check:2}}

      {{check:0}}

      {{check:7}}

      {{check:3}}

      If you watch the video, listen for how the speaker counts the total outcomes.

      {{video}}

      ## Two events

      Many situations involve **two events** happening together, such as flipping a coin and rolling a number cube. Events are **independent** when the first result does not change the chances of the second. You multiply their probabilities because you are taking a fraction of a fraction: half the outcomes are heads, and one-sixth of those also show a 6.

      :::example Flip a coin and roll a number cube (1–6). What is P(heads and a 6)?
      The coin doesn’t change the cube, so I multiply: \\frac{1}{2} × \\frac{1}{6} = **\\frac{1}{12}**. The tree shows 12 equally likely outcomes, and only one is heads and 6.
      :::

      ${coinDie}

      {{check:8}}

      {{check:4}}

      When the first pick is **not put back** (without replacement), fewer items remain for the second pick, so the second probability changes. Events like these are **dependent**.

      :::example From the bag above, pick two marbles without replacing the first. P(both green)?
      First: \\frac{2}{10}. Now 1 green is left out of 9 marbles: \\frac{1}{9}. Multiply: \\frac{2}{10} × \\frac{1}{9} = \\frac{2}{90} = **\\frac{1}{45}**
      :::

      ### Where did this go off track?

      {{check:5}}

      ## Predictions

      A **prediction** (or **expected number**) uses a probability to estimate how many times an event will happen across many trials, such as how many deliveries will arrive late or how many items will need replacement. Because probability gives the share of trials that succeed on average, multiplying that probability by the total number of trials gives the expected count: **expected number = probability × number of trials**.

      :::example A courier finds that 5% of deliveries arrive late. Out of 300 deliveries, about how many are expected to be late?
      I write 5% as a decimal (0.05) and multiply by the number of trials: 0.05 × 300 = **15 late deliveries**. The real count may be a little higher or lower.
      :::

      {{check:1}}

      {{check:9}}

      ### Experimental vs. theoretical probability

      **Theoretical probability** is what *should* happen based on equally likely outcomes (favorable ÷ total, such as 50% heads on a fair coin). **Experimental probability** is what *actually happened* in real trials (times event occurred ÷ total trials). Small experiments often drift away from the theoretical rate by chance — if a coin lands heads 13 times in 20 flips (65%), that alone doesn’t prove the coin is unfair — whereas over hundreds of trials, experimental probability tends to settle closer to the theoretical probability.

      {{check:10}}

      {{check:11}}

      ## How many replacements?

      Return to the shipping question from the start of the lesson. Use the damage rate and the number of packages to estimate how many replacements to plan for.

      {{check:6}}
    `,
    checks: [
      { type: 'mc', skill: pbOne, stem: 'A number cube is numbered 1 to 6. What is the probability of rolling a number greater than 4?', choices: ['\\frac{1}{6}', '\\frac{1}{3}', '\\frac{1}{2}', '\\frac{2}{3}'], answer: 1,
        hint: 'List the numbers greater than 4. How many are there?',
        coach: ['Is 6 the only number greater than 4?', null, 'Did you include 4? “Greater than 4” leaves it out.', 'That counts four numbers, 1 through 4. Which numbers are greater than 4?'],
        explain: 'Greater than 4: 5 and 6 → 2 outcomes out of 6 = **\\frac{1}{3}**.' },
      { type: 'fill', skill: pbPredict, stem: 'A basketball player makes 80% of her free throws. About how many will she make out of 45 tries?', answer: [36],
        hint: 'Multiply the probability by the number of tries.',
        explain: '0.80 × 45 = **36**.' },
      { type: 'fill', skill: pbOne, stem: 'A drawer has 4 black socks and 6 blue socks. You grab one without looking. P(black) = 4 ÷ [[0]]', answer: [10],
        hint: 'The bottom of the fraction counts every sock.',
        explain: 'There are 4 + 6 = **10** socks, so P(black) = \\frac{4}{10} = \\frac{2}{5}.' },
      { type: 'fill', skill: pbOne, stem: 'A spinner lands on red with probability \\frac{3}{8}. What is the probability it does **not** land on red? (Type a fraction like 1/2.)', answer: ['5/8', 0.625],
        hint: 'P(not A) = 1 − P(A).',
        explain: '1 − \\frac{3}{8} = **\\frac{5}{8}**.' },
      { type: 'mc', skill: pbTwo, stem: 'You roll two number cubes. What is the probability both show 6?', choices: ['\\frac{1}{36}', '\\frac{1}{12}', '\\frac{1}{6}', '\\frac{1}{3}'], answer: 0,
        hint: 'The cubes are independent. Multiply.',
        coach: [null, 'Did you add the denominators? Independent events multiply.', 'That is the chance for one cube. What about both?', 'Did you add \\frac{1}{6} + \\frac{1}{6}? “Both” means multiply.'],
        explain: '\\frac{1}{6} × \\frac{1}{6} = **\\frac{1}{36}**.' },
      { type: 'mc', skill: pbTwo, stem: 'A bag has 3 red and 2 blue chips. Tia draws two without putting the first back. She says P(both red) = \\frac{3}{5} × \\frac{3}{5} = \\frac{9}{25}. What went wrong?',
        choices: ['After one red is drawn, 2 red are left out of 4. P = \\frac{3}{5} × \\frac{2}{4} = \\frac{3}{10}.', 'Nothing. \\frac{9}{25} is right.', 'She should add: \\frac{3}{5} + \\frac{3}{5}.'], answer: 0,
        hint: 'What is in the bag after the first red chip is taken out?',
        coach: [null, 'That would be true if she put the first chip back. Did she?', 'Adding gives more than 1. Can a probability be more than 1?'],
        explain: 'Without replacement the second draw changes: \\frac{3}{5} × \\frac{2}{4} = \\frac{6}{20} = **\\frac{3}{10}**.' },
      { type: 'mc', skill: pbPredict, stem: 'About 2% of packages arrive damaged. You ship 500 packages. About how many replacements should you plan for?', choices: ['About 1', 'About 10', 'About 100', 'About 2'], answer: 1, reflect: 'Why might the real number be a little different?',
        hint: 'Expected number = probability × number of packages.',
        coach: ['2% of 500 is more than 1. What is 0.02 × 500?', null, 'That would be 20%. What decimal is 2%?', 'That is the percent, not the count. Multiply by 500.'],
        explain: '0.02 × 500 = **10 packages**. The actual number may vary a little week to week.' },
      { type: 'mc', skill: pbOne, stem: 'A cup holds 5 blue pens and 7 black pens. Luis says the probability of picking a blue pen at random is \\frac{5}{7}. What went wrong?',
        choices: ['Nothing. There are 5 blue pens and 7 black pens, so \\frac{5}{7} is right.', 'He should flip the fraction to \\frac{7}{5}.', 'He put the other color on the bottom instead of the total. With 12 pens in all, P(blue) = \\frac{5}{12}.', 'He should subtract 7 − 5 = 2.'], answer: 2,
        hint: 'What belongs in the denominator of a probability fraction?',
        coach: ['7 is only the number of black pens, not all pens in the cup. How many pens are there in total?', '\\frac{7}{5} is greater than 1, and a probability can never be greater than 1. Put the total count on the bottom.', null, 'Subtracting gives the difference between the two colors, not a probability. Divide favorable by total.'],
        explain: 'Probability uses the **total** outcomes on the bottom: 5 + 7 = 12 pens, so P(blue) = **\\frac{5}{12}**.' },
      { type: 'fill', skill: pbTwo, stem: 'Spinner A has 3 equal sections and Spinner B has 5 equal sections. One section on each is gold. Complete the setup for P(both gold): \\frac{1}{3} × \\frac{1}{5} = 1 ÷ [[0]]', answer: [15],
        hint: 'Multiply the two denominators.',
        explain: '3 × 5 = **15**, so P(both gold) = \\frac{1}{15}.' },
      { type: 'mc', skill: pbPredict, stem: 'A quality check finds that 3% of bottles have loose caps. To predict how many of 400 bottles will have loose caps, Kai multiplies 3 × 400 = 1,200. What went wrong?',
        choices: ['Nothing. 1,200 loose caps is the expected count.', 'Kai should divide 400 by 3 instead of multiplying.', 'Kai should add 3 + 400 = 403.', 'Kai forgot to write 3% as a decimal (0.03). Expected count: 0.03 × 400 = 12.'], answer: 3,
        hint: 'Can 400 bottles have 1,200 loose caps? How do you write 3% as a decimal?',
        coach: ['You cannot have 1,200 loose caps out of only 400 bottles! Write 3% as a decimal first.', 'Dividing by 3 finds one-third of the bottles, not 3%. Convert 3% to a decimal and multiply.', 'Adding 3% to 400 does not find 3% of 400. Convert 3% to a decimal and multiply.', null],
        explain: '3% = 0.03, not 3. Expected count: 0.03 × 400 = **12 bottles**.' },
      { type: 'mc', skill: pbPredict,
        stem: 'A fair spinner has 4 equal sections labeled 1, 2, 3, and 4. In 40 spins, it lands on 3 a total of 14 times. Which statement correctly compares the experimental and theoretical probabilities of landing on 3?',
        choices: ['Experimental is 25% and theoretical is 35%.', 'Experimental is 35% (14/40) and theoretical is 25% (1/4), so 3 occurred more often than expected.', 'Both probabilities must equal 25%.', 'Experimental probability is 14% and theoretical is 40%.'],
        answer: 1,
        hint: 'Compute experimental (`14 ÷ 40`) and theoretical (`1 ÷ 4`) as percents.',
        coach: ['You swapped the two labels: 14 out of 40 is the experimental result, and 1 out of 4 is the theoretical odds.', null,
          'Theoretical probability is 25%, while actual trial results can vary above or below 25%.',
          '14 is the count of outcomes, not the percent out of 40 spins.'],
        explain: 'Theoretical = 1/4 = **25%**; experimental = 14/40 = **35%**. The spinner landed on 3 more often than expected.' },
      { type: 'mc', skill: pbPredict,
        stem: 'A coin lands heads 7 times in 10 flips. Sam says the coin is definitely unfair because theoretical probability is 50%, not 70%. What is the best response?',
        choices: ['Sam is right; any experiment that does not match 50% proves the coin is weighted.', 'The theoretical probability has changed to 70% for future flips.', 'In only 10 trials, experimental results often vary from 50%; many more flips are needed before judging fairness.', 'Since 70% occurred, the next 3 flips must be tails to force 50%.'],
        answer: 2,
        hint: 'How reliable is a sample of only 10 flips?',
        coach: ['Small samples fluctuate naturally around 50% even when a coin is completely fair.',
          'Theoretical probability depends on the coin itself, not one 10-flip sample.', null,
          'Independent coin flips do not “balance out” short-term streaks on the very next flips.'],
        explain: 'Small trial counts vary around the theoretical 50%. You need **many more trials** to test whether a coin is unfair.' }
    ],
    keyPoints: ['P = favorable ÷ total; between 0 and 1.', 'P(not A) = 1 − P(A).', 'Independent events: multiply.', 'Without replacement, the total goes down for the second pick.', 'Expected number = probability × number of trials.'],
    quiz: [
      { type: 'mc', skill: pbOne, followUp: true, stem: 'A spinner has 8 equal sections: 3 red, 4 yellow and 1 blue. What is P(yellow)?', choices: ['\\frac{1}{8}', '\\frac{3}{8}', '\\frac{1}{2}', '\\frac{4}{5}'], answer: 2,
        hint: 'Favorable sections over total sections.',
        coach: ['That is P(blue). How many sections are yellow out of 8?', 'That is P(red). Count the yellow sections out of 8.', null, 'The denominator is the total number of sections (8), not 5. Simplify \\frac{4}{8}.'],
        explain: '4 out of 8 = **\\frac{1}{2}**.' },
      { type: 'fill', skill: pbOne, stem: 'The probability of rain tomorrow is 0.35. What is the probability it will **not** rain? (Write a decimal.)', answer: [0.65],
        hint: 'Subtract from 1.',
        explain: '1 − 0.35 = **0.65**.' },
      { type: 'mc', skill: pbTwo, followUp: true, stem: 'You flip a coin 3 times. What is the probability of getting heads all 3 times?', choices: ['\\frac{1}{2}', '\\frac{1}{3}', '\\frac{1}{6}', '\\frac{1}{8}'], answer: 3,
        hint: 'Multiply the probability for each flip.',
        coach: ['\\frac{1}{2} is the chance for a single flip. Multiply \\frac{1}{2} for each of the 3 flips.', 'Each flip has 2 outcomes, not 3. Multiply \\frac{1}{2} × \\frac{1}{2} × \\frac{1}{2}.', 'Did you multiply 2 × 3? Each flip multiplies the denominator by 2: 2 × 2 × 2.', null],
        explain: '\\frac{1}{2} × \\frac{1}{2} × \\frac{1}{2} = **\\frac{1}{8}**.' },
      { type: 'mc', skill: pbTwo, stem: 'A box has 4 chocolate and 6 vanilla cookies. Two are taken without replacement. What is the probability both are chocolate?', choices: ['\\frac{4}{25}', '\\frac{2}{15}', '\\frac{1}{5}', '\\frac{2}{5}'], answer: 1,
        hint: 'After one chocolate is taken, how many of each are left?',
        coach: ['\\frac{4}{25} comes from \\frac{4}{10} × \\frac{4}{10}, which puts the first cookie back. Here the first cookie is not replaced.', null, 'Check the second fraction: 3 chocolate cookies remain out of 9 total. Multiply \\frac{4}{10} × \\frac{3}{9}.', '\\frac{2}{5} is only the chance that the first cookie is chocolate. Multiply by the chance for the second.'],
        explain: '\\frac{4}{10} × \\frac{3}{9} = \\frac{12}{90} = **\\frac{2}{15}**.' },
      { type: 'mc', skill: pbPredict, followUp: true, stem: 'A factory finds 6 broken items in a sample of 400. About how many broken items should it expect in 10,000 items?', choices: ['60', '150', '240', '600'], answer: 1,
        hint: 'Find the rate in the sample, then multiply by 10,000.',
        coach: ['10,000 is 25 times as large as 400, not 10 times. What is 6 × 25?', null, 'Check \\frac{6}{400} × 10,000: divide 10,000 by 400 first to get 25, then multiply by 6.', '600 would be 6% of 10,000, but 6 out of 400 is 1.5%. Multiply 0.015 × 10,000.'],
        explain: 'Rate: \\frac{6}{400} = 0.015. 0.015 × 10,000 = **150**.' },
      { type: 'mc', skill: pbOne, stem: 'Which event has a probability of 0?', choices: ['Rolling an even number on a number cube', 'Rolling a 7 on a number cube numbered 1–6', 'Flipping heads', 'Picking a red card from a deck'], answer: 1,
        hint: 'Which event cannot happen?',
        coach: ['2, 4 and 6 are even, so that has probability \\frac{1}{2}. Look for an impossible event.', null, 'Heads happens half the time (P = \\frac{1}{2}). Probability 0 means impossible.', 'Half the cards in a standard deck are red (P = \\frac{1}{2}). Look for an impossible event.'],
        explain: 'A 1–6 cube cannot show 7: it is **impossible**, so P = 0.' },
      { type: 'fill', skill: pbPredict,
        stem: 'A bag holds 2 red, 3 blue, and 5 green marbles. In 50 random draws (putting each marble back), blue is drawn 18 times. By how many **percentage points** does the experimental probability of blue differ from its theoretical probability?',
        suffix: 'percentage points', answer: [6],
        hint: 'Find both probabilities as percents: theoretical (`3 ÷ 10`) and experimental (`18 ÷ 50`), then subtract.',
        explain: 'Theoretical = 3/10 = 30%. Experimental = 18/50 = 36%. Difference = 36 − 30 = **6 percentage points**.' },
      { type: 'mc', skill: pbPredict,
        stem: 'A number cube (1–6) is rolled 60 times and lands on an even number 24 times. Compare the experimental probability of rolling an even number with the theoretical probability.',
        choices: ['Experimental (40%) is lower than theoretical (50%).', 'Experimental (50%) equals theoretical (50%).', 'Experimental (40%) is higher than theoretical (24%).', 'Experimental (24%) is lower than theoretical (50%).'],
        answer: 0,
        hint: 'Divide 24 by 60 to find the experimental probability, and find the theoretical chance of rolling 2, 4, or 6.',
        coach: [null, '24 out of 60 is 0.40 = 40%, which does not equal 50%.',
          'Theoretical probability of an even roll is 3/6 = 50%, not 24%.',
          '24 is the count of rolls, not 24%. Divide 24 by 60.'],
        explain: 'Experimental = 24 ÷ 60 = **40%**, which is lower than the theoretical **50%**.' }
    ],
    recall: [
      { type: 'fill', skill: pbOne, stem: 'A raffle sold 250 tickets. You bought 5. What is your probability of winning? (Type a fraction like 1/2.)', answer: ['1/50', 0.02],
        hint: 'Your tickets over all tickets, then simplify.',
        explain: '\\frac{5}{250} = **\\frac{1}{50}**.' },
      { type: 'fill', skill: pbOne, stem: 'A jar has 7 red, 5 green and 8 yellow candies. What is P(not yellow)? (Type a fraction like 1/2.)', answer: ['3/5', 0.6],
        hint: 'Count the candies that are not yellow.',
        explain: '12 of 20 are not yellow: \\frac{12}{20} = **\\frac{3}{5}**.' },
      { type: 'mc', skill: pbTwo, stem: 'You flip a coin and spin a spinner with 4 equal colors. What is P(tails and green)?', choices: ['\\frac{1}{8}', '\\frac{1}{6}', '\\frac{3}{4}', '\\frac{1}{2}'], answer: 0,
        hint: 'Multiply the two probabilities.',
        coach: [null, 'Did you add the denominators 2 + 4? For independent events, multiply \\frac{1}{2} × \\frac{1}{4}.', 'That adds \\frac{1}{2} + \\frac{1}{4}. Both happening together means multiply.', '\\frac{1}{2} is only the chance of tails. Multiply by the \\frac{1}{4} chance of green.'],
        explain: '\\frac{1}{2} × \\frac{1}{4} = **\\frac{1}{8}**.' },
      { type: 'mc', skill: pbTwo, stem: 'A drawer has 5 white and 3 black socks. You take two without looking or replacing. What is P(both black)?', choices: ['\\frac{3}{28}', '\\frac{9}{64}', '\\frac{3}{8}', '\\frac{1}{4}'], answer: 0,
        hint: 'After one black sock is taken, 2 black are left out of 7.',
        coach: [null, '\\frac{9}{64} assumes the first sock was put back (\\frac{3}{8} × \\frac{3}{8}). Without replacement, only 2 black remain out of 7.', '\\frac{3}{8} is only the chance for the first sock. Multiply by the chance for the second sock.', 'Check \\frac{3}{8} × \\frac{2}{7} = \\frac{6}{56}, then simplify by dividing top and bottom by 2.'],
        explain: '\\frac{3}{8} × \\frac{2}{7} = \\frac{6}{56} = **\\frac{3}{28}**.' },
      { type: 'fill', skill: pbPredict, stem: 'A store finds that 12% of shoppers use a coupon. About how many of 350 shoppers will use one?', suffix: 'shoppers', answer: [42],
        hint: 'Probability × number of shoppers.',
        explain: '0.12 × 350 = **42 shoppers**.' },
      { type: 'fill', skill: pbPredict, stem: 'You roll a number cube 120 times. About how many times do you expect a 3?', answer: [20],
        hint: 'P(3) = \\frac{1}{6}.',
        explain: '\\frac{1}{6} × 120 = **20 times**.' },
      { type: 'fill', skill: pbPredict,
        stem: 'A fair 8-section spinner (numbered 1–8) is spun 50 times and lands on 5 a total of 9 times. What is the **experimental** probability of landing on 5 as a percent?',
        suffix: '%', answer: ['18%', 18], hint: 'Divide the observed count (9) by the total trials (50) and convert to a percent.',
        explain: '9 ÷ 50 = 0.18 = **18%** (slightly above the theoretical 12.5%).' },
      { type: 'mc', skill: pbPredict,
        stem: 'A standard 6-sided number cube is rolled 100 times and lands on 4 nineteen times. Compared with the theoretical probability of rolling a 4 (about 16.7%), the experimental probability is:',
        choices: ['19%, which is lower than 16.7%', '16.7%, because theoretical probability overrides trials', '4%, because 4 was the outcome rolled', '19%, which is slightly higher than the theoretical 16.7%'],
        answer: 3,
        hint: 'Find 19 ÷ 100 as a percent and compare it with 16.7%.',
        coach: ['Compare 19% with 16.7%: is 19% greater or less?',
          'Experimental probability comes from the observed trials (19 out of 100), not theoretical odds.',
          'Use the number of times 4 occurred (19 out of 100), not the face value 4.', null],
        explain: '19 ÷ 100 = **19%**, which is slightly higher than the theoretical **16.7%**.' }
    ]
  });

  const coPrin = 'Use the counting principle';
  const coPerm = 'Count permutations';
  const coComb = 'Count combinations';

  L({
    id: 'm-counting',
    guided: true,
    objectives: ['Use the counting principle', 'Tell combinations from permutations', 'Count arrangements and selections'],
    examples: {
      [coPrin]: 'The counting principle',
      [coPerm]: 'Permutations: order matters',
      [coComb]: 'Combinations: order does not matter'
    },
    body: `
      **Quick check** · You have 3 shirts and 2 pairs of pants. How many different outfits can you make?

      :::solution Check your count
      Each shirt goes with either pair of pants: 3 × 2 = **6 outfits**. Listing them works too, but multiplying is faster.
      :::

      A manager must pick 3 of 6 workers for a weekend shift. A coworker says there are 120 possible groups. Does that sound right? Keep it in mind.

      :::solution Check your hunch
      **120 is too high.** That number counts the same three workers over and over in different orders. By the end of this lesson, you’ll see why and find the exact number of groups.
      :::

      ## The counting principle

      The **counting principle** is a fast way to count all possible outcomes when you make a series of independent choices, such as building a meal or a license plate. Because every choice at the first step can pair with every choice at the next step, the branches multiply rather than add — so if one choice has **m** options and a second has **n** options, together there are **m × n** ways.

      :::example A diner offers 4 sandwiches, 3 sides and 5 drinks. How many different meals (one of each) are possible?
      Each sandwich can go with each side, and each of those pairs can go with each drink. 4 × 3 × 5 = **60 meals**. The tree below shows a smaller menu so you can see every path.
      :::

      ${mealTree}

      {{check:2}}

      {{check:0}}

      {{check:6}}

      If you watch the video, listen for the question the speaker asks to decide whether order matters.

      {{video}}

      ## Permutations: order matters

      A **permutation** is an arrangement where **order matters** — switching two items creates a different result, like race rankings, distinct job titles or a code. When an item cannot be reused, each spot you fill leaves one fewer choice for the next spot, so you multiply a stepping-down count.

      :::example 6 runners race. How many ways can 1st, 2nd and 3rd place be awarded?
      Any of 6 runners can win. Once someone has 1st, 5 are left for 2nd, then 4 for 3rd. 6 × 5 × 4 = **120**
      :::

      ${podium}

      {{check:7}}

      {{check:3}}

      {{check:8}}

      ## Combinations: order does not matter

      A **combination** is a selection where **order does not matter** — choosing the same people or toppings in a different order gives the exact same group. Because multiplying choices counts every ordering of the same group separately, you divide by the number of ways to arrange that group so each group is counted once.

      :::example Choose 3 people from 7 for a committee.
      Count as if order matters: 7 × 6 × 5 = 210. But Ana-Ben-Cal is the same committee as Cal-Ben-Ana. Each group of 3 got counted 3 × 2 × 1 = 6 times. So 210 ÷ 6 = **35 committees**.
      :::

      > [!key] Ask yourself
      > If I switch the order, is it a different result? **Yes** → permutation. **No** → combination.

      {{check:1}}

      ### Where did this go off track?

      {{check:4}}

      ## How many weekend crews?

      Return to the manager’s weekend shift from the start of the lesson. Now use what you learned about combinations to check the coworker’s claim of 120 groups.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: coPrin, stem: 'A license plate has 2 letters (A–Z) followed by 2 digits (0–9). How many plates are possible?', answer: [67600],
        hint: 'Multiply the number of choices for each of the 4 spots.',
        explain: '26 × 26 × 10 × 10 = **67,600**.' },
      { type: 'mc', skill: coComb, stem: 'Which situation is a **combination**?', choices: ['Choosing a president, VP and treasurer', 'Arranging 5 books on a shelf', 'Picking 4 toppings for a pizza', 'Setting a 4-digit PIN'], answer: 2,
        hint: 'In which situation does switching the order give the same result?',
        coach: ['Swapping the president and VP changes who has which job. Does order matter?', 'Swapping two books changes the shelf. Does order matter?', null, 'A PIN of 1234 is different from 4321. Does order matter?'],
        explain: 'Pizza toppings: the order you pick them doesn\'t matter → **combination**.' },
      { type: 'fill', skill: coPrin, stem: 'A car comes in 5 colors, 2 engines and 3 trim levels. How many different versions are possible?', suffix: 'versions', answer: [30],
        hint: 'Multiply the choices at each step.',
        explain: '5 × 2 × 3 = **30 versions**.' },
      { type: 'fill', skill: coPerm, stem: 'Seven finalists compete. How many ways can gold and silver medals be awarded?', answer: [42],
        hint: 'How many can win gold? Then how many are left for silver?',
        explain: '7 × 6 = **42**. Order matters because gold and silver are different.' },
      { type: 'mc', skill: coComb, stem: 'Jo can invite 2 of her 4 friends to a show. She says there are 4 × 3 = 12 possible pairs. What went wrong?',
        choices: ['Each pair was counted twice. There are 12 ÷ 2 = 6 pairs.', 'Nothing. There are 12 pairs.', 'She should add: 4 + 3 = 7 pairs.'], answer: 0,
        hint: 'Is inviting Ana and Ben different from inviting Ben and Ana?',
        coach: [null, 'List the pairs from friends A, B, C, D. Do you get 12 different pairs?', 'Adding doesn’t count pairs. Try listing them.'],
        explain: 'Order doesn’t matter, so each pair appears twice in 4 × 3. 12 ÷ 2 = **6 pairs**: AB, AC, AD, BC, BD, CD.' },
      { type: 'mc', skill: coComb, stem: 'A manager must pick 3 of 6 workers for a weekend shift, with no special roles. How many different groups are possible?', choices: ['120', '20', '18', '6'], answer: 1, reflect: 'What would have to change about the shift for 120 to be the right answer?',
        hint: 'Does the order you pick the workers matter?',
        coach: ['That counts each group 6 times, once for each order. Does order matter here?', null, 'That is 6 × 3. How many choices are there for each pick?', 'That is the number of ways to order 3 people. How many groups are there?'],
        explain: '6 × 5 × 4 = 120 ordered picks. Each group of 3 appears 3 × 2 × 1 = 6 times. 120 ÷ 6 = **20 groups**. 120 would be right if the 3 had different roles.' },
      { type: 'mc', skill: coPrin, stem: 'A bakery sells 4 cake flavors and 3 frostings. Sam adds 4 + 3 = 7 to count the possible flavor-and-frosting pairs. What went wrong?',
        choices: ['Nothing. There are 7 possible cakes.', 'Each of the 4 flavors can pair with all 3 frostings, so you multiply: 4 × 3 = 12.', 'Sam should divide 4 by 3.', 'Sam should multiply 4 × 3 × 2 = 24.'], answer: 1,
        hint: 'If you pick chocolate cake, how many frostings can go with it? Now repeat for the other flavors.',
        coach: ['Adding counts flavors plus frostings, not pairs. Picture 4 flavors each branching into 3 frostings.', null, 'Dividing does not count pairs. Multiply the choices at each step.', 'There are only two choices to make (flavor and frosting), not three. Multiply 4 × 3.'],
        explain: 'By the counting principle, multiply the choices at each step: 4 × 3 = **12 pairs**.' },
      { type: 'fill', skill: coPerm, stem: 'Ten singers audition for a lead role and a backup role. Fill in the remaining choices for the backup role: 10 × [[0]] = 90', answer: [9],
        hint: 'Once one singer takes the lead role, how many are left?',
        explain: 'After the lead role is filled, **9** singers remain for the backup role: 10 × 9 = 90.' },
      { type: 'mc', skill: coPerm, stem: 'Six volunteers are being assigned to two different jobs: greeter and cashier. Eli writes 6 × 6 = 36 ways. What went wrong?',
        choices: ['Nothing. There are 6 choices for each job, so 36 is right.', 'Eli should divide by 2 because order does not matter.', 'Once one person is greeter, only 5 are left for cashier: 6 × 5 = 30 ways.', 'Eli should add 6 + 5 = 11 ways.'], answer: 2,
        hint: 'Can the same volunteer hold both jobs at once?',
        coach: ['Using 6 × 6 allows the same person to be both greeter and cashier. How many are left after the first job is filled?', 'Greeter and cashier are different jobs, so order does matter. Check how many choices remain for the second job.', null, 'Multiplying counts pairings, not adding. Check how many choices remain for the second job.'],
        explain: 'One person cannot take both jobs, so the second job has 5 choices left: 6 × 5 = **30 ways**.' }
    ],
    keyPoints: ['Counting principle: multiply the number of choices at each step.', 'Permutation: order matters.', 'Combination: order doesn\'t matter; divide out the repeats.', 'Ask whether switching the order gives a different result.'],
    quiz: [
      { type: 'fill', skill: coPrin, followUp: true, stem: 'A shirt comes in 5 colors and 4 sizes. How many color-and-size choices are there?', answer: [20],
        hint: 'Multiply the choices.',
        explain: '5 × 4 = **20**.' },
      { type: 'fill', skill: coPerm, stem: 'How many ways can 4 different pictures be hung in a row?', answer: [24],
        hint: 'How many choices for the first spot, then the second, and so on?',
        explain: '4 × 3 × 2 × 1 = **24**.' },
      { type: 'mc', skill: coPerm, followUp: true, stem: 'A club of 8 members chooses a president and a secretary. How many ways can this be done?', choices: ['16', '28', '56', '64'], answer: 2,
        hint: 'The two jobs are different, so order matters.',
        coach: ['16 is 8 × 2. There are 8 choices for president, then how many left for secretary?', '28 divides by 2, which treats the two jobs as identical. Here president and secretary are different.', null, '64 is 8 × 8, which lets one person hold both offices. Once president is chosen, 7 remain.'],
        explain: 'Order matters (different jobs): 8 × 7 = **56**.' },
      { type: 'mc', skill: coComb, followUp: true, stem: 'A manager picks 2 workers from 5 to attend a training. How many different pairs are possible?', choices: ['10', '20', '25', '7'], answer: 0,
        hint: 'Does the order of the two workers matter?',
        coach: [null, '20 counts Ana-Ben and Ben-Ana as two different pairs. Divide by 2 because order does not matter.', '25 is 5 × 5, which would allow picking the same worker twice and still counts order.', '7 adds 5 + 2 instead of multiplying choices and dividing out repeats.'],
        explain: 'Order doesn\'t matter: (5 × 4) ÷ 2 = **10**.' },
      { type: 'mc', skill: coPrin, stem: 'A lock code uses 3 digits (0–9), and digits may repeat. How many codes are possible?', choices: ['30', '720', '1,000', '27'], answer: 2,
        hint: 'Each spot has 10 choices because digits may repeat.',
        coach: ['30 is 10 × 3 (or 10 + 10 + 10). Multiply 10 × 10 × 10 for three independent spots.', '720 is 10 × 9 × 8, which is for no repeating digits. Here digits may repeat.', null, '27 is 3 × 3 × 3. Each of the 3 spots has 10 digit choices (0–9), not 3.'],
        explain: '10 × 10 × 10 = **1,000**.' },
      { type: 'fill', skill: coComb, stem: 'An ice cream shop has 6 flavors. How many different 2-scoop cups with **two different** flavors can be made (order doesn\'t matter)?', answer: [15],
        hint: 'Count ordered pairs, then divide out the repeats.',
        explain: '(6 × 5) ÷ 2 = **15**.' }
    ],
    recall: [
      { type: 'fill', skill: coPrin, stem: 'A lunch special offers 3 soups, 4 salads and 2 breads, one of each. How many different specials are possible?', answer: [24],
        hint: 'Multiply the choices.',
        explain: '3 × 4 × 2 = **24**.' },
      { type: 'fill', skill: coPrin, stem: 'A password is 1 letter (A–Z) followed by 3 digits (0–9). Digits may repeat. How many passwords are possible?', answer: [26000],
        hint: '26 choices, then 10 for each digit.',
        explain: '26 × 10 × 10 × 10 = **26,000**.' },
      { type: 'fill', skill: coPerm, stem: 'Five people line up for a photo. How many different orders are possible?', answer: [120],
        hint: '5 choices for the first spot, then 4, and so on.',
        explain: '5 × 4 × 3 × 2 × 1 = **120**.' },
      { type: 'fill', skill: coPerm, stem: 'A shop has 9 job candidates for a manager and an assistant manager position. How many ways can the two jobs be filled?', answer: [72],
        hint: 'The jobs are different, so order matters.',
        explain: '9 × 8 = **72**.' },
      { type: 'fill', skill: coComb, stem: 'A reader picks 3 books from 5 to take on a trip. How many different sets of 3 books are possible?', answer: [10],
        hint: 'Count ordered picks, then divide by 3 × 2 × 1.',
        explain: '(5 × 4 × 3) ÷ 6 = 60 ÷ 6 = **10 sets**.' },
      { type: 'fill', skill: coComb, stem: 'Eight teams each play every other team once. How many games are played?', answer: [28],
        hint: 'A game is a pair of teams. Does the order of the pair matter?',
        explain: '(8 × 7) ÷ 2 = **28 games**.' }
    ]
  });
})();
