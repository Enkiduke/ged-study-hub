/* Math Unit 7: Graphs and Functions */
(function () {
  const GED = window.GED;
  const L = GED.lesson;
  const F = GED.fig;
  const G5 = { xmin: -5, xmax: 5, ymin: -5, ymax: 5, size: 250 };
  const S5 = Math.sqrt(5);

  const parallelPerp = F.row(
    F.fig(F.graph(Object.assign({}, G5, { label: 'Two parallel lines with slope 2', curves: [
      { f: function (x) { return 2 * x + 1; }, color: '#2563eb', label: 'y = 2x + 1', lx: -4.6, ly: 3.4 },
      { f: function (x) { return 2 * x - 3; }, color: '#ea580c', label: 'y = 2x − 3', lx: 1.4, ly: -3.6 }] })),
      '<strong>Parallel:</strong> same slope (2), so they never meet.'),
    F.fig(F.graph(Object.assign({}, G5, { label: 'Two perpendicular lines meeting at a right angle', curves: [
      { f: function (x) { return 2 * x; }, color: '#2563eb', label: 'y = 2x', lx: 2.4, ly: 3.2 },
      { f: function (x) { return -x / 2; }, color: '#ea580c', label: 'y = −½x', lx: 0.4, ly: -2.6 }],
      extra: function (X, Y) { return F.rightAngle(X(0), Y(0), 1 / S5, -2 / S5, -2 / S5, -1 / S5, 13); } })),
      '<strong>Perpendicular:</strong> slopes 2 and −½ meet at a right angle.')
  );

  const systemGraph = F.fig(F.graph({ xmin: -1, xmax: 7, ymin: -2, ymax: 18, size: 300, height: 340, ytick: 2, label: 'Lines y = 2x + 1 and y = 16 − 3x crossing at (3, 7)',
    curves: [{ f: function (x) { return 2 * x + 1; }, color: '#2563eb', label: 'y = 2x + 1', lx: 4.4, ly: 12.5 },
      { f: function (x) { return 16 - 3 * x; }, color: '#ea580c', label: '3x + y = 16', lx: 4.3, ly: 3.4 }],
    points: [{ x: 3, y: 7, label: '(3, 7)', dx: 10, dy: 4, color: '#15803d', r: 6 }] }),
    'The solution <strong>(3, 7)</strong> is the one point on <strong>both</strong> lines: where they cross.');

  const specialCases = F.row(
    F.fig(F.graph(Object.assign({}, G5, { label: 'Two parallel lines that never cross', curves: [
      { f: function (x) { return x + 2; }, color: '#2563eb', label: 'y = x + 2', lx: -4.6, ly: 3 },
      { f: function (x) { return x - 2; }, color: '#ea580c', label: 'y = x − 2', lx: 0.8, ly: -3.6 }] })),
      '<strong>No solution:</strong> the lines never cross.'),
    F.fig(F.graph(Object.assign({}, G5, { label: 'Two equations that make the same line', curves: [
      { f: function (x) { return x / 2 + 1; }, color: '#93c5fd', width: 8, label: 'y = ½x + 1', lx: -4.6, ly: 2.6 },
      { f: function (x) { return x / 2 + 1; }, color: '#ea580c', dash: '7 6', label: '2y = x + 2', lx: 0.6, ly: -1.2 }] })),
      '<strong>Infinitely many:</strong> both equations make the same line.')
  );

  const GF = { xmin: -5, xmax: 5, ymin: -5, ymax: 5, size: 250 };
  const vlt = F.row(
    F.fig(F.graph(Object.assign({}, GF, { label: 'A parabola opening up passes the vertical line test',
      vlines: [{ x: 2, color: '#15803d' }],
      curves: [{ f: function (x) { return x * x / 2 - 3; }, color: '#2563eb' }],
      points: [{ x: 2, y: -1, color: '#15803d', label: '1 hit', dx: 8, dy: 4 }] })),
      '<strong>Function ✓</strong> Every vertical line touches the graph <strong>once</strong>.'),
    F.fig(F.graph(Object.assign({}, GF, { label: 'A sideways parabola fails the vertical line test',
      vlines: [{ x: 1, color: '#b91c1c' }],
      curves: [{ fx: function (t) { return t * t / 2 - 3; }, fy: function (t) { return t; }, t0: -5, t1: 5, color: '#2563eb' }],
      points: [{ x: 1, y: Math.sqrt(8), color: '#b91c1c', label: '2 hits', dx: 8, dy: 4 }, { x: 1, y: -Math.sqrt(8), color: '#b91c1c' }] })),
      '<strong>Not a function ✗</strong> This vertical line touches it <strong>twice</strong>.')
  );

  const GK = { xmin: -3, xmax: 3, ymin: -2, ymax: 8, size: 200, height: 240 };
  const families = F.row(
    F.fig(F.graph(Object.assign({}, GK, { label: 'Linear: a straight line', curves: [{ f: function (x) { return 2 * x + 1; }, color: '#2563eb', label: '2x + 1', lx: -2.8, ly: 6.4 }] })), '<strong>Linear:</strong> straight line'),
    F.fig(F.graph(Object.assign({}, GK, { label: 'Quadratic: a U-shaped parabola', curves: [{ f: function (x) { return x * x; }, color: '#9333ea', label: 'x²', lx: 1.2, ly: 6.6 }] })), '<strong>Quadratic:</strong> U-shaped parabola'),
    F.fig(F.graph(Object.assign({}, GK, { label: 'Exponential: a curve that grows faster and faster', curves: [{ f: function (x) { return Math.pow(2, x); }, color: '#ea580c', label: '2ˣ', lx: 0.8, ly: 6.6 }] })), '<strong>Exponential:</strong> grows faster and faster')
  );

  const features = F.fig(F.graph({ xmin: -5, xmax: 5, ymin: -5, ymax: 6, size: 340, height: 330, label: 'Graph of f(x) = −(x − 1)² + 4 with its maximum, intercepts, and increasing and decreasing parts labeled',
    curves: [
      { f: function (x) { return -(x - 1) * (x - 1) + 4; }, t0: -5, t1: 1, color: '#15803d', width: 3.2, label: 'increasing ↗', lx: -2.6, ly: -3.6 },
      { f: function (x) { return -(x - 1) * (x - 1) + 4; }, t0: 1, t1: 5, color: '#ea580c', width: 3.2, label: '↘ decreasing', lx: 3.1, ly: -3.6 }],
    points: [
      { x: 1, y: 4, label: 'maximum (1, 4)', dx: 0, dy: -12, anchor: 'middle', color: '#1b2533' },
      { x: 0, y: 3, label: 'y-intercept (0, 3)', dx: -8, dy: -6, anchor: 'end', color: '#7c3aed' },
      { x: -1, y: 0, label: 'x-intercept', dx: -8, dy: 16, anchor: 'end', color: '#2563eb' },
      { x: 3, y: 0, label: 'x-intercept', dx: 8, dy: 16, color: '#2563eb' }] }),
    'Reading left to right, the graph goes <strong>up</strong> until x = 1, reaches its <strong>maximum</strong>, then goes <strong>down</strong>.');

  const slopeReadFig = F.fig(F.graph({ xmin: -2, xmax: 5, ymin: -2, ymax: 4, size: 260, label: 'Line passing through (0, 2) and (3, 0), showing a drop of 2 and a run of 3',
    curves: [{ f: function (x) { return 2 - 2 * x / 3; }, color: '#2563eb', width: 2.8 }],
    points: [{ x: 0, y: 2, label: '(0, 2)', dx: 8, dy: -8, color: '#1b2533' }, { x: 3, y: 0, label: '(3, 0)', dx: 8, dy: -10, color: '#1b2533' }],
    extra: function (X, Y) {
      return F.line(X(0), Y(2), X(0), Y(0), '#b91c1c', 2, '4 3') + F.line(X(0), Y(0), X(3), Y(0), '#15803d', 2, '4 3') +
        F.text(X(0) - 6, Y(1), 'rise −2', { size: 11, anchor: 'end', weight: 700, color: '#b91c1c', halo: true }) +
        F.text(X(1.5), Y(0) + 14, 'run +3', { size: 11, anchor: 'middle', weight: 700, color: '#15803d', halo: true });
    } }), 'From (0, 2) to (3, 0), go down 2 and right 3: slope = <strong>−⅔</strong>.');

  const hvLinesFig = F.fig(F.graph({ xmin: -5, xmax: 5, ymin: -3, ymax: 6, size: 260, label: 'Horizontal line y = 4 and vertical line x = −3 crossing at (−3, 4)',
    curves: [
      { f: function () { return 4; }, color: '#2563eb', width: 2.8, label: 'y = 4', lx: 2.6, ly: 4.5 },
      { fx: function () { return -3; }, fy: function (t) { return t; }, t0: -3, t1: 6, color: '#ea580c', width: 2.8, label: 'x = −3', lx: -2.7, ly: -1.6 }],
    points: [{ x: 0, y: 4, color: '#2563eb' }, { x: -3, y: 0, color: '#ea580c' }] }),
    '<strong>Horizontal</strong> lines keep y constant (y = 4); <strong>vertical</strong> lines keep x constant (x = −3).');

  const periodicWave = F.fig(F.graph({ xmin: 0, xmax: 10, ymin: 0, ymax: 6, size: 320, height: 240, xtick: 1, ytick: 1,
    label: 'Periodic wave repeating every 4 seconds with peaks of 5 at x = 0, x = 4, and x = 8, and troughs of 1 at x = 2 and x = 6',
    curves: [{ f: function (x) { return 2 * Math.cos(Math.PI * x / 2) + 3; }, color: '#2563eb', width: 2.8 }],
    points: [{ x: 0, y: 5, label: 'peak (0, 5)', dx: 8, dy: -6, color: '#15803d' }, { x: 4, y: 5, label: 'peak (4, 5)', dx: 8, dy: -6, color: '#15803d' }, { x: 8, y: 5, label: 'peak (8, 5)', dx: -6, dy: -8, anchor: 'end', color: '#15803d' }],
    extra: function (X, Y) {
      return F.line(X(0), Y(5.4), X(4), Y(5.4), '#ea580c', 2, '4 3') + F.text(X(2), Y(5.4) - 6, '1 cycle = 4 s', { size: 11.5, anchor: 'middle', weight: 700, color: '#ea580c', halo: true });
    } }), 'The wave repeats the exact same up-and-down cycle every <strong>4 seconds</strong> (period = 4).');
  const grid = function (pts, lines, g) { return '<div class="figure">' + GED.gridSVG(g || { min: -6, max: 6 }, pts || [], null, lines || []) + '</div>'; };

  const cpPlot = 'Plot points and name quadrants';
  const cpDist = 'Find horizontal or vertical distance';

  L({
    id: 'm-coordinate-plane',
    guided: true,
    objectives: ['Name the parts of the coordinate plane', 'Plot and read ordered pairs', 'Find distance along a horizontal or vertical line'],
    examples: {
      [cpPlot]: 'Ordered pairs',
      [cpDist]: 'Distance on a line'
    },
    body: `
      **Quick check** · On a number line, how many units apart are −3 and 4?

      :::solution Check the distance
      From −3 to 0 is 3 units, and from 0 to 4 is 4 more units: 4 − (−3) = **7 units**.
      :::

      A delivery map centers its grid at City Hall (0, 0). A café sits at (−3, 2) and a bakery sits at (5, 2). Are they on the same east–west street, or on different streets? Make a guess.

      :::solution Check your guess
      **The same east–west street.** Both addresses have the same second number (2 blocks north of City Hall), so you travel straight east from one to the other. You’ll find the exact block distance at the end of the lesson.
      :::

      The **coordinate plane** is a grid made by two number lines: the horizontal **x-axis** and the vertical **y-axis**. They cross at the **origin** (0, 0).

      If you watch the video, listen for how the signs of x and y tell you which region of the grid a point lands in.

      {{video}}

      ${grid([{ x: 3, y: 2 }, { x: -4, y: -1 }])}

      ## Ordered pairs

      An **ordered pair** is a two-number address written **(x, y)** that pinpoints one exact location on the grid. You use ordered pairs to read maps, plot data and graph equations.

      Order matters because the first number always tracks horizontal movement and the second always tracks vertical movement—(3, 2) and (2, 3) land in different spots:
      - **x** first: how far **left or right** (negative = left)
      - **y** second: how far **up or down** (negative = down)

      :::example Read the two points on the grid above
      Starting at the origin (0, 0), I go 3 units right and 2 units up to reach **(3, 2)**. For the other point, I go 4 units left and 1 unit down to reach **(−4, −1)**.
      :::

      > [!tip] Remember the order
      > "You crawl before you climb": go along the x-axis first, then up or down.

      {{check:2}}

      {{check:0}}

      ## The four quadrants

      The x-axis and y-axis divide the coordinate plane into four **quadrants**—the four corner regions of the grid. Knowing the quadrant signs lets you check right away whether you plotted a point in the right part of the graph.

      Because both x and y are positive in the top-right corner, mathematicians start numbering there as Quadrant I and move counterclockwise:

      | Quadrant | x | y | Example |
      |---|---|---|---|
      | I (top right) | + | + | (3, 2) |
      | II (top left) | − | + | (−3, 2) |
      | III (bottom left) | − | − | (−4, −1) |
      | IV (bottom right) | + | − | (2, −5) |

      Points with a 0 coordinate—like (0, 4) or (−3, 0)—sit directly on an axis, not inside a quadrant.

      {{check:1}}

      ### Where did this go off track?

      {{check:3}}

      ## Distance on a line

      The **horizontal or vertical distance** between two points is the number of grid units separating them along a flat or upright line. It helps you measure straight-line stretches on maps, floor plans and rectangles.

      Why does subtracting work? When two points share the same x-value, they lie on the same vertical line, so only their y-positions differ. Subtracting the smaller coordinate from the larger counts every step between them—even across zero.

      :::example Find the distance from (2, −3) to (2, 5)
      Both points have x = 2, so I subtract the y-values: 5 − (−3) = 5 + 3 = **8 units**. I check by counting: 3 units up from −3 to 0, plus 5 more units to 5, gives 8.
      :::

      (For slanted distances where neither coordinate matches, use the Pythagorean theorem.)

      {{check:4}}
    `,
    checks: [
      { type: 'plot', skill: cpPlot, stem: 'Plot the point **(−2, 4)**.', grid: { min: -6, max: 6 }, answer: [{ x: -2, y: 4 }],
        hint: 'Start at (0, 0). Go 2 left along the x-axis, then 4 up.',
        explain: 'Start at the origin, go **2 left**, then **4 up**.' },
      { type: 'mc', skill: cpPlot, stem: 'In which quadrant is the point (5, −7)?', choices: ['I', 'II', 'III', 'IV'], answer: 3,
        hint: 'Check the signs: x is positive (right) and y is negative (down).',
        coach: ['Quadrant I is right and up (+, +). Here y is negative.', 'Quadrant II is left and up (−, +). Which direction is x = 5?', 'Quadrant III is left and down (−, −). Is x = 5 left or right?', null],
        explain: 'x positive (right), y negative (down): **Quadrant IV**.' },
      { type: 'mc', skill: cpPlot, stem: 'To plot **(−2, 4)** starting from the origin, which move comes first?', choices: ['2 units right', '2 units left', '4 units up', '4 units down'], answer: 1,
        hint: 'The x-coordinate comes first, and a negative x moves left.',
        coach: ['Right is for positive x. Look at the minus sign on −2.', null, '4 is the y-coordinate, which comes second. Move along the x-axis first.', '4 is positive and belongs to y. Which number is x?'],
        explain: 'The x-coordinate is −2, so move **2 units left** first, then 4 units up.' },
      { type: 'mc', skill: cpPlot, stem: 'Tessa plots **(−3, 5)** by going 3 units up and 5 units left. What went wrong?',
        choices: ['Nothing — she reached (−3, 5).', 'She swapped x and y: −3 means 3 left, and 5 means 5 up.', 'Both coordinates should move right and up.', 'She should start at (1, 1) instead of the origin.'],
        answer: 1,
        hint: 'Which direction does the first number (−3) tell you to move?',
        coach: ['Going 5 left and 3 up lands at (−5, 3), not (−3, 5). Which number goes left/right?', null, 'The negative sign on −3 means left, not right. Check both coordinates.', 'Every ordered pair starts from the origin (0, 0). Check the order of her moves.'],
        explain: 'She plotted (−5, 3) instead. In **(−3, 5)**, x = −3 moves **3 left** and y = 5 moves **5 up**.' },
      { type: 'fill', skill: cpDist, stem: 'Back to the delivery map: the café is at **(−3, 2)** and the bakery is at **(5, 2)**. How many blocks apart are they?',
        suffix: 'blocks', answer: [8],
        reflect: 'How did the matching y-coordinates tell you which numbers to subtract?',
        hint: 'Both points share y = 2, so subtract the x-values: 5 − (−3).',
        explain: 'Same y-value (2). Subtract the x-coordinates: 5 − (−3) = 5 + 3 = **8 blocks**.' }
    ],
    keyPoints: ['(x, y): x is left/right, y is up/down.', 'The origin is (0, 0).', 'Quadrants go I, II, III, IV counterclockwise from top right.', 'For points on the same horizontal or vertical line, subtract the coordinates that differ.'],
    quiz: [
      { type: 'plot', skill: cpPlot, followUp: true, stem: 'Plot the point **(4, −3)**.', grid: { min: -6, max: 6 }, answer: [{ x: 4, y: -3 }],
        hint: 'Start at (0, 0): 4 right, then 3 down.',
        explain: '4 right, 3 down.' },
      { type: 'plot', skill: cpPlot, stem: 'Plot the point where x = 0 and y = −5.', grid: { min: -6, max: 6 }, answer: [{ x: 0, y: -5 }],
        hint: 'x = 0 means stay on the y-axis, then move 5 down.',
        explain: 'The point (0, −5) is on the y-axis, 5 below the origin.' },
      { type: 'mc', skill: cpDist, followUp: true, stem: 'What is the distance between (−3, 4) and (6, 4)?', choices: ['3', '6', '9', '10'], answer: 2,
        hint: 'Both points have y = 4. Find 6 − (−3).',
        coach: ['That is 6 − 3, which ignores that −3 is on the left side of zero.', '6 is only the distance from 0 to 6. How many more units to −3?', null, 'Count carefully: 3 units from −3 to 0, plus 6 units from 0 to 6.'],
        explain: 'Same y-value. 6 − (−3) = **9**.' },
      { type: 'mc', skill: cpPlot, stem: 'A point has a negative x-coordinate and a positive y-coordinate. Where is it?', choices: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], answer: 1,
        hint: 'Negative x is left; positive y is up.',
        coach: ['Quadrant I is right and up (+, +). Here x is negative.', null, 'Quadrant III is left and down (−, −). Here y is positive.', 'Quadrant IV is right and down (+, −). Check both signs.'],
        explain: 'Left and up: **Quadrant II**.' },
      { type: 'plot', skill: cpDist, stem: 'Three corners of a rectangle are (−2, 1), (3, 1) and (3, −2). Plot the **fourth** corner.', grid: { min: -6, max: 6 }, answer: [{ x: -2, y: -2 }],
        hint: 'Line up vertically with (−2, 1) and horizontally with (3, −2).',
        explain: 'The missing corner lines up with x = −2 and y = −2: **(−2, −2)**.' }
    ],
    recall: [
      { type: 'mc', skill: cpPlot, stem: 'In which quadrant is the point (−6, −2)?', choices: ['I', 'II', 'III', 'IV'], answer: 2,
        hint: 'Both coordinates are negative: left and down.',
        coach: ['Quadrant I is right and up (+, +). Both coordinates here are negative.', 'Quadrant II is left and up (−, +). Here y is negative too.', null, 'Quadrant IV is right and down (+, −). Here x is negative.'],
        explain: 'Negative x (left) and negative y (down) put (−6, −2) in **Quadrant III**.' },
      { type: 'plot', skill: cpPlot, stem: 'Plot the point **(−5, 3)**.', grid: { min: -6, max: 6 }, answer: [{ x: -5, y: 3 }],
        hint: 'Move 5 left from the origin, then 3 up.',
        explain: 'Go 5 units left and 3 units up to land at **(−5, 3)**.' },
      { type: 'fill', skill: cpDist, stem: 'What is the distance between (4, −6) and (4, 7)?', suffix: 'units', answer: [13],
        hint: 'Both points share x = 4. Subtract the y-values: 7 − (−6).',
        explain: '7 − (−6) = 7 + 6 = **13 units**.' },
      { type: 'mc', skill: cpDist, stem: 'On a site grid, a fence post is at (−8, −1) and a gate is at (−2, −1). How many units apart are they?',
        choices: ['4', '6', '10', '12'], answer: 1,
        hint: 'Both share y = −1. Find −2 − (−8).',
        coach: ['Count the steps from −8 up to −2 on a number line.', null, 'Both points are on the same side of zero, so do not add 8 and 2.', 'Check the difference between −8 and −2: −2 − (−8).'],
        explain: 'Same y-value (−1). −2 − (−8) = −2 + 8 = **6 units**.' }
    ]
  });

  const slFind = 'Find slope from two points or a table';
  const slKind = 'Identify positive, negative, zero and undefined slope';
  const slRel = 'Use parallel and perpendicular slopes';

  L({
    id: 'm-slope',
    guided: true,
    objectives: ['Understand slope as rate of change', 'Find slope from a graph, two points, or a table', 'Recognize positive, negative, zero and undefined slopes'],
    examples: {
      [slFind]: 'Finding slope from two points',
      [slKind]: 'Four kinds of slope',
      [slRel]: 'Parallel and perpendicular lines'
    },
    body: `
      **Quick check** · Compute −4 − 6 and 3 − (−2).

      :::solution Check the differences
      −4 − 6 = **−10**, and 3 − (−2) = 3 + 2 = **5**.
      :::

      A wheelchair ramp rises 2 feet over a horizontal run of 24 feet. A second ramp rises 2 feet over a run of 16 feet. Which ramp is steeper? Make a guess.

      :::solution Check your guess
      **The 16-foot ramp.** Both climb 2 feet, but the shorter run forces you to climb faster for every foot forward. You’ll measure steepness as a single number—slope—and compare both ramps in this lesson.
      :::

      **Slope** measures how steep a line is. It is the **rate of change**: how much y changes when x increases by 1.

      If you watch the video, listen for how rise and run are counted from left to right.

      {{video}}

      ## Finding slope from two points

      **Rise** is the vertical change between two points (how much y changes), and **run** is the horizontal change (how much x changes). Dividing rise by run scales the climb down to a single step of 1 unit to the right, which is why the slope formula divides the y-difference by the x-difference.

      :::key Slope formula (on the formula sheet)
      m = \\frac{\\text{rise}}{\\text{run}} = \\frac{y_{2} − y_{1}}{x_{2} − x_{1}}
      :::

      :::example Find the slope through (1, 2) and (4, 8).
      m = \\frac{8 − 2}{4 − 1} = \\frac{6}{3} = **2**. For every 1 step right, the line goes up 2. I check: starting at (1, 2) and stepping right 3 times adds 3 × 2 = 6 to y, reaching 2 + 6 = 8.
      :::

      > [!warn] Keep the order the same
      > If you start with y_{2} on top, start with x_{2} on the bottom.

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ### Reading slope from a graph

      When a line is already plotted on a grid, pick **two points** where the line crosses grid intersections cleanly. Count the vertical **rise** (up is +, down is −) and the horizontal **run** (left to right), then simplify \\frac{\\text{rise}}{\\text{run}}.

      ${slopeReadFig}

      {{check:5}}

      ## Four kinds of slope

      The **sign of a slope** tells you the direction a line tilts as you read it from left to right. Recognizing the four types lets you catch sign or division mistakes before you finish a problem.

      Why is a flat line’s slope zero while a vertical line’s is undefined? On a horizontal line the rise is 0, and 0 divided by any nonzero run equals **0**. On a vertical line the run is 0, and dividing by 0 is impossible, so the slope is **undefined**.

      | Line | Slope |
      |---|---|
      | Goes **up** left to right ↗ | positive |
      | Goes **down** left to right ↘ | negative |
      | **Horizontal** (flat) | zero |
      | **Vertical** | undefined (no slope) |

      Horizontal lines have equations of the form **y = c** (for instance, y = 3, where every point has y = 3 and slope 0). Vertical lines have equations of the form **x = c** (for instance, x = −2, where every point has x = −2 and slope is undefined).

      ${grid([], [[-6, -5, 4, 5], [-5, 4, 5, -4]])}

      The line going up left to right has a slope of 1. The line going down left to right has a slope of −\\frac{4}{5}.

      {{check:4}}

      ## Slope as a rate

      In real-world graphs and tables, slope is a **unit rate**—how much the y-quantity changes for each 1 unit of the x-quantity. Carrying the units into rise over run tells you what the slope actually means.

      Back to the two wheelchair ramps: the 24-foot ramp has slope \\frac{2}{24} = \\frac{1}{12} foot of rise per foot of run, while the 16-foot ramp has slope \\frac{2}{16} = \\frac{1}{8} foot per foot. Because \\frac{1}{8} > \\frac{1}{12}, the 16-foot ramp is steeper—matching your prediction. Similarly, if a graph shows cost (y) vs. pounds (x), the slope is the price per pound.

      ## Parallel and perpendicular lines

      **Parallel** lines run side by side and never cross; **perpendicular** lines meet at a 90° right angle. You can tell whether two lines are parallel or perpendicular straight from their slopes without graphing.

      Why? Parallel lines rise and run at the exact same rate, so the gap between them never changes. Turning a line 90° swaps its rise and run and reverses its up/down direction, which flips the fraction and changes its sign:

      - **Parallel** lines have the **same** slope.
      - **Perpendicular** lines have slopes that are **negative reciprocals**: 2 and −\\frac{1}{2}.

      ${parallelPerp}

      ### Finding slopes from standard form (Ax + By = C)

      If an equation is written in standard form like 2x + 3y = 6, the number in front of x is **not** the slope yet. Solve for **y** first to put it in y = mx + b form before comparing slopes:

      - 2x + 3y = 6 → 3y = −2x + 6 → y = **−\\frac{2}{3}**x + 2, so slope m = −\\frac{2}{3}.
      - Any **parallel** line also has slope **−\\frac{2}{3}**; any **perpendicular** line has slope **\\frac{3}{2}**.

      {{check:1}}

      {{check:6}}
    `,
    checks: [
      { type: 'fill', skill: slFind, stem: 'Find the slope of the line through (−2, 5) and (2, −3).', answer: [-2],
        hint: 'Put the y-difference (−3 − 5) on top and the x-difference (2 − (−2)) on the bottom.',
        explain: 'm = \\frac{−3 − 5}{2 − (−2)} = \\frac{−8}{4} = **−2**.' },
      { type: 'mc', skill: slRel, stem: 'A line has slope \\frac{3}{4}. What is the slope of a line **perpendicular** to it?', choices: ['\\frac{3}{4}', '−\\frac{3}{4}', '\\frac{4}{3}', '−\\frac{4}{3}'], answer: 3,
        hint: 'Perpendicular slopes are negative reciprocals: flip the fraction and change the sign.',
        coach: ['The same slope gives a parallel line, not a perpendicular one.', 'You changed the sign, but did you flip the fraction too?', 'You flipped the fraction, but a perpendicular line also reverses sign.', null],
        explain: 'Flip and change the sign: **−\\frac{4}{3}**.' },
      { type: 'fill', skill: slFind, stem: 'To find the slope through (1, 5) and (4, 11), the numerator is 11 − 5 = 6. Complete the denominator: 4 − [[0]]', answer: [1],
        hint: 'You started with the second point’s y (11), so subtract the first point’s x from 4.',
        explain: 'Keep the same order: 4 − **1** = 3, so the slope is \\frac{6}{3} = 2.' },
      { type: 'mc', skill: slFind, stem: 'Jordan finds the slope through (1, 3) and (5, 11) as \\frac{5 − 1}{11 − 3} = \\frac{1}{2}. What went wrong?',
        choices: ['Jordan put run over rise instead of rise over run. The slope is 2.', 'Nothing — the slope is \\frac{1}{2}.', 'Jordan should have added the coordinates instead of subtracting.', 'Jordan used the points in the wrong order, so the slope is −\\frac{1}{2}.'],
        answer: 0,
        hint: 'Check which coordinates belong in the numerator: x or y?',
        coach: [null, 'Look at 5 − 1 on top: are 5 and 1 the x-values or the y-values?', 'Slope measures change, so subtracting is right. Check which values went on top.', 'Both points are in the same order (second minus first). Check whether y or x is on top.'],
        explain: 'Slope is rise over run (y on top, x on the bottom): \\frac{11 − 3}{5 − 1} = \\frac{8}{4} = **2**.' },
      { type: 'mc', skill: slKind, stem: 'A line passes through (4, −1) and (4, 6). What kind of slope does it have?',
        choices: ['Positive', 'Zero', 'Undefined', 'Negative'], answer: 2,
        hint: 'Compute the run: 4 − 4. What happens when you divide by that number?',
        coach: ['Positive slope rises as x increases. Here x never changes—it stays 4.', 'Zero slope is a horizontal line where y stays the same. Here x stays the same.', null, 'Negative slope falls as x increases. Here x does not change at all.'],
        explain: 'The x-values are both 4, so the line is vertical and the run is 0. Dividing by 0 is **undefined**.' },
      { type: 'mc', skill: slFind, stimulus: F.fig(F.graph({ xmin: -2, xmax: 6, ymin: -3, ymax: 5, size: 250, label: 'Coordinate graph with a line passing cleanly through grid points (0, −1) and (4, 2)', curves: [{ f: function (x) { return 0.75 * x - 1; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: -1, color: '#1b2533' }, { x: 4, y: 2, color: '#1b2533' }] })),
        stem: 'Read two marked grid points on the graphed line above. What is the slope of the line?',
        choices: ['\\frac{4}{3}', '\\frac{3}{4}', '−\\frac{3}{4}', '3'], answer: 1,
        hint: 'From the left point (0, −1) to the right point (4, 2), count how many units it rises and how many units it runs right.',
        coach: ['Put rise (vertical change = 3) over run (horizontal change = 4), not run over rise.', null, 'The line rises from left to right, so the slope is positive.', 'The line rises 3 units while running 4 units right, so divide 3 by 4.'],
        explain: 'From (0, −1) to (4, 2), the line goes up 3 (rise = 3) and right 4 (run = 4), so m = **\\frac{3}{4}**.' },
      { type: 'mc', skill: slRel, stem: 'What is the slope of a line **perpendicular** to 3x + 2y = 12?',
        choices: ['−\\frac{3}{2}', '3', '\\frac{2}{3}', '−\\frac{2}{3}'], answer: 2,
        hint: 'Solve 3x + 2y = 12 for y first to find the line’s slope, then take the negative reciprocal.',
        coach: ['−\\frac{3}{2} is the slope of the given line itself (and any parallel line). Flip and change the sign for perpendicular.', 'Always isolate y before reading the slope from Ax + By = C.', null, 'Flip the fraction AND switch the sign from negative to positive.'],
        explain: 'Solve for y: 2y = −3x + 12 → y = −\\frac{3}{2}x + 6, so m = −\\frac{3}{2}. The negative reciprocal is **\\frac{2}{3}**.' }
    ],
    keyPoints: ['Slope = rise over run = (y₂ − y₁)/(x₂ − x₁).', 'Up-right is positive, down-right is negative, y = c (flat) is zero, x = c (vertical) is undefined.', 'Parallel: same slope. Perpendicular: negative reciprocal. Solve Ax + By = C for y before reading slope.', 'In real-world graphs, slope is a rate.'],
    quiz: [
      { type: 'fill', skill: slFind, followUp: true, stem: 'Find the slope through (0, 3) and (6, 6). Give a fraction or decimal.', answer: [0.5],
        hint: 'Divide (6 − 3) by (6 − 0).',
        explain: '\\frac{6 − 3}{6 − 0} = \\frac{3}{6} = **\\frac{1}{2}**.' },
      {
        type: 'mc', skill: slFind, stimulus: `| Hours (x) | Pay (y) |
        |---|---|
        | 2 | $36 |
        | 5 | $90 |
        | 8 | $144 |`,
        stem: 'The table shows a worker\'s pay. What is the rate of change (slope)?', choices: ['$15 per hour', '$18 per hour', '$36 per hour', '$54 per hour'], answer: 1,
        hint: 'Divide the change in pay ($90 − $36) by the change in hours (5 − 2).',
        coach: ['Check the division: what is 54 ÷ 3?', null, '$36 is the pay for 2 hours, not 1 hour. Divide by 2.', '$54 is the change over 3 hours. Divide by 3 to get the rate per hour.'],
        explain: '\\frac{90 − 36}{5 − 2} = \\frac{54}{3} = **$18 per hour**.'
      },
      { type: 'mc', skill: slKind, followUp: true, stem: 'What is the slope of a horizontal line?', choices: ['0', '1', 'Undefined', '−1'], answer: 0,
        hint: 'How much does a flat line rise?',
        coach: [null, 'A slope of 1 rises 1 unit for every 1 unit right. A flat line has no rise.', 'Undefined is for a vertical line (run = 0). Here rise = 0.', 'A slope of −1 goes downward. A flat line neither rises nor falls.'],
        explain: 'No rise at all: slope = **0**.' },
      { type: 'mc', skill: slRel, followUp: true, stem: 'Which pair of slopes belongs to **parallel** lines?', choices: ['2 and −2', '3 and \\frac{1}{3}', '−\\frac{1}{2} and −\\frac{1}{2}', '4 and −\\frac{1}{4}'], answer: 2,
        hint: 'Parallel lines tilt at the exact same steepness and direction.',
        coach: ['Opposite signs tilt in opposite directions, so they will cross.', 'Reciprocals have different steepnesses, so they will cross.', null, 'Negative reciprocals are perpendicular (90°), not parallel.'],
        explain: 'Parallel lines have the **same slope**.' },
      { type: 'fill', skill: slFind, stem: 'A line goes through (1, 4) and has slope 3. What is the y-value of the point on the line where x = 3?', answer: [10],
        hint: 'From x = 1 to x = 3 is a run of 2. How much does y rise if the slope is 3?',
        explain: 'From x = 1 to x = 3 is a run of 2. Rise = 3 × 2 = 6. y = 4 + 6 = **10**.' },
      { type: 'fill', skill: slFind, stimulus: F.fig(F.graph({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, size: 250, label: 'Coordinate graph with a line passing cleanly through (−2, 4), (0, 0), and (1, −2)', curves: [{ f: function (x) { return -2 * x; }, color: '#2563eb', width: 2.8 }], points: [{ x: -2, y: 4, color: '#1b2533' }, { x: 1, y: -2, color: '#1b2533' }] })),
        stem: 'What is the slope of the graphed line passing through the two marked points?', answer: [-2],
        hint: 'Count the vertical drop and horizontal run from (−2, 4) to (1, −2).',
        explain: 'From (−2, 4) to (1, −2), the line drops 6 (rise = −6) and runs 3 right, so m = \\frac{−6}{3} = **−2**.' },
      { type: 'mc', skill: slRel, stem: 'Which equation represents a line **parallel** to 2x − 5y = 10?',
        choices: ['y = 2x + 4', 'y = −\\frac{2}{5}x + 3', 'y = \\frac{2}{5}x + 4', 'y = −\\frac{5}{2}x + 4'], answer: 2,
        hint: 'Solve 2x − 5y = 10 for y to find its slope; parallel lines share that exact slope.',
        coach: ['Solve for y first: −5y = −2x + 10, so divide −2 by −5.', 'Both −2x and −5 are negative, so \\frac{−2}{−5} = +\\frac{2}{5}.', null, '−\\frac{5}{2} is the negative reciprocal (perpendicular), not parallel.'],
        explain: '−5y = −2x + 10 → y = \\frac{2}{5}x − 2, so the slope is \\frac{2}{5}. **y = \\frac{2}{5}x + 4** has the same slope.' }
    ],
    recall: [
      { type: 'fill', skill: slFind, stem: 'Find the slope of the line through (3, −2) and (7, 10).', answer: [3],
        hint: 'Compute (10 − (−2)) ÷ (7 − 3).',
        explain: '\\frac{10 − (−2)}{7 − 3} = \\frac{12}{4} = **3**.' },
      {
        type: 'mc', skill: slFind, stimulus: `| Days (x) | Miles driven (y) |
        |---|---|
        | 1 | 12 |
        | 4 | 48 |
        | 7 | 84 |`,
        stem: 'What is the rate of change (slope) in the table?',
        choices: ['4 miles per day', '12 miles per day', '36 miles per day', '48 miles per day'], answer: 1,
        hint: 'Find the change in miles divided by the change in days between any two rows.',
        coach: ['Check (48 − 12) ÷ (4 − 1) = 36 ÷ 3.', null, '36 miles is the change over 3 days. Divide by 3 for the daily rate.', '48 is the total after 4 days, not the rate per day.'],
        explain: '\\frac{48 − 12}{4 − 1} = \\frac{36}{3} = **12 miles per day**.'
      },
      { type: 'mc', skill: slKind, stem: 'A line goes through (−5, 8) and (2, 8). What is its slope?',
        choices: ['0', 'Undefined', '7', '−7'], answer: 0,
        hint: 'Both points have the same y-value (8), so the rise is 0.',
        coach: [null, 'Undefined is when x stays the same. Here y stays at 8, so the line is flat.', '7 is the run (2 − (−5)). What is the rise divided by 7?', 'The y-value never changes, so the rise is 0.'],
        explain: '\\frac{8 − 8}{2 − (−5)} = \\frac{0}{7} = **0**.' },
      { type: 'mc', skill: slKind, stem: 'As you read a line from left to right, it drops steadily. What must be true about its slope?',
        choices: ['It is positive.', 'It is zero.', 'It is negative.', 'It is undefined.'], answer: 2,
        hint: 'When x increases and y decreases, what is the sign of rise ÷ run?',
        coach: ['Positive slopes climb upward left to right.', 'Zero slope is completely flat.', null, 'Undefined slope is a straight vertical line.'],
        explain: 'Going downward from left to right means the rise is negative while the run is positive, so the slope is **negative**.' },
      { type: 'mc', skill: slRel, stem: 'A line has slope −\\frac{2}{5}. What is the slope of a line **perpendicular** to it?',
        choices: ['−\\frac{2}{5}', '\\frac{2}{5}', '−\\frac{5}{2}', '\\frac{5}{2}'], answer: 3,
        hint: 'Flip the fraction and switch from negative to positive.',
        coach: ['The same slope gives a parallel line.', 'You switched the sign, but also flip the fraction.', 'You flipped the fraction, but also change the sign from negative to positive.', null],
        explain: 'The negative reciprocal of −\\frac{2}{5} is **\\frac{5}{2}**.' },
      { type: 'mc', skill: slRel, stem: 'Line A has slope −3. Which slope belongs to a line **parallel** to Line A?',
        choices: ['3', '−3', '\\frac{1}{3}', '−\\frac{1}{3}'], answer: 1,
        hint: 'Parallel lines have the exact same slope.',
        coach: ['3 tilts upward while −3 tilts downward, so they will intersect.', null, '\\frac{1}{3} is the negative reciprocal, which makes a perpendicular line.', 'Parallel lines do not flip the slope—they keep it identical.'],
        explain: 'Parallel lines have the **same slope**, so **−3**.' },
      { type: 'mc', skill: slFind, stimulus: F.fig(F.graph({ xmin: -4, xmax: 4, ymin: -4, ymax: 4, size: 250, label: 'Coordinate graph with a line passing cleanly through (−3, −2), (0, 0), and (3, 2)', curves: [{ f: function (x) { return 2 * x / 3; }, color: '#2563eb', width: 2.8 }], points: [{ x: -3, y: -2, color: '#1b2533' }, { x: 3, y: 2, color: '#1b2533' }] })),
        stem: 'What is the slope of the graphed line passing through the marked points?',
        choices: ['\\frac{2}{3}', '\\frac{3}{2}', '−\\frac{2}{3}', '4'], answer: 0,
        hint: 'Count rise and run from (−3, −2) to (3, 2), then simplify.',
        coach: [null, 'Put vertical rise (4) over horizontal run (6), not 6 over 4.', 'The line climbs upward from left to right, so its slope is positive.', '4 is only the rise; divide by the horizontal run of 6.'],
        explain: 'From (−3, −2) to (3, 2), rise = 4 and run = 6, so m = \\frac{4}{6} = **\\frac{2}{3}**.' },
      { type: 'mc', skill: slRel, stem: 'A line has equation 4x + y = 7. What is the slope of a line **perpendicular** to it?',
        choices: ['−4', '4', '−\\frac{1}{4}', '\\frac{1}{4}'], answer: 3,
        hint: 'Rewrite 4x + y = 7 as y = mx + b first, then take the negative reciprocal of m.',
        coach: ['−4 is the slope of the given line itself (parallel). Flip and switch the sign.', 'Switch the sign AND flip 4 (as \\frac{4}{1}) to get \\frac{1}{4}.', 'Change the sign from negative to positive when taking the negative reciprocal of −4.', null],
        explain: 'y = −4x + 7 has slope −4, so the perpendicular slope is **\\frac{1}{4}**.' }
    ]
  });

  const leGraph = 'Use and graph y = mx + b';
  const leWrite = 'Write the equation of a line';
  const leInt = 'Find x- and y-intercepts';

  L({
    id: 'm-line-equations',
    guided: true,
    objectives: ['Use slope-intercept form y = mx + b and write equations from a graph, point and slope, or two points', 'Write equations for horizontal (y = c), vertical (x = c), parallel, and perpendicular lines', 'Find x- and y-intercepts'],
    examples: {
      [leGraph]: 'Slope-intercept form',
      [leWrite]: 'Writing the equation',
      [leInt]: 'Intercepts'
    },
    body: `
      **Quick check** · Find the slope through (0, 40) and (2, 90).

      :::solution Check the slope
      \\frac{90 − 40}{2 − 0} = \\frac{50}{2} = **25**.
      :::

      Plumber A charges a $40 service fee plus $25 per hour. Plumber B charges no service fee, just $35 per hour. On a 5-hour job, which plumber costs less? Make a guess.

      :::solution Check your guess
      **Plumber A.** The $40 fee makes short jobs pricier, but the lower hourly rate wins on longer jobs: 5 hours costs $40 + 5($25) = **$165** with Plumber A versus 5($35) = **$175** with Plumber B. You’ll see how one line equation captures both the starting fee and the hourly rate.
      :::

      If you watch the video, listen for how the numbers m and b in y = mx + b show up on the graph.

      {{video}}

      ## Slope-intercept form

      **Slope-intercept form** is a standard way to write a line’s equation so you can read its steepness and starting point at a glance. It connects an equation directly to its graph and to real-world rates.

      Why does b always give the y-intercept? When you plug in x = 0, the mx term becomes 0, leaving y = b—so the line always crosses the y-axis at (0, b).

      :::key y = mx + b
      - **m** is the slope
      - **b** is the **y-intercept**: where the line crosses the y-axis, at (0, b)
      :::

      In y = 2x − 3, the slope is 2 and the line crosses the y-axis at (0, −3).

      ${grid([{ x: 0, y: -3 }], [[-1.5, -6, 4.5, 6]])}

      ## Graphing from y = mx + b

      **Graphing a line from slope-intercept form** means turning the equation into points on the coordinate plane. Starting at the y-intercept gives you a known anchor point on the y-axis, and the slope tells you how to step to the next point.

      1. Plot the y-intercept (0, b).
      2. Use the slope: for m = 2 = \\frac{2}{1}, go up 2 and right 1 to find another point.
      3. Draw the line.

      {{check:0}}

      ## Writing the equation

      **Writing a line’s equation** means finding the slope m and y-intercept b from clues like a point and slope or two points. When you don’t know the y-intercept yet, **point-slope form**, y − y_{1} = m(x − x_{1}) (on the formula sheet), bridges the gap.

      Why does point-slope form work? It is the slope formula \\frac{y − y_{1}}{x − x_{1}} = m with both sides multiplied by (x − x_{1}). Once you plug in m and one point (x_{1}, y_{1}), simplifying gives y = mx + b.

      :::example Write the equation of the line with slope 3 through (2, 1).
      y − 1 = 3(x − 2) → y − 1 = 3x − 6 → **y = 3x − 5**.
      I check by plugging in x = 2: 3(2) − 5 = 6 − 5 = 1, which matches (2, 1).
      :::

      **From two points**: find the slope first, then use one point as above (or plug m and one point into y = mx + b to solve for b).

      {{check:2}}

      ### Where did this go off track?

      {{check:3}}

      ### Writing an equation from a graph

      To write the equation of a graphed line, read the **y-intercept b** where it crosses the y-axis, count rise over run to another grid point to get the **slope m**, and plug both into **y = mx + b**.

      ${F.fig(F.graph({ xmin: -3, xmax: 4, ymin: -3, ymax: 5, size: 240, label: 'Line crossing the y-axis at (0, 3) and passing through (2, −1)', curves: [{ f: function (x) { return -2 * x + 3; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: 3, label: '(0, 3)', dx: 8, dy: -6, color: '#1b2533' }, { x: 2, y: -1, label: '(2, −1)', dx: 8, dy: -6, color: '#1b2533' }] }), 'y-intercept b = 3; from (0, 3) to (2, −1), slope m = −4 ÷ 2 = −2 → <strong>y = −2x + 3</strong>.')}

      {{check:5}}

      ### Horizontal and vertical lines (y = c and x = c)

      Not every line uses y = mx + b with an x term:
      - **Horizontal line (y = c):** Every point on the line has the exact same y-coordinate c (slope = 0). For example, y = 4 passes through (−2, 4), (0, 4), and (3, 4).
      - **Vertical line (x = c):** Every point on the line has the exact same x-coordinate c (undefined slope). For example, x = −3 passes through (−3, −1), (−3, 0), and (−3, 4).

      ${hvLinesFig}

      {{check:6}}

      ### Parallel and perpendicular lines from standard form

      When a reference line is in standard form Ax + By = C, solve for **y** first to read its slope. Keep the **same slope** for a parallel line, or take the **negative reciprocal** for a perpendicular line, then solve for b using the given point.

      :::example Write the equation of a line perpendicular to 2x + 4y = 12 passing through (3, 5).
      - Solve for y: 4y = −2x + 12 → y = −\\frac{1}{2}x + 3 (slope −\\frac{1}{2}).
      - Perpendicular slope: flip and change sign → **m = 2**.
      - Plug in (3, 5): 5 = 2(3) + b → b = −1 → **y = 2x − 1**.
      :::

      {{check:7}}

      ## Intercepts

      The **x-intercept** is where a line crosses the x-axis, and the **y-intercept** is where it crosses the y-axis. Finding both intercepts is the fastest way to graph an equation written in standard form like Ax + By = C.

      Why do we plug in zero? Every point on the y-axis has x = 0, and every point on the x-axis has y = 0:

      - **y-intercept:** set x = 0.
      - **x-intercept:** set y = 0 and solve.

      :::example Find both intercepts of 2x + 3y = 12
      - x-intercept (set y = 0): 2x = 12 → x = 6, so **(6, 0)**.
      - y-intercept (set x = 0): 3y = 12 → y = 4, so **(0, 4)**.
      :::

      {{check:4}}

      ## Real-world meaning

      A **linear model** is a line equation tied to an everyday situation, where m is the steady rate of change and b is the starting or fixed amount. Reading m and b in context lets you compare pricing plans, budgets and rates without building a table every time.

      Back to the opening plumbers: Plumber A’s bill is **C = 25h + 40**—the slope **25** is the hourly rate and the y-intercept **40** is the fixed fee you pay even for 0 hours. Plumber B’s bill is **C = 35h** (slope 35, starting fee 0). Plugging in h = 5 gives $165 vs. $175 immediately.

      {{check:1}}
    `,
    checks: [
      { type: 'plot', skill: leGraph, stem: 'For the line y = −x + 2, plot the **y-intercept** and the point where **x = 1**. (Plot 2 points.)', grid: { min: -6, max: 6 }, answer: [{ x: 0, y: 2 }, { x: 1, y: 1 }],
        hint: 'Here b = 2 gives (0, 2). Then slope −1 means 1 down and 1 right.',
        explain: 'The y-intercept is (0, 2). Slope −1: down 1, right 1 → (1, 1).' },
      { type: 'mc', skill: leGraph, stem: 'A gym charges a joining fee and a monthly fee. The total cost is C = 30m + 99, where m is months. What does 99 represent?', choices: ['The cost per month', 'The joining fee', 'The total for a year', 'The number of months'], answer: 1,
        hint: 'What is the cost when m = 0 months?',
        coach: ['The cost per month multiplies m—that is 30. What is 99?', null, 'A year would mean plugging in m = 12. Here 99 is the fixed amount at m = 0.', 'The variable m stands for the number of months, not 99.'],
        explain: '99 is the y-intercept: the cost when m = 0, the **joining fee**.' },
      { type: 'fill', skill: leWrite, stem: 'A line has slope 2 and passes through (3, 10). Plugging into y = mx + b gives 10 = 2(3) + b. What is b?', answer: [4],
        hint: 'Multiply 2(3) = 6, then subtract 6 from 10.',
        explain: '10 = 6 + b → b = **4**, so the equation is y = 2x + 4.' },
      { type: 'mc', skill: leWrite, stem: 'Maya writes the equation of the line with slope −2 and y-intercept 5 as y = 5x − 2. What went wrong?',
        choices: ['Nothing — the order of m and b does not matter.', 'The y-intercept should be −5 instead of 5.', 'The slope should be positive 2.', 'She swapped m and b: the slope −2 goes with x, giving y = −2x + 5.'],
        answer: 3,
        hint: 'In y = mx + b, which number multiplies x?',
        coach: ['In y = 5x − 2, the slope is 5 and the y-intercept is −2—the reverse of what was given.', 'The y-intercept is positive 5, not −5. Check where the slope belongs.', 'The problem states the slope is −2. Where should −2 go in y = mx + b?', null],
        explain: 'In y = mx + b, the slope m multiplies x and b is the constant: **y = −2x + 5**.' },
      { type: 'fill', skill: leInt, stem: 'Find the y-intercept of 3x + 2y = 18. Give the y-value.', answer: [9],
        hint: 'For the y-intercept, set x = 0 and solve 2y = 18.',
        explain: 'Set x = 0: 2y = 18 → y = **9** (the point (0, 9)).' },
      { type: 'mc', skill: leWrite, stimulus: F.fig(F.graph({ xmin: -2, xmax: 6, ymin: -2, ymax: 5, size: 250, label: 'Coordinate graph with a line crossing the y-axis at (0, 3) and passing through (4, 1)', curves: [{ f: function (x) { return -0.5 * x + 3; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: 3, color: '#1b2533' }, { x: 4, y: 1, color: '#1b2533' }] })),
        stem: 'Which equation describes the graphed line passing through the two marked points?',
        choices: ['y = −2x + 3', 'y = \\frac{1}{2}x + 3', 'y = −\\frac{1}{2}x + 3', 'y = −\\frac{1}{2}x + 4'], answer: 2,
        hint: 'Read b where the line crosses the y-axis at x = 0, then find the slope from (0, 3) to (4, 1).',
        coach: ['From (0, 3) to (4, 1), rise is −2 and run is 4: −2 ÷ 4 = −\\frac{1}{2}, not −2.', 'The line drops as you move left to right, so the slope is negative.', null, 'The line crosses the y-axis at y = 3 (not 4).'],
        explain: 'The y-intercept is (0, 3), so b = 3. Slope from (0, 3) to (4, 1) is \\frac{1 − 3}{4 − 0} = −\\frac{1}{2}: **y = −\\frac{1}{2}x + 3**.' },
      { type: 'mc', skill: leWrite, stimulus: F.fig(F.graph({ xmin: -2, xmax: 6, ymin: -4, ymax: 4, size: 240, label: 'Coordinate graph showing a solid vertical line passing through (4, −2) and (4, 1)', curves: [{ fx: function () { return 4; }, fy: function (t) { return t; }, t0: -4, t1: 4, color: '#2563eb', width: 2.8 }], points: [{ x: 4, y: -2, color: '#1b2533' }, { x: 4, y: 1, color: '#1b2533' }] })),
        stem: 'What is the equation of the vertical line shown on the graph?',
        choices: ['y = 4', 'x = 4', 'y = 4x', 'x = 4y'], answer: 1,
        hint: 'Look at which coordinate stays equal to 4 at every point on the line.',
        coach: ['y = 4 is a horizontal line crossing the y-axis at 4. Here x stays 4 everywhere.', null, 'y = 4x is a slanted line passing through (0, 0) with slope 4.', 'Every point has x = 4 regardless of y, so y does not multiply 4.'],
        explain: 'Every point on the vertical line has x-coordinate 4, so its equation is **x = 4**.' },
      { type: 'mc', skill: leWrite, stem: 'Which equation represents a line **parallel** to 6x + 2y = 8 that passes through (1, 4)?',
        choices: ['y = −3x + 7', 'y = −3x + 4', 'y = 6x − 2', 'y = \\frac{1}{3}x + 4'], answer: 0,
        hint: 'Solve 6x + 2y = 8 for y to find its slope, then plug (1, 4) into y = mx + b.',
        coach: [null, 'Wait—4 is the y-value at x = 1, not at x = 0! Solve 4 = −3(1) + b for b.', 'Solve 6x + 2y = 8 for y first before reading the slope.', 'Parallel lines keep the exact same slope (−3), rather than taking the negative reciprocal.'],
        explain: '2y = −6x + 8 → y = −3x + 4 (m = −3). Plugging in (1, 4): 4 = −3(1) + b → b = 7, so **y = −3x + 7**.' }
    ],
    keyPoints: ['y = mx + b: m = slope, b = y-intercept; horizontal lines are y = c and vertical lines are x = c.', 'Point-slope: y − y₁ = m(x − x₁).', 'x-intercept: set y = 0. y-intercept: set x = 0.', 'For parallel/perpendicular lines from Ax + By = C, solve for y first; in word problems, slope = rate and b = starting value.'],
    quiz: [
      { type: 'mc', skill: leGraph, followUp: true, stem: 'What is the slope of y = −4x + 7?', choices: ['7', '4', '−4', '−\\frac{1}{4}'], answer: 2,
        hint: 'Look at the number multiplying x, including its sign.',
        coach: ['7 is the y-intercept (b), not the slope.', 'Watch the minus sign in front of 4x.', null, 'Do not take the reciprocal; read the coefficient of x directly.'],
        explain: 'm is the coefficient of x: **−4**.' },
      { type: 'mc', skill: leWrite, stem: 'Which is the equation of a line with slope \\frac{1}{2} and y-intercept −3?', choices: ['y = −3x + \\frac{1}{2}', 'y = \\frac{1}{2}x − 3', 'y = \\frac{1}{2}x + 3', 'y = 2x − 3'], answer: 1,
        hint: 'Put the slope in front of x and the y-intercept as the constant.',
        coach: ['That puts the y-intercept in front of x. Swap m and b.', null, 'Check the sign of the y-intercept: it is −3.', 'The slope is \\frac{1}{2}, not 2.'],
        explain: '**y = \\frac{1}{2}x − 3**.' },
      { type: 'mc', skill: leWrite, followUp: true, stem: 'Which equation passes through (1, 5) and (3, 9)?', choices: ['y = 2x + 3', 'y = 4x + 1', 'y = 2x + 5', 'y = x + 4'], answer: 0,
        hint: 'Find the slope (9 − 5) ÷ (3 − 1) first, then test (1, 5).',
        coach: [null, 'Check the slope: (9 − 5) ÷ (3 − 1) = 4 ÷ 2 = 2, not 4.', 'Test (1, 5) in y = 2x + 5: 2(1) + 5 = 7, not 5.', 'Test (3, 9) in y = x + 4: 3 + 4 = 7, not 9.'],
        explain: 'Slope = (9 − 5)/(3 − 1) = 2. 5 = 2(1) + b → b = 3. **y = 2x + 3**.' },
      { type: 'fill', skill: leInt, followUp: true, stem: 'What is the x-intercept of y = 3x − 12? Give the x-value.', answer: [4],
        hint: 'Set y = 0 and solve 0 = 3x − 12.',
        explain: '0 = 3x − 12 → **x = 4**.' },
      { type: 'mc', skill: leWrite, stem: 'Rewrite 4x + 2y = 10 in slope-intercept form.', choices: ['y = −2x + 5', 'y = 2x + 5', 'y = −4x + 10', 'y = −2x + 10'], answer: 0,
        hint: 'Subtract 4x from both sides, then divide every term by 2.',
        coach: [null, 'Subtracting 4x from both sides makes the x-term negative.', 'You subtracted 4x, now divide every term by 2 to isolate y.', 'Remember to divide 10 by 2 as well as −4x.'],
        explain: '2y = −4x + 10 → **y = −2x + 5**.' },
      { type: 'plot', skill: leGraph, stem: 'Plot the y-intercept of y = 3x − 4.', grid: { min: -6, max: 6 }, answer: [{ x: 0, y: -4 }],
        hint: 'The y-intercept is (0, b), where b = −4.',
        explain: 'b = −4, so the point is **(0, −4)**.' },
      { type: 'mc', skill: leWrite, stimulus: F.fig(F.graph({ xmin: -3, xmax: 5, ymin: -3, ymax: 5, size: 250, label: 'Coordinate graph showing a line crossing the y-axis at (0, −1) and passing through (2, 3)', curves: [{ f: function (x) { return 2 * x - 1; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: -1, color: '#1b2533' }, { x: 2, y: 3, color: '#1b2533' }] })),
        stem: 'Which equation represents the graphed line above?',
        choices: ['y = 2x − 1', 'y = \\frac{1}{2}x − 1', 'y = 2x + 3', 'y = −2x − 1'], answer: 0,
        hint: 'Find the y-intercept at x = 0, then compute rise ÷ run from (0, −1) to (2, 3).',
        coach: [null, 'From (0, −1) to (2, 3), the rise is 4 and the run is 2: 4 ÷ 2 = 2.', 'Read the y-intercept at x = 0, which is −1, not 3.', 'The line rises from left to right, so the slope is positive.'],
        explain: 'b = −1 and m = \\frac{3 − (−1)}{2 − 0} = \\frac{4}{2} = 2, giving **y = 2x − 1**.' },
      { type: 'mc', skill: leWrite, stem: 'What is the equation of the **horizontal** line passing through (−5, 6)?',
        choices: ['x = −5', 'y = 6', 'y = −5x + 6', 'x = 6'], answer: 1,
        hint: 'On a horizontal line, every point keeps the same y-value.',
        coach: ['x = −5 is a vertical line where x stays −5.', null, 'A horizontal line has slope 0, so there is no x term.', '6 is the y-coordinate of (−5, 6), not the x-coordinate.'],
        explain: 'A horizontal line through (−5, 6) keeps y = 6 everywhere: **y = 6**.' },
      { type: 'mc', skill: leWrite, stem: 'Which equation is **perpendicular** to 3x − y = 5 and passes through (6, 1)?',
        choices: ['y = 3x − 17', 'y = −\\frac{1}{3}x + 1', 'y = −\\frac{1}{3}x + 3', 'y = \\frac{1}{3}x − 1'], answer: 2,
        hint: 'Solve 3x − y = 5 for y to get slope 3, take the negative reciprocal (−\\frac{1}{3}), and plug in (6, 1).',
        coach: ['Slope 3 gives a parallel line, not a perpendicular one.', 'Solve 1 = −\\frac{1}{3}(6) + b for b instead of copying 1.', null, 'Perpendicular slopes have opposite signs: use −\\frac{1}{3}, not +\\frac{1}{3}.'],
        explain: '3x − y = 5 → y = 3x − 5 (m = 3), so the perpendicular slope is −\\frac{1}{3}. Then 1 = −\\frac{1}{3}(6) + b → b = 3: **y = −\\frac{1}{3}x + 3**.' }
    ],
    recall: [
      { type: 'mc', skill: leGraph, stem: 'What is the y-intercept of y = 6x − 8?', choices: ['(0, 6)', '(0, −8)', '(−8, 0)', '(0, 8)'], answer: 1,
        hint: 'The y-intercept is at x = 0, y = b. Watch the sign.',
        coach: ['6 is the slope, not the y-intercept.', null, '(−8, 0) is on the x-axis. The y-intercept has x = 0.', 'Keep the minus sign: b = −8.'],
        explain: 'Here b = −8, so the y-intercept is **(0, −8)**.' },
      { type: 'plot', skill: leGraph, stem: 'Plot the y-intercept of y = −2x + 5.', grid: { min: -6, max: 6 }, answer: [{ x: 0, y: 5 }],
        hint: 'Set x = 0 to find y = b.',
        explain: 'b = 5, so the y-intercept is **(0, 5)**.' },
      { type: 'mc', skill: leWrite, stem: 'Which equation has slope −3 and passes through (2, 1)?',
        choices: ['y = −3x + 7', 'y = −3x + 1', 'y = −3x − 5', 'y = 3x − 5'], answer: 0,
        hint: 'Plug m = −3 and (2, 1) into y = mx + b and solve for b.',
        coach: [null, 'Test (2, 1): −3(2) + 1 = −5, not 1.', 'Test (2, 1): −3(2) − 5 = −11, not 1.', 'The slope is −3, not +3.'],
        explain: '1 = −3(2) + b → 1 = −6 + b → b = 7, giving **y = −3x + 7**.' },
      { type: 'mc', skill: leWrite, stem: 'Rewrite 6x + 3y = 15 in slope-intercept form.',
        choices: ['y = 2x + 5', 'y = −2x + 15', 'y = −2x + 5', 'y = −6x + 5'], answer: 2,
        hint: 'Subtract 6x from both sides, then divide every term by 3.',
        coach: ['Subtracting 6x makes the x-term negative.', 'Divide 15 by 3 as well as −6x.', null, 'Divide −6x by 3 as well as 15.'],
        explain: '3y = −6x + 15 → **y = −2x + 5**.' },
      { type: 'fill', skill: leInt, stem: 'What is the x-intercept of y = 4x − 24? Give the x-value.', answer: [6],
        hint: 'Set y = 0 and solve 0 = 4x − 24.',
        explain: '0 = 4x − 24 → 4x = 24 → **x = 6**.' },
      { type: 'fill', skill: leInt, stem: 'What is the y-intercept of 5x + 4y = 28? Give the y-value.', answer: [7],
        hint: 'Set x = 0 and solve 4y = 28.',
        explain: 'Set x = 0: 4y = 28 → **y = 7**.' },
      { type: 'mc', skill: leWrite, stimulus: F.fig(F.graph({ xmin: -2, xmax: 6, ymin: -1, ymax: 6, size: 250, label: 'Coordinate graph showing a line crossing the y-axis at (0, 4) and passing through (3, 2)', curves: [{ f: function (x) { return -2 * x / 3 + 4; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: 4, color: '#1b2533' }, { x: 3, y: 2, color: '#1b2533' }] })),
        stem: 'Write the equation of the graphed line passing through (0, 4) and (3, 2).',
        choices: ['y = −\\frac{3}{2}x + 4', 'y = \\frac{2}{3}x + 4', 'y = −\\frac{2}{3}x + 4', 'y = −\\frac{2}{3}x + 2'], answer: 2,
        hint: 'The y-intercept is b = 4; find rise ÷ run from (0, 4) to (3, 2).',
        coach: ['Put vertical rise (−2) over horizontal run (3), not run over rise.', 'The line goes downward left to right, so the slope is negative.', null, 'The y-intercept is where x = 0, which is 4.'],
        explain: 'b = 4 and m = \\frac{2 − 4}{3 − 0} = −\\frac{2}{3}: **y = −\\frac{2}{3}x + 4**.' },
      { type: 'mc', skill: leWrite, stem: 'What is the equation of the **vertical** line passing through (−2, 7)?',
        choices: ['y = 7', 'x = −2', 'y = −2x + 7', 'x = 7'], answer: 1,
        hint: 'On a vertical line, every point shares the exact same x-coordinate.',
        coach: ['y = 7 is a horizontal line.', null, 'A vertical line does not have a finite slope m in y = mx + b.', '−2 is the x-coordinate of (−2, 7), not 7.'],
        explain: 'Every point on this vertical line has x = −2, so its equation is **x = −2**.' },
      { type: 'mc', skill: leWrite, stem: 'Which equation is **parallel** to 2x + 5y = 15 and passes through (5, −1)?',
        choices: ['y = −\\frac{2}{5}x + 1', 'y = \\frac{5}{2}x − 13.5', 'y = −\\frac{2}{5}x + 3', 'y = 2x − 11'], answer: 0,
        hint: 'Solve 2x + 5y = 15 for y to find its slope, then plug in (5, −1) to solve for b.',
        coach: [null, '\\frac{5}{2} is the perpendicular slope; parallel lines keep the same slope −\\frac{2}{5}.', '3 is the y-intercept of the original line, not the new line through (5, −1).', 'Solve 2x + 5y = 15 for y first before reading the slope.'],
        explain: '5y = −2x + 15 → y = −\\frac{2}{5}x + 3 (m = −\\frac{2}{5}). Using (5, −1): −1 = −\\frac{2}{5}(5) + b → b = 1: **y = −\\frac{2}{5}x + 1**.' }
    ]
  });

  const sysGraph = 'Solve a system by graphing';
  const sysSub = 'Solve a system by substitution';
  const sysElim = 'Solve a system by elimination';
  const sysWord = 'Set up and solve system word problems';

  L({
    id: 'm-systems',
    guided: true,
    objectives: ['Solve a system of linear equations by graphing, substitution, and elimination (including multiplying equations)', 'Recognize systems with no solution or infinitely many solutions', 'Set up systems from word problems'],
    examples: {
      [sysGraph]: 'Solving by graphing',
      [sysSub]: 'Method 1: Substitution',
      [sysElim]: 'Method 2: Elimination',
      [sysWord]: 'Word problems'
    },
    body: `
      **Quick check** · Solve 3x + (2x + 1) = 16 for x.

      :::solution Check the solution
      Combine like terms: 5x + 1 = 16 → 5x = 15 → **x = 3**.
      :::

      Two phone plans compete. Plan A costs $20 a month plus $5 per GB of data. Plan B costs $35 a month plus $2 per GB. At 1 GB, Plan A is cheaper ($25 vs. $37). Will Plan A stay cheaper forever as you use more data, or will Plan B eventually catch up? Make a guess.

      :::solution Check your guess
      **Plan B will catch up.** Plan B starts $15 higher, but each extra gigabyte costs $3 less on Plan B, so it closes the gap every gigabyte. At the end of the lesson, you’ll find the exact gigabyte count where both plans tie.
      :::

      A **system** is two (or more) equations with the same variables. The solution is the point (x, y) that makes **both** true. On a graph, it is where the lines **cross**.

      If you watch the video, listen for how to decide whether substitution or elimination is faster for a given system.

      {{video}}

      ## Solving by graphing

      **Solving a system by graphing** means plotting both lines on the same coordinate plane and reading the coordinates (x, y) of the **intersection point** where they cross. You use graphing whenever two equations are already plotted or easy to sketch in y = mx + b form.

      Why does the crossing point solve both equations? Every point on the first line makes the first equation true, and every point on the second line makes the second equation true—so the one point sitting on **both** lines makes both true at once.

      ${systemGraph}

      {{check:5}}

      ## Method 1: Substitution

      **Substitution** means replacing a variable in one equation with an equal expression from the other equation. It works best when one equation is already solved for a variable, turning a two-variable system into a single one-variable equation you already know how to solve.

      Why does it work? If y equals 2x + 1, trading y for 2x + 1 in the second equation keeps both sides equal.

      :::example y = 2x + 1 and 3x + y = 16
      - Substitute 2x + 1 for y: 3x + (2x + 1) = 16
      - 5x + 1 = 16 → x = 3
      - y = 2(3) + 1 = 7
      - Solution: **(3, 7)** (Check: 7 = 2(3) + 1 ✓ and 3(3) + 7 = 16 ✓)
      :::

      ${systemGraph}

      {{check:2}}

      ## Method 2: Elimination

      **Elimination** means adding or subtracting two equations so that one variable cancels out completely. It is ideal when both equations are lined up in ax + by = c form with matching or opposite coefficients.

      Why is adding two equations allowed? Each equation says its left side equals its right side, so adding the second equation to the first adds equal amounts to both sides—preserving the balance.

      :::example x + y = 10 and x − y = 4
      - Add them: 2x = 14 → x = 7
      - Then 7 + y = 10 → y = 3
      - Solution: **(7, 3)** (Check: 7 + 3 = 10 ✓ and 7 − 3 = 4 ✓)
      :::

      ### Multiplying one or both equations first

      If neither variable cancels right away, **multiply every term** of one equation—or both equations—by a nonzero number so one variable gets matching opposite coefficients (like +3y and −3y, or +6x and −6x).

      :::example Multiply ONE equation: 2x + 3y = 12 and x − y = 1
      - Multiply the second equation by 3: 3(x − y) = 3(1) → 3x − 3y = 3
      - Add to the first equation: (2x + 3y) + (3x − 3y) = 12 + 3 → 5x = 15 → **x = 3**
      - Plug back in: 3 − y = 1 → **y = 2**. Solution: **(3, 2)**.
      :::

      :::example Multiply BOTH equations: 3x + 2y = 16 and 2x + 5y = 18
      - To cancel x, aim for +6x and −6x: multiply the first by 2 (6x + 4y = 32) and the second by −3 (−6x − 15y = −54).
      - Add: −11y = −22 → **y = 2**.
      - Plug into 3x + 2(2) = 16: 3x = 12 → **x = 4**. Solution: **(4, 2)**.
      :::

      {{check:0}}

      {{check:6}}

      {{check:7}}

      ### Where did this go off track?

      {{check:3}}

      ## Special cases

      Most systems cross at one point, but two **special cases** happen when the lines have the same slope. Recognizing them saves you from hunting for a crossing point that isn’t there:

      - **Parallel lines** (same slope, different intercepts) never cross: **no solution**.
      - **Same line** (one equation is a multiple of the other): **infinitely many** solutions.

      ${specialCases}

      ## Word problems

      **Modeling a word problem with a system** means writing two separate equations for two separate facts—often one equation for total count and a second for total money or value. That lets you solve everyday ticket, mixture and pricing decisions cleanly.

      :::example A theater sold 200 tickets. Adult tickets cost $12 and child tickets cost $7. Sales were $1,950. How many adult tickets were sold?
      - a + c = 200 and 12a + 7c = 1,950
      - From the first: c = 200 − a. Substitute: 12a + 7(200 − a) = 1,950
      - 12a + 1,400 − 7a = 1,950 → 5a = 550 → **a = 110 adult tickets**
      :::

      > [!strategy] Test the choices
      > On multiple choice, plug each ordered pair into **both** equations. Only the solution works in both.

      {{check:1}}

      {{check:4}}
    `,
    checks: [
      { type: 'mc', skill: sysElim, stem: 'Solve: 2x + y = 11 and x − y = 1', choices: ['(4, 3)', '(3, 5)', '(5, 1)', '(2, 7)'], answer: 0,
        hint: 'Add the two equations so +y and −y cancel.',
        coach: [null, 'Test (3, 5) in the second equation: 3 − 5 = −2, not 1.', 'Test (5, 1) in the second equation: 5 − 1 = 4, not 1.', 'Test (2, 7) in the second equation: 2 − 7 = −5, not 1.'],
        explain: 'Add: 3x = 12 → x = 4. Then 4 − y = 1 → y = 3. **(4, 3)**.' },
      { type: 'mc', skill: sysWord, stem: 'Pens cost $2 and notebooks cost $5. Kai bought 9 items for $27. Which system models this?', choices: ['p + n = 27, 2p + 5n = 9', 'p + n = 9, 2p + 5n = 27', 'p + n = 9, 5p + 2n = 27', '2p = 5n, p + n = 9'], answer: 1,
        hint: 'Match total items (9) with p + n, and total dollars ($27) with the prices.',
        coach: ['Look at the totals: 9 is the number of items and $27 is the total cost—those are swapped.', null, 'Check which price goes with pens ($2) and which goes with notebooks ($5).', '2p = 5n says Kai spent the same on pens and notebooks, which the problem does not say.'],
        explain: 'Count: **p + n = 9**. Money: **2p + 5n = 27**.' },
      { type: 'mc', skill: sysSub, stem: 'To solve **y = 3x** and **x + y = 20** by substitution, what equation do you get when you replace y in the second equation?',
        choices: ['3x + y = 20', 'x + 3x = 20', 'x + 3 = 20', '3(x + y) = 20'], answer: 1,
        hint: 'Keep x as it is, and trade y for 3x.',
        coach: ['That replaced x with 3x instead of replacing y.', null, 'y equals 3x, not 3. Keep the x with the 3.', 'Replace y directly with 3x inside x + y = 20 rather than multiplying the whole side by 3.'],
        explain: 'Replacing y with 3x gives **x + 3x = 20** (which solves to 4x = 20 → x = 5, y = 15).' },
      { type: 'mc', skill: sysElim, stem: 'To solve **x + y = 9** and **2x + y = 14**, Leo tests **(6, 3)** in the first equation (6 + 3 = 9) and declares it the solution. What went wrong?',
        choices: ['Nothing — (6, 3) is the solution.', 'He swapped x and y; the solution is (3, 6).', 'A solution must work in both equations, and 2(6) + 3 = 15, not 14.', 'He should have added 6 and 9 instead.'],
        answer: 2,
        hint: 'Plug (6, 3) into the second equation, 2x + y = 14.',
        coach: ['Check the second equation: does 2(6) + 3 equal 14?', 'Test (3, 6) in the second equation: 2(3) + 6 = 12, not 14.', null, 'Adding 6 and 9 does not test the equations. Check (6, 3) in the second equation.'],
        explain: 'Many pairs add to 9, so you must test **both** equations. Here 2(6) + 3 = 15 ≠ 14; the true solution is (5, 4).' },
      { type: 'fill', skill: sysWord, stem: 'Back to the phone plans: Plan A is C = 5g + 20 and Plan B is C = 2g + 35, where g is gigabytes. At how many gigabytes do both plans cost the same?',
        suffix: 'GB', answer: [5],
        reflect: 'Which method felt easiest here—setting the two expressions equal (substitution) or elimination?',
        hint: 'Both equations equal C, so set 5g + 20 = 2g + 35 and solve for g.',
        explain: '5g + 20 = 2g + 35 → 3g = 15 → **5 GB** (both plans cost $45 at 5 GB).' },
      { type: 'mc', skill: sysGraph, stimulus: F.fig(F.graph({ xmin: -1, xmax: 6, ymin: -2, ymax: 6, size: 260, label: 'Coordinate graph showing two intersecting lines: one rising through (0, −1), (1, 1), and (3, 5), and one falling through (0, 5), (1, 4), and (4, 1)',
        curves: [
          { f: function (x) { return 2 * x - 1; }, color: '#2563eb', label: 'y = 2x − 1', lx: 3.4, ly: 4.5 },
          { f: function (x) { return 5 - x; }, color: '#ea580c', label: 'y = −x + 5', lx: 4.1, ly: 1.5 }] })),
        stem: 'The graph shows the system y = 2x − 1 and y = −x + 5. What is the solution of the system?',
        choices: ['(3, 2)', '(2, 3)', '(0, 5)', '(0, −1)'], answer: 1,
        hint: 'Find the grid intersection where the blue and orange lines cross, reading x first and y second.',
        coach: ['Read (x, y) carefully: go right 2 units and up 3 units to the crossing point.', null, '(0, 5) is only the y-intercept of the orange line, not on the blue line.', '(0, −1) is only the y-intercept of the blue line, not on the orange line.'],
        explain: 'The two lines cross at x = 2, y = 3, so the solution is **(2, 3)**. Check: 2(2) − 1 = 3 and −2 + 5 = 3 ✓' },
      { type: 'fill', skill: sysElim, stem: 'To eliminate y in 4x + 2y = 14 and 3x − y = 8, multiply the second equation by 2: 6x − 2y = [[0]]',
        answer: [16], hint: 'Multiply the right-hand side (8) by 2 as well as the left-hand side.',
        explain: 'Multiplying every term of 3x − y = 8 by 2 gives 6x − 2y = **16** (then adding gives 10x = 30 → x = 3, y = 1).' },
      { type: 'mc', skill: sysElim, stem: 'Solve by multiplying both equations: 2x + 3y = 13 and 3x + 2y = 12',
        choices: ['(2, 3)', '(3, 2)', '(5, 1)', '(4, 0)'], answer: 0,
        hint: 'Multiply the first by 3 (6x + 9y = 39) and the second by −2 (−6x − 4y = −24), then add.',
        coach: [null, 'Test (3, 2) in the first equation: 2(3) + 3(2) = 12, not 13.', 'Test (5, 1) in the first equation: 2(5) + 3(1) = 13, but 3(5) + 2(1) = 17, not 12.', 'Test (4, 0) in the first equation: 2(4) + 3(0) = 8, not 13.'],
        explain: '6x + 9y = 39 and −6x − 4y = −24 add to 5y = 15 → y = 3, and 2x + 9 = 13 → x = 2: **(2, 3)**.' }
    ],
    keyPoints: ['The solution is where the lines cross on a graph; it works in both equations.', 'Substitution: plug one equation into the other.', 'Elimination: add/subtract to cancel a variable (multiply 1 or both equations first if needed).', 'Parallel lines → no solution.'],
    quiz: [
      { type: 'mc', skill: sysSub, followUp: true, stem: 'Solve: y = x + 3 and y = 2x − 1', choices: ['(4, 7)', '(2, 5)', '(−4, −1)', '(1, 4)'], answer: 0,
        hint: 'Set x + 3 = 2x − 1 and solve for x.',
        coach: [null, 'Test (2, 5) in y = 2x − 1: 2(2) − 1 = 3, not 5.', 'Test (−4, −1) in y = 2x − 1: 2(−4) − 1 = −9, not −1.', 'Test (1, 4) in y = 2x − 1: 2(1) − 1 = 1, not 4.'],
        explain: 'x + 3 = 2x − 1 → x = 4, y = 7. **(4, 7)**.' },
      { type: 'mc', skill: sysElim, followUp: true, stem: 'Solve: 3x + 2y = 16 and x − 2y = 0', choices: ['(4, 2)', '(2, 5)', '(6, −1)', '(3, 3.5)'], answer: 0,
        hint: 'Add the two equations so +2y and −2y cancel.',
        coach: [null, 'Test (2, 5) in x − 2y = 0: 2 − 10 = −8, not 0.', 'Test (6, −1) in x − 2y = 0: 6 − (−2) = 8, not 0.', 'Test (3, 3.5) in x − 2y = 0: 3 − 7 = −4, not 0.'],
        explain: 'Add: 4x = 16 → x = 4. 4 − 2y = 0 → y = 2. **(4, 2)**.' },
      { type: 'mc', skill: sysElim, stem: 'How many solutions does the system y = 3x + 2 and y = 3x − 5 have?', choices: ['One', 'Two', 'None', 'Infinitely many'], answer: 2,
        hint: 'Compare the slopes and y-intercepts of the two lines.',
        coach: ['One solution happens when the slopes are different. Here both slopes are 3.', 'Two straight lines cannot cross at exactly two points.', null, 'Infinitely many happens only when both the slope and y-intercept match.'],
        explain: 'Same slope (3), different intercepts: parallel lines, **no solution**.' },
      { type: 'fill', skill: sysWord, stem: 'The sum of two numbers is 50. Their difference is 14. What is the larger number?', answer: [32],
        hint: 'Write x + y = 50 and x − y = 14, then add the two equations.',
        explain: 'x + y = 50, x − y = 14. Add: 2x = 64 → **x = 32**.' },
      { type: 'fill', skill: sysWord, followUp: true, stem: 'A farm stand sold 40 baskets of apples and peaches. Apples cost $6 a basket and peaches $9. Sales were $294. How many baskets of **peaches** were sold?', answer: [18],
        hint: 'Use a + p = 40 and 6a + 9p = 294. Substitute a = 40 − p.',
        explain: 'a + p = 40; 6a + 9p = 294. a = 40 − p: 240 − 6p + 9p = 294 → 3p = 54 → **p = 18**.' },
      { type: 'mc', skill: sysGraph, followUp: true, stimulus: F.fig(F.graph({ xmin: -4, xmax: 4, ymin: -2, ymax: 6, size: 260, label: 'Coordinate graph showing two intersecting lines: one rising through (−3, 1), (−1, 3), and (1, 5), and one falling through (−2, 5), (−1, 3), and (1, −1)',
        curves: [
          { f: function (x) { return x + 4; }, color: '#2563eb', label: 'y = x + 4', lx: 1.2, ly: 5.2 },
          { f: function (x) { return -2 * x + 1; }, color: '#ea580c', label: 'y = −2x + 1', lx: 1.1, ly: -1.4 }] })),
        stem: 'Using the graph, what is the solution of the system y = x + 4 and y = −2x + 1?',
        choices: ['(3, −1)', '(−1, 3)', '(0, 4)', '(0, 1)'], answer: 1,
        hint: 'Locate where the two lines cross, then read the x-coordinate first and the y-coordinate second.',
        coach: ['Check (x, y) order: the crossing is 1 unit left of the y-axis and 3 units up.', null, '(0, 4) lies on y = x + 4 only, not on y = −2x + 1.', '(0, 1) lies on y = −2x + 1 only, not on y = x + 4.'],
        explain: 'The lines intersect at x = −1, y = 3, so the solution is **(−1, 3)**.' },
      { type: 'mc', skill: sysElim, stem: 'Solve: 3x + y = 11 and 2x + 3y = 12',
        choices: ['(2, 5)', '(3, 2)', '(6, 0)', '(4, −1)'], answer: 1,
        hint: 'Multiply the first equation by −3 to get −9x − 3y = −33, then add it to 2x + 3y = 12.',
        coach: ['Test (2, 5) in the second equation: 2(2) + 3(5) = 19, not 12.', null, 'Test (6, 0) in the first equation: 3(6) + 0 = 18, not 11.', 'Test (4, −1) in the second equation: 2(4) + 3(−1) = 5, not 12.'],
        explain: '−9x − 3y = −33 added to 2x + 3y = 12 gives −7x = −21 → x = 3, and 3(3) + y = 11 → y = 2: **(3, 2)**.' },
      { type: 'mc', skill: sysElim, stem: 'Solve: 4x + 3y = 10 and 3x − 2y = 16',
        choices: ['(4, −2)', '(−2, 6)', '(2, 1)', '(6, 1)'], answer: 0,
        hint: 'Multiply the first equation by 2 and the second equation by 3 so +6y and −6y cancel.',
        coach: [null, 'Test (−2, 6) in 3x − 2y = 16: 3(−2) − 2(6) = −18, not 16.', 'Test (2, 1) in 4x + 3y = 10: 8 + 3 = 11, not 10.', 'Test (6, 1) in 3x − 2y = 16: 18 − 2 = 16, but 4(6) + 3(1) = 27, not 10.'],
        explain: '8x + 6y = 20 and 9x − 6y = 48 add to 17x = 68 → x = 4. Then 16 + 3y = 10 → y = −2: **(4, −2)**.' }
    ],
    recall: [
      { type: 'mc', skill: sysSub, stem: 'Solve: y = 3x − 2 and y = x + 6', choices: ['(4, 10)', '(2, 8)', '(6, 12)', '(−4, −14)'], answer: 0,
        hint: 'Set 3x − 2 = x + 6 and solve for x.',
        coach: [null, 'Test (2, 8) in y = 3x − 2: 3(2) − 2 = 4, not 8.', 'Test (6, 12) in y = 3x − 2: 3(6) − 2 = 16, not 12.', 'Test (−4, −14) in y = x + 6: −4 + 6 = 2, not −14.'],
        explain: '3x − 2 = x + 6 → 2x = 8 → x = 4, and y = 4 + 6 = 10: **(4, 10)**.' },
      { type: 'mc', skill: sysSub, stem: 'Solve: y = 2x and 5x − y = 18', choices: ['(3, 6)', '(6, 12)', '(9, 18)', '(6, 3)'], answer: 1,
        hint: 'Replace y with 2x in 5x − y = 18.',
        coach: ['Test (3, 6): 5(3) − 6 = 9, not 18.', null, 'Test (9, 18): 5(9) − 18 = 27, not 18.', 'In (6, 3), y is half of x instead of 2x.'],
        explain: '5x − 2x = 18 → 3x = 18 → x = 6, y = 2(6) = 12: **(6, 12)**.' },
      { type: 'mc', skill: sysElim, stem: 'Solve: 4x + y = 23 and 2x − y = 7', choices: ['(3, 11)', '(6, −1)', '(5, 3)', '(4, 7)'], answer: 2,
        hint: 'Add the two equations to eliminate y.',
        coach: ['Test (3, 11) in 2x − y = 7: 6 − 11 = −5, not 7.', 'Test (6, −1) in 2x − y = 7: 12 − (−1) = 13, not 7.', null, 'Test (4, 7) in 2x − y = 7: 8 − 7 = 1, not 7.'],
        explain: 'Add: 6x = 30 → x = 5. Then 2(5) − y = 7 → y = 3: **(5, 3)**.' },
      { type: 'mc', skill: sysElim, stem: 'How many solutions does the system y = −2x + 4 and y = −2x − 1 have?', choices: ['One', 'Infinitely many', 'Two', 'None'], answer: 3,
        hint: 'Both lines have slope −2. Do they have the same y-intercept?',
        coach: ['Lines with the same slope never cross at a single point.', 'Infinitely many requires the same y-intercept too. Here they are 4 and −1.', 'Two straight lines cannot meet at exactly two points.', null],
        explain: 'Same slope (−2) and different y-intercepts (4 and −1) mean parallel lines, so **None**.' },
      { type: 'fill', skill: sysWord, stem: 'The sum of two numbers is 36 and their difference is 8. What is the larger number?', answer: [22],
        hint: 'Write x + y = 36 and x − y = 8, then add them.',
        explain: 'Add: 2x = 44 → **x = 22** (the numbers are 22 and 14).' },
      { type: 'fill', skill: sysWord, stem: 'A café sold 30 drinks: coffees for $3 and smoothies for $5. Total sales were $118. How many **smoothies** were sold?', answer: [14],
        hint: 'Write c + s = 30 and 3c + 5s = 118, then substitute c = 30 − s.',
        explain: '3(30 − s) + 5s = 118 → 90 + 2s = 118 → 2s = 28 → **14 smoothies**.' },
      { type: 'mc', skill: sysGraph, stimulus: F.fig(F.graph({ xmin: -1, xmax: 7, ymin: -1, ymax: 7, size: 260, label: 'Coordinate graph showing two intersecting lines: one rising through (0, 1), (2, 2), and (6, 4), and one falling through (1, 6), (3, 4), and (6, 1)',
        curves: [
          { f: function (x) { return 0.5 * x + 1; }, color: '#2563eb', label: 'y = ½x + 1', lx: 1.5, ly: 2.3 },
          { f: function (x) { return -x + 7; }, color: '#ea580c', label: 'y = −x + 7', lx: 2.2, ly: 5.5 }] })),
        stem: 'What is the solution of the graphed system y = \\frac{1}{2}x + 1 and y = −x + 7?',
        choices: ['(3, 4)', '(4, 3)', '(0, 1)', '(2, 2)'], answer: 1,
        hint: 'Read the coordinates (x, y) where the two lines cross.',
        coach: ['Test (3, 4) in y = \\frac{1}{2}x + 1: \\frac{1}{2}(3) + 1 = 2.5, not 4. Check (x, y) order.', null, '(0, 1) is only on the blue line.', '(2, 2) is on the blue line, but −2 + 7 = 5, not 2.'],
        explain: 'The lines meet at x = 4, y = 3, giving **(4, 3)**.' },
      { type: 'mc', skill: sysGraph, stimulus: F.fig(F.graph({ xmin: -1, xmax: 7, ymin: -1, ymax: 7, size: 260, label: 'Coordinate graph showing two intersecting lines: one rising through (0, 1), (1, 3), and (3, 7), and one falling through (0, 6), (4, 4), and (6, 3)',
        curves: [
          { f: function (x) { return 2 * x + 1; }, color: '#2563eb', label: 'y = 2x + 1', lx: 0.7, ly: 4.5 },
          { f: function (x) { return -0.5 * x + 6; }, color: '#ea580c', label: 'y = −½x + 6', lx: 4.4, ly: 4.4 }] })),
        stem: 'Find the solution of the system y = 2x + 1 and y = −\\frac{1}{2}x + 6 from the graph.',
        choices: ['(5, 2)', '(1, 3)', '(2, 5)', '(4, 4)'], answer: 2,
        hint: 'Find the intersection point of the two lines: go right along x, then up along y.',
        coach: ['Test (5, 2): 2(5) + 1 = 11, not 2. Read x before y.', '(1, 3) is on y = 2x + 1, not on y = −\\frac{1}{2}x + 6.', null, '(4, 4) is on the orange line, not on y = 2x + 1.'],
        explain: 'The intersection is 2 units right and 5 units up: **(2, 5)**.' },
      { type: 'mc', skill: sysElim, stem: 'Solve by multiplying one equation first: 5x − 2y = 16 and 3x + 4y = 20',
        choices: ['(4, 2)', '(2, −3)', '(6, 7)', '(4, −2)'], answer: 0,
        hint: 'Multiply the first equation by 2 so −4y and +4y cancel when added.',
        coach: [null, 'Test (2, −3) in 3x + 4y = 20: 6 − 12 = −6, not 20.', 'Test (6, 7) in 5x − 2y = 16: 30 − 14 = 16, but 3(6) + 4(7) = 46, not 20.', 'Test (4, −2) in 3x + 4y = 20: 12 − 8 = 4, not 20.'],
        explain: '10x − 4y = 32 added to 3x + 4y = 20 gives 13x = 52 → x = 4, and 3(4) + 4y = 20 → y = 2: **(4, 2)**.' }
    ]
  });

  const fnId = 'Decide whether a relation is a function';
  const fnEval = 'Evaluate functions with f(x) notation';
  const fnDom = 'Find domain and range with formula or context restrictions';
  const fnComp = 'Compare linear, nonlinear, and sequence functions';
  const fnFeat = 'Interpret key features of nonlinear graphs';

  L({
    id: 'm-functions',
    guided: true,
    objectives: ['Decide whether a relation is a function and find domain and range', 'Use function notation f(x) and solve f(x) = k for x', 'Compare linear, nonlinear, and sequence patterns from tables, graphs and equations', 'Interpret key graph features: positive/negative and increasing/decreasing intervals, relative extrema, symmetry and period'],
    examples: {
      [fnId]: 'Is it a function?',
      [fnEval]: 'Function notation',
      [fnDom]: 'Domain and range',
      [fnComp]: 'Linear vs. nonlinear',
      [fnFeat]: 'Key features of graphs'
    },
    body: `
      **Quick check** · Evaluate 3x − 2 when x = 4.

      :::solution Check the value
      3(4) − 2 = 12 − 2 = **10**.
      :::

      Imagine a vending machine where pressing button B4 drops pretzels one time and a granola bar the next time. Would you call that machine reliable? Make a guess.

      :::solution Check your guess
      **No.** A reliable machine gives one predictable item for each button—even if two different buttons happen to hold pretzels. That exact “one output per input” rule is what makes a math relationship a **function**.
      :::

      A **function** is a rule that gives exactly **one output** for each **input**.

      If you watch the video, listen for how the vertical line test checks the one-output rule on a graph.

      {{video}}

      ## Is it a function?

      A **relation** is any pairing of inputs (x-values) and outputs (y-values), whether in a list of points, a table or a graph. Testing whether a relation is a function tells you if every input produces one predictable result.

      Why does the **vertical line test** work on a graph? Every point on the same vertical line shares the same x-value, so if a vertical line hits the graph twice, that single input x has two different outputs y:

      - Each x-value can have **only one** y-value.
      - In a table, if an x-value repeats with **different** y-values, it is **not** a function.
      - On a graph, use the **vertical line test**: if any vertical line touches the graph more than once, it is not a function.

      ${vlt}

      {{check:0}}

      ## Function notation

      **Function notation**, written f(x), is a compact label that names both the rule (f) and the input (x). It lets you talk about several rules at once—like f(x) and g(x)—and keeps the input visible in the answer.

      Why doesn’t f(x) mean multiply? The parentheses hold the input slot, not a factor: f(x) is read “f of x” and means “the output of function f when the input is x.” It does **not** mean f times x.

      :::example f(x) = 3x^2 − 1. Find f(2) and f(−1).
      - f(2) = 3(2)^2 − 1 = 12 − 1 = **11**
      - f(−1) = 3(−1)^2 − 1 = 3 − 1 = **2**
      :::

      {{check:2}}

      {{check:1}}

      ### Where did this go off track?

      {{check:3}}

      ### Solving f(x) = k for x

      Sometimes a problem gives you the **output** f(x) and asks you to work backward to find the **input x**. Set the function expression equal to the given output k and solve for x (or read across from y = k on a graph).

      :::example If f(x) = 3x + 2, find x when f(x) = 17.
      Set 3x + 2 = 17 → 3x = 15 → **x = 5**. Check: f(5) = 3(5) + 2 = 17 ✓
      :::

      {{check:5}}

      ## Domain and range

      **Domain** and **range** name the sets of values a function actually uses:
      - **Domain:** all allowed inputs (x-values).
      - **Range:** all possible outputs (y-values).

      On formulas and word problems, watch for two common domain limits:
      1. **Algebraic restrictions:** Never divide by 0 (for f(x) = \\frac{5}{x − 4}, exclude **x = 4**), and never take the square root of a negative real number (for g(x) = \\sqrt{x − 3}, require x − 3 ≥ 0, so **x ≥ 3**).
      2. **Real-world context restrictions:** If C(t) = 15t gives the cost of t theater tickets in a 100-seat hall, t can only be whole numbers from **0 to 100**, making the range multiples of 15 from **$0 to $1,500**.

      {{check:6}}

      {{check:7}}

      ## Linear vs. nonlinear

      Functions fall into **families** based on how their outputs change as x steps forward. Recognizing whether a function is linear or nonlinear lets you match equations to graphs and compare rates of change across tables and formulas.

      Why do the graphs look so different? Adding the same amount each step produces a straight line, squaring x bends both positive and negative inputs into a U-shape, and multiplying each step makes values climb faster and faster:

      - **Linear** functions (like f(x) = 2x + 1) change by the **same amount** each step. Their graphs are straight lines.
      - **Quadratic** functions (like f(x) = x^2) make a U-shaped **parabola**.
      - **Exponential** functions (like f(x) = 2^x) multiply by the same amount each step and grow faster and faster.

      ${families}

      {{check:4}}

      ## Key features of graphs

      The **key features** of a function’s graph describe how outputs behave as you read left to right:
      - **Increasing / decreasing intervals:** where the graph climbs upward (↗) or drops downward (↘) left to right.
      - **Positive / negative intervals:** where the curve sits **above** the x-axis (f(x) > 0) versus **below** the x-axis (f(x) < 0). Intercepts mark where it crosses between positive and negative.
      - **Relative maximum / minimum:** a peak (highest nearby point) or valley (lowest nearby point).
      - **Axis of symmetry:** the vertical line splitting a symmetric U-shaped curve into two mirror halves (on the graph below, **x = 1**).

      Notice in the graph below that f(x) = −(x − 1)^2 + 4 climbs to a **relative maximum** at (1, 4), is **positive** between its x-intercepts (−1 < x < 3), and is **negative** outside them (x < −1 and x > 3).

      ${features}

      {{check:8}}

      ### Periodic graphs

      A **periodic function** repeats the exact same wave or cycle over regular intervals (such as ocean tides or a Ferris wheel’s height). Its **period** is the horizontal length of one complete repeating cycle.

      ${periodicWave}

      {{check:9}}

      ## Patterns and sequences

      A **sequence** is an ordered list of numbers that behaves like a function whose inputs are step numbers (1, 2, 3, …):
      - **Arithmetic sequence (linear):** adds the **same constant difference** each step, such as 4, 7, 10, 13, … (+3 each step).
      - **Geometric sequence (exponential):** multiplies by the **same constant ratio** each step, such as 3, 6, 12, 24, … (×2 each step).

      {{check:10}}
    `,
    checks: [
      { type: 'mc', skill: fnId, stem: 'Which set of ordered pairs is **not** a function?', choices: ['(1, 2), (2, 4), (3, 6)', '(0, 5), (1, 5), (2, 5)', '(2, 1), (2, 3), (4, 5)', '(−1, 0), (0, 1), (1, 2)'], answer: 2,
        hint: 'Look for an x-value that repeats with two different y-values.',
        coach: ['Here every x-value (1, 2, 3) is different, so each has one output.', 'Different inputs can share the same output 5—just like two vending buttons holding pretzels.', null, 'Every x-value (−1, 0, 1) appears once, so this is a function.'],
        explain: 'The input 2 has two outputs (1 and 3), so **(2, 1), (2, 3), (4, 5)** is not a function.' },
      { type: 'fill', skill: fnEval, stem: 'If g(x) = 5 − 2x, find g(−3).', answer: [11],
        hint: 'Substitute −3 for x: 5 − 2(−3). Watch the double negative.',
        explain: '5 − 2(−3) = 5 + 6 = **11**.' },
      { type: 'fill', skill: fnEval, stem: 'For f(x) = 4x − 7, to find f(5) you replace x with the input: 4([[0]]) − 7 = 13.', answer: [5],
        hint: 'The number inside f(5) goes into the x slot.',
        explain: 'Replace x with **5**: 4(5) − 7 = 20 − 7 = 13.' },
      { type: 'mc', skill: fnEval, stem: 'For h(x) = 2x + 3, Priya says h(4) = 44 because she multiplies 4 by 2(4) + 3. What went wrong?',
        choices: ['h(4) is not multiplication; it means plug 4 in for x, giving 2(4) + 3 = 11.', 'Nothing — h(4) means 4 times the expression.', 'She should have plugged 4 in for h, not x.', 'She forgot to divide by 4 at the end.'],
        answer: 0,
        hint: 'What does the 4 inside h(4) represent?',
        coach: [null, 'Function notation never multiplies by the input. The 4 simply replaces x.', 'h is the name of the function, not a variable to replace with 4.', 'There is no extra multiplication or division—just substitute 4 for x.'],
        explain: 'h(4) means “the output when x = 4,” not “4 times h”: 2(4) + 3 = **11**.' },
      {
        type: 'mc', skill: fnComp, stimulus: `| x | 0 | 1 | 2 | 3 |
        |---|---|---|---|---|
        | y | 2 | 7 | 12 | 17 |`,
        stem: 'Function P is f(x) = 4x − 1. Function Q is shown in the table. Which function has the greater rate of change?',
        choices: ['Function P, because −1 is smaller than 2', 'Function P, because its slope is 4', 'They have the same rate of change', 'Function Q, because its output increases by 5 each step'],
        answer: 3,
        hint: 'Find how much y increases for each +1 step in x in the table, and compare it with 4.',
        coach: ['−1 and 2 are the y-intercepts (starting values), not the rates of change.', 'Function P has slope 4, but check how much Function Q rises each step: 7 − 2 = 5.', 'Compare 4 with the step size in the table: 7 − 2 = 5.', null],
        explain: 'Function P has rate of change 4. Function Q increases by 5 for every 1 step in x, so **Function Q** has the greater rate of change.'
      },
      { type: 'fill', skill: fnEval, stem: 'If f(x) = 4x − 5, find the input x that makes f(x) = 23.', answer: [7],
        hint: 'Set 4x − 5 = 23 and solve for x.',
        explain: '4x − 5 = 23 → 4x = 28 → **x = 7**.' },
      { type: 'mc', skill: fnDom, stem: 'What is the domain of f(x) = \\frac{10}{x + 6}?',
        choices: ['All real numbers', 'All real numbers except x = 10', 'All real numbers except x = −6', 'x > −6 only'], answer: 2,
        hint: 'Which x-value makes the denominator x + 6 equal to zero?',
        coach: ['Division by zero is not allowed, so any x making x + 6 = 0 must be excluded.', 'The numerator 10 never causes division by zero; check the denominator.', null, 'Negative denominators are allowed (such as x = −8 giving −5); only x + 6 = 0 is excluded.'],
        explain: 'Setting the denominator x + 6 = 0 gives x = −6, so the domain is **all real numbers except x = −6**.' },
      { type: 'mc', skill: fnDom, stem: 'A parking garage charges $8 per hour, modeled by C(h) = 8h, up to a daily maximum of 6 hours. What is the reasonable range of C(h) for 0 ≤ h ≤ 6?',
        choices: ['0 ≤ h ≤ 6', '0 ≤ C ≤ 48', 'C ≥ 8', '8 ≤ C ≤ 14'], answer: 1,
        hint: 'Range is the set of output values C(h) from h = 0 hours up to h = 6 hours.',
        coach: ['0 ≤ h ≤ 6 describes the domain (hours), not the range (total cost).', null, 'Remember parking stops at 6 hours ($48) and starts at $0 for 0 hours.', 'Check C(6) = 8(6) = $48, not 8 + 6.'],
        explain: 'At h = 0, C(0) = $0; at h = 6, C(6) = 8(6) = $48. So the range is **0 ≤ C ≤ 48**.' },
      { type: 'mc', skill: fnFeat, stimulus: features, contextInLesson: true,
        stem: 'Using the graph of f(x) = −(x − 1)^2 + 4 above, over which interval is f(x) **positive** (f(x) > 0), and what is its **axis of symmetry**?',
        choices: ['Positive for −1 < x < 3; axis of symmetry x = 1', 'Positive for x < 1; axis of symmetry y = 4', 'Positive for x > 0; axis of symmetry x = 0', 'Positive for −1 < x < 3; axis of symmetry x = 4'], answer: 0,
        hint: 'Look for where the curve sits above the x-axis (between its two x-intercepts), and find the vertical line through the vertex (1, 4).',
        coach: [null, 'x < 1 is where the graph is increasing, not where it is positive; and an axis of symmetry is a vertical line x = 1.', 'Positive means y > 0 (above the x-axis), which holds between x = −1 and x = 3.', 'The axis of symmetry passes through the x-coordinate of the peak (1, 4), which is x = 1.'],
        explain: 'The graph sits above the x-axis between its intercepts (−1, 0) and (3, 0) (**−1 < x < 3**), and its vertical mirror line through (1, 4) is **x = 1**.' },
      { type: 'mc', skill: fnFeat, stimulus: periodicWave, contextInLesson: true,
        stem: 'Using the buoy wave graph above, what is the **period** of this periodic function?',
        choices: ['2 seconds', '4 seconds', '5 seconds', '8 seconds'], answer: 1,
        hint: 'Measure the horizontal distance from one peak at x = 0 to the very next peak at x = 4.',
        coach: ['2 seconds is only half a cycle (from a peak down to a trough).', null, '5 is the peak height (y-value), not the horizontal period.', '8 seconds covers two full cycles rather than one.'],
        explain: 'One full cycle repeats from x = 0 to x = 4 (and again from 4 to 8), so the period is **4 seconds**.' },
      { type: 'mc', skill: fnComp, stem: 'A sequence begins 5, 15, 45, 135, … What kind of sequence is it, and what is the next term?',
        choices: ['Arithmetic; next term is 145', 'Arithmetic; next term is 225', 'Geometric; next term is 405', 'Geometric; next term is 270'], answer: 2,
        hint: 'Check whether each step adds a constant number or multiplies by a constant factor.',
        coach: ['The difference grows each step (+10, +30, +90), so it is not arithmetic.', 'Check the ratio between terms: 15 ÷ 5 = 3 and 45 ÷ 15 = 3.', null, 'Multiply 135 by 3 (not 2) to get the next term.'],
        explain: 'Each term multiplies by 3 (×3), making it **geometric**, and 135 × 3 = **405**.' }
    ],
    keyPoints: ['A function gives one output for each input (use the vertical line test on graphs).', 'f(x) means output for input x; to solve f(x) = k, set the rule equal to k and solve for x.', 'Domain = valid inputs (watch ÷ 0, negative square roots, and real-world limits); range = outputs.', 'Linear = constant change (arithmetic); exponential = constant multiplier (geometric); key features include intercepts, extrema, intervals, symmetry, and period.'],
    quiz: [
      { type: 'fill', skill: fnEval, followUp: true, stem: 'If f(x) = x^2 + 4x, find f(3).', answer: [21],
        hint: 'Replace every x with 3: 3^2 + 4(3).',
        explain: '9 + 12 = **21**.' },
      {
        type: 'mc', skill: fnComp, stimulus: `| x | 0 | 1 | 2 | 3 |
        |---|---|---|---|---|
        | y | 4 | 7 | 10 | 13 |`,
        stem: 'Which function matches the table?', choices: ['y = 4x + 3', 'y = 3x + 4', 'y = x + 4', 'y = 7x'], answer: 1,
        hint: 'Find the starting value when x = 0, and how much y increases each step.',
        coach: ['That swaps the slope (3) and y-intercept (4). Check x = 0.', null, 'Check x = 1: 1 + 4 = 5, not 7.', 'Check x = 0: 7(0) = 0, not 4.'],
        explain: 'Starts at 4 when x = 0 and goes up 3 each step: **y = 3x + 4**.'
      },
      { type: 'mc', skill: fnComp, stem: 'Which function is **not** linear?', choices: ['f(x) = 5x', 'f(x) = −x + 2', 'f(x) = x^2 + 1', 'f(x) = \\frac{1}{2}x − 7'], answer: 2,
        hint: 'Linear functions have x to the first power only—no exponents like x^2.',
        coach: ['5x is linear (y = 5x + 0). Look for an exponent on x.', '−x + 2 is linear with slope −1.', null, '\\frac{1}{2}x − 7 is linear with slope \\frac{1}{2}.'],
        explain: 'x² makes **f(x) = x^2 + 1** a quadratic (a parabola).' },
      { type: 'mc', skill: fnComp, followUp: true, stem: 'Function A is f(x) = 2x + 5. Function B goes through (0, 1) and (2, 9). Which has the greater rate of change?', choices: ['Function A', 'Function B', 'They are equal', 'Cannot tell'], answer: 1,
        hint: 'Function A’s slope is 2. Find Function B’s slope using (9 − 1) ÷ (2 − 0).',
        coach: ['Function A has slope 2, while Function B has slope (9 − 1) ÷ (2 − 0) = 4.', null, 'Compare 2 with (9 − 1) ÷ (2 − 0).', 'You have two points for Function B, which is enough to calculate its slope.'],
        explain: 'A: slope 2. B: (9 − 1)/(2 − 0) = 4. **Function B**.' },
      { type: 'fill', skill: fnEval, stem: 'A car rental costs C(d) = 45d + 20 dollars for d days. What is C(4)?', prefix: '$', answer: [200],
        hint: 'Substitute 4 for d: 45(4) + 20.',
        explain: '45(4) + 20 = **$200**.' },
      { type: 'mc', skill: fnEval, stem: 'f(x) = x^2 − 6x + 5. Which values of x make f(x) = 0?', choices: ['1 and 5', '−1 and −5', '2 and 3', '6 and 5'], answer: 0,
        hint: 'Plug in the choices or factor x^2 − 6x + 5 = (x − 1)(x − 5).',
        coach: [null, 'Test x = −1: (−1)^2 − 6(−1) + 5 = 1 + 6 + 5 = 12, not 0.', 'Test x = 2: 4 − 12 + 5 = −3, not 0.', 'Test x = 6: 36 − 36 + 5 = 5, not 0.'],
        explain: '(x − 1)(x − 5) = 0 → **x = 1 or 5**.' },
      {
        type: 'mc', skill: fnId, followUp: true, stimulus: `| x | −2 | 0 | 2 | 0 |
        |---|---|---|---|---|
        | y | 3 | 1 | 5 | 4 |`,
        stem: 'Does the table represent a function?',
        choices: ['Yes, because every y-value is different.', 'Yes, because there are four ordered pairs.', 'No, because the input 0 has two different outputs (1 and 4).', 'No, because x includes a negative number.'],
        answer: 2,
        hint: 'Check whether any x-value repeats with two different y-values.',
        coach: ['Different y-values do not guarantee a function—check whether any x-value repeats.', 'The number of pairs does not decide it; check if one input gives two outputs.', null, 'Negative inputs are completely fine in a function. Look for a repeated x-value.'],
        explain: 'The input 0 is paired with both 1 and 4, so it is **not a function**.'
      },
      { type: 'fill', skill: fnEval, stem: 'For g(x) = 2x + 9, what input x gives g(x) = 1?', answer: [-4],
        hint: 'Set 2x + 9 = 1 and solve for x.',
        explain: '2x + 9 = 1 → 2x = −8 → **x = −4**.' },
      { type: 'mc', skill: fnDom, followUp: true, stem: 'Which values of x belong to the domain of h(x) = \\sqrt{x − 5}?',
        choices: ['x ≥ 5', 'x ≥ −5', 'x ≠ 5', 'All real numbers'], answer: 0,
        hint: 'Inside a square root, the expression x − 5 must be greater than or equal to 0.',
        coach: [null, 'Test x = 0 (which fits x ≥ −5): \\sqrt{0 − 5} = \\sqrt{−5}, which is not real.', 'x = 5 gives \\sqrt{0} = 0 (allowed!), whereas x = 1 gives \\sqrt{−4} (not allowed).', 'Values below 5 make x − 5 negative, which has no real square root.'],
        explain: 'Require x − 5 ≥ 0, which gives **x ≥ 5**.' },
      { type: 'mc', skill: fnFeat, followUp: true, stimulus: F.fig(F.graph({ xmin: -5, xmax: 2, ymin: -5, ymax: 5, size: 260, label: 'Upward-opening parabola f(x) = (x + 2)² − 4 with vertex at (−2, −4) and x-intercepts at (−4, 0) and (0, 0)', curves: [{ f: function (x) { return (x + 2) * (x + 2) - 4; }, color: '#9333ea', width: 2.8 }], points: [{ x: -2, y: -4, color: '#1b2533' }, { x: -4, y: 0, color: '#2563eb' }, { x: 0, y: 0, color: '#2563eb' }] })),
        stem: 'The graph shows f(x) = (x + 2)^2 − 4. Which statement about its key features is true?',
        choices: ['It has a relative maximum at (−2, −4) and is positive everywhere.', 'It has a relative minimum at (−2, −4), is decreasing for x < −2, and has axis of symmetry x = −2.', 'It is increasing for x < −2 and has axis of symmetry x = 2.', 'It has a relative minimum at (0, 0) and is never negative.'], answer: 1,
        hint: 'Notice the lowest point (vertex) is at (−2, −4), the graph drops toward it from the left, and the curve dips below the x-axis between −4 and 0.',
        coach: ['The lowest point (−2, −4) is a minimum, not a maximum, and the curve goes below the x-axis between −4 and 0.', null, 'Reading left to right before x = −2, the graph goes down (decreasing), and the vertex is at x = −2.', '(0, 0) is an x-intercept; the lowest point is (−2, −4).'],
        explain: 'The parabola opens upward with a **relative minimum at (−2, −4)**, **decreases for x < −2**, and has **axis of symmetry x = −2**.' },
      { type: 'mc', skill: fnFeat, stimulus: F.fig(F.graph({ xmin: 0, xmax: 12, ymin: 0, ymax: 8, size: 280, height: 220, xtick: 2, ytick: 2, label: 'Periodic wave repeating with peaks of 7 at x = 0, x = 6, and x = 12, and troughs of 1 at x = 3 and x = 9', curves: [{ f: function (x) { return 3 * Math.cos(Math.PI * x / 3) + 4; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: 7, color: '#15803d' }, { x: 6, y: 7, color: '#15803d' }, { x: 12, y: 7, color: '#15803d' }] })),
        stem: 'What is the **period** of the periodic graph shown above?',
        choices: ['3', '6', '7', '12'], answer: 1,
        hint: 'Find the horizontal distance from one peak (at x = 0) to the next identical peak (at x = 6).',
        coach: ['3 is only half a cycle (from a peak at x = 0 to a trough at x = 3).', null, '7 is the maximum height on the y-axis, not the horizontal cycle length.', '12 covers two full repeating cycles rather than one.'],
        explain: 'Each complete cycle spans from x = 0 to x = 6 (and 6 to 12), so the period is **6**.' },
      { type: 'mc', skill: fnComp, stem: 'Which sequence is **arithmetic** (linear), and what is its rule?',
        choices: ['2, 6, 18, 54, … (multiply by 3)', '12, 19, 26, 33, … (add 7)', '1, 4, 9, 16, … (square the position)', '64, 32, 16, 8, … (divide by 2)'], answer: 1,
        hint: 'An arithmetic sequence adds (or subtracts) the same fixed number at every step.',
        coach: ['Multiplying by 3 makes a geometric sequence, not an arithmetic sequence.', null, 'The differences are +3, +5, +7—not constant, so it is quadratic rather than arithmetic.', 'Dividing by 2 (multiplying by ½) makes a geometric sequence.'],
        explain: '**12, 19, 26, 33, …** adds the same constant **+7** each step, so it is arithmetic.' }
    ],
    recall: [
      { type: 'mc', skill: fnId, stem: 'Which set of ordered pairs **is** a function?',
        choices: ['(3, 1), (3, 4), (5, 2)', '(1, 7), (2, 7), (3, 7)', '(−1, 2), (0, 3), (−1, 5)', '(4, 0), (4, 1), (4, 2)'],
        answer: 1,
        hint: 'Every x-value can appear with only one y-value; repeated y-values are fine.',
        coach: ['Input 3 has two outputs (1 and 4), so this is not a function.', null, 'Input −1 has two outputs (2 and 5), so this is not a function.', 'Input 4 has three different outputs, so this is not a function.'],
        explain: 'Each input (1, 2, 3) has only one output—sharing the same y-value 7 is allowed—so **(1, 7), (2, 7), (3, 7)** is a function.' },
      { type: 'mc', skill: fnId, stem: 'A vertical line drawn at x = 3 touches a graph at (3, 2) and (3, −4). What does this tell you?',
        choices: ['The graph is a function.', 'The graph is a straight line.', 'The graph is not a function.', 'The domain is only 3.'],
        answer: 2,
        hint: 'Recall the vertical line test: how many times can a vertical line touch a function’s graph?',
        coach: ['A function’s graph can be touched at most once by any vertical line.', 'Hitting twice at x = 3 tells you about the function test, not whether it is a line.', null, 'One vertical line checks x = 3 only; it does not restrict the rest of the domain.'],
        explain: 'One input (x = 3) has two outputs (2 and −4), so it fails the vertical line test and is **not a function**.' },
      { type: 'fill', skill: fnEval, stem: 'If h(x) = 3x − 8, find h(−2).', answer: [-14],
        hint: 'Substitute −2 for x: 3(−2) − 8.',
        explain: '3(−2) − 8 = −6 − 8 = **−14**.' },
      { type: 'fill', skill: fnEval, stem: 'A delivery fee is F(m) = 2.5m + 6 dollars for m miles. What is F(8)?', prefix: '$', answer: [26],
        hint: 'Substitute 8 for m: 2.5(8) + 6.',
        explain: '2.5(8) + 6 = 20 + 6 = **$26**.' },
      { type: 'mc', skill: fnComp, stem: 'Which equation represents a **linear** function?',
        choices: ['f(x) = 3x^2 − 2', 'f(x) = 4^x', 'f(x) = −5x + 9', 'f(x) = x^3'],
        answer: 2,
        hint: 'Look for the form f(x) = mx + b with x to the first power.',
        coach: ['x^2 makes this a quadratic (curved) function.', 'Having x in the exponent makes this an exponential function.', null, 'x^3 curves rather than forming a straight line.'],
        explain: '**f(x) = −5x + 9** has the form mx + b, so its graph is a straight line.' },
      { type: 'mc', skill: fnComp, stem: 'Function M is f(x) = 3x + 2. Function N passes through (0, 5) and (4, 13). Which has the greater rate of change?',
        choices: ['Function M', 'Function N', 'They are equal', 'Cannot tell'], answer: 0,
        hint: 'Compare M’s slope (3) with N’s slope (13 − 5) ÷ (4 − 0).',
        coach: [null, 'Compute N’s slope: (13 − 5) ÷ (4 − 0) = 8 ÷ 4 = 2, which is less than 3.', 'M’s slope is 3, while N’s slope is 2.', 'Two points are enough to find N’s slope.'],
        explain: 'Function M has slope 3; Function N has slope (13 − 5)/(4 − 0) = 2. **Function M** has the greater rate of change.' },
      { type: 'mc', skill: fnDom, stem: 'Which value of x must be excluded from the domain of f(x) = \\frac{x + 1}{x − 7}?',
        choices: ['x = −1', 'x = 0', 'x = 7', 'x = −7'], answer: 2,
        hint: 'Find the x-value that makes the denominator x − 7 equal to 0.',
        coach: ['x = −1 makes the numerator 0, which is allowed (0 ÷ (−8) = 0).', 'At x = 0, the denominator is −7, which is not zero.', null, 'Check −7 − 7 = −14 ≠ 0; set x − 7 = 0.'],
        explain: 'Setting x − 7 = 0 gives **x = 7**, which causes division by zero and must be excluded.' },
      { type: 'mc', skill: fnDom, stem: 'A baker makes b trays of 12 muffins, modeled by M(b) = 12b. The oven holds at most 8 trays in one batch (0 ≤ b ≤ 8). What is the range of M(b) for one batch?',
        choices: ['0 to 8 trays', '0 to 96 muffins (multiples of 12)', '12 to 20 muffins', 'All real numbers'], answer: 1,
        hint: 'Calculate the smallest output M(0) and largest output M(8) for whole trays.',
        coach: ['0 to 8 trays is the domain (inputs b), not the range (outputs M).', null, 'Multiply 12 by 8 rather than adding 12 + 8.', 'You cannot bake negative trays or more than 8 trays in one batch.'],
        explain: 'For 0 to 8 whole trays, M(b) runs from 12(0) = 0 to 12(8) = 96 in multiples of 12: **0 to 96 muffins**.' },
      { type: 'mc', skill: fnFeat, stimulus: F.fig(F.graph({ xmin: -4, xmax: 4, ymin: -5, ymax: 5, size: 250, label: 'Downward-opening parabola f(x) = −x² + 4 with vertex at (0, 4) and x-intercepts at (−2, 0) and (2, 0)', curves: [{ f: function (x) { return -x * x + 4; }, color: '#2563eb', width: 2.8 }], points: [{ x: 0, y: 4, color: '#15803d' }, { x: -2, y: 0, color: '#1b2533' }, { x: 2, y: 0, color: '#1b2533' }] })),
        stem: 'Over which interval is the graphed function f(x) = −x^2 + 4 **increasing**?',
        choices: ['x < 0', 'x > 0', '−2 < x < 2', 'x > 4'], answer: 0,
        hint: 'Read the graph from left to right and see where the curve goes upward before reaching its peak at (0, 4).',
        coach: [null, 'To the right of x = 0, the graph falls downward (decreasing).', 'Between −2 and 2 the graph is positive (above the x-axis), but after x = 0 it starts falling.', 'x > 4 is far to the right, where the graph is falling steeply.'],
        explain: 'Reading left to right, the curve rises until it reaches the peak at (0, 4), so it is increasing for **x < 0**.' },
      { type: 'mc', skill: fnFeat, stimulus: F.fig(F.graph({ xmin: 0, xmax: 6, ymin: -2, ymax: 5, size: 250, label: 'Upward-opening parabola f(x) = (x − 3)² − 1 with vertex at (3, −1) and x-intercepts at (2, 0) and (4, 0)', curves: [{ f: function (x) { return (x - 3) * (x - 3) - 1; }, color: '#9333ea', width: 2.8 }], points: [{ x: 3, y: -1, color: '#1b2533' }, { x: 2, y: 0, color: '#2563eb' }, { x: 4, y: 0, color: '#2563eb' }] })),
        stem: 'Using the graph of f(x) = (x − 3)^2 − 1, where is f(x) **negative** (f(x) < 0), and what is its **axis of symmetry**?',
        choices: ['Negative for x < 3; axis of symmetry x = 3', 'Negative for 2 < x < 4; axis of symmetry x = 3', 'Negative for 2 < x < 4; axis of symmetry x = −1', 'Negative for x < 2 or x > 4; axis of symmetry x = 3'], answer: 1,
        hint: 'Find where the curve dips below the x-axis, and find the vertical line passing through the vertex (3, −1).',
        coach: ['x < 3 is where the graph decreases, not where it lies below the x-axis.', null, 'The axis of symmetry is a vertical line x = 3 through the x-coordinate of the vertex (3, −1).', 'Outside 2 and 4, the graph rises above the x-axis (positive).'],
        explain: 'The curve dips below the x-axis between (2, 0) and (4, 0) (**2 < x < 4**), and mirrors across **x = 3**.' },
      { type: 'fill', skill: fnEval, stem: 'For f(x) = 3x − 7, what input x gives f(x) = 14?', answer: [7],
        hint: 'Set 3x − 7 = 14 and solve for x.',
        explain: '3x − 7 = 14 → 3x = 21 → **x = 7**.' },
      { type: 'fill', skill: fnComp, stem: 'An arithmetic sequence begins 20, 16, 12, 8, … What is the next term? [[0]]', answer: [4],
        hint: 'Find the constant amount subtracted each step, and apply it to 8.',
        explain: 'Each step subtracts 4 (−4), so 8 − 4 = **4**.' }
    ]
  });
})();
