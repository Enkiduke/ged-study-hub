/* Math Unit 4: Exponents, Roots, and Scientific Notation */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  const sciHops = F.row(
    F.fig(F.decimalHops({ digits: '4500000', from: 7, to: 1, lead: 0, caption: '4,500,000 = 4.5 × 10⁶', label: 'Decimal point moves 6 places left' }), 'Moved <strong>6 places left</strong> → exponent <strong>6</strong>.'),
    F.fig(F.decimalHops({ digits: '000032', from: 1, to: 5, lead: 4, caption: '0.00032 = 3.2 × 10⁻⁴', label: 'Decimal point moves 4 places right' }), 'Moved <strong>4 places right</strong> → exponent <strong>−4</strong>.')
  );

  const exEval = 'Evaluate powers';
  const exRules = 'Use the exponent rules';

  L({
    id: 'm-exponents',
    guided: true,
    objectives: ['Evaluate powers, including negative and zero exponents', 'Use the exponent rules to simplify expressions'],
    examples: {
      [exEval]: 'Special exponents',
      [exRules]: 'Exponent rules (same base)'
    },
    body: `
      **Quick check** · What is 4 × 4 × 4?

      :::solution Check the product
      4 × 4 = 16, and 16 × 4 = **64**.
      :::

      A computer virus makes copies of a file. On day 1 there are 3 copies, and each day the number of copies triples. After 5 days, are there about 15 copies or far more? Make a guess.

      :::solution Check your guess
      **Far more.** Tripling multiplies the count by 3 each day instead of adding 3. You’ll find the exact count at the end of the lesson.
      :::

      An **exponent** (written as a small raised number, like the 3 in 5^3) tells how many times to multiply a number (the **base**) by itself. Together, the base and exponent form a **power**: 5^3 = 5 × 5 × 5 = **125**.

      > [!warn] Not multiplication
      > 5^3 is **not** 5 × 3. It is 5 × 5 × 5.

      :::example How many volunteers are in 5 teams of 5 groups of 5?
      Each level multiplies the count by 5, so I write 5^3 = 5 × 5 × 5 = **125 volunteers**. Writing 5 × 3 = 15 would treat repeated multiplication like repeated addition.
      :::

      {{check:0}}

      ## Special exponents

      A **special exponent** is a power with an exponent of 1, 0 or a negative number, or a power with a negative base. You need these in algebra, scientific notation and formulas where exponents drop to zero or below.

      Why do 0 and negative exponents work the way they do? Watch what happens as the exponent drops by 1 — each step divides by the base:

      - 2^3 = 8 → 2^2 = 4 → 2^1 = 2
      - Divide by 2 again: **2^0 = 1**
      - Divide by 2 again: **2^{-1} = \\frac{1}{2}**, **2^{-2} = \\frac{1}{4}**, **2^{-3} = \\frac{1}{8}**

      With a negative base, the sign depends on how many negative factors you multiply: an even count pairs up to positive, while an odd count leaves one negative sign behind.

      | Rule | Example |
      |---|---|
      | Anything to the power 1 is itself | 7^1 = 7 |
      | Any nonzero number to the power 0 is 1 | 9^0 = 1 |
      | A negative exponent means “1 over” | 2^{-3} = \\frac{1}{2^3} = \\frac{1}{8} |
      | Negative base, even exponent → positive | (−3)^2 = 9 |
      | Negative base, odd exponent → negative | (−2)^3 = −8 |

      A negative exponent never makes the answer negative. It moves the power to the bottom of a fraction.

      > [!warn] Parentheses matter
      > (−4)^2 = (−4)(−4) = 16, because the parentheses include the negative sign. Without them, −4^2 = −(4^2) = −16.

      {{check:7}}

      {{check:2}}

      ### Where did this go off track?

      {{check:3}}

      ### Fractional (rational) exponents

      A **fractional exponent** (also called a **rational exponent**) is an exponent written as a fraction, like x^{1/2} or 8^{2/3}. Using the rule for multiplying powers, 9^{1/2} · 9^{1/2} = 9^{1/2 + 1/2} = 9^1 = 9 — so 9^{1/2} is the number that multiplies by itself to make 9, which is **\\sqrt{9} = 3**.

      In general, the **denominator** of a fractional exponent gives the **root**, and the **numerator** gives the **power**:

      - x^{1/2} = **\\sqrt{x}** and x^{1/3} = **\\sqrt[3]{x}**
      - a^{m/n} = **(\\sqrt[n]{a})^m** = \\sqrt[n]{a^m}

      :::example Evaluate 8^{2/3}
      Take the root in the denominator first to keep the numbers small:
      - Cube root (denominator 3): \\sqrt[3]{8} = 2
      - Power (numerator 2): 2^2 = **4**
      I check the other order: 8^2 = 64, and \\sqrt[3]{64} = 4. Both give 4!
      :::

      {{check:9}}

      {{check:10}}

      {{check:11}}

      If you watch the video, listen for why adding exponents works when you multiply powers of the same base.

      {{video}}

      ## Exponent rules (same base)

      **Exponent rules** are shortcuts for simplifying products, quotients and powers when the bases match. They let you combine variable terms cleanly instead of writing out long strings of factors.

      Each shortcut comes from expanding the powers and counting factors:

      - **Multiply:** x^3 · x^4 = (x · x · x)(x · x · x · x) = x^7 → add the exponents.
      - **Divide:** \\frac{x^5}{x^2} = \\frac{x · x · x · x · x}{x · x} = x^3 → matching factors cancel, so subtract the exponents.
      - **Power of a power:** (x^2)^3 = x^2 · x^2 · x^2 = x^6 → three groups of two x’s, so multiply the exponents.
      - **Power of a product:** (3x)^2 = (3x)(3x) = 9x^2 → every factor inside gets the exponent.

      | Rule | In words | Example |
      |---|---|---|
      | x^a · x^b = x^{a+b} | Multiply → **add** exponents | x^3 · x^4 = x^7 |
      | \\frac{x^a}{x^b} = x^{a−b} | Divide → **subtract** exponents | \\frac{x^8}{x^2} = x^6 |
      | (x^a)^b = x^{ab} | Power of a power → **multiply** | (x^2)^5 = x^{10} |
      | (xy)^a = x^a y^a | Each factor gets the power | (3x)^2 = 9x^2 |

      :::example Simplify (2x^3)(5x^4)
      I handle the numbers and the variables separately. Multiply the numbers: 2 × 5 = 10. The x’s: x^3 is three x’s and x^4 is four, so together there are seven: x^{3+4} = x^7. Answer: **10x^7**
      :::

      {{check:4}}

      {{check:1}}

      {{check:5}}

      {{check:8}}

      ## Back to the file copies

      Use what you learned about repeated multiplication to find the exact number of copies from the opening question.

      {{check:6}}
    `,
    checks: [
      { type: 'fill', skill: exEval, stem: 'Evaluate: 3^4', answer: [81],
        hint: 'Write 3 as a factor four times.',
        explain: '3 × 3 × 3 × 3 = **81**.' },
      { type: 'mc', skill: exRules, stem: 'Simplify: \\frac{12x^9}{4x^3}', choices: ['3x^3', '3x^6', '8x^6', '3x^{12}'], answer: 1,
        hint: 'Divide the numbers. Subtract the exponents.',
        coach: ['Did you divide the exponents? For powers of the same base, which operation do you use?', null, 'Divide 12 by 4. Did you subtract instead?', 'Dividing powers subtracts exponents. Did you add?'],
        explain: '12 ÷ 4 = 3. x^{9−3} = x^6. Answer: **3x^6**.' },
      { type: 'mc', skill: exEval, stem: 'Which equals 2^{-3}?', choices: ['−8', '−6', '\\frac{1}{8}', '\\frac{1}{6}'], answer: 2,
        hint: 'A negative exponent means “1 over” the positive power.',
        coach: ['A negative exponent doesn’t make the value negative. What does it mean?', 'That multiplies 2 by −3. What does an exponent mean?', null, 'What is 2^3? Put that under the 1.'],
        explain: '2^{-3} = \\frac{1}{2^3} = **\\frac{1}{8}**.' },
      { type: 'mc', skill: exEval, stem: 'Ari says −4^2 = 16. What went wrong?',
        choices: ['Without parentheses, only the 4 is squared. −4^2 = −16.', 'Nothing. −4^2 = 16.', '−4^2 = −8 because 4 × 2 = 8.'], answer: 0,
        hint: 'Which comes first in the order of operations, the exponent or the negative sign?',
        coach: [null, 'That would be (−4)^2. Are there parentheses here?', 'An exponent isn’t multiplication by 2. What is 4^2?'],
        explain: 'The exponent applies to 4 only: −(4^2) = **−16**. For 16 you would need (−4)^2.' },
      { type: 'mc', skill: exRules, stem: 'Simplify x^3 · x^4.', choices: ['x^7', 'x^{12}', '2x^7', 'x^1'], answer: 0,
        hint: 'Count the x factors: three, then four more.',
        coach: [null, 'That multiplies the exponents. How many x’s are there in all?', 'There is only one x term after multiplying. Where would the 2 come from?', 'That subtracts. Which operation fits multiplying powers?'],
        explain: 'Three x’s times four x’s is seven x’s: **x^7**.' },
      { type: 'mc', skill: exRules, stem: 'Simplify (2x^3)^2.', choices: ['4x^6', '2x^6', '4x^5', '2x^9'], answer: 0,
        hint: 'Square each factor: the 2 and the x^3.',
        coach: [null, 'Did the 2 get squared too?', 'Power of a power multiplies the exponents. What is 3 × 2?', 'Square the 2. Then multiply the exponents 3 and 2.'],
        explain: '2^2 = 4 and (x^3)^2 = x^6. Answer: **4x^6**.' },
      { type: 'mc', skill: exEval, stem: 'File copies triple every day. On day 1 there are 3. How many copies are there on day 5?', choices: ['15', '243', '125', '81'], answer: 1, reflect: 'How did your first guess compare? Why does repeated tripling grow so fast?',
        hint: 'Day 5 has 3^5 copies.',
        coach: ['That is 3 × 5. Does tripling add 3 each day?', null, 'That is 5^3. Which number is the base?', 'That is 3^4, which is day 4. Count again.'],
        explain: '3^5 = **243**. Each day multiplies the count by 3, so it grows much faster than adding 3.' },
      { type: 'fill', skill: exEval, stem: 'A negative exponent means “1 over” the positive power. Complete the denominator: 3^{-2} = 1 ÷ [[0]]', answer: [9],
        hint: 'Find 3^2 to put on the bottom.',
        explain: '3^{-2} = \\frac{1}{3^2} = \\frac{1}{9}, so the denominator is **9**.' },
      { type: 'mc', skill: exRules, stem: 'Devon simplifies (3x^4)^2 as 3x^8. What went wrong?',
        choices: ['Nothing. (3x^4)^2 = 3x^8.', 'Devon should add the exponents to get 3x^6.', 'The 3 must be squared too: (3x^4)^2 = 9x^8.', 'Devon should multiply 3 by 2 to get 6x^8.'], answer: 2,
        hint: 'Write (3x^4)^2 as (3x^4)(3x^4). What happens to the 3?',
        coach: ['Write (3x^4)(3x^4). Does 3 × 3 equal 3?', 'For a power of a power, multiply 4 and 2. What also needs to be squared?', null, 'An exponent of 2 multiplies 3 by itself, not by 2. What is 3^2?'],
        explain: 'Every factor inside the parentheses gets squared: 3^2 = 9 and (x^4)^2 = x^8, giving **9x^8**.' },
      { type: 'fill', skill: exEval, stem: 'Evaluate: 25^{1/2}', answer: [5],
        hint: 'An exponent of 1/2 means the square root.',
        explain: '25^{1/2} = \\sqrt{25} = **5**.' },
      { type: 'mc', skill: exEval, stem: 'Evaluate: 27^{2/3}', choices: ['18', '9', '6', '81'], answer: 1,
        hint: 'Take the cube root of 27 first (denominator 3), then square the result (numerator 2).',
        coach: ['A fractional exponent does not multiply 27 by \\frac{2}{3}. Take the cube root of 27 first.', null,
          '\\sqrt[3]{27} = 3, and the numerator 2 is an exponent (3^2), not × 2.',
          'Cube root of 27 is 3; raise 3 to the 2nd power rather than 4th.'],
        explain: 'Cube root of 27 is 3, then 3^2 = **9**.' },
      { type: 'mc', skill: exEval, stem: 'Sam evaluates 16^{3/2} by multiplying 16 × \\frac{3}{2} = 24. What went wrong?',
        choices: ['Nothing. 16^{3/2} = 24.', 'He should divide 16 by 3 and square it.', 'A fractional exponent means a root and a power: take \\sqrt{16} = 4, then cube it to get 4^3 = 64.', 'He should cube 16 first and divide by 2.'], answer: 2,
        hint: 'In 16^{3/2}, the 2 in the denominator means square root and the 3 in the numerator is an exponent.',
        coach: ['An exponent of 3/2 is not multiplication by 3/2. Take the square root of 16 first.',
          'The denominator 2 gives the root (square root), and the numerator 3 gives the power.', null,
          'Dividing by 2 treats the denominator 2 as division rather than a square root.'],
        explain: '16^{3/2} = (\\sqrt{16})^3 = 4^3 = **64**.' }
    ],
    keyPoints: ['An exponent counts repeated multiplication, not repeated addition.', 'x^0 = 1 and x^{-n} = 1/x^n.', 'Multiply same bases: add exponents. Divide: subtract. Power of a power: multiply.', '(−a)^2 is positive; −a^2 is negative.'],
    quiz: [
      { type: 'fill', skill: exEval, followUp: true, stem: 'Evaluate: 2^5 − 4^2', answer: [16],
        hint: 'Evaluate each power, then subtract.',
        explain: '32 − 16 = **16**.' },
      { type: 'mc', skill: exEval, stem: 'Which is equal to 10^{-2}?', choices: ['−100', '−20', '0.01', '0.2'], answer: 2,
        hint: 'A negative exponent means 1 over the power.',
        coach: ['A negative exponent does not make the value negative. What is \\frac{1}{10^2}?', 'That multiplies 10 by −2. What does 10^{-2} mean as a fraction?', null, 'What is 10^2? Divide 1 by that number.'],
        explain: '10^{-2} = \\frac{1}{10^2} = \\frac{1}{100} = **0.01**.' },
      { type: 'mc', skill: exRules, followUp: true, stem: 'Simplify: (x^4)^3', choices: ['x^7', 'x^{12}', '3x^4', 'x^{64}'], answer: 1,
        hint: 'Power of a power: what do you do with the exponents?',
        coach: ['Adding exponents is for x^4 · x^3. How many x’s are in three copies of x^4?', null, 'The exponent 3 applies to the power, not as a front multiplier. Write x^4 · x^4 · x^4.', 'Multiply the exponents 4 and 3 rather than computing 4^3.'],
        explain: 'Power of a power: multiply exponents: **x^{12}**.' },
      { type: 'mc', skill: exRules, stem: 'Simplify: (−3a^2b)(4a^5b^3)', choices: ['−12a^7b^4', '−12a^{10}b^3', '12a^7b^4', '−7a^7b^4'], answer: 0,
        hint: 'Multiply the numbers. Add the exponents of each variable.',
        coach: [null, 'Add the exponents on a and remember b means b^1.', 'Check the sign: what is (−3)(4)?', 'Multiply −3 and 4 instead of adding or combining their sizes.'],
        explain: '−3 × 4 = −12. a^{2+5} = a^7. b^{1+3} = b^4. **−12a^7b^4**.' },
      { type: 'fill', skill: exEval, stem: 'Evaluate: 7^0 + 5^1', answer: [6],
        hint: 'What is any nonzero number to the power 0?',
        explain: '1 + 5 = **6**.' },
      { type: 'dropdown', skill: exEval, stem: 'The value of (−2)^4 is [[0]], and the value of −2^4 is [[1]].', blanks: [{ options: ['16', '−16', '8', '−8'], answer: 0 }, { options: ['16', '−16', '8', '−8'], answer: 1 }],
        hint: 'Is the negative sign inside the parentheses in both?',
        explain: '(−2)^4 = (−2)(−2)(−2)(−2) = **16**. −2^4 = −(2^4) = **−16**.' },
      { type: 'fill', skill: exEval, stem: 'Evaluate: 8^{2/3}', answer: [4],
        hint: 'Find the cube root of 8 first, then square it.',
        explain: '\\sqrt[3]{8} = 2, and 2^2 = **4**.' },
      { type: 'mc', skill: exRules, stem: 'Which expression is equivalent to \\sqrt[3]{x^2} for x ≥ 0?',
        choices: ['x^{2/3}', 'x^{3/2}', 'x^{-2/3}', '\\frac{2}{3}x'], answer: 0,
        hint: 'The power (2) goes in the numerator and the root index (3) goes in the denominator.',
        coach: [null, 'The root index goes in the denominator of the fractional exponent, not the numerator.',
          'There is no reciprocal here, so the exponent stays positive.',
          'A root and power become a fractional exponent, not a coefficient in front of x.'],
        explain: 'Power 2 over root 3 gives **x^{2/3}**.' }
    ],
    recall: [
      { type: 'fill', skill: exEval, stem: 'Evaluate: 4^3 − 3^2', answer: [55],
        hint: 'Find each power first.',
        explain: '64 − 9 = **55**.' },
      { type: 'fill', skill: exEval, stem: 'Write 5^{-2} as a decimal.', answer: [0.04],
        hint: '5^{-2} = 1 ÷ 5^2.',
        explain: '\\frac{1}{25} = **0.04**.' },
      { type: 'mc', skill: exRules, stem: 'Simplify: \\frac{y^{10}}{y^4}', choices: ['y^6', 'y^{14}', 'y^{2.5}', 'y^{40}'], answer: 0,
        hint: 'Dividing powers of the same base subtracts exponents.',
        coach: [null, 'Adding exponents is for multiplying powers. What do you do when dividing?', 'Do not divide the exponents. Four of the ten y’s cancel out — how many remain?', 'Multiplying exponents is for a power of a power. Here four y’s cancel from ten.'],
        explain: '10 − 4 = 6, so **y^6**.' },
      { type: 'mc', skill: exRules, stem: 'Simplify: (3m^2)(2m^5)', choices: ['6m^7', '5m^7', '6m^{10}', '6m^3'], answer: 0,
        hint: 'Multiply 3 × 2. Add the exponents.',
        coach: [null, 'Multiply the front numbers 3 and 2 rather than adding them.', 'When multiplying powers of m, add the exponents instead of multiplying them.', 'Subtracting exponents is for division. Here you are multiplying m^2 and m^5.'],
        explain: '3 × 2 = 6 and m^{2+5} = m^7: **6m^7**.' },
      { type: 'fill', skill: exEval, stem: 'Evaluate: 9^{3/2}', answer: [27],
        hint: 'Take the square root of 9 first, then raise it to the 3rd power.',
        explain: '\\sqrt{9} = 3, and 3^3 = **27**.' },
      { type: 'mc', skill: exEval, stem: 'Which expression equals x^{1/2} for x ≥ 0?',
        choices: ['\\frac{1}{2}x', 'x^{-2}', '\\frac{1}{x^2}', '\\sqrt{x}'], answer: 3,
        hint: 'A denominator of 2 in the exponent stands for which root?',
        coach: ['An exponent of 1/2 is a root, not half times x.', 'A negative exponent means reciprocal (1/x^2), not a square root.',
          '1/x^2 equals x^{-2}, not x^{1/2}.', null],
        explain: 'An exponent of 1/2 is the square root: **\\sqrt{x}**.' }
    ]
  });

  const rtFind = 'Find square and cube roots';
  const rtEst = 'Estimate a square root';
  const rtSimp = 'Simplify a square root';

  L({
    id: 'm-roots',
    guided: true,
    objectives: ['Find square roots and cube roots', 'Estimate square roots between whole numbers', 'Simplify square roots'],
    examples: {
      [rtFind]: 'Perfect squares and cubes to know',
      [rtEst]: 'Estimating',
      [rtSimp]: 'Simplifying square roots'
    },
    body: `
      **Quick check** · What is 9^2?

      :::solution Check the square
      9^2 = 9 × 9 = **81**. Squaring a number multiplies it by itself.
      :::

      A square patio covers 150 square feet. You need edging for one side. Is the side closer to 12 feet or 13 feet? Decide before reading on.

      :::solution Check your guess
      **Closer to 12 feet.** A 12-foot square covers 144 square feet and a 13-foot square covers 169, and 150 is much closer to 144. You’ll estimate the side length more closely at the end of the lesson.
      :::

      A **square root** (written with the radical symbol √) undoes squaring: because area = side × side, finding a side from the area works backward. \\sqrt{49} = 7 because 7^2 = 49. A **cube root** (written \\sqrt[3]{}) undoes cubing: \\sqrt[3]{64} = 4 because 4^3 = 64.

      ## Perfect squares and cubes to know

      A **perfect square** is the result of multiplying a whole number by itself, and a **perfect cube** is a whole number multiplied by itself three times. Knowing these values lets you find exact roots right away and gives you landmarks when a root is not a whole number.

      | n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
      |---|---|---|---|---|---|---|---|---|---|---|---|---|
      | n^2 | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 | 121 | 144 |
      | n^3 | 1 | 8 | 27 | 64 | 125 | | | | | 1000 | | |

      To find a root, ask the question backward: “What number times itself makes this?”

      {{check:2}}

      ### Square roots of fractions and decimals

      You can also take square roots of **fractions** and **decimals**. For a fraction, split the root across the top and bottom: **\\sqrt{a/b} = \\frac{\\sqrt{a}}{\\sqrt{b}}**, so \\sqrt{9/25} = \\frac{3}{5}. For a decimal, count half the decimal places (or rewrite as a fraction over 100): since 0.5 × 0.5 = 0.25 (two decimal places), **\\sqrt{0.25} = 0.5** — and always square your answer to double-check!

      Remember too that roots can be written as **fractional exponents**: \\sqrt{x} = x^{1/2} and \\sqrt[3]{x} = x^{1/3}.

      {{check:9}}

      {{check:10}}

      {{check:11}}

      ## Estimating

      **Estimating a square root** means pinning down which two whole numbers it lies between, and which one it is closer to. You use it whenever an area isn’t a perfect square — like the 150-square-foot patio — or to check whether a calculator answer makes sense.

      Why does comparing with perfect squares work? Larger positive numbers have larger squares, so if a number sits between two perfect squares, its square root must sit between their roots.

      :::example Estimate \\sqrt{55}
      55 isn’t in the table of squares. I find the perfect squares on each side: 7^2 = 49 and 8^2 = 64. So \\sqrt{55} is between 7 and 8. Since 55 is 6 above 49 and 9 below 64, it is a little closer to 7 — about **7.4**. I check: 7.4^2 = 54.76, very close to 55.
      :::

      {{check:0}}

      {{check:6}}

      If you watch the video, listen for how the speaker finds the perfect squares on either side.

      {{video}}

      ## Simplifying square roots

      **Simplifying a square root** means rewriting it in exact form with the smallest whole number left under the radical sign. GED questions often ask for this simplified form instead of a rounded decimal.

      Why can you split a product under a square root? Test it with squares you already know: \\sqrt{4 × 9} = \\sqrt{36} = 6, and \\sqrt{4} × \\sqrt{9} = 2 × 3 = 6. That gives the rule: \\sqrt{ab} = \\sqrt{a} × \\sqrt{b}. Look for the largest perfect square factor and pull its root outside.

      :::example Simplify \\sqrt{72}
      I look for the largest perfect square that divides 72. 72 = 36 × 2, and 36 is a perfect square. \\sqrt{72} = \\sqrt{36} × \\sqrt{2} = **6\\sqrt{2}**. I check: 6^2 × 2 = 72.
      :::

      {{check:4}}

      {{check:7}}

      {{check:8}}

      ### Where did this go off track?

      You can split a square root across multiplication, but what about addition?

      {{check:5}}

      ## Roots in equations

      A **quadratic equation** like x^2 = 25 asks which numbers square to a given value. Taking a square root undoes the square, and because both a positive number and its negative opposite square to the same positive result, there are two solutions: x = 5 **or** x = −5, since 5^2 = 25 and (−5)^2 = 25. In real-world problems (like a length), use only the positive answer.

      {{check:1}}

      > [!tip] Calculator
      > Use the √ key for square roots. For a cube root on this site, type the number ^ (1/3), for example 64^(1/3).

      ## Back to the square patio

      Use the perfect squares on either side of 150 to settle the patio edging question from the start of the lesson.

      {{check:3}}
    `,
    checks: [
      { type: 'mc', skill: rtEst, stem: '\\sqrt{90} is between which two whole numbers?', choices: ['8 and 9', '9 and 10', '10 and 11', '44 and 46'], answer: 1,
        hint: 'Which perfect squares are just below and just above 90?',
        coach: ['8^2 = 64 and 9^2 = 81. Is 90 between those?', null, '10^2 = 100. Is 90 bigger than 100?', 'That is about half of 90. Does a square root mean dividing by 2?'],
        explain: '81 < 90 < 100, so √90 is between **9 and 10**.' },
      { type: 'fill', skill: rtFind, stem: 'A square garden has an area of 196 square feet. How long is one side?', answer: [14], suffix: 'feet',
        hint: 'What number times itself is 196? Try 14.',
        explain: 'Side = √196 = **14 feet**.' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt[3]{1000}.', answer: [10],
        hint: 'What number used as a factor three times makes 1,000?',
        explain: '10 × 10 × 10 = 1,000, so the cube root is **10**.' },
      { type: 'mc', skill: rtEst, stem: 'A square patio covers 150 square feet. Which is closest to the length of one side?', choices: ['12.2 ft', '12.8 ft', '13.5 ft', '75 ft'], answer: 0, reflect: 'How did the distances from 144 and 169 help you choose?',
        hint: '12^2 = 144 and 13^2 = 169. Which is 150 closer to?',
        coach: [null, '150 is much closer to 144 than to 169. Should the root be near the middle?', '13^2 = 169, so 13.5 would be even larger. Is 150 more than 169?', 'That is half of 150. What number times itself makes about 150?'],
        explain: '\\sqrt{150} ≈ **12.2 feet**. It is just past 12 because 150 is close to 144.' },
      { type: 'fill', skill: rtSimp, stem: 'Simplify \\sqrt{48}. Since 48 = 16 × 3, \\sqrt{48} = [[0]]\\sqrt{3}.', answer: [4],
        hint: 'What is the square root of 16?',
        explain: '\\sqrt{16} = 4, so \\sqrt{48} = **4\\sqrt{3}**.' },
      { type: 'mc', skill: rtFind, stem: 'Bo says \\sqrt{36 + 64} = 6 + 8 = 14. What went wrong?',
        choices: ['Add under the root first: \\sqrt{100} = 10.', 'Nothing. The answer is 14.', 'He should multiply: 6 × 8 = 48.'], answer: 0,
        hint: 'The root bar groups everything under it, like parentheses.',
        coach: [null, 'Check it: does 14^2 equal 100?', 'There is no multiplication under the root. What is 36 + 64?'],
        explain: 'Work under the root first: 36 + 64 = 100, and \\sqrt{100} = **10**. You can’t split a root across addition.' },
      { type: 'mc', skill: rtEst, stem: 'Tessa estimates \\sqrt{40} as 20. What went wrong?',
        choices: ['Nothing. Half of 40 is 20, so \\sqrt{40} = 20.', 'She divided by 2 instead of finding what number times itself is near 40. \\sqrt{40} is between 6 and 7.', 'She should have multiplied 40 by 2 to get 80.', '\\sqrt{40} is between 5 and 6 because 5^2 = 25.'], answer: 1,
        hint: 'Check Tessa’s answer by squaring it: what is 20 × 20?',
        coach: ['Check by squaring: 20^2 = 400, not 40. What operation does a square root undo?', null, '80^2 is 6,400, far larger than 40. Which perfect squares surround 40?', '6^2 = 36, which is still below 40. Which two perfect squares sit on either side of 40?'],
        explain: 'A square root asks what number times itself gives 40, not what half of 40 is. Since 6^2 = 36 and 7^2 = 49, \\sqrt{40} is **between 6 and 7**.' },
      { type: 'mc', skill: rtSimp, stem: 'Simplify \\sqrt{32}.',
        choices: ['16\\sqrt{2}', '2\\sqrt{8}', '4\\sqrt{2}', '8\\sqrt{2}'], answer: 2,
        hint: 'Find the largest perfect square that divides 32, then take its square root.',
        coach: ['16 is the perfect square factor, so take \\sqrt{16} when you pull it outside.', '8 still has a perfect square factor (4). Try starting with 32 = 16 × 2.', null, 'Check by squaring the outside number: 8^2 × 2 = 128, not 32. What is \\sqrt{16}?'],
        explain: '32 = 16 × 2, and \\sqrt{16} = 4, so \\sqrt{32} = **4\\sqrt{2}**. Check: 4^2 × 2 = 32.' },
      { type: 'mc', skill: rtSimp, stem: 'Lina simplifies \\sqrt{20} as 4\\sqrt{5}. What went wrong?',
        choices: ['Nothing. Since 20 = 4 × 5, \\sqrt{20} = 4\\sqrt{5}.', 'She should have written 5\\sqrt{4}.', '20 has no perfect square factor, so \\sqrt{20} cannot be simplified.', 'She forgot to take the square root of 4. \\sqrt{4} = 2, so \\sqrt{20} = 2\\sqrt{5}.'], answer: 3,
        hint: 'Check Lina’s answer: what is 4^2 × 5?',
        coach: ['Check: 4^2 × 5 = 80, not 20. What is \\sqrt{4}?', '5 is not a perfect square, and 4 is still inside the root. Which factor has an exact square root?', 'Look at the factors of 20: is 4 a perfect square?', null],
        explain: '20 = 4 × 5, so \\sqrt{20} = \\sqrt{4} × \\sqrt{5} = **2\\sqrt{5}**. You must take the square root of 4 when moving it outside.' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt{16/49}. (Type a fraction like 1/2.)', answer: ['4/7'], exact: true,
        hint: 'Take the square root of the numerator and denominator separately.',
        explain: '\\frac{\\sqrt{16}}{\\sqrt{49}} = **\\frac{4}{7}**. Check: \\frac{4}{7} × \\frac{4}{7} = \\frac{16}{49}.' },
      { type: 'mc', skill: rtFind, stem: 'Leo says \\sqrt{0.09} = 0.03. What went wrong?',
        choices: ['0.03 × 0.03 = 0.0009. The square root of 0.09 is 0.3 because 0.3 × 0.3 = 0.09.', 'Nothing. 0.03 is right.', 'He should divide 0.09 by 2 to get 0.045.', '0.09 has no square root because it is a decimal.'], answer: 0,
        hint: 'Square 0.03 and square 0.3 to see which equals 0.09.',
        coach: [null, 'Multiply 0.03 × 0.03: two places plus two places gives four decimal places (0.0009), not 0.09.',
          'A square root asks what number times itself gives 0.09, not half of 0.09.',
          'Decimals can have exact square roots — rewrite 0.09 as \\frac{9}{100}.'],
        explain: '0.09 = \\frac{9}{100}, and \\frac{\\sqrt{9}}{\\sqrt{100}} = \\frac{3}{10} = **0.3**. Check: 0.3 × 0.3 = 0.09.' },
      { type: 'mc', skill: rtFind, stem: 'Which expression equals \\sqrt[3]{125} written with a fractional exponent?',
        choices: ['125^3', '125^{1/3}', '125^{-3}', '\\frac{1}{3}(125)'], answer: 1,
        hint: 'A cube root corresponds to 1 over 3 in the exponent.',
        coach: ['125^3 cubes 125 instead of taking the cube root.', null,
          'A negative exponent means a reciprocal (1/125^3), not a root.', 'A cube root is an exponent of 1/3, not multiplying by 1/3.'],
        explain: 'A cube root is the \\frac{1}{3} power: **125^{1/3}** (= 5).' }
    ],
    keyPoints: ['Memorize the perfect squares to 144.', 'Estimate a root by finding the perfect squares on each side.', 'Simplify √ by pulling out a perfect-square factor.', 'x^2 = 25 has two solutions: 5 and −5.'],
    quiz: [
      { type: 'fill', skill: rtFind, followUp: true, stem: 'Evaluate: \\sqrt{121} + \\sqrt{16}', answer: [15],
        hint: 'Find each square root first.',
        explain: '11 + 4 = **15**.' },
      { type: 'mc', skill: rtSimp, followUp: true, stem: 'Simplify \\sqrt{50}', choices: ['25\\sqrt{2}', '5\\sqrt{2}', '2\\sqrt{5}', '10\\sqrt{5}'], answer: 1,
        hint: 'Find a perfect square that divides 50.',
        coach: ['Take the square root of 25 when you bring it outside the radical.', null, 'Check by squaring the outside number: 2^2 × 5 = 20, not 50.', 'Check: 10^2 × 5 = 500, not 50. Split 50 into 25 × 2.'],
        explain: '50 = 25 × 2. √25 × √2 = **5√2**.' },
      { type: 'fill', skill: rtFind, stem: 'What is the cube root of 125?', answer: [5],
        hint: 'What number used three times as a factor makes 125?',
        explain: '5 × 5 × 5 = 125, so the cube root is **5**.' },
      { type: 'mc', skill: rtEst, followUp: true, stem: 'Which value is closest to \\sqrt{30}?', choices: ['5.1', '5.5', '6.2', '15'], answer: 1,
        hint: 'Which perfect squares are on either side of 30?',
        coach: ['30 is almost halfway between 25 and 36, not right next to 25.', null, '6^2 = 36, so 6.2^2 is even larger than 36. Is 30 bigger than 36?', 'That is half of 30. What number times itself is close to 30?'],
        explain: '25 < 30 < 36, so √30 is between 5 and 6, near the middle: about **5.5** (5.48).' },
      { type: 'mc', skill: rtFind, stem: 'Solve: x^2 = 64', choices: ['x = 8 only', 'x = 32', 'x = 8 or x = −8', 'x = 4'], answer: 2,
        hint: 'Which numbers, positive or negative, square to 64?',
        coach: ['8 works, but what happens when you square −8?', '32 is half of 64. What number times itself equals 64?', null, '4^2 = 16 and 4^3 = 64. Here the exponent is 2, not 3.'],
        explain: '8² = 64 and (−8)² = 64, so **x = 8 or x = −8**.' },
      { type: 'fill', skill: rtFind, stem: 'A cube-shaped box has a volume of 27 cubic inches. How long is each edge?', answer: [3], suffix: 'inches',
        hint: 'Volume of a cube is edge × edge × edge.',
        explain: 'Volume of a cube = edge³. The cube root of 27 is **3**.' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt{0.25}.', answer: [0.5],
        hint: 'What decimal times itself equals 0.25? Check 0.5 × 0.5.',
        explain: '0.5 × 0.5 = 0.25 (or \\sqrt{25/100} = 5/10), so \\sqrt{0.25} = **0.5**.' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt{25/64}. (Type a fraction like 1/2.)', answer: ['5/8'], exact: true,
        hint: 'Take the square root of 25 and the square root of 64.',
        explain: '\\frac{\\sqrt{25}}{\\sqrt{64}} = **\\frac{5}{8}**.' }
    ],
    recall: [
      { type: 'fill', skill: rtFind, stem: 'A square tile has an area of 144 square inches. How long is one side?', suffix: 'inches', answer: [12],
        hint: 'What number times itself is 144?',
        explain: '\\sqrt{144} = **12 inches**.' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt[3]{8} + \\sqrt{81}.', answer: [11],
        hint: 'Find each root separately.',
        explain: '2 + 9 = **11**.' },
      { type: 'mc', skill: rtEst, stem: '\\sqrt{60} is between which two whole numbers?', choices: ['6 and 7', '7 and 8', '8 and 9', '29 and 31'], answer: 1,
        hint: 'Find the perfect squares just below and above 60.',
        coach: ['6^2 = 36 and 7^2 = 49. Is 60 between those?', null, '8^2 = 64, which is already above 60. Which square is just below 60?', 'That is near half of 60. Compare 60 with perfect squares instead.'],
        explain: '49 < 60 < 64, so √60 is between **7 and 8**.' },
      { type: 'mc', skill: rtEst, stem: 'Which is closest to \\sqrt{99}?', choices: ['9.1', '9.5', '9.9', '49.5'], answer: 2,
        hint: '99 is very close to which perfect square?',
        coach: ['9.1 is close to 9 (9^2 = 81). Is 99 closer to 81 or to 100?', '9.5 is halfway between 9 and 10, but 99 is only 1 away from 100.', null, 'That is half of 99. What number times itself is close to 99?'],
        explain: '99 is just below 100, so √99 is just below 10: about **9.9**.' },
      { type: 'mc', skill: rtSimp, stem: 'Simplify \\sqrt{75}.', choices: ['5\\sqrt{3}', '3\\sqrt{5}', '25\\sqrt{3}', '15\\sqrt{5}'], answer: 0,
        hint: '75 = 25 × 3.',
        coach: [null, 'Check: 3^2 × 5 = 45, not 75. Which factor of 75 is a perfect square?', 'You still need to take \\sqrt{25} when pulling it outside the radical.', 'Check: 15^2 × 5 = 1,125. Split 75 into 25 × 3.'],
        explain: '\\sqrt{25} × \\sqrt{3} = **5\\sqrt{3}**.' },
      { type: 'fill', skill: rtSimp, stem: 'Simplify \\sqrt{18}. It equals [[0]]\\sqrt{2}.', answer: [3],
        hint: 'Which perfect square divides 18?',
        explain: '18 = 9 × 2, and \\sqrt{9} = 3. So \\sqrt{18} = **3\\sqrt{2}**.' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt{49/100}. (Type a fraction or decimal.)', answer: ['7/10', 0.7],
        hint: 'Take the square root of 49 over the square root of 100.',
        explain: '\\frac{\\sqrt{49}}{\\sqrt{100}} = **\\frac{7}{10}** (or 0.7).' },
      { type: 'fill', skill: rtFind, stem: 'Find \\sqrt{0.64}.', answer: [0.8],
        hint: 'Rewrite 0.64 as \\frac{64}{100}, or test which decimal squared gives 0.64.',
        explain: '0.8 × 0.8 = 0.64, so \\sqrt{0.64} = **0.8**.' }
    ]
  });

  const snWrite = 'Write numbers in scientific notation';
  const snStd = 'Convert to standard form';
  const snOps = 'Multiply, divide and compare in scientific notation';

  L({
    id: 'm-sci-notation',
    guided: true,
    objectives: ['Write very large and very small numbers in scientific notation', 'Convert back to standard form', 'Multiply and compare numbers in scientific notation'],
    examples: {
      [snWrite]: 'Standard form → scientific notation',
      [snStd]: 'Scientific notation → standard form',
      [snOps]: 'Multiplying and dividing'
    },
    body: `
      **Quick check** · What is 4.5 × 1,000?

      :::solution Check the product
      Multiplying by 1,000 moves the decimal point 3 places right: **4,500**.
      :::

      A state budget is 2.4 × 10^9 dollars. A town’s budget is 8 × 10^7 dollars. Is the state budget about 3 times, 30 times or 300 times the town’s? Guess first.

      :::solution Hold onto your guess
      The exponents are 2 apart (10^9 vs. 10^7), which is a factor of 100 — but 2.4 is less than 8, so the ratio will be smaller than 100. You’ll find the exact answer at the end of the lesson.
      :::

      Scientists and budget reports write huge and tiny numbers in **scientific notation**: a front number that is at least 1 and less than 10, multiplied by a power of 10.

      - 4,500,000 = **4.5 × 10^6**
      - 0.00032 = **3.2 × 10^{-4}**

      ${sciHops}

      ## Standard form → scientific notation

      **Standard form** is an ordinary written number like 4,500,000 or 0.00032. Converting it to **scientific notation** lets you compare and calculate with very large or very small numbers without losing track of zeros.

      Why does moving the decimal point set the exponent? Each step left divides the number by 10, so you multiply by a positive power of 10 to keep the value the same. Each step right multiplies by 10, so a negative power of 10 balances it back down.

      :::steps
      1. Move the decimal point so there is **one nonzero digit** in front of it.
      2. Count how many places you moved it. That is the exponent.
      3. Big number (moved left) → **positive** exponent. Small number less than 1 (moved right) → **negative** exponent.
      :::

      :::example Write 4,500,000 in scientific notation
      I want a front number between 1 and 10, so I put the point after the 4: 4.5. I moved the point 6 places left, and the original number is big, so the exponent is positive: **4.5 × 10^6**. I check: 4.5 × 1,000,000 = 4,500,000.
      :::

      {{check:2}}

      {{check:0}}

      ### Where did this go off track?

      {{check:4}}

      ## Scientific notation → standard form

      Converting back to **standard form** turns a compact power-of-10 figure from a report or calculator into an ordinary number you can read directly.

      Why does the decimal point move right or left? Multiplying by 10^4 multiplies by 10 four times, making the number larger (point moves 4 places right). Multiplying by 10^{-3} divides by 10^3 = 1,000, making the number smaller (point moves 3 places left).

      :::example Convert to standard form
      - **7.1 × 10^4:** Positive exponent, so move 4 places right (past the 1 and three placeholder zeros): **71,000**.
      - **2.05 × 10^{-3}:** Negative exponent, so move 3 places left (past the 2 and two placeholder zeros): **0.00205**.
      :::

      {{check:7}}

      {{check:3}}

      {{check:8}}

      If you watch the video, listen for how the speaker decides whether the exponent is positive or negative.

      {{video}}

      ## Multiplying and dividing

      **Multiplying and dividing in scientific notation** lets you scale huge or tiny measurements — or find how many times larger one budget is than another — without writing out long strings of zeros.

      Why can you handle the front numbers and the powers of 10 separately? Multiplication can be regrouped in any order, so (3 × 10^5)(4 × 10^2) = (3 × 4)(10^5 × 10^2). Then the exponent rules apply: multiply powers of 10 by adding exponents, and divide by subtracting exponents.

      :::example (3 × 10^5)(4 × 10^2)
      3 × 4 = 12, and 10^{5+2} = 10^7. So 12 × 10^7. The front number is over 10, so I move the point one place left and add 1 to the exponent: **1.2 × 10^8**.
      :::

      {{check:5}}

      {{check:9}}

      ### Adding and subtracting in scientific notation

      Just as you line up decimal points before adding ordinary decimals, **adding or subtracting in scientific notation** requires the **same power of 10** so you combine matching place values.

      - **Same exponent:** add or subtract the front numbers and **keep** the power of 10 unchanged (never add exponents when adding!).
      - **Different exponents:** rewrite the smaller-exponent number so both share the larger exponent (dividing the front number by 10 raises the exponent by 1), then add or subtract and adjust into scientific notation if needed.

      :::example Add (4.5 × 10^6) + (3 × 10^5)
      Rewrite 3 × 10^5 to match 10^6: moving the decimal point one place left gives **0.3 × 10^6** (both equal 300,000).
      Now add the front numbers and keep 10^6: (4.5 + 0.3) × 10^6 = **4.8 × 10^6**.
      I check in standard form: 4,500,000 + 300,000 = 4,800,000 ✓.
      :::

      {{check:10}}

      {{check:11}}

      ## Comparing

      **Comparing numbers in scientific notation** means deciding which value is larger or smaller without rewriting every number in full. Each increase of 1 in the exponent makes a number 10 times bigger, so the power of 10 outweighs the front number.

      Compare the exponents first. A bigger exponent means a bigger number (for positive numbers). If the exponents are the same, compare the front numbers.

      {{check:1}}

      ## How much bigger is the state budget?

      Now use division in scientific notation to check your opening guess about the state and town budgets.

      {{check:6}}
    `,
    checks: [
      { type: 'mc', skill: snWrite, stem: 'Write 0.0000605 in scientific notation.', choices: ['6.05 × 10^5', '6.05 × 10^{-5}', '60.5 × 10^{-6}', '6.05 × 10^{-4}'], answer: 1,
        hint: 'How many places right does the point move to get 6.05?',
        coach: ['The number is less than 1. Should the exponent be positive?', null, 'The front number must be less than 10. Is 60.5?', 'Count the places again from the decimal point to just after the 6.'],
        explain: 'Move the point 5 places right to get 6.05. Small number → negative: **6.05 × 10^{-5}**.' },
      { type: 'mc', skill: snOps, stem: 'Which number is the largest?', choices: ['9.8 × 10^3', '1.2 × 10^4', '5 × 10^3', '9.99 × 10^2'], answer: 1,
        hint: 'Compare the exponents before the front numbers.',
        coach: ['9.8 is a big front number, but which choice has the largest power of 10?', null, '5 × 10^3 is 5,000. Is any choice over 10,000?', '9.99 × 10^2 is under 1,000. Compare the exponents.'],
        explain: 'The largest exponent is 4: **1.2 × 10^4** = 12,000.' },
      { type: 'fill', skill: snWrite, stem: 'To write 52,000 as 5.2 × 10^n, how many places does the decimal point move? n = [[0]]', answer: [4],
        hint: 'Start at the end of 52,000 and count places until the point is after the 5.',
        explain: 'The point moves 4 places left, so n = **4**: 52,000 = 5.2 × 10^4.' },
      { type: 'fill', skill: snStd, stem: 'Write 8.05 × 10^3 in standard form.', answer: [8050],
        hint: 'Positive exponent: move the point 3 places right. Fill empty places with zeros.',
        explain: '8.05 → 80.5 → 805 → **8,050**.' },
      { type: 'mc', skill: snWrite, stem: 'Rae writes 0.0042 as 4.2 × 10^3. What went wrong?',
        choices: ['The number is less than 1, so the exponent should be negative: 4.2 × 10^{-3}.', 'Nothing. 4.2 × 10^3 is correct.', 'The front number should be 42.'], answer: 0,
        hint: 'Is 4.2 × 10^3 a big number or a small one?',
        coach: [null, '4.2 × 10^3 = 4,200. Is that equal to 0.0042?', 'The front number must be at least 1 and less than 10.'],
        explain: '4.2 × 10^3 = 4,200. A number less than 1 needs a negative exponent: **4.2 × 10^{-3}**.' },
      { type: 'mc', skill: snOps, stem: 'Multiply: (2 × 10^4)(3 × 10^3)', choices: ['6 × 10^7', '6 × 10^{12}', '5 × 10^7', '6 × 10^1'], answer: 0,
        hint: 'Multiply 2 × 3. Add the exponents.',
        coach: [null, 'That multiplies the exponents. When you multiply powers of 10, what happens to the exponents?', 'Did you add the front numbers? Multiply them.', 'That subtracts the exponents. Is this a division?'],
        explain: '2 × 3 = 6 and 10^{4+3} = 10^7: **6 × 10^7**.' },
      { type: 'mc', skill: snOps, stem: 'A state budget is 2.4 × 10^9 dollars. A town budget is 8 × 10^7 dollars. How many times larger is the state budget?', choices: ['3', '30', '300', '0.3'], answer: 1, reflect: 'How could comparing the exponents alone give you a first estimate?',
        hint: 'Divide the front numbers and subtract the exponents.',
        coach: ['2.4 ÷ 8 = 0.3. What does 10^{9−7} do to that?', null, 'Recheck 2.4 ÷ 8. Is it 3?', 'The state budget is the larger one. Should the answer be less than 1?'],
        explain: '2.4 ÷ 8 = 0.3 and 10^{9−7} = 10^2. 0.3 × 100 = **30 times**.' },
      { type: 'fill', skill: snStd, stem: 'To write 3.6 × 10^{-2} in standard form, move the decimal point 2 places left: [[0]]', answer: [0.036],
        hint: 'One move passes the 3; fill the second place with a 0 after the decimal point.',
        explain: '3.6 → 0.36 → **0.036**.' },
      { type: 'mc', skill: snStd, stem: 'Omar writes 4.5 × 10^3 as 45,000 by adding three zeros to 4.5. What went wrong?',
        choices: ['Nothing. An exponent of 3 means add three zeros.', 'Move the decimal point 3 places right (one place passes the 5, leaving two zeros): 4,500.', 'He should move the decimal point 3 places left to get 0.0045.', 'He should multiply 4.5 by 3 to get 13.5.'], answer: 1,
        hint: 'Check by multiplying: what is 4.5 × 1,000?',
        coach: ['4.5 × 1,000 is 4,500, not 45,000. How many places did the decimal point move?', null, 'The exponent 3 is positive, so the number gets larger, not smaller.', '10^3 is 1,000, not 3. Multiply 4.5 by 1,000.'],
        explain: 'An exponent of 3 moves the decimal point **3 places right** (4.5 → 45 → 450 → **4,500**), not tacking on three zeros.' },
      { type: 'mc', skill: snOps, stem: 'Nora multiplies (4 × 10^3)(5 × 10^2) and gets 20 × 10^5, then stops. What is still wrong?',
        choices: ['She should have multiplied the exponents to get 20 × 10^6.', 'Nothing. 20 × 10^5 is in scientific notation.', 'The front number 20 is not less than 10. Rewrite it as 2 × 10^6.', 'She should have rewritten it as 2 × 10^4.'], answer: 2,
        hint: 'In scientific notation, what range must the front number be in?',
        coach: ['Adding exponents (3 + 2 = 5) was right. Check the front number 20 instead.', 'Scientific notation requires a front number at least 1 and less than 10. Is 20 under 10?', null, 'Moving the decimal point left from 20 to 2 divides by 10, so the exponent must increase by 1 to balance it.'],
        explain: '20 is not less than 10. Moving the point one place left gives 2, and adding 1 to the exponent gives **2 × 10^6**.' },
      { type: 'mc', skill: snOps, stem: 'Add: (4.2 × 10^5) + (3.1 × 10^5)',
        choices: ['7.3 × 10^{10}', '7.3 × 10^5', '1.1 × 10^5', '7.3 × 10^{25}'], answer: 1,
        hint: 'The powers of 10 already match, so add the front numbers and keep the same exponent.',
        coach: ['Adding exponents is for multiplication. When adding like powers of 10, keep 10^5.', null,
          'The problem asks to add, not subtract.', 'Keep the shared power of 10 (10^5) when adding.'],
        explain: 'Both terms share 10^5: `(4.2 + 3.1) × 10^5` = **7.3 × 10^5**.' },
      { type: 'mc', skill: snOps, stem: 'Subtract: (6.4 × 10^5) − (2 × 10^4). Rewrite 2 × 10^4 as 0.2 × 10^5 first. What is the difference in scientific notation?',
        choices: ['4.4 × 10^5', '6.2 × 10^1', '6.2 × 10^5', '4.4 × 10^4'], answer: 2,
        hint: 'Now that both terms use 10^5, subtract the front numbers 6.4 − 0.2.',
        coach: ['You subtracted 2 directly from 6.4 instead of using 0.2 × 10^5.',
          'Do not subtract the exponents when subtracting terms; keep the common 10^5.', null,
          'Align both numbers to 10^5 first: 6.4 − 0.2 = 6.2, times 10^5.'],
        explain: '6.4 × 10^5 − 0.2 × 10^5 = **6.2 × 10^5** (640,000 − 20,000 = 620,000).' }
    ],
    keyPoints: ['The front number must be at least 1 and less than 10.', 'Positive exponent = big number; negative exponent = small number.', 'Multiply: multiply front numbers, add exponents. Divide: divide front numbers, subtract exponents.', 'Compare exponents first.'],
    quiz: [
      { type: 'fill', skill: snStd, followUp: true, stem: 'Write 3.4 × 10^5 in standard form.', answer: [340000],
        hint: 'Move the point 5 places right.',
        explain: 'Move the point 5 places right: **340,000**.' },
      { type: 'mc', skill: snWrite, followUp: true, stem: 'The distance from Earth to the Sun is about 93,000,000 miles. Which is this in scientific notation?', choices: ['93 × 10^6', '9.3 × 10^7', '9.3 × 10^6', '0.93 × 10^8'], answer: 1,
        hint: 'The front number must be between 1 and 10.',
        coach: ['The front number must be less than 10. Is 93 less than 10?', null, 'Count the decimal moves from the end of 93,000,000 to right after the 9.', 'The front number must be at least 1. Is 0.93 at least 1?'],
        explain: 'Move the point 7 places: **9.3 × 10^7**.' },
      { type: 'mc', skill: snOps, followUp: true, stem: '(2 × 10^3)(4.5 × 10^{-5}) =', choices: ['9 × 10^{-2}', '9 × 10^{-15}', '6.5 × 10^{-2}', '9 × 10^8'], answer: 0,
        hint: 'Multiply the front numbers. Add the exponents, watching the sign.',
        coach: [null, 'Add the exponents 3 and −5 instead of multiplying them.', 'Multiply the front numbers 2 and 4.5 rather than adding them.', 'Check the sign on −5: what is 3 + (−5)?'],
        explain: '2 × 4.5 = 9; 10^{3 + (−5)} = 10^{-2}. **9 × 10^{-2}** = 0.09.' },
      { type: 'fill', skill: snStd, stem: 'Write 7.2 × 10^{-3} in standard form.', answer: [0.0072],
        hint: 'Negative exponent: move the point 3 places left.',
        explain: 'Move the point 3 places left: **0.0072**.' },
      { type: 'mc', skill: snOps, stem: 'A bacterium is 2 × 10^{-6} meters long. A dust grain is 5 × 10^{-4} meters wide. How many times wider is the dust grain?', choices: ['2.5', '25', '250', '2,500'], answer: 2,
        hint: 'Divide the front numbers and subtract the exponents.',
        coach: ['5 ÷ 2 = 2.5, but you still need to multiply by the power of 10 from −4 − (−6).', 'Check the exponent: −4 − (−6) = 2, so multiply 2.5 by 10^2 = 100.', null, '−4 − (−6) = 2, not 3. What is 2.5 × 10^2?'],
        explain: '\\frac{5 × 10^{-4}}{2 × 10^{-6}} = 2.5 × 10^{2} = **250**.' },
      { type: 'drag', skill: snOps, stem: 'Order from **smallest** to **largest**.', items: ['4 × 10^{-2}', '4 × 10^{2}', '3.9 × 10^{-3}', '1 × 10^{0}'], targets: [{ label: 'Smallest', answer: [2] }, { label: '2nd', answer: [0] }, { label: '3rd', answer: [3] }, { label: 'Largest', answer: [1] }], layout: 'row',
        hint: 'Write each number in standard form, or compare exponents.',
        explain: '0.0039 < 0.04 < 1 < 400.' },
      { type: 'mc', skill: snOps, stem: 'Add: (5.8 × 10^6) + (7 × 10^5). Write the sum in scientific notation.',
        choices: ['6.5 × 10^6', '1.28 × 10^{12}', '1.28 × 10^7', '6.5 × 10^5'], answer: 0,
        hint: 'Rewrite 7 × 10^5 as 0.7 × 10^6 so both terms have the same power of 10.',
        coach: [null, 'Do not add exponents when adding; match both to 10^6 and keep 10^6.',
          '5.8 + 0.7 = 6.5, not 12.8.', 'Keep the larger power (10^6), not 10^5.'],
        explain: '5.8 × 10^6 + 0.7 × 10^6 = **6.5 × 10^6** (5,800,000 + 700,000 = 6,500,000).' },
      { type: 'mc', skill: snOps, stem: 'Subtract: (8.3 × 10^{-3}) − (4 × 10^{-4}). Write the difference in scientific notation.',
        choices: ['4.3 × 10^{-3}', '7.9 × 10^{-4}', '4.3 × 10^1', '7.9 × 10^{-3}'], answer: 3,
        hint: 'Notice 10^{-3} is larger than 10^{-4}, so rewrite 4 × 10^{-4} as 0.4 × 10^{-3}.',
        coach: ['Match the powers of 10 before subtracting: 4 × 10^{-4} = 0.4 × 10^{-3}.',
          'Both numbers are aligned to 10^{-3}, so keep 10^{-3} in the answer.',
          'Do not subtract exponents or subtract 4 directly from 8.3.', null],
        explain: '8.3 × 10^{-3} − 0.4 × 10^{-3} = **7.9 × 10^{-3}** (0.0083 − 0.0004 = 0.0079).' }
    ],
    recall: [
      { type: 'mc', skill: snWrite, stem: 'Write 640,000 in scientific notation.', choices: ['6.4 × 10^5', '64 × 10^4', '6.4 × 10^4', '6.4 × 10^{-5}'], answer: 0,
        hint: 'Put the point after the 6 and count the places moved.',
        coach: [null, 'The front number must be less than 10. Move the point one more place left.', 'Recount the places from the end of 640,000 to right after the 6.', '640,000 is a large number, so the exponent should be positive.'],
        explain: 'The point moves 5 places left: **6.4 × 10^5**.' },
      { type: 'mc', skill: snWrite, stem: 'A cell is 0.000008 meters wide. Which is this in scientific notation?', choices: ['8 × 10^6', '8 × 10^{-6}', '8 × 10^{-5}', '0.8 × 10^{-5}'], answer: 1,
        hint: 'Count the places the point moves right to reach 8.',
        coach: ['0.000008 is much less than 1, so the exponent must be negative.', null, 'Count again: five zeros plus the 8 is how many places right?', 'The front number must be at least 1. Is 0.8 at least 1?'],
        explain: 'Six places right: **8 × 10^{-6}**.' },
      { type: 'fill', skill: snStd, stem: 'Write 1.25 × 10^6 in standard form.', answer: [1250000],
        hint: 'Move the point 6 places right.',
        explain: '**1,250,000**.' },
      { type: 'fill', skill: snStd, stem: 'Write 4.6 × 10^{-4} in standard form.', answer: [0.00046],
        hint: 'Move the point 4 places left.',
        explain: '**0.00046**.' },
      { type: 'mc', skill: snOps, stem: 'Divide: \\frac{9 × 10^8}{3 × 10^2}', choices: ['3 × 10^6', '3 × 10^4', '6 × 10^6', '3 × 10^{10}'], answer: 0,
        hint: 'Divide 9 by 3. Subtract the exponents.',
        coach: [null, 'Subtract the exponents (8 − 2) instead of dividing them.', 'Divide 9 by 3 rather than subtracting 9 − 3.', 'Adding exponents is for multiplication. When dividing, subtract the exponents.'],
        explain: '9 ÷ 3 = 3 and 10^{8−2} = 10^6: **3 × 10^6**.' },
      { type: 'mc', skill: snOps, stem: 'Multiply: (5 × 10^3)(6 × 10^4)', choices: ['3 × 10^8', '3 × 10^{12}', '3 × 10^7', '1.1 × 10^8'], answer: 0,
        hint: 'After multiplying, adjust so the front number is under 10.',
        coach: [null, 'Add the exponents 3 and 4 (then adjust for 30 = 3 × 10^1) instead of multiplying them.', '5 × 6 = 30, so 30 × 10^7 needs the exponent increased by 1 when 30 becomes 3.', 'Multiply 5 and 6 instead of adding them.'],
        explain: '5 × 6 = 30 and 10^7. 30 × 10^7 = **3 × 10^8**.' },
      { type: 'mc', skill: snOps, stem: 'Add: (3.6 × 10^4) + (5 × 10^3)',
        choices: ['8.6 × 10^4', '4.1 × 10^4', '8.6 × 10^7', '4.1 × 10^3'], answer: 1,
        hint: 'Rewrite 5 × 10^3 as 0.5 × 10^4 first so both powers of 10 match.',
        coach: ['Match the powers of 10 before adding: 5 × 10^3 = 0.5 × 10^4.', null,
          'Never add exponents when adding terms.', 'Keep the larger shared power 10^4.'],
        explain: '3.6 × 10^4 + 0.5 × 10^4 = **4.1 × 10^4** (36,000 + 5,000 = 41,000).' },
      { type: 'mc', skill: snOps, stem: 'Subtract: (9.1 × 10^7) − (6 × 10^6)',
        choices: ['3.1 × 10^7', '8.5 × 10^1', '8.5 × 10^7', '3.1 × 10^6'], answer: 2,
        hint: 'Rewrite 6 × 10^6 as 0.6 × 10^7 first, then subtract from 9.1 × 10^7.',
        coach: ['Rewrite 6 × 10^6 as 0.6 × 10^7 before subtracting.',
          'Keep the common power 10^7 rather than subtracting exponents.', null,
          'First align both terms to 10^7, then keep 10^7.'],
        explain: '9.1 × 10^7 − 0.6 × 10^7 = **8.5 × 10^7**.' }
    ]
  });
})();
