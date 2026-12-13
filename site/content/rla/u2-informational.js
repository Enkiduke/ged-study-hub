/* RLA Unit 2: Analyzing Informational Texts and Arguments
   All passages are original (invented places, people, and numbers), except the
   founding-document excerpts in r-founding-docs, which are exact public-domain text
   (National Archives transcriptions; Gettysburg Address from the Bliss copy). */
(function () {
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ---------- Shared passages (reused by several quiz questions, like the real test) ---------- */

  const P_ROUTE9_LETTER = `
**Our City Left Route 9 Riders Behind**

*A letter to the editor of the Millbrook Courier*

I have ridden the Route 9 bus to work for eleven years. I am a home health aide, and my clients live on the north side, far from any other bus line. When the transit board cut Route 9 service after 7 p.m. last spring, it said ridership was too low to justify the cost. Board members should try standing at the Elm Street stop at 6:55 on a weeknight. They would see nurses' aides, cooks, and cleaners racing to catch the last bus home.

The board's own numbers tell only part of the story. Evening ridership on Route 9 was lower than on daytime routes, but the people who rode at night had few other choices. A ride-share trip from the north side to my apartment costs about $22. For many of us, that is more than two hours of pay after taxes.

I understand that the transit budget is tight. But a bus system exists to get people where they need to go, not only to fill seats. Cutting the routes used by the lowest-paid workers saves money on paper while shifting the cost onto the people least able to pay it.

I urge the board to restore at least two evening trips on Route 9 before winter, when walking home in the dark becomes even more dangerous. Riders will be at the board's public meeting on October 14. We hope board members will listen.

*Denise Okafor, Millbrook*`;

  const P_ROUTE9_NOTICE = `
**Service Change Notice: Route 9 (North Side)**

*Millbrook Area Transit*

Beginning April 1, Route 9 buses will run from 5:30 a.m. to 7:00 p.m., Monday through Saturday. Evening trips after 7:00 p.m. and all Sunday trips are discontinued.

**Why is this change being made?** Over the past year, Route 9 evening trips carried an average of 6 riders per trip, compared with 31 riders per trip during the day. The savings will pay for more frequent daytime service on Routes 2 and 5, which are often crowded.

**What are my other options?** Riders who need evening travel may use Flex Ride, an on-demand van service. Flex Ride trips must be booked at least two hours ahead by phone or app and cost $3.50 per trip.

**Questions?** Call Rider Services at 555-0140, weekdays from 8:00 a.m. to 5:00 p.m.`;

  const P_LEAD = `
**Getting the Lead Out**

*From the Ashford Water Department newsletter*

About 4,000 homes in Ashford still get their water through a lead service line, the small pipe that connects a house to the water main under the street. Lead pipes were common in homes built before 1986, when a federal law banned them in new plumbing. When water sits in a lead pipe for hours, tiny amounts of the metal can dissolve into it. No amount of lead is considered safe for children, because it can harm the developing brain.

For years, the city has treated its water with a chemical that forms a thin coating inside pipes and keeps most lead from dissolving. That treatment works well, but it is not a permanent fix. Street construction, old age, or changes in water chemistry can disturb the coating.

In March, the City Council approved a ten-year plan to replace every remaining lead line at no cost to homeowners. The work will begin in the neighborhoods with the oldest housing and the most young children.

Here is what to expect when your street is scheduled. First, you will receive a letter about six weeks ahead. Next, a crew will visit to confirm what your pipe is made of. On replacement day, your water will be shut off for four to six hours. Afterward, the crew will flush your pipes and give you a free water filter to use for three months.

Until your line is replaced, you can lower your risk. If the water has been sitting for several hours, run the cold tap for a minute or two before you use it. Use only cold water for drinking, cooking, and making baby formula, because hot water picks up lead more easily.`;

  const P_TRAIL = `
**Light the River Trail**

*An opinion column from the Riverton Herald*

The River Trail is one of Riverton's best features: four miles of paved path that connect the east side neighborhoods to downtown jobs. But from November to February, the sun sets before 5:30 p.m., and the trail goes dark. The city should install lights along the full length of the trail.

First, lighting would make the trail safer. According to the Riverton Police Department, 14 of the 17 crimes reported on the trail last year happened after dark. A study of parks in three nearby cities found that crime reports dropped after lighting was added, although the drop was larger in some parks than in others.

Second, lights would let more people use the trail for what it was built for: getting to work. Many east side residents work shifts at the hospital and the distribution center, so they start or end their day in the dark. In a city survey last spring, 41 percent of trail users said they would walk or bike to work more often if the trail were lit.

Some council members argue that the project is too expensive. The city's engineering office estimates the cost at $1.2 million. That is real money. But solar-powered lights cost almost nothing to run, and a state grant for safe walking routes could pay up to half. Spread over the 20-year life of the lights, the city's share comes to about $30,000 a year.

Finally, a lit trail simply feels welcoming. My neighbor, a nurse who walks home at 11 p.m., told me a lit trail would make her feel that the city had finally noticed her.`;

  const P_DOG_PARK = `
**Say No to the Carver Field Dog Park**

*A letter to the Westfield Parks Board*

The Parks Board wants to turn part of Carver Field into a fenced dog park. I have lived next to Carver Field for 26 years, and I am asking the board to vote no.

The board's plan would fence off about one acre on the north side of the field. That area is now used for youth soccer practice on weekday evenings, and the soccer league says it has no other field available on those nights.

Dog parks bring nothing but trouble. Last summer, my sister's neighbor was bitten at a dog park across town, which proves that these parks are dangerous. If we allow a dog park now, next the board will let dogs run loose on every playground, and soon no child in Westfield will be safe outside.

The leader of the dog park campaign, Mr. Haddad, can't even keep his own lawn mowed, so why should anyone trust his ideas about a park? Besides, everyone I have talked to on my street is against the plan, so the board should be against it too.

The choice is simple: either we keep Carver Field for our children, or we hand it over to dogs.

If the board truly wants to help dog owners, it could look at the empty lot behind the public works garage. The city already owns that land, and no one uses it now.`;

  const P_DECLARATION = `
*From the Declaration of Independence (1776)*

We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.—That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed,—That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their Safety and Happiness.`;

  const P_FED51 = `
*From The Federalist No. 51 (1788), attributed to James Madison*

If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself.`;

  const P_GETTYSBURG = `
*From the Gettysburg Address, Abraham Lincoln (November 19, 1863)*

Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.

...

It is rather for us to be here dedicated to the great task remaining before us—that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion—that we here highly resolve that these dead shall not have died in vain—that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.`;

  const P_RHETORIC_COLUMN = `
**Evening Classrooms Belong Open**

*Opinion column from the Northport Gazette*

Last Tuesday, the county board proposed locking the community trade center at 5:00 p.m. sharp to save on heating and custodial pay. Yet ask yourself: who gets locked out when a public training building shuts its doors right as daytime factory shifts end?

Working adults who spend nine hours on warehouse floors cannot learn electrical wiring at ten in the morning. They learn at night. We keep streetlamps burning to guide commuters home, we keep hospitals staffed to care for emergencies, and we keep fire stations ready through the dark—why should adult education alone pack up at five? Leaving forty adult trainees without evening shop hours is a minor budget adjustment, according to the board's press release; in reality, it shuts the gate on the exact workers trying to step onto the next rung of the ladder.

This county needs tradespeople who can wire clinics, who can repair heating systems, and who can pass state licensing exams. Keep the trade center lit until nine.`;

  const P_TELEGRAPH_1898 = `
**From *Night Wire at Junction Four* (1898)**

*Personal memoir excerpt by retired telegrapher Arthur Bell (fictional historical-style account)*

In the winter of ninety-eight, the timber depot at Junction Four smelled forever of wet wool, coal smoke, and hot brass from the telegraph key. I sat twelve hours beside a clicking sounder that never slept; every rapid tap along the iron wire carried word of freight departures, snow-blocked switches, or a late mail express coming up the gorge. Folks in the settlement fancied a telegrapher led a quiet indoor life, yet a single misheard dot could send two locomotives onto the same single-track siding in fog. When the storm froze the river line in January, we hung green signal lanterns along the trestle by hand and listened for steam whistles through the wind until the morning relief walked two miles up the ties.`;

  const P_RAIL_MODERN = `
**Northeast Corridor Digital Dispatch Upgrade**

*Technical briefing from the State Rail Safety Authority (2024)*

Beginning this quarter, regional freight operators along the mountain corridor will transition from voice-only radio clearance to Positive Train Control (PTC) automated track transponders. Under the legacy radio system, dispatchers logged switch positions manually across forty-mile single-track zones. With automated transponders mounted every two miles, onboard computers verify speed limits, signal status, and track occupancy continuously and apply automatic braking if a crew passes a caution marker. Safety regulators expect the upgrade to reduce human-error siding conflicts by more than 80 percent while providing dispatchers real-time dashboards for winter storm rerouting.`;

  /* ======================================================================
     Lesson 1: Author's Purpose and Point of View
     ====================================================================== */
  const P_BREAKROOM_OPENING = `To all warehouse staff: Starting Monday, the second-floor break room will be repainted and closed until Thursday. Please use the first-floor café, where extra microwave stations have been set up for all shifts.`;
  const sPovPurpose = 'Identify purpose and point of view';
  const sPovWords = 'Use word choice to spot attitude';
  const sPovDetail = 'Explain why a detail is included';
  const sPovRhetoric = 'Explain how rhetorical techniques persuade or emphasize';
  L({
    id: 'r-purpose-pov', guided: true,
    examples: {
      [sPovPurpose]: 'Four common purposes',
      [sPovWords]: 'Word choice gives the author away',
      [sPovDetail]: 'Why did the author include that?',
      [sPovRhetoric]: 'Rhetorical techniques in nonfiction'
    },
    objectives: ['Name an author\'s main purpose: to inform, persuade, explain, or entertain', 'Describe an author\'s point of view on a topic', 'Use word choice to figure out how an author feels', 'Explain why an author includes a certain detail', 'Explain how rhetorical techniques like analogy, repetition, parallelism, understatement, and rhetorical questions emphasize a point'],
    body: `
      **Quick check** · Which sentence is trying to **persuade** you rather than just inform you: *"The library closes at 6 p.m. on Fridays"* or *"The city must keep the library open past 6 p.m. for working families"*?

      :::solution Check your answer
      **The second sentence.** The word *must* pushes the reader toward an opinion and action, while the first sentence simply states a schedule fact.
      :::

      Every text is written for a reason. The GED asks about that reason all the time: "The author's main purpose is to...", "Which statement best describes the author's point of view?", "Why does the author include...?" Knowing *why* someone wrote something also protects you in real life, when an ad, a flyer, or a social media post is trying to change your mind.

      Read this workplace notice and predict both its main purpose and why the author added the phrase *"where extra microwave stations have been set up"*:

      > ${P_BREAKROOM_OPENING}

      :::solution Check your prediction
      The notice is written in neutral, factual language to **inform** staff about a temporary change, and mentioning the extra microwaves reassures workers that they will still have a place to heat meals. You'll check that reasoning at the end of the lesson.
      :::

      If you watch the video, listen for the difference between an author's main purpose and a supporting fact inside a persuasive passage.

      {{video}}

      ## Four common purposes

      An author's **purpose** is the main reason he or she wrote the text—whether to inform, persuade, explain, or entertain. Identifying the main purpose right away helps you avoid mistaking one supporting fact inside an opinion piece for the author's overall goal.

      Why ask what the author wants you to do or believe by the end? Because persuasive writers almost always mix in real facts to sound reasonable—the test is whether those facts serve a larger push to change your mind.

      | Purpose | What the author wants | Clues | Example |
      |---|---|---|---|
      | **Inform** | You to know facts | Dates, numbers, neutral words | A notice that the pool closes on Labor Day |
      | **Persuade** | You to agree or act | *should, must, I urge*, strong opinions | A letter asking the city to keep the pool open |
      | **Explain or instruct** | You to understand how or why, or to do something | Steps, *first, next*, "how to" | A guide to signing up for swim lessons |
      | **Entertain** | You to enjoy it | A story, humor, vivid description | A funny column about a summer at the pool |

      {{check:0}}

      ## Point of view

      **Point of view** in informational reading is the author's position or attitude toward the topic—such as supporting, opposing, warning, or staying neutral. Recognizing point of view helps you spot **bias**, which is a one-sided view that leaves out or plays down evidence from the other side.

      Why notice who wrote the piece and what they gain or lose? Because a landlord, a tenant, and a city inspector looking at the same building report will emphasize very different facts.

      ## Word choice gives the author away

      **Connotation** is the emotional feeling—positive, negative, or neutral—that a specific word adds beyond its basic meaning. Paying attention to word choice exposes an author's attitude even when the writer avoids saying "I think" or "in my opinion."

      Why compare neutral and loaded words side by side? Because two writers can report the exact same event while steering the reader in opposite directions just by swapping *adjusted* for *jacked up*.

      | Neutral | Positive | Negative |
      |---|---|---|
      | The city *changed* bus service. | The city *improved* bus service. | The city *slashed* bus service. |
      | The landlord *raised* the rent. | The landlord *adjusted* the rent. | The landlord *jacked up* the rent. |

      All three sentences in each row report the same event. Only the attitude is different.

      :::steps Finding purpose and point of view
      1. **Look at the source line.** A letter to the editor, an ad, or an opinion column usually persuades. A notice, a news report, or a handbook usually informs or explains.
      2. **Check the ending.** Many authors state what they want in the last paragraph: "I urge...", "Call today...", "The city should..."
      3. **Circle strong words.** Words like *unfair*, *finally*, *only*, *best*, or *slashed* reveal attitude.
      4. **Ask who the author is** and what he or she might gain or lose.
      5. **Put it in a sentence:** "The author wants readers to ___ because ___."
      :::

      :::example Same topic, two purposes
      > **A:** *The Hillside Clinic will offer free flu shots on Saturday, October 5, from 9 a.m. to 1 p.m. No appointment is needed. Bring your insurance card if you have one.*
      >
      > **B:** *Every year, I watch coworkers drag themselves to work with the flu and pass it to the rest of us. Do yourself and your coworkers a favor: get your free flu shot at Hillside Clinic this Saturday.*

      Passage A gives facts (what, when, where) in neutral words. Its purpose is to **inform**. Passage B uses an opinion ("drag themselves"), a personal story, and a direct request ("Do yourself...a favor"). Its purpose is to **persuade**. Notice that B also includes a fact (the shot is free), but the fact serves the larger goal of getting you to act.
      :::

      {{check:1}}

      ### Where did this go off track?

      {{check:2}}

      ## Why did the author include that?

      A **detail's role** (or function) is the specific job one fact, example, or story does to support the author's larger point. Asking what job a detail performs keeps you from treating a supporting example as if it were the main topic of the passage.

      Why connect every detail back to the main purpose? Because writers rarely drop in personal stories or statistics for decoration—each piece builds trust, answers an objection, or moves readers to care.

      - **Build trust**: "As a nurse for 20 years, I have seen..."
      - **Give evidence** for a claim: a number, a study, an example.
      - **Answer the other side**: "Some people say... but..."
      - **Make readers care**: a personal story or a vivid image.

      :::example Why include it?
      > *I have driven a city snowplow for fourteen winters. The new plowing schedule sends trucks to downtown parking lots before residential streets, and that means families on the east side wait up to two days to get out of their driveways.*

      Why does the author mention fourteen winters of plowing? Not to share a work history for its own sake. It shows the writer **knows the job from the inside**, which makes readers more likely to trust the complaint about the schedule.
      :::

      {{check:3}}

      > [!warn] Common traps on purpose and point of view questions
      > - **Too weak or too strong:** calling a fiery letter "neutral," or calling a calm news report "angry."
      > - **A minor purpose:** "to give the cost of a ride-share" when that fact only supports the bigger goal of persuading.
      > - **Your opinion, not the author's:** the choice you agree with is not always the author's view.
      > - **Right topic, wrong attitude:** the choice names the right subject but says the author supports what he or she actually opposes.

      > [!strategy] Let the verbs guide you
      > Purpose answer choices usually start with a verb: *to inform, to persuade, to criticize, to explain, to warn, to describe*. Cross out any choice whose verb does not fit the tone of the passage. A neutral notice does not "criticize." An angry letter does not merely "describe."

      ## Rhetorical techniques in nonfiction

      A **rhetorical technique** is a deliberate pattern of wording—such as an analogy, repetition, parallelism, understatement, or a rhetorical question—used to make an idea memorable or persuade readers. Recognizing these techniques helps you answer GED questions that ask *"How does the author emphasize..."* or *"Why does the author ask this question?"*

      Why do persuasive speakers and columnists reach for patterns instead of plain statements? Because rhythm and pointed comparisons stick in a reader's mind and highlight unfair contrasts without needing extra pages of explanation.

      | Technique | What it means | Nonfiction example | Effect on readers |
      |---|---|---|---|
      | **Analogy** | Compares two different situations to clarify a point | *"Cutting safety training to save money is like selling your spare tire to save trunk space."* | Makes a bad choice easy to picture and hard to defend |
      | **Repetition** | Repeats a key word or short phrase for emphasis | *"We need buses that run on time, buses that reach shift workers, and buses people can trust."* | Hammers home the central priority |
      | **Parallelism** | Uses matching grammatical structure across phrases or clauses | *"The plan lowers bills, shortens waits, and keeps experienced staff."* | Creates balance, clarity, and momentum |
      | **Understatement** | Deliberately describes something serious in mild terms | *"Waiting three winters for a working crosswalk is a slight inconvenience."* | Highlights frustration or irony more sharply than shouting |
      | **Rhetorical question** | Asks a question whose answer is obvious to make a point | *"If the clinic locks its doors at 4 p.m., where are nine-to-five workers supposed to go?"* | Pulls readers into agreeing with the writer's conclusion |

      :::example Explaining how a rhetorical technique works
      > *Leaving forty adult trainees without evening shop hours is a "minor budget adjustment," according to the board's press release; in reality, it shuts the gate on workers trying to step onto the next rung.*

      First, putting *"minor budget adjustment"* next to *"shuts the gate"* uses **understatement** sarcastically to show the board's phrase hides real harm. Second, comparing job training to *stepping onto the next rung of a ladder* is an **analogy** illustrating upward mobility.
      :::

      {{check:5}}

      {{check:6}}

      ## Back to the break room notice

      Return to the opening notice about repainting the second-floor break room and test why the writer included the extra microwave stations.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sPovPurpose,
        hint: 'Notice the sequence words: first, next, then, after.',
        stimulus: 'To apply for unemployment benefits, first create an account on the state labor department website. Next, enter the names and addresses of every employer you worked for in the last 18 months. Then upload a photo of your ID. After you submit the form, you will receive a confirmation number. Keep it in a safe place.',
        stem: 'What is the main purpose of this paragraph?',
        choices: ['To persuade readers that the benefits system is too complicated', 'To entertain readers with a story about losing a job', 'To inform readers that the labor department has a website', 'To explain the steps for applying for unemployment benefits'],
        answer: 3,
        coach: ['Look at the wording—does the writer criticize the process or stay neutral?', 'Is this telling a story with humor or drama, or giving instructions?', 'The website is only step one. Which choice covers the whole paragraph?', null],
        why: ['The paragraph never judges the system. Its words are neutral.', 'There is no story here, only directions.', 'The website is mentioned, but only as one step. This is too narrow.', 'Correct. The words first, next, then, and after signal step-by-step instructions.'],
        explain: 'The paragraph uses sequence words (*first, next, then, after*) to walk readers through a process, so its purpose is to **explain** or instruct. Choice C is tempting because the website is mentioned, but it is only one step, not the reason the paragraph was written.'
      },
      {
        type: 'mc', skill: sPovWords,
        hint: 'Pay attention to the phrase "finally got around to" and "three full weeks."',
        stem: 'Read the sentence: *"The building manager finally got around to fixing the heat, three full weeks after the first freeze."* Which phrase best describes the writer\'s attitude toward the building manager?',
        choices: ['Critical, because the repair took too long', 'Grateful, because the heat was fixed', 'Neutral, because the sentence only states facts', 'Worried, because more freezes are coming'],
        answer: 0,
        coach: [null, 'Does "finally got around to" sound thankful or impatient?', 'Look beyond the facts—what attitude does "finally got around to" show?', 'Check whether the sentence mentions future freezes or the past delay.'],
        why: ['Correct. "Finally got around to" and "three full weeks" stress the delay.', 'The heat was fixed, but the words point to annoyance, not thanks.', 'A neutral version would be "The manager fixed the heat on November 20."', 'The sentence says nothing about future freezes.'],
        explain: 'The phrase "finally got around to" suggests the manager was slow or careless, and "three full weeks" emphasizes the delay. Choice C is the trap: the sentence does include facts, but the word choice adds a clear negative attitude.'
      },
      {
        type: 'mc', skill: sPovPurpose,
        stimulus: 'Opinion column: "Our town has 18 miles of bike paths, yet only 3 miles have streetlights. Every evening, commuters ride home in near-total darkness. The town council must fund path lighting in next month\'s budget."',
        hint: 'Ask what the 18 miles and 3 miles facts are being used to push for.',
        stem: 'A learner said the main purpose of this paragraph is *"to inform readers about how many miles of bike paths the town has."* Why is that wrong?',
        choices: [
          'The mileage facts only support the main goal, which is to persuade the council to fund lights.',
          'The paragraph never gives any numbers about bike paths.',
          'The paragraph is trying to entertain readers with a cycling story.',
          'The author opposes adding any streetlights to bike paths.'
        ],
        answer: 0,
        coach: [null, 'The numbers 18 miles and 3 miles are in sentence 1—what is the author using them to argue?', 'This is an opinion column urging action, not a humorous story.', 'Check the last sentence: "must fund path lighting" supports lights, not opposes them.'],
        explain: 'Counting miles of lit vs. unlit path is evidence supporting the closing call to action (*"must fund path lighting"*). Picking one fact as the main purpose misses the larger goal: **to persuade**.'
      },
      {
        type: 'mc', skill: sPovDetail,
        stimulus: 'After 15 years managing hospital kitchens, I know that changing tray schedules affects every nurse on the floor. Before the board votes to move dinner service from 5:30 to 6:30, it should ask the evening nursing staff how the change will collide with medication rounds.',
        hint: 'Think about why the writer starts with "After 15 years managing hospital kitchens."',
        stem: 'Why does the author include the opening phrase about 15 years of experience?',
        choices: [
          'To apply for a job on the hospital board',
          'To show first-hand knowledge so readers trust the warning',
          'To prove that nurses dislike evening shifts',
          'To explain how hospital meals are cooked'
        ],
        answer: 1,
        coach: ['The writer is giving advice on a vote, not applying for a board seat.', null, 'Nothing says nurses dislike their shifts—it is about timing medication rounds.', 'Cooking methods are never mentioned.'],
        explain: 'Mentioning 15 years in hospital kitchens **builds credibility** so readers take the warning about medication rounds seriously.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_BREAKROOM_OPENING, skill: sPovDetail,
        reflect: 'How did identifying the notice\'s neutral purpose help you explain why the microwave detail was added?',
        hint: 'Ask what concern workers might have when told their break room is closed until Thursday.',
        stem: 'Why does the break room notice mention that *"extra microwave stations have been set up"* in the first-floor café?',
        choices: [
          'To criticize employees who complained about the paint smell',
          'To reassure staff that they can still warm up meals during the closure',
          'To persuade workers to buy lunch instead of bringing food from home',
          'To explain how to operate the new microwaves'
        ],
        answer: 1,
        coach: ['The notice is calm and practical—no criticism is expressed.', null, 'Setting up extra microwaves helps people heat food from home, not buy lunch.', 'No operating instructions are given.'],
        explain: 'The main purpose is to inform staff of a temporary closure, and noting the **extra microwave stations** addresses the practical problem of where workers will heat lunches.'
      },
      {
        type: 'mc', skill: sPovRhetoric,
        stimulus: 'City Hall speech: "Neighbors, we deserve streets that are well lit, bridges that are inspected, and buses that run when shift workers need them."',
        hint: 'Notice how every phrase after "we deserve" follows the exact same noun + "that" pattern.',
        stem: 'Which rhetorical technique does the speaker use in *"streets that are well lit, bridges that are inspected, and buses that run when shift workers need them"*, and why?',
        choices: [
          'Understatement, to minimize the cost of city repairs',
          'Parallelism, to give equal weight and clear rhythm to three public priorities',
          'Rhetorical question, to ask the audience for tax figures',
          'Analogy, to compare buses to bridges'
        ],
        answer: 1,
        coach: [
          'Nothing downplays a problem here—all three demands are stated clearly.',
          null,
          'There is no question mark or question being asked.',
          'Listing three city services side by side does not compare them as an analogy.'
        ],
        explain: 'Repeating matching grammatical phrases (**"streets that... bridges that... buses that..."**) is **parallelism**, giving equal emphasis and memorable rhythm to the speaker\'s priorities.'
      },
      {
        type: 'mc', skill: sPovRhetoric,
        stimulus: 'Editorial: "County officials closed the only urgent-care clinic within twenty miles on Tuesday, leaving parents to drive forty minutes in snow. Asking a sick child to wait an extra forty minutes in a freezing car is, apparently, what planners call a small scheduling tweak."',
        hint: 'Look at the contrast between driving forty minutes with a sick child in snow and calling it a "small scheduling tweak."',
        stem: 'A learner read *"what planners call a small scheduling tweak"* and concluded the author thinks the clinic closure is **no big deal**. What mistake did the learner make?',
        choices: [
          'Taking ironic understatement literally instead of seeing it exposes how out of touch the planners sound',
          'Confusing a personal story with a statistical chart',
          'Assuming the editorial was written by a clinic doctor',
          'Missing a parallel list of three hospitals'
        ],
        answer: 0,
        coach: [
          null,
          'There is no statistical chart mentioned here.',
          'Nothing identifies the editorial writer as a doctor.',
          'Only one urgent-care clinic is mentioned.'
        ],
        explain: 'Calling a 40-minute winter drive with a sick child a **"small scheduling tweak"** uses **understatement** ironically to criticize the officials as dismissive.'
      }
    ],
    keyPoints: [
      'Purpose is why the author wrote: to inform, persuade, explain, or entertain.',
      'The source line and the final paragraph are the best clues to purpose.',
      'Point of view is the author\'s position or attitude toward the topic.',
      'Word choice (connotation) reveals attitude: "slashed" and "changed" report the same event differently.',
      'When asked why a detail is included, connect it to the author\'s main purpose.',
      'Rhetorical techniques—analogy, repetition, parallelism, understatement, and rhetorical questions—sharpen emphasis and persuasion.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_ROUTE9_LETTER, skill: sPovPurpose, followUp: true,
        prediction: 'Before looking at the choices, state in one sentence what Denise Okafor wants the transit board to do.',
        predictionHint: 'Check the last paragraph of her letter.',
        stem: 'What is the author\'s main purpose in writing this letter?',
        choices: ['To inform readers about the Route 9 bus schedule', 'To describe her daily work as a home health aide', 'To persuade the transit board to restore evening service on Route 9', 'To explain how the transit board sets its yearly budget'],
        answer: 2,
        coach: ['Does the letter list bus departure times, or argue for a policy change?', 'Her job is mentioned in paragraph 1—is that the main goal of the whole letter?', null, 'She mentions a tight budget, not the steps for setting a budget.'],
        why: ['The letter mentions the schedule but never lays it out. It argues about it.', 'Her job is mentioned only to support her argument.', 'Correct. The last paragraph says, "I urge the board to restore at least two evening trips."', 'The letter mentions a tight budget but does not explain how the budget is set.'],
        explain: 'The letter ends with a direct request: "I urge the board to restore at least two evening trips on Route 9." Everything else builds toward that goal. Choice B is tempting because she talks about her job, but that detail serves the larger purpose of persuading.'
      },
      {
        type: 'mc', stimulus: P_ROUTE9_LETTER, skill: sPovWords, followUp: true,
        stem: 'Which statement best describes the author\'s point of view about the service cut?',
        choices: ['It unfairly places the cost of saving money on low-wage workers.', 'It was a reasonable decision, because evening ridership was low.', 'It mostly affects people who could easily pay for other rides.', 'It will be fixed soon, because the board has promised to listen.'],
        answer: 0,
        coach: [null, 'She admits ridership was lower, yet still argues against the cut—why?', 'She compares a $22 ride-share to two hours of after-tax pay.', 'Look at the last sentence: "We hope board members will listen." Did the board promise?'],
        explain: 'The third paragraph says the cut shifts "the cost onto the people least able to pay it." Choice B is the trap: the author admits ridership was lower, but she does not think that makes the cut reasonable. Choice D twists her words: she *hopes* the board will listen; no promise was made.'
      },
      {
        type: 'mc', stimulus: P_ROUTE9_LETTER, skill: sPovDetail, followUp: true,
        stem: 'Why does the author mention that she has ridden Route 9 for eleven years?',
        choices: ['To show that the bus has always run late', 'To suggest that she should get a free bus pass', 'To explain why ridership on Route 9 is low', 'To show that she has long, first-hand experience with the route'],
        answer: 3,
        coach: ['Does the letter ever mention buses running late?', 'Nothing in the letter asks for a free pass.', 'Eleven years on the bus does not explain low ridership.', null],
        hint: 'Ask how this detail helps her argument.',
        explain: 'Eleven years of riding shows readers that she knows the route and its riders well, which makes her argument more believable. Nothing in the letter says the bus runs late (A) or asks for a free pass (B).'
      },
      {
        type: 'mc', stimulus: P_ROUTE9_LETTER, skill: sPovWords,
        stem: 'The author says the cut "saves money on paper." What does she most likely mean?',
        choices: ['The board printed fewer bus schedules after the cut.', 'The savings look real in the budget, but the cost has been moved onto riders.', 'The transit system will save money by switching to paper tickets.', 'The board saved less money than it reported.'],
        answer: 1,
        coach: ['"On paper" is a common expression here, not literal printing of schedules.', null, 'Tickets are never mentioned in the letter.', 'Does she accuse the board of faking numbers, or of shifting the cost onto workers?'],
        why: ['This takes "on paper" literally. The author means it as an expression.', 'Correct. She goes on to say the cost is shifted onto the people least able to pay it.', 'Tickets are never mentioned.', 'She never questions the board\'s numbers, only who ends up paying.'],
        explain: '"On paper" is an expression meaning "in the official numbers, though not in reality." The rest of the sentence explains: the cost is "shifting...onto the people least able to pay it." Choice D is tempting, but she never says the board reported its savings wrongly.'
      },
      {
        type: 'drag', skill: sPovPurpose,
        stem: 'Drag each sentence to show whether its main purpose is to **inform** or to **persuade**.',
        items: ['The library is open from 9 a.m. to 8 p.m. on weekdays.', 'Every family in this town should get a library card today.', 'Closing the library on Sundays would be a terrible mistake.', 'Library cards are free for anyone who lives in the county.', 'The council must reject this shortsighted budget cut.'],
        targets: [{ label: 'Inform', answer: [0, 3] }, { label: 'Persuade', answer: [1, 2, 4] }],
        explain: 'Sentences 1 and 4 state facts in neutral words, so they **inform**. Sentences 2, 3, and 5 use *should*, *terrible*, *must*, and *shortsighted* to push the reader toward a belief or action, so they **persuade**. Sentence 4 is the tricky one: "free" sounds appealing, but it is still just a checkable fact.'
      },
      {
        type: 'mc', skill: sPovWords,
        stem: 'Four reporters described the same new apartment building. Which sentence shows the most **positive** point of view toward the building?',
        choices: ['The 12-story building on Oak Street has 140 units.', 'The building towers over the neighborhood\'s small homes.', 'The building brings 140 badly needed homes to Oak Street.', 'Construction of the building blocked Oak Street for eight months.'],
        answer: 2,
        coach: ['12 stories and 140 units are neutral facts with no positive or negative spin.', '"Towers over" usually suggests something oversized or intrusive.', null, 'Blocking a street for eight months highlights a disruption, not a benefit.'],
        explain: '"Badly needed homes" presents the building as filling a real need, which is a positive view. Choice A is neutral (only numbers). Choice B uses "towers over," which suggests the building is too big. Choice D focuses on a problem it caused.'
      },
      {
        type: 'mc', stimulus: P_RHETORIC_COLUMN, skill: sPovRhetoric, followUp: true,
        hint: 'Reread paragraph 1: does the writer expect the board to answer the question out loud, or lead readers to an obvious answer?',
        stem: 'Why does the author ask, *"who gets locked out when a public training building shuts its doors right as daytime factory shifts end?"*',
        choices: [
          'To use a rhetorical question that pushes readers to notice the plan hurts working adults',
          'To show the writer does not know what time factory shifts end',
          'To request a list of names from the county board',
          'To shift the topic away from adult education'
        ],
        answer: 0,
        coach: [
          null,
          'Paragraph 2 immediately explains that daytime shift workers rely on night hours—so the writer knows the answer.',
          'A rhetorical question makes an argumentative point rather than requesting a roll-call list.',
          'The question directly spotlights who needs evening trade classes.'
        ],
        explain: 'A **rhetorical question** directs attention to an obvious answer—here, **daytime shift workers**—making the 5:00 p.m. closing seem immediately unfair.'
      },
      {
        type: 'mc', stimulus: P_RHETORIC_COLUMN, skill: sPovRhetoric,
        hint: 'Check the repeated "who can..." clauses and the comparison to streetlamps, hospitals, and fire stations.',
        stem: 'How does the author use **parallelism and repetition** in the final paragraph (*"who can wire clinics, who can repair heating systems, and who can pass state licensing exams"*)?',
        choices: [
          'To list three unrelated hobbies for retired residents',
          'To minimize the importance of licensing exams',
          'To praise the county board for closing the trade center',
          'To emphasize with balanced rhythm the practical community skills that evening training produces'
        ],
        answer: 3,
        coach: [
          'Wiring clinics and repairing heat are skilled trades the community relies on, not hobbies.',
          'Including licensing exams highlights high standards, not minimizing them.',
          'The closing sentence urges keeping the center lit until nine—opposing the 5:00 p.m. closure.',
          null
        ],
        explain: 'Repeating **"who can..."** across three matching verb phrases builds **parallelism and rhythm**, stressing the concrete community benefits of keeping classes open.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPovPurpose,
        stimulus: 'Notice from Harbor Medical Center: "Beginning July 1, patient parking in Lot B will move from ticket gates to license-plate cameras. Drivers can pay at lobby kiosks or by scanning the QR code posted at every exit."',
        hint: 'Check whether the notice asks readers to support a policy or simply tells them what is changing.',
        stem: 'What is the main purpose of this notice?',
        choices: [
          'To persuade drivers that cameras are better than ticket gates',
          'To inform patients about how Lot B parking and payment will work',
          'To complain about long lines at the exit gates',
          'To compare Harbor Medical Center\'s fees with nearby garages'
        ],
        answer: 1,
        coach: ['Does the notice argue that cameras are better, or simply explain the new setup?', null, 'No complaints about lines appear in the notice.', 'Prices and other garages are not mentioned.'],
        explain: 'Neutral facts about the July 1 change and payment options show the purpose is **to inform** patients.'
      },
      {
        type: 'mc', skill: sPovPurpose,
        stimulus: 'Editorial: "For too long, commuters have watched trains run late while repair funds sit unspent. Voters should contact their county representatives this week and demand a clear schedule for track upgrades."',
        hint: 'Look at the verb "should" and "demand" in the final sentence.',
        stem: 'What is the main purpose of this editorial?',
        choices: [
          'To urge readers to pressure county officials to schedule track repairs',
          'To give step-by-step instructions for buying a train pass',
          'To entertain readers with a story about commuting',
          'To report the exact number of delayed trains this year'
        ],
        answer: 0,
        coach: [null, 'Nothing about buying passes appears here.', 'The tone is urgent and critical, not humorous or entertaining.', 'No exact count of delayed trains is given—the piece calls for action.'],
        explain: 'Phrases like "for too long," "should contact," and "demand" show the writer is trying **to persuade** readers to act.'
      },
      {
        type: 'mc', skill: sPovWords,
        stimulus: 'Reporter A: "City council trimmed 12 vacant positions from the parks budget." Reporter B: "City council gutted park staffing by cutting 12 positions."',
        hint: 'Compare the verbs "trimmed" and "gutted."',
        stem: 'How does Reporter B\'s word choice shape the reader\'s view compared with Reporter A\'s?',
        choices: [
          'Reporter B makes the cuts sound severe and harmful, while Reporter A makes them sound modest.',
          'Reporter B adds exact dollar amounts that Reporter A leaves out.',
          'Reporter B supports the cuts, while Reporter A opposes them.',
          'Both sentences carry the exact same neutral tone.'
        ],
        answer: 0,
        coach: [null, 'Neither sentence includes dollar amounts.', 'Wait—does "gutted" sound supportive or strongly critical?', 'Compare "trimmed vacant positions" with "gutted park staffing."'],
        explain: '**Trimmed** suggests careful, small reductions, whereas **gutted** carries a strong negative connotation of severe damage.'
      },
      {
        type: 'mc', skill: sPovWords,
        stimulus: 'Review: "Although the new neighborhood café charges slightly more than the chain down the block, its hand-rolled bagels and unhurried counter service make every visit feel worth the extra dollar."',
        hint: 'Look at the overall attitude after "Although."',
        stem: 'Which word best describes the reviewer\'s point of view toward the new café?',
        choices: ['Hostile', 'Favorable', 'Indifferent', 'Skeptical'],
        answer: 1,
        coach: ['Notice "feel worth the extra dollar"—that is not hostile.', null, '"Indifferent" means not caring either way, which doesn\'t fit praising the bagels and service.', 'The reviewer says it is worth the price, not doubtful about it.'],
        explain: 'Praising "hand-rolled bagels," "unhurried" service, and saying it is "worth the extra dollar" shows a **favorable** point of view.'
      },
      {
        type: 'mc', skill: sPovDetail,
        stimulus: 'Column: "Before you skip that free smoke-detector check, consider one number: three out of five home fire deaths happen in homes with no working smoke alarms. Ten minutes with a checklist this weekend could protect your entire household."',
        hint: 'Ask what job the "three out of five" statistic does right before the advice.',
        stem: 'Why does the writer include the statistic about home fire deaths?',
        choices: [
          'To show the urgency of checking smoke alarms',
          'To argue that landlords should buy new fire trucks',
          'To prove that smoke alarms always malfunction after ten minutes',
          'To criticize firefighters for arriving late'
        ],
        answer: 0,
        coach: [null, 'Fire trucks and landlords are not mentioned.', 'Ten minutes is how long the checklist takes, not how long alarms last.', 'Firefighters are never criticized in the column.'],
        explain: 'The statistic demonstrates how serious the risk is, giving readers a strong reason **to check their smoke alarms**.'
      },
      {
        type: 'mc', skill: sPovDetail,
        stimulus: 'Letter: "Some business owners worry that adding a bus-only lane will slow down deliveries. However, delivery vans will be allowed to use the lane for loading between 6:00 a.m. and 10:00 a.m., when most shipments arrive."',
        hint: 'Look at how the first sentence raises a concern and the second answers it.',
        stem: 'What job does the first sentence do in this paragraph?',
        choices: [
          'It presents a concern from critics so the writer can answer it.',
          'It states the writer\'s main belief about delivery drivers.',
          'It offers a humorous story about morning traffic.',
          'It gives a personal experience from the writer\'s job.'
        ],
        answer: 0,
        coach: [null, 'Notice "Some business owners worry" followed by "However..."—that is the other side\'s worry, not the writer\'s belief.', 'This is a policy argument, not a funny story.', 'The sentence describes business owners in general, not a personal story.'],
        explain: 'The opening sentence introduces a **counterclaim** ("Some business owners worry...") so the writer can immediately rebut it with the morning loading rule.'
      },
      {
        type: 'mc', skill: sPovRhetoric,
        stimulus: 'Op-ed: "Expecting a clinic without a single wheelchair ramp to serve an aging neighborhood is like building a library with no front doors."',
        hint: 'Look at how comparing the ramp-free clinic to a doorless library clarifies the writer\'s criticism.',
        stem: 'Which rhetorical technique is used here, and what effect does it create?',
        choices: [
          'Understatement, to soften criticism of the clinic',
          'Analogy, to show clearly that locking out part of the public defeats the clinic\'s purpose',
          'Rhetorical question, to ask readers for construction costs',
          'Repetition, to repeat the word "clinic" five times'
        ],
        answer: 1,
        coach: [
          'Comparing it to a doorless library sharpens criticism rather than softening it.',
          null,
          'No question is asked in the sentence.',
          'The word "clinic" appears once.'
        ],
        explain: 'Comparing an inaccessible clinic to a **library with no doors** is an **analogy** that makes the flaw unmistakable.'
      },
      {
        type: 'mc', skill: sPovRhetoric,
        stimulus: 'Speech: "Every child deserves a safe crossing. Every parent deserves clear bus schedules. Every driver deserves visible street signs."',
        hint: 'Notice the repeated opening *"Every... deserves..."* across all three sentences.',
        stem: 'Why does the speaker use **repetition and parallelism** across these three sentences?',
        choices: [
          'To confuse listeners about which group matters most',
          'To show that drivers should never share roads with buses',
          'To tie children, parents, and drivers together around a shared standard of street safety',
          'To use understatement about traffic accidents'
        ],
        answer: 2,
        coach: [
          'Matching sentence structure makes the message clearer and more unified, not confusing.',
          'The parallel structure includes drivers alongside children and parents rather than excluding anyone.',
          null,
          'Nothing downplays traffic accidents here.'
        ],
        explain: 'Repeating **"Every ___ deserves..."** uses **repetition and parallelism** to unite three groups behind a common safety goal.'
      }
    ]
  });

  /* ======================================================================
     Lesson 2: How Texts Are Organized
     ====================================================================== */
  const P_LIBRARY_ORG_OPENING = `Over the past two years, Saturday wait times at the city license desk climbed past forty-five minutes. Residents had to take unpaid time off work on weekdays just to renew an ID. Starting in May, the office added evening hours on Wednesdays until 8:00 p.m. and launched online appointment booking. Within two months, average Saturday wait times dropped to eleven minutes.`;
  const sStructMain = 'Identify text structure';
  const sStructSignals = 'Use signal words to connect ideas';
  const sStructRole = 'Explain the role of a paragraph';
  L({
    id: 'r-structure', guided: true,
    examples: {
      [sStructMain]: 'Five common structures',
      [sStructSignals]: 'Signal words are road signs',
      [sStructRole]: 'The role of a part'
    },
    objectives: ['Recognize five common text structures', 'Use signal words to see how ideas connect', 'Explain the role a paragraph or sentence plays in a whole text'],
    body: `
      **Quick check** · Which transition signals a **contrast** between two ideas: *"therefore"* or *"however"*?

      :::solution Check your answer
      **"However."** *Therefore* signals a result (cause and effect), while *however* signals a turn or difference.
      :::

      Writers don't just pour out facts. They arrange them in a pattern so the reader can follow along. The GED asks you to name that pattern ("How is the passage organized?") and to explain what one part adds to the whole ("What is the role of the third paragraph?"). Seeing the pattern also makes long workplace documents, such as policies and benefit guides, much easier to read.

      Read this short city update and predict the **overall organization** of the paragraph before looking at any labels:

      > ${P_LIBRARY_ORG_OPENING}

      :::solution Check your prediction
      Look at the flow: first a trouble spot (long waits and missed work), then a fix (evening hours and online booking), then the result (shorter waits). That pattern is **problem and solution**. You'll verify the exact structure at the end of the lesson.
      :::

      If you watch the video, listen for how to tell the overall structure of a passage apart from the pattern inside one single paragraph.

      {{video}}

      ## Five common structures

      A **text structure** is the overall pattern a writer uses to arrange ideas—such as sequence, cause and effect, compare and contrast, problem and solution, or description. Recognizing the pattern lets you predict what comes next and locate answers fast without rereading every word.

      Why distinguish the **whole passage's** structure from a single paragraph's structure? Because a problem-and-solution article often includes one paragraph of step-by-step instructions—and wrong test answers try to bait you with that single paragraph's pattern.

      | Structure | What it does | Signal words |
      |---|---|---|
      | **Sequence** (time order) | Tells events or steps in order | *first, next, then, after, finally, in 1902* |
      | **Cause and effect** | Shows why something happened and what resulted | *because, so, as a result, led to, therefore* |
      | **Compare and contrast** | Shows how things are alike or different | *both, similarly, however, in contrast, while* |
      | **Problem and solution** | Describes a problem, then one or more fixes | *problem, challenge, solution, plan, to address* |
      | **Description** (or list) | Gives features or examples of one topic | *for example, also, in addition, another* |

      A whole passage usually has one **main** structure, but single paragraphs inside it may use others. A problem-and-solution article might include a paragraph of steps in time order.

      {{check:0}}

      ## Signal words are road signs

      **Signal words** (also called **transitions**) are linking words and phrases that tell the reader how a new idea connects to the previous one. Spotting them keeps you from mistaking a contrast for an addition, or a list of reasons ("First... Second...") for a timeline.

      Why slow down whenever you hit a signal word? Because test writers build structure and "role" questions right around hinges like *however*, *as a result*, and *to address this*.

      :::steps Figuring out the structure
      1. **Skim the first and last paragraphs.** What is the big picture: a story, a problem, a comparison?
      2. **Label each paragraph** in two or three words in the margin of your scratch paper: "the problem," "old fix," "new plan," "steps."
      3. **Circle signal words.** Do they point to time, cause, contrast, or examples?
      4. **Look at your labels as a list.** The pattern is usually clear once you see them together.
      5. **For a "role" question, ask:** what would be missing if this paragraph were cut?
      :::

      :::example Labeling paragraphs
      Here is a short article broken into its paragraphs, with labels:

      > **(1)** Many small restaurants throw away a quarter of the food they buy. **(2)** The waste comes mostly from over-ordering and from portions that are too large. **(3)** To address this, the Main Street Diner began tracking every item it threw out for a month. **(4)** It then cut its weekly produce order by 15 percent and offered half-size plates. **(5)** As a result, food costs dropped by $800 a month.

      Labels: **problem** (1), **cause** of the problem (2), **solution** (3 and 4), **result** (5). The main structure is **problem and solution**. Sentence 2 uses cause and effect, and sentences 3 and 4 use time order, but they all serve the problem-and-solution pattern.
      :::

      {{check:1}}

      ### Where did this go off track?

      {{check:2}}

      ## The role of a part

      A part's **role** (or **function**) is the job a specific sentence or paragraph performs inside the larger passage—such as introducing a problem, admitting a strength of the old way, giving an example, or summing up. Testing what would be missing if a paragraph were cut reveals its job much faster than summarizing its topic alone.

      Why ask *"What does it do?"* instead of *"What is it about?"*? Because GED trap choices accurately describe a paragraph's topic while misstating how it connects to the rest of the text.

      - **Introduces** the topic or problem
      - **Gives background** the reader needs first
      - **Provides an example** or evidence
      - **Shows a contrast** or the other side
      - **Explains a cause** or a result
      - **Sums up** or calls the reader to act

      :::example What is this paragraph doing?
      > *Paper time sheets have served our company for thirty years. Supervisors know them well, and they never crash.*
      >
      > *However, paper sheets are often lost, and payroll staff spend about ten hours every pay period typing them into the computer. Starting May 1, all hourly employees will clock in and out on the new tablet at each entrance.*

      The first paragraph praises the old system. Why include it in a memo announcing a new one? It **admits the strengths of the old way** before the contrast ("However") that explains why the change is still needed. The structure is **contrast leading to a solution**.
      :::

      {{check:3}}

      > [!warn] Common traps on structure questions
      > - **One paragraph, not the whole:** naming the pattern of a single paragraph (such as the steps in paragraph 4) as the structure of the entire passage.
      > - **Mixed-up signals:** "first" in "First, lighting would make the trail safer" lists a *reason*, not a step in time order.
      > - **Right topic, wrong job:** a choice correctly says what a paragraph is *about* but not what it *does*.
      > - **Too much credit:** saying a paragraph "proves" something when it only gives one example.

      > [!strategy] Paragraph labels save time
      > On the test you can use the erasable board for notes. Jot a two-word label for each paragraph as you read the first time. Structure and "role" questions then take seconds, because the answer is sitting in your labels.

      ## Back to the license desk

      Return to the opening update on the city license desk and confirm its overall text structure.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sStructMain,
        hint: 'Look at the words "Both," "however," "while," and "also."',
        stimulus: 'Both community colleges offer a two-year nursing program, and both have about the same pass rate on the licensing exam. However, Lakeshore College charges $3,800 a year, while Granite Valley College charges $6,200. Lakeshore also offers evening classes, which Granite Valley does not.',
        stem: 'How is this paragraph organized?',
        choices: ['Problem and solution', 'Compare and contrast', 'Sequence of events', 'Cause and effect'],
        answer: 1,
        coach: ['Is a problem being solved here, or are two colleges being placed side by side?', null, 'Are events happening in time order?', 'Does the paragraph say one college caused the other to raise tuition?'],
        why: ['No problem is described, and nothing is being fixed.', 'Correct. "Both," "however," and "while" show likenesses and differences.', 'Nothing happens in time order.', 'The paragraph does not say one thing caused another.'],
        explain: 'The signal words *both*, *however*, *while*, and *also* show how the two colleges are alike (program length, pass rate) and different (cost, evening classes). That is **compare and contrast**.'
      },
      {
        type: 'drag', skill: sStructSignals,
        hint: 'Match time order, cause/result, and likeness/difference.',
        stem: 'Drag each signal word to the structure it usually points to.',
        items: ['First', 'As a result', 'In contrast', 'Finally', 'Because', 'Similarly'],
        targets: [{ label: 'Sequence', answer: [0, 3] }, { label: 'Cause and effect', answer: [1, 4] }, { label: 'Compare and contrast', answer: [2, 5] }],
        explain: '*First* and *finally* mark order. *As a result* and *because* connect causes and effects. *In contrast* shows a difference, and *similarly* shows a likeness, so both belong to compare and contrast.'
      },
      {
        type: 'mc', skill: sStructSignals,
        stimulus: 'Paragraph: "First, replacing broken streetlights cuts nighttime falls on uneven sidewalks. Second, brighter corners help bus riders read route signs after dark. Finally, local shops report feeling safer staying open past 7 p.m."',
        hint: 'Ask whether these three sentences are steps in time order or a list of reasons/benefits.',
        stem: 'A learner saw the words *First*, *Second*, and *Finally* and labeled this paragraph **sequence of events**. What mistake did the learner make?',
        choices: [
          'The words organize a list of three supporting reasons, not events happening one after another in time.',
          'The word *Finally* always signals cause and effect.',
          'Sequence paragraphs never use transition words.',
          'The paragraph is comparing two different cities.'
        ],
        answer: 0,
        coach: [null, '*Finally* often marks the end of a list or a timeline—check what the sentences actually list.', 'Sequence paragraphs use *first* and *finally* often, so check whether time order is present here.', 'Only one town\'s streetlights are discussed.'],
        explain: 'Writers often use *First, Second, Finally* to order **reasons or features (description/list)** rather than steps in time. Check whether one event happens before the next or whether the sentences simply stack points.'
      },
      {
        type: 'mc', skill: sStructRole,
        stimulus: 'Paragraph 1: "When Cedar Clinic moved to online forms, older patients worried they would struggle without paper clipboards." Paragraph 2: "To make the shift smooth, staff kept large-print paper copies at the front desk and trained volunteers to walk patients through the tablet option."',
        hint: 'Ask how Paragraph 2 connects to the concern in Paragraph 1.',
        stem: 'What is the main role of Paragraph 2?',
        choices: [
          'It argues that online forms should be canceled.',
          'It explains the practical steps taken to solve the concern raised in Paragraph 1.',
          'It compares Cedar Clinic with three nearby hospitals.',
          'It gives the history of how tablets were invented.'
        ],
        answer: 1,
        coach: ['Notice the clinic kept the digital system while offering help—it did not cancel it.', null, 'No other hospitals are mentioned.', 'Invention history is nowhere in the text.'],
        explain: 'Paragraph 1 introduces a **concern** (patients struggling with online forms), and Paragraph 2 supplies the **solution** (paper copies + volunteer help).'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_LIBRARY_ORG_OPENING, skill: sStructMain,
        reflect: 'Which sentence in the opening update marked the turn from the problem to the solution?',
        hint: 'Trace the paragraph in three chunks: 45-minute waits → evening hours & online booking → 11-minute waits.',
        stem: 'How is the license desk update organized overall?',
        choices: [
          'Compare and contrast',
          'Problem and solution',
          'Description of job duties',
          'Chronological biography'
        ],
        answer: 1,
        coach: ['Are two offices being compared, or is one office fixing a bottleneck?', null, 'The update focuses on wait times and new hours, not daily staff duties.', 'No person\'s life story is told here.'],
        explain: 'The update states a **problem** (45-minute waits and unpaid time off), presents the **solution** (Wednesday evening hours and online booking), and ends with the outcome (11-minute waits).'
      }
    ],
    keyPoints: [
      'The five main structures: sequence, cause and effect, compare and contrast, problem and solution, description.',
      'Signal words show how ideas connect. Slow down when you see one.',
      'A passage has one main structure, even if single paragraphs use others.',
      'For "role" questions, ask what job the part does and what would be lost without it.',
      'Label each paragraph in two or three words as you read.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_LEAD, skill: sStructMain, followUp: true,
        prediction: 'Before looking at the choices, write a 2-word label for paragraphs 1–2 and paragraphs 3–5 of "Getting the Lead Out."',
        predictionHint: 'Paragraphs 1–2 explain a hazard; paragraphs 3–5 explain the city\'s 10-year plan and homeowner steps.',
        stem: 'Which choice best describes how the article as a whole is organized?',
        choices: ['It tells the history of the city water system in time order.', 'It compares lead pipes with other kinds of pipes.', 'It lists the health effects of several metals found in water.', 'It describes a problem and then explains a plan to fix it.'],
        answer: 3,
        coach: ['Only one year (1986) is mentioned as background—look at paragraphs 3–5.', 'Are copper or plastic pipes ever compared with lead?', 'Does the article cover any metal besides lead?', null],
        why: ['The article gives one date (1986), but it is not a history.', 'Other kinds of pipes are never discussed.', 'Only lead is discussed.', 'Correct. The first two paragraphs describe the problem; the rest explain the replacement plan and what to do meanwhile.'],
        explain: 'The first two paragraphs describe a **problem** (lead lines and why the current treatment is not enough). The next three describe the **solution** (the replacement plan, what to expect, and what to do until then). Choice A is tempting because paragraph 4 uses time order, but that is one paragraph, not the whole article.'
      },
      {
        type: 'mc', stimulus: P_LEAD, skill: sStructSignals, followUp: true,
        stem: 'How is the fourth paragraph ("Here is what to expect...") organized?',
        choices: ['In time order, as a series of steps', 'As a comparison of two neighborhoods', 'As a cause followed by several effects', 'As a list of reasons to support a claim'],
        answer: 0,
        coach: [null, 'Does paragraph 4 compare neighborhoods, or walk through replacement day?', 'Look at the words "First," "Next," "On replacement day," and "Afterward."', 'Is paragraph 4 arguing for a claim, or telling homeowners what happens in order?'],
        explain: 'The signal words *first*, *next*, *on replacement day*, and *afterward* walk the reader through the process in order. Choice C is the trap: the steps happen one after another, but the paragraph does not say one step *causes* the next.'
      },
      {
        type: 'mc', stimulus: P_LEAD, skill: sStructRole, followUp: true,
        stem: 'What is the main role of the second paragraph?',
        choices: ['It explains why lead is harmful to children.', 'It proves that the city\'s water is unsafe to drink.', 'It shows why the current treatment is not enough, which sets up the need for a new plan.', 'It describes the steps a crew follows on replacement day.'],
        answer: 2,
        coach: ['Harm to children is covered in paragraph 1, not paragraph 2.', 'Paragraph 2 says the current chemical treatment "works well"—does it call the water unsafe?', null, 'Crew steps appear in paragraph 4.'],
        hint: 'What would the reader not understand if this paragraph were missing?',
        explain: 'Paragraph 2 says the coating "works well, but it is not a permanent fix." Without it, readers might wonder why the city needs to replace pipes at all. Choice B goes too far: the paragraph says the treatment works well; it never says the water is unsafe.'
      },
      {
        type: 'mc', stimulus: P_LEAD, skill: sStructSignals,
        stem: 'Which sentence from the article shows a **cause-and-effect** relationship?',
        choices: ['"In March, the City Council approved a ten-year plan to replace every remaining lead line."', '"When water sits in a lead pipe for hours, tiny amounts of the metal can dissolve into it."', '"First, you will receive a letter about six weeks ahead."', '"The work will begin in the neighborhoods with the oldest housing."'],
        answer: 1,
        coach: ['That states an action by the council, without showing what caused what.', null, '"First" and "six weeks ahead" show time order, not cause and effect.', 'That tells where the work begins, not why something happens.'],
        explain: 'Water sitting in the pipe (cause) lets lead dissolve into it (effect). The signal word *when* links the two. Choice C is a step in a sequence, not a cause, and choices A and D report decisions without linking a cause to a result.'
      },
      {
        type: 'mc', skill: sStructMain,
        stem: 'A writer wants to help readers decide between a prepaid phone plan and a two-year contract plan. Which structure would work **best**?',
        choices: ['Sequence, telling the history of cell phones', 'Compare and contrast, showing how the two plans are alike and different', 'Description, listing every feature of the prepaid plan', 'Cause and effect, explaining why phone bills are high'],
        answer: 1,
        coach: ['History won\'t help a shopper weigh two current plans.', null, 'Describing only the prepaid plan leaves out the two-year contract.', 'Explaining why bills are high does not compare the two choices.'],
        explain: 'Choosing between two options calls for **compare and contrast**, so readers can weigh one plan against the other. Choice C describes only one of the two plans, so it would not help readers decide.'
      },
      {
        type: 'mc', stimulus: P_LEAD, skill: sStructRole,
        stem: 'Why does the author end the article with the fifth paragraph?',
        choices: ['To give readers steps they can take to stay safer while they wait', 'To show that the replacement plan is likely to fail', 'To compare hot water and cold water heaters', 'To sum up the history of lead pipes in Ashford'],
        answer: 0,
        coach: [null, 'Nothing in paragraph 5 doubts the replacement plan—it tells residents what to do *until* their pipe is replaced.', 'Hot water is mentioned because it dissolves lead faster, not to compare heaters.', 'History is covered briefly in paragraph 1, not at the end.'],
        explain: 'The paragraph begins "Until your line is replaced, you can lower your risk" and then gives practical actions. It does not criticize the plan (B), and it mentions hot water only to explain why to use cold water, not to compare water heaters (C).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sStructMain,
        stimulus: 'In July, heavy rains washed out two sections of the Riverwalk bike path. As a result, commuter traffic shifted onto Main Street, causing morning bus delays of ten to fifteen minutes. In response, the city opened a temporary gravel detour along the canal.',
        hint: 'Notice the trouble caused by washed-out sections and what the city built to fix it.',
        stem: 'How is this paragraph organized overall?',
        choices: ['Problem and solution', 'Compare and contrast', 'Description of bicycle laws', 'Classification of rainstorms'],
        answer: 0,
        coach: [null, 'Are two different paths being compared for features?', 'Bicycle laws are not mentioned.', 'The rain starts a problem, not a list of storm types.'],
        explain: 'Washed-out paths and bus delays state a **problem**, and the temporary canal detour presents the **solution**.'
      },
      {
        type: 'mc', skill: sStructMain,
        stimulus: 'While the North Branch offers twenty quiet study carrels and weekend hours, it has no public printers. The South Branch, on the other hand, closes on Saturdays and Sundays, yet provides three high-speed printers and two private meeting rooms.',
        hint: 'Spot the contrast signal "While" and "on the other hand."',
        stem: 'Which text structure does this paragraph use?',
        choices: ['Sequence of events', 'Cause and effect', 'Compare and contrast', 'Problem and solution'],
        answer: 2,
        coach: ['Nothing is ordered by date or time.', 'Does one branch cause the other to close on weekends?', null, 'No problem is being solved—two branches are weighed side by side.'],
        explain: '**While** and **on the other hand** signal a **compare-and-contrast** look at the strengths and limits of the two branches.'
      },
      {
        type: 'mc', skill: sStructSignals,
        stimulus: 'Sentence 1: "The factory installed noise baffles above the stamping press." Sentence 2: "Consequently, decibel readings in the packaging bay dropped by half."',
        hint: 'Ask what "Consequently" tells the reader about Sentence 2.',
        stem: 'Which relationship does the signal word **Consequently** show between the two sentences?',
        choices: ['Time sequence only', 'Cause and effect', 'Contrast between two machines', 'An example of a definition'],
        answer: 1,
        coach: ['"Consequently" means "as a result," not merely "next in time."', null, 'Both sentences describe the result of one change, not a contrast.', 'No term is being defined here.'],
        explain: '**Consequently** means "as a result," marking installing the baffles as the cause and quieter readings as the effect.'
      },
      {
        type: 'mc', skill: sStructSignals,
        stimulus: 'Notice: "Before signing your lease, check every appliance. Next, photograph any existing wall scuffs. Finally, send a copy of the move-in checklist to the office within 48 hours."',
        hint: 'Look at "Before," "Next," and "Finally" guiding physical actions.',
        stem: 'Which structure do the signal words create in this notice?',
        choices: ['Sequence (step-by-step order)', 'Compare and contrast', 'Faulty reasoning', 'Cause and effect'],
        answer: 0,
        coach: [null, 'Only one move-in process is described—nothing is compared.', 'These are practical instructions, not a logical flaw.', 'Photographing scuffs does not cause sending the checklist.'],
        explain: '*Before*, *Next*, and *Finally* arrange concrete steps in **chronological sequence**.'
      },
      {
        type: 'mc', skill: sStructRole,
        stimulus: 'Paragraph 1: "Working from home eliminates commuting costs and saves hours each week." Paragraph 2: "However, remote employees often report feeling isolated from teammates and missing quick hallway feedback."',
        hint: 'Look at "However" at the start of Paragraph 2.',
        stem: 'What is the role of Paragraph 2 in relation to Paragraph 1?',
        choices: [
          'It presents drawbacks that balance the benefits named in Paragraph 1.',
          'It proves that commuting costs are rising.',
          'It gives step-by-step directions for setting up a home office.',
          'It repeats the exact same point as Paragraph 1 in different words.'
        ],
        answer: 0,
        coach: [null, 'Paragraph 2 discusses isolation and feedback, not commuting costs.', 'No setup instructions appear.', '"However" signals an opposing point, not a restatement.'],
        explain: 'Paragraph 2 introduces the **contrasting downside** (isolation and lost feedback) after Paragraph 1 lists the benefits.'
      },
      {
        type: 'mc', skill: sStructRole,
        stimulus: 'Paragraph 1: "Town Hall\'s new digital permit portal promises same-day reviews for small home repairs." Paragraph 2: "For instance, homeowner Carla Diaz uploaded a deck-stair sketch at 9:00 a.m. and received approval before 3:00 p.m."',
        hint: 'Notice the phrase "For instance" opening Paragraph 2.',
        stem: 'What job does Paragraph 2 perform?',
        choices: [
          'It provides a specific example illustrating the claim in Paragraph 1.',
          'It introduces a counterclaim against online permits.',
          'It explains why deck stairs are unsafe.',
          'It summarizes the history of Town Hall.'
        ],
        answer: 0,
        coach: [null, 'Carla Diaz\'s quick approval supports the portal\'s promise rather than opposing it.', 'Safety rules for stairs are not discussed.', 'No history is included.'],
        explain: '**For instance** signals that Paragraph 2 supplies a concrete real-life **example** showing the same-day review claim in action.'
      }
    ]
  });

  /* ======================================================================
     Lesson 3: Claims, Reasons, and Evidence
     ====================================================================== */
  const P_LIBRARY_OPENING_ARG = `The city library should stay open until 8:00 p.m. on Tuesdays and Thursdays. Evening hours give working adults a quiet place to study for job tests and use public computers. Last year, a four-week evening pilot at the main branch drew 380 visitors after 6:00 p.m. Although keeping the building open adds staff hours, shifting two quiet morning hours from Mondays covers most of the cost.`;
  const sArgParts = 'Identify claims, reasons, and counterclaims';
  const sArgKinds = 'Distinguish strong and weak evidence';
  const sArgMatch = 'Match evidence to a specific claim';
  const sArgAssume = 'Identify unstated assumptions behind a claim';
  L({
    id: 'r-arguments', guided: true,
    examples: {
      [sArgParts]: 'The parts of an argument',
      [sArgKinds]: 'Kinds of evidence',
      [sArgMatch]: 'Does the evidence fit the claim?',
      [sArgAssume]: 'Finding unstated assumptions'
    },
    objectives: ['Find the main claim of an argument', 'Tell reasons apart from evidence', 'Match evidence to the claim it supports', 'Recognize a counterclaim and a rebuttal', 'Identify unstated assumptions that link evidence to a claim'],
    body: `
      **Quick check** · Which sentence is a **claim** (an arguable point) rather than a checkable fact: *"The clinic opens at 7:00 a.m."* or *"The clinic should stay open on Saturdays"*?

      :::solution Check your answer
      **"The clinic should stay open on Saturdays."** Someone could agree or disagree with *should*, whereas opening at 7:00 a.m. is a checkable fact.
      :::

      About a third of the GED reading test is built on arguments: opinion columns, letters, speeches, and policy proposals. The essay is about arguments too. In this lesson you will learn to take an argument apart into its pieces, the same way a mechanic takes apart an engine to see how it runs.

      Read this short proposal and predict which sentence states the **rebuttal** (answering the other side's objection):

      > ${P_LIBRARY_OPENING_ARG}

      :::solution Check your prediction
      Look at the last sentence: *"Although keeping the building open adds staff hours..."* states the objection, and *"shifting two quiet morning hours from Mondays covers most of the cost"* is the **rebuttal**. You'll test the full argument at the end of the lesson.
      :::

      If you watch the video, listen for how reasons and evidence work together like walls and a foundation.

      {{video}}

      ## The parts of an argument

      An **argument** is writing that uses reasons and facts to convince readers to accept a specific point or take action. Breaking an argument into its building blocks prevents you from confusing a supporting reason or a critic's objection with the author's main claim.

      Why map the parts before answering questions? Think of a building: the **claim** is the roof, the **reasons** are the walls holding it up, and the **evidence** is the foundation under each wall—if a wall has no foundation, it cannot hold weight.

      - **Claim**: the main point the author wants you to accept. It can be argued, so someone could disagree. *The city should light the River Trail.*
      - **Reason**: a general statement that answers "Why should I believe the claim?" *Lights would make the trail safer.*
      - **Evidence**: specific facts that back up a reason: numbers, study results, examples, expert statements, or personal stories. *14 of 17 crimes on the trail happened after dark.*
      - **Counterclaim**: the other side's view. *Some say the project costs too much.*
      - **Rebuttal**: the author's answer to the counterclaim. *A state grant could pay half the cost.*

      {{check:0}}

      ## Kinds of evidence

      **Evidence** consists of the verifiable facts, data, studies, expert views, or concrete examples used to back up a reason. Knowing which types of evidence carry the most weight prepares you both for reading questions and for comparing two passages in the GED essay.

      Why rank evidence types instead of treating every supporting detail equally? Because a statistic from a broad study or an official record tests a claim across many cases, whereas a single personal story only shows what happened to one person.

      | Type | Example | Watch out for |
      |---|---|---|
      | **Statistics** | "41 percent of trail users said..." | Who was counted? Is the group large enough? |
      | **Research or studies** | "A study of parks in three cities found..." | Does it really match this situation? |
      | **Expert testimony** | "The city engineer estimates..." | Is the person really an expert on *this* topic? |
      | **Examples** | "At the Main Street Diner..." | One example shows something *can* happen, not that it always does. |
      | **Personal story (anecdote)** | "My neighbor told me..." | Moving, but it is one person's experience. |

      :::steps Taking an argument apart
      1. **Find the claim.** Look in the first and last paragraphs for *should*, *must*, *need to*. Ask: "What does the author want me to believe or do?"
      2. **List the reasons.** Often each body paragraph gives one. Signal words such as *first*, *second*, *another reason*, and *finally* help.
      3. **Find the evidence under each reason.** Look for numbers, names, studies, and examples.
      4. **Look for the other side.** Words like *some argue*, *critics say*, *of course*, and *but* often signal a counterclaim and rebuttal.
      5. **Check the links.** Does each piece of evidence actually support *its* reason?
      :::

      :::example Mapping a short argument
      > *Our county should offer free tax-filing help at public libraries. Many residents pay $150 or more to have a simple return prepared. Last year, a pilot program at the Eastgate branch helped 600 families file for free, and 210 of them received refunds they had not known they qualified for. Some officials worry about the cost of training volunteers, but a federal program already provides free training and materials.*

      - **Claim:** the county should offer free tax help at libraries.
      - **Reason 1:** people pay a lot for simple returns. **Evidence:** $150 or more.
      - **Reason 2:** the pilot program worked. **Evidence:** 600 families, 210 surprise refunds.
      - **Counterclaim:** training volunteers costs money. **Rebuttal:** free federal training already exists.
      :::

      {{check:2}}

      ### Where did this go off track?

      {{check:3}}

      ## Does the evidence fit the claim?

      **Relevance** means that a piece of evidence directly tests or supports the exact wording of the claim being made. Checking exact fit keeps you from falling for facts that belong to the right topic yet prove nothing about the specific claim.

      Why read the claim word for word before testing evidence choices? Because test writers regularly slip in true numbers about a nearby topic—like bike sales when the claim is about bike safety.

      :::example Matching evidence
      Claim: *Online booking would reduce missed appointments at the clinic.*

      - "Patients like using apps." *On topic, but liking apps doesn't show fewer missed visits.*
      - "The clinic's phone line is busy most mornings." *A different problem.*
      - "After a nearby clinic added online booking with text reminders, its missed appointments fell by 30 percent." **This matches.** It shows the result the claim predicts.
      :::

      > [!warn] Common traps on argument questions
      > - **A reason posing as the claim:** "Lights would make the trail safer" supports the claim, but it is not the main point.
      > - **On topic but off target:** evidence about the right subject that doesn't prove the specific reason.
      > - **The counterclaim as the author's view:** the author mentions the other side in order to answer it, not to agree with it.
      > - **Strongest-sounding, not best:** a dramatic personal story is usually weaker evidence than a number from a reliable source.

      > [!strategy] Underline the claim word for word
      > When a question says "supports the claim that...," reread the claim in the question and underline its key words. Then test each choice: "If this is true, does it make *that exact statement* more believable?"

      {{check:1}}

      ## Finding unstated assumptions

      An **unstated assumption** (also called an **underlying premise**) is an unmentioned belief that an author quietly relies on to connect a piece of evidence to their claim. Learning to uncover hidden assumptions helps you test whether an argument's logic holds up—and spot weak leaps when you compare passages on the GED essay.

      Why look for what the author *left unsaid*? Because evidence rarely proves a claim all by itself; there is almost always a **bridge idea** connecting them, and if that hidden bridge breaks, the argument collapses.

      :::example Testing the hidden bridge
      > **Argument:** *Our warehouse posted all new safety checklists in English on the main bulletin board, so every worker now knows the updated lockout rule.*

      - **Stated evidence:** Checklists were posted in English on the main board.
      - **Claim:** Every worker now knows the rule.
      - **Unstated assumption:** To connect those two, the writer must assume **every worker reads English comfortably and checks that bulletin board**. If many workers read Spanish or report straight to the loading dock without passing the main board, the hidden bridge breaks—and the claim fails.
      :::

      {{check:5}}

      {{check:6}}

      ## Back to the library hours proposal

      Return to the opening proposal for evening library hours and identify how its parts work together.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sArgParts,
        hint: 'One sentence states what the store should do; the other three give measurable facts.',
        stem: 'These sentences come from a short memo. Drag each one to show whether it is the **claim** or **evidence**.',
        items: ['Our store should add a second overnight stocker.', 'Last month, shelves were still half empty at opening on 12 of 30 days.', 'Customer complaints about empty shelves have risen 25 percent since August.', 'Our one overnight stocker works an average of six hours of overtime a week.'],
        targets: [{ label: 'Claim', answer: [0] }, { label: 'Evidence', answer: [1, 2, 3] }],
        explain: 'The first sentence is the point the writer wants accepted, and someone could disagree with it, so it is the **claim**. The other three are specific, checkable facts (12 of 30 days, 25 percent, six hours) that back it up, so they are **evidence**.'
      },
      {
        type: 'mc', skill: sArgMatch,
        hint: 'Match the word "safer"—which choice actually measures safety?',
        stem: 'A writer claims that *"the city\'s new bike lanes have made downtown streets safer."* Which evidence would **best** support this claim?',
        choices: ['Bike sales at downtown shops have doubled since the lanes opened.', 'Many residents say the bike lanes make downtown look more modern.', 'Traffic injuries downtown fell from 48 to 29 in the year after the lanes opened.', 'Several other cities in the state are planning to build bike lanes.'],
        answer: 2,
        coach: ['More bikes sold does not prove riders are getting injured less often.', 'Appearance does not measure safety.', null, 'Plans in other cities say nothing about safety downtown here.'],
        why: ['Bike sales at downtown shops have doubled since the lanes opened -> More bikes does not show that streets are safer.', 'How the lanes look has nothing to do with safety.', 'Correct. Fewer injuries is a direct measure of safety.', 'What other cities plan says nothing about safety here.'],
        explain: 'The claim is about **safety**, and a drop in injuries measures safety directly. Choice A is the most tempting because it is a real number about bikes, but more people buying bikes does not show that anyone is safer.'
      },
      {
        type: 'mc', skill: sArgKinds,
        stimulus: 'A school district wants to know whether free breakfast in classrooms improves attendance. Four supporters offer evidence.',
        hint: 'Look for measured results across many students rather than one story or opinion.',
        stem: 'Which piece of evidence gives the **strongest** support for the claim?',
        choices: [
          'A parent says her son loves eating oatmeal with his friends.',
          'A two-year study of 18 district schools found morning tardies fell by 19 percent after classroom breakfast began.',
          'A local bakery donated napkins for the first week of the program.',
          'Everyone on the parent committee agrees breakfast is the most important meal.'
        ],
        answer: 1,
        coach: ['One parent\'s story shows one child likes the food, not whether school attendance improved.', null, 'Donating napkins does not measure attendance.', 'Committee agreement is an opinion, not data on attendance.'],
        explain: 'A multi-year study across 18 schools measuring a **19 percent drop in tardies** provides specific, relevant, broad evidence.'
      },
      {
        type: 'mc', skill: sArgParts,
        stimulus: 'Proposal: "Our hospital should provide shuttle vans from the train station. Currently, 30 percent of night nurses walk four blocks after midnight. Critics argue vans cost too much to insure, yet the city transit grant covers 80 percent of shuttle insurance."',
        hint: 'Check what job "Critics argue vans cost too much to insure" does in the paragraph.',
        stem: 'A learner read *"Critics argue vans cost too much to insure"* and labeled it the author\'s **main claim**. Why is that wrong?',
        choices: [
          'It is a counterclaim raised by the other side so the author can answer it with the transit grant.',
          'It is a statistic proving night nurses prefer walking.',
          'The author wrote the paragraph to oppose shuttle vans.',
          'Main claims always appear at the very end of a paragraph.'
        ],
        answer: 0,
        coach: [null, 'Insurance cost is an objection, not a statistic about nurses walking.', 'Check sentence 1—"Our hospital should provide shuttle vans."', 'Claims often appear in sentence 1; the mistake is confusing the critics\' view with the author\'s.'],
        explain: 'When an author writes *"Critics argue..."* followed by *"yet..."*, they are introducing a **counterclaim** only to rebut it—not endorsing it as their own claim.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_LIBRARY_OPENING_ARG, skill: sArgParts,
        reflect: 'How did spotting "Although..." help you separate the counterclaim from the rebuttal?',
        hint: 'Look at what the final sentence accomplishes in the argument.',
        stem: 'In the library hours proposal, what is the purpose of the last sentence (*"Although keeping the building open..."*)?',
        choices: [
          'To introduce a new claim about closing the library on Mondays',
          'To acknowledge the added staffing cost and answer how the library can pay for it',
          'To prove that 380 visitors used computers during the morning',
          'To list every job duty of evening library staff'
        ],
        answer: 1,
        coach: ['Shifting two quiet morning hours is a way to afford evening hours, not a goal to close Mondays.', null, 'The 380 visitors came after 6:00 p.m., not in the morning.', 'Staff job duties are not listed.'],
        explain: 'The sentence raises the **counterclaim** (added staff hours) and immediately provides the **rebuttal** (shifting quiet Monday morning hours to cover most of the cost).'
      },
      {
        type: 'mc', skill: sArgAssume,
        stimulus: 'Proposal: "If the county installs free Wi-Fi routers inside all public parks, every local high school student will be able to finish online homework after school."',
        hint: 'Ask what must ALREADY be true for park Wi-Fi alone to let every student finish online homework.',
        stem: 'Which **unstated assumption** does this proposal depend on?',
        choices: [
          'Public parks already exist in the county.',
          'All public parks close before sunset.',
          'Every student owns a laptop or device, has safe transportation to a park, and can work outdoors in any weather.',
          'Installing Wi-Fi routers costs taxpayer money.'
        ],
        answer: 2,
        coach: [
          'Parks existing is implied by "all public parks," not the hidden link to finishing homework.',
          'Closing before sunset would actually hurt the argument rather than help it.',
          null,
          'Router cost is unrelated to whether Wi-Fi lets every student finish homework.'
        ],
        explain: 'Wi-Fi in a park only lets *every* student finish online homework if the author assumes they **all have working devices, safe park access, and usable weather/space**.'
      },
      {
        type: 'mc', skill: sArgAssume,
        stimulus: 'Notice: "Since our clinic now texts appointment reminders 24 hours ahead, missed appointments will drop to zero."',
        hint: 'Compare what is *written* in the sentence with what is *unstated* and quietly assumed.',
        stem: 'A learner read this notice and picked *"The clinic texts reminders 24 hours ahead"* as the **unstated assumption**. Why is that wrong?',
        choices: [
          'That fact is directly stated in the sentence; the unstated assumption is that every patient has a working cell phone, reads texts, and faces no sudden travel or illness conflicts.',
          'Appointment reminders never reduce missed visits.',
          'Missed appointments are always zero at every clinic.',
          'An unstated assumption must always repeat the claim word for word.'
        ],
        answer: 0,
        coach: [
          null,
          'Reminders often help reduce no-shows—the flaw is mistaking a *stated* fact for an *unstated* assumption.',
          'Saying missed visits will drop to zero is the author\'s overly bold claim, not already true everywhere.',
          'An *unstated* assumption is never written out word for word—it is the hidden bridge.'
        ],
        explain: 'An **unstated** assumption cannot be a sentence printed right on the page; it is the **hidden premise** (such as assuming all patients can receive texts and never face sudden obstacles).'
      }
    ],
    keyPoints: [
      'The claim is the main point; it can be argued.',
      'Reasons answer "why?"; evidence gives the specific facts behind each reason.',
      'Evidence types: statistics, studies, experts, examples, and personal stories (usually weakest).',
      'A counterclaim states the other side; the rebuttal is the author\'s answer.',
      'The best evidence matches the exact claim, not just the general topic.',
      'Test an argument\'s hidden bridge by asking what **unstated assumption** must be true for its evidence to prove its claim.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_TRAIL, skill: sArgParts, followUp: true,
        prediction: 'Before looking at the choices, write down the main action the column wants Riverton to take.',
        predictionHint: 'Check the end of paragraph 1.',
        stem: 'What is the author\'s main claim?',
        choices: ['The River Trail is one of Riverton\'s best features.', 'The city should install lights along the entire River Trail.', 'Lighting would make the River Trail safer.', 'Solar-powered lights cost almost nothing to run.'],
        answer: 1,
        coach: ['Praise in sentence 1 introduces the topic, not the policy action the writer argues for.', null, 'Safety is one reason *why*—what is the main action proposed?', 'Low running cost is evidence in the rebuttal paragraph, not the main claim.'],
        why: ['This is an opinion that opens the column, but the argument is about lighting.', 'Correct. The rest of the column gives reasons for this.', 'This is the first reason supporting the claim.', 'This is evidence in the rebuttal paragraph.'],
        explain: 'The last sentence of the first paragraph states what the author wants: "The city should install lights along the full length of the trail." Choice C is the classic trap: it is a **reason** that supports the claim, not the claim itself.'
      },
      {
        type: 'mc', stimulus: P_TRAIL, skill: sArgMatch, followUp: true,
        stem: 'Which evidence from the column best supports the reason that lighting would make the trail **safer**?',
        choices: ['"Many east side residents work shifts at the hospital and the distribution center."', '"The city\'s engineering office estimates the cost at $1.2 million."', '"41 percent of trail users said they would walk or bike to work more often."', '"14 of the 17 crimes reported on the trail last year happened after dark."'],
        answer: 3,
        coach: ['Shift schedules explain commuting needs, not trail safety.', 'The $1.2 million figure is about cost, not safety.', 'The 41 percent survey supports getting to work, not safety.', null],
        explain: 'If most trail crimes happen after dark, adding light addresses the time when crime occurs. Choice C is true and comes from the column, but it supports a different reason: getting to work.'
      },
      {
        type: 'mc', stimulus: P_TRAIL, skill: sArgParts,
        stem: 'What does the fourth paragraph do in the argument?',
        choices: ['It presents a counterclaim about cost and then answers it.', 'It gives the author\'s main claim for the first time.', 'It admits that the project is not worth the money.', 'It offers a personal story to make readers care.'],
        answer: 0,
        coach: [null, 'The main claim appeared back in paragraph 1.', 'Even though it says "That is real money," it goes on to show the cost is about $30,000 a year with a grant.', 'The neighbor\'s personal story is in paragraph 5, not paragraph 4.'],
        explain: 'The paragraph opens with the other side ("Some council members argue that the project is too expensive") and then gives a **rebuttal**: solar power, a state grant, and a yearly cost of about $30,000. Choice C is the trap: the author says "That is real money," but goes on to argue the cost is manageable.'
      },
      {
        type: 'drag', stimulus: P_TRAIL, skill: sArgMatch,
        stem: 'Drag each piece of evidence to the reason it supports.',
        items: ['14 of 17 trail crimes happened after dark.', 'A study in three cities found crime reports dropped after lighting.', '41 percent of users would commute on the trail more if it were lit.', 'Many east side residents start or end shifts in the dark.', 'Solar lights cost almost nothing to run.', 'A state grant could pay up to half.'],
        targets: [{ label: 'Safety', answer: [0, 1] }, { label: 'Getting to work', answer: [2, 3] }, { label: 'Cost is manageable', answer: [4, 5] }],
        explain: 'The crime numbers and the parks study support **safety** (paragraph 2). The survey and the shift workers support **getting to work** (paragraph 3). Solar power and the grant answer the cost concern (paragraph 4).'
      },
      {
        type: 'mc', stimulus: P_TRAIL, skill: sArgKinds, followUp: true,
        stem: 'Which piece of evidence in the column is the **weakest** support for the author\'s claim?',
        choices: ['The police department\'s count of crimes after dark', 'The city survey of trail users', 'The neighbor\'s comment about feeling noticed', 'The engineering office\'s cost estimate'],
        answer: 2,
        coach: ['Police crime data is an official count directly linked to dark hours.', 'A city survey gives measurable data from many trail users.', null, 'An official engineering estimate provides concrete financial figures.'],
        explain: 'The neighbor\'s comment is a personal story about one person\'s feelings. It may move readers, but it does not show that lights would reduce crime or increase use. The police count, the survey, and the cost estimate all come from official sources and give specific numbers.'
      },
      {
        type: 'mc', stimulus: P_TRAIL, skill: sArgParts,
        stem: 'Which statement would be a **counterclaim** to the author\'s argument?',
        choices: ['Lit trails attract more walkers and bikers after work.', 'Solar lights have become cheaper in recent years.', 'Shift workers deserve a safe route home.', 'The money would do more good repairing roads that far more people use.'],
        answer: 3,
        coach: ['Attracting more walkers supports lighting the trail, not opposes it.', 'Cheaper solar lights strengthen the author\'s cost rebuttal.', 'Supporting shift workers backs up the author\'s goal.', null],
        explain: 'A counterclaim argues against the author\'s position. Choice D says the money should be spent elsewhere, which opposes lighting the trail. Choices A, B, and C would all **support** the author\'s claim.'
      },
      {
        type: 'mc', stimulus: P_TRAIL, skill: sArgAssume, followUp: true,
        hint: 'Look at paragraph 3: what does the author assume about those 41% of trail users who say they would commute more if the trail were lit?',
        stem: 'In the third paragraph, the claim that adding lights will put more commuters on the trail relies on which **unstated assumption**?',
        choices: [
          'The River Trail is four miles long.',
          'Darkness—rather than bad weather, job distance, or lack of showers—is a main barrier keeping those surveyed users from walking or biking to work.',
          'Hospital shift workers never drive cars.',
          'Lights cost $1.2 million to install.'
        ],
        answer: 1,
        coach: [
          'The four-mile length is stated directly in paragraph 1.',
          null,
          'Nothing assumes hospital workers never drive; the question is what keeps surveyed trail users from commuting.',
          'The $1.2 million estimate is stated directly in paragraph 4.'
        ],
        explain: 'To jump from survey interest to actual commuting, the writer assumes **lack of lighting** is what currently holds those commuters back (and that people will follow through once lights are built).'
      },
      {
        type: 'mc', skill: sArgAssume,
        stimulus: 'Argument: "Our downtown bakery has earned 4.9 stars across 300 online reviews, so opening a second bakery across town will definitely double our monthly profit."',
        hint: 'Ask what must be true about the new neighborhood, rent, and staffing for a second store to double profit.',
        stem: 'Which **unstated assumption** does this conclusion depend on?',
        choices: [
          'Online reviews are always fake.',
          'The first bakery already sells bread.',
          'All bakeries receive 4.9 stars online.',
          'Customers across town want the same bakery at prices that cover the second store\'s rent, labor, and overhead.'
        ],
        answer: 3,
        coach: [
          'If online reviews were fake, the argument would collapse rather than rely on it.',
          'That the first bakery sells bread is already obvious from "bakery."',
          'That contradicts why the owner brags about 4.9 stars.',
          null
        ],
        explain: 'Assuming high ratings at Store #1 guarantee double profits at Store #2 quietly assumes **similar customer demand and manageable operating costs** at the new location.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sArgParts,
        stimulus: 'Proposal: "The apartment complex should replace its front entry keypad with key fobs. Over the past six months, the gate code has been shared online twice, allowing non-residents into the lobby. Some tenants worry fobs are easy to lose, but each resident receives two fobs and replacements cost only $10."',
        hint: 'Look for the sentence telling what the complex ought to do—not the objection or the facts.',
        stem: 'Which sentence states the author\'s **claim**?',
        choices: [
          'The apartment complex should replace its front entry keypad with key fobs.',
          'The gate code has been shared online twice.',
          'Some tenants worry fobs are easy to lose.',
          'Each resident receives two fobs and replacements cost only $10.'
        ],
        answer: 0,
        coach: [null, 'That is a supporting fact explaining why keypads have a flaw.', 'That is the counterclaim raised by worried tenants.', 'That is the rebuttal answering the counterclaim.'],
        explain: 'Sentence 1 states the arguable action the author wants taken (**replace the keypad with key fobs**).'
      },
      {
        type: 'mc', skill: sArgParts,
        stimulus: 'Opinion note: "Our warehouse should install ceiling fans in the sorting area. Summer temperatures near the roof regularly reach 92 degrees. Plant managers say fans use too much electricity, yet industrial low-speed fans cost less than $4 a day to run."',
        hint: 'Find the sentence that pushes back against the managers\' objection.',
        stem: 'Which part of the note serves as the **rebuttal**?',
        choices: [
          '"Our warehouse should install ceiling fans in the sorting area."',
          '"Summer temperatures near the roof regularly reach 92 degrees."',
          '"Plant managers say fans use too much electricity."',
          '"Industrial low-speed fans cost less than $4 a day to run."'
        ],
        answer: 3,
        coach: ['That is the main claim.', 'That is evidence supporting why cooling is needed.', 'That is the counterclaim from plant managers—look right after "yet."', null],
        explain: 'After stating the managers\' objection (electricity cost), the note answers it with **$4 a day** operating cost—that is the rebuttal.'
      },
      {
        type: 'mc', skill: sArgKinds,
        stimulus: 'A neighborhood association is debating whether lowering the speed limit on Oak Street from 35 mph to 25 mph reduces crashes.',
        hint: 'Look for broad, measured crash data rather than a single story or guess.',
        stem: 'Which piece of evidence is **strongest**?',
        choices: [
          'A resident says cars sound much quieter when driving slowly.',
          'A traffic department report covering five similar streets found injury crashes fell 28 percent in the two years after dropping to 25 mph.',
          'A shop owner guesses shoppers would notice window displays better at 25 mph.',
          'Many drivers say 35 mph feels fine on sunny afternoons.'
        ],
        answer: 1,
        coach: ['How cars sound does not measure crashes.', null, 'A guess about window displays is unrelated to crashes.', 'How drivers feel about 35 mph is an opinion, not crash evidence.'],
        explain: 'Traffic department data across five streets showing a **28 percent drop in injury crashes** is concrete, relevant, and from a reliable source.'
      },
      {
        type: 'mc', skill: sArgKinds,
        stimulus: 'A writer argues that weekend community college workshops help unemployed adults get hired faster.',
        hint: 'Compare an individual anecdote against survey/program tracking data.',
        stem: 'Which evidence provides the **weakest** support for this claim?',
        choices: [
          'State job records tracking 420 participants showed workshop graduates found work three weeks sooner on average.',
          'An employer panel confirmed that 70 percent of interviewed graduates had stronger résumés.',
          'The writer\'s brother attended one Saturday workshop and enjoyed the free coffee.',
          'College records show 82 percent of participants completed a polished job application.'
        ],
        answer: 2,
        coach: ['State records tracking 420 people directly measure hiring speed.', 'Employer data on 70 percent of graduates supports job readiness.', null, 'Tracking 82 percent completing applications measures program outcomes.'],
        explain: 'A single personal anecdote about **enjoying free coffee** neither reflects a broad group nor connects to getting hired faster.'
      },
      {
        type: 'mc', skill: sArgMatch,
        stimulus: 'Claim: "Offering free evening childcare during ESL classes increases how many parents finish the semester."',
        hint: 'Look for evidence that directly measures semester completion by parents.',
        stem: 'Which fact best supports this exact claim?',
        choices: [
          'The childcare room was painted with washable paint last spring.',
          'After free childcare began, parent completion rates in evening ESL classes rose from 54 percent to 81 percent.',
          'Daytime ESL classes meet in the same building.',
          'Two childcare workers speak both English and Spanish.'
        ],
        answer: 1,
        coach: ['Room paint does not measure whether parents finished the semester.', null, 'Meeting in the same building says nothing about completion rates.', 'Bilingual staff is helpful, yet it does not show how many parents finished the course.'],
        explain: 'Completion rates jumping **from 54 percent to 81 percent** directly measures the exact result the claim predicts.'
      },
      {
        type: 'mc', skill: sArgMatch,
        stimulus: 'Claim: "Installing water-bottle refill stations in city parks reduces plastic bottle litter."',
        hint: 'Check which fact actually measures plastic bottle litter in parks.',
        stem: 'Which evidence best supports this claim?',
        choices: [
          'Park crews collected 40 percent fewer plastic bottles from trash and lawns after refill stations were installed.',
          'Stainless steel refill bottles come in four colors at local stores.',
          'Several city parks also added new picnic tables this summer.',
          'Most residents drink tap water at home.'
        ],
        answer: 0,
        coach: [null, 'Store bottle colors do not measure park litter.', 'Picnic tables are unrelated to plastic bottle litter.', 'Drinking tap water at home does not test what happens in parks.'],
        explain: 'A **40 percent drop in collected plastic bottles** directly tests whether refill stations cut litter in parks.'
      },
      {
        type: 'mc', skill: sArgAssume,
        stimulus: 'Argument: "Town Council mailed paper surveys to every property owner in town, so the survey results represent the opinion of all adult residents."',
        hint: 'Ask who lives in town besides property owners—and whether everyone mailed a survey sends it back.',
        stem: 'Which **unstated assumption** is the writer relying on?',
        choices: [
          'Renters hold the same views as property owners (or don\'t count), and mailed surveys get balanced responses back.',
          'Paper surveys cost money to print and mail.',
          'Town Council holds meetings every Tuesday.',
          'Property owners always live outside the town limits.'
        ],
        answer: 0,
        coach: [
          null,
          'Printing cost is unrelated to whether responses represent all adult residents.',
          'Meeting days have nothing to do with survey representativeness.',
          'If property owners lived outside town, mailing them wouldn\'t represent town residents.'
        ],
        explain: 'Equating property-owner survey responses with **all adult residents** silently assumes **renters are represented** and that non-responders match those who mailed forms back.'
      },
      {
        type: 'mc', skill: sArgAssume,
        stimulus: 'Memo: "Because we raised hourly wages for cashiers by $2 an hour, staff turnover at our store will fall by half next quarter."',
        hint: 'Ask what else besides pay might cause cashiers to leave—such as unpredictable scheduling or management.',
        stem: 'Which **unstated assumption** bridges the wage increase to cutting turnover in half?',
        choices: [
          'Cashiers prefer working overnight shifts.',
          'Hourly pay was already doubled last year.',
          'Low pay—rather than unpredictable hours, burnout, or commute issues—is the primary reason cashiers leave.',
          'Customers will stop shopping if wages rise.'
        ],
        answer: 2,
        coach: [
          'Shift preferences are not claimed in the memo.',
          'Nothing mentions doubling pay last year.',
          null,
          'Lost customers would hurt the store rather than helping cut turnover.'
        ],
        explain: 'To expect a $2 raise alone to slash turnover in half, the writer must assume **pay is the main driver of departures**, rather than scheduling or working conditions.'
      }
    ]
  });

  /* ======================================================================
     Lesson 4: Evaluating Arguments: Fact, Opinion, and Faulty Reasoning
     ====================================================================== */
  const P_REPAIR_OPENING = `Auto repair shop ad: "Since Riverbend Auto started mailing reminder postcards in April, oil-change appointments jumped 30 percent—proving our postcards caused every new visit. Plus, our competitor across town wears wrinkled shirts, so why trust his mechanics? Either bring your car to Riverbend today, or expect engine trouble by winter."`;
  const sEvalFactOp = 'Distinguish facts from opinions';
  const sEvalStrength = 'Judge whether evidence is relevant and sufficient';
  const sEvalCred = 'Check source credibility and cherry-picked data';
  const sEvalFallacy = 'Spot faulty reasoning';
  L({
    id: 'r-evaluate-args', guided: true,
    examples: {
      [sEvalFactOp]: 'Fact or opinion?',
      [sEvalStrength]: 'Is the evidence good enough?',
      [sEvalCred]: 'Source credibility and cherry-picked evidence',
      [sEvalFallacy]: 'Faulty reasoning'
    },
    objectives: ['Tell facts from opinions', 'Judge whether evidence is relevant, sufficient, and from a credible source', 'Spot cherry-picked data, uncited claims, and common types of faulty reasoning', 'Decide which claims in an argument are well supported'],
    body: `
      **Quick check** · Which sentence states a **fact** (something checkable) rather than an opinion: *"The city park covers 14 acres"* or *"The city park is the prettiest spot in the county"*?

      :::solution Check your answer
      **"The city park covers 14 acres."** Acres can be measured and verified; "prettiest" is a personal judgment.
      :::

      Finding the parts of an argument is step one. Step two is judging it: Is this evidence any good? Does the conclusion really follow? The GED tests this directly, and the essay depends on it, because you will have to explain which of two arguments is **better supported**. It is also how you protect yourself from bad deals and misleading ads.

      Read this short ad and see if you can spot **three** weak leaps before reading the rules:

      > ${P_REPAIR_OPENING}

      :::solution Check your prediction
      Look for three classic flaws: (1) April postcards didn't necessarily cause every spring oil change (*false cause*), (2) mocking the competitor's shirt attacks the person instead of his work (*personal attack*), and (3) "bring your car here or expect engine trouble" forces two extreme choices (*either/or*). You'll test this ad at the end of the lesson.
      :::

      If you watch the video, listen for the difference between agreeing with a writer's conclusion and checking whether the writer's *evidence* holds up.

      {{video}}

      ## Fact or opinion?

      A **fact** is a statement that can be checked against records, measurements, or observation and proved true or false, while an **opinion** is a belief, feeling, or value judgment that people can reasonably disagree with. Sorting facts from opinions matters because confident-sounding opinions ("Dog parks bring nothing but trouble") often disguise themselves as facts.

      Why ask *"How could someone check this?"* on every statement? Because even a false number ("The city has 200 parks" when it has 40) is still a factual claim—it can be checked—whereas "too expensive" or "unfair" can never be proved with a ruler or receipt.

      - **Fact:** *Carver Field is about three acres.* *Rent on this unit went up $75.*
      - **Opinion:** *Carver Field is the nicest park in town.* *The rent increase is unfair.*

      Opinions often use judgment words: *best, worst, should, must, beautiful, terrible, unfair, important, too much*. Words like *I believe* or *I think* are a giveaway, but many opinions are written as if they were facts. "Dog parks bring nothing but trouble" sounds certain, but it is an opinion.

      > [!note] A fact can be false
      > "The city has 200 parks" is a factual statement, because it can be checked. If the city really has 40 parks, it is a *false* fact claim, but it is still a statement of fact, not an opinion.

      {{check:1}}

      ## Is the evidence good enough?

      **Strong evidence** must be both **relevant** (connected to the exact claim) and **sufficient** (enough reliable proof to support the size of the claim). Testing both prevents you from mistaking one dramatic story or a tiny survey of friends for proof about an entire town.

      Why test relevance and sample size separately? A statement can be 100% factual—like a story about one neighbor's car—yet completely insufficient to prove a sweeping rule.

      1. **Is it relevant?** Does it actually connect to the claim?
      2. **Is it sufficient?** Is there enough of it, from a reliable source, to support a claim that big?

      One bad experience is not enough to prove that something is always dangerous. A survey of six friends is not enough to show what a whole city thinks.

      {{check:2}}

      ## Source credibility and cherry-picked evidence

      **Source credibility** asks whether the writer or study has real expertise and no hidden financial stake (**conflict of interest**), while **cherry-picking** means selecting only the few numbers or dates that flatter one side while hiding the rest. Checking where proof came from—and whether any key context is missing—keeps you from trusting a polished ad disguised as neutral research.

      Why check *who* paid for a study and *which numbers* were left out? Even a real statistic can mislead if an argument drops unfavorable months or relies on **uncited claims** (*"studies show..."* with no named study).

      - **Uncited evidence:** Vague phrases like *"experts say"* or *"reports prove"* without naming a source anyone can check.
      - **Cherry-picked data:** Quoting sales during one holiday week while ignoring a slow quarter, or reporting only the top score while hiding high failure rates.
      - **Conflict of interest:** A bottled-water company funding a flyer attacking city tap water without sharing lab data.

      :::example Spotting a credibility and cherry-picking gap
      > *A flyer paid for by QuickLoan Financial claims: "Our independent survey proves 92 percent of borrowers feel happier after visiting our branch—and national reports show families rely on fast credit."*

      Two red flags jump out: (1) QuickLoan Financial has a **direct financial stake** in praising its own loans, yet gives no sample size or survey questions; and (2) *"national reports show"* is **uncited**, leaving readers unable to verify who was surveyed or what "rely on" meant.
      :::

      {{check:7}}

      ## Faulty reasoning

      **Faulty reasoning** (or a **fallacy**) is a breakdown in logic that makes a weak conclusion look convincing on the surface. Spotting faulty reasoning lets you pinpoint *why* an argument fails on reading tests and explain clearly why one passage is weaker than another in the GED essay.

      Why learn what each error does instead of memorizing fancy Latin names? Because GED questions focus on explaining *the logical jump*—such as twisting an opponent's words (**straw man**), leaning on fear (**appeal to emotion**), or overlooking **alternative causes** when two trends happen together.

      | Type | What it does | Example |
      |---|---|---|
      | **Hasty generalization** | Draws a big conclusion from too few examples | "My cousin's electric car broke down, so electric cars are unreliable." |
      | **Slippery slope** | Claims one step will lead to a chain of disasters, with no proof | "If we allow food trucks downtown, soon every restaurant will close." |
      | **Either/or (false choice)** | Offers only two options when there are more | "Either we cut the library budget, or we raise taxes." |
      | **Personal attack** | Attacks the person instead of the argument | "Don't listen to her plan; she's been divorced twice." |
      | **Straw man** | Twists or exaggerates an opponent's actual point to make it easy to knock down | "She wants slower speed zones near schools, so she clearly wants to ban cars from town." |
      | **Appeal to emotion** | Replaces evidence with fear, guilt, or pity to force agreement | "If you don't vote for this contract today, you don't care about our town's children." |
      | **Bandwagon** | Says something is right because many people do or believe it | "Everyone is switching to this bank, so you should too." |
      | **False cause / correlation** | Assumes that because B happened with or after A, A caused B—ignoring **alternative causes** (a confounding factor) | "Ice cream sales and pool rescues both rise in July, so ice cream causes drownings." *(Alternative cause: summer heat increases both.)* |
      | **Circular reasoning** | Uses the claim itself as the proof | "This is the best plan because no plan is better." |

      You don't need to memorize every name. On the test, you mostly need to recognize **why** the reasoning fails—especially when an **alternative cause** (or third **confounding factor**) explains both trends better than the author's claim.

      {{check:5}}

      {{check:6}}

      :::steps Evaluating an argument
      1. **Find the claim and reasons** (from the last lesson).
      2. **Sort facts from opinions.** Which statements can be checked?
      3. **Test each piece of evidence:** relevant? enough? reliable source?
      4. **Look for leaps.** Does the author jump from one example to "always," from one step to disaster, or from the person to the idea?
      5. **Decide:** which parts of the argument hold up, and which don't?
      :::

      :::example Spotting the flaw
      > *Since the new manager started in March, sick days at the warehouse have gone up. Clearly the new manager is making employees ill.*

      What happened first? A new manager arrived. What followed? More sick days. The author jumps to "the manager caused it," but March is also the start of allergy season, and there could be many other reasons. This is **false cause**: following in time is not the same as causing.
      :::

      {{check:0}}

      :::example A strong reason inside a weak argument
      > *The proposed parking garage should not be built on Elm Street. A traffic study by the county found it would add 900 car trips a day to a street that already backs up at rush hour. Also, the developer who proposed it drives a flashy sports car, so he obviously doesn't care about the neighborhood.*

      The traffic study is **relevant** and comes from a **reliable** source, so that reason is well supported. The comment about the sports car is a **personal attack**; it says nothing about the garage. A fair judgment: the argument has one strong reason and one faulty one.
      :::

      ### Where did this go off track?

      {{check:3}}

      > [!warn] Common traps on evaluation questions
      > - **Opinion dressed as fact:** a confident sentence with no evidence is still an opinion.
      > - **Strong feelings, weak proof:** an emotional story can be moving without proving anything.
      > - **Agreeing is not evaluating:** a claim can be one you agree with and still be badly supported.
      > - **Throwing out the whole argument:** one flaw does not make every reason wrong. Look for the parts that hold up.

      > [!strategy] Ask "So what?" and "How do you know?"
      > For each sentence in an argument, ask: *How do you know?* If the answer is a number, a study, or a checkable fact, it is evidence. If the answer is "because I say so," it is opinion. Then ask: *So what? Does this actually prove the point?* That catches most faulty reasoning.

      ## Back to the auto shop ad

      Return to the opening Riverbend Auto ad and identify the specific logical flaw in its final sentence.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sEvalFallacy,
        hint: 'Notice how one small price change is claimed to trigger a chain of disasters.',
        stem: 'Read the statement: *"If the city raises downtown parking meters by 25 cents, soon no one will be able to afford to shop downtown, and every store on Main Street will go out of business."* What kind of faulty reasoning is this?',
        choices: ['Personal attack', 'Slippery slope', 'Bandwagon', 'Circular reasoning'],
        answer: 1,
        coach: ['No individual person is being insulted here.', null, 'Does the writer claim "everyone agrees with me"?', 'The claim is not repeating itself as proof; it predicts a chain reaction.'],
        why: ['No person is being attacked.', 'Correct. A small step is said to lead to a chain of disasters, with no evidence.', 'The writer does not say "everyone thinks so."', 'The claim is not used as its own proof.'],
        explain: 'A 25-cent increase is said to lead to "no one" shopping and "every store" closing, with no evidence for any link in the chain. That is a **slippery slope**. It is not bandwagon, because the writer never appeals to what most people think.'
      },
      {
        type: 'multi', skill: sEvalFactOp,
        hint: 'Ask which statements could be checked in public records or by measurement.',
        stem: 'Which of these statements are **facts**? Select all that apply.',
        choices: ['The Westfield Parks Board meets on the first Tuesday of each month.', 'A dog park would be a wonderful addition to the town.', 'The proposed dog park would cover about one acre.', 'Dog owners are more responsible than other residents.', 'The city owns the empty lot behind the public works garage.'],
        answer: [0, 2, 4],
        explain: 'The meeting day, the size of the park, and who owns the lot can all be checked in public records, so they are **facts**. "Wonderful" and "more responsible" are judgments that people could disagree with, so B and D are **opinions**.'
      },
      {
        type: 'mc', skill: sEvalStrength,
        stimulus: 'Argument: "Our town\'s new recycling bins fail to keep raccoons out. Last night I saw a raccoon tip over my neighbor\'s bin on Maple Lane, and another person on social media complained about the lids too."',
        hint: 'Ask whether two sightings are enough to prove the bins fail across the whole town.',
        stem: 'Why is the evidence in this argument **insufficient**?',
        choices: [
          'Two informal incidents cannot prove how well the bins work across an entire town.',
          'Raccoons never knock over trash cans.',
          'Social media comments are always illegal to quote.',
          'The argument contains no claim.'
        ],
        answer: 0,
        coach: [null, 'Raccoons can knock over bins, so that is not the logical flaw.', 'Quoting social media is allowed, but one online complaint is still weak evidence.', 'The first sentence states a clear claim ("fail to keep raccoons out").'],
        explain: 'Drawing a town-wide conclusion from **two anecdotes** (one neighbor and one online post) is a hasty generalization—not enough data to judge all bins.'
      },
      {
        type: 'mc', skill: sEvalStrength,
        stimulus: 'Column: "Do not trust any part of the transit agency\'s report. On page 2, the writer uses a cheesy joke about morning traffic, and the font on the cover looks outdated."',
        hint: 'Ask whether a bad joke or outdated font proves the numbers inside the report are false.',
        stem: 'A reader agreed that the entire transit report should be thrown out based on this column. What evaluation mistake did the reader make?',
        choices: [
          'Dismissing an entire report over surface style rather than checking whether its data holds up',
          'Checking too many official statistics before deciding',
          'Confusing a fact with a valid survey',
          'Using circular reasoning to measure font size'
        ],
        answer: 0,
        coach: [null, 'Neither the column nor the reader checked any statistics in the report.', 'The column only mentions a joke and a font, not a survey.', 'Font style is an irrelevant criticism, not circular reasoning.'],
        explain: 'An outdated font or cheesy joke says nothing about **whether the report\'s facts and evidence are accurate**. Good evaluators test the actual data instead of dismissing a source on style.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_REPAIR_OPENING, skill: sEvalFallacy,
        reflect: 'What other realistic options exist besides "visit Riverbend today" or "expect engine trouble"?',
        hint: 'Look closely at the wording "Either bring your car to Riverbend today, or expect engine trouble by winter."',
        stem: 'What kind of faulty reasoning appears in the final sentence of the Riverbend Auto ad?',
        choices: [
          'False choice (either/or)',
          'Bandwagon',
          'Circular reasoning',
          'Hasty generalization'
        ],
        answer: 0,
        coach: [null, 'The ad does not argue "everyone goes to Riverbend."', 'It does not repeat "Riverbend is best because it is best."', 'It forces two extreme outcomes rather than jumping from one example.'],
        explain: 'Claiming drivers must **either** visit Riverbend today **or** expect engine trouble ignores other mechanics and routine maintenance—a classic **false choice (either/or)**.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Council debate: Maria proposed adding two evening bus trips on weekdays. Her opponent replied: *"Maria wants to run empty buses all night long and bankrupt the city treasury."* ',
        hint: 'Compare what Maria actually proposed with how her opponent exaggerated it.',
        stem: 'Which logical flaw does the opponent commit?',
        choices: [
          'Circular reasoning, repeating the same sentence twice',
          'Straw man, twisting Maria\'s limited proposal into an extreme version that is easier to attack',
          'Hasty generalization, judging all riders by one late bus',
          'Bandwagon, claiming everyone agrees with Maria'
        ],
        answer: 1,
        coach: [
          'He exaggerates her proposal rather than repeating a single phrase as proof.',
          null,
          'He does not cite a single late bus example.',
          'He opposes Maria rather than appealing to popular opinion.'
        ],
        explain: 'Turning **"two evening bus trips"** into **"empty buses all night long and bankrupt the city"** is a **straw man**—attacking a distorted version of her real argument.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Local article: "Neighborhoods with more streetlights also report more late-night car break-ins, proving that installing bright streetlights attracts car thieves."',
        hint: 'Ask what third factor might explain why BOTH streetlights and car break-ins appear together in certain areas.',
        stem: 'Which **alternative cause** most plausibly weakens the writer\'s conclusion?',
        choices: [
          'Busy commercial neighborhoods have heavier nighttime parking and traffic, leading cities to install more lights there and thieves to find more parked cars.',
          'Streetlights use LED bulbs that shine brighter than older fixtures.',
          'Some residents sleep with their curtains closed.',
          'Car doors are usually made of painted steel.'
        ],
        answer: 0,
        coach: [
          null,
          'Bulb type does not explain why break-ins occur near streetlights.',
          'Curtains do not explain why higher streetlight counts align with break-ins.',
          'Car construction is true everywhere and does not explain the correlation.'
        ],
        explain: 'Busy nightlife or commercial corridors (**confounding factor**) lead to both more streetlights and more parked cars to target—**correlation does not prove causation**.'
      },
      {
        type: 'mc', skill: sEvalCred,
        stimulus: 'Ad for ClearSleep Drops: "Independent studies prove ClearSleep works in minutes! In our company\'s Friday afternoon poll of 18 customers who bought a second bottle, 94 percent gave it five stars."',
        hint: 'Check three clues: who ran the poll, who was included (repeat buyers), and whether "independent studies" are named.',
        stem: 'Which combination of flaws makes this ad\'s evidence unreliable?',
        choices: [
          'The ad cites too many medical journals and interviews first-time buyers only.',
          'The "independent studies" are uncited, and the company cherry-picked only satisfied repeat customers.',
          'Eighteen customers is too large a group to count accurately.',
          'Giving five stars is an objective laboratory measurement.'
        ],
        answer: 1,
        coach: [
          'No medical journals are named, and the poll includes *only* people who already bought a second bottle.',
          null,
          'Eighteen people is a tiny sample, not too large.',
          'Star ratings from repeat buyers are subjective opinions, not lab tests.'
        ],
        explain: 'Claiming **"independent studies"** without naming any source is **uncited evidence**, and polling only customers who liked it enough to buy a second bottle is **cherry-picking** plus a **conflict of interest**.'
      }
    ],
    keyPoints: [
      'A fact can be checked; an opinion is a judgment people can disagree with.',
      'Good evidence is relevant (on target), sufficient (enough, from a credible source), and free of cherry-picking.',
      'Watch for hasty generalization, slippery slope, either/or, personal attack, straw man, appeal to emotion, bandwagon, and false cause / alternative causes.',
      'One flaw does not sink every reason. Judge each part of the argument.',
      'Ask "How do you know?" and "Does this actually prove the point?"'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_DOG_PARK, skill: sEvalFallacy, followUp: true,
        prediction: 'Before looking at the choices, notice how many dog-bite examples the author gives to say all dog parks are dangerous.',
        predictionHint: 'Count the incidents mentioned in paragraph 3.',
        stem: 'In the third paragraph, the author says a bite at another dog park "proves that these parks are dangerous." What is the problem with this reasoning?',
        choices: ['It attacks the person who was bitten instead of the park.', 'It assumes that everyone in town agrees with the author.', 'It draws a broad conclusion from a single incident.', 'It offers only two choices when there are more.'],
        answer: 2,
        coach: ['The writer is not insulting the bitten person.', 'Check paragraph 4 for the "everyone on my street" claim—what happens here in paragraph 3?', null, 'The either/or error comes later in paragraph 5.'],
        why: ['No one is being attacked here.', 'That would be bandwagon, which appears in a different paragraph.', 'Correct. One bite, told second-hand, cannot prove all dog parks are dangerous.', 'That is the either/or error in the fifth paragraph.'],
        explain: 'One bite, at a different park, reported second-hand ("my sister\'s neighbor"), is far too little evidence to prove that dog parks in general are dangerous. That is a **hasty generalization**. Choice D describes a real flaw in the letter, but it is in the fifth paragraph, not this sentence.'
      },
      {
        type: 'mc', stimulus: P_DOG_PARK, skill: sEvalFallacy,
        stem: 'Why is the author\'s comment about Mr. Haddad\'s lawn an example of faulty reasoning?',
        choices: ['It attacks Mr. Haddad personally instead of responding to his ideas about the park.', 'It assumes that because many people signed a petition, the plan is good.', 'It predicts that one decision will lead to a series of bad results.', 'It uses the claim as proof of itself.'],
        answer: 0,
        coach: [null, 'Does the letter mention a petition, or talk about Mr. Haddad\'s lawn?', 'Predictions of disasters appear in paragraph 3, not paragraph 4.', 'Is the writer repeating a claim as its own proof?'],
        explain: 'Whether Mr. Haddad mows his lawn has nothing to do with whether a dog park is a good idea. Attacking the person instead of the argument is a **personal attack**. Choice B describes bandwagon, but the letter never mentions a petition.'
      },
      {
        type: 'mc', stimulus: P_DOG_PARK, skill: sEvalFallacy,
        stem: 'Which sentence from the letter offers a **false choice** (either/or)?',
        choices: ['"I have lived next to Carver Field for 26 years."', '"Dog parks bring nothing but trouble."', '"The city already owns that land, and no one uses it now."', '"Either we keep Carver Field for our children, or we hand it over to dogs."'],
        answer: 3,
        coach: ['That states a checkable fact about how long the author lived nearby.', 'That is an unsupported opinion, not a two-option ultimatum.', 'That suggests an alternative lot, rather than forcing two extreme choices.', null],
        explain: 'The plan would fence off only about one acre, so the field could serve both children and dogs. Presenting only two extreme options is an **either/or** error. Choice B is an opinion stated as fact, but it does not offer a choice between two options.'
      },
      {
        type: 'mc', stimulus: P_DOG_PARK, skill: sEvalStrength, followUp: true,
        stem: 'Which reason in the letter is the **best supported**?',
        choices: ['A dog park will lead to dogs running loose on playgrounds.', 'The dog park would take over space used for youth soccer practice, and the league has no other field.', 'Most people on the author\'s street oppose the plan.', 'Mr. Haddad cannot be trusted to plan a park.'],
        answer: 1,
        coach: ['Predicting dogs on every playground is an unsupported slippery slope.', null, '"Everyone I have talked to on my street" is an informal, tiny sample.', 'Judging Mr. Haddad\'s lawn is an irrelevant personal attack.'],
        hint: 'Look for the reason that is based on checkable facts rather than predictions or attacks.',
        explain: 'The soccer reason rests on checkable facts: where the park would go, what the area is used for now, and what the league says. Choice C is the most tempting, but "everyone I have talked to on my street" is a tiny, unscientific sample, and using it as proof is the **bandwagon** error.'
      },
      {
        type: 'drag', skill: sEvalFactOp,
        stem: 'Drag each statement to show whether it is a **fact** or an **opinion**.',
        items: ['The dog park would fence off about one acre of Carver Field.', 'Dog parks bring nothing but trouble.', 'Youth soccer teams practice on the north side of the field on weekday evenings.', 'The board would be foolish to approve this plan.', 'The author has lived next to Carver Field for 26 years.', 'Carver Field is the most beautiful spot in Westfield.'],
        targets: [{ label: 'Fact', answer: [0, 2, 4] }, { label: 'Opinion', answer: [1, 3, 5] }],
        explain: 'The size of the park, the soccer schedule, and how long the author has lived there can all be checked, so they are **facts**. "Nothing but trouble," "foolish," and "most beautiful" are judgments, so they are **opinions**, even when they are written with confidence.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stem: 'Read the argument: *"The Corner Café started playing music in its dining room in June. In July, its sales went up 10 percent. The music clearly made customers spend more."* What is the main weakness of this argument?',
        choices: ['It attacks the café owner instead of the evidence.', 'It uses an emotional story instead of numbers.', 'It says many people agree, so the claim must be true.', 'It assumes that because sales rose after the music started, the music caused the rise.'],
        answer: 3,
        coach: ['No person is attacked here.', 'The argument actually cites a number (10 percent).', 'It never appeals to popular agreement.', null],
        explain: 'Sales may have gone up in July for many reasons, such as summer tourists or a new menu item. Assuming that one event caused another just because it came first is **false cause**. Choice B is wrong because the argument actually does use a number (10 percent).'
      },
      {
        type: 'mc', stimulus: P_DOG_PARK, skill: sEvalFactOp, followUp: true,
        hint: 'Look for a statement that can be verified against city property records.',
        stem: 'Which sentence from the Carver Field letter states a **fact** rather than an opinion?',
        choices: [
          '"I have never seen a worse use of public money."',
          '"Dog parks bring nothing but trouble."',
          '"The city already owns that land, and no one uses it now."',
          '"Soon no child in Westfield will be safe outside."'
        ],
        answer: 2,
        coach: ['"Worse use" is a value judgment.', '"Nothing but trouble" is a broad personal opinion.', null, 'Predicting every child will be unsafe is a dramatic prediction, not a checkable fact.'],
        explain: 'Whether the city owns a parcel behind the public works garage and whether it is currently unused can be checked in city records, making it a **fact**.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Town meeting remark: "My opponent suggests moving recycling pickup from Tuesdays to Wednesdays. Why does she hate working families and want trash piling up in our yards for weeks?"',
        hint: 'Notice both how the remark distorts a one-day schedule shift and tries to trigger anger.',
        stem: 'Which pair of reasoning flaws appears in this remark?',
        choices: [
          'Circular reasoning and expert testimony',
          'Straw man and appeal to emotion',
          'Statistical sampling and false analogy',
          'Hasty generalization and neutral reporting'
        ],
        answer: 1,
        coach: [
          'The remark twists a Tuesday-to-Wednesday move rather than repeating itself as proof or citing an expert.',
          null,
          'No statistics or comparisons are offered.',
          'Calling a one-day move "hating working families" is emotional distortion, not neutral reporting.'
        ],
        explain: 'Stretching a **one-day pickup change** into wanting *"trash piling up for weeks"* is a **straw man**, and accusing her of *"hating working families"* is an **appeal to emotion**.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Newsletter claim: "Every April through July, both ice cream shop visits and public swimming-pool rescues rise together. Therefore, eating ice cream makes swimmers careless in the water."',
        hint: 'Look for a seasonal factor that increases both ice cream purchases and swimming.',
        stem: 'What is the main flaw in this argument?',
        choices: [
          'It relies on an unverified personal anecdote from one swimmer.',
          'It attacks lifeguards personally instead of studying water safety.',
          'It confuses correlation with causation, ignoring the alternative cause of warm summer weather bringing more people to pools and ice cream shops.',
          'It offers only two extreme choices about summer recreation.'
        ],
        answer: 2,
        coach: [
          'The claim looks at seasonal April–July trends, not one swimmer\'s story.',
          'No lifeguard is attacked here.',
          null,
          'No either/or choice appears.'
        ],
        explain: 'Warm weather is an **alternative cause (confounding factor)** that drives both more ice cream sales and more pool crowding—rising together does not prove causation.'
      },
      {
        type: 'mc', skill: sEvalCred, followUp: true,
        stimulus: 'Brochure from Apex Roof Coatings: "Roofers everywhere agree our paint cuts summer cooling bills in half! When we tested our coating on two garages in breezy May weather, indoor temperatures were cooler than on a scorching July afternoon the year before."',
        hint: 'Examine three issues: the uncited claim, who published it, and comparing May against July.',
        stem: 'Why should a homeowner view this brochure\'s evidence with skepticism?',
        choices: [
          'Comparing breezy May to scorching July cherry-picks weather conditions, "roofers everywhere" is uncited, and the company selling the product wrote the brochure.',
          'Two garages is too large a study to evaluate fairly.',
          'Cooler temperatures in May prove the coating stops winter snow.',
          'Roofers never work on garages.'
        ],
        answer: 0,
        coach: [
          null,
          'Two garages is tiny, not too large—and comparing May weather to July is unfair.',
          'Comparing May to July measures seasonal weather change, not winter snow.',
          'Roofers can coat garages, so that isn\'t the flaw.'
        ],
        explain: 'Comparing **May weather to July heat** cherry-picks conditions, **"roofers everywhere agree"** is **uncited**, and the seller has a clear **conflict of interest**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sEvalFactOp,
        stimulus: 'Newsletter note: "(1) The Pine Street clinic added evening hours on Thursdays in March. (2) Waiting room chairs were replaced with vinyl seating. (3) Evening hours are the best improvement the clinic has ever made. (4) Walk-in patients waited an average of 14 minutes last month."',
        hint: 'Find the sentence that uses a judgment word like "best" that people could disagree about.',
        stem: 'Which sentence states an **opinion**?',
        choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
        answer: 2,
        coach: ['Sentence 1 gives a checkable schedule fact.', 'Sentence 2 describes a checkable furniture change.', null, 'Sentence 4 reports a measurable average wait time.'],
        explain: 'Sentence 3 uses the judgment **"best improvement,"** which cannot be measured or proved true or false.'
      },
      {
        type: 'mc', skill: sEvalFactOp,
        stimulus: 'Memo: "Employee badge scans at the north gate are checked daily by security. Changing to smart badges was a smart move that makes our building feel far friendlier."',
        hint: 'Separate the checkable security procedure from the value judgment.',
        stem: 'Which statement from the memo is a **fact**?',
        choices: [
          'Employee badge scans at the north gate are checked daily by security.',
          'Changing to smart badges was a smart move.',
          'The building feels far friendlier now.',
          'Smart badges are worth every penny.'
        ],
        answer: 0,
        coach: [null, '"Smart move" is an opinion.', '"Feels far friendlier" is a subjective impression.', 'Saying something is "worth every penny" is a judgment.'],
        explain: 'Whether security checks badge scans daily can be verified in logs, making it a **fact**.'
      },
      {
        type: 'mc', skill: sEvalStrength,
        stimulus: 'Claim: "Adding a dedicated turn lane at Oak and Fourth will reduce rear-end crashes."',
        hint: 'Choose evidence that directly measures rear-end crashes at similar intersections.',
        stem: 'Which evidence gives the **strongest, most relevant** support for the claim?',
        choices: [
          'A county traffic engineer\'s study of six similar intersections showed rear-end crashes fell 35 percent after adding turn lanes.',
          'A driver wrote online that turning left at Oak and Fourth feels stressful during lunch.',
          'The city repainted crosswalk stripes two blocks north on Elm Street last fall.',
          'Oak Street has three coffee shops and a hardware store.'
        ],
        answer: 0,
        coach: [null, 'One driver feeling stressed does not measure crashes.', 'Crosswalks two blocks away do not test turn lanes at Oak and Fourth.', 'Naming nearby businesses says nothing about crash rates.'],
        explain: 'An engineering study measuring a **35 percent drop in rear-end crashes** across six similar intersections is both relevant and sufficient.'
      },
      {
        type: 'mc', skill: sEvalStrength,
        stimulus: 'Proposal: "Our office should switch to a new payroll vendor because three employees on the third floor said they like the new vendor\'s mobile app colors."',
        hint: 'Ask whether liking app colors proves a payroll system is reliable for the whole company.',
        stem: 'Why is the evidence in this proposal weak?',
        choices: [
          'It relies on an irrelevant preference from only three people rather than testing accuracy, cost, or reliability.',
          'Mobile apps never display payroll information.',
          'Three employees cannot work on the third floor.',
          'Payroll vendors never have mobile apps.'
        ],
        answer: 0,
        coach: [null, 'Many payroll apps work well; the flaw is using *app colors* from three people as proof.', 'Where the employees sit is not impossible—it is just too small and off-target.', 'The proposal says the vendor already has a mobile app.'],
        explain: 'Liking **app colors** is irrelevant to payroll performance, and **three employees** is far too small a sample.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Comment: "My neighbor bought a hybrid car and had to replace a tire after two weeks. Clearly, hybrid cars are unreliable and poorly built."',
        hint: 'Look at how many cars the writer tested before judging all hybrids, and whether a flat tire proves poor design.',
        stem: 'Which logical flaw appears in this comment?',
        choices: ['Hasty generalization', 'Personal attack', 'Bandwagon', 'Circular reasoning'],
        answer: 0,
        coach: [null, 'No person\'s character is attacked here.', 'It does not argue "everyone agrees."', 'It draws a broad rule from one unrelated tire issue, rather than repeating the claim as proof.'],
        explain: 'Jumping from **one neighbor\'s tire replacement** to condemning all hybrid cars is a **hasty generalization**.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Letter: "Everyone in my carpool agrees that the county should widen Highway 12, so there is no doubt that widening the road is the right plan."',
        hint: 'Notice the appeal to what "everyone in my carpool" thinks instead of traffic data.',
        stem: 'What type of faulty reasoning does this letter use?',
        choices: ['Bandwagon', 'Slippery slope', 'False cause', 'Personal attack'],
        answer: 0,
        coach: [null, 'No chain of future disasters is predicted.', 'It does not claim one event caused another because of timing.', 'No critic is personally insulted.'],
        explain: 'Claiming a plan must be right simply because **everyone in a group agrees**—with no facts or engineering evidence—is the **bandwagon** fallacy.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Debate statement: "Councilwoman Cho asked to audit overtime spending in the parks department. Clearly, she wants to close every public park and take playgrounds away from neighborhood kids."',
        hint: 'Compare auditing overtime with closing every park.',
        stem: 'Which type of faulty reasoning is used here?',
        choices: [
          'Straw man and appeal to emotion',
          'Circular reasoning',
          'Statistical correlation',
          'Verified expert testimony'
        ],
        answer: 0,
        coach: [
          null,
          'It distorts Cho\'s audit request into closing playgrounds rather than repeating a claim as its own proof.',
          'No numbers or correlation are cited.',
          'No expert is cited.'
        ],
        explain: 'Turning an **overtime audit** into **"close every park"** is a **straw man**, and invoking *"take playgrounds away from kids"* adds an **appeal to emotion**.'
      },
      {
        type: 'mc', skill: sEvalFallacy,
        stimulus: 'Blog post: "Cities with more coffee shops also tend to have more commuter bike lanes, proving that drinking espresso inspires people to build bike infrastructure."',
        hint: 'Ask what shared city feature (like population density or young urban neighborhoods) causes both more coffee shops and more bike lanes.',
        stem: 'Why does the blog post\'s conclusion fail?',
        choices: [
          'It attacks coffee shop owners personally.',
          'It mistakes correlation for causation and overlooks alternative causes such as neighborhood density and city size.',
          'It uses an either/or choice between coffee and bikes.',
          'It quotes an uncited construction engineer.'
        ],
        answer: 1,
        coach: [
          'No person is insulted here.',
          null,
          'No two-choice ultimatum appears.',
          'No engineer is quoted.'
        ],
        explain: 'Dense urban neighborhoods independently attract **both coffee shops and bike lanes**—an **alternative cause** rather than coffee inspiring construction.'
      },
      {
        type: 'mc', skill: sEvalCred,
        stimulus: 'Flyer from BrightGrid Solar: "Industry insiders confirm solar panels boost home value instantly! On our top three sunny days last June, test homes sold within two weeks."',
        hint: 'Look at the source, the uncited phrase, and the three-day June slice.',
        stem: 'Which evaluation identifies the main weakness of this flyer?',
        choices: [
          'Solar panels never work in June.',
          'It relies on an uncited claim ("industry insiders"), cherry-picks three peak days, and comes from a company selling solar panels.',
          'Selling a home in two weeks is always impossible.',
          'The flyer shares too many independent university studies.'
        ],
        answer: 1,
        coach: [
          'June is typically sunny—that is why choosing three peak days is cherry-picking.',
          null,
          'Homes can sell quickly, yet three cherry-picked cases prove nothing general.',
          'No independent university studies are cited.'
        ],
        explain: 'Combining an **uncited source**, **cherry-picked best days**, and a **seller\'s conflict of interest** leaves the claim poorly supported.'
      },
      {
        type: 'mc', skill: sEvalCred,
        stimulus: 'Press release from FastTax Software: "Tax experts agree our app cuts filing stress in half! In a feedback box popped up right after users received a refund, 88 percent clicked the smiley face."',
        hint: 'Ask who got asked for feedback (only users who just got a refund) and who is missing.',
        stem: 'What makes the 88 percent statistic misleading?',
        choices: [
          'It cherry-picks only users celebrating a refund while excluding users who owed money or quit mid-filing—and "tax experts agree" is uncited.',
          'Smiley faces cannot be counted accurately.',
          'Eighty-eight percent is lower than half.',
          'Tax software never asks for feedback.'
        ],
        answer: 0,
        coach: [
          null,
          'The issue is who was polled, not counting clicks.',
          '88 percent is well above 50 percent.',
          'The prompt states the app showed a pop-up box.'
        ],
        explain: 'Polling only **refund recipients** hides frustrated users (**cherry-picking**), and **"tax experts agree"** cites no actual study (**uncited evidence**).'
      }
    ]
  });

  /* ======================================================================
     Lesson 5: Comparing Two Texts
     ====================================================================== */
  const P_CHECKOUT_A = `**Passage A (a grocery chain's press release):** *Our new self-checkout lanes let customers with a few items skip the line. Average wait times at our Pine Street store fell from seven minutes to four in the first month. No cashiers lost their jobs; several moved to help customers in the aisles.*`;
  const P_CHECKOUT_B = `**Passage B (a letter from a customer):** *I am 78, and the new self-checkout machines at the Pine Street store confuse me. Last week the machine kept saying "unexpected item in bagging area," and I waited ten minutes for help. The store says lines are shorter, but there are now only two cashier lanes open instead of five.*`;
  const P_PREAMBLE = `"We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America."`;
  const P_CHECKOUT = P_CHECKOUT_A + '\n\n' + P_CHECKOUT_B;
  const P_BIKE_A = `**Text A (City Transportation Office):** *Bike lanes along Elm Street cut peak-hour crashes by 22 percent over twelve months and kept 180 cars a day off the bridge.*`;
  const P_BIKE_B = `**Text B (Elm Street Hardware Owner):** *Since the bike lanes replaced curb parking, our weekday deliveries unload two blocks away, and morning walk-in sales fell 15 percent.*`;
  const P_BIKE_PAIR = P_BIKE_A + '\n\n' + P_BIKE_B;
  const sCmpRelate = 'Identify agreement and differences';
  const sCmpChart = 'Track evidence across two texts';
  const sCmpRespond = 'Predict how one author would respond';
  const sCmpContext = 'Compare format, audience, and historical era';
  L({
    id: 'r-compare-texts', guided: true,
    examples: {
      [sCmpRelate]: 'What paired-passage questions ask',
      [sCmpChart]: 'Keep the two texts straight',
      [sCmpRespond]: '"How would Author A respond?"',
      [sCmpContext]: 'Non-debate paired passages: format, audience, and era'
    },
    objectives: ['Read two texts on the same topic and keep them straight', 'Compare their purposes, points of view, and evidence', 'Predict how one author would respond to the other', 'Compare non-debate passages that differ in format, audience, or historical era'],
    body: `
      **Quick check** · Two sources agree that *"downtown bus fares rose by 25 cents,"* while Text A calls the increase *"necessary"* and Text B calls it *"unfair."* Do the authors disagree on the **fact** or the **judgment**?

      :::solution Check your answer
      **The judgment.** Both agree on the 25-cent fact; they disagree on whether the fare hike was fair or necessary.
      :::

      Some GED reading sets give you **two passages on the same topic** and ask questions about both. The essay works this way too: you read two arguments and decide which is better supported. In daily life you do this whenever you compare two news stories, two job offers, or what a company says versus what customers say.

      Read these two short reactions to the Elm Street bike lanes and predict how the **City Transportation Office** would respond to the hardware owner's complaint:

      > ${P_BIKE_A}
      >
      > ${P_BIKE_B}

      :::solution Check your prediction
      The city office wouldn't necessarily deny that curb parking changed; instead, it would likely point to the **22 percent drop in crashes** or look for loading-zone fixes rather than removing all safety lanes. You'll test that response at the end of the lesson.
      :::

      If you watch the video, listen for how a quick two-column chart stops details from Passage A and Passage B from blurring together.

      {{video}}

      ## What paired-passage questions ask

      **Paired-passage synthesis** means reading two separate texts on one topic side by side to see where they agree, where they clash, and what one adds that the other leaves out. Knowing the six question types ahead of time keeps you from answering only about Passage A when a question asks about *both*.

      Why test "both" statements piece by piece? Because wrong choices on paired passages often combine one true detail from Passage A with one detail that appears only in Passage B.

      - **Agreement:** What do both authors accept as true?
      - **Difference:** How do their purposes, claims, or points of view differ?
      - **Evidence:** What kind of support does each use? Which is stronger?
      - **Response:** How would Author A most likely react to an idea in Passage B?
      - **Added information:** What does one passage tell you that the other leaves out?
      - **Tone and structure:** Is one formal and the other personal? One a list, the other a story?

      {{check:0}}

      ## Keep the two texts straight

      A **comparison chart** is a simple two-column table that tracks each text's source, purpose, claim, evidence, and tone separately. Separating the two passages on scratch paper keeps you from pinning Passage B's numbers or tone onto Author A.

      Why jot quick notes for Passage A *before* reading Passage B? Reading two opposing texts back-to-back blurs details—putting each text in its own column locks in who said what.

      | | Passage A | Passage B |
      |---|---|---|
      | Source / author | | |
      | Purpose | | |
      | Main claim or point | | |
      | Key evidence | | |
      | Tone | | |

      :::steps Reading paired passages
      1. **Read Passage A** and jot one line: who wrote it, why, and the main point.
      2. **Read Passage B** the same way. Then ask: *Is B for or against A's view, or just giving different information?*
      3. **Fill in the chart** quickly (a few words per box).
      4. **For each question, check which passage it asks about.** Find the answer in *that* passage.
      5. **For "both" questions,** every part of the right answer must be true for both texts.
      :::

      :::example Two views on self-checkout
      > ${P_CHECKOUT_A}
      >
      > ${P_CHECKOUT_B}

      | | A | B |
      |---|---|---|
      | Purpose | Promote the change | Complain about it |
      | Point of view | Positive | Negative |
      | Evidence | Store-wide wait times | One personal experience; count of open lanes |

      **What do they agree on?** Both say self-checkout lanes were added at the Pine Street store. **How do they differ?** A says waits are shorter; B says her wait was longer and fewer cashier lanes are open. **Which is better supported?** A uses data across many customers, but it comes from the company, which has a reason to look good. B is one person's story, but her count of open lanes is a checkable fact that A leaves out. A careful reader notices the strengths and limits of each.
      :::

      {{check:1}}

      ### Where did this go off track?

      {{check:2}}

      ## "How would Author A respond?"

      **Perspective response** means predicting how one writer would react to a point or piece of evidence raised in the other passage, based strictly on what that writer values and states. Grounding your prediction in Author A's own priorities prevents extreme guesses like "Author A would call the other writer a liar."

      Why avoid extreme reactions when predicting an author's response? Unless an author actually accuses the other side of lying, a realistic response either explains why their priority still outweighs the objection or offers a narrower counterargument.

      In the self-checkout example, how would the customer most likely respond to the claim that waits "fell from seven minutes to four"? The customer would probably say the **average** hides shoppers who need help and wait longer. The customer would not say the numbers are made up: nothing in the letter suggests that.

      {{check:3}}

      > [!warn] Common traps on paired passages
      > - **Wrong passage:** the detail is real, but it comes from the other text.
      > - **Half true for "both":** the choice fits one passage but not the other.
      > - **Too extreme a response:** predicting that an author would reject *everything* in the other passage when she only disagrees with part of it.
      > - **Agreement that isn't there:** two texts on the same topic do not always disagree. Sometimes one simply adds information.

      > [!strategy] Label every answer choice A, B, or both
      > Before choosing, mark each choice: does it describe Passage A, Passage B, both, or neither? For a question about Passage B, cross out everything marked A or neither. This takes ten seconds and removes the most common trap.

      ## Non-debate paired passages: format, audience, and era

      **Non-debate paired passages** are two texts on the same topic that **do not argue pro vs. con**; instead, they differ in **format** (such as a personal diary vs. a technical manual), **target audience** (general families vs. city engineers), or **historical era** (1890s memoir vs. modern safety bulletin). Recognizing when two texts simply serve different jobs keeps you from forcing a fake disagreement onto complementary sources.

      Why does the GED pair texts from different formats or time periods? Because strong readers can step back and ask: *"How do a 19th-century worker's account and a 21st-century engineering report illuminate two sides of the same human problem?"*

      | When texts differ in... | Ask yourself | Example pair |
      |---|---|---|
      | **Format** | Is one a personal narrative or letter, and the other a step-by-step notice or report? | Storm memoir vs. emergency shelter checklist |
      | **Audience** | Is one written for everyday residents and the other for specialists or supervisors? | Patient medicine handout vs. nurse dosing protocol |
      | **Historical era** | What tools, laws, or risks changed over time, and what human concern stayed the same? | 1898 telegraph dispatch log vs. 2024 digital rail safety report |

      :::example Comparing a patient handout and a clinic protocol
      > **Text 1 (Patient Discharge Sheet):** *Take one blue tablet each morning with breakfast. Call the nurse line right away if you feel dizzy when standing up.*
      >
      > **Text 2 (Staff Pharmacy Bulletin):** *Medication X lowers blood pressure by relaxing vessels; nurses must record sitting and standing blood pressure before discharge and verify patient understanding of orthostatic fall precautions.*

      Do Text 1 and Text 2 disagree? **No!** Both focus on safely managing dizziness. Text 1 uses plain commands for a **patient audience** in a **take-home checklist format**, while Text 2 uses clinical reasoning (*orthostatic fall precautions*) for **medical staff**.
      :::

      {{check:5}}

      {{check:6}}

      ## Back to the Elm Street bike lanes

      Return to the two short texts on Elm Street and predict how the city transportation office would respond to the hardware owner.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sCmpRelate,
        hint: 'Check every choice against BOTH Passage A and Passage B—both must support it.',
        stimulus: P_CHECKOUT,
        stem: 'At Pine Street, which statement is supported by **both** passages?',
        choices: ['Wait times at the Pine Street store have gone down.', 'The Pine Street store now has self-checkout lanes.', 'Fewer cashier lanes are open than before.', 'Older customers find the machines confusing.'],
        answer: 1,
        coach: ['Only Passage A claims waits dropped; Passage B reports waiting ten minutes.', null, 'Only Passage B counts two open cashier lanes instead of five.', 'Only Passage B mentions an older customer feeling confused.'],
        why: ['Only Passage A says this; Passage B describes a longer wait.', 'Correct. Both passages describe the new self-checkout lanes.', 'Only Passage B mentions the number of open lanes.', 'Only Passage B says this, and only about one customer.'],
        explain: 'Both the press release and the letter describe self-checkout machines at the Pine Street store. Choice A is the trap: it is true for Passage A, but Passage B describes a ten-minute wait. A "both" answer has to fit both texts.'
      },
      {
        type: 'mc', skill: sCmpChart,
        hint: 'Scan Passage B for a concrete number that Passage A never mentions.',
        stimulus: P_CHECKOUT,
        stem: 'At Pine Street, what does Passage B include that Passage A leaves out?',
        choices: ['The average wait time before the change', 'The fact that no cashiers lost their jobs', 'The number of cashier lanes open before and after the change', 'The name of the store where the machines were added'],
        answer: 2,
        coach: ['Wait time before the change (seven minutes) is in Passage A, not B.', 'Cashiers moving to aisles is stated in Passage A, not B.', null, 'Both passages name the Pine Street store.'],
        explain: 'Only the customer reports that two cashier lanes are open "instead of five." Choices A and B appear only in Passage A, and the store name appears in both.'
      },
      {
        type: 'mc', skill: sCmpRelate,
        stimulus: P_CHECKOUT,
        hint: 'Test whether *"No cashiers lost their jobs"* is supported by Passage B.',
        stem: 'A learner chose *"No cashiers lost their jobs and wait times dropped"* as something **both** passages agree on. What mistake did the learner make?',
        choices: [
          'Treating details that appear only in Passage A as if both passages agreed on them',
          'Mixing up the store name with another chain',
          'Thinking Passage B supports self-checkout machines',
          'Confusing a tone word with an opinion'
        ],
        answer: 0,
        coach: [null, 'Both passages agree the store is on Pine Street.', 'The learner took Passage A\'s claims, not Passage B\'s support.', 'The error is attributing Passage A\'s claims to both texts.'],
        explain: 'Only **Passage A** claims no cashiers lost jobs and average waits dropped—Passage B actually challenges the wait-time claim. Always check "both" answers against each text separately.'
      },
      {
        type: 'mc', skill: sCmpRespond,
        stimulus: P_CHECKOUT,
        hint: 'Think about how the grocery chain could defend its 4-minute store-wide average without accusing the customer of lying.',
        stem: 'How would the author of **Passage A** most likely respond to the customer\'s complaint in **Passage B**?',
        choices: [
          'The customer is making up the ten-minute wait to hurt store sales.',
          'Although individual customers sometimes need help at the machines, average wait times across the store still improved.',
          'Self-checkout machines should be removed from every store immediately.',
          'Cashiers were fired because the machines replaced them.'
        ],
        answer: 1,
        coach: ['Extreme accusations of lying are rarely supported unless the text suggests dishonesty.', null, 'Passage A strongly promotes self-checkout rather than wanting to remove it.', 'Passage A explicitly says no cashiers lost their jobs.'],
        explain: 'Passage A focuses on **store-wide averages** and notes cashiers moved into aisles to help shoppers—a measured response acknowledges one shopper\'s wait while standing by the overall average.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_BIKE_PAIR, skill: sCmpRespond,
        reflect: 'Why did avoiding extreme guesses help you choose the city office\'s likely reply?',
        hint: 'Match the transportation office\'s main evidence (22% fewer crashes, 180 cars off the bridge) against the shop owner\'s loading problem.',
        stem: 'How would the **City Transportation Office** (Text A) most likely respond to the **Elm Street Hardware Owner** (Text B)?',
        choices: [
          'Acknowledge delivery challenges while noting that safer streets and reduced bridge traffic justify keeping bike lanes, perhaps with dedicated loading zones.',
          'Claim the hardware store\'s 15 percent sales drop never happened.',
          'Immediately tear out the Elm Street bike lanes because curb parking is more important than crashes.',
          'Argue that hardware stores do not need delivery trucks.'
        ],
        answer: 0,
        coach: [null, 'Nothing in Text A accuses the shop owner of faking sales numbers.', 'Text A highlights crash reductions and bridge relief—why would it abandon its own goal immediately?', 'Saying stores need no deliveries ignores the owner\'s real logistics problem.'],
        explain: 'A balanced response stays faithful to Text A\'s safety and traffic data while addressing the owner\'s curb-access issue practically.'
      },
      {
        type: 'mc', skill: sCmpContext,
        stimulus: '**Text A (City Hurricane Flyer for Households):** "Keep one gallon of water per person for three days, charge portable phone batteries, and know your neighborhood shelter address before storms arrive."\n\n**Text B (Public Works Pump Station Manual):** "Backup diesel generators at Pump Stations 1–6 must run weekly 20-minute load tests; intake grates must be cleared prior to any tropical storm watch."',
        hint: 'Notice who each document speaks to (households vs. public works crews) and whether they clash or complement each other.',
        stem: 'How do **Text A** and **Text B** differ in audience and purpose?',
        choices: [
          'Text A argues against emergency shelters, while Text B supports building them.',
          'Text A gives everyday preparedness steps for residents, while Text B sets technical maintenance procedures for city crews.',
          'Both texts are written for diesel generator mechanics.',
          'Text B contradicts Text A by advising residents not to store water.'
        ],
        answer: 1,
        coach: [
          'Neither text argues against shelters—Text A tells households to know their shelter address.',
          null,
          'Text A is written for general households, not mechanics.',
          'The texts cover different roles (home readiness vs. city infrastructure) without contradicting each other.'
        ],
        explain: 'These non-debate texts share storm readiness while addressing **different audiences and formats**: household checklist (**Text A**) vs. technical crew manual (**Text B**).'
      },
      {
        type: 'mc', skill: sCmpContext,
        stimulus: '**Text 1 (1914 Bakery Apprentice Letter):** "We stoke the brick coal ovens at three in the morning so the neighborhood loaves cool on wooden racks before the factory whistle."\n\n**Text 2 (Modern Commercial Bakery Guide):** "Program automated deck ovens to preheat at 4:15 a.m. and log core internal loaf temperatures on the food-safety tablet before wrapping."',
        hint: 'Ask whether Text 2 argues against Text 1, or simply reflects a different time period and format.',
        stem: 'A learner read these two texts and concluded: *"Text 2 proves the 1914 apprentice was lying about baking bread at night."* What mistake did the learner make?',
        choices: [
          'Forcing a modern contradiction onto two texts from different eras and formats instead of noticing how technology changed baking work',
          'Forgetting that modern bakeries never bake bread in the morning',
          'Assuming coal ovens used tablets for temperature logs',
          'Mixing up a bread recipe with a grocery ad'
        ],
        answer: 0,
        coach: [
          null,
          'Modern bakeries still start preheating before dawn (4:15 a.m.).',
          'Only Text 2 (modern) mentions tablets; the learner\'s error was claiming Text 2 disproves Text 1.',
          'Neither text is a grocery ad.'
        ],
        explain: 'Comparing a **1914 personal letter** with a **modern workplace guide** highlights how tools and safety logging changed over time—neither text calls the other false.'
      }
    ],
    keyPoints: [
      'Paired passages ask how two texts on the same topic relate: agreement, difference, evidence, and response.',
      'A quick two-column chart keeps the passages from blurring together.',
      'For "both" questions, the answer must be true for each passage.',
      'Predict responses from what the author cares about; avoid extreme predictions.',
      'Label each answer choice A, B, both, or neither before picking.',
      'Not all paired passages debate pro vs. con—some simply differ in format, target audience, or historical era.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: `**Passage A**\n${P_ROUTE9_LETTER}\n\n---\n\n**Passage B**\n${P_ROUTE9_NOTICE}`,
        skill: sCmpRelate, followUp: true,
        prediction: 'Before looking at the choices, name one fact about Route 9 evening ridership that both Denise Okafor and the transit notice accept.',
        predictionHint: 'Compare paragraph 2 of the letter with "Why is this change being made?" in the notice.',
        stem: 'Which fact is stated or accepted in **both** passages?',
        choices: ['Route 9 evening trips carried fewer riders than daytime trips.', 'A ride-share trip from the north side costs about $22.', 'The savings will pay for more service on Routes 2 and 5.', 'Riders will attend a board meeting on October 14.'],
        answer: 0,
        coach: [null, 'Check Passage B—does the notice mention a $22 ride-share cost?', 'Routes 2 and 5 appear in Passage B, not in Passage A.', 'October 14 is mentioned only in Passage A.'],
        why: ['Correct. The notice gives 6 versus 31 riders, and the letter admits evening ridership was lower.', 'Only the letter mentions ride-share costs.', 'Only the notice mentions Routes 2 and 5.', 'Only the letter mentions the meeting.'],
        explain: 'The notice gives the numbers (6 riders per evening trip versus 31 during the day), and the letter admits "evening ridership on Route 9 was lower than on daytime routes." Each of the other choices appears in only one passage.'
      },
      {
        type: 'mc', stimulus: `**Passage A**\n${P_ROUTE9_LETTER}\n\n---\n\n**Passage B**\n${P_ROUTE9_NOTICE}`,
        skill: sCmpChart, followUp: true,
        stem: 'How do the purposes of the two passages differ?',
        choices: ['Passage A explains a new schedule, while Passage B argues against it.', 'Both passages try to persuade the transit board to change its mind.', 'Passage A argues for restoring service, while Passage B informs riders about the change.', 'Passage A entertains readers, while Passage B instructs them.'],
        answer: 2,
        coach: ['Check which passage is the letter to the editor and which is the service notice.', 'Does the transit agency\'s own notice try to persuade the board to reverse its cut?', null, 'Neither passage is written to entertain.'],
        explain: 'The letter ends with "I urge the board to restore..." so it **persuades**. The notice lists dates, times, reasons, and options in neutral language, so it **informs**. Choice A reverses the two passages, a common trap on paired-passage questions.'
      },
      {
        type: 'mc', stimulus: `**Passage A**\n${P_ROUTE9_LETTER}\n\n---\n\n**Passage B**\n${P_ROUTE9_NOTICE}`,
        skill: sCmpChart,
        stem: 'Which information in Passage B most challenges a point made in Passage A?',
        choices: ['Route 9 now runs from 5:30 a.m. to 7:00 p.m.', 'Sunday trips on Route 9 have also been discontinued.', 'Rider Services can be reached on weekdays.', 'Flex Ride offers evening trips for $3.50 if booked two hours ahead.'],
        answer: 3,
        coach: ['The 5:30 a.m. to 7:00 p.m. schedule matches what the letter already states.', 'Cutting Sunday trips would strengthen the letter writer\'s complaint, not challenge it.', 'A customer service phone number does not answer the $22 ride-share claim.', null],
        hint: 'Which point in the letter depends on riders having "few other choices"?',
        explain: 'The letter argues that night riders have "few other choices" and compares a $22 ride-share to hours of pay. The notice describes a $3.50 evening option the letter never mentions. (The letter writer might still object that booking two hours ahead is hard for shift workers, but the information weakens her point.) Choice B adds to the problem; it does not challenge her.'
      },
      {
        type: 'mc', stimulus: `**Passage A**\n${P_ROUTE9_LETTER}\n\n---\n\n**Passage B**\n${P_ROUTE9_NOTICE}`,
        skill: sCmpRespond, followUp: true,
        stem: 'How would the author of Passage A most likely respond to the notice\'s reason for the change (6 riders per evening trip versus 31 during the day)?',
        choices: ['She would say the transit authority made up the numbers.', 'She would say low numbers matter less than the fact that night riders have few other ways to get home.', 'She would agree that the service cut was the right decision.', 'She would say more buses should be added to Routes 2 and 5.'],
        answer: 1,
        coach: ['Does her letter accuse the board of faking ridership counts?', null, 'She urges the board to restore evening trips, so she disagrees with the cut.', 'Her focus is restoring Route 9 evening service, not adding buses to Routes 2 and 5.'],
        explain: 'In the letter, she accepts that evening ridership was lower but argues that "a bus system exists to get people where they need to go, not only to fill seats." Choice A is too extreme: nothing in her letter questions the board\'s numbers.'
      },
      {
        type: 'drag', stimulus: `**Passage A**\n${P_ROUTE9_LETTER}\n\n---\n\n**Passage B**\n${P_ROUTE9_NOTICE}`,
        skill: sCmpChart,
        stem: 'Drag each detail to show where it appears.',
        items: ['Evening Route 9 trips no longer run.', 'A ride-share home costs about $22.', 'Flex Ride costs $3.50 per trip.', 'Walking home in winter darkness is dangerous.', 'Routes 2 and 5 will get more frequent service.'],
        targets: [{ label: 'Only Passage A (letter)', answer: [1, 3] }, { label: 'Only Passage B (notice)', answer: [2, 4] }, { label: 'Both passages', answer: [0] }],
        explain: 'Both passages say evening Route 9 trips ended. Only the letter mentions the ride-share cost and the danger of walking home in the dark. Only the notice mentions Flex Ride and the added service on Routes 2 and 5.'
      },
      {
        type: 'mc', stimulus: `**Passage A**\n${P_ROUTE9_LETTER}\n\n---\n\n**Passage B**\n${P_ROUTE9_NOTICE}`,
        skill: sCmpRelate,
        stem: 'Which choice best describes the difference in **tone** between the two passages?',
        choices: ['Passage A is personal and urgent, while Passage B is neutral and businesslike.', 'Passage A is humorous, while Passage B is angry.', 'Both passages are formal and neutral.', 'Passage A is neutral, while Passage B is apologetic.'],
        answer: 0,
        coach: [null, 'Nothing in the letter is humorous, and the notice is calm rather than angry.', 'Does Denise Okafor\'s letter sound neutral, or personally urgent?', 'Check the notice—does it apologize, and is the letter neutral?'],
        explain: 'The letter uses "I," describes workers "racing to catch the last bus," and urges action before winter, so it is personal and urgent. The notice uses short headings and plain facts, so it is neutral and businesslike. It never apologizes (D).'
      },
      {
        type: 'mc', stimulus: `**Passage A**\n${P_TELEGRAPH_1898}\n\n---\n\n**Passage B**\n${P_RAIL_MODERN}`,
        skill: sCmpContext, followUp: true,
        hint: 'Compare who wrote each text, its format (memoir vs. technical briefing), and what century each describes.',
        stem: 'How do Passage A and Passage B primarily differ in **format and perspective**?',
        choices: [
          'Passage A is a personal 1898 memoir emphasizing human vigilance in harsh conditions, whereas Passage B is a modern technical briefing explaining automated rail safety systems.',
          'Passage A opposes all freight trains, whereas Passage B promotes passenger ferries.',
          'Passage A is written for modern computer engineers, whereas Passage B is an emotional poem.',
          'Both passages are 1898 newspaper editorials debating union wages.'
        ],
        answer: 0,
        coach: [
          null,
          'Neither passage opposes trains or discusses ferries.',
          'Check the dates and genres: 1898 memoir vs. 2024 technical briefing.',
          'Passage B is a 2024 briefing, and neither passage debates wages.'
        ],
        explain: 'These **non-debate passages** contrast an **1898 first-person memoir** (lanterns, hand-tapped telegraph keys) with a **2024 official briefing** (digital transponders and automated braking).'
      },
      {
        type: 'mc', stimulus: `**Passage A**\n${P_TELEGRAPH_1898}\n\n---\n\n**Passage B**\n${P_RAIL_MODERN}`,
        skill: sCmpRelate,
        hint: 'Look at what problem *both* Arthur Bell in 1898 and the 2024 safety authority are trying to prevent on single-track rail lines.',
        stem: 'Despite taking place more than a century apart, what shared safety challenge do **both** passages highlight?',
        choices: [
          'Repairing broken telegraph wires during summer heat waves',
          'Preventing train collisions caused by communication or signal errors on single-track lines',
          'Teaching passengers how to buy tickets online',
          'Replacing timber depots with brick offices'
        ],
        answer: 1,
        coach: [
          'Passage A happens in winter snow, and Passage B mentions digital transponders rather than repairing telegraph wires.',
          null,
          'Neither text discusses passengers buying tickets.',
          'Only Passage A mentions a timber depot, not replacing it.'
        ],
        explain: 'In 1898 a **"single misheard dot"** could put two trains on the same single-track siding; in 2024 automated braking targets **"human-error siding conflicts"** on single-track zones.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCmpRelate,
        stimulus: '**Passage A (Library Director):** Extending Sunday hours cost $42,000 last year while drawing an average of only 18 visitors per hour, so closing Sundays lets us fund three new job-skills classes.\n\n**Passage B (Student Petition):** Although Sunday crowds are smaller than weekday afternoons, closing on Sundays locks out shift workers who have no other quiet day off to use library computers.',
        hint: 'Look for a point that both the director and the student petition acknowledge.',
        stem: 'On which fact do **both** passages agree?',
        choices: [
          'Closing Sundays is the best way to save money.',
          'Fewer people visit the library on Sundays than on busier days.',
          'Shift workers only use library computers on weekdays.',
          'The library should cut three job-skills classes.'
        ],
        answer: 1,
        coach: ['Passage B strongly opposes closing on Sundays.', null, 'Passage B says Sunday is the only day off for some shift workers.', 'Only Passage A mentions job-skills classes, and wants to fund them.'],
        explain: 'Passage A cites low Sunday traffic (18 visitors/hour), and Passage B admits **"Sunday crowds are smaller"**—they agree on the fact while disagreeing on the decision.'
      },
      {
        type: 'mc', skill: sCmpRelate,
        stimulus: '**Passage A:** Our town\'s new recycling app reminds residents of pickup days and accepts photo reports of missed bins.\n\n**Passage B:** While the town\'s recycling app works well for smartphone users, printed calendars are still needed at City Hall for residents without mobile data.',
        hint: 'Notice whether Passage B rejects the app or adds a missing piece.',
        stem: 'How do the two passages relate to each other?',
        choices: [
          'Passage B says the app fails completely for everyone.',
          'Passage B agrees the app works for smartphone users but adds a concern about residents without mobile data.',
          'Passage A argues against printing calendars at City Hall.',
          'Both passages are about replacing trash trucks.'
        ],
        answer: 1,
        coach: ['Look at Passage B: "While the town\'s recycling app works well for smartphone users..."', null, 'Passage A never mentions printed calendars.', 'Trash trucks are not discussed in either text.'],
        explain: 'Two texts do not always clash completely—here Passage B **adds a complementary point** about equity for non-smartphone users.'
      },
      {
        type: 'mc', skill: sCmpChart,
        stimulus: '**Passage A (Apartment Management):** New lobby package lockers cut lost-package reports from 14 in October to 1 in November.\n\n**Passage B (Tenant Review):** The new package lockers are great for small boxes, yet oversized deliveries are still left outside the unlocked side door.',
        hint: 'Look for what Passage B points out that Passage A leaves out.',
        stem: 'What information does Passage B add that Passage A omits?',
        choices: [
          'How many packages were lost in October',
          'That oversized packages still get left outside a side door',
          'That package lockers reduced reports in November',
          'The address of the apartment building'
        ],
        answer: 1,
        coach: ['October\'s 14 lost packages appear in Passage A.', null, 'November\'s drop to 1 report appears in Passage A.', 'Neither text gives a street address.'],
        explain: 'Only Passage B notes that **oversized deliveries** do not fit in the lockers and are left near an unlocked side door.'
      },
      {
        type: 'mc', skill: sCmpChart,
        stimulus: '**Passage A (School Memo):** Next fall, high school classes will start at 8:30 a.m. instead of 7:30 a.m. so students get more sleep.\n\n**Passage B (Parent Letter):** Moving high school start times to 8:30 a.m. helps teenagers sleep, but it pushes elementary bus pickups to 6:45 a.m. in the dark.',
        hint: 'Compare what kind of evidence/impact each text emphasizes.',
        stem: 'How does Passage B\'s focus differ from Passage A\'s?',
        choices: [
          'Passage B focuses on an unintended consequence for younger students, while Passage A focuses only on high school sleep.',
          'Passage B argues teenagers need less sleep.',
          'Passage A opposes the 8:30 a.m. start time.',
          'Both passages focus exclusively on elementary bus routes.'
        ],
        answer: 0,
        coach: [null, 'Passage B explicitly agrees the change "helps teenagers sleep."', 'Passage A is the school memo announcing the 8:30 a.m. move.', 'Only Passage B mentions elementary bus pickups.'],
        explain: 'Passage A presents the intended benefit for high schoolers, whereas Passage B highlights a **side effect on elementary bus schedules**.'
      },
      {
        type: 'mc', skill: sCmpRespond,
        stimulus: '**Passage A (Clinic Nurse):** Switching walk-in check-in to lobby tablets cut registration time in half during our morning rush.\n\n**Passage B (Patient Note):** My hands shake from arthritis, so tapping tiny tablet boxes took me twice as long as talking to the clerk.',
        hint: 'Stay grounded in Passage A\'s goal (fast check-in) without extreme denials.',
        stem: 'How would the **Clinic Nurse (Passage A)** most likely respond to the **Patient Note (Passage B)**?',
        choices: [
          'Agree to keep a staffed desk option for patients who struggle with tablets while keeping tablets for faster overall check-in',
          'Insist that patients with arthritis cannot use the clinic',
          'Throw away all lobby tablets immediately',
          'Claim that nobody ever has trouble using touchscreens'
        ],
        answer: 0,
        coach: [null, 'A clinic nurse would not bar patients over arthritis.', 'Because tablets cut morning rush time in half, throwing all of them away ignores Passage A\'s main point.', 'Denying anyone struggles contradicts the balanced response rule.'],
        explain: 'Keeping **human clerk support** for patients who need it preserves accessibility while keeping the time-saving benefit of tablets.'
      },
      {
        type: 'mc', skill: sCmpRespond,
        stimulus: '**Passage A (Union Rep):** Raising the night-shift differential by $2 an hour filled all six open positions within three weeks.\n\n**Passage B (Finance Officer):** Higher night-shift pay helped us staff the floor, though overtime rules must still be tightened to stay within budget.',
        hint: 'Look at Passage A\'s priority (staffing open night shifts) and notice Passage B agrees it helped.',
        stem: 'How would the **Union Rep (Passage A)** most likely react to the **Finance Officer\'s** comment in Passage B?',
        choices: [
          'Point out that filling open shifts reduces costly emergency overtime anyway, while agreeing to discuss fair scheduling rules',
          'Demand cutting night-shift pay by $2 an hour',
          'Argue that budgets never matter in a workplace',
          'Deny that six positions were open'
        ],
        answer: 0,
        coach: [null, 'The union rep praised the $2 raise for filling open jobs.', 'Claiming budgets never matter is an extreme exaggeration not supported by Passage A.', 'Passage A itself stated six positions were open.'],
        explain: 'Both speakers already agree the raise filled shifts; a realistic response from Passage A connects full staffing to reducing unplanned overtime while staying open to fair rules.'
      },
      {
        type: 'mc', skill: sCmpContext,
        stimulus: '**Text A (1936 Farm Journal Entry):** "Walked behind the plow team six miles before noon while dust blew off the dry ridge; patched the wooden cistern with tar so not a drop of rain goes wasted."\n\n**Text B (2024 Agricultural Water Report):** "Soil-moisture sensors and drip irrigation lines reduced evaporation loss by 34 percent across drought-prone county orchards."',
        hint: 'Notice how both texts share water conservation while coming from different eras and formats.',
        stem: 'How do Text A and Text B relate to each other?',
        choices: [
          'Text B uses modern measurement data to describe automated water conservation, while Text A gives a personal historical account of coping with drought by hand.',
          'Text B argues that farmers in 1936 wasted water deliberately.',
          'Text A tries to sell drip irrigation sensors to neighbors.',
          'Both texts are step-by-step tractor repair manuals.'
        ],
        answer: 0,
        coach: [
          null,
          'Text B reports modern sensor results without blaming 1936 farmers.',
          'In 1936, the farmer patched a wooden cistern by hand—no sensors appear in Text A.',
          'Neither text is a tractor repair manual.'
        ],
        explain: 'Pairing a **1936 diary** with a **2024 water report** shows continuity in the problem (saving water during drought) alongside changes in **format, tone, and technology**.'
      },
      {
        type: 'mc', skill: sCmpContext,
        stimulus: '**Text A (Employee Handbook Section 4):** "All warehouse staff must complete the 20-minute forklift refresher annually; records are filed with Human Resources for OSHA compliance."\n\n**Text B (Break-Room Quick Poster):** "Before you turn the key: 1. Check horn and lights. 2. Buckle belt. 3. Keep forks low while moving!"',
        hint: 'Compare the formal compliance document for HR/staff with the quick visual reminder posted on the wall.',
        stem: 'Why do these two workplace texts use such different formats and word choices?',
        choices: [
          'Text B disagrees with Text A\'s forklift safety rules.',
          'Text A records formal policy and legal compliance, while Text B gives fast, memorable reminders right where drivers start forklifts.',
          'Text A is written for customers buying groceries.',
          'Text B cancels the annual 20-minute refresher.'
        ],
        answer: 1,
        coach: [
          'Both promote forklift safety without disagreeing.',
          null,
          'Both documents are internal workplace materials for employees.',
          'Text B reinforces safe habits daily without replacing annual training.'
        ],
        explain: 'Different **formats and situations** call for different voices: a formal **policy record** (Text A) versus a **quick step-by-step reminder** at the point of use (Text B).'
      }
    ]
  });

  /* ======================================================================
     Lesson 6: Combining Text with Charts, Tables, and Diagrams
     ====================================================================== */
  const G_BUS_SUMMER = F.fig(F.lineChart({
    title: 'Practice Data: Express Route 8 Ridership',
    labels: ['Jun', 'Jul', 'Aug'],
    values: [18, 21, 14],
    ymin: 0, ymax: 25, ystep: 5,
    ylabel: 'Riders (thousands)',
    colorTrend: true, width: 420, height: 235
  }), 'Practice chart: Express Route 8 carried 18,000 riders in June, rose to 21,000 in July, and dropped to 14,000 in August.');

  const G_BAR_CLINICS = F.fig(F.compareBars({
    title: 'Practice Data: Evening Clinic Visits by Site',
    label: 'Evening clinic visits by site: North Clinic 112 visits, East Clinic 84 visits, South Clinic 46 visits',
    max: 145, width: 440, labelWidth: 115,
    rows: [
      { label: 'North Clinic', value: 112, color: '#2563eb', text: '112 visits' },
      { label: 'East Clinic', value: 84, color: '#16a34a', text: '84 visits' },
      { label: 'South Clinic', value: 46, color: '#ea580c', text: '46 visits' }
    ]
  }), 'Practice bar chart: North Clinic handled 112 evening visits, East Clinic 84, and South Clinic 46 (242 total).');

  const G_CLINIC_PIE = F.fig(F.pieChart({
    title: 'Practice Data: 1,200 Clinic Calls by Reason',
    width: 440, height: 235,
    slices: [
      { label: 'Scheduling', pct: 42 },
      { label: 'Prescription Refills', pct: 31 },
      { label: 'Billing Questions', pct: 17 },
      { label: 'Lab Results', pct: 10 }
    ]
  }), 'Practice circle graph: Of 1,200 calls, 42% were for scheduling, 31% for prescription refills, 17% for billing questions, and 10% for lab results.');

  const G_AGE_HIST = F.fig(F.histogram({
    title: 'Practice Data: Job-Training Enrollees by Age',
    bins: ['18-24', '25-34', '35-44', '45-54', '55+'],
    counts: [110, 185, 130, 75, 40],
    ymax: 200, ystep: 50,
    ylabel: 'Enrollees', xlabel: 'Age group',
    width: 430, height: 230
  }), 'Practice histogram: Age 18-24 (110), 25-34 (185), 35-44 (130), 45-54 (75), and 55+ (40); total 540 enrollees.');

  const G_PERMIT_DIAGRAM = F.fig(F.svg(500, 155, 'Practice workflow diagram of the City Permit Pathway: Step 1 Online Intake takes 2 days, Step 2 Safety Inspection takes 9 days, and Step 3 Final Sign-off takes 3 days, totaling 14 days.',
    '<rect width="500" height="155" fill="#fff"/>' +
    '<text x="250" y="20" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1b2533">Practice Diagram: City Permit Pathway (Total: 14 Days)</text>' +
    '<rect x="16" y="42" width="136" height="66" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.6"/>' +
    '<text x="84" y="68" font-size="12" font-weight="700" text-anchor="middle" fill="#1b2533">1. Online Intake</text>' +
    '<text x="84" y="90" font-size="11.5" text-anchor="middle" fill="#1e3a8a">2 days</text>' +
    '<line x1="152" y1="75" x2="178" y2="75" stroke="#1b2533" stroke-width="2"/>' +
    '<polygon points="178,75 170,70 170,80" fill="#1b2533"/>' +
    '<rect x="180" y="42" width="142" height="66" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>' +
    '<text x="251" y="68" font-size="12" font-weight="700" text-anchor="middle" fill="#1b2533">2. Safety Inspection</text>' +
    '<text x="251" y="90" font-size="11.5" font-weight="700" text-anchor="middle" fill="#b45309">9 days (backlog)</text>' +
    '<line x1="322" y1="75" x2="348" y2="75" stroke="#1b2533" stroke-width="2"/>' +
    '<polygon points="348,75 340,70 340,80" fill="#1b2533"/>' +
    '<rect x="350" y="42" width="134" height="66" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>' +
    '<text x="417" y="68" font-size="12" font-weight="700" text-anchor="middle" fill="#1b2533">3. Final Sign-off</text>' +
    '<text x="417" y="90" font-size="11.5" text-anchor="middle" fill="#15803d">3 days</text>' +
    '<text x="250" y="136" font-size="11.5" text-anchor="middle" fill="#475569">Total average wait from submission to approval: 14 days</text>'
  ), 'Practice diagram: Online Intake (2 days) leads to Safety Inspection (9 days due to backlog) and Final Sign-off (3 days), totaling 14 days.');

  const G_TRUNCATED = F.fig(F.lineChart({
    title: 'Practice Data: On-Time Bus Rate (%)',
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    values: [94, 95, 96, 97],
    ymin: 93, ymax: 98, ystep: 1,
    ylabel: 'Percent on time',
    width: 420, height: 225
  }), 'Practice chart with truncated axis starting at 93%: on-time bus rate moved gradually from 94% in January to 97% in April.');

  const P_GFX_BUS_OPENING = `**Metro Transit Newsletter:** "Express Route 8 helped downtown mall visits climb steadily every single month this summer, proving weekend shoppers are returning in record waves."`;

  const P_SOLAR_PASSAGE = `**Oakridge Public Library Energy Update**

*Practice newsletter excerpt*

In January, Oakridge Library installed roof solar panels and programmable thermostats to trim winter and spring heating bills. According to the library director, *"Our monthly utility spending dropped every month from January through May, showing the solar upgrade saved thousands across the building."* Meanwhile, city weather logs noted that spring outdoor temperatures were noticeably milder than normal from March through May.`;

  const G_SOLAR_LINE = F.fig(F.lineChart({
    title: 'Practice Data: Library Monthly Utility Cost ($ hundreds)',
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    values: [24, 22, 18, 13, 16],
    ymin: 0, ymax: 25, ystep: 5,
    ylabel: 'Cost ($ hundreds)',
    colorTrend: true, width: 430, height: 235
  }), 'Practice line graph: Monthly utility costs (in hundreds of dollars) were $2,400 in Jan, $2,200 in Feb, $1,800 in Mar, $1,300 in Apr, and rose back up to $1,600 in May.');

  const S_SOLAR_STIMULUS = `${P_SOLAR_PASSAGE}\n\n${G_SOLAR_LINE}\n\n| Month | Solar power produced (kWh) | Average high temp (°F) |\n|---|---|---|\n| Jan | 410 | 34 |\n| Feb | 520 | 39 |\n| Mar | 780 | 55 |\n| Apr | 960 | 67 |\n| May | 1,040 | 78 |`;

  const P_COMMUTE_PASSAGE = `**Millbrook Hospital Commuter Brief**

*Practice workplace report*

Last year, Millbrook Hospital surveyed 500 daytime staff members about how they travel to work. Management noted that driving alone remained the single largest share of commuters, yet nearly half of employees used buses, carpools, or bikes. To plan shuttle grants, the hospital also tracked employee shift start times across the 24-hour campus.`;

  const G_COMMUTE_PIE = F.fig(F.pieChart({
    title: 'Practice Data: Daytime Staff Travel Mode (n = 500)',
    width: 430, height: 230,
    slices: [
      { label: 'Drive alone', pct: 54 },
      { label: 'City bus', pct: 24 },
      { label: 'Carpool', pct: 14 },
      { label: 'Bike / walk', pct: 8 }
    ]
  }), 'Practice circle graph of 500 surveyed daytime staff: 54% drive alone, 24% take the city bus, 14% carpool, and 8% bike or walk.');

  const G_COMMUTE_HIST = F.fig(F.histogram({
    title: 'Practice Data: All Campus Staff by Shift Start Hour',
    bins: ['6-8am', '9-11am', '12-2pm', '3-5pm', '6-11pm'],
    counts: [320, 140, 80, 160, 110],
    ymax: 350, ystep: 50,
    ylabel: 'Staff count', xlabel: 'Shift start window',
    width: 430, height: 230
  }), 'Practice histogram of 810 campus staff by shift start window: 6-8am (320), 9-11am (140), 12-2pm (80), 3-5pm (160), and 6-11pm (110).');

  const S_COMMUTE_STIMULUS = `${P_COMMUTE_PASSAGE}\n\n${G_COMMUTE_PIE}\n\n${G_COMMUTE_HIST}`;

  const sGfxRead = 'Read labels, units, and scales accurately';
  const sGfxRelate = 'Tell whether a graphic confirms, contradicts, or extends text';
  const sGfxTrap = 'Avoid chart-reading and causation traps';

  L({
    id: 'r-text-graphics', guided: true,
    examples: {
      [sGfxRead]: 'Read the visual frame first',
      [sGfxRelate]: 'Confirm, contradict, or extend?',
      [sGfxTrap]: 'Common traps with text and graphics'
    },
    objectives: [
      'Read chart titles, axis units, scales, and table headers accurately alongside a passage',
      'Determine whether a chart, table, or diagram confirms, contradicts, or extends a written passage',
      'Spot graphic-reading traps such as truncated axes, cherry-picked data points, and confused causation'
    ],
    body: `
      **Quick check** · A table column is labeled **"Meals Served (in hundreds)"** and the row for Friday reads **14**. How many meals were served on Friday: **14** or **1,400**?

      :::solution Check your answer
      **1,400 meals.** Because the column header specifies *(in hundreds)*, every number in that column must be multiplied by 100 (14 × 100 = 1,400).
      :::

      Informational articles, workplace memos, and news reports rarely rely on words alone—they pair paragraphs with **tables, line graphs, bar charts, circle graphs, and workflow diagrams**. On the GED Language Arts test (as well as Science and Social Studies), you will often read a short passage right beside a graphic and answer how the two fit together.

      Look at this opening Metro Transit newsletter quote beside the summer ridership line graph—predict whether the chart **confirms** the newsletter's exact claim or **contradicts** part of it:

      > ${P_GFX_BUS_OPENING}

      ${G_BUS_SUMMER}

      :::solution Check your prediction
      Look carefully at August! Ridership did rise from June (18,000) to July (21,000), **but fell sharply in August (14,000)**. So the graph **contradicts** the claim that visits climbed *"steadily every single month this summer."* Hold onto that observation—we will test the full loop at the end of the lesson.
      :::

      If you watch the video, listen for the three ways a visual relates to a text—confirming, contradicting, or extending—and why checking the axis units always comes first.

      {{video}}

      ## Read the visual frame first

      The **visual frame** consists of a graphic's title, axis labels, measurement **units** (like *thousands* or *percent*), **scale** (what each grid step counts), and legend or key. Inspecting the visual frame before comparing numbers with a passage stops 10x scale mistakes and keeps you from reading bars or slices in the wrong unit.

      Why read the frame before looking at the tall bars or steep lines? Because writers sometimes exaggerate small numbers in the text—or hide whether a chart shows *raw counts* versus *percentages*.

      :::steps Reading any graphic alongside a text
      1. **Read the title and source.** What time period, place, or group does the graphic measure?
      2. **Check units and scales.** Look at the vertical axis or table headers: *dollars, thousands of people, percent?* Does the axis start at zero?
      3. **Check the text equivalent or legend.** Make sure you match each category label cleanly.
      4. **Now read the passage.** Mark every claim that involves a trend, total, share, or cause—then check it against the numbers in the graphic.
      :::

      :::example Reading a bar chart with its passage
      > **Clinic Memo:** *Evening clinics handled over 240 patient visits last month across three sites, with North Clinic carrying the heaviest load.*

      ${G_BAR_CLINICS}

      Check the visual frame: the bars show **evening clinic visits** per site (North 112, East 84, South 46). Adding them gives 112 + 84 + 46 = **242 visits**, and North Clinic (112) is clearly tallest. Here the chart accurately matches the memo's unit and numbers.
      :::

      {{check:0}}

      ## Confirm, contradict, or extend?

      When pairing a graphic with text, every visual piece does one of three jobs: it **confirms** (backs up what the passage states), **contradicts** (clashes with or disproves a claim in the passage), or **extends** (adds fresh numbers, categories, or breakdowns the text never mentioned). Naming which job a chart or diagram performs lets you answer synthesis questions directly without guessing.

      Why separate *extending* from *contradicting*? Adding new information (like breaking a total into exact percentages) does not prove the author lied—it deepens or fills in the picture.

      | Relationship | What happens | Quick test |
      |---|---|---|
      | **Confirms** | Graphic numbers match the trend, total, or claim in the passage | *"Does the chart prove this exact sentence true?"* |
      | **Contradicts** | Graphic numbers clash with an absolute or specific claim in the passage | *"Does even one point or trend disprove what the text said?"* |
      | **Extends** | Graphic supplies extra detail (categories, time steps, causes, age groups) missing from the text | *"Does the visual tell us something new without clashing?"* |

      :::example Extending vs. contradicting with a circle graph and diagram
      Suppose a clinic manager writes: *"Staff answered 1,200 patient calls last month, mostly about scheduling and prescription refills."*

      ${G_CLINIC_PIE}

      Check both parts: Scheduling (42%) + Refills (31%) = **73%**, so the pie chart **confirms** *"mostly."* At the same time, it **extends** the text by showing **Billing Questions (17%)** and **Lab Results (10%)**, which the memo never mentioned.

      Now compare a press release saying *"Our new online intake guarantees permits in just a couple of days"* with this workflow diagram:

      ${G_PERMIT_DIAGRAM}

      The diagram shows Online Intake takes 2 days (**confirming** fast intake), **but extends** the process to Safety Inspection (9 days) and Sign-off (3 days)—**contradicting** the claim that permits finish in a couple of days (total wait: **14 days**).
      :::

      {{check:1}}

      {{check:2}}

      ## Common traps with text and graphics

      **Visual traps** occur when a reader or writer misreads an axis scale, **cherry-picks** one favorable point while hiding the rest, or confuses a visual **correlation** (two lines moving together) with proven **causation** in the passage. Spotting these traps protects you on both RLA and Social Studies/Science test questions.

      Why can a true chart still fool a careless reader? Because starting a vertical axis at 93% instead of 0% makes a tiny 3-point change look like a rocket launch—just as a histogram showing rising training enrollment does not by itself prove *why* enrollment rose.

      :::example Spotting a truncated axis and a causation leap
      > **Transit Flyer:** *Look how dramatically our on-time rate skyrocketed from January to April after our new uniforms rolled out!*

      ${G_TRUNCATED}

      Look closely at the vertical axis: it runs from **93% to 98%**, not 0% to 100%! The actual change is only **+3 percentage points** (94% to 97%)—a **truncated axis trap**. Worse, attributing a 3% bump to *new uniforms* leaps to **causation** when the chart gives zero evidence why buses ran slightly closer to schedule.
      :::

      > [!warn] Common traps when combining text and graphics
      > - **Misread unit:** reading **18** as 18 riders when the axis says *(thousands)* (**18,000**).
      > - **Cherry-picking:** citing July's peak while ignoring August's drop.
      > - **Truncated axis:** mistaking a zoomed-in y-axis (93–98%) for massive growth.
      > - **Invented causation:** assuming a chart proves *why* something changed when it only shows *what* changed.

      > [!strategy] Test each claim against EVERY data point
      > Whenever a passage uses strong words like *"steadily," "every month," "always,"* or *"doubled,"* scan **every single bar, slice, or point** in the graphic. One contradictory point disproves an absolute claim!

      ### Where did this go off track?

      {{check:3}}

      ## Back to the summer bus route

      Return to the opening Metro Transit newsletter claim and test it against every month on the summer ridership graph.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sGfxRead,
        stimulus: `**City Energy Memo:** "Between April and May, solar panel output climbed steadily as days grew longer."\n\n| Month | Solar Output (hundreds of kWh) | Grid Cost ($) |\n|---|---|---|\n| Mar | 12 | 940 |\n| Apr | 18 | 760 |\n| May | 25 | 610 |`,
        hint: 'Check the table column header carefully before reading the number for May.',
        stem: 'According to the table, how many kilowatt-hours (kWh) of solar power were produced in **May**?',
        choices: ['25 kWh', '250 kWh', '2,500 kWh', '610 kWh'],
        answer: 2,
        coach: [
          'Check the column unit in parentheses: *(hundreds of kWh)*.',
          'Multiplying by 10 gives 250—check whether the header says tens or hundreds.',
          null,
          '610 is from the Grid Cost ($) column, not Solar Output.'
        ],
        explain: 'The header specifies **hundreds of kWh**, so `25` in the May row means 25 × 100 = **2,500 kWh**.'
      },
      {
        type: 'drag', skill: sGfxRelate,
        stimulus: `**Adult Education Annual Report:** "Last year, 540 adults enrolled in our regional job-training classes across five campuses, with strong participation from workers in their late twenties and early thirties."\n\n${G_AGE_HIST}`,
        hint: 'Compare each statement directly against the passage and histogram to see whether the chart confirms, contradicts, or extends it.',
        stem: 'Drag each finding to show whether the **histogram** confirms, contradicts, or extends the written report.',
        items: [
          'The 25-34 age group had the highest enrollment (185 enrollees).',
          'Adding all five bars equals 540 total enrollees.',
          'Forty enrollees were age 55 or older, and 110 were ages 18-24.',
          'The histogram shows exact single ages (like how many were age 29).'
        ],
        targets: [
          { label: 'Confirms text', answer: [0, 1] },
          { label: 'Extends text (adds breakdown)', answer: [2] },
          { label: 'Not shown / false claim', answer: [3] }
        ],
        explain: 'The bar heights confirm both **540 total enrollees** and the largest share in **25-34 (185)**. Specific counts for **55+ (40)** and **18-24 (110)** extend the text, while a histogram groups ranges and **never reveals exact individual ages**.'
      },
      {
        type: 'mc', skill: sGfxRelate,
        stimulus: `**City Newsletter:** "Because online applications are processed fast, our new small-business permit program puts approval in owners' hands in under a week."\n\n${G_PERMIT_DIAGRAM}`,
        hint: 'Add the days across ALL three steps shown in the workflow diagram.',
        stem: 'How does the **workflow diagram** relate to the city newsletter\'s claim?',
        choices: [
          'It confirms permits are approved in under a week because Step 1 takes only 2 days.',
          'It contradicts the newsletter\'s timeline by showing a 9-day inspection backlog pushes total approval to 14 days.',
          'It confirms that Step 3 requires no safety inspection at all.',
          'It shows that online intake is the slowest step in the entire process.'
        ],
        answer: 1,
        coach: [
          'Step 1 (2 days) is only intake—follow the arrows through Steps 2 and 3 before approval.',
          null,
          'Step 2 is clearly Safety Inspection (9 days).',
          'Online intake takes 2 days, whereas Safety Inspection takes 9 days.'
        ],
        explain: 'The diagram **extends** the steps past intake and **contradicts** the newsletter\'s "under a week" promise: 2 + 9 + 3 = **14 days** total due to the 9-day inspection backlog.'
      },
      {
        type: 'mc', skill: sGfxTrap,
        stimulus: `**Flyer:** "Look at the steep climb—customer satisfaction exploded after we repainted the lobby!"\n\n${G_TRUNCATED}`,
        hint: 'Check both the vertical axis scale (93% to 98%) and whether the chart shows satisfaction or bus timing.',
        stem: 'A reader trusted the flyer\'s claim after glancing at the steep line. Which **two** chart-reading mistakes did the reader make?',
        choices: [
          'Ignoring that the vertical axis starts at 93% (only a 3-point change) and missing that the chart measures bus on-time rates rather than lobby satisfaction',
          'Reading the horizontal months backward from April to January',
          'Forgetting that 97% is smaller than 94%',
          'Confusing a pie chart with a workflow diagram'
        ],
        answer: 0,
        coach: [
          null,
          'Months read left to right from Jan to Apr.',
          '97% is larger than 94%—the issue is how small a 3-point gain looks when zoomed in from 93% to 98%.',
          'This graphic is a line chart, not a pie chart or diagram.'
        ],
        explain: 'Checking the **visual frame** reveals both traps immediately: the **truncated axis** magnifies a small +3% shift, and the chart tracks **on-time bus rates**, not lobby paint satisfaction.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: `${P_GFX_BUS_OPENING}\n\n${G_BUS_SUMMER}`, skill: sGfxRelate,
        reflect: 'Which single month on the line graph broke the newsletter\'s "steadily every single month" claim?',
        hint: 'Follow all three months (Jun -> Jul -> Aug) on the Express Route 8 graph.',
        stem: 'Comparing the opening newsletter claim with the Express Route 8 line graph, which conclusion is best supported?',
        choices: [
          'The graph fully confirms that ridership grew steadily every month all summer.',
          'The graph confirms growth from June to July (+3,000), but contradicts the "every single month" claim because ridership fell to 14,000 in August.',
          'The graph shows Express Route 8 carried only 14 riders in August.',
          'The graph proves school reopening caused the August drop.'
        ],
        answer: 1,
        coach: [
          'Look closely at the segment from July (21) down to August (14).',
          null,
          'Check the y-axis unit: Riders *(thousands)*, so 14 means 14,000.',
          'The chart shows the drop in August, not *why* ridership fell.'
        ],
        explain: 'June (18,000) to July (21,000) rose, yet **August fell to 14,000**—directly **contradicting** *"climb steadily every single month."* Notice Choice D also invents a cause not shown in the text or chart.'
      }
    ],
    keyPoints: [
      'Always read the **visual frame** first: title, axis labels, units (like *thousands* or *percent*), scale, and legend.',
      'Ask how the graphic relates to the text: does it **confirm**, **contradict**, or **extend** what the passage says?',
      'Check **every** bar, point, or row before trusting absolute words like *"steadily," "every,"* or *"always."*',
      'Watch for **truncated axes**, **cherry-picked points**, and jumping from visual **correlation** to unproven **causation**.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: S_SOLAR_STIMULUS, skill: sGfxRead, followUp: true,
        hint: 'Read the y-axis unit on the line graph carefully: Cost *($ hundreds)*.',
        stem: 'According to the line graph, how much was the library\'s utility cost in **April**?',
        choices: ['$13', '$130', '$1,300', '$960'],
        answer: 2,
        coach: [
          'Look at the y-axis label: *Cost ($ hundreds)*.',
          'Multiplying by 10 gives $130—check whether the label says tens or hundreds.',
          null,
          '960 in the table is solar power produced in kWh, not utility cost in dollars.'
        ],
        explain: 'April\'s dot sits at `13` on an axis measured in **$ hundreds**, meaning 13 × 100 = **$1,300**.'
      },
      {
        type: 'mc', stimulus: S_SOLAR_STIMULUS, skill: sGfxRelate, followUp: true,
        prediction: 'Before looking at the choices, compare the library director\'s quote ("dropped every month from January through May") with the line graph from April to May.',
        predictionHint: 'Check whether the cost line keeps falling in May or turns upward.',
        stem: 'How does the **line graph** relate to the library director\'s statement that *"monthly utility spending dropped every month from January through May"*?',
        choices: [
          'It completely confirms the director\'s statement across all five months.',
          'It contradicts the director\'s claim for May, because utility costs rose from $1,300 in April to $1,600 in May.',
          'It contradicts the claim for February because costs stayed flat.',
          'It confirms that solar panels produced zero power in January.'
        ],
        answer: 1,
        coach: [
          'Look closely at the final segment between Apr (13) and May (16).',
          null,
          'Costs did drop from Jan ($2,400) to Feb ($2,200).',
          'The table shows January produced 410 kWh of solar power.'
        ],
        explain: 'While costs fell from January ($2,400) through April ($1,300), **May climbed back up to $1,600**—directly **contradicting** *"dropped every month from January through May."*'
      },
      {
        type: 'mc', stimulus: S_SOLAR_STIMULUS, skill: sGfxTrap, followUp: true,
        hint: 'Look at the weather column in the table (34°F up to 78°F) alongside the passage\'s note on mild spring weather.',
        stem: 'Why does the table\'s **average high temperature** column weaken the director\'s claim that solar panels *alone* explain lower spring utility bills?',
        choices: [
          'It shows temperatures climbed from 34°F in January to 67°F in April—an alternative cause reducing winter heating demand alongside solar power.',
          'It proves solar panels stopped working once temperatures passed 70°F.',
          'It shows January was hotter than May.',
          'It proves the library closed during March and April.'
        ],
        answer: 0,
        coach: [
          null,
          'Solar output actually reached its highest level (1,040 kWh) in May at 78°F.',
          'January averaged 34°F while May averaged 78°F.',
          'Nothing suggests the library closed.'
        ],
        explain: 'Rising spring temperatures (**34°F → 67°F**) naturally reduce building heating needs—an **alternative cause** showing the solar panels were not the sole reason bills fell (and air conditioning in May at 78°F likely pushed bills back up!).'
      },
      {
        type: 'drag', stimulus: S_COMMUTE_STIMULUS, skill: sGfxRelate,
        hint: 'Check which visual (the daytime pie chart or the all-staff histogram) provides each fact—or whether it isn\'t shown.',
        stem: 'Drag each conclusion from the Millbrook Hospital materials to show how the text and graphics relate.',
        items: [
          '46% of surveyed daytime staff use buses, carpools, or bikes/walking.',
          'The busiest single shift start window is 6-8am (320 staff).',
          'Exact count of night-shift staff who drive alone.',
          'Surveyed daytime drive-alone share is 54%.'
        ],
        targets: [
          { label: 'Confirms brief (from pie chart)', answer: [0, 3] },
          { label: 'Extends brief (from histogram)', answer: [1] },
          { label: 'Not shown in either graphic', answer: [2] }
        ],
        explain: 'In the pie chart, 24% + 14% + 8% = **46% ("nearly half")** and **54% drive alone**, confirming the brief. The histogram **extends** the brief by showing **6-8am (320 staff)** is the busiest start window, whereas **night-shift travel modes** are not shown because the pie chart surveyed daytime staff only.'
      },
      {
        type: 'mc', stimulus: S_COMMUTE_STIMULUS, skill: sGfxRead,
        hint: 'Add the staff counts shown in the histogram for the afternoon and evening windows: 3-5pm and 6-11pm.',
        stem: 'Based on the **histogram**, how many total campus staff start shifts between **3:00 p.m. and 11:00 p.m.**?',
        choices: ['110', '160', '270', '500'],
        answer: 2,
        coach: [
          '110 covers only the 6-11pm bar; include 3-5pm as well.',
          '160 covers only the 3-5pm bar.',
          null,
          '500 is the number of daytime staff surveyed in the pie chart, not afternoon/evening shift starts.'
        ],
        explain: 'Combining the **3-5pm** bar (160) and the **6-11pm** bar (110) gives 160 + 110 = **270 staff**.'
      },
      {
        type: 'mc', stimulus: S_COMMUTE_STIMULUS, skill: sGfxTrap,
        hint: 'Check carefully who was included in the pie chart (*Daytime Staff*) versus the histogram (*All Campus Staff*).',
        stem: 'A planner claimed: *"Because the pie chart shows 24% of staff ride city buses, exactly 24% of the 110 staff starting shifts between 6-11pm ride the bus."* What mistake did the planner make?',
        choices: [
          'Applying a daytime-only survey percentage to late-evening shift workers who were excluded from the pie chart survey',
          'Misreading 24% as 240%',
          'Assuming carpools carry more riders than driving alone',
          'Adding up the pie slices to 90% instead of 100%'
        ],
        answer: 0,
        coach: [
          null,
          'The planner read 24% correctly; the flaw is applying daytime survey results to 6-11pm staff.',
          'The pie chart shows driving alone (54%) is larger than carpooling (14%).',
          '54 + 24 + 14 + 8 = 100%.'
        ],
        explain: 'Check the titles and text carefully: the pie chart surveyed **daytime staff only**, so assuming evening **6-11pm** commuters have the same bus share ignores that late buses may run less often.'
      },
      {
        type: 'mc', skill: sGfxRelate,
        stimulus: `**Department Press Release:** "Thanks to our new digital upload form, local small businesses get their building permits approved in just two days."\n\n${G_PERMIT_DIAGRAM}`,
        hint: 'Check which part of the process actually takes 2 days versus the total approval timeline.',
        stem: 'How does the **diagram** clarify what the press release gets wrong?',
        choices: [
          'Only Step 1 (Online Intake) takes 2 days; Steps 2 and 3 add 12 more days, making average approval 14 days.',
          'The diagram shows businesses must complete Step 3 before Step 1.',
          'Online intake actually takes 9 days instead of 2 days.',
          'No safety inspection is required after online intake.'
        ],
        answer: 0,
        coach: [
          null,
          'Arrows move left to right: Step 1 -> Step 2 -> Step 3.',
          'Online Intake takes 2 days; Safety Inspection takes 9 days.',
          'Step 2 clearly shows Safety Inspection.'
        ],
        explain: 'The press release **cherry-picks** Step 1 (2 days) as if it were the whole approval timeline, whereas the workflow diagram shows **14 days total** across all three stages.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sGfxRead,
        stimulus: `**Notice:** "Regional food pantry distribution grew during the autumn drive."\n\n| Month | Boxes Distributed (in dozens) |\n|---|---|\n| Sep | 40 |\n| Oct | 55 |\n| Nov | 70 |`,
        hint: 'Read the unit in parentheses: *(in dozens)* means multiply by 12.',
        stem: 'How many individual food boxes were distributed in **October**?',
        choices: ['55 boxes', '550 boxes', '660 boxes', '840 boxes'],
        answer: 2,
        coach: [
          'Check the column header: *(in dozens)*.',
          'Multiplying 55 by 10 gives 550—a dozen is 12, not 10.',
          null,
          '840 boxes is November (70 × 12), not October.'
        ],
        explain: 'October reads `55` **dozens**, so 55 × 12 = **660 individual boxes**.'
      },
      {
        type: 'mc', skill: sGfxRead,
        stimulus: `${F.fig(F.compareBars({
          title: 'Practice Data: Library Computer Help Requests',
          label: 'Help requests: Password Reset 68, Printing Help 54, Job Applications 38',
          max: 85, width: 420, labelWidth: 120,
          rows: [
            { label: 'Password Reset', value: 68, color: '#2563eb', text: '68' },
            { label: 'Printing Help', value: 54, color: '#16a34a', text: '54' },
            { label: 'Job Applications', value: 38, color: '#ea580c', text: '38' }
          ]
        }), 'Practice bar chart: Password Reset (68), Printing Help (54), Job Applications (38); total 160 requests.')}`,
        hint: 'Add all three bar values to get the total, then check which category represents more than half or how two compare.',
        stem: 'How many **more** requests were for Password Reset than for Job Applications?',
        choices: ['14', '30', '54', '106'],
        answer: 1,
        coach: [
          '14 is the difference between Password Reset (68) and Printing Help (54).',
          null,
          '54 is the count for Printing Help alone.',
          '106 is the sum of 68 and 38 rather than the difference.'
        ],
        explain: 'Password Reset (**68**) minus Job Applications (**38**) equals **30 more requests**.'
      },
      {
        type: 'mc', skill: sGfxRelate,
        stimulus: `**School Memo:** "Weekend attendance at the tutoring center rose every month from September through December."\n\n${F.fig(F.lineChart({
          title: 'Practice Data: Weekend Tutoring Attendance',
          labels: ['Sep', 'Oct', 'Nov', 'Dec'],
          values: [45, 62, 62, 78],
          ymin: 0, ymax: 90, ystep: 30,
          ylabel: 'Students', colorTrend: true, width: 410, height: 220
        }), 'Practice line chart: Sep 45 students, Oct 62, Nov 62 (flat), Dec 78.')}`,
        hint: 'Check the flat segment between October and November against the word "rose every month."',
        stem: 'How does the chart relate to the memo\'s claim that attendance *"rose every month from September through December"*?',
        choices: [
          'It confirms an upward rise in every single monthly step.',
          'It partly contradicts the memo because attendance stayed flat at 62 from October to November rather than rising every month.',
          'It shows zero students attended in November.',
          'It extends the memo by showing teacher salaries.'
        ],
        answer: 1,
        coach: [
          'Look closely at Oct (62) to Nov (62)—did attendance rise between those two months?',
          null,
          'November had 62 students, not zero.',
          'Teacher salaries are not shown on the chart.'
        ],
        explain: 'While overall attendance grew from 45 to 78, the flat line between **October (62) and November (62)** contradicts *"rose every month."*'
      },
      {
        type: 'mc', skill: sGfxRelate,
        stimulus: `**Press Release:** "Half of all city recreation funds go directly to neighborhood parks and playgrounds."\n\n${F.fig(F.pieChart({
          title: 'Practice Data: City Recreation Budget ($4M)',
          width: 420, height: 220,
          slices: [
            { label: 'Parks & Playgrounds', pct: 50 },
            { label: 'Youth Sports', pct: 28 },
            { label: 'Senior Centers', pct: 14 },
            { label: 'Pool Repairs', pct: 8 }
          ]
        }), 'Practice pie chart of $4M budget: Parks & Playgrounds 50%, Youth Sports 28%, Senior Centers 14%, Pool Repairs 8%.')}`,
        hint: 'Check what the pie chart confirms (50%) AND what new budget items it adds.',
        stem: 'Which statement accurately explains how the pie chart relates to the press release?',
        choices: [
          'It contradicts the 50% claim because Youth Sports is larger.',
          'It confirms the 50% parks share ($2M) and extends the text by breaking down the remaining 50% across Youth Sports, Senior Centers, and Pool Repairs.',
          'It shows Senior Centers received half the budget.',
          'It proves Pool Repairs cost more than Youth Sports.'
        ],
        answer: 1,
        coach: [
          'Parks & Playgrounds is 50%, larger than Youth Sports (28%).',
          null,
          'Senior Centers received 14%, not 50%.',
          'Pool Repairs (8%) is smaller than Youth Sports (28%).'
        ],
        explain: 'The pie chart **confirms** the 50% parks share while **extending** the press release with the exact breakdown of the remaining half.'
      },
      {
        type: 'mc', skill: sGfxTrap,
        stimulus: `**Poster:** "Look how dramatically graduation rates jumped in one year!"\n\n${F.fig(F.lineChart({
          title: 'Practice Data: Program Completion (%)',
          labels: ['2022', '2023', '2024'],
          values: [81, 82, 83],
          ymin: 80, ymax: 84, ystep: 1,
          ylabel: 'Percent completing', width: 390, height: 210
        }), 'Practice truncated chart (axis 80% to 84%): 2022 was 81%, 2023 was 82%, 2024 was 83%.')}`,
        hint: 'Look at the vertical axis minimum and maximum: 80% to 84%.',
        stem: 'Why is the poster\'s claim of a *"dramatic jump"* misleading?',
        choices: [
          'The chart starts the vertical axis at 80%, exaggerating a modest 2-percentage-point gain (81% to 83%).',
          'Graduation rates actually fell from 83% to 81%.',
          'A line graph cannot show percentages.',
          'The years are listed out of chronological order.'
        ],
        answer: 0,
        coach: [
          null,
          'Values rose from 81% to 83%, not fell.',
          'Line graphs can show percentages over time—the problem is the zoomed-in axis.',
          'Years run smoothly from 2022 to 2024.'
        ],
        explain: 'Starting the y-axis at **80%** instead of 0% visually exaggerates a tiny **+2 percentage point** increase (a **truncated axis** trap).'
      },
      {
        type: 'mc', skill: sGfxTrap,
        stimulus: `**Warehouse Flyer:** "When we installed green break-room chairs in June, shipping errors dropped from 40 to 18 in July—proving green chairs make packers more accurate!"\n\n| Month | Shipping Errors | New Barcode Scanners Active? |\n|---|---|---|\n| Jun | 40 | No (installed Jun 29) |\n| Jul | 18 | Yes (100% of stations) |`,
        hint: 'Check what major operational change also went live at the end of June.',
        stem: 'Which trap does the warehouse flyer fall into when explaining the drop in errors?',
        choices: [
          'Confusing correlation with causation while overlooking an alternative cause shown in the table (new barcode scanners at every station)',
          'Misreading 18 errors as 1,800 errors',
          'Cherry-picking July when July had higher errors than June',
          'Using a pie chart without percentages'
        ],
        answer: 0,
        coach: [
          null,
          'The table header lists plain counts (Shipping Errors), not hundreds.',
          'July errors (18) were genuinely lower than June (40).',
          'The stimulus uses a Markdown table, not a pie chart.'
        ],
        explain: 'The table reveals **new barcode scanners went live on June 29**—a clear **alternative cause** for fewer errors rather than green chairs.'
      }
    ]
  });

  /* ======================================================================
     Lesson 7: Reading U.S. Founding Documents
     ====================================================================== */
  const P_MAGNA_OR_BILL_OPENING = `*From the Virginia Declaration of Rights, George Mason (1776), Section 12:*\n\n"That the freedom of the press is one of the great bulwarks of liberty, and can never be restrained but by despotic governments."`;
  const sFoundTranslate = 'Break long old-fashioned sentences into plain English';
  const sFoundVocab = 'Decode key founding-document terms';
  const sFoundIdeas = 'Connect excerpts to core democratic ideas';
  L({
    id: 'r-founding-docs', guided: true,
    examples: {
      [sFoundTranslate]: 'Why these texts feel hard',
      [sFoundVocab]: 'Key words to know',
      [sFoundIdeas]: 'Big ideas that keep coming back'
    },
    objectives: ['Break long, old-fashioned sentences into plain modern English', 'Learn key words that appear often in founding documents', 'Connect a passage to the big ideas of American government'],
    body: `
      **Quick check** · In modern English, when a 1787 document speaks of securing rights for *"our Posterity,"* who is **posterity**?

      :::solution Check your answer
      **Future generations** (our children, grandchildren, and Americans yet to be born).
      :::

      The GED includes at least one passage from America's **founding documents** or from the "Great American Conversation": famous speeches, letters, and court opinions about freedom and government. These texts are more than 200 years old in some cases, and the language can feel like a foreign country at first. The good news: the ideas are ones you already know, and a few simple habits make the language manageable.

      Read this 1776 line from George Mason and translate it into plain modern English in your head before looking at any notes:

      > ${P_MAGNA_OR_BILL_OPENING}

      :::solution Check your prediction
      "Bulwarks" means protective walls or defenses, and "despotic" means tyrannical. In plain English: **A free press is one of liberty's strongest protections, and only tyrannical governments try to silence it.** You'll test that line at the end of the lesson.
      :::

      If you watch the video, listen for how breaking a 100-word sentence at semicolons and dashes turns old legal prose into clear everyday ideas.

      {{video}}

      ## Why these texts feel hard

      **Historical syntax** is the older sentence style—long multi-part sentences stacked with semicolons, dashes, and capitalized nouns—found in 18th- and 19th-century public documents. Understanding why these sentences look unfamiliar helps you slow down and split them into short, readable clauses instead of getting lost mid-sentence.

      Why break long sentences at punctuation before looking up words? Because once you isolate each short clause ("who acts" and "what they must do"), the meaning of older words often becomes clear from the sentence structure itself.

      - **Very long sentences.** One sentence in the Declaration of Independence runs over 100 words.
      - **Old meanings.** Words like *posterity* and *redress* are rare today.
      - **Odd capitals and punctuation.** Writers in the 1700s capitalized many nouns and used dashes and semicolons to stack ideas.

      None of this means the ideas are complicated. It means you need to slow down and translate, one piece at a time.

      :::steps Reading an old document
      1. **Read the source line first.** Who wrote it, when, and why? (A declaration of independence, a plan of government, a speech after a battle.)
      2. **Break the sentence at punctuation.** Treat each semicolon, dash, or "that" clause as its own small idea.
      3. **Translate each piece** into everyday words, out loud in your head.
      4. **Ask what job the whole sentence does:** stating a belief, giving a reason, making a rule, or calling for action?
      5. **Connect it to a big idea** from the list below.
      :::

      :::example Translating the Preamble to the Constitution
      > ${P_PREAMBLE}
      >
      > *Preamble to the U.S. Constitution (1787)*

      **Who is acting?** "We the People," not a king or the states. **What are they doing?** They "ordain and establish" (officially create) the Constitution. **Why?** The middle of the sentence lists six goals: a stronger union, fair justice, peace at home, defense, the well-being of all, and liberty for themselves and future generations ("our Posterity").

      In one modern sentence: *The people of the United States are creating this Constitution to build a better country that is fair, peaceful, safe, and free, now and in the future.* Notice that "defence" is the old spelling; don't let it slow you down.
      :::

      {{check:0}}

      ## Key words to know

      **Founding vocabulary** refers to the formal legal and political words—such as *unalienable*, *abridge*, and *redress*—that appear repeatedly in early American texts. Learning this compact core list removes most of the friction when you meet unfamiliar historical excerpts on test day.

      Why watch out for modern meanings of older words? Because a word like *abridge* means "shorten a book" in casual speech today, yet in the First Amendment it means "limit or take away a right."

      | Word | Meaning today |
      |---|---|
      | **unalienable** (or inalienable) | cannot be taken away or given up |
      | **self-evident** | so clearly true that it needs no proof |
      | **consent of the governed** | the people's agreement to be governed |
      | **ordain** | to officially establish |
      | **posterity** | future generations |
      | **tranquility** | peace and calm |
      | **abridge** | to limit or reduce |
      | **redress of grievances** | correcting wrongs or complaints |

      {{check:1}}

      ### Where did this go off track?

      {{check:2}}

      ## Big ideas that keep coming back

      **Foundational principles** are the core beliefs about rights and government—natural rights, consent of the governed, limited power, and equality—that connect documents written across different centuries. Recognizing which principle a passage invokes helps you answer "why did the author quote this?" questions immediately.

      Why connect every excerpt back to those four big ideas? From 1776 to the Civil War and modern speeches, American civic writers repeatedly appeal to the same core principles to judge whether a law or government is legitimate.

      - **Natural rights:** people are born with certain rights that no government gives or can take away.
      - **Government by consent:** a government's power comes from the people.
      - **Separation of powers** and **checks and balances:** power is split among branches, and each can limit the others.
      - **Equality and equal protection:** the law should treat people equally.

      :::example Breaking a long sentence into pieces
      > "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances."
      >
      > *First Amendment to the U.S. Constitution (1791)*

      Split it at the semicolons and "or"s. Congress may not make a law that:
      - sets up an official religion, or stops people from practicing their religion;
      - limits ("abridging") freedom of speech or of the press;
      - limits the right to gather peacefully, or to ask the government to fix wrongs.

      The whole sentence is a list of things the government **cannot** do. That connects to the big idea of **limited government** and individual rights.
      :::

      {{check:3}}

      > [!warn] Common traps on founding-document questions
      > - **Modern meanings:** reading an old word the way we use it today ("men" in 1776 documents, "abridge" as in an abridged book).
      > - **Outside knowledge:** a choice can be true about American history but not stated in the excerpt. Answer from the text.
      > - **Wrong piece of the sentence:** in a long sentence, a choice may restate one clause but miss what the question asked about.
      > - **Too modern a restatement:** a choice that adds details the original never mentions, such as specific laws or programs.

      > [!strategy] Find the plain-English twin
      > Many questions ask which choice "best restates" a line. Translate the line yourself first, piece by piece. Then pick the choice that keeps every piece and adds nothing. If one choice uses the same fancy words as the original, be suspicious: test writers often use matching words in a wrong answer.

      ## Back to the Virginia Declaration of Rights

      Return to George Mason's 1776 sentence on freedom of the press and connect its wording to a core principle of American government.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sFoundTranslate,
        hint: 'Read each of the six goals listed between "in Order to" and "do ordain and establish."',
        stimulus: P_PREAMBLE,
        stem: 'According to the Preamble, which of these is **not** one of the stated goals of the Constitution?',
        choices: ['To establish justice', 'To provide for the common defence', 'To secure the blessings of liberty', 'To guarantee every citizen a job'],
        answer: 3,
        coach: ['"Establish Justice" is stated right after forming a more perfect Union.', '"Provide for the common defence" is listed directly.', '"Secure the Blessings of Liberty" is listed near the end.', null],
        why: ['This is listed: "establish Justice."', 'This is listed: "provide for the common defence."', 'This is listed: "secure the Blessings of Liberty."', 'Correct. Jobs are never mentioned. "Promote the general Welfare" means the well-being of the people as a whole, not a job guarantee.'],
        explain: 'The Preamble lists six goals, and employment is not one of them. A reader might stretch "promote the general Welfare" to mean jobs, but that reads a modern meaning into the text. Answer from what the excerpt actually says.'
      },
      {
        type: 'mc', skill: sFoundVocab,
        hint: 'Notice "Congress shall make no law... abridging the freedom of speech." What is Congress forbidden to do to speech?',
        stem: 'In the First Amendment, Congress may not make a law "abridging the freedom of speech." What does **abridging** mean in this sentence?',
        choices: ['Protecting', 'Limiting', 'Defining', 'Explaining'],
        answer: 1,
        coach: ['The First Amendment *protects* speech by stopping Congress from doing something harmful to it.', null, 'Check the parallel word right before it: "prohibiting" or restricting.', 'Lawmakers are barred from restricting speech, not merely explaining it.'],
        why: ['This is close to the opposite. The amendment protects speech by forbidding laws that abridge it.', 'Correct. To abridge is to shorten or reduce.', 'Congress is not being stopped from defining speech; it is being stopped from restricting it.', 'Nothing in the sentence is about explaining.'],
        explain: 'To **abridge** means to cut down or limit. The amendment forbids laws that limit free speech. Choice A is the trap: the *amendment* protects speech, but the word "abridging" names what Congress may not do to it.'
      },
      {
        type: 'mc', skill: sFoundVocab,
        stimulus: 'First Amendment clause: "or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances."',
        hint: 'Break down the two key words: *redress* (make right / fix) and *grievances* (complaints or wrongs).',
        stem: 'A learner read *"petition the Government for a redress of grievances"* and thought it meant *"ask the government to punish peaceful crowds."* What went wrong?',
        choices: [
          'The learner misread *redress of grievances*, which actually means asking the government to correct wrongs or complaints.',
          'The learner forgot that "assemble" means to build a factory.',
          'The First Amendment actually bans petitions.',
          'The clause only applies to elected senators.'
        ],
        answer: 0,
        coach: [null, 'Here "assemble" means citizens gathering together peacefully.', 'The amendment *protects* the right to petition.', 'The text explicitly says "the right of the people."'],
        explain: 'To **petition for a redress of grievances** means citizens have the protected right to ask the government to **fix unfair laws or wrongs**.'
      },
      {
        type: 'mc', skill: sFoundIdeas,
        stimulus: '*From the Tenth Amendment to the U.S. Constitution (1791):*\n\n"The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people."',
        hint: 'Ask what happens to powers that the Constitution does not hand to the federal government.',
        stem: 'Which big idea of American government does the Tenth Amendment express?',
        choices: [
          'Limited government: federal power stops at what the Constitution grants, leaving remaining powers to states or the people.',
          'Absolute power: the national government may pass any rule it chooses.',
          'Eliminating all state governments.',
          'Giving every citizen a seat in Congress.'
        ],
        answer: 0,
        coach: [null, 'Look at "powers not delegated... are reserved to the States... or to the people"—that restricts federal power.', 'The amendment explicitly protects state powers.', 'Nothing mentions seats in Congress.'],
        explain: 'By reserving ungranted powers to the states or the people, the Tenth Amendment reinforces **limited federal government** and federalism.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_MAGNA_OR_BILL_OPENING, skill: sFoundTranslate,
        reflect: 'How did translating "bulwarks" and "despotic" help make the 1776 wording feel straightforward?',
        hint: 'Look for the modern sentence that keeps both "great bulwarks of liberty" and "never be restrained but by despotic governments."',
        stem: 'Which sentence best restates George Mason\'s 1776 statement in modern English?',
        choices: [
          'A free press is one of liberty\'s strongest protections, and only tyrannical governments try to silence it.',
          'Free newspapers should be published by the government during emergencies.',
          'Despotic governments depend on a free press to spread their power.',
          'Freedom of the press must be restricted whenever citizens disagree.'
        ],
        answer: 0,
        coach: [null, 'Does Mason say the government should publish newspapers?', 'Mason says despotic governments *restrain* (limit) the press, not encourage it.', 'He calls press freedom a bulwark of liberty, opposing restraints on it.'],
        explain: 'Translating *bulwarks* (strong defenses) and *despotic* (tyrannical) gives: **press freedom protects liberty, and only tyrannical governments restrict it**.'
      }
    ],
    keyPoints: [
      'Founding documents use long sentences and old words, but the ideas are familiar.',
      'Break long sentences at semicolons, dashes, and "that" clauses, then translate each piece.',
      'Learn the key words: unalienable, consent of the governed, posterity, abridge, redress.',
      'Connect passages to big ideas: natural rights, government by consent, checks and balances, equality.',
      'Answer from the excerpt, not from outside knowledge or modern meanings.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_DECLARATION, skill: sFoundTranslate, followUp: true,
        prediction: 'Before looking at the choices, translate "deriving their just powers from the consent of the governed" into everyday words.',
        predictionHint: 'Who gives a government its right to govern?',
        stem: 'According to the excerpt, where do governments get their "just powers"?',
        choices: ['From the Creator', 'From the consent of the governed', 'From the strength of their armies', 'From the laws passed by earlier governments'],
        answer: 1,
        coach: ['Check the excerpt carefully: people receive *rights* from their Creator—where do *governments* get powers?', null, 'Are armies mentioned anywhere in this sentence?', 'Check the exact phrase after "deriving their just powers from..."'],
        why: ['The Creator gives people their rights, according to the excerpt, not governments their powers.', 'Correct. Governments derive "their just powers from the consent of the governed."', 'Armies are never mentioned.', 'Earlier governments are not mentioned as a source of power.'],
        explain: 'The text says governments derive "their just powers from the consent of the governed," meaning from the agreement of the people. Choice A is the trap: the Creator is mentioned, but as the source of people\'s **rights**, not of government power.'
      },
      {
        type: 'mc', stimulus: P_DECLARATION, skill: sFoundTranslate,
        stem: 'Which choice best restates the last part of the excerpt, beginning "That whenever any Form of Government becomes destructive of these ends"?',
        choices: ['People must obey their government even when it harms their rights.', 'When a government fails to protect people\'s rights, the people have the right to change it or replace it.', 'Governments should be changed every few years so that they stay fair.', 'Only elected leaders have the right to change the form of government.'],
        answer: 1,
        coach: ['Look at "alter or to abolish it"—does that mean obeying a destructive government?', null, 'Does the sentence mention changing governments on a fixed schedule every few years?', 'Check who holds the right: "it is the Right of the People..."'],
        explain: '"These ends" means the goals just named: securing life, liberty, and the pursuit of happiness. When a government works against them, "it is the Right of the People to alter or to abolish it." Choice C adds a schedule the text never mentions, and choice D gives the right to leaders instead of "the People."'
      },
      {
        type: 'mc', stimulus: P_DECLARATION, skill: sFoundVocab, followUp: true,
        stem: 'As it is used in the excerpt, what does **unalienable** mean?',
        choices: ['Belonging only to citizens', 'Granted by the government', 'Not able to be taken away', 'Not yet fully understood'],
        answer: 2,
        coach: ['The excerpt says "all men are created equal," not only citizens of one country.', 'If rights come from the Creator and government exists to *secure* them, can government take credit for granting them?', null, 'Notice "self-evident" right before—these rights are treated as clear, not mysterious.'],
        explain: '"Unalienable" rights cannot be taken away or given up. The excerpt says people are "endowed by their Creator" with them, which is why choice B is wrong: the rights come before government, and governments exist "to secure" them.'
      },
      {
        type: 'mc', stimulus: P_FED51, skill: sFoundIdeas, followUp: true,
        stem: 'What is the main point of the excerpt from The Federalist No. 51?',
        choices: ['A good government must be able to control the people and must also be made to control itself.', 'Government is unnecessary because most people are good.', 'Angels would make better leaders than ordinary people.', 'The people should control the government without any written rules.'],
        answer: 0,
        coach: [null, 'Madison writes "*If* men were angels"—meaning people are NOT angels, so government IS necessary.', 'Angels are just a comparison to show why limits are needed.', 'The quote specifically argues for both external and internal controls on government.'],
        why: ['Correct. This restates the final sentence, which is the main point.', 'This reverses the meaning: because people are not angels, government is necessary.', 'Angels are an imaginary comparison, not a real proposal.', 'The excerpt calls for controls on government, not the absence of rules.'],
        explain: 'The last sentence states the "great difficulty": a government must first "control the governed" and then be obliged "to control itself." Choice B is the trap: the writer says government would be unnecessary *if* men were angels, which means it **is** necessary because they are not.'
      },
      {
        type: 'mc', stimulus: P_FED51, skill: sFoundIdeas,
        stem: 'Which feature of the U.S. Constitution best reflects the idea that government must be obliged "to control itself"?',
        choices: ['The right to a trial by jury', 'The requirement that the president be at least 35 years old', 'The creation of a national postal service', 'Checks and balances among the three branches of government'],
        answer: 3,
        coach: ['Jury trials protect an accused citizen, rather than making branches of government limit one another.', 'An age requirement sets who can run, rather than checking government power once in office.', 'A postal service provides mail delivery, not internal limits on power.', null],
        explain: 'Checks and balances let each branch limit the others (for example, the president can veto a law, and Congress can override a veto). That is the government controlling itself. A jury trial (A) protects individuals, but it is not mainly about one part of government limiting another.'
      },
      {
        type: 'mc', stimulus: P_GETTYSBURG, skill: sFoundIdeas,
        stem: 'In the first sentence of the Gettysburg Address, Lincoln says the nation was "dedicated to the proposition that all men are created equal." Why does he use this phrase?',
        choices: ['To quote a law Congress had just passed', 'To connect the war\'s purpose to an idea stated in the Declaration of Independence', 'To argue that the nation had always treated all people equally', 'To describe the soldiers who died at Gettysburg'],
        answer: 1,
        coach: ['Where does "all men are created equal" come from 87 years ("Four score and seven years") before 1863?', null, 'Saying a nation was *dedicated* to a goal is not claiming it had always lived up to it.', 'Lincoln mentions the honored dead later, after grounding the nation in 1776.'],
        hint: '"Four score and seven years" is 87 years. Count back from 1863.',
        explain: 'Eighty-seven years before 1863 is 1776, the year of the Declaration, which says "all men are created equal." Lincoln ties the struggle of the war to that founding idea. Choice C is the trap: he says the nation was *dedicated* to equality, a goal, not that it had always achieved it.'
      },
      {
        type: 'drag', skill: sFoundVocab,
        stem: 'Drag each word or phrase from the founding documents to its modern meaning.',
        items: ['posterity', 'redress of grievances', 'ordain', 'tranquility'],
        targets: [{ label: 'Future generations', answer: [0] }, { label: 'Correcting wrongs', answer: [1] }, { label: 'To officially establish', answer: [2] }, { label: 'Peace and calm', answer: [3] }],
        explain: '**Posterity** means future generations ("ourselves and our Posterity"). **Redress of grievances** means fixing complaints or wrongs. **Ordain** means to establish officially ("do ordain and establish this Constitution"). **Tranquility** means peace and calm ("insure domestic Tranquility").'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sFoundTranslate,
        stimulus: '*From the Declaration of Sentiments, Seneca Falls (1848):*\n\n"We hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights..."',
        hint: 'Notice how the 1848 sentence deliberately echoes the 1776 Declaration of Independence while adding two words.',
        stem: 'Which choice best translates this excerpt into plain English?',
        choices: [
          'It is obvious that both men and women are born equal and have basic rights no one can take away.',
          'Only government officials have the authority to grant equality to women.',
          'Men and women must apply to a court before receiving natural rights.',
          'Rights can be removed whenever laws change.'
        ],
        answer: 0,
        coach: [null, '"Endowed by their Creator" means rights do not come from officials.', '"Self-evident" and "inalienable" mean rights are built-in, not applied for in court.', '"Inalienable" means rights cannot be taken away.'],
        explain: 'The sentence echoes the 1776 Declaration while explicitly naming **men and women** as equal holders of rights that cannot be taken away.'
      },
      {
        type: 'mc', skill: sFoundTranslate,
        stimulus: '*From Thomas Paine\'s Common Sense (1776):*\n\n"Society is produced by our wants, and government by our wickedness; the former promotes our happiness positively by uniting our affections, the latter negatively by restraining our vices."',
        hint: 'Split at the semicolon: "the former" = society; "the latter" = government.',
        stem: 'In plain English, what contrast does Paine draw between **society** and **government**?',
        choices: [
          'Society brings people together through shared needs, while government exists mainly to hold back harmful behavior.',
          'Society and government serve the exact same purpose.',
          'Government creates happiness, while society creates wickedness.',
          'Neither society nor government is helpful to people.'
        ],
        answer: 0,
        coach: [null, 'Notice "the former... positively" vs. "the latter negatively"—he contrasts them.', 'Look carefully at which is "the former" (society) and "the latter" (government).', 'Paine says society promotes happiness positively.'],
        explain: 'Breaking the semicolon shows Paine contrasts **society** (uniting people positively) with **government** (needed negatively to restrain harmful acts).'
      },
      {
        type: 'mc', skill: sFoundVocab,
        stimulus: '*From the U.S. Constitution, Article I:*\n\n"No Bill of Attainder or ex post facto Law shall be passed." (An *ex post facto* law punishes an act that was legal when it was committed.)',
        hint: 'Read the plain definition in parentheses and apply the prefix "post" (after).',
        stem: 'Which example would be banned as an **ex post facto** law?',
        choices: [
          'A law passed on Tuesday that fines drivers for speeding starting next Monday',
          'A law passed in June that punishes people for parking on Elm Street back in January when it was legal',
          'A law lowering city property taxes for seniors',
          'A rule requiring safety helmets on future construction sites'
        ],
        answer: 1,
        coach: ['Punishing violations *starting next Monday* applies forward, not backward.', null, 'Lowering taxes does not punish a past legal act.', 'Requiring helmets on *future* sites applies going forward.'],
        explain: 'An **ex post facto** ("after the fact") law retroactively punishes someone for doing something that was **legal when they did it**.'
      },
      {
        type: 'mc', skill: sFoundVocab,
        stimulus: '*From the Preamble to the Bill of Rights (1789):*\n\n"The Conventions of a number of the States, having at the time of their adopting the Constitution, expressed a desire, in order to prevent misconstruction or abuse of its powers, that further declaratory and restrictive clauses should be added..."',
        hint: 'Look at "prevent misconstruction or abuse of its powers" and "restrictive clauses."',
        stem: 'Why were these additional clauses (the Bill of Rights) requested, according to the excerpt?',
        choices: [
          'To stop the new government from misreading or misusing its powers',
          'To erase the entire Constitution and start over',
          'To give Congress unlimited power over state conventions',
          'To delay voting rights for ten years'
        ],
        answer: 0,
        coach: [null, 'Adding "further... clauses" amends the Constitution rather than erasing it.', '"Restrictive clauses" limit power rather than making it unlimited.', 'No voting delay is mentioned.'],
        explain: '**Misconstruction** means misinterpretation, and **restrictive clauses** prevent **abuse of power**—the exact purpose of the Bill of Rights.'
      },
      {
        type: 'mc', skill: sFoundIdeas,
        stimulus: '*From Abraham Lincoln\'s Second Inaugural Address (1865):*\n\n"With malice toward none; with charity for all; with firmness in the right, as God gives us to see the right, let us strive on to finish the work we are in; to bind up the nation\'s wounds..."',
        hint: 'Notice "malice toward none," "charity for all," and "bind up the nation\'s wounds" as the Civil War neared its end.',
        stem: 'Which central message does this excerpt emphasize?',
        choices: [
          'Healing and reconciling the divided nation without bitterness',
          'Punishing defeated states as harshly as possible',
          'Abandoning the war effort immediately',
          'Replacing the U.S. Constitution with military rule'
        ],
        answer: 0,
        coach: [null, '"With malice toward none; with charity for all" rejects harsh revenge.', '"Finish the work we are in" means completing the task, not abandoning it.', 'Nothing mentions replacing the Constitution.'],
        explain: 'Lincoln calls for **reconciliation and healing** ("bind up the nation\'s wounds") guided by firmness and fairness rather than vengeance.'
      },
      {
        type: 'mc', skill: sFoundIdeas,
        stimulus: '*From Frederick Douglass, "What to the Slave Is the Fourth of July?" (1852):*\n\n"Must I argue the wrongfulness of slavery? Is that a question for Republicans? Is it to be settled by the rules of logic and argumentation, as a matter beset with great difficulty...?"',
        hint: 'Notice Douglass asks sharp rhetorical questions to challenge a nation celebrating liberty while allowing slavery.',
        stem: 'Which founding idea is Douglass appealing to when he challenges his audience over slavery?',
        choices: [
          'Equality and natural rights—holding the nation accountable to its own stated promise that all people have inherent rights',
          'Separation of powers between state courts and governors',
          'Limiting freedom of the press during wartime',
          'Lowering taxes on imported goods'
        ],
        answer: 0,
        coach: [null, 'Douglass is challenging slavery\'s morality, not court boundaries.', 'He is exercising free speech, not limiting the press.', 'Import taxes are unrelated to the moral argument against slavery.'],
        explain: 'Douglass confronts his audience with the contradiction between celebrating **equality and liberty** and tolerating slavery.'
      }
    ]
  });
})();
