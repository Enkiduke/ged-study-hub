/* Extra practice · Science Unit 1. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u1-practices.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  // ---------- s-method ----------
  const gliderTable = `**Practice lab trial (invented data): Paper Glider Wingspan**

A class folded four gliders from the same 80 g/m² paper. Each glider was launched 5 times by the same rubber-band launcher at a 15° angle in a windless gym.

| Glider | Wingspan (cm) | Mean flight distance (m) |
|---|---:|---:|
| A | 10 | 4.2 |
| B | 14 | 5.6 |
| C | 18 | 6.3 |
| D | 22 | 5.9 |`;

  const antacidTable = `**Practice lab trial (invented data): Antacid Tablet Dissolving Time**

Identical tablets were dropped into 200 mL of water. Each water temperature was tested in three repeated trials.

| Water temperature | Trial 1 (s) | Trial 2 (s) | Trial 3 (s) |
|---|---:|---:|---:|
| 20 °C | 48 | 52 | 50 |
| 40 °C | 31 | 29 | 33 |`;

  const coffeeStudies = `**Two practice studies (invented)**

- **Study 1:** Researchers review medical records for 600 adults, recording each person’s usual daily coffee intake and resting heart rate.
- **Study 2:** Researchers randomly assign 120 volunteers to drink either caffeinated or decaffeinated coffee (same taste and same cup), then measure each volunteer’s resting heart rate one hour later.`;

  P('s-method', [
    {
      type: 'mc',
      skill: 'Identify testable hypotheses and variables',
      stimulus: 'Maya notices that bread in her kitchen grows mold faster in summer than in winter. She wants to turn this observation into a hypothesis she can test.',
      stem: 'Which statement is the best **testable hypothesis** for Maya’s investigation?',
      choices: [
        'Moldy bread is unpleasant, so people should store bread carefully.',
        'If bread is stored at 30 °C instead of 15 °C, visible mold will appear in fewer days.',
        'Mold grows faster in summer because mold prefers warm, cozy places.',
        'Some loaves of bread may eventually become moldy at some point.'
      ],
      answer: 1,
      hint: 'Look for a statement that names a factor to change and a result you could measure.',
      why: [
        'This is advice based on opinion; it makes no prediction that an experiment could check.',
        'Correct: it names the variable to change (storage temperature) and a measurable result (days until mold appears).',
        'Mold has no preferences or feelings; “cozy” cannot be measured.',
        'This is too vague: it names no variable and predicts no difference.'
      ],
      explain: 'A testable hypothesis predicts how changing one factor affects a measurable result. “If bread is stored at 30 °C instead of 15 °C, visible mold will appear in fewer days” sets up an experiment: independent variable = storage temperature; dependent variable = days until mold is visible.'
    },
    {
      type: 'dropdown',
      skill: 'Identify testable hypotheses and variables',
      stimulus: gliderTable,
      stem: 'In this trial, the independent variable is [[0]], the dependent variable is [[1]], and one controlled variable is [[2]].',
      blanks: [
        { options: ['wingspan', 'mean flight distance', 'launch angle', 'number of gliders'], answer: 0 },
        { options: ['wingspan', 'mean flight distance', 'launch angle', 'number of gliders'], answer: 1 },
        { options: ['wingspan', 'mean flight distance', 'launch angle', 'number of gliders'], answer: 2 }
      ],
      hint: 'Which factor did the class choose to vary, which one did they measure, and which one did they keep the same for every launch?',
      explain: 'The class deliberately changed the **wingspan** (independent variable) and measured the **mean flight distance** (dependent variable). The paper, launcher, gym and **launch angle** (15°) stayed the same, so launch angle is a controlled variable.'
    },
    {
      type: 'mc',
      skill: 'Design fair controlled experiments',
      stimulus: 'Practice scenario: Jordan wants to know whether a sports drink keeps cut carnations fresh longer than tap water. Vase 1 holds 500 mL of tap water and sits on a sunny windowsill. Vase 2 holds 500 mL of sports drink and sits in a cool, dark closet. Each vase holds three carnations from the same bunch.',
      stem: 'Which change would make this a **fair test** of the sports drink?',
      choices: [
        'Pour more sports drink into Vase 2 so the flowers get extra sugar.',
        'Put roses in Vase 1 and keep the carnations in Vase 2.',
        'Check the flowers in Vase 2 for a longer time than Vase 1.',
        'Keep both vases in the same spot so only the liquid differs.'
      ],
      answer: 3,
      hint: 'Besides the liquid, what else is different between the two vases right now?',
      why: [
        'Changing the amount adds a second difference (volume) instead of removing one.',
        'Using different flowers adds another variable, making the comparison less fair.',
        'Observing for different lengths of time adds another difference between the vases.',
        'Correct: light and temperature currently differ, so placing both vases together leaves the liquid as the only difference.'
      ],
      explain: 'Right now the vases differ in **liquid**, **light** and **temperature**, so any difference in freshness could come from any of them. Placing both vases in the same location controls light and temperature, leaving the liquid as the only independent variable.'
    },
    {
      type: 'mc',
      skill: 'Design fair controlled experiments',
      stimulus: 'Practice scenario: A greenhouse team gives a new liquid fertilizer to 30 pepper plants. Another 30 pepper plants of the same variety and age get plain water only. All 60 plants share the same soil, light, temperature and watering schedule. After 6 weeks, the team counts the peppers on each plant.',
      stem: 'What is the role of the 30 plants that receive **plain water only**?',
      choices: [
        'They are the control group, giving a baseline for judging the fertilizer.',
        'They are the independent variable, because they are the plants that change.',
        'They are the dependent variable, because their peppers are counted.',
        'They are unnecessary, because the fertilized plants alone show the effect.'
      ],
      answer: 0,
      hint: 'Without these plants, what would the team compare the fertilized plants’ pepper counts to?',
      why: [
        'Correct: identical plants without the treatment show what growth looks like without fertilizer.',
        'The independent variable is the factor changed (fertilizer or no fertilizer), not a group of plants.',
        'The dependent variable is the measurement (number of peppers), which is recorded for both groups.',
        'Without a comparison group, the team could not tell whether the fertilizer made any difference.'
      ],
      explain: 'The untreated plants are the **control group**. Because everything else matches, comparing their pepper counts with the fertilized plants’ counts isolates the effect of the fertilizer.'
    },
    {
      type: 'fill',
      skill: 'Design fair controlled experiments',
      stimulus: antacidTable,
      stem: 'Using the **mean** of the three trials at each temperature, how many seconds longer did tablets take to dissolve at 20 °C than at 40 °C?',
      suffix: 'seconds',
      answer: [19],
      hint: 'Find each row’s mean first, then subtract.',
      explain: '20 °C mean: (48 + 52 + 50) ÷ 3 = 150 ÷ 3 = 50 s. 40 °C mean: (31 + 29 + 33) ÷ 3 = 93 ÷ 3 = 31 s. Difference: 50 − 31 = **19 seconds**. Repeating each trial and using the mean reduces the effect of chance variation in any single trial.'
    },
    {
      type: 'multi',
      skill: 'Evaluate sampling and study design',
      stimulus: 'Practice scenario: An office manager wants to know whether a screen-dimming app reduces eye strain for office workers nationwide. She asks for volunteers in her own 12-person accounting department. All 12 use the app for a week and then rate their eye strain. Every volunteer reports feeling less strain.',
      stem: 'Which are weaknesses in this study design? Select all that apply.',
      choices: [
        'Twelve people from one department are too few to represent office workers nationwide.',
        'Eye strain ratings are the dependent variable.',
        'People who volunteer may already expect the app to help.',
        'There is no comparison group that did not use the app.',
        'The study lasted for a set amount of time.'
      ],
      answer: [0, 2, 3],
      hint: 'Think about who was studied, how they were chosen, and what their results were compared with.',
      why: [
        'Correct: a small sample from one workplace may not reflect workers elsewhere.',
        'Every study needs a measured result; naming the dependent variable is not a flaw.',
        'Correct: self-selected volunteers may be biased toward reporting improvement.',
        'Correct: without a group that skipped the app, less strain could come from other causes or from expectation alone.',
        'A fixed study length is normal and helps keep conditions consistent.'
      ],
      explain: 'The sample is **small and narrow** (12 people, one department), the participants **selected themselves**, and there is **no control group**. Measuring a dependent variable and using a set study length are normal parts of a study, not weaknesses.'
    },
    {
      type: 'mc',
      skill: 'Evaluate sampling and study design',
      stimulus: coffeeStudies,
      stem: 'Which statement about the two studies is accurate?',
      choices: [
        'Study 1 proves caffeine raises heart rate, because it includes more people.',
        'Both studies are experiments, because both measure heart rate.',
        'Only Study 2 can test cause and effect, because researchers assigned the treatment.',
        'Study 2 is observational, because researchers observed heart rates.'
      ],
      answer: 2,
      hint: 'In which study did the researchers decide who received caffeine?',
      why: [
        'A larger observational study can show a pattern, but people who drink more coffee may differ in other ways too.',
        'Measuring a result does not make a study an experiment; assigning a treatment does.',
        'Correct: random assignment of caffeinated or decaf coffee makes Study 2 a controlled experiment.',
        'All studies observe results; Study 2 is an experiment because researchers controlled who got caffeine.'
      ],
      explain: 'Study 1 is **observational**: it records existing habits, so other differences between coffee drinkers and non-drinkers could explain any pattern. Study 2 is an **experiment** with random assignment and a decaf control, so it can test whether caffeine causes a change in heart rate.'
    },
    {
      type: 'drag',
      skill: 'Identify testable hypotheses and variables',
      stem: 'Sort each statement into **Testable hypothesis** or **Not scientifically testable**.',
      items: [
        'Bean plants given 12 hours of light per day will grow taller in 3 weeks than plants given 6 hours.',
        'Roses are the most beautiful flowers in any garden.',
        'Adding 20 g of salt to 1 L of water will raise the water’s boiling point.',
        'Earthworms feel happiest on rainy days.'
      ],
      targets: [
        { label: 'Testable hypothesis', answer: [0, 2] },
        { label: 'Not scientifically testable', answer: [1, 3] }
      ],
      hint: 'Could you measure the result with a ruler, thermometer or other tool?',
      explain: 'Plant height and boiling point can be **measured**, so those predictions are testable. Beauty is an opinion, and an earthworm’s happiness cannot be measured, so those statements are **not scientifically testable**.'
    }
  ]);

  // ---------- s-graphs ----------
  const lakeTable = `**Practice field data (invented): Summer Lake Profile**

Readings taken at one spot in a lake on the same afternoon.

| Depth (m) | Water temperature (°C) | Dissolved oxygen (mg/L) |
|---:|---:|---:|
| 0 | 22 | 8.6 |
| 5 | 19 | 7.9 |
| 10 | 12 | 6.1 |
| 15 | 8 | 4.4 |
| 20 | 7 | 3.2 |`;

  const soilPie = `**Practice lab data (invented): Composition of a 400 g Garden Soil Sample**

A circle graph shows the sample by mass:

| Component | Share of circle graph |
|---|---:|
| Sand | 45% |
| Silt | 30% |
| Clay | 15% |
| Organic matter | 10% |`;

  const streamTable = `**Practice field data (invented): Tree Shade and Stream Temperature**

Ecologists measured the percent of each stream shaded by tree canopy and the stream’s mean July water temperature. A scatter plot of the 8 streams would use these values.

| Stream | Canopy cover (%) | Mean July water temperature (°C) |
|---:|---:|---:|
| 1 | 10 | 24.0 |
| 2 | 20 | 23.0 |
| 3 | 35 | 21.0 |
| 4 | 40 | 21.5 |
| 5 | 55 | 19.0 |
| 6 | 60 | 19.5 |
| 7 | 75 | 17.0 |
| 8 | 90 | 16.0 |`;

  const mosquitoSources = `**Source 1 (invented practice data): Monthly Rainfall in a River Town**

| Month | Rainfall (mm) |
|---|---:|
| April | 40 |
| May | 85 |
| June | 120 |
| July | 60 |

**Source 2 (invented practice data): Mosquitoes Caught per Trap per Week (monthly average)**

| Month | Mosquitoes |
|---|---:|
| April | 150 |
| May | 410 |
| June | 690 |
| July | 330 |`;

  const heartTable = `**Practice lab data (invented): Heart Rate Before and After a Jog**

| Runner | Resting (beats/min) | Right after 5-min jog (beats/min) | After 10 min of rest (beats/min) |
|---|---:|---:|---:|
| P | 62 | 148 | 80 |
| Q | 70 | 156 | 74 |
| R | 58 | 139 | 92 |`;

  const springTable = `**Practice lab trial (invented data): Stretching a Spring**

| Mass hung (g) | Spring length (cm) |
|---:|---:|
| 0 | 10.0 |
| 50 | 12.5 |
| 100 | 15.0 |
| 150 | 17.5 |
| 200 | 20.0 |`;

  P('s-graphs', [
    {
      type: 'mc',
      skill: 'Read scales, units, and multi-column tables',
      stimulus: lakeTable,
      stem: 'At what depth was the dissolved oxygen **6.1 mg/L**, and what was the water temperature at that depth?',
      choices: [
        '15 m and 8 °C',
        '12 m and 10 °C',
        '10 m and 12 °C',
        '10 m and 6.1 °C'
      ],
      answer: 2,
      hint: 'Find 6.1 in the oxygen column, then read across that same row.',
      why: [
        'This is the next row down, where oxygen is 4.4 mg/L.',
        'These numbers are swapped: 10 is the depth and 12 is the temperature.',
        'Correct: the 6.1 mg/L reading is in the 10 m row, where temperature is 12 °C.',
        '6.1 is the oxygen value in mg/L, not the temperature in °C.'
      ],
      explain: 'Locate **6.1** in the dissolved oxygen column. Reading across that row gives a depth of **10 m** and a water temperature of **12 °C**. Each column has its own unit, so keep mg/L and °C separate.'
    },
    {
      type: 'fill',
      skill: 'Interpret trends, slopes, and circle graphs',
      stimulus: lakeTable,
      stem: 'Between depths of **5 m** and **10 m**, at what average rate did the water temperature decrease?',
      suffix: '°C per meter',
      answer: [1.4],
      hint: 'Divide the change in temperature by the change in depth.',
      explain: 'Temperature change: 19 − 12 = 7 °C. Depth change: 10 − 5 = 5 m. Rate: 7 ÷ 5 = **1.4 °C per meter**.'
    },
    {
      type: 'mc',
      skill: 'Interpret trends, slopes, and circle graphs',
      stimulus: lakeTable,
      stem: 'Between which two neighboring depths did the water temperature **drop the most**?',
      choices: [
        '0 m to 5 m',
        '5 m to 10 m',
        '10 m to 15 m',
        '15 m to 20 m'
      ],
      answer: 1,
      hint: 'Subtract each pair of neighboring temperatures and compare the differences.',
      why: [
        'Temperatures here are the highest, but the drop is only 22 − 19 = 3 °C.',
        'Correct: the drop is 19 − 12 = 7 °C, the largest of any interval.',
        'The drop here is 12 − 8 = 4 °C, smaller than the 5 m to 10 m drop.',
        'Temperatures here are the lowest, and the drop is only 8 − 7 = 1 °C.'
      ],
      explain: 'Drops by interval: 0–5 m: 3 °C; 5–10 m: **7 °C**; 10–15 m: 4 °C; 15–20 m: 1 °C. The steepest change is between **5 m and 10 m**. The largest change is not the same as the highest or lowest value.'
    },
    {
      type: 'fill',
      skill: 'Interpret trends, slopes, and circle graphs',
      stimulus: soilPie,
      stem: 'How many grams of the 400 g sample are **sand and silt combined**?',
      suffix: 'g',
      answer: [300],
      hint: 'Add the two percents first, then find that percent of 400 g.',
      explain: 'Sand + silt = 45% + 30% = 75%. 75% of 400 g = 0.75 × 400 = **300 g**.'
    },
    {
      type: 'mc',
      skill: 'Interpret scatter plots and combine sources',
      stimulus: streamTable,
      stem: 'Which statement best describes the relationship a scatter plot of these data would show?',
      choices: [
        'A positive correlation: streams with more canopy cover tend to be warmer.',
        'No correlation: the points would be scattered with no clear pattern.',
        'A perfect pattern proving that shade alone controls stream temperature.',
        'A negative correlation: streams with more canopy cover tend to be cooler.'
      ],
      answer: 3,
      hint: 'As the canopy values go up, which way do the temperatures generally go?',
      why: [
        'Temperatures go down, not up, as canopy cover increases.',
        'The values follow a clear downward pattern, even with small bumps.',
        'The pattern is not perfect (Streams 4 and 6 break it slightly), and a correlation cannot rule out other factors.',
        'Correct: as canopy cover increases, water temperature generally decreases.'
      ],
      explain: 'From 10% to 90% canopy cover, temperature falls from 24.0 °C to 16.0 °C, so the points would slant downward: a **negative correlation**. Small exceptions (Streams 4 and 6) mean the pattern is strong but not perfect, and observational data alone cannot prove shade is the only cause.'
    },
    {
      type: 'dropdown',
      skill: 'Interpret scatter plots and combine sources',
      stimulus: mosquitoSources,
      stem: 'Comparing the two sources, mosquito counts were highest in [[0]], and counts tended to [[1]] in months with more rain. On their own, these data [[2]] that rain causes more mosquitoes.',
      blanks: [
        { options: ['April', 'May', 'June', 'July'], answer: 2 },
        { options: ['rise', 'fall', 'stay about the same'], answer: 0 },
        { options: ['prove', 'suggest a link but do not prove', 'rule out'], answer: 1 }
      ],
      hint: 'Rank the months by rainfall and by mosquito count. Then ask whether matching patterns are enough to show cause.',
      explain: 'June had the most mosquitoes (690) and the most rain (120 mm). Ranking both sources gives the same order: April < July < May < June, so counts **rise** with rainfall. This matching pattern **suggests a link but does not prove** cause, because other factors such as temperature also change across these months.'
    },
    {
      type: 'multi',
      skill: 'Read scales, units, and multi-column tables',
      stimulus: heartTable,
      stem: 'Which statements are supported by the table? Select all that apply.',
      choices: [
        'Runner Q had the highest heart rate right after the jog.',
        'Runner R had the highest resting heart rate.',
        'Runner P’s heart rate rose by 86 beats/min during the jog.',
        'All three runners were within 5 beats/min of resting after 10 minutes.',
        'Runner R recovered closest to resting heart rate.'
      ],
      answer: [0, 2],
      hint: 'Check each statement against the correct column, and subtract where needed.',
      why: [
        'Correct: 156 beats/min is the largest value in the after-jog column.',
        'Runner R had the lowest resting rate (58 beats/min); Q had the highest (70).',
        'Correct: 148 − 62 = 86 beats/min.',
        'Only Q was within 5 (74 − 70 = 4); P was 18 above and R was 34 above resting.',
        'R ended 34 beats/min above resting, the farthest of the three; Q recovered closest.'
      ],
      explain: 'After-jog column: Q is highest at 156. Resting column: R is lowest (58), not highest. P rose 148 − 62 = **86**. After 10 minutes of rest, the differences from resting are P: 18, Q: 4, R: 34, so only Q was within 5 and R recovered least.'
    },
    {
      type: 'mc',
      skill: 'Interpret trends, slopes, and circle graphs',
      stimulus: springTable,
      stem: 'If the pattern continues, what is the best prediction for the spring’s length with **125 g** hung from it?',
      choices: [
        '16.25 cm',
        '15.0 cm',
        '6.25 cm',
        '17.5 cm'
      ],
      answer: 0,
      hint: 'How much does the spring stretch for each 50 g? Remember the spring is already 10.0 cm long with no mass.',
      why: [
        'Correct: 125 g stretches the spring 6.25 cm beyond its 10.0 cm starting length.',
        'This is the length at 100 g; 125 g is between the 100 g and 150 g rows.',
        'This is only the amount of stretch; it leaves out the 10.0 cm starting length.',
        'This is the length at 150 g, more mass than 125 g.'
      ],
      explain: 'The spring lengthens 2.5 cm for every 50 g, or 0.05 cm per gram. Stretch at 125 g: 125 × 0.05 = 6.25 cm. Length: 10.0 + 6.25 = **16.25 cm**, which lies halfway between the 100 g (15.0 cm) and 150 g (17.5 cm) readings.'
    }
  ]);

  // ---------- s-stats ----------
  P('s-stats', [
    {
      type: 'fill',
      skill: 'Calculate mean, median, mode, and range',
      stem: 'Practice data: A rain gauge recorded these daily totals (mm) over six days: **4, 0, 12, 9, 5, 6**. What is the **mean** daily rainfall?',
      suffix: 'mm',
      answer: [6],
      hint: 'The dry day still counts as one of the six days.',
      explain: 'Sum: 4 + 0 + 12 + 9 + 5 + 6 = 36 mm. Divide by all 6 days, including the 0 mm day: 36 ÷ 6 = **6 mm**.'
    },
    {
      type: 'mc',
      skill: 'Calculate mean, median, mode, and range',
      stimulus: 'Practice field data (invented): A birdwatcher counted the eggs in 9 robin nests: **3, 4, 4, 5, 3, 4, 2, 4, 5**.',
      stem: 'What are the **mode** and the **range** of the egg counts?',
      choices: [
        'Mode 5, range 3',
        'Mode 4, range 3',
        'Mode 3.8, range 3',
        'Mode 4, range 5'
      ],
      answer: 1,
      hint: 'The mode is the value that appears most often. The range is largest minus smallest.',
      why: [
        '5 is the largest count, but it appears only twice; the mode is the most frequent value.',
        'Correct: 4 appears four times, and the range is 5 − 2 = 3.',
        '3.8 is about the mean (34 ÷ 9), not the mode.',
        '5 is the largest value; the range subtracts the smallest value, 2.'
      ],
      explain: 'Sorted: 2, 3, 3, 4, 4, 4, 4, 5, 5. The value **4** appears most often (four times), so it is the mode. Range = 5 − 2 = **3**.'
    },
    {
      type: 'fill',
      skill: 'Calculate mean, median, mode, and range',
      stem: 'Practice data: Six sunflowers measured **142, 118, 155, 130, 161, and 124 cm** tall. What is the **median** height?',
      suffix: 'cm',
      answer: [136],
      hint: 'Put the heights in order first. With six values, the median is between two middle values.',
      explain: 'Sorted: 118, 124, **130, 142**, 155, 161. The two middle values are 130 and 142, so the median is (130 + 142) ÷ 2 = **136 cm**.'
    },
    {
      type: 'mc',
      skill: 'Predict how outliers and shifts affect data',
      stimulus: 'Practice lab data (invented): Six batteries of the same brand were run until empty. Battery life (hours): **9.8, 10.1, 10.0, 9.9, 10.2, 2.0**. The 2.0-hour battery was later found to be damaged.',
      stem: 'Which value best describes the **typical** battery life, and why?',
      choices: [
        'The mean, about 8.7 hours, because it uses every value.',
        'The range, 8.2 hours, because it shows the spread.',
        'The lowest value, 2.0 hours, because it is the worst case.',
        'The median, 9.95 hours, because the outlier barely affects it.'
      ],
      answer: 3,
      hint: 'One value is far from the others. Which measure of center is pulled less by it?',
      why: [
        'The mean is about 8.7 hours, but the damaged battery pulls it below every normal battery’s life.',
        'Range measures spread, not a typical value.',
        'A single damaged battery does not represent typical performance.',
        'Correct: the median stays near the five normal values, while the outlier drags the mean down.'
      ],
      explain: 'Mean = 52.0 ÷ 6 ≈ 8.67 hours, which is lower than all five normal batteries. Sorted: 2.0, 9.8, **9.9, 10.0**, 10.1, 10.2, so the median = (9.9 + 10.0) ÷ 2 = **9.95 hours**. The median resists the low outlier and better describes a typical battery.'
    },
    {
      type: 'dropdown',
      skill: 'Predict how outliers and shifts affect data',
      stem: 'Practice scenario: A student recorded leaf lengths in centimeters, then converted every value to millimeters by multiplying it by 10. After the conversion, the mean [[0]] and the range [[1]].',
      blanks: [
        { options: ['stays the same', 'increases by 10', 'is multiplied by 10'], answer: 2 },
        { options: ['stays the same', 'is multiplied by 10', 'increases by 10'], answer: 1 }
      ],
      hint: 'Try it with three small lengths, such as 3, 5 and 7 cm.',
      explain: 'Example: 3, 5, 7 cm has mean 5 and range 4. In millimeters, 30, 50, 70 has mean 50 and range 40. Multiplying every value by 10 **multiplies both the mean and the range by 10**. (Adding the same amount to every value would change the mean but not the range.)'
    },
    {
      type: 'fill',
      skill: 'Predict how outliers and shifts affect data',
      stem: 'Practice data: Five nitrate readings from a stream (mg/L) are **12, 14, 13, 15, and 46**. The 46 reading came from a contaminated bottle. By how much does the **mean** decrease when the 46 reading is removed?',
      suffix: 'mg/L',
      answer: [6.5],
      hint: 'Find the mean with all five readings and with the four good readings, then subtract.',
      explain: 'With all five: (12 + 14 + 13 + 15 + 46) ÷ 5 = 100 ÷ 5 = 20 mg/L. Without 46: 54 ÷ 4 = 13.5 mg/L. Decrease: 20 − 13.5 = **6.5 mg/L**. One outlier raised the mean well above every normal reading.'
    },
    {
      type: 'mc',
      skill: 'Calculate probability and count outcomes',
      stem: 'A student designing a garden experiment can choose 1 of **4** soil types, 1 of **3** fertilizers, and 1 of **2** watering schedules. How many different soil–fertilizer–watering combinations are possible?',
      choices: ['9', '12', '24', '6'],
      answer: 2,
      hint: 'For each soil type, how many fertilizer-and-watering pairs are there?',
      why: [
        'Adding 4 + 3 + 2 counts the options, not the combinations.',
        '4 × 3 = 12 leaves out the 2 watering schedules.',
        'Correct: 4 × 3 × 2 = 24 combinations.',
        '3 × 2 = 6 leaves out the 4 soil types.'
      ],
      explain: 'Use the counting principle: multiply the number of choices at each step. 4 soils × 3 fertilizers × 2 schedules = **24** combinations.'
    },
    {
      type: 'fill',
      skill: 'Calculate probability and count outcomes',
      stem: 'Practice scenario: A vial holds **15** fruit flies: **10** have red eyes and **5** have white eyes. A student removes two flies, one at a time, **without replacement**. What is the probability that **both** have red eyes? Enter a fraction or a decimal.',
      answer: ['3/7', 0.43],
      tol: 0.005,
      hint: 'After one red-eyed fly is removed, how many flies and how many red-eyed flies remain?',
      explain: 'First fly: 10/15. Second fly (one red-eyed fly gone): 9/14. Both: 10/15 × 9/14 = 90/210 = **3/7 ≈ 0.43**.'
    }
  ]);

  // ---------- s-reasoning ----------
  const roofReport = `**Practice field report (invented): Rooftop Gardens and Summer Heat**

Researchers in a mid-sized city compared 10 buildings that have rooftop gardens with 10 similar buildings that have plain dark roofs. On July afternoons at 3 p.m., garden roof surfaces averaged 31 °C, while dark roof surfaces averaged 58 °C. Top-floor rooms in the garden buildings were 2 to 4 °C cooler than top-floor rooms in the dark-roof buildings. Several residents said the gardens attracted bees and butterflies. The researchers concluded that rooftop gardens can substantially reduce summer heat both on and inside buildings.`;

  P('s-reasoning', [
    {
      type: 'mc',
      skill: 'Distinguish observations, inferences, laws, and theories',
      stimulus: '**Practice field journal (invented), July 12:** A green film covered about half of Mill Pond. The water temperature at noon was 26 °C. Heavy rain fell two days earlier, and the pond sits below several fertilized lawns.',
      stem: 'Which statement is an **inference** rather than an observation?',
      choices: [
        'Fertilizer washed off the lawns probably fed the algae bloom.',
        'A green film covered about half of the pond’s surface.',
        'The water temperature at noon measured 26 °C.',
        'Heavy rain fell on the area two days earlier.'
      ],
      answer: 0,
      hint: 'Which statement explains a cause that nobody directly saw or measured?',
      why: [
        'Correct: no one watched fertilizer reach the pond; this is an explanation drawn from the observations.',
        'This was seen directly, so it is an observation.',
        'This was measured with a thermometer, so it is an observation.',
        'Rainfall was directly recorded, so it is an observation.'
      ],
      explain: 'Observations are things seen or measured: the green film, the 26 °C reading and the rainfall. The claim that fertilizer runoff **probably** caused the bloom is an **inference**, a reasoned explanation that would need more testing (for example, measuring nutrients in the water).'
    },
    {
      type: 'dropdown',
      skill: 'Distinguish observations, inferences, laws, and theories',
      stem: 'The statement that the gravitational force between two objects weakens with the square of the distance between them is a [[0]], because it [[1]]. The idea that Earth’s species share common ancestors and changed over time through natural selection is a [[2]], because it explains a wide body of evidence.',
      blanks: [
        { options: ['scientific law', 'scientific theory', 'hypothesis', 'observation'], answer: 0 },
        { options: ['is an untested guess', 'describes a pattern that holds consistently', 'explains why the pattern happens'], answer: 1 },
        { options: ['observation', 'hypothesis', 'scientific theory', 'scientific law'], answer: 2 }
      ],
      hint: 'A law describes what happens, often as a math relationship. A theory explains why, using many lines of evidence.',
      explain: 'The inverse-square rule for gravity is a **scientific law**: it **describes a pattern that holds consistently** and can be written as a formula. Evolution by natural selection is a **scientific theory**: a well-tested explanation supported by fossils, DNA and observed change. Theories do not “grow up” into laws; they do different jobs.'
    },
    {
      type: 'mc',
      skill: 'Distinguish main conclusions from supporting details',
      stimulus: roofReport,
      stem: 'Which sentence best states the **main conclusion** of the report?',
      choices: [
        'Garden roof surfaces averaged 31 °C on July afternoons.',
        'Rooftop gardens attract bees and butterflies to a city.',
        'Rooftop gardens can substantially reduce summer heat on and in buildings.',
        'Every city should require rooftop gardens on all new buildings.'
      ],
      answer: 2,
      hint: 'Which sentence do the temperature measurements all support?',
      why: [
        'This is one measurement that supports the conclusion.',
        'This side detail comes from residents and is not what the study measured.',
        'Correct: this is the overall finding that the roof and indoor temperatures support.',
        'This policy goes beyond the evidence; the study compared only 20 buildings in one city.'
      ],
      explain: 'The surface temperatures (31 °C vs. 58 °C) and the cooler top-floor rooms are **supporting details**. They all point to the **main conclusion**: rooftop gardens can substantially reduce summer heat on and inside buildings. The pollinator comment is a side detail, and a citywide requirement is a recommendation the data do not address.'
    },
    {
      type: 'multi',
      skill: 'Distinguish main conclusions from supporting details',
      stimulus: roofReport,
      stem: 'Which statements are **supporting details** for the researchers’ conclusion? Select all that apply.',
      choices: [
        'Dark roof surfaces averaged 58 °C at 3 p.m.',
        'Top-floor rooms under garden roofs were 2 to 4 °C cooler.',
        'Residents said the gardens attracted bees and butterflies.',
        'Rooftop gardens can substantially reduce summer heat.'
      ],
      answer: [0, 1],
      hint: 'A supporting detail is evidence for the conclusion, not the conclusion itself.',
      why: [
        'Correct: this is the comparison value that shows how much hotter dark roofs get.',
        'Correct: this measurement supports the claim about heat inside buildings.',
        'This is an unrelated side detail; it says nothing about heat.',
        'This is the main conclusion itself, not a detail that supports it.'
      ],
      explain: 'The **58 °C dark-roof temperature** and the **2 to 4 °C cooler top floors** are evidence for the conclusion. The bee and butterfly comment is unrelated to heat, and the last statement is the conclusion they support.'
    },
    {
      type: 'mc',
      skill: 'Evaluate evidence that supports or weakens a claim',
      stimulus: '**Practice claim (invented):** A county road department claims that the beet-juice brine it now uses to melt ice harms roadside plants less than rock salt does.',
      stem: 'Which finding would most **strengthen** the department’s claim?',
      choices: [
        'Beet-juice brine costs the county more per gallon than rock salt does.',
        'Many drivers report that the brine gives wet roads a faintly sweet smell.',
        'Several plants along one brine-treated road died during the winter.',
        'In a controlled greenhouse test, more plants survived brine runoff than rock-salt runoff.'
      ],
      answer: 3,
      hint: 'The claim compares harm to plants. Which finding compares plant health under both treatments?',
      why: [
        'Cost has nothing to do with harm to plants.',
        'A smell does not show anything about plant health.',
        'Dead plants near brine-treated roads would weaken the claim, not strengthen it.',
        'Correct: a controlled comparison of plant survival directly supports the claim.'
      ],
      explain: 'Only the greenhouse test **compares plant harm under both treatments** while keeping other conditions equal. Cost and smell are irrelevant to the claim, and plant deaths near brine-treated roads point the other way.'
    },
    {
      type: 'mc',
      skill: 'Evaluate evidence that supports or weakens a claim',
      stimulus: '**Practice report (invented):** A feed company claims its new mineral supplement increases egg production. It cites Farm 1, where hens ate the supplement and laid an average of 6.1 eggs per hen per week, and Farm 2, where hens ate regular feed and laid 5.2 eggs per hen per week.',
      stem: 'Which fact, if true, would most **weaken** the company’s claim?',
      choices: [
        'Both farms counted eggs at the same time each day.',
        'Farm 1 raises a younger breed of hen that normally lays more eggs.',
        'Farm 1’s eggs were also slightly heavier on average.',
        'The supplement costs less than many other feed additives.'
      ],
      answer: 1,
      hint: 'Besides the supplement, what else might differ between the two farms?',
      why: [
        'Counting the same way at both farms makes the comparison more trustworthy, not less.',
        'Correct: hen breed and age offer another explanation for Farm 1’s higher egg count.',
        'Egg weight is a different measurement and does not explain away the difference in egg count.',
        'Price does not affect whether the supplement increases egg production.'
      ],
      explain: 'The comparison works only if the farms differ just in feed. If Farm 1’s hens are a younger, high-laying breed, that **confounding variable** could explain the extra 0.9 eggs per week, so the supplement may not be the cause.'
    },
    {
      type: 'mc',
      skill: 'Spot unstated assumptions and faulty reasoning',
      stimulus: '**Practice note (invented):** Dev kept two goldfish in one tank and fed them only Brand Z flakes. Both fish lived for 9 years. Dev concludes, *"Brand Z flakes make goldfish live longer."*',
      stem: 'What is the main flaw in Dev’s reasoning?',
      choices: [
        'Two fish with no comparison group cannot show that the flakes caused long life.',
        'Dev should have measured the size of the tank instead of the fish’s lifespan.',
        'Dev made an observation, and observations can never count as evidence.',
        'There is no flaw, because both fish lived longer than many goldfish do.'
      ],
      answer: 0,
      hint: 'What would Dev need to compare his fish with to know whether the flakes mattered?',
      why: [
        'Correct: a sample of two fish with no fish on other food cannot separate the flakes from other causes.',
        'Lifespan is the right result to measure for this claim; tank size is a separate factor.',
        'Observations are the basis of scientific evidence; the problem is how few there are and the lack of comparison.',
        'Long-lived fish could be due to genetics, water quality or care, not necessarily the flakes.'
      ],
      explain: 'Dev’s conclusion rests on **two fish** and **no comparison group**. He assumes the food caused long life, but genetics, clean water or careful feeding could explain it. A fair test would compare many fish on Brand Z with similar fish on other food.'
    },
    {
      type: 'dropdown',
      skill: 'Spot unstated assumptions and faulty reasoning',
      stimulus: '**Practice product test (invented):** A company tested a new insect repellent on 50 volunteers in a cool, dry lab room containing one species of mosquito. No volunteer was bitten during the 2-hour test. The company’s ad says, *"Protects against all biting insects, anywhere, all day."*',
      stem: 'The ad [[0]] the results, because the test used only [[1]] and lasted only [[2]].',
      blanks: [
        { options: ['overgeneralizes', 'accurately summarizes', 'understates'], answer: 0 },
        { options: ['a large group of volunteers', 'one mosquito species in one lab setting', 'several kinds of biting insects'], answer: 1 },
        { options: ['a full day', 'one week', '2 hours'], answer: 2 }
      ],
      hint: 'Compare each word in the ad (“all,” “anywhere,” “all day”) with what was actually tested.',
      explain: 'The ad **overgeneralizes**. The test included **one mosquito species in one lab setting**, so it says nothing about ticks, flies or hot, humid outdoor conditions, and it lasted only **2 hours**, not all day. The ad assumes results under one narrow set of conditions apply everywhere.'
    }
  ]);

  // ---------- s-formulas ----------
  P('s-formulas', [
    {
      type: 'fill',
      skill: 'Substitute and rearrange science formulas',
      stem: 'Practice lab: A rectangular metal block measures **4 cm × 5 cm × 2 cm** and has a mass of **108 g**. Using *d* = *m* ÷ *V*, what is the block’s density?',
      suffix: 'g/cm³',
      answer: [2.7],
      hint: 'Find the volume first by multiplying the three dimensions.',
      explain: 'Volume: 4 × 5 × 2 = 40 cm³. Density: 108 g ÷ 40 cm³ = **2.7 g/cm³**.'
    },
    {
      type: 'mc',
      skill: 'Substitute and rearrange science formulas',
      stem: 'A delivery truck averages **60 km/h**. Using *s* = *d* ÷ *t*, how long will it take to travel **270 km**?',
      choices: ['16,200 hours', '0.22 hours', '4.5 hours', '210 hours'],
      answer: 2,
      hint: 'Rearrange the formula to solve for *t*.',
      why: [
        'Multiplying distance by speed (270 × 60) does not give time.',
        'This is speed ÷ distance (60 ÷ 270), which is upside down.',
        'Correct: t = d ÷ s = 270 ÷ 60 = 4.5 hours.',
        'Subtracting 270 − 60 mixes units and does not follow the formula.'
      ],
      explain: 'Rearrange *s* = *d* ÷ *t* to *t* = *d* ÷ *s*. Then *t* = 270 km ÷ 60 km/h = **4.5 hours**. Check: 60 km/h × 4.5 h = 270 km.'
    },
    {
      type: 'mc',
      skill: 'Use proportional and inverse-square reasoning',
      stem: 'Sound intensity from a small speaker in an open field follows an inverse-square law: intensity is proportional to 1/*r*², where *r* is the distance from the speaker. A meter reads **36 units** at **2 m**. What will it read at **6 m**?',
      choices: ['12 units', '4 units', '18 units', '324 units'],
      answer: 1,
      hint: 'By what factor did the distance change? Square that factor.',
      why: [
        'Dividing by 3 treats the change as simply inverse, not inverse-square.',
        'Correct: tripling the distance divides intensity by 3² = 9, so 36 ÷ 9 = 4.',
        'This halves the reading, which does not match a tripled distance.',
        'Multiplying by 9 makes the sound stronger farther away; intensity should decrease.'
      ],
      explain: 'Distance went from 2 m to 6 m, a factor of 3. Under an inverse-square law, intensity changes by 1/3² = 1/9. New reading: 36 ÷ 9 = **4 units**.'
    },
    {
      type: 'dropdown',
      skill: 'Use proportional and inverse-square reasoning',
      stem: 'Using *F* = *m* × *a*, doubling the mass of a cart while keeping its acceleration the same makes the needed force [[0]]. Using *KE* = 0.5 × *m* × *v*², cutting a runner’s speed in half (same mass) makes her kinetic energy [[1]].',
      blanks: [
        { options: ['double', 'halve', 'quadruple', 'stay the same'], answer: 0 },
        { options: ['one-half as large', 'one-fourth as large', 'twice as large', 'four times as large'], answer: 1 }
      ],
      hint: 'Force depends on mass to the first power. Kinetic energy depends on speed squared.',
      explain: 'Force is directly proportional to mass, so doubling *m* makes *F* **double**. Kinetic energy depends on *v*², so halving *v* multiplies *KE* by (1/2)² = 1/4, making it **one-fourth as large**.'
    },
    {
      type: 'fill',
      skill: 'Count atoms using subscripts and coefficients',
      stem: 'Glucose has the formula **C₆H₁₂O₆**. How many **total atoms** (all elements combined) are in **2 C₆H₁₂O₆**?',
      suffix: 'atoms',
      answer: [48],
      hint: 'Count the atoms in one molecule, then multiply by the coefficient.',
      explain: 'One molecule: 6 C + 12 H + 6 O = 24 atoms. The coefficient 2 means two molecules: 2 × 24 = **48 atoms**.'
    },
    {
      type: 'mc',
      skill: 'Count atoms using subscripts and coefficients',
      stem: 'How many **hydrogen (H)** atoms are represented by **3 Ca(OH)₂**?',
      choices: ['2', '3', '5', '6'],
      answer: 3,
      hint: 'The subscript after the parentheses applies to everything inside them.',
      why: [
        'This counts the hydrogen in one unit of Ca(OH)₂ but ignores the coefficient 3.',
        'This ignores the subscript 2, counting only one OH group per unit.',
        'Adding the coefficient and subscript (3 + 2) is not how they combine; multiply them.',
        'Correct: each unit has 2 OH groups, so 3 × 2 × 1 = 6 hydrogen atoms.'
      ],
      explain: 'In Ca(OH)₂ the subscript 2 doubles the OH group, giving 2 hydrogen atoms per unit. The coefficient 3 means three units: 3 × 2 = **6 hydrogen atoms**.'
    },
    {
      type: 'fill',
      skill: 'Convert between Celsius, Fahrenheit, and Kelvin',
      stem: 'Using **°F = (1.8 × °C) + 32**, convert a winter temperature of **−10 °C** to degrees Fahrenheit.',
      suffix: '°F',
      answer: [14],
      hint: 'Multiply first, keeping the negative sign, then add 32.',
      explain: '1.8 × (−10) = −18. Then −18 + 32 = **14 °F**.'
    },
    {
      type: 'mc',
      skill: 'Convert between Celsius, Fahrenheit, and Kelvin',
      stem: 'Liquid nitrogen boils at about **77 K**. Using **K = °C + 273.15**, what is this temperature in degrees Celsius, rounded to the nearest degree?',
      choices: ['−196 °C', '350 °C', '196 °C', '−321 °C'],
      answer: 0,
      hint: 'Rearrange the formula: °C = K − 273.15.',
      why: [
        'Correct: 77 − 273.15 = −196.15, which rounds to −196 °C.',
        'This adds 273 instead of subtracting it.',
        'This drops the negative sign; 77 K is far below water’s freezing point.',
        'This is about the Fahrenheit value (−321 °F), not the Celsius value.'
      ],
      explain: 'Solve for °C: °C = K − 273.15 = 77 − 273.15 = −196.15, so about **−196 °C**. Any temperature below 273.15 K is below 0 °C, so the answer must be negative.'
    }
  ]);
})();
