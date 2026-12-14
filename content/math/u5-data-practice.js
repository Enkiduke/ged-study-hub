/* Extra practice · Math Unit 5. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u5-data.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;
  const F = window.GED.fig;

  function r1(v) { return Math.round(v * 10) / 10; }

  // Compact box plot (same drawing rules as the unit's box plots; no answer labels).
  function boxPlot(o) {
    const esc = window.GED.esc;
    const groups = o.groups;
    const hasNames = groups.some(function (g) { return !!g.name; });
    const W = o.width || 480, L = hasNames ? 82 : 28, R = 24, plotW = W - L - R;
    const top = o.title ? 34 : 14, rowH = 52, axisPad = o.xlabel ? 44 : 32;
    const H = top + groups.length * rowH + axisPad, axisY = top + groups.length * rowH + 2;
    const X = function (v) { return L + (v - o.axisMin) / (o.axisMax - o.axisMin) * plotW; };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (o.title) s += F.text(W / 2, 20, esc(o.title), { size: 13.5, weight: 700, anchor: 'middle' });
    const nTicks = Math.round((o.axisMax - o.axisMin) / o.step);
    for (let k = 0; k <= nTicks; k++) {
      const v = Math.round((o.axisMin + k * o.step) * 1e6) / 1e6;
      const isLab = Math.abs(Math.round((v - o.axisMin) / o.labelEvery) * o.labelEvery - (v - o.axisMin)) < o.step / 100;
      s += F.line(X(v), top, X(v), axisY, isLab ? '#cbd5e1' : '#f1f5f9', isLab ? 1.2 : 1);
      s += F.line(X(v), axisY - 4, X(v), axisY + (isLab ? 7 : 4), '#1f2937', isLab ? 1.5 : 1);
      if (isLab) s += F.text(X(v), axisY + 21, String(v), { size: 11, anchor: 'middle', color: '#475569' });
    }
    s += F.line(L, axisY, W - R, axisY, '#1f2937', 1.6);
    if (o.xlabel) s += F.text(L + plotW / 2, H - 5, esc(o.xlabel), { size: 11, anchor: 'middle', color: '#475569' });
    groups.forEach(function (g, gi) {
      const cy = top + gi * rowH + 26;
      const mn = g.summary[0], q1 = g.summary[1], med = g.summary[2], q3 = g.summary[3], mx = g.summary[4];
      const col = g.color || '#1e3a8a', fill = g.fill || '#93c5fd';
      if (g.name) s += F.text(L - 10, cy + 4, esc(g.name), { size: 12, anchor: 'end', weight: 700 });
      s += F.line(X(mn), cy, X(q1), cy, col, 2) + F.line(X(mn), cy - 9, X(mn), cy + 9, col, 2.2);
      s += F.line(X(q3), cy, X(mx), cy, col, 2) + F.line(X(mx), cy - 9, X(mx), cy + 9, col, 2.2);
      s += '<rect x="' + r1(X(q1)) + '" y="' + (cy - 14) + '" width="' + r1(X(q3) - X(q1)) + '" height="28" fill="' + fill + '" fill-opacity=".85" stroke="' + col + '" stroke-width="2"/>';
      s += F.line(X(med), cy - 14, X(med), cy + 14, '#1b2533', 3.2);
    });
    return F.fig(F.svg(W, H, o.aria || o.title || 'Box plot', s), o.caption);
  }

  // ---------- figures ----------
  const membershipLine = F.fig(F.lineChart({
    title: 'Gym Memberships Sold', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    values: [40, 50, 40, 70, 90, 80], ymax: 100, ystep: 10, ylabel: 'Memberships sold'
  }), 'Monthly memberships sold: Jan 40, Feb 50, Mar 40, Apr 70, May 90, Jun 80.');

  const commutePie = F.fig(F.pieChart({
    title: 'How 1,200 Survey Respondents Get to Work',
    slices: [{ label: 'Drive alone', pct: 45 }, { label: 'Carpool', pct: 20 }, { label: 'Bus', pct: 15 }, { label: 'Walk', pct: 12 }, { label: 'Bike', pct: 8 }]
  }), 'Drive alone 45%, carpool 20%, bus 15%, walk 12%, bike 8%.');

  const phoneBox = boxPlot({
    title: 'Battery Life of 24 Phones (Hours)', axisMin: 8, axisMax: 24, step: 1, labelEvery: 2, xlabel: 'Hours',
    groups: [{ name: '', summary: [9, 12, 15, 17, 22] }],
    aria: 'Box plot on an 8 to 24 axis with gridlines every hour: left whisker end at 9, left box edge at 12, center line at 15, right box edge at 17, right whisker end at 22',
    caption: 'Each gridline marks 1 hour.'
  });

  const billBox = boxPlot({
    title: 'Monthly Electric Bills in Two Apartment Buildings', axisMin: 60, axisMax: 130, step: 2, labelEvery: 10, xlabel: 'Dollars',
    groups: [
      { name: 'North', summary: [62, 78, 90, 104, 130], color: '#1e3a8a', fill: '#93c5fd' },
      { name: 'South', summary: [70, 84, 96, 102, 118], color: '#9a3412', fill: '#fdba74' }
    ],
    aria: 'Two box plots on a 60 to 130 dollar axis: North has minimum 62, Q1 78, median 90, Q3 104, maximum 130; South has minimum 70, Q1 84, median 96, Q3 102, maximum 118',
    caption: 'Gridlines every $2.'
  });

  const tvHist = F.fig(F.histogram({ title: 'Hours of TV per Week (30 Households)', bins: ['0–4', '5–9', '10–14', '15–19', '20–24'], counts: [4, 9, 8, 6, 3], ymax: 10, ystep: 1, ylabel: 'Number of households', xlabel: 'Hours per week' }),
    'Households: 0–4 hours: 4; 5–9: 9; 10–14: 8; 15–19: 6; 20–24: 3.');

  const petDots = F.fig(F.dotPlot({ title: 'Pets per Household (20 Households)', min: 0, max: 6, counts: { 0: 4, 1: 6, 2: 5, 3: 3, 4: 1, 6: 1 }, xlabel: 'Number of pets (each dot = 1 household)' }),
    'Dots: 0 pets: 4; 1 pet: 6; 2 pets: 5; 3 pets: 3; 4 pets: 1; 6 pets: 1.');

  const clinicPie = F.fig(F.pieChart({
    title: 'Clinic B: 250 Scheduled Appointments',
    slices: [{ label: 'Kept', pct: 80 }, { label: 'Missed', pct: 20 }]
  }), 'Clinic B: 80% kept, 20% missed.');

  // ---------- Reading Tables, Charts, and Graphs ----------
  P('m-graphs', [
    {
      type: 'mc',
      skill: 'Read values from a graph or table',
      stimulus: `| Day | Small | Medium | Large |
|---|---|---|---|
| Monday | 42 | 65 | 38 |
| Tuesday | 36 | 71 | 45 |
| Wednesday | 50 | 58 | 32 |`,
      stem: 'The table shows how many coffee drinks of each size a café sold. On which day did the café sell the **most drinks in all**?',
      choices: ['Monday', 'Tuesday', 'Wednesday', 'All three days were equal'],
      answer: 1,
      hint: 'Add across each row before you compare.',
      why: ['Monday’s total is 42 + 65 + 38 = 145, which is less than Tuesday’s.', 'Correct: Tuesday’s total is 36 + 71 + 45 = 152, the largest.', 'Wednesday sold the most small drinks, but its total is only 140.', 'The totals are 145, 152 and 140, so they are not equal.'],
      explain: 'Row totals: Monday 42 + 65 + 38 = 145, Tuesday 36 + 71 + 45 = **152**, Wednesday 50 + 58 + 32 = 140. **Tuesday** has the greatest total.'
    },
    {
      type: 'fill',
      skill: 'Read values from a graph or table',
      stimulus: membershipLine,
      stem: 'Using the line graph, how many more memberships were sold in May than in February?',
      suffix: 'memberships',
      answer: [40],
      hint: 'Read the height of the May point and the February point on the vertical axis.',
      explain: 'May is at 90 and February is at 50. 90 − 50 = **40 memberships**.'
    },
    {
      type: 'mc',
      skill: 'Describe change over time',
      stimulus: membershipLine,
      stem: 'Using the line graph, between which two months did membership sales **increase** the most?',
      choices: ['January to February', 'February to March', 'March to April', 'April to May'],
      answer: 2,
      hint: 'Find the change for each pair of months. The steepest upward segment shows the largest increase.',
      why: ['January to February rose by only 10 (40 to 50).', 'February to March fell by 10 (50 to 40), so it is a decrease.', 'Correct: March to April rose by 30 (40 to 70), the largest increase.', 'April to May rose by 20 (70 to 90). May has the highest point, but this is not the biggest jump.'],
      explain: 'Changes: Jan→Feb +10, Feb→Mar −10, Mar→Apr **+30**, Apr→May +20, May→Jun −10. The largest increase is **March to April**. The highest point (May) is not the same as the biggest increase.'
    },
    {
      type: 'dropdown',
      skill: 'Describe change over time',
      stimulus: `| Year | Town population |
|---|---|
| 2000 | 18,400 |
| 2005 | 19,100 |
| 2010 | 19,100 |
| 2015 | 18,600 |
| 2020 | 17,900 |`,
      stem: 'From 2005 to 2010, the town’s population [[0]]. From 2010 to 2020, the population [[1]].',
      blanks: [
        { options: ['increased', 'stayed the same', 'decreased'], answer: 1 },
        { options: ['increased', 'stayed the same', 'decreased'], answer: 2 }
      ],
      hint: 'Compare the two values at the start and end of each time span.',
      explain: '2005 and 2010 both show 19,100, so the population **stayed the same**. From 2010 to 2020 it went 19,100 → 18,600 → 17,900, so it **decreased** (by 1,200 in all).'
    },
    {
      type: 'mc',
      skill: 'Find an amount from a circle graph',
      stimulus: commutePie,
      stem: 'Using the circle graph, how many more respondents drive alone than take the bus?',
      choices: ['360', '30', '540', '180'],
      answer: 0,
      hint: 'Find the difference in percents, then take that percent of 1,200.',
      why: ['Correct: 45% − 15% = 30%, and 0.30 × 1,200 = 360.', '30 is the difference in percentage points, not the number of people.', '540 is the number who drive alone (0.45 × 1,200), not the difference.', '180 is the number who take the bus (0.15 × 1,200), not the difference.'],
      explain: 'Drive alone is 45% and bus is 15%, a difference of 30%. 0.30 × 1,200 = **360**. Check: 540 drive alone − 180 ride the bus = 360.'
    },
    {
      type: 'mc',
      skill: 'Find an amount from a circle graph',
      stem: 'A circle graph shows a company’s $48,000 yearly budget. The “Marketing” slice has a central angle of 54°. How much does the company budget for marketing?',
      choices: ['$25,920', '$5,400', '$889', '$7,200'],
      answer: 3,
      hint: 'A full circle is 360°. What fraction of 360° is 54°?',
      why: ['$25,920 treats 54° as 54%. Degrees must be compared with 360°, not 100.', '$5,400 multiplies 54 by 100 instead of finding a fraction of the budget.', '$889 divides the budget by 54, which does not find a part of the whole.', 'Correct: 54 ÷ 360 = 0.15, and 0.15 × $48,000 = $7,200.'],
      explain: 'The slice is 54 ÷ 360 = 0.15 = 15% of the circle. 0.15 × $48,000 = **$7,200**.'
    },
    {
      type: 'mc',
      skill: 'Choose and interpret a display',
      stem: 'A researcher records two numbers for each of 50 phones: hours of screen time in a day and percent of battery left at night. Which display would best show whether these two measurements are related?',
      choices: ['A circle graph', 'A bar graph of the average battery left', 'A scatter plot', 'A pictograph'],
      answer: 2,
      hint: 'Which display places one point for each pair of numbers?',
      why: ['A circle graph shows parts of one whole, not a relationship between two measurements.', 'One average bar hides how screen time and battery change together.', 'Correct: a scatter plot puts one point for each phone (screen time, battery left), so a pattern shows any relationship.', 'A pictograph shows counts for categories, not paired measurements.'],
      explain: 'Each phone gives a **pair** of numbers. A **scatter plot** places one point per pair, and a rising or falling pattern shows a relationship.'
    },
    {
      type: 'multi',
      skill: 'Choose and interpret a display',
      stimulus: 'A bar graph compares weekly sales at two stores. Store A’s bar reaches **96 units** and Store B’s bar reaches **102 units**. The vertical axis starts at **90** instead of 0, so Store B’s bar looks about twice as tall as Store A’s.',
      stem: 'Which statements are true? Select all that apply.',
      choices: ['Store B sold about twice as many units as Store A.', 'Store B sold 6 more units than Store A.', 'Starting the axis at 90 makes the difference look larger than it is.', 'Store B’s sales were about 6% higher than Store A’s.', 'The graph cannot be used to find either store’s sales.'],
      answer: [1, 2, 3],
      hint: 'Read the actual values, not the bar heights above 90.',
      why: ['Not true: 102 is only slightly more than 96. The bars look doubled because only the part above 90 is drawn.', 'True: 102 − 96 = 6 units.', 'True: above 90 the bars are 6 and 12 units tall, so B looks twice as big.', 'True: 6 ÷ 96 ≈ 0.0625, about 6%.', 'Not true: the axis values still let you read 96 and 102.'],
      explain: 'The values are 96 and 102: a difference of **6 units**, about 6 ÷ 96 ≈ **6%**. Because the axis starts at 90, the bars show only 6 and 12 units above the baseline. That makes B look twice as large, which **exaggerates** the gap.'
    }
  ]);

  // ---------- Box Plots, Histograms, and Frequency Tables ----------
  P('m-data-displays', [
    {
      type: 'fill',
      skill: 'Read and interpret box plots',
      stimulus: phoneBox,
      stem: 'Using the box plot, what is the **range** of battery life?',
      suffix: 'hours',
      answer: [13],
      hint: 'The range uses the two whisker ends, not the box.',
      explain: 'The whiskers end at 9 and 22 hours. Range = 22 − 9 = **13 hours**. (The IQR, 17 − 12 = 5, measures only the middle half.)'
    },
    {
      type: 'mc',
      skill: 'Read and interpret box plots',
      stimulus: phoneBox,
      stem: 'Using the box plot of 24 phones, about how many phones had a battery life between 12 and 17 hours?',
      choices: ['12', '6', '18', '5'],
      answer: 0,
      hint: 'What part of the data does the box hold?',
      why: ['Correct: the box from Q1 (12) to Q3 (17) holds the middle 50%, and 50% of 24 is 12.', '6 is one quarter of the phones, but the box covers two quarters.', '18 is three quarters of the phones, such as everything above Q1.', '5 is the width of the box in hours (17 − 12), not a number of phones.'],
      explain: 'The box runs from Q1 = 12 to Q3 = 17, which is the **middle 50%** of the data. 0.5 × 24 = **12 phones**.'
    },
    {
      type: 'mc',
      skill: 'Read and interpret box plots',
      stimulus: billBox,
      stem: 'Which statement is supported by the box plots?',
      choices: ['South’s middle 50% of bills is more tightly grouped than North’s.', 'North’s bills have the higher median.', 'About half of North’s bills were above $104.', 'South’s bills have a larger range than North’s.'],
      answer: 0,
      hint: 'Compare the box widths (IQR), the center lines (medians) and the whisker ends (range).',
      why: ['Correct: South’s IQR is 102 − 84 = $18, while North’s is 104 − 78 = $26.', 'North’s median is $90 and South’s is $96, so South is higher.', '$104 is North’s Q3, so only about 25% of North’s bills were above it.', 'South’s range is 118 − 70 = $48. North’s is 130 − 62 = $68, which is larger.'],
      explain: 'North: median $90, IQR 104 − 78 = $26, range 130 − 62 = $68. South: median $96, IQR 102 − 84 = **$18**, range 118 − 70 = $48. South’s narrower box means its middle half of bills is **more tightly grouped**.'
    },
    {
      type: 'mc',
      skill: 'Read frequency tables and histograms',
      stimulus: `| Age | Number of volunteers |
|---|---|
| 15–24 | 8 |
| 25–34 | 14 |
| 35–44 | 12 |
| 45–54 | 9 |
| 55–64 | 7 |`,
      stem: 'The table shows the ages of 50 food-bank volunteers. What percent of the volunteers are **35 or older**?',
      choices: ['44%', '56%', '28%', '24%'],
      answer: 1,
      hint: 'Which rows include ages 35 and up? Add them, then divide by the total.',
      why: ['44% is the share **under** 35: (8 + 14) ÷ 50.', 'Correct: 12 + 9 + 7 = 28 volunteers, and 28 ÷ 50 = 56%.', '28 is the number of volunteers, not the percent of 50.', '24% uses only the 35–44 row (12 ÷ 50).'],
      explain: 'Ages 35 and older are the last three rows: 12 + 9 + 7 = 28. The total is 8 + 14 + 12 + 9 + 7 = 50. 28 ÷ 50 = 0.56 = **56%**.'
    },
    {
      type: 'mc',
      skill: 'Read frequency tables and histograms',
      stimulus: tvHist,
      stem: 'Using the histogram, which interval contains the **median** number of TV hours?',
      choices: ['5–9', '15–19', '10–14', 'It cannot be determined from a histogram.'],
      answer: 2,
      hint: 'With 30 households, the median is between the 15th and 16th values. Keep a running total of the bars from the left.',
      why: ['5–9 is the tallest bar (the modal interval), but the running total reaches only 13 there.', '15–19 starts at the 22nd household, past the middle.', 'Correct: the running total is 4, then 13, then 21, so the 15th and 16th values fall in 10–14.', 'You cannot find the exact median, but you can find which interval holds it.'],
      explain: 'Running totals: 0–4 → 4, 5–9 → 4 + 9 = 13, 10–14 → 13 + 8 = 21. The 15th and 16th values are both in **10–14**. The tallest bar shows the mode, not the median.'
    },
    {
      type: 'dropdown',
      skill: 'Read pictographs and dot plots',
      stimulus: petDots,
      stem: 'For the dot plot, the mode is [[0]] pet(s), the median is [[1]] pets, and the range is [[2]] pets.',
      blanks: [
        { options: ['1', '2', '4', '6'], answer: 0 },
        { options: ['1', '1.5', '2', '3'], answer: 1 },
        { options: ['6', '5', '4', '20'], answer: 0 }
      ],
      hint: 'There are 20 dots. The median is the average of the 10th and 11th values.',
      explain: 'Mode: the tallest stack is at **1** (6 dots). Median: counting from the left, 0 holds dots 1–4 and 1 holds dots 5–10, so the 10th value is 1. The 11th value is 2. (1 + 2) ÷ 2 = **1.5**. Range: 6 − 0 = **6**.'
    },
    {
      type: 'mc',
      skill: 'Read pictographs and dot plots',
      stimulus: `**Bike Rentals by Month**

| Month | Bikes rented |
|---|---|
| April | ● ● ● ◐ |
| May | ● ● ● ● ● |
| June | ● ● ● ● ● ● ◐ |

Key: ● = 40 bikes, ◐ = 20 bikes`,
      stem: 'Using the pictograph, how many more bikes were rented in June than in April?',
      choices: ['3', '120', '140', '260'],
      answer: 1,
      hint: 'Find each month’s total with the key, or count the extra symbols and use the key.',
      why: ['3 is the number of extra symbols. Each full symbol stands for 40 bikes.', 'Correct: June is 6(40) + 20 = 260, April is 3(40) + 20 = 140, and 260 − 140 = 120.', '140 is April’s total, not the difference.', '260 is June’s total, not the difference.'],
      explain: 'April: 3 × 40 + 20 = 140. June: 6 × 40 + 20 = 260. Difference: 260 − 140 = **120 bikes**. (June has 3 more full symbols: 3 × 40 = 120.)'
    },
    {
      type: 'multi',
      skill: 'Compare proportions across displays',
      stimulus: `**Clinic A: Appointments last month**

| Kept | Missed | Total |
|---|---|---|
| 120 | 40 | 160 |

${clinicPie}`,
      stem: 'Clinic A’s results are in the table. Clinic B’s results are in the circle graph. Which statements are true? Select all that apply.',
      choices: ['Clinic B had more missed appointments than Clinic A.', 'Clinic A had the higher rate of missed appointments.', 'Clinic A’s missed rate was 40%.', 'The two clinics had the same rate of missed appointments.'],
      answer: [0, 1],
      hint: 'Change both results into the same form: a count and a percent for each clinic.',
      why: ['True: Clinic B missed 0.20 × 250 = 50, more than Clinic A’s 40.', 'True: Clinic A missed 40 ÷ 160 = 25%, higher than Clinic B’s 20%.', 'Not true: 40 is a count. As a rate, 40 ÷ 160 = 25%.', 'Not true: 25% and 20% are different rates.'],
      explain: 'Clinic A: 40 ÷ 160 = **25%** missed. Clinic B: 20% of 250 = **50** missed. B had more missed appointments, but A had the higher **rate** because it had fewer appointments in all.'
    }
  ]);

  // ---------- Mean, Median, Mode, and Range ----------
  P('m-central-tendency', [
    {
      type: 'mc',
      skill: 'Find mean, median, mode and range',
      stimulus: `| Children in family | Number of families |
|---|---|
| 0 | 2 |
| 1 | 3 |
| 2 | 4 |
| 3 | 2 |
| 4 | 1 |`,
      stem: 'The table shows the number of children in each of 12 families. What is the **mean** number of children per family?',
      choices: ['2', '4.2', '1.75', '2.4'],
      answer: 2,
      hint: 'Multiply each number of children by how many families have it, add, and divide by the number of families.',
      why: ['2 is the median and the mode of this data, not the mean.', '4.2 divides the total of 21 children by 5 rows instead of by 12 families.', 'Correct: (0·2 + 1·3 + 2·4 + 3·2 + 4·1) ÷ 12 = 21 ÷ 12 = 1.75.', '2.4 divides 12 families by 5 rows, which does not use the children at all.'],
      explain: 'Total children: 0(2) + 1(3) + 2(4) + 3(2) + 4(1) = 0 + 3 + 8 + 6 + 4 = 21. There are 2 + 3 + 4 + 2 + 1 = 12 families. Mean = 21 ÷ 12 = **1.75**.'
    },
    {
      type: 'fill',
      skill: 'Find mean, median, mode and range',
      stem: 'A part-time worker’s weekly hours over 8 weeks were 32, 40, 28, 36, 40, 25, 38 and 30. What is the **median** number of hours?',
      suffix: 'hours',
      answer: [34],
      hint: 'Put the values in order. With 8 values, average the two in the middle.',
      explain: 'In order: 25, 28, 30, **32, 36**, 38, 40, 40. The middle two are 32 and 36. (32 + 36) ÷ 2 = **34 hours**.'
    },
    {
      type: 'mc',
      skill: 'Find mean, median, mode and range',
      stem: 'A morning class of 20 students has a mean score of 78 on a test. An evening class of 30 students has a mean score of 88 on the same test. What is the mean score of all 50 students?',
      choices: ['83', '84', '85', '86'],
      answer: 1,
      hint: 'Find the total points for each class first. The larger class counts more.',
      why: ['83 averages 78 and 88 as if the classes were the same size.', 'Correct: (20 × 78 + 30 × 88) ÷ 50 = (1,560 + 2,640) ÷ 50 = 84.', '85 is too high. Check the totals: 4,200 ÷ 50.', '86 gives the evening class even more weight than its 30 students.'],
      explain: 'Morning total: 20 × 78 = 1,560. Evening total: 30 × 88 = 2,640. Combined: 4,200 ÷ 50 = **84**. The answer is closer to 88 because more students are in the evening class.'
    },
    {
      type: 'fill',
      skill: 'Find a missing value from the mean',
      stem: 'A salesperson averaged $1,250 in sales per week for the first 4 weeks of a contest. How much must she sell in week 5 to average $1,300 per week for all 5 weeks?',
      prefix: '$',
      answer: [1500],
      hint: 'Find the total needed for 5 weeks and the total she already has.',
      explain: 'Needed total: 5 × $1,300 = $6,500. Current total: 4 × $1,250 = $5,000. Week 5: $6,500 − $5,000 = **$1,500**.'
    },
    {
      type: 'mc',
      skill: 'Find a missing value from the mean',
      stem: 'The mean of 8 numbers is 14. One of the numbers, 21, is removed. What is the mean of the remaining 7 numbers?',
      choices: ['11.4', '14', '15', '13'],
      answer: 3,
      hint: 'Use the mean to find the total of all 8 numbers first.',
      why: ['11.4 subtracts 21 from the total but still divides by 8 numbers.', 'Removing a value above the mean changes the mean, so it cannot stay at 14.', 'Removing a value **above** the mean lowers the mean, so it cannot rise to 15.', 'Correct: total = 8 × 14 = 112; 112 − 21 = 91; 91 ÷ 7 = 13.'],
      explain: 'Total of 8 numbers: 8 × 14 = 112. Remove 21: 112 − 21 = 91. New mean: 91 ÷ 7 = **13**. It drops because 21 was above the mean.'
    },
    {
      type: 'mc',
      skill: 'Find a missing value from the mean',
      stem: 'A data set has 5 numbers with a mean of 12. Four of the numbers are 8, 8, 11 and 15. What is the fifth number?',
      choices: ['18', '12', '14', '42'],
      answer: 0,
      hint: 'What must all 5 numbers add up to?',
      why: ['Correct: 5 × 12 = 60 and 8 + 8 + 11 + 15 = 42, so the fifth number is 60 − 42 = 18.', '12 is the mean. The fifth number must make the total equal 5 × 12.', '14 is not enough: 42 + 14 = 56, and 56 ÷ 5 = 11.2.', '42 is the sum of the four known numbers, not the missing value.'],
      explain: 'Needed total: 5 × 12 = 60. Known total: 8 + 8 + 11 + 15 = 42. Fifth number: 60 − 42 = **18**. Check: (42 + 18) ÷ 5 = 12.'
    },
    {
      type: 'mc',
      skill: 'Choose the best measure',
      stem: 'A shoe store records the size of every pair of shoes sold last month. The manager wants to know which **single size** to order the most of. Which measure is most useful?',
      choices: ['The mean size', 'The range of sizes', 'The median size', 'The mode of the sizes'],
      answer: 3,
      hint: 'Which measure tells you the value that appears most often?',
      why: ['The mean could be a size like 8.37 that the store does not stock.', 'The range shows how spread out the sizes are, not which size sells most.', 'The median is the middle size, which may not be the size sold most often.', 'Correct: the mode is the size sold most often, which is the one to order most.'],
      explain: 'The manager wants the **most common** size, which is the **mode**. The mean might not even be a real shoe size, and the median is just the middle value.'
    },
    {
      type: 'multi',
      skill: 'Choose the best measure',
      stem: 'Seven employees reported their commute times in minutes: 18, 20, 21, 22, 24, 25 and 95. Which statements are true? Select all that apply.',
      choices: ['The median (22 minutes) describes a typical commute better than the mean.', 'The 95-minute commute pulls the mean above six of the seven values.', 'Removing the 95-minute commute would change the median more than the mean.', 'The mode is the best measure because each value appears once.'],
      answer: [0, 1],
      hint: 'Find the mean and the median, then think about what the outlier does to each.',
      why: ['True: the median is 22, close to most of the values.', 'True: the mean is 225 ÷ 7 ≈ 32.1, which is greater than every value except 95.', 'Not true: without 95, the median moves from 22 to 21.5 but the mean drops from about 32.1 to about 21.7.', 'Not true: when every value appears once, there is no mode to use.'],
      explain: 'Sum: 18 + 20 + 21 + 22 + 24 + 25 + 95 = 225, so the mean ≈ **32.1**. The median is **22**. The outlier 95 pulls the mean above six of the seven commutes, so the median is more typical. Removing 95 changes the median only to 21.5 but drops the mean to 130 ÷ 6 ≈ 21.7.'
    }
  ]);

  // ---------- Probability ----------
  P('m-probability', [
    {
      type: 'mc',
      skill: 'Find the probability of one event',
      stem: 'A box holds 24 tiles numbered 1 through 24. One tile is drawn at random. What is the probability that its number is a multiple of 5?',
      choices: ['\\frac{1}{5}', '\\frac{5}{24}', '\\frac{1}{4}', '\\frac{1}{6}'],
      answer: 3,
      hint: 'List the multiples of 5 from 1 to 24.',
      why: ['1/5 assumes the tiles go up to a multiple of 5. Only 4 of the 24 tiles work.', '5/24 counts 5 favorable tiles, but only 5, 10, 15 and 20 are multiples of 5.', '1/4 is 6 out of 24, the count of multiples of 4, not of 5.', 'Correct: 5, 10, 15 and 20 give 4 favorable tiles, and 4/24 = 1/6.'],
      explain: 'Favorable: 5, 10, 15, 20 → 4 tiles. Possible: 24 tiles. P = 4/24 = **1/6**.'
    },
    {
      type: 'fill',
      skill: 'Find the probability of one event',
      stimulus: `| | Prefers morning | Prefers evening | Total |
|---|---|---|---|
| Under 30 | 34 | 46 | 80 |
| 30 and over | 72 | 48 | 120 |
| Total | 106 | 94 | 200 |`,
      stem: 'The table shows the results of a survey about preferred workout times. One person from the survey is chosen at random. What is the probability that the person is **30 and over and prefers evening**? (Type a fraction like 1/2 or a decimal.)',
      answer: ['6/25', 0.24],
      hint: 'Find the one cell that matches both conditions, then divide by everyone surveyed.',
      explain: 'The cell for “30 and over” and “Prefers evening” is 48. Everyone surveyed: 200. P = 48/200 = **6/25** (0.24).'
    },
    {
      type: 'drag',
      skill: 'Find the probability of one event',
      stem: 'Drag each event into the box that best describes how likely it is.',
      items: ['Rolling a number less than 7 on a number cube numbered 1–6', 'Drawing a red marble from a bag of 9 red marbles and 1 blue marble', 'Winning a raffle when you hold 2 of the 500 tickets sold', 'Rolling a 0 on a number cube numbered 1–6', 'Spinning a number greater than 1 on a spinner with 8 equal sections numbered 1–8', 'Getting heads on both of two coin flips'],
      targets: [{ label: 'Impossible (0)', answer: [3] }, { label: 'Unlikely (less than 1/2)', answer: [2, 5] }, { label: 'Likely (more than 1/2)', answer: [1, 4] }, { label: 'Certain (1)', answer: [0] }],
      hint: 'Write each probability as a fraction, then compare it with 0, 1/2 and 1.',
      explain: 'Less than 7 on a 1–6 cube: 6/6 = 1, **certain**. Red marble: 9/10, **likely**. Raffle: 2/500, **unlikely**. A 0 on a 1–6 cube: 0, **impossible**. Greater than 1 on a 1–8 spinner: 7/8, **likely**. Two heads: 1/2 × 1/2 = 1/4, **unlikely**.'
    },
    {
      type: 'mc',
      skill: 'Find the probability of two events',
      stem: 'At each of two intersections, the traffic light is green 40% of the time. The lights work independently. What is the probability that a driver finds both lights green?',
      choices: ['0.16', '0.8', '0.4', '0.36'],
      answer: 0,
      hint: 'For independent events, “and” means multiply.',
      why: ['Correct: 0.4 × 0.4 = 0.16.', '0.8 adds the probabilities. Adding is not used for “both.”', '0.4 is the chance for one light only.', '0.36 is 0.6 × 0.6, the chance that **neither** light is green.'],
      explain: 'Both green: 0.4 × 0.4 = **0.16**, or 16%. That is less than the chance for one light because both must happen.'
    },
    {
      type: 'mc',
      skill: 'Find the probability of two events',
      stem: 'A team has 5 forwards and 7 guards. The coach picks 2 different players at random to be captains. What is the probability that both captains are guards?',
      choices: ['\\frac{49}{144}', '\\frac{6}{11}', '\\frac{7}{22}', '\\frac{7}{12}'],
      answer: 2,
      hint: 'After the first guard is picked, how many guards and how many players are left?',
      why: ['49/144 is 7/12 × 7/12, which puts the first captain back into the group.', '6/11 is only the chance for the second pick after a guard is chosen first.', 'Correct: 7/12 × 6/11 = 42/132 = 7/22.', '7/12 is the chance that only the first captain is a guard.'],
      explain: 'First pick: 7 guards out of 12 players → 7/12. Second pick: 6 guards out of 11 players → 6/11. P(both guards) = 7/12 × 6/11 = 42/132 = **7/22**.'
    },
    {
      type: 'mc',
      skill: 'Find the probability of two events',
      stem: 'A game picks a digit from 0 to 9 at random and, separately, a letter from A to E at random. What is the probability of getting the digit 7 **and** a vowel?',
      choices: ['\\frac{1}{50}', '\\frac{1}{25}', '\\frac{1}{2}', '\\frac{1}{5}'],
      answer: 1,
      hint: 'How many of the letters A, B, C, D, E are vowels?',
      why: ['1/50 counts only one vowel. A and E are both vowels.', 'Correct: P(7) = 1/10 and P(vowel) = 2/5, so 1/10 × 2/5 = 2/50 = 1/25.', '1/2 adds 1/10 + 2/5. “And” for independent events means multiply.', '1/5 adds the numerators and denominators: (1 + 2)/(10 + 5) = 3/15.'],
      explain: 'P(digit 7) = 1/10. Vowels among A–E: A and E, so P(vowel) = 2/5. P(both) = 1/10 × 2/5 = 2/50 = **1/25**.'
    },
    {
      type: 'mc',
      skill: 'Predict with probability',
      stem: 'A café found that 45 of its last 180 customers ordered soup. The café expects 600 customers next week. Based on this data, about how many soup orders should it plan for?',
      choices: ['45', '200', '150', '420'],
      answer: 2,
      hint: 'Write the soup rate as a fraction and simplify it first.',
      why: ['45 is the old count from 180 customers, not a prediction for 600.', '200 uses a rate of 1/3 instead of 45/180 = 1/4.', 'Correct: 45/180 = 1/4, and 1/4 × 600 = 150.', '420 subtracts 600 − 180, which does not use the soup rate.'],
      explain: 'Experimental probability: 45/180 = 1/4. Prediction: 1/4 × 600 = **150 soup orders**. Check with a proportion: 45/180 = x/600 gives x = 150.'
    },
    {
      type: 'dropdown',
      skill: 'Predict with probability',
      stem: 'A spinner has 5 equal sections, and 2 of them are red. If it is spun 200 times, the theoretical probability predicts about [[0]] red results. It actually lands on red 92 times, so the experimental probability of red is [[1]].',
      blanks: [
        { options: ['40', '80', '92', '100'], answer: 1 },
        { options: ['0.46', '0.4', '0.54', '0.92'], answer: 0 }
      ],
      hint: 'Theoretical: 2/5 of the spins. Experimental: actual reds ÷ total spins.',
      explain: 'Theoretical: 2/5 × 200 = **80** reds. Experimental: 92 ÷ 200 = **0.46**. The two are close but not equal, which is normal for real trials.'
    }
  ]);

  // ---------- Counting, Combinations, and Permutations ----------
  P('m-counting', [
    {
      type: 'mc',
      skill: 'Use the counting principle',
      stem: 'An online store lets buyers choose 1 of 6 phone cases and 1 of 4 screen protectors, and then choose whether or not to add engraving. How many different orders are possible?',
      choices: ['12', '24', '26', '48'],
      answer: 3,
      hint: 'The engraving decision has two choices: yes or no.',
      why: ['12 adds 6 + 4 + 2. Independent choices multiply.', '24 counts cases and protectors but leaves out the engraving decision.', '26 multiplies 6 × 4 and then adds 2 instead of multiplying.', 'Correct: 6 × 4 × 2 = 48.'],
      explain: 'Three decisions: case (6), protector (4), engraving yes/no (2). 6 × 4 × 2 = **48 orders**.'
    },
    {
      type: 'fill',
      skill: 'Use the counting principle',
      stem: 'An employee ID has 4 characters. The first is a letter from A–Z, but the letters I and O are not used. The last three characters are digits from 0–9, and digits may repeat. How many IDs are possible?',
      suffix: 'IDs',
      answer: [24000],
      hint: 'How many letters are left after removing I and O?',
      explain: 'Letter choices: 26 − 2 = 24. Each digit: 10 choices. 24 × 10 × 10 × 10 = **24,000 IDs**.'
    },
    {
      type: 'dropdown',
      skill: 'Use the counting principle',
      stem: 'A restaurant offers 4 appetizers, 6 entrées and 3 desserts. A meal with exactly one of each course can be chosen in [[0]] ways. If dessert is optional (a diner may skip it), the number of possible meals becomes [[1]].',
      blanks: [
        { options: ['13', '72', '75', '96'], answer: 1 },
        { options: ['13', '72', '75', '96'], answer: 3 }
      ],
      hint: 'Skipping dessert counts as one more dessert choice.',
      explain: 'One of each: 4 × 6 × 3 = **72**. With dessert optional, there are 3 desserts + “no dessert” = 4 choices: 4 × 6 × 4 = **96**.'
    },
    {
      type: 'mc',
      skill: 'Count permutations',
      stem: 'A radio host will choose 3 of 8 new songs and play them in a specific order. How many different ordered playlists are possible?',
      choices: ['24', '56', '336', '512'],
      answer: 2,
      hint: 'The first slot has 8 choices. How many are left for the second and third?',
      why: ['24 is 3 × 2 × 1, the ways to order 3 songs that are already chosen.', '56 counts groups of 3 songs without caring about order.', 'Correct: 8 × 7 × 6 = 336.', '512 is 8 × 8 × 8, which lets the same song play more than once.'],
      explain: 'Order matters, and no song repeats: 8 × 7 × 6 = **336** playlists.'
    },
    {
      type: 'mc',
      skill: 'Count permutations',
      stem: 'A manager must assign 6 employees to 6 different shift slots, one employee per slot. How many different schedules are possible?',
      choices: ['36', '21', '46,656', '720'],
      answer: 3,
      hint: 'After the first slot is filled, how many employees remain for the next slot?',
      why: ['36 is 6 × 6, which allows the same employee in two slots.', '21 adds 6 + 5 + 4 + 3 + 2 + 1 instead of multiplying.', '46,656 is 6 to the 6th power, which lets an employee fill every slot.', 'Correct: 6 × 5 × 4 × 3 × 2 × 1 = 720.'],
      explain: 'Each slot has one fewer employee available: 6 × 5 × 4 × 3 × 2 × 1 = **720** schedules.'
    },
    {
      type: 'mc',
      skill: 'Count combinations',
      stem: 'A community center needs a committee of 3 people chosen from 7 volunteers. All committee members have the same role. How many different committees are possible?',
      choices: ['21', '35', '210', '343'],
      answer: 1,
      hint: 'Count ordered choices first, then divide by the number of ways to order 3 people.',
      why: ['21 is the number of 2-person committees from 7 people.', 'Correct: (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = 35.', '210 counts each committee 6 times, once for every order of the same 3 people.', '343 is 7 × 7 × 7, which lets one person fill several seats.'],
      explain: 'Ordered picks: 7 × 6 × 5 = 210. Each group of 3 can be ordered 3 × 2 × 1 = 6 ways, and order does not matter. 210 ÷ 6 = **35 committees**.'
    },
    {
      type: 'drag',
      skill: 'Count combinations',
      stem: 'Drag each situation into the correct box.',
      items: ['Choosing 3 of 10 employees to attend a conference', 'Awarding first, second and third prize in a raffle', 'Picking 5 numbers for a lottery ticket where only the set of numbers matters', 'Setting a 4-digit door code with no repeated digits', 'Selecting 2 side dishes from a list of 6', 'Electing a chair and a vice-chair from a board'],
      targets: [{ label: 'Order matters (permutation)', answer: [1, 3, 5] }, { label: 'Order does not matter (combination)', answer: [0, 2, 4] }],
      hint: 'Ask: if I swap two of the chosen items, do I get a different result?',
      explain: 'Swapping prize places, code digits, or the chair and vice-chair changes the result, so those are **permutations**. Swapping attendees, lottery numbers in a set, or side dishes gives the same group, so those are **combinations**.'
    },
    {
      type: 'mc',
      skill: 'Count combinations',
      stem: 'A pizza deal includes 2 **different** toppings chosen from 8 (order does not matter) and 1 of 3 crusts. How many different pizzas are possible?',
      choices: ['84', '31', '24', '168'],
      answer: 0,
      hint: 'First count the pairs of toppings, then multiply by the crust choices.',
      why: ['Correct: topping pairs = (8 × 7) ÷ 2 = 28, and 28 × 3 = 84.', '31 adds the 28 topping pairs and the 3 crusts instead of multiplying.', '24 is 8 × 3, which allows only one topping.', '168 uses 8 × 7 = 56 ordered topping pairs, counting each pair twice.'],
      explain: 'Topping pairs: 8 × 7 = 56 ordered picks ÷ 2 = 28 pairs. Each pair goes with 3 crusts: 28 × 3 = **84 pizzas**.'
    }
  ]);
})();
