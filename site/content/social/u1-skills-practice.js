/* Extra practice · Social Studies Unit 1. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u1-skills.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------------- Lesson 1: ss-sources ---------------- */
  P('ss-sources', [
    {
      type: 'mc',
      skill: 'Distinguish primary and secondary sources',
      stimulus: 'A student is researching what delegates actually argued during the closed-door debates at the Constitutional Convention in Philadelphia in the summer of 1787.',
      stem: 'Which item is a **primary source** for this research?',
      choices: [
        "A 2010 biography of James Madison that draws on his letters",
        "A 1987 television documentary marking the Constitution's 200th anniversary",
        "Notes James Madison took during the convention's daily sessions",
        "A current encyclopedia article summarizing the convention's major compromises"
      ],
      answer: 2,
      hint: 'Which item was created by someone who was in the room in 1787?',
      why: [
        'A biography written in 2010 looks back and interprets older records, so it is secondary even though it uses letters.',
        'A documentary made two centuries later is a secondary account of the convention.',
        'Correct: Madison was a delegate and wrote these notes during the sessions, so they are a firsthand record.',
        'An encyclopedia summarizes events later for general readers, making it a secondary source.'
      ],
      explain: 'A **primary source** is created at the time of an event by a participant or witness. Madison attended the 1787 convention and recorded the debates as they happened. The biography, documentary and encyclopedia were all produced much later by people who were not there, so they are **secondary sources**, even when they quote primary records.'
    },
    {
      type: 'drag',
      skill: 'Distinguish primary and secondary sources',
      stem: 'Drag each item into **Primary Source** or **Secondary Source**.',
      items: [
        "A county nurse's 1918 logbook recording influenza patients each day",
        'A 2016 documentary narrator explaining how the 1918 flu spread',
        'A photograph a newspaper photographer took at a 1963 civil rights march',
        'An encyclopedia entry summarizing the 1963 March on Washington',
        'A 1994 autobiography in which a former senator describes her own 1970s campaigns'
      ],
      targets: [
        { label: 'Primary Source', answer: [0, 2, 4] },
        { label: 'Secondary Source', answer: [1, 3] }
      ],
      hint: 'Ask whether the creator took part in or witnessed the event. An account written later can still be primary if the writer lived it.',
      explain: "The **1918 logbook** and the **1963 photograph** were made at the time by people present, so they are primary. The **autobiography** was written years later, but the senator is describing events she personally experienced, so historians treat it as a primary source (one that should still be checked for hindsight and self-interest). The **documentary** and **encyclopedia entry** summarize events their creators did not witness, so they are secondary."
    },
    {
      type: 'mc',
      skill: 'Select credible, relevant sources',
      stimulus: '**Practice research question (invented county):** A town planner wants to know whether the 1931 Harlow County flood actually damaged the Main Street bridge, and how badly.',
      stem: 'Which source would provide the **most direct and credible** evidence?',
      choices: [
        "A 1990 novel about a farm family living through the Harlow flood, praised for its vivid storm scenes",
        "A 2021 newspaper column in which the writer retells flood stories she heard from her grandparents",
        "A poster advertising the 1931 Harlow County Fair, held on the fairgrounds two months after the flood",
        "The county engineer's bridge inspection report, dated one week after the flood"
      ],
      answer: 3,
      hint: 'Which record was made soon after the flood by someone whose job was to examine the bridge?',
      why: [
        'A novel is fiction; vivid scenes do not establish what happened to a real bridge.',
        'Stories passed down decades later are secondhand and may have changed in the retelling.',
        'The fair poster is from 1931, but it says nothing about bridge damage, so it is not relevant.',
        'Correct: an engineer inspected the bridge shortly after the flood and recorded the damage as part of an official duty.'
      ],
      explain: "The question asks about **physical damage to one bridge**. The engineer's report is both **relevant** (it describes that bridge) and **credible** (a trained official recorded it within a week). Being from the right year is not enough: the fair poster is from 1931 but does not address the question. The novel and the family stories are too far removed from direct observation."
    },
    {
      type: 'multi',
      skill: 'Select credible, relevant sources',
      stimulus: '**Practice research question (invented town):** A reporter wants to find out **how many households** in Delmar lost electricity during the January 2025 ice storm and **how long** their outages lasted.',
      stem: 'Which sources are both credible and relevant to this question? Select all that apply.',
      choices: [
        "Delmar Electric Cooperative's outage log listing each affected meter and the time power was restored",
        "A resident's social media post saying, \"The whole town was dark for a week!\"",
        "The city emergency office's February 2025 after-action report, which compiles the cooperative's outage data",
        'A hardware store newspaper ad from January 2025 advertising portable generators',
        'A National Weather Service summary of how many inches of ice fell on Delmar'
      ],
      answer: [0, 2],
      hint: 'Keep only sources that actually count households and outage time, and that come from someone in a position to know.',
      why: [
        'Correct: the utility recorded every affected meter and restoration time, which directly answers both parts of the question.',
        'One post uses a sweeping exaggeration ("the whole town") and gives no count.',
        'Correct: this later report is built from the utility records, so it is credible and addresses outage numbers and length.',
        'An ad shows generators were being sold, not how many homes lost power.',
        'The ice totals are credible, but they explain why outages happened rather than how many homes lost power or for how long.'
      ],
      explain: "A strong source must be **credible** (from someone with access to accurate records) and **relevant** (measures what the question asks). The cooperative's log and the emergency office's report both count affected households and outage times. The weather summary is trustworthy but answers a different question (storm severity). The social media post and the ad do not measure outages."
    },
    {
      type: 'mc',
      skill: 'Separate quoted voices from author claims',
      stimulus: `**Historical summary (practice; invented historian):** In a 2019 article on early radio, historian Dr. Rafael Ortiz quotes a 1925 newspaper advertisement from a radio manufacturer: *"A radio in every parlor will end the loneliness of farm life forever."* Ortiz then points to a 1930 survey of farm families in one Midwestern county, which found that only about one in five owned a radio. He adds that many farms still lacked electricity, so families needed costly battery sets.`,
      stem: "Which statement best reflects **Dr. Ortiz's own** conclusion?",
      choices: [
        'Radio quickly ended isolation for nearly all farm families by 1930.',
        "Radio ownership on farms lagged well behind the advertiser's promise.",
        'Radio manufacturers in the 1920s were mainly concerned with rural loneliness.',
        'Most farm families in the county chose not to buy radios because they disliked them.'
      ],
      answer: 1,
      hint: 'Separate the words inside the quotation marks from the evidence Ortiz places right after them.',
      why: [
        'This repeats the advertisement\'s claim, which Ortiz quotes in order to test it, not to endorse it.',
        'Correct: Ortiz pairs the ad with survey data showing only about one in five farm families owned a radio, revealing a gap between promise and reality.',
        'An ad was written to sell radios; Ortiz does not claim to know the company\'s true concerns.',
        'Ortiz points to cost and lack of electricity, not to families disliking radio.'
      ],
      explain: "The confident promise belongs to the **1925 advertiser**, who wanted to sell radios. Ortiz quotes it and immediately supplies **counterevidence**: roughly 20% ownership in 1930, plus the obstacle of no electricity. His conclusion is that reality fell short of the advertising claim. Treating a quoted voice as the author's view is a common trap."
    },
    {
      type: 'dropdown',
      skill: 'Separate quoted voices from author claims',
      stimulus: `**Practice civic report (invented):** In a 2023 parking study, city analyst J. Ferreira writes: *"At the March forum, one resident insisted, 'The new Elm Street garage sits empty every night.' Gate counters, however, recorded an average of 310 cars per night in the 400-space garage from January through June."*`,
      stem: 'The claim that the garage "sits empty every night" comes from [[0]], and Ferreira cites the gate counts to [[1]] that claim.',
      blanks: [
        { options: ['analyst Ferreira', 'a resident at the forum', 'the city council'], answer: 1 },
        { options: ['support', 'challenge', 'repeat'], answer: 1 }
      ],
      hint: 'Who is speaking inside the inner quotation marks? Then look at what the word "however" signals.',
      explain: 'The inner quotation is a **resident\'s** statement at the forum. Ferreira follows it with "however" and data showing an average of 310 of 400 spaces filled (about 78%), which **challenges** the claim that the garage is empty. The analyst reports the opinion without adopting it.'
    },
    {
      type: 'mc',
      skill: 'Evaluate visual primary sources and their limitations',
      stimulus: '**Visual source description (practice; invented city):** A newspaper photographer took a photograph on a February morning in 1932 showing about forty men in overcoats standing in a line that stretches down a city block toward a church soup kitchen. Snow covers the sidewalk. The caption printed the next day reads: *"Breakfast line, Tenth Street, Tuesday."*',
      stem: 'Which question can this photograph answer **most reliably**?',
      choices: [
        'What did the people waiting in this line look like, and how were they dressed, on that morning?',
        "What percentage of the city's workers were unemployed in 1932?",
        'Did the soup kitchen reduce hunger in the city over the following decade?',
        'What did each man in the line believe about the government\'s response to the Depression?'
      ],
      answer: 0,
      hint: 'A photograph records what was in front of the camera at one moment. What lies outside that frame?',
      why: [
        'Correct: the image directly shows the people, clothing, weather and setting at that place and time.',
        'One line on one block cannot measure citywide unemployment; that requires employment data.',
        'A single moment cannot show long-term results; that needs records gathered over years.',
        'A photograph shows appearances, not the private opinions of the people in it.'
      ],
      explain: 'A photograph is strong evidence for **what was visible at one place and moment**: the crowd, clothing, snow and location. Its **limitations** are scope and inner experience. It cannot measure citywide unemployment, show results over time or reveal what people thought. Historians pair images with data and written records to answer those questions.'
    },
    {
      type: 'mc',
      skill: 'Evaluate visual primary sources and their limitations',
      stimulus: '**Visual source description (practice; invented state):** In 1890, the legislature of the fictional state of Westmara paid an artist to paint a large mural for the new capitol building. The mural shows the founding of the state\'s first town in 1820: settlers in spotless clothing shake hands with smiling local Native leaders beneath a golden sunrise, while a surveyor raises a flag over neat rows of crops.',
      stem: 'How should a historian studying the 1820 founding treat this mural?',
      choices: [
        'As an exact eyewitness record, since a respected artist painted it for an official building',
        'As useless, because paintings can never serve as historical evidence of any kind',
        'As evidence of how 1890 state leaders wanted the founding remembered, to be checked against 1820 records',
        'As proof that relations between settlers and Native nations were peaceful throughout the 1820s'
      ],
      answer: 2,
      hint: 'Consider who paid for the mural, when it was made and who would see it.',
      why: [
        'The artist painted it 70 years later; official sponsorship does not make it an eyewitness record.',
        'Artwork is a primary source for the period when it was made, even if it is not reliable for earlier events.',
        'Correct: the mural is a primary source for 1890 attitudes, but its idealized scene must be tested against documents from 1820.',
        'An idealized, commissioned scene cannot prove a decade of peaceful relations; records from the time would be needed.'
      ],
      explain: 'The mural was created **70 years after** the event, **paid for by the state government** and displayed to celebrate the state\'s origins. Its spotless clothing and golden sunrise signal a **staged, flattering message**. It is valuable evidence of how leaders in **1890** wanted citizens to view the founding, but claims about **1820** need letters, treaties or records from that time.'
    }
  ]);

  /* ---------------- Lesson 2: ss-pov ---------------- */
  P('ss-pov', [
    {
      type: 'mc',
      skill: 'Identify the central idea and supporting details',
      stimulus: `**Practice historical summary (invented town):** In the 1950s, Granite Falls depended on a single stone quarry for most of its jobs. When the quarry closed in 1962, the town lost nearly a third of its residents within a decade. Local leaders responded by turning the quarry office into a technical school, recruiting two small furniture manufacturers and promoting the flooded quarry pit as a public swimming park. By 1980, the number of jobs in town had nearly returned to its 1960 level, although the new jobs paid less on average than quarry work had.`,
      stem: 'Which statement best expresses the **central idea** of the passage?',
      choices: [
        'After its quarry closed, Granite Falls largely rebuilt employment through several new ventures, though at lower average pay.',
        'The flooded quarry pit became a popular swimming park that attracted visitors to Granite Falls.',
        'Granite Falls never recovered from the quarry closing and lost a third of its residents permanently.',
        'Every town that relies on one industry should build a technical school before that industry fails.'
      ],
      answer: 0,
      hint: 'Pick the statement that covers the problem, the response and the outcome together.',
      why: [
        'Correct: this covers the closing, the three responses and the mixed result described in the final sentence.',
        'The swimming park is one supporting detail, not the point of the whole passage.',
        'The passage says jobs nearly returned to the 1960 level by 1980, so "never recovered" contradicts it.',
        'The passage describes one town; it does not make a recommendation for every town.'
      ],
      explain: 'A central idea must cover the **whole** passage. The summary moves from a **problem** (quarry closes, residents leave) to **responses** (school, manufacturers, park) to an **outcome** (jobs nearly recovered, lower pay). Only the first choice includes all three. The park is a detail; the "never recovered" choice ignores the 1980 data; the final choice adds a recommendation the passage never makes.'
    },
    {
      type: 'mc',
      skill: 'Identify the central idea and supporting details',
      stimulus: `**Practice civic brief (invented county):** *"Tolan County's 2021 rural broadband grants helped close the gap between students with and without home internet. The grants were announced at a press conference in the Tolan High School gym, and the contractor's crews strung new fiber lines along 140 miles of county roads. Neighboring Marsh County voted against a similar plan. By 2024, the share of Tolan students with home internet had risen from 58% to 91%, and teachers reported that the share of homework assignments turned in on time rose from 71% to 86%."*`,
      stem: 'Which detail from the brief **most directly supports** its central idea?',
      choices: [
        'The grants were announced at a press conference in the high school gym.',
        'Neighboring Marsh County voted against a similar broadband plan.',
        "Crews strung fiber lines along 140 miles of county roads.",
        'Home internet access rose from 58% to 91%, and on-time homework rose from 71% to 86%.'
      ],
      answer: 3,
      hint: 'The central idea is about closing a gap for students. Which detail measures that result?',
      why: [
        'Where the grants were announced does not show whether the gap closed.',
        "Another county's vote tells us nothing about results for Tolan students.",
        'Miles of cable show construction happened, but not that students gained access or benefited.',
        'Correct: these numbers measure both the access gap and a school outcome, the exact claim in the first sentence.'
      ],
      explain: 'The first sentence states the central idea: the grants **helped close the gap** for students. A supporting detail should provide evidence of that result. The rise from **58% to 91%** in home internet and from **71% to 86%** in on-time homework measure the outcome directly. The other details are true parts of the brief but describe the announcement, the construction or a different county.'
    },
    {
      type: 'mc',
      skill: 'Identify purpose, perspective, and assumptions',
      stimulus: '**Practice letter to the editor (invented):** *"Closing the downtown post office will not inconvenience anyone. Residents can simply drive to the new branch inside the Route 9 shopping mall, which has plenty of free parking."*',
      stem: 'Which **unstated assumption** does the writer rely on?',
      choices: [
        'The Route 9 mall has more stores than downtown does.',
        'Post offices should always be located inside shopping malls.',
        'Every resident who uses the downtown post office can easily drive to the mall.',
        'The downtown post office building is too old to repair.'
      ],
      answer: 2,
      hint: 'The writer says the closing will not inconvenience anyone. What must be true about every resident for that to hold?',
      why: [
        'The number of stores is never mentioned and is not needed for the argument.',
        'The writer argues about this one closing, not a general rule for all post offices.',
        'Correct: the claim works only if everyone has a car and can drive; residents who walk, take the bus or cannot drive are ignored.',
        'The letter gives no reason for closing the building, so the argument does not depend on its age.'
      ],
      explain: 'An **unstated assumption** is something the argument needs but never proves. The writer moves from "residents can drive to the mall" to "no one is inconvenienced." That leap works only if **all** residents have access to a car. Older residents, people without cars and bus riders are left out of the reasoning.'
    },
    {
      type: 'dropdown',
      skill: 'Identify purpose, perspective, and assumptions',
      stimulus: `**Practice public comments (invented):** At a county hearing on a proposed wind farm, two residents spoke.

- **Speaker 1, a farmer:** *"I have agreed to lease 40 acres for six turbines. The payments would let my family keep farming during dry years."*
- **Speaker 2, a homeowner:** *"My kitchen window faces the ridge where the turbines would stand. Nobody has shown me how loud they will be at night."*`,
      stem: "The farmer's perspective is most likely shaped by [[0]], while the homeowner's perspective is most likely shaped by [[1]].",
      blanks: [
        { options: ['concern about noise and views near home', 'national energy statistics', 'the lease income the turbines would bring'], answer: 2 },
        { options: ['concern about noise and views near home', 'the lease income the turbines would bring', 'national energy statistics'], answer: 0 }
      ],
      hint: 'Look at what each speaker says they personally stand to gain or lose.',
      explain: "Each speaker's **perspective** reflects their position. The farmer mentions **lease payments** that would help the family through dry years. The homeowner mentions a **window facing the ridge** and unknown **night noise**. Neither cites national statistics. Recognizing what each person stands to gain or lose explains why reasonable people reach different views."
    },
    {
      type: 'mc',
      skill: 'Detect bias, loaded language, and irony',
      stimulus: '**Practice letter (invented):** *"What a thrilling plan to close the only pharmacy in Elm Ridge. Nothing builds character quite like an 80-year-old taking two buses across the county to pick up heart medication."*',
      stem: "What is the writer's actual view of the pharmacy closing?",
      choices: [
        'The writer supports the closing because it will build character among older residents.',
        'The writer opposes the closing and uses irony to show how it would burden older residents.',
        'The writer is neutral and simply describes the new bus route to the county pharmacy.',
        'The writer believes older residents should stop relying on heart medication.'
      ],
      answer: 1,
      hint: 'Would someone who truly liked the plan describe an 80-year-old taking two buses for heart medicine?',
      why: [
        'This takes the irony literally. "Thrilling" and "builds character" are said mockingly.',
        'Correct: the writer says the opposite of what they mean to highlight the hardship the closing would cause.',
        'Words like "thrilling" and the pointed example show a strong opinion, not neutral reporting.',
        'Nothing in the letter criticizes medication; the complaint is about access.'
      ],
      explain: 'This is **irony**: the writer calls the plan "thrilling" and says it "builds character" while describing an elderly person forced onto two buses for essential medicine. The contrast between praising words and a harsh situation reveals **opposition** to the closing. Reading ironic praise literally reverses the author\'s meaning.'
    },
    {
      type: 'drag',
      skill: 'Detect bias, loaded language, and irony',
      stem: 'Sort each sentence into **Loaded Positive**, **Neutral** or **Loaded Negative**.',
      items: [
        'The council approved a 2% budget increase.',
        'The council boldly invested in our future.',
        'The council squandered taxpayer money again.',
        'The plant laid off 40 workers in March.',
        'The plant gutted its loyal workforce.',
        'The plant smartly right-sized its operations.'
      ],
      targets: [
        { label: 'Loaded Positive', answer: [1, 5] },
        { label: 'Neutral', answer: [0, 3] },
        { label: 'Loaded Negative', answer: [2, 4] }
      ],
      hint: 'Replace each verb with a plain one. If the meaning stays the same but the feeling disappears, the original word was loaded.',
      explain: '**Neutral** sentences report measurable facts: a 2% increase, 40 layoffs. **Loaded positive** words ("boldly invested," "smartly right-sized") make the same kinds of actions sound admirable. **Loaded negative** words ("squandered," "gutted its loyal workforce") make them sound wasteful or cruel. Each pair describes similar events with very different slants.'
    },
    {
      type: 'mc',
      skill: 'Recognize propaganda techniques',
      stimulus: '**Practice campaign sign (invented):** *"Vote YES on Proposition 9: for Freedom, for Family, for the Future!"*',
      stem: 'Which propaganda technique does the sign rely on?',
      choices: [
        'Card-stacking, because it lists only the measurable benefits of Proposition 9',
        'Fear appeal, because it warns of a disaster if Proposition 9 fails',
        'Glittering generalities, because it links Proposition 9 to admired words without explaining what it does',
        'Name-calling, because it attaches insulting labels to opponents of Proposition 9'
      ],
      answer: 2,
      hint: 'Does the sign give any facts, warnings or insults? Or only appealing words?',
      why: [
        'Card-stacking requires selected facts; the sign gives no facts at all.',
        'The sign mentions no threat or disaster.',
        'Correct: "Freedom," "Family" and "Future" are positive words that are never connected to what the proposition actually does.',
        'The sign never mentions opponents.'
      ],
      explain: '**Glittering generalities** attach widely admired words to a cause without evidence. A voter reading this sign still has no idea what Proposition 9 changes, what it costs or who it affects. Recognizing the technique prompts the right question: what does the measure actually do?'
    },
    {
      type: 'multi',
      skill: 'Recognize propaganda techniques',
      stimulus: '**Practice school levy flyer (invented):** *"Nine out of ten of your neighbors have already pledged to vote YES on the school levy—don\'t be the one left out! The lazy obstructionists on the other side would rather count pennies than help kids. Without this levy, our children will be trapped in crumbling, unsafe classrooms."*',
      stem: 'Which propaganda techniques appear in the flyer? Select all that apply.',
      choices: ['Bandwagon', 'Name-calling', 'Glittering generalities', 'Fear appeal'],
      answer: [0, 1, 3],
      hint: 'Check each sentence separately: one about neighbors, one about opponents, one about classrooms.',
      why: [
        'Correct: "Nine out of ten of your neighbors" and "don\'t be the one left out" push readers to join the crowd.',
        'Correct: "lazy obstructionists" insults opponents instead of answering their arguments.',
        'The flyer does not lean on admired abstract words such as "freedom" or "patriotism."',
        'Correct: "trapped in crumbling, unsafe classrooms" warns of danger without evidence about building conditions.'
      ],
      explain: 'Sentence 1 uses **bandwagon** (everyone else is doing it). Sentence 2 uses **name-calling** ("lazy obstructionists"). Sentence 3 uses a **fear appeal** (children trapped in unsafe classrooms) without inspection data. The flyer contains no admired abstract slogans, so glittering generalities does not fit. Notice that none of the sentences tells voters what the levy costs or funds.'
    }
  ]);

  /* ---------------- Lesson 3: ss-fact-opinion ---------------- */
  P('ss-fact-opinion', [
    {
      type: 'drag',
      skill: 'Distinguish facts, opinions, and reasoned judgments',
      stem: 'Drag each statement into **Verifiable Fact**, **Personal Opinion** or **Reasoned Judgment**.',
      items: [
        'The Harbor City council meets on the first Monday of each month.',
        'Harbor City has the friendliest neighborhoods in the state.',
        'Because reported burglaries fell 30% in the two years after streetlights were added, the lighting program appears worth continuing.',
        'The county library system lent 412,000 items in 2024.',
        'Murals make downtown far more beautiful than plain brick walls.',
        'Since Route 7 ridership doubled after fares were cut, the lower fare likely attracted new riders.'
      ],
      targets: [
        { label: 'Verifiable Fact', answer: [0, 3] },
        { label: 'Personal Opinion', answer: [1, 4] },
        { label: 'Reasoned Judgment', answer: [2, 5] }
      ],
      hint: 'Facts can be checked in records. Opinions express taste. Reasoned judgments connect specific evidence to a conclusion with words like "because" or "since."',
      explain: 'The meeting schedule and the 412,000 items lent can be checked in public records, so they are **facts**. "Friendliest" and "more beautiful" are matters of taste, so they are **opinions**. The streetlight and fare statements each cite measured evidence (a 30% drop, doubled ridership) and draw a cautious conclusion ("appears," "likely"), so they are **reasoned judgments**.'
    },
    {
      type: 'mc',
      skill: 'Distinguish facts, opinions, and reasoned judgments',
      stimulus: 'Statement: *"The state legislature passed the minimum-wage bill by a vote of 61–39 in March, and it was the most important law of the decade."*',
      stem: 'How should this statement be classified?',
      choices: [
        'It is entirely a verifiable fact, because it includes an exact vote count.',
        'It is entirely an opinion, because it discusses a controversial law.',
        'It joins a verifiable fact to a personal opinion.',
        'It is a reasoned judgment, because the vote count proves the law was the most important.'
      ],
      answer: 2,
      hint: 'Split the sentence at "and." Can each half be checked the same way?',
      why: [
        'The vote count can be checked, but "most important law of the decade" cannot be proved.',
        'The date and vote count can be verified in legislative records, so the statement is not purely opinion.',
        'Correct: the vote and month are checkable facts; "most important law of the decade" is a value judgment.',
        'A vote margin shows how the bill passed, not whether it mattered more than every other law.'
      ],
      explain: 'The first half (passed **61–39 in March**) can be verified in the legislature\'s records, so it is a **fact**. The second half ("**the most important law of the decade**") ranks the law by the speaker\'s values and cannot be proved true or false. A precise number in one part of a sentence does not turn the whole sentence into a fact.'
    },
    {
      type: 'mc',
      skill: 'Evaluate whether evidence supports a claim',
      stimulus: `**Practice civic data (invented): Fenwick County Library Branches**

| Branch | Weekly hours 2023 | Weekly hours 2024 | New library cards 2023 | New library cards 2024 |
|---|---:|---:|---:|---:|
| North | 40 | 56 | 310 | 495 |
| South | 40 | 56 | 290 | 470 |
| East | 40 | 40 | 305 | 300 |
| West | 40 | 40 | 280 | 295 |`,
      stem: 'Which claim is **best supported** by the table?',
      choices: [
        'Extending hours caused every county resident to sign up for a library card.',
        'Branches that added hours saw much larger gains in new cards than branches that kept the same hours.',
        'New card sign-ups roughly doubled at every branch from 2023 to 2024.',
        'The East branch should be closed because it issued the fewest new cards in 2024.'
      ],
      answer: 1,
      hint: 'Compare the branches that changed hours with those that did not, and check each choice against every row.',
      why: [
        'The table shows a few hundred new cards per branch, not the whole county, and it cannot prove a cause by itself.',
        'Correct: North and South (56 hours) rose by 185 and 180 cards, while East and West (40 hours) changed by only −5 and +15.',
        'Only North and South grew sharply (about 60%); East fell slightly and West rose about 5%.',
        'East actually issued 300 cards, more than West\'s 295, and the table says nothing about closing branches.'
      ],
      explain: 'North went from 310 to 495 (+185) and South from 290 to 470 (+180) after adding 16 weekly hours. East (305 → 300) and West (280 → 295) kept 40 hours and barely changed. The data support a **comparison**: branches with more hours gained far more new cards. It does not prove hours were the only cause, that every resident joined or that any branch should close.'
    },
    {
      type: 'mc',
      skill: 'Evaluate whether evidence supports a claim',
      stimulus: '**Practice civic claim (invented):** The Carver County court clerk says, *"Our new text-message reminder system has reduced the number of people who miss jury duty."*',
      stem: 'Which evidence would be **most sufficient** to support the clerk\'s claim?',
      choices: [
        'A juror who told a reporter she liked getting reminder texts',
        'The total number of reminder texts the system sent last year',
        "The software vendor's brochure describing the system as \"proven to boost attendance\"",
        'Jury no-show rates for the same months in the years before and after the texts began, across all county courthouses'
      ],
      answer: 3,
      hint: 'The claim is about a change in missed appearances. Which evidence measures that change?',
      why: [
        'One person liking the texts does not show that fewer people missed jury duty.',
        'A count of texts sent shows the system was used, not whether attendance changed.',
        'A seller\'s brochure is promotional and does not measure results in Carver County.',
        'Correct: comparing no-show rates before and after, across the whole county, directly measures whether missed appearances fell.'
      ],
      explain: 'To support a claim that something **reduced** a problem, evidence must measure the problem **before and after** the change and cover enough cases. County-wide no-show rates for matching months do this. A single juror\'s opinion, a count of messages and a sales brochure are related to the system but do not measure the outcome.'
    },
    {
      type: 'mc',
      skill: 'Spot weak reasoning and unsupported claims',
      stimulus: '**Practice letter (invented):** *"I went to two Pinecrest town meetings this year, both held at 2 p.m. on weekdays, and nearly everyone there was retired. Clearly, young people in Pinecrest don\'t care about local government."*',
      stem: "What is the main flaw in the writer's reasoning?",
      choices: [
        'The writer overgeneralizes from two meetings whose weekday afternoon timing could keep working-age residents away.',
        'The writer relies on official attendance records that may contain counting errors.',
        'The writer confuses a long-term cause of low attendance with an immediate trigger.',
        'The writer uses loaded language to insult retired residents.'
      ],
      answer: 0,
      hint: 'How many meetings did the writer see, and who is usually free at 2 p.m. on a weekday?',
      why: [
        'Correct: two meetings is a tiny sample, and the 2 p.m. weekday time offers another explanation for who attended.',
        'The writer cites personal observation, not official records.',
        'Causes and triggers are not the issue; the problem is drawing a sweeping conclusion from little evidence.',
        'The letter describes retirees neutrally; its flaw is the conclusion about young people.'
      ],
      explain: 'This is an **overgeneralization**: two meetings become a claim about all young people in town. The detail that both met at **2 p.m. on weekdays** points to an alternative explanation: many working-age residents are at work then. Better evidence might include attendance at evening meetings, online comments or youth survey results.'
    },
    {
      type: 'mc',
      skill: 'Spot weak reasoning and unsupported claims',
      stimulus: '**Practice campaign letter (invented):** *"Voters should reject Dana Rhodes for county treasurer. She drives a foreign-made car, and her campaign signs are an ugly shade of orange."*',
      stem: 'Why is this argument weak?',
      choices: [
        'It relies too heavily on financial audits of the treasurer\'s office.',
        'Its reasons have nothing to do with how well Rhodes would manage county funds.',
        'It proves that Rhodes lacks accounting experience but exaggerates the point.',
        'It compares Rhodes with too many other candidates.'
      ],
      answer: 1,
      hint: 'What does a county treasurer actually do? Do the letter\'s reasons connect to that job?',
      why: [
        'The letter cites no audits or financial evidence at all.',
        'Correct: her car and sign color are irrelevant to qualifications such as financial experience or honesty.',
        'The letter never mentions accounting experience, so it proves nothing about it.',
        'No other candidates are mentioned.'
      ],
      explain: 'The letter offers **irrelevant evidence**. A treasurer manages public money, so relevant evidence would address financial training, past performance or integrity. The kind of car she drives and the color of her signs are true or arguable details that do not connect to the conclusion.'
    },
    {
      type: 'mc',
      skill: 'Test historical and social science hypotheses with evidence',
      stimulus: '**Practice historical hypothesis (invented region):** A historian proposes: *"In the 1840s and 1850s, counties in the Ardmore Valley that gained canal access grew in population faster than similar counties without canals."*',
      stem: 'Which finding would **most weaken** this hypothesis?',
      choices: [
        'Letters from canal-town merchants praising the canal for bringing new customers',
        'A painting from 1850 showing busy canal boats unloading goods',
        'Census records showing canal and non-canal counties with similar soil and starting populations grew at the same rate',
        'A record showing the largest canal county already had the most residents in 1840'
      ],
      answer: 2,
      hint: 'The hypothesis compares growth in two groups of similar counties. What result would show no difference?',
      why: [
        'Merchant praise is anecdotal and, if anything, supports the hypothesis.',
        'A painting of busy boats shows activity, not a comparison of population growth.',
        'Correct: if similar counties grew equally with or without canals, canal access did not produce faster growth.',
        'Starting size alone does not tell us which group grew faster afterward.'
      ],
      explain: 'A useful test compares **similar** counties **with and without** canals over the same years. If census data show the same growth rate for both groups, the hypothesis is weakened because canal access made no measurable difference. Praise letters and paintings are not comparisons, and a single county\'s 1840 size says nothing about the rate of growth.'
    },
    {
      type: 'dropdown',
      skill: 'Test historical and social science hypotheses with evidence',
      stimulus: '**Practice civic hypothesis (invented):** A political scientist hypothesizes: *"Opening early-voting sites on community college campuses raises turnout among voters ages 18–24."*',
      stem: 'To test this, she should compare youth turnout in counties that [[0]] with similar counties that [[1]]. If youth turnout rose by about the same amount in both groups, the result would [[2]] the hypothesis.',
      blanks: [
        { options: ['had the highest turnout in the last election', 'added campus early-voting sites', 'have the largest populations'], answer: 1 },
        { options: ['also added campus early-voting sites', 'did not add campus early-voting sites', 'border a different state'], answer: 1 },
        { options: ['weaken', 'strongly support', 'prove'], answer: 0 }
      ],
      hint: 'A fair test changes one factor. Which group gets the campus sites, and which group serves as the comparison?',
      explain: 'A fair test compares counties that **added campus sites** with similar counties that **did not**. If young voters\' turnout rose about the same in both, something other than campus sites (such as an exciting election) likely explains the rise, which would **weaken** the hypothesis. No single study can "prove" a social science hypothesis outright.'
    }
  ]);

  /* ---------------- Lesson 4: ss-maps ---------------- */
  const lakeCorinMap = `**Practice map description (invented): Lake Corin State Forest Trail Map**

- **Legend:** solid line = paved road · dotted line = hiking trail · triangle = campground · letter H = ranger station
- **Compass rose:** north points to the top of the page.
- **Scale:** 1 inch = 4 miles
- **Locations:** The Ranger Station (H) sits at the south edge of the forest. Elk Campground lies 2.5 inches directly north of the Ranger Station. Fox Campground lies 1.5 inches directly west of Elk Campground. A dotted trail connects all three.`;

  P('ss-maps', [
    {
      type: 'mc',
      skill: 'Use map titles, legends, scales, and directions',
      stimulus: lakeCorinMap,
      stem: 'In which direction would a hiker travel to go from the **Ranger Station** to **Fox Campground**?',
      choices: ['Northeast', 'Southwest', 'Due north', 'Northwest'],
      answer: 3,
      hint: 'First find Elk Campground relative to the station, then move from Elk to Fox.',
      why: [
        'Fox is west of Elk, not east, so the direction cannot include east.',
        'This reverses the trip: southwest is the direction from Fox back toward the station.',
        'Due north reaches Elk Campground; Fox lies farther west.',
        'Correct: Fox is north of the station (via Elk) and also west, which makes it northwest.'
      ],
      explain: 'Elk Campground is **directly north** of the Ranger Station, and Fox Campground is **directly west** of Elk. Fox is therefore both north and west of the station: **northwest**. Reversing the starting point gives southwest, a common error.'
    },
    {
      type: 'fill',
      skill: 'Use map titles, legends, scales, and directions',
      stimulus: 'A state highway map uses a **ratio scale of 1:250,000**, meaning 1 unit on the map equals 250,000 of the same units on the ground. Two towns are **4 centimeters** apart on the map. (100,000 centimeters = 1 kilometer.)',
      stem: 'How many **kilometers** apart are the towns on the ground?',
      suffix: 'km',
      answer: [10],
      hint: 'Multiply the map distance by 250,000 to get real centimeters, then convert to kilometers.',
      explain: 'Real distance = 4 cm × 250,000 = **1,000,000 cm**. Since 100,000 cm = 1 km, divide: 1,000,000 ÷ 100,000 = **10 km**.'
    },
    {
      type: 'mc',
      skill: 'Interpret thematic and density maps',
      stimulus: `**Practice map description (invented):** A thematic map shades three counties by the **percentage of adults holding a bachelor's degree**. Ash County is shaded darkest (45%), Cole County medium (30%) and Birch County lightest (25%).

**Companion table:**

| County | Adults (age 25+) | Adults with a bachelor's degree (%) |
|---|---:|---:|
| Ash | 20,000 | 45% |
| Birch | 80,000 | 25% |
| Cole | 10,000 | 30% |`,
      stem: 'Which conclusion is supported by the map and table together?',
      choices: [
        'Ash County has the most adults with bachelor\'s degrees because it is shaded darkest.',
        'Cole County has more degree holders than Birch County because its percentage is higher.',
        'Birch County has the most adults with bachelor\'s degrees, even though it is shaded lightest.',
        'All three counties have the same number of degree holders, since the shading is only an estimate.'
      ],
      answer: 2,
      hint: 'Shading shows a rate. Multiply each percentage by the number of adults to get a count.',
      why: [
        'Ash has the highest rate, but 45% of 20,000 is 9,000, fewer than Birch.',
        'Cole has 30% of 10,000 = 3,000, far fewer than Birch\'s 20,000.',
        'Correct: 25% of 80,000 = 20,000 degree holders, more than Ash (9,000) or Cole (3,000).',
        'The table gives exact rates and populations, and the resulting counts differ greatly.'
      ],
      explain: 'A shaded **rate map** shows percentages, not totals. Count = rate × adults: Ash 0.45 × 20,000 = **9,000**; Birch 0.25 × 80,000 = **20,000**; Cole 0.30 × 10,000 = **3,000**. Birch is lightest on the map but has the largest number of degree holders because it has far more adults.'
    },
    {
      type: 'mc',
      skill: 'Interpret thematic and density maps',
      stimulus: '**Practice map description (invented):** A state map titled *"Hospital Beds by City, 2024"* places a circle on each of six cities. The **size** of each circle shows the number of hospital beds in that city, and the legend shows that a large circle equals 1,000 beds, a medium circle 500 beds and a small circle 100 beds. Circle **color** shows whether a city\'s main hospital is public (blue) or private (gray).',
      stem: 'Which question can be answered **using only this map**?',
      choices: [
        'Which of the six cities had the most hospital beds in 2024?',
        'Which city\'s hospitals provided the highest quality of care?',
        'How many patients were treated in each city during 2024?',
        'Why did private hospitals open in some cities but not others?'
      ],
      answer: 0,
      hint: 'List what the circle size and color actually measure. Which choice asks about one of those?',
      why: [
        'Correct: circle size directly shows the number of beds in each city in 2024.',
        'The map shows bed counts and ownership, not quality ratings.',
        'Beds measure capacity, not how many patients actually used them.',
        'The map shows where hospitals are, not the reasons behind their locations.'
      ],
      explain: 'This is a **proportional symbol map**: circle size encodes beds and color encodes ownership. It can answer questions about **bed counts** and **public versus private** status in 2024. Quality of care, patient totals and reasons for location require other sources.'
    },
    {
      type: 'mc',
      skill: 'Recognize map projections and distortion',
      stimulus: 'On a **Mercator** world map, Alaska appears much larger than Mexico. In reality, Mexico has more land area: about 760,000 square miles, compared with about 665,000 square miles for Alaska.',
      stem: 'What should a student conclude from this comparison?',
      choices: [
        'Alaska must be larger, because a published map is drawn from measurements.',
        'The Mercator projection enlarges high-latitude places like Alaska, so an equal-area map should be used to compare size.',
        'Mexico\'s shape is distorted on the Mercator map, but its area is shown exactly.',
        'Every map of North America shows Alaska larger than Mexico, so the land-area figures must be wrong.'
      ],
      answer: 1,
      hint: 'Which place is farther from the equator, and what does Mercator do as latitude increases?',
      why: [
        'Being published does not remove projection distortion; the measured land areas show Mexico is larger.',
        'Correct: Mercator stretches areas more and more toward the poles, and Alaska lies much farther north than Mexico.',
        'Mercator preserves local shapes and directions; it is area that is distorted, especially far from the equator.',
        'Equal-area maps show Mexico larger; the distortion comes from the Mercator projection, not the data.'
      ],
      explain: 'The **Mercator projection** keeps compass directions straight but exaggerates area as you move away from the equator. Alaska lies far north (roughly 55°–71°N), while Mexico is much closer to the equator (roughly 15°–32°N), so Alaska is enlarged far more. To compare **land area** fairly, use an **equal-area projection**.'
    },
    {
      type: 'dropdown',
      skill: 'Recognize map projections and distortion',
      stem: 'A Mercator projection preserves [[0]] but greatly enlarges [[1]] near the poles. An equal-area projection keeps [[2]] accurate but bends shapes near its edges.',
      blanks: [
        { options: ['relative land area', 'compass directions', 'nothing at all'], answer: 1 },
        { options: ['the land area of places', 'the number of countries', 'ocean depths'], answer: 0 },
        { options: ['compass directions', 'relative land area', 'travel times'], answer: 1 }
      ],
      hint: 'Recall which map sailors prefer and which map geographers use to compare sizes.',
      explain: 'Every flat map trades one property for another. **Mercator** keeps **compass directions** (and local shapes) true, which helps navigation, but it **enlarges land area** toward the poles. An **equal-area** projection keeps **relative land area** correct, which suits size comparisons, but it curves or squeezes shapes near the edges.'
    },
    {
      type: 'mc',
      skill: 'Integrate written passages with maps and tables',
      stimulus: `**Practice state notice (invented):** *"The state will fund one new rural health clinic in the county whose seat is MORE than 30 miles from the nearest hospital AND whose population is MORE than 20,000."*

**Map summary:** On the state map (scale: 1 inch = 15 miles), the straight-line distances from each county seat to the nearest hospital are: Hale 1.5 in., Ivy 2.5 in., Juno 3.0 in., Kent 1.8 in.

**County populations:** Hale 25,000 · Ivy 18,000 · Juno 22,000 · Kent 31,000`,
      stem: 'Which county qualifies for the new clinic?',
      choices: ['Hale', 'Kent', 'Juno', 'Ivy'],
      answer: 2,
      hint: 'Convert each map distance to miles, then check both conditions for every county.',
      why: [
        'Hale has enough people, but 1.5 × 15 = 22.5 miles is not more than 30 miles.',
        'Kent has the most people, but 1.8 × 15 = 27 miles is under the 30-mile requirement.',
        'Correct: Juno is 3.0 × 15 = 45 miles from a hospital and has 22,000 residents, meeting both conditions.',
        'Ivy is 2.5 × 15 = 37.5 miles away, but its 18,000 residents fall short of 20,000.'
      ],
      explain: 'Convert with the scale (× 15 miles per inch): Hale **22.5 mi**, Ivy **37.5 mi**, Juno **45 mi**, Kent **27 mi**. Only Ivy and Juno are more than 30 miles away. Of those two, only **Juno** (22,000) has more than 20,000 residents. The notice supplies the rule; the map and population list supply the facts needed to apply it.'
    },
    {
      type: 'multi',
      skill: 'Integrate written passages with maps and tables',
      stimulus: `**Practice historical scenario (invented countries):** *"The Treaty of Marlow (1845) set a new border between Velland and Dorran, giving Dorran all land that lies BOTH south of the Silver River AND east of the Tall Pine Road."*

**Map summary:** The Silver River flows west to east across the map. The Tall Pine Road runs north to south, crossing the river.
- **Ostby:** south of the river, east of the road
- **Penwick:** south of the river, west of the road
- **Rask:** north of the river, east of the road
- **Selm:** south of the river, east of the road
- **Tarnhold:** north of the river, west of the road`,
      stem: 'Which towns came under Dorran control under the treaty? Select all that apply.',
      choices: ['Ostby', 'Penwick', 'Rask', 'Selm', 'Tarnhold'],
      answer: [0, 3],
      hint: 'A town must meet both conditions: south of the river and east of the road.',
      why: [
        'Correct: Ostby is south of the river and east of the road.',
        'Penwick is south of the river but west of the road, so it fails one condition.',
        'Rask is east of the road but north of the river, so it fails one condition.',
        'Correct: Selm is south of the river and east of the road.',
        'Tarnhold is north of the river and west of the road, so it fails both conditions.'
      ],
      explain: 'The treaty text gives a rule with **two conditions** joined by AND. The map summary gives each town\'s position. Only **Ostby** and **Selm** are both south of the Silver River and east of the Tall Pine Road. Penwick and Rask each meet only one condition.'
    }
  ]);

  /* ---------------- Lesson 5: ss-data ---------------- */
  P('ss-data', [
    {
      type: 'mc',
      skill: 'Read bar, line, and circle graphs',
      stimulus: `**Practice data (invented): A double bar graph shows unemployment rates in four counties.**

| County | 2022 unemployment (%) | 2024 unemployment (%) |
|---|---:|---:|
| Alder | 6.2 | 4.8 |
| Brook | 5.1 | 4.9 |
| Crane | 7.5 | 5.6 |
| Dale | 4.0 | 4.4 |`,
      stem: 'Which county had the **largest decrease** in its unemployment rate from 2022 to 2024?',
      choices: ['Alder', 'Dale', 'Crane', 'Brook'],
      answer: 2,
      hint: 'Subtract the 2024 rate from the 2022 rate for each county.',
      why: [
        'Alder fell 1.4 points (6.2 − 4.8), less than Crane\'s drop.',
        'Dale\'s rate rose 0.4 points, so it had an increase, not a decrease.',
        'Correct: Crane fell from 7.5% to 5.6%, a 1.9-point drop, the largest of the four.',
        'Brook fell only 0.2 points (5.1 − 4.9).'
      ],
      explain: 'Changes from 2022 to 2024: Alder **−1.4**, Brook **−0.2**, Crane **−1.9**, Dale **+0.4** percentage points. Crane had the largest decrease. Note that Dale had the lowest 2022 rate but was the only county whose rate went up.'
    },
    {
      type: 'fill',
      skill: 'Read bar, line, and circle graphs',
      stimulus: '**Practice survey (invented):** A circle graph shows the main news source for **1,200** surveyed households: local TV 35%, social media 30%, newspaper 15%, radio 12%, other 8%.',
      stem: 'How many surveyed households chose **newspaper or radio** as their main news source?',
      suffix: 'households',
      answer: [324],
      hint: 'Add the two percentages first, then find that percent of 1,200.',
      explain: 'Newspaper + radio = 15% + 12% = **27%**. Then 0.27 × 1,200 = **324 households**. (Check: 0.15 × 1,200 = 180 and 0.12 × 1,200 = 144; 180 + 144 = 324.)'
    },
    {
      type: 'fill',
      skill: 'Calculate center, spread, and percent change',
      stimulus: '**Practice census data (invented):** The population of Rockford County fell from **48,000** in 2010 to **42,000** in 2020.',
      stem: 'By what **percent** did the population decrease?',
      suffix: '%',
      answer: [12.5, -12.5],
      hint: 'Percent change = (new − old) ÷ old × 100%. Use the 2010 value as the starting point.',
      explain: 'Change = 42,000 − 48,000 = **−6,000**. Divide by the original value: −6,000 ÷ 48,000 = −0.125, which is a **12.5% decrease**. Dividing by 42,000 instead (about 14.3%) is a common mistake.'
    },
    {
      type: 'mc',
      skill: 'Calculate center, spread, and percent change',
      stimulus: '**Practice housing data (invented):** Five homes sold in the town of Willow Bend last spring for these prices: $140,000, $155,000, $150,000, $162,000 and $890,000 (a lakefront estate).',
      stem: 'Which measure best represents a **typical** home price in Willow Bend, and what is its value?',
      choices: [
        'The mean, $299,400, because it includes every sale',
        'The median, $155,000, because the one very expensive sale pulls the mean far upward',
        'The median, $150,000, because it is the third price in the list',
        'The range, $750,000, because it shows the full spread of prices'
      ],
      answer: 1,
      hint: 'Sort the prices first. Does one value sit far from the rest?',
      why: [
        'The mean is correct arithmetic, but it is higher than four of the five sales, so it does not describe a typical home.',
        'Correct: sorted, the prices are 140, 150, 155, 162 and 890 thousand, so the median is $155,000, which resists the outlier.',
        'The median must be found after sorting; $150,000 is the third value only in the unsorted list.',
        'Range measures spread, not a typical value.'
      ],
      explain: 'Sorted: $140,000, $150,000, **$155,000**, $162,000, $890,000. The **median** is the middle value, $155,000. The mean is $1,497,000 ÷ 5 = $299,400, pulled up by the $890,000 estate. When one **outlier** is far from the rest, the median better represents a typical value.'
    },
    {
      type: 'mc',
      skill: 'Find the median from a grouped frequency table',
      stimulus: `**Practice volunteer survey (invented): Ages of Food Bank Volunteers (30 Volunteers)**

| Age group (years) | Number of volunteers |
|---|---:|
| 18–29 | 6 |
| 30–44 | 8 |
| 45–59 | 7 |
| 60–74 | 9 |`,
      stem: 'Which age group contains the **median** age of the 30 volunteers?',
      choices: ['60–74', '30–44', '18–29', '45–59'],
      answer: 3,
      hint: 'With 30 volunteers, the median falls between the 15th and 16th people. Add the counts from the youngest group down.',
      why: [
        '60–74 has the most volunteers (the mode group), but the cumulative count reaches 15 before this row.',
        'The first two rows hold only 6 + 8 = 14 volunteers, so the 15th and 16th are not in 30–44.',
        'The youngest group holds only volunteers 1–6.',
        'Correct: cumulative counts are 6, 14, 21, 30, so volunteers 15 and 16 both fall in 45–59.'
      ],
      explain: 'Total N = 6 + 8 + 7 + 9 = **30** (even), so the median is the average of the **15th and 16th** values. Cumulative counts: 18–29 holds 1–6; 30–44 holds 7–14; 45–59 holds **15–21**. Both middle volunteers are in **45–59**. Do not pick the row with the largest frequency or the middle row of the table.'
    },
    {
      type: 'mc',
      skill: 'Spot misleading graphs and base traps',
      stimulus: '**Practice news data (invented):** A headline reads *"Burglaries Surging Fastest in Linden!"* Police reports show Linden\'s burglaries rose from 4 to 6 in one year (a 50% increase). In nearby Marlow, burglaries rose from 200 to 220 (a 10% increase).',
      stem: 'Which statement most accurately describes the data?',
      choices: [
        'Marlow added 20 burglaries while Linden added 2; Linden\'s large percentage comes from a very small starting number.',
        'Linden had more burglaries than Marlow, because 50% is greater than 10%.',
        'The headline is accurate because percent change is always the best way to compare towns.',
        'Both towns added the same number of burglaries, so the percentages must be wrong.'
      ],
      answer: 0,
      hint: 'Compare the actual numbers of burglaries added, not only the percentages.',
      why: [
        'Correct: a change of 2 on a base of 4 is 50%, while Marlow\'s 20 extra cases are only 10% of its much larger base.',
        'Linden had 6 burglaries; Marlow had 220. A higher percentage does not mean a higher count.',
        'Percent change from a tiny base can exaggerate; the counts tell a fuller story.',
        'Linden added 2 and Marlow added 20, so the totals are not the same.'
      ],
      explain: 'This is a **base trap**. Linden: 6 − 4 = 2 more burglaries, and 2 ÷ 4 = 50%. Marlow: 220 − 200 = 20 more, and 20 ÷ 200 = 10%. A small starting number turns a tiny change into a dramatic percentage. A careful reader reports both the percentage and the actual counts.'
    },
    {
      type: 'mc',
      skill: 'Spot misleading graphs and base traps',
      stimulus: '**Practice graphic description (invented):** A city brochure uses a pictograph to compare park visitors. A small tree icon represents 50,000 visitors in 2020. For 100,000 visitors in 2024, the designer drew the same tree **twice as tall and twice as wide**.',
      stem: 'Why is this pictograph misleading?',
      choices: [
        'Tree icons cannot be used to represent park visitors.',
        'The numbers are wrong, because visitors could not double in four years.',
        'The 2024 tree should have been drawn smaller than the 2020 tree.',
        'Doubling both height and width makes the 2024 tree cover four times the area, exaggerating a twofold increase.'
      ],
      answer: 3,
      hint: 'If a picture is doubled in two directions at once, how much bigger does it look?',
      why: [
        'Icons are fine when scaled honestly; the problem is how this one was resized.',
        'The graphic\'s flaw is visual, not the visitor numbers, which may be accurate.',
        'Visitors increased, so a larger icon is reasonable; it was just enlarged too much.',
        'Correct: 2 × 2 = 4 times the area, so the eye sees a fourfold jump when visitors only doubled.'
      ],
      explain: 'Visitors doubled (50,000 to 100,000). Scaling the icon **2× in height and 2× in width** multiplies its area by **4**, so readers perceive a much larger increase. An honest pictograph would show two same-size trees or scale only one dimension. Always compare the actual numbers rather than the size of the picture.'
    },
    {
      type: 'mc',
      skill: 'Interpret political cartoon symbolism and irony',
      stimulus: '**Cartoon description (original):** Two politicians, one wearing a sash labeled *"PARTY A"* and the other *"PARTY B,"* pull with all their strength on opposite ends of a rope labeled *"INFRASTRUCTURE BILL."* Behind them, a bridge with cracked pillars sags over a river, and a car waits at a barricade. The caption reads: *"We\'ll fix it as soon as we win."*',
      stem: 'What point is the cartoonist making?',
      choices: [
        'Party A has a better plan for repairing the bridge than Party B does.',
        'Partisan fighting is delaying repairs that the public urgently needs.',
        'Bridges are dangerous and should be replaced with ferries.',
        'The infrastructure bill is likely to pass soon because both parties are working hard on it.'
      ],
      answer: 1,
      hint: 'What is happening to the bridge while the politicians pull on the rope? Read the caption with that in mind.',
      why: [
        'Both politicians are drawn the same way; the cartoon criticizes both parties rather than favoring one.',
        'Correct: the tug-of-war symbolizes partisan conflict, and the crumbling bridge shows the cost of delay.',
        'The cracked bridge symbolizes neglected infrastructure, not a proposal to replace bridges with ferries.',
        'The caption is ironic; the parties are working against each other, so the bill is stalled.'
      ],
      explain: 'The **tug-of-war** symbolizes the two parties pulling against each other over the bill. The **cracking bridge** and the **waiting car** show the real-world cost of that standoff. The caption ("as soon as we win") is **ironic**: each side puts winning ahead of fixing the bridge. The cartoon criticizes both parties equally.'
    }
  ]);

  /* ---------------- Lesson 6: ss-cause ---------------- */
  const civilRightsTimeline = `**Timeline: Selected U.S. Civil Rights Milestones**

| Date | Event |
|---|---|
| May 1954 | Supreme Court rules school segregation unconstitutional in *Brown v. Board of Education* |
| December 1955 | Montgomery Bus Boycott begins in Alabama |
| August 1963 | March on Washington for Jobs and Freedom |
| July 1964 | Civil Rights Act signed into law |
| August 1965 | Voting Rights Act signed into law |`;

  P('ss-cause', [
    {
      type: 'drag',
      skill: 'Read timelines and chronological order',
      stimulus: '**Practice local history (invented town):** *"The Marlow Junction public library opened in 1911, eight years after the railroad depot was built. The town\'s first newspaper began printing five years before the depot was completed. Long after the library opened, the town\'s paper mill closed in 1958."*',
      stem: 'Arrange the events in **chronological order** from **Earliest (1st)** to **Latest (4th)**.',
      items: [
        'Public library opens',
        'Paper mill closes',
        'Railroad depot is built',
        'First newspaper begins printing'
      ],
      targets: [
        { label: '1st (Earliest)', answer: [3] },
        { label: '2nd', answer: [2] },
        { label: '3rd', answer: [0] },
        { label: '4th (Latest)', answer: [1] }
      ],
      hint: 'Use the library\'s date to find the depot\'s date, then use the depot\'s date to find the newspaper\'s.',
      explain: 'Library: **1911**. Depot: 1911 − 8 = **1903**. Newspaper: 1903 − 5 = **1898**. Mill closes: **1958**. Order: newspaper (1898) → depot (1903) → library (1911) → mill closes (1958). The passage mentions the events out of order, so the dates must be worked out first.'
    },
    {
      type: 'fill',
      skill: 'Read timelines and chronological order',
      stimulus: civilRightsTimeline,
      stem: 'How many years passed between the *Brown v. Board of Education* decision and the signing of the **Voting Rights Act**?',
      suffix: 'years',
      answer: [11],
      hint: 'Subtract the earlier year from the later year.',
      explain: 'Brown v. Board was decided in **1954**, and the Voting Rights Act was signed in **1965**. 1965 − 1954 = **11 years**.'
    },
    {
      type: 'mc',
      skill: 'Read timelines and chronological order',
      stimulus: civilRightsTimeline,
      stem: 'A student writes: *"Passage of the Voting Rights Act inspired the Montgomery Bus Boycott."* Which fact from the timeline shows this claim is impossible?',
      choices: [
        'The March on Washington happened in August 1963.',
        'The Civil Rights Act was signed one year before the Voting Rights Act.',
        'Brown v. Board was decided by the Supreme Court rather than by Congress.',
        'The boycott began in 1955, nearly ten years before the Voting Rights Act was signed in 1965.'
      ],
      answer: 3,
      hint: 'Can an event cause something that happened before it?',
      why: [
        'This date is accurate but does not compare the two events in the claim.',
        'This compares two laws but says nothing about when the boycott began.',
        'Who decided Brown is not related to the order of the boycott and the Voting Rights Act.',
        'Correct: the boycott came first, and a later event cannot cause an earlier one.'
      ],
      explain: 'The **Montgomery Bus Boycott began in December 1955**, and the **Voting Rights Act was signed in August 1965**, almost ten years later. A cause must come **before** its effect, so the 1965 law could not have inspired the 1955 boycott. Checking chronology is the quickest way to reject a reversed causal claim.'
    },
    {
      type: 'mc',
      skill: 'Distinguish root causes, triggers, and effects',
      stimulus: '**Historical summary (1773–1774):** In December 1773, colonists in Boston dumped chests of British tea into the harbor to protest a tax on tea. In 1774, Parliament responded with the Coercive Acts (called the Intolerable Acts by colonists), which closed Boston Harbor until the tea was paid for and restricted self-government in Massachusetts. Alarmed, delegates from twelve colonies met in Philadelphia in September 1774 as the First Continental Congress to coordinate a response.',
      stem: 'What role do the **Coercive Acts** play in this sequence?',
      choices: [
        'They were an effect of the Boston Tea Party and a cause of the First Continental Congress.',
        'They were the root cause of the Boston Tea Party.',
        'They were an effect of the First Continental Congress.',
        'They were unrelated to both the Tea Party and the Congress.'
      ],
      answer: 0,
      hint: 'Look at what came right before the Coercive Acts and what came right after.',
      why: [
        'Correct: Parliament passed them in response to the Tea Party, and colonists then met in Congress in response to them.',
        'The Coercive Acts came after the Tea Party (1774 vs. 1773), so they could not have caused it.',
        'The Congress met in September 1774 in response to the acts, not the other way around.',
        'The passage links them directly: Parliament "responded" to the Tea Party, and the delegates were "alarmed" by the acts.'
      ],
      explain: 'Historical events often form a **chain**. The Tea Party (1773) led Parliament to pass the **Coercive Acts** (1774), making the acts an **effect**. The acts then alarmed the colonies into forming the **First Continental Congress** (September 1774), making them a **cause** of that next step. One event can be both an effect and a cause.'
    },
    {
      type: 'drag',
      skill: 'Distinguish root causes, triggers, and effects',
      stimulus: '**Practice local history (invented town):** For decades, timber companies around Cedar Hollow cut forests without replanting. Through the 1970s, the shrinking supply of nearby logs drove up costs at the town\'s sawmills, and several small mills shut down. In 1979, a fire destroyed the last remaining sawmill, and its owners chose not to rebuild. By 1990, half of Cedar Hollow\'s residents had moved away, and the local school district merged with a neighboring district.',
      stem: 'Sort each factor into **Long-term Cause**, **Immediate Trigger** or **Effect**.',
      items: [
        'Decades of cutting timber without replanting',
        'Rising log costs at the sawmills through the 1970s',
        'The 1979 fire that destroyed the last sawmill',
        'Half of residents moving away by 1990',
        'The school district merging with a neighboring district'
      ],
      targets: [
        { label: 'Long-term Cause', answer: [0, 1] },
        { label: 'Immediate Trigger', answer: [2] },
        { label: 'Effect', answer: [3, 4] }
      ],
      hint: 'Long-term causes build up over years. A trigger is one sudden event. Effects come afterward.',
      explain: 'Over-cutting and rising log costs built up **over decades**, weakening the town\'s main industry (**long-term causes**). The **1979 fire** was the sudden event that ended sawmill work in town (**immediate trigger**). Population loss and the school merger followed (**effects**). The fire alone does not explain the decline; the industry was already shrinking.'
    },
    {
      type: 'mc',
      skill: 'Distinguish root causes, triggers, and effects',
      stimulus: '**Historical summary (Great Migration):** Between about 1910 and 1970, roughly six million Black Americans moved from the rural South to cities in the North, Midwest and West. In the South, they faced segregation laws, racial violence and limited chances to own land or earn fair wages. Meanwhile, Northern factories needed workers, especially during World War I, when immigration from Europe dropped sharply. Letters from relatives and Black newspapers spread word of jobs in cities such as Chicago and Detroit.',
      stem: 'Which statement best describes the causes of the Great Migration according to the passage?',
      choices: [
        'World War I was the only cause, since migration ended when the war was over.',
        'Black newspapers created the migration by convincing satisfied Southern families to move.',
        'Harsh conditions in the South combined with job opportunities in Northern cities to drive the migration.',
        'Factory owners forced Southern workers to relocate against their will.'
      ],
      answer: 2,
      hint: 'The passage describes factors that pushed people out and factors that pulled them in.',
      why: [
        'The passage says migration continued until about 1970, long after World War I ended in 1918.',
        'The passage describes serious hardships in the South, so families were not simply satisfied; newspapers spread information.',
        'Correct: the passage names "push" factors in the South and "pull" factors in the North working together.',
        'The passage describes factories needing workers, not forced relocation.'
      ],
      explain: 'Major movements usually have **multiple causes**. The passage gives **push factors** (segregation, violence and limited economic opportunity in the South) and **pull factors** (factory jobs, especially when World War I cut European immigration). Letters and newspapers spread information about those opportunities. No single factor explains a movement that lasted about sixty years.'
    },
    {
      type: 'mc',
      skill: 'Separate causation from correlation and sequence',
      stimulus: '**Practice civic data (invented):** A state report finds that cities with more police officers per 10,000 residents also tend to have higher reported crime rates. A blogger concludes: *"Hiring police officers causes crime to rise."*',
      stem: "Which explanation best identifies the flaw in the blogger's conclusion?",
      choices: [
        'The blogger confuses a long-term cause with an immediate trigger.',
        'The causal arrow may run the other way: cities with more crime may hire more officers.',
        'The data come from a state report, which cannot be trusted.',
        'The blogger correctly concludes that police cause crime because the two numbers rise together.'
      ],
      answer: 1,
      hint: 'Which is more likely to come first: a high crime rate or a decision to hire more officers?',
      why: [
        'The issue is not about long-term causes versus triggers; it is about the direction of cause.',
        'Correct: this is reverse causation; high crime is a likely reason cities hire more police.',
        'The report\'s source is not the problem; the data may be accurate while the conclusion is not.',
        'Moving together shows correlation, not that one causes the other.'
      ],
      explain: 'The report shows a **correlation** between police numbers and crime. The blogger assumes police cause crime, but **reverse causation** is more plausible: cities facing higher crime tend to hire more officers. More officers may also record more crimes. Correlation alone cannot show which way the cause runs.'
    },
    {
      type: 'multi',
      skill: 'Separate causation from correlation and sequence',
      stimulus: '**Practice civic claim (invented):** A 2024 county health report shows that towns that opened farmers markets in 2022 had lower adult obesity rates in 2024 than towns without markets. A council member concludes: *"Farmers markets reduce obesity."*',
      stem: 'Which points explain why the council member\'s conclusion is **not yet proven**? Select all that apply.',
      choices: [
        'Towns that opened markets may already have had higher incomes or healthier habits.',
        'Residents who were already active and health-conscious may have been the ones who pushed for markets.',
        'The markets opened in 2022, before the 2024 obesity rates were measured.',
        'The report does not give obesity rates from before 2022, so it cannot show whether the gap existed before the markets opened.',
        'Farmers markets sell fruits and vegetables.'
      ],
      answer: [0, 1, 3],
      hint: 'Look for a hidden third factor, a reversed cause and missing before-and-after evidence.',
      why: [
        'Correct: a third factor such as income could explain both market openings and lower obesity.',
        'Correct: this is possible reverse causation; healthy communities may lead to markets rather than the other way around.',
        'This timing is consistent with the claim; a cause coming first does not make the conclusion flawed.',
        'Correct: without a baseline, the towns might have had lower obesity before any market opened.',
        'This is true but does not address whether markets caused the difference.'
      ],
      explain: 'The report shows a **correlation** at one point in time. Before concluding causation, rule out a **third factor** (income or existing habits), **reverse causation** (healthy residents creating demand for markets) and a **pre-existing gap** (no data from before 2022). The fact that markets came first is necessary for causation but not sufficient to prove it.'
    }
  ]);
})();
