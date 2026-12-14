/* Math Unit 6: Algebra - Expressions and Equations */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;


  const foilBox = F.fig(F.areaBox({ label: 'Box for (x + 3)(x − 5)', cols: ['x', '−5'], rows: ['x', '+3'], cells: [['x²', '−5x'], ['3x', '−15']],
    colors: [['#dbeafe', '#fde68a'], ['#fde68a', '#fecaca']] }),
    'The box method does the same four multiplications. The two yellow boxes are the middle terms: −5x + 3x = <strong>−2x</strong>.');

  const factorBox = F.fig(F.areaBox({ label: 'Box for x² + 7x + 12 = (x + 3)(x + 4)', cols: ['x', '+4'], rows: ['x', '+3'], cells: [['x²', '4x'], ['3x', '12']],
    colors: [['#dbeafe', '#fde68a'], ['#fde68a', '#fecaca']] }),
    'Factoring is the box in reverse: x² and 12 go in the corners, and 3x + 4x = 7x. The edges, <strong>(x + 3)(x + 4)</strong>, are the factors.');

  const parabola = F.fig(F.graph({ xmin: -8, xmax: 6, ymin: -26, ymax: 10, size: 320, height: 360, ytick: 5, label: 'Parabola y = x² + 2x − 24 crossing the x-axis at −6 and 4',
    curves: [{ f: function (x) { return x * x + 2 * x - 24; }, color: '#9333ea', width: 3, label: 'y = x² + 2x − 24', lx: -1, ly: -12, anchor: 'middle' }],
    points: [{ x: -6, y: 0, label: 'x = −6', dx: -8, dy: -10, anchor: 'end', color: '#15803d', r: 6 }, { x: 4, y: 0, label: 'x = 4', dx: 8, dy: -10, color: '#15803d', r: 6 }] }),
    'The solutions are where the parabola crosses the x-axis (where y = 0).');

  function ineqLine(o) {
    const W = 440, H = 68, L = 28, R = 28, y = 28, col = o.color || '#2563eb';
    const step = o.step || 1, span = o.max - o.min;
    const X = function (v) { return L + (v - o.min) / span * (W - L - R); };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += F.line(L - 10, y, W - R + 10, y, '#1b2533', 2) + F.arrowHead(W - R + 16, y, 1, 0, '#1b2533', 8) + F.arrowHead(L - 16, y, -1, 0, '#1b2533', 8);
    for (let v = o.min; v <= o.max; v += step) {
      const x = X(v);
      s += F.line(x, y - 5, x, y + 5, '#1b2533', v === 0 ? 2 : 1.3);
      s += F.text(x, y + 22, String(v).replace('-', '−'), { size: 11.5, anchor: 'middle', weight: v === 0 ? 700 : 400, color: '#475569' });
    }
    if (o.ray) {
      const rx = X(o.ray.at);
      if (o.ray.dir === 'right') s += F.line(rx, y, W - R + 8, y, col, 6) + F.arrowHead(W - R + 16, y, 1, 0, col, 11);
      else s += F.line(L - 8, y, rx, y, col, 6) + F.arrowHead(L - 16, y, -1, 0, col, 11);
      s += '<circle cx="' + rx.toFixed(1) + '" cy="' + y + '" r="6.5" fill="' + (o.ray.open ? '#fff' : col) + '" stroke="' + col + '" stroke-width="2.4"/>';
    } else if (o.from != null && o.to != null) {
      const x1 = X(o.from), x2 = X(o.to);
      s += F.line(x1, y, x2, y, col, 6);
      s += '<circle cx="' + x1.toFixed(1) + '" cy="' + y + '" r="6.5" fill="' + (o.fromOpen ? '#fff' : col) + '" stroke="' + col + '" stroke-width="2.4"/>';
      s += '<circle cx="' + x2.toFixed(1) + '" cy="' + y + '" r="6.5" fill="' + (o.toOpen ? '#fff' : col) + '" stroke="' + col + '" stroke-width="2.4"/>';
    }
    return F.fig(F.svg(W, H, o.label, s), o.caption || '');
  }

  const exParts = 'Identify variables, terms and coefficients';
  const exEval = 'Evaluate an algebraic expression';
  const exTrans = 'Translate words into an expression';

  L({
    id: 'm-expressions',
    guided: true,
    objectives: ['Understand variables, terms and coefficients', 'Evaluate expressions by substituting values', 'Translate words into algebraic expressions'],
    examples: {
      [exParts]: 'The vocabulary',
      [exEval]: 'Evaluating expressions',
      [exTrans]: 'Translating words into algebra'
    },
    body: `
      **Quick check** · What is 3 × (−4) + 10?

      :::solution Check the arithmetic
      3 × (−4) = −12, and −12 + 10 = **−2**.
      :::

      A streaming service charges a $12 setup fee plus $9 per month. If you want a single rule that works for 6 months, 12 months or any number of months, which part of the bill changes and which part stays the same?

      :::solution Check your thinking
      The **$12 setup fee** stays the same no matter how long you stay. The **$9 per month** changes with the number of months. You’ll write and evaluate an expression for a 12-month cost at the end of the lesson.
      :::

      Algebra uses letters called **variables** to stand for numbers you don't know yet, or numbers that can change. An **algebraic expression** combines numbers, variables and operations into a reusable rule without an equals sign.

      If you watch the video, listen for how the speaker tells a coefficient apart from a constant.

      {{video}}

      ## The vocabulary

      Every algebraic expression is built from named pieces: **variables** (letters for changing numbers), **terms** (chunks separated by + or −), **coefficients** (numbers multiplying a variable) and **constants** (plain numbers with no variable). Knowing these names helps you read formulas and follow algebra directions without guessing which piece they mean.

      In the expression **4x + 7**:
      - **x** is the variable
      - **4** is the **coefficient** (the number multiplying the variable). 4x means 4 × x.
      - **4x** and **7** are **terms** (pieces separated by + or −)
      - **7** is the **constant** (a term with no variable)

      A minus sign belongs to the term right after it: in **6y − 9**, the terms are **6y** and **−9**, so the constant is **−9**.

      {{check:2}}

      ## Evaluating expressions

      **Evaluating** an expression means replacing each variable with a specific number and calculating the result. That is how you turn a general rule — like a monthly bill or a temperature formula — into an actual dollar amount or measurement.

      Why do parentheses matter when you plug in a number? Because **4x** means multiplication (4 × x), and an exponent applies only to what sits directly beneath it. Putting parentheses around the substituted value keeps multiplication clear and protects negative signs.

      **Substitute** (plug in) the value for the variable, then use the order of operations.

      :::example Evaluate 3x^2 − 2x + 5 when x = −2.
      Replace each x with (−2), then follow PEMDAS:
      3(−2)^2 − 2(−2) + 5 = 3(4) + 4 + 5 = 12 + 4 + 5 = **21**
      :::

      > [!tip] Always use parentheses when you substitute
      > Writing 3(−2)^2 instead of 3 −2^2 prevents sign mistakes.

      {{check:3}}

      {{check:0}}

      ### Where did this go off track?

      {{check:4}}

      ## Translating words into algebra

      **Translating** turns an everyday description of a calculation into an algebraic expression. You use this whenever a word problem describes a fee, a discount or a relationship between two quantities.

      Why does word order matter with subtraction? Addition and multiplication give the same answer in either order, but subtraction does not: “5 less than 12” means start at 12 and take away 5 (12 − 5 = 7), not 5 − 12. So “5 less than a number” flips the order to n − 5.

      | Words | Expression |
      |---|---|
      | 5 more than a number | n + 5 |
      | 5 less than a number | n − 5 (*not* 5 − n) |
      | twice a number | 2n |
      | a number divided by 4 | \\frac{n}{4} |
      | 3 times the sum of a number and 2 | 3(n + 2) |
      | the square of a number, decreased by 1 | n^2 − 1 |

      :::example A gym charges a $50 sign-up fee plus $25 per month. Write an expression for the cost of m months.
      The $50 fee happens once (constant), and $25 repeats for each of the m months (25m): **50 + 25m**
      :::

      Try a quick pause before the check: how would you write “4 less than twice a number”?

      :::solution Check your translation
      Start with twice a number (2n), then take 4 away: **2n − 4**.
      :::

      {{check:1}}

      ## Back to the streaming bill

      Use what you learned to evaluate the streaming expression **12 + 9m** for a full year.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: exEval, stem: 'Evaluate 5a − 2b when a = 4 and b = −3.', answer: [26],
        hint: 'Replace a with (4) and b with (−3). Watch the double negative in −2(−3).',
        explain: '5(4) − 2(−3) = 20 + 6 = **26**.' },
      { type: 'mc', skill: exTrans, stem: 'Which expression means "7 less than 3 times a number"?', choices: ['7 − 3n', '3n − 7', '3(n − 7)', '7n − 3'], answer: 1,
        hint: 'With "less than," start with the second quantity and subtract the first.',
        coach: ['"7 less than" takes 7 away from 3n, not 3n away from 7.', null, 'Parentheses would mean 3 times the difference of a number and 7.', 'Which number multiplies the variable in "3 times a number"?'],
        explain: 'Start with 3 times a number (3n), then take 7 away: **3n − 7**.' },
      { type: 'mc', skill: exParts, stem: 'In the expression 5m − 8, Mia says the coefficient is 5m and the constant is 8. What went wrong?',
        choices: ['Nothing — 5m is the coefficient and 8 is the constant.', 'The coefficient is −8 and the constant is 5.', 'The coefficient is 5 (the number only), and the constant is −8 (the minus sign stays with it).', 'The expression has no constant because of the minus sign.'], answer: 2,
        hint: 'A coefficient is only the number in front of the variable, and a minus sign belongs to the term after it.',
        coach: ['Does a coefficient include the variable m? And what happens to the minus sign before 8?', 'Which number multiplies the variable m, and which number stands alone?', null, 'A term with no variable is still a constant even when it is negative.'],
        explain: 'The coefficient is just the number multiplying m (**5**), and the minus sign stays with the constant (**−8**).' },
      { type: 'fill', skill: exEval, stem: 'To evaluate 2x^2 − 5 when x = −3, substitute with parentheses: 2(−3)^2 − 5. First find (−3)^2 = [[0]]', answer: [9],
        hint: 'Multiply −3 by −3.',
        explain: '(−3)^2 = (−3)(−3) = **9**. Then 2(9) − 5 = 13.' },
      { type: 'mc', skill: exEval, stem: 'To evaluate 4x − 3 when x = −2, Devon writes 4 − 2 − 3 = −1. What went wrong?',
        choices: ['Devon should have added 3 instead of subtracting 3.', '4x means 4 times x, not 4 minus 2. With parentheses: 4(−2) − 3 = −11.', 'Nothing — replacing x with −2 gives 4 − 2 − 3.', 'Devon should have squared −2 before multiplying by 4.'], answer: 1,
        hint: 'What operation connects 4 and x in 4x?',
        coach: ['The − 3 is already correct. Look closely at what Devon did with 4x.', null, 'Writing 4 − 2 turned multiplication into subtraction. What is 4 × (−2)?', 'There is no exponent on x here. What does 4x mean?'],
        explain: '4x means 4 × x. Using parentheses gives 4(−2) − 3 = −8 − 3 = **−11**.' },
      { type: 'fill', skill: exEval, stem: 'A streaming service charges a $12 setup fee plus $9 per month (12 + 9m). What is the total cost for 12 months?', prefix: '$', answer: [120],
        reflect: 'How did separating the fixed fee from the monthly rate make the 12-month cost easy to find?',
        hint: 'Substitute m = 12 into 12 + 9m.',
        explain: '12 + 9(12) = 12 + 108 = **$120**.' }
    ],
    keyPoints: ['Coefficient = number in front of a variable; constant = number by itself (keep its sign).', 'Substitute with parentheses, then use PEMDAS.', '"Less than" and "subtracted from" flip the order.'],
    quiz: [
      { type: 'fill', skill: exEval, followUp: true, stem: 'Evaluate 2x^2 + 3x when x = 5.', answer: [65],
        hint: 'Square 5 first, then multiply by 2, then add 3(5).',
        explain: '2(25) + 15 = 50 + 15 = **65**.' },
      { type: 'mc', skill: exTrans, followUp: true, stem: 'A taxi charges $3 plus $2.25 per mile. Which expression gives the cost for m miles?', choices: ['3m + 2.25', '5.25m', '3 + 2.25m', '2.25(3 + m)'], answer: 2,
        hint: 'Which charge happens once, and which one repeats for every mile?',
        coach: ['That puts m on the $3 base fare instead of the $2.25 per-mile rate.', 'Combining $3 and $2.25 charges the $3 base fare on every single mile.', null, 'Distributing 2.25(3 + m) would multiply the $3 base fare by 2.25.'],
        explain: 'Fixed $3 once, plus $2.25 for each mile: **3 + 2.25m**.' },
      { type: 'fill', skill: exEval, stem: 'Evaluate \\frac{a + b}{c} when a = 10, b = 8 and c = −3.', answer: [-6],
        hint: 'Add the numerator first, then divide by −3.',
        explain: '(10 + 8) ÷ (−3) = 18 ÷ (−3) = **−6**.' },
      { type: 'mc', skill: exParts, followUp: true, stem: 'In the expression 6y^2 − 9y + 4, what is the coefficient of y?', choices: ['6', '−9', '4', '2'], answer: 1,
        hint: 'Find the term with y (not y^2) and include its sign.',
        coach: ['6 is the coefficient of y^2, not y.', null, '4 has no variable — it is the constant term.', '2 is the exponent on y^2, not a coefficient.'],
        explain: 'The term with y is −9y, so the coefficient is **−9**.' },
      { type: 'mc', skill: exTrans, stem: 'Which expression means "half the difference of a number and 10"?', choices: ['\\frac{1}{2}n − 10', '\\frac{n − 10}{2}', '\\frac{10 − n}{2}', '2(n − 10)'], answer: 1,
        hint: 'Take the difference of a number and 10 first, then divide the whole difference by 2.',
        coach: ['That takes half of n only, not half of the whole difference.', null, 'Check the order: "the difference of a number and 10" is n − 10.', 'Multiplying by 2 doubles the difference instead of taking half.'],
        explain: 'First the difference (n − 10), then half of it: **\\frac{n − 10}{2}**.' },
      { type: 'fill', skill: exEval, stem: 'The formula F = \\frac{9}{5}C + 32 converts Celsius to Fahrenheit. What is F when C = 25?', answer: [77],
        hint: 'Multiply \\frac{9}{5} by 25 first, then add 32.',
        explain: '\\frac{9}{5} × 25 = 45. 45 + 32 = **77**.' }
    ],
    recall: [
      { type: 'mc', skill: exParts, stem: 'In the expression −3k + 14 − 7k^2, what is the constant term?', choices: ['−3', '−7', '14', 'k'], answer: 2,
        hint: 'Look for the term that has no variable.',
        coach: ['−3 multiplies k, so it is a coefficient.', '−7 multiplies k^2, so it is a coefficient.', null, 'k is a variable, not a constant.'],
        explain: 'The term with no variable is **14**.' },
      { type: 'mc', skill: exParts, stem: 'How many terms are in the expression 8p − p + 6?', choices: ['2', '3', '4', '6'], answer: 1,
        hint: 'Count the pieces separated by + or − signs.',
        coach: ['Don’t skip −p — it is its own term (with coefficient −1).', null, '8p counts as one term, not two separate terms.', '6 is the constant term, not the number of terms.'],
        explain: 'The three terms are 8p, −p and 6, so there are **3** terms.' },
      { type: 'fill', skill: exEval, stem: 'Evaluate 4n^2 − n when n = −3.', answer: [39],
        hint: 'Use parentheses: 4(−3)^2 − (−3).',
        explain: '4(9) − (−3) = 36 + 3 = **39**.' },
      { type: 'fill', skill: exEval, stem: 'The formula C = 18 + 6h gives the cost of renting a kayak for h hours. What is the cost for h = 7 hours?', prefix: '$', answer: [60],
        hint: 'Multiply 6 by 7, then add 18.',
        explain: '18 + 6(7) = 18 + 42 = **$60**.' },
      { type: 'mc', skill: exTrans, stem: 'Which expression means "9 subtracted from twice a number"?', choices: ['9 − 2x', '2x − 9', '2(x − 9)', '9x − 2'], answer: 1,
        hint: '"Subtracted from" puts the starting amount first.',
        coach: ['That subtracts twice a number from 9 instead of 9 from twice a number.', null, 'Parentheses would double the difference instead of subtracting 9 from 2x.', 'Which number multiplies x in "twice a number"?'],
        explain: 'Start with twice a number (2x) and subtract 9: **2x − 9**.' },
      { type: 'mc', skill: exTrans, stem: 'A repair shop charges a $45 diagnostic fee plus $60 per hour. Which expression gives the total cost for h hours?', choices: ['45h + 60', '105h', '45 + 60h', '60(h + 45)'], answer: 2,
        hint: 'Attach h to the hourly rate, not the one-time fee.',
        coach: ['That multiplies the one-time $45 fee by every hour.', 'Adding 45 and 60 before multiplying by h charges the diagnostic fee every hour.', null, 'That multiplies the $45 fee by 60.'],
        explain: 'One-time $45 fee plus $60 for each hour: **45 + 60h**.' }
    ]
  });

  const polyVocab = 'Classify polynomials and use standard form';
  const polyCombine = 'Combine like terms';
  const polyDist = 'Use the distributive property';
  const polyMult = 'Add, subtract and multiply polynomials';

  L({
    id: 'm-polynomials',
    guided: true,
    objectives: ['Classify polynomials by terms and degree and write them in standard form', 'Combine like terms, including multi-variable terms', 'Use the distributive property', 'Add, subtract and multiply polynomials, including monomials, binomials and trinomials'],
    examples: {
      [polyVocab]: 'Polynomial terms, degree, and standard form',
      [polyCombine]: 'Like terms',
      [polyDist]: 'The distributive property',
      [polyMult]: 'Multiplying two binomials: FOIL'
    },
    body: `
      **Quick check** · Split 12 into 10 + 2 to find 5(10 + 2).

      :::solution Check the product
      5(10) + 5(2) = 50 + 10 = **60**.
      :::

      A square garden has side length x feet. You extend one side by 3 feet and the other side by 2 feet, making a rectangle (x + 3) by (x + 2). Is the new area x^2 + 6, or is it larger than that? Make a prediction.

      :::solution Check your prediction
      **Larger than x^2 + 6.** Extending both sides adds two strips along the edges (3x and 2x) in addition to the 3-by-2 corner. You’ll find the full area expression at the end of the lesson.
      :::

      A **polynomial** is an expression with one or more terms, like 3x^2 − 5x + 2. Learning to simplify and multiply polynomials lets you combine formulas and work with areas, volumes and equations.

      If you watch the video, listen for how every term in the first parentheses multiplies every term in the second.

      {{video}}

      ## Polynomial terms, degree, and standard form

      **Polynomial vocabulary** names expressions by how many terms they have and by their highest exponent. Putting a polynomial in **standard form** lines its terms up from largest power to smallest so you can spot its size and behavior right away.

      - **Monomial:** 1 term (such as 7x or −3a^2b)
      - **Binomial:** 2 terms (such as 2x + 5)
      - **Trinomial:** 3 terms (such as x^2 − 4x + 9)
      - **Degree of a term:** add the exponents of its variables (remember x means x^1). For example, 5x^2y has degree 2 + 1 = **3**; a plain constant like 9 has degree **0**.
      - **Degree of a polynomial:** the highest term degree in the expression.
      - **Standard form:** terms ordered from highest degree to lowest degree. The coefficient on that first (highest-degree) term is the **leading coefficient**.

      :::example Write 6x − 2x^3 + 9 + 4x^2 in standard form, and name its degree and leading coefficient.
      Order the terms from highest power of x to lowest: **−2x^3 + 4x^2 + 6x + 9**.
      The highest exponent is **3** (degree 3), and the coefficient on −2x^3 is **−2** (leading coefficient −2).
      :::

      {{check:6}}

      ## Like terms

      **Like terms** are terms that have the exact same variable raised to the exact same power. Combining them shrinks a long expression into a cleaner equivalent one.

      Why can you combine 4x and −7x, but not 3x^2 and 3x? Because x and x^2 represent different units — like lengths and square areas. You can add 4 feet and −7 feet, but you cannot merge 3 square feet with 3 feet into a single term.

      - 4x and −7x are like terms → 4x − 7x = **−3x**
      - 3x^2 and 3x are **not** like terms (different powers)

      :::example Simplify 5x^2 + 3x − 2x^2 + 8 − x
      Group like terms: (5x^2 − 2x^2) + (3x − x) + 8 = **3x^2 + 2x + 8**
      :::

      ### Multi-variable like terms

      When a term contains more than one variable—such as 4x^2y or 3xy—**every** variable and its exponent must match to be like terms. You can combine 4x^2y and −7x^2y to get **−3x^2y**, because both have x^2y. However, x^2y and xy^2 are **not** like terms because the square sits on different variables.

      {{check:7}}

      {{check:2}}

      ## The distributive property

      The **distributive property** multiplies a factor outside parentheses across every term inside. You use it whenever you need to clear parentheses before combining like terms or solving an equation.

      Why does a(b + c) equal ab + ac? Just as 5(10 + 2) means 5 groups of 10 plus 5 groups of 2, multiplying a group by a multiplies each piece inside the group by a.

      Multiply the outside term by **every** term inside: a(b + c) = ab + ac

      - 3(2x − 5) = **6x − 15**
      - −2(x − 4) = −2x + 8   *(watch the signs!)*

      {{check:3}}

      {{check:0}}

      ## Subtracting polynomials

      **Subtracting polynomials** removes every term of the second polynomial from the first. You use it to find differences between two revenue, cost or area formulas.

      Why do all the signs in the second polynomial flip? Because subtracting (x^2 − 5x) is the same as distributing −1 to every term inside: −1(x^2) − 1(−5x) = −x^2 + 5x.

      Distribute the minus sign to **every** term in the second polynomial.

      (4x^2 + 3x) − (x^2 − 5x) = 4x^2 + 3x − x^2 + 5x = **3x^2 + 8x**

      ## Multiplying two binomials: FOIL

      A **binomial** is a two-term polynomial such as x + 3, and **FOIL** is a checklist for multiplying two binomials. It guarantees you don’t miss any of the four partial products — just like finding the four sections of a rectangle’s area.

      Why are there four products? Because each of the two terms in the first binomial must distribute to both terms in the second binomial: **F**irst, **O**uter, **I**nner, **L**ast.

      :::example (x + 3)(x − 5)
      - **F**irst: x · x = x^2
      - **O**uter: x · (−5) = −5x
      - **I**nner: 3 · x = 3x
      - **L**ast: 3 · (−5) = −15
      - Combine: x^2 − 5x + 3x − 15 = **x^2 − 2x − 15**
      :::

      ${foilBox}

      > [!warn] Squaring a binomial
      > (x + 4)^2 means (x + 4)(x + 4) = x^2 + 8x + 16. It is **not** x^2 + 16.

      {{check:1}}

      ### Where did this go off track?

      {{check:4}}

      ## Multiplying monomials and larger polynomials

      Multiplying **monomials** or multiplying a **binomial by a trinomial** uses the exact same distribution and exponent laws as FOIL. Knowing how to multiply any combination of polynomials lets you simplify volume formulas and higher-degree expressions.

      Why do exponents add when multiplying? Writing x^2 · x^3 out gives (x · x) · (x · x · x) = x^5, so you **multiply the coefficients** and **add the exponents on matching variables**.

      :::example Multiply two multi-variable monomials: (3x^2y)(−4xy^3)
      - Coefficients: 3 · (−4) = −12
      - x powers: x^2 · x^1 = x^3
      - y powers: y^1 · y^3 = y^4
      - Result: **−12x^3y^4**
      :::

      {{check:8}}

      ### Multiplying a binomial by a trinomial

      When multiplying a two-term binomial by a three-term trinomial, distribute **both** terms of the binomial across all three terms of the trinomial (6 partial products), then combine like terms.

      :::example Multiply (x + 3)(x^2 − 2x + 5)
      - Distribute x: x(x^2 − 2x + 5) = x^3 − 2x^2 + 5x
      - Distribute 3: 3(x^2 − 2x + 5) = 3x^2 − 6x + 15
      - Combine like terms: x^3 + (−2x^2 + 3x^2) + (5x − 6x) + 15 = **x^3 + x^2 − x + 15**
      :::

      {{check:9}}

      ## Back to the extended garden

      Multiply the new dimensions **(x + 3)(x + 2)** to find the full area expression for the garden from the opening question.

      {{check:5}}
    `,
    checks: [
      { type: 'mc', skill: polyDist, stem: 'Simplify: 4(x − 3) − 2(x + 1)', choices: ['2x − 14', '2x − 10', '2x − 11', '6x − 14'], answer: 0,
        hint: 'Distribute 4 across (x − 3) and −2 across (x + 1), then combine like terms.',
        coach: [null, 'Check the last term: −2 times +1 is −2, not +2. Combine −12 and −2.', 'Did −2 multiply the +1 inside the second parentheses?', 'Combine 4x − 2x carefully — the second group is subtracted.'],
        explain: '4x − 12 − 2x − 2 = **2x − 14**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (2x + 1)(x + 4)', choices: ['2x^2 + 4', '2x^2 + 9x + 4', '2x^2 + 8x + 4', '3x^2 + 5x + 4'], answer: 1,
        hint: 'Use FOIL: First, Outer, Inner, Last, then combine the two x terms.',
        coach: ['You multiplied First and Last, but what about the Outer (8x) and Inner (1x) terms?', null, 'You have 8x from Outer, plus 1x from Inner. What is 8x + 1x?', 'First is 2x · x = 2x^2 (not 3x^2). Check Outer and Inner too.'],
        explain: 'F: 2x^2. O: 8x. I: x. L: 4. Total: **2x^2 + 9x + 4**.' },
      { type: 'mc', skill: polyCombine, stem: 'Nora simplifies 3x^2 + 5x as 8x^3. What went wrong?',
        choices: ['She should have added the coefficients to get 8x^2.', '3x^2 and 5x are not like terms because their powers of x differ, so they cannot be combined.', 'Nothing — add the coefficients and add the exponents.', 'She should have multiplied 3 and 5 to get 15x^3.'], answer: 1,
        hint: 'Do 3x^2 and 5x have the same variable raised to the same power?',
        coach: ['You can only add coefficients when the variable powers match. Do x^2 and x match?', null, 'Adding exponents happens when multiplying powers, not when adding unlike terms.', 'The operation between 3x^2 and 5x is addition, not multiplication.'],
        explain: '**3x^2 and 5x are not like terms** (one has x^2, the other has x), so 3x^2 + 5x is already simplified.' },
      { type: 'fill', skill: polyDist, stem: 'To distribute −3(x − 5), multiply −3 by x and −3 by −5. That gives −3x + [[0]]', answer: [15],
        hint: 'A negative times a negative is positive. What is (−3)(−5)?',
        explain: '(−3)(−5) = **15**, so −3(x − 5) = −3x + 15.' },
      { type: 'mc', skill: polyMult, stem: 'Sam expands (x + 6)^2 as x^2 + 36. What is missing?',
        choices: ['Nothing — squaring each term inside is complete.', 'The 36 should be 12.', 'The middle terms 6x + 6x = 12x, because (x + 6)^2 = (x + 6)(x + 6) = x^2 + 12x + 36.', 'The exponent on x should be 4.'], answer: 2,
        hint: 'Write (x + 6)^2 out as (x + 6)(x + 6) and apply FOIL.',
        coach: ['Test x = 1: (1 + 6)^2 = 49, but 1^2 + 36 = 37. Why are they different?', '6 × 6 is 36, so the constant is right. Look at the Outer and Inner products.', null, 'x · x is x^2, not x^4. What comes from the Outer and Inner products?'],
        explain: '(x + 6)(x + 6) = x^2 + 6x + 6x + 36 = x^2 + **12x** + 36. Sam skipped the middle term.' },
      { type: 'mc', skill: polyMult, stem: 'Expand (x + 3)(x + 2) to find the area expression for the extended garden.',
        choices: ['x^2 + 6', 'x^2 + 5x + 6', 'x^2 + 6x + 5', '2x + 5'], answer: 1,
        reflect: 'How does the middle term 5x connect to the two extra strips you pictured at the start?',
        hint: 'Multiply First, Outer, Inner, Last and combine the x terms.',
        coach: ['That leaves out the Outer (2x) and Inner (3x) strips.', null, 'Check which numbers multiply (3 × 2) and which numbers add (3 + 2).', 'Adding the dimensions gives 2x + 5, but area multiplies length by width.'],
        explain: 'x^2 + 2x + 3x + 6 = **x^2 + 5x + 6**.' },
      { type: 'mc', skill: polyVocab, stem: 'Write 5x − 3x^4 + 2x^2 − 9 in standard form. What are its degree and leading coefficient?',
        choices: ['Degree 4, leading coefficient −3', 'Degree 4, leading coefficient 5', 'Degree 7, leading coefficient −3', 'Degree 1, leading coefficient 5'], answer: 0,
        hint: 'Put the term with the highest exponent first, then read its exponent (degree) and front number (leading coefficient).',
        coach: [null, '5 is the coefficient of the first term as originally written, not in standard form. Put −3x^4 first.', 'Do not add exponents across different terms; the degree is the single highest exponent.', 'Look for the highest exponent in the polynomial, not just the first term listed.'],
        explain: 'Standard form is **−3x^4 + 2x^2 + 5x − 9**, so the degree is **4** and the leading coefficient is **−3**.' },
      { type: 'mc', skill: polyCombine, stem: 'Simplify: 6x^2y + 3xy − 2x^2y + 5xy^2',
        choices: ['4x^2y + 8xy^2', '4x^2y + 3xy + 5xy^2', '12x^4y^4', '9x^2y + 3xy'], answer: 1,
        hint: 'Only terms with identical variables and identical powers on each variable can combine.',
        coach: ['3xy and 5xy^2 do not have the same power on y, so they cannot combine.', null, 'Keep exponents unchanged when adding like terms, and keep unlike terms separate.', 'Check 6 − 2: 2x^2y is subtracted, and 5xy^2 has y^2 instead of x^2.'],
        explain: 'Only 6x^2y and −2x^2y share the exact same variables and powers: **4x^2y + 3xy + 5xy^2**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (−3x^2y^4)(5xy^2)',
        choices: ['−15x^2y^8', '2x^3y^6', '−15x^3y^6', '−15x^3y^8'], answer: 2,
        hint: 'Multiply −3 by 5, and add the exponents for x (x^2 · x^1) and for y (y^4 · y^2).',
        coach: ['Remember x is x^1, and add exponents when multiplying: 4 + 2 = 6, not 8.', 'Multiply the coefficients −3 and 5 rather than adding them.', null, 'Add the y exponents (4 + 2 = 6) rather than multiplying 4 × 2.'],
        explain: '(−3)(5) = −15, x^{2+1} = x^3, y^{4+2} = y^6 → **−15x^3y^6**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (x − 2)(x^2 + 4x − 1)',
        choices: ['x^3 + 2x^2 − 9x + 2', 'x^3 + 2x^2 − 7x + 2', 'x^3 − 8x + 2', 'x^3 + 6x^2 − 9x − 2'], answer: 0,
        hint: 'Distribute x across (x^2 + 4x − 1), then distribute −2 across (x^2 + 4x − 1), and combine like terms.',
        coach: [null, 'Check the x terms: −1x and −2(4x) = −8x combine to −9x, not −7x.', 'Don’t skip the middle x^2 and x products from distributing both x and −2.', 'Check the signs on −2(4x) and −2(−1): +4x^2 − 2x^2 = +2x^2, and (−2)(−1) = +2.'],
        explain: '(x^3 + 4x^2 − x) + (−2x^2 − 8x + 2) = **x^3 + 2x^2 − 9x + 2**.' }
    ],
    keyPoints: ['Standard form orders terms from highest degree to lowest; leading coefficient sits in front.', 'Only combine like terms (every variable and its exponent must match).', 'Distribute to every term inside parentheses, including signs; multiply coefficients and add exponents on matching bases.', 'FOIL for two binomials; distribute each term for larger polynomials; (a + b)^2 ≠ a^2 + b^2.'],
    quiz: [
      { type: 'mc', skill: polyCombine, followUp: true, stem: 'Simplify: 7a + 3b − 2a + 5b', choices: ['5a + 8b', '13ab', '9a + 8b', '5a − 2b'], answer: 0,
        hint: 'Combine the a terms together and the b terms together.',
        coach: [null, 'a terms and b terms are not like terms, so they stay separate.', 'Check the sign on 2a: it is subtracted from 7a.', 'Both 3b and 5b are positive — add them together.'],
        explain: '(7a − 2a) + (3b + 5b) = **5a + 8b**.' },
      { type: 'mc', skill: polyCombine, stem: '(3x^2 − 2x + 6) + (x^2 + 5x − 9) =', choices: ['4x^2 + 3x − 3', '4x^2 − 7x − 3', '3x^4 + 3x − 3', '4x^2 + 3x + 15'], answer: 0,
        hint: 'Add matching powers: x^2 with x^2, x with x, constants with constants.',
        coach: [null, 'Check the x terms: what is −2x + 5x?', 'Adding 3x^2 + x^2 keeps the exponent at 2 and adds the coefficients (3 + 1).', 'Check the constants: what is 6 + (−9)?'],
        explain: '3x^2 + x^2 = 4x^2; −2x + 5x = 3x; 6 − 9 = −3. **4x^2 + 3x − 3**.' },
      { type: 'mc', skill: polyMult, followUp: true, stem: '(5y^2 + 2y) − (3y^2 − 4y) =', choices: ['2y^2 − 2y', '2y^2 + 6y', '8y^2 + 6y', '2y^2 − 6y'], answer: 1,
        hint: 'Distribute the minus sign to both 3y^2 and −4y.',
        coach: ['Subtracting −4y turns it into +4y. What is 2y + 4y?', null, '3y^2 is subtracted from 5y^2, not added.', 'Check the sign when you subtract −4y: minus a negative is positive.'],
        explain: '5y^2 + 2y − 3y^2 + 4y = **2y^2 + 6y**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (x − 6)(x − 2)', choices: ['x^2 + 12', 'x^2 − 8x + 12', 'x^2 − 8x − 12', 'x^2 + 8x + 12'], answer: 1,
        hint: 'Use FOIL and watch the signs: (−6)(−2) is positive.',
        coach: ['Don’t skip the Outer (−2x) and Inner (−6x) terms.', null, 'What is (−6) × (−2)? A negative times a negative is positive.', 'Both Outer (−2x) and Inner (−6x) are negative. What is their sum?'],
        explain: 'x^2 − 2x − 6x + 12 = **x^2 − 8x + 12**.' },
      { type: 'mc', skill: polyMult, stem: 'Expand: (x + 5)^2', choices: ['x^2 + 25', 'x^2 + 10x + 25', 'x^2 + 5x + 25', '2x + 10'], answer: 1,
        hint: 'Rewrite as (x + 5)(x + 5) and FOIL.',
        coach: ['Squaring a binomial also creates two middle terms: 5x + 5x.', null, 'Both Outer and Inner give 5x. Combine 5x + 5x.', 'That multiplies (x + 5) by 2 instead of by (x + 5).'],
        explain: '(x + 5)(x + 5) = x^2 + 5x + 5x + 25 = **x^2 + 10x + 25**.' },
      { type: 'mc', skill: polyDist, followUp: true, stem: 'Simplify: 2x(3x − 4) + 5x', choices: ['6x^2 − 3x', '6x^2 + x', '6x − 3x', '11x^2 − 8x'], answer: 0,
        hint: 'Distribute 2x to both terms inside, then combine the x terms.',
        coach: [null, 'Check the middle product: 2x · (−4) = −8x. Then add 5x.', 'What is 2x · 3x? Multiplying x by x gives x^2.', '5x is outside the parentheses and only combines with −8x, not with 6x^2.'],
        explain: '6x^2 − 8x + 5x = **6x^2 − 3x**.' },
      { type: 'mc', skill: polyVocab, followUp: true, stem: 'Write 7 + 2x^3 − 5x in standard form and identify its degree and classification.',
        choices: ['2x^3 − 5x + 7; degree 3 trinomial', '7 − 5x + 2x^3; degree 3 trinomial', '2x^3 − 5x + 7; degree 4 trinomial', '2x^3 − 5x + 7; degree 3 binomial'], answer: 0,
        hint: 'Standard form puts the highest power of x first, and the number of terms gives the name.',
        coach: [null, 'Standard form puts the highest exponent (2x^3) first, not the constant 7.', 'The degree is the highest single exponent (3), not the sum of exponents across different terms.', 'Count all three terms (2x^3, −5x, and 7): three terms make a trinomial.'],
        explain: 'Ordered from highest exponent down: **2x^3 − 5x + 7**, which has 3 terms (trinomial) and highest exponent **3**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (4a^3b^2)(−2a^2b^5)',
        choices: ['2a^5b^7', '−8a^6b^{10}', '−8a^5b^7', '−8a^5b^3'], answer: 2,
        hint: 'Multiply 4 by −2, then add exponents on a and add exponents on b.',
        coach: ['Multiply the coefficients (4 × −2 = −8) rather than adding them.', 'Add exponents on matching bases (3 + 2 = 5 and 2 + 5 = 7) instead of multiplying them.', null, 'Add the exponents on b (2 + 5 = 7) rather than subtracting.'],
        explain: '4(−2) = −8, a^{3+2} = a^5, b^{2+5} = b^7 → **−8a^5b^7**.' },
      { type: 'mc', skill: polyCombine, stem: 'Simplify: (5x^2y − 3xy + y^2) − (2x^2y − 7xy)',
        choices: ['3x^2y − 10xy + y^2', '3x^2y + 4xy + y^2', '7x^2y + 4xy + y^2', '3x^2y + 4xy − y^2'], answer: 1,
        hint: 'Distribute the minus sign to both 2x^2y and −7xy before combining matching multi-variable terms.',
        coach: ['Subtracting −7xy turns into +7xy. What is −3xy + 7xy?', null, '2x^2y is subtracted from 5x^2y, not added.', 'y^2 stays +y^2 because it is in the first parentheses.'],
        explain: '5x^2y − 3xy + y^2 − 2x^2y + 7xy = **3x^2y + 4xy + y^2**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (2x + 1)(x^2 − 3x + 5)',
        choices: ['2x^3 − 6x^2 + 5', '2x^3 − 5x^2 + 7x + 5', '2x^3 − 7x^2 + 7x + 5', '2x^3 − 5x^2 + 13x + 5'], answer: 1,
        hint: 'Distribute 2x across all three terms, distribute +1 across all three terms, and combine like terms.',
        coach: ['Remember to multiply 2x by −3x and 5, and multiply 1 by x^2 and −3x.', null, 'Check −6x^2 + 1x^2: −6 + 1 = −5, not −7.', 'Check +10x + (−3x): 10 − 3 = +7x, not +13x.'],
        explain: '(2x^3 − 6x^2 + 10x) + (x^2 − 3x + 5) = **2x^3 − 5x^2 + 7x + 5**.' }
    ],
    recall: [
      { type: 'mc', skill: polyCombine, stem: 'Simplify: 6m^2 − 4m + 2m^2 + 9m', choices: ['8m^2 + 5m', '8m^4 + 5m', '13m^3', '8m^2 − 13m'], answer: 0,
        hint: 'Combine m^2 terms with m^2 terms and m terms with m terms.',
        coach: [null, 'Adding like terms keeps the exponent at 2.', 'You cannot combine m^2 terms and m terms into one term.', 'Check −4m + 9m carefully: 9 is larger than 4.'],
        explain: '(6m^2 + 2m^2) + (−4m + 9m) = **8m^2 + 5m**.' },
      { type: 'mc', skill: polyCombine, stem: 'Add: (4k^2 + k − 7) + (2k^2 − 6k + 3)', choices: ['6k^2 + 7k − 4', '6k^4 − 5k − 4', '6k^2 − 5k − 4', '6k^2 − 5k + 10'], answer: 2,
        hint: 'Combine matching terms: k^2, k and constants.',
        coach: ['Check k + (−6k): 1 − 6 is −5, not +7.', 'Adding k^2 terms does not change the exponent to 4.', null, 'Check the constants: what is −7 + 3?'],
        explain: '4k^2 + 2k^2 = 6k^2, k − 6k = −5k, −7 + 3 = −4 → **6k^2 − 5k − 4**.' },
      { type: 'mc', skill: polyDist, stem: 'Simplify: −4(2n − 3) + 5n', choices: ['−3n − 12', '−3n + 12', '−13n + 12', '−8n + 17'], answer: 1,
        hint: 'Distribute −4 to both 2n and −3, then combine the n terms.',
        coach: ['Check (−4)(−3): a negative times a negative is positive.', null, 'Combine −8n + 5n carefully — they have opposite signs.', '5n is a like term with −8n, not with the constant 12.'],
        explain: '−8n + 12 + 5n = **−3n + 12**.' },
      { type: 'mc', skill: polyDist, stem: 'Simplify: 3p(p + 6) − 2p^2', choices: ['p^2 + 6', '5p^2 + 18p', 'p^2 + 18p', 'p^2 + 18'], answer: 2,
        hint: 'Distribute 3p across (p + 6), then subtract 2p^2.',
        coach: ['Remember to multiply 3p by 6 as well as by p.', 'Check the sign on 2p^2: it is subtracted from 3p^2.', null, '3p · 6 keeps the variable p: 18p.'],
        explain: '3p^2 + 18p − 2p^2 = **p^2 + 18p**.' },
      { type: 'mc', skill: polyMult, stem: 'Subtract: (7r^2 − 3r) − (2r^2 − 8r)', choices: ['5r^2 − 11r', '5r^2 + 5r', '9r^2 + 5r', '5r^2 − 5r'], answer: 1,
        hint: 'Distribute the minus sign to both terms in the second parentheses.',
        coach: ['Subtracting −8r becomes +8r. What is −3r + 8r?', null, 'Subtract 2r^2 from 7r^2 instead of adding.', 'Check the sign of −3r + 8r: 8 is larger than 3.'],
        explain: '7r^2 − 3r − 2r^2 + 8r = **5r^2 + 5r**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (x − 4)(x + 7)', choices: ['x^2 − 28', 'x^2 − 3x − 28', 'x^2 + 11x − 28', 'x^2 + 3x − 28'], answer: 3,
        hint: 'Use FOIL and combine Outer (+7x) with Inner (−4x).',
        coach: ['Don’t leave out the Outer (7x) and Inner (−4x) terms.', 'Check 7x − 4x: is the middle term positive or negative?', 'The −4 is negative, so combine +7x and −4x rather than adding 7 and 4.', null],
        explain: 'x^2 + 7x − 4x − 28 = **x^2 + 3x − 28**.' },
      { type: 'mc', skill: polyVocab, stem: 'What is the leading coefficient of the polynomial 8 − 6m^2 + 9m^5 + 4m?',
        choices: ['8', '−6', '5', '9'], answer: 3,
        hint: 'First picture the polynomial in standard form (highest power of m first).',
        coach: ['8 is the constant term, not the coefficient of the highest-degree term.', '−6 is on m^2, which is not the highest power of m.', '5 is the degree (exponent), not the coefficient in front of m^5.', null],
        explain: 'In standard form (9m^5 − 6m^2 + 4m + 8), the highest-degree term is 9m^5, so the leading coefficient is **9**.' },
      { type: 'fill', skill: polyVocab, stem: 'What is the degree of the monomial 7x^3y^2?', answer: [5],
        hint: 'Add the exponents of all the variables in the monomial.',
        explain: 'The exponents on x and y are 3 and 2, so the degree is 3 + 2 = **5**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (−5m^4n)(−3m^2n^3)',
        choices: ['−15m^6n^4', '15m^8n^3', '15m^6n^4', '−8m^6n^4'], answer: 2,
        hint: 'A negative times a negative is positive; add exponents on m and on n (n = n^1).',
        coach: ['(−5)(−3) is positive +15, not −15.', 'Add the exponents (4 + 2 = 6 and 1 + 3 = 4) rather than multiplying them.', null, 'Multiply (−5)(−3) = +15 instead of adding −5 and −3.'],
        explain: '(−5)(−3) = 15, m^{4+2} = m^6, n^{1+3} = n^4 → **15m^6n^4**.' },
      { type: 'mc', skill: polyMult, stem: 'Multiply: (x + 4)(x^2 − 2x − 3)',
        choices: ['x^3 + 2x^2 − 11x − 12', 'x^3 − 2x^2 − 11x − 12', 'x^3 + 2x^2 − 5x − 12', 'x^3 − 8x − 12'], answer: 0,
        hint: 'Distribute x and +4 across (x^2 − 2x − 3), then combine x^2 and x terms.',
        coach: [null, 'Check −2x^2 + 4x^2: +4 is larger than 2, so the x^2 term is +2x^2.', 'Both −3x and −8x are negative, so −3x − 8x = −11x.', 'Remember to include the x^2 and x middle products when distributing both terms.'],
        explain: '(x^3 − 2x^2 − 3x) + (4x^2 − 8x − 12) = **x^3 + 2x^2 − 11x − 12**.' }
    ]
  });

  const facGcf = 'Factor out a greatest common factor';
  const facTri = 'Factor x^2 + bx + c';
  const facDiff = 'Factor a difference of squares';
  const facGroup = 'Factor four-term expressions by grouping';
  const facAc = 'Factor trinomials when a ≠ 1';

  L({
    id: 'm-factoring',
    guided: true,
    objectives: ['Factor out a greatest common factor and factor completely in two steps', 'Factor trinomials of the form x^2 + bx + c and ax^2 + bx + c (a ≠ 1)', 'Recognize a difference of squares', 'Factor four-term polynomials by grouping'],
    examples: {
      [facGcf]: 'Step 1: Always look for a GCF',
      [facTri]: 'Factoring x2 + bx + c',
      [facDiff]: 'Difference of squares',
      [facGroup]: 'Factoring by grouping',
      [facAc]: 'Factoring trinomials when a ≠ 1'
    },
    body: `
      **Quick check** · Expand (x + 2)(x + 5).

      :::solution Check the product
      x^2 + 5x + 2x + 10 = **x^2 + 7x + 10**.
      :::

      A rectangular patio has area x^2 + 8x + 15 square feet, and both side lengths have the form (x + a number). Without guessing randomly, what two clues do 8 and 15 give you about those numbers?

      :::solution Check your clues
      When you FOIL (x + p)(x + q), the last term is p · q and the middle coefficient is p + q. So the two numbers must **multiply to 15** and **add to 8**. You’ll find the patio’s dimensions at the end of the lesson.
      :::

      **Factoring** is multiplying in reverse. It turns a sum into a product. You need it to solve quadratic equations and simplify expressions.

      If you watch the video, listen for why pulling out a GCF always comes first.

      {{video}}

      ## Step 1: Always look for a GCF

      The **greatest common factor (GCF)** is the largest number-and-variable factor that divides every term evenly. Pulling it out first makes the remaining expression smaller and easier to factor — and sometimes it is the only factoring step possible.

      Why does factoring out a GCF work? It runs the distributive property in reverse: since 2x(2x − 5) = 4x^2 − 10x, pulling out the shared 2x rewrites the sum back as a product.

      Find the greatest factor that every term shares, and pull it out.

      - 6x + 9 = **3(2x + 3)**
      - 4x^2 − 10x = **2x(2x − 5)**

      Check by distributing back: 2x(2x − 5) = 4x^2 − 10x ✓

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Factoring x^2 + bx + c

      A **trinomial** of the form x^2 + bx + c is a three-term polynomial whose x^2 coefficient is 1. Factoring it into two binomials (x + p)(x + q) lets you solve quadratic equations quickly.

      Why do we look for two numbers that multiply to c and add to b? Expand (x + p)(x + q) with FOIL: you get x^2 + (p + q)x + pq. Matching terms shows p + q = b and p · q = c.

      Find two numbers that **multiply to c** and **add to b**.

      :::example Factor x^2 + 7x + 12
      Two numbers that multiply to 12 and add to 7: **3 and 4**. So x^2 + 7x + 12 = **(x + 3)(x + 4)**.
      :::

      ${factorBox}

      :::example Factor x^2 − 2x − 15
      Multiply to −15, add to −2: **−5 and 3**. So **(x − 5)(x + 3)**.
      :::

      > [!tip] Sign clues
      > If c is positive, both numbers have the same sign as b. If c is negative, the numbers have different signs.

      {{check:2}}

      {{check:1}}

      ## Difference of squares

      A **difference of squares** is one perfect square minus another, written a^2 − b^2. Spotting this pattern lets you factor it in one step without hunting for factor pairs.

      Why does (a + b)(a − b) equal a^2 − b^2 with no middle term? Multiply it out: a^2 − ab + ab − b^2. The outer and inner terms are opposites, so they cancel to zero.

      a^2 − b^2 = (a + b)(a − b)

      - x^2 − 49 = **(x + 7)(x − 7)**
      - 9x^2 − 4 = **(3x + 2)(3x − 2)**

      {{check:4}}

      > [!strategy] Check answer choices by multiplying
      > On a multiple-choice factoring question, FOIL each choice. The one that gives the original expression is correct.

      ## Factoring by grouping

      **Factoring by grouping** breaks a four-term polynomial into two pairs, pulls the GCF out of each pair, and factors out the matching binomial factor they share. You use it on four-term expressions—and as the final step of factoring trinomials when a ≠ 1.

      Why does pulling out a shared binomial work? Just as ax + ay = a(x + y), if both pairs share (x + 3), then x^2(x + 3) + 2(x + 3) collapses into (x^2 + 2)(x + 3).

      :::example Factor x^3 + 3x^2 + 2x + 6
      - Group in pairs: (x^3 + 3x^2) + (2x + 6)
      - Factor the GCF from each pair: x^2(x + 3) + 2(x + 3)
      - Factor out the common binomial (x + 3): **(x^2 + 2)(x + 3)**
      :::

      :::example Watch the signs: factor 2x^3 − 6x^2 − 5x + 15
      - First pair: 2x^2(x − 3). Second pair begins with −5x, so pull out **−5**: −5(x − 3).
      - Both parentheses match (x − 3): **(2x^2 − 5)(x − 3)**. Check by multiplying back ✓
      :::

      {{check:6}}

      ## Factoring trinomials when a ≠ 1

      When a trinomial ax^2 + bx + c has a leading coefficient a ≠ 1 (such as 2x^2 + 7x + 3), both the first and last terms affect the middle term. The **ac-method** turns any trinomial with a ≠ 1 into a four-term grouping problem you already know how to solve.

      Why does multiplying a · c work? When (px + m)(qx + n) expands to pqx^2 + (pn + qm)x + mn, the two pieces of the middle term (pn and qm) multiply to (pq)(mn) = ac and add to b.

      :::steps The ac-method for ax^2 + bx + c
      1. Multiply **a · c**.
      2. Find two numbers that **multiply to ac** and **add to b**.
      3. Rewrite the middle term bx using those two numbers, then **factor by grouping**.
      :::

      :::example Factor 2x^2 + 7x + 3
      - Here a = 2, b = 7, c = 3, so a · c = 6.
      - Two numbers that multiply to 6 and add to 7: **6 and 1**.
      - Split 7x into 6x + 1x: 2x^2 + 6x + 1x + 3
      - Group: 2x(x + 3) + 1(x + 3) = **(2x + 1)(x + 3)**
      :::

      {{check:7}}

      {{check:8}}

      ## Two-step factoring: GCF first

      **Factoring completely** means pulling out the GCF first and then checking whether the expression left inside parentheses can still be factored as a trinomial or difference of squares. Skipping the GCF leaves a hidden common factor inside your binomials—or turns an easy x^2 + bx + c into a harder problem.

      :::example Factor completely: 3x^2 + 12x − 36
      - **Step 1 (GCF):** Pull out 3 → 3(x^2 + 4x − 12)
      - **Step 2 (Trinomial):** Multiply to −12, add to 4 → 6 and −2 → **3(x + 6)(x − 2)**
      :::

      :::example Factor completely: 5x^2 − 45
      - **Step 1 (GCF):** Pull out 5 → 5(x^2 − 9)
      - **Step 2 (Difference of squares):** x^2 − 9 = (x + 3)(x − 3) → **5(x + 3)(x − 3)**
      :::

      {{check:9}}

      ## Back to the patio dimensions

      Factor **x^2 + 8x + 15** to find the length and width of the patio from the opening question.

      {{check:5}}
    `,
    checks: [
      { type: 'mc', skill: facGcf, stem: 'Factor completely: 12x^3 + 8x^2', choices: ['4(3x^3 + 2x^2)', '4x^2(3x + 2)', '2x(6x^2 + 4x)', 'x^2(12x + 8)'], answer: 1,
        hint: 'Find the largest number that divides 12 and 8, AND the highest power of x shared by both terms.',
        coach: ['Both terms inside still share x^2. Pull out the variable GCF too.', null, '6x^2 and 4x still share 2x — pull out the greatest common factor.', '12 and 8 still share a factor of 4.'],
        explain: 'GCF of 12 and 8 is 4; of x^3 and x^2 is x^2. **4x^2(3x + 2)**.' },
      { type: 'mc', skill: facTri, stem: 'Factor: x^2 − 9x + 20', choices: ['(x − 4)(x − 5)', '(x + 4)(x + 5)', '(x − 10)(x − 2)', '(x − 4)(x + 5)'], answer: 0,
        hint: 'The constant +20 is positive and the middle term −9x is negative, so both numbers are negative.',
        coach: [null, 'Adding +4 and +5 gives +9x, not −9x.', '−10 and −2 add to −12, not −9.', '−4 × (+5) gives −20, not +20.'],
        explain: 'Multiply to 20, add to −9: −4 and −5. **(x − 4)(x − 5)**.' },
      { type: 'fill', skill: facTri, stem: 'To factor x^2 + 5x − 14, find two numbers that multiply to −14 and add to 5. One number is 7. What is the other number? [[0]]', answer: [-2],
        hint: 'What number times 7 equals −14?',
        explain: '7 × (−2) = −14 and 7 + (−2) = 5, so the other number is **−2** and the factored form is (x + 7)(x − 2).' },
      { type: 'mc', skill: facGcf, stem: 'Elena factors 10x^2 + 15x as 5(2x^2 + 3x). Why is this not factored completely?',
        choices: ['5 does not divide 15 evenly.', 'The terms inside still share a factor of x, so the GCF is 5x: 5x(2x + 3).', 'Nothing is wrong — 5 is the greatest common factor.', 'She should have written 5x(2x + 15).'], answer: 1,
        hint: 'Check whether 2x^2 and 3x still have a common factor.',
        coach: ['15 ÷ 5 = 3, so 5 does divide 15 evenly. Look at the variables.', null, 'Look at 2x^2 and 3x inside the parentheses — do they share a variable?', 'Pulling out 5 divides 15 by 5 to give 3, not 15.'],
        explain: 'Both 10x^2 and 15x contain x, so the GCF is 5x: **5x(2x + 3)**.' },
      { type: 'mc', skill: facDiff, stem: 'Jordan factors x^2 − 25 as (x − 5)^2. What went wrong?',
        choices: ['Nothing — (x − 5)^2 equals x^2 − 25.', '25 is not a perfect square.', '(x − 5)^2 multiplies to x^2 − 10x + 25. A difference of squares needs opposite signs: (x + 5)(x − 5).', 'It should be (x + 5)^2.'], answer: 2,
        hint: 'FOIL (x − 5)(x − 5) and compare with x^2 − 25.',
        coach: ['Multiply (x − 5)(x − 5): do the middle terms cancel, and is (−5)(−5) negative?', '5 × 5 = 25, so 25 is a perfect square. Check the signs in the factors.', null, '(x + 5)(x + 5) multiplies to x^2 + 10x + 25, not x^2 − 25.'],
        explain: 'To cancel the middle term and get −25, use opposite signs: **(x + 5)(x − 5)**.' },
      { type: 'mc', skill: facTri, stem: 'Factor x^2 + 8x + 15 to find the dimensions of the patio.',
        choices: ['(x + 1)(x + 15)', '(x + 3)(x + 5)', '(x − 3)(x − 5)', '(x + 4)(x + 4)'], answer: 1,
        reflect: 'How can you verify your factored dimensions in one quick step?',
        hint: 'Find two numbers that multiply to 15 and add to 8.',
        coach: ['1 + 15 is 16, not 8.', null, '−3 and −5 add to −8, not +8.', '4 × 4 is 16, not 15.'],
        explain: '3 × 5 = 15 and 3 + 5 = 8, so the patio dimensions are **(x + 3) and (x + 5)**.' },
      { type: 'mc', skill: facGroup, stem: 'Factor by grouping: 2x^3 + 6x^2 − 5x − 15',
        choices: ['(2x^2 − 5)(x + 3)', '(2x^2 + 5)(x − 3)', '(2x^2 − 5)(x − 3)', '2x^2(x + 3) − 5(x − 3)'], answer: 0,
        hint: 'Factor 2x^2 from 2x^3 + 6x^2 and −5 from −5x − 15.',
        coach: [null, 'Check the signs: factoring +2x^2 from 2x^3 + 6x^2 leaves (x + 3), and factoring −5 from −5x − 15 also leaves (x + 3).', 'Factoring −5 from −15 turns −15 ÷ (−5) into +3, not −3.', 'Combine the matching (x + 3) factors into a product of two binomials rather than stopping halfway.'],
        explain: '2x^2(x + 3) − 5(x + 3) = **(2x^2 − 5)(x + 3)**.' },
      { type: 'fill', skill: facAc, stem: 'To factor 3x^2 + 11x + 6 with the ac-method, find two numbers that multiply to 3 × 6 = 18 and add to 11. One number is 9; what is the other number? [[0]]',
        answer: [2], hint: 'What number times 9 equals 18 (and adds to 9 to make 11)?',
        explain: '9 × **2** = 18 and 9 + **2** = 11. Splitting 11x into 9x + 2x gives 3x(x + 3) + 2(x + 3) = (3x + 2)(x + 3).' },
      { type: 'mc', skill: facAc, stem: 'Factor completely: 2x^2 + 5x − 12',
        choices: ['(2x + 3)(x − 4)', '(2x − 3)(x + 4)', '(2x − 6)(x + 2)', '(2x + 4)(x − 3)'], answer: 1,
        hint: 'Find two numbers multiplying to 2(−12) = −24 and adding to +5 (which are +8 and −3), then group.',
        coach: ['FOIL (2x + 3)(x − 4): middle term is −8x + 3x = −5x, opposite sign of +5x.', null, '(2x − 6)(x + 2) multiplies to 2x^2 − 2x − 12, not +5x.', 'FOIL (2x + 4)(x − 3): middle term is −6x + 4x = −2x.'],
        explain: '2x^2 + 8x − 3x − 12 = 2x(x + 4) − 3(x + 4) = **(2x − 3)(x + 4)**.' },
      { type: 'mc', skill: facGcf, stem: 'Factor completely in two steps: 2x^2 − 10x − 28',
        choices: ['2(x − 7)(x + 2)', '2(x + 7)(x − 2)', '(2x − 14)(x + 2)', '2(x^2 − 5x − 14)'], answer: 0,
        hint: 'First pull out the GCF of 2, then factor the remaining trinomial x^2 − 5x − 14.',
        coach: [null, 'Check the middle sign of x^2 − 5x − 14: +7 and −2 add to +5x, not −5x.', '(2x − 14) still shares a GCF of 2! Always pull out the GCF first.', 'Don’t stop after pulling out 2 — x^2 − 5x − 14 still factors into (x − 7)(x + 2).'],
        explain: 'First pull out 2: 2(x^2 − 5x − 14). Then factor: **2(x − 7)(x + 2)**.' }
    ],
    keyPoints: ['Always factor out the GCF first, then factor the remaining expression completely.', 'x^2 + bx + c: find two numbers multiplying to c and adding to b; for a ≠ 1, multiply to ac and add to b, then group.', 'a^2 − b^2 = (a + b)(a − b).', 'For 4 terms, factor by grouping in pairs; always check by multiplying back.'],
    quiz: [
      { type: 'mc', skill: facTri, followUp: true, stem: 'Factor: x^2 + 10x + 21', choices: ['(x + 3)(x + 7)', '(x + 1)(x + 21)', '(x − 3)(x − 7)', '(x + 5)(x + 5)'], answer: 0,
        hint: 'Find two numbers that multiply to 21 and add to 10.',
        coach: [null, '1 + 21 is 22, not 10.', '−3 + (−7) gives −10x, not +10x.', '5 × 5 is 25, not 21.'],
        explain: '3 × 7 = 21 and 3 + 7 = 10: **(x + 3)(x + 7)**.' },
      { type: 'mc', skill: facDiff, followUp: true, stem: 'Factor: x^2 − 64', choices: ['(x − 8)^2', '(x + 8)(x − 8)', '(x − 32)(x + 2)', 'x(x − 64)'], answer: 1,
        hint: '64 is 8^2. Use the difference of squares pattern.',
        coach: ['(x − 8)(x − 8) gives x^2 − 16x + 64, not x^2 − 64.', null, '−32 + 2 leaves a middle term of −30x.', 'x(x − 64) multiplies to x^2 − 64x, not x^2 − 64.'],
        explain: 'Difference of squares: **(x + 8)(x − 8)**.' },
      { type: 'mc', skill: facTri, stem: 'Factor: x^2 + 4x − 21', choices: ['(x + 7)(x − 3)', '(x − 7)(x + 3)', '(x + 21)(x − 1)', '(x − 7)(x − 3)'], answer: 0,
        hint: 'Multiply to −21 and add to +4, so the larger number is positive.',
        coach: [null, '−7 + 3 = −4, which has the wrong sign for +4x.', '21 + (−1) = 20, not 4.', '(−7)(−3) = +21, not −21.'],
        explain: 'Multiply to −21, add to 4: 7 and −3. **(x + 7)(x − 3)**.' },
      { type: 'mc', skill: facDiff, stem: 'Which is a factor of 2x^2 − 18?', choices: ['x − 9', 'x + 3', '2x − 9', 'x + 9'], answer: 1,
        hint: 'Pull out the GCF of 2 first, then factor the difference of squares.',
        coach: ['After pulling out 2, you have x^2 − 9, which factors further into (x + 3)(x − 3).', null, '2 is a common factor of both terms: 2(x^2 − 9).', 'What is \\sqrt{9}? Use 3, not 9, in the difference of squares.'],
        explain: '2x^2 − 18 = 2(x^2 − 9) = 2(x + 3)(x − 3). So **x + 3** is a factor.' },
      { type: 'mc', skill: facGcf, followUp: true, stem: 'Factor: 15a^2b − 10ab^2', choices: ['5ab(3a − 2b)', '5(3a^2b − 2ab^2)', 'ab(15a − 10b)', '5a^2b^2(3 − 2)'], answer: 0,
        hint: 'Pull out the GCF of the numbers (5) and the lowest power of each shared variable (a and b).',
        coach: [null, 'Both terms inside still share a and b.', '15 and 10 still share a factor of 5.', 'The first term only has b^1 and the second only has a^1, so you cannot pull out a^2b^2.'],
        explain: 'GCF is 5ab: **5ab(3a − 2b)**.' },
      { type: 'mc', skill: facTri, stem: 'Factor: x^2 − 12x + 36', choices: ['(x − 6)^2', '(x + 6)^2', '(x − 6)(x + 6)', '(x − 9)(x − 4)'], answer: 0,
        hint: 'Find two numbers that multiply to +36 and add to −12.',
        coach: [null, 'Check the middle term: +6 + 6 gives +12x, not −12x.', '(x − 6)(x + 6) gives x^2 − 36 with no middle term.', '−9 + (−4) is −13, not −12.'],
        explain: '−6 × −6 = 36 and −6 + −6 = −12: **(x − 6)^2**.' },
      { type: 'mc', skill: facGroup, followUp: true, stem: 'Factor by grouping: x^3 + 5x^2 − 3x − 15',
        choices: ['(x^2 + 3)(x − 5)', '(x^2 − 3)(x − 5)', '(x^2 − 3)(x + 5)', 'x^2(x + 5) − 3(x + 5)'], answer: 2,
        hint: 'Pull x^2 from the first pair and −3 from the second pair, then factor out (x + 5).',
        coach: ['Check the signs: factoring −3 from −3x − 15 leaves (x + 5), and the outside terms form (x^2 − 3).', 'Factoring −3 from −15 leaves +5, not −5.', null, 'Finish the grouping step by pulling out the common factor (x + 5).'],
        explain: 'x^2(x + 5) − 3(x + 5) = **(x^2 − 3)(x + 5)**.' },
      { type: 'mc', skill: facAc, followUp: true, stem: 'Factor: 3x^2 − 10x + 8',
        choices: ['(3x − 4)(x − 2)', '(3x − 2)(x − 4)', '(3x + 4)(x − 2)', '(3x − 8)(x − 1)'], answer: 0,
        hint: 'Use ac = 3(8) = 24 and b = −10: find two numbers multiplying to +24 and adding to −10 (−6 and −4).',
        coach: [null, 'FOIL (3x − 2)(x − 4): middle term is −12x − 2x = −14x, not −10x.', 'The constant +8 is positive and −10x is negative, so both binomials need minus signs.', 'FOIL (3x − 8)(x − 1): middle term is −3x − 8x = −11x, not −10x.'],
        explain: '3x^2 − 6x − 4x + 8 = 3x(x − 2) − 4(x − 2) = **(3x − 4)(x − 2)**.' },
      { type: 'mc', skill: facAc, stem: 'Factor completely: 4x^2 − 4x − 24',
        choices: ['(2x − 6)(2x + 4)', '4(x + 3)(x − 2)', '4(x^2 − x − 6)', '4(x − 3)(x + 2)'], answer: 3,
        hint: 'Factor out the GCF (4) first, then factor the remaining trinomial.',
        coach: ['Both (2x − 6) and (2x + 4) still contain a common factor of 2. Pull out 4 first.', 'Check the middle term of (x + 3)(x − 2): +3 − 2 = +1, not −1.', 'Don’t stop after pulling out 4 — x^2 − x − 6 still factors.', null],
        explain: '4(x^2 − x − 6) = **4(x − 3)(x + 2)**.' },
      { type: 'mc', skill: facDiff, stem: 'Factor completely: 3x^2 − 75',
        choices: ['3(x − 5)^2', '3(x + 5)(x − 5)', '3(x + 25)(x − 3)', '(3x + 15)(x − 5)'], answer: 1,
        hint: 'Pull out the GCF of 3 first, then factor the difference of squares.',
        coach: ['(x − 5)^2 creates a −10x middle term; use opposite signs for x^2 − 25.', null, '75 ÷ 3 = 25, which is 5^2 — use (x + 5)(x − 5).', 'Pull out the GCF of 3 first so the binomials have no shared constant factor.'],
        explain: '3(x^2 − 25) = **3(x + 5)(x − 5)**.' }
    ],
    recall: [
      { type: 'mc', skill: facGcf, stem: 'Factor completely: 18y^3 − 12y', choices: ['6(3y^3 − 2y)', '3y(6y^2 − 4)', '6y(3y^2 − 2)', '6y^2(3y − 2)'], answer: 2,
        hint: 'Find the greatest common factor of 18 and 12, and of y^3 and y.',
        coach: ['Both terms inside still share a factor of y.', '6 and 4 still share a factor of 2.', null, 'The second term only has y^1, so you cannot factor out y^2.'],
        explain: 'GCF is 6y: **6y(3y^2 − 2)**.' },
      { type: 'mc', skill: facGcf, stem: 'Factor completely: 14m^2n + 21mn^2', choices: ['7mn(2m + 3n)', '7(2m^2n + 3mn^2)', 'mn(14m + 21n)', '7m^2n^2(2 + 3)'], answer: 0,
        hint: 'Pull out the GCF of 14 and 21, plus m and n.',
        coach: [null, 'Both terms inside still share m and n.', '14 and 21 still share a factor of 7.', 'Neither term contains both m^2 and n^2, so the variable GCF is mn.'],
        explain: 'GCF is 7mn: **7mn(2m + 3n)**.' },
      { type: 'mc', skill: facTri, stem: 'Factor: x^2 + 2x − 35', choices: ['(x + 7)(x − 5)', '(x − 7)(x + 5)', '(x + 35)(x − 1)', '(x − 7)(x − 5)'], answer: 0,
        hint: 'Find two numbers that multiply to −35 and add to +2.',
        coach: [null, '−7 + 5 = −2, which has the opposite sign of +2x.', '35 + (−1) = 34, not 2.', '(−7)(−5) = +35, not −35.'],
        explain: '7 × (−5) = −35 and 7 + (−5) = 2: **(x + 7)(x − 5)**.' },
      { type: 'mc', skill: facTri, stem: 'Factor: x^2 − 11x + 28', choices: ['(x − 14)(x + 2)', '(x − 4)(x − 7)', '(x + 4)(x + 7)', '(x − 4)(x + 7)'], answer: 1,
        hint: 'Both numbers must be negative so they multiply to +28 and add to −11.',
        coach: ['(−14)(+2) = −28, not +28.', null, '+4 + 7 = +11, not −11.', '(−4)(+7) = −28, not +28.'],
        explain: '(−4)(−7) = 28 and −4 + (−7) = −11: **(x − 4)(x − 7)**.' },
      { type: 'mc', skill: facDiff, stem: 'Factor: x^2 − 100', choices: ['(x − 10)^2', '(x − 50)(x + 2)', '(x + 10)(x − 10)', '(x + 10)^2'], answer: 2,
        hint: '100 = 10^2. Apply a^2 − b^2 = (a + b)(a − b).',
        coach: ['(x − 10)^2 multiplies to x^2 − 20x + 100.', '−50 + 2 leaves a −48x middle term.', null, '(x + 10)^2 multiplies to x^2 + 20x + 100.'],
        explain: 'Difference of squares: **(x + 10)(x − 10)**.' },
      { type: 'mc', skill: facDiff, stem: 'Factor: 4x^2 − 81', choices: ['(2x − 9)^2', '(4x + 9)(x − 9)', '(2x + 81)(2x − 1)', '(2x + 9)(2x − 9)'], answer: 3,
        hint: '4x^2 = (2x)^2 and 81 = 9^2.',
        coach: ['(2x − 9)^2 gives a middle term of −36x and +81.', 'Check the middle terms: −36x + 9x does not cancel.', '2x(−1) + 81(2x) does not cancel to zero.', null],
        explain: '(2x)^2 − 9^2 = **(2x + 9)(2x − 9)**.' },
      { type: 'mc', skill: facGroup, stem: 'Factor by grouping: 2a^3 − 6a^2 + 7a − 21',
        choices: ['(2a^2 − 7)(a + 3)', '(2a^2 + 7)(a − 3)', '(2a^2 + 3)(a − 7)', '2a^2(a − 3) + 7(a − 3)'], answer: 1,
        hint: 'Factor 2a^2 from the first two terms and +7 from the last two terms.',
        coach: ['Both pairs share (a − 3) and the outside terms are +2a^2 and +7.', null, 'Factoring 2a^2 from 2a^3 − 6a^2 leaves (a − 3), not (a − 7).', 'Finish by factoring out the shared binomial (a − 3).'],
        explain: '2a^2(a − 3) + 7(a − 3) = **(2a^2 + 7)(a − 3)**.' },
      { type: 'mc', skill: facGroup, stem: 'Factor by grouping: 3y^3 + 12y^2 − 2y − 8',
        choices: ['(3y^2 − 2)(y + 4)', '(3y^2 + 2)(y − 4)', '(3y^2 − 2)(y − 4)', '(3y^2 − 4)(y + 2)'], answer: 0,
        hint: 'Factor 3y^2 from 3y^3 + 12y^2 and −2 from −2y − 8.',
        coach: [null, '3y^2(y + 4) has +4 inside; factoring −2 from −2y − 8 also leaves (y + 4).', '−8 ÷ (−2) = +4, so the shared binomial is (y + 4).', 'Check the GCF of 3y^3 and 12y^2: 12 ÷ 3 = 4, not 2.'],
        explain: '3y^2(y + 4) − 2(y + 4) = **(3y^2 − 2)(y + 4)**.' },
      { type: 'mc', skill: facAc, stem: 'Factor: 5x^2 + 13x + 6',
        choices: ['(5x + 6)(x + 1)', '(5x + 2)(x + 3)', '(5x + 3)(x + 2)', '(5x − 3)(x − 2)'], answer: 2,
        hint: 'Find two numbers multiplying to 5 × 6 = 30 and adding to 13 (10 and 3), then group.',
        coach: ['FOIL (5x + 6)(x + 1): middle term is 5x + 6x = 11x, not 13x.', 'FOIL (5x + 2)(x + 3): middle term is 15x + 2x = 17x, not 13x.', null, 'All signs in 5x^2 + 13x + 6 are positive, so both factors use + signs.'],
        explain: '5x^2 + 10x + 3x + 6 = 5x(x + 2) + 3(x + 2) = **(5x + 3)(x + 2)**.' },
      { type: 'mc', skill: facAc, stem: 'Factor completely: 4x^2 − 8x − 12',
        choices: ['(4x − 12)(x + 1)', '4(x − 3)(x + 1)', '4(x + 3)(x − 1)', '4(x^2 − 2x − 3)'], answer: 1,
        hint: 'Pull out the GCF of 4 first, then factor x^2 − 2x − 3.',
        coach: ['4x − 12 still shares a factor of 4. Always pull out the GCF first.', null, 'Check (x + 3)(x − 1): middle term is +2x, not −2x.', 'Factor x^2 − 2x − 3 completely into (x − 3)(x + 1).'],
        explain: '4(x^2 − 2x − 3) = **4(x − 3)(x + 1)**.' }
    ]
  });

  const eqBasic = 'Solve one-step and two-step equations';
  const eqMulti = 'Solve multi-step equations';
  const eqForm = 'Solve a formula for a variable';

  L({
    id: 'm-linear-equations',
    guided: true,
    objectives: ['Solve one-step, two-step and multi-step equations', 'Solve equations with variables on both sides', 'Solve a formula for a variable'],
    examples: {
      [eqBasic]: 'The golden rule',
      [eqMulti]: 'Multi-step equations',
      [eqForm]: 'Solving formulas'
    },
    body: `
      **Quick check** · Does x = 4 make 2x + 5 = 13 true?

      :::solution Check by substituting
      2(4) + 5 = 8 + 5 = 13. **Yes**, x = 4 makes both sides equal.
      :::

      Two phone plans compete: Plan A costs $20 a month plus $5 per gigabyte (20 + 5g), and Plan B costs $35 a month plus $2 per gigabyte (35 + 2g). Before solving, do you expect the two plans to cost the same at more than 2 gigabytes or less?

      :::solution Check your prediction
      **More than 2 gigabytes.** At 2 GB, Plan A is $30 and Plan B is $39 — Plan A is still cheaper because it starts $15 lower and only closes the gap by $3 per GB. You’ll find the exact break-even point at the end of the lesson.
      :::

      An **equation** says two things are equal. Solving means finding the value of the variable that makes it true.

      If you watch the video, listen for why undoing addition or subtraction comes before undoing multiplication.

      {{video}}

      ## The golden rule

      **Inverse operations** are opposite actions — addition undoes subtraction, and multiplication undoes division. You use them to strip away numbers around the variable until the variable stands alone.

      Why must you do the exact same operation to both sides? Picture a balanced scale: if you remove 7 from only the left pan, the scale tips. Removing 7 from both pans keeps the two sides equal while making the equation simpler.

      :::key Whatever you do to one side, do to the other.
      Use **inverse operations** to get the variable alone: undo + with −, undo × with ÷.
      :::

      :::example Solve 3x + 7 = 22
      - Subtract 7 from both sides: 3x = 15
      - Divide both sides by 3: **x = 5**
      - Check: 3(5) + 7 = 22 ✓
      :::

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Multi-step equations

      A **multi-step equation** has parentheses, like terms on the same side, or variables on both sides. Cleaning up each side first turns a crowded equation into a familiar two-step equation.

      Why move all variable terms to one side? Because you cannot isolate x while it sits on both sides of the equals sign. Subtracting the smaller variable term from both sides gathers all the x’s in one place without creating unnecessary negatives.

      :::steps
      1. Distribute to remove parentheses.
      2. Combine like terms on each side.
      3. Move variable terms to one side and numbers to the other.
      4. Divide by the coefficient.
      5. Check by substituting.
      :::

      :::example Solve 5(x − 2) = 2x + 11
      - Distribute: 5x − 10 = 2x + 11
      - Subtract 2x: 3x − 10 = 11
      - Add 10: 3x = 21
      - Divide by 3: **x = 7**
      - Check: 5(7 − 2) = 25 and 2(7) + 11 = 25 ✓
      :::

      {{check:2}}

      ## Fractions in equations

      **Clearing a fraction** means multiplying both sides of an equation by the denominator so the fraction disappears. That turns a fraction equation into whole-number arithmetic.

      Why does multiplying by the denominator work? Because \\frac{x}{4} means x ÷ 4, and multiplying by 4 is the exact inverse of dividing by 4.

      Multiply both sides by the denominator to clear the fraction.

      \\frac{x}{4} − 3 = 5 → \\frac{x}{4} = 8 → **x = 32**

      ## Solving formulas

      A **literal equation** (or **formula**) has more than one variable, like d = rt or P = 2l + 2w. Solving it for a different letter rearranges the formula once so you can plug numbers straight in for that quantity.

      Why do the exact same steps work on letters as on numbers? Because every letter stands for a number — if r multiplies t, dividing both sides by r undoes that multiplication whether r is 5 or a variable.

      You can solve a formula for any letter, using the same steps. Solve d = rt for t: divide both sides by r → **t = \\frac{d}{r}**.

      {{check:1}}

      {{check:4}}

      > [!strategy] Plug in the choices
      > On multiple choice, you can substitute each answer into the equation. The one that makes it true is correct.

      ## Back to the phone plans

      Set Plan A equal to Plan B (**20 + 5g = 35 + 2g**) and solve for the break-even gigabytes from the opening question.

      {{check:5}}
    `,
    checks: [
      { type: 'fill', skill: eqBasic, stem: 'Solve for x: 4x − 9 = 27', answer: [9],
        hint: 'Add 9 to both sides first, then divide by 4.',
        explain: '4x = 36, so **x = 9**.' },
      { type: 'mc', skill: eqForm, stem: 'Solve P = 2l + 2w for w.', choices: ['w = P − 2l', 'w = \\frac{P − 2l}{2}', 'w = \\frac{P}{2} − l^2', 'w = 2P − l'], answer: 1,
        hint: 'Undo + 2l first by subtracting 2l, then undo × 2 by dividing by 2.',
        coach: ['That leaves 2w, not w. What undoes multiplying by 2?', null, 'There is no exponent on l here. Divide (P − 2l) by 2.', 'You need to divide by 2, not multiply P by 2.'],
        explain: 'Subtract 2l: P − 2l = 2w. Divide by 2: **w = \\frac{P − 2l}{2}**.' },
      { type: 'fill', skill: eqMulti, stem: 'To solve 6x − 5 = 2x + 19, subtract 2x from both sides to get 4x − 5 = 19. Next, add 5 to both sides: 4x = [[0]]', answer: [24],
        hint: 'Add 5 to 19.',
        explain: '19 + 5 = **24**, so 4x = 24 and x = 6.' },
      { type: 'mc', skill: eqBasic, stem: 'To solve 3x + 6 = 18, Ray divides 3x by 3 and 18 by 3, getting x + 6 = 6, so x = 0. What went wrong?',
        choices: ['Ray should have multiplied by 3 instead of dividing.', 'Ray forgot to divide the 6 by 3 too. Dividing every term gives x + 2 = 6 (or subtract 6 first: 3x = 12, x = 4).', 'Nothing — x = 0 checks out in 3x + 6 = 18.', 'Ray should have subtracted 18 from both sides first.'], answer: 1,
        hint: 'When you divide one side of an equation by 3, which terms on that side must be divided?',
        coach: ['Dividing by 3 undoes multiplying by 3, so dividing is the right operation — look at what got skipped.', null, 'Plug in x = 0: 3(0) + 6 = 6, which does not equal 18.', 'Subtracting 6 (not 18) isolates 3x cleanly.'],
        explain: 'You must divide the **entire** side by 3, including the 6. Subtracting 6 first avoids the trap: 3x = 12 → **x = 4**.' },
      { type: 'mc', skill: eqForm, stem: 'To solve I = Prt for r, Priya subtracts Pt from both sides and writes r = I − Pt. What went wrong?',
        choices: ['Nothing — subtracting Pt leaves r alone.', 'She should have added Pt to both sides.', 'P, r and t are multiplied together, not added. Undo multiplication by dividing both sides by Pt: r = \\frac{I}{Pt}.', 'She should have divided both sides by r.'], answer: 2,
        hint: 'What operation connects P, r and t in Prt?',
        coach: ['Subtraction only undoes addition. Are P, r and t added together?', 'Adding Pt does not undo multiplication either.', null, 'Dividing by r moves r to the other side instead of isolating it.'],
        explain: 'Prt means P × r × t, so undo the multiplication by dividing both sides by Pt: **r = \\frac{I}{Pt}**.' },
      { type: 'fill', skill: eqMulti, stem: 'Solve 20 + 5g = 35 + 2g to find the usage where both phone plans cost the same.', suffix: 'GB', answer: [5],
        reflect: 'Check g = 5 in both plans — what is the monthly bill for each?',
        hint: 'Subtract 2g from both sides, then subtract 20 from both sides.',
        explain: '20 + 3g = 35 → 3g = 15 → **g = 5 GB**. Both plans cost $45 at 5 GB.' }
    ],
    keyPoints: ['Do the same thing to both sides.', 'Undo addition/subtraction first, then multiplication/division.', 'Distribute and combine like terms before solving.', 'Check by substituting your answer.'],
    quiz: [
      { type: 'fill', skill: eqBasic, followUp: true, stem: 'Solve: \\frac{x}{3} + 5 = 11', answer: [18],
        hint: 'Subtract 5 from both sides first, then multiply by 3.',
        explain: '\\frac{x}{3} = 6, so **x = 18**.' },
      { type: 'fill', skill: eqMulti, followUp: true, stem: 'Solve: 7x + 4 = 3x − 12', answer: [-4],
        hint: 'Subtract 3x from both sides, then subtract 4.',
        explain: '4x + 4 = −12 → 4x = −16 → **x = −4**.' },
      { type: 'fill', skill: eqMulti, stem: 'Solve: 3(2x + 1) − 4 = 23', answer: [4],
        hint: 'Distribute 3, combine +3 and −4, then solve the two-step equation.',
        explain: '6x + 3 − 4 = 23 → 6x − 1 = 23 → 6x = 24 → **x = 4**.' },
      { type: 'mc', skill: eqMulti, stem: 'Which value of y makes 2(y − 5) = y + 3 true?', choices: ['−2', '8', '13', '7'], answer: 2,
        hint: 'Distribute the 2, then move y to one side and numbers to the other.',
        coach: ['Test −2: 2(−7) = −14, while −2 + 3 = 1.', 'Remember to multiply 2 by −5 as well as y.', null, 'Test 7: 2(2) = 4, while 7 + 3 = 10.'],
        explain: '2y − 10 = y + 3 → **y = 13**. Check: 2(8) = 16 and 13 + 3 = 16 ✓' },
      { type: 'mc', skill: eqForm, followUp: true, stem: 'Solve A = \\frac{1}{2}bh for h.', choices: ['h = 2Ab', 'h = \\frac{A}{2b}', 'h = \\frac{2A}{b}', 'h = A − 2b'], answer: 2,
        hint: 'Clear the fraction by multiplying both sides by 2, then divide by b.',
        coach: ['b is multiplied by h, so divide by b rather than multiplying.', 'To undo \\frac{1}{2}, multiply both sides by 2 rather than dividing by 2.', null, 'The letters are multiplied together, not added.'],
        explain: 'Multiply by 2: 2A = bh. Divide by b: **h = \\frac{2A}{b}**.' },
      { type: 'fill', skill: eqBasic, stem: 'Solve: 0.4x + 1.2 = 3.6', answer: [6],
        hint: 'Subtract 1.2 from both sides, then divide by 0.4.',
        explain: '0.4x = 2.4 → **x = 6**.' }
    ],
    recall: [
      { type: 'fill', skill: eqBasic, stem: 'Solve for x: 5x + 8 = −17', answer: [-5],
        hint: 'Subtract 8 from both sides first.',
        explain: '5x = −25 → **x = −5**.' },
      { type: 'fill', skill: eqBasic, stem: 'Solve for n: \\frac{n}{6} − 4 = 3', answer: [42],
        hint: 'Add 4 to both sides, then multiply by 6.',
        explain: '\\frac{n}{6} = 7 → **n = 42**.' },
      { type: 'fill', skill: eqMulti, stem: 'Solve for x: 9x − 7 = 4x + 28', answer: [7],
        hint: 'Subtract 4x from both sides, then add 7.',
        explain: '5x − 7 = 28 → 5x = 35 → **x = 7**.' },
      { type: 'fill', skill: eqMulti, stem: 'Solve for m: 4(m − 3) + 2 = 26', answer: [9],
        hint: 'Distribute 4, combine −12 + 2, then solve.',
        explain: '4m − 12 + 2 = 26 → 4m − 10 = 26 → 4m = 36 → **m = 9**.' },
      { type: 'mc', skill: eqForm, stem: 'Solve C = 2πr for r.', choices: ['r = C − 2π', 'r = 2πC', 'r = \\frac{C}{2π}', 'r = \\frac{2π}{C}'], answer: 2,
        hint: '2π multiplies r. What operation undoes multiplication?',
        coach: ['2π is multiplied by r, not added to it.', 'Dividing by 2π isolates r; multiplying makes it larger.', null, 'Divide both sides by 2π, so 2π goes in the denominator.'],
        explain: 'Divide both sides by 2π: **r = \\frac{C}{2π}**.' },
      { type: 'mc', skill: eqForm, stem: 'Solve y = mx + b for x.', choices: ['x = \\frac{y − b}{m}', 'x = \\frac{y + b}{m}', 'x = y − b − m', 'x = \\frac{y}{m} − b'], answer: 0,
        hint: 'Subtract b from both sides first, then divide the entire side by m.',
        coach: [null, 'Undo + b by subtracting b, not adding b.', 'm multiplies x, so divide by m instead of subtracting m.', 'Both y and −b must be divided by m.'],
        explain: 'y − b = mx → **x = \\frac{y − b}{m}**.' }
    ]
  });

  const ewSet = 'Write an equation from a word problem';
  const ewSolve = 'Solve multi-quantity word problems';

  L({
    id: 'm-equation-word',
    guided: true,
    objectives: ['Turn a word problem into an equation', 'Solve consecutive-number, age, money and perimeter problems'],
    examples: {
      [ewSet]: 'From words to equations',
      [ewSolve]: 'Common word-problem patterns'
    },
    body: `
      **Quick check** · Solve 3n + 12 = 45.

      :::solution Check your solution
      Subtract 12: 3n = 33. Divide by 3: **n = 11**.
      :::

      A mover charges a $90 truck fee plus $55 per hour. Your budget is $365. Without solving yet, can you afford more than 6 hours of work?

      :::solution Check your estimate
      **No, less than 6 hours.** Six hours alone cost 6 × $55 = $330, and adding the $90 truck fee pushes the bill to $420 — over budget. You’ll find the exact number of hours at the end of the lesson.
      :::

      If you watch the video, listen for how the speaker decides which quantity gets the variable.

      {{video}}

      ## From words to equations

      **Modeling with an equation** means translating a real-world situation into a balanced math statement so you can solve for an unknown number. It turns a paragraph of details into a clean equation you already know how to solve.

      Why define the variable in words first? Because a bill or story often contains two numbers — a one-time starting amount and a repeating rate. Naming the variable (such as h = hours) makes it obvious which number gets multiplied by the variable and which one is added once.

      :::steps
      1. **Let a variable stand for the unknown.** Write it down: "Let x = the number of hours."
      2. **Write the other unknowns using that same variable** if you can.
      3. **Write the equation.** "Is," "equals," "totals" and "gives" usually mean **=**.
      4. **Solve** and **answer the question asked**, with units.
      :::

      :::example A plumber charges a $65 service fee plus $48 per hour. A bill was $281. How many hours did the plumber work?
      - Let h = hours.
      - 65 + 48h = 281
      - 48h = 216 → **h = 4.5 hours**
      - Check: 65 + 48(4.5) = 65 + 216 = $281 ✓
      :::

      {{check:0}}

      ### Where did this go off track?

      {{check:2}}

      ## Common word-problem patterns

      A **multi-quantity word problem** asks about two or more linked unknowns — like consecutive integers, two people’s ages or a rectangle’s length and width. Expressing every unknown with the **same** variable lets you solve the whole problem with one equation.

      Why write all unknowns using one variable? Because an equation with one letter (like n or w) can be solved directly, while an equation with two different letters has too many possibilities.

      :::example The sum of three consecutive integers is 87. What are they?
      - Let the first be n. The next two are n + 1 and n + 2.
      - n + (n + 1) + (n + 2) = 87 → 3n + 3 = 87 → 3n = 84 → n = 28
      - The integers are **28, 29, 30**.
      :::

      :::example A rectangle's length is 3 more than twice its width. Its perimeter is 54 cm. Find the width.
      - Let w = width. Length = 2w + 3.
      - Perimeter = 2(length) + 2(width): 2(2w + 3) + 2w = 54
      - 4w + 6 + 2w = 54 → 6w = 48 → **w = 8 cm** (and the length is 19 cm)
      :::

      {{check:3}}

      {{check:1}}

      > [!tip] The GED often asks you to pick the equation
      > Many questions say "Which equation could be used to find...?" You don't even need to solve. Just translate carefully.

      ## Back to the moving budget

      Write and solve an equation for the mover ($90 truck fee plus $55 per hour, $365 budget) from the opening question.

      {{check:4}}
    `,
    checks: [
      { type: 'mc', skill: ewSet, stem: 'Jade has $40. She saves $15 each week. Which equation finds the number of weeks, w, until she has $205?', choices: ['15 + 40w = 205', '40 + 15w = 205', '55w = 205', '15w − 40 = 205'], answer: 1,
        hint: 'Which dollar amount happens once at the start, and which repeats each week?',
        coach: ['That multiplies the starting $40 by every week instead of the $15 weekly savings.', null, 'Adding 40 and 15 before multiplying by w counts the $40 every week.', 'Jade starts with $40 and adds to it — she does not subtract $40.'],
        explain: 'Start with 40, add 15 each week: **40 + 15w = 205**. (w = 11)' },
      { type: 'fill', skill: ewSolve, stem: 'Maria is 6 years older than her brother. The sum of their ages is 38. How old is Maria?', answer: [22],
        hint: 'Let b = brother’s age and b + 6 = Maria’s age. After finding b, add 6 to answer for Maria.',
        explain: 'Let b = brother. b + (b + 6) = 38 → 2b = 32 → b = 16. Maria is **22**.' },
      { type: 'mc', skill: ewSet, stem: 'A gym charges a $30 signup fee plus $20 per month. To find how many months, m, cost $190, Eli writes 30m + 20 = 190. What went wrong?',
        choices: ['Nothing — both numbers belong on the left side.', 'The $20 is the repeating monthly charge, so m belongs on 20, not 30: 30 + 20m = 190.', 'He should have added 30 and 20 to get 50m = 190.', 'He should have subtracted 30 from 20m.'], answer: 1,
        hint: 'Which fee is paid every month, and which is paid only once?',
        coach: ['Check which charge repeats each month — does the $30 signup fee happen every month?', null, '50m would charge the $30 signup fee every single month.', 'A signup fee adds to the total cost rather than subtracting from it.'],
        explain: 'The variable m multiplies the repeating monthly rate ($20), giving **30 + 20m = 190** (m = 8).' },
      { type: 'mc', skill: ewSolve, stem: 'A rectangle’s length is 5 more than its width w, and its perimeter is 46 inches. Pat writes w + (w + 5) = 46. What is missing?',
        choices: ['Nothing — length plus width equals the perimeter.', 'The 5 should be subtracted instead of added.', 'A rectangle has two widths and two lengths, so the perimeter equation is 2w + 2(w + 5) = 46.', 'Pat should multiply w by (w + 5) instead of adding.'], answer: 2,
        hint: 'How many sides does a rectangle have?',
        coach: ['Adding one length and one width only covers half the distance around the rectangle.', '"5 more than" means + 5, so that part is right. Count how many sides are in the equation.', null, 'Multiplying length by width gives area, not perimeter.'],
        explain: 'Perimeter includes all four sides: **2w + 2(w + 5) = 46** (giving w = 9 in).' },
      { type: 'fill', skill: ewSet, stem: 'A mover charges a $90 truck fee plus $55 per hour. With a $365 budget, how many hours can you hire the mover?', suffix: 'hours', answer: [5],
        reflect: 'How did your opening estimate compare with the exact answer?',
        hint: 'Write 90 + 55h = 365, subtract 90, then divide by 55.',
        explain: '90 + 55h = 365 → 55h = 275 → **h = 5 hours**.' }
    ],
    keyPoints: ['Define your variable in words.', 'Write other unknowns in terms of the same variable.', '"Is" means equals.', 'Answer the actual question (it might ask for a different quantity than x).'],
    quiz: [
      { type: 'fill', skill: ewSet, stem: 'Five more than four times a number is 41. What is the number?', answer: [9],
        hint: 'Write 4n + 5 = 41 and solve for n.',
        explain: '4n + 5 = 41 → 4n = 36 → **n = 9**.' },
      { type: 'mc', skill: ewSet, followUp: true, stem: 'A phone costs $120 down plus $35 per month. Which equation shows when the total paid, T, reaches $645?', choices: ['645 = 35 + 120m', '645 = 120 + 35m', '645 = 155m', 'T = 645 − 35m'], answer: 1,
        hint: 'Attach m to the $35 monthly payment and keep $120 as the one-time down payment.',
        coach: ['That multiplies the $120 down payment by every month instead of $35.', null, '155m charges the $120 down payment every month.', 'The total T is $645, and the down payment $120 is missing here.'],
        explain: '**645 = 120 + 35m** (m = 15 months).' },
      { type: 'fill', skill: ewSolve, stem: 'The sum of two consecutive even integers is 126. What is the larger integer?', answer: [64],
        hint: 'Consecutive even integers are 2 apart: n and n + 2. Make sure to report the larger one.',
        explain: 'n + (n + 2) = 126 → 2n = 124 → n = 62. Larger: **64**.' },
      { type: 'mc', skill: ewSet, stem: 'Tickets cost $8 for children and $12 for adults. A group of 10 paid $100. If c is the number of children, which equation is correct?', choices: ['8c + 12c = 100', '8c + 12(10 − c) = 100', '8(10 − c) + 12c = 100', '20c = 100'], answer: 1,
        hint: 'If there are 10 people total and c are children, then 10 − c are adults.',
        coach: ['12c assumes there are the same number of adults as children.', null, 'That swaps the prices: children (c) pay $8, and adults (10 − c) pay $12.', '20c assumes equal numbers of adults and children without using the group size of 10.'],
        explain: 'Adults = 10 − c. **8c + 12(10 − c) = 100**. (c = 5)' },
      { type: 'fill', skill: ewSolve, followUp: true, stem: 'A rectangle\'s length is 4 times its width. The perimeter is 70 feet. What is the length?', answer: [28], suffix: 'feet',
        hint: 'Use 2(4w) + 2w = 70 to find w, then multiply by 4 for the length.',
        explain: '2(4w) + 2w = 70 → 10w = 70 → w = 7. Length = **28 ft**.' },
      { type: 'fill', skill: ewSet, stem: 'Leo earns $18 per hour plus a $50 bonus. He earned $554 this week. How many hours did he work?', answer: [28], suffix: 'hours',
        hint: 'Solve 18h + 50 = 554.',
        explain: '18h + 50 = 554 → 18h = 504 → **h = 28**.' }
    ],
    recall: [
      { type: 'mc', skill: ewSet, stem: 'A catering company charges a $150 setup fee plus $14 per guest. Which equation finds the number of guests, g, for a $500 bill?', choices: ['150g + 14 = 500', '164g = 500', '150 + 14g = 500', '14g − 150 = 500'], answer: 2,
        hint: 'Put g on the per-guest cost, not the one-time setup fee.',
        coach: ['That multiplies the one-time $150 setup fee by every guest.', '164g adds the setup fee to every guest.', null, 'The setup fee adds to the bill rather than subtracting from it.'],
        explain: 'One-time $150 plus $14 per guest: **150 + 14g = 500**.' },
      { type: 'fill', skill: ewSet, stem: 'A mechanic charges $75 for a diagnostic check plus $62 per hour of labor. The bill is $261. How many hours of labor were charged?', suffix: 'hours', answer: [3],
        hint: 'Solve 75 + 62h = 261.',
        explain: '62h = 186 → **h = 3 hours**.' },
      { type: 'fill', skill: ewSolve, stem: 'The sum of three consecutive integers is 72. What is the largest of the three integers?', answer: [25],
        hint: 'Write n + (n + 1) + (n + 2) = 72, find n, then add 2 for the largest.',
        explain: '3n + 3 = 72 → 3n = 69 → n = 23. The integers are 23, 24, 25, so the largest is **25**.' },
      { type: 'fill', skill: ewSolve, stem: 'Sam is 8 years older than Nia. Together their ages add up to 50. How old is Sam?', answer: [29],
        hint: 'Let n = Nia’s age, so Sam is n + 8. After finding n, add 8.',
        explain: 'n + (n + 8) = 50 → 2n = 42 → n = 21. Sam is 21 + 8 = **29**.' }
    ]
  });

  const inSolve = 'Solve linear inequalities';
  const inGraph = 'Graph inequalities on a number line';
  const inComp = 'Solve and graph compound inequalities';
  const inWord = 'Write and solve inequality word problems';

  L({
    id: 'm-inequalities',
    guided: true,
    objectives: ['Read and write inequalities', 'Solve linear and compound inequalities, including flipping the sign', 'Graph inequalities and compound inequalities on a number line'],
    examples: {
      [inSolve]: 'Solving',
      [inGraph]: 'Graphing on a number line',
      [inComp]: 'Compound inequalities',
      [inWord]: 'Word problems'
    },
    body: `
      **Quick check** · Which number is greater: −2 or −5?

      :::solution Check the comparison
      **−2** is greater because it sits to the right of −5 on the number line.
      :::

      A bridge has a weight limit of 12,000 pounds. Your empty truck weighs 5,400 pounds, and each pallet of bricks weighs 600 pounds. Can you safely carry 12 pallets, or is that over the limit? Make a quick estimate.

      :::solution Check your estimate
      **Over the limit.** Twelve pallets weigh 12 × 600 = 7,200 pounds, and 5,400 + 7,200 = 12,600 pounds — 600 pounds too heavy. You’ll find the maximum safe number of pallets at the end of the lesson.
      :::

      An **inequality** compares amounts that may not be equal, giving a whole range of values that work instead of just one number.

      If you watch the video, listen for the one step where solving an inequality differs from solving an equation.

      {{video}}

      | Symbol | Meaning | Words that signal it |
      |:-:|---|---|
      | < | less than | fewer than, below |
      | > | greater than | more than, above, exceeds |
      | ≤ | less than or equal to | at most, no more than, maximum |
      | ≥ | greater than or equal to | at least, no less than, minimum |

      ## Solving

      **Solving an inequality** means finding every value of the variable that makes the comparison true. You use it whenever a budget, weight limit or minimum score sets a boundary rather than an exact target.

      Why must you flip the sign when multiplying or dividing by a negative? Look at a true statement: 2 < 5. Multiply both sides by −1: you get −2 and −5. Now −2 > −5, because multiplying by a negative reflects numbers across zero and reverses which one is farther right.

      Solve just like an equation, **with one exception**:

      > [!warn] Flip the sign
      > When you **multiply or divide both sides by a negative number**, reverse the inequality sign.
      > −2x > 8 → x **<** −4

      :::example Solve 5 − 3x ≤ 17
      - Subtract 5: −3x ≤ 12
      - Divide by −3 and **flip**: **x ≥ −4**
      - Check with x = 0 (which is ≥ −4): 5 − 3(0) = 5 ≤ 17 ✓
      :::

      {{check:0}}

      ### Where did this go off track?

      {{check:2}}

      ## Graphing on a number line

      **Graphing an inequality** shades the part of a number line that holds all solutions. Because an inequality has infinitely many solutions, a shaded ray lets you see the whole range at a glance.

      Why do we use two kinds of circles? An **open circle** marks a boundary that does *not* satisfy the inequality (like x > −2, where −2 itself is not greater than −2), while a **closed circle** shows the boundary *is* included (≤ or ≥).

      - **Open circle** (○) for < or >: the endpoint is *not* included.
      - **Closed circle** (●) for ≤ or ≥: the endpoint *is* included.
      - Shade toward the numbers that work.

      <div class="figure"><svg viewBox="0 0 420 60" width="420" role="img" aria-label="x greater than or equal to -4: closed circle at -4, shaded right">
        <line x1="10" y1="30" x2="410" y2="30" stroke="#1b2533" stroke-width="2"/>
        <g font-size="12" text-anchor="middle">${[-6, -5, -4, -3, -2, -1, 0, 1, 2].map(function (n, i) { const x = 30 + i * 45; return '<line x1="' + x + '" y1="24" x2="' + x + '" y2="36" stroke="#1b2533"/><text x="' + x + '" y="52">' + n + '</text>'; }).join('')}</g>
        <line x1="120" y1="30" x2="405" y2="30" stroke="#2563eb" stroke-width="6"/><polygon points="412,30 400,22 400,38" fill="#2563eb"/>
        <circle cx="120" cy="30" r="7" fill="#2563eb"/>
      </svg><div class="fig-cap">x ≥ −4</div></div>

      {{check:3}}

      {{check:6}}

      ## Compound inequalities

      A **compound inequality** joins two inequalities into a single three-part statement—such as −3 < 2x + 1 ≤ 7—meaning the value sits *between* two boundaries at the same time. You use compound inequalities for safe operating ranges, tolerances, and acceptable test windows.

      Why must you apply each step to **all three parts**? Because the middle expression is compared to *both* the left and right limits at once, adding, subtracting, multiplying, or dividing all three parts keeps both sides balanced. (If you multiply or divide by a negative number, **both** inequality signs flip.)

      :::example Solve and graph −5 ≤ 2x − 1 < 7
      - Add 1 to all three parts: −5 + 1 ≤ 2x − 1 + 1 < 7 + 1 → −4 ≤ 2x < 8
      - Divide all three parts by 2: **−2 ≤ x < 4**
      - Graph: closed circle at −2 (included), open circle at 4 (not included), shaded between them.
      :::

      ${ineqLine({ min: -5, max: 5, from: -2, to: 4, fromOpen: false, toOpen: true, label: 'Number line from negative 5 to 5 with a closed circle at negative 2, an open circle at 4, and shading between them', caption: '−2 ≤ x < 4: x sits between −2 (included) and 4 (not included).' })}

      {{check:7}}

      {{check:8}}

      ## Word problems

      **Inequality word problems** translate phrases like “at most” or “at least” into a boundary you can solve for. They show up in everyday limits: budgets, cargo capacities, minimum hours and passing scores.

      Why is “at least” ≥ and “at most” ≤? “At least $50” means $50 is the smallest allowed amount, so your total must be $50 or **more** (≥ 50). “At most 1,500 pounds” means 1,500 is the ceiling, so the load must be 1,500 or **less** (≤ 1,500).

      :::example A delivery van can carry at most 1,500 pounds. The driver weighs 180 pounds. Each box weighs 40 pounds. How many boxes can the van carry?
      180 + 40b ≤ 1,500 → 40b ≤ 1,320 → b ≤ 33. The van can carry **at most 33 boxes**.
      :::

      {{check:1}}

      {{check:4}}

      ## Back to the bridge weight limit

      Write and solve an inequality for the bridge (12,000 lb limit, 5,400 lb truck, 600 lb pallets) from the opening question.

      {{check:5}}
    `,
    checks: [
      { type: 'mc', skill: inSolve, stem: 'Solve: −4x + 6 > 22', choices: ['x > −4', 'x < −4', 'x > 4', 'x < 4'], answer: 1,
        hint: 'Subtract 6 first, then divide by −4 — and remember to flip the sign.',
        coach: ['Dividing by −4 flips > to <.', null, '16 ÷ (−4) is negative, and dividing by a negative flips the sign.', 'Check the sign of 16 ÷ (−4).'],
        explain: '−4x > 16. Divide by −4 and flip: **x < −4**.' },
      { type: 'mc', skill: inWord, stem: 'You must spend **at least** $50 to get free shipping. You have $32 in your cart. Which inequality shows how much more, m, you must spend?', choices: ['32 + m < 50', '32 + m ≥ 50', '32 + m ≤ 50', '32m ≥ 50'], answer: 1,
        hint: '"At least $50" means $50 or more.',
        coach: ['< 50 would keep your cart below $50 instead of reaching free shipping.', null, '≤ 50 means at most $50, not at least $50.', 'You add m to $32 rather than multiplying $32 by m.'],
        explain: '"At least" means ≥: **32 + m ≥ 50** (m ≥ 18).' },
      { type: 'mc', skill: inSolve, stem: 'To solve −3x ≤ 15, Luis divides both sides by −3 and writes x ≤ −5. What went wrong?',
        choices: ['Nothing — dividing both sides by −3 keeps the same sign.', '15 ÷ (−3) should be +5.', 'Dividing by a negative flips the inequality sign, so the solution is x ≥ −5.', 'He should have added 3 to both sides instead.'], answer: 2,
        hint: 'Test x = −10 (which fits x ≤ −5) in −3x ≤ 15.',
        coach: ['Test x = −10: −3(−10) = 30, which is NOT ≤ 15. Why did it fail?', 'A positive divided by a negative is −5, so the number is right — check the inequality sign.', null, '−3 multiplies x, so dividing by −3 is the right operation.'],
        explain: 'Dividing both sides by a negative reverses ≤ to ≥, giving **x ≥ −5**.' },
      { type: 'mc', skill: inGraph, stem: 'Which number line description matches x > −2?',
        choices: ['Open circle at −2, shaded to the right', 'Closed circle at −2, shaded to the right', 'Open circle at −2, shaded to the left', 'Closed circle at −2, shaded to the left'], answer: 0,
        hint: 'Does > include −2, and are greater numbers to the left or right?',
        coach: [null, 'A closed circle includes −2, which would be ≥ rather than >.', 'Numbers greater than −2 lie to the right of −2.', 'Check both: > uses an open circle and shades toward larger numbers (right).'],
        explain: '> does not include −2 (**open circle**) and values greater than −2 are **to the right**.' },
      { type: 'mc', skill: inWord, stem: 'A parking garage charges a $6 entry fee plus $3 per hour, and you want to spend **at most** $24. Kai writes 6 + 3h ≥ 24. What went wrong?',
        choices: ['Nothing — "at most" means ≥.', '"At most" means $24 is the maximum, so the sign should be ≤: 6 + 3h ≤ 24.', 'The h belongs on 6, not 3.', 'It should use = instead of an inequality sign.'], answer: 1,
        hint: 'If you want to spend at most $24, can your total be $30 or $18?',
        coach: ['≥ 24 allows spending $30 or $50. Does "at most $24" allow that?', null, '$3 is the hourly rate, so 3h is right — check the inequality symbol.', 'You can spend less than $24 as well as $24, so an inequality fits better than =.'],
        explain: '"At most" sets a ceiling ($24 or less), so the inequality is **6 + 3h ≤ 24** (h ≤ 6 hours).' },
      { type: 'fill', skill: inWord, stem: 'A bridge holds at most 12,000 pounds. Your empty truck weighs 5,400 pounds, and each pallet weighs 600 pounds. What is the greatest number of pallets you can carry across?', suffix: 'pallets', answer: [11],
        reflect: 'How did checking 12 pallets at the start help you judge whether 11 pallets is reasonable?',
        hint: 'Solve 5,400 + 600p ≤ 12,000.',
        explain: '600p ≤ 6,600 → p ≤ **11 pallets**.' },
      { type: 'mc', skill: inGraph, stimulus: ineqLine({ min: -5, max: 5, ray: { at: 1, open: true, dir: 'left' }, label: 'Number line from negative 5 to 5 with an open circle at 1 and a shaded arrow pointing left' }),
        stem: 'Which inequality matches the number line above?',
        choices: ['x > 1', 'x ≤ 1', 'x < 1', 'x ≥ 1'], answer: 2,
        hint: 'Check whether the circle at 1 is open or closed, and notice which direction the shaded arrow points.',
        coach: ['The arrow shades to the left (numbers smaller than 1), not to the right.', 'An open circle means 1 is not included, so use < rather than ≤.', null, 'An open circle excludes 1, and shading left means less than 1.'],
        explain: 'The **open circle** at 1 means < (not ≤), and shading **left** gives **x < 1**.' },
      { type: 'mc', skill: inComp, stem: 'Solve the compound inequality: −7 < 3x + 2 ≤ 11',
        choices: ['−3 ≤ x < 3', '−3 < x ≤ 3', '−3 < x ≤ 9', '−9 < x ≤ 3'], answer: 1,
        hint: 'Subtract 2 from all three parts first, then divide all three parts by 3.',
        coach: ['Keep each symbol where it started: < on the left and ≤ on the right.', null, 'Remember to divide the right side (9) by 3 as well as the left side.', 'Divide −9 and 9 by 3 to isolate x in the middle.'],
        explain: 'Subtract 2: −9 < 3x ≤ 9. Divide by 3: **−3 < x ≤ 3**.' },
      { type: 'mc', skill: inComp, stimulus: ineqLine({ min: -6, max: 6, from: -4, to: 2, fromOpen: false, toOpen: true, label: 'Number line from negative 6 to 6 with a closed circle at negative 4, an open circle at 2, and shading between them' }),
        stem: 'Which compound inequality represents the graph above?',
        choices: ['−4 < x ≤ 2', '−4 ≤ x ≤ 2', '−4 ≤ x < 2', 'x ≤ −4 or x > 2'], answer: 2,
        hint: 'Look at the circle at −4 (closed vs. open) and the circle at 2 (closed vs. open), and notice the shaded segment is between them.',
        coach: ['Check which endpoint is closed and which is open: −4 is closed (≤) and 2 is open (<).', 'The circle at 2 is open, so 2 is not included (<).', null, 'The shading lies between −4 and 2, not outside them.'],
        explain: 'Closed circle at −4 (≤) and open circle at 2 (<) with shading between give **−4 ≤ x < 2**.' }
    ],
    keyPoints: ['"At least" is ≥; "at most" is ≤.', 'Multiply or divide by a negative → flip the sign (both signs in a compound inequality).', 'Open circle for < >; closed circle for ≤ ≥.', 'In compound inequalities (a < mx + b < c), apply every step to all three parts.'],
    quiz: [
      { type: 'mc', skill: inSolve, followUp: true, stem: 'Solve: 3x − 7 ≤ 14', choices: ['x ≤ 7', 'x ≥ 7', 'x ≤ 21', 'x < 7'], answer: 0,
        hint: 'Add 7 to both sides, then divide by positive 3.',
        coach: [null, 'You divided by positive 3, so do not flip the sign.', 'Divide 21 by 3 to finish isolating x.', 'Keep the "or equal to" bar: ≤ stays ≤.'],
        explain: '3x ≤ 21 → **x ≤ 7**.' },
      { type: 'mc', skill: inSolve, stem: 'Which number is a solution of 2x + 5 > 13?', choices: ['2', '3', '4', '5'], answer: 3,
        hint: 'Solve for x first, or plug each choice into 2x + 5 > 13.',
        coach: ['2(2) + 5 = 9, which is not greater than 13.', '2(3) + 5 = 11, which is not greater than 13.', '2(4) + 5 = 13, which is equal to 13 — not strictly greater.', null],
        explain: '2x > 8 → x > 4. Only **5** is greater than 4.' },
      { type: 'mc', skill: inSolve, stem: 'Solve: 10 − 2x ≥ 4', choices: ['x ≥ 3', 'x ≤ 3', 'x ≥ −3', 'x ≤ 7'], answer: 1,
        hint: 'Subtract 10 from both sides, then divide by −2 and flip the sign.',
        coach: ['Dividing by −2 flips ≥ to ≤.', null, '−6 ÷ (−2) is +3, and dividing by a negative flips the sign.', 'Subtract 10 from 4 (getting −6) rather than adding 10 + 4.'],
        explain: '−2x ≥ −6. Divide by −2 and flip: **x ≤ 3**.' },
      { type: 'mc', skill: inGraph, followUp: true, stem: 'A number line has a closed circle at 2 and is shaded to the left. Which inequality does it show?', choices: ['x < 2', 'x > 2', 'x ≤ 2', 'x ≥ 2'], answer: 2,
        hint: 'Closed circle means "or equal to"; shaded left means smaller numbers.',
        coach: ['< uses an open circle because 2 is not included.', '> uses an open circle and shades to the right.', null, '≥ shades to the right (greater than 2), not to the left.'],
        explain: 'Closed circle = included; shaded left = smaller: **x ≤ 2**.' },
      { type: 'fill', skill: inWord, followUp: true, stem: 'Carlos earns $12 per hour. He needs at least $300 this week. What is the **least** number of whole hours he must work?', answer: [25], suffix: 'hours',
        hint: 'Solve 12h ≥ 300.',
        explain: '12h ≥ 300 → h ≥ 25. **25 hours**.' },
      { type: 'fill', skill: inWord, stem: 'An elevator holds at most 2,000 pounds. A worker (200 lb) loads 45-pound boxes. What is the greatest number of boxes he can take with him?', answer: [40],
        hint: 'Solve 200 + 45b ≤ 2,000.',
        explain: '200 + 45b ≤ 2,000 → 45b ≤ 1,800 → b ≤ **40**.' },
      { type: 'mc', skill: inGraph, stimulus: ineqLine({ min: -6, max: 4, ray: { at: -3, open: false, dir: 'right' }, label: 'Number line from negative 6 to 4 with a closed circle at negative 3 and a shaded arrow pointing right' }),
        stem: 'Which inequality matches the graph shown?',
        choices: ['x ≥ −3', 'x > −3', 'x ≤ −3', 'x < −3'], answer: 0,
        hint: 'A closed circle includes the endpoint, and shading right means greater.',
        coach: [null, 'The circle at −3 is filled in (closed), which means −3 is included (≥).', 'Shading to the right covers numbers greater than −3, not less.', 'Check both: closed circle includes −3, and shading right means greater than or equal to.'],
        explain: 'Closed circle at −3 and shading to the right give **x ≥ −3**.' },
      { type: 'mc', skill: inComp, followUp: true, stem: 'Solve: 4 ≤ 2x − 6 < 10',
        choices: ['−1 ≤ x < 2', '5 ≤ x < 8', '5 < x ≤ 8', '10 ≤ x < 16'], answer: 1,
        hint: 'Add 6 to all three parts, then divide all three parts by 2.',
        coach: ['Add 6 (rather than subtracting 6) to undo − 6 in the middle.', null, 'Keep ≤ on the left (at 5) and < on the right (at 8).', 'Finish by dividing 10 and 16 by 2.'],
        explain: 'Add 6: 10 ≤ 2x < 16. Divide by 2: **5 ≤ x < 8**.' },
      { type: 'mc', skill: inComp, stimulus: ineqLine({ min: -4, max: 6, from: -1, to: 5, fromOpen: true, toOpen: true, label: 'Number line from negative 4 to 6 with open circles at negative 1 and 5 and shading between them' }),
        stem: 'Which compound inequality matches the shaded interval on the number line?',
        choices: ['−1 ≤ x ≤ 5', '−1 < x ≤ 5', '−1 < x < 5', 'x < −1 or x > 5'], answer: 2,
        hint: 'Both circles are open, and the shaded stretch lies between −1 and 5.',
        coach: ['Both circles at −1 and 5 are open, so neither endpoint is included.', 'Check the circle at 5: it is open, so use < rather than ≤.', null, 'The shaded values lie between −1 and 5, not outside them.'],
        explain: 'Open circles at −1 and 5 with shading between them give **−1 < x < 5**.' }
    ],
    recall: [
      { type: 'mc', skill: inSolve, stem: 'Solve: −5x + 9 ≤ 34', choices: ['x ≤ −5', 'x ≥ −5', 'x ≤ 5', 'x ≥ −8.6'], answer: 1,
        hint: 'Subtract 9, then divide by −5 and flip the sign.',
        coach: ['Dividing by −5 flips ≤ to ≥.', null, '25 ÷ (−5) is −5, and the sign flips.', 'Subtract 9 from 34 (getting 25) instead of adding 9 to 34.'],
        explain: '−5x ≤ 25 → divide by −5 and flip: **x ≥ −5**.' },
      { type: 'mc', skill: inSolve, stem: 'Solve: 4x + 7 < 31', choices: ['x < 6', 'x > 6', 'x ≤ 6', 'x < 9.5'], answer: 0,
        hint: 'Subtract 7, then divide by positive 4.',
        coach: [null, 'Dividing by positive 4 keeps the < sign as it is.', 'Keep the strict < sign without adding an equals bar.', 'Subtract 7 from 31 (getting 24) rather than adding 7.'],
        explain: '4x < 24 → **x < 6**.' },
      { type: 'mc', skill: inGraph, stem: 'A number line has an open circle at −3 and is shaded to the right. Which inequality does it show?', choices: ['x < −3', 'x ≤ −3', 'x ≥ −3', 'x > −3'], answer: 3,
        hint: 'Open circle excludes −3; shading right shows larger numbers.',
        coach: ['< shades to the left, not the right.', '≤ uses a closed circle and shades left.', '≥ uses a closed circle because −3 is included.', null],
        explain: 'Open circle = not included; shaded right = greater: **x > −3**.' },
      { type: 'mc', skill: inGraph, stem: 'Which description matches x ≤ 5 on a number line?', choices: ['Open circle at 5, shaded left', 'Closed circle at 5, shaded right', 'Closed circle at 5, shaded left', 'Open circle at 5, shaded right'], answer: 2,
        hint: '≤ includes 5 and all numbers smaller than 5.',
        coach: ['≤ includes 5, so use a closed circle.', 'Numbers ≤ 5 are smaller than 5 (to the left).', null, 'Check both: closed circle at 5, shaded to the left.'],
        explain: '≤ means **closed circle at 5, shaded left**.' },
      { type: 'fill', skill: inWord, stem: 'A concert venue holds at most 800 people. Staff take up 80 spots, and tickets are sold in blocks of 15. What is the greatest number of full blocks that can be sold?', suffix: 'blocks', answer: [48],
        hint: 'Solve 80 + 15b ≤ 800.',
        explain: '15b ≤ 720 → b ≤ **48 blocks**.' },
      { type: 'mc', skill: inWord, stem: 'You need **at least** 75 points to pass a test. You already have 48 points. Which inequality shows how many more points, p, you need?', choices: ['48 + p ≤ 75', '48 + p ≥ 75', '48 + p > 75', '48p ≥ 75'], answer: 1,
        hint: '"At least 75" means 75 or more.',
        coach: ['≤ 75 means 75 or less, which would not pass.', null, '75 itself is enough to pass, so include equals (≥).', 'Add p to 48 rather than multiplying 48 by p.'],
        explain: '"At least" means ≥: **48 + p ≥ 75**.' },
      { type: 'mc', skill: inGraph, stimulus: ineqLine({ min: -2, max: 8, ray: { at: 4, open: true, dir: 'right' }, label: 'Number line from negative 2 to 8 with an open circle at 4 and a shaded arrow pointing right' }),
        stem: 'Which inequality matches the graph shown?',
        choices: ['x ≤ 4', 'x ≥ 4', 'x < 4', 'x > 4'], answer: 3,
        hint: 'An open circle excludes 4, and shading right covers numbers larger than 4.',
        coach: ['Open circle means 4 is not included, and shading right means greater than 4.', 'Check the circle at 4: it is open, not closed.', 'Shading to the right covers numbers greater than 4, not less than 4.', null],
        explain: 'Open circle at 4 shaded to the right represents **x > 4**.' },
      { type: 'mc', skill: inComp, stem: 'Solve: −11 ≤ 4x − 3 < 9',
        choices: ['−2 ≤ x < 3', '−3.5 ≤ x < 1.5', '−2 < x ≤ 3', '−8 ≤ x < 12'], answer: 0,
        hint: 'Add 3 to all three parts first, then divide all three parts by 4.',
        coach: [null, 'Add 3 (instead of subtracting 3) to cancel − 3 in the middle.', 'Keep ≤ on the left (−2 ≤ x) and < on the right (x < 3).', 'Now divide all three parts of −8 ≤ 4x < 12 by 4.'],
        explain: 'Add 3: −8 ≤ 4x < 12. Divide by 4: **−2 ≤ x < 3**.' },
      { type: 'mc', skill: inComp, stem: 'Solve: −6 < −2x + 4 ≤ 10',
        choices: ['−5 < x ≤ 3', '−3 < x ≤ 5', '−3 ≤ x < 5', '3 ≤ x < 5'], answer: 2,
        hint: 'Subtract 4 from all three parts, then divide by −2 and flip BOTH inequality signs.',
        coach: ['When you divide by −2, both signs flip and the negative changes −10 ÷ (−2) to +5 and 6 ÷ (−2) to −3.', 'Watch which endpoint keeps the ≤ bar: 10 − 4 = 6 had ≤, so −3 keeps ≤.', null, 'Check 6 ÷ (−2): a positive divided by a negative is −3, not +3.'],
        explain: 'Subtract 4: −10 < −2x ≤ 6. Divide by −2 and flip both signs: 5 > x ≥ −3, or **−3 ≤ x < 5**.' }
    ]
  });

  const qRoot = 'Solve quadratics with square roots';
  const qFac = 'Solve quadratics by factoring';
  const qComp = 'Solve quadratics by completing the square';
  const qForm = 'Use the quadratic formula';
  const qDisc = 'Use the discriminant to count real solutions';

  L({
    id: 'm-quadratics',
    guided: true,
    objectives: ['Solve quadratic equations by factoring (including GCF-only quadratics)', 'Solve with square roots and completing the square', 'Use the quadratic formula, including exact radical answers and the discriminant'],
    examples: {
      [qRoot]: "Method 1: Square roots (when there's no x term)",
      [qFac]: 'Method 2: Factoring',
      [qComp]: 'Completing the square',
      [qForm]: 'Method 3: The quadratic formula (always works)',
      [qDisc]: 'The discriminant: how many real solutions?'
    },
    body: `
      **Quick check** · Factor x^2 + 5x + 6.

      :::solution Check your factors
      2 × 3 = 6 and 2 + 3 = 5, so **(x + 2)(x + 3)**.
      :::

      A square rug covers 64 square feet (x^2 = 64). Algebra gives two solutions (8 and −8), though only one works for a rug. Now suppose a rectangular rug has width x feet and length x + 4 feet, with area 45 square feet (x(x + 4) = 45). Can you solve that one just by taking the square root of 45?

      :::solution Check your thinking
      **No.** Expanding x(x + 4) = 45 gives x^2 + 4x = 45, which has both an x^2 term and an x term — taking a square root won’t isolate x. You’ll solve for the rectangular rug’s width at the end of the lesson.
      :::

      A **quadratic equation** has a squared term, like x^2 − 5x + 6 = 0. It can have **two** solutions, one, or none.

      If you watch the video, listen for how to decide which of the three methods is fastest for a given equation.

      {{video}}

      ## Method 1: Square roots (when there's no x term)

      **Solving by square roots** isolates x^2 and takes the square root of both sides. It is the quickest method whenever the equation has an x^2 term and a constant, with no plain x term.

      Why do we write **±** (both positive and negative)? Because both a positive number and its opposite square to the same positive value: 6^2 = 36 and (−6)^2 = 36.

      x^2 = 36 → x = **6 or −6**

      2x^2 − 50 = 0 → 2x^2 = 50 → x^2 = 25 → x = **±5**

      {{check:2}}

      ## Method 2: Factoring

      **Solving by factoring** rewrites a quadratic expression as a product of two factors equal to zero, then solves each factor separately. It is the fastest method when x^2 + bx + c = 0 factors cleanly into integers.

      Why must the equation equal **0** first? Because of the **zero product rule**: the only way two numbers multiply to 0 is if at least one of them is 0. If two numbers multiply to 10, they could be 2 and 5, or 1 and 10, or 0.5 and 20 — so setting factors equal to 10 does not work.

      :::steps
      1. Get everything on one side so it equals **0**.
      2. Factor.
      3. Set **each factor** equal to 0 and solve (the zero product rule).
      :::

      :::example Solve x^2 + 2x − 24 = 0
      - Factor: (x + 6)(x − 4) = 0
      - x + 6 = 0 → x = −6     x − 4 = 0 → x = 4
      - Solutions: **x = −6 or x = 4**
      :::

      ${parabola}

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ### GCF-only quadratics (ax^2 + bx = 0)

      When a quadratic has no constant term (c = 0), you don’t need two binomials—just **factor out the GCF** (which includes x) and set each factor to 0. One solution will always be **x = 0**.

      :::example Solve 3x^2 − 12x = 0
      - Factor out the GCF (3x): 3x(x − 4) = 0
      - Set each factor to 0: 3x = 0 → **x = 0**, or x − 4 = 0 → **x = 4**
      :::

      > [!warn] Never divide both sides by x
      > Dividing 3x^2 = 12x by x hides the x = 0 solution. Always set equal to 0 and factor out x instead.

      {{check:6}}

      ## Completing the square

      **Completing the square** turns x^2 + bx into a perfect square (x + k)^2 by adding a matching constant to both sides, letting you solve with square roots even when a trinomial doesn't factor easily.

      Why does adding (\\frac{b}{2})^2 work? Because (x + k)^2 expands to x^2 + 2kx + k^2, the number k is always half of b, and the missing constant is k^2.

      :::steps Completing the square for x^2 + bx = d
      1. Get x^2 + bx alone on one side and the constant on the other.
      2. Take **half of b**, square it ((\\frac{b}{2})^2), and add that number to **both sides**.
      3. Factor the left side as (x + \\frac{b}{2})^2, then take ± square roots.
      :::

      :::example Solve x^2 + 6x − 7 = 0 by completing the square
      - Move −7 to the right: x^2 + 6x = 7
      - Half of 6 is 3, and 3^2 = 9. Add 9 to both sides: x^2 + 6x + 9 = 7 + 9
      - Rewrite and take square roots: (x + 3)^2 = 16 → x + 3 = ±4
      - Solve both branches: x = −3 + 4 = **1** or x = −3 − 4 = **−7**
      :::

      {{check:7}}

      {{check:8}}

      ## Method 3: The quadratic formula (always works)

      The **quadratic formula** computes the solutions of any quadratic equation directly from its coefficients a, b and c. You reach for it whenever factoring isn’t obvious or the solutions are decimals or square roots.

      Why does the formula have a ± sign in the middle? Just like taking a square root in Method 1, the + and − branches produce the two places where the parabola can cross the x-axis.

      For **ax^2 + bx + c = 0**:

      x = \\frac{−b ± \\sqrt{b^2 − 4ac}}{2a}

      This formula is on the GED formula sheet.

      :::example Solve 2x^2 + 3x − 5 = 0
      a = 2, b = 3, c = −5.
      - b^2 − 4ac = 9 − 4(2)(−5) = 9 + 40 = 49
      - x = \\frac{−3 ± 7}{4}
      - x = \\frac{4}{4} = **1** or x = \\frac{−10}{4} = **−2.5**
      :::

      > [!tip] Use the calculator
      > Work out b^2 − 4ac first, take its square root, then do the + and − versions separately.

      {{check:4}}

      {{check:1}}

      ### Exact radical answers

      On the GED test, solutions from the quadratic formula are often left in **exact radical form** instead of rounded decimals. Leave \\sqrt{d} inside the fraction unless it simplifies cleanly (for example, \\sqrt{12} = \\sqrt{4 · 3} = 2\\sqrt{3}).

      :::example Leave exact radical answers for x^2 + 3x − 1 = 0
      a = 1, b = 3, c = −1.
      - b^2 − 4ac = 3^2 − 4(1)(−1) = 9 + 4 = 13
      - Since 13 is not a perfect square, keep \\sqrt{13} exact: **x = \\frac{−3 ± \\sqrt{13}}{2}**
      :::

      {{check:9}}

      ## The discriminant: how many real solutions?

      The **discriminant** is b^2 − 4ac, the part underneath the square root in the quadratic formula. Calculating just that expression tells you immediately whether a quadratic equation has **2, 1, or 0 real solutions**—and how many times its parabola crosses the x-axis.

      | Value of b^2 − 4ac | Real solutions | What the parabola does |
      |---|---|---|
      | **Positive** (> 0) | **2** real solutions | Crosses the x-axis twice |
      | **Zero** (= 0) | **1** real solution | Touches the x-axis at one point (its vertex) |
      | **Negative** (< 0) | **0** real solutions | Never touches the x-axis (no real \\sqrt{\\text{negative}}) |

      :::example How many real solutions does x^2 − 4x + 4 = 0 have?
      a = 1, b = −4, c = 4. Compute b^2 − 4ac = (−4)^2 − 4(1)(4) = 16 − 16 = **0**.
      Because the discriminant equals 0, there is **1 real solution** (x = 2).
      :::

      {{check:10}}

      ## Back to the rectangular rug

      Rewrite the rug’s area equation x(x + 4) = 45 as x^2 + 4x − 45 = 0 and solve for the width x.

      {{check:5}}
    `,
    checks: [
      { type: 'mc', skill: qFac, stem: 'Solve: x^2 − 7x + 10 = 0', choices: ['x = 2 or x = 5', 'x = −2 or x = −5', 'x = 10 or x = −1', 'x = 7 or x = 0'], answer: 0,
        hint: 'Factor into (x − 2)(x − 5) = 0, then set each factor equal to 0.',
        coach: [null, 'After factoring (x − 2)(x − 5) = 0, solve x − 2 = 0 and x − 5 = 0 — the signs flip.', 'Check 10 × (−1) = −10, not +10.', 'Plug in x = 0: 0 − 0 + 10 = 10, not 0.'],
        explain: '(x − 2)(x − 5) = 0 → **x = 2 or x = 5**.' },
      { type: 'mc', skill: qForm, stem: 'Solve x^2 + 4x − 1 = 0 with the quadratic formula. Which is a solution (rounded to the nearest hundredth)?', choices: ['0.24', '4.24', '−0.24', '2.24'], answer: 0,
        hint: 'Use a = 1, b = 4, c = −1. Compute b^2 − 4ac = 16 − 4(1)(−1) = 20 first.',
        coach: [null, 'Check the sign of −b: −4 + 4.47 is +0.47, then divide by 2.', '−4 + 4.47 is positive (+0.47), so dividing by 2 gives +0.24.', 'Don’t forget −b (−4) in the numerator before dividing by 2.'],
        explain: 'b^2 − 4ac = 16 + 4 = 20. √20 ≈ 4.47. x = (−4 + 4.47) ÷ 2 ≈ **0.24** (the other is about −4.24).' },
      { type: 'mc', skill: qRoot, stem: 'Solve: 3x^2 = 48', choices: ['x = 4 only', 'x = 4 or x = −4', 'x = 16 or x = −16', 'x = 8 or x = −8'], answer: 1,
        hint: 'Divide both sides by 3 first, then take the positive and negative square root.',
        coach: ['Check (−4)^2: 3(−4)^2 = 3(16) = 48 too, so there is a second solution.', null, '16 is x^2, not x. Take the square root of 16.', 'Take the square root of 16, rather than dividing 16 by 2.'],
        explain: 'Divide by 3: x^2 = 16 → **x = 4 or x = −4**.' },
      { type: 'mc', skill: qFac, stem: 'To solve x^2 + 3x = 10, Dana factors the left side as x(x + 3) = 10 and sets x = 10 and x + 3 = 10. What went wrong?',
        choices: ['Nothing — setting each factor equal to 10 works.', 'The zero product rule only works when the equation equals 0. Move 10 over first: x^2 + 3x − 10 = 0, then factor (x + 5)(x − 2) = 0.', 'Dana should have divided both sides by x.', 'Dana should have taken the square root of 10.'], answer: 1,
        hint: 'Plug x = 10 into x^2 + 3x = 10 to see if it works.',
        coach: ['Test x = 10: 10^2 + 3(10) = 130, not 10. Why did the product rule fail?', null, 'Dividing by x can lose solutions and still leaves x in the equation.', 'Taking the square root of 10 does not isolate x when there is a 3x term.'],
        explain: 'Set the equation equal to **0** first: x^2 + 3x − 10 = 0 → (x + 5)(x − 2) = 0 → **x = −5 or x = 2**.' },
      { type: 'fill', skill: qForm, stem: 'For x^2 − 5x + 6 = 0 (a = 1, b = −5, c = 6), compute b^2 − 4ac: (−5)^2 − 4(1)(6) = [[0]]', answer: [1],
        hint: '(−5)^2 = 25 and 4(1)(6) = 24. Subtract.',
        explain: '25 − 24 = **1**. Then x = \\frac{5 ± 1}{2}, giving x = 3 or x = 2.' },
      { type: 'fill', skill: qFac, stem: 'A rectangular rug has width x feet and length x + 4 feet, with area 45 square feet (x^2 + 4x − 45 = 0). What is the rug’s width x in feet?', suffix: 'feet', answer: [5],
        reflect: 'Why did you keep only one of the two algebraic solutions here?',
        hint: 'Factor x^2 + 4x − 45 = 0 into (x + 9)(x − 5) = 0 and pick the positive width.',
        explain: '(x + 9)(x − 5) = 0 gives x = −9 or x = 5. Since a width must be positive, the rug is **5 feet** wide (and 9 feet long).' },
      { type: 'mc', skill: qFac, stem: 'Solve: 4x^2 − 20x = 0',
        choices: ['x = 5 only', 'x = 0 or x = 5', 'x = 0 or x = −5', 'x = 4 or x = 5'], answer: 1,
        hint: 'Factor out the GCF 4x so you get 4x(x − 5) = 0, then set both factors to 0.',
        coach: ['Don’t divide away x: setting the factor 4x = 0 gives a second solution, x = 0.', null, 'Solving x − 5 = 0 gives +5, not −5.', '4 is a constant multiplier in 4x = 0, which gives x = 0 rather than x = 4.'],
        explain: 'Factor out 4x: 4x(x − 5) = 0 → 4x = 0 or x − 5 = 0 → **x = 0 or x = 5**.' },
      { type: 'fill', skill: qComp, stem: 'To solve x^2 + 10x = 11 by completing the square, what number must you add to both sides? [[0]]',
        answer: [25], hint: 'Take half of the x-coefficient (10) and square it: (10 ÷ 2)^2.',
        explain: 'Half of 10 is 5, and 5^2 = **25**. Adding 25 gives (x + 5)^2 = 36.' },
      { type: 'mc', skill: qComp, stem: 'Solve x^2 − 8x = 9 by completing the square (first rewrite it as (x − 4)^2 = 25).',
        choices: ['x = 9 or x = −1', 'x = −9 or x = 1', 'x = 5 or x = −5', 'x = 29 or x = −21'], answer: 0,
        hint: 'Take ± square roots of 25: x − 4 = 5 and x − 4 = −5.',
        coach: [null, 'Add 4 to both branches: 4 + 5 = 9 and 4 − 5 = −1.', 'Don’t forget the − 4 on the left side: solve x − 4 = ±5.', 'Take the square root of 25 (5) before adding 4.'],
        explain: 'x − 4 = ±5 → x = 4 + 5 = **9** or x = 4 − 5 = **−1**.' },
      { type: 'mc', skill: qForm, stem: 'Solve x^2 − 5x + 2 = 0 using the quadratic formula, leaving your answer in exact radical form.',
        choices: ['x = \\frac{−5 ± \\sqrt{17}}{2}', 'x = \\frac{5 ± \\sqrt{33}}{2}', 'x = \\frac{5 ± \\sqrt{17}}{2}', 'x = 5 ± \\sqrt{17}'], answer: 2,
        hint: 'With a = 1, b = −5, c = 2, note that −b = −(−5) = +5 and b^2 − 4ac = (−5)^2 − 4(1)(2).',
        coach: ['Watch the sign of −b: since b = −5, −b is +5.', 'Check b^2 − 4ac: 25 − 8 = 17, not 25 + 8 = 33.', null, 'Don’t drop the denominator 2a = 2.'],
        explain: 'a = 1, b = −5, c = 2 gives −b = 5 and b^2 − 4ac = 25 − 8 = 17, so **x = \\frac{5 ± \\sqrt{17}}{2}**.' },
      { type: 'mc', skill: qDisc, stem: 'Use the discriminant (b^2 − 4ac) to find how many real solutions 2x^2 − 4x + 5 = 0 has.',
        choices: ['2 real solutions', '1 real solution', '0 real solutions', '4 real solutions'], answer: 2,
        hint: 'Compute (−4)^2 − 4(2)(5) and check whether the result is positive, zero, or negative.',
        coach: ['Check the sign of 16 − 40: a negative discriminant means no real square root.', '1 real solution happens only when b^2 − 4ac equals 0.', null, 'A quadratic equation can have at most 2 real solutions; check the sign of 16 − 40.'],
        explain: 'b^2 − 4ac = (−4)^2 − 4(2)(5) = 16 − 40 = −24 < 0, so there are **0 real solutions**.' }
    ],
    keyPoints: ['Set the equation equal to 0 before factoring (and never divide away x on ax^2 + bx = 0).', 'x^2 = k gives x = ±√k; completing the square adds (b/2)^2 to both sides to reach that form.', 'The quadratic formula is on the formula sheet and gives exact radical answers when d is not a square.', 'Discriminant b^2 − 4ac: > 0 means 2 real solutions, = 0 means 1, < 0 means 0.'],
    quiz: [
      { type: 'mc', skill: qRoot, followUp: true, stem: 'Solve: x^2 = 81', choices: ['x = 9', 'x = ±9', 'x = 40.5', 'x = ±40.5'], answer: 1,
        hint: 'What two numbers square to 81?',
        coach: ['Does (−9)^2 also equal 81?', null, 'Take the square root of 81 rather than dividing by 2.', 'Take the square root of 81 (9), not half of 81.'],
        explain: 'Both 9² and (−9)² equal 81: **x = ±9**.' },
      { type: 'mc', skill: qFac, followUp: true, stem: 'Solve: x^2 + 5x = 14', choices: ['x = 2 or x = −7', 'x = −2 or x = 7', 'x = 14 or x = −5', 'x = 7 or x = 2'], answer: 0,
        hint: 'Subtract 14 to get x^2 + 5x − 14 = 0, then factor.',
        coach: [null, 'Check the signs when solving (x + 7)(x − 2) = 0: x + 7 = 0 gives −7.', 'Move 14 to the left side and factor rather than reading off 14 and −5.', 'Test x = 7: 49 + 35 = 84, not 14.'],
        explain: 'x^2 + 5x − 14 = 0 → (x + 7)(x − 2) = 0 → **x = −7 or x = 2**.' },
      { type: 'mc', skill: qFac, stem: 'What are the solutions of (x − 3)(2x + 1) = 0?', choices: ['3 and −1', '3 and −\\frac{1}{2}', '−3 and \\frac{1}{2}', '3 and \\frac{1}{2}'], answer: 1,
        hint: 'Set x − 3 = 0 and 2x + 1 = 0, then solve each linear equation.',
        coach: ['Solve 2x + 1 = 0 completely: subtract 1, then divide by 2.', null, 'Check the signs: x − 3 = 0 gives +3, and 2x + 1 = 0 gives −\\frac{1}{2}.', 'In 2x + 1 = 0, subtracting 1 gives 2x = −1, so x is negative.'],
        explain: 'x − 3 = 0 → 3. 2x + 1 = 0 → x = −\\frac{1}{2}.' },
      { type: 'mc', skill: qForm, followUp: true, stem: 'For 3x^2 − 2x − 8 = 0, what are a, b and c in the quadratic formula?', choices: ['a = 3, b = 2, c = 8', 'a = 3, b = −2, c = −8', 'a = −2, b = 3, c = −8', 'a = 3, b = −8, c = −2'], answer: 1,
        hint: 'Match ax^2 + bx + c = 0 and keep the minus signs with their terms.',
        coach: ['Keep the minus signs in front of 2x and 8.', null, 'a is the coefficient of x^2 (3), and b is the coefficient of x (−2).', 'b goes with x (−2) and c is the constant (−8).'],
        explain: 'Match ax^2 + bx + c: **a = 3, b = −2, c = −8**.' },
      { type: 'fill', skill: qRoot, stem: 'The area of a square room is 144 square feet. Using x^2 = 144, what is the side length in feet?', answer: [12],
        hint: 'Find \\sqrt{144} and keep the positive length.',
        explain: 'x = 12 (a length can\'t be −12). **12 feet**.' },
      { type: 'multi', skill: qFac, stem: 'Which values are solutions of x^2 − 4x − 12 = 0? Select all that apply.', choices: ['−6', '−2', '2', '6'], answer: [1, 3],
        hint: 'Factor into (x − 6)(x + 2) = 0 and solve each factor.',
        explain: '(x − 6)(x + 2) = 0 → **x = 6 or x = −2**.' },
      { type: 'mc', skill: qFac, stem: 'What are all solutions of 5x^2 + 15x = 0?',
        choices: ['x = −3 only', 'x = 0 or x = 3', 'x = 0 or x = −3', 'x = 5 or x = −3'], answer: 2,
        hint: 'Factor out 5x first, then set both factors equal to 0.',
        coach: ['Setting the GCF factor 5x = 0 gives x = 0 as a second solution.', 'Solving x + 3 = 0 gives −3, not +3.', null, '5x = 0 divides by 5 to give x = 0, not x = 5.'],
        explain: '5x(x + 3) = 0 → 5x = 0 or x + 3 = 0 → **x = 0 or x = −3**.' },
      { type: 'mc', skill: qComp, followUp: true, stem: 'Which equation shows a correct completing-the-square step for x^2 − 6x = 7?',
        choices: ['(x − 3)^2 = 16', '(x − 3)^2 = 7', '(x − 6)^2 = 43', '(x + 3)^2 = 16'], answer: 0,
        hint: 'Take half of −6 (which is −3), square it to get 9, and add 9 to BOTH sides.',
        coach: [null, 'Remember to add 9 to the right side (7 + 9 = 16) as well as the left side.', 'Use half of −6 (−3) inside the square, not −6.', 'Keep the minus sign from −6x inside (x − 3)^2.'],
        explain: 'Half of −6 is −3, and (−3)^2 = 9. Adding 9 to both sides gives **(x − 3)^2 = 16**.' },
      { type: 'mc', skill: qForm, stem: 'What are the exact solutions of x^2 + 5x + 3 = 0?',
        choices: ['x = \\frac{5 ± \\sqrt{13}}{2}', 'x = \\frac{−5 ± \\sqrt{13}}{2}', 'x = \\frac{−5 ± \\sqrt{37}}{2}', 'x = \\frac{−5 ± \\sqrt{13}}{1}'], answer: 1,
        hint: 'Use a = 1, b = 5, c = 3 in x = \\frac{−b ± \\sqrt{b^2 − 4ac}}{2a}.',
        coach: ['Since b = +5, −b in the formula is −5.', null, 'Check b^2 − 4ac: 25 − 4(1)(3) = 25 − 12 = 13, not 37.', 'The denominator is 2a = 2(1) = 2, not 1.'],
        explain: 'b^2 − 4ac = 25 − 12 = 13, so **x = \\frac{−5 ± \\sqrt{13}}{2}**.' },
      { type: 'mc', skill: qDisc, followUp: true, stem: 'How many real solutions does 3x^2 − 6x + 3 = 0 have?',
        choices: ['0 real solutions', '1 real solution', '2 real solutions', '3 real solutions'], answer: 1,
        hint: 'Evaluate the discriminant b^2 − 4ac with a = 3, b = −6, c = 3.',
        coach: ['Compute (−6)^2 − 4(3)(3) = 36 − 36 carefully.', null, 'A discriminant of 0 gives only 1 repeated real solution (±√0 = 0).', 'A quadratic equation never has more than 2 real solutions.'],
        explain: 'b^2 − 4ac = (−6)^2 − 4(3)(3) = 36 − 36 = 0, so there is **1 real solution**.' }
    ],
    recall: [
      { type: 'mc', skill: qRoot, stem: 'Solve: 2x^2 = 98', choices: ['x = 7 only', 'x = 49 or x = −49', 'x = 7 or x = −7', 'x = 14 or x = −14'], answer: 2,
        hint: 'Divide both sides by 2 first, then take ± the square root.',
        coach: ['Remember that (−7)^2 is also 49.', '49 is x^2; take its square root to find x.', null, 'Take the square root of 49 (7), not 7 × 2.'],
        explain: 'x^2 = 49 → **x = 7 or x = −7**.' },
      { type: 'fill', skill: qRoot, stem: 'A square garden has an area of 169 square feet (x^2 = 169). What is the side length in feet?', suffix: 'feet', answer: [13],
        hint: 'What positive number times itself equals 169?',
        explain: '13^2 = 169, so the side length is **13 feet**.' },
      { type: 'mc', skill: qFac, stem: 'Solve: x^2 − 3x − 18 = 0', choices: ['x = 6 or x = −3', 'x = −6 or x = 3', 'x = 9 or x = −2', 'x = 6 or x = 3'], answer: 0,
        hint: 'Factor into (x − 6)(x + 3) = 0, then solve each factor.',
        coach: [null, 'Check the signs after setting x − 6 = 0 and x + 3 = 0.', '9 and −2 do not add to −3 (nor −9 and 2).', 'Test x = 3: 9 − 9 − 18 = −18, not 0.'],
        explain: '(x − 6)(x + 3) = 0 → **x = 6 or x = −3**.' },
      { type: 'mc', skill: qFac, stem: 'Solve: x^2 − 8x = −15', choices: ['x = −3 or x = −5', 'x = 3 or x = 5', 'x = 15 or x = −1', 'x = 8 or x = 15'], answer: 1,
        hint: 'Add 15 to both sides first so the equation equals 0, then factor.',
        coach: ['In (x − 3)(x − 5) = 0, solving x − 3 = 0 gives +3, not −3.', null, 'Move −15 over to get +15: two numbers that multiply to +15 and add to −8 are −3 and −5.', 'Set the equation equal to 0 and factor rather than reading off 8 and 15.'],
        explain: 'x^2 − 8x + 15 = 0 → (x − 3)(x − 5) = 0 → **x = 3 or x = 5**.' },
      { type: 'mc', skill: qForm, stem: 'For 2x^2 + 7x − 4 = 0, what is the value of b^2 − 4ac?', choices: ['17', '49', '81', '33'], answer: 2,
        hint: 'Plug a = 2, b = 7 and c = −4 into b^2 − 4ac. Watch the double negative.',
        coach: ['Check the sign of −4(2)(−4): it is +32, not −32.', '49 is just b^2; now subtract 4(2)(−4).', null, '4(2)(−4) = −32, and subtracting −32 adds 32 to 49.'],
        explain: '7^2 − 4(2)(−4) = 49 + 32 = **81**.' },
      { type: 'mc', skill: qForm, stem: 'Solve 2x^2 − 5x − 3 = 0 using the quadratic formula. What are the solutions?', choices: ['x = −3 or x = \\frac{1}{2}', 'x = 3 or x = −\\frac{1}{2}', 'x = 3 or x = \\frac{1}{2}', 'x = −3 or x = −\\frac{1}{2}'], answer: 1,
        hint: 'a = 2, b = −5, c = −3. First find b^2 − 4ac = 25 + 24 = 49.',
        coach: ['−b is −(−5) = +5, so the numerator is 5 ± 7, not −5 ± 7.', null, 'Check the minus branch: (5 − 7) ÷ 4 = −2 ÷ 4 = −\\frac{1}{2}.', 'Check the plus branch: (5 + 7) ÷ 4 = +3.'],
        explain: 'x = \\frac{5 ± \\sqrt{49}}{4} = \\frac{5 ± 7}{4} → **x = 3 or x = −\\frac{1}{2}**.' },
      { type: 'fill', skill: qComp, stem: 'To solve x^2 − 12x = 13 by completing the square, what number do you add to both sides? [[0]]',
        answer: [36], hint: 'Take half of −12 and square it: (−6)^2.',
        explain: 'Half of −12 is −6, and (−6)^2 = **36**. Adding 36 gives (x − 6)^2 = 49.' },
      { type: 'mc', skill: qComp, stem: 'When you complete the square on x^2 + 8x = 20, what equivalent equation do you get?',
        choices: ['(x + 4)^2 = 20', '(x + 8)^2 = 84', '(x + 4)^2 = 36', '(x − 4)^2 = 36'], answer: 2,
        hint: 'Half of 8 is 4, and 4^2 = 16. Add 16 to both sides.',
        coach: ['Remember to add 16 to 20 on the right side too.', 'Use half of 8 (4) inside the square, not 8.', null, 'Keep the plus sign from +8x inside (x + 4)^2.'],
        explain: 'Adding 4^2 = 16 to both sides gives **(x + 4)^2 = 36**.' },
      { type: 'mc', skill: qDisc, stem: 'Find the discriminant of x^2 − 2x + 7 = 0 and state how many real solutions the equation has.',
        choices: ['−24; 0 real solutions', '32; 2 real solutions', '0; 1 real solution', '−24; 2 real solutions'], answer: 0,
        hint: 'Compute b^2 − 4ac = (−2)^2 − 4(1)(7).',
        coach: [null, 'Check the sign: 4 − 28 is negative (−24), not +32.', 'Compute 4 − 28 carefully; it is not zero.', 'When the discriminant is negative (−24), you cannot take a real square root, so there are 0 real solutions.'],
        explain: '(−2)^2 − 4(1)(7) = 4 − 28 = **−24**, which is negative, so there are **0 real solutions**.' },
      { type: 'mc', skill: qDisc, stem: 'Which quadratic equation has **two** distinct real solutions?',
        choices: ['x^2 + 4x + 4 = 0', '2x^2 + x + 3 = 0', 'x^2 − 2x + 5 = 0', 'x^2 + 3x − 2 = 0'], answer: 3,
        hint: 'Test b^2 − 4ac for each equation: two real solutions happen when b^2 − 4ac > 0.',
        coach: ['For x^2 + 4x + 4 = 0, b^2 − 4ac = 16 − 16 = 0 (only 1 real solution).', 'For 2x^2 + x + 3 = 0, b^2 − 4ac = 1 − 24 = −23 < 0 (0 real solutions).', 'For x^2 − 2x + 5 = 0, b^2 − 4ac = 4 − 20 = −16 < 0 (0 real solutions).', null],
        explain: 'For **x^2 + 3x − 2 = 0**, b^2 − 4ac = 9 − 4(1)(−2) = 17 > 0, giving **2 real solutions**.' }
    ]
  });

  const ratUndef = 'Find values that make a rational expression undefined';
  const ratDiv = 'Divide polynomials by a monomial or common factor';
  const ratSimp = 'Simplify, multiply, and divide rational expressions';

  L({
    id: 'm-rational-expressions',
    guided: true,
    objectives: ['Identify values that make a rational expression undefined', 'Divide polynomials by a constant, a monomial, or a common binomial factor', 'Simplify, multiply, and divide rational expressions by factoring first'],
    examples: {
      [ratUndef]: 'When a rational expression is undefined',
      [ratDiv]: 'Dividing polynomials',
      [ratSimp]: 'Simplifying and operating on rational expressions'
    },
    body: `
      **Quick check** · Compute \\frac{18 + 12}{6} two ways: by adding first, and by dividing each number by 6 first. What about 12 ÷ 0?

      :::solution Check your arithmetic
      (18 + 12) ÷ 6 = 30 ÷ 6 = **5**, and \\frac{18}{6} + \\frac{12}{6} = 3 + 2 = **5**. On the other hand, **12 ÷ 0 is undefined**—you can never divide by zero.
      :::

      Suppose a catering team splits a budget of (600 + 25g) dollars equally among g guests, so the cost per guest is \\frac{600 + 25g}{g}. First, what happens if g = 0 guests attend? Second, someone claims you can cancel the g on top with the g on bottom to get 600 + 25 = $625 per guest. Could every guest really owe $625 whether 10 or 100 people come? Make a prediction.

      :::solution Check your prediction
      **No, $625 cannot be right.** With 10 guests, the total is $850, so each pays $85—not $625! Only *multiplied factors* cancel across a fraction bar, never single added terms. And if g = 0, the formula breaks because dividing by 0 is undefined. You’ll solve this expression cleanly at the end of the lesson.
      :::

      A **rational expression** is an algebraic fraction \\frac{P}{Q} whose numerator and denominator are polynomials (with Q ≠ 0). Working with rational expressions brings factoring and exponent rules together so you can simplify rates, ratios, and algebraic formulas.

      If you watch the video, listen for why factoring comes before canceling across a fraction bar.

      {{video}}

      ## When a rational expression is undefined

      A rational expression is **undefined** for any variable value that makes its **denominator equal to zero**, because division by zero has no real value. Finding these excluded values tells you which inputs a formula cannot accept.

      Why does only the denominator matter? Having 0 in the *numerator* is completely valid (\\frac{0}{7} = 0), while having 0 in the *denominator* (\\frac{7}{0}) is impossible.

      :::steps Finding excluded values
      1. Set the **denominator equal to 0** (ignore the numerator).
      2. Solve the resulting equation (factoring first if it is quadratic).
      :::

      :::example Find the values that make \\frac{x + 5}{x − 3} and \\frac{x + 1}{x^2 − 9} undefined.
      - For \\frac{x + 5}{x − 3}: set x − 3 = 0 → undefined at **x = 3**. (Notice x = −5 makes the top 0, which equals 0 and is allowed.)
      - For \\frac{x + 1}{x^2 − 9}: factor x^2 − 9 = (x + 3)(x − 3) = 0 → undefined at **x = −3 and x = 3**.
      :::

      {{check:0}}

      {{check:1}}

      ## Dividing polynomials

      **Dividing a polynomial** splits an expression across a divisor—either dividing every term by a constant or monomial, or factoring to cancel a common binomial factor. You use this to find unit costs or solve for a missing side length when you know an area and one dimension.

      Why can you divide term-by-term when dividing by a single term (monomial)? Just as \\frac{18 + 12}{6} = \\frac{18}{6} + \\frac{12}{6}, a single denominator divides **every** term in the numerator. Watch the last term carefully: any nonzero term divided by itself equals **1**, not 0!

      :::example Divide by a constant and by a monomial
      - By a constant: \\frac{12x^2 − 8x + 4}{4} = \\frac{12x^2}{4} − \\frac{8x}{4} + \\frac{4}{4} = **3x^2 − 2x + 1**
      - By a monomial: \\frac{15x^3 + 10x^2 − 5x}{5x} = \\frac{15x^3}{5x} + \\frac{10x^2}{5x} − \\frac{5x}{5x} = **3x^2 + 2x − 1** *(x ≠ 0)*
      :::

      ### Dividing by a binomial factor

      When the denominator has two terms (such as x + 2), you **cannot** split term-by-term. Instead, **factor the numerator** first and cancel the shared binomial factor.

      :::example Divide \\frac{x^2 + 5x + 6}{x + 2} (for x ≠ −2)
      - Factor the numerator: (x + 2)(x + 3)
      - Rewrite and cancel (x + 2): \\frac{(x + 2)(x + 3)}{x + 2} = **x + 3**
      - Check by multiplying back: (x + 2)(x + 3) = x^2 + 5x + 6 ✓
      :::

      {{check:2}}

      {{check:3}}

      ## Simplifying and operating on rational expressions

      **Simplifying a rational expression** reduces an algebraic fraction to lowest terms by factoring both top and bottom and canceling factors they share. **Multiplying and dividing rational expressions** works just like arithmetic fractions—factor every piece first so matching factors cancel before you multiply across.

      > [!warn] Never cancel single added terms!
      > In \\frac{x + 4}{x}, you **cannot** cancel x to get 4. Test x = 2: \\frac{2 + 4}{2} = \\frac{6}{2} = 3, not 4! You may only cancel factors that **multiply** the entire numerator and entire denominator.

      :::example Simplify \\frac{x^2 − 16}{x^2 + 7x + 12} (where defined)
      - Factor numerator (difference of squares): (x + 4)(x − 4)
      - Factor denominator: (x + 4)(x + 3)
      - Cancel the shared factor (x + 4): **\\frac{x − 4}{x + 3}** *(x ≠ −4, −3)*
      :::

      :::example Multiply and divide rational expressions
      - **Multiply:** \\frac{3x}{x − 2} · \\frac{x^2 − 4}{6x^2} = \\frac{3x}{x − 2} · \\frac{(x − 2)(x + 2)}{6x^2}. Cancel (x − 2) and 3x: **\\frac{x + 2}{2x}**
      - **Divide (keep, change, flip):** \\frac{x^2 − 9}{4} ÷ \\frac{x + 3}{8} = \\frac{(x − 3)(x + 3)}{4} · \\frac{8}{x + 3}. Cancel (x + 3) and 4 into 8: 2(x − 3) = **2x − 6**
      :::

      ### Where did this go off track?

      {{check:4}}

      {{check:5}}

      ## Back to the catering cost

      Use term-by-term polynomial division and excluded values to finish the catering formula **\\frac{600 + 25g}{g}** from the opening question.

      {{check:6}}
    `,
    checks: [
      { type: 'fill', skill: ratUndef, stem: 'To find where \\frac{x + 4}{2x − 10} is undefined, set the denominator equal to zero: 2x − 10 = 0. What value of x makes it undefined? x = [[0]]',
        answer: [5], hint: 'Solve 2x − 10 = 0 by adding 10 and dividing by 2.',
        explain: '2x − 10 = 0 → 2x = 10 → **x = 5**.' },
      { type: 'mc', skill: ratUndef, stem: 'For which values of x is \\frac{x − 2}{x^2 − 25} undefined?',
        choices: ['x = 2 only', 'x = 5 only', 'x = 5 and x = −5', 'x = 25 and x = −25'], answer: 2,
        hint: 'Set x^2 − 25 = 0 and factor (or take square roots) to find both values.',
        coach: ['x = 2 makes the numerator zero, which is allowed (0 ÷ (−21) = 0). Check the denominator.', 'Remember that (−5)^2 = 25 as well, so x^2 − 25 = 0 has two solutions.', null, 'Take the square root of 25 rather than using 25 itself.'],
        explain: 'x^2 − 25 = (x + 5)(x − 5) = 0 gives **x = 5 and x = −5**.' },
      { type: 'fill', skill: ratDiv, stem: 'Divide term-by-term: \\frac{12x^3 − 9x^2 + 3x}{3x} = 4x^2 − 3x + [[0]]',
        answer: [1], hint: 'What is 3x divided by 3x?',
        explain: '\\frac{12x^3}{3x} = 4x^2, −\\frac{9x^2}{3x} = −3x, and \\frac{3x}{3x} = **1** (never 0).' },
      { type: 'mc', skill: ratDiv, stem: 'Divide: \\frac{x^2 − 2x − 15}{x − 5} (for x ≠ 5)',
        choices: ['x − 3', 'x + 3', 'x + 10', 'x^2 − 10'], answer: 1,
        hint: 'Factor x^2 − 2x − 15 into two binomials first, then cancel (x − 5).',
        coach: ['Check the signs in the factored numerator: two numbers multiplying to −15 and adding to −2 are −5 and +3.', null, 'Factor the numerator as (x − 5)(x + 3) rather than subtracting 5 from −15.', 'Dividing x^2 by x lowers the power to x, and canceling (x − 5) leaves a binomial.'],
        explain: '\\frac{(x − 5)(x + 3)}{x − 5} = **x + 3**.' },
      { type: 'mc', skill: ratSimp, stem: 'Tessa simplifies \\frac{x + 6}{x + 2} by canceling the x’s to get \\frac{6}{2} = 3. What went wrong?',
        choices: ['Nothing — canceling the x’s gives 3.', 'She should have subtracted 2 from 6 to get 4.', 'You can only cancel multiplied factors, not terms joined by +; \\frac{x + 6}{x + 2} is already simplified.', 'She should have canceled to get x + 3.'], answer: 2,
        hint: 'Plug in x = 2: does \\frac{2 + 6}{2 + 2} equal 3?',
        coach: ['Test x = 2: \\frac{8}{4} = 2, not 3! You cannot cancel added terms across a fraction bar.', 'Neither subtracting nor canceling added terms works; check x = 2.', null, '6 ÷ 2 = 3 does not work when x is added to both numbers. Can anything factor out of x + 6 and x + 2?'],
        explain: 'Only **multiplied factors** cancel. Because x is added to 6 and 2, **\\frac{x + 6}{x + 2}** cannot be reduced further.' },
      { type: 'mc', skill: ratSimp, stem: 'Simplify: \\frac{x^2 − 9}{x^2 + 5x + 6} (for x ≠ −3, −2)',
        choices: ['\\frac{x − 3}{x + 2}', '\\frac{x + 3}{x + 2}', '\\frac{−9}{5x + 6}', '\\frac{x − 3}{x − 2}'], answer: 0,
        hint: 'Factor top as (x + 3)(x − 3) and bottom as (x + 3)(x + 2), then cancel the common factor.',
        coach: [null, 'Wait—(x + 3) is the shared factor that cancels, leaving (x − 3) on top.', 'Never cancel x^2 as an added term! Factor both polynomials first.', 'Check the signs on the denominator x^2 + 5x + 6 = (x + 3)(x + 2).'],
        explain: '\\frac{(x + 3)(x − 3)}{(x + 3)(x + 2)} = **\\frac{x − 3}{x + 2}**.' },
      { type: 'mc', skill: ratDiv, stem: 'Return to the catering cost per guest, \\frac{600 + 25g}{g}. What is the simplified expression, and which value of g makes it undefined?',
        choices: ['625, undefined at g = 1', '\\frac{600}{g} + 25, undefined at g = 0', '600 + 25g, undefined at g = −24', '600g + 25, undefined at g = 0'], answer: 1,
        reflect: 'Using your simplified formula, what does each guest pay if 20 people attend?',
        hint: 'Divide both 600 and 25g by g, and set the denominator g equal to 0.',
        coach: ['You cannot cancel g from only 25g without dividing 600 by g too, and g = 1 gives $625 ÷ 1 = $625.', null, 'Both 600 and 25g are divided by g; g = −24 makes the numerator 0, not the denominator.', '600 ÷ g stays \\frac{600}{g} rather than multiplying by g.'],
        explain: 'Divide each term by g: \\frac{600}{g} + \\frac{25g}{g} = **\\frac{600}{g} + 25**, and setting the denominator g = 0 shows it is **undefined at g = 0**.' }
    ],
    keyPoints: ['A rational expression is undefined wherever its denominator equals 0 (solve denominator = 0).', 'To divide a polynomial by a monomial, divide every term (and remember a ÷ a = 1).', 'Factor numerators and denominators completely before canceling—never cancel single added terms.', 'To divide rational expressions, multiply by the reciprocal of the second fraction.'],
    quiz: [
      { type: 'mc', skill: ratUndef, followUp: true, stem: 'For what value of x is \\frac{x − 7}{4x + 20} undefined?',
        choices: ['x = 7', 'x = −5', 'x = 5', 'x = 0'], answer: 1,
        hint: 'Set the denominator 4x + 20 equal to 0 and solve for x.',
        coach: ['x = 7 makes the numerator 0, which equals 0 and is allowed. Set the denominator to 0.', null, 'Subtracting 20 from 0 gives 4x = −20, so x is negative.', 'At x = 0, the denominator is 20, which is not zero.'],
        explain: '4x + 20 = 0 → 4x = −20 → **x = −5**.' },
      { type: 'mc', skill: ratUndef, stem: 'Which values of x make \\frac{3x}{x^2 + 3x − 10} undefined?',
        choices: ['x = 0 only', 'x = 5 and x = −2', 'x = −5 and x = 2', 'x = −10 and x = 3'], answer: 2,
        hint: 'Factor x^2 + 3x − 10 into (x + 5)(x − 2) and set each factor equal to 0.',
        coach: ['x = 0 makes the numerator 0, not the denominator.', 'Check the signs when solving (x + 5)(x − 2) = 0: x + 5 = 0 gives −5.', null, 'Factor the quadratic denominator first instead of reading off −10 and 3.'],
        explain: '(x + 5)(x − 2) = 0 gives **x = −5 and x = 2**.' },
      { type: 'mc', skill: ratDiv, followUp: true, stem: 'Divide: \\frac{18a^4 − 12a^2 + 6a}{6a} (for a ≠ 0)',
        choices: ['3a^3 − 2a', '3a^3 − 2a + 1', '3a^4 − 2a^2 + 1', '12a^3 − 6a + 1'], answer: 1,
        hint: 'Divide every term by 6a, subtracting 1 from each exponent on a, and watch 6a ÷ 6a.',
        coach: ['Don’t drop the last term: 6a ÷ 6a = 1, not 0.', null, 'Dividing a^4 by a gives a^3 and a^2 by a gives a.', 'Divide coefficients by 6 instead of subtracting 6.'],
        explain: '3a^3 − 2a + 1 because \\frac{6a}{6a} = 1: **3a^3 − 2a + 1**.' },
      { type: 'mc', skill: ratDiv, stem: 'A rectangular solar panel has area x^2 + 9x + 14 and width x + 2. What is its length?',
        choices: ['x + 7', 'x + 12', 'x − 7', 'x + 2'], answer: 0,
        hint: 'Length = Area ÷ Width. Factor x^2 + 9x + 14 and cancel (x + 2).',
        coach: [null, 'Check by multiplying: (x + 2)(x + 12) gives constant 24, not 14.', 'All signs in x^2 + 9x + 14 are positive, so the factor uses + 7.', '(x + 2)(x + 2) gives x^2 + 4x + 4, not x^2 + 9x + 14.'],
        explain: '\\frac{x^2 + 9x + 14}{x + 2} = \\frac{(x + 2)(x + 7)}{x + 2} = **x + 7**.' },
      { type: 'mc', skill: ratSimp, followUp: true, stem: 'Multiply and simplify: \\frac{x + 5}{2x} · \\frac{6x^2}{x^2 − 25} (where defined)',
        choices: ['\\frac{3x}{x + 5}', '\\frac{3}{x − 5}', '\\frac{12x^3}{x − 5}', '\\frac{3x}{x − 5}'], answer: 3,
        hint: 'Factor x^2 − 25 as (x + 5)(x − 5), then cancel (x + 5) and simplify 6x^2 ÷ 2x.',
        coach: ['The (x + 5) factor cancels out, leaving (x − 5) in the denominator.', '6x^2 ÷ 2x leaves 3x in the numerator, not just 3.', 'Divide 6x^2 by 2x rather than multiplying them together.', null],
        explain: '\\frac{x + 5}{2x} · \\frac{6x^2}{(x + 5)(x − 5)} = **\\frac{3x}{x − 5}**.' },
      { type: 'mc', skill: ratSimp, stem: 'Divide and simplify: \\frac{x^2 − 4}{3} ÷ \\frac{x − 2}{9} (for x ≠ 2)',
        choices: ['\\frac{x + 2}{3}', '3x − 6', '3x + 6', '\\frac{x − 2}{27}'], answer: 2,
        hint: 'Flip the second fraction and multiply: \\frac{(x + 2)(x − 2)}{3} · \\frac{9}{x − 2}.',
        coach: ['Remember to flip \\frac{x − 2}{9} to \\frac{9}{x − 2}, so 9 ÷ 3 = 3 goes in the numerator.', 'The (x − 2) factor cancels, leaving (x + 2) multiplied by 3.', null, 'Multiply by the reciprocal of the second fraction rather than multiplying 3 by 9.'],
        explain: '\\frac{(x + 2)(x − 2)}{3} · \\frac{9}{x − 2} = 3(x + 2) = **3x + 6**.' }
    ],
    recall: [
      { type: 'fill', skill: ratUndef, stem: 'For what value of x is \\frac{2x + 1}{3x − 18} undefined? x = [[0]]',
        answer: [6], hint: 'Set the denominator 3x − 18 equal to 0 and solve.',
        explain: '3x − 18 = 0 → 3x = 18 → **x = 6**.' },
      { type: 'mc', skill: ratUndef, stem: 'Which values make \\frac{x + 4}{x^2 − 49} undefined?',
        choices: ['x = −4 only', 'x = 7 and x = −7', 'x = 7 only', 'x = 49 and x = −49'], answer: 1,
        hint: 'Set x^2 − 49 = 0 and solve.',
        coach: ['x = −4 makes the numerator 0, which is fine. Set the denominator x^2 − 49 = 0.', null, 'Both 7 and −7 square to 49, so both make the denominator zero.', 'Take the square root of 49 rather than using 49.'],
        explain: 'x^2 − 49 = (x + 7)(x − 7) = 0 → **x = 7 and x = −7**.' },
      { type: 'mc', skill: ratDiv, stem: 'Divide: \\frac{20m^3 − 15m^2 + 5m}{5m} (for m ≠ 0)',
        choices: ['4m^2 − 3m', '4m^3 − 3m^2 + 1', '4m^2 − 3m + 1', '15m^2 − 10m + 1'], answer: 2,
        hint: 'Divide each of the three terms by 5m, and remember 5m ÷ 5m = 1.',
        coach: ['Include + 1 from 5m ÷ 5m.', 'Subtract 1 from the exponents of m^3 and m^2 when dividing by m.', null, 'Divide each coefficient by 5 instead of subtracting 5.'],
        explain: '4m^2 − 3m + 1 because \\frac{5m}{5m} = 1: **4m^2 − 3m + 1**.' },
      { type: 'mc', skill: ratDiv, stem: 'Simplify by factoring the numerator: \\frac{x^2 + 2x − 24}{x − 4} (for x ≠ 4)',
        choices: ['x + 6', 'x − 6', 'x + 20', 'x − 20'], answer: 0,
        hint: 'Factor x^2 + 2x − 24 into (x − 4)(x + 6) and cancel (x − 4).',
        coach: [null, 'Check the product: (x − 4)(x − 6) gives +24, not −24.', 'Factor the quadratic numerator instead of combining −24 and −4.', 'Factor first: find two numbers multiplying to −24 and adding to +2.'],
        explain: '\\frac{(x − 4)(x + 6)}{x − 4} = **x + 6**.' },
      { type: 'mc', skill: ratSimp, stem: 'Simplify: \\frac{x^2 − 36}{x^2 + 8x + 12} (where defined)',
        choices: ['\\frac{x + 6}{x + 2}', '\\frac{−36}{8x + 12}', '\\frac{x − 6}{x − 2}', '\\frac{x − 6}{x + 2}'], answer: 3,
        hint: 'Factor numerator as (x + 6)(x − 6) and denominator as (x + 6)(x + 2).',
        coach: ['(x + 6) cancels out, leaving (x − 6) in the numerator.', 'Never cancel added x^2 terms; factor top and bottom first.', 'Check the signs in x^2 + 8x + 12 = (x + 6)(x + 2).', null],
        explain: '\\frac{(x + 6)(x − 6)}{(x + 6)(x + 2)} = **\\frac{x − 6}{x + 2}**.' },
      { type: 'mc', skill: ratSimp, stem: 'Divide and simplify: \\frac{4x}{x + 3} ÷ \\frac{8x^2}{x^2 − 9} (where defined)',
        choices: ['\\frac{x − 3}{2x}', '\\frac{2x}{x − 3}', '\\frac{x + 3}{2x}', '\\frac{32x^3}{x − 3}'], answer: 0,
        hint: 'Multiply by the reciprocal: \\frac{4x}{x + 3} · \\frac{(x − 3)(x + 3)}{8x^2}, then cancel common factors.',
        coach: [null, 'Check which piece stays on top and which stays on bottom: 4x ÷ 8x^2 leaves 2x in the denominator.', 'x^2 − 9 = (x − 3)(x + 3); the (x + 3) cancels, leaving (x − 3).', 'Multiply by the reciprocal of the second fraction instead of multiplying the fractions as written.'],
        explain: '\\frac{4x}{x + 3} · \\frac{(x − 3)(x + 3)}{8x^2} = **\\frac{x − 3}{2x}**.' }
    ]
  });
})();
