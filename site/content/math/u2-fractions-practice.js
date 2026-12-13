/* Extra practice · Math Unit 2. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u2-fractions.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-decimals', [
    {
      type: 'mc',
      skill: 'Compare and round decimals',
      stem: 'Four sprinters ran the same race. Their times are shown below. Who was **fastest**?',
      choices: ['Ayla, 12.08 seconds', 'Brent, 12.8 seconds', 'Cora, 12.075 seconds', 'Dev, 12.18 seconds'],
      answer: 2,
      hint: 'The fastest runner has the smallest time. Give every time three decimal places.',
      why: [
        '12.08 = 12.080, which is a little more than 12.075.',
        '12.8 = 12.800 is the slowest time. It only looks small because it has fewer digits.',
        'Correct: 12.075 is the smallest time, so Cora finished first.',
        '12.18 = 12.180, which is more than 12.075.'
      ],
      explain: 'Fastest means the **least** time. Write each with three decimal places: 12.080, 12.800, 12.075, 12.180. The smallest is **12.075**, so **Cora** was fastest.'
    },
    {
      type: 'fill',
      skill: 'Compare and round decimals',
      stem: 'A digital scale shows that a package weighs 3.4572 pounds. Round the weight to the nearest hundredth of a pound.',
      suffix: 'pounds',
      answer: [3.46],
      hint: 'Find the hundredths digit, then look only at the digit just to its right.',
      explain: 'The hundredths digit is 5 (3.4**5**72). The next digit is 7, which is 5 or more, so round the 5 up to 6: **3.46 pounds**.'
    },
    {
      type: 'dropdown',
      skill: 'Compare and round decimals',
      stem: 'A machine part is acceptable if its length is from 4.95 cm to 5.05 cm. A part measuring 5.009 cm is [[0]] the acceptable range. A part measuring 4.9 cm is [[1]] the acceptable range.',
      blanks: [
        { options: ['inside', 'below', 'above'], answer: 0 },
        { options: ['inside', 'below', 'above'], answer: 1 }
      ],
      hint: 'Give every length three decimal places before comparing.',
      explain: 'Write the limits as 4.950 and 5.050. **5.009** is more than 4.950 and less than 5.050, so it is **inside** the range. **4.9 = 4.900**, which is less than 4.950, so it is **below** the range.'
    },
    {
      type: 'mc',
      skill: 'Add and subtract decimals',
      stem: 'A checking account has a balance of $1,204.50. The owner writes a check for $389.75 and then deposits $142.30. What is the new balance?',
      choices: ['$672.45', '$957.05', '$1,736.55', '$1,057.05'],
      answer: 1,
      hint: 'A check takes money out. A deposit puts money in.',
      why: [
        'This subtracts the deposit too. A deposit adds money to the account.',
        'Correct: $1,204.50 − $389.75 + $142.30 = $957.05.',
        'This adds the check. Writing a check removes money from the account.',
        'Check the subtraction: $1,204.50 − $389.75 is $814.75, not $914.75.'
      ],
      explain: 'Subtract the check: $1,204.50 − $389.75 = $814.75. Add the deposit: $814.75 + $142.30 = **$957.05**.'
    },
    {
      type: 'fill',
      skill: 'Add and subtract decimals',
      stem: 'A carpenter has a board 2.4 meters long. She cuts off one piece 0.65 meter long and another piece 1.075 meters long. How long is the leftover piece? (Ignore the width of the saw cuts.)',
      suffix: 'meters',
      answer: [0.675],
      hint: 'Write 2.4 as 2.400 so every number has three decimal places.',
      explain: 'The pieces total 0.650 + 1.075 = 1.725 m. Then 2.400 − 1.725 = **0.675 meter**.'
    },
    {
      type: 'mc',
      skill: 'Multiply and divide decimals',
      stem: 'A medicine dose is 0.25 milligram for each kilogram of body weight. A patient weighs 68.4 kilograms. What is the correct dose?',
      choices: ['273.6 mg', '1.71 mg', '171 mg', '17.1 mg'],
      answer: 3,
      hint: 'The same amount for each kilogram means multiply. Then count decimal places.',
      why: [
        'This divides 68.4 by 0.25. Each kilogram adds 0.25 mg, so multiply.',
        'The decimal point is one place too far left. The answer needs 3 decimal places in all: 17.100.',
        'The decimal point is one place too far right. A quarter of 68 is about 17.',
        'Correct: 68.4 × 0.25 = 17.1 mg.'
      ],
      explain: '684 × 25 = 17,100. The factors have 1 + 2 = 3 decimal places, so 68.4 × 0.25 = 17.100 = **17.1 mg**. Check: 0.25 is one quarter, and one quarter of about 68 is about 17.'
    },
    {
      type: 'fill',
      skill: 'Multiply and divide decimals',
      stem: 'A car travels 287.5 miles on 11.5 gallons of gas. How many miles does it travel per gallon?',
      suffix: 'miles per gallon',
      answer: [25],
      hint: 'Miles per gallon means miles ÷ gallons. Move both decimal points the same number of places.',
      explain: 'Move both decimal points one place right: 287.5 ÷ 11.5 = 2875 ÷ 115 = **25 miles per gallon**.'
    },
    {
      type: 'mc',
      skill: 'Multiply and divide decimals',
      stem: 'Electricity costs $0.135 per kilowatt-hour (kWh). A household uses 820 kWh in one month. What is the cost of the electricity?',
      choices: ['$110.70', '$11.07', '$1,107.00', '$6,074.07'],
      answer: 0,
      hint: 'Estimate first: $0.135 is a little more than 1/8 of a dollar.',
      why: [
        'Correct: 820 × 0.135 = 110.7, or $110.70.',
        'The decimal point is one place too far left. About 1/8 of 820 is about 100.',
        'The decimal point is one place too far right. Each kWh costs less than a dollar.',
        'This divides 820 by 0.135. A price per unit times the number of units gives the cost.'
      ],
      explain: '820 × 135 = 110,700. The factors have 0 + 3 = 3 decimal places, so the cost is 110.700 = **$110.70**.'
    }
  ]);

  P('m-fractions-basics', [
    {
      type: 'mc',
      skill: 'Read what a fraction means',
      stem: 'A softball team played 15 games this season and lost 6 of them. There were no ties. What fraction of its games did the team **win**?',
      choices: ['\\frac{6}{15}', '\\frac{9}{6}', '\\frac{2}{5}', '\\frac{3}{5}'],
      answer: 3,
      hint: 'First find how many games the team won. What does the denominator count?',
      why: [
        'This is the fraction of games lost.',
        'This compares wins with losses. The denominator should be all 15 games.',
        'This is the lost fraction in simplest form.',
        'Correct: 15 − 6 = 9 wins, and 9/15 simplifies to 3/5.'
      ],
      explain: 'The team won 15 − 6 = 9 games out of 15. \\frac{9}{15} = **\\frac{3}{5}** after dividing the top and bottom by 3.'
    },
    {
      type: 'fill',
      skill: 'Read what a fraction means',
      stem: 'A carton holds 18 eggs. A cook uses 7 eggs for breakfast and 5 for baking. What fraction of the carton’s eggs is left? Type a fraction like 1/2.',
      answer: ['1/3', '6/18'],
      exact: true,
      hint: 'Find how many eggs remain. The whole carton goes in the denominator.',
      explain: 'The cook uses 7 + 5 = 12 eggs, so 18 − 12 = 6 remain. That is \\frac{6}{18}, which simplifies to **\\frac{1}{3}**.'
    },
    {
      type: 'multi',
      skill: 'Simplify and find equivalent fractions',
      stem: 'Which fractions are equivalent to \\frac{6}{15}? Select all that apply.',
      choices: ['\\frac{2}{5}', '\\frac{8}{17}', '\\frac{12}{30}', '\\frac{3}{5}', '\\frac{18}{45}'],
      answer: [0, 2, 4],
      hint: 'Simplify \\frac{6}{15} first. Then simplify each choice.',
      why: [
        'Correct: divide 6 and 15 by 3.',
        'Adding 2 to the top and bottom does not keep the value the same.',
        'Correct: multiply 6 and 15 by 2.',
        'This keeps the denominator but changes the numerator. \\frac{6}{15} simplifies to \\frac{2}{5}.',
        'Correct: multiply 6 and 15 by 3.'
      ],
      explain: '\\frac{6}{15} = \\frac{2}{5}. Equivalent fractions multiply or divide the top and bottom by the same number: \\frac{12}{30} (× 2) and \\frac{18}{45} (× 3). \\frac{8}{17} adds instead, and \\frac{3}{5} is a different value.'
    },
    {
      type: 'fill',
      skill: 'Simplify and find equivalent fractions',
      stem: 'A survey asked 84 workers which shift they prefer. 36 chose the morning shift. What fraction of the workers chose the morning shift, in simplest form? Type a fraction like 1/2.',
      answer: ['3/7'],
      exact: true,
      hint: 'Write the fraction 36/84, then divide by the greatest common factor.',
      explain: 'The GCF of 36 and 84 is 12. \\frac{36 ÷ 12}{84 ÷ 12} = **\\frac{3}{7}**.'
    },
    {
      type: 'mc',
      skill: 'Convert mixed numbers and improper fractions',
      stem: 'A worker’s timesheet shows \\frac{19}{4} hours for one shift. What is that as a mixed number?',
      choices: ['4\\frac{1}{4} hours', '4\\frac{3}{4} hours', '3\\frac{7}{4} hours', '5\\frac{3}{4} hours'],
      answer: 1,
      hint: 'How many whole groups of 4 fit in 19? How many fourths are left?',
      why: [
        'Four groups of 4 make 16, so 19 − 16 = 3 fourths remain, not 1.',
        'Correct: 19 ÷ 4 = 4 remainder 3.',
        'This has the same value, but 7/4 is more than 1. Pull another whole out of it.',
        'Five groups of 4 make 20, which is more than 19.'
      ],
      explain: '19 ÷ 4 = 4 remainder 3. Four whole hours use 16 fourths, and 3 fourths remain: **4\\frac{3}{4} hours**.'
    },
    {
      type: 'fill',
      skill: 'Convert mixed numbers and improper fractions',
      stem: 'A soup recipe uses 2\\frac{5}{6} cups of broth. Write this amount as an improper fraction. Type a fraction like 7/2.',
      answer: ['17/6'],
      exact: true,
      hint: 'How many sixths are in 2 whole cups? Add the extra 5 sixths.',
      explain: 'Two whole cups hold 2 × 6 = 12 sixths. Add 5 more sixths: 12 + 5 = 17, so 2\\frac{5}{6} = **\\frac{17}{6}**.'
    },
    {
      type: 'drag',
      skill: 'Compare fractions',
      stem: 'Put the fractions in order from **least** to **greatest**.',
      items: ['\\frac{5}{9}', '\\frac{1}{2}', '\\frac{4}{7}', '\\frac{7}{15}'],
      targets: [{ label: 'Least', answer: [3] }, { label: '2nd', answer: [1] }, { label: '3rd', answer: [0] }, { label: 'Greatest', answer: [2] }],
      layout: 'row',
      hint: 'These are all close to one half. Divide each numerator by its denominator.',
      explain: 'As decimals: \\frac{7}{15} ≈ 0.467, \\frac{1}{2} = 0.5, \\frac{5}{9} ≈ 0.556, \\frac{4}{7} ≈ 0.571. Order: **\\frac{7}{15}, \\frac{1}{2}, \\frac{5}{9}, \\frac{4}{7}**.'
    },
    {
      type: 'mc',
      skill: 'Compare fractions',
      stem: 'Which comparison is **true**?',
      choices: ['\\frac{5}{12} > \\frac{3}{8}', '\\frac{4}{9} > \\frac{1}{2}', '\\frac{7}{10} < \\frac{2}{3}', '\\frac{3}{7} = \\frac{4}{8}'],
      answer: 0,
      hint: 'Use a common denominator or change each fraction to a decimal.',
      why: [
        'Correct: in 24ths, 5/12 = 10/24 and 3/8 = 9/24.',
        'Half of 9 is 4.5, so 4/9 is a little less than 1/2.',
        'In 30ths, 7/10 = 21/30 and 2/3 = 20/30, so 7/10 is greater.',
        'Adding 1 to the top and bottom changes the value: 3/7 ≈ 0.43, but 4/8 = 0.5.'
      ],
      explain: 'Rewrite with a common denominator of 24: \\frac{5}{12} = \\frac{10}{24} and \\frac{3}{8} = \\frac{9}{24}. Since 10 > 9, **\\frac{5}{12} > \\frac{3}{8}** is true. Each of the other statements is false.'
    }
  ]);

  P('m-fractions-ops', [
    {
      type: 'mc',
      skill: 'Add and subtract fractions',
      stem: 'A board is 5\\frac{1}{4} feet long. A carpenter cuts off 2\\frac{2}{3} feet. How long is the remaining piece?',
      choices: ['3\\frac{5}{12} feet', '2\\frac{7}{12} feet', '7\\frac{11}{12} feet', '2\\frac{5}{12} feet'],
      answer: 1,
      hint: 'Rewrite the fractions in twelfths. Is there enough in \\frac{1}{4} to take away \\frac{2}{3}?',
      why: [
        'This subtracts 1/4 from 2/3 because 2/3 is bigger. You need to borrow a whole from the 5 instead.',
        'Correct: 63/12 − 32/12 = 31/12 = 2 7/12.',
        'This adds the lengths. Cutting a piece off means subtract.',
        'Check the fraction part after borrowing: 15/12 − 8/12 = 7/12.'
      ],
      explain: 'In twelfths: 5\\frac{3}{12} − 2\\frac{8}{12}. You cannot take 8 twelfths from 3 twelfths, so borrow 1 whole: 5\\frac{3}{12} = 4\\frac{15}{12}. Then 4\\frac{15}{12} − 2\\frac{8}{12} = **2\\frac{7}{12} feet**.'
    },
    {
      type: 'fill',
      skill: 'Add and subtract fractions',
      stem: 'A painter uses \\frac{3}{8} gallon of paint in the morning and \\frac{5}{6} gallon in the afternoon. How many gallons does she use in all? (Type a fraction like 7/4 or a mixed number like 1 3/4.)',
      answer: ['29/24', '1 5/24'],
      suffix: 'gallons',
      hint: 'The smallest number that both 8 and 6 divide into is 24.',
      explain: '\\frac{3}{8} = \\frac{9}{24} and \\frac{5}{6} = \\frac{20}{24}. The sum is \\frac{29}{24} = **1\\frac{5}{24} gallons**.'
    },
    {
      type: 'mc',
      skill: 'Multiply fractions',
      stem: 'A company has 240 employees. \\frac{5}{8} of them work full-time. Of the full-time employees, \\frac{1}{3} work the night shift. How many full-time employees work the night shift?',
      choices: ['80', '150', '100', '50'],
      answer: 3,
      hint: 'Find the number of full-time employees first. Then take a third of that group.',
      why: [
        'This is 1/3 of all 240 employees. The night shift is a third of the full-time group only.',
        'This is the number of full-time employees. The question asks about part of that group.',
        'This is the full-time employees who do **not** work nights (2/3 of 150).',
        'Correct: 5/8 of 240 is 150, and 1/3 of 150 is 50.'
      ],
      explain: '\\frac{5}{8} × 240 = 150 full-time employees. \\frac{1}{3} × 150 = **50**. In one step: \\frac{1}{3} × \\frac{5}{8} × 240 = \\frac{5}{24} × 240 = 50.'
    },
    {
      type: 'fill',
      skill: 'Multiply fractions',
      stem: 'A garden path is 2\\frac{2}{3} yards long. Each yard of path needs 1\\frac{1}{8} bags of gravel. How many bags of gravel does the whole path need?',
      answer: [3],
      suffix: 'bags',
      hint: 'Change both mixed numbers to improper fractions before you multiply.',
      explain: '2\\frac{2}{3} = \\frac{8}{3} and 1\\frac{1}{8} = \\frac{9}{8}. \\frac{8}{3} × \\frac{9}{8} = \\frac{72}{24} = **3 bags**. (Cross-canceling the 8s and dividing 9 and 3 by 3 gives \\frac{1}{1} × \\frac{3}{1} = 3.)'
    },
    {
      type: 'mc',
      skill: 'Multiply fractions',
      stem: 'A rug is 3\\frac{1}{2} feet wide and 2\\frac{1}{2} feet long. Ty finds its area by multiplying 3 × 2 and \\frac{1}{2} × \\frac{1}{2} to get 6\\frac{1}{4} square feet. What is the correct area?',
      choices: ['6\\frac{1}{4} square feet', '1\\frac{2}{5} square feet', '8\\frac{3}{4} square feet', '17\\frac{1}{2} square feet'],
      answer: 2,
      hint: 'Write each mixed number as an improper fraction, then multiply.',
      why: [
        'This is Ty’s answer. Multiplying the parts separately skips 3 × 1/2 and 1/2 × 2.',
        'This divides 3 1/2 by 2 1/2. Area uses multiplication.',
        'Correct: 7/2 × 5/2 = 35/4 = 8 3/4.',
        'This multiplies the numerators but divides by only one of the 2s: 35/2 instead of 35/4.'
      ],
      explain: '3\\frac{1}{2} = \\frac{7}{2} and 2\\frac{1}{2} = \\frac{5}{2}. \\frac{7}{2} × \\frac{5}{2} = \\frac{35}{4} = **8\\frac{3}{4} square feet**. Check: 3\\frac{1}{2} × 2\\frac{1}{2} must be more than 3 × 2 = 6 and less than 4 × 3 = 12.'
    },
    {
      type: 'mc',
      skill: 'Divide fractions',
      stem: 'A 15-pound bag of potting soil is used to fill flowerpots. Each pot takes 1\\frac{1}{4} pounds of soil. How many pots can be filled?',
      choices: ['12', '18\\frac{3}{4}', '60', '13\\frac{3}{4}'],
      answer: 0,
      hint: 'How many groups of 1\\frac{1}{4} fit in 15? Write 1\\frac{1}{4} as an improper fraction.',
      why: [
        'Correct: 15 ÷ 5/4 = 15 × 4/5 = 12.',
        'This multiplies 15 by 1 1/4. Each pot uses more than a pound, so there are fewer than 15 pots.',
        'This divides by 1/4 and ignores the whole pound in each pot.',
        'This subtracts one pot’s worth of soil from the bag instead of dividing.'
      ],
      explain: '1\\frac{1}{4} = \\frac{5}{4}. 15 ÷ \\frac{5}{4} = 15 × \\frac{4}{5} = \\frac{60}{5} = **12 pots**. Check: 12 × 1\\frac{1}{4} = 12 + 3 = 15.'
    },
    {
      type: 'fill',
      skill: 'Divide fractions',
      stem: 'A crew repairs a \\frac{4}{5}-mile stretch of road at a steady pace over 2\\frac{2}{3} days. How many miles of road does the crew repair per day? (Type a fraction like 1/2 or a decimal.)',
      answer: ['3/10', 0.3],
      suffix: 'mile per day',
      hint: 'Miles per day means miles ÷ days. Change 2\\frac{2}{3} to an improper fraction first.',
      explain: '2\\frac{2}{3} = \\frac{8}{3}. \\frac{4}{5} ÷ \\frac{8}{3} = \\frac{4}{5} × \\frac{3}{8} = \\frac{12}{40} = **\\frac{3}{10} mile per day** (0.3 mile).'
    },
    {
      type: 'dropdown',
      skill: 'Divide fractions',
      stem: 'To find 7/8 ÷ 3/4, keep 7/8, change the ÷ to [[0]], and replace 3/4 with [[1]]. The quotient is [[2]].',
      blanks: [
        { options: ['+', '×', '−'], answer: 1 },
        { options: ['4/3', '3/4', '8/7'], answer: 0 },
        { options: ['21/32', '7/6', '6/7'], answer: 1 }
      ],
      hint: 'Dividing by a fraction is the same as multiplying by its reciprocal.',
      explain: 'Multiply by the reciprocal of the divisor: \\frac{7}{8} × \\frac{4}{3} = \\frac{28}{24} = **\\frac{7}{6}** (1\\frac{1}{6}). Only the second fraction flips. \\frac{21}{32} comes from multiplying without flipping, and \\frac{6}{7} is the reciprocal of the right answer.'
    }
  ]);

  P('m-fdp', [
    {
      type: 'fill',
      skill: 'Convert between fractions, decimals and percents',
      stem: 'A city’s sales tax rate is 8.25%. Write the rate as a decimal so you can use it in a calculation.',
      answer: [0.0825],
      hint: 'Percent means per hundred. Move the decimal point two places left.',
      explain: '8.25% = 8.25 ÷ 100 = **0.0825**.'
    },
    {
      type: 'mc',
      skill: 'Convert between fractions, decimals and percents',
      stem: 'A phone battery is at 0.875 of its full charge. Which fraction in simplest form equals 0.875?',
      choices: ['\\frac{875}{100}', '\\frac{8}{7}', '\\frac{7}{8}', '\\frac{7}{80}'],
      answer: 2,
      hint: '0.875 has three decimal places, so start with a denominator of 1,000.',
      why: [
        'Three decimal places means thousandths. 875/100 = 8.75.',
        'This is the fraction flipped. It is greater than 1.',
        'Correct: 875/1000 simplifies to 7/8 when you divide by 125.',
        'This equals 0.0875, which is ten times too small.'
      ],
      explain: '0.875 = \\frac{875}{1000}. The GCF is 125, so \\frac{875 ÷ 125}{1000 ÷ 125} = **\\frac{7}{8}**.'
    },
    {
      type: 'fill',
      skill: 'Convert between fractions, decimals and percents',
      stem: 'A clinic saw 140 patients on Monday. 21 of them had the flu. What percent of the patients had the flu?',
      answer: ['15%', 15],
      suffix: '%',
      hint: 'Write the part over the whole, divide, then change the decimal to a percent.',
      explain: '\\frac{21}{140} = 21 ÷ 140 = 0.15 = **15%**.'
    },
    {
      type: 'mc',
      skill: 'Convert between fractions, decimals and percents',
      stem: 'A town’s population this year is 140% of its population ten years ago. Which value is equal to 140%?',
      choices: ['1.4', '0.14', '14', '\\frac{7}{50}'],
      answer: 0,
      hint: 'A percent over 100% is more than 1 whole.',
      why: [
        'Correct: 140 ÷ 100 = 1.4.',
        'This moves the decimal point three places. 0.14 = 14%.',
        'This moves the decimal point only one place. 14 = 1,400%.',
        '7/50 = 0.14 = 14%, not 140%.'
      ],
      explain: '140% = \\frac{140}{100} = **1.4**. Because the percent is more than 100%, the decimal is more than 1.'
    },
    {
      type: 'drag',
      skill: 'Compare values in different forms',
      stem: 'Put the values in order from **least** to **greatest**.',
      items: ['\\frac{3}{7}', '0.42', '41%', '\\frac{2}{5}'],
      targets: [{ label: 'Least', answer: [3] }, { label: '2nd', answer: [2] }, { label: '3rd', answer: [1] }, { label: 'Greatest', answer: [0] }],
      layout: 'row',
      hint: 'Change every value to a decimal with at least three places.',
      explain: 'As decimals: \\frac{2}{5} = 0.400, 41% = 0.410, 0.42 = 0.420 and \\frac{3}{7} ≈ 0.429. Order: **\\frac{2}{5}, 41%, 0.42, \\frac{3}{7}**.'
    },
    {
      type: 'mc',
      skill: 'Compare values in different forms',
      stem: 'Four students took the same test. Their results are given in different forms. Who had the **highest** score?',
      choices: ['Tomas, 0.82 of the questions correct', 'Nia, 84%', 'Wes, \\frac{5}{6} of the questions correct', 'Priya, \\frac{17}{20} of the questions correct'],
      answer: 3,
      hint: 'Write each result as a decimal or a percent.',
      why: [
        '0.82 = 82%, which is the lowest of the four.',
        '84% is less than 85%.',
        '5/6 ≈ 0.833, or about 83.3%.',
        'Correct: 17/20 = 0.85 = 85%, the highest score.'
      ],
      explain: 'As percents: Tomas 82%, Nia 84%, Wes \\frac{5}{6} ≈ 83.3%, Priya \\frac{17}{20} = 85%. **Priya** scored highest.'
    },
    {
      type: 'multi',
      skill: 'Compare values in different forms',
      stem: 'Which values are **greater than** \\frac{3}{5}? Select all that apply.',
      choices: ['0.65', '58%', '\\frac{5}{8}', '0.6', '\\frac{7}{11}'],
      answer: [0, 2, 4],
      hint: 'Write \\frac{3}{5} as a decimal first. Watch for a value that is equal, not greater.',
      why: [
        'Correct: 0.65 > 0.60.',
        '58% = 0.58, which is less than 0.60.',
        'Correct: 5/8 = 0.625, which is greater than 0.60.',
        '0.6 is equal to 3/5, not greater than it.',
        'Correct: 7/11 ≈ 0.636, which is greater than 0.60.'
      ],
      explain: '\\frac{3}{5} = 0.60. Compare: 0.65 (greater), 58% = 0.58 (less), \\frac{5}{8} = 0.625 (greater), 0.6 (equal) and \\frac{7}{11} ≈ 0.636 (greater).'
    },
    {
      type: 'mc',
      skill: 'Compare values in different forms',
      stem: 'Three schools reported the share of their students who walk to school. School A: 0.35 of students. School B: \\frac{7}{25} of students. School C: 33% of students. Which list orders the schools from **greatest** share to **least**?',
      choices: ['A, B, C', 'A, C, B', 'C, A, B', 'B, C, A'],
      answer: 1,
      hint: 'Change all three shares to percents.',
      why: [
        'School B’s share is 7/25 = 28%, which is less than School C’s 33%.',
        'Correct: 35% > 33% > 28%.',
        '33% is less than 0.35 = 35%.',
        'This orders the schools from least to greatest, the reverse of what is asked.'
      ],
      explain: 'School A: 0.35 = 35%. School B: \\frac{7}{25} = \\frac{28}{100} = 28%. School C: 33%. From greatest to least: **A, C, B**.'
    }
  ]);
})();
