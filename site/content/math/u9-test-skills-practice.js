/* Extra practice · Math Unit 9. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u9-test-skills.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-calculator', [
    {
      type: 'fill',
      skill: 'Enter expressions on the TI-30XS',
      stem: 'Use the calculator to evaluate 15(−1.2)^2 − \\sqrt{289}.',
      answer: [4.6, '4.60'],
      hint: 'Put −1.2 inside parentheses before you press x², and press ► after 289 if you keep typing.',
      explain: '(−1.2)^2 = 1.44, so 15 × 1.44 = 21.6. \\sqrt{289} = 17. Then 21.6 − 17 = **4.6**. Keystrokes: 15 × ( (−) 1.2 ) x² − 2nd x² 289 enter.'
    },
    {
      type: 'mc',
      skill: 'Avoid common calculator errors',
      stem: 'Maya wants the mean of three test scores, \\frac{84 + 91 + 78}{3}. She types 84 + 91 + 78 ÷ 3 and gets 201. What went wrong, and what is the mean to the nearest tenth?',
      choices: [
        'She should have divided by 4, so the mean is 63.3.',
        'Nothing went wrong; the mean is 201.',
        'Only 78 was divided by 3; (84 + 91 + 78) ÷ 3 gives about 84.3.',
        'She needed to press ◄► to turn 201 into the mean, 67.0.'
      ],
      answer: 2,
      hint: 'A fraction bar groups the whole numerator. Which number did the calculator actually divide by 3?',
      why: [
        'There are three scores, so the sum is divided by 3, not 4.',
        'A mean of 201 is higher than every score, so it cannot be right.',
        'Correct: without parentheses only 78 ÷ 3 = 26 was done first; grouping the sum gives 253 ÷ 3 ≈ 84.3.',
        '◄► only switches between fraction and decimal form; it cannot fix a missing grouping.'
      ],
      explain: 'The calculator did 78 ÷ 3 = 26 first, then 84 + 91 + 26 = 201. Grouping the top, **(84 + 91 + 78) ÷ 3** = 253 ÷ 3 ≈ **84.3**. A quick check: a mean must fall between the lowest score (78) and the highest (91).'
    },
    {
      type: 'mc',
      skill: 'Enter expressions on the TI-30XS',
      stem: 'A $250 bike is marked 18% off. Which TI-30XS keystrokes find the dollar amount of the discount?',
      choices: [
        '18, 2nd, ( [for %], ×, 250, enter',
        '18, ÷, 250, enter',
        '18, ×, 250, enter',
        '2nd, x², 18, ×, 250, enter'
      ],
      answer: 0,
      hint: 'The % symbol is a second function printed above one of the parenthesis keys.',
      why: [
        'Correct: 2nd then ( enters %, so 18% × 250 = 45, a $45 discount.',
        'This finds what fraction 18 is of 250 (0.072), not 18% of 250.',
        'Leaving out the percent gives 4,500, which is more than the bike costs.',
        '2nd then x² is the square root key, so this finds √18 × 250 instead.'
      ],
      explain: 'Press **18**, **2nd**, **(** (which gives %), **×**, **250**, **enter**. The display shows **45**, so the discount is $45. Estimate check: 20% of 250 is 50, and 18% should be a little less.'
    },
    {
      type: 'dropdown',
      skill: 'Enter expressions on the TI-30XS',
      stem: 'To enter 4.5 × 10^{−3} on the TI-30XS, press 4.5, then the [[0]] key, then the [[1]] key, then 3.',
      blanks: [
        { options: ['×10ⁿ', '^', 'x²', '2nd'], answer: 0 },
        { options: ['− (subtract)', '(−) (negative)', '◄►', 'delete'], answer: 1 }
      ],
      hint: 'One key builds the "times ten to a power" part, and the exponent itself is a negative number.',
      explain: 'The **×10ⁿ** key enters "× 10 to the power", and a negative exponent needs the **(−)** negative key, not the subtraction key. The full entry is 4.5 ×10ⁿ (−) 3, which equals 0.0045.'
    },
    {
      type: 'multi',
      skill: 'Avoid common calculator errors',
      stem: 'Which TI-30XS entries correctly give the value of \\frac{(−3)^2 + 7}{4}? Select all that apply.',
      choices: [
        '((−3)² + 7) ÷ 4',
        '(−3)² + 7 ÷ 4',
        '(−3² + 7) ÷ 4',
        'n/d, then (−3)² + 7 on top, ▼, 4, ►, enter'
      ],
      answer: [0, 3],
      hint: 'The value should be (9 + 7) ÷ 4. Check which entries square the negative and divide the whole top.',
      why: [
        'Correct: the outer parentheses group the whole numerator, giving 16 ÷ 4 = 4.',
        'Without grouping the top, only 7 is divided by 4, giving 9 + 1.75 = 10.75.',
        'Without parentheses around −3, the calculator squares only 3, giving (−9 + 7) ÷ 4 = −0.5.',
        'Correct: the n/d template keeps the whole sum in the numerator, giving 4.'
      ],
      explain: '(−3)^2 = 9, so the value is (9 + 7) ÷ 4 = **4**. Both the fully grouped entry and the n/d fraction template give 4. The other entries either split the fraction bar (10.75) or square only the 3 (−0.5).'
    },
    {
      type: 'mc',
      skill: 'Avoid common calculator errors',
      stem: 'Andre computes 12 × 4 on the TI-30XS and sees 48. For the next problem, 30 ÷ 6, he presses ÷, 6, enter and gets 8. What happened?',
      choices: [
        'The calculator rounds 30 ÷ 6 up to the nearest even number, 8.',
        'He needed to press 2nd before ÷ to divide two numbers.',
        'He should press ◄► to change the 8 into the exact answer, 5.',
        'Starting a line with ÷ divided the last answer, 48, by 6; he must type 30 first.'
      ],
      answer: 3,
      hint: 'Look at what the screen shows when a line begins with an operation key.',
      why: [
        'The calculator does not round whole-number division, and 30 ÷ 6 is exactly 5.',
        'Division is a main key and never needs 2nd.',
        '◄► changes the form of a value, not the value itself; 8 cannot become 5.',
        'Correct: the screen shows Ans ÷ 6, which is 48 ÷ 6 = 8, instead of 30 ÷ 6 = 5.'
      ],
      explain: 'When a line starts with an operation, the TI-30XS fills in **Ans** (the previous answer). Andre computed 48 ÷ 6 = 8. Typing **30 ÷ 6 enter** gives **5**. Clearing and reading the entry line before pressing enter catches this.'
    },
    {
      type: 'mc',
      skill: 'Enter expressions on the TI-30XS',
      stem: 'A recipe uses 2\\frac{3}{4} cups of flour per batch. Dev makes 1\\frac{1}{3} batches. He enters each mixed number with 2nd, n/d (U n/d) and multiplies. How many cups of flour does he need?',
      choices: ['4\\frac{1}{12} cups', '3\\frac{2}{3} cups', '2\\frac{1}{4} cups', '2\\frac{1}{16} cups'],
      answer: 1,
      hint: 'Estimate first: about 2.75 × 1.33. Then check the multiplication with mixed-number entry.',
      why: [
        'This adds the two mixed numbers instead of multiplying them.',
        'Correct: \\frac{11}{4} × \\frac{4}{3} = \\frac{11}{3} = 3\\frac{2}{3}.',
        'This multiplies the whole parts (2 × 1) and the fraction parts (\\frac{3}{4} × \\frac{1}{3}) separately, which is not how mixed numbers multiply.',
        'This divides 2\\frac{3}{4} by 1\\frac{1}{3} instead of multiplying.'
      ],
      explain: 'Keystrokes: 2, 2nd, n/d, 3, ▼, 4, ►, ×, 1, 2nd, n/d, 1, ▼, 3, ►, enter. The calculator shows 11/3; press 2nd ×10ⁿ (n/d ◄► U n/d) and enter to see **3\\frac{2}{3}** cups. Estimate check: 2.75 × 1.33 ≈ 3.7.'
    },
    {
      type: 'drag',
      skill: 'Avoid common calculator errors',
      stem: 'Each tile shows an intended expression and the keys a student pressed. Drag each tile into the correct box.',
      items: [
        '(−8)^2: ( (−) 8 ) x²',
        '(−8)^2: (−) 8 x²',
        '\\frac{20}{2 + 3}: 20 ÷ (2 + 3)',
        '\\frac{20}{2 + 3}: 20 ÷ 2 + 3',
        '5^3 − 4: 5 ^ 3 ► − 4',
        '5^3 − 4: 5 ^ 3 − 4 (no ►)'
      ],
      targets: [
        { label: 'Gives the intended value', answer: [0, 2, 4] },
        { label: 'Gives a wrong value', answer: [1, 3, 5] }
      ],
      hint: 'For each tile, ask: is the negative grouped, is the whole denominator grouped, and did the student leave the exponent box?',
      explain: 'Correct entries: ( (−) 8 ) x² = **64**, 20 ÷ (2 + 3) = **4**, and 5 ^ 3 ► − 4 = **121**. Wrong entries: (−) 8 x² squares only 8 and gives −64; 20 ÷ 2 + 3 gives 13; and without ► the − 4 stays in the exponent, giving 5^{3 − 4} = 0.2.'
    }
  ]);

  P('m-strategies', [
    {
      type: 'mc',
      skill: 'Use elimination, estimation and backsolving',
      stem: 'A theater sells adult tickets for $12 and child tickets for $8. A group buys 15 tickets for $148. How many adult tickets did they buy?',
      choices: ['5', '7', '8', '10'],
      answer: 1,
      hint: 'Try a middle choice. If a adult tickets are bought, then 15 − a child tickets are bought.',
      why: [
        '5 adult and 10 child tickets cost $60 + $80 = $140, which is $8 short.',
        'Correct: 7 adult and 8 child tickets cost $84 + $64 = $148.',
        '8 adult and 7 child tickets cost $96 + $56 = $152, which is too much.',
        '10 adult and 5 child tickets cost $120 + $40 = $160, which is too much.'
      ],
      explain: 'Backsolve, starting with a middle choice. **8 adults:** 8 × 12 + 7 × 8 = 96 + 56 = 152, too high, so try fewer adults. **7 adults:** 7 × 12 + 8 × 8 = 84 + 64 = **148** ✓. The group bought **7** adult tickets.'
    },
    {
      type: 'mc',
      skill: 'Use elimination, estimation and backsolving',
      stem: 'Kendra buys three items priced $19.89, $42.15 and $28.97. Without adding exactly, which total is correct?',
      choices: ['$910.10', '$81.01', '$101.01', '$91.01'],
      answer: 3,
      hint: 'Round each price to the nearest dollar and add.',
      why: [
        'This is about ten times the estimate, a misplaced decimal point.',
        'This is about $10 below the estimate of $91.',
        'This is about $10 above the estimate of $91.',
        'Correct: $20 + $42 + $29 = $91, and only this choice is close.'
      ],
      explain: 'Round to the nearest dollar: 20 + 42 + 29 = **91**. Only **$91.01** is close; the others are off by $10 or by a decimal place. Exact check: 19.89 + 42.15 + 28.97 = 91.01.'
    },
    {
      type: 'mc',
      skill: 'Use elimination, estimation and backsolving',
      stem: 'A store raises the price p of a lamp by 20%. Later it lowers the new price by 20%. Which expression gives the final price?',
      choices: ['p', '1.04p', '0.96p', '0.8p'],
      answer: 2,
      hint: 'Pick an easy number for p, such as 100, and follow both changes.',
      why: [
        'The 20% decrease is taken from a larger price, so it removes more than the increase added.',
        'The final price is lower than p, not higher.',
        'Correct: with p = 100, the price goes to 120 and then to 120 − 24 = 96.',
        'This applies only the 20% decrease and ignores the increase.'
      ],
      explain: 'Pick **p = 100**. A 20% increase gives 120. A 20% decrease of 120 is 24, so the final price is 96. Only **0.96p** gives 96 when p = 100. Algebraically, 1.2 × 0.8 = 0.96.'
    },
    {
      type: 'multi',
      skill: 'Use elimination, estimation and backsolving',
      stem: 'A worker earns $16.50 per hour and works 38 hours in one week. Before you calculate exactly, which answer choices can you eliminate for the week\'s pay? Select all that apply.',
      choices: ['$62.70', '$627.00', '$6,270.00', '−$627.00', '627 hours'],
      answer: [0, 2, 3, 4],
      hint: 'Estimate with 16 × 40, then check each choice for size, sign and units.',
      why: [
        'Eliminate: the estimate is about $640, so $62.70 is ten times too small.',
        'Keep: this is close to the $640 estimate, has a positive sign and is in dollars.',
        'Eliminate: this is about ten times the estimate.',
        'Eliminate: pay for work done cannot be negative.',
        'Eliminate: the question asks for dollars, not hours.'
      ],
      explain: 'Estimate: 16 × 40 = 640. Cross out choices that are far from $640 ($62.70 and $6,270.00), have the wrong sign (−$627.00) or the wrong units (627 hours). Only **$627.00** remains, and 16.50 × 38 = 627 confirms it.'
    },
    {
      type: 'fill',
      skill: 'Pace yourself and handle GED question types',
      stem: 'You have used 70 of the 115 minutes on the GED Math test and have 18 questions left. On average, how many minutes can you spend on each remaining question?',
      answer: [2.5, '2.50'],
      suffix: 'minutes',
      hint: 'First find how many minutes remain, then share them among the questions left.',
      explain: '115 − 70 = 45 minutes remain. 45 ÷ 18 = **2.5** minutes per question, which matches the usual pace, so you are on track.'
    },
    {
      type: 'dropdown',
      skill: 'Pace yourself and handle GED question types',
      stem: 'A fill-in-the-blank box has "ft" printed after it, and your answer is 12.5 feet. You should type [[0]]. If you are unsure of a question on Part 2, you should [[1]] before moving on. After you leave the first 5 questions, you [[2]] return to them.',
      blanks: [
        { options: ['12.5', '12.5 ft', 'twelve and a half'], answer: 0 },
        { options: ['leave it blank', 'enter a best guess and flag it', 'restart the section'], answer: 1 },
        { options: ['can', 'cannot'], answer: 1 }
      ],
      hint: 'Think about what the box already shows, whether blanks earn any points and what happens to Part 1.',
      explain: 'Type only the number, **12.5**, because the unit is already printed. **Enter a best guess and flag it**, because there is no penalty for guessing and a blank earns nothing. You **cannot** return to the first 5 no-calculator questions once you leave them.'
    },
    {
      type: 'mc',
      skill: 'Pace yourself and handle GED question types',
      stem: 'You are 60 minutes into the 115-minute GED Math test and have answered 18 of the 46 questions. Which statement best describes your pace?',
      choices: [
        'You are about 6 questions behind a 2.5-minute pace, so guess and flag long items to catch up.',
        'You are ahead of pace, so you can spend extra time on each remaining item.',
        'You are exactly on pace, because 60 ÷ 18 is about 2.5 minutes per question.',
        'Go back to the first 5 no-calculator questions, which are quicker, to make up time.'
      ],
      answer: 0,
      hint: 'At 2.5 minutes per question, how many questions should be done after 60 minutes?',
      why: [
        'Correct: 60 ÷ 2.5 = 24 questions is the target, and 18 is 6 behind.',
        'You have averaged more than 3 minutes per question, so you are behind, not ahead.',
        '60 ÷ 18 is about 3.3 minutes per question, not 2.5.',
        'The first 5 questions lock once you leave them, so you cannot go back.'
      ],
      explain: 'At 2.5 minutes each, 60 minutes covers 60 ÷ 2.5 = 24 questions. You have done 18, so you are **6 behind**. The remaining 28 questions share 55 minutes, about 2 minutes each, so guess, flag and move on whenever a question stalls.'
    },
    {
      type: 'mc',
      skill: 'Use elimination, estimation and backsolving',
      stem: 'A phone plan costs $35 per month and includes 200 texts. Each text over 200 costs $0.10. Lin sent 340 texts in March. How much more than the $35 base price did Lin pay?',
      choices: ['$34', '$49', '$14', '$35'],
      answer: 2,
      hint: 'Re-read the last sentence. Is it asking for the whole bill or only the extra charge?',
      why: [
        'This charges for all 340 texts instead of only the 140 texts over the limit.',
        'This is the whole bill ($35 + $14), but the question asks only for the extra amount.',
        'Correct: 340 − 200 = 140 extra texts, and 140 × $0.10 = $14.',
        'This is the base price, which the question tells you to leave out.'
      ],
      explain: 'Extra texts: 340 − 200 = 140. Extra charge: 140 × $0.10 = **$14**. The total bill would be $49, which is a trap because the question asks how much **more** than the base price Lin paid.'
    }
  ]);
})();
