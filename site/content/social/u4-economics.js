/* Social Studies Unit 4: Economics
   Public-domain primary source: Adam Smith, An Inquiry into the Nature and Causes of the
   Wealth of Nations (1776), Book I, Chapter II. All local civic records, market schedules,
   budgets, loan quotes, and trade tables are original practice data (invented). */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ======================================================================
     SHARED FIGURES, TABLES, AND PRACTICE RECORDS FOR UNIT 4
     ====================================================================== */

  // Lesson 1: ss-econ-basics
  const openingShiftNote = `**Practice household decision (invented):** On Saturday, Elena can either work an 8-hour overtime warehouse shift paying **$180 after taxes** or attend a **tuition-free community-college welding workshop** that meets only that Saturday and qualifies her for a **$4/hour raise** starting next month. She cannot attend both.`;

  const marketRecordsPair = `**Practice market records (invented): Oakridge Farmers Market Strawberries**

*Record 1 — Grower cost log (Oakridge Berry Farm):* "At **$4 per crate**, picking and transport barely cover worker pay, so we bring only **300 crates**. At **$8 per crate**, overtime picking pays off, so we bring **700 crates**."

*Record 2 — Shopper survey (Oakridge Market Board):* "At **$4 per crate**, households buy extra crates for jam (**700 crates demanded**). At **$8 per crate**, many shoppers switch to apples or blueberries (**300 crates demanded**)."`;

  const strawberryGraph = F.fig(F.graph({
    xmin: 0, xmax: 10, ymin: 0, ymax: 12,
    size: 320, height: 300, xtick: 2, ytick: 2,
    label: 'Practice supply and demand graph for Oakridge strawberries showing Demand (y = 11 - x) and Supply (y = x + 1) intersecting at equilibrium (5, 6)',
    curves: [
      { f: function (x) { return 11 - x; }, t0: 1, t1: 9, color: '#2563eb', label: 'Demand', lx: 7.5, ly: 2.2 },
      { f: function (x) { return x + 1; }, t0: 1, t1: 9, color: '#ea580c', label: 'Supply', lx: 7.4, ly: 9.8 }
    ],
    points: [
      { x: 5, y: 6, label: 'Equilibrium (5, $6)', dx: 10, dy: 4, color: '#15803d', r: 6 },
      { x: 3, y: 8, color: '#2563eb', r: 4 },
      { x: 7, y: 8, color: '#ea580c', r: 4 }
    ],
    extra: function (X, Y) {
      return '<line x1="' + X(0) + '" y1="' + Y(6) + '" x2="' + X(5) + '" y2="' + Y(6) + '" stroke="#15803d" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        '<line x1="' + X(5) + '" y1="' + Y(0) + '" x2="' + X(5) + '" y2="' + Y(6) + '" stroke="#15803d" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        '<line x1="' + X(3) + '" y1="' + Y(8) + '" x2="' + X(7) + '" y2="' + Y(8) + '" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/>' +
        '<text x="' + X(5) + '" y="' + (Y(8) - 6) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="#475569">Surplus = 4</text>' +
        '<text x="' + X(1.8) + '" y="' + Y(11.3) + '" font-size="10.5" font-weight="700" fill="#1b2533">Price ($)</text>' +
        '<text x="' + X(7.2) + '" y="' + Y(0.5) + '" font-size="10.5" font-weight="700" fill="#1b2533">Crates (hundreds)</text>';
    }
  }), 'Practice data (invented): Supply and demand for Oakridge strawberries. Horizontal axis (<em>x</em>) = hundreds of crates; vertical axis (<em>y</em>) = price in dollars. Equilibrium sits at <strong>5 hundred crates (500)</strong> and <strong>$6 per crate</strong>.');

  const strawberryTable = `**Practice schedule (invented): Oakridge Strawberries**

| Price per crate ($) | Quantity demanded (hundreds) | Quantity supplied (hundreds) | Market result |
|---:|---:|---:|---|
| $4 | 7 (700 crates) | 3 (300 crates) | Shortage of 400 crates |
| $6 | 5 (500 crates) | 5 (500 crates) | Equilibrium (balanced) |
| $8 | 3 (300 crates) | 7 (700 crates) | Surplus of 400 crates |`;

  const strawberryFullContext = strawberryGraph + '\n\n' + strawberryTable;

  // Lesson 2: ss-markets
  const openingRepairNote = `**Practice civic and business profile (invented):** Maya runs a small auto-repair shop in Riverton. She chooses her shop's repair rates and weekend hours without government approval, yet she must follow state brake-safety rules, pay at least the state minimum wage, and buy electricity from Riverton Power—the city's sole regulated electric utility.`;

  const adamSmithQuote = `*From An Inquiry into the Nature and Causes of the Wealth of Nations, Book I, Chapter II (1776), by Scottish economist Adam Smith:*

> "It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest. We address ourselves, not to their humanity but to their self-love, and never talk to them of our own necessities but of their advantages."`;

  const systemsTable = `**Comparing Four Economic Systems**

| System | Who owns resources? | Who sets prices and output? | Key trade-off |
|---|---|---|---|
| **Traditional** | Families and communities | Custom, heritage, and past practice | High stability, but slow to adapt or grow |
| **Command** | The central government | Government planners set quotas and prices | Can mobilize quickly, but often causes shortages or surpluses |
| **Market** | Private individuals and firms | Supply, demand, and competition | Strong innovation and choice, but uneven protection against monopoly |
| **Mixed** | Private owners plus public agencies | Mostly markets, with laws, taxes, and public services | Balances private initiative with consumer and safety protections |`;

  const businessCycleFig = F.fig(F.lineChart({
    title: 'Practice Data (Invented): Millbrook Region Real GDP Index (2018–2024)',
    labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    values: [100, 108, 114, 104, 102, 109, 118],
    ymin: 95, ymax: 122, ystep: 5,
    ylabel: 'Real GDP Index (2018 = 100)', xlabel: 'Year',
    colorTrend: true, steepest: 2,
    notes: [
      { i: 1, text: 'Peak (114)', dx: 18, dy: -10, anchor: 'start', color: '#1b2533' },
      { i: 2, text: 'Recession', dx: -6, dy: 14, anchor: 'end', color: '#ea580c' },
      { i: 4, text: 'Trough (102)', dx: 0, dy: 16, anchor: 'middle', color: '#1b2533' },
      { i: 5, text: 'Recovery', dx: 12, dy: 12, anchor: 'start', color: '#15803d' }
    ]
  }), 'Practice data (invented): Real GDP index values are 100 (2018), 108 (2019), 114 (2020 peak), 104 (2021), 102 (2022 trough), 109 (2023), and 118 (2024). Green lines show expansion; orange lines show contraction.');

  // Lesson 3: ss-gov-econ
  const openingInflationNote = `**Practice policy briefing (invented):** Inflation has climbed to 6% over the past year, pushing up grocery and rent costs. Two proposals appear in the news: **Proposal A** cuts $40 billion in federal highway and building projects, while **Proposal B** raises the benchmark interest rate banks pay to borrow reserves.`;

  const practiceBudgetPie = F.fig(F.pieChart({
    title: 'Practice Federal-Style Budget Outlays ($500 Billion Total)',
    slices: [
      { label: 'Social & health programs', pct: 48 },
      { label: 'Defense & security', pct: 18 },
      { label: 'Interest on national debt', pct: 14 },
      { label: 'Education & infrastructure', pct: 12 },
      { label: 'Other public services', pct: 8 }
    ]
  }), 'Practice data (invented): Total Year 1 outlays equal $500 billion—48% social and health, 18% defense, 14% debt interest, 12% education and infrastructure, and 8% other services.');

  const practiceBudgetTable = `**Practice Civic Budget Ledger (Invented): Year 1 vs. Year 2 ($ Billions)**

| Budget item | Year 1 | Year 2 |
|---|---:|---:|
| Total tax revenue | $440 billion | $460 billion |
| Total government spending | $500 billion | $490 billion |
| Annual deficit (Spending − Revenue) | $60 billion | $30 billion |
| Cumulative debt at start of year | $1,200 billion | $1,260 billion |
| Cumulative debt at end of year | $1,260 billion | $1,290 billion |`;

  const practiceBudgetBlock = practiceBudgetPie + '\n\n' + practiceBudgetTable;

  // Lesson 4: ss-personal-finance
  const carLoanChart = F.fig(F.compareBars({
    title: 'Practice Loan Comparison (Invented): Total Interest on a $6,000 Used Car',
    max: 2000, labelWidth: 165,
    rows: [
      { label: 'Credit Union (7%, 36 mo)', value: 669, color: '#15803d', text: '$669 interest' },
      { label: 'Credit Union (6.5%, 48 mo)', value: 830, color: '#2563eb', text: '$830 interest' },
      { label: 'Finance Co. (18%, 36 mo)', value: 1809, color: '#ea580c', text: '$1,809 interest' }
    ]
  }), 'Practice data (invented): Total interest paid on a $6,000 principal—$669 at 7% for 36 months, $830 at 6.5% for 48 months, and $1,809 at 18% for 36 months.');

  const carLoanTable = `**Practice Loan Quotes (Invented): Borrowing $6,000 Principal**

| Option | APR | Term | Monthly payment | Total repaid | Total interest |
|---|---:|---:|---:|---:|---:|
| Option 1: Credit Union A | 7.0% | 36 months | $185 | $6,669 | $669 |
| Option 2: Credit Union B | 6.5% | 48 months | $142 | $6,830 | $830 |
| Option 3: Finance Co. | 18.0% | 36 months | $217 | $7,809 | $1,809 |`;

  const carLoanComparison = carLoanChart + '\n\n' + carLoanTable;

  // Lesson 5: ss-trade
  const oakridgeTariffScenario = `**Practice civic hearing record (invented): Oakridge Chair Tariff Proposal**

A U.S. dining-chair maker in Oakridge employs 300 workers and asks Congress for a **25% tariff** on imported chairs. Supporters estimate the tariff would save 240 factory jobs in Oakridge. Meanwhile, a retail association estimates imported and domestic chairs would cost households **$40 more per chair**, and local soybean farmers warn that foreign trading partners may place **retaliatory tariffs** on U.S. soybean exports.`;

  const compAdvTable = `**Practice Production Table (Invented): Output per 100 Worker-Hours**

| Country | Bushels of wheat (if all hours go to wheat) | Winter jackets (if all hours go to jackets) | Opportunity cost of 1 jacket |
|---|---:|---:|---|
| **Country North** | 200 bushels | 100 jackets | 2 bushels of wheat given up |
| **Country South** | 120 bushels | 30 jackets | 4 bushels of wheat given up |`;

  const tradeChart = F.fig(F.compareBars({
    title: 'Practice Trade Data (Invented): Country A Merchandise Trade, 2024 ($ Billions)',
    max: 200, labelWidth: 155,
    rows: [
      { label: 'Machinery Exports', value: 140, color: '#2563eb', text: '$140B' },
      { label: 'Farm Exports', value: 95, color: '#15803d', text: '$95B' },
      { label: 'Electronics Imports', value: 180, color: '#ea580c', text: '$180B' },
      { label: 'Apparel Imports', value: 120, color: '#9333ea', text: '$120B' }
    ]
  }), 'Practice data (invented): Country A 2024 merchandise totals—exports are $140B machinery + $95B farm products ($235B total); imports are $180B electronics + $120B apparel ($300B total).');

  const tradeHistoryTable = `**Practice Trade Ledger (Invented): Country A Goods Trade ($ Billions)**

| Year | Total Exports ($B) | Total Imports ($B) | Balance of Trade ($B) |
|---|---:|---:|---:|
| 2022 | $260 | $240 | +$20B (Surplus) |
| 2023 | $245 | $270 | −$25B (Deficit) |
| 2024 | $235 | $300 | −$65B (Deficit) |`;

  const tradeDataBlock = tradeChart + '\n\n' + tradeHistoryTable;

  /* ======================================================================
     LESSON 1: ss-econ-basics — Scarcity, Choices, and Supply and Demand (20m)
     ====================================================================== */
  const sEbChoice = 'Analyze scarcity, factors of production, and opportunity cost';
  const sEbDemandSupply = 'Explain how supply, demand, and incentives shape prices';
  const sEbEquilibrium = 'Read equilibrium, surpluses, and shortages on a graph';

  L({
    id: 'ss-econ-basics',
    guided: true,
    objectives: [
      'Classify the four factors of production and explain how scarcity forces trade-offs and opportunity costs',
      'Predict how incentives and changes in price affect quantity supplied and quantity demanded',
      'Locate equilibrium price and calculate surpluses or shortages on a supply-and-demand graph and schedule'
    ],
    examples: {
      [sEbChoice]: 'Scarcity, resources, and opportunity cost',
      [sEbDemandSupply]: 'Supply, demand, and price signals',
      [sEbEquilibrium]: 'Equilibrium, surpluses, and shortages'
    },
    body: `
      **Quick check** · A community kitchen has **$120** in its weekly produce budget, and crates of apples cost **$15** each. At most, how many whole crates can the kitchen buy?

      :::solution Check your answer
      **8 crates** ($120 ÷ $15 = 8). Because the budget is limited, every dollar spent on apples cannot be spent on milk or bread—a practical example of scarcity.
      :::

      Economics starts with everyday trade-offs, not complicated equations. Read this Saturday decision and predict the answer before looking below:

      > ${openingShiftNote}

      If Elena takes the **$180 shift**, what is her **opportunity cost**—the $180 she earns, or the welding workshop and future $4/hour raise she gives up?

      :::solution Check your prediction
      Her opportunity cost is **the welding workshop (and the $4/hour raise it unlocks)**—the best alternative she gave up. Keep that rule in mind as you build the full toolkit below.
      :::

      ## Scarcity, resources, and opportunity cost

      **Scarcity** means human wants are unlimited while the time, money, and resources available to satisfy them are limited. Because no person, business, or government can produce everything at once, every choice involves a **trade-off**—giving up one option to get another. Your **opportunity cost** is the value of the **single best alternative you give up** when making a choice.

      Why focus on the four **factors of production**—the building blocks used to make goods and services? Identifying what is scarce helps businesses and communities see where bottlenecks happen:

      | Factor of production | Meaning | Everyday example |
      |---|---|---|
      | **Land** (natural resources) | Raw gifts of nature before processing | Farmland, timber, river water, crude oil |
      | **Labor** | Human physical and mental work | Bakers, nurses, truck drivers, teachers |
      | **Capital** | Human-made tools, machines, and buildings used to produce other goods | Delivery vans, commercial ovens, factory robots |
      | **Entrepreneurship** | Risk-taking and organizing the other three factors into a business | A founder launching a neighborhood repair app |

      > [!warn] Two classic GED traps
      > 1. **Money is not physical capital.** Economists call ovens, tools, and software **capital**, whereas cash in a register is financial money used to buy those tools.
      > 2. **Opportunity cost is what you missed, not what you picked.** If a town spends $2 million on a new fire truck instead of repaving Oak Street, the opportunity cost is **the un-paved Oak Street**, not the $2 million fire truck.

      ### Microeconomics versus macroeconomics

      Economists organize questions at two scales: **microeconomics** studies individual choices by households, workers, and single businesses (such as how one berry farm sets crate prices or how Elena chooses between a shift and a workshop), whereas **macroeconomics** examines the *entire* national or global economy at once—tracking national unemployment rates, inflation, GDP growth, federal tax policy, and interest rates.

      {{check:0}}

      {{check:1}}

      {{check:5}}

      ## Supply, demand, and price signals

      An **incentive** is a reward or cost—such as a lower price, a bonus, or a tax—that motivates buyers or sellers to change their behavior. In a market, two opposing rules show how price acts as an incentive:

      - **Law of demand:** Holding other factors steady, when a good's price **rises**, buyers purchase a **smaller** quantity; when price **falls**, buyers purchase a **larger** quantity.
      - **Law of supply:** Holding other factors steady, when a good's price **rises**, sellers offer a **larger** quantity because higher prices help cover higher production costs; when price **falls**, sellers offer a **smaller** quantity.

      Why read both sides together? Comparing buyer surveys with grower cost logs shows why one price rarely pleases everyone at first:

      ${marketRecordsPair}

      If you watch the video, listen for the difference between moving along a curve when price changes and shifting the entire curve when an outside factor—such as income or weather—changes.

      {{video}}

      :::example Reading both market records together
      In Record 1, raising price from $4 to $8 gives Oakridge Berry Farm an incentive to pay overtime pickers and boost supply from 300 to 700 crates (**law of supply**). In Record 2, $8 pushes shoppers toward cheaper fruit, cutting demand from 700 to 300 crates (**law of demand**). Neither record alone tells us the market-clearing price—we must plot both together.
      :::

      {{check:2}}

      ## Equilibrium, surpluses, and shortages

      **Equilibrium** is the price where quantity supplied equals quantity demanded, leaving neither unsold piles nor empty shelves. When price sits **above** equilibrium, sellers bring more than buyers want, creating a **surplus** that pushes prices **down** as sellers discount leftover goods. When price sits **below** equilibrium, buyers want more than sellers offer, creating a **shortage** that pushes prices **up**.

      ${strawberryFullContext}

      :::steps Finding equilibrium, surplus, or shortage on a graph
      1. **Check the axes first.** Here the horizontal axis shows quantity in **hundreds of crates** and the vertical axis shows **price in dollars**.
      2. **Find where the two lines cross.** Demand (blue, sloping down) and Supply (orange, sloping up) cross at **(5, $6)**—so equilibrium is **500 crates** at **$6 per crate**.
      3. **Read horizontally at any other price.** At **$8**, Demand is at 3 (300 crates) while Supply is at 7 (700 crates). Because Supply exceeds Demand by 7 − 3 = **4 hundred crates**, there is a **surplus of 400 crates**, pressuring sellers to cut prices toward $6.
      :::

      {{check:3}}

      ## Back to the Saturday shift decision

      > ${openingShiftNote}

      Limited time forces the trade-off, competing **incentives** ($180 cash now vs. a future $4/hour raise) pull Elena in opposite directions, and **opportunity cost** names what she gives up.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sEbChoice,
        stem: 'Drag each resource from a neighborhood bakery into the correct **factor of production**.',
        items: [
          'A commercial deck oven used to bake bread',
          'A baker kneading dough during the morning shift',
          'Fresh spring water drawn from the county aquifer',
          'The owner risking savings to open the storefront'
        ],
        targets: [
          { label: 'Land (natural resource)', answer: [2] },
          { label: 'Labor', answer: [1] },
          { label: 'Capital', answer: [0] },
          { label: 'Entrepreneurship', answer: [3] }
        ],
        hint: 'Ask which item comes from nature, which is human effort, which is a human-made tool, and which organizes the risk.',
        explain: 'Spring water is a natural resource (**land**), the baker\'s work is **labor**, the oven is human-made equipment (**capital**), and organizing and risking savings to launch the business is **entrepreneurship**.'
      },
      {
        type: 'mc', skill: sEbChoice,
        stimulus: 'A city council has $3 million left in its annual parks fund. It can either build a new community swimming pool or renovate four neighborhood basketball courts, but not both. The council votes to build the swimming pool.',
        stem: 'A resident says, *"The opportunity cost of the swimming pool is the $3 million spent on building it."* Why is that resident mistaken?',
        choices: [
          'Opportunity cost applies only to private businesses, not city councils.',
          'Opportunity cost is the renovated basketball courts that were given up, not the chosen pool itself.',
          'The swimming pool had no opportunity cost because the city already owned the $3 million.',
          'The opportunity cost is zero unless the pool loses money next summer.'
        ],
        answer: 1,
        hint: 'Remember: opportunity cost measures the next-best option you had to pass up.',
        coach: [
          'Scarcity affects households, businesses, and governments alike.',
          null,
          'Spending the $3 million on the pool meant the city could no longer renovate the courts—that lost option is the cost.',
          'Opportunity cost happens at the moment a trade-off is made, regardless of future profits.'
        ],
        explain: 'Opportunity cost is always the **best alternative foregone**—here, the four renovated basketball courts—not the item chosen or the cash price tag by itself.'
      },
      {
        type: 'dropdown', skill: sEbDemandSupply, stimulus: marketRecordsPair, contextInLesson: true,
        stem: 'Based on the Oakridge market records, when the crate price rises from $4 to $8, shoppers buy fewer crates because of the [[0]], while the farm brings more crates because of the [[1]].',
        blanks: [
          { options: ['law of demand', 'law of supply', 'equilibrium point'], answer: 0 },
          { options: ['law of demand', 'law of supply', 'shortage rule'], answer: 1 }
        ],
        hint: 'Match shopper behavior (buying less at higher prices) and seller behavior (producing more at higher prices) to the two laws.',
        explain: 'Higher prices give buyers an incentive to buy less (**law of demand**) and sellers an incentive to supply more (**law of supply**).'
      },
      {
        type: 'fill', skill: sEbEquilibrium, stimulus: strawberryFullContext, contextInLesson: true,
        stem: 'At a price of **$4 per crate**, buyers demand 7 hundred crates while growers supply 3 hundred crates. How many **hundred crates** is the resulting shortage?',
        suffix: 'hundred crates',
        answer: [4],
        hint: 'Subtract quantity supplied from quantity demanded at $4.',
        explain: 'At $4, quantity demanded (7 hundred) minus quantity supplied (3 hundred) equals a **shortage of 4 hundred crates** (400 crates).'
      },
      {
        type: 'mc', skill: sEbChoice, stimulus: openingShiftNote, contextInLesson: true,
        stem: 'Suppose Elena chooses to attend the **welding workshop** instead of working Saturday\'s warehouse shift. What is her opportunity cost?',
        choices: [
          'The $4/hour raise she hopes to earn next month',
          'The tuition cost of the welding workshop',
          'Both the $180 wages and the welding workshop together',
          'The $180 after-tax wages she gave up by skipping the shift'
        ],
        answer: 3,
        hint: 'Ask which benefit Elena gave up when she walked into the workshop.',
        coach: [
          'The $4/hour raise is the benefit of her chosen option, not what she gave up.',
          'The scenario states the workshop is tuition-free.',
          'She attends the workshop, so she does not give it up.',
          null
        ],
        explain: 'By choosing the welding workshop, Elena gives up the **$180 after-tax wages** she would have earned on the Saturday shift. That lost alternative is her opportunity cost.'
      },
      {
        type: 'drag', skill: sEbChoice,
        stem: 'Sort each economic question into **Microeconomics** (individual households, workers, or markets) or **Macroeconomics** (economy-wide totals and national policy).',
        items: [
          'Why did Oakridge Berry Farm lower its strawberry price from $8 to $6?',
          'How did a 1% increase in national interest rates affect U.S. unemployment and inflation?',
          'Should Elena work Saturday overtime or attend a welding workshop?',
          'Why did national GDP shrink during the 2008–2009 recession?'
        ],
        targets: [
          { label: 'Microeconomics', answer: [0, 2] },
          { label: 'Macroeconomics', answer: [1, 3] }
        ],
        hint: 'Ask whether each question looks at one person/firm/local market or the entire national economy.',
        explain: 'A single farm\'s crate price and one worker\'s Saturday decision belong to **microeconomics**; national interest rates, unemployment, inflation, and GDP belong to **macroeconomics**.'
      }
    ],
    keyPoints: [
      'Scarcity forces trade-offs; opportunity cost is the value of the best alternative given up, not the option chosen.',
      'Microeconomics analyzes individual households, workers, and firms, whereas macroeconomics analyzes economy-wide GDP, inflation, and unemployment.',
      'The four factors of production are land (natural resources), labor (human effort), capital (human-made tools/machines), and entrepreneurship.',
      'Price rises reduce quantity demanded (law of demand) and increase quantity supplied (law of supply).',
      'At equilibrium, quantity supplied equals quantity demanded; prices above equilibrium create a surplus (pushing prices down), and prices below equilibrium create a shortage (pushing prices up).'
    ],
    quiz: [
      {
        type: 'mc', skill: sEbChoice, followUp: true,
        stimulus: 'A neighborhood print shop owns three industrial laser printers, employs two full-time graphic designers, rents space in a strip mall, and uses electricity generated from natural gas. The owner spent her own savings to coordinate the business.',
        stem: 'Which item from the print shop is an example of **capital** as a factor of production?',
        choices: [
          'The two full-time graphic designers',
          'The natural gas burned to generate electricity',
          'The three industrial laser printers',
          'The owner\'s risk-taking to launch the shop'
        ],
        answer: 2,
        hint: 'Look for the human-made equipment used to produce goods or services.',
        coach: [
          'Designers provide human effort, which is labor.',
          'Natural gas is a raw resource from nature, which is land.',
          null,
          'Launching and organizing the business is entrepreneurship.'
        ],
        explain: 'Industrial laser printers are **human-made tools/equipment** used to produce print goods, making them **capital**.'
      },
      {
        type: 'mc', skill: sEbDemandSupply, followUp: true,
        stimulus: 'Practice city survey (invented): In Millbrook, a severe hailstorm destroys half of the local peach crop in June. At the same time, summer demand for fresh peaches remains high.',
        prediction: 'Before checking the choices, predict whether the hailstorm shifts supply or demand, and what happens to peach prices.',
        predictionHint: 'Does hail change how much farmers can grow (supply) or how much shoppers like peaches (demand)?',
        stem: 'Which outcome best describes what happens in Millbrook\'s peach market after the hailstorm?',
        choices: [
          'Supply decreases, pushing the equilibrium price of peaches up.',
          'Demand increases, pushing the equilibrium price of peaches down.',
          'Supply increases because farmers charge more per bushel.',
          'Equilibrium price falls because fewer peaches are available to buy.'
        ],
        answer: 0,
        hint: 'Less crop available at every price means a smaller supply meeting the same demand.',
        coach: [
          null,
          'Shopper preferences did not change; the crop available to sell shrank.',
          'Hail destroyed half the crop, so total supply fell rather than rose.',
          'When goods become scarcer while demand stays steady, competition among buyers pushes prices up.'
        ],
        explain: 'The hailstorm cuts **supply** at every price. With fewer peaches available and demand unchanged, the equilibrium price **rises**.'
      },
      {
        type: 'fill', skill: sEbEquilibrium, followUp: true,
        stimulus: `**Practice market schedule (invented): Riverton Winter Gloves**\n\n| Price per pair ($) | Quantity demanded (pairs) | Quantity supplied (pairs) |\n|---:|---:|---:|\n| $15 | 600 | 200 |\n| $20 | 500 | 350 |\n| $25 | 400 | 400 |\n| $30 | 250 | 550 |`,
        stem: 'Based on the schedule, what is the **equilibrium price** for a pair of winter gloves in Riverton?',
        prefix: '$',
        answer: [25],
        hint: 'Find the row where quantity demanded equals quantity supplied.',
        explain: 'At **$25 per pair**, buyers want 400 pairs and sellers offer 400 pairs, so quantity demanded equals quantity supplied.'
      },
      {
        type: 'mc', skill: sEbEquilibrium,
        stimulus: `**Practice market schedule (invented): Riverton Winter Gloves**\n\n| Price per pair ($) | Quantity demanded (pairs) | Quantity supplied (pairs) |\n|---:|---:|---:|\n| $15 | 600 | 200 |\n| $20 | 500 | 350 |\n| $25 | 400 | 400 |\n| $30 | 250 | 550 |`,
        stem: 'If stores initially set the price at **$30 per pair**, what happens next in a competitive market?',
        choices: [
          'A shortage of 300 pairs pushes prices above $30.',
          'A surplus of 300 pairs pushes prices down toward $25.',
          'Stores sell all 550 pairs immediately and order more at $30.',
          'Buyers increase their demand until 550 pairs are sold at $30.'
        ],
        answer: 1,
        hint: 'Compare quantity supplied (550) and quantity demanded (250) at $30.',
        coach: [
          'At $30, sellers bring more than buyers want—that is a surplus, not a shortage.',
          null,
          'Buyers only want 250 pairs at $30, leaving 300 pairs unsold.',
          'Higher prices do not raise buyers\' quantity demanded.'
        ],
        explain: 'At $30, quantity supplied (550) exceeds quantity demanded (250) by **300 pairs**—a **surplus**. Unsold inventory encourages stores to lower prices toward the $25 equilibrium.'
      },
      {
        type: 'dropdown', skill: sEbChoice,
        stem: 'Maya has 3 hours free on Sunday evening. Her top two options are tutoring a neighbor for $60 or catching up on sleep before a Monday shift. If she chooses to sleep, the **$60 tutoring income** she passed up is her [[0]], and having only 3 free hours illustrates [[1]].',
        blanks: [
          { options: ['opportunity cost', 'capital investment', 'equilibrium price'], answer: 0 },
          { options: ['a surplus', 'scarcity of time', 'the law of supply'], answer: 1 }
        ],
        hint: 'Match the foregone income to the cost of the next-best alternative and the 3-hour limit to limited resources.',
        explain: 'Limited hours show **scarcity**, and the **$60** she gave up by choosing sleep is her **opportunity cost**.'
      },
      {
        type: 'drag', skill: sEbDemandSupply,
        stem: 'Sort each market situation into whether it pushes prices **up** or **down**.',
        items: [
          'Stores have 200 unsold coats left in March (surplus)',
          'Concert tickets sell out while hundreds wait outside (shortage)',
          'A sudden freeze ruins regional orange groves while juice demand stays steady',
          'A bumper harvest floods local markets with tomatoes'
        ],
        targets: [
          { label: 'Pushes price up', answer: [1, 2] },
          { label: 'Pushes price down', answer: [0, 3] }
        ],
        hint: 'Shortages and supply drops create upward pressure on price; surpluses and bumper harvests create downward pressure.',
        explain: 'A ticket **shortage** and a **reduced orange supply** make goods scarcer relative to demand, pushing prices **up**. Unsold coats (**surplus**) and a **bumper harvest** leave extra supply, pushing prices **down**.'
      },
      {
        type: 'mc', skill: sEbChoice,
        stem: 'Which study topic belongs clearly to **macroeconomics** rather than microeconomics?',
        choices: [
          'Why a single bakery switched from butter to canola oil after butter prices rose',
          'How a national rise in inflation and interest rates affects overall U.S. consumer spending and GDP',
          'How one family budgets $400 per month for groceries',
          'Whether a local coffee shop should stay open until 9 p.m.'
        ],
        answer: 1,
        hint: 'Macroeconomics looks at national totals (inflation, GDP, economy-wide spending), not a single household or shop.',
        coach: [
          'One bakery adjusting ingredients is microeconomics.',
          null,
          'One family\'s budget is microeconomics.',
          'One coffee shop\'s hours is a microeconomic business choice.'
        ],
        explain: 'Tracking **nationwide inflation, interest rates, total consumer spending, and GDP** is the core focus of **macroeconomics**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sEbChoice,
        stimulus: 'A state highway agency receives $50 million in new funding. It can either widen Route 12 or rebuild three rural bridges, and chooses to widen Route 12.',
        hint: 'Identify the next-best project the agency had to give up.',
        stem: 'What is the agency\'s opportunity cost of widening Route 12?',
        choices: [
          'The three rural bridges that were not rebuilt',
          'The $50 million paid to paving contractors',
          'The wider lanes added to Route 12',
          'The fuel taxes collected from drivers'
        ],
        answer: 0,
        coach: [null, 'Dollar cost is only part of the trade-off; opportunity cost names the best alternative foregone.', 'Wider lanes are the benefit chosen, not what was given up.', 'Fuel taxes were the source of revenue, not the alternative project passed up.'],
        explain: 'The opportunity cost is the **best alternative given up**—rebuilding the three rural bridges.'
      },
      {
        type: 'mc', skill: sEbChoice,
        stimulus: 'A solar-panel installer buys two new lifting cranes, hires four certified electricians, leases a warehouse lot, and uses sunlight to test panels.',
        hint: 'Look for the resource made by humans to help produce a service.',
        stem: 'Which item is **labor** and which is **capital**?',
        choices: [
          'Sunlight is labor; the warehouse lot is capital.',
          'The lifting cranes are labor; the electricians are capital.',
          'The electricians are labor; the lifting cranes are capital.',
          'The electricians are entrepreneurship; sunlight is capital.'
        ],
        answer: 2,
        coach: ['Sunlight is a natural resource (land), not human labor.', 'You reversed them: cranes are machines, while electricians provide human work.', null, 'Certified workers hired for wages represent labor, not entrepreneurship.'],
        explain: 'Human workers (electricians) provide **labor**, while human-made machines (lifting cranes) are **capital**.'
      },
      {
        type: 'mc', skill: sEbDemandSupply,
        stimulus: 'Practice transit note (invented): After gasoline prices double, commuter rail pass sales jump by 28% even though train ticket prices did not change.',
        hint: 'Ask what role higher gas prices played for commuters choosing how to travel.',
        stem: 'In economic terms, why did commuter rail pass sales increase?',
        choices: [
          'Higher gas prices created a financial incentive for drivers to switch to rail.',
          'The law of supply forced commuters to buy more train passes.',
          'A rail ticket shortage forced ticket prices down.',
          'Railroads decreased their supply of train cars.'
        ],
        answer: 0,
        coach: [null, 'The law of supply describes seller behavior when prices change, not commuters choosing a substitute.', 'A shortage pushes prices up, not down, and train prices stayed the same.', 'Selling 28% more passes reflects higher demand, not fewer train cars.'],
        explain: 'When driving becomes costlier, commuters respond to the **price incentive** by demanding more rail passes (a substitute).'
      },
      {
        type: 'mc', skill: sEbDemandSupply,
        stimulus: 'When a popular streaming device goes on sale from $60 down to $35, retail stores sell twice as many units that weekend.',
        hint: 'Connect a lower price with a higher quantity bought by consumers.',
        stem: 'Which economic principle does this weekend sale directly illustrate?',
        choices: [
          'The law of supply',
          'The law of demand',
          'A market surplus',
          'Capital scarcity'
        ],
        answer: 1,
        coach: ['The law of supply looks at sellers offering more when prices rise.', null, 'Selling twice as many units at a lower price shows buyer response, not leftover inventory.', 'Scarcity of tools/equipment is not what changed during the weekend sale.'],
        explain: 'When price falls from $60 to $35 and buyers purchase a larger quantity, that illustrates the **law of demand**.'
      },
      {
        type: 'mc', skill: sEbEquilibrium,
        stimulus: 'At a local farmers market, honey jars have an equilibrium price of $9. On Saturday morning, a new vendor prices identical jars at $13 and goes home with half his inventory unsold.',
        hint: 'Compare $13 with the $9 equilibrium price.',
        stem: 'What did the $13 price create for that vendor?',
        choices: [
          'A shortage caused by pricing below equilibrium',
          'Equilibrium, because half the jars sold',
          'A surplus caused by pricing above equilibrium',
          'A drop in production costs'
        ],
        answer: 2,
        coach: ['A shortage happens below equilibrium when shelves empty out.', 'Equilibrium leaves no unwanted leftover surplus at the market price.', null, 'Charging a higher price does not lower production costs.'],
        explain: 'Pricing at $13 (above the $9 equilibrium) caused quantity supplied to exceed quantity demanded, leaving a **surplus** of unsold jars.'
      },
      {
        type: 'mc', skill: sEbEquilibrium,
        stimulus: `**Practice schedule (invented): Oakridge Bike Helmets**\n\n| Price ($) | Demanded | Supplied |\n|---:|---:|---:|\n| $20 | 500 | 200 |\n| $30 | 350 | 350 |\n| $40 | 200 | 500 |`,
        hint: 'Check what happens when buyers want 500 helmets but stores only supply 200.',
        stem: 'At a price of **$20**, what is the market condition and how much is the gap?',
        choices: [
          'Surplus of 300 helmets',
          'Equilibrium with zero gap',
          'Shortage of 500 helmets',
          'Shortage of 300 helmets'
        ],
        answer: 3,
        coach: ['Quantity demanded (500) is greater than quantity supplied (200), so it cannot be a surplus.', 'At $20, 500 does not equal 200.', 'Subtract 200 supplied from 500 demanded rather than taking the demand number alone.', null],
        explain: 'At $20, buyers want 500 helmets while sellers supply 200, leaving a **shortage of 300 helmets** (500 − 200).'
      },
      {
        type: 'mc', skill: sEbChoice,
        stem: 'A researcher studies how a $2 per hour wage increase at a regional grocery chain changes how many workers apply to that store. Which branch of economics is this?',
        choices: [
          'Macroeconomics, because it investigates nationwide monetary policy',
          'Microeconomics, because it examines wage incentives and hiring inside an individual business and local labor market',
          'Macroeconomics, because grocery stores sell food to citizens',
          'International trade policy, because wages affect tariffs'
        ],
        answer: 1,
        hint: 'Ask whether this study looks at one company/local market or nationwide aggregates.',
        coach: [
          'Monetary policy is set by the central bank for the whole economy, not one grocery chain.',
          null,
          'Selling everyday food does not turn a single firm\'s hiring study into macroeconomics.',
          'Local store wages do not set foreign trade tariffs.'
        ],
        explain: 'Analyzing how one firm\'s wage offer affects worker applicants in a local market is **microeconomics**.'
      },
      {
        type: 'mc', skill: sEbChoice,
        stem: 'How do **microeconomics** and **macroeconomics** complement each other when evaluating a policy such as raising the minimum wage?',
        choices: [
          'Microeconomics tracks how individual firms adjust staffing and prices, while macroeconomics tracks overall employment, consumer demand, and national inflation.',
          'Microeconomics studies only ancient barter systems, while macroeconomics studies only small farms.',
          'Microeconomics forbids supply and demand analysis.',
          'Macroeconomics ignores national unemployment and inflation.'
        ],
        answer: 0,
        hint: 'Pair firm-level hiring/pricing choices with nationwide employment and spending totals.',
        coach: [
          null,
          'Microeconomics studies modern households and firms, not ancient barter.',
          'Supply and demand for specific goods is foundational to microeconomics.',
          'Unemployment and inflation are core macroeconomic measures.'
        ],
        explain: '**Microeconomics** zooms in on individual businesses and households, while **macroeconomics** tracks the combined national totals.'
      }
    ]
  });

  /* ======================================================================
     LESSON 2: ss-markets — Economic Systems and Markets (15m)
     ====================================================================== */
  const sMkSystems = 'Compare traditional, command, market, and mixed economies';
  const sMkCompetition = 'Analyze competition, monopolies, and regulated utilities';
  const sMkCycles = 'Interpret GDP, inflation, and the business cycle';

  L({
    id: 'ss-markets',
    guided: true,
    objectives: [
      'Distinguish traditional, command, market, and mixed economies by ownership and decision-making',
      'Explain how competition benefits consumers and why governments regulate monopolies and natural utilities',
      'Interpret GDP, GDP per capita, inflation, deflation, and the four phases of a business cycle on a graph'
    ],
    examples: {
      [sMkSystems]: 'Economic systems and the mixed economy',
      [sMkCompetition]: 'Competition, monopoly, and market structure',
      [sMkCycles]: 'GDP, inflation, and the business cycle'
    },
    body: `
      **Quick check** · Suppose a country's total dollar value of goods and services rises **5%** in one year, while average prices across the economy also rise **5%**. Did the typical household's real purchasing power grow, stay roughly flat, or shrink?

      :::solution Check your answer
      **Stay roughly flat.** When prices climb by the same 5% as total dollar output, each dollar buys less, so real output did not grow.
      :::

      Now consider a real-world business setting:

      > ${openingRepairNote}

      Why does the U.S. economy combine private business freedom with public rules and a single electric utility? Predict your answer first.

      :::solution Check your prediction
      The United States uses a **mixed economy**: private competition drives everyday prices, while government enforces safety rules and regulates natural utilities.
      :::

      ## Economic systems and the mixed economy

      An **economic system** is how a society decides *what* to produce, *how* to produce it, and *for whom*—using custom (**traditional**), state planning (**command**), private markets (**market**), or both markets and public rules (**mixed**).

      ${systemsTable}

      Why do markets supply food without relying on charity? In 1776, Scottish economist Adam Smith explained how self-interest guides exchange:

      ${adamSmithQuote}

      If you watch the video, listen for why pure market and pure command systems rarely exist today, and how mixed economies blend both.

      {{video}}

      ### Capitalism, socialism, and communism

      When comparing modern economic systems, it also helps to separate three frequently tested political-economic terms:
      - **Laissez-faire capitalism:** A market system built on private property, free enterprise, profit incentives, and minimal government regulation (*laissez-faire* literally means "let do" or hands-off), rooted in Adam Smith's ideas.
      - **Socialism:** A system in which major industries or public services—such as energy grids, healthcare, rail, or heavy industry—are owned or strongly directed by the public/state to promote greater economic equality, often alongside democratic elections and private small businesses.
      - **Communism:** A system associated with Karl Marx and single-party 20th-century states like the Soviet Union calling for collective/state ownership of all productive property and central economic planning to eliminate private capital—operating in practice as a strict **command economy**.

      {{check:0}}

      {{check:4}}

      ## Competition, monopoly, and market structure

      **Competition** occurs when multiple independent sellers vie for customers through lower prices or better quality. Without rivals, market power concentrates:

      - **Monopoly:** One seller dominates with high barriers keeping rivals out.
      - **Oligopoly:** A few large firms dominate an industry (such as wireless carriers) and watch each other's prices closely.
      - **Natural monopoly:** One network (water mains, sewer lines, electric grids) serves everyone at lower cost than duplicate lines, so government **regulates its rates**.

      Why grant one regulated electric franchise instead of letting five firms dig up streets for duplicate pipes? Duplicate networks waste capital and raise everyone's costs.

      {{check:1}}

      ## GDP, inflation, and the business cycle

      **Gross Domestic Product (GDP)** is the total dollar value of final goods and services produced inside a country in one year, and **GDP per capita** divides GDP by population to measure average output per person. Tracking output alongside **inflation** (rising prices that shrink purchasing power) and **deflation** (falling prices that can stall spending) shows where the economy sits in the **business cycle**:

      1. **Expansion:** Output, hiring, and incomes rise.
      2. **Peak:** Activity reaches a temporary high point.
      3. **Contraction (Recession):** Output and employment decline.
      4. **Trough:** Activity hits bottom before **recovery** begins.

      ${businessCycleFig}

      :::example Reading GDP per capita and the business cycle
      In Millbrook's chart, GDP rises to a **peak** of 114 (2020), falls in a **recession** to a **trough** of 102 (2022), then recovers to 118 (2024). Also check population size: Country X ($400B GDP, 40M people) averages **$10,000 per capita**, while smaller Country Y ($300B GDP, 10M people) averages **$30,000 per capita**.
      :::

      {{check:2}}

      ## Back to the Riverton repair shop

      > ${openingRepairNote}

      Maya's shop blends market freedom (pricing and hours, like Smith's baker) with public rules and regulated utility rates.

      {{check:3}}
    `,
    checks: [
      {
        type: 'drag', skill: sMkSystems,
        stem: 'Match each description to the correct **economic system**.',
        items: [
          'Families pass down herding and weaving methods unchanged for generations',
          'Central ministry officials set factory quotas and state-store prices',
          'Private coffee shops compete freely on price and quality with little state role',
          'Private firms run most stores, while government enforces safety laws and Social Security'
        ],
        targets: [
          { label: 'Traditional', answer: [0] },
          { label: 'Command', answer: [1] },
          { label: 'Market', answer: [2] },
          { label: 'Mixed', answer: [3] }
        ],
        hint: 'Match custom to traditional, state planners to command, unregulated private exchange to market, and private firms plus government rules to mixed.',
        explain: 'Hereditary custom defines a **traditional** system; central quotas define **command**; private competition alone defines a **market** system; and combining private enterprise with public safety nets and regulations defines a **mixed** economy.'
      },
      {
        type: 'mc', skill: sMkCompetition,
        stem: 'Why do local governments typically regulate a single municipal water company instead of encouraging four competing companies to lay separate water pipes down every street?',
        choices: [
          'Running one set of water mains is far cheaper than duplicating pipes, so it is a regulated natural monopoly.',
          'Water companies are banned from earning any revenue under federal law.',
          'Competition always raises prices above what a single unregulated seller would charge.',
          'Municipal water works only in command economies, not mixed economies.'
        ],
        answer: 0,
        hint: 'Think about the physical cost of digging up streets for four separate pipe networks.',
        coach: [
          null,
          'Public and regulated private utilities charge user fees to cover maintenance and operations.',
          'Competition usually lowers prices; water is an exception because duplicate infrastructure is hugely wasteful.',
          'Mixed economies routinely regulate local utilities like water and electricity.'
        ],
        explain: 'Water and power grids are **natural monopolies** because one network serves everyone most efficiently, so government regulates rates rather than building wasteful duplicate lines.'
      },
      {
        type: 'dropdown', skill: sMkCycles, stimulus: businessCycleFig, contextInLesson: true,
        stem: 'In the Millbrook Region real GDP chart, the business cycle reaches its **peak** in [[0]], and the contraction (recession) lasts until the **trough** in [[1]].',
        blanks: [
          { options: ['2018', '2020', '2022', '2024'], answer: 1 },
          { options: ['2019', '2021', '2022', '2023'], answer: 2 }
        ],
        hint: 'Find the highest point before the orange downward slope, then the lowest point before the green recovery begins.',
        explain: 'Real GDP hits its peak at **114 in 2020**, declines through 2021 to a trough of **102 in 2022**, and then recovers.'
      },
      {
        type: 'mc', skill: sMkSystems, stimulus: openingRepairNote, contextInLesson: true,
        stem: 'Which detail from Maya\'s auto-repair shop best illustrates why the U.S. is classified as a **mixed economy** rather than a pure market economy?',
        choices: [
          'She fixes cars for paying customers instead of trading services by barter.',
          'She chooses her own weekend shop hours.',
          'She sets her own repair rates while following state safety and minimum-wage laws.',
          'She buys tools from private suppliers.'
        ],
        answer: 2,
        hint: 'Look for a choice that combines private business freedom with government regulation.',
        coach: [
          'Using money instead of barter happens in both pure market and mixed systems.',
          'Choosing weekend hours alone shows market freedom, not the government side of a mixed system.',
          null,
          'Buying tools from private sellers is pure market activity.'
        ],
        explain: 'Combining **private pricing decisions** (market element) with **state safety and wage laws** (government element) is the hallmark of a **mixed economy**.'
      },
      {
        type: 'drag', skill: sMkSystems,
        stem: 'Match each economic model to its defining feature.',
        items: [
          'Private owners run businesses with minimal government rules or market interference',
          'Public ownership or strong state control of key industries alongside social welfare programs to narrow income gaps',
          'State owns all farms, factories, and banks under central planning with no private capital'
        ],
        targets: [
          { label: 'Laissez-faire capitalism', answer: [0] },
          { label: 'Socialism', answer: [1] },
          { label: 'Communism (command)', answer: [2] }
        ],
        hint: 'Match minimal state interference to laissez-faire capitalism, public ownership of key sectors/equity programs to socialism, and total state ownership to communism.',
        explain: '**Laissez-faire capitalism** stresses hands-off private markets; **socialism** emphasizes public/state direction of key industries and equity; and **communism** replaces private capital with total state/collective ownership and central planning.'
      }
    ],
    keyPoints: [
      'Traditional (custom), command (government plan), market (private choice), and mixed (private markets plus public rules) answer what, how, and for whom to produce.',
      'Separate laissez-faire capitalism (hands-off private markets), socialism (public/state ownership or direction of major industries for equity), and communism (total collective/state ownership and central planning).',
      'Adam Smith argued that self-interest and competition guide producers to serve buyers without central orders.',
      'Competition checks prices; monopolies and oligopolies concentrate power, while natural monopolies (utilities) are regulated.',
      'GDP measures total domestic output, GDP per capita divides by population, inflation erodes purchasing power, and the business cycle moves through expansion, peak, contraction, and trough.'
    ],
    quiz: [
      {
        type: 'mc', skill: sMkSystems, followUp: true,
        stimulus: adamSmithQuote,
        stem: 'In this 1776 excerpt from *The Wealth of Nations*, what is Adam Smith\'s main point about why the butcher, brewer, and baker supply dinner?',
        choices: [
          'Government officials require bakers to sell bread at fixed prices.',
          'Businesses operate best when owners ignore profit and act only out of charity.',
          'Small towns function better without money or specialized jobs.',
          'Producers supply goods to earn a living for themselves, which also meets buyers\' needs.'
        ],
        answer: 3,
        hint: 'Read the phrase "from their regard to their own interest" and "never talk to them of our own necessities."',
        coach: [
          'Smith is arguing against heavy government control, not calling for fixed prices.',
          'Smith explicitly says we do *not* expect dinner from their benevolence (charity).',
          'Butcher, brewer, and baker are specialized trades using exchange.',
          null
        ],
        explain: 'Smith explains that in a market, sellers act from **self-interest** ("their own advantages"), which motivates them to provide goods buyers want.'
      },
      {
        type: 'mc', skill: sMkCycles, followUp: true,
        stimulus: `**Practice Economic Data (Invented): Two Neighboring Nations (2024)**\n\n| Nation | Total GDP ($ billions) | Population (millions) |\n|---|---:|---:|\n| Country East | $600 billion | 60 million |\n| Country West | $450 billion | 15 million |`,
        prediction: 'Before looking at the choices, calculate each nation\'s GDP per capita and predict which has higher output per person.',
        predictionHint: 'Divide Total GDP by Population for each country.',
        stem: 'Which conclusion is best supported by the 2024 data table?',
        choices: [
          'Country East has a higher standard of living per person because its total GDP is larger.',
          'Country West has three times the GDP per capita of Country East ($30,000 vs. $10,000).',
          'Both nations have identical GDP per capita because both are industrial economies.',
          'Country East has fewer workers than Country West.'
        ],
        answer: 1,
        hint: 'Compute $600B ÷ 60M and $450B ÷ 15M.',
        coach: [
          'Total GDP ignores population size—60 million people share Country East\'s $600 billion.',
          null,
          '$600B ÷ 60M = $10,000, while $450B ÷ 15M = $30,000—those are not identical.',
          'Country East has four times the total population, and the table gives no direct worker count.'
        ],
        explain: 'Country East\'s GDP per capita is $600B ÷ 60M = **$10,000**, whereas Country West\'s is $450B ÷ 15M = **$30,000**—three times higher.'
      },
      {
        type: 'mc', skill: sMkCompetition, followUp: true,
        stimulus: 'In the town of Cedarville, four independent internet providers recently merged into a single firm, CedarNet. Within six months, monthly home internet bills rose from $45 to $78 with no speed upgrade.',
        stem: 'Which economic concept best explains why CedarNet was able to raise prices so sharply?',
        choices: [
          'Loss of competition created a monopoly with strong pricing power.',
          'Deflation drove up the purchasing power of the dollar.',
          'A traditional economy prevented customers from signing contracts.',
          'New competitors entered the market and lowered prices.'
        ],
        answer: 0,
        hint: 'Ask what happened to buyers\' alternatives when four rivals became one firm.',
        coach: [
          null,
          'Deflation means falling prices overall, not a 73% jump in internet bills.',
          'Nothing about traditional customs is involved in a broadband merger.',
          'Firms merged *out* of competition; new competitors did not enter.'
        ],
        explain: 'Merging four rivals into **one monopoly seller** eliminated customer alternatives, giving CedarNet power to raise prices.'
      },
      {
        type: 'fill', skill: sMkCycles,
        stimulus: 'Practice household note (invented): Last year, a worker\'s hourly wage stayed at **$20**, while annual inflation rose **6%**, meaning goods that cost $100 a year ago now cost $106.',
        stem: 'How many dollars does it now cost to buy the same basket of goods that cost **$200** last year at 6% inflation?',
        prefix: '$',
        answer: [212],
        hint: 'Find 6% of $200 ($200 × 0.06) and add it to $200.',
        explain: '6% of $200 is $12, so the same basket of goods now costs **$212**. Because the wage stayed at $20, the worker\'s purchasing power fell.'
      },
      {
        type: 'dropdown', skill: sMkCompetition,
        stem: 'When only three national firms dominate breakfast cereal sales and adjust prices mainly in response to each other, that market is an [[0]]. By contrast, a town\'s single regulated sewer utility is a [[1]].',
        blanks: [
          { options: ['oligopoly', 'natural monopoly', 'pure competition'], answer: 0 },
          { options: ['oligopoly', 'natural monopoly', 'command quota'], answer: 1 }
        ],
        hint: 'Few large rivals = oligopoly; single infrastructure network regulated for efficiency = natural monopoly.',
        explain: 'A few dominant firms form an **oligopoly**, whereas a single pipe or grid network regulated by government is a **natural monopoly**.'
      },
      {
        type: 'drag', skill: sMkSystems,
        stem: 'Sort each feature into **Market Economy** or **Command Economy**.',
        items: [
          'State planning board decides how many tractors each factory must build',
          'Private owners keep profits and risk losses based on customer sales',
          'Prices adjust automatically as buyers and sellers respond to shortages',
          'Government owns major factories and sets official retail prices'
        ],
        targets: [
          { label: 'Market Economy', answer: [1, 2] },
          { label: 'Command Economy', answer: [0, 3] }
        ],
        hint: 'Ask whether decisions come from private buyers/sellers or central government planners.',
        explain: 'Private profit/loss and flexible supply-demand prices belong to a **market economy**, while central production quotas and state-owned factories belong to a **command economy**.'
      },
      {
        type: 'mc', skill: sMkSystems,
        stem: 'How does **socialism** in a democratic mixed economy differ from **communism** as practiced in the 20th-century Soviet Union?',
        choices: [
          'Socialist-leaning democratic nations often combine public ownership of key services like healthcare or utilities with private businesses and multi-party elections, whereas Soviet communism abolished private enterprise under single-party central planning.',
          'Communism relies strictly on unregulated laissez-faire private markets.',
          'Socialism forbids all government pensions and public transit.',
          'Both systems ban private home ownership and retail stores identically.'
        ],
        answer: 0,
        hint: 'Contrast partial public ownership alongside private shops/elections with total state control of all production.',
        coach: [
          null,
          'Laissez-faire capitalism—not communism—relies on minimal regulation and private ownership.',
          'Socialism actively funds public services and social safety nets.',
          'Many democratic countries with socialist policies maintain thriving private retail and housing sectors.'
        ],
        explain: 'Democratic **socialism** blends public ownership or heavy regulation of key services with private commerce and elections, whereas **communism** eliminated private capital under total state command.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sMkSystems,
        stimulus: 'In Country Z, private companies run supermarkets, airlines, and clothing factories, while the national government funds public highways, sets workplace safety rules, and runs a retirement pension system.',
        hint: 'Notice both private ownership and government regulation/safety nets.',
        stem: 'How would economists classify Country Z\'s economic system?',
        choices: [
          'A pure traditional economy',
          'A mixed economy',
          'A pure command economy',
          'A barter economy'
        ],
        answer: 1,
        coach: ['Traditional economies rely on custom and family roles rather than airlines and pensions.', null, 'In a pure command system, the state—not private companies—runs supermarkets and factories.', 'Country Z uses modern industry and pensions, not barter.'],
        explain: 'Combining private businesses with government infrastructure, rules, and social programs describes a **mixed economy**.'
      },
      {
        type: 'mc', skill: sMkSystems,
        stimulus: 'In a remote coastal village, families catch fish using woven traps passed down from grandparents, and the village elders divide the catch according to long-standing custom.',
        hint: 'Look for the role of heritage and custom in deciding what and how to produce.',
        stem: 'Which economic system does this village illustrate?',
        choices: [
          'Traditional economy',
          'Command economy',
          'Oligopoly',
          'Mixed industrial economy'
        ],
        answer: 0,
        coach: [null, 'Village elders following ancestral custom is not a central state bureaucracy setting factory quotas.', 'Oligopoly refers to a few competing corporations, not custom-based fishing.', 'Production relies on inherited methods rather than modern mixed markets.'],
        explain: 'When custom and tradition decide how goods are produced and shared, it is a **traditional economy**.'
      },
      {
        type: 'mc', skill: sMkCompetition,
        stimulus: 'After a second regional grocery chain opens across the street from the town\'s only supermarket, both stores cut produce prices by 15% and stay open an hour later.',
        hint: 'Identify what forced both stores to lower prices and improve hours.',
        stem: 'What market force produced these lower prices and longer hours for shoppers?',
        choices: [
          'Inflation',
          'Government price ceilings',
          'Competition between rival sellers',
          'A natural monopoly'
        ],
        answer: 2,
        coach: ['Inflation raises prices rather than cutting them.', 'No government law ordered the 15% price cut.', null, 'Two competing supermarkets are the opposite of a single natural monopoly.'],
        explain: '**Competition** gives rival sellers an incentive to attract shoppers with lower prices and better service.'
      },
      {
        type: 'mc', skill: sMkCompetition,
        stimulus: 'Three major cell-phone carriers control 96% of a country\'s wireless subscriptions. Whenever one carrier introduces a new family discount, the other two quickly announce nearly identical plans.',
        hint: 'Count how many firms dominate the market.',
        stem: 'Which market structure does this wireless industry represent?',
        choices: [
          'Pure monopoly',
          'Oligopoly',
          'Command market',
          'Traditional trade'
        ],
        answer: 1,
        coach: ['A monopoly has one dominant seller, not three.', null, 'Private carriers competing for subscriptions are not a command economy.', 'Wireless plans are modern corporate markets, not traditional custom.'],
        explain: 'When a **few large firms** dominate an industry and react closely to one another\'s prices, the market is an **oligopoly**.'
      },
      {
        type: 'mc', skill: sMkCycles,
        stimulus: 'Practice economic report (invented): For three straight quarters, factory output fell, retail sales dropped, and unemployment rose from 4.1% to 6.8% before stabilizing.',
        hint: 'Match falling output and rising unemployment to a phase of the business cycle.',
        stem: 'Which phase of the business cycle did the economy experience during those three quarters?',
        choices: [
          'Expansion',
          'Peak',
          'Contraction (recession)',
          'Hyperinflation'
        ],
        answer: 2,
        coach: ['Expansion is marked by rising output and falling unemployment.', 'A peak is the high point right before output begins falling.', null, 'Nothing in the report describes runaway rising prices.'],
        explain: 'Sustained declines in output and sales paired with rising unemployment define a **contraction (recession)**.'
      },
      {
        type: 'mc', skill: sMkCycles,
        stimulus: 'Practice comparison (invented): Country M has a GDP of $800 billion and 80 million residents. Country N has a GDP of $500 billion and 25 million residents.',
        hint: 'Calculate GDP per person (GDP ÷ population) for both countries.',
        stem: 'Which country has the higher **GDP per capita**, and by how much?',
        choices: [
          'Country M, by $10,000 per person',
          'Country M, by $300 billion per person',
          'Both are equal at $10,000 per person',
          'Country N, by $10,000 per person'
        ],
        answer: 3,
        coach: ['Country M has $800B ÷ 80M = $10,000, which is lower than Country N\'s $500B ÷ 25M = $20,000.', '$300 billion is the difference in total GDP, not per-person output.', 'Check Country N again: 500 ÷ 25 = 20, not 10.', null],
        explain: 'Country M\'s GDP per capita is **$10,000** ($800B ÷ 80M), while Country N\'s is **$20,000** ($500B ÷ 25M)—so Country N is higher by **$10,000 per person**.'
      },
      {
        type: 'mc', skill: sMkSystems,
        stem: 'During the late-19th-century Gilded Age, U.S. industrialists who opposed factory safety laws, minimum wages, and federal regulation argued the government should leave markets completely alone. Which term best describes that hands-off policy?',
        choices: [
          'Communism',
          'Laissez-faire capitalism',
          'Traditional barter',
          'Command socialism'
        ],
        answer: 1,
        hint: 'Recall the French phrase meaning "let do" or minimal government interference in markets.',
        coach: [
          'Communism calls for total state/collective ownership, not hands-off private owners.',
          null,
          'Factory industrialists used money and corporations, not traditional barter.',
          'Command socialism expands state control rather than leaving businesses unregulated.'
        ],
        explain: '**Laissez-faire capitalism** holds that private markets and competition operate best with minimal government regulation.'
      },
      {
        type: 'mc', skill: sMkSystems,
        stem: 'In Country R, private entrepreneurs own restaurants and tech startups, while the national government owns the rail system, hospitals, and electric grid and taxes high incomes heavily to fund universal healthcare and tuition-free college. How do economists classify Country R?',
        choices: [
          'A pure traditional economy',
          'A mixed economy incorporating substantial socialist public-sector programs alongside private markets',
          'Pure laissez-faire capitalism',
          'A hunter-gatherer barter society'
        ],
        answer: 1,
        hint: 'Notice both private startups AND large publicly owned services funded by taxes.',
        coach: [
          'Tech startups and national rail networks are modern, not traditional.',
          null,
          'Laissez-faire capitalism would not feature state-owned railroads, hospitals, and universal public healthcare.',
          'Country R has modern industry, banking, and public services.'
        ],
        explain: 'Combining private entrepreneurship with major **state-owned services and redistribution** characterizes a **mixed economy** with strong **socialist** elements.'
      }
    ]
  });

  /* ======================================================================
     LESSON 3: ss-gov-econ — Government and the Economy (20m)
     ====================================================================== */
  const sGeRoles = 'Explain government economic roles and consumer protections';
  const sGeBudget = 'Analyze government budgets, deficits, and national debt';
  const sGeFiscal = 'Distinguish fiscal policy from monetary policy';

  L({
    id: 'ss-gov-econ',
    guided: true,
    objectives: [
      'Identify government economic roles—protecting property rights, providing public goods and safety nets, and enforcing FDA, OSHA, FTC, and FDIC rules',
      'Calculate an annual budget deficit or surplus and explain how it changes cumulative national debt',
      'Distinguish fiscal policy (Congress and the President) from monetary policy (the Federal Reserve) and match policy tools to inflation or recession'
    ],
    examples: {
      [sGeRoles]: 'Public goods, safety nets, and consumer protection',
      [sGeBudget]: 'Budgets, deficits, and the national debt',
      [sGeFiscal]: 'Fiscal policy and monetary policy'
    },
    body: `
      **Quick check** · A city government collects **$40 million** in tax revenue in one year and spends **$44 million** on schools, police, and road repairs. Did the city run a budget surplus or a budget deficit, and by how much?

      :::solution Check your answer
      A **budget deficit of $4 million** ($44 million spent − $40 million collected).
      :::

      Now read this news briefing and predict who makes each decision:

      > ${openingInflationNote}

      Which proposal comes from **Congress and the President**, and which comes from the **Federal Reserve**?

      :::solution Check your prediction
      **Proposal A** (federal highway spending) is **fiscal policy** set by **Congress and the President**. **Proposal B** (benchmark interest rates) is **monetary policy** set by the **Federal Reserve**. Let's examine how all pieces of government economic action fit together.
      :::

      ## Public goods, safety nets, and consumer protection

      Even in a market-led economy, governments supply the legal and physical foundation markets cannot build on their own. **Property rights** (laws enforcing contracts, patents, and ownership) encourage people to invest because they can keep what they build. **Public goods**—such as highways, streetlights, and national defense—benefit everyone whether or not each individual pays directly, so taxes fund them. A **social safety net** (including Social Security, unemployment insurance, and food assistance) cushions households during job loss, illness, or retirement.

      Why do federal watchdog agencies also regulate banks, workplaces, food, and advertising? Individual shoppers rarely have the time or lab equipment to test medicines or inspect bank reserves on their own:

      | Agency | Main protection role |
      |---|---|
      | **FDIC** (Federal Deposit Insurance Corp.) | Insures customer deposits in covered banks up to legal limits if a bank fails |
      | **OSHA** (Occupational Safety & Health Admin.) | Sets and inspects workplace safety standards (scaffolding, machine guards, chemical handling) |
      | **FDA** (Food and Drug Administration) | Tests and approves prescription medicines, vaccines, and food-labeling safety |
      | **FTC** (Federal Trade Commission) | Stops deceptive ads, scams, and anti-competitive mergers |

      {{check:0}}

      ## Budgets, deficits, and the national debt

      A **government budget** compares one year's **tax revenue** (money coming in) with **government spending** (money going out, split between **mandatory spending** required by law such as Social Security and debt interest, and **discretionary spending** voted on yearly such as defense and highways). When one year's spending exceeds revenue, the gap is an **annual budget deficit**; when revenue exceeds spending, it is a **budget surplus**. The **national debt** is the cumulative total owed from all past deficits minus past surpluses.

      Why keep *annual deficit* and *national debt* separate? Cutting the yearly deficit slows how fast debt grows, yet the total debt still increases whenever any deficit remains:

      ${practiceBudgetBlock}

      :::example Spotting the deficit-vs.-debt mistake
      Look at Year 1 vs. Year 2 in the ledger above. In Year 2, the annual deficit dropped by half—from **$60 billion** down to **$30 billion**. A reader who confuses deficit with debt might claim, *"The national debt fell in Year 2!"* Actually, because the government still spent $30 billion more than it collected, the **cumulative debt rose from $1,260 billion to $1,290 billion**. Total debt only shrinks when the government runs a **budget surplus**.
      :::

      ### Measuring output (GDP vs. GNP) and types of taxes

      Governments estimate their economic tax base using two related output measures: **Gross Domestic Product (GDP)** counts all final goods and services produced *within a country's geographic borders* (even at foreign-owned factories located inside the U.S.), whereas **Gross National Product (GNP)** counts all output produced by a country's *citizens and domestically owned businesses anywhere in the world* (including profits a U.S. firm earns abroad, minus profits foreign firms earn inside the U.S.).

      Alongside **income taxes** (on wages/profits), **payroll taxes** (Social Security/Medicare), **sales taxes** (on general retail purchases), and **property taxes** (on real estate), governments also collect **excise taxes**—special taxes placed on specific goods such as gasoline, tobacco, alcohol, or airline tickets. Excise taxes often serve two purposes: funding linked infrastructure (such as gas taxes paying for highways) or discouraging consumption of harmful products.

      {{check:1}}

      {{check:2}}

      {{check:6}}

      ## Fiscal policy and monetary policy

      **Fiscal policy** is the use of federal **taxing and spending** by **Congress and the President** to steer overall demand and jobs. **Monetary policy** is the management of **interest rates and the money supply** by the **Federal Reserve** (the nation's independent central bank).

      Why use two separate toolkits? Lawmakers take months to pass a tax or spending bill, while the Federal Reserve's policy committee can adjust rates within weeks when inflation spikes or hiring stalls:

      | Policy tool | Who controls it? | To fight **recession** (boost spending) | To cool **inflation** (slow spending) |
      |---|---|---|---|
      | **Fiscal policy** | Congress & President | Cut taxes or increase government spending | Raise taxes or cut government spending |
      | **Monetary: Interest / discount rate** | Federal Reserve | Lower rates so loans are cheaper | Raise rates so borrowing is costlier |
      | **Monetary: Open-market bonds** | Federal Reserve | **Buy** government bonds (puts cash into banks) | **Sell** government bonds (pulls cash out of banks) |
      | **Monetary: Reserve requirement** | Federal Reserve | Lower reserve ratio (banks lend more) | Raise reserve ratio (banks lend less) |

      If you watch the video, listen for the difference between Congress changing taxes or highway budgets and the Federal Reserve buying or selling bonds to shift interest rates.

      {{video}}

      ### Keynesian fiscal policy

      Named after British economist **John Maynard Keynes**, **Keynesian fiscal policy** emerged during the 1930s Great Depression to explain why severe recessions do not always fix themselves quickly. When panicked households and businesses stop spending, unemployment climbs and private investment dries up. Keynes argued that government should step in temporarily with **expansionary fiscal policy**—running deliberate **budget deficits** by funding public works and cutting taxes to put cash in consumers' hands and restart demand—and then reduce deficits when full employment returns.

      {{check:3}}

      {{check:5}}

      ## Back to the two inflation proposals

      Return to the opening news briefing on 6% inflation:

      > ${openingInflationNote}

      Both proposals aim to cool overheated spending so prices stabilize—yet they come from completely different institutions using different economic levers.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sGeRoles,
        stem: 'Match each public complaint or concern to the **federal agency** responsible for handling it.',
        items: [
          'A construction site has unguarded roof edges and missing safety harnesses',
          'A bank closes unexpectedly and depositors worry about losing their savings accounts',
          'An online company runs fake "miracle cure" claims for an untested supplement',
          'A prescription antibiotic batch may be mislabeled or contaminated'
        ],
        targets: [
          { label: 'OSHA', answer: [0] },
          { label: 'FDIC', answer: [1] },
          { label: 'FTC', answer: [2] },
          { label: 'FDA', answer: [3] }
        ],
        hint: 'Match workplace safety to OSHA, bank deposits to FDIC, deceptive ads to FTC, and drug/food safety to FDA.',
        explain: '**OSHA** oversees workplace safety, the **FDIC** insures eligible bank deposits, the **FTC** polices deceptive advertising, and the **FDA** regulates food and drug safety.'
      },
      {
        type: 'fill', skill: sGeBudget, stimulus: practiceBudgetBlock, contextInLesson: true,
        stem: 'Using the Year 1 outlays circle graph ($500 billion total), how many **billion dollars** went to **Education & infrastructure (12%)**?',
        prefix: '$',
        suffix: 'billion',
        answer: [60],
        hint: 'Multiply $500 billion by 12% (0.12).',
        explain: '12% of $500 billion is 0.12 × 500 = **$60 billion**.'
      },
      {
        type: 'mc', skill: sGeBudget, stimulus: practiceBudgetBlock, contextInLesson: true,
        stem: 'Suppose in **Year 3** of the practice budget, tax revenue rises to **$510 billion** while spending stays at **$490 billion**. What happens to the budget and the cumulative debt?',
        choices: [
          'The government runs a $20B surplus, reducing cumulative debt from $1,290B to $1,270B.',
          'The government runs a $20B deficit, raising cumulative debt to $1,310B.',
          'Cumulative debt drops to zero because revenue exceeded spending.',
          'The budget balances with zero surplus and zero change to debt.'
        ],
        answer: 0,
        hint: 'Compare $510B revenue with $490B spending, then adjust the Year 2 ending debt of $1,290B.',
        coach: [
          null,
          'Revenue ($510B) is larger than spending ($490B), so that is a surplus, not a deficit.',
          'A single $20B surplus only pays down $20B of the $1,290B total debt.',
          'Revenue and spending differ by $20B, so the balance is not zero.'
        ],
        explain: 'With $510B revenue minus $490B spending, there is a **$20 billion surplus**, allowing cumulative debt to decline by $20B from **$1,290B to $1,270B**.'
      },
      {
        type: 'dropdown', skill: sGeFiscal,
        stem: 'During a severe **recession**, the [[0]] can stimulate borrowing and hiring by choosing to [[1]] government bonds on the open market.',
        blanks: [
          { options: ['Federal Reserve', 'House Ways and Means Committee', 'FTC'], answer: 0 },
          { options: ['buy', 'sell', 'ban'], answer: 0 }
        ],
        hint: 'Open-market bond trades belong to the central bank; ask whether buying or selling bonds puts cash *into* banks.',
        explain: 'The **Federal Reserve** conducts monetary policy. **Buying** bonds injects cash into the banking system, lowering interest rates and encouraging borrowing during a recession.'
      },
      {
        type: 'mc', skill: sGeFiscal, stimulus: openingInflationNote, contextInLesson: true,
        stem: 'Which pair correctly identifies who controls Proposal A and Proposal B in the inflation briefing?',
        choices: [
          'Proposal A: Federal Reserve (monetary policy); Proposal B: Congress (fiscal policy)',
          'Proposal A: Congress and the President (fiscal policy); Proposal B: Federal Reserve (monetary policy)',
          'Both Proposal A and Proposal B are controlled by the FDIC.',
          'Both Proposal A and Proposal B are fiscal policies passed by state governors.'
        ],
        answer: 1,
        hint: 'Federal highway spending belongs to the federal budget; benchmark bank interest rates belong to the central bank.',
        coach: [
          'You swapped them: spending bills come from Congress/President, while interest rates come from the Fed.',
          null,
          'The FDIC insures bank deposits; it does not pass highway budgets or set benchmark interest rates.',
          'Federal highway cuts and central-bank rate hikes are national fiscal and monetary actions, not state governors\' tools.'
        ],
        explain: 'Cutting federal highway spending (**Proposal A**) is contractionary **fiscal policy** set by **Congress and the President**. Raising benchmark interest rates (**Proposal B**) is contractionary **monetary policy** set by the **Federal Reserve**.'
      },
      {
        type: 'mc', skill: sGeFiscal,
        stem: 'During a deep recession, private businesses cut investment and households hoard cash. Following **Keynesian fiscal policy**, what should Congress and the President do?',
        choices: [
          'Slash government infrastructure spending and raise income taxes to balance the budget immediately',
          'Use temporary deficit spending—boosting public works and cutting taxes—to lift overall demand and rehire workers',
          'Ask the Federal Reserve to raise interest rates to 15%',
          'Replace all taxes with excise taxes on groceries only'
        ],
        answer: 1,
        hint: 'Remember Keynes\'s central argument from the 1930s Great Depression: public spending fills the gap when private spending stalls.',
        coach: [
          'Cutting public spending and raising taxes in a recession further shrinks demand (contractionary policy).',
          null,
          'Raising interest rates tightens credit and is monetary policy, not Keynesian fiscal stimulus.',
          'Taxing basic groceries would reduce consumer purchasing power during a downturn.'
        ],
        explain: '**Keynesian fiscal policy** recommends countercyclical stimulus—higher government spending or tax cuts—during recessions to revive total demand.'
      },
      {
        type: 'dropdown', skill: sGeBudget,
        stem: 'Goods produced by a Japanese-owned auto plant located inside Ohio count toward U.S. [[0]], whereas profits earned by a U.S.-owned software company\'s overseas branch count toward U.S. [[1]]. Meanwhile, a 25-cent per gallon state gas tax used to repair highways is an [[2]].',
        blanks: [
          { options: ['GDP', 'GNP', 'excise base'], answer: 0 },
          { options: ['GDP', 'GNP', 'trade deficit'], answer: 1 },
          { options: ['income tax', 'property tax', 'excise tax'], answer: 2 }
        ],
        hint: 'Borders = GDP; national ownership anywhere = GNP; tax per unit on a specific product like fuel = excise tax.',
        explain: '**GDP** tracks output inside national **borders**; **GNP** tracks output by **U.S. nationals/firms** globally; and a per-gallon gas tax is an **excise tax**.'
      }
    ],
    keyPoints: [
      'Government protects property rights, supplies public goods and safety nets, and enforces consumer/worker protections through FDIC, OSHA, FDA, and FTC.',
      'An annual budget deficit (spending > revenue) adds to the cumulative national debt; only a surplus (revenue > spending) reduces debt; excise taxes target specific goods like fuel or tobacco.',
      'GDP measures output inside a nation\'s borders, whereas GNP measures output by a nation\'s citizens and firms worldwide.',
      'Fiscal policy (taxes and spending, including Keynesian recession stimulus) is set by Congress and the President; monetary policy (interest rates, bond trades, reserve rules) is set by the Federal Reserve.',
      'Fighting recession calls for tax cuts, higher spending, lower rates, or buying bonds; cooling inflation calls for tax hikes, spending cuts, higher rates, or selling bonds.'
    ],
    quiz: [
      {
        type: 'mc', skill: sGeRoles, followUp: true,
        stimulus: 'A commercial bakery installs new industrial mixers, but management disables the safety shutoff switches to speed up shifts. Two workers suffer hand injuries.',
        stem: 'Which federal agency is responsible for investigating the disabled safety switches and fining the employer?',
        choices: [
          'FDIC',
          'FTC',
          'OSHA',
          'Federal Reserve'
        ],
        answer: 2,
        hint: 'Look for the agency focused on on-the-job worker safety.',
        coach: [
          'The FDIC insures bank deposits, not factory machinery.',
          'The FTC handles unfair ads and monopolies, not workplace machine guards.',
          null,
          'The Federal Reserve manages monetary policy, not factory safety.'
        ],
        explain: '**OSHA** (Occupational Safety and Health Administration) enforces workplace safety standards such as machine guards and shutoff switches.'
      },
      {
        type: 'mc', skill: sGeBudget, followUp: true,
        stimulus: 'Practice civic data (invented): In 2024, Country B collected $920 billion in tax revenue and spent $1,000 billion. In 2025, tax revenue was $960 billion and spending was $1,010 billion.',
        prediction: 'Before reading the choices, calculate the annual deficit for 2024 and 2025, and predict whether total debt went up or down in 2025.',
        predictionHint: 'Subtract revenue from spending in each year, then check if 2025 had a surplus or a smaller deficit.',
        stem: 'Which statement accurately describes Country B\'s finances in 2025 compared with 2024?',
        choices: [
          'The annual deficit shrank from $80B to $50B, yet total national debt still rose by $50B.',
          'Because the annual deficit shrank by $30B, total national debt fell by $30B.',
          'Country B ran a $50B budget surplus in 2025.',
          'Total national debt stayed unchanged because spending barely grew.'
        ],
        answer: 0,
        hint: 'Compare 2024 deficit ($1,000B − $920B) with 2025 deficit ($1,010B − $960B).',
        coach: [
          null,
          'A smaller deficit still adds new borrowing ($50B) on top of prior debt.',
          'Spending ($1,010B) was still higher than revenue ($960B), so there was no surplus.',
          'Debt stays unchanged only when revenue equals spending (zero deficit).'
        ],
        explain: 'Country B\'s deficit fell from **$80B** (2024) to **$50B** (2025), but spending still exceeded revenue by $50B, so cumulative **national debt grew by $50B**.'
      },
      {
        type: 'mc', skill: sGeFiscal, followUp: true,
        stimulus: 'Unemployment has climbed above 8% during a sharp downturn. The Federal Reserve meets to stimulate business investment and consumer borrowing.',
        stem: 'Which combination of Federal Reserve actions fits this downturn?',
        choices: [
          'Raise the discount rate and sell government bonds',
          'Lower the discount rate and buy government bonds',
          'Cut federal income tax rates and expand highway construction',
          'Raise bank reserve requirements and raise income taxes'
        ],
        answer: 1,
        hint: 'First rule out any choices controlled by Congress rather than the Federal Reserve; then pick the move that puts more money into banks.',
        coach: [
          'Raising rates and selling bonds tighten credit—used against inflation, not high unemployment.',
          null,
          'Tax rates and highway construction are fiscal policies controlled by Congress and the President, not the Fed.',
          'Raising reserve requirements shrinks lending, and income taxes belong to Congress.'
        ],
        explain: 'To fight a recession, the **Federal Reserve** lowers interest/discount rates and **buys government bonds**, expanding reserves and making loans cheaper.'
      },
      {
        type: 'fill', skill: sGeBudget,
        stimulus: 'Practice city ledger (invented): At the start of the year, Oakridge owed **$310 million** in municipal bonds. That year, the city collected **$125 million** in taxes and spent **$112 million**.',
        stem: 'After applying that year\'s budget surplus, how many **million dollars** is Oakridge\'s ending debt?',
        prefix: '$',
        suffix: 'million',
        answer: [297],
        hint: 'First subtract spending ($112M) from tax revenue ($125M) to find the surplus, then subtract that surplus from $310M.',
        explain: 'Tax revenue ($125M) minus spending ($112M) yields a **$13 million surplus**. Subtracting $13M from $310M leaves **$297 million** in ending debt.'
      },
      {
        type: 'dropdown', skill: sGeFiscal,
        stem: 'When Congress votes to raise corporate income taxes to slow rapid price increases, it is using [[0]] policy. When the Federal Reserve [[1]] reserve requirements so banks hold more idle cash and lend less, it is using monetary policy.',
        blanks: [
          { options: ['fiscal', 'monetary', 'trade'], answer: 0 },
          { options: ['raises', 'lowers', 'eliminates'], answer: 0 }
        ],
        hint: 'Congress + taxes = fiscal; cooling inflation by making banks hold more reserves = raising reserve requirements.',
        explain: 'Tax changes by Congress are **fiscal policy**. **Raising** reserve requirements reduces how much banks can lend, cooling spending.'
      },
      {
        type: 'drag', skill: sGeRoles,
        stem: 'Sort each government action into **Public Goods & Safety Net** or **Consumer & Worker Regulation**.',
        items: [
          'Funding interstate bridges open to all drivers',
          'Paying unemployment benefits to laid-off workers',
          'Inspecting meat-packing plants through the FDA and USDA',
          'Suing a company for deceptive billing under FTC rules'
        ],
        targets: [
          { label: 'Public Goods & Safety Net', answer: [0, 1] },
          { label: 'Consumer & Worker Regulation', answer: [2, 3] }
        ],
        hint: 'Shared infrastructure and income support are public goods/safety nets; inspections and anti-fraud enforcement are regulations.',
        explain: 'Interstate bridges (**public good**) and unemployment benefits (**safety net**) provide shared services and income protection, while food inspections and anti-fraud actions enforce **regulation**.'
      },
      {
        type: 'mc', skill: sGeFiscal,
        stem: 'Which real-world policy action best reflects **Keynesian fiscal theory**?',
        choices: [
          'Congress passing a $150 billion bridge, transit, and tax-rebate stimulus package when national unemployment hits 9%',
          'A state lowering speed limits on rural highways',
          'The Federal Reserve selling bonds to raise mortgage interest rates during an expansion',
          'Congress cutting all federal highway projects during a severe recession to prevent borrowing'
        ],
        answer: 0,
        hint: 'Look for expansionary government spending or tax cuts enacted by Congress specifically during high unemployment.',
        coach: [
          null,
          'Traffic safety rules are not macroeconomic fiscal stimulus.',
          'Selling bonds to raise rates is contractionary monetary policy by the Fed.',
          'Slashing public works in a 9% unemployment downturn runs counter to Keynesian stimulus.'
        ],
        explain: 'Enacting temporary infrastructure spending and household tax rebates during high unemployment directly applies **Keynesian fiscal policy**.'
      },
      {
        type: 'mc', skill: sGeBudget,
        stem: 'In 2024, a country had many foreign-owned factories operating inside its borders, while very few domestic firms operated abroad. How will its **GDP** compare with its **GNP**?',
        choices: [
          'Its GDP will be larger than its GNP because GDP includes all output produced inside its borders regardless of owner nationality.',
          'Its GNP will always exceed its GDP because foreign factories inside the country count only toward GNP.',
          'GDP and GNP must always equal zero in open economies.',
          'Excise taxes determine whether GDP is higher than GNP.'
        ],
        answer: 0,
        hint: 'Remember: GDP = inside borders; GNP = owned by domestic residents/firms worldwide.',
        coach: [
          null,
          'Foreign-owned output inside a nation counts toward that host country\'s GDP, not its GNP.',
          'GDP and GNP measure positive total output in billions or trillions of dollars.',
          'GDP vs. GNP depends on location vs. ownership, not excise taxes.'
        ],
        explain: 'Because **GDP** counts everything made inside the nation\'s **borders**—including foreign-owned factories—GDP exceeds **GNP** when foreign firms produce more inside the country than domestic firms produce abroad.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sGeRoles,
        stimulus: 'After a regional bank fails on a Friday afternoon, federal officials announce that checking and savings depositors with balances under $250,000 will have full access to their funds on Monday morning.',
        hint: 'Recall which agency insures bank deposits.',
        stem: 'Which agency protects depositors in this situation?',
        choices: [
          'OSHA',
          'FDA',
          'FDIC',
          'FTC'
        ],
        answer: 2,
        coach: ['OSHA inspects workplace safety.', 'FDA oversees food and medical products.', null, 'FTC polices unfair business practices and false ads.'],
        explain: 'The **FDIC** (Federal Deposit Insurance Corporation) insures customer deposits at covered banks up to legal limits.'
      },
      {
        type: 'mc', skill: sGeRoles,
        stimulus: 'A city builds a public storm-warning siren network funded by local property taxes. Once installed, every resident hears the siren during severe weather whether or not they paid taxes directly that month.',
        hint: 'Think of shared goods that cannot easily be restricted to paying customers only.',
        stem: 'Why do economists classify this siren network as a **public good**?',
        choices: [
          'Private firms can easily block non-payers from hearing an outdoor siren.',
          'Once provided, no one can be excluded from its benefit, so private markets underprovide it.',
          'It is regulated by the FDA as a medical device.',
          'It generates profits for the city treasury each storm.'
        ],
        answer: 1,
        coach: ['Outdoor sirens cannot selectively exclude non-payers.', null, 'Warning sirens are local public safety infrastructure, not FDA medical devices.', 'Tax-funded public safety sirens do not generate storm profits.'],
        explain: 'A **public good** is non-excludable and shared by the community, so governments typically fund it through taxes.'
      },
      {
        type: 'mc', skill: sGeBudget,
        stimulus: 'Practice national ledger (invented): At the beginning of Year 1, a country\'s national debt is $400 billion. During Year 1, tax revenue is $180 billion and government spending is $215 billion.',
        hint: 'Find Year 1\'s deficit first ($215B − $180B), then add it to starting debt.',
        stem: 'What is the country\'s **Year 1 deficit** and **ending national debt**?',
        choices: [
          'Deficit: $35B; Ending debt: $435B',
          'Surplus: $35B; Ending debt: $365B',
          'Deficit: $180B; Ending debt: $580B',
          'Deficit: $35B; Ending debt: $215B'
        ],
        answer: 0,
        coach: [null, 'Spending ($215B) exceeds revenue ($180B), creating a deficit that increases debt.', '$180B is total tax revenue, not the gap between spending and revenue.', 'Year 1 spending ($215B) adds to existing debt ($400B) via the $35B deficit.'],
        explain: 'Spending ($215B) − Revenue ($180B) = **$35B deficit**, raising ending debt from $400B to **$435B**.'
      },
      {
        type: 'mc', skill: sGeBudget,
        stimulus: 'A news headline reads: *"Congress Cut the Annual Budget Deficit by $100 Billion This Year!"*',
        hint: 'Remember the difference between a yearly shortfall and total accumulated borrowing.',
        stem: 'Assuming the remaining annual deficit is still greater than zero, what MUST be true about the total national debt?',
        choices: [
          'Total national debt fell by $100 billion.',
          'Total national debt stayed exactly the same.',
          'Total national debt still increased, though more slowly than last year.',
          'Total national debt was completely paid off.'
        ],
        answer: 2,
        coach: ['Total debt only falls when the government runs a surplus (spending less than revenue).', 'Whenever any deficit remains, the government still borrows to cover the gap.', null, 'Cutting part of a deficit does not eliminate accumulated prior debt.'],
        explain: 'As long as an annual **deficit** remains above zero, the government still borrows that year, so the **national debt still grows**—at a slower pace.'
      },
      {
        type: 'mc', skill: sGeFiscal,
        stimulus: 'To curb 7% inflation, the Federal Reserve decides to pull excess cash out of commercial banks so interest rates rise and borrowing slows.',
        hint: 'Ask whether buying or selling bonds takes cash out of banks.',
        stem: 'Which open-market action accomplishes this goal?',
        choices: [
          'Buying government bonds from banks',
          'Cutting federal income tax brackets',
          'Lowering the reserve requirement to 0%',
          'Selling government bonds to banks'
        ],
        answer: 3,
        coach: ['Buying bonds puts *more* cash into banks, lowering interest rates.', 'Tax brackets are fiscal policy set by Congress, not the Fed.', 'Lowering reserve requirements lets banks lend more, which adds to inflation.', null],
        explain: 'When the Federal Reserve **sells** government bonds, banks pay cash to the Fed, shrinking bank reserves and pushing interest rates up to cool inflation.'
      },
      {
        type: 'mc', skill: sGeFiscal,
        stimulus: 'During a recession, Congress passes a bill funding $60 billion in bridge repairs and sending $400 tax rebates to working households.',
        hint: 'Identify both the type of policy and its intended effect on total spending.',
        stem: 'How would economists classify this bill?',
        choices: [
          'Contractionary monetary policy',
          'Expansionary monetary policy',
          'Contractionary fiscal policy',
          'Expansionary fiscal policy'
        ],
        answer: 3,
        coach: ['Spending and tax bills passed by Congress are fiscal, not monetary.', 'Monetary policy is carried out by the Federal Reserve, not Congress.', 'Adding $60B in spending and cutting taxes expands demand rather than contracting it.', null],
        explain: 'Raising government spending and cutting taxes through Congress to boost a weak economy is **expansionary fiscal policy**.'
      },
      {
        type: 'mc', skill: sGeBudget,
        stem: 'A city places a **$2 per pack tax** specifically on cigarettes and uses the revenue to fund lung-health clinics. What type of tax is this?',
        choices: [
          'A progressive income tax',
          'A property tax',
          'An excise tax',
          'A capital-gains dividend'
        ],
        answer: 2,
        hint: 'Identify a targeted tax levied per unit on specific goods such as tobacco, alcohol, or gasoline.',
        coach: [
          'Income taxes apply to earnings, not packs of cigarettes.',
          'Property taxes apply to real estate value.',
          null,
          'Capital gains come from selling investments, not buying cigarettes.'
        ],
        explain: 'A per-unit tax placed on a specific commodity (like tobacco, alcohol, or gasoline) is an **excise tax**.'
      },
      {
        type: 'mc', skill: sGeFiscal,
        stem: 'According to **John Maynard Keynes**, why should governments generally **not** insist on cutting public spending to balance the budget in the middle of a severe depression?',
        choices: [
          'Because cutting public spending removes more demand and jobs from an already shrinking economy, deepening the downturn',
          'Because balanced budgets are banned by the U.S. Constitution',
          'Because excise taxes pay off all debt automatically during recessions',
          'Because monetary policy lowers property values to zero'
        ],
        answer: 0,
        hint: 'Ask what happens to total demand when *both* private consumers and government cut spending simultaneously.',
        coach: [
          null,
          'Nothing in the Constitution bans balanced budgets; Keynes made an economic demand argument.',
          'Recessions typically reduce tax collections rather than paying off debt automatically.',
          'Monetary policy does not reduce property values to zero.'
        ],
        explain: 'Keynes warned that cutting public spending during a downturn pulls even more demand out of the economy—worsening job losses and tax shortfalls.'
      }
    ]
  });

  /* ======================================================================
     LESSON 4: ss-personal-finance — Work, Credit, and Consumer Economics (15m)
     ====================================================================== */
  const sPfWork = 'Evaluate wages, taxes, and workforce changes';
  const sPfSave = 'Compare banking options, risk, and return';
  const sPfCredit = 'Calculate credit costs and compare loan terms';

  L({
    id: 'ss-personal-finance',
    guided: true,
    objectives: [
      'Distinguish gross pay from net pay, W-2 withholding from self-employment taxes, and cyclical from structural unemployment',
      'Compare banks and credit unions, and evaluate checking/savings accounts, CDs, bonds, and stocks by risk, liquidity, and return',
      'Compare loan offers using APR, loan term, and simple vs. compound interest',
      'Compare salary, hourly, and piecework pay, explain the National Labor Relations Board (NLRB), and distinguish producer from consumer goods'
    ],
    examples: {
      [sPfWork]: 'Wages, taxes, and workforce skills',
      [sPfSave]: 'Banking, saving, and investment risk',
      [sPfCredit]: 'Credit, interest rates, and borrowing costs'
    },
    body: `
      **Quick check** · Jordan earns **$22 per hour** and works a **40-hour** week. What is Jordan's weekly **gross pay** before any taxes or deductions are subtracted?

      :::solution Check your answer
      **$880** ($22 × 40 = $880). Actual take-home (**net**) pay will be smaller after taxes and benefit deductions.
      :::

      Now consider a major borrowing choice: you need **$6,000** for a reliable used car to commute to a new job. One lender offers **7.0% APR for 36 months** ($185/month), while another offers **6.5% APR for 48 months** ($142/month). Why isn't the lowest monthly payment always the cheapest loan overall? Predict your answer before reading on.

      :::solution Check your prediction
      Because stretching payments over **48 months instead of 36 months** gives interest an extra full year to accumulate—making the $142/month loan cost **$161 more** in total interest. You'll inspect the full table below.
      :::

      ## Wages, taxes, and workforce skills

      **Gross pay** is total earnings before deductions, whereas **net pay** (take-home pay) is what lands in your bank account after taxes, health premiums, or retirement contributions. Understanding how paychecks and job skills work protects you when comparing offers:

      - **Payroll withholding (W-2 employee):** Employers deduct federal/state income tax plus half of Social Security and Medicare taxes (**FICA**) each payday and pay the matching employer half directly.
      - **Self-employment tax (1099 contractor):** Independent contractors receive the full check upfront—no taxes withheld—so they must set aside money for quarterly income taxes and pay **both** halves of Social Security and Medicare taxes themselves.
      - **Structural vs. cyclical unemployment:** **Cyclical unemployment** happens when an economy-wide recession temporarily cuts hiring; **structural unemployment** happens when technology, automation, or shifting industries make old job skills obsolete, requiring **retraining** or new credentials.

      Why compare total compensation rather than hourly rate alone? A $26/hour 1099 gig with no benefits and double FICA taxes can leave less net income than a $24/hour W-2 job with employer health insurance and matched retirement savings.

      {{check:0}}

      ## Pay models, NLRB rights, and workplace goods

      Not every job pays the same way, and not every purchase in an economy serves the same purpose. Learning how employers structure wages, what federal labor law protects, and how economists classify workplace purchases helps you decode pay stubs and economics charts alike:

      - **Hourly wage:** Pay calculated per hour worked (for example, $20/hour). Under federal wage rules, eligible non-exempt hourly workers generally earn overtime pay—at least **1.5 times** their regular rate—for hours over 40 in a single workweek.
      - **Salary:** A fixed weekly, monthly, or annual amount (for example, $52,000/year) that does not fluctuate slightly with daily hours. Many salaried managerial and professional roles are legally exempt from overtime pay, though they often come with paid leave and benefits.
      - **Piecework pay:** Pay tied directly to output—a fixed dollar rate per unit made or task completed (such as $2 per box packed or $14 per shirt sewn), though employers still must meet legal minimum-wage rules across hours worked.
      - **National Labor Relations Board (NLRB):** Created by the 1935 National Labor Relations Act, this independent federal agency oversees secret-ballot union elections and enforces most private-sector workers' rights to organize unions, **bargain collectively** over wages and working conditions, and file charges against **unfair labor practices** (such as firing workers for discussing pay or unionizing).
      - **Consumer goods vs. producer goods:** **Consumer goods** are finished items bought by households for personal use (groceries, sneakers, a family microwave). **Producer goods** (also called **capital goods** or intermediate goods) are machines, tools, commercial vehicles, or raw materials bought by businesses to produce *other* goods or services for sale. The buyer and purpose decide the label: a pickup truck bought for weekend camping is a consumer good, whereas the same truck bought by a landscaping firm for job sites is a producer good.

      :::example Comparing pay models and classifying goods (invented figures)
      Suppose two packers work 45 hours in one week:
      1. **Hourly worker ($20/hr):** Earns $20 × 40 = $800 regular pay, plus $30 × 5 = $150 overtime pay = **$950 gross**.
      2. **Piecework worker ($1.80/box):** Packs 500 boxes during the week and earns $1.80 × 500 = **$900 gross**, regardless of overtime hours unless output drops below the statutory minimum-wage floor.
      Meanwhile, the warehouse's new **electric forklift** is a **producer good** (helping the business ship orders), while the **running shoes** packed inside those boxes are **consumer goods** bought for personal wear.
      :::

      {{check:4}}

      {{check:5}}

      ## Banking, saving, and investment risk

      **Liquidity** measures how quickly an asset can be turned into cash without losing value, while the **risk-return trade-off** means investments offering higher long-term potential returns usually carry wider short-term price swings. Choosing where to park emergency cash versus retirement savings depends on matching each goal to the right tool:

      - **Commercial banks vs. credit unions:** Commercial banks are for-profit corporations (FDIC-insured); **credit unions** are member-owned nonprofits (NCUA-insured) that often charge lower loan rates and fewer fees.
      - **Checking & savings accounts:** Highest liquidity and lowest risk—insured up to legal limits—paying modest interest.
      - **Certificates of Deposit (CDs):** Lock cash for a fixed term (such as 12 months) for slightly higher guaranteed interest, with an early-withdrawal penalty.
      - **Bonds & Stocks:** **Bonds** are loans to a government or company paying fixed interest (moderate risk); **stocks** represent partial ownership in a corporation, offering higher long-term growth potential alongside sharper short-term losses.

      If you watch the video, listen for how interest rates and compounding affect both savers building balances and borrowers carrying debt.

      {{video}}

      {{check:1}}

      ## Credit, interest rates, and borrowing costs

      **Principal** is the original amount borrowed, and **Annual Percentage Rate (APR)** is the standardized yearly cost of borrowing that includes interest plus required loan fees. **Simple interest** ($I = P \times r \times t$) charges interest only on the original principal, while **compound interest** charges (or pays) interest on the principal **plus** previously accumulated interest—growing savings faster over decades, yet making unpaid credit card balances snowball rapidly.

      ${carLoanComparison}

      :::example Comparing APR, term, and monthly payment
      Look at Options 1 and 2 in the table above. Option 2 has a slightly lower APR (6.5% vs. 7.0%) and a tempting **$142 monthly payment**. Yet stretching the loan from 36 to 48 months raises total interest from **$669 to $830**—costing **$161 extra** overall. Meanwhile, Option 3's **18% APR** pushes interest up to **$1,809** over 36 months. Always compare **total repaid** alongside the monthly payment.
      :::

      {{check:2}}

      ## Back to the used-car loan decision

      Return to the opening $6,000 car-loan decision using the practice comparison above:

      ${carLoanTable}

      Comparing APR, loan length, and total interest lets you choose based on your true borrowing cost rather than the lowest monthly sticker number.

      {{check:3}}
    `,
    checks: [
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'After a regional factory installs automated packaging lines, 90 manual packers are laid off permanently even though local hospitals and HVAC firms are actively hiring trained technicians.',
        stem: 'Which type of unemployment does this illustrate, and what response addresses it directly?',
        choices: [
          'Cyclical unemployment, fixed simply by waiting a few weeks for holiday sales',
          'Structural unemployment, addressed through job retraining and new credentials',
          'Self-employment tax mismatch, fixed by switching workers to 1099 contracts',
          'Deflationary unemployment caused by falling food prices'
        ],
        answer: 1,
        hint: 'Notice that other employers are hiring, yet the laid-off workers lack the technical skills needed.',
        coach: [
          'Jobs are available nearby, so this is not a temporary economy-wide downturn.',
          null,
          'Tax classification did not eliminate the packing jobs—automation did.',
          'Nothing in the scenario points to falling food prices.'
        ],
        explain: 'When automation replaces specific jobs while other fields need different skills, workers face **structural unemployment**, which requires **retraining**.'
      },
      {
        type: 'drag', skill: sPfSave,
        stem: 'Match each financial account or asset to its best description.',
        items: [
          'High liquidity for paying weekly bills; insured up to legal limits',
          'Locks cash for a set term at a fixed rate with an early-withdrawal penalty',
          'Ownership shares in a company with higher long-term growth potential and higher risk',
          'Member-owned nonprofit institution offering NCUA-insured accounts and often lower loan rates'
        ],
        targets: [
          { label: 'Checking account', answer: [0] },
          { label: 'Certificate of Deposit (CD)', answer: [1] },
          { label: 'Stocks', answer: [2] },
          { label: 'Credit union', answer: [3] }
        ],
        hint: 'Distinguish immediate cash access, locked-term savings, corporate ownership, and the nonprofit banking institution.',
        explain: 'Checking accounts maximize liquidity, CDs trade liquidity for a set rate, stocks represent risky ownership shares, and credit unions are member-owned nonprofits.'
      },
      {
        type: 'fill', skill: sPfCredit,
        stem: 'A borrower takes out a **$2,000** simple-interest loan at **6%** annual interest for **2 years** ($I = P \times r \times t$). How many dollars of interest are owed in total?',
        prefix: '$',
        answer: [240],
        hint: 'Multiply $2,000 × 0.06 × 2.',
        explain: '$2,000 × 0.06 = $120 interest per year; over 2 years, total simple interest is **$240**.'
      },
      {
        type: 'mc', skill: sPfCredit, stimulus: carLoanComparison, contextInLesson: true,
        stem: 'Using the car-loan table, why does **Option 2 (6.5% APR, 48 months)** cost more in total interest than **Option 1 (7.0% APR, 36 months)**?',
        choices: [
          'Option 2 charges a lower monthly payment for 12 extra months, giving interest more time to accrue.',
          'Option 2 actually has a higher APR than Option 1.',
          'Option 2 starts with a larger $6,830 principal instead of $6,000.',
          'Credit unions charge compound penalties whenever loans last over 24 months.'
        ],
        answer: 0,
        hint: 'Compare the loan lengths (36 months vs. 48 months) and total repaid columns.',
        coach: [
          null,
          '6.5% is lower than 7.0%.',
          'All three options borrow the exact same $6,000 principal.',
          'The table reflects standard amortization over 48 months, not a penalty fee.'
        ],
        explain: 'Even at a slightly lower 6.5% APR, paying over **48 months instead of 36 months** leaves principal unpaid for an extra year, lifting total interest from $669 to **$830**.'
      },
      {
        type: 'drag', skill: sPfWork,
        stem: 'Match each pay structure or workplace institution to its best description.',
        items: [
          'Fixed annual compensation that stays steady across regular workweeks',
          'Paid per hour worked, typically earning 1.5× overtime pay past 40 hours/week for non-exempt staff',
          'Paid a set dollar rate per unit sewn, packed, or delivered rather than per hour',
          'Federal agency protecting private-sector workers\' right to organize and bargain collectively'
        ],
        targets: [
          { label: 'Salary', answer: [0] },
          { label: 'Hourly wage', answer: [1] },
          { label: 'Piecework pay', answer: [2] },
          { label: 'NLRB (National Labor Relations Board)', answer: [3] }
        ],
        hint: 'Match fixed yearly pay, per-hour pay with overtime, per-unit output pay, and the federal labor board.',
        explain: '**Salaries** are fixed annual/monthly pay, **hourly wages** pay per hour (with non-exempt overtime past 40 hours), **piecework** pays per unit produced, and the **NLRB** enforces private-sector collective-bargaining rights.'
      },
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'Practice purchasing record (invented): On Tuesday, an appliance store sells two identical $1,400 commercial-grade espresso machines—one to Mia for her home kitchen, and one to Riverfront Café to brew drinks for paying customers.',
        stem: 'How do economists classify those two identical espresso machines?',
        choices: [
          'Both are consumer goods because both brew coffee.',
          'Both are producer goods because espresso machines cost over $1,000.',
          'Mia\'s machine is a consumer good, while Riverfront Café\'s machine is a producer good.',
          'Mia\'s machine is a producer good, while Riverfront Café\'s machine is a consumer good.'
        ],
        answer: 2,
        hint: 'Ask who is using each machine and whether it is for household enjoyment or business production.',
        coach: [
          'Classification depends on who buys the item and how it is used, not just what it makes.',
          'Price does not decide whether an item is a producer or consumer good.',
          null,
          'You reversed the buyer roles: households buy consumer goods and businesses buy producer goods.'
        ],
        explain: 'Mia uses hers for personal household enjoyment (**consumer good**), whereas Riverfront Café uses its machine as business equipment to sell drinks (**producer good**).'
      }
    ],
    keyPoints: [
      'Net pay equals gross pay minus taxes and deductions; 1099 contractors must pay both halves of FICA self-employment taxes and set aside income taxes themselves.',
      'Hourly workers earn pay per hour (plus overtime when eligible), salaried staff earn fixed pay, piecework pays per unit produced, and the NLRB enforces private-sector union and collective-bargaining rights.',
      'Producer (capital) goods help businesses produce other goods or services, while consumer goods are bought by households for personal use.',
      'Structural unemployment comes from skill mismatches and requires retraining, unlike temporary cyclical layoffs.',
      'Higher potential returns (stocks) carry greater short-term risk than insured savings, CDs, or bonds; credit unions are member-owned nonprofits.',
      'APR measures yearly borrowing cost; longer loan terms and compound interest on unpaid balances dramatically raise total interest paid.'
    ],
    quiz: [
      {
        type: 'mc', skill: sPfWork, followUp: true,
        stimulus: 'Practice job offer comparison (invented): Carlos receives two offers for 40 hours/week: Offer A is a W-2 job at $24/hour with employer-paid health insurance and payroll withholding. Offer B is a 1099 independent contract gig at $25/hour with no benefits, requiring Carlos to buy his own insurance and pay full self-employment taxes.',
        stem: 'Why might Offer B leave Carlos with **less** net disposable income than Offer A despite the higher hourly rate?',
        choices: [
          'Offer B pays only $1/hour more before taxes, while Carlos must cover his own health insurance and both halves of FICA taxes.',
          'W-2 employees never pay any federal income taxes.',
          '1099 contractors are legally barred from deducting business expenses.',
          'Offer A includes overtime pay automatically for 40 hours.'
        ],
        answer: 0,
        hint: 'Compare the small $1/hour gross gap ($40/week) against health insurance and self-employment taxes.',
        coach: [
          null,
          'W-2 workers still pay federal income taxes via withholding.',
          'Independent contractors can actually deduct eligible business expenses, though taxes and insurance still weigh heavily.',
          'Standard overtime applies after 40 hours per week, not at 40 hours.'
        ],
        explain: 'At 40 hours/week, $1/hour extra adds only $40 gross per week—far less than the typical cost of private health insurance and the employer half of **FICA self-employment taxes**.'
      },
      {
        type: 'mc', skill: sPfCredit, followUp: true,
        stimulus: 'Practice statement (invented): Priya carries a **$2,400** balance on a store credit card at **24% APR** (2% monthly). This month, she pays only the $60 minimum payment, leaving the rest unpaid as new interest compounds monthly.',
        prediction: 'Before reading the choices, predict whether paying only the minimum keeps most of Priya\'s payment going toward principal or toward interest.',
        predictionHint: 'Compute 2% of $2,400 ($48) and compare that monthly interest charge to her $60 payment.',
        stem: 'What happens to Priya\'s $2,400 principal balance after that $60 payment?',
        choices: [
          'Her principal drops by $60 down to $2,340.',
          'Her principal disappears because 24% APR is simple annual interest billed only once a year.',
          'Her monthly payment covers $60 of principal with zero interest charged.',
          'Interest eats up $48 of the payment, so her principal shrinks by only $12 (to $2,388).'
        ],
        answer: 3,
        hint: 'Multiply $2,400 × 0.02 (2% monthly rate) to find this month\'s interest charge first.',
        coach: [
          'Interest must be paid first before principal shrinks.',
          'Credit cards calculate interest monthly on unpaid balances, compounding costs.',
          'Any unpaid revolving card balance accrues monthly interest.',
          null
        ],
        explain: 'At 2% per month, interest is $2,400 × 0.02 = **$48**. Out of her $60 payment, $48 covers interest and only **$12** reduces principal, leaving **$2,388**.'
      },
      {
        type: 'mc', skill: sPfSave, followUp: true,
        stimulus: 'Maya is 28 and wants to invest $5,000 she will not touch for 25 years until retirement. Meanwhile, she keeps $3,000 in an emergency fund for sudden car repairs.',
        stem: 'Which pairing best matches **liquidity** and the **risk-return trade-off** to Maya\'s two goals?',
        choices: [
          'Keep the emergency fund in stocks for maximum growth; put the 25-year retirement fund in a zero-interest checking account.',
          'Put both funds into 5-year CDs so neither can be withdrawn during an emergency.',
          'Keep the emergency fund in an FDIC- or NCUA-insured savings account; invest the 25-year fund mainly in diversified stocks.',
          'Keep both funds in physical cash at home so inflation helps them grow.'
        ],
        answer: 2,
        hint: 'Emergency money needs instant access and safety; 25-year money can weather short-term market swings for higher long-term growth.',
        coach: [
          'Stocks can drop right when a car breaks down, and checking accounts lose purchasing power to inflation over 25 years.',
          'Locking emergency cash in a 5-year CD creates penalties when fast access is needed.',
          null,
          'Inflation *reduces* the buying power of idle cash over time.'
        ],
        explain: 'An insured **savings account** gives high liquidity and safety for emergencies, while diversified **stocks** harness higher long-term expected growth over a 25-year horizon.'
      },
      {
        type: 'fill', skill: sPfWork,
        stimulus: 'Practice paystub (invented): Elena earns **$1,050** in weekly gross pay. Deductions take **$168** for federal and state income tax, **$80** for FICA taxes, and **$42** for health insurance.',
        stem: 'What is Elena\'s weekly **net (take-home) pay**?',
        prefix: '$',
        answer: [760],
        hint: 'Add the three deductions ($168 + $80 + $42) and subtract from $1,050.',
        explain: 'Total deductions are $168 + $80 + $42 = $290. Net pay is $1,050 − $290 = **$760**.'
      },
      {
        type: 'dropdown', skill: sPfSave,
        stem: 'Unlike a for-profit commercial bank, a [[0]] is a member-owned nonprofit insured by the NCUA. Compared with a savings account, a [[1]] usually offers higher expected long-term returns in exchange for higher short-term price risk.',
        blanks: [
          { options: ['credit union', 'payday lender', 'mortgage broker'], answer: 0 },
          { options: ['checking account', 'stock fund', '3-month CD'], answer: 1 }
        ],
        hint: 'Match member-owned nonprofit to credit union, and higher long-term return/risk to stocks.',
        explain: 'A **credit union** is member-owned and nonprofit, and a **stock fund** offers higher long-term return potential with higher short-term risk.'
      },
      {
        type: 'drag', skill: sPfCredit,
        stem: 'Sort each credit practice into **Lowers Total Borrowing Cost** or **Raises Total Borrowing Cost**.',
        items: [
          'Paying the full credit card statement balance every month',
          'Choosing a 60-month car loan over a 36-month loan at the same APR',
          'Shopping at a local credit union for a lower APR before signing at a dealer',
          'Making only minimum payments on an 22% APR store card'
        ],
        targets: [
          { label: 'Lowers Total Borrowing Cost', answer: [0, 2] },
          { label: 'Raises Total Borrowing Cost', answer: [1, 3] }
        ],
        hint: 'Lower APRs, shorter terms, and full monthly payoffs save interest; longer terms and minimum payments multiply interest.',
        explain: 'Paying balances in full and securing a lower APR **lower total cost**, whereas stretching loan terms or paying minimums on high-APR balances **raises total cost**.'
      },
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'Practice labor case (invented): Warehouse employees at a private distribution center discuss pay scales during unpaid lunch breaks and begin collecting signatures for a union election. A supervisor warns employees that anyone signing union cards will lose weekend shifts.',
        stem: 'Which federal agency handles complaints over this threat, and what right is protected under federal labor law?',
        choices: [
          'The Federal Reserve, which regulates private bank interest rates',
          'The National Labor Relations Board (NLRB), which protects private-sector workers\' right to organize and bargain collectively without retaliation',
          'The Securities and Exchange Commission (SEC), which sets hourly overtime multipliers',
          'The U.S. Census Bureau, which counts seasonal warehouse jobs every ten years'
        ],
        answer: 1,
        hint: 'Recall which 1935 federal agency investigates unfair labor practices involving union organizing.',
        coach: [
          'The Federal Reserve oversees monetary policy and banks, not workplace union elections.',
          null,
          'The SEC oversees stock and bond markets, not overtime or union organizing.',
          'The Census Bureau gathers population and economic data rather than enforcing labor law.'
        ],
        explain: 'The **National Labor Relations Board (NLRB)** enforces the National Labor Relations Act, guarding private-sector employees against retaliation when discussing wages, organizing unions, or bargaining collectively.'
      },
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'Practice factory log (invented): A furniture workshop buys raw oak lumber, an industrial wood planer, and a bottle of break-room dish soap for staff lunches, while nearby families buy finished dining tables from the workshop\'s showroom.',
        stem: 'Which pairing correctly separates **producer goods** from **consumer goods**?',
        choices: [
          'Oak lumber and the industrial wood planer are producer goods; finished dining tables bought by families are consumer goods.',
          'Finished dining tables bought by families are producer goods; oak lumber is a consumer good.',
          'All four items are consumer goods because a furniture store sells them.',
          'Only raw lumber is a producer good; industrial machinery always counts as a consumer good.'
        ],
        answer: 0,
        hint: 'Match business inputs and machinery to producer goods, and household purchases to consumer goods.',
        coach: [
          null,
          'Families buying dining tables for home meals are buying final consumer goods.',
          'Businesses buying lumber and planers to manufacture tables are purchasing producer (capital/intermediate) goods.',
          'Industrial machinery bought to produce goods for sale is a classic producer (capital) good.'
        ],
        explain: 'Inputs and equipment used by a business to create products (**oak lumber** and an **industrial wood planer**) are **producer goods**, whereas finished **dining tables** bought by families are **consumer goods**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'Darius leaves a salaried office job (W-2) to work full-time as an independent freelance electrician (1099) earning $60,000 a year.',
        hint: 'Recall what happens to Social Security and Medicare (FICA) payroll taxes when you have no employer.',
        stem: 'Which tax responsibility changes for Darius as a 1099 contractor?',
        choices: [
          'He no longer owes any Social Security or Medicare taxes.',
          'His clients automatically withhold his federal income tax for him.',
          'He pays taxes only once every five years.',
          'He must set aside quarterly taxes and pay both the employee and employer shares of FICA.'
        ],
        answer: 3,
        coach: ['Independent contractors still owe Social Security and Medicare taxes.', 'Clients pay 1099 contractors gross fees without tax withholding.', 'Self-employed workers generally pay quarterly estimated taxes.', null],
        explain: 'Without an employer matching half of FICA or withholding payroll taxes, 1099 contractors owe **self-employment tax** (both halves of FICA) and make quarterly estimated payments.'
      },
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'Practice workforce note (invented): During a nationwide slowdown, home construction drops sharply for 14 months, temporarily putting skilled carpenters out of work until housing orders rebound.',
        hint: 'Does this layoff stem from outdated skills or an economy-wide recession?',
        stem: 'What type of unemployment did these carpenters experience?',
        choices: [
          'Cyclical unemployment',
          'Structural unemployment',
          'Voluntary retirement',
          'Natural monopoly displacement'
        ],
        answer: 0,
        coach: [null, 'Their carpentry skills were not obsolete—demand fell temporarily with the business cycle.', 'They lost work due to an industry slowdown, not retirement.', 'Monopoly regulation does not cause nationwide construction downturns.'],
        explain: 'Temporary layoffs caused by an economy-wide downturn in spending are **cyclical unemployment**.'
      },
      {
        type: 'mc', skill: sPfSave,
        stimulus: 'Rosa wants a safe place for $4,000 she plans to use for college tuition in 18 months. She knows she will not touch the money before then, and wants slightly more interest than a regular savings account.',
        hint: 'Look for an insured fixed-term deposit that matches her 18-month timeline.',
        stem: 'Which option best fits Rosa\'s 18-month goal with near-zero risk?',
        choices: [
          'An 18-month Certificate of Deposit (CD)',
          'Individual tech startup stocks',
          'A high-APR credit card cash advance',
          'Keeping $4,000 in an unlocked checking account at 0% interest'
        ],
        answer: 0,
        coach: [null, 'Individual stocks can lose value sharply over a short 18-month window.', 'A cash advance is expensive debt, not a savings tool.', 'A 0% checking account earns less interest than a CD and makes spending too tempting.'],
        explain: 'An **18-month CD** locks in a guaranteed, insured rate higher than typical checking/savings while matching her exact 18-month tuition timeline.'
      },
      {
        type: 'mc', skill: sPfSave,
        stimulus: 'Compare two accounts: Account X is an insured savings account paying 3% per year. Account Y is a diversified U.S. stock index fund averaging 8% per year over 20 years, though it fell 18% in one bad year.',
        hint: 'Connect risk level with potential long-term return.',
        stem: 'Which economic rule do Accounts X and Y illustrate?',
        choices: [
          'Higher liquidity always produces higher long-term returns.',
          'The risk-return trade-off: higher expected return comes with higher short-term risk.',
          'Savings accounts carry more price volatility than stocks.',
          'Diversified stocks guarantee at least 8% every single year.'
        ],
        answer: 1,
        coach: ['Savings is more liquid yet earns less (3% vs. 8% long-term).', null, 'Savings accounts hold steady dollar balances; stocks fluctuate.', 'An 8% long-term average includes years with steep drops like −18%.'],
        explain: 'The **risk-return trade-off** explains why stocks offer higher average long-term returns only in exchange for accepting short-term losses.'
      },
      {
        type: 'mc', skill: sPfCredit,
        stimulus: 'A payday store advertises: *"Borrow $500 for 2 weeks for just a $75 fee!"* Meanwhile, a credit union personal loan for $500 costs $12 in total interest over two months.',
        hint: 'Compare the cost per dollar borrowed and look at annualized rates (APR).',
        stem: 'Why do consumer disclosures require lenders to print the **APR** prominently on loan agreements?',
        choices: [
          'To hide small two-week fees inside fine print',
          'To guarantee that all lenders charge the exact same interest rate',
          'Because APR ignores loan fees completely',
          'So borrowers can compare the true yearly cost of loans with different fees and lengths'
        ],
        answer: 3,
        coach: ['APR exposes high short-term fees instead of hiding them.', 'Lenders set very different APRs; disclosures let shoppers compare them.', 'By law, APR includes both interest and standard loan fees.', null],
        explain: 'Printing the standardized **APR** lets borrowers compare the true annualized cost (interest plus fees) across different loan lengths—revealing how costly a $75 two-week fee really is.'
      },
      {
        type: 'mc', skill: sPfCredit,
        stimulus: 'Practice loan note (invented): Marcus borrows **$3,000** at **5% simple annual interest** for **3 years** to buy workshop tools.',
        hint: 'Use $I = P \times r \times t$ with $P = 3000$, $r = 0.05$, and $t = 3$.',
        stem: 'What is the **total amount** (principal plus interest) Marcus must repay over the 3 years?',
        choices: [
          '$3,150',
          '$450',
          '$3,450',
          '$3,500'
        ],
        answer: 2,
        coach: ['$3,150 includes only 1 year of interest ($150), not 3 years.', '$450 is the interest alone; add the $3,000 principal for total repaid.', null, 'Check 3,000 × 0.05 × 3 = 450, so total is 3,450.'],
        explain: 'Simple interest is $3,000 × 0.05 × 3 = **$450**. Adding the $3,000 principal gives **$3,450** total repaid.'
      },
      {
        type: 'mc', skill: sPfWork,
        stimulus: 'Practice job posting (invented): An assembly shop offers workers a choice between **$18/hour** (with 1.5× overtime pay past 40 hours) or **piecework pay of $3 per finished wiring harness**.',
        hint: 'Calculate weekly earnings under each option for 44 hours and 280 harnesses.',
        stem: 'In a busy 44-hour week where Devon finishes **280 wiring harnesses**, which pay option yields higher gross pay and by how much?',
        choices: [
          'Hourly pay yields $828 vs. $840 piecework, so piecework pays $12 more.',
          'Piecework pays $840 vs. $792 hourly, so piecework pays $48 more.',
          'Hourly pay yields $864 vs. $840 piecework, so hourly pays $24 more.',
          'Hourly pay yields $900 vs. $840 piecework, so hourly pays $60 more.'
        ],
        answer: 0,
        coach: [null, 'Which hours earn a higher rate?', 'What hourly rate does the shop offer after 40 hours?', 'Check whether you counted the last four hours twice.'],
        explain: 'The first 40 hours earn 40 × $18 = $720. Each extra hour earns 1.5 × $18 = $27, so the last four add $108. Hourly pay totals $828. Making 280 harnesses earns 280 × $3 = $840. **Piecework pays $12 more** this week.'
      }
    ]
  });

  /* ======================================================================
     LESSON 5: ss-trade — Trade and the Global Economy (15m)
     ====================================================================== */
  const sTrAdvantage = 'Apply specialization and comparative advantage to trade';
  const sTrBalance = 'Calculate and interpret balance of trade data';
  const sTrPolicy = 'Compare free trade and protectionist policies';

  L({
    id: 'ss-trade',
    guided: true,
    objectives: [
      'Explain how uneven resources, specialization, and comparative advantage make trade mutually beneficial',
      'Calculate balance of trade from export and import figures to identify a trade surplus or trade deficit',
      'Evaluate the trade-offs of tariffs, import quotas, subsidies, and free-trade agreements'
    ],
    examples: {
      [sTrAdvantage]: 'Specialization and comparative advantage',
      [sTrBalance]: 'Exports, imports, and balance of trade',
      [sTrPolicy]: 'Free trade, tariffs, and trade-offs'
    },
    body: `
      **Quick check** · Last year, a country sold **$85 billion** in goods to buyers abroad (**exports**) and bought **$100 billion** in goods from abroad (**imports**). Did more dollars flow out for imports or in from exports, and by how many billion?

      :::solution Check your answer
      **$15 billion more flowed out for imports** ($100B − $85B = $15B).
      :::

      Now read this public-hearing record from Oakridge and weigh the competing viewpoints:

      > ${oakridgeTariffScenario}

      How do economists evaluate whether a 25% tariff helps or hurts a community overall? Predict your answer before checking below.

      :::solution Check your prediction
      Tariffs create **concentrated benefits** for the protected domestic factory and its workers, alongside **spread-out costs** for households paying higher prices—and risks of **retaliatory tariffs** hurting local exporters like soybean farmers.
      :::

      ## Specialization and comparative advantage

      Nations trade because natural resources, climate, technology, and worker skills are distributed unevenly around the globe. **Specialization** means focusing production on goods a region makes most efficiently and trading for the rest. Even if one country can make *more* of every product (**absolute advantage**), trade still benefits both partners when each specializes in its **comparative advantage**—the good it produces at a **lower opportunity cost**.

      Why does *lower opportunity cost* matter more than raw speed or total output? Look at two countries dividing 100 worker-hours between wheat and winter jackets:

      ${compAdvTable}

      :::example Computing comparative advantage
      Notice that Country North has an **absolute advantage** in both goods (200 vs. 120 wheat; 100 vs. 30 jackets). Yet look at what each gives up to make 1 jacket:
      - **Country North:** 200 ÷ 100 = **2 bushels of wheat** given up per jacket.
      - **Country South:** 120 ÷ 30 = **4 bushels of wheat** given up per jacket.

      Because Country North gives up less wheat per jacket (2 < 4), **Country North has the comparative advantage in jackets**, while **Country South** gives up only 1/4 jacket per bushel of wheat (vs. 1/2 in North), giving **Country South the comparative advantage in wheat**. Both gain if North focuses on jackets and South focuses on wheat.
      :::

      {{check:0}}

      ## Exports, imports, and balance of trade

      **Exports** are goods and services produced domestically and sold to foreign buyers, while **imports** are goods and services bought from foreign producers. A country's **balance of trade** equals **Exports minus Imports**: when exports exceed imports, the nation runs a **trade surplus**; when imports exceed exports, it runs a **trade deficit**.

      ${tradeDataBlock}

      Why read both exports and imports before judging a country's economy? A trade deficit means consumers and firms bought more foreign goods than they sold abroad—often reflecting strong domestic spending or imports of affordable electronics and factory parts—while trade surpluses occur when export demand exceeds import spending.

      {{check:1}}

      ## Free trade, tariffs, and trade-offs

      **Free trade** removes government barriers so goods cross borders without extra taxes or limits, lowering prices for consumers and opening foreign markets to exporters. **Protectionism** shields domestic industries from foreign competition using three main tools:

      - **Tariff:** A tax placed on imported goods, raising their retail price so domestic producers can compete more easily.
      - **Import quota:** A strict cap on the *quantity* of a foreign product allowed into the country each year.
      - **Subsidy:** A direct government payment or tax break given to domestic producers to lower their production costs.

      If you watch the video, listen for the difference between a tariff (a price tax) and a quota (a quantity limit), and why trade policies always create winners and losers inside the same country.

      {{video}}

      {{check:2}}

      ## Back to the Oakridge chair tariff

      Return to the Oakridge hearing record:

      > ${oakridgeTariffScenario}

      Trade policy rarely offers a painless yes-or-no choice: voters and lawmakers must weigh concentrated job protection in one factory against higher prices for thousands of families and potential export losses for farmers.

      {{check:3}}
    `,
    checks: [
      {
        type: 'mc', skill: sTrAdvantage, stimulus: compAdvTable, contextInLesson: true,
        stem: 'Using the production table, why should **Country South** specialize in **wheat** and trade with Country North for jackets?',
        choices: [
          'Country South produces more wheat per 100 hours than Country North.',
          'Country South gives up fewer jackets per bushel of wheat (0.25 vs. 0.50), giving it a comparative advantage in wheat.',
          'Country North cannot produce wheat at all in its climate.',
          'Comparative advantage requires Country South to make zero wheat and only jackets.'
        ],
        answer: 1,
        hint: 'Compare how many jackets each country sacrifices to produce 1 bushel of wheat (30/120 vs. 100/200).',
        coach: [
          'Country North produces 200 bushels vs. 120 in South—North has the absolute advantage in wheat.',
          null,
          'Country North can produce 200 bushels of wheat; it chooses jackets because of lower opportunity cost.',
          'The calculation showed Country North has the lower opportunity cost in jackets, not South.'
        ],
        explain: 'Country South sacrifices **0.25 jackets** per bushel of wheat (30 ÷ 120), whereas Country North sacrifices **0.50 jackets** (100 ÷ 200). Lower opportunity cost gives Country South the **comparative advantage in wheat**.'
      },
      {
        type: 'fill', skill: sTrBalance, stimulus: tradeDataBlock, contextInLesson: true,
        stem: 'In the 2024 trade bar chart, Country A exported $140B in machinery and $95B in farm products ($235B total), and imported $180B in electronics and $120B in apparel ($300B total). What was the size of Country A\'s **2024 trade deficit** in billions of dollars?',
        prefix: '$',
        suffix: 'billion',
        answer: [65],
        hint: 'Subtract total exports ($235B) from total imports ($300B).',
        explain: 'Exports ($235B) − Imports ($300B) = −$65B, meaning a **trade deficit of $65 billion**.'
      },
      {
        type: 'dropdown', skill: sTrPolicy,
        stem: 'When a government places a **$5 tax on every imported pair of shoes**, that policy is a [[0]]. When it instead limits foreign shoemakers to shipping at most **500,000 pairs per year**, that policy is an [[1]].',
        blanks: [
          { options: ['tariff', 'import quota', 'subsidy'], answer: 0 },
          { options: ['tariff', 'import quota', 'export bonus'], answer: 1 }
        ],
        hint: 'A tax per imported unit is a tariff; a hard limit on total quantity is a quota.',
        explain: 'A tax on imports is a **tariff**, while a cap on total quantity allowed across the border is an **import quota**.'
      },
      {
        type: 'mc', skill: sTrPolicy, stimulus: oakridgeTariffScenario, contextInLesson: true,
        stem: 'Based only on the Oakridge hearing record, which statement accurately summarizes the trade-off of the proposed 25% chair tariff?',
        choices: [
          'It protects Oakridge factory jobs at zero cost to consumers or farmers.',
          'It lowers chair prices by $40 per chair while increasing U.S. soybean exports.',
          'It aims to protect about 240 factory jobs while raising chair prices for households and risking retaliatory tariffs on soybean exports.',
          'It eliminates all international trade in agricultural products.'
        ],
        answer: 2,
        hint: 'Include all three groups mentioned in the hearing record: factory workers, households, and soybean farmers.',
        coach: [
          'The hearing record explicitly notes $40 higher chair prices and soybean export risks.',
          'Higher tariffs raise prices rather than cutting them by $40.',
          null,
          'Retaliatory tariffs harm soybean exports; they do not outlaw all farm trade.'
        ],
        explain: 'The record documents both the benefit (**protecting ~240 factory jobs**) and the costs (**$40 higher chair prices** for buyers and **retaliatory tariff risk** for soybean exporters).'
      }
    ],
    keyPoints: [
      'Countries gain from trade by specializing in goods where they hold a comparative advantage (lower opportunity cost), even if one partner holds an absolute advantage in everything.',
      'Balance of trade = Exports − Imports; Exports > Imports creates a trade surplus, while Imports > Exports creates a trade deficit.',
      'Protectionist tools include tariffs (taxes on imports), quotas (quantity limits), and subsidies (payments to domestic firms).',
      'Trade barriers help protected domestic producers keep jobs and sales, while raising consumer prices and risking retaliatory tariffs against export industries.'
    ],
    quiz: [
      {
        type: 'mc', skill: sTrAdvantage, followUp: true,
        stimulus: `**Practice Output Table (Invented): Goods Produced in One Week**\n\n| Region | Tons of Rice | Pairs of Boots | Opportunity cost of 1 pair of boots |\n|---|---:|---:|---|\n| **Region A** | 80 tons | 40 pairs | 2 tons of rice |\n| **Region B** | 90 tons | 15 pairs | 6 tons of rice |`,
        stem: 'Which region holds the **comparative advantage** in producing **boots**, and why?',
        choices: [
          'Region B, because it produces 90 tons of rice in one week',
          'Region B, because it makes fewer boots per week',
          'Neither region, because Region B has an absolute advantage in rice',
          'Region A, because it gives up only 2 tons of rice per pair of boots compared with 6 tons in Region B'
        ],
        answer: 3,
        hint: 'Comparative advantage goes to whichever region gives up *less* of the other good.',
        coach: [
          '90 tons of rice shows absolute advantage in rice, not comparative advantage in boots.',
          'Making fewer boots raises Region B\'s opportunity cost (6 tons of rice per boot), rather than giving it an advantage.',
          'Absolute advantage in one good does not prevent mutual gains from comparative advantage.',
          null
        ],
        explain: 'Region A gives up **2 tons of rice** per pair of boots while Region B gives up **6 tons**, so **Region A** holds the comparative advantage in boots.'
      },
      {
        type: 'mc', skill: sTrPolicy, followUp: true,
        stimulus: 'Practice trade briefing (invented): A country relies on imported steel to build farm tractors and washing machines. Congress passes a **30% tariff** on all imported steel.',
        prediction: 'Before checking the options, predict how a 30% steel tariff affects domestic steel mills versus domestic tractor and appliance makers.',
        predictionHint: 'Steel mills sell steel; tractor makers *buy* steel as an input.',
        stem: 'What is the most likely immediate effect of the 30% tariff on imported steel?',
        choices: [
          'Domestic steel mills gain orders, while domestic tractor and appliance makers face higher input costs.',
          'Tractor and appliance prices drop immediately because steel becomes cheaper.',
          'Domestic steel mills lose business because foreign steel becomes tax-free.',
          'Foreign steel imports surge because buyers prefer paying the 30% tax.'
        ],
        answer: 0,
        hint: 'Ask who *sells* steel and who *buys* steel to build finished products.',
        coach: [
          null,
          'A 30% tariff makes steel *more* expensive, raising costs for factories that use steel.',
          'A tariff taxes foreign steel, making domestic steel relatively more competitive.',
          'A 30% tax discourages imports rather than causing them to surge.'
        ],
        explain: 'Tariffs shield **domestic steel producers** from foreign price competition, yet raise material costs for **downstream manufacturers** (tractor and appliance makers) and their customers.'
      },
      {
        type: 'fill', skill: sTrBalance, followUp: true,
        stimulus: 'Practice trade summary (invented): In 2024, Country K exported **$190 billion** in medical equipment and software, and imported **$162 billion** in fuel and consumer goods.',
        stem: 'What was Country K\'s **balance of trade surplus** in billions of dollars?',
        prefix: '$',
        suffix: 'billion',
        answer: [28],
        hint: 'Subtract imports ($162B) from exports ($190B).',
        explain: 'Exports ($190B) − Imports ($162B) = **+$28 billion**, a **$28 billion trade surplus**.'
      },
      {
        type: 'mc', skill: sTrBalance,
        stimulus: `**Practice Trade Ledger (Invented): Riverton Port Partner Countries ($ Millions)**\n\n| Trading partner | Exports sent ($M) | Imports received ($M) |\n|---|---:|---:|\n| Partner X | $420 | $390 |\n| Partner Y | $310 | $460 |\n| Partner Z | $270 | $270 |`,
        stem: 'With which trading partner does Riverton Port show a **trade deficit**, and by how much?',
        choices: [
          'Partner X, deficit of $30 million',
          'Partner Z, deficit of $270 million',
          'Partner Y, deficit of $150 million',
          'Partner Y, surplus of $150 million'
        ],
        answer: 2,
        hint: 'Look for the row where Imports received exceed Exports sent.',
        coach: [
          'For Partner X, exports ($420M) exceed imports ($390M)—that is a $30M surplus.',
          'For Partner Z, exports equal imports ($270M = $270M), so trade is balanced.',
          null,
          'Because imports ($460M) exceed exports ($310M), Partner Y is a deficit, not a surplus.'
        ],
        explain: 'With Partner Y, imports ($460M) exceed exports ($310M) by **$150 million**, creating a **$150 million trade deficit**.'
      },
      {
        type: 'dropdown', skill: sTrAdvantage,
        stem: 'When a nation focuses its workforce on industries where it has the lowest [[0]], and trades for other products, total combined output [[1]] compared with each country making everything alone.',
        blanks: [
          { options: ['opportunity cost', 'retail price', 'import tariff'], answer: 0 },
          { options: ['rises', 'shrinks', 'stays frozen'], answer: 0 }
        ],
        hint: 'Recall the definition of comparative advantage and the reason nations trade.',
        explain: 'Specializing where **opportunity cost** is lowest (comparative advantage) allows total combined output to **rise** for both trading partners.'
      },
      {
        type: 'drag', skill: sTrPolicy,
        stem: 'Match each trade tool to how it works in practice.',
        items: [
          'A 15% border tax collected on imported washing machines',
          'A cap limiting foreign sugar imports to 200,000 tons per year',
          'A federal grant paying local solar firms $200 per panel manufactured',
          'A treaty eliminating border taxes between three neighboring countries'
        ],
        targets: [
          { label: 'Tariff', answer: [0] },
          { label: 'Import Quota', answer: [1] },
          { label: 'Subsidy', answer: [2] },
          { label: 'Free-Trade Agreement', answer: [3] }
        ],
        hint: 'Distinguish a border tax (tariff), quantity limit (quota), government payout (subsidy), and barrier-removal pact (free-trade agreement).',
        explain: 'A 15% import tax is a **tariff**, a 200,000-ton cap is an **import quota**, a $200-per-panel payout is a **subsidy**, and eliminating border taxes among partners is a **free-trade agreement**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sTrAdvantage,
        stimulus: 'Country P can build 50 tractors or 100 bicycles with 1,000 labor hours. Country Q can build 20 tractors or 80 bicycles with 1,000 labor hours.',
        hint: 'Calculate how many bicycles each country gives up to make 1 tractor (100/50 vs. 80/20).',
        stem: 'Which country has the **comparative advantage** in building **tractors**?',
        choices: [
          'Country P, because 1 tractor costs only 2 bicycles (vs. 4 bicycles in Country Q)',
          'Country Q, because 1 tractor costs only 2 bicycles',
          'Country Q, because it makes fewer tractors overall',
          'Neither country, because Country P makes more of both goods'
        ],
        answer: 0,
        coach: [null, 'Check Country Q\'s ratio: 80 bicycles ÷ 20 tractors = 4 bicycles per tractor, not 2.', 'Giving up 4 bicycles per tractor is a *higher* opportunity cost than 2.', 'Even when one nation has an absolute advantage in both, each still holds a comparative advantage in one good.'],
        explain: 'Country P sacrifices **2 bicycles** per tractor (100 ÷ 50), whereas Country Q sacrifices **4 bicycles** (80 ÷ 20)—giving **Country P** the comparative advantage in tractors.'
      },
      {
        type: 'mc', skill: sTrAdvantage,
        stimulus: 'Costa Rica grows bananas and coffee beans year-round in a tropical climate, while Canada grows wheat efficiently on vast northern plains and harvests softwood timber. Both countries trade regularly.',
        hint: 'Look at the primary driver of specialization in this example.',
        stem: 'What economic principle best explains why Costa Rica and Canada benefit from this trade?',
        choices: [
          'Identical climates force countries to compete on the same crops.',
          'Uneven distribution of natural resources encourages regional specialization and trade.',
          'Import quotas prevent countries from exporting agricultural goods.',
          'Trade works only when both countries share the same currency.'
        ],
        answer: 1,
        coach: ['Their climates are opposite, not identical.', null, 'Quotas restrict trade rather than explaining mutually beneficial specialization.', 'Countries trade across different currencies every day.'],
        explain: '**Uneven climate and natural resources** allow each country to specialize in what it grows efficiently and trade for the rest.'
      },
      {
        type: 'mc', skill: sTrBalance,
        stimulus: 'Practice data (invented): In 2024, Country T sold **$540 billion** in exports and purchased **$615 billion** in imports.',
        hint: 'Calculate Exports − Imports ($540B − $615B).',
        stem: 'What was Country T\'s balance of trade in 2024?',
        choices: [
          'A trade surplus of $75 billion',
          'A trade deficit of $540 billion',
          'A balanced trade of $0',
          'A trade deficit of $75 billion'
        ],
        answer: 3,
        coach: ['Imports ($615B) exceeded exports ($540B), so it is a deficit, not a surplus.', '$540B is total exports, not the difference between exports and imports.', '615 does not equal 540.', null],
        explain: 'Exports ($540B) − Imports ($615B) = −$75B, which is a **trade deficit of $75 billion**.'
      },
      {
        type: 'mc', skill: sTrBalance,
        stimulus: 'Practice trade chart summary (invented): From 2021 to 2024, Country L\'s annual exports rose from $120B to $180B while its annual imports stayed flat at $150B each year.',
        hint: 'Compare exports and imports in 2021 ($120B vs. $150B) and in 2024 ($180B vs. $150B).',
        stem: 'How did Country L\'s balance of trade change between 2021 and 2024?',
        choices: [
          'It shifted from a $30B trade deficit in 2021 to a $30B trade surplus in 2024.',
          'It stayed in a $30B trade deficit the entire time.',
          'It shifted from a $30B surplus in 2021 to a $30B deficit in 2024.',
          'Its imports must have fallen to zero by 2024.'
        ],
        answer: 0,
        coach: [null, 'By 2024, exports ($180B) passed imports ($150B).', 'In 2021, exports ($120B) were *less* than imports ($150B)—a deficit.', 'Imports stayed flat at $150B.'],
        explain: 'In 2021, $120B exports − $150B imports = **−$30B deficit**. By 2024, $180B exports − $150B imports = **+$30B surplus**.'
      },
      {
        type: 'mc', skill: sTrPolicy,
        stimulus: 'To help domestic dairy farmers compete against cheaper imported cheese, a government pays its own dairy farms $0.30 per gallon of milk produced rather than taxing foreign cheese at the border.',
        hint: 'Identify the protectionist tool that gives direct payments to domestic producers.',
        stem: 'Which policy tool is this government using?',
        choices: [
          'An import tariff',
          'An import quota',
          'A domestic subsidy',
          'A trade embargo'
        ],
        answer: 2,
        coach: ['The passage says it did *not* tax foreign cheese at the border.', 'An import quota limits imported quantity rather than paying domestic farms.', null, 'An embargo halts trade completely rather than paying domestic farmers per gallon.'],
        explain: 'Paying domestic producers directly to lower their costs is a **subsidy**.'
      },
      {
        type: 'mc', skill: sTrPolicy,
        stimulus: 'Two neighboring countries sign a free-trade agreement eliminating tariffs on farm machinery and electronics between them.',
        hint: 'Ask what happens to cross-border costs and export opportunities when tariffs disappear.',
        stem: 'Which outcome is a widely documented trade-off of removing tariffs?',
        choices: [
          'Consumers often pay lower prices, while some domestic firms facing new foreign rivals lose sales.',
          'Both consumer prices and import taxes rise sharply.',
          'Exporting factories automatically close because tariffs were removed.',
          'No products can legally cross the border anymore.'
        ],
        answer: 0,
        coach: [null, 'Eliminating tariffs lowers—not raises—import taxes and consumer prices.', 'Exporters generally *gain* buyers when foreign tariffs on their goods disappear.', 'Free-trade agreements open borders rather than closing them.'],
        explain: 'Removing tariffs typically **lowers consumer prices** and expands export markets, while increasing competitive pressure on **some domestic producers**.'
      }
    ]
  });
})();
