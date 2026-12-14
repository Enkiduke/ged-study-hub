/* Science Unit 3: Physical Science */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  // =========================================================================
  // Shared figure helpers (single-line SVG/HTML builders)
  // =========================================================================

  // Lesson 1: Half-life decay charts
  const decayChartX = F.fig(F.lineChart({
    title: 'Practice Data: Radioactive Decay of Sample X',
    labels: ['0 h', '4 h', '8 h', '12 h', '16 h'],
    values: [160, 80, 40, 20, 10],
    ymin: 0, ymax: 180, ystep: 30,
    ylabel: 'Mass remaining (g)', xlabel: 'Elapsed time (hours)',
    notes: [{ i: 0, text: '1 half-life (4 h)', dx: 18, dy: -10, color: '#2563eb' }]
  }), 'Practice decay curve: Sample X starts at 160 g and drops by half every 4 hours (160 → 80 → 40 → 20 → 10 g).');

  const decayChartY = F.fig(F.lineChart({
    title: 'Practice Data: Radioactive Decay of Sample Y',
    labels: ['0 d', '6 d', '12 d', '18 d', '24 d'],
    values: [120, 60, 30, 15, 7.5],
    ymin: 0, ymax: 140, ystep: 20,
    ylabel: 'Mass remaining (g)', xlabel: 'Elapsed time (days)',
    notes: [{ i: 0, text: '1 half-life (6 d)', dx: 20, dy: -10, color: '#2563eb' }]
  }), 'Practice decay curve: Sample Y starts at 120 g and drops by half every 6 days (120 → 60 → 30 → 15 → 7.5 g).');

  // Lesson 2: Heating curve of Substance M
  const heatCurveM = F.fig(F.lineChart({
    title: 'Practice Data: Heating Curve of Substance M',
    labels: ['0 min', '2 min', '4 min', '6 min', '8 min', '10 min', '12 min'],
    values: [-20, 0, 0, 40, 80, 80, 100],
    ymin: -20, ymax: 120, ystep: 20,
    ylabel: 'Temperature (°C)', xlabel: 'Heating time (minutes)',
    colorTrend: true,
    notes: [
      { i: 1, text: 'Melting (0 °C)', dy: -12, color: '#475569' },
      { i: 4, text: 'Boiling (80 °C)', dy: -12, color: '#475569' }
    ]
  }), 'Practice heating curve: Substance M warms steadily (green) except on the two flat gray plateaus at 0 °C (melting) and 80 °C (boiling).');

  const heatCurveQ = F.fig(F.lineChart({
    title: 'Practice Data: Heating Curve of Substance Q',
    labels: ['0 min', '3 min', '6 min', '9 min', '12 min', '15 min'],
    values: [-10, 15, 15, 55, 95, 95],
    ymin: -20, ymax: 120, ystep: 20,
    ylabel: 'Temperature (°C)', xlabel: 'Heating time (minutes)',
    colorTrend: true,
    notes: [
      { i: 1, text: 'Melting (15 °C)', dy: -12, color: '#475569' },
      { i: 4, text: 'Boiling (95 °C)', dy: -12, color: '#475569' }
    ]
  }), 'Practice heating curve: Substance Q melts at 15 °C (3–6 min) and boils at 95 °C (12–15 min).');

  // Lesson 3: Exothermic vs Endothermic reaction energy diagram
  const energyDiagram = (function () {
    let s = '<rect width="460" height="215" fill="#fff"/>';
    s += F.text(230, 18, 'Practice Reaction Energy Profiles', { size: 13.5, weight: 700, anchor: 'middle' });
    // Left panel: Exothermic
    s += F.text(115, 38, 'Exothermic (releases heat)', { size: 12, weight: 700, anchor: 'middle', color: '#ea580c' });
    s += F.line(26, 48, 26, 184, '#1f2937', 1.4) + F.line(26, 184, 212, 184, '#1f2937', 1.4);
    s += F.text(14, 116, 'Energy', { size: 10.5, anchor: 'middle', color: '#475569', rotate: -90 });
    s += F.text(119, 202, 'Reaction progress', { size: 10.5, anchor: 'middle', color: '#475569' });
    s += '<path d="M 34 108 L 62 108 Q 92 48 118 76 Q 144 108 164 156 L 204 156" fill="none" stroke="#ea580c" stroke-width="2.8"/>';
    s += F.line(62, 108, 178, 108, '#94a3b8', 1.2, '4 3');
    s += F.line(100, 108, 100, 62, '#2563eb', 1.8) + F.arrowHead(100, 62, 0, -1, '#2563eb', 7);
    s += F.text(106, 84, 'Ea', { size: 11, weight: 700, color: '#2563eb' });
    s += F.line(174, 108, 174, 154, '#15803d', 1.8) + F.arrowHead(174, 154, 0, 1, '#15803d', 7);
    s += F.text(180, 136, 'Released', { size: 10.5, weight: 700, color: '#15803d' });
    s += F.text(46, 101, 'Reactants', { size: 10.5, anchor: 'middle' });
    s += F.text(186, 172, 'Products', { size: 10.5, anchor: 'middle' });
    // Right panel: Endothermic
    s += F.text(345, 38, 'Endothermic (absorbs heat)', { size: 12, weight: 700, anchor: 'middle', color: '#2563eb' });
    s += F.line(256, 48, 256, 184, '#1f2937', 1.4) + F.line(256, 184, 444, 184, '#1f2937', 1.4);
    s += F.text(350, 202, 'Reaction progress', { size: 10.5, anchor: 'middle', color: '#475569' });
    s += '<path d="M 264 156 L 292 156 Q 324 52 350 78 Q 376 104 396 112 L 436 112" fill="none" stroke="#2563eb" stroke-width="2.8"/>';
    s += F.line(292, 156, 412, 156, '#94a3b8', 1.2, '4 3');
    s += F.line(334, 156, 334, 66, '#ea580c', 1.8) + F.arrowHead(334, 66, 0, -1, '#ea580c', 7);
    s += F.text(340, 102, 'Ea', { size: 11, weight: 700, color: '#ea580c' });
    s += F.line(406, 156, 406, 114, '#7c3aed', 1.8) + F.arrowHead(406, 114, 0, -1, '#7c3aed', 7);
    s += F.text(412, 139, 'Absorbed', { size: 10.5, weight: 700, color: '#7c3aed' });
    s += F.text(280, 172, 'Reactants', { size: 10.5, anchor: 'middle' });
    s += F.text(418, 104, 'Products', { size: 10.5, anchor: 'middle' });
    return F.fig(F.svg(460, 215, 'Comparison of exothermic and endothermic reaction energy diagrams showing activation energy Ea and net energy change', s),
      'Activation energy (Ea) is the hill reactants must climb to start. Exothermic products end lower than reactants; endothermic products end higher.');
  })();

  // Lesson 4: Multi-line solubility chart + pH number line
  const solubilityChart = (function () {
    const W = 460, H = 250, L0 = 54, R0 = 24, T0 = 36, B0 = 44;
    const pw = W - L0 - R0, ph = H - T0 - B0;
    const X = function (t) { return L0 + (t / 80) * pw; };
    const Y = function (g) { return T0 + ph - (g / 100) * ph; };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += F.text(W / 2, 18, 'Practice Data: Solubility in 100 g of Water', { size: 13.5, weight: 700, anchor: 'middle' });
    for (let g = 0; g <= 100; g += 20) {
      s += F.line(L0, Y(g), W - R0, Y(g), '#e5e9f0', 1) + F.text(L0 - 6, Y(g) + 4, String(g), { size: 11, anchor: 'end', color: '#475569' });
    }
    for (let t = 0; t <= 80; t += 20) {
      s += F.line(X(t), T0, X(t), T0 + ph, '#e5e9f0', 1) + F.text(X(t), T0 + ph + 16, t + ' °C', { size: 11, anchor: 'middle', color: '#475569' });
    }
    s += F.line(L0, T0 + ph, W - R0, T0 + ph, '#1f2937', 1.5) + F.line(L0, T0, L0, T0 + ph, '#1f2937', 1.5);
    s += F.text(14, T0 + ph / 2, 'Max solute (g / 100 g H₂O)', { size: 11, anchor: 'middle', color: '#475569', rotate: -90 });
    s += F.text(L0 + pw / 2, H - 6, 'Water temperature (°C)', { size: 11, anchor: 'middle', color: '#475569' });
    const ptsA = [[0, 30], [20, 40], [40, 50], [60, 60], [80, 70]];
    const ptsB = [[0, 15], [20, 30], [40, 50], [60, 75], [80, 95]];
    s += '<polyline points="' + ptsA.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.8"/>';
    s += '<polyline points="' + ptsB.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="#ea580c" stroke-width="2.8" stroke-dasharray="7 4"/>';
    ptsA.forEach(function (p) { s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="4" fill="#fff" stroke="#2563eb" stroke-width="2"/>'; });
    ptsB.forEach(function (p) { s += '<rect x="' + (X(p[0]) - 3.5).toFixed(1) + '" y="' + (Y(p[1]) - 3.5).toFixed(1) + '" width="7" height="7" fill="#fff" stroke="#ea580c" stroke-width="2"/>'; });
    s += F.text(X(76), Y(70) + 16, 'Salt A (solid)', { size: 11, weight: 700, color: '#2563eb', anchor: 'end', halo: true });
    s += F.text(X(76), Y(95) - 8, 'Salt B (dashed)', { size: 11, weight: 700, color: '#ea580c', anchor: 'end', halo: true });
    s += F.text(X(40), Y(50) - 12, '(40 °C, 50 g)', { size: 11, weight: 700, color: '#1b2533', anchor: 'middle', halo: true });
    return F.fig(F.svg(W, H, 'Practice solubility curves for Salt A and Salt B per 100 grams of water from 0 to 80 degrees Celsius', s),
      'Salt A (solid blue: 30, 40, 50, 60, 70 g) and Salt B (dashed orange: 15, 30, 50, 75, 95 g) have equal solubility of 50 g at 40 °C.');
  })();

  const phScale = F.fig(F.numberLine({
    min: 0, max: 14, step: 1, labelEvery: 2, width: 470,
    label: 'pH scale from 0 to 14 marking lemon juice at 2, pure water at 7, baking soda at 9, and bleach at 13',
    spans: [
      { from: 0, to: 6.9, label: 'Acidic (< 7)', color: '#ea580c' },
      { from: 7.1, to: 14, label: 'Basic (> 7)', color: '#2563eb' }
    ],
    points: [
      { v: 2, label: 'Lemon juice (2)', color: '#ea580c', below: true },
      { v: 7, label: 'Water (7)', color: '#15803d', below: false },
      { v: 9, label: 'Baking soda (9)', color: '#2563eb', below: true },
      { v: 13, label: 'Bleach (13)', color: '#7c3aed', below: true }
    ]
  }), 'pH scale (0–14): Lemon juice (pH 2) is strongly acidic, pure water (pH 7) is neutral, baking soda (pH 9) is weakly basic, and bleach (pH 13) is strongly basic.');

  // Lesson 5: Roller coaster PE vs KE diagram
  const coasterSvg = (function () {
    let s = '<rect width="460" height="190" fill="#fff"/>';
    s += F.text(230, 18, 'Practice Roller Coaster: Trading PE and KE', { size: 13.5, weight: 700, anchor: 'middle' });
    s += F.line(24, 162, 436, 162, '#94a3b8', 1.4, '4 3');
    s += F.text(32, 176, 'Ground level (h = 0 m)', { size: 10.5, color: '#64748b' });
    s += '<path d="M 32 52 Q 80 52 128 106 Q 178 162 232 162 Q 284 162 330 112 Q 376 68 424 112" fill="none" stroke="#1e3a8a" stroke-width="3.5"/>';
    // Points A, B, C
    s += '<circle cx="64" cy="54" r="7" fill="#ea580c" stroke="#fff" stroke-width="2"/>';
    s += F.text(64, 40, 'A (h = 20 m)', { size: 11.5, weight: 700, anchor: 'middle', color: '#ea580c' });
    s += F.text(64, 74, 'Max PE, KE = 0', { size: 10.5, weight: 700, anchor: 'middle', color: '#1b2533', halo: true });
    s += '<circle cx="222" cy="162" r="7" fill="#15803d" stroke="#fff" stroke-width="2"/>';
    s += F.text(222, 144, 'B (h = 0 m)', { size: 11.5, weight: 700, anchor: 'middle', color: '#15803d', halo: true });
    s += F.text(222, 179, 'Min PE, Max KE', { size: 10.5, weight: 700, anchor: 'middle', color: '#15803d' });
    s += '<circle cx="376" cy="88" r="7" fill="#2563eb" stroke="#fff" stroke-width="2"/>';
    s += F.text(376, 72, 'C (h = 12 m)', { size: 11.5, weight: 700, anchor: 'middle', color: '#2563eb' });
    s += F.text(376, 108, 'Both PE & KE', { size: 10.5, weight: 700, anchor: 'middle', color: '#2563eb', halo: true });
    return F.fig(F.svg(460, 190, 'Roller coaster track showing Point A at top of first hill 20 m high, Point B at ground level 0 m, and Point C on second hill 12 m high', s),
      'Without friction, total mechanical energy (PE + KE) stays constant: PE peaks at the highest hill (A) and turns into KE at the bottom (B).');
  })();

  // Lesson 6: Transverse wave diagram
  const waveSvg = (function () {
    let s = '<rect width="460" height="190" fill="#fff"/>';
    s += F.text(230, 18, 'Parts of a Transverse Wave', { size: 13.5, weight: 700, anchor: 'middle' });
    const cy = 104, amp = 44, lam = 160, x0 = 40;
    s += F.line(24, cy, 436, cy, '#64748b', 1.4, '5 4');
    s += F.text(30, cy - 6, 'Rest', { size: 10.5, color: '#475569' });
    let d = '';
    for (let x = 0; x <= 380; x += 4) {
      const y = cy - amp * Math.sin((x / lam) * 2 * Math.PI);
      d += (x === 0 ? 'M ' : ' L ') + (x0 + x).toFixed(1) + ' ' + y.toFixed(1);
    }
    s += '<path d="' + d + '" fill="none" stroke="#2563eb" stroke-width="3"/>';
    const c1 = x0 + lam * 0.25, c2 = x0 + lam * 1.25, tr1 = x0 + lam * 0.75;
    s += F.line(c1, 36, c2, 36, '#15803d', 2) + F.arrowHead(c1, 36, -1, 0, '#15803d', 7) + F.arrowHead(c2, 36, 1, 0, '#15803d', 7);
    s += F.text((c1 + c2) / 2, 31, 'Wavelength (λ)', { size: 11.5, weight: 700, anchor: 'middle', color: '#15803d' });
    s += F.line(c1, cy - 2, c1, cy - amp + 4, '#ea580c', 2) + F.arrowHead(c1, cy - amp + 2, 0, -1, '#ea580c', 7) + F.arrowHead(c1, cy - 2, 0, 1, '#ea580c', 7);
    s += F.text(c1 + 8, cy - amp / 2 + 4, 'Amplitude (A)', { size: 11, weight: 700, color: '#ea580c', halo: true });
    s += '<circle cx="' + c2.toFixed(1) + '" cy="' + (cy - amp).toFixed(1) + '" r="4" fill="#1e3a8a"/>';
    s += F.text(c2 + 8, cy - amp + 4, 'Crest (+3 cm)', { size: 11, weight: 700, color: '#1e3a8a' });
    s += '<circle cx="' + tr1.toFixed(1) + '" cy="' + (cy + amp).toFixed(1) + '" r="4" fill="#7c3aed"/>';
    s += F.text(tr1, cy + amp + 16, 'Trough (−3 cm)', { size: 11, weight: 700, anchor: 'middle', color: '#7c3aed' });
    return F.fig(F.svg(460, 190, 'Transverse wave diagram labeling rest line, crest at +3 cm, trough at -3 cm, amplitude from rest to crest, and wavelength from crest to crest', s),
      'Amplitude (A = 3 cm) is measured from the rest line to a crest (or trough), NOT from trough to crest (6 cm). Wavelength (λ) spans one full cycle.');
  })();

  // Lesson 7: Distance-time trip chart and force diagram
  const tripChart = F.fig(F.lineChart({
    title: 'Practice Data: Delivery Van Distance from Warehouse',
    labels: ['0 min', '2 min', '4 min', '6 min', '8 min', '10 min'],
    values: [0, 2, 2, 8, 10, 6],
    ymin: 0, ymax: 12, ystep: 2,
    ylabel: 'Distance from warehouse (km)', xlabel: 'Elapsed time (minutes)',
    colorTrend: true, steepest: 2,
    notes: [
      { i: 1, text: 'Stopped', dy: -10, color: '#475569' },
      { i: 2, text: 'Steepest (fastest)', dx: -10, dy: 14, color: '#15803d' },
      { i: 4, text: 'Returning', dx: 10, dy: -10, color: '#ea580c' }
    ]
  }), 'Practice distance-time graph: green = moving away, flat gray (2–4 min) = stopped, steepest segment (4–6 min) = fastest speed (3 km/min), orange (8–10 min) = returning.');

  const forceSvg = (function () {
    let s = '<rect width="460" height="136" fill="#fff"/>';
    s += F.text(115, 18, 'Crate 1: Balanced Forces', { size: 12.5, weight: 700, anchor: 'middle', color: '#15803d' });
    s += '<rect x="85" y="42" width="60" height="44" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>';
    s += F.text(115, 68, '10 kg', { size: 12, weight: 700, anchor: 'middle' });
    s += F.line(82, 64, 34, 64, '#ea580c', 2.5) + F.arrowHead(32, 64, -1, 0, '#ea580c', 8) + F.text(56, 54, '30 N', { size: 11, weight: 700, anchor: 'middle', color: '#ea580c' });
    s += F.line(148, 64, 196, 64, '#2563eb', 2.5) + F.arrowHead(198, 64, 1, 0, '#2563eb', 8) + F.text(174, 54, '30 N', { size: 11, weight: 700, anchor: 'middle', color: '#2563eb' });
    s += F.text(115, 110, 'Net force = 0 N (no acceleration)', { size: 11, anchor: 'middle', color: '#475569' });
    s += F.text(345, 18, 'Crate 2: Unbalanced Forces', { size: 12.5, weight: 700, anchor: 'middle', color: '#ea580c' });
    s += '<rect x="315" y="42" width="60" height="44" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>';
    s += F.text(345, 68, '10 kg', { size: 12, weight: 700, anchor: 'middle' });
    s += F.line(312, 64, 272, 64, '#ea580c', 2.5) + F.arrowHead(270, 64, -1, 0, '#ea580c', 8) + F.text(290, 54, '20 N', { size: 11, weight: 700, anchor: 'middle', color: '#ea580c' });
    s += F.line(378, 64, 434, 64, '#2563eb', 3) + F.arrowHead(436, 64, 1, 0, '#2563eb', 8) + F.text(406, 54, '50 N', { size: 11, weight: 700, anchor: 'middle', color: '#2563eb' });
    s += F.text(345, 110, 'Net force = 30 N right', { size: 11, weight: 700, anchor: 'middle', color: '#1b2533' });
    return F.fig(F.svg(460, 136, 'Free-body diagrams for two 10 kg crates: Crate 1 has 30 N left and 30 N right (net 0 N); Crate 2 has 20 N left and 50 N right (net 30 N right)', s),
      'Net force combines opposing pushes: Crate 1 is balanced (0 N net), while Crate 2 accelerates right with 50 − 20 = 30 N net force.');
  })();

  // Lesson 8: Vertical lift vs inclined plane diagram
  const rampSvg = (function () {
    let s = '<rect width="460" height="165" fill="#fff"/>';
    s += F.text(105, 18, 'Direct Vertical Lift', { size: 12.5, weight: 700, anchor: 'middle', color: '#ea580c' });
    s += '<rect x="125" y="106" width="52" height="28" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>';
    s += F.text(151, 124, 'Truck', { size: 10.5, weight: 700, anchor: 'middle' });
    s += '<rect x="54" y="102" width="32" height="32" rx="3" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>';
    s += F.line(70, 98, 70, 52, '#ea580c', 2.4) + F.arrowHead(70, 50, 0, -1, '#ea580c', 8);
    s += F.text(44, 78, '600 N', { size: 11, weight: 700, color: '#ea580c', anchor: 'end' });
    s += F.text(105, 152, 'd = 1 m  →  W = 600 J', { size: 11.5, weight: 700, anchor: 'middle', color: '#1b2533' });
    s += F.text(325, 18, 'Ideal 3-Meter Ramp', { size: 12.5, weight: 700, anchor: 'middle', color: '#2563eb' });
    s += '<polygon points="240,134 390,134 390,84" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>';
    s += '<rect x="390" y="84" width="44" height="50" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>';
    s += F.text(412, 114, 'Truck', { size: 10.5, weight: 700, anchor: 'middle' });
    s += F.line(252, 120, 326, 95, '#2563eb', 2.4) + F.arrowHead(328, 94, 0.94, -0.32, '#2563eb', 8);
    s += F.text(286, 90, '200 N', { size: 11, weight: 700, color: '#2563eb', anchor: 'middle', halo: true });
    s += F.text(325, 126, 'd = 3 m ramp', { size: 10.5, weight: 700, color: '#1e3a8a', anchor: 'middle' });
    s += F.text(384, 114, '1 m', { size: 10.5, weight: 700, color: '#475569', anchor: 'end' });
    s += F.text(325, 152, 'd = 3 m  →  W = 600 J', { size: 11.5, weight: 700, anchor: 'middle', color: '#1b2533' });
    return F.fig(F.svg(460, 165, 'Comparison of lifting a 600 N load 1 meter straight up (600 N over 1 m = 600 J) versus pushing it up a 3-meter ramp (200 N over 3 m = 600 J)', s),
      'An ideal ramp cuts effort force to one-third (600 N → 200 N) by tripling distance (1 m → 3 m). Total ideal work stays 600 J.');
  })();

  // Lesson 9: Simple series circuit diagram
  const circuitSvg = (function () {
    let s = '<rect width="460" height="175" fill="#fff"/>';
    s += F.text(230, 18, 'Simple Series Circuit Loop', { size: 13.5, weight: 700, anchor: 'middle' });
    // Loop wire
    s += '<rect x="64" y="42" width="332" height="96" rx="10" fill="none" stroke="#1f2937" stroke-width="2.4"/>';
    // Battery on left
    s += '<rect x="46" y="72" width="36" height="36" fill="#fff"/>';
    s += F.line(52, 84, 76, 84, '#1e3a8a', 3) + F.line(58, 96, 70, 96, '#ea580c', 3);
    s += F.text(42, 82, '+', { size: 12, weight: 700, color: '#1e3a8a', anchor: 'end' });
    s += F.text(42, 102, '−', { size: 12, weight: 700, color: '#ea580c', anchor: 'end' });
    s += F.text(34, 122, 'Battery (DC)', { size: 10.5, weight: 700, color: '#475569', anchor: 'middle' });
    // Closed switch top left
    s += '<rect x="118" y="34" width="44" height="16" fill="#fff"/>';
    s += '<circle cx="122" cy="42" r="3.5" fill="#15803d"/><circle cx="158" cy="42" r="3.5" fill="#15803d"/>';
    s += F.line(122, 42, 158, 42, '#15803d', 2.6);
    s += F.text(140, 30, 'Switch (closed)', { size: 10.5, weight: 700, anchor: 'middle', color: '#15803d' });
    // Bulb 1 top right
    s += '<circle cx="250" cy="42" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    s += F.text(250, 46, 'B1', { size: 11, weight: 700, anchor: 'middle', color: '#92400e' });
    s += F.text(250, 70, 'Bulb 1', { size: 10.5, weight: 700, anchor: 'middle', color: '#475569' });
    // Bulb 2 right side
    s += '<circle cx="396" cy="90" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    s += F.text(396, 94, 'B2', { size: 11, weight: 700, anchor: 'middle', color: '#92400e' });
    s += F.text(426, 94, 'Bulb 2', { size: 10.5, weight: 700, color: '#475569' });
    // Point X on bottom
    s += '<circle cx="230" cy="138" r="5" fill="#b91c1c"/>';
    s += F.text(230, 156, 'Point X (test break)', { size: 11, weight: 700, anchor: 'middle', color: '#b91c1c' });
    s += F.arrowHead(330, 42, 1, 0, '#2563eb', 8) + F.arrowHead(140, 138, -1, 0, '#2563eb', 8);
    return F.fig(F.svg(460, 175, 'Series circuit with a DC battery, closed switch, Bulb 1, Bulb 2, and a test break point X along the single wire loop', s),
      'In a single-loop series circuit, current follows one continuous path. Opening the switch, breaking the wire at X, or burning out either bulb stops current everywhere.');
  })();

  // Lesson 2 extra: Phase Diagram SVG (Temperature vs. Pressure)
  const phaseDiagramSvg = (function () {
    let s = '<rect width="460" height="225" fill="#fff"/>';
    s += F.text(230, 18, 'Practice Phase Diagram (Temperature vs. Pressure)', { size: 13, weight: 700, anchor: 'middle' });
    // Axes
    s += F.line(54, 34, 54, 182, '#1f2937', 1.8) + F.line(54, 182, 428, 182, '#1f2937', 1.8);
    s += F.text(16, 108, 'Pressure (atm)', { size: 11, anchor: 'middle', color: '#475569', rotate: -90 });
    s += F.text(241, 204, 'Temperature (°C)', { size: 11, anchor: 'middle', color: '#475569' });
    // Shaded region hints (light pastel labels)
    // Solid-Gas sublimation curve: (72, 174) -> (184, 132)
    // Solid-Liquid melting boundary: (184, 132) -> (202, 42)
    // Liquid-Gas boiling boundary: (184, 132) -> (360, 56)
    s += '<path d="M 72 174 Q 134 156 184 132" fill="none" stroke="#7c3aed" stroke-width="2.6"/>';
    s += '<path d="M 184 132 L 200 42" fill="none" stroke="#2563eb" stroke-width="2.6"/>';
    s += '<path d="M 184 132 Q 282 110 360 56" fill="none" stroke="#ea580c" stroke-width="2.6"/>';
    // 1 atm dashed horizontal line at y = 96
    s += F.line(54, 96, 420, 96, '#94a3b8', 1.3, '5 4');
    s += F.text(44, 100, '1 atm', { size: 10, weight: 700, anchor: 'end', color: '#475569' });
    // Region labels
    s += F.text(112, 74, 'SOLID', { size: 13, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += F.text(252, 68, 'LIQUID', { size: 13, weight: 700, anchor: 'middle', color: '#15803d' });
    s += F.text(344, 152, 'GAS', { size: 13, weight: 700, anchor: 'middle', color: '#c2410c' });
    // Triple point & Critical point dots
    s += '<circle cx="184" cy="132" r="5" fill="#1b2533" stroke="#fff" stroke-width="1.5"/>';
    s += F.text(176, 150, 'Triple point', { size: 10.5, weight: 700, anchor: 'end', color: '#1b2533', halo: true });
    s += '<circle cx="360" cy="56" r="5" fill="#b91c1c" stroke="#fff" stroke-width="1.5"/>';
    s += F.text(364, 46, 'Critical point', { size: 10.5, weight: 700, anchor: 'start', color: '#b91c1c', halo: true });
    // Boundary names
    s += F.text(122, 168, 'Sublimation', { size: 10, color: '#7c3aed', weight: 700 });
    s += F.text(198, 86, 'Melting', { size: 10, color: '#2563eb', weight: 700, halo: true });
    s += F.text(294, 108, 'Boiling', { size: 10, color: '#ea580c', weight: 700, halo: true });
    return F.fig(
      F.svg(460, 225, 'Temperature versus pressure phase diagram showing Solid at high pressure and low temperature, Liquid in the middle, Gas at high temperature and low pressure, the triple point where all three meet, and the critical point.', s),
      '<strong>Reading a phase diagram:</strong> Lines mark phase boundaries. All three states coexist at the <strong>triple point</strong>; above the <strong>critical point</strong>, liquid and gas merge into one fluid. Below triple-point pressure, heating turns solid straight to gas (<strong>sublimation</strong>).'
    );
  })();

  // Lesson 8 extra: Three Classes of Levers SVG
  const leversSvg = (function () {
    let s = '<rect width="470" height="208" fill="#fff"/>';
    s += F.text(235, 18, 'Three Classes of Levers (Middle = F, L, or E)', { size: 12.5, weight: 700, anchor: 'middle' });
    // Class 1 (top): Fulcrum in middle
    s += F.text(18, 48, 'Class 1 (Fulcrum mid)', { size: 11, weight: 700, color: '#1e3a8a' });
    s += F.line(170, 52, 430, 52, '#334155', 4);
    s += '<polygon points="282,54 272,72 292,72" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/>';
    s += F.text(282, 83, 'Fulcrum', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += '<rect x="176" y="34" width="24" height="16" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>';
    s += F.text(188, 46, 'L', { size: 10.5, weight: 700, anchor: 'middle', color: '#b91c1c' });
    s += F.line(412, 32, 412, 48, '#2563eb', 2.2) + F.arrowHead(412, 50, 0, 1, '#2563eb', 6);
    s += F.text(422, 42, 'E', { size: 10.5, weight: 700, color: '#2563eb' });
    // Class 2 (middle): Load in middle
    s += F.text(18, 108, 'Class 2 (Load mid)', { size: 11, weight: 700, color: '#15803d' });
    s += F.line(170, 112, 430, 112, '#334155', 4);
    s += '<polygon points="184,114 174,132 194,132" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/>';
    s += F.text(184, 143, 'Fulcrum', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += '<rect x="278" y="94" width="28" height="16" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>';
    s += F.text(292, 106, 'Load', { size: 10, weight: 700, anchor: 'middle', color: '#b91c1c' });
    s += F.line(414, 130, 414, 114, '#2563eb', 2.2) + F.arrowHead(414, 112, 0, -1, '#2563eb', 6);
    s += F.text(424, 126, 'E', { size: 10.5, weight: 700, color: '#2563eb' });
    // Class 3 (bottom): Effort in middle
    s += F.text(18, 168, 'Class 3 (Effort mid)', { size: 11, weight: 700, color: '#7c3aed' });
    s += F.line(170, 172, 430, 172, '#334155', 4);
    s += '<polygon points="184,174 174,192 194,192" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/>';
    s += F.text(184, 203, 'Fulcrum', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += F.line(292, 190, 292, 174, '#2563eb', 2.2) + F.arrowHead(292, 172, 0, -1, '#2563eb', 6);
    s += F.text(302, 186, 'Effort', { size: 10, weight: 700, color: '#2563eb' });
    s += '<rect x="396" y="154" width="28" height="16" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>';
    s += F.text(410, 166, 'Load', { size: 10, weight: 700, anchor: 'middle', color: '#b91c1c' });
    return F.fig(
      F.svg(470, 208, 'Three classes of levers: Class 1 has the fulcrum in the middle between load and effort; Class 2 has the load in the middle; Class 3 has the effort in the middle.', s),
      '<strong>Remember FLE 1-2-3 for what sits in the middle:</strong> Class 1 = <strong>F</strong>ulcrum (crowbar, seesaw); Class 2 = <strong>L</strong>oad (wheelbarrow, nutcracker); Class 3 = <strong>E</strong>ffort (tweezers, human bicep).'
    );
  })();

  // Lesson 9 extra: Series vs Parallel Circuits SVG
  const seriesParallelSvg = (function () {
    let s = '<rect width="470" height="200" fill="#fff"/>';
    // Left: Series circuit
    s += F.text(114, 18, 'Series Circuit (1 Path)', { size: 12, weight: 700, anchor: 'middle', color: '#b91c1c' });
    s += '<rect x="30" y="34" width="168" height="96" rx="8" fill="none" stroke="#1f2937" stroke-width="2.2"/>';
    // Battery left
    s += '<rect x="18" y="66" width="24" height="32" fill="#fff"/>';
    s += F.line(21, 76, 39, 76, '#1e3a8a', 2.8) + F.line(25, 86, 35, 86, '#ea580c', 2.8);
    s += F.text(15, 86, '12V', { size: 9.5, weight: 700, anchor: 'end', color: '#1e3a8a' });
    // Fuse top left
    s += '<rect x="64" y="27" width="28" height="14" rx="2" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.4"/>';
    s += F.text(78, 38, 'Fuse', { size: 9.5, weight: 700, anchor: 'middle', color: '#991b1b' });
    // Bulb B1 & B2
    s += '<circle cx="136" cy="34" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>';
    s += F.text(136, 38, 'B1', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += '<circle cx="198" cy="82" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>';
    s += F.text(198, 86, 'B2', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += F.text(114, 150, '• Current equal everywhere', { size: 10, anchor: 'middle', color: '#475569' });
    s += F.text(114, 165, '• Voltage splits across bulbs', { size: 10, anchor: 'middle', color: '#475569' });
    s += F.text(114, 180, '• If B1 breaks, B2 goes out', { size: 10, weight: 700, anchor: 'middle', color: '#b91c1c' });

    // Divider
    s += F.line(234, 14, 234, 190, '#e2e8f0', 1.4);

    // Right: Parallel circuit
    s += F.text(354, 18, 'Parallel Circuit (2 Branches)', { size: 12, weight: 700, anchor: 'middle', color: '#15803d' });
    s += '<rect x="266" y="34" width="166" height="96" rx="8" fill="none" stroke="#1f2937" stroke-width="2.2"/>';
    // Inner parallel branch wire
    s += F.line(354, 34, 354, 130, '#1f2937', 2.2);
    // Battery left
    s += '<rect x="254" y="66" width="24" height="32" fill="#fff"/>';
    s += F.line(257, 76, 275, 76, '#1e3a8a', 2.8) + F.line(261, 86, 271, 86, '#ea580c', 2.8);
    s += F.text(251, 86, '12V', { size: 9.5, weight: 700, anchor: 'end', color: '#1e3a8a' });
    // Breaker on main line
    s += '<rect x="292" y="27" width="38" height="14" rx="2" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>';
    s += F.text(311, 37, 'Breaker', { size: 8.5, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    // B1 on middle branch, B2 on outer branch
    s += '<circle cx="354" cy="82" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>';
    s += F.text(354, 86, 'B1', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += '<circle cx="432" cy="82" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>';
    s += F.text(432, 86, 'B2', { size: 10, weight: 700, anchor: 'middle', color: '#92400e' });
    s += F.text(354, 150, '• Full 12 V across each branch', { size: 10, anchor: 'middle', color: '#475569' });
    s += F.text(354, 165, '• Total current splits by branch', { size: 10, anchor: 'middle', color: '#475569' });
    s += F.text(354, 180, '• If B1 breaks, B2 stays lit', { size: 10, weight: 700, anchor: 'middle', color: '#15803d' });
    return F.fig(
      F.svg(470, 200, 'Side-by-side comparison of a series circuit with one path and a fuse versus a parallel circuit with two independent branches and a breaker.', s),
      '<strong>Series vs. Parallel:</strong> In <strong>series</strong>, current flows through one path (voltage splits, one break kills all bulbs). In <strong>parallel</strong>, each branch gets full source voltage (if one bulb breaks, others stay lit). Fuses and breakers sit on the main supply line to open overloaded circuits safely.'
    );
  })();

  // =========================================================================
  // Lesson 1: s-atoms — Atoms, Elements, and the Periodic Table (20m)
  // =========================================================================
  const atStructure = 'Count protons, neutrons, electrons, and ion charge';
  const atPeriodic = 'Use the periodic table and classify matter and bonds';
  const atIsotopes = 'Compare isotopes and calculate half-life decay';

  const ptExcerpt = [
    '| Group → / Period ↓ | Group 1 (Alkali metals) | Group 17 (Halogens) | Group 18 (Noble gases) |',
    '|---|---|---|---|',
    '| Period 1 (1 shell) | **H** (1 proton) | — | **He** (2 protons) |',
    '| Period 2 (2 shells) | **Li** (3 protons) | **F** (9 protons) | **Ne** (10 protons) |',
    '| Period 3 (3 shells) | **Na** (11 protons) | **Cl** (17 protons) | **Ar** (18 protons) |'
  ].join('\n');

  L({
    id: 's-atoms',
    guided: true,
    objectives: [
      'Identify protons, neutrons, and electrons and find atomic number, mass number, and ion charge',
      'Use periodic table periods and groups to compare reactivity and distinguish elements, compounds, mixtures, and bonds',
      'Compare isotopes and calculate remaining mass using a half-life decay curve'
    ],
    examples: {
      [atStructure]: 'Inside an atom and how ions form',
      [atPeriodic]: 'Periodic table patterns, mixtures, and chemical bonds',
      [atIsotopes]: 'Isotopes and radioactive half-life'
    },
    body: `
      **Quick check** · A neutral counter balances +12 and −12 to get 0. If you add 2 more negative charges (−2), what is the new total charge?

      :::solution Check the total charge
      +12 + (−14) = **−2**. Adding negative charges makes the overall total negative.
      :::

      Table salt is made of sodium (a soft metal that reacts violently with water) and chlorine (a toxic green gas), yet we sprinkle it safely on food. Meanwhile, helium gas inside a party balloon never reacts with anything at all. Why do some elements combine easily while others stay completely alone?

      :::solution Predict what controls reactivity
      Elements combine—or stay alone—based on how their outer **electrons** are arranged and whether atoms share or transfer them. You will use the periodic table to answer this question by the end of the lesson.
      :::

      ## Inside an atom and how ions form

      An **atom** is the smallest unit of an element. Its center **nucleus** holds positive **protons** (+1) and neutral **neutrons** (0), surrounded by negative **electrons** (−1) moving in outer **shells**.

      | Particle | Charge | Mass (amu) | Location |
      |---|---:|---:|---|
      | Proton | +1 | 1 | Nucleus |
      | Neutron | 0 | 1 | Nucleus |
      | Electron | −1 | ~0 | Outer shells |

      Because protons and neutrons are ~2,000 times heavier than electrons, almost all mass sits in the nucleus:
      - **Atomic number** = **protons** (defines which element it is).
      - **Mass number** = **protons + neutrons**.
      - **Net charge** = **protons − electrons**. A **neutral atom** has equal protons and electrons. An **ion** forms when an atom gains electrons (becoming **negative**) or loses electrons (becoming **positive**).

      :::example Reading an oxide ion
      An oxygen atom has 8 protons and 8 neutrons, and gains 2 electrons to form an oxide ion (O²⁻):
      - **Atomic number** = **8** (8 protons = oxygen).
      - **Mass number** = 8 + 8 = **16**.
      - **Net charge** = 8 protons − 10 electrons = **−2**.
      :::

      {{check:0}}

      {{check:1}}

      ## Periodic table patterns, mixtures, and chemical bonds

      Now that you can count protons and electrons, how does the **periodic table** organize elements by those shells? Horizontal rows (**periods**) give the number of **electron shells** (Period 2 = 2 shells; Period 3 = 3 shells). Vertical columns (**groups**) share the same outer-electron count and **similar reactivity**—for example, **Group 18 (noble gases)** have full outer shells and are unreactive.

      ${ptExcerpt}

      Matter forms **elements** (one type of atom, like Ne), **compounds** (bonded elements in a fixed ratio, like H₂O or NaCl), or physical **mixtures** (stirred together without bonds, like saltwater). Atoms bond via **ionic bonds** (metal transfers electrons to nonmetal, like Na⁺ and Cl⁻) or **covalent bonds** (nonmetals share electrons, like CO₂).

      :::example Predicting behavior from the table
      Li (Group 1, Period 2) and Ne (Group 18, Period 2) both have 2 electron shells. Because Li is in Group 1 like Na, it reacts easily by transferring 1 electron to Group 17 nonmetals like F or Cl. Ne sits in Group 18 with a full outer shell, so it stays unreactive.
      :::

      If you watch the video, listen for how the speaker tells groups apart from periods on the periodic table.

      {{video}}

      {{check:2}}

      {{check:3}}

      ## Isotopes and radioactive half-life

      An atom's protons never change without turning it into a different element, but what if two atoms of the same element have different numbers of neutrons? **Isotopes** are atoms of the same element (same protons) with different numbers of neutrons (different mass numbers), such as Carbon-12 (6 protons, 6 neutrons) and Carbon-14 (6 protons, 8 neutrons).

      Unstable isotopes decay over time at a steady pace measured by **half-life**—the time needed for **half** of the remaining radioactive nuclei to decay. Each half-life cuts the remaining amount in half again, never subtracting the same fixed number of grams each time.

      ${decayChartX}

      :::example Finding mass after 3 half-lives
      Sample X starts at 160 g and has a half-life of 4 hours. How much remains after 12 hours?
      - Number of half-lives = 12 h ÷ 4 h = **3 half-lives**.
      - Cut 160 g in half 3 times: 160 → 80 → 40 → **20 g** remaining. (If someone mistakenly subtracted 80 g twice, they would get 0 g after 8 hours—which is impossible because each interval halves only what is left.)
      :::

      {{check:4}}

      Look back at our opening question about table salt and helium. Sodium (Na, Group 1) easily transfers an outer electron to chlorine (Cl, Group 17), forming a stable **ionic compound** (NaCl) with completely different properties from either pure element. Helium (He, Group 18) already has a full outer shell, so it neither gains, loses, nor shares electrons.
    `,
    checks: [
      {
        type: 'fill',
        skill: atStructure,
        stem: 'A neutral magnesium atom has 12 protons and 13 neutrons. What is its mass number?',
        answer: [25],
        hint: 'Mass number counts only the heavy particles inside the nucleus.',
        explain: 'Mass number = protons + neutrons = 12 + 13 = **25**. Electrons are too light to include.'
      },
      {
        type: 'mc',
        skill: atStructure,
        stem: 'A neutral chlorine atom (17 protons, 17 electrons) gains 1 electron to become a chloride ion. What are its new electron count and charge?',
        choices: ['18 electrons, −1 charge', '18 electrons, +1 charge', '16 electrons, +1 charge', '16 electrons, −1 charge'],
        answer: 0,
        hint: 'Each electron carries a negative (−1) charge.',
        coach: [
          null,
          'You counted 18 electrons correctly, but adding a negative charge makes the net charge negative, not positive.',
          'Gaining an electron increases the electron count above 17 rather than lowering it.',
          'Check whether gaining 1 electron adds to or subtracts from 17 electrons.'
        ],
        explain: 'Gaining 1 electron gives 17 + 1 = **18 electrons**. With 17 protons and 18 electrons, the charge is 17 − 18 = **−1**.'
      },
      {
        type: 'dropdown',
        skill: atPeriodic,
        stimulus: ptExcerpt,
        contextInLesson: true,
        stem: 'On the periodic table excerpt, elements in the same vertical [[0]] share similar chemical reactivity, while [[1]] is unreactive because its outer shell is full.',
        blanks: [
          { options: ['period (row)', 'group (column)'], answer: 1 },
          { options: ['sodium (Na)', 'fluorine (F)', 'argon (Ar)'], answer: 2 }
        ],
        hint: 'Check which direction gives the same outer-electron count, and find the Group 18 noble gas.',
        explain: 'Elements in the same **group (column)** have similar outer-electron arrangements and reactivity. **Argon (Ar)** is a Group 18 noble gas with a full outer shell.'
      },
      {
        type: 'drag',
        skill: atPeriodic,
        stem: 'Sort each substance into the correct category.',
        items: ['Pure copper wire (Cu)', 'Carbon dioxide gas (CO₂)', 'Salt stirred into water', 'Table sugar (C₁₂H₂₂O₁₁)'],
        targets: [
          { label: 'Element', answer: [0] },
          { label: 'Compound', answer: [1, 3] },
          { label: 'Mixture', answer: [2] }
        ],
        hint: 'Ask whether there is one type of atom, bonded elements in a fixed formula, or two substances mixed physically.',
        explain: 'Copper (Cu) is one element. CO₂ and C₁₂H₂₂O₁₁ are chemically bonded compounds. Saltwater is a physical mixture.'
      },
      {
        type: 'mc',
        skill: atIsotopes,
        stimulus: decayChartX,
        contextInLesson: true,
        stem: 'A student claims Sample X will reach 0 g at 8 hours because it lost 80 g in the first 4 hours and will lose another 80 g in the next 4 hours. Why is this claim incorrect?',
        choices: [
          'Half-life speeds up after 4 hours.',
          'Remaining mass increases after 8 hours.',
          'Half-life applies only to mixtures, not elements.',
          'Each half-life halves the remaining mass, leaving 40 g.'
        ],
        answer: 3,
        hint: 'Read the 8-hour point on the graph and compare it to 80 g.',
        coach: [
          'The length of a half-life stays constant (4 hours every time).',
          'Decay reduces the radioactive isotope over time; it never increases it.',
          'Radioactive decay is a nuclear property of unstable isotopes.',
          null
        ],
        explain: 'After 4 hours, 80 g remains. During the next 4-hour half-life, half of 80 g decays, leaving **40 g** at 8 hours—not 0 g.'
      }
    ],
    quiz: [
      {
        type: 'mc',
        skill: atStructure,
        followUp: true,
        stem: 'An aluminum ion (`Al³⁺`) has an atomic number of 13 and a mass number of 27. How many protons, neutrons, and electrons does it have?',
        choices: [
          '13 protons, 27 neutrons, 13 electrons',
          '13 protons, 14 neutrons, 16 electrons',
          '13 protons, 14 neutrons, 10 electrons',
          '14 protons, 13 neutrons, 10 electrons'
        ],
        answer: 2,
        hint: 'Atomic number gives protons; subtract protons from mass number for neutrons; a +3 charge means 3 fewer electrons than protons.',
        coach: [
          '27 is protons + neutrons together, not neutrons alone, and this ion has a +3 charge.',
          '16 electrons with 13 protons would give a −3 charge instead of +3.',
          null,
          'The atomic number (13) always equals the number of protons.'
        ],
        explain: 'Atomic number 13 means **13 protons**. Neutrons = 27 − 13 = **14**. A +3 charge means 3 electrons were lost: 13 − 3 = **10 electrons**.'
      },
      {
        type: 'fill',
        skill: atStructure,
        stem: 'A neutral phosphorus atom has 15 protons and 16 neutrons. What is its atomic number?',
        answer: [15],
        hint: 'Which single particle count defines an element’s atomic number?',
        explain: 'Atomic number equals the number of protons, which is **15**.'
      },
      {
        type: 'mc',
        skill: atPeriodic,
        followUp: true,
        stimulus: ptExcerpt,
        stem: 'Based on the periodic table excerpt, which pair of elements belongs to the same group and reacts similarly?',
        choices: ['H and He', 'Na and Ar', 'Li and Ne', 'F and Cl'],
        answer: 3,
        hint: 'Elements in the same vertical column (group) have similar outer electrons.',
        coach: [
          'H and He are in the same period (row 1), not the same group.',
          'Na (Group 1) and Ar (Group 18) have completely different outer electron counts.',
          'Li (Group 1) and Ne (Group 18) are in the same row, not the same column.',
          null
        ],
        explain: '**F and Cl** are both in Group 17 (halogens), so they have the same outer-electron count and react similarly.'
      },
      {
        type: 'mc',
        skill: atPeriodic,
        stem: 'Potassium (`K`, a metal) transfers an electron to bromine (`Br`, a nonmetal) to form solid potassium bromide (`KBr`). Which statement best describes `KBr`?',
        choices: [
          'It is a physical mixture held together by covalent sharing.',
          'It is an element held together by neutrons.',
          'It is an ionic compound formed by electron transfer.',
          'It is a noble gas mixture.'
        ],
        answer: 2,
        hint: 'A metal transferring electrons to a nonmetal forms charged ions that bond.',
        coach: [
          'K and Br are chemically bonded in a fixed formula, and electrons were transferred, not shared.',
          'KBr contains two different elements chemically combined.',
          null,
          'Neither K nor Br is a noble gas, and KBr is a single compound.'
        ],
        explain: 'Electron transfer from a metal (`K`) to a nonmetal (`Br`) produces oppositely charged ions (`K⁺` and `Br⁻`) that form an **ionic compound**.'
      },
      {
        type: 'mc',
        skill: atIsotopes,
        followUp: true,
        stem: 'Nitrogen-14 (`7 protons, 7 neutrons`) and Nitrogen-15 (`7 protons, 8 neutrons`) are two forms of nitrogen. Why are both still nitrogen?',
        choices: [
          'They have the same mass number.',
          'They have the same number of neutrons.',
          'They always have the same half-life.',
          'They have the same number of protons (7).'
        ],
        answer: 3,
        hint: 'Which particle defines an element’s identity?',
        coach: [
          'Their mass numbers differ (14 vs. 15).',
          'Nitrogen-14 has 7 neutrons while Nitrogen-15 has 8.',
          'Different isotopes of the same element can have very different nuclear stability.',
          null
        ],
        explain: 'Both isotopes have **7 protons** (atomic number 7), which defines the element nitrogen.'
      },
      {
        type: 'fill',
        skill: atIsotopes,
        stimulus: decayChartX,
        stem: 'Using the Sample X decay curve, how many grams of Sample X remain after 16 hours?',
        answer: [10],
        hint: 'Read the height of the last point at 16 h on the horizontal axis.',
        explain: 'At 16 hours (4 half-lives of 4 hours each), **10 g** of Sample X remain: 160 → 80 → 40 → 20 → 10.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: atStructure,
        stem: 'An atom of sulfur has 16 protons, 16 neutrons, and 18 electrons. What is its mass number?',
        answer: [32],
        hint: 'Add only the particles located in the nucleus.',
        explain: 'Mass number = protons + neutrons = 16 + 16 = **32**.'
      },
      {
        type: 'mc',
        skill: atStructure,
        stem: 'A magnesium atom (12 protons, 12 electrons) loses 2 electrons to form a magnesium ion. What is the ion’s charge?',
        choices: ['−2', '+2', '0', '+10'],
        answer: 1,
        hint: 'Losing 2 negative electrons leaves 12 protons and 10 electrons.',
        coach: [
          'Gaining 2 electrons gives −2; here the atom loses 2 electrons.',
          null,
          'A neutral atom has 12 electrons, not 10.',
          '10 is the remaining electron count, not the net charge (12 − 10).'
        ],
        explain: 'With 12 protons (+) and 10 electrons (−), the net charge is 12 − 10 = **+2**.'
      },
      {
        type: 'mc',
        skill: atPeriodic,
        stem: 'Why does krypton (Group 18) rarely form chemical compounds with other elements?',
        choices: [
          'Its outer electron shell is already full.',
          'It has no protons in its nucleus.',
          'It is a metal that only forms mixtures.',
          'It is in Period 1 with only 1 electron.'
        ],
        answer: 0,
        hint: 'Check what all Group 18 noble gases have in common.',
        coach: [
          null,
          'Every element has protons; krypton has 36 protons.',
          'Group 18 elements are nonmetal noble gases, not metals.',
          'Period 1 contains only hydrogen and helium.'
        ],
        explain: 'Group 18 noble gases like krypton have a **full outer electron shell**, so they do not readily gain, lose, or share electrons.'
      },
      {
        type: 'dropdown',
        skill: atPeriodic,
        stem: 'When two nonmetals like carbon and oxygen share electrons to form CO₂, they form a [[0]] bond, making CO₂ a [[1]].',
        blanks: [
          { options: ['ionic', 'covalent'], answer: 1 },
          { options: ['mixture', 'compound', 'pure element'], answer: 1 }
        ],
        hint: 'Sharing electrons between nonmetals differs from transferring electrons, and bonded elements form a fixed formula.',
        explain: 'Nonmetals that share electrons form a **covalent** bond, and two chemically bonded elements in a fixed ratio form a **compound**.'
      },
      {
        type: 'mc',
        skill: atIsotopes,
        stimulus: decayChartY,
        stem: 'Using the Practice Data for Sample Y, what is the half-life of Sample Y?',
        choices: ['3 days', '6 days', '12 days', '60 days'],
        answer: 1,
        hint: 'Find how many days it takes for 120 g to drop to half (60 g).',
        coach: [
          'At 3 days the sample has not yet dropped to half of 120 g.',
          null,
          'By 12 days the sample has halved twice (120 → 60 → 30 g).',
          '60 g is the remaining mass at 6 days, not the time.'
        ],
        explain: 'Sample Y drops from 120 g to 60 g in **6 days**, and from 60 g to 30 g in the next 6 days, so its half-life is 6 days.'
      },
      {
        type: 'fill',
        skill: atIsotopes,
        stem: 'A 200 g sample of an isotope has a half-life of 5 years. How many grams remain after 15 years?',
        answer: [25],
        hint: 'First divide 15 years by 5 years to find how many times you cut 200 g in half.',
        explain: '15 ÷ 5 = 3 half-lives. Halving 3 times: 200 → 100 → 50 → **25 g**.'
      }
    ],
    keyPoints: [
      'Atomic number = protons (identifies the element); mass number = protons + neutrons; ion charge = protons − electrons.',
      'Periodic table rows (periods) show electron shells; columns (groups) show similar reactivity, with Group 18 noble gases unreactive.',
      'Ionic bonds transfer electrons (metal + nonmetal); covalent bonds share electrons (nonmetals).',
      'Half-life cuts the *remaining* radioactive mass in half each interval—it never subtracts the same fixed gram amount.'
    ]
  });

  // =========================================================================
  // Lesson 2: s-matter — States and Properties of Matter (15m)
  // =========================================================================
  const mtDensity = 'Distinguish mass from weight and calculate density';
  const mtStates = 'Interpret particle motion and heating curves';
  const mtChanges = 'Classify physical vs. chemical changes and gas pressure';

  const densityTable = [
    '| Practice Sample | Mass (g) | Volume (cm³) | Density (g/cm³) |',
    '|---|---:|---:|---:|',
    '| Sample A | 54 | 20 | 2.70 |',
    '| Sample B | 18 | 24 | 0.75 |',
    '| Sample C | 40 | 40 | 1.00 |'
  ].join('\n');

  const phaseChangesTable = [
    '| Phase Change | State Transition | Thermal Energy | Everyday Example |',
    '|---|---|---|---|',
    '| **Melting** | Solid → Liquid | Absorbed (endothermic) | Ice cube turning into puddle |',
    '| **Freezing** | Liquid → Solid | Released (exothermic) | Water turning to ice in freezer |',
    '| **Vaporization** *(boiling & evaporation)* | Liquid → Gas | Absorbed (endothermic) | Boiling pot; puddle evaporating below boiling point |',
    '| **Condensation** | Gas → Liquid | Released (exothermic) | Fog or water droplets on a cold bottle |',
    '| **Sublimation** | Solid → Gas directly | Absorbed (endothermic) | Dry ice (solid CO₂) turning straight into gas |',
    '| **Deposition** | Gas → Solid directly | Released (exothermic) | Water vapor forming frost on a freezing windshield |'
  ].join('\n');

  L({
    id: 's-matter',
    guided: true,
    objectives: [
      'Contrast mass and weight and calculate density using mass and water displacement',
      'Explain particle motion down to absolute zero, name all six phase changes, and read heating curves and Temperature–Pressure phase diagrams',
      'Distinguish physical from chemical changes and apply Boyle’s Law (P₁V₁ = P₂V₂) at constant temperature'
    ],
    examples: {
      [mtDensity]: 'Mass, weight, and density',
      [mtStates]: 'States of matter and heating curves',
      [mtChanges]: 'Physical vs. chemical changes and gas behavior'
    },
    body: `
      **Quick check** · A graduated cylinder holds 40 mL of water. When you drop in a metal bolt, the water level rises to 55 mL. What is the volume of the bolt?

      :::solution Check the displacement
      55 mL − 40 mL = **15 mL** (which equals 15 cm³). The bolt pushes aside a volume of water equal to its own volume.
      :::

      You put a pot of ice cubes on a hot stove. As the ice melts into liquid water, you hold a thermometer in the ice-water slush and notice the temperature stays stuck at 0 °C even though the burner is on high. Why doesn't the temperature climb while the ice is melting?

      :::solution Predict why temperature pauses
      While ice melts, heat energy goes into breaking the rigid bonds holding solid water molecules together rather than making the molecules move faster yet. We will read this exact pattern on a heating curve below.
      :::

      ## Mass, weight, and density

      **Mass** is the amount of matter in an object (measured in grams or kilograms), and it stays the same everywhere in the universe. **Weight** is the pull of gravity on that mass (measured in newtons or pounds), so your weight drops on the Moon even though your mass does not change.

      **Density** (d = m ÷ V) measures how tightly mass is packed into a given volume. Because water has a density of 1.0 g/cm³, objects denser than 1.0 g/cm³ sink in water while less dense objects float. Even **ice** (0.92 g/cm³) floats on liquid water (1.00 g/cm³) because freezing arranges water molecules into an open hexagonal pattern with more empty space between them.

      ${densityTable}

      :::example Using mass and volume to predict floating
      Sample A has mass 54 g and volume 20 cm³: d = 54 ÷ 20 = 2.70 g/cm³ (greater than 1.0, so it sinks). Sample B has mass 18 g and volume 24 cm³: d = 18 ÷ 24 = 0.75 g/cm³ (less than 1.0, so it floats).
      :::

      {{check:0}}

      ## States of matter and heating curves

      Now that you see how particle spacing controls density, what changes when matter shifts between solid, liquid, and gas? All matter is made of moving particles, and **temperature** measures their average kinetic energy (motion). Cooling slows particles until the lowest theoretical limit—**absolute zero (0 K, equal to −273.15 °C)**—where particle thermal motion reaches its minimum.
      - **Solid**: particles vibrate tightly in fixed positions (definite shape and volume).
      - **Liquid**: particles slide past one another (definite volume, takes container's shape).
      - **Gas**: particles move fast and spread far apart (fills container's shape and volume).

      Whenever two objects touch, **heat always flows from the warmer object to the cooler one**—never "cold" flowing inward. Six named **phase changes** shift matter between these states (note that **vaporization** includes both *boiling* throughout a liquid at the boiling point and slow *evaporation* at the surface below the boiling point):

      ${phaseChangesTable}

      As a solid is heated, a **heating curve** tracks its temperature over time. During **melting** and **boiling**, the curve stays **flat** because added heat goes into breaking attractions between particles instead of raising temperature.

      ${heatCurveM}

      ### Reading a phase diagram (Temperature vs. Pressure)

      Heating curves vary temperature at one steady pressure, whereas a **phase diagram** plots both **Temperature** (horizontal axis) and **Pressure** (vertical axis) to show which state of matter is stable under any pair of conditions.

      ${phaseDiagramSvg}

      - Follow the **boundaries** (melting, boiling, and sublimation lines) to see where two states coexist during a change.
      - At the **triple point**, all three states (**solid, liquid, and gas**) coexist in equilibrium. Below triple-point pressure, heating a solid crosses directly into gas (**sublimation**) without forming any liquid.
      - Above the **critical point**, liquid and gas properties merge into a single fluid so further heating no longer creates a distinct boiling boundary.

      If you watch the video, listen for what happens to particle motion during a flat plateau versus a rising slope.

      {{video}}

      {{check:1}}

      {{check:2}}

      {{check:4}}

      {{check:5}}

      ## Physical vs. chemical changes and gas behavior

      Phase changes like melting and boiling are **physical changes**: they alter form or state without forming a new substance. A **chemical change** rearranges atoms into new substances with new properties (such as rusting iron, burning wood, or baking a cake—look for color shifts, gas bubbles from a reaction, or a new odor).

      For a trapped gas at **constant temperature**, **Boyle's Law** states that pressure and volume are **inversely related**: **P₁ × V₁ = P₂ × V₂**. Squeezing a syringe to half its volume packs particles into half the space, so they hit the walls twice as often and **double the pressure**.

      :::example Applying Boyle’s Law (P₁V₁ = P₂V₂)
      A sealed piston holds **6.0 L** of air at **2.0 atm** and constant temperature. If pushed down to **3.0 L**, what is the new pressure?
      - Set up: **2.0 atm × 6.0 L = P₂ × 3.0 L**
      - Solve: **12.0 = 3.0 × P₂**, so **P₂ = 12.0 ÷ 3.0 = 4.0 atm** (halving volume doubled pressure!).
      :::

      {{check:3}}

      Look back at our opening pot of ice at 0 °C. Just like the flat 0 °C plateau on Substance M's heating curve, the stove's heat goes into unlocking rigid solid bonds until all the ice turns to liquid water—only then does the thermometer begin climbing again.
    `,
    checks: [
      {
        type: 'fill',
        skill: mtDensity,
        stem: 'A rock with a mass of 48 g is dropped into 30 mL of water, raising the water level to 46 mL. What is the rock’s density in g/cm³? (1 mL = 1 cm³)',
        answer: [3],
        suffix: 'g/cm³',
        hint: 'First subtract 30 mL from 46 mL to get the rock’s volume, then divide mass by volume.',
        explain: 'Volume = 46 − 30 = 16 cm³. Density = 48 g ÷ 16 cm³ = **3 g/cm³**.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stimulus: heatCurveM,
        contextInLesson: true,
        stem: 'On the heating curve for Substance M, what is happening between minute 8 and minute 10?',
        choices: [
          'The burner turned off so heat stopped entering.',
          'The gas is cooling back down into a liquid.',
          'The solid is melting into a liquid at 80 °C.',
          'The liquid is boiling at 80 °C into a gas.'
        ],
        answer: 3,
        hint: 'Notice there is already a lower flat plateau at 0 °C for melting.',
        coach: [
          'The heat source stays on the whole time; temperature holds flat for a different reason.',
          'Cooling would lower the temperature over time rather than holding steady while heated.',
          'Melting occurred at the first flat plateau (0 °C, minutes 2–4).',
          null
        ],
        explain: 'The second flat plateau (80 °C, minutes 8–10) is **boiling**: added heat breaks liquid attractions to form gas without raising temperature.'
      },
      {
        type: 'dropdown',
        skill: mtStates,
        stem: 'When you drop ice cubes into warm tea, thermal energy flows from the [[0]] to the [[1]].',
        blanks: [
          { options: ['ice cubes', 'warm tea'], answer: 1 },
          { options: ['ice cubes', 'warm tea'], answer: 0 }
        ],
        hint: 'Heat always moves from the higher-temperature object to the lower-temperature object.',
        explain: 'Thermal energy always flows from warmer to cooler matter—from the **warm tea** into the **ice cubes**.'
      },
      {
        type: 'drag',
        skill: mtChanges,
        stem: 'Sort each process as a physical change or a chemical change.',
        items: ['Boiling liquid water into steam', 'Iron nail rusting in rain', 'Dissolving salt into soup', 'Burning wood in a campfire'],
        targets: [
          { label: 'Physical change', answer: [0, 2] },
          { label: 'Chemical change', answer: [1, 3] }
        ],
        hint: 'Ask whether the molecules themselves stayed the same (H₂O, NaCl) or turned into brand-new substances.',
        explain: 'Boiling water and dissolving salt keep the original substances intact (physical). Rusting and burning create new substances (chemical).'
      },
      {
        type: 'drag',
        skill: mtStates,
        stem: 'Match each phase-change example to its correct name.',
        items: [
          'Solid dry ice turning directly into CO₂ gas without melting into liquid',
          'Water vapor in freezing air turning directly into ice frost on glass',
          'A puddle drying slowly on a warm sidewalk below 100 °C',
          'Steam droplets forming on a cool bathroom mirror'
        ],
        targets: [
          { label: 'Sublimation', answer: [0] },
          { label: 'Deposition', answer: [1] },
          { label: 'Evaporation (vaporization)', answer: [2] },
          { label: 'Condensation', answer: [3] }
        ],
        hint: 'Solid → gas = sublimation; gas → solid = deposition; liquid → gas below boiling = evaporation; gas → liquid = condensation.',
        explain: 'Dry ice skipping liquid is **sublimation**; vapor turning straight into frost is **deposition**; surface drying below boiling is **evaporation**; vapor cooling into liquid droplets is **condensation**.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stimulus: phaseDiagramSvg,
        contextInLesson: true,
        stem: 'Using the phase diagram, what is special about the **triple point**, and what happens when a solid is warmed at a very low pressure *below* the triple point?',
        choices: [
          'Only gas exists at the triple point; warming a solid below it freezes it.',
          'Solid, liquid, and gas coexist at the triple point; warming below it causes sublimation (solid → gas).',
          'Liquid and gas merge into one fluid at the triple point; warming below it produces boiling.',
          'The triple point always sits at absolute zero (0 K).'
        ],
        answer: 1,
        hint: 'Look at which three regions touch the triple-point dot, and trace a horizontal line below that dot from left to right.',
        coach: [
          'All three phase boundaries meet at the triple point, and warming adds heat toward gas.',
          null,
          'Liquid and gas merge above the *critical point*, not the triple point.',
          'Absolute zero (0 K / −273.15 °C) is the lowest possible temperature, far below typical triple points.'
        ],
        explain: 'At the **triple point**, solid, liquid, and gas coexist in equilibrium. Below triple-point pressure, heating crosses directly from solid to gas (**sublimation**).'
      }
    ],
    quiz: [
      {
        type: 'mc',
        skill: mtDensity,
        followUp: true,
        stem: 'An astronaut brings a 60 kg tool chest from Earth to the Moon, where gravity is about one-sixth as strong. What happens to the tool chest’s mass and weight?',
        choices: [
          'Both mass and weight stay the same.',
          'Mass drops to 10 kg, and weight stays the same.',
          'Mass stays 60 kg, and weight drops to about one-sixth.',
          'Both mass and weight drop to one-sixth.'
        ],
        answer: 2,
        hint: 'Which property measures the amount of matter inside the chest rather than gravity’s pull?',
        coach: [
          'Weight depends on gravity, which is weaker on the Moon.',
          'Mass does not change when gravity weakens.',
          null,
          'Only gravity’s pull changes on the Moon; the amount of matter stays identical.'
        ],
        explain: '**Mass** (60 kg) measures the amount of matter and stays constant anywhere; **weight** depends on gravity, so it drops to one-sixth on the Moon.'
      },
      {
        type: 'mc',
        skill: mtDensity,
        stem: 'Why does solid ice float on liquid water while most solids sink in their own liquid?',
        choices: [
          'Ice is less dense than liquid water due to open spacing.',
          'Water loses part of its total mass once it freezes.',
          'Liquid water pushes ice up because ice has no oxygen.',
          'Cold solid objects always float above warmer liquids.'
        ],
        answer: 0,
        hint: 'Compare the density of solid ice (0.92 g/cm³) with liquid water (1.00 g/cm³).',
        coach: [
          null,
          'Freezing does not destroy mass.',
          'Ice is still H₂O and contains both hydrogen and oxygen.',
          'Most cold solids sink in warmer liquid; water is unusual because of its open crystal spacing.'
        ],
        explain: 'Water molecules expand slightly into an open crystal structure when frozen, giving ice a **lower density** (0.92 g/cm³) than liquid water (1.00 g/cm³).'
      },
      {
        type: 'mc',
        skill: mtStates,
        followUp: true,
        stimulus: heatCurveQ,
        prediction: 'Before looking at the choices, find the two temperatures where Substance Q pauses while being heated.',
        predictionHint: 'Look for the flat horizontal segments on the graph.',
        stem: 'Based on the heating curve for Substance Q, at what temperature is Substance Q completely liquid from minute 6 to minute 12?',
        choices: [
          'Between −10 °C and 15 °C',
          'Between 15 °C and 95 °C',
          'Above 95 °C only',
          'Only at 15 °C'
        ],
        answer: 1,
        hint: 'Liquid warming happens on the upward slope *between* the melting plateau and the boiling plateau.',
        coach: [
          'Below 15 °C, Substance Q is still warming up as a solid.',
          null,
          'At 95 °C the liquid starts boiling into gas.',
          'At 15 °C (minutes 3–6), solid and liquid coexist during melting.'
        ],
        explain: 'Substance Q finishes melting at minute 6 (15 °C) and begins boiling at minute 12 (95 °C), so it warms as a liquid between **15 °C and 95 °C**.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stem: 'In which state of matter do particles move fastest and spread out to fill the entire volume of any container?',
        choices: ['Solid', 'Liquid', 'Crystal', 'Gas'],
        answer: 3,
        hint: 'Think of air inside a balloon or room.',
        coach: [
          'Solid particles vibrate in fixed spots and keep a set shape.',
          'Liquid particles slide past each other but stay packed together at a fixed volume.',
          'A crystal is a type of solid with repeating particle rows.',
          null
        ],
        explain: '**Gas** particles have enough energy to break free of each other, moving rapidly and expanding to fill any container.'
      },
      {
        type: 'mc',
        skill: mtChanges,
        followUp: true,
        stem: 'A sealed cylinder of air at constant temperature is compressed from 6 liters down to 2 liters. What happens to the air pressure inside?',
        choices: [
          'It drops to one-third.',
          'It stays unchanged.',
          'It triples (3 times greater).',
          'It drops to zero.'
        ],
        answer: 2,
        hint: 'At constant temperature, volume and pressure change in opposite directions.',
        coach: [
          'Squeezing gas into a smaller space makes particles hit the walls more often, not less.',
          'Changing volume changes how often particles strike the walls.',
          null,
          'Gas particles are still colliding with the cylinder walls.'
        ],
        explain: 'Cutting volume to one-third (6 L → 2 L) at constant temperature causes particles to hit the walls **3 times more often**, tripling the pressure.'
      },
      {
        type: 'fill',
        skill: mtChanges,
        stem: 'A baker mixes flour, yeast, and water, then bakes bread in an oven, producing a firm loaf with a new aroma. Is baking bread a physical or chemical change? (Type one word.)',
        answer: ['chemical'],
        hint: 'Ask whether the baked loaf can simply be cooled back into raw flour and water.',
        explain: 'Baking forms new substances with new properties and odors, so it is a **chemical** change.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stimulus: phaseDiagramSvg,
        stem: 'Looking at the Temperature–Pressure phase diagram, suppose a gas sample sits just below the **boiling curve** at medium temperature. If you keep the temperature constant and **raise the pressure sharply** upward into the middle region, what phase change occurs?',
        choices: [
          'Melting (solid → liquid)',
          'Sublimation (solid → gas)',
          'Condensation (gas → liquid)',
          'Deposition (gas → solid)'
        ],
        answer: 2,
        hint: 'Trace straight upward from the Gas region across the orange boiling/condensation curve into the Liquid region.',
        coach: [
          'Melting moves left-to-right across the blue boundary from solid into liquid.',
          'Sublimation crosses from solid into gas at low pressure.',
          null,
          'Deposition goes directly from gas into solid at low temperatures.'
        ],
        explain: 'Increasing pressure at constant moderate temperature pushes the sample upward across the boundary from **Gas** to **Liquid**, causing **condensation**.'
      },
      {
        type: 'fill',
        skill: mtChanges,
        stem: 'Using **Boyle’s Law (`P₁ × V₁ = P₂ × V₂`)**, a sealed tank holds **8.0 L** of nitrogen gas at **1.5 atm** and constant temperature. If a piston compresses the gas to **2.0 L**, what is the new pressure in atm?',
        answer: [6],
        suffix: 'atm',
        hint: 'Plug into `1.5 × 8.0 = P₂ × 2.0`, then divide by 2.0.',
        explain: 'By Boyle’s Law, `1.5 × 8.0 = 12.0 = P₂ × 2.0`, so `P₂ = 12.0 ÷ 2.0 =` **6 atm**.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: mtDensity,
        stem: 'A wooden block has a mass of 36 g and a volume of 60 cm³. What is its density in g/cm³?',
        answer: [0.6],
        suffix: 'g/cm³',
        hint: 'Divide mass by volume.',
        explain: 'Density = 36 g ÷ 60 cm³ = **0.6 g/cm³** (less than 1.0, so it floats in water).'
      },
      {
        type: 'mc',
        skill: mtDensity,
        stem: 'A metal bar has a mass of 80 g on Earth. If it is taken to a planet with twice Earth’s gravity, what happens to its mass?',
        choices: ['It doubles to 160 g.', 'It drops to 40 g.', 'It stays 80 g.', 'It becomes 0 g.'],
        answer: 2,
        hint: 'Remember the difference between mass and weight.',
        coach: [
          'Weight doubles when gravity doubles, but mass measures how much matter is present.',
          'Stronger gravity never removes matter from an object.',
          null,
          'Gravity pulls on matter; it does not eliminate mass.'
        ],
        explain: 'Mass depends only on the amount of matter, so it **stays 80 g** regardless of gravity.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stimulus: heatCurveQ,
        stem: 'What is the melting point of Substance Q on the graph?',
        choices: ['−10 °C', '15 °C', '55 °C', '95 °C'],
        answer: 1,
        hint: 'Find the temperature of the *first* flat plateau where solid turns to liquid.',
        coach: [
          '−10 °C is simply the starting temperature of the solid.',
          null,
          '55 °C is on the rising slope while the liquid warms.',
          '95 °C is the second plateau (the boiling point).'
        ],
        explain: 'The first horizontal plateau occurs at **15 °C** (minutes 3–6), marking Substance Q’s melting point.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stem: 'When you step onto cold bathroom tile barefoot, your feet feel cold. Which statement correctly describes heat flow?',
        choices: [
          'Coldness travels from the tile into your feet.',
          'Heat flows from the cooler tile into your warmer feet.',
          'No thermal energy moves between your feet and the tile.',
          'Heat flows from your warmer feet into the cooler tile.'
        ],
        answer: 3,
        hint: 'Thermal energy always moves spontaneously from higher temperature to lower temperature.',
        coach: [
          '“Cold” is simply the absence of thermal energy—it does not flow as a substance.',
          'Heat moves from warmer objects to cooler ones, not the reverse.',
          'Feeling cold means your feet are losing thermal energy.',
          null
        ],
        explain: 'Your feet are warmer than the tile, so **heat flows from your feet into the tile**.'
      },
      {
        type: 'mc',
        skill: mtChanges,
        stem: 'Which observation is the strongest clue that a chemical change occurred rather than a physical change?',
        choices: [
          'Ice cubes melt into liquid puddles in warm sun.',
          'Sugar disappears when stirred into a cup of tea.',
          'Two clear liquids form a yellow solid and gas.',
          'A copper wire is bent into a tight circular coil.'
        ],
        answer: 2,
        hint: 'Look for a brand-new substance forming.',
        coach: [
          'Melting is a state change; the water is still H₂O.',
          'Dissolved sugar can be recovered by evaporating the water.',
          null,
          'Bending changes shape only, not the copper atoms or bonds.'
        ],
        explain: 'A sudden color change with a new solid (precipitate) and gas bubbles indicates **new substances** formed—a chemical change.'
      },
      {
        type: 'dropdown',
        skill: mtChanges,
        stem: 'At constant temperature, expanding a gas piston from 2 L to 8 L [[0]] the volume by 4 times and [[1]] the pressure to one-fourth.',
        blanks: [
          { options: ['increases', 'decreases'], answer: 0 },
          { options: ['increases', 'decreases'], answer: 1 }
        ],
        hint: 'Pressure and volume move in opposite directions when temperature is held steady.',
        explain: 'Increasing volume by 4× gives gas particles 4× more room, so collisions per area drop and pressure **decreases** to one-fourth.'
      },
      {
        type: 'mc',
        skill: mtStates,
        stem: 'Which statement accurately describes **absolute zero** (`0 K` / `−273.15 °C`) and **deposition**?',
        choices: [
          'Absolute zero is where water freezes; deposition turns solid dry ice into gas.',
          'Absolute zero equals 0 °C; deposition is liquid boiling throughout a pot.',
          'Temperatures can easily drop 50 K below absolute zero inside freezers.',
          'Absolute zero = minimum thermal motion; deposition = gas straight to solid.'
        ],
        answer: 3,
        hint: 'Separate absolute zero (`0 K = −273.15 °C`) from sublimation (solid → gas) and deposition (gas → solid).',
        coach: [
          'Water freezes at 0 °C (273.15 K), and solid-to-gas is sublimation.',
          '0 K equals −273.15 °C, and boiling is liquid-to-gas vaporization.',
          '0 K is the absolute minimum limit; temperatures cannot go negative on the Kelvin scale.',
          null
        ],
        explain: '**Absolute zero (0 K / −273.15 °C)** is the lowest theoretical temperature (minimum thermal motion), and **deposition** changes gas directly into a solid.'
      },
      {
        type: 'mc',
        skill: mtChanges,
        stem: 'By **Boyle’s Law (`P₁V₁ = P₂V₂`)**, a diver’s underwater air bubble starts at **4.0 atm** and **3.0 L** deep underwater. As it rises at constant temperature to a shallower depth where pressure is **2.0 atm**, what is its new volume?',
        choices: [
          '1.5 L',
          '6.0 L',
          '12.0 L',
          '2.7 L'
        ],
        answer: 1,
        hint: 'Use `4.0 × 3.0 = 2.0 × V₂`—cutting pressure in half doubles the volume.',
        coach: [
          'Lowering pressure lets a gas bubble *expand*, not shrink.',
          null,
          '12.0 is `4.0 × 3.0` before dividing by `2.0 atm`.',
          'Check `12 ÷ 2`: cutting pressure in half doubles `3.0 L`.'
        ],
        explain: '`4.0 × 3.0 = 2.0 × V₂`, so `V₂ = 12.0 ÷ 2.0 =` **6.0 L** (halving pressure doubles volume).'
      }
    ],
    keyPoints: [
      'Mass stays constant everywhere; weight changes with gravity. Density = mass ÷ volume (water = 1.0 g/cm³; ice floats at 0.92 g/cm³).',
      'Absolute zero (0 K / −273.15 °C) is minimum thermal motion; the six phase changes are melting, freezing, vaporization (boiling/evaporation), condensation, sublimation, and deposition.',
      'Heating curves stay flat during phase changes; phase diagrams map solid, liquid, and gas by temperature and pressure, meeting at the triple point and ending liquid/gas distinction at the critical point.',
      'Heat flows warmer → cooler; by Boyle’s Law (P₁V₁ = P₂V₂) at constant temperature, pressure and volume vary inversely.'
    ]
  });

  // =========================================================================
  // Lesson 3: s-reactions — Chemical Reactions and Equations (20m)
  // =========================================================================
  const rxMass = 'Apply conservation of mass and count atoms';
  const rxBalance = 'Balance chemical equations and classify reaction types';
  const rxEnergy = 'Compare reaction energy diagrams and reaction rates';

  const massTable = [
    '| Practice Setup (Baking Soda + Vinegar) | Starting Mass | Ending Mass | Observation |',
    '|---|---:|---:|---|',
    '| Trial 1: Open beaker | 120.0 g | 116.0 g | Fizzing gas escapes into room |',
    '| Trial 2: Sealed flask with balloon | 120.0 g | 120.0 g | Balloon inflates; nothing escapes |'
  ].join('\n');

  L({
    id: 's-reactions',
    guided: true,
    objectives: [
      'Apply conservation of mass in open and closed systems and count atoms using coefficients and subscripts',
      'Balance chemical equations using coefficients only and classify major reaction types',
      'Distinguish exothermic from endothermic diagrams, identify factors that speed up reactions, and interpret reversible reactions (⇆) and chemical equilibrium'
    ],
    examples: {
      [rxMass]: 'Conservation of mass and counting atoms',
      [rxBalance]: 'Balancing equations and reaction types',
      [rxEnergy]: 'Reaction energy and reaction speed'
    },
    body: `
      **Quick check** · In the chemical notation 3 CO₂, how many oxygen (O) atoms are present in total?

      :::solution Check the atom count
      3 × 2 = **6 oxygen atoms** (plus 3 carbon atoms). Multiply the front coefficient by each subscript.
      :::

      You stir baking soda into vinegar inside an open beaker on a digital scale. Bubbles fizz vigorously, and once the fizzing stops, the scale reads 4.0 grams less than when you started. Did the chemical reaction destroy 4.0 grams of matter?

      :::solution Predict where the mass went
      No—matter cannot be created or destroyed in a chemical reaction. The missing 4.0 grams escaped into the air as carbon dioxide gas. Let’s check the sealed-flask evidence below.
      :::

      ## Conservation of mass and counting atoms

      In a chemical reaction, starting substances (**reactants**) rearrange their atoms to form new substances (**products**). The **Law of Conservation of Mass** states that total mass stays identical before and after a reaction because the exact same atoms are still present—just reconnected.

      ${massTable}

      Trial 1 looks lighter only because gas left the open beaker; Trial 2 traps the gas inside the balloon and proves all 120.0 g remain. To verify conservation of mass in a chemical equation, you must count atoms accurately using two numbers:
      - **Subscript** (small lower number, like the 2 in H₂O): tells how many atoms are bonded inside *one* molecule.
      - **Coefficient** (large front number, like the 2 in 2 H₂O): tells how many *molecules* you have, so it multiplies **every** atom in that formula.

      :::example Counting atoms in 2 H₂O and 2 Fe₂O₃
      - In 2 H₂O: Hydrogen = 2 × 2 = **4 H atoms**; Oxygen = 2 × 1 = **2 O atoms** (no subscript means 1).
      - In 2 Fe₂O₃: Iron = 2 × 2 = **4 Fe atoms**; Oxygen = 2 × 3 = **6 O atoms**.
      :::

      {{check:0}}

      {{check:1}}

      ## Balancing equations and reaction types

      Now that you can count atoms on both sides of an arrow, how do you fix an equation that has unequal atom counts? A **balanced chemical equation** has the exact same count of each element on the reactant side and product side.

      **Golden rule:** Balance by changing **coefficients only** (numbers in front). Never change a subscript, because changing a subscript changes the actual chemical identity (turning H₂O water into H₂O₂ hydrogen peroxide!).

      :::example Balancing hydrogen + oxygen → water
      Unbalanced: H₂ + O₂ → H₂O (Left has 2 H, 2 O; Right has 2 H, only 1 O).
      1. Put 2 in front of H₂O to get 2 O on the right: H₂ + O₂ → 2 H₂O (Right now has 4 H, 2 O).
      2. Put 2 in front of H₂ so the left also has 4 H: **2 H₂ + O₂ → 2 H₂O**. Both sides now have 4 H and 2 O.
      :::

      Most GED reactions fit one of four patterns:
      - **Synthesis**: two or more simpler substances combine (A + B → AB).
      - **Decomposition**: one compound breaks apart (AB → A + B).
      - **Single displacement**: one element swaps into a compound (A + BC → AC + B).
      - **Double displacement**: two compounds trade partners (AB + CD → AD + CB).

      If you watch the video, listen for why changing subscripts is never allowed when balancing.

      {{video}}

      {{check:2}}

      {{check:3}}

      ## Reaction energy and reaction speed

      Every reaction also absorbs or releases energy. **Activation energy (Ea)** is the minimum energy "hill" reactants must climb to break old bonds and get started. Once the reaction finishes:
      - **Exothermic reactions** release net heat, so products sit **lower** in energy than reactants (warm surroundings, like burning fuel).
      - **Endothermic reactions** absorb net heat, so products sit **higher** in energy than reactants (cool surroundings, like a cold pack).

      ${energyDiagram}

      Four changes speed up a reaction by causing particles to collide more often or more forcefully: raising **temperature**, increasing **concentration**, increasing **surface area** (crushing solids into powder), or adding a **catalyst** (such as a biological **enzyme**), which speeds a reaction by **lowering activation energy (Ea)** without being consumed.

      ### Reversible reactions and chemical equilibrium

      Many reactions do not run only one way from left to right. A **reversible reaction**—written with a double arrow (**⇆**)—can proceed both **forward** (reactants forming products) and **backward** (products breaking back into reactants), as in ammonia synthesis (**N₂ + 3 H₂ ⇆ 2 NH₃**) or dissolved carbonic acid inside a sealed soda bottle (**H₂CO₃ ⇆ H₂O + CO₂**).

      In a closed container, **chemical equilibrium** occurs when the **forward reaction rate equals the reverse reaction rate**. Equilibrium is *dynamic*—both reactions keep running simultaneously at equal speeds, so overall amounts of reactants and products stay **constant** (not necessarily equal to one another!).

      :::example Checking a sealed soda bottle at equilibrium
      Inside a capped bottle of sparkling water (**H₂CO₃ ⇆ H₂O + CO₂**), carbonic acid breaks down into water and CO₂ gas at the exact same rate that CO₂ recombines into carbonic acid. Even though fizzing looks paused, both reactions keep running at **equal rates**, holding gas pressure steady until you unscrew the cap.
      :::

      {{check:4}}

      {{check:5}}

      Look back at our opening beaker on the scale. Even though the open beaker dropped from 120.0 g to 116.0 g, conservation of mass still held true: those 4.0 g of carbon and oxygen atoms simply drifted away as CO₂ gas.
    `,
    checks: [
      {
        type: 'fill',
        skill: rxMass,
        stem: 'How many total oxygen (`O`) atoms are represented by `3 H₂SO₄`?',
        answer: [12],
        hint: 'Multiply the front coefficient (3) by oxygen’s subscript (4).',
        explain: 'Each `H₂SO₄` unit has 4 oxygen atoms, so 3 units have 3 × 4 = **12 oxygen atoms**.'
      },
      {
        type: 'mc',
        skill: rxMass,
        stimulus: massTable,
        contextInLesson: true,
        stem: 'In Trial 1, the open beaker ended 4.0 g lighter than it started. What does comparing Trial 1 and Trial 2 show?',
        choices: [
          '4.0 g of matter was destroyed in Trial 1.',
          'The digital scale broke during Trial 1.',
          '4.0 g of gas escaped from the open beaker.',
          'Baking soda disappears only in open beakers.'
        ],
        answer: 2,
        hint: 'Look at the starting and ending masses in Trial 2 when the balloon seals the flask.',
        coach: [
          'Chemical reactions rearrange atoms; they do not destroy matter.',
          'The identical scale measured 120.0 g before and after in Trial 2.',
          null,
          'Both trials ran the same reaction; only trapping the gas changed.'
        ],
        explain: 'Trial 2 kept the 4.0 g of `CO₂` gas inside the balloon and stayed at 120.0 g, proving **mass was conserved** in both trials.'
      },
      {
        type: 'dropdown',
        skill: rxBalance,
        stem: 'To balance `N₂ + 3 H₂ → [[0]] NH₃`, put that coefficient in front of NH₃—and never change the subscript `3` in `NH₃` because changing subscripts [[1]].',
        blanks: [
          { options: ['1', '2', '3', '4'], answer: 1 },
          { options: ['changes the temperature', 'creates a different chemical substance', 'destroys neutrons'], answer: 1 }
        ],
        hint: 'Count the 2 nitrogen atoms and 6 hydrogen atoms on the left side.',
        explain: 'A coefficient of **2** gives 2 N and 2 × 3 = 6 H on the right, matching the left. Changing subscripts alters the chemical formula into a different substance.'
      },
      {
        type: 'drag',
        skill: rxBalance,
        stem: 'Match each reaction equation to its reaction type.',
        items: ['2 Na + Cl₂ → 2 NaCl', '2 H₂O₂ → 2 H₂O + O₂', 'Zn + 2 HCl → ZnCl₂ + H₂', 'AgNO₃ + NaCl → AgCl + NaNO₃'],
        targets: [
          { label: 'Synthesis', answer: [0] },
          { label: 'Decomposition', answer: [1] },
          { label: 'Single displacement', answer: [2] },
          { label: 'Double displacement', answer: [3] }
        ],
        hint: 'Look at whether pieces combine, break apart, swap one partner, or swap two partners.',
        explain: 'Na + Cl₂ combines (synthesis); H₂O₂ splits apart (decomposition); Zn replaces H (single displacement); Ag and Na swap partners (double displacement).'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        stimulus: energyDiagram,
        contextInLesson: true,
        stem: 'A student looks at the Endothermic diagram and says, “Because the Ea arrow is large and points up, the peak height is the net heat absorbed by the reaction.” What mistake did the student make?',
        choices: [
          'Net energy absorbed is only the difference between reactants and products, not the height of the peak.',
          'Endothermic reactions actually release heat instead of absorbing it.',
          'Activation energy only exists in exothermic reactions.',
          'Adding a catalyst raises the product level higher than the peak.'
        ],
        answer: 0,
        hint: 'Compare the blue/orange `Ea` arrow (reactants to peak) with the purple `Absorbed` arrow (reactants to products).',
        coach: [
          null,
          'Endothermic reactions absorb net heat, so products sit higher than reactants.',
          'Both exothermic and endothermic reactions require activation energy to begin.',
          'A catalyst lowers the activation energy peak without changing reactant or product energy levels.'
        ],
        explain: 'Activation energy (`Ea`) is the energy hill to reach the peak. Net energy absorbed is the smaller difference between **reactants and products**.'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        stem: 'In a sealed reactor, the reversible reaction `N₂ + 3 H₂ ⇆ 2 NH₃` reaches **chemical equilibrium**. Which statement accurately describes what is happening inside the reactor?',
        choices: [
          'Both the forward and reverse reactions have completely stopped.',
          'The forward reaction and reverse reaction run at equal rates, so amounts stay constant.',
          'There must be an exact 50%–50% equal mass of reactants and products.',
          'All nitrogen and hydrogen have permanently vanished because `⇆` means one-way.'
        ],
        answer: 1,
        hint: 'Think of chemical equilibrium as a two-way street with equal traffic speeds in both directions.',
        coach: [
          'Equilibrium is dynamic—molecular reactions continue in both directions rather than freezing still.',
          null,
          'Constant concentrations do *not* have to be equal to each other; one side can remain larger.',
          'The double arrow `⇆` specifically marks a reversible reaction moving both ways.'
        ],
        explain: 'At **chemical equilibrium**, the **forward and reverse reaction rates are equal**, keeping the concentrations of reactants and products steady while both reactions keep running.'
      }
    ],
    quiz: [
      {
        type: 'fill',
        skill: rxMass,
        followUp: true,
        stem: 'In a sealed jar, 14.0 g of iron reacts completely with 8.0 g of sulfur to form iron sulfide (`FeS`), with no leftover reactants. How many grams of `FeS` are produced?',
        answer: [22],
        suffix: 'g',
        hint: 'In a sealed container, total product mass equals total reactant mass.',
        explain: 'By conservation of mass, 14.0 g + 8.0 g = **22 g** of iron sulfide.'
      },
      {
        type: 'mc',
        skill: rxMass,
        stem: 'How many total atoms (all elements combined) are in `2 NH₃`?',
        choices: ['4 atoms', '6 atoms', '8 atoms', '5 atoms'],
        answer: 2,
        hint: 'Count both nitrogen (N) and hydrogen (H) atoms in one `NH₃` unit, then multiply by 2.',
        coach: [
          '4 is the number of atoms in just one NH₃ molecule.',
          '6 counts only the hydrogen atoms (2 × 3) and leaves out nitrogen.',
          null,
          'Remember to multiply the coefficient 2 by both N (1) and H (3).'
        ],
        explain: 'Each `NH₃` has 1 N + 3 H = 4 atoms. Two molecules have 2 × 4 = **8 atoms** (2 N and 6 H).'
      },
      {
        type: 'mc',
        skill: rxBalance,
        followUp: true,
        stem: 'Which balanced equation correctly follows the Law of Conservation of Mass for burning methane (`CH₄`) in oxygen (`O₂`)?',
        choices: [
          'CH₄ + O₂ → CO₂ + H₂O',
          'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
          'CH₄ + O₂ → CO₂ + H₂O₂',
          '2 CH₄ + 2 O₂ → CO₂ + 2 H₂O'
        ],
        answer: 1,
        hint: 'Check each choice so carbon (1), hydrogen (4), and oxygen (4) match on both sides without changing formulas.',
        coach: [
          'Count oxygen and hydrogen: 2 O on left vs. 3 O on right, and 4 H vs. 2 H.',
          null,
          'Changing H₂O to H₂O₂ alters the subscript and turns water into hydrogen peroxide.',
          'Count carbon: 2 C on the left does not match 1 C on the right.'
        ],
        explain: '`CH₄ + 2 O₂ → CO₂ + 2 H₂O` has **1 C, 4 H, and 4 O** on both sides using valid formulas.'
      },
      {
        type: 'mc',
        skill: rxBalance,
        stem: 'When calcium carbonate (`CaCO₃`) is heated, it breaks down into calcium oxide (`CaO`) and carbon dioxide (`CO₂`). Which type of reaction is this?',
        choices: ['Synthesis', 'Single displacement', 'Double displacement', 'Decomposition'],
        answer: 3,
        hint: 'Count how many reactants you start with and how many products form.',
        coach: [
          'Synthesis combines two or more reactants into one product; here one compound splits apart.',
          'Single displacement needs an element and a compound trading places.',
          'Double displacement needs two compounds swapping partners.',
          null
        ],
        explain: 'One compound (`CaCO₃`) breaking down into two simpler substances (`CaO + CO₂`) is a **decomposition** reaction.'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        followUp: true,
        stimulus: energyDiagram,
        stem: 'If an enzyme (catalyst) is added to the exothermic reaction shown in the diagram, what changes?',
        choices: [
          'The activation energy hill (`Ea`) becomes lower.',
          'The products drop to a lower energy level.',
          'The reaction switches from exothermic to endothermic.',
          'The reactants gain extra energy before colliding.'
        ],
        answer: 0,
        hint: 'Think about how a catalyst speeds up a reaction without changing the starting or ending chemicals.',
        coach: [
          null,
          'Reactant and product energy levels stay fixed; only the pathway changes.',
          'A catalyst cannot turn a heat-releasing reaction into a heat-absorbing one.',
          'Catalysts do not add heat to reactants; they provide an easier path.'
        ],
        explain: 'A catalyst speeds up a reaction by **lowering the activation energy (`Ea`)**, leaving reactant and product levels unchanged.'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        stem: 'Why does crushed sugar dissolve and react faster than a solid sugar cube in the same warm water?',
        choices: [
          'Crushing increases the mass of the sugar.',
          'Crushing lowers the temperature of the water.',
          'Crushing acts as a chemical catalyst.',
          'Crushing increases the surface area exposed for collisions.'
        ],
        answer: 3,
        hint: 'Think about how much of the sugar is touching the water at once.',
        coach: [
          'Breaking a cube into powder keeps total mass the same.',
          'Crushing does not lower water temperature.',
          'Sugar is a reactant here, not a catalyst.',
          null
        ],
        explain: 'Smaller pieces expose much more **surface area**, allowing more particle collisions per second.'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        stem: 'What does the double arrow (`⇆`) mean in the chemical equation `2 NO₂ ⇆ N₂O₄`, and when does that system reach **equilibrium** in a closed flask?',
        choices: [
          'The reaction destroys half its mass; equilibrium occurs when no molecules move.',
          'The arrow means heat must be added continuously from outside.',
          'The reaction is reversible; equilibrium occurs when forward and reverse rates match.',
          'The reaction runs only left-to-right until zero `NO₂` remains.'
        ],
        answer: 2,
        hint: 'Match the two-way arrow `⇆` and remember what becomes equal at chemical equilibrium.',
        coach: [
          'Mass stays conserved and molecules continue reacting dynamically in both directions.',
          'The double arrow indicates reversibility, not heat input.',
          null,
          'A single arrow `→` shows one-way reactions; `⇆` means both directions occur.'
        ],
        explain: 'The **`⇆` arrow** shows a **reversible reaction** where products can turn back into reactants; **equilibrium** is reached when forward and reverse rates become equal.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: rxMass,
        stem: 'A log weighs 5.0 kg before burning in an open fireplace, and the leftover ash weighs only 0.2 kg. Why is the ash much lighter?',
        choices: [
          'Burning permanently destroys 4.8 kg of wood atoms.',
          'Leftover ash atoms weigh less than wood atoms.',
          '4.8 kg of matter escaped as smoke and gases.',
          'Fire converts solid mass into cold room air.'
        ],
        answer: 2,
        hint: 'Remember conservation of mass in an open space.',
        coach: [
          'Atoms cannot be destroyed in a chemical reaction like burning.',
          'Each individual carbon or oxygen atom keeps the same mass.',
          null,
          'Smoke and gases still have mass even when invisible.'
        ],
        explain: 'The missing 4.8 kg left the open fireplace as **gases and smoke**; total mass across wood + oxygen = ash + gases.'
      },
      {
        type: 'fill',
        skill: rxMass,
        stem: 'How many total hydrogen (`H`) atoms are in `4 C₂H₆`?',
        answer: [24],
        hint: 'Multiply the front coefficient (4) by hydrogen’s subscript (6).',
        explain: '4 × 6 = **24 hydrogen atoms**.'
      },
      {
        type: 'fill',
        skill: rxBalance,
        stem: 'What coefficient belongs in front of `O₂` to balance `2 KClO₃ → 2 KCl + [[0]] O₂`?',
        answer: [3],
        hint: 'Count total oxygen atoms on the left: 2 × 3 = 6.',
        explain: 'The left side has 2 × 3 = 6 oxygen atoms, so you need **3** `O₂` molecules (3 × 2 = 6 O) on the right.'
      },
      {
        type: 'mc',
        skill: rxBalance,
        stem: 'In the reaction `Fe + CuSO₄ → FeSO₄ + Cu`, iron replaces copper inside the compound. What type of reaction is this?',
        choices: ['Single displacement', 'Double displacement', 'Decomposition', 'Synthesis'],
        answer: 0,
        hint: 'One free element swaps places with one element inside a compound.',
        coach: [
          null,
          'Double displacement involves two compounds swapping partners.',
          'Decomposition breaks one compound into simpler parts.',
          'Synthesis joins reactants into one single product.'
        ],
        explain: 'One free element (`Fe`) takes the place of another element (`Cu`) in a compound: **single displacement**.'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        stem: 'When you squeeze an instant cold pack, chemicals mix inside and the pack turns icy cold to the touch. What kind of reaction occurs inside?',
        choices: [
          'Exothermic, because it releases heat to your hand',
          'Endothermic, because it absorbs thermal energy from your hand and surroundings',
          'Decomposition, because no energy is involved',
          'Catalytic, because cold packs lower activation energy'
        ],
        answer: 1,
        hint: 'If your hand feels cold, thermal energy is moving out of your hand into the reaction.',
        coach: [
          'An exothermic reaction releases heat and feels warm to your hand.',
          null,
          'All chemical reactions involve energy changes.',
          'Coldness comes from net energy absorption, not from adding a catalyst.'
        ],
        explain: 'The pack feels cold because the **endothermic** reaction absorbs thermal energy from its surroundings.'
      },
      {
        type: 'dropdown',
        skill: rxEnergy,
        stem: 'Storing milk in a cold refrigerator slows spoilage because lower temperature [[0]] particle speed and causes [[1]] effective collisions per second.',
        blanks: [
          { options: ['increases', 'decreases'], answer: 1 },
          { options: ['more', 'fewer'], answer: 1 }
        ],
        hint: 'Think about how temperature affects how fast and how hard molecules collide.',
        explain: 'Cooling **decreases** particle speed, leading to **fewer** energetic collisions per second and a slower chemical reaction.'
      },
      {
        type: 'mc',
        skill: rxEnergy,
        stem: 'A student observes a closed flask containing `H₂ + I₂ ⇆ 2 HI` whose purple color stops changing after 10 minutes, and concludes, “The reaction has completely stopped.” How should you correct this claim?',
        choices: [
          'Purple color only stops changing when all atoms disappear.',
          'The double arrow `⇆` means only the reverse reaction works after 10 minutes.',
          'Adding a catalyst would turn `⇆` into a permanent one-way reaction.',
          'Equilibrium reached: forward and reverse reactions continue at equal rates.'
        ],
        answer: 3,
        hint: 'Ask why color stays constant even when molecules continue reacting forward and backward.',
        coach: [
          'Atoms are conserved; their concentrations stay constant because production equals breakdown.',
          'Both forward and reverse reactions continue at matching speeds.',
          'A catalyst speeds up both forward and reverse directions equally without turning a reversible reaction one-way.',
          null
        ],
        explain: 'Constant color signals **dynamic chemical equilibrium**: both forward and reverse reactions keep running at **equal rates**, holding concentrations steady.'
      }
    ],
    keyPoints: [
      'Conservation of mass always holds: in an open container, “missing” mass is usually escaped gas.',
      'Multiply coefficient × subscript to count atoms; balance equations using coefficients ONLY (never change subscripts).',
      'Activation energy (Ea) is the starting energy hill; exothermic releases net heat (products lower), while endothermic absorbs net heat (products higher).',
      'Higher temperature, higher concentration, greater surface area, and catalysts (which lower Ea) speed up reactions; reversible reactions (⇆) reach equilibrium when forward and reverse rates are equal.'
    ]
  });

  // =========================================================================
  // Lesson 4: s-solutions — Solutions, Acids, and Bases (15m)
  // =========================================================================
  const solConc = 'Identify solutes, solvents, and read solubility curves';
  const solCollig = 'Predict freezing and boiling point changes';
  const solPH = 'Interpret the pH scale and neutralization';

  const mixtureTypesTable = [
    '| Mixture Type | Particle Size & Appearance | Settles on Standing? | Examples |',
    '|---|---|---|---|',
    '| **Solution** | Tiny dissolved ions/molecules; uniform and clear | **No** (passes through paper filters) | Saltwater; solid **alloys** (brass, steel); **air** (N₂ + O₂ gas) |',
    '| **Colloid** | Medium dispersed clusters; often cloudy, scatters light | **No** (stays mixed) | Milk, fog, gelatin |',
    '| **Suspension** | Large visible particles; **heterogeneous** | **Yes** (settles out and can be filtered) | Muddy river water, sand in water, oil-and-vinegar dressing |'
  ].join('\n');

  L({
    id: 's-solutions',
    guided: true,
    objectives: [
      'Distinguish solutes from solvents (including water’s polarity, alloys, air, and suspensions) and interpret solubility curves',
      'Predict how dissolved solutes change a liquid’s freezing and boiling points',
      'Read the 0–14 pH scale and predict the products of neutralization'
    ],
    examples: {
      [solConc]: 'Solutions and solubility curves',
      [solCollig]: 'How dissolved solutes change freezing and boiling points',
      [solPH]: 'Acids, bases, and neutralization'
    },
    body: `
      **Quick check** · You dissolve 12 grams of salt completely into 100 grams of water. What is the total mass of the saltwater solution?

      :::solution Check the total mass
      12 g + 100 g = **112 g**. Dissolving mixes particles evenly without changing total mass.
      :::

      Why do road crews spread salt on icy sidewalks in winter, and why do drivers pour antifreeze into car radiators to prevent both winter freezing and summer boil-overs?

      :::solution Predict how dissolved substances act
      Dissolved particles get in the way when water tries to freeze into solid ice or escape as steam, which lowers the freezing point and raises the boiling point. We will check both effects below.
      :::

      ## Solutions and solubility curves

      A **solution** is a uniform (homogeneous) mixture made of two parts: the **solute** (the smaller amount that gets dissolved) and the **solvent** (the substance doing the dissolving). Water is called the **universal solvent** because each bent H₂O molecule has **polarity**—a slightly negative oxygen end and slightly positive hydrogen ends—letting water pull apart and dissolve ionic compounds (like table salt, Na⁺ and Cl⁻) and polar molecules (like sugar), while leaving **nonpolar** substances like oil separate.

      Solutions are not always liquids! Solid metal mixtures melted and cooled together form **alloys**—such as **brass** (copper + zinc) and **steel** (iron + carbon)—and gas mixtures like **air** (~78% nitrogen solvent with oxygen and other gases dissolved evenly) are also true solutions. By contrast, a **suspension** is a heterogeneous mixture (such as muddy creek water) whose large undissolved particles eventually **settle to the bottom** unless stirred.

      ${mixtureTypesTable}

      How much solute can dissolve in 100 g of water depends on temperature. A **solubility curve** shows the maximum amount that can dissolve (**saturated**):
      - **On the line**: **saturated** (holds the maximum dissolved solute at that temperature).
      - **Below the line**: **unsaturated** (more solute can still dissolve).
      - **Above the line**: any extra solute settles undissolved at the bottom.

      ${solubilityChart}

      :::example Reading a curve and intersection
      At 40 °C, Salt A and Salt B intersect at **50 g per 100 g of water**, meaning both have the same solubility there. If you stir **60 g of Salt B** into 100 g of water at 40 °C, only 50 g can dissolve, leaving 60 − 50 = **10 g undissolved** at the bottom. At 20 °C, Salt A holds 40 g, so stirring 25 g of Salt A into 100 g of water at 20 °C gives an **unsaturated** solution.
      :::

      {{check:0}}

      {{check:4}}

      {{check:5}}

      ## How dissolved solutes change freezing and boiling points

      Once solute particles spread throughout a liquid solvent, they do more than change taste or color—they change the temperatures where the liquid freezes and boils. Solute particles interfere with water molecules lining up into solid ice crystals, so the mixture must get colder before it freezes (**freezing-point depression**). They also occupy space near the surface, making it harder for water molecules to escape as vapor, so the mixture must get hotter before it boils (**boiling-point elevation**).

      If you watch the video, listen for why adding salt or antifreeze pushes freezing down and boiling up at the same time.

      {{video}}

      {{check:1}}

      ## Acids, bases, and neutralization

      Many water solutions are either **acids** or **bases**. The **pH scale** runs from **0 to 14** to measure how acidic or basic a solution is:
      - **pH < 7 is acidic**: **lower pH means a stronger acid** (pH 1 is much more acidic than pH 5).
      - **pH = 7 is neutral** (pure water).
      - **pH > 7 is basic (alkaline)**: higher pH means a stronger base (pH 13 is stronger than pH 9).

      ${phScale}

      When an acid and a base mix in balanced amounts, they undergo **neutralization** (acid + base → salt + water), shifting the pH toward **7**. For example, baking soda (a base) neutralizes spilled battery acid, and antacid tablets neutralize excess stomach acid.

      :::example Comparing acid strength and neutralizing
      Lemon juice has pH 2 and black coffee has pH 5. Because **lower pH means stronger acid**, lemon juice is much more acidic than coffee. Adding a weak base like baking soda (pH 9) to lemon juice neutralizes part of the acid, moving the pH upward toward 7 and forming water plus a salt.
      :::

      {{check:2}}

      {{check:3}}

      Look back at our opening question about road salt and radiator antifreeze. Both work for the same reason: dissolved solute particles widen water’s liquid range by **lowering its freezing point** below 0 °C and **raising its boiling point** above 100 °C.
    `,
    checks: [
      {
        type: 'fill',
        skill: solConc,
        stimulus: solubilityChart,
        contextInLesson: true,
        stem: 'You stir 80 g of Salt A into 100 g of water at 60 °C. Using the solubility curve, how many grams of Salt A stay undissolved at the bottom?',
        answer: [20],
        suffix: 'g',
        hint: 'Read the maximum solubility of Salt A (solid blue line) at 60 °C, then subtract from 80 g.',
        explain: 'At 60 °C, 100 g of water dissolves at most 60 g of Salt A, so 80 − 60 = **20 g** stay undissolved.'
      },
      {
        type: 'mc',
        skill: solCollig,
        stem: 'A cook adds a large spoonful of salt to a pot of pure water before boiling pasta. Compared to pure water, how do the freezing and boiling points of the saltwater change?',
        choices: [
          'Freezing point rises; boiling point drops.',
          'Both freezing point and boiling point stay unchanged.',
          'Both freezing point and boiling point rise.',
          'Freezing point drops; boiling point rises.'
        ],
        answer: 3,
        hint: 'Remember that dissolved solutes widen the temperature range where water stays liquid.',
        coach: [
          'You reversed both directions—salting roads lowers freezing, not raises it.',
          'Dissolved solute particles interfere with both crystal formation and boiling.',
          'Saltwater freezes at a lower temperature than 0 °C, not a higher one.',
          null
        ],
        explain: 'Dissolved salt **lowers the freezing point** (below 0 °C) and **raises the boiling point** (above 100 °C).'
      },
      {
        type: 'mc',
        skill: solPH,
        stimulus: phScale,
        contextInLesson: true,
        stem: 'Vinegar has a pH of 3 and tomato juice has a pH of 4. Which is the stronger acid, and why?',
        choices: [
          'Tomato juice, because 4 is higher than 3.',
          'Vinegar, because lower pH values below 7 indicate stronger acidity.',
          'Neither is an acid because both are below 7.',
          'Both have the same acidity because both are under 7.'
        ],
        answer: 1,
        hint: 'Check which direction on the acidic side (0 to 7) moves further from neutral 7.',
        coach: [
          'Higher pH numbers move closer to neutral (7), making an acid weaker, not stronger.',
          null,
          'Values below 7 are acidic; neutral is 7 and basic is above 7.',
          'Every step on the pH scale represents a tenfold change in acidity.'
        ],
        explain: 'On the acidic side (0–7), **lower pH means stronger acidity**, so **vinegar (pH 3)** is stronger than tomato juice (pH 4).'
      },
      {
        type: 'dropdown',
        skill: solPH,
        stem: 'When hydrochloric acid reacts completely with sodium hydroxide base, the neutralization reaction produces [[0]] and [[1]].',
        blanks: [
          { options: ['a stronger acid', 'a salt', 'carbon dioxide'], answer: 1 },
          { options: ['hydrogen gas', 'water', 'bleach'], answer: 1 }
        ],
        hint: 'Recall the general pattern: acid + base → ? + ?',
        explain: 'Neutralization follows `acid + base → salt + water`, forming **a salt** (NaCl here) and **water**.'
      },
      {
        type: 'drag',
        skill: solConc,
        stem: 'Classify each mixture as a **Solution**, **Colloid**, or **Suspension**.',
        items: [
          'Brass (uniform solid alloy of copper and zinc)',
          'Clean dry air (uniform gas mixture of N₂, O₂, and Ar)',
          'Milk (cloudy dispersed droplets that do not settle out)',
          'Muddy pond water (silt settles to the bottom on standing)'
        ],
        targets: [
          { label: 'Solution (solid or gas)', answer: [0, 1] },
          { label: 'Colloid', answer: [2] },
          { label: 'Suspension', answer: [3] }
        ],
        hint: 'Solutions can be uniform solids (alloys) or gases (air); colloids stay suspended without settling; suspensions settle out over time.',
        explain: '**Brass** (solid alloy) and **air** (gas mixture) are uniform **solutions**; **milk** is a **colloid**; **muddy water** settles on standing as a **suspension**.'
      },
      {
        type: 'mc',
        skill: solConc,
        stem: 'Why is water often called the **universal solvent**, and why does table salt dissolve in water while cooking oil floats in a separate layer?',
        choices: [
          'Water has pH 14, which melts solid salt and oil into gases.',
          'Cooking oil is a solid alloy made of iron and carbon.',
          'Water is polar (+ and − ends) and attracts ions, while oil is nonpolar.',
          'Water molecules are completely nonpolar and repel charged ions.'
        ],
        answer: 2,
        hint: 'Connect water’s bent shape and partial charges (**polarity**) to charged salt ions (`Na⁺`, `Cl⁻`) vs. uncharged nonpolar oil.',
        coach: [
          'Pure water is neutral (pH 7), and dissolving is a physical process rather than melting into gas.',
          'Steel is an iron–carbon alloy; cooking oil is a nonpolar liquid.',
          null,
          'Water is strongly polar, which is exactly why it attracts charged ions and polar sugars.'
        ],
        explain: 'Water’s **polarity** gives it slight positive and negative ends that pull apart charged ions and polar molecules—earning its title **universal solvent**—while nonpolar oil does not mix.'
      }
    ],
    quiz: [
      {
        type: 'mc',
        skill: solConc,
        followUp: true,
        stem: 'To make sports drink, a runner stirs 20 g of drink powder into 500 g of water until the powder disappears completely. Which statement is correct?',
        choices: [
          'Powder is the solute and water is the solvent.',
          'Water is the solute and powder is the solvent.',
          'Both water and powder are solvents.',
          'The mixture is not a solution because the powder is solid.'
        ],
        answer: 0,
        hint: 'Which substance is dissolved, and which larger substance does the dissolving?',
        coach: [
          null,
          'You swapped the two terms: the liquid present in larger amount is the solvent.',
          'Only one substance does the dissolving here; the other is dissolved.',
          'Solids dissolved evenly in a liquid form a true solution.'
        ],
        explain: 'The **powder is the solute** (gets dissolved) and **water is the solvent** (does the dissolving).'
      },
      {
        type: 'mc',
        skill: solConc,
        stimulus: solubilityChart,
        stem: 'At what temperature can 100 g of water dissolve *more* Salt B than Salt A?',
        choices: [
          'At 0 °C',
          'At 20 °C',
          'At 40 °C',
          'At 60 °C'
        ],
        answer: 3,
        hint: 'Find where the dashed orange line (Salt B) sits *above* the solid blue line (Salt A).',
        coach: [
          'At 0 °C, Salt A (30 g) is above Salt B (15 g).',
          'At 20 °C, Salt A (40 g) is still above Salt B (30 g).',
          'At 40 °C, the two curves cross at exactly 50 g each.',
          null
        ],
        explain: 'Past the 40 °C intersection, the dashed Salt B curve climbs above Salt A—at **60 °C**, Salt B dissolves 75 g compared to 60 g for Salt A.'
      },
      {
        type: 'mc',
        skill: solCollig,
        followUp: true,
        stem: 'Why can pure water freeze in a car radiator at 0 °C, while a 50/50 mixture of antifreeze and water stays liquid at −30 °C?',
        choices: [
          'Antifreeze lowers the freezing point of the solution.',
          'Antifreeze turns water into a gas inside the radiator.',
          'Antifreeze removes all heat from the engine.',
          'Antifreeze raises the freezing point above 0 °C.'
        ],
        answer: 0,
        hint: 'Think about how dissolved solutes affect crystal formation.',
        coach: [
          null,
          'Radiator coolant remains liquid at −30 °C; it does not turn into gas.',
          'Antifreeze changes the phase-change temperatures; it does not destroy heat.',
          'Raising the freezing point would make it freeze *sooner*, above 0 °C.'
        ],
        explain: 'Dissolved antifreeze interferes with ice-crystal formation, **lowering the freezing point** well below 0 °C.'
      },
      {
        type: 'mc',
        skill: solCollig,
        stem: 'Two identical pots sit on identical burners: Pot 1 holds pure water, and Pot 2 holds concentrated sugar water. Which pot must reach a higher temperature to boil?',
        choices: [
          'Pot 1 (pure water)',
          'Pot 2 will freeze instead of boiling',
          'Both boil at exactly 100 °C',
          'Pot 2 (sugar water)'
        ],
        answer: 3,
        hint: 'Does a dissolved solute raise or lower the boiling point?',
        coach: [
          'Pure water boils at 100 °C; dissolved sugar makes boiling require more energy.',
          'Heating on a burner adds thermal energy, leading to boiling rather than freezing.',
          'Dissolved solutes elevate the boiling point above 100 °C.',
          null
        ],
        explain: 'Dissolved sugar particles hinder water molecules from escaping as vapor, so **Pot 2 (sugar water)** has a higher boiling point.'
      },
      {
        type: 'mc',
        skill: solPH,
        followUp: true,
        stimulus: phScale,
        stem: 'A garden soil test reads pH 5 (too acidic for vegetables). What should the gardener add to neutralize the soil toward pH 7?',
        choices: [
          'Lemon juice (pH 2)',
          'Pure water only (pH 7)',
          'Crushed limestone or wood ash (a mild base)',
          'Battery acid (pH 1)'
        ],
        answer: 2,
        hint: 'To neutralize an acid, mix it with the opposite type of substance.',
        coach: [
          'Adding pH 2 lemon juice would make the soil even more acidic.',
          'Neutral water dilutes slightly but does not chemically neutralize strong soil acids.',
          null,
          'Adding a strong acid pushes pH lower, away from 7.'
        ],
        explain: 'To neutralize acidic soil (pH 5) toward 7, add a **base** such as crushed limestone.'
      },
      {
        type: 'fill',
        skill: solPH,
        stem: 'What pH value represents a completely neutral solution like pure water?',
        answer: [7],
        hint: 'It sits exactly halfway between 0 and 14.',
        explain: 'A pH of **7** is neutral (neither acidic nor basic).'
      },
      {
        type: 'mc',
        skill: solConc,
        stem: 'A bottle of salad dressing separates into vinegar and herbs at the bottom unless shaken, whereas a bronze bell is a uniform solid mixture of copper and tin that never separates. How should each be classified?',
        choices: [
          'Salad dressing is a true solution; bronze is a suspension.',
          'Both are colloids because neither is pure water.',
          'Salad dressing is a suspension; bronze is a solid alloy solution.',
          'Neither is a mixture because alloys are single elements.'
        ],
        answer: 2,
        hint: 'Check which mixture settles out on standing (heterogeneous) and which solid metal mixture stays uniform.',
        coach: [
          'You swapped them: mixtures whose particles settle out are suspensions, while uniform metal mixes are solid alloy solutions.',
          'Colloids do not settle on standing, unlike unshaken salad dressing.',
          null,
          'Bronze combines two elements (copper and tin) physically into an alloy, not a single element.'
        ],
        explain: 'Unshaken salad dressing settles out into layers as a **suspension**, whereas bronze is a uniform solid metal **solution (alloy)**.'
      },
      {
        type: 'mc',
        skill: solConc,
        stem: 'In a lab, clean room air contains roughly 78% nitrogen, 21% oxygen, and 1% argon mixed uniformly as gases. Which substance is the **solvent** in air, and why?',
        choices: [
          'Oxygen, because living organisms breathe it in',
          'Nitrogen, because it is the component present in the largest amount',
          'Argon, because noble gases dissolve all other gases',
          'Air has no solvent because only liquids can be solutions'
        ],
        answer: 1,
        hint: 'In any solution (solid, liquid, or gas), the component present in the greatest amount is the solvent.',
        coach: [
          'Being biologically useful does not make oxygen the solvent—oxygen (21%) is dissolved in the larger gas.',
          null,
          'Argon makes up only 1% of air, making it a minor solute.',
          'Solutions can be gases (air) or solids (alloys) as well as liquids.'
        ],
        explain: 'Air is a gas **solution**; **nitrogen (78%)** is present in the largest amount, making it the **solvent** while oxygen and argon are solutes.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: solConc,
        stimulus: solubilityChart,
        stem: 'At 20 °C, a student dissolves 30 g of Salt A into 100 g of water. Using the solubility curve, how should this solution be classified?',
        choices: [
          'Saturated, because 30 g is on the Salt A line',
          'Unsaturated, because Salt A can hold up to 40 g at 20 °C',
          'Supersaturated, because Salt B is at 30 g',
          'Undissolved, because 20 °C is too cold for any salt'
        ],
        answer: 1,
        hint: 'Compare 30 g to the solid blue Salt A curve at 20 °C.',
        coach: [
          'At 20 °C, 30 g sits *below* the solid blue Salt A curve (40 g).',
          null,
          'Read the solid blue Salt A curve, not the dashed Salt B curve.',
          'The curve shows up to 40 g of Salt A dissolves at 20 °C.'
        ],
        explain: 'At 20 °C, Salt A can hold 40 g, so 30 g sits below the curve and forms an **unsaturated** solution.'
      },
      {
        type: 'fill',
        skill: solConc,
        stem: 'You dissolve 15 g of potassium nitrate into 85 g of water. What is the total mass of the solution in grams?',
        answer: [100],
        suffix: 'g',
        hint: 'Add the mass of the solute and the mass of the solvent.',
        explain: 'Total solution mass = 15 g solute + 85 g solvent = **100 g**.'
      },
      {
        type: 'mc',
        skill: solCollig,
        stem: 'In winter, why does sprinkling calcium chloride on an icy driveway help melt the ice at −5 °C?',
        choices: [
          'It lowers the freezing point of water below −5 °C.',
          'It raises the freezing point of water to +5 °C.',
          'It turns liquid water into solid ice.',
          'It neutralizes the acid in snow.'
        ],
        answer: 0,
        hint: 'At −5 °C, pure water is frozen, so melting requires a freezing point *below* −5 °C.',
        coach: [
          null,
          'Raising the freezing point would keep the driveway frozen even at warmer temperatures.',
          'De-icer is meant to melt solid ice into liquid water.',
          'De-icing is a colligative freezing-point effect, not acid–base neutralization.'
        ],
        explain: 'Dissolved salt **lowers the freezing point** of water below the air temperature (−5 °C), causing the ice to melt.'
      },
      {
        type: 'dropdown',
        skill: solCollig,
        stem: 'Adding dissolved salt to pure water [[0]] its freezing point and [[1]] its boiling point.',
        blanks: [
          { options: ['lowers', 'raises'], answer: 0 },
          { options: ['lowers', 'raises'], answer: 1 }
        ],
        hint: 'Remember: solutes widen water’s liquid temperature range in both directions.',
        explain: 'Dissolved solutes **lower** the freezing point (freezing-point depression) and **raise** the boiling point (boiling-point elevation).'
      },
      {
        type: 'mc',
        skill: solPH,
        stem: 'Four household liquids have the following pH values: Drain cleaner (14), Milk (6.5), Hand soap (9), Stomach acid (1.5). Which is the strongest base?',
        choices: ['Stomach acid (1.5)', 'Milk (6.5)', 'Hand soap (9)', 'Drain cleaner (14)'],
        answer: 3,
        hint: 'Bases sit above 7, and higher numbers mean stronger bases.',
        coach: [
          '1.5 is far below 7, making it a very strong acid, not a base.',
          '6.5 is just below 7, making milk slightly acidic.',
          '9 is weakly basic, while 14 is at the very top of the basic scale.',
          null
        ],
        explain: 'Bases have pH > 7, and strength increases up to 14, so **drain cleaner (pH 14)** is the strongest base.'
      },
      {
        type: 'mc',
        skill: solPH,
        stem: 'A student accidentally splashes weak acid on a lab counter and adds baking soda solution until the fizzing stops and pH strips read 7. What happened?',
        choices: [
          'Neutralization produced water and a salt.',
          'The acid became stronger because baking soda was added.',
          'The baking soda turned into pure acid.',
          'The pH dropped from 7 to 1.'
        ],
        answer: 0,
        hint: 'Check what occurs when an acid and a base react to reach pH 7.',
        coach: [
          null,
          'Reaching pH 7 means the acid was neutralized, not strengthened.',
          'Baking soda is a base that reacts with acid to form neutral products.',
          'Neutralizing an acid raises its pH toward 7 rather than dropping it to 1.'
        ],
        explain: 'Mixing an acid with a base (baking soda) caused **neutralization**, forming water and a salt at pH 7.'
      },
      {
        type: 'mc',
        skill: solConc,
        stem: 'A student stirs fine chalk dust into a beaker of water. At first the liquid looks cloudy white, and 20 minutes later white chalk powder rests at the bottom with clear water above. What kind of mixture is this?',
        choices: [
          'A suspension, because large undissolved particles settle out over time',
          'A true solution, because chalk dissolved evenly like salt',
          'An alloy, because chalk is a solid',
          'A strong base with pH 1'
        ],
        answer: 0,
        hint: 'Notice the key clue: particles settle to the bottom when left standing.',
        coach: [
          null,
          'True solutions stay uniformly mixed forever and never settle to the bottom.',
          'Alloys are uniform solid metal mixtures like steel or brass.',
          'pH 1 is a strong acid, and settling behavior identifies the mixture type.'
        ],
        explain: 'Heterogeneous mixtures whose large particles **settle out on standing** (like chalk dust or mud in water) are **suspensions**.'
      },
      {
        type: 'mc',
        skill: solConc,
        stem: 'Why does **sugar** dissolve rapidly in water (the universal solvent) while **stainless steel** (iron, chromium, and nickel melted together) is also classified as a solution?',
        choices: [
          'Sugar is nonpolar like water; steel dissolves in ocean water.',
          'Both sugar water and steel settle into layers after 10 minutes.',
          'Only liquids can act as solvents, so steel is a suspension.',
          'Water’s polarity dissolves sugar; steel is a solid alloy solution.'
        ],
        answer: 3,
        hint: 'Connect water’s polarity with polar sugar, and recall what solid metal mixtures are called.',
        coach: [
          'Water is polar, which is why it dissolves polar sugar rather than nonpolar oil.',
          'Neither a true liquid solution nor a solid alloy settles out on standing.',
          'Solid alloys and gas mixtures like air are genuine non-liquid solutions.',
          null
        ],
        explain: 'Water dissolves polar sugar thanks to **molecular polarity**, and **steel** is a uniform **solid alloy solution**.'
      }
    ],
    keyPoints: [
      'The solute dissolves into the larger solvent; water is the universal solvent due to polarity; solid alloys (brass, steel) and air are non-liquid solutions, while suspensions settle out.',
      'On a solubility curve, points on the line are saturated, below are unsaturated, and above leave extra solid.',
      'Dissolved solutes widen water’s liquid range: they lower the freezing point and raise the boiling point.',
      'On the 0–14 pH scale, < 7 is acidic (lower = stronger acid), 7 is neutral, > 7 is basic (higher = stronger base), and acid + base → salt + water.'
    ]
  });

  // =========================================================================
  // Lesson 5: s-energy — Energy and Heat (20m)
  // =========================================================================
  const enMech = 'Compare and calculate kinetic and potential energy';
  const enTrans = 'Trace energy transformations and conservation';
  const enHeat = 'Identify heat transfer methods and compare specific heat';

  const specHeatTable = [
    '| Practice Material | Specific Heat Capacity (J / g·°C) |',
    '|---|---:|',
    '| Water | 4.18 |',
    '| Aluminum | 0.90 |',
    '| Iron | 0.45 |',
    '| Copper | 0.39 |'
  ].join('\n');

  L({
    id: 's-energy',
    guided: true,
    objectives: [
      'Distinguish kinetic and potential energy, calculate kinetic energy, and apply conservation on a track',
      'Trace energy transformations across chemical, thermal, mechanical, and electrical forms',
      'Identify conduction, convection, and radiation and compare temperature change using specific heat capacity'
    ],
    examples: {
      [enMech]: 'Kinetic and potential energy',
      [enTrans]: 'Energy transformations',
      [enHeat]: 'Heat transfer and specific heat capacity'
    },
    body: `
      **Quick check** · Evaluate 0.5 × 4 × 3².

      :::solution Check the exponent first
      Square 3 first: 3² = 9. Then multiply: 0.5 × 4 × 9 = 2 × 9 = **18**.
      :::

      At the beach on a sunny afternoon, the dry sand burns your bare feet while the ocean water feels cool, even though the exact same sunlight shone on both all day. Why does sand warm up so much faster than water?

      :::solution Predict what makes water slow to warm
      Different materials need different amounts of heat energy to raise 1 gram by 1 °C. Water has an unusually high specific heat capacity, so it absorbs lots of heat while warming slowly. Let’s examine the numbers below.
      :::

      ## Kinetic and potential energy

      **Energy** is the ability to do work or cause change, measured in **joules (J)**. Mechanical motion comes from two forms:
      - **Kinetic energy (KE)**: energy of motion, calculated by **KE = 0.5 × m × v²** (m = mass in kg, v = speed in m/s). Because v is squared, doubling speed makes KE **4 times** larger!
      - **Potential energy (PE)**: stored energy due to position or structure—including **gravitational PE** (height), **elastic PE** (stretched spring), and **chemical PE** (food, batteries, fuel).

      In an ideal roller coaster without friction, **total mechanical energy (PE + KE) stays constant**: climbing trades KE for PE, and dropping trades PE back into KE.

      ${coasterSvg}

      :::example Finding KE and trading PE for KE
      A 2 kg cart rolls at 4 m/s: KE = 0.5 × 2 × 4² = 1 × 16 = 16 J. On the roller coaster above, if the car holds **500 J of PE** and **0 J of KE** at the top of hill **A**, then at ground level **B** (PE = 0 J) all 500 J has converted into **KE = 500 J**.
      :::

      {{check:0}}

      {{check:1}}

      ## Energy transformations

      Roller coasters trade PE and KE, but energy also converts between chemical, thermal, light, and electrical forms. By the **Law of Conservation of Energy**, energy is never created or destroyed—only transformed from one form to another (often with some heat spreading to the surroundings).

      For example, a car engine converts **chemical energy** (gasoline) → **thermal energy** (hot gas) → **mechanical energy** (turning wheels). A solar calculator converts **light (radiant) energy** → **electrical energy**.

      If you watch the video, listen for how every energy chain keeps the total energy equal even when some spreads out as heat.

      {{video}}

      {{check:2}}

      ## Heat transfer and specific heat capacity

      **Heat** is thermal energy moving from a warmer object to a cooler one. It travels in three ways:
      - **Conduction**: direct touch between particles (a metal spoon warming in hot soup).
      - **Convection**: circulation of warmer, less dense fluid rising and cooler fluid sinking (boiling water or warm air rising from a vent).
      - **Radiation**: electromagnetic waves traveling even through empty space (sunlight warming Earth or feeling warmth from a campfire across the air).

      **Specific heat capacity (c)** is the heat needed to raise 1 gram of a material by 1 °C. Materials with **high specific heat** warm up and cool down **slowly**, while materials with **low specific heat** change temperature **quickly**.

      ${specHeatTable}

      :::example Comparing water and copper
      Suppose you put equal 100 g samples of water (4.18 J/g·°C) and copper (0.39 J/g·°C) over identical burners for 1 minute. Because copper needs over 10 times less energy per °C, **copper's temperature jumps much higher** while water warms gently.
      :::

      {{check:3}}

      {{check:4}}

      Look back at our opening beach question. Dry sand (like iron or copper) has a low specific heat capacity (~0.8 J/g·°C), so sunlight quickly spikes its surface temperature. Ocean water (4.18 J/g·°C) has more than five times sand’s specific heat, so the same sunlight warms the water only slightly.
    `,
    checks: [
      {
        type: 'fill',
        skill: enMech,
        stem: 'A 4 kg bowling ball rolls down a lane at 5 m/s. What is its kinetic energy (`KE = 0.5 × m × v²`) in joules?',
        answer: [50],
        suffix: 'J',
        hint: 'Square the speed 5 first, then multiply by 0.5 and 4.',
        explain: 'KE = 0.5 × 4 × 5² = 2 × 25 = **50 J**.'
      },
      {
        type: 'mc',
        skill: enMech,
        stimulus: coasterSvg,
        contextInLesson: true,
        stem: 'At which labeled point on the roller coaster are both kinetic energy (`KE`) and potential energy (`PE`) nonzero—meaning the car is moving while still above ground?',
        choices: [
          'Point A only',
          'Point B only',
          'Point C',
          'Nowhere, because PE and KE always peak together'
        ],
        answer: 2,
        hint: 'Point A is paused at max height; Point B is at h = 0 m.',
        coach: [
          'At Point A, all energy is stored as PE and the car starts at KE = 0.',
          'At Point B, height is 0 m so gravitational PE is at its minimum (0).',
          null,
          'PE and KE trade places—when one peaks, the other is at its minimum.'
        ],
        explain: 'At **Point C** (12 m above ground), the car still has height (`PE > 0`) and is already moving (`KE > 0`).'
      },
      {
        type: 'dropdown',
        skill: enTrans,
        stem: 'In a flashlight, the battery stores [[0]] potential energy, which converts into [[1]] energy through the wires and then into light and thermal energy at the bulb.',
        blanks: [
          { options: ['gravitational', 'chemical', 'nuclear'], answer: 1 },
          { options: ['electrical', 'elastic', 'sound'], answer: 0 }
        ],
        hint: 'Think about what type of energy is stored inside battery chemicals and carried by current.',
        explain: 'Batteries store **chemical** potential energy, converting it into **electrical** energy before the bulb emits light and heat.'
      },
      {
        type: 'drag',
        skill: enHeat,
        stem: 'Sort each scenario into the main heat transfer method.',
        items: ['Warm air rising from a floor heater to the ceiling', 'Sunlight crossing space to warm a car roof', 'A cold ice pack warming against your bare skin', 'Hot water circulating in a simmering pot'],
        targets: [
          { label: 'Conduction (direct contact)', answer: [2] },
          { label: 'Convection (fluid circulation)', answer: [0, 3] },
          { label: 'Radiation (EM waves)', answer: [1] }
        ],
        hint: 'Ask whether heat travels by direct touching, moving currents of air/liquid, or invisible waves through space.',
        explain: 'Skin-to-ice-pack is **conduction**; rising air and simmering water currents are **convection**; sunlight across space is **radiation**.'
      },
      {
        type: 'mc',
        skill: enHeat,
        stimulus: specHeatTable,
        contextInLesson: true,
        stem: 'A technician adds the exact same amount of heat to 50 g of aluminum (`0.90`) and 50 g of iron (`0.45`), both starting at 20 °C. Which metal reaches a higher final temperature?',
        choices: [
          'Aluminum, because its specific heat is higher',
          'Iron, because its lower specific heat needs less energy per °C rise',
          'Both reach the exact same temperature because both weigh 50 g',
          'Neither warms up because metals reflect all heat'
        ],
        answer: 1,
        hint: 'Think of specific heat as the “cost” in joules to climb 1 °C.',
        coach: [
          'Higher specific heat means a material resists temperature change and warms *more slowly*.',
          null,
          'Same mass and same heat still give different temperature changes when specific heats differ.',
          'Metals conduct heat well and rise quickly in temperature.'
        ],
        explain: 'Iron’s specific heat (`0.45`) is half aluminum’s (`0.90`), so the same added heat raises **iron’s** temperature twice as many degrees.'
      }
    ],
    quiz: [
      {
        type: 'mc',
        skill: enMech,
        followUp: true,
        stem: 'A cyclist rides down a hill, doubling her speed from 5 m/s to 10 m/s while her mass stays constant. How does her kinetic energy change?',
        choices: [
          'It stays the same.',
          'It doubles (2 times greater).',
          'It quadruples (4 times greater).',
          'It drops by half.'
        ],
        answer: 2,
        hint: 'Check how speed `v` appears in `KE = 0.5 × m × v²`.',
        coach: [
          'Kinetic energy increases whenever speed increases.',
          'Because `v` is squared, doubling speed multiplies KE by `2²`, not 2.',
          null,
          'Faster motion increases kinetic energy.'
        ],
        explain: 'Because `KE = 0.5 × m × v²`, doubling speed multiplies kinetic energy by 2² = **4 times**.'
      },
      {
        type: 'fill',
        skill: enMech,
        stimulus: coasterSvg,
        prediction: 'Before looking at the blank, decide whether total energy (`PE + KE`) at Point C should equal 1,000 J if friction is ignored.',
        predictionHint: 'By energy conservation, total mechanical energy stays constant on an ideal frictionless track.',
        stem: 'Ignoring friction, the coaster car has 1,000 J of potential energy and 0 J of kinetic energy at Point A. At Point C, its potential energy is 600 J. How many joules of kinetic energy does it have at Point C?',
        answer: [400],
        suffix: 'J',
        hint: 'Subtract the remaining PE at Point C from the 1,000 J total.',
        explain: 'Total mechanical energy = 1,000 J. At Point C, `KE = 1,000 − 600 =` **400 J**.'
      },
      {
        type: 'mc',
        skill: enTrans,
        followUp: true,
        stem: 'In a hydroelectric dam, water stored high behind a wall falls through a spinning turbine that turns an electric generator. What is the correct main energy transformation?',
        choices: [
          'Gravitational potential → kinetic (mechanical) → electrical',
          'Chemical → light → gravitational potential',
          'Electrical → thermal → elastic potential',
          'Nuclear → chemical → sound'
        ],
        answer: 0,
        hint: 'Start with water held at a height and end with electricity leaving the power plant.',
        coach: [
          null,
          'A dam does not rely on burning chemical fuels or sunlight.',
          'The dam generates electricity rather than starting with electrical input.',
          'Water falling through a turbine is mechanical motion, not nuclear decay.'
        ],
        explain: 'Water stored at height has **gravitational potential energy**, which becomes **kinetic/mechanical** motion in the turbine and then **electrical** energy.'
      },
      {
        type: 'mc',
        skill: enTrans,
        stem: 'A student notices a car’s brake pads get hot after stopping and claims, “Energy was destroyed when the car stopped.” Why is that claim wrong?',
        choices: [
          'Brakes create new potential energy out of nothing.',
          'Kinetic energy turned into heat in the brakes.',
          'Moving cars carry zero kinetic energy on roads.',
          'Stopping creates extra mass inside rubber tires.'
        ],
        answer: 1,
        hint: 'Where did the energy of motion go when friction heated the brake pads?',
        coach: [
          'Energy is never created from nothing.',
          null,
          'Any moving mass has kinetic energy.',
          'Braking converts motion into heat, not mass.'
        ],
        explain: 'Energy cannot be destroyed; friction transformed the car’s kinetic energy into **thermal energy** in the hot brakes.'
      },
      {
        type: 'mc',
        skill: enHeat,
        followUp: true,
        stem: 'Which heat transfer method can carry thermal energy from the Sun across 150 million kilometers of empty vacuum to Earth?',
        choices: ['Conduction only', 'Convection only', 'Radiation', 'Both conduction and convection'],
        answer: 2,
        hint: 'Conduction and convection both require matter (particles) to collide or circulate.',
        coach: [
          'Conduction needs particles touching one another; empty space has almost no matter.',
          'Convection needs a flowing liquid or gas.',
          null,
          'Empty space lacks a fluid or solid medium for conduction or convection.'
        ],
        explain: '**Radiation** travels as electromagnetic waves and is the only heat-transfer method that works across empty vacuum.'
      },
      {
        type: 'mc',
        skill: enHeat,
        stimulus: specHeatTable,
        stem: 'Why is water (`4.18 J/g·°C`) widely used inside car engine cooling systems instead of pure copper (`0.39 J/g·°C`) or iron (`0.45 J/g·°C`)?',
        choices: [
          'Water heats up and boils off faster than any metal.',
          'Water absorbs a huge amount of heat with only a small temperature rise.',
          'Water cannot conduct thermal energy.',
          'Water has the lowest specific heat capacity in the table.'
        ],
        answer: 1,
        hint: 'Look at how high water’s specific heat value is compared to the other materials.',
        coach: [
          'High specific heat makes water warm slowly, not fast.',
          null,
          'Water carries heat away effectively by absorbing it and circulating.',
          '4.18 is the *highest* specific heat in the table, not the lowest.'
        ],
        explain: 'Water’s very high specific heat (**4.18 J/g·°C**) lets it absorb large amounts of engine heat without overheating quickly.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: enMech,
        stem: 'A 6 kg drone flies at 3 m/s. What is its kinetic energy in joules?',
        answer: [27],
        suffix: 'J',
        hint: 'Use `KE = 0.5 × m × v²`.',
        explain: 'KE = 0.5 × 6 × 3² = 3 × 9 = **27 J**.'
      },
      {
        type: 'mc',
        skill: enMech,
        stem: 'A child swings back and forth on a playground swing. At the highest point of the forward swing (where the child pauses for an instant before swinging back), how do `PE` and `KE` compare?',
        choices: [
          'Both PE and KE are at their maximum.',
          'PE is at its maximum and KE is 0.',
          'KE is at its maximum and PE is 0.',
          'Both PE and KE are 0.'
        ],
        answer: 1,
        hint: 'At the turnaround peak, height is greatest and speed briefly hits zero.',
        coach: [
          'Speed is zero at the turnaround instant, so KE cannot be at its maximum.',
          null,
          'KE peaks at the very bottom of the swing, not the top.',
          'Being high off the ground stores maximum gravitational PE.'
        ],
        explain: 'At the highest turnaround point, height is maximum (**max PE**) and motion briefly stops (**min KE = 0**).'
      },
      {
        type: 'mc',
        skill: enTrans,
        stem: 'A toaster plugs into the wall and heats bread until the elements glow red. Which energy conversion takes place?',
        choices: [
          'Electrical → thermal and light',
          'Chemical → gravitational potential',
          'Thermal → nuclear',
          'Mechanical → chemical'
        ],
        answer: 0,
        hint: 'Start with the wall outlet’s energy and end with heat and glowing coils.',
        coach: [
          null,
          'A wall-plugged toaster uses electrical energy, not stored chemical fuel.',
          'Toasters do not produce nuclear reactions.',
          'The main output is heat and glow, not stored chemical bonds.'
        ],
        explain: 'A toaster converts **electrical** energy into **thermal** (heat) and **light** energy.'
      },
      {
        type: 'dropdown',
        skill: enTrans,
        stem: 'When a green plant performs photosynthesis, it captures [[0]] energy from sunlight and stores it as [[1]] energy in sugar molecules.',
        blanks: [
          { options: ['light (radiant)', 'electrical', 'sound'], answer: 0 },
          { options: ['chemical', 'elastic', 'kinetic'], answer: 0 }
        ],
        hint: 'Sunlight brings radiant energy, and food molecules store energy in chemical bonds.',
        explain: 'Plants convert **light (radiant)** energy into **chemical** energy stored in glucose.'
      },
      {
        type: 'mc',
        skill: enHeat,
        stem: 'A pot handle gets hot while sitting on a stove because metal atoms pass vibrations directly along the handle. Which heat transfer method is this?',
        choices: ['Radiation', 'Convection', 'Conduction', 'Reflection'],
        answer: 2,
        hint: 'Metal atoms are touching inside a solid handle—no fluid is flowing.',
        coach: [
          'Radiation travels through space as waves, not atom-to-atom vibrations inside solid metal.',
          'Convection requires moving liquids or gases.',
          null,
          'Reflection bounces waves off a surface rather than transferring heat through solid metal.'
        ],
        explain: 'Heat moving atom-to-atom through direct contact inside a solid is **conduction**.'
      },
      {
        type: 'mc',
        skill: enHeat,
        stimulus: specHeatTable,
        stem: 'Equal 100 g blocks of copper (`0.39 J/g·°C`) and aluminum (`0.90 J/g·°C`) are both heated to 90 °C and set on a counter. Which block has to release *more* heat energy to cool back down to 25 °C?',
        choices: [
          'Copper, because it cools down faster',
          'Neither releases heat to cooler room air',
          'Both release the exact same joules of heat',
          'Aluminum, because its specific heat is higher'
        ],
        answer: 3,
        hint: 'Materials that absorb more energy per °C to warm up also release more energy per °C when cooling.',
        coach: [
          'Copper has less heat stored per °C, so it cools by releasing fewer joules.',
          'Both 90 °C blocks are warmer than 25 °C air, so heat flows out of both.',
          'Different specific heats mean different amounts of heat per °C change.',
          null
        ],
        explain: 'Because aluminum has a higher specific heat (`0.90` vs `0.39`), it stores—and must release—**more thermal energy** per °C.'
      }
    ],
    keyPoints: [
      'Kinetic energy depends on mass and speed squared (`KE = 0.5 × m × v²`); doubling speed quadruples KE.',
      'On an ideal track or swing, `PE` and `KE` trade places while total mechanical energy stays constant.',
      'Conduction transfers heat by direct touch, convection by fluid circulation, and radiation by EM waves (works in vacuum).',
      'High specific heat capacity (like water at 4.18 J/g·°C) means warming and cooling happen slowly.'
    ]
  });

  // =========================================================================
  // Lesson 6: s-waves — Waves, Sound, and Light (15m)
  // =========================================================================
  const wvParts = 'Identify wave parts, types, and frequency-period relationships';
  const wvEM = 'Compare waves across the electromagnetic spectrum';
  const wvBehav = 'Distinguish reflection and refraction';

  const emTable = [
    '| EM Band (longest λ → shortest λ) | Relative Frequency & Energy | Ionizing? | Common Example |',
    '|---|---|---|---|',
    '| Radio & Microwave | Lowest frequency / lowest energy | No | Broadcast radio, Wi-Fi, microwave oven |',
    '| Infrared & Visible light | Moderate frequency | No | Heat lamps, rainbows, vision |',
    '| Ultraviolet (UV) | High frequency | Borderline / Yes (high UV) | Sunburn, sterilization |',
    '| X-ray & Gamma ray | Highest frequency / highest energy | Yes | Medical X-rays, nuclear decay |'
  ].join('\n');

  L({
    id: 's-waves',
    guided: true,
    objectives: [
      'Measure amplitude and wavelength, distinguish mechanical from EM waves, and relate frequency to period',
      'Order the electromagnetic spectrum by wavelength, frequency, energy, and ionizing risk',
      'Distinguish reflection from refraction in everyday examples'
    ],
    examples: {
      [wvParts]: 'Wave properties and types',
      [wvEM]: 'The electromagnetic spectrum',
      [wvBehav]: 'Reflection and refraction'
    },
    body: `
      **Quick check** · A bicycle wheel spins 5 times in 1 second. How many seconds does 1 single spin take?

      :::solution Check the time per cycle
      1 second ÷ 5 spins = **0.2 seconds** per spin. Frequency (cycles per second) and period (seconds per cycle) are reciprocals.
      :::

      In science-fiction movies, spaceships explode in deep space with a thunderous boom. If a real satellite broke apart in the vacuum of outer space, would an astronaut floating nearby hear that explosion?

      :::solution Predict whether sound travels in space
      No—sound needs matter (air, water, or solid) to vibrate from particle to particle, and space is a near-vacuum. Light from the flash, however, *would* reach the astronaut’s eyes. Let’s see why below.
      :::

      ## Wave properties and types

      A **wave** is a repeating disturbance that **transfers energy without permanently carrying matter forward**—a duck bobbing on ocean ripples moves up and down, not across the ocean with the wave. Waves fall into two main families:
      - **Mechanical waves** (sound, water waves, seismic waves) **require a medium** (solid, liquid, or gas). Sound is a **longitudinal** mechanical wave, meaning particles vibrate back and forth parallel to the wave’s travel.
      - **Electromagnetic (EM) waves** (light, radio, X-rays) are **transverse** waves (vibrating sideways to travel) and **can travel through empty vacuum**.

      ${waveSvg}

      Four measurements describe any wave:
      - **Amplitude (A)**: height from the **rest line to a crest** (or rest line to trough—never trough-to-crest!). Greater amplitude carries more energy (louder sound or brighter light).
      - **Wavelength (λ)**: distance from one crest to the next crest.
      - **Frequency (f)**: number of complete waves passing each second, measured in **hertz (Hz)**.
      - **Period (T)**: time for one wave (T = 1 ÷ f).

      :::example Reading amplitude and period
      On the wave diagram above, the crest sits at +3 cm and the trough sits at −3 cm. A common mistake is subtracting 3 − (−3) = 6 cm, which is double the amplitude. Measuring from the **rest line (0 cm) to the crest (+3 cm)** gives **A = 3 cm**. If 4 waves pass each second (f = 4 Hz), each wave takes T = 1 ÷ 4 = **0.25 seconds**.
      :::

      {{check:0}}

      {{check:1}}

      ## The electromagnetic spectrum

      Light is just one narrow slice of the **electromagnetic (EM) spectrum**. All EM waves travel at the speed of light in vacuum, so **wavelength and frequency move in opposite directions**: **shorter wavelength (λ) means higher frequency (f) and higher photon energy**.

      ${emTable}

      High-frequency waves (**UV, X-rays, and gamma rays**) carry enough energy to knock electrons off atoms (**ionizing radiation**), which is why lead aprons block X-rays and sunscreen blocks UV, while non-ionizing radio and visible waves do not knock electrons off atoms.

      If you watch the video, listen for why shorter wavelengths always mean higher frequency and higher energy.

      {{video}}

      {{check:2}}

      ## Reflection and refraction

      When waves hit a boundary, two everyday behaviors occur: **reflection** happens when a wave **bounces off** a surface (mirrors reflecting light, canyon walls making echoes), while **refraction** happens when a wave **bends because its speed changes** as it enters a new medium (a straw looking bent in a glass of water, or eyeglasses focusing light).

      {{check:3}}

      Look back at our exploding satellite in outer space. Because sound is a mechanical wave, there is no air in space to carry vibrations to the astronaut’s ears—so space is silent. Because light is an EM wave, the flash travels cleanly across the vacuum.
    `,
    checks: [
      {
        type: 'fill',
        skill: wvParts,
        stem: 'An ocean swell moves from a trough 4 m below the flat rest level to a crest 4 m above the rest level. What is the wave’s amplitude in meters?',
        answer: [4],
        suffix: 'm',
        hint: 'Measure from the flat rest line to the crest, not from trough to crest.',
        explain: 'Amplitude is the distance from the rest level to one crest (or trough), which is **4 m** (not 8 m trough-to-crest).'
      },
      {
        type: 'mc',
        skill: wvParts,
        stem: 'A floating cork bobs up and down on water ripples moving across a pond toward the shore. What does the wave carry to the shore?',
        choices: [
          'Both the cork and the pond water travel to shore with the wave.',
          'Energy travels across the pond while the water and cork mostly bob in place.',
          'Only the cork moves to shore while energy stays at the start.',
          'Neither energy nor matter moves in a transverse wave.'
        ],
        answer: 1,
        hint: 'Think about whether waves permanently transport the medium itself.',
        coach: [
          'If all the water moved across the pond with every ripple, the pond would empty onto the shore.',
          null,
          'The wave itself is a pulse of energy traveling outward.',
          'Every wave transfers energy from one place to another.'
        ],
        explain: 'Waves **transfer energy** across the pond without permanently transporting the water or cork forward.'
      },
      {
        type: 'dropdown',
        skill: wvEM,
        stimulus: emTable,
        contextInLesson: true,
        stem: 'Compared with radio waves, X-rays have a [[0]] wavelength, a [[1]] frequency, and carry enough energy to be [[2]].',
        blanks: [
          { options: ['longer', 'shorter'], answer: 1 },
          { options: ['lower', 'higher'], answer: 1 },
          { options: ['non-ionizing', 'ionizing'], answer: 1 }
        ],
        hint: 'Check the EM spectrum table order from radio down to X-rays.',
        explain: 'Moving down the EM table from radio to X-rays gives **shorter** wavelengths, **higher** frequency, and **ionizing** energy.'
      },
      {
        type: 'drag',
        skill: wvBehav,
        stem: 'Sort each observation as reflection or refraction.',
        items: ['Seeing your face in a bathroom mirror', 'A pencil appearing bent at the surface of a water glass', 'Hearing your echo bounce back off a cliff', 'A magnifying lens bending sunlight to a bright spot'],
        targets: [
          { label: 'Reflection', answer: [0, 2] },
          { label: 'Refraction', answer: [1, 3] }
        ],
        hint: 'Ask whether the wave bounced back off a surface or bent while passing into a new material.',
        explain: 'Mirrors and echoes bounce waves back (**reflection**); water and lenses bend light as wave speed changes (**refraction**).'
      }
    ],
    quiz: [
      {
        type: 'fill',
        skill: wvParts,
        followUp: true,
        stem: 'A vibrating guitar string produces sound waves with a frequency of 250 Hz. What is the period (`T = 1 ÷ f`) of one vibration in seconds?',
        answer: [0.004],
        suffix: 's',
        tol: 0.0005,
        hint: 'Divide 1 by the frequency in hertz.',
        explain: 'Period `T = 1 ÷ 250 =` **0.004 s**.'
      },
      {
        type: 'mc',
        skill: wvParts,
        stem: 'Why can astronauts on the Moon talk to each other only through radio headsets, even when standing a few feet apart?',
        choices: [
          'Sound waves are electromagnetic and need wires.',
          'Gravity on the Moon stops all electromagnetic waves.',
          'Radio waves cannot travel in a vacuum, so headsets turn them into sound.',
          'The Moon has no air, so mechanical sound waves have no medium to travel through.'
        ],
        answer: 3,
        hint: 'Compare what mechanical sound waves need versus what radio (EM) waves need.',
        coach: [
          'Sound is a mechanical wave, not electromagnetic, and radio travels wirelessly.',
          'Gravity does not block electromagnetic waves like radio or light.',
          'Radio waves are EM waves and travel easily through vacuum; sound cannot.',
          null
        ],
        explain: 'Sound is a **mechanical wave** that requires air (or another medium). Without an atmosphere on the Moon, astronauts use **radio (EM) waves**.'
      },
      {
        type: 'mc',
        skill: wvEM,
        followUp: true,
        stimulus: emTable,
        stem: 'Which list correctly orders electromagnetic waves from **lowest** energy to **highest** energy?',
        choices: [
          'Gamma ray → Visible light → Microwave → Radio',
          'Radio → Infrared → Ultraviolet → X-ray',
          'Ultraviolet → Visible light → Infrared → Radio',
          'X-ray → Ultraviolet → Visible light → Microwave'
        ],
        answer: 1,
        hint: 'Energy rises as you move from long-wavelength radio toward short-wavelength gamma rays.',
        coach: [
          'This order runs from highest energy (gamma) down to lowest (radio).',
          null,
          'Ultraviolet is higher energy than visible light and radio.',
          'X-rays are higher energy than UV, visible, and microwaves.'
        ],
        explain: 'Energy increases with frequency from **Radio → Infrared → Ultraviolet → X-ray**.'
      },
      {
        type: 'mc',
        skill: wvEM,
        stem: 'If a wave’s wavelength (`λ`) becomes half as long while its speed stays constant, what happens to its frequency (`f`)?',
        choices: [
          'Frequency drops by half.',
          'Frequency stays the same.',
          'Frequency doubles.',
          'Frequency drops to zero.'
        ],
        answer: 2,
        hint: 'Shorter waves mean more wave crests pass a point every second.',
        coach: [
          'Wavelength and frequency move in opposite directions at constant speed.',
          'If speed stays constant, changing wavelength must change frequency.',
          null,
          'Waves still pass the point—only faster per cycle.'
        ],
        explain: 'Because `speed = wavelength × frequency`, cutting wavelength in half **doubles the frequency**.'
      },
      {
        type: 'mc',
        skill: wvBehav,
        followUp: true,
        stem: 'A person standing on a dock looks down at a fish swimming underwater, and the fish appears slightly shifted from its real position. Which wave behavior causes this?',
        choices: [
          'Refraction, because light bends leaving water',
          'Reflection, because water absorbs all light',
          'Longitudinal compression of light in air',
          'Ionization of water molecules near shore'
        ],
        answer: 0,
        hint: 'Light crosses from water into air and changes speed, bending its path.',
        coach: [
          null,
          'You would not see the fish if water absorbed or bounced away all light from below.',
          'Light is a transverse EM wave, not longitudinal.',
          'Visible light is non-ionizing.'
        ],
        explain: 'Light bends (**refracts**) when it crosses from water into air because its speed changes between the two mediums.'
      },
      {
        type: 'mc',
        skill: wvBehav,
        stem: 'Why does a shiny aluminum sunshade keep a parked car cooler than a black dashboard?',
        choices: [
          'The shiny surface refracts sound waves inside the car.',
          'The shiny surface reflects incoming sunlight away before it is absorbed.',
          'Aluminum converts light into mechanical sound waves.',
          'The black dashboard has a longer wavelength than the sunshade.'
        ],
        answer: 1,
        hint: 'Compare bouncing light away versus absorbing it as heat.',
        coach: [
          'Sunlight heats the car via EM radiation, not sound.',
          null,
          'Sunshades reflect light rather than generating sound.',
          'Surfaces do not have wavelengths; light waves do.'
        ],
        explain: 'Shiny surfaces **reflect** radiant light back out through the windshield instead of absorbing it as thermal energy.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: wvParts,
        stimulus: waveSvg,
        stem: 'If the vertical distance from the lowest trough to the highest crest of a wave is 12 cm, what is the wave’s amplitude?',
        choices: ['24 cm', '12 cm', '6 cm', '3 cm'],
        answer: 2,
        hint: 'Trough-to-crest spans two amplitudes (down from rest plus up from rest).',
        coach: [
          'Amplitude is smaller than the trough-to-crest span, not larger.',
          '12 cm is the full trough-to-crest height, which equals `2 × amplitude`.',
          null,
          'Half of 12 cm is 6 cm, not 3 cm.'
        ],
        explain: 'Trough-to-crest equals `2 × amplitude`, so amplitude = 12 ÷ 2 = **6 cm**.'
      },
      {
        type: 'fill',
        skill: wvParts,
        stem: 'A pendulum completes 10 full swings in 20 seconds. What is its frequency in hertz (cycles per second)?',
        answer: [0.5],
        suffix: 'Hz',
        hint: 'Frequency = number of cycles ÷ total seconds.',
        explain: 'Frequency = 10 swings ÷ 20 s = **0.5 Hz**.'
      },
      {
        type: 'mc',
        skill: wvEM,
        stem: 'Why do doctors place a lead apron over a patient’s body during a dental X-ray, even though they do not use one for visible-light photographs?',
        choices: [
          'X-rays are ionizing radiation that can damage cells.',
          'X-rays are mechanical waves that shake bones.',
          'Visible light has a shorter wavelength than X-rays.',
          'Lead absorbs loud sound waves from the machine.'
        ],
        answer: 0,
        hint: 'Check which EM bands carry enough energy to ionize atoms.',
        coach: [
          null,
          'X-rays are electromagnetic waves, not mechanical waves.',
          'X-rays have much shorter wavelengths and higher energy than visible light.',
          'Lead shields against ionizing EM radiation, not sound.'
        ],
        explain: 'X-rays have short wavelengths and high energy, making them **ionizing radiation** that can damage living tissue.'
      },
      {
        type: 'dropdown',
        skill: wvEM,
        stem: 'Moving from infrared light to ultraviolet (UV) light along the EM spectrum, wavelength becomes [[0]] and frequency becomes [[1]].',
        blanks: [
          { options: ['longer', 'shorter'], answer: 1 },
          { options: ['lower', 'higher'], answer: 1 }
        ],
        hint: 'UV carries more energy than infrared and visible light.',
        explain: 'UV has a **shorter** wavelength and **higher** frequency than infrared light.'
      },
      {
        type: 'mc',
        skill: wvBehav,
        stem: 'Eyeglasses correct blurry vision by curving glass or plastic so light rays bend as they pass through into the eye. Which wave behavior is used?',
        choices: ['Refraction', 'Absorption', 'Longitudinal compression', 'Ionization'],
        answer: 0,
        hint: 'Light bends when entering and leaving curved glass because its speed changes.',
        coach: [
          null,
          'Glasses let light pass through to your eye rather than absorbing it.',
          'Light is a transverse EM wave.',
          'Visible light through eyeglasses does not ionize tissue.'
        ],
        explain: 'Curved lenses use **refraction** (bending light as its speed changes) to focus images clearly on the retina.'
      },
      {
        type: 'mc',
        skill: wvBehav,
        stem: 'Ultrasound machines send high-frequency sound pulses into the body and time the echoes that bounce off organs. Which wave behavior creates those returning echoes?',
        choices: ['Refraction', 'Reflection', 'Radiation', 'Conduction'],
        answer: 1,
        hint: 'Sound waves bouncing off an internal boundary behave just like echoes off a wall.',
        coach: [
          'Refraction bends waves continuing forward rather than bouncing echoes back.',
          null,
          'Ultrasound uses mechanical sound waves, not EM radiation.',
          'Conduction refers to heat transfer by contact.'
        ],
        explain: 'Returning echoes happen when waves bounce off a boundary—**reflection**.'
      }
    ],
    keyPoints: [
      'Waves transfer energy without moving matter permanently forward; mechanical waves (sound) need a medium, while EM waves (light) travel in vacuum.',
      'Amplitude is measured from rest line to crest (not trough-to-crest); frequency `f` and period `T` satisfy `T = 1/f`.',
      'Along the EM spectrum from radio to gamma, shorter wavelength means higher frequency and higher energy (UV, X-rays, gamma are ionizing).',
      'Reflection bounces waves off a surface; refraction bends waves when their speed changes in a new medium.'
    ]
  });

  // =========================================================================
  // Lesson 7: s-motion — Motion and Forces (25m)
  // =========================================================================
  const moGraph = 'Calculate speed and interpret distance-time graphs';
  const moLaws = 'Apply net force and the three laws of motion';
  const moMomGrav = 'Calculate momentum and apply universal gravity';

  L({
    id: 's-motion',
    guided: true,
    objectives: [
      'Distinguish speed, velocity, and acceleration and read slopes and flat segments on distance–time graphs',
      'Find net force and apply Newton’s first, second, and third laws of motion',
      'Calculate momentum and explain how mass and distance affect universal gravity'
    ],
    examples: {
      [moGraph]: 'Speed, velocity, acceleration, and distance-time graphs',
      [moLaws]: 'Net force and the three laws of motion',
      [moMomGrav]: 'Momentum and universal gravity'
    },
    body: `
      **Quick check** · A hiker walks 6 miles in 2 hours. What is the hiker’s average speed in miles per hour?

      :::solution Check the speed calculation
      Speed = distance ÷ time = 6 miles ÷ 2 hours = **3 mph**.
      :::

      Imagine a tiny compact car and a heavy delivery truck collide head-on at an intersection. Which vehicle pushes on the other with a larger force at the moment of impact—the truck or the compact car?

      :::solution Predict which force is bigger
      Surprisingly, both vehicles push on each other with the **exact same size force**! Why the smaller car gets knocked backward far more violently is explained by Newton’s second and third laws below.
      :::

      ## Speed, velocity, acceleration, and distance-time graphs

      **Speed** (s = d ÷ t) tells how fast an object covers distance (such as 20 m/s). **Velocity** adds **direction** (20 m/s north). **Acceleration** is any change in velocity—meaning **speeding up, slowing down, or changing direction** (so a car rounding a curve at a steady 30 mph *is* accelerating because its direction changes!).

      A **distance–time graph** plots distance from a starting point against time:
      - **Flat horizontal line**: distance does not change, so the object is **stopped**.
      - **Straight sloped line**: **constant speed** (steeper slope = faster speed).
      - **Curved line**: speed is changing (**accelerating**).

      ${tripChart}

      :::example Reading a distance-time graph
      On the delivery van graph:
      - Between **2 and 4 min**, the line stays flat at 2 km: the van is **stopped** (0 km/min).
      - Between **4 and 6 min**, distance climbs steeply from 2 km to 8 km (6 km in 2 min), giving a speed of 6 ÷ 2 = **3 km/min**—the fastest outbound stretch.
      - Between **8 and 10 min**, distance drops from 10 km to 6 km (4 km in 2 min), meaning the van is returning toward the warehouse at **2 km/min**.
      :::

      {{check:0}}

      {{check:1}}

      ## Net force and the three laws of motion

      Now that you can tell when an object is moving steadily or accelerating, what causes acceleration? A **force** is a push or pull measured in **newtons (N)**, and **net force** is the combined effect after opposing forces cancel. **Inertia** is an object’s resistance to changing its motion (more mass = more inertia).

      ${forceSvg}

      Newton’s three laws explain how forces govern motion:
      1. **First Law (Inertia)**: An object at rest stays at rest, and an object moving at **constant velocity stays at constant velocity**, unless an **unbalanced net force** acts on it. (A hockey puck gliding at constant speed needs **zero** net forward force!)
      2. **Second Law (F = m × a)**: Net force equals mass times acceleration (a = F_net ÷ m). For Crate 2 above, F_net = 50 − 20 = 30 N right, so a = 30 ÷ 10 = **3 m/s²**.
      3. **Third Law (Action–Reaction)**: Whenever Object A pushes Object B, Object B pushes Object A back with an **equal force in the opposite direction** (acting on two *different* objects).

      If you watch the video, listen for the difference between balanced forces (steady motion) and unbalanced forces (acceleration).

      {{video}}

      {{check:2}}

      {{check:3}}

      ## Momentum and universal gravity

      Two related quantities complete the picture of motion and forces:
      - **Momentum (p = m × v)**: measures how hard it is to stop a moving object. A heavy truck and a fast baseball can both have large momentum. In collisions without outside forces, total momentum stays conserved.
      - **Universal gravity**: every two masses attract each other with gravity. Stronger attraction comes from larger masses, and gravity weakens rapidly with distance **r** as **1 ÷ r²** (doubling distance reduces gravity to 1/2² = 1/4!). In a vacuum with **no air resistance**, all objects fall with the **exact same gravitational acceleration** regardless of mass.

      :::example Doubling the distance between two satellites
      Suppose two satellites pull on each other with 100 N of gravity when 1 km apart. If they drift to 2 km apart (twice the distance), gravity drops by 1 ÷ 2² = 1/4, becoming 100 ÷ 4 = **25 N**.
      :::

      {{check:4}}

      Look back at our opening collision between the compact car and the delivery truck. By **Newton’s Third Law**, the truck and car push on each other with **equal force** during impact. Because a = F ÷ m, that same force produces a much larger—and more dangerous—acceleration on the smaller-mass car!
    `,
    checks: [
      {
        type: 'fill',
        skill: moGraph,
        stimulus: tripChart,
        contextInLesson: true,
        stem: 'Using the delivery van graph, how fast was the van moving during the first 2 minutes (0 min to 2 min)?',
        answer: [1],
        suffix: 'km/min',
        hint: 'Divide the distance gained (2 km − 0 km) by the time (2 min).',
        explain: 'From 0 to 2 min, distance rises from 0 to 2 km: `2 km ÷ 2 min =` **1 km/min**.'
      },
      {
        type: 'mc',
        skill: moGraph,
        stem: 'A runner jogs around a circular track at a steady speed of 4 m/s without speeding up or slowing down. Is the runner accelerating?',
        choices: [
          'No, because the runner’s speed stays steady at 4 m/s.',
          'Yes, because acceleration includes any change in direction as well as speed.',
          'No, because circular tracks have zero velocity.',
          'Yes, only if the runner stops at the finish line.'
        ],
        answer: 1,
        hint: 'Remember that velocity includes both speed AND direction.',
        coach: [
          'Speed stays constant, but check whether the runner’s *direction* changes on a circle.',
          null,
          'Velocity is nonzero whenever an object is moving.',
          'Turning continuously changes velocity throughout the curve.'
        ],
        explain: 'Because the runner constantly changes **direction** around the circle, velocity changes—so the runner **is accelerating**.'
      },
      {
        type: 'fill',
        skill: moLaws,
        stimulus: forceSvg,
        contextInLesson: true,
        stem: 'For Crate 2 (`10 kg` mass, `50 N` right, `20 N` left), what is the crate’s acceleration in m/s²?',
        answer: [3],
        suffix: 'm/s²',
        hint: 'First find net force (`50 − 20`), then divide by mass (`10 kg`).',
        explain: 'Net force = 50 − 20 = 30 N. Acceleration `a = F ÷ m = 30 ÷ 10 =` **3 m/s²**.'
      },
      {
        type: 'mc',
        skill: moLaws,
        stem: 'A hockey puck glides across frictionless ice in a straight line at a constant speed of 8 m/s. What net horizontal force acts on the puck while it glides?',
        choices: [
          'A steady forward push is needed to keep 8 m/s.',
          'A backward force greater than its mass.',
          '8 N forward to match its constant speed.',
          '0 N net force, because velocity is constant.'
        ],
        answer: 3,
        hint: 'Apply Newton’s First Law when velocity is constant and friction is zero.',
        coach: [
          'Forces are needed to *change* velocity (accelerate), not to maintain constant velocity without friction.',
          'A net backward force would slow the puck down.',
          'Speed in m/s is not equal to force in newtons.',
          null
        ],
        explain: 'By Newton’s First Law, an object moving at constant velocity with no friction experiences **0 N net force**.'
      },
      {
        type: 'mc',
        skill: moMomGrav,
        stem: 'In a vacuum chamber with all air pumped out, a 5 kg bowling ball and a 0.01 kg feather are dropped from the same height at the same instant. Which hits the floor first?',
        choices: [
          'The bowling ball, because gravity accelerates heavier masses faster.',
          'The feather, because it has less inertia.',
          'Both hit the floor at the exact same time.',
          'Neither falls inside a vacuum.'
        ],
        answer: 2,
        hint: 'Without air resistance, compare their gravitational acceleration.',
        coach: [
          'Greater mass feels more gravitational pull, yet also has proportionally more inertia—so acceleration `g` is identical.',
          'Air resistance normally slows a feather, not inertia in a vacuum.',
          null,
          'Gravity works freely inside a vacuum.'
        ],
        explain: 'Without air resistance, all objects fall with the **exact same acceleration**, so both hit the floor **at the same time**.'
      }
    ],
    quiz: [
      {
        type: 'mc',
        skill: moGraph,
        followUp: true,
        stimulus: tripChart,
        stem: 'During which interval on the delivery van graph is the van completely stopped?',
        choices: ['0 to 2 min', '2 to 4 min', '4 to 6 min', '8 to 10 min'],
        answer: 1,
        hint: 'Look for the flat horizontal segment where distance does not change as time passes.',
        coach: [
          'From 0 to 2 min, distance increases from 0 to 2 km.',
          null,
          'From 4 to 6 min, the van travels rapidly away from the warehouse.',
          'From 8 to 10 min, the van is moving back toward the warehouse.'
        ],
        explain: 'A horizontal flat line shows zero change in distance: the van is stopped between **2 and 4 min**.'
      },
      {
        type: 'mc',
        skill: moGraph,
        stem: 'On a distance–time graph, what does an upward-curving line (getting steeper and steeper) tell you about an object’s motion?',
        choices: [
          'The object is stopped.',
          'The object is moving backward at constant speed.',
          'The object is accelerating (speeding up).',
          'The object’s speed is constant and steady.'
        ],
        answer: 2,
        hint: 'Slope on a distance–time graph equals speed, and here the slope gets steeper.',
        coach: [
          'A stopped object draws a flat horizontal line.',
          'Moving back toward the start slopes downward.',
          null,
          'Constant speed draws a straight line, not a curve.'
        ],
        explain: 'Because slope equals speed, an upward curve getting steeper means speed is increasing—the object is **accelerating**.'
      },
      {
        type: 'mc',
        skill: moLaws,
        followUp: true,
        stem: 'A swimmer pushes backward against a pool wall with a force of 120 N, and the wall pushes the swimmer forward. How strong is the force the wall exerts on the swimmer?',
        choices: [
          'Less than 120 N because the wall is much heavier',
          '0 N because a solid wall cannot move',
          'Exactly 120 N forward',
          'More than 120 N because the swimmer accelerates'
        ],
        answer: 2,
        hint: 'Use Newton’s Third Law for action–reaction pairs.',
        coach: [
          'Newton’s Third Law forces are equal regardless of the objects’ masses.',
          'The wall does not have to move in order to push back with an equal contact force.',
          null,
          'Acceleration comes from `F ÷ m`, not from an unequal reaction force.'
        ],
        explain: 'Action–reaction pairs are always equal and opposite: the wall pushes the swimmer forward with **exactly 120 N**.'
      },
      {
        type: 'fill',
        skill: moLaws,
        stem: 'A 1,200 kg car accelerates forward at 2.5 m/s². What net force in newtons (`F = m × a`) is acting on the car?',
        answer: [3000],
        suffix: 'N',
        hint: 'Multiply mass (1,200 kg) by acceleration (2.5 m/s²).',
        explain: 'Net force `F = 1,200 × 2.5 =` **3,000 N**.'
      },
      {
        type: 'mc',
        skill: moMomGrav,
        followUp: true,
        stem: 'Two planets pull on each other with 360 units of gravitational force. If they moved **3 times farther apart**, what would the new gravitational force be?',
        choices: ['120 units', '40 units', '1,080 units', '3,240 units'],
        answer: 1,
        hint: 'Gravity weakens as `1 ÷ r²`, where `r` is the distance factor (3).',
        coach: [
          'Dividing by 3 forgets to square the distance factor (`3² = 9`).',
          null,
          'Moving farther apart weakens gravity rather than strengthening it.',
          'Gravity decreases—never multiplies by 9—when distance triples.'
        ],
        explain: 'Tripling distance cuts gravity by `3² = 9`: `360 ÷ 9 =` **40 units**.'
      },
      {
        type: 'fill',
        skill: moMomGrav,
        stem: 'A 40 kg cart rolls at 3 m/s. What is its momentum (`p = m × v`) in kg·m/s?',
        answer: [120],
        suffix: 'kg·m/s',
        hint: 'Multiply mass (40 kg) by velocity (3 m/s).',
        explain: 'Momentum `p = 40 × 3 =` **120 kg·m/s**.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: moGraph,
        stem: 'A train travels 210 km in 3 hours. What is its average speed in km/h?',
        answer: [70],
        suffix: 'km/h',
        hint: 'Divide total distance by total time.',
        explain: 'Speed = 210 km ÷ 3 h = **70 km/h**.'
      },
      {
        type: 'mc',
        skill: moGraph,
        stem: 'A hiker walks 4 km north in 1 hour, then rests on a bench for 1 hour. How would the resting hour appear on a distance–time graph?',
        choices: [
          'A flat horizontal line',
          'A steep line dropping back to zero',
          'A line curving upward',
          'A vertical jump straight up'
        ],
        answer: 0,
        hint: 'While resting, distance stays constant at 4 km as time passes.',
        coach: [
          null,
          'A downward slope means the hiker is walking back toward the start.',
          'An upward curve means speeding up.',
          'Distance cannot jump instantaneously without time passing.'
        ],
        explain: 'When an object rests, its distance stays constant as time increases, forming a **flat horizontal line**.'
      },
      {
        type: 'mc',
        skill: moLaws,
        stem: 'When a city bus suddenly slams on its brakes, standing passengers lurch forward. Which law best explains why passengers keep moving forward?',
        choices: [
          'Newton’s First Law (inertia)',
          'Newton’s Third Law (equal and opposite gravity)',
          'Universal gravitation',
          'Conservation of charge'
        ],
        answer: 0,
        hint: 'Passengers’ bodies resist changing their forward velocity when the bus stops.',
        coach: [
          null,
          'Newton’s Third Law describes action–reaction force pairs, not why moving bodies keep moving.',
          'Gravity pulls downward, not forward.',
          'Electric charge does not cause passengers to lurch forward.'
        ],
        explain: 'By **Newton’s First Law (inertia)**, passengers continue moving forward at the bus’s previous speed until a seat or handhold slows them.'
      },
      {
        type: 'fill',
        skill: moLaws,
        stem: 'A 15 kg sled is pushed with a net force of 60 N. What is its acceleration in m/s²?',
        answer: [4],
        suffix: 'm/s²',
        hint: 'Rearrange `F = m × a` to `a = F ÷ m`.',
        explain: 'Acceleration `a = 60 N ÷ 15 kg =` **4 m/s²**.'
      },
      {
        type: 'mc',
        skill: moMomGrav,
        stem: 'A 1,000 kg car moving at 10 m/s has the same momentum as a 2,000 kg van moving at what speed?',
        choices: ['20 m/s', '10 m/s', '5 m/s', '2 m/s'],
        answer: 2,
        hint: 'Set `1,000 × 10` equal to `2,000 × v`.',
        coach: [
          '20 m/s on a heavier van gives 40,000 kg·m/s, four times as much momentum.',
          'Same speed with double the mass gives double the momentum.',
          null,
          '2,000 × 2 = 4,000, which is less than 10,000.'
        ],
        explain: 'Car momentum = 1,000 × 10 = 10,000 kg·m/s. For the 2,000 kg van, `10,000 ÷ 2,000 =` **5 m/s**.'
      },
      {
        type: 'dropdown',
        skill: moMomGrav,
        stem: 'If a spacecraft flies from 1 Earth-radius distance out to 4 Earth-radii away, Earth’s gravitational pull becomes [[0]] by a factor of [[1]].',
        blanks: [
          { options: ['stronger', 'weaker'], answer: 1 },
          { options: ['4', '8', '16'], answer: 2 }
        ],
        hint: 'Square the distance factor (`4²`) in the `1/r²` rule.',
        explain: 'Increasing distance 4× makes gravity **weaker** by a factor of 4² = **16**.'
      }
    ],
    keyPoints: [
      'Speed = d ÷ t; velocity adds direction; acceleration is any change in speed OR direction (turning counts!).',
      'On distance–time graphs: flat = stopped, straight slope = constant speed, steeper = faster, curved = accelerating.',
      'Newton’s laws: constant velocity needs 0 net force (1st), F = m × a (2nd), and action–reaction forces are equal and opposite on different objects (3rd).',
      'Momentum is p = m × v; universal gravity drops as 1/r², while all objects fall at the same rate in vacuum.'
    ]
  });

  // =========================================================================
  // Lesson 8: s-work — Work, Power, and Simple Machines (15m)
  // =========================================================================
  const wkWork = 'Calculate physics work and power';
  const wkMach = 'Explain how simple machines trade force for distance';

  const workTable = [
    '| Practice Trial | Force Applied | Distance Moved (in force direction) | Time |',
    '|---|---:|---:|---:|',
    '| Worker A | 100 N push | 4 m forward | 5 s |',
    '| Worker B | 100 N push | 4 m forward | 2 s |',
    '| Worker C | 200 N upward hold | 0 m (standing still) | 10 s |'
  ].join('\n');

  const leversTable = [
    '| Lever Class | Middle Component | Ideal MA & Trade-off | Everyday Examples |',
    '|---|---|---|---|',
    '| **Class 1** | **Fulcrum** in the middle | MA > 1, = 1, or < 1 depending on arm lengths; reverses push direction | Crowbar, seesaw, scissors |',
    '| **Class 2** | **Load** in the middle | Effort arm > resistance arm, so **MA > 1** (always reduces force) | Wheelbarrow, nutcracker, bottle opener |',
    '| **Class 3** | **Effort** in the middle | Effort arm < resistance arm, so **MA < 1** (trades extra force for speed/reach) | Tweezers, fishing rod, broom, human **bicep** |'
  ].join('\n');

  L({
    id: 's-work',
    guided: true,
    objectives: [
      'Determine when physics work is done and calculate work (joules) and power (watts and horsepower)',
      'Explain how simple machines trade force for distance, calculate mechanical advantage ratios, and classify the three classes of levers by fulcrum, load, and effort'
    ],
    examples: {
      [wkWork]: 'Physics work and power',
      [wkMach]: 'Simple machines and mechanical advantage'
    },
    body: `
      **Quick check** · You lift a 15 N grocery bag 2 meters straight up. Multiply 15 × 2.

      :::solution Check the product
      15 × 2 = **30**. When force and motion point the same way, multiplying force by distance gives physics work.
      :::

      A mover needs to load a 600 N refrigerator onto a truck bed 1 meter high. Lifting it straight up takes 600 N of force, so the mover rolls it up a 3-meter ramp instead. Does the ramp reduce the **total work** needed to raise the refrigerator?

      :::solution Predict what the ramp changes
      No—in an ideal frictionless ramp, the total work stays the exact same (600 J). The ramp reduces the *force* needed by spreading the lift over a longer *distance*. Let’s check the math below.
      :::

      ## Physics work and power

      In everyday life, holding a heavy box feels tiring, so we call it "hard work." In **physics**, **work (W = F × d)** is done **only when a force moves an object in the direction of the force**, measured in **joules (J)**. If distance moved along the force is zero (d = 0), physics work is **0 J**.

      **Power (P = W ÷ t)** measures how *fast* work is done, in **watts (W = J/s)**. Doing the same work in half the time requires **twice the power**. Engines and shop motors are also rated in **horsepower (hp)**—another unit of **power**, where **1 hp ≈ 746 W** (so a 2 hp pump supplies about 2 × 746 = **1,492 W** of power).

      ${workTable}

      :::example Comparing work and power in the warehouse
      - **Worker A**: W = 100 N × 4 m = 400 J; P = 400 J ÷ 5 s = **80 W**.
      - **Worker B**: W = 100 N × 4 m = 400 J (same work!); P = 400 J ÷ 2 s = **200 W** (more power because it took less time).
      - **Worker C**: holds a 200 N crate still for 10 s (d = 0 m), so W = 200 × 0 = **0 J** of physics work.
      :::

      {{check:0}}

      {{check:1}}

      {{check:4}}

      If you watch the video, listen for why a ramp cuts your push force without reducing ideal work.

      {{video}}

      ## Simple machines and mechanical advantage

      Now that you know W = F × d, how can a tool make a heavy lift feel easier? A **simple machine** (such as an **inclined plane/ramp, lever, pulley, wedge, screw, or wheel and axle**) changes the size or direction of a force. **Mechanical advantage (MA)** is the ratio showing how many times a machine multiplies your effort force:

      **MA = output force ÷ input force** *(and for an ideal lever: **ideal MA = effort arm ÷ resistance arm**)*

      Because **total ideal work (W = F × d) stays the same**, reducing the required effort force **always increases the distance** you must push or pull. (With real-world friction, you actually do slightly *more* total input work than the ideal lift—never less!)

      ${rampSvg}

      ### Levers, fulcrums, and the three classes

      A **lever** is a rigid bar that pivots on a fixed point called a **fulcrum**. The **effort arm** is the distance from the fulcrum to where you push/pull, and the **resistance arm** is the distance from the fulcrum to the load. Levers fall into **three classes** based on what sits in the **middle** (**F–L–E**):

      ${leversSvg}

      ${leversTable}

      :::example Checking work on the ramp and mechanical advantage on a crowbar
      - **Mover’s ramp:** Lifting 600 N straight up 1 m takes 600 J. Pushing up a smooth 3-meter ramp takes 200 N of force (**MA = 600 ÷ 200 = 3**), and 200 N × 3 m = **600 J**—identical work, one-third the force!
      - **Class 1 crowbar:** Moving the **fulcrum** close to a heavy rock gives an **effort arm of 1.2 m** and a **resistance arm of 0.3 m**. **Ideal MA = 1.2 ÷ 0.3 = 4**, so pushing down with 100 N lifts a **400 N** rock!
      :::

      {{check:2}}

      {{check:3}}

      {{check:5}}

      {{check:6}}

      Look back at our opening mover’s ramp. The 3-meter ramp cuts the mover’s push from 600 N down to 200 N by tripling the travel distance from 1 m to 3 m, keeping ideal total work equal at **600 J**.
    `,
    checks: [
      {
        type: 'mc',
        skill: wkWork,
        stem: 'A weightlifter hoists a barbell over her head and holds it completely motionless for 8 seconds. How much physics work does she do on the barbell *while holding it motionless*?',
        choices: [
          'A huge amount, because holding heavy weights burns energy',
          'Equal to the barbell’s weight divided by 8',
          '8 joules, matching the 8 seconds',
          'Zero joules, because the barbell moves 0 meters during those 8 seconds'
        ],
        answer: 3,
        hint: 'Check the distance `d` in `W = F × d` while the barbell is held still.',
        coach: [
          'Muscles burn chemical energy, yet physics work requires movement (`d > 0`).',
          'Without movement (`d = 0`), multiplying by 0 always gives 0.',
          'Time affects power, not work when displacement is zero.',
          null
        ],
        explain: 'Physics work is `W = F × d`. While the barbell stays motionless (`d = 0 m`), physics work equals **0 J**.'
      },
      {
        type: 'fill',
        skill: wkWork,
        stem: 'A winch does 1,500 J of work lifting a crate in 5 seconds. What is the winch’s power output in watts (`P = W ÷ t`)?',
        answer: [300],
        suffix: 'W',
        hint: 'Divide work (1,500 J) by time (5 s).',
        explain: 'Power `P = 1,500 J ÷ 5 s =` **300 W**.'
      },
      {
        type: 'dropdown',
        skill: wkMach,
        stimulus: rampSvg,
        contextInLesson: true,
        stem: 'Using a longer ideal ramp to raise a heavy box to the same truck height [[0]] the required push force, [[1]] the distance pushed, and keeps the ideal total work [[2]].',
        blanks: [
          { options: ['increases', 'decreases'], answer: 1 },
          { options: ['increases', 'decreases'], answer: 0 },
          { options: ['the same', 'cut in half'], answer: 0 }
        ],
        hint: 'Machines trade force for distance while keeping `F × d` equal in an ideal system.',
        explain: 'A longer ramp **decreases** effort force by **increasing** push distance, keeping ideal total work (`F × d`) **the same**.'
      },
      {
        type: 'drag',
        skill: wkMach,
        stem: 'Match each everyday tool to the simple machine type it uses.',
        items: ['A wheelchair ramp at a doorway', 'An axe blade splitting a log', 'A crowbar prying open a crate', 'A jar lid twisting tightly shut'],
        targets: [
          { label: 'Inclined plane', answer: [0] },
          { label: 'Wedge', answer: [1] },
          { label: 'Lever', answer: [2] },
          { label: 'Screw', answer: [3] }
        ],
        hint: 'Look at whether it is a slanted surface, a moving sharp V-shape, a rigid bar turning on a pivot, or spiral threads.',
        explain: 'Ramp = **inclined plane**; axe blade = **wedge**; crowbar = **lever**; threaded jar lid = **screw**.'
      },
      {
        type: 'fill',
        skill: wkWork,
        stem: 'A shop air compressor motor is rated at **2 horsepower** (`1 hp ≈ 746 W`). Approximately how many **watts** of power is that?',
        answer: [1492],
        suffix: 'W',
        hint: 'Multiply 2 hp by 746 watts per horsepower.',
        explain: '2 hp × 746 W/hp = **1,492 W**.'
      },
      {
        type: 'drag',
        skill: wkMach,
        stimulus: leversSvg,
        contextInLesson: true,
        stem: 'Match each lever example to its lever class based on whether the fulcrum, load, or effort sits in the middle.',
        items: [
          'A crowbar pivoting over a block in the middle to pry up a lid',
          'A wheelbarrow carrying heavy gravel in the tray between the wheel axle and handles',
          'Tweezers or your forearm lifted by the bicep between the elbow joint and hand'
        ],
        targets: [
          { label: 'Class 1 (Fulcrum middle)', answer: [0] },
          { label: 'Class 2 (Load middle)', answer: [1] },
          { label: 'Class 3 (Effort middle)', answer: [2] }
        ],
        hint: 'Remember FLE 1-2-3: Class 1 = Fulcrum middle; Class 2 = Load middle; Class 3 = Effort middle.',
        explain: 'Crowbar = **Class 1** (fulcrum middle); wheelbarrow = **Class 2** (load middle); tweezers/bicep = **Class 3** (effort middle).'
      },
      {
        type: 'fill',
        skill: wkMach,
        stimulus: leversSvg,
        contextInLesson: true,
        stem: 'A mechanic positions a crowbar’s fulcrum so the **effort arm** is **1.8 m** and the **resistance arm** is **0.3 m**. What is the crowbar’s ideal **mechanical advantage** (`effort arm ÷ resistance arm`)?',
        answer: [6],
        hint: 'Divide the effort arm length (1.8 m) by the resistance arm length (0.3 m).',
        explain: 'Ideal `MA = 1.8 m ÷ 0.3 m =` **6** (multiplying the mechanic’s push force by 6).'
      }
    ],
    quiz: [
      {
        type: 'fill',
        skill: wkWork,
        followUp: true,
        stem: 'A landscaper pushes a wheelbarrow with a horizontal force of 80 N for 15 meters across a yard. How much work is done in joules?',
        answer: [1200],
        suffix: 'J',
        hint: 'Multiply force (80 N) by distance moved in the force’s direction (15 m).',
        explain: 'Work `W = 80 N × 15 m =` **1,200 J**.'
      },
      {
        type: 'mc',
        skill: wkWork,
        stem: 'Two identical movers carry identical 200 N sofas up the exact same 3-meter staircase. Mover 1 finishes in 10 seconds; Mover 2 finishes in 20 seconds. Who did more *work*, and who used more *power*?',
        choices: [
          'Mover 1 did more work and used more power.',
          'Both did the same work (600 J), and Mover 1 used more power.',
          'Mover 2 did more work because it took longer.',
          'Both used the same power, and Mover 2 did more work.'
        ],
        answer: 1,
        hint: 'Check `W = F × d` (does time appear?) versus `P = W ÷ t`.',
        coach: [
          'Work (`F × d`) does not depend on how fast you climb.',
          null,
          'Taking longer lowers power (`W ÷ t`); it does not increase work.',
          'Faster work means greater power.'
        ],
        explain: 'Both lifted 200 N by 3 m (`600 J` of work), while Mover 1 finished in half the time—using **twice the power** (60 W vs. 30 W).'
      },
      {
        type: 'mc',
        skill: wkWork,
        stem: 'A student carries a 30 N backpack horizontally down a flat hallway for 20 meters at steady height. Why does the student’s upward support force do 0 J of physics work on the backpack?',
        choices: [
          'The student’s upward force is perpendicular to the horizontal motion.',
          '30 N is too small to count as physics work.',
          'Horizontally carried backpacks weigh 0 N.',
          'Power equals zero whenever force is upward.'
        ],
        answer: 0,
        hint: 'Check the angle between the upward holding force and the sideways walking path.',
        coach: [
          null,
          'Any force causes work if there is motion in that force’s direction.',
          'Gravity still pulls down with 30 N.',
          'Vertical lifts do positive work; only horizontal motion at fixed height does zero vertical work.'
        ],
        explain: 'Work only counts movement **in the direction of the force**. Carrying horizontally does 0 J of work against vertical gravity.'
      },
      {
        type: 'mc',
        skill: wkMach,
        followUp: true,
        stem: 'A pulley system reduces the pull needed to lift a 400 N engine down to 100 N. In an ideal frictionless pulley, how many meters of rope must you pull to raise the engine 2 meters?',
        choices: ['0.5 meters', '2 meters', '4 meters', '8 meters'],
        answer: 3,
        hint: 'Set ideal input work (`100 N × d`) equal to output work (`400 N × 2 m = 800 J`).',
        coach: [
          'Reducing force by 4× requires pulling *more* rope, not less.',
          'Pulling only 2 m with 100 N would supply only 200 J, not enough to do 800 J of lifting.',
          '4 m × 100 N gives 400 J, only half the 800 J needed.',
          null
        ],
        explain: 'Output work = 400 N × 2 m = 800 J. Dividing by 100 N effort gives `800 ÷ 100 =` **8 meters** of rope.'
      },
      {
        type: 'mc',
        skill: wkMach,
        stem: 'On a real (non-ideal) wooden ramp with friction, a worker pushes a 300 N box 4 meters up to a 1-meter dock using 90 N of force. Why is the input work (360 J) slightly greater than the vertical lift work (300 J)?',
        choices: [
          'Simple machines always create extra gravity.',
          'The box gained 60 N of mass on the ramp.',
          'Ramps only work if input work is less than output work.',
          'Some input work overcomes friction and turns into heat.'
        ],
        answer: 3,
        hint: 'What extra force opposes sliding along a wooden surface?',
        coach: [
          'Gravity on the box stays 300 N.',
          'Mass never changes when sliding up a ramp.',
          'Conservation of energy never allows a machine to output more work than you put in.',
          null
        ],
        explain: 'Real machines lose a small share of input work to **friction** (turning into heat), so input work is slightly higher than ideal output work.'
      },
      {
        type: 'fill',
        skill: wkMach,
        stem: 'A lever lets a gardener lift a 450 N rock using only 90 N of downward push. What is the mechanical advantage (`MA = output force ÷ input force`) of the lever?',
        answer: [5],
        hint: 'Divide the load force (450 N) by the effort force (90 N).',
        explain: 'Mechanical advantage `MA = 450 N ÷ 90 N =` **5**.'
      },
      {
        type: 'mc',
        skill: wkWork,
        stem: 'A garage lists two electric tools: a **3 hp** table saw (`1 hp ≈ 746 W`) and a **1,500 W** heat gun. What quantity does **horsepower (`hp`)** measure, and which tool has higher power output?',
        choices: [
          'Force; the 1,500 W heat gun has more power.',
          'Work; both deliver the exact same power.',
          'Power (rate of work); the 3 hp saw delivers ~2,238 W, more than 1,500 W.',
          'Mechanical advantage; the heat gun multiplies distance by 3.'
        ],
        answer: 2,
        hint: 'Convert `3 hp` to watts using `1 hp ≈ 746 W`, and remember power = rate of doing work.',
        coach: [
          'Force is measured in newtons (N); horsepower and watts both measure power.',
          'Compare `3 × 746 W` with `1,500 W`.',
          null,
          'Horsepower measures power output, not simple-machine mechanical advantage.'
        ],
        explain: '**Horsepower** is a unit of **power** (`1 hp ≈ 746 W`), so `3 hp ≈ 3 × 746 =` **2,238 W**—greater than the 1,500 W heat gun.'
      },
      {
        type: 'mc',
        skill: wkMach,
        stimulus: leversSvg,
        stem: 'Why does a **Class 3 lever** (such as a fishing rod or your arm’s bicep pulling near the elbow to swing a ball in your hand) have a mechanical advantage **less than 1** (`MA < 1`)?',
        choices: [
          'The fulcrum sits between the effort and the load, reversing direction.',
          'The load sits between the fulcrum and effort, cutting required effort in half.',
          'Effort sits near the fulcrum, trading extra force for wide, fast tip motion.',
          'Class 3 levers eliminate all work and friction.'
        ],
        answer: 2,
        hint: 'Check where the effort sits in Class 3 on the lever diagram and compare effort arm vs. resistance arm.',
        coach: [
          'Fulcrum in the middle describes a Class 1 lever (like a seesaw).',
          'Load in the middle describes a Class 2 lever (like a wheelbarrow), which always gives `MA > 1`.',
          null,
          'No machine eliminates work; Class 3 trades larger effort force for wide, fast tip movement.'
        ],
        explain: 'In a **Class 3 lever**, **effort sits in the middle** (shorter effort arm than resistance arm, so `MA < 1`), letting a small bicep contraction swing the hand fast across a wide distance.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: wkWork,
        stem: 'A crane uses 2,400 W of power for 5 seconds. How many joules of work (`W = P × t`) did the crane perform?',
        answer: [12000],
        suffix: 'J',
        hint: 'Rearrange `P = W ÷ t` to `W = P × t`.',
        explain: 'Work `W = 2,400 W × 5 s =` **12,000 J**.'
      },
      {
        type: 'mc',
        skill: wkWork,
        stem: 'Which unit correctly measures **power** (rate of doing work) rather than total work?',
        choices: ['Newton (N)', 'Joule (J)', 'Watt (W)', 'Meter per second (m/s)'],
        answer: 2,
        hint: '1 unit of power equals 1 joule per second (J/s).',
        coach: [
          'Newtons measure force.',
          'Joules measure energy and work.',
          null,
          'Meters per second measure speed.'
        ],
        explain: '**Watts (W)** measure power (`1 W = 1 J/s`), whereas joules measure work and newtons measure force.'
      },
      {
        type: 'mc',
        skill: wkMach,
        stem: 'Why is it easier to push a heavy lawnmower up a gentle 6-meter ramp into a shed than up a steep 2-meter ramp to the exact same shed floor?',
        choices: [
          'It cuts effort force by tripling distance.',
          'It reduces the total gravitational energy gained.',
          'It eliminates gravity on the lawnmower.',
          'The steep ramp requires less effort force.'
        ],
        answer: 0,
        hint: 'Compare the distance you push (`d`) when both ramps reach the same final height.',
        coach: [
          null,
          'Both ramps reach the exact same height, so ideal work is the same.',
          'Gravity stays constant on both ramps.',
          'Steeper ramps require *more* push force over a shorter distance.'
        ],
        explain: 'A longer, gentler ramp trades **greater distance for smaller effort force** while raising the mower to the same height.'
      },
      {
        type: 'dropdown',
        skill: wkMach,
        stem: 'A screwdriver handle is wider than its metal tip, acting as a wheel and axle: turning the wider handle moves your hand a [[0]] distance so the tip applies a [[1]] turning force.',
        blanks: [
          { options: ['longer', 'shorter'], answer: 0 },
          { options: ['smaller', 'larger'], answer: 1 }
        ],
        hint: 'Remember the simple-machine trade-off between distance and force.',
        explain: 'Moving the outer handle through a **longer** circular distance lets the narrow shaft exert a **larger** turning force.'
      },
      {
        type: 'mc',
        skill: wkWork,
        stem: 'An electric sump pump uses a **0.5 hp** motor (`1 hp ≈ 746 W`). Which statement correctly identifies its power rating in watts and what that means?',
        choices: [
          '~373 W; it transfers about 373 joules of energy per second.',
          '~1,492 W; it exerts 1,492 newtons of downward force.',
          '~373 J; horsepower measures total distance moved.',
          '~746 W; 0.5 hp equals 1 full watt.'
        ],
        answer: 0,
        hint: 'Multiply `0.5 × 746` and remember `1 W = 1 J/s`.',
        coach: [
          null,
          '`0.5 × 746` is half of 746, not double, and watts measure power (J/s), not force (N).',
          'Horsepower measures **power** (rate of work in J/s), not total joules or distance.',
          '1 hp equals ~746 W, so 0.5 hp equals half of 746 W.'
        ],
        explain: '`0.5 hp × 746 W/hp =` **373 W**, meaning the motor converts or transfers **373 joules per second**.'
      },
      {
        type: 'mc',
        skill: wkMach,
        stem: 'Which lever has its **load** positioned in the middle between the **fulcrum** and the **effort**—always giving a mechanical advantage greater than 1?',
        choices: [
          'A Class 1 playground seesaw',
          'A Class 2 wheelbarrow or nutcracker',
          'A Class 3 pair of kitchen tongs',
          'A Class 3 broom swept from the top handle'
        ],
        answer: 1,
        hint: 'Recall **FLE 1-2-3**: which class puts the **L**oad in the middle?',
        coach: [
          'A seesaw has the **fulcrum** in the middle (Class 1).',
          null,
          'Tongs squeeze with **effort** in the middle between hinge fulcrum and tips (Class 3).',
          'Sweeping places your lower pushing hand (**effort**) in the middle (Class 3).'
        ],
        explain: '**Class 2 levers** (like a **wheelbarrow** or **nutcracker**) place the **load** between the fulcrum and effort, giving `effort arm > resistance arm` (`MA > 1`).'
      },
      {
        type: 'fill',
        skill: wkMach,
        stem: 'A nutcracker holds a walnut **0.04 m** from its hinge fulcrum, while a hand squeezes the handles **0.20 m** from the fulcrum. What is the ideal mechanical advantage (`effort arm ÷ resistance arm`)?',
        answer: [5],
        hint: 'Divide the effort arm (0.20 m) by the resistance arm (0.04 m).',
        explain: 'Ideal `MA = 0.20 m ÷ 0.04 m =` **5**.'
      }
    ],
    keyPoints: [
      'Physics work (`W = F × d`, in joules) occurs only when force moves an object in the force’s direction; holding still = 0 J.',
      'Power (`P = W ÷ t`) is measured in watts (`1 W = 1 J/s`) or horsepower (`1 hp ≈ 746 W`).',
      'Simple machines trade force for distance (`MA = output force ÷ input force`, or `effort arm ÷ resistance arm` for levers) without reducing ideal total work.',
      'A lever pivots on a fulcrum: Class 1 = Fulcrum middle (crowbar), Class 2 = Load middle (wheelbarrow), Class 3 = Effort middle (tweezers, bicep).'
    ]
  });

  // =========================================================================
  // Lesson 9: s-electricity — Electricity and Magnetism (15m)
  // =========================================================================
  const elCircuits = 'Analyze electric charges, circuits, and AC vs. DC';
  const elMag = 'Explain electromagnets, motors, and generators';

  const emDevicesTable = [
    '| Device | Input | Output | How It Works |',
    '|---|---|---|---|',
    '| Electromagnet | Electric current in coil | Controllable magnet | Current creates a magnetic field around an iron core |',
    '| Electric Motor | Electrical energy | Mechanical motion | Current in a magnetic field spins a shaft (fans, blenders) |',
    '| Generator | Mechanical motion | Electrical energy | Spinning a coil near magnets induces current (turbines) |',
    '| Transformer | Alternating current (AC) | Higher or lower AC voltage | Changing magnetic field transfers energy between two coils |'
  ].join('\n');

  L({
    id: 's-electricity',
    guided: true,
    objectives: [
      'Explain static electricity, distinguish conductors, insulators, and semiconductors, apply Ohm’s Law (V = I × R) with resistors and fuses/breakers, and compare series vs. parallel circuits',
      'Compare electromagnets, motors, generators, and transformers by energy input and output'
    ],
    examples: {
      [elCircuits]: 'Electric charge and circuits',
      [elMag]: 'Magnetism, motors, and generators'
    },
    body: `
      **Quick check** · On a string of holiday lights wired in one single loop, one bulb burns out and the entire string goes dark. What happened to the loop?

      :::solution Check the circuit path
      The burned-out bulb broke the single continuous loop, creating an **open gap** so current stopped everywhere.
      :::

      A ceiling fan plugs into a wall outlet to spin its blades, while a wind turbine outside spins its blades to send electricity into power lines. How can two spinning machines made of coils and magnets perform opposite jobs?

      :::solution Predict how motors and generators differ
      One machine uses electricity and magnetism to produce motion (**motor**), while the other uses motion and magnetism to produce electricity (**generator**). Let’s compare both below.
      :::

      ## Electric charge and circuits

      Matter carries positive (+) and negative (−) **electric charges**: **like charges repel** (+ pushes +), while **opposite charges attract** (+ pulls −). When electrons rub off one surface onto another (such as shuffling across carpet or rubbing a balloon on wool), stationary excess charges build up—creating **static electricity** (which causes static cling or a sudden discharge spark when opposite charges equalize).

      Unlike static buildup, useful power relies on charges flowing steadily through materials classified by conductivity:
      - **Conductors** (copper, aluminum): let electrons flow freely.
      - **Insulators** (rubber, plastic, dry glass): block electron flow to prevent shocks.
      - **Semiconductors** (such as **silicon**): sit between conductors and insulators, letting engineers switch or tune conductivity using impurities, voltage, or light—the foundation of computer microchips, LEDs, and solar cells.

      ### Ohm’s Law, resistors, and circuit safety

      In a continuous **closed circuit**, batteries supply one-way **direct current (DC)** while wall outlets supply reversing **alternating current (AC)**. Three quantities obey **Ohm’s Law**:

      **V = I × R** *(Voltage in volts V = Current in amperes A × Resistance in ohms Ω)*

      To protect delicate parts like LEDs, engineers add **resistors**—components with calibrated resistance that limit current. To protect whole buildings from overloaded wires overheating and starting fires, a **fuse** (a thin metal strip that melts when current exceeds its limit) or a **circuit breaker** (a magnetic/thermal switch that trips open and can be reset) sits in series with the supply wire to automatically **open** the circuit if current spikes too high.

      :::example Calculating current with Ohm’s Law (V = I × R)
      A **12 V** car battery connects to a headlight bulb with **4 Ω** of resistance.
      - Rearrange **V = I × R** to solve for current: **I = V ÷ R = 12 V ÷ 4 Ω = 3 A**.
      - If a damaged wire creates a short circuit dropping resistance to **0.5 Ω**, current surges to **12 ÷ 0.5 = 24 A**, immediately blowing a **15 A fuse** before the wire melts!
      :::

      ### Series vs. parallel circuits

      Components can be wired along one single loop or across multiple independent branches:

      ${circuitSvg}

      ${seriesParallelSvg}

      | Feature | Series Circuit | Parallel Circuit |
      |---|---|---|
      | Paths for current | **One single loop** | **Two or more branches** |
      | If one bulb breaks | **All bulbs go out** (open circuit) | **Other branches stay lit** |
      | Voltage & current | Current is equal everywhere; voltage splits across bulbs | Each branch gets **full source voltage**; total current splits across branches |
      | Adding another bulb | Increases total resistance → bulbs get **dimmer** | Adds a new path → each bulb stays **equally bright** (though main current rises) |

      {{check:0}}

      {{check:1}}

      {{check:4}}

      {{check:5}}

      If you watch the video, listen for the difference between AC and DC and why a break anywhere stops a series circuit.

      {{video}}

      ## Magnetism, motors, and generators

      Now that you know how electric current flows in a loop, how does current connect to magnetism? Every magnet has a **north (N)** and **south (S)** pole (**like poles repel; opposite poles attract**). Remarkably, **electric current creates a magnetic field**, and a **changing magnetic field creates electric current** (**electromagnetic induction**).

      ${emDevicesTable}

      :::example Telling motors and generators apart
      Ask what enters and what leaves: a blender plugs into an outlet (electrical in) to spin blades (motion out) → **motor**. A portable gas engine spins a coil past magnets (motion in) to power lights (electrical out) → **generator**.
      :::

      {{check:2}}

      {{check:3}}

      Look back at our opening ceiling fan and wind turbine. The fan is an **electric motor** (electrical → mechanical motion), while the wind turbine drives a **generator** (mechanical motion → electrical energy)—using the same coil-and-magnet physics in reverse!
    `,
    checks: [
      {
        type: 'mc',
        skill: elCircuits,
        stimulus: circuitSvg,
        contextInLesson: true,
        stem: 'In the series circuit shown, the switch is closed and both bulbs are glowing. If Bulb 1 suddenly burns out (its inner filament breaks), what happens to Bulb 2?',
        choices: [
          'Bulb 2 glows twice as bright because it gets all the voltage.',
          'Bulb 2 goes out immediately because the series loop is now open.',
          'Bulb 2 stays on as long as the switch stays closed.',
          'Current reverses direction and flows backward through Bulb 2.'
        ],
        answer: 1,
        hint: 'In a single loop, is there any alternate path around a broken bulb?',
        coach: [
          'Current cannot reach Bulb 2 if the single loop is broken at Bulb 1.',
          null,
          'A blown filament opens the loop just as much as opening the switch.',
          'A battery pushes DC in one direction only, and no current flows in an open loop.'
        ],
        explain: 'A blown bulb breaks the single series path, turning the whole circuit into an **open circuit** so **Bulb 2 goes out**.'
      },
      {
        type: 'dropdown',
        skill: elCircuits,
        stem: 'A flashlight battery supplies [[0]] current flowing in one direction, while copper wire inside the flashlight acts as an electrical [[1]].',
        blanks: [
          { options: ['alternating (AC)', 'direct (DC)'], answer: 1 },
          { options: ['insulator', 'conductor'], answer: 1 }
        ],
        hint: 'Batteries supply one-way flow, and metals let electrons move freely.',
        explain: 'Batteries provide **direct (DC)** current, and metals like copper are **conductors**.'
      },
      {
        type: 'drag',
        skill: elMag,
        stem: 'Match each device description to the correct electromagnetic device.',
        items: ['Uses electricity to spin a washing machine drum', 'Spins coils near magnets to supply power during a blackout', 'Lifts scrap steel at a junkyard when switched on', 'Steps high power-line AC voltage down for home outlets'],
        targets: [
          { label: 'Electric motor', answer: [0] },
          { label: 'Generator', answer: [1] },
          { label: 'Electromagnet', answer: [2] },
          { label: 'Transformer', answer: [3] }
        ],
        hint: 'Match each device by its main job: motion out, electricity out, switchable magnet, or changing AC voltage.',
        explain: 'Washing machine = **motor**; backup power = **generator**; switchable scrap magnet = **electromagnet**; changing AC voltage = **transformer**.'
      },
      {
        type: 'mc',
        skill: elMag,
        stimulus: emDevicesTable,
        contextInLesson: true,
        stem: 'A student says, “A car’s starter motor generates electricity from the spinning engine, and a power-plant generator uses electricity to spin turbines.” What did the student mix up?',
        choices: [
          'Motors run on AC while generators run on batteries.',
          'Only transformers are built using wire coils.',
          'Neither motors nor generators contain any magnets.',
          'Motors convert electricity to motion; generators do the reverse.'
        ],
        answer: 3,
        hint: 'Check the Input and Output columns in the comparison table.',
        coach: [
          'Car starter motors run on DC from a car battery; the issue is the energy direction.',
          'Electromagnets, motors, generators, and transformers all use wire coils.',
          'Both motors and generators rely on magnets and wire coils.',
          null
        ],
        explain: 'The student swapped the two: a **motor** converts electrical → mechanical motion, while a **generator** converts mechanical motion → electrical energy.'
      },
      {
        type: 'fill',
        skill: elCircuits,
        stem: 'Using Ohm’s Law (`V = I × R`), a **24 V** battery pushes current through a **6 Ω** resistor. How many amperes (`I`) of current flow through the resistor?',
        answer: [4],
        suffix: 'A',
        hint: 'Rearrange `V = I × R` to `I = V ÷ R`.',
        explain: 'Current `I = 24 V ÷ 6 Ω =` **4 A**.'
      },
      {
        type: 'mc',
        skill: elCircuits,
        stimulus: seriesParallelSvg,
        contextInLesson: true,
        stem: 'Using the Series vs. Parallel comparison diagram, why are household ceiling lights and wall outlets wired in **parallel** (with a main **circuit breaker**) rather than in **series**?',
        choices: [
          'In parallel, turning off one bedroom lamp shuts off every appliance in the house.',
          'In series, every added appliance receives full 120 V without dimming.',
          'Circuit breakers convert AC wall current into static electricity.',
          'Each branch gets full voltage, stays lit independently, and has breaker safety.'
        ],
        answer: 3,
        hint: 'Compare what happens when one device fails or turns off in a parallel branch versus a single series loop, and recall the breaker’s safety job.',
        coach: [
          'Shutting off one bulb turns off all others in a **series** circuit, not a parallel circuit.',
          'In a series circuit, voltage splits across devices so adding more bulbs dims them.',
          'Circuit breakers trip open to stop dangerous excess current before wires overheat.',
          null
        ],
        explain: 'Parallel branches give each outlet **full voltage** so turning off or losing one bulb leaves others on, while the **circuit breaker** trips open if total current gets dangerously high.'
      }
    ],
    quiz: [
      {
        type: 'mc',
        skill: elCircuits,
        followUp: true,
        stem: 'Why are copper electric wires wrapped in thick rubber or plastic coating?',
        choices: [
          'Rubber is a conductor that speeds up current.',
          'Copper is an insulator that needs rubber to carry charge.',
          'Rubber is an insulator that keeps electric current safely inside the wire.',
          'Plastic turns DC current into AC current.'
        ],
        answer: 2,
        hint: 'Think about which material carries charge versus which blocks charge from shocking you.',
        coach: [
          'Rubber blocks electric flow; copper is the conductor.',
          'Copper is a strong conductor, not an insulator.',
          null,
          'Coatings do not change current direction.'
        ],
        explain: 'Copper is a **conductor** that carries current, while rubber/plastic is an **insulator** that prevents shocks and short circuits.'
      },
      {
        type: 'mc',
        skill: elCircuits,
        stem: 'Two suspended balloons are rubbed with wool so both carry negative (`−`) electric charges. When brought near each other, what do the balloons do?',
        choices: [
          'Attract each other because both are negative',
          'Remain completely unaffected by each other',
          'Produce alternating current between them',
          'Repel each other because like charges push apart'
        ],
        answer: 3,
        hint: 'Apply the basic charge rule: like charges vs. opposite charges.',
        coach: [
          'Opposite charges (`+` and `−`) attract; two negatives are like charges.',
          'Charged objects exert electric forces on one another.',
          'Static charges on balloons do not generate AC.',
          null
        ],
        explain: '**Like charges repel**: two negatively charged balloons push away from each other.'
      },
      {
        type: 'mc',
        skill: elCircuits,
        stimulus: circuitSvg,
        stem: 'What is the main difference between the DC current from a flashlight battery and the AC current from a household wall outlet?',
        choices: [
          'DC flows in one steady direction; AC reverses direction back and forth.',
          'DC has zero voltage; AC has zero current.',
          'DC works only in open circuits; AC works only in closed circuits.',
          'DC cannot light a bulb; AC cannot spin a motor.'
        ],
        answer: 0,
        hint: 'Look at what the letters D (direct) and A (alternating) stand for.',
        coach: [
          null,
          'Both DC and AC require voltage to drive current.',
          'Both DC and AC require a closed circuit loop to flow.',
          'Flashlights use DC to light bulbs, and AC powers household motors.'
        ],
        explain: '**DC** (direct current) flows one way from `−` to `+`, whereas **AC** (alternating current) reverses direction rapidly.'
      },
      {
        type: 'mc',
        skill: elMag,
        followUp: true,
        stem: 'When you push the north (`N`) pole of a bar magnet toward the south (`S`) pole of a second bar magnet, what happens?',
        choices: [
          'They attract because opposite poles pull together.',
          'They repel because all magnetic poles push apart.',
          'They cancel each other out into plastic.',
          'They turn into a direct-current battery.'
        ],
        answer: 0,
        hint: 'Apply the magnetic pole rule (like vs. opposite poles).',
        coach: [
          null,
          'Like poles (N–N or S–S) repel; opposite poles (N–S) attract.',
          'Bringing magnets together does not destroy their magnetism.',
          'Stationary magnets do not generate continuous battery current.'
        ],
        explain: '**Opposite magnetic poles attract** (`N` pulls `S`), while like poles (`N`–`N` or `S`–`S`) repel.'
      },
      {
        type: 'mc',
        skill: elMag,
        stem: 'A student wraps insulated copper wire around an iron nail and connects both ends to a battery, picking up paper clips. How could the student make this electromagnet **stronger**?',
        choices: [
          'Replace the iron nail with a wooden dowel.',
          'Switch from copper wire to rubber tubing.',
          'Open the switch so current stops flowing.',
          'Add more wire coils or use higher voltage.'
        ],
        answer: 3,
        hint: 'An electromagnet’s strength increases with more wire coils, greater current, or an iron core.',
        coach: [
          'Wood is non-magnetic and weakens the magnetic field compared with iron.',
          'Rubber is an insulator and stops current flow.',
          'Without current, the electromagnet turns off completely.',
          null
        ],
        explain: 'Adding **more wire coils** or **higher current** strengthens an electromagnet’s magnetic field.'
      },
      {
        type: 'fill',
        skill: elMag,
        stem: 'A hand-crank flashlight contains no battery: turning the crank spins a coil near a magnet to light the bulb. Is the hand-crank mechanism acting as a motor or a generator? (Type one word.)',
        answer: ['generator'],
        hint: 'Motion goes in and electrical energy comes out.',
        explain: 'Turning mechanical crank motion into electricity makes the device a **generator**.'
      },
      {
        type: 'mc',
        skill: elCircuits,
        stimulus: seriesParallelSvg,
        stem: 'Compare the **Series** and **Parallel** circuits in the diagram, both powered by a **12 V** battery. If **Bulb B1 burns out**, what happens to **Bulb B2** in each circuit?',
        choices: [
          'In series, B2 glows brighter; in parallel, B2 goes out.',
          'In both circuits, B2 goes out immediately.',
          'In series, B2 goes out; in parallel, B2 stays lit at 12 V.',
          'In both circuits, B2 stays lit at 6 V.'
        ],
        answer: 2,
        hint: 'Trace whether current still has a complete closed path through B2 in each diagram.',
        coach: [
          'In series there is only one path, so breaking B1 stops all current; in parallel B2 has its own branch.',
          'Parallel circuits provide a separate unbroken path to B2.',
          null,
          'A series loop stops completely when B1 breaks, and in parallel B2 gets the full 12 V.'
        ],
        explain: 'In **series**, breaking B1 opens the single loop so B2 goes dark. In **parallel**, B2 sits on its own branch connected directly across the 12 V battery, so **B2 stays lit**.'
      },
      {
        type: 'fill',
        skill: elCircuits,
        stem: 'A space heater plugged into a **120 V** wall outlet draws **10 A** of current. Using Ohm’s Law (`V = I × R`), what is the heater’s resistance in ohms?',
        answer: [12],
        suffix: 'Ω',
        hint: 'Rearrange `V = I × R` to solve for `R = V ÷ I`.',
        explain: 'Resistance `R = 120 V ÷ 10 A =` **12 Ω**.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: elCircuits,
        stem: 'A single-loop alarm circuit has a battery, a buzzer, and a wire touching a window foil strip. When someone opens the window and tears the foil, why does the buzzer stop?',
        choices: [
          'Tearing the foil turns battery DC into AC.',
          'Tearing the foil opens the loop and stops current.',
          'The buzzer loses all electrical resistance.',
          'The rubber wire insulation immediately melts.'
        ],
        answer: 1,
        hint: 'Check what happens to current when a single-loop path is broken.',
        coach: [
          'Breaking a wire never turns DC into AC.',
          null,
          'The buzzer still has resistance; it just has no current flowing through it.',
          'No heat melted the insulation—the loop was simply opened.'
        ],
        explain: 'Breaking the foil opens the single circuit loop, creating an **open circuit** where current stops.'
      },
      {
        type: 'dropdown',
        skill: elCircuits,
        stem: 'In a circuit, [[0]] is the electrical push (measured in volts), while [[1]] is the opposition that slows electric flow (measured in ohms).',
        blanks: [
          { options: ['voltage', 'resistance', 'current'], answer: 0 },
          { options: ['voltage', 'resistance', 'current'], answer: 1 }
        ],
        hint: 'Match the unit clues: volts vs. ohms.',
        explain: '**Voltage** (volts) pushes charge through a circuit, and **resistance** (ohms) opposes that flow.'
      },
      {
        type: 'mc',
        skill: elMag,
        stem: 'Which observation best demonstrates **electromagnetic induction**?',
        choices: [
          'Moving a magnet rapidly back and forth inside a coil of wire produces an electric current.',
          'Holding a stationary magnet next to a plastic ruler makes the ruler glow.',
          'Rubbing a balloon on hair makes the balloon stick to a wall.',
          'Cooling an iron nail stops it from conducting heat.'
        ],
        answer: 0,
        hint: 'Induction means a changing magnetic field produces electric current.',
        coach: [
          null,
          'Plastic is an insulator and stationary magnets do not induce steady current.',
          'Static cling on a balloon is friction charging, not magnetic induction.',
          'Thermal conduction is unrelated to electromagnetic induction.'
        ],
        explain: 'Moving a magnet relative to a wire coil changes the magnetic field and **induces electric current**—the basis of generators.'
      },
      {
        type: 'mc',
        skill: elMag,
        stem: 'Power lines carry electricity at very high AC voltage across long distances, then a box on a neighborhood utility pole lowers the voltage to 120 V/240 V for homes. What is that device on the pole?',
        choices: ['An electric motor', 'A DC battery', 'A transformer', 'A simple inclined plane'],
        answer: 2,
        hint: 'Which device raises or lowers AC voltage using two coils around an iron core?',
        coach: [
          'Motors convert electricity into spinning motion, not high voltage into low voltage.',
          'Batteries supply low-voltage DC and cannot step down AC grid lines.',
          null,
          'An inclined plane is a mechanical ramp, not an electrical device.'
        ],
        explain: 'A **transformer** uses changing magnetic fields between coils to step AC voltage up or down.'
      },
      {
        type: 'drag',
        skill: elCircuits,
        stem: 'Match each electrical term or component to its correct description.',
        items: [
          'Stationary buildup of charge on a surface (such as socks clinging out of a dryer)',
          'Material like silicon whose conductivity can be controlled inside microchips and solar cells',
          'Component placed in a circuit specifically to limit current flow',
          'Safety device that melts or trips open to stop current if a circuit overloads'
        ],
        targets: [
          { label: 'Static electricity', answer: [0] },
          { label: 'Semiconductor', answer: [1] },
          { label: 'Resistor', answer: [2] },
          { label: 'Fuse / Circuit breaker', answer: [3] }
        ],
        hint: 'Distinguish stationary charge buildup, tunable silicon materials, current-limiting parts, and overload safety cutoffs.',
        explain: 'Dryer cling = **static electricity**; silicon = **semiconductor**; current limiter = **resistor**; overload cutoff = **fuse or circuit breaker**.'
      },
      {
        type: 'mc',
        skill: elCircuits,
        stem: 'In a simple battery-and-resistor circuit following **Ohm’s Law (`V = I × R`)**, what happens if you keep the **voltage (`V`) constant** and replace a `5 Ω` resistor with a `10 Ω` resistor?',
        choices: [
          'Current doubles because resistance doubled.',
          'Current is cut in half because higher resistance slows current.',
          'Voltage automatically doubles to 24 V.',
          'The circuit immediately becomes a parallel circuit.'
        ],
        answer: 1,
        hint: 'Look at `I = V ÷ R` when `V` stays fixed and `R` doubles.',
        coach: [
          'Resistance opposes current flow, so higher resistance means *less* current, not more.',
          null,
          'A battery maintains its rated voltage; changing a resistor changes current.',
          'Swapping one resistor value keeps the same single-loop layout.'
        ],
        explain: 'Since `I = V ÷ R`, doubling resistance at constant voltage **cuts the current in half**.'
      }
    ],
    keyPoints: [
      'Like charges repel and opposite charges attract; static electricity is stationary charge buildup; conductors pass current, insulators block it, and semiconductors (like silicon) allow tunable control.',
      'Ohm’s Law (`V = I × R`) connects voltage (V), current (I, in A), and resistance (R, in Ω); resistors limit current and fuses/breakers open overloaded circuits safely.',
      'DC flows one way (batteries); AC reverses direction (outlets). Series circuits share one path (1 break stops all); parallel circuits give each branch full voltage.',
      'Electric current creates magnetic fields (electromagnets, motors: electrical → motion); moving magnets induce current (generators: motion → electrical).'
    ]
  });
})();
