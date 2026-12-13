/* Extra practice · Language Arts Unit 3. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u3-literature.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------- Original passages for this bank (invented people and places) ---------- */

  const X_LOW_TIDE = `
**Low Tide**

The cannery on Gull Island ran on two clocks: the one on the wall and the ferry schedule taped beneath it. The last boat to the mainland left at 6:10. Anyone still on the island after that stayed until morning.

At 4:30, a truck backed up to the loading dock with eight hundred pounds of salmon that should have arrived at noon. Ines Ortega's supervisor, Walt, looked at the crates, then at her. "If this sits overnight, it's garbage," he said. "I need you on the line."

Ines had promised her son, Mateo, that she would be in the front row at his high school graduation at 7:30. She had already ironed the blouse she planned to wear. It was hanging in her car.

She worked fast. Fog rolled in off the water, and by 5:45 she could no longer see the lights of the mainland. At 5:55, she looked at the three crates still waiting, then at the clock. She thought of Walt, who had covered her shifts the winter her mother was sick. She thought of Mateo in his borrowed gown. Then she untied her apron, laid it on the steel table, and ran.

She reached the dock as the deckhand was lifting the rope. He held it for her.

On the crossing she texted Walt: *Sorry. 3 crates left.* His reply came as the boat bumped the mainland pier: *Raymond stayed. Go clap loud.*`;

  const X_NOTICE = `
**The Notice**

(1) Bernadette Okafor had lived in apartment 3C for twenty-six years. She knew which stair creaked, which neighbor played gospel music on Sunday mornings, and which corner store would hold a loaf of bread for her if she called ahead.

(2) Then, on a Monday in March, a yellow notice appeared on every door: the building had been sold. All leases would end June 30. The new owners planned "luxury renovations."

(3) The tenants met in the laundry room. Some talked about moving in with relatives. Others talked about lawyers they could not afford. Bernadette, who had never spoken in front of more than six people in her life, said nothing.

(4) At the city council meeting two weeks later, the clerk called for public comments. No one from the building stood. Bernadette's knees shook as she walked to the microphone. "I am a retired cafeteria worker," she said. "I have paid my rent on the first of the month for twenty-six years. I am asking you to make sure that counts for something."

(5) The council voted to delay the building's conversion permit for ninety days and to review the city's tenant-protection rules. It was not a victory, exactly. But that night, four neighbors knocked on the door of 3C to ask when the next meeting was.`;

  const X_SCANNER = `
**The Scanner**

At the Fairview distribution center, the night crew had ninety minutes to scan two trucks' worth of returns. Joon Park, the shift lead, noticed that the new hire, Petra, had scanned only eleven boxes in twenty minutes. She held the handheld scanner at arm's length, squinting at it and pressing the same button again and again.

"Everything all right?" he asked.

"Fine," Petra said. "I ran a sewing floor for fifteen years. I can handle a box." She did not look up.

Joon went back to his station. A few minutes later he called across the aisle. "Petra, can you help me? This thing keeps freezing on me, and I always forget the reset." He held out his scanner. "Watch and tell me if I skip a step. Hold the side button, wait for the beep, then scan the shelf tag first."

Petra watched. "You skipped nothing," she said, a little stiffly.

"Good. Thanks." He went back to work.

By the end of the shift, Petra had scanned more boxes than anyone except Joon. On her way out, she stopped at his station and set down a roll of packing tape, the good kind that does not tear crooked. "For your boxes," she said. "Your scanner works fine, by the way."

Joon smiled down at his clipboard. "Does it?"`;

  const X_SUNDAY = `
**Sunday Dinners**

Every Sunday for nine years, Raymond Hale drove forty minutes to his sister Lucille's house for dinner, and every Sunday he brought the same thing: a store-bought lemon pie, still in its plastic dome. Lucille's children teased him about it. "Uncle Ray, you know they sell other kinds," her oldest said.

Raymond only laughed. He did not tell them about the first Sunday he came, the week after their father moved out. That night Lucille had stood at the stove with her back to everyone and said, without turning around, "Lemon was always my favorite. Nobody ever buys lemon."

When the bakery at Grant's Market closed in May, Raymond spent a Saturday afternoon in his kitchen with a recipe he had printed at the library. The first crust shrank. The second burned. The third was lopsided, but it held.

That Sunday he set the pie on Lucille's counter without a plastic dome. She looked at it for a long time. "You made this," she said.

"Don't expect much," said Raymond.`;

  const X_NIGHT_BUS = `
**Night Bus** *(original poem)*

<p>The 11:40 bus is mostly empty—<br>
a nurse asleep against the glass,<br>
a cook still smelling of the fryer,<br>
a man who counts his coins twice.</p>

<p>No one speaks. No one has to.<br>
When the driver brakes too hard,<br>
three hands reach out at once<br>
to catch the nurse's sliding bag.</p>

<p>She wakes, and blinks, and nods,<br>
and we go back to being strangers,<br>
but softer now, the way a fist<br>
is softer when it opens.</p>`;

  const X_OVERTIME = `
**Overtime**

For three years, Malik worked every overtime shift the plant offered. He was saving for a house with a yard, he told his wife, so the kids would have room to run.

On the Saturday the down payment finally cleared, he drove home early with the papers on the seat beside him. His daughter met him at the door, breathless, to show him that she could ride her bike without training wheels.

"When did you learn that?" he asked.

"In April," she said. "Mom taught me. You were at work."

Malik looked down at the papers for a long time. Then he set them on the hall table and asked her to show him again.`;

  const X_INHERITANCES = `
**The Two Inheritances** *(Original 19th-century-style fiction)*

Of the two brothers who divided their late father's estate in the spring of that year, the elder, Mr. Josiah Crane, took the counting-house, the town residence, and the whole of the invested funds, declaring with some satisfaction that a man of business ought not to be encumbered with sentiment. To the younger, Edmund, there remained only the orchard farm at Willow Bend, whose trees were old, whose fences leaned, and whose single merit, in his brother's estimation, was that it could not readily be lost at cards.

Edmund, however, being of a patient disposition and not above the labour of his own hands, mended the fences, grafted the aged trees, and in the fourth autumn sent to market such a harvest of apples as the county had not seen in a generation. Meanwhile the funds of Mr. Josiah Crane, entrusted to a scheme of canal shares that promised much and repaid nothing, diminished by degrees until the counting-house itself was let to strangers.

It was remarked in the neighbourhood that the younger brother, upon learning of this reversal, rode to town not to gloat but to offer his brother a room at Willow Bend and a share in the orchard's work, an offer which the elder, after a silence of some minutes, accepted.`;

  const X_SPIN = `
**Spin Cycle**

The Suds City laundromat was an aquarium at midnight, its long windows glowing green onto the empty street. Inside, the dryers rumbled like distant trucks, and the vending machine hummed one tired note over and over. Odette had been folding the same towel for five minutes. Her eviction hearing was at nine in the morning, and her thoughts kept tumbling with the clothes, around and around, getting nowhere.

"You've folded that towel a hundred times," said the attendant, an older man named Hollis, sweeping lint into a dustpan.

"It's a stubborn towel," Odette said.

Hollis leaned on his broom. "My wife used to say worry is a rocking chair. Gives you something to do, doesn't take you anywhere." He nodded toward the folder on the bench beside her basket, thick with rent receipts. "Looks like you came ready."

Odette looked at the folder. For the first time all night, the knot in her stomach loosened a little. She smoothed the towel flat, folded it once, and set it on the pile.`;

  const X_JADE = `
**Kitchen Window** *(original poem)*

<p>My grandmother kept a jade plant<br>
on the sill above the sink,<br>
cut from her mother's plant,<br>
cut from the one before that,<br>
carried in a coffee can<br>
across two oceans and four apartments.</p>

<p>It is ugly, honestly—<br>
thick fingers, crooked as a bus route.<br>
But when my daughter moved out last fall,<br>
I snapped off a stem, wrapped it in wet paper towel,<br>
and tucked it in her suitcase<br>
between the sweaters.</p>`;

  const X_EMPLOYEE = `
**Employee of the Month**

I'll be honest: I don't need the plaque. I've worked at Harmon's Grocery for eleven years, and anybody who pays attention knows I'm the backbone of the produce department. When the manager announced that Employee of the Month would go to "someone who goes the extra mile," a few people actually looked at me. I just shrugged. I'm not the type to make a fuss.

Still, I made sure to stack the apples into a perfect pyramid that week, right outside the manager's office. I mentioned it to her only twice.

On Friday, she called everyone to the front. "This month's award goes to Bettina," she said, "who stayed two hours after closing on Tuesday to help Mr. Gaines find his wallet in the parking lot." Everyone clapped. Bettina turned red.

I clapped too. Then I went back to fix the pyramid. Somebody had taken an apple from the bottom.`;

  const X_DELMAR = `
**The Inspection**

The house on Delmar Street had been empty for two winters. The realtor's key stuck in the lock, then gave with a groan. Inside, the air was cold and stale, and the wallpaper had peeled away in long curls. Something dripped, slow and steady, somewhere above the kitchen. Yusuf, the home inspector, clicked on his flashlight. The beam caught a single child's shoe at the foot of the stairs, its laces still tied.`;

  /* ---------- Lesson 1: Plot, Setting, and Conflict ---------- */
  P('r-plot', [
    {
      type: 'mc', skill: 'Identify plot stages and turning points', stimulus: X_LOW_TIDE,
      stem: 'Which moment is the **climax** of "Low Tide"?',
      choices: [
        'Walt says the late salmon will be garbage if it sits overnight.',
        'The fog hides the lights of the mainland at 5:45.',
        'Ines unties her apron, lays it on the table, and runs.',
        'Walt texts back that Raymond stayed to finish the work.'
      ],
      answer: 2,
      hint: 'Find the moment when Ines finally makes the choice the story has been building toward.',
      why: [
        'This sets up the problem. It is part of the rising action, not the turning point.',
        'The fog adds pressure, but nothing is decided yet. It is still rising action.',
        'Correct. This is Ines\'s decision. Everything before builds toward it, and everything after shows the results.',
        'This text comes after the decision. It shows how things turn out, so it is resolution.'
      ],
      explain: 'The **climax** is the turning point, the moment the main conflict is decided. The story builds tension with the late truck, the fog and the clock. At 5:55 Ines chooses her son over the last crates. The ferry ride and Walt\'s text come after and show the results.'
    },
    {
      type: 'drag', skill: 'Identify plot stages and turning points', stimulus: X_LOW_TIDE,
      stem: 'Put these events in the order in which they **happen** in the story, from first to last.',
      items: [
        'Walt texts, "Raymond stayed. Go clap loud."',
        'A truck arrives with eight hundred pounds of late salmon.',
        'Ines lays down her apron and runs for the dock.',
        'Walt asks Ines to stay on the line.',
        'The deckhand holds the rope for her.'
      ],
      targets: [{ label: 'First to last', answer: [1, 3, 2, 4, 0], ordered: true }],
      hint: 'The truck has to arrive before anyone can ask Ines to stay.',
      explain: 'The late truck arrives first, so Walt asks Ines to stay. Just before the last ferry, she leaves and runs for the dock. The deckhand holds the rope, and Walt\'s text arrives as the boat reaches the mainland.'
    },
    {
      type: 'mc', skill: 'Explain how setting shapes conflict', stimulus: X_LOW_TIDE,
      stem: 'How does the island setting shape Ines\'s conflict?',
      choices: [
        'The island\'s quiet beauty distracts her from the work on the line.',
        'Because the last ferry leaves at 6:10, she cannot both finish the salmon and reach the graduation.',
        'The cold cannery makes her want to quit her job for good.',
        'The island is so small that Walt already knows her son.'
      ],
      answer: 1,
      hint: 'What would happen if Ines worked on the mainland instead?',
      why: [
        'The passage never describes the island as beautiful or distracting.',
        'Correct. The ferry schedule sets a hard deadline. On an island, staying late means missing the graduation.',
        'Nothing suggests she wants to quit. She cares about Walt and the job.',
        'The story never says Walt knows Mateo. This is not supported.'
      ],
      explain: 'The setting creates the deadline. On an island, the last ferry decides who gets home. If the cannery were in town, Ines might finish the crates and still be late but present. The 6:10 ferry turns her problem into an either-or choice.'
    },
    {
      type: 'dropdown', skill: 'Identify internal and external conflict', stimulus: X_LOW_TIDE,
      stem: 'Ines\'s main conflict is mostly [[0]]. She must choose between [[1]].',
      blanks: [
        { options: ['internal (a struggle inside herself)', 'character vs. nature (a struggle against the weather)', 'character vs. society (a struggle against laws or customs)'], answer: 0 },
        { options: ['catching the ferry and staying warm in the fog', 'Raymond and Walt as her next supervisor', 'loyalty to Walt and the job, and keeping her promise to her son'], answer: 2 }
      ],
      hint: 'Notice what Ines thinks about at 5:55. Who comes to her mind?',
      explain: 'At 5:55 Ines thinks of Walt, who once covered for her, and of Mateo in his gown. Her struggle is inside her mind, between two loyalties, so it is an **internal** conflict. The fog adds pressure, but she is not mainly fighting the weather.'
    },
    {
      type: 'mc', skill: 'Explain how setting shapes conflict', stimulus: X_NOTICE,
      stem: 'Why does the author open paragraph 1 with details about what Bernadette knows about her building and neighborhood?',
      choices: [
        'To explain why the new owners decided to renovate the building',
        'To suggest that Bernadette is nosy about her neighbors\' lives',
        'To hint that Bernadette has been hoping to move away soon',
        'To show how much of her life is tied to this place, so the conflict has high stakes'
      ],
      answer: 3,
      hint: 'Think about what Bernadette stands to lose in paragraph 2.',
      why: [
        'Paragraph 1 is about Bernadette\'s life there, not the owners\' reasons.',
        'Knowing which stair creaks shows familiarity, not nosiness.',
        'Nothing in the passage suggests she wants to leave. She fights to stay.',
        'Correct. The creaking stair, the Sunday music and the corner store show a home built over 26 years. The notice threatens all of it.'
      ],
      explain: 'The setting details in paragraph 1 make the place feel like part of Bernadette\'s life. When the notice arrives in paragraph 2, readers understand that she would lose more than an apartment. The setting raises the stakes of the conflict.'
    },
    {
      type: 'mc', skill: 'Identify internal and external conflict', stimulus: X_NOTICE,
      stem: 'Which statement best describes the main **external** conflict in "The Notice"?',
      choices: [
        'Bernadette and the other tenants struggle against the new owners\' plan to end their leases.',
        'Bernadette struggles against neighbors who refuse to come to the meeting with her.',
        'Bernadette struggles against a March storm that damages the apartment building.',
        'Bernadette argues with the council clerk about her right to speak at the meeting.'
      ],
      answer: 0,
      hint: 'An external conflict is a struggle with a force outside the character. What force threatens her home?',
      why: [
        'Correct. The outside force is the sale and the plan to end every lease. The tenants push back through the city council.',
        'The neighbors are worried, not opposed to her. Four of them even come to her door at the end.',
        'The passage mentions March, but no storm. This is not in the text.',
        'The clerk simply calls for comments. There is no argument.'
      ],
      explain: 'An **external conflict** pits a character against an outside force. Here the force is the new owners, backed by the housing rules, who plan to end every lease. This is often called *character vs. society*. Bernadette\'s fear of public speaking is a separate **internal** conflict.'
    },
    {
      type: 'multi', skill: 'Identify internal and external conflict', stimulus: X_NOTICE,
      stem: 'Which details show Bernadette\'s **internal** conflict, her struggle with herself? Select all that apply.',
      choices: [
        'She had "never spoken in front of more than six people in her life."',
        'A yellow notice appeared on every door in the building.',
        'At the laundry room meeting, she "said nothing."',
        'Her "knees shook as she walked to the microphone."',
        'The council voted to delay the conversion permit.'
      ],
      answer: [0, 2, 3],
      hint: 'Look for details about Bernadette\'s feelings, not about events around her.',
      why: [
        'Correct. Her lack of experience shows the fear she must overcome.',
        'The notice is an outside event. It belongs to the external conflict.',
        'Correct. Her silence shows her fear holding her back.',
        'Correct. Her shaking knees show she is fighting her fear as she acts.',
        'The vote is an outside result, part of how the external conflict turns out.'
      ],
      explain: 'Bernadette\'s **internal** conflict is her fear of speaking in public against her need to act. Her lack of experience, her silence in the laundry room and her shaking knees all show that struggle. The notice and the vote are outside events tied to the **external** conflict.'
    },
    {
      type: 'mc', skill: 'Identify plot stages and turning points', stimulus: X_NOTICE,
      stem: 'Which paragraph contains the **inciting incident**, the event that starts the main conflict?',
      choices: ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4'],
      answer: 1,
      hint: 'Before which event was Bernadette\'s life calm and settled?',
      why: [
        'Paragraph 1 is exposition. It shows Bernadette\'s settled life before any problem appears.',
        'Correct. The notice that all leases will end is the event that sets the conflict in motion.',
        'The meeting is rising action. It happens because of the notice.',
        'Paragraph 4 holds the climax, when Bernadette speaks. The conflict began earlier.'
      ],
      explain: 'Paragraph 1 introduces the character and setting (**exposition**). The **inciting incident** comes in paragraph 2, when the notice says all leases will end. The meeting is rising action, Bernadette\'s speech is the climax, and the council vote and the neighbors\' visit are the resolution.'
    }
  ]);

  /* ---------- Lesson 2: Characters ---------- */
  P('r-character', [
    {
      type: 'mc', skill: 'Identify a character\'s motive', stimulus: X_SCANNER,
      stem: 'Why does Joon ask Petra to watch him reset his scanner?',
      choices: [
        'His scanner really is freezing, and he needs her to fix it for him.',
        'He wants the rest of the crew to see that he is the one in charge.',
        'He wants to teach her the steps without making her admit she needs help.',
        'He hopes to slow her down so that she does not outwork him.'
      ],
      answer: 2,
      hint: 'Think about how Petra answered when Joon asked if everything was all right.',
      why: [
        'At the end, Petra says his scanner "works fine," and Joon does not deny it. The freezing was a cover story.',
        'Joon asks for her help, which puts her in the expert role, not him.',
        'Correct. Petra was too proud to accept help, so Joon showed her the steps while pretending she was helping him.',
        'He wants her to succeed. She ends up scanning more boxes than everyone but him.'
      ],
      explain: 'A **motive** is the reason behind a character\'s action. Petra refuses help ("I can handle a box"). Joon then "forgets" his reset and asks her to check each step, so she learns the method without losing face. Her last line confirms his scanner was never broken.'
    },
    {
      type: 'mc', skill: 'Infer character traits from indirect clues', stimulus: X_SCANNER,
      stem: 'Petra says, "I ran a sewing floor for fifteen years. I can handle a box," and does not look up. Which trait does this **most** suggest?',
      choices: ['careless', 'hostile toward Joon', 'uninterested in her job', 'proud']
      ,
      answer: 3,
      hint: 'Why might someone mention her past experience at the moment she is struggling?',
      why: [
        'She is trying hard, pressing the button again and again. She is not careless.',
        'She is short with him, but she later helps him and leaves him a gift. She is not hostile.',
        'She cares enough to struggle and later to outwork almost everyone. She is interested.',
        'Correct. She points to her past success and avoids his eyes because admitting she needs help hurts her pride.'
      ],
      explain: 'This is an **indirect** clue: the author shows the trait through speech and action. Petra brings up her fifteen years of experience and will not look up while she struggles. She does not want to seem like a beginner, which shows **pride**.'
    },
    {
      type: 'drag', skill: 'Infer character traits from indirect clues', stimulus: X_SCANNER,
      stem: 'Sort each detail by the character trait it **best** reveals.',
      items: [
        'Joon pretends his scanner "keeps freezing on me."',
        '"I ran a sewing floor for fifteen years. I can handle a box."',
        'Joon asks her to "tell me if I skip a step."',
        '"You skipped nothing," she said, a little stiffly.',
        'Joon answers her last remark only with "Does it?"'
      ],
      targets: [
        { label: 'Joon is tactful (helps without embarrassing)', answer: [0, 2, 4] },
        { label: 'Petra is proud (hates to look like a beginner)', answer: [1, 3] }
      ],
      hint: 'Ask whose words or actions each detail shows, then ask what that person is trying to protect.',
      explain: 'Joon\'s made-up freezing problem, his request that she check his steps, and his playful "Does it?" all let Petra keep her dignity, which shows **tact**. Petra\'s mention of her experience and her stiff reply show **pride**: she does not want anyone to see her struggle.'
    },
    {
      type: 'mc', skill: 'Explain how characters affect each other', stimulus: X_SCANNER,
      stem: 'What does Petra\'s remark "Your scanner works fine, by the way" reveal about how Joon has affected her?',
      choices: [
        'She has figured out his trick and appreciates the respectful way he helped her.',
        'She is angry that he lied to her and plans to report him to the manager.',
        'She now wants his job as shift lead and is hinting that he is not needed.',
        'She believes he needs more training on the scanner than she does.'
      ],
      answer: 0,
      hint: 'Look at what she gives him in the same moment.',
      why: [
        'Correct. She lets him know she saw through the act, and the gift of good tape shows thanks.',
        'Her gift and calm tone do not suggest anger or a report.',
        'Nothing suggests she wants his position.',
        'She knows the scanner works. That is the point of her remark.'
      ],
      explain: 'Joon\'s quiet help turns Petra from struggling and defensive into one of the fastest workers. Her remark shows she understood what he did. Since she pairs it with a small gift, she is thanking him in her own proud, indirect way.'
    },
    {
      type: 'mc', skill: 'Predict character actions in new situations', stimulus: X_SCANNER,
      stem: 'Suppose that next month a new hire cannot work the pallet jack but will not ask for help. Based on the passage, what would Joon **most likely** do?',
      choices: [
        'Report the new hire to the manager as too slow for the night crew',
        'Find a low-key way to show the steps so the new hire can save face',
        'Tell the new hire in front of the crew exactly what he is doing wrong',
        'Leave the new hire alone, since adults should solve their own problems'
      ],
      answer: 1,
      hint: 'Base your answer on how Joon handled Petra, not on what a typical supervisor might do.',
      why: [
        'Joon solved Petra\'s problem himself instead of reporting her.',
        'Correct. With Petra, Joon found a way to teach without embarrassing her. He would likely do the same.',
        'Joon avoided correcting Petra in public. This is the opposite of his approach.',
        'Joon noticed Petra\'s trouble and stepped in. He does not ignore struggling workers.'
      ],
      explain: 'To predict a character\'s actions, apply the traits and patterns the story shows. Joon notices when someone struggles and helps in a way that protects the person\'s pride. With a new hire who will not ask, he would likely invent another face-saving way to show the steps.'
    },
    {
      type: 'dropdown', skill: 'Identify a character\'s motive', stimulus: X_SUNDAY,
      stem: 'Raymond brings a lemon pie every week because [[0]]. When the bakery closes, he bakes one himself because [[1]].',
      blanks: [
        { options: ['Lucille\'s children asked for lemon pie', 'Lucille once said lemon was her favorite and nobody ever bought it', 'lemon pie was the cheapest dessert at the market'], answer: 1 },
        { options: ['he wants to keep showing his sister that someone remembers what she likes', 'he wants to prove that he cooks better than Lucille', 'the children told him to stop buying store-bought pies'], answer: 0 }
      ],
      hint: 'Reread the memory Raymond never tells the children about.',
      explain: 'The second paragraph gives the motive. After her husband left, Lucille said, "Nobody ever buys lemon." Raymond has bought it every week since. When the bakery closes, he keeps the gesture going himself. He wants her to know someone still remembers.'
    },
    {
      type: 'mc', skill: 'Tell valid generalizations from faulty ones', stimulus: X_SUNDAY,
      stem: 'Which **generalization** is best supported by "Sunday Dinners"?',
      choices: [
        'Raymond never tells anyone how he feels about anything.',
        'Homemade food always means more than food from a store.',
        'Raymond shows his care for his sister through steady actions more than words.',
        'Families always grow closer after one parent moves out.'
      ],
      answer: 2,
      hint: 'Watch for words like *always* and *never*. Does the story give enough evidence for them?',
      why: [
        '"Never... anything" goes too far. The passage shows only a few moments of his life.',
        'This is a broad claim about all food. One pie cannot prove it.',
        'Correct. Nine years of pies, three tries at baking and a modest "Don\'t expect much" all support this.',
        'One family cannot prove what "always" happens. This is a faulty generalization.'
      ],
      explain: 'A **valid generalization** fits all the evidence and does not stretch beyond it. Raymond rarely explains himself, but his weekly pies and his homemade one show his care. The other choices use *always* or *never* to make claims the story cannot support.'
    },
    {
      type: 'mc', skill: 'Predict character actions in new situations', stimulus: X_SUNDAY,
      stem: 'Suppose Lucille\'s oldest son mentions at dinner that he needs steel-toe boots for a new job but cannot afford them until his second paycheck. Based on the passage, what would Raymond **most likely** do?',
      choices: [
        'Quietly bring the boots or the money the next Sunday, without making a speech about it',
        'Tell his nephew that saving up for his own boots will build character',
        'Make a joke about the boots and change the subject at the table',
        'Announce to the whole family that he will pay and expects thanks'
      ],
      answer: 0,
      hint: 'How does Raymond usually respond when someone he loves needs something?',
      why: [
        'Correct. Raymond notices needs and meets them through action, and he plays down his effort.',
        'Raymond does not lecture. He acts quietly instead.',
        'Raymond laughs off teasing, but he never ignores real needs. He remembered one remark for nine years.',
        'Raymond avoids attention ("Don\'t expect much"). A public announcement does not fit him.'
      ],
      explain: 'Raymond pays attention to what people need and responds with quiet action. He brought pie for nine years without explaining why and played down his homemade one. In a new situation he would most likely help quietly and without fuss.'
    }
  ]);

  /* ---------- Lesson 3: Theme ---------- */
  P('r-theme', [
    {
      type: 'mc', skill: 'Infer an unstated theme from a story', stimulus: X_NIGHT_BUS,
      stem: 'Which statement best expresses a **theme** of "Night Bus"?',
      choices: [
        'Late-night buses are unsafe for tired workers who fall asleep.',
        'Strangers who share a hard day can show care for one another without words.',
        'People who work night shifts are lonely and unhappy with their lives.',
        'Bus drivers should take more care when braking at night.'
      ],
      answer: 1,
      hint: 'A theme is a message about life that fits the whole poem. What changes between the riders?',
      why: [
        'The bag slides, but no one is hurt. The poem does not focus on danger.',
        'Correct. The riders never speak, yet they reach out together and leave "softer." This message covers the whole poem.',
        'The poem shows tired workers, but it does not call them lonely or unhappy. That goes beyond the text.',
        'This is advice about one detail, not a message about life.'
      ],
      explain: 'A **theme** is a message about life, usually unstated. The riders are tired strangers, they do not talk, and yet "three hands reach out at once" to help. The last image shows them softened. The poem suggests that shared hardship can create quiet kindness between strangers.'
    },
    {
      type: 'mc', skill: 'Choose details that support a theme', stimulus: X_NIGHT_BUS,
      stem: 'Which lines **best** support the theme that strangers can show quiet care for one another?',
      choices: [
        '"a man who counts his coins twice"',
        '"The 11:40 bus is mostly empty—"',
        '"three hands reach out at once / to catch the nurse\'s sliding bag"',
        '"When the driver brakes too hard,"'
      ],
      answer: 2,
      hint: 'Which lines show the riders actually *doing* something for someone else?',
      why: [
        'This line shows the man is careful with money. It does not show care for others.',
        'This sets the scene but shows no action between people.',
        'Correct. Three strangers act at the same moment to help someone they do not know.',
        'This line causes the moment of care, but the care itself comes in the next lines.'
      ],
      explain: 'The strongest support for a theme shows the message in action. The line about three hands reaching out shows strangers helping without a word. The other lines describe the setting or set up the moment but do not show care.'
    },
    {
      type: 'drag', skill: 'Tell theme apart from topic or summary', stimulus: X_NIGHT_BUS,
      stem: 'Sort each statement about "Night Bus." Is it a **theme**, a **topic**, or a **plot summary**?',
      items: [
        'late-night workers',
        'Small acts of kindness can connect people who never speak.',
        'Riders on a late bus catch a sleeping nurse\'s bag, then go back to being quiet.',
        'public transportation',
        'Shared tiredness can create a quiet bond among strangers.',
        'A driver brakes hard and three passengers react.'
      ],
      targets: [
        { label: 'Theme (a message about life)', answer: [1, 4] },
        { label: 'Topic (a word or short phrase)', answer: [0, 3] },
        { label: 'Plot summary (what happens)', answer: [2, 5] }
      ],
      hint: 'A topic is a short phrase. A summary tells what happens. A theme says something true about life beyond this bus.',
      explain: 'A **topic** names the subject in a few words: "late-night workers," "public transportation." A **summary** retells events: the hard braking, the bag being caught. A **theme** is a full-sentence message that applies beyond the poem, such as the idea that small kindnesses connect strangers.'
    },
    {
      type: 'mc', skill: 'Infer an unstated theme from a story', stimulus: X_OVERTIME,
      stem: 'Which theme is **best** suggested by "Overtime"?',
      choices: [
        'Working hard for a family\'s future can cause a person to miss the moments the family is living now.',
        'Buying a house with a yard is the most important goal a parent can have.',
        'Children learn new skills more quickly from their mothers than from their fathers.',
        'Companies should stop offering overtime shifts to workers who have families.'
      ],
      answer: 0,
      hint: 'Why does Malik look at the papers "for a long time"?',
      why: [
        'Correct. Malik worked to give his kids room to play, and his daughter learned to ride while he was at work. He realizes what it cost.',
        'The ending questions this goal. Malik sets the papers down to watch his daughter.',
        'One family\'s experience cannot support a claim about all mothers and fathers.',
        'This is a policy opinion. The story is about one man\'s realization.'
      ],
      explain: 'The theme is unstated. Malik saves for a yard "so the kids would have room to run," but his daughter learned to ride while "You were at work." He stares at the papers, then sets them down and asks to watch her again. The story suggests that working for the future can mean missing the present.'
    },
    {
      type: 'mc', skill: 'Tell theme apart from topic or summary', stimulus: X_INHERITANCES,
      stem: 'Which statement expresses a **theme** of the passage rather than a topic or a summary of the plot?',
      choices: [
        'Edmund rides to town and offers his brother a room and a share in the orchard work.',
        'two brothers and an inherited estate',
        'After investing in canal shares, Josiah slowly loses his money and rents out the counting-house.',
        'Generosity can heal a rift that pride created.'
      ],
      answer: 3,
      hint: 'Which choice would still make sense as a lesson for someone who never read this story?',
      why: [
        'This retells one event, so it is plot summary.',
        'This names the subject in a short phrase, so it is a topic.',
        'This retells what happens to Josiah, so it is plot summary.',
        'Correct. This is a general message about life that the ending suggests.'
      ],
      explain: 'A **theme** is a general statement about life. Josiah looked down on his brother\'s inheritance, but Edmund answers his brother\'s ruin with an offer of help, and Josiah accepts. The general lesson is that generosity can mend what pride broke. The other choices name the subject or retell events.'
    },
    {
      type: 'mc', skill: 'Parse older formal prose to find a theme', stimulus: X_INHERITANCES,
      stem: 'Which theme is best expressed by "The Two Inheritances" as a whole?',
      choices: [
        'Canal shares were a risky investment for nineteenth-century businessmen.',
        'Older brothers are usually less wise than their younger brothers.',
        'Farming always earns more money than running a business in town.',
        'Steady, humble work can build more lasting value than wealth that comes easily.'
      ],
      answer: 3,
      hint: 'Compare what each brother starts with and what each has at the end.',
      why: [
        'This is one detail about Josiah\'s loss, not the message of the whole passage.',
        'One pair of brothers cannot support a rule about all brothers.',
        '"Always" overstates the point. The story is about effort and patience, not farming as a business.',
        'Correct. Edmund starts with little and builds a great harvest through patient labor. Josiah\'s easy fortune disappears.'
      ],
      explain: 'Break the long sentences into plain parts. Josiah takes the money and the town property and scorns "sentiment." Edmund gets a run-down farm, but being "patient" and "not above the labour of his own hands," he makes it thrive. Josiah\'s money "diminished by degrees." The passage suggests that patient work outlasts easy wealth.'
    },
    {
      type: 'mc', skill: 'Parse older formal prose to find a theme', stimulus: X_INHERITANCES,
      stem: 'The narrator says the farm\'s "single merit, in his brother\'s estimation, was that it could not readily be lost at cards." What does this mean?',
      choices: [
        'Josiah planned to win the farm back from Edmund in a card game.',
        'The farm at Willow Bend was well known for its card games.',
        'Josiah thought the farm was so worthless that its only good point was that it was hard to gamble away.',
        'Edmund was a gambler who had already lost money at cards.'
      ],
      answer: 2,
      hint: '*Merit* means a good quality. *In his brother\'s estimation* means "in Josiah\'s opinion."',
      why: [
        'Nothing in the passage mentions Josiah trying to win the farm.',
        'The farm is described by its old trees and leaning fences, not by games.',
        'Correct. Josiah sneers that the farm\'s only good quality is that it cannot be easily lost. This shows how little he valued it.',
        'The line is about Josiah\'s opinion of the farm. It never says Edmund gambled.'
      ],
      explain: 'Translate one phrase at a time. "Single merit" means only good quality. "In his brother\'s estimation" means in Josiah\'s opinion. "Could not readily be lost at cards" means it was hard to gamble away. Josiah is mocking the farm, which sets up the reversal when it turns out to be the more valuable inheritance.'
    },
    {
      type: 'multi', skill: 'Choose details that support a theme', stimulus: X_INHERITANCES,
      stem: 'Which details support the theme that **patient work builds more lasting value than wealth received without effort**? Select all that apply.',
      choices: [
        'The brothers divided the estate "in the spring of that year."',
        'Edmund "mended the fences, grafted the aged trees."',
        'In "the fourth autumn" the orchard produced a record harvest.',
        'Josiah\'s funds, placed in a scheme that "promised much and repaid nothing," shrank away.',
        'Josiah accepted the offer "after a silence of some minutes."'
      ],
      answer: [1, 2, 3],
      hint: 'Look for details about effort, about time and about what happens to easy money.',
      why: [
        'The season is background. It says nothing about work or wealth.',
        'Correct. This shows Edmund\'s patient labor.',
        'Correct. The harvest comes after years of work. Effort pays off over time.',
        'Correct. Josiah\'s easy fortune disappears, which is the other half of the contrast.',
        'This shows Josiah\'s hurt pride when he accepts help. It supports a different theme about pride and generosity.'
      ],
      explain: 'The theme rests on a contrast. Edmund\'s labor (mending, grafting) leads to a great harvest in the fourth year. Josiah\'s inherited money, put into an empty scheme, disappears. The season of the division and Josiah\'s silence do not show work or wealth.'
    }
  ]);

  /* ---------- Lesson 4: Figurative Language ---------- */
  P('r-figurative', [
    {
      type: 'drag', skill: 'Identify types of figurative language', stimulus: X_SPIN,
      stem: 'Sort each phrase from "Spin Cycle" by the type of figurative language it uses.',
      items: [
        '"the dryers rumbled like distant trucks"',
        '"The Suds City laundromat was an aquarium at midnight"',
        '"the vending machine hummed one tired note"',
        '"You\'ve folded that towel a hundred times"',
        '"worry is a rocking chair"',
        '"It\'s a stubborn towel"'
      ],
      targets: [
        { label: 'Simile', answer: [0] },
        { label: 'Metaphor', answer: [1, 4] },
        { label: 'Personification', answer: [2, 5] },
        { label: 'Hyperbole', answer: [3] }
      ],
      hint: 'Check for "like" or "as" first. Then look for objects given human feelings, and for obvious exaggeration.',
      explain: 'The dryers are compared to trucks with **like**, so that is a **simile**. The laundromat "was an aquarium" and worry "is a rocking chair" say one thing *is* another, so they are **metaphors**. A "tired" machine and a "stubborn" towel give objects human qualities (**personification**). "A hundred times" is an obvious exaggeration (**hyperbole**).'
    },
    {
      type: 'mc', skill: 'Decode figurative meaning in context', stimulus: X_SPIN,
      stem: 'Hollis says, "worry is a rocking chair. Gives you something to do, doesn\'t take you anywhere." What does he mean?',
      choices: [
        'Resting in a comfortable chair is the best way to stop worrying.',
        'Older people tend to worry more than younger people do.',
        'Worrying keeps you busy, but it does not solve the problem.',
        'If you worry long enough, it slowly carries you toward an answer.'
      ],
      answer: 2,
      hint: 'A rocking chair moves back and forth. Where does it end up?',
      why: [
        'This takes the chair literally. Hollis is not giving advice about sitting.',
        'Nothing in the comparison is about age.',
        'Correct. A rocking chair moves but stays in place. Worry feels like action but gets you nowhere.',
        'This is the opposite. Hollis says it "doesn\'t take you anywhere."'
      ],
      explain: 'Hollis explains the metaphor himself. A rocking chair keeps you moving ("something to do") but you stay in the same spot ("doesn\'t take you anywhere"). Worry works the same way: it feels busy but changes nothing. That fits Odette folding the same towel over and over.'
    },
    {
      type: 'mc', skill: 'Explain why an author uses figurative language', stimulus: X_SPIN,
      stem: 'Why does the author write that Odette\'s thoughts "kept tumbling with the clothes, around and around, getting nowhere"?',
      choices: [
        'To show that the dryers in the laundromat are broken',
        'To link the dryers to Odette\'s anxious thinking, showing her mind going in circles',
        'To suggest that Odette has forgotten about her hearing',
        'To explain to readers how a clothes dryer works'
      ],
      answer: 1,
      hint: 'What else in the scene goes "around and around"?',
      why: [
        'Nothing says the dryers are broken. They are rumbling normally.',
        'Correct. The image ties her worry to the spinning dryer. Her thoughts repeat the same loop, just like the clothes.',
        'The opposite is true. The hearing is exactly what she keeps thinking about.',
        'The phrase is about Odette\'s mind, not about how a dryer works.'
      ],
      explain: 'The author borrows an image from the setting. Clothes in a dryer tumble in circles without going anywhere, and Odette\'s worries about her hearing do the same. Readers understand her anxiety without being told "she was anxious."'
    },
    {
      type: 'mc', skill: 'Interpret symbolism in a story', stimulus: X_SPIN,
      stem: 'At the end, Odette smooths the towel, folds it once and sets it on the pile. What does this action most likely **symbolize**?',
      choices: [
        'She has stopped circling in worry and feels ready to move forward.',
        'She has decided to take a job at the laundromat with Hollis.',
        'She has given up on her hearing and plans to move out.',
        'She is tired of doing laundry and wants to go home.'
      ],
      answer: 0,
      hint: 'Earlier, the towel was folded again and again. What has changed for Odette right before this?',
      why: [
        'Correct. The endless folding stood for her worry. Finishing the towel shows her worry easing after she sees her folder of receipts.',
        'Nothing suggests a job offer. This ignores what the towel stands for.',
        'The receipts suggest she is prepared to fight, not to give up.',
        'This reads the action only literally and misses its connection to her worry.'
      ],
      explain: 'A **symbol** is an object or action that stands for an idea. All night, refolding the towel showed Odette\'s worry. After Hollis points to her receipts, the knot in her stomach loosens and she finally finishes the towel. The finished fold stands for her moving from worry to readiness.'
    },
    {
      type: 'dropdown', skill: 'Decode figurative meaning in context', stimulus: X_SPIN,
      stem: 'When "the knot in her stomach loosened," it means Odette\'s [[0]] eased. The change comes right after Hollis points out that [[1]].',
      blanks: [
        { options: ['hunger', 'nervous tension', 'stomach illness'], answer: 1 },
        { options: ['her folder of rent receipts shows she came prepared', 'the laundromat will be closing soon', 'his wife used to do her laundry there'], answer: 0 }
      ],
      hint: 'A "knot in the stomach" is a common figure of speech. What feeling does it describe?',
      explain: 'A "knot in the stomach" describes the tight feeling of nervousness. It is not about hunger or illness. It loosens right after Hollis says, "Looks like you came ready," about her thick folder of rent receipts. She realizes she has evidence to bring to the hearing.'
    },
    {
      type: 'mc', skill: 'Interpret symbolism in a story', stimulus: X_JADE,
      stem: 'In "Kitchen Window," what does the **jade plant** most likely symbolize?',
      choices: [
        'the speaker\'s wish to become a professional gardener',
        'the danger of moving too often from place to place',
        'the grandmother\'s dislike of anything ugly in her home',
        'a family connection passed down from one generation to the next'
      ],
      answer: 3,
      hint: 'Trace where each cutting came from and where the new one goes.',
      why: [
        'Nothing in the poem suggests a gardening career.',
        'The plant survives every move. The poem does not present moving as dangerous.',
        'The speaker, not the grandmother, calls the plant ugly, and the grandmother kept it anyway.',
        'Correct. The plant was cut from mother to daughter for generations and carried across oceans. The speaker passes it to her own daughter.'
      ],
      explain: 'The plant is "cut from her mother\'s plant, cut from the one before that." It travels "across two oceans and four apartments," and the speaker tucks a stem into her daughter\'s suitcase. It stands for family heritage that travels with each generation.'
    },
    {
      type: 'mc', skill: 'Identify types of figurative language', stimulus: X_JADE,
      stem: 'The speaker describes the plant\'s stems as "crooked as a bus route." Which type of figurative language is this?',
      choices: ['metaphor', 'personification', 'hyperbole', 'simile'],
      answer: 3,
      hint: 'Look at the small word that connects "crooked" and "a bus route."',
      why: [
        'A metaphor says one thing *is* another. This comparison uses "as."',
        'Personification gives human actions to an object. Being crooked is not a human action.',
        'Hyperbole is obvious exaggeration. Bus routes really do twist and turn.',
        'Correct. The phrase compares the stems to a bus route using "as."'
      ],
      explain: 'A **simile** compares two unlike things using *like* or *as*. "Crooked as a bus route" compares the twisting stems to a winding route. (The nearby phrase "thick fingers" is a **metaphor**, because it calls the stems fingers without *like* or *as*.)'
    },
    {
      type: 'mc', skill: 'Explain why an author uses figurative language', stimulus: X_JADE,
      stem: 'Why does the poet describe the stems as "thick fingers, crooked as a bus route" instead of simply writing "the stems are bent"?',
      choices: [
        'To prove that the plant is sick and close to dying',
        'To show that the speaker is afraid of the plant',
        'To make the plant feel familiar and almost human, tied to everyday family and city life',
        'To reveal that the grandmother rode the bus to work'
      ],
      answer: 2,
      hint: 'Think about whose hands and whose daily life these images bring to mind.',
      why: [
        'The plant has survived generations. Nothing suggests it is dying.',
        'The speaker calls it ugly with affection ("honestly"), not fear.',
        'Correct. "Fingers" makes the plant feel like a family member\'s hand, and "bus route" ties it to ordinary city life.',
        'This takes the comparison literally. The bus route describes the stems\' shape, not anyone\'s commute.'
      ],
      explain: 'Figurative language adds feeling that a plain statement lacks. Calling the stems "fingers" makes the plant seem almost human, like the hands of the women who passed it on. "Bus route" ties it to the family\'s ordinary apartment life. The plant may be ugly, but the images make it feel loved.'
    }
  ]);

  /* ---------- Lesson 5: Tone, Style, and Point of View ---------- */
  P('r-tone-style', [
    {
      type: 'mc', skill: 'Identify the narrator and perspective limits', stimulus: X_EMPLOYEE,
      stem: 'Which detail **best** shows that the reader should not fully trust the narrator\'s view of himself?',
      choices: [
        'He says he has worked in the produce department at Harmon\'s Grocery for eleven years.',
        'He claims he would never make a fuss, then shows off his apple pyramid and mentions it twice.',
        'He reports that Bettina turned red when the manager announced her name at the front.',
        'He says that he clapped along with everyone else when the award was announced.'
      ],
      answer: 1,
      hint: 'Look for a place where what he says about himself and what he does do not match.',
      why: [
        'This is a plain fact. It does not show a gap between his words and actions.',
        'Correct. He says he is "not the type to make a fuss," then builds a display outside the manager\'s office and points it out to her.',
        'This is a detail about Bettina, not about how the narrator sees himself.',
        'Clapping is polite. It does not contradict anything he claims about himself.'
      ],
      explain: 'An **unreliable narrator** is a speaker whose account the reader cannot fully trust. This narrator calls himself "the backbone" of produce and says he does not need the plaque. Then he builds a pyramid "right outside the manager\'s office" and mentions it "only twice." His actions show that he wants the award more than he admits.'
    },
    {
      type: 'dropdown', skill: 'Identify the narrator and perspective limits', stimulus: X_EMPLOYEE,
      stem: 'The story is told by a [[0]] narrator. As a result, readers learn about events [[1]].',
      blanks: [
        { options: ['first-person', 'third-person limited', 'third-person omniscient'], answer: 0 },
        { options: ['through every employee\'s private thoughts about the award', 'only through the narrator\'s own biased view, so readers must look past his claims', 'as plain facts, with no opinions included'], answer: 1 }
      ],
      hint: 'Look at the pronouns the storyteller uses for himself.',
      explain: 'The narrator uses *I* and *me*, so this is **first-person** point of view. We see only what he notices and believes. He never tells us what Bettina or the manager thinks. Because his view of himself is biased, readers must compare his words with his actions.'
    },
    {
      type: 'mc', skill: 'Identify verbal, situational, and dramatic irony', stimulus: X_EMPLOYEE,
      stem: 'The narrator expects the award, but it goes to Bettina for helping a customer. What kind of irony is this?',
      choices: [
        'verbal irony, because a character says the opposite of what he means',
        'dramatic irony, because the reader knows a secret that the characters do not',
        'situational irony, because the outcome is the opposite of what the narrator expected and worked for',
        'no irony, because the manager clearly explains her choice'
      ],
      answer: 2,
      hint: 'Compare what the narrator expected to happen with what actually happened.',
      why: [
        'The award announcement is an event, not a sarcastic remark.',
        'Readers learn about Bettina at the same moment as the narrator. No one holds a secret.',
        'Correct. He built a display to win, and the award goes to someone who quietly went "the extra mile" for a customer.',
        'An explanation does not remove the irony. The result still reverses what he expected.'
      ],
      explain: '**Situational irony** happens when the outcome is the opposite of what is expected. The narrator works to impress the manager. Meanwhile, Bettina wins for actually going "the extra mile": two hours in a parking lot to help a customer. It is not **verbal** irony (sarcasm) or **dramatic** irony (the reader knowing more than a character).'
    },
    {
      type: 'mc', skill: 'Analyze how style creates tone', stimulus: X_EMPLOYEE,
      stem: 'The story ends: "Then I went back to fix the pyramid. Somebody had taken an apple from the bottom." What effect do these short, flat sentences create?',
      choices: [
        'Quiet, wry humor: his prized display, like his pride, has been knocked a little loose.',
        'Anger: the narrator plans to find whoever took the apple and get revenge.',
        'Suspense: the story hints that a thief is working in the grocery store.',
        'Confusion: the point of view suddenly shifts from first person to third person.'
      ],
      answer: 0,
      hint: 'Think about what an apple pulled from the *bottom* of a pyramid would do to the stack.',
      why: [
        'Correct. The plain statements let readers see the joke the narrator does not state. His showpiece and his ego are both shaken.',
        'He states the facts calmly and shows no anger or plan.',
        'Customers take apples in a grocery store. The line is not meant to build suspense.',
        'The narrator still uses "I." The point of view does not change.'
      ],
      explain: 'The narrator does not say how he feels. He simply reports that he went to fix the pyramid and that an apple was gone from the bottom. That understated style creates a **wry** tone. Readers can see that his display, like his pride, is shaky, even though he never admits it.'
    },
    {
      type: 'multi', skill: 'Identify tone and mood from word choice', stimulus: X_DELMAR,
      stem: 'Which details help create an **uneasy** mood in this passage? Select all that apply.',
      choices: [
        'The key "stuck in the lock, then gave with a groan."',
        'The house is located on Delmar Street.',
        '"Something dripped, slow and steady, somewhere above the kitchen."',
        'A child\'s shoe sits at the foot of the stairs, "its laces still tied."',
        'Yusuf works as a home inspector.'
      ],
      answer: [0, 2, 3],
      hint: 'Mood comes from details that make the reader feel something. Which ones give you a chill?',
      why: [
        'Correct. The stuck key and the "groan" make the house seem to resist them.',
        'A street name is neutral information. It creates no feeling.',
        'Correct. The unseen, steady drip creates tension.',
        'Correct. A lone shoe with tied laces raises unsettling questions about who left it.',
        'His job is a neutral fact. It does not create a mood.'
      ],
      explain: '**Mood** is the feeling a passage creates in the reader. The groaning lock, the unseen drip and the single tied shoe all leave readers uneasy. The street name and Yusuf\'s job are facts with no emotional weight.'
    },
    {
      type: 'mc', skill: 'Analyze how style creates tone', stimulus: X_DELMAR,
      stem: 'Why does the author write "Something dripped, slow and steady, somewhere above the kitchen" instead of naming the source of the leak?',
      choices: [
        'To show that Yusuf is careless and does not check where leaks come from',
        'To give the exact location that Yusuf needs for his inspection report',
        'To suggest that the house will be repaired and sold very soon',
        'To build suspense, since the vague words "something" and "somewhere" leave readers unsure'
      ],
      answer: 3,
      hint: 'How would the sentence feel different if it said "The bathroom sink dripped"?',
      why: [
        'Yusuf has only just walked in. The sentence is not about his work habits.',
        'The words are vague on purpose. They give no exact location.',
        'Nothing in the sentence points to repairs or a sale.',
        'Correct. Not naming the source makes readers feel the same uncertainty as someone standing in the dark house.'
      ],
      explain: '**Style** is how an author uses words and sentences. The vague words *something* and *somewhere* hide the source of the sound. The rhythm of "slow and steady" stretches the moment. Together they create suspense. Compare a plain version, "The bathroom sink dripped," which has no tension at all.'
    },
    {
      type: 'mc', skill: 'Identify verbal, situational, and dramatic irony',
      stimulus: 'The moving truck\'s ramp buckled, and Keisha\'s couch slid off the end and landed in a puddle. She stared at the couch, then at her brother, who had insisted he knew how to load a truck. "Well, this is going great," she said. "Remind me to hire you again."',
      stem: 'Which type of irony does Keisha use?',
      choices: [
        'dramatic irony',
        'verbal irony',
        'situational irony',
        'personification'
      ],
      answer: 1,
      hint: 'Does Keisha really think things are "going great"?',
      why: [
        'Dramatic irony means the reader knows something a character does not. Here everyone sees the couch in the puddle.',
        'Correct. Keisha says the opposite of what she means. Things are going badly, and she will not hire him again.',
        'The ramp buckling is unlucky, but the question asks about what Keisha *says*. Her words are verbal irony.',
        'Personification gives human traits to objects. It is not a type of irony.'
      ],
      explain: '**Verbal irony** is saying the opposite of what you mean, often as sarcasm. Keisha says "this is going great" while her couch sits in a puddle. "Remind me to hire you again" means she will not.'
    },
    {
      type: 'mc', skill: 'Identify tone and mood from word choice',
      stimulus: 'Arlene taped a note to the break-room refrigerator: *"To whoever keeps borrowing my labeled yogurt: I hope you enjoyed it. I hope it was everything you dreamed of. Tomorrow I will bring a yogurt labeled with my name, my phone number, and a photo of my face. Please enjoy that one too."*',
      stem: 'Which word best describes the tone of Arlene\'s note?',
      choices: ['sarcastic', 'grateful', 'frightened', 'apologetic'],
      answer: 0,
      hint: 'Does Arlene really hope the person enjoyed her yogurt?',
      why: [
        'Correct. Her polite wishes ("I hope it was everything you dreamed of") mean the opposite, and the photo plan exaggerates her annoyance.',
        'Her words sound thankful on the surface, but she is complaining about stolen food.',
        'Nothing in the note shows fear. She is confident and annoyed.',
        'She is not saying sorry for anything. The note blames the yogurt thief.'
      ],
      explain: '**Tone** is the writer\'s attitude, shown by word choice. Arlene uses overly polite phrases she does not mean ("I hope it was everything you dreamed of"). She adds an absurd plan to label the yogurt with her face. The gap between her sweet words and her real annoyance makes the tone **sarcastic**.'
    }
  ]);
})();
