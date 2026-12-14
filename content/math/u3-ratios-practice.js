/* Extra practice · Math Unit 3. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u3-ratios.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('m-ratios', [
    {
      type: 'mc',
      skill: 'Write and use ratios',
      stem: 'A food bank has 27 volunteers on Saturday: 15 adults and 12 teens. What is the ratio of teens to adults in simplest form?',
      choices: ['5:4', '4:9', '4:5', '5:9'],
      answer: 2,
      hint: 'Which group does the question name first? Then divide both numbers by their GCF.',
      why: ['That is adults to teens. The question names teens first.', 'That compares teens with all 27 volunteers, not with the adults.', 'Correct: teens to adults is 12:15, and dividing both by 3 gives 4:5.', 'That compares adults with all 27 volunteers.'],
      explain: 'Teens come first: 12:15. The GCF of 12 and 15 is 3, so 12:15 = **4:5**. Check: 4 × 3 = 12 teens and 5 × 3 = 15 adults.'
    },
    {
      type: 'fill',
      skill: 'Write and use ratios',
      stem: 'A garden mix uses soil, compost and sand in the ratio 5:3:1. A landscaper needs 54 bags of mix in all. How many bags of compost does she need?',
      answer: [18],
      suffix: 'bags',
      hint: 'Add all three ratio numbers to find how many parts make the whole mix.',
      explain: '5 + 3 + 1 = 9 parts. Each part is 54 ÷ 9 = 6 bags. Compost is 3 parts: 3 × 6 = **18 bags**. Check: soil 30 + compost 18 + sand 6 = 54.'
    },
    {
      type: 'mc',
      skill: 'Write and use ratios',
      stem: 'In a class, the ratio of boys to girls is 3:4. After 6 more boys join (and no girls), the numbers of boys and girls are equal. How many girls are in the class?',
      choices: ['18', '24', '42', '48'],
      answer: 1,
      hint: 'The 6 new boys make up the difference between 4 parts and 3 parts.',
      why: ['That is the original number of boys, not girls.', 'Correct: the gap of 1 part equals 6 students, so girls = 4 × 6 = 24.', 'That is the original class total: 18 boys + 24 girls.', 'That is the class total after the 6 boys join.'],
      explain: 'Boys are 3 parts and girls are 4 parts, so the gap is 1 part. Adding 6 boys closes the gap, so 1 part = 6 students. Girls = 4 × 6 = **24**. Check: 18 boys + 6 = 24 boys, which equals 24 girls.'
    },
    {
      type: 'fill',
      skill: 'Find a unit rate',
      stem: 'An IV pump delivers 750 mL of fluid over 6 hours at a steady rate. How many milliliters per hour does it deliver?',
      answer: [125],
      suffix: 'mL per hour',
      hint: 'Which unit comes after “per”? That number goes on the bottom.',
      explain: 'Milliliters per hour: 750 ÷ 6 = **125 mL per hour**. Check: 125 × 6 = 750.'
    },
    {
      type: 'dropdown',
      skill: 'Find a unit rate',
      stem: 'A delivery van drives 186 miles on 15 gallons of gas. Its unit rate is [[0]] miles per gallon, so on 40 gallons it could drive about [[1]] miles.',
      blanks: [
        { options: ['0.08', '12.4', '171', '2,790'], answer: 1 },
        { options: ['226', '7,440', '496', '3.2'], answer: 2 }
      ],
      hint: 'Find the miles for one gallon first, then scale up to 40 gallons.',
      explain: 'Miles per gallon: 186 ÷ 15 = **12.4**. On 40 gallons: 12.4 × 40 = **496 miles**. (15 ÷ 186 ≈ 0.08 would be gallons per mile.)'
    },
    {
      type: 'mc',
      skill: 'Compare unit prices',
      stem: 'Laundry detergent pods come in a 42-pod tub for $11.34 or a 72-pod tub for $18.72. Which is the better buy?',
      choices: ['42 pods, at $0.27 per pod', '42 pods, because it costs $7.38 less', 'They cost the same per pod.', '72 pods, at $0.26 per pod'],
      answer: 3,
      hint: 'Find the price of one pod in each tub.',
      why: ['$0.27 per pod is right for the small tub, but the large tub costs less per pod.', 'The small tub costs less in total, but it also holds fewer pods.', 'Divide each price by its pod count; the results differ by a cent.', 'Correct: 18.72 ÷ 72 = $0.26, which beats 11.34 ÷ 42 = $0.27.'],
      explain: 'Small tub: 11.34 ÷ 42 = $0.27 per pod. Large tub: 18.72 ÷ 72 = **$0.26 per pod**. The 72-pod tub is the better buy.'
    },
    {
      type: 'multi',
      skill: 'Compare unit prices',
      stem: 'A shopper wants coffee that costs **less than $0.40 per ounce**. Which bags qualify? Select all that apply.',
      choices: ['12 oz for $5.40', '24 oz for $9.36', '30 oz for $11.70', '40 oz for $16.40'],
      answer: [1, 2],
      hint: 'Divide each price by its ounces and compare the result with $0.40.',
      why: ['5.40 ÷ 12 = $0.45 per ounce, which is more than $0.40.', 'Correct: 9.36 ÷ 24 = $0.39 per ounce.', 'Correct: 11.70 ÷ 30 = $0.39 per ounce.', '16.40 ÷ 40 = $0.41 per ounce. The biggest bag is not always the cheapest per ounce.'],
      explain: 'Unit prices: $0.45, **$0.39**, **$0.39** and $0.41 per ounce. Only the 24 oz and 30 oz bags cost less than $0.40 per ounce.'
    },
    {
      type: 'mc',
      skill: 'Write and use ratios',
      stem: 'Dana splits her $2,250 monthly take-home pay between savings and spending in the ratio 2:7. How much does she save each month?',
      choices: ['$500', '$643', '$1,750', '$250'],
      answer: 0,
      hint: 'How many parts make up her whole paycheck?',
      why: ['Correct: 9 parts of $250 each, and savings is 2 parts.', 'That treats 7 as the whole: 2/7 of $2,250. The whole is 2 + 7 = 9 parts.', 'That is her spending (7 parts), not her savings.', 'That is the size of one part. Savings is 2 parts.'],
      explain: '2 + 7 = 9 parts. One part is 2,250 ÷ 9 = $250. Savings = 2 × 250 = **$500**. Check: spending is 7 × 250 = $1,750, and 500 + 1,750 = 2,250.'
    }
  ]);

  P('m-proportions', [
    {
      type: 'fill',
      skill: 'Solve a proportion',
      stem: 'Solve for x: \\frac{x}{18} = \\frac{5}{12}',
      answer: [7.5],
      hint: 'Cross-multiply: 12 times x equals 5 times 18.',
      explain: '12x = 5 × 18 = 90, so x = 90 ÷ 12 = **7.5**. Check: 7.5 ÷ 18 ≈ 0.417 and 5 ÷ 12 ≈ 0.417.'
    },
    {
      type: 'mc',
      skill: 'Solve a proportion',
      stem: 'A crew paints 3 rooms in 5 hours. Working at the same rate, how many hours will it take the crew to paint 12 rooms?',
      choices: ['20 hours', '7.2 hours', '14 hours', '36 hours'],
      answer: 0,
      hint: 'Put rooms on top and hours on the bottom in both ratios.',
      why: ['Correct: 3/5 = 12/x gives 3x = 60, so x = 20.', 'That flips one ratio (12 × 3 ÷ 5). Twelve rooms should take longer than 5 hours by a lot.', 'That adds the 9 extra rooms to the 5 hours. Proportions scale by multiplying.', 'That multiplies rooms by rooms (12 × 3). Where do the 5 hours go?'],
      explain: '\\frac{3 \\text{ rooms}}{5 \\text{ hr}} = \\frac{12 \\text{ rooms}}{x \\text{ hr}} → 3x = 60 → x = **20 hours**. Check: 12 rooms is 4 times 3 rooms, and 4 × 5 = 20.'
    },
    {
      type: 'mc',
      skill: 'Solve a proportion',
      stem: 'A clinic uses 9 boxes of gloves every 4 days. Which expression gives the number of boxes it uses in 30 days?',
      choices: ['(4 × 30) ÷ 9', '(9 × 4) ÷ 30', '(9 × 30) ÷ 4', '30 ÷ (9 × 4)'],
      answer: 2,
      hint: 'Write boxes over days in both ratios, cross-multiply, and isolate the unknown.',
      why: ['That pairs 30 days with 4 days. The 4 should be the divisor.', 'That multiplies the two parts of the known rate and divides by 30, giving about 1 box.', 'Correct: 9/4 = x/30 gives 4x = 9 × 30, so x = (9 × 30) ÷ 4.', 'That gives less than one box for a whole month.'],
      explain: '\\frac{9 \\text{ boxes}}{4 \\text{ days}} = \\frac{x \\text{ boxes}}{30 \\text{ days}} → 4x = 9 × 30 → x = **(9 × 30) ÷ 4** (= 67.5 boxes).'
    },
    {
      type: 'mc',
      skill: 'Use a scale',
      stem: 'A model train is built at a scale of 1:87, so every real length is 87 times the model length. A real boxcar is 50 feet long. To the nearest tenth of an inch, how long is the model boxcar? (1 foot = 12 inches)',
      choices: ['0.6 inches', '6.9 inches', '4,350 inches', '52,200 inches'],
      answer: 1,
      hint: 'Change the real length to inches first. Should the model be smaller or larger than the real car?',
      why: ['50 ÷ 87 ≈ 0.6 is in feet, not inches. Convert 50 feet to inches first.', 'Correct: 50 ft = 600 in, and 600 ÷ 87 ≈ 6.9 in.', 'That multiplies by 87. A model is smaller than the real thing.', 'That multiplies 600 inches by 87. A model must be smaller, so divide.'],
      explain: '50 feet = 50 × 12 = 600 inches. The model is 1/87 of the real length: 600 ÷ 87 ≈ 6.896, or **6.9 inches**.'
    },
    {
      type: 'fill',
      skill: 'Use a scale',
      stem: 'A floor plan uses the scale \\frac{1}{4} inch = 1 foot. A bedroom is 14 feet wide. How wide is the bedroom on the plan?',
      answer: [3.5],
      suffix: 'inches',
      hint: 'Each real foot is a quarter inch on the plan. How many quarter inches is that?',
      explain: '\\frac{0.25 \\text{ in}}{1 \\text{ ft}} = \\frac{x \\text{ in}}{14 \\text{ ft}} → x = 0.25 × 14 = **3.5 inches**.'
    },
    {
      type: 'dropdown',
      skill: 'Use a scale',
      stem: 'On a hiking map, 1.5 cm represents 20 km. Two campsites are 9 cm apart on the map. A correct proportion is [[0]], so the campsites are [[1]] km apart.',
      blanks: [
        { options: ['1.5/20 = x/9', '1.5/20 = 9/x', '20/1.5 = 9/x'], answer: 1 },
        { options: ['13.5', '180', '120', '0.675'], answer: 2 }
      ],
      hint: 'Keep centimeters on top and kilometers on the bottom in both ratios.',
      explain: '\\frac{1.5 \\text{ cm}}{20 \\text{ km}} = \\frac{9 \\text{ cm}}{x \\text{ km}} → 1.5x = 180 → x = **120 km**. Check: 9 cm is 6 times 1.5 cm, and 6 × 20 = 120.'
    },
    {
      type: 'fill',
      skill: 'Convert units with a proportion',
      stem: 'A pickup truck can carry 7,000 pounds. How many tons is that? (1 ton = 2,000 pounds)',
      answer: [3.5],
      suffix: 'tons',
      hint: 'A ton is bigger than a pound. Should the number go up or down?',
      explain: '\\frac{1 \\text{ ton}}{2,000 \\text{ lb}} = \\frac{x \\text{ tons}}{7,000 \\text{ lb}} → 2,000x = 7,000 → x = **3.5 tons**.'
    },
    {
      type: 'mc',
      skill: 'Convert units with a proportion',
      stem: 'A leaky faucet drips 3 cups of water every hour. How many gallons drip in one full day? (1 gallon = 16 cups)',
      choices: ['1,152 gallons', '0.19 gallons', '48 gallons', '4.5 gallons'],
      answer: 3,
      hint: 'Find the cups for 24 hours first. Then change cups to gallons.',
      why: ['That multiplies 72 cups by 16. Gallons are bigger than cups, so there are fewer of them.', 'That converts only one hour of dripping (3 ÷ 16). A day has 24 hours.', 'That multiplies 3 cups by 16 and never uses the 24 hours.', 'Correct: 3 × 24 = 72 cups, and 72 ÷ 16 = 4.5 gallons.'],
      explain: 'One day: 3 × 24 = 72 cups. \\frac{1 \\text{ gal}}{16 \\text{ cups}} = \\frac{x \\text{ gal}}{72 \\text{ cups}} → 16x = 72 → x = **4.5 gallons**.'
    }
  ]);

  P('m-percents', [
    {
      type: 'mc',
      skill: 'Find a percent of a number',
      stem: 'Ana earns $2,350 a month and puts 12% of it into a retirement plan. How much goes into the plan each month?',
      choices: ['$28.20', '$195.83', '$282', '$2,068'],
      answer: 2,
      hint: 'Write 12% as a decimal and multiply by the whole paycheck.',
      why: ['That is 1.2% of $2,350. Recheck the decimal for 12%.', 'That divides by 12, which finds one twelfth (about 8.3%), not 12%.', 'Correct: 0.12 × 2,350 = $282.', 'That is what is left after the 12% is set aside.'],
      explain: '0.12 × 2,350 = **$282**. Check: 10% is $235 and 2% is $47; 235 + 47 = 282.'
    },
    {
      type: 'mc',
      skill: 'Find a percent of a number',
      stem: 'What is 125% of 64?',
      choices: ['80', '51.2', '16', '8,000'],
      answer: 0,
      hint: 'A percent over 100 gives an answer bigger than the whole.',
      why: ['Correct: 1.25 × 64 = 80.', 'That divides 64 by 1.25. “Of” means multiply.', 'That is only 25% of 64. 125% includes the whole 100% too.', 'That uses 125 instead of the decimal 1.25.'],
      explain: '125% = 1.25. 1.25 × 64 = **80**. Check: 100% is 64 and 25% is 16; 64 + 16 = 80.'
    },
    {
      type: 'mc',
      skill: 'Find what percent a part is',
      stem: 'In a survey of 250 voters, 95 said they support a new library tax. What percent of the voters surveyed support the tax?',
      choices: ['62%', '38%', '263%', '95%'],
      answer: 1,
      hint: 'Divide the part by the whole, then multiply by 100.',
      why: ['That is the share who did not support the tax (155 of 250).', 'Correct: 95 ÷ 250 = 0.38 = 38%.', 'That divides the whole by the part. A part of a group can’t be more than 100% of it.', 'That is the number of supporters, not a percent of 250.'],
      explain: '95 ÷ 250 = 0.38. Multiply by 100: **38%**. Check: 10% of 250 is 25, so 38% is a bit under 4 × 25 = 100.'
    },
    {
      type: 'fill',
      skill: 'Find what percent a part is',
      stem: 'A meal plan has 1,600 calories a day, and 480 of those calories come from fat. What percent of the calories come from fat?',
      answer: ['30%', 30],
      suffix: '%',
      hint: 'Which number is the whole day’s calories?',
      explain: '480 ÷ 1,600 = 0.30 = **30%**. Check: 10% of 1,600 is 160, and 3 × 160 = 480.'
    },
    {
      type: 'multi',
      skill: 'Find what percent a part is',
      stimulus: `A store logged 80 customer complaints last month.

| Complaint type | Number |
|---|---|
| Long wait | 28 |
| Price | 20 |
| Other | 32 |`,
      stem: 'Which statements are true? Select all that apply.',
      choices: ['Long-wait complaints were 35% of the total.', 'Price complaints were 20% of the total.', '“Other” complaints were 40% of the total.', 'Long-wait and price complaints together were 48% of the total.'],
      answer: [0, 2],
      hint: 'Divide each count by the total of 80.',
      why: ['Correct: 28 ÷ 80 = 0.35 = 35%.', '20 is the count, not the percent. 20 ÷ 80 = 25%.', 'Correct: 32 ÷ 80 = 0.40 = 40%.', '48 is the combined count. 48 ÷ 80 = 60%.'],
      explain: 'Divide each part by 80: long wait 28 ÷ 80 = **35%**, price 20 ÷ 80 = 25%, other 32 ÷ 80 = **40%**. Long wait and price together: 48 ÷ 80 = 60%. The percents add to 100%.'
    },
    {
      type: 'mc',
      skill: 'Find the whole from a part',
      stem: 'A clearance rack holds 36 jackets. That is 15% of all the jackets in the store. How many jackets does the store have?',
      choices: ['5.4', '41.4', '2,400', '240'],
      answer: 3,
      hint: 'Is 36 the part or the whole? The whole must be bigger than a 15% part.',
      why: ['That finds 15% of 36. Here 36 is the part, not the whole.', 'That adds 15% to 36. The rack is only a small share of all the jackets.', 'That divides by 0.015. Recheck the decimal for 15%.', 'Correct: 36 ÷ 0.15 = 240.'],
      explain: 'Whole = part ÷ percent = 36 ÷ 0.15 = **240 jackets**. Check: 15% of 240 = 0.15 × 240 = 36.'
    },
    {
      type: 'fill',
      skill: 'Find the whole from a part',
      stem: 'On Theo’s pay stub, $94.50 was withheld for taxes. That is 18% of his gross pay. What was his gross pay?',
      prefix: '$',
      answer: [525],
      hint: 'The $94.50 is the part. Divide by 18% written as a decimal.',
      explain: '94.50 ÷ 0.18 = **$525**. Check: 0.18 × 525 = 94.50.'
    },
    {
      type: 'dropdown',
      skill: 'Find the whole from a part',
      stem: 'A mechanic says the $84 charge for parts is 35% of the total repair bill. To find the total bill, compute 84 [[0]] [[1]], which equals [[2]].',
      blanks: [
        { options: ['×', '÷'], answer: 1 },
        { options: ['0.35', '35', '3.5'], answer: 0 },
        { options: ['$29.40', '$240', '$2.40'], answer: 1 }
      ],
      hint: 'You know the part and the percent. Undo the multiplication in part = percent × whole.',
      explain: 'Whole = part ÷ percent as a decimal: 84 **÷ 0.35** = **$240**. Check: 35% of $240 = 0.35 × 240 = $84. (84 × 0.35 = $29.40 would be 35% of the parts charge.)'
    }
  ]);

  P('m-percent-change', [
    {
      type: 'mc',
      skill: 'Choose the starting amount',
      stem: 'The price of gas rose from $3.20 to $3.68 per gallon. What was the percent increase?',
      choices: ['13%', '48%', '115%', '15%'],
      answer: 3,
      hint: 'Which price stood for 100% before the change?',
      why: ['That divides the change by the new price, $3.68. Divide by the starting price.', 'That treats the 48-cent change as a percent. Compare it with $3.20.', 'That compares the new price with the old one, including the original 100%.', 'Correct: 0.48 ÷ 3.20 = 0.15 = 15%.'],
      explain: 'Change = 3.68 − 3.20 = $0.48. Divide by the original: 0.48 ÷ 3.20 = 0.15 = **15% increase**. Check: 10% of $3.20 is $0.32 and 5% is $0.16; 0.32 + 0.16 = 0.48.'
    },
    {
      type: 'fill',
      skill: 'Choose the starting amount',
      stem: 'After new lighting was installed, a shop’s monthly electric bill dropped from $425 to $357. What was the percent decrease?',
      answer: ['16%', 16],
      suffix: '%',
      hint: 'Find the change, then divide by the bill before the new lighting.',
      explain: 'Change = 425 − 357 = $68. Divide by the original: 68 ÷ 425 = 0.16 = **16% decrease**.'
    },
    {
      type: 'mc',
      skill: 'Choose the starting amount',
      stem: 'A used car was worth $18,500. Three years later it was worth $11,840. By what percent did its value decrease?',
      choices: ['36%', '56.25%', '64%', '6,660%'],
      answer: 0,
      hint: 'Subtract to find the loss, then divide by the value at the start.',
      why: ['Correct: 6,660 ÷ 18,500 = 0.36 = 36%.', 'That divides the loss by the later value, $11,840.', 'That is the share of value the car kept, not the share it lost.', 'That treats the dollar loss as a percent.'],
      explain: 'Loss = 18,500 − 11,840 = $6,660. Divide by the original: 6,660 ÷ 18,500 = 0.36 = **36%**. Check: the car kept 64%, and 0.64 × 18,500 = 11,840.'
    },
    {
      type: 'mc',
      skill: 'Calculate a discount',
      stem: 'A $340 mattress is on sale for 35% off. What is the sale price?',
      choices: ['$119', '$221', '$305', '$459'],
      answer: 1,
      hint: 'What percent of the price do you still pay?',
      why: ['That is the discount, the amount taken off.', 'Correct: you pay 65%, and 0.65 × 340 = $221.', 'That subtracts $35, not 35%.', 'That adds 35%. A sale lowers the price.'],
      explain: 'You pay 100% − 35% = 65%. 0.65 × 340 = **$221**. Check: the discount is 0.35 × 340 = $119, and 340 − 119 = 221.'
    },
    {
      type: 'fill',
      skill: 'Calculate a discount',
      stem: 'After a 40% discount, a pair of work boots costs $57. What was the original price?',
      prefix: '$',
      answer: [95],
      hint: 'After 40% off, $57 is 60% of the original price.',
      explain: '0.60 × original = 57, so original = 57 ÷ 0.60 = **$95**. Check: 40% of $95 is $38, and 95 − 38 = 57. (Adding 40% of $57 would give $79.80, which is wrong because the 40% came from the original price.)'
    },
    {
      type: 'mc',
      skill: 'Calculate a tip',
      stem: 'A group’s restaurant bill is $86.40. They leave a 20% tip. What is the total they pay?',
      choices: ['$17.28', '$106.40', '$103.68', '$69.12'],
      answer: 2,
      hint: 'You pay 100% of the bill plus 20%.',
      why: ['That is the tip alone. The group still pays the bill.', 'That adds $20, not 20%.', 'Correct: 1.20 × 86.40 = $103.68.', 'That takes 20% off. A tip adds to the bill.'],
      explain: '100% + 20% = 120%. 1.20 × 86.40 = **$103.68**. Check: 10% is $8.64, so 20% is $17.28, and 86.40 + 17.28 = 103.68.'
    },
    {
      type: 'drag',
      skill: 'Calculate a tip',
      stem: 'Drag each price change to the one-step multiplier that applies it to the original price.',
      items: ['Add a 15% tip', 'Take 15% off', 'Mark up 40%', 'Take 60% off', 'Add 6% sales tax'],
      targets: [
        { label: '× 1.15', answer: [0] },
        { label: '× 0.85', answer: [1] },
        { label: '× 1.40', answer: [2] },
        { label: '× 0.40', answer: [3] },
        { label: '× 1.06', answer: [4] }
      ],
      hint: 'Increases keep 100% and add the rate. Discounts keep 100% minus the rate.',
      explain: 'Tips, markups and tax add to 100%: 115% = **1.15**, 140% = **1.40**, 106% = **1.06**. Discounts leave 100% minus the rate: 15% off leaves **0.85**, and 60% off leaves **0.40**.'
    },
    {
      type: 'mc',
      skill: 'Apply successive changes',
      stem: 'A $240 tool set is marked down 25%. Later the store raises the reduced price by 25%. What is the final price?',
      choices: ['$225', '$240', '$180', '$300'],
      answer: 0,
      hint: 'The 25% increase starts from the reduced price, not from $240.',
      why: ['Correct: 0.75 × 240 = $180, then 1.25 × 180 = $225.', 'Equal percent changes don’t cancel. The increase starts from a smaller price.', 'That is the reduced price before the increase.', 'That applies only the increase to the original $240.'],
      explain: 'Markdown: 0.75 × 240 = $180. Increase: 1.25 × 180 = **$225**. The 25% increase is only $45 because it is 25% of $180, while the markdown took off $60.'
    }
  ]);

  P('m-interest', [
    {
      type: 'mc',
      skill: 'Find simple interest',
      stem: 'Dev borrows $3,600 at 7.5% simple interest per year for 4 years. How much interest does he pay?',
      choices: ['$270', '$4,680', '$1,080', '$108,000'],
      answer: 2,
      hint: 'Write 7.5% as a decimal and multiply p × r × t.',
      why: ['That is one year of interest. The loan lasts 4 years.', 'That is the total repaid, principal plus interest.', 'Correct: 3,600 × 0.075 × 4 = $1,080.', 'That uses 7.5 instead of the decimal 0.075.'],
      explain: 'I = prt = 3,600 × 0.075 × 4 = **$1,080**. Check: one year is $270, and 4 × 270 = 1,080.'
    },
    {
      type: 'fill',
      skill: 'Find simple interest',
      stem: 'A $5,500 certificate of deposit earns $577.50 in simple interest over 3 years. What is the annual interest rate?',
      answer: ['3.5%', 3.5, 0.035],
      suffix: '%',
      hint: 'Divide the interest by (principal × time), then change the decimal to a percent.',
      explain: 'r = I ÷ (pt) = 577.50 ÷ (5,500 × 3) = 577.50 ÷ 16,500 = 0.035 = **3.5%**. Check: 5,500 × 0.035 × 3 = 577.50.'
    },
    {
      type: 'mc',
      skill: 'Find the total amount',
      stem: 'Luis invests $7,200 at 3.25% simple interest for 6 years. How much is in the account at the end?',
      choices: ['$1,404', '$7,434', '$147,600', '$8,604'],
      answer: 3,
      hint: 'Find the interest for all 6 years, then add the principal.',
      why: ['That is only the interest. His $7,200 is still in the account.', 'That adds just one year of interest ($234).', 'That uses 3.25 instead of 0.0325 for the rate.', 'Correct: interest is 7,200 × 0.0325 × 6 = $1,404, and 7,200 + 1,404 = $8,604.'],
      explain: 'I = 7,200 × 0.0325 × 6 = $1,404. Total = 7,200 + 1,404 = **$8,604**.'
    },
    {
      type: 'fill',
      skill: 'Find the total amount',
      stem: 'Kim takes a $950 furniture loan at 12% simple interest for 2 years. She repays the total in 24 equal monthly payments. How much is each payment, to the nearest cent?',
      prefix: '$',
      answer: [49.08],
      tol: 0.01,
      hint: 'Find the interest, add it to the loan, then share the total across 24 months.',
      explain: 'I = 950 × 0.12 × 2 = $228. Total = 950 + 228 = $1,178. Each payment: 1,178 ÷ 24 ≈ **$49.08**.'
    },
    {
      type: 'dropdown',
      skill: 'Find the total amount',
      stem: 'Rosa saves $2,000 at 5% simple interest for 3 years. Her ending balance is 2,000 [[0]] (2,000 × 0.05 × 3), which equals [[1]].',
      blanks: [
        { options: ['+', '×', '−'], answer: 0 },
        { options: ['$300', '$2,300', '$2,015'], answer: 1 }
      ],
      hint: 'The balance includes her own deposit and the interest it earned.',
      explain: 'Total = principal **+** interest. Interest = 2,000 × 0.05 × 3 = $300, so the balance is 2,000 + 300 = **$2,300**. ($300 is the interest alone.)'
    },
    {
      type: 'mc',
      skill: 'Write time in years',
      stem: 'How much simple interest does $4,800 earn at 4% per year for 10 months?',
      choices: ['$160', '$1,920', '$192', '$19.20'],
      answer: 0,
      hint: 'The rate is yearly. What part of a year is 10 months?',
      why: ['Correct: t = 10 ÷ 12, and 4,800 × 0.04 × (10 ÷ 12) = $160.', 'That uses t = 10, treating 10 months as 10 years.', 'That is a full year of interest. Ten months is less than a year.', 'That uses t = 0.1. A year has 12 months, not 100.'],
      explain: 't = 10 ÷ 12 = \\frac{5}{6} year. One year of interest is 4,800 × 0.04 = $192, so 10 months is 192 × \\frac{10}{12} = **$160**.'
    },
    {
      type: 'fill',
      skill: 'Write time in years',
      stem: 'A $2,600 loan at 9% simple interest per year ends up costing $175.50 in interest. How many **months** did the loan last?',
      answer: [9],
      suffix: 'months',
      hint: 'Find the time in years with t = I ÷ (pr), then change years to months.',
      explain: 'One year of interest is 2,600 × 0.09 = $234. t = 175.50 ÷ 234 = 0.75 year. 0.75 × 12 = **9 months**.'
    },
    {
      type: 'mc',
      skill: 'Write time in years',
      stimulus: `Four lenders offer a $6,000 loan with simple interest.

| Option | Annual rate | Length |
|---|---|---|
| A | 6% | 30 months |
| B | 4% | 3 years |
| C | 5% | 2 years 9 months |
| D | 7.2% | 24 months |`,
      stem: 'Which option charges the **least** interest?',
      choices: ['Option A', 'Option B', 'Option C', 'Option D'],
      answer: 1,
      hint: 'Write each length in years before using I = prt.',
      why: ['30 months is 2.5 years: 6,000 × 0.06 × 2.5 = $900, the most of the four.', 'Correct: 6,000 × 0.04 × 3 = $720, the least.', '2 years 9 months is 2.75 years: 6,000 × 0.05 × 2.75 = $825.', '24 months is 2 years: 6,000 × 0.072 × 2 = $864.'],
      explain: 'Write each time in years: A 2.5, B 3, C 2.75, D 2. Interest: A $900, **B $720**, C $825, D $864. Option B costs least even though its loan lasts the longest, because its rate is lowest.'
    }
  ]);
})();
