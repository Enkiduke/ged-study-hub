/* Extra practice · Math Unit 1. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u1-number-sense.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-whole-numbers', [
    {
      type: 'mc',
      skill: 'Find the value of a digit',
      stem: 'A state reports 9,153,280 registered vehicles. What is the value of the digit 5 in this number?',
      choices: ['5,000', '50,000', '500,000', '5,000,000'],
      answer: 1,
      hint: 'Split the number into comma groups. Which group holds the 5, and where does it sit in that group?',
      why: ['The 3 counts thousands, one place to the right of the 5.', 'Correct: the 5 is in the ten-thousands place.', 'The 1 counts hundred-thousands, one place to the left of the 5.', 'The 9 counts millions.'],
      explain: 'The groups are 9 | 153 | 280. In the thousands group, 1 is hundred-thousands, **5 is ten-thousands** and 3 is thousands. So the 5 is worth 5 × 10,000 = **50,000**.'
    },
    {
      type: 'fill',
      skill: 'Find the value of a digit',
      stem: 'A city budget lists a road project at “three hundred eight thousand, fifty dollars.” Write this amount in digits.',
      prefix: '$',
      answer: [308050],
      hint: 'Write the thousands group first, then a three-digit group for the rest. Use zeros to hold empty places.',
      explain: 'Three hundred eight thousand is the group **308**. Fifty needs three places in the last group: **050**. Together: **$308,050**.'
    },
    {
      type: 'mc',
      skill: 'Round to a given place',
      stem: 'A stadium recorded 68,947 fans at a game. A reporter rounds the attendance to the nearest thousand. Which number should the reporter use?',
      choices: ['68,000', '68,900', '70,000', '69,000'],
      answer: 3,
      hint: 'Which two thousands is 68,947 between? Is it past the halfway point?',
      why: ['The hundreds digit is 9, so the thousands digit goes up, not down.', 'That rounds to the nearest hundred, not thousand.', 'That rounds to the nearest ten-thousand.', 'Correct: 68,947 is past 68,500, so it rounds up to 69,000.'],
      explain: '68,947 is between 68,000 and 69,000. The digit to the right of the thousands place is **9**, so round up: **69,000**.'
    },
    {
      type: 'dropdown',
      skill: 'Round to a given place',
      stem: 'A warehouse holds 3,962 boxes. Rounded to the nearest ten, that is [[0]] boxes. Rounded to the nearest hundred, it is [[1]] boxes.',
      blanks: [
        { options: ['3,960', '3,970', '4,000'], answer: 0 },
        { options: ['3,900', '4,000', '3,960'], answer: 1 }
      ],
      hint: 'Start from 3,962 both times. For tens look at the ones digit; for hundreds look at the tens digit.',
      explain: 'Nearest ten: the ones digit is 2, so keep **3,960**. Nearest hundred: the tens digit is 6, so the 9 hundreds go up to 10 hundreds. Carry to get **4,000**.'
    },
    {
      type: 'mc',
      skill: 'Estimate a total',
      stem: 'A family buys a refrigerator for $1,189, a stove for $612 and a dishwasher for $498. Round each price to the nearest hundred. Which is the best estimate of the total?',
      choices: ['$2,100', '$2,200', '$2,300', '$2,400'],
      answer: 2,
      hint: 'Round each of the three prices before adding.',
      why: ['That drops both $1,189 and $498 instead of rounding them up.', 'Check $498: is it closer to $400 or $500?', 'Correct: $1,200 + $600 + $500 = $2,300.', 'Check $612: is it closer to $600 or $700?'],
      explain: '$1,189 → $1,200, $612 → $600, $498 → $500. The estimate is **$2,300**. The exact total, $2,299, is very close.'
    },
    {
      type: 'mc',
      skill: 'Estimate a total',
      stem: 'Four weekly grocery receipts are $214, $188, $243 and $197. Round each receipt to the nearest ten. What is the estimated total for the month?',
      choices: ['$840', '$820', '$860', '$800'],
      answer: 0,
      hint: 'Round each receipt by itself. Which ten is closest to each amount?',
      why: ['Correct: $210 + $190 + $240 + $200 = $840.', 'That rounds $188 and $197 down. Are they closer to the ten above or below?', 'That rounds $214 and $243 up. Look at their ones digits.', 'That rounds each receipt to the nearest hundred, not ten.'],
      explain: '$214 → $210, $188 → $190, $243 → $240, $197 → $200. The estimate is **$840**, close to the exact $842.'
    },
    {
      type: 'mc',
      skill: 'Find a total or an equal share',
      stem: 'A factory packs 1,152 jars into cases. Each case holds 24 jars. How many full cases does it pack?',
      choices: ['1,128', '1,176', '48', '27,648'],
      answer: 2,
      hint: 'You know the total and the size of one group. Which quantity is missing?',
      why: ['That subtracts 24 once. Packing equal cases means sharing the total into groups.', 'That adds 24 to the total. Does packing increase the number of jars?', 'Correct: 1,152 ÷ 24 = 48 cases.', 'That multiplies, which would be the jar count for 1,152 cases.'],
      explain: 'The total is known and you need the number of equal groups, so divide: 1,152 ÷ 24 = **48 cases**. Check: 48 × 24 = 1,152. Estimate: about 1,200 ÷ 25 ≈ 48.'
    },
    {
      type: 'fill',
      skill: 'Find a total or an equal share',
      stem: 'A landscaper plants 18 rows of shrubs along a highway. Each row has 35 shrubs. How many shrubs does she plant?',
      suffix: 'shrubs',
      answer: [630],
      hint: 'You know one row and the number of rows. Do you need the total or one share?',
      explain: 'One group and the number of groups are known, so multiply: 18 × 35 = 10 × 35 + 8 × 35 = 350 + 280 = **630 shrubs**. Check: 20 × 35 = 700 is a little high, as expected.'
    }
  ]);

  P('m-word-problems', [
    {
      type: 'mc',
      skill: 'Pick out the facts the question needs',
      stem: 'A child-care center charges $210 per week for each child. Ms. Ortiz has 2 children enrolled. The center is open 50 weeks a year and has 14 staff members. How much does Ms. Ortiz pay for 4 weeks?',
      choices: ['$840', '$1,694', '$21,000', '$1,680'],
      answer: 3,
      hint: 'The question asks about 4 weeks for her children. Which facts describe the center instead?',
      why: ['That is 4 weeks for only one child.', 'That adds the 14 staff members, which do not affect her bill.', 'That uses 50 weeks instead of the 4 weeks asked about.', 'Correct: 2 × $210 × 4 = $1,680.'],
      explain: 'One week for both children: 2 × $210 = $420. For 4 weeks: 4 × $420 = **$1,680**. The 50 weeks and 14 staff members are extra information.'
    },
    {
      type: 'multi',
      skill: 'Pick out the facts the question needs',
      stem: 'A tutor charges $35 per session plus a one-time $20 materials fee. A student signs up for 6 sessions, held on Tuesdays at 4 p.m. The tutoring center is 9 miles from the student’s home. Which facts are needed to find the total cost of tutoring? Select all that apply.',
      choices: ['$35 per session', 'The one-time $20 fee', '6 sessions', 'Tuesdays at 4 p.m.', '9 miles from home'],
      answer: [0, 1, 2],
      hint: 'Which facts would change the dollar amount if they were different?',
      why: ['Needed: the price of each session.', 'Needed: the fee is part of the total cost.', 'Needed: it tells how many times the session price is charged.', 'Not needed: the day and time do not change the cost.', 'Not needed: the distance does not change what the tutor charges.'],
      explain: 'Total cost = 6 × $35 + $20 = $210 + $20 = **$230**. Only the price, the fee and the number of sessions matter. The schedule and the distance are extra.'
    },
    {
      type: 'mc',
      skill: 'Plan a multi-step problem',
      stem: 'Amir buys 3 shirts at $24 each and 2 pairs of pants at $38 each. He pays with $200. How much change should he get?',
      choices: ['$52', '$148', '$90', '$138'],
      answer: 0,
      hint: 'Find the cost of the shirts and the cost of the pants before you think about change.',
      why: ['Correct: $200 − ($72 + $76) = $52.', 'That is the cost of the clothes, not the change.', 'That counts only one pair of pants.', 'That subtracts one shirt and one pair of pants instead of all five items.'],
      explain: 'Shirts: 3 × $24 = $72. Pants: 2 × $38 = $76. Total: $148. Change: $200 − $148 = **$52**.'
    },
    {
      type: 'fill',
      skill: 'Plan a multi-step problem',
      stem: 'A school rents 3 buses for a field trip. Each bus has 52 seats. There are 137 students and 12 adult chaperones going, and each person needs a seat. How many seats will be empty?',
      suffix: 'seats',
      answer: [7],
      hint: 'You need two totals first: the number of seats and the number of riders.',
      explain: 'Seats: 3 × 52 = 156. Riders: 137 + 12 = 149. Empty seats: 156 − 149 = **7**.'
    },
    {
      type: 'mc',
      skill: 'Plan a multi-step problem',
      stem: 'Notebooks usually cost $4 each. During a sale, every notebook is $1 off. Lena buys 12 notebooks and pays a $3 shipping fee for the order. Which expression gives her total cost?',
      choices: ['12 × 4 − 1 + 3', '12 × (4 − 1) + 3', '12 × (4 − 1 + 3)', '(12 × 4 − 1) ÷ 3'],
      answer: 1,
      hint: 'Is the $1 discount taken once or from every notebook? Is shipping charged once or for every notebook?',
      why: ['That takes $1 off the whole order once, but the discount applies to each notebook.', 'Correct: each notebook costs $4 − $1, times 12, plus one $3 shipping fee.', 'That charges shipping on every notebook.', 'Shipping is added, not used to divide the cost.'],
      explain: 'Each notebook costs 4 − 1 = $3, so 12 notebooks cost 12 × (4 − 1). Shipping is charged once: **12 × (4 − 1) + 3** = 36 + 3 = $39.'
    },
    {
      type: 'mc',
      skill: 'Use a rate formula',
      stem: 'A bus averages 48 miles per hour. It leaves at 9:00 a.m. and travels 168 miles without stopping. At what time does it arrive?',
      choices: ['12:00 p.m.', '1:00 p.m.', '12:50 p.m.', '12:30 p.m.'],
      answer: 3,
      hint: 'Find the travel time with t = d ÷ r. How many minutes is a half hour?',
      why: ['That uses 3 hours and drops the extra half hour.', 'That rounds the trip up to 4 hours.', 'That reads 3.5 hours as 3 hours 50 minutes. Half an hour is 30 minutes.', 'Correct: 168 ÷ 48 = 3.5 hours, and 9:00 a.m. plus 3 hours 30 minutes is 12:30 p.m.'],
      explain: 't = d ÷ r = 168 ÷ 48 = **3.5 hours** = 3 hours 30 minutes. 9:00 a.m. + 3 h 30 min = **12:30 p.m.** Check: 48 × 3.5 = 168.'
    },
    {
      type: 'fill',
      skill: 'Use a rate formula',
      stem: 'A bottling machine fills 85 bottles per minute. How many minutes will it take to fill 2,040 bottles?',
      suffix: 'minutes',
      answer: [24],
      hint: 'You know the total and the rate. How many groups of 85 fit in 2,040?',
      explain: 'Time = total ÷ rate = 2,040 ÷ 85 = **24 minutes**. Check: 85 × 24 = 2,040.'
    },
    {
      type: 'mc',
      skill: 'Use a rate formula',
      stem: 'Two cars leave the same rest stop at noon and drive in opposite directions. One averages 55 miles per hour and the other averages 65 miles per hour. How far apart are they after 3 hours?',
      choices: ['30 miles', '165 miles', '360 miles', '195 miles'],
      answer: 2,
      hint: 'Find how far each car goes. Moving in opposite directions, do the distances combine or cancel?',
      why: ['That uses the difference in speeds, which would apply if they drove the same direction.', 'That is only the slower car’s distance.', 'Correct: 165 + 195 = 360 miles.', 'That is only the faster car’s distance.'],
      explain: 'Slower car: d = 55 × 3 = 165 miles. Faster car: d = 65 × 3 = 195 miles. Opposite directions add: 165 + 195 = **360 miles**. Or combine the speeds: (55 + 65) × 3 = 360.'
    }
  ]);

  P('m-signed-numbers', [
    {
      type: 'mc',
      skill: 'Compare signed numbers and find absolute value',
      stem: 'Four checking accounts have balances of −$45, $12, −$8 and −$60. Which list shows the balances from **lowest to highest**?',
      choices: ['−$8, −$45, −$60, $12', '−$60, −$45, −$8, $12', '$12, −$8, −$45, −$60', '−$45, −$60, −$8, $12'],
      answer: 1,
      hint: 'The lowest balance is the one farthest left on a number line.',
      why: ['That orders the debts by size of the digits. Owing $60 is lower than owing $8.', 'Correct: −60 is farthest left, then −45, then −8, then 12.', 'That is highest to lowest.', 'Compare −45 and −60: which debt is larger?'],
      explain: 'On a number line, −60 < −45 < −8 < 12. The order is **−$60, −$45, −$8, $12**.'
    },
    {
      type: 'fill',
      skill: 'Compare signed numbers and find absolute value',
      stem: 'The lowest point in a valley is 86 meters below sea level (−86 m). The top of a nearby hill is 412 meters above sea level. How many meters higher is the hilltop than the valley floor?',
      suffix: 'meters',
      answer: [498],
      hint: 'Find the distance between −86 and 412. Count up to 0, then past it.',
      explain: 'Distance = |412 − (−86)| = |412 + 86| = **498 meters**. That is 86 meters up to sea level plus 412 more.'
    },
    {
      type: 'mc',
      skill: 'Compare signed numbers and find absolute value',
      stem: 'Which expression has the **greatest** value?',
      choices: ['|−3|', '−|−8|', '|−11| − |4|', '|−6 + 2|'],
      answer: 2,
      hint: 'Find the value of each expression first. Work inside the bars before taking absolute value.',
      why: ['|−3| = 3, which is less than another choice.', 'The minus sign is outside the bars, so this equals −8.', 'Correct: 11 − 4 = 7, the largest value.', 'Inside the bars −6 + 2 = −4, so this equals 4.'],
      explain: 'The values are 3, −8, **7** and 4. The greatest is **|−11| − |4| = 7**.'
    },
    {
      type: 'fill',
      skill: 'Add and subtract signed numbers',
      stem: 'A share of stock fell $7 on Monday, rose $3 on Tuesday and fell $5 on Wednesday. Write the total change over the three days as a signed number of dollars.',
      answer: [-9],
      hint: 'Write each change as a signed number, then add them in order.',
      explain: '(−7) + 3 + (−5) = −4 + (−5) = **−9**. The stock lost $9 over the three days.'
    },
    {
      type: 'mc',
      skill: 'Add and subtract signed numbers',
      stem: 'Evaluate: −14 − 9 + (−3) − (−20)',
      choices: ['−46', '6', '−26', '−6'],
      answer: 3,
      hint: 'Rewrite each subtraction as adding the opposite, then work left to right.',
      why: ['That subtracts 20 instead of adding it. Subtracting −20 means adding 20.', 'Check the sign: the negatives total −26, which is farther from zero than 20.', 'That leaves out the last term, − (−20).', 'Correct: −14 − 9 − 3 + 20 = −6.'],
      explain: '−14 − 9 = −23. −23 + (−3) = −26. −26 − (−20) = −26 + 20 = **−6**.'
    },
    {
      type: 'mc',
      skill: 'Add and subtract signed numbers',
      stem: 'At 4 p.m. the temperature was 3°F. By 2 a.m. it was −15°F. Which describes the change in temperature?',
      choices: ['A drop of 18 degrees', 'A drop of 12 degrees', 'A rise of 18 degrees', 'A rise of 12 degrees'],
      answer: 0,
      hint: 'Change = ending temperature − starting temperature. Did it get warmer or colder?',
      why: ['Correct: −15 − 3 = −18, a drop of 18 degrees.', 'That subtracts 3 from 15 and ignores that the readings are on opposite sides of zero.', 'The temperature went from above zero to below zero, so it fell.', 'The temperature fell, and the gap crosses zero, so it is more than 12.'],
      explain: 'Change = −15 − 3 = **−18**. It fell 3 degrees to reach 0 and 15 more to reach −15, a **drop of 18 degrees**.'
    },
    {
      type: 'fill',
      skill: 'Multiply and divide signed numbers',
      stem: 'A diver descends at a steady rate. Her depth changes by −6 feet each minute. What is the total change in her depth after 7 minutes? Write it as a signed number.',
      suffix: 'feet',
      answer: [-42],
      hint: 'Seven equal changes of −6. What sign does a negative times a positive give?',
      explain: '(−6) × 7 = **−42 feet**. One negative factor gives a negative product: she is 42 feet deeper.'
    },
    {
      type: 'drag',
      skill: 'Multiply and divide signed numbers',
      stem: 'Drag each expression into the box that describes its value.',
      items: ['(−7)(−3)', '−36 ÷ 4', '0 ÷ (−5)', '8 ÷ 0', '(−2)(−2)(−2)', '−40 ÷ (−8)'],
      targets: [
        { label: 'Positive', answer: [0, 5] },
        { label: 'Negative', answer: [1, 4] },
        { label: 'Zero', answer: [2] },
        { label: 'Undefined', answer: [3] }
      ],
      hint: 'Count the negative signs in each one. Watch for zero as the number being divided and zero as the divisor.',
      explain: '(−7)(−3) = 21 and −40 ÷ (−8) = 5 are **positive** (two negatives). −36 ÷ 4 = −9 and (−2)(−2)(−2) = −8 are **negative** (an odd count of negatives). 0 ÷ (−5) = **0**. 8 ÷ 0 is **undefined** because no number times 0 equals 8.'
    }
  ]);

  P('m-order-ops', [
    {
      type: 'mc',
      skill: 'Use the order of operations',
      stem: 'Simplify: 50 − 14 ÷ 2 × 3',
      choices: ['54', '6', '29', '43'],
      answer: 2,
      hint: 'Do division and multiplication from left to right before subtracting.',
      why: ['That subtracts first: (50 − 14) ÷ 2 × 3.', 'That subtracts first and multiplies 2 × 3 before dividing.', 'Correct: 14 ÷ 2 = 7, 7 × 3 = 21, and 50 − 21 = 29.', 'That stops after 14 ÷ 2 and forgets to multiply by 3.'],
      explain: 'Left to right for × and ÷: 14 ÷ 2 = 7, then 7 × 3 = 21. Then subtract: 50 − 21 = **29**.'
    },
    {
      type: 'fill',
      skill: 'Use the order of operations',
      stem: 'Simplify: 7 + 3 × 4^2 − 10 ÷ 5',
      answer: [53],
      hint: 'Exponents come before multiplication. Add and subtract last.',
      explain: 'Exponent: 4^2 = 16. Multiply and divide: 3 × 16 = 48 and 10 ÷ 5 = 2. Then 7 + 48 − 2 = **53**.'
    },
    {
      type: 'dropdown',
      skill: 'Use the order of operations',
      stem: 'A theater sells 120 adult tickets at $15 each and 85 child tickets at $9 each. The expression [[0]] gives the total ticket sales, which equal [[1]].',
      blanks: [
        { options: ['120 × 15 + 85 × 9', '(120 + 85) × (15 + 9)', '120 + 85 × 15 + 9'], answer: 0 },
        { options: ['$1,404', '$2,565', '$4,920'], answer: 1 }
      ],
      hint: 'Find the sales for each ticket type, then combine them. Which expression multiplies before adding?',
      explain: 'Adult sales: 120 × 15 = $1,800. Child sales: 85 × 9 = $765. Multiplication comes before addition, so **120 × 15 + 85 × 9** = **$2,565**. Adding the counts and the prices first would charge every ticket $24.'
    },
    {
      type: 'mc',
      skill: 'Use the order of operations',
      stem: 'Ray simplifies 36 ÷ 4 × 3 by writing 36 ÷ 12 = 3. Which statement about his work is correct?',
      choices: ['He is right, because M comes before D in PEMDAS.', 'He is wrong. Divide first, left to right: 9 × 3 = 27.', 'He is right, because either order gives the same answer.', 'He is wrong. Rewrite it as 36 ÷ (4 × 3) = 3.'],
      answer: 1,
      hint: 'Multiplication and division share one step. In what order do you do them?',
      why: ['Multiplication and division have equal rank; PEMDAS lists M first only for the memory aid.', 'Correct: work left to right, so 36 ÷ 4 = 9 comes first, then 9 × 3 = 27.', 'The two orders give 27 and 3, so order matters.', 'Adding parentheses changes the expression and gives his wrong answer again.'],
      explain: 'Multiplication and division are done **left to right**. 36 ÷ 4 = 9, then 9 × 3 = **27**. Ray multiplied first, which changes the problem to 36 ÷ (4 × 3).'
    },
    {
      type: 'fill',
      skill: 'Simplify grouping symbols and fraction bars',
      stem: 'Simplify: 4[18 − (2 + 3)^2 ÷ 5]',
      answer: [52],
      hint: 'Work from the innermost grouping outward. Inside the brackets, follow the order of operations.',
      explain: 'Innermost: 2 + 3 = 5. Exponent: 5^2 = 25. Divide: 25 ÷ 5 = 5. Brackets: 18 − 5 = 13. Multiply: 4 × 13 = **52**.'
    },
    {
      type: 'mc',
      skill: 'Simplify grouping symbols and fraction bars',
      stem: 'Simplify: \\frac{6^2 − 4 × 3}{2 + 6}',
      choices: ['3', '12', '36', '0'],
      answer: 0,
      hint: 'A fraction bar groups the whole top and the whole bottom. Simplify each before dividing.',
      why: ['Correct: the top is 36 − 12 = 24, the bottom is 8, and 24 ÷ 8 = 3.', 'That subtracts 36 − 4 before multiplying by 3.', 'That ignores the fraction bar and divides only 4 × 3 by 2.', 'That treats 6^2 as 6 × 2 = 12.'],
      explain: 'Top: 6^2 − 4 × 3 = 36 − 12 = 24. Bottom: 2 + 6 = 8. Then 24 ÷ 8 = **3**.'
    },
    {
      type: 'mc',
      skill: 'Simplify grouping symbols and fraction bars',
      stem: 'Simplify: 20 − 3|2 − 8| + 4',
      choices: ['42', '106', '−10', '6'],
      answer: 3,
      hint: 'Treat the absolute value bars like parentheses. What is |2 − 8|?',
      why: ['That keeps the inside as −6 instead of taking its absolute value.', 'That subtracts 20 − 3 before multiplying.', 'That adds 6 + 4 before multiplying by 3.', 'Correct: |2 − 8| = 6, 3 × 6 = 18, and 20 − 18 + 4 = 6.'],
      explain: 'Inside the bars: 2 − 8 = −6, and |−6| = 6. Multiply: 3 × 6 = 18. Left to right: 20 − 18 + 4 = **6**.'
    },
    {
      type: 'multi',
      skill: 'Simplify grouping symbols and fraction bars',
      stem: 'Which expressions equal 16? Select all that apply.',
      choices: ['(2 + 6)^2 ÷ 4', '2 + 6^2 ÷ 4', '(40 − 8) ÷ 2', '|3 − 7| × 4', '(4 − 2)^2 × 2'],
      answer: [0, 2, 3],
      hint: 'Simplify each grouping first, then apply exponents, then multiply or divide.',
      why: ['Equals 16: 8^2 = 64, and 64 ÷ 4 = 16.', 'Equals 11: without parentheses, only 6 is squared, so 2 + 36 ÷ 4 = 2 + 9.', 'Equals 16: 32 ÷ 2 = 16.', 'Equals 16: |−4| = 4, and 4 × 4 = 16.', 'Equals 8: 2^2 = 4, and 4 × 2 = 8.'],
      explain: '(2 + 6)^2 ÷ 4 = 64 ÷ 4 = 16. (40 − 8) ÷ 2 = 16. |3 − 7| × 4 = 4 × 4 = 16. The other two are 2 + 9 = 11 and 4 × 2 = 8.'
    }
  ]);

  P('m-factors', [
    {
      type: 'mc',
      skill: 'Find factors and primes',
      stem: 'A coach has 54 players. She wants to split them into teams of equal size with no one left over. Which team size works?',
      choices: ['6 players', '4 players', '7 players', '8 players'],
      answer: 0,
      hint: 'A team size works only if it divides 54 evenly.',
      why: ['Correct: 54 ÷ 6 = 9 teams with no one left over.', '54 ÷ 4 = 13 with 2 players left over.', '54 ÷ 7 = 7 with 5 players left over.', '54 ÷ 8 = 6 with 6 players left over.'],
      explain: 'The factors of 54 are 1, 2, 3, **6**, 9, 18, 27 and 54. Only 6 appears among the choices: **6 players** per team makes 9 teams.'
    },
    {
      type: 'multi',
      skill: 'Find factors and primes',
      stem: 'Which numbers are factors of 84? Select all that apply.',
      choices: ['4', '6', '8', '12', '14', '16'],
      answer: [0, 1, 3, 4],
      hint: 'Test each choice: does it divide 84 with no remainder? Find its partner.',
      why: ['Factor: 4 × 21 = 84.', 'Factor: 6 × 14 = 84.', 'Not a factor: 84 ÷ 8 = 10 remainder 4.', 'Factor: 12 × 7 = 84.', 'Factor: 14 × 6 = 84.', 'Not a factor: 84 ÷ 16 = 5 remainder 4.'],
      explain: 'The factor pairs of 84 are 1 × 84, 2 × 42, 3 × 28, 4 × 21, 6 × 14 and 7 × 12. So **4, 6, 12 and 14** are factors. 8 and 16 leave remainders.'
    },
    {
      type: 'mc',
      skill: 'Find factors and primes',
      stem: 'Which number is **not** prime?',
      choices: ['37', '41', '51', '43'],
      answer: 2,
      hint: 'Try small divisors such as 2, 3, 5 and 7. Adding the digits tests for 3.',
      why: ['37 has only the factors 1 and 37.', '41 has only the factors 1 and 41.', 'Correct: 51 = 3 × 17, so it has more than two factors.', '43 has only the factors 1 and 43.'],
      explain: 'The digits of 51 add to 6, which is divisible by 3. So 51 = **3 × 17** and has four factors: 1, 3, 17 and 51. The other choices are prime.'
    },
    {
      type: 'mc',
      skill: 'Find the GCF',
      stem: 'A caterer has 45 chicken wraps and 60 veggie wraps. She wants to make identical platters with the same mix on each and no wraps left over. What is the greatest number of platters, and what is on each?',
      choices: ['5 platters, each with 9 chicken and 12 veggie wraps', '3 platters, each with 15 chicken and 20 veggie wraps', '15 platters, each with 4 chicken and 3 veggie wraps', '15 platters, each with 3 chicken and 4 veggie wraps'],
      answer: 3,
      hint: 'The number of platters must divide both 45 and 60. Which is the largest such number?',
      why: ['5 divides both, but it is not the greatest common factor.', '3 divides both, but a larger number also does.', '15 is right, but 15 × 4 = 60 chicken wraps. She has only 45.', 'Correct: the GCF is 15, and 45 ÷ 15 = 3 and 60 ÷ 15 = 4.'],
      explain: 'Factors of 45: 1, 3, 5, 9, **15**, 45. Factors of 60: 1, 2, 3, 4, 5, 6, 10, 12, **15**, 20, 30, 60. GCF = **15 platters**, each with 45 ÷ 15 = **3 chicken** and 60 ÷ 15 = **4 veggie** wraps.'
    },
    {
      type: 'fill',
      skill: 'Find the GCF',
      stem: 'To write the fraction \\frac{48}{72} in lowest terms, you divide the top and bottom by their greatest common factor. What is the GCF of 48 and 72?',
      answer: [24],
      hint: 'List the factors of 48 and check which ones also divide 72. Start with the largest.',
      explain: 'Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, **24**, 48. Of these, 24 is the largest that divides 72 (72 ÷ 24 = 3). GCF = **24**, so \\frac{48}{72} = \\frac{2}{3}.'
    },
    {
      type: 'dropdown',
      skill: 'Find the GCF',
      stem: 'A crafter has a 36-inch ribbon and a 54-inch ribbon. She wants to cut both into pieces that are all the same length, as long as possible, with nothing left over. This situation calls for the [[0]], and each piece will be [[1]] inches long.',
      blanks: [
        { options: ['GCF', 'LCM'], answer: 0 },
        { options: ['9', '18', '108'], answer: 1 }
      ],
      hint: 'Are you splitting what you have into equal parts, or waiting for repeating counts to line up?',
      explain: 'Cutting both ribbons into equal pieces means the piece length must divide 36 and 54, so use the **GCF**. Common factors include 1, 2, 3, 6, 9 and 18. The greatest is **18 inches**: 36 ÷ 18 = 2 pieces and 54 ÷ 18 = 3 pieces. 108 is the LCM, which is longer than either ribbon.'
    },
    {
      type: 'fill',
      skill: 'Find the LCM',
      stem: 'A pharmacy restocks vitamins every 14 days and cough syrup every 21 days. Both were restocked today. In how many days will both be restocked on the same day again?',
      suffix: 'days',
      answer: [42],
      hint: 'Count by 21s and check each number for 14.',
      explain: 'Multiples of 21: 21, **42**, 63, … 21 ÷ 14 leaves a remainder, but 42 ÷ 14 = 3. The LCM is **42 days**.'
    },
    {
      type: 'mc',
      skill: 'Find the LCM',
      stem: 'What is the least common multiple of 5, 6 and 8?',
      choices: ['240', '40', '19', '120'],
      answer: 3,
      hint: 'Count by the largest number, 8, and check each multiple for both 5 and 6.',
      why: ['240 is a common multiple, but it is not the least one.', '40 works for 5 and 8, but 40 ÷ 6 leaves a remainder.', 'That adds the numbers. A multiple is reached by counting by a number.', 'Correct: 120 is the smallest number that 5, 6 and 8 all divide evenly.'],
      explain: 'Multiples of 8 that also end in 0 or 5 (so 5 divides them): 40, 80, 120, … 40 ÷ 6 and 80 ÷ 6 leave remainders, but 120 ÷ 6 = 20. LCM = **120**. Multiplying 5 × 6 × 8 = 240 gives a common multiple that is too large.'
    }
  ]);
})();
