/* Math Unit 3: Ratios, Proportions, and Percents */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  const catsDogs = F.fig(F.tape({ label: 'Tape diagram: 2 parts cats and 3 parts dogs, each part 8 animals', total: '40 animals = 5 equal parts',
    groups: [{ n: 2, label: 'Cats', color: '#2563eb', each: 8 }, { n: 3, label: 'Dogs', color: '#ea580c', each: 8 }] }),
    '2:3 means 5 equal parts. 40 ÷ 5 = <strong>8</strong> in each part, so cats = 2 × 8 = 16.');

  const mapScale = (function () {
    const U = 70, x0 = 30;
    let s = '<rect width="330" height="150" rx="10" fill="#f0fdf4"/>';
    s += '<circle cx="' + x0 + '" cy="44" r="7" fill="#1e3a8a"/><circle cx="' + (x0 + 3.5 * U) + '" cy="44" r="7" fill="#1e3a8a"/>';
    s += F.text(x0, 28, 'Town A', { size: 12, anchor: 'middle', weight: 700 }) + F.text(x0 + 3.5 * U, 28, 'Town B', { size: 12, anchor: 'middle', weight: 700 });
    s += F.line(x0, 44, x0 + 3.5 * U, 44, '#b91c1c', 2.5, '7 5') + F.text(x0 + 1.75 * U, 62, '3.5 in on the map', { size: 12, anchor: 'middle', weight: 700, color: '#b91c1c' });
    for (let i = 0; i < 4; i++) s += '<rect x="' + (x0 + i * U) + '" y="100" width="' + U + '" height="10" fill="' + (i % 2 ? '#fff' : '#1b2533') + '" stroke="#1b2533"/>';
    for (let i = 0; i <= 4; i++) s += F.text(x0 + i * U, 126, (i * 25) + (i === 4 ? ' mi' : ''), { size: 11.5, anchor: 'middle' });
    s += F.text(x0, 92, 'Scale: 1 in = 25 mi', { size: 11.5, weight: 700, color: '#475569' });
    return F.fig(F.svg(330, 150, 'Map with two towns 3.5 inches apart and a scale bar of 1 inch = 25 miles', s), 'Each inch on the map stands for 25 miles: 3.5 × 25 = <strong>87.5 miles</strong>.');
  })();

  const percentBar = (function () {
    const x0 = 70, W = 330, p = 0.3;
    let s = '';
    s += '<rect x="' + x0 + '" y="20" width="' + W + '" height="34" fill="#fff" stroke="#1e3a8a" stroke-width="1.6"/><rect x="' + x0 + '" y="20" width="' + W * p + '" height="34" fill="#2563eb" fill-opacity=".75"/>';
    s += '<rect x="' + x0 + '" y="80" width="' + W + '" height="34" fill="#fff" stroke="#1e3a8a" stroke-width="1.6"/><rect x="' + x0 + '" y="80" width="' + W * p + '" height="34" fill="#ea580c" fill-opacity=".75"/>';
    s += F.text(x0 - 10, 42, 'Percent', { size: 12.5, anchor: 'end', weight: 700, color: '#2563eb' }) + F.text(x0 - 10, 102, 'Amount', { size: 12.5, anchor: 'end', weight: 700, color: '#ea580c' });
    s += F.text(x0 + W * p / 2, 42, '30%', { size: 13, anchor: 'middle', weight: 700, color: '#fff' }) + F.text(x0 + W - 8, 42, '100%', { size: 13, anchor: 'end', weight: 700 });
    s += F.text(x0 + W * p / 2, 102, 'part = 24', { size: 13, anchor: 'middle', weight: 700, color: '#fff' }) + F.text(x0 + W - 8, 102, 'whole = 80', { size: 13, anchor: 'end', weight: 700 });
    s += F.line(x0 + W * p, 14, x0 + W * p, 120, '#b91c1c', 1.6, '5 4');
    return F.fig(F.svg(410, 130, 'Percent bar: 30 percent of 80 is 24', s), 'The percent and the amount line up: 30% of the whole (80) is the part (24).');
  })();

  const rentBars = F.fig(F.compareBars({ max: 1000, label: 'Rent went from 800 dollars to 920 dollars, an increase of 120',
    rows: [{ label: 'Before', value: 800, text: '$800', color: '#94a3b8' }, { label: 'After', value: 920, text: '$920', color: '#94a3b8', extra: { from: 800, to: 920, text: '+120', color: '#15803d' } }] }),
    'Compare the change ($120) with the <strong>original</strong> $800: 120 ÷ 800 = 15%.');

  const twoDiscounts = F.fig(F.compareBars({ max: 110, label: 'A 100 dollar price after 20 percent off is 80, then after 10 percent off is 72',
    rows: [{ label: 'Start', value: 100, text: '$100', color: '#94a3b8' }, { label: '20% off', value: 80, text: '$80  (−$20)', color: '#2563eb' }, { label: '10% off', value: 72, text: '$72  (−$8)', color: '#ea580c' }] }),
    'The second 10% comes off $80, not $100, so it only saves $8. Total: $28 off, which is 28%.');

  const raRatio = 'Write and use ratios';
  const raRate = 'Find a unit rate';
  const raBuy = 'Compare unit prices';

  L({
    id: 'm-ratios',
    guided: true,
    objectives: ['Write and simplify ratios', 'Find unit rates', 'Use unit prices to find the better buy'],
    examples: {
      [raRatio]: 'Part-to-part and part-to-whole',
      [raRate]: 'Rates and unit rates',
      [raBuy]: 'The better buy'
    },
    body: `
      **Quick check** · Simplify \\frac{12}{8}.

      :::solution Check your fraction
      The GCF of 12 and 8 is 4. 12 ÷ 4 = 3 and 8 ÷ 4 = 2, so \\frac{12}{8} = **\\frac{3}{2}**.
      :::

      A store sells cereal two ways: **18 oz for $3.96** or **24 oz for $4.80**. The bigger box costs more at the register. Is it the better deal? What would you need to know to decide?

      A **ratio** compares two amounts by showing how much of one there is for each amount of the other. If a class has 12 women and 8 men, the ratio of women to men is **12 to 8**, written 12:8 or \\frac{12}{8}. It simplifies the same way the warm-up fraction did: divide both numbers by 4 to get **3:2**. The class hasn’t changed. Three women for every two men, repeated four times, is still 12 women and 8 men.

      > [!warn] Order matters
      > “Women to men” is 12:8. “Men to women” is 8:12. Always write the amounts in the order the question uses.

      ## Part-to-part and part-to-whole

      A **part** is one group inside a total, and the **whole** is everyone together. A **part-to-part** ratio compares two groups with each other. A **part-to-whole** ratio compares one group with the total, which is what you need to find a share or to split a total. With 12 women and 8 men (20 people in total):
      - Part to part: women to men = 12:8 = **3:2**
      - Part to whole: women to all students = 12:20 = **3:5**

      {{check:2}}

      Part-to-whole thinking also lets you split a total. When you know the ratio and the total, count the parts first.

      :::example The ratio of cats to dogs at a shelter is 2:3. There are 40 animals (only cats and dogs). How many are cats?
      A 2:3 ratio means every group of 5 animals has 2 cats and 3 dogs. So the ratio has 2 + 3 = **5 parts**. Each part is 40 ÷ 5 = 8 animals. Cats = 2 parts × 8 = **16 cats**. I check: dogs = 3 × 8 = 24, and 16 + 24 = 40.
      :::

      ${catsDogs}

      {{check:0}}

      {{check:3}}

      ### Where did this go off track?

      {{check:4}}

      ## Rates and unit rates

      A **rate** is a ratio that compares two different kinds of units, like miles and hours or dollars and pounds. A **unit rate** tells how much for **one** unit. Unit rates let you compare things of different sizes, which is how you’ll settle the cereal question.

      Why divide? Driving 300 miles in 5 hours means the miles are spread over 5 hours. Sharing 300 equally among 5 hours gives the miles for one hour.

      - 300 miles in 5 hours → 300 ÷ 5 = **60 miles per hour**
      - $4.50 for 3 pounds → 4.50 ÷ 3 = **$1.50 per pound**

      The unit after the word “per” is the one you share among, so it goes on the bottom of the division.

      {{check:6}}

      If you watch the video, listen for how the speaker decides which number to divide by.

      {{video}}

      {{check:1}}

      Dividing in the wrong order is the most common slip. Can you spot it here?

      {{check:7}}

      ## The better buy

      The **better buy** is the choice that costs less for the same amount of product. When the sizes differ, the total at the register can mislead you, so compare **unit prices**: the price of one ounce, pound or roll.

      :::example Olive oil comes in 20 oz for $3.00 or 50 oz for $7.00. Which is the better buy?
      - 3.00 ÷ 20 = **$0.15 per ounce**
      - 7.00 ÷ 50 = **$0.14 per ounce** ← cheaper per ounce, so the bigger bottle is the better buy.

      I check: 50 ounces at $0.14 is $7.00.
      :::

      {{check:9}}

      {{check:5}}

      ### Back to the cereal

      {{check:8}}

      :::solution Decide on the cereal
      The 18 oz box costs $0.22 per ounce and the 24 oz box costs **$0.20 per ounce**. The bigger box costs more today but saves 2 cents on every ounce, so it is the better buy, as long as you’ll use it all.
      :::
    `,
    checks: [
      { type: 'mc', skill: raRatio, stem: 'A recipe uses 4 cups of flour and 6 cups of milk. What is the ratio of flour to milk in simplest form?', choices: ['3:2', '2:3', '4:10', '2:5'], answer: 1,
        hint: 'Write flour first, then divide both numbers by their GCF.',
        coach: ['That is milk to flour. Which ingredient does the question name first?', null, 'That compares flour to all the ingredients. Does the question ask for the total?', 'That is flour to total, simplified. Which two amounts are being compared?'],
        explain: '4:6 simplifies (divide by 2) to **2:3**.' },
      { type: 'fill', skill: raRate, stem: 'A printer prints 210 pages in 6 minutes. What is its unit rate in pages per minute?', answer: [35], suffix: 'pages per minute',
        hint: 'Pages per minute: which number goes on the bottom?',
        explain: '210 ÷ 6 = **35 pages per minute**.' },
      { type: 'fill', skill: raRatio, stem: 'A clinic has 10 nurses and 4 doctors. Complete the ratio of doctors to **all staff**: 4 : [[0]]', answer: [14],
        hint: 'All staff means nurses and doctors together.',
        explain: '10 + 4 = **14** staff. The ratio 4:14 simplifies to 2:7.' },
      { type: 'fill', skill: raRatio, stem: 'Paint is mixed 1 part blue to 4 parts white. You need 15 liters in all. How many liters of blue paint do you need?', suffix: 'liters', answer: [3],
        hint: 'How many parts are in the whole mix? How many liters is one part?',
        explain: '1 + 4 = 5 parts. 15 ÷ 5 = 3 liters per part. Blue is 1 part: **3 liters**.' },
      { type: 'mc', skill: raRatio, stem: 'The ratio of red to blue marbles is 3:5. Kai says that means \\frac{3}{5} of the marbles are red. What went wrong?',
        choices: ['3:5 is part to part. Red is 3 of 8 parts, so \\frac{3}{8} are red.', 'Nothing. \\frac{3}{5} of the marbles are red.', 'Red should be \\frac{5}{3} of the marbles.'], answer: 0,
        hint: 'How many parts are there in total?',
        coach: [null, 'Out of every 8 marbles, how many are red?', 'A fraction of the whole can’t be more than 1. How many parts make the whole?'],
        explain: 'Each group of 8 marbles has 3 red and 5 blue. The red share is **\\frac{3}{8}**, not \\frac{3}{5}.' },
      { type: 'mc', skill: raBuy, stem: 'Detergent comes in 64 oz for $9.60 or 100 oz for $14.00. Which is the better buy?',
        choices: ['64 oz, because it costs less', '100 oz, at $0.14 per ounce', '64 oz, at $0.14 per ounce', 'They cost the same per ounce.'], answer: 1, reflect: 'When might the smaller bottle still be the better choice for you?',
        hint: 'Find the price of one ounce in each bottle.',
        coach: ['It costs less in total, but you get less. What does one ounce cost?', null, 'Recheck 9.60 ÷ 64.', 'Divide each price by its ounces. Do the results match?'],
        explain: '9.60 ÷ 64 = $0.15 per ounce. 14.00 ÷ 100 = **$0.14 per ounce**. The 100 oz bottle is the better buy.' },
      { type: 'fill', skill: raRate, stem: 'Grapes cost $7.20 for 4 pounds. To find dollars per pound, complete the division: 7.20 ÷ [[0]]', answer: [4],
        hint: 'Which unit comes after the word “per”?',
        explain: 'Pounds come after “per,” so divide by **4** pounds. 7.20 ÷ 4 = $1.80 per pound.' },
      { type: 'mc', skill: raRate, stem: 'A cyclist rides 45 miles in 3 hours. Jo divides 3 ÷ 45 and says the cyclist rides about 0.07 miles per hour. What went wrong?',
        choices: ['She found hours per mile. Miles per hour is 45 ÷ 3 = 15.', 'Nothing. The cyclist rides about 0.07 miles per hour.', 'She should multiply: 45 × 3 = 135 miles per hour.'], answer: 0,
        hint: 'Which unit did Jo put on top? Which unit comes after “per”?',
        coach: [null, 'Could someone who covers 45 miles in 3 hours go less than a tenth of a mile in one hour?', 'That is more than the whole trip. How far does the cyclist go in just one hour?'],
        explain: '3 ÷ 45 puts hours on top, so it measures hours per mile. Miles per hour divides miles by hours: 45 ÷ 3 = **15 miles per hour**.' },
      { type: 'fill', skill: raBuy, stem: 'Cereal comes in 18 oz for $3.96 or 24 oz for $4.80. The 18 oz box costs 3.96 ÷ 18 = $0.22 per ounce. What does one ounce of the 24 oz box cost?', prefix: '$', answer: [0.2],
        hint: 'Divide the price of the 24 oz box by its ounces.',
        explain: '4.80 ÷ 24 = **$0.20 per ounce**. That is 2 cents less per ounce, so the bigger box is the better buy.' },
      { type: 'mc', skill: raBuy, stem: 'Dog food comes in 10 lb for $12 or 25 lb for $27. Rosa divides 10 ÷ 12 ≈ 0.83 and 25 ÷ 27 ≈ 0.93. She picks the 10 lb bag because 0.83 is smaller. What went wrong?',
        choices: ['Nothing. The 10 lb bag is the better buy.', 'She found pounds per dollar, where more is better. Per pound, the bags cost $1.20 and $1.08, so the 25 lb bag wins.', 'She should compare the totals. $12 is less than $27.'], answer: 1,
        hint: 'What does 10 ÷ 12 measure: dollars per pound or pounds per dollar?',
        coach: ['Her numbers measure pounds per dollar. Do you want more pounds for each dollar or fewer?', null, 'The bags hold different amounts. What does one pound cost in each?'],
        explain: '10 ÷ 12 puts pounds on top, so it measures pounds per dollar, and more pounds per dollar is better. In dollars per pound: 12 ÷ 10 = $1.20 and 27 ÷ 25 = **$1.08**. The 25 lb bag is the better buy.' }
    ],
    keyPoints: ['Write ratios in the same order as the words.', 'Add the ratio parts to find the total number of parts.', 'Unit rate: divide to get the amount for 1 unit.', 'Lowest unit price = better buy.'],
    quiz: [
      { type: 'mc', skill: raRatio, followUp: true, stem: 'A company has 45 full-time and 30 part-time workers. What is the ratio of part-time workers to **all** workers?', choices: ['2:3', '3:2', '2:5', '3:5'], answer: 2,
        hint: 'Find the total number of workers first.',
        coach: ['That compares part-time with full-time. Does the question ask about all workers?', 'That compares full-time with part-time. Which group comes first, and what is it compared with?', null, 'That is full-time workers to all workers. Which group does the question name first?'],
        explain: 'Total = 75. Part-time to all = 30:75 = **2:5**.' },
      { type: 'fill', skill: raRatio, stem: 'The ratio of red marbles to blue marbles in a bag is 3:5. There are 64 marbles. How many are blue?', answer: [40],
        hint: 'How many parts are there? How many marbles are in one part?',
        explain: '3 + 5 = 8 parts. 64 ÷ 8 = 8 per part. Blue = 5 × 8 = **40**.' },
      { type: 'mc', skill: raBuy, followUp: true, stem: 'Which is the best buy?', choices: ['5 lb for $6.25', '3 lb for $3.60', '8 lb for $10.40', '2 lb for $2.70'], answer: 1,
        hint: 'Find the price per pound for each choice.',
        coach: ['That bag costs $1.25 a pound. Is any bag cheaper per pound?', null, 'A bigger bag isn’t always cheaper per pound. What is 10.40 ÷ 8?', 'That bag costs least at the register. What does one pound cost?'],
        explain: 'Per pound: $1.25, **$1.20**, $1.30, $1.35. The 3 lb bag is cheapest per pound.' },
      { type: 'fill', skill: raRate, followUp: true, stem: 'A car uses 12 gallons of gas to drive 378 miles. How many miles per gallon does it get?', answer: [31.5], suffix: 'miles per gallon',
        hint: 'Miles per gallon: divide miles by gallons.',
        explain: '378 ÷ 12 = **31.5 mpg**.' },
      { type: 'mc', skill: raRate, stem: 'A nurse earns $672 for a 16-hour weekend shift. At this rate, how much does she earn for a 10-hour shift?', choices: ['$420', '$42', '$462', '$1,075'], answer: 0,
        hint: 'Find her pay for one hour first.',
        coach: [null, 'That is her pay for one hour. How many hours is the shorter shift?', 'Recheck 42 × 10.', 'Should a 10-hour shift pay more than the 16-hour one?'],
        explain: 'Unit rate: 672 ÷ 16 = $42 per hour. 10 hours: **$420**.' },
      { type: 'mc', skill: raRatio, stem: 'In a parking lot, the ratio of cars to trucks is 7:2. If there are 18 trucks, how many cars are there?', choices: ['63', '36', '81', '14'], answer: 0,
        hint: 'The 18 trucks make 2 parts. How big is one part?',
        coach: [null, 'That is 2 × 18. Do the 18 trucks make one part or two?', 'That counts all 9 parts, cars and trucks together. Which group does the question ask about?', 'That uses 2 as the size of a part. How many trucks are in one part?'],
        explain: '2 parts = 18, so 1 part = 9. Cars = 7 × 9 = **63**.' }
    ],
    recall: [
      { type: 'fill', skill: raRatio, stem: 'A team won 12 games and lost 8. What is the ratio of wins to games played? Type it like 2:3.', answer: ['3:5'], exact: true,
        hint: 'Games played = wins + losses. Then simplify.',
        explain: '12:20 simplifies to **3:5**.' },
      { type: 'fill', skill: raRatio, stem: 'Concrete is mixed 1 part cement to 5 parts sand and gravel. How many bags of cement go into a 36-bag batch?', suffix: 'bags', answer: [6],
        hint: 'How many parts are in the whole batch?',
        explain: '1 + 5 = 6 parts. 36 ÷ 6 = **6 bags** of cement.' },
      { type: 'fill', skill: raRate, stem: 'A worker assembles 84 parts in 7 hours. How many parts per hour is that?', suffix: 'parts per hour', answer: [12],
        hint: 'Divide parts by hours.',
        explain: '84 ÷ 7 = **12 parts per hour**.' },
      { type: 'fill', skill: raRate, stem: 'Apples cost $5.85 for 4.5 pounds. What is the price per pound?', prefix: '$', answer: [1.3],
        hint: 'Divide the price by the pounds.',
        explain: '5.85 ÷ 4.5 = **$1.30 per pound**.' },
      { type: 'mc', skill: raBuy, stem: 'Which phone plan costs less per gigabyte?', choices: ['5 GB for $20', '12 GB for $42', '20 GB for $65', '8 GB for $30'], answer: 2,
        hint: 'Divide each price by its gigabytes.',
        coach: ['That plan costs least in total. What does one gigabyte cost?', 'That is $3.50 per GB. Is any plan cheaper per gigabyte?', null, 'Divide $30 by 8. Is that the lowest?'],
        explain: '$4.00, $3.50, **$3.25** and $3.75 per GB. The 20 GB plan costs least per gigabyte.' },
      { type: 'mc', skill: raBuy, stem: 'Juice costs $2.40 for 32 oz or $3.30 for 48 oz. Which statement is true?', choices: ['The 32 oz bottle costs less per ounce.', 'The 48 oz bottle costs less per ounce.', 'They cost the same per ounce.'], answer: 1,
        hint: 'Find cents per ounce for each.',
        coach: ['The smaller bottle costs less in total. What does one ounce cost?', null, 'Divide each price by its ounces. Do the results match?'],
        explain: '240 ÷ 32 = 7.5 cents. 330 ÷ 48 ≈ 6.9 cents. **The 48 oz bottle** costs less per ounce.' }
    ]
  });

  const prSolve = 'Solve a proportion';
  const prScale = 'Use a scale';
  const prUnits = 'Convert units with a proportion';

  L({
    id: 'm-proportions',
    guided: true,
    objectives: ['Set up and solve proportions', 'Use scale drawings and maps', 'Convert units with proportions'],
    examples: {
      [prSolve]: 'Solving with cross-multiplication',
      [prScale]: 'Scale drawings and maps',
      [prUnits]: 'Unit conversion'
    },
    body: `
      **Quick check** · Is \\frac{2}{3} equal to \\frac{8}{12}?

      :::solution Check the fractions
      Yes. Multiply the top and bottom of \\frac{2}{3} by 4 and you get \\frac{8}{12}. Both simplify to the same value.
      :::

      Your car went 150 miles on 6 gallons of gas. You have 10 gallons in the tank and a 240-mile trip ahead. Will you make it without stopping? Estimate before reading on.

      A **proportion** is a statement that two ratios are equal, such as \\frac{2}{3} = \\frac{8}{12}. It lets you scale a known rate up or down: if you know how far 6 gallons take you, a proportion tells you how far 10 gallons will.

      ## Solving with cross-multiplication

      To **solve** a proportion is to find the missing number that keeps the two ratios equal. **Cross-multiplying** is a quick way to do it. Why does it work? Two equal fractions stay equal when you multiply both sides by the same number. Multiply both sides of \\frac{150}{6} = \\frac{x}{10} by 6 and by 10, and the fractions clear: 150 × 10 = 6 × x. Each top number ends up multiplied by the bottom number on the other side, which is the diagonal pattern.

      :::steps
      1. Set up two ratios with the **same units in the same positions** (miles on top in both, gallons on bottom in both).
      2. **Cross-multiply**: multiply diagonally.
      3. Divide to find the unknown.
      :::

      :::example A car travels 150 miles on 6 gallons. How far can it travel on 10 gallons?
      I put miles on top and gallons on the bottom in both ratios:

      \\frac{150 \\text{ mi}}{6 \\text{ gal}} = \\frac{x \\text{ mi}}{10 \\text{ gal}}

      Cross-multiply: 6x = 150 × 10 = 1,500. Divide: x = 1,500 ÷ 6 = **250 miles**. I check: 150 ÷ 6 = 25 miles per gallon, and 25 × 10 = 250.
      :::

      > [!tip] Label your units
      > Writing the units next to each number keeps you from flipping one ratio by mistake.

      {{check:2}}

      {{check:0}}

      ### Setup-expression questions

      Some GED problems ask you to pick the **setup expression** instead of calculating the final number. After you write the proportion with matching units, cross-multiply and look at which number divides the other two: \\frac{a}{b} = \\frac{x}{c} gives x = **(a × c) ÷ b**.

      {{check:10}}

      ### Where did this go off track?

      {{check:3}}

      If you watch the video, listen for how the speaker lines up the units before cross-multiplying.

      {{video}}

      ## Scale drawings and maps

      A **scale** is a ratio that links a drawing to the real thing. On a map with the scale **1 inch = 25 miles**, every inch on paper stands for 25 real miles. It lets you measure a short distance on paper and find the real one. Write the scale as one ratio, put the map measurement in the matching position in the other, and solve.

      :::example Two towns are 3.5 inches apart on the map. How far apart are they really?
      \\frac{1 \\text{ in}}{25 \\text{ mi}} = \\frac{3.5 \\text{ in}}{x \\text{ mi}} → x = 3.5 × 25 = **87.5 miles**
      :::

      ${mapScale}

      {{check:1}}

      {{check:4}}

      {{check:11}}

      {{check:7}}

      ## Unit conversion

      To **convert** a measurement is to write the same amount in a different unit, such as inches as feet. Recipes, timesheets and building plans often mix units, and you need them to match before you compare. A known fact such as 1 foot = 12 inches is a ratio, so you can use it as one side of a proportion. Other useful facts: 1 hour = 60 minutes and 1 pound = 16 ounces.

      :::example How many feet are in 90 inches?
      \\frac{1 \\text{ ft}}{12 \\text{ in}} = \\frac{x \\text{ ft}}{90 \\text{ in}} → 12x = 90 → x = **7.5 feet**. Feet are bigger than inches, so I expect a smaller number.
      :::

      {{check:8}}

      {{check:5}}

      {{check:9}}

      ## Is there enough rice?

      This problem mixes the ideas. Decide which amounts belong in each ratio before you calculate.

      {{check:6}}

      ## Back to the road trip

      You started with a car that went 150 miles on 6 gallons, a 10-gallon tank and a 240-mile trip. Will you make it without stopping? Decide, then check.

      :::solution Check your decision
      **Yes, barely.** The car gets 150 ÷ 6 = 25 miles per gallon, so 10 gallons cover 25 × 10 = 250 miles. The proportion \\frac{150}{6} = \\frac{x}{10} gives the same 250. That leaves only 10 miles to spare, so a careful driver might still fill up.
      :::
    `,
    checks: [
      { type: 'fill', skill: prSolve, stem: 'Solve for x: \\frac{4}{7} = \\frac{x}{35}', answer: [20],
        hint: 'Cross-multiply: 7 times x equals 4 times 35.',
        explain: '7x = 4 × 35 = 140, so x = **20**.' },
      { type: 'mc', skill: prScale, stem: 'A blueprint uses the scale 1 cm = 2.5 m. A room is 6 cm long on the blueprint. How long is the real room?', choices: ['8.5 m', '15 m', '2.4 m', '12 m'], answer: 1,
        hint: 'Each centimeter stands for 2.5 meters. How many centimeters are there?',
        coach: ['That adds the numbers. Each cm stands for 2.5 m, so what operation fits?', null, 'That divides. Should a real room be smaller than 6 m if each cm is 2.5 m?', 'Recheck 6 × 2.5.'],
        explain: '6 × 2.5 = **15 m**.' },
      { type: 'mc', skill: prSolve, stem: 'Three pounds of apples cost $7.50. Which proportion finds the cost, x, of 5 pounds?',
        choices: ['\\frac{3}{7.50} = \\frac{5}{x}', '\\frac{3}{7.50} = \\frac{x}{5}', '\\frac{7.50}{3} = \\frac{5}{x}', '\\frac{3}{5} = \\frac{x}{7.50}'], answer: 0,
        hint: 'Put pounds on top in both ratios and dollars on the bottom.',
        coach: [null, 'In the second ratio, which number is pounds? Is it on top?', 'The first ratio is dollars over pounds. Is the second one dollars over pounds?', 'Does x belong with the pounds or with the dollars?'],
        explain: 'Pounds over dollars on both sides: **\\frac{3}{7.50} = \\frac{5}{x}**. Then 3x = 37.50 and x = $12.50.' },
      { type: 'mc', skill: prSolve, stem: 'For a car that goes 150 miles on 6 gallons, Sam writes \\frac{150}{6} = \\frac{10}{x} to find the miles on 10 gallons. He gets x = 0.4. What went wrong?',
        choices: ['He put 10 gallons on top, where the miles go. It should be \\frac{150}{6} = \\frac{x}{10}.', 'He should add 150 + 10.', 'Nothing. The car goes 0.4 miles.'], answer: 0,
        hint: 'Label each number with its unit. Do the units line up?',
        coach: [null, 'Adding miles and gallons doesn’t give miles. Which units go together?', 'Could a car go less than a mile on 10 gallons when it went 150 on 6?'],
        explain: 'The 10 is gallons, so it belongs on the bottom: \\frac{150 \\text{ mi}}{6 \\text{ gal}} = \\frac{x \\text{ mi}}{10 \\text{ gal}}. Then x = **250 miles**.' },
      { type: 'fill', skill: prScale, stem: 'A map scale is 1 inch = 40 miles. Two cities are 2.25 inches apart on the map. How far apart are they?', suffix: 'miles', answer: [90],
        hint: 'How many miles does each inch stand for?',
        explain: '2.25 × 40 = **90 miles**.' },
      { type: 'fill', skill: prUnits, stem: 'How many ounces are in 3.5 pounds? (1 pound = 16 ounces)', suffix: 'ounces', answer: [56],
        hint: 'Set up \\frac{1 lb}{16 oz} = \\frac{3.5 lb}{x oz}.',
        explain: 'x = 3.5 × 16 = **56 ounces**.' },
      { type: 'mc', skill: prSolve, stem: 'A recipe for 4 servings uses 1.5 cups of rice. You are cooking for 10 people and have 3 cups of rice. Is that enough?',
        choices: ['Yes. You need 3 cups.', 'No. You need 3.75 cups.', 'Yes. You need 2.5 cups.', 'No. You need 6 cups.'], answer: 1, reflect: 'How did you decide which numbers go in each ratio?',
        hint: 'Set up cups over servings in both ratios.',
        coach: ['Check by finding the rice for one serving. Times 10, is it 3 cups?', null, 'Did you put servings on top in one ratio and cups on top in the other?', 'Did you double the recipe? 10 servings is 2.5 times the recipe.'],
        explain: '\\frac{1.5}{4} = \\frac{x}{10} → 4x = 15 → x = **3.75 cups**. You are three-quarters of a cup short.' },
      { type: 'mc', skill: prScale, stem: 'A map scale is 1 inch = 30 miles. Two lakes are 4 inches apart on the map. Lee divides 30 ÷ 4 and says they are 7.5 miles apart. What went wrong?',
        choices: ['Nothing. The lakes are 7.5 miles apart.', 'He should add: 30 + 4 = 34 miles.', 'Each inch stands for 30 miles, so multiply: 4 × 30 = 120 miles.'], answer: 2,
        hint: 'One inch is 30 miles. Should 4 inches be more or less than that?',
        coach: ['One inch already stands for 30 miles. Can 4 inches stand for fewer?', 'Adding inches to miles mixes units. How many miles does each inch stand for?', null],
        explain: '\\frac{1 \\text{ in}}{30 \\text{ mi}} = \\frac{4 \\text{ in}}{x \\text{ mi}}, so x = 4 × 30 = **120 miles**. Four inches must cover more ground than one.' },
      { type: 'fill', skill: prUnits, stem: 'How many minutes are in 4.5 hours? Set up \\frac{1 \\text{ hr}}{60 \\text{ min}} = \\frac{4.5 \\text{ hr}}{x \\text{ min}}. Cross-multiplying gives x = 4.5 × [[0]]. What number goes in the blank?', answer: [60],
        hint: 'How many minutes match 1 hour in the first ratio?',
        explain: 'One hour matches **60** minutes, so x = 4.5 × 60 = 270 minutes.' },
      { type: 'mc', skill: prUnits, stem: 'To change 48 ounces to pounds, Dana multiplies 48 × 16 and gets 768 pounds. What went wrong? (1 pound = 16 ounces)',
        choices: ['Nothing. 48 ounces is 768 pounds.', 'Pounds are bigger than ounces, so there are fewer of them: 48 ÷ 16 = 3 pounds.', 'She should subtract: 48 − 16 = 32 pounds.'], answer: 1,
        hint: 'Which unit is bigger? Should the count go up or down?',
        coach: ['A pound is heavier than an ounce. Should the number of pounds be larger or smaller than 48?', null, 'Subtracting doesn’t convert units. How many groups of 16 ounces fit in 48?'],
        explain: '\\frac{1 \\text{ lb}}{16 \\text{ oz}} = \\frac{x \\text{ lb}}{48 \\text{ oz}} → 16x = 48 → x = **3 pounds**. A bigger unit means a smaller number.' },
      { type: 'mc', skill: prSolve, stem: 'A baker uses 3 cups of sugar to make 24 muffins. Which expression gives the number of cups of sugar needed for 40 muffins?',
        choices: ['(24 × 40) ÷ 3', '(3 × 40) ÷ 24', '(3 × 24) ÷ 40', '40 ÷ (24 × 3)'], answer: 1,
        hint: 'Set up \\frac{3 \\text{ cups}}{24 \\text{ muffins}} = \\frac{x \\text{ cups}}{40 \\text{ muffins}}, cross-multiply, and isolate x.',
        coach: ['Check which pair sits on the diagonal across from x: 24 pairs with x, not 40.', null,
          'You cross-multiplied across the top and bottom of the same ratio instead of diagonally.',
          '40 muffins need *more* than 3 cups of sugar, whereas dividing 40 by 72 gives less than 1 cup.'],
        explain: '\\frac{3}{24} = \\frac{x}{40} → 24x = 3 × 40 → x = **(3 × 40) ÷ 24** (= 5 cups).' },
      { type: 'mc', skill: prScale, stem: 'On a trail map, 2 inches represent 15 miles. A hike measures 5 inches on the map. Which expression gives the actual length of the hike in miles?',
        choices: ['(2 × 5) ÷ 15', '(2 × 15) ÷ 5', '(15 × 5) ÷ 2', '15 ÷ (2 × 5)'], answer: 2,
        hint: 'Set up inches over miles on both sides, cross-multiply, and solve for miles.',
        coach: ['2 inches = 15 miles means each inch is 7.5 miles, so 5 inches must be much more than 10 ÷ 15.',
          'Cross-multiply diagonally between \\frac{2}{15} and \\frac{5}{x}: which numbers multiply together?', null,
          'Should 5 inches stand for *fewer* miles than 2 inches?'],
        explain: '\\frac{2 \\text{ in}}{15 \\text{ mi}} = \\frac{5 \\text{ in}}{x \\text{ mi}} → 2x = 15 × 5 → x = **(15 × 5) ÷ 2** (= 37.5 miles).' }
    ],
    keyPoints: ['Keep the same units in the same position in both ratios.', 'Cross-multiply, then divide.', 'Map scales and unit conversions are proportions too.', 'Check with a unit rate or an estimate.'],
    quiz: [
      { type: 'fill', skill: prSolve, followUp: true, stem: 'Solve: \\frac{9}{x} = \\frac{3}{8}', answer: [24],
        hint: 'Cross-multiply: 3 times x equals 9 times 8.',
        explain: '3x = 72 → x = **24**.' },
      { type: 'mc', skill: prSolve, stem: 'A worker packs 42 boxes in 3 hours. At this rate, how many boxes does she pack in an 8-hour day?', choices: ['112', '126', '336', '105'], answer: 0,
        hint: 'Boxes over hours in both ratios.',
        coach: [null, 'That is 42 × 3. Where does the 8 belong?', 'That is 42 × 8. Did you divide by the 3 hours?', 'Recheck 42 ÷ 3. How many boxes is that per hour?'],
        explain: '\\frac{42}{3} = \\frac{x}{8} → 3x = 336 → x = **112**.' },
      { type: 'mc', skill: prUnits, followUp: true, stem: 'Which proportion could be used to find how many minutes (m) are in 3.5 hours?', choices: ['\\frac{1}{60} = \\frac{3.5}{m}', '\\frac{1}{60} = \\frac{m}{3.5}', '\\frac{60}{1} = \\frac{3.5}{m}', '\\frac{3.5}{1} = \\frac{60}{m}'], answer: 0,
        hint: 'Put hours in the same position in both ratios.',
        coach: [null, 'In the second ratio, is m on the same level as the 60 minutes?', 'The first ratio has minutes on top. Is 3.5 hours on top in the second?', 'The 60 is minutes and 3.5 is hours. Are they in matching positions?'],
        explain: 'Hours on top, minutes on bottom in both ratios: **\\frac{1 hr}{60 min} = \\frac{3.5 hr}{m min}**. Then m = 210.' },
      { type: 'fill', skill: prScale, followUp: true, stem: 'On a map, 2 inches represent 15 miles. How many miles do 7 inches represent?', answer: [52.5], suffix: 'miles',
        hint: 'Inches over miles in both ratios.',
        explain: '\\frac{2}{15} = \\frac{7}{x} → 2x = 105 → x = **52.5 miles**.' },
      { type: 'mc', skill: prSolve, stem: 'A 5-pound bag of rice serves 40 people. How many pounds are needed to serve 140 people?', choices: ['14', '17.5', '28', '35'], answer: 1,
        hint: 'Pounds over people in both ratios.',
        coach: ['That is 140 ÷ 10. How many people does one pound serve?', null, 'That is 140 ÷ 5. Does each pound feed 5 people, or 40 ÷ 5?', 'That is 5 × 7. Is 140 people 7 times 40 people?'],
        explain: '\\frac{5}{40} = \\frac{x}{140} → 40x = 700 → x = **17.5 pounds**.' },
      { type: 'fill', skill: prSolve, stem: 'A medicine dose is 15 mg for every 10 kg of body weight. How many mg should a 64 kg adult get?', answer: [96], suffix: 'mg',
        hint: 'Milligrams over kilograms in both ratios.',
        explain: '\\frac{15}{10} = \\frac{x}{64} → 10x = 960 → x = **96 mg**.' },
      { type: 'mc', skill: prSolve, stem: 'A machine labels 180 cans in 4 minutes. Which expression finds how many cans it labels in 15 minutes?',
        choices: ['(180 × 4) ÷ 15', '(4 × 15) ÷ 180', '180 ÷ (15 − 4)', '(180 × 15) ÷ 4'], answer: 3,
        hint: 'Write \\frac{180 \\text{ cans}}{4 \\text{ min}} = \\frac{x \\text{ cans}}{15 \\text{ min}} and cross-multiply.',
        coach: ['Multiplying 180 × 4 treats 180 as a rate per minute instead of a 4-minute total.',
          'Check which number pairs diagonally with x.',
          'Proportional rates multiply and divide; subtracting minutes does not scale the cans.', null],
        explain: '\\frac{180}{4} = \\frac{x}{15} → 4x = 180 × 15 → x = **(180 × 15) ÷ 4** (= 675 cans).' }
    ],
    recall: [
      { type: 'fill', skill: prSolve, stem: 'Solve for x: \\frac{6}{x} = \\frac{15}{25}', answer: [10],
        hint: 'Cross-multiply: 15x = 6 × 25.',
        explain: '15x = 150, so x = **10**.' },
      { type: 'fill', skill: prSolve, stem: 'A machine fills 250 bottles in 4 minutes. How many bottles does it fill in 30 minutes?', suffix: 'bottles', answer: [1875],
        hint: 'Bottles over minutes in both ratios.',
        explain: '\\frac{250}{4} = \\frac{x}{30} → 4x = 7,500 → x = **1,875 bottles**.' },
      { type: 'fill', skill: prScale, stem: 'A floor plan uses 1 inch = 4 feet. A wall is 22 feet long. How long is it on the plan?', suffix: 'inches', answer: [5.5],
        hint: 'Inches over feet in both ratios. Which number is unknown?',
        explain: '\\frac{1}{4} = \\frac{x}{22} → 4x = 22 → x = **5.5 inches**.' },
      { type: 'fill', skill: prScale, stem: 'A model car is built at a scale of 1:24. The model is 7.5 inches long. How long is the real car in inches?', suffix: 'inches', answer: [180],
        hint: 'Each inch on the model stands for 24 real inches.',
        explain: '7.5 × 24 = **180 inches** (15 feet).' },
      { type: 'fill', skill: prUnits, stem: 'A shift lasts 2.75 hours. How many minutes is that?', suffix: 'minutes', answer: [165],
        hint: '1 hour = 60 minutes.',
        explain: '2.75 × 60 = **165 minutes**.' },
      { type: 'fill', skill: prUnits, stem: 'A board is 78 inches long. How many feet is that?', suffix: 'feet', answer: [6.5],
        hint: '1 foot = 12 inches. Should the answer be bigger or smaller than 78?',
        explain: '78 ÷ 12 = **6.5 feet**.' },
      { type: 'mc', skill: prScale, stem: 'A blueprint scale is 3 cm = 10 m. A hallway measures 7.5 cm on the blueprint. Which expression gives its actual length in meters?',
        choices: ['(10 × 7.5) ÷ 3', '(3 × 7.5) ÷ 10', '(3 × 10) ÷ 7.5', '7.5 ÷ (10 × 3)'], answer: 0,
        hint: 'Put cm over meters in both ratios and cross-multiply.',
        coach: [null, 'Look at the diagonal in \\frac{3}{10} = \\frac{7.5}{x}: 3 pairs with x, not 10.',
          'Multiplying 3 × 10 puts both parts of the scale together instead of pairing 7.5 cm with 10 m.',
          'Each 3 cm stands for 10 m, so 7.5 cm must be more than 10 m.'],
        explain: '\\frac{3}{10} = \\frac{7.5}{x} → 3x = 10 × 7.5 → x = **(10 × 7.5) ÷ 3** (= 25 meters).' }
    ]
  });

  const pcPart = 'Find a percent of a number';
  const pcPct = 'Find what percent a part is';
  const pcWhole = 'Find the whole from a part';

  L({
    id: 'm-percents',
    guided: true,
    objectives: ['Find a percent of a number', 'Find what percent one number is of another', 'Find the whole when you know a part and the percent'],
    examples: {
      [pcPart]: 'The percent formula',
      [pcPct]: 'What percent is it?',
      [pcWhole]: 'Find the whole'
    },
    body: `
      **Quick check** · Write 30% as a decimal.

      :::solution Check the decimal
      30% means 30 per hundred, so move the point two places left: **0.30**, or 0.3.
      :::

      Your employer says no more than 20% of your pay is withheld for taxes. Your $840 paycheck had $189 withheld. Is the employer keeping to that limit? Think about how you could check.

      A **percent** is a number out of 100: 20% means 20 of every 100. Every basic percent problem has three pieces: the **part**, the **whole** (base) and the **percent**. You will always know two and need the third.

      ## The percent formula

      A **formula** is a rule that shows how quantities are connected. This one connects the part, the whole and the percent. Why does it multiply? 30% of 80 means 30 hundredths of 80, and 30 hundredths is the decimal 0.30. So 30% of 80 = 0.30 × 80 = 24. In percent problems, the word *of* signals multiplication.

      :::key
      **Part = Percent × Whole**     (use the percent as a decimal)
      :::

      Or as a proportion: \\frac{\\text{part}}{\\text{whole}} = \\frac{\\text{percent}}{100}

      ${percentBar}

      | You want... | Do this | Example |
      |---|---|---|
      | the **part** | percent × whole | 30% of 80 = 0.30 × 80 = **24** |
      | the **percent** | part ÷ whole, then × 100 | 12 is what % of 48? 12 ÷ 48 = 0.25 = **25%** |
      | the **whole** | part ÷ percent | 18 is 40% of what? 18 ÷ 0.40 = **45** |

      > [!tip] Find the whole
      > The whole usually comes right after the word **“of.”** “What is 15% **of** 60?” → the whole is 60.

      :::example Tax on a $45 shirt is 8%. How much is the tax?
      The tax is part of the price, and the shirt’s price is the whole. Part = 0.08 × 45 = **$3.60**. I check with 10%: $4.50, so 8% should be a bit less.
      :::

      {{check:2}}

      {{check:6}}

      ## Mental math shortcuts

      A **benchmark** is an easy percent you can find in your head and use to build others. Benchmarks give you fast estimates at a register and quick checks on a calculator answer. 10% is one tenth, and dividing by 10 moves the decimal point one place left.

      - **10%**: move the decimal point one place left. 10% of 85 = 8.5
      - **5%**: half of 10%. 5% of 85 = 4.25
      - **1%**: move the point two places left. 1% of 85 = 0.85
      - **20%** = 2 × 10%, **15%** = 10% + 5%

      {{check:1}}

      > [!warn] Percents over 100
      > 150% of 40 = 1.5 × 40 = 60. A percent over 100 gives an answer bigger than the whole.

      ## What percent is it?

      Finding **what percent** one number is of another means writing the part as a share of the whole, out of 100. It answers the paycheck question: what share of the pay was withheld? Dividing the part by the whole gives that share as a decimal, and multiplying by 100 turns hundredths into a percent.

      Divide the part by the whole, then multiply by 100.

      :::example 12 of 48 workers bike to work. What percent is that?
      The workers who bike are the part. All 48 workers are the whole. 12 ÷ 48 = 0.25 = **25%**. That fits, since 12 is a quarter of 48.
      :::

      If you watch the video, listen for how the speaker decides which number is the whole.

      {{video}}

      {{check:7}}

      {{check:0}}

      {{check:11}}

      ### Where did this go off track?

      {{check:4}}

      ## Find the whole

      The **whole** is the full amount, the 100%. Sometimes you know only a piece, such as a deposit or a survey count, and need the total. Since part = percent × whole, you undo the multiplication by dividing: whole = part ÷ percent.

      When you know the part and the percent, divide the part by the percent written as a decimal.

      :::example 18 is 40% of what number?
      18 ÷ 0.40 = **45**. I check: 40% of 45 = 0.40 × 45 = 18.
      :::

      {{check:8}}

      {{check:3}}

      {{check:9}}

      > [!tip] Setup-expression questions
      > On questions that ask you to choose the setup expression instead of a final number, match each value to **part**, **whole**, or **percent (as a decimal)** first: whole = **part ÷ decimal**, and percent = **(part ÷ whole) × 100**.

      {{check:10}}

      ## Check the paycheck

      Now return to the opening question. You know the part withheld and the whole paycheck.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: pcPct, stem: '36 is what percent of 90?', answer: ['40%', 40], suffix: '%',
        hint: 'Divide the part by the whole.',
        explain: '36 ÷ 90 = 0.4 = **40%**.' },
      { type: 'mc', skill: pcPart, stem: 'A restaurant bill is $46. Using mental math, what is a 15% tip?', choices: ['$4.60', '$6.90', '$9.20', '$5.90'], answer: 1,
        hint: 'Find 10%, then half of that for 5%, then add.',
        coach: ['That is 10%. What is another 5%?', null, 'That is 20%. Is 15% more or less?', 'Recheck 5%: it is half of $4.60.'],
        explain: '10% = $4.60, 5% = $2.30. Total: **$6.90**.' },
      { type: 'fill', skill: pcPart, stem: 'A $60 jacket is taxed at 7%. Tax = 0.07 × 60. How much is the tax?', prefix: '$', answer: [4.2],
        hint: 'Multiply 0.07 by 60, or find 1% and multiply by 7.',
        explain: '1% of 60 is $0.60. 7 × 0.60 = **$4.20**.' },
      { type: 'fill', skill: pcWhole, stem: 'A $60 deposit is 15% of a car’s repair cost. What is the full repair cost?', prefix: '$', answer: [400],
        hint: 'The $60 is the part. Divide it by 0.15.',
        explain: '60 ÷ 0.15 = **$400**. Check: 15% of 400 = 60.' },
      { type: 'mc', skill: pcPct, stem: 'Lia wants to know what percent 12 is of 48. She divides 48 ÷ 12 = 4 and writes 4%. What went wrong?',
        choices: ['She divided the whole by the part. 12 ÷ 48 = 0.25 = 25%.', 'Nothing. The answer is 4%.', 'She should multiply 12 × 48.'], answer: 0,
        hint: 'Which number is the part? Which is the whole?',
        coach: [null, '12 is a quarter of 48. Is a quarter 4%?', 'Multiplying makes a larger number. Is 12 more than all of 48?'],
        explain: 'Percent = part ÷ whole = 12 ÷ 48 = 0.25 = **25%**.' },
      { type: 'mc', skill: pcPct, stem: 'Your $840 paycheck had $189 withheld. Your employer says no more than 20% is withheld. Was the limit met?',
        choices: ['Yes. $189 is 15% of $840.', 'Yes. $189 is 20% of $840.', 'No. $189 is 22.5% of $840.', 'No. $189 is 44% of $840.'], answer: 2, reflect: 'How could 20% of $840 give you a fast check?',
        hint: 'Divide the part withheld by the whole paycheck.',
        coach: ['15% of 840 is $126. Is $189 the same?', '20% of 840 is $168. Is $189 more or less?', null, 'Did you divide 840 by 189? Which is the part?'],
        explain: '189 ÷ 840 = 0.225 = **22.5%**. That’s over the 20% limit. A fast check: 20% of $840 is $168, and $189 is more.' },
      { type: 'mc', skill: pcPart, stem: 'To find 6% of $50, Rae multiplies 6 × 50 and says the answer is $300. What went wrong?',
        choices: ['She should divide: 50 ÷ 6 ≈ $8.33.', 'Nothing. 6% of $50 is $300.', 'She used 6 instead of 0.06. 6% of $50 is $3.'], answer: 2,
        hint: 'Can 6% of an amount be more than the whole amount?',
        coach: ['Dividing by 6 finds one sixth, which is about 17%. What decimal stands for 6%?', '$300 is six times the whole $50. Can 6% of something be more than all of it?', null],
        explain: 'A percent means “out of 100,” so 6% = 0.06. 0.06 × 50 = **$3**. Check: 1% of $50 is $0.50, and 6 × $0.50 = $3.' },
      { type: 'fill', skill: pcPct, stem: 'A building has 24 apartments, and 18 are rented. To find the percent rented, complete the division: 18 ÷ [[0]]', answer: [24],
        hint: 'Which number is the whole group?',
        explain: 'All **24** apartments are the whole. 18 ÷ 24 = 0.75 = 75% rented.' },
      { type: 'fill', skill: pcWhole, stem: '45 is 30% of what number? Complete the division with the percent as a decimal: 45 ÷ [[0]]', answer: [0.3],
        hint: 'Write 30% as a decimal.',
        explain: '45 ÷ **0.30** = 150. Check: 30% of 150 = 45.' },
      { type: 'mc', skill: pcWhole, stem: '16 is 20% of what number? Jo multiplies 0.20 × 16 and gets 3.2. What went wrong?',
        choices: ['Nothing. The number is 3.2.', '16 is the part, so divide: 16 ÷ 0.20 = 80.', 'She should multiply 16 × 20 = 320.'], answer: 1,
        hint: 'Is 16 the part or the whole?',
        coach: ['The whole must be bigger than a 20% part. Is 3.2 bigger than 16?', null, 'That uses 20 instead of 0.20. Is 20% of 320 equal to 16?'],
        explain: 'Multiplying finds 20% *of* 16. Here 16 is the part. Divide: 16 ÷ 0.20 = **80**. Check: 20% of 80 = 16.' },
      { type: 'mc', skill: pcWhole, stem: 'A down payment of $450 is 18% of a car’s price. Which expression finds the full price of the car?',
        choices: ['450 × 0.18', '0.18 ÷ 450', '450 ÷ 0.18', '450 ÷ 18'], answer: 2,
        hint: 'You know the part ($450) and the percent (0.18), and you need the whole.',
        coach: ['Multiplying $450 by 0.18 finds 18% *of* $450, which is smaller than $450.',
          'Check the order in `whole = part ÷ percent`: which number is the part?', null,
          'Remember to convert 18% to a decimal (0.18) before dividing.'],
        explain: 'Whole = part ÷ decimal percent = **450 ÷ 0.18** (= $2,500).' },
      { type: 'mc', skill: pcPct, stem: 'Out of 320 surveyed shoppers, 112 said they prefer online pickup. Which expression gives the **percent** of shoppers who prefer online pickup?',
        choices: ['(112 ÷ 320) × 100', '(320 ÷ 112) × 100', '112 × 0.32', '320 − 112'], answer: 0,
        hint: 'Divide the part by the whole, then multiply by 100 to express it as a percent.',
        coach: [null, 'That divides the whole by the part, giving more than 100%.',
          '0.32 is not 320, and multiplying does not find what share 112 is of 320.',
          'Subtracting gives the shoppers who did not choose pickup, not a percent.'],
        explain: 'Percent = **(112 ÷ 320) × 100** (= 35%).' }
    ],
    keyPoints: ['Part = percent × whole (percent as a decimal).', 'Percent = part ÷ whole × 100.', 'Whole = part ÷ percent.', '10% shortcut: move the decimal one place left.'],
    quiz: [
      { type: 'fill', skill: pcPart, followUp: true, stem: 'What is 35% of 260?', answer: [91],
        hint: 'Change 35% to a decimal and multiply.',
        explain: '0.35 × 260 = **91**.' },
      { type: 'mc', skill: pcPct, followUp: true, stem: 'A worker had 9 sick days out of 180 work days. What percent of days was she sick?', choices: ['2%', '5%', '9%', '20%'], answer: 1,
        hint: 'Divide the part by the whole.',
        coach: ['2% of 180 is 3.6. Is that 9 days?', null, 'That is the number of sick days. What share of 180 days is 9?', 'That divides 180 by 9. Which number is the whole?'],
        explain: '9 ÷ 180 = 0.05 = **5%**.' },
      { type: 'fill', skill: pcWhole, followUp: true, stem: '42 people in a town survey said they bike to work. That is 12% of the people surveyed. How many people were surveyed?', answer: [350],
        hint: 'You know the part and the percent. Divide.',
        explain: 'Whole = part ÷ percent = 42 ÷ 0.12 = **350**.' },
      { type: 'mc', skill: pcPart, stem: 'Which expression finds 8% of 1,250?', choices: ['1,250 ÷ 0.08', '1,250 × 8', '0.08 × 1,250', '1,250 ÷ 8'], answer: 2,
        hint: 'Part = percent as a decimal × whole.',
        coach: ['Dividing by the percent finds a whole, not a part. Which operation does “of” call for?', 'That uses 8 instead of a decimal. What is 8% as a decimal?', null, 'Dividing by 8 finds one eighth, which is 12.5%. What decimal is 8%?'],
        explain: 'Part = percent (as a decimal) × whole: **0.08 × 1,250** = 100.' },
      { type: 'fill', skill: pcPart, stem: 'A company has 240 employees. 65% of them have a high school diploma or GED. How many employees is that?', answer: [156],
        hint: 'Multiply 0.65 by the whole.',
        explain: '0.65 × 240 = **156**.' },
      { type: 'mc', skill: pcPct, stem: 'Jamal answered 34 of 40 questions correctly. What was his score?', choices: ['80%', '85%', '88%', '34%'], answer: 1,
        hint: 'Divide correct answers by total questions.',
        coach: ['80% of 40 is 32. Did Jamal get 32 right?', null, 'Recheck 34 ÷ 40.', 'That is the number correct. What share of the 40 questions is it?'],
        explain: '34 ÷ 40 = 0.85 = **85%**.' },
      { type: 'mc', skill: pcWhole, stem: 'After saving 24% of his paycheck, Marcus puts $192 into savings. Which expression finds his total paycheck?',
        choices: ['192 × 0.24', '192 ÷ 0.24', '192 × 1.24', '0.24 ÷ 192'], answer: 1,
        hint: 'The $192 is the part; divide by the percent as a decimal to find the whole.',
        coach: ['Multiplying $192 by 0.24 gives a number smaller than $192, not his whole check.', null,
          'Multiplying by 1.24 adds 24% onto $192 instead of finding what amount $192 is 24% of.',
          'Check the order in `part ÷ decimal`: $192 goes first.'],
        explain: 'Whole = part ÷ decimal = **192 ÷ 0.24** (= $800).' }
    ],
    recall: [
      { type: 'fill', skill: pcPart, stem: 'A $1,200 laptop needs a 15% down payment. How much is the down payment?', prefix: '$', answer: [180],
        hint: 'Find 10% and 5% and add them.',
        explain: '10% = $120 and 5% = $60. Down payment = **$180**.' },
      { type: 'fill', skill: pcPart, stem: 'What is 4% of 350?', answer: [14],
        hint: 'Change 4% to 0.04.',
        explain: '0.04 × 350 = **14**.' },
      { type: 'fill', skill: pcPct, stem: 'A store sold 27 of its 60 heaters. What percent did it sell?', suffix: '%', answer: ['45%', 45],
        hint: 'Divide the number sold by the total.',
        explain: '27 ÷ 60 = 0.45 = **45%**.' },
      { type: 'fill', skill: pcPct, stem: '$18 is what percent of $72?', suffix: '%', answer: ['25%', 25],
        hint: 'Which amount comes after “of”?',
        explain: '18 ÷ 72 = 0.25 = **25%**.' },
      { type: 'fill', skill: pcWhole, stem: 'A worker saves $135 a month, which is 9% of her pay. What is her monthly pay?', prefix: '$', answer: [1500],
        hint: 'Divide the part by 0.09.',
        explain: '135 ÷ 0.09 = **$1,500**.' },
      { type: 'fill', skill: pcWhole, stem: 'In a poll, 72 people chose option A. That was 30% of everyone polled. How many people were polled?', answer: [240],
        hint: 'The 72 people are the part.',
        explain: '72 ÷ 0.30 = **240 people**.' },
      { type: 'mc', skill: pcPart, stem: 'A store charges 6.5% sales tax on a $280 bike. Which expression gives the **total cost** including tax?',
        choices: ['280 × 0.065', '280 ÷ 1.065', '280 + 0.065', '280 × 1.065'], answer: 3,
        hint: 'You pay 100% of the bike plus 6.5% tax = 106.5%. Write 106.5% as a decimal.',
        coach: ['280 × 0.065 gives only the tax, not the total cost.',
          'Dividing by 1.065 shrinks the price instead of adding tax.',
          'Adding 0.065 treats 6.5% as 6.5 cents instead of 6.5% of $280.', null],
        explain: 'Total = 100% + 6.5% = 106.5% of $280 = **280 × 1.065** (= $298.20).' }
    ]
  });

  L({
    id: 'm-percent-change', guided: true,
    examples: {
      'Choose the starting amount': 'Percent of change',
      'Calculate a discount': 'Discounts and sales',
      'Calculate a tip': 'Tax, tips and markups',
      'Apply successive changes': 'Tax, tips and markups'
    },
    objectives: ['Find percent increase and decrease', 'Calculate discounts, sales tax, markups and tips', 'Avoid the common percent-change mistakes'],
    body: `
      **Quick check** · What is 10% of 25,000?

      :::solution Check the percent
      Move the decimal point one place left: **2,500**. You’ll use that benchmark in a moment.
      :::

      ## Make a prediction

      A **percent of change** tells how much an amount grew or shrank, written as a percent of where it started. It turns “3,000 fewer people” into a share you can compare with other towns or other years. Start with an estimate.

      {{check:2}}

      :::solution Check your estimate
      Ten percent of 25,000 is 2,500. The town lost 3,000 people, so the decrease must be a little more than 10%.
      :::

      <figure class="population"><strong>Original population · 25,000 people</strong><div aria-hidden="true"></div><figcaption>22,000 stayed · 3,000 left</figcaption></figure>

      {{check:3}}

      {{check:0}}

      If you watch the video, listen for which amount the speaker divides by.

      {{video}}

      ## Percent of change

      The **original** is the starting amount, the one that stood for 100% before anything changed. The formula asks one question: the change is what percent of the original? That is why the original always goes on the bottom.

      :::key
      **Percent change = \\frac{\\text{new} − \\text{original}}{\\text{original}} × 100**
      :::

      If the answer is positive it is an **increase**; if negative, a **decrease**.

      :::example Rent went from $800 to $920. What is the percent increase?
      Change = 920 − 800 = 120. Divide by the **original**: 120 ÷ 800 = 0.15 = **15% increase**.
      :::

      ${rentBars}

      > [!warn] Divide by the ORIGINAL
      > The most common mistake is dividing by the new number. Always divide by the starting amount.

      ### Increases over 100%

      When an amount **doubles**, the change equals the original amount, so the increase is **100%**. When it **more than doubles**, the percent increase is **greater than 100%**. Use the exact same formula: subtract first so you don’t forget to remove the original 100%.

      :::example Monthly sign-ups grew from 20 to 50. What is the percent increase?
      Change = 50 − 20 = 30. Divide by the original 20: 30 ÷ 20 = 1.50 = **150% increase**.
      Notice that 50 ÷ 20 = 2.50 = 250% tells how large the new number is compared with the old, *including* the original 100%. Subtracting 20 first gives the increase alone: 150%.
      :::

      {{check:13}}

      ## Discounts and sales

      A **discount** is an amount taken off a price, often given as a percent. Knowing the sale price before you reach the register helps you check a receipt or decide whether a deal is worth it.

      :::example A $60 jacket is 25% off. What is the sale price?
      - **Method 1:** Discount = 0.25 × 60 = $15. Sale price = 60 − 15 = **$45**.
      - **Method 2 (faster):** You pay 100% − 25% = 75%. 0.75 × 60 = **$45**.
      :::

      Method 2 works because the 25% that comes off leaves 75% of the price for you to pay. One multiplication gives the sale price.

      {{check:7}}

      {{check:8}}

      {{check:9}}

      {{check:4}}

      ## Tax, tips and markups

      **Sales tax** is a percent of the price added for the government. A **tip** is a percent added for service. A **markup** is a percent a store adds to what it paid for an item. All three **add** to the price, so you pay the whole price (100%) plus the extra percent.

      :::example A $40 meal with 8% tax. What is the total?
      Pay 100% + 8% = 108%: 1.08 × 40 = **$43.20**.
      :::

      A store that buys a lamp for $30 and **marks it up** 50% sells it for 1.50 × 30 = **$45**.

      {{check:10}}

      {{check:5}}

      {{check:11}}

      > [!warn] Two changes in a row
      > A 20% discount followed by another 10% off is **not** 30% off. Do one at a time: $100 → $80 → $72 (28% off in total).

      ${twoDiscounts}

      {{check:12}}

      {{check:1}}

      {{check:16}}

      ### Where did this go off track?

      {{check:6}}

      ### Finding the original price before a discount or markup

      Sometimes you know the **final price** after a discount or markup and want to work backward to the **original price** (a **reverse percent** problem). Because the final price equals the original multiplied by (1 − discount) or (1 + markup), undo that multiplication by **dividing** — never by adding or subtracting the percent of the new price, because the percent came from the original price.

      :::example Find the original price before a discount or markup
      - **After a 20% discount**, a coat sells for $72. You paid 80% of the original price, so 0.80 × original = 72. Original = 72 ÷ 0.80 = **$90**. (Check: 0.80 × 90 = 72 ✓. Adding 20% of $72 would give only $86.40!)
      - **After a 15% markup**, a lamp sells for $92. That price is 115% of the store’s cost, so 1.15 × original = 92. Original = 92 ÷ 1.15 = **$80**.
      :::

      {{check:14}}

      {{check:15}}

      ## Look back at the town

      The town’s drop from 25,000 to 22,000 was a 12% decrease. Suppose the same 3,000 people move back next year. Is that a 12% increase? Predict before you open the answer.

      :::solution Check your prediction
      **No.** The increase starts from **22,000**, so 3,000 ÷ 22,000 ≈ 0.136, about a **13.6% increase**. The same 3,000 people are a bigger share of a smaller town. A percent change always depends on its starting amount.
      :::
    `,
    checks: [
      { type: 'mc', skill: 'Choose the starting amount', followUp: true,
        stem: 'A town’s population fell from 25,000 to 22,000. What is the percent decrease?',
        choices: ['3%', '12%', '13.6%', '88%'], answer: 1,
        hint: 'Which population stood for 100% before anyone moved?',
        coach: ['You found the change in thousands of people. How many people did the town start with?',
          null,
          'That uses 22,000 as the base. Which population represented 100% before anyone left?',
          'You found the share still living there. What share left?'],
        explain: '25,000 − 22,000 = 3,000 people. Divide by the starting population. 3,000 ÷ 25,000 = 0.12, or **12%**. That fits our estimate of a little over 10%.' },
      { type: 'fill', skill: 'Apply successive changes', hint: 'Find the discounted price first. What amount will be taxed?', stem: 'A $250 TV is on sale for 30% off. Sales tax of 6% is added to the sale price. What is the final cost?', prefix: '$', answer: [185.5], explain: 'Sale: 0.70 × 250 = $175. Tax: 1.06 × 175 = **$185.50**.' },
      { type: 'mc', skill: 'Choose the starting amount',
        stem: 'A town shrank from 25,000 people to 22,000. Without a calculator, did it lose more or less than 10%?',
        choices: ['Less than 10%', 'Exactly 10%', 'More than 10%'], answer: 2,
        reflect: 'How can you tell?', hint: 'How many people make up one tenth of the original town?',
        coach: ['One tenth of 25,000 is 2,500. Is a loss of 3,000 smaller than that?', 'Ten percent would be 2,500 people. Did the town lose exactly 2,500?', null],
        explain: 'One tenth of 25,000 is 2,500. The loss of 3,000 is larger, so it is **more than 10%**.' },
      { type: 'fill', skill: 'Choose the starting amount', stem: 'A town went from 25,000 to 22,000 residents. Complete the fraction for the share lost. 3,000 ÷ [[0]]',
        answer: [25000], hint: 'The bottom number represents everyone who lived there at the start.',
        explain: 'All **25,000** original residents made up 100%. The lost share is 3,000 ÷ 25,000.' },
      { type: 'mc', skill: 'Choose the starting amount', stem: 'A store cut a price from $80 to $60. A clerk says raising it by 25% will restore the original price. Is the clerk right?',
        choices: ['Yes, both changes are $20.', 'No, the new price would be $75.', 'No, the new price would be $85.'], answer: 1,
        reflect: 'Explain what changes when the price goes back up.',
        hint: 'Find one quarter of the price just before the increase.',
        coach: ['Both changes would need to be $20. Is 25% of $60 equal to $20?', null, 'The increase starts from $60. What is a quarter of $60?'],
        explain: 'The raise starts at **$60**. A quarter of $60 is $15, giving $75. To get back to $80, the store must add $20. That takes $20 ÷ $60 = **33⅓%**.' },
      { type: 'fill', skill: 'Calculate a tip', stem: 'A haircut costs $35. You add a 20% tip. How much do you pay in all?', prefix: '$', answer: [42],
        hint: 'You pay 100% of the price plus 20%. What decimal is 120%?',
        explain: '1.20 × 35 = **$42**. The tip alone is $7.' },
      { type: 'mc', skill: 'Apply successive changes', stem: 'A $200 coat is 30% off. At the register you get an extra 20% off the sale price. Max says that makes it 50% off, so the coat costs $100. What went wrong?',
        choices: ['The 20% comes off the $140 sale price. The coat costs $112.', 'Nothing. The coat costs $100.', 'The discounts should be multiplied: 30 × 20 = 600% off.'], answer: 0,
        hint: 'Find the sale price first. Which price does the extra 20% come off?',
        coach: [null, 'The second discount starts from the sale price. What is 20% of $140?', 'A discount over 100% would mean the store pays you. Work one discount at a time.'],
        explain: 'Sale price: 0.70 × 200 = $140. Extra 20% off: 0.80 × 140 = **$112**. That is 44% off in total, not 50%.' },
      { type: 'fill', skill: 'Calculate a discount', stem: 'A $45 lamp is 20% off. What percent of the original price do you pay? [[0]]%', answer: [80],
        hint: 'Start from 100% and take away the discount.',
        explain: '100% − 20% = **80%**. The sale price is 0.80 × 45 = $36.' },
      { type: 'fill', skill: 'Calculate a discount', stem: 'A $90 drill is 30% off. What is the sale price?', prefix: '$', answer: [63],
        hint: 'What percent of the price do you still pay?',
        explain: 'You pay 70%. 0.70 × 90 = **$63**. The discount is $27.' },
      { type: 'mc', skill: 'Calculate a discount', stem: 'A $70 jacket is 20% off. Cam multiplies 0.20 × 70 and says the sale price is $14. What went wrong?',
        choices: ['She should multiply by 1.20 to get $84.', '$14 is the discount. The sale price is $70 − $14 = $56.', 'Nothing. The sale price is $14.'], answer: 1,
        hint: 'What does 0.20 × 70 measure: the amount off or the amount you pay?',
        coach: ['Multiplying by 1.20 raises the price. Does a sale make the price go up?', null, 'A 20% sale takes off a small part. Would the jacket really drop to $14?'],
        explain: '0.20 × 70 = $14 is the amount taken off. You pay the rest: 70 − 14 = **$56**, or 0.80 × 70 = $56 in one step.' },
      { type: 'fill', skill: 'Calculate a tip', stem: 'A $50 dinner gets an 18% tip. Complete the one-step total: 50 × [[0]]', answer: [1.18],
        hint: 'You pay 100% of the bill plus 18%. Write that total percent as a decimal.',
        explain: '100% + 18% = 118% = **1.18**. 1.18 × 50 = $59.' },
      { type: 'mc', skill: 'Calculate a tip', stem: 'Your bill is $40 and you leave a 15% tip. Pat multiplies 0.15 × 40 and says you pay $6 in all. What went wrong?',
        choices: ['Nothing. You pay $6 in all.', 'He should take 15% off: 0.85 × 40 = $34.', '$6 is only the tip. You pay $40 + $6 = $46.'], answer: 2,
        hint: 'Do you still pay the $40 bill?',
        coach: ['You still owe the $40 bill. What does the $6 cover?', 'A tip adds to the bill. Should the total be more or less than $40?', null],
        explain: '0.15 × 40 = $6 is the tip alone. The total is 40 + 6 = **$46**, or 1.15 × 40 = $46 in one step.' },
      { type: 'fill', skill: 'Apply successive changes', stem: 'A $150 heater is 20% off, and then you get an extra 10% off the sale price. The sale price is $120. How many dollars does the extra 10% save?', prefix: '$', answer: [12],
        hint: 'Which price does the extra 10% come off?',
        explain: 'The extra 10% comes off **$120**, not $150: 0.10 × 120 = **$12**. The final price is $108, which is 28% off in total.' },
      { type: 'mc', skill: 'Choose the starting amount', stem: 'Weekly website orders jumped from 40 to 100. What was the percent increase?',
        choices: ['60%', '150%', '250%', '40%'], answer: 1,
        hint: 'Find the change (100 − 40) first, then divide by the starting amount (40).',
        coach: ['60 is the change in orders, not the percent. Divide 60 by the original 40.', null,
          '250% is 100 ÷ 40, which includes the original 100%. Subtract 40 before dividing.',
          '40 was the starting count, not the percent increase.'],
        explain: 'Change = 100 − 40 = 60. Percent increase = 60 ÷ 40 = 1.50 = **150%**.' },
      { type: 'fill', skill: 'Calculate a discount', stem: 'A jacket is on sale for $68 after a 20% discount. What was the original price before the discount?',
        prefix: '$', answer: [85], hint: 'After 20% off, $68 is 80% of the original price. Divide 68 by 0.80.',
        explain: '100% − 20% = 80%, so 0.80 × original = 68. Original = 68 ÷ 0.80 = **$85**. Check: 20% off $85 is $17, leaving $68.' },
      { type: 'mc', skill: 'Calculate a tip', stem: 'After a 15% markup, a chair sells for $138. Which expression gives the store’s **original cost** before the markup?',
        choices: ['138 × 0.85', '138 × 1.15', '138 ÷ 1.15', '138 ÷ 0.15'], answer: 2,
        hint: 'The $138 selling price is 115% (1.15) of the original cost. Undo multiplying by 1.15.',
        coach: ['Multiplying $138 by 0.85 takes 15% off $138, which does not undo a 15% markup on the original cost.',
          'Multiplying by 1.15 marks the selling price up another 15% instead of going backward.', null,
          'Dividing by 0.15 treats $138 as only the markup amount instead of 115% of the cost.'],
        explain: 'Original × 1.15 = 138, so divide: **138 ÷ 1.15** (= $120).' },
      { type: 'mc', skill: 'Apply successive changes', stem: 'A $180 desk is marked down 25%, and then 7% sales tax is added to the sale price. Which expression gives the final cost?',
        choices: ['180 × 0.75 × 1.07', '180 × 0.25 × 1.07', '180 × (1 − 0.25 + 0.07)', '180 ÷ 0.75 × 1.07'], answer: 0,
        hint: 'Paying 25% off means keeping 75% (× 0.75), and adding 7% tax means multiplying that sale price by 1.07.',
        coach: [null, '0.25 × 180 finds the discount amount, not the sale price.',
          'The 7% tax applies to the discounted price (0.75 × 180), not the original $180.',
          'Dividing by 0.75 raises the price instead of taking 25% off.'],
        explain: 'Sale price is `180 × 0.75`, and adding 7% tax multiplies that result by `1.07`: **180 × 0.75 × 1.07** (= $144.45).' }
    ],
    recall: [
      ['A shift grew from 40 workers to 46.', 40, 6, 15],
      ['A shop increased its weekly orders from 60 to 72.', 60, 12, 20],
      ['Attendance fell from 150 people to 135.', 150, 15, 10, true],
      ['A tank held 80 gallons before a leak and 60 afterward.', 80, 20, 25, true]
    ].map(function ([scenario, base, difference, percent, decrease]) {
      return { type: 'fill', skill: 'Choose the starting amount',
        stem: scenario + ' What was the starting amount? [[0]] By what percentage did it ' + (decrease ? 'decrease' : 'increase') + '? [[1]]%',
        blanks: [{ answer: base }, { answer: percent }], reflect: 'Explain why you used that starting amount.',
        hint: 'Which amount was the whole before the change?',
        explain: 'The original **' + base + '** is the base. The change is ' + difference + '. Divide ' + difference + ' by ' + base + ' and multiply by 100 to get **' + percent + '%**.' };
    }).concat([
      { type: 'fill', skill: 'Calculate a discount', stem: 'Boots cost $120 and are 35% off. What is the sale price?', prefix: '$', answer: [78],
        hint: 'What percent of the price do you still pay?',
        explain: 'You pay 65%. 0.65 × 120 = **$78**.' },
      { type: 'fill', skill: 'Calculate a discount', stem: 'A $640 couch is marked 15% off. How many dollars do you save?', prefix: '$', answer: [96],
        hint: 'Find 10% and 5% of $640, then add.',
        explain: '10% = $64 and 5% = $32. You save **$96**.' },
      { type: 'fill', skill: 'Calculate a tip', stem: 'A lunch bill is $28. What is a 15% tip?', prefix: '$', answer: [4.2],
        hint: 'Find 10%, then add half of it.',
        explain: '10% = $2.80 and 5% = $1.40. The tip is **$4.20**.' },
      { type: 'fill', skill: 'Calculate a tip', stem: 'A delivery order costs $52. You add a 20% tip. What is the total?', prefix: '$', answer: [62.4],
        hint: 'Multiply by 1.20.',
        explain: '1.20 × 52 = **$62.40**.' },
      { type: 'fill', skill: 'Apply successive changes', stem: 'A $80 jacket is 25% off, and then 8% sales tax is added to the sale price. What is the final cost?', prefix: '$', answer: [64.8],
        hint: 'Find the sale price first, then multiply by 1.08.',
        explain: 'Sale: 0.75 × 80 = $60. With tax: 1.08 × 60 = **$64.80**.' },
      { type: 'fill', skill: 'Apply successive changes', stem: 'A stock price of $50 rises 10% one week and falls 10% the next. What is the price after both changes?', prefix: '$', answer: [49.5],
        hint: 'The 10% fall starts from the new, higher price.',
        explain: 'Up: 1.10 × 50 = $55. Down: 0.90 × 55 = **$49.50**. Equal percent changes don’t cancel.' },
      { type: 'fill', skill: 'Choose the starting amount', stem: 'A town’s annual festival attendance jumped from 300 to 750. What was the percent increase?', suffix: '%', answer: ['150%', 150],
        hint: 'Find the change (750 − 300) first, then divide by the original 300.',
        explain: 'Change = 450. 450 ÷ 300 = 1.50 = **150% increase**.' },
      { type: 'fill', skill: 'Calculate a discount', stem: 'A bike is on sale for $153 after a 15% discount. What was the original price?', prefix: '$', answer: [180],
        hint: '$153 is 85% of the original price. Divide 153 by 0.85.',
        explain: '153 ÷ 0.85 = **$180**. Check: 15% off $180 is $27, leaving $153.' },
      { type: 'mc', skill: 'Calculate a tip', stem: 'After 8% sales tax is added, a printer costs $162. Which expression gives the price **before tax**?',
        choices: ['162 × 0.92', '162 ÷ 1.08', '162 − 0.08', '162 ÷ 0.08'], answer: 1,
        hint: '$162 is 108% (1.08) of the pre-tax price. Divide by 1.08.',
        coach: ['Taking 8% off $162 subtracts 8% of the taxed total rather than the pre-tax price.', null,
          '0.08 is a tax rate, not 8 cents.', 'Dividing by 0.08 treats $162 as the tax alone instead of the taxed total.'],
        explain: 'Pre-tax × 1.08 = 162, so pre-tax = **162 ÷ 1.08** (= $150).' }
    ]),
    keyPoints: ['Percent change = (new − original) ÷ original.', 'Discount: multiply by (100% − discount).', 'Tax, tip, markup: multiply by (100% + rate).', 'Do back-to-back percent changes one at a time.'],
    quiz: [
      { type: 'fill', skill: 'Choose the starting amount', hint: 'How much extra does the worker earn for each original $15?', stem: 'A worker\'s pay rose from $15.00 to $16.20 per hour. What is the percent increase?', answer: ['8%', 8], suffix: '%', explain: 'Change 1.20 ÷ original 15.00 = 0.08 = **8%**.' },
      { type: 'mc', skill: 'Calculate a discount', followUp: true, hint: 'What percentage of the original price do you still pay?', stem: 'Shoes cost $84. They are on sale for 15% off. What is the sale price?', choices: ['$12.60', '$69.00', '$71.40', '$96.60'], answer: 2, coach: ['That is the discount. What do you pay after it comes off?', 'That subtracts $15, not 15%. What is 15% of $84?', null, 'That adds 15%. Does a sale raise the price?'], explain: '0.85 × 84 = **$71.40**.' },
      { type: 'mc', skill: 'Choose the starting amount', hint: 'Write down the starting price for each change separately.', stem: 'A price went from $50 to $40. Then it went back from $40 to $50. Which is true?', choices: ['Both changes were 20%.', 'The decrease was 20% and the increase was 25%.', 'The decrease was 25% and the increase was 20%.', 'Both changes were 25%.'], answer: 1, coach: ['Both changes are $10, but they start from different prices. What is 10 ÷ 40?', null, 'Which price started the decrease, $50 or $40?', 'The decrease started at $50. What is 10 ÷ 50?'], explain: 'Decrease: 10 ÷ 50 = 20%. Increase: 10 ÷ 40 = **25%**. The original amount is different each time.' },
      { type: 'fill', skill: 'Calculate a tip', followUp: true, hint: 'Convert the tip rate to a decimal and multiply it by the bill.', stem: 'A dinner costs $64. Ray leaves an 18% tip on that amount. What is the tip?', prefix: '$', answer: [11.52], explain: '0.18 × 64 = **$11.52**.' },
      { type: 'mc', skill: 'Apply successive changes', followUp: true, hint: 'Which price does the sale percentage apply to?', stem: 'A store buys a chair for $120 and marks it up 40%. Later the chair goes on sale for 25% off the marked price. What is the sale price?', choices: ['$138', '$126', '$168', '$114'], answer: 1, coach: ['Did you combine 40% up and 25% down into 15% up? Apply each change to its own price.', null, 'That is the marked price. What happens after the 25% sale?', 'Mark up the $120 first. What is 1.40 × 120, and then 75% of that?'], explain: 'Marked price: 1.40 × 120 = $168. Sale: 0.75 × 168 = **$126**.' },
      { type: 'mc', skill: 'Choose the starting amount', hint: 'Which enrollment figure came first?', stem: 'Last year 480 students enrolled. This year 552 enrolled. By what percent did enrollment increase?', choices: ['13%', '15%', '72%', '87%'], answer: 1, coach: ['That divides by this year’s 552. Which enrollment came first?', null, 'That is the number of new students. What percent of the original 480 is it?', 'That compares last year with this year. What is the change, and where did it start?'], explain: '552 − 480 = 72. 72 ÷ 480 = 0.15 = **15%**.' },
      { type: 'fill', skill: 'Choose the starting amount', stem: 'A small business grew from 25 customers a day to 85 customers a day. What was the percent increase?', suffix: '%', answer: ['240%', 240],
        hint: 'Subtract 25 from 85 first, then divide the increase by the starting 25.',
        explain: 'Change = 85 − 25 = 60. Divide by original 25: 60 ÷ 25 = 2.4 = **240%**.' },
      { type: 'fill', skill: 'Calculate a discount', stem: 'After a 30% discount, a tablet costs $210. What was the original price before the discount?', prefix: '$', answer: [300],
        hint: 'After 30% off, $210 is 70% of the original price.',
        explain: '0.70 × original = 210, so original = 210 ÷ 0.70 = **$300**.' },
      { type: 'mc', skill: 'Calculate a tip', stem: 'A store buys a table for $160, marks it up 35%, and charges 8% sales tax on the marked-up price. Which expression gives the final price a customer pays?',
        choices: ['160 × 0.35 × 0.08', '160 × (1 + 0.35 − 0.08)', '160 ÷ 1.35 × 1.08', '160 × 1.35 × 1.08'], answer: 3,
        hint: 'A 35% markup multiplies by 1.35, and 8% sales tax multiplies that new price by 1.08.',
        coach: ['Multiplying 0.35 and 0.08 does not keep the original 100% of the price.',
          'Sales tax adds to the price rather than subtracting 0.08.',
          'Dividing by 1.35 shrinks the price instead of applying a 35% markup.', null],
        explain: 'Marked price = `160 × 1.35`; with 8% tax = **160 × 1.35 × 1.08** (= $233.28).' }
    ]
  });

  const inFind = 'Find simple interest';
  const inTotal = 'Find the total amount';
  const inTime = 'Write time in years';

  L({
    id: 'm-interest',
    guided: true,
    objectives: ['Use the simple interest formula I = prt', 'Find total amounts owed or earned', 'Convert months into years'],
    examples: {
      [inFind]: 'The interest formula',
      [inTotal]: 'Total amount',
      [inTime]: 'Time in years'
    },
    body: `
      **Quick check** · What is 6% of $2,000?

      :::solution Check the percent
      1% of $2,000 is $20, so 6% is 6 × $20 = **$120**. As a decimal: 0.06 × 2,000 = 120.
      :::

      You can borrow $1,500 two ways: **5% for 3 years** or **8% for 18 months**. The second loan has the higher rate. Which one costs less interest? Make a guess.

      **Interest** is money paid for borrowing money (or earned for saving it). The GED uses **simple interest**, and the formula is on the formula sheet.

      ## The interest formula

      **Simple interest** is interest figured only on the original amount, so it adds the same dollars every year. The formula finds it in one line. Why multiply three numbers? The rate tells you what share of the principal you pay each year: 6% of $2,000 is $120, as in the warm-up. Multiply that yearly amount by the number of years, and you have p × r × t.

      :::key Simple interest
      **I = prt**
      - **I** = interest (dollars)
      - **p** = principal: the amount borrowed or saved
      - **r** = yearly interest rate, **as a decimal**
      - **t** = time, **in years**
      :::

      :::example Lena borrows $2,000 at 6% simple interest per year for 3 years. How much interest does she pay?
      I match each number to a letter: p = 2,000, r = 0.06 and t = 3. I = 2,000 × 0.06 × 3 = **$360**. That is $120 a year for 3 years, which matches the warm-up.
      :::

      If you watch the video, listen for what the speaker does with the rate before multiplying.

      {{video}}

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ### Solving for the rate (r) or time (t)

      Sometimes you already know the interest **I** and need to find the missing interest rate **r** or time **t**. Because I = p × r × t, undo multiplying by dividing I by the product of the other two letters:

      - **Find the rate:** r = \\frac{I}{pt} (remember to convert the decimal r to a percent!)
      - **Find the time:** t = \\frac{I}{pr}

      :::example Solve for r and solve for t
      - **Find r:** A $1,200 deposit earns $108 in simple interest over 3 years. First multiply p × t = 1,200 × 3 = 3,600. Then r = 108 ÷ 3,600 = 0.03 = **3%** per year. Check: 1,200 × 0.03 × 3 = $108.
      - **Find t:** How long does it take $800 at 5% simple interest to earn $100? One year of interest is p × r = 800 × 0.05 = $40. Then t = 100 ÷ 40 = **2.5 years**.
      :::

      > [!warn] Calculator parentheses for I ÷ (pt) or I ÷ (pr)
      > On a calculator, wrap the denominator in parentheses — type **108 ÷ (1200 × 3)**, not 108 ÷ 1200 × 3 — so it divides by the whole product.

      {{check:11}}

      {{check:12}}

      ## Total amount

      The **total amount** is everything paid back, or everything in the account at the end: the principal plus the interest. You need it to plan a budget, because a lender expects the whole amount, not just the extra.

      In the example: 2,000 + 360 = **$2,360**.

      {{check:7}}

      {{check:5}}

      {{check:8}}

      ## Time in years

      In the formula, **time** means the number of **years**, because the rate r is a yearly rate. A month is one twelfth of a year, so you divide the number of months by 12 to write it in years.

      > [!warn] Time must be in years
      > 18 months = \\frac{18}{12} = **1.5 years**. 9 months = 0.75 years.

      {{check:9}}

      {{check:4}}

      {{check:10}}

      {{check:13}}

      {{check:1}}

      ## Which loan costs less?

      Now return to the two loans from the start. Check your guess.

      {{check:6}}
    `,
    checks: [
      { type: 'fill', skill: inFind, stem: 'Find the simple interest on $5,000 at 4% per year for 2 years.', prefix: '$', answer: [400],
        hint: 'Write 4% as a decimal, then multiply p × r × t.',
        explain: 'I = 5,000 × 0.04 × 2 = **$400**.' },
      { type: 'mc', skill: inTime, stem: 'Marco borrows $1,200 at 5% simple interest for 18 months. What is the **total** he must repay?', choices: ['$90', '$1,290', '$1,308', '$2,280'], answer: 1,
        hint: 'Change 18 months to years first. Then add the interest to the principal.',
        coach: ['That is the interest. What does the total include?', null, 'Did you use 1.8 years? How many months are in a year?', 'Did you use 18 as the number of years?'],
        explain: 't = 18/12 = 1.5 years. I = 1,200 × 0.05 × 1.5 = 90. Total = **$1,290**.' },
      { type: 'fill', skill: inFind, stem: 'Find the interest on $3,000 at 5% for 2 years. I = 3,000 × [[0]] × 2. What is the rate as a decimal?', answer: [0.05],
        hint: 'Move the decimal point in 5% two places left.',
        explain: 'r = **0.05**. I = 3,000 × 0.05 × 2 = $300.' },
      { type: 'mc', skill: inFind, stem: 'Ty finds the interest on $1,000 at 6% for 2 years as 1,000 × 6 × 2 = $12,000. What went wrong?',
        choices: ['He used 6 instead of 0.06. The interest is $120.', 'He should add: 1,000 + 6 + 2.', 'Nothing. The interest is $12,000.'], answer: 0,
        hint: 'Could interest on a $1,000 loan be twelve times the loan?',
        coach: [null, 'Adding dollars, percent and years doesn’t give dollars. What does the formula do?', 'That is 12 times the amount borrowed. Is that reasonable for 2 years at 6%?'],
        explain: 'Write the rate as a decimal: I = 1,000 × 0.06 × 2 = **$120**.' },
      { type: 'fill', skill: inTime, stem: 'Write 30 months in years.', suffix: 'years', answer: [2.5],
        hint: 'Divide by 12.',
        explain: '30 ÷ 12 = **2.5 years**.' },
      { type: 'fill', skill: inTotal, stem: 'You save $2,500 at 3% simple interest for 4 years. How much is in the account at the end?', prefix: '$', answer: [2800],
        hint: 'Find the interest, then add it to the principal.',
        explain: 'I = 2,500 × 0.03 × 4 = $300. Total = 2,500 + 300 = **$2,800**.' },
      { type: 'mc', skill: inTime, stem: 'You can borrow $1,500 at 5% for 3 years or at 8% for 18 months. Which loan costs less interest?',
        choices: ['5% for 3 years: $225', '8% for 18 months: $180', '8% for 18 months: $2,160', 'They cost the same.'], answer: 1, reflect: 'Did your first guess match? What made the difference?',
        hint: 'Find the interest on each loan. Write 18 months in years.',
        coach: ['$225 is right for that loan. What does the other loan cost?', null, 'Did you use 18 as the number of years?', 'Find each interest amount. Are they equal?'],
        explain: 'Loan 1: 1,500 × 0.05 × 3 = $225. Loan 2: 1,500 × 0.08 × 1.5 = **$180**. The higher rate costs less because the loan is shorter.' },
      { type: 'fill', skill: inTotal, stem: 'You borrow $4,000 and owe $480 in interest. How much do you repay in all?', prefix: '$', answer: [4480],
        hint: 'The total is the amount borrowed plus the interest.',
        explain: '4,000 + 480 = **$4,480**.' },
      { type: 'mc', skill: inTotal, stem: 'Ivy saves $1,500 at 4% simple interest for 2 years. She says the account will hold $120 at the end. What went wrong?',
        choices: ['She should multiply: 1,500 × 120.', 'Nothing. The account holds $120.', '$120 is the interest. The account holds $1,500 + $120 = $1,620.'], answer: 2,
        hint: 'What happens to the $1,500 she put in?',
        coach: ['That multiplies two dollar amounts. What happens to the money she deposited?', 'Her own $1,500 is still in the account. What does the $120 add to?', null],
        explain: 'I = 1,500 × 0.04 × 2 = $120 is only the interest. Her deposit stays in the account, so the balance is 1,500 + 120 = **$1,620**.' },
      { type: 'fill', skill: inTime, stem: 'A loan lasts 15 months. Write the time in years: 15 ÷ 12 = [[0]]', suffix: 'years', answer: [1.25],
        hint: 'How many months are in one year?',
        explain: '15 ÷ 12 = **1.25 years**: one full year plus 3 months, which is a quarter of a year.' },
      { type: 'mc', skill: inTime, stem: 'To find the interest on $600 at 5% for 6 months, Ana uses t = 6 and gets $180. What went wrong?',
        choices: ['Nothing. The interest is $180.', 'Six months is half a year, so t = 0.5 and the interest is $15.', 'She should use t = 0.6, so the interest is $18.'], answer: 1,
        hint: 'Is t measured in months or years?',
        coach: ['That treats 6 months as 6 years. How many years is 6 months?', null, 'A year has 12 months, not 10. What is 6 ÷ 12?'],
        explain: 'Time must be in years: t = 6 ÷ 12 = 0.5. I = 600 × 0.05 × 0.5 = **$15**.' },
      { type: 'mc', skill: inFind, stem: 'Maya deposits $2,500 and earns $400 in simple interest over 4 years. Which expression gives the annual interest rate `r` as a decimal?',
        choices: ['(2,500 × 4) ÷ 400', '400 ÷ 2,500 × 4', '400 ÷ (2,500 × 4)', '400 × 2,500 ÷ 4'], answer: 2,
        hint: 'Use r = I ÷ (p × t) and keep parentheses around p × t.',
        coach: ['That flips the fraction and puts `p × t` on top instead of `I`.',
          'Without parentheses, `400 ÷ 2,500 × 4` multiplies by 4 at the end instead of dividing by `2,500 × 4`.', null,
          'Multiplying $400 by $2,500 does not isolate `r`. Divide `I` by `(p × t)`.'],
        explain: 'r = I ÷ (pt) = **400 ÷ (2,500 × 4)** (= 0.04, or 4%).' },
      { type: 'fill', skill: inFind, stem: 'How many years will it take $1,500 at 4% simple interest to earn $270 in interest?',
        suffix: 'years', answer: [4.5], hint: 'Find one year of interest (`1,500 × 0.04`), then divide $270 by that yearly amount.',
        explain: 't = I ÷ (pr) = 270 ÷ (1,500 × 0.04) = 270 ÷ 60 = **4.5 years**.' },
      { type: 'mc', skill: inTime, stem: 'Which expression gives the **total amount** owed on a $3,200 loan at 6.5% simple interest for 9 months?',
        choices: ['3,200 × 0.065 × 9', '3,200 + 3,200 × 0.065 × (9 ÷ 12)', '3,200 + 3,200 × 6.5 × 0.75', '3,200 × 0.065 × (9 ÷ 12)'], answer: 1,
        hint: 'Convert 9 months to years (`9 ÷ 12`), convert 6.5% to `0.065`, and remember total = principal + interest.',
        coach: ['That uses 9 years instead of 9 months and omits the $3,200 principal.', null,
          'Remember to convert 6.5% to the decimal 0.065.',
          'That finds only the interest; the question asks for the total amount owed.'],
        explain: 'Total = principal + prt = **3,200 + 3,200 × 0.065 × (9 ÷ 12)** (= $3,356).' }
    ],
    keyPoints: ['I = prt is on the formula sheet.', 'Write the rate as a decimal.', 'Write the time in years: months ÷ 12.', 'Total = principal + interest.'],
    quiz: [
      { type: 'fill', skill: inFind, followUp: true, stem: 'How much interest does $800 earn in 5 years at 3% simple interest?', prefix: '$', answer: [120],
        hint: 'Multiply p × r × t with the rate as a decimal.',
        explain: '800 × 0.03 × 5 = **$120**.' },
      { type: 'mc', skill: inTime, followUp: true, stem: 'A $3,500 loan has 7% simple interest per year. How much interest is owed after 6 months?', choices: ['$122.50', '$245', '$1,470', '$147'], answer: 0,
        hint: 'What fraction of a year is 6 months?',
        coach: [null, 'That is a full year of interest. What fraction of a year is 6 months?', 'Did you use 6 as the number of years?', 'Did you use 0.6 years? How many months are in a year?'],
        explain: 't = 0.5. I = 3,500 × 0.07 × 0.5 = **$122.50**.' },
      { type: 'fill', skill: inFind, stem: 'Nia earned $90 of interest on $1,500 in 2 years. What was the annual interest rate?', answer: ['3%', 3, 0.03], suffix: '%',
        hint: 'Find the interest for one year, then compare it with $1,500.',
        explain: 'r = I ÷ (pt) = 90 ÷ (1,500 × 2) = 0.03 = **3%**.' },
      { type: 'mc', skill: inFind, stem: 'Which loan has the **least** interest?', choices: ['$1,000 at 10% for 2 years', '$2,000 at 4% for 2 years', '$1,500 at 5% for 3 years', '$4,000 at 2% for 1 year'], answer: 3,
        hint: 'Find I = prt for each loan.',
        coach: ['The smallest loan isn’t always the cheapest. What is 1,000 × 0.10 × 2?', 'That loan costs $160. Is any loan cheaper?', 'Three years adds up. What is 1,500 × 0.05 × 3?', null],
        explain: 'Interest: $200, $160, $225, **$80**.' },
      { type: 'mc', skill: inTotal, followUp: true, stem: 'A $10,000 car loan has 6% simple interest for 4 years. What is the total amount paid?', choices: ['$2,400', '$10,600', '$12,400', '$16,000'], answer: 2,
        hint: 'Find the interest, then add the principal.',
        coach: ['That is the interest. What does the total include?', 'That adds one year of interest. How many years does the loan last?', null, 'That adds $6,000 of interest. Recheck 10,000 × 0.06 × 4.'],
        explain: 'I = 10,000 × 0.06 × 4 = 2,400. Total = **$12,400**.' },
      { type: 'fill', skill: inFind, stem: 'How many years does it take $600 to earn $144 at 6% simple interest?', answer: [4], suffix: 'years',
        hint: 'How much interest does $600 earn in one year?',
        explain: 't = I ÷ (pr) = 144 ÷ (600 × 0.06) = 144 ÷ 36 = **4 years**.' },
      { type: 'fill', skill: inFind, stem: 'A $4,000 savings bond earns $360 in simple interest over 18 months (1.5 years). What is the annual interest rate?',
        suffix: '%', answer: ['6%', 6, 0.06], hint: 'Use r = I ÷ (pt), then change the decimal to a percent.',
        explain: 'r = 360 ÷ (4,000 × 1.5) = 360 ÷ 6,000 = 0.06 = **6%**.' },
      { type: 'mc', skill: inTotal, stem: 'Which expression represents the **total balance** after 3 years when $2,400 is invested at 4.5% simple interest?',
        choices: ['2,400 × 0.045 × 3', '2,400 + 2,400 × 4.5 × 3', '2,400 × (1 + 0.045)', '2,400 + 2,400 × 0.045 × 3'], answer: 3,
        hint: 'Total balance adds the principal ($2,400) and the 3-year interest (prt).',
        coach: ['That finds only the interest, not the total balance.',
          'Convert 4.5% to the decimal 0.045 before multiplying.',
          'That includes only 1 year of interest instead of 3 years.', null],
        explain: 'Total balance = principal + prt = **2,400 + 2,400 × 0.045 × 3** (= $2,724).' }
    ],
    recall: [
      { type: 'fill', skill: inFind, stem: 'Find the simple interest on $4,200 at 5% for 3 years.', prefix: '$', answer: [630],
        hint: 'p × r × t, with r = 0.05.',
        explain: '4,200 × 0.05 × 3 = **$630**.' },
      { type: 'fill', skill: inFind, stem: 'A $900 deposit earns 2% simple interest a year. How much interest does it earn in 6 years?', prefix: '$', answer: [108],
        hint: 'Find one year’s interest first.',
        explain: '900 × 0.02 = $18 a year. 18 × 6 = **$108**.' },
      { type: 'fill', skill: inTotal, stem: 'A $6,000 loan has 4% simple interest for 5 years. What is the total repaid?', prefix: '$', answer: [7200],
        hint: 'Add the interest to the amount borrowed.',
        explain: 'I = 6,000 × 0.04 × 5 = $1,200. Total = **$7,200**.' },
      { type: 'fill', skill: inTotal, stem: 'You deposit $1,800 at 2.5% simple interest for 2 years. What is the balance at the end?', prefix: '$', answer: [1890],
        hint: 'Find the interest with r = 0.025, then add.',
        explain: 'I = 1,800 × 0.025 × 2 = $90. Balance = **$1,890**.' },
      { type: 'fill', skill: inTime, stem: 'Find the simple interest on $2,400 at 5% for 9 months.', prefix: '$', answer: [90],
        hint: '9 months is what part of a year?',
        explain: 't = 9 ÷ 12 = 0.75. I = 2,400 × 0.05 × 0.75 = **$90**.' },
      { type: 'fill', skill: inTime, stem: 'Write 42 months in years.', suffix: 'years', answer: [3.5],
        hint: 'Divide by 12.',
        explain: '42 ÷ 12 = **3.5 years**.' },
      { type: 'fill', skill: inFind, stem: 'A $2,000 loan collects $350 in simple interest over 3.5 years. What is the annual interest rate?',
        suffix: '%', answer: ['5%', 5, 0.05], hint: 'Divide $350 by (2,000 × 3.5), then convert to a percent.',
        explain: 'r = 350 ÷ (2,000 × 3.5) = 350 ÷ 7,000 = 0.05 = **5%**.' },
      { type: 'fill', skill: inFind, stem: 'How many years does it take $1,250 at 6% simple interest to earn $300 in interest?',
        suffix: 'years', answer: [4], hint: 'Find one year of interest (`1,250 × 0.06`) and divide $300 by it.',
        explain: 't = 300 ÷ (1,250 × 0.06) = 300 ÷ 75 = **4 years**.' }
    ]
  });
})();
