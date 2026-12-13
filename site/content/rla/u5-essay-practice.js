/* Extra practice · Language Arts Unit 5. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u5-essay.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------- Original paired passages used only in this practice bank ---------- */
  const X_GARDEN = `**Passage A: Turn the Fourth Street Lot Into a Garden** *(Eastside Neighborhood Association)*
For two years, a city-owned lot on Elm Street, about the same size as the empty Fourth Street lot, has served as a community garden. In that time, 52 households have farmed plots there and grown an estimated 6,800 pounds of vegetables. Police calls on that block fell from 31 in the year before the garden to 19 in its second year. The garden's only cost to the city is about $4,500 a year for water.

**Passage B: Downtown Needs Parking, Not Tomatoes** *(Letter from the owner of a nearby shoe repair shop)*
My customers circle the block for ten minutes looking for a space. Anyone who has ever tried to park downtown knows the problem. A garden will attract rats and turn into an eyesore once the volunteers lose interest, which they always do. The Fourth Street lot should be paved for parking.`;

  const X_CAMERAS = `**Passage 1: Keep the Corridor Speed Cameras** *(City Traffic Safety Office)*
Eighteen months ago, the city placed speed cameras at 9 high-crash spots on Ridgeline Avenue and Mill Road, where the limit is 30 mph. Average speeds at those spots fell from 41 mph to 33 mph. Injury crashes dropped from 58 in the 18 months before the cameras to 35 in the 18 months after. At 6 similar intersections without cameras, injury crashes barely changed (44 before, 42 after). By city ordinance, all fine revenue, about $1.2 million so far, is set aside for crosswalk and street-lighting repairs.

**Passage 2: Pull the Plug on Camera Tickets** *(Letter to the editor from a commuter)*
These cameras are a cash grab, plain and simple. I got a ticket in the mail for going 37 in a 30 zone at 6:00 a.m., when there wasn't another car in sight. Everybody I know has gotten one of these tickets. If the city really cared about safety, it would hire more police officers instead of letting a machine mail out bills. Next they'll be putting cameras in our living rooms.`;

  const X_COMPOST = `**Passage 1: Make Curbside Composting Citywide** *(City Sanitation Department)*
A 10-month pilot gave food-scrap bins to 3,000 homes in four neighborhoods. Each week, 61 percent of those homes set out their bins. Household trash weight per home fell 22 percent during the ten-month pilot. Lower landfill fees saved $96,000, and finished compost sold to local landscapers brought in $31,000, more than covering the pilot's $118,000 cost.

**Passage 2: Our Garbage Is Not the City's Business** *(Opinion column by a resident)*
Nobody in my building has time to sort banana peels. Compost bins smell, and the smell brings raccoons; my brother-in-law in another state tried composting and gave up after one summer. The city should fix potholes before it dreams up new programs. Once the city starts telling us what to do with our garbage, where does it end?`;

  const X_LIBRARY = `**Passage 1: Fine-Free Borrowing Is Working** *(Ashford Public Library Board)*
Two years ago, the library stopped charging late fines. Since then, 2,300 people whose cards had been blocked by unpaid fines have returned to the library. The share of overdue items returned within 30 days of the due date slipped only slightly, from 74 percent to 71 percent. The library gave up about $38,000 a year in fines, just 0.6 percent of its budget, and staff now spend 400 fewer hours a year handling fine disputes.

**Passage 2: The Hidden Costs of Ending Fines** *(Ashford County Auditor's Office)*
The cost of replacing items that are never returned rose from $21,000 to $33,000 a year after fines ended. Average waits for popular titles grew from 9 days to 13 days. The board counts 2,300 returning card holders but never tracked whether they actually borrowed anything. The $38,000 in fines had paid for Sunday hours at the Westside branch, and those hours have now been cut.`;

  /* ======================================================================
     Lesson 1: Understanding the Essay Task
     ====================================================================== */
  P('r-essay-prompt', [
    {
      type: 'mc',
      skill: 'Identify what the Extended Response prompt asks',
      stimulus: X_GARDEN,
      stem: `A test-taker drives downtown every day and personally agrees with the shop owner in Passage B. The prompt asks which position is better supported. What should this test-taker's essay do?`,
      choices: [
        `Argue for Passage B, since years of daily experience with downtown parking count as real proof.`,
        `Explain both positions in equal detail and leave the reader to decide which one is stronger.`,
        `Argue that Passage A is better supported, since it reports results from a similar lot while Passage B gives no counts.`,
        `Argue for Passage B and add a paragraph about the writer's own trouble finding a parking space.`
      ],
      answer: 2,
      hint: 'The prompt asks about support on the page, not about whose side you are on.',
      why: [
        `The test-taker's own experience is outside the passages, so it cannot decide which passage is better supported.`,
        `Refusing to choose leaves the essay as a summary, which caps Trait 1.`,
        `Correct: Passage A reports two years of results from a similar lot, while Passage B offers impressions and predictions.`,
        `A personal parking story brings in outside material instead of judging the evidence in the passages.`
      ],
      explain: `The task is the same on every test: judge which passage **proves its case better**. Passage A gives plot counts, a harvest estimate, police-call numbers and a cost. Passage B gives a feeling ("anyone who has ever tried to park"), a prediction about rats and a claim that volunteers "always" quit. The test-taker can still agree with Passage B privately, but the essay must defend Passage A.`
    },
    {
      type: 'mc',
      skill: 'Identify what the Extended Response prompt asks',
      stimulus: X_GARDEN,
      stem: 'Which sentence from a draft essay on this pair goes **off task** by relying on material from outside the passages?',
      choices: [
        `Passage A ties its claim to two years of results from a lot of the same size on Elm Street.`,
        `In my own neighborhood, a community garden became a dumping ground within a year.`,
        `Passage B predicts that volunteers will lose interest but gives no example from Elm Street.`,
        `The only city cost Passage A reports is about $4,500 a year for water.`
      ],
      answer: 1,
      hint: 'Ask of each sentence: could a reader check it against the two passages?',
      why: [
        `This sentence uses a detail from Passage A, so it stays on task.`,
        `Correct: a garden in the writer's own neighborhood is outside evidence, which the prompt does not ask for.`,
        `This sentence evaluates Passage B's prediction using the passages, so it stays on task.`,
        `This sentence reports a figure from Passage A, so it stays on task.`
      ],
      explain: `The prompt asks you to use evidence **from both passages**. A story about a garden near the writer's home cannot be checked against either text, and it does not show which passage is better supported. The other three sentences all point to details a reader can find on the page.`
    },
    {
      type: 'mc',
      skill: 'Understand how the three traits score your essay',
      stem: `A draft clearly argues that one passage is better supported, uses evidence from both passages and has almost no grammar errors. However, it calls one author "kinda clueless," uses phrases like "the cops" and "totally sketchy" and includes a joke in the middle of a body paragraph. Which trait is most affected?`,
      choices: [
        'Trait 2: Development and organization',
        'Trait 3: Clarity and command of English',
        'Trait 1: Argument and evidence',
        'None of the traits, because tone is not scored'
      ],
      answer: 0,
      hint: 'Look at the scoring table again: which trait includes formal tone?',
      why: [
        'Correct: Trait 2 includes using a formal tone suited to the purpose, and slang and jokes break it.',
        `The grammar is nearly clean, so the main problem is not standard English usage.`,
        `The draft takes a clear position and uses evidence from both passages, so the argument itself holds up.`,
        `Tone is part of Trait 2, so slang and jokes can cost points.`
      ],
      explain: `Grammar can be correct while the **tone** is wrong. Slang, insults and jokes make the essay sound casual. That falls under **Trait 2**, which covers organization, development and a formal style. Trait 1 is fine here because the writer takes a stand and uses evidence from both passages.`
    },
    {
      type: 'drag',
      skill: 'Understand how the three traits score your essay',
      stem: 'Sort each draft problem into the trait it hurts most.',
      items: [
        'Never says which passage is better supported',
        'Ignores Passage B completely',
        'Body paragraphs jump between ideas with no transitions',
        `Several run-on sentences and "there" used in place of "their"`,
        'No conclusion; the essay stops in the middle of a point',
        'Frequent subject-verb agreement errors'
      ],
      targets: [
        { label: 'Trait 1: Argument and evidence', answer: [0, 1] },
        { label: 'Trait 2: Development and organization', answer: [2, 4] },
        { label: 'Trait 3: Clarity and command of English', answer: [3, 5] }
      ],
      hint: 'Trait 1 is what you argue, Trait 2 is how you arrange it, Trait 3 is how correctly you write each sentence.',
      explain: `**Trait 1** problems are about the argument: no clear position, or only one passage covered. **Trait 2** problems are about structure: missing transitions or a missing conclusion. **Trait 3** problems are sentence-level errors: run-ons, confused words and subject-verb agreement.`
    },
    {
      type: 'mc',
      skill: 'Budget the 45-minute writing window',
      stem: `At minute 30 of the 45-minute essay, a test-taker has typed an introduction and one body paragraph on the stronger passage. A second body paragraph and a conclusion still need to be written. What is the best plan for the remaining 15 minutes?`,
      choices: [
        'Skip the second body paragraph and write a long conclusion that covers everything instead.',
        'Go back and rewrite the introduction so it sounds more impressive before moving on.',
        'Keep adding to the second body paragraph until time runs out, skipping the conclusion and proofreading.',
        'Write the second body paragraph in about 8 minutes, add a short conclusion and save the last 5 minutes to proofread.'
      ],
      answer: 3,
      hint: 'Which plan still finishes all four parts and leaves time to edit?',
      why: [
        `Without a paragraph on the weaker passage, the essay never analyzes both sides, which hurts Trait 1.`,
        `Rewriting a finished introduction uses up time the unwritten paragraphs need.`,
        `Skipping the conclusion hurts Trait 2, and skipping proofreading leaves Trait 3 errors with spell check off.`,
        `Correct: this finishes every part and still leaves time for a final check.`
      ],
      explain: `Fifteen minutes is enough for about 8 minutes on Body 2, about 2 minutes on a 2–3 sentence conclusion and 5 minutes to revise and edit. That finishes the structure (Trait 2), covers both passages (Trait 1) and leaves time to catch errors (Trait 3).`
    },
    {
      type: 'fill',
      skill: 'Budget the 45-minute writing window',
      stem: `You plan to spend 10 minutes reading the passages, 7 minutes outlining and the last 5 minutes revising and editing. How many minutes does that leave for drafting the essay?`,
      answer: [23],
      unit: 'minutes',
      hint: 'Start with 45 and subtract every planned step except drafting.',
      explain: `45 − 10 − 7 − 5 = **23 minutes** for drafting. That is enough time for an introduction, two body paragraphs and a short conclusion if your outline is ready.`
    },
    {
      type: 'multi',
      skill: 'Navigate the essay screen and scoring rules',
      stem: 'Which statements about the GED Extended Response screen are true? Select all that apply.',
      choices: [
        'You can highlight words in the passages while you read.',
        'Spelling errors are underlined in your essay box as you type.',
        'The paragraphs in each passage are numbered.',
        'You can copy a sentence from a passage and paste it into your essay.',
        'You can cut and paste a sentence you typed to move it within your own essay.'
      ],
      answer: [0, 2, 4],
      hint: 'Remember what the screen gives you (reading tools) and what it takes away (writing shortcuts from the passages).',
      why: [
        'True: the on-screen highlighter works on the passages.',
        'False: spell check is turned off, so nothing marks misspelled words.',
        'True: numbered paragraphs help you find and cite evidence.',
        'False: passage text cannot be copied into the essay box, so retype short quotes.',
        'True: cut, copy and paste work on text you typed yourself.'
      ],
      explain: `The screen gives you a **highlighter** and **numbered paragraphs**. It has **no spell check** and does **not** let you paste passage text into your essay. You can still cut and paste your own sentences, which helps when you reorder ideas during revision.`
    },
    {
      type: 'mc',
      skill: 'Navigate the essay screen and scoring rules',
      stem: `After the trait scores are added and doubled, an essay earns **8 raw points**. Which set of trait scores (Trait 1, Trait 2, Trait 3) could produce that result?`,
      choices: [
        '1, 1, 1',
        '2, 1, 1',
        '2, 2, 1',
        '4, 2, 2'
      ],
      answer: 1,
      hint: 'Each trait is scored from 0 to 2. Add the three scores, then double the sum.',
      why: [
        '1 + 1 + 1 = 3, which doubles to 6 raw points, not 8.',
        'Correct: 2 + 1 + 1 = 4, and 4 doubled is 8 raw points.',
        '2 + 2 + 1 = 5, which doubles to 10 raw points.',
        'These add to 8 without doubling, but no trait can score 4. Each trait tops out at 2.'
      ],
      explain: `Each trait is worth **0 to 2** points, so the sum is at most 6. That sum is doubled, for a maximum of 12 raw points. To reach 8 after doubling, the traits must add to 4, as in **2, 1, 1**. Choice D adds to 8 only by breaking the 0–2 limit.`
    }
  ]);

  /* ======================================================================
     Lesson 2: Analyzing the Two Arguments
     ====================================================================== */
  P('r-essay-analyze', [
    {
      type: 'mc',
      skill: 'Distinguish strong evidence from weak appeals',
      stimulus: X_CAMERAS,
      stem: `A critic might say crashes were falling everywhere in the city anyway. Which detail from Passage 1 best answers that objection?`,
      choices: [
        'Fine revenue of about $1.2 million is set aside for crosswalk and lighting repairs.',
        'The cameras were placed at 9 high-crash spots on Ridgeline Avenue and Mill Road.',
        'Average speeds at the camera spots fell from 41 mph to 33 mph.',
        'At 6 similar intersections without cameras, injury crashes barely changed, going from 44 to 42.'
      ],
      answer: 3,
      hint: 'To rule out a citywide trend, you need to know what happened at places with no cameras.',
      why: [
        `Where the money goes answers the "cash grab" charge, not whether crashes would have dropped anyway.`,
        `This tells where the cameras went, but not whether they caused the change.`,
        `Lower speeds are strong evidence, but they do not show what happened at intersections without cameras.`,
        `Correct: similar intersections without cameras serve as a comparison group, and their crash numbers stayed almost flat.`
      ],
      explain: `A **comparison group** is the strongest answer to "it was happening anyway." Crashes at camera sites fell from 58 to 35, but at similar sites without cameras they barely moved (44 to 42). That pattern points to the cameras, not a citywide trend. The speed drop is useful evidence too, but it cannot rule out the trend by itself.`
    },
    {
      type: 'drag',
      skill: 'Distinguish strong evidence from weak appeals',
      stem: 'Sort each detail from two different essay prompts into **Strong, verifiable evidence** or **Weak appeal**.',
      items: [
        'Injury crashes fell from 58 to 35 over 18 months',
        `"Everybody I know has gotten one of these tickets"`,
        'Trash weight per home fell 22 percent across 3,000 pilot homes',
        'A brother-in-law in another state gave up composting after one summer',
        'Compost sold to landscapers brought in $31,000',
        `"Next they'll be putting cameras in our living rooms"`
      ],
      targets: [
        { label: 'Strong, verifiable evidence', answer: [0, 2, 4] },
        { label: 'Weak appeal', answer: [1, 3, 5] }
      ],
      hint: 'Could someone check the detail against records? Or does it rest on one person, a group of friends or a fear?',
      explain: `Crash counts, measured trash weight and compost sales are **records someone could check**. "Everybody I know" is a hasty generalization, one relative in another state is a single anecdote, and "cameras in our living rooms" is a fear with no evidence behind it.`
    },
    {
      type: 'mc',
      skill: 'Spot faulty reasoning and missing proof',
      stimulus: X_CAMERAS,
      stem: `Passage 2 ends with "Next they'll be putting cameras in our living rooms." What reasoning flaw does this sentence show?`,
      choices: [
        'A slippery-slope claim that predicts an extreme result with no evidence connecting it to traffic cameras',
        `An attack on motives that questions the Traffic Safety Office's honesty`,
        'A false analogy that compares two unlike kinds of work',
        'A statistic taken out of context from the crash records'
      ],
      answer: 0,
      hint: 'The writer jumps from one policy to a much more extreme one. What is that leap called?',
      why: [
        'Correct: the writer leaps from road cameras to home surveillance without showing any step between them.',
        `The "cash grab" sentence attacks motives; this sentence predicts an extreme future instead.`,
        'No two jobs or settings are compared in this sentence.',
        'The sentence uses no numbers at all.'
      ],
      explain: `A **slippery slope** claims that one step will lead to an extreme result without showing how. Nothing in either passage links traffic cameras on two roads to cameras inside homes. In an essay, name the flaw and point out the missing link.`
    },
    {
      type: 'multi',
      skill: 'Spot faulty reasoning and missing proof',
      stimulus: X_CAMERAS,
      stem: 'Which statements accurately describe reasoning flaws in **Passage 2**? Select all that apply.',
      choices: [
        'It offers a false choice, as if the city must pick either cameras or more police officers.',
        'It relies on an 18-month before-and-after crash comparison.',
        `It generalizes from one ticket and "everybody I know" to the whole program.`,
        `It calls the cameras a "cash grab" without addressing the rule that fine money goes to crosswalk and lighting repairs.`,
        'It cites crash numbers from intersections without cameras.'
      ],
      answer: [0, 2, 3],
      hint: 'Two of the choices describe evidence from Passage 1, not flaws in Passage 2.',
      why: [
        'True: the city could use both cameras and officers, so the either-or framing is a false choice.',
        'False: the before-and-after comparison is evidence from Passage 1.',
        'True: one ticket and a circle of friends cannot show how the program works citywide.',
        `True: the motive attack ignores Passage 1's ordinance about how fine money is spent.`,
        'False: the comparison intersections are evidence from Passage 1.'
      ],
      explain: `Passage 2 uses a **false choice** (cameras or police), a **hasty generalization** (one ticket, "everybody I know") and an **attack on motives** ("cash grab") that ignores where the money goes. The crash comparisons belong to Passage 1, so they are not Passage 2's flaws.`
    },
    {
      type: 'mc',
      skill: 'Compare both sides objectively',
      stimulus: X_CAMERAS,
      stem: 'Which statement weighs **both** passages most objectively?',
      choices: [
        'Passage 2 is better supported because camera tickets cost hardworking drivers real money.',
        `Passage 1 is better supported by crash records and a comparison group, though Passage 2's 6:00 a.m. ticket raises a fair question about when cameras should operate.`,
        'Both passages are equally supported because both writers say they care about road safety.',
        `Passage 1 is right, and Passage 2's writer is simply angry about getting caught speeding.`
      ],
      answer: 1,
      hint: 'Look for a judgment based on evidence that also treats the other side fairly.',
      why: [
        `This repeats Passage 2's complaint without weighing either passage's evidence.`,
        `Correct: it judges by evidence quality and fairly notes one reasonable point from Passage 2.`,
        'Caring about safety is not evidence; one side has records and the other has a single ticket.',
        `Dismissing the writer as angry attacks the person, which is the same flaw the essay should be pointing out.`
      ],
      explain: `An objective comparison names **why** one side's support is stronger (crash records plus a comparison group) and still treats the other side fairly. Passage 2's early-morning ticket does raise a reasonable question about enforcement hours, even though one ticket cannot outweigh 18 months of data.`
    },
    {
      type: 'mc',
      skill: 'Compare both sides objectively',
      stimulus: X_COMPOST,
      stem: 'Which sentence judges the **quality of support** rather than expressing a personal preference?',
      choices: [
        'Composting food scraps sounds unpleasant, so Passage 2 makes more sense.',
        'Passage 1 is better because a city department wrote it, and the city knows best.',
        `Even a reader who dislikes sorting food scraps must admit that Passage 1 measures participation, trash weight and net savings, while Passage 2 offers a relative's experience in another state.`,
        'Passage 2 is better because fixing potholes matters more than composting.'
      ],
      answer: 2,
      hint: 'Which sentence would still hold up for a reader who dislikes composting?',
      why: [
        `"Sounds unpleasant" is a personal reaction, not an evaluation of evidence.`,
        `Trusting a source only because of who wrote it skips the evidence; credibility helps but does not replace proof.`,
        `Correct: it sets personal taste aside and compares the types of proof each passage offers.`,
        `This adopts the columnist's priority without asking whether the columnist proved anything.`
      ],
      explain: `Choice C separates feelings from evidence. Passage 1 reports **61% weekly participation, a 22% drop in trash weight and savings that cover the pilot's cost**. Passage 2 offers one relative's experience in a different state. Choices A and D are preferences, and B leans on authority instead of evidence.`
    },
    {
      type: 'mc',
      skill: 'Weigh closely balanced arguments and credibility',
      stimulus: X_LIBRARY,
      stem: 'Both passages use real figures. Which reason gives a writer the strongest case for defending **Passage 2** as better supported?',
      choices: [
        `Passage 2 measures costs that Passage 1 leaves out, such as replacement costs rising from $21,000 to $33,000 and longer waits for popular titles, and it notes that the board never tracked whether returning card holders borrowed anything.`,
        `Passage 2 comes from the auditor's office, so its conclusions must be correct whatever the numbers show.`,
        'Passage 1 contains no numbers, so any passage with figures wins automatically.',
        'Passage 2 proves the library would be better off closing the Westside branch entirely.'
      ],
      answer: 0,
      hint: 'A strong defense uses what Passage 2 measured and what Passage 1 failed to measure.',
      why: [
        `Correct: it points to costs Passage 1 left out and a gap in how Passage 1 measured success.`,
        'An auditor is a credible source, but credibility alone does not prove a conclusion; the essay still has to weigh the figures.',
        'Passage 1 reports several figures (2,300 card holders, 74% to 71%, $38,000, 400 hours).',
        'Passage 2 never argues for closing a branch, so this goes beyond the text.'
      ],
      explain: `When both sides use data, the strongest defense shows what one side **measured that the other left out**. Passage 2 adds rising replacement costs, longer waits and lost Sunday hours. It also shows that "2,300 returning card holders" may not mean 2,300 active borrowers. A writer could also defend Passage 1, but the defense has to work this way, through the evidence.`
    },
    {
      type: 'mc',
      skill: 'Weigh closely balanced arguments and credibility',
      stimulus: X_LIBRARY,
      stem: 'Even a writer who defends **Passage 1** should acknowledge one genuine weakness in it. Which one?',
      choices: [
        'Passage 1 offers no data at all about returns or costs.',
        'Passage 1 admits that fine revenue made up more than half of the library budget.',
        'Passage 1 reports that Sunday hours at the Westside branch were cut.',
        `Its own figures show on-time returns slipping from 74% to 71%, and the board reporting the results is the same group that adopted the policy.`
      ],
      answer: 3,
      hint: 'Look for a weakness inside Passage 1 itself: its own numbers and who is reporting them.',
      why: [
        'Passage 1 does report data on returns, fines and staff time.',
        'Passage 1 says fines were only 0.6 percent of the budget, not more than half.',
        'The cut in Sunday hours is reported in Passage 2, not Passage 1.',
        `Correct: the small drop in returns is a real cost, and the board has a stake in showing its own policy works.`
      ],
      explain: `A fair essay admits real limits on its own side. Passage 1's figures show a **small decline in returns (74% → 71%)**. The **board that made the policy** is also the group grading it. Naming these limits and then explaining why Passage 1 still holds up overall makes the essay more convincing.`
    }
  ]);

  /* ======================================================================
     Lesson 3: Planning Your Essay
     ====================================================================== */
  P('r-essay-plan', [
    {
      type: 'mc',
      skill: 'Write a clear, passage-based claim',
      stimulus: X_COMPOST,
      stem: 'Which thesis statement is strongest for an essay on the curbside composting passages?',
      choices: [
        'Curbside composting has both supporters and critics, and each passage raises points that are worth thinking about carefully.',
        'Passage 2 is better supported because the city should repair its potholes before it starts any new programs.',
        'Passage 1 is better supported because composting food scraps is good for the planet and for future generations.',
        `Passage 1 makes the better-supported case with pilot data on participation, trash and savings, while Passage 2 relies on one relative's story.`
      ],
      answer: 3,
      hint: 'A strong thesis names the winning passage, says what makes its support strong and says what the other side lacks.',
      why: [
        'This sits on the fence and never says which passage is better supported.',
        `This repeats the columnist's priority without judging whether Passage 2 proved anything.`,
        `This picks the right passage but for an outside reason (the planet), not the passage's evidence.`,
        'Correct: it chooses a side, names the type of proof and previews the weakness of the other side.'
      ],
      explain: `A focused claim does three jobs: it **chooses** the better-supported passage, it names **what kind of evidence** makes it strong and it previews **why the other side falls short**. Choice C picks Passage 1 but supports it with an outside opinion, so it would not guide body paragraphs built on passage evidence.`
    },
    {
      type: 'dropdown',
      skill: 'Write a clear, passage-based claim',
      stimulus: X_GARDEN,
      stem: 'Build a strong thesis for the garden-versus-parking essay.\n\nAlthough [[0]], Passage A is better supported because [[1]], whereas Passage B [[2]].',
      blanks: [
        { options: ['I personally prefer gardens to parking lots', 'Passage B raises a real concern about downtown parking', 'gardens are always better for a city than parking lots'], answer: 1 },
        { options: ['vegetables are healthier than fast food', 'it was written by a neighborhood association', 'it reports two years of results from a similar lot, including plot use and police calls'], answer: 2 },
        { options: ['uses far too many numbers to follow', 'relies on a shop owner\'s impressions and a claim that volunteers "always" quit', 'is shorter and less interesting than Passage A'], answer: 1 }
      ],
      hint: 'Each blank should point to something in the passages, not to your own opinion.',
      explain: `**Blank 1:** A fair concession names the other side's real concern (parking). Personal preference and sweeping claims do not belong in a thesis. **Blank 2:** The reason should be the **evidence** (two years of results on a similar lot), not who wrote it or an outside health fact. **Blank 3:** Name Passage B's actual weakness: impressions and an "always" generalization. Passage B uses no numbers, and length does not measure support.`
    },
    {
      type: 'mc',
      skill: 'Select balanced evidence from both passages',
      stimulus: X_COMPOST,
      stem: 'Which set of scratch-paper notes gives the most **balanced** evidence for the two body paragraphs?',
      choices: [
        'P1: 3,000 homes, four neighborhoods | P2: potholes need fixing',
        `P1: 61% weekly set-out, trash −22%, $96k + $31k covers $118k cost | P2: relative in another state, "where does it end?" with no evidence`,
        'P1: 61% weekly set-out, trash −22%, $31k compost sales | P2: skip, since it has no numbers',
        'P1: composting helps the planet | P2: my building has no room for bins'
      ],
      answer: 1,
      hint: `You need the stronger side's best proof AND the weaker side's specific gaps.`,
      why: [
        `These notes are background details; they do not capture Passage 1's strongest results or Passage 2's reasoning gaps.`,
        `Correct: strong measured results from Passage 1 are paired with specific flaws in Passage 2.`,
        'Skipping Passage 2 breaks the rule to analyze both positions.',
        'Both notes are outside opinions, not evidence from the passages.'
      ],
      explain: `Good notes list **2–3 specific strengths** from the stronger passage and **2–3 specific gaps** in the weaker one. Choice B does both: participation, trash reduction and savings from Passage 1, and an out-of-state anecdote plus a fear with no evidence from Passage 2.`
    },
    {
      type: 'multi',
      skill: 'Select balanced evidence from both passages',
      stimulus: X_GARDEN,
      stem: 'You are planning Body 2 on why **Passage B** is weakly supported. Which notes belong there? Select all that apply.',
      choices: [
        '52 households farmed plots on Elm Street',
        `"Anyone who has ever tried to park downtown knows" is offered in place of parking counts`,
        'Police calls fell from 31 to 19',
        'Predicts rats with no example from the Elm Street garden',
        `Says volunteers "always" lose interest, though the Elm Street garden has lasted two years`
      ],
      answer: [1, 3, 4],
      hint: 'Body 2 is about Passage B. Two of these notes are strengths of Passage A.',
      why: [
        `This is a strength of Passage A and belongs in Body 1.`,
        'Belongs: an appeal to what "anyone knows" replaces actual data on parking.',
        `This is a strength of Passage A and belongs in Body 1.`,
        'Belongs: the rat claim is a prediction with no supporting example.',
        `Belongs: the "always" claim is a sweeping generalization that Passage A's two-year garden contradicts.`
      ],
      explain: `Body 2 notes should name **specific weaknesses in Passage B**: an appeal to common knowledge, an unsupported prediction and an "always" generalization. The plot count and police calls are Passage A's evidence and belong in Body 1.`
    },
    {
      type: 'drag',
      skill: 'Build a five-minute essay outline',
      stimulus: X_CAMERAS,
      stem: 'Place each outline note in the paragraph where it belongs in a four-paragraph essay that defends Passage 1.',
      items: [
        'Topic: city debate over speed cameras on two corridor roads',
        'Thesis: Passage 1 better supported (crash records + comparison sites vs. one ticket)',
        'Speeds 41 → 33 mph; injury crashes 58 → 35',
        'Sites without cameras nearly flat (44 → 42)',
        `One 6:00 a.m. ticket + "everybody I know" = hasty generalization`,
        `"Cash grab" ignores the rule sending fines to crosswalk repairs`,
        'Fair point about early-morning enforcement; restate thesis'
      ],
      targets: [
        { label: 'Paragraph 1: Introduction', answer: [0, 1] },
        { label: 'Paragraph 2: Body 1 (stronger side)', answer: [2, 3] },
        { label: 'Paragraph 3: Body 2 (weaker side)', answer: [4, 5] },
        { label: 'Paragraph 4: Conclusion', answer: [6] }
      ],
      hint: 'Each paragraph has one job: set up and claim, prove the stronger side, test the weaker side, then close.',
      explain: `The **introduction** sets up the topic and states the thesis. **Body 1** holds Passage 1's measured results, including the comparison sites. **Body 2** names Passage 2's specific flaws. The **conclusion** offers a fair concession and restates the claim.`
    },
    {
      type: 'mc',
      skill: 'Build a five-minute essay outline',
      stimulus: X_COMPOST,
      stem: `Review this outline for the composting essay:\n\n- *Intro: Passage 1 is better supported.*\n- *Body 1: Passage 1's 22% trash drop and savings that cover the cost.*\n- *Body 2: Passage 2's raccoon fear and out-of-state relative.*\n- *Body 3: Why potholes in our city matter more than composting.*\n- *Conclusion: Restate the thesis.*\n\nWhat is the biggest planning problem?`,
      choices: [
        'Five paragraphs is too many for a 45-minute essay.',
        'Body 2 should come before Body 1 so the weaker side is discussed first.',
        `Body 3 drifts into the writer's own policy opinion instead of evaluating either passage's evidence.`,
        'The outline should leave out Passage 2 because it has no numbers.'
      ],
      answer: 2,
      hint: `Check each paragraph's job. Does every one of them evaluate evidence from the passages?`,
      why: [
        'Strong essays often run 4–7 paragraphs, so five is fine.',
        'Either order can work; leading with the stronger side is a common, clear choice.',
        `Correct: Body 3 argues the writer's own priorities instead of analyzing the passages.`,
        'Leaving out Passage 2 would break the rule to analyze both positions.'
      ],
      explain: `Every body paragraph should **evaluate evidence from the passages**. Body 3 turns into the writer's own argument about potholes. Cut it, or turn it into analysis: Passage 2 says potholes matter more but offers no repair costs or data to support that ranking.`
    },
    {
      type: 'mc',
      skill: 'Organize block vs. point-by-point outlines',
      stimulus: X_LIBRARY,
      stem: 'Which body-paragraph plan uses **point-by-point** organization for the library fines essay?',
      choices: [
        `Body 1 (Cost): weigh Passage 1's $38,000 in lost fines and 400 saved staff hours against Passage 2's rising replacement costs. Body 2 (Access): weigh 2,300 returning card holders against longer waits and lost Sunday hours.`,
        'Body 1: everything the Library Board reports. Body 2: everything the County Auditor reports.',
        'Body 1: all the numbers from both passages in one list. Body 2: a personal story about an overdue book.',
        'One long body paragraph about Passage 2 only, followed by the conclusion.'
      ],
      answer: 0,
      hint: 'Point-by-point paragraphs are named for a shared issue, and both passages appear in each one.',
      why: [
        'Correct: each paragraph is built around one criterion and compares both passages on it.',
        'Covering one passage per paragraph is block organization, not point-by-point.',
        'An unsorted list and a personal story give no criterion and no analysis.',
        'Covering only one passage skips half the prompt and is not a comparison.'
      ],
      explain: `**Point-by-point** organization builds each body paragraph around one **shared criterion**, such as cost or access, and compares both passages inside it. This pair fits that method well because both passages measure costs and both measure patron access.`
    },
    {
      type: 'mc',
      skill: 'Organize block vs. point-by-point outlines',
      stimulus: X_LIBRARY,
      stem: `In a point-by-point essay, the **Patron Access** paragraph opens with Passage 1's 2,300 returning card holders. Which detail from Passage 2 belongs in the same paragraph?`,
      choices: [
        'Replacement costs rose from $21,000 to $33,000 a year.',
        'Average waits for popular titles grew from 9 days to 13 days.',
        'The fines had made up only 0.6 percent of the budget.',
        'Staff spend 400 fewer hours a year on fine disputes.'
      ],
      answer: 1,
      hint: `Choose the Passage 2 detail about how easily people can get and use library materials.`,
      why: [
        'Replacement costs are a budget detail and belong in the Cost paragraph.',
        'Correct: longer waits measure how easily patrons get books, which directly answers the returning-card-holder claim.',
        `The 0.6 percent figure comes from Passage 1 and is a budget detail.`,
        `Staff hours come from Passage 1 and describe cost and workload, not patron access.`
      ],
      explain: `Point-by-point paragraphs pair **matching evidence** from both sides. More people returned (Passage 1), but popular titles now take longer to get (Passage 2). Both details measure access, so they belong together. The other choices are cost details or come from Passage 1.`
    }
  ]);

  /* ======================================================================
     Lesson 4: Writing Your Essay
     ====================================================================== */
  P('r-essay-write', [
    {
      type: 'mc',
      skill: 'Draft a clear introduction and conclusion',
      stimulus: X_GARDEN,
      stem: 'Which **conclusion** best closes an essay arguing that Passage A is better supported?',
      choices: [
        `Ultimately, the shop owner is right that downtown parking deserves attention, yet Passage A builds the stronger case by pointing to two years of results on a similar lot rather than impressions and predictions.`,
        'In addition, the city should build a five-story parking garage on Main Street to solve the parking problem for good.',
        'In conclusion, as I said before, Passage A is better and Passage B is not as good.',
        'To sum up, the shop owner only cares about making money and does not care about the neighborhood.'
      ],
      answer: 0,
      hint: 'A strong conclusion makes a fair concession, restates the claim in fresh words and adds nothing new.',
      why: [
        'Correct: it concedes a fair point, restates the claim and names the kinds of evidence on each side.',
        'This introduces a brand-new proposal that neither passage discusses.',
        `This repeats the claim with filler ("as I said before") and gives no reason.`,
        `This attacks the writer's motives instead of evaluating the evidence.`
      ],
      explain: `A good conclusion is short. It **acknowledges** the other side's real concern, then **restates** why the stronger passage wins, using the types of proof already discussed. Do not add new proposals, repeat yourself with filler or attack an author.`
    },
    {
      type: 'drag',
      skill: 'Draft a clear introduction and conclusion',
      stimulus: X_CAMERAS,
      stem: 'Sort each sentence into the paragraph where it fits best.',
      items: [
        'Residents disagree about whether speed cameras make two busy corridor roads safer.',
        'Passage 1 presents the better-supported position because it compares crash records at sites with and without cameras.',
        `Taken together, these crash records outweigh one commuter's frustration with a single early-morning ticket.`,
        'The city may still want to review when cameras operate, but the evidence favors keeping them in place.'
      ],
      targets: [
        { label: 'Introduction', answer: [0, 1] },
        { label: 'Conclusion', answer: [2, 3] }
      ],
      hint: `An introduction sets up the debate and states the claim. A conclusion sums up and gives a final, fair takeaway.`,
      explain: `The **introduction** opens with a neutral setup of the debate and ends with the thesis. The **conclusion** uses wrap-up signals like "Taken together," offers a fair concession and restates the judgment.`
    },
    {
      type: 'mc',
      skill: 'Build analytical body paragraphs with evidence',
      stimulus: X_CAMERAS,
      stem: `A body paragraph says: *"Passage 1 reports that injury crashes fell from 58 to 35."* Which next sentence adds the strongest **analysis**?`,
      choices: [
        'Crashes are dangerous and can cause serious, lasting injuries to drivers and pedestrians.',
        `Because six similar intersections without cameras saw almost no change (44 to 42), this drop points to the cameras rather than a citywide trend.`,
        'Passage 1 also says that fine revenue has reached about $1.2 million so far.',
        'This proves that speed cameras will eventually end all crashes across the entire city.'
      ],
      answer: 1,
      hint: 'Analysis explains what the number proves, and why a reader should trust that conclusion.',
      why: [
        `This is a general fact that does not evaluate the passage's evidence.`,
        'Correct: it uses the comparison group to explain why the drop is meaningful.',
        'This adds another fact without explaining the first one.',
        'This overstates the evidence; 18 months on two roads cannot prove an end to all crashes.'
      ],
      explain: `The formula is **evidence + explanation**. Choice B explains why the 58 → 35 drop counts as proof: similar sites without cameras did not improve. Choice D does explain, but it claims far more than the data shows.`
    },
    {
      type: 'mc',
      skill: 'Build analytical body paragraphs with evidence',
      stimulus: X_COMPOST,
      stem: 'Which sentence would work best as the **topic sentence** of a body paragraph about the weaker passage?',
      choices: [
        'Passage 2 is an opinion column written by a city resident.',
        'Many cities around the country have tried composting programs over the years.',
        'I disagree with Passage 2 because my family composts and has never seen a raccoon.',
        `Passage 2, by contrast, rests on one relative's experience and fears about the future rather than any local data.`
      ],
      answer: 3,
      hint: `A topic sentence states the paragraph's main point about the evidence.`,
      why: [
        'This describes the source but makes no point about its support.',
        'This brings in outside background and never mentions either passage.',
        `This uses the writer's own experience, which is outside evidence.`,
        `Correct: it signals the contrast and names the paragraph's main point about Passage 2's weak support.`
      ],
      explain: `A strong topic sentence tells the reader what the paragraph will prove. Choice D uses a contrast signal ("by contrast") and names Passage 2's two weaknesses, a single anecdote and unsupported fears. Those are the points the rest of the paragraph will explain.`
    },
    {
      type: 'dropdown',
      skill: 'Connect ideas with transitions and formal tone',
      stimulus: X_COMPOST,
      stem: 'Choose the best transition for each blank.\n\nPassage 1 reports that household trash weight fell 22 percent. [[0]], the city earned $31,000 by selling the finished compost. [[1]], Passage 2 offers no figures at all. [[2]], the columnist predicts raccoon problems based on a relative\'s experience in another state.',
      blanks: [
        { options: ['However', 'In addition', 'For example'], answer: 1 },
        { options: ['In contrast', 'Similarly', 'As a result'], answer: 0 },
        { options: ['Therefore', 'In conclusion', 'For instance'], answer: 2 }
      ],
      hint: 'Decide what each sentence does: add another point, switch sides or give an example.',
      explain: `**Blank 1:** The compost sales add a second strength of Passage 1, so **In addition** fits. *However* would wrongly signal a contrast. **Blank 2:** The paragraph switches to the weaker passage, so **In contrast** fits. *Similarly* would suggest the passages agree. **Blank 3:** The raccoon prediction is one example of Passage 2's missing figures, so **For instance** fits. *Therefore* would suggest a result that does not follow.`
    },
    {
      type: 'mc',
      skill: 'Connect ideas with transitions and formal tone',
      stimulus: X_CAMERAS,
      stem: `Which revision turns this draft sentence into **formal, objective** essay tone?\n\n*Draft:* "The guy in Passage 2 is basically just mad he got a ticket, lol."`,
      choices: [
        'The guy who wrote Passage 2 is pretty much just upset about getting a ticket.',
        'Honestly, I think the writer of Passage 2 is mad, which is understandable!',
        `Passage 2 builds its case largely on the writer's frustration with a single ticket.`,
        'The writer of Passage 2 is clearly a reckless driver who deserved the ticket.'
      ],
      answer: 2,
      hint: 'Formal tone removes slang and first-person filler, and an objective tone also avoids attacking the writer.',
      why: [
        `"The guy" and "pretty much" are still casual.`,
        `"Honestly, I think" is first-person filler, and the exclamation point sounds casual.`,
        'Correct: it is formal and judges the support, not the person.',
        'The wording sounds formal, but it attacks the writer with a claim the passage does not support.'
      ],
      explain: `Formal tone means **no slang or filler**, and objective tone means **judging the evidence, not the person**. Choice C does both. Choice D sounds formal but makes an unsupported personal attack, which weakens the essay.`
    },
    {
      type: 'mc',
      skill: 'Quote, paraphrase, and cite sources accurately',
      stimulus: X_CAMERAS,
      stem: 'Which sentence uses a **short direct quote** from Passage 1 most effectively to answer Passage 2?',
      choices: [
        `Passage 2 calls the program a "cash grab," yet Passage 1 notes that fine money is "set aside for crosswalk and street-lighting repairs," which weakens the claim that the city is profiting.`,
        'By city ordinance, all fine revenue, about $1.2 million so far, is set aside for crosswalk and street-lighting repairs.',
        `"Set aside for crosswalk and street-lighting repairs." This is what happens to the money.`,
        'Passage 1 admits that the cameras are mostly about raising money for the city.'
      ],
      answer: 0,
      hint: `Look for a brief quote inside your own sentence, credited to a passage and followed by an explanation.`,
      why: [
        `Correct: it credits both passages, keeps the quote short and explains what the quote proves.`,
        'This copies the passage almost word for word without quotation marks or credit.',
        'The quote stands alone with no source named and only a vague comment after it.',
        `This misrepresents Passage 1, which says the money goes to repairs.`
      ],
      explain: `Strong quoting keeps the exact words **short**, names the **source** and adds **your explanation**. Choice A uses the quote to answer Passage 2's "cash grab" charge directly. Choice B is plagiarism, and choice D gets the passage wrong.`
    },
    {
      type: 'multi',
      skill: 'Quote, paraphrase, and cite sources accurately',
      stimulus: 'Original sentence (Passage 1, City Sanitation Department): "Household trash weight per home fell 22 percent during the ten-month pilot."',
      stem: 'Which sentences use this evidence accurately **and** give proper credit without plagiarizing? Select all that apply.',
      choices: [
        'According to Passage 1, homes in the pilot threw out just over a fifth less trash by weight in ten months.',
        'Household trash weight per home fell 22 percent during the ten-month pilot.',
        `Passage 1 reports that trash per home "fell 22 percent" over the course of the pilot.`,
        'Passage 1 says the composting pilot cut household trash in half.',
        'Household trash weight per home dropped 22 percent during the ten-month trial.'
      ],
      answer: [0, 2],
      hint: 'Check three things: Is the fact accurate? Is the source named? Are copied words inside quotation marks?',
      why: [
        'Acceptable: an accurate paraphrase in fresh words, credited to Passage 1 (22 percent is just over a fifth).',
        'Not acceptable: copied word for word with no quotation marks or credit.',
        'Acceptable: a short exact phrase in quotation marks inside your own credited sentence.',
        'Not acceptable: "in half" (50 percent) distorts the 22 percent figure.',
        'Not acceptable: changing two words while keeping the same sentence is patchwriting, and the source is not named.'
      ],
      explain: `Use evidence **accurately**, **credit the passage** and either put the idea in **your own words** or place exact words **in quotation marks**. Choices A and C do this. B and E copy the sentence nearly word for word, and D changes the number.`
    },
    {
      type: 'mc',
      skill: 'Use active voice and sentence combining',
      stem: `Which revision best uses **active voice** and combines these choppy sentences?\n\n*Draft:* "Crash records were collected by the Traffic Safety Office. Injury crashes dropped. These records are ignored by Passage 2."`,
      choices: [
        'It was shown by records that crashes were dropped, and the records were ignored by Passage 2.',
        'The Traffic Safety Office collected crash records, injury crashes dropped, Passage 2 ignores them.',
        'Crash records were collected, and injury crashes dropped, and Passage 2 ignores the records.',
        `Although the Traffic Safety Office's records show a clear drop in injury crashes, Passage 2 never addresses them.`
      ],
      answer: 3,
      hint: 'Look for a subject that does the action and a connecting word that shows how the ideas relate.',
      why: [
        `This keeps passive verbs ("was shown," "were ignored") and adds wordy filler.`,
        'Joining three complete sentences with only commas creates a comma splice.',
        `This stays passive and chains clauses with "and... and," which hides the contrast.`,
        `Correct: "Although" shows the contrast, and the subjects ("records," "Passage 2") do the actions.`
      ],
      explain: `In **active voice**, the subject does the action ("the records show," "Passage 2 never addresses"). **Combining** the sentences with *Although* shows the key relationship: strong records exist, yet the opposing passage ignores them.`
    }
  ]);

  /* ======================================================================
     Lesson 5: Revising and Editing
     ====================================================================== */
  P('r-essay-revise', [
    {
      type: 'mc',
      skill: 'Check argument, evidence, and organization (Traits 1–2)',
      stimulus: X_GARDEN,
      stem: `During Pass 1, you reread this body paragraph:\n\n*"Passage A describes a garden on Elm Street where 52 households grew vegetables. Police calls on the block went from 31 to 19. The water bill is about $4,500 a year."*\n\nWhat is the most important Pass 1 fix?`,
      choices: [
        'Check the spelling of "vegetables" and "households" since spell check is off.',
        `Add a sentence explaining what the figures prove, such as how two years of steady use answers Passage B's claim that volunteers always quit.`,
        'Delete the numbers so the paragraph reads more smoothly.',
        'Add a story about a garden in your own neighborhood to make the paragraph more personal.'
      ],
      answer: 1,
      hint: `Pass 1 asks the "so what?" question after every fact.`,
      why: [
        'Spelling is a Pass 2 task, and these words are already spelled correctly.',
        'Correct: the paragraph lists facts but never explains what they prove, and Pass 1 is meant to catch that.',
        'Removing the evidence would weaken Trait 1.',
        'A personal story is outside evidence and hurts Trait 1.'
      ],
      explain: `The paragraph is accurate but only **lists facts**. The Pass 1 "so what?" check asks for an explanation. Two years of use by 52 households directly answers Passage B's claim that volunteers "always" lose interest, and the police-call drop answers the claim that the garden will become an eyesore.`
    },
    {
      type: 'multi',
      skill: 'Check argument, evidence, and organization (Traits 1–2)',
      stem: `A draft on the composting passages has this structure:\n\n- *Intro ends: "Both passages have good points about composting."*\n- *Body 1: analyzes Passage 1's 22% trash drop and its savings.*\n- *Body 2: explains why Passage 2's raccoon fear and out-of-state relative are weak support.*\n- *Conclusion: "In my opinion, composting is the future."*\n\nWhich problems should Pass 1 catch? Select all that apply.`,
      choices: [
        'The thesis never says which passage is better supported.',
        'Body 2 discusses the weaker passage.',
        'The conclusion replaces a restated claim with a personal opinion.',
        'One sentence may contain a comma splice.',
        'Body 1 cites specific figures from Passage 1.'
      ],
      answer: [0, 2],
      hint: `Pass 1 looks for big-picture gaps in the claim, coverage, explanation and tone. Some choices describe strengths, and one is a Pass 2 issue.`,
      why: [
        'Pass 1 problem: a fence-sitting thesis leaves the essay without a clear claim (Trait 1).',
        'Not a problem: analyzing the weaker passage is required.',
        'Pass 1 problem: "In my opinion" swaps the claim for a personal view and breaks formal tone.',
        'Not a Pass 1 item: comma splices are sentence-level errors for Pass 2.',
        'Not a problem: specific figures are a strength.'
      ],
      explain: `Pass 1 checks the **thesis**, **coverage of both passages**, **explanation** and **tone**. This draft's body paragraphs are solid. The thesis sits on the fence, and the conclusion ends on a personal opinion. Fix both by naming Passage 1 as better supported and restating that claim at the end.`
    },
    {
      type: 'mc',
      skill: 'Check argument, evidence, and organization (Traits 1–2)',
      stimulus: X_CAMERAS,
      stem: `Pass 1 shows that your entire Body 2 analysis of Passage 2 is one sentence: *"Passage 2 is weak and wrong."* Which revision best fixes it?`,
      choices: [
        'Passage 2 is extremely weak and totally wrong about everything it says.',
        'Passage 2 is weak; in addition, speed cameras are used in many other states.',
        `Passage 2 generalizes from one 6:00 a.m. ticket and calls the program a "cash grab" without addressing the rule that sends fine money to crosswalk repairs.`,
        'Passage 2 is wrong because drivers who break the speed limit should have to pay.'
      ],
      answer: 2,
      hint: 'Replace a verdict with specific reasons the reader can check in the passage.',
      why: [
        'Stronger words do not add any evidence or explanation.',
        'This adds outside information instead of analyzing Passage 2.',
        'Correct: it names two specific flaws and ties one of them to evidence in Passage 1.',
        `This argues the writer's own opinion about speeders instead of evaluating Passage 2's support.`
      ],
      explain: `Calling a passage "weak" is only a verdict. Trait 1 needs the **reasons**. Choice C names a hasty generalization (one ticket) and a motive attack that ignores where the fine money goes.`
    },
    {
      type: 'dropdown',
      skill: 'Edit sentences, usage, and mechanics (Trait 3)',
      stimulus: X_CAMERAS,
      stem: 'Edit this draft paragraph using the drop-down menus.\n\nThe crash records [[0]] that the cameras made the corridor safer. Injury crashes fell at the camera [[1]] comparison sites barely changed. Passage 2 offers no data showing that the cameras had any negative [[2]] on safety.',
      blanks: [
        { options: ['show', 'shows', 'showing'], answer: 0 },
        { options: ['sites, the', 'sites the', 'sites; the'], answer: 2 },
        { options: ['affect', 'effect', 'affects'], answer: 1 }
      ],
      hint: 'Check the subject of the first verb, how the two complete thoughts in sentence 2 are joined and whether the last blank needs a noun or a verb.',
      explain: `**Blank 1:** The plural subject *records* takes **show**. *Shows* is singular, and *showing* would leave the sentence without a main verb. **Blank 2:** Two complete sentences need a **semicolon**. A comma alone creates a comma splice, and no punctuation creates a run-on. **Blank 3:** After "any negative," you need a noun, so use **effect**. *Affect* is usually a verb.`
    },
    {
      type: 'mc',
      skill: 'Edit sentences, usage, and mechanics (Trait 3)',
      stem: 'Which sentence is **free** of grammar and usage errors?',
      choices: [
        'Although Passage 2 objects to early-morning tickets, it never addresses the crash data.',
        'The cameras slowed traffic, the number of injury crashes also dropped.',
        'Each of the nine camera sites have a posted limit of 30 mph.',
        'The letter writer complains about there ticket but offers no numbers.'
      ],
      answer: 0,
      hint: 'Check sentence boundaries, the true subject of each verb and confused words.',
      why: [
        'Correct: a dependent clause, a comma and a complete main clause.',
        'Two complete sentences joined only by a comma create a comma splice.',
        'The subject is "Each," which is singular, so the verb should be "has."',
        `"There" is a place word; ownership needs "their."`
      ],
      explain: `Choice A is correct: an *Although* clause, a comma and a complete sentence. B is a comma splice, C needs **has** to agree with *each* and D needs the possessive **their**.`
    },
    {
      type: 'mc',
      skill: 'Edit sentences, usage, and mechanics (Trait 3)',
      stem: `Which revision correctly fixes this pair of sentences?\n\n*Draft:* "Passage 1 includes a comparison group. Which makes its findings more convincing."`,
      choices: [
        'Passage 1 includes a comparison group; which makes its findings more convincing.',
        'Passage 1 includes a comparison group. Which make its findings more convincing.',
        `Passage 1 includes a comparison group, which make it's findings more convincing.`,
        'Passage 1 includes a comparison group, which makes its findings more convincing.'
      ],
      answer: 3,
      hint: `The second "sentence" cannot stand alone. Attach it correctly, and check the verb and "its."`,
      why: [
        'A semicolon must join two complete sentences, and the "which" clause is not one.',
        `The fragment remains, and "make" no longer agrees with the singular idea.`,
        `"Make" does not agree with the singular idea, and "it's" means "it is."`,
        `Correct: a comma attaches the "which" clause, "makes" agrees and "its" shows ownership.`
      ],
      explain: `"Which makes its findings more convincing" is a **fragment** because it cannot stand alone. Attach it with a **comma**. Keep the singular verb **makes** and the possessive **its**.`
    },
    {
      type: 'mc',
      skill: 'Self-score a draft against the three GED traits',
      stem: `A practice essay clearly argues that Passage 1 is better supported. It analyzes evidence from both passages and explains it, and it has a logical intro, two body paragraphs and a conclusion with good transitions. However, most paragraphs contain comma splices and confused words (*there/their*, *affect/effect*), and a few sentences are hard to follow. Which self-score (Trait 1, Trait 2, Trait 3) fits best?`,
      choices: [
        '2, 2, 2',
        '2, 2, 1',
        '1, 1, 1',
        '0, 2, 1'
      ],
      answer: 1,
      hint: 'Score each trait separately. Do the grammar problems affect the argument or the structure?',
      why: [
        'Frequent errors that sometimes block meaning keep Trait 3 below 2.',
        'Correct: the argument and structure are strong, but frequent errors limit Trait 3 to 1.',
        'The clear stand, evidence from both passages and solid structure earn 2 on Traits 1 and 2.',
        'A clear, explained argument using both passages cannot score 0 on Trait 1.'
      ],
      explain: `Score each trait **on its own**. Trait 1 earns 2 for a clear, well-supported argument, and Trait 2 earns 2 for organization and transitions. Trait 3 drops to **1** because errors are frequent and sometimes make sentences hard to follow. Grammar problems do not lower the other two traits.`
    },
    {
      type: 'mc',
      skill: 'Self-score a draft against the three GED traits',
      stem: `Self-scoring a practice draft, you give it 1 on Trait 1, 2 on Trait 2 and 2 on Trait 3. The reason for the 1 is that Body 2 only summarizes the weaker passage without saying why its support falls short. On your next draft, which single change would most likely raise your score?`,
      choices: [
        'Proofread every comma one more time.',
        'Add another transition word to the start of each paragraph.',
        'Make the introduction longer with more background on the topic.',
        `Add sentences to Body 2 explaining why the weaker passage's anecdotes and assumptions fail against the stronger passage's data.`
      ],
      answer: 3,
      hint: 'Put your effort where points are missing.',
      why: [
        'Trait 3 is already at 2, so more comma checks add little.',
        'Trait 2 is already at 2, so extra transitions will not raise the total.',
        'More background does not fix the missing evaluation that cost the Trait 1 point.',
        'Correct: evaluating the weaker passage targets the exact gap holding Trait 1 at 1.'
      ],
      explain: `Self-scoring shows **where the missing point is**. Here it is Trait 1, because Body 2 summarizes instead of evaluating. Explaining why the weaker passage's support falls short is the change most likely to move the score from 5 to 6 trait points.`
    }
  ]);
})();
