/* RLA Unit 5: The Essay (Extended Response)
   Uses the four-day work week prompt from site/content/rla/essays.js as the running worked example
   across all five lessons, plus original paired passages for independent practice and delayed recall. */
(function () {
  const L = window.GED.lesson;

  /* ---------- Running example summary (from essays.js: four-day-week) ---------- */
  const P_CITY_P1_EXCERPT = `**Passage 1: A Smarter Schedule for City Hall** *(Office of Budget and Planning)*
For twelve months, three city departments tested four 10-hour days instead of five 8-hour days. Closing the east wing on Fridays cut electricity and heating costs by 19 percent (about $84,000). With offices open 7:00 a.m. to 6:00 p.m., Permits wait times dropped from 34 minutes to 21 minutes, Water Billing ratings rose from 2.9 to 3.8 stars, sick days fell 23 percent, and turnover dropped from 15 departures to 4 out of 112 workers. An anonymous survey showed 87 percent preferred the schedule, and a 2023 review of 41 local governments found lower overtime and easier hiring.`;

  const P_CITY_P2_EXCERPT = `**Passage 2: Keep City Hall Open Five Days** *(Letter to the editor from a resident)*
Last month I took Friday off to fix my water bill, drove downtown, and found the doors locked—nobody told me. Everyone knows people get tired after ten hours and make mistakes; my neighbor in construction says his crew is useless after hour eight. What about downtown businesses? The sandwich shop across the street will surely lose customers. Numbers can be made to say anything, and the four-day week is just a way for city employees to get a three-day weekend at our expense.`;

  /* ---------- Fresh original paired passages for independent practice & quizzes ---------- */
  const P_TRANSIT_PAIR = `**Passage A: Free Bus Passes for Night-Shift Workers** *(Regional Transit Authority)*
A six-month pilot gave free overnight bus passes to 640 hospital and warehouse workers. Ridership on Route 14 rose 42 percent between midnight and 5:00 a.m., cutting empty-seat costs per trip from $6.80 to $4.10. Participating employers reported a 17 percent drop in late arrivals.

**Passage B: Taxpayers Should Not Pay for Free Rides** *(Op-ed by a local taxpayer group)*
Everyone knows government giveaways never stay cheap. My cousin drove a delivery truck for twenty years and said nobody wants to wait at a bus stop at 2:00 a.m. Giving away passes is unfair to people who pay for gas and car insurance, and pretty soon every group in town will demand free rides.`;

  const P_CLINIC_PAIR = `**Passage A: Expanding the Mobile Health Van** *(County Health Department)*
In its first year, the county's two-nurse mobile van completed 1,420 blood-pressure and diabetes screenings across six rural towns where the nearest clinic is 28 miles away. Follow-up records show 68 percent of patients flagged with high blood pressure started care within thirty days, compared with 31 percent the year before the van launched. Operating costs averaged $46 per patient visit, less than one-third the cost of an unscheduled emergency-room visit.

**Passage B: Put Money Into the Main Hospital Instead** *(Letter from a hospital board member)*
A van parked outside a hardware store is no substitute for a real hospital. Patients deserve gleaming exam rooms and full labs, not medicine out of a truck. My sister waited three weeks for an X-ray at the main hospital last winter, which proves we should spend every health dollar expanding our central building rather than chasing trends on wheels.`;

  const P_TRAINING_PAIR = `**Passage A: Self-Paced Online Safety Modules** *(Midstate Logistics Training Review)*
When Midstate moved annual forklift-safety refreshers online across four warehouses, completion within two weeks jumped from 64 percent to 96 percent because night-shift crews no longer had to stay unpaid or commute back for daytime classes. Quiz scores averaged 91 percent (up from 84 percent), and minor dock incidents dropped 14 percent over the next two quarters.

**Passage B: Bring Back In-Person Safety Workshops** *(Email from a senior trainer)*
Nobody actually reads a screen when they can just click "Next" until the video ends. In-person workshops build real teamwork, and everyone knows workers remember stories from a live instructor better than slides. Last year, one new hire skipped part of an online form and still asked me where to park, proving online training makes workers careless.`;

  const P_CHILDCARE_BALANCED = `**Passage 1: Evening Childcare Unlocks Work and Training** *(Harbor City Workforce Council)*
A 9-month pilot at 2 community centers (5:30–9:00 p.m.) served 140 children. Surveys showed 74% of parents picked up extra shifts or classes, average monthly household earnings rose $310, turnover at three partner firms dropped from 28% to 16%, and emergency rental-aid claims in those zip codes fell $42,000. The council estimates higher payroll taxes and reduced aid offset a quarter of the $185,000 pilot cost.

**Passage 2: Count the Full Cost Before Expanding** *(Harbor City Budget Oversight Committee)*
Scaling to all 14 centers is projected at $1.42 million annually, forcing a 4% cut to daytime youth camps or a $600,000 deficit. Pilot logs show Mon–Tue attendance averaged just 61% of paid staff capacity ($19.40 per child-hour vs. $11.20 for daytime vouchers). Nearly 40% of hospital and warehouse shifts start before 6:00 a.m. or end after 11:00 p.m.—outside center hours—and only 3 of 18 major employers offered matching funds.`;

  /* ======================================================================
     Lesson 1: Understanding the Essay Task
     ====================================================================== */
  const P_PROMPT_OPENING = `**Practice Essay Prompt (shortened)**
Two writers disagree on whether the city should adopt a four-day work week. In your response, analyze both positions presented in the passages to determine which one is **better supported**. Use relevant and specific evidence from both passages.

A student thinks: *"I work five days a week and hate seeing offices closed on Friday, so I'll write my essay explaining why city workers shouldn't get a three-day weekend."*`;

  const sPromptTask = 'Identify what the Extended Response prompt asks';
  const sPromptTraits = 'Understand how the three traits score your essay';
  const sPromptPace = 'Budget the 45-minute writing window';
  const sPromptInterface = 'Navigate the essay screen and scoring rules';

  L({
    id: 'r-essay-prompt', guided: true,
    examples: {
      [sPromptTask]: 'What the prompt actually asks',
      [sPromptTraits]: 'How scorers grade your essay',
      [sPromptPace]: 'Budgeting your 45 minutes',
      [sPromptInterface]: 'Test-screen tools and scoring realities'
    },
    objectives: [
      'Explain the core Extended Response task: pick which argument is better supported, not your personal favorite',
      'Identify what scorers look for in all three GED essay traits',
      'Divide the 45-minute essay window into reading, planning, writing, and revising steps',
      'Use test-day screen tools accurately (numbered paragraphs, highlighter, typing without passage copy-paste) and know how 0–2 trait scores are doubled'
    ],
    body: `
      **Quick check** before we start: on the GED RLA Extended Response, are scorers grading whether they personally agree with your opinion on the topic?

      :::solution Check your answer
      No! The prompt never asks which side you *like* more. It asks which writer builds a **better-supported argument** using real evidence and sound reasoning.
      :::

      Many test-takers lose essay points before typing a single sentence because they answer the wrong question. Look at this opening scenario—what mistake is this student about to make?

      > ${P_PROMPT_OPENING}

      :::solution Keep this in mind as we go
      This student is choosing based on **personal frustration**, not on **which passage has stronger evidence**. Even if you personally agree with the resident in Passage 2, you must judge the evidence on the page. We will revisit this mistake at the end of the lesson.
      :::

      As you watch, listen for the three scoring traits that make up your essay score and why timing matters on test day.

      {{video}}

      ## What the prompt actually asks

      Every GED RLA Extended Response gives you two opposing passages and asks which position is **better supported**. Rather than sharing personal opinions or outside stories, your job is to act like a fair judge comparing the proof inside both texts.

      Why does the GED ask the exact same core question on every test? Because college courses and workplace reports reward writers who back up claims with source evidence, not personal feelings.

      :::example Checking a prompt against the four-day-week passages
      In [the essay practice exercise](#/essay), **Passage 1** (*A Smarter Schedule for City Hall*) cites a 12-month trial, 19% energy savings ($84,000), shorter Permits wait times, and a 41-government review. **Passage 2** (*Keep City Hall Open Five Days*) shares one locked-door Friday story, a neighbor's remark, and guesses about a sandwich shop.

      - **Weak response:** *"I hate when City Hall is closed on Fridays because working people need services."* (Personal opinion—ignores Passage 1's data.)
      - **Strong response:** *"Although Passage 2 raises a valid communication concern, Passage 1 is better supported because it uses specific twelve-month trial metrics rather than a single anecdote and assumptions."* (Judges support from both texts.)
      :::

      {{check:0}}

      {{check:1}}

      ## How scorers grade your essay

      The GED scores your essay on **three traits**, worth **0 to 2 points each** (up to 6 raw points total). Knowing what separates a 1-point draft from a 2-point response keeps you focused on high-value writing moves instead of guessing how to impress a reader.

      Why break scoring into three separate traits? Because a neat, error-free essay with weak evidence still loses points on Trait 1, while a messy rush with good ideas loses points on Traits 2 and 3.

      | Trait | What earns 2 points | What drops you to 1 point |
      |---|---|---|
      | **Trait 1: Argument and evidence** | Takes a clear position on which passage is better supported, cites specific evidence from **both**, and explains *why* evidence is strong or weak. | Summarizes without taking a clear stand, ignores one passage, or drops quotes without explaining them. |
      | **Trait 2: Development and organization** | Clear intro, logical body paragraphs, conclusion, smooth transitions, and formal tone. | Ideas jump around, paragraphs feel repetitive, transitions are weak, or tone sounds casual. |
      | **Trait 3: Clarity and command of English** | Clear, varied sentences with few grammar, spelling, punctuation, or usage errors (spell check is off). | Noticeable errors or choppy phrasing that distract the reader, though meaning still comes through. |

      > [!key] The secret to Trait 1
      > Never just repeat what each passage says. Always add **why** a fact proves the point—or **why** an anecdote or assumption falls short.

      {{check:2}}

      ## Budgeting your 45 minutes

      You get **45 minutes** total for the Extended Response, typed in a plain text box with **no spell check**. Following a steady four-step clock prevents running out of time halfway through your second body paragraph or submitting unedited typos.

      Why budget 5–8 minutes up front for planning and 5 minutes at the end for editing? Because writers who start typing at minute 1 often wander off-topic, repeat themselves, and leave easy grammar slips behind.

      :::steps A 45-minute game plan
      1. **Minutes 0–10 · Read and analyze:** Read the prompt and both passages. Mark each side's main claim and best/weakest proof.
      2. **Minutes 10–16 · Plan (5–8 minutes):** Pick the better-supported side and jot a quick 4-paragraph outline with 2–3 facts per side.
      3. **Minutes 16–40 · Write:** Draft an introduction, 2–3 body paragraphs, and a short conclusion (aim for roughly 300–500 words).
      4. **Minutes 40–45 · Revise and edit:** Check that both passages are covered, then scan once for run-ons, verb errors, and confused words.
      :::

      > [!strategy] Remember: spell check is off
      > During the real test—and on this site's [Practice an essay](#/essay) page—the text box turns off automatic spell check. Saving 5 minutes at the end lets you catch *their/there* mix-ups and missing periods cleanly.

      {{check:3}}

      ## Test-screen tools and scoring realities

      The **split-screen workspace** on the GED places both passages on the left with **numbered paragraphs** and an **on-screen highlighter**, while your plain essay box sits on the right; **automated scoring** uses a human-calibrated computer engine (backed by human checks when needed) to grade the three 0–2 traits—giving 0 to 6 trait points, **doubled to up to 12 raw points**. Knowing how the real screen behaves keeps you from wasting precious minutes expecting copy-paste or spell check to rescue you.

      Why does knowing the interface details change how you draft? Because you **cannot copy and paste text from the passages** into the essay box—you can only cut/copy/paste text you typed yourself—meaning short, focused quotes and clear paraphrases work much faster than trying to retype whole sentences.

      - **Target length:** Strong responses are typically **4 to 7 well-developed paragraphs** (roughly **300 to 500 words**)—long enough to analyze both sides thoroughly without rambling.
      - **Use numbered paragraphs:** Highlight key figures on screen and cite smoothly (*"In Passage 1, paragraph 2..."*).
      - **No passage copy-paste & no spell check:** Retype only brief key phrases (3–8 words) accurately in quotation marks, and paraphrase the rest in your own words.

      {{check:5}}

      {{check:6}}

      Now return to the student in our opening scenario and fix their approach before they start typing.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sPromptTask,
        prediction: 'Before picking a side in your essay, what should you compare first?',
        predictionHint: 'Remember: the prompt does not ask for your favorite policy—it asks which argument has stronger proof.',
        stimulus: `${P_CITY_P1_EXCERPT}\n\n${P_CITY_P2_EXCERPT}`,
        hint: 'Look at the bold phrase in every GED essay prompt: which argument is *better supported*?',
        stem: 'Suppose you personally dislike four-day schedules, yet Passage 1 gives year-long measurements while Passage 2 offers one anecdote and guesses. What should your essay argue?',
        choices: [
          'Argue that Passage 2 is right because most working residents dislike Friday closures.',
          'Argue that Passage 1 is better supported by evidence, even if the city still needs better outreach.',
          'Refuse to choose either passage and write only about your own work schedule.',
          'Summarize Passage 1 and Passage 2 without stating which side is stronger.'
        ],
        answer: 1,
        coach: [
          'Choosing based on personal feelings ignores Trait 1, which requires judging which passage has stronger support.',
          null,
          'Writing about personal experience instead of the passages can earn 0 points on Trait 1.',
          'Summarizing without taking a clear stand caps your score at 1 point on Trait 1.'
        ],
        explain: 'Your essay must defend whichever passage is **better supported by specific, relevant evidence**, regardless of personal preference. Choice B also notes a reasonable gap in Passage 1 (communication) without abandoning the evidence.'
      },
      {
        type: 'mc', skill: sPromptTask,
        hint: 'Check what the Extended Response prompt asks you to analyze and include.',
        stem: 'Which rule applies to **every** GED RLA Extended Response?',
        choices: [
          'You should include evidence from **both** passages to support your analysis.',
          'You should bring in at least two outside statistics from memory.',
          'You only need to quote the passage you chose as better supported.',
          'You must write at least six paragraphs to earn full points.'
        ],
        answer: 0,
        coach: [
          null,
          'Never invent or rely on outside data—base your argument strictly on the two provided passages.',
          'Ignoring the weaker passage misses half the prompt ("analyze both positions").',
          'Quality matters far more than hitting six paragraphs; 4 to 5 well-developed paragraphs work great.'
        ],
        explain: 'Every prompt instructs you to **analyze both positions** and use relevant, specific evidence from **both passages**.'
      },
      {
        type: 'mc', skill: sPromptTraits,
        hint: 'Check the three traits: Trait 1 (argument & evidence), Trait 2 (development & organization), Trait 3 (clarity & mechanics).',
        stem: 'A draft has spotless spelling and smooth transitions, yet it only summarizes both passages without stating which one is better supported or explaining why its evidence works. Which trait keeps this essay from scoring high?',
        choices: [
          'Trait 3: Clarity and command of English',
          'Trait 2: Development and organization',
          'Trait 1: Argument and evidence',
          'All three traits automatically become 0'
        ],
        answer: 2,
        coach: [
          'Trait 3 covers grammar, usage, and sentence clarity—which this draft already handles well.',
          'Trait 2 covers organization and transitions, which are already smooth here.',
          null,
          'Strong mechanics and organization can still earn points on Traits 2 and 3 even when Trait 1 is weak.'
        ],
        explain: '**Trait 1 (Argument and evidence)** specifically grades whether you take a clear position on which side is better supported and explain *why* the evidence is strong or weak.'
      },
      {
        type: 'mc', skill: sPromptPace,
        hint: 'Think about why rushing straight into typing at minute 1 or typing until 0:00 left hurts your score.',
        stem: 'What is the smartest way to use the 45-minute essay timer?',
        choices: [
          'Start typing your introduction in the first minute so you finish with maximum word count.',
          'Spend 25 minutes reading the passages slowly, then type a quick one-paragraph summary.',
          'Skip planning completely and rely on browser spell check at the very end.',
          'Reserve 5–8 minutes to analyze and outline before writing, and save 5 minutes at the end to revise and edit.'
        ],
        answer: 3,
        coach: [
          'Typing immediately without a plan often leads to repetition and unclear claims.',
          'Spending 25 minutes reading leaves far too little time to develop 300–500 words of evidence and analysis.',
          'Spell check is disabled on the real GED essay screen, and skipping a plan weakens organization.',
          null
        ],
        explain: 'Setting aside **5–8 minutes to plan** keeps your paragraphs focused (Trait 2), and saving **5 minutes to edit** catches grammar and usage errors with spell check turned off (Trait 3).'
      },
      {
        type: 'mc', skill: sPromptTask, stimulus: P_PROMPT_OPENING, contextInLesson: true,
        hint: 'What should replace the student\'s personal opinion about working five days a week?',
        stem: 'Look back at the opening scenario. Which thought puts that student back on track for a top Trait 1 score?',
        choices: [
          '"Personal feelings don\'t score points—I need to compare both passages\' evidence and argue which side proves its case better."',
          '"I should add a story about when my own bank closed early on Friday to prove Passage 2 is relatable."',
          '"I\'ll argue Passage 2 is stronger simply because government workers shouldn\'t get extra time off."',
          '"I shouldn\'t pick a side at all; I\'ll just list three facts from Passage 1 and three from Passage 2."'
        ],
        answer: 0,
        coach: [
          null,
          'Adding personal stories brings in outside material instead of analyzing the evidence in the passages.',
          'Calling workers lazy repeats Passage 2\'s unsupported attack rather than evaluating proof.',
          'Listing facts without taking a clear stand leaves the essay as summary rather than argument.'
        ],
        explain: 'Comparing both passages\' proof objectively and stating which argument is **better supported** directly satisfies the prompt and Trait 1.'
      },
      {
        type: 'mc', skill: sPromptInterface,
        hint: 'Check what the real GED test screen allows—and blocks—when working between the left passage pane and right typing box.',
        stem: 'Which statement accurately describes the **GED Extended Response test interface**?',
        choices: [
          'You can highlight text in the left-side passages, but you cannot copy and paste passage sentences into your essay box.',
          'You can right-click any paragraph in the passage pane and paste whole blocks into your essay.',
          'The essay box automatically highlights spelling errors in red and suggests corrections.',
          'Paragraphs in the passages are never numbered.'
        ],
        answer: 0,
        coach: [
          null,
          'Copy-paste works only inside your own typing box—never from the source passages.',
          'Spell check and autocorrect are turned off on the real GED essay.',
          'Passages use numbered paragraphs so you can track and cite evidence smoothly.'
        ],
        explain: 'On the GED essay screen, you have an **on-screen highlighter** and **numbered paragraphs**, but **no spell check** and **no copy-paste from the passages**—so paraphrase or retype only short exact phrases.'
      },
      {
        type: 'mc', skill: sPromptInterface,
        hint: 'Remember the 0–2 scale per trait (doubled on the official score) and typical 4–7 paragraph / 300–500 word length.',
        stem: 'How are GED essays scored, and roughly how long is a well-developed response?',
        choices: [
          'Human teachers grade only spelling on a 0–100 scale; two short sentences are enough.',
          'An automated engine calibrated to human scorers rates 3 traits from 0 to 2 points each (up to 6 trait points, doubled to 12 raw points), and strong essays typically run 4–7 paragraphs (~300–500 words).',
          'Scorers grade only Trait 1 and expect at least 1,500 words.',
          'A single multiple-choice check awards 1 point per passage.'
        ],
        answer: 1,
        coach: [
          'All three traits are scored, and two sentences cannot develop both passages.',
          null,
          'All three traits matter, and 300–500 focused words fit a 45-minute window cleanly.',
          'Extended Response is a full written essay scored across 3 traits.'
        ],
        explain: 'GED uses **human-calibrated automated scoring** across **3 traits (0–2 points each, doubled up to 12 raw points)**, with most high-scoring drafts running **4–7 paragraphs (300–500 words)**.'
      }
    ],
    keyPoints: [
      'The RLA Extended Response asks which passage is **better supported**, not which opinion you personally prefer.',
      'Use specific evidence from **both** passages and explain **why** one side\'s support is stronger or weaker.',
      'Essays are graded on three **0–2 point traits** (sum up to 6, doubled to 12 raw points) by human-calibrated scoring: **Argument & Evidence**, **Development & Organization**, and **Clarity & Command of English**.',
      'Split your 45 minutes: ~10 min reading, 5–8 min planning, ~22 min writing (aiming for 4–7 paragraphs / ~300–500 words), and 5 min editing—remembering **no spell check** and **no copy-paste from passages**.'
    ],
    quiz: [
      {
        type: 'mc', skill: sPromptTask, followUp: true,
        stimulus: P_TRANSIT_PAIR,
        hint: 'Ignore personal views on transit spending and focus purely on the quality of proof in Passage A vs. Passage B.',
        stem: 'If this pair appeared on the GED Extended Response, which thesis statement best fits the task?',
        choices: [
          'Free transit passes are unfair to car owners because drivers pay plenty in gas taxes already.',
          'Although Passage B raises tax fairness concerns, Passage A is better supported because it cites concrete six-month pilot numbers rather than hearsay and broad generalizations.',
          'Both passages make interesting points about city buses, and commuters have many different transportation needs.',
          'I believe the city should expand Route 14 because my cousin also works late shifts.'
        ],
        answer: 1,
        coach: [
          'This echoes Passage B\'s opinion without evaluating either passage\'s evidence.',
          null,
          'Saying both sides make interesting points avoids taking a clear position on which side is better supported.',
          'Personal opinions and outside stories about your cousin do not answer the prompt.'
        ],
        explain: 'Choice B takes a clear position on which passage is **better supported**, contrasts data from Passage A with weak support in Passage B, and uses formal tone.'
      },
      {
        type: 'mc', skill: sPromptTask,
        stimulus: P_TRANSIT_PAIR,
        hint: 'Ask what makes Passage B weak as formal evidence under Trait 1.',
        stem: 'Which sentence best explains why **Passage B** is weaker than Passage A?',
        choices: [
          'Passage B relies on an unverified remark from a cousin and the vague phrase "everyone knows" instead of ridership or budget data.',
          'Passage B uses more words than Passage A, which makes it harder for busy readers to follow.',
          'Passage B is written as an op-ed, and newspapers never publish reliable arguments.',
          'Passage B mentions car insurance, which proves the author doesn\'t care about warehouse workers.'
        ],
        answer: 0,
        coach: [
          null,
          'Length alone never determines whether an argument is well supported.',
          'Source type alone doesn\'t invalidate an op-ed; what matters is whether it offers solid proof.',
          'Attacking the writer\'s motives instead of analyzing their evidence weakens your own analysis.'
        ],
        explain: 'Effective Trait 1 analysis names specific flaws in the evidence—here, relying on a cousin\'s opinion and **"everyone knows"** rather than measured data.'
      },
      {
        type: 'mc', skill: sPromptTraits, followUp: true,
        hint: 'Match the problem—jumping around without clear paragraph links—to the right trait.',
        stem: 'A writer picks the better-supported passage and quotes good data from both texts, but mixes evidence from Passage 1 and Passage 2 inside random paragraphs with no introduction or transitions. Which trait suffers most?',
        choices: [
          'Trait 1: Argument and evidence',
          'Trait 2: Development and organization',
          'Trait 3: Clarity and command of English',
          'Time management only; scorers do not grade structure'
        ],
        answer: 1,
        coach: [
          'Trait 1 focuses on claim and evidence quality, which this writer already included.',
          null,
          'Trait 3 covers sentence grammar, spelling, and punctuation rather than paragraph order.',
          'Structure and transitions make up all of Trait 2 (one-third of the essay score).'
        ],
        explain: '**Trait 2 (Development and organization)** specifically grades logical order, clear introduction/body/conclusion structure, transitions, and formal tone.'
      },
      {
        type: 'mc', skill: sPromptTraits,
        hint: 'Check what a writer must watch for on Trait 3 when spell check is disabled.',
        stem: 'Which habit directly raises a **Trait 3** score?',
        choices: [
          'Adding extra exclamation points to show passion for the topic',
          'Quoting an entire paragraph verbatim so every word is spelled right',
          'Using varied, complete sentences and checking confused words like *their/there* and *affect/effect*',
          'Replacing formal words with casual contractions like *gonna* and *wanna*'
        ],
        answer: 2,
        coach: [
          'Exclamation points make tone informal and weaken Trait 2 without helping Trait 3.',
          'Long block quotes take away from your own analysis and still won\'t fix errors in your own sentences.',
          null,
          'Informal slang lowers both tone (Trait 2) and clarity/standard English (Trait 3).'
        ],
        explain: 'Trait 3 rewards **varied, clear sentences** and standard grammar, usage, capitalization, and punctuation.'
      },
      {
        type: 'mc', skill: sPromptPace, followUp: true,
        hint: 'Think of the four phases across 45 minutes: Read/Analyze -> Plan -> Write -> Revise/Edit.',
        stem: 'After 15 minutes, a test-taker has read both passages and finished a short scratch-pad outline. Roughly how should they spend the remaining 30 minutes?',
        choices: [
          'Spend 25 minutes writing the introduction, body paragraphs, and conclusion, and keep 5 minutes at the end to proofread.',
          'Spend 15 more minutes polishing the outline, then type two sentences per paragraph.',
          'Skip the conclusion altogether so there is extra time to add a personal story.',
          'Submit immediately after typing the last word without rereading.'
        ],
        answer: 0,
        coach: [
          null,
          'An outline only needs 5–8 minutes; spending 30 minutes planning leaves no time to write.',
          'Omitting a conclusion weakens Trait 2, and personal stories hurt Trait 1.',
          'Because spell check is off, submitting unread almost always leaves avoidable Trait 3 slips.'
        ],
        explain: 'With reading and planning done at minute 15, using ~25 minutes to draft and **5 minutes to revise and edit** hits every scoring trait cleanly.'
      },
      {
        type: 'drag', skill: sPromptPace,
        hint: 'Order the four stages from opening the prompt to clicking Submit.',
        stem: 'Arrange the four essay steps in the recommended order for your 45 minutes.',
        items: [
          'Read the prompt and annotate strong/weak evidence in both passages',
          'Draft a quick outline with your claim and balanced evidence',
          'Write an intro, 2–3 analytical body paragraphs, and a conclusion',
          'Run a two-pass check on ideas and grammar before submitting'
        ],
        targets: [
          { label: 'Step 1 (Minutes 0–10)', answer: [0] },
          { label: 'Step 2 (Minutes 10–16)', answer: [1] },
          { label: 'Step 3 (Minutes 16–40)', answer: [2] },
          { label: 'Step 4 (Minutes 40–45)', answer: [3] }
        ],
        explain: 'Reading carefully comes first, followed by a brief outline, focused drafting, and a dedicated five-minute revision and editing pass.'
      },
      {
        type: 'mc', skill: sPromptInterface, followUp: true,
        hint: 'Remember that passage copy-paste is disabled and paragraphs are numbered on screen.',
        stem: 'Because the GED essay screen blocks copying and pasting text directly from the passages, what is the smartest way to bring evidence into your essay?',
        choices: [
          'Type out entire four-sentence paragraphs word for word so nothing gets left out.',
          'Use the highlighter while reading, then paraphrase key facts smoothly with paragraph citations and retype only brief 3–8 word quotes.',
          'Skip using any passage quotes or facts altogether to save typing time.',
          'Type random facts from memory outside the passages.'
        ],
        answer: 1,
        coach: [
          'Retyping entire paragraphs burns valuable typing minutes and triggers over-quoting penalties on Trait 1.',
          null,
          'Skipping passage evidence hurts Trait 1 severely.',
          'Outside facts hurt Trait 1.'
        ],
        explain: 'Highlighting key details, **paraphrasing accurately with paragraph references**, and typing only **short high-impact quotes** keeps your writing fast and analytical.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPromptTask,
        hint: 'Focus on what the GED prompt asks you to evaluate—not personal agreement.',
        stem: 'On the RLA Extended Response, what should guide your choice of which passage to defend?',
        choices: [
          'Whichever passage comes first on the screen',
          'Whichever passage agrees with your personal values',
          'Whichever passage uses stronger, more specific, verifiable evidence',
          'Whichever passage uses stronger emotional wording'
        ],
        answer: 2,
        coach: [
          'Passage order never determines which side has better support.',
          'Personal agreement does not score Trait 1 points; evidence quality does.',
          null,
          'Emotional wording is a weak substitute for real proof, not a strength.'
        ],
        explain: 'Always side with the passage backed by **specific, verifiable evidence** and sound reasoning.'
      },
      {
        type: 'mc', skill: sPromptTask,
        hint: 'Check what separates analysis from mere summary.',
        stem: 'Which sentence shows **analysis** rather than plain summary?',
        choices: [
          'Passage 1 says energy bills dropped 19 percent in the east wing.',
          'Passage 1 backs up its claim with a specific 19 percent energy drop across twelve months, whereas Passage 2 offers no financial data at all.',
          'Passage 2 was written by a resident who went to City Hall on a Friday.',
          'Both passages talk about whether City Hall should close on Fridays.'
        ],
        answer: 1,
        coach: [
          'This only repeats one fact from Passage 1 without evaluating it.',
          null,
          'This only describes who wrote Passage 2.',
          'This merely states the shared topic without taking a stand or evaluating proof.'
        ],
        explain: 'Choice B explains **how** Passage 1\'s twelve-month metric proves its claim while highlighting Passage 2\'s lack of financial data.'
      },
      {
        type: 'mc', skill: sPromptTraits,
        hint: 'Match grammar/spelling/punctuation issues to the correct trait.',
        stem: 'If an essay has clear organization and strong evidence from both texts, but contains frequent comma splices and *their/there* mix-ups, which score drops most?',
        choices: [
          'Trait 1: Argument and evidence',
          'Trait 2: Development and organization',
          'Trait 3: Clarity and command of English',
          'None—grammar is ignored on the essay'
        ],
        answer: 2,
        coach: [
          'Trait 1 focuses on claim and evidence quality.',
          'Trait 2 focuses on structure, development, transitions, and tone.',
          null,
          'Grammar, usage, and mechanics make up all of Trait 3.'
        ],
        explain: 'Sentence boundaries and word usage (*their/there*) are evaluated directly under **Trait 3: Clarity and command of English**.'
      },
      {
        type: 'mc', skill: sPromptTraits,
        hint: 'Ask what raises a Trait 1 score from 1 point to 2 points.',
        stem: 'To move from 1 point to **2 points on Trait 1**, what must a writer do besides stating a claim?',
        choices: [
          'Cite specific evidence from both passages and explain why the stronger side\'s evidence outweighs the weaker side\'s',
          'Write at least 700 words even if ideas repeat',
          'Avoid mentioning the weaker passage so your argument looks one-sided',
          'Use big vocabulary words in every sentence'
        ],
        answer: 0,
        coach: [
          null,
          'Repeating ideas just to inflate length hurts Trait 2 without helping Trait 1.',
          'Ignoring the second passage breaks the prompt rule to analyze both positions.',
          'Fancy words cannot substitute for specific evidence and explanation.'
        ],
        explain: 'A 2-point Trait 1 score requires **specific evidence from both passages** plus clear explanation of why the support is strong or weak.'
      },
      {
        type: 'mc', skill: sPromptPace,
        hint: 'Remember why saving time at the end matters when typing without spell check.',
        stem: 'Why should you stop drafting with about **5 minutes left** on the Extended Response clock?',
        choices: [
          'So you can delete your introduction and rewrite a completely new thesis',
          'So you can verify both passages are cited and fix run-ons, agreement errors, and typos without spell check',
          'Because the exam locks the text box five minutes early',
          'So you have time to invent extra statistics before submitting'
        ],
        answer: 1,
        coach: [
          'Rewriting your whole thesis at the last minute invites unfinished paragraphs.',
          null,
          'You get the full 45 minutes; the last 5 minutes are for intentional proofreading.',
          'Never invent outside data; only use information from the passages.'
        ],
        explain: 'Because the GED essay box turns off spell check, reserving **5 minutes** lets you catch missing evidence links and clean up Trait 3 errors.'
      },
      {
        type: 'mc', skill: sPromptPace,
        hint: 'Compare how much time planning deserves out of 45 minutes.',
        stem: 'Roughly how long should your outline step take before you begin typing full paragraphs?',
        choices: [
          '0 minutes—skip outlining',
          '5 to 8 minutes',
          '20 to 25 minutes',
          '35 minutes'
        ],
        answer: 1,
        coach: [
          'Skipping planning often leads to disorganized paragraphs and missed evidence.',
          null,
          'Spending 20–25 minutes planning leaves too little time to write and edit.',
          'Leaving only 10 minutes to draft and edit makes a complete essay nearly impossible.'
        ],
        explain: 'A crisp **5- to 8-minute outline** gives your essay clear structure (Trait 2) while leaving plenty of time to write and proofread.'
      },
      {
        type: 'mc', skill: sPromptInterface,
        hint: 'Recall the typical length and paragraph structure of high-scoring GED essays.',
        stem: 'Which essay length best fits the GED Extended Response expectations within 45 minutes?',
        choices: [
          'One short paragraph of 75 words',
          'Four to seven focused paragraphs totaling roughly 300 to 500 words',
          'Twelve paragraphs totaling over 1,400 words',
          'A bulleted list with no full sentences'
        ],
        answer: 1,
        coach: [
          '75 words is far too short to analyze both passages thoroughly.',
          null,
          'Trying to type 1,400 words in 45 minutes with no spell check invites unfinished editing and repetition.',
          'Essays require formal prose paragraphs (Trait 2), not bullet lists.'
        ],
        explain: 'Most high-scoring responses run **4–7 well-developed paragraphs (around 300–500 words)**—enough room to prove your case without losing focus.'
      },
      {
        type: 'mc', skill: sPromptInterface,
        hint: 'Remember how the three 0–2 trait scores combine in official GED scoring.',
        stem: 'If an automated human-calibrated scorer awards you **2 on Trait 1, 2 on Trait 2, and 1 on Trait 3**, what is your raw trait sum before and after GED doubling?',
        choices: [
          '3 points before doubling, 6 points after doubling',
          '5 points before doubling, 10 raw points after doubling',
          '6 points before doubling, 12 raw points after doubling',
          '2 points total because only Trait 1 is counted'
        ],
        answer: 1,
        coach: [
          'Add 2 + 2 + 1 carefully.',
          null,
          '6 before doubling happens only when all three traits score 2.',
          'All three traits count equally toward your essay score.'
        ],
        explain: 'Adding **2 + 2 + 1 = 5 trait points** (out of 6), which GED scoring **doubles to 10 raw points** (out of 12).'
      }
    ]
  });

  /* ======================================================================
     Lesson 2: Analyzing the Two Arguments
     ====================================================================== */
  const P_ANALYZE_OPENING = `A resident writes about the four-day schedule:
*"Last Friday I stood outside locked doors for ten minutes, and my neighbor who lays concrete says workers slow down after eight hours. That proves the city's fancy numbers mean nothing."*`;

  const sAnalyzeEvidence = 'Distinguish strong evidence from weak appeals';
  const sAnalyzeFlaws = 'Spot faulty reasoning and missing proof';
  const sAnalyzeCompare = 'Compare both sides objectively';
  const sAnalyzeBalance = 'Weigh closely balanced arguments and credibility';

  L({
    id: 'r-essay-analyze', guided: true,
    examples: {
      [sAnalyzeEvidence]: 'Strong evidence vs. weak appeals',
      [sAnalyzeFlaws]: 'Spotting gaps and emotional traps',
      [sAnalyzeCompare]: 'Choosing the better-supported side',
      [sAnalyzeBalance]: 'Weighing closely balanced pairs and credibility'
    },
    objectives: [
      'Tell apart verifiable evidence (data, studies, trial metrics) from anecdotes and guesses',
      'Spot faulty reasoning, emotional attacks, and unsupported generalizations in an argument',
      'Weigh both passages side by side to choose and justify the better-supported position',
      'Defend a decisive side on closely balanced passage pairs by testing author credibility and underlying assumptions'
    ],
    body: `
      **Quick check** before we start: if one passage cites a twelve-month study of 112 employees and the other cites "everyone knows," which piece of support holds up better in an argument?

      :::solution Check your answer
      The twelve-month study of 112 employees. Measurable data from the actual program can be checked; "everyone knows" offers zero proof.
      :::

      Before you outline a single line, you need to test the evidence inside both passages. Look at this short argument adapted from our four-day-week debate—why isn't it enough to settle the question?

      > ${P_ANALYZE_OPENING}

      :::solution Keep this in mind as we go
      One locked-door visit is an **anecdote**, a neighbor in construction is a **weak comparison** (office staff vs. heavy outdoor labor), and saying "numbers mean nothing" dismisses data without disproving it. We will come back to analyze this claim at the end.
      :::

      As you watch, listen for the difference between **measurable proof** and **persuasive-sounding claims that skip proof**.

      {{video}}

      ## Strong evidence vs. weak appeals

      **Strong evidence** consists of checkable facts—numbers from a real trial, survey percentages, expert or multi-site reports, and clear before-and-after results—whereas **weak appeals** lean on single stories, rumors, or vague claims. Sorting these quickly during your first ten minutes tells you which writer actually proved their claim.

      Why does sorting evidence matter so much on the GED? Because weak passages often sound passionate and confident, which tricks hurried readers into mistaking strong feelings for strong proof.

      | Stronger support (look for these) | Weaker support (flag these) |
      |---|---|
      | **Specific trial numbers:** energy down 19% ($84,000), wait times 34 → 21 min | **Single anecdote:** "I stood outside a locked door once" |
      | **Large sample / survey:** 4 of 112 workers left (vs. 15); 87% preferred it | **Secondhand remark:** "My neighbor in construction says..." |
      | **Outside comparison:** 2023 review of 41 local governments | **Unsourced guess:** "The sandwich shop will surely lose customers" |

      :::example Comparing evidence in the four-day-week passages
      In [the essay practice exercise](#/essay), **Passage 1** tests four measurable outcomes: cost ($84,000 saved), customer wait times (34 to 21 minutes), ratings (2.9 to 3.8 stars), and turnover (15 down to 4). **Passage 2** shares one frustrating Friday visit and predicts a sandwich shop will lose business without offering a single dollar figure or sales count.
      :::

      {{check:0}}

      ## Spotting gaps and emotional traps

      **Faulty reasoning** is a shortcut in logic—such as claiming "everyone knows," attacking a person's motives, comparing two unlike jobs, or brushing aside statistics without showing an error. Naming these flaws in your body paragraphs is one of the fastest ways to earn 2 points on Trait 1.

      Why shouldn't you just call the weaker passage "bad" or "biased"? Because scorers want you to explain *specifically* how the reasoning breaks down.

      | Logical flaw | Example from Passage 2 | How to explain why it fails |
      |---|---|---|
      | **Bandwagon / sweeping claim** | *"Everyone knows people get tired after ten hours."* | Saying "everyone knows" asserts a fact without proving that City Hall errors actually rose. |
      | **False analogy** | Comparing a construction crew to Permits/Water Billing clerks | Heavy outdoor construction work is very different from desk work; no City Hall error data is given. |
      | **Dismissing data without proof** | *"Numbers can be made to say anything."* | Wave-away language does not show that the 19% energy drop or wait-time data is inaccurate. |
      | **Unstated assumptions** | Predicting the sandwich shop *"will surely lose customers"* | Assumes without sales figures that nearby shops rely heavily on City Hall Friday foot traffic—or that longer Monday–Thursday hours don't balance it out. |
      | **Attacking motives (ad hominem)** | *"Just a way to get a three-day weekend at our expense."* | Employees worked the same 40 hours (four 10-hour days); attacking motives dodges the facts. |

      > [!warn] Even the stronger passage can have small gaps
      > Notice Passage 2's Friday visit shows one real communication problem: the city failed to make sure residents knew Friday hours had changed. A sharp essay acknowledges that fair point while still showing Passage 1 has far stronger overall proof.

      {{check:1}}

      {{check:2}}

      ## Choosing the better-supported side

      Once you list both sides' strengths and gaps, compare which argument answers its core claim with **relevant, specific evidence**—even if you notice one small limitation. Putting a weak and strong analytical paragraph side by side shows how scorers tell 1-point summary apart from 2-point analysis.

      Why does commentary make or break your paragraph? Because dropping a quote without explaining *why* it succeeds or fails leaves the reader doing your thinking for you.

      :::example Weak vs. strong analysis paragraph (four-day week)
      **Weak paragraph (scores 1 on Trait 1):**
      > Passage 2 says the resident went to City Hall on Friday and the doors were locked. He also says his neighbor in construction gets tired after eight hours and the sandwich shop will lose customers. That is why Passage 2 makes a lot of sense for downtown workers. *(Summarizes claims without testing whether any proof backs them up.)*

      **Strong paragraph (scores 2 on Trait 1):**
      > Passage 2, by contrast, relies mostly on one frustrating visit and unproven assumptions. Finding locked doors on a Friday highlights a real outreach gap, yet a single trip cannot outweigh a full year of data showing shorter wait times and extended 7:00 a.m. to 6:00 p.m. hours. Likewise, predicting that a sandwich shop "will surely lose customers" or comparing desk clerks to a neighbor's construction crew offers guesswork rather than City Hall error or sales figures. *(Quotes exact details, acknowledges a narrow point, and explains **why** the reasoning is weak.)*
      :::

      {{check:3}}

      ## Weighing closely balanced pairs and credibility

      A **closely balanced pair** gives you two credible passages that **both** cite real numbers or reports alongside subtle gaps, while **author credibility** asks whether a writer's job or stake could bias which facts were highlighted or left out. When neither side is an obvious cartoon of weak reasoning, you can strongly defend **either** side—as long as you explain why its evidence carries heavier weight on the key criteria and pinpoint the other side's riskiest assumption.

      Why does the GED sometimes give two data-rich passages instead of data vs. anecdotes? Because adult reasoning often means weighing **competing priorities**—like family income gains vs. citywide budget capacity—and testing who omitted key costs or baseline numbers.

      :::steps Deciding a closely balanced pair
      1. **Check author credibility and stake.** Does the Workforce Council stand to gain funding, or does a trade group protect members' subsidies?
      2. **Spot what each side measures—and leaves out.** Does one report cite short-term pilot earnings while ignoring citywide scale, or count per-hour costs while ignoring savings elsewhere?
      3. **Pick the side whose core data you can defend cleanly** and commit to it in your thesis—never sit on the fence!
      :::

      :::example Weighing our closely balanced Evening Childcare prompt
      Look at the **Evening Childcare** practice prompt in [Practice an essay](#/essay):

      - **Passage 1 (Workforce Council)** cites **74%** parent shift/class gains, **+$310/month** household income, employer turnover falling **28% → 16%**, and **$42,000** lower rental-aid claims—*yet* tested only 2 high-demand sites for 9 months and *estimates* tax offsets without verified revenue data.
      - **Passage 2 (Budget Oversight Committee)** cites **$1.42 million** citywide cost, **61%** Mon–Tue capacity (**$19.40/hr** vs. $11.20 vouchers), and **40%** of shift starts outside 5:30–9:00 p.m.—*yet* assumes private overnight home providers exist to take vouchers and ignores the $42,000 emergency-aid savings.

      **Key lesson:** Either side can earn 6/6! Pick the criteria you find better documented (for instance, Passage 2's full attendance logs and $1.42M budget trade-off, or Passage 1's direct household earnings and turnover metrics) and evaluate both texts' strengths and hidden assumptions fairly.
      :::

      {{check:5}}

      {{check:6}}

      Now revisit our opening quote and put all three analysis skills together.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sAnalyzeEvidence,
        prediction: 'Based on evidence types alone, which detail from the City Hall debate provides the strongest proof?',
        predictionHint: 'Look for measurable data collected directly from the trial rather than guesses or single stories.',
        stimulus: `${P_CITY_P1_EXCERPT}\n\n${P_CITY_P2_EXCERPT}`,
        hint: 'Compare specific twelve-month measurements against anecdotes and predictions.',
        stem: 'Which piece of evidence from the two City Hall passages gives the strongest, most verifiable support?',
        choices: [
          'The resident\'s prediction that the sandwich shop across the street will surely lose Friday customers',
          'Passage 1\'s data showing Permits wait times dropped from 34 minutes to 21 minutes while Water Billing ratings rose from 2.9 to 3.8 stars',
          'The neighbor\'s remark that his construction crew feels tired after eight hours',
          'The resident\'s statement that numbers can be made to say anything'
        ],
        answer: 1,
        coach: [
          '"Will surely lose" is a prediction with zero sales numbers to back it up.',
          null,
          'A remark from one neighbor in a different industry is hearsay, not City Hall data.',
          'Brushing off statistics without showing an error gives no positive evidence.'
        ],
        explain: 'Measured before-and-after metrics (**34 to 21 minutes**, **2.9 to 3.8 stars**) from the actual departments directly test whether resident service improved.'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws,
        stimulus: P_CITY_P2_EXCERPT,
        hint: 'Look at what the writer assumes about 40-hour schedules and city employees\' intentions.',
        stem: 'In Passage 2, the claim that *"the four-day week is just a way for city employees to get a three-day weekend at our expense"* is an example of:',
        choices: [
          'An accurate summary of city budget savings',
          'A statistical correlation backed by a multi-city survey',
          'An emotional attack on motives that ignores the fact employees still work 40 hours',
          'A verified report from the Office of Budget and Planning'
        ],
        answer: 2,
        coach: [
          'The quote attacks employees\' character rather than addressing the $84,000 savings.',
          'No survey or correlation appears anywhere in Passage 2.',
          null,
          'That claim comes from the resident\'s letter (Passage 2), not the Budget Office.'
        ],
        explain: 'Calling the schedule a selfish perk attacks **motives** while ignoring Passage 1\'s core fact: total weekly work hours stayed the same (four 10-hour days = 40 hours).'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws,
        hint: 'Check what a writer actually needs to disprove an opponent\'s numbers.',
        stem: 'A draft states: *"Passage 1 claims to save $84,000, but as Passage 2 warns, numbers can be made to say anything, so Passage 1 cannot be trusted."* What is wrong with this analysis?',
        choices: [
          'It wrongly repeats Passage 2\'s vague dismissal instead of examining whether Passage 1\'s $84,000 figure actually has a flaw.',
          'It quotes too many statistics from Passage 2.',
          'It uses formal language instead of conversational contractions.',
          'It cites $84,000, which is prohibited on Trait 1.'
        ],
        answer: 0,
        coach: [
          null,
          'Passage 2 does not contain statistics to quote.',
          'Formal language is desirable on Trait 2; the flaw here is uncritical reasoning.',
          'Citing exact numbers like $84,000 is strongly encouraged on Trait 1 when you analyze them fairly.'
        ],
        explain: 'Accepting **"numbers can be made to say anything"** at face value repeats a logical dodge. Strong analysis notes that Passage 2 never shows how the $84,000 energy figure was miscalculated.'
      },
      {
        type: 'mc', skill: sAnalyzeCompare,
        stimulus: `${P_CITY_P1_EXCERPT}\n\n${P_CITY_P2_EXCERPT}`,
        hint: 'Look for an assessment that weighs evidence quality while fairly noting a narrow limitation.',
        stem: 'Which conclusion best weighs **both** City Hall passages objectively?',
        choices: [
          'Passage 2 wins because government offices exist for citizens, and closing on Fridays proves the city forgot taxpayers.',
          'Passage 1 is completely flawless, so the resident\'s locked-door story is irrelevant and silly.',
          'Neither passage has stronger proof because both contain strong opinions.',
          'Passage 1 is better supported through concrete financial, service, and staffing data, though Passage 2 fairly shows the city must advertise Friday closures better.'
        ],
        answer: 3,
        coach: [
          'Echoing Passage 2\'s emotional closing ignores Passage 1\'s stronger evidence.',
          'Dismissing the resident\'s Friday visit as "silly" misses a fair point about public communication.',
          'One passage provides measured multi-metric results and the other offers anecdotes and guesses—their evidence is not equal.',
          null
        ],
        explain: 'Choice D recognizes why **Passage 1** wins on evidence quality while fairly acknowledging Passage 2\'s valid point about clearer signage and outreach.'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws, stimulus: P_ANALYZE_OPENING, contextInLesson: true,
        hint: 'Spot all three weaknesses in the opening quote: single story, dissimilar comparison, and dismissing data.',
        stem: 'Look back at the opening quote. Which explanation best identifies its two main evidence problems?',
        choices: [
          'It generalizes from one Friday visit plus an unlike construction crew, and dismisses the city\'s data without offering counter-numbers.',
          'It provides too many years of City Hall data and fails to quote the sandwich shop owner.',
          'It focuses too heavily on Water Billing star ratings instead of Permits wait times.',
          'It uses a formal academic tone rather than telling a relatable personal story.'
        ],
        answer: 0,
        coach: [
          null,
          'The opening quote cites zero City Hall data.',
          'The quote mentions neither Water Billing ratings nor Permits wait times.',
          'Formal tone is a strength in essay writing, not a flaw.'
        ],
        explain: 'The quote relies on **one anecdote**, compares **unlike jobs** (outdoor construction vs. desk clerks), and brushes aside numbers without showing any factual error.'
      },
      {
        type: 'mc', skill: sAnalyzeBalance,
        stimulus: P_CHILDCARE_BALANCED,
        hint: 'When both passages use real municipal numbers, check what makes a strong, committed thesis vs. fence-sitting.',
        stem: 'Because **both** passages in the evening childcare pair cite real pilot numbers, what is the smartest way to take a position in your essay?',
        choices: [
          'Write that both arguments are equally good and refuse to choose either side.',
          'Choose the passage whose metrics best withstand scrutiny on your main criteria (e.g., Passage 2\'s full-week capacity logs and citywide cost), while fairly evaluating both sides\' real data and hidden assumptions.',
          'Pretend Passage 1 cited zero numbers so Passage 2 looks automatically superior.',
          'Ignore both passages and argue from personal feelings about childcare.'
        ],
        answer: 1,
        coach: [
          'Sitting on the fence without choosing which argument is better supported caps Trait 1 at 1 point.',
          null,
          'Misrepresenting Passage 1\'s real numbers (74%, $310, 28%→16%) hurts your accuracy on Trait 1.',
          'Personal feelings ignore both passages.'
        ],
        explain: 'On a **closely balanced pair**, you still take a **clear stand**—explaining why one side\'s data outweighs the other\'s while honestly noting real evidence and gaps on both sides.'
      },
      {
        type: 'mc', skill: sAnalyzeBalance,
        stimulus: 'Passage 1 (QuickWatt Solar Co. Brochure): "Our residential battery trial cut 40 participating homeowners\' summer electric bills by 32%, proving every homeowner saves money with QuickWatt."\n\nPassage 2 (State Consumer Utility Office): "Across 900 solar-battery owners audited statewide over five years, average annual bill savings of $480 did not recover the $14,000 upfront loan cost within the 10-year battery warranty."',
        hint: 'Compare author credibility (company brochure vs. state consumer audit), sample size (40 vs. 900), and missing upfront cost.',
        stem: 'When weighing **author credibility and missing assumptions** here, which evaluation is strongest?',
        choices: [
          'Passage 1 is better supported because 32% sounds bigger than $480.',
          'Both arguments have identical credibility because both use numbers.',
          'Passage 2 is more credible because a state consumer audit of 900 households over five years weighs upfront $14,000 loan costs against savings, whereas a seller brochure omits system purchase price.',
          'Passage 1 proves battery warranties always last thirty years.'
        ],
        answer: 2,
        coach: [
          'A 32% summer bill drop omits the $14,000 system price—percentage alone hides net savings.',
          'A company selling batteries has a financial stake and left out purchase cost, unlike a five-year consumer audit.',
          null,
          'Passage 2 states a 10-year warranty, and Passage 1 never mentions warranty length.'
        ],
        explain: 'Checking **author stake** and **missing variables** shows why Passage 2\'s five-year 900-home audit outweighs a seller brochure that ignores upfront $14,000 loan costs.'
      }
    ],
    keyPoints: [
      'Rate evidence by how verifiable it is: trial metrics, surveys, and multi-site studies outweigh anecdotes and guesses.',
      'Name specific reasoning flaws in the weaker side: **"everyone knows"** generalizations, false comparisons, emotional attacks on motives, and brushing off numbers without proof.',
      'A balanced evaluation still notes fair concerns (like poor Friday-closure communication) while explaining why the better-supported side wins overall.',
      'On **closely balanced pairs**, check **author credibility/stake** and **unstated assumptions** on both sides, then commit decisively to the side whose core criteria and numbers hold up best.'
    ],
    quiz: [
      {
        type: 'mc', skill: sAnalyzeEvidence, followUp: true,
        stimulus: P_CLINIC_PAIR,
        hint: 'Look for specific patient counts, follow-up percentages, and cost comparisons.',
        stem: 'Which detail from **Passage A** provides the strongest evidence that the mobile health van is effective?',
        choices: [
          'The van travels to six rural towns across the county.',
          'Follow-up blood-pressure care rose from 31 percent to 68 percent at $46 per visit—under one-third of an ER visit\'s cost.',
          'Two nurses staff the van during each scheduled clinic day.',
          'The county health department hopes to keep operating the van next year.'
        ],
        answer: 1,
        coach: [
          'Visiting six towns describes where the van goes, not whether patient health improved.',
          null,
          'Staff size tells how the van runs, not its medical or financial impact.',
          'A department\'s hope is a goal, not evidence of effectiveness.'
        ],
        explain: 'Comparing **68% vs. 31%** follow-up care alongside **$46 per visit** (under one-third an ER cost) directly measures both health outcomes and cost efficiency.'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws, followUp: true,
        stimulus: P_CLINIC_PAIR,
        hint: 'Ask whether one relative\'s X-ray delay proves the mobile van should be cut.',
        stem: 'What logical flaw appears in **Passage B** when the board member mentions a sister waiting three weeks for an X-ray?',
        choices: [
          'It relies on an outside source from a national medical journal.',
          'It uses a single personal anecdote—and an X-ray wait that could stem from many hospital factors—to reject the van\'s documented screening results.',
          'It cites too many percentages about rural emergency rooms.',
          'It proves the mobile van never performs blood-pressure checks.'
        ],
        answer: 1,
        coach: [
          'No medical journal is cited in Passage B.',
          null,
          'Passage B contains no percentages at all.',
          'An X-ray wait at the main hospital says nothing about blood-pressure screenings on the van.'
        ],
        explain: 'One family member\'s X-ray delay is a **single anecdote** that neither addresses rural access 28 miles away nor disproves Passage A\'s 1,420 screenings and cost savings.'
      },
      {
        type: 'mc', skill: sAnalyzeCompare, followUp: true,
        stimulus: P_CLINIC_PAIR,
        hint: 'Compare Passage A\'s numbers against Passage B\'s claims about "medicine out of a truck" and "chasing trends."',
        stem: 'Overall, which passage in the mobile-clinic pair is **better supported**, and why?',
        choices: [
          'Passage B, because hospital board members always know more than county health staff.',
          'Passage B, because full hospitals offer X-rays and labs that mobile vans lack.',
          'Passage A, because it backs up its argument with patient volume, doubled follow-up care, and per-visit cost savings.',
          'Both passages are equally supported because one prioritizes rural screenings and the other prioritizes main hospital speed.'
        ],
        answer: 2,
        coach: [
          'A writer\'s title alone does not make an argument better supported when evidence is missing.',
          'Saying hospitals have X-rays doesn\'t disprove Passage A\'s preventive screening results or address rural distance.',
          null,
          'Passage A supplies quantified outcomes from 1,420 visits, while Passage B supplies emotional phrasing and one relative\'s story.'
        ],
        explain: '**Passage A** wins clearly on evidence quality: concrete volume (1,420 screenings), outcome improvement (31% → 68%), and lower cost ($46 vs. ER care).'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws,
        stimulus: P_CLINIC_PAIR,
        hint: 'Look at phrases like *"gleaming exam rooms"* and *"chasing trends on wheels"* in Passage B.',
        stem: 'Why does the phrase *"chasing trends on wheels"* weaken rather than strengthen Passage B\'s argument?',
        choices: [
          'It uses dismissive, emotional wording instead of presenting financial or health evidence against the van.',
          'It proves the author strongly supports expanding mobile healthcare.',
          'It provides exact county budget figures that contradict Passage A.',
          'It directly cites the 28-mile rural travel distance.'
        ],
        answer: 0,
        coach: [
          null,
          'Calling a program a "trend on wheels" mocks it rather than supporting it.',
          'No budget figures appear anywhere in Passage B.',
          'Passage B ignores the 28-mile travel barrier.'
        ],
        explain: 'Loaded phrases like **"chasing trends on wheels"** rely on emotion and name-calling rather than refuting Passage A\'s cost and follow-up numbers.'
      },
      {
        type: 'drag', skill: sAnalyzeEvidence,
        hint: 'Sort measurable trial/survey evidence into Strong Evidence and single stories/guesses into Weak Appeals.',
        stem: 'Sort each detail into **Strong, verifiable evidence** or **Weak appeal / gap**.',
        items: [
          'Survey of 87% of 112 participating employees',
          'A neighbor saying his construction crew gets tired',
          '19% drop in east-wing energy costs ($84,000)',
          'Assuming a nearby cafe "will surely lose customers"'
        ],
        targets: [
          { label: 'Strong, verifiable evidence', answer: [0, 2] },
          { label: 'Weak appeal / gap', answer: [1, 3] }
        ],
        explain: 'The 112-worker survey and the $84,000 energy savings are **verifiable trial data**, whereas a neighbor\'s comment and an unsupported guess about a cafe are **weak appeals**.'
      },
      {
        type: 'mc', skill: sAnalyzeCompare,
        hint: 'Look for the sentence that ties cited numbers directly to *why* the passage is stronger.',
        stem: 'Which sentence offers the **strongest** Trait 1 commentary on Passage A in the clinic debate?',
        choices: [
          'Passage A says there were 1,420 screenings and costs were $46 per visit.',
          'By pairing 1,420 completed screenings with a jump from 31% to 68% in follow-up care, Passage A proves the van both reaches rural residents and produces measurable health action.',
          'Passage A sounds very professional and uses lots of medical words.',
          'Passage A is much better because everybody knows rural towns need clinics.'
        ],
        answer: 1,
        coach: [
          'Repeating two statistics without explaining what they prove is plain summary.',
          null,
          'Complimenting tone or vocabulary without analyzing evidence falls short of Trait 1.',
          'Relying on "everybody knows" commits the same reasoning flaw as a weak op-ed.'
        ],
        explain: 'Choice B connects the data directly to the claim: high volume **plus** doubled follow-up care proves both reach and real health results.'
      },
      {
        type: 'mc', skill: sAnalyzeBalance, followUp: true,
        stimulus: P_CHILDCARE_BALANCED,
        hint: 'Ask what Passage 2 assumes about private home-based evening childcare providers and what cost offset it overlooks.',
        stem: 'Even when defending **Passage 2** as better supported on the Evening Childcare prompt, which genuine vulnerability in Passage 2 should a strong essay note?',
        choices: [
          'Passage 2 contains zero numbers or budget data.',
          'Passage 2 assumes licensed home-based overnight providers already exist to accept vouchers and omits Passage 1\'s $42,000 savings in emergency rental aid.',
          'Passage 2 proves community centers stay open past midnight.',
          'Passage 2 argues that daytime summer camps cost $19.40 per hour.'
        ],
        answer: 1,
        coach: [
          'Passage 2 includes rich figures ($1.42M, 61%, $19.40 vs. $11.20, 40%).',
          null,
          'Passage 2 states center hours are 5:30–9:00 p.m., missing shifts past 11:00 p.m.',
          '$19.40/hr was the Mon–Tue evening pilot cost, not daytime camp cost.'
        ],
        explain: 'Even strong passages on closely balanced prompts rely on assumptions—here, Passage 2 assumes **private evening providers are available for vouchers** and ignores **rental-aid reductions**.'
      },
      {
        type: 'mc', skill: sAnalyzeBalance,
        stimulus: '**Passage A (County Transit Planner):** "Expanding Bus Line 7 to run every 15 minutes cut commuter wait times by 45% across 4,200 daily riders, funded within existing transit reserves for year one."\n\n**Passage B (Independent Budget Watchdog):** "While year-one reserves covered the $1.1 million expansion, transit reserves expire in 14 months—leaving an unfunded annual gap unless fares rise 25% or suburban routes lose service."',
        hint: 'Look at what *both* passages prove and what key long-term vulnerability Passage B exposes.',
        stem: 'How should a writer weigh this closely balanced pair?',
        choices: [
          'Either admit Passage A proves strong rider benefit while warning about year-two funding—or defend Passage B for catching the 14-month reserve cliff that Passage A leaves unresolved.',
          'Claim Passage B made up the $1.1 million figure without evidence.',
          'Claim Passage A proves Bus Line 7 loses riders every week.',
          'Write only about your preference for driving cars.'
        ],
        answer: 0,
        coach: [
          null,
          'Nothing suggests Passage B invented the $1.1 million budget number.',
          'Passage A shows 4,200 daily riders and 45% shorter waits.',
          'Outside preferences do not evaluate either passage.'
        ],
        explain: 'Both sides share real data (immediate rider gains vs. a 14-month reserve cliff); choosing one side decisively while weighing **both short-term ridership and long-term funding** makes a high-scoring analysis.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sAnalyzeEvidence,
        hint: 'Compare specific multi-person measurements against single anecdotes.',
        stem: 'Which detail provides the strongest evidence in an essay passage?',
        choices: [
          'An email quote saying, "Everybody in my breakroom hates the new software."',
          'A 12-month log showing ticket resolution time fell from 48 hours to 19 hours across 900 requests.',
          'A writer\'s assurance that "common sense tells us the plan will backfire."',
          'A prediction that customers will probably complain next winter.'
        ],
        answer: 1,
        coach: [
          'A breakroom remark is unverified hearsay from a small group.',
          null,
          'Appealing to "common sense" asserts a claim without offering evidence.',
          'An unsupported prediction has no current proof behind it.'
        ],
        explain: 'A **12-month log across 900 requests** showing a measured drop from 48 to 19 hours is specific, verifiable evidence.'
      },
      {
        type: 'mc', skill: sAnalyzeEvidence,
        hint: 'Ask why citing another city or organization\'s results strengthens an argument.',
        stem: 'Why does a 41-government review help strengthen a local policy report?',
        choices: [
          'It proves that the local trial\'s results match a broader pattern rather than being a one-time fluke.',
          'It guarantees that every resident loves the policy.',
          'It makes the essay longer so you skip editing.',
          'It lets the writer ignore local budget numbers.'
        ],
        answer: 0,
        coach: [
          null,
          'No multi-city review proves universal public approval.',
          'Adding facts should strengthen reasoning, never skip editing.',
          'Outside reviews reinforce local trial metrics rather than replacing them.'
        ],
        explain: 'External multi-site studies show that positive local trial results are **consistent across multiple settings**, not an accident.'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws,
        hint: 'Identify the reasoning flaw when a writer attacks someone\'s character instead of their data.',
        stem: 'A passage argues: *"The union only wants new break rules so workers can slack off longer."* What flaw is the writer using?',
        choices: [
          'Statistical sampling',
          'Attacking motives (ad hominem) instead of addressing the evidence',
          'Cause-and-effect proof',
          'Expert testimony'
        ],
        answer: 1,
        coach: [
          'No data or sample appears in that sentence.',
          null,
          'Blaming laziness does not prove any safety or productivity outcome.',
          'No qualified expert is cited.'
        ],
        explain: 'Accusing an opponent of selfish motives without addressing safety or productivity data is an **ad hominem attack**.'
      },
      {
        type: 'mc', skill: sAnalyzeFlaws,
        hint: 'Check what makes an analogy weak between two different situations.',
        stem: 'When is comparing two workplaces a **false analogy**?',
        choices: [
          'When both workplaces track the exact same safety metric for a full year',
          'When key working conditions differ—such as comparing heavy outdoor construction fatigue to climate-controlled office hours—with no evidence the outcome transfers',
          'When both reports use percentages and dollar amounts',
          'When an independent auditor inspects both facilities'
        ],
        answer: 1,
        coach: [
          'Matching metrics across similar conditions is a fair comparison.',
          null,
          'Using consistent numbers strengthens comparisons.',
          'Independent audits improve reliability.'
        ],
        explain: 'Comparing unlike settings without showing that the same fatigue or errors happen in both is a **false analogy**.'
      },
      {
        type: 'mc', skill: sAnalyzeCompare,
        hint: 'Remember how to handle a small valid point inside an otherwise weak passage.',
        stem: 'Suppose Passage 1 has strong 12-month data, while Passage 2 relies on weak guesses yet raises one fair concern about poor public communication. How should you handle Passage 2\'s valid concern?',
        choices: [
          'Pretend the communication problem wasn\'t mentioned so Passage 1 looks perfect.',
          'Switch sides and argue Passage 2 is better supported overall.',
          'Acknowledge the fair communication concern briefly, then explain why Passage 1\'s comprehensive data still outweighs Passage 2\'s anecdotes.',
          'Write two full pages complaining about poor government communication.'
        ],
        answer: 2,
        coach: [
          'Ignoring a real gap looks one-sided.',
          'One narrow point does not outweigh a whole year of multi-metric evidence.',
          null,
          'Turning your essay into a complaint loses focus on analyzing both arguments.'
        ],
        explain: 'Conceding a minor point while proving why the overall evidence favors **Passage 1** shows mature, objective judgment.'
      },
      {
        type: 'mc', skill: sAnalyzeCompare,
        hint: 'Which statement judges *support quality* rather than personal agreement?',
        stem: 'Which sentence belongs in an objective comparison of two opposing passages?',
        choices: [
          '"Although I prefer in-person classes myself, Passage A proves online refreshers succeeded here through 96% completion and a 14% drop in dock incidents."',
          '"Online classes are obviously boring, so Passage B wins automatically."',
          '"Both authors have strong feelings, which makes both arguments equally reliable."',
          '"Because Passage A uses percentages, nothing in Passage A could possibly need improvement."'
        ],
        answer: 0,
        coach: [
          null,
          'Personal preference ("obviously boring") is not evidence analysis.',
          'Strong feelings do not make two arguments equally well supported.',
          'Even strong data essays can note minor questions or limits.'
        ],
        explain: 'Choice A separates personal taste from evidence quality and grounds the judgment directly in **Passage A\'s completion and incident metrics**.'
      },
      {
        type: 'mc', skill: sAnalyzeBalance,
        stimulus: '**Passage 1 (MedFit Supplement Makers):** "In our eight-week company survey of 60 buyers, 78% reported more afternoon energy after taking MedFit."\n\n**Passage 2 (University Nutrition Study):** "A blind two-year trial of 450 adults found MedFit performed no better than an ordinary multivitamin, and self-reported energy depended heavily on total sleep hours."',
        hint: 'Compare author credibility (seller vs. university blind trial), sample length (8 weeks vs. 2 years), and control comparison.',
        stem: 'Which factor gives **Passage 2** far higher credibility?',
        choices: [
          'Its two-year controlled study across 450 adults eliminates seller bias and tests MedFit against a real baseline.',
          'MedFit has a shorter name than University Nutrition Study.',
          'Self-reported energy surveys are always 100% accurate.',
          'Passage 1 used too many university doctors.'
        ],
        answer: 0,
        coach: [
          null,
          'Source name length has zero effect on evidence quality.',
          'Self-reported buyer surveys without a control group are weak compared with blind trials.',
          'Passage 1 was a company buyer survey, not a university trial.'
        ],
        explain: 'Independent **blind testing**, larger sample (**450 vs. 60**), longer duration (**2 years vs. 8 weeks**), and lack of seller profit bias make Passage 2 far more credible.'
      },
      {
        type: 'mc', skill: sAnalyzeBalance,
        hint: 'Remember the golden rule when *both* passages have solid data and small flaws.',
        stem: 'If you encounter a GED essay pair where **both** passages cite real statistics and credible reports, what should you do?',
        choices: [
          'Avoid taking a stand and conclude that both passages are equally well supported.',
          'Pick the side whose evidence directly proves its main claim with fewer risky assumptions, explain its data, and fairly evaluate both the strengths and vulnerabilities of the other passage.',
          'Invent extra statistics to tip the balance.',
          'Skip mentioning the passage you didn\'t pick.'
        ],
        answer: 1,
        coach: [
          'Refusing to pick which side is better supported leaves Trait 1 incomplete.',
          null,
          'Never invent outside facts or numbers.',
          'You must analyze *both* positions under the prompt.'
        ],
        explain: 'Even on **closely balanced pairs**, taking a **decisive position** while analyzing **both sides\' data and gaps** unlocks top Trait 1 marks.'
      }
    ]
  });

  /* ======================================================================
     Lesson 3: Planning Your Essay
     ====================================================================== */
  const P_PLAN_OPENING = `A test-taker spends 15 minutes reading the four-day-week passages and starts typing right away without an outline. Midway through paragraph 2, they realize they wrote mostly about energy savings twice, forgot to mention Passage 2 at all, and only have 10 minutes left.`;

  const sPlanClaim = 'Write a clear, passage-based claim';
  const sPlanEvidence = 'Select balanced evidence from both passages';
  const sPlanOutline = 'Build a five-minute essay outline';
  const sPlanMethod = 'Organize block vs. point-by-point outlines';

  L({
    id: 'r-essay-plan', guided: true,
    examples: {
      [sPlanClaim]: 'Writing a focused claim',
      [sPlanEvidence]: 'Choosing evidence for both sides',
      [sPlanOutline]: 'The five-minute outline template',
      [sPlanMethod]: 'Point-by-point vs. block organization'
    },
    objectives: [
      'Draft a one-sentence claim (thesis) stating which passage is better supported and why',
      'Select balanced, specific evidence from both passages—strengths on one side, gaps on the other',
      'Organize ideas in 5 to 8 minutes using a four-paragraph block outline or a criterion-based point-by-point outline'
    ],
    body: `
      **Quick check** before we start: if you only have 45 minutes total, is spending 5–8 minutes outlining on scratch paper a waste of time, or a time-saver?

      :::solution Check your answer
      A major time-saver. Five minutes of planning prevents repeating yourself, skipping the second passage, or freezing halfway through a paragraph.
      :::

      Look at what happened when a test-taker skipped planning on our four-day-week prompt:

      > ${P_PLAN_OPENING}

      :::solution Keep this in mind as we go
      Without a quick outline, writers repeat the same favorite fact ($84,000 savings), forget Passage 2 completely (hurting Trait 1), and run out of time for a conclusion (hurting Trait 2). We will fix this plan by the end of the lesson.
      :::

      As you watch, listen for the three pieces every 5-minute outline needs before you start drafting.

      {{video}}

      ## Writing a focused claim

      A **claim (thesis)** is a single clear sentence near the end of your introduction that states **which passage is better supported** and **the main reason why**. Writing this sentence first anchors every paragraph that follows so your essay never drifts into random summary.

      Why write your claim before picking paragraph details? Because once you know your central point, you can immediately cut any fact that doesn't support it.

      | Weak claim | Strong, focused claim | Why the strong claim works |
      |---|---|---|
      | *"Both passages have good points about the four-day work week."* | *"Passage 1 presents the better-supported argument because it relies on measurable trial data across cost, service, and staffing, whereas Passage 2 depends on a single anecdote and unsupported guesses."* | Takes a clear side, names the proof type (**trial data**), and previews the contrast (**anecdote and guesses**). |
      | *"I think city workers deserve a four-day week just like private workers."* | *(No personal opinion—stick to which passage proved its case better.)* | Keeps focus strictly on source evidence. |

      {{check:0}}

      ## Choosing evidence for both sides

      **Balanced evidence selection** means picking **2–3 specific facts** from the stronger passage and **2–3 specific weak points or claims** from the weaker passage before drafting. Mapping both sides on scratch paper guarantees you satisfy the prompt's rule to analyze **both positions**.

      Why pick 2–3 details per side instead of copying every single number? Because short quotes paired with *why* they matter score far higher than a crowded shopping list of facts.

      :::example Evidence picks for the City Hall prompt
      - **Passage 1 (Stronger side — pick 3 areas):**
        1. *Cost:* East-wing energy dropped **19% (~$84,000)**.
        2. *Service:* Longer hours (**7 a.m.–6 p.m.**), Permits wait **34 → 21 min**, Water Billing **2.9 → 3.8 stars**.
        3. *Staff & outside check:* Sick days **-23%**, turnover **15 → 4 of 112**, **87%** preferred it, plus **41-government** review.
      - **Passage 2 (Weaker side — pick 2–3 gaps + 1 fair concession):**
        1. *Anecdote:* Locked Friday door (shows an outreach gap, not failure of the full year).
        2. *Weak comparison & guess:* Construction neighbor + sandwich shop "will surely lose customers" (no data).
        3. *Dismissal & attack:* "Numbers can be made to say anything" + "three-day weekend" motive attack.
      :::

      {{check:1}}

      ## The five-minute outline template

      A **four-paragraph outline** gives your essay a predictable beginning, middle, and end without taking more than 5–8 minutes to jot down. Keeping the structure simple frees your mind to focus on clear explanations (Trait 1) and clean sentences (Trait 3) while typing.

      Why use a fixed four-paragraph frame on test day? Because every paragraph has one clear job—leaving zero time wasted wondering what to say next.

      :::example Fill-in 5-minute outline template (and worked City Hall model)
      **1. Introduction**
      - *Topic in 1–2 sentences:* Both passages debate switching city staff to four 10-hour days.
      - *Claim:* Passage 1 is better supported because it uses 12-month data and a multi-city study, while Passage 2 relies on an anecdote, assumptions, and attacks on motives.

      **2. Body Paragraph 1 — Why the stronger side works**
      - *Point:* Passage 1 backs cost, service, and staffing claims with trial metrics.
      - *Evidence + why it matters:* 19% ($84k) energy drop; Permits waits 34 → 21 min; turnover 15 → 4 + 41-gov study (proves broad, consistent results).

      **3. Body Paragraph 2 — Why the weaker side falls short**
      - *Point:* Passage 2 offers frustration and assumptions instead of counter-data.
      - *Evidence + why it fails:* One locked Friday (outreach flaw, not full-year proof); construction crew analogy + sandwich shop guess (unlike jobs, no numbers); "three-day weekend" attack (ignores 40 total hours).

      **4. Conclusion**
      - *Restate claim + fair takeaway:* City should notify residents clearly about Friday closures, yet Passage 1 remains far better supported by evidence.
      :::

      You can test out this exact 5-minute outline inside [Practice an essay](#/essay) before moving on to full drafting.

      {{check:2}}

      {{check:3}}

      ## Point-by-point vs. block organization

      **Block organization** puts all analysis of Passage 1 in one body paragraph and all analysis of Passage 2 in the next, whereas **point-by-point organization** arranges each body paragraph around one shared **criterion** (such as *Cost*, *Service Access*, or *Staff Retention*) and compares **both** passages inside each paragraph. Learning point-by-point organization gives you an extra edge on closely balanced pairs where both writers present numbers on the exact same issues.

      Why choose **point-by-point** when both passages argue over the same two or three criteria? Comparing Passage 1's cost figure directly against Passage 2's cost assumption in the same paragraph makes your Trait 1 evaluation crystal clear and avoids repeating topic setups.

      | Block outline (by passage) | Point-by-point outline (by criterion) |
      |---|---|
      | **Intro:** Topic + thesis | **Intro:** Topic + thesis |
      | **Body 1:** Passage 1's cost, service, & staffing data | **Body 1 (Cost & Budget):** Compare P1's $84,000 savings vs. P2's unproven sandwich-shop guess |
      | **Body 2:** Passage 2's locked-door story, analogy, & motive attack | **Body 2 (Service & Staffing):** Compare P1's shorter waits (34→21 min) & lower turnover vs. P2's locked-door anecdote & fatigue analogy |
      | **Conclusion:** Fair concession + restate thesis | **Conclusion:** Fair concession + restate thesis |

      :::example A point-by-point outline on Evening Childcare
      - **Intro:** Debate over Harbor City evening care; defend Passage 2 (or Passage 1) by weighing cost efficiency and shift coverage.
      - **Body 1 — Criterion: Cost & Resource Use:** Weigh Passage 1's $185k pilot & $42k rental-aid savings against Passage 2's $1.42M citywide projection and 61% Mon–Tue occupancy ($19.40/hr).
      - **Body 2 — Criterion: Worker Schedules & Access:** Weigh Passage 1's 74% parent shift gains and 28%→16% turnover drop against Passage 2's finding that 40% of shifts start before 6 a.m. or after 11 p.m. (while noting Passage 2's voucher supply assumption).
      - **Conclusion:** Synthesize which criterion carries stronger support overall.
      :::

      {{check:5}}

      {{check:6}}

      Now revisit the test-taker from the opening scenario and fix their pre-writing plan.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sPlanClaim,
        prediction: 'Look at the four thesis options below. Which one gives the clearest roadmap for a 2-point Trait 1 and Trait 2 essay?',
        predictionHint: 'Look for: (1) a clear choice of stronger passage, (2) why its evidence works, and (3) why the other passage falls short.',
        stimulus: `${P_CITY_P1_EXCERPT}\n\n${P_CITY_P2_EXCERPT}`,
        hint: 'Reject claims that sit on the fence, give personal opinions, or mention only one passage.',
        stem: 'Which thesis sentence is strongest for the four-day work week essay?',
        choices: [
          'The four-day work week affects taxpayers, city clerks, and downtown businesses in several ways.',
          'Passage 1 is better supported because it backs its claims with year-long cost, wait-time, and staffing data, whereas Passage 2 relies on one anecdote and unproven assumptions.',
          'I agree with Passage 2 because locking City Hall on Fridays hurts regular residents who work all week.',
          'Passage 1 is better supported because it includes statistics.'
        ],
        answer: 1,
        coach: [
          'This announces the topic without taking any stand on which passage is better supported.',
          null,
          'Starting with "I agree" leans on personal feeling and leaves out Passage 1\'s evidence.',
          'Saying "it includes statistics" is vague and omits Passage 2 completely.'
        ],
        explain: 'Choice B names the **better-supported passage (Passage 1)**, specifies **what kind of evidence makes it strong**, and previews **why Passage 2 falls short**.'
      },
      {
        type: 'mc', skill: sPlanEvidence,
        stimulus: P_CLINIC_PAIR,
        hint: 'Make sure the plan pairs concrete proof from Passage A with specific reasoning gaps from Passage B.',
        stem: 'When planning an essay on the mobile health van passages, which note pair gives the **best balanced evidence** for your body paragraphs?',
        choices: [
          'P1: 1,420 screenings & 31%→68% follow-up + $46/visit | P2: sister\'s X-ray story + "chasing trends on wheels" emotional attack (ignores rural 28-mile distance)',
          'P1: Two nurses drive a van | P2: Main hospital has X-rays and hardware stores exist',
          'P1: Copy the entire first paragraph | P2: Skip Passage B completely so the essay stays positive',
          'P1: Health care is expensive everywhere | P2: My aunt prefers going to a regular hospital'
        ],
        answer: 0,
        coach: [
          null,
          'Those background details miss the strongest outcome numbers in Passage A and the weak reasoning in Passage B.',
          'Skipping Passage B breaks the prompt requirement to analyze both positions.',
          'Outside comments about your aunt are not passage evidence.'
        ],
        explain: 'Choice A pulls **measurable health and cost figures** from Passage A and **specific evidence flaws** (anecdote + emotional wording) from Passage B.'
      },
      {
        type: 'drag', skill: sPlanOutline,
        hint: 'Match the four-paragraph template: Intro -> Stronger Evidence -> Weaker Side\'s Gaps -> Conclusion.',
        stem: 'Arrange these four outline blocks into the strongest logical order for your essay.',
        items: [
          'Intro: Introduce the debate and state that Passage 1 is better supported than Passage 2',
          'Body 1: Analyze Passage 1\'s cost savings ($84k), shorter wait times, and lower turnover',
          'Body 2: Contrast Passage 2\'s locked-door story, cafe guess, and motive attack',
          'Conclusion: Note the need for clearer outreach while reaffirming Passage 1\'s stronger evidence'
        ],
        targets: [
          { label: 'Paragraph 1', answer: [0] },
          { label: 'Paragraph 2', answer: [1] },
          { label: 'Paragraph 3', answer: [2] },
          { label: 'Paragraph 4', answer: [3] }
        ],
        explain: 'Putting the claim in Paragraph 1, the stronger side\'s data in Paragraph 2, the weaker side\'s gaps in Paragraph 3, and the synthesis in Paragraph 4 creates a crisp **Trait 2** progression.'
      },
      {
        type: 'mc', skill: sPlanOutline,
        hint: 'Look for what wastes time, drops half the prompt, or breaks logical paragraph flow.',
        stem: 'Review this student\'s quick outline for the mobile clinic prompt:\n\n- *Intro: Mention rural towns and say Passage A wins.*\n- *Body 1: List 1,420 screenings, 68% care, $46/visit.*\n- *Body 2: List 1,420 screenings again and say rural drivers hate driving 28 miles.*\n- *Conclusion: Thank the nurses.*\n\nWhat is the biggest planning mistake here?',
        choices: [
          'Body 1 includes too many numbers from Passage A.',
          'The plan takes 45 minutes just to list four bullets.',
          'Body 2 repeats Passage A instead of analyzing Passage B, and the conclusion drops the thesis.',
          'The intro should be placed at the very end of the essay.'
        ],
        answer: 2,
        coach: [
          'Three focused metrics in Body 1 are ideal—not too many.',
          'Four short bullets take only a couple of minutes to write.',
          null,
          'An introduction always opens the essay so readers know your claim up front.'
        ],
        explain: 'By repeating Passage A in Body 2 and omitting Passage B completely, the writer guarantees a weak Trait 1 score, while "thank the nurses" is not an analytical conclusion.'
      },
      {
        type: 'mc', skill: sPlanOutline, stimulus: P_PLAN_OPENING, contextInLesson: true,
        hint: 'Look back at what went wrong when the student skipped outlining: repeated energy savings, forgot Passage 2, ran short on time.',
        stem: 'Which 5-minute fix before typing would have prevented **all three** problems in the opening scenario?',
        choices: [
          'Type faster without stopping to reread sentences.',
          'Spend 5 minutes writing a 4-part outline assigning Passage 1 metrics to Body 1 and Passage 2\'s flaws to Body 2 before drafting.',
          'Write only one long paragraph about energy savings so there is no risk of repeating it in a second paragraph.',
          'Skip Passage 2 in the outline because Passage 1 has better numbers.'
        ],
        answer: 1,
        coach: [
          'Typing faster without a plan still leads to repeating facts and forgetting Passage 2.',
          null,
          'Writing only one long paragraph weakens Trait 2 organization and misses Passage 2.',
          'Skipping Passage 2 violates the prompt\'s requirement to analyze both positions.'
        ],
        explain: 'Jotting a **4-part outline** in 5 minutes assigns distinct jobs to Body 1 and Body 2 so nothing gets duplicated or omitted.'
      },
      {
        type: 'mc', skill: sPlanMethod,
        stimulus: P_CHILDCARE_BALANCED,
        hint: 'Notice how both passages cite data on cost AND worker schedule access.',
        stem: 'Which outline uses **point-by-point organization** to compare the Evening Childcare passages?',
        choices: [
          'Body 1 covers everything in Passage 1; Body 2 covers everything in Passage 2.',
          'Body 1 lists all statistics without naming either passage; Body 2 tells a personal story.',
          'Body 1 weighs both passages on **Cost & Attendance Efficiency**, and Body 2 weighs both passages on **Shift-Hour Access & Employer Support**.',
          'One single six-sentence paragraph covering only Passage 2.'
        ],
        answer: 2,
        coach: [
          'Covering Passage 1 completely in Body 1 and Passage 2 in Body 2 is *block* organization, not point-by-point.',
          'Dropping citations and adding personal stories breaks both Trait 1 and Trait 2.',
          null,
          'Writing one paragraph ignores Passage 1 and misses point-by-point comparison.'
        ],
        explain: 'Organizing Body 1 and Body 2 around shared **criteria** (*Cost/Efficiency* and *Shift Access*) while comparing **both** passages inside each paragraph is **point-by-point organization**.'
      },
      {
        type: 'mc', skill: sPlanMethod,
        hint: 'Ask what happens if a writer switches back and forth between Passage 1 and Passage 2 randomly inside a paragraph without clear shared criteria.',
        stem: 'A learner tried point-by-point organization but put Passage 1\'s energy savings in sentence 1, Passage 2\'s sandwich-shop guess in sentence 2, Passage 1\'s sick-day drop in sentence 3, and Passage 2\'s locked Friday door in sentence 4. Why did this paragraph break down?',
        choices: [
          'Point-by-point outlines can never use numbers from Passage 1.',
          'The paragraph jumped between unrelated topics (energy, sandwich shops, sick days, locked doors) instead of pairing both passages on one shared criterion per paragraph.',
          'You should never mention Passage 1 and Passage 2 in the same essay.',
          'Energy savings and sick days must always appear in the conclusion.'
        ],
        answer: 1,
        coach: [
          'Point-by-point essays use exact numbers freely whenever they test the same criterion.',
          null,
          'Both passages must appear in every strong essay.',
          'Body paragraphs—not the conclusion—hold the detailed evidence.'
        ],
        explain: 'Point-by-point writing works only when each body paragraph focuses on **one shared criterion** (such as comparing *only* Cost across P1 and P2 in Body 1, and *only* Service/Access across P1 and P2 in Body 2).'
      }
    ],
    keyPoints: [
      'A strong **claim (thesis)** clearly states which passage is better supported and contrasts both sides\' evidence.',
      'Select **2–3 specific facts** from the stronger side and **2–3 specific reasoning gaps** from the weaker side before typing.',
      'Use a **5–8 minute outline**: choose either **block organization** (Body 1 = stronger side, Body 2 = weaker side) or **point-by-point organization** (comparing both passages criterion by criterion).'
    ],
    quiz: [
      {
        type: 'mc', skill: sPlanClaim, followUp: true,
        stimulus: P_TRAINING_PAIR,
        hint: 'Choose the thesis that takes a clear stand on Passage A vs. Passage B based on evidence.',
        stem: 'Which thesis statement best fits an essay comparing the safety-training passages?',
        choices: [
          'Midstate Logistics uses both online modules and live instructors to train its forklift crews.',
          'Passage A is better supported because it cites 96% completion, higher quiz scores, and fewer incidents across four warehouses, whereas Passage B relies on assumptions and one unrelated parking story.',
          'In-person safety classes are always better because workers prefer hearing stories from real trainers.',
          'Online training is cheap, fast, and convenient for every company in America.'
        ],
        answer: 1,
        coach: [
          'This merely describes the topic without judging which argument has stronger support.',
          null,
          'Echoing Passage B\'s broad claim without proof misses Passage A\'s data.',
          'Overstating "every company in America" goes well beyond the two passages.'
        ],
        explain: 'Choice B explicitly compares **Passage A\'s quantified outcomes** against **Passage B\'s assumptions and single story**.'
      },
      {
        type: 'mc', skill: sPlanEvidence, followUp: true,
        stimulus: P_TRAINING_PAIR,
        hint: 'Ask which detail from Passage B fails to prove that online modules reduce safety.',
        stem: 'Which flaw from **Passage B** should you put in your Body 2 outline to show why its evidence is weak?',
        choices: [
          'It cites a 14 percent drop in dock incidents.',
          'It assumes "nobody actually reads a screen" and uses one worker asking where to park as proof that online safety training fails.',
          'It shows night-shift crews finished modules in two weeks.',
          'It analyzes quiz scores across all four warehouses.'
        ],
        answer: 1,
        coach: [
          'The 14% drop in dock incidents comes from Passage A, not Passage B.',
          null,
          'The two-week completion stat is from Passage A.',
          'Quiz scores come from Passage A.'
        ],
        explain: 'Passage B leaps from **"nobody actually reads a screen"** and one parking question to blaming online safety training—without safety or quiz data.'
      },
      {
        type: 'mc', skill: sPlanOutline, followUp: true,
        stimulus: P_TRAINING_PAIR,
        hint: 'Think of the cleanest way to avoid mixing ideas from Passage A and Passage B together.',
        stem: 'What is the clearest way to organize your two body paragraphs for the safety-training passages?',
        choices: [
          'Dedicate Body 1 to analyzing Passage A\'s completion, quiz, and safety metrics, and Body 2 to analyzing Passage B\'s sweeping claim and unrelated parking anecdote.',
          'Put half of Passage A and half of Passage B into every sentence.',
          'Write three body paragraphs about your own forklift license and one short sentence at the end about Passage A.',
          'Discuss Passage B\'s parking story in the intro, repeat it in Body 1, and skip Passage A\'s incident drop.'
        ],
        answer: 0,
        coach: [
          null,
          'Blending halves of both passages inside single sentences makes comparisons muddled.',
          'Outside job experience does not answer the prompt.',
          'Repeating one minor story while skipping Passage A\'s safety drop weakens both Trait 1 and Trait 2.'
        ],
        explain: 'Assigning **one body paragraph per side** keeps evidence clear, prevents repetition, and creates natural contrast transitions (Trait 2).'
      },
      {
        type: 'mc', skill: sPlanClaim,
        stimulus: P_TRANSIT_PAIR,
        hint: 'Check what a concluding point should do without introducing brand-new outside claims.',
        stem: 'Which sentence works best as the closing line of a **conclusion** for the overnight transit-pass essay?',
        choices: [
          'Also, the city should build two new train lines next summer.',
          'Ultimately, while taxpayer fairness deserves clear budgeting, Passage A proves the transit pilot worked through rising ridership, lower per-trip costs, and fewer late arrivals.',
          'In conclusion, Passage B is angry and wrong about everything.',
          'Let me tell you about the time my bus was twenty minutes late.'
        ],
        answer: 1,
        coach: [
          'Building train lines introduces a brand-new outside proposal.',
          null,
          'Calling a writer "angry and wrong about everything" sounds informal and skips the evidence.',
          'Personal bus stories have no place in a conclusion.'
        ],
        explain: 'A strong conclusion briefly notes the opposing concern, then **restates why Passage A\'s concrete outcomes carry the stronger argument**.'
      },
      {
        type: 'mc', skill: sPlanEvidence,
        hint: 'Compare quoting wisely vs. copying huge blocks of passage text.',
        stem: 'How should you plan to use quotes inside your body paragraphs?',
        choices: [
          'Copy three or four full sentences from each passage into every paragraph so your word count looks high.',
          'Use brief, targeted phrases or exact figures (such as *"cut empty-seat costs from $6.80 to $4.10"*) followed by your own explanation.',
          'Avoid referencing any exact numbers or words from the passages.',
          'Rewrite Passage 1 word-for-word from memory.'
        ],
        answer: 1,
        coach: [
          'Over-quoting shows copying, not analysis, and lowers Trait 1.',
          null,
          'Specific figures from the passages are vital proof under Trait 1.',
          'Copying verbatim fails to show development or analytical commentary.'
        ],
        explain: 'Short, accurate quotes and numbers paired with **your explanation of why they matter** earn top marks on both Trait 1 and Trait 2.'
      },
      {
        type: 'mc', skill: sPlanOutline,
        hint: 'Why spend 5–8 minutes outlining even when the timer feels short?',
        stem: 'Suppose you spend 6 minutes writing a quick outline before typing. Which outcome is **most likely**?',
        choices: [
          'You run out of ideas in paragraph 1 because you already planned them.',
          'Your paragraphs follow a logical order, cover both passages evenly, and leave time for a 5-minute edit.',
          'Scorers deduct points if you look at scratch paper.',
          'You will be forced to stay under 100 words total.'
        ],
        answer: 1,
        coach: [
          'Outlining unlocks ideas faster when typing because decisions are already made.',
          null,
          'Scorers never see your scratch paper; they only grade the finished essay.',
          'An outline helps you expand each point cleanly to 300–500 words.'
        ],
        explain: 'A 5–8 minute plan locks in balanced coverage of both passages (Trait 1) and clean structure (Trait 2), saving time overall.'
      },
      {
        type: 'mc', skill: sPlanMethod, followUp: true,
        stimulus: P_CHILDCARE_BALANCED,
        hint: 'When both passages cite concrete numbers on cost and schedule coverage, look for how a point-by-point paragraph pairs matching evidence.',
        stem: 'In a **point-by-point** essay on Evening Childcare, which two details belong together inside the **Schedule & Shift Access** body paragraph?',
        choices: [
          'Passage 1\'s 74% parent shift/training gains paired against Passage 2\'s data that 40% of shifts start before 6:00 a.m. or after 11:00 p.m.',
          'Passage 1\'s $185,000 pilot budget paired against Passage 2\'s 4% summer camp cut.',
          'Passage 1\'s 140 served children paired against Passage 2\'s $19.40 hourly cost.',
          'Only Passage 1\'s $42,000 rental-aid drop with zero mention of Passage 2.'
        ],
        answer: 0,
        coach: [
          null,
          '$185,000 and the 4% summer camp cut belong in the *Cost & Budget* paragraph.',
          '$19.40/hr measures cost efficiency rather than shift-hour access.',
          'Point-by-point paragraphs compare *both* passages on the shared criterion.'
        ],
        explain: 'Pairing **74% evening shift/class gains** (Passage 1) with **40% of shifts outside 5:30–9:00 p.m.** (Passage 2) puts both sides directly in conversation on **Schedule & Shift Access**.'
      },
      {
        type: 'drag', skill: sPlanMethod,
        stimulus: `${P_CITY_P1_EXCERPT}\n\n${P_CITY_P2_EXCERPT}`,
        hint: 'Group City Hall evidence by the shared criterion each detail addresses: Cost/Business Impact vs. Service/Staffing.',
        stem: 'You are building a **point-by-point** outline for the City Hall essay. Drag each piece of evidence into the matching criterion box.',
        items: [
          'P1: Energy & heating dropped 19% ($84,000 saved)',
          'P2: Sandwich shop "will surely lose customers" (no sales data)',
          'P1: Permits waits fell 34 → 21 min & Water Billing rose to 3.8 stars',
          'P2: One locked Friday door (outreach gap, not full-year service)'
        ],
        targets: [
          { label: 'Body 1: Cost & Economic Impact', answer: [0, 1] },
          { label: 'Body 2: Resident Service & Access', answer: [2, 3] }
        ],
        explain: 'In a **point-by-point** outline, **Body 1 (Cost)** pairs P1\'s $84,000 energy savings with P2\'s unproven cafe claim, while **Body 2 (Service)** pairs P1\'s shorter waits/higher ratings with P2\'s single locked-door story.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPlanClaim,
        hint: 'Check what two elements belong in every Extended Response thesis statement.',
        stem: 'What must your **thesis statement** clearly state near the end of your introduction?',
        choices: [
          'Which passage is better supported and the core reason why, based on evidence',
          'Whether you personally like the topic and how many pages the prompt was',
          'Every single statistic from Passage 1 in a long list',
          'A polite greeting to the test grader'
        ],
        answer: 0,
        coach: [
          null,
          'Personal likes and prompt length do not belong in a thesis.',
          'Save detailed statistics for your body paragraphs; keep the thesis concise.',
          'Formal essays never include greetings to the grader.'
        ],
        explain: 'Your thesis names **which argument is better supported** and previews **why** its evidence outweighs the other side.'
      },
      {
        type: 'mc', skill: sPlanClaim,
        hint: 'Spot which sentence avoids sitting on the fence.',
        stem: 'Which sentence is a strong, decisive claim rather than a fence-sitting summary?',
        choices: [
          'Both authors offer different perspectives on workplace schedules.',
          'Passage 1\'s year-long trial metrics make a far stronger case than Passage 2\'s isolated anecdote and unverified predictions.',
          'Many cities have tested four-day schedules with mixed reactions.',
          'This essay will examine Passage 1 and Passage 2.'
        ],
        answer: 1,
        coach: [
          'Saying both offer different perspectives avoids choosing a stronger side.',
          null,
          'Giving general background does not evaluate the two passages.',
          'Announcements like "This essay will examine..." state no claim.'
        ],
        explain: 'Choice B chooses a clear winner (**Passage 1**) and contrasts the **quality of support** on both sides.'
      },
      {
        type: 'mc', skill: sPlanEvidence,
        hint: 'Think about balance across both texts.',
        stem: 'Why should your scratch-pad outline include notes from **both** passages before you start drafting?',
        choices: [
          'Because the prompt requires analyzing both positions—ignoring the weaker side lowers Trait 1.',
          'Because you need to agree equally with both passages.',
          'Because you are graded only on how many times you cite Passage 2.',
          'Because Passage 1 always lacks evidence without Passage 2.'
        ],
        answer: 0,
        coach: [
          null,
          'You must choose one better-supported side, not agree equally with both.',
          'Both passages matter—neither is graded in isolation.',
          'Passage 1 often has plenty of data, yet you still must analyze why Passage 2 falls short.'
        ],
        explain: 'Planning specific evidence from **both** sides ensures you prove why one argument succeeds **and** why the other fails.'
      },
      {
        type: 'mc', skill: sPlanEvidence,
        hint: 'Choose specific, testable numbers/flaws over vague summaries.',
        stem: 'Which scratch-pad note is most useful when outlining Body Paragraph 2 (the weaker passage)?',
        choices: [
          '"Passage 2 is bad and boring."',
          '"Passage 2 assumes downtown cafes lose sales without data + calls workers lazy (motive attack)."',
          '"Copy paragraph 4 from Passage 2."',
          '"Say both writers need to compromise."'
        ],
        answer: 1,
        coach: [
          'Calling a passage "bad and boring" gives no analytical point.',
          null,
          'Copying a paragraph verbatim is summary, not analysis.',
          'Calling for compromise dodges choosing which passage is better supported.'
        ],
        explain: 'Identifying **exact flaws** (unproven sales guess + motive attack) gives you ready-made analytical points when drafting Body 2.'
      },
      {
        type: 'mc', skill: sPlanOutline,
        hint: 'Compare an organized four-paragraph frame against unplanned drafting.',
        stem: 'In a standard four-paragraph outline, what is the main job of **Paragraph 3 (Body 2)**?',
        choices: [
          'Introduce the topic for the first time',
          'Analyze the weaker passage\'s evidence and explain where its reasoning falls short',
          'Restate your conclusion and thank the reader',
          'Repeat the exact same numbers already covered in Paragraph 2'
        ],
        answer: 1,
        coach: [
          'Introducing the topic belongs in Paragraph 1.',
          null,
          'Summarizing your final takeaway belongs in Paragraph 4.',
          'Repeating Paragraph 2 stalls development and hurts Trait 2.'
        ],
        explain: 'In the four-paragraph plan, Paragraph 2 examines the **stronger argument** and Paragraph 3 analyzes the **weaker argument\'s limitations**.'
      },
      {
        type: 'mc', skill: sPlanOutline,
        hint: 'Keep outlining fast so writing and editing still get full time.',
        stem: 'If your scratch-pad outline starts turning into full sentences for every detail, what should you do?',
        choices: [
          'Keep writing every word on scratch paper for 20 minutes.',
          'Switch to short keywords and numbers (3–5 words per bullet) and start typing your introduction.',
          'Throw away the outline and write without any structure.',
          'Skip the conclusion to make up lost time.'
        ],
        answer: 1,
        coach: [
          'Writing full drafts twice wastes half your 45 minutes.',
          null,
          'Abandoning structure risks drifting off-topic.',
          'Keep the outline brief so you still have time for a complete conclusion.'
        ],
        explain: 'Use **short keywords and numbers** on scratch paper so outlining wraps up in 5–8 minutes.'
      },
      {
        type: 'mc', skill: sPlanMethod,
        hint: 'Compare when block structure vs. point-by-point structure works best.',
        stem: 'When is **point-by-point organization** especially effective on the GED Extended Response?',
        choices: [
          'When both passages directly debate the exact same 2–3 criteria (such as cost, safety, and access) with specific claims on each side',
          'When you want to avoid mentioning Passage 2 anywhere in your body paragraphs',
          'When you only have time to write two sentences total',
          'When the prompt has only one passage instead of two'
        ],
        answer: 0,
        coach: [
          null,
          'Point-by-point compares *both* passages inside every body paragraph.',
          'Full point-by-point essays still use 4–5 well-developed paragraphs.',
          'GED Extended Response prompts always include two passages.'
        ],
        explain: 'Whenever both passages weigh in on the **same shared criteria**, **point-by-point** organization lets you test Passage 1 and Passage 2 head-to-head on each point.'
      },
      {
        type: 'mc', skill: sPlanMethod,
        hint: 'Distinguish block organization from point-by-point organization.',
        stem: 'Which sentence describes **block organization** rather than point-by-point organization?',
        choices: [
          'Body Paragraph 1 analyzes all key evidence from Passage 1, and Body Paragraph 2 analyzes all key flaws and evidence from Passage 2.',
          'Every body paragraph alternates back and forth between Passage 1 and Passage 2 on one shared topic like Cost or Safety.',
          'The conclusion introduces brand-new statistics from outside the test.',
          'There are no body paragraphs between the introduction and conclusion.'
        ],
        answer: 0,
        coach: [
          null,
          'Alternating within each body paragraph by shared criterion describes *point-by-point* organization.',
          'Never introduce outside statistics in the conclusion under either method.',
          'Both block and point-by-point essays rely on well-developed body paragraphs.'
        ],
        explain: '**Block organization** devotes one full body block to Passage 1 and the next block to Passage 2, whereas **point-by-point** compares both passages criterion by criterion.'
      }
    ]
  });

  /* ======================================================================
     Lesson 4: Writing Your Essay
     ====================================================================== */
  const P_WRITE_OPENING = `A student drafts this body paragraph on the four-day work week:
*"Passage 1 has good facts. It says electricity and heating fell by 19 percent, Permits wait times went from 34 to 21 minutes, Water Billing got 3.8 stars, and sick days fell 23 percent. So Passage 1 is right."*`;

  const sWriteIntroConcl = 'Draft a clear introduction and conclusion';
  const sWriteBody = 'Build analytical body paragraphs with evidence';
  const sWriteFlow = 'Connect ideas with transitions and formal tone';
  const sWriteCite = 'Quote, paraphrase, and cite sources accurately';
  const sWriteStyle = 'Use active voice and sentence combining';

  L({
    id: 'r-essay-write', guided: true,
    examples: {
      [sWriteIntroConcl]: 'Writing the introduction and conclusion',
      [sWriteBody]: 'Building strong body paragraphs',
      [sWriteFlow]: 'Using transitions and formal tone',
      [sWriteCite]: 'Quoting, paraphrasing, and citing sources',
      [sWriteStyle]: 'Active voice and sentence combining'
    },
    objectives: [
      'Draft a crisp 2–3 sentence introduction with a clear thesis and a matching conclusion',
      'Turn outlined facts into complete **Claim + Evidence + Explanation** body paragraphs',
      'Use transition phrases and formal, objective tone to guide the reader smoothly',
      'Paraphrase accurately, weave short direct quotes with passage/paragraph citations, and avoid plagiarism',
      'Use active voice and sentence combining for clearer, stronger essay prose'
    ],
    body: `
      **Quick check** before we start: if a body paragraph lists four real statistics from Passage 1 and ends with *"So Passage 1 is right,"* what essential step is missing?

      :::solution Check your answer
      It never explains **why** those numbers prove the argument! Listing facts without commentary leaves the paragraph as summary instead of 2-point Trait 1 analysis.
      :::

      Look closely at this rough draft paragraph from our four-day-week debate—the numbers are accurate, yet something keeps it stuck at a mid-level score:

      > ${P_WRITE_OPENING}

      :::solution Keep this in mind as we go
      The writer lists four numbers cleanly, but never connects them to **cost, service, and worker health**, or explains why 12-month data outweighs guesses. We will upgrade this exact paragraph by the end of the lesson.
      :::

      As you watch, listen for the three-part body paragraph formula (**Topic sentence → Evidence → Explanation**) and how transitions tie paragraphs together.

      {{video}}

      ## Writing the introduction and conclusion

      An **introduction** sets up the two-sided issue in 1–2 neutral sentences and ends with your thesis, while a **conclusion** briefly acknowledges any fair opposing point and restates why the stronger evidence wins. Keeping both short and focused (3–4 sentences each) leaves plenty of time for detailed body paragraphs.

      Why keep your introduction and conclusion concise? Because your Trait 1 points are won inside your body paragraphs—don't burn ten minutes writing an elaborate hook.

      :::example Fill-in templates for your introduction and conclusion
      **Introduction template:**
      > The debate over **[topic]** centers on whether **[main question]**. While **[Author/Passage 2]** argues that **[opposing concern]**, **[Author/Passage 1]** presents the better-supported position because **[main evidence strength]**, whereas **[Passage 2]** relies primarily on **[main evidence weakness]**.

      **Conclusion template:**
      > Ultimately, **[Passage 2's valid concern, if any]** deserves attention, yet **[Passage 1]** builds the stronger case overall. By grounding its claim in **[types of proof]** rather than **[types of weak appeals]**, **[Passage 1]** offers more reliable evidence for **[decision/conclusion]**.
      :::

      {{check:0}}

      ## Building strong body paragraphs

      A **strong body paragraph** pairs specific quotes or figures from the passage with clear commentary explaining **how** that evidence supports the claim (or **where** a weaker argument fails). Adding that *why/how* commentary is what separates a 2-point Trait 1 response from a 1-point summary.

      Why does a weak vs. strong paragraph side-by-side comparison help most before drafting? Because you can immediately hear the difference between repeating a passage and analyzing it.

      :::example Weak vs. strong body paragraph (with scoring comments)
      **Weak sample paragraph (1/2 on Traits 1–2):**
      > Passage 1 is good because it says the city closed on Fridays and saved 19 percent on heat and light, which is $84,000. Also, wait times dropped to 21 minutes and 87 percent of workers liked it. In my opinion, saving money is always smart, so Passage 1 wins.
      *Why it falls short:* Jumps straight from fact to fact with casual phrasing (*"is good"*, *"In my opinion"*), gives no explanation of *why* those three metrics prove success together, and omits the 41-government check.

      **Strong sample paragraph (2/2 on Traits 1–2):**
      > The strongest feature of Passage 1 is its multi-layered evidence from an actual year-long trial. Rather than guessing at outcomes, the report documents measurable savings—19 percent lower energy costs, or about $84,000—alongside better service, including shorter Permits wait times (from 34 to 21 minutes) and higher Water Billing ratings (2.9 to 3.8 stars). Crucially, these gains did not burn out employees: sick days dropped 23 percent and turnover fell from 15 departures to just 4 out of 112 staff. Finally, citing a 2023 review of 41 local governments shows these results reflect a broader pattern rather than a lucky fluke.
      *Why it earns top marks:* Opens with a clear focus, groups evidence logically (cost, service, staff, outside check), keeps formal tone, and explains **what the data proves together**.
      :::

      {{check:1}}

      {{check:2}}

      ## Using transitions and formal tone

      **Transitions** are signal words and phrases (*by contrast, furthermore, however, for example*) that show how sentences and paragraphs relate, while **formal tone** avoids slang, first-person filler (*"I think"*), and emotional exaggerations. Clear transitions plus formal phrasing directly lift **Trait 2 (Development and organization)** and **Trait 3 (Clarity)**.

      Why do transitions matter so much when switching from Passage 1 to Passage 2? Because without a contrast marker like *by contrast* or *conversely*, your essay feels like two disconnected reports taped together.

      | Job | Useful transition phrases |
      |---|---|
      | **Adding support** | *Furthermore, In addition, Moreover, Crucially* |
      | **Showing contrast (moving to weaker side)** | *By contrast, However, On the other hand, Yet* |
      | **Introducing evidence** | *For example, Specifically, According to the report, As the data shows* |
      | **Explaining why it matters** | *This demonstrates that, Consequently, Rather than proving..., This falls short because...* |
      | **Concluding** | *Ultimately, In conclusion, Taken together* |

      **Sentence variety and active verbs (Trait 3).** Mix crisp short sentences with longer explanations, and replace weak fillers like *"There are numbers in Passage 1 that show..."* with direct active verbs like *"The report documents..."* or *"Passage 2 assumes..."* to keep your writing clear and engaging.

      > [!strategy] Try writing one complete draft in the sandbox
      > After checking your skills below, open [Practice an essay](#/essay) and try turning our four-day-week outline into a timed 300–500 word draft—then compare yours against the high-scoring model!

      {{check:3}}

      ## Quoting, paraphrasing, and citing sources

      A **direct quotation** uses an author's exact words inside quotation marks ("..."), a **paraphrase** puts the passage's idea into **your own words and sentence structure** while crediting the source, and **plagiarism** means copying passage phrases without quotation marks or credit. Remembering that **you cannot copy-paste from GED passages** makes crisp paraphrasing and short 3–8 word quotes your fastest, highest-scoring habits.

      Why avoid copying long sentences or swapping just one or two words (*patchwriting*)? Scorers look for *your* analysis—paraphrasing in fresh words while naming the passage and paragraph (*"In Passage 1, paragraph 2..."*) proves you understand the evidence and prevents plagiarism flags.

      | Approach | Example using Passage 1 | Score impact |
      |---|---|---|
      | **Copied / plagiarized** | *City Hall's east wing closed on Fridays, and electricity and heating costs for that wing fell by 19 percent.* (no quotes, nearly word-for-word) | **Hurts Trait 1:** looks copied instead of analyzed |
      | **Accurate paraphrase + citation** | *In Passage 1 (paragraph 2), closing the east wing on Fridays cut utility bills by 19 percent, saving roughly $84,000 over twelve months.* | **Strong:** fresh phrasing + clear source reference |
      | **Short woven quote** | *As the Budget Office reports in Passage 1, the compressed schedule "is not a perk," having cut sick leave by 23 percent.* | **Strong:** brief exact words inside your own sentence |

      {{check:5}}

      ## Active voice and sentence combining

      In **active voice**, the subject performs the verb (*"Passage 1 documents a 19% drop"*), whereas **passive voice** hides the actor (*"A 19% drop was documented"*); **sentence combining** joins short, choppy sentences with connectors like *because*, *although*, or *while* to show how ideas relate. Using active verbs and combined sentences directly strengthens **Trait 2 (flow)** and **Trait 3 (varied, clear sentences)**.

      Why trim passive phrasing and choppy three-word sentences? Active verbs sound confident and direct, and combining related facts lets you pair evidence with its reasoning inside one smooth sentence.

      :::example Upgrading passive and choppy sentences
      **Before (passive and choppy):** *Wait times were measured by the Permits office. They dropped from 34 minutes to 21 minutes. Passage 2 ignores this. It blames tired workers.*
      
      **After (active and combined):** *Although Passage 2 claims ten-hour shifts cause errors, the Permits office measured an actual drop in wait times from 34 minutes to 21 minutes.*
      :::

      {{check:6}}

      Now return to the rough paragraph from the opening and turn its plain list of numbers into true analysis.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sWriteIntroConcl,
        hint: 'Look for neutral setup + clear position on better-supported passage + formal tone.',
        stem: 'Which opening **introduction** best sets up an essay on the City Hall four-day work week?',
        choices: [
          'I am going to write my essay about City Hall closing on Fridays. Both writers disagree a lot about whether that is fair.',
          'The debate over a four-day municipal schedule weighs measured outcomes against personal frustration. Although Passage 2 raises an understandable concern about access, Passage 1 is better supported because it rests on twelve months of cost, service, and staffing data rather than an isolated anecdote and guesswork.',
          'Passage 1 saved $84,000, wait times dropped from 34 to 21 minutes, Water Billing hit 3.8 stars, and sick days dropped 23 percent. Passage 2\'s author got locked out.',
          'In today\'s fast-paced modern world since the dawn of time, city workers have always worked five days a week until now.'
        ],
        answer: 1,
        coach: [
          '"I am going to write" is informal filler, and the intro states no claim on which passage has better proof.',
          null,
          'Dumping every body-paragraph statistic into the intro leaves nothing fresh for Body 1 and lacks a clear thesis.',
          'Sweeping "since the dawn of time" clichés waste time and never state a claim about the two passages.'
        ],
        explain: 'Choice B introduces the issue crisply in one sentence, acknowledges Passage 2\'s concern, and ends with a specific **evidence-based thesis**.'
      },
      {
        type: 'mc', skill: sWriteBody,
        stimulus: P_CITY_P2_EXCERPT,
        hint: 'Look for the sentence that explains *why* the cited quote fails as solid proof.',
        stem: 'Read this draft sentence about Passage 2:\n\n*The resident writes that "the sandwich shop across the street will surely lose customers."*\n\nWhich follow-up sentence adds the strongest **Trait 1 analysis**?',
        choices: [
          'Sandwich shops sell lunch to office workers every weekday.',
          'Passage 2 also mentions a neighbor who works in construction.',
          'However, the writer offers no revenue figures or customer counts to confirm that Friday closures hurt nearby businesses, leaving this claim as pure speculation.',
          'Therefore, the city should pay the sandwich shop owner $84,000 right away.'
        ],
        answer: 2,
        coach: [
          'General facts about sandwich shops do not evaluate whether Passage 2 proved its claim.',
          'Jumping to the neighbor leaves the sandwich-shop claim unanalyzed.',
          null,
          'Inventing an outside payout ignores the task of evaluating the writer\'s evidence.'
        ],
        explain: 'Choice C pinpoints the exact gap: **"will surely lose"** is an assumption backed by **zero sales or customer data**.'
      },
      {
        type: 'mc', skill: sWriteBody,
        hint: 'Spot informal language, vague claims ("pretty good"), and missing explanation.',
        stem: 'Why would this paragraph score poorly on **Trait 1 and Trait 2**?\n\n*"Passage A is pretty good because it says 96 percent of workers finished online safety modules. Also, quiz scores were 91 percent. That is really cool and shows nobody likes boring live classes anyway."*',
        choices: [
          'It uses casual phrasing ("pretty good", "really cool"), overstates the data ("nobody likes boring live classes"), and ignores Passage B.',
          'It uses too many transition words like *furthermore* and *conversely*.',
          'It cites 96 percent completion, which is wrong to mention in Body 1.',
          'It is missing a personal story about taking an online test.'
        ],
        answer: 0,
        coach: [
          null,
          'No analytical transitions appear anywhere in that sample.',
          'Citing 96% completion is strong evidence—the problem is how casually and loosely it is explained.',
          'Personal stories hurt Trait 1 rather than helping.'
        ],
        explain: 'Formal essays avoid casual fillers (*"pretty good"*, *"really cool"*), never stretch data into unsupported extremes (*"nobody likes"*), and explain *why* 96% completion + 91% quiz scores support Passage A.'
      },
      {
        type: 'dropdown', skill: sWriteFlow,
        hint: 'Pick formal transitions that show contrast when moving to Passage B, then addition, then cause/result.',
        stem: 'Choose the best transition phrase for each slot in this draft paragraph.\n\n[[0]], the senior trainer in Passage B relies on sweeping claims rather than safety records. [[1]], the writer insists that "nobody actually reads a screen" without offering any test data to prove comprehension dropped. [[2]], a single anecdote about one hire asking where to park does not outweigh Passage A\'s 14 percent decline in dock incidents.',
        blanks: [
          { options: ['By contrast', 'For instance', 'As a result'], answer: 0 },
          { options: ['However', 'For example', 'Therefore'], answer: 1 },
          { options: ['Meanwhile', 'In conclusion', 'Furthermore'], answer: 2 }
        ],
        explain: '**Menu 1:** **By contrast** signals the shift from Passage A\'s strong data to Passage B\'s weak claims. **Menu 2:** **For example** introduces a specific instance of a sweeping claim (*"nobody actually reads"*). **Menu 3:** **Furthermore** adds a second piece of evidence against Passage B\'s argument.'
      },
      {
        type: 'mc', skill: sWriteBody, stimulus: P_WRITE_OPENING, contextInLesson: true,
        hint: 'Look back at the opening draft: it listed 19%, 34→21 min, 3.8 stars, and -23% without explaining what they prove together.',
        stem: 'Which revision best upgrades the opening draft paragraph into **2-point analysis**?',
        choices: [
          'Passage 1 has great facts: energy fell 19 percent, wait times dropped to 21 minutes, Water Billing hit 3.8 stars, and sick days fell 23 percent. Clearly everyone should love Passage 1.',
          'Passage 1 supports its position across three distinct areas: budget savings (19% lower energy costs), resident service (Permits waits falling from 34 to 21 minutes and Water Billing rising to 3.8 stars), and staff health (23% fewer sick days). Taken together, these year-long trial figures demonstrate measurable gains rather than guesswork.',
          'Electricity and heating fell by 19 percent. Also, wait times went down. Also, Water Billing got 3.8 stars. Finally, sick days fell 23 percent. That is four numbers.',
          'I believe Passage 1 wins because 23 percent fewer sick days proves workers were happier, even though I never worked at City Hall.'
        ],
        answer: 1,
        coach: [
          '"Great facts" and "everyone should love" stay informal and still fail to explain what the numbers demonstrate.',
          null,
          'Chaining "Also" sentences just lists numbers without grouping or analyzing them.',
          'Bringing in "I believe" and personal work background lowers Trait 1 and Trait 2.'
        ],
        explain: 'Grouping the numbers under **budget, resident service, and staff health** and adding a concluding analysis sentence turns raw data into clear proof.'
      },
      {
        type: 'mc', skill: sWriteCite,
        stimulus: 'Original line (Passage 1, paragraph 4): "Sick days in the three departments fell by 23 percent. Only 4 of 112 employees left their jobs during the trial, compared with 15 the year before."',
        hint: 'Reject copying word-for-word without quotes AND swapping only one or two words while keeping the exact sentence frame.',
        stem: 'Which sentence **paraphrases and cites** this evidence properly without plagiarizing or over-quoting?',
        choices: [
          'Sick days in the three departments fell by 23 percent, and only 4 of 112 employees left their jobs during the trial compared with 15 the year before.',
          'According to Passage 1 (paragraph 4), staff absences dropped nearly a quarter while annual departures fell from 15 to 4 among 112 workers, showing the schedule improved retention.',
          'Passage 1 says something about sick days falling and workers staying at City Hall.',
          'Sick days in the three departments dropped by 23 percent, and merely 4 of 112 staff left their positions during the test, compared with 15 the prior year.'
        ],
        answer: 1,
        coach: [
          'This copies the passage almost word-for-word with zero quotation marks or citation.',
          null,
          '"Says something about" drops all specific data needed for Trait 1.',
          'Swapping just "fell"->"dropped" and "only"->"merely" while keeping identical sentence structure is patchwriting.'
        ],
        explain: 'Choice B attributes the source (**Passage 1, paragraph 4**), puts the numbers in **fresh sentence structure**, and adds brief analytical meaning (*improved retention*).'
      },
      {
        type: 'mc', skill: sWriteStyle,
        hint: 'Look for an active subject performing the verb AND a clear logical connector joining the two ideas.',
        stem: 'Which revision best upgrades these choppy, passive draft sentences?\n\n*Draft:* "A 14 percent drop in dock incidents was reported by Passage A. Passage B claims online safety modules are skipped. Passage B gives no safety data."',
        choices: [
          'While Passage B claims workers click past online modules without reading, Passage A documents a 14 percent decline in dock incidents without any contradicting data from Passage B.',
          'It was reported in Passage A that dock incidents dropped 14 percent. Claims were made by Passage B. No safety data was given.',
          'Passage A had a 14 percent drop, and Passage B had no safety data, and online modules are skipped.',
          'A 14 percent drop was shown, and claims about skipping modules were written by Passage B.'
        ],
        answer: 0,
        coach: [
          null,
          'Keeps passive "It was reported... Claims were made... No data was given" and remains choppy.',
          'Stringing three flat clauses with ", and..., and" hides the contrast between the passages.',
          'Keeps passive verbs ("was shown," "were written") without clarifying the contrast.'
        ],
        explain: 'Using **While** to combine the contrast alongside active verbs (**claims**, **documents**) creates crisp, clear prose for Traits 2 and 3.'
      }
    ],
    keyPoints: [
      'Keep your **introduction** and **conclusion** brief (3–4 sentences) so you have time for well-developed body paragraphs.',
      'Build every body paragraph with **Topic sentence + Specific passage evidence + Explanation of why it matters**.',
      'Use **formal, objective tone** (no *"I think"*, *"pretty good"*, or exaggerations) and clear **transitions** (*By contrast, Furthermore, For example*) to connect paragraphs.',
      'Paraphrase in your own words with smooth **passage/paragraph citations**, keep direct quotes short (3–8 words in quotation marks), and use **active voice + sentence combining** for clear flow.'
    ],
    quiz: [
      {
        type: 'mc', skill: sWriteIntroConcl, followUp: true,
        stimulus: P_CLINIC_PAIR,
        hint: 'Check for neutral context + clear claim favoring the better-supported side + no outside stories.',
        stem: 'Which sentence is the strongest **thesis** to end an introduction on the mobile-health-van debate?',
        choices: [
          'Rural residents deserve great doctors, and hospitals should always stay clean and well funded.',
          'Although Passage B emphasizes the value of full hospital facilities, Passage A presents the better-supported argument by backing its mobile van with 1,420 screenings, doubled follow-up care, and sharp cost savings.',
          'In this essay I will summarize both Passage A and Passage B and let the reader decide.',
          'Passage B wins because nobody wants to see a nurse inside a van near a hardware store.'
        ],
        answer: 1,
        coach: [
          'This general statement ignores both passages\' specific evidence.',
          null,
          'Letting the reader decide avoids taking the clear position required by Trait 1.',
          'Repeating Passage B\'s dismissive language gives zero analytical support.'
        ],
        explain: 'Choice B acknowledges Passage B\'s broader concern while clearly defending **Passage A** on concrete screening, follow-up, and cost evidence.'
      },
      {
        type: 'mc', skill: sWriteBody, followUp: true,
        stimulus: P_TRAINING_PAIR,
        hint: 'Look for exact facts from Passage A paired with an explanation of why they address safety and reach.',
        stem: 'Which body-paragraph sentence best analyzes **Passage A**\'s evidence in the safety-training debate?',
        choices: [
          'Midstate put training online for four warehouses.',
          'Moving refreshers online raised two-week completion from 64% to 96% and quiz averages from 84% to 91%, showing that flexible access improved both participation and safety knowledge—and coincided with a 14% drop in dock incidents.',
          'Online training is way easier for workers, which proves trainers don\'t need classrooms anymore.',
          'Passage A is very convincing because 96% is almost 100%.'
        ],
        answer: 1,
        coach: [
          'This is a one-line summary with no evidence or explanation.',
          null,
          'Saying trainers aren\'t needed stretches far beyond what the report proves.',
          'Merely observing that 96% is near 100% does not explain *what* the data proves.'
        ],
        explain: 'Choice B links **higher completion (96%)**, **higher quiz scores (91%)**, and **fewer dock incidents (-14%)** directly to Passage A\'s effectiveness claim.'
      },
      {
        type: 'mc', skill: sWriteFlow, followUp: true,
        hint: 'Check for formal, objective academic tone without slang, contractions, or first-person opinions.',
        stem: 'Which sentence maintains the **most appropriate formal tone** for a GED essay?',
        choices: [
          'Honestly, the author of Passage B sounds super frustrated and totally misses the point.',
          'I feel like Passage 1\'s numbers are way better than that silly story about the sandwich shop.',
          'Consequently, Passage B\'s reliance on an unverified personal anecdote undermines its critique of the city\'s year-long trial.',
          'Look, everybody knows numbers can lie, so you gotta side with the resident here.'
        ],
        answer: 2,
        coach: [
          'Words like *"Honestly"* and *"super frustrated"* sound conversational rather than formal.',
          '*"I feel like"*, *"way better"*, and *"silly"* break formal academic tone.',
          null,
          '*"Look"*, *"everybody knows"*, and *"gotta"* are slangy and weaken Trait 2 and Trait 3.'
        ],
        explain: 'Choice C uses precise, formal vocabulary (**consequently**, **unverified personal anecdote**, **undermines**) without personal filler or exaggeration.'
      },
      {
        type: 'dropdown', skill: sWriteFlow,
        hint: 'Choose transitions that fit: introducing a contrast, quoting a specific example, and concluding.',
        stem: 'Select the best transition for each menu.\n\nPassage A backs its case with 640 tracked riders and concrete cost drops. [[0]], Passage B offers no budget figures to show the overnight pass program hurts taxpayers. [[1]], the op-ed relies on an emotional claim that "government giveaways never stay cheap" without citing a single dollar overrun. [[2]], Passage A\'s measured trial results outweigh Passage B\'s unsupported warnings.',
        blanks: [
          { options: ['Conversely', 'For instance', 'Similarly'], answer: 0 },
          { options: ['Therefore', 'For example', 'In conclusion'], answer: 1 },
          { options: ['Meanwhile', 'Ultimately', 'Besides'], answer: 1 }
        ],
        explain: '**Menu 1:** **Conversely** marks a sharp contrast between data-backed Passage A and unsupported Passage B. **Menu 2:** **For example** introduces a specific quote illustrating Passage B\'s unsupported claims. **Menu 3:** **Ultimately** signals the final judgment.'
      },
      {
        type: 'mc', skill: sWriteIntroConcl,
        stimulus: P_TRAINING_PAIR,
        hint: 'A strong conclusion restates the claim cleanly and leaves a balanced takeaway without adding random new arguments.',
        stem: 'Which **conclusion** best closes an essay favoring Passage A in the safety-training debate?',
        choices: [
          'In conclusion, Passage B has zero good ideas and should fire its senior trainer.',
          'Ultimately, while interactive practice remains a helpful goal, Passage A builds the stronger argument by grounding its position in completion rates, quiz performance, and reduced dock incidents across four warehouses rather than assumptions about screen-clicking.',
          'Also, Midstate should buy brand-new electric forklifts next quarter to save even more fuel.',
          'To sum up, online modules worked well, as I said before in paragraph one and paragraph two.'
        ],
        answer: 1,
        coach: [
          'Attacking the trainer is unprofessional and outside the passage.',
          null,
          'Suggesting new electric forklifts brings in unrelated outside ideas.',
          '"As I said before" sounds repetitive and never contrasts Passage A against Passage B.'
        ],
        explain: 'Choice B briefly credits the underlying concern (interactive engagement), then clearly restates why **Passage A\'s three measured outcomes** carry greater weight.'
      },
      {
        type: 'mc', skill: sWriteBody,
        stimulus: P_CLINIC_PAIR,
        hint: 'Check which sentence weakens Passage B through evidence analysis rather than repeating its claim.',
        stem: 'Which sentence best weakens **Passage B** in a body paragraph about the mobile clinic?',
        choices: [
          'Passage B says patients deserve full hospital labs and exam rooms.',
          'While hospital labs are valuable for acute care, Passage B offers no proof that closing the $46-per-visit mobile screening van would shorten hospital X-ray waits—especially for rural patients living 28 miles away.',
          'Passage B was written by a hospital board member who cares about her sister.',
          'Hospitals are much bigger than vans and cost millions of dollars to run.'
        ],
        answer: 1,
        coach: [
          'This merely summarizes Passage B without evaluating its reasoning.',
          null,
          'Describing who wrote the letter adds no analytical critique.',
          'Stating general facts about hospital size misses the rural access and cost data in Passage A.'
        ],
        explain: 'Choice B shows why Passage B\'s conclusion fails logically: it never connects cutting a **$46/visit rural screening van** to fixing main-hospital X-ray delays.'
      },
      {
        type: 'mc', skill: sWriteCite, followUp: true,
        stimulus: P_CLINIC_PAIR,
        hint: 'Look for smooth integration of a *short* exact phrase in quotes + attribution + explanation.',
        stem: 'Which sentence integrates a **direct quote** from the mobile health van passages most effectively?',
        choices: [
          '"In its first year, the county\'s two-nurse mobile van completed 1,420 blood-pressure and diabetes screenings across six rural towns where the nearest clinic is 28 miles away. Follow-up records show 68 percent of patients flagged with high blood pressure started care within thirty days."',
          'According to Passage B, hospital buildings have gleaming exam rooms.',
          'Rather than presenting budget data, Passage B dismisses rural clinics as "chasing trends on wheels," substituting emotional wording for cost or access proof.',
          'Mobile vans visit six rural towns, which is a quote from the passage.'
        ],
        answer: 2,
        coach: [
          'Dropping two full sentences inside quotation marks with no commentary or attribution hurts Trait 1 and wastes typing time.',
          'Borrows the phrase "gleaming exam rooms" without quotation marks and gives no evaluation.',
          null,
          'No exact quoted phrase appears in quotation marks, and there is no analysis.'
        ],
        explain: 'Weaving a brief **four-word quote ("chasing trends on wheels")** into your own sentence while attributing **Passage B** and explaining its emotional flaw is top-scoring practice.'
      },
      {
        type: 'mc', skill: sWriteStyle, followUp: true,
        hint: 'Choose the sentence where the passage/author performs an active verb AND two ideas are combined cleanly.',
        stem: 'Which sentence uses **active voice and effective sentence combining**?',
        choices: [
          'The 1,420 screenings were completed by the mobile van. Follow-up care rose. It rose to 68 percent.',
          'Because the county mobile van reached six rural towns 28 miles from the nearest clinic, it completed 1,420 screenings and doubled timely blood-pressure follow-up from 31% to 68%.',
          'Blood-pressure care was improved by the van, and 1,420 screenings were done, and towns are 28 miles away.',
          'There were 1,420 screenings that were given to rural people by the two nurses.'
        ],
        answer: 1,
        coach: [
          'Passive ("were completed") plus three choppy fragments.',
          null,
          'Passive verb ("was improved," "were done") chained loosely with ", and..., and."',
          'Wordy passive filler ("There were... that were given").'
        ],
        explain: 'Combining distance context (*Because...*) with active verbs (**reached, completed, doubled**) makes the evidence sharp and forceful.'
      },
      {
        type: 'dropdown', skill: sWriteCite,
        stimulus: P_TRAINING_PAIR,
        hint: 'Pick smooth citation framing, a short accurate quote/figure, and analytical explanation.',
        stem: 'Complete the sentence so it cites Passage A cleanly without copying whole sentences.\n\n[[0]], moving safety refreshers online raised completion within two weeks [[1]], demonstrating that flexible access boosted participation across all four warehouses [[2]] unpaid overtime.',
        blanks: [
          { options: ['According to the Midstate Logistics review (Passage A)', 'Somebody wrote on the screen', 'I personally think'], answer: 0 },
          { options: ['to "96 percent" while lifting quiz averages to 91 percent', 'from 64 percent to 96 percent because night-shift crews no longer had to stay unpaid or commute back for daytime classes', 'a lot'], answer: 0 },
          { options: ['without requiring', 'and also it needed', 'because of'], answer: 0 }
        ],
        explain: '**Menu 1:** Formal source attribution (**According to the Midstate Logistics review (Passage A)**). **Menu 2:** Concise cited figures (**to "96 percent" while lifting quiz averages to 91 percent**) avoid copying the entire clause word-for-word. **Menu 3:** **without requiring** cleanly links to *unpaid overtime*.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sWriteIntroConcl,
        hint: 'Check what job the first 1–2 sentences of an introduction do before your thesis.',
        stem: 'What is the main purpose of the opening 1–2 sentences before your thesis statement?',
        choices: [
          'Briefly introduce the shared issue and the two opposing positions',
          'Copy the entire prompt word for word',
          'List every statistic from Passage 1',
          'Tell an unrelated story from your own life'
        ],
        answer: 0,
        coach: [
          null,
          'Copying the prompt verbatim wastes space and shows weak development.',
          'Save detailed evidence for your body paragraphs.',
          'Personal stories distract from source-based analysis.'
        ],
        explain: 'Opening with **1–2 sentences summarizing the debate** gives clear context before your thesis states which side is better supported.'
      },
      {
        type: 'mc', skill: sWriteIntroConcl,
        hint: 'Know what to avoid in your closing paragraph.',
        stem: 'Which mistake should you **avoid** when writing your conclusion?',
        choices: [
          'Restating your thesis in fresh words',
          'Introducing brand-new outside arguments or new statistics not analyzed earlier',
          'Briefly recognizing a valid narrow concern from the weaker passage',
          'Closing in 2 to 4 clear, formal sentences'
        ],
        answer: 1,
        coach: [
          'Restating your claim in fresh wording is good practice.',
          null,
          'A brief concession adds balance to your final judgment.',
          'A concise 2–4 sentence closing works cleanly under a 45-minute limit.'
        ],
        explain: 'Never drop **new evidence or outside topics** into your conclusion; synthesize the analysis you already built.'
      },
      {
        type: 'mc', skill: sWriteBody,
        hint: 'Recall the three parts of every strong analytical body paragraph.',
        stem: 'Which three-part pattern builds the strongest analytical body paragraph?',
        choices: [
          'Personal opinion → long block quote → personal story',
          'Topic sentence → specific passage evidence → explanation of why that evidence is strong or weak',
          'Question → slogan → exclamation point',
          'Copy Paragraph 1 → Copy Paragraph 2 → Copy Paragraph 3'
        ],
        answer: 1,
        coach: [
          'Personal opinions and stories weaken Trait 1.',
          null,
          'Slogans and exclamation points hurt academic tone.',
          'Copying paragraphs shows summary, not analysis.'
        ],
        explain: 'Pairing a **topic sentence** with **specific evidence** and **explanation of why it works or fails** fulfills Traits 1 and 2 together.'
      },
      {
        type: 'mc', skill: sWriteBody,
        hint: 'Look for the sentence that explains *why* a figure matters instead of just stating it.',
        stem: 'Which sentence goes beyond mere summary into **analysis**?',
        choices: [
          'The report mentions that turnover fell from 15 departures to 4.',
          'Because turnover fell from 15 to just 4 out of 112 staff alongside a 23% drop in sick days, the data indicates compressed schedules improved employee retention rather than causing burnout.',
          'Passage 1 talks about employee turnover in paragraph four.',
          'Four employees left their jobs during the twelve-month trial.'
        ],
        answer: 1,
        coach: [
          'This just repeats one number from the report.',
          null,
          'This only tells where a topic appears in the passage.',
          'This only states a single fact without interpreting what it proves.'
        ],
        explain: 'Choice B links turnover and sick-day reductions directly to refuting concerns about **worker burnout**.'
      },
      {
        type: 'mc', skill: sWriteFlow,
        hint: 'Pick the transition that signals contrast when shifting to the weaker passage.',
        stem: 'Which transition best opens a body paragraph that shifts from the stronger passage\'s evidence to the weaker passage\'s flaws?',
        choices: [
          'Similarly,',
          'By contrast,',
          'For example,',
          'Additionally,'
        ],
        answer: 1,
        coach: [
          '*Similarly* signals agreement, whereas you are contrasting weak support against strong data.',
          null,
          '*For example* introduces an instance of the same point rather than switching sides.',
          '*Additionally* adds to the previous side instead of shifting to the opposing argument.'
        ],
        explain: '**By contrast** signals clearly to the reader that you are moving from strong evidence to examine the opposing side\'s weaker support.'
      },
      {
        type: 'mc', skill: sWriteFlow,
        hint: 'Spot informal language and conversational contractions that weaken Trait 2.',
        stem: 'Which revision turns an informal draft sentence into **formal essay tone**?\n\n*Informal:* "I really think Passage 2 is kinda weak because the writer just guesses about stuff."',
        choices: [
          '"Passage 2 is super weak because the guy totally guesses."',
          '"Passage 2 is weaker because its claims rely on unsupported guesses rather than measurable evidence."',
          '"In my personal opinion, Passage 2 is pretty weak due to guessing."',
          '"Passage 2 guesses a lot, which is really bad!!"'
        ],
        answer: 1,
        coach: [
          '*"Super weak"* and *"the guy totally"* remain conversational slang.',
          null,
          '*"In my personal opinion"* and *"pretty weak"* keep first-person filler and casual phrasing.',
          '*"Really bad!!"* uses casual wording and exclamation marks.'
        ],
        explain: 'Removing *"I really think"* and *"kinda"* and replacing them with **unsupported guesses rather than measurable evidence** creates crisp, formal tone.'
      },
      {
        type: 'mc', skill: sWriteCite,
        stimulus: 'Original sentence (Passage 2, paragraph 3): "Almost all 44 workers chosen for technician classes held senior daytime roles, while nineteen night-shift seasonal workers lost their income completely."',
        hint: 'Find the paraphrase that keeps the exact facts in fresh words and cites Passage 2, paragraph 3—not copied phrasing.',
        stem: 'Which option is an accurate **paraphrase with proper citation**?',
        choices: [
          'Passage 2 (paragraph 3) notes that technician training went mostly to veteran daytime staff, whereas nineteen temporary night workers lost all earnings.',
          'Almost all 44 workers chosen for technician classes held senior daytime roles while nineteen night-shift seasonal workers lost income completely.',
          'Passage 2 says nobody got retrained and every night worker was fired.',
          'Paragraph 3 talks about senior daytime roles and seasonal income.'
        ],
        answer: 0,
        coach: [
          null,
          'Copies almost every word identically with no quotation marks or citation.',
          'Distorts the fact—44 workers *did* get retrained, and 19 seasonal night workers lost roles.',
          'Too vague—leaves out all concrete facts.'
        ],
        explain: 'Choice A names **Passage 2 (paragraph 3)**, accurately translates the contrast into **fresh vocabulary and structure**, and preserves exact counts.'
      },
      {
        type: 'mc', skill: sWriteCite,
        hint: 'Remember why long block quotes and copy-paste traps hurt timed GED essays.',
        stem: 'When quoting from a passage during the GED essay, what is the best practice?',
        choices: [
          'Keep quotes brief (3–8 key words inside quotation marks), cite the passage/paragraph, and immediately explain what the quote proves or misses.',
          'Copy two full paragraphs verbatim so you can hit 400 words faster.',
          'Use exact phrases from the passage without quotation marks so the writing blends smoothly.',
          'Never mention which passage a quote came from.'
        ],
        answer: 0,
        coach: [
          null,
          'Copying huge blocks lowers Trait 1 and takes forever since passage copy-paste is disabled.',
          'Using exact wording without quotation marks is plagiarism.',
          'Clear attribution helps scorers verify your Trait 1 evidence quickly.'
        ],
        explain: 'Short, accurately typed **quotes (3–8 words)** paired with **source citation** and **your own explanation** keep your essay analytical and plagiarism-free.'
      },
      {
        type: 'mc', skill: sWriteStyle,
        hint: 'Identify which sentence uses active voice rather than passive voice.',
        stem: 'Which sentence uses **active voice** clearly and concisely?',
        choices: [
          'A 28 percent reduction in turnover was reported by the workforce council.',
          'The workforce council reports that annual turnover fell from 28 percent to 16 percent.',
          'It was shown by the pilot that turnover was lowered.',
          'Turnover reductions were experienced across three partner firms.'
        ],
        answer: 1,
        coach: [
          '"Was reported by..." puts the subject (*the workforce council*) after *by* in passive voice.',
          null,
          '"It was shown by..." and "was lowered" are both passive.',
          '"Were experienced" leaves unclear who saw or measured the drop.'
        ],
        explain: '**"The workforce council reports..."** puts the actor right in the subject position with an active verb, making the claim direct and vigorous.'
      },
      {
        type: 'mc', skill: sWriteStyle,
        hint: 'Look for the combined sentence that expresses a clear *although* contrast instead of stringing flat short sentences together.',
        stem: 'Which revision best combines these three short sentences?\n\n*Choppy:* "Passage 2 uses emotional language. Passage 2 raises a valid point about Friday signs. Passage 1 still has stronger proof."',
        choices: [
          'Although Passage 2 relies heavily on emotional language, it raises a valid point about Friday signage; nevertheless, Passage 1 still presents stronger proof.',
          'Passage 2 uses emotional language and raises a point about Friday signs and Passage 1 has stronger proof.',
          'Emotional language is used by Passage 2. A valid point is raised. Stronger proof is had by Passage 1.',
          'Passage 2 uses emotional language, it raises a valid point about Friday signs, Passage 1 has stronger proof.'
        ],
        answer: 0,
        coach: [
          null,
          'Chaining with "and... and" blurs the relationship between concession and main claim.',
          'Turns the sentences into stiff passive voice while keeping them choppy.',
          'Joining three complete sentences with only commas creates comma splices (Trait 3 error).'
        ],
        explain: 'Combining with **Although** and **; nevertheless,** highlights both the fair concession and the main judgment cleanly in standard English.'
      }
    ]
  });

  /* ======================================================================
     Lesson 5: Revising and Editing
     ====================================================================== */
  const P_REVISE_OPENING = `A test-taker finishes typing with 4 minutes left on the clock and writes:
*"Passage 1 are better supported because the four-day week saved $84,000, wait times dropped to 21 minutes. Passage 2 says they're is a sandwich shop that will lose customers, however it gives no numbers."*`;

  const sReviseContent = 'Check argument, evidence, and organization (Traits 1–2)';
  const sReviseEdit = 'Edit sentences, usage, and mechanics (Trait 3)';
  const sReviseScore = 'Self-score a draft against the three GED traits';

  L({
    id: 'r-essay-revise', guided: true,
    examples: {
      [sReviseContent]: 'Pass one: check ideas and structure',
      [sReviseEdit]: 'Pass two: fix grammar and mechanics',
      [sReviseScore]: 'Self-scoring with the three traits'
    },
    objectives: [
      'Run a fast Pass 1 check on thesis clarity, two-passage evidence, and explanation (Traits 1–2)',
      'Run a focused Pass 2 edit for fragments, comma splices, subject-verb agreement, and confused words (Trait 3)',
      'Evaluate a sample draft using the 3-trait GED scoring guide to spot missing points'
    ],
    body: `
      **Quick check** before we start: if you only have 5 minutes left after finishing your conclusion, should you rewrite whole paragraphs from scratch, or run two targeted passes?

      :::solution Check your answer
      Run two fast, targeted passes! Trying to rewrite whole paragraphs with 5 minutes left risks leaving unfinished sentences, whereas a two-pass check catches missing citations and high-impact grammar slips quickly.
      :::

      Remember: on the real GED essay screen, **spell check is turned off**. Look at this rough ending drafted with 4 minutes left—how many Trait 1 and Trait 3 issues can you spot right away?

      > ${P_REVISE_OPENING}

      :::solution Keep this in mind as we go
      Look closely at **Passage 1 are**, the **comma splice** after *$84,000*, **they're is** (instead of *there is*), and **, however** joining two full sentences without a semicolon. Also notice the draft stops at quoting numbers without explaining *why* they outweigh Passage 2. We will clean up all of these by the end of the lesson.
      :::

      As you watch, listen for why separating **big-picture revision (Pass 1)** from **line-by-line editing (Pass 2)** keeps you from missing obvious errors.

      {{video}}

      ## Pass one: check ideas and structure

      **Pass one (revising)** checks the big picture—Traits 1 and 2—making sure you chose a clear side, cited specific evidence from **both** passages, explained *why* it works or fails, and kept formal tone. Doing Pass 1 first ensures you don't polish a sentence inside a paragraph that missed the prompt.

      Why check ideas before commas? Because fixing commas in a draft that forgot Passage 2 won't earn 2 points on Trait 1.

      :::steps Pass one checklist (about 2 minutes)
      1. **Thesis check:** Does my introduction clearly name which passage is better supported and why?
      2. **Both-sides check:** Did I cite specific proof from the stronger passage **and** specific flaws or claims from the weaker one?
      3. **So-what check:** After each quote or number, did I add a sentence explaining *how* it proves or weakens the argument?
      4. **Tone check:** Did I cut *"I think"*, *"in my opinion"*, and casual slang?
      :::

      {{check:0}}

      ## Pass two: fix grammar and mechanics

      **Pass two (editing)** scans line by line for **Trait 3** errors—sentence boundaries (comma splices, run-ons, fragments), subject-verb agreement, confused words (*their/there/they're*, *its/it's*, *affect/effect*), apostrophes, and capitalization. Reading sentences slowly in your head catches slips that rapid typing creates when spell check is off.

      Why focus on those exact five error types? Because they account for the majority of distracting errors in timed adult drafts—and you already practiced fixing every one of them in Unit 4!

      :::example Weak vs. strong edited paragraph (four-day week)
      **Before Pass 2 editing (distracting errors):**
      > *Passage 2 argue that downtown shops will lose sales, however the letter don't share no real numbers. It's only proof are a guess about a sandwich shop, and there is no evidence of city workers making mistakes after they're eighth hour.*

      **After Pass 2 editing (clean Trait 3 standard English):**
      > *Passage 2 argues that downtown shops will lose sales; however, the letter does not share any real numbers. Its only proof is a guess about a sandwich shop, and there is no evidence of city workers making mistakes after their eighth hour.*
      *What changed:* Fixed verb agreement (**argues**, **is**), replaced the comma splice before *however* with a semicolon, removed double negative (*does not share any*), changed *It's* → **Its** (possessive), and changed *they're* → **their** (ownership).
      :::

      {{check:1}}

      {{check:2}}

      ## Self-scoring with the three traits

      **Self-scoring** means grading your finished draft honestly against the three 0–2 point traits before clicking Submit (or right after practicing in [Practice an essay](#/essay)). Checking all three traits shows you exactly where a 4-point draft can climb to a 5 or 6 on your next practice run.

      Why practice self-scoring using the site's exact rubric? Because once you think like a scorer, you catch weak explanations before you ever leave the test screen.

      | Trait | Ask yourself before clicking Submit |
      |---|---|
      | **Trait 1: Argument and evidence (0–2)** | Did I take a clear stand on which side is better supported, cite specifics from **both** passages, and explain **why** the evidence is strong or weak? |
      | **Trait 2: Development and organization (0–2)** | Do I have a clear intro, ordered body paragraphs, smooth transitions, a conclusion, and formal tone? |
      | **Trait 3: Clarity and command of English (0–2)** | Did I fix comma splices, fragments, subject-verb errors, and confused words (*their/there/they're*, *its/it's*)? |

      {{check:3}}

      Now return to the rough 4-minute paragraph from our opening and fix its grammar and usage slips cleanly.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sReviseContent,
        hint: 'Check what Pass 1 looks for: clear thesis, both passages cited, and *why* the evidence matters.',
        stem: 'During Pass 1 revision, you reread your draft and notice Body Paragraph 1 quotes three percentages from Passage 1, Body Paragraph 2 explains two logical flaws in Passage 2, and your intro states a clear thesis—yet you used *"I totally believe"* twice. What is the quickest Pass 1 fix?',
        choices: [
          'Delete Body Paragraph 2 so both paragraphs match.',
          'Cut *"I totally believe"* and let the formal claim stand directly (e.g., *"Passage 1 demonstrates..."*).',
          'Add a personal story about your last job to the conclusion.',
          'Replace all percentages in Body 1 with general adjectives like *many* and *lots*.'
        ],
        answer: 1,
        coach: [
          'Body Paragraph 2 is vital for analyzing both positions; deleting it ruins Trait 1.',
          null,
          'Adding personal stories lowers Trait 1.',
          'Removing specific numbers weakens your evidence.'
        ],
        explain: 'Your structure and evidence are already strong—cutting casual first-person phrases (**"I totally believe"**) lifts Trait 2 tone in seconds.'
      },
      {
        type: 'dropdown', skill: sReviseEdit,
        hint: 'Check subject-verb agreement (*data* or *report*), comma splice before *however*, and *their/there/they\'re*.',
        stem: 'Edit this draft paragraph for **Trait 3** accuracy using the drop-down menus.\n\nPassage 1 [[0]] strong evidence from a twelve-month trial. The report shows that energy costs dropped 19 [[1]] the east wing closed on Fridays. By contrast, Passage 2 offers no figures to support [[2]] claim that downtown shops lost money.',
        blanks: [
          { options: ['provide', 'provides', 'providing'], answer: 1 },
          { options: ['percent, because', 'percent because', 'percent. Because'], answer: 1 },
          { options: ['they\'re', 'there', 'its'], answer: 2 }
        ],
        explain: '**Menu 1:** Singular subject *Passage 1* takes singular verb **provides**. **Menu 2:** Adding a comma before a necessary *because* clause—or splitting it with a period—creates an error or fragment; **percent because** keeps the sentence whole. **Menu 3:** The claim belongs to *Passage 2* (singular), so use possessive **its**.'
      },
      {
        type: 'mc', skill: sReviseScore,
        hint: 'Match the symptoms—weak explanation of *why*, missing second passage, strong mechanics—to the right trait score.',
        stem: 'Read this draft excerpt:\n\n*"City Hall tested a four-day week for twelve months. Energy bills dropped 19 percent, Permits waits dropped to 21 minutes, and 87 percent of staff liked it. Therefore, everyone should adopt a four-day week right away."*\n\nWhich **Trait 1** flaw holds this excerpt to 1 point (or less)?',
        choices: [
          'It contains three spelling errors and a fragment.',
          'It uses too many contrast transitions between paragraphs.',
          'It summarizes Passage 1 without mentioning Passage 2 and jumps to a broad personal recommendation instead of explaining why the evidence outweighs the opposing argument.',
          'It cites 19 percent and 21 minutes, which are not allowed in Trait 1.'
        ],
        answer: 2,
        coach: [
          'The sentences are grammatically clean—this is not a Trait 3 problem.',
          'No contrast transitions appear here.',
          null,
          'Exact passage figures are encouraged under Trait 1.'
        ],
        explain: 'Clean sentences won\'t earn 2 points on **Trait 1** if the writer **ignores Passage 2** and skips explaining *why* the evidence beats the opposing side.'
      },
      {
        type: 'mc', skill: sReviseContent,
        hint: 'Ask which revision turns a bare fact into real analysis (Trait 1).',
        stem: 'During Pass 1, you spot this thin sentence in your draft:\n\n*"Passage B says nobody wants to wait at a bus stop at 2:00 a.m."*\n\nWhich revision adds the best **Trait 1 explanation**?',
        choices: [
          'Passage B also says car insurance is very expensive.',
          'Wait times at 2:00 a.m. can feel chilly in the winter.',
          'However, Passage B cites zero survey data to support this sweeping claim, whereas Passage A\'s 42% jump in overnight ridership proves hundreds of workers actually used the service.',
          'In my opinion, nobody likes waiting for buses early in the morning either.'
        ],
        answer: 2,
        coach: [
          'Adding another Passage B point still leaves the first claim unanalyzed.',
          'Adding weather guesses brings in outside material.',
          null,
          'Agreeing casually with *"In my opinion"* echoes the weak claim instead of evaluating proof.'
        ],
        explain: 'Choice C contrasts Passage B\'s **sweeping assumption** directly against Passage A\'s **42% ridership increase**, proving why Passage B fails.'
      },
      {
        type: 'mc', skill: sReviseEdit, stimulus: P_REVISE_OPENING, contextInLesson: true,
        hint: 'Fix all four mechanical slips: *Passage 1 are*, comma splice after *$84,000*, *they\'re is*, and *, however*.',
        stem: 'Look back at the 4-minute draft in the opening scenario. Which revision fixes **all** of its Trait 3 grammar and usage errors?',
        choices: [
          'Passage 1 is better supported because the four-day week saved $84,000, and wait times dropped to 21 minutes. Passage 2 says there is a sandwich shop that will lose customers; however, it gives no numbers.',
          'Passage 1 are better supported because the four-day week saved $84,000; wait times dropped to 21 minutes. Passage 2 says their is a sandwich shop that will lose customers, however it gives no numbers.',
          'Passage 1 is better supported. Because the four-day week saved $84,000, wait times dropped to 21 minutes. Passage 2 says there is a sandwich shop that will lose customers, however, it gives no numbers.',
          'Passage 1 is better supported because the four-day week saved $84,000, wait times dropped to 21 minutes. Passage 2 says they\'re is a sandwich shop that will lose customers; however, it gives no numbers.'
        ],
        answer: 0,
        coach: [
          null,
          'Keeps *"Passage 1 are"*, wrong *"their is"*, and the comma splice before *however*.',
          'Turns *"Because the four-day week..."* into a sentence fragment and keeps a comma splice before *however*.',
          'Keeps the comma splice before *wait times* and wrong *"they\'re is"*.'
        ],
        explain: 'Choice A fixes verb agreement (**Passage 1 is**), joins the two clauses with **, and**, changes *they\'re is* to **there is**, and fixes the conjunctive-adverb splice with **; however,**.'
      }
    ],
    keyPoints: [
      'Save **5 minutes** at the end for a **two-pass check**: ideas/structure first (Traits 1–2), then line-by-line editing (Trait 3).',
      '**Pass 1 checks:** clear thesis, specific evidence from **both** passages, *why* it matters, and formal tone.',
      '**Pass 2 checks (with spell check off):** comma splices, fragments, subject-verb agreement, and confused words (*their/there/they\'re*, *its/it\'s*).',
      'Use the **three-trait guide** on [Practice an essay](#/essay) to self-score your drafts honestly.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sReviseEdit, followUp: true,
        stem: 'Edit this draft paragraph about the mobile clinic for **Trait 3** errors.\n\nPassage A presents stronger evidence because [[0]] numbers measure actual patient care. Specifically, the two nurses completed 1,420 screenings, and follow-up blood-pressure care [[1]] from 31 percent to 68 percent. By contrast, Passage B complains that clinics should stay inside main [[2]] however, the board member offers no data showing that cutting the mobile van would fix X-ray waits.',
        blanks: [
          { options: ['it\'s', 'its', 'its\''], answer: 1 },
          { options: ['rose', 'risen', 'raising'], answer: 0 },
          { options: ['hospitals, however', 'hospitals; however,', 'hospitals however'], answer: 1 }
        ],
        explain: '**Menu 1:** Ownership takes **its** (*it\'s* = *it is*, and *its\'* is not a word). **Menu 2:** Simple past verb **rose** matches *completed*. **Menu 3:** Two complete sentences joined with *however* require a semicolon before *however* and a comma after it: **hospitals; however,**.'
      },
      {
        type: 'mc', skill: sReviseContent, followUp: true,
        stimulus: P_TRAINING_PAIR,
        hint: 'Ask which Pass 1 question catches missing analysis or an ignored passage.',
        stem: 'Before submitting an essay on the safety-training debate, you run Pass 1. You realize you praised Passage A\'s 96% completion rate and 91% quiz scores, fixed every comma, and wrote a conclusion—yet never mentioned Passage B anywhere. What must you fix immediately?',
        choices: [
          'Nothing—strong grammar on Passage A earns full credit.',
          'Add a paragraph analyzing why Passage B\'s sweeping claims and single parking story fail to outweigh Passage A\'s evidence.',
          'Change 96% to "nearly everyone" so it sounds less technical.',
          'Delete your conclusion and add three more commas.'
        ],
        answer: 1,
        coach: [
          'Omitting the second passage violates the prompt and caps Trait 1 at 1 or 0 points.',
          null,
          'Replacing exact figures with vague phrases weakens Trait 1.',
          'Deleting a conclusion hurts Trait 2.'
        ],
        explain: 'Every GED essay must **analyze both passages**—adding a clear critique of Passage B before submitting is essential for Trait 1.'
      },
      {
        type: 'mc', skill: sReviseScore, followUp: true,
        hint: 'Check all three traits against what is described in the draft.',
        stem: 'A practice essay takes a clear stand, analyzes specific evidence from both passages with commentary, follows an intro–2 bodies–conclusion structure with transitions, and contains only two tiny typos in 400 words. Which self-score fits best?',
        choices: [
          '0 on Trait 1, 1 on Trait 2, 0 on Trait 3',
          '2 on Trait 1, 2 on Trait 2, 2 on Trait 3',
          '1 on Trait 1, 0 on Trait 2, 2 on Trait 3',
          '2 on Trait 1, 1 on Trait 2, 0 on Trait 3'
        ],
        answer: 1,
        coach: [
          'Clear position + analyzed evidence from both texts earns 2 on Trait 1.',
          null,
          'Structured intro/body/conclusion + transitions earns 2 on Trait 2.',
          'Only two minor slips across 400 words still earns 2 on Trait 3 (which allows occasional minor errors).'
        ],
        explain: 'A **2-point Trait 3** score does not require perfection—just clear, varied sentences with very few errors—alongside top marks on Traits 1 and 2.'
      },
      {
        type: 'mc', skill: sReviseEdit,
        hint: 'Spot subject-verb agreement, comma splices, fragments, and apostrophe errors.',
        stem: 'Which sentence is **free** of Trait 3 errors?',
        choices: [
          'The two city departments\' saved money because its lights were turned off.',
          'Although Passage 2 raises a fair concern about notice, Passage 1 provides stronger proof.',
          'Neither the resident nor his neighbor cite any City Hall data.',
          'The sandwich shop across the street might lose customers, it is hard to prove.'
        ],
        answer: 1,
        coach: [
          '*Departments\'* adds a wrong apostrophe to a plain plural subject, and *its* disagrees with plural *departments*.',
          null,
          'With *neither ... nor*, the verb agrees with the closer singular noun (*neighbor*), so it should be *cites*.',
          'Two complete sentences joined only by a comma create a comma splice.'
        ],
        explain: 'Choice B pairs an opening clause cleanly with a comma and matches singular subjects with singular verbs (**raises**, **provides**).'
      },
      {
        type: 'multi', skill: sReviseContent,
        hint: 'Select items from Pass 1 (ideas, evidence, explanation, tone) rather than line-level spelling/commas.',
        stem: 'Select **all** questions that belong in **Pass 1 (ideas and organization)** rather than Pass 2 (mechanics).',
        choices: [
          'Did I take a clear stand on which passage is better supported?',
          'Did I spell *separate* and *their* correctly?',
          'Did I explain *why* each cited statistic or anecdote succeeds or fails?',
          'Did I include specific evidence from both passages?',
          'Did I replace comma splices with periods or semicolons?'
        ],
        answer: [0, 2, 3],
        explain: 'Choices A, C, and D check **Trait 1 and Trait 2** argument, coverage, and commentary (Pass 1), whereas spelling (*their*) and comma splices are **Pass 2 (Trait 3)** editing.'
      },
      {
        type: 'mc', skill: sReviseScore,
        hint: 'Check what separates a 1-point Trait 2 essay from a 2-point Trait 2 essay.',
        stem: 'An essay includes good evidence from both passages, yet uses only two massive paragraphs, jumps between Passage 1 and Passage 2 twice without transitions, and ends abruptly with no conclusion. Which trait loses points?',
        choices: [
          'Trait 2: Development and organization',
          'Trait 3: Clarity and command of English only',
          'Neither—paragraph breaks do not affect scoring',
          'Only word count matters if both passages appear'
        ],
        answer: 0,
        coach: [
          null,
          'Jumping organization and a missing conclusion belong to Trait 2, not grammar.',
          'Logical paragraphing, transitions, and having an intro/body/conclusion are explicitly scored in Trait 2.',
          'Word count without organization will not earn 2 points on Trait 2.'
        ],
        explain: 'Lack of paragraph structure, weak transitions, and a missing conclusion directly reduce **Trait 2: Development and organization**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sReviseContent,
        hint: 'Why fix big-picture gaps before commas and spelling?',
        stem: 'During a 5-minute revision, why should **Pass 1 (ideas and structure)** come before **Pass 2 (grammar and spelling)**?',
        choices: [
          'Fixing commas inside a paragraph that missed the second passage wastes precious minutes before you fix the missing argument.',
          'Grammar errors are never graded on the RLA Extended Response.',
          'Pass 1 automatically turns on browser spell check.',
          'Pass 2 requires deleting your thesis statement.'
        ],
        answer: 0,
        coach: [
          null,
          'Grammar is graded under Trait 3—just fix argument gaps first.',
          'Spell check stays off throughout the real exam.',
          'Never delete your thesis during Pass 2.'
        ],
        explain: 'Checking **thesis, two-passage coverage, and commentary first** protects Trait 1 and Trait 2 before you polish individual words.'
      },
      {
        type: 'mc', skill: sReviseContent,
        hint: 'Ask what makes a draft feel complete rather than trailing off.',
        stem: 'If Pass 1 reveals you have 3 minutes left and no conclusion yet, what should you write?',
        choices: [
          'Two to three crisp sentences acknowledging any minor concern from the weaker side and restating why the stronger passage\'s evidence wins.',
          'A brand-new body paragraph about a related news story from last week.',
          'Write "THE END" in capital letters.',
          'Copy your introduction word for word as your final paragraph.'
        ],
        answer: 0,
        coach: [
          null,
          'Never introduce outside news stories, especially in the closing.',
          '"THE END" is informal and provides no synthesis.',
          'Verbatim repetition weakens Trait 2; rephrase your claim cleanly.'
        ],
        explain: 'Even a **2- to 3-sentence conclusion** restating your claim in fresh words completes your Trait 2 structure.'
      },
      {
        type: 'mc', skill: sReviseEdit,
        hint: 'Check subject-verb agreement, *its/it\'s*, and sentence boundaries.',
        stem: 'Which revision fixes the errors in this sentence?\n\n*Neither Passage B nor its supporters provides data, they just repeat rumors.*',
        choices: [
          'Neither Passage B nor its supporters provide data; they just repeat rumors.',
          'Neither Passage B nor it\'s supporters provides data; they just repeat rumors.',
          'Neither Passage B nor its supporters provide data, because they just repeat rumors.',
          'Neither Passage B nor its\' supporters provide data; they just repeat rumors.'
        ],
        answer: 0,
        coach: [
          null,
          '*It\'s* means *it is*, and singular *provides* clashes with plural *supporters*.',
          'Adding *because* reverses the logic (repeating rumors isn\'t the reason they lack data) and adds an unneeded comma.',
          '*Its\'* is not a real word.'
        ],
        explain: 'With *neither ... nor*, the verb agrees with the closer plural subject **supporters (provide)**, ownership uses **its**, and a **semicolon** fixes the comma splice.'
      },
      {
        type: 'mc', skill: sReviseEdit,
        hint: 'Look for a sentence fragment created by splitting an opening clause.',
        stem: 'Which sentence needs a fix during Pass 2 editing?',
        choices: [
          'Because the report spans twelve full months, its findings carry significant weight.',
          'Although the resident experienced one locked door. The city still served residents until 6:00 p.m.',
          'Wait times fell by 13 minutes, and Water Billing ratings improved by nearly a full star.',
          'Passage 1 supports its claim; Passage 2, by contrast, relies on conjecture.'
        ],
        answer: 1,
        coach: [
          'Correct: opening dependent clause + comma + complete main sentence.',
          null,
          'Correct: two complete sentences joined by *, and*.',
          'Correct: two complete sentences joined by a semicolon, with commas around *by contrast*.'
        ],
        explain: '*"Although the resident experienced one locked door."* is a **fragment**; join it to the next sentence with a comma after *door*.'
      },
      {
        type: 'mc', skill: sReviseScore,
        hint: 'Match the three-trait rubric to a 1-point vs. 2-point outcome.',
        stem: 'When self-scoring **Trait 1**, what is the clearest clue that a draft would earn **1 point instead of 2**?',
        choices: [
          'It cites specific evidence from both passages and explains why one side is stronger.',
          'It accurately summarizes both passages yet rarely explains *why* one side\'s evidence is stronger or weaker.',
          'It uses formal transitions like *conversely* and *moreover*.',
          'It has only one minor capitalization typo.'
        ],
        answer: 1,
        coach: [
          'That describes a 2-point Trait 1 essay.',
          null,
          'Transitions improve Trait 2.',
          'A single typo is a minor Trait 3 slip, not a Trait 1 gap.'
        ],
        explain: 'Summarizing without **evaluating the strength of evidence** is the #1 reason drafts cap at 1 point on Trait 1.'
      },
      {
        type: 'mc', skill: sReviseScore,
        hint: 'Remember that the maximum total score on the three-trait guide is 6 (0–2 per trait).',
        stem: 'Under the GED Extended Response scoring guide, what are the **three traits** and their point scale?',
        choices: [
          'Creativity, Vocabulary, and Essay Length (0–5 points each)',
          'Argument & Evidence, Development & Organization, and Clarity & Command of English (0–2 points each)',
          'Spelling, Handwriting, and Speed (0–10 points each)',
          'Personal Opinion, Outside Research, and Grammar (0–3 points each)'
        ],
        answer: 1,
        coach: [
          'Neither creativity nor outside length scores points by itself.',
          null,
          'The essay is typed, and speed is not scored directly.',
          'Personal opinion and outside research are discouraged, not scored.'
        ],
        explain: 'All three traits—**Argument & Evidence**, **Development & Organization**, and **Clarity & Command of English**—are scored on a **0–2 point scale** (6 raw points total).'
      }
    ]
  });
})();
