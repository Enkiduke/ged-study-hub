/* Extra practice · Social Studies Unit 5. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u5-geography.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------------- ss-geo ---------------- */
  P('ss-geo', [
    {
      type: 'mc',
      skill: 'Use latitude and longitude coordinates',
      stimulus: `**Practice map description (invented):** A map of the island nation of Corvana marks four towns on a grid.

| Town | Latitude | Longitude |
|---|---|---|
| Ash | 12° S | 140° E |
| Brill | 12° S | 155° E |
| Cove | 31° S | 140° E |
| Dell | 31° S | 155° E |`,
      stem: 'A nurse living in Ash wants to move somewhere with a **cooler climate** while keeping roughly the **same local sun time**. Which town best fits both goals?',
      choices: ['Brill', 'Cove', 'Dell', 'None of the towns, because all four are in the Southern Hemisphere'],
      answer: 1,
      hint: 'One goal depends on latitude and the other on longitude. Which town changes only one of them?',
      why: [
        'Brill shares Ash\'s latitude (similar climate) but sits 15° farther east, about an hour different in sun time.',
        'Correct: Cove shares Ash\'s longitude (140° E) but lies farther from the Equator (31° S), so it is cooler.',
        'Dell is cooler, but its longitude (155° E) puts it about an hour off from Ash.',
        'Being in the same hemisphere does not prevent a change in climate; distance from the Equator still varies.'
      ],
      explain: 'Climate follows **latitude** and sun time follows **longitude**. Cove keeps Ash\'s longitude of 140° E, so its clock time is about the same, while moving from 12° S to 31° S takes the nurse farther from the Equator into a cooler temperate latitude.'
    },
    {
      type: 'fill',
      skill: 'Use latitude and longitude coordinates',
      stimulus: 'Earth turns 360° in 24 hours, so local sun time changes by one hour for every 15° of longitude. **Port Ilse** sits at **30° E** longitude and **Port Marrow** sits at **75° W** longitude (both invented).',
      stem: 'About how many hours apart is local sun time in Port Ilse and Port Marrow?',
      answer: [7, '7 hours'],
      suffix: 'hours',
      hint: 'The two ports are on opposite sides of the Prime Meridian. How many degrees separate each one from 0°?',
      explain: 'Port Ilse is 30° east of the Prime Meridian and Port Marrow is 75° west of it, so the total separation is $30 + 75 = 105°$. Dividing by 15° per hour gives $105 \\div 15 = \\mathbf{7}$ hours. Subtracting (75 − 30 = 45°, or 3 hours) would be correct only if both ports were on the same side of 0°.'
    },
    {
      type: 'mc',
      skill: 'Analyze how landforms shape settlement',
      stimulus: `**Practice survey (invented): Three possible sites for a trading post**

| Site | Elevation | Coast and water | Land nearby |
|---|---:|---|---|
| Site 1 | 6 m | Deep bay sheltered by a peninsula; a navigable river enters the bay | Wide, flat farmland plain |
| Site 2 | 120 m | Cliffs drop straight to the sea; no landing beach | Rocky plateau with thin soil |
| Site 3 | 1 m | Open beach facing the ocean; no shelter from storms | Salt marsh and swamp |`,
      stem: 'Which statement best explains why Site 1 is the most likely to grow into a large port city?',
      choices: [
        'It sits at the highest elevation, so ships can see it from far away.',
        'It is closest to the open ocean, so storms bring extra rainfall for crops.',
        'Its low elevation guarantees it will never experience flooding.',
        'Its sheltered harbor and inland river ease shipping, and its plain can feed many residents.'
      ],
      answer: 3,
      hint: 'Look for the combination of safe shipping, inland access and food supply.',
      why: [
        'Site 2, not Site 1, has the highest elevation, and its cliffs make landing cargo difficult.',
        'Exposure to open-ocean storms is a hazard, and Site 3 is the exposed site.',
        'Low coastal land is more likely to flood, not less.',
        'Correct: a sheltered bay, a river route inland and nearby farmland combine the advantages that attract trade and settlement.'
      ],
      explain: 'Ports grow where ships can anchor safely, where goods can move inland cheaply by river, and where nearby land can feed workers. Site 1 has all three. Site 2 lacks a landing, and Site 3 is exposed to storms and surrounded by swamp.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze how landforms shape settlement',
      stimulus: 'Practice regional profile (invented): Moist winds blow inland from the ocean and rise over the Tarn Mountains. The western (ocean-facing) slopes receive about **2,000 mm** of rain a year and are covered with dairy farms and forest. The eastern valley beyond the range receives about **250 mm** a year. Nearly all of its towns sit in a narrow strip beside the Kesh River, where farmers irrigate orchards.',
      stem: 'Most towns in the eastern valley are located [[0]] because the mountains [[1]].',
      blanks: [
        { options: ['beside the river', 'on the highest peaks', 'as far from water as possible'], answer: 0 },
        { options: ['make moist air drop its rain on the western side, leaving the east dry', 'move the eastern valley closer to the Equator', 'put the eastern valley in a different time zone'], answer: 0 }
      ],
      hint: 'Compare the rainfall on each side of the range, then ask what eastern farmers need most.',
      explain: 'Air rising over the range cools and drops most of its moisture on the windward (western) slopes. The eastern side lies in a dry **rain shadow**, so settlement clusters **beside the river**, the one dependable water source for drinking and irrigation.'
    },
    {
      type: 'drag',
      skill: 'Classify regions and culture hearths',
      stem: 'Drag each example to the type of **region** it best represents.',
      items: [
        'Counties where more than half of residents speak French at home',
        'The 5-mile delivery zone around one pizza shop',
        'What many people call "the Deep South"',
        'Places where average yearly rainfall is under 10 inches',
        'The area reached by one city radio station\'s broadcast signal'
      ],
      targets: [
        { label: 'Formal region', answer: [0, 3] },
        { label: 'Functional region', answer: [1, 4] },
        { label: 'Perceptual region', answer: [2] }
      ],
      hint: 'Is the area defined by a measurable shared trait, by connections to one center, or by people\'s shared image of it?',
      explain: 'A French-speaking majority and rainfall under 10 inches are measurable traits, so they define **formal** regions. A delivery zone and a broadcast area are organized around one central point, so they are **functional**. "The Deep South" has no agreed boundary and rests on shared ideas and identity, so it is **perceptual**.'
    },
    {
      type: 'mc',
      skill: 'Classify regions and culture hearths',
      stimulus: `**Practice archaeology report (invented):** Researchers dated the oldest painted pottery with a distinctive spiral design at several sites.

| Site | Distance from Tolan River valley | Oldest spiral pottery found |
|---|---:|---|
| Tolan valley village | 0 km | about 5200 B.C.E. |
| Hill settlement | 150 km | about 4600 B.C.E. |
| Coastal town | 400 km | about 3900 B.C.E. |`,
      stem: 'Which conclusion is best supported by the report?',
      choices: [
        'The Tolan valley was likely a culture hearth from which the style spread outward.',
        'The pottery style most likely began at the coastal town and spread inland.',
        'All three sites invented the style at the same moment, without any contact.',
        'The Tolan valley is a perceptual region because people disagree about its borders.'
      ],
      answer: 0,
      hint: 'Remember that B.C.E. dates with larger numbers are older. Where does the style appear first?',
      why: [
        'Correct: the style appears earliest in the valley and later at sites farther away, a pattern of diffusion from a hearth.',
        'The coastal town has the latest date (3900 B.C.E.), so the style arrived there last.',
        'The dates differ by more than a thousand years, so the style did not appear everywhere at once.',
        'The report says nothing about disputed borders or popular images of the valley.'
      ],
      explain: 'In B.C.E. dates, 5200 is older than 4600, which is older than 3900. The style appears first in the Tolan valley and reaches sites later the farther away they are. That pattern of an early center with outward spread fits a **culture hearth** and **diffusion**.'
    },
    {
      type: 'mc',
      skill: 'Select and interpret map types',
      stimulus: 'Practice map description (invented): A map of Lark Province shades each county by **population density** using this legend: white = fewer than 10 people per square mile; light orange = 10–99; dark orange = 100–499; red = 500 or more. The red and dark-orange counties form a narrow band along the Lark River. The large northern highland counties are white.',
      stem: 'Which conclusion is best supported by the map?',
      choices: [
        'The highland counties have the most people because they cover the most land.',
        'The map shows that the highlands are the highest elevation in the province.',
        'People are concentrated along the river, while the highlands are thinly settled.',
        'Every river county has a larger total population than every highland county.'
      ],
      answer: 2,
      hint: 'Density measures people per square mile, not total land area or total people.',
      why: [
        'White means fewer than 10 people per square mile; a large area does not mean a large population.',
        'A density map does not show elevation; a topographic map would.',
        'Correct: dark shading along the river shows many people per square mile there, and white shading shows few in the highlands.',
        'Density alone cannot prove total population, because a small dense county could still have fewer people than a huge sparse one.'
      ],
      explain: 'This is a thematic **population density** map. Darker colors mean more people per square mile, so settlement is concentrated along the Lark River. The map does not show elevation, and it cannot rank counties by total population without their areas.'
    },
    {
      type: 'multi',
      skill: 'Select and interpret map types',
      stem: 'A city planner has five questions. Which ones can a **topographic map** help answer?',
      choices: [
        'Which hillside streets are too steep for a new bike lane',
        'Which neighborhoods have the highest median household income',
        'Whether a proposed reservoir site sits in a valley below surrounding ridges',
        'What time it is right now in the city\'s sister city overseas',
        'Where the 300-foot elevation contour crosses the city park'
      ],
      answer: [0, 2, 4],
      hint: 'A topographic map shows the shape and height of the land with contour lines.',
      why: [
        'Correct: closely spaced contour lines reveal steep slopes.',
        'Income is a human statistic; it belongs on a thematic economic map.',
        'Correct: contour lines show where land is lower than surrounding ridges.',
        'Clock time comes from a time-zone map based on longitude.',
        'Correct: elevation contours are exactly what a topographic map draws.'
      ],
      explain: 'A **topographic map** uses contour lines to show elevation and slope, so it answers questions about steep streets, valleys and specific elevation lines. Income needs an economic thematic map, and clock time needs a time-zone map.'
    }
  ]);

  /* ---------------- ss-environment ---------------- */
  P('ss-environment', [
    {
      type: 'fill',
      skill: 'Compare renewable and nonrenewable resources',
      stimulus: 'Practice energy report (invented): The Brennick Basin holds **840 million barrels** of proven oil reserves. Wells in the basin currently produce **35 million barrels per year**.',
      stem: 'If production stays at the current rate and no new reserves are found, for about how many years will the basin\'s proven reserves last?',
      answer: [24, '24 years'],
      suffix: 'years',
      hint: 'Divide the fixed stock by the amount used each year.',
      explain: 'Oil is **nonrenewable**: the basin holds a fixed stock that is not refilled on a human timescale. Dividing the stock by yearly use gives $840 \\div 35 = \\mathbf{24}$ years.'
    },
    {
      type: 'mc',
      skill: 'Compare renewable and nonrenewable resources',
      stimulus: `**Practice forestry proposal (invented): Fern County timber plans**

| Plan | Share of forest cut each year | Share regrown each year by replanting and natural growth |
|---|---:|---:|
| Plan A | 4% | 3% |
| Plan B | 2% | 3% |`,
      stem: 'Which plan treats the forest as a **sustainable** renewable resource, and why?',
      choices: [
        'Plan A, because cutting more timber each year supports more logging jobs.',
        'Both plans, because timber is renewable no matter how fast it is cut.',
        'Plan B, because it harvests less each year than the forest regrows.',
        'Neither plan, because timber is a nonrenewable resource like coal.'
      ],
      answer: 2,
      hint: 'Compare the harvest rate with the regrowth rate in each row.',
      why: [
        'Jobs do not make a plan sustainable; Plan A cuts 4% while only 3% regrows, so the forest shrinks.',
        'A renewable resource can still be used up if harvest outpaces regrowth, as in Plan A.',
        'Correct: in Plan B the forest gains more each year (3%) than is cut (2%).',
        'Trees regrow within decades, so a managed forest is renewable.'
      ],
      explain: 'A renewable resource stays renewable only when use does not exceed replacement. Plan A cuts 4% and regrows 3%, losing about 1% of the forest a year. Plan B cuts 2% and regrows 3%, so the forest can last indefinitely.'
    },
    {
      type: 'multi',
      skill: 'Analyze environmental degradation causes',
      stimulus: 'Practice environmental study (invented): The surface area of **Lake Sarn** fell by about **60%** between 1970 and 2020. Over the same period, average rainfall in the basin fell about **10%**. Upstream farms diverted water from two rivers that feed the lake, and irrigated cotton acreage tripled. Researchers estimate that the river diversions account for most of the lost water.',
      stem: 'Which statements are supported by the study?',
      choices: [
        'Human diversion of river water contributed to the lake\'s shrinking.',
        'Lower rainfall played some role in the lake\'s decline.',
        'The lake shrank only because of drought.',
        'Expanding irrigated cotton had no connection to the lake\'s water level.'
      ],
      answer: [0, 1],
      hint: 'The study names more than one cause. Which causes does it name, and does it rank them?',
      why: [
        'Correct: researchers attribute most of the water loss to the diversions.',
        'Correct: rainfall fell about 10%, so drought was a smaller contributing factor.',
        'This ignores the diversions, which the study calls the main cause.',
        'The diverted water went to irrigate the expanding cotton fields, so the two are directly linked.'
      ],
      explain: 'The study describes a **combined** cause: somewhat lower rainfall plus large river diversions for irrigation, with the diversions doing most of the damage. Blaming drought alone, or denying the role of irrigation, contradicts the evidence.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze environmental degradation causes',
      stimulus: 'Practice city report (invented): Over twenty years, the town of Millbrook paved about **40%** of the land in the Clear Creek watershed for parking lots, roads and rooftops. Clear Creek now rises much faster after storms, and two downtown streets flood several times a year.',
      stem: 'Paving replaced soil and plants that [[0]] with hard surfaces that [[1]], so storm water reaches the creek faster.',
      blanks: [
        { options: ['reflect heat back to space', 'soak up rainwater', 'produce natural gas'], answer: 1 },
        { options: ['shed water quickly into drains and streams', 'store water underground for years', 'lower the creek\'s latitude'], answer: 0 }
      ],
      hint: 'Think about what happens to rain that falls on a lawn compared with rain that falls on a parking lot.',
      explain: 'Soil and plants **soak up rainwater** and release it slowly. Pavement and roofs **shed water quickly into drains and streams**, so more water reaches Clear Creek at once and flash flooding increases. This is a human land-use cause of environmental damage.'
    },
    {
      type: 'mc',
      skill: 'Interpret environmental trend data',
      stimulus: `**Practice monitoring data (invented): Live coral cover on Halden Reef**

| Year | 2000 | 2004 | 2008 | 2012 | 2016 | 2020 | 2024 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Coral cover (% of seafloor) | 48 | 44 | 39 | 41 | 30 | 27 | 24 |`,
      stem: 'Which conclusion is best supported by the data?',
      choices: [
        'Coral cover fell by half from 2000 to 2024, despite a brief rise from 2008 to 2012.',
        'The reef recovered after 2008, as shown by the rise to 41%.',
        'The steepest four-year decline happened between 2000 and 2004.',
        'Coral cover stayed roughly stable over the 24 years.'
      ],
      answer: 0,
      hint: 'Compare the first and last values, then check each four-year change.',
      why: [
        'Correct: cover fell from 48% to 24%, which is half, and the 2012 rise was temporary.',
        'The 2012 rise was followed by a drop to 30% and further declines, so it was not a recovery.',
        'That drop was 4 points; the steepest was 2012 to 2016, an 11-point drop.',
        'A fall from 48% to 24% is a large decline, not stability.'
      ],
      explain: 'Over the full record, coral cover fell from **48% to 24%**, half its 2000 level. The 2008–2012 rise (39% to 41%) was a short bump, and the next interval (41% to 30%) was the steepest drop. Reading the whole series prevents mistaking a bump for a reversal.'
    },
    {
      type: 'fill',
      skill: 'Interpret environmental trend data',
      stimulus: `**Practice air-quality record (invented): Average fine-particle pollution in Dunmore City**

| Year | 2010 | 2015 | 2020 | 2025 |
|---|---:|---:|---:|---:|
| Micrograms per cubic meter | 40 | 33 | 29 | 26 |`,
      stem: 'By what **percent** did Dunmore City\'s average fine-particle pollution decrease from 2010 to 2025?',
      answer: [35, '35%'],
      suffix: '%',
      hint: 'Find the amount of the decrease, then divide by the starting value.',
      explain: 'The decrease was $40 - 26 = 14$ micrograms per cubic meter. Dividing by the 2010 starting value gives $14 \\div 40 = 0.35 = \\mathbf{35\\%}$. Dividing by the ending value (14 ÷ 26) is a common mistake.'
    },
    {
      type: 'mc',
      skill: 'Evaluate transboundary resource conflicts',
      stimulus: 'Practice fisheries brief (invented): A single tuna population lives in the Gulf of Maren. The fish spawn in **Country P\'s** coastal waters and spend their adult years in **Country Q\'s** waters. Country P cut its own tuna catch by half in 2018. Since then, Country Q\'s fishing fleet has doubled, and the total tuna population has kept falling.',
      stem: 'Which policy is most likely to stabilize the tuna population?',
      choices: [
        'Country P cuts its own catch even further while Country Q makes no changes.',
        'Country Q builds additional fishing ports to process its larger catch.',
        'Each country sets separate rules without sharing any catch data.',
        'Both countries agree to a joint catch limit that each enforces in its waters.'
      ],
      answer: 3,
      hint: 'The fish move between two countries. What happens when only one of them limits fishing?',
      why: [
        'Country P already cut its catch and the population still fell, because Q\'s fleet kept growing.',
        'More ports would increase fishing pressure, not reduce it.',
        'Separate rules without shared data are what allowed the decline to continue.',
        'Correct: a shared stock needs a shared limit, so one country\'s restraint is not undone by the other\'s fleet.'
      ],
      explain: 'The tuna are a **transboundary resource**: they cross from P\'s waters to Q\'s. Country P\'s solo cuts failed because Q\'s catch rose. Only a **joint agreement** covering the whole population can keep total catch below what the stock can replace.'
    },
    {
      type: 'mc',
      skill: 'Evaluate transboundary resource conflicts',
      stimulus: 'Practice news summary (invented): **Country V** says that a dam built upstream in **Country U** in 2021 has caused water shortages for V\'s farms. Country U says the shortages are caused by drought.',
      stem: 'Which evidence would **best** help an international panel judge Country V\'s claim?',
      choices: [
        'A speech by Country V\'s farm minister describing farmers\' hardships',
        'Border river-flow records before and after 2021, compared with rainfall for those years',
        'Photographs showing how tall and modern the new dam is',
        'A poll showing that most people in Country V oppose the dam'
      ],
      answer: 1,
      hint: 'Which source could separate the dam\'s effect from the effect of weather?',
      why: [
        'A minister\'s speech shows one side\'s view but measures nothing about the river.',
        'Correct: comparing flow before and after the dam, with rainfall as a control, tests whether the dam or the drought reduced the water.',
        'A dam\'s size does not show how much water it actually holds back.',
        'Public opinion shows attitudes, not the cause of the shortage.'
      ],
      explain: 'The dispute is about **cause**. Border flow data from before and after 2021, checked against rainfall, can show whether flow dropped more than the weather alone would explain. Speeches, photos and polls cannot settle that question.'
    }
  ]);

  /* ---------------- ss-population ---------------- */
  P('ss-population', [
    {
      type: 'mc',
      skill: 'Classify push and pull migration factors',
      stimulus: 'Practice oral history (invented): "Our village well ran dry three summers in a row, and the clinic closed when the only nurse retired. Then my cousin in Porto Vale wrote that the hospital there was training nurse aides and that rents were cheap near the bus line. We left that spring."',
      stem: 'Which detail is a **push factor** in this family\'s decision?',
      choices: [
        'The hospital in Porto Vale was training nurse aides.',
        'Rents in Porto Vale were cheap near the bus line.',
        'A cousin already lived in Porto Vale and shared information.',
        'The village clinic closed when its only nurse retired.'
      ],
      answer: 3,
      hint: 'A push factor is a problem at the place people leave, not an attraction at the destination.',
      why: [
        'Job training in the destination city attracts migrants, so it is a pull factor.',
        'Affordable housing at the destination is a pull factor.',
        'A family contact at the destination makes moving easier, which pulls people toward it.',
        'Correct: losing health care in the home village is a hardship that drives people away.'
      ],
      explain: 'The dry well and the closed clinic are problems in the **home village**, so they are **push factors**. The training program, cheap rent and the cousin\'s help are attractions in **Porto Vale**, so they are **pull factors**.'
    },
    {
      type: 'drag',
      skill: 'Classify push and pull migration factors',
      stem: 'Drag each factor into **Push factor** or **Pull factor**.',
      items: [
        'Civil war fighting near the family\'s farm',
        'A university scholarship offered in another country',
        'Wildfires destroying the town\'s only sawmill',
        'A neighborhood abroad where many people speak the family\'s language',
        'The government jailing journalists who criticize officials',
        'A higher minimum wage in the destination city'
      ],
      targets: [
        { label: 'Push factor', answer: [0, 2, 4] },
        { label: 'Pull factor', answer: [1, 3, 5] }
      ],
      hint: 'Ask whether each factor is a problem at home or an attraction somewhere else.',
      explain: 'War, the loss of the main employer and political persecution are hardships at home that **push** people out. A scholarship, a familiar-language community and higher wages are attractions that **pull** people toward a new place.'
    },
    {
      type: 'mc',
      skill: 'Compare internal and forced migration',
      stimulus: `**Practice case files (invented)**

1. An engineer moves from Nation A to Nation B for a higher-paying job.
2. A family flees gang violence in their province and shelters in their own country's capital.
3. A journalist threatened with prison crosses into a neighboring country and asks for asylum.
4. A retired teacher moves from the cold north of her country to its warm south.`,
      stem: 'Which person is best classified as a **refugee**?',
      choices: ['The engineer in case 1', 'The family in case 2', 'The journalist in case 3', 'The retired teacher in case 4'],
      answer: 2,
      hint: 'A refugee must meet two conditions. Which person was forced to leave and also crossed an international border?',
      why: [
        'The engineer crossed a border but moved voluntarily for work, so this is voluntary international migration.',
        'The family was forced to flee but stayed inside its own country, so its members are internally displaced persons.',
        'Correct: the journalist fled persecution and crossed an international border to seek protection.',
        'The teacher moved by choice within her own country, which is voluntary internal migration.'
      ],
      explain: 'A **refugee** is forced to flee **and** crosses an international border. Case 2 is forced but internal (IDPs). Cases 1 and 4 are voluntary moves, one international and one internal.'
    },
    {
      type: 'fill',
      skill: 'Compare internal and forced migration',
      stimulus: `**Practice humanitarian data (invented): People displaced by conflict in Nation T**

| Group | Number of people |
|---|---:|
| Displaced but still inside Nation T | 1,200,000 |
| Crossed into neighboring countries | 300,000 |`,
      stem: 'What **percent** of all the displaced people from Nation T are **refugees**?',
      answer: [20, '20%'],
      suffix: '%',
      hint: 'First find the total number displaced, then decide which group counts as refugees.',
      explain: 'Refugees are the people who crossed an international border: 300,000. Total displaced is $1{,}200{,}000 + 300{,}000 = 1{,}500{,}000$. So $300{,}000 \\div 1{,}500{,}000 = 0.20 = \\mathbf{20\\%}$. Dividing 300,000 by 1,200,000 (25%) leaves the refugees out of the total.'
    },
    {
      type: 'mc',
      skill: 'Interpret population pyramids and growth',
      stimulus: `**Practice population pyramid in table form (invented): Republic of Zana, 2025**

| Age group | Share of population |
|---|---:|
| 60 and older | 5% |
| 45–59 | 9% |
| 30–44 | 17% |
| 15–29 | 28% |
| 0–14 | 41% |

On a pyramid, these values make a very wide base that narrows sharply toward the top.`,
      stem: 'Which prediction about Zana over the next 20 years is best supported?',
      choices: [
        'Demand for schools, housing and first jobs will rise as the large young groups grow up.',
        'Zana will face a shortage of children starting school.',
        'Paying pensions for retirees will be Zana\'s largest budget pressure.',
        'Zana\'s total population will probably begin shrinking soon.'
      ],
      answer: 0,
      hint: 'Find the largest age groups, then imagine them 20 years older.',
      why: [
        'Correct: 69% of residents are under 30, so many will need schooling, homes and work in the coming decades.',
        'The 0–14 group is the largest (41%), so there are many children, not too few.',
        'Only 5% of residents are 60 or older, so retirees are a small group.',
        'A wide base means many future parents, which points to continued growth.'
      ],
      explain: 'A wide-based pyramid shows **rapid growth**. With 41% under 15 and 28% aged 15–29, Zana will need more classrooms, housing and jobs as these groups age. A large young population also means many future parents, so growth is likely to continue.'
    },
    {
      type: 'fill',
      skill: 'Interpret population pyramids and growth',
      stimulus: 'Practice census summary (invented): The nation of Orvel has **2,000,000** residents. Its birth rate is **24 births per 1,000 people** per year, and its death rate is **9 deaths per 1,000 people** per year. Assume no one moves in or out.',
      stem: 'By about how many people will Orvel\'s population grow in one year?',
      answer: [30000, '30,000', '30000 people', '30,000 people'],
      suffix: 'people',
      hint: 'Subtract the death rate from the birth rate, then apply that rate to the whole population.',
      explain: 'The natural increase rate is $24 - 9 = 15$ per 1,000 people. Orvel has $2{,}000{,}000 \\div 1{,}000 = 2{,}000$ groups of 1,000, so growth is $15 \\times 2{,}000 = \\mathbf{30{,}000}$ people in one year.'
    },
    {
      type: 'mc',
      skill: 'Analyze cultural diffusion and diaspora',
      stimulus: `**Practice community profile (invented): Teluan families in Ridgeport**

Teluan families arrived in Ridgeport in the 1980s. Today:

1. A Teluan-language newspaper is printed weekly and mailed to Teluan families in five countries.
2. Most third-generation Teluans speak only English with friends and coworkers.
3. Teluan grilled flatbread is now sold at the city's baseball stadium.
4. The community raises money each year to rebuild schools in its home region.`,
      stem: 'Which detail is the best evidence of **assimilation**?',
      choices: ['Detail 1', 'Detail 2', 'Detail 3', 'Detail 4'],
      answer: 1,
      hint: 'Assimilation describes newcomers adopting the customs or language of the surrounding society.',
      why: [
        'A newspaper linking Teluans across five countries shows a diaspora keeping its ties.',
        'Correct: third-generation Teluans have adopted the host society\'s language for daily life.',
        'Teluan food spreading to the wider city is cultural diffusion, moving outward from the newcomers.',
        'Supporting the home region shows diaspora ties to the homeland.'
      ],
      explain: '**Assimilation** runs from the host society to the newcomers, as when later generations adopt the local language (detail 2). Detail 3 runs the other way, Teluan food spreading to the city (**cultural diffusion**). Details 1 and 4 show a **diaspora** keeping ties to its homeland and to Teluans elsewhere.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze cultural diffusion and diaspora',
      stimulus: 'Historical summary: Over several centuries, Chinese merchants and laborers settled in port cities across Southeast Asia. Many of these communities kept family-clan associations, temples and festivals tied to their home regions in China while trading with home ports. Over time, neighbors of other backgrounds in cities such as Singapore and Penang began joining Lunar New Year celebrations and eating dishes introduced by Chinese cooks.',
      stem: 'These overseas Chinese communities form a [[0]], and neighbors of other backgrounds adopting the holiday and dishes is an example of [[1]].',
      blanks: [
        { options: ['functional region', 'diaspora', 'refugee camp'], answer: 1 },
        { options: ['assimilation of the newcomers', 'desertification', 'cultural diffusion'], answer: 2 }
      ],
      hint: 'Who keeps ties to a homeland, and in which direction are the customs spreading?',
      explain: 'Communities living outside their ancestral homeland while keeping shared cultural ties form a **diaspora**. When people outside that group adopt its holidays and foods, the customs are spreading outward, which is **cultural diffusion**, not the newcomers\' assimilation.'
    }
  ]);

  /* ---------------- ss-civilizations ---------------- */
  P('ss-civilizations', [
    {
      type: 'mc',
      skill: 'Trace agricultural surplus to river civilizations',
      stimulus: `**Practice excavation summary (invented): Three layers at a river-valley site**

| Layer | Main finds |
|---|---|
| Top (newest) | Town wall, large granary, clay tablets recording stored grain, potters' and metalworkers' workshops |
| Middle | Mud-brick houses, grinding stones, storage pits holding barley |
| Bottom (oldest) | Seasonal campsite, stone spear points, seeds from wild plants |`,
      stem: 'Which explanation best fits the order of the finds?',
      choices: [
        'Writing came first, which taught people how to plant barley.',
        'Town walls forced hunters to switch to farming before houses were built.',
        'Settled farming produced stored surpluses, which supported crafts and record keeping.',
        'The community abandoned farming and returned to hunting in the top layer.'
      ],
      answer: 2,
      hint: 'Read the layers from the bottom up and notice when food storage appears.',
      why: [
        'The clay tablets appear only in the top layer, after farming and storage were established.',
        'The walls are in the newest layer, while houses and farming already appear in the middle layer.',
        'Correct: hunting gives way to farming and storage pits, and then to a granary, specialized workshops and grain records.',
        'The top layer has a granary, a sign of more farming, not less.'
      ],
      explain: 'The sequence runs from hunting and gathering, to settled farming with stored barley, to a walled town with a granary, specialized craft workers and written grain records. An **agricultural surplus** freed some people from farming and created a need to track stored food.'
    },
    {
      type: 'fill',
      skill: 'Trace agricultural surplus to river civilizations',
      stimulus: 'Historical timeline note: Upper and Lower Egypt along the **Nile River** were united under one ruler around **3100 B.C.E.** The Great Pyramid of Giza was built around **2560 B.C.E.**',
      stem: 'About how many years passed between Egypt\'s unification and the building of the Great Pyramid?',
      answer: [540, '540 years'],
      suffix: 'years',
      hint: 'Both dates are B.C.E., so the larger number is the earlier date.',
      explain: 'B.C.E. years count down toward year 1, so 3100 B.C.E. came first. Subtract: $3{,}100 - 2{,}560 = \\mathbf{540}$ years. A united state fed by Nile harvests could organize the labor and food needed for such a large project.'
    },
    {
      type: 'mc',
      skill: 'Compare classical and Americas civilizations',
      stimulus: 'Historical comparison: The **Roman Empire** built a vast network of stone roads linking Rome to distant provinces, with stations where official messengers could change horses. The **Inca Empire** built thousands of kilometers of roads across the Andes, with rest houses where relay runners called *chasquis* passed messages to the next runner.',
      stem: 'What shared purpose do these two road systems most clearly illustrate?',
      choices: [
        'Moving officials, soldiers and messages quickly helped each state rule a large territory.',
        'Both empires used their roads mainly to trade directly with each other.',
        'Both road systems were designed for wheeled carts pulled by horses.',
        'Both empires built roads so that citizens could gather and vote directly on laws.'
      ],
      answer: 0,
      hint: 'Ask what a large empire needs in order to govern distant regions.',
      why: [
        'Correct: fast communication and troop movement let both governments manage far-flung provinces.',
        'Rome and the Inca never had contact; an ocean and many centuries separated them.',
        'The Inca had no horses and used runners and llamas, not wheeled carts.',
        'Neither empire was a direct democracy; the roads served rulers and officials.'
      ],
      explain: 'Both empires governed huge territories, and their road networks let messages, officials and armies move quickly. The methods differed (Roman horses, Inca runners), but the political purpose of **holding a large empire together** was the same.'
    },
    {
      type: 'drag',
      skill: 'Compare classical and Americas civilizations',
      stem: 'Drag each feature to the Americas civilization it matches.',
      items: [
        'Calendars that tracked Venus and eclipses, recorded in carved glyphs',
        'An island capital in Lake Texcoco linked to the shore by causeways',
        'Relay runners carrying messages along mountain roads',
        'Freeze-dried potatoes stored in hillside warehouses',
        'Tribute collected from conquered city-states in central Mexico',
        'Rival independent city-states such as Tikal and Calakmul'
      ],
      targets: [
        { label: 'Maya', answer: [0, 5] },
        { label: 'Aztec', answer: [1, 4] },
        { label: 'Inca', answer: [2, 3] }
      ],
      hint: 'Match lowland city-states and glyph writing, a lake-island capital, and Andes mountain features.',
      explain: 'The **Maya** built rival city-states such as Tikal and Calakmul and recorded astronomy in glyphs. The **Aztec** ruled from island Tenochtitlan in Lake Texcoco and collected tribute from conquered peoples. The **Inca** used *chasqui* runners on Andean roads and stored freeze-dried potatoes in mountain warehouses.'
    },
    {
      type: 'mc',
      skill: 'Connect Middle Ages to global exploration',
      stimulus: 'Historical summary: In the 1400s, pepper, cinnamon and other Asian spices reached Europe overland and through the eastern Mediterranean, passing through many traders who each added to the price. After the Ottoman Empire captured Constantinople in **1453**, it controlled key routes between Europe and Asia. Portuguese sailors pushed steadily down the coast of West Africa, and in **1498** Vasco da Gama reached India by sailing around the southern tip of Africa.',
      stem: 'Which motive best explains Portugal\'s voyages as described in the summary?',
      choices: [
        'Portugal wanted to restore the feudal manor system in India.',
        'Portugal hoped to find farmland for settlers along the Arctic coast.',
        'Portugal wanted to deliver printed Reformation pamphlets to Ottoman cities.',
        'Portugal sought a sea route to Asian spices that avoided middlemen and Ottoman routes.'
      ],
      answer: 3,
      hint: 'Focus on what made spices expensive and what da Gama\'s route went around.',
      why: [
        'Feudalism was a European land-and-loyalty system, and the summary describes a trade goal.',
        'The voyages went south around Africa toward India, not north to the Arctic.',
        'The summary is about the spice trade, and Portugal remained a Catholic kingdom.',
        'Correct: a direct sea route cut out costly overland traders and bypassed routes the Ottomans controlled.'
      ],
      explain: 'Each trader on the overland routes raised the price of spices, and Ottoman control of key routes after 1453 added pressure. An **all-water route around Africa** let Portugal buy spices directly in Asia, one of the main motives behind the **Age of Exploration**.'
    },
    {
      type: 'dropdown',
      skill: 'Connect Middle Ages to global exploration',
      stem: 'Under medieval European feudalism, a king granted land to nobles in return for [[0]], while peasants called [[1]] farmed the land in exchange for protection.',
      blanks: [
        { options: ['votes in an elected assembly', 'military service and loyalty', 'shipments of American silver'], answer: 1 },
        { options: ['serfs', 'consuls', 'scribes'], answer: 0 }
      ],
      hint: 'Feudalism traded land for protection at each level of society.',
      explain: 'Kings gave nobles land in exchange for **military service and loyalty**, and **serfs** worked the nobles\' estates in exchange for protection. Consuls were elected Roman officials, and American silver arrived in Europe only after the voyages of the 1500s.'
    },
    {
      type: 'multi',
      skill: 'Distinguish political and industrial revolutions',
      stem: 'Which developments were part of the **Industrial Revolution**?',
      choices: [
        'Spinning machines and power looms moved textile work from homes into factories.',
        'American colonists declared independence from Great Britain in 1776.',
        'Coal-fired steam engines powered pumps, mills and locomotives.',
        'France\'s Third Estate declared itself a National Assembly in 1789.',
        'Factory cities such as Manchester, England, grew rapidly.'
      ],
      answer: [0, 2, 4],
      hint: 'Sort each development: did it change how goods were made and moved, or who held government power?',
      why: [
        'Correct: mechanized textile production is a core change of the Industrial Revolution.',
        'Declaring independence changed who governed the colonies, which makes it part of a political revolution.',
        'Correct: steam power is the defining energy technology of the Industrial Revolution.',
        'Forming a National Assembly challenged royal power, a step in the French political revolution.',
        'Correct: factory jobs drew workers into fast-growing industrial cities.'
      ],
      explain: 'The **Industrial Revolution** changed production, energy and work: textile machines, steam engines and booming factory cities. The 1776 Declaration and France\'s 1789 National Assembly changed **who held political power**, so they belong to political revolutions.'
    },
    {
      type: 'mc',
      skill: 'Distinguish political and industrial revolutions',
      stimulus: 'Excerpt from the list of grievances against King George III in the **Declaration of Independence** (1776): *"For imposing Taxes on us without our Consent"*',
      stem: 'A student says this grievance is evidence of the **Industrial Revolution** because it is about money. Why is that classification wrong?',
      choices: [
        'The grievance concerns new steam-powered factories in the colonies.',
        'It disputes who has the authority to tax, which is a question of political power.',
        'The grievance asks the king to restore feudal dues paid by serfs.',
        'The Industrial Revolution began in France in 1789, after the Declaration.'
      ],
      answer: 1,
      hint: 'Ask what the colonists are objecting to: a new way of producing goods, or who may make laws and taxes.',
      why: [
        'The excerpt mentions taxes and consent, not factories or machines.',
        'Correct: objecting to taxation without consent challenges the government\'s authority, the core issue of a political revolution.',
        'The colonists wanted less royal authority over them, not a return to feudal obligations.',
        'The Industrial Revolution began in Britain in the late 1700s; 1789 marks the French political revolution.'
      ],
      explain: 'Money is involved, but the complaint is about **consent and authority**: who may lawfully tax the colonists. That makes it a **political** grievance tied to the American Revolution. The Industrial Revolution concerns changes in technology, energy and production.'
    }
  ]);
})();
