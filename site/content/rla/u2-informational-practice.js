/* Extra practice · Language Arts Unit 2. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u2-informational.js exactly.
   All passages, people, places and numbers are invented, except the founding-document excerpts in r-founding-docs,
   which are exact public-domain text (National Archives transcriptions). */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------- r-purpose-pov ---------- */
  P('r-purpose-pov', [
    {
      type: 'mc',
      skill: 'Identify purpose and point of view',
      stimulus: `**Five Facts About Your Credit Union**

*Flyer from Lakeview Workers Credit Union*

Lakeview Workers Credit Union is owned by its members, not by outside investors. Our basic checking account has no monthly fee and no minimum balance. Members can use more than 30,000 ATMs nationwide without a surcharge. Car loans for members start at 5.9 percent. Stop handing your hard-earned paycheck to big banks that charge you just for having an account. Join Lakeview today.`,
      stem: 'What is the main purpose of this flyer?',
      choices: [
        'To explain how credit unions in general differ from banks',
        'To report the loan rates offered by several local lenders',
        'To persuade readers to become members of Lakeview',
        'To warn readers that big banks are unsafe places for savings'
      ],
      answer: 2,
      hint: 'The title says "facts," but look at the last two sentences. What do they ask the reader to do?',
      why: [
        'Too broad. The flyer describes only Lakeview, not credit unions in general.',
        'Only Lakeview\'s rate is given. No other lenders are compared.',
        'Correct. The facts are chosen to make Lakeview look good, and the flyer ends with "Join Lakeview today."',
        'The flyer says big banks charge fees, not that they are unsafe. This goes beyond the text.'
      ],
      explain: 'Each "fact" is a selling point (no fees, free ATMs, low loan rates), and the flyer ends with a direct call to action: **"Join Lakeview today."** A text can contain true facts and still have a **persuasive** purpose. The tempting trap is "to explain how credit unions differ from banks," but the flyer is about one credit union and wants you to sign up.'
    },
    {
      type: 'dropdown',
      skill: 'Identify purpose and point of view',
      stimulus: `*From a hospital newsletter column by volunteer coordinator Rosa Delgado*

Every Tuesday, retired electrician Frank Ito spends four hours at our front desk. He walks lost visitors to the right elevator, finds wheelchairs for patients who arrive tired, and remembers the names of regulars. Our volunteer program now has 48 members, but we have no one at the desk on weekend mornings, when families visit most. If you can give three hours a month, please call the volunteer office. Few jobs pay you in thank-yous the way this one does.`,
      stem: 'The author\'s main purpose is to [[0]]. Her point of view toward volunteering at the hospital is [[1]].',
      blanks: [
        { options: ['describe the duties of hospital elevator staff', 'recruit new volunteers for weekend shifts', 'thank Frank Ito for his years of service', 'complain that the hospital is understaffed'], answer: 1 },
        { options: ['mixed, because she sees both rewards and burdens', 'neutral, because she only reports facts', 'enthusiastic, because she presents it as rewarding', 'doubtful, because she questions whether it helps'], answer: 2 }
      ],
      hint: 'Find the sentence that asks the reader to do something.',
      explain: 'The column points out a gap ("no one at the desk on weekend mornings") and then asks readers to "please call the volunteer office," so its purpose is to **recruit volunteers**. Frank Ito\'s story is an example that supports that goal, not the main point. The closing line ("Few jobs pay you in thank-yous the way this one does") shows an **enthusiastic** view. Nothing in the column suggests doubt or burdens.'
    },
    {
      type: 'mc',
      skill: 'Use word choice to spot attitude',
      stem: 'Read the sentence from a local column: *"The council\'s so-called streamlining of food-truck permits buried vendors under eleven new forms."* Which words most clearly reveal the writer\'s attitude toward the new permit rules?',
      choices: [
        '"so-called" and "buried"',
        '"council\'s" and "permits"',
        '"food-truck" and "vendors"',
        '"eleven" and "forms"'
      ],
      answer: 0,
      why: [
        'Correct. "So-called" mocks the claim that the rules are simpler, and "buried" suggests vendors are overwhelmed.',
        'These words only name who made the rules and what they cover. They carry no feeling.',
        'These words name the businesses involved. They are neutral labels.',
        'The number is a checkable detail. The attitude comes from the words around it.'
      ],
      explain: 'Look for words that carry feeling beyond their basic meaning. **"So-called"** tells you the writer does not believe the rules really streamline anything. **"Buried"** makes eleven forms sound crushing. Together they show a **critical, sarcastic** attitude. The number "eleven" supports the point, but a number on its own is neutral.'
    },
    {
      type: 'multi',
      skill: 'Use word choice to spot attitude',
      stimulus: 'Employee message-board post: "Management rolled out the new scheduling app on Monday. Since then, we have been forced to wade through a glitchy maze of screens just to swap a shift. The app also sends notifications at 2 a.m."',
      stem: 'Which words or phrases reveal the writer\'s **negative** attitude toward the app? Select all that apply.',
      choices: ['rolled out', 'forced to wade through', 'glitchy maze', 'on Monday', 'swap a shift'],
      answer: [1, 2],
      why: [
        'Not negative. "Rolled out" is a common, neutral way to say a product was introduced.',
        'Negative. "Forced" and "wade through" make using the app sound like a slow struggle.',
        'Negative. "Glitchy" says the app is faulty, and "maze" says it is confusing.',
        'Not negative. A day of the week is a neutral detail.',
        'Not negative. This phrase just names the task the writer wanted to do.'
      ],
      explain: 'Attitude shows up in **loaded words**: words chosen for their feeling. "Forced to wade through" and "glitchy maze" both paint the app as frustrating. "Rolled out," "on Monday" and "swap a shift" simply report what happened. A writer could use them whether they loved the app or hated it.'
    },
    {
      type: 'mc',
      skill: 'Explain why a detail is included',
      stimulus: 'Column: "The county\'s new welding apprenticeship pays trainees $17 an hour while they learn. Twelve months ago, Marcus Bell was stocking shelves overnight for minimum wage. Last week he passed his first certification test and started a full-time job at the shipyard. The county board will vote on Thursday on whether to double the number of apprenticeship slots."',
      stem: 'Why does the writer include the story of Marcus Bell?',
      choices: [
        'To show that the apprenticeship pays more than the shipyard does',
        'To show through one real person what the program can do for workers',
        'To argue that overnight stocking jobs should pay more than minimum wage',
        'To prove that every apprentice finds a full-time job within a year'
      ],
      answer: 1,
      hint: 'The last sentence mentions a vote. How does Marcus\'s story connect to it?',
      why: [
        'The column never compares the apprenticeship wage with the shipyard\'s pay.',
        'Correct. His path from overnight shelf stocking to a shipyard job puts a human face on the program just before the vote.',
        'His old job is mentioned only to show how far he came. The column is not about stocking wages.',
        'One person\'s success cannot prove what happens to every apprentice. This overstates the detail.'
      ],
      explain: 'Writers often include one person\'s story to make a program feel real. Marcus\'s before-and-after shows what the apprenticeship can do, which supports expanding it at Thursday\'s vote. The tempting wrong answer says his story "proves" every apprentice succeeds. A single example illustrates a point but cannot prove a rule.'
    },
    {
      type: 'mc',
      skill: 'Explain why a detail is included',
      stimulus: 'Notice from Fairmont Water Utility: "On Wednesday and Thursday, crews will flush water mains on Birch, Cedar and Elm Avenues between 9 a.m. and 3 p.m. Your tap water may look rusty or cloudy for a few hours afterward. This discolored water is safe to drink, but it can stain light-colored laundry, so wait until your cold tap runs clear before washing clothes."',
      stem: 'Why does the notice include the information about stained laundry?',
      choices: [
        'To admit that flushing the mains could make the water unsafe',
        'To explain why crews will work only during daytime hours',
        'To argue that the utility should replace the old water mains',
        'To give residents a practical problem to avoid and a step to take'
      ],
      answer: 3,
      why: [
        'The notice says the water is safe to drink. The laundry warning is about stains, not safety.',
        'The notice gives the work hours but never explains why they were chosen.',
        'The notice informs residents about routine work. It does not argue for new pipes.',
        'Correct. The detail warns about a real nuisance and tells residents exactly what to do: wait for clear water.'
      ],
      explain: 'This is an informational notice, so its details help residents plan. The laundry sentence names a possible problem (stains) and a simple fix (wait until the cold tap runs clear). The most tempting wrong answer reads it as a safety warning, but the notice says plainly that the water "is safe to drink."'
    },
    {
      type: 'mc',
      skill: 'Explain how rhetorical techniques persuade or emphasize',
      stimulus: 'Tenant association speech: "For three winters, we have filed repair requests, attended meetings and waited. We did not ask for marble countertops. We did not ask for new carpet. We asked for heat."',
      stem: 'How do the short sentences at the end of the speech help the speaker persuade the audience?',
      choices: [
        'They list the improvements the tenants plan to demand next.',
        'They contrast luxuries with a basic need to show how reasonable the request is.',
        'They show that the tenants are unsure which repairs they want most.',
        'They give exact figures on how long repairs have taken.'
      ],
      answer: 1,
      hint: 'Compare "marble countertops" and "new carpet" with "heat." What kind of thing is each?',
      why: [
        'The tenants say they did not ask for countertops or carpet. These are not future demands.',
        'Correct. Repeating "We did not ask for..." before "We asked for heat" makes the request sound modest and hard to refuse.',
        'The speech is very clear: the tenants want heat.',
        'There are no statistics here. "Three winters" is the only time detail, and it appears earlier.'
      ],
      explain: 'The speaker uses **repetition** ("We did not ask for... We did not ask for...") and **contrast**. Luxuries like marble and carpet are set against a basic need, heat. The pattern builds to a short final sentence that lands hard. It makes the tenants seem reasonable and the landlord unreasonable.'
    },
    {
      type: 'mc',
      skill: 'Explain how rhetorical techniques persuade or emphasize',
      stimulus: 'Radio ad for a blood drive: "Picture the emergency room at 2 a.m. A teenager from a car crash is losing blood fast, and the nurse reaches for the shelf and finds it nearly empty. One hour of your Saturday can keep that shelf stocked. Donate at the Grange Hall this weekend."',
      stem: 'Which technique does the ad mainly use in its first two sentences, and why?',
      choices: [
        'A vivid imagined scene, to make listeners feel how urgent the need is',
        'Testimony from a nurse, to prove that the blood shelf is empty',
        'A comparison of two hospitals, to show that one needs more blood',
        'Statistics about past donations, to show the drive has succeeded'
      ],
      answer: 0,
      why: [
        'Correct. "Picture..." asks listeners to imagine a frightening moment, which creates an emotional push to donate.',
        'The nurse is part of an imagined scene. No real nurse is quoted as an expert.',
        'Only one emergency room is described. Nothing is compared.',
        'The ad contains no numbers about donations.'
      ],
      explain: 'The word **"Picture"** signals an imagined scene. Details like "2 a.m.," "losing blood fast" and a "nearly empty" shelf appeal to emotion. They make the need feel urgent and personal. Then the ad offers an easy action ("One hour of your Saturday"). The scene is a hypothetical, not evidence, so choices about testimony or statistics misread it.'
    }
  ]);

  /* ---------- r-structure ---------- */
  const S_HEAT = `**When the Heat Comes Indoors**

*From the Dalton County Health Department newsletter*

(1) Last July, retired bus mechanic Walter Gaines sat in his third-floor apartment as the thermometer on his wall climbed to 94 degrees. He had no air conditioner, and his fan only pushed hot air around. By the second day, he was dizzy and confused. A neighbor found him and called 911.

(2) Walter's story is not rare. During last summer's two heat waves, Dalton County emergency rooms treated 63 people for heat illness, and more than half of them were over 65. Many lived alone in older buildings that trap heat.

(3) This summer, the county will open six cooling centers in libraries and senior centers whenever the temperature is forecast to reach 95 degrees. Free rides to the centers will be available by calling 211. Volunteers will also make daily check-in calls to older residents who sign up.

(4) Some residents have pointed out that the centers are far from the county's rural areas. In response, the county is adding two air-conditioned buses that will park in rural towns during heat waves.

(5) You can help, too. Check on older neighbors when it is hot, and share the 211 number with anyone who might need a ride.`;

  P('r-structure', [
    {
      type: 'mc',
      skill: 'Identify text structure',
      stimulus: S_HEAT,
      stem: 'Which choice best describes how the article as a whole is organized?',
      choices: [
        'Chronological order: it traces one summer\'s events from start to finish.',
        'Compare and contrast: it weighs two counties\' plans for heat waves.',
        'Description: it lists the features of a typical cooling center.',
        'Problem and solution: it shows a danger, then the county\'s response to it.'
      ],
      answer: 3,
      hint: 'Paragraphs 1 and 2 describe something harmful. What do paragraphs 3 and 4 describe?',
      why: [
        'Paragraph 1 tells a short story in time order, but the whole article is not a timeline.',
        'Only Dalton County is discussed. No second county appears.',
        'The centers are mentioned in one paragraph. They are part of the solution, not the whole article.',
        'Correct. Paragraphs 1–2 present the problem (heat illness), and paragraphs 3–5 present responses to it.'
      ],
      explain: 'The article opens with a person harmed by heat and statistics showing the problem is widespread. Then it shifts to what the county will do (cooling centers, rides, check-in calls, buses) and what readers can do. That is **problem and solution**. The chronological trap comes from paragraph 1, which tells a story in time order. That paragraph is a small part of the article, not its overall structure.'
    },
    {
      type: 'mc',
      skill: 'Explain the role of a paragraph',
      stimulus: S_HEAT,
      stem: 'What is the main role of paragraph 1?',
      choices: [
        'It introduces the problem through one person\'s experience to draw readers in.',
        'It gives the statistics that show how widespread heat illness is.',
        'It explains the details of the county\'s new cooling center plan.',
        'It argues that every apartment should be required to have air conditioning.'
      ],
      answer: 0,
      why: [
        'Correct. Walter\'s story is a hook that makes the danger of indoor heat feel real before the article gives numbers.',
        'The statistics (63 people, more than half over 65) appear in paragraph 2.',
        'The plan is described in paragraph 3.',
        'The article never calls for an air-conditioning requirement.'
      ],
      explain: 'Articles often open with a short **anecdote**, a brief true story, to grab attention. Paragraph 2 confirms this role when it says, "Walter\'s story is not rare," and then moves to statistics. Paragraph 1 introduces the problem. The other paragraphs supply the numbers and the solutions.'
    },
    {
      type: 'mc',
      skill: 'Explain the role of a paragraph',
      stimulus: S_HEAT,
      stem: 'How does paragraph 4 relate to paragraph 3?',
      choices: [
        'It gives an example of one of the cooling centers named in paragraph 3.',
        'It raises a concern about the plan in paragraph 3 and explains how the county is addressing it.',
        'It contradicts paragraph 3 by showing that the cooling centers will not open.',
        'It summarizes the main points of the article before it ends.'
      ],
      answer: 1,
      why: [
        'Paragraph 4 is not about any one center. It is about people who live far from all of them.',
        'Correct. "Some residents have pointed out..." names a weakness, and "In response..." gives the county\'s fix: buses in rural towns.',
        'Nothing says the centers will not open. Paragraph 4 adds to the plan.',
        'Paragraph 4 adds new information (the buses), so it is not a summary.'
      ],
      explain: 'The signal phrase **"In response"** shows how the paragraph works. First it states an objection (the centers are far from rural areas). Then it shows how the plan was adjusted. Addressing a concern this way makes the plan look more complete. It does not undo paragraph 3.'
    },
    {
      type: 'mc',
      skill: 'Explain the role of a paragraph',
      stimulus: S_HEAT,
      stem: 'Why does the author end the article with paragraph 5?',
      choices: [
        'To admit that the county\'s plan probably will not work',
        'To add new statistics about heat illness among older adults',
        'To turn from what the county is doing to steps readers can take themselves',
        'To introduce a new problem that the article will not solve'
      ],
      answer: 2,
      why: [
        '"You can help, too" adds to the county\'s plan. It does not doubt it.',
        'Paragraph 5 contains no numbers.',
        'Correct. "You can help, too" shifts the focus to the reader and gives two simple actions.',
        'Checking on neighbors is part of the solution, not a new problem.'
      ],
      explain: 'The words **"You can help, too"** mark a shift from the county\'s actions to the reader\'s. Ending with a clear action for readers is common in public-health writing. Readers leave knowing what to do: check on older neighbors and share the 211 number.'
    },
    {
      type: 'mc',
      skill: 'Identify text structure',
      stimulus: 'The brick building at 400 Mill Street opened in 1921 as a shoe factory that employed 300 workers. After the factory closed in 1974, the building sat empty for nearly two decades. In 1993, a church group rented the first floor for a food pantry. Then, in 2019, a nonprofit developer turned the upper floors into 42 affordable apartments, and the pantry stayed on the ground floor.',
      stem: 'Which structure does this paragraph mainly use?',
      choices: ['Cause and effect', 'Chronological order', 'Problem and solution', 'Compare and contrast'],
      answer: 1,
      hint: 'Look at what begins most of the sentences.',
      why: [
        'The paragraph never explains why one event led to another. It tells what happened next.',
        'Correct. Dates (1921, 1974, 1993, 2019) and the signal word "Then" move the reader through the building\'s history in time order.',
        'An empty building being reused can sound like a solution, but the paragraph never presents a problem to solve. It tells a history.',
        'The paragraph tells the story of one building over time. It does not set two things side by side.'
      ],
      explain: 'Dates in order plus words like **"After"** and **"Then"** signal **chronological order**. The problem-and-solution trap is tempting because the building was empty and later found new uses. But the paragraph never names a problem or argues for a fix. It simply tells the building\'s history in time order.'
    },
    {
      type: 'dropdown',
      skill: 'Use signal words to connect ideas',
      stem: 'Choose the signal word or phrase that best fits each blank.\n\nTenants in units 4B and 4C reported black mold on their bathroom ceilings. [[0]], the building manager hired an inspector. The inspector traced the mold to a leaking roof drain; [[1]], the problem was not caused by tenants\' long showers, as the manager had first suggested. [[2]], the drain was repaired and the ceilings were treated within a week.',
      blanks: [
        { options: ['For example', 'In response', 'In contrast', 'Similarly'], answer: 1 },
        { options: ['therefore', 'for instance', 'meanwhile', 'in addition'], answer: 0 },
        { options: ['On the other hand', 'For instance', 'Finally', 'Even so'], answer: 2 }
      ],
      hint: 'For each blank, ask how the second idea relates to the first: a reaction, a conclusion, a contrast or the last step.',
      explain: '**In response**: hiring an inspector was a reaction to the complaints. **Therefore**: because the mold came from a roof leak, the inspector could conclude it was not caused by showers. **Finally**: the repair is the last step in the sequence. "In contrast," "On the other hand" and "Even so" all signal an opposing idea, and nothing in the paragraph contrasts. "For example" and "for instance" would need an example of something already stated.'
    },
    {
      type: 'multi',
      skill: 'Use signal words to connect ideas',
      stimulus: 'Although the community pool added Saturday swim lessons for adults, few people signed up at first. Many said the 7 a.m. start was too early. However, the pool moved the lessons to 11 a.m. in June. As a result, enrollment doubled, yet several classes still have open spots.',
      stem: 'Which signal words in the paragraph point to a **contrast** between ideas? Select all that apply.',
      choices: ['Although', 'However', 'As a result', 'yet', 'at first'],
      answer: [0, 1, 3],
      why: [
        'Contrast. "Although" sets the new lessons against the low sign-ups.',
        'Contrast. "However" turns from the problem (too early) to a change that addresses it.',
        'Not contrast. "As a result" shows cause and effect: the time change led to higher enrollment.',
        'Contrast. "Yet" sets the doubled enrollment against the classes that are still not full.',
        'Not contrast. "At first" is a time signal that marks the early period.'
      ],
      explain: 'Contrast words signal a turn: **although, however, yet**, but, on the other hand. "As a result" signals cause and effect, and "at first" signals time. Spotting these words helps you follow how an author\'s ideas shift, which GED questions often ask about.'
    },
    {
      type: 'mc',
      skill: 'Use signal words to connect ideas',
      stem: 'Which word best completes the passage? *"Online banking lets customers check their balances at any hour. ______, many older customers still prefer to speak with a teller in person."*',
      choices: ['Therefore', 'For example', 'Nevertheless', 'Similarly'],
      answer: 2,
      why: [
        '"Therefore" signals a result, but preferring a teller is not caused by online banking\'s convenience.',
        'The second sentence is not an example of round-the-clock online access.',
        'Correct. "Nevertheless" means "in spite of that." Some customers prefer tellers despite online banking\'s convenience.',
        '"Similarly" signals a matching idea, but the second sentence pushes against the first.'
      ],
      explain: 'The first sentence names an advantage of online banking. The second says some people still prefer the old way. That is a **contrast**, so you need a word like **Nevertheless** (or However, Even so). "Therefore" is the common trap: it would wrongly claim that the convenience causes the preference for tellers.'
    }
  ]);

  /* ---------- r-arguments ---------- */
  const S_MARKET = `**Keep the Market Open All Year**

*Opinion column from the Fairview Ledger, by vegetable farmer Ana Ruiz*

(1) Every November, the Fairview Farmers Market closes for the season, and it does not reopen until May. The county should let the market move into the fairgrounds exhibit hall for the winter months.

(2) First, a winter market would keep local farms in business. Many of us now grow greens in unheated hoop houses and store potatoes, squash and apples well into spring, but we have nowhere to sell them. In a survey by the market's vendor committee, 23 of the market's 31 vendors said they would sell at a winter market.

(3) Second, a winter market would help families on the east side, where the nearest full grocery store is more than two miles away. During the summer season, the market accepts SNAP benefits and doubles them up to $20 per visit.

(4) The county's own records show that the exhibit hall sits empty on most winter weekends. In nearby Halston County, an indoor winter market averaged 1,200 shoppers each Saturday in its first year. My regular customers tell me all the time that they miss us in January.

(5) Some commissioners worry that heating the hall would cost too much. But at $40 per stall, rent from 23 vendors would bring in $920 each Saturday, which the county's facilities office says would cover heat and cleaning.`;

  P('r-arguments', [
    {
      type: 'mc',
      skill: 'Identify claims, reasons, and counterclaims',
      stimulus: S_MARKET,
      stem: 'What is the author\'s main claim?',
      choices: [
        'Many local farms now grow greens in unheated hoop houses.',
        'The county should let the market operate in the exhibit hall during winter.',
        'Heating the exhibit hall would cost the county too much money.',
        'The east side of Fairview needs a new full grocery store.'
      ],
      answer: 1,
      why: [
        'This is a supporting detail in paragraph 2, not the point the whole column argues.',
        'Correct. Paragraph 1 states the position, and every later paragraph supports it.',
        'This is the commissioners\' worry, a counterclaim that the author rebuts in paragraph 5.',
        'The column mentions the distance to a grocery store to support a winter market. It never calls for a new store.'
      ],
      explain: 'The **claim** is the position the whole argument defends. Here it is stated in paragraph 1, "The county should let the market move into the fairgrounds exhibit hall for the winter months," and the rest of the column gives reasons for it. Choice C is a common trap. It is a claim in the column, but it belongs to the other side.'
    },
    {
      type: 'drag',
      skill: 'Identify claims, reasons, and counterclaims',
      stimulus: S_MARKET,
      stem: 'Drag each statement from the column to its role in the argument.',
      items: [
        'The county should let the market move into the exhibit hall for the winter.',
        'A winter market would keep local farms in business.',
        'A winter market would help families on the east side.',
        'Heating the hall might cost too much.',
        'Rent from 23 vendors would bring in $920 each Saturday, enough to cover heat and cleaning.'
      ],
      targets: [
        { label: 'Claim', answer: [0] },
        { label: 'Reason', answer: [1, 2] },
        { label: 'Counterclaim', answer: [3] },
        { label: 'Rebuttal', answer: [4] }
      ],
      hint: 'The signal words "First," "Second," "Some commissioners worry" and "But" point to the parts.',
      explain: 'The **claim** is the position (move the market indoors for winter). The two **reasons**, marked "First" and "Second," say why: it helps farms and it helps east-side families. The **counterclaim** is the opposing view introduced by "Some commissioners worry." The **rebuttal**, introduced by "But," answers that worry with numbers: 23 × $40 = $920.'
    },
    {
      type: 'mc',
      skill: 'Distinguish strong and weak evidence',
      stimulus: S_MARKET,
      stem: 'Which piece of evidence in the column is the **weakest** support for the author\'s claim?',
      choices: [
        'The vendor committee\'s survey of the market\'s 31 vendors',
        'The attendance at Halston County\'s indoor winter market',
        'The county\'s records about the exhibit hall\'s winter use',
        'The author\'s regular customers telling her they miss the market'
      ],
      answer: 3,
      why: [
        'This survey covers nearly every vendor and gives a specific count, so it is fairly strong.',
        'This is a real result from a similar market. It is not perfect, but it is measurable.',
        'Official records are a checkable source that shows the space is available.',
        'Correct. This is an anecdote from an unknown number of people, reported by someone with a stake in the outcome.'
      ],
      explain: '**Strong evidence** is specific, checkable and drawn from enough cases. The survey, the county records and the Halston numbers all meet that bar. "My regular customers tell me" is **anecdotal**. We do not know how many customers said it, and the author benefits if the market opens. It adds feeling, not proof.'
    },
    {
      type: 'mc',
      skill: 'Match evidence to a specific claim',
      stimulus: S_MARKET,
      stem: 'Which evidence best supports the idea that vendors would actually take part in a winter market?',
      choices: [
        '23 of the market\'s 31 vendors said they would sell at a winter market.',
        'The market accepts SNAP benefits and doubles them up to $20 per visit.',
        'Halston County\'s winter market averaged 1,200 shoppers each Saturday.',
        'The exhibit hall sits empty on most winter weekends.'
      ],
      answer: 0,
      why: [
        'Correct. This evidence is directly about vendors and whether they would show up to sell.',
        'This is about shoppers using benefits, not about vendors.',
        'This is about shoppers in another county. It says nothing about Fairview\'s vendors.',
        'This shows that the space is free, not that vendors want to use it.'
      ],
      explain: 'Match the evidence to the **exact** claim. The claim is about **vendors** taking part, so the best evidence must be about vendors. Only the vendor survey fits. The Halston figure is tempting because it is a strong number, but it measures shoppers in a different county.'
    },
    {
      type: 'mc',
      skill: 'Identify unstated assumptions behind a claim',
      stimulus: S_MARKET,
      stem: 'In paragraph 4, the author mentions Halston County\'s winter market. Which **unstated assumption** must be true for that detail to support her claim?',
      choices: [
        'Halston County has more farms than Fairview does.',
        'Fairview\'s exhibit hall is larger than the building Halston uses.',
        'Fairview shoppers would turn out for a winter market much as Halston shoppers did.',
        'Halston\'s vendors sell exactly the same crops as Fairview\'s vendors.'
      ],
      answer: 2,
      hint: 'The author uses another county\'s success to predict Fairview\'s. What must be similar for that prediction to hold?',
      why: [
        'If Halston had more farms, its example would fit Fairview less well. This works against her argument.',
        'The size of the building is not what makes the comparison work.',
        'Correct. The Halston numbers only matter if Fairview residents would act like Halston residents.',
        'The crops do not need to match exactly. The comparison depends on shoppers coming.'
      ],
      explain: 'An **assumption** is an unstated idea that must be true for the evidence to lead to the claim. The author never says it, but her argument depends on it: what worked in Halston will work in Fairview. If Fairview shoppers were less likely to come out in winter, the Halston figure would tell us little.'
    },
    {
      type: 'mc',
      skill: 'Distinguish strong and weak evidence',
      stimulus: 'A writer claims that offering paid sick leave reduces the spread of flu in workplaces.',
      stem: 'Which evidence would give the **strongest** support for this claim?',
      choices: [
        'A restaurant owner says her staff seem healthier since she began offering sick days.',
        'A study of 200 similar companies found 30 percent fewer flu cases at those offering paid sick leave.',
        'A poll shows that 78 percent of workers would like their employer to offer paid sick leave.',
        'A health official warns that flu season can be dangerous for older workers.'
      ],
      answer: 1,
      why: [
        'One owner\'s impression is an anecdote. "Seem healthier" is not measured.',
        'Correct. This study is large, compares similar companies and measures flu cases, which is the outcome in the claim.',
        'Popularity shows what workers want, not whether sick leave reduces flu.',
        'This is true and from an expert, but it says nothing about sick leave.'
      ],
      explain: 'Strong evidence **measures the outcome in the claim** (flu spread) across **many cases** with a fair comparison. The 200-company study does all three. The poll is a common trap. It has a big number, but it measures opinions, not flu cases.'
    },
    {
      type: 'multi',
      skill: 'Match evidence to a specific claim',
      stimulus: 'Claim: "Opening a second ambulance station on the west side of Carlton would shorten emergency response times there."',
      stem: 'Which pieces of evidence **directly** support this claim? Select all that apply.',
      choices: [
        'Ambulances now take an average of 14 minutes to reach west-side addresses, compared with 7 minutes near the downtown station.',
        'The west side has more city parks than any other part of Carlton.',
        'A county mapping study estimates that a west-side station would put 90 percent of west-side homes within 8 minutes of an ambulance.',
        'Paramedic salaries in Carlton rose 4 percent last year.',
        'When nearby Linwood opened a second station, average response times in the area it served fell by 5 minutes.'
      ],
      answer: [0, 2, 4],
      why: [
        'Supports. It shows that response times are slow on the west side because of distance from the station.',
        'Does not support. Parks have nothing to do with response times.',
        'Supports. It estimates directly how much a new station would shorten response times.',
        'Does not support. Salaries are about cost, not response times.',
        'Supports. A similar city got shorter response times after a second station opened.'
      ],
      explain: 'Ask of each fact: **does it help show that a west-side station would shorten response times?** The current 14-versus-7-minute gap shows the problem. The mapping study predicts the improvement. The Linwood example shows the same change working elsewhere. Parks and salaries may be true, but they are about other topics.'
    },
    {
      type: 'mc',
      skill: 'Identify unstated assumptions behind a claim',
      stimulus: 'Memo: "Trucks waited an average of 50 minutes to unload at our warehouse last month. Once we build a second loading dock, those waits will end."',
      stem: 'Which **unstated assumption** does the memo depend on?',
      choices: [
        'The waits happen mainly because there is only one dock, not because of other problems such as too few unloading staff.',
        'The warehouse received more trucks last month than it did in earlier months.',
        'Building a second dock will cost less than paying drivers for their waiting time.',
        'Truck drivers have complained to the warehouse about the 50-minute waits.'
      ],
      answer: 0,
      hint: 'What would make a second dock useless?',
      why: [
        'Correct. A second dock only ends the waits if the single dock is the cause. If there are too few workers, trucks would still wait.',
        'The memo does not depend on how last month compares with other months.',
        'Cost is not part of the memo\'s reasoning. It only predicts that waits will end.',
        'Complaints do not matter to whether a new dock would solve the problem.'
      ],
      explain: 'To find an assumption, look for the gap between the evidence (long waits) and the conclusion (a second dock will end them). The memo assumes the **cause** of the waits is having only one dock. If the real cause were a staff shortage or slow paperwork, a second dock would not help. That makes this the hidden link the argument needs.'
    }
  ]);

  /* ---------- r-evaluate-args ---------- */
  P('r-evaluate-args', [
    {
      type: 'drag',
      skill: 'Distinguish facts from opinions',
      stem: 'These statements come from a letter about a proposed solar garden. Drag each one to show whether it is a **fact** or an **opinion**.',
      items: [
        'The proposed solar garden would cover 12 acres of the closed Pike Road landfill.',
        'A solar garden is the smartest use of that land anyone could imagine.',
        'The county approved a lease for the site in August.',
        'Residents would be foolish to pass up this chance.',
        'Under the plan, subscribing households would receive a monthly credit on their electric bills.'
      ],
      targets: [
        { label: 'Fact', answer: [0, 2, 4] },
        { label: 'Opinion', answer: [1, 3] }
      ],
      explain: 'A **fact** can be checked against a record: the acreage, the lease approval date and the terms of the plan can all be looked up. An **opinion** is a judgment that people could reasonably disagree with. "Smartest use... anyone could imagine" and "would be foolish" are judgment words. The bill-credit sentence describes what the plan says, which can be checked in the plan itself.'
    },
    {
      type: 'mc',
      skill: 'Distinguish facts from opinions',
      stem: 'These sentences come from a tenants\' newsletter. Which statement is an **opinion** even though it includes a number?',
      choices: [
        'The building\'s rent will rise 3 percent on June 1.',
        'Forty tenants attended Tuesday\'s meeting about the increase.',
        'A 3 percent rent increase is an unfair burden on families already struggling.',
        'The last rent increase, in 2022, was 5 percent.'
      ],
      answer: 2,
      hint: 'A number does not make a sentence a fact. Look for a word that judges.',
      why: [
        'This can be checked in the lease notice, so it is a fact.',
        'Attendance can be counted, so this is a fact.',
        'Correct. "Unfair burden" is a judgment. Others could argue that 3 percent is reasonable.',
        'This can be checked in past rent records, so it is a fact.'
      ],
      explain: 'Writers often mix numbers with judgments so that opinions look like facts. The 3 percent figure can be checked, but calling it an **"unfair burden"** is a value judgment. On the GED, look for words such as *unfair, best, terrible* and *should*. They signal opinion even when a statistic appears in the same sentence.'
    },
    {
      type: 'mc',
      skill: 'Judge whether evidence is relevant and sufficient',
      stimulus: 'Council member: "We should require helmets for everyone who rides the city\'s rental e-scooters. Last year, three scooter batteries overheated and caught fire while charging in the city\'s storage garage."',
      stem: 'What is the main problem with the council member\'s evidence?',
      choices: [
        'It comes from a council member, who has a reason to exaggerate.',
        'It is about battery fires during charging, which helmets on riders would not prevent.',
        'It includes too many statistics for listeners to follow.',
        'It describes events from last year, which are too old to matter.'
      ],
      answer: 1,
      why: [
        'Rejecting evidence because of who said it is itself faulty reasoning. The problem is what the evidence shows.',
        'Correct. The fires happened in a garage with no riders, so they are not relevant to a rule about helmets.',
        'There is only one number (three fires). That is not too many.',
        'Last year\'s events can still be relevant. Age is not the issue here.'
      ],
      explain: 'Evidence must be **relevant**: it must connect to the claim. A helmet rule protects riders from head injuries in crashes. Battery fires in a storage garage are a real safety issue, but a different one. They might support a rule about charging, not about helmets.'
    },
    {
      type: 'mc',
      skill: 'Judge whether evidence is relevant and sufficient',
      stimulus: 'Newsletter: "The city\'s new pothole hotline is clearly working. At last week\'s council meeting, three residents said their potholes were fixed quickly."',
      stem: 'Which additional evidence would best make this argument **sufficient**?',
      choices: [
        'A fourth resident\'s email praising the hotline\'s friendly operators',
        'The number of calls the hotline received in its first week',
        'The hotline\'s phone number and its hours of operation',
        'City records showing that average repair time fell from 21 days to 6 days across all districts since the hotline began'
      ],
      answer: 3,
      why: [
        'One more anecdote is still too little evidence, and friendliness is not the same as faster repairs.',
        'A count of calls shows that people used the hotline, not that potholes were fixed faster.',
        'Contact details do not show any results.',
        'Correct. Citywide records over time measure the actual outcome: how fast potholes get fixed.'
      ],
      explain: '**Sufficient** evidence covers enough cases to support the conclusion. Three comments at one meeting are too few, and the residents who showed up may not be typical. Repair records for **all districts** over many months measure whether repairs actually got faster. The call count is a common trap because it is a number, but it measures use, not results.'
    },
    {
      type: 'mc',
      skill: 'Check source credibility and cherry-picked data',
      stimulus: `Newsletter from Parkside Apartments management: "Since our new maintenance manager started in October, repair complaints have been cut in half, from 22 to 11!"

| Month | Repair complaints |
|---|---|
| July | 9 |
| August | 10 |
| September | 22 |
| October | 11 |
| November | 10 |`,
      stem: 'Why is the newsletter\'s claim misleading?',
      choices: [
        'It compares October with an unusually high month, and complaints only returned to their usual level.',
        'It uses counts instead of percentages, which makes the drop look smaller than it was.',
        'Complaints actually rose from September to October.',
        'The table shows complaints rising steadily from July through November.'
      ],
      answer: 0,
      hint: 'Look at July and August. What was a normal month before September?',
      why: [
        'Correct. July and August had 9 and 10 complaints. September\'s 22 was a spike, and October and November look like normal months again.',
        'The newsletter does give the counts (22 to 11), and calling it "cut in half" makes the drop look as big as possible, not smaller.',
        'Complaints fell from 22 to 11, so they did not rise.',
        'The numbers go up in September and down again after. They do not rise steadily.'
      ],
      explain: 'This is **cherry-picking**: choosing a starting point that makes the result look impressive. Measured from the September spike, the drop looks huge. But compared with July and August (9 and 10), October and November (11 and 10) are about the same. The data do not show that the new manager improved anything.'
    },
    {
      type: 'mc',
      skill: 'Check source credibility and cherry-picked data',
      stimulus: 'Article: "A new study finds that drinking two cans of PeakCharge energy drink a day improves workers\' focus. The study was paid for by PeakCharge\'s parent company, and it tested 20 volunteers for one week."',
      stem: 'Which detail gives the **strongest** reason to question the study\'s conclusion?',
      choices: [
        'The study looked at workers\' focus rather than their energy.',
        'The company that sells the drink paid for the study, which tested only 20 people for one week.',
        'The study measured the effects of two cans a day instead of one.',
        'The study was reported in a news article rather than in a book.'
      ],
      answer: 1,
      why: [
        'Focus is a reasonable thing to measure. Choosing it does not make the study unreliable.',
        'Correct. The funder profits from a positive result, and a small, short study is weak evidence.',
        'The dose is part of the study\'s design, not a sign that it is unreliable.',
        'Studies are often reported in the news. The format does not decide credibility.'
      ],
      explain: 'When judging a source, ask **who paid for it and why**, and **how much evidence it gathered**. A company studying its own product has a stake in the result. Twenty people for one week is also too small and short to support a broad claim about workers. Neither proves the study wrong, but together they are the strongest reasons for doubt.'
    },
    {
      type: 'mc',
      skill: 'Spot faulty reasoning',
      stimulus: 'Ad for a city parking app: "ParkNow is the most reliable parking app in the city, because no other app is as dependable as ParkNow."',
      stem: 'What kind of faulty reasoning does this ad use?',
      choices: [
        'Bandwagon: it says the app is popular, so you should use it.',
        'Ad hominem: it attacks the makers of other apps.',
        'Slippery slope: it predicts a chain of disasters without the app.',
        'Circular reasoning: its reason just restates its claim.'
      ],
      answer: 3,
      why: [
        'The ad never mentions how many people use ParkNow.',
        'The ad says nothing about the people behind other apps.',
        'The ad predicts no chain of events.',
        'Correct. "Most reliable" and "no other app is as dependable" say the same thing, so no real evidence is given.'
      ],
      explain: '**Circular reasoning** uses the claim as its own proof. "Most reliable" and "no other app is as dependable" mean the same thing, so the "because" adds nothing. Real support would be evidence such as crash rates, accuracy tests or user ratings.'
    },
    {
      type: 'dropdown',
      skill: 'Spot faulty reasoning',
      stem: 'Statement 1: *"Either voters approve the new stadium tax, or downtown will become a ghost town."*\n\nStatement 2: *"More than 10,000 of your neighbors have already signed the petition, so you should support the stadium tax too."*\n\nStatement 1 uses [[0]]. Statement 2 uses [[1]].',
      blanks: [
        { options: ['a false choice (either/or)', 'a bandwagon appeal', 'an ad hominem attack', 'circular reasoning'], answer: 0 },
        { options: ['an ad hominem attack', 'a bandwagon appeal', 'a false choice (either/or)', 'circular reasoning'], answer: 1 }
      ],
      explain: '**Statement 1** offers only two outcomes, the tax or a ghost town, and ignores other ways to support downtown. That is a **false choice**. **Statement 2** says you should agree because many others do. That is a **bandwagon appeal**: how many people signed tells you nothing about whether the tax is a good idea. Neither statement attacks a person, and neither simply restates its own claim.'
    }
  ]);

  /* ---------- r-compare-texts ---------- */
  const S_BLOWER = `**Passage A**

*From a Westbrook County Health Department bulletin for residents*

Gas-powered leaf blowers are among the loudest tools used in our neighborhoods. Many models produce more than 90 decibels at the operator's ear, a level that can damage hearing with regular use. Their small two-stroke engines also release exhaust that can irritate the lungs. The department recommends that the county phase out gas leaf blowers by 2028. Residents and businesses that switch to battery-powered models would receive a $150 rebate per blower. Small businesses that show financial hardship could apply for one extra year.

---

**Passage B**

*From a letter to the Westbrook County Commissioners by landscaping company owner Luis Ortega*

My crews know better than anyone how loud gas blowers are; we wear ear protection every day. I support moving to quieter equipment. But a commercial battery blower costs about $600, and each battery lasts about 40 minutes. To get through an eight-hour day, every crew member needs six batteries at $250 each. A $150 rebate does not cover even one battery. I am asking the commissioners to give businesses until 2031 and to set a larger rebate for commercial equipment.`;

  P('r-compare-texts', [
    {
      type: 'mc',
      skill: 'Identify agreement and differences',
      stimulus: S_BLOWER,
      stem: 'On which point do **both** passages agree?',
      choices: [
        'Gas leaf blowers are loud enough to be a real problem.',
        'The gas blower phase-out should be finished by 2028.',
        'A $150 rebate is enough to make switching affordable.',
        'Battery blowers cannot do a full day\'s work.'
      ],
      answer: 0,
      why: [
        'Correct. Passage A cites 90-decibel noise, and Passage B says crews wear ear protection every day.',
        'Only Passage A supports 2028. Passage B asks for 2031.',
        'Passage A offers the rebate, but Passage B says it does not cover even one battery.',
        'Passage B says crews need extra batteries, not that battery blowers cannot finish the day.'
      ],
      explain: 'To find agreement, look for a point **each** author accepts. Passage A calls gas blowers "among the loudest tools," and Ortega says his crews "know better than anyone how loud gas blowers are." He even supports "moving to quieter equipment." The two passages disagree about how fast to switch and how much help to give, not about the noise.'
    },
    {
      type: 'mc',
      skill: 'Identify agreement and differences',
      stimulus: S_BLOWER,
      stem: 'What is the main **disagreement** between the two passages?',
      choices: [
        'Whether gas leaf blowers can harm the hearing of the people using them',
        'Whether battery-powered blowers are quieter than gas models',
        'Whether the county should move away from gas blowers at all',
        'How quickly businesses must switch and how much help they should get'
      ],
      answer: 3,
      why: [
        'Ortega accepts the noise problem; his crews wear ear protection.',
        'Both treat battery models as the quieter option.',
        'Ortega says, "I support moving to quieter equipment," so both want the change.',
        'Correct. Passage A proposes 2028 and $150. Passage B asks for 2031 and a larger rebate.'
      ],
      explain: 'Paired passages often agree on the problem and differ on the solution. Here both accept that gas blowers are too loud and support switching. The conflict is over **timing and cost**: 2028 versus 2031, and whether $150 is enough when one battery costs $250.'
    },
    {
      type: 'drag',
      skill: 'Track evidence across two texts',
      stimulus: S_BLOWER,
      stem: 'Drag each detail to show where it appears.',
      items: [
        'Gas blowers release exhaust that can irritate the lungs.',
        'A commercial battery lasts about 40 minutes.',
        'Businesses with financial hardship could get one extra year.',
        'Gas blowers are very loud.',
        'Each crew member would need six batteries for a full day.'
      ],
      targets: [
        { label: 'Passage A only', answer: [0, 2] },
        { label: 'Passage B only', answer: [1, 4] },
        { label: 'Both passages', answer: [3] }
      ],
      explain: 'Passage A, the health bulletin, gives the **health** facts (exhaust) and the **policy** details (hardship extension). Passage B, the business owner, gives the **cost and workday** facts (40-minute batteries, six per worker). Only the noise problem appears in both: 90 decibels in A, daily ear protection in B.'
    },
    {
      type: 'mc',
      skill: 'Track evidence across two texts',
      stimulus: S_BLOWER,
      stem: 'Which detail in Passage B most directly challenges Passage A\'s plan to offer a $150 rebate per blower?',
      choices: [
        'Ortega\'s crews wear ear protection every day.',
        'A single battery costs about $250.',
        'Ortega supports moving to quieter equipment.',
        'Ortega asks for a deadline of 2031.'
      ],
      answer: 1,
      why: [
        'This detail supports A\'s point about noise. It does not challenge the rebate.',
        'Correct. If one battery costs $250 and each worker needs six, a $150 rebate covers only a small share of the cost.',
        'This agrees with Passage A\'s goal.',
        'The deadline challenges A\'s 2028 timeline, not the rebate amount.'
      ],
      explain: 'To track evidence across texts, match each detail to the point it answers. The rebate is about **money**, so the challenge must be about cost. The $250 battery price, plus the need for six batteries per worker, shows that $150 falls far short. The 2031 request challenges a different part of the plan.'
    },
    {
      type: 'mc',
      skill: 'Predict how one author would respond',
      stimulus: S_BLOWER,
      stem: 'How would the author of Passage A most likely respond to Ortega\'s request for more time?',
      choices: [
        'By rejecting any delay, since hearing damage cannot be undone',
        'By agreeing that gas blowers are not as loud as people think',
        'By noting that small businesses facing hardship can already apply for an extra year',
        'By arguing that landscapers should stop using leaf blowers entirely'
      ],
      answer: 2,
      hint: 'Look at the last sentence of Passage A.',
      why: [
        'Passage A already allows some delay, so a total refusal does not fit.',
        'Passage A says the opposite: gas blowers are among the loudest tools.',
        'Correct. Passage A already includes a one-year hardship extension, which partly answers Ortega\'s concern.',
        'Passage A recommends switching to battery blowers, not giving up blowers.'
      ],
      explain: 'Base a predicted response on what the author **already said**. Passage A ends with "Small businesses that show financial hardship could apply for one extra year." The health department would most likely point Ortega to that option. A one-year extension (to 2029) still falls short of his 2031 request. The extreme answers go beyond anything in Passage A.'
    },
    {
      type: 'mc',
      skill: 'Predict how one author would respond',
      stimulus: '**Passage A (Hospital administrator):** "Moving nurses from 8-hour to 12-hour shifts cut patient handoffs from three per day to two, and each handoff is a chance for important information to be missed."\n\n**Passage B (Night-shift nurse):** "In the last two hours of a 12-hour shift, I catch myself rereading medication orders two or three times because I am so tired."',
      stem: 'How would the nurse in Passage B most likely respond to the administrator\'s argument?',
      choices: [
        'Fewer handoffs may help, but fatigue late in a long shift creates its own risk of mistakes.',
        'Handoffs never cause mistakes, so the change to 12-hour shifts was pointless.',
        'Twelve-hour shifts give nurses more days off, which makes up for the tiredness.',
        'Hospitals should return to 8-hour shifts with four handoffs a day.'
      ],
      answer: 0,
      why: [
        'Correct. The nurse does not deny the handoff point but describes a new risk: tired nurses rereading orders.',
        'Too extreme. The nurse never says handoffs are safe.',
        'Days off are never mentioned in either passage.',
        'Eight-hour shifts create three handoffs a day, not four, and the nurse proposes no specific schedule.'
      ],
      explain: 'The nurse\'s experience points to a **counterpoint**: fewer handoffs reduce one kind of error, but exhaustion may create another. The best prediction stays close to what the nurse actually says. Choices that deny the administrator\'s point entirely, or bring in new topics such as days off, go beyond the text.'
    },
    {
      type: 'mc',
      skill: 'Compare format, audience, and historical era',
      stimulus: '**Text 1:** *Public notice posted by the Board of Health, city of Ashworth, August 1902 (fictional historical-style document)*\n\n"NOTICE TO ALL HOUSEHOLDERS. Owing to the present prevalence of typhoid fever in the Third Ward, all persons are hereby urged to boil every drop of water used for drinking or cooking for not less than ten minutes. Milk shall be purchased only from dairies bearing the Board\'s seal. By order of the Board."\n\n**Text 2:** *Text-message alert from Ashworth Water Utility (2025)*\n\n"BOIL WATER ADVISORY: Wards 3 & 4. Boil tap water 1 min before drinking/cooking. Details at the utility website. Reply STOP to opt out."',
      stem: 'How do the two texts mainly differ?',
      choices: [
        'Text 1 warns that the water is unsafe, while Text 2 says the water is safe.',
        'Text 1 is written for doctors, while Text 2 is written for children.',
        'Text 1 gives a shorter boiling time than Text 2.',
        'Text 1 is a formal printed notice with old-fashioned wording, while Text 2 is a brief phone alert that uses abbreviations.'
      ],
      answer: 3,
      why: [
        'Both texts tell people to boil their water, so both treat it as unsafe.',
        'Both are addressed to the general public: "all householders" and phone subscribers.',
        'Text 1 says ten minutes, which is longer than Text 2\'s one minute.',
        'Correct. Phrases like "Owing to the present prevalence" and "hereby" fit a posted 1902 notice, while "1 min" and "Reply STOP" fit a modern text alert.'
      ],
      explain: 'Both texts give the same basic warning (boil your water) to the same audience (local residents). What differs is the **format and era**. The 1902 notice uses formal, wordy legal language suited to a posted bulletin. The 2025 alert squeezes the message into a few words, with abbreviations and a pointer to more details online. When comparing texts from different times, look at how the medium shapes the language.'
    },
    {
      type: 'dropdown',
      skill: 'Compare format, audience, and historical era',
      stimulus: S_BLOWER,
      stem: 'Passage A is written for [[0]], while Passage B is addressed to [[1]]. Compared with Passage A, Passage B relies more on [[2]].',
      blanks: [
        { options: ['county residents in general', 'landscaping crews', 'county commissioners', 'battery manufacturers'], answer: 0 },
        { options: ['county residents in general', 'Health Department staff', 'county commissioners', 'other landscaping company owners'], answer: 2 },
        { options: ['health research about hearing', 'the writer\'s own work experience and costs', 'comparisons with other counties', 'quotations from medical experts'], answer: 1 }
      ],
      explain: 'The source lines tell you the audience. Passage A is "a Health Department bulletin **for residents**." Passage B is "a letter **to the Westbrook County Commissioners**," which is why it ends with a direct request to them. Ortega supports his case with **first-hand experience** ("My crews...") and the costs he faces. Passage A relies on health facts such as decibel levels and exhaust.'
    }
  ]);

  /* ---------- r-text-graphics ---------- */
  const S_JOBS = `**Harlow County Workforce Center: Spring Update**

Our new evening hours, added on March 1, are paying off. Total visits rose every month this spring, and evening visitors now make up nearly half of all our traffic.

| Month | Daytime visits | Evening visits (after 5 p.m.) | Total visits |
|---|---|---|---|
| January | 820 | none (no evening hours) | 820 |
| February | 790 | none (no evening hours) | 790 |
| March | 760 | 210 | 970 |
| April | 740 | 330 | 1,070 |
| May | 755 | 395 | 1,150 |`;

  P('r-text-graphics', [
    {
      type: 'mc',
      skill: 'Read labels, units, and scales accurately',
      stimulus: S_JOBS,
      stem: 'According to the table, how many **evening** visits did the center have in **April**?',
      choices: ['740', '330', '1,070', '395'],
      answer: 1,
      why: [
        '740 is April\'s daytime visits. Check the column heading.',
        'Correct. The April row under "Evening visits (after 5 p.m.)" shows 330.',
        '1,070 is April\'s total, which includes daytime visits.',
        '395 is the evening figure for May, not April.'
      ],
      explain: 'Find the row (April) and the column (Evening visits), then read where they meet: **330**. The wrong choices come from the right row but the wrong column (740, 1,070) or the right column but the wrong row (395).'
    },
    {
      type: 'fill',
      skill: 'Read labels, units, and scales accurately',
      stimulus: S_JOBS,
      stem: 'How many more **total** visits did the center have in May than in February? Type a number.',
      answer: [360, '360'],
      unit: 'visits',
      hint: 'Use the "Total visits" column for both months, then subtract.',
      explain: 'May total = 1,150. February total = 790. 1,150 − 790 = **360** more visits. Be sure to use the Total column. Using daytime visits (755 − 790) would give a drop of 35 instead.'
    },
    {
      type: 'mc',
      skill: 'Tell whether a graphic confirms, contradicts, or extends text',
      stimulus: S_JOBS,
      stem: 'How does the table relate to the two claims in the update?',
      choices: [
        'It confirms both claims.',
        'It contradicts both claims.',
        'It confirms that total visits rose each spring month but contradicts the claim that evening visitors are nearly half.',
        'It confirms that evening visitors are nearly half but contradicts the claim that total visits rose.'
      ],
      answer: 2,
      hint: 'In May, what fraction of 1,150 is 395?',
      why: [
        'The second claim does not hold: 395 out of 1,150 is about one-third.',
        'The first claim does hold: totals went 970, then 1,070, then 1,150.',
        'Correct. Totals rose in March, April and May, but evening visits were only about 34 percent of May\'s total.',
        'This reverses the evidence. Totals did rise, and evening visits were not nearly half.'
      ],
      explain: 'Check each claim separately. **Claim 1:** spring totals were 970, 1,070 and 1,150, so they rose every month (confirmed). **Claim 2:** in May, evening visits were 395 ÷ 1,150 ≈ 0.34, or about one-third, well short of half (contradicted). A graphic can support one part of a text and undercut another.'
    },
    {
      type: 'mc',
      skill: 'Avoid chart-reading and causation traps',
      stimulus: S_JOBS,
      stem: 'A reader concluded: *"Adding evening hours pulled people away from daytime visits."* Why is this conclusion **not** supported by the table?',
      choices: [
        'Daytime visits were already falling in February, before evening hours began, and the table does not show why people chose a time.',
        'Daytime visits actually rose every month from January through May.',
        'Evening visits were higher than daytime visits in every month shown.',
        'The table shows only total visits, so daytime and evening visits cannot be compared.'
      ],
      answer: 0,
      why: [
        'Correct. Daytime visits dropped from 820 to 790 before any evening hours existed, so another cause may be at work.',
        'Daytime visits fell from 820 to 740 before ticking up to 755. They did not rise every month.',
        'Evening visits never passed daytime visits. The highest was 395, against 755.',
        'The table has separate daytime and evening columns.'
      ],
      explain: 'Two things happening at the same time does not prove one caused the other. Daytime visits were **already falling** (820 to 790) before March 1, so the decline may have another cause. The table also counts visits. It cannot show whether any particular person switched from day to evening.'
    },
    {
      type: 'multi',
      skill: 'Tell whether a graphic confirms, contradicts, or extends text',
      stimulus: `*From the Cedar Hills Animal Shelter annual report:* "Our fee-free adoption weekends, held in June and September, were a big success. Each event month saw more adoptions than any other month of the year."

| Month | Adoptions |
|---|---|
| April | 31 |
| May | 34 |
| June | 58 |
| July | 36 |
| August | 33 |
| September | 52 |
| October | 30 |`,
      stem: 'Which statements are supported by the report and table? Select all that apply.',
      choices: [
        'June had more adoptions than any other month shown.',
        'September had the second-highest number of adoptions shown.',
        'The table confirms that each event month beat every month of the entire year.',
        'July had more adoptions than May.',
        'The fee-free weekend caused every adoption in June.'
      ],
      answer: [0, 1, 3],
      why: [
        'Supported. June\'s 58 is the highest number in the table.',
        'Supported. September\'s 52 is second only to June\'s 58.',
        'Not supported. The table shows only April through October, so it cannot confirm a claim about the whole year.',
        'Supported. July had 36 and May had 34.',
        'Not supported. Some June adoptions would likely have happened anyway, since other months had 30 or more.'
      ],
      explain: 'The table **confirms** the report for the months it shows: June (58) and September (52) are the top two. But the report claims "any other month of the year," and the table leaves out January–March and November–December. A graphic can only confirm what it actually covers. And a high month does not mean the event caused every adoption that month.'
    },
    {
      type: 'mc',
      skill: 'Avoid chart-reading and causation traps',
      stimulus: `| Clinic | Scheduled appointments (March) | No-show rate |
|---|---|---|
| Northgate | 2,000 | 10% |
| Southgate | 400 | 20% |

A report states: "Southgate had more missed appointments than Northgate in March."`,
      stem: 'Is the report\'s statement supported by the table?',
      choices: [
        'Yes, because Southgate\'s no-show rate is twice Northgate\'s.',
        'No. Northgate missed about 200 appointments and Southgate about 80, so Northgate had more.',
        'No, because the two clinics missed the same number of appointments.',
        'Yes, because Southgate scheduled fewer appointments overall.'
      ],
      answer: 1,
      hint: 'A rate is not a count. Multiply each rate by that clinic\'s number of appointments.',
      why: [
        'This confuses a percentage with a count. A higher rate on fewer appointments can still mean fewer misses.',
        'Correct. 10% of 2,000 = 200, and 20% of 400 = 80.',
        'The counts are 200 and 80, which are not equal.',
        'Having fewer appointments makes it harder, not easier, to have more misses.'
      ],
      explain: 'Turn each rate into a count: Northgate 0.10 × 2,000 = **200** missed; Southgate 0.20 × 400 = **80** missed. Southgate has a higher **rate**, but Northgate has more missed **appointments**. Mixing up percentages and totals is a common chart trap on the GED.'
    },
    {
      type: 'mc',
      skill: 'Read labels, units, and scales accurately',
      stimulus: `**Water Use at Fenwick Community Garden (in thousands of gallons)**

| Month | Water used |
|---|---|
| June | 48 |
| July | 63 |
| August | 57 |`,
      stem: 'How many more **gallons** of water did the garden use in July than in June?',
      choices: ['15 gallons', '111,000 gallons', '1,500 gallons', '15,000 gallons'],
      answer: 3,
      hint: 'Read the title carefully. What does each number in the table stand for?',
      why: [
        'This ignores the title, which says the numbers are in thousands of gallons.',
        'This adds June and July (48 + 63) instead of finding the difference.',
        'This multiplies by 100 instead of 1,000.',
        'Correct. 63 − 48 = 15 thousand gallons, or 15,000 gallons.'
      ],
      explain: 'The title says the values are **in thousands of gallons**. July − June = 63 − 48 = 15, and 15 thousand gallons = **15,000 gallons**. Always check titles and column headings for units like "in thousands" or "in millions" before you answer.'
    },
    {
      type: 'dropdown',
      skill: 'Tell whether a graphic confirms, contradicts, or extends text',
      stimulus: `*From the Port Calder Gazette:* "Since the ferry added an 8:15 a.m. departure in 2023, more commuters are taking the ferry to work on weekday mornings."

| Year | Average weekday morning riders | Share of riders using a monthly pass |
|---|---|---|
| 2022 | 410 | 35% |
| 2023 | 520 | 48% |
| 2024 | 600 | 57% |`,
      stem: 'The rider counts in the table [[0]] the article\'s claim that more commuters are taking the ferry. The monthly-pass column [[1]] the article by adding information it does not mention.',
      blanks: [
        { options: ['confirm', 'contradict', 'do not relate to'], answer: 0 },
        { options: ['contradicts', 'extends', 'repeats'], answer: 1 }
      ],
      explain: 'Morning riders rose from 410 to 520 to 600, which **confirms** the article\'s claim. The article never mentions monthly passes, so the pass column **extends** it with new information: a growing share of riders are regulars. Note that the table shows more riders after the new departure, but by itself it cannot prove that the 8:15 trip caused the rise.'
    }
  ]);

  /* ---------- r-founding-docs ---------- */
  const S_FOURTH = `*From the Fourth Amendment to the U.S. Constitution (1791):*

"The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized."`;

  P('r-founding-docs', [
    {
      type: 'mc',
      skill: 'Break long old-fashioned sentences into plain English',
      stimulus: S_FOURTH,
      stem: 'Which choice best restates the amendment in plain English?',
      choices: [
        'Police may search any home, as long as they explain their reasons afterward.',
        'People are protected from unreasonable searches, and a warrant needs a good reason, a sworn statement and a specific description of what will be searched or taken.',
        'People must allow searches of their papers whenever a government official swears an oath.',
        'Houses are protected from searches, but people and their belongings are not.'
      ],
      answer: 1,
      hint: 'Split the sentence at "and no Warrants shall issue." What does each half say?',
      why: [
        'The amendment requires reasons before a warrant is issued, not an explanation afterward.',
        'Correct. The first half protects against unreasonable searches. The second half lists what a warrant requires.',
        'This reverses the meaning. The oath is one limit on warrants, not a power to search at will.',
        'The amendment protects "persons, houses, papers, and effects," which includes people and their belongings.'
      ],
      explain: 'Break the long sentence into parts. (1) "The right of the people to be secure... against unreasonable searches and seizures, shall not be violated" means people are protected from unreasonable searches. (2) "No Warrants shall issue, but upon probable cause, supported by Oath..., and particularly describing..." means a warrant needs a good reason, a sworn statement and specific details. The word *but* here means "except," which is easy to misread.'
    },
    {
      type: 'mc',
      skill: 'Decode key founding-document terms',
      stimulus: S_FOURTH,
      stem: 'As it is used in the amendment, what does **probable cause** mean?',
      choices: [
        'A reasonable basis, supported by facts, for believing a crime is involved',
        'A personal dislike of the person who will be searched',
        'A hunch that may or may not have any facts behind it',
        'Written permission from the owner of the property'
      ],
      answer: 0,
      why: [
        'Correct. "Probable" means likely, so probable cause is a fact-based reason to believe a search will find evidence of a crime.',
        'Personal feelings are exactly what this requirement is meant to rule out.',
        'A hunch without facts is not enough. "Probable" means likely, not merely possible.',
        'If the owner gives permission, no warrant is needed. Probable cause is what a warrant requires.'
      ],
      explain: 'Use the parts of the term: **probable** means "likely," and **cause** means "reason." Probable cause is a fact-based reason to believe a crime has happened or that evidence will be found. The amendment also requires it to be "supported by Oath or affirmation," which shows it must rest on stated facts, not feelings or hunches.'
    },
    {
      type: 'dropdown',
      skill: 'Decode key founding-document terms',
      stimulus: '*From the Fifth Amendment to the U.S. Constitution (1791):*\n\n"nor shall private property be taken for public use, without just compensation."',
      stem: 'In this clause, **public use** means [[0]], and **just compensation** means [[1]].',
      blanks: [
        { options: ['a purpose that serves the community, such as a road or school', 'property that is open to the public at all hours', 'anything a private company wants to build', 'use of the property by the owner\'s family'], answer: 0 },
        { options: ['a tax the owner must pay', 'a court ruling against the owner', 'a fair payment to the owner', 'an official apology from the government'], answer: 2 }
      ],
      hint: 'Here, "just" is not the word meaning "only." Think of the word "justice."',
      explain: '**Public use** means using the land for something that serves the public, such as a highway, a school or a water line. **Just compensation** means fair payment. *Just* here comes from "justice" (fair), and *compensation* means payment for a loss. In plain English: the government may take private property for public projects only if it pays the owner a fair price.'
    },
    {
      type: 'mc',
      skill: 'Decode key founding-document terms',
      stimulus: '*From the Eighth Amendment to the U.S. Constitution (1791):*\n\n"Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted."',
      stem: 'What does **excessive** mean as it is used in this amendment?',
      choices: [
        'Required by law',
        'Unusual or rare',
        'Too large; more than is reasonable',
        'Paid in advance'
      ],
      answer: 2,
      why: [
        'If excessive meant "required by law," the amendment would contradict itself by banning what the law requires.',
        'This confuses "excessive" with "unusual," a separate word in the same sentence.',
        'Correct. Excessive bail or fines are amounts far greater than what is fair for the situation.',
        'Bail is paid before trial, but "excessive" describes the amount, not when it is paid.'
      ],
      explain: '**Excessive** comes from "excess," meaning more than is needed. The amendment bars courts from setting bail or fines that are unreasonably high. The word "unusual" appears later in the sentence with a different meaning, so choosing it is a common mix-up.'
    },
    {
      type: 'mc',
      skill: 'Connect excerpts to core democratic ideas',
      stimulus: '*From Article VI of the U.S. Constitution (1787):*\n\n"This Constitution, and the Laws of the United States which shall be made in Pursuance thereof; and all Treaties made, or which shall be made, under the Authority of the United States, shall be the supreme Law of the Land; and the Judges in every State shall be bound thereby, any Thing in the Constitution or Laws of any State to the Contrary notwithstanding."',
      stem: 'Which idea of American government does this clause express?',
      choices: [
        'Religion and government must remain separate.',
        'States may ignore federal laws they disagree with.',
        'Judges in each state are elected directly by the people.',
        'The Constitution and federal laws take priority over state laws that conflict with them.'
      ],
      answer: 3,
      hint: '"Notwithstanding" means "in spite of." In spite of what?',
      why: [
        'This clause does not mention religion.',
        'This is the opposite. State judges are "bound" by federal law even when state law says otherwise.',
        'The clause says judges are bound by federal law. It says nothing about how they are chosen.',
        'Correct. Federal law is "the supreme Law of the Land," and it wins over any conflicting state constitution or law.'
      ],
      explain: 'This is the **Supremacy Clause**. In plain English: the Constitution, federal laws and treaties are the highest law, and state judges must follow them even if a state law says something different ("any Thing... to the Contrary notwithstanding"). It shows how the federal system settles conflicts between national and state governments.'
    },
    {
      type: 'mc',
      skill: 'Connect excerpts to core democratic ideas',
      stimulus: '*From The Federalist No. 51 (1788), attributed to James Madison, explaining why the branches of government should be kept separate:*\n\n"Ambition must be made to counteract ambition. The interest of the man must be connected with the constitutional rights of the place."',
      stem: 'Which feature of the U.S. Constitution best reflects the idea in this excerpt?',
      choices: [
        'Each branch can limit the others; for example, the president can veto bills and Congress can override a veto.',
        'Citizens elect the president directly by popular vote.',
        'Each state, large or small, has two senators.',
        'The First Amendment protects freedom of speech and the press.'
      ],
      answer: 0,
      why: [
        'Correct. Checks and balances give each branch the power and motive to resist another branch that oversteps.',
        'The president is chosen through the Electoral College. This also has nothing to do with branches checking each other.',
        'Equal Senate seats are about representing states, not about branches limiting one another.',
        'Free speech is an individual right. It is not one branch checking another.'
      ],
      explain: 'Madison is saying that officials in each branch will want to protect their own branch\'s power. Set those ambitions against each other, and no branch can take over. That is the idea behind **checks and balances**: the veto, the veto override, Senate approval of judges and court review of laws all let one branch push back against another.'
    },
    {
      type: 'multi',
      skill: 'Break long old-fashioned sentences into plain English',
      stimulus: '*From the Sixth Amendment to the U.S. Constitution (1791):*\n\n"In all criminal prosecutions, the accused shall enjoy the right to a speedy and public trial, by an impartial jury of the State and district wherein the crime shall have been committed, ... and to have the Assistance of Counsel for his defence."',
      stem: 'According to the excerpt, which rights does a person accused of a crime have? Select all that apply.',
      choices: [
        'A trial that happens without unreasonable delay',
        'A trial held in secret to protect the accused\'s privacy',
        'A jury that does not favor either side',
        'A trial in whichever state the accused chooses',
        'Help from a lawyer'
      ],
      answer: [0, 2, 4],
      why: [
        'Yes. "Speedy" means the trial cannot be put off without good reason.',
        'No. The amendment says "public trial," the opposite of secret.',
        'Yes. "Impartial" means fair and not taking sides.',
        'No. The trial is held where "the crime shall have been committed," not where the accused prefers.',
        'Yes. "Assistance of Counsel" means help from a lawyer.'
      ],
      explain: 'Translate each phrase: **speedy** = without long delay; **public** = open, not secret; **impartial jury** = fair jurors who do not take sides; **wherein the crime shall have been committed** = in the place where the crime happened; **Assistance of Counsel** = a lawyer\'s help. Choices B and D reverse or change what the text says.'
    },
    {
      type: 'drag',
      skill: 'Connect excerpts to core democratic ideas',
      stem: 'Drag each excerpt to the democratic idea it **best** expresses.',
      items: [
        '"For imposing Taxes on us without our Consent" (Declaration of Independence, 1776, from its list of complaints against the king)',
        '"nor deny to any person within its jurisdiction the equal protection of the laws." (Fourteenth Amendment, 1868)',
        '"The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of sex." (Nineteenth Amendment, 1920)',
        '"The Privilege of the Writ of Habeas Corpus shall not be suspended, unless when in Cases of Rebellion or Invasion the public Safety may require it." (Constitution, Article I, Section 9)'
      ],
      targets: [
        { label: 'Consent of the governed', answer: [0] },
        { label: 'Equal protection under the law', answer: [1] },
        { label: 'Expanding the right to vote', answer: [2] },
        { label: 'Protection from being jailed without a lawful reason', answer: [3] }
      ],
      hint: 'A writ of habeas corpus lets a prisoner ask a judge to rule on whether they are being held lawfully.',
      explain: 'The Declaration objects to taxes imposed **without consent**, the idea that government needs the agreement of the people. The Fourteenth Amendment says states may not deny anyone **equal protection of the laws**. The Nineteenth Amendment bars denying the vote because of sex, which **expanded voting rights** to women. The writ of habeas corpus lets a jailed person make the government show a lawful reason for holding them, and Article I allows it to be suspended only in rebellion or invasion.'
    }
  ]);
})();
