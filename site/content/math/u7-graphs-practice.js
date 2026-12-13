/* Extra practice · Math Unit 7. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u7-graphs.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;
  const F = window.GED.fig;

  P('m-coordinate-plane', [
    {
      type: 'mc',
      skill: 'Plot points and name quadrants',
      stem: 'Where is the point (0, −7) located on the coordinate plane?',
      choices: ['In Quadrant III', 'In Quadrant IV', 'On the x-axis', 'On the y-axis'],
      answer: 3,
      hint: 'What does an x-coordinate of 0 tell you about left/right movement?',
      why: ['Quadrant III needs a negative x-value. Here x = 0, so there is no left/right movement.', 'Quadrant IV needs a positive x-value. With x = 0 the point does not leave the vertical axis.', 'Points on the x-axis have y = 0. This point has x = 0.', 'Correct: x = 0 means no left/right movement, so the point sits on the y-axis, 7 units below the origin.'],
      explain: 'Start at the origin. x = 0 means do not move left or right; y = −7 means move 7 down. The point is **on the y-axis**, not inside any quadrant.'
    },
    {
      type: 'mc',
      skill: 'Plot points and name quadrants',
      stem: 'A park map puts the visitor center at the origin. Each unit is one block, east is the positive x-direction and north is the positive y-direction. A picnic shelter is 4 blocks west and 6 blocks south of the visitor center. What are its coordinates?',
      choices: ['(4, −6)', '(−6, −4)', '(−4, −6)', '(−4, 6)'],
      answer: 2,
      hint: 'West is the negative x-direction and south is the negative y-direction. Which number comes first?',
      why: ['West is negative x, so the x-coordinate should be −4, not 4.', 'The east–west move (−4) comes first; this swaps the coordinates.', 'Correct: 4 west gives x = −4 and 6 south gives y = −6.', 'South is the negative y-direction, so y should be −6.'],
      explain: 'West means left (x = −4) and south means down (y = −6), so the shelter is at **(−4, −6)**, in Quadrant III.'
    },
    {
      type: 'dropdown',
      skill: 'Plot points and name quadrants',
      stem: 'The point (−1.5, 8) has an x-coordinate that is [[0]] and a y-coordinate that is [[1]], so it lies in Quadrant [[2]].',
      blanks: [
        { options: ['positive', 'negative', 'zero'], answer: 1 },
        { options: ['positive', 'negative', 'zero'], answer: 0 },
        { options: ['I', 'II', 'III', 'IV'], answer: 1 }
      ],
      hint: 'Check each sign separately, then match left/right and up/down to a corner of the grid.',
      explain: 'x = −1.5 is **negative** (left) and y = 8 is **positive** (up). Left and up is the top-left corner: **Quadrant II**.'
    },
    {
      type: 'multi',
      skill: 'Plot points and name quadrants',
      stem: 'Which points lie in **Quadrant IV**? Select all that apply.',
      choices: ['(3, −1)', '(−2, −5)', '(7, −0.5)', '(0, −4)', '(−3, 2)'],
      answer: [0, 2],
      hint: 'Quadrant IV is the bottom-right corner. What signs must x and y have there?',
      why: ['Correct: x is positive (right) and y is negative (down).', 'Both coordinates are negative, which is Quadrant III.', 'Correct: x = 7 is positive and y = −0.5 is negative, even though y is close to 0.', 'x = 0 puts this point on the y-axis, not inside a quadrant.', 'Negative x and positive y is Quadrant II.'],
      explain: 'Quadrant IV needs **x > 0 and y < 0**. Only **(3, −1)** and **(7, −0.5)** qualify. (0, −4) is on an axis, so it belongs to no quadrant.'
    },
    {
      type: 'mc',
      skill: 'Find horizontal or vertical distance',
      stem: 'Point Q is on the same vertical line as (−3, 4) and is 7 units **below** it. What are the coordinates of Q?',
      choices: ['(−10, 4)', '(−3, −3)', '(−3, 11)', '(4, −3)'],
      answer: 1,
      hint: 'On a vertical line, which coordinate stays the same? Which one changes when you move down?',
      why: ['This moved 7 units left, not down. A vertical move keeps x the same.', 'Correct: x stays −3 and y drops from 4 to 4 − 7 = −3.', 'This moved 7 units up instead of down.', 'Moving straight down keeps x = −3; this changed the x-coordinate.'],
      explain: 'A vertical line keeps x = −3. Moving 7 down subtracts from y: 4 − 7 = −3. So **Q = (−3, −3)**.'
    },
    {
      type: 'fill',
      skill: 'Find horizontal or vertical distance',
      stem: 'A rectangular garden is drawn on a grid where each unit is 1 meter. Its corners are at (−4, −3), (6, −3), (6, 2) and (−4, 2). How many meters of fencing are needed to go all the way around the garden?',
      suffix: 'meters',
      answer: [30],
      hint: 'Find the length (same y-values) and the width (same x-values) first. Then add all four sides.',
      explain: 'Length: (−4, −3) to (6, −3) is 6 − (−4) = 10 m. Width: (6, −3) to (6, 2) is 2 − (−3) = 5 m. Perimeter = 2(10) + 2(5) = **30 meters**.'
    },
    {
      type: 'mc',
      skill: 'Find horizontal or vertical distance',
      stem: 'What is the distance between (−7, −2) and (−7, −11)?',
      choices: ['9', '13', '−9', '14'],
      answer: 0,
      hint: 'Both points share x = −7. Subtract the smaller y-value from the larger one.',
      why: ['Correct: −2 − (−11) = −2 + 11 = 9.', 'Both y-values are below zero, so do not add 2 and 11. Count from −11 up to −2.', 'Distance is never negative. Subtract the smaller value from the larger one.', 'The x-values match, so they do not change the distance. Compare the y-values.'],
      explain: 'Same x-value, so subtract the y-values: −2 − (−11) = −2 + 11 = **9 units**. Check by counting: from −11 up to −2 is 9 steps.'
    },
    {
      type: 'fill',
      skill: 'Find horizontal or vertical distance',
      stem: 'On a county map, each grid unit stands for 5 miles. Town A is at (3, −4) and Town B is at (3, 8). How many miles apart are the towns?',
      suffix: 'miles',
      answer: [60],
      hint: 'First find the distance in grid units, then convert units to miles.',
      explain: 'Same x-value, so subtract the y-values: 8 − (−4) = 12 units. Each unit is 5 miles: 12 × 5 = **60 miles**.'
    }
  ]);

  P('m-slope', [
    {
      type: 'mc',
      skill: 'Find slope from two points or a table',
      stimulus: `| Minutes (x) | Water in tank, gallons (y) |
      |---|---|
      | 0 | 260 |
      | 4 | 220 |
      | 10 | 160 |`,
      stem: 'A tank drains at a steady rate, as shown in the table. What is the rate of change?',
      choices: ['10 gallons per minute', '−10 gallons per minute', '−40 gallons per minute', '−16 gallons per minute'],
      answer: 1,
      hint: 'Divide the change in gallons by the change in minutes between two rows. Is the water going up or down?',
      why: ['The size is right, but the water is decreasing, so the rate is negative.', 'Correct: (220 − 260) ÷ (4 − 0) = −40 ÷ 4 = −10.', '−40 is the change over 4 minutes. Divide by 4 for the rate per minute.', '160 ÷ 10 divides one row\'s values instead of the changes between rows.'],
      explain: 'Using the first two rows: \\frac{220 − 260}{4 − 0} = \\frac{−40}{4} = **−10 gallons per minute**. Check with the last row: from 4 to 10 minutes is 6 minutes, and 220 − 6(10) = 160 ✓.'
    },
    {
      type: 'fill',
      skill: 'Find slope from two points or a table',
      stem: 'Find the slope of the line through (−4, −1) and (2, 3). Give a fraction or a decimal.',
      answer: ['2/3'],
      tol: 0.005,
      hint: 'Subtract the y-values for the rise and the x-values for the run, in the same order.',
      explain: 'm = \\frac{3 − (−1)}{2 − (−4)} = \\frac{4}{6} = **\\frac{2}{3}** (about 0.67).'
    },
    {
      type: 'mc',
      skill: 'Find slope from two points or a table',
      stem: 'A roof rises 6 feet over a horizontal distance of 16 feet. What is the slope of the roof?',
      choices: ['\\frac{8}{3}', '10', '\\frac{3}{11}', '\\frac{3}{8}'],
      answer: 3,
      hint: 'Slope is rise over run. Which number is the rise?',
      why: ['This is run over rise. Put the vertical rise (6) on top.', 'Subtracting 16 − 6 does not find a rate. Divide rise by run.', 'This divides 6 by 6 + 16. The run is only 16.', 'Correct: \\frac{6}{16} simplifies to \\frac{3}{8}.'],
      explain: 'Slope = \\frac{\\text{rise}}{\\text{run}} = \\frac{6}{16} = **\\frac{3}{8}**: the roof rises 3 feet for every 8 feet across.'
    },
    {
      type: 'mc',
      skill: 'Identify positive, negative, zero and undefined slope',
      stem: 'Which equation describes a line with an **undefined** slope?',
      choices: ['y = −5', 'y = 5x', 'x = 2.5', 'y = x − 2.5'],
      answer: 2,
      hint: 'An undefined slope means a run of 0. Which kind of line never moves left or right?',
      why: ['y = −5 is a horizontal line, so its slope is 0, not undefined.', 'y = 5x rises 5 for every 1 to the right, so its slope is 5.', 'Correct: x = 2.5 is a vertical line, so the run is always 0.', 'y = x − 2.5 has slope 1.'],
      explain: 'Every point on **x = 2.5** has the same x-value, so the line is vertical. The run is 0, and dividing by 0 is undefined.'
    },
    {
      type: 'drag',
      skill: 'Identify positive, negative, zero and undefined slope',
      stem: 'Drag each line into the box that describes its slope.',
      items: ['Through (1, 4) and (3, 4)', 'Through (−2, 0) and (−2, 6)', 'Through (0, 0) and (5, 2)', 'Through (−1, 3) and (2, −3)', 'x = −4', 'y = −3x + 1'],
      targets: [{ label: 'Positive', answer: [2] }, { label: 'Negative', answer: [3, 5] }, { label: 'Zero', answer: [0] }, { label: 'Undefined', answer: [1, 4] }],
      hint: 'For each pair of points, check which coordinate stays the same, or whether y goes up or down as x increases.',
      explain: '(1, 4) and (3, 4) share y, so the line is flat: **zero**. (−2, 0) and (−2, 6) share x, so the line is vertical: **undefined**, like x = −4. From (0, 0) to (5, 2), y rises: **positive**. From (−1, 3) to (2, −3), y falls (slope −2): **negative**, like y = −3x + 1.'
    },
    {
      type: 'mc',
      skill: 'Use parallel and perpendicular slopes',
      stem: 'Line k passes through (1, −2) and (4, 7). Which equation describes a line **perpendicular** to line k?',
      choices: ['y = −\\frac{1}{3}x + 5', 'y = 3x − 1', 'y = −3x + 2', 'y = \\frac{1}{3}x − 4'],
      answer: 0,
      hint: 'Find the slope of line k first. Then flip it and change its sign.',
      why: ['Correct: line k has slope 3, and the negative reciprocal of 3 is −\\frac{1}{3}.', 'Slope 3 matches line k, so this line is parallel, not perpendicular.', 'You changed the sign but did not flip the fraction.', 'You flipped the fraction but did not change the sign.'],
      explain: 'Slope of k: \\frac{7 − (−2)}{4 − 1} = \\frac{9}{3} = 3. A perpendicular slope is the negative reciprocal, −\\frac{1}{3}, so **y = −\\frac{1}{3}x + 5** works. The y-intercept does not matter here.'
    },
    {
      type: 'dropdown',
      skill: 'Use parallel and perpendicular slopes',
      stem: 'Line A is y = −\\frac{5}{3}x + 1. Line B is 3x − 5y = 10. Line B has slope [[0]], so lines A and B are [[1]].',
      blanks: [
        { options: ['3', '3/5', '−3/5', '−5/3'], answer: 1 },
        { options: ['parallel', 'perpendicular', 'neither parallel nor perpendicular'], answer: 1 }
      ],
      hint: 'Solve 3x − 5y = 10 for y before reading the slope. Then compare it with −5/3.',
      explain: '3x − 5y = 10 → −5y = −3x + 10 → y = \\frac{3}{5}x − 2, so Line B has slope **\\frac{3}{5}**. The slopes −\\frac{5}{3} and \\frac{3}{5} are negative reciprocals (their product is −1), so the lines are **perpendicular**.'
    },
    {
      type: 'mc',
      skill: 'Find slope from two points or a table',
      stimulus: F.fig(F.graph({ xmin: -4, xmax: 4, ymin: -4, ymax: 4, size: 250, label: 'Coordinate graph with a line passing through the marked grid points (−2, −3) and (2, 3)', curves: [{ f: function (x) { return 1.5 * x; }, color: '#2563eb', width: 2.8 }], points: [{ x: -2, y: -3, color: '#1b2533' }, { x: 2, y: 3, color: '#1b2533' }] })),
      stem: 'The graphed line passes through the marked points (−2, −3) and (2, 3). What is its slope?',
      choices: ['\\frac{2}{3}', '\\frac{3}{2}', '−\\frac{3}{2}', '6'],
      answer: 1,
      hint: 'Count the rise and the run from the left point to the right point.',
      why: ['This is run over rise. The rise (6) goes on top.', 'Correct: the line rises 6 while running 4, and \\frac{6}{4} = \\frac{3}{2}.', 'The line goes up from left to right, so the slope is positive.', '6 is only the rise. Divide it by the run of 4.'],
      explain: 'From (−2, −3) to (2, 3): rise = 3 − (−3) = 6 and run = 2 − (−2) = 4. m = \\frac{6}{4} = **\\frac{3}{2}**.'
    }
  ]);

  P('m-line-equations', [
    {
      type: 'mc',
      skill: 'Use and graph y = mx + b',
      stem: 'A taxi fare is modeled by y = 2.75x + 3.50, where x is the number of miles and y is the fare in dollars. What does 2.75 represent?',
      choices: ['The charge for each mile', 'The flat pickup fee', 'The fare for a 1-mile ride', 'The number of miles driven'],
      answer: 0,
      hint: 'Which number gets multiplied by the miles?',
      why: ['Correct: 2.75 is the slope, the amount added for each mile.', 'The pickup fee is the amount charged at 0 miles: 3.50.', 'A 1-mile ride costs 2.75 + 3.50 = $6.25.', 'The miles are the variable x, not 2.75.'],
      explain: '2.75 is the **slope**: the fare goes up $2.75 for each mile. The y-intercept, 3.50, is the pickup fee charged at 0 miles.'
    },
    {
      type: 'plot',
      skill: 'Use and graph y = mx + b',
      stem: 'For the line y = \\frac{2}{3}x − 1, plot the **y-intercept** and the point where **x = 3**. (Plot 2 points.)',
      grid: { min: -6, max: 6 },
      answer: [{ x: 0, y: -1 }, { x: 3, y: 1 }],
      hint: 'Start at (0, b). A slope of \\frac{2}{3} means up 2 for every 3 to the right.',
      explain: 'b = −1 gives **(0, −1)**. From there, go right 3 and up 2 to reach **(3, 1)**. Check: \\frac{2}{3}(3) − 1 = 1 ✓.'
    },
    {
      type: 'mc',
      skill: 'Write the equation of a line',
      stem: 'Which equation describes the line through (−1, 9) and (3, −3)?',
      choices: ['y = 3x + 6', 'y = −3x + 9', 'y = −3x + 12', 'y = −3x + 6'],
      answer: 3,
      hint: 'Find the slope first. Then substitute one point into y = mx + b to solve for b.',
      why: ['The line falls from left to right, so the slope must be negative.', '9 is the y-value at x = −1, not at x = 0, so it is not b.', 'This comes from substituting x = 1 instead of x = −1 when solving for b.', 'Correct: slope −3, and 9 = −3(−1) + b gives b = 6.'],
      explain: 'm = \\frac{−3 − 9}{3 − (−1)} = \\frac{−12}{4} = −3. Then 9 = −3(−1) + b → 9 = 3 + b → b = 6. **y = −3x + 6**. Check (3, −3): −9 + 6 = −3 ✓.'
    },
    {
      type: 'fill',
      skill: 'Write the equation of a line',
      stem: 'A streaming service charges a one-time setup fee plus the same amount each month. The total cost is $47 after 3 months and $87 after 7 months. Write the total cost C after x months: C = [[0]]x + [[1]]',
      blanks: [{ answer: [10] }, { answer: [17] }],
      hint: 'The monthly rate is the slope: change in cost ÷ change in months. Then use one data point to find the fee.',
      explain: 'Slope: \\frac{87 − 47}{7 − 3} = \\frac{40}{4} = 10 dollars per month. Then 47 = 10(3) + b → b = 17. **C = 10x + 17**. Check: 10(7) + 17 = 87 ✓.'
    },
    {
      type: 'mc',
      skill: 'Write the equation of a line',
      stem: 'Which equation describes the line **perpendicular** to x − 4y = 8 that passes through (−1, 5)?',
      choices: ['y = −4x + 5', 'y = −4x + 1', 'y = 4x + 9', 'y = \\frac{1}{4}x + \\frac{21}{4}'],
      answer: 1,
      hint: 'Solve x − 4y = 8 for y to find its slope. Take the negative reciprocal, then use (−1, 5) to find b.',
      why: ['5 is the y-value at x = −1, not the y-intercept. Solve for b.', 'Correct: slope −4, and 5 = −4(−1) + b gives b = 1.', 'The given line has a positive slope, so the perpendicular slope must be negative.', 'Slope \\frac{1}{4} matches the given line, so this line is parallel.'],
      explain: 'x − 4y = 8 → −4y = −x + 8 → y = \\frac{1}{4}x − 2, so the slope is \\frac{1}{4}. Perpendicular slope: −4. Then 5 = −4(−1) + b → b = 1. **y = −4x + 1**.'
    },
    {
      type: 'dropdown',
      skill: 'Write the equation of a line',
      stem: 'The line through (6, −2) and (6, 9) has the equation [[0]]. The line through (6, −2) and (−4, −2) has the equation [[1]].',
      blanks: [
        { options: ['x = 6', 'y = 6', 'x = −2', 'y = −2'], answer: 0 },
        { options: ['x = 6', 'y = 6', 'x = −2', 'y = −2'], answer: 3 }
      ],
      hint: 'In each pair, find the coordinate that stays the same.',
      explain: 'The first pair shares x = 6, so the line is vertical: **x = 6**. The second pair shares y = −2, so the line is horizontal: **y = −2**.'
    },
    {
      type: 'mc',
      skill: 'Find x- and y-intercepts',
      stem: 'A transit card holds B = 48 − 3r dollars after r rides. Which statement correctly gives the r-intercept and its meaning?',
      choices: ['(0, 48): the card starts with $48', '(16, 0): the card is empty after 16 rides', '(−16, 0): the card was empty 16 rides ago', '(3, 0): each ride costs $3'],
      answer: 1,
      hint: 'The r-intercept is where the balance B equals 0.',
      why: ['(0, 48) is the B-intercept (set r = 0), not the r-intercept.', 'Correct: 0 = 48 − 3r gives r = 16.', 'Solve 0 = 48 − 3r carefully: 3r = 48, so r = +16.', '3 is the cost per ride (the slope), not an intercept.'],
      explain: 'Set B = 0: 0 = 48 − 3r → 3r = 48 → r = 16. The r-intercept is **(16, 0)**: after 16 rides the balance reaches $0.'
    },
    {
      type: 'fill',
      skill: 'Find x- and y-intercepts',
      stem: 'What is the y-intercept of 5x − 2y = 20? Give the y-value.',
      answer: [-10],
      hint: 'Set x = 0 and solve for y. Watch the sign.',
      explain: 'Set x = 0: −2y = 20 → y = **−10**, so the line crosses the y-axis at (0, −10). (Its x-intercept is (4, 0).)'
    }
  ]);

  P('m-systems', [
    {
      type: 'mc',
      skill: 'Solve a system by graphing',
      stimulus: F.fig(F.graph({ xmin: -6, xmax: 4, ymin: -3, ymax: 7, size: 260, label: 'Coordinate graph of two lines: a blue line rising through (−6, 1), (−2, 3) and (0, 4), and an orange line falling through (−2, 3), (0, 1) and (1, 0)',
        curves: [
          { f: function (x) { return 0.5 * x + 4; }, color: '#2563eb', label: 'y = ½x + 4', lx: 0.4, ly: 5.6 },
          { f: function (x) { return -x + 1; }, color: '#ea580c', label: 'y = −x + 1', lx: 1.4, ly: -1.6 }] })),
      stem: 'The graph shows the system y = \\frac{1}{2}x + 4 and y = −x + 1. What is the solution of the system?',
      choices: ['(3, −2)', '(0, 4)', '(−2, 3)', '(−6, 1)'],
      answer: 2,
      hint: 'Find where the two lines cross. Read the x-coordinate first.',
      why: ['This reverses x and y. The crossing is 2 units left of the y-axis and 3 units up.', '(0, 4) is the y-intercept of the blue line only. −0 + 1 = 1, not 4.', 'Correct: the lines cross at (−2, 3), which works in both equations.', '(−6, 1) is on the blue line, but −(−6) + 1 = 7, not 1.'],
      explain: 'The lines cross at **(−2, 3)**. Check: \\frac{1}{2}(−2) + 4 = 3 ✓ and −(−2) + 1 = 3 ✓.'
    },
    {
      type: 'mc',
      skill: 'Solve a system by graphing',
      stimulus: `| x | 0 | 1 | 2 | 3 | 4 |
      |---|---|---|---|---|---|
      | Line A: y | −3 | −1 | 1 | 3 | 5 |
      | Line B: y | 6 | 5 | 4 | 3 | 2 |`,
      stem: 'The table gives points from two lines that will be graphed on the same grid. At which point will the lines cross?',
      choices: ['(3, 3)', '(0, 6)', '(2, 1)', '(4, 5)'],
      answer: 0,
      hint: 'The crossing point is on both lines, so look for an x-value where both lines have the same y-value.',
      why: ['Correct: at x = 3, both lines have y = 3.', '(0, 6) is on Line B only. Line A has y = −3 there.', '(2, 1) is on Line A only. Line B has y = 4 there.', '(4, 5) is on Line A only. Line B has y = 2 there.'],
      explain: 'At x = 3, Line A and Line B both give y = 3, so the graphs cross at **(3, 3)**. That ordered pair is the solution of the system.'
    },
    {
      type: 'fill',
      skill: 'Solve a system by substitution',
      stem: 'Solve the system x = 2y − 1 and 3x + 4y = 37. What is the value of x?',
      answer: [7],
      hint: 'Replace x in the second equation with (2y − 1). Solve for y first, then find x.',
      explain: '3(2y − 1) + 4y = 37 → 6y − 3 + 4y = 37 → 10y = 40 → y = 4. Then x = 2(4) − 1 = **7**. Check: 3(7) + 4(4) = 37 ✓.'
    },
    {
      type: 'mc',
      skill: 'Solve a system by substitution',
      stem: 'Solve: y = −2x + 9 and 4x − 3y = 13',
      choices: ['(1, 4)', '(5, −1)', '(2, 5)', '(4, 1)'],
      answer: 3,
      hint: 'Substitute −2x + 9 for y in the second equation. Distribute the −3 to both terms.',
      why: ['This swaps x and y. Test it: y = −2(1) + 9 = 7, not 4.', 'This works in the first equation, but 4(5) − 3(−1) = 23, not 13.', 'This works in the first equation, but 4(2) − 3(5) = −7, not 13.', 'Correct: it works in both equations.'],
      explain: '4x − 3(−2x + 9) = 13 → 4x + 6x − 27 = 13 → 10x = 40 → x = 4. Then y = −2(4) + 9 = 1. **(4, 1)**. Check: 16 − 3 = 13 ✓.'
    },
    {
      type: 'mc',
      skill: 'Solve a system by elimination',
      stem: 'Solve: 5x + 3y = 9 and 2x − 3y = 12',
      choices: ['(−2, 3)', '(3, −2)', '(3, 2)', '(6, 0)'],
      answer: 1,
      hint: 'The y-terms are +3y and −3y. What happens when you add the equations?',
      why: ['This swaps x and y. Test it: 5(−2) + 3(3) = −1, not 9.', 'Correct: adding gives 7x = 21, so x = 3 and y = −2.', 'Check the sign of y: 5(3) + 3(2) = 21, not 9.', 'Test it: 5(6) + 3(0) = 30, not 9.'],
      explain: 'Add: 7x = 21 → x = 3. Then 5(3) + 3y = 9 → 3y = −6 → y = −2. **(3, −2)**. Check: 2(3) − 3(−2) = 12 ✓.'
    },
    {
      type: 'dropdown',
      skill: 'Solve a system by elimination',
      stem: 'To eliminate x from 2x + 5y = 1 and 3x − 2y = 11, multiply the first equation by 3 and the second equation by [[0]]. Adding the results gives [[1]], so the solution is [[2]].',
      blanks: [
        { options: ['2', '−2', '3', '−3'], answer: 1 },
        { options: ['11y = 25', '19y = −19', '19y = 25'], answer: 1 },
        { options: ['(3, −1)', '(−1, 3)', '(2, −3)'], answer: 0 }
      ],
      hint: 'The first equation becomes 6x + 15y = 3. What makes the second equation start with −6x?',
      explain: 'Multiply by 3: 6x + 15y = 3. Multiply by **−2**: −6x + 4y = −22. Add: **19y = −19** → y = −1. Then 2x + 5(−1) = 1 → x = 3. Solution **(3, −1)**. Check: 3(3) − 2(−1) = 11 ✓.'
    },
    {
      type: 'fill',
      skill: 'Set up and solve system word problems',
      stem: 'A bakery sold 85 items in one day: muffins for $2.50 each and pies for $12 each. Sales totaled $431. How many **pies** were sold?',
      suffix: 'pies',
      answer: [23],
      hint: 'Write one equation for the number of items and one for the money. Then substitute m = 85 − p.',
      explain: 'm + p = 85 and 2.5m + 12p = 431. Substitute m = 85 − p: 2.5(85 − p) + 12p = 431 → 212.5 + 9.5p = 431 → 9.5p = 218.5 → p = **23 pies** (and 62 muffins). Check: 62(2.50) + 23(12) = 155 + 276 = 431 ✓.'
    },
    {
      type: 'mc',
      skill: 'Set up and solve system word problems',
      stem: 'Gym A charges a $40 sign-up fee plus $22 per month. Gym B charges a $10 sign-up fee plus $28 per month. After how many months will the total costs be equal, and what will each gym cost then?',
      choices: ['3 months; $106', '6 months; $172', '5 months; $150', '30 months; $700'],
      answer: 2,
      hint: 'Write C = 22m + 40 and C = 28m + 10. Set the two expressions equal.',
      why: ['At 3 months Gym A costs $106, but Gym B costs $94. They are not equal yet.', 'At 6 months Gym A costs $172, but Gym B costs $178. They have already passed each other.', 'Correct: 22m + 40 = 28m + 10 gives m = 5, and both cost $150.', '30 is the difference in fees. Divide it by the $6 monthly difference.'],
      explain: '22m + 40 = 28m + 10 → 30 = 6m → m = 5. Gym A: 22(5) + 40 = $150. Gym B: 28(5) + 10 = $150. **5 months; $150**.'
    }
  ]);

  P('m-functions', [
    {
      type: 'multi',
      skill: 'Decide whether a relation is a function',
      stem: 'Which of these relations are functions? Select all that apply.',
      choices: ['(−3, 1), (0, 1), (4, 1)', 'y = 2x^2 − 5', '(5, 2), (6, 3), (5, 8)', 'x = y^2, which includes (4, 2) and (4, −2)', 'A circle centered at the origin with radius 3'],
      answer: [0, 1],
      hint: 'Look for any single input x that has more than one output y.',
      why: ['Function: every x-value is different. Sharing the output 1 is allowed.', 'Function: each x gives exactly one value of 2x^2 − 5.', 'Not a function: the input 5 has two outputs, 2 and 8.', 'Not a function: the input 4 has two outputs, 2 and −2.', 'Not a function: a vertical line through x = 0 hits the circle at (0, 3) and (0, −3).'],
      explain: 'A function allows only **one output per input**. The first relation and **y = 2x^2 − 5** pass. The other three each have an input with two outputs.'
    },
    {
      type: 'fill',
      skill: 'Evaluate functions with f(x) notation',
      stem: 'If f(x) = −x^2 + 3x, find f(−2).',
      answer: [-10],
      hint: 'Square −2 first, then apply the negative sign in front: −(−2)^2 = −4.',
      explain: 'f(−2) = −(−2)^2 + 3(−2) = −4 − 6 = **−10**. Squaring −2 gives +4, and the negative sign in front of x^2 makes it −4.'
    },
    {
      type: 'mc',
      skill: 'Evaluate functions with f(x) notation',
      stem: 'A phone plan costs C(g) = 12g + 25 dollars in a month when g gigabytes of data are used. One month the bill was $121. How much data was used?',
      choices: ['About 10.1 GB', 'About 12.2 GB', '8 GB', '1,477 GB'],
      answer: 2,
      hint: 'The bill is the output. Set 12g + 25 = 121 and solve for g.',
      why: ['This divides 121 by 12 and ignores the $25 fixed charge.', 'This adds 25 instead of subtracting it: (121 + 25) ÷ 12.', 'Correct: 12g = 96, so g = 8.', 'This finds C(121), treating the bill as the input.'],
      explain: 'Set C(g) = 121: 12g + 25 = 121 → 12g = 96 → g = **8 GB**. Check: 12(8) + 25 = 121 ✓.'
    },
    {
      type: 'mc',
      skill: 'Find domain and range with formula or context restrictions',
      stem: 'What is the domain of g(x) = \\sqrt{2x + 8}?',
      choices: ['x ≥ −4', 'x ≥ 4', 'x > −4', 'x ≥ −8'],
      answer: 0,
      hint: 'The expression under the square root must be greater than or equal to 0.',
      why: ['Correct: 2x + 8 ≥ 0 gives x ≥ −4.', 'Watch the sign: 2x ≥ −8 gives x ≥ −4. For example, x = 0 gives \\sqrt{8}, which is allowed.', 'x = −4 gives \\sqrt{0} = 0, which is allowed, so use ≥.', 'Divide −8 by 2 to finish solving for x.'],
      explain: 'Require 2x + 8 ≥ 0 → 2x ≥ −8 → **x ≥ −4**.'
    },
    {
      type: 'dropdown',
      skill: 'Find domain and range with formula or context restrictions',
      stem: 'A school van holds up to 12 riders. Each rider pays $3, so the van collects R(n) = 3n dollars for n riders. The reasonable domain is [[0]], and the reasonable range is [[1]].',
      blanks: [
        { options: ['whole numbers from 0 to 12', 'all real numbers from 0 to 12', 'whole numbers from 0 to 36', 'whole numbers from 3 to 15'], answer: 0 },
        { options: ['whole numbers from 0 to 12', 'all numbers from 0 to 36', 'multiples of 3 from 0 to 36', 'multiples of 3 from 3 to 15'], answer: 2 }
      ],
      hint: 'The domain counts riders. Can you have 2.5 riders? The range is the money: find R(0) and R(12).',
      explain: 'Riders come in whole numbers from 0 to 12, so the domain is **whole numbers from 0 to 12**. The outputs are R(0) = 0 through R(12) = 36 in steps of 3: **multiples of 3 from 0 to 36**.'
    },
    {
      type: 'mc',
      skill: 'Compare linear, nonlinear, and sequence functions',
      stem: 'Which table represents a **linear** function?',
      choices: ['x: 0, 1, 2, 3 → y: 3, 6, 12, 24', 'x: 0, 2, 4, 6 → y: 10, 7, 4, 1', 'x: 0, 1, 2, 3 → y: 1, 2, 5, 10', 'x: 1, 2, 3, 4 → y: 1, 4, 9, 16'],
      answer: 1,
      hint: 'A linear function changes y by the same amount every time x changes by the same amount.',
      why: ['y doubles each step (×2), so this is exponential.', 'Correct: each time x goes up 2, y goes down 3. The change is constant.', 'The changes are +1, +3, +5, which are not constant.', 'These are perfect squares. The changes +3, +5, +7 are not constant.'],
      explain: 'In **x: 0, 2, 4, 6 → y: 10, 7, 4, 1**, every step of +2 in x changes y by −3, a constant rate of −\\frac{3}{2}. The other tables do not change by a constant amount.'
    },
    {
      type: 'fill',
      skill: 'Compare linear, nonlinear, and sequence functions',
      stem: 'An arithmetic sequence begins 7, 11, 15, 19, … What is the 10th term?',
      answer: [43],
      hint: 'Find the common difference. The 10th term is the 1st term plus 9 of those differences.',
      explain: 'The common difference is +4. The 10th term = 7 + 9(4) = 7 + 36 = **43**.'
    },
    {
      type: 'mc',
      skill: 'Interpret key features of nonlinear graphs',
      stimulus: F.fig(F.graph({ xmin: -5, xmax: 3, ymin: -3, ymax: 10, size: 260, label: 'Downward-opening parabola f(x) = −(x + 1)² + 9 with its peak at (−1, 9), y-intercept (0, 8), and x-intercepts at (−4, 0) and (2, 0)', curves: [{ f: function (x) { return -(x + 1) * (x + 1) + 9; }, color: '#2563eb', width: 2.8 }], points: [{ x: -1, y: 9, color: '#15803d' }, { x: 0, y: 8, color: '#7c3aed' }, { x: -4, y: 0, color: '#1b2533' }, { x: 2, y: 0, color: '#1b2533' }] })),
      stem: 'The graph shows f(x) = −(x + 1)^2 + 9. Which statement about the graph is true?',
      choices: ['It has a relative minimum at (−1, 9).', 'It is positive for x < −4 and for x > 2.', 'Its axis of symmetry is x = 9.', 'It has a relative maximum at (−1, 9) and is decreasing for x > −1.'],
      answer: 3,
      hint: 'Find the highest point. Then read left to right after that point: does the graph rise or fall?',
      why: ['(−1, 9) is the highest point, so it is a maximum, not a minimum.', 'Outside the x-intercepts the graph is below the x-axis, so it is negative there.', 'The axis of symmetry passes through the x-coordinate of the peak: x = −1.', 'Correct: the peak is at (−1, 9), and the graph falls to the right of x = −1.'],
      explain: 'The parabola opens downward, so its vertex **(−1, 9)** is a relative maximum. To the right of x = −1 the graph falls, so it is **decreasing for x > −1**. It is positive only between −4 and 2, and its axis of symmetry is x = −1.'
    }
  ]);
})();
