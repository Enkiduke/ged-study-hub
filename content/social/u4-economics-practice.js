/* Extra practice · Social Studies Unit 4. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u4-economics.js exactly.
   All scenarios, schedules, ledgers and hearing statements are invented practice data unless a real source is named. */
(function () {
  'use strict';
  const P = window.GED.practice;

  const firewoodTable = `**Practice market schedule (invented): Lakeview Campground Firewood**

| Price per bundle ($) | Quantity demanded (bundles) | Quantity supplied (bundles) |
|---:|---:|---:|
| $5 | 900 | 300 |
| $7 | 750 | 450 |
| $9 | 600 | 600 |
| $11 | 450 | 750 |`;

  P('ss-econ-basics', [
    {
      type: 'mc',
      skill: 'Analyze scarcity, factors of production, and opportunity cost',
      stimulus: `**Practice scenario (invented):** Rosa owns a taco truck and has one open Saturday. She ranks her three options by what each is worth to her:

1. Cater a company picnic for about **$650** in profit
2. Sell outside a minor-league ballpark for an estimated **$480** in profit
3. Take the day off to rest

She can choose only one, and she books the company picnic.`,
      stem: 'What is Rosa\'s **opportunity cost** of catering the picnic?',
      choices: [
        'The $650 profit from the company picnic',
        'A day of rest',
        'The estimated $480 ballpark profit',
        'The ballpark profit and the day of rest combined'
      ],
      answer: 2,
      hint: 'Opportunity cost is the single best option she passed up.',
      why: [
        'The $650 is the benefit of the option she chose, not what she gave up.',
        'Rest is her third choice, not her best alternative.',
        'Correct: selling at the ballpark is her next-best option, so its $480 profit is what she gives up.',
        'Opportunity cost counts only the single best alternative, not every option left behind.'
      ],
      explain: 'Rosa chose the picnic. Her **next-best** option was the ballpark, so her opportunity cost is the **$480** she could have earned there. Resting ranked lower, so it is not part of the opportunity cost.'
    },
    {
      type: 'multi',
      skill: 'Analyze scarcity, factors of production, and opportunity cost',
      stimulus: '**Practice business profile (invented):** Harbor Cycle Works builds bicycles. It uses welding robots on its assembly line, cools its paint booth with water pumped from a nearby river, keeps **$200,000** from a bank loan in its checking account to buy parts later, ships bikes in a company delivery van, and employs 35 assemblers.',
      stem: 'Which items are **capital** as a factor of production? Select all that apply.',
      choices: [
        'The welding robots',
        'The river water used for cooling',
        'The $200,000 held in the checking account',
        'The company delivery van',
        'The 35 assemblers'
      ],
      answer: [0, 3],
      hint: 'Capital means human-made tools and equipment, not money.',
      why: [
        'Correct: robots are human-made machines used to produce bikes.',
        'River water comes from nature, so it is land (a natural resource).',
        'Money is financial capital that can buy tools; economists do not count cash itself as physical capital.',
        'Correct: a delivery van is human-made equipment the business uses to deliver its product.',
        'Workers supply human effort, which is labor.'
      ],
      explain: 'The **welding robots** and the **delivery van** are human-made equipment used to produce and deliver goods, so they are **capital**. River water is **land**, the assemblers are **labor**, and the $200,000 in the bank is money that could buy capital later but is not capital itself.'
    },
    {
      type: 'mc',
      skill: 'Explain how supply, demand, and incentives shape prices',
      stimulus: '**Practice grocery report (invented):** Over three months, the shelf price of ground coffee in Lakeview supermarkets rose from **$9 to $13** a bag after a poor harvest overseas. The price of tea bags did not change.',
      stem: 'What is the most likely effect on the **demand for tea bags** in Lakeview?',
      choices: [
        'Demand for tea rises because some shoppers switch to it in place of costlier coffee.',
        'Demand for tea falls because hot drinks as a group now cost more.',
        'The supply of tea falls because coffee growers had a poor harvest.',
        'Nothing changes, because the price of tea itself stayed the same.'
      ],
      answer: 0,
      hint: 'Can tea stand in for coffee for some shoppers?',
      why: [
        'Correct: tea is a substitute for coffee, so a higher coffee price gives shoppers an incentive to buy more tea.',
        'Only coffee became costlier; tea is now relatively cheaper, not more expensive.',
        'The poor harvest was for coffee, not tea, so tea supply is not directly affected.',
        'A change in the price of a substitute shifts demand even when the good\'s own price is unchanged.'
      ],
      explain: 'Coffee and tea are **substitutes**. When coffee jumps from $9 to $13, some shoppers respond to that price incentive by switching to tea, so the **demand for tea increases** even though the price of tea did not change.'
    },
    {
      type: 'dropdown',
      skill: 'Explain how supply, demand, and incentives shape prices',
      stem: 'A state offers households a **$1,500 rebate** for installing an electric heat pump. For buyers, the rebate acts as [[0]]. It [[1]] the demand for heat pumps, which tends to push their market price [[2]] in the short run.',
      blanks: [
        { options: ['a tariff', 'an incentive', 'a quota'], answer: 1 },
        { options: ['decreases', 'increases', 'does not change'], answer: 1 },
        { options: ['up', 'down'], answer: 0 }
      ],
      hint: 'A rebate lowers what buyers pay in the end. How do buyers respond, and what happens to price when more buyers compete for the same supply?',
      explain: 'The rebate is an **incentive**: it lowers the buyer\'s final cost, so more households want heat pumps at every sticker price. Demand **increases**, and with supply unchanged in the short run, the market price tends to go **up**.'
    },
    {
      type: 'mc',
      skill: 'Explain how supply, demand, and incentives shape prices',
      stimulus: '**Practice industry note (invented):** A new automated process cuts the cost of making LED light bulbs by 30%. Shopper interest in LED bulbs stays about the same.',
      stem: 'Which outcome is most likely in the LED bulb market?',
      choices: [
        'Demand increases, so the price of LED bulbs rises.',
        'Supply decreases, so the price of LED bulbs rises.',
        'Demand decreases because cheaper bulbs seem lower in quality.',
        'Supply increases, so the equilibrium price of LED bulbs falls.'
      ],
      answer: 3,
      hint: 'Lower production costs change the behavior of sellers, not buyers.',
      why: [
        'The note says shopper interest stayed the same, so demand did not change.',
        'Lower costs make producing bulbs more profitable, which raises supply rather than lowering it.',
        'Nothing in the note suggests shoppers changed their view of quality.',
        'Correct: cheaper production lets makers offer more bulbs at every price, so supply rises and price falls.'
      ],
      explain: 'A 30% cost cut gives producers an incentive to make more bulbs at every price, so **supply increases**. With demand unchanged, the larger supply pushes the **equilibrium price down**.'
    },
    {
      type: 'fill',
      skill: 'Read equilibrium, surpluses, and shortages on a graph',
      stimulus: firewoodTable,
      stem: 'At a price of **$5 per bundle**, how large is the **shortage** of firewood?',
      suffix: 'bundles',
      answer: [600],
      hint: 'At $5, compare how many bundles campers want with how many sellers offer.',
      explain: 'At $5, campers demand **900** bundles but sellers supply only **300**. The shortage is 900 − 300 = **600 bundles**.'
    },
    {
      type: 'mc',
      skill: 'Read equilibrium, surpluses, and shortages on a graph',
      stimulus: firewoodTable,
      stem: 'The park board sets a **maximum legal price of $7** per bundle. What market condition results?',
      choices: [
        'A surplus of 300 bundles',
        'A shortage of 300 bundles',
        'A shortage of 750 bundles',
        'Equilibrium at 600 bundles'
      ],
      answer: 1,
      hint: 'Is $7 above or below the price where quantity demanded equals quantity supplied?',
      why: [
        'At $7, campers want more than sellers offer, so there is no surplus.',
        'Correct: at $7, 750 bundles are demanded but only 450 supplied, a shortage of 300.',
        '750 is the quantity demanded at $7; subtract the 450 supplied to find the gap.',
        'Equilibrium (600 bundles) occurs at $9, not at $7.'
      ],
      explain: 'Equilibrium is at **$9** (600 demanded = 600 supplied). A legal cap of $7 holds the price **below** equilibrium: campers demand 750 bundles while sellers supply 450, so there is a **shortage of 300 bundles**.'
    },
    {
      type: 'drag',
      skill: 'Read equilibrium, surpluses, and shortages on a graph',
      stimulus: '**Practice graph description (invented):** On a supply and demand graph for bottled water at a summer fair, the downward-sloping demand curve and upward-sloping supply curve cross at a price of **$2.00** and a quantity of **1,000 bottles**.',
      stem: 'Sort each pricing situation into the market condition it creates.',
      items: [
        'Vendors charge $3.50 a bottle',
        'Vendors charge $1.00 a bottle',
        'Vendors charge $2.00 a bottle',
        'A fair rule caps the price at $1.25 a bottle'
      ],
      targets: [
        { label: 'Surplus', answer: [0] },
        { label: 'Shortage', answer: [1, 3] },
        { label: 'Equilibrium', answer: [2] }
      ],
      hint: 'Compare each price with the $2.00 crossing point.',
      explain: 'Any price **above** $2.00 (such as $3.50) means sellers offer more than buyers want, a **surplus**. Prices **below** $2.00 ($1.00 or a $1.25 cap) mean buyers want more than sellers offer, a **shortage**. At exactly **$2.00**, quantity supplied equals quantity demanded: **equilibrium**.'
    }
  ]);

  P('ss-markets', [
    {
      type: 'mc',
      skill: 'Compare traditional, command, market, and mixed economies',
      stimulus: `**Practice planning document (invented): Republic of Varnia, Ministry of Light Industry, Directive 14**

"For the coming year, the Eastern Shoe Combine shall produce 2.4 million pairs of work boots. The retail price in all state stores is fixed at 18 crowns per pair. Factory managers who fall short of the quota will be replaced."`,
      stem: 'Which economic system does this directive best illustrate?',
      choices: [
        'A market economy, because the boots are sold in stores for money',
        'A traditional economy, because the boots follow a long-standing design',
        'A mixed economy, because consumers still decide whether to buy boots',
        'A command economy, because government planners set both output and price'
      ],
      answer: 3,
      hint: 'Who decides how many boots get made and what they cost?',
      why: [
        'Using money and stores happens in every modern system; the key is who sets output and price.',
        'The directive says nothing about custom or inherited methods.',
        'In this directive the state, not buyers and sellers, sets quantity and price, which goes beyond a mixed system.',
        'Correct: a ministry sets the production quota and fixes the retail price, the core features of a command economy.'
      ],
      explain: 'The ministry decides **how much** to produce (a 2.4-million-pair quota) and **what price** to charge (18 crowns). Central planners making those decisions is the defining feature of a **command economy**.'
    },
    {
      type: 'dropdown',
      skill: 'Compare traditional, command, market, and mixed economies',
      stem: 'In a [[0]] economy, the questions of what to produce and for whom are answered mainly by consumer spending and business profits. In a [[1]] economy, those questions are answered mainly by custom and the roles people inherit from earlier generations.',
      blanks: [
        { options: ['command', 'market', 'traditional'], answer: 1 },
        { options: ['traditional', 'mixed', 'command'], answer: 0 }
      ],
      hint: 'Match buyers and profits to one system and heritage to another.',
      explain: 'Consumer spending and profit signals guide a **market** economy. Custom and inherited roles guide a **traditional** economy.'
    },
    {
      type: 'mc',
      skill: 'Compare traditional, command, market, and mixed economies',
      stimulus: `*From An Inquiry into the Nature and Causes of the Wealth of Nations, Book IV, Chapter II (1776), by Scottish economist Adam Smith, describing a merchant deciding how to invest his money:*

> "...he intends only his own gain, and he is in this, as in many other cases, led by an invisible hand to promote an end which was no part of his intention."`,
      stem: 'Which statement best expresses Smith\'s idea in this excerpt?',
      choices: [
        'Government officials must guide each merchant\'s investments to protect the public.',
        'People pursuing their own gain in markets can benefit society without intending to.',
        'Merchants should invest out of concern for the nation rather than for profit.',
        'Unplanned private trade usually leads to waste and shortages.'
      ],
      answer: 1,
      hint: 'The merchant "intends only his own gain," yet he promotes an end he did not plan. What is that end?',
      why: [
        'The "invisible hand" works without official direction; Smith is not calling for government guidance.',
        'Correct: the merchant seeks only his own gain, yet is led to promote a wider good he never intended.',
        'Smith says the merchant intends only his own gain, and that this still leads to a good result.',
        'Smith argues the opposite: self-interested choices produce a beneficial result.'
      ],
      explain: 'Smith says the merchant **"intends only his own gain"** but is **"led by an invisible hand"** to promote a goal that was not his intention, namely benefits to society. This idea supports **market** coordination through self-interest rather than central planning.'
    },
    {
      type: 'mc',
      skill: 'Analyze competition, monopolies, and regulated utilities',
      stimulus: '**Practice business profile (invented):** Granite Ridge Inc. owns the only quarry in the country that produces a rare blue stone used in luxury countertops. No other company can obtain the stone, and Granite Ridge raised its price 40% last year while losing few buyers.',
      stem: 'Which term best describes Granite Ridge\'s market position?',
      choices: [
        'A monopoly protected by control of a key resource',
        'An oligopoly of a few closely watched rival quarries',
        'A regulated natural monopoly like a water or power network',
        'A competitive market with many sellers of similar stone'
      ],
      answer: 0,
      hint: 'Count the sellers, then ask what keeps rivals out.',
      why: [
        'Correct: one seller controls the only source of the stone, a barrier that keeps rivals out.',
        'An oligopoly has a few large sellers; here there is only one.',
        'A natural monopoly exists because one network is cheapest to build; nothing here is a shared network or government-regulated rate.',
        'No other company can get the stone, so there are no competing sellers.'
      ],
      explain: 'Granite Ridge is the **only seller**, and owning the sole quarry is a **barrier to entry**. That makes it a **monopoly**. The 40% price increase with few lost buyers shows its pricing power. It is not a natural monopoly, which comes from the low cost of a single network such as pipes or power lines.'
    },
    {
      type: 'multi',
      skill: 'Analyze competition, monopolies, and regulated utilities',
      stimulus: '**Practice utility profile (invented):** Clearwater Gas Company delivers natural gas to homes and businesses in the city of Fenwick.',
      stem: 'Which details describe Clearwater as a **regulated natural monopoly**? Select all that apply.',
      choices: [
        'A single network of underground gas pipes reaches every home in the city.',
        'Building a second, parallel pipe network would roughly double the cost of serving the same customers.',
        'Dozens of small sellers offer nearly identical gas service on every street.',
        'A state commission must approve any increase in the rates Clearwater charges.',
        'Customers can switch to a rival gas provider any month at no cost.'
      ],
      answer: [0, 1, 3],
      hint: 'Look for one network, high cost of duplicating it, and government oversight of prices.',
      why: [
        'Correct: one shared network serving everyone is the basis of a natural monopoly.',
        'Correct: duplicate networks would waste money, which is why one provider is most efficient.',
        'Many small sellers describe a competitive market, not a monopoly.',
        'Correct: government approval of rates is the "regulated" part.',
        'Easy switching among rivals means competition, not a monopoly.'
      ],
      explain: 'A **natural monopoly** exists when one network (such as gas pipes) can serve a whole area more cheaply than two or more. Because customers have no alternative, governments **regulate its rates**, for example through a state commission. Many sellers or easy switching would describe competition instead.'
    },
    {
      type: 'mc',
      skill: 'Interpret GDP, inflation, and the business cycle',
      stimulus: `**Practice price data (invented): Eastport Household Basket**

| Year | Cost of the same basket of goods |
|---|---:|
| Year 1 | $200 |
| Year 2 | $210 |`,
      stem: 'What was Eastport\'s **inflation rate** from Year 1 to Year 2?',
      choices: [
        '10%',
        'About 4.8%',
        '5%',
        '210%'
      ],
      answer: 2,
      hint: 'Divide the change in cost by the starting cost.',
      why: [
        '$10 is the dollar increase, not the percent increase.',
        'This divides by the new cost ($210) instead of the starting cost ($200).',
        'Correct: ($210 − $200) ÷ $200 = 0.05, or 5%.',
        '$210 is the new cost level, not a rate of change.'
      ],
      explain: 'Inflation rate = change ÷ starting value = ($210 − $200) ÷ $200 = 10 ÷ 200 = **0.05 = 5%**. The same goods cost 5% more, so each dollar buys a little less.'
    },
    {
      type: 'fill',
      skill: 'Interpret GDP, inflation, and the business cycle',
      stimulus: '**Practice data (invented):** The island nation of Corvel produced **$72 billion** in final goods and services last year. Its population is **4.5 million** people.',
      stem: 'What was Corvel\'s **GDP per capita** last year?',
      prefix: '$',
      answer: [16000],
      hint: 'Divide GDP by population. Write both numbers out in full or cancel the same powers of ten.',
      explain: 'GDP per capita = GDP ÷ population = $72,000,000,000 ÷ 4,500,000 = **$16,000** per person. (Shortcut: 72,000 ÷ 4.5 = 16,000, after dividing both numbers by 1 million.)'
    },
    {
      type: 'mc',
      skill: 'Interpret GDP, inflation, and the business cycle',
      stimulus: `**Practice economic data (invented): Region of Tallis**

| Year | Real output index | Unemployment rate |
|---|---:|---:|
| 2030 | 120 | 4.0% |
| 2031 | 126 | 3.6% |
| 2032 | 123 | 4.9% |
| 2033 | 117 | 7.2% |
| 2034 | 119 | 6.5% |`,
      stem: 'Which description best fits the data?',
      choices: [
        'The economy expanded every year because the index stayed above 100.',
        'A trough in 2031 was followed by recovery through 2033.',
        'Prices fell from 2031 to 2033, showing deflation.',
        'A peak in 2031 was followed by contraction to a trough in 2033 and recovery in 2034.'
      ],
      answer: 3,
      hint: 'Find the highest and lowest output values, then check which way unemployment moved.',
      why: [
        'Expansion means output is rising; the index fell in 2032 and 2033 even though it stayed above 100.',
        '2031 is the highest output value, a peak rather than a trough.',
        'The table shows output and unemployment, not prices, so it cannot show deflation.',
        'Correct: output peaks at 126 in 2031, falls to 117 in 2033 as unemployment rises, then begins to recover.'
      ],
      explain: 'Output rises to a **peak** of 126 in 2031 (unemployment lowest at 3.6%). It **contracts** through 2033 to a **trough** of 117 while unemployment climbs to 7.2%. In 2034, output rises to 119 and unemployment falls, the start of **recovery**.'
    }
  ]);

  P('ss-gov-econ', [
    {
      type: 'mc',
      skill: 'Explain government economic roles and consumer protections',
      stimulus: '**Practice case (invented):** Dana spends four years developing a low-cost water filter. A federal patent gives her the exclusive right to make and sell the design for up to 20 years, and courts can order copycat companies to stop.',
      stem: 'Which government economic role does the patent system mainly serve?',
      choices: [
        'Providing a public good that no one can be kept from using',
        'Protecting property rights so people have an incentive to invent and invest',
        'Providing a social safety net for workers who lose their jobs',
        'Using monetary policy to control the money supply'
      ],
      answer: 1,
      hint: 'What does the patent let Dana keep?',
      why: [
        'A patent does the opposite: it lets Dana keep others from using her design.',
        'Correct: patents protect ownership of an invention, so inventors can profit from the time and money they invest.',
        'A safety net supports people during hardship; a patent protects an invention.',
        'Monetary policy is the Federal Reserve\'s management of interest rates and money, not patents.'
      ],
      explain: 'A patent is a legal **property right** over an invention. Because courts will stop copycats, Dana can earn a return on her four years of work. Protecting that ownership gives people an **incentive to invent and invest**.'
    },
    {
      type: 'drag',
      skill: 'Explain government economic roles and consumer protections',
      stem: 'Sort each government action by the economic role it serves.',
      items: [
        'Unemployment insurance payments to a worker after a layoff',
        'A lighthouse that warns every passing ship away from rocks',
        'A court ordering a buyer to pay for goods under a signed contract',
        'Food assistance for a low-income family',
        'National defense'
      ],
      targets: [
        { label: 'Public good', answer: [1, 4] },
        { label: 'Social safety net', answer: [0, 3] },
        { label: 'Protecting property rights', answer: [2] }
      ],
      hint: 'Ask whether each action benefits everyone at once, supports households in hardship, or enforces ownership and agreements.',
      explain: 'A **lighthouse** and **national defense** protect everyone, whether or not each person pays, so they are **public goods**. **Unemployment insurance** and **food assistance** cushion households in hard times, forming the **social safety net**. Enforcing a **contract** in court protects **property rights**.'
    },
    {
      type: 'mc',
      skill: 'Explain government economic roles and consumer protections',
      stimulus: '**Practice news item (invented):** The two largest hospital chains in a state, which together run 70% of its hospitals, announce plans to merge. Insurers warn that prices for surgeries could rise.',
      stem: 'Which federal agency is most directly responsible for reviewing whether this merger would reduce competition?',
      choices: [
        'The Food and Drug Administration (FDA)',
        'The Federal Deposit Insurance Corporation (FDIC)',
        'The Occupational Safety and Health Administration (OSHA)',
        'The Federal Trade Commission (FTC)'
      ],
      answer: 3,
      hint: 'Which agency handles unfair competition and mergers?',
      why: [
        'The FDA regulates the safety of food, medicines and medical products, not competition between companies.',
        'The FDIC insures bank deposits.',
        'OSHA sets and enforces workplace safety standards.',
        'Correct: the FTC can challenge mergers that would reduce competition and raise prices.'
      ],
      explain: 'The concern is that combining two dominant chains would reduce **competition** and raise prices. The **FTC** reviews mergers like this and can challenge those that harm consumers.'
    },
    {
      type: 'fill',
      skill: 'Analyze government budgets, deficits, and national debt',
      stimulus: `**Practice national budget (invented): Country Merrow, One Fiscal Year ($ billions)**

| Revenue source | Amount |
|---|---:|
| Individual income taxes | $1,180 |
| Payroll taxes | $850 |
| Corporate income taxes | $260 |
| Excise and other taxes | $210 |

Total government spending for the year: **$2,860 billion**`,
      stem: 'What was Merrow\'s **budget deficit** for the year?',
      prefix: '$',
      suffix: 'billion',
      answer: [360],
      hint: 'Add all revenue sources first, then compare the total with spending.',
      explain: 'Total revenue = $1,180 + $850 + $260 + $210 = **$2,500 billion**. Deficit = spending − revenue = $2,860 − $2,500 = **$360 billion**.'
    },
    {
      type: 'mc',
      skill: 'Analyze government budgets, deficits, and national debt',
      stimulus: `**Practice ledger (invented): Country Hale ($ billions)**

National debt at the start of Year 1: **$900 billion**

| Year | Tax revenue | Government spending |
|---|---:|---:|
| Year 1 | $300 | $340 |
| Year 2 | $320 | $345 |
| Year 3 | $360 | $345 |`,
      stem: 'Which statement is supported by the ledger?',
      choices: [
        'The debt rose in Years 1 and 2, fell in Year 3, and ended at $950 billion.',
        'The debt fell in Year 2 because the deficit was smaller than in Year 1.',
        'The debt ended at $980 billion because all three years added to it.',
        'The debt ended at $900 billion because the Year 3 surplus erased the earlier deficits.'
      ],
      answer: 0,
      hint: 'Find each year\'s deficit or surplus, then add or subtract it from the running debt.',
      why: [
        'Correct: deficits of $40B and $25B raise the debt to $965B, and a $15B surplus lowers it to $950B.',
        'A smaller deficit still adds to the debt; Year 2 debt rose from $940B to $965B.',
        'Year 3 was a surplus ($360B revenue vs. $345B spending), which reduces debt rather than adding to it.',
        'The $15B surplus is far smaller than the $65B in earlier deficits.'
      ],
      explain: 'Year 1: $340 − $300 = $40B deficit → debt $940B. Year 2: $345 − $320 = $25B deficit → debt $965B. Year 3: $360 − $345 = **$15B surplus** → debt falls to **$950B**. Only a surplus reduces the debt; a shrinking deficit still adds to it.'
    },
    {
      type: 'dropdown',
      skill: 'Distinguish fiscal policy from monetary policy',
      stem: 'A temporary payroll-tax cut passed by Congress and signed by the President is [[0]] policy. When the Federal Reserve raises the reserve requirement, it is using [[1]] policy, and the move is [[2]] because banks will have less money to lend.',
      blanks: [
        { options: ['monetary', 'fiscal'], answer: 1 },
        { options: ['monetary', 'fiscal'], answer: 0 },
        { options: ['contractionary', 'expansionary'], answer: 0 }
      ],
      hint: 'Taxing and spending belong to one toolkit; reserves and interest rates belong to the other. Less lending speeds up or slows down spending?',
      explain: 'Changing taxes through Congress and the President is **fiscal** policy. Changing reserve requirements is a Federal Reserve tool, so it is **monetary** policy. Higher reserve requirements leave banks less to lend, which slows spending, so the move is **contractionary**.'
    },
    {
      type: 'mc',
      skill: 'Distinguish fiscal policy from monetary policy',
      stem: 'Prices have risen 7% in the past year. Which action is an example of **contractionary monetary policy**?',
      choices: [
        'Congress cuts federal highway spending by $30 billion.',
        'The Federal Reserve lowers the interest rate it charges banks.',
        'The Federal Reserve sells government bonds to banks.',
        'The Treasury mails tax-rebate checks approved by Congress.'
      ],
      answer: 2,
      hint: 'You need a Federal Reserve action that pulls money out of the banking system.',
      why: [
        'Cutting spending is contractionary, but it is fiscal policy by Congress, not monetary policy.',
        'Lowering rates makes borrowing cheaper, which is expansionary.',
        'Correct: selling bonds draws cash out of banks, raising interest rates and slowing lending.',
        'Rebate checks are fiscal policy and add spending power, which is expansionary.'
      ],
      explain: 'Monetary policy is run by the **Federal Reserve**. When the Fed **sells government bonds**, banks pay for them with reserves, leaving less money to lend. Interest rates rise and spending slows, which is **contractionary** and helps cool inflation.'
    },
    {
      type: 'multi',
      skill: 'Distinguish fiscal policy from monetary policy',
      stimulus: '**Practice news roundup (invented):** Five economic actions were announced in the same month.',
      stem: 'Which actions are examples of **fiscal policy**? Select all that apply.',
      choices: [
        'Congress extends unemployment benefits by 13 weeks.',
        'The President signs a law cutting income-tax rates.',
        'The Federal Reserve buys $50 billion in government bonds.',
        'The Federal Reserve raises its benchmark interest rate.',
        'Congress approves $20 billion for new school buildings.'
      ],
      answer: [0, 1, 4],
      hint: 'Fiscal policy is about taxing and spending decided by Congress and the President.',
      why: [
        'Correct: extending benefits is a federal spending decision by Congress.',
        'Correct: changing tax rates by law is fiscal policy.',
        'Buying bonds is an open-market operation by the Federal Reserve, which is monetary policy.',
        'Setting interest rates is a Federal Reserve tool, which is monetary policy.',
        'Correct: approving construction funds is government spending, which is fiscal policy.'
      ],
      explain: '**Fiscal policy** uses taxes and government spending set by **Congress and the President**: extended benefits, a tax cut and school construction funds. Bond purchases and interest-rate changes come from the **Federal Reserve**, so they are **monetary policy**.'
    }
  ]);

  P('ss-personal-finance', [
    {
      type: 'fill',
      skill: 'Evaluate wages, taxes, and workforce changes',
      stimulus: '**Practice timesheet (invented):** Jordan is an hourly warehouse worker paid **$22 per hour**, with overtime at 1.5 times his regular rate for hours over 40 in a week. Last week he worked **47 hours**.',
      stem: 'What was Jordan\'s **gross pay** for the week?',
      prefix: '$',
      answer: [1111],
      hint: 'Pay the first 40 hours at the regular rate and the remaining hours at the overtime rate.',
      explain: 'Regular pay: 40 × $22 = $880. Overtime rate: $22 × 1.5 = $33, and 47 − 40 = 7 overtime hours, so 7 × $33 = $231. Gross pay = $880 + $231 = **$1,111**.'
    },
    {
      type: 'mc',
      skill: 'Evaluate wages, taxes, and workforce changes',
      stimulus: '**Practice regional report (invented):** Over five years, three coal-fired power plants in Pine County close as utilities switch to natural gas and wind power. About 600 plant workers lose their jobs, while a new wind farm nearby cannot find enough certified turbine technicians. The national economy grows steadily during this time.',
      stem: 'Which type of unemployment do the plant workers face, and which response addresses it most directly?',
      choices: [
        'Cyclical unemployment; the Federal Reserve should cut interest rates.',
        'Cyclical unemployment; the workers should wait for the next expansion.',
        'Structural unemployment; a program to train and certify turbine technicians.',
        'Structural unemployment; a tariff on imported natural gas.'
      ],
      answer: 2,
      hint: 'Is the job loss caused by a recession, or by a lasting change in the industry?',
      why: [
        'The national economy is growing, so this is not recession-driven (cyclical) unemployment.',
        'The coal jobs are gone for good; an expansion will not bring them back.',
        'Correct: the industry changed permanently, and retraining matches workers to the jobs now available.',
        'The shift is toward gas and wind; taxing imported gas would not restore coal jobs or build new skills.'
      ],
      explain: 'The plants closed because the **energy industry changed**, not because of a recession, so this is **structural unemployment**. The best direct response is **retraining**, such as certifying workers for the turbine jobs that are going unfilled.'
    },
    {
      type: 'mc',
      skill: 'Evaluate wages, taxes, and workforce changes',
      stimulus: '**Simplified tax note for this item:** A W-2 employee pays **7.65%** of wages in Social Security and Medicare (FICA) taxes, and the employer pays a matching 7.65%. A 1099 independent contractor pays the full **15.3%** self-employment tax on earnings. Ignore all other taxes and adjustments.',
      stem: 'On **$1,000** of earnings, how much **more** Social Security and Medicare tax does the contractor pay than the employee?',
      choices: [
        '$76.50',
        '$153.00',
        '$7.65',
        '$0, because both pay the same rate'
      ],
      answer: 0,
      hint: 'Find each person\'s tax on $1,000, then subtract.',
      why: [
        'Correct: $153.00 − $76.50 = $76.50.',
        '$153.00 is the contractor\'s total tax, not the difference.',
        'This uses 0.765% instead of 7.65%; check the decimal place.',
        'The contractor pays both halves (15.3%), while the employee pays only half (7.65%).'
      ],
      explain: 'Contractor: 15.3% × $1,000 = $153.00. Employee: 7.65% × $1,000 = $76.50. Difference: $153.00 − $76.50 = **$76.50**. A 1099 contractor pays the employer\'s half as well, which is one reason a higher hourly rate may not mean higher take-home pay.'
    },
    {
      type: 'dropdown',
      skill: 'Compare banking options, risk, and return',
      stem: 'Marisol owns three assets: $2,000 in a checking account, $5,000 in a 5-year certificate of deposit (CD), and a house. The **most liquid** of these is the [[0]], and the **least liquid** is the [[1]].',
      blanks: [
        { options: ['house', 'CD', 'checking account'], answer: 2 },
        { options: ['checking account', 'house', 'CD'], answer: 1 }
      ],
      hint: 'Liquidity means how quickly an asset can become spendable cash without losing value.',
      explain: 'Money in a **checking account** can be spent immediately, so it is the most liquid. A CD can be cashed early but usually with a penalty. A **house** must be listed and sold, which can take weeks or months and involves fees, so it is the least liquid.'
    },
    {
      type: 'mc',
      skill: 'Compare banking options, risk, and return',
      stimulus: '**Practice savings record (invented):** Theo deposits **$1,000** in a savings account that pays **5% interest compounded once a year**. He makes no other deposits or withdrawals.',
      stem: 'What is Theo\'s balance after **2 years**?',
      choices: [
        '$1,100.00',
        '$1,050.00',
        '$1,105.00',
        '$1,102.50'
      ],
      answer: 3,
      hint: 'In Year 2, interest is earned on the Year 1 ending balance, not just the original $1,000.',
      why: [
        'This is simple interest ($50 each year); compounding also pays interest on the first year\'s interest.',
        '$1,050 is the balance after only 1 year.',
        'This takes 5% of $1,100 for Year 2; the Year 1 ending balance is $1,050.',
        'Correct: $1,000 × 1.05 = $1,050, then $1,050 × 1.05 = $1,102.50.'
      ],
      explain: 'Year 1: $1,000 × 0.05 = $50 interest → $1,050. Year 2: $1,050 × 0.05 = $52.50 interest → **$1,102.50**. The extra $2.50 compared with simple interest is interest earned on interest.'
    },
    {
      type: 'mc',
      skill: 'Compare banking options, risk, and return',
      stimulus: '**Practice investing scenario (invented):** Kai has $6,000 to invest for retirement 30 years away. **Option 1:** buy $6,000 of stock in one regional airline. **Option 2:** buy $6,000 of a stock index fund that holds small shares of 500 companies across many industries.',
      stem: 'Why does Option 2 carry **less risk** than Option 1?',
      choices: [
        'Index funds are insured by the FDIC against market losses.',
        'With money spread over many companies, one company\'s failure has a small effect.',
        'Index funds pay a fixed, guaranteed interest rate like a CD.',
        'Stocks in a single company cannot lose value over 30 years.'
      ],
      answer: 1,
      hint: 'What happens to each option if the airline goes bankrupt?',
      why: [
        'FDIC insurance covers bank deposits, not stocks or funds that hold stocks.',
        'Correct: spreading money across 500 companies (diversification) limits the damage any single failure can do.',
        'Stock funds have no guaranteed rate; their value rises and falls with the market.',
        'A single company can lose most or all of its value, even over long periods.'
      ],
      explain: 'Option 2 is **diversified**. If the airline failed, Option 1 could lose nearly all $6,000, but in Option 2 that airline would be only a tiny part of the fund. Both options are still stocks, so both carry market risk. Neither is insured or guaranteed.'
    },
    {
      type: 'fill',
      skill: 'Calculate credit costs and compare loan terms',
      stimulus: '**Practice credit card statement (invented):** Aaliyah has a **$1,800** balance on a credit card with an **18% APR**. The card charges one-twelfth of the APR (**1.5%**) as interest each month on the unpaid balance.',
      stem: 'If she makes no payment and no new purchases this month, how many dollars of interest are added to her balance?',
      prefix: '$',
      answer: [27],
      hint: 'Use the monthly rate, not the annual rate.',
      explain: 'Monthly interest = $1,800 × 0.015 = **$27**. Her new balance would be $1,827, and next month\'s interest would be charged on that larger amount.'
    },
    {
      type: 'mc',
      skill: 'Calculate credit costs and compare loan terms',
      stimulus: `**Practice loan quotes (invented): Borrowing $10,000**

| Option | APR | Term | Monthly payment | Total repaid (rounded) |
|---|---:|---:|---:|---:|
| A: Credit union | 5.0% | 36 months | $299.71 | $10,790 |
| B: Dealer financing | 4.0% | 60 months | $184.17 | $11,050 |`,
      stem: 'Which option costs **less in total**, and by how much?',
      choices: [
        'Option B, because its APR is lower',
        'Option A, by $260',
        'Option B, by about $116 per month',
        'Option A, by about $116'
      ],
      answer: 1,
      hint: 'Compare the total repaid, not the APR or the monthly payment.',
      why: [
        'A lower APR spread over 24 extra months still adds up to more interest.',
        'Correct: $11,050 − $10,790 = $260 less for Option A.',
        'Option B has a lower monthly payment, but you pay it for 60 months instead of 36.',
        '$116 is roughly the difference in monthly payments, not in total cost.'
      ],
      explain: 'Total repaid: Option A **$10,790** vs. Option B **$11,050**. Option A costs **$260 less** overall ($790 interest vs. $1,050) because it is paid off two years sooner, even though its APR and monthly payment are higher.'
    }
  ]);

  P('ss-trade', [
    {
      type: 'mc',
      skill: 'Apply specialization and comparative advantage to trade',
      stimulus: `**Practice output table (invented): One Day of Work on Each Island**

| Island | Fish (if all work goes to fishing) | Baskets (if all work goes to weaving) |
|---|---:|---:|
| Kora | 60 fish | 30 baskets |
| Pel | 40 fish | 40 baskets |`,
      stem: 'Based on opportunity cost, how should the two islands specialize?',
      choices: [
        'Kora should make both goods because it catches more fish.',
        'Kora should weave baskets and Pel should fish.',
        'Neither island gains from trade because each can make both goods on its own.',
        'Kora should fish and Pel should weave baskets.'
      ],
      answer: 3,
      hint: 'Find how many fish each island gives up to make 1 basket.',
      why: [
        'Catching more fish is an absolute advantage in fish; it does not mean Kora should make everything.',
        'This reverses the roles: Kora gives up 2 fish per basket, while Pel gives up only 1.',
        'Trade helps when opportunity costs differ, even if each island could produce both goods.',
        'Correct: Pel gives up only 1 fish per basket (vs. 2 on Kora), and Kora gives up only ½ basket per fish (vs. 1 on Pel).'
      ],
      explain: 'Opportunity cost of 1 basket: Kora 60 ÷ 30 = **2 fish**; Pel 40 ÷ 40 = **1 fish**. Pel has the comparative advantage in **baskets**. Opportunity cost of 1 fish: Kora 30 ÷ 60 = **½ basket**; Pel **1 basket**. Kora has the comparative advantage in **fish**.'
    },
    {
      type: 'fill',
      skill: 'Apply specialization and comparative advantage to trade',
      stimulus: '**Practice production data (invented):** Using all of its farmland and workers for one season, Country Belmar can produce either **480 tons of grain** or **160 tractors**, or any straight-line mix of the two.',
      stem: 'What is Belmar\'s **opportunity cost of producing 1 tractor**, measured in tons of grain?',
      suffix: 'tons of grain',
      answer: [3],
      hint: 'Divide the grain Belmar gives up by the tractors it gains.',
      explain: 'Switching completely from grain to tractors gives up 480 tons to gain 160 tractors. Opportunity cost of 1 tractor = 480 ÷ 160 = **3 tons of grain**.'
    },
    {
      type: 'mc',
      skill: 'Apply specialization and comparative advantage to trade',
      stimulus: '**Practice scenario (invented):** An attorney earns **$250 an hour** handling legal cases. She can also type documents twice as fast as her assistant, who is paid **$25 an hour**.',
      stem: 'Why does it still make economic sense for the attorney to let her assistant do the typing?',
      choices: [
        'Each hour she types costs her $250 of legal work she gives up.',
        'Her assistant has an absolute advantage in typing.',
        'Typing is a public good that the office cannot charge for.',
        'Specialization helps only when one person is better at every task.'
      ],
      answer: 0,
      hint: 'Think about what the attorney gives up for each hour she spends typing.',
      why: [
        'Correct: her opportunity cost of typing is high, so she has a comparative advantage in legal work and the assistant in typing.',
        'The attorney types faster, so she, not the assistant, has the absolute advantage in typing.',
        'Typing is an ordinary task the office pays for; it is not a public good.',
        'Specialization pays off when opportunity costs differ, whoever is faster at each task.'
      ],
      explain: 'The attorney has an **absolute advantage** in typing, but every hour she types costs her **$250** in legal fees. The assistant gives up far less. Each specializing in the task with the **lower opportunity cost** produces more total value. This is the logic of comparative advantage between nations, too.'
    },
    {
      type: 'fill',
      skill: 'Calculate and interpret balance of trade data',
      stimulus: `**Practice trade table (invented): Country Dalmar, 2025 ($ billions)**

| Exports | Value | Imports | Value |
|---|---:|---|---:|
| Aircraft | $85 | Crude oil | $95 |
| Soybeans | $40 | Clothing | $60 |
| Software | $55 | Passenger cars | $70 |`,
      stem: 'What was the size of Dalmar\'s 2025 **trade deficit**?',
      prefix: '$',
      suffix: 'billion',
      answer: [45, -45],
      hint: 'Total each column first. Balance of trade = exports − imports.',
      explain: 'Exports = $85 + $40 + $55 = **$180B**. Imports = $95 + $60 + $70 = **$225B**. Balance = $180B − $225B = −$45B, a **trade deficit of $45 billion**.'
    },
    {
      type: 'mc',
      skill: 'Calculate and interpret balance of trade data',
      stimulus: `**Practice trade ledger (invented): Country Sorrel ($ billions)**

| Year | Exports | Imports |
|---|---:|---:|
| 2031 | $410 | $380 |
| 2032 | $450 | $400 |
| 2033 | $470 | $445 |
| 2034 | $430 | $460 |`,
      stem: 'In which year did Sorrel have its **largest trade surplus**?',
      choices: [
        '2031',
        '2033',
        '2032',
        '2034'
      ],
      answer: 2,
      hint: 'Subtract imports from exports for each year.',
      why: [
        '2031 has a surplus of $30B, smaller than 2032\'s.',
        '2033 has the highest exports, but its surplus is only $25B because imports were also high.',
        'Correct: $450B − $400B = $50B, the largest surplus in the table.',
        'In 2034 imports exceeded exports, a $30B deficit.'
      ],
      explain: 'Balances: 2031 +$30B, **2032 +$50B**, 2033 +$25B, 2034 −$30B (deficit). The largest surplus came in **2032**. The year with the highest exports (2033) did not have the largest surplus, because the balance depends on imports too.'
    },
    {
      type: 'dropdown',
      skill: 'Calculate and interpret balance of trade data',
      stem: 'If a country\'s imports rise while its exports stay the same, its balance of trade [[0]]. A country that exports $70 billion and imports $55 billion runs a [[1]] of $15 billion.',
      blanks: [
        { options: ['moves toward a surplus', 'moves toward a deficit', 'stays the same'], answer: 1 },
        { options: ['trade deficit', 'budget surplus', 'trade surplus'], answer: 2 }
      ],
      hint: 'Balance of trade = exports − imports. What happens to that difference when imports grow?',
      explain: 'Larger imports with unchanged exports make exports − imports smaller (or more negative), so the balance **moves toward a deficit**. $70B − $55B = +$15B, a **trade surplus**. A budget surplus is about government revenue and spending, not trade.'
    },
    {
      type: 'mc',
      skill: 'Compare free trade and protectionist policies',
      stimulus: '**Practice trade policy (invented):** To protect domestic sugar growers, Country Oran limits sugar imports to 1 million tons a year, about half the amount imported before. Domestic sugar prices rise from $0.30 to $0.45 a pound.',
      stem: 'Which group **inside Oran** is most likely to be hurt by this policy?',
      choices: [
        'Domestic sugar growers',
        'Candy and soft-drink makers that buy sugar',
        'Workers at domestic sugar mills',
        'Owners of domestic sugar farmland'
      ],
      answer: 1,
      hint: 'The policy raises the price of sugar. Who pays that price?',
      why: [
        'Growers are the group the quota protects; they can sell more sugar at a higher price.',
        'Correct: businesses that use sugar as an ingredient now pay 50% more for it.',
        'Mill workers benefit because domestic production and jobs are protected.',
        'Higher sugar prices make sugar farmland more valuable to its owners.'
      ],
      explain: 'An **import quota** caps the quantity of foreign sugar, so the price rises from $0.30 to $0.45 a pound. Domestic growers, mill workers and landowners gain. Companies that **buy** sugar, such as candy and soft-drink makers, face higher costs, along with the consumers who buy their products.'
    },
    {
      type: 'multi',
      skill: 'Compare free trade and protectionist policies',
      stimulus: `**Practice hearing record (invented): Proposed Tariff on Imported Solar Panels**

- **Speaker 1 (factory union representative):** "Our solar-panel plants opened only three years ago. Without a tariff for a few years, cheaper imports will close them before they can grow."
- **Speaker 2 (defense analyst):** "Nearly all of the battery materials we need come from a single foreign supplier. In a crisis, that supplier could cut us off."
- **Speaker 3 (retail association):** "A tariff would raise the price that families and small businesses pay for panels."
- **Speaker 4 (wheat exporter):** "Our trading partners have said they will tax our wheat if we tax their panels."
- **Speaker 5 (economist):** "Lower trade barriers let each country specialize where it has a comparative advantage."`,
      stem: 'Which speakers make arguments **in favor of protectionist** policy? Select all that apply.',
      choices: [
        'Speaker 1',
        'Speaker 2',
        'Speaker 3',
        'Speaker 4',
        'Speaker 5'
      ],
      answer: [0, 1],
      hint: 'Protectionist arguments say why domestic producers need shielding from foreign competition.',
      why: [
        'Correct: this is an "infant industry" argument for shielding young domestic plants.',
        'Correct: this is a national-security argument for depending less on a foreign supplier.',
        'Higher consumer prices are a cost of tariffs, an argument against protectionism.',
        'The risk of retaliatory tariffs on exports is an argument against the tariff.',
        'Specialization through open trade is a free-trade argument.'
      ],
      explain: '**Speaker 1** (protect a young industry until it can compete) and **Speaker 2** (avoid relying on a foreign supplier for security) argue for **protectionism**. Speakers 3, 4 and 5 point to higher prices, retaliation against exporters and the gains from specialization, which are **free-trade** arguments.'
    }
  ]);
})();
