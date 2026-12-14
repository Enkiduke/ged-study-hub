/* Math Practice Test 1: 46 questions, 115 minutes. Part 1 (5 questions) has no calculator. */
(function () {
  const GED = window.GED;
  const Q = 'Quantitative problem solving', A = 'Algebraic problem solving';

  const quadrantSVG = `<svg viewBox="0 0 300 300" role="img" aria-label="Coordinate plane divided into four quadrants">
    <rect data-hs="II" x="10" y="10" width="140" height="140" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect data-hs="I" x="150" y="10" width="140" height="140" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect data-hs="III" x="10" y="150" width="140" height="140" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect data-hs="IV" x="150" y="150" width="140" height="140" fill="#f8fafc" stroke="#cbd5e1"/>
    <g pointer-events="none"><line x1="10" y1="150" x2="290" y2="150" stroke="#1b2533" stroke-width="2"/><line x1="150" y1="10" x2="150" y2="290" stroke="#1b2533" stroke-width="2"/>
    <text x="282" y="166" font-size="13" font-style="italic">x</text><text x="156" y="22" font-size="13" font-style="italic">y</text>
    <text x="154" y="166" font-size="11">0</text></g></svg>`;

  GED.test({
    id: 'math-1', subject: 'math', title: 'Math Practice Test 1', minutes: 115,
    tools: { calculator: true, formulas: true, symbols: true },
    intro: `This test matches the real GED Mathematical Reasoning test: **46 questions in 115 minutes**.

- **Part 1** has 5 questions. You **cannot** use the calculator. Once you move to Part 2, you can't return to Part 1.
- **Part 2** has 41 questions. The on-screen calculator is available.
- The formula sheet and symbol tool are available throughout.`,
    parts: [
      {
        title: 'Part 1', note: 'No calculator. You cannot return to this part after you leave it.', calculator: false, lockOnLeave: true,
        items: [
          { type: 'fill', area: Q, lesson: 'm-order-ops', stem: 'Simplify: (−3)^2 − 4 × 2', answer: [1], explain: '(−3)² = 9. 4 × 2 = 8. 9 − 8 = **1**.' },
          { type: 'mc', area: Q, lesson: 'm-fdp', stem: 'Which fraction is equal to 0.6?', choices: ['\\frac{6}{100}', '\\frac{1}{6}', '\\frac{3}{5}', '\\frac{2}{3}'], answer: 2, explain: '0.6 = \\frac{6}{10} = **\\frac{3}{5}**.' },
          { type: 'mc', area: A, lesson: 'm-expressions', stem: 'What is the value of 2x − y^2 when x = 5 and y = −3?', choices: ['1', '19', '16', '−8'], answer: 0, explain: '2(5) − (−3)² = 10 − 9 = **1**. (19 comes from treating −3² as −9.)' },
          { type: 'fill', area: Q, lesson: 'm-roots', stem: 'What is the value of \\sqrt{64} + \\sqrt[3]{27}?', answer: [11], explain: '8 + 3 = **11**.' },
          { type: 'mc', area: Q, lesson: 'm-fractions-basics', stem: 'Which number is the greatest?', choices: ['\\frac{5}{8}', '0.6', '\\frac{2}{3}', '0.65'], answer: 2, explain: '5/8 = 0.625, 0.6, **2/3 ≈ 0.667**, 0.65.' }
        ]
      },
      {
        title: 'Part 2', note: 'The calculator is available for the rest of the test.',
        items: [
          { type: 'fill', area: Q, lesson: 'm-proportions', stem: 'A store sells 3 notebooks for $4.50. At this rate, how much do 10 notebooks cost?', prefix: '$', answer: [15], explain: 'Unit price: 4.50 ÷ 3 = $1.50. 10 × 1.50 = **$15.00**.' },
          { type: 'mc', area: Q, lesson: 'm-percent-change', stem: 'A jacket that originally cost $80 is on sale for $62. What is the percent discount?', choices: ['18%', '22.5%', '29%', '77.5%'], answer: 1, explain: 'Discount: 80 − 62 = 18. 18 ÷ 80 = 0.225 = **22.5%**.' },
          { type: 'fill', area: Q, lesson: 'm-central-tendency', stem: 'Jorge\'s quiz scores were 82, 75, 91, 88 and 79. What is his mean score?', answer: [83], explain: 'Sum = 415. 415 ÷ 5 = **83**.' },
          { type: 'fill', area: A, lesson: 'm-linear-equations', stem: 'Solve for x: 5x − 8 = 3x + 14', answer: [11], explain: '2x − 8 = 14 → 2x = 22 → **x = 11**.' },
          { type: 'mc', area: A, lesson: 'm-slope', stem: 'What is the slope of the line that passes through (−1, 4) and (3, −4)?', choices: ['−2', '2', '−\\frac{1}{2}', '0'], answer: 0, explain: '\\frac{−4 − 4}{3 − (−1)} = \\frac{−8}{4} = **−2**.' },
          { type: 'plot', area: A, lesson: 'm-line-equations', stem: 'The equation of a line is y = 2x − 1. Plot the point on this line where **x = 2**.', grid: { min: -6, max: 6 }, answer: [{ x: 2, y: 3 }], explain: 'y = 2(2) − 1 = 3. The point is **(2, 3)**.' },
          { type: 'mc', area: Q, lesson: 'm-circles', stem: 'A circular table has a radius of 6 inches. What is its area, to the nearest tenth of a square inch?', choices: ['37.7 in²', '113.1 in²', '18.8 in²', '452.4 in²'], answer: 1, explain: 'A = πr² = 36π ≈ **113.1 in²**. (37.7 is the circumference; 452.4 uses the diameter.)' },
          { type: 'fill', area: Q, lesson: 'm-pythagorean', stem: 'A wheelchair ramp covers 12 feet horizontally and rises 5 feet. How long is the ramp surface, in feet?', answer: [13], suffix: 'feet', explain: '12² + 5² = 144 + 25 = 169. √169 = **13 ft**.' },
          { type: 'fill', area: Q, lesson: 'm-interest', stem: 'Dana deposits $4,500 in an account that earns 3.5% simple interest per year. How much interest does she earn in 4 years?', prefix: '$', answer: [630], explain: 'I = prt = 4,500 × 0.035 × 4 = **$630**.' },
          { type: 'mc', area: A, lesson: 'm-factoring', stem: 'Which expression is equivalent to x^2 − x − 30?', choices: ['(x − 6)(x + 5)', '(x + 6)(x − 5)', '(x − 10)(x + 3)', '(x − 15)(x + 2)'], answer: 0, explain: 'Multiply to −30 and add to −1: −6 and 5. **(x − 6)(x + 5)**.' },
          { type: 'mc', area: A, lesson: 'm-inequalities', stem: 'Solve: 7 − 2x > 15', choices: ['x > −4', 'x < −4', 'x > 4', 'x < 11'], answer: 1, explain: '−2x > 8. Divide by −2 and flip: **x < −4**.' },
          { type: 'dropdown', area: A, lesson: 'm-expressions', points: 2, stem: 'A gym charges a $60 sign-up fee plus $35 per month. The total cost for m months is [[0]]. The total cost for the first 12 months is [[1]].', blanks: [{ options: ['35 + 60m', '60 + 35m', '95m', '60m + 35m'], answer: 1 }, { options: ['$480', '$720', '$1,140', '$420'], answer: 0 }], explain: 'Fixed fee once, plus $35 each month: **60 + 35m**. For 12 months: 60 + 420 = **$480**.' },
          { type: 'mc', area: Q, lesson: 'm-volume', stem: 'A cylindrical water tank has a radius of 4 feet and a height of 10 feet. What is its volume, to the nearest tenth of a cubic foot?', choices: ['125.7 ft³', '251.3 ft³', '502.7 ft³', '1,005.3 ft³'], answer: 2, explain: 'V = πr²h = π(16)(10) = 160π ≈ **502.7 ft³**.' },
          { type: 'mc', area: Q, lesson: 'm-probability', stem: 'A bag holds 5 red, 7 blue and 8 green chips. One chip is drawn at random. What is the probability that it is **not** green?', choices: ['\\frac{2}{5}', '\\frac{3}{5}', '\\frac{7}{20}', '\\frac{1}{4}'], answer: 1, explain: 'Not green: 5 + 7 = 12 of 20 = **\\frac{3}{5}**.' },
          { type: 'mc', area: Q, lesson: 'm-sci-notation', stem: 'What is (6 × 10^8) ÷ (3 × 10^5)?', choices: ['2 × 10^3', '2 × 10^{13}', '3 × 10^3', '18 × 10^{13}'], answer: 0, explain: '6 ÷ 3 = 2; 10^{8−5} = 10³. **2 × 10³**.' },
          { type: 'drag', area: Q, lesson: 'm-fdp', points: 2, stem: 'Drag each value into the correct box.', items: ['0.25', '\\frac{2}{8}', '25%', '0.4', '4%', '\\frac{5}{20}'], targets: [{ label: 'Equal to \\frac{1}{4}', answer: [0, 1, 2, 5] }, { label: 'Not equal to \\frac{1}{4}', answer: [3, 4] }], explain: '0.25, 2/8, 25% and 5/20 all equal 1/4. 0.4 and 4% (0.04) do not.' },
          { type: 'mc', area: A, lesson: 'm-systems', stem: 'What is the solution to the system?\n\nx + y = 12\n\n2x − y = 9', choices: ['(7, 5)', '(5, 7)', '(3, 9)', '(6, 6)'], answer: 0, explain: 'Add the equations: 3x = 21 → x = 7. Then y = 12 − 7 = 5. **(7, 5)**.' },
          { type: 'fill', area: A, lesson: 'm-functions', stem: 'If f(x) = 2x^2 − 3x + 1, what is f(−2)?', answer: [15], explain: '2(4) − 3(−2) + 1 = 8 + 6 + 1 = **15**.' },
          { type: 'mc', area: Q, lesson: 'm-ratios', stem: 'Which size of laundry detergent is the **best buy**?', choices: ['8 oz for $2.00', '12 oz for $2.88', '20 oz for $4.40', '32 oz for $7.36'], answer: 2, explain: 'Per ounce: $0.25, $0.24, **$0.22**, $0.23.' },
          { type: 'fill', area: Q, lesson: 'm-percents', stem: '18 is 24% of what number?', answer: [75], explain: 'Whole = 18 ÷ 0.24 = **75**.' },
          { type: 'multi', area: A, lesson: 'm-quadratics', stem: 'Which values of x are solutions to x^2 + 3x − 10 = 0? Select **all** that apply.', choices: ['−5', '−2', '2', '5'], answer: [0, 2], explain: '(x + 5)(x − 2) = 0, so **x = −5 or x = 2**.' },
          { type: 'fill', area: Q, lesson: 'm-perimeter-area', stem: 'A trapezoid has bases of 9 cm and 15 cm and a height of 6 cm. What is its area in square centimeters?', answer: [72], suffix: 'cm²', explain: 'A = ½h(b₁ + b₂) = ½(6)(24) = **72 cm²**.' },
          { type: 'fill', area: A, lesson: 'm-equation-word', stem: 'A plumber charges $75 for a visit plus $55 per hour of work. A customer\'s bill was $322.50. How many hours did the plumber work?', answer: [4.5], suffix: 'hours', explain: '75 + 55h = 322.50 → 55h = 247.50 → **h = 4.5**.' },
          {
            type: 'fill', area: Q, lesson: 'm-central-tendency',
            stimulus: `**Cars sold per week at a dealership**

| Week | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Cars sold | 12 | 18 | 9 | 15 | 21 | 14 |`,
            stem: 'What is the median number of cars sold per week?', answer: [14.5], explain: 'In order: 9, 12, 14, 15, 18, 21. Middle two: 14 and 15. Median = **14.5**.'
          },
          { type: 'mc', area: A, lesson: 'm-exponents', stem: 'Simplify: (2x^3y)(−3xy^4)', choices: ['−6x^4y^5', '−6x^3y^4', '−x^4y^5', '6x^4y^5'], answer: 0, explain: '2 × (−3) = −6; x^{3+1} = x⁴; y^{1+4} = y⁵. **−6x⁴y⁵**.' },
          { type: 'mc', area: Q, lesson: 'm-counting', stem: 'Tom has 5 shirts, 3 pairs of pants and 4 pairs of shoes. How many different outfits of one shirt, one pair of pants and one pair of shoes can he make?', choices: ['12', '20', '60', '120'], answer: 2, explain: '5 × 3 × 4 = **60**.' },
          { type: 'mc', area: A, lesson: 'm-line-equations', stem: 'Which equation describes the line with slope 3 that passes through (2, 7)?', choices: ['y = 3x + 7', 'y = 3x + 1', 'y = 3x − 1', 'y = 2x + 3'], answer: 1, explain: 'y − 7 = 3(x − 2) → y = 3x − 6 + 7 → **y = 3x + 1**.' },
          { type: 'fill', area: Q, lesson: 'm-surface-area', stem: 'A gift box is 8 inches long, 5 inches wide and 3 inches tall. How many square inches of paper are needed to cover the box exactly?', answer: [158], suffix: 'in²', explain: '2(8·5) + 2(8·3) + 2(5·3) = 80 + 48 + 30 = **158 in²**.' },
          {
            type: 'mc', area: Q, lesson: 'm-graphs',
            stimulus: `**Members of a community garden**

| Year | Members |
|---|---|
| 2019 | 240 |
| 2020 | 270 |
| 2021 | 315 |
| 2022 | 378 |`,
            stem: 'Which year had the greatest **percent increase** in members compared with the year before?', choices: ['2020', '2021', '2022', 'All increases were the same percent'], answer: 2, explain: '2020: 30/240 = 12.5%. 2021: 45/270 ≈ 16.7%. 2022: 63/315 = **20%**.'
          },
          { type: 'hotspot', area: A, lesson: 'm-coordinate-plane', stem: 'Click the quadrant that contains the point **(−3, −5)**.', svg: quadrantSVG, answer: 'III', explain: 'x negative (left) and y negative (down): the bottom-left, **Quadrant III**.' },
          { type: 'mc', area: Q, lesson: 'm-composite', stem: 'A patio is shaped like a 20 ft × 12 ft rectangle with a half circle attached to one of the 12 ft sides. What is the area of the patio, to the nearest tenth of a square foot?', choices: ['258.8 ft²', '296.5 ft²', '353.1 ft²', '240.0 ft²'], answer: 1, explain: 'Rectangle: 240. Half circle with r = 6: ½π(36) = 18π ≈ 56.5. Total ≈ **296.5 ft²**.' },
          { type: 'fill', area: A, lesson: 'm-inequalities', stem: 'Rosa spends at most $60 a month on entertainment. She already pays $24 for streaming services. Movie rentals cost $4 each. What is the greatest number of rentals she can get this month?', answer: [9], explain: '24 + 4r ≤ 60 → 4r ≤ 36 → r ≤ **9**.' },
          { type: 'mc', area: A, lesson: 'm-polynomials', stem: 'Which expression is equivalent to (3x − 2)(x + 4)?', choices: ['3x^2 − 8', '3x^2 + 10x − 8', '3x^2 + 14x − 8', '3x^2 + 10x + 8'], answer: 1, explain: 'F: 3x². O: 12x. I: −2x. L: −8. **3x² + 10x − 8**.' },
          { type: 'fill', area: Q, lesson: 'm-percent-change', stem: 'A town\'s population grew from 12,500 to 14,000. What was the percent increase?', suffix: '%', answer: ['12%', 12], explain: '1,500 ÷ 12,500 = 0.12 = **12%**.' },
          {
            type: 'mc', area: A, lesson: 'm-functions',
            stimulus: `| x | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| y | 5 | 8 | 11 | 14 |`,
            stem: 'Which equation represents the relationship in the table?', choices: ['y = x + 4', 'y = 3x + 2', 'y = 5x', 'y = 2x + 3'], answer: 1, explain: 'y increases by 3 each time x increases by 1, so m = 3. At x = 1: 3 + b = 5 → b = 2. **y = 3x + 2**.'
          },
          { type: 'dropdown', area: A, lesson: 'm-slope', points: 2, stem: 'Line A has the equation y = −2x + 5. Line B passes through (0, 0) and (1, 2). The slope of Line A is [[0]] the slope of Line B. Lines A and B are [[1]].', blanks: [{ options: ['greater than', 'less than', 'equal to'], answer: 1 }, { options: ['parallel', 'perpendicular', 'neither parallel nor perpendicular'], answer: 2 }], explain: 'Slope of A is −2; slope of B is 2. −2 is **less than** 2. They are not equal (not parallel), and −2 × 2 = −4, not −1 (not perpendicular): **neither**.' },
          { type: 'fill', area: Q, lesson: 'm-ratios', stem: 'Three partners split a $1,500 profit in the ratio 2 : 3 : 5. How much is the largest share?', prefix: '$', answer: [750], explain: '2 + 3 + 5 = 10 parts; each part = $150. Largest = 5 × 150 = **$750**.' },
          { type: 'fill', area: Q, lesson: 'm-decimals', stem: 'Carla buys 3 pounds of chicken at $4.29 per pound and 2 pounds of rice at $1.15 per pound. She pays with a $20 bill. How much change does she get?', prefix: '$', answer: [4.83], explain: 'Chicken: 12.87. Rice: 2.30. Total: 15.17. Change: 20 − 15.17 = **$4.83**.' },
          { type: 'mc', area: Q, lesson: 'm-word-problems', stem: 'A van travels at an average speed of 58 miles per hour. How long will it take to travel 203 miles?', choices: ['3 hours', '3.5 hours', '4 hours', '4.5 hours'], answer: 1, explain: 't = d ÷ r = 203 ÷ 58 = **3.5 hours**.' },
          { type: 'mc', area: Q, lesson: 'm-signed-numbers', stem: 'A business had a profit of $1,250 in March, a loss of $430 in April and a loss of $275 in May. What was the total profit or loss for the three months?', choices: ['$545 profit', '$1,955 profit', '$545 loss', '$1,095 profit'], answer: 0, explain: '1,250 − 430 − 275 = **545** (a profit).' },
          { type: 'mc', area: A, lesson: 'm-quadratics', stem: 'The area of a rectangle is 48 square meters. Its length is 2 meters more than its width. Which equation can be used to find the width, w?', choices: ['w + (w + 2) = 48', 'w(w + 2) = 48', '2w + 2(w + 2) = 48', 'w^2 + 2 = 48'], answer: 1, explain: 'Area = length × width: **w(w + 2) = 48**. (w = 6)' },
        ]
      }
    ]
  });
})();
