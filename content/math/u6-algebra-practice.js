/* Extra practice · Math Unit 6. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u6-algebra.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-expressions', [
    {
      type: 'mc',
      skill: 'Identify variables, terms and coefficients',
      stem: 'In the expression 4w^3 − w + 11, what is the coefficient of w?',
      choices: ['4', '−1', '11', '3'],
      answer: 1,
      hint: 'Look at the term with w alone (not w^3). What number is hiding in front of it?',
      why: ['4 is the coefficient of w^3, a different term.', 'Correct: −w means −1 · w, so the coefficient is −1.', '11 has no variable; it is the constant term.', '3 is the exponent on w^3, not a coefficient.'],
      explain: 'The term with w is **−w**. A variable with no number written in front has a coefficient of 1, and the minus sign stays with it, so the coefficient is **−1**.'
    },
    {
      type: 'multi',
      skill: 'Identify variables, terms and coefficients',
      stem: 'Consider the expression 2a^2 − 9a + 5 − a^2. Which statements are true? Select all that apply.',
      choices: ['As written, the expression has four terms.', '2a^2 and −a^2 are like terms.', 'The constant term is −5.', 'The coefficient of a is 9.'],
      answer: [0, 1],
      hint: 'Terms are separated by + and − signs, and each sign belongs to the term after it.',
      why: ['Correct: the terms are 2a^2, −9a, 5 and −a^2.', 'Correct: both have the variable part a^2, so they are like terms.', 'The 5 has a plus sign in front of it, so the constant is +5.', 'The minus sign belongs to the term, so the coefficient of a is −9.'],
      explain: 'Split at each + or − sign: **2a^2**, **−9a**, **+5** and **−a^2**, so there are four terms. 2a^2 and −a^2 share the variable part a^2, so they are like terms. The constant is **5** and the coefficient of a is **−9**.'
    },
    {
      type: 'fill',
      skill: 'Evaluate an algebraic expression',
      stem: 'Evaluate 3x^2 − 4x when x = −2.',
      answer: [20],
      hint: 'Write (−2) in parentheses everywhere you see x. Square before you multiply.',
      explain: '3(−2)^2 − 4(−2) = 3(4) + 8 = 12 + 8 = **20**.'
    },
    {
      type: 'mc',
      skill: 'Evaluate an algebraic expression',
      stem: 'What is the value of −x^2 + 6 when x = 4?',
      choices: ['22', '10', '−10', '−2'],
      answer: 2,
      hint: 'The exponent applies to x only. The negative sign is applied after squaring.',
      why: ['This squares −4 instead of squaring 4 and then taking the opposite.', 'This subtracts 6 from 16 instead of adding 6 to −16.', 'Correct: −(4^2) + 6 = −16 + 6 = −10.', 'This doubles 4 instead of squaring it: −8 + 6 = −2.'],
      explain: 'Replace x with 4: −(4)^2 + 6. Square first: 4^2 = 16. Then apply the negative: −16 + 6 = **−10**.'
    },
    {
      type: 'fill',
      skill: 'Evaluate an algebraic expression',
      stem: 'An online store charges shipping of S = 7.50 + 0.80p dollars for a package that weighs p pounds. What is the shipping charge for a 15-pound package?',
      prefix: '$',
      answer: [19.5, '19.50'],
      hint: 'Multiply 0.80 by 15 before adding the base charge.',
      explain: 'S = 7.50 + 0.80(15) = 7.50 + 12.00 = **$19.50**.'
    },
    {
      type: 'mc',
      skill: 'Translate words into an expression',
      stem: 'Which expression means "the product of 5 and the sum of a number and 2"?',
      choices: ['5n + 2', '5 + (n + 2)', 'n + 2 · 5', '5(n + 2)'],
      answer: 3,
      hint: 'Find the sum first, then multiply the whole sum by 5.',
      why: ['This multiplies only n by 5 instead of the whole sum.', 'A product means multiply, not add.', 'By order of operations this means n + 10, so only the 2 is multiplied.', 'Correct: the sum n + 2 is grouped in parentheses and multiplied by 5.'],
      explain: '"The sum of a number and 2" is n + 2. "The product of 5 and" that sum multiplies the whole group: **5(n + 2)**.'
    },
    {
      type: 'dropdown',
      skill: 'Translate words into an expression',
      stem: 'Kendra is k years old. Her father is 4 years more than 3 times her age, so his age is [[0]]. Her cousin is half her age, so the cousin\'s age is [[1]].',
      blanks: [
        { options: ['3k + 4', '4k + 3', '3(k + 4)'], answer: 0 },
        { options: ['k − 2', 'k ÷ 2', '2k'], answer: 1 }
      ],
      hint: 'Build each age step by step from k: multiply first, then add.',
      explain: '"3 times her age" is 3k, and "4 more than" that adds 4: **3k + 4**. Half her age divides k by 2: **k ÷ 2** (also written \\frac{k}{2}).'
    },
    {
      type: 'mc',
      skill: 'Translate words into an expression',
      stem: 'At 6 p.m. the temperature was 8°F. It fell 3 degrees each hour. Which expression gives the temperature h hours after 6 p.m.?',
      choices: ['8 − 3h', '3h − 8', '(8 − 3)h', '8h − 3'],
      answer: 0,
      hint: 'Which amount is the starting value, and which amount repeats every hour?',
      why: ['Correct: start at 8 and subtract 3 for each of the h hours.', 'This starts at −8 and rises, the opposite of what happens.', 'This multiplies the starting temperature by h as well.', 'This multiplies the starting temperature by h and drops only 3 degrees in total.'],
      explain: 'The temperature starts at 8 and drops 3 degrees per hour, so after h hours it has dropped 3h degrees: **8 − 3h**. Check: after 2 hours, 8 − 6 = 2°F.'
    }
  ]);

  P('m-polynomials', [
    {
      type: 'mc',
      skill: 'Classify polynomials and use standard form',
      stem: 'Which polynomial is a trinomial of degree 4?',
      choices: ['x^4 + 3x', '2x^4 − x^2 + 7', '4x^3 + x^2 − x + 1', 'x^2 + 4x + 4'],
      answer: 1,
      hint: 'A trinomial has exactly three terms. The degree is the highest exponent.',
      why: ['This has degree 4 but only two terms, so it is a binomial.', 'Correct: three terms, and the highest exponent is 4.', 'This has four terms and degree 3.', 'This is a trinomial, but its degree is 2.'],
      explain: 'Count the terms and find the highest exponent. **2x^4 − x^2 + 7** has three terms (a trinomial) and highest exponent 4 (degree 4).'
    },
    {
      type: 'dropdown',
      skill: 'Classify polynomials and use standard form',
      stem: 'Written in standard form, 4 − 7x^2 + x^3 becomes [[0]]. Its degree is [[1]].',
      blanks: [
        { options: ['x³ − 7x² + 4', '4 − 7x² + x³', '−7x² + x³ + 4'], answer: 0 },
        { options: ['2', '3', '7'], answer: 1 }
      ],
      hint: 'Standard form lists terms from the highest exponent to the lowest.',
      explain: 'Order the terms by exponent from highest to lowest, keeping each sign with its term: **x^3 − 7x^2 + 4**. The highest exponent is 3, so the degree is **3**.'
    },
    {
      type: 'mc',
      skill: 'Combine like terms',
      stem: 'Simplify: 9y − 4y^2 + 3 − 2y + y^2',
      choices: ['−5y^2 + 7y + 3', '−3y^2 + 11y + 3', '−3y^2 + 7y + 3', '4y + 3'],
      answer: 2,
      hint: 'Group the y^2 terms, the y terms and the constants separately. Keep each sign with its term.',
      why: ['−4y^2 + y^2 is −3y^2, not −5y^2.', 'The y terms are 9y − 2y, not 9y + 2y.', 'Correct: −4y^2 + y^2 = −3y^2 and 9y − 2y = 7y.', 'y^2 terms and y terms are not like terms, so they cannot be combined.'],
      explain: 'y^2 terms: −4y^2 + y^2 = −3y^2. y terms: 9y − 2y = 7y. Constant: 3. In standard form: **−3y^2 + 7y + 3**.'
    },
    {
      type: 'fill',
      skill: 'Combine like terms',
      stem: 'Simplify (8a − 3) − (5a − 7). The result is 3a + [[0]]',
      answer: [4],
      hint: 'The minus sign in front of the second group changes the sign of every term inside it.',
      explain: 'Distribute the subtraction: 8a − 3 − 5a + 7. Combine: (8a − 5a) + (−3 + 7) = 3a + **4**.'
    },
    {
      type: 'mc',
      skill: 'Use the distributive property',
      stem: 'Simplify: 5(2x − 1) − 3(x − 4)',
      choices: ['7x − 17', '13x + 7', '7x − 9', '7x + 7'],
      answer: 3,
      hint: 'Distribute −3, not just 3, to both terms in the second group.',
      why: ['This multiplies −3 by −4 and gets −12 instead of +12.', 'Subtracting 3x from 10x gives 7x, not 13x.', 'This multiplies −3 by x but not by −4.', 'Correct: 10x − 5 − 3x + 12 = 7x + 7.'],
      explain: '5(2x − 1) = 10x − 5. −3(x − 4) = −3x + 12. Combine: 10x − 3x − 5 + 12 = **7x + 7**.'
    },
    {
      type: 'mc',
      skill: 'Use the distributive property',
      stem: 'A rectangular rug is 3x feet wide and (2x + 5) feet long. Which expression gives its area in square feet?',
      choices: ['6x^2 + 15x', '6x^2 + 5', '5x^2 + 15x', '10x + 10'],
      answer: 0,
      hint: 'Area = width × length. Multiply 3x by each term in the parentheses.',
      why: ['Correct: 3x · 2x = 6x^2 and 3x · 5 = 15x.', 'This multiplies 3x by 2x but forgets to multiply 3x by 5.', 'This adds the coefficients 3 and 2 instead of multiplying them.', 'This is the perimeter, 2(3x) + 2(2x + 5), not the area.'],
      explain: 'Area = 3x(2x + 5) = 3x · 2x + 3x · 5 = **6x^2 + 15x** square feet.'
    },
    {
      type: 'mc',
      skill: 'Add, subtract and multiply polynomials',
      stem: 'Multiply: (3x − 2)(2x + 5)',
      choices: ['6x^2 − 10', '6x^2 + 19x − 10', '6x^2 − 11x − 10', '6x^2 + 11x − 10'],
      answer: 3,
      hint: 'Multiply each term in the first binomial by each term in the second, then combine the two middle terms.',
      why: ['This keeps only the first and last products and skips the middle terms.', 'The inner product is (−2)(2x) = −4x, so the middle terms are 15x − 4x.', 'The outer product is 3x · 5 = +15x, so the middle term is positive.', 'Correct: 6x^2 + 15x − 4x − 10 = 6x^2 + 11x − 10.'],
      explain: 'First: 3x · 2x = 6x^2. Outer: 3x · 5 = 15x. Inner: −2 · 2x = −4x. Last: −2 · 5 = −10. Combine: **6x^2 + 11x − 10**.'
    },
    {
      type: 'multi',
      skill: 'Add, subtract and multiply polynomials',
      stem: 'Which expressions are equivalent to (x − 3)^2? Select all that apply.',
      choices: ['x^2 − 9', 'x^2 − 6x + 9', '(x − 3)(x − 3)', 'x^2 + 9'],
      answer: [1, 2],
      hint: 'Squaring means multiplying the binomial by itself. Check by substituting x = 1.',
      why: ['This squares each term but skips the two middle products. At x = 1 it gives −8, not 4.', 'Correct: (x − 3)(x − 3) = x^2 − 3x − 3x + 9.', 'Correct: squaring means multiplying by itself.', 'This misses the middle term −6x. At x = 1 it gives 10, not 4.'],
      explain: '(x − 3)^2 = (x − 3)(x − 3) = x^2 − 3x − 3x + 9 = **x^2 − 6x + 9**. Check with x = 1: (1 − 3)^2 = 4 and 1 − 6 + 9 = 4.'
    }
  ]);

  P('m-factoring', [
    {
      type: 'mc',
      skill: 'Factor out a greatest common factor',
      stem: 'Factor completely: 9x^4 − 21x^2',
      choices: ['3(3x^4 − 7x^2)', '3x^2(3x^2 − 7)', 'x^2(9x^2 − 21)', '3x(3x^3 − 7x)'],
      answer: 1,
      hint: 'Find the GCF of 9 and 21, then the lowest power of x that appears in both terms.',
      why: ['Both terms still share x^2, so this is not factored completely.', 'Correct: the GCF is 3x^2, which leaves 3x^2 − 7.', '9 and 21 still share a factor of 3.', 'Both terms in parentheses still share x, so x^2 is the full variable GCF.'],
      explain: 'GCF of 9 and 21 is 3. The lowest power of x is x^2. So the GCF is 3x^2: 9x^4 ÷ 3x^2 = 3x^2 and 21x^2 ÷ 3x^2 = 7. Result: **3x^2(3x^2 − 7)**.'
    },
    {
      type: 'fill',
      skill: 'Factor out a greatest common factor',
      stem: 'Factor completely: 16n^2 + 40n = 8n(2n + [[0]])',
      answer: [5],
      hint: 'Divide 40n by the GCF, 8n.',
      explain: '16n^2 ÷ 8n = 2n and 40n ÷ 8n = **5**, so 16n^2 + 40n = 8n(2n + 5). Check: 8n · 2n + 8n · 5 = 16n^2 + 40n.'
    },
    {
      type: 'mc',
      skill: 'Factor x^2 + bx + c',
      stem: 'Factor: x^2 − 2x − 48',
      choices: ['(x + 8)(x − 6)', '(x − 12)(x + 4)', '(x − 8)(x + 6)', '(x − 8)(x − 6)'],
      answer: 2,
      hint: 'Find two numbers that multiply to −48 and add to −2.',
      why: ['8 + (−6) = +2, so the middle term would be +2x.', '−12 + 4 = −8, so the middle term would be −8x.', 'Correct: (−8)(6) = −48 and −8 + 6 = −2.', '(−8)(−6) = +48, so the constant would be +48.'],
      explain: 'Need a product of −48 and a sum of −2: −8 and 6. So x^2 − 2x − 48 = **(x − 8)(x + 6)**. Check: x^2 + 6x − 8x − 48 = x^2 − 2x − 48.'
    },
    {
      type: 'dropdown',
      skill: 'Factor x^2 + bx + c',
      stem: 'To factor x^2 + 13x + 40, find two numbers that multiply to [[0]] and add to [[1]]. The factored form is [[2]].',
      blanks: [
        { options: ['13', '40', '53'], answer: 1 },
        { options: ['13', '40', '−13'], answer: 0 },
        { options: ['(x + 5)(x + 8)', '(x + 4)(x + 10)', '(x + 3)(x + 10)'], answer: 0 }
      ],
      hint: 'The constant term is the product, and the coefficient of x is the sum.',
      explain: 'The two numbers multiply to **40** and add to **13**: 5 and 8 work (5 · 8 = 40, 5 + 8 = 13). So x^2 + 13x + 40 = **(x + 5)(x + 8)**. 4 and 10 multiply to 40 but add to 14.'
    },
    {
      type: 'mc',
      skill: 'Factor a difference of squares',
      stem: 'Factor: 49y^2 − 1',
      choices: ['(7y + 1)(7y − 1)', '(7y − 1)^2', '(49y + 1)(y − 1)', '(7y + 1)^2'],
      answer: 0,
      hint: '49y^2 is a perfect square, and so is 1. What is the square root of each?',
      why: ['Correct: 49y^2 = (7y)^2 and 1 = 1^2, so a^2 − b^2 = (a + b)(a − b).', 'This expands to 49y^2 − 14y + 1, which has a middle term.', 'This expands to 49y^2 − 48y − 1.', 'This expands to 49y^2 + 14y + 1.'],
      explain: '49y^2 − 1 = (7y)^2 − 1^2. A difference of squares factors as (a + b)(a − b): **(7y + 1)(7y − 1)**. The middle terms +7y and −7y cancel when you multiply back.'
    },
    {
      type: 'multi',
      skill: 'Factor a difference of squares',
      stem: 'Which expressions can be factored as a difference of squares using whole numbers? Select all that apply.',
      choices: ['x^2 − 121', 'x^2 + 16', '9m^2 − 4', 'x^2 − 20'],
      answer: [0, 2],
      hint: 'Both terms must be perfect squares, and they must be subtracted.',
      why: ['Correct: x^2 − 11^2 = (x + 11)(x − 11).', 'A sum of squares does not factor this way.', 'Correct: (3m)^2 − 2^2 = (3m + 2)(3m − 2).', '20 is not a perfect square.'],
      explain: 'A difference of squares needs two perfect squares separated by subtraction. **x^2 − 121** = (x + 11)(x − 11) and **9m^2 − 4** = (3m + 2)(3m − 2). x^2 + 16 is a sum, and 20 is not a perfect square.'
    },
    {
      type: 'mc',
      skill: 'Factor four-term expressions by grouping',
      stem: 'Factor by grouping: x^3 − 4x^2 + 6x − 24',
      choices: ['(x^2 − 6)(x − 4)', '(x^2 + 6)(x + 4)', '(x + 6)(x^2 − 4)', '(x^2 + 6)(x − 4)'],
      answer: 3,
      hint: 'Factor x^2 out of the first pair and 6 out of the second pair. What binomial do they share?',
      why: ['The second pair is +6x − 24 = +6(x − 4), so the factor is +6.', 'The common binomial is x − 4, since −4x^2 means x^2(x − 4).', 'This expands to x^3 + 6x^2 − 4x − 24, which is a different polynomial.', 'Correct: x^2(x − 4) + 6(x − 4) = (x^2 + 6)(x − 4).'],
      explain: 'Group: (x^3 − 4x^2) + (6x − 24) = x^2(x − 4) + 6(x − 4). Factor out the shared (x − 4): **(x^2 + 6)(x − 4)**.'
    },
    {
      type: 'mc',
      skill: 'Factor trinomials when a ≠ 1',
      stem: 'Factor: 3x^2 + 4x − 4',
      choices: ['(3x + 2)(x − 2)', '(3x − 2)(x + 2)', '(3x − 4)(x + 1)', '(3x + 4)(x − 1)'],
      answer: 1,
      hint: 'Multiply a and c: 3 × (−4) = −12. Which two numbers multiply to −12 and add to 4?',
      why: ['This expands to 3x^2 − 4x − 4, so the middle sign is wrong.', 'Correct: 3x^2 + 6x − 2x − 4 = 3x(x + 2) − 2(x + 2).', 'This expands to 3x^2 − x − 4.', 'This expands to 3x^2 + x − 4.'],
      explain: 'ac = −12. The numbers 6 and −2 multiply to −12 and add to 4. Split the middle: 3x^2 + 6x − 2x − 4 = 3x(x + 2) − 2(x + 2) = **(3x − 2)(x + 2)**.'
    }
  ]);

  P('m-linear-equations', [
    {
      type: 'fill',
      skill: 'Solve one-step and two-step equations',
      stem: 'Solve for x: −6x + 4 = 40',
      answer: [-6],
      hint: 'Undo the + 4 first, then divide by the coefficient, including its sign.',
      explain: 'Subtract 4: −6x = 36. Divide by −6: x = **−6**. Check: −6(−6) + 4 = 36 + 4 = 40.'
    },
    {
      type: 'mc',
      skill: 'Solve one-step and two-step equations',
      stem: 'Solve: \\frac{2}{3}x = 14',
      choices: ['21', '\\frac{28}{3}', '42', '7'],
      answer: 0,
      hint: 'Multiply both sides by the reciprocal of \\frac{2}{3}.',
      why: ['Correct: 14 × \\frac{3}{2} = 21.', 'This multiplies 14 by \\frac{2}{3} instead of dividing by it.', 'This undoes the division by 3 but not the multiplication by 2.', 'This divides by 2 but forgets the 3.'],
      explain: 'Multiply both sides by \\frac{3}{2}: x = 14 × \\frac{3}{2} = **21**. Check: \\frac{2}{3} × 21 = 14.'
    },
    {
      type: 'fill',
      skill: 'Solve multi-step equations',
      stem: 'Solve for x: 5(x − 2) = 2x + 14',
      answer: [8],
      hint: 'Distribute the 5 first, then collect the x terms on one side.',
      explain: 'Distribute: 5x − 10 = 2x + 14. Subtract 2x: 3x − 10 = 14. Add 10: 3x = 24. Divide by 3: x = **8**. Check: 5(6) = 30 and 2(8) + 14 = 30.'
    },
    {
      type: 'mc',
      skill: 'Solve multi-step equations',
      stem: 'Solve: \\frac{x}{4} + 3 = \\frac{x}{2} − 1',
      choices: ['4', '8', '16', '−16'],
      answer: 2,
      hint: 'Multiply every term on both sides by 4 to clear the fractions.',
      why: ['This is the 4 from the denominator, not the solution. Check: 1 + 3 ≠ 2 − 1.', 'Check: 2 + 3 = 5, but 4 − 1 = 3.', 'Correct: 4 + 3 = 7 and 8 − 1 = 7.', 'This comes from a sign error when moving the constants.'],
      explain: 'Multiply each term by 4: x + 12 = 2x − 4. Subtract x: 12 = x − 4. Add 4: x = **16**. Check: 16 ÷ 4 + 3 = 7 and 16 ÷ 2 − 1 = 7.'
    },
    {
      type: 'mc',
      skill: 'Solve multi-step equations',
      stem: 'Jo solves 8 − 2(x + 3) = 10 by first writing 6(x + 3) = 10. What is the correct solution?',
      choices: ['x = −\\frac{4}{3}', 'x = 2', 'x = 4', 'x = −4'],
      answer: 3,
      hint: 'Multiplication comes before subtraction. Distribute the −2 before you combine anything with 8.',
      why: ['This follows Jo\'s mistake of subtracting 8 − 2 before multiplying.', 'This distributes −2 to x but uses +6 instead of −6 for the constant.', 'This drops the negative sign when dividing by −2.', 'Correct: 8 − 2x − 6 = 10, so 2 − 2x = 10 and x = −4.'],
      explain: 'Distribute −2 first: 8 − 2x − 6 = 10. Combine: 2 − 2x = 10. Subtract 2: −2x = 8. Divide by −2: **x = −4**. Check: 8 − 2(−1) = 10.'
    },
    {
      type: 'mc',
      skill: 'Solve a formula for a variable',
      stem: 'The volume of a box is V = lwh. Solve the formula for h.',
      choices: ['h = \\frac{V}{lw}', 'h = V − lw', 'h = Vlw', 'h = \\frac{lw}{V}'],
      answer: 0,
      hint: 'h is multiplied by l and w. What undoes multiplication?',
      why: ['Correct: dividing both sides by lw leaves h alone.', 'lw multiplies h, so subtracting it does not undo it.', 'This multiplies by lw again instead of dividing.', 'This is the reciprocal of the correct expression.'],
      explain: 'h is multiplied by lw, so divide both sides by lw: **h = \\frac{V}{lw}**. Check with a 2 × 3 × 4 box: V = 24 and 24 ÷ (2 · 3) = 4.'
    },
    {
      type: 'dropdown',
      skill: 'Solve a formula for a variable',
      stem: 'To solve 2x + 3y = 12 for y, first subtract [[0]] from both sides. Then divide both sides by [[1]]. The result is y = [[2]].',
      blanks: [
        { options: ['2x', '3y', '12'], answer: 0 },
        { options: ['2', '3', '12'], answer: 1 },
        { options: ['(12 − 2x) ÷ 3', '12 − 2x ÷ 3', '(12 + 2x) ÷ 3'], answer: 0 }
      ],
      hint: 'Isolate the y term first, then undo the multiplication by its coefficient.',
      explain: 'Subtract **2x**: 3y = 12 − 2x. Divide every term by **3**: y = \\frac{12 − 2x}{3}, which is **(12 − 2x) ÷ 3**. The whole right side is divided by 3, not just the 2x.'
    },
    {
      type: 'mc',
      skill: 'Solve a formula for a variable',
      stem: 'The formula F = \\frac{9}{5}C + 32 converts Celsius to Fahrenheit. Which formula gives C in terms of F?',
      choices: ['C = \\frac{5}{9}F − 32', 'C = \\frac{5}{9}(F − 32)', 'C = \\frac{9}{5}(F − 32)', 'C = F − 32 − \\frac{9}{5}'],
      answer: 1,
      hint: 'Undo the steps in reverse order: undo the + 32 first, then undo the multiplication by \\frac{9}{5}.',
      why: ['This undoes the multiplication before the addition, so 32 is not multiplied by \\frac{5}{9}.', 'Correct: subtract 32, then multiply by the reciprocal \\frac{5}{9}.', 'Multiplying by \\frac{9}{5} again does not undo it. Use the reciprocal.', 'Subtracting \\frac{9}{5} does not undo multiplication by \\frac{9}{5}.'],
      explain: 'Subtract 32: F − 32 = \\frac{9}{5}C. Multiply both sides by \\frac{5}{9}: **C = \\frac{5}{9}(F − 32)**. Check: F = 212 gives C = \\frac{5}{9}(180) = 100.'
    }
  ]);

  P('m-equation-word', [
    {
      type: 'mc',
      skill: 'Write an equation from a word problem',
      stem: 'A school club sells candles for $6 each. It has already raised $84 and wants to reach $300. Which equation finds the number of candles, c, the club still needs to sell?',
      choices: ['84c + 6 = 300', '6c + 84 = 300', '6c − 84 = 300', '90c = 300'],
      answer: 1,
      hint: 'Which amount is already raised once, and which amount grows with each candle?',
      why: ['This charges $84 per candle and treats $6 as the amount already raised.', 'Correct: $84 already raised plus $6 for each candle equals the $300 goal.', 'The $84 is added to the total, not subtracted.', '$6 and $84 cannot be combined because only $6 repeats per candle.'],
      explain: 'Money already raised (84) plus $6 per candle (6c) must equal 300: **6c + 84 = 300**. Solving gives 6c = 216, so c = 36 candles.'
    },
    {
      type: 'fill',
      skill: 'Write an equation from a word problem',
      stem: 'A water tank holds 500 gallons and drains at a steady 12 gallons per minute. After how many minutes will 140 gallons remain?',
      suffix: 'minutes',
      answer: [30],
      hint: 'Write an equation: starting amount minus 12 for each minute equals the amount left.',
      explain: 'Let m be the minutes: 500 − 12m = 140. Subtract 500: −12m = −360. Divide by −12: m = **30 minutes**. Check: 500 − 360 = 140.'
    },
    {
      type: 'mc',
      skill: 'Write an equation from a word problem',
      stem: 'Rental Plan A costs $40 plus $0.15 per mile. Plan B costs $25 plus $0.20 per mile. Which equation finds the number of miles, m, for which the two plans cost the same?',
      choices: ['40m + 0.15 = 25m + 0.20', '0.15m + 0.20m = 40 + 25', '40 + 0.15m = 25 + 0.20m', '40 + 0.20m = 25 + 0.15m'],
      answer: 2,
      hint: 'Write one cost expression for each plan, then set them equal.',
      why: ['This puts the miles on the flat fees instead of the per-mile rates.', 'This adds the two plans together instead of comparing them.', 'Correct: Plan A\'s cost equals Plan B\'s cost.', 'This swaps the per-mile rates between the two plans.'],
      explain: 'Plan A costs 40 + 0.15m and Plan B costs 25 + 0.20m. Equal cost means **40 + 0.15m = 25 + 0.20m**.'
    },
    {
      type: 'fill',
      skill: 'Solve multi-quantity word problems',
      stem: 'Truck rental company A charges $40 plus $0.15 per mile. Company B charges $25 plus $0.20 per mile. For how many miles do the two companies charge the same amount?',
      suffix: 'miles',
      answer: [300],
      hint: 'Set the two cost expressions equal and collect the mile terms on one side.',
      explain: '40 + 0.15m = 25 + 0.20m. Subtract 0.15m: 40 = 25 + 0.05m. Subtract 25: 15 = 0.05m. Divide: m = **300 miles**. Check: A = 40 + 45 = $85 and B = 25 + 60 = $85.'
    },
    {
      type: 'mc',
      skill: 'Solve multi-quantity word problems',
      stem: 'The sum of three consecutive odd integers is 87. What is the middle integer?',
      choices: ['27', '28', '29', '31'],
      answer: 2,
      hint: 'Consecutive odd integers are 2 apart: n, n + 2 and n + 4.',
      why: ['27 is the smallest of the three, not the middle one.', 'This treats the numbers as consecutive integers, and 28 is not odd.', 'Correct: 27 + 29 + 31 = 87.', '31 is the largest of the three.'],
      explain: 'n + (n + 2) + (n + 4) = 87, so 3n + 6 = 87, 3n = 81 and n = 27. The integers are 27, 29 and 31, so the middle one is **29**.'
    },
    {
      type: 'mc',
      skill: 'Solve multi-quantity word problems',
      stem: 'A rectangle\'s length is 3 centimeters less than twice its width. Its perimeter is 54 centimeters. What is the length?',
      choices: ['10 cm', '35 cm', '27 cm', '17 cm'],
      answer: 3,
      hint: 'Let w be the width, so the length is 2w − 3. The perimeter counts each side twice.',
      why: ['10 cm is the width, not the length.', 'This adds one width and one length to get 54, forgetting that the perimeter has two of each.', '27 cm is half the perimeter, the sum of one length and one width.', 'Correct: the width is 10 cm, so the length is 2(10) − 3 = 17 cm.'],
      explain: '2w + 2(2w − 3) = 54 → 2w + 4w − 6 = 54 → 6w = 60 → w = 10. Length = 2(10) − 3 = **17 cm**. Check: 2(10) + 2(17) = 54.'
    },
    {
      type: 'multi',
      skill: 'Solve multi-quantity word problems',
      stem: 'A theater sold 220 tickets. Adult tickets cost $14 and student tickets cost $9. Ticket sales totaled $2,605. Which statements are true? Select all that apply.',
      choices: ['125 adult tickets were sold.', '95 student tickets were sold.', 'Student tickets brought in $1,750.', 'The equation 14a + 9a = 2,605 models the sales, where a is the number of adult tickets.'],
      answer: [0, 1],
      hint: 'If a tickets are adult tickets, how many of the 220 are student tickets?',
      why: ['Correct: 14a + 9(220 − a) = 2,605 gives a = 125.', 'Correct: 220 − 125 = 95.', '$1,750 is the adult total (125 × $14). Students paid 95 × $9 = $855.', 'This uses a for both types of ticket. Student tickets are 220 − a.'],
      explain: 'Let a = adult tickets, so 220 − a are student tickets. 14a + 9(220 − a) = 2,605 → 14a + 1,980 − 9a = 2,605 → 5a = 625 → a = **125**. Students: 220 − 125 = **95**. Check: 125(14) + 95(9) = 1,750 + 855 = 2,605.'
    },
    {
      type: 'dropdown',
      skill: 'Write an equation from a word problem',
      stem: 'Rosa is 3 times as old as her son. In 12 years, she will be twice as old as he will be. Let s be the son\'s age now. Rosa\'s age in 12 years is [[0]]. The equation is [[1]]. The son is [[2]] years old now.',
      blanks: [
        { options: ['3(s + 12)', '3s + 12', 's + 36'], answer: 1 },
        { options: ['3s + 12 = 2s + 12', '3s = 2(s + 12)', '3s + 12 = 2(s + 12)'], answer: 2 },
        { options: ['36', '12', '24'], answer: 1 }
      ],
      hint: 'Rosa is 3s now. Add 12 years to each person\'s current age before comparing.',
      explain: 'Rosa is 3s now, so in 12 years she is **3s + 12**. Her son will be s + 12, and she will be twice his age: **3s + 12 = 2(s + 12)**. Then 3s + 12 = 2s + 24, so s = **12**. Check: Rosa is 36 now; in 12 years she is 48 and he is 24.'
    }
  ]);

  P('m-inequalities', [
    {
      type: 'mc',
      skill: 'Solve linear inequalities',
      stem: 'Solve: 5 − 2x ≥ 17',
      choices: ['x ≥ −6', 'x ≤ −6', 'x ≤ 6', 'x ≥ 6'],
      answer: 1,
      hint: 'Subtract 5 first. What happens to the symbol when you divide by a negative number?',
      why: ['Dividing by −2 reverses the symbol, so ≥ becomes ≤.', 'Correct: −2x ≥ 12, and dividing by −2 flips the symbol: x ≤ −6.', '12 ÷ (−2) is −6, not 6.', 'This drops both the negative sign and the symbol flip.'],
      explain: 'Subtract 5: −2x ≥ 12. Divide by −2 and reverse the symbol: **x ≤ −6**. Check x = −7: 5 + 14 = 19, and 19 ≥ 17 is true.'
    },
    {
      type: 'multi',
      skill: 'Solve linear inequalities',
      stem: 'Which values are solutions of 2(x + 4) > 5x − 7? Select all that apply.',
      choices: ['−3', '4.9', '5', '8'],
      answer: [0, 1],
      hint: 'Solve for x first, then compare each value. Pay attention to whether the endpoint is included.',
      why: ['Correct: −3 < 5. Check: 2 > −22.', 'Correct: 4.9 < 5. Check: 17.8 > 17.5.', 'At x = 5 both sides equal 18, and 18 > 18 is false.', '8 is greater than 5. Check: 24 > 33 is false.'],
      explain: 'Distribute: 2x + 8 > 5x − 7. Subtract 2x: 8 > 3x − 7. Add 7: 15 > 3x. Divide by 3: 5 > x, so **x < 5**. Only **−3** and **4.9** are less than 5. The endpoint 5 is not included because the symbol is >.'
    },
    {
      type: 'mc',
      skill: 'Graph inequalities on a number line',
      stem: 'Which number line graph shows the inequality 6 > x?',
      choices: ['Open circle at 6, shaded to the right', 'Closed circle at 6, shaded to the left', 'Open circle at 6, shaded to the left', 'Closed circle at 6, shaded to the right'],
      answer: 2,
      hint: 'Rewrite the inequality with x on the left. The symbol still points to the smaller side.',
      why: ['6 > x means x is less than 6, so shading goes left.', '> does not include 6, so the circle is open.', 'Correct: 6 > x is the same as x < 6.', 'This would show x ≥ 6, which is the opposite.'],
      explain: '6 > x means the same as **x < 6**. The symbol < does not include 6, so use an **open circle**, and values less than 6 are **to the left**.'
    },
    {
      type: 'dropdown',
      skill: 'Graph inequalities on a number line',
      stem: 'To graph x ≥ −2.5, draw a [[0]] circle at −2.5 and shade to the [[1]].',
      blanks: [
        { options: ['open', 'closed'], answer: 1 },
        { options: ['left', 'right'], answer: 1 }
      ],
      hint: 'Does ≥ include −2.5? Are the solutions bigger or smaller than −2.5?',
      explain: 'The symbol ≥ includes −2.5, so the circle is **closed**. Numbers greater than −2.5 lie to the **right** on a number line.'
    },
    {
      type: 'mc',
      skill: 'Solve and graph compound inequalities',
      stem: 'Solve: −3 ≤ 5 − 2x < 9',
      choices: ['−2 ≤ x < 4', '4 ≤ x < −2', '−4 ≤ x < 2', '−2 < x ≤ 4'],
      answer: 3,
      hint: 'Subtract 5 from all three parts, then divide all three parts by −2. Remember both symbols flip.',
      why: ['The symbols must flip and trade places, so the ≤ ends up next to 4.', 'This divides by −2 without flipping the symbols. No number is both at least 4 and less than −2.', 'This divides by 2 instead of −2.', 'Correct: −8 ≤ −2x < 4 becomes 4 ≥ x > −2.'],
      explain: 'Subtract 5: −8 ≤ −2x < 4. Divide every part by −2 and flip both symbols: 4 ≥ x > −2. Written from least to greatest: **−2 < x ≤ 4**. Check x = 4: 5 − 8 = −3, which is included.'
    },
    {
      type: 'mc',
      skill: 'Solve and graph compound inequalities',
      stem: 'An oven must stay between 340°F and 360°F, including both temperatures. Which number line graph shows the allowed temperatures, t?',
      choices: ['Closed circles at 340 and 360, shaded between them', 'Open circles at 340 and 360, shaded between them', 'Closed circle at 340 shaded left and closed circle at 360 shaded right', 'Closed circle at 340, open circle at 360, shaded between them'],
      answer: 0,
      hint: 'Write the compound inequality first. Does "including" mean the endpoints get open or closed circles?',
      why: ['Correct: 340 ≤ t ≤ 360 includes both endpoints and everything between.', 'Open circles would leave out exactly 340°F and 360°F.', 'This shows temperatures outside the range.', '360°F is included, so its circle must be closed too.'],
      explain: 'The allowed range is **340 ≤ t ≤ 360**. Both endpoints are included, so both circles are **closed**, with shading **between** them.'
    },
    {
      type: 'mc',
      skill: 'Write and solve inequality word problems',
      stem: 'Renting an event hall costs $250 plus $18 per guest. Ana can spend **at most** $1,600. Which inequality represents the number of guests, g, she can invite?',
      choices: ['250 + 18g ≥ 1,600', '250 + 18g ≤ 1,600', '250g + 18 ≤ 1,600', '18g ≤ 1,600 + 250'],
      answer: 1,
      hint: '"At most" sets a ceiling. Which charge happens once and which repeats for each guest?',
      why: ['≥ would mean she must spend $1,600 or more.', 'Correct: the total cost must be $1,600 or less.', 'This charges $250 per guest and $18 once.', 'The $250 fee is part of her spending, so it is added to the cost, not to the budget.'],
      explain: 'Total cost = 250 + 18g, and "at most" means ≤: **250 + 18g ≤ 1,600**. Solving: 18g ≤ 1,350, so g ≤ 75 guests.'
    },
    {
      type: 'fill',
      skill: 'Write and solve inequality word problems',
      stem: 'Amara has $60 for a taxi ride. The taxi charges $4.50 to start plus $2.75 per mile. What is the greatest whole number of miles she can ride?',
      suffix: 'miles',
      answer: [20],
      hint: 'Solve 4.50 + 2.75m ≤ 60, then think about whether to round up or down.',
      explain: '4.50 + 2.75m ≤ 60 → 2.75m ≤ 55.50 → m ≤ 20.18... The greatest whole number is **20 miles**. Check: 4.50 + 2.75(20) = $59.50, and 21 miles would cost $62.25.'
    }
  ]);

  P('m-quadratics', [
    {
      type: 'mc',
      skill: 'Solve quadratics with square roots',
      stem: 'Solve: (x − 2)^2 = 49',
      choices: ['x = 9 or x = −5', 'x = 9 only', 'x = 7 or x = −7', 'x = 5 or x = −9'],
      answer: 0,
      hint: 'Take the square root of both sides. Remember both the positive and negative roots, then add 2.',
      why: ['Correct: x − 2 = 7 or x − 2 = −7.', 'This misses the negative square root, −7.', 'These solve x^2 = 49, but the 2 still needs to be added.', 'This subtracts 2 instead of adding 2.'],
      explain: 'Square root of both sides: x − 2 = ±7. So x = 2 + 7 = **9** or x = 2 − 7 = **−5**. Check: (−5 − 2)^2 = 49.'
    },
    {
      type: 'fill',
      skill: 'Solve quadratics with square roots',
      stem: 'An object dropped from a tall building falls d = 16t^2 feet in t seconds. How many seconds does it take to fall 256 feet?',
      suffix: 'seconds',
      answer: [4],
      hint: 'Set 16t^2 = 256 and divide by 16 before taking a square root. Time cannot be negative.',
      explain: '16t^2 = 256 → t^2 = 16 → t = ±4. Time must be positive, so t = **4 seconds**. Check: 16(4^2) = 256.'
    },
    {
      type: 'mc',
      skill: 'Use the discriminant to count real solutions',
      stem: 'Which equation has exactly **one** real solution?',
      choices: ['x^2 + 10x + 24 = 0', 'x^2 + 10x + 25 = 0', 'x^2 + 10x + 26 = 0', 'x^2 − 25 = 0'],
      answer: 1,
      hint: 'Find b^2 − 4ac for each. Exactly one real solution means the discriminant is 0.',
      why: ['100 − 96 = 4 > 0, so there are two real solutions.', 'Correct: 100 − 100 = 0, so there is one real solution, x = −5.', '100 − 104 = −4 < 0, so there are no real solutions.', '0 − 4(1)(−25) = 100 > 0, so there are two real solutions, ±5.'],
      explain: 'For x^2 + 10x + 25 = 0: b^2 − 4ac = 100 − 4(1)(25) = **0**, so there is exactly one real solution. It factors as (x + 5)^2 = 0, giving x = −5.'
    },
    {
      type: 'multi',
      skill: 'Solve quadratics by factoring',
      stem: 'Which values are solutions of 2x^2 − 9x − 5 = 0? Select all that apply.',
      choices: ['5', '−5', '\\frac{1}{2}', '−\\frac{1}{2}'],
      answer: [0, 3],
      hint: 'Factor with ac = −10: find two numbers that multiply to −10 and add to −9.',
      why: ['Correct: 2(25) − 45 − 5 = 0.', 'Check: 2(25) + 45 − 5 = 90, not 0.', 'The factor is 2x + 1, so set 2x + 1 = 0. That gives −\\frac{1}{2}.', 'Correct: 2x + 1 = 0 gives x = −\\frac{1}{2}.'],
      explain: 'Split −9x into −10x + x: 2x^2 − 10x + x − 5 = 2x(x − 5) + 1(x − 5) = (2x + 1)(x − 5). Set each factor to zero: **x = −\\frac{1}{2}** or **x = 5**.'
    },
    {
      type: 'fill',
      skill: 'Solve quadratics by factoring',
      stem: 'A ball is kicked straight up from the ground. Its height is h = −16t^2 + 48t feet after t seconds. After how many seconds does it land (h = 0, with t > 0)?',
      suffix: 'seconds',
      answer: [3],
      hint: 'Set the expression equal to 0 and factor out the GCF, −16t.',
      explain: '−16t^2 + 48t = 0 → −16t(t − 3) = 0. So t = 0 (when it is kicked) or t = **3 seconds** (when it lands). Check: −16(9) + 48(3) = −144 + 144 = 0.'
    },
    {
      type: 'mc',
      skill: 'Solve quadratics by completing the square',
      stem: 'Solve x^2 + 6x = 16 by completing the square.',
      choices: ['x = −2 or x = 8', 'x = 1 or x = −7', 'x = 2 or x = −8', 'x = 4 or x = −4'],
      answer: 2,
      hint: 'Add (\\frac{6}{2})^2 = 9 to both sides, not just the left side.',
      why: ['These have the wrong signs. Check: 4 − 12 ≠ 16.', 'This adds 9 to the left side only, giving (x + 3)^2 = 16.', 'Correct: (x + 3)^2 = 25, so x + 3 = ±5.', 'This takes the square root of 16 and ignores the 6x term.'],
      explain: 'Half of 6 is 3, and 3^2 = 9. Add 9 to both sides: x^2 + 6x + 9 = 25, so (x + 3)^2 = 25. Then x + 3 = ±5, giving **x = 2** or **x = −8**. Check: 4 + 12 = 16.'
    },
    {
      type: 'mc',
      skill: 'Use the quadratic formula',
      stem: 'What are the exact solutions of x^2 − 6x + 4 = 0?',
      choices: ['x = −3 ± \\sqrt{5}', 'x = 6 ± 2\\sqrt{5}', 'x = 3 ± 2\\sqrt{5}', 'x = 3 ± \\sqrt{5}'],
      answer: 3,
      hint: 'Here a = 1, b = −6 and c = 4. Simplify \\sqrt{20}, then divide every part of the numerator by 2.',
      why: ['−b is −(−6) = +6, so the solutions are centered at +3.', 'This never divides the numerator by 2a = 2.', 'This divides 6 by 2 but forgets to divide 2\\sqrt{5} by 2.', 'Correct: \\frac{6 ± 2\\sqrt{5}}{2} = 3 ± \\sqrt{5}.'],
      explain: 'x = \\frac{6 ± \\sqrt{36 − 16}}{2} = \\frac{6 ± \\sqrt{20}}{2}. Since \\sqrt{20} = 2\\sqrt{5}, x = \\frac{6 ± 2\\sqrt{5}}{2} = **3 ± \\sqrt{5}** (about 5.24 and 0.76).'
    },
    {
      type: 'dropdown',
      skill: 'Use the discriminant to count real solutions',
      stem: 'For x² + 4x + 9 = 0, the discriminant b² − 4ac equals [[0]], so the equation has [[1]].',
      blanks: [
        { options: ['−20', '52', '20'], answer: 0 },
        { options: ['two real solutions', 'one real solution', 'no real solutions'], answer: 2 }
      ],
      hint: 'Use a = 1, b = 4 and c = 9. A negative discriminant has no real square root.',
      explain: 'b^2 − 4ac = 4^2 − 4(1)(9) = 16 − 36 = **−20**. A negative discriminant means **no real solutions**.'
    }
  ]);

  P('m-rational-expressions', [
    {
      type: 'mc',
      skill: 'Find values that make a rational expression undefined',
      stem: 'For which values of x is \\frac{x + 1}{x^2 − 6x} undefined?',
      choices: ['x = 6 only', 'x = 0 and x = 6', 'x = −1', 'x = 0 and x = −6'],
      answer: 1,
      hint: 'Set the denominator equal to 0 and factor out x.',
      why: ['x(x − 6) = 0 also gives x = 0.', 'Correct: x(x − 6) = 0 when x = 0 or x = 6.', 'x = −1 makes the numerator 0, so the value is 0, which is defined.', 'x − 6 = 0 gives x = 6, not −6.'],
      explain: 'Set the denominator to zero: x^2 − 6x = x(x − 6) = 0. So the expression is undefined at **x = 0 and x = 6**.'
    },
    {
      type: 'fill',
      skill: 'Find values that make a rational expression undefined',
      stem: 'For what value of x is \\frac{5}{2x + 7} undefined? Enter a decimal or fraction. x = [[0]]',
      answer: [-3.5],
      hint: 'Solve 2x + 7 = 0.',
      explain: '2x + 7 = 0 → 2x = −7 → x = **−3.5** (or −\\frac{7}{2}).'
    },
    {
      type: 'multi',
      skill: 'Find values that make a rational expression undefined',
      stem: 'Which values of x make \\frac{x − 3}{x^2 + x − 12} undefined? Select all that apply.',
      choices: ['−4', '−3', '3', '4'],
      answer: [0, 2],
      hint: 'Factor the denominator. Any value that makes the original denominator 0 counts, even if the numerator is also 0.',
      why: ['Correct: (−4 + 4)(−4 − 3) = 0.', 'Check: 9 − 3 − 12 = −6, not 0.', 'Correct: x = 3 makes the denominator 0, even though the factor x − 3 could be canceled.', 'Check: 16 + 4 − 12 = 8, not 0.'],
      explain: 'Factor: x^2 + x − 12 = (x + 4)(x − 3). The denominator is 0 when **x = −4** or **x = 3**. The expression simplifies to \\frac{1}{x + 4}, but the original is still undefined at x = 3.'
    },
    {
      type: 'mc',
      skill: 'Divide polynomials by a monomial or common factor',
      stem: 'Divide: \\frac{24y^3 + 16y^2 − 8y}{8y} (for y ≠ 0)',
      choices: ['3y^2 + 2y − 8y', '3y^2 + 2y', '3y^2 + 2y − 1', '3y^3 + 2y^2 − y'],
      answer: 2,
      hint: 'Divide each term by 8y. What is 8y ÷ 8y?',
      why: ['The last term must be divided by 8y too.', '8y ÷ 8y is 1, so the last term does not disappear.', 'Correct: 3y^2 + 2y − 1.', 'This divides the coefficients by 8 but forgets to divide each power of y by y.'],
      explain: 'Divide term by term: 24y^3 ÷ 8y = 3y^2, 16y^2 ÷ 8y = 2y and −8y ÷ 8y = −1. Result: **3y^2 + 2y − 1**.'
    },
    {
      type: 'fill',
      skill: 'Divide polynomials by a monomial or common factor',
      stem: 'Divide by factoring the numerator: \\frac{x^2 − 7x + 12}{x − 3} = x − [[0]] (for x ≠ 3)',
      answer: [4],
      hint: 'Factor x^2 − 7x + 12 into two binomials. One of them should be x − 3.',
      explain: 'x^2 − 7x + 12 = (x − 3)(x − 4). Cancel the common factor (x − 3): the result is x − **4**.'
    },
    {
      type: 'mc',
      skill: 'Simplify, multiply, and divide rational expressions',
      stem: 'Simplify: \\frac{3x − 12}{x^2 − 16} (where defined)',
      choices: ['\\frac{3}{x + 4}', '\\frac{3}{x − 4}', '\\frac{3}{4}', '\\frac{3x}{x + 4}'],
      answer: 0,
      hint: 'Factor the numerator and the denominator before canceling anything.',
      why: ['Correct: \\frac{3(x − 4)}{(x + 4)(x − 4)} = \\frac{3}{x + 4}.', 'The factor that cancels is x − 4, so x + 4 remains in the denominator.', 'This cancels parts of terms instead of whole factors.', 'After factoring out 3, the numerator has no x left once x − 4 cancels.'],
      explain: 'Numerator: 3x − 12 = 3(x − 4). Denominator: x^2 − 16 = (x + 4)(x − 4). Cancel (x − 4): **\\frac{3}{x + 4}**.'
    },
    {
      type: 'mc',
      skill: 'Simplify, multiply, and divide rational expressions',
      stem: 'Multiply and simplify: \\frac{x^2 − 1}{4x} · \\frac{8x^2}{x + 1} (where defined)',
      choices: ['2x(x + 1)', '\\frac{x − 1}{2x}', '\\frac{2x}{x − 1}', '2x(x − 1)'],
      answer: 3,
      hint: 'Factor x^2 − 1 first. Then cancel common factors from the top and bottom.',
      why: ['The x + 1 cancels, so x − 1 is the factor that remains.', 'This turns 8x^2 ÷ 4x upside down.', 'This puts x − 1 in the denominator instead of the numerator.', 'Correct: \\frac{(x + 1)(x − 1) · 8x^2}{4x(x + 1)} = 2x(x − 1).'],
      explain: 'Factor: x^2 − 1 = (x + 1)(x − 1). The product is \\frac{(x + 1)(x − 1) · 8x^2}{4x(x + 1)}. Cancel (x + 1), and 8x^2 ÷ 4x = 2x. Result: **2x(x − 1)**, or 2x^2 − 2x.'
    },
    {
      type: 'dropdown',
      skill: 'Simplify, multiply, and divide rational expressions',
      stem: 'To divide (x + 2)/5 ÷ (x² − 4)/10, [[0]] the second fraction and multiply. After factoring and canceling, the result is [[1]].',
      blanks: [
        { options: ['take the reciprocal of', 'cancel the x terms in', 'add the denominators of'], answer: 0 },
        { options: ['(x − 2) ÷ 2', '2 ÷ (x + 2)', '2 ÷ (x − 2)'], answer: 2 }
      ],
      hint: 'Dividing by a fraction means multiplying by its reciprocal. Then factor x^2 − 4.',
      explain: 'Multiply by the reciprocal: \\frac{x + 2}{5} · \\frac{10}{(x + 2)(x − 2)}. Cancel (x + 2), and 10 ÷ 5 = 2. Result: **\\frac{2}{x − 2}**, written 2 ÷ (x − 2).'
    }
  ]);
})();
