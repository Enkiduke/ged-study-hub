/* Science Unit 1: Science Practices */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ======================================================================
     SHARED FIGURES / TABLES FOR UNIT 1
     ====================================================================== */

  // Lesson 1: s-method
  const stainTable = `**Practice lab trial (invented data): Stain Removal on Identical White Cotton Swatches**

| Trial group | Stain applied | Water temp | Wash time | Treatment tested | Stain removed (%) |
|---|---|---|---|---|---:|
| Group A (Control) | Coffee | 40 °C | 15 min | Plain water only | 18% |
| Group B | Coffee | 40 °C | 15 min | Standard detergent | 64% |
| Group C | Coffee | 40 °C | 15 min | New enzyme spray | 88% |
| Group D (Flawed) | Grass | 60 °C | 15 min | New enzyme spray | 95% |`;

  const seedStudyTable = `**Practice lab trial (invented data): Radish Seed Sprouting Under Different Light**

| Tray | Seeds planted | Water per day | Temperature | Light color | Seeds sprouted in 7 days |
|---|---|---|---|---|---:|
| Tray 1 | 50 | 25 mL | 22 °C | Full white light (control) | 44 |
| Tray 2 | 50 | 25 mL | 22 °C | Red light | 39 |
| Tray 3 | 50 | 25 mL | 22 °C | Green light | 16 |`;

  // Lesson 2: s-graphs
  const yeastChart = F.fig(F.lineChart({
    title: 'Practice Lab Trial: Yeast Cells Over 12 Hours',
    labels: ['0 h', '2 h', '4 h', '6 h', '8 h', '10 h', '12 h'],
    values: [10, 22, 46, 58, 58, 42, 30],
    ymin: 0, ymax: 70, ystep: 10,
    ylabel: 'Cells (thousands/mL)', xlabel: 'Time (hours)',
    colorTrend: true, steepest: 1,
    notes: [
      { i: 1, text: 'steepest (+24k)', dx: 12, dy: 12, anchor: 'start', color: '#15803d' },
      { i: 3, text: 'flat', dy: -10, color: '#64748b' },
      { i: 4, text: 'drops', dx: 10, dy: -10, anchor: 'start', color: '#ea580c' }
    ]
  }), 'Practice lab trial: active yeast cells in thousands per mL. <strong>Green</strong> = increase, <strong>gray</strong> = no change, <strong>orange</strong> = decrease.');

  const powerPie = F.fig(F.pieChart({
    title: 'Practice Data: Regional Grid Output (500 MW)',
    slices: [
      { label: 'Natural gas', pct: 42 },
      { label: 'Coal', pct: 20 },
      { label: 'Nuclear', pct: 18 },
      { label: 'Wind & solar', pct: 14 },
      { label: 'Hydro', pct: 6 }
    ]
  }), 'Practice data: share of 500 megawatts (MW) produced across five energy sources. Slices total 100%.');

  const boilScatter = F.fig(F.scatter({
    title: 'Practice Data: Elevation and Water Boiling Point',
    xmin: 0, xmax: 3000, xstep: 1000,
    ymin: 88, ymax: 102, ystep: 2,
    width: 360, height: 240,
    xlabel: 'Elevation (meters)', ylabel: 'Boiling point (°C)',
    pts: [[0, 100], [400, 98.6], [800, 97.4], [1200, 95.8], [1600, 94.6], [2000, 93.3], [2400, 92.0], [2800, 90.6]],
    trend: [0, 100, 3000, 90],
    color: '#ea580c'
  }), 'Practice data: each dot marks the boiling temperature of pure water measured at elevations from 0 m to 2,800 m.');

  const greenhouseTable = `**Practice lab trial (invented data): Tomato Seedlings After 21 Days**

| Trial | Soil moisture | Fertilizer (g/L) | Mean height (cm) | Leaves per plant |
|---|---|---|---|---|
| 1 | 40% | 0 | 14 | 6 |
| 2 | 40% | 5 | 22 | 9 |
| 3 | 40% | 10 | 26 | 11 |
| 4 | 40% | 15 | 21 | 8 |`;

  const enzymeChart = F.fig(F.lineChart({
    title: 'Practice Lab Trial: Enzyme Activity vs. Temperature',
    labels: ['10 °C', '20 °C', '30 °C', '40 °C', '50 °C', '60 °C'],
    values: [8, 18, 34, 48, 30, 6],
    ymin: 0, ymax: 60, ystep: 10,
    ylabel: 'Rate (units/min)', xlabel: 'Temperature (°C)',
    colorTrend: true, steepest: 1
  }), 'Practice lab trial: reaction rate rises from 10 °C to 40 °C, peaks at 48 units/min, then falls sharply at 50 °C and 60 °C.');

  const coolingChart = F.fig(F.lineChart({
    title: 'Practice Lab Trial: Covered Cup Temperature',
    labels: ['0 min', '5 min', '10 min', '15 min', '20 min'],
    values: [84, 72, 63, 57, 53],
    ymin: 40, ymax: 90, ystep: 10,
    ylabel: 'Temperature (°C)', xlabel: 'Elapsed time (min)',
    colorTrend: true
  }), 'Practice lab trial: water temperature recorded every 5 minutes in an insulated cup (y-axis starts at 40 °C).');

  // Lesson 3: s-stats
  const germDotPlot = F.fig(F.dotPlot({
    title: 'Practice Data: Days to Sprout (8 Bean Seeds)',
    min: 3, max: 15, labelEvery: 1, width: 440,
    xlabel: 'Days until sprout (each dot = 1 seed)',
    counts: { 4: 1, 5: 3, 6: 2, 7: 1, 14: 1 },
    markers: [
      { v: 5.5, label: 'median 5.5', color: '#15803d', anchor: 'end' },
      { v: 6.5, label: 'mean 6.5', color: '#ea580c', anchor: 'start' }
    ]
  }), 'Practice data: sorted values are 4, 5, 5, 5, 6, 6, 7, 14. The 14-day outlier pulls the mean up to 6.5 while the median stays 5.5.');

  const phHist = F.fig(F.histogram({
    title: 'Practice Data: Soil pH in 20 Garden Plots',
    bins: ['5.0–5.4', '5.5–5.9', '6.0–6.4', '6.5–6.9', '7.0–7.4'],
    counts: [2, 5, 8, 4, 1],
    ymax: 10, ystep: 2,
    ylabel: 'Number of plots', xlabel: 'Soil pH range',
    width: 420, height: 230
  }), 'Practice data: bar heights show 2, 5, 8, 4, and 1 plots across the five pH intervals (20 plots total).');

  // Lesson 4: s-reasoning
  const marshTable = `**Practice field data (invented): Tidal Marsh Cordgrass Survey**

| Marsh site | Water salinity (ppt) | Cordgrass cover (%) | Mean summer water temp |
|---|---|---|---|
| Site 1 | 5 | 82% | 24 °C |
| Site 2 | 15 | 65% | 24 °C |
| Site 3 | 25 | 41% | 24 °C |
| Site 4 | 32 | 18% | 24 °C |`;

  const compostNote = `**Practice lab report (invented):** A community garden tested whether turning a compost pile weekly speeds up decomposition. Both piles started with identical mixtures of leaves and kitchen scraps and received equal water. Pile X (turned weekly) reached 58 °C and produced dark compost in 6 weeks. Pile Y (untouched) peaked at 41 °C and took 11 weeks. The gardener concluded, "Because Pile X heated up more, turning compost always cuts breakdown time nearly in half for every type of yard waste."`;

  const coverCropReport = `**Practice field report (invented): Winter Rye Cover Crops and Soil Runoff**
Heavy spring storms often wash nutrient-rich topsoil off bare farm fields. Researchers monitored 12 neighboring test plots of equal slope for two spring seasons. Six plots planted with winter rye cover crops lost an average of 1.4 tons of soil per acre, whereas six bare-soil plots lost 5.8 tons per acre. The winter rye was seeded in October with a yellow grain drill that cost $4,200 to rent. Overall, keeping roots in the soil over winter substantially reduces spring soil erosion.`;

  const coverCropChart = F.fig(F.compareBars({
    label: 'Practice Field Study: Average Spring Soil Loss (tons/acre)',
    max: 7,
    labelWidth: 135,
    rows: [
      { label: 'Winter rye cover', value: 1.4, color: '#15803d', text: '1.4 tons/acre' },
      { label: 'Bare soil', value: 5.8, color: '#ea580c', text: '5.8 tons/acre' }
    ]
  }), 'Practice field study (invented): Average spring topsoil loss across 12 equal-slope plots—winter rye cover plots lost 1.4 tons/acre compared with 5.8 tons/acre on bare soil.');

  // Lesson 5: s-formulas
  const tempRefTable = `**Temperature Scales and Formulas Reference**

| Scale | Absolute zero | Water freezes | Water boils | Conversion formulas |
|---|---:|---:|---:|---|
| Fahrenheit (°F) | −459.67 °F | 32 °F | 212 °F | **°F = (1.8 × °C) + 32** |
| Celsius (°C) | −273.15 °C | 0 °C | 100 °C | **°C = (°F − 32) ÷ 1.8** |
| Kelvin (K) | 0 K | 273.15 K | 373.15 K | **K = °C + 273.15** *(approx. °C + 273)* |`;

  // Lesson 5: s-formulas
  const formulaRefTable = `**Science Formula Reference**

| Quantity | Formula | Typical units |
|---|---|---|
| Density (*d*) | *d* = *m* ÷ *V* | g/cm³ (with mass *m* in g, volume *V* in cm³) |
| Average speed (*s*) | *s* = *d* ÷ *t* | m/s or km/h (distance *d* ÷ time *t*) |
| Force (*F*) | *F* = *m* × *a* | newtons, N (mass *m* in kg × acceleration *a* in m/s²) |
| Work (*W*) | *W* = *F* × *d* | joules, J (force *F* in N × distance *d* in m) |
| Kinetic energy (*KE*) | *KE* = 0.5 × *m* × *v*² | joules, J (0.5 × mass *m* in kg × speed *v*² in (m/s)²) |`;

  const metalLabTable = `**Practice lab trial (invented data): Metal Samples Tested**

| Sample | Mass (g) | Volume (cm³) | Measured density (g/cm³) |
|---|---:|---:|---:|
| Sample 1 | 54 | 20 | 2.7 |
| Sample 2 | 156 | 20 | 7.8 |
| Sample 3 | 89 | 10 | 8.9 |`;

  /* ======================================================================
     LESSON 1: s-method — The Scientific Method and Experiments (20m)
     ====================================================================== */
  const smHyp = 'Identify testable hypotheses and variables';
  const smCtrl = 'Design fair controlled experiments';
  const smStudy = 'Evaluate sampling and study design';

  L({
    id: 's-method',
    guided: true,
    objectives: [
      'Distinguish testable hypotheses from untestable opinions and identify independent and dependent variables',
      'Identify control groups, constants, and confounding variables in an experiment',
      'Evaluate sample size, simple vs. stratified random sampling, convenience bias, and experimental vs. observational studies'
    ],
    examples: {
      [smHyp]: 'Hypotheses and variables',
      [smCtrl]: 'Controls, constants, and fair tests',
      [smStudy]: 'Sampling and study types'
    },
    body: `
      **Quick check** · A gardener puts Tomato Pot A on a sunny patio and Tomato Pot B in a dim garage, giving both 100 mL of water a day. After two weeks, Pot A is 6 cm taller. Which factor did the gardener intentionally vary between the two pots?

      :::solution Check what changed
      The gardener changed **amount of sunlight** (sunny patio vs. dim garage). The water amount stayed the same at 100 mL per day.
      :::

      Suppose you buy a new stain-remover spray and test it on a coffee stain in hot water, while your old detergent is tested on a grass stain in cold water. The new spray leaves a cleaner shirt. Did that test prove the new spray works better? Keep that test in mind.

      :::solution Check your hunch
      **No.** Because the stain type and water temperature also changed, you cannot tell whether the spray, the hot water, or the stain caused the difference. You will analyze a fair version of this test in a moment.
      :::

      ## Hypotheses and variables

      A **hypothesis** is a specific, testable prediction about how one factor affects another. To be scientifically testable, a claim must describe measurable evidence that could prove it right or wrong—personal preferences ("blue is prettier than red") cannot be tested with data. In an experiment, the **independent variable (IV)** is the single factor the researcher intentionally changes, while the **dependent variable (DV)** is the outcome measured to see what happened.

      :::steps
      1. Ask: *What can be measured with numbers or clear observations?* Reject opinions or vague claims.
      2. Find what the experimenter **set differently** on purpose across groups → **independent variable**.
      3. Find what the experimenter **measured** at the end → **dependent variable**.
      :::

      :::example Testing a laundry stain remover
      A researcher writes: *"Adding enzyme spray to coffee stains on cotton cloth will remove a higher percentage of the stain than plain water in a 40 °C wash."*
      - **Testable?** Yes—percent stain removed can be measured and compared.
      - **Independent variable:** Wash treatment (plain water, standard detergent, or enzyme spray).
      - **Dependent variable:** Percentage of stain removed.
      :::

      {{check:0}}

      ## Controls, constants, and fair tests

      A **control group** is a baseline group that does not receive the experimental treatment, giving researchers a standard for comparison, while an **experimental group** receives the treatment being tested. **Constants** (controlled variables) are every other condition kept identical across all groups so that only the independent variable differs. If a second factor changes alongside the independent variable, it becomes a **confounding variable**—making it impossible to tell which factor actually caused the result.

      ${stainTable}

      :::example Checking for a fair test and a common mistake
      Comparing Groups A, B, and C is fair because stain type (coffee), water temperature (40 °C), and wash time (15 min) are all **constants**. Group A (plain water) is the **control group**, showing that 18% of the stain washes out with water alone, so the enzyme spray removed 70 percentage points more than water.

      However, a student looking only at **Group D (95%)** claims, *"Enzyme spray works even better on grass stains than coffee stains!"* That conclusion is flawed: Group D also raised the water temperature from 40 °C to **60 °C**. Water temperature is a **confounding variable**, so you cannot credit the stain type.
      :::

      If you watch the video, listen for how changing just one variable at a time protects an experiment from confounding factors.

      {{video}}

      {{check:1}}

      {{check:2}}

      ## Sampling and study types

      A **sample** is the subset of individuals or items actually studied, and a **representative sample** reflects the whole population without bias—usually achieved through **random selection** and a **large sample size** to reduce flukes. In an **experimental study**, researchers actively assign subjects to treatment and control groups to test cause and effect; in an **observational study**, researchers simply record what already happens in nature or daily life without intervening, which reveals patterns (correlations) but cannot prove causation by itself.

      :::example Choosing a study design
      A nutrition team wants to know if daily vitamin D lowers winter colds. Surveying 20 volunteers who already choose to take vitamins is an **observational study** with a small, self-selected sample—those volunteers might also exercise or wash their hands more. Randomly assigning 600 adults to take either a vitamin D pill or an identical placebo pill without knowing which is an **experimental study** that can test cause and effect.
      :::

      ### Choosing how to sample a population

      Even in a well-planned study, *how* researchers pick participants matters. **Simple random sampling** gives every member of a population an equal chance of selection (like drawing names from one jar). **Stratified random sampling** first splits the population into natural subgroups called **strata** (such as age brackets, grade levels, or habitat zones) and randomly samples from each subgroup so small groups are never left out by luck. By contrast, **convenience sampling** picks whoever is easiest to reach—such as interviewing only shoppers at one midday entrance—which introduces bias because unreached groups may behave differently.

      :::example Sampling a multi-zone lake
      An ecologist wants to test oxygen levels across a lake that is 70% shallow shoreline and 30% deep open water.
      - Sampling 10 spots right next to the boat ramp is **convenience sampling** (biased toward one shore).
      - Dividing the lake map into shallow and deep **strata** and randomly picking 21 shallow sites and 9 deep sites is **stratified random sampling**, guaranteeing both habitats appear in proportion.
      :::

      {{check:3}}

      {{check:5}}

      ## Back to the two laundry loads

      Return to the opening scenario: you washed a coffee stain with the new spray in hot water and a grass stain with old detergent in cold water. Now apply what you learned about controls, constants, and confounding variables.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: smHyp,
        stem: 'Which of the following statements is a **testable scientific hypothesis**?',
        choices: [
          'Freshwater lakes are more peaceful to visit than salt lakes.',
          'Water is the most fascinating chemical compound on Earth.',
          'Every scientist should study ocean water before desert soil.',
          'Adding 2 g of salt per liter lowers water’s freezing point.'
        ],
        answer: 3,
        hint: 'Look for a statement with a clear cause, a measurable outcome, and data that could prove it wrong.',
        coach: [
          '"Peaceful" is a personal feeling, not a measurable scientific outcome.',
          '"Most fascinating" is a value judgment that no measurement can prove or disprove.',
          'A "should" statement expresses an opinion about priorities, not a testable prediction.',
          null
        ],
        explain: 'Only the salt-and-freezing-point claim makes a **measurable prediction** (freezing temperature in °C) that an experiment can test and potentially refute.'
      },
      {
        type: 'dropdown', skill: smHyp, stimulus: stainTable, contextInLesson: true,
        stem: 'In the fair comparison among Groups A, B, and C in the stain-removal table, the independent variable is [[0]], and the dependent variable is [[1]].',
        blanks: [
          { options: ['water temperature', 'treatment tested', 'stain removed (%)', 'wash time'], answer: 1 },
          { options: ['water temperature', 'treatment tested', 'stain removed (%)', 'wash time'], answer: 2 }
        ],
        hint: 'Which factor did the lab intentionally vary across Groups A, B, and C, and which column records the measured result?',
        explain: 'Across Groups A, B, and C, water temperature (40 °C) and wash time (15 min) stay constant while the **treatment tested** changes (IV). The measured result is **stain removed (%)** (DV).'
      },
      {
        type: 'mc', skill: smCtrl, stimulus: stainTable, contextInLesson: true,
        stem: 'A lab assistant adds a fifth trial using **standard detergent** on a **coffee stain** at **60 °C** for **15 min**, and gets 78% removal. Why can the assistant NOT compare that trial with Group C (88% at 40 °C) to claim that enzyme spray beats standard detergent at 60 °C?',
        choices: [
          'Group C used plain water instead of detergent.',
          'Wash time was different in the new trial.',
          'Group C was tested at 40 °C while the new trial was at 60 °C, so temperature is a confounding variable.',
          'The stain type changed from coffee to grass.'
        ],
        answer: 2,
        hint: 'Check every column between Group C and the new 60 °C trial. Did only the treatment change?',
        coach: [
          'Group A used plain water; Group C used the new enzyme spray.',
          'Both Group C and the new trial used a 15 min wash time.',
          null,
          'Both Group C and the new trial used a coffee stain. Look at the water temperature column.'
        ],
        explain: 'Comparing a 40 °C trial with a 60 °C trial mixes two variables—**treatment** and **water temperature**—creating a confounding variable.'
      },
      {
        type: 'drag', skill: smStudy,
        stem: 'Sort each study feature into **Experimental study** or **Observational study**.',
        items: [
          'Researchers randomly assign plants to receive fertilizer or a plain water control',
          'Researchers record birds already nesting near noisy vs. quiet highways',
          'Can directly test a cause-and-effect relationship',
          'Shows patterns without researcher intervention'
        ],
        targets: [
          { label: 'Experimental study', answer: [0, 2] },
          { label: 'Observational study', answer: [1, 3] }
        ],
        hint: 'In an experiment, researchers actively assign treatments; in an observational study, they only measure what is already occurring.',
        explain: 'Active assignment of treatments tests **cause and effect** (**experimental**), while recording existing conditions without intervening reveals associations (**observational**).'
      },
      {
        type: 'mc', skill: smCtrl,
        stem: 'In the opening laundry scenario, you washed a coffee stain with the new spray in hot water and a grass stain with old detergent in cold water. How should you redesign the test to make a fair comparison?',
        choices: [
          'Use the same stain type, same water temperature, and same wash time for both cleaners, plus a plain-water control.',
          'Test the new spray on five different stain types in hot water and skip testing the old detergent.',
          'Ask ten friends which detergent bottle looks more reliable.',
          'Wash the coffee stain in hot water twice with the new spray and once in cold water with the old detergent.'
        ],
        answer: 0,
        hint: 'To isolate the effect of the cleaner, how many factors should differ between the test swatches?',
        coach: [
          null,
          'Without testing the old detergent under the exact same conditions, you still have no fair comparison.',
          'Opinions about packaging do not measure stain removal.',
          'Changing the number of washes and the water temperature introduces new confounding variables.'
        ],
        explain: 'Keeping stain type, water temperature, and wash time **constant**—and adding a plain-water control—isolates the cleaner as the single independent variable.'
      },
      {
        type: 'mc', skill: smStudy,
        stem: 'A city health team wants to survey asthma rates across three neighborhoods with different traffic levels: 50% of residents live in Suburb A, 30% in Midtown B, and 20% in Highway Zone C. Which approach uses **stratified random sampling**?',
        choices: [
          'Sampling 50 randomly from A, 30 from B, and 20 from C by neighborhood',
          'Asking residents to mail in a postcard if they feel like responding',
          'Sampling only Highway Zone C because traffic is heaviest there',
          'Surveying the first 100 people who leave a Midtown B grocery store'
        ],
        answer: 0,
        hint: 'Stratified random sampling divides a population into subgroups (strata) first, then randomly samples each group.',
        coach: [
          null,
          'Mail-in volunteer postcards create a self-selected sample rather than stratified random sampling.',
          'Skipping A and B fails to represent the whole city across all strata.',
          'Surveying one convenient store entrance is convenience sampling and leaves out two neighborhoods.'
        ],
        explain: 'Grouping by neighborhood (the **strata**) and randomly sampling proportionally from every group (**50, 30, and 20**) is **stratified random sampling**.'
      }
    ],
    keyPoints: [
      'A testable hypothesis makes a specific, measurable prediction that data can support or refute.',
      'Independent variable = what you change on purpose; dependent variable = what you measure.',
      'Keep every other factor constant so confounding variables do not blur the result, and include a control group.',
      'Large, random—or stratified random—samples reduce convenience bias; controlled experiments test causation while observational studies show correlation.'
    ],
    quiz: [
      {
        type: 'mc', skill: smHyp, followUp: true, stimulus: seedStudyTable,
        stem: 'In the radish seed trial shown above, what is the **dependent variable**?',
        choices: [
          'Light color',
          'Water given per day',
          'Number of seeds sprouted in 7 days',
          'Temperature of the room'
        ],
        answer: 2,
        hint: 'Which column records the outcome measured at the end of the 7 days?',
        coach: [
          'Light color is the independent variable changed across the three trays.',
          'Water per day was held constant at 25 mL.',
          null,
          'Temperature was held constant at 22 °C.'
        ],
        explain: 'The researchers changed light color (IV) and measured the **number of seeds sprouted in 7 days** (DV).'
      },
      {
        type: 'fill', skill: smCtrl, stimulus: seedStudyTable,
        stem: 'In the radish seed trial, how many more seeds sprouted in the control tray (Tray 1) than in the green-light tray (Tray 3)?',
        suffix: 'seeds',
        answer: [28],
        hint: 'Subtract Tray 3’s sprouted seeds from Tray 1’s sprouted seeds.',
        explain: 'Tray 1 sprouted 44 seeds and Tray 3 sprouted 16 seeds: 44 − 16 = **28 seeds**.'
      },
      {
        type: 'mc', skill: smCtrl, followUp: true,
        stem: 'A baker wants to know if honey keeps bread moist longer than white sugar. She bakes Loaf 1 with honey at 175 °C for 30 min, and Loaf 2 with white sugar at 190 °C for 40 min. What is the main flaw in this experiment?',
        choices: [
          'She did not bake a third loaf with salt.',
          'Oven temperature and baking time changed along with the sweetener, creating confounding variables.',
          'White sugar is always sweeter than honey.',
          'Moisture cannot be measured after baking.'
        ],
        answer: 1,
        hint: 'Compare every condition between Loaf 1 and Loaf 2 besides the sweetener.',
        coach: [
          'Salt is not the variable being tested here; the issue is that the two loaves did not share the same baking conditions.',
          null,
          'Sweetness is not what the baker is testing, and it does not explain the experimental flaw.',
          'Moisture loss can easily be measured by weighing the loaves or testing crumb moisture.'
        ],
        explain: 'Changing oven temperature and baking time at the same time as the sweetener introduces **confounding variables**, so she cannot tell what caused any moisture difference.'
      },
      {
        type: 'mc', skill: smStudy, followUp: true,
        stem: 'A city health department tracks hospital asthma visits for 3 years in neighborhoods near a highway versus quiet neighborhoods, without relocating any residents. What type of study is this, and why?',
        choices: [
          'An experimental study, because asthma visits were counted for 3 years.',
          'An experimental study, because the highway acts as a control group.',
          'An observational study, because researchers recorded existing conditions without assigning where people live.',
          'A lab trial, because every resident ate the same diet.'
        ],
        answer: 2,
        hint: 'Did researchers assign people to live near the highway, or did they simply observe existing groups?',
        coach: [
          'Length of tracking does not make a study experimental; researcher intervention does.',
          'A highway is a real-world exposure, not an assigned control condition.',
          null,
          'Field data on residents does not control their diets like a lab trial.'
        ],
        explain: 'Because researchers observed residents where they already lived instead of assigning treatments, it is an **observational study**.'
      },
      {
        type: 'dropdown', skill: smStudy,
        stem: 'To estimate the average mercury level in fish across an entire 50-mile river, sampling [[0]] fish from [[1]] is more representative than sampling 5 fish from a single boat dock.',
        blanks: [
          { options: ['3', '60'], answer: 1 },
          { options: ['one shallow cove', 'multiple random locations along the river'], answer: 1 }
        ],
        hint: 'Think about sample size and whether one spot represents a 50-mile river.',
        explain: 'A larger sample (**60** fish) collected from **multiple random locations along the river** avoids local bias and gives a representative estimate.'
      },
      {
        type: 'mc', skill: smHyp,
        stem: 'A student notices her phone battery drains quickly in winter and forms a hypothesis. Which wording is the best testable hypothesis?',
        choices: [
          'Cold weather is annoying for smartphone users.',
          'Phone batteries probably hate temperatures below freezing.',
          'If a fully charged phone is kept at 0 °C for 2 hours, it will lose a greater percent of charge than an identical phone kept at 22 °C.',
          'Older phones should come with larger batteries.'
        ],
        answer: 2,
        hint: 'Choose the statement that compares specific conditions and predicts a measurable result.',
        coach: [
          '"Annoying" is subjective and cannot be measured with lab instruments.',
          'Batteries do not have feelings ("hate"), and this phrasing sets no measurable test.',
          null,
          'A recommendation about manufacturing ("should") is not a testable scientific prediction.'
        ],
        explain: 'Comparing identical phones at **0 °C vs. 22 °C** over **2 hours** and measuring **percent charge lost** is specific and directly testable.'
      },
      {
        type: 'mc', skill: smStudy,
        stem: 'A school district wants to measure sleep hours among 2,000 teenagers (25% in each of grades 9, 10, 11, and 12). Surveying the first 40 seniors arriving at the parking lot fails to represent the school mainly because it uses which flawed method?',
        choices: [
          'Stratified random sampling across all four grade levels',
          'A controlled experiment with a placebo',
          'Convenience sampling that leaves out younger grades and non-drivers',
          'Simple random sampling from the full school roster'
        ],
        answer: 2,
        hint: 'Ask who was easiest to grab at the parking lot and which grades were completely excluded.',
        coach: [
          'Stratified random sampling would randomly sample from all four grade levels (9th–12th), not just 12th-grade drivers.',
          'Surveying sleep habits is observational, not an experiment with a placebo.',
          null,
          'Simple random sampling gives every student in grades 9–12 an equal chance.'
        ],
        explain: 'Sampling whoever is easiest to reach in one parking lot is **convenience sampling**, creating bias toward 12th-grade drivers and missing grades 9–11.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: smHyp,
        stem: 'A chemist tests how water acidity (pH 5, pH 7, pH 9) affects the rusting mass loss of identical iron nails over 14 days. Which is the **independent variable**?',
        choices: [
          'Water pH',
          'Mass of rust lost by each nail',
          'The 14-day test duration',
          'Using identical iron nails'
        ],
        answer: 0,
        hint: 'What did the chemist set differently for each group?',
        coach: [
          null,
          'Mass lost is what the chemist measured at the end (the dependent variable).',
          'The 14-day duration was kept the same for all nails (a constant).',
          'Using identical nails is a constant, not the factor being varied.'
        ],
        explain: 'The chemist deliberately varied **water pH** (independent variable) and measured mass lost (dependent variable).'
      },
      {
        type: 'mc', skill: smHyp,
        stem: 'Which claim is **NOT** scientifically testable?',
        choices: [
          'Copper wire conducts electric current better than aluminum wire of the same thickness.',
          'Jazz music is better for human focus than classical music because it is more creative.',
          'Adding insulation to a hot water pipe slows heat loss over 30 minutes.',
          'Increasing carbon dioxide around spinach leaves raises their sugar production under bright light.'
        ],
        answer: 1,
        hint: 'Three choices can be tested with physical measurements; one relies on an unmeasurable value judgment ("more creative").',
        coach: [
          'Electrical conductivity can be measured directly with a meter.',
          null,
          'Temperature drop over 30 minutes is directly measurable.',
          'Sugar production can be measured in a lab.'
        ],
        explain: 'While focus tasks could be measured, judging whether jazz is **"better... because it is more creative"** rests on a subjective value judgment.'
      },
      {
        type: 'mc', skill: smCtrl,
        stem: 'A researcher tests a new cough syrup on 40 patients and gives nothing—not even a sugar-free liquid—to 40 other patients, then asks both groups how much better they feel. Why would adding a **placebo** syrup for the control group improve the study?',
        choices: [
          'It ensures patients do not know whether they received the active medicine, reducing expectation bias.',
          'It makes the experimental group larger than 40 patients.',
          'It forces the active syrup to work faster chemically.',
          'It eliminates the need to measure symptoms.'
        ],
        answer: 0,
        hint: 'If someone knows they got medicine while another person knows they got nothing, how might their symptom reports differ?',
        coach: [
          null,
          'Giving the control group a placebo keeps the group sizes at 40 and 40.',
          'A placebo contains no active drug and cannot change the chemical action of the real syrup.',
          'Researchers still measure symptoms in both groups.'
        ],
        explain: 'A **placebo control** masks who received the active treatment so expectations alone do not skew self-reported recovery.'
      },
      {
        type: 'fill', skill: smCtrl,
        stem: 'In a controlled trial of a fever reducer, Group 1 (control) gets a placebo pill and average temperature drops 0.2 °C in 2 hours. Group 2 gets the drug and average temperature drops 1.4 °C in 2 hours. How much larger is Group 2’s temperature drop than the control group’s?',
        suffix: '°C',
        answer: [1.2],
        hint: 'Subtract the control group’s drop from the treatment group’s drop.',
        explain: '1.4 °C − 0.2 °C = **1.2 °C** greater drop beyond the control baseline.'
      },
      {
        type: 'mc', skill: smStudy,
        stem: 'A fitness app surveys 1,500 of its paid subscribers and finds that people who log 4 workouts a week report higher energy. Why can the app **NOT** conclude from this survey alone that logging 4 workouts causes higher energy for all adults?',
        choices: [
          '1,500 people is too small a group for any percentage calculation.',
          'Surveys can only be used in chemistry, not health studies.',
          'Higher energy always causes lower workout counts.',
          'Subscribers are a self-selected observational sample, so sleep or diet could explain the link.'
        ],
        answer: 3,
        hint: 'Consider who uses a paid fitness app and whether workouts were randomly assigned.',
        coach: [
          '1,500 is a fairly large count, so size alone is not the main flaw—bias and lack of control are.',
          'Surveys are widely used in health research, though they are observational.',
          'The data shows higher workouts paired with higher energy, not lower.',
          null
        ],
        explain: 'Paid app users are not randomly representative of all adults, and an **observational** survey cannot rule out confounding habits like sleep or nutrition.'
      },
      {
        type: 'dropdown', skill: smStudy,
        stem: 'In an experiment, randomly assigning 200 volunteers into treatment and control groups helps [[0]] across the two groups, whereas studying only 8 volunteers increases the chance that results are due to [[1]].',
        blanks: [
          { options: ['balance pre-existing differences', 'eliminate the dependent variable'], answer: 0 },
          { options: ['random chance', 'a placebo effect only'], answer: 0 }
        ],
        hint: 'Why do researchers use random assignment and larger samples?',
        explain: 'Random assignment helps **balance pre-existing differences** between groups, while tiny samples are easily distorted by **random chance**.'
      },
      {
        type: 'mc', skill: smStudy,
        stem: 'A park biologist wants to estimate tree health in a forest made of 60% pine forest and 40% oak woods. Why might the biologist choose **stratified random sampling** over simple random sampling?',
        choices: [
          'Stratified sampling lets the biologist pick only easy trails near the road.',
          'Stratified sampling forces every tree in the forest to become oak.',
          'Stratified sampling replaces the need for measuring tree health.',
          'Stratified sampling guarantees both pine and oak zones are fairly sampled.'
        ],
        answer: 3,
        hint: 'Think about why dividing into habitat subgroups before drawing random plots protects representativeness.',
        coach: [
          'Picking easy roadside trails is biased convenience sampling, not stratified random sampling.',
          'Sampling records existing conditions; it does not alter tree species.',
          'Scientists still measure tree health in every sampled plot.',
          null
        ],
        explain: '**Stratified random sampling** divides the forest into pine and oak strata first and randomly samples within each, ensuring both forest types appear proportionally.'
      }
    ]
  });

  /* ======================================================================
     LESSON 2: s-graphs — Reading Science Graphs, Tables, and Diagrams (20m)
     ====================================================================== */
  const sgRead = 'Read scales, units, and multi-column tables';
  const sgTrend = 'Interpret trends, slopes, and circle graphs';
  const sgSynth = 'Interpret scatter plots and combine sources';

  L({
    id: 's-graphs',
    guided: true,
    objectives: [
      'Check titles, axis units, non-zero baselines, and multi-column data tables accurately',
      'Calculate rates of change (slope) and percent change on graphs, identify plateaus or reversals, and calculate quantities from circle graphs',
      'Interpret scatter-plot relationships, avoid unwarranted extrapolation, and synthesize text notes with data displays'
    ],
    examples: {
      [sgRead]: 'Reading scales, units, and tables',
      [sgTrend]: 'Trends, slopes, and circle graphs',
      [sgSynth]: 'Scatter plots and combining sources'
    },
    body: `
      **Quick check** · A vertical axis is labeled *Bacteria (thousands per mL)* with grid lines every 10 units. A point sits halfway between 20 and 30. How many bacteria per mL does that point represent?

      :::solution Check the unit
      Halfway between 20 and 30 is 25, and the unit is **thousands**, so it represents **25,000 bacteria per mL** (not 25).
      :::

      A bottled-water ad prints a bar graph whose vertical axis starts at 90% instead of 0%, making a 94% satisfaction bar look four times taller than a 91% bar. Meanwhile, a student writes that yeast cells in a flask "grew steadily for all 12 hours." How do we verify claims like these?

      :::solution Check what to inspect
      Inspect the **axis baseline** (does it start at zero?), the **units**, and **every time segment** on the graph rather than just the first and last points. You will test both claims below.
      :::

      ## Reading scales, units, and tables

      A **scale** sets how much each grid spacing is worth on a graph, and a **baseline** is the starting value at the bottom of an axis. Because a compressed or **truncated axis** (one starting above zero) makes tiny differences look huge, and because science axes often measure in *thousands*, *mg/L*, or *%*, checking the title, column headers, units, and baseline before reading numbers prevents 10× or 1,000× mistakes.

      ${greenhouseTable}

      :::example Reading a multi-column table carefully
      A gardener looks at the tomato table above and asks: *"At what fertilizer level did seedlings grow tallest, and did height keep rising at 15 g/L?"*
      - Column 3 shows **mean height**: 14 cm → 22 cm → **26 cm** (at 10 g/L) → **21 cm** (at 15 g/L).
      - Height peaked at **10 g/L** and actually **dropped** at 15 g/L (likely fertilizer burn). Checking all rows stops us from assuming "more fertilizer is always better."
      :::

      {{check:0}}

      ## Trends, slopes, and circle graphs

      On a line graph, **slope** is the **rate of change**—how fast the measured value rises or falls per unit of time, calculated as (change in y) ÷ (change in x). A steeper line means a faster rate of change, a flat line means zero change, and a downward segment means a decrease. A **circle graph** (pie chart) divides one 100% total into proportional wedges, so multiplying a wedge's percent (as a decimal) by the whole amount gives the actual quantity.

      ${yeastChart}

      :::example Finding rate of change and reading a circle graph
      In the yeast graph above, between **2 h and 4 h**, the cell count rises from 22 thousand to 46 thousand/mL:
      - Change in cells: 46 − 22 = 24 thousand/mL
      - Change in time: 4 − 2 = 2 h
      - Rate of change (slope): 24 ÷ 2 = **12 thousand cells/mL per hour** (the steepest rise).

      Now look at the electricity circle graph below: total output is **500 MW** and Nuclear is **18%**, so Nuclear produces 0.18 × 500 = **90 MW**.
      :::

      ### Absolute change vs. percent change on a graph

      When comparing two points on a science graph, **absolute change** (*new* − *old*) tells how many raw units were gained or lost, whereas **percent change** shows how large that shift is relative to the **starting (*old*) value**:

      **Percent change = [(new − old) ÷ old] × 100%**

      Always divide by the **old (starting)** value, never the new value! Positive results mean a percent increase; negative results mean a percent decrease.

      :::example Comparing absolute and percent change on the yeast graph
      Compare the first two intervals on the yeast graph:
      - **0 h to 2 h (10k → 22k):** Absolute change = +12 thousand/mL. Percent change = [(22 − 10) ÷ 10] × 100% = (12 ÷ 10) × 100% = **+120%**.
      - **2 h to 4 h (22k → 46k):** Absolute change = +24 thousand/mL (double the raw jump!), yet percent change = [(46 − 22) ÷ 22] × 100% = (24 ÷ 22) × 100% ≈ **+109.1%**.
      Notice that **2 h to 4 h** had the larger **absolute** increase (+24k vs. +12k), while **0 h to 2 h** had the larger **percent** increase (+120% vs. +109.1%) because it started from a smaller base (10k)!
      :::

      ${powerPie}

      If you watch the video, listen for how checking every segment of a line graph catches brief plateaus or reversals.

      {{video}}

      {{check:1}}

      {{check:2}}

      {{check:5}}

      {{check:6}}

      {{check:3}}

      ## Scatter plots and combining sources

      A **scatter plot** pairs two measured variables on the x- and y-axes to show whether they move together (**positive** relationship, rising right), move oppositely (**negative** relationship, falling right), or show **no pattern**. **Extrapolation** means predicting beyond the plotted range—a risky move when real science limits (like freezing, boiling, or saturation) can bend the trend. Combining a short text note with a scatter plot or table lets you check whether a real-world explanation fits the numbers.

      ${boilScatter}

      :::example Combining a text note with the scatter plot
      *Field note:* "Air pressure drops at higher altitudes, allowing water molecules to escape as vapor at lower temperatures."

      In the scatter plot above, as elevation rises from 0 m to 2,800 m, boiling point drops from 100 °C to 90.6 °C—a clear **negative relationship** that matches the field note. However, predicting the boiling point at 12,000 m using a straight line would be unreliable **extrapolation** far outside the measured 0–2,800 m range.
      :::

      ## Checking the opening claims

      You saw how the ad truncated its axis at 90% to exaggerate a 3-point gap. Now test the student's claim about yeast growth and combine a field note with the boiling-point scatter plot.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sgRead,
        stem: 'A cereal company shows a bar graph of customer satisfaction starting its y-axis at **90%** and ending at **96%**. Brand A is at 94% and Brand B is at 91%, making Brand A’s bar look four times taller. What is misleading about this graph?',
        choices: [
          'The bars should be placed horizontally instead of vertically.',
          'The truncated y-axis exaggerates a small 3-percentage-point difference.',
          'Percentages cannot be shown on a bar graph.',
          'Brand B actually scored higher than Brand A.'
        ],
        answer: 1,
        hint: 'Compare the visual height difference (4× taller) with the actual numerical difference (94% vs. 91%).',
        coach: [
          'Orientation does not fix a non-zero baseline; a truncated horizontal axis causes the same distortion.',
          null,
          'Percentages are fine on bar graphs as long as the axis starts at 0% (or clearly marks a break).',
          '94% is still higher than 91%; the issue is how large the gap looks.'
        ],
        explain: 'Starting the y-axis at 90% instead of 0% **exaggerates** a small 3-percentage-point difference (94% vs. 91%).'
      },
      {
        type: 'fill', skill: sgTrend, stimulus: yeastChart, contextInLesson: true,
        stem: 'Using the yeast graph, what was the **rate of decrease** in active cells from **8 h to 10 h** (enter a positive number in thousands/mL per hour)?',
        suffix: 'thousand cells/mL per hour',
        answer: [8],
        hint: 'Read the values at 8 h and 10 h, find the drop, and divide by 2 hours.',
        explain: 'At 8 h the count is 58 thousand; at 10 h it is 42 thousand. Drop = 58 − 42 = 16 thousand over 2 h, so 16 ÷ 2 = **8 thousand cells/mL per hour**.'
      },
      {
        type: 'mc', skill: sgTrend, stimulus: yeastChart, contextInLesson: true,
        stem: 'A student writes, *"Yeast cells grew continuously for all 12 hours."* Why does the graph refute that claim?',
        choices: [
          'The cells dropped immediately from 0 h to 2 h.',
          'The cells never rose above 10 thousand/mL.',
          'The graph stops at 8 hours.',
          'The cells stayed flat from 6 h to 8 h and decreased from 8 h to 12 h.'
        ],
        answer: 3,
        hint: 'Trace the segments from left to right. Where is the line gray (flat) or orange (falling)?',
        coach: [
          'From 0 h to 2 h the green segment rises from 10 to 22 thousand/mL.',
          'The count reached 58 thousand/mL at 6 h and 8 h.',
          'The x-axis goes all the way to 12 h.',
          null
        ],
        explain: 'Growth stopped between **6 h and 8 h** (flat at 58 thousand) and then **fell** from 8 h to 12 h (58 down to 30 thousand).'
      },
      {
        type: 'fill', skill: sgTrend, stimulus: powerPie, contextInLesson: true,
        stem: 'Using the regional grid circle graph (500 MW total), how many megawatts come from **Wind & solar**?',
        suffix: 'MW',
        answer: [70],
        hint: 'Find the Wind & solar percentage in the legend and multiply by 500 MW.',
        explain: 'Wind & solar is 14%: 0.14 × 500 = **70 MW**.'
      },
      {
        type: 'mc', skill: sgSynth, stimulus: boilScatter, contextInLesson: true,
        stem: 'A hiker reads the boiling-point scatter plot along with a note saying *"Pasta cooks slowly when boiling water is cooler."* Based on the plot, which statement is best supported?',
        choices: [
          'Water boils at 100 °C at every elevation shown.',
          'At 2,400 m, water boils around 92 °C, so pasta would cook more slowly than at sea level (0 m).',
          'At 6,000 m, the graph proves water boils at exactly 80 °C.',
          'Higher elevation causes boiling temperature to rise.'
        ],
        answer: 1,
        hint: 'Combine the plotted boiling point at 2,400 m with the hiker’s note, and watch out for extrapolation.',
        coach: [
          'At 2,400 m and 2,800 m, water boils well below 100 °C.',
          null,
          '6,000 m is far outside the plotted range (0–2,800 m), so the graph does not prove an exact value there.',
          'The scatter plot slopes downward to the right, meaning boiling point falls as elevation rises.'
        ],
        explain: 'At **2,400 m** the plot shows boiling at **92 °C** (cooler than 100 °C at 0 m), which matches the note that pasta cooks more slowly.'
      },
      {
        type: 'fill', skill: sgTrend, stimulus: yeastChart, contextInLesson: true,
        stem: 'Using the yeast graph, what is the **percent increase** in active cells from **0 h** (10 thousand/mL) to **4 h** (46 thousand/mL)?',
        suffix: '%',
        answer: [360],
        hint: 'Calculate [(new − old) ÷ old] × 100% using old = 10 and new = 46.',
        explain: 'Absolute increase = 46 − 10 = 36. Divide by the starting value (10): `(36 ÷ 10) × 100% =` **360%**.'
      },
      {
        type: 'mc', skill: sgTrend, stimulus: enzymeChart, contextInLesson: true,
        stem: 'In the enzyme activity graph, activity drops from **30 units/min at 50 °C** to **6 units/min at 60 °C**. A student calculates `(6 − 30) ÷ 6 = −400%`. What mistake did the student make?',
        choices: [
          'The student should have added 30 + 6 instead of subtracting.',
          'Percent change cannot be negative when measured rates drop.',
          'The student forgot to multiply the temperature 60 °C by 100.',
          'Divided by new value (6) instead of old (30); true change is −80%.'
        ],
        answer: 3,
        hint: 'Check the denominator of the percent-change formula: should you divide by `new` or `old`?',
        coach: [
          'Subtracting `new − old` (6 − 30 = −24) was right; check which number belongs on the bottom.',
          'A decrease gives a negative percent change (or an 80% decrease).',
          'Temperature is on the x-axis; percent change compares the y-values (30 and 6).',
          null
        ],
        explain: 'Always divide by the **starting (`old`) value**: `[(6 − 30) ÷ 30] × 100% = (−24 ÷ 30) × 100% =` **−80%** (an 80% decrease).'
      }
    ],
    keyPoints: [
      'Always read the title, column headers, axis units (e.g., thousands), and whether the y-axis starts at zero.',
      'Rate of change (slope) = change in y ÷ change in x; percent change = [(new − old) ÷ old] × 100% (always divide by old, not new).',
      'In a circle graph, multiply the slice’s decimal percent by the total amount.',
      'Do not extrapolate far beyond plotted data, and check whether text notes match every part of a table or scatter plot.'
    ],
    quiz: [
      {
        type: 'mc', skill: sgRead, followUp: true, stimulus: coolingChart,
        stem: 'What was the water temperature in the covered cup at **10 minutes**?',
        choices: ['53 °C', '57 °C', '63 °C', '72 °C'],
        answer: 2,
        hint: 'Locate 10 min on the horizontal axis and trace straight up to the point.',
        coach: [
          '53 °C is the temperature at 20 minutes.',
          '57 °C is the temperature at 15 minutes.',
          null,
          '72 °C is the temperature at 5 minutes.'
        ],
        explain: 'Reading directly above **10 min** gives **63 °C**.'
      },
      {
        type: 'fill', skill: sgTrend, followUp: true, stimulus: coolingChart,
        stem: 'Using the covered cup graph, what was the **average rate of cooling** from **0 min to 5 min**?',
        suffix: '°C per min',
        answer: [2.4],
        hint: 'Find the drop in temperature over the first 5 minutes, then divide by 5.',
        explain: 'Temperature fell from 84 °C to 72 °C (a drop of 12 °C) in 5 min: 12 ÷ 5 = **2.4 °C per min**.'
      },
      {
        type: 'mc', skill: sgTrend, stimulus: enzymeChart,
        stem: 'Looking at the enzyme activity graph, why would a technician be wrong to predict that enzyme activity at **70 °C** will be **higher** than at 40 °C?',
        choices: [
          'The graph shows temperature in hours instead of °C.',
          'Enzyme rate stayed completely flat from 10 °C to 60 °C.',
          'Activity peaked at 40 °C and dropped sharply at 50 °C and 60 °C.',
          'The y-axis starts at 10 instead of 0.'
        ],
        answer: 2,
        hint: 'Check what happens to the curve after 40 °C.',
        coach: [
          'The x-axis is clearly labeled in °C.',
          'The curve climbs to 48 units/min at 40 °C and drops to 6 units/min at 60 °C.',
          null,
          'The y-axis starts at 0.'
        ],
        explain: 'The curve **reversed direction** after 40 °C, dropping to 6 units/min at 60 °C (heat denatures the enzyme).'
      },
      {
        type: 'dropdown', skill: sgRead, stimulus: greenhouseTable,
        stem: 'In the tomato seedling table, increasing fertilizer from 0 g/L to 10 g/L raised mean height by [[0]] cm, and increasing from 10 g/L to 15 g/L caused leaves per plant to [[1]].',
        blanks: [
          { options: ['8', '12', '26'], answer: 1 },
          { options: ['increase from 11 to 14', 'decrease from 11 to 8'], answer: 1 }
        ],
        hint: 'Compare Row 1 with Row 3 for height, and Row 3 with Row 4 for leaves per plant.',
        explain: 'Mean height went from 14 cm to 26 cm (**+12 cm**), while leaves per plant **decreased from 11 to 8** at 15 g/L.'
      },
      {
        type: 'drag', skill: sgSynth, followUp: true,
        stem: 'Match each science scenario to the **best** type of graph or display.',
        items: [
          'Percentages of gases making up Earth’s atmosphere',
          'Hourly air temperature measured across 24 hours',
          'Comparing rainfall totals across five different cities in one year',
          'Checking whether car weight is related to fuel economy across 30 cars'
        ],
        targets: [
          { label: 'Circle graph', answer: [0] },
          { label: 'Line graph', answer: [1] },
          { label: 'Bar graph', answer: [2] },
          { label: 'Scatter plot', answer: [3] }
        ],
        hint: 'Parts of a whole → circle; change over time → line; separate categories → bar; paired measurements → scatter.',
        explain: 'Circle graphs show **parts of 100%**, line graphs track **change over time**, bar graphs compare **distinct categories**, and scatter plots test **paired relationships**.'
      },
      {
        type: 'fill', skill: sgSynth, stimulus: powerPie,
        stem: 'Using the regional grid circle graph (500 MW total), how many **more** megawatts come from **Natural gas** than from **Coal**?',
        suffix: 'MW',
        answer: [110],
        hint: 'Subtract Coal’s percent (20%) from Natural gas’s percent (42%), then multiply by 500 MW.',
        explain: '42% − 20% = 22%. 0.22 × 500 = **110 MW** (210 MW − 100 MW = 110 MW).'
      },
      {
        type: 'fill', skill: sgTrend, stimulus: coolingChart,
        stem: 'Using the covered cup cooling graph, by what **percent** did the water temperature decrease from **0 min** (84 °C) to **10 min** (63 °C)?',
        suffix: '%',
        answer: [25],
        hint: 'Find the drop (84 − 63), divide by the starting temperature (84), and multiply by 100%.',
        explain: 'Drop = 84 − 63 = 21 °C. Percent decrease = `(21 ÷ 84) × 100% = 0.25 × 100% =` **25%**.'
      },
      {
        type: 'mc', skill: sgTrend, stimulus: enzymeChart,
        stem: 'Compare two intervals on the enzyme graph: **10 °C to 20 °C** (8 → 18 units/min) and **30 °C to 40 °C** (34 → 48 units/min). Which statement accurately distinguishes **absolute change** from **percent change**?',
        choices: [
          '30–40 °C rose more in units (+14); 10–20 °C rose more in percent (+125%).',
          '30–40 °C had both a larger absolute increase and a larger percent increase.',
          '10–20 °C had both a larger absolute increase and a larger percent increase.',
          'Both intervals had the exact same percent increase over 10 °C.'
        ],
        answer: 0,
        hint: 'Calculate `new − old` for absolute change, and `(new − old) ÷ old × 100%` for percent change on each interval.',
        coach: [
          null,
          'Check percent jump: 10 ÷ 8 = +125%, while 14 ÷ 34 ≈ +41%.',
          'Check absolute jump: 48 − 34 = +14, which is larger than 18 − 8 = +10.',
          'Percent change depends on the starting y-value (8 vs. 34), not just the 10 °C x-step.'
        ],
        explain: 'From 30 to 40 °C the raw gain is larger (`+14` vs. `+10`), but from 10 to 20 °C the smaller starting value (8) yields a much larger percent increase (`10 ÷ 8 =` **+125%** vs. `14 ÷ 34 ≈` **+41%**).'
      }
    ],
    recall: [
      {
        type: 'fill', skill: sgRead,
        stimulus: `**Practice data (invented): Monthly Clinic Visits**

| Month | Visits (hundreds) | Avg wait (min) |
|---|---:|---:|
| Jan | 14 | 18 |
| Feb | 19 | 22 |
| Mar | 16 | 15 |`,
        stem: 'How many total visits did the clinic have in **February** (remember the unit in the column header)?',
        suffix: 'visits',
        answer: [1900],
        hint: 'Read the unit in the Visits header: "hundreds."',
        explain: '19 hundreds = 19 × 100 = **1,900 visits**.'
      },
      {
        type: 'mc', skill: sgRead,
        stem: 'A lab report prints a graph of water pH from 6.8 to 7.4 over a week. Because the y-axis starts at 6.8 instead of 0, a shift from 7.0 to 7.2 fills half the chart height. What should a reader conclude?',
        choices: [
          'The pH actually changed very little (0.2 units), even though the zoomed-in scale makes the line look steep.',
          'Water acidity doubled during the week.',
          'The pH dropped to 0 at the start of the week.',
          'The graph is invalid because pH can only be shown in a circle graph.'
        ],
        answer: 0,
        hint: 'Check the actual numbers (7.0 to 7.2) versus the zoomed-in y-axis.',
        coach: [
          null,
          '7.0 to 7.2 is a tiny 0.2-unit shift, not a doubling.',
          'Starting the axis at 6.8 is a display choice; the water was never at pH 0.',
          'Line graphs are standard for tracking pH over time; you just have to read the scale.'
        ],
        explain: 'A zoomed-in (non-zero) y-axis amplifies visual steepness; reading the numbers shows only a **0.2-unit** pH change.'
      },
      {
        type: 'fill', skill: sgTrend,
        stimulus: enzymeChart,
        stem: 'Using the enzyme activity graph, what was the **rate of increase** in reaction rate from **20 °C to 30 °C**?',
        suffix: 'units/min per °C',
        answer: [1.6],
        hint: 'Find the rate at 20 °C and 30 °C, subtract, and divide by the 10 °C temperature span.',
        explain: 'From 18 to 34 units/min is +16 units/min over 10 °C: 16 ÷ 10 = **1.6 units/min per °C**.'
      },
      {
        type: 'fill', skill: sgTrend,
        stem: 'A circle graph of waste in a city landfill (1,200 tons total) shows **Food waste = 25%**, **Paper = 30%**, **Plastics = 15%**, and **Other = 30%**. How many tons of **Plastics** are in the landfill?',
        suffix: 'tons',
        answer: [180],
        hint: 'Multiply 15% (0.15) by 1,200 tons.',
        explain: '0.15 × 1,200 = **180 tons**.'
      },
      {
        type: 'mc', skill: sgSynth,
        stem: 'A scatter plot of daily screen hours (x-axis) vs. sleep hours (y-axis) shows points slanting downward from left to right. Which summary matches the plot?',
        choices: [
          'A positive relationship: more screen time goes with more sleep.',
          'A negative relationship: more screen time tends to go with less sleep.',
          'No relationship between screen time and sleep.',
          'Screen time is measured in percents of a whole.'
        ],
        answer: 1,
        hint: 'When points fall from left to right, as x increases, what happens to y?',
        coach: [
          'A positive relationship slants upward from left to right.',
          null,
          'A downward slant shows a clear negative pattern, not random scatter.',
          'Both axes measure hours, not percents of a whole.'
        ],
        explain: 'Points falling to the right show a **negative relationship**: higher screen hours are paired with fewer sleep hours.'
      },
      {
        type: 'mc', skill: sgSynth,
        stimulus: `**Practice note & table (invented):** A chemist writes, *"Heating potassium nitrate from 20 °C to 60 °C dissolves more salt, but the increase slows down at higher temperatures."*

| Temperature (°C) | Max dissolved (g per 100 g water) |
|---:|---:|
| 20 | 32 |
| 40 | 64 |
| 60 | 110 |`,
        stem: 'Does the data table support the second half of the chemist’s note (*"the increase slows down at higher temperatures"*)?',
        choices: [
          'Yes, because 110 is larger than 64.',
          'Yes, because solubility dropped to 0 at 60 °C.',
          'No, because water freezes at 40 °C.',
          'No—from 20→40 °C it rose 32 g, and from 40→60 °C it rose faster by 46 g.'
        ],
        answer: 3,
        hint: 'Compare the jump from 20→40 °C with the jump from 40→60 °C.',
        coach: [
          '110 > 64 shows solubility increased, not that the increase slowed down.',
          'Solubility rose to 110 g, it did not drop to 0.',
          'Water freezes at 0 °C, not 40 °C.',
          null
        ],
        explain: 'From 20 °C to 40 °C solubility increased by **32 g**, while from 40 °C to 60 °C it jumped by **46 g**—so the increase actually sped up, contradicting the note.'
      },
      {
        type: 'fill', skill: sgTrend, stimulus: enzymeChart,
        stem: 'On the enzyme activity graph, reaction rate rose from **18 units/min at 20 °C** to **34 units/min at 30 °C**. Rounded to the nearest whole percent, what was the **percent increase** (enter a whole number)?',
        suffix: '%',
        answer: [89],
        hint: 'Divide the gain (34 − 18 = 16) by the starting rate (18), multiply by 100%, and round to the nearest whole percent.',
        explain: 'Gain = 34 − 18 = 16. `(16 ÷ 18) × 100% = 88.88...%`, which rounds to **89%**.'
      },
      {
        type: 'mc', skill: sgTrend,
        stimulus: `**Practice Lab Graph Data (invented): Algae Biomass in Two Tanks**

| Tank | Day 1 (mg/L) | Day 5 (mg/L) |
|---|---:|---:|
| Tank A | 20 | 30 |
| Tank B | 80 | 100 |`,
        stem: 'Which tank had the larger **absolute** increase in algae, and which had the larger **percent** increase?',
        choices: [
          'Tank A had both the larger absolute increase and the larger percent increase.',
          'Tank B had both the larger absolute increase and the larger percent increase.',
          'Both tanks increased by the same percent (+25%) over five days.',
          'Tank B gained more units (+20 mg/L); Tank A gained a higher percent (+50%).'
        ],
        answer: 3,
        hint: 'Compare raw difference (`new − old`) separately from `(new − old) ÷ old × 100%`.',
        coach: [
          'Tank A rose by +10 mg/L while Tank B rose by +20 mg/L.',
          'Check percent increase: Tank A is 10 ÷ 20 = 50%, whereas Tank B is 20 ÷ 80 = 25%.',
          'Only Tank B rose by 25%; Tank A rose by 50%.',
          null
        ],
        explain: 'Tank B gained more raw algae (**+20 mg/L** vs. +10 mg/L), while Tank A grew more in percentage (**+50%** vs. +25%).'
      }
    ]
  });

  /* ======================================================================
     LESSON 3: s-stats — Using Data and Statistics in Science (15m)
     ====================================================================== */
  const stCenter = 'Calculate mean, median, mode, and range';
  const stOutlier = 'Predict how outliers and shifts affect data';
  const stProb = 'Calculate probability and count outcomes';

  L({
    id: 's-stats',
    guided: true,
    objectives: [
      'Calculate mean, median (including sorting first and averaging two middle values), mode, and range',
      'Predict how outliers and constant shifts affect center and spread, and find a missing value from a target mean',
      'Calculate independent and dependent probabilities (without replacement), and count combinations and permutations using factorials'
    ],
    examples: {
      [stCenter]: 'Center and spread in lab data',
      [stOutlier]: 'Outliers and missing values',
      [stProb]: 'Probability, permutations, and combinations'
    },
    body: `
      **Quick check** · Put these six lab readings in order from least to greatest, and name the two numbers in the middle: 18, 11, 24, 15, 11, 20.

      :::solution Check the order
      Ordered: 11, 11, **15, 18**, 20, 24. The two middle values are **15 and 18** (their average is 16.5).
      :::

      A city water report lists eight lead readings (in parts per billion): 2, 2, 3, 3, 3, 4, 4, and 27 (from one corroded pipe). Does the mean or the median give a truer picture of water in most homes?

      :::solution Check your hunch
      The **median** (3 ppb) reflects most homes better than the mean (6 ppb), because one extreme 27 ppb reading pulls the mean up. Let us see why—and how to calculate every measure cleanly.
      :::

      ## Center and spread in lab data

      A **measure of center** summarizes a dataset with one typical value, while **range** measures spread from lowest to highest (**max − min**). The **mean** divides the sum of all readings by the count; the **median** is the middle value *after sorting from least to greatest* (for an even count, average the two middle numbers); and the **mode** is the most frequent reading.

      :::example Practice data: Dissolved oxygen (mg/L) in 5 stream samples: 7.2, 6.4, 8.0, 6.4, 7.0
      - **Mean:** (7.2 + 6.4 + 8.0 + 6.4 + 7.0) ÷ 5 = 35.0 ÷ 5 = **7.0 mg/L**
      - **Median:** Sort first → 6.4, 6.4, **7.0**, 7.2, 8.0 → **7.0 mg/L**
      - **Mode:** **6.4 mg/L** (appears twice)
      - **Range:** 8.0 − 6.4 = **1.6 mg/L**
      :::

      {{check:0}}

      ## Outliers and missing values

      An **outlier** is a measurement far above or below the rest of the group. Because the mean adds every value's size, an outlier pulls the **mean** strongly toward it, whereas the **median** depends only on middle position and barely moves. Also, if every measurement shifts by the same constant (for example, +2 °C), the mean, median, and mode all shift by +2, while the **range stays unchanged** because both max and min shift equally. To find a **missing trial value** from a target mean, reverse the division: **needed total = target mean × total count**, then subtract the known values.

      ${germDotPlot}

      :::example Finding a missing lab reading
      Four water samples need a mean pH of **7.0**. The first three read 6.8, 7.2, and 6.6. What must the fourth sample read?
      - Needed total for 4 samples: 7.0 × 4 = 28.0
      - Current sum: 6.8 + 7.2 + 6.6 = 20.6
      - Missing reading: 28.0 − 20.6 = **7.4**
      :::

      If you watch the video, listen for why sorting comes before finding the median and why outliers affect the mean most.

      {{video}}

      {{check:1}}

      {{check:2}}

      ## Probability, permutations, and combinations

      **Probability** measures how likely an outcome is: **favorable outcomes ÷ total equally likely outcomes**. For two **independent events** (one does not change the other, such as picking **with replacement**), multiply their probabilities: **P(A and B) = P(A) × P(B)**. For **dependent events** (such as sampling **without replacement**, where the first pick is *not* put back), the first outcome shrinks the remaining pool—so **P(A, then B) = P(A) × P(B given A)** uses 1 fewer item in the denominator (and 1 fewer in the numerator if both picks share the same category).

      When counting arrangements, a **combination** ignores order (picking 2 soil additives to mix in one pot), whereas a **permutation** cares about order (testing 1st vs. 2nd in sequence). To count all possible orderings of *n* distinct items, use a **factorial (*n*!)**—multiplying *n* by every positive whole number below it down to 1 (for example, 4! = 4 × 3 × 2 × 1 = 24, and 0! = 1).

      ${phHist}

      :::example Independent vs. dependent probability and factorial permutations
      From the 20 garden plots above, 8 have pH 6.0–6.4, so **P(6.0–6.4)** = 8/20 = **0.4** (40%).
      - **Independent (with replacement):** Test a plot, return its tag, and pick again → **P(both 6.0–6.4)** = (8/20) × (8/20) = **0.16** (16%).
      - **Dependent (without replacement):** Pick 2 different plots without returning the first tag → after 1 pH 6.0–6.4 plot is chosen, only **7** of **19** plots remain in that range, so **P(both 6.0–6.4)** = (8/20) × (7/19) = 56/380 = **14/95** (about 14.7%).

      If a botanist has 4 fertilizers and picks 2 to mix together (order doesn't matter), there are (4 × 3) ÷ 2 = **6 combinations**. If she schedules all **4** fertilizers in a 1st, 2nd, 3rd, and 4th weekly sequence (order matters), there are **4! = 4 × 3 × 2 × 1 = 24 permutations** (and picking just 2 of 4 in order gives 4! ÷ 2! = 4 × 3 = 12).
      :::

      {{check:3}}

      {{check:4}}

      {{check:5}}

      Now apply what you learned to the city lead readings from the opening question: 2, 2, 3, 3, 3, 4, 4, 27 ppb. The mean is 48 ÷ 8 = 6 ppb, while the median (average of the 4th and 5th sorted readings, 3 and 3) is 3 ppb—confirming why the median describes typical homes better.
    `,
    checks: [
      {
        type: 'fill', skill: stCenter,
        stem: 'Practice trial: Six soil temperature readings (°C) are **19, 14, 22, 16, 25, 17**. Find the **median** temperature.',
        suffix: '°C',
        answer: [18],
        hint: 'Sort the six readings from least to greatest first, then average the 3rd and 4th values.',
        explain: 'Sorted: 14, 16, **17, 19**, 22, 25. Average the middle two: (17 + 19) ÷ 2 = **18 °C**.'
      },
      {
        type: 'mc', skill: stOutlier, stimulus: germDotPlot, contextInLesson: true,
        stem: 'In the bean-sprout dot plot, if a warmer greenhouse speeds up **every** seed so each sprout time decreases by **1 day**, what happens to the **range**?',
        choices: [
          'The range decreases by 1 day.',
          'The range increases by 1 day.',
          'The range stays 10 days because both the maximum and minimum drop by 1 day.',
          'The range becomes equal to the mean.'
        ],
        answer: 2,
        hint: 'Calculate the new maximum (14 − 1) and new minimum (4 − 1), then subtract.',
        coach: [
          'Subtracting 1 from every data point shifts the whole plot left without squeezing it together.',
          'Every point moves by the same amount, so the gap between lowest and highest does not widen.',
          null,
          'Range is max − min (10 days), which is very different from the shifted mean (5.5 days).'
        ],
        explain: 'New min = 3, new max = 13, so range = 13 − 3 = **10 days** (unchanged).'
      },
      {
        type: 'fill', skill: stOutlier,
        stem: 'A lab wants an average score of **80** across **5** water-quality tests. The first four tests scored **76, 82, 74, and 84**. What score is needed on the fifth test?',
        answer: [84],
        hint: 'Multiply 80 × 5 to get the total needed, then subtract the sum of the first four tests.',
        explain: 'Needed total: 80 × 5 = 400. Current sum: 76 + 82 + 74 + 84 = 316. Fifth test needed: 400 − 316 = **84**.'
      },
      {
        type: 'mc', skill: stProb, stimulus: phHist, contextInLesson: true,
        stem: 'Using the soil pH histogram (20 plots total), a technician picks one plot at random, records its pH, returns the tag, and picks a second plot at random. What is the probability that **both** plots are in the **6.5–6.9** range?',
        choices: [
          '2/5 (40%)',
          '1/5 (20%)',
          '4/20 (20%)',
          '1/25 (4%)'
        ],
        answer: 3,
        hint: 'Find the single-plot probability for 6.5–6.9 (4 out of 20 = 1/5), then multiply for two independent picks.',
        coach: [
          '2/5 is 1/5 + 1/5 (adding instead of multiplying independent probabilities).',
          '1/5 is the probability for a single plot, not two plots in a row.',
          '4/20 simplifies to 1/5, which is only the first pick.',
          null
        ],
        explain: 'P(6.5–6.9) = 4/20 = 1/5. For two independent picks: (1/5) × (1/5) = **1/25 (4%)**.'
      },
      {
        type: 'mc', skill: stProb, stimulus: phHist, contextInLesson: true,
        stem: 'Using the same soil pH histogram (20 plots total, with 5 plots in the **5.5–5.9** range), a technician selects **two different plots without replacement**. What is the probability that **both** plots are in the **5.5–5.9** range?',
        choices: [
          '1/16 (6.25%)',
          '1/19 (about 5.3%)',
          '1/4 (25%)',
          '9/39 (about 23.1%)'
        ],
        answer: 1,
        hint: 'First pick is 5/20. Because the first plot is NOT replaced, how many 5.5–5.9 plots and total plots remain for the second pick?',
        coach: [
          '1/16 = (5/20) × (5/20) assumes replacement. Without replacement, only 4 of 19 plots remain on the second pick.',
          null,
          '1/4 is the chance for a single pick only.',
          'Remember to multiply probabilities rather than adding numerators and denominators.'
        ],
        explain: 'First pick = 5/20 = 1/4. Second pick without replacement = 4/19. Multiply: `(1/4) × (4/19) =` **1/19** (about 5.3%).'
      },
      {
        type: 'fill', skill: stProb,
        stem: 'A lab must run **4** different water tests (pH, turbidity, nitrate, dissolved oxygen) one after another in sequence. Using the factorial **`4!`**, how many distinct test orders (permutations) are possible?',
        suffix: 'orders',
        answer: [24],
        hint: 'Evaluate 4! = 4 × 3 × 2 × 1.',
        explain: 'All 4 tests in order gives **`4!` = 4 × 3 × 2 × 1 = 24** possible sequences.'
      }
    ],
    keyPoints: [
      'Always sort values before finding the median; for an even number of values, average the two middle numbers.',
      'Outliers pull the mean strongly; adding or subtracting the same constant shifts the mean/median/mode but leaves range unchanged.',
      'Missing value = (target mean × total count) − sum of known values.',
      'Multiply independent probabilities (with replacement); reduce remaining items by 1 for dependent picks (without replacement); use combinations when order does not matter and factorials (`n!`) for full permutations.'
    ],
    quiz: [
      {
        type: 'mc', skill: stCenter, followUp: true,
        stem: 'A student says the median of **12, 30, 8, 14, 20** is **8** because 8 sits in the middle of the list. What mistake did the student make?',
        choices: [
          'He forgot to divide 8 by 5.',
          'He did not sort the numbers from least to greatest first; the true median is 14.',
          'He calculated the range instead of the median.',
          'He needed to average 8 and 14.'
        ],
        answer: 1,
        hint: 'What is the very first step when finding a median?',
        coach: [
          'Dividing by 5 gives the mean, not the median.',
          null,
          'Range is max − min (30 − 8 = 22), not 8.',
          'There are 5 numbers (an odd count), so there is one single middle number once sorted.'
        ],
        explain: 'Sorting first gives 8, 12, **14**, 20, 30, so the median is **14**.'
      },
      {
        type: 'fill', skill: stCenter,
        stem: 'Practice lab readings (g): **45, 52, 48, 60, 45**. What is the **mean** of these five readings?',
        suffix: 'g',
        answer: [50],
        hint: 'Add all five numbers and divide by 5.',
        explain: '45 + 52 + 48 + 60 + 45 = 250. 250 ÷ 5 = **50 g**.'
      },
      {
        type: 'dropdown', skill: stOutlier, followUp: true, stimulus: germDotPlot,
        stem: 'In the bean-sprout dot plot, if the 14-day outlier seed is removed, the mean [[0]] and the range drops from 10 days to [[1]] days.',
        blanks: [
          { options: ['decreases from 6.5 to about 5.4', 'increases from 6.5 to 7.0', 'stays exactly 6.5'], answer: 0 },
          { options: ['3', '7', '10'], answer: 0 }
        ],
        hint: 'Without 14, the remaining 7 values are 4, 5, 5, 5, 6, 6, 7.',
        explain: 'Remaining sum = 38, so mean = 38 ÷ 7 ≈ **5.4** days (down from 6.5). New range = 7 − 4 = **3 days**.'
      },
      {
        type: 'fill', skill: stOutlier,
        stem: 'Three soil samples have a mean moisture of **24%**. Two of the samples read **21%** and **26%**. What is the third sample’s moisture?',
        suffix: '%',
        answer: [25],
        hint: 'Total needed for 3 samples = 24 × 3.',
        explain: 'Needed total = 24 × 3 = 72. 72 − (21 + 26) = 72 − 47 = **25%**.'
      },
      {
        type: 'mc', skill: stProb, followUp: true,
        stem: 'A genetics lab has **5** tomato varieties and wants to pick **2** different varieties to cross-pollinate (pollen mixing makes Variety A + B identical to B + A). How many distinct pairs are possible?',
        choices: ['20', '25', '7', '10'],
        answer: 3,
        hint: 'Because order does not matter, divide the ordered pairs (5 × 4) by 2.',
        coach: [
          '20 is the number of permutations (where order matters). Here A + B is the same pair as B + A.',
          '5 × 5 allows crossing a variety with itself and counts order twice.',
          'Adding 5 + 2 does not count combinations.',
          null
        ],
        explain: 'Order does not matter, so this is a **combination**: (5 × 4) ÷ 2 = **10 pairs**.'
      },
      {
        type: 'drag', skill: stProb,
        stem: 'Classify each science counting task as a **Combination (order does not matter)** or a **Permutation (order matters)**.',
        items: [
          'Choosing 3 water bottles out of 8 to send for lab testing',
          'Assigning 3 volunteers to 1st, 2nd, and 3rd place in a reaction-time trial',
          'Picking 2 chemicals to pour together into one beaker at the same time',
          'Sequencing 4 steps of a procedure in exact Step 1 to Step 4 order'
        ],
        targets: [
          { label: 'Combination', answer: [0, 2] },
          { label: 'Permutation', answer: [1, 3] }
        ],
        hint: 'Ask: if I swap the items, does it create a different result?',
        explain: 'Picking a group or mixing together ignores order (**combinations**); rankings and step sequences depend on order (**permutations**).'
      },
      {
        type: 'mc', skill: stProb,
        stem: 'A sample tray holds **10** water vials: **4** come from a pond and **6** come from a well. A technician draws two vials at random **without putting the first vial back** (dependent sampling). What is the probability that **both** vials are pond water?',
        choices: [
          '2/15',
          '2/5',
          '4/25',
          '7/19'
        ],
        answer: 0,
        hint: 'Start with 4/10 for the first pond vial, then multiply by the remaining pond vials out of 9.',
        coach: [
          null,
          '2/5 is the probability of picking just one pond vial.',
          '4/25 = (4/10) × (4/10) assumes you put the first vial back (with replacement).',
          'Multiply `(4/10) × (3/9)` instead of adding 4 + 3 and 10 + 9.'
        ],
        explain: 'First pick = 4/10. Without replacement, 3 pond vials and 9 total vials remain: `(4/10) × (3/9) = 12/90 =` **2/15**.'
      },
      {
        type: 'mc', skill: stProb,
        stem: 'A soil lab has **6** different mineral samples to display in a row from left to right. Which expression gives the total number of possible arrangements, and what is its value?',
        choices: [
          '6 × 6 = 36',
          '(6 × 5) ÷ 2 = 15',
          '6 + 5 + 4 + 3 + 2 + 1 = 21',
          '6! = 6 × 5 × 4 × 3 × 2 × 1 = 720'
        ],
        answer: 3,
        hint: 'There are 6 choices for spot 1, 5 for spot 2, 4 for spot 3, and so on—which is `6!`.',
        coach: [
          '6 × 6 only picks two spots while allowing repeats.',
          '15 counts unordered pairs (combinations of 2), not all 6 arranged in order.',
          'Permutations multiply choices across spots (`6!`), never add them.',
          null
        ],
        explain: 'Arranging all 6 distinct samples in order uses **`6!` = 6 × 5 × 4 × 3 × 2 × 1 = 720** permutations.'
      }
    ],
    recall: [
      {
        type: 'fill', skill: stCenter,
        stem: 'Find the **range** of these seven wind-speed measurements (km/h): **14, 29, 18, 11, 25, 33, 20**.',
        suffix: 'km/h',
        answer: [22],
        hint: 'Subtract the smallest value from the largest value.',
        explain: 'Maximum = 33, minimum = 11. Range = 33 − 11 = **22 km/h**.'
      },
      {
        type: 'fill', skill: stCenter,
        stem: 'Find the **median** of these eight reaction times (seconds): **1.8, 1.2, 2.4, 1.5, 1.9, 1.3, 2.1, 1.7**.',
        suffix: 'seconds',
        answer: [1.75],
        hint: 'Sort all eight numbers first, then average the 4th and 5th values.',
        explain: 'Sorted: 1.2, 1.3, 1.5, **1.7, 1.8**, 1.9, 2.1, 2.4. Median = (1.7 + 1.8) ÷ 2 = **1.75 seconds**.'
      },
      {
        type: 'mc', skill: stOutlier,
        stem: 'Six test tubes hold 10, 11, 10, 12, 11, and 36 mL of liquid. Which statement best compares the mean and median?',
        choices: [
          'The median (11 mL) is pulled higher than the mean (15 mL).',
          'The 36 mL outlier pulls the mean up to 15 mL, while the median stays at 11 mL.',
          'Both mean and median equal 36 mL.',
          'Removing 36 mL would increase the mean.'
        ],
        answer: 1,
        hint: 'Calculate the mean (sum ÷ 6) and the sorted median, then compare.',
        coach: [
          'Check which is larger: 15 mL (mean) or 11 mL (median).',
          null,
          'Neither mean nor median equals the extreme maximum value.',
          'Removing the high outlier (36 mL) will lower the mean, not raise it.'
        ],
        explain: 'Sum = 90, so mean = 90 ÷ 6 = **15 mL**, pulled up by the 36 mL outlier. Sorted middle two are 11 and 11, so median = **11 mL**.'
      },
      {
        type: 'fill', skill: stOutlier,
        stem: 'Five solar panels have a mean output of **280 W**. Four of the panels produce **270 W, 290 W, 275 W, and 285 W**. What is the output of the fifth panel?',
        suffix: 'W',
        answer: [280],
        hint: 'Multiply 280 × 5, then subtract the four known outputs.',
        explain: 'Needed total = 280 × 5 = 1,400 W. Sum of four = 1,120 W. Fifth panel = 1,400 − 1,120 = **280 W**.'
      },
      {
        type: 'mc', skill: stProb,
        stem: 'In a lab drawer, 3 of 10 batteries are dead and 7 are fresh. If you pick one battery, put it back, and pick a second battery at random, what is the probability that **both** are dead?',
        choices: ['6/10', '3/10', '9/100', '9/10'],
        answer: 2,
        hint: 'Each independent pick has a 3/10 chance of being dead. Multiply the two probabilities.',
        coach: [
          '6/10 adds 3/10 + 3/10 instead of multiplying.',
          '3/10 is the chance for one dead battery, not two in a row.',
          null,
          '9/10 is 90%, far higher than picking even one dead battery.'
        ],
        explain: '(3/10) × (3/10) = **9/100** (9%).'
      },
      {
        type: 'fill', skill: stProb,
        stem: 'A biologist must run **3** different tests (pH, salinity, oxygen) in a specific 1st, 2nd, and 3rd sequence. How many different sequences (permutations) are possible?',
        suffix: 'sequences',
        answer: [6],
        hint: 'Multiply the choices for 1st × 2nd × 3rd: 3 × 2 × 1.',
        explain: 'Order matters: 3 × 2 × 1 = **6 sequences**.'
      },
      {
        type: 'mc', skill: stProb,
        stem: 'A lab drawer contains **12** test tubes, **3** of which are cracked. If you pick two tubes one after another **without replacement**, what is the probability that **both** are cracked?',
        choices: [
          '1/16',
          '1/4',
          '5/23',
          '1/22'
        ],
        answer: 3,
        hint: 'First draw = 3/12. After removing one cracked tube, how many cracked tubes and total tubes are left?',
        coach: [
          '1/16 = (3/12) × (3/12) assumes replacement. Here the first tube stays out.',
          '1/4 = 3/12 is the probability for a single cracked tube.',
          'Multiply `(3/12) × (2/11)` instead of adding.',
          null
        ],
        explain: 'Dependent probability: `(3/12) × (2/11) = (1/4) × (2/11) = 2/44 =` **1/22**.'
      },
      {
        type: 'fill', skill: stProb,
        stem: 'A field crew must inspect **5** monitoring wells in a specific 1st-through-5th order. Using **`5!`**, how many different inspection routes are possible?',
        suffix: 'routes',
        answer: [120],
        hint: 'Multiply 5 × 4 × 3 × 2 × 1.',
        explain: '`5!` = 5 × 4 × 3 × 2 × 1 = **120 routes**.'
      }
    ]
  });

  /* ======================================================================
     LESSON 4: s-reasoning — Evaluating Evidence and Conclusions (15m)
     ====================================================================== */
  const srFact = 'Distinguish observations, inferences, laws, and theories';
  const srMain = 'Distinguish main conclusions from supporting details';
  const srEvid = 'Evaluate evidence that supports or weakens a claim';
  const srFlaw = 'Spot unstated assumptions and faulty reasoning';

  L({
    id: 's-reasoning',
    guided: true,
    objectives: [
      'Distinguish direct observations from inferences, and scientific laws from scientific theories',
      'Identify the main idea or central conclusion of a science passage or diagram versus supporting measurements or unrelated details',
      'Identify specific evidence that strengthens, weakens, or is irrelevant to a scientific claim',
      'Spot unstated assumptions, correlation-vs.-causation errors, and extreme qualifiers'
    ],
    examples: {
      [srFact]: 'Observations, inferences, laws, and theories',
      [srMain]: 'Finding the main idea vs. supporting details',
      [srEvid]: 'Supporting and weakening a claim',
      [srFlaw]: 'Assumptions, correlation, and qualifiers'
    },
    body: `
      **Quick check** · You walk outside and see wet pavement and puddles on the street. Which statement is a direct **observation**, and which is an **inference**: (A) *"The pavement is wet."* (B) *"It rained last night."*?

      :::solution Check observation vs. inference
      **(A)** is a direct **observation** (seen directly). **(B)** is an **inference**—a logical conclusion, though a street sweeper or broken sprinkler could also wet the pavement.
      :::

      A neighborhood blog sees that ice-cream sales and sunburn visits rise in the same months and declares, *"Eating ice cream causes sunburns."* Meanwhile, a commenter dismisses climate science by saying, *"It's only a theory, just a guess."* How do we evaluate both claims?

      :::solution Check your hunch
      Ice-cream sales and sunburns only **correlate**—hot sunny weather drives both. And in science, a **theory** is a deeply tested explanation backed by vast evidence, not a guess. Let us sharpen these reasoning tools.
      :::

      ## Observations, inferences, laws, and theories

      An **observation** is information gathered directly through the senses or instruments, while an **inference** is a conclusion drawn from observations. A **scientific law** describes *what* consistently happens in nature (often as an equation, like conservation of mass), whereas a **scientific theory** is a well-tested, evidence-backed explanation of *why* and *how* phenomena happen (like germ theory or plate tectonics). Theories do not "graduate" into laws—laws describe patterns, and theories explain them.

      {{check:0}}

      ## Finding the main idea vs. supporting details

      A **main idea** (or central conclusion) states the overarching takeaway that an entire science passage or diagram proves, whereas a **supporting detail** is a single measurement, step, or example that backs it up—and a **side detail** is true yet unrelated to the central conclusion. Separating the main idea from individual numbers keeps you from mistaking one narrow fact for the report's core message.

      ${coverCropReport}

      ${coverCropChart}

      :::example Separating central conclusion from supporting details
      Look at the cover-crop report and bar chart together:
      - **Main idea (central conclusion):** Planting winter rye cover crops substantially reduces spring topsoil erosion compared with bare soil.
      - **Supporting detail:** Cover plots lost **1.4 tons/acre** while bare plots lost **5.8 tons/acre** (direct evidence backing the main idea).
      - **Side detail:** The grain drill was **yellow** and cost $4,200 to rent (true in the passage, yet irrelevant to erosion).
      :::

      {{check:4}}

      {{check:5}}

      ## Supporting and weakening a claim

      Once you can identify a passage or diagram's central claim, the next step is testing whether specific evidence backs it up or undercuts it. To test a scientific **claim**, check whether data directly addresses that specific claim. A common GED trap offers a statement that is **true** from the passage or table, yet fails to support the claim because it skips the variable being tested. Evidence **strengthens** a claim when it rules out alternative explanations or adds consistent data; it **weakens** a claim when another variable could explain the result or data contradicts the pattern.

      ${marshTable}

      :::example Testing a claim with field data
      *Claim:* *"Higher water salinity reduces cordgrass cover in this tidal marsh."*
      - **Strengthens:** Across Sites 1–4, salinity rises from 5 to 32 ppt while cordgrass drops from 82% to 18%, and **mean summer water temp stayed constant at 24 °C** (ruling out temperature as a confounder).
      - **True but does NOT support the claim:** *"Site 1 has 82% cordgrass cover."* (One site alone shows no relationship with salinity.)
      :::

      If you watch the video, listen for how checking alternative causes helps decide whether evidence truly supports a claim.

      {{video}}

      {{check:1}}

      ## Assumptions, correlation, and qualifiers

      An **unstated assumption** is a hidden belief a conclusion relies on without proving it. **Correlation vs. causation** mistakes happen when two trends move together (like ice-cream sales and sunburns) and someone assumes one causes the other while ignoring a third factor (summer heat). Finally, watch for **extreme qualifiers** like *"always," "never," "all,"* or *"only"*—even one counterexample refutes an absolute claim.

      ${compostNote}

      :::example Spotting an extreme qualifier and hidden assumption
      In the compost report, the gardener's data supports *"turning the leaf-and-scrap pile sped up composting in this trial,"* but saying *"turning always cuts breakdown time nearly in half for every type of yard waste"* overreaches using **extreme qualifiers** ("always," "every") and assumes woody branches behave just like soft kitchen scraps.
      :::

      {{check:2}}

      {{check:3}}

      Returning to the opening blog post: summer sunlight is the hidden third factor causing both ice-cream cravings and sunburns (**correlation, not causation**), and calling a scientific theory "just a guess" confuses everyday slang with an evidence-backed **explanation**.
    `,
    checks: [
      {
        type: 'drag', skill: srFact,
        stem: 'Match each statement to **Observation**, **Inference**, **Scientific law**, or **Scientific theory**.',
        items: [
          'The thermometer in the beaker reads 78 °C.',
          'The liquid is likely alcohol rather than pure water because it is boiling below 100 °C.',
          'In a closed reaction, total mass of products always equals total mass of reactants.',
          'Infectious diseases are caused by microscopic organisms invading and multiplying in hosts.'
        ],
        targets: [
          { label: 'Observation', answer: [0] },
          { label: 'Inference', answer: [1] },
          { label: 'Scientific law', answer: [2] },
          { label: 'Scientific theory', answer: [3] }
        ],
        hint: 'Instrument reading = observation; deduction = inference; universal "what happens" rule = law; deep "why/how" explanation = theory.',
        explain: '78 °C is a direct **observation**; identifying the liquid is an **inference**; conservation of mass states *what* happens (**law**); germ theory explains *why* infection occurs (**theory**).'
      },
      {
        type: 'mc', skill: srEvid, stimulus: marshTable, contextInLesson: true,
        stem: 'A biologist claims, *"Higher salinity causes lower cordgrass cover."* Which finding from a follow-up survey would **WEAKEN** that claim?',
        choices: [
          'At Site 4, water salinity was measured at 32 ppt.',
          'Sites 3 and 4 also had heavy industrial boat wakes that tore out plant roots, while Sites 1 and 2 were sheltered.',
          'Cordgrass leaves excrete salt crystals through tiny glands.',
          'Mean summer water temperature was 24 °C at all four sites.'
        ],
        answer: 1,
        hint: 'Look for an alternative cause that could explain why Sites 3 and 4 had less cordgrass.',
        coach: [
          '32 ppt is simply a true value from the table; it does not weaken the claim.',
          null,
          'Salt-excreting glands explain how cordgrass handles salt, not why the claim would be wrong.',
          'Constant temperature actually strengthens the claim by ruling out temperature differences.'
        ],
        explain: 'Boat wakes damaging roots at Sites 3 and 4 introduce an **alternative cause**, weakening the claim that salinity alone caused the lower cover.'
      },
      {
        type: 'dropdown', skill: srFlaw, stimulus: compostNote, contextInLesson: true,
        stem: 'In the compost report, the words *"always"* and *"every type"* are [[0]] that go beyond the data, because the conclusion rests on the unstated assumption that [[1]].',
        blanks: [
          { options: ['extreme qualifiers', 'direct observations', 'control variables'], answer: 0 },
          { options: ['all yard wastes break down at the same rate as leaves and scraps', 'Pile X was warmer than Pile Y'], answer: 0 }
        ],
        hint: 'Which words make the claim absolute, and what hidden premise must be true for the claim to hold for all yard waste?',
        explain: '**"Always"** and **"every type"** are **extreme qualifiers**; extending one test to all yard waste assumes **all yard wastes behave like leaves and kitchen scraps**.'
      },
      {
        type: 'mc', skill: srFlaw,
        stem: 'A town notices that months with higher electric-fan sales also have higher drowning rates at local lakes, and a headline warns, *"Electric fans increase drowning risk."* What is the flaw in this reasoning?',
        choices: [
          'It relies on an observation rather than an instrument.',
          'It uses a scientific law instead of a scientific theory.',
          'It fails to include an extreme qualifier.',
          'It mistakes correlation for causation, ignoring hot summer weather.'
        ],
        answer: 3,
        hint: 'Do fans cause people to drown, or does one summer condition cause people to buy fans AND swim more?',
        coach: [
          'Sales and drowning counts are measurable observations, not the reasoning flaw.',
          'Neither a scientific law nor a theory is involved in this headline error.',
          'Adding an extreme qualifier would worsen the claim, not fix it.',
          null
        ],
        explain: 'Hot summer temperatures drive both fan purchases and swimming—a classic **correlation vs. causation** error.'
      },
      {
        type: 'mc', skill: srMain, stimulus: coverCropReport + '\n\n' + coverCropChart, contextInLesson: true,
        stem: 'Which sentence best states the **main idea (central conclusion)** of the winter rye cover-crop report and chart?',
        choices: [
          'The yellow grain drill used to plant rye cost $4,200 to rent.',
          'Researchers monitored 12 neighboring test plots for two spring seasons.',
          'Winter rye cover crops substantially reduce spring topsoil erosion compared with bare soil.',
          'Bare soil plots lost 5.8 tons of topsoil per acre during spring storms.'
        ],
        answer: 2,
        hint: 'Ask which statement summarizes what the whole study and chart show—not just one number or equipment detail.',
        coach: [
          'The drill color and rental price are minor background details unrelated to soil erosion.',
          'Monitoring 12 plots is a method detail explaining *how* they tested, not the central conclusion.',
          null,
          '5.8 tons/acre is one supporting measurement rather than the full comparison and conclusion.'
        ],
        explain: 'The overall conclusion combining the passage and bar chart is that **winter rye cover crops substantially reduce spring soil erosion** compared with bare soil.'
      },
      {
        type: 'drag', skill: srMain, stimulus: coverCropReport + '\n\n' + coverCropChart, contextInLesson: true,
        stem: 'Classify each statement from the winter rye report and chart as the **Main idea**, a **Supporting detail**, or an **Unrelated side detail**.',
        items: [
          'Keeping winter rye roots in the soil reduces spring soil erosion compared with leaving soil bare.',
          'Winter rye plots averaged 1.4 tons/acre of soil loss vs. 5.8 tons/acre on bare plots.',
          'The rental grain drill was painted yellow.'
        ],
        targets: [
          { label: 'Main idea (central conclusion)', answer: [0] },
          { label: 'Supporting detail (evidence)', answer: [1] },
          { label: 'Unrelated side detail', answer: [2] }
        ],
        hint: 'Separate the overall takeaway, the measured data comparing the two groups, and a background fact that does not prove erosion.',
        explain: 'Reducing erosion is the **main idea**, the 1.4 vs. 5.8 tons/acre measurements are **supporting details**, and the yellow drill color is an **unrelated side detail**.'
      }
    ],
    keyPoints: [
      'Observations report direct measurements; inferences interpret them.',
      'A scientific law describes *what* happens; a scientific theory is a well-tested explanation of *why* it happens.',
      'Distinguish a passage or diagram’s main idea (central conclusion) from a single supporting measurement or an unrelated side detail.',
      'True details from a passage do not support a claim unless they directly test the variable in question.',
      'Watch for unstated assumptions, correlation mistaken for causation, and extreme qualifiers ("all," "never," "only").'
    ],
    quiz: [
      {
        type: 'mc', skill: srFact, followUp: true,
        stem: 'Which statement best explains the relationship between a **scientific law** and a **scientific theory**?',
        choices: [
          'A theory becomes a law once scientists prove it 100%.',
          'A law is an unverified guess, while a theory is a mathematical equation.',
          'A law describes a consistent pattern in nature, while a theory provides a well-tested explanation of why it happens.',
          'Laws apply only in physics, and theories apply only in biology.'
        ],
        answer: 2,
        hint: 'Does a theory "turn into" a law, or do they serve two different roles?',
        coach: [
          'Theories and laws do not convert into each other; they do different jobs.',
          'It is the opposite: laws often use equations to describe patterns, and theories are well-tested explanations, not guesses.',
          null,
          'Both physics and biology have laws and theories.'
        ],
        explain: 'Laws describe **what** consistently happens; theories explain **why and how** based on broad evidence.'
      },
      {
        type: 'mc', skill: srEvid, followUp: true,
        stimulus: `**Practice field report (invented):** Ecologists counted native bees in 12 city parks. Six parks planted wildflower strips and averaged 42 bee visits per hour. Six parks kept mowed grass and averaged 11 bee visits per hour. The ecologists concluded that planting wildflowers increases bee visits.`,
        stem: 'Which additional piece of evidence would **STRENGTHEN** the ecologists’ conclusion?',
        choices: [
          'The six wildflower parks were also the only parks where pesticides were banned.',
          'All 12 parks had similar tree shade, water sources, and pesticide-free rules before the wildflowers were planted.',
          'Bees can fly up to several kilometers from their hives.',
          'Mowed grass parks are cheaper for the city to maintain.'
        ],
        answer: 1,
        hint: 'What strengthens a study by ruling out other possible explanations?',
        coach: [
          'A pesticide difference would be a confounding variable that weakens the wildflower claim.',
          null,
          'Bee flight range is true biologically, but does not test wildflowers vs. mowed grass.',
          'Maintenance cost is unrelated to why bees visited the parks.'
        ],
        explain: 'Showing that shade, water, and pesticide rules were **similar across all 12 parks** rules out confounders and strengthens the wildflower claim.'
      },
      {
        type: 'mc', skill: srFlaw, followUp: true,
        stimulus: `**Practice lab note (invented):** A student heats two identical copper rods. Rod 1 is heated for 5 minutes and expands by 0.8 mm. Rod 2 stays at room temperature and does not expand. The student concludes: *"All solid materials expand when heated."*`,
        stem: 'What makes the student’s conclusion **overstated**?',
        choices: [
          '0.8 mm is too small to measure with calipers.',
          'Room temperature is not an observation.',
          'Copper is a liquid at room temperature.',
          'Testing only copper cannot prove *all* solids expand when heated.'
        ],
        answer: 3,
        hint: 'Notice the extreme qualifier *"All solid materials"* compared with what was actually tested.',
        coach: [
          '0.8 mm is measurable with standard lab tools like micrometers or calipers.',
          'Room temperature is a measurable observation.',
          'Copper is solid at room temperature.',
          null
        ],
        explain: 'Using the extreme qualifier **"all"** stretches an experiment on a single metal (copper) to every solid material without testing other solids (some materials even contract over certain temperature ranges).'
      },
      {
        type: 'dropdown', skill: srFact,
        stem: 'When a nurse records *"Patient heart rate is 92 beats per minute,"* that is an [[0]]. When the nurse adds *"The patient may be dehydrated or anxious,"* that is an [[1]].',
        blanks: [
          { options: ['observation', 'inference', 'scientific law'], answer: 0 },
          { options: ['observation', 'inference', 'scientific law'], answer: 1 }
        ],
        hint: 'Which statement comes straight from a measurement, and which interprets possible causes?',
        explain: '92 bpm is a direct **observation**; suggesting dehydration or anxiety as a cause is an **inference**.'
      },
      {
        type: 'mc', skill: srEvid,
        stimulus: `**Practice data (invented):** A coffee shop claims its insulated travel mug keeps coffee hot longer than any competitor. In a 30-minute test, its mug dropped from 85 °C to 74 °C, while Competitor Z dropped from 85 °C to 71 °C.`,
        stem: 'Why does this test **NOT** fully support the shop’s claim (*"longer than any competitor"*)?',
        choices: [
          'Competitor Z stayed warmer than the shop’s mug.',
          'The shop tested only one competitor, not every competitor on the market.',
          'Both mugs started at different temperatures.',
          '30 minutes is not enough time for heat to move.'
        ],
        answer: 1,
        hint: 'Compare the words *"any competitor"* with how many competitors were tested.',
        coach: [
          '74 °C is warmer than 71 °C, so the shop’s mug did beat Competitor Z.',
          null,
          'Both mugs started at 85 °C.',
          'Heat moved in both mugs (11 °C and 14 °C drops).'
        ],
        explain: 'Testing **only Competitor Z** cannot support an extreme claim about **"any competitor"** on the market.'
      },
      {
        type: 'mc', skill: srFlaw,
        stem: 'A school principal notices that students who carry reusable water bottles score 12% higher on science quizzes and announces, *"Buying every student a reusable bottle will raise science scores by 12%."* What unstated assumption does this plan rely on?',
        choices: [
          'Quiz point totals do not explain why bottle-carrying students scored higher.',
          'Water bottles hold at least 500 mL.',
          'Carrying a bottle causes higher scores rather than student habits explaining both.',
          'All students prefer reusable bottles over fountains.'
        ],
        answer: 2,
        hint: 'What must be true for handing out bottles to automatically boost quiz scores?',
        coach: [
          'Quiz point totals do not explain why bottle-carrying students scored higher.',
          'Bottle volume is unrelated to quiz performance.',
          null,
          'Student preference does not cause a 12% jump in science scores.'
        ],
        explain: 'The plan assumes **causation**—that the bottle itself improves scores—ignoring that diligent study habits might explain both.'
      },
      {
        type: 'mc', skill: srMain, followUp: true,
        stimulus: `**Practice study (invented): Reflective Roof Coatings and Indoor Heat**
Dark tar roofs absorb sunlight and transfer heat into top-floor apartments. In a summer test of two identical brick apartment buildings on the same block, Building A received a white reflective roof coating while Building B kept its black tar roof. Over July, Building A’s top-floor cooling electricity use was 28% lower than Building B’s, and indoor afternoon highs stayed 3.5 °C cooler. Both buildings had 24 apartments and brick facades built in 1978. Overall, reflective roof coatings meaningfully lower top-floor summer cooling demand.`,
        stem: 'Which sentence expresses the **central conclusion (main idea)** of this report rather than a single supporting measurement or background fact?',
        choices: [
          'Building A’s top-floor cooling electricity use was 28% lower in July.',
          'Reflective roof coatings meaningfully lower top-floor summer cooling demand.',
          'Both brick apartment buildings were built in 1978.',
          'Building A kept afternoon indoor temperatures 3.5 °C cooler.'
        ],
        answer: 1,
        hint: 'Look for the broad takeaway that both the 28% electricity drop and 3.5 °C cooling support.',
        coach: [
          '28% lower electricity use is one specific supporting measurement, not the overarching conclusion.',
          null,
          'The 1978 construction date is background context showing the buildings matched.',
          '3.5 °C cooler is a specific supporting detail rather than the broad main idea.'
        ],
        explain: 'The **central conclusion** is that **reflective roof coatings meaningfully lower top-floor summer cooling demand**, backed by the 28% and 3.5 °C measurements.'
      },
      {
        type: 'mc', skill: srMain,
        stimulus: `**Practice chart (invented): Wetland Buffer Width vs. Nitrate Runoff Filtered (%)**

| Grass buffer width (m) | Nitrate removed (%) |
|---:|---:|
| 0 m (no buffer) | 8% |
| 5 m | 42% |
| 15 m | 78% |
| 30 m | 81% |`,
        stem: 'What is the **main conclusion** supported by the full practice chart?',
        choices: [
          'Wider grass buffers remove far more nitrate, with most gains by 15 m.',
          'No nitrate enters streams unless a 30 m buffer is planted.',
          '0 m buffers remove 8% of nitrate runoff.',
          'A 5 m buffer removes exactly 42% of nitrate runoff.'
        ],
        answer: 0,
        hint: 'Read across all four rows from 0 m to 30 m to capture the full trend, including how little changes from 15 m to 30 m.',
        coach: [
          null,
          'Even at 0 m, 8% was removed, and buffers reduce—not eliminate—nitrate entering streams.',
          '8% at 0 m is one data point, not the central takeaway of the chart.',
          '42% at 5 m is a single supporting detail from Row 2, not the whole pattern.'
        ],
        explain: 'Combining all rows gives the main conclusion: **grass buffers sharply increase nitrate removal, with most gains reached by 15 m** (78% vs. 81% at 30 m).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: srFact,
        stem: 'A geologist finds fossilized coral in a dry desert canyon and states, *"This desert region was once covered by a shallow ocean."* How is this statement classified?',
        choices: [
          'A direct observation',
          'An inference based on fossil evidence',
          'A scientific law',
          'An untestable opinion'
        ],
        answer: 1,
        hint: 'Did the geologist directly observe the ancient ocean, or deduce it from the coral fossils?',
        coach: [
          'Finding the coral is the direct observation; concluding an ancient ocean existed is a step beyond.',
          null,
          'A geological conclusion about one canyon is not a universal scientific law.',
          'Fossil evidence makes this a testable scientific inference, not a mere opinion.'
        ],
        explain: 'The coral fossils are observed; concluding an ancient sea once stood there is an **inference**.'
      },
      {
        type: 'mc', skill: srFact,
        stem: 'Why do scientists call **plate tectonics** a *theory* even though GPS satellites directly measure continents moving every year?',
        choices: [
          'Because scientists are still unsure whether continents exist.',
          'Because a scientific theory is a well-tested framework that explains *why* and *how* continents move and cause earthquakes.',
          'Because it has not been tested enough to become a law.',
          'Because GPS measurements are inferences rather than data.'
        ],
        answer: 1,
        hint: 'Recall the role of a scientific theory.',
        coach: [
          'Plate tectonics is one of the best-supported models in Earth science.',
          null,
          'Theories do not graduate into laws; they explain mechanisms.',
          'GPS position shifts are direct instrument measurements.'
        ],
        explain: 'In science, a **theory** is a comprehensive, evidence-supported **explanation** of how and why natural processes operate.'
      },
      {
        type: 'mc', skill: srEvid,
        stimulus: `**Practice study (invented):** Researchers claim that **morning sunlight** helps night-shift nurses sleep longer during the day. Nurses who sat near a sunny window for 20 minutes after work slept an average of 6.8 hours, while nurses who went straight to dark bedrooms averaged 5.9 hours.`,
        stem: 'Which finding would **WEAKEN** the researchers’ claim?',
        choices: [
          'All nurses in the study worked the same 12-hour night shift.',
          'The window group also skipped afternoon caffeine, while the bedroom group drank coffee before bed.',
          'Nurses in both groups wore identical sleep-tracking watches.',
          '6.8 hours is 0.9 hours longer than 5.9 hours.'
        ],
        answer: 1,
        hint: 'Look for another factor that could explain the sleep difference.',
        coach: [
          'Identical shift lengths are a constant that strengthens the comparison.',
          null,
          'Using identical watches keeps measurement consistent.',
          '0.9 hours is simply the observed difference in the data.'
        ],
        explain: 'A **caffeine difference** between the groups provides an alternative cause for why one group slept less, weakening the sunlight claim.'
      },
      {
        type: 'mc', skill: srEvid,
        stimulus: `**Practice note (invented):** A farmer tests a cover crop on Field A and finds soil erosion dropped 40% compared with last year. The farmer claims cover crops reduce erosion.`,
        stem: 'Which observation from the same two years would **STRENGTHEN** the farmer’s claim?',
        choices: [
          'Nearby Field B (with no cover crop) saw no drop in erosion under the exact same rainfall both years.',
          'Last year was the driest year in a decade, and this year had almost no rainstorms.',
          'Cover crop seeds cost $35 per acre.',
          'Field A is planted with corn every summer.'
        ],
        answer: 0,
        hint: 'Which choice adds a fair control comparison ruling out weather changes?',
        coach: [
          null,
          'Less rain this year would explain lower erosion even without a cover crop, weakening the claim.',
          'Seed cost does not test whether cover crops stop erosion.',
          'Knowing the summer crop alone does not rule out weather differences between the two years.'
        ],
        explain: 'Having an untreated **control field (Field B)** under the same rainfall that showed no drop rules out weather and strengthens the claim.'
      },
      {
        type: 'mc', skill: srFlaw,
        stem: 'A toothpaste ad states: *"9 out of 10 dentists surveyed recommend BrightMint, so using BrightMint guarantees you will never get a cavity."* What flaw appears in the ad’s conclusion?',
        choices: [
          'Dentists are not allowed to take surveys.',
          '9 out of 10 is less than half.',
          'Cavities are caused by scientific laws.',
          'It uses an extreme qualifier ("guarantees... never") beyond survey support.'
        ],
        answer: 3,
        hint: 'Look at the absolute promise at the end of the sentence.',
        coach: [
          'Surveys of professionals are legal and common, though they have limits.',
          '9 out of 10 is 90%, well over half.',
          'Cavities result from bacteria and acid, not scientific laws.',
          null
        ],
        explain: 'Recommending a toothpaste does not prove a **guarantee** that cavities will **never** occur—an unsupported extreme qualifier.'
      },
      {
        type: 'dropdown', skill: srFlaw,
        stem: 'A city notices that neighborhoods with more parks have lower summer ER visits for heat illness. Concluding that *"building a park directly cools residents’ homes"* commits a [[0]] error, and also assumes [[1]].',
        blanks: [
          { options: ['correlation-vs.-causation', 'unit-conversion'], answer: 0 },
          { options: ['income, air conditioning, and tree shade are not explaining the lower ER visits', 'ER visits happen only in winter'], answer: 0 }
        ],
        hint: 'Think about confounding factors in neighborhoods that already have more parks.',
        explain: 'Assuming parks cause lower ER visits mistakes **correlation for causation**, overlooking confounders like **air conditioning and neighborhood income**.'
      },
      {
        type: 'mc', skill: srMain,
        stimulus: `**Practice report (invented): Street Trees and Asphalt Temperatures**
City planners measured pavement temperatures on six treeless streets and six shaded tree-lined streets at 3:00 PM on an August afternoon. Shaded streets averaged 41 °C on the asphalt, whereas unshaded streets averaged 54 °C. All twelve streets carried light neighborhood traffic and used standard dark asphalt. One city council member also noted that the street crew painted new crosswalks in May. The researchers concluded that street tree shade substantially lowers afternoon pavement heat.`,
        stem: 'Which sentence from the report is a **supporting measurement** for the researchers’ conclusion, rather than the main conclusion itself or an unrelated detail?',
        choices: [
          'Street tree shade substantially lowers afternoon pavement heat.',
          'The street crew painted new crosswalks in May.',
          'Shaded asphalt averaged 41 °C vs. 54 °C on unshaded streets.',
          'Six streets had shade trees and six streets had none.'
        ],
        answer: 2,
        hint: 'Find the specific numeric observation that directly proves shaded pavement stayed cooler.',
        coach: [
          'That is the central conclusion (main idea) itself, not the supporting measurement.',
          'Crosswalk painting in May is an unrelated detail.',
          null,
          'Counting 6 and 6 streets describes the setup rather than the temperature evidence.'
        ],
        explain: 'The **41 °C vs. 54 °C** temperature comparison is the direct **supporting measurement** backing the main conclusion.'
      },
      {
        type: 'mc', skill: srMain,
        stimulus: `**Practice diagram summary (invented): Bicycle Helmet Foam Thickness vs. Peak Impact Force**

| Foam thickness (mm) | Peak head impact force (g-units) |
|---:|---:|
| 10 mm | 260 g |
| 20 mm | 165 g |
| 30 mm | 115 g |`,
        stem: 'Which statement best captures the **central takeaway** of the diagram data?',
        choices: [
          'At 10 mm of foam, impact force measured 260 g.',
          'Thicker helmet foam substantially reduces peak impact force on impact.',
          'Helmet shells are usually molded from shiny polycarbonate plastic.',
          '20 mm foam helmets are sold in three sizes.'
        ],
        answer: 1,
        hint: 'Look for the overall relationship across 10 mm → 20 mm → 30 mm.',
        coach: [
          '260 g at 10 mm is one single row (supporting detail), not the overall trend.',
          null,
          'Shell plastic is not shown in the data table at all.',
          'Sizing options are unrelated to how foam thickness affects impact force.'
        ],
        explain: 'Across all three rows, peak impact drops from 260 g to 115 g, supporting the **main takeaway** that **thicker foam reduces peak impact force**.'
      }
    ]
  });

  /* ======================================================================
     LESSON 5: s-formulas — Using Science Formulas (15m)
     ====================================================================== */
  const sfSolve = 'Substitute and rearrange science formulas';
  const sfScale = 'Use proportional and inverse-square reasoning';
  const sfChem = 'Count atoms using subscripts and coefficients';
  const sfTemp = 'Convert between Celsius, Fahrenheit, and Kelvin';

  L({
    id: 's-formulas',
    guided: true,
    objectives: [
      'Substitute values into and rearrange 3-variable science formulas while keeping units consistent',
      'Use proportional and inverse-square reasoning when variables double or triple',
      'Count atoms in chemical formulas using subscripts and coefficients',
      'Convert temperatures across Fahrenheit (°F), Celsius (°C), and Kelvin (K) scales'
    ],
    examples: {
      [sfSolve]: 'Substituting and rearranging formulas',
      [sfScale]: 'Proportional and inverse-square scaling',
      [sfChem]: 'Subscripts and coefficients in chemical formulas',
      [sfTemp]: 'Temperature scales and conversions'
    },
    body: `
      **Quick check** · Using **F = m × a**, find the force (*F*) needed to accelerate a **10 kg** crate at **3 m/s²**.

      :::solution Check the substitution
      F = 10 kg × 3 m/s² = **30 N**.
      :::

      You find a mystery metal bolt in a workshop with a mass of **54 g** and a volume of **20 cm³**, and want to check whether it is aluminum (2.7 g/cm³) or steel (7.8 g/cm³). Meanwhile, a driving manual warns that doubling your speed requires **four times** as much braking energy. How do science formulas answer both?

      :::solution Check your hunch
      Density divides mass by volume (**54 ÷ 20 = 2.7 g/cm³**, matching aluminum), and kinetic energy squares speed (**2² = 4**). Let us practice rearranging formulas and scaling without falling into common traps.
      :::

      ## Substituting and rearranging formulas

      A **formula** relates measured quantities mathematically. To solve for a top variable like *m* in **d = m ÷ V**, multiply both sides by *V* (**m = d × V**); to solve for *V* on the bottom, divide (**V = m ÷ d**). Always match units first (such as converting minutes to hours).

      ${formulaRefTable}

      ${metalLabTable}

      :::example Rearranging density
      A glass block has density **2.5 g/cm³** and volume **12 cm³**.
      - Mass: *m* = *d* × *V* = 2.5 × 12 = **30 g**.
      - For **200 g** of an **8.0 g/cm³** alloy: *V* = *m* ÷ *d* = 200 ÷ 8.0 = **25 cm³**.
      :::

      {{check:0}}

      {{check:1}}

      ## Proportional and inverse-square scaling

      **Proportional reasoning** tracks how an output scales when an input changes. In **KE = 0.5 × m × v²**, doubling *m* doubles *KE*, whereas doubling *v* quadruples *KE* (**2² = 4×**). In an **inverse-square law** (**I ∝ 1 / r²**, like light intensity or gravity), doubling distance *r* cuts intensity to **1/4**, and tripling cuts it to **1/9**.

      :::example Scaling kinetic energy and light
      - A 4 kg cart at 3 m/s has *KE* = 0.5 × 4 × 3² = **18 J**; at 6 m/s, *KE* = 0.5 × 4 × 6² = **72 J** (4×).
      - A lamp gives **100 W/m²** at **1 m**; at **2 m**, intensity drops to 100 ÷ 2² = **25 W/m²**.
      :::

      If you watch the video, listen for why squared variables like *v*² and *r*² scale by 4 or 9 instead of 2 or 3.

      {{video}}

      {{check:2}}

      ## Subscripts and coefficients in chemical formulas

      A **subscript** (the **2** in H₂O) counts atoms inside one molecule—never alter subscripts to balance equations. A **coefficient** (the **3** in **3 H₂O**) multiplies every atom: 3 × 2 = **6 H** and 3 × 1 = **3 O**. Parentheses multiply inside subscripts by the outside subscript: **2 Ca(NO₃)₂** has 2 Ca, 4 N, and 12 O atoms.

      {{check:3}}

      ## Temperature scales and conversions

      Now that you can rearrange science formulas and count atoms, let us apply that same substitution skill to **temperature**—how science tracks particle thermal energy across three scales. Everyday U.S. weather uses **Fahrenheit (°F)**, science labs worldwide use **Celsius (°C)** (anchored at water freezing = **0 °C** and boiling = **100 °C**), and physics and chemistry formulas often require **Kelvin (K)**, which starts at **absolute zero (0 K = −273.15 °C)** so temperatures are never negative. Notice that Kelvin uses no degree symbol (**K**, not °K), and a 1 K step equals a 1 °C step.

      ${tempRefTable}

      :::example Converting °C ↔ °F and °C ↔ K step by step
      - **Celsius to Fahrenheit (25 °C):** Multiply first, then add 32 → °F = (1.8 × 25) + 32 = 45 + 32 = **77 °F**.
      - **Fahrenheit to Celsius (68 °F):** Subtract 32 **before** dividing by 1.8 → °C = (68 − 32) ÷ 1.8 = 36 ÷ 1.8 = **20 °C**. *(Dividing 68 by 1.8 first is a classic order-of-operations trap!)*
      - **Celsius to Kelvin (20 °C):** Add 273.15 → K = 20 + 273.15 = **293.15 K**. *(And going backward: 293.15 − 273.15 = 20 °C.)*
      :::

      {{check:4}}

      {{check:5}}

      Back to the workshop bolt: **54 g ÷ 20 cm³ = 2.7 g/cm³** matches aluminum (Sample 1), and doubling speed gives **4×** braking energy (**2² = 4**). And with temperature conversions in your toolkit, you can translate any lab reading cleanly across °F, °C, and K.
    `,
    checks: [
      {
        type: 'fill', skill: sfSolve, stimulus: formulaRefTable, contextInLesson: true,
        stem: 'Using the formula reference table, a copper pipe has a density of **8.9 g/cm³** and a volume of **15 cm³**. What is its **mass**?',
        suffix: 'g',
        answer: [133.5],
        hint: 'Rearrange d = m ÷ V so mass is alone: m = d × V.',
        explain: 'm = d × V = 8.9 × 15 = **133.5 g**.'
      },
      {
        type: 'mc', skill: sfSolve,
        stem: 'To find the volume of a **120 g** stone with density **3.0 g/cm³**, Marco calculates **3.0 ÷ 120 = 0.025 cm³**. What mistake did Marco make?',
        choices: [
          'He inverted the division; volume is mass ÷ density (120 ÷ 3.0 = 40 cm³).',
          'He should have multiplied 120 × 3.0 to get 360 cm³.',
          'He forgot to square the density.',
          'Nothing; 0.025 cm³ is the correct volume.'
        ],
        answer: 0,
        hint: 'Start from d = m ÷ V. Multiply by V to get d × V = m, then divide by d.',
        coach: [
          null,
          'Multiplying mass by density gives neither volume nor valid units.',
          'Density is not squared in d = m ÷ V.',
          'A 120 g stone would not fit inside 0.025 cm³ (smaller than a drop of water).'
        ],
        explain: 'Since d = m ÷ V, solving for *V* gives **V = m ÷ d** = 120 ÷ 3.0 = **40 cm³**, not d ÷ m.'
      },
      {
        type: 'dropdown', skill: sfScale,
        stem: 'In the kinetic energy formula *KE* = 0.5 × *m* × *v*², tripling an object’s speed *v* (while keeping mass *m* constant) multiplies its kinetic energy by [[0]]. In an inverse-square law, tripling the distance *r* from a star cuts its brightness to [[1]] of the original value.',
        blanks: [
          { options: ['3', '6', '9'], answer: 2 },
          { options: ['1/3', '1/6', '1/9'], answer: 2 }
        ],
        hint: 'Square the scale factor 3 for both formulas: 3² = 9.',
        explain: 'Because speed *v* is squared, 3² = **9×** kinetic energy; in an inverse-square law, 1 ÷ 3² = **1/9** brightness.'
      },
      {
        type: 'fill', skill: sfChem,
        stem: 'How many total **oxygen (O)** atoms are represented by **3 Fe₂O₃**?',
        suffix: 'oxygen atoms',
        answer: [9],
        hint: 'Multiply the coefficient (3) by oxygen’s subscript (3).',
        explain: 'Each Fe₂O₃ unit has 3 oxygen atoms, so 3 units have 3 × 3 = **9 oxygen atoms**.'
      },
      {
        type: 'fill', skill: sfTemp, stimulus: tempRefTable, contextInLesson: true,
        stem: 'Using **°C = (°F − 32) ÷ 1.8**, convert a warm afternoon temperature of **86 °F** into degrees Celsius (°C).',
        suffix: '°C',
        answer: [30],
        hint: 'Subtract 32 from 86 FIRST, then divide by 1.8.',
        explain: '°C = (86 − 32) ÷ 1.8 = 54 ÷ 1.8 = **30 °C**.'
      },
      {
        type: 'mc', skill: sfTemp, stimulus: tempRefTable, contextInLesson: true,
        stem: 'A student converts **25 °C** to Kelvin by subtracting 273.15 and gets **−248.15 K**. What two errors did the student make?',
        choices: [
          'Kelvin requires multiplying by 1.8 and adding 32.',
          'Water freezes at 25 °C, so 25 °C equals 0 K.',
          'You subtract 273.15 from °F, not from °C.',
          'Add 273.15 (giving 298.15 K); Kelvin never goes below 0 K.'
        ],
        answer: 3,
        hint: 'Check the sign in `K = °C + 273.15` and remember what `0 K` (absolute zero) represents.',
        coach: [
          '`1.8 × °C + 32` converts Celsius to Fahrenheit, not Kelvin.',
          'Water freezes at 0 °C (273.15 K); 0 K is absolute zero (−273.15 °C).',
          'Converting Fahrenheit to Kelvin requires turning °F into °C first, then adding 273.15.',
          null
        ],
        explain: 'Use **K = °C + 273.15**: `25 + 273.15 =` **298.15 K**. Because **0 K** is absolute zero, Kelvin temperatures are never negative.'
      }
    ],
    keyPoints: [
      'Rearrange 3-variable formulas carefully (from d = m ÷ V, m = d × V and V = m ÷ d) and match units before plugging in.',
      'Squared variables change fast: doubling v gives 4× KE; doubling distance r in an inverse-square law cuts intensity to 1/4.',
      'Coefficients multiply the whole chemical formula; subscripts count atoms inside one unit (never change subscripts to balance).',
      'Temperature conversions: °F = (1.8 × °C) + 32, °C = (°F − 32) ÷ 1.8, and K = °C + 273.15 (where 0 K = −273.15 °C).'
    ],
    quiz: [
      {
        type: 'fill', skill: sfSolve, followUp: true, stimulus: formulaRefTable,
        stem: 'A cyclist rides **36 km** in **90 minutes**. What is the cyclist’s average speed in **km/h**? *(Convert minutes to hours first.)*',
        suffix: 'km/h',
        answer: [24],
        hint: '90 minutes = 1.5 hours. Then use s = d ÷ t.',
        explain: '90 min = 1.5 h. Speed s = 36 km ÷ 1.5 h = **24 km/h**.'
      },
      {
        type: 'mc', skill: sfSolve, stimulus: formulaRefTable,
        stem: 'A worker uses **450 J** of work to push a cart **15 m** across a warehouse floor. Using *W* = *F* × *d*, how much force did the worker apply?',
        choices: ['435 N', '465 N', '6,750 N', '30 N'],
        answer: 3,
        hint: 'Rearrange W = F × d to solve for F: F = W ÷ d.',
        coach: [
          'Work is F × d, not F + d, so subtracting 15 from 450 does not give force.',
          'Adding work and distance mixes incompatible units.',
          'Multiplying 450 × 15 puts the distance on the wrong side of the equation.',
          null
        ],
        explain: 'F = W ÷ d = 450 J ÷ 15 m = **30 N**.'
      },
      {
        type: 'fill', skill: sfScale, followUp: true, stimulus: formulaRefTable,
        stem: 'A **2 kg** drone flies at **5 m/s**. What is its **kinetic energy** in joules?',
        suffix: 'J',
        answer: [25],
        hint: 'Use KE = 0.5 × m × v² and square the speed (5²) before multiplying.',
        explain: 'KE = 0.5 × 2 × 5² = 1 × 25 = **25 J**.'
      },
      {
        type: 'mc', skill: sfScale,
        stem: 'A light sensor reads **80 W/m²** at **1 meter** from a bulb. If you move the sensor to **2 meters** from the bulb, what will it read under the inverse-square law?',
        choices: ['40 W/m²', '20 W/m²', '10 W/m²', '160 W/m²'],
        answer: 1,
        hint: 'Doubling the distance divides brightness by 2² = 4.',
        coach: [
          '40 W/m² divides by 2 instead of 2² = 4.',
          null,
          '10 W/m² divides by 8; check 80 ÷ 4.',
          'Moving farther away decreases light intensity rather than increasing it.'
        ],
        explain: 'Doubling distance cuts intensity to 1/4: 80 ÷ 4 = **20 W/m²**.'
      },
      {
        type: 'mc', skill: sfChem, followUp: true,
        stem: 'To balance a chemical equation, a student changes **H₂O** into **H₂O₂**. Why is that incorrect?',
        choices: [
          'Hydrogen cannot have a subscript of 2.',
          'Subscripts only count protons, not atoms.',
          'Changing a subscript alters the chemical substance instead of using a coefficient.',
          'Coefficients must always be smaller than subscripts.'
        ],
        answer: 2,
        hint: 'What is the rule about changing subscripts vs. coefficients when balancing equations?',
        coach: [
          'H₂O naturally has 2 hydrogen atoms per molecule.',
          'Subscripts count atoms in a molecule, not protons.',
          null,
          'Coefficients can be any whole number needed to balance atoms.'
        ],
        explain: 'You must adjust **coefficients** in front of formulas—never **subscripts**, because changing a subscript creates a different compound.'
      },
      {
        type: 'drag', skill: sfChem,
        stem: 'Match each chemical formula expression to the **total number of oxygen (O) atoms** it contains.',
        items: ['2 H₂O', '3 CO₂', '2 H₂SO₄', 'Ca(NO₃)₂'],
        targets: [
          { label: '2 O atoms', answer: [0] },
          { label: '6 O atoms', answer: [1, 3] },
          { label: '8 O atoms', answer: [2] }
        ],
        hint: 'Multiply each formula’s coefficient by its oxygen subscript (and any parenthesis subscript).',
        explain: '2 H₂O → 2 × 1 = **2 O**; 3 CO₂ → 3 × 2 = **6 O**; Ca(NO₃)₂ → 3 × 2 = **6 O**; 2 H₂SO₄ → 2 × 4 = **8 O**.'
      },
      {
        type: 'fill', skill: sfTemp, followUp: true, stimulus: tempRefTable,
        stem: 'Using **°F = (1.8 × °C) + 32**, convert **35 °C** into degrees Fahrenheit (°F).',
        suffix: '°F',
        answer: [95],
        hint: 'Multiply 1.8 × 35 first, then add 32.',
        explain: '°F = (1.8 × 35) + 32 = 63 + 32 = **95 °F**.'
      },
      {
        type: 'mc', skill: sfTemp, stimulus: tempRefTable,
        stem: 'A hospital thermometer reads **310.15 K** (or **310 K** rounded to the nearest kelvin). Using **K = °C + 273.15**, what is this temperature in degrees Celsius (°C)?',
        choices: [
          '583.3 °C',
          '37 °C',
          '2.8 °C',
          '98.6 °C'
        ],
        answer: 1,
        hint: 'Rearrange `K = °C + 273.15` to solve for Celsius: `°C = K − 273.15`.',
        coach: [
          'You added 273.15 instead of subtracting it to move from Kelvin back to Celsius.',
          null,
          'Subtract 273.15 directly from 310.15 rather than dividing.',
          '98.6 °F is normal human body temperature in Fahrenheit—in Celsius it is 37 °C.'
        ],
        explain: '°C = 310.15 − 273.15 = **37 °C** (normal human body temperature, which equals 98.6 °F).'
      }
    ],
    recall: [
      {
        type: 'fill', skill: sfSolve,
        stem: 'A metal cylinder has a mass of **195 g** and a density of **7.8 g/cm³**. What is its **volume**?',
        suffix: 'cm³',
        answer: [25],
        hint: 'Use V = m ÷ d.',
        explain: 'V = 195 ÷ 7.8 = **25 cm³**.'
      },
      {
        type: 'fill', skill: sfSolve,
        stem: 'Using **F = m × a**, a net force of **48 N** accelerates a sled at **1.5 m/s²**. What is the sled’s **mass**?',
        suffix: 'kg',
        answer: [32],
        hint: 'Rearrange F = m × a to solve for mass: m = F ÷ a.',
        explain: 'm = 48 ÷ 1.5 = **32 kg**.'
      },
      {
        type: 'mc', skill: sfScale,
        stem: 'Two identical bowling balls roll down a lane. Ball B rolls at **twice** the speed of Ball A. How does Ball B’s kinetic energy (*KE* = 0.5 × *m* × *v*²) compare with Ball A’s?',
        choices: [
          'Ball B has half as much kinetic energy.',
          'Ball B has 2 times as much kinetic energy.',
          'Ball B has 4 times as much kinetic energy.',
          'Ball B has 8 times as much kinetic energy.'
        ],
        answer: 2,
        hint: 'Speed v is squared in the kinetic energy formula.',
        coach: [
          'Higher speed increases kinetic energy, not decreases it.',
          'Remember that v is squared: 2² = 4, not 2.',
          null,
          'Only mass is doubled? No, mass is identical and speed is squared (2² = 4).'
        ],
        explain: 'With equal mass, doubling speed multiplies kinetic energy by 2² = **4 times**.'
      },
      {
        type: 'mc', skill: sfScale,
        stem: 'Two planets pull on each other with gravitational force *F*. If the distance *r* between their centers becomes **4 times** larger, how does the gravitational force change (gravity follows 1/*r*²)?',
        choices: [
          'It drops to 1/4 of F.',
          'It drops to 1/8 of F.',
          'It drops to 1/16 of F.',
          'It increases to 16 times F.'
        ],
        answer: 2,
        hint: 'Square the distance factor 4 in the denominator: 1 ÷ 4².',
        coach: [
          '1/4 forgets to square the distance factor 4.',
          '4² is 16, not 8.',
          null,
          'Greater distance weakens gravity rather than strengthening it.'
        ],
        explain: 'By the inverse-square law, increasing distance by 4× cuts gravity to 1 ÷ 4² = **1/16 of F**.'
      },
      {
        type: 'fill', skill: sfChem,
        stem: 'How many total **hydrogen (H)** atoms are in **4 CH₄**?',
        suffix: 'hydrogen atoms',
        answer: [16],
        hint: 'Multiply the coefficient (4) by hydrogen’s subscript (4).',
        explain: '4 × 4 = **16 hydrogen atoms**.'
      },
      {
        type: 'dropdown', skill: sfChem,
        stem: 'In **2 Al₂(SO₄)₃**, there are [[0]] aluminum (Al) atoms and [[1]] sulfur (S) atoms.',
        blanks: [
          { options: ['2', '4', '6'], answer: 1 },
          { options: ['3', '6', '8'], answer: 1 }
        ],
        hint: 'Remember: the outer subscript 3 multiplies S inside the parentheses, and the coefficient 2 multiplies the entire formula.',
        explain: 'Al: 2 × 2 = **4 atoms**. S: 2 × (1 × 3) = **6 atoms**.'
      },
      {
        type: 'fill', skill: sfTemp,
        stem: 'Using **°C = (°F − 32) ÷ 1.8**, convert **104 °F** (a fever temperature) into degrees Celsius (°C).',
        suffix: '°C',
        answer: [40],
        hint: 'Subtract 32 from 104 first, then divide by 1.8.',
        explain: '°C = (104 − 32) ÷ 1.8 = 72 ÷ 1.8 = **40 °C**.'
      },
      {
        type: 'mc', skill: sfTemp,
        stem: 'A lab freezer cools samples to **50 °F**. Convert **50 °F** first to Celsius and then to Kelvin using **K = °C + 273.15**.',
        choices: [
          '263.15 K',
          '323.15 K',
          '10 K',
          '283.15 K'
        ],
        answer: 3,
        hint: 'Step 1: `°C = (50 − 32) ÷ 1.8`. Step 2: add `273.15`.',
        coach: [
          'Check Step 1: (50 − 32) ÷ 1.8 = +10 °C, not −10 °C.',
          'Convert 50 °F to °C first (10 °C) before adding 273.15—do not add 50 directly to 273.15.',
          '10 °C is the Celsius temperature; don’t forget to add 273.15 for Kelvin.',
          null
        ],
        explain: 'First, °C = (50 − 32) ÷ 1.8 = **10 °C**. Then K = 10 + 273.15 = **283.15 K**.'
      }
    ]
  });
})();
