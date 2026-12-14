/* Extra practice · Math Unit 4. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u4-exponents.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-exponents', [
    {
      type: 'mc',
      skill: 'Evaluate powers',
      stem: 'A lab starts a culture with 50 cells. The number of cells doubles every hour. How many cells are there after 6 hours?',
      choices: ['600', '1,600', '3,200', '6,400'],
      answer: 2,
      hint: 'After 6 doublings, the starting count has been multiplied by 2 six times.',
      why: [
        'That is 50 × 2 × 6, which treats doubling as adding a fixed amount each hour.',
        'That is 50 × 2^5, which counts only 5 doublings.',
        'Correct: 50 × 2^6 = 50 × 64 = 3,200.',
        'That is 50 × 2^7, which counts one doubling too many.'
      ],
      explain: 'Each hour multiplies the count by 2, so after 6 hours the count is 50 × 2^6. Since 2^6 = 64, the total is 50 × 64 = **3,200 cells**.'
    },
    {
      type: 'fill',
      skill: 'Evaluate powers',
      stem: 'Evaluate: (−3)^3 + 4^0',
      answer: [-26],
      hint: 'Count the negative factors in (−3)^3. Then recall what any nonzero number to the power 0 equals.',
      explain: '(−3)^3 = (−3)(−3)(−3) = −27, since three negative factors leave a negative result. 4^0 = 1. So −27 + 1 = **−26**.'
    },
    {
      type: 'mc',
      skill: 'Evaluate powers',
      stem: 'Which expression has a negative value?',
      choices: ['(−5)^2', '−5^2', '5^{-2}', '(−5)^0'],
      answer: 1,
      hint: 'Check where each negative sign sits: inside the parentheses, in front of the power, or in the exponent.',
      why: [
        'The parentheses include the negative sign, so (−5)(−5) = 25, which is positive.',
        'Correct: without parentheses only the 5 is squared, so −5^2 = −(25) = −25.',
        'A negative exponent means “1 over,” so 5^{-2} = \\frac{1}{25}, which is positive.',
        'Any nonzero number to the power 0 equals 1, which is positive.'
      ],
      explain: 'Only −5^2 is negative. The exponent applies to 5 alone, so −5^2 = −25. The others equal 25, \\frac{1}{25} and 1.'
    },
    {
      type: 'dropdown',
      skill: 'Evaluate powers',
      stem: 'The value of 6^{-2} is [[0]], and the value of 64^{1/3} is [[1]].',
      blanks: [
        { options: ['−36', '1/36', '−12', '1/12'], answer: 1 },
        { options: ['4', '8', '21.3', '192'], answer: 0 }
      ],
      hint: 'A negative exponent means “1 over” the positive power. A denominator of 3 in the exponent means a cube root.',
      explain: '6^{-2} = \\frac{1}{6^2} = **\\frac{1}{36}**. 64^{1/3} = \\sqrt[3]{64} = **4**, because 4 × 4 × 4 = 64. Dividing 64 by 3 (about 21.3) or multiplying by 3 (192) treats the exponent as ordinary multiplication.'
    },
    {
      type: 'mc',
      skill: 'Use the exponent rules',
      stem: 'Simplify: (4a^3b^2)(−2ab^5)',
      choices: ['−8a^3b^{10}', '2a^4b^7', '−8a^3b^7', '−8a^4b^7'],
      answer: 3,
      hint: 'Multiply the numbers. For each variable, add the exponents. A variable with no written exponent has exponent 1.',
      why: [
        'This multiplies the b exponents and leaves out the a in the second factor.',
        'This adds 4 and −2 instead of multiplying them.',
        'This forgets that a by itself means a^1, so a^3 · a = a^4.',
        'Correct: 4 × (−2) = −8, a^{3+1} = a^4 and b^{2+5} = b^7.'
      ],
      explain: 'Multiply the numbers: 4 × (−2) = −8. Add exponents for each base: a^3 · a^1 = a^4 and b^2 · b^5 = b^7. Answer: **−8a^4b^7**.'
    },
    {
      type: 'mc',
      skill: 'Use the exponent rules',
      stem: 'Simplify: \\frac{18m^7n^3}{6m^2n}',
      choices: ['3m^5n^2', '12m^5n^2', '3m^{3.5}n^3', '3m^9n^4'],
      answer: 0,
      hint: 'Divide the numbers. Subtract the exponents for each variable, remembering n means n^1.',
      why: [
        'Correct: 18 ÷ 6 = 3, m^{7−2} = m^5 and n^{3−1} = n^2.',
        'This subtracts 18 − 6 instead of dividing.',
        'This divides the m exponents and does not cancel any n.',
        'This adds the exponents, which is the rule for multiplying, not dividing.'
      ],
      explain: '18 ÷ 6 = 3. m^7 ÷ m^2 = m^{7−2} = m^5. n^3 ÷ n^1 = n^{3−1} = n^2. Answer: **3m^5n^2**.'
    },
    {
      type: 'fill',
      skill: 'Use the exponent rules',
      stem: 'Simplify \\frac{x^4 · x^{-1}}{x^2} to a single power of x. The exponent is [[0]].',
      answer: [1],
      hint: 'Combine the top first by adding exponents. Then subtract the exponent on the bottom.',
      explain: 'Top: x^4 · x^{-1} = x^{4 + (−1)} = x^3. Divide: x^3 ÷ x^2 = x^{3−2} = x^1. The exponent is **1**, so the expression simplifies to x.'
    },
    {
      type: 'multi',
      skill: 'Use the exponent rules',
      stem: 'Which expressions are equivalent to x^{12}? Select all that apply.',
      choices: ['x^6 · x^6', '(x^3)^4', 'x^3 · x^4', '\\frac{x^{24}}{x^2}', '(x^2)^6'],
      answer: [0, 1, 4],
      hint: 'Multiplying same bases adds exponents, dividing subtracts them, and a power of a power multiplies them.',
      why: [
        'Correct: multiplying same bases adds exponents, 6 + 6 = 12.',
        'Correct: a power of a power multiplies exponents, 3 × 4 = 12.',
        'Multiplying same bases adds exponents: 3 + 4 = 7, so this is x^7.',
        'Dividing subtracts exponents: 24 − 2 = 22, so this is x^{22}. Dividing 24 by 2 is the trap.',
        'Correct: a power of a power multiplies exponents, 2 × 6 = 12.'
      ],
      explain: 'x^6 · x^6 = x^{12}, (x^3)^4 = x^{12} and (x^2)^6 = x^{12}. But x^3 · x^4 = x^7 and \\frac{x^{24}}{x^2} = x^{22}.'
    }
  ]);

  P('m-roots', [
    {
      type: 'mc',
      skill: 'Find square and cube roots',
      stem: 'A cube-shaped storage tank has a volume of 343 cubic feet. How long is each edge of the tank?',
      choices: ['18.5 ft', '114.3 ft', '49 ft', '7 ft'],
      answer: 3,
      hint: 'The volume of a cube is edge × edge × edge. What number used as a factor three times makes 343?',
      why: [
        'That is about \\sqrt{343}, a square root. A cube needs the cube root.',
        'That is 343 ÷ 3, which treats the cube root as division by 3.',
        'That is 7^2, the area of one face, not the edge length.',
        'Correct: 7 × 7 × 7 = 343, so each edge is 7 feet.'
      ],
      explain: 'Volume of a cube = edge^3, so the edge is \\sqrt[3]{343}. Since 7 × 7 = 49 and 49 × 7 = 343, each edge is **7 feet**.'
    },
    {
      type: 'fill',
      skill: 'Find square and cube roots',
      stem: 'A square rug covers 169 square feet. How many feet of binding tape are needed to go once around its edge?',
      answer: [52],
      suffix: 'feet',
      hint: 'Find the side length first. Then add up all four sides.',
      explain: 'The side is \\sqrt{169} = 13 feet, because 13 × 13 = 169. The distance around is 4 × 13 = **52 feet**.'
    },
    {
      type: 'mc',
      skill: 'Find square and cube roots',
      stem: 'Solve: x^2 + 7 = 88',
      choices: ['x = 9 or x = −9', 'x = 9 only', 'x = 40.5 or x = −40.5', 'x = \\sqrt{95} or x = −\\sqrt{95}'],
      answer: 0,
      hint: 'Get x^2 by itself first. Then ask which numbers square to that value.',
      why: [
        'Correct: x^2 = 81, and both 9^2 and (−9)^2 equal 81.',
        '9 works, but (−9)^2 = 81 too, so there are two solutions.',
        'This divides 81 by 2 instead of taking the square root.',
        'This adds 7 to 88 instead of subtracting it.'
      ],
      explain: 'Subtract 7 from both sides: x^2 = 81. Both 9 × 9 and (−9) × (−9) equal 81, so **x = 9 or x = −9**.'
    },
    {
      type: 'mc',
      skill: 'Estimate a square root',
      stem: 'Which value is closest to \\sqrt{70}?',
      choices: ['8.1', '8.4', '8.9', '35'],
      answer: 1,
      hint: 'Find the perfect squares on each side of 70. Which one is 70 closer to?',
      why: [
        '8.1^2 is about 65.6, which is too small. 70 is not that close to 64.',
        'Correct: 64 < 70 < 81 and 70 is closer to 64, so the root is a bit under halfway from 8 to 9. 8.4^2 = 70.56.',
        '8.9^2 is about 79.2, which is too large. 70 is closer to 64 than to 81.',
        'That is half of 70. A square root is not half the number: 35^2 = 1,225.'
      ],
      explain: '8^2 = 64 and 9^2 = 81, so \\sqrt{70} is between 8 and 9. 70 is 6 above 64 and 11 below 81, so it is closer to 8: about **8.4** (8.37).'
    },
    {
      type: 'dropdown',
      skill: 'Estimate a square root',
      stem: '\\sqrt{118} is between [[0]] and [[1]], and it is closer to [[2]].',
      blanks: [
        { options: ['9', '10', '11', '12'], answer: 1 },
        { options: ['9', '10', '11', '12'], answer: 2 },
        { options: ['9', '10', '11', '12'], answer: 2 }
      ],
      hint: 'List the perfect squares near 118: 81, 100, 121, 144.',
      explain: '10^2 = 100 and 11^2 = 121, so \\sqrt{118} is between **10** and **11**. 118 is only 3 below 121 but 18 above 100, so it is closer to **11** (about 10.86).'
    },
    {
      type: 'mc',
      skill: 'Estimate a square root',
      stem: 'A square banner has an area of 200 square inches. Which is the best estimate of the length of one side?',
      choices: ['100 in', '13.2 in', '14.1 in', '14.9 in'],
      answer: 2,
      hint: '14^2 = 196 and 15^2 = 225. Where does 200 fall between them?',
      why: [
        'That is half of 200. Check it: 100 × 100 = 10,000 square inches.',
        '13.2^2 is about 174, which is well under 200.',
        'Correct: 200 is just above 196 = 14^2, so the side is a little over 14. 14.1^2 = 198.81.',
        '14.9^2 is about 222, which is too large. 200 is much closer to 196 than to 225.'
      ],
      explain: 'Side = \\sqrt{200}. Since 14^2 = 196 and 15^2 = 225, and 200 is only 4 above 196, the side is just over 14: about **14.1 inches** (14.14).'
    },
    {
      type: 'mc',
      skill: 'Simplify a square root',
      stem: 'Simplify \\sqrt{98}.',
      choices: ['7\\sqrt{2}', '2\\sqrt{7}', '49\\sqrt{2}', '7\\sqrt{14}'],
      answer: 0,
      hint: 'Find the largest perfect square that divides 98.',
      why: [
        'Correct: 98 = 49 × 2 and \\sqrt{49} = 7. Check: 7^2 × 2 = 98.',
        'This swaps the pieces. Check: 2^2 × 7 = 28, not 98.',
        'This moves 49 outside without taking its square root. Check: 49^2 × 2 = 4,802.',
        'This splits 98 as 7 × 14, but 7 is not a perfect square. Check: 7^2 × 14 = 686.'
      ],
      explain: 'The largest perfect square factor of 98 is 49: 98 = 49 × 2. So \\sqrt{98} = \\sqrt{49} × \\sqrt{2} = **7\\sqrt{2}**. Check: 7^2 × 2 = 49 × 2 = 98.'
    },
    {
      type: 'multi',
      skill: 'Simplify a square root',
      stem: 'Which expressions are equal to 4\\sqrt{5}? Select all that apply.',
      choices: ['\\sqrt{80}', '\\sqrt{20}', '2\\sqrt{20}', '\\sqrt{16} × \\sqrt{5}', '\\sqrt{40}'],
      answer: [0, 2, 3],
      hint: 'Square the outside number and multiply by what is inside: 4\\sqrt{5} = \\sqrt{4^2 × 5}.',
      why: [
        'Correct: 80 = 16 × 5, so \\sqrt{80} = 4\\sqrt{5}.',
        '\\sqrt{20} = \\sqrt{4 × 5} = 2\\sqrt{5}, only half of 4\\sqrt{5}.',
        'Correct: \\sqrt{20} = 2\\sqrt{5}, so 2\\sqrt{20} = 2 × 2\\sqrt{5} = 4\\sqrt{5}.',
        'Correct: \\sqrt{16} = 4, so this is 4\\sqrt{5}.',
        '\\sqrt{40} = \\sqrt{4 × 10} = 2\\sqrt{10}, which is about 6.3, not about 8.9.'
      ],
      explain: '4\\sqrt{5} = \\sqrt{16} × \\sqrt{5} = \\sqrt{80} (about 8.94). \\sqrt{80}, 2\\sqrt{20} and \\sqrt{16} × \\sqrt{5} all match. \\sqrt{20} = 2\\sqrt{5} and \\sqrt{40} = 2\\sqrt{10} do not.'
    }
  ]);

  P('m-sci-notation', [
    {
      type: 'mc',
      skill: 'Write numbers in scientific notation',
      stem: 'A data center stores about 2,600,000,000,000 bytes of backups. Which is this number in scientific notation?',
      choices: ['26 × 10^{11}', '2.6 × 10^{-12}', '2.6 × 10^{12}', '2.6 × 10^{13}'],
      answer: 2,
      hint: 'Place the decimal point right after the 2 and count how many places it moved.',
      why: [
        'This equals the right value, but the front number 26 is not less than 10.',
        'The number is very large, so the exponent must be positive.',
        'Correct: the point moves 12 places left to make 2.6.',
        'This counts all 13 digits instead of the 12 places the point moves.'
      ],
      explain: '2,600,000,000,000 has 13 digits. Moving the point from the end to just after the 2 takes **12** places, so the number is **2.6 × 10^{12}**.'
    },
    {
      type: 'fill',
      skill: 'Write numbers in scientific notation',
      stem: 'A pollen grain is 0.000025 meter wide. Written as 2.5 × 10^n meters, what is n? n = [[0]]',
      answer: [-5],
      hint: 'Count the places the point moves right to land just after the 2. Is the number less than 1?',
      explain: '0.000025 → 2.5 takes 5 moves to the right. The number is less than 1, so the exponent is negative: n = **−5**. Check: 2.5 × 10^{-5} = 0.000025.'
    },
    {
      type: 'mc',
      skill: 'Write numbers in scientific notation',
      stem: 'Which of these numbers is written correctly in scientific notation?',
      choices: ['0.75 × 10^4', '12.5 × 10^{-3}', '75 × 10^2', '7.5 × 10^{-3}'],
      answer: 3,
      hint: 'The front number must be at least 1 and less than 10.',
      why: [
        'The front number 0.75 is less than 1.',
        'The front number 12.5 is not less than 10.',
        'The front number 75 is not less than 10.',
        'Correct: 7.5 is between 1 and 10. A negative exponent is allowed.'
      ],
      explain: 'Only **7.5 × 10^{-3}** has a front number that is at least 1 and less than 10. A negative exponent is fine; it just means the number is small (0.0075).'
    },
    {
      type: 'fill',
      skill: 'Convert to standard form',
      stem: 'A virus particle measures 3.09 × 10^{-5} centimeter across. Write this length in standard form.',
      answer: [0.0000309],
      tol: 1e-12,
      suffix: 'cm',
      hint: 'A negative exponent makes the number smaller: move the point 5 places left and fill the empty places with zeros.',
      explain: 'Move the point 5 places left: 3.09 → 0.309 → 0.0309 → 0.00309 → 0.000309 → **0.0000309**.'
    },
    {
      type: 'mc',
      skill: 'Convert to standard form',
      stem: 'A state reports that 3.8 × 10^7 people used its parks last year. Which is this number in standard form?',
      choices: ['38,000,000', '3,800,000', '380,000,000', '0.00000038'],
      answer: 0,
      hint: 'Move the decimal point 7 places right. The first move passes the 8.',
      why: [
        'Correct: moving the point 7 places right gives 38,000,000.',
        'This moves the point only 6 places.',
        'This tacks seven zeros onto 38 instead of moving the point 7 places.',
        'This moves the point left. A positive exponent makes the number larger.'
      ],
      explain: '3.8 × 10^7 = 3.8 × 10,000,000. Moving the point 7 places right (one move passes the 8, then six zeros) gives **38,000,000**.'
    },
    {
      type: 'mc',
      skill: 'Multiply, divide and compare in scientific notation',
      stem: 'A web server handles about 4.5 × 10^6 requests per hour. At that rate, how many requests does it handle in 8 × 10^2 hours?',
      choices: ['3.6 × 10^8', '3.6 × 10^9', '1.25 × 10^9', '3.6 × 10^{12}'],
      answer: 1,
      hint: 'Multiply the front numbers and add the exponents. Then make sure the front number is less than 10.',
      why: [
        'This stops at 36 × 10^8 and moves the point without raising the exponent by 1.',
        'Correct: 4.5 × 8 = 36 and 10^{6+2} = 10^8, so 36 × 10^8 = 3.6 × 10^9.',
        'This adds the front numbers (4.5 + 8 = 12.5) instead of multiplying.',
        'This multiplies the exponents (6 × 2 = 12) instead of adding them.'
      ],
      explain: 'Total = (4.5 × 10^6)(8 × 10^2). Front numbers: 4.5 × 8 = 36. Powers: 10^{6+2} = 10^8. 36 × 10^8 = 3.6 × 10^1 × 10^8 = **3.6 × 10^9** requests.'
    },
    {
      type: 'drag',
      skill: 'Multiply, divide and compare in scientific notation',
      stem: 'Four seed samples have these masses in kilograms. Order them from **lightest** to **heaviest**.',
      items: ['6.1 × 10^{-3}', '5.8 × 10^{-2}', '9.4 × 10^{-3}', '2 × 10^{-2}'],
      targets: [{ label: 'Lightest', answer: [0] }, { label: '2nd', answer: [2] }, { label: '3rd', answer: [3] }, { label: 'Heaviest', answer: [1] }],
      layout: 'row',
      hint: 'Compare exponents first: 10^{-2} is larger than 10^{-3}. Then compare front numbers that share an exponent.',
      explain: 'In standard form: 6.1 × 10^{-3} = 0.0061, 9.4 × 10^{-3} = 0.0094, 2 × 10^{-2} = 0.02 and 5.8 × 10^{-2} = 0.058. So 0.0061 < 0.0094 < 0.02 < 0.058.'
    },
    {
      type: 'fill',
      skill: 'Multiply, divide and compare in scientific notation',
      stem: 'A streaming service earned 7.2 × 10^9 dollars in one year from 6 × 10^7 subscribers. What was the average revenue per subscriber?',
      answer: [120],
      prefix: '$',
      hint: 'Divide the revenue by the number of subscribers: divide the front numbers and subtract the exponents.',
      explain: '\\frac{7.2 × 10^9}{6 × 10^7} = (7.2 ÷ 6) × 10^{9−7} = 1.2 × 10^2 = **$120** per subscriber.'
    }
  ]);
})();
