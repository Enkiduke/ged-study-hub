/* Math Unit 9: Test Skills */
(function () {
  const L = window.GED.lesson;

  const calcKeys = 'Enter expressions on the TI-30XS';
  const calcErrors = 'Avoid common calculator errors';

  L({
    id: 'm-calculator',
    guided: true,
    objectives: ['Know which keys on the TI-30XS matter for the GED', 'Enter negatives, fractions, exponents and roots correctly', 'Avoid the most common calculator errors'],
    examples: {
      [calcKeys]: 'Keys you need',
      [calcErrors]: 'Common mistakes'
    },
    body: `
      **Quick check** · Which gives the larger answer: (4 + 6) ÷ 2 or 4 + 6 ÷ 2?

      :::solution Check your order of operations
      (4 + 6) ÷ 2 = 10 ÷ 2 = **5**, while 4 + 6 ÷ 2 = 4 + 3 = **7**. Parentheses change which operation happens first — and a calculator follows that same rule literally.
      :::

      You're on question 14 of the GED Math test with the on-screen **TI-30XS MultiView** calculator open. The problem asks for (−5)^2 + \\frac{18 + 6}{3}. A student types −5^2 + 18 + 6 ÷ 3 straight across and gets −5. Could −5 be right? Make a prediction.

      :::solution Check your prediction
      **No — −5 is way too low.** Squaring a negative number gives a positive result, and adding a positive fraction makes the total even larger. You'll learn which keys and grouping rules prevent both traps, then find the exact keystrokes and value at the end of the lesson.
      :::

      > [!tip] Practice with the on-screen calculator here
      > Open the calculator on this page: <button class="btn btn-sm" onclick="GED.openCalculator()">🖩 Open calculator</button> <button class="btn btn-sm" onclick="GED.openCalcReference()">Calculator help</button>

      ## Keys you need

      The **TI-30XS MultiView** is the scientific calculator built into the GED Math test for every question after the first 5 (you can also bring your own to a testing center). Knowing which **function keys** enter negatives, fractions, powers and roots lets you type a multi-step expression accurately instead of hunting across the keypad.

      Why does the keypad separate the minus key (−) from the negative key **(−)**, and include a **2nd** key? Subtraction needs two numbers, while **(−)** marks a single number as negative; pressing subtraction at the start of a line tries to subtract from your previous answer. The **2nd** key unlocks the secondary function printed above a button, such as √ above **x²** and % above **(** .

      | To do this | On the TI-30XS |
      |---|---|
      | Clear the screen | **clear** (erases the whole entry/line) |
      | Delete one character | **delete** (erases one digit at the cursor; labeled **del** here) |
      | Negative number | **(−)** key (bottom row), *not* the minus key |
      | Square | **x²** |
      | Other powers | **^**, then the exponent |
      | Square root | **2nd** then **x²** (√) |
      | Fraction | **n/d** key; **▼** moves to denominator; **►** exits |
      | Mixed number (U n/d) | Whole number, **2nd**, **n/d**, top, **▼**, bottom, **►** |
      | Improper ↔ mixed toggle | **2nd** then **×10ⁿ** (n/d ◄► U n/d), then **enter** |
      | Switch exact fraction/radical ↔ decimal | **◄►** above **enter** (**F◂▸D** on this site’s calculator) |
      | Percent | **2nd** then **(** gives % |
      | Scientific notation | **×10ⁿ** key |
      | π | **π** key |

      Four everyday TI-30XS habits save you from sneaky errors:
      - **Exit templates with ►:** After typing a denominator, exponent, or radical (√), press the **right arrow (►)** before typing +, −, ×, or ÷ — otherwise the next operation stays trapped inside!
      - **Auto-reducing fractions:** Entering **18 n/d 24 enter** automatically simplifies the result to 3/4.
      - **Radical toggle (◄►):** If √12 gives the exact form 2√3 and the question asks for a decimal, press **◄►** to switch it to 3.464….
      - **Calculator Reference Sheet:** Forgot a key sequence during Part 2? Click the **Calculator Reference Sheet** button on the GED test screen (just like **Calculator help** right above).

      :::example Evaluate (−3.5)^2 + \\sqrt{81}
      First estimate: (−4)^2 + 9 = 25, so the answer should be a little under 25.
      Press **(** , **(−)** , **3.5** , **)** , **x²** , **+** , **2nd** , **x²** , **81** , **enter**.
      The calculator gives 12.25 + 9 = **21.25**, which matches our estimate. If an answer appears as a fraction, press **◄►** to switch it to a decimal.
      :::

      If you watch the video, listen for how the **2nd** key and the toggle key **◄►** work on the TI-30XS.

      {{video}}

      {{check:2}}

      {{check:0}}

      {{check:5}}

      {{check:7}}

      ### Where did this go off track?

      {{check:3}}

      {{check:6}}

      ## Common mistakes

      **Calculator entry errors** happen when the keystrokes you type don't match the order of operations you meant. Even when you know the math, one missing set of parentheses can flip a sign or split a fraction in half.

      Why does that happen? A fraction bar acts as an invisible grouping symbol around the entire numerator and the entire denominator, and squaring a negative number requires grouping the minus sign with the base. If you type a flat line of symbols without parentheses, the calculator applies the exponent or division only to the single number right next to it.

      1. **Negatives squared.** (−3)^2 = 9, but typing −3² gives −9. Use parentheses.
      2. **Fractions with sums.** For \\frac{12 + 8}{4}, type (12 + 8) ÷ 4, not 12 + 8 ÷ 4.
      3. **Reading the display.** Check for a tiny "×10ⁿ" in the answer.
      4. **Not clearing.** Old entries can sneak into your calculation.

      :::example Catch a fraction-bar error by estimating
      For \\frac{12 + 8}{4}, a quick estimate gives 20 ÷ 4 = **5**.
      Typing 12 + 8 ÷ 4 gives 12 + 2 = 14 — far from 5, which immediately warns you that parentheses are missing. Typing **(12 + 8) ÷ 4** gives **5**.
      :::

      > [!strategy] Don't over-use it
      > The calculator is fast for big numbers, but simple math is often faster in your head. And always estimate first so you can catch keying errors.

      {{check:1}}

      ## Back to the opening expression

      Now return to the expression from the start of the lesson: (−5)^2 + \\frac{18 + 6}{3}. Put both grouping rules together to fix the student's entry.

      {{check:4}}
    `,
    checks: [
      { type: 'fill', skill: calcKeys, stem: 'Use the calculator: (−4.5)^2 − \\sqrt{196}', answer: [6.25],
        hint: 'Wrap −4.5 in parentheses before squaring, then subtract 2nd x² 196.',
        explain: '20.25 − 14 = **6.25**.' },
      { type: 'mc', skill: calcErrors, stem: 'Which keystrokes correctly find \\frac{15 + 9}{3 × 2}?', choices: ['15 + 9 ÷ 3 × 2', '(15 + 9) ÷ 3 × 2', '(15 + 9) ÷ (3 × 2)', '15 + 9 ÷ (3 × 2)'], answer: 2,
        hint: 'A fraction bar groups the entire top and the entire bottom.',
        coach: ['Without parentheses, the calculator divides 9 by 3 first. How do you group both the top and bottom?', 'That groups the top, but divides by 3 and then multiplies the result by 2. What else needs parentheses?', null, 'That groups the bottom, but only divides 9 by 6 instead of (15 + 9).'],
        explain: 'Group the whole top and the whole bottom: **(15 + 9) ÷ (3 × 2)** = 4.' },
      { type: 'mc', skill: calcKeys, stem: 'You want to find \\sqrt{144} and switch a fraction result into a decimal on the TI-30XS. Which keys do you use?',
        choices: ['x² for the root, and n/d to switch to a decimal', '2nd then x² for the root, and ◄► to switch to a decimal', '^ for the root, and (−) to switch to a decimal', '2nd then ( for the root, and clear to switch to a decimal'],
        answer: 1,
        hint: 'Check which key unlocks the √ symbol above x² and which key toggles between fraction and decimal.',
        coach: ['x² squares a number instead of taking its root, and n/d enters a fraction rather than toggling the answer.', null, '^ enters an exponent and (−) enters a negative sign. Which keys give √ and toggle formats?', '2nd then ( gives %, and clear erases the screen. Check the table for √ and the toggle key.'],
        explain: 'Press **2nd** then **x²** for √, and press **◄►** to toggle between a fraction and a decimal.' },
      { type: 'mc', skill: calcKeys, stem: 'Right after clearing the screen, Luis wants to enter −8 × 5 on the TI-30XS. He presses the subtraction key −, then 8 × 5, and the screen shows Ans − 8 × 5. What went wrong?',
        choices: ['Luis pressed the subtraction key instead of the (−) negative key.', 'Luis needed parentheses around 5.', 'The TI-30XS cannot multiply negative numbers.', 'Luis should have pressed 2nd before ×.'],
        answer: 0,
        hint: 'Look at the two different keys for minus and negative on the TI-30XS.',
        coach: [null, 'Parentheses around 5 would not fix Ans − at the start. Which key marks a number as negative?', 'The TI-30XS handles negatives easily when you use the right key. Which key is on the bottom row?', 'Multiplication does not need the 2nd key. Why did Ans appear before the minus sign?'],
        explain: 'The subtraction key tells the calculator to subtract from the previous answer (**Ans**). Use the **(−)** key on the bottom row to enter a negative number.' },
      { type: 'mc', skill: calcErrors, stem: 'In the opening problem, a student typed −5^2 + 18 + 6 ÷ 3 for (−5)^2 + \\frac{18 + 6}{3} and got −5. Which keystrokes fix both errors and give the right answer?',
        choices: ['−5^2 + (18 + 6) ÷ 3, giving −17', '(−5)^2 + 18 + 6 ÷ 3, giving 45', '(−5^2 + 18 + 6) ÷ 3, giving −\\frac{1}{3}', '(−5)^2 + (18 + 6) ÷ 3, giving 33'],
        answer: 3,
        reflect: 'How does a quick mental estimate help you spot that −5 cannot be right?',
        hint: 'You need parentheses around −5 to square the negative, and around 18 + 6 to divide the whole numerator by 3.',
        coach: ['That fixes the fraction, but −5^2 still gives −25. How do you square negative 5?', 'That fixes (−5)^2 = 25, but 6 ÷ 3 still divides only 6 by 3. What else needs parentheses?', 'That puts everything inside the fraction and still computes −5^2 = −25.', null],
        explain: 'Parentheses around both parts give **(−5)^2 + (18 + 6) ÷ 3** = 25 + 24 ÷ 3 = 25 + 8 = **33**.' },
      { type: 'mc', skill: calcKeys, stem: 'On the TI-30XS, which key sequence enters the mixed number 3\\frac{2}{5} and then adds 1?',
        choices: ['3, n/d, 2, ▼, 5, +, 1', '3, 2nd, n/d, 2, ▼, 5, ►, +, 1', '3, 2nd, ×10ⁿ, 2, ▼, 5, ►, +, 1', '2nd, n/d, 3, ▼, 2, ▼, 5, +, 1'], answer: 1,
        hint: 'Use 2nd + n/d (`U n/d`) for a mixed number, and remember to press ► to leave the denominator before typing + 1.',
        coach: ['n/d enters a simple fraction without a whole-number slot, and skipping ► puts + 1 inside the denominator.', null,
          '2nd + ×10ⁿ converts an existing fraction between improper and mixed; use 2nd + n/d (`U n/d`) to enter a mixed number.',
          'Type the whole number 3 first before 2nd + n/d, or use ► after 3, and press ► to exit the denominator before + 1.'],
        explain: 'Type **3**, press **2nd** then **n/d** (`U n/d`), enter **2**, press **▼**, enter **5**, press **►** to exit the fraction, then type **+ 1**.' },
      { type: 'mc', skill: calcErrors, stem: 'To calculate \\sqrt{16} + 9 on the TI-30XS, Eli presses 2nd, x², 16, +, 9, enter without pressing ►, and gets 5. What went wrong?',
        choices: ['Nothing. \\sqrt{16} + 9 equals 5.', 'He should press clear instead of delete after typing 16.', 'Without pressing ► to exit the radical, + 9 stayed under the root, giving \\sqrt{25} = 5 instead of 4 + 9 = 13.', 'He should press ◄► before pressing enter.'], answer: 2,
        hint: 'Look at what 16 + 9 equals under the square root bar.',
        coach: ['\\sqrt{16} is 4, and 4 + 9 = 13, not 5.',
          'He didn’t mistype 16; he just stayed inside the radical box when typing + 9.', null,
          '◄► toggles an output format after pressing enter; it doesn’t exit a radical template during entry.'],
        explain: 'Always press **►** to exit a radical before typing `+ 9`. Otherwise the TI-30XS evaluates \\sqrt{16 + 9} = \\sqrt{25} = 5 instead of **13**.' },
      { type: 'mc', skill: calcKeys, stem: 'After computing \\sqrt{12}, your TI-30XS shows 2\\sqrt{3}, but the question asks you to round to the nearest hundredth. What should you press next?',
        choices: ['Press 2nd then ×10ⁿ to convert to a decimal.', 'Press delete to remove the radical.', 'Press clear to switch display modes.', 'Press ◄► (the toggle key above enter) to switch 2\\sqrt{3} to a decimal.'], answer: 3,
        hint: 'Which key toggles exact radical or fraction answers into decimal form?',
        coach: ['2nd + ×10ⁿ switches between improper fractions and mixed numbers, not radicals and decimals.',
          'Pressing delete edits your entry line rather than converting a simplified radical result.',
          'Pressing clear wipes the screen instead of converting your result.', null],
        explain: 'Pressing **◄►** switches exact radicals (like 2\\sqrt{3}) and fractions into decimals (**3.464…**, which rounds to 3.46).' }
    ],
    keyPoints: ['Use (−) for negatives and parentheses around them when squaring.', 'Use 2nd + n/d for mixed numbers, 2nd + ×10ⁿ for improper ↔ mixed, and ► to exit templates.', 'Use delete to erase one character vs. clear to erase the line; press ◄► to toggle fractions/radicals to decimals.', 'Put parentheses around fraction tops and bottoms, and use the on-screen Calculator Reference Sheet if needed.', 'The first 5 questions have no calculator.'],
    quiz: [
      { type: 'fill', skill: calcKeys, followUp: true, stem: 'Calculate: 2.5 × 10^3 × 4 × 10^{-5} (answer as a decimal)', answer: [0.1],
        hint: 'Use the ×10ⁿ key for scientific notation, or multiply 2.5 × 4 and add the exponents of 10.',
        explain: '2.5 × 4 = 10; 10^{3−5} = 10^{−2}. 10 × 0.01 = **0.1**.' },
      { type: 'fill', skill: calcKeys, stem: 'Calculate and round to the nearest hundredth: π × 6.2^2', answer: [120.76], tol: 0.01,
        hint: 'Use the π key, then ×, then 6.2, then x².',
        explain: '6.2² = 38.44. 38.44 × π ≈ **120.76**.' },
      { type: 'mc', skill: calcErrors, followUp: true, stem: 'A student types −6² into the calculator and gets −36. What did they want if they meant "negative six, squared"?', choices: ['−36 is correct', 'They should type (−6)² to get 36', 'They should type 6² to get −36', 'Squares can\'t be negative, so the calculator is broken'], answer: 1,
        hint: 'Without parentheses, does the exponent apply to the negative sign?',
        coach: ['Without parentheses, the calculator squares 6 first and applies the minus sign after. What is (−6) × (−6)?', null, '6² equals positive 36, not −36. How do you include the negative sign when squaring?', 'The calculator is following order of operations, not broken. How do you group the negative with 6?'],
        explain: 'Without parentheses, only the 6 is squared. **(−6)² = 36**.' },
      { type: 'fill', skill: calcKeys, stem: 'Calculate: \\frac{3}{8} + \\frac{5}{6} as a decimal, rounded to the nearest hundredth.', answer: [1.21], tol: 0.005,
        hint: 'Enter each fraction with the n/d key, add them, and press ◄► to see the decimal.',
        explain: '0.375 + 0.8333 = 1.2083 ≈ **1.21**.' },
      { type: 'mc', skill: calcErrors, stem: 'After a calculation, the TI-30XS display shows 4.2 × 10^{-3}. A student writes 4.2 as the final answer. What mistake did they make?',
        choices: ['They ignored the × 10^{-3}; the actual value is 0.0042.', 'Nothing; 4.2 × 10^{-3} equals 4.2.', 'They ignored the × 10^{-3}; the actual value is 4,200.', 'They should subtract 3 from 4.2 to get 1.2.'],
        answer: 0,
        hint: 'Read the full display, including the small power of 10 on the right.',
        coach: [null, 'Look at the × 10^{-3} on the display. Does multiplying by 10^{-3} leave 4.2 unchanged?', 'A negative exponent moves the decimal point left to make a smaller number, not right.', '10^{-3} means dividing by 1,000, not subtracting 3.'],
        explain: 'Always check the right side of the display for **× 10ⁿ**. Moving the decimal 3 places left gives **0.0042**.' },
      { type: 'mc', skill: calcKeys, stem: 'Which key sequence on the TI-30XS converts a displayed improper fraction (such as \\frac{11}{4}) into a mixed number (2\\frac{3}{4})?',
        choices: ['2nd then ×10ⁿ (n/d ◄► U n/d), then enter', '2nd then n/d (U n/d), then enter', 'n/d then ◄►', 'delete then clear'], answer: 0,
        hint: 'Look for the secondary conversion command `n/d ◄► U n/d` above the scientific notation key.',
        coach: [null, '2nd + n/d opens the template to type a new mixed number rather than converting an existing answer.',
          '◄► switches between fraction and decimal, not improper fraction and mixed number.',
          'delete and clear erase characters or lines rather than converting formats.'],
        explain: 'Press **2nd** then **×10ⁿ** (`n/d ◄► U n/d`), then **enter** to toggle between improper fractions and mixed numbers.' },
      { type: 'mc', skill: calcErrors, stem: 'You meant to enter 25 × 85 on the TI-30XS, but typed 25 × 88 instead. Which key removes only the last 8 without erasing 25 × 8?',
        choices: ['clear', 'delete', '◄►', '2nd'], answer: 1,
        hint: 'Which key deletes one character at the cursor instead of wiping the whole line?',
        coach: ['clear erases the entire entry line, forcing you to retype 25 × 8.', null,
          '◄► toggles an answer between exact and decimal forms.', '2nd activates secondary green functions above keys rather than erasing digits.'],
        explain: 'Use **delete** (labeled **del** on this site’s calculator) to remove one digit without losing the rest of your entry.' },
      { type: 'mc', skill: calcKeys, stem: 'On the TI-30XS, you enter 18 n/d 24 enter. What does the calculator show, and where can you check key sequences if you forget one during Part 2 of the GED test?',
        choices: ['18/24 unreduced; only the Formula Sheet is on screen', '0.75 automatically; no calculator help is available on screen', '3/4 (auto-reduced); click the on-screen Calculator Reference Sheet', 'Syntax error; press ◄► first'], answer: 2,
        hint: 'The TI-30XS simplifies fractions automatically and includes an on-screen help sheet for keys.',
        coach: ['The TI-30XS reduces fractions automatically, and the test provides calculator help on screen.',
          'Fractions stay in reduced fraction form until you press ◄►, and a reference sheet is built into the toolbar.', null,
          'Entering 18 n/d 24 enter is completely valid syntax.'],
        explain: 'The TI-30XS **auto-reduces** fractions to **3/4**, and clicking the on-screen **Calculator Reference Sheet** shows key sequences anytime during Part 2.' }
    ],
    recall: [
      { type: 'fill', skill: calcKeys, stem: 'Use a calculator to evaluate: (−2.5)^2 + \\sqrt{225}', answer: [21.25],
        hint: 'Use parentheses around −2.5 before squaring, then add 2nd x² 225.',
        explain: '(−2.5)^2 = 6.25 and \\sqrt{225} = 15. Adding them gives 6.25 + 15 = **21.25**.' },
      { type: 'fill', skill: calcKeys, stem: 'Use a calculator to find \\frac{4}{9} + \\frac{7}{10} as a decimal, rounded to the nearest hundredth.', answer: [1.14], tol: 0.005,
        hint: 'Enter both fractions with n/d, add them, and press ◄► to switch to a decimal.',
        explain: '\\frac{4}{9} ≈ 0.4444 and \\frac{7}{10} = 0.7. Their sum is 1.1444…, which rounds to **1.14**.' },
      { type: 'mc', skill: calcErrors, stem: 'Which keystrokes correctly compute \\frac{30 − 12}{4 + 2}?',
        choices: ['30 − 12 ÷ 4 + 2', '(30 − 12) ÷ (4 + 2)', '(30 − 12) ÷ 4 + 2', '30 − (12 ÷ 4) + 2'],
        answer: 1,
        hint: 'Group both the entire numerator and the entire denominator.',
        coach: ['Without parentheses, the calculator divides 12 by 4 first. How do you group both parts?', null, 'That groups the top, but divides only by 4 before adding 2. What else needs parentheses?', 'That still divides 12 by 4 instead of dividing (30 − 12) by (4 + 2).'],
        explain: 'Wrap both the top and bottom in parentheses: **(30 − 12) ÷ (4 + 2)** = 18 ÷ 6 = 3.' },
      { type: 'mc', skill: calcErrors, stem: 'On the TI-30XS, a student enters −7² instead of (−7)² when evaluating x² for x = −7. What happens?',
        choices: ['The calculator returns 49 either way.', 'The calculator returns −14 instead of 49.', 'The calculator returns −49 instead of 49.', 'The calculator shows a syntax error.'],
        answer: 2,
        hint: 'Without parentheses, does the exponent apply to the negative sign?',
        coach: ['Parentheses change what the exponent applies to. What does −(7²) equal?', 'Squaring multiplies 7 by itself, not by 2.', null, '−7² is valid syntax, just not the value the student wanted. What does it output?'],
        explain: 'Without parentheses, only 7 is squared: −(7²) = **−49**, whereas (−7)² = **49**.' },
      { type: 'mc', skill: calcErrors, stem: 'On the TI-30XS, Nora wants to compute 2^3 + 5, so she presses 2, ^, 3, +, 5, enter without pressing ► to exit the exponent box. What did the calculator evaluate?',
        choices: ['2^3 + 5 = 13, because exponents exit before +.', '(2 + 5)^3 = 343.', '2 × 3 + 5 = 11.', '2^{3 + 5} = 2^8 = 256, because + 5 stayed inside the exponent.'],
        answer: 3,
        hint: 'Until you press ►, anything you type stays inside the raised exponent box.',
        coach: ['You must press ► manually to leave an exponent box on the TI-30XS.',
          'The 2 was already entered as the base before pressing ^.',
          '^ enters an exponent, not multiplication.', null],
        explain: 'Without pressing **►**, `+ 5` stays in the exponent box, evaluating **2^{3+5} = 256** instead of 13.' },
      { type: 'mc', skill: calcKeys, stem: 'On the TI-30XS, the screen shows 3\\sqrt{2}. Which key switches it to 4.2426…, and which key sequence enters a mixed number like 4\\frac{1}{3}?',
        choices: ['◄► switches to decimal; 2nd then n/d enters a mixed number.', '2nd then x² switches to decimal; n/d enters a mixed number.', '2nd then ×10ⁿ switches to decimal; ◄► enters a mixed number.', 'delete switches to decimal; clear enters a mixed number.'],
        answer: 0,
        hint: 'Use the answer toggle key above enter for decimals, and `U n/d` above the fraction key for mixed numbers.',
        coach: [null, '2nd + x² enters a new square root rather than toggling an answer to a decimal.',
          '2nd + ×10ⁿ converts between improper fractions and mixed numbers.',
          'delete and clear erase characters or lines rather than toggling formats.'],
        explain: '**◄►** toggles exact radicals to decimals, and **2nd + n/d** (`U n/d`) enters a mixed number.' }
    ]
  });

  const stratPacing = 'Pace yourself and handle GED question types';
  const stratSolve = 'Use elimination, estimation and backsolving';

  L({
    id: 'm-strategies',
    guided: true,
    objectives: ['Manage your time on the 115-minute test', 'Use elimination, estimation and backsolving', 'Handle each GED question type confidently'],
    examples: {
      [stratPacing]: 'Time',
      [stratSolve]: 'Strategies'
    },
    body: `
      **Quick check** · You have 115 minutes to answer about 46 questions. About how many minutes is that per question?

      :::solution Check your estimate
      115 ÷ 46 ≈ **2.5 minutes per question**. Keeping that pace in mind tells you when one tough problem is starting to eat into the rest of the test.
      :::

      Halfway through the GED Math test, you hit a multiple-choice equation: *Which value of x solves 4(x − 2) = 2x + 6?* You've already stared at the algebra for two minutes and the clock is ticking. Should you keep grinding through algebra, leave it blank, or switch to a shortcut? Make a prediction.

      :::solution Check your prediction
      **Switch to a shortcut — or guess, flag, and move on.** Testing the answer choices (backsolving) can solve it in seconds without rearranging the equation, and if a question still stalls you past 3 minutes, guessing and flagging saves your time for easier points ahead. You'll solve that equation at the end of the lesson.
      :::

      Knowing the math is most of the battle. These strategies help you show what you know under timed conditions.

      If you watch the video, listen for when to backsolve versus when to estimate and eliminate.

      {{video}}

      ## Time

      **Test pacing** means budgeting your minutes across the whole exam so one stubborn question doesn't rob you of time for easier ones later. On the 115-minute GED Math test, a steady rhythm keeps you calm and prevents rushing at the end.

      Why does pacing matter so much? Every question earns points toward your score, and a quick question near the end is worth just as much as a hard one in the middle — spending 6 minutes on one item can cost you two or three solvable questions later.

      - About **46 questions in 115 minutes** is roughly **2.5 minutes per question**.
      - The first 5 questions have no calculator. Once you move past them, you **can't go back**.
      - **Use the Two-Pass System on Part 2:** On **Pass 1**, answer every question you know how to solve quickly; whenever a question stalls you past 2–3 minutes or looks unusually long, enter your best guess, click **Flag for Review**, and move on. On **Pass 2**, spend your remaining time on those flagged items — locking in all easier points first!

      ## Never leave a question blank

      **Strategic guessing** means choosing your best answer on any problem you can't finish instead of leaving it empty. Because there is **no penalty for wrong answers**, a guess always has a chance while a blank guarantees zero.

      {{check:0}}

      {{check:5}}

      ## Strategies

      **Test-taking strategies** are structured shortcuts — eliminating impossible choices, estimating, backsolving and picking easy numbers — that help you find or confirm an answer faster. They are built for multiple-choice questions when exact algebra feels slow or risky.

      Why do these shortcuts work so well? On a multiple-choice item, the right answer is already sitting in front of you, so narrowing or testing the four choices often takes half the time of solving from scratch and doubles as a built-in check.

      :::strategy Eliminate
      Cross out answers that are obviously wrong: the wrong sign, way too big or small, or the wrong units. Even removing one or two choices raises your odds.
      :::

      :::strategy Estimate
      Round the numbers and solve roughly. Often only one answer choice is close.
      :::

      :::strategy Backsolve (plug in the answers)
      For "Which value of x...?" questions, try each answer choice in the problem. Start with a middle value.
      :::

      :::strategy Pick numbers
      If the problem uses variables only, choose easy numbers (like x = 2) and test which answer choice matches.
      :::

      :::strategy Use the formula sheet, but know what's missing
      Area of rectangles, triangles and circles, and circumference, are **not** on it.
      :::

      :::strategy Watch out for partial-answer traps
      On multi-step multiple-choice problems, test writers often include the **intermediate result from Step 1** (like the discount amount $30, or a pre-tax subtotal) as an answer choice. Always re-read the **final sentence** of the question before clicking!
      :::

      :::example Backsolve 2(x + 3) = 18 from choices 4, 6, 8, 10
      Start with a middle choice, **x = 6**: 2(6 + 3) = 2(9) = 18 ✓.
      Starting in the middle saves work: even if the first try were too small or too large, you would immediately know which direction to move next.
      :::

      {{check:1}}

      {{check:6}}

      ### Where did this go off track?

      {{check:2}}

      ## Question types on the GED Math test

      **GED question formats** are the five interactive ways the test asks you to submit an answer, beyond standard multiple choice. Knowing how each format behaves before test day prevents losing credit to a simple entry mistake like typing words into a number-only box.

      | Type | Tip |
      |---|---|
      | Multiple choice | Read all four choices before picking. |
      | Fill-in-the-blank | Type only the number unless told otherwise. Check the units. You may type fractions like 3/4. For symbols not on your keyboard (π, √, ≤, ≥, ≠), click inside the answer box and open the **Symbol Selector** toolbar (Σ / Æ) to insert the symbol rather than spelling it out in words. |
      | Drop-down | Choose the word, symbol or number that completes the statement. |
      | Drag-and-drop | Drag answers into boxes; sometimes you won't use every tile. |
      | Hot spot | Click a point on a graph or a part of a picture. |

      {{check:3}}

      {{check:7}}

      ## Before test day

      **Test-day preparation** means rehearsing the real timing and arriving rested so nerves don't slow down your thinking. Because **145 passes**, you don't need a perfect score — you need a steady plan you've already practiced.

      - Take a full **timed** practice test to build stamina.
      - Sleep well. Eat something. Arrive early (or log in early for online testing).
      - Remember: **145 passes**. You do not need a perfect score.

      ## Back to the opening question

      Return to the equation from the start of the lesson: 4(x − 2) = 2x + 6. Use backsolving with the choices to find x quickly.

      {{check:4}}
    `,
    checks: [
      { type: 'mc', skill: stratPacing, stem: 'You are on question 12 and have spent 4 minutes on it without solving it. What is the best move?', choices: ['Keep working until you solve it', 'Leave it blank and move on', 'Make your best guess, flag it, and move on', 'Restart the test'], answer: 2,
        hint: 'Your budget is about 2.5 minutes per question, and there is no penalty for guessing.',
        coach: ['Spending more time here can cost you easier questions later. What protects your pace?', 'A blank gets zero credit, and there is no penalty for guessing.', null, 'You cannot restart the GED test once it begins. How do you handle a stuck question?'],
        explain: '**Guess, flag, move on.** Blanks get no credit, and time is limited.' },
      { type: 'mc', skill: stratSolve, stem: 'Without multiplying out 39.8 × 19.6, which estimate helps you eliminate wrong answer choices?',
        choices: ['40 × 20 = 800', '30 × 10 = 300', '40 + 20 = 60', '40 × 200 = 8,000'],
        answer: 0,
        hint: 'Round each factor to the nearest ten before multiplying.',
        coach: [null, '39.8 is much closer to 40 than 30, and 19.6 is much closer to 20 than 10.', 'The problem asks you to multiply, not add.', '19.6 rounds to 20, not 200.'],
        explain: '39.8 rounds to 40 and 19.6 rounds to 20, giving 40 × 20 = **800**. Any choice far from 800 can be eliminated right away.' },
      { type: 'mc', skill: stratSolve, stem: 'To test which expression equals 2(x + 3), Maya picks x = 0 and gets 6 for both 2x + 6 and 5x + 6, so she chooses 5x + 6. What went wrong?',
        choices: ['You can never plug in numbers to test expressions.', 'x = 0 made two choices match; Maya should test another number like x = 2.', '2(0 + 3) equals 5, not 6.', 'She should have left the question blank.'],
        answer: 1,
        hint: 'Plug x = 2 into 2(x + 3), 2x + 6 and 5x + 6 to see what changes.',
        coach: ['Picking numbers is a valid strategy — you just need a number that separates the remaining choices.', null, '0 + 3 = 3 and 2 × 3 = 6, so her arithmetic at x = 0 was fine. Why did two choices tie?', 'Never leave a question blank on the GED. How can Maya break the tie between 2x + 6 and 5x + 6?'],
        explain: 'When a test value gives a tie, pick another number like **x = 2**: 2(2 + 3) = 10 matches 2x + 6 = 10 and eliminates 5x + 6 = 16.' },
      { type: 'mc', skill: stratPacing, stem: 'On Part 1 (the first 5 no-calculator questions), Jordan skips question 3 planning to come back after finishing Part 2 with the calculator. What will happen?',
        choices: ['Jordan can return to question 3 anytime during the 115 minutes.', 'The calculator automatically unlocks for question 3.', 'The test pauses until question 3 is answered.', 'Once Jordan leaves Part 1, they cannot go back to question 3.'],
        answer: 3,
        hint: 'Recall the rule about moving past the first 5 no-calculator questions.',
        coach: ['You can revisit flagged questions within Part 2, but Part 1 locks once you leave it.', 'Part 1 is strictly no-calculator, and you cannot bring the calculator back to it.', 'The test lets you move on — and locks Part 1 behind you.', null],
        explain: 'Once you move past the first 5 no-calculator questions, **you cannot go back**. Always answer all 5 before starting Part 2.' },
      { type: 'mc', skill: stratSolve, stem: 'Which value of x solves 4(x − 2) = 2x + 6? Use backsolving with the choices.',
        choices: ['3', '5', '7', '9'],
        answer: 2,
        reflect: 'Did starting with a middle choice save you from testing every option?',
        hint: 'Start with a middle choice like 5 or 7 and check whether both sides match.',
        coach: ['At x = 3: 4(1) = 4 and 2(3) + 6 = 12. Left side is too small — try a larger choice.', 'At x = 5: 4(3) = 12 and 2(5) + 6 = 16. Still too small — move up.', null, 'At x = 9: 4(7) = 28 and 2(9) + 6 = 24. Left side is too large — step down.'],
        explain: 'Try **x = 7**: 4(7 − 2) = 4(5) = 20 and 2(7) + 6 = 20 ✓. Backsolving confirms **x = 7**.' },
      { type: 'mc', skill: stratPacing, stem: 'Using the **Two-Pass System** on Part 2 of the GED Math test, what should you do when you hit a long word problem you aren’t sure how to start?',
        choices: ['Spend 8 minutes trying every method until you finish it before moving on.', 'Leave it blank and skip straight ahead.', 'Enter your best guess, click Flag for Review, lock in easier questions first, and return on Pass 2.', 'Go back to Part 1 to recheck your earlier answers first.'],
        answer: 2,
        hint: 'Protect your time for solvable questions later while making sure no flagged item goes unanswered.',
        coach: ['Spending 8 minutes on one question risks leaving easier questions unread at the end.',
          'Always enter a guess before moving on — there is no penalty for guessing.', null,
          'You cannot return to Part 1 after leaving it.'],
        explain: 'On Pass 1, **guess, flag, and move on** when stalled so you can collect easy points first and return on Pass 2.' },
      { type: 'mc', skill: stratSolve, stem: 'A $120 coat is 25% off, and then 10% sales tax is added to the sale price. Choices are A: $30, B: $90, C: $99, D: $102. Why are $30 and $90 included as **partial-answer traps**?',
        choices: ['$30 is the sales tax and $90 is the final price.', '$30 is only the discount and $90 is only the pre-tax sale price, while the question asks for the total with tax ($99).', 'Both $30 and $90 are random numbers unrelated to the problem.', 'Partial-answer traps appear only on Part 1.'],
        answer: 1,
        hint: 'Trace each step: 25% of $120 = $30, $120 − $30 = $90, and 1.10 × $90 = $99.',
        coach: ['Check the numbers: 25% of $120 is $30 (the discount), not the 10% tax.', null,
          'Wrong GED choices are carefully built from intermediate steps rather than random guesses.',
          'Partial-answer traps appear throughout both Part 1 and Part 2.'],
        explain: '$30 is just the discount and $90 is just the sale price before tax. Re-reading the final question catches that **total with tax = $99**.' },
      { type: 'mc', skill: stratPacing, stem: 'A fill-in-the-blank GED item asks for an exact circle area using π (such as 25π) or an inequality using ≤. How should you enter symbols not on a standard keyboard?',
        choices: ['Click the on-screen Symbol Selector toolbar to insert the symbol into the answer box.', 'Spell out words like "pi" or "less than or equal to".', 'Type the symbol into the TI-30XS calculator instead of the answer box.', 'Leave out the symbol and type only the number.'],
        answer: 0,
        hint: 'Look at the math tools available on the GED test toolbar for fill-in-the-blank boxes.',
        coach: [null, 'Fill-in-the-blank items expect the mathematical symbol rather than spelled-out words.',
          'The calculator screen is for computing, not submitting your answer.',
          'Omitting π changes 25π (≈ 78.5) into 25, making the answer wrong.'],
        explain: 'Click inside the answer box and open the **Symbol Selector** toolbar (`Σ` / `Æ`) to insert `π`, `√`, `≤`, `≥`, or `≠`.' }
    ],
    keyPoints: ['Use the Two-Pass System: answer confident questions first; guess, flag, and return to hard ones.', 'Answer every question; there is no penalty for guessing, and use the Symbol Selector for math symbols.', 'Eliminate, estimate, backsolve, pick numbers, and watch for partial-answer traps on multi-step items.', 'You cannot return to the first 5 no-calculator questions after leaving them.'],
    quiz: [
      { type: 'mc', skill: stratSolve, followUp: true, stem: 'Which value of x solves 3(x − 4) = 2x + 1? Use backsolving with the choices.', choices: ['5', '9', '11', '13'], answer: 3,
        hint: 'Start with a middle choice like 9 or 11 and compare both sides.',
        coach: ['At x = 5: 3(1) = 3 and 2(5) + 1 = 11. Too small — try a larger choice.', 'At x = 9: 3(5) = 15 and 2(9) + 1 = 19. Still too small — move up.', 'At x = 11: 3(7) = 21 and 2(11) + 1 = 23. Very close — try 13.', null],
        explain: 'Try 13: 3(9) = 27 and 2(13) + 1 = 27 ✓. **x = 13**.' },
      { type: 'mc', skill: stratSolve, stem: 'Estimate: 49.7 × 20.3 is closest to:', choices: ['100', '700', '1,000', '10,000'], answer: 2,
        hint: 'Round 49.7 to 50 and 20.3 to 20 before multiplying.',
        coach: ['50 × 20 has two zeros, not just 5 × 20 = 100.', 'Round up to 50 and down to 20: what is 50 × 20?', null, '50 × 20 = 1,000, not 10,000 (which would be 50 × 200).'],
        explain: '50 × 20 = **1,000**.' },
      { type: 'mc', skill: stratSolve, stem: 'Pick numbers: if n is an odd number, which expression is always even?', choices: ['n + 2', '2n + 1', 'n + 1', '3n'], answer: 2,
        hint: 'Plug in an easy odd number like n = 3 into every choice.',
        coach: ['Try n = 3: 3 + 2 = 5, which is odd.', 'Try n = 3: 2(3) + 1 = 7, which is odd.', null, 'Try n = 3: 3(3) = 9, which is odd.'],
        explain: 'Try n = 3: 5, 7, **4**, 9. Only n + 1 is even.' },
      { type: 'mc', skill: stratSolve, stem: 'Which formula will you need to memorize because it is NOT on the GED formula sheet?', choices: ['Volume of a cylinder', 'Area of a circle', 'Quadratic formula', 'Slope'], answer: 1,
        hint: 'Think of the basic 2D area and circumference formulas that GED expects you to know.',
        coach: ['Volume of a cylinder (V = πr²h) is on the GED formula sheet.', null, 'The quadratic formula is provided on the GED formula sheet.', 'The slope formula is provided on the GED formula sheet.'],
        explain: '**Area of a circle** (A = πr²) is not on the sheet.' },
      { type: 'mc', skill: stratPacing, followUp: true, stem: 'On a fill-in-the-blank GED Math question that asks "How many dollars?" with a $ sign already printed before the box, how should you enter an answer of 45 dollars?',
        choices: ['Type $45 dollars', 'Type 45', 'Type forty-five', 'Leave it blank and write 45 on the scratchpad'],
        answer: 1,
        hint: 'Check the rule for fill-in-the-blank questions when units are already shown.',
        coach: ['The $ sign is already outside the box, and fill-in boxes expect only the number.', null, 'Enter digits rather than words unless the prompt asks for words.', 'The scratchpad is not graded — always enter your answer in the box.'],
        explain: 'For fill-in-the-blank items, type **only the number** (**45**) unless told otherwise.' },
      { type: 'mc', skill: stratPacing, stem: 'Which statement accurately describes the **Two-Pass System** on Part 2 of the GED Math test?',
        choices: ['Skip hard questions without guessing so you can recognize them faster.', 'Finish all 41 questions in 20 minutes, then redo every question twice.', 'Answer only fill-in-the-blank questions on Pass 1 and multiple-choice on Pass 2.', 'Answer quick, confident questions on Pass 1 while guessing and flagging harder ones to revisit on Pass 2.'],
        answer: 3,
        hint: 'Pass 1 locks in all easy points while protecting you against leaving questions unanswered.',
        coach: ['Never leave a question blank when moving past it; put in a best guess before flagging.',
          'Rushing through 41 questions in 20 minutes causes careless errors; take ~2 minutes on confident items and flag tough ones.',
          'Pass 1 and Pass 2 sort questions by difficulty/time needed, not by question format.', null],
        explain: 'The **Two-Pass System** answers quick, confident questions on Pass 1 while guessing and flagging harder ones for Pass 2.' },
      { type: 'mc', skill: stratSolve, stem: 'A gym charges a $40 sign-up fee plus $25 per month. A member pays for 6 months and receives a $15 credit. To find the total paid, a student calculates 25 × 6 = 150, sees $150 as Choice A, and picks it without finishing. What trap caught the student?',
        choices: ['A partial-answer trap: $150 is only the monthly total before adding the $40 fee and subtracting the $15 credit ($175).', 'A rounding trap from estimating too soon.', 'Using the Symbol Selector instead of the calculator.', 'Leaving Part 1 too early.'],
        answer: 0,
        hint: 'Compare what $150 measures with what the final question asks for (total paid).',
        coach: [null, '25 × 6 = 150 is exact, not rounded; the student simply stopped after Step 1.',
          'This is a multiple-choice item, not a symbol-entry box.',
          'The error came from stopping midway through the steps, not from Part 1 navigation.'],
        explain: '$150 is a **partial-answer trap** (monthly charges alone). Adding the $40 fee and subtracting the $15 credit gives **$175**.' }
    ],
    recall: [
      { type: 'mc', skill: stratPacing, stem: 'You have 25 minutes left on Part 2 and 10 questions remaining. You hit a tricky geometry problem and spend 3.5 minutes without a clear plan. What is the best move?',
        choices: ['Pick your best guess, flag it, and move on to the remaining questions', 'Spend 10 more minutes on it so you don’t miss a single point', 'Leave it blank and skip ahead', 'Go back to Part 1 to double-check your first 5 answers'],
        answer: 0,
        hint: 'With 25 minutes for 10 questions, your budget is 2.5 minutes per question.',
        coach: [null, 'Spending 10 minutes on one item leaves under 2 minutes each for the remaining 9.', 'There is no guessing penalty — a blank guarantees zero credit.', 'Once you leave Part 1, you cannot go back to it.'],
        explain: 'At 2.5 minutes per question, **guess, flag, and move on** protects your time for the rest of the test and lets you return if time remains.' },
      { type: 'mc', skill: stratPacing, stem: 'On a GED Math drag-and-drop question, there are 6 answer tiles and 4 empty boxes. Which statement is true?',
        choices: ['You must squeeze all 6 tiles into the 4 boxes.', 'You will leave 2 tiles unused.', 'You should type the answers instead of dragging.', 'Drag-and-drop questions are not scored.'],
        answer: 1,
        hint: 'Does a drag-and-drop question always use every tile?',
        coach: ['Each box holds one tile, and extra tiles are included as distractors.', null, 'Drag-and-drop items require dragging tiles into the boxes.', 'Every question type on the GED Math test counts toward your score.'],
        explain: 'On drag-and-drop items, you often **won’t use every tile** — extra tiles are distractors, so 2 tiles stay unused.' },
      { type: 'mc', skill: stratSolve, stem: 'Estimate: 79.4 × 30.2 is closest to:',
        choices: ['240', '1,100', '2,400', '24,000'],
        answer: 2,
        hint: 'Round 79.4 to 80 and 30.2 to 30 before multiplying.',
        coach: ['Check the zeros: 80 × 30 has two zeros, not one.', '80 × 30 is 8 × 3 with two zeros attached.', null, '80 × 30 has two zeros (2,400), not three (24,000).'],
        explain: '80 × 30 = **2,400**. Rounding first lets you eliminate the other choices immediately.' },
      { type: 'mc', skill: stratSolve, stem: 'Use backsolving: which value of x solves 5(x − 1) = 3x + 7?',
        choices: ['2', '4', '5', '6'],
        answer: 3,
        hint: 'Start with a middle choice like 4 or 5 and check if both sides are equal.',
        coach: ['At x = 2: 5(1) = 5 and 3(2) + 7 = 13. Too small — try a larger choice.', 'At x = 4: 5(3) = 15 and 3(4) + 7 = 19. Closer — move up.', 'At x = 5: 5(4) = 20 and 3(5) + 7 = 22. Almost equal — try 6.', null],
        explain: 'Try **x = 6**: 5(6 − 1) = 5(5) = 25 and 3(6) + 7 = 25 ✓. So **x = 6**.' },
      { type: 'mc', skill: stratPacing, stem: 'On a fill-in-the-blank GED question asking for an exact circumference in terms of π (like 14π), where do you get the π symbol if it isn’t on your keyboard?',
        choices: ['The Formula Sheet window', 'The on-screen Symbol Selector toolbar', 'The Flag for Review menu', 'Type the letters "pi" because symbols are not scored'],
        answer: 1,
        hint: 'Which toolbar tool inserts special math symbols directly into an answer box?',
        coach: ['The Formula Sheet displays formulas to read, not clickable symbols to insert into your answer.', null,
          'Flag for Review marks questions to revisit later.',
          'Typed words like "pi" do not match the π symbol; insert π from the toolbar.'],
        explain: 'Use the on-screen **Symbol Selector** toolbar to insert `π` and other math symbols into fill-in-the-blank boxes.' },
      { type: 'mc', skill: stratSolve, stem: 'A shop orders 4 boxes of 12 mugs at $3 per mug, minus a $12 bundle discount. Choice B is $144 and Choice C is $132. Why is $144 a **partial-answer trap**?',
        choices: ['$144 adds the $12 discount instead of subtracting it.', '$144 counts mugs instead of dollars.', '$144 is the full price (48 × $3) before subtracting the $12 discount; the final total is $132.', '$144 uses 4 × 12 instead of 48 × 3.'],
        answer: 2,
        hint: 'What does 4 × 12 × $3 equal before you apply the bundle discount?',
        coach: ['$144 + $12 would be $156, not $144.',
          '4 × 12 = 48 mugs; $144 is the pre-discount dollar total.', null,
          '4 × 12 is 48 mugs, whereas 48 × $3 is $144.'],
        explain: '48 mugs × $3 = $144 is only Step 1. Subtracting the $12 discount gives the final answer **$132**.' }
    ]
  });
})();
