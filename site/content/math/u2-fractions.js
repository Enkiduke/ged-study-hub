/* Math Unit 2: Decimals and Fractions */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  const decLine = F.fig(F.numberLine({ min: 0.5, max: 0.7, step: 0.01, labelEvery: 0.05, width: 520, fmt: function (v) { return v.toFixed(2); }, label: '0.58 and 0.6 on a number line',
    points: [{ v: 0.58, label: '0.58', color: '#ea580c', below: true }, { v: 0.6, label: '0.6 = 0.60', color: '#15803d' }] }),
    '0.6 is farther right than 0.58, so it is larger.');

  const decPlotExample = F.fig(F.numberLine({ min: 1.2, max: 1.5, step: 0.01, labelEvery: 0.1, width: 520, fmt: function (v) { return v.toFixed(1); }, label: 'Number line from 1.2 to 1.5 with ten spaces per tenth and points at 1.24, 1.30 and 1.45',
    points: [{ v: 1.24, label: '1.24', color: '#ea580c' }, { v: 1.3, label: '1.30', color: '#2563eb' }, { v: 1.45, label: '1.45', color: '#15803d' }] }),
    'Ten equal spaces divide each tenth into hundredths: 1.24 sits 4 spaces past 1.2, and 1.45 sits halfway between 1.4 and 1.5.');

  const decCheckLine = F.fig(F.numberLine({ min: 2.0, max: 2.3, step: 0.01, labelEvery: 0.1, width: 520, fmt: function (v) { return v.toFixed(1); }, label: 'Number line from 2.0 to 2.3 with 10 equal spaces between each tenth; point A is 4 ticks right of 2.1',
    points: [{ v: 2.14, label: 'A', color: '#2563eb' }] }),
    'Each tenth interval is divided into 10 equal spaces.');

  const decQuizLine = F.fig(F.numberLine({ min: 0.4, max: 0.7, step: 0.01, labelEvery: 0.1, width: 520, fmt: function (v) { return v.toFixed(1); }, label: 'Number line from 0.4 to 0.7 with 10 equal spaces between each tenth; point P is 7 ticks right of 0.5',
    points: [{ v: 0.57, label: 'P', color: '#ea580c' }] }),
    'Each tenth interval is divided into 10 equal spaces.');

  const decRecallLine = F.fig(F.numberLine({ min: 3.1, max: 3.4, step: 0.01, labelEvery: 0.1, width: 520, fmt: function (v) { return v.toFixed(1); }, label: 'Number line from 3.1 to 3.4 with 10 equal spaces between each tenth; point K is 8 ticks right of 3.2',
    points: [{ v: 3.28, label: 'K', color: '#15803d' }] }),
    'Each tenth interval is divided into 10 equal spaces.');

  const fracPlotExample = F.fig(F.numberLine({ min: 0, max: 3, step: 0.25, labelEvery: 1, width: 520, label: 'Number line from 0 to 3 split into fourths with points at 3/4 and 2 1/4',
    points: [{ v: 0.75, label: '3/4', color: '#2563eb' }, { v: 2.25, label: '2 1/4 = 9/4', color: '#15803d' }] }),
    'Count the <strong>4 equal spaces</strong> between 0 and 1 (denominator = 4). Three spaces past 0 is 3/4; one fourth past 2 is 2¼ (or 9/4).');

  const fracCheckLine1 = F.fig(F.numberLine({ min: 0, max: 3, step: 0.25, labelEvery: 1, width: 520, label: 'Number line from 0 to 3 divided into 4 equal spaces per whole unit; point A is 3 spaces past 1',
    points: [{ v: 1.75, label: 'A', color: '#2563eb' }] }),
    'Each whole interval is split into equal spaces.');

  const fracCheckLine2 = F.fig(F.numberLine({ min: 0, max: 1, step: 0.2, labelEvery: 1, width: 460, label: 'Number line from 0 to 1 divided into 5 equal spaces; point B is 3 spaces past 0',
    points: [{ v: 0.6, label: 'B', color: '#ea580c' }] }),
    'Count the equal spaces between 0 and 1.');

  const fracQuizLine = F.fig(F.numberLine({ min: 0, max: 3, step: 0.125, labelEvery: 1, width: 520, label: 'Number line from 0 to 3 divided into 8 equal spaces per whole unit; point P is 3 spaces past 2',
    points: [{ v: 2.375, label: 'P', color: '#15803d' }] }),
    'Each whole interval is split into equal spaces.');

  const fracRecallLine = F.fig(F.numberLine({ min: 0, max: 2, step: 0.2, labelEvery: 1, width: 480, label: 'Number line from 0 to 2 divided into 5 equal spaces per whole unit; point R is 4 spaces past 0',
    points: [{ v: 0.8, label: 'R', color: '#2563eb' }] }),
    'Each whole interval is split into equal spaces.');

  const equivBars = F.fig(F.fractionBars({ label: 'One half, two fourths and five tenths are the same length', guide: 0.5,
    rows: [{ parts: 2, shaded: 1, label: '1/2' }, { parts: 4, shaded: 2, label: '2/4' }, { parts: 10, shaded: 5, label: '5/10' }] }),
    'Same length shaded, so they are <strong>equal</strong>. The pieces are smaller, but there are more of them.');

  const compareBars = F.fig(F.fractionBars({ label: 'Two thirds compared with three fourths, also shown in twelfths',
    rows: [{ parts: 3, shaded: 2, label: '2/3', color: '#2563eb' }, { parts: 4, shaded: 3, label: '3/4', color: '#ea580c' },
      { parts: 12, shaded: 8, label: '8/12', color: '#2563eb' }, { parts: 12, shaded: 9, label: '9/12', color: '#ea580c' }] }),
    '3/4 reaches farther than 2/3. In twelfths you can compare the counts directly: 9/12 &gt; 8/12.');

  const mixedPies = F.fig(F.fractionCircle(4, 4) + ' ' + F.fractionCircle(4, 4) + ' ' + F.fractionCircle(4, 3),
    '2¾ is 2 whole circles and ¾ of another. Count the shaded fourths: 4 + 4 + 3 = <strong>11 fourths</strong> = 11/4.');

  const mulArea = (function () {
    const cw = 46, ch = 38, x0 = 60, y0 = 34;
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      const inC = c < 3, inR = r < 2;
      s += '<rect x="' + (x0 + c * cw) + '" y="' + (y0 + r * ch) + '" width="' + cw + '" height="' + ch + '" fill="' + (inC && inR ? '#7c3aed' : inC ? '#bfdbfe' : inR ? '#fed7aa' : '#fff') + '" fill-opacity="' + (inC && inR ? '.8' : '1') + '" stroke="#1e3a8a" stroke-width="1.4"/>';
    }
    s += F.text(x0 + 1.5 * cw, 22, '3/5 of the columns', { size: 12, anchor: 'middle', weight: 700, color: '#2563eb' });
    s += F.text(x0 - 8, y0 + ch + 5, '2/3', { size: 13, anchor: 'end', weight: 700, color: '#ea580c' });
    s += F.text(x0 - 8, y0 + ch + 20, 'of rows', { size: 11, anchor: 'end', color: '#ea580c' });
    return F.fig(F.svg(310, 150, 'Area model: 2/3 of 3/5 is 6 of 15 squares', s), 'The purple overlap is 2/3 of 3/5: <strong>6</strong> of the 15 squares, so 6/15 = 2/5.');
  })();

  const addBars = F.fig(F.fractionBars({ label: 'Two thirds and one fourth, each rewritten in twelfths',
    rows: [{ parts: 3, shaded: 2, label: '2/3', color: '#2563eb' }, { parts: 4, shaded: 1, label: '1/4', color: '#ea580c' },
      { parts: 12, shaded: 8, label: '8/12', color: '#2563eb' }, { parts: 12, shaded: 3, label: '3/12', color: '#ea580c' }] }),
    'Thirds and fourths don’t match, but both can be cut into twelfths. Then the counts add: 8 twelfths + 3 twelfths = <strong>11 twelfths</strong>.');

  const divBars =F.fig(F.fractionBars({ label: 'Six eighths fit in three fourths', guide: 0.75,
    rows: [{ parts: 4, shaded: 3, label: '3/4', color: '#2563eb' }, { parts: 8, shaded: 6, label: '1/8s', color: '#ea580c', numbered: true }] }),
    'Count the eighths that fit in 3/4: <strong>6</strong>. So 3/4 ÷ 1/8 = 6.');

  const grid45 = F.fig(F.hundredGrid(45), '45% = 45 of 100 squares = 45/100 = 0.45');

  const dcCompare = 'Compare and round decimals';
  const dcAdd = 'Add and subtract decimals';
  const dcMult = 'Multiply and divide decimals';

  L({
    id: 'm-decimals',
    guided: true,
    objectives: ['Compare and round decimals', 'Add, subtract, multiply and divide decimals', 'Solve money problems'],
    examples: {
      [dcCompare]: 'Comparing decimals',
      [dcAdd]: 'Adding and subtracting',
      [dcMult]: 'Multiplying'
    },
    body: `
      **Quick check** · Write 3 dimes and 4 pennies as a dollar amount.

      :::solution Check your amount
      A dime is one tenth of a dollar and a penny is one hundredth. 3 tenths and 4 hundredths make **$0.34**.
      :::

      Two bags of coffee cost the same. One holds **0.6 kg** and the other holds **0.58 kg**. Which gives you more coffee? Decide before reading on, and keep your answer in mind.

      A **decimal** is a number that uses a decimal point to show parts of a whole. Prices, weights, gas pumps and pay stubs all use them. This lesson shows how to read and compare decimals, then add, subtract, multiply and divide them so you can check a receipt or a budget.

      ## Decimal place value

      **Place value** is what a digit is worth because of where it sits. To the left of the decimal point you count whole ones. To the right, each place counts a smaller part of one: first **tenths**, then **hundredths**, then **thousandths**. Each step to the right makes a digit worth one tenth as much. Money follows the same pattern: a dime is a tenth of a dollar and a penny is a hundredth.

      | Ones | . | Tenths | Hundredths | Thousandths |
      |:-:|:-:|:-:|:-:|:-:|
      | 4 | . | 2 | 7 | 5 |

      4.275 is “four and two hundred seventy-five thousandths.”

      A zero at the end of a decimal changes nothing. 0.6 is 6 tenths and 0.60 is 60 hundredths, the same amount, just as 6 dimes and 60 pennies are both 60 cents. You’ll use that idea in the next section.

      ## Comparing decimals

      To **compare** two numbers is to decide which is larger, or whether they are equal. With decimals, the number of digits can fool you, so you need a way to count both numbers in the same-sized parts.

      :::example Which is more money, $0.5 or $0.45?
      As a price, 0.5 of a dollar is **$0.50**, or fifty cents. $0.45 is forty-five cents. Fifty cents is more, so 0.5 is larger, even though 45 looks bigger than 5.
      :::

      That is the method. **Line up the decimal points and fill in zeros so both numbers have the same number of places.** Then compare them like whole numbers.

      Now go back to the coffee. Which bag holds more?

      :::solution Check your coffee decision
      Write 0.6 kg as **0.60 kg**. 60 hundredths is more than 58 hundredths, so **the 0.6 kg bag holds more coffee**. If you picked 0.58 kg because 58 is bigger than 6, you compared parts of different sizes.

      ${decLine}
      :::

      > [!warn] More digits ≠ bigger
      > 0.125 is *smaller* than 0.2, even though it has more digits.

      {{check:2}}

      {{check:0}}

      ### Reading and plotting decimals on a number line

      A **decimal number line** works like a metric ruler: each interval is split into 10 equal spaces so you can read or plot values visually. Count how many equal spaces sit between two labeled ticks to find the size of each step: if 10 spaces lie between 1.2 and 1.3, each tick adds **0.01** (one hundredth).

      ${decPlotExample}

      {{check:14}}

      ### Rounding decimals

      **Rounding** replaces an exact number with a nearby, simpler one that is close enough for the job. Stores and banks round money to the nearest cent, which is the hundredths place. Rounding a decimal works the same way as rounding a whole number.

      :::example A pump shows $3.487 per gallon. What is that to the nearest cent?
      Cents are hundredths, so I find the 8 in the hundredths place. The price sits between $3.48 and $3.49. The next digit to the right is 7, which is 5 or more, so the price is past halfway. I round up to **$3.49**. I drop the digits after the hundredths place, because zeros at the end of a decimal add nothing.
      :::

      Find the place you are rounding to, then look one place right: 0–4 keeps the digit and 5–9 adds one. Drop the digits after the rounding place.

      {{check:3}}

      {{check:13}}

      ## Adding and subtracting

      **Adding** combines amounts into a total. **Subtracting** finds a difference or what is left. You add like to like: dollars to dollars, dimes to dimes and pennies to pennies. You wouldn’t add 50 cents to 3 dollars and call it 53 of anything.

      That is why you **line up the decimal points**. Then every tenth sits over a tenth and every hundredth over a hundredth. Add zeros if needed so the columns are full. Then add or subtract like whole numbers and bring the point straight down.

      :::example A $12.50 shirt and $3.75 socks
      I line up the points, as in the layout below. 0 + 5 = 5 hundredths. 5 + 7 = 12 tenths, so I write 2 and carry 1 to the ones. The total is **$16.25**. That’s close to my estimate of $13 + $4 = $17.

      If I pay with a $20 bill, I write it as $20.00 so the cents columns have digits to borrow from. $20.00 − $16.25 = **$3.75** in change. Adding $3.75 back to $16.25 returns $20.00.
      :::

      <pre class="figure" style="font-size:1.1rem;text-align:left;display:inline-block;padding:8px 18px;background:var(--panel);border-radius:8px">  12.50
    + 3.75
    ------
     16.25</pre>

      {{check:8}}

      {{check:4}}

      {{check:9}}

      ## Multiplying

      **Multiplying** finds the total of equal groups, such as 12 gallons at $3.49 each. The numbers you multiply are called **factors**. With decimals, the digits multiply just as whole numbers do. The only question is where the decimal point goes, and a pattern shows why.

      | Problem | Digits | Answer |
      |---|:-:|:-:|
      | 24 × 15 | 360 | 360 |
      | 2.4 × 15 | 360 | 36.0 |
      | 2.4 × 1.5 | 360 | 3.60 |
      | 2.4 × 0.15 | 360 | 0.360 |

      Each time a factor gains a decimal place, it becomes 10 times smaller, so the answer becomes 10 times smaller and its point moves one place left. That is why you can multiply as if there were no decimal points. Then **count** the total digits after the decimal points in both factors and put that many in the answer.

      :::example 2.4 × 0.15
      I multiply 24 × 15 = 360. The factors have 1 + 2 = **3** decimal places, so the answer is **0.360 = 0.36**. I check the size: 0.15 is a little more than a tenth, and a tenth of 2.4 is 0.24, so 0.36 is reasonable.
      :::

      {{check:10}}

      If you watch the video, listen for how the speaker decides where the decimal point goes.

      {{video}}

      {{check:1}}

      ### Where did this go off track?

      Before trusting a decimal count, check the size. Multiplying by a number less than 1 gives an answer smaller than the number you started with.

      {{check:5}}

      ## Dividing

      **Dividing** answers “How many of these fit into that?” or “How big is one equal share?” For example, how many 0.75-foot pieces can you cut from a board? The number you divide *by* is the **divisor**. Dividing by a whole number is familiar, so the plan is to turn a decimal divisor into a whole number without changing the answer.

      Think in money. 7.2 ÷ 0.08 asks how many 8-cent stamps you can buy with $7.20. In cents, that’s 720 ÷ 8. Changing dollars to cents multiplied **both** numbers by 100, and the number of stamps stayed the same.

      So if the divisor has a decimal, move its decimal point to the right until it is a whole number. Move the other number’s point the **same number of places**.

      :::example 7.2 ÷ 0.08
      I move both points 2 places: 720 ÷ 8 = **90**. That makes sense, since 0.08 is small and fits into 7.2 many times.
      :::

      {{check:11}}

      {{check:6}}

      {{check:12}}

      > [!warn] Part 1 has no calculator
      > The first 5 questions on the GED Math test allow **no calculator** (Part 1). Practice lining up decimal points, counting decimal places when multiplying, and shifting decimal points when dividing by hand so you are fluent without one. On Part 2, the calculator is unlocked — still estimate first so a misplaced decimal point stands out immediately.

      ## Will $50 cover the groceries?

      A **budget** is a limit on what you can spend. Checking one uses everything so far. Add the prices, compare the total with the limit and subtract to find what’s left. Estimate first so you know roughly what answer to expect.

      :::example Can $30 cover $8.95, $12.40 and $6.79?
      My estimate is $9 + $12 + $7 = $28. That’s close to $30, so I check exactly. Lined up, 8.95 + 12.40 + 6.79 = **$28.14**. Then $30.00 − $28.14 = **$1.86** left. It fits, but only just.
      :::

      {{check:7}}

      Look back at the coffee from the start. Writing 0.6 as 0.60 made the comparison fair, and the **0.6 kg bag** holds 0.02 kg (20 grams) more. Every skill in this lesson works the same way. Line up or count the places so you compare and combine same-sized parts, then check that the size of the answer makes sense.
    `,
    checks: [
      { type: 'mc', skill: dcCompare, stem: 'Which list is ordered from **least to greatest**?', choices: ['0.3, 0.25, 0.209', '0.209, 0.25, 0.3', '0.25, 0.209, 0.3', '0.3, 0.209, 0.25'], answer: 1,
        hint: 'Give every number three decimal places, then compare.',
        coach: ['That list goes from greatest to least. Which is smallest?', null, 'Write 0.25 as 0.250. Is it smaller than 0.209?', 'Is 0.3 the smallest? Write it as 0.300.'],
        explain: 'Write each with 3 digits: 0.300, 0.250, 0.209. From least to greatest: **0.209, 0.25, 0.3**.' },
      { type: 'fill', skill: dcMult, stem: 'Gas costs $3.49 per gallon. How much do 12 gallons cost?', prefix: '$', answer: [41.88],
        hint: 'Twelve gallons at the same price means multiply.',
        explain: '12 × 3.49 = **$41.88**.' },
      { type: 'mc', skill: dcCompare, stem: 'Which is larger, 0.7 or 0.65?', choices: ['0.65, because 65 is more than 7', '0.7, because 0.70 is more than 0.65', 'They are equal.'], answer: 1,
        hint: 'Give 0.7 a second decimal place so both numbers count hundredths.',
        coach: ['Compare like units. How many hundredths is 0.7?', null, 'Write 0.7 as hundredths. Is it 65 hundredths?'],
        explain: '0.7 = **0.70**. 70 hundredths is more than 65 hundredths, so 0.7 is larger.' },
      { type: 'fill', skill: dcCompare, stem: 'Round 2.648 to the nearest hundredth.', answer: [2.65],
        hint: 'The 4 is in the hundredths place. Which digit is to its right?',
        explain: 'The 8 in the thousandths place rounds the 4 up: **2.65**.' },
      { type: 'fill', skill: dcAdd, stem: 'Add: 12.5 + 3.75 + 0.8', answer: [17.05],
        hint: 'Write each number with two decimal places and line up the points.',
        explain: '12.50 + 3.75 + 0.80 = **17.05**.' },
      { type: 'mc', skill: dcMult, stem: 'Marco multiplies 1.2 × 0.3 and gets 3.6. What went wrong?',
        choices: ['He counted only one decimal place. The answer is 0.36.', 'He should have added: 1.2 + 0.3 = 1.5.', 'Nothing. 3.6 is correct.', 'He should line up the points first: the answer is 36.'], answer: 0,
        hint: 'How many decimal places do the two factors have in total?',
        coach: [null, 'The question asks for a product. Which operation does × mean?', 'Multiplying by 0.3 is like taking about a third. Is 3.6 smaller than 1.2?', 'Lining up points is for adding. How do you place the point when multiplying?'],
        explain: '12 × 3 = 36. There are 1 + 1 = 2 decimal places, so the answer is **0.36**. Multiplying by a number less than 1 should make 1.2 smaller.' },
      { type: 'fill', skill: dcMult, stem: 'Divide: 4.5 ÷ 0.15', answer: [30],
        hint: 'Move both decimal points two places right.',
        explain: '4.5 ÷ 0.15 = 450 ÷ 15 = **30**.' },
      { type: 'mc', skill: dcAdd, stem: 'You have $50. Your groceries cost $12.89, $7.45 and $23.60. Is $50 enough?',
        choices: ['Yes, with $6.06 left.', 'Yes, with $7.06 left.', 'Yes, with $16.94 left.', 'No, you are $6.06 short.'], answer: 0, reflect: 'How could a quick estimate tell you that $50 is enough before you add exactly?',
        hint: 'Add the three prices with the points lined up, then subtract from $50.00.',
        coach: [null, 'Check your borrowing when you subtract 43.94 from 50.00.', 'Did you include all three prices?', 'Compare the total with $50. Is it over or under?'],
        explain: '12.89 + 7.45 + 23.60 = **$43.94**. $50.00 − $43.94 = **$6.06** left. An estimate of $13 + $7 + $24 = $44 shows it fits.' },
      { type: 'fill', skill: dcAdd, stem: 'You pay for a $6.85 lunch with a $10 bill. Write $10 as $10.00, line up the points and subtract. How much change do you get?', prefix: '$', answer: [3.15],
        hint: 'Borrow from the dollars to subtract the 5 hundredths and the 8 tenths.',
        explain: '10.00 − 6.85 = **$3.15**. Check: 6.85 + 3.15 = 10.00.' },
      { type: 'mc', skill: dcAdd, stem: 'Kim adds 4.5 + 2.25 by lining up the last digits on the right. She gets 2.70. What went wrong?',
        choices: ['She should have multiplied instead.', 'Lining up the last digits put 5 tenths under 5 hundredths. The sum is 6.75.', 'Nothing. 2.70 is correct.', 'She should have added only the whole numbers to get 6.'], answer: 1,
        hint: 'Is 2.70 even as large as 4.5? Where should the decimal points sit?',
        coach: ['The problem asks for a sum. Would multiplying fix the way the numbers are lined up?', null, 'Is 2.70 bigger than 4.5? Can a sum be smaller than one of the amounts you added?', 'The decimal parts count too. What do 0.5 and 0.25 add up to?'],
        explain: 'Line up the points: 4.50 + 2.25 = **6.75**. Lining up the last digits added parts of different sizes. A sum of positive numbers is never smaller than one of the amounts you added.' },
      { type: 'fill', skill: dcMult, stem: 'Multiply 3.2 × 0.4. The digits give 32 × 4 = 128. How many decimal places does the answer need?', suffix: 'places', answer: [2],
        hint: 'Count the digits after the decimal point in each factor.',
        explain: '3.2 has one decimal place and 0.4 has one, so the answer needs **2**: 1.28. Check: 0.4 is a little less than half, and a little less than half of 3.2 is about 1.3.' },
      { type: 'fill', skill: dcMult, stem: 'Divide 1.8 ÷ 0.06. Move both decimal points two places right. The new problem is 180 ÷ [[0]].', answer: [6],
        hint: 'Moving the point in 0.06 two places right gives which whole number?',
        explain: '0.06 becomes **6** and 1.8 becomes 180. 180 ÷ 6 = 30. Check: 30 × 0.06 = 1.8.' },
      { type: 'mc', skill: dcMult, stem: 'To find 4.8 ÷ 0.6, Rosa moves only the divisor’s decimal point and works out 4.8 ÷ 6 = 0.8. What went wrong?',
        choices: ['She changed only one number. Moving both points gives 48 ÷ 6 = 8.', 'Nothing. 0.8 is correct.', 'She should multiply instead: 4.8 × 0.6 = 2.88.'], answer: 0,
        hint: 'How many 60-cent items can you buy with $4.80?',
        coach: [null, 'How many 0.6s fit into 4.8? Could the answer be less than one?', 'The question asks how many 0.6s fit, which is division. What happens to both numbers when you change dollars to dimes?'],
        explain: 'Moving the divisor’s point one place multiplies it by 10, so 4.8 must be multiplied by 10 too: 48 ÷ 6 = **8**. Check: 8 × 0.6 = 4.8. Dividing by a number less than 1 should give an answer larger than 4.8.' },
      { type: 'mc', skill: dcCompare, stem: 'Lee rounds 5.96 to the nearest tenth and writes 5.10. What went wrong?',
        choices: ['Nothing. 5.10 is correct.', 'The 6 is close to 5, so Lee should have rounded down to 5.9.', 'Ten tenths make one whole, so Lee should carry to get 6.0.'], answer: 2,
        hint: 'Is 5.10 close to 5.96? Think about $5.96 rounded to the nearest dime.',
        coach: ['Compare 5.10 with 5.96. Is it anywhere near where you started?', 'Rounding up starts at 5. Is 6 in the 0–4 group or the 5–9 group?', null],
        explain: 'The 6 rounds the 9 up, and 10 tenths make one whole. 5.9 becomes **6.0**, or 6. Rounded to the nearest dime, $5.96 is $6.00, not $5.10.' },
      { type: 'fill', skill: dcCompare, stimulus: decCheckLine, contextInLesson: true, stem: 'What decimal does point A represent on the number line?', answer: [2.14],
        hint: 'There are 10 equal spaces between 2.1 and 2.2, so each tick adds 0.01. How many spaces past 2.1 is A?',
        explain: 'Each tick is 0.01. Point A sits 4 spaces to the right of 2.1, which is **2.14**.' }
    ],
    keyPoints: ['Line up decimal points to add, subtract or compare.', 'Add zeros so both numbers have the same number of decimal places before comparing.', 'When multiplying, count the total decimal places.', 'When dividing by a decimal, move both points the same number of places.'],
    quiz: [
      { type: 'fill', skill: dcCompare, followUp: true, stem: 'Round 14.386 to the nearest tenth.', answer: [14.4],
        hint: 'Which digit is in the tenths place? Look one place right of it.',
        explain: 'The tenths digit is 3. The next digit is 8 (5 or more), so round up: **14.4**.' },
      { type: 'mc', skill: dcAdd, followUp: true, stem: 'Ana buys items costing $4.29, $12.50 and $0.89. She pays with a $20 bill. How much change does she get?', choices: ['$2.32', '$3.32', '$2.68', '$17.68'], answer: 0,
        hint: 'Find the total cost first, then subtract it from $20.00.',
        coach: [null, 'Check the borrowing when you subtract 17.68 from 20.00. What is left in the ones place?', 'Check the cents. What is 100 − 68?', '$17.68 is what Ana spends. How much does she get back from $20?'],
        explain: 'Total: 4.29 + 12.50 + 0.89 = 17.68. Change: 20.00 − 17.68 = **$2.32**.' },
      { type: 'fill', skill: dcMult, followUp: true, stem: 'A board is 6.75 feet long. It is cut into pieces that are each 0.75 feet long. How many pieces are there?', answer: [9],
        hint: 'How many 0.75s fit into 6.75?',
        explain: '6.75 ÷ 0.75 = **9** pieces.' },
      { type: 'mc', skill: dcCompare, stem: 'Which is the greatest?', choices: ['0.09', '0.1', '0.089', '0.0999'], answer: 1,
        hint: 'Write each number with four decimal places.',
        coach: ['Write 0.09 as 0.0900 and 0.1 as 0.1000. Which is larger?', null, 'More digits doesn’t mean larger. Compare 0.0890 with 0.1000.', '0.0999 has the most nines, but how many tenths does it have?'],
        explain: 'With 4 places: 0.0900, **0.1000**, 0.0890, 0.0999. The greatest is **0.1**.' },
      { type: 'fill', skill: dcMult, stem: 'Multiply: 0.6 × 0.04', answer: [0.024],
        hint: 'Multiply 6 × 4, then count the decimal places in both factors.',
        explain: '6 × 4 = 24. Total decimal places: 1 + 2 = 3, so **0.024**.' },
      { type: 'mc', skill: dcAdd, stem: 'A runner ran 3.2 miles on Monday, 4.75 miles on Wednesday and 5.5 miles on Friday. How many more miles did she run on Friday than on Monday?', choices: ['1.25', '2.3', '2.75', '0.75'], answer: 1,
        hint: 'Which two days does the question compare?',
        coach: ['Recheck your subtraction. Line up the points and subtract 3.20 from 5.50.', null, 'Line up the points: 5.50 − 3.20. Which digits belong in the tenths column?', '0.75 is the gap between Wednesday and Friday. Which two days does the question compare?'],
        explain: '5.5 − 3.2 = **2.3 miles**. (Wednesday is extra information.)' },
      { type: 'fill', skill: dcCompare, stimulus: decQuizLine, stem: 'What decimal does point P represent on the number line?', answer: [0.57],
        hint: 'Count the spaces between 0.5 and 0.6 to find what each tick mark is worth.',
        explain: 'Ten spaces between 0.5 and 0.6 means each tick is 0.01. Seven ticks past 0.5 is **0.57**.' }
    ],
    recall: [
      { type: 'fill', skill: dcCompare, stem: 'Round 7.0951 to the nearest hundredth.', answer: [7.1],
        hint: 'The hundredths digit is 9. What happens when you add one to it?',
        explain: 'The 5 rounds the 9 up, which carries: 7.09 becomes **7.10**, or 7.1.' },
      { type: 'mc', skill: dcCompare, stem: 'Which measurement is the smallest?', choices: ['2.05 cm', '2.5 cm', '2.005 cm', '2.15 cm'], answer: 2,
        hint: 'Write every number with three decimal places.',
        explain: '2.050, 2.500, **2.005**, 2.150. The smallest is 2.005 cm.' },
      { type: 'fill', skill: dcAdd, stem: 'A bill for $68.40 is reduced by a $12.75 credit. What is the new amount?', prefix: '$', answer: [55.65],
        hint: 'Line up the decimal points and subtract.',
        explain: '68.40 − 12.75 = **$55.65**.' },
      { type: 'fill', skill: dcAdd, stem: 'Three packages weigh 1.6 kg, 0.85 kg and 2.4 kg. What is the total weight?', suffix: 'kg', answer: [4.85],
        hint: 'Give each number two decimal places before adding.',
        explain: '1.60 + 0.85 + 2.40 = **4.85 kg**.' },
      { type: 'fill', skill: dcMult, stem: 'Fabric costs $4.25 a yard. How much do 3.5 yards cost?', prefix: '$', answer: [14.875, 14.88], tol: 0.006,
        hint: 'Multiply, then count the decimal places.',
        explain: '4.25 × 3.5 = 14.875, which rounds to **$14.88**.' },
      { type: 'fill', skill: dcMult, stem: 'A 2.4-liter jug fills cups that hold 0.3 liters. How many cups can it fill?', suffix: 'cups', answer: [8],
        hint: 'Move both decimal points one place right.',
        explain: '2.4 ÷ 0.3 = 24 ÷ 3 = **8 cups**.' },
      { type: 'fill', skill: dcCompare, stimulus: decRecallLine, stem: 'What decimal does point K represent on the number line?', answer: [3.28],
        hint: 'Count how many equal spaces divide 3.2 and 3.3, then count right from 3.2.',
        explain: 'Each tick mark is 0.01. Point K sits 8 spaces past 3.2 (or 2 spaces before 3.3), which is **3.28**.' }
    ]
  });

  const fbSimplify = 'Simplify and find equivalent fractions';
  const fbMixed = 'Convert mixed numbers and improper fractions';
  const fbCompare = 'Compare fractions';
  const fbMeaning = 'Read what a fraction means';

  L({
    id: 'm-fractions-basics',
    guided: true,
    objectives: ['Understand what a fraction means', 'Simplify fractions and find equivalent fractions', 'Convert between mixed numbers and improper fractions', 'Compare fractions'],
    examples: {
      [fbSimplify]: 'Simplifying (reducing)',
      [fbMixed]: 'Mixed numbers and improper fractions',
      [fbCompare]: 'Comparing fractions',
      [fbMeaning]: 'What a fraction shows'
    },
    body: `
      **Quick check** · What is the largest number that divides evenly into both 8 and 12?

      :::solution Check the common factor
      Factors of 8: 1, 2, **4**, 8. Factors of 12: 1, 2, 3, **4**, 6, 12. The greatest common factor is **4**.
      :::

      You eat 2 slices of a pizza cut into 8 slices. A friend eats 1 slice of the same size pizza cut into 4 slices. Who ate more? Make a prediction and hold on to it.

      ## What a fraction shows

      A **fraction** names part of a whole. It’s how you say “three quarters of a tank” or “half the shift” with numbers. In \\frac{3}{4}, the bottom number (**denominator**) tells how many equal parts the whole is cut into. The top (**numerator**) tells how many parts you have.

      <div class="figure"><svg viewBox="0 0 260 60" width="260" role="img" aria-label="A bar cut into 4 parts with 3 shaded">
        <rect x="10" y="10" width="60" height="40" fill="#93c5fd" stroke="#1b2533"/><rect x="70" y="10" width="60" height="40" fill="#93c5fd" stroke="#1b2533"/>
        <rect x="130" y="10" width="60" height="40" fill="#93c5fd" stroke="#1b2533"/><rect x="190" y="10" width="60" height="40" fill="#fff" stroke="#1b2533"/>
      </svg><div class="fig-cap"><span class="frac"><span class="num">3</span><span class="den">4</span></span>: 3 of 4 equal parts are shaded</div></div>

      The parts must be equal in size. A pizza cut into 8 uneven slices isn’t cut into eighths.

      {{check:7}}

      ## Equivalent fractions

      **Equivalent** fractions name the same amount with different numbers, the way “half an hour” and “30 minutes” name the same time. Spotting them lets you compare shares that were cut differently, which is exactly the pizza question.

      Look at the bars before reading the rule. Each bar is the same length.

      ${equivBars}

      Cutting each half into 2 pieces gives 4 pieces, and the shaded half becomes 2 of them. There are twice as many pieces, each half the size, so the amount stays the same. That is why you can **multiply or divide the top and bottom by the same number** without changing the value: \\frac{1}{2} = \\frac{2}{4} = \\frac{5}{10}.

      Now decide about the pizza. Is \\frac{2}{8} the same amount as \\frac{1}{4}?

      :::solution Who ate more pizza?
      Your share is \\frac{2}{8}. I divide the top and bottom by 2 and get \\frac{1}{4}, which is your friend’s share. You **ate the same amount**. Your slices were smaller, but you had twice as many.
      :::

      {{check:2}}

      {{check:8}}

      ## Simplifying (reducing)

      To **simplify**, or reduce, a fraction is to write an equivalent fraction using the smallest possible numbers. It’s the same amount said more plainly, like “half the class” instead of “14 of the 28 students.” GED answer choices are usually written this way.

      Simplifying is the equivalent-fraction rule run backward. Dividing the top and bottom by the same number joins small pieces back into bigger ones. To finish in one step, divide the top and bottom by their **GCF**, the greatest common factor from the quick check. It’s the largest number that divides evenly into both.

      :::example Simplify \\frac{18}{24}.
      I want the largest number that divides both. The GCF of 18 and 24 is 6. 18 ÷ 6 = 3 and 24 ÷ 6 = 4, so \\frac{18}{24} = **\\frac{3}{4}**. 3 and 4 share no factor except 1, so I’m done.
      :::

      > [!tip] GED answer choices are usually simplified
      > If your answer isn’t in the choices, try simplifying it.

      {{check:9}}

      {{check:0}}

      {{check:10}}

      If you watch the video, listen for how the speaker checks that a fraction is fully simplified.

      {{video}}

      ## Mixed numbers and improper fractions

      Amounts bigger than one whole come up all the time, such as 2¾ cups of flour or 1½ hours. You can write them two ways. A **mixed number** has a whole number and a fraction, like 2\\frac{3}{4}. An **improper fraction** has a top that is bigger than (or equal to) the bottom, like \\frac{11}{4}. Mixed numbers are easier to picture. Improper fractions are easier to calculate with, so you’ll switch between them.

      ${mixedPies}

      Each whole circle holds 4 fourths. Two wholes make 2 × 4 = 8 fourths, and 3 more make 11. That count is the rule. Going back, ask how many whole groups of 4 fit in 11.

      - **Mixed → improper:** multiply the whole number by the denominator, add the numerator, keep the denominator. 2\\frac{3}{4} = \\frac{2 × 4 + 3}{4} = \\frac{11}{4}
      - **Improper → mixed:** divide. 11 ÷ 4 = 2 remainder 3, so \\frac{11}{4} = 2\\frac{3}{4}

      {{check:3}}

      {{check:4}}

      {{check:11}}

      ### Fractions and mixed numbers on a number line

      A **number line** lets you read and plot fractions and mixed numbers by size. To find the denominator, **count the equal spaces between two consecutive whole numbers** — not the tick marks inside, which always give one fewer than the number of spaces! Then count the spaces from the whole number to the point to find the numerator.

      ${fracPlotExample}

      {{check:13}}

      {{check:14}}

      ## Comparing fractions

      To **compare** fractions is to decide which is larger. That’s how you know whether you have enough milk or which share is bigger. You can compare the numerators directly only when the pieces are the same size, so each method below makes the pieces match.

      ${compareBars}

      Thirds and fourths are different sizes, so you can’t compare 2 thirds with 3 fourths by their tops. Cut both into twelfths and the pieces match: 8 twelfths against 9 twelfths.

      Two reliable ways:

      1. **Common denominator:** rewrite both with the same bottom, then compare tops. \\frac{2}{3} = \\frac{8}{12} and \\frac{3}{4} = \\frac{9}{12}, so \\frac{3}{4} is larger.
      2. **Convert to decimals** with the calculator: 2 ÷ 3 ≈ 0.667 and 3 ÷ 4 = 0.75.

      {{check:12}}

      {{check:1}}

      ### Where did this go off track?

      {{check:5}}

      ## Is there enough milk?

      Now use comparing to make a decision. Having enough means having at least as much as the recipe asks for, so the question is which fraction is larger.

      {{check:6}}

      > [!warn] Part 1 has no calculator
      > Remember that the first 5 questions on the GED Math test allow **no calculator** (Part 1). Be ready to simplify fractions, switch between mixed numbers and improper fractions, compare fractions with common denominators, and read number lines without calculator help.

      Look back at the pizza from the start. \\frac{2}{8} and \\frac{1}{4} are equivalent, so you and your friend **ate the same amount**. Every method in this lesson rests on that idea. A fraction’s value depends on both how many pieces you have and how big they are, so make the pieces the same size before you compare or count.
    `,
    checks: [
      { type: 'fill', skill: fbSimplify, stem: 'Simplify \\frac{12}{30}. Type your answer as a fraction like 1/2.', answer: ['2/5'], exact: true,
        hint: 'Find the GCF of 12 and 30.',
        explain: 'GCF of 12 and 30 is 6. \\frac{12 ÷ 6}{30 ÷ 6} = **\\frac{2}{5}**.' },
      { type: 'mc', skill: fbCompare, stem: 'Which fraction is the **largest**?', choices: ['\\frac{3}{5}', '\\frac{5}{8}', '\\frac{2}{3}', '\\frac{7}{12}'], answer: 2,
        hint: 'Change each fraction to a decimal by dividing top by bottom.',
        coach: ['3 ÷ 5 = 0.6. Is any choice larger?', '5 ÷ 8 = 0.625. Check 2 ÷ 3.', null, 'A bigger denominator doesn’t mean a bigger fraction. What is 7 ÷ 12?'],
        explain: 'As decimals: 0.6, 0.625, **0.667**, 0.583. The largest is \\frac{2}{3}.' },
      { type: 'fill', skill: fbSimplify, stem: 'Fill in the missing numerator: \\frac{3}{4} = \\frac{?}{20}', answer: [15],
        hint: 'What did 4 get multiplied by to make 20? Do the same to the 3.',
        explain: '4 × 5 = 20, so 3 × 5 = **15**. \\frac{3}{4} = \\frac{15}{20}.' },
      { type: 'fill', skill: fbMixed, stem: 'Write 4\\frac{1}{3} as an improper fraction. The new numerator is 4 × 3 + 1 = [[0]].', answer: [13],
        hint: 'Multiply the whole number by the denominator, then add the numerator.',
        explain: '4 × 3 = 12 and 12 + 1 = **13**, so 4\\frac{1}{3} = \\frac{13}{3}.' },
      { type: 'mc', skill: fbMixed, stem: 'Write \\frac{17}{5} as a mixed number.', choices: ['3\\frac{2}{5}', '3\\frac{1}{5}', '4\\frac{2}{5}', '5\\frac{2}{3}'], answer: 0,
        hint: 'How many whole 5s fit in 17? What is left over?',
        coach: [null, 'Three 5s make 15. How many fifths are left from 17?', 'Four 5s make 20, which is more than 17.', 'Which number is the denominator? Divide 17 by it.'],
        explain: '17 ÷ 5 = 3 remainder 2, so \\frac{17}{5} = **3\\frac{2}{5}**.' },
      { type: 'mc', skill: fbCompare, stem: 'Jay says \\frac{3}{8} is greater than \\frac{1}{2} because 8 is greater than 2. What went wrong?',
        choices: ['A larger denominator means smaller pieces. \\frac{1}{2} = \\frac{4}{8}, which is more than \\frac{3}{8}.', 'Nothing. A larger denominator means a larger fraction.', 'He should compare the numerators only: 3 > 1.'], answer: 0,
        hint: 'Rewrite \\frac{1}{2} in eighths.',
        coach: [null, 'Would you rather have 1 of 2 slices or 1 of 8 slices of the same pizza?', 'Numerators can be compared only when the denominators match. Rewrite \\frac{1}{2} in eighths.'],
        explain: '\\frac{1}{2} = **\\frac{4}{8}**. 4 eighths is more than 3 eighths, so \\frac{1}{2} is larger.' },
      { type: 'mc', skill: fbCompare, stem: 'A recipe needs \\frac{2}{3} cup of milk. You have \\frac{5}{8} cup. Is that enough?',
        choices: ['Yes. \\frac{5}{8} is more than \\frac{2}{3}.', 'No. \\frac{5}{8} is less than \\frac{2}{3}.', 'They are exactly the same amount.', 'There is no way to tell.'], answer: 1, reflect: 'Which comparison method did you use, and why?',
        hint: 'Rewrite both fractions with a denominator of 24, or divide to get decimals.',
        coach: ['5 is more than 2, but the pieces differ in size. Try 24ths.', null, 'Rewrite both in 24ths. Are the numerators equal?', 'You can compare any two fractions with a common denominator. Try 24.'],
        explain: '\\frac{2}{3} = \\frac{16}{24} and \\frac{5}{8} = \\frac{15}{24}. You are **\\frac{1}{24} cup short**, though the difference is small.' },
      { type: 'fill', skill: fbMeaning, stem: 'A pan of lasagna is cut into 12 equal pieces. Your family eats 5 of them. What fraction of the pan is left? Type a fraction like 1/2.', answer: ['7/12'], exact: true,
        hint: 'The denominator counts all the equal pieces in the pan. How many pieces are still there?',
        explain: 'The pan has 12 equal pieces, so the denominator is 12. 12 − 5 = 7 pieces are left: **\\frac{7}{12}**.' },
      { type: 'fill', skill: fbSimplify, stem: 'A recipe calls for \\frac{2}{3} cup of oil. Your measuring cup is marked only in twelfths. How many twelfths do you need?', suffix: 'twelfths', answer: [8],
        hint: 'What do you multiply 3 by to get 12? Do the same to the top.',
        explain: '3 × 4 = 12, so multiply the top by 4 too: 2 × 4 = **8 twelfths**. \\frac{2}{3} = \\frac{8}{12}.' },
      { type: 'fill', skill: fbSimplify, stem: 'Simplify \\frac{16}{40}. The GCF of 16 and 40 is 8, and 16 ÷ 8 = 2. What is the new denominator?', answer: [5],
        hint: 'Divide the bottom by the same GCF.',
        explain: '40 ÷ 8 = **5**, so \\frac{16}{40} = \\frac{2}{5}. 2 and 5 share no factor except 1, so it is fully simplified.' },
      { type: 'mc', skill: fbSimplify, stem: 'Rae simplifies \\frac{30}{45} to \\frac{10}{15} and stops. What would you tell her?',
        choices: ['She is done. \\frac{10}{15} is in simplest form.', 'She should subtract 5 from the top and bottom to get \\frac{5}{10}.', '10 and 15 still share a factor of 5. The simplest form is \\frac{2}{3}.'], answer: 2,
        hint: 'Can the top and bottom of \\frac{10}{15} still be divided by the same number?',
        coach: ['Do 10 and 15 share any factor besides 1?', 'Subtracting the same number changes the amount. Is \\frac{5}{10} equal to \\frac{10}{15}?', null],
        explain: '\\frac{10}{15} equals \\frac{30}{45}, but 10 and 15 still share a factor of 5. Dividing again gives **\\frac{2}{3}**. Dividing by the GCF, 15, gets there in one step.' },
      { type: 'mc', skill: fbMixed, stem: 'Sam writes 3\\frac{1}{2} as \\frac{4}{2} by adding 3 + 1. What went wrong?',
        choices: ['Nothing. \\frac{4}{2} is correct.', 'Each whole is 2 halves, so 3 wholes are 6 halves. The answer is \\frac{7}{2}.', 'He should multiply all three numbers to get \\frac{6}{2}.'], answer: 1,
        hint: 'How many halves are in 3 whole things?',
        coach: ['\\frac{4}{2} equals 2. Is 3\\frac{1}{2} equal to 2?', null, '\\frac{6}{2} equals 3. Where did the extra half go?'],
        explain: 'The 3 counts wholes, not halves. Three wholes are 3 × 2 = 6 halves. One more half makes **\\frac{7}{2}**. Check: 7 ÷ 2 = 3 remainder 1, so \\frac{7}{2} = 3\\frac{1}{2}.' },
      { type: 'fill', skill: fbCompare, stem: 'Which is larger, \\frac{2}{5} or \\frac{3}{8}? Rewrite both in fortieths. \\frac{2}{5} = \\frac{16}{40}. How many fortieths equal \\frac{3}{8}?', suffix: 'fortieths', answer: [15],
        hint: 'What do you multiply 8 by to get 40? Do the same to the 3.',
        explain: '8 × 5 = 40, so 3 × 5 = **15**. \\frac{3}{8} = \\frac{15}{40}, which is less than \\frac{16}{40}, so \\frac{2}{5} is larger.' },
      { type: 'mc', skill: fbMixed, stimulus: fracCheckLine1, contextInLesson: true, stem: 'What mixed number does point A represent on the number line?',
        choices: ['1\\frac{2}{3}', '1\\frac{3}{4}', '1\\frac{3}{5}', '2\\frac{1}{4}'], answer: 1,
        hint: 'Count the equal spaces between 1 and 2 to find the denominator, then count spaces past 1.',
        coach: ['You counted the 3 tick marks inside the interval instead of the 4 equal spaces.', null,
          'Count the equal spaces between 1 and 2 — including the last step up to 2.', 'Point A sits to the left of 2, so the whole-number part is 1, not 2.'],
        explain: 'There are 4 equal spaces between 1 and 2, and point A is 3 spaces past 1, so it shows **1\\frac{3}{4}**.' },
      { type: 'fill', skill: fbMeaning, stimulus: fracCheckLine2, contextInLesson: true, stem: 'What fraction does point B represent on the number line? (Type a fraction like 1/2.)',
        answer: ['3/5'], exact: true, hint: 'Count how many equal spaces lie between 0 and 1, then count spaces from 0 to B.',
        explain: 'Five equal spaces between 0 and 1 make fifths, and B sits 3 spaces past 0, giving **\\frac{3}{5}**.' }
    ],
    keyPoints: ['Denominator = number of equal parts. Numerator = parts you have.', 'Multiply or divide the top and bottom by the same number to get an equivalent fraction.', 'Simplify by dividing top and bottom by the GCF.', 'Mixed to improper: whole × denominator + numerator, over the denominator.', 'Compare fractions with a common denominator or by converting to decimals.'],
    quiz: [
      { type: 'mc', skill: fbSimplify, stem: 'Which fraction is equivalent to \\frac{4}{6}?', choices: ['\\frac{2}{4}', '\\frac{6}{9}', '\\frac{8}{10}', '\\frac{3}{5}'], answer: 1,
        hint: 'Simplify \\frac{4}{6} first, then simplify each choice.',
        coach: ['\\frac{2}{4} simplifies to \\frac{1}{2}. What does \\frac{4}{6} simplify to?', null, 'Adding the same number to the top and bottom changes the value. Simplify \\frac{8}{10} and compare.', 'Subtracting 1 from the top and bottom changes the value. Is \\frac{3}{5} equal to \\frac{2}{3}?'],
        explain: '\\frac{4}{6} simplifies to \\frac{2}{3}. And \\frac{6}{9} also simplifies to \\frac{2}{3}.' },
      { type: 'fill', skill: fbMixed, followUp: true, stem: 'Write 3\\frac{2}{5} as an improper fraction (like 7/2).', answer: ['17/5'], exact: true,
        hint: 'Whole number × denominator + numerator, over the denominator.',
        explain: '3 × 5 + 2 = 17, so **\\frac{17}{5}**.' },
      { type: 'mc', skill: fbMixed, stem: 'Write \\frac{23}{6} as a mixed number.', choices: ['3\\frac{5}{6}', '3\\frac{1}{6}', '4\\frac{1}{6}', '2\\frac{11}{6}'], answer: 0,
        hint: 'How many whole 6s fit in 23? What is the remainder?',
        coach: [null, '3 × 6 = 18. How many sixths are left over from 23?', 'Four 6s make 24, which is more than 23.', '\\frac{11}{6} is more than a whole. Can you take another whole out of it?'],
        explain: '23 ÷ 6 = 3 remainder 5, so **3\\frac{5}{6}**.' },
      { type: 'mc', skill: fbSimplify, followUp: true, stem: 'A class has 28 students. 12 of them take the bus. What fraction of the class takes the bus, in simplest form?', choices: ['\\frac{12}{28}', '\\frac{3}{7}', '\\frac{4}{7}', '\\frac{6}{14}'], answer: 1,
        hint: 'Write bus riders over the whole class, then divide by the GCF.',
        coach: ['That has the right value, but it isn’t simplified. What is the GCF of 12 and 28?', null, '\\frac{4}{7} is the part of the class that doesn’t take the bus. Which group does the question ask about?', 'You divided by 2. Can 6 and 14 be divided again?'],
        explain: '\\frac{12}{28}: GCF is 4, so it simplifies to **\\frac{3}{7}**.' },
      { type: 'drag', skill: fbCompare, followUp: true, stem: 'Put the fractions in order from **least** to **greatest**.', items: ['\\frac{1}{2}', '\\frac{3}{8}', '\\frac{4}{5}', '\\frac{2}{3}'], targets: [{ label: 'Least', answer: [1] }, { label: '2nd', answer: [0] }, { label: '3rd', answer: [3] }, { label: 'Greatest', answer: [2] }], layout: 'row',
        hint: 'Change each fraction to a decimal.',
        explain: 'Decimals: 3/8 = 0.375, 1/2 = 0.5, 2/3 ≈ 0.667, 4/5 = 0.8.' },
      { type: 'fill', skill: fbSimplify, stem: 'Fill in the missing number: \\frac{5}{8} = \\frac{?}{40}', answer: [25],
        hint: 'What times 8 gives 40?',
        explain: '8 × 5 = 40, so multiply the top by 5 too: 5 × 5 = **25**.' },
      { type: 'mc', skill: fbMeaning, stem: 'A garden bed is divided into 6 equal sections. Tomatoes fill 2 of them. What fraction of the bed do tomatoes fill?', choices: ['\\frac{2}{4}', '\\frac{2}{6}', '\\frac{4}{6}', '\\frac{6}{2}'], answer: 1,
        hint: 'What does the denominator count?',
        coach: ['That compares tomato sections with the other sections. What does the denominator count?', null, 'Four sections hold something else. How many hold tomatoes?', 'The whole bed belongs in the denominator. How many sections make the whole?'],
        explain: 'The whole bed has 6 equal sections, so the denominator is 6. Tomatoes fill 2 of them: **\\frac{2}{6}**, which simplifies to \\frac{1}{3}.' },
      { type: 'mc', skill: fbMixed, stimulus: fracQuizLine, stem: 'What mixed number does point P represent on the number line?',
        choices: ['2\\frac{3}{7}', '2\\frac{3}{9}', '2\\frac{3}{8}', '2\\frac{5}{8}'], answer: 2,
        hint: 'Count the equal spaces between 2 and 3 to find the denominator, then count spaces past 2.',
        coach: ['Count the spaces, not the 7 inner tick marks.', 'Count the spaces between 2 and 3 carefully — there are 8 equal parts.', null, 'Point P is 3 spaces past 2, not 5.'],
        explain: 'Eight equal spaces between 2 and 3 give eighths, and P is 3 spaces past 2, so P = **2\\frac{3}{8}**.' }
    ],
    recall: [
      { type: 'fill', skill: fbSimplify, stem: 'Simplify \\frac{24}{36}. Type a fraction like 1/2.', answer: ['2/3'], exact: true,
        hint: 'The GCF of 24 and 36 is 12.',
        explain: '24 ÷ 12 = 2 and 36 ÷ 12 = 3, so **\\frac{2}{3}**.' },
      { type: 'fill', skill: fbSimplify, stem: 'A shop sold 45 of its 60 jackets. What fraction did it sell, in simplest form? Type a fraction like 1/2.', answer: ['3/4'], exact: true,
        hint: 'Write sold over total, then divide by the GCF.',
        explain: '\\frac{45}{60}: the GCF is 15, so **\\frac{3}{4}**.' },
      { type: 'fill', skill: fbMixed, stem: 'Write 5\\frac{3}{4} as an improper fraction (like 7/2).', answer: ['23/4'], exact: true,
        hint: 'Multiply 5 by 4, then add 3.',
        explain: '5 × 4 + 3 = 23, so **\\frac{23}{4}**.' },
      { type: 'mc', skill: fbMixed, stem: 'A carpenter has \\frac{29}{8} feet of trim. What is that as a mixed number?', choices: ['3\\frac{5}{8} feet', '3\\frac{3}{8} feet', '4\\frac{5}{8} feet', '2\\frac{13}{8} feet'], answer: 0,
        hint: 'Divide 29 by 8 and keep the remainder.',
        explain: '29 ÷ 8 = 3 remainder 5, so **3\\frac{5}{8} feet**.' },
      { type: 'mc', skill: fbCompare, stem: 'Which is greater, \\frac{5}{6} or \\frac{7}{9}?', choices: ['\\frac{5}{6}', '\\frac{7}{9}', 'They are equal.'], answer: 0,
        hint: 'Rewrite both with a denominator of 18.',
        explain: '\\frac{5}{6} = \\frac{15}{18} and \\frac{7}{9} = \\frac{14}{18}. **\\frac{5}{6}** is greater.' },
      { type: 'mc', skill: fbCompare, stem: 'Which fraction is the smallest?', choices: ['\\frac{3}{4}', '\\frac{5}{12}', '\\frac{2}{5}', '\\frac{1}{2}'], answer: 2,
        hint: 'Convert each fraction to a decimal.',
        explain: '0.75, 0.417, **0.4**, 0.5. The smallest is \\frac{2}{5}.' },
      { type: 'fill', skill: fbMeaning, stem: 'A bus has 40 seats, and 29 of them are taken. What fraction of the seats are empty? Type a fraction like 1/2.', answer: ['11/40'], exact: true,
        hint: 'The denominator is all the seats. How many are empty?',
        explain: '40 − 29 = 11 seats are empty out of 40: **\\frac{11}{40}**.' },
      { type: 'mc', skill: fbMeaning, stem: 'A ruler splits each inch into 16 equal parts. A screw is 5 of those parts long. How long is the screw?', choices: ['\\frac{5}{16} inch', '\\frac{16}{5} inches', '\\frac{5}{11} inch', '5 inches'], answer: 0,
        hint: 'What is one part worth? How many parts long is the screw?',
        explain: 'Each part is \\frac{1}{16} inch. Five parts make **\\frac{5}{16} inch**.' },
      { type: 'fill', skill: fbMeaning, stimulus: fracRecallLine, stem: 'What fraction does point R represent on the number line? (Type a fraction like 1/2.)',
        answer: ['4/5'], exact: true, hint: 'Count the equal spaces between 0 and 1, then count how many spaces past 0 point R sits.',
        explain: 'Five equal spaces per whole give fifths, and R is 4 spaces past 0: **\\frac{4}{5}**.' }
    ]
  });

  const foAdd = 'Add and subtract fractions';
  const foMult = 'Multiply fractions';
  const foDiv = 'Divide fractions';

  L({
    id: 'm-fractions-ops',
    guided: true,
    objectives: ['Add and subtract fractions and mixed numbers', 'Multiply and divide fractions', 'Solve fraction word problems'],
    examples: {
      [foAdd]: 'Adding and subtracting',
      [foMult]: 'Multiplying',
      [foDiv]: 'Dividing'
    },
    body: `
      **Quick check** · What is the least common multiple of 4 and 6?

      :::solution Check the common multiple
      Multiples of 6: 6, **12**. 12 ÷ 4 = 3, so the LCM is **12**. You’ll use it as a common denominator.
      :::

      You spend \\frac{1}{2} hour on a report in the morning and \\frac{2}{3} hour in the afternoon. Is that more or less than an hour? Predict before calculating, and hold on to your guess.

      ## Adding and subtracting

      **Adding** fractions combines parts into a total. **Subtracting** finds how much more one part is, or how much is left. You can count pieces together only when they are the same size. Three quarters and two dimes aren’t five of anything until you change both to cents: 75 + 20 = 95 cents. Fractions work the same way. A **common denominator** is a shared piece size that both fractions can be cut into.

      Once the pieces match, add the tops and keep the bottom. The denominator names the piece size, and combining pieces doesn’t change their size.

      :::steps
      1. Find a **common denominator** (the LCM of the denominators works best).
      2. Rewrite each fraction with that denominator.
      3. Add or subtract the numerators. Keep the denominator.
      4. Simplify.
      :::

      :::example \\frac{2}{3} + \\frac{1}{4}
      Thirds and fourths are different-sized pieces, so I need a common size. The LCM of 3 and 4 is 12. \\frac{2}{3} = \\frac{8}{12} and \\frac{1}{4} = \\frac{3}{12}. So \\frac{8}{12} + \\frac{3}{12} = **\\frac{11}{12}**. That is a little less than 1, which fits: \\frac{2}{3} plus a quarter shouldn’t reach a whole.
      :::

      ${addBars}

      :::example 3\\frac{1}{2} − 1\\frac{3}{4}
      I can’t take \\frac{3}{4} from \\frac{1}{2} directly, so I change to improper fractions: \\frac{7}{2} − \\frac{7}{4} = \\frac{14}{4} − \\frac{7}{4} = \\frac{7}{4} = **1\\frac{3}{4}**.
      :::

      If you watch the video, listen for how the speaker picks the common denominator.

      {{video}}

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Multiplying

      **Multiplying** by a fraction means taking that fraction **of** an amount. “\\frac{1}{3} of 24” means cutting 24 into 3 equal groups and taking one: \\frac{1}{3} × 24 = 8. You use it to halve a recipe, find a share of a bill or work out part of a group.

      > [!key] “Of” means multiply
      > When a word problem asks for a fraction **of** an amount, multiply the fraction by that amount.

      Taking a fraction of a fraction works the same way. The picture shows \\frac{2}{3} of \\frac{3}{5}. First shade 3 of the 5 columns for \\frac{3}{5}. Then take 2 of the 3 rows of that shaded part.

      ${mulArea}

      The whole is now cut into 3 × 5 = 15 small squares, which is why the denominators multiply. The overlap covers 2 × 3 = 6 squares, which is why the numerators multiply. So you **multiply straight across**: top × top, bottom × bottom. No common denominator is needed.

      \\frac{2}{3} × \\frac{3}{5} = \\frac{6}{15} = \\frac{2}{5}

      {{check:4}}

      {{check:5}}

      {{check:8}}

      ### Shortcut: cross-canceling before multiplying

      **Cross-canceling** means dividing a numerator and any denominator by a shared factor *before* multiplying straight across. Because \\frac{2}{3} × \\frac{9}{10} = \\frac{2 × 9}{3 × 10}, and multiplication order doesn’t matter, simplifying top-and-bottom pairs early keeps the numbers small and skips big reductions at the end — especially helpful when you have no calculator.

      :::example Simplify \\frac{4}{9} × \\frac{15}{16} by cross-canceling
      - Compare 4 (top) and 16 (bottom): divide both by 4 → 1 and 4.
      - Compare 15 (top) and 9 (bottom): divide both by 3 → 5 and 3.
      - Multiply the smaller fractions: \\frac{1}{3} × \\frac{5}{4} = **\\frac{5}{12}**.
      :::

      > [!warn] Multiply only!
      > Cross-canceling works **only** when multiplying fractions (top with bottom). Never cross-cancel across +, −, or =, and never cancel two tops or two bottoms together.

      {{check:10}}

      {{check:11}}

      ## Dividing

      **Dividing** by a fraction asks, “How many of these fit into that?” Start with something you can picture. How many 20-minute sessions fit into 2 hours? Twenty minutes is \\frac{1}{3} of an hour, and each hour holds 3 of them, so 2 hours hold 2 × 3 = 6. Dividing by \\frac{1}{3} gave the same answer as multiplying by 3.

      That pattern always holds. Dividing by a fraction is the same as multiplying by its **reciprocal**, the fraction flipped upside down. The reciprocal of \\frac{1}{8} is \\frac{8}{1}, or 8. A short way to remember it is **keep, change, flip:** keep the first fraction, change ÷ to ×, flip the second fraction (use its reciprocal).

      :::example \\frac{3}{4} ÷ \\frac{1}{8}
      This asks, “How many eighths fit in three-fourths?” I keep \\frac{3}{4}, change to ×, and flip \\frac{1}{8} to \\frac{8}{1}. \\frac{3}{4} × \\frac{8}{1} = \\frac{24}{4} = **6**. The bars below show 6 eighths filling 3 fourths.
      :::

      ${divBars}

      > [!warn] Mixed numbers
      > Always change mixed numbers to improper fractions before multiplying or dividing.

      {{check:6}}

      {{check:1}}

      {{check:9}}

      ### Complex fractions (a fraction over a fraction)

      A **complex fraction** is a large fraction whose top, bottom, or both contain a fraction, such as \\frac{3/4}{2/5}. Since every fraction bar simply means “divide the top by the bottom,” rewrite the tall bar as a standard division problem and use keep, change, flip.

      :::example A hiker walks \\frac{3}{4} mile in \\frac{1}{2} hour. Simplify \\frac{3/4}{1/2} to find the speed in miles per hour.
      - Rewrite the main bar as division: \\frac{3}{4} ÷ \\frac{1}{2}
      - Keep, change, flip (and cross-cancel 2 with 4): \\frac{3}{4} × \\frac{2}{1} = \\frac{3}{2} = **1\\frac{1}{2} mph**
      :::

      {{check:12}}

      > [!warn] Part 1 has no calculator — and Part 2 has a fraction key
      > The first 5 questions on the GED Math test allow **no calculator** (Part 1), so cross-canceling, common denominators, keep-change-flip, and rewriting complex fractions by hand are essential. On Part 2, the TI-30XS has an **n/d** fraction key (and on this site’s calculator you can type 3/4 and press **F◂▸D**).

      ## How many servings?

      A **serving** is one equal portion. Asking how many servings an amount makes is a division question: how many portions fit? Before you answer, decide what a leftover part of a serving means for the question.

      {{check:7}}

      Look back at your report time from the start. \\frac{1}{2} + \\frac{2}{3} = \\frac{3}{6} + \\frac{4}{6} = \\frac{7}{6} = 1\\frac{1}{6} hours, so you worked **a little more than an hour**. A quick check gives the same answer: \\frac{2}{3} is more than \\frac{1}{2}, and two halves already make an hour. Whatever the operation, start by asking what size the pieces are and whether they need to match.
    `,
    checks: [
      { type: 'fill', skill: foAdd, stem: '\\frac{5}{6} − \\frac{1}{4} = ? (Type a fraction like 3/8.)', answer: ['7/12'],
        hint: 'The LCM of 6 and 4 is 12. Rewrite both fractions in twelfths.',
        explain: 'LCM of 6 and 4 is 12: \\frac{10}{12} − \\frac{3}{12} = **\\frac{7}{12}**.' },
      { type: 'mc', skill: foDiv, stem: 'A rope is 6 feet long. How many pieces that are \\frac{3}{4} foot long can be cut from it?', choices: ['4', '8', '4\\frac{1}{2}', '18'], answer: 1,
        hint: 'How many \\frac{3}{4}s fit into 6? Divide, using keep, change, flip.',
        coach: ['Each piece is less than a foot. Should you get more or fewer than 6 pieces?', null, 'That multiplies 6 by \\frac{3}{4}. Which operation tells how many pieces fit?', 'Did you flip both numbers? Flip only the divisor.'],
        explain: '6 ÷ \\frac{3}{4} = 6 × \\frac{4}{3} = \\frac{24}{3} = **8 pieces**.' },
      { type: 'fill', skill: foAdd, stem: 'Add your report time: \\frac{1}{2} + \\frac{2}{3}. Using sixths, \\frac{1}{2} = \\frac{3}{6}. How many sixths equal \\frac{2}{3}?', suffix: 'sixths', answer: [4],
        hint: 'What did 3 get multiplied by to make 6?',
        explain: '\\frac{2}{3} = \\frac{4}{6}, so the answer is **4 sixths**. Then \\frac{3}{6} + \\frac{4}{6} = \\frac{7}{6} = 1\\frac{1}{6} hours, a little **more than an hour**.' },
      { type: 'mc', skill: foAdd, stem: 'Pat adds \\frac{1}{3} + \\frac{1}{4} and gets \\frac{2}{7}. What went wrong?',
        choices: ['Pat added the denominators. With twelfths, the sum is \\frac{7}{12}.', 'Pat should multiply: \\frac{1}{12}.', 'Nothing. \\frac{2}{7} is correct.'], answer: 0,
        hint: 'Is \\frac{2}{7} bigger or smaller than \\frac{1}{3}? Should a sum get smaller?',
        coach: [null, 'The question is a sum. Which operation does + mean?', '\\frac{2}{7} is less than \\frac{1}{3}. Can adding a positive amount make it smaller?'],
        explain: 'Use a common denominator: \\frac{4}{12} + \\frac{3}{12} = **\\frac{7}{12}**. Denominators name the piece size, so they are not added.' },
      { type: 'fill', skill: foMult, stem: 'A shop has 20 workers. \\frac{3}{4} of them work weekends. How many work weekends?', suffix: 'workers', answer: [15],
        hint: '“Of” means multiply. What is \\frac{1}{4} of 20?',
        explain: '\\frac{1}{4} of 20 is 5, so \\frac{3}{4} is 3 × 5 = **15 workers**.' },
      { type: 'fill', skill: foMult, stem: 'Multiply: \\frac{2}{3} × \\frac{9}{10} (type a fraction like 3/8)', answer: ['3/5', 0.6],
        hint: 'Multiply the tops, multiply the bottoms, then simplify.',
        explain: '\\frac{2 × 9}{3 × 10} = \\frac{18}{30} = **\\frac{3}{5}**.' },
      { type: 'fill', skill: foDiv, stem: '2 ÷ \\frac{1}{4} = 2 × [[0]]', answer: [4],
        hint: 'Flip \\frac{1}{4}. What is its reciprocal?',
        explain: 'The reciprocal of \\frac{1}{4} is **4**. 2 × 4 = 8 quarters fit in 2 wholes.' },
      { type: 'mc', skill: foDiv, stem: 'You have 2\\frac{1}{2} cups of rice. Each serving is \\frac{1}{3} cup. How many **full** servings can you make?',
        choices: ['7', '8', '\\frac{5}{6}', '15'], answer: 0, reflect: 'Why does the word “full” matter here?',
        hint: 'Change 2\\frac{1}{2} to an improper fraction, then divide by \\frac{1}{3}.',
        coach: [null, '7\\frac{1}{2} servings rounds to 8, but is there enough rice for an eighth full serving?', 'That multiplies by \\frac{1}{3}. How many thirds fit into the rice?', 'Did you use \\frac{5}{1} instead of \\frac{5}{2}? Recheck 2\\frac{1}{2}.'],
        explain: '\\frac{5}{2} ÷ \\frac{1}{3} = \\frac{5}{2} × 3 = \\frac{15}{2} = 7\\frac{1}{2}. Only **7 full servings**, with half a serving left over.' },
      { type: 'mc', skill: foMult, stem: 'Jo works out 3 × \\frac{2}{5} by multiplying both the top and the bottom by 3. She gets \\frac{6}{15}. What went wrong?',
        choices: ['Nothing. \\frac{6}{15} is correct.', 'She should add instead: 3 + \\frac{2}{5} = 3\\frac{2}{5}.', 'The 3 is \\frac{3}{1}, so only the top is multiplied by 3. The answer is \\frac{6}{5}, or 1\\frac{1}{5}.'], answer: 2,
        hint: 'Write 3 as a fraction over 1. Then multiply straight across.',
        coach: ['\\frac{6}{15} equals \\frac{2}{5}. Can three groups of \\frac{2}{5} still be only \\frac{2}{5}?', 'The × sign asks for 3 groups of \\frac{2}{5}. Which operation is that?', null],
        explain: 'Write 3 as \\frac{3}{1}. Then \\frac{3 × 2}{1 × 5} = **\\frac{6}{5}**, or 1\\frac{1}{5}. Three groups of 2 fifths are 6 fifths. Multiplying the bottom too only made a fraction equivalent to \\frac{2}{5}.' },
      { type: 'mc', skill: foDiv, stem: 'Ben works out \\frac{3}{4} ÷ \\frac{1}{2} by flipping the first fraction: \\frac{4}{3} × \\frac{1}{2} = \\frac{2}{3}. What went wrong?',
        choices: ['He flipped the wrong fraction. \\frac{3}{4} × \\frac{2}{1} = \\frac{3}{2}, or 1\\frac{1}{2}.', 'Nothing. \\frac{2}{3} is correct.', 'He should flip both: \\frac{4}{3} × \\frac{2}{1} = \\frac{8}{3}.'], answer: 0,
        hint: 'How many halves fit into three fourths? More than one or fewer?',
        coach: [null, 'One half fits into \\frac{3}{4} at least once. Can the answer be less than 1?', 'Flipping the first fraction changes the amount you started with. Which fraction is the divisor?'],
        explain: 'Keep the first fraction and flip only the divisor: \\frac{3}{4} × \\frac{2}{1} = \\frac{6}{4} = **1\\frac{1}{2}**. Check: one half fits into \\frac{3}{4} once, and the \\frac{1}{4} left over is half of another half.' },
      { type: 'mc', skill: foMult, stem: 'To find \\frac{5}{12} × \\frac{8}{15} by cross-canceling first, divide 5 and 15 by 5, and divide 8 and 12 by 4. What simplified product do you multiply?',
        choices: ['\\frac{1}{4} × \\frac{2}{3} = \\frac{1}{6}', '\\frac{1}{3} × \\frac{2}{3} = \\frac{2}{9}', '\\frac{5}{3} × \\frac{2}{15} = \\frac{2}{9}', '\\frac{1}{3} × \\frac{4}{3} = \\frac{4}{9}'], answer: 1,
        hint: 'Replace 5 with 1, 15 with 3, 8 with 2, and 12 with 3, then multiply across.',
        coach: ['12 ÷ 4 equals 3, not 4.', null, '5 ÷ 5 = 1 and 15 ÷ 5 = 3; simplify both numbers in the pair.', '8 ÷ 4 = 2, not 4.'],
        explain: '5/15 reduces to 1 and 3, and 8/12 reduces to 2 and 3, giving **\\frac{1}{3} × \\frac{2}{3} = \\frac{2}{9}**.' },
      { type: 'mc', skill: foMult, stem: 'To solve \\frac{3}{4} + \\frac{2}{9}, Maya cancels 3 with 9 and 2 with 4 to get \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}. What went wrong?',
        choices: ['Cross-canceling works only for multiplication, not addition. Use a common denominator of 36 instead.', 'Nothing. Cross-canceling works for addition too.', 'She should multiply straight across to get \\frac{6}{36}.'], answer: 0,
        hint: 'Check the operation sign between the fractions.',
        coach: [null, 'Compare \\frac{3}{4} + \\frac{2}{9} = \\frac{35}{36} with \\frac{5}{6} = \\frac{30}{36}. They are not equal.', 'The problem asks for a sum (+), not a product.'],
        explain: 'You can only cross-cancel when multiplying. To add, use a common denominator: \\frac{27}{36} + \\frac{8}{36} = **\\frac{35}{36}**.' },
      { type: 'fill', skill: foDiv, stem: 'Simplify the complex fraction \\frac{3/5}{9/10}. (Type a fraction like 1/2.)',
        answer: ['2/3'], exact: true, hint: 'Rewrite the main fraction bar as division: \\frac{3}{5} ÷ \\frac{9}{10}, then keep, change, flip.',
        explain: '\\frac{3}{5} ÷ \\frac{9}{10} = \\frac{3}{5} × \\frac{10}{9} = \\frac{1}{1} × \\frac{2}{3} = **\\frac{2}{3}**.' }
    ],
    keyPoints: ['Add and subtract: get a common denominator first. Never add the denominators.', 'Multiply: straight across. “Of” means multiply.', 'Divide: keep, change, flip.', 'Change mixed numbers to improper fractions first.'],
    quiz: [
      { type: 'mc', skill: foAdd, followUp: true, stem: '\\frac{3}{8} + \\frac{1}{2} =', choices: ['\\frac{4}{10}', '\\frac{7}{8}', '\\frac{4}{8}', '\\frac{5}{8}'], answer: 1,
        hint: 'Rewrite \\frac{1}{2} in eighths.',
        coach: ['Adding the denominators changes the piece size. Rewrite \\frac{1}{2} in eighths.', null, 'That counts \\frac{1}{2} as \\frac{1}{8}. How many eighths make a half?', 'How many eighths equal \\frac{1}{2}? Is it 2?'],
        explain: '\\frac{1}{2} = \\frac{4}{8}. \\frac{3}{8} + \\frac{4}{8} = **\\frac{7}{8}**.' },
      { type: 'fill', skill: foMult, followUp: true, stem: 'What is \\frac{2}{5} of 45?', answer: [18],
        hint: 'Find \\frac{1}{5} of 45 first.',
        explain: '\\frac{2}{5} × 45 = 90 ÷ 5 = **18**.' },
      { type: 'mc', skill: foMult, stem: 'A recipe calls for 2\\frac{1}{4} cups of flour. Luis wants to make **half** the recipe. How much flour does he need?', choices: ['1\\frac{1}{8} cups', '1\\frac{1}{4} cups', '4\\frac{1}{2} cups', '1\\frac{1}{2} cups'], answer: 0,
        hint: 'Half of an amount means multiply by \\frac{1}{2}. Change the mixed number first.',
        coach: [null, 'Half of 2 is 1, but what is half of \\frac{1}{4}?', 'That doubles the recipe. Should half a recipe need more flour or less?', 'Half of 2 is 1. Is half of \\frac{1}{4} equal to \\frac{1}{2}?'],
        explain: '2\\frac{1}{4} = \\frac{9}{4}. Half: \\frac{9}{4} × \\frac{1}{2} = \\frac{9}{8} = **1\\frac{1}{8} cups**.' },
      { type: 'fill', skill: foDiv, followUp: true, stem: 'Simplify: \\frac{2}{3} ÷ \\frac{4}{9} (type a fraction or mixed number)', answer: ['3/2', 1.5],
        hint: 'Keep \\frac{2}{3}, change to ×, flip \\frac{4}{9}.',
        explain: '\\frac{2}{3} × \\frac{9}{4} = \\frac{18}{12} = **\\frac{3}{2}** (or 1\\frac{1}{2}).' },
      { type: 'mc', skill: foAdd, stem: 'Tasha worked 3\\frac{1}{2} hours on Monday and 4\\frac{2}{3} hours on Tuesday. How many hours did she work in all?', choices: ['7\\frac{3}{5}', '8\\frac{1}{6}', '7\\frac{1}{6}', '8\\frac{1}{3}'], answer: 1,
        hint: 'Add the whole numbers, then add the fractions using sixths.',
        coach: ['That adds the tops and the bottoms separately. Rewrite both fractions in sixths.', null, '\\frac{7}{6} is more than a whole. Did you carry the extra whole into the hours?', 'Check your sixths: \\frac{1}{2} = \\frac{3}{6} and \\frac{2}{3} = \\frac{4}{6}.'],
        explain: 'Wholes: 3 + 4 = 7. Fractions: \\frac{1}{2} + \\frac{2}{3} = \\frac{3}{6} + \\frac{4}{6} = \\frac{7}{6} = 1\\frac{1}{6}. Total: **8\\frac{1}{6} hours**.' },
      { type: 'mc', skill: foMult, stem: 'A tank holds 40 gallons. It is \\frac{3}{8} full. How many more gallons are needed to fill it?', choices: ['15', '25', '20', '32'], answer: 1,
        hint: 'Find how much is in the tank now. What does the question ask for?',
        coach: ['15 gallons are already in the tank. How many more does it take to reach 40?', null, '20 gallons would make the tank half full. Is \\frac{3}{8} the same as half?', 'What is \\frac{1}{8} of 40? Multiply that by 3 to find what is in the tank.'],
        explain: 'Now: \\frac{3}{8} × 40 = 15 gallons. Needed: 40 − 15 = **25 gallons**.' },
      { type: 'fill', skill: foMult, stem: 'Multiply: \\frac{7}{12} × \\frac{9}{14} (type a simplified fraction like 1/2)', answer: ['3/8'], exact: true,
        hint: 'Cross-cancel 7 with 14, and 9 with 12 before multiplying.',
        explain: '7 and 14 reduce to 1 and 2; 9 and 12 reduce to 3 and 4. \\frac{1}{4} × \\frac{3}{2} = **\\frac{3}{8}**.' },
      { type: 'fill', skill: foDiv, stem: 'A complex fraction shows a hiker’s rate: \\frac{2/3}{1/6} miles per hour. Simplify to find the speed.', suffix: 'miles per hour', answer: [4],
        hint: 'Rewrite as \\frac{2}{3} ÷ \\frac{1}{6}, then keep, change, flip.',
        explain: '\\frac{2}{3} ÷ \\frac{1}{6} = \\frac{2}{3} × \\frac{6}{1} = \\frac{12}{3} = **4 miles per hour**.' }
    ],
    recall: [
      { type: 'fill', skill: foAdd, stem: '\\frac{3}{4} − \\frac{1}{6} = ? (Type a fraction like 3/8.)', answer: ['7/12'],
        hint: 'Use twelfths.',
        explain: '\\frac{9}{12} − \\frac{2}{12} = **\\frac{7}{12}**.' },
      { type: 'fill', skill: foAdd, stem: 'A trail has two sections: 1\\frac{3}{4} miles and 2\\frac{1}{2} miles. How long is the trail in miles? (Type a mixed number like 3 1/2.)', answer: ['4 1/4', 4.25],
        hint: 'Add the wholes, then add \\frac{3}{4} + \\frac{2}{4}.',
        explain: '3 + \\frac{5}{4} = 3 + 1\\frac{1}{4} = **4\\frac{1}{4} miles**.' },
      { type: 'fill', skill: foMult, stem: 'A $60 bill is split so that you pay \\frac{2}{3}. How much do you pay?', prefix: '$', answer: [40],
        hint: 'Find \\frac{1}{3} of $60 first.',
        explain: '\\frac{1}{3} of 60 is 20, so \\frac{2}{3} is **$40**.' },
      { type: 'fill', skill: foMult, stem: 'Multiply: 1\\frac{1}{2} × \\frac{2}{3}', answer: [1],
        hint: 'Change 1\\frac{1}{2} to \\frac{3}{2} first.',
        explain: '\\frac{3}{2} × \\frac{2}{3} = \\frac{6}{6} = **1**.' },
      { type: 'fill', skill: foDiv, stem: 'How many \\frac{1}{4}-pound burgers can you make from 3 pounds of beef?', suffix: 'burgers', answer: [12],
        hint: 'Divide 3 by \\frac{1}{4}.',
        explain: '3 ÷ \\frac{1}{4} = 3 × 4 = **12 burgers**.' },
      { type: 'fill', skill: foDiv, stem: 'Divide: \\frac{5}{6} ÷ \\frac{5}{12}', answer: [2],
        hint: 'Flip \\frac{5}{12} and multiply.',
        explain: '\\frac{5}{6} × \\frac{12}{5} = \\frac{60}{30} = **2**.' },
      { type: 'fill', skill: foMult, stem: 'Multiply: \\frac{8}{15} × \\frac{5}{12} (type a simplified fraction like 1/2)', answer: ['2/9'], exact: true,
        hint: 'Cross-cancel 5 with 15, and 8 with 12 before multiplying.',
        explain: '5/15 reduces to 1 and 3; 8/12 reduces to 2 and 3. \\frac{2}{3} × \\frac{1}{3} = **\\frac{2}{9}**.' },
      { type: 'fill', skill: foDiv, stem: 'Simplify the complex fraction \\frac{5/8}{3/4}. (Type a simplified fraction like 1/2.)', answer: ['5/6'], exact: true,
        hint: 'Rewrite as \\frac{5}{8} ÷ \\frac{3}{4} and multiply by the reciprocal.',
        explain: '\\frac{5}{8} ÷ \\frac{3}{4} = \\frac{5}{8} × \\frac{4}{3} = \\frac{5}{2} × \\frac{1}{3} = **\\frac{5}{6}**.' }
    ]
  });

  const fdConvert = 'Convert between fractions, decimals and percents';
  const fdCompare = 'Compare values in different forms';

  L({
    id: 'm-fdp',
    guided: true,
    objectives: ['Convert between fractions, decimals and percents', 'Recognize common equivalents quickly', 'Compare amounts written in different forms'],
    examples: {
      [fdConvert]: 'The conversions',
      [fdCompare]: 'Compare different forms'
    },
    body: `
      **Quick check** · Divide 3 by 4.

      :::solution Check the division
      3 ÷ 4 = **0.75**. Four quarters make a dollar, and three of them make 75 cents.
      :::

      One store takes \\frac{1}{4} off a jacket. Another takes 30% off the same jacket. Which is the bigger discount? Guess first, and hold on to your guess.

      Fractions, decimals and percents are three ways to write the same amount. The GED often mixes them in one question, so this lesson shows how to move between them and then compare amounts written in different forms.

      ## Percent means “per hundred”

      A **percent** is a number of parts out of 100. The word comes from “per cent,” meaning “for each hundred,” and the % sign stands for “out of 100.” Stores, banks and test scores use percents because a fixed base of 100 makes amounts easy to compare.

      45% means 45 out of 100 = \\frac{45}{100} = 0.45.

      ${grid45}

      That one picture connects all three forms. Forty-five hundredths is the fraction \\frac{45}{100}, the decimal 0.45 and the percent 45%.

      ## The conversions

      To **convert** is to rewrite an amount in another form without changing its value, like writing 75 cents as $0.75. Two facts make every conversion below work.

      - **A fraction bar means divide.** \\frac{3}{4} is 3 ÷ 4, like splitting $3 among 4 people. Each person gets $0.75.
      - **A percent counts hundredths.** 0.75 is 75 hundredths, so it is 75%. Moving the point two places right multiplies by 100. Moving it two places left divides by 100.

      | From → To | How | Example |
      |---|---|---|
      | Fraction → decimal | Divide top by bottom | \\frac{3}{8} = 3 ÷ 8 = 0.375 |
      | Decimal → percent | Move the point **2 places right** (× 100) | 0.375 = 37.5% |
      | Percent → decimal | Move the point **2 places left** (÷ 100) | 8% = 0.08 |
      | Decimal → fraction | Read the place value, then simplify | 0.35 = \\frac{35}{100} = \\frac{7}{20} |
      | Percent → fraction | Put over 100 and simplify | 60% = \\frac{60}{100} = \\frac{3}{5} |

      :::example Write \\frac{3}{8} as a percent
      I divide first: 3 ÷ 8 = 0.375. A percent counts hundredths, so I multiply by 100 and the point moves two places right: **37.5%**. I check: \\frac{3}{8} is a bit less than \\frac{1}{2}, and 37.5% is a bit less than 50%.
      :::

      If you watch the video, listen for which direction the speaker moves the decimal point and why.

      {{video}}

      {{check:2}}

      > [!warn] Small percents
      > 5% = 0.05, not 0.5. And 0.5% = 0.005.

      ### Where did this go off track?

      {{check:3}}

      {{check:0}}

      {{check:4}}

      ## Memorize these

      Some fractions come up so often that it pays to know their decimal and percent forms by heart. These **common equivalents** let you estimate quickly and spot a wrong answer choice. Many follow from each other, so you don’t have to memorize them blindly. \\frac{1}{8} is half of \\frac{1}{4}, so it is half of 25%, or 12.5%. \\frac{3}{4} is three of \\frac{1}{4}, so it is 3 × 25% = 75%.

      | Fraction | Decimal | Percent |
      |:-:|:-:|:-:|
      | \\frac{1}{2} | 0.5 | 50% |
      | \\frac{1}{3} | 0.333… | 33\\frac{1}{3}% |
      | \\frac{2}{3} | 0.666… | 66\\frac{2}{3}% |
      | \\frac{1}{4} | 0.25 | 25% |
      | \\frac{3}{4} | 0.75 | 75% |
      | \\frac{1}{5} | 0.2 | 20% |
      | \\frac{1}{8} | 0.125 | 12.5% |
      | \\frac{1}{10} | 0.1 | 10% |

      {{check:1}}

      {{check:6}}

      ## Compare different forms

      To **compare** is to decide which amount is larger. You can’t compare \\frac{3}{5} and 58% just by looking, any more than you can compare 3 feet and 40 inches without changing units. So change them all to the same form. Decimals usually work best because you can line them up.

      :::example Which is more, \\frac{3}{5} or 58%?
      \\frac{3}{5} = 3 ÷ 5 = 0.60. 58% = 0.58. 0.60 > 0.58, so **\\frac{3}{5} is more**.
      :::

      {{check:7}}

      Now return to the jacket from the start.

      {{check:5}}

      Whichever form you choose, the jacket comes out the same way. \\frac{1}{4} = 0.25 = 25%, and 30% = 0.30. Written in one form, **30% off** is clearly the bigger discount. It saves 5 cents more on every dollar of the price.
    `,
    checks: [
      { type: 'fill', skill: fdConvert, stem: 'Write \\frac{7}{20} as a percent.', answer: ['35%', 35], suffix: '%',
        hint: 'Divide 7 by 20, then move the decimal point two places right.',
        explain: '7 ÷ 20 = 0.35 = **35%**.' },
      { type: 'drag', skill: fdConvert, stem: 'Match each value to its equal.', items: ['0.6', '\\frac{1}{8}', '4%', '\\frac{3}{4}'], targets: [{ label: '60%', answer: [0] }, { label: '0.125', answer: [1] }, { label: '0.04', answer: [2] }, { label: '75%', answer: [3] }],
        hint: 'Change each item to a decimal first.',
        explain: '0.6 = 60%, 1/8 = 0.125, 4% = 0.04, 3/4 = 75%.' },
      { type: 'fill', skill: fdConvert, stem: 'Write 0.4 as a percent. Move the point two places right: [[0]]%', answer: [40],
        hint: '0.4 is the same as 0.40.',
        explain: '0.40 → **40%**. Four tenths is 40 hundredths.' },
      { type: 'mc', skill: fdConvert, stem: 'Dana writes 5% as 0.5. What went wrong?',
        choices: ['She moved the point only one place. 5% = 0.05.', 'Nothing. 5% = 0.5.', 'She should move the point right: 5% = 500.'], answer: 0,
        hint: 'Percent means per hundred. What is 5 ÷ 100?',
        coach: [null, '0.5 is one half, which is 50%. Is 5% a half?', 'Moving right makes the number bigger. Should 5% be bigger than 5?'],
        explain: '5% = \\frac{5}{100} = **0.05**. Move the point two places left, filling the empty place with a zero.' },
      { type: 'fill', skill: fdConvert, stem: 'Write \\frac{3}{20} as a decimal.', answer: [0.15],
        hint: 'Divide 3 by 20, or rewrite the fraction over 100.',
        explain: '\\frac{3}{20} = \\frac{15}{100} = **0.15**.' },
      { type: 'mc', skill: fdCompare, stem: 'One store takes \\frac{1}{4} off a jacket. Another takes 30% off the same jacket. Which discount is bigger?',
        choices: ['\\frac{1}{4} off', '30% off', 'They are the same.'], answer: 1, reflect: 'Which form did you change the amounts to, and why?',
        hint: 'Write \\frac{1}{4} as a percent.',
        coach: ['\\frac{1}{4} = 25%. Is that more than 30%?', null, 'Change \\frac{1}{4} to a percent. Is it 30%?'],
        explain: '\\frac{1}{4} = 25%. **30% off** is the bigger discount.' },
      { type: 'mc', skill: fdConvert, stem: 'Max says \\frac{1}{3} = 0.3 because the fraction has a 1 and a 3. What went wrong?',
        choices: ['Nothing. \\frac{1}{3} = 0.3.', 'A fraction bar means divide. 1 ÷ 3 = 0.333…, which is 33\\frac{1}{3}%. 0.3 is \\frac{3}{10}.', 'He should move the point: \\frac{1}{3} = 3%.'], answer: 1,
        hint: 'What does the fraction bar tell you to do with 1 and 3?',
        coach: ['Check by dividing. What is 1 ÷ 3? Does it stop at 0.3?', null, '3% is only 3 parts out of 100. Is one third of something that small?'],
        explain: '1 ÷ 3 = **0.333…**, and the 3s repeat forever. 0.3 is \\frac{3}{10}, a little less than a third. Putting the digits side by side doesn’t convert a fraction.' },
      { type: 'fill', skill: fdCompare, stem: 'Which is larger, \\frac{3}{8} or 0.4? First write \\frac{3}{8} as a decimal.', answer: [0.375],
        hint: 'A fraction bar means divide. What is 3 ÷ 8?',
        explain: '3 ÷ 8 = **0.375**. Compare 0.375 with 0.400: 0.4 is larger.' }
    ],
    keyPoints: ['Fraction → decimal: divide top by bottom.', 'Decimal ↔ percent: move the point 2 places.', 'Know the common equivalents (1/4 = 0.25 = 25%, and so on).', 'To compare, change every amount to the same form.'],
    quiz: [
      { type: 'fill', skill: fdConvert, followUp: true, stem: 'Write 0.07 as a percent.', answer: ['7%', 7], suffix: '%',
        hint: 'Move the decimal point two places right.',
        explain: 'Move the point 2 places right: **7%**.' },
      { type: 'mc', skill: fdConvert, stem: 'Which is equal to 2.5%?', choices: ['0.25', '0.025', '2.5', '\\frac{1}{4}'], answer: 1,
        hint: 'Divide by 100: move the point two places left.',
        coach: ['That moves the point only one place. What is 2.5 ÷ 100?', null, '2.5 is the number in front of the % sign. What does “per hundred” do to it?', '\\frac{1}{4} is 25%. Is 2.5% the same as 25%?'],
        explain: 'Move the point 2 places left: 2.5% = **0.025**.' },
      { type: 'mc', skill: fdConvert, stem: 'Write 0.45 as a fraction in simplest form.', choices: ['\\frac{9}{20}', '\\frac{45}{10}', '\\frac{4}{5}', '\\frac{9}{2}'], answer: 0,
        hint: '0.45 is 45 hundredths. Simplify that fraction.',
        coach: [null, '0.45 counts hundredths, not tenths. What belongs in the denominator?', 'That reads 0.45 as a 4 and a 5. What is 45 out of 100 in simplest form?', '\\frac{9}{2} is more than 4. Is 0.45 more than 1?'],
        explain: '0.45 = \\frac{45}{100}. GCF is 5: **\\frac{9}{20}**.' },
      { type: 'mc', skill: fdCompare, followUp: true, stem: 'Which value is **greatest**?', choices: ['\\frac{5}{8}', '0.6', '62%', '\\frac{2}{3}'], answer: 3,
        hint: 'Change every value to a decimal.',
        coach: ['5 ÷ 8 = 0.625. Is any other value larger?', 'Write 0.6 as 0.600 and compare it with the others as decimals.', '62% = 0.62. What is 2 ÷ 3?', null],
        explain: '5/8 = 0.625, 0.6, 62% = 0.62, **2/3 ≈ 0.667**.' },
      { type: 'fill', skill: fdConvert, stem: 'In a survey, \\frac{3}{5} of people chose pizza. What percent is that?', answer: ['60%', 60], suffix: '%',
        hint: 'Divide 3 by 5, then change the decimal to a percent.',
        explain: '3 ÷ 5 = 0.6 = **60%**.' },
      { type: 'mc', skill: fdConvert, stem: 'A team won 18 of its 24 games. What percent of its games did it win?', choices: ['18%', '66%', '75%', '80%'], answer: 2,
        hint: 'Write wins over games played, then divide.',
        coach: ['18 is the number of wins, not a percent. Divide 18 by 24.', 'Simplify \\frac{18}{24}. Is it \\frac{2}{3} or \\frac{3}{4}?', null, 'What is 80% of 24? Is it 18?'],
        explain: '18 ÷ 24 = 0.75 = **75%**.' }
    ],
    recall: [
      { type: 'fill', skill: fdConvert, stem: 'Write \\frac{9}{25} as a percent.', answer: ['36%', 36], suffix: '%',
        hint: 'Rewrite the fraction over 100.',
        explain: '\\frac{9}{25} = \\frac{36}{100} = **36%**.' },
      { type: 'fill', skill: fdConvert, stem: 'A loan charges 6.5% interest. Write the rate as a decimal.', answer: [0.065],
        hint: 'Move the decimal point two places left.',
        explain: '6.5 ÷ 100 = **0.065**.' },
      { type: 'mc', skill: fdCompare, stem: 'Which is the smallest?', choices: ['0.3', '\\frac{2}{7}', '31%', '\\frac{1}{3}'], answer: 1,
        hint: 'Change each to a decimal. 2 ÷ 7 is about 0.286.',
        explain: '0.3, **0.286**, 0.31, 0.333. The smallest is \\frac{2}{7}.' },
      { type: 'mc', skill: fdCompare, stem: 'Store A says “\\frac{1}{3} off.” Store B says “35% off.” Which saves more on the same item?', choices: ['Store A', 'Store B', 'They save the same.'], answer: 1,
        hint: 'What percent is \\frac{1}{3}?',
        explain: '\\frac{1}{3} ≈ 33.3%, which is less than 35%. **Store B** saves more.' }
    ]
  });
})();
