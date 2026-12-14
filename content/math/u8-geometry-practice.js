/* Extra practice · Math Unit 8. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u8-geometry.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-angles-shapes', [
    {
      type: 'mc',
      skill: 'Classify angles and use complementary, supplementary, and vertical pairs',
      stem: 'An angle measures 47°. What is the measure of its **supplement**, and how is the supplement classified?',
      choices: ['137°, obtuse', '43°, acute', '133°, obtuse', '47°, acute'],
      answer: 2,
      hint: 'Supplementary angles add to 180°. Then compare the result with 90°.',
      why: ['A subtraction slip: 180 − 47 is 133, not 137.', '43° is the complement (90° − 47°), not the supplement.', 'Correct: 180° − 47° = 133°, which is between 90° and 180°, so it is obtuse.', 'An equal angle would be a vertical angle, not a supplement.'],
      explain: 'Supplementary angles add to 180°: 180° − 47° = **133°**. Because 133° is greater than 90° and less than 180°, it is **obtuse**. Check: 47° + 133° = 180° ✓'
    },
    {
      type: 'dropdown',
      skill: 'Classify angles and use complementary, supplementary, and vertical pairs',
      stem: 'A shelf bracket forms a right angle. A diagonal brace from the corner splits that right angle into two smaller angles. One of them measures 29°. The other angle measures [[0]], and the two angles are [[1]].',
      blanks: [
        { options: ['61°', '151°', '29°', '71°'], answer: 0 },
        { options: ['complementary', 'supplementary', 'vertical angles'], answer: 0 }
      ],
      hint: 'The two pieces together fill a right angle. How many degrees is that?',
      explain: 'The two angles together make the 90° corner, so the other angle is 90° − 29° = **61°**. Two angles that add to 90° are **complementary**.'
    },
    {
      type: 'mc',
      skill: 'Find angles formed by parallel lines and a transversal',
      stimulus: 'Horizontal lines p and q are **parallel**, with p above q. A slanted transversal crosses line p at point A and line q at point B. At each crossing, the four angles are named by position:\n\n| Position | At point A (line p) | At point B (line q) |\n|---|---|---|\n| Upper left | ∠1 | ∠5 |\n| Upper right | ∠2 | ∠6 |\n| Lower right | ∠3 | ∠7 |\n| Lower left | ∠4 | ∠8 |\n\nThe measure of ∠2 is 64°.',
      stem: 'What is the measure of ∠7?',
      choices: ['116°', '64°', '26°', '128°'],
      answer: 0,
      hint: 'First find the angle at point B that sits in the same position as ∠2. How is ∠7 related to that angle?',
      why: ['Correct: ∠6 corresponds to ∠2, so ∠6 = 64°. ∠7 sits next to ∠6 on straight line q, so ∠7 = 180° − 64° = 116°.', '∠7 is not in the same position as ∠2. It is on the other side of line q, so the two angles are supplementary.', '26° subtracts from 90°. Angles that share a straight line add to 180°.', '128° doubles 64°. No angle rule doubles an angle here.'],
      explain: '∠6 is in the same upper-right position at B as ∠2 is at A, so they are corresponding angles: ∠6 = 64°. ∠6 and ∠7 sit side by side along line q, so they add to 180°: ∠7 = 180° − 64° = **116°**. (∠2 and ∠7 are same-side exterior angles, which are supplementary.)'
    },
    {
      type: 'fill',
      skill: 'Find angles formed by parallel lines and a transversal',
      stem: 'A straight railroad track crosses two parallel roads. Where the track crosses the first road, the **acute** angle between the track and the road is 41°. What is the measure of the **obtuse** angle between the track and the second road?',
      answer: [139],
      suffix: '°',
      hint: 'The acute angles at both roads match. An acute and an obtuse angle at one crossing share a straight line.',
      explain: 'Because the roads are parallel, the track makes the same angles with both roads: acute angles of 41° and obtuse angles of 180° − 41° = **139°**.'
    },
    {
      type: 'mc',
      skill: 'Classify triangles and quadrilaterals and use angle sums',
      stem: 'A triangular roof truss has two angles that measure 58° and 64°. What is the third angle, and how is the triangle classified?',
      choices: ['68°; acute scalene', '58°; acute isosceles', '122°; obtuse scalene', '58°; right isosceles'],
      answer: 1,
      hint: 'Subtract the two known angles from 180°. Then check whether any two angles match and whether any angle is 90° or more.',
      why: ['Recheck the subtraction: 58 + 64 = 122, and 180 − 122 = 58, not 68.', 'Correct: 180° − 122° = 58°. Two equal angles make it isosceles, and all three angles are under 90°, so it is acute.', '122° is the sum of the two known angles, not the third angle.', 'A right triangle needs a 90° angle. The angles here are 58°, 64° and 58°.'],
      explain: '180° − (58° + 64°) = 180° − 122° = **58°**. The angles are 58°, 64° and 58°. Two equal angles mean two equal sides (**isosceles**), and every angle is less than 90° (**acute**).'
    },
    {
      type: 'multi',
      skill: 'Classify triangles and quadrilaterals and use angle sums',
      stem: 'A tabletop has four sides that measure 6 ft, 9 ft, 6 ft and 9 ft in order. Both pairs of opposite sides are parallel, and all four corners are right angles. Which names correctly describe the tabletop? Select all that apply.',
      choices: ['Rhombus', 'Parallelogram', 'Square', 'Rectangle', 'Quadrilateral'],
      answer: [1, 3, 4],
      hint: 'Check each definition. Which shapes require all four sides to be equal?',
      why: ['A rhombus needs four equal sides. These sides are 6 ft and 9 ft.', 'Correct: both pairs of opposite sides are parallel.', 'A square needs four equal sides as well as four right angles.', 'Correct: it is a parallelogram with four right angles.', 'Correct: any four-sided polygon is a quadrilateral.'],
      explain: 'The shape has four sides (**quadrilateral**), two pairs of parallel sides (**parallelogram**) and four right angles (**rectangle**). Its sides are not all equal, so it is not a rhombus or a square.'
    },
    {
      type: 'fill',
      skill: 'Solve algebraic missing-angle problems',
      stem: 'In a parallelogram, two angles that are next to each other measure (3x + 12)° and (2x − 2)°. What is the value of x?',
      answer: [34],
      hint: 'Adjacent angles of a parallelogram are supplementary. Write an equation that sets their sum equal to that total.',
      explain: 'Adjacent angles in a parallelogram add to 180°: (3x + 12) + (2x − 2) = 180 → 5x + 10 = 180 → 5x = 170 → **x = 34**. Check: 3(34) + 12 = 114° and 2(34) − 2 = 66°, and 114° + 66° = 180° ✓'
    },
    {
      type: 'mc',
      skill: 'Solve algebraic missing-angle problems',
      stem: 'The four angles of a quadrilateral measure x°, (2x)°, (x + 30)° and (2x + 30)°. What is the measure of the **largest** angle?',
      choices: ['50°', '80°', '100°', '130°'],
      answer: 3,
      hint: 'All four angles of a quadrilateral add to 360°. Solve for x, then evaluate every angle.',
      why: ['50 is the value of x. Substitute it into all four expressions.', '80° is x + 30, which is not the largest angle.', '100° is 2x. Check 2x + 30.', 'Correct: x = 50, so the angles are 50°, 100°, 80° and 130°.'],
      explain: 'x + 2x + (x + 30) + (2x + 30) = 360 → 6x + 60 = 360 → 6x = 300 → x = 50. The angles are 50°, 100°, 80° and **130°**. Check: 50 + 100 + 80 + 130 = 360 ✓'
    }
  ]);

  P('m-perimeter-area', [
    {
      type: 'mc',
      skill: 'Find perimeter',
      stem: 'A gazebo floor is a regular hexagon: it has six equal sides, each 7 ft long. How many feet of trim are needed to go around the edge of the floor?',
      choices: ['28 ft', '49 ft', '42 ft', '35 ft'],
      answer: 2,
      hint: 'How many sides does a hexagon have?',
      why: ['28 ft counts only four sides, as if the floor were a square.', '49 ft is 7², which mixes up perimeter with the area of a square.', 'Correct: 6 sides × 7 ft = 42 ft.', '35 ft counts only five sides. A hexagon has six.'],
      explain: 'Perimeter adds all the sides. A hexagon has 6 sides, so P = 6 × 7 = **42 ft**.'
    },
    {
      type: 'fill',
      skill: 'Find perimeter',
      stem: 'A rectangular dog run is 22 ft long and 9.5 ft wide. Fencing costs $3 per foot. How many dollars will it cost to fence all four sides?',
      answer: [189],
      suffix: 'dollars',
      hint: 'Find the perimeter in feet first, then multiply by the price per foot.',
      explain: 'P = 2(22) + 2(9.5) = 44 + 19 = 63 ft. Cost = 63 × $3 = **$189**.'
    },
    {
      type: 'mc',
      skill: 'Find area of polygons',
      stem: 'A triangular sign has a 14 cm base and two slanted sides that measure 13 cm and 15 cm. The height, drawn from the top corner straight down to the base at a right angle, is 12 cm. What is the area of the sign?',
      choices: ['84 cm²', '168 cm²', '91 cm²', '105 cm²'],
      answer: 0,
      hint: 'Which measurement meets the base at a right angle?',
      why: ['Correct: ½ × 14 × 12 = 84 cm².', '168 cm² is 14 × 12 without the ½ that a triangle needs.', '91 cm² uses the 13 cm slanted side as the height.', '105 cm² uses the 15 cm slanted side as the height.'],
      explain: 'Use the perpendicular height, not a slanted side: A = ½bh = ½(14)(12) = **84 cm²**.'
    },
    {
      type: 'fill',
      skill: 'Find area of polygons',
      stem: 'A section of lawn is shaped like a trapezoid. Its parallel sides are 18 m and 26 m long, and the distance between them, measured at a right angle, is 11 m. What is the area of the lawn section?',
      answer: [242],
      suffix: 'm²',
      hint: 'Add the two parallel sides first, then use A = ½h(b₁ + b₂).',
      explain: 'A = ½h(b₁ + b₂) = ½(11)(18 + 26) = ½(11)(44) = **242 m²**.'
    },
    {
      type: 'mc',
      skill: 'Find area of polygons',
      stem: 'A rectangular floor is 15 ft long and 13 ft wide. Each box of flooring covers 20 square feet, and only whole boxes are sold. How many boxes are needed to cover the floor?',
      choices: ['9 boxes', '10 boxes', '3 boxes', '195 boxes'],
      answer: 1,
      hint: 'Find the floor area, divide by 20, and decide whether to round up or down.',
      why: ['9 boxes cover only 180 ft², which is less than the 195 ft² floor. Round up.', 'Correct: 195 ÷ 20 = 9.75, so 10 whole boxes are needed.', '3 boxes comes from the perimeter (56 ft). Flooring covers area.', '195 is the area in square feet, not the number of boxes.'],
      explain: 'Area = 15 × 13 = 195 ft². 195 ÷ 20 = 9.75 boxes. Nine boxes would leave part of the floor bare, so buy **10 boxes**.'
    },
    {
      type: 'mc',
      skill: 'Work backward from perimeter or area',
      stem: 'A rectangular picture frame has a perimeter of 50 inches. Its length is 15 inches. What is its width?',
      choices: ['35 in', '20 in', '3⅓ in', '10 in'],
      answer: 3,
      hint: 'The two lengths use 30 of the 50 inches. How is the rest shared?',
      why: ['35 in subtracts only one length from the perimeter.', '20 in is the total for both widths. Divide by 2.', '3⅓ in divides the perimeter by the length, which treats 50 as an area.', 'Correct: 50 − 2(15) = 20 in for two widths, so each width is 10 in.'],
      explain: 'P = 2l + 2w → 50 = 2(15) + 2w → 50 = 30 + 2w → 2w = 20 → **w = 10 in**. Check: 2(15) + 2(10) = 50 ✓'
    },
    {
      type: 'fill',
      skill: 'Work backward from perimeter or area',
      stem: 'A triangular plot of land has an area of 54 m² and a base of 12 m. What is the height of the triangle?',
      answer: [9],
      suffix: 'm',
      hint: 'Start with A = ½bh. Undo the ½ before dividing by the base.',
      explain: '54 = ½(12)h → 54 = 6h → **h = 9 m**. Check: ½(12)(9) = 54 m² ✓ (Dividing 54 by 12 alone gives 4.5, which forgets the ½.)'
    },
    {
      type: 'dropdown',
      skill: 'Find area of polygons',
      stem: 'A tile is shaped like a parallelogram. Its base is 9 cm, its slanted side is 5 cm, and its perpendicular height is 4 cm. The area of the tile is [[0]], and its perimeter is [[1]].',
      blanks: [
        { options: ['36 cm²', '45 cm²', '18 cm²', '28 cm²'], answer: 0 },
        { options: ['26 cm', '28 cm', '14 cm', '36 cm'], answer: 1 }
      ],
      hint: 'Area uses the base and the perpendicular height. Perimeter goes around the actual sides.',
      explain: 'Area = base × height = 9 × 4 = **36 cm²** (the slanted side is not the height). Perimeter adds the four sides: 2(9) + 2(5) = **28 cm** (the height is not a side).'
    }
  ]);

  P('m-circles', [
    {
      type: 'mc',
      skill: 'Find circumference and area of circles',
      stem: 'A round clock face has a radius of 12 cm. Using π = 3.14, what is its area, rounded to the nearest square centimeter?',
      choices: ['75 cm²', '452 cm²', '1,809 cm²', '226 cm²'],
      answer: 1,
      hint: 'Square the radius before multiplying by 3.14.',
      why: ['75 cm is the circumference, 2 × 3.14 × 12. Area uses r².', 'Correct: 3.14 × 12² = 3.14 × 144 = 452.16 ≈ 452 cm².', '1,809 cm² squares 24, the diameter, instead of the radius.', '226 cm² is half the area, the area of a semicircle.'],
      explain: 'A = πr² = 3.14 × 12² = 3.14 × 144 = 452.16, which rounds to **452 cm²**.'
    },
    {
      type: 'fill',
      skill: 'Find circumference and area of circles',
      stem: 'A bicycle wheel has a diameter of 26 inches. How many inches does the bicycle travel when the wheel makes 10 full turns? Use π = 3.14 and round to the nearest inch.',
      answer: [816, 816.4],
      tol: 0.5,
      suffix: 'in',
      hint: 'One full turn moves the bike a distance equal to the wheel’s circumference.',
      explain: 'One turn: C = πd = 3.14 × 26 = 81.64 in. Ten turns: 81.64 × 10 = 816.4, which rounds to **816 in** (68 ft).'
    },
    {
      type: 'mc',
      skill: 'Work backward from circumference or area',
      stem: 'A circular trampoline has a circumference of exactly 20π ft. What is its **exact** area in terms of π?',
      choices: ['400π ft²', '20π ft²', '10π ft²', '100π ft²'],
      answer: 3,
      hint: 'Use C = πd to find the diameter, then halve it to get the radius.',
      why: ['400π ft² squares the diameter (20) instead of the radius (10).', '20π is the circumference, a length, not the area.', '10π multiplies π by the radius once. Area uses r².', 'Correct: d = 20 ft, so r = 10 ft and A = π(10²) = 100π ft².'],
      explain: 'C = πd = 20π, so d = 20 ft and r = 10 ft. A = πr² = π(10)² = **100π ft²**.'
    },
    {
      type: 'fill',
      skill: 'Work backward from circumference or area',
      stem: 'A circular flower garden is surrounded by 62.8 ft of edging. Using π = 3.14, what is the **radius** of the garden?',
      answer: [10],
      suffix: 'ft',
      hint: 'Dividing the circumference by π gives the diameter. Is that the measurement the question asks for?',
      explain: 'd = C ÷ π = 62.8 ÷ 3.14 = 20 ft. The radius is half the diameter: r = 20 ÷ 2 = **10 ft**.'
    },
    {
      type: 'mc',
      skill: 'Work backward from circumference or area',
      stem: 'A round tablecloth has an area of 113.04 square feet. Using π = 3.14, what is its **diameter**?',
      choices: ['6 ft', '36 ft', '12 ft', '18 ft'],
      answer: 2,
      hint: 'Divide by 3.14 to get r², take the square root, then double.',
      why: ['6 ft is the radius. The question asks for the diameter.', '36 is r². Take the square root to find r.', 'Correct: r² = 113.04 ÷ 3.14 = 36, so r = 6 ft and d = 12 ft.', '18 halves 36 instead of taking its square root.'],
      explain: 'r² = 113.04 ÷ 3.14 = 36, so r = √36 = 6 ft. Diameter d = 2r = **12 ft**. Check: 3.14 × 6² = 113.04 ✓'
    },
    {
      type: 'mc',
      skill: 'Find area of part-circles',
      stem: 'A flower bed fills the corner of a yard in the shape of a quarter circle. The two straight edges are each 10 ft long, and each is a radius of the circle. Using π = 3.14, what is the area of the flower bed?',
      choices: ['78.5 ft²', '314 ft²', '157 ft²', '19.6 ft²'],
      answer: 0,
      hint: 'Find the area of the full circle, then take the fraction that the bed covers.',
      why: ['Correct: ¼ × 3.14 × 10² = ¼ × 314 = 78.5 ft².', '314 ft² is the full circle. The bed is only one quarter of it.', '157 ft² is a semicircle (half), not a quarter circle.', '19.6 ft² treats 10 ft as a diameter. Each straight edge is a radius.'],
      explain: 'Full circle: 3.14 × 10² = 314 ft². A quarter circle is ¼ of that: 314 ÷ 4 = **78.5 ft²**.'
    },
    {
      type: 'fill',
      skill: 'Find area of part-circles',
      stem: 'A rug is shaped like a semicircle. Its straight edge, which is the diameter, is 6 ft long. Give its **exact** area in terms of π: [[0]]π ft²',
      answer: [4.5, '9/2'],
      hint: 'Find the radius, compute πr² for the full circle, then take half.',
      explain: 'r = 6 ÷ 2 = 3 ft. Full circle: π(3²) = 9π ft². Semicircle: ½ × 9π = **4.5π ft²** (also written 9π/2).'
    },
    {
      type: 'dropdown',
      skill: 'Find circumference and area of circles',
      stem: 'A circular patio is redesigned so its diameter is 3 times as long. Its circumference is multiplied by [[0]], and its area is multiplied by [[1]].',
      blanks: [
        { options: ['3', '6', '9', '27'], answer: 0 },
        { options: ['3', '6', '9', '27'], answer: 2 }
      ],
      hint: 'Circumference grows with the diameter itself. Area uses the radius squared.',
      explain: 'C = πd, so tripling d multiplies the circumference by **3**. Tripling d also triples r, and A = πr² gives (3r)² = 9r², so the area is multiplied by **9**. For example, r = 1 gives A = π, and r = 3 gives A = 9π.'
    }
  ]);

  P('m-pythagorean', [
    {
      type: 'fill',
      skill: 'Find a missing side of a right triangle',
      stem: 'A right triangle has a hypotenuse of 29 cm and one leg of 20 cm. How long is the other leg?',
      answer: [21],
      suffix: 'cm',
      hint: 'The hypotenuse is the longest side, so subtract the squares.',
      explain: 'b² = 29² − 20² = 841 − 400 = 441, so b = √441 = **21 cm**. Check: 20² + 21² = 400 + 441 = 841 = 29² ✓'
    },
    {
      type: 'mc',
      skill: 'Find a missing side of a right triangle',
      stem: 'The legs of a right triangle are 7 inches and 9 inches. What is the length of the hypotenuse, rounded to the nearest tenth of an inch?',
      choices: ['11.4 in', '16.0 in', '5.7 in', '130.0 in'],
      answer: 0,
      hint: 'Add the squares of the legs, then take the square root.',
      why: ['Correct: 7² + 9² = 49 + 81 = 130, and √130 ≈ 11.4 in.', '16 in adds the legs without squaring them.', '5.7 in subtracts the squares (81 − 49 = 32). Subtract only when you know the hypotenuse.', '130 is c². Take the square root to find c.'],
      explain: 'c² = 7² + 9² = 49 + 81 = 130, so c = √130 ≈ **11.4 in**. It is longer than both legs, as a hypotenuse must be.'
    },
    {
      type: 'mc',
      skill: 'Spot right-triangle triples',
      stem: 'Which set of side lengths could **not** form a right triangle?',
      choices: ['10, 24, 26', '12, 35, 37', '14, 48, 50', '11, 60, 62'],
      answer: 3,
      hint: 'For each set, check whether the two smaller numbers squared add up to the largest number squared.',
      why: ['This set works: 100 + 576 = 676 = 26². It is 5-12-13 doubled.', 'This set works: 144 + 1,225 = 1,369 = 37².', 'This set works: 196 + 2,304 = 2,500 = 50².', 'Correct: 121 + 3,600 = 3,721, which is 61², not 62² = 3,844.'],
      explain: 'Test a² + b² = c² for each set. Only **11, 60, 62** fails: 11² + 60² = 3,721, but 62² = 3,844. (The side lengths 11, 60, 61 would form a right triangle.)'
    },
    {
      type: 'multi',
      skill: 'Spot right-triangle triples',
      stem: 'Which sets of side lengths form right triangles? Select all that apply.',
      choices: ['8, 15, 17', '7, 24, 25', '6, 10, 12', '18, 24, 30', '4, 6, 8'],
      answer: [0, 1, 3],
      hint: 'Use the largest number as c and test a² + b² = c². Multiples of a known triple also work.',
      why: ['Correct: 64 + 225 = 289 = 17².', 'Correct: 49 + 576 = 625 = 25².', '36 + 100 = 136, but 12² = 144.', 'Correct: this is 3-4-5 multiplied by 6 (324 + 576 = 900 = 30²).', '16 + 36 = 52, but 8² = 64.'],
      explain: 'Right triangles: **8, 15, 17** (64 + 225 = 289), **7, 24, 25** (49 + 576 = 625) and **18, 24, 30** (6 × the 3-4-5 triple). The other two sets fail the test: 6, 10, 12 gives 136 ≠ 144, and 4, 6, 8 gives 52 ≠ 64.'
    },
    {
      type: 'mc',
      skill: 'Use special right triangle ratios',
      stem: 'An equilateral triangle has sides of 10 inches. A height drawn from the top corner to the base splits it into two 30°-60°-90° triangles. What is the **exact** height of the equilateral triangle?',
      choices: ['5 in', '10\\sqrt{3} in', '5\\sqrt{3} in', '5\\sqrt{2} in'],
      answer: 2,
      hint: 'In each half, the hypotenuse is 10 and the short leg is half the base. The height is the longer leg.',
      why: ['5 in is the short leg, half the base. The height is the longer leg.', '10\\sqrt{3} multiplies the hypotenuse by \\sqrt{3}. Use the short leg s = 5.', 'Correct: s = 5, so the longer leg is s\\sqrt{3} = 5\\sqrt{3} in (about 8.7 in).', '\\sqrt{2} belongs to 45°-45°-90° triangles.'],
      explain: 'Each half is a 30°-60°-90° triangle with hypotenuse 10 = 2s, so the short leg is s = 5 in. The height is opposite the 60° angle: s\\sqrt{3} = **5\\sqrt{3} in** ≈ 8.7 in. Check: 5² + (5\\sqrt{3})² = 25 + 75 = 100 = 10² ✓'
    },
    {
      type: 'fill',
      skill: 'Use special right triangle ratios',
      stem: 'A 45°-45°-90° triangle has a hypotenuse of 12\\sqrt{2} ft. How long is each leg?',
      answer: [12],
      suffix: 'ft',
      hint: 'The sides of a 45°-45°-90° triangle follow the ratio s : s : s\\sqrt{2}.',
      explain: 'The hypotenuse is s\\sqrt{2} = 12\\sqrt{2}, so each leg is s = **12 ft**.'
    },
    {
      type: 'mc',
      skill: 'Solve real-world right-triangle problems',
      stem: 'A rectangular park is 45 m wide and 60 m long. Instead of walking along two edges from one corner to the opposite corner, Rosa walks straight across the diagonal. How many meters shorter is her diagonal route?',
      choices: ['75 m', '30 m', '105 m', '15 m'],
      answer: 1,
      hint: 'Find the diagonal with the Pythagorean theorem, then compare it with walking 45 m + 60 m.',
      why: ['75 m is the length of the diagonal itself, not the distance saved.', 'Correct: the edge route is 105 m and the diagonal is 75 m, so she saves 30 m.', '105 m is the length of the route along two edges.', '15 m is the difference between the two sides of the park.'],
      explain: 'Diagonal: √(45² + 60²) = √(2,025 + 3,600) = √5,625 = 75 m (a 3-4-5 triangle scaled by 15). Edge route: 45 + 60 = 105 m. Savings: 105 − 75 = **30 m**.'
    },
    {
      type: 'fill',
      skill: 'Solve real-world right-triangle problems',
      stem: 'A wheelchair ramp rises 2 ft over a horizontal distance of 24 ft. How long is the sloped surface of the ramp? Round to the nearest tenth of a foot.',
      answer: [24.1],
      tol: 0.05,
      suffix: 'ft',
      hint: 'The rise and the horizontal distance meet at a right angle. The sloped surface is the hypotenuse.',
      explain: 'c² = 2² + 24² = 4 + 576 = 580, so c = √580 ≈ 24.08, which rounds to **24.1 ft**.'
    }
  ]);

  P('m-volume', [
    {
      type: 'mc',
      skill: 'Find volume of prisms and cylinders',
      stem: 'A cylindrical water tank has a radius of 4 ft and a height of 9 ft. Each cubic foot holds about 7.5 gallons. Using π = 3.14, about how many gallons does the full tank hold, to the nearest gallon?',
      choices: ['3,391 gallons', '848 gallons', '13,565 gallons', '1,130 gallons'],
      answer: 0,
      hint: 'Find the volume in cubic feet with V = πr²h, then convert to gallons.',
      why: ['Correct: 3.14 × 16 × 9 = 452.16 ft³, and 452.16 × 7.5 ≈ 3,391 gallons.', '848 gallons uses r instead of r² in the volume formula.', '13,565 gallons uses the diameter (8 ft) in place of the radius.', '1,130 gallons divides by 3 as if the tank were a cone.'],
      explain: 'V = πr²h = 3.14 × 4² × 9 = 3.14 × 144 = 452.16 ft³. Gallons: 452.16 × 7.5 = 3,391.2, about **3,391 gallons**.'
    },
    {
      type: 'fill',
      skill: 'Find volume of prisms and cylinders',
      stem: 'A camping tent is shaped like a triangular prism. Each triangular end has a base of 7 ft and a height of 5 ft, and the tent is 9 ft long. What is the volume of the tent?',
      answer: [157.5],
      suffix: 'ft³',
      hint: 'Find the area of the triangular base first, then multiply by the length.',
      explain: 'B = ½(7)(5) = 17.5 ft². V = Bh = 17.5 × 9 = **157.5 ft³**.'
    },
    {
      type: 'mc',
      skill: 'Find volume of pyramids, cones and spheres',
      stem: 'A cone-shaped paper cup has a radius of 1.5 inches and a height of 4 inches. Using π = 3.14, what is its volume, rounded to the nearest tenth of a cubic inch?',
      choices: ['28.3 in³', '9.4 in³', '6.3 in³', '37.7 in³'],
      answer: 1,
      hint: 'Use V = ⅓πr²h. Square 1.5 first.',
      why: ['28.3 in³ is the volume of a cylinder. A cone holds one-third of that.', 'Correct: ⅓ × 3.14 × 2.25 × 4 = 9.42 ≈ 9.4 in³.', '6.3 in³ uses r = 1.5 without squaring it.', '37.7 in³ squares the diameter (3 in) instead of the radius.'],
      explain: 'V = ⅓πr²h = ⅓ × 3.14 × 1.5² × 4 = ⅓ × 3.14 × 2.25 × 4 = ⅓ × 28.26 = 9.42, which rounds to **9.4 in³**.'
    },
    {
      type: 'mc',
      skill: 'Find volume of pyramids, cones and spheres',
      stem: 'The globe of a gumball machine is a sphere with a diameter of 18 inches. What is its **exact** volume in terms of π?',
      choices: ['324π in³', '7,776π in³', '972π in³', '2,916π in³'],
      answer: 2,
      hint: 'Use V = ⁴⁄₃πr³. What is the radius?',
      why: ['324π in² is the surface area, 4πr², not the volume.', '7,776π in³ cubes the diameter (18) instead of the radius (9).', 'Correct: r = 9, so V = ⁴⁄₃π(729) = 972π in³.', '2,916π in³ multiplies by 4 but forgets to divide by 3.'],
      explain: 'r = 18 ÷ 2 = 9 in, and r³ = 729. V = ⁴⁄₃π(729) = 4 × 243π = **972π in³** (about 3,052 in³).'
    },
    {
      type: 'fill',
      skill: 'Find volume of pyramids, cones and spheres',
      stem: 'A stone monument is a square pyramid. Each side of its square base is 9 m, and its height is 14 m. What is its volume?',
      answer: [378],
      suffix: 'm³',
      hint: 'Find the base area B first, then use V = ⅓Bh.',
      explain: 'B = 9 × 9 = 81 m². V = ⅓Bh = ⅓(81)(14) = 27 × 14 = **378 m³**.'
    },
    {
      type: 'mc',
      skill: 'Find a missing dimension from volume',
      stem: 'A cylindrical can holds 1,004.8 cm³ and has a radius of 4 cm. Using π = 3.14, how tall is the can?',
      choices: ['80 cm', '5 cm', '40 cm', '20 cm'],
      answer: 3,
      hint: 'Find the base area πr² first. Then divide the volume by it.',
      why: ['80 cm divides by 3.14 × 4, which uses r instead of r².', '5 cm divides by 3.14 × 8², which uses the diameter instead of the radius.', '40 cm divides by 2 × 3.14 × 4, the circumference, instead of the base area.', 'Correct: B = 3.14 × 16 = 50.24 cm², and 1,004.8 ÷ 50.24 = 20 cm.'],
      explain: 'B = πr² = 3.14 × 4² = 50.24 cm². Since V = Bh, h = 1,004.8 ÷ 50.24 = **20 cm**. Check: 50.24 × 20 = 1,004.8 ✓'
    },
    {
      type: 'fill',
      skill: 'Find a missing dimension from volume',
      stem: 'A cone-shaped pile of sand has an exact volume of 150π ft³ and a base radius of 5 ft. How tall is the pile?',
      answer: [18],
      suffix: 'ft',
      hint: 'Write ⅓π(5²)h = 150π. Divide both sides by π, then undo the ⅓.',
      explain: '⅓π(25)h = 150π → (25/3)h = 150 → 25h = 450 → **h = 18 ft**. Check: ⅓π(25)(18) = 150π ✓'
    },
    {
      type: 'dropdown',
      skill: 'Find volume of pyramids, cones and spheres',
      stem: 'A cylinder and a cone each have a radius of 3 cm and a height of 10 cm. In exact form, the cylinder holds [[0]] and the cone holds [[1]].',
      blanks: [
        { options: ['30π cm³', '90π cm³', '60π cm³', '270π cm³'], answer: 1 },
        { options: ['30π cm³', '90π cm³', '60π cm³', '270π cm³'], answer: 0 }
      ],
      hint: 'Find πr²h for the cylinder. The cone with the same radius and height holds a fixed fraction of that.',
      explain: 'Cylinder: πr²h = π(9)(10) = **90π cm³**. Cone: ⅓πr²h = ⅓(90π) = **30π cm³**, one-third of the matching cylinder.'
    }
  ]);

  P('m-surface-area', [
    {
      type: 'fill',
      skill: 'Find surface area of prisms from a net',
      stem: 'A closed storage bin is a rectangular box 12 in long, 8 in wide and 5 in tall. What is its total surface area?',
      answer: [392],
      suffix: 'in²',
      hint: 'Unfold the box into three pairs of matching rectangles.',
      explain: 'SA = 2lw + 2lh + 2wh = 2(12 × 8) + 2(12 × 5) + 2(8 × 5) = 192 + 120 + 80 = **392 in²**.'
    },
    {
      type: 'mc',
      skill: 'Find surface area of prisms from a net',
      stem: 'A box with **no lid** has a square bottom 10 cm on each side and is 6 cm tall. How many square centimeters of cardboard make up the box?',
      choices: ['440 cm²', '600 cm²', '340 cm²', '240 cm²'],
      answer: 2,
      hint: 'List the faces in the net: how many bottoms, tops and sides does an open box have?',
      why: ['440 cm² includes a lid. This box is open on top.', '600 cm³ is the volume, 10 × 10 × 6, not the cardboard area.', 'Correct: the bottom is 100 cm² and the four sides are 4 × 60 = 240 cm², for 340 cm² in all.', '240 cm² counts the four sides but leaves out the bottom.'],
      explain: 'An open box has one bottom and four sides. Bottom: 10 × 10 = 100 cm². Each side: 10 × 6 = 60 cm², so four sides = 240 cm². Total: 100 + 240 = **340 cm²**.'
    },
    {
      type: 'mc',
      skill: 'Use surface area formulas for solids',
      stem: 'A closed cylindrical tank has a radius of 5 ft and a height of 12 ft. The whole outside, including the top and bottom, will be painted. Using π = 3.14, what is the total surface area, rounded to the nearest square foot?',
      choices: ['377 ft²', '534 ft²', '942 ft²', '455 ft²'],
      answer: 1,
      hint: 'Use SA = 2πrh + 2πr². Count both circular ends.',
      why: ['377 ft² is only the curved side, 2πrh.', 'Correct: 2πrh = 376.8 and 2πr² = 157, so SA = 533.8 ≈ 534 ft².', '942 ft³ is the volume, πr²h, not the surface area.', '455 ft² adds only one circular end. A closed tank has two.'],
      explain: 'Curved side: 2πrh = 2 × 3.14 × 5 × 12 = 376.8 ft². Two ends: 2πr² = 2 × 3.14 × 25 = 157 ft². Total: 376.8 + 157 = 533.8, which rounds to **534 ft²**.'
    },
    {
      type: 'fill',
      skill: 'Use surface area formulas for solids',
      stem: 'A ball is a sphere with a radius of 7 cm. Give its **exact** surface area in terms of π: [[0]]π cm²',
      answer: [196],
      hint: 'Use SA = 4πr² and keep π as a symbol.',
      explain: 'SA = 4πr² = 4π(7²) = 4π(49) = **196π cm²**.'
    },
    {
      type: 'mc',
      skill: 'Work backward from surface area',
      stem: 'Exactly 486 square inches of paper covers all six faces of a cube-shaped gift box with no overlap. How long is one edge of the box?',
      choices: ['22 in', '81 in', '7.9 in', '9 in'],
      answer: 3,
      hint: 'A cube has 6 identical square faces. Find the area of one face first.',
      why: ['22 in takes the square root of 486 without first dividing by 6 faces.', '81 in² is the area of one face. Take its square root to get the edge.', '7.9 in is the cube root of 486, which treats 486 as a volume.', 'Correct: 486 ÷ 6 = 81 in² per face, and √81 = 9 in.'],
      explain: 'SA = 6s² → 486 = 6s² → s² = 81 → s = **9 in**. Check: 6 × 9² = 6 × 81 = 486 ✓'
    },
    {
      type: 'fill',
      skill: 'Work backward from surface area',
      stem: 'A closed rectangular prism has a total surface area of 166 m². Its base is 7 m by 3 m. What is its height?',
      answer: [6.2],
      suffix: 'm',
      hint: 'Use SA = ph + 2B. Subtract the top and bottom, then divide by the base perimeter.',
      explain: 'B = 7 × 3 = 21 m², so 2B = 42 m². Base perimeter p = 2(7 + 3) = 20 m. 166 − 42 = 124 = 20h → **h = 6.2 m**. Check: 2(21) + 2(7 × 6.2) + 2(3 × 6.2) = 42 + 86.8 + 37.2 = 166 ✓'
    },
    {
      type: 'mc',
      skill: 'Distinguish surface area from volume',
      stem: 'A company is designing a cylindrical oatmeal container. Which question is answered by finding the container’s **volume**?',
      choices: ['How many cubic inches of oats the container can hold', 'How much cardboard is needed to make the container', 'How large a paper label must be to wrap around the side', 'How much plastic film is needed to seal the outside'],
      answer: 0,
      hint: 'Volume measures what fits inside. Surface area measures what covers the outside.',
      why: ['Correct: the amount the container holds is measured in cubic units, which is volume.', 'Cardboard forms the outside of the container, so this needs surface area.', 'A label wraps the curved side, so this needs lateral surface area.', 'Sealing film covers the outside, so this needs surface area.'],
      explain: 'Only the amount of oats the container **holds** is a volume question (cubic inches). Cardboard, labels and film all cover the outside, so those are surface area questions (square inches).'
    },
    {
      type: 'drag',
      skill: 'Distinguish surface area from volume',
      stem: 'Sort each task by the measurement it requires.',
      items: ['Sealing the outside of a wooden deck box', 'Filling a sandbox with sand', 'Wrapping a gift box in paper', 'Pumping water into a swimming pool', 'Covering a can with a label', 'Pouring concrete into a block-shaped mold'],
      targets: [{ label: 'Surface area', answer: [0, 2, 4] }, { label: 'Volume', answer: [1, 3, 5] }],
      hint: 'Ask whether the task covers the outside or fills the inside.',
      explain: '**Surface area** covers the outside: sealing the deck box, wrapping the gift and labeling the can. **Volume** fills the inside: sand in the sandbox, water in the pool and concrete in the mold.'
    }
  ]);

  P('m-composite', [
    {
      type: 'mc',
      skill: 'Find area and volume of composite figures',
      stimulus: 'An L-shaped room is traced clockwise from its top-left corner. Every corner is a right angle.\n\n1. Top edge: 18 ft to the right\n2. Right edge: 7 ft down\n3. Inner step: 8 ft to the left\n4. Inner drop: 6 ft down\n5. Bottom edge: 10 ft to the left\n6. Left edge: 13 ft up, back to the start',
      stem: 'What is the floor area of the room?',
      choices: ['186 ft²', '234 ft²', '62 ft²', '282 ft²'],
      answer: 0,
      hint: 'Split the room into a top rectangle and a bottom rectangle, or start with the full 18 × 13 rectangle and remove the missing corner.',
      why: ['Correct: 18 × 7 = 126 ft² plus 10 × 6 = 60 ft² gives 186 ft².', '234 ft² is the full 18 × 13 rectangle. It still includes the missing 8 × 6 corner.', '62 ft is the perimeter of the room, not its area.', '282 ft² adds the missing corner (48 ft²) instead of subtracting it.'],
      explain: 'Top part: 18 × 7 = 126 ft². Bottom part: 10 × 6 = 60 ft². Total: **186 ft²**. Check: 18 × 13 = 234 ft², minus the missing 8 × 6 = 48 ft² corner, equals 186 ft² ✓'
    },
    {
      type: 'fill',
      skill: 'Find area and volume of composite figures',
      stem: 'A garden is a 14 m by 8 m rectangle with a semicircle attached to one of the 8 m sides. That 8 m side is the semicircle’s diameter. A fence will go around the **outside** of the whole garden only. Using π = 3.14, how many meters of fence are needed? Round to the nearest tenth.',
      answer: [48.6, 48.56],
      tol: 0.05,
      suffix: 'm',
      hint: 'The 8 m side shared with the semicircle is inside the garden, so it is not fenced. The curved edge is half a circle’s circumference.',
      explain: 'Straight edges: 14 + 8 + 14 = 36 m (the shared 8 m side is skipped). Curved edge: ½πd = ½ × 3.14 × 8 = 12.56 m. Total: 36 + 12.56 = 48.56 ≈ **48.6 m**.'
    },
    {
      type: 'mc',
      skill: 'Find area and volume of composite figures',
      stem: 'A grain silo is a cylinder with a radius of 3 m and a height of 10 m. It has a cone-shaped roof with the same 3 m radius and a height of 4 m. What is the **exact** total volume of the silo in terms of π?',
      choices: ['126π m³', '90π m³', '408π m³', '102π m³'],
      answer: 3,
      hint: 'Find the cylinder and cone volumes separately, then add. Remember the ⅓ for the cone.',
      why: ['126π m³ leaves out the ⅓ in the cone formula.', '90π m³ is only the cylinder. Add the cone roof.', '408π m³ uses 6 m, the diameter, as the radius in both formulas.', 'Correct: 90π + 12π = 102π m³.'],
      explain: 'Cylinder: πr²h = π(9)(10) = 90π m³. Cone: ⅓πr²h = ⅓π(9)(4) = 12π m³. Total: 90π + 12π = **102π m³**.'
    },
    {
      type: 'dropdown',
      skill: 'Find area and volume of composite figures',
      stem: 'A cube with 2 ft edges (SA = 24 ft²) sits centered on top of a closed box that is 6 ft long, 4 ft wide and 3 ft tall. The two separate surface areas add to [[0]]. After the cube is glued in place, the exposed surface area of the combined solid is [[1]].',
      blanks: [
        { options: ['132 ft²', '108 ft²', '96 ft²'], answer: 0 },
        { options: ['128 ft²', '124 ft²', '132 ft²', '108 ft²'], answer: 1 }
      ],
      hint: 'Box SA = 2lw + 2lh + 2wh. The 2 × 2 contact square is hidden on the box top and on the cube bottom.',
      explain: 'Box: 2(24) + 2(18) + 2(12) = 108 ft². Sum with the cube: 108 + 24 = **132 ft²**. The 2 × 2 = 4 ft² contact square is hidden twice (once on each solid), so exposed SA = 132 − 2(4) = **124 ft²**.'
    },
    {
      type: 'mc',
      skill: 'Subtract cutouts and holes',
      stem: 'A circular rug with a radius of 3 ft lies on a rectangular floor 12 ft by 10 ft. Using π = 3.14, how many square feet of the floor are **not** covered by the rug?',
      choices: ['101.16 ft²', '91.74 ft²', '6.96 ft²', '148.26 ft²'],
      answer: 1,
      hint: 'Find the floor area and the rug area, then decide whether to add or subtract.',
      why: ['101.16 ft² subtracts the rug’s circumference (2πr) instead of its area.', 'Correct: 120 − 3.14 × 9 = 120 − 28.26 = 91.74 ft².', '6.96 ft² uses 6 ft as the radius. The rug’s radius is 3 ft.', '148.26 ft² adds the rug’s area instead of subtracting it.'],
      explain: 'Floor: 12 × 10 = 120 ft². Rug: πr² = 3.14 × 3² = 28.26 ft². Uncovered floor: 120 − 28.26 = **91.74 ft²**.'
    },
    {
      type: 'fill',
      skill: 'Subtract cutouts and holes',
      stem: 'A wooden picture frame is a rectangle 20 in by 16 in on the outside. The rectangular opening for the picture is 14 in by 10 in. What is the area of the wood?',
      answer: [180],
      suffix: 'in²',
      hint: 'The wood is what remains after the opening is removed from the outer rectangle.',
      explain: 'Outer rectangle: 20 × 16 = 320 in². Opening: 14 × 10 = 140 in². Wood: 320 − 140 = **180 in²**.'
    },
    {
      type: 'mc',
      skill: 'Use scale factors for length, area and volume',
      stem: 'On a blueprint, ¼ inch represents 1 foot. A rectangular room on the blueprint measures 3 inches by 2.5 inches. What is the actual floor area of the room?',
      choices: ['7.5 ft²', '30 ft²', '120 ft²', '480 ft²'],
      answer: 2,
      hint: 'Convert each blueprint length to feet before you multiply.',
      why: ['7.5 is the blueprint area in square inches, not the real area.', '30 ft² multiplies the blueprint area by 4, the length scale. Area scales by the square of that factor.', 'Correct: the room is 12 ft by 10 ft, so the area is 120 ft².', '480 ft² multiplies the blueprint area by 4³ = 64, which is the scale factor for volume.'],
      explain: 'Each inch on the blueprint is 4 ft. Room: 3 × 4 = 12 ft by 2.5 × 4 = 10 ft. Area: 12 × 10 = **120 ft²**. Check: blueprint area 7.5 in² × 4² = 120 ✓'
    },
    {
      type: 'fill',
      skill: 'Use scale factors for length, area and volume',
      stem: 'A small cylindrical can holds 12 fluid ounces. A larger can has the same shape, but its radius and its height are each 1.5 times as long. How many fluid ounces does the larger can hold?',
      answer: [40.5],
      suffix: 'fl oz',
      hint: 'When every length is multiplied by k, volume is multiplied by k³.',
      explain: 'Volume scales by k³ = 1.5³ = 1.5 × 1.5 × 1.5 = 3.375. Larger can: 12 × 3.375 = **40.5 fl oz**.'
    }
  ]);
})();
