/* Math Unit 1: Number Sense and Operations */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  // The middle column highlights the group, and the underline singles out the digit.
  const placeChart = `<div class="table-wrap">
    <table aria-label="Place value groups in 3,406,295" style="line-height:1.35">
      <thead><tr>
        <th scope="col" style="text-align:center;padding:8px 2px">Millions</th>
        <th scope="col" style="text-align:center;padding:8px 2px;background:var(--soft, #dbeafe)">Thousands</th>
        <th scope="col" style="text-align:center;padding:8px 2px">Ones</th>
      </tr></thead>
      <tbody>
        <tr style="font-size:1.55rem;font-weight:600;letter-spacing:.08em">
          <td style="text-align:center;padding:8px 2px">3</td>
          <td style="text-align:center;padding:8px 2px;background:var(--tint, #eff6ff)"><u style="background:var(--marker);text-underline-offset:3px">4</u>06</td>
          <td style="text-align:center;padding:8px 2px">295</td>
        </tr>
        <tr style="font-size:.88rem">
          <td style="text-align:center;padding:8px 2px">3,000,000</td>
          <td style="text-align:center;padding:8px 2px;background:var(--tint, #eff6ff)">406,000</td>
          <td style="text-align:center;padding:8px 2px">295</td>
        </tr>
      </tbody>
    </table>
  </div>`;

  // The 1,000-mile interval spans 240 units. The reading sits 68.2% along it.
  const roundLine = F.fig(`<svg viewBox="0 0 300 112" width="420" role="img" aria-label="47,682 is past the midpoint of 47,500 and closer to 48,000 than 47,000."
    font-size="14" text-anchor="middle" fill="#334155">
    <rect x="30" y="53" width="240" height="8" fill="#e2e8f0" rx="4"/>
    <rect x="193.68" y="53" width="76.32" height="8" fill="#15803d" rx="4"/>
    <path d="M30 49v16 M54 53v8 M78 53v8 M102 53v8 M126 53v8 M174 53v8 M198 53v8 M222 53v8 M246 53v8 M270 49v16" stroke="#334155" stroke-width="1.3"/>
    <path d="M150 29V67" stroke="#475569" stroke-dasharray="4 2" stroke-width="1.5"/>
    <text x="150" y="22">Halfway</text>
    <text x="30" y="82">47,000</text>
    <text x="150" y="82">47,500</text>
    <text x="270" y="82" fill="#166534" font-weight="700">48,000</text>
    <path d="M193.68 57V91" stroke="#1d4ed8" stroke-width="1.5"/>
    <circle cx="193.68" cy="57" r="5" fill="#1d4ed8"/>
    <text x="193.68" y="105" fill="#1d4ed8" font-weight="700">47,682</text>
    <path d="M193.68 43v-6H270v6" fill="none" stroke="#15803d" stroke-width="1.5"/>
    <text x="232" y="28" fill="#166534" font-weight="700">318 miles</text>
  </svg>`, 'Each tick adds 100 miles. The dashed line marks halfway at <strong>47,500</strong>.');

  const absLine = F.fig(F.numberLine({ min: -8, max: 8, step: 1, labelEvery: 1, width: 520, label: 'Both −7 and 7 are 7 units from 0',
    spans: [{ from: -7, to: 0, label: '7 units', color: '#ea580c' }, { from: 0, to: 7, label: '7 units', color: '#2563eb' }],
    points: [{ v: -7, color: '#ea580c' }, { v: 7, color: '#2563eb' }] }),
    'Both −7 and 7 are <strong>7 units</strong> from 0, so |−7| = 7 and |7| = 7.');

  const distMidLine = F.fig(F.numberLine({ min: -6, max: 5, step: 1, labelEvery: 1, width: 520, label: 'Distance between −4 and 3 is 7 units and midpoint is −0.5',
    spans: [{ from: -4, to: 3, label: '|−4 − 3| = 7 units', color: '#2563eb' }],
    points: [{ v: -4, label: '−4', color: '#ea580c', below: true }, { v: -0.5, label: 'midpoint −0.5', color: '#15803d' }, { v: 3, label: '3', color: '#2563eb', below: true }] }),
    'The distance from −4 to 3 is <strong>|−4 − 3| = 7 units</strong>, and the midpoint halfway between them is <strong>(−4 + 3) ÷ 2 = −0.5</strong>.');

  const addLine = F.fig(F.numberLine({ min: -10, max: 2, step: 1, labelEvery: 1, width: 520, label: 'Start at −9 and move 4 to the right to land on −5',
    jumps: [{ from: -9, to: -5, label: '+4: move right 4', color: '#15803d' }],
    points: [{ v: -9, label: 'start', color: '#1b2533', below: true }, { v: -5, label: 'answer', color: '#15803d', below: true }] }),
    '(−9) + 4: start at −9 and move <strong>right</strong> 4. You land on <strong>−5</strong>.');

  const subLines = F.row(
    F.fig(F.numberLine({ min: -2, max: 10, step: 1, labelEvery: 2, width: 360, label: '5 minus negative 3 moves right to 8',
      jumps: [{ from: 5, to: 8, label: '+3', color: '#15803d' }], points: [{ v: 5, color: '#1b2533' }, { v: 8, color: '#15803d' }] }),
      '5 − (−3) = 5 + 3: move <strong>right</strong> to 8.'),
    F.fig(F.numberLine({ min: -10, max: 2, step: 1, labelEvery: 2, width: 360, label: 'Negative 2 minus 6 moves left to negative 8',
      jumps: [{ from: -2, to: -8, label: '−6', color: '#ea580c' }], points: [{ v: -2, color: '#1b2533' }, { v: -8, color: '#ea580c' }] }),
      '−2 − 6 = −2 + (−6): move <strong>left</strong> to −8.')
  );

  // Keep section names for saved bookmarks and append checks after the original two.
  const place = 'Find the value of a digit';
  const rounding = 'Round to a given place';
  const estimate = 'Estimate a total';
  const groups = 'Find a total or an equal share';

  L({
    id: 'm-whole-numbers',
    guided: true,
    objectives: ['Read large numbers and tell what a digit is worth', 'Round to the nearest ten, hundred or thousand', 'Decide when an estimate is close enough', 'Choose multiplication or division for equal groups'],
    examples: {
      [place]: 'Place value',
      [rounding]: 'Rounding',
      [estimate]: 'Estimating',
      [groups]: 'The four operations: key words'
    },
    body: `
      **Quick check** · You have 6 rolls of 10 labels and 2 loose labels. How many labels do you have?

      :::solution Check your count
      Six tens make 60. Add 2 ones for **62 labels**. Whole numbers count complete units, starting at 0.
      :::

      Your van shows **47,682 miles**. The mechanic wants the mileage to the nearest thousand. The trip log needs the exact reading. Which two numbers would you use?

      ## Place value

      A **digit** is one of the ten symbols 0 through 9. In a long number such as a mileage, a paycheck or a population, the same digit can stand for very different amounts depending on where it sits. A digit’s **place value** is what it’s worth in that position. Starting at the right, count ones, tens, hundreds, thousands and so on. Each step left makes the same digit worth 10 times as much.

      :::example What is the 4 worth in 3,406,295 miles?
      To read the fleet’s total mileage, I group the digits in threes from the right. The commas show the breaks.

      ${placeChart}

      I say “three million, four hundred six thousand, two hundred ninety-five.”

      The 4 counts hundreds in the thousands group. That’s 400 × 1,000 = **400,000 miles**. The 0 holds the ten-thousands place. I check that 400,000 + 6,000 = 406,000.
      :::

      Now try the middle group **831 thousand**. Think about the position of the 8.

      {{check:0}}

      ### Read a different mileage display

      {{check:2}}

      ## Rounding

      **Rounding** replaces an exact number with a nearby, simpler one that is close enough for the job. The mechanic doesn’t need every mile, just the nearest thousand. Here’s how to find it: locate the two thousands on either side of the reading and choose the closer one.

      :::example What should I tell the mechanic?
      The van is between 47,000 and 48,000 miles. Halfway is **47,500**. The reading of 47,682 is past halfway, so I’d say **about 48,000 miles**.

      ${roundLine}

      I check the distances. It’s 682 miles above 47,000 and only 318 below 48,000. I’d still write **47,682** in the log.
      :::

      ### Which digit decides?

      1. Find the requested place. In 4**7**,682 the 7 counts thousands.
      2. Look one place right. **0–4** means keep the 7. **5–9** means add one, even at exactly halfway. Here the 6 takes us up to 8.
      3. Replace everything to the right with zeros. That gives **48,000**.

      {{check:3}}

      ### Round on your own

      {{check:1}}

      ### Where did the extra hundred come from?

      {{check:4}}

      :::solution What if you need to round a 9 up?
      Round 396 to the nearest ten. The 6 tells you to go up one ten from 390. Ten tens make a hundred, so you carry and get **400**.
      :::

      :::solution Watch another rounding example (optional)
      Listen for how the speaker picks the digit that decides whether to round up.

      {{video}}
      :::

      ## Estimating

      Rounding one reading gave the mechanic a quick, useful number. Rounding several amounts does the same job for a total: it tells you about how large the answer should be before you trust a bill. That rough answer is an **estimate**. Round each amount first, then do the math.

      :::example Does the repair quote look right?
      Parts cost $287 and labor costs $194. I’m combining two charges, so I add. To the nearest hundred, that’s **$300 + $200 = $500**.

      Both amounts rounded up, so the actual bill should be a little lower. The exact sum is **$481**. A total of $4,810 would make me check for an extra zero.
      :::

      {{check:5}}

      ### Plan a trip on your own

      {{check:6}}

      ## The four operations: key words

      Every estimate so far added amounts. Real bills also involve equal groups, and then you have to decide whether to multiply or divide. Key words alone won’t settle it. The word “each” can point to either operation, so ask which quantity is unknown.

      **Add** to combine amounts. **Subtract** to find a difference or what’s left. **Multiply** when you know one group and need the total. **Divide** when you know the total and need one share.

      :::example A crew rents 4 vans for $98 each
      I know one van’s price and need the total, so I **multiply**. I expect about 4 × $100 = $400. The exact charge is 4 × $98 = **$392**.

      Now the crew of 8 splits that bill. I know the total and need one share, so I **divide**. $392 ÷ 8 = **$49 each**. I check that 8 × $49 gets me back to $392.
      :::

      {{check:8}}

      ## Will the budget cover it?

      Now put the pieces together. To decide whether money covers a purchase, choose the operation, estimate the cost, and check the exact amount when the estimate is close to your limit.

      {{check:7}}

      Look back at the van from the start. You’d tell the mechanic **about 48,000 miles** and write **47,682** in the log. The shirts called for the same judgment: an estimate is enough when the answer is far from a limit, and the exact amount matters when it’s close.
    `,
    checks: [
      { type: 'mc', skill: place, stem: 'In the number 5,**8**31,604, what is the value of the digit 8?',
        choices: ['8,000', '80,000', '800,000', '8,000,000'], answer: 2,
        hint: 'Read 831 as hundreds, tens and ones of thousands. Where does the 8 sit?',
        coach: ['That puts the 8 next to the last comma. Which digit is there?',
          'That would put the 8 in the middle of 831. What is one place farther left worth?', null,
          'Eight million is more than the whole number. Which digit is in the millions group?'],
        why: ['The 1 counts thousands.', 'The 3 counts ten-thousands.', null, 'The 5 counts millions.'],
        explain: 'The 8 counts hundreds of thousands. Its value is **800,000**. Adding 30,000 and 1,000 gives 831,000.' },
      { type: 'fill', skill: rounding, stem: 'Round 63,518 to the nearest thousand.', answer: [64000],
        hint: 'Find halfway between 63,000 and 64,000. Which side is 63,518 on?',
        explain: '63,518 is 18 past the halfway point of 63,500. The 5 in the hundreds place rounds the 3 up to 4, giving **64,000**.' },
      { type: 'fill', skill: place, stem: 'A truck has traveled 206,731 miles. How many miles does the digit 6 represent?',
        suffix: 'miles', answer: [6000], hint: 'Count places from the right. Include the zero when you read the number.',
        explain: 'The 6 sits just left of the comma. It stands for **6,000 miles**. The 0 means there are no ten-thousands.' },
      { type: 'mc', skill: rounding, stem: 'Round 32,450 to the nearest hundred. The 4 counts hundreds. Which digit tells you whether to increase it?',
        choices: ['4', '5', '0', '2'], answer: 1,
        hint: 'Which place splits a hundred into ten equal steps?',
        coach: ['The 4 is the digit you might change. Which neighbor decides?', null,
          'The last digit helps when rounding to tens. Which place is next to hundreds?', 'The 2 is left of the 4. Which digit is on the other side?'],
        explain: 'The **5** in the tens place means 50 more than 32,400. Exactly halfway rounds up to **32,500**.' },
      { type: 'mc', skill: rounding, stem: 'Jo says, “2,349 rounds to 2,400 to the nearest hundred because it ends in 9.” What went wrong?',
        choices: ['Jo checked the ones instead of the tens.', 'Jo should have used the 3 to decide.', 'Jo was right because 9 is above 5.'], answer: 0,
        hint: 'Compare 2,349 with the halfway point between 2,300 and 2,400.',
        coach: [null, 'The 3 counts hundreds. Which digit shows how far into that hundred you are?',
          'A final 9 would matter for rounding to tens. Has the number reached 2,350?'],
        explain: 'The tens digit is **4**, so keep the 3. At 2,349 you are still one short of halfway. The nearest hundred is **2,300**.' },
      { type: 'fill', skill: estimate, stem: 'A tire costs $162 and installation costs $38. Round each price to the nearest ten. Fill in the missing amount.\n\n$160 + $[[0]]',
        answer: [40], hint: 'Only the installation charge is missing. Which two tens surround 38?',
        explain: '$38 rounds up to **$40**. The estimate is $160 + $40 = $200. Here the $2 changes cancel out.' },
      { type: 'fill', skill: estimate, stem: 'You plan to drive 186 miles out and 237 miles back by another route. Round each distance to the nearest ten and estimate the total.',
        suffix: 'miles', answer: [430], hint: 'Round each leg separately. Which tens are closest to 186 and 237?',
        explain: '186 rounds up to 190 and 237 rounds up to 240. The trip is about **430 miles**. Adding first would give 423, which rounds to 420. The question asks you to round each leg first.' },
      { type: 'mc', skill: groups, stem: 'You have $150 for 3 work shirts at $51 each, tax included. Can you afford all three?',
        choices: ['Yes. At about $50 each, they fit the budget.', 'No. You’re $1 short.', 'No. You’re $3 short.'], answer: 2,
        reflect: 'When would the estimate alone be enough to make a decision?',
        hint: 'How much did you drop from the price of each shirt? How many shirts are there?',
        coach: ['Rounding to $50 lowered each price. If you put those dollars back, will $150 cover it?',
          'One shirt costs $1 more than the rounded price. How many times do you pay that extra dollar?', null],
        explain: 'The estimate is right at the limit, so check the exact cost. 3 × $51 = $153. You’re **$3 short**. With a $200 budget, even rounding each price up to $60 gives only $180.' },
      { type: 'mc', skill: groups, stem: 'A driver earns $84 for 6 equally paid deliveries. Which quantity is unknown, and how do you find it?',
        choices: ['The total pay, so multiply 6 × $84.', 'The pay for one delivery, so divide $84 ÷ 6.', 'The number of deliveries, so divide 84 ÷ 6.', 'The total pay, so add $84 + 6.'], answer: 1,
        hint: 'Which numbers does the problem already give you? Which one is a total?',
        coach: ['The $84 is already the total for all six. Which amount is still missing?', null,
          'The problem tells you there were 6 deliveries. What don’t you know yet?',
          'Adding dollars to deliveries doesn’t give a dollar amount. How are the 6 deliveries related to $84?'],
        explain: 'You know the total and the number of equal shares, so the unknown is **one delivery’s pay**. $84 ÷ 6 = $14. Check: 6 × $14 = $84.' }
    ],
    keyPoints: [
      'Group digits in threes from the right. Keep zeros in their places.',
      'Look one place right. Keep the target digit for 0–4 or add one for 5–9. Fill the places to its right with zeros.',
      'Round each amount before you estimate. If the result is close to a limit, check the exact amount.',
      'Multiply to find a total for equal groups. Divide a total to find one equal share.'
    ],
    quiz: [
      { type: 'mc', skill: place, followUp: true, stem: 'Which number is **two million, forty thousand, nine**?',
        choices: ['2,040,009', '2,400,009', '2,040,900', '240,009'], answer: 0,
        hint: 'Write three groups. After the first group, each needs three digits.',
        coach: [null, 'Read 400 thousand aloud. Where would the 4 go for forty thousand?',
          'The last group says nine hundred. Which place should hold a single 9?',
          'Count your comma groups. Where is the group for millions?'],
        explain: 'Write 2 million, 040 thousand and 009 ones. The zeros keep the 4 and 9 in place in **2,040,009**.' },
      { type: 'fill', skill: rounding, followUp: true, stem: 'Round 7,862 to the nearest hundred.', answer: [7900],
        hint: 'Which digit sits one place to the right of the hundreds digit?',
        explain: 'The 6 in the tens place puts 7,862 above 7,850. Increase the 8 to 9 and finish with two zeros for **7,900**.' },
      { type: 'mc', skill: estimate, followUp: true, stem: 'Maria drove 312 miles on Monday, 289 miles on Tuesday, and 405 miles on Wednesday. Which is the **best estimate** of the total distance?',
        choices: ['900 miles', '1,000 miles', '1,100 miles', '1,200 miles'], answer: 1,
        hint: 'Round each day’s mileage to the nearest hundred, then add.',
        coach: ['Did you drop 289 to 200? Compare it with 250.', null,
          'Check the first day. Is 312 closer to 300 or 400?', 'Does each day reach the halfway point for rounding up?'],
        explain: 'The first two days are each about 300 miles and the third about 400. That’s **1,000 miles**, close to the exact 1,006.' },
      { type: 'mc', skill: groups, stem: 'A school orders 24 boxes of pencils. Each box holds 144 pencils. How many pencils are ordered?',
        choices: ['168', '2,456', '3,456', '6,000'], answer: 2,
        hint: 'How many pencils are in 20 boxes? How many more are in 4 boxes?',
        coach: ['That adds boxes to pencils. How many groups of 144 do you need?',
          'Try counting 20 boxes first. Does that already exceed your answer?', null,
          'Even 25 boxes of 150 would be under 4,000. Recheck the number of groups.'],
        explain: 'Multiply to combine equal groups. 20 × 144 = 2,880 and 4 × 144 = 576. Together that’s **3,456 pencils**.' },
      { type: 'fill', skill: groups, stem: 'A $1,350 bonus is split equally among 6 workers. How many dollars does each worker get?',
        prefix: '$', answer: [225], hint: 'What amount multiplied by 6 would give the whole bonus?',
        explain: 'Divide $1,350 by 6 to get **$225 per worker**. Six shares of $225 add up to $1,350.' },
      { type: 'dropdown', skill: rounding, stem: 'The number 45,099 rounded to the nearest thousand is [[0]], and rounded to the nearest ten is [[1]].',
        blanks: [{ options: ['44,000', '45,000', '46,000'], answer: 1 }, { options: ['45,090', '45,100', '45,000'], answer: 1 }],
        hint: 'Start from 45,099 each time. Check the hundreds digit for thousands and the ones digit for tens.',
        explain: 'The hundreds digit is 0, so keep **45,000** for the nearest thousand. For tens, the final 9 takes you one ten above 45,090. Carry to get **45,100**.' }
    ],
    recall: [
      { type: 'fill', skill: place, stem: 'A warehouse shipped 1,072,608 parts. How many parts does the digit 7 represent?',
        suffix: 'parts', answer: [70000], hint: 'Read the middle group as thousands. Where does the 7 sit in 072?',
        explain: 'The 7 is in the ten-thousands place. Seven groups of 10,000 give **70,000 parts**.' },
      { type: 'fill', skill: place, stem: 'Write “four million, six thousand, twenty” in digits.',
        answer: [4006020], hint: 'Leave three places for the thousands group and three for the last group.',
        explain: 'The groups are 4, 006 and 020. Put them together to get **4,006,020**.' },
      { type: 'fill', skill: rounding, stem: 'A venue sold 8,950 tickets. Round the count to the nearest hundred.',
        suffix: 'tickets', answer: [9000], hint: 'What is the next hundred after 8,900?',
        explain: '8,950 is exactly halfway. Round up one hundred from 8,900 to **9,000 tickets**.' },
      { type: 'fill', skill: rounding, stem: 'A water meter shows 26,493 gallons. Round to the nearest thousand.',
        suffix: 'gallons', answer: [26000], hint: 'Look at the hundreds digit. Has the reading reached the halfway point?',
        explain: '26,493 is below 26,500. The nearest thousand is **26,000 gallons**.' },
      { type: 'fill', skill: estimate, stem: 'A move costs $349 for the truck and $142 for supplies. Round each charge to the nearest hundred and estimate the total.',
        prefix: '$', answer: [400], hint: 'Compare the charges with $350 and $150 before adding.',
        explain: 'Both amounts round down. $300 + $100 gives **about $400**. The exact $491 is quite a bit higher, so check before setting a budget.' },
      { type: 'fill', skill: estimate, stem: 'Two shifts pack 126 and 168 orders. Round each count to the nearest ten and estimate how many orders they pack together.',
        suffix: 'orders', answer: [300], hint: 'Which multiple of ten is closest to each count?',
        explain: '126 rounds to 130 and 168 rounds to 170. Together that’s **about 300 orders**.' },
      { type: 'fill', skill: groups, stem: 'A café buys 16 trays of 24 eggs each. How many eggs does it buy?',
        suffix: 'eggs', answer: [384], hint: 'Combine the eggs in 10 trays and 6 more trays.',
        explain: '16 × 24 = 240 + 144 = **384 eggs**. That’s close to 16 × 25 = 400.' },
      { type: 'fill', skill: groups, stem: 'Five tenants share a $365 heating bill equally. How much does each tenant pay?',
        prefix: '$', answer: [73], hint: 'How many equal payments make up the $365 total?',
        explain: '$365 ÷ 5 = **$73 each**. Five payments of $73 cover the bill.' }
    ]
  });

  // Headings below are kept from the earlier version for saved bookmarks. New items are appended.
  const wpFacts = 'Pick out the facts the question needs';
  const wpSteps = 'Plan a multi-step problem';
  const wpRate = 'Use a rate formula';

  L({
    id: 'm-word-problems',
    guided: true,
    objectives: ['Use a 4-step plan for any word problem', 'Pick out the important information', 'Plan the steps of a multi-step problem', 'Check whether an answer makes sense'],
    examples: {
      [wpFacts]: 'The 4-step plan',
      [wpSteps]: 'Multi-step problems',
      [wpRate]: 'Distance and cost formulas'
    },
    body: `
      **Quick check** · A sandwich costs $7 and a drink costs $2. You buy 3 sandwiches and 1 drink. What do you pay?

      :::solution Check your total
      Three sandwiches cost 3 × $7 = $21. Add one $2 drink for **$23**. Multiply for equal groups, then add the separate item.
      :::

      Your car needs 2 new tires at $89 each. The shop charges a $15 disposal fee for each old tire and offers a free air check. You have $200. Before you calculate, which numbers will you use? Which can you leave out?

      ## The 4-step plan

      A **word problem** describes a situation in words and leaves it to you to decide what to calculate. Most GED math questions are word problems. The arithmetic is often familiar; the challenge is choosing *what* to calculate. A plan is a fixed set of questions you ask every time, in the same order, so you always know where to start.

      :::steps
      1. **Understand the question.** Read the last sentence first. What are they asking for: dollars, minutes, how many more?
      2. **Find the facts you need.** Some problems include extra numbers you won’t use.
      3. **Choose the operation(s) and solve.** Write a short number sentence before you calculate.
      4. **Check.** Does the answer make sense? Is it in the right units? Is it close to an estimate?
      :::

      :::example A phone plan costs $45 per month plus a one-time $30 activation fee. Jada has paid for 8 months. She also bought a $25 case. How much has she paid for the **plan** so far?
      1. **Question:** The last sentence asks for the *plan* total, not everything Jada spent.
      2. **Facts:** I need $45 per month, 8 months and the $30 fee. The $25 case is **extra information**.
      3. **Solve:** Eight equal months means multiply, then add the one-time fee. 45 × 8 + 30 = 360 + 30 = **$390**.
      4. **Check:** About $50 × 8 = $400. My answer is close, and it’s in dollars.
      :::

      If you watch the video, listen for what the speaker reads first and why.

      {{video}}

      {{check:0}}

      ### Spot the extra fact

      {{check:2}}

      ## Multi-step problems

      A **multi-step problem** asks for an answer you can’t reach in one calculation, because you first need a number the problem doesn’t give you. Many GED problems need two or three steps. The key question is “What do I need to know *first*?”

      :::example A family drives 420 miles. Their car gets 28 miles per gallon. Gas costs $3.50 per gallon. How much will gas cost for the trip?
      The price is per gallon, so I can’t find the cost until I know the gallons.
      - First, gallons needed: 420 ÷ 28 = **15 gallons**
      - Then, cost: 15 × $3.50 = **$52.50**

      I check with friendlier numbers: about 420 ÷ 30 = 14 gallons at about $3.50 is near $50.
      :::

      ### Find the first step

      {{check:3}}

      ### Plan one on your own

      {{check:4}}

      ### Write the setup expression

      Many GED questions ask you to choose a **setup expression** — the arithmetic expression that represents the steps without solving for the final number. Match each action in the story to an operation, keep one-time fees or discounts outside repeated multiplication, and use parentheses whenever an addition or subtraction must happen before multiplying or dividing.

      :::example Five friends order 4 pizzas at $16 each, apply a $12 group coupon to the order, and split the remaining bill equally. Which expression shows what each friend pays?
      - Four pizzas: 4 × 16
      - Minus the one-time $12 coupon: 4 × 16 − 12
      - Split the *entire* bill among 5 people, so wrap the numerator in parentheses: **(4 × 16 − 12) ÷ 5**
      I check with numbers: 64 − 12 = 52, and 52 ÷ 5 = $10.40 each. Without parentheses, ÷ 5 would divide only the $12 coupon.
      :::

      {{check:8}}

      {{check:9}}

      ## Distance and cost formulas

      A **formula** is a rule written with letters that stand for quantities. A **rate** compares two different units, such as miles per hour or dollars per gallon. Rates appear in travel, pay and shopping problems, and two formulas that use them show up all the time. Both are on the GED formula sheet.

      - **Distance = rate × time**   (d = rt)
      - **Total cost = number of units × price per unit**

      :::example A bus travels at 55 miles per hour for 3 hours. How far does it go?
      I know the rate and the time and want the distance. d = rt = 55 × 3 = **165 miles**. Each hour adds 55 miles, so 3 hours should be a bit under 3 × 60 = 180.
      :::

      What if the time is the missing number? The bus covers 55 miles each hour, so 165 miles takes as many hours as there are 55s in 165: 165 ÷ 55 = 3 hours. That’s why **t = d ÷ r**. When the rate is missing, share the distance equally over the hours: 165 ÷ 3 = 55 miles per hour, so **r = d ÷ t**.

      {{check:7}}

      {{check:1}}

      ## Where did this solution go wrong?

      Step 4 of the plan, checking, means asking whether an answer is sensible in size and units. It catches mistakes that a calculator won’t. Use that check on someone else’s work.

      {{check:5}}

      > [!strategy] Work backward from the answer choices
      > On multiple-choice questions, you can try each answer choice in the problem and see which one works. It takes time, so save it for questions where you are stuck.

      > [!strategy] Write it down
      > You get an erasable note board on the real test. Writing each step helps prevent careless mistakes.

      ## Is $200 enough for the tires?

      Go back to the tire question from the start of the lesson. Use all four steps.

      {{check:6}}
    `,
    checks: [
      { type: 'mc', skill: wpFacts, stem: 'Tickets to a show cost $18 each. Parking costs $10 per car. Five friends ride together in one car. They also spend $22 on snacks. What is the total cost of **tickets and parking**?', choices: ['$100', '$122', '$140', '$90'], answer: 0,
        hint: 'Read the last sentence again. Which costs does it name? How many cars park?',
        coach: [null, 'That includes the snacks. Does the question ask about snacks?', 'Did you charge parking for each friend? They share one car.', 'That covers the tickets. What else does the question include?'],
        explain: 'Tickets: 5 × 18 = 90. One car parks: + 10. Total **$100**. The snacks are extra information.' },
      { type: 'fill', skill: wpRate, stem: 'A cyclist rides 36 miles in 3 hours. What is her average speed in miles per hour?', answer: [12], suffix: 'miles per hour',
        hint: 'Miles per hour means miles divided by hours.',
        explain: 'r = d ÷ t = 36 ÷ 3 = **12 mph**.' },
      { type: 'mc', skill: wpFacts, stem: 'Rosa earns $15 an hour. On Saturday she works 6 hours. She drives 12 miles to the job. How much does she earn on Saturday? Which fact is **not** needed?',
        choices: ['$15 an hour', '6 hours', '12 miles', 'All three facts are needed.'], answer: 2,
        hint: 'Earnings depend on pay and time. Which fact describes something else?',
        coach: ['Without the hourly pay, can you find any dollar amount?', 'Without the hours, how would you know how many $15 payments she gets?', null, 'Does the distance she drives change what she is paid?'],
        explain: 'Pay for the day is 15 × 6 = $90. The **12 miles** tell you about her commute, not her earnings.' },
      { type: 'fill', skill: wpSteps, stem: 'A van uses 1 gallon of gas every 18 miles. A delivery route is 270 miles. Gas costs $3.20 a gallon. You need the gas cost, but the price is per gallon. First step: how many gallons does the route use?',
        suffix: 'gallons', answer: [15], hint: 'How many groups of 18 miles fit in 270 miles?',
        explain: '270 ÷ 18 = **15 gallons**. The next step would be 15 × $3.20 = $48.' },
      { type: 'fill', skill: wpSteps, stem: 'A printer prints 40 pages per minute. You need 25 copies of a 48-page manual. How many minutes will the job take?',
        suffix: 'minutes', answer: [30], hint: 'What total do you need before you can use the printing speed?',
        explain: 'First find the pages: 25 × 48 = 1,200 pages. Then 1,200 ÷ 40 = **30 minutes**.' },
      { type: 'mc', skill: wpRate, stem: 'Leo wants to know how long a 210-mile drive takes at 60 miles per hour. He writes 210 × 60 = 12,600 hours. What went wrong?',
        choices: ['He should divide distance by rate: 210 ÷ 60 = 3.5 hours.', 'He should divide rate by distance: 60 ÷ 210 hours.', 'He should add: 210 + 60 = 270 hours.', 'Nothing. The answer is correct.'], answer: 0,
        hint: 'Is 12,600 hours a sensible length for a car trip? In d = rt, which quantity is missing?',
        coach: [null, 'That answer is less than one hour. Could you drive 210 miles that fast at 60 mph?', 'Adding miles to miles per hour doesn’t give hours. Which formula connects them?', 'Twelve thousand hours is more than a year. Does that make sense?'],
        explain: 'Time is the missing quantity, so t = d ÷ r = 210 ÷ 60 = **3.5 hours**. Multiplying would only make sense if he knew the time and wanted the distance.' },
      { type: 'mc', skill: wpFacts, stem: 'Two new tires cost $89 each. The shop charges a $15 disposal fee for each old tire and offers a free air check. You have $200. Is that enough?',
        choices: ['Yes, with $22 left over.', 'Yes, with $7 left over.', 'No, you are $8 short.', 'No, you are $30 short.'], answer: 2,
        reflect: 'Which fact did you decide to leave out, and why?',
        hint: 'Find the cost of the tires and the cost of the fees. How many fees do you pay?',
        coach: ['You covered the tires. What about the disposal fees?', 'Did you charge one disposal fee? There are two old tires.', null, 'That is the total of the fees. How does the total bill compare with $200?'],
        explain: 'Tires: 2 × $89 = $178. Fees: 2 × $15 = $30. Total **$208**, so you are **$8 short**. The free air check adds nothing.' },
      { type: 'mc', skill: wpRate, stem: 'A delivery route is 180 miles. The van averages 45 miles per hour. Which calculation gives the driving time in hours?',
        choices: ['180 × 45', '180 ÷ 45', '45 ÷ 180', '180 − 45'], answer: 1,
        hint: 'Which quantity is missing: distance, rate or time? How many 45-mile hours fit in 180 miles?',
        coach: ['Multiplying rate by time gives distance. Do you already know the distance?', null,
          'That puts the speed over the distance, which gives less than one. Could 180 miles take under an hour at 45 mph?',
          'Subtracting miles per hour from miles doesn’t give hours. Which formula links all three?'],
        explain: 'Time is missing, so t = d ÷ r = **180 ÷ 45** = 4 hours. Check: 45 × 4 = 180 miles.' },
      { type: 'mc', skill: wpSteps, stem: 'A catering order includes 6 sandwich trays at $15 each plus a $30 delivery fee. Five departments split the total bill equally. Which expression gives each department’s share?',
        choices: ['6 × (15 + 30) ÷ 5', '(6 × 15 + 30) ÷ 5', '6 × 15 + 30 ÷ 5', '(6 + 15 + 30) ÷ 5'], answer: 1,
        hint: 'Only the 6 trays cost $15 each, and the whole bill must be totaled before dividing by 5.',
        coach: ['Parentheses around 15 + 30 charge the $30 delivery fee six times. Is delivery charged per tray?', null,
          'Without parentheses around 6 × 15 + 30, ÷ 5 divides only the delivery fee by 5. Group the full bill first.',
          'Adding 6 and 15 treats the number of trays as dollars. How do you find the cost of 6 trays?'],
        explain: 'Tray cost is 6 × 15, add the one-time 30 fee, and wrap the whole bill in parentheses before dividing by 5: **(6 × 15 + 30) ÷ 5** ($24 each).' },
      { type: 'mc', skill: wpSteps, stem: 'A store sells 4 jackets at $38 each, applies a $20 coupon to the total order, and adds $9 shipping. Which expression gives the final cost?',
        choices: ['4 × (38 − 20) + 9', '4 × 38 − (20 + 9)', '4 × 38 − 20 + 9', '(4 + 38) − 20 + 9'], answer: 2,
        hint: 'Notice that the $20 coupon applies once to the total order, while $9 shipping is added.',
        coach: ['Parentheses around 38 − 20 take $20 off every jacket instead of once off the total.',
          'Subtracting (20 + 9) takes away the shipping cost instead of adding it.', null,
          'Adding 4 + 38 combines the number of jackets with the price of one jacket. Multiply 4 × 38 instead.'],
        explain: 'Four jackets cost 4 × 38, subtract the one-time $20 coupon, and add $9 shipping: **4 × 38 − 20 + 9** ($141).' }
    ],
    keyPoints: ['Read the question first so you know what you are solving for.', 'Leave out facts that don’t affect the answer.', 'In a multi-step problem, ask what you need to know first.', 'd = rt and total cost = units × price per unit are on the formula sheet.', 'Check that your answer makes sense and has the right units.'],
    quiz: [
      { type: 'mc', skill: wpSteps, followUp: true, stem: 'Devon earns $16 per hour. Last week he worked 38 hours. He also gets a $50 weekly bonus for perfect attendance, which he earned. How much did he earn last week?', choices: ['$608', '$658', '$800', '$558'], answer: 1,
        hint: 'Find the hourly pay first. What do you add after that?',
        coach: ['That is his hourly pay. Did he earn anything else last week?', null,
          'Did you round the hours to 50? Multiply $16 by the 38 hours he worked.',
          'He earned the bonus. Does it add to his pay or come out of it?'],
        explain: '16 × 38 = 608, plus the 50 bonus = **$658**.' },
      { type: 'fill', skill: wpRate, followUp: true, stem: 'A train travels at 64 miles per hour. How many miles does it travel in 4.5 hours?', answer: [288], suffix: 'miles',
        hint: 'You know the rate and the time. Which formula gives the distance?',
        explain: 'd = rt = 64 × 4.5 = **288 miles**.' },
      { type: 'mc', skill: wpRate, stem: 'A case of 24 water bottles costs $6.00. What is the cost per bottle?', choices: ['$0.20', '$0.25', '$0.40', '$4.00'], answer: 1,
        hint: 'Cost per bottle means total cost divided by the number of bottles.',
        coach: ['Multiply $0.20 by 24 bottles. Do you get $6.00?', null,
          'Multiply $0.40 by 24 bottles. Is that more than the $6.00 case?',
          'That is 24 ÷ 6, bottles per dollar. Which quantity goes first for dollars per bottle?'],
        explain: 'Price per unit = total ÷ units = 6.00 ÷ 24 = **$0.25**.' },
      { type: 'mc', skill: wpSteps, stem: 'Keisha has $500. She pays $235 for rent and $68 for groceries. Then she gets paid $310. How much money does she have now?', choices: ['$197', '$507', '$1,113', '$813'], answer: 1,
        hint: 'Work through the events in order: two payments out, then one in.',
        coach: ['That is what she had after paying the bills. What happened next?', null,
          'Did you add the bills? Rent and groceries are money going out.',
          'Start again in order: $500 minus both bills, then add the $310 paycheck.'],
        explain: '500 − 235 − 68 = 197. Then 197 + 310 = **$507**.' },
      { type: 'fill', skill: wpSteps, stem: 'A recipe uses 3 cups of flour to make 24 cookies. How many cups of flour are needed to make 96 cookies?', answer: [12], suffix: 'cups',
        hint: 'How many batches of 24 cookies make 96?',
        explain: '96 cookies is 96 ÷ 24 = 4 batches. 4 × 3 = **12 cups**.' },
      { type: 'mc', skill: wpRate, stem: 'A delivery van drives 252 miles in 6 hours. At the same rate, how long will it take to drive 378 miles?', choices: ['7 hours', '8 hours', '9 hours', '10 hours'], answer: 2,
        hint: 'Find the speed first, then use it with the new distance.',
        coach: ['Multiply 7 hours by the van’s speed. Does it reach 378 miles?',
          'Find the speed first: 252 ÷ 6. How many of those hours fit in 378 miles?', null,
          'At 42 miles per hour, 10 hours covers 420 miles. Is that farther than the trip?'],
        explain: 'Rate: 252 ÷ 6 = 42 mph. Time: 378 ÷ 42 = **9 hours**.' },
      { type: 'fill', skill: wpFacts, followUp: true, stem: 'A plumber charges $65 per hour plus a $40 trip fee. She arrived at 9 a.m., worked 3 hours and replaced 2 pipes, which the customer had already bought. How much does the customer owe the plumber?',
        prefix: '$', answer: [235], hint: 'Which facts change the plumber’s charge? Which describe something else?',
        explain: 'Labor: 3 × $65 = $195. Add the $40 trip fee for **$235**. The arrival time and the pipes don’t change her charge.' },
      { type: 'mc', skill: wpSteps, stem: 'A community center orders 5 folding tables at $75 each, receives a $40 bulk discount on the order, and pays $25 for delivery. Which expression represents the final bill?',
        choices: ['5 × (75 − 40) + 25', '5 × 75 + 40 − 25', '(5 × 75) ÷ 40 + 25', '5 × 75 − 40 + 25'], answer: 3,
        hint: 'Multiply tables by price first, then subtract the single discount and add delivery.',
        coach: ['That takes $40 off each table instead of once off the order.',
          'Check the signs: a discount reduces the bill and delivery adds to it.',
          'Dividing by 40 does not subtract a $40 discount.', null],
        explain: 'Table total is 5 × 75, then subtract the 40 discount and add 25 delivery: **5 × 75 − 40 + 25** ($360).' }
    ],
    recall: [
      { type: 'fill', skill: wpFacts, stem: 'A gym charges $25 a month and a $50 sign-up fee. It offers 12 classes a week. You join for 6 months. How much do you pay in total?',
        prefix: '$', answer: [200], hint: 'Which facts are about cost? Which one only describes the gym?',
        explain: '6 × $25 = $150. Add the $50 fee for **$200**. The number of classes doesn’t affect the cost.' },
      { type: 'fill', skill: wpFacts, stem: 'A bakery sells muffins for $3 each. It opened at 6 a.m. and sold 84 muffins by noon. Each muffin weighs 4 ounces. How much money did the muffins bring in?',
        prefix: '$', answer: [252], hint: 'Money in depends on two facts. Which are they?',
        explain: '84 × $3 = **$252**. The opening time and the weight are extra.' },
      { type: 'fill', skill: wpSteps, stem: 'A painter needs 3 gallons of paint for each of 4 rooms. Paint costs $28 a gallon. What will the paint cost?',
        prefix: '$', answer: [336], hint: 'Find the total number of gallons first.',
        explain: '3 × 4 = 12 gallons. 12 × $28 = **$336**.' },
      { type: 'fill', skill: wpSteps, stem: 'You earn $18 an hour and work 35 hours this week. You pay $95 for a bus pass. How much of this week’s pay is left?',
        prefix: '$', answer: [535], hint: 'What do you need to know before you can subtract the bus pass?',
        explain: '18 × 35 = $630. Then $630 − $95 = **$535**.' },
      { type: 'fill', skill: wpRate, stem: 'A truck travels 390 miles in 6 hours. What is its average speed?',
        suffix: 'miles per hour', answer: [65], hint: 'Rate equals distance divided by time.',
        explain: '390 ÷ 6 = **65 miles per hour**.' },
      { type: 'fill', skill: wpRate, stem: 'A runner keeps a pace of 6 miles per hour. How many hours does it take to run 15 miles?',
        suffix: 'hours', answer: [2.5], hint: 'You know the distance and the rate. Which one do you divide by?',
        explain: 't = d ÷ r = 15 ÷ 6 = **2.5 hours**.' },
      { type: 'mc', skill: wpSteps, stem: 'An electrician charges $70 per hour for 4 hours, gives a $30 discount on the total bill, and adds $45 for parts. Which expression gives the total charge?',
        choices: ['4 × 70 − 30 + 45', '4 × (70 − 30) + 45', '4 × 70 + 30 + 45', '70 ÷ 4 − 30 + 45'], answer: 0,
        hint: 'Multiply hours by rate first, subtract the single discount, and add parts.',
        coach: [null, 'Parentheses around 70 − 30 take $30 off every hour instead of once off the bill.',
          'A discount reduces the bill rather than adding $30.',
          'Multiply 4 hours by $70/hour rather than dividing 70 by 4.'],
        explain: 'Labor is 4 × 70, minus the 30 discount, plus 45 for parts: **4 × 70 − 30 + 45** ($295).' }
    ]
  });

  const sgCompare = 'Compare signed numbers and find absolute value';
  const sgAdd = 'Add and subtract signed numbers';
  const sgMult = 'Multiply and divide signed numbers';

  L({
    id: 'm-signed-numbers',
    guided: true,
    objectives: ['Place negative numbers on a number line', 'Add, subtract, multiply and divide signed numbers', 'Find absolute value'],
    examples: {
      [sgCompare]: 'The number line',
      [sgAdd]: 'Adding signed numbers',
      [sgMult]: 'Multiplying and dividing'
    },
    body: `
      **Quick check** · Your account has $40. You pay a $55 bill. How much more money did you need?

      :::solution Check your subtraction
      $55 − $40 = **$15**. If the bank lets the payment go through, your balance shows that shortfall as **−$15**.
      :::

      Your bank balance is **−$35**. A $50 deposit arrives, then a $22 charge goes through. Will you end up above zero or below? Make a guess before you work it out.

      **Signed numbers** are positive and negative numbers. They describe temperatures below zero, money owed and drops in price.

      ## The number line

      A **negative number** is less than zero and is written with a minus sign, like −5. A **number line** puts every number in order along a line: zero in the middle, positive numbers to the right and negative numbers to the left. Picturing numbers this way shows which one is larger and which way a change moves you.

      <div class="figure"><svg viewBox="0 0 560 70" width="560" role="img" aria-label="Number line from -6 to 6">
        <line x1="20" y1="35" x2="540" y2="35" stroke="#1b2533" stroke-width="2"/>
        <polygon points="540,35 530,30 530,40" fill="#1b2533"/><polygon points="20,35 30,30 30,40" fill="#1b2533"/>
        <g font-size="14" text-anchor="middle" fill="#1b2533">
          <line x1="40" y1="28" x2="40" y2="42" stroke="#1b2533"/><text x="40" y="60">−6</text>
          <line x1="120" y1="28" x2="120" y2="42" stroke="#1b2533"/><text x="120" y="60">−4</text>
          <line x1="200" y1="28" x2="200" y2="42" stroke="#1b2533"/><text x="200" y="60">−2</text>
          <line x1="280" y1="24" x2="280" y2="46" stroke="#1b2533" stroke-width="2"/><text x="280" y="62" font-weight="700">0</text>
          <line x1="360" y1="28" x2="360" y2="42" stroke="#1b2533"/><text x="360" y="60">2</text>
          <line x1="440" y1="28" x2="440" y2="42" stroke="#1b2533"/><text x="440" y="60">4</text>
          <line x1="520" y1="28" x2="520" y2="42" stroke="#1b2533"/><text x="520" y="60">6</text>
          <text x="150" y="16" fill="#b91c1c">smaller ←</text><text x="420" y="16" fill="#15803d">→ larger</text>
        </g></svg></div>

      Numbers get **larger to the right** and **smaller to the left**.

      :::example Which is colder, −2°F or −5°F?
      I picture a thermometer laid on its side. −5 is farther left than −2, so it’s smaller. **−5°F is colder**, and −2 > −5. The bigger digit doesn’t make a negative number larger. It makes it farther below zero.
      :::

      {{check:2}}

      ## Absolute value

      Sometimes you only care how far a number is from zero, not which side it’s on. A debt of $7 and savings of $7 are the same size. The **absolute value** of a number is its distance from 0. Distance is never negative. It is written with bars: |−7| = 7 and |7| = 7. You’ll use absolute value to state the rules for adding signed numbers.

      ${absLine}

      {{check:3}}

      ### Distance between two numbers and midpoints

      Absolute value also measures the **distance between any two points** *a* and *b* on a number line: subtract them in either order and take the absolute value, **|a − b|**. Why does that work even with negative numbers? Subtracting finds the gap between the two positions, and the absolute value bars drop any negative sign so distance is always positive. A **midpoint** is the point halfway between two points on a number line, found by averaging their positions: **\\frac{a + b}{2}**.

      :::example Find the distance and midpoint between −4 and 3
      - **Distance:** |−4 − 3| = |−7| = **7 units** (or |3 − (−4)| = |7| = 7 — either order gives the same gap).
      - **Midpoint:** \\frac{−4 + 3}{2} = \\frac{−1}{2} = **−0.5**. Both −4 and 3 sit 3.5 units from −0.5.
      :::

      ${distMidLine}

      {{check:10}}

      {{check:11}}

      {{check:13}}

      ## Adding signed numbers

      Adding a signed number applies a change. A positive number moves you right on the number line, like money coming in. A negative number moves you left, like money owed. This section shows how to tell where you land, starting with the bank balance kind of problem.

      :::example You owe $9 and pay back $4
      Owing $9 puts me at −9. Paying back $4 moves me 4 steps toward zero, to the right.

      ${addLine}

      The payment cancels part of the debt but not all of it. I land at −5, so I still owe $5: (−9) + 4 = **−5**.
      :::

      Try the next one before you calculate.

      {{check:8}}

      That decision is the whole rule. **Different signs** pull in opposite directions, so they cancel. Subtract the smaller absolute value from the larger. The number farther from zero decides the sign: (−9) + 4 = −5, but 9 + (−4) = 5. Equal distances cancel to 0.

      {{check:4}}

      **Same signs** push the same way. If you owe $4 and borrow $6 more, you owe $10: (−4) + (−6) = **−10**. Add the absolute values and keep the shared sign.

      {{check:9}}

      If you watch the video, listen for how the speaker decides which direction to move on the number line.

      {{video}}

      ## Subtracting signed numbers

      Subtracting finds a difference or takes an amount away. With negative numbers, taking away can make a number larger, which surprises many people. What does 5 − (−2) mean? Watch what happens as the number you subtract gets smaller.

      | Problem | Answer |
      |---|---|
      | 5 − 2 | 3 |
      | 5 − 1 | 4 |
      | 5 − 0 | 5 |
      | 5 − (−1) | 6 |
      | 5 − (−2) | 7 |

      Each time you subtract one less, the answer goes up by one. The pattern keeps going past zero, so subtracting a negative moves you **right**. In money terms, if the bank removes a $2 charge it made by mistake, you’re $2 better off.

      That gives a method that always works: **change subtraction into adding the opposite.** Keep the first number, change minus to plus, and change the sign of the second number. Then use the addition rules.

      - 5 − (−3) = 5 + 3 = **8**
      - −2 − 6 = −2 + (−6) = **−8**
      - −7 − (−10) = −7 + 10 = **3**

      ${subLines}

      {{check:0}}

      ### Where did this go off track?

      {{check:5}}

      ## Multiplying and dividing

      Multiplying repeats a change a number of times, and dividing splits a change into equal parts. You already know how to do both. The only new question is whether the answer is positive or negative.

      :::example A stock drops $3 a day for 4 days
      Each day is a change of −3, repeated 4 times: (−3) + (−3) + (−3) + (−3) = −12. So (4)(−3) = **−12**, a $12 drop. A positive times a negative is negative.
      :::

      What about a negative times a negative? You can’t picture “−2 days,” so follow the pattern instead.

      | Problem | Answer |
      |---|---|
      | (−3)(2) | −6 |
      | (−3)(1) | −3 |
      | (−3)(0) | 0 |
      | (−3)(−1) | 3 |
      | (−3)(−2) | 6 |

      Each step down the table, the answer rises by 3. To keep the pattern going past zero, (−3)(−1) has to be **3**. Two negatives give a positive.

      | Signs | Result |
      |---|---|
      | positive × positive, negative × negative | **positive** |
      | positive × negative, negative × positive | **negative** |

      Division follows the same sign rules because it undoes multiplication. Since (−6)(−4) = 24, it follows that 24 ÷ (−4) = −6. Other examples: −30 ÷ 5 = −6 and −18 ÷ (−3) = 6.

      > [!key] Count the negatives
      > When multiplying several numbers, an **even** number of negatives gives a positive answer. An **odd** number gives a negative answer.

      {{check:1}}

      {{check:6}}

      ### Zero and dividing by zero

      Zero follows strict rules in multiplication and division. Any number multiplied by 0 equals **0**. Dividing 0 by a nonzero number also equals **0**: 0 ÷ 5 = 0 because 5 × 0 = 0 (sharing $0 among 5 people gives $0 each). By contrast, **dividing by zero is undefined** — a calculation with no valid number as an answer. Why? Asking for 5 ÷ 0 asks, “What number times 0 equals 5?” No number works, because every number times 0 gives 0! So you can never have 0 as a divisor or denominator (5 ÷ 0 and \\frac{5}{0} are both **undefined**).

      {{check:12}}

      > [!warn] Calculator tip
      > On the TI-30XS, type negative numbers with the **(−)** key, not the minus key. Use parentheses: (−5)² = 25, but −5² = −25.

      ## Back to the bank balance

      Now answer the question from the start. A deposit is a positive change and a charge is a negative one, so you can add them to the balance in order.

      {{check:7}}
    `,
    checks: [
      { type: 'fill', skill: sgAdd, stem: 'Find the value: −8 − (−3)', answer: [-5],
        hint: 'Rewrite the subtraction as adding the opposite of −3.',
        explain: 'Keep, change, change: −8 + 3 = **−5**.' },
      { type: 'mc', skill: sgMult, stem: 'What is (−2)(5)(−3)?', choices: ['−30', '30', '−10', '6'], answer: 1,
        hint: 'Count the negative factors. Is the count even or odd?',
        coach: ['How many negative signs are there? What does an even count give?', null, 'That is (−2)(5). Did you include the −3?', 'Did you add instead of multiply?'],
        explain: 'Two negatives (an even number), so the answer is positive: 2 × 5 × 3 = **30**.' },
      { type: 'mc', skill: sgCompare, stem: 'At 7 a.m. it was −8°F in one town and −3°F in another. Which statement is true?',
        choices: ['−8 > −3, so the first town was warmer.', '−3 > −8, so the second town was warmer.', 'They are the same temperature.'], answer: 1,
        hint: 'Which number is farther to the right on the number line?',
        coach: ['Eight degrees below zero is farther below zero than three. Which is colder?', null, 'Both are below zero, but are they the same distance below?'],
        explain: '−3 is to the right of −8, so **−3 > −8**. The second town was warmer.' },
      { type: 'fill', skill: sgCompare, stem: 'Evaluate: |−9| + |4|', answer: [13],
        hint: 'Find each distance from 0 first. Distances are never negative.',
        explain: '|−9| = 9 and |4| = 4. 9 + 4 = **13**.' },
      { type: 'fill', skill: sgAdd, stem: 'Find (−12) + 5. The larger absolute value is 12, and that number is negative. What is the sum?', answer: [-7],
        hint: 'Subtract the absolute values, then keep the sign of −12.',
        explain: '12 − 5 = 7. The −12 has the larger absolute value, so the sum is **−7**.' },
      { type: 'mc', skill: sgAdd, stem: 'Ana says 4 − (−6) = −2. Where did her work go off track?',
        choices: ['She treated it as 4 + (−6) instead of 4 + 6.', 'She should have multiplied: 4 × 6 = 24.', 'Nothing. −2 is correct.', 'She should have subtracted 4 from 6.'], answer: 0,
        hint: 'Rewrite the subtraction as adding the opposite. What is the opposite of −6?',
        coach: [null, 'There is no multiplication here. What does subtracting a negative become?', 'Picture taking away a $6 debt from $4. Are you worse off?', 'Order matters in subtraction. Start from 4. What does subtracting −6 do?'],
        explain: 'Subtracting −6 means adding 6. 4 + 6 = **10**. Ana kept the minus sign on the 6, which gave 4 − 6.' },
      { type: 'fill', skill: sgMult, stem: 'Find −56 ÷ 8.', answer: [-7],
        hint: 'Divide the numbers, then decide the sign. How many negatives are there?',
        explain: '56 ÷ 8 = 7. One negative gives a negative result: **−7**.' },
      { type: 'mc', skill: sgAdd, stem: 'Your bank balance is −$35. A $50 deposit arrives, then a $22 charge goes through. What is the new balance?',
        choices: ['$7', '−$7', '−$107', '$37'], answer: 1, reflect: 'Did your earlier guess match? What made the difference?',
        hint: 'Work in order: −35 + 50 first, then subtract 22.',
        coach: ['You’re above zero after the deposit. Is $15 enough to cover $22?', null, 'Did you subtract the deposit? A deposit adds money.', 'Check the sign of the starting balance. Is −35 + 50 equal to 85?'],
        explain: '−35 + 50 = 15. Then 15 − 22 = **−7**. The account ends $7 below zero.' },
      { type: 'mc', skill: sgAdd, stem: 'Your balance is −$10. You deposit $6. Before you add, will the balance still be negative?',
        choices: ['Yes. The $6 deposit covers only part of the $10 owed.', 'No. A deposit always makes the balance positive.', 'No. The deposit cancels the debt exactly.', 'Yes, and it drops further to −$16.'], answer: 0,
        hint: 'Which is farther from zero, the debt or the deposit?',
        coach: [null, 'Picture −10 on the number line. Do 6 steps to the right reach zero?',
          'For the debt to cancel exactly, how large would the deposit need to be?',
          'A deposit adds money. Which way does it move you on the number line?'],
        explain: 'The debt is 10 from zero and the deposit only 6, so you stay below zero. −10 + 6 = **−4**. You still owe $4.' },
      { type: 'fill', skill: sgAdd, stem: 'A credit card shows a balance of −$6. You charge $9 more to the card. Write the new balance as a signed number of dollars.',
        answer: [-15], hint: 'Does a new charge move the balance toward zero or farther from it?',
        explain: 'Both amounts are money owed, so they push the same way. (−6) + (−9) = **−15**. You now owe $15.' },
      { type: 'mc', skill: sgCompare, stem: 'On a number line, point A is at −6 and point B is at 5. What is the distance |−6 − 5| between A and B?',
        choices: ['−11', '1', '11', '−1'], answer: 2,
        hint: 'Subtract the coordinates, then take the positive distance inside the absolute value bars.',
        coach: ['Distance is never negative. What does |−11| equal?', 'Count steps from −6 up to 0 and then to 5. Is that only 1 unit?', null, 'Subtracting 5 from −6 moves farther left to −11, and distance is positive.'],
        explain: '|−6 − 5| = |−11| = **11**. From −6 to 0 is 6 units, and from 0 to 5 is 5 more, for 11 units total.' },
      { type: 'fill', skill: sgCompare, stem: 'Point P is at −8 and point Q is at 2 on a number line. What number is the **midpoint** halfway between P and Q?',
        answer: [-3], hint: 'Average the two coordinates: add them and divide by 2.',
        explain: '\\frac{−8 + 2}{2} = \\frac{−6}{2} = **−3**. Both −8 and 2 are 5 units away from −3.' },
      { type: 'mc', skill: sgMult, stem: 'Compare 0 ÷ (−7) and (−7) ÷ 0. Which statement is true?',
        choices: ['0 ÷ (−7) is undefined, and (−7) ÷ 0 = 0.', '0 ÷ (−7) = 0, and (−7) ÷ 0 is undefined.', 'Both expressions equal 0.', 'Both expressions equal −7.'], answer: 1,
        hint: 'Test each with multiplication: what number times the divisor gives the starting number?',
        coach: ['0 ÷ (−7) = 0 because (−7) × 0 = 0. Can any number times 0 equal −7?', null,
          'You cannot divide by zero: no number times 0 equals −7.', 'Multiplying any number by 0 gives 0, never −7.'],
        explain: '0 ÷ (−7) = **0** (because −7 × 0 = 0), while (−7) ÷ 0 is **undefined** (no number times 0 equals −7).' },
      { type: 'mc', skill: sgCompare, stem: 'Mia says the distance between −3 and 8 on a number line is 5 because 8 − 3 = 5. What went wrong?',
        choices: ['Nothing. The distance is 5.', 'The distance is −11 because −3 − 8 = −11.', 'She dropped the negative sign on −3. The distance is |8 − (−3)| = 11.', 'She should average the numbers to get 2.5.'], answer: 2,
        hint: 'Picture −3 and 8 on opposite sides of zero. How far apart are they?',
        coach: ['5 is the distance between positive 3 and 8. Is −3 on the same side of zero as 8?',
          'Distance is always positive. What does |−3 − 8| equal?', null, 'Averaging finds the midpoint (2.5), not the distance between them.'],
        explain: '−3 is 3 units left of zero and 8 is 8 units right of zero: |8 − (−3)| = |8 + 3| = **11**.' }
    ],
    keyPoints: ['Numbers increase to the right on a number line. −3 is greater than −8.', 'Absolute value is distance from 0, so it is never negative.', 'Subtracting a negative is the same as adding a positive.', 'Same signs multiply to positive. Different signs multiply to negative.'],
    quiz: [
      { type: 'mc', skill: sgAdd, followUp: true, stem: 'At 6 a.m. the temperature was −4°F. By noon it rose 15 degrees. What was the temperature at noon?', choices: ['−19°F', '−11°F', '11°F', '19°F'], answer: 2,
        hint: 'Rising means adding. Start at −4 and move 15 to the right.',
        coach: ['Rising moves up the scale. Did you move down instead?',
          'Did you subtract 4 from 15 and keep the negative sign? Which number is farther from zero?', null,
          'The morning started below zero. Did you start at 4 instead of −4?'],
        explain: '−4 + 15 = **11°F**.' },
      { type: 'fill', skill: sgCompare, stem: 'Evaluate: |−12| − |5|', answer: [7],
        hint: 'Find each absolute value first, then subtract.',
        explain: '|−12| = 12 and |5| = 5. So 12 − 5 = **7**.' },
      { type: 'mc', skill: sgCompare, followUp: true, stem: 'Which list is in order from **least to greatest**?', choices: ['−1, −3, 0, 2', '−3, −1, 0, 2', '0, −1, −3, 2', '2, 0, −1, −3'], answer: 1,
        hint: 'The least number is farthest left on the number line.',
        coach: ['Which is farther left on the number line, −1 or −3?', null,
          'Least to greatest starts with the number farthest left. Is 0 the smallest here?',
          'This list runs from greatest to least. Which end should come first?'],
        explain: 'Farthest left on the number line is smallest: **−3, −1, 0, 2**.' },
      { type: 'fill', skill: sgMult, followUp: true, stem: 'Evaluate: −48 ÷ (−6)', answer: [8],
        hint: 'How many negative signs are there?',
        explain: 'Negative ÷ negative = positive. 48 ÷ 6 = **8**.' },
      { type: 'mc', skill: sgAdd, stem: 'A diver is 35 feet below sea level (−35 ft). She rises 12 feet, then dives down 20 feet. What is her new position?', choices: ['−43 ft', '−27 ft', '−3 ft', '−67 ft'], answer: 0,
        hint: 'Rising adds. Diving down subtracts. Work in order.',
        coach: [null, 'Rising 12 feet brings her closer to the surface. Did you move her down for the rise and up for the dive?',
          'Diving down 20 feet takes her deeper. Should you add or subtract the 20?',
          'Rising 12 feet moves her up. Did you subtract it as well?'],
        explain: '−35 + 12 − 20 = −23 − 20 = **−43 ft**.' },
      { type: 'drag', skill: sgAdd, stem: 'Drag each expression into the box that describes its value.', items: ['−3 − (−7)', '(−4)(−2)', '−9 + 2', '−15 ÷ 3', '|−6|', '−2 − 5'], targets: [{ label: 'Positive', answer: [0, 1, 4] }, { label: 'Negative', answer: [2, 3, 5] }],
        hint: 'Find each value. For subtraction, add the opposite first.',
        explain: '−3 − (−7) = 4, (−4)(−2) = 8, |−6| = 6 are **positive**. −9 + 2 = −7, −15 ÷ 3 = −5, −2 − 5 = −7 are **negative**.' },
      { type: 'fill', skill: sgCompare, stem: 'At midnight the temperature is −7°C and at noon it is 11°C. How many degrees apart are the two temperatures (|11 − (−7)|)?',
        suffix: '°C', answer: [18], hint: 'Subtract −7 from 11, or count from −7 up to 0 and then to 11.',
        explain: '|11 − (−7)| = |11 + 7| = **18°C**.' },
      { type: 'fill', skill: sgCompare, stem: 'Point M is halfway between −12 and 4 on a number line. What number is at point M?',
        answer: [-4], hint: 'Add the two coordinates and divide by 2.',
        explain: '\\frac{−12 + 4}{2} = \\frac{−8}{2} = **−4**.' },
      { type: 'mc', skill: sgMult, stem: 'Which expression is **undefined**?',
        choices: ['0 ÷ 9', '−9 ÷ 9', '9 ÷ 0', '0 × (−9)'], answer: 2,
        hint: 'Which calculation tries to divide by zero?',
        coach: ['0 ÷ 9 = 0 because 9 × 0 = 0.', '−9 ÷ 9 = −1.', null, '0 × (−9) = 0.'],
        explain: 'Dividing by zero is **undefined**: no number times 0 equals 9, so **9 ÷ 0** has no value.' }
    ],
    recall: [
      { type: 'fill', skill: sgAdd, stem: 'A freezer is at −18°C. During a power cut it warms by 11 degrees. What is the new temperature in °C?',
        answer: [-7], hint: 'Warming adds. Which has the larger absolute value, −18 or 11?',
        explain: '−18 + 11 = **−7°C**.' },
      { type: 'fill', skill: sgAdd, stem: 'Evaluate: −6 − (−15)', answer: [9],
        hint: 'Subtracting −15 is the same as adding what?',
        explain: '−6 + 15 = **9**.' },
      { type: 'mc', skill: sgCompare, stem: 'Which number is the greatest?', choices: ['−12', '−4', '−7', '−20'], answer: 1,
        hint: 'Which is closest to zero on the negative side?',
        explain: '**−4** is farthest right of these on the number line.' },
      { type: 'fill', skill: sgCompare, stem: 'Evaluate: |−20| − |−8|', answer: [12],
        hint: 'Both absolute values are positive distances.',
        explain: '20 − 8 = **12**.' },
      { type: 'fill', skill: sgMult, stem: 'Evaluate: (−3)(−4)(−2)', answer: [-24],
        hint: 'Count the negative factors.',
        explain: 'Three negatives is odd, so the product is negative. 3 × 4 × 2 = 24, giving **−24**.' },
      { type: 'fill', skill: sgMult, stem: 'A tank loses 72 gallons evenly over 9 hours. What is the change in gallons per hour?', answer: [-8],
        hint: 'A loss is a negative change. Divide it by the hours.',
        explain: '−72 ÷ 9 = **−8 gallons per hour**.' },
      { type: 'fill', skill: sgCompare, stem: 'Evaluate |−14 − 3|, the distance between −14 and 3 on a number line.',
        answer: [17], hint: 'Simplify inside the bars first, then take the positive distance.',
        explain: '|−14 − 3| = |−17| = **17**.' },
      { type: 'fill', skill: sgCompare, stem: 'What number is halfway between −10 and 6 on a number line?',
        answer: [-2], hint: 'Average the two numbers: (a + b) ÷ 2.',
        explain: '\\frac{−10 + 6}{2} = \\frac{−4}{2} = **−2**.' },
      { type: 'mc', skill: sgMult, stem: 'What is the value of 0 ÷ (−12), and what about −12 ÷ 0?',
        choices: ['0 ÷ (−12) is undefined; −12 ÷ 0 = 0', 'Both equal 0', '0 ÷ (−12) = −12; −12 ÷ 0 = 0', '0 ÷ (−12) = 0; −12 ÷ 0 is undefined'], answer: 3,
        hint: 'Zero divided by a nonzero number is 0, while dividing by zero has no answer.',
        coach: ['Check which position has zero: 0 ÷ (−12) asks what times −12 is 0.', 'You cannot divide by zero.', 'Check (−12) × (−12) = 144, not 0.', null],
        explain: '0 ÷ (−12) = **0**, while −12 ÷ 0 is **undefined**.' }
    ]
  });

  const ooOrder = 'Use the order of operations';
  const ooGroup = 'Simplify grouping symbols and fraction bars';

  L({
    id: 'm-order-ops',
    guided: true,
    objectives: ['Use the order of operations correctly', 'Simplify expressions with parentheses, exponents and fraction bars'],
    examples: {
      [ooOrder]: 'The order: PEMDAS',
      [ooGroup]: 'Grouping symbols and fraction bars'
    },
    body: `
      **Quick check** · What is 3^2?

      :::solution Check the exponent
      3^2 means 3 × 3 = **9**. It is not 3 × 2. The small raised number tells how many times to use the base as a factor.
      :::

      You buy 3 tacos at $2 each and one $4 drink. A coworker writes the total as 4 + 3 × 2. Working left to right gives $14. Multiplying first gives $10. Which one matches what you paid? Decide before you open the answer.

      :::solution Check your thinking
      You paid **$10**: $6 for the tacos plus $4 for the drink. The 3 × 2 stands for one cost, so it has to be worked out before you add the drink. Everyone who writes math follows the same order of operations, so an expression like this means one thing to every reader.
      :::

      ## The order: PEMDAS

      An **expression** is a group of numbers and operations, such as 4 + 3 × 2. An **operation** is a calculation such as adding or multiplying. When an expression has more than one operation, the **order of operations** is the agreed sequence for working it out, so every reader gets the same answer. PEMDAS is a memory aid for that sequence.

      :::key Please Excuse My Dear Aunt Sally
      1. **P**arentheses (and other grouping symbols like brackets [ ] and fraction bars)
      2. **E**xponents (and roots)
      3. **M**ultiplication and **D**ivision, **from left to right**
      4. **A**ddition and **S**ubtraction, **from left to right**
      :::

      Why this order? Each step bundles numbers together before the next step uses them. An exponent is shorthand for repeated multiplication, so it stays attached to its base: 2 × 4^2 means 2 groups of 16, not 8 squared. Multiplication bundles equal groups the way the taco price did, so it happens before those groups are added to anything else. Parentheses let a writer override all of this.

      > [!warn] The most common mistake
      > Multiplication does **not** always come before division. They have equal rank: work left to right. The same is true for addition and subtraction.
      > 12 ÷ 3 × 2 means split 12 into 3 equal groups, then take 2 of those groups. That’s 4 × 2 = **8**, not 12 ÷ 6 = 2.

      :::example Simplify 20 − 2 × (3 + 1)^2
      I scan for parentheses first and find 3 + 1.
      - Parentheses: 3 + 1 = 4 → 20 − 2 × 4^2
      - Exponent: 4^2 = 16 → 20 − 2 × 16
      - Multiply: 2 × 16 = 32 → 20 − 32
      - Subtract: **−12**

      If I had subtracted first, 18 × 16 would give 288, a very different answer. Rewriting the whole line after each step keeps me from skipping one.
      :::

      If you watch the video, listen for what the speaker does when two operations have equal rank.

      {{video}}

      ### Which step comes first?

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Grouping symbols and fraction bars

      **Grouping symbols** mark part of an expression that must be worked out as a unit before anything else. They include parentheses ( ), brackets [ ], **absolute value bars | |**, and fraction bars. They’re how a writer says “do this part first” when the usual order wouldn’t. Some expressions put one group inside another. Work from the innermost grouping outward, and use the full order of operations inside each group.

      :::example Simplify 2[5 + (6 − 2) × 3]
      I start with the innermost parentheses: 6 − 2 = 4. The brackets now hold 5 + 4 × 3. Inside them, multiplication still comes first, so 5 + 12 = 17. Finally, 2 × 17 = **34**.
      :::

      **Absolute value bars | |** both group everything inside them *and* turn a negative result inside into its positive distance from zero. A number written right next to the bars means multiply, just like parentheses — so simplify inside and take the absolute value *before* multiplying by the number outside.

      :::example Simplify −20|17 − 34|
      - Simplify inside the bars first: 17 − 34 = −17 → −20|−17|
      - Take the absolute value: |−17| = 17 → −20(17)
      - Multiply: **−340**
      Watch out: multiplying −20 by −17 before taking the absolute value would give +340, the wrong sign. Always turn |−17| into +17 first.
      :::

      A fraction bar is a grouping symbol too. It means “divide the whole top by the whole bottom,” so each part gets simplified first.

      :::example Simplify \\frac{8 + 4}{6 − 2}
      Top: 8 + 4 = 12. Bottom: 6 − 2 = 4. Then 12 ÷ 4 = **3**. Dividing 4 by 6 first would split the top and bottom apart and change the meaning.
      :::

      {{check:4}}

      {{check:5}}

      {{check:7}}

      {{check:8}}

      > [!tip] The calculator follows PEMDAS too
      > The TI-30XS uses the correct order automatically. But when you type a fraction like the one above, you must add parentheses: (8 + 4) ÷ (6 − 2).

      {{check:1}}

      ## Write the bill as one expression

      Writing an expression is the reverse of simplifying one: you turn a situation into numbers and operations. The order of operations tells you whether the expression needs parentheses to mean what you intend.

      {{check:6}}

      This bill works like the taco order. A repeated cost has to be multiplied before a one-time amount is added. Because the order of operations already puts multiplication first, your coworker’s 4 + 3 × 2 was correct after all: it means $10, with no parentheses needed.
    `,
    checks: [
      { type: 'fill', skill: ooOrder, stem: 'Simplify: 18 − 12 ÷ 4 + 1', answer: [16],
        hint: 'Find the division first. Then add and subtract from left to right.',
        explain: 'Divide first: 12 ÷ 4 = 3. Then left to right: 18 − 3 = 15, 15 + 1 = **16**.' },
      { type: 'mc', skill: ooGroup, stem: 'Which expression equals 25?', choices: ['5 + 4 × 4', '(5 + 4) × 5', '3^2 + 4^2', '50 ÷ 5 × 2'], answer: 2,
        hint: 'Evaluate each one carefully using PEMDAS.',
        coach: ['Multiply before adding. What is 4 × 4?', 'Parentheses first: what is 5 + 4? Then multiply by 5.', null, 'Divide and multiply left to right. What is 50 ÷ 5?'],
        explain: 'A: 5 + 16 = 21. B: 9 × 5 = 45. C: 9 + 16 = **25**. D: 10 × 2 = 20.' },
      { type: 'mc', skill: ooOrder, stem: 'In 30 − 6 ÷ 3 × 2, which operation do you do first?',
        choices: ['30 − 6', '6 ÷ 3', '3 × 2'], answer: 1,
        hint: 'Division and multiplication rank above subtraction. Between ÷ and ×, which comes first reading left to right?',
        coach: ['Subtraction waits until all multiplying and dividing are done.', null, 'Multiplication and division have equal rank. Which one is farther left?'],
        explain: '**6 ÷ 3 = 2** comes first. Then 2 × 2 = 4, and 30 − 4 = 26.' },
      { type: 'mc', skill: ooOrder, stem: 'Kim simplifies 10 − 4 + 3 as 10 − 7 = 3. What went wrong?',
        choices: ['She added before subtracting. Working left to right gives 6 + 3 = 9.', 'Nothing. Addition always comes first.', 'She should have multiplied 4 × 3.'], answer: 0,
        hint: 'Addition and subtraction have equal rank. Which direction do you work?',
        coach: [null, 'PEMDAS lists A before S, but they share a rank. Which one is farther left?', 'There is no multiplication sign in this expression.'],
        explain: 'Work left to right: 10 − 4 = 6, then 6 + 3 = **9**. Adding 4 + 3 first changes the meaning.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: 2(5 + 3)^2 − 10', answer: [118],
        hint: 'Parentheses, then the exponent, then multiply by 2.',
        explain: '5 + 3 = 8. 8^2 = 64. 2 × 64 = 128. 128 − 10 = **118**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: \\frac{20 − 2}{3 × 2}', answer: [3],
        hint: 'Simplify the top and the bottom separately before dividing.',
        explain: 'Top: 18. Bottom: 6. 18 ÷ 6 = **3**.' },
      { type: 'mc', skill: ooOrder, stem: 'A repair shop charges $15 an hour for 3 hours plus a $20 fee. Which expression gives the bill?',
        choices: ['15 + 3 × 20', '20 + 15 × 3', '(20 + 15) × 3', '15 × (3 + 20)'], answer: 1, reflect: 'Why don’t you need parentheses in the correct expression?',
        hint: 'Which two numbers multiply? The fee is charged once.',
        coach: ['That multiplies the fee by 3 hours. Is the fee charged each hour?', null, 'That charges the fee every hour. Is it a one-time fee?', 'That adds hours to dollars. What should multiply the hourly rate?'],
        explain: '**20 + 15 × 3** = 20 + 45 = $65. Multiplication comes first, so no parentheses are needed.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: 6 − 3|4 − 9|', answer: [-9],
        hint: 'Simplify inside the absolute value bars first, take its positive value, then multiply by 3 before subtracting.',
        explain: '4 − 9 = −5, and |−5| = 5. Then 3 × 5 = 15, and 6 − 15 = **−9**.' },
      { type: 'mc', skill: ooGroup, stem: 'To simplify −4|5 − 11|, Eli writes −4(−6) = 24. What went wrong?',
        choices: ['Nothing. Two negatives always multiply to 24.', 'Eli forgot to take the absolute value of −6 before multiplying. |−6| = 6, so −4 × 6 = −24.', 'Eli should subtract 5 from 11 to get 6, then add −4 to get 2.', 'Eli should distribute −4 inside the bars: |−20 + 44| = 24.'], answer: 1,
        hint: 'What do the absolute value bars do to −6 before you multiply by −4?',
        coach: ['Absolute value bars are not ordinary parentheses; they make −6 positive first.', null,
          'A number right next to the bars means multiply, not add.', 'You cannot distribute a negative multiplier inside absolute value bars.'],
        explain: 'First simplify inside: 5 − 11 = −6. Then take the absolute value: |−6| = 6. Finally multiply: −4 × 6 = **−24**.' }
    ],
    keyPoints: ['Parentheses, Exponents, Multiply/Divide (left to right), Add/Subtract (left to right).', 'Multiplication and division share a rank, and so do addition and subtraction.', 'Fraction bars act like parentheses. Simplify the top and bottom first.', 'Use parentheses on the calculator when entering fractions.'],
    quiz: [
      { type: 'fill', skill: ooOrder, followUp: true, stem: 'Simplify: 4 + 6 × 2', answer: [16],
        hint: 'Which comes first, adding or multiplying?',
        explain: 'Multiply first: 6 × 2 = 12. Then 4 + 12 = **16**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: (9 − 3)^2 ÷ 4', answer: [9],
        hint: 'Parentheses, exponent, then divide.',
        explain: 'Parentheses: 6. Exponent: 36. Divide: 36 ÷ 4 = **9**.' },
      { type: 'mc', skill: ooOrder, stem: 'Simplify: 24 ÷ 4 × 3 − 2', choices: ['0', '16', '4', '20'], answer: 1,
        hint: 'Divide and multiply from left to right before you subtract.',
        coach: ['That multiplies 4 × 3 first. Between ÷ and ×, which comes first reading left to right?', null,
          'Divide, then multiply, then subtract. What is 24 ÷ 4?',
          'You found 24 ÷ 4 × 3 = 18. Is the 2 added or subtracted?'],
        explain: 'Left to right for ÷ and ×: 24 ÷ 4 = 6, 6 × 3 = 18. Then 18 − 2 = **16**.' },
      { type: 'mc', skill: ooGroup, followUp: true, stem: 'Simplify: 3[2 + (10 − 4) ÷ 2]', choices: ['12', '15', '24', '9'], answer: 1,
        hint: 'Start with the innermost parentheses and work outward.',
        coach: ['Inside the brackets, divide before adding. What is 6 ÷ 2?', null,
          'Did you include the ÷ 2? Divide 6 by 2 before adding it to 2.',
          'You found 6 ÷ 2 = 3. What else is inside the brackets with it?'],
        explain: 'Inner parentheses: 10 − 4 = 6. Then 6 ÷ 2 = 3. Brackets: 2 + 3 = 5. Then 3 × 5 = **15**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: \\frac{5^2 − 1}{2 × 3}', answer: [4],
        hint: 'Simplify the top and the bottom separately.',
        explain: 'Top: 25 − 1 = 24. Bottom: 6. 24 ÷ 6 = **4**.' },
      { type: 'mc', skill: ooOrder, stem: 'Which shows the correct **first step** to simplify 7 − 2^3 + 4 × 5?', choices: ['7 − 2 = 5', '2^3 = 8', '4 × 5 = 20', '3 + 4 = 7'], answer: 1,
        hint: 'There are no parentheses. What comes next in the order?',
        coach: ['Subtraction comes last. Which operations rank above it?', null,
          'Multiplication waits for one other operation here. Which one?',
          'The 3 is an exponent, not a number to add. What does 2^3 mean?'],
        explain: 'There are no parentheses, so **exponents** come first: 2³ = 8.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: −8|6 − 13|', answer: [-56],
        hint: 'Find |6 − 13| first, then multiply by −8.',
        explain: '6 − 13 = −7, |−7| = 7, and −8 × 7 = **−56**.' },
      { type: 'mc', skill: ooGroup, stem: 'Simplify: 12 + 2|3 − 10| ÷ 7', choices: ['10', '14', '2', '−2'], answer: 1,
        hint: 'Absolute value bars first, then multiply and divide left to right, then add.',
        coach: ['Did you keep −7 inside without taking its absolute value?', null,
          'You found 2 × 7 ÷ 7 = 2. Remember to add 12.', 'Absolute value turns −7 into +7 before multiplying.'],
        explain: '|3 − 10| = |−7| = 7. Then 2 × 7 ÷ 7 = 2, and 12 + 2 = **14**.' }
    ],
    recall: [
      { type: 'fill', skill: ooOrder, stem: 'Simplify: 40 − 8 × 3 + 2', answer: [18],
        hint: 'Multiply first, then work left to right.',
        explain: '8 × 3 = 24. 40 − 24 = 16. 16 + 2 = **18**.' },
      { type: 'fill', skill: ooOrder, stem: 'Simplify: 36 ÷ 6 × 2 + 1', answer: [13],
        hint: 'Division and multiplication go left to right.',
        explain: '36 ÷ 6 = 6. 6 × 2 = 12. 12 + 1 = **13**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: 5 + 2(7 − 4)^2', answer: [23],
        hint: 'Parentheses, exponent, multiply, then add.',
        explain: '7 − 4 = 3. 3^2 = 9. 2 × 9 = 18. 5 + 18 = **23**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: \\frac{3 × 8}{10 − 4}', answer: [4],
        hint: 'Treat the top and bottom as if each had parentheses.',
        explain: 'Top: 24. Bottom: 6. 24 ÷ 6 = **4**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: −15|8 − 12|', answer: [-60],
        hint: 'Evaluate inside the absolute value bars first, then multiply by −15.',
        explain: '|8 − 12| = |−4| = 4, and −15 × 4 = **−60**.' },
      { type: 'fill', skill: ooGroup, stem: 'Simplify: 30 − 4|2 − 7|', answer: [10],
        hint: 'Take the absolute value of 2 − 7, multiply by 4, then subtract from 30.',
        explain: '|2 − 7| = |−5| = 5. Then 4 × 5 = 20, and 30 − 20 = **10**.' }
    ]
  });

  const fcFactor = 'Find factors and primes';
  const fcGcf = 'Find the GCF';
  const fcLcm = 'Find the LCM';

  L({
    id: 'm-factors',
    guided: true,
    objectives: ['Find factors and multiples', 'Identify prime numbers', 'Find the GCF and LCM and know when to use each'],
    examples: {
      [fcFactor]: 'Factors',
      [fcGcf]: 'Greatest Common Factor (GCF)',
      [fcLcm]: 'Least Common Multiple (LCM)'
    },
    body: `
      **Quick check** · Can 24 chairs be set in rows of 5 with none left over?

      :::solution Check the division
      24 ÷ 5 = 4 rows with **4 chairs left over**, so no. Rows of 4, 6 or 8 would work because those numbers divide 24 evenly.
      :::

      You have 24 cookies and 36 crackers. You want identical snack plates with nothing left over. What is the greatest number of plates you can make? Make a guess, then see how to be sure.

      Factors and multiples help you simplify fractions, add fractions and solve “when will they happen together?” problems.

      ## Factors

      **Factors** of a number divide into it evenly, with no remainder. Factors of 18: **1, 2, 3, 6, 9, 18**. The factors tell you every way to split a number into equal groups, which is exactly what the chair question asked.

      :::example List the factors of 18
      I test divisors in order and write each one with its partner: 1 × 18, 2 × 9, 3 × 6. Next is 4, which doesn’t divide 18. 5 doesn’t either. The next pair would be 6 × 3, which I already have, so I stop.
      :::

      {{check:2}}

      A **prime number** has exactly two factors: 1 and itself. The first primes are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. The number 1 is **not** prime because it has only one factor.

      {{check:3}}

      ## Multiples

      **Multiples** are what you get when you multiply a number by 1, 2, 3 and so on, the numbers you reach when you count by that number. Multiples of 6: 6, 12, 18, 24, 30, … They tell you when something that repeats, such as a bus every 6 minutes, will reach a given number.

      Factors and multiples describe the same fact from opposite sides. Take 3 × 4 = 12.

      - “Does 3 divide 12 evenly?” Yes, so **3 is a factor of 12**.
      - “Will I reach 12 counting by 3s?” Yes, so **12 is a multiple of 3**.

      A number has a short list of factors, none bigger than the number itself. Its multiples start at the number and never run out. Keep that difference in mind: the GCF comes from the short list of factors, and the LCM comes from the endless list of multiples.

      {{check:7}}

      ## Greatest Common Factor (GCF)

      A **common factor** is a factor that two numbers share. The **greatest common factor (GCF)** is the largest one: the largest number that divides evenly into both numbers. It answers the snack plate question, because the number of plates has to split both foods evenly.

      :::example How many snack plates?
      Each plate gets the same share of both foods, so the number of plates must divide 24 and 36.
      - Factors of 24: 1, 2, 3, 4, 6, 8, **12**, 24
      - Factors of 36: 1, 2, 3, 4, 6, 9, **12**, 18, 36
      - GCF = **12 plates**, each with 2 cookies and 3 crackers. I check: 12 × 2 = 24 and 12 × 3 = 36.
      :::

      Use the GCF to **split things into equal groups** with nothing left over and to **simplify fractions**.

      {{check:8}}

      {{check:0}}

      ## Least Common Multiple (LCM)

      Now turn the question around. Instead of splitting what you have, you’re waiting for two counts to land on the same number. A **common multiple** is a number on both lists of multiples. The **least common multiple (LCM)** is the smallest one: the smallest number that both numbers divide into evenly.

      :::example Find the LCM of 6 and 8.
      Any common multiple has to appear on the list of multiples of 8. So I count by 8s and test each one for 6. Counting by the larger number gets there in fewer steps.
      - 8 ÷ 6 leaves a remainder.
      - 16 ÷ 6 leaves a remainder.
      - **24** ÷ 6 = 4, so 24 is on both lists. LCM = **24**
      :::

      Use the LCM when things **repeat** and you want to know when they line up, and to find **common denominators**.

      {{check:9}}

      If you watch the video, listen for how the speaker decides between GCF and LCM.

      {{video}}

      ### Where did this go off track?

      {{check:4}}

      {{check:5}}

      > [!key] Which one?
      > “Largest equal groups” → **GCF**. “When will they happen at the same time again?” → **LCM**.

      {{check:1}}

      ## Choose GCF or LCM

      Word problems rarely say “GCF” or “LCM.” You have to decide from the situation whether you’re splitting things into equal groups or waiting for repeating counts to line up.

      {{check:6}}

      The snack plates from the start were the same kind of problem. You were splitting 24 cookies and 36 crackers into equal groups, so the GCF of 12 gave the greatest number of plates.
    `,
    checks: [
      { type: 'fill', skill: fcGcf, stem: 'What is the GCF of 30 and 45?', answer: [15],
        hint: 'List the factors of each number. Which shared factor is largest?',
        explain: 'Factors of 30: 1, 2, 3, 5, 6, 10, **15**, 30. Factors of 45: 1, 3, 5, 9, **15**, 45. GCF = **15**.' },
      { type: 'mc', skill: fcLcm, stem: 'One bus leaves the station every 12 minutes. Another leaves every 15 minutes. Both just left together. In how many minutes will they leave together again?', choices: ['3', '27', '60', '180'], answer: 2,
        hint: 'The time must be a multiple of 12 and of 15. What is the smallest one?',
        coach: ['That is the GCF. Does a bus leave after 3 minutes?', 'Adding the times doesn’t line up the schedules. Is 27 a multiple of 12?', null, '180 works, but is there an earlier time both buses leave?'],
        explain: 'This is an LCM problem. Multiples of 12: 12, 24, 36, 48, **60**. Multiples of 15: 15, 30, 45, **60**. Answer: **60 minutes**.' },
      { type: 'fill', skill: fcFactor, stem: 'The factor pairs of 36 are 1 × 36, 2 × 18, 3 × 12, 4 × 9 and 6 × [[0]].', answer: [6],
        hint: 'What number times 6 makes 36?',
        explain: '6 × **6** = 36. When a pair repeats a number, you have found every pair.' },
      { type: 'mc', skill: fcFactor, stem: 'Which number is prime?', choices: ['21', '27', '31', '39'], answer: 2,
        hint: 'Try dividing each number by 3.',
        coach: ['21 = 3 × 7. Does it have more than two factors?', '27 = 3 × 9. Does it have more than two factors?', null, '39 = 3 × 13. Does it have more than two factors?'],
        explain: '**31** has only the factors 1 and 31. The others are each divisible by 3.' },
      { type: 'mc', skill: fcLcm, stem: 'Dee says the LCM of 4 and 6 is 24 because 4 × 6 = 24. What went wrong?',
        choices: ['24 is a common multiple, but 12 is smaller.', 'She should add: 4 + 6 = 10.', 'Nothing. Multiplying always gives the LCM.', 'The LCM is 2, the largest shared factor.'], answer: 0,
        hint: 'List a few multiples of 6. Does 4 divide any of them before 24?',
        coach: [null, 'Is 10 a multiple of 4?', 'Multiplying gives a common multiple. Is it always the least one? Check 12.', 'That describes the GCF. Which word in LCM means a multiple?'],
        explain: 'Multiples of 6: 6, **12**. 12 ÷ 4 = 3, so the LCM is **12**. Multiplying works for some pairs, but not when the numbers share a factor.' },
      { type: 'fill', skill: fcLcm, stem: 'Find the LCM of 9 and 12.', answer: [36],
        hint: 'List multiples of 12 and stop when 9 divides one evenly.',
        explain: 'Multiples of 12: 12, 24, **36**. 36 ÷ 9 = 4, so the LCM is **36**.' },
      { type: 'mc', skill: fcGcf, stem: 'A gardener has 32 tulips and 40 daffodils. She wants identical rows, each with both kinds of flowers, and none left over. Which method finds the greatest number of rows, and what is it?',
        choices: ['GCF: 8 rows', 'LCM: 160 rows', 'GCF: 4 rows', 'LCM: 8 rows'], answer: 0, reflect: 'Which words in the question told you to use the GCF?',
        hint: 'Is she splitting flowers into equal groups or waiting for something to repeat?',
        coach: [null, 'She has only 72 flowers. Could she fill 160 rows?', '4 rows works, but is it the greatest number?', 'The number is right, but splitting into equal groups uses which method?'],
        explain: 'Equal groups with nothing left over → **GCF**. The GCF of 32 and 40 is **8**, so 8 rows of 4 tulips and 5 daffodils.' },
      { type: 'dropdown', skill: fcFactor, stem: 'Counting by 4s gives 4, 8, 12, 16, 20. So 20 is a [[0]] of 4, and 4 is a [[1]] of 20.',
        blanks: [{ options: ['factor', 'multiple'], answer: 1 }, { options: ['factor', 'multiple'], answer: 0 }],
        hint: 'Which number did you reach by counting? Which one divides the other evenly?',
        explain: 'Counting by 4s reaches 20, so 20 is a **multiple** of 4. And 4 divides 20 evenly (20 ÷ 4 = 5), so 4 is a **factor** of 20.' },
      { type: 'fill', skill: fcGcf, stem: 'Factors of 16: 1, 2, 4, 8, 16\n\nFactors of 40: 1, 2, 4, 5, 8, 10, 20, 40\n\nWhat is the GCF of 16 and 40?',
        answer: [8], hint: 'Which numbers appear on both lists? Which of those is largest?',
        explain: 'The common factors are 1, 2, 4 and 8. The greatest is **8**. Check: 16 ÷ 8 = 2 and 40 ÷ 8 = 5, with nothing left over.' },
      { type: 'mc', skill: fcLcm, stem: 'Multiples of 9 are 9, 18, 27, 36, … What is the LCM of 6 and 9?',
        choices: ['9', '18', '27', '54'], answer: 1,
        hint: 'Test the multiples of 9 in order. Which is the first one that 6 divides evenly?',
        coach: ['Does 6 divide 9 evenly?', null, 'Does 6 divide 27 evenly? Was there an earlier multiple that works?',
          '6 × 9 = 54 is a common multiple. Is there a smaller one on the list?'],
        explain: '9 ÷ 6 leaves a remainder, but 18 ÷ 6 = 3. The first multiple of 9 that 6 divides is **18**.' }
    ],
    keyPoints: ['Factors divide evenly into a number. Multiples are the number times 1, 2, 3 and so on.', 'Find factors in pairs and stop when the pairs repeat.', 'Prime numbers have exactly two factors. 1 is not prime.', 'Use the GCF for equal groups. Use the LCM for repeating events and common denominators.'],
    quiz: [
      { type: 'multi', skill: fcFactor, followUp: true, stem: 'Which of these are prime numbers?', choices: ['1', '7', '9', '13', '21', '29'], answer: [1, 3, 5],
        hint: 'A prime has exactly two factors. Try small divisors like 3.',
        explain: '7, 13 and 29 have only two factors. 1 is not prime; 9 = 3 × 3; 21 = 3 × 7.' },
      { type: 'fill', skill: fcLcm, followUp: true, stem: 'Find the LCM of 4 and 10.', answer: [20],
        hint: 'List multiples of 10. Which is the first one 4 divides?',
        explain: 'Multiples of 10: 10, **20**. 20 is also a multiple of 4. LCM = **20**.' },
      { type: 'mc', skill: fcGcf, followUp: true, stem: 'A teacher has 28 pencils and 42 erasers. She wants to make identical kits with no supplies left over. What is the greatest number of kits she can make?', choices: ['7', '14', '2', '84'], answer: 1,
        hint: 'The number of kits must divide both 28 and 42.',
        coach: ['7 kits works. Is there a larger number that divides both 28 and 42?', null,
          '2 kits works, but could you make more with nothing left over?',
          '84 is a common multiple. Can you make more kits than you have pencils?'],
        explain: 'Equal groups with nothing left over → GCF of 28 and 42 = **14** kits (each with 2 pencils and 3 erasers).' },
      { type: 'mc', skill: fcFactor, stem: 'Which number is a factor of 48 but **not** a factor of 36?', choices: ['4', '6', '12', '16'], answer: 3,
        hint: 'Divide 36 by each choice. Which leaves a remainder?',
        coach: ['36 ÷ 4 = 9. Is 4 a factor of 36?', '36 ÷ 6 = 6. Is 6 a factor of 36?', '36 ÷ 12 = 3. Is 12 a factor of 36?', null],
        explain: '48 ÷ 16 = 3, but 36 ÷ 16 is not a whole number. **16** works.' },
      { type: 'fill', skill: fcLcm, stem: 'Hot dogs come in packs of 8. Buns come in packs of 6. What is the smallest number of hot dogs you can buy to have exactly the same number of hot dogs and buns?', answer: [24],
        hint: 'The number must be a multiple of 8 and of 6.',
        explain: 'LCM of 8 and 6 = **24** (3 packs of hot dogs, 4 packs of buns).' },
      { type: 'mc', skill: fcGcf, stem: 'What is the GCF of 18, 27 and 45?', choices: ['3', '6', '9', '18'], answer: 2,
        hint: 'Find the largest number that divides all three.',
        coach: ['3 divides all three. Is there a larger number that does?', 'Does 6 divide 27 evenly?', null, 'Does 18 divide 27 evenly?'],
        explain: '9 divides 18, 27 and 45 evenly, and no larger number does. GCF = **9**.' }
    ],
    recall: [
      { type: 'mc', skill: fcFactor, stem: 'Which number has exactly two factors?', choices: ['15', '23', '25', '33'], answer: 1,
        hint: 'Test small divisors like 3 and 5.',
        explain: '**23** is prime. 15 = 3 × 5, 25 = 5 × 5 and 33 = 3 × 11.' },
      { type: 'fill', skill: fcFactor, stem: 'How many factors does 20 have?', answer: [6],
        hint: 'List the factor pairs: 1 × 20, 2 × 10, …',
        explain: 'The pairs are 1 × 20, 2 × 10 and 4 × 5, so 20 has **6 factors**.' },
      { type: 'fill', skill: fcGcf, stem: 'A florist has 36 roses and 48 carnations. What is the greatest number of identical bouquets she can make with none left over?', answer: [12],
        hint: 'Find the largest number that divides 36 and 48.',
        explain: 'The GCF of 36 and 48 is **12**. Each bouquet gets 3 roses and 4 carnations.' },
      { type: 'fill', skill: fcGcf, stem: 'What is the GCF of 42 and 56?', answer: [14],
        hint: 'Try factors of 42 from largest to smallest.',
        explain: '42 = 14 × 3 and 56 = 14 × 4. No larger number divides both. GCF = **14**.' },
      { type: 'fill', skill: fcLcm, stem: 'One light blinks every 6 seconds and another every 10 seconds. They blink together now. In how many seconds will they next blink together?', answer: [30],
        hint: 'Find the smallest number that both 6 and 10 divide.',
        explain: 'Multiples of 10: 10, 20, **30**. 30 ÷ 6 = 5. The LCM is **30 seconds**.' },
      { type: 'fill', skill: fcLcm, stem: 'Find the LCM of 8 and 12.', answer: [24],
        hint: 'List multiples of 12 and check each one for 8.',
        explain: 'Multiples of 12: 12, **24**. 24 ÷ 8 = 3. LCM = **24**.' }
    ]
  });
})();
