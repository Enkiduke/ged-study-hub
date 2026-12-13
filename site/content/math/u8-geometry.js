/* Math Unit 8: Geometry */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  const ladder = F.fig(F.svg(300, 220, 'A 13 foot ladder leaning on a wall, foot 5 feet from the wall, reaching 12 feet high',
    '<rect x="200" y="10" width="26" height="182" fill="#e7e5e4" stroke="#78716c"/>' + F.line(20, 192, 280, 192, '#78716c', 3) +
    F.line(110, 190, 198, 22, '#a16207', 6) + F.line(110, 190, 198, 22, '#facc15', 2) +
    F.rightAngle(198, 190, -1, 0, 0, -1, 12) + F.line(198, 22, 198, 190, '#b91c1c', 1.6, '5 4') +
    F.text(140, 98, '13 ft ladder', { size: 13, weight: 700, color: '#a16207', anchor: 'end', halo: true }) +
    F.text(154, 210, '5 ft', { size: 13, weight: 700, anchor: 'middle' }) + F.text(240, 110, '12 ft', { size: 13, weight: 700, color: '#b91c1c' })),
    'Wall, ground and ladder make a right triangle. The ladder is the hypotenuse: 5² + 12² = 13².');

  const pondYard = F.fig(F.svg(320, 210, 'A 30 by 20 foot yard with a circular pond of radius 5 feet',
    '<rect x="30" y="20" width="240" height="160" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>' +
    '<circle cx="190" cy="100" r="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>' + F.line(190, 100, 230, 100, '#1b2533', 1.8) +
    F.text(210, 94, '5 ft', { size: 12, anchor: 'middle', weight: 700 }) + F.text(190, 122, 'pond', { size: 12, anchor: 'middle', color: '#1e3a8a' }) +
    F.text(150, 198, '30 ft', { size: 13, anchor: 'middle', weight: 700 }) + F.text(286, 104, '20 ft', { size: 13, weight: 700 }) +
    F.text(90, 105, 'grass', { size: 14, anchor: 'middle', weight: 700, color: '#15803d' })),
    'Grass = whole yard − pond = 600 − 78.5 = 521.5 ft².');

  const partCircles = F.row(
    F.fig(F.svg(200, 120, 'Semicircle with radius r', '<path d="M20 100 A80 80 0 0 1 180 100 Z" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' + F.line(100, 100, 180, 100, '#1b2533', 1.8) + F.text(140, 94, 'r', { size: 14, anchor: 'middle', italic: true, weight: 700 })),
      '<strong>Semicircle:</strong> A = ½πr²'),
    F.fig(F.svg(130, 130, 'Quarter circle with radius r', '<path d="M20 110 L20 20 A90 90 0 0 1 110 110 Z" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' + F.text(64, 124, 'r', { size: 14, anchor: 'middle', italic: true, weight: 700 }) + F.text(10, 68, 'r', { size: 14, anchor: 'middle', italic: true, weight: 700 })),
      '<strong>Quarter circle:</strong> A = ¼πr²')
  );

  // height vs. slanted side: the height can fall outside the shape
  const heightFigs = F.row(
    F.fig(F.svg(300, 175, 'Obtuse triangle whose height falls outside the base',
      '<polygon points="30,140 160,140 250,35" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2" stroke-linejoin="round"/>' +
      F.line(160, 140, 250, 140, '#64748b', 1.4, '5 4') + F.line(250, 35, 250, 140, '#b91c1c', 2, '6 4') + F.rightAngle(250, 140, -1, 0, 0, -1, 10) +
      F.text(95, 160, 'b', { size: 15, anchor: 'middle', italic: true, weight: 700 }) + F.text(264, 95, 'h', { size: 15, anchor: 'middle', italic: true, weight: 700, color: '#b91c1c' }) +
      F.text(130, 78, 'slanted side: NOT the height', { size: 11.5, anchor: 'middle', weight: 700, color: '#475569', rotate: -26, halo: true })),
      'The height can even fall <strong>outside</strong> the triangle. Extend the base and drop straight down.'),
    F.fig(F.svg(290, 175, 'Parallelogram with base 10 cm, slanted side 6 cm and height 5 cm',
      '<polygon points="40,140 210,140 260,45 90,45" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2" stroke-linejoin="round"/>' +
      F.line(90, 45, 90, 140, '#b91c1c', 2, '6 4') + F.rightAngle(90, 140, 1, 0, 0, -1, 10) +
      F.text(125, 160, '10 cm', { size: 13, anchor: 'middle', weight: 700 }) + F.text(56, 92, '6 cm', { size: 13, anchor: 'end', weight: 700, color: '#475569' }) +
      F.text(98, 98, '5 cm', { size: 13, weight: 700, color: '#b91c1c' })),
      'A = 10 × <strong>5</strong> = 50 cm². Using the 6 cm side would give the wrong answer, 60 cm².')
  );

  const solids = F.row(
    F.fig(F.box(), '<strong>Prism (box):</strong> V = lwh'),
    F.fig(F.cylinder(), '<strong>Cylinder:</strong> V = πr²h'),
    F.fig(F.pyramid(), '<strong>Pyramid:</strong> V = ⅓Bh'),
    F.fig(F.cone(), '<strong>Cone:</strong> V = ⅓πr²h'),
    F.fig(F.sphere(), '<strong>Sphere:</strong> V = ⁴⁄₃πr³')
  );

  const boxNet = F.row(
    F.fig(F.box({ l: '5 cm', w: '4 cm', h: '3 cm' }), 'The 5 × 4 × 3 box...'),
    F.fig(F.boxNet(5, 4, 3, 'cm'), '...unfolded into its net. Matching faces share a color: 2(20) + 2(15) + 2(12) = <strong>94 cm²</strong>.')
  );

  const cylNet = F.row(
    F.fig(F.cylinder(), 'A cylinder...'),
    F.fig(F.cylinderNet(), '...unrolls into 2 circles and 1 rectangle. SA = 2πrh + 2πr²')
  );

  const shapes = `<div class="figure"><svg viewBox="0 0 600 150" width="600" role="img" aria-label="Rectangle, triangle, parallelogram and trapezoid with labeled sides">
    <g fill="#dbeafe" stroke="#1e3a8a" stroke-width="2">
      <rect x="15" y="40" width="110" height="70"/>
      <polygon points="160,110 280,110 215,35"/>
      <polygon points="320,110 420,110 450,40 350,40"/>
      <polygon points="480,110 590,110 560,40 510,40"/>
    </g>
    <g stroke="#b91c1c" stroke-dasharray="4 3" stroke-width="1.5"><line x1="215" y1="35" x2="215" y2="110"/><line x1="350" y1="40" x2="350" y2="110"/><line x1="510" y1="40" x2="510" y2="110"/></g>
    <g font-size="13" text-anchor="middle">
      <text x="70" y="128">l</text><text x="137" y="80">w</text><text x="70" y="24" font-weight="700">Rectangle</text>
      <text x="220" y="128">b</text><text x="223" y="80" fill="#b91c1c">h</text><text x="220" y="24" font-weight="700">Triangle</text>
      <text x="370" y="128">b</text><text x="358" y="80" fill="#b91c1c">h</text><text x="385" y="24" font-weight="700">Parallelogram</text>
      <text x="535" y="128">b₁</text><text x="535" y="36">b₂</text><text x="518" y="80" fill="#b91c1c">h</text><text x="535" y="20" font-weight="700">Trapezoid</text>
    </g></svg></div>`;

  const angleTypesFig = F.fig(F.svg(560, 115, 'Four angle types: acute angle 40 degrees, right angle 90 degrees, obtuse angle 130 degrees, and straight angle 180 degrees',
    '<rect width="560" height="115" fill="#fff"/>' +
    F.line(25, 82, 105, 82, '#1e3a8a', 2.2) + F.line(25, 82, 86, 30, '#2563eb', 2.2) + F.text(68, 72, '40°', { size: 12, weight: 700, color: '#2563eb' }) + F.text(65, 104, 'Acute (< 90°)', { size: 12, anchor: 'middle', weight: 700 }) +
    F.line(155, 82, 230, 82, '#1e3a8a', 2.2) + F.line(155, 82, 155, 20, '#b91c1c', 2.2) + F.rightAngle(155, 82, 1, 0, 0, -1, 12) + F.text(182, 62, '90°', { size: 12, weight: 700, color: '#b91c1c' }) + F.text(192, 104, 'Right (= 90°)', { size: 12, anchor: 'middle', weight: 700 }) +
    F.line(315, 82, 395, 82, '#1e3a8a', 2.2) + F.line(315, 82, 270, 32, '#ea580c', 2.2) + F.text(320, 62, '130°', { size: 12, anchor: 'middle', weight: 700, color: '#ea580c' }) + F.text(335, 104, 'Obtuse (90°–180°)', { size: 12, anchor: 'middle', weight: 700 }) +
    F.line(430, 82, 540, 82, '#15803d', 2.2) + '<circle cx="485" cy="82" r="3" fill="#1b2533"/>' + F.text(485, 66, '180°', { size: 12, anchor: 'middle', weight: 700, color: '#15803d' }) + F.text(485, 104, 'Straight (= 180°)', { size: 12, anchor: 'middle', weight: 700 })),
    'Angles are classified by comparing their measure in degrees to a 90° corner and a 180° straight line.');

  const anglePairsFig = F.row(
    F.fig(F.svg(175, 120, 'Complementary angles 35 degrees and 55 degrees forming a 90-degree right angle',
      '<rect width="175" height="120" fill="#fff"/>' + F.line(40, 95, 145, 95, '#1e3a8a', 2.2) + F.line(40, 95, 40, 18, '#1e3a8a', 2.2) + F.line(40, 95, 118, 28, '#2563eb', 2) +
      F.rightAngle(40, 95, 1, 0, 0, -1, 12) + F.text(68, 52, '55°', { size: 12, weight: 700, color: '#2563eb' }) + F.text(102, 82, '35°', { size: 12, weight: 700, color: '#ea580c' })),
      '<strong>Complementary:</strong> add to 90°'),
    F.fig(F.svg(185, 120, 'Supplementary linear pair 125 degrees and 55 degrees on a straight line',
      '<rect width="185" height="120" fill="#fff"/>' + F.line(18, 95, 168, 95, '#1e3a8a', 2.2) + F.line(95, 95, 138, 28, '#2563eb', 2.2) +
      F.text(62, 74, '125°', { size: 12, weight: 700, color: '#2563eb' }) + F.text(132, 78, '55°', { size: 12, weight: 700, color: '#ea580c' })),
      '<strong>Supplementary:</strong> add to 180°'),
    F.fig(F.svg(185, 120, 'Two crossing lines forming opposite vertical angles a equal to a and b equal to b',
      '<rect width="185" height="120" fill="#fff"/>' + F.line(25, 25, 160, 95, '#1e3a8a', 2.2) + F.line(25, 95, 160, 25, '#1e3a8a', 2.2) +
      F.text(92, 42, 'a', { size: 13, anchor: 'middle', weight: 700, color: '#2563eb' }) + F.text(92, 92, 'a', { size: 13, anchor: 'middle', weight: 700, color: '#2563eb' }) +
      F.text(56, 65, 'b', { size: 13, anchor: 'middle', weight: 700, color: '#ea580c' }) + F.text(128, 65, 'b', { size: 13, anchor: 'middle', weight: 700, color: '#ea580c' })),
      '<strong>Vertical angles:</strong> opposite pairs are equal')
  );

  const transversalFig = F.fig(F.svg(340, 190, 'Two horizontal parallel lines cut by a diagonal transversal, with top angles 1, 2, 3, 4 and bottom angles 5, 6, 7, 8 labeled',
    '<rect width="340" height="190" fill="#fff"/>' +
    F.line(30, 55, 310, 55, '#1e3a8a', 2.2) + F.line(30, 135, 310, 135, '#1e3a8a', 2.2) +
    '<polyline points="270,50 278,55 270,60" fill="none" stroke="#1e3a8a" stroke-width="1.8"/>' +
    '<polyline points="270,130 278,135 270,140" fill="none" stroke="#1e3a8a" stroke-width="1.8"/>' +
    F.line(105, 175, 235, 15, '#ea580c', 2.2) +
    F.text(176, 44, '1', { size: 13, weight: 700, color: '#2563eb' }) + F.text(224, 46, '2', { size: 13, weight: 700, color: '#ea580c' }) +
    F.text(178, 72, '3', { size: 13, weight: 700, color: '#ea580c' }) + F.text(216, 72, '4', { size: 13, weight: 700, color: '#2563eb' }) +
    F.text(112, 124, '5', { size: 13, weight: 700, color: '#2563eb' }) + F.text(160, 126, '6', { size: 13, weight: 700, color: '#ea580c' }) +
    F.text(114, 152, '7', { size: 13, weight: 700, color: '#ea580c' }) + F.text(152, 152, '8', { size: 13, weight: 700, color: '#2563eb' })),
    'All four obtuse angles (1, 4, 5, 8) are equal, and all four acute angles (2, 3, 6, 7) are equal. Any obtuse + acute pair adds to <strong>180°</strong>.');

  const triClassFig = F.fig(F.svg(480, 125, 'Three triangles: equilateral with three equal sides and 60 degree angles, isosceles with two equal sides, and right triangle with a 90 degree angle',
    '<rect width="480" height="125" fill="#fff"/>' +
    '<polygon points="30,95 120,95 75,18" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' +
    F.text(75, 42, '60°', { size: 11, anchor: 'middle' }) + F.text(50, 88, '60°', { size: 11 }) + F.text(98, 88, '60°', { size: 11, anchor: 'end' }) +
    F.text(75, 115, 'Equilateral (3 equal)', { size: 11.5, anchor: 'middle', weight: 700 }) +
    '<polygon points="195,95 275,95 235,18" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    F.line(209, 54, 219, 60, '#b45309', 1.6) + F.line(251, 60, 261, 54, '#b45309', 1.6) +
    F.text(235, 115, 'Isosceles (2 equal)', { size: 11.5, anchor: 'middle', weight: 700 }) +
    '<polygon points="340,95 445,95 340,22" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    F.rightAngle(340, 95, 1, 0, 0, -1, 11, '#15803d') +
    F.text(392, 115, 'Right (one 90° angle)', { size: 11.5, anchor: 'middle', weight: 700 })),
    'Every triangle’s three interior angles add to <strong>180°</strong>.');

  const quadGalleryFig = F.fig(F.svg(560, 115, 'Five quadrilaterals: parallelogram, rectangle, rhombus, square, and trapezoid',
    '<rect width="560" height="115" fill="#fff"/>' +
    '<polygon points="15,82 85,82 102,26 32,26" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' + F.text(58, 104, 'Parallelogram', { size: 11.5, anchor: 'middle', weight: 700 }) +
    '<rect x="130" y="28" width="80" height="54" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' + F.rightAngle(130, 82, 1, 0, 0, -1, 9) + F.text(170, 104, 'Rectangle', { size: 11.5, anchor: 'middle', weight: 700 }) +
    '<polygon points="240,82 292,82 315,34 263,34" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + F.text(277, 104, 'Rhombus', { size: 11.5, anchor: 'middle', weight: 700 }) +
    '<rect x="348" y="26" width="56" height="56" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' + F.rightAngle(348, 82, 1, 0, 0, -1, 9, '#15803d') + F.text(376, 104, 'Square', { size: 11.5, anchor: 'middle', weight: 700 }) +
    '<polygon points="440,82 542,82 522,28 460,28" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>' + F.text(491, 104, 'Trapezoid', { size: 11.5, anchor: 'middle', weight: 700 })),
    'Every quadrilateral’s four interior angles add to <strong>360°</strong>.');

  const gateFig = F.fig(F.svg(310, 180, 'Wooden gate with two parallel horizontal rails crossed by a diagonal brace; the top-right acute angle is 65 degrees, the adjacent top-left obtuse angle is labeled b, and the bottom-right corresponding acute angle is labeled c',
    '<rect width="310" height="180" fill="#fff"/>' +
    F.line(30, 55, 280, 55, '#1e3a8a', 3) + F.line(30, 135, 280, 135, '#1e3a8a', 3) +
    F.line(95, 165, 225, 25, '#a16207', 4) +
    F.text(216, 46, '65°', { size: 13, weight: 700, color: '#2563eb' }) +
    F.text(170, 44, 'b', { size: 13, weight: 700, color: '#b91c1c' }) +
    F.text(146, 126, 'c', { size: 13, weight: 700, color: '#15803d' })),
    'Two parallel rails crossed by a diagonal brace: find the adjacent obtuse angle b and corresponding angle c.');

  const angPairs = 'Classify angles and use complementary, supplementary, and vertical pairs';
  const angPara = 'Find angles formed by parallel lines and a transversal';
  const angShapes = 'Classify triangles and quadrilaterals and use angle sums';
  const angAlg = 'Solve algebraic missing-angle problems';

  L({
    id: 'm-angles-shapes',
    guided: true,
    objectives: ['Classify angles and use complementary, supplementary, and vertical angle relationships', 'Find missing angles when a transversal crosses parallel lines', 'Classify triangles and quadrilaterals and apply the 180° triangle sum and 360° quadrilateral sum', 'Solve algebraic missing-angle problems using equations'],
    examples: {
      [angPairs]: 'Angles and angle pairs',
      [angPara]: 'Parallel lines, perpendicular lines, and transversals',
      [angShapes]: 'Triangles and quadrilaterals',
      [angAlg]: 'Solving algebraic angle problems'
    },
    body: `
      **Quick check** · Compute 90 − 35 and 180 − 115.

      :::solution Check your arithmetic
      90 − 35 = **55**, and 180 − 115 = **65**. Those two numbers—90° and 180°—are the benchmarks for almost every angle problem.
      :::

      You are building a wooden gate with two parallel horizontal rails and a diagonal brace crossing both rails. The brace meets the top rail at a 65° acute angle on the right. Will the wider obtuse angle right next to it on the top rail be greater or less than 100°? And will the matching corner on the bottom rail also be 65°? Make a prediction.

      :::solution Check your prediction
      **Greater than 100°** (180° − 65° = 115°), because both angles sit together along the straight rail. And **yes**, the matching corner on the bottom rail is also **65°** because both rails run in the exact same direction. You’ll check both relationships at the end of the lesson.
      :::

      **Plane geometry** studies flat figures—points, lines, angles, triangles, and quadrilaterals—and how their measurements lock together.

      If you watch the video, listen for how vertical angles stay equal while linear pairs always add to 180°.

      {{video}}

      ## Angles and angle pairs

      An **angle** measures the turn between two rays meeting at a vertex, measured in degrees (°). Classifying angles by size and recognizing special pairs lets you find missing measurements without a protractor.

      - **Acute angle:** less than 90° (sharp corner)
      - **Right angle:** exactly 90° (square corner, marked with a small box)
      - **Obtuse angle:** between 90° and 180° (wide corner)
      - **Straight angle:** exactly 180° (a flat line)

      ${angleTypesFig}

      When two angles sit side by side sharing a vertex and one ray without overlapping, they are **adjacent angles**. Three angle-pair rules solve most diagram puzzles:
      - **Complementary angles:** two angles whose measures add to **90°** (together they form a right corner).
      - **Supplementary angles:** two angles whose measures add to **180°** (when adjacent on a straight line, they form a linear pair).
      - **Vertical angles:** opposite angles formed where two straight lines cross—they are always **equal**.

      ${anglePairsFig}

      :::example Two crossing lines create one angle of 42°. Find the angle directly opposite it and an angle right next to it on the straight line.
      - Opposite (**vertical**) angle: **42°** (vertical angles are equal).
      - Next to it (**supplementary** linear pair): 180° − 42° = **138°**. Check: 42° + 138° = 180° ✓
      :::

      {{check:0}}

      {{check:1}}

      ## Parallel lines, perpendicular lines, and transversals

      **Parallel lines** (written ∥) stay the exact same distance apart in the same plane and never intersect, whereas **perpendicular lines** (written ⊥) cross at a 90° right angle. A **transversal** is a line that cuts across two or more lines.

      Why is a transversal across parallel lines so useful? Because both parallel lines tilt in the exact same direction, all four acute angles created by the transversal are equal, all four obtuse angles are equal, and any acute + obtuse pair sums to **180°**. Knowing **one** angle gives you all **eight**!

      ${transversalFig}

      | Relationship (when lines are parallel) | Position | Rule | Examples in diagram |
      |---|---|---|---|
      | **Corresponding angles** | Same corner at each intersection | **Equal** | ∠1 = ∠5, ∠2 = ∠6, ∠3 = ∠7, ∠4 = ∠8 |
      | **Alternate interior angles** | Inside parallel lines, opposite sides of transversal | **Equal** | ∠3 = ∠6, ∠4 = ∠5 |
      | **Alternate exterior angles** | Outside parallel lines, opposite sides of transversal | **Equal** | ∠1 = ∠8, ∠2 = ∠7 |
      | **Same-side interior angles** | Inside parallel lines, same side of transversal | **Add to 180°** (supplementary) | ∠3 + ∠5 = 180°, ∠4 + ∠6 = 180° |

      :::example In the diagram above, suppose ∠1 = 125°. Find ∠5, ∠4, and ∠3.
      - ∠5 is **corresponding** to ∠1 (same top-left corner), so ∠5 = **125°**.
      - ∠4 is **vertical** to ∠1, so ∠4 = **125°**.
      - ∠3 forms a straight line with ∠1 (and is same-side interior with ∠5), so ∠3 = 180° − 125° = **55°**.
      :::

      ### Where did this go off track?

      {{check:2}}

      {{check:3}}

      ## Triangles and quadrilaterals

      A **triangle** is a three-sided polygon whose interior angles always add to **180°**. A **quadrilateral** is a four-sided polygon whose interior angles always add to **360°**—because drawing one diagonal splits any quadrilateral into two triangles (2 × 180° = 360°).

      Triangles are named both by **sides** and by **angles**:
      - **By sides:** **equilateral** (3 equal sides, all three angles 60°), **isosceles** (at least 2 equal sides and 2 equal base angles), **scalene** (no equal sides).
      - **By angles:** **acute** (all 3 angles < 90°), **right** (one 90° angle), **obtuse** (one angle > 90°).

      ${triClassFig}

      Quadrilaterals are classified by parallel sides, equal sides, and right angles:

      | Quadrilateral | Key properties |
      |---|---|
      | **Trapezoid** | One pair of parallel sides (bases) |
      | **Parallelogram** | Both pairs of opposite sides parallel and equal; opposite angles equal; adjacent angles add to 180° |
      | **Rectangle** | Parallelogram with 4 right (90°) angles |
      | **Rhombus** | Parallelogram with 4 equal sides |
      | **Square** | Parallelogram with 4 equal sides AND 4 right (90°) angles |

      ${quadGalleryFig}

      :::example Find the missing angle in a quadrilateral with angles 85°, 95°, and 110°.
      Subtract the three known angles from 360°: 85 + 95 + 110 = 290°, so missing angle = 360° − 290° = **70°**.
      :::

      {{check:4}}

      {{check:5}}

      ## Solving algebraic angle problems

      An **algebraic angle problem** gives expressions like 2x + 10 and x + 20 instead of plain degree numbers. To solve it, first decide the **geometry rule** (equal, add to 90°, add to 180°, or add to 360°), solve for x, and then plug x back in if the question asks for a specific angle’s measure.

      :::example Two supplementary angles measure (2x + 10)° and (x + 20)°. Find x and the measure of each angle.
      - Supplementary means they add to 180°: (2x + 10) + (x + 20) = 180
      - Combine like terms: 3x + 30 = 180 → 3x = 150 → **x = 50**
      - Plug back in: 2(50) + 10 = **110°** and 50 + 20 = **70°**. Check: 110° + 70° = 180° ✓
      :::

      {{check:6}}

      ## Back to the wooden gate

      Use parallel-line and supplementary angle rules to find both marked angles on the gate diagram from the opening.

      ${gateFig}

      {{check:7}}
    `,
    checks: [
      { type: 'fill', skill: angPairs, stem: 'Two angles are complementary. One angle measures 38°. What is the measure of the other angle?',
        suffix: '°', answer: [52], hint: 'Complementary angles add up to 90°.',
        explain: '90° − 38° = **52°**.' },
      { type: 'mc', skill: angPairs, stimulus: F.fig(F.svg(300, 170, 'Two intersecting lines forming a 128-degree top-left angle, vertical opposite angle a, and adjacent top-right angle b on a straight line', '<rect width="300" height="170" fill="#fff"/>' + F.line(30, 90, 270, 90, '#1e3a8a', 2.2) + F.line(80, 155, 220, 25, '#1e3a8a', 2.2) + F.text(112, 76, '128°', { size: 13, anchor: 'middle', weight: 700, color: '#2563eb' }) + F.text(182, 108, 'a', { size: 14, anchor: 'middle', weight: 700, color: '#15803d' }) + F.text(178, 76, 'b', { size: 14, anchor: 'middle', weight: 700, color: '#ea580c' }))),
        stem: 'In the intersecting lines shown above, one angle measures 128°. What are the measures of vertical angle a and adjacent angle b?',
        choices: ['a = 52° and b = 128°', 'a = 128° and b = 52°', 'a = 128° and b = 128°', 'a = 38° and b = 52°'], answer: 1,
        hint: 'Vertical angles are equal, and adjacent angles on a straight line add to 180°.',
        coach: ['a is directly across from 128° (vertical), so a equals 128°; b shares a straight line with 128°.', null, 'b sits next to 128° along a straight line, so 128° + b = 180°.', 'A straight line is 180°, not 90°, and vertical angle a equals 128°.'],
        explain: 'Vertical angles are equal (**a = 128°**), and a linear pair adds to 180° (**b = 180° − 128° = 52°**).' },
      { type: 'mc', skill: angPara, stimulus: F.fig(F.svg(340, 180, 'Two horizontal parallel lines p and q cut by a transversal, with a 72-degree top-left interior angle and same-side interior angle y directly below it inside the parallel lines', '<rect width="340" height="180" fill="#fff"/>' + F.line(30, 55, 310, 55, '#1e3a8a', 2.2) + F.line(30, 130, 310, 130, '#1e3a8a', 2.2) + F.line(105, 168, 235, 15, '#ea580c', 2.2) + F.text(17, 59, 'p', { size: 13, italic: true, weight: 700 }) + F.text(17, 134, 'q', { size: 13, italic: true, weight: 700 }) + F.text(178, 72, '72°', { size: 13, weight: 700, color: '#2563eb' }) + F.text(112, 120, 'y', { size: 14, weight: 700, color: '#b91c1c' }))),
        stem: 'Parallel lines p and q are cut by a transversal. Jay says the **same-side interior** angle y must also be 72°. What went wrong?',
        choices: ['Nothing — all interior angles formed by parallel lines equal 72°.', 'Same-side interior angles are complementary, so y = 90° − 72° = 18°.', 'Same-side interior angles are supplementary, not equal, so y = 180° − 72° = 108°.', 'y is an alternate interior angle, so it equals 72°.'], answer: 2,
        hint: 'Notice that 72° is acute while y is obtuse. What do same-side interior angles add up to?',
        coach: ['Look closely at y: it is wider than 90° (obtuse), so it cannot equal 72°.', 'Same-side interior angles add to 180° (supplementary), not 90°.', null, 'Alternate interior angles sit on opposite sides of the transversal; y sits on the same side as 72°.'],
        explain: 'Same-side interior angles between parallel lines are **supplementary** (add to 180°), so y = 180° − 72° = **108°**.' },
      { type: 'fill', skill: angPara, stimulus: F.fig(F.svg(340, 180, 'Two horizontal parallel lines m and n cut by a transversal, with a 115-degree interior angle on the right of the top intersection and alternate interior angle z on the left of the bottom intersection', '<rect width="340" height="180" fill="#fff"/>' + F.line(30, 55, 310, 55, '#1e3a8a', 2.2) + F.line(30, 130, 310, 130, '#1e3a8a', 2.2) + F.line(105, 168, 235, 15, '#ea580c', 2.2) + F.text(17, 59, 'm', { size: 13, italic: true, weight: 700 }) + F.text(17, 134, 'n', { size: 13, italic: true, weight: 700 }) + F.text(214, 72, '115°', { size: 13, weight: 700, color: '#2563eb' }) + F.text(112, 120, 'z', { size: 14, weight: 700, color: '#15803d' }))),
        stem: 'Lines m and n are parallel. What is the measure of the alternate interior angle z?',
        suffix: '°', answer: [115], hint: 'Alternate interior angles on parallel lines are equal.',
        explain: 'Because m ∥ n, alternate interior angles are equal, so z = **115°**.' },
      { type: 'mc', skill: angShapes, stem: 'A triangle has two angles measuring 42° and 96°. What is the third angle, and how is the triangle classified?',
        choices: ['42°; obtuse isosceles triangle', '42°; acute isosceles triangle', '52°; right scalene triangle', '84°; acute scalene triangle'], answer: 0,
        hint: 'Subtract 42° + 96° from 180°, then check whether any angle is > 90° and whether two angles match.',
        coach: [null, 'Check the 96° angle: any angle larger than 90° makes it an obtuse triangle.', 'Check 180 − (42 + 96) = 180 − 138 = 42, not 52.', 'Subtract 42 + 96 = 138 from 180° carefully.'],
        explain: '180° − (42° + 96°) = **42°**. Since one angle is > 90° (96°) and two angles are equal (42° and 42°), it is an **obtuse isosceles triangle**.' },
      { type: 'fill', skill: angShapes, stem: 'Three interior angles of a quadrilateral measure 105°, 82°, and 93°. What is the measure of the fourth angle?',
        suffix: '°', answer: [80], hint: 'All four angles of any quadrilateral add to 360°.',
        explain: '105 + 82 + 93 = 280°. Fourth angle = 360° − 280° = **80°**.' },
      { type: 'mc', skill: angAlg, stem: 'Two **complementary** angles measure (2x + 10)° and (x + 20)°. Find x and the measure of the **larger** angle.',
        choices: ['x = 50; larger angle = 110°', 'x = 20; larger angle = 50°', 'x = 20; larger angle = 40°', 'x = 10; larger angle = 30°'], answer: 1,
        hint: 'Complementary angles add to 90° (not 180°): solve (2x + 10) + (x + 20) = 90, then plug x into both angles.',
        coach: ['180° is for supplementary angles; complementary angles add to 90°.', null, '40° is 20 + 20, which is the smaller angle; 2(20) + 10 = 50° is larger.', 'Combine like terms carefully: 3x + 30 = 90 gives 3x = 60, so x = 20.'],
        explain: '3x + 30 = 90 → 3x = 60 → **x = 20**. The angles are 2(20) + 10 = **50°** and 20 + 20 = 40°, so the larger angle is **50°**.' },
      { type: 'mc', skill: angPara, stimulus: gateFig, contextInLesson: true,
        stem: 'Return to the wooden gate diagram above. Find the adjacent obtuse angle b on the top rail and the corresponding angle c on the bottom rail.',
        choices: ['b = 65° and c = 115°', 'b = 25° and c = 65°', 'b = 115° and c = 115°', 'b = 115° and c = 65°'], answer: 3,
        reflect: 'How can you check b and c against your opening prediction?',
        hint: 'b forms a 180° straight line with 65°, and c sits in the same top-right position on the parallel bottom rail.',
        coach: ['Check which angle is supplementary to 65° (b = 115°) and which corresponds to 65° (c = 65°).', 'Angles on a straight rail add to 180°, not 90°.', 'Corresponding angles on parallel rails are equal, so c matches 65°.', null],
        explain: 'b = 180° − 65° = **115°** (supplementary on the straight rail), and c = **65°** (corresponding angle on the parallel bottom rail).' }
    ],
    keyPoints: ['Complementary = 90°, supplementary = 180°, vertical angles = equal.', 'Parallel lines + transversal: corresponding, alternate interior, and alternate exterior angles are equal; same-side interior add to 180°.', 'Triangle angle sum = 180°; quadrilateral angle sum = 360°.', 'For algebraic angle problems, set up the geometry equation first, solve for x, then check what the question asks for.'],
    quiz: [
      { type: 'mc', skill: angPairs, followUp: true, stem: 'Angles A and B form a straight line. If ∠A = 64°, what is the measure and type of ∠B?',
        choices: ['26°, acute', '116°, obtuse', '64°, acute', '126°, obtuse'], answer: 1,
        hint: 'Angles forming a straight line are supplementary (sum to 180°).',
        coach: ['26° comes from subtracting from 90° instead of 180°.', null, 'A linear pair adds to 180° rather than being equal vertical angles.', 'Check 180 − 64 carefully: 180 − 60 = 120, minus 4 = 116°.'],
        explain: '180° − 64° = **116°**, which is between 90° and 180°, so it is **obtuse**.' },
      { type: 'mc', skill: angPara, followUp: true, stimulus: F.fig(F.svg(340, 180, 'Two horizontal parallel lines cut by a transversal; the top-left exterior angle is 132 degrees and the bottom-right alternate exterior angle is labeled w', '<rect width="340" height="180" fill="#fff"/>' + F.line(30, 55, 310, 55, '#1e3a8a', 2.2) + F.line(30, 130, 310, 130, '#1e3a8a', 2.2) + F.line(105, 168, 235, 15, '#ea580c', 2.2) + F.text(174, 44, '132°', { size: 13, weight: 700, color: '#2563eb' }) + F.text(154, 150, 'w', { size: 14, weight: 700, color: '#15803d' }))),
        stem: 'In the parallel lines cut by a transversal above, what is the measure of alternate exterior angle w?',
        choices: ['48°', '90°', '132°', '42°'], answer: 2,
        hint: 'Alternate exterior angles on parallel lines are equal.',
        coach: ['48° is the supplementary acute angle, whereas w is alternate exterior (and obtuse).', 'The transversal does not meet the lines at right angles.', null, '42° does not satisfy either equality or 180° supplement with 132°.'],
        explain: 'Alternate exterior angles formed by parallel lines are equal, so w = **132°**.' },
      { type: 'fill', skill: angShapes, followUp: true, stem: 'An **isosceles** triangle has a top vertex angle of 40° and two equal base angles. What is the measure of **each** base angle?',
        suffix: '°', answer: [70], hint: 'Subtract 40° from 180°, then divide equally between the two base angles.',
        explain: '180° − 40° = 140° left for two equal base angles: 140° ÷ 2 = **70°** each.' },
      { type: 'mc', skill: angShapes, stem: 'Which statement is always true about every **rhombus**?',
        choices: ['All four sides are equal and opposite angles are equal.', 'It has only one pair of parallel sides.', 'All four angles must be 90°.', 'All four angles have different measures.'], answer: 0,
        hint: 'Think of a rhombus as a "tilted square": four equal sides, opposite sides parallel, opposite angles equal.',
        coach: [null, 'A rhombus is a parallelogram, so BOTH pairs of opposite sides are parallel.', 'Only squares and rectangles require 90° angles; a rhombus can be slanted.', 'Opposite angles of any parallelogram (including a rhombus) are always equal.'],
        explain: 'A rhombus is a parallelogram with **four equal sides** and **equal opposite angles**.' },
      { type: 'fill', skill: angShapes, stem: 'In a parallelogram, one angle measures 68° and the angle next to it is supplementary. What is the measure of that adjacent angle?',
        suffix: '°', answer: [112], hint: 'Supplementary angles add to 180°.',
        explain: '180° − 68° = **112°**.' },
      { type: 'mc', skill: angAlg, followUp: true, stem: 'The three angles of a triangle measure (3x)°, (4x − 10)°, and (2x + 10)°. What is the measure of the **largest** angle?',
        choices: ['20°', '50°', '60°', '70°'], answer: 3,
        hint: 'Set the sum equal to 180° to find x, then plug x into each of the three angle expressions.',
        coach: ['20 is the value of x, not the largest angle! Plug x = 20 into 3x, 4x − 10, and 2x + 10.', '50° is 2(20) + 10, which is the smallest of the three angles.', '60° is 3(20), which is the middle angle—check 4(20) − 10.', null],
        explain: '3x + (4x − 10) + (2x + 10) = 180 → 9x = 180 → x = 20. The three angles are 60°, **70°**, and 50°, so the largest is **70°**.' },
      { type: 'fill', skill: angAlg, stem: 'Two vertical angles measure (5x − 12)° and (3x + 24)°. Solve for x.',
        answer: [18], hint: 'Vertical angles are equal, so set 5x − 12 = 3x + 24.',
        explain: '5x − 12 = 3x + 24 → 2x = 36 → **x = 18** (each angle is 78°).' },
      { type: 'mc', skill: angPara, stem: 'Lines r and s are perpendicular (r ⊥ s). Line t is parallel to line r (t ∥ r). How do lines t and s meet?',
        choices: ['They are perpendicular and form 90° angles.', 'They are parallel and never intersect.', 'They form 45° acute angles.', 'Cannot be determined from the given information.'], answer: 0,
        hint: 'If r meets s at 90° and t runs in the exact same direction as r, what angle does t make with s?',
        coach: [null, 'Since r crosses s, a line parallel to r must also cross s.', 'Corresponding angles stay equal: 90° on r corresponds to 90° on t.', 'Perpendicularity and parallelism fix the exact corresponding angle between t and s at 90°.'],
        explain: 'Since t ∥ r and r ⊥ s, corresponding angles make t meet s at **90° (perpendicular)**.' }
    ],
    recall: [
      { type: 'fill', skill: angPairs, stem: 'Two angles are complementary. One measures 27°. What is the measure of the other angle?',
        suffix: '°', answer: [63], hint: 'Subtract 27° from 90°.',
        explain: '90° − 27° = **63°**.' },
      { type: 'mc', skill: angPairs, stem: 'Two straight lines cross and form a 54° angle. What are the measures of the angle opposite it and an angle directly beside it on the same line?',
        choices: ['54° and 126°', '54° and 36°', '126° and 126°', '54° and 54°'], answer: 0,
        hint: 'Opposite (vertical) angles are equal, and adjacent angles along a line add to 180°.',
        coach: [null, '36° uses 90° instead of 180° for the straight line.', 'The opposite vertical angle equals 54°, not 126°.', 'Adjacent angles on a line add to 180° (180° − 54° = 126°).'],
        explain: 'Vertical angle = **54°**; supplementary angle next to it = 180° − 54° = **126°**.' },
      { type: 'mc', skill: angPara, stimulus: F.fig(F.svg(340, 180, 'Two horizontal parallel lines cut by a transversal; the interior angle on the right of the top line is 118 degrees and the same-side interior angle on the right of the bottom line is labeled k', '<rect width="340" height="180" fill="#fff"/>' + F.line(30, 55, 310, 55, '#1e3a8a', 2.2) + F.line(30, 130, 310, 130, '#1e3a8a', 2.2) + F.line(105, 168, 235, 15, '#ea580c', 2.2) + F.text(214, 72, '118°', { size: 13, weight: 700, color: '#2563eb' }) + F.text(162, 120, 'k', { size: 14, weight: 700, color: '#15803d' }))),
        stem: 'In the parallel lines cut by a transversal above, what is the measure of same-side interior angle k?',
        choices: ['118°', '72°', '62°', '28°'], answer: 2,
        hint: 'Same-side interior angles add to 180°.',
        coach: ['k is acute while 118° is obtuse; same-side interior angles are supplementary, not equal.', 'Check 180 − 118 carefully: 180 − 110 = 70, minus 8 = 62.', null, 'Subtract 118 from 180°, not from 146°.'],
        explain: 'Same-side interior angles add to 180°: k = 180° − 118° = **62°**.' },
      { type: 'fill', skill: angPara, stem: 'Two parallel lines are cut by a transversal. One **corresponding** angle is 83°. What is its matching corresponding angle?',
        suffix: '°', answer: [83], hint: 'Corresponding angles on parallel lines are equal.',
        explain: 'Corresponding angles on parallel lines have the exact same measure: **83°**.' },
      { type: 'mc', skill: angShapes, stem: 'A triangle has angles of 90°, 35°, and 55° and three sides of different lengths. How is it classified?',
        choices: ['Acute scalene triangle', 'Right isosceles triangle', 'Obtuse scalene triangle', 'Right scalene triangle'], answer: 3,
        hint: 'Check the largest angle (90°) and whether any sides or angles are equal.',
        coach: ['A 90° angle makes it a right triangle, not acute.', 'Isosceles requires two equal sides and two equal angles; here all three differ.', 'Obtuse requires an angle strictly greater than 90°.', null],
        explain: 'One 90° angle makes it **right**, and three unequal sides/angles make it **scalene**.' },
      { type: 'fill', skill: angShapes, stem: 'A quadrilateral has angles measuring 112°, 78°, and 90°. What is the measure of the fourth angle?',
        suffix: '°', answer: [80], hint: 'Subtract the sum of the three angles from 360°.',
        explain: '112 + 78 + 90 = 280°. Fourth angle = 360° − 280° = **80°**.' },
      { type: 'fill', skill: angAlg, stem: 'Two supplementary angles measure (4x)° and (2x + 30)°. Solve for x.',
        answer: [25], hint: 'Set 4x + (2x + 30) = 180 and solve for x.',
        explain: '6x + 30 = 180 → 6x = 150 → **x = 25** (angles are 100° and 80°).' },
      { type: 'mc', skill: angAlg, stem: 'In a triangle, the angles measure (x + 15)°, (2x)°, and (x + 25)°. What is the measure of the **smallest** angle?',
        choices: ['35°', '50°', '60°', '70°'], answer: 1,
        hint: 'Add all three expressions to 180° to find x, then evaluate all three angles.',
        coach: ['35 is the value of x, not the smallest angle! Plug x = 35 into x + 15, 2x, and x + 25.', null, '60° is 35 + 25; check x + 15 = 35 + 15 = 50°.', '70° is 2(35), which is the largest angle rather than the smallest.'],
        explain: '4x + 40 = 180 → 4x = 140 → x = 35. The angles are **50°**, 70°, and 60°, so the smallest is **50°**.' }
    ]
  });

  const paPerim = 'Find perimeter';
  const paArea = 'Find area of polygons';
  const paBack = 'Work backward from perimeter or area';

  L({
    id: 'm-perimeter-area',
    guided: true,
    objectives: ['Find perimeter of any polygon', 'Find the area of rectangles, squares, triangles, parallelograms and trapezoids', 'Work backward from a known perimeter or area to find a missing side'],
    examples: {
      [paPerim]: 'Perimeter',
      [paArea]: 'Area formulas',
      [paBack]: 'Working backward'
    },
    body: `
      **Quick check** · What is 12 × 7, and what is 12 + 7 + 12 + 7?

      :::solution Check your arithmetic
      12 × 7 = **84**, and 12 + 7 + 12 + 7 = **38**.
      :::

      You are building a rectangular garden bed that is 16 feet long and 8 feet wide. You need wood edging for the border and topsoil to cover the inside. Which measurement goes with the border, and which goes with the inside? Make a prediction before reading on.

      :::solution Check your prediction
      The border is the **perimeter** (measured in feet), and the inside space is the **area** (measured in square feet). You’ll calculate both for the garden bed at the end of the lesson.
      :::

      **Perimeter** is the distance **around** a shape (like a fence or edging). **Area** is the space **inside** (like carpet or topsoil). Area is measured in **square units** (ft², m²).

      If you watch the video, listen for how perimeter and area differ—and how to spot the true perpendicular height.

      {{video}}

      ${shapes}

      ## Perimeter

      **Perimeter** is the total distance around the outer edge of any flat polygon. You use it whenever you buy fencing, trim, or edging that follows a border.

      Why do the rectangle and square shortcuts work? A rectangle has two matching lengths and two matching widths, so adding all four sides gives two lengths plus two widths: P = 2l + 2w. A square has four equal sides, so P = 4s. For any other polygon, add all the side lengths.

      :::example A rectangular rug is 9 feet long and 5 feet wide. Find its perimeter.
      Two sides are 9 ft and two sides are 5 ft, so P = 2(9) + 2(5) = 18 + 10 = **28 ft**. Checking by adding all four sides: 9 + 5 + 9 + 5 = 28 ft.
      :::

      {{check:2}}

      ## Area formulas

      **Area** counts how many unit squares cover the inside of a flat shape. You use it to buy paint, carpet, turf, or tile.

      Why do these formulas look the way they do?
      - **Rectangle (lw):** A rectangle holds l squares across in w rows.
      - **Parallelogram (bh):** If you slice off the slanted triangle on one end and slide it to the other end, it forms a rectangle with the same base b and straight-up height h.
      - **Triangle (\\frac{1}{2}bh):** Two identical triangles fit together to make a parallelogram, so one triangle has half that area.
      - **Trapezoid (\\frac{1}{2}h(b_{1} + b_{2})):** A trapezoid’s width changes from b_{1} to b_{2}, so the formula uses the average of the two parallel bases, \\frac{b_{1} + b_{2}}{2}, times the height h.

      | Shape | Area | Formula-sheet note |
      |---|---|---|
      | Rectangle | A = lw | On formula sheet (memorize for speed) |
      | Square | A = s^2 | On formula sheet (memorize for speed) |
      | Triangle | A = \\frac{1}{2}bh | On formula sheet (memorize for speed) |
      | Parallelogram | A = bh | On formula sheet |
      | Trapezoid | A = \\frac{1}{2}h(b_{1} + b_{2}) | On formula sheet |

      > [!tip] On the sheet, faster in your head
      > All five area formulas above—along with perimeter formulas for a square (4s), rectangle (2l + 2w), and triangle (s_{1} + s_{2} + s_{3})—appear on the official GED Math formula sheet. Memorizing lw, s^2, and \\frac{1}{2}bh still saves valuable test time.

      > [!warn] Height must be straight up and down
      > The **height** (h) is always measured at a right angle (90°) to the base. It is often a dashed line, not a side.

      ${heightFigs}

      :::example A triangle has a base of 10 cm and a height of 7 cm. Find its area.
      A = \\frac{1}{2}(10)(7) = **35 cm²**
      :::

      :::example A trapezoid has bases of 8 ft and 12 ft and a height of 5 ft.
      A = \\frac{1}{2}(5)(8 + 12) = \\frac{1}{2}(5)(20) = **50 ft²**
      :::

      {{check:3}}

      {{check:0}}

      ### Where did this go off track?

      {{check:4}}

      ## Working backward

      **Working backward** means starting with a known area or perimeter and using inverse operations to find a missing side. You use this when you know how much space you need and want to check the missing dimension.

      Why does division undo an area formula? Because area multiplies length by width (A = lw), dividing the area by one known side leaves the other side. For a square’s perimeter (P = 4s), dividing by 4 gives one side.

      :::example A rectangle has an area of 72 m² and a length of 9 m. Find its width.
      Since A = lw, divide the area by the known length: w = 72 ÷ 9 = **8 m**. Check: 9 × 8 = 72 m².
      :::

      {{check:1}}

      ## Back to the garden bed

      Use both perimeter and area to finish planning the 16 ft by 8 ft garden bed from the start of the lesson.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: paArea, stem: 'A room is 14 feet by 11 feet. How many square feet of carpet are needed to cover the floor?', answer: [154], suffix: 'ft²',
        hint: 'Carpet covers the inside, so multiply length by width.',
        explain: 'A = lw = 14 × 11 = **154 ft²**.' },
      { type: 'fill', skill: paBack, stem: 'A square has a perimeter of 36 inches. What is its area?', answer: [81], suffix: 'in²',
        hint: 'First divide the perimeter by 4 to find one side, then square that side.',
        explain: 'Side = 36 ÷ 4 = 9. Area = 9² = **81 in²**.' },
      { type: 'fill', skill: paPerim, stem: 'A rectangular porch is 13 ft long and 6 ft wide. Complete the perimeter calculation: 2(13) + 2(6) = 26 + [[0]]', answer: [12],
        hint: 'Multiply the width (6 ft) by 2 for the two short sides.',
        explain: '2 × 6 = **12**, giving a total perimeter of 26 + 12 = 38 ft.' },
      { type: 'fill', skill: paArea, stem: 'A trapezoid has bases of 6 ft and 14 ft and a height of 7 ft. In A = \\frac{1}{2}h(b_{1} + b_{2}), what is the sum of the two bases b_{1} + b_{2}?', answer: [20], suffix: 'ft',
        hint: 'Add the two parallel bases inside the parentheses first.',
        explain: '6 + 14 = **20 ft**. Then A = \\frac{1}{2}(7)(20) = 70 ft².' },
      { type: 'mc', skill: paArea, stem: 'A parallelogram has a base of 12 cm, a slanted side of 8 cm, and a height of 5 cm. Devon finds its area as 12 × 8 = 96 cm². What went wrong?',
        choices: ['Devon forgot to divide by 2.', 'Devon should have added 12 + 8 + 12 + 8.', 'Devon multiplied by the slanted side instead of the perpendicular height; the area is 12 × 5 = 60 cm².', 'Nothing; 96 cm² is correct.'], answer: 2,
        hint: 'Which measurement meets the base at a 90° right angle?',
        coach: ['Dividing by 2 is for triangles, not parallelograms. Look at which side Devon multiplied by 12.', 'Adding all four sides gives perimeter, not area. Which number is the true height?', null, 'Check the diagram rule: can a slanted side be the height of a parallelogram?'],
        explain: 'Height must be perpendicular to the base. Using 5 cm instead of the slanted 8 cm side gives A = 12 × 5 = **60 cm²**.' },
      { type: 'mc', skill: paPerim, stem: 'Return to the 16 ft by 8 ft garden bed. How much wood edging (perimeter) and how much topsoil coverage (area) do you need?',
        choices: ['24 ft of edging and 128 ft² of topsoil', '48 ft of edging and 48 ft² of topsoil', '128 ft of edging and 48 ft² of topsoil', '48 ft of edging and 128 ft² of topsoil'], answer: 3,
        reflect: 'How did you keep perimeter and area straight?',
        hint: 'Perimeter adds all four sides: 2(16) + 2(8). Area multiplies length by width: 16 × 8.',
        coach: ['24 ft is only one length plus one width. Don’t forget the other two sides.', '48 ft is the perimeter, but area multiplies 16 × 8.', 'Those two numbers are swapped: the border is perimeter (ft) and the inside is area (ft²).', null],
        explain: 'P = 2(16) + 2(8) = **48 ft** of edging, and A = 16 × 8 = **128 ft²** of topsoil.' }
    ],
    keyPoints: ['Perimeter = add the sides. Area = square units inside.', 'All five polygon area formulas are on the GED formula sheet—memorize lw, s² and ½bh anyway for speed.', 'Height is always perpendicular to the base.'],
    quiz: [
      { type: 'fill', skill: paArea, stem: 'A parallelogram has a base of 15 m and a height of 6 m. What is its area?', answer: [90], suffix: 'm²',
        hint: 'For a parallelogram, multiply base by perpendicular height.',
        explain: 'A = bh = 15 × 6 = **90 m²**.' },
      { type: 'mc', skill: paPerim, followUp: true, stem: 'A rectangular yard is 40 ft long and 25 ft wide. How much fencing is needed to go around it?', choices: ['65 ft', '130 ft', '1,000 ft', '105 ft'], answer: 1,
        hint: 'Fencing goes around all four sides: P = 2l + 2w.',
        coach: ['65 ft covers only two sides (40 + 25). How much is needed for all four sides?', null, '1,000 ft² is the area inside the yard, not the fence around it.', 'Double both 40 and 25: 2(40) + 2(25).'],
        explain: 'P = 2(40) + 2(25) = **130 ft**.' },
      { type: 'fill', skill: paArea, followUp: true, stem: 'A triangular sail has a base of 6 m and a height of 9 m. What is its area?', answer: [27], suffix: 'm²',
        hint: 'Use A = \\frac{1}{2}bh for a triangle.',
        explain: '\\frac{1}{2}(6)(9) = **27 m²**.' },
      { type: 'mc', skill: paArea, stem: 'A trapezoid has bases 10 in and 16 in and a height of 4 in. What is its area?', choices: ['52 in²', '104 in²', '30 in²', '640 in²'], answer: 0,
        hint: 'Add the two bases first, multiply by the height, then take half.',
        coach: [null, '104 in² is h(b_{1} + b_{2}). Remember the \\frac{1}{2} in the trapezoid formula.', '30 is the sum of the three numbers. Use A = \\frac{1}{2}h(b_{1} + b_{2}).', 'Add the two bases (10 + 16) instead of multiplying them together.'],
        explain: '\\frac{1}{2}(4)(10 + 16) = 2 × 26 = **52 in²**.' },
      { type: 'fill', skill: paBack, followUp: true, stem: 'A rectangle has an area of 96 cm² and a width of 6 cm. What is its length?', answer: [16], suffix: 'cm',
        hint: 'Work backward from A = lw by dividing area by width.',
        explain: '96 ÷ 6 = **16 cm**.' },
      { type: 'mc', skill: paArea, stem: 'Paint covers 350 square feet per gallon. A wall is 30 ft long and 12 ft high. How many gallons are needed (rounded up to a whole gallon)?', choices: ['1', '2', '3', '4'], answer: 1,
        hint: 'Find the wall’s area first, then compare it to 350 ft².',
        coach: ['Find the wall area: 30 × 12 = 360 ft². Can 1 gallon (350 ft²) cover 360 ft²?', null, 'Two gallons cover 700 ft², which is already more than 360 ft².', 'Check the wall area (30 × 12 = 360 ft²) and divide by 350.'],
        explain: 'Area = 360 ft². 360 ÷ 350 ≈ 1.03, so you need **2 gallons**.' }
    ],
    recall: [
      { type: 'fill', skill: paPerim, stem: 'A triangular garden border has sides of 11 ft, 14 ft, and 17 ft. What is its perimeter?', answer: [42], suffix: 'ft',
        hint: 'Add all three side lengths.',
        explain: '11 + 14 + 17 = **42 ft**.' },
      { type: 'mc', skill: paPerim, stem: 'A rectangular picture frame is 18 in long and 13 in wide. How many inches of molding go around the outside?', choices: ['62 in', '31 in', '234 in', '49 in'], answer: 0,
        hint: 'Use P = 2l + 2w for all four sides.',
        coach: [null, '31 in is only two sides (18 + 13). Double it for all four sides.', '234 in² is the area inside the frame, not the perimeter around it.', 'Double both 18 and 13, then add: 36 + 26.'],
        explain: 'P = 2(18) + 2(13) = 36 + 26 = **62 in**.' },
      { type: 'fill', skill: paArea, stem: 'A triangular banner has a base of 16 cm and a height of 9 cm. What is its area?', answer: [72], suffix: 'cm²',
        hint: 'Use A = \\frac{1}{2}bh.',
        explain: '\\frac{1}{2}(16)(9) = 8 × 9 = **72 cm²**.' },
      { type: 'mc', skill: paArea, stem: 'A trapezoid has bases of 7 m and 13 m and a height of 8 m. What is its area?', choices: ['160 m²', '28 m²', '80 m²', '104 m²'], answer: 2,
        hint: 'Add the bases (7 + 13), multiply by 8, and take half.',
        coach: ['160 m² leaves out the \\frac{1}{2}. Take half of 8 × 20.', '28 adds the three numbers. Use A = \\frac{1}{2}h(b_{1} + b_{2}).', null, 'Add 7 + 13 = 20 first, then compute \\frac{1}{2}(8)(20).'],
        explain: '\\frac{1}{2}(8)(7 + 13) = 4 × 20 = **80 m²**.' },
      { type: 'fill', skill: paBack, stem: 'A rectangle has an area of 117 ft² and a length of 13 ft. What is its width?', answer: [9], suffix: 'ft',
        hint: 'Divide the area by the known length.',
        explain: '117 ÷ 13 = **9 ft**.' },
      { type: 'mc', skill: paBack, stem: 'A square patio has a perimeter of 52 ft. What is its area?', choices: ['104 ft²', '169 ft²', '26 ft²', '208 ft²'], answer: 1,
        hint: 'Divide 52 by 4 to find one side, then square that side.',
        coach: ['Divide 52 by 4 first to find one side length, then multiply that side by itself.', null, '26 is half of 52, not one side of a 4-sided square.', 'Dividing 52 by 4 gives s = 13. Now find 13².'],
        explain: 'Side = 52 ÷ 4 = 13 ft. Area = 13² = **169 ft²**.' }
    ]
  });

  const cirForm = 'Find circumference and area of circles';
  const cirBack = 'Work backward from circumference or area';
  const cirPart = 'Find area of part-circles';

  L({
    id: 'm-circles',
    guided: true,
    objectives: ['Know radius, diameter and circumference', 'Find circumference and area of circles', 'Work backward from area or circumference'],
    examples: {
      [cirForm]: 'Circumference and area formulas',
      [cirBack]: 'Working backward',
      [cirPart]: 'Parts of circles'
    },
    body: `
      **Quick check** · What is 6^2, and what is half of 14?

      :::solution Check your arithmetic
      6^2 = 6 × 6 = **36**, and half of 14 is **7**.
      :::

      You are finishing a round tabletop with a 6-foot diameter. You need rubber trim for the rim and varnish for the top. If you accidentally plug the 6-foot diameter into the area formula instead of the radius, will your varnish estimate be too small or far too large? Make a prediction.

      :::solution Check your prediction
      **Far too large** — four times too large, because doubling the radius quadruples the area. You’ll find the exact trim and varnish amounts at the end of the lesson.
      :::

      If you watch the video, listen for the difference between radius and diameter before squaring.

      {{video}}

      <div class="figure"><svg viewBox="0 0 220 170" width="220" role="img" aria-label="Circle with radius and diameter labeled">
        <circle cx="110" cy="85" r="70" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
        <line x1="40" y1="85" x2="180" y2="85" stroke="#1e3a8a" stroke-width="2"/>
        <line x1="110" y1="85" x2="160" y2="35" stroke="#b91c1c" stroke-width="2"/>
        <circle cx="110" cy="85" r="3" fill="#1b2533"/>
        <text x="142" y="55" font-size="13" fill="#b91c1c">r</text><text x="72" y="102" font-size="13">diameter d</text>
      </svg></div>

      - **Radius (r):** center to edge
      - **Diameter (d):** all the way across through the center. **d = 2r**
      - **Circumference (C):** the distance around the circle
      - **π (pi)** ≈ 3.14. In every circle, dividing the distance around by the distance across always gives the same ratio, π. Use the π key on the calculator, or 3.14 if the question says so.

      ## Circumference and area formulas

      **Circumference** is the perimeter of a circle, and **circle area** is the number of unit squares inside it. Both formulas are provided on the official GED Math formula sheet, though memorizing them lets you solve rims, wheels, rugs, and tabletops without stopping to look them up.

      Why do these formulas work? Because C ÷ d = π for every circle, multiplying by d gives C = πd (or 2πr). For area, slicing a circle into thin wedges and arranging them side by side makes a near-rectangle with height r and base half the circumference (πr), giving A = r · πr = πr^2.

      :::key
      - **Circumference:** C = 2πr = πd
      - **Area:** A = πr^2
      :::

      :::example A circle has a diameter of 10 inches.
      - r = 10 ÷ 2 = 5 in
      - C = π(10) ≈ **31.4 in**
      - A = π(5)^2 = 25π ≈ **78.5 in²**
      :::

      > [!warn] Radius, not diameter
      > The area formula uses the **radius**. If you are given the diameter, divide by 2 first.

      ### Exact answers in terms of π

      When a GED question asks for an **exact** answer (or leaves π in the answer choices), do **not** multiply by 3.14—just keep π next to the number. For example, a circle with radius 5 in has exact area **25π in²** and exact circumference **10π in**.

      {{check:2}}

      {{check:0}}

      {{check:1}}

      {{check:6}}

      ### Where did this go off track?

      {{check:3}}

      ## Working backward

      **Working backward** with a circle means starting from a known circumference or area and undoing the formula to find the diameter or radius. You use this when you know how much material covers a circular space and need to find its width.

      Why does dividing by π come first? In both C = πd and A = πr^2, the last step was multiplying by π, so dividing by π undoes it. For area, you then take the square root to undo r^2.

      :::example A circle has an area of 50.24 cm² (use π = 3.14). Find its radius.
      Divide by π: r^2 = 50.24 ÷ 3.14 = 16. Take the square root: r = \\sqrt{16} = **4 cm**. Check: 3.14 × 4^2 = 50.24 cm².
      :::

      {{check:5}}

      ## Parts of circles

      A **semicircle** is half of a circle, and a **quarter circle** is one-fourth of a circle. You see these shapes in arched windows, curved counters, and the rounded ends of running tracks.

      Why do their area formulas have \\frac{1}{2} and \\frac{1}{4}? Half of a circle holds half the square units of a full circle (\\frac{1}{2}πr^2), and a quarter circle holds one-fourth (\\frac{1}{4}πr^2).

      ${partCircles}

      ## Back to the tabletop

      Use both circle formulas to find the rim trim and varnish area for the 6-foot-diameter tabletop from the opening.

      {{check:4}}
    `,
    checks: [
      { type: 'fill', skill: cirForm, stem: 'Find the circumference of a circle with radius 7 cm. Use π = 3.14 and round to the nearest tenth.', answer: [43.96, 44], tol: 0.05, suffix: 'cm',
        hint: 'Use C = 2πr with r = 7 and π = 3.14.',
        explain: 'C = 2πr = 2 × 3.14 × 7 = **43.96 ≈ 44.0 cm**.' },
      { type: 'mc', skill: cirForm, stem: 'A circular rug has a diameter of 8 feet. What is its area, to the nearest square foot?', choices: ['25 ft²', '50 ft²', '201 ft²', '64 ft²'], answer: 1,
        hint: 'Divide the diameter by 2 first to get the radius, then use A = πr².',
        coach: ['25 ft is the circumference (π × 8), not the area. Use A = πr².', null, '201 ft² uses the diameter (8²) instead of the radius (4²). Divide 8 by 2 first.', '64 is 8². Find r = 4, square it, and multiply by π.'],
        explain: 'r = 4. A = π(16) ≈ **50.3 ft²**.' },
      { type: 'fill', skill: cirForm, stem: 'A circular mirror has a diameter of 18 inches. Before using A = πr², what radius r should you substitute?', answer: [9], suffix: 'in',
        hint: 'The radius is half of the diameter.',
        explain: 'r = 18 ÷ 2 = **9 in**. Then A = π(9²) = 81π ≈ 254.3 in².' },
      { type: 'mc', skill: cirForm, stem: 'To find the area of a circular patio with a diameter of 10 feet, Priya computes 3.14 × 10² = 314 ft². What went wrong?',
        choices: ['Priya used the diameter instead of the radius; r = 5, so A ≈ 3.14 × 25 = 78.5 ft².', 'Priya should have multiplied 3.14 × 10 = 31.4 ft².', 'Priya forgot to multiply by 2.', 'Nothing; 314 ft² is correct.'], answer: 0,
        hint: 'Does A = πr² use the diameter or the radius?',
        coach: [null, '3.14 × 10 gives the circumference, not the area. Look at the number Priya squared.', 'Area does not multiply by 2; check whether 10 is the radius or the diameter.', '10 feet is all the way across (diameter). What is the radius?'],
        explain: 'The diameter is 10 ft, so the radius is 5 ft. A = 3.14 × 5² = **78.5 ft²**.' },
      { type: 'mc', skill: cirForm, stem: 'Return to the 6-foot-diameter tabletop (use π = 3.14). About how much rubber trim (circumference) and varnish area do you need?',
        choices: ['9.4 ft of trim and 28.3 ft² of varnish', '18.8 ft of trim and 113.0 ft² of varnish', '18.8 ft of trim and 28.3 ft² of varnish', '28.3 ft of trim and 18.8 ft² of varnish'], answer: 2,
        reflect: 'Why did you use 6 for the trim but 3 for the varnish?',
        hint: 'Use C = πd with d = 6, and A = πr² with r = 3.',
        coach: ['9.4 ft uses r = 3 instead of d = 6 for C = πd.', '113.0 ft² squares the diameter (6²) instead of the radius (3²).', null, 'Those two values are swapped: check which one is circumference (ft) and which is area (ft²).'],
        explain: 'C = 3.14 × 6 = 18.84 ≈ **18.8 ft** of trim. With r = 3, A = 3.14 × 9 = 28.26 ≈ **28.3 ft²** of varnish.' },
      { type: 'fill', skill: cirBack, stem: 'A circular sign has a circumference of 31.4 inches. Using π = 3.14, what is its diameter?', answer: [10], suffix: 'in',
        hint: 'Since C = πd, divide the circumference by 3.14.',
        explain: 'd = 31.4 ÷ 3.14 = **10 in**.' },
      { type: 'mc', skill: cirForm, stem: 'A circular fountain has a radius of 6 feet. What is its **exact** area in terms of π?',
        choices: ['12π ft²', '36π ft²', '6π ft²', '144π ft²'], answer: 1,
        hint: 'Leave π in the answer and square the radius in A = πr².',
        coach: ['12π ft is the circumference (2π × 6), not the area. Square the radius for area.', null, 'Square the radius 6 (6 × 6 = 36) in A = πr².', '6 ft is already the radius, not the diameter—use 6² rather than 12².'],
        explain: 'A = πr² = π(6²) = **36π ft²**.' }
    ],
    keyPoints: ['d = 2r.', 'C = πd = 2πr and A = πr² are on the GED formula sheet—memorize them anyway for speed.', 'Use the radius for area, and leave π as a symbol when asked for an exact answer.'],
    quiz: [
      { type: 'mc', skill: cirForm, followUp: true, stem: 'A wheel has a radius of 14 inches. About how far does it roll in one full turn? (π ≈ 3.14)', choices: ['44 in', '88 in', '615 in', '28 in'], answer: 1,
        hint: 'One full turn equals the wheel’s circumference: C = 2πr.',
        coach: ['44 in is π × 14, which forgets the 2 in C = 2πr.', null, '615 in² is the area of the wheel, not the distance around it.', '28 in is the diameter. Multiply the diameter by π ≈ 3.14.'],
        explain: 'One turn = circumference = 2π(14) ≈ **88 in**.' },
      { type: 'fill', skill: cirForm, stem: 'Find the area of a circle with radius 3 m. Use π = 3.14.', answer: [28.26], tol: 0.01, suffix: 'm²',
        hint: 'Square the radius first, then multiply by 3.14.',
        explain: '3.14 × 9 = **28.26 m²**.' },
      { type: 'mc', skill: cirBack, followUp: true, stem: 'A circle has a circumference of 18.84 cm. What is its diameter? (π = 3.14)', choices: ['3 cm', '6 cm', '9 cm', '12 cm'], answer: 1,
        hint: 'Since C = πd, divide C by 3.14.',
        coach: ['3 cm is the radius, not the diameter.', null, 'Check 18.84 ÷ 3.14 carefully.', '12 cm is twice the diameter. Divide 18.84 by 3.14.'],
        explain: 'd = C ÷ π = 18.84 ÷ 3.14 = **6 cm**.' },
      { type: 'mc', skill: cirPart, followUp: true, stem: 'A semicircle (half circle) has a diameter of 12 ft. What is its area, to the nearest whole number?', choices: ['57 ft²', '113 ft²', '226 ft²', '19 ft²'], answer: 0,
        hint: 'Find r = 6, compute the full circle area πr², and take half.',
        coach: [null, '113 ft² is the area of a full circle. Remember this is a semicircle (half).', '226 ft² doubles the full circle instead of halving it.', '19 ft is half the circumference, not half the area.'],
        explain: 'r = 6. Full circle: π(36) ≈ 113.1. Half: **≈ 57 ft²**.' },
      { type: 'mc', skill: cirForm, stem: 'If a circle\'s radius doubles, what happens to its area?', choices: ['It doubles', 'It triples', 'It becomes 4 times as large', 'It stays the same'], answer: 2,
        hint: 'Test r = 1 and r = 2 in A = πr².',
        coach: ['Circumference doubles when r doubles, but area squares r.', 'Squaring 2 gives 2², not 3.', null, 'Changing the radius changes the size of the circle. Compare π(1²) and π(2²).'],
        explain: 'A = πr². (2r)² = 4r², so the area becomes **4 times** as large.' },
      { type: 'mc', skill: cirForm, stem: 'A circular pizza has a diameter of 16 inches. What are its **exact** circumference and **exact** area in terms of π?',
        choices: ['C = 8π in and A = 64π in²', 'C = 16π in and A = 256π in²', 'C = 16π in and A = 64π in²', 'C = 32π in and A = 64π in²'], answer: 2,
        hint: 'Use d = 16 for C = πd, and half of 16 (r = 8) for A = πr².',
        coach: ['Circumference uses the full diameter (16π), not the radius (8π).', 'Area uses the radius r = 8 (so 8² = 64), not the diameter (16² = 256).', null, 'C = πd = 16π in (not 2πd).'],
        explain: 'C = πd = **16π in**. With r = 16 ÷ 2 = 8 in, A = π(8²) = **64π in²**.' }
    ],
    recall: [
      { type: 'fill', skill: cirForm, stem: 'Find the area of a circle with radius 11 cm. Use π = 3.14.', answer: [379.94], tol: 0.01, suffix: 'cm²',
        hint: 'Compute 11² first, then multiply by 3.14.',
        explain: '3.14 × 121 = **379.94 cm²**.' },
      { type: 'mc', skill: cirForm, stem: 'A circular pond has a diameter of 20 ft. Using π = 3.14, what is its circumference?', choices: ['31.4 ft', '314 ft', '125.6 ft', '62.8 ft'], answer: 3,
        hint: 'Use C = πd with d = 20.',
        coach: ['31.4 ft multiplies π by the radius (10) instead of the diameter (20).', '314 ft² is the area (π × 10²), not the circumference.', '125.6 ft doubles the diameter by mistake. Use C = πd.', null],
        explain: 'C = πd = 3.14 × 20 = **62.8 ft**.' },
      { type: 'fill', skill: cirBack, stem: 'A circle has an area of 200.96 m². Using π = 3.14, what is its radius?', answer: [8], suffix: 'm',
        hint: 'Divide 200.96 by 3.14 to get r², then take the square root.',
        explain: 'r² = 200.96 ÷ 3.14 = 64, so r = \\sqrt{64} = **8 m**.' },
      { type: 'mc', skill: cirBack, stem: 'A circular track has a circumference of 47.1 m. Using π = 3.14, what is its diameter?', choices: ['7.5 m', '15 m', '30 m', '147.9 m'], answer: 1,
        hint: 'Divide the circumference by 3.14.',
        coach: ['7.5 m is the radius (half the diameter).', null, '30 m doubles the diameter. Compute 47.1 ÷ 3.14.', '147.9 multiplies instead of dividing. Undo C = πd by dividing.'],
        explain: 'd = 47.1 ÷ 3.14 = **15 m**.' },
      { type: 'fill', skill: cirPart, stem: 'A quarter circle has a radius of 8 in. Using π = 3.14, what is its area?', answer: [50.24], tol: 0.01, suffix: 'in²',
        hint: 'Find the full circle area π(8²), then divide by 4.',
        explain: '\\frac{1}{4}(3.14)(64) = 3.14 × 16 = **50.24 in²**.' },
      { type: 'mc', skill: cirPart, stem: 'A semicircular window has a radius of 2 m. Using π = 3.14, what is its area?', choices: ['12.56 m²', '3.14 m²', '6.28 m²', '25.12 m²'], answer: 2,
        hint: 'Compute \\frac{1}{2}πr² with r = 2.',
        coach: ['12.56 m² is the full circle area. Take half for a semicircle.', '3.14 m² is a quarter circle. A semicircle is half of 12.56.', null, 'Check the formula: \\frac{1}{2} × 3.14 × 2².'],
        explain: '\\frac{1}{2}(3.14)(4) = **6.28 m²**.' },
      { type: 'fill', skill: cirForm, stem: 'A circular garden has a diameter of 14 ft. Give its exact circumference in terms of π: [[0]]π ft',
        answer: [14], hint: 'Use C = πd with d = 14.',
        explain: 'C = πd = **14**π ft.' },
      { type: 'mc', skill: cirPart, stem: 'A semicircle has a radius of 8 cm. What is its **exact** area in terms of π?',
        choices: ['64π cm²', '16π cm²', '32π cm²', '8π cm²'], answer: 2,
        hint: 'Take half of the full circle area \\frac{1}{2}πr² with r = 8.',
        coach: ['64π cm² is a full circle. Take half for a semicircle.', '16π cm² is a quarter circle (64π ÷ 4); divide by 2 for a semicircle.', null, 'Square the radius 8 (8² = 64) before taking half.'],
        explain: 'A = \\frac{1}{2}π(8²) = \\frac{1}{2}(64π) = **32π cm²**.' }
    ]
  });

  const pythSide = 'Find a missing side of a right triangle';
  const pythTriple = 'Spot right-triangle triples';
  const pythSpec = 'Use special right triangle ratios';
  const pythReal = 'Solve real-world right-triangle problems';

  L({
    id: 'm-pythagorean',
    guided: true,
    objectives: ['Identify the legs and hypotenuse of a right triangle', 'Use a² + b² = c² and special right-triangle ratios (45°-45°-90° and 30°-60°-90°) to find missing sides', 'Solve real-world problems like ladders and distances'],
    examples: {
      [pythSide]: 'Using the Pythagorean theorem',
      [pythTriple]: 'Common right-triangle sets',
      [pythSpec]: 'Special right triangles',
      [pythReal]: 'Real-world uses'
    },
    body: `
      **Quick check** · What is 8^2 + 6^2, and what is \\sqrt{100}?

      :::solution Check your arithmetic
      8^2 + 6^2 = 64 + 36 = **100**, and \\sqrt{100} = **10**.
      :::

      You lean a 10-foot ladder against a shed wall with its base 6 feet out from the wall. Will the top of the ladder reach higher than 10 feet, exactly 10 feet, or lower than 10 feet? Make a prediction.

      :::solution Check your prediction
      **Lower than 10 feet.** A slanted ladder can never reach as high as its own length; the ladder is the longest side of the right triangle. You’ll find the exact height at the end of the lesson.
      :::

      In any **right triangle** (one 90° angle), the two shorter sides meeting at the right angle are the **legs** (a and b), and the longest side, across from the right angle, is the **hypotenuse** (c).

      If you watch the video, listen for how to tell whether to add or subtract the squared sides.

      {{video}}

      <div class="figure"><svg viewBox="0 0 240 170" width="240" role="img" aria-label="Right triangle with legs a and b and hypotenuse c">
        <polygon points="30,140 200,140 30,30" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
        <polyline points="30,124 46,124 46,140" fill="none" stroke="#1e3a8a"/>
        <text x="14" y="90" font-size="14">a</text><text x="112" y="160" font-size="14">b</text><text x="124" y="78" font-size="14" font-weight="700">c</text>
      </svg></div>

      ## Using the Pythagorean theorem

      The **Pythagorean theorem** (a^2 + b^2 = c^2) is an equation that connects the three side lengths of any right triangle. You use it to find an unknown third side whenever you know the other two.

      Why does it work? Picture building a square on each of the three sides of a right triangle. The areas of the two smaller squares (a^2 and b^2) always add up to the exact area of the largest square (c^2). That is why finding the hypotenuse c uses addition, while finding a shorter leg uses subtraction (c^2 − a^2).

      :::key Pythagorean theorem (on the formula sheet)
      a^2 + b^2 = c^2
      :::

      :::example Find the hypotenuse: legs 6 and 8.
      6^2 + 8^2 = c^2 → 36 + 64 = 100 → c = \\sqrt{100} = **10**
      :::

      :::example Find a leg: hypotenuse 13, one leg 5.
      5^2 + b^2 = 13^2 → 25 + b^2 = 169 → b^2 = 144 → b = **12**
      :::

      > [!warn] c is always the longest side
      > When finding a leg, **subtract**. If your “leg” comes out longer than the hypotenuse, you added by mistake.

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Common right-triangle sets

      A **Pythagorean triple** is a set of three whole numbers that satisfy a^2 + b^2 = c^2. Recognizing common triples lets you spot right triangles and missing sides quickly without heavy arithmetic.

      Why do multiples of a triple still work? Multiplying all three sides by the same scale factor k multiplies every squared side by k^2, so the equation stays balanced: (3k)^2 + (4k)^2 = (5k)^2.

      3-4-5, 5-12-13, 8-15-17, and their multiples (6-8-10, 9-12-15). Spotting them saves time.

      ## Special right triangles

      **Special right triangles** are right triangles with fixed angle combinations—**45°-45°-90°** and **30°-60°-90°**—whose sides always follow exact ratios. Recognizing them lets you find *both* missing sides when you only know **one** side!

      Why do these fixed ratios hold? Because of the Pythagorean theorem:
      - **45°-45°-90° (half of a square):** Both legs have the same length s. By a² + b² = c², s² + s² = c² → 2s² = c², so the hypotenuse is **s\\sqrt{2}** (ratio **1 : 1 : \\sqrt{2}**).
      - **30°-60°-90° (half of an equilateral triangle):** The shortest leg (across from 30°) is s, the hypotenuse is **2s**, and by s² + b² = (2s)² → b² = 3s², the longer leg (across from 60°) is **s\\sqrt{3}** (ratio **1 : \\sqrt{3} : 2**).

      ${F.fig(F.svg(460, 150, 'Two special right triangles: 45-45-90 with legs s and hypotenuse s times square root of 2, and 30-60-90 with short leg s, long leg s times square root of 3, and hypotenuse 2s', '<rect width="460" height="150" fill="#fff"/><polygon points="30,120 130,120 30,20" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' + F.rightAngle(30, 120, 1, 0, 0, -1, 10) + F.text(42, 48, '45°', { size: 11 }) + F.text(98, 114, '45°', { size: 11 }) + F.text(16, 72, 's', { size: 13, italic: true, weight: 700 }) + F.text(80, 138, 's', { size: 13, italic: true, weight: 700, anchor: 'middle' }) + F.text(95, 62, 's√2', { size: 13, weight: 700, color: '#b91c1c' }) + '<polygon points="240,120 410,120 240,22" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + F.rightAngle(240, 120, 1, 0, 0, -1, 10) + F.text(250, 46, '60°', { size: 11 }) + F.text(374, 114, '30°', { size: 11 }) + F.text(224, 74, 's', { size: 13, italic: true, weight: 700 }) + F.text(325, 138, 's√3', { size: 13, weight: 700, anchor: 'middle' }) + F.text(338, 62, '2s', { size: 13, weight: 700, color: '#b91c1c' })), 'Special right-triangle side ratios let you jump straight from one side to the other two. Note that √2 ≈ 1.41 and √3 ≈ 1.73.')}

      :::example A 30°-60°-90° triangle has a hypotenuse of 14 cm. Find both legs.
      - The hypotenuse equals 2s = 14, so the shortest leg (across from 30°) is s = 14 ÷ 2 = **7 cm**.
      - The longer leg (across from 60°) is s\\sqrt{3} = **7\\sqrt{3} cm** (about 12.1 cm).
      :::

      {{check:5}}

      {{check:6}}

      ## Real-world uses

      A **right-triangle model** turns a real situation—like a wall meeting flat ground, a rectangular TV corner, or walking east then north—into a right triangle you can solve. You use it to find distances that are hard to measure directly.

      Why is spotting the 90° corner the key step? The side across from that right angle (the ladder, diagonal, or straight-line shortcut) is always the hypotenuse c.

      Ladders against walls, TV screen sizes (measured diagonally), shortcuts across a park, and the distance between two points on a graph.

      ${ladder}

      {{check:1}}

      ## Back to the shed ladder

      Now use the Pythagorean theorem to find the exact height of the 10-foot ladder from the opening question.

      {{check:4}}
    `,
    checks: [
      { type: 'fill', skill: pythSide, stem: 'A right triangle has legs of 9 and 12. How long is the hypotenuse?', answer: [15],
        hint: 'Square both legs, add them, and take the square root.',
        explain: '81 + 144 = 225, √225 = **15** (a multiple of 3-4-5).' },
      { type: 'mc', skill: pythReal, stem: 'A 25-foot ladder leans against a wall. Its base is 7 feet from the wall. How high up the wall does it reach?', choices: ['18 ft', '24 ft', '26 ft', '32 ft'], answer: 1,
        hint: 'The 25-foot ladder is the hypotenuse c, so subtract: 25² − 7².',
        coach: ['18 is 25 − 7 without squaring. Use 25² − 7² = h².', null, '26 ft is longer than the 25-foot ladder! Subtract instead of adding.', '32 is 25 + 7. A slanted ladder cannot reach higher than its own length.'],
        explain: '7² + h² = 25² → 49 + h² = 625 → h² = 576 → h = **24 ft**.' },
      { type: 'fill', skill: pythSide, stem: 'A right triangle has a hypotenuse of 10 and one leg of 8. Complete the equation to find the other leg: b² = 100 − [[0]]', answer: [64],
        hint: 'Square the known leg (8) before subtracting from 10² = 100.',
        explain: '8² = **64**, so b² = 100 − 64 = 36 and b = 6.' },
      { type: 'mc', skill: pythSide, stem: 'A right triangle has a hypotenuse of 15 and one leg of 9. Jordan writes 9² + 15² = 81 + 225 = 306, so the missing leg is √306 ≈ 17.5. What went wrong?',
        choices: ['Jordan forgot to multiply 9 and 15 by 2.', 'Jordan added instead of subtracting; a leg must be shorter than the hypotenuse, so b² = 15² − 9² = 144 and b = 12.', 'Jordan should have divided 15 by 9.', 'Nothing; 17.5 is correct.'], answer: 1,
        hint: 'Can a leg ever be longer than the hypotenuse (15)?',
        coach: ['Squaring means multiplying a number by itself, not by 2. Look at whether Jordan should add or subtract.', null, 'The Pythagorean theorem uses squares and addition/subtraction, not division.', 'Compare 17.5 to the hypotenuse 15. Can a leg be longer than the hypotenuse?'],
        explain: 'Because 15 is the hypotenuse, subtract: b² = 15² − 9² = 225 − 81 = 144, so b = **12**.' },
      { type: 'mc', skill: pythReal, stem: 'Return to the 10-foot ladder leaning against the shed with its base 6 feet from the wall. How high up the wall does it reach?',
        choices: ['4 ft', '11.7 ft', '16 ft', '8 ft'], answer: 3,
        reflect: 'How did your opening prediction help you rule out 11.7 ft right away?',
        hint: 'The ladder (10 ft) is the hypotenuse c. Solve 6² + h² = 10².',
        coach: ['4 ft is 10 − 6 without squaring. Use 10² − 6².', '11.7 ft comes from adding 10² + 6², which is longer than the 10-foot ladder.', '16 ft adds 10 + 6. A ladder cannot reach higher than its own length.', null],
        explain: '6² + h² = 10² → 36 + h² = 100 → h² = 64 → h = **8 ft**.' },
      { type: 'mc', skill: pythSpec, stem: 'A 45°-45°-90° right triangle has legs of length 7 cm. What is the exact length of its hypotenuse?',
        choices: ['7 cm', '7\\sqrt{2} cm', '14 cm', '7\\sqrt{3} cm'], answer: 1,
        hint: 'In a 45°-45°-90° triangle, the side ratios are s : s : s√2.',
        coach: ['7 cm is a leg; the hypotenuse is longer than either leg.', null, 'Multiply the leg by \\sqrt{2} (about 1.41), not by 2.', '\\sqrt{3} belongs to a 30°-60°-90° triangle, not a 45°-45°-90° triangle.'],
        explain: 'By the 45°-45°-90° ratio 1 : 1 : \\sqrt{2}, hypotenuse = **7\\sqrt{2} cm**.' },
      { type: 'fill', skill: pythSpec, stem: 'In a 30°-60°-90° right triangle, the shortest leg (opposite the 30° angle) is 6 inches. How long is the hypotenuse?',
        suffix: 'in', answer: [12], hint: 'In a 30°-60°-90° triangle, the hypotenuse is twice the shortest leg (2s).',
        explain: 'The hypotenuse is 2s = 2(6) = **12 in**.' }
    ],
    keyPoints: ['Only for right triangles.', 'c is the hypotenuse, across from the right angle.', 'Finding c: add, then square root. Finding a leg: subtract, then square root.', 'Special right triangles: 45°-45°-90° has sides s, s, s√2; 30°-60°-90° has sides s, s√3, 2s.'],
    quiz: [
      { type: 'fill', skill: pythSide, followUp: true, stem: 'Legs are 5 and 12. Find the hypotenuse.', answer: [13],
        hint: 'Add 5² + 12², then take the square root.',
        explain: '25 + 144 = 169 → **13**.' },
      { type: 'fill', skill: pythSide, stem: 'The hypotenuse is 17 and one leg is 8. Find the other leg.', answer: [15],
        hint: 'Subtract 17² − 8², then take the square root.',
        explain: '289 − 64 = 225 → **15**.' },
      { type: 'mc', skill: pythReal, followUp: true, stem: 'A TV screen is 32 inches wide and 18 inches tall. About how long is its diagonal?', choices: ['37 in', '50 in', '42 in', '26 in'], answer: 0,
        hint: 'The diagonal is the hypotenuse: √(32² + 18²).',
        coach: [null, '50 in is 32 + 18. Use 32² + 18² and take the square root.', 'Check √(1,024 + 324) = √1,348.', '26 in is shorter than the 32-inch width! The diagonal must be the longest side.'],
        explain: '32² + 18² = 1,024 + 324 = 1,348. √1,348 ≈ **36.7 in**.' },
      { type: 'mc', skill: pythTriple, followUp: true, stem: 'Which set of side lengths forms a right triangle?', choices: ['4, 5, 6', '6, 8, 10', '5, 10, 12', '7, 8, 9'], answer: 1,
        hint: 'Test which set satisfies a² + b² = c² with the largest number as c.',
        coach: ['4² + 5² = 41, not 6² = 36.', null, '5² + 10² = 125, not 12² = 144.', '7² + 8² = 113, not 9² = 81.'],
        explain: '6² + 8² = 36 + 64 = 100 = 10² ✓' },
      { type: 'mc', skill: pythReal, stem: 'What is the distance between the points (1, 2) and (4, 6)?', choices: ['3', '4', '5', '7'], answer: 2,
        hint: 'Find the horizontal change (4 − 1) and vertical change (6 − 2) as the two legs.',
        coach: ['3 is only the horizontal distance. Combine it with the vertical distance of 4.', '4 is only the vertical distance. Combine it with the horizontal distance of 3.', null, '7 adds 3 + 4. The straight-line distance is the hypotenuse: √(3² + 4²).'],
        explain: 'Horizontal 3, vertical 4. √(9 + 16) = **5**.' },
      { type: 'mc', skill: pythReal, stem: 'Ana walks 30 m east, then 40 m north. How far is she from her starting point in a straight line?', choices: ['50 m', '70 m', '35 m', '10 m'], answer: 0,
        hint: 'East and north meet at 90°, so 30 and 40 are the legs.',
        coach: [null, '70 m is the total distance Ana walked, not the straight-line shortcut.', '35 m is shorter than the 40 m leg! The straight-line distance is the hypotenuse.', '10 m is 40 − 30. Use 30² + 40² = c².'],
        explain: '30² + 40² = 2,500. √2,500 = **50 m**.' },
      { type: 'mc', skill: pythSpec, followUp: true, stem: 'A diagonal path cuts across a 10 ft by 10 ft square garden, forming two 45°-45°-90° triangles. What is the **exact** length of the diagonal path?',
        choices: ['10 ft', '20 ft', '10\\sqrt{2} ft', '10\\sqrt{3} ft'], answer: 2,
        hint: 'Use the 45°-45°-90° ratio s : s : s\\sqrt{2} with s = 10.',
        coach: ['10 ft is the side length; a square’s diagonal is longer than its side.', '20 ft doubles 10; multiply by \\sqrt{2} instead of 2.', null, '\\sqrt{3} is for 30°-60°-90° triangles; a square’s half uses 45°-45°-90° (\\sqrt{2}).'],
        explain: 'The diagonal is the hypotenuse of a 45°-45°-90° triangle with legs 10 ft: **10\\sqrt{2} ft**.' },
      { type: 'mc', skill: pythSpec, stem: 'A 30°-60°-90° triangle has a hypotenuse of 18 m. What is the exact length of the **longer leg** (opposite the 60° angle)?',
        choices: ['9 m', '9\\sqrt{2} m', '9\\sqrt{3} m', '18\\sqrt{3} m'], answer: 2,
        hint: 'First divide the hypotenuse by 2 to find the short leg s, then multiply s by \\sqrt{3}.',
        coach: ['9 m is the short leg (half of 18). Multiply it by \\sqrt{3} for the longer leg.', '\\sqrt{2} belongs to a 45°-45°-90° triangle; use \\sqrt{3} here.', null, 'Divide the hypotenuse 18 by 2 first to get s = 9 before multiplying by \\sqrt{3}.'],
        explain: 'Short leg s = 18 ÷ 2 = 9 m, so the longer leg is s\\sqrt{3} = **9\\sqrt{3} m**.' }
    ],
    recall: [
      { type: 'fill', skill: pythSide, stem: 'A right triangle has legs of 12 cm and 16 cm. What is the length of the hypotenuse?', answer: [20], suffix: 'cm',
        hint: 'Compute 12² + 16², then take the square root.',
        explain: '144 + 256 = 400, so c = \\sqrt{400} = **20 cm**.' },
      { type: 'mc', skill: pythSide, stem: 'A right triangle has a hypotenuse of 26 m and one leg of 10 m. What is the other leg?', choices: ['16 m', '28 m', '24 m', '18 m'], answer: 2,
        hint: 'Subtract: 26² − 10², then take the square root.',
        coach: ['16 is 26 − 10 without squaring. Use 26² − 10².', '28 m is longer than the hypotenuse (26 m)! Subtract instead of adding.', null, 'Check 676 − 100 = 576, then take √576.'],
        explain: '26² − 10² = 676 − 100 = 576, so b = \\sqrt{576} = **24 m**.' },
      { type: 'mc', skill: pythTriple, stem: 'Which set of side lengths forms a right triangle?', choices: ['9, 40, 41', '5, 7, 9', '8, 10, 14', '6, 9, 12'], answer: 0,
        hint: 'Check which set makes a² + b² = c².',
        coach: [null, '5² + 7² = 74, not 9² = 81.', '8² + 10² = 164, not 14² = 196.', '6² + 9² = 117, not 12² = 144.'],
        explain: '9² + 40² = 81 + 1,600 = 1,681 = 41² ✓' },
      { type: 'mc', skill: pythTriple, stem: 'Which side length completes a right triangle with legs 15 and 20?', choices: ['18', '30', '35', '25'], answer: 3,
        hint: 'Notice 15 and 20 are 5 times 3 and 4, or compute √(15² + 20²).',
        coach: ['18 is shorter than the 20 leg. The hypotenuse must be the longest side.', 'Check 15² + 20² = 225 + 400 = 625.', '35 is 15 + 20. Square the legs first, then take the square root.', null],
        explain: '15² + 20² = 225 + 400 = 625, and \\sqrt{625} = **25** (a multiple of 3-4-5).' },
      { type: 'fill', skill: pythReal, stem: 'A rectangular gate is 24 ft wide and 18 ft tall. How long is a diagonal brace from one corner to the opposite corner?', answer: [30], suffix: 'ft',
        hint: 'The diagonal is the hypotenuse of a right triangle with legs 24 and 18.',
        explain: '24² + 18² = 576 + 324 = 900, so c = \\sqrt{900} = **30 ft**.' },
      { type: 'mc', skill: pythReal, stem: 'A rectangular garden is 21 ft wide and 20 ft long. How long is the diagonal path across it?', choices: ['41 ft', '29 ft', '25 ft', '19 ft'], answer: 1,
        hint: 'Use 21² + 20² = c².',
        coach: ['41 ft is 21 + 20 (walking along two edges). Use √(21² + 20²).', null, 'Check 441 + 400 = 841. What is √841?', '19 ft is shorter than both sides! The diagonal is the longest side.'],
        explain: '21² + 20² = 441 + 400 = 841, and \\sqrt{841} = **29 ft**.' },
      { type: 'mc', skill: pythSpec, stem: 'A 45°-45°-90° right triangle has legs of 9 m. What is the exact length of its hypotenuse?',
        choices: ['9\\sqrt{2} m', '9\\sqrt{3} m', '18 m', '4.5\\sqrt{2} m'], answer: 0,
        hint: 'Multiply the leg length by \\sqrt{2}.',
        coach: [null, 'Use \\sqrt{2} for a 45°-45°-90° triangle (\\sqrt{3} is for 30°-60°-90°).', 'Multiply by \\sqrt{2} rather than 2.', 'The hypotenuse is larger than the leg 9, not smaller.'],
        explain: 'By the 45°-45°-90° side ratio, hypotenuse = **9\\sqrt{2} m**.' },
      { type: 'mc', skill: pythSpec, stem: 'In a 30°-60°-90° right triangle, the shortest leg is 5 cm. What are the lengths of the longer leg and the hypotenuse?',
        choices: ['5\\sqrt{2} cm and 10 cm', '5\\sqrt{3} cm and 10 cm', '10 cm and 5\\sqrt{3} cm', '5\\sqrt{3} cm and 15 cm'], answer: 1,
        hint: 'Longer leg = s\\sqrt{3} and hypotenuse = 2s.',
        coach: ['A 30°-60°-90° triangle uses \\sqrt{3} for the longer leg, not \\sqrt{2}.', null, 'Remember the hypotenuse (2s = 10 cm) is always the longest side (5\\sqrt{3} ≈ 8.66 cm).', 'The hypotenuse is 2s = 10 cm, not 3s.'],
        explain: 'With s = 5, longer leg = **5\\sqrt{3} cm** and hypotenuse = 2(5) = **10 cm**.' }
    ]
  });

  const volStraight = 'Find volume of prisms and cylinders';
  const volPointed = 'Find volume of pyramids, cones and spheres';
  const volMissing = 'Find a missing dimension from volume';

  L({
    id: 'm-volume',
    guided: true,
    objectives: ['Find the volume of prisms, cylinders, pyramids, cones and spheres', 'Use the formula sheet correctly', 'Solve for a missing dimension'],
    examples: {
      [volStraight]: 'Volume formulas (all on the formula sheet)',
      [volPointed]: 'Pointed solids and spheres',
      [volMissing]: 'Solving for a missing dimension'
    },
    body: `
      **Quick check** · What is the area of a 6 cm by 4 cm rectangle, and what is 4^3?

      :::solution Check your arithmetic
      6 × 4 = **24 cm²**, and 4^3 = 4 × 4 × 4 = **64**.
      :::

      A planter box is 4 feet long, 2 feet wide, and 1.5 feet deep. Soil is sold in 2-cubic-foot bags. Will 4 bags be enough to fill the planter, or will you need more? Make an estimate before reading on.

      :::solution Check your estimate
      **You will need more than 4 bags.** Four bags hold 8 ft³, and the box holds more than that. You’ll find the exact volume and bag count at the end of the lesson.
      :::

      **Volume** is the space **inside** a 3-D object: how much it holds. It is measured in **cubic units** (in³, ft³, cm³).

      If you watch the video, listen for what the capital letter B stands for in the volume formulas.

      {{video}}

      ## Volume formulas (all on the formula sheet)

      **Volume** counts how many unit cubes fit inside a 3-D solid, and **base area (B)** is the 2-D area of its bottom face. You use volume whenever you measure how much soil, water, concrete, or cargo a container holds.

      Why does V = Bh work for prisms and cylinders? The bottom layer holds B unit cubes, and stacking h identical layers straight up gives B × h cubes in all.

      ${solids}

      The shaded yellow face is the **base**. Its area is **B** in the formulas.

      | Solid | Volume | Notes |
      |---|---|---|
      | Rectangular prism (box) | V = Bh = lwh | B = area of the base |
      | Triangular prism | V = Bh | B = \\frac{1}{2}b_{\\text{tri}}h_{\\text{tri}} (triangle base) |
      | Cube | V = s^3 | |
      | Cylinder | V = πr^2h | Base is a circle |
      | Pyramid | V = \\frac{1}{3}Bh | One-third of a prism |
      | Cone | V = \\frac{1}{3}πr^2h | One-third of a cylinder |
      | Sphere | V = \\frac{4}{3}πr^3 | |

      > [!key] B means base AREA
      > In V = Bh, **B** is a capital letter: the *area* of the base, not its length. Find B first.

      :::example A box is 8 in long, 5 in wide and 3 in tall.
      V = 8 × 5 × 3 = **120 in³**
      :::

      :::example A cylinder has a radius of 3 m and height of 10 m.
      V = π(3)^2(10) = **90π m³** (exact) ≈ **282.7 m³**
      :::

      ### Triangular prisms

      For a **triangular prism** (such as a tent or ramp), the yellow base is a **triangle** and the prism’s "height" h is the length connecting the two triangular ends. Find the triangular base area **B = \\frac{1}{2} × base × triangle height** first, then multiply by the prism length.

      ${F.fig(F.svg(260, 175, 'Triangular prism with yellow-shaded triangular base of base 6 cm, triangle height 4 cm, and prism length 10 cm', '<rect width="260" height="175" fill="#fff"/><polygon points="30,140 130,140 75,65" fill="#fcd34d" fill-opacity=".85" stroke="#1e3a8a" stroke-width="2"/><polygon points="75,65 130,140 230,110 175,35" fill="#dbeafe" fill-opacity=".6" stroke="#1e3a8a" stroke-width="2"/>' + F.line(130, 110, 30, 140, '#64748b', 1.3, '4 3') + F.line(130, 110, 230, 110, '#64748b', 1.3, '4 3') + F.line(130, 110, 175, 35, '#64748b', 1.3, '4 3') + F.line(75, 65, 75, 140, '#b91c1c', 1.8, '4 3') + F.rightAngle(75, 140, 1, 0, 0, -1, 8) + F.text(80, 158, '6 cm', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(68, 108, '4 cm', { size: 12.5, anchor: 'end', weight: 700, color: '#b91c1c' }) + F.text(192, 134, '10 cm', { size: 12.5, weight: 700 })), 'Triangular base B = ½(6)(4) = 12 cm², so V = 12 × 10 = <strong>120 cm³</strong>.')}

      {{check:2}}

      {{check:0}}

      {{check:6}}

      ## Pointed solids and spheres

      **Pointed solids** (pyramids and cones) taper from a flat base to a single tip, while a **sphere** is a perfectly round 3-D ball. Their formulas let you find the capacity of funnels, silos, and spherical tanks.

      Why do pyramids and cones have \\frac{1}{3} in front? A cone fills a matching cylinder (same base and height) in exactly three pours, and a pyramid fills a matching prism in three pours, so each holds one-third of Bh. A sphere uses r^3 because it expands in all three dimensions.

      :::example A cone has a radius of 4 cm and height of 9 cm.
      V = \\frac{1}{3}π(16)(9) = 48π ≈ **150.8 cm³**
      :::

      {{check:1}}

      ### Where did this go off track?

      {{check:3}}

      ## Solving for a missing dimension

      **Solving for a missing dimension** means working backward from a known volume to find an unknown height, edge, or radius. You use inverse operations to undo the volume formula step by step.

      :::example Prism: A storage bin holds 180 ft³ and has a base 6 ft by 5 ft. How tall is it?
      B = 6 × 5 = 30 ft². Divide by B: h = 180 ÷ 30 = **6 ft**. Check: 6 × 5 × 6 = 180 ft³.
      :::

      :::example Cube, pyramid/cone, and sphere backward
      - **Cube (V = s^3):** If V = 64 in³, take the cube root: s = \\sqrt[3]{64} = **4 in**.
      - **Pyramid or cone (multiply by 3 first to undo \\frac{1}{3}):** A pyramid has V = 160 in³ and height 12 in. Multiply by 3: 3(160) = 480 = 12B → B = 480 ÷ 12 = **40 in²**.
      - **Sphere (V = \\frac{4}{3}πr^3):** If V = 288π cm³, cancel π, multiply by \\frac{3}{4} to get r^3 = 216, then take the cube root: r = \\sqrt[3]{216} = **6 cm**.
      :::

      {{check:4}}

      {{check:7}}

      {{check:8}}

      ## Back to the planter box

      Use rectangular prism volume to finish the soil order for the 4 ft × 2 ft × 1.5 ft planter box from the opening.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: volStraight, stem: 'A fish tank is 24 in long, 12 in wide and 16 in tall. What is its volume?', answer: [4608], suffix: 'in³',
        hint: 'Multiply length × width × height.',
        explain: '24 × 12 × 16 = **4,608 in³**.' },
      { type: 'mc', skill: volPointed, stem: 'A sphere has a radius of 3 inches. What is its volume, to the nearest whole number?', choices: ['38 in³', '113 in³', '85 in³', '339 in³'], answer: 1,
        hint: 'Use V = \\frac{4}{3}πr³ with r = 3 (so r³ = 27).',
        coach: ['38 in³ uses 3² = 9 instead of 3³ = 27.', null, '85 in³ leaves out the \\frac{4}{3} factor (27π ≈ 85). Multiply by \\frac{4}{3}.', '339 in³ multiplies by 4 without dividing by 3.'],
        explain: '\\frac{4}{3}π(27) = 36π ≈ **113 in³**.' },
      { type: 'fill', skill: volStraight, stem: 'A cylindrical water barrel has a diameter of 6 ft and a height of 5 ft. Before using V = πr²h, what is r²?', answer: [9],
        hint: 'Divide the diameter by 2 to get the radius, then square it.',
        explain: 'r = 6 ÷ 2 = 3 ft, so r² = **9**. Then V = π(9)(5) = 45π ≈ 141.4 ft³.' },
      { type: 'mc', skill: volPointed, stem: 'A square pyramid has a base 4 m on each side and a height of 9 m. Sam writes V = \\frac{1}{3}(4)(9) = 12 m³. What went wrong?',
        choices: ['Sam should not have multiplied by ⅓.', 'Sam multiplied 4 × 9 incorrectly.', 'B means base AREA, not side length; B = 4 × 4 = 16 m², so V = ⅓(16)(9) = 48 m³.', 'Nothing; 12 m³ is correct.'], answer: 2,
        hint: 'What does the capital letter B stand for in V = \\frac{1}{3}Bh?',
        coach: ['Pyramids always use \\frac{1}{3}Bh. Check what Sam plugged in for B.', '4 × 9 is 36, and one-third of 36 is 12. Look instead at what B represents.', null, '4 m is one edge of the square base, not its area. Find B = 4 × 4 first.'],
        explain: 'Capital B is the base area: B = 4 × 4 = 16 m². Then V = \\frac{1}{3}(16)(9) = **48 m³**.' },
      { type: 'fill', skill: volMissing, stem: 'A rectangular cooler has a volume of 240 in³ and a base that is 10 in by 6 in. How tall is it?', answer: [4], suffix: 'in',
        hint: 'Find the base area B = 10 × 6, then divide 240 by B.',
        explain: 'B = 10 × 6 = 60 in². h = 240 ÷ 60 = **4 in**.' },
      { type: 'mc', skill: volStraight, stem: 'Return to the planter box (4 ft long, 2 ft wide, 1.5 ft deep). How many 2-cubic-foot bags of soil do you need to fill it?',
        choices: ['6 bags', '12 bags', '4 bags', '8 bags'], answer: 0,
        reflect: 'Why did you divide the box volume by 2?',
        hint: 'Find V = 4 × 2 × 1.5 first, then divide by 2 ft³ per bag.',
        coach: [null, '12 ft³ is the total volume of the box. Each bag holds 2 ft³, so divide by 2.', '4 bags hold only 8 ft³. Find 4 × 2 × 1.5.', '8 ft² is the base area (4 × 2). Multiply by the depth (1.5 ft), then divide by 2.'],
        explain: 'V = 4 × 2 × 1.5 = 12 ft³. At 2 ft³ per bag, 12 ÷ 2 = **6 bags**.' },
      { type: 'fill', skill: volStraight, stem: 'A triangular prism has a triangular base with base 8 cm and triangle height 5 cm. The prism is 12 cm long. What is its volume?',
        suffix: 'cm³', answer: [240], hint: 'Find the triangular base area B = \\frac{1}{2}(8)(5) first, then multiply by 12.',
        explain: 'B = \\frac{1}{2}(8)(5) = 20 cm², so V = Bh = 20 × 12 = **240 cm³**.' },
      { type: 'fill', skill: volMissing, stem: 'A cone has an exact volume of 60π in³ and a radius of 6 in. What is its height?',
        suffix: 'in', answer: [5], hint: 'Plug r = 6 into V = \\frac{1}{3}πr²h = 60π, simplify 12πh = 60π, and solve for h.',
        explain: '\\frac{1}{3}π(36)h = 12πh = 60π → h = 60 ÷ 12 = **5 in**.' },
      { type: 'mc', skill: volMissing, stem: 'A sphere has an exact volume of 36π cm³. What is its radius?',
        choices: ['2 cm', '3 cm', '4.5 cm', '9 cm'], answer: 1,
        hint: 'Set \\frac{4}{3}πr³ = 36π, divide by π, multiply by \\frac{3}{4} to get r³, and take the cube root.',
        coach: ['Test r = 2: \\frac{4}{3}π(8) = \\frac{32}{3}π, too small.', null, 'After dividing 36 by \\frac{4}{3} to get r³ = 27, take the cube root (what cubed equals 27?).', '27 is r³, not r²—take the cube root rather than 27 ÷ 3.'],
        explain: '\\frac{4}{3}πr³ = 36π → r³ = 36 × \\frac{3}{4} = 27 → r = \\sqrt[3]{27} = **3 cm**.' }
    ],
    keyPoints: ['Volume is in cubic units (leave π as a symbol for exact answers).', 'Prism (including triangular prisms) and cylinder: V = Bh (base area × height).', 'Pyramid and cone: one-third of Bh (multiply by 3 first when working backward).', 'Sphere: V = (4/3)πr³; Cube: V = s³ (use cube roots when working backward).'],
    quiz: [
      { type: 'fill', skill: volStraight, followUp: true, stem: 'A cube has edges of 5 cm. What is its volume?', answer: [125], suffix: 'cm³',
        hint: 'For a cube, V = s³ = 5 × 5 × 5.',
        explain: '5³ = **125 cm³**.' },
      { type: 'mc', skill: volStraight, stem: 'A can is 6 in tall with a diameter of 4 in. What is its volume, to the nearest cubic inch?', choices: ['75 in³', '302 in³', '38 in³', '151 in³'], answer: 0,
        hint: 'Divide the diameter by 2 to get r = 2, then use V = πr²h.',
        coach: [null, '302 in³ uses the diameter (4²) instead of the radius (2²).', '38 in³ uses r instead of r². Compute π(2²)(6).', '151 in³ doubles the volume. Check π(4)(6) = 24π.'],
        explain: 'r = 2. V = π(4)(6) = 24π ≈ **75 in³**.' },
      { type: 'mc', skill: volPointed, followUp: true, stem: 'A pyramid has a square base 6 m on each side and a height of 10 m. What is its volume?', choices: ['360 m³', '120 m³', '200 m³', '60 m³'], answer: 1,
        hint: 'Find base area B = 6 × 6, then compute \\frac{1}{3}Bh.',
        coach: ['360 m³ is Bh (a prism). A pyramid is one-third of that.', null, 'Find B = 6² = 36 first, then take \\frac{1}{3}(36)(10).', '60 m³ leaves out half of the pyramid. Compute \\frac{1}{3}(36)(10).'],
        explain: 'B = 36. V = \\frac{1}{3}(36)(10) = **120 m³**.' },
      { type: 'fill', skill: volMissing, followUp: true, stem: 'A box has a volume of 360 ft³. Its base is 9 ft by 8 ft. How tall is it?', answer: [5], suffix: 'ft',
        hint: 'Find base area B = 9 × 8, then divide 360 by B.',
        explain: 'B = 72. h = 360 ÷ 72 = **5 ft**.' },
      { type: 'mc', skill: volPointed, stem: 'A cone and a cylinder have the same radius and height. How do their volumes compare?', choices: ['They are equal', 'The cone is 1/2 of the cylinder', 'The cone is 1/3 of the cylinder', 'The cone is 3 times the cylinder'], answer: 2,
        hint: 'Compare V = \\frac{1}{3}πr²h and V = πr²h.',
        coach: ['A cone tapers to a point, so it holds less than a matching cylinder.', 'Compare the fraction in front of the cone formula: is it \\frac{1}{2} or \\frac{1}{3}?', null, 'The cone is smaller than the cylinder, not larger.'],
        explain: 'Cone = \\frac{1}{3}πr²h, cylinder = πr²h. The cone is **one-third**.' },
      { type: 'mc', skill: volStraight, stem: 'A concrete slab is 10 ft by 12 ft and 0.5 ft thick. Concrete costs $4 per cubic foot. How much does the concrete cost?', choices: ['$60', '$240', '$480', '$120'], answer: 1,
        hint: 'Find the volume in cubic feet first (10 × 12 × 0.5), then multiply by $4.',
        coach: ['60 is the volume in cubic feet. Now multiply 60 by $4 per cubic foot.', null, '$480 forgets the 0.5 ft thickness (120 × 4).', 'Multiply 60 ft³ by $4, not $2.'],
        explain: 'V = 10 × 12 × 0.5 = 60 ft³. Cost: 60 × 4 = **$240**.' },
      { type: 'mc', skill: volStraight, stem: 'A triangular prism has a triangular base with base 10 ft and height 6 ft. The prism is 9 ft long. What is its volume?',
        choices: ['540 ft³', '270 ft³', '135 ft³', '180 ft³'], answer: 1,
        hint: 'First find the triangle base area B = \\frac{1}{2}(10)(6), then multiply by 9.',
        coach: ['540 ft³ forgets the \\frac{1}{2} in the area of the triangular base.', null, 'Take half of 10 × 6 once (giving B = 30), then multiply by 9.', 'Check B = \\frac{1}{2}(10)(6) = 30, then 30 × 9 = 270.'],
        explain: 'B = \\frac{1}{2}(10)(6) = 30 ft², and V = 30 × 9 = **270 ft³**.' },
      { type: 'fill', skill: volMissing, stem: 'A square pyramid has a volume of 128 m³ and a height of 6 m. What is the length of **one side** of its square base?',
        suffix: 'm', answer: [8], hint: 'Use V = \\frac{1}{3}Bh to solve for B first, then take \\sqrt{B} for one side of the square.',
        explain: '128 = \\frac{1}{3}B(6) = 2B → B = 64 m². Since the base is a square, side s = \\sqrt{64} = **8 m**.' },
      { type: 'fill', skill: volMissing, stem: 'A cubical storage box has a volume of 343 in³. What is the length of one edge?',
        suffix: 'in', answer: [7], hint: 'Find the number s such that s × s × s = 343.',
        explain: '7³ = 7 × 7 × 7 = 343, so each edge is **7 in**.' },
      { type: 'mc', skill: volPointed, stem: 'A cone has a radius of 5 m and a height of 9 m. What is its **exact** volume in terms of π?',
        choices: ['45π m³', '75π m³', '225π m³', '150π m³'], answer: 1,
        hint: 'Plug r = 5 and h = 9 into V = \\frac{1}{3}πr²h and keep π in the answer.',
        coach: ['Remember to square the radius (5² = 25) before multiplying by 9 and \\frac{1}{3}.', null, '225π m³ is a full cylinder (πr²h); divide by 3 for a cone.', 'Check \\frac{1}{3}(25)(9) = 25 × 3 = 75.'],
        explain: 'V = \\frac{1}{3}π(5²)(9) = \\frac{1}{3}π(25)(9) = **75π m³**.' }
    ],
    recall: [
      { type: 'fill', skill: volStraight, stem: 'A shipping crate is 7 ft long, 3 ft wide, and 4 ft tall. What is its volume?', answer: [84], suffix: 'ft³',
        hint: 'Multiply length × width × height.',
        explain: '7 × 3 × 4 = **84 ft³**.' },
      { type: 'mc', skill: volStraight, stem: 'A cylindrical silo has a radius of 5 m and a height of 8 m. What is its volume, to the nearest cubic meter? (Use π = 3.14.)', choices: ['126 m³', '209 m³', '251 m³', '628 m³'], answer: 3,
        hint: 'Use V = πr²h with r = 5 and h = 8.',
        coach: ['126 m³ uses r instead of r² (3.14 × 5 × 8).', '209 m³ divides by 3 as if it were a cone. A silo is a cylinder.', '251 m³ is the curved surface area (2πrh), not the volume.', null],
        explain: 'V = 3.14 × 25 × 8 = 3.14 × 200 = **628 m³**.' },
      { type: 'fill', skill: volPointed, stem: 'A cone has a radius of 6 cm and a height of 5 cm. Using π = 3.14, what is its volume?', answer: [188.4], tol: 0.05, suffix: 'cm³',
        hint: 'Use V = \\frac{1}{3}πr²h with r² = 36.',
        explain: '\\frac{1}{3}(3.14)(36)(5) = 3.14 × 60 = **188.4 cm³**.' },
      { type: 'mc', skill: volPointed, stem: 'A pyramid has a rectangular base 8 in by 5 in and a height of 6 in. What is its volume?', choices: ['240 in³', '80 in³', '120 in³', '40 in³'], answer: 1,
        hint: 'Find B = 8 × 5, then compute \\frac{1}{3}Bh.',
        coach: ['240 in³ is a full prism (Bh). Multiply by \\frac{1}{3} for a pyramid.', null, '120 in³ takes half instead of one-third.', '40 in² is only the base area B. Multiply by 6 and take one-third.'],
        explain: 'B = 8 × 5 = 40. V = \\frac{1}{3}(40)(6) = **80 in³**.' },
      { type: 'fill', skill: volMissing, stem: 'A rectangular tank holds 420 ft³ and has a base 10 ft by 7 ft. How deep is it?', answer: [6], suffix: 'ft',
        hint: 'Find B = 10 × 7, then divide 420 by B.',
        explain: 'B = 70 ft². Depth = 420 ÷ 70 = **6 ft**.' },
      { type: 'mc', skill: volMissing, stem: 'A cylindrical canister has a volume of 314 in³ and a base area of 78.5 in². How tall is the canister?', choices: ['2 in', '8 in', '4 in', '5 in'], answer: 2,
        hint: 'Since V = Bh, divide volume by base area.',
        coach: ['Check 78.5 × 2 = 157, which is half of 314.', '78.5 × 8 = 628, which is twice 314.', null, 'Check 314 ÷ 78.5 carefully.'],
        explain: 'h = 314 ÷ 78.5 = **4 in**.' },
      { type: 'fill', skill: volStraight, stem: 'A triangular-prism ramp has a triangular base of base 6 ft and triangle height 2 ft, and a prism width of 11 ft. What is its volume?',
        suffix: 'ft³', answer: [66], hint: 'Find the triangle area B = \\frac{1}{2}(6)(2), then multiply by 11.',
        explain: 'B = \\frac{1}{2}(6)(2) = 6 ft², so V = 6 × 11 = **66 ft³**.' },
      { type: 'fill', skill: volMissing, stem: 'A cube has a volume of 512 cm³. What is the length of one edge?',
        suffix: 'cm', answer: [8], hint: 'Find the number s such that s³ = 512.',
        explain: '8³ = 8 × 8 × 8 = 512, so each edge is **8 cm**.' },
      { type: 'fill', skill: volMissing, stem: 'A pyramid has a volume of 100 in³ and a base area of 25 in². What is its height?',
        suffix: 'in', answer: [12], hint: 'Multiply V by 3 first (since V = \\frac{1}{3}Bh), then divide by B = 25.',
        explain: '100 = \\frac{1}{3}(25)h → 300 = 25h → h = 300 ÷ 25 = **12 in**.' },
      { type: 'mc', skill: volMissing, stem: 'A sphere has an exact volume of 288π ft³. What is its radius?',
        choices: ['4 ft', '6 ft', '8 ft', '12 ft'], answer: 1,
        hint: 'Solve \\frac{4}{3}πr³ = 288π for r³ = 288 × \\frac{3}{4} = 216, then take the cube root.',
        coach: ['Test r = 4: \\frac{4}{3}π(64) is under 86π, too small.', null, 'Test r = 8: 8³ = 512, which gives over 680π.', '216 is r³, not r²; find what number cubed equals 216.'],
        explain: 'r³ = 288 × \\frac{3}{4} = 216, and \\sqrt[3]{216} = **6 ft**.' }
    ]
  });

  const saNet = 'Find surface area of prisms from a net';
  const saForm = 'Use surface area formulas for solids';
  const saBack = 'Work backward from surface area';
  const saChoice = 'Distinguish surface area from volume';

  L({
    id: 'm-surface-area',
    guided: true,
    objectives: ['Understand surface area as the total area of all faces', 'Use the surface area formulas on the formula sheet, including cone slant height and exact π answers', 'Work backward from prism or cube surface area and solve wrapping/painting problems'],
    examples: {
      [saNet]: 'Think of the net',
      [saForm]: 'Formula sheet versions',
      [saBack]: 'Working backward from surface area',
      [saChoice]: 'Volume or surface area?'
    },
    body: `
      **Quick check** · A rectangle is 6 in by 4 in. What is its area, and what is the area of two identical rectangles that size?

      :::solution Check your arithmetic
      One rectangle has area 6 × 4 = **24 in²**, so two of them have area **48 in²**.
      :::

      You are wrapping a gift box that measures 8 inches by 6 inches by 3 inches. You have a sheet of wrapping paper with an area of 150 square inches. Is that sheet big enough to cover all six faces? Make an estimate before reading on.

      :::solution Check your estimate
      **No, 150 in² is too small.** The top and bottom alone take 2 × 48 = 96 in², leaving only 54 in² for all four sides. You’ll find the exact surface area at the end of the lesson.
      :::

      **Surface area** is the total area of all the outside surfaces of a 3-D object: how much paper it takes to **wrap** it, or paint to **cover** it. It is in **square units**.

      If you watch the video, listen for how unfolding a solid into a flat net explains the surface area formulas.

      {{video}}

      ## Think of the net

      A **net** is the flat 2-D pattern you get when you unfold a 3-D object along its edges. Picturing the net helps you list every outside face so none gets left out.

      Why does SA = 2lw + 2lh + 2wh work for a box? Unfolding a box gives 6 rectangles in 3 matching opposite pairs: top and bottom (lw), front and back (lh), and left and right (wh). Surface area is the sum of their areas.

      ${boxNet}

      For a box l × w × h: SA = 2lw + 2lh + 2wh

      :::example A box is 5 cm × 4 cm × 3 cm.
      2(5·4) + 2(5·3) + 2(4·3) = 40 + 30 + 24 = **94 cm²**
      :::

      {{check:2}}

      {{check:0}}

      ## Formula sheet versions

      **Lateral area** is the area of only the side faces or curved wrap (without the top and bottom bases), while **total surface area** adds the base or bases too. The formula sheet separates these parts so you can solve both full-cover problems and side-only label problems.

      Why does a cylinder have SA = 2πrh + 2πr^2? Unrolling the curved side creates a rectangle whose width is the circle’s circumference (2πr) and height is h, giving 2πrh. Adding the top and bottom circles adds 2πr^2.

      | Solid | Surface area |
      |---|---|
      | Prism | SA = ph + 2B (p = perimeter of base, B = base area) |
      | Cylinder | SA = 2πrh + 2πr^2 |
      | Pyramid | SA = \\frac{1}{2}ps + B (s = slant height) |
      | Cone | SA = πrs + πr^2 |
      | Sphere | SA = 4πr^2 |

      ${cylNet}

      :::example A cylinder has r = 2 and h = 5.
      SA = 2π(2)(5) + 2π(2)^2 = 20π + 8π = **28π units²** (exact) ≈ **88 units²**
      :::

      ### Cone surface area: slant height s vs. height h

      A cone’s surface area formula **SA = πrs + πr²** uses the **slant height (s)** running up the sloped outside edge—*not* the straight-down perpendicular height (h) inside the cone. (If a problem gives only r and h, use the Pythagorean theorem r² + h² = s² to find s first!)

      ${F.fig(F.cone({ slant: true, r: '3 in', h: '4 in', s: '5 in' }), 'Use <strong>s = 5 in</strong> (slant height along the sloped side) for surface area, and <strong>h = 4 in</strong> (dashed height) for volume.')}

      :::example Find the exact total surface area of the cone above (r = 3 in, h = 4 in, s = 5 in).
      - Curved cone wrap: πrs = π(3)(5) = 15π in²
      - Circular bottom base: πr² = π(3²) = 9π in²
      - Total surface area: 15π + 9π = **24π in²** (≈ 75.4 in²)
      :::

      {{check:5}}

      ### Where did this go off track?

      {{check:3}}

      ## Working backward from surface area

      **Working backward from surface area** means starting with a known total surface area and solving for a missing edge or height:
      - **Cube (SA = 6s²):** Divide the total surface area by 6 to get the area of one square face (s²), then take the square root.
      - **Rectangular prism (SA = ph + 2B):** Subtract the top and bottom base areas (2B) from the total surface area to get the side area ph, then divide by the base perimeter p.

      :::example A rectangular box has surface area 148 cm² and a base 6 cm by 5 cm. Find its height.
      - Base area B = 6 × 5 = 30 cm², so top + bottom = 2B = 60 cm². Base perimeter p = 2(6) + 2(5) = 22 cm.
      - Side area left: 148 − 60 = 88 cm².
      - Height: h = 88 ÷ 22 = **4 cm**. Check: 2(30) + 2(24) + 2(20) = 148 cm² ✓
      :::

      {{check:6}}

      {{check:7}}

      ## Volume or surface area?

      **Volume** measures the 3-D space inside an object (cubic units), whereas **surface area** measures the 2-D covering on the outside (square units). Spotting which one a problem asks for keeps you from picking the wrong formula on the test.

      > [!key] Volume or surface area?
      > “Fill,” “hold,” “capacity” → **volume**. “Wrap,” “cover,” “paint,” “label” → **surface area**.

      {{check:1}}

      ## Back to the gift box

      Now calculate the exact surface area of the 8 in × 6 in × 3 in gift box from the opening.

      {{check:4}}
    `,
    checks: [
      { type: 'fill', skill: saNet, stem: 'Find the surface area of a cube with edges of 4 inches.', answer: [96], suffix: 'in²',
        hint: 'A cube has 6 identical square faces. Find the area of one face, then multiply by 6.',
        explain: '6 faces × 16 = **96 in²**.' },
      { type: 'mc', skill: saChoice, stem: 'Which question asks about **surface area**?', choices: ['How much water fills the pool?', 'How much paint is needed to cover the outside of the shed?', 'How much sand fits in the box?', 'How many cubic feet of soil fill the planter?'], answer: 1,
        hint: 'Look for a question about covering the outside rather than filling the inside.',
        coach: ['Filling a pool with water measures space inside (volume).', null, 'How much sand fits inside is volume, not surface area.', 'Cubic feet of soil filling a planter is volume.'],
        explain: 'Covering the outside → **surface area**.' },
      { type: 'fill', skill: saNet, stem: 'A box is 7 cm long, 5 cm wide, and 2 cm tall. Its three pairs of faces are 2(7 × 5) + 2(7 × 2) + 2(5 × 2). What is the combined area of the top and bottom (2 × 7 × 5)?', answer: [70], suffix: 'cm²',
        hint: 'Find 7 × 5 for one face, then double it for both top and bottom.',
        explain: '2(7 × 5) = 2(35) = **70 cm²**. Adding the other faces gives 70 + 28 + 20 = 118 cm².' },
      { type: 'mc', skill: saForm, stem: 'A closed cylindrical tin has radius 4 in and height 5 in. Mia computes 2π(4)(5) = 40π ≈ 126 in² for its total surface area. What went wrong?',
        choices: ['Mia used the diameter instead of the radius.', 'Mia found the volume instead of the surface area.', 'Nothing; 126 in² is the full surface area.', 'Mia found only the curved side and left out the top and bottom circles (+ 2π(4²) = 32π, for 72π ≈ 226 in²).'], answer: 3,
        hint: 'Compare 2πrh to the full cylinder formula 2πrh + 2πr².',
        coach: ['4 in is already the radius. Look at which part of SA = 2πrh + 2πr² is missing.', 'Volume would be πr²h = 80π. Look at what 2πrh represents on the cylinder net.', 'Does a closed tin also have a top and a bottom?', null],
        explain: '2πrh covers only the curved side. Adding both circular bases (2π(4²) = 32π) gives 72π ≈ **226 in²**.' },
      { type: 'mc', skill: saNet, stem: 'Return to the gift box (8 in × 6 in × 3 in). What is its total surface area, and how does it compare to the 150 in² sheet of wrapping paper?',
        choices: ['144 in² — the sheet is big enough.', '180 in² — the sheet is 30 in² too small.', '90 in² — the sheet is big enough.', '162 in² — the sheet is 12 in² too small.'], answer: 1,
        reflect: 'Why would finding 8 × 6 × 3 = 144 give the wrong kind of measurement here?',
        hint: 'Use SA = 2(8 × 6) + 2(8 × 3) + 2(6 × 3).',
        coach: ['144 in³ is the volume (8 × 6 × 3), not the surface area!', null, '90 in² counts only three faces (one of each pair). Remember to double each pair.', 'Check each pair: 2(48) + 2(24) + 2(18) = 96 + 48 + 36.'],
        explain: 'SA = 2(48) + 2(24) + 2(18) = 96 + 48 + 36 = **180 in²**, so the 150 in² sheet is **30 in² too small**.' },
      { type: 'mc', skill: saForm, stem: 'A solid cone has radius 6 cm, perpendicular height 8 cm, and slant height 10 cm. Using SA = πrs + πr², what is its **exact** total surface area in terms of π?',
        choices: ['84π cm²', '60π cm²', '96π cm²', '120π cm²'], answer: 2,
        hint: 'Use the slant height s = 10 cm (not h = 8 cm) in πrs + πr².',
        coach: ['84π cm² uses the perpendicular height h = 8 instead of the slant height s = 10.', '60π cm² is only the curved side (πrs); add the circular bottom base πr² = 36π.', null, 'Use the radius r = 6 (not diameter 12) in πrs + πr².'],
        explain: 'πrs + πr² = π(6)(10) + π(6²) = 60π + 36π = **96π cm²**.' },
      { type: 'fill', skill: saBack, stem: 'A cube has a total surface area of 294 in². What is the length of one edge?',
        suffix: 'in', answer: [7], hint: 'Divide 294 by 6 to get the area of one square face, then take the square root.',
        explain: '294 ÷ 6 = 49 in² per face, and \\sqrt{49} = **7 in**.' },
      { type: 'fill', skill: saBack, stem: 'A rectangular prism has a total surface area of 148 ft². Its base is 5 ft by 4 ft (so B = 20 ft² and p = 18 ft). Using SA = ph + 2B, what is its height h?',
        suffix: 'ft', answer: [6], hint: 'Subtract 2B = 40 from 148, then divide by the base perimeter p = 18.',
        explain: '148 = 18h + 2(20) → 148 − 40 = 108 = 18h → h = 108 ÷ 18 = **6 ft**.' }
    ],
    keyPoints: ['Surface area = total area of all faces (square units); keep π as a symbol for exact answers.', 'Box: 2lw + 2lh + 2wh (or ph + 2B); Cube: 6s².', 'Cones and pyramids use slant height s (along the sloped side), not vertical height h.', 'Use the formula sheet for cylinders, cones, pyramids and spheres.'],
    quiz: [
      { type: 'fill', skill: saNet, followUp: true, stem: 'Find the surface area of a box 10 in × 6 in × 2 in.', answer: [184], suffix: 'in²',
        hint: 'Use 2lw + 2lh + 2wh.',
        explain: '2(60) + 2(20) + 2(12) = 120 + 40 + 24 = **184 in²**.' },
      { type: 'mc', skill: saForm, followUp: true, stem: 'A sphere has a radius of 5 cm. What is its surface area, to the nearest whole number?', choices: ['79 cm²', '314 cm²', '524 cm²', '157 cm²'], answer: 1,
        hint: 'Use SA = 4πr² with r = 5.',
        coach: ['79 cm² is πr² (one circle). A sphere’s surface area is 4πr².', null, '524 cm³ is the sphere’s volume (\\frac{4}{3}πr³), not its surface area.', '157 cm² is 2πr². Multiply πr² by 4 for a sphere.'],
        explain: '4π(25) = 100π ≈ **314 cm²**.' },
      { type: 'mc', skill: saForm, stem: 'A cylindrical can has radius 3 in and height 8 in. A label covers only the side (not the top or bottom). What is the area of the label, to the nearest square inch?', choices: ['151 in²', '207 in²', '75 in²', '226 in²'], answer: 0,
        hint: 'Side only means the lateral area term: 2πrh.',
        coach: [null, '207 in² includes the top and bottom circles. The label covers only the side (2πrh).', '75 in² leaves out the 2 in 2πrh.', '226 in³ is the can’s volume (πr²h), not the label area.'],
        explain: 'Side only: 2πrh = 2π(3)(8) = 48π ≈ **151 in²**.' },
      { type: 'mc', skill: saForm, stem: 'A square pyramid has a base 6 ft on each side and slant height 5 ft. What is its surface area? (SA = ½ps + B)', choices: ['96 ft²', '60 ft²', '126 ft²', '66 ft²'], answer: 0,
        hint: 'Find base perimeter p = 4 × 6 and base area B = 6 × 6 first.',
        coach: [null, '60 ft² is only the four triangular sides (\\frac{1}{2}ps). Don’t forget to add the base area B.', 'Check the base perimeter: p = 4 × 6 = 24, so \\frac{1}{2}(24)(5) = 60, then add B = 36.', 'Use p = 24 (all four base edges), not one side of 6.'],
        explain: 'p = 24, B = 36. ½(24)(5) + 36 = 60 + 36 = **96 ft²**.' },
      { type: 'mc', skill: saNet, stem: 'Wrapping paper costs $0.05 per square inch. How much does it cost to cover a box 12 in × 10 in × 4 in?', choices: ['$24.00', '$20.80', '$41.60', '$4.80'], answer: 1,
        hint: 'Find the box’s surface area first, then multiply by $0.05.',
        coach: ['$24.00 uses the volume (480 × $0.05) instead of the surface area.', null, '$41.60 multiplies by $0.10 instead of $0.05.', 'Find SA = 2(120) + 2(48) + 2(40) = 416 in², then multiply by $0.05.'],
        explain: 'SA = 2(120) + 2(48) + 2(40) = 240 + 96 + 80 = 416 in². 416 × 0.05 = **$20.80**.' },
      { type: 'mc', skill: saChoice, followUp: true, stem: 'A metalworker wants to know how much sheet metal is needed to build a closed rectangular toolbox. Which measurement should they calculate?', choices: ['Perimeter', 'Volume', 'Surface area', 'Circumference'], answer: 2,
        hint: 'Sheet metal forms all the outside faces of the box.',
        coach: ['Perimeter is the distance around a 2-D edge, not the faces of a 3-D box.', 'Volume measures what fits inside the toolbox, not the metal needed to build its outside.', null, 'Circumference is the distance around a circle.'],
        explain: 'Building the outside faces of a 3-D box requires **surface area**.' },
      { type: 'mc', skill: saForm, stem: 'A conical party hat (open at the bottom) has radius 4 in and slant height 9 in. What is the **exact** surface area of the hat’s curved side (πrs) in terms of π?',
        choices: ['36π in²', '52π in²', '72π in²', '16π in²'], answer: 0,
        hint: 'Since the hat has no bottom circle, compute only πrs.',
        coach: [null, '52π in² includes a bottom circle (πr² = 16π); an open hat has only the curved side.', 'Compute π(4)(9) = 36π rather than doubling.', '16π in² is the area of a flat circle of radius 4, not the curved cone side.'],
        explain: 'Curved side only: πrs = π(4)(9) = **36π in²**.' },
      { type: 'fill', skill: saBack, followUp: true, stem: 'A cubical gift box has a total surface area of 384 cm². What is the length of one edge?',
        suffix: 'cm', answer: [8], hint: 'Divide 384 by 6 faces, then take the square root.',
        explain: '384 ÷ 6 = 64 cm² per face → s = \\sqrt{64} = **8 cm**.' },
      { type: 'mc', skill: saBack, stem: 'A rectangular box has a total surface area of 220 in², length 10 in, and width 5 in. What is its height?',
        choices: ['3 in', '4 in', '5 in', '6 in'], answer: 1,
        hint: 'Top and bottom cover 2(10 × 5) = 100 in², leaving 120 in² for the four sides (perimeter 30 in × h).',
        coach: ['Test h = 3: 100 + 30(3) = 190 in², too small.', null, 'Test h = 5: 100 + 30(5) = 250 in², too large.', 'Test h = 6: 100 + 30(6) = 280 in², too large.'],
        explain: '2B = 2(50) = 100 in² and p = 2(10 + 5) = 30 in. 220 − 100 = 120 = 30h → **h = 4 in**.' }
    ],
    recall: [
      { type: 'fill', skill: saNet, stem: 'Find the surface area of a cube with edges of 6 cm.', answer: [216], suffix: 'cm²',
        hint: 'A cube has 6 equal square faces: 6s².',
        explain: '6 × 6² = 6 × 36 = **216 cm²**.' },
      { type: 'mc', skill: saNet, stem: 'What is the surface area of a rectangular box that is 9 in long, 4 in wide, and 3 in tall?', choices: ['150 in²', '108 in²', '75 in²', '132 in²'], answer: 0,
        hint: 'Use SA = 2(9 × 4) + 2(9 × 3) + 2(4 × 3).',
        coach: [null, '108 in³ is the volume (9 × 4 × 3), not the surface area.', '75 in² counts only three faces. Double each pair.', 'Check all three pairs: 2(36) + 2(27) + 2(12) = 72 + 54 + 24.'],
        explain: '2(36) + 2(27) + 2(12) = 72 + 54 + 24 = **150 in²**.' },
      { type: 'fill', skill: saForm, stem: 'A sphere has a radius of 3 m. Using π = 3.14, what is its surface area?', answer: [113.04], tol: 0.05, suffix: 'm²',
        hint: 'Use SA = 4πr² with r = 3.',
        explain: '4 × 3.14 × 9 = **113.04 m²**.' },
      { type: 'mc', skill: saForm, stem: 'A square pyramid has a base 8 cm on each side and a slant height of 7 cm. What is its surface area? (SA = \\frac{1}{2}ps + B)', choices: ['112 cm²', '120 cm²', '176 cm²', '288 cm²'], answer: 2,
        hint: 'Find p = 4 × 8 = 32 and B = 8 × 8 = 64 first.',
        coach: ['112 cm² is only the four triangular sides (\\frac{1}{2}ps). Add the square base B = 64.', 'Use the full base perimeter p = 32, not one edge of 8.', null, 'Remember the \\frac{1}{2} in \\frac{1}{2}ps before adding B = 64.'],
        explain: 'p = 32, B = 64. \\frac{1}{2}(32)(7) + 64 = 112 + 64 = **176 cm²**.' },
      { type: 'mc', skill: saChoice, stem: 'Which task requires finding **surface area** rather than volume?', choices: ['Finding how many gallons of water fill a tank', 'Finding how much grain fits in a silo', 'Finding how many cubic yards of concrete fill a mold', 'Finding how many square feet of vinyl wrap cover a storage container'], answer: 3,
        hint: 'Surface area covers the outside in square units.',
        coach: ['Filling a tank with water measures capacity inside (volume).', 'How much grain fits inside a silo is volume.', 'Cubic yards filling a mold is volume.', null],
        explain: 'Covering the outside in square feet is **surface area**.' },
      { type: 'mc', skill: saChoice, stem: 'A manufacturer needs to know how much cardboard is used to make a closed cereal box. Which unit should the answer have?', choices: ['Square inches (in²)', 'Cubic inches (in³)', 'Inches (in)', 'Pounds (lb)'], answer: 0,
        hint: 'Cardboard covers the outside faces, which is surface area.',
        coach: [null, 'Cubic inches measure volume (how much cereal fits inside), not cardboard surface area.', 'Inches measure a 1-D length or perimeter, not surface area.', 'Pounds measure weight, not the area of cardboard.'],
        explain: 'Surface area is always measured in square units, such as **square inches (in²)**.' },
      { type: 'mc', skill: saForm, stem: 'A solid cone has radius 5 m, vertical height 12 m, and slant height 13 m. What is its **exact** total surface area in terms of π?',
        choices: ['65π m²', '85π m²', '90π m²', '100π m²'], answer: 2,
        hint: 'Use slant height s = 13 m (not height 12 m) in SA = πrs + πr².',
        coach: ['65π m² is only the curved side (πrs); add the circular base πr² = 25π.', '85π m² uses the vertical height 12 instead of slant height 13.', null, 'Compute π(5)(13) + π(25) = 65π + 25π carefully.'],
        explain: 'SA = π(5)(13) + π(5²) = 65π + 25π = **90π m²**.' },
      { type: 'mc', skill: saForm, stem: 'A solid cone has radius 3 ft and slant height 7 ft. What is its **exact** total surface area in terms of π?',
        choices: ['21π ft²', '30π ft²', '39π ft²', '51π ft²'], answer: 1,
        hint: 'Add curved area π(3)(7) and base area π(3²).',
        coach: ['21π ft² leaves out the circular base πr² = 9π.', null, 'Check 3² = 9, so 21π + 9π = 30π.', 'Use r = 3 rather than diameter 6 in πrs.'],
        explain: 'π(3)(7) + π(3²) = 21π + 9π = **30π ft²**.' },
      { type: 'fill', skill: saBack, stem: 'A cube has a surface area of 600 cm². What is the length of one edge?',
        suffix: 'cm', answer: [10], hint: 'Divide 600 by 6, then take the square root.',
        explain: '600 ÷ 6 = 100 cm² per face → s = \\sqrt{100} = **10 cm**.' },
      { type: 'fill', skill: saBack, stem: 'A rectangular prism has a total surface area of 208 m², length 8 m, and width 4 m. What is its height?',
        suffix: 'm', answer: [6], hint: 'Find 2B = 2(8 × 4) = 64 and p = 2(8 + 4) = 24, then solve 208 = 24h + 64.',
        explain: '208 − 64 = 144 m² for the four sides, and h = 144 ÷ 24 = **6 m**.' }
    ]
  });

  const compSplit = 'Find area and volume of composite figures';
  const compHole = 'Subtract cutouts and holes';
  const compScale = 'Use scale factors for length, area and volume';

  L({
    id: 'm-composite',
    guided: true,
    objectives: ['Break combined shapes into simpler shapes for area, perimeter, and volume', 'Find surface area of combined 3-D solids by excluding shared faces and leave π answers exact when asked', 'Subtract cutouts and use scale factors for length, area and volume'],
    examples: {
      [compSplit]: 'Breaking shapes apart',
      [compHole]: 'Shapes with holes',
      [compScale]: 'Scale factor'
    },
    body: `
      **Quick check** · What is the area of an 8 ft by 5 ft rectangle, and what is 4^2?

      :::solution Check your arithmetic
      8 × 5 = **40 ft²**, and 4^2 = **16**.
      :::

      You are tiling a 15 ft by 10 ft patio that has a 5 ft by 4 ft fire pit in the middle that will not be tiled. Will you add or subtract the fire pit’s area? And if you double every side of a smaller tile design, will it cover twice as much area or more? Make a prediction.

      :::solution Check your prediction
      **Subtract** the fire pit’s area, because it is a cutout. Doubling every side makes a shape cover **4 times** as much area, not twice. You’ll find the exact tiled patio area at the end of the lesson.
      :::

      If you watch the video, listen for two different ways to find the area of an L-shaped figure.

      {{video}}

      ## Breaking shapes apart

      A **composite** (combined) figure is made of two or more simple shapes, such as rectangles, triangles, semicircles, or prisms. Breaking it apart lets you use the basic area and volume formulas you already know on L-shaped rooms, tracks, or sheds.

      Why does splitting a shape work? Drawing a dividing line does not change the total space — as long as the pieces do not overlap or leave gaps, their areas (or volumes) add up to the whole. You can often check your answer by boxing in the whole shape and subtracting the missing corner.

      <div class="figure"><svg viewBox="0 0 320 170" width="320" role="img" aria-label="L-shaped figure 10 by 8 with a 4 by 4 corner missing">
        <polygon points="20,20 180,20 180,84 244,84 244,148 20,148" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
        <line x1="180" y1="84" x2="20" y2="84" stroke="#b91c1c" stroke-dasharray="5 4"/>
        <g font-size="13"><text x="92" y="14">10 m</text><text x="186" y="56">4 m</text><text x="250" y="120">4 m</text><text x="120" y="164">14 m</text><text x="0" y="88">8 m</text></g>
      </svg><div class="fig-cap">Split into a 10 × 4 rectangle on top and a 14 × 4 rectangle below.</div></div>

      :::example Find the area of the L-shaped figure above.
      Top: 10 × 4 = 40 m². Bottom: 14 × 4 = 56 m². Total: **96 m²**.
      Another way: the full 14 × 8 rectangle is 112 m², minus the missing 4 × 4 = 16 m² corner = **96 m²**. ✓
      :::

      ### Composite 2-D perimeter: finding missing edges

      To find the **perimeter** of a composite figure, walk all the way around the **outer boundary** only (skip any dashed inner split lines!). When an edge length isn’t labeled on an L-shape, subtract the matching parallel edges: on the L-shape above, full bottom width is 14 m and top is 10 m, so the unlabeled step is 14 − 10 = **4 m**; similarly, the left side 8 m minus right side 4 m gives **4 m**. Total perimeter = 10 + 4 + 4 + 4 + 14 + 8 = **44 m**.

      When a composite perimeter or area includes a semicircle, you can leave the curved part in **exact terms of π** (for instance, a 10 m by 6 m rectangle with one semicircle of diameter 6 m has perimeter 10 + 6 + 10 + 3π = **26 + 3π m**).

      {{check:5}}

      ### Composite 3-D surface area: skip the shared faces

      When two 3-D solids are glued together (such as a small cube resting on top of a box), the **glued contact face is hidden inside** on *both* solids, so you must subtract **twice** the overlapping area from the sum of their individual surface areas!

      :::example A 2 cm × 2 cm × 2 cm cube (SA = 24 cm²) is glued onto the center top of a 6 cm × 6 cm × 4 cm box (SA = 168 cm²). Find the total exposed surface area.
      - The hidden shared square is 2 × 2 = 4 cm², covered on the box top AND on the cube bottom (2 × 4 = 8 cm² hidden).
      - Total outside surface area = 168 + 24 − 8 = **184 cm²**.
      - Check: box (168 − 4 covered = 164) + 5 exposed faces of the cube (5 × 4 = 20) = **184 cm²** ✓
      :::

      {{check:6}}

      {{check:2}}

      {{check:0}}

      ## Shapes with holes

      A **cutout (or hole)** is an inner region removed from a larger shape. You use subtraction to find how much grass, tile, paint, or material remains around a pond, window, or closet.

      Why do you subtract? The outer area counts everything inside the border, including the empty hole, so removing the hole’s area leaves only the covered region.

      :::example A 20 ft × 30 ft yard has a circular pond of radius 5 ft. Find the grass area.
      Whole yard: 20 × 30 = 600 ft². Pond: π(5)^2 ≈ 78.5 ft². Grass: 600 − 78.5 = **521.5 ft²**.
      :::

      ${pondYard}

      ## Scale factor

      A **scale factor (k)** is the number every length of a figure is multiplied by when enlarging or shrinking it. You use scale factors for blueprints, maps, models, and resizing photos or containers.

      Why do area and volume change faster than length? Area multiplies *two* lengths (l × w), so multiplying each by k multiplies the area by k × k = k^2. Volume multiplies *three* lengths (l × w × h), so multiplying each by k multiplies the volume by k × k × k = k^3.

      If every length is multiplied by **k**:
      - Perimeter is multiplied by **k**
      - Area is multiplied by **k²**
      - Volume is multiplied by **k³**

      Doubling the sides of a square makes its area **4 times** as big.

      {{check:1}}

      ### Where did this go off track?

      {{check:3}}

      ## Back to the patio

      Use what you learned about cutouts to find the tiled area for the patio from the start of the lesson.

      {{check:4}}
    `,
    checks: [
      { type: 'fill', skill: compSplit, stem: 'A shape is a 6 × 4 rectangle with a triangle on top. The triangle has base 6 and height 3. What is the total area?', answer: [33],
        hint: 'Find the rectangle area (6 × 4) and the triangle area (\\frac{1}{2} × 6 × 3), then add.',
        explain: 'Rectangle 24 + triangle \\frac{1}{2}(6)(3) = 9. Total: **33**.' },
      { type: 'mc', skill: compScale, stem: 'A photo is enlarged so every side is 3 times as long. How many times larger is its area?', choices: ['3', '6', '9', '27'], answer: 2,
        hint: 'When every length is multiplied by k, area is multiplied by k².',
        coach: ['3 is how perimeter scales, not area. Square the scale factor.', 'Square 3 (3 × 3) rather than multiplying 3 × 2.', null, '27 is 3³, which is how 3-D volume scales, not 2-D area.'],
        explain: 'Area scales by k² = 3² = **9**.' },
      { type: 'fill', skill: compSplit, stem: 'An L-shaped hallway splits into a 9 ft × 4 ft rectangle and a 5 ft × 4 ft rectangle. What is the area of the larger rectangle?', answer: [36], suffix: 'ft²',
        hint: 'Multiply the dimensions of the larger piece: 9 × 4.',
        explain: '9 × 4 = **36 ft²**. Adding the 5 × 4 = 20 ft² piece gives 56 ft² in all.' },
      { type: 'mc', skill: compScale, stem: 'A small storage box holds 20 in³. A larger box has every edge 2 times as long. Leo says the larger box holds 20 × 2 = 40 in³. What went wrong?',
        choices: ['Volume scales by k³ = 2³ = 8, so the larger box holds 20 × 8 = 160 in³.', 'Volume scales by k² = 2² = 4, so the larger box holds 20 × 4 = 80 in³.', 'Leo should have added 2 to 20 to get 22 in³.', 'Nothing; 40 in³ is correct.'], answer: 0,
        hint: 'All three dimensions (length, width, and height) double. What is 2 × 2 × 2?',
        coach: [null, 'k² is for 2-D area. Volume has three dimensions, so use k³.', 'Scaling multiplies dimensions rather than adding.', 'Length, width, and height all double, multiplying the volume by 2 × 2 × 2.'],
        explain: 'Volume scales by k³ = 2³ = 8, so the larger box holds 20 × 8 = **160 in³**.' },
      { type: 'mc', skill: compHole, stem: 'Return to the 15 ft by 10 ft patio with a 5 ft by 4 ft untiled fire pit in the middle. How many square feet of tile do you need?',
        choices: ['170 ft²', '150 ft²', '70 ft²', '130 ft²'], answer: 3,
        reflect: 'Why did subtracting give the tiled area instead of adding?',
        hint: 'Find the full patio area (15 × 10) and subtract the fire pit area (5 × 4).',
        coach: ['170 ft² adds the fire pit instead of subtracting it.', '150 ft² is the whole patio before removing the 20 ft² fire pit.', 'Check the areas: 15 × 10 = 150 and 5 × 4 = 20.', null],
        explain: 'Patio: 15 × 10 = 150 ft². Fire pit: 5 × 4 = 20 ft². Tiled area: 150 − 20 = **130 ft²**.' },
      { type: 'fill', skill: compSplit, stimulus: F.fig(F.svg(270, 175, 'L-shaped patio with bottom edge 15 feet, left edge 10 feet, top edge 9 feet, and upper-right drop 4 feet; the inner horizontal step and right vertical edge are unlabeled', '<rect width="270" height="175" fill="#fff"/><polygon points="35,25 145,25 145,69 218,69 218,145 35,145" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' + F.text(90, 18, '9 ft', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(153, 52, '4 ft', { size: 12.5, weight: 700 }) + F.text(126, 162, '15 ft', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(16, 90, '10 ft', { size: 12.5, anchor: 'middle', weight: 700 }))),
        stem: 'First find the two unlabeled edges of the L-shaped patio by subtracting, then find the total **perimeter** around the outside.',
        suffix: 'ft', answer: [50], hint: 'Missing horizontal step = 15 − 9 = 6 ft; missing right vertical edge = 10 − 4 = 6 ft. Add all six outer edges.',
        explain: 'Unlabeled edges: 15 − 9 = 6 ft and 10 − 4 = 6 ft. Perimeter = 15 + 10 + 9 + 4 + 6 + 6 = **50 ft**.' },
      { type: 'mc', skill: compSplit, stem: 'A 3 in × 3 in × 3 in cube (SA = 54 in²) is glued onto the center top of an 8 in × 6 in × 4 in box (SA = 208 in²). What is the total **outside surface area** of the combined solid?',
        choices: ['262 in²', '253 in²', '244 in²', '226 in²'], answer: 2,
        hint: 'Subtract the 3 × 3 = 9 in² shared face TWICE—once for the bottom of the cube and once for the covered spot on top of the box.',
        coach: ['262 in² adds both surface areas without removing the hidden glued faces.', '253 in² subtracts the 9 in² shared face only once; both the cube bottom and the box top are hidden.', null, 'Each hidden face is 3 × 3 = 9 in², so subtract 2(9) = 18 in² from 208 + 54.'],
        explain: 'Shared face = 3 × 3 = 9 in² (hidden on both solids, so 2 × 9 = 18 in²). Outside SA = 208 + 54 − 18 = **244 in²**.' }
    ],
    keyPoints: ['Break composite shapes into simple pieces; add or subtract (and subtract 2× the shared face on composite 3-D surface area).', 'Find missing edges of composite perimeters by subtracting opposite parallel sides; leave π exact when asked.', 'Check with a second method when you can; scale factor k: lengths ×k, area ×k², volume ×k³.'],
    quiz: [
      { type: 'mc', skill: compSplit, followUp: true, stem: 'A running track is a rectangle 100 m long and 60 m wide with a semicircle on each short end (diameter 60 m). What is the total area enclosed, to the nearest square meter?', choices: ['6,000 m²', '8,827 m²', '17,310 m²', '11,654 m²'], answer: 1,
        hint: 'Two matching semicircles make one full circle with radius 30 m.',
        coach: ['6,000 m² is only the center rectangle. Add the two semicircular ends.', null, '17,310 m² uses the diameter (60²) instead of the radius (30²) for the circle.', '11,654 m² adds two full circles instead of two half-circles.'],
        explain: 'Rectangle: 6,000. Two semicircles = one circle with r = 30: π(900) ≈ 2,827. Total ≈ **8,827 m²**.' },
      { type: 'fill', skill: compHole, followUp: true, stem: 'A 12 ft × 10 ft room has a 3 ft × 4 ft closet floor that won\'t get new tile. How many square feet need tile?', answer: [108], suffix: 'ft²',
        hint: 'Subtract the closet area from the full room area.',
        explain: '120 − 12 = **108 ft²**.' },
      { type: 'mc', skill: compScale, stem: 'A model car is built at a scale of 1:20. If the model is 9 inches long, how long is the real car in feet?', choices: ['15 ft', '18 ft', '180 ft', '1.8 ft'], answer: 0,
        hint: 'Multiply 9 in by 20 to get the real length in inches, then divide by 12 to convert to feet.',
        coach: [null, 'Divide 180 inches by 12 (not 10) to convert inches to feet.', '180 is in inches, not feet! Divide by 12.', '9 × 20 = 180 inches. Now divide by 12 inches per foot.'],
        explain: '9 × 20 = 180 in. 180 ÷ 12 = **15 ft**.' },
      { type: 'mc', skill: compSplit, stem: 'A storage shed is a box (8 ft × 6 ft × 7 ft) with a triangular-prism roof. The roof\'s triangle has base 6 ft and height 3 ft, and it runs the 8 ft length. What is the total volume?', choices: ['336 ft³', '408 ft³', '480 ft³', '372 ft³'], answer: 1,
        hint: 'Add the box volume (8 × 6 × 7) and the roof volume (\\frac{1}{2} × 6 × 3 × 8).',
        coach: ['336 ft³ is only the box. Add the triangular-prism roof volume.', null, '480 ft³ leaves out the \\frac{1}{2} in the triangle area.', 'Check the roof volume: (\\frac{1}{2} × 6 × 3) × 8 = 9 × 8 = 72 ft³.'],
        explain: 'Box: 336. Roof: (½ × 6 × 3) × 8 = 72. Total: **408 ft³**.' },
      { type: 'mc', skill: compScale, followUp: true, stem: 'If the edges of a cube are doubled, its volume is multiplied by:', choices: ['2', '4', '6', '8'], answer: 3,
        hint: 'Volume scales by k³ when every edge is multiplied by k.',
        coach: ['2 is how edge length scales, not volume.', '4 is 2², which is how surface area scales, not volume.', 'Volume scales by 2 × 2 × 2, not 2 × 3.', null],
        explain: 'k³ = 2³ = **8**.' },
      { type: 'fill', skill: compSplit, stimulus: F.fig(F.svg(270, 165, 'L-shaped countertop with bottom edge 12 feet, left edge 8 feet, top edge 5 feet, and right edge 3 feet; the inner drop and inner horizontal step are unlabeled', '<rect width="270" height="165" fill="#fff"/><polygon points="35,25 105,25 105,95 215,95 215,135 35,135" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + F.text(70, 18, '5 ft', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(224, 119, '3 ft', { size: 12.5, weight: 700 }) + F.text(125, 152, '12 ft', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(16, 84, '8 ft', { size: 12.5, anchor: 'middle', weight: 700 }))),
        stem: 'What is the total outer **perimeter** of the L-shaped countertop shown above?',
        suffix: 'ft', answer: [40], hint: 'Find the missing drop (8 − 3) and missing horizontal step (12 − 5), then add all six edges.',
        explain: 'Missing edges: 8 − 3 = 5 ft and 12 − 5 = 7 ft. Perimeter = 12 + 8 + 5 + 5 + 7 + 3 = **40 ft**.' },
      { type: 'mc', skill: compSplit, stem: 'A composite trophy is built by gluing a 4 cm × 4 cm × 4 cm cube (SA = 96 cm²) centered on top of a 10 cm × 10 cm × 3 cm rectangular base (SA = 320 cm²). What is the total exposed surface area?',
        choices: ['416 cm²', '400 cm²', '384 cm²', '352 cm²'], answer: 2,
        hint: 'Subtract twice the area of the 4 cm × 4 cm shared contact square.',
        coach: ['416 cm² is 320 + 96 without subtracting the hidden glued faces.', '400 cm² subtracts the 16 cm² shared face only once instead of twice.', null, 'The shared face is 4 × 4 = 16 cm², so subtract 2(16) = 32 cm² from 416 cm².'],
        explain: 'Shared face = 4 × 4 = 16 cm², hidden on both pieces (2 × 16 = 32 cm²). Exposed SA = 320 + 96 − 32 = **384 cm²**.' },
      { type: 'mc', skill: compHole, stem: 'A 12 m by 12 m square tile has a circular cutout of radius 4 m removed from its center. What is the **exact** remaining area in terms of π?',
        choices: ['144 + 16π m²', '144 − 8π m²', '144 − 64π m²', '144 − 16π m²'], answer: 3,
        hint: 'Subtract the circle area (πr²) from the square area (12²).',
        coach: ['A cutout is removed, so subtract the circle area rather than adding it.', 'Square the radius 4 (4² = 16) in πr² rather than multiplying by 2.', '4 m is already the radius, so use 4² = 16 rather than 8² = 64.', null],
        explain: 'Square: 12² = 144 m². Circle: π(4²) = 16π m². Remaining: **144 − 16π m²**.' }
    ],
    recall: [
      { type: 'fill', skill: compSplit, stem: 'An L-shaped deck splits into a 12 ft × 5 ft rectangle and an 8 ft × 3 ft rectangle. What is the total area?', answer: [84], suffix: 'ft²',
        hint: 'Find the area of each rectangle and add them.',
        explain: '60 + 24 = **84 ft²**.' },
      { type: 'mc', skill: compSplit, stem: 'A solid is made of a 4 cm × 4 cm × 5 cm rectangular prism topped with a 4 cm × 4 cm × 3 cm rectangular prism. What is the total volume?', choices: ['80 cm³', '48 cm³', '128 cm³', '112 cm³'], answer: 2,
        hint: 'Find each prism’s volume and add them together.',
        coach: ['80 cm³ is only the bottom prism. Add the top prism too.', '48 cm³ is only the top prism. Add the bottom prism too.', null, 'Check the sum: 80 + 48.'],
        explain: 'Bottom: 4 × 4 × 5 = 80 cm³. Top: 4 × 4 × 3 = 48 cm³. Total: **128 cm³**.' },
      { type: 'fill', skill: compHole, stem: 'A 16 ft by 9 ft wall has a 4 ft by 3 ft window that will not be painted. How many square feet of wall will be painted?', answer: [132], suffix: 'ft²',
        hint: 'Subtract the window area from the full wall area.',
        explain: '144 − 12 = **132 ft²**.' },
      { type: 'mc', skill: compHole, stem: 'A square metal plate is 10 cm on each side with a circular hole of radius 2 cm punched out. Using π = 3.14, what is the remaining area?', choices: ['112.56 cm²', '87.44 cm²', '93.72 cm²', '74.88 cm²'], answer: 1,
        hint: 'Find the square area (10²) and subtract the circle area (3.14 × 2²).',
        coach: ['112.56 cm² adds the hole instead of subtracting it.', null, 'Circle area is 3.14 × 4 = 12.56, not 6.28. Subtract 12.56 from 100.', 'Check 100 − 12.56 carefully.'],
        explain: 'Square: 100 cm². Circle: 3.14 × 4 = 12.56 cm². Remaining: 100 − 12.56 = **87.44 cm²**.' },
      { type: 'fill', skill: compScale, stem: 'A map uses a scale of 1 inch : 25 miles. Two towns are 4 inches apart on the map. How many miles apart are they?', answer: [100], suffix: 'miles',
        hint: 'Multiply the map distance by 25 miles per inch.',
        explain: '4 × 25 = **100 miles**.' },
      { type: 'mc', skill: compScale, stem: 'Every edge of a shipping crate is tripled (k = 3). How many times larger is its volume?', choices: ['27', '9', '6', '3'], answer: 0,
        hint: 'Volume scales by k³.',
        coach: [null, '9 is 3², which is how area scales. Volume scales by 3³.', 'Multiply 3 × 3 × 3, not 3 × 2.', '3 is how edge length scales, not volume.'],
        explain: 'k³ = 3³ = **27**.' },
      { type: 'fill', skill: compSplit, stimulus: F.fig(F.svg(270, 165, 'L-shaped room with bottom edge 16 meters, left edge 9 meters, top edge 10 meters, and right edge 4 meters; the inner drop and inner horizontal step are unlabeled', '<rect width="270" height="165" fill="#fff"/><polygon points="35,25 140,25 140,85 218,85 218,135 35,135" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' + F.text(87, 18, '10 m', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(226, 114, '4 m', { size: 12.5, weight: 700 }) + F.text(126, 152, '16 m', { size: 12.5, anchor: 'middle', weight: 700 }) + F.text(16, 84, '9 m', { size: 12.5, anchor: 'middle', weight: 700 }))),
        stem: 'Find the missing edges by subtraction, then calculate the total outer **perimeter** of the L-shaped room.',
        suffix: 'm', answer: [50], hint: 'Missing vertical drop = 9 − 4 = 5 m; missing horizontal step = 16 − 10 = 6 m.',
        explain: '16 + 9 + 10 + 5 + 6 + 4 = **50 m**.' },
      { type: 'mc', skill: compSplit, stem: 'Two identical 5 cm cubes (each with SA = 150 cm²) are glued together face-to-face to make a 10 × 5 × 5 cm block. What is the surface area of the combined block?',
        choices: ['300 cm²', '275 cm²', '250 cm²', '200 cm²'], answer: 2,
        hint: 'When two 5 × 5 faces glue together, both faces (2 × 25 = 50 cm²) disappear inside.',
        coach: ['300 cm² counts the two glued 5 × 5 faces that are now hidden inside.', '275 cm² subtracts the 25 cm² shared face only once instead of twice.', null, 'Subtract 2(25) = 50 cm² from 300 cm² to get 250 cm².'],
        explain: '150 + 150 − 2(25) = 300 − 50 = **250 cm²** (10 exposed 25 cm² faces).' },
      { type: 'mc', skill: compSplit, stem: 'A window consists of a 4 ft wide by 6 ft tall rectangle topped with a semicircle of diameter 4 ft along the top edge. What is the **exact** total area of the window in terms of π?',
        choices: ['24 + 4π ft²', '24 + 2π ft²', '24 + 8π ft²', '10 + 2π ft²'], answer: 1,
        hint: 'Rectangle area = 4 × 6; semicircle radius is 4 ÷ 2 = 2 ft, so semicircle area = \\frac{1}{2}π(2²).',
        coach: ['4π is a full circle of radius 2; take half for a semicircle.', null, 'Use radius r = 2 (not diameter 4) in \\frac{1}{2}πr².', 'Rectangle area multiplies 4 × 6 = 24 rather than adding 4 + 6.'],
        explain: 'Rectangle = 4 × 6 = 24 ft². Semicircle = \\frac{1}{2}π(2²) = 2π ft². Total = **24 + 2π ft²**.' }
    ]
  });
})();
