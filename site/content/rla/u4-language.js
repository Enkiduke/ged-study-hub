/* RLA Unit 4: Grammar and Language Editing
   All documents are original, written for this site (invented organizations and people).
   Drop-down questions follow the real test: one workplace document with 2-4 menus,
   and each menu's options differ only in the skill being tested.
   Disputed style points (the final "Oxford" comma, singular "they", Jones's vs. Jones')
   are mentioned where useful but never tested. */
(function () {
  const L = window.GED.lesson;

  /* ---------- Shared documents (several quiz questions edit the same document, like the real test) ---------- */

  const D_PARKING = `
**Memo** · To: All Fairview Clinic staff · From: Owen Pratt, Facilities · Re: Parking lot repaving

(1) The east parking lot will be repaved during the week of April 14. (2) Staff should park in the overflow lot on Birch Street, a shuttle will run every ten minutes from 6:30 a.m. to 7:30 p.m. (3) Because the shuttle seats only twelve people. (4) Please allow extra time in the morning. (5) Patients will still use the west lot, it will not be affected by the work. (6) Thank you for your patience while we improve our grounds.`;

  const D_SAFETY = `
**Notice** · Ridgeline Packaging · Second-shift safety update

(1) The box of safety glasses near the time clocks are empty again. (2) Each of the supervisors has extra pairs in the office. (3) There is two new rules for the cutting room this month. (4) Neither the forklift drivers nor the shift lead were told about the change in break times. (5) The safety team meets every Thursday to review these problems.`;

  const D_REFUND = `
**Email** · To: Customer Service Team · From: Priya Natarajan, Team Lead · Subject: Refund requests

(1) Starting Monday, Haldane Outdoor Supply will update their refund policy. (2) Every request over $200 must be approved by Marco or myself. (3) When a customer calls the manager about a delayed refund, he should get an answer within one business day. (4) Marco and I will review the new forms with you on Friday. (5) If you have questions before then, send them to Marco or me.`;

  const D_INCIDENT = `
**Incident Report** · Lakeshore Transit Authority · Bus 214

(1) On March 3, the driver of Bus 214 noticed a burning smell as she pulled away from the Elm Street stop. (2) She stops the bus and asked all passengers to step off. (3) A mechanic arrived twenty minutes later and seen smoke coming from the rear panel. (4) By the time the replacement bus arrived, the passengers had waited for over forty minutes. (5) The mechanic has wrote a full report for the maintenance team.`;

  const D_VOLUNTEER = `
**Newsletter** · Cedar Hollow Food Pantry · Volunteer spotlight

(1) Volunteers at the pantry sort donations, pack boxes, and they greet families at the door. (2) Arriving at 6 a.m. every Saturday, the loading dock is opened by Ray Okafor. (3) Ray has almost worked here for twelve years. (4) He says the job is not only about food but also about respect. (5) Many families thank him by name when they visit.`;

  const D_LEASE = `
**Letter** · Maple Row Apartments · To all residents

(1) It's time to renew leases for the coming year. (2) Please return you're signed form to the office by May 30. (3) Residents who's leases end in June will receive a reminder call. (4) The new rent amounts will not effect your parking fees. (5) If you would like to read the rules before you sign, we're happy to give you a copy.`;

  const D_BOOKSALE = `
**Email** · To: Northbrook Library volunteers · From: Gwen Abara · Subject: Spring book sale

(1) This year's book sale will be held on Saturday, May 10, in the main reading room. (2) After the sale ends we will pack the leftover books for the county shelter. (3) The volunteer's who signed up for setup should arrive at 8 a.m. (4) Our new branch manager, Luis Ferrer will open the doors at 9 a.m. (5) If you have questions, call the front desk.`;

  /* ======================================================================
     Lesson 1: Complete Sentences: Fragments, Run-ons, and Comma Splices
     ====================================================================== */
  const P_DOCK_SENT_OPENING = `All delivery drivers must log mileage before Friday at noon. Because the payroll office closes early for inventory.`;
  const sSentComplete = 'Fix sentence fragments';
  const sSentJoin = 'Fix run-ons and comma splices';
  const sSentEdit = 'Edit sentence boundaries in documents';
  L({
    id: 'r-sentences', guided: true,
    examples: {
      [sSentComplete]: 'What makes a complete sentence',
      [sSentJoin]: 'Run-ons and comma splices',
      [sSentEdit]: 'Editing practice'
    },
    objectives: ['Check that a sentence has a subject, a verb, and a complete thought', 'Find and fix fragments', 'Find and fix run-ons and comma splices', 'Choose the fix that keeps the meaning'],
    body: `
      **Quick check** · Which group of words is a **complete sentence**: *"Because the printer ran out of ink."* or *"Please refill the printer tray before noon."*?

      :::solution Check your answer
      **"Please refill the printer tray before noon."** Commands have an understood subject (*you*), a verb (*refill*), and a complete thought. Starting with *Because* leaves the first group unfinished.
      :::

      The language questions on the GED put you in the editor's chair. You see a work email, a memo, or a notice with drop-down menus in it, and you pick the version that is correct Standard English. One of the most common problems in those documents is a broken sentence: either a piece is missing, or two sentences have been jammed together. Fixing these is also the fastest way to make your own writing, including your GED essay, look polished.

      Read this short payroll reminder and spot which line is unfinished before reading the rules:

      > ${P_DOCK_SENT_OPENING}

      :::solution Check your prediction
      The second line (*"Because the payroll office closes early for inventory."*) has a subject and verb, yet *because* turns it into a **fragment**—it needs to attach to the first sentence. You'll fix a workplace email like this at the end of the lesson.
      :::

      If you watch the video, listen for why words like *because* and *however* behave differently when joining two ideas.

      {{video}}

      ## What makes a complete sentence

      A **complete sentence** expresses one finished thought with a **subject** (who or what acts) and a main **verb** (the action or state), whereas a **fragment** is an incomplete piece punctuated with a capital letter and a period as if it were whole. Checking all three parts keeps you from getting fooled by long phrases that lack a main verb.

      Why can a group of words with a subject and a verb still be a fragment? Because opening with a dependent linking word such as *because*, *although*, or *when* turns the whole clause into a setup that cannot stand on its own.

      A complete sentence needs three things:

      1. A **subject**: who or what the sentence is about.
      2. A **verb**: the action or state of being (*runs, is, signed*).
      3. A **complete thought**: it makes sense on its own.

      | Fragment (wrong) | What's missing | Complete sentence (right) |
      |---|---|---|
      | Sent the invoice on Tuesday. | A subject (who sent it?) | Maria sent the invoice on Tuesday. |
      | The new hire from the Dayton office. | A verb | The new hire from the Dayton office starts Monday. |
      | Because the elevator is broken. | A complete thought | Because the elevator is broken, deliveries will use the back door. |
      | Waiting for the delivery truck. | A subject and a full verb | We are waiting for the delivery truck. |

      > [!key] The rule in one sentence
      > Every sentence needs a subject, a verb, and a complete thought; if any piece is missing, it's a fragment.

      Watch for **linking words** that start a dependent idea: *because, although, when, if, since, while, unless, after, before, which*. A group of words that starts with one of these can't stand alone, even though it has a subject and a verb. Fix it by attaching it to the sentence before or after.

      One exception that is *not* a fragment: a command such as "Please sign in at the front desk." The subject *you* is understood, so it is a complete sentence.

      :::example Fixing a fragment in an email
      > We will close the front office at noon on Friday. Because the carpets are being cleaned. Please use the side entrance.

      **Find the problem.** "Because the carpets are being cleaned" has a subject (*carpets*) and a verb (*are being cleaned*), but it starts with *because*, so it is not a complete thought. Because of what?

      **Fix it by attaching it.** The reason explains the closing, so join it to the first sentence: *We will close the front office at noon on Friday because the carpets are being cleaned.* No comma is needed when the *because* part comes at the end.
      :::

      {{check:0}}

      ## Run-ons and comma splices

      A **run-on** jams two complete sentences together with zero punctuation, while a **comma splice** joins two complete sentences using only a comma. Knowing both boundary errors matters because a comma alone is too weak to separate two independent thoughts—even when a transition word like *however* follows it.

      Why does a comma splice often sound fine when read fast? In everyday speech we pause briefly between two connected ideas, so our ear accepts a comma—yet standard editing rules require a period, a semicolon, or a comma plus a **FANBOYS** word.

      | Problem | Example (wrong) |
      |---|---|
      | Run-on | The printer is jammed we can't print the schedule. |
      | Comma splice | The printer is jammed, we can't print the schedule. |

      There are four correct fixes. Each one works; pick the one that fits the meaning.

      | Fix | Example (right) |
      |---|---|
      | Period | The printer is jammed. We can't print the schedule. |
      | Comma + joining word | The printer is jammed, so we can't print the schedule. |
      | Semicolon | The printer is jammed; we can't print the schedule. |
      | Linking word | Because the printer is jammed, we can't print the schedule. |

      The seven joining words that can follow a comma spell **FANBOYS**: *for, and, nor, but, or, yet, so*.

      > [!key] The rule in one sentence
      > Two complete sentences need a period, a semicolon, or a comma plus a FANBOYS word between them; a comma alone is never enough.

      :::steps Checking a sentence on test day
      1. **Find each verb** and ask "Who or what is doing this?" That gives you the subject-verb pairs.
      2. **Count the complete thoughts.** One subject-verb pair that makes sense alone is one sentence.
      3. **If you count two, check the joint.** Is there a period, a semicolon, or a comma plus FANBOYS? If not, it's a run-on or a comma splice.
      4. **If a piece starts with a linking word** such as *because* or *when* and stands alone, it's a fragment. Attach it.
      5. **Read your choice in place.** The fixed sentence should sound like something a careful coworker would send.
      :::

      :::example Spotting the "however" trap
      > Our team finished the inventory count, however, the numbers don't match last month's report.

      There are two complete thoughts: *Our team finished the inventory count* and *the numbers don't match last month's report*. Words like *however, therefore, also,* and *then* are **not** FANBOYS, so a comma before them still makes a comma splice.

      **Correct:** *Our team finished the inventory count; however, the numbers don't match last month's report.* A period works too: *...count. However, the numbers...*
      :::

      {{check:2}}

      ### Where did this go off track?

      {{check:3}}

      > [!warn] Common traps on sentence questions
      > - **A long fragment.** Length doesn't make a sentence. "The training session for all new warehouse employees on the second floor" is long, but it has no verb.
      > - **The comma that sounds fine.** Many comma splices sound OK when you read them quickly. Count the subject-verb pairs instead of trusting your ear.
      > - **The fake fix.** Putting *however*, *then*, or *also* after a comma does not fix a comma splice.
      > - **The fix that changes the meaning.** "The bus was late, so I missed my shift" and "The bus was late, but I missed my shift" are both punctuated correctly. Only one makes sense.

      > [!strategy] Drop-down strategy
      > In a drop-down, the choices usually differ only in punctuation or one joining word. Read the words on **both sides** of the menu before you pick. Many wrong answers look fine if you read only the words inside the menu.

      ## Stringy sentences and emphasis

      A **stringy sentence** chains three or more complete thoughts together with *and*, *so*, or *but*, making the sentence ramble even when commas are in place. Comparing **coordination** (joining equal ideas with comma + FANBOYS) against **subordination** (tucking a less important or background idea into a dependent clause with *because*, *although*, or *while*) lets you stop rambling and spotlight what matters most.

      Why does choosing subordination over *and... and...* matter? When every clause sits at the same level, readers cannot tell which fact is the main point and which fact is just background.

      | Weak (stringy or flat) | Stronger fix | Why it works |
      |---|---|---|
      | The printer jammed, and Maya cleared the tray, and she restarted the job, and the flyers finished on time. | After the printer jammed, Maya cleared the tray and restarted the job. As a result, the flyers finished on time. | Breaks a four-part *and* chain into clean, logical steps. |
      | The road flooded overnight, and all morning deliveries arrived on time. | **Although the road flooded overnight,** all morning deliveries arrived on time. | **Subordination:** puts the obstacle in the *although* clause so arriving on time gets the emphasis. |

      :::example Turning a stringy note into focused sentences
      > Draft: *The new badge scanner is slow, and it beeps loudly, and workers wait in line, and the lobby gets crowded before 8 a.m.*

      Even with commas before every *and*, this four-clause chain feels breathless. **Fix:** *Because the new badge scanner is slow and loud, workers wait in line and the lobby gets crowded before 8 a.m.* Subordinating the cause (*Because...*) makes the crowding stand out clearly without repeating *and*.
      :::

      {{check:5}}

      {{check:6}}

      ## Editing practice

      **Document editing** puts sentence-boundary rules to work inside realistic workplace memos, notices, and emails where most lines are fine and only marked spots need fixing. Reading one sentence before and after each edit guarantees your fix fits both grammar and meaning.

      Why check meaning after fixing punctuation? Because both *so* and *but* are legal FANBOYS after a comma, yet choosing the wrong one flips cause and contrast.

      :::example Editing a break room notice
      > (1) The break room refrigerator will be cleaned out on Friday at 3 p.m. (2) Anything left inside will be thrown away. (3) Including containers with names on them. (4) We know this is a hassle, thank you for helping keep the kitchen clean.

      **Sentence 3** is a fragment: it has no subject and no full verb. It adds detail to sentence 2, so attach it: *Anything left inside will be thrown away, including containers with names on them.*

      **Sentence 4** is a comma splice: *We know this is a hassle* and *thank you for helping keep the kitchen clean* can each stand alone. The simplest fix is a period: *We know this is a hassle. Thank you for helping keep the kitchen clean.*

      Sentence 1 and sentence 2 are already correct. On the real test, most of the document will be fine. Only the menus need your attention.
      :::

      {{check:1}}

      ## Back to the payroll reminder

      Return to the opening payroll reminder and choose the revision that fixes the fragment cleanly.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sSentComplete,
        hint: 'Check each choice for a main subject, a main verb, and no unattached linking word.',
        stem: 'Which of these is a complete sentence?',
        choices: ['Although the new schedule starts next week.', 'The supervisor posted the new schedule next to the time clock.', 'Posting the new schedule next to the time clock.', 'The new schedule that the supervisor posted next to the time clock.'],
        answer: 1,
        coach: ['*Although* turns this into a setup—what happened although the schedule starts?', null, 'Who is posting? An *-ing* phrase with no subject or helper verb is a fragment.', 'Watch out: *posted* sits inside *that the supervisor posted*—what did *the new schedule* do?'],
        why: ['*Although* makes this a dependent idea. Although the schedule starts, what happens?', 'Correct. Subject (*supervisor*), verb (*posted*), and a complete thought.', 'There is no subject, and *posting* alone is not a full verb.', 'This is a long subject with no main verb. The schedule... what?'],
        explain: 'Only choice B has a subject (*the supervisor*), a verb (*posted*), and a complete thought. Choice D is the most tempting because it is long and contains the verb *posted*, but that verb belongs to the describing part (*that the supervisor posted*). The main subject, *the new schedule*, never gets a verb of its own.'
      },
      {
        type: 'dropdown', skill: sSentEdit,
        hint: 'Count the complete thoughts on each side of the blank; use a period or comma + FANBOYS.',
        stem: 'Choose the correct option for each menu in this email.\n\nHi Tanya,\n\nThe shipment from Corwin Supply arrived this [[0]] were damaged. I took photos of both [[1]] signed the damage form before he left.',
        blanks: [
          { options: ['morning, two boxes', 'morning. Two boxes', 'morning two boxes'], answer: 1 },
          { options: ['boxes, the driver', 'boxes, and the driver', 'boxes the driver'], answer: 1 }
        ],
        explain: 'Each menu joins two complete sentences. In the first, *The shipment arrived this morning* and *Two boxes were damaged* each stand alone, so a **period** separates them; a comma alone would make a comma splice, and nothing at all would make a run-on. In the second, a **comma plus the joining word "and"** correctly joins *I took photos of both boxes* and *the driver signed the damage form*. The comma-only choice is the tempting one, but it is a comma splice.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Run-on: *The loading dock closes at 4:00 p.m. drivers arriving later must call dispatch.*',
        hint: 'Look for a period, semicolon, or comma + FANBOYS joining the two complete sentences.',
        stem: 'Which revision fixes this run-on sentence correctly?',
        choices: [
          'The loading dock closes at 4:00 p.m., drivers arriving later must call dispatch.',
          'The loading dock closes at 4:00 p.m.; therefore, drivers arriving later must call dispatch.',
          'The loading dock closes at 4:00 p.m., however, drivers arriving later must call dispatch.',
          'The loading dock closes at 4:00 p.m., because drivers arriving later must call dispatch.'
        ],
        answer: 1,
        coach: ['A comma alone between two complete sentences creates a comma splice.', null, '*However* after a comma is still a comma splice—it is not a FANBOYS word.', '*Because* flips the logic—calling dispatch does not cause the dock to close at 4:00 p.m.'],
        explain: 'Putting a **semicolon** before *therefore* and a comma after it correctly joins the two complete sentences and keeps the cause-and-effect meaning.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Sentence: *The copier is out of paper, therefore, I ordered two boxes from supply.*',
        hint: 'Check whether *therefore* is one of the seven FANBOYS words (*for, and, nor, but, or, yet, so*).',
        stem: 'A learner said this sentence is punctuated correctly because *therefore* joins the two parts. Why is the learner wrong?',
        choices: [
          'Words like *therefore* and *however* are not FANBOYS, so putting only a comma before *therefore* leaves a comma splice.',
          'You can never put a comma after *therefore*.',
          'The first half (*The copier is out of paper*) is a fragment.',
          'Only a colon can ever precede *therefore*.'
        ],
        answer: 0,
        coach: [null, 'You *do* put a comma after *therefore*; the error is using only a comma *before* it.', '*The copier is out of paper* has a subject and verb and stands alone.', 'A period or semicolon—not a colon—goes before *therefore*.'],
        explain: '*Therefore* is a transition word, **not a FANBOYS conjunction**, so between two complete thoughts it needs a **semicolon or period** before it.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_DOCK_SENT_OPENING, skill: sSentComplete,
        reflect: 'How did spotting the linking word *Because* tell you right away how to fix the second line?',
        hint: 'Attach the *because* clause to the sentence it explains.',
        stem: 'Which revision fixes the fragment in the opening payroll reminder?',
        choices: [
          'All delivery drivers must log mileage before Friday at noon, payroll closes early for inventory.',
          'All delivery drivers must log mileage before Friday at noon. Payroll closing early for inventory.',
          'All delivery drivers must log mileage before Friday at noon because the payroll office closes early for inventory.',
          'Because the payroll office closes early for inventory. All delivery drivers must log mileage before Friday at noon.'
        ],
        answer: 2,
        coach: ['Joining two complete sentences with only a comma creates a comma splice.', '*Payroll closing early* has no full verb—it is still a fragment.', null, 'That leaves the *because* clause standing alone as a fragment.'],
        explain: 'Attaching the *because* clause directly to the end of the main clause turns two pieces into **one complete, logical sentence**.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Draft report: *The forklift battery died, and the mechanic brought a charger, and the driver moved two pallets by hand, and the truck still left on time.*',
        hint: 'Break up the stringy *and... and...* chain while keeping the facts accurate.',
        stem: 'Which revision best fixes this stringy sentence?',
        choices: [
          'The forklift battery died, the mechanic brought a charger, the driver moved two pallets by hand, the truck still left on time.',
          'The forklift battery died, and the mechanic brought a charger, so the driver moved two pallets by hand, and the truck still left on time.',
          'When the forklift battery died, the mechanic brought a charger while the driver moved two pallets by hand. As a result, the truck still left on time.',
          'The forklift battery dying, the mechanic brought a charger and moved two pallets by hand before the truck left on time.'
        ],
        answer: 2,
        coach: [
          'Replacing *and* with commas alone turns the stringy chain into four comma splices.',
          'Changing one *and* to *so* still leaves four complete clauses strung together in one breathless line.',
          null,
          'That rewrite alters who moved the pallets and opens with a clunky dangling phrase.'
        ],
        why: [
          'Removing *and* without adding periods or semicolons creates comma splices.',
          'Four independent clauses chained with *and/so/and* remain a stringy run-on style.',
          'Correct. Subordinating *When the forklift battery died* and splitting before *As a result* keeps every fact clear.',
          'This shifts who moved the pallets from the driver to the mechanic.'
        ],
        explain: 'A four-part *and... and...* chain hides the flow of cause and time. Choice C breaks the chain into two crisp sentences and uses **When** and **while** to organize the actions clearly.'
      },
      {
        type: 'mc', skill: sSentEdit,
        stimulus: 'Two facts: *(1) Our delivery van is twelve years old. (2) It passed every safety check yesterday.*',
        hint: 'To emphasize passing the safety check, tuck the van\'s age into a dependent contrast clause (*Although...*).',
        stem: 'Which revision best emphasizes that the van **passed every safety check**?',
        choices: [
          'Our delivery van is twelve years old, and it passed every safety check yesterday.',
          'Although our delivery van is twelve years old, it passed every safety check yesterday.',
          'Although our delivery van passed every safety check yesterday, it is twelve years old.',
          'Our delivery van is twelve years old, so it passed every safety check yesterday.'
        ],
        answer: 1,
        coach: [
          'Joining with *, and* gives equal weight to both facts instead of spotlighting the safety pass.',
          null,
          'Putting *passed every safety check* inside the *Although* clause downplays it and emphasizes the van\'s age instead.',
          'Using *so* wrongly claims the van passed inspection *because* it is twelve years old.'
        ],
        why: [
          'Coordination (*, and*) treats age and passing equally.',
          'Correct. Subordinating the van\'s age with *Although* places the main emphasis on passing every check.',
          'This puts the main point in the dependent clause and emphasizes its age instead.',
          'A van does not pass inspection *because* it is old, so *so* flips the logic.'
        ],
        explain: 'Subordination puts the background fact in a dependent clause so the main clause stands out. **Although our delivery van is twelve years old** sets up the contrast and spotlights **it passed every safety check yesterday**.'
      }
    ],
    keyPoints: [
      'A sentence needs a subject, a verb, and a complete thought.',
      'A group of words that starts with *because, when, although*, or a similar word cannot stand alone.',
      'Join two complete sentences with a period, a semicolon, or a comma plus FANBOYS (for, and, nor, but, or, yet, so).',
      '*However* and *therefore* after a comma do not fix a comma splice.',
      'Pick the fix that keeps the meaning, and read the words on both sides of the menu.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sSentEdit, followUp: true,
        stem: 'Choose the correct option for each menu in this notice to tenants.\n\n**Greenway Court Apartments: Water Shutoff**\n\nThe water will be shut off on Wednesday from 9 a.m. to 1 p.m. [[0]] replace the main valve in the basement. If you need water during that time, [[1]] the night before. Building staff will be on site all [[2]] call the office at 555-0142.',
        blanks: [
          { options: ['Crews will', 'While crews', 'Because crews'], answer: 0 },
          { options: ['fill bathtubs or large pots', 'filling bathtubs or large pots', 'which fills bathtubs or large pots'], answer: 0 },
          { options: ['morning, if you have a problem,', 'morning if you have a problem,', 'morning. If you have a problem,'], answer: 2 }
        ],
        explain: '**Menu 1:** *While crews replace...* and *Because crews replace...* are fragments, because they start with linking words and nothing finishes the thought. *Crews will replace* makes a complete sentence. **Menu 2:** after *If you need water during that time,* the sentence needs a main verb. *Fill bathtubs* is a command (the subject *you* is understood); *filling* and *which fills* leave the sentence unfinished. **Menu 3:** *Building staff will be on site all morning* is complete, and so is *If you have a problem, call the office*. They need a **period** between them. The first choice looks careful because it has two commas, but it is still a comma splice.'
      },
      {
        type: 'mc', stimulus: D_PARKING, skill: sSentJoin, followUp: true,
        stem: 'What is the best way to fix the error in sentence 2?',
        choices: ['Replace the comma after *Street* with a period, and capitalize *a*.', 'Remove the comma after *Street*.', 'Add *however* after the comma.', 'Add a comma after *shuttle*.'],
        answer: 0,
        coach: [null, 'Removing the comma turns a comma splice into a run-on.', '*However* is not a FANBOYS word, so a comma before it is still a comma splice.', 'Adding a comma after *shuttle* breaks subject from verb without fixing the splice.'],
        why: ['Correct. Sentence 2 is two complete sentences, and a period separates them.', 'Removing the comma turns the comma splice into a run-on.', '*However* is not a FANBOYS word, so the sentence would still be a comma splice. It also makes no sense here.', 'A comma between the subject and verb adds a new error and leaves the splice.'],
        explain: '*Staff should park in the overflow lot on Birch Street* and *a shuttle will run every ten minutes...* are both complete sentences. Joined by only a comma, they form a **comma splice**. A period fixes it. Choice C is the classic trap: *however* after a comma does not fix a comma splice.'
      },
      {
        type: 'mc', stimulus: D_PARKING, skill: sSentComplete, followUp: true,
        stem: 'Sentence 3 is a fragment. Which revision of sentences 3 and 4 is correct?',
        choices: ['The shuttle seats only twelve people, please allow extra time in the morning.', 'Because the shuttle seats only twelve people, please allow extra time in the morning.', 'Because the shuttle seats only twelve people, and please allow extra time in the morning.', 'Because the shuttle seats only twelve people. Please allow extra time, in the morning.'],
        answer: 1,
        coach: ['Dropping *because* leaves two complete sentences joined by a comma (a comma splice).', null, 'Adding *and* after a *because* clause leaves the *because* clause stranded.', 'The period leaves sentence 3 as a fragment.'],
        why: ['This removes the fragment but creates a comma splice: two complete sentences joined by a comma.', 'Correct. The *because* part is attached to the sentence it explains.', 'The *and* leaves the *because* part with nothing to attach to.', 'Sentence 3 is still a fragment, and the new comma is unnecessary.'],
        explain: '*Because the shuttle seats only twelve people* is a fragment: it gives a reason but no main idea. Attaching it to sentence 4 with a comma makes one complete sentence. Choice A is tempting because it looks like it removes the problem, but dropping *because* leaves two complete sentences joined by a comma, which is a comma splice.'
      },
      {
        type: 'mc', stimulus: D_PARKING, skill: sSentEdit,
        stem: 'Which change corrects sentence 5?',
        choices: ['Change *lot, it* to *lot it*.', 'Change *lot, it* to *lot, so it*.', 'Change *lot, it* to *lot, however, it*.', 'Change *lot, it* to *lot, which*.'],
        answer: 3,
        coach: ['Removing the comma makes a run-on.', 'Check the logic of *so*: do patients use the west lot *because* repairs skip it, or does *which* describe the lot?', '*However* after a comma is still a comma splice.', null],
        why: ['Removing the comma creates a run-on.', 'The punctuation is correct, but *so* says patients use the west lot *because of* the repairs not affecting it, which is backward logic.', '*However* after a comma is still a comma splice.', 'Correct. *Which will not be affected by the work* becomes a describing part of one sentence.'],
        explain: 'Sentence 5 is a comma splice. Changing *it* to *which* turns the second half into a describing clause, so the result is one correct sentence: *Patients will still use the west lot, which will not be affected by the work.* Choice B is the tempting one because *so* is a FANBOYS word, but it creates a cause-and-effect link that the memo does not mean.'
      },
      {
        type: 'drag', skill: sSentComplete,
        stem: 'Drag each word group to show whether it is a **complete sentence**, a **fragment**, or a **run-on or comma splice**.',
        items: ['The meeting was moved to Thursday.', 'Since the meeting was moved to Thursday.', 'The meeting was moved, the room was booked.', 'Please sign in at the front desk.', 'The forms that are kept in the blue folder.', 'The van broke down we took the bus.'],
        targets: [{ label: 'Complete sentence', answer: [0, 3] }, { label: 'Fragment', answer: [1, 4] }, { label: 'Run-on or comma splice', answer: [2, 5] }],
        explain: '"The meeting was moved to Thursday" is complete, and so is "Please sign in at the front desk" (a command, with *you* understood). "Since the meeting was moved..." starts with a linking word and never finishes, and "The forms that are kept in the blue folder" has no main verb, so both are **fragments**. "The meeting was moved, the room was booked" is a comma splice, and "The van broke down we took the bus" is a run-on.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stem: 'Which choice does **not** correctly fix this comma splice?\n\n*The clinic opens at 8 a.m., the phones are answered starting at 7:30.*',
        choices: ['The clinic opens at 8 a.m.; the phones are answered starting at 7:30.', 'The clinic opens at 8 a.m., but the phones are answered starting at 7:30.', 'The clinic opens at 8 a.m., however, the phones are answered starting at 7:30.', 'Although the clinic opens at 8 a.m., the phones are answered starting at 7:30.'],
        answer: 2,
        coach: ['A semicolon correctly joins two complete sentences.', 'A comma plus *but* (FANBOYS) correctly joins two complete sentences.', null, '*Although* turns the first part into a dependent clause, so one comma correctly joins them.'],
        hint: 'Which choice still has only a comma between two complete sentences?',
        why: ['A semicolon correctly joins two complete sentences.', 'A comma plus *but* (a FANBOYS word) is correct, and *but* fits the contrast.', 'Correct. *However* is not a FANBOYS word, so this is still a comma splice.', '*Although* makes the first part dependent, so this is one correct sentence.'],
        explain: 'Choices A, B, and D use three of the four correct fixes: a semicolon, a comma plus FANBOYS, and a linking word. Choice C only adds *however*, which cannot join two sentences after a comma. To use *however* correctly, write *...8 a.m.; however, the phones...*'
      },
      {
        type: 'dropdown', skill: sSentEdit,
        stem: 'Choose the correct option for each menu in this email.\n\nGood morning, team,\n\nThe quarterly sales meeting has been moved to the large conference room. [[0]] more chairs than the small room. Lunch will be delivered at [[1]] tell Kevin by Tuesday if you need a vegetarian meal.',
        blanks: [
          { options: ['Which has', 'It has', 'Having'], answer: 1 },
          { options: ['noon, please', 'noon. Please', 'noon please'], answer: 1 }
        ],
        explain: '**Menu 1:** *Which has more chairs* and *Having more chairs* are fragments when they stand alone after a period. *It has more chairs than the small room* is complete. **Menu 2:** *Lunch will be delivered at noon* and *Please tell Kevin...* are two complete sentences, so they need a **period**. The comma choice is a comma splice, and the choice with no punctuation is a run-on.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Notice draft: *We painted the lobby over the weekend, and we replaced the ceiling tiles, and we hung new exit signs, and the clinic reopened on Monday.*',
        hint: 'Eliminate the stringy *and... and...* chain by grouping related tasks and splitting cleanly.',
        stem: 'Which revision best fixes this stringy sentence?',
        choices: [
          'Over the weekend, we painted the lobby, we replaced the ceiling tiles, we hung new exit signs, the clinic reopened on Monday.',
          'We painted the lobby over the weekend, and we replaced the ceiling tiles, and hung new exit signs before the clinic reopened on Monday.',
          'Over the weekend, we painted the lobby, replaced the ceiling tiles, and hung new exit signs; the clinic reopened on Monday.',
          'We painted the lobby, and replaced ceiling tiles, and hung exit signs, and the clinic reopened on Monday.'
        ],
        answer: 2,
        coach: [
          'Replacing *and* with commas creates three comma splices.',
          'This still joins two clauses with *, and we* and mixes a comma before *and hung*.',
          null,
          'Repeating *and... and...* without grouping the verbs leaves the sentence clunky.'
        ],
        why: [
          'Commas alone cannot separate four complete clauses.',
          'It keeps an unnecessary *and we* and puts a comma before a single predicate item (*hung*).',
          'Correct. Combining the three weekend tasks into one smooth list and separating the reopening with a semicolon removes the stringy chain.',
          'Putting commas before *and replaced* and *and hung* keeps the stringy rhythm and adds comma errors.'
        ],
        explain: 'Stringy *and... and...* sentences feel repetitive even when technically punctuated. Choice C groups the three weekend tasks (*painted..., replaced..., and hung...*) and uses a semicolon before the final complete thought. Choice B is tempting, but keeping *and we replaced...* still feels choppy.'
      },
      {
        type: 'mc', skill: sSentEdit,
        stimulus: 'Draft memo: *A snowstorm delayed morning trucks on Route 4, and the warehouse shipped every customer order before 5:00 p.m.*',
        hint: 'Put the snowstorm delay in a dependent clause (*Although...*) so the crew\'s success gets the main spotlight.',
        stem: 'Which revision uses subordination to emphasize that **every customer order shipped on time**?',
        choices: [
          'Although a snowstorm delayed morning trucks on Route 4, the warehouse shipped every customer order before 5:00 p.m.',
          'Although the warehouse shipped every customer order before 5:00 p.m., a snowstorm delayed morning trucks on Route 4.',
          'A snowstorm delayed morning trucks on Route 4, so the warehouse shipped every customer order before 5:00 p.m.',
          'A snowstorm delayed morning trucks on Route 4, and the warehouse shipped every customer order before 5:00 p.m.'
        ],
        answer: 0,
        coach: [
          null,
          'Putting *shipped every customer order* after *Although* makes the shipping achievement sound like background detail.',
          '*So* falsely says the snowstorm caused on-time shipping.',
          'Coordination (*, and*) gives equal weight to the delay and the achievement.'
        ],
        why: [
          'Correct. Subordinating the snowstorm places full emphasis on shipping every order before 5:00 p.m.',
          'This emphasizes the snowstorm delay instead of the on-time shipping.',
          'The snowstorm did not cause the warehouse to ship orders on time.',
          'Both ideas share equal weight rather than highlighting the main accomplishment.'
        ],
        explain: 'When you want one idea to stand out, tuck the obstacle or background fact into a dependent clause. Choice A puts the delay after **Although**, spotlighting **the warehouse shipped every customer order before 5:00 p.m.** Choice B reverses the emphasis.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sSentComplete,
        stimulus: 'Notice draft: "(1) All shift supervisors must complete the safety checklist before locking up. (2) Including the rear loading bay and the cold-storage door."',
        hint: 'Check whether line (2) has a subject and main verb of its own.',
        stem: 'Which choice fixes the fragment in line (2)?',
        choices: [
          'All shift supervisors must complete the safety checklist before locking up, including the rear loading bay and the cold-storage door.',
          'All shift supervisors must complete the safety checklist before locking up. While checking the rear loading bay and the cold-storage door.',
          'All shift supervisors must complete the safety checklist, including. The rear loading bay and the cold-storage door.',
          'Including the rear loading bay, and the cold-storage door.'
        ],
        answer: 0,
        coach: [null, 'Starting with *While checking* leaves a dependent fragment.', 'Putting a period after *including* still leaves a fragment.', 'That is still a fragment with no subject or main verb.'],
        explain: 'Attaching *including the rear loading bay and the cold-storage door* with a comma integrates the detail into the complete sentence.'
      },
      {
        type: 'mc', skill: sSentComplete,
        stimulus: 'Draft email: "The applicants who passed the written typing test and completed the ten-minute interview with the store manager."',
        hint: 'Ask: what did the applicants do? Where is the main verb for *The applicants*?',
        stem: 'Which revision turns this long fragment into a complete sentence?',
        choices: [
          'The applicants who passed the written typing test and completed the ten-minute interview with the store manager on Tuesday.',
          'Because the applicants who passed the written typing test and completed the ten-minute interview with the store manager.',
          'The applicants who passed the written typing test and completed the ten-minute interview with the store manager will start training Monday.',
          'Passing the written typing test and completing the ten-minute interview with the store manager.'
        ],
        answer: 2,
        coach: ['Adding *on Tuesday* still leaves *The applicants* without a main verb.', 'Adding *Because* makes it even more dependent.', null, 'Two *-ing* phrases still have no subject or main verb.'],
        explain: 'Adding the main verb **will start training Monday** completes the thought for the subject *The applicants*.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Memo line: "The badge reader at Gate B is offline today please enter through the lobby."',
        hint: 'Spot where two complete thoughts meet with no punctuation.',
        stem: 'Which revision fixes this run-on sentence?',
        choices: [
          'The badge reader at Gate B is offline today, please enter through the lobby.',
          'The badge reader at Gate B is offline today; therefore, please enter through the lobby.',
          'The badge reader at Gate B is offline today, therefore, please enter through the lobby.',
          'The badge reader at Gate B is offline today; and please enter through the lobby.'
        ],
        answer: 1,
        coach: ['Replacing no punctuation with just a comma creates a comma splice.', null, 'A comma before *therefore* is still a comma splice.', 'Avoid a semicolon right before *and* here—use comma + *and* or semicolon + *therefore*.'],
        explain: 'Using a **semicolon before *therefore*** and a comma after it properly separates the two complete sentences.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Email line: "Our clinic opens an hour early on Tuesdays, however, the lab does not draw blood until 8:00 a.m."',
        hint: 'Check what punctuation belongs before *however* between two complete sentences.',
        stem: 'Which fix removes the comma splice cleanly?',
        choices: [
          'Change *Tuesdays, however,* to *Tuesdays; however,*',
          'Remove the comma after *Tuesdays*',
          'Remove *however* and leave the comma',
          'Change *however* to *therefore*'
        ],
        answer: 0,
        coach: [null, 'Removing the comma creates a run-on sentence.', 'Leaving only the comma keeps the comma splice.', 'Changing the transition word without fixing the punctuation keeps the comma splice and hurts meaning.'],
        explain: 'Replacing the comma before *however* with a **semicolon** (or period) fixes the comma splice.'
      },
      {
        type: 'dropdown', skill: sSentEdit,
        stem: 'Choose the correct option for each menu in this building notice.\n\n**Notice** · Oak Street Clinic\n\nThe elevator is scheduled for inspection tomorrow [[0]] expect short delays between 10 a.m. and noon. [[1]] please use the north stairwell if you are able.',
        blanks: [
          { options: ['morning, please', 'morning. Please', 'morning please'], answer: 1 },
          { options: ['To avoid waiting,', 'Avoiding waiting,', 'Which avoids waiting,'], answer: 0 }
        ],
        explain: 'Menu 1 separates two complete sentences with a **period**. Menu 2 uses **To avoid waiting,** as a clear opening phrase before the command *please use the north stairwell*.'
      },
      {
        type: 'mc', skill: sSentEdit,
        stimulus: 'Draft: "The delivery truck arrived early, ___ the warehouse doors were still locked."',
        hint: 'Pick a comma + FANBOYS choice that fits the contrast between arriving early and locked doors.',
        stem: 'Which option completes the sentence with correct punctuation and logic?',
        choices: ['so', 'but', 'however,', 'because'],
        answer: 1,
        coach: ['Did arriving early *cause* the doors to be locked? Look at the contrast.', null, '*However,* after a comma makes a comma splice.', 'Did locked doors *cause* the truck to arrive early?'],
        explain: 'After the existing comma, **but** (a FANBOYS conjunction) joins the two complete sentences while expressing the contrast.'
      },
      {
        type: 'mc', skill: sSentJoin,
        stimulus: 'Draft log: *The register froze at noon, and the cashier called support, and the technician reset the screen, and the line cleared in five minutes.*',
        hint: 'Look for the revision that breaks the long *and... and...* chain cleanly.',
        stem: 'Which revision best fixes this stringy sentence?',
        choices: [
          'The register froze at noon, the cashier called support, the technician reset the screen, the line cleared in five minutes.',
          'When the register froze at noon, the cashier called support. After the technician reset the screen, the line cleared in five minutes.',
          'The register froze at noon, and the cashier called support, so the technician reset the screen, and the line cleared in five minutes.',
          'Freezing at noon, the cashier called support and the technician reset the screen before the line cleared.'
        ],
        answer: 1,
        coach: [
          'Replacing *and* with commas creates multiple comma splices.',
          null,
          'Four independent clauses chained with *and/so/and* remain a stringy sentence.',
          'Opening with *Freezing at noon* suggests the cashier—not the register—was freezing.'
        ],
        explain: 'Splitting the four-clause *and* chain into two clear sentences with **When** and **After** eliminates stringy repetition and clarifies sequence.'
      },
      {
        type: 'mc', skill: sSentEdit,
        stimulus: 'Draft note: *The training manual was revised last month, and it still covers every safety step clearly.*',
        hint: 'Use a subordination word (*Even though* / *Although*) before the less important contrast fact.',
        stem: 'Which revision uses subordination to emphasize that the manual **still covers every safety step clearly**?',
        choices: [
          'Although the training manual covers every safety step clearly, it was revised last month.',
          'The training manual was revised last month, so it still covers every safety step clearly.',
          'Although the training manual was revised last month, it still covers every safety step clearly.',
          'The training manual was revised last month, and it still covers every safety step clearly.'
        ],
        answer: 2,
        coach: [
          'That puts *covers every safety step* in the background clause and highlights the revision date.',
          'A revision does not automatically *cause* something to *still* cover steps clearly—*so* misses the contrast.',
          null,
          'Coordination (*, and*) leaves both facts at equal weight.'
        ],
        explain: 'Placing the revision date in the dependent **Although** clause spotlights the main point: **it still covers every safety step clearly**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 2: Subject-Verb Agreement
     ====================================================================== */
  const P_ROSTER_OPENING = `The box of updated employee handbooks (sit / sits) beside the front counter, and neither the night lead nor the new cashiers (has / have) picked up a copy yet.`;
  const sSvBasic = 'Match singular and plural subjects and verbs';
  const sSvTricky = 'Handle tricky subjects and intervening phrases';
  const sSvEdit = 'Edit agreement in workplace documents';
  L({
    id: 'r-subject-verb', guided: true,
    examples: {
      [sSvBasic]: 'The basic rule',
      [sSvTricky]: 'Six tricky situations',
      [sSvEdit]: 'Editing practice'
    },
    objectives: ['Match singular subjects with singular verbs and plural subjects with plural verbs', 'Find the true subject when other words get in the way', 'Handle *and*, *or*, *each*, *there is*, and group nouns'],
    body: `
      **Quick check** · Which verb agrees with the subject in *"The list of emergency phone numbers (is / are) taped inside the cabinet"*?

      :::solution Check your answer
      **Is.** Cross out *of emergency phone numbers*—the subject is *list* (singular), not *numbers*.
      :::

      A verb has to match its subject. "The drivers is late" sounds wrong to most people right away. But the GED rarely makes it that easy. Test writers put extra words between the subject and the verb, or flip the sentence around, so that your ear gets fooled. This lesson shows you how to find the true subject every time.

      Read this opening sentence and predict which verb fits **both** blanks before checking the rules:

      > ${P_ROSTER_OPENING}

      :::solution Check your prediction
      First blank: *box* is singular, so **sits**. Second blank: with *neither... nor*, match the closer subject (*cashiers*, plural), so **have**. You'll verify that rule at the end of the lesson.
      :::

      If you watch the video, listen for how crossing out prepositional phrases exposes the true subject right away.

      {{video}}

      ## The basic rule

      **Subject-verb agreement** means matching a singular (one) subject with a singular verb and a plural (more than one) subject with a plural verb. Keeping this rule straight matters because nouns and present-tense verbs use **-s** in opposite ways: plural nouns add *-s* (*drivers*), while singular present-tense verbs add *-s* (*runs*).

      Why watch the *-s* ending carefully? A singular subject (*driver*) pairs with a verb ending in *-s* (*drives*), whereas a plural subject (*drivers*) drops the *-s* from the verb (*drive*).

      | Singular subject (one) | Plural subject (more than one) |
      |---|---|
      | The driver **is** late. | The drivers **are** late. |
      | The report **was** finished. | The reports **were** finished. |
      | She **has** a key. | They **have** a key. |
      | The machine **runs** all night. | The machines **run** all night. |

      *I* and *you* always use the plural-looking form: *I have, you are, you were.*

      > [!key] The rule in one sentence
      > A singular subject takes a singular verb and a plural subject takes a plural verb, no matter what words come between them.

      {{check:2}}

      ## Six tricky situations

      **Tricky agreement patterns**—phrases between subject and verb, *each/everyone*, *there is/are*, *or/nor*, and group nouns—are designed to put a distracting noun right next to the verb. Learning how each pattern hides the real subject prevents your ear from matching the nearest noun by mistake.

      Why does *"The box of cleaning supplies are..."* trick so many readers? Because *supplies* sits right beside the verb—crossing out *of cleaning supplies* lets you hear *"The box is"* immediately.

      | Situation | Wrong | Right | Why |
      |---|---|---|---|
      | Words between subject and verb | The list of new procedures **are** posted. | The list of new procedures **is** posted. | The subject is *list*, not *procedures*. |
      | Two subjects joined by *and* | The nurse and the doctor **is** on call. | The nurse and the doctor **are** on call. | Two people = plural. |
      | Subjects joined by *or* or *nor* | Neither the manager nor the clerks **knows** the code. | Neither the manager nor the clerks **know** the code. | Match the subject **closer** to the verb (*clerks*). |
      | *Each, every, everyone, anyone, nobody* | Each of the trucks **need** new tires. | Each of the trucks **needs** new tires. | *Each* means each one: singular. |
      | *There is / There are* | There **is** three messages for you. | There **are** three messages for you. | The subject comes after the verb (*messages*). |
      | Group nouns (*team, staff, committee, company*) | The committee **have** voted. | The committee **has** voted. | In American English, a group acting as one is singular. |

      Phrases like *along with*, *as well as*, and *together with* do **not** make a subject plural: *The manager, along with two clerks, **is** at the conference.*

      :::steps Checking agreement on test day
      1. **Find the verb** that is in the menu.
      2. **Ask "Who or what is doing this?"** to find the true subject.
      3. **Cross out the extra words** between them, especially phrases that start with *of, in, with, for, from,* or *along with*.
      4. **Decide: one or more than one?**
      5. **Say the subject right next to the verb:** "list is" or "list are"? Your ear works much better without the extra words.
      :::

      :::example Crossing out the middle
      > The box of cleaning supplies (is / are) in the hall closet.

      **Find the subject.** What is in the closet? The *box*. The phrase *of cleaning supplies* only describes the box.

      **Cross it out** in your head, so you hear only "The box ___ in the hall closet." Now say it: "The box **is** in the closet." The plural word *supplies* sits right next to the verb, which is exactly why *are* is the tempting wrong answer.
      :::

      {{check:0}}

      :::example Or, nor, and the closer subject
      > Neither the tenants nor the landlord (want / wants) the repairs delayed.

      With *or* and *nor*, the verb matches the subject **closer** to it. The closer subject is *landlord* (one), so: "Neither the tenants nor the landlord **wants** the repairs delayed."

      Flip the order and the answer flips too: "Neither the landlord nor the tenants **want** the repairs delayed." Compare *and*: "The landlord **and** the tenants **want**..." is always plural.
      :::

      ### Where did this go off track?

      {{check:3}}

      > [!warn] Common traps on agreement questions
      > - **The nearest noun.** The wrong answer usually matches the noun right before the verb (*supplies*, *procedures*) instead of the true subject.
      > - **The "there" and "there's / here's" trap.** *There* and *here* are never the subject. Look after the verb—and never write *there's* (*there is*) or *here's* (*here is*) before a plural noun.
      > - **"Each" and "every."** They sound like many people, but they mean one at a time.
      > - **"Along with" posing as "and."** Only *and* makes two subjects plural.

      > [!strategy] One question to ask
      > When a drop-down offers *is / are*, *has / have*, or *was / were*, the only thing being tested is agreement. Ignore everything else and ask one question: "What is the subject, and is it one or more than one?"

      ## Context pronouns, singular -s nouns, and flipped order

      **Indefinite pronouns** refer to an unspecified amount or number—some are always plural (*many, several, few, both*), while others depend on the noun inside the *of* phrase (*all, none, some, any, most*)—and **singular *-s* nouns** (*news, politics, series, mathematics, measles*) end in *-s* even though they name one single thing. Recognizing these patterns alongside **inverted questions** and *there's / here's* contractions prevents your ear from guessing wrong when the clue sits after the verb or inside an *-s* ending.

      Why do *"There's three memos"* and *"The news are good"* trick so many adults? In speech we shorten *There are* to *There's*, and any word ending in *-s* looks plural—yet standard editing follows the true subject's number.

      | Pattern | Wrong | Right | Why |
      |---|---|---|---|
      | **Plural indefinite pronouns** (*many, several, few, both*) | Several of the tools **is** missing. | Several of the tools **are** missing. | *Many, several, few,* and *both* are always plural. |
      | **Context-dependent pronouns** (*all, none, some, any, most*) | Most of the equipment **are** new. / Some of the forms **is** blank. | Most of the equipment **is** new. / Some of the forms **are** blank. | Look at the noun after *of*: *equipment* is singular; *forms* is plural. |
      | **Singular *-s* nouns** (*news, politics, series, mathematics, measles*) | The news **are** encouraging. / This video series **cover** safety. | The news **is** encouraging. / This video series **covers** safety. | They end in *-s* but name one field, illness, or group. |
      | **Inverted questions** | Where **is** the signed forms? | Where **are** the signed forms? | Flip to statement order: *"The signed forms are where."* |
      | **There's / here's traps** | **There's** three memos on your desk. | **There are** three memos on your desk. | *There's* = *There is* and *Here's* = *Here is* (singular only). |

      :::example Checking context pronouns and flipped questions
      > (1) Most of the paint in the supply room (has / have) dried out, and both of the brushes (needs / need) soaking. (2) Where (is / are) the extra drop cloths?

      In sentence 1, *Most* takes its number from *paint* (singular, uncountable), so **has** fits. *Both* is always plural, so **need** fits. In sentence 2, flip the question into a statement: *"The extra drop cloths ___ where."* Plural *cloths* takes **are**.
      :::

      {{check:5}}

      {{check:6}}

      ## Editing practice

      **Agreement editing** checks verbs across an entire notice or email, where each sentence may hide a different trap—*there are*, *everyone*, or an intervening *for* phrase. Checking every verb back to its true subject ensures none slip past in a quick read.

      Why avoid matching a verb to the nearest noun in a workplace memo? Even a single mismatch (*"The sheets for the party is..."*) makes an otherwise careful message look unpolished.

      :::example A sign-up notice
      > (1) The sign-up sheets for the holiday party is on the front counter. (2) Everyone who works in the two stores is invited. (3) There are prizes for the best dessert.

      **Sentence 1:** the subject is *sheets* (plural), not *party*. Fix: *The sign-up sheets for the holiday party **are** on the front counter.*

      **Sentence 2** is correct: *everyone* is singular, so *is* fits, even though the sentence talks about two stores.

      **Sentence 3** is correct: the subject after *There* is *prizes* (plural), so *are* fits.
      :::

      {{check:1}}

      ## Back to the handbook box

      Return to the opening sentence about the updated handbooks and lock in both verbs.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sSvTricky,
        hint: 'Cross out "of the safety inspection" and match the verb directly to "The results."',
        stem: 'Choose the verb that correctly completes the sentence.\n\n*The results of the safety inspection ___ posted in the break room.*',
        choices: ['is', 'are', 'was', 'has been'],
        answer: 1,
        coach: ['*Is* matches *inspection*, not the true subject *results*.', null, '*Was* is singular—count how many *results* there are.', '*Has been* is singular, matching *inspection* instead of *results*.'],
        why: ['*Is* matches *inspection*, but the subject is *results*.', 'Correct. The subject *results* is plural.', '*Was* is singular, and it matches *inspection*, not *results*.', '*Has been* is singular too.'],
        explain: 'Cross out *of the safety inspection*. What is left is "The results ___ posted," so the verb must be plural: **are**. Choices A, C, and D all match *inspection*, the singular noun right before the verb. That is the classic nearest-noun trap.'
      },
      {
        type: 'dropdown', skill: sSvEdit,
        hint: 'Remember: *everyone* is singular, while two items joined by *and* are plural.',
        stem: 'Choose the correct verb for each menu in this memo.\n\nEveryone on the night crew [[0]] to complete the new training by June 1. The videos and the quiz [[1]] about forty minutes in all.',
        blanks: [
          { options: ['needs', 'need', 'are needing'], answer: 0 },
          { options: ['takes', 'take', 'has taken'], answer: 1 }
        ],
        explain: '*Everyone* is singular, so it takes **needs**; the tempting *need* matches *crew*, which sounds like many people. *The videos and the quiz* are two things joined by *and*, so they take the plural **take**.'
      },
      {
        type: 'mc', skill: sSvBasic,
        stimulus: 'Sentence: *The morning bus and the afternoon shuttle ___ at Gate 3.*',
        hint: 'Two subjects joined by *and* act together as a plural subject.',
        stem: 'Which verb agrees with the subject?',
        choices: ['stops', 'stop', 'has stopped', 'was stopping'],
        answer: 1,
        coach: ['*Stops* is singular—there are two vehicles joined by *and*.', null, '*Has stopped* is singular.', '*Was stopping* is singular too.'],
        explain: 'Two subjects joined by *and* (*the morning bus and the afternoon shuttle*) are **plural**, so use the plural verb **stop**.'
      },
      {
        type: 'mc', skill: sSvTricky,
        stimulus: 'Draft sentence: *Each of the delivery vans have a spare tire and a first-aid kit.*',
        hint: 'Cross out *of the delivery vans* and listen to *Each ___ a spare tire*.',
        stem: 'A learner left *have* in this sentence because *vans* is plural. Why is *have* wrong?',
        choices: [
          '*Each* is the true singular subject meaning "each one," so it requires *has*.',
          '*Vans* should be changed to *van\'s*.',
          '*Spare tire* is plural.',
          '*Each of* always requires *were*.'
        ],
        answer: 0,
        coach: [null, 'Adding an apostrophe changes meaning and breaks the sentence.', 'One spare tire is singular, and the verb agrees with the subject (*Each*), not the object.', '*Were* is plural; *each* is singular.'],
        explain: '*Of the delivery vans* is an intervening phrase; the true subject is **Each** (singular), so the verb must be **has**.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_ROSTER_OPENING, skill: sSvTricky,
        reflect: 'How did crossing out *of updated employee handbooks* and checking the closer subject after *nor* settle both blanks?',
        hint: 'First blank: *The box* (one box). Second blank: *neither... nor the new cashiers* (plural).',
        stem: 'Which pair of verbs correctly completes the opening sentence?',
        choices: ['sit / has', 'sits / has', 'sit / have', 'sits / have'],
        answer: 3,
        coach: ['*Box* is singular, so the first verb needs an *-s* (*sits*).', 'Check the second blank: with *neither... nor*, match *cashiers* (plural).', 'Cross out *of updated employee handbooks*—the subject is *box*, not *handbooks*.', null],
        explain: 'The singular subject *box* takes **sits**, and with *neither... nor*, the closer subject *cashiers* (plural) takes **have**.'
      },
      {
        type: 'dropdown', skill: sSvTricky,
        hint: 'Match *Most* to *paperwork*, remember *several* is always plural, and expand *There\'s* to *There is*.',
        stem: 'Choose the correct verb for each menu in this safety note.\n\nMost of the intake paperwork [[0]] already filed. However, several of the safety helmets [[1]] missing a chin strap. [[2]] three spare helmets in Cabinet B.',
        blanks: [
          { options: ['is', 'are', 'have been'], answer: 0 },
          { options: ['is', 'are', 'has been'], answer: 1 },
          { options: ['There\'s', 'There is', 'There are'], answer: 2 }
        ],
        explain: '**Menu 1:** *Most* depends on its *of* phrase—*paperwork* is singular, so **is**. **Menu 2:** *several* is always plural, so **are**. **Menu 3:** *three spare helmets* is plural, so use **There are**—*There\'s* means *There is* and only works with a singular subject.'
      },
      {
        type: 'mc', skill: sSvTricky,
        hint: 'Flip any question into statement order, expand *Here\'s* to *Here is*, and remember *news* and *mathematics* are singular.',
        stem: 'Which sentence uses correct subject-verb agreement?',
        choices: [
          'Where is the signed inspection forms for Bay 4?',
          'The news about the weekend shift schedule is encouraging.',
          'Here\'s the updated keys for the storage closet.',
          'Mathematics are required for the electrical apprenticeship.'
        ],
        answer: 1,
        coach: [
          'Flip the question: "The signed inspection forms ___ where"—plural *forms* needs *are*.',
          null,
          '*Here\'s* stands for *Here is*, which clashes with the plural *keys*.',
          '*Mathematics* ends in *-s* but names one subject, so it takes the singular verb *is*.'
        ],
        why: [
          'Inverted question: the plural subject *forms* requires *are*.',
          'Correct. *News* is a singular *-s* noun, so it takes *is*.',
          '*Here\'s* means *Here is*, which cannot pair with plural *keys* (*Here are*).',
          '*Mathematics* is a singular *-s* noun and requires *is*.'
        ],
        explain: '**News** looks plural because of its *-s* ending, yet it names one thing and takes **is**. Choice C is a frequent spoken trap: *Here\'s* means *Here is*, so it fails with plural *keys*.'
      }
    ],
    keyPoints: [
      'Singular subject, singular verb (usually with -s); plural subject, plural verb.',
      'Cross out the words between the subject and the verb, then say them side by side.',
      '*And* makes a plural subject; with *or* or *nor*, match the closer subject.',
      '*Each, every, everyone,* and *nobody* are singular. In a *there is / there are* sentence, the subject comes after the verb.',
      'In American English, group nouns such as *team* and *committee* usually take a singular verb.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sSvEdit, followUp: true,
        stem: 'Choose the correct verb for each menu in this memo.\n\n**Memo** · To: Brightwater Hotel housekeeping staff · From: Lena Ortiz · Re: New linen carts\n\nThe new linen carts [[0]] arriving on Monday. Each of the carts [[1]] a locking drawer for guest items. The housekeeping team [[2]] asked for these carts for over a year, so thank you for your patience.',
        blanks: [
          { options: ['is', 'are', 'was'], answer: 1 },
          { options: ['has', 'have', 'are having'], answer: 0 },
          { options: ['have', 'has', 'were'], answer: 1 }
        ],
        explain: '**Menu 1:** *carts* is plural, so **are**. **Menu 2:** the subject is *Each*, not *carts*, so the singular **has** is correct. *Have* is tempting because *carts* sits right before the verb. **Menu 3:** *team* is a group acting as one, so American English uses the singular **has**.'
      },
      {
        type: 'mc', stimulus: D_SAFETY, skill: sSvTricky, followUp: true,
        stem: 'Which correction should be made to sentence 1?',
        choices: ['Change *box* to *boxes* and *are* to *is*.', 'Change *glasses* to *glass*.', 'Change *are* to *is*.', 'Change *are* to *were*.'],
        answer: 2,
        coach: ['*Boxes is* would still disagree.', 'Changing *glasses* to *glass* doesn\'t match *box* with *are*.', null, '*Were* is plural, while *box* is singular.'],
        why: ['*Boxes is* would be a new agreement error.', 'This changes the meaning and leaves the verb wrong.', 'Correct. The subject is *box*, which is singular.', '*Were* is still plural.'],
        explain: 'The subject is *box*. *Of safety glasses near the time clocks* just describes it. One box takes **is**: *The box of safety glasses near the time clocks is empty again.* Choice D is tempting because it changes the verb, but *were* is plural too.'
      },
      {
        type: 'mc', stimulus: D_SAFETY, skill: sSvTricky,
        stem: 'Which correction should be made to sentence 3?',
        choices: ['Change *There is* to *There was*.', 'Change *rules* to *rule*.', 'Change *this month* to *for this month*.', 'Change *There is* to *There are*.'],
        answer: 3,
        coach: ['*Was* is still singular; look after the verb for *two new rules*.', '*Two new rule* is ungrammatical.', 'That phrase does not fix the agreement error.', null],
        why: ['*Was* is still singular, and the rules are current.', '*Two new rule* is not correct English.', 'This does not touch the error.', 'Correct. The subject *rules* comes after the verb and is plural.'],
        explain: 'In a *there* sentence, the real subject comes after the verb. Here it is *two new rules*, which is plural, so the verb must be **are**. Choice B "fixes" the agreement by making the noun singular, but *two new rule* is wrong in a new way.'
      },
      {
        type: 'mc', stimulus: D_SAFETY, skill: sSvTricky,
        stem: 'Which correction should be made to sentence 4?',
        choices: ['Change *nor* to *or*.', 'Change *were* to *was*.', 'Change *were* to *are*.', 'Change *drivers* to *driver* and keep *were*.'],
        answer: 1,
        coach: ['*Neither* must pair with *nor*, not *or*.', null, '*Are* is plural and shifts past events into the present.', 'With *nor*, the verb matches the closer subject (*shift lead*).'],
        why: ['*Neither* is paired with *nor*, so this would create a new error.', 'Correct. With *nor*, the verb matches the closer subject, *shift lead*, which is singular.', '*Are* is still plural, and it changes the tense.', '*Driver... were* would still not match *shift lead*.'],
        explain: 'With *neither... nor*, the verb agrees with the subject **closer** to it. That is *the shift lead* (one person), so the verb is **was**. Choice C is tempting because it changes the verb, but *are* is still plural and also moves the event into the present.'
      },
      {
        type: 'multi', skill: sSvEdit,
        stem: 'Select **all** the sentences that use the correct verb.',
        choices: ['Everyone in the two offices has a parking pass.', 'The cost of the repairs were higher than expected.', 'The manager, along with her assistants, is at the conference.', 'There are a few spots left in the CPR class.', 'Either the clerks or the manager handle refunds.'],
        answer: [0, 2, 3],
        explain: 'A is correct: *everyone* is singular. C is correct: *along with her assistants* does not make *manager* plural. D is correct: the subject *spots* is plural. B is wrong because the subject is *cost* (singular): *the cost... was*. E is wrong because, with *or*, the verb matches the closer subject, *manager*: *Either the clerks or the manager handles refunds.*'
      },
      {
        type: 'mc', skill: sSvBasic, followUp: true,
        stem: 'Which sentence uses the correct verb?',
        choices: ['One of the new hires speaks three languages.', 'The boxes on the top shelf belongs to the shipping department.', 'The price of the uniforms have gone up.', 'Every one of the windows need to be cleaned.'],
        answer: 0,
        coach: [null, 'Cross out *on the top shelf*—do *boxes* belongs or belong?', 'Cross out *of the uniforms*—one *price* takes *has*, not *have*.', '*Every one* is singular (*needs*).'],
        why: ['Correct. The subject is *One*, which is singular.', 'The subject is *boxes* (plural), so it should be *belong*.', 'The subject is *price* (singular), so it should be *has*.', 'The subject is *Every one* (singular), so it should be *needs*.'],
        explain: 'In choice A, the subject is *One*. *Of the new hires* only tells which one. So the singular *speaks* is correct. Each wrong choice matches the verb to the noun right before it (*shelf*, *uniforms*, *windows*) instead of the true subject.'
      },
      {
        type: 'drag', skill: sSvTricky,
        stem: 'Drag each subject to the verb it should take.',
        items: ['The list of tasks', 'The nurse and the aide', 'Each of the rooms', 'Neither the owner nor the tenants', 'The committee', 'My keys and my wallet'],
        targets: [{ label: 'Takes "is"', answer: [0, 2, 4] }, { label: 'Takes "are"', answer: [1, 3, 5] }],
        explain: '*The list* (of tasks) is one list, *Each* means each one, and *the committee* acts as one group, so all three take **is**. *The nurse and the aide* and *my keys and my wallet* are joined by *and*, so they take **are**. With *neither... nor*, the closer subject is *tenants*, so that one takes **are** as well.'
      },
      {
        type: 'dropdown', skill: sSvEdit,
        stem: 'Choose the correct verb for each menu in this memo.\n\n**Memo** · To: Oakwood Community Center staff · From: Nora Lin · Re: Workshop rooms\n\n[[0]] several boxes of markers in the supply closet, so please check there before buying more. Most of the training equipment [[1]] in good condition, though a few of the folding chairs [[2]] loose screws.',
        blanks: [
          { options: ['There\'s', 'There are', 'Here\'s'], answer: 1 },
          { options: ['is', 'are', 'have been'], answer: 0 },
          { options: ['has', 'have', 'is having'], answer: 1 }
        ],
        explain: '**Menu 1:** *several boxes* is plural, so use **There are** (*There\'s* and *Here\'s* both hide the singular *is*). **Menu 2:** *Most* looks at *of the training equipment*—*equipment* is singular/noncount, so **is**. **Menu 3:** *few* is always plural (*folding chairs*), so **have**.'
      },
      {
        type: 'mc', skill: sSvTricky,
        hint: 'Expand *There\'s / Here\'s* to *There is / Here is*, flip questions into statement order, and remember *both* is always plural.',
        stem: 'Which sentence uses correct subject-verb agreement?',
        choices: [
          'There\'s five maintenance requests waiting on the counter.',
          'When does the afternoon shuttle buses leave Gate 2?',
          'Both of the new scanners work with the older labels.',
          'Here\'s the two invoices you asked me to print.'
        ],
        answer: 2,
        coach: [
          '*There\'s* means *There is*, which disagrees with *five maintenance requests*.',
          'Flip the question: "The afternoon shuttle buses ___ leave Gate 2"—plural *buses* takes *do*.',
          null,
          '*Here\'s* means *Here is*, which disagrees with *the two invoices*.'
        ],
        why: [
          '*There\'s* = *There is*, which is singular for plural *requests*.',
          'The plural subject *buses* requires *do*, not *does*.',
          'Correct. *Both* is always plural and pairs with *work*.',
          '*Here\'s* = *Here is*, which cannot introduce plural *two invoices*.'
        ],
        explain: 'Plural indefinite pronouns like **both** always take a plural verb (**work**). Choice B is an inverted question trap: flipping it shows *"the afternoon shuttle buses do leave,"* not *does*.'
      },
      {
        type: 'mc', skill: sSvTricky,
        hint: 'Remember that *series* and *measles* are singular *-s* nouns, match *Some* to *paint*, and flip inverted questions.',
        stem: 'Which sentence is written correctly?',
        choices: [
          'The new safety training series cover ladder setup and chemical storage.',
          'Measles have spread quickly in areas with low vaccination rates.',
          'Some of the paint in the corner cans look dry and lumpy.',
          'Where are the laminated copies of the emergency route map?'
        ],
        answer: 3,
        coach: [
          '*Series* is a singular *-s* noun here ("the new... series"), so it takes *covers*.',
          '*Measles* is a singular *-s* illness noun and takes *has*.',
          'With *Some of the paint*, look at *paint* (singular)—cross out *in the corner cans* to hear *paint looks*.',
          null
        ],
        why: [
          '*Series* is singular here and requires *covers*.',
          '*Measles* is a singular *-s* noun and requires *has*.',
          '*Some* matches *paint* (singular), not *cans*, so use *looks*.',
          'Correct. Flipping the question gives "The laminated copies are where."'
        ],
        explain: 'In choice D, the subject *the laminated copies* comes after the verb in the inverted question, so plural **are** agrees with *copies*. Choice C is tempting because *cans* sits right before the verb, yet *Some of the paint* refers to *paint* (singular).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sSvBasic,
        stimulus: 'Sentence: "The morning supervisor and the evening dispatcher ___ the logbook every Friday."',
        hint: 'Two different people joined by *and* form a plural subject.',
        stem: 'Which verb agrees with the subject?',
        choices: ['reviews', 'review', 'is reviewing', 'was reviewing'],
        answer: 1,
        coach: ['*Reviews* is singular—there are two people joined by *and*.', null, '*Is reviewing* is singular.', '*Was reviewing* is singular too.'],
        explain: 'Two subjects joined by *and* take the plural verb **review**.'
      },
      {
        type: 'mc', skill: sSvBasic,
        stimulus: 'Sentence: "A freshly painted exit sign ___ clearly above the rear door."',
        hint: 'Identify the single subject (*sign*) and choose the present-tense singular verb.',
        stem: 'Which verb completes the sentence?',
        choices: ['glow', 'glows', 'are glowing', 'were glowing'],
        answer: 1,
        coach: ['A singular subject in present tense needs an *-s* on the verb.', null, '*Are glowing* is plural.', '*Were glowing* is plural.'],
        explain: 'One *exit sign* is singular, so it pairs with **glows**.'
      },
      {
        type: 'mc', skill: sSvTricky,
        stimulus: 'Sentence: "The stack of signed permission slips ___ on the receptionist\'s desk."',
        hint: 'Cross out *of signed permission slips*—what is actually sitting on the desk?',
        stem: 'Which verb completes the sentence correctly?',
        choices: ['is', 'are', 'were', 'have been'],
        answer: 0,
        coach: [null, '*Are* matches *slips*, not the true subject *stack*.', '*Were* is plural.', '*Have been* is plural.'],
        explain: 'The true subject is **stack** (singular), so **is** is correct.'
      },
      {
        type: 'mc', skill: sSvTricky,
        stimulus: 'Sentence: "Neither the drivers nor the dispatcher ___ heard about the bridge detour."',
        hint: 'With *neither... nor*, match the noun closer to the blank (*dispatcher*).',
        stem: 'Which verb completes the sentence?',
        choices: ['have', 'has', 'are', 'were'],
        answer: 1,
        coach: ['*Have* matches *drivers*, which is farther from the verb.', null, '*Are* does not pair with *heard* here and is plural.', '*Were* is plural and doesn\'t fit *heard*.'],
        explain: 'With *neither... nor*, match the closer subject (**dispatcher**, singular), which takes **has**.'
      },
      {
        type: 'dropdown', skill: sSvEdit,
        stem: 'Choose the correct verb for each blank in this store notice.\n\nThere [[0]] several open shifts on Saturday. Everyone on the register team [[1]] asked to check the board before noon.',
        blanks: [
          { options: ['is', 'are', 'was'], answer: 1 },
          { options: ['is', 'are', 'were'], answer: 0 }
        ],
        explain: 'After *There*, *several open shifts* is plural (**are**). *Everyone* is always singular (**is**).'
      },
      {
        type: 'mc', skill: sSvEdit,
        stimulus: 'Draft memo: "(1) The safety committee meets every Tuesday. (2) Each of the floor leads bring a checklist. (3) The manager, along with two mechanics, inspects the bays."',
        hint: 'Check *Each of the floor leads* in sentence (2).',
        stem: 'Which sentence needs a subject-verb agreement fix?',
        choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'None of the sentences'],
        answer: 1,
        coach: ['*Committee* acts as one group, so *meets* is correct.', null, '*Along with two mechanics* does not make *manager* plural, so *inspects* is right.', 'Check *Each* in sentence 2—it is singular.'],
        explain: 'In Sentence 2, the subject is **Each** (singular), so *bring* must be **brings**.'
      },
      {
        type: 'mc', skill: sSvTricky,
        stimulus: 'Sentence: "All of the coffee in the break room pots ___ gone before 9:00 a.m., and many of the creamer cups ___ empty too."',
        hint: 'Match *All* to *coffee* (uncountable/singular) and remember *many* is always plural.',
        stem: 'Which pair of verbs completes the sentence?',
        choices: ['was / were', 'were / were', 'was / was', 'were / was'],
        answer: 0,
        coach: [
          null,
          '*All of the coffee* matches *coffee* (singular), even though *pots* sits inside *in the break room pots*.',
          '*Many* is a plural indefinite pronoun and requires *were*.',
          'Both verbs are flipped: *coffee* takes *was* and *many* takes *were*.'
        ],
        explain: '*All* takes its number from *coffee* (**was**), while plural **many** always takes **were**.'
      },
      {
        type: 'mc', skill: sSvTricky,
        stimulus: 'Sentence: "The local politics in that small town ___ lively during election years, while the morning news ___ brief."',
        hint: 'Both *politics* and *news* end in *-s* yet name singular concepts.',
        stem: 'Which pair of verbs completes the sentence?',
        choices: ['are / are', 'are / is', 'is / is', 'were / are'],
        answer: 2,
        coach: [
          'Both *politics* and *news* are singular *-s* nouns, not plural.',
          '*Politics* also acts as a singular *-s* noun here.',
          null,
          '*Were* and *are* are both plural and shift tenses.'
        ],
        explain: 'Singular *-s* nouns like **politics** and **news** both take the singular verb **is**.'
      },
      {
        type: 'mc', skill: sSvEdit,
        stimulus: 'Notice: "(1) Here\'s the updated shift schedules for May. (2) Where are the extra clipboards stored? (3) None of the pens in that drawer work anymore."',
        hint: 'Expand *Here\'s* to *Here is* in sentence (1).',
        stem: 'Which sentence needs a subject-verb agreement correction?',
        choices: ['Sentence 1 only', 'Sentence 2 only', 'Sentence 3 only', 'Sentences 1 and 2'],
        answer: 0,
        coach: [
          null,
          'Flip Sentence 2: "The extra clipboards are stored where"—plural *clipboards* matches *are*.',
          'With *None of the pens*, *pens* is plural, so *work* is standard.',
          'Check Sentence 2 again: *clipboards* is plural, so *are* is correct.'
        ],
        explain: 'In Sentence 1, *Here\'s* expands to *Here is*, which disagrees with the plural subject **the updated shift schedules**; it must be **Here are**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 3: Pronouns
     ====================================================================== */
  const P_SHIFT_PRO_OPENING = `When a warehouse associate finishes unloading a pallet, you should return the hand truck to Bay 2. Please send any damage notes to Carla or myself before 5:00 p.m.`;
  const sProAgree = 'Match pronouns to antecedents';
  const sProCase = 'Choose subject and object pronoun forms';
  const sProClear = 'Fix unclear pronouns and shifts';
  L({
    id: 'r-pronouns', guided: true,
    examples: {
      [sProAgree]: 'Agreement: match the word it replaces',
      [sProCase]: 'Case: I or me?',
      [sProClear]: 'Clear reference'
    },
    objectives: ['Make a pronoun match the noun it replaces', 'Choose between *I* and *me*, *he* and *him*, *they* and *them*', 'Fix unclear pronouns and shifts from *they* to *you*'],
    body: `
      **Quick check** · Which pronoun fits the blank in *"The delivery company changed (its / their) weekend hours"*?

      :::solution Check your answer
      **Its.** *The delivery company* is one organization, so standard American English uses the singular possessive *its*.
      :::

      A **pronoun** is a short word that stands in for a noun: *he, she, it, they, them, its, their, me, you*. Pronouns save us from repeating names, but when they are wrong, readers get lost or the writing sounds careless. On the GED, pronoun questions test three things: matching, case (*I* or *me*), and clear reference.

      Read this brief workplace email and spot **two** pronoun errors before checking the rules:

      > ${P_SHIFT_PRO_OPENING}

      :::solution Check your prediction
      First, it shifts from *a warehouse associate* (third person) to *you* (second person). Second, *myself* cannot replace *me* after *to* ("Carla or **me**"). You'll fix a similar choice at the end of the lesson.
      :::

      If you watch the video, listen for the "cover test" that settles *I* vs. *me* in seconds.

      {{video}}

      ## Agreement: match the word it replaces

      An **antecedent** is the specific noun a pronoun replaces, and **pronoun agreement** means matching that noun in number (singular vs. plural) and person (*he/they* vs. *you*). Checking agreement prevents your sentences from treating a single company as *they* or suddenly switching from *employees* to *you* mid-sentence.

      Why trace the pronoun all the way back to its real antecedent instead of the nearest noun? Because phrases like *of files* sit right before the pronoun (*"The box of files lost its label"*) and tempt you into picking *their*.

      | Wrong | Right | Why |
      |---|---|---|
      | The company changed **their** hours. | The company changed **its** hours. | One company = *its*. |
      | The nurses said **she** would stay late. | The nurses said **they** would stay late. | More than one nurse = *they*. |
      | The box of files lost **their** label. | The box of files lost **its** label. | The antecedent is *box*, not *files*. |
      | If employees work a holiday, **you** get double pay. | If employees work a holiday, **they** get double pay. | Don't shift from *employees* to *you*. |
      | If **one** wants tuition help, **you** must apply by May 1. | If **one** wants tuition help, **one** must apply by May 1. | Stay in the same person (*one... one* or *you... you*). |

      > [!key] The rule in one sentence
      > A pronoun must match the noun it replaces: one thing takes *it/its, he/him, she/her*, and more than one takes *they/them/their*.

      > [!note] About "they" for one person
      > Many people and style guides now use *they* for one person whose gender is not known ("Each employee should bring their badge"). Because usage is changing, test questions avoid this point. In your own writing, you can sidestep it by making the subject plural: "All employees should bring their badges."

      {{check:1}}

      ## Case: I or me?

      **Pronoun case** is the specific form a pronoun takes depending on whether it performs the action (**subject**: *I, he, she, we, they*), receives the action (**object**: *me, him, her, us, them*), or shows ownership (**possessive**: *my, his, her, our, their, its*). Choosing the right case keeps phrases like *Jordan and me* from sounding awkward or overly stiff.

      Why cover the other person's name before choosing between *I*, *me*, or *myself*? When a pronoun stands beside a name, even careful speakers pick *I* or *myself* just because it sounds "polite"—covering the name lets your ear hear immediately whether *I* or *me* works.

      | Doing the action (subject) | Receiving the action (object) | Owning (possessive) |
      |---|---|---|
      | I, he, she, we, they | me, him, her, us, them | my, his, her, our, their, its |

      Most mistakes happen when a pronoun is paired with a name. The fix is simple: **cover the other name** and say the sentence with the pronoun alone.

      | Wrong | Right | The cover test |
      |---|---|---|
      | Me and Dana will close tonight. | Dana and I will close tonight. | "Me will close" sounds wrong. |
      | Please call Dana or I. | Please call Dana or me. | "Please call I" sounds wrong. |
      | Send the forms to Carlos or myself. | Send the forms to Carlos or me. | Use *myself* only when *I* is also the subject. |
      | This stays between you and I. | This stays between you and me. | After *between, for, with,* and *to*, use the object form. |

      *Myself, yourself, himself,* and *themselves* are for when the subject acts on itself ("I locked **myself** out") or for emphasis ("I fixed it **myself**"). They never replace *I* or *me*.

      > [!key] The rule in one sentence
      > Use *I, he, she, we, they* for the one doing the action and *me, him, her, us, them* for the one receiving it.

      :::example The cover test
      > The manager asked Teresa and (I / me) to count the drawer.

      **Cover "Teresa and."** Now try both: "The manager asked *I* to count the drawer" or "The manager asked *me* to count the drawer." Only *me* sounds right, because the manager is doing the asking and you are receiving it.

      **Answer:** *The manager asked Teresa and me to count the drawer.* Many people pick *I* because it sounds more formal, but formal is not the same as correct.
      :::

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Who vs. whom

      **Who** is a subject pronoun (like *he, she, they*) used for the person doing an action, while **whom** is an object pronoun (like *him, her, them*) used for the person receiving an action or following a preposition such as *to, for, with,* or *by*. Telling them apart keeps formal workplace letters, job descriptions, and interview summaries grammatically accurate.

      Why does the **he / him** substitution test work every time? Both *who**m*** and *hi**m*** end in **-m**—plugging *he* or *him* into the clause around the blank reveals the exact grammar role instantly.

      | Sentence | Test inside the clause | Correct choice |
      |---|---|---|
      | The technician (who / whom) repaired Lift 3 left early. | **He** repaired Lift 3. | **who** |
      | The applicant (who / whom) we interviewed starts Monday. | We interviewed **him**. | **whom** |
      | To (who / whom) should I forward the invoice? | Forward the invoice to **him**. | **whom** |

      :::example Testing *who* vs. *whom* inside a longer sentence
      > Please introduce the new safety trainer (who / whom) the regional office hired last week.

      Focus only on the describing clause: *"(who / whom) the regional office hired last week."* Rearrange it into normal order with *he* or *him*: *"The regional office hired **him** last week."* Because **him** (ending in *-m*) fits, choose **whom**.
      :::

      {{check:5}}

      ## Clear reference

      A **clear pronoun reference** means every pronoun points unmistakably to one single noun rather than leaving readers guessing between two possible people or events. Fixing vague pronouns matters in workplace policies and customer emails, where confusion about *who* gets a refund or *which* deadline changed causes real errors.

      Why replace an unclear pronoun with a specific noun on GED questions? Even when both people are named, adding *he or she* still leaves two candidates—only repeating the noun removes all doubt.

      | Unclear | Clear |
      |---|---|
      | When Luis met with Mr. Grant, he was upset. | Luis was upset when he met with Mr. Grant. |
      | They say the bridge will close in May. | The city says the bridge will close in May. |
      | The clinic moved and hired two nurses, which surprised patients. | Patients were surprised that the clinic moved. (Now it is clear which news surprised them.) |

      :::steps Checking a pronoun on test day
      1. **Find the pronoun** in the menu.
      2. **Draw an arrow back** to the noun it replaces. Skip over describing phrases like *of files*.
      3. **Check number:** one or more than one?
      4. **Check case:** if it is paired with a name, cover the name and say it alone.
      5. **Check clarity:** could the pronoun point to two different nouns? If so, choose the version that uses a noun instead.
      :::

      :::example Fixing an unclear pronoun
      > Marisol gave the new cashier her apron.

      Whose apron is it, Marisol's or the cashier's? The sentence doesn't say. Two clear rewrites: *Marisol gave the new cashier an apron.* or *Marisol lent her own apron to the new cashier.* On the GED, the right choice usually **replaces the unclear pronoun with a noun**.
      :::

      {{check:2}}

      ### Avoiding the *one* to *you* shift

      When a policy opens with the formal third-person pronoun **one** (*"If one arrives late..."*), shifting mid-sentence to **you** (*"...you must sign the sheet"*) breaks person agreement just like shifting from *employees* to *you*. Either stay with **one... one** throughout or switch the whole sentence to **you... you** (or plural **employees... they**).

      {{check:6}}

      > [!warn] Common traps on pronoun questions
      > - **Company = their.** People say it all the time, but a company, a store, or a team is one thing: *its*.
      > - **The nearest noun.** In "the box of files," the pronoun goes back to *box*, not *files*.
      > - **The fancy-sounding choice.** *Between you and I*, *Carlos or myself*, and *whom* where *he* belongs all sound formal but fail the test.
      > - **The quiet shift.** A paragraph about *employees* or *one* suddenly switches to *you*.

      > [!strategy] Its or their?
      > Drop-downs often offer *its, it's,* and *their* together. First decide one or many. Then remember: *it's* always means *it is* or *it has*, so it is almost never the answer for ownership.

      ## Back to the warehouse email

      Return to the opening warehouse instructions and fix both the person shift and the pronoun case.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sProCase,
        hint: 'Cover "Jordan and" and read the sentence with only the pronoun.',
        stem: 'Which sentence is correct?',
        choices: ['Ms. Patel gave Jordan and I the new keys.', 'Ms. Patel gave Jordan and me the new keys.', 'Ms. Patel gave Jordan and myself the new keys.', 'Ms. Patel gave Jordan and we the new keys.'],
        answer: 1,
        coach: ['Cover "Jordan and"—would you say "Ms. Patel gave I the new keys"?', null, '*Myself* only works when *I* is also the subject doing the action.', '*We* is a subject form—would you say "Ms. Patel gave we"?'],
        why: ['Cover "Jordan and": "gave I the keys" sounds wrong.', 'Correct. *Me* receives the action of *gave*.', '*Myself* is only for when *I* is also the subject.', '*We* is a subject pronoun.'],
        explain: 'Cover "Jordan and" and try each choice: "Ms. Patel gave **me** the new keys" is the only one that works, because *me* receives the keys. Choice A is the most tempting because *I* sounds formal, but *I* is only for the person doing the action.'
      },
      {
        type: 'dropdown', skill: sProAgree,
        hint: 'One organization takes *its*; plural *members* takes *they*.',
        stem: 'Choose the correct pronoun for each menu in this notice.\n\nThe Riverside Credit Union will close early on Friday so [[0]] staff can attend a training. If members need help that afternoon, [[1]] can use the online chat.',
        blanks: [
          { options: ['its', 'their', 'it\'s'], answer: 0 },
          { options: ['you', 'they', 'he'], answer: 1 }
        ],
        explain: '*The Riverside Credit Union* is one organization, so the possessive is **its**. *It\'s* means *it is*, and *their* is plural. In the second sentence, the antecedent is *members* (plural), so the pronoun is **they**. *You* would shift the point of view in the middle of the sentence.'
      },
      {
        type: 'mc', skill: sProClear,
        stimulus: 'Sentence: *When Elena emailed her supervisor about the broken scanner, she was already leaving for the day.*',
        hint: 'Ask who *she* refers to—Elena or the supervisor?',
        stem: 'Which revision makes this sentence completely clear?',
        choices: [
          'When Elena emailed her supervisor about the broken scanner, her was already leaving for the day.',
          'When Elena emailed her supervisor about the broken scanner, she was leaving for the day too.',
          'When Elena emailed her supervisor about the broken scanner, the supervisor was already leaving for the day.',
          'When Elena emailed her supervisor about the broken scanner, they were already leaving for the day.'
        ],
        answer: 2,
        coach: ['*Her* is an object form and cannot be the subject of *was leaving*.', 'Replacing *she* with *she* keeps the exact same ambiguity.', null, '*They* changes the meaning if only one person was leaving—and still doesn\'t clarify singular vs. plural.'],
        explain: 'In the original, *she* could point to Elena or her supervisor. Naming **the supervisor** removes the ambiguity completely.'
      },
      {
        type: 'mc', skill: sProCase,
        stimulus: 'Email line: *Please keep the schedule change between Sam and I until Friday.*',
        hint: 'Remember that *between* takes object pronouns—cover "Sam and" and listen.',
        stem: 'A learner left *between Sam and I* because it sounded polite and formal. Why does it need to be fixed?',
        choices: [
          'After *between*, an object pronoun is required, so it must be *between Sam and me*.',
          '*I* can never appear anywhere in a workplace email.',
          'It should be *between Sam and myself*.',
          '*Sam* should be changed to *he*.'
        ],
        answer: 0,
        coach: [null, '*I* is fine when doing the action (*Sam and I closed the shop*), just not after *between*.', '*Myself* never replaces *me* after *between* when *I* is not the subject.', 'Changing *Sam* to *he* leaves *between he and I*—wrong on both pronouns!'],
        explain: 'Words like *between, to, for,* and *with* always take **object pronouns** (*me, him, her, us, them*). Cover "Sam and" to hear *"between me,"* not *"between I."*'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_SHIFT_PRO_OPENING, skill: sProAgree,
        reflect: 'How did keeping the point of view consistent and applying the cover test fix both sentences?',
        hint: 'Make *you* match *warehouse associates* (plural *they*), and replace *myself* with *me*.',
        stem: 'Which revision fixes **both** pronoun errors in the opening warehouse email?',
        choices: [
          'When warehouse associates finish unloading a pallet, they should return the hand truck to Bay 2. Please send any damage notes to Carla or me before 5:00 p.m.',
          'When a warehouse associate finishes unloading a pallet, you should return the hand truck to Bay 2. Please send any damage notes to Carla or I before 5:00 p.m.',
          'When warehouse associates finish unloading a pallet, they should return the hand truck to Bay 2. Please send any damage notes to Carla or myself before 5:00 p.m.',
          'When a warehouse associate finishes unloading a pallet, they should return the hand truck to Bay 2. Please send any damage notes to Carla or I before 5:00 p.m.'
        ],
        answer: 0,
        coach: [null, 'That keeps the *you* shift and changes *myself* to *I* after *to*.', 'That leaves *myself* after *to* instead of the object pronoun *me*.', 'Cover "Carla or"—"send notes to I" fails the cover test.'],
        explain: 'Changing to plural *warehouse associates / they* avoids any *you* shift cleanly, and **to Carla or me** passes the cover test (*send notes to me*).'
      },
      {
        type: 'dropdown', skill: sProCase,
        hint: 'Test *he* vs. *him* inside each clause (*-m* in *him* matches *-m* in *whom*).',
        stem: 'Choose *who* or *whom* for each menu in this HR email.\n\nThe payroll coordinator [[0]] handles overtime requests is out until Thursday. Please ask anyone [[1]] you spoke with yesterday to email the updated sheet to Ms. Cho.',
        blanks: [
          { options: ['who', 'whom', 'whose'], answer: 0 },
          { options: ['who', 'whom', 'whose'], answer: 1 }
        ],
        explain: '**Menu 1:** Test the clause: "**he** handles overtime requests," so use **who**. **Menu 2:** Rearrange "you spoke with **him** yesterday," so use **whom** (both *him* and *whom* end in *-m*). *Whose* shows ownership and does not fit either clause.'
      },
      {
        type: 'mc', skill: sProClear,
        stimulus: 'Handbook rule: *If one wishes to exchange a uniform shirt, you must bring the clean original to Supply Room B.*',
        hint: 'Check whether the sentence keeps the same person from start to finish.',
        stem: 'Which revision fixes the person-shift error cleanly?',
        choices: [
          'If one wishes to exchange a uniform shirt, they must bring the clean original to Supply Room B.',
          'If one wishes to exchange a uniform shirt, one must bring the clean original to Supply Room B.',
          'If you wish to exchange a uniform shirt, one must bring the clean original to Supply Room B.',
          'If one wishes to exchange a uniform shirt, we must bring the clean original to Supply Room B.'
        ],
        answer: 1,
        coach: [
          'Shifting from singular *one* to plural *they* still creates a mismatch in standard agreement.',
          null,
          'Starting with *you* and ending with *one* still shifts person in the opposite direction.',
          'Starting with *one* and switching to *we* shifts both person and number.'
        ],
        why: [
          'Singular *one* does not match plural *they* in formal standard usage.',
          'Correct. Keeping *one... one* stays consistently in third-person singular.',
          'This reverses the shift (*you* to *one*) instead of fixing it.',
          'This shifts from *one* to *we*.'
        ],
        explain: 'The original starts with third-person **one** and shifts to second-person *you*. Matching **one** with **one** (or rewriting both parts as *you... you*) keeps the point of view consistent.'
      }
    ],
    keyPoints: [
      'A pronoun must match its antecedent in number: a company is *it*, employees are *they*.',
      'Use subject forms (I, he, she, we, they) for the doer and object forms (me, him, her, us, them) for the receiver.',
      'Cover the other name to test *I* or *me*.',
      '*Myself* never replaces *I* or *me*.',
      'If a pronoun could point to two nouns, use a noun instead.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sProCase, followUp: true,
        stem: 'Choose the correct pronoun for each menu in this email.\n\n**Email** · To: Shipping team · From: Aaron Bell · Subject: Holiday coverage\n\nThanks to everyone who offered to work the holiday weekend. Rosa and [[0]] will build the schedule tonight. If you have a conflict, please tell Rosa or [[1]] by Wednesday. The warehouse will post [[2]] holiday hours on the front door.',
        blanks: [
          { options: ['me', 'I', 'myself'], answer: 1 },
          { options: ['I', 'me', 'myself'], answer: 1 },
          { options: ['its', 'their', 'it\'s'], answer: 0 }
        ],
        explain: '**Menu 1:** Rosa and the writer are doing the action (*will build*), so use the subject form **I**: "I will build." **Menu 2:** they are receiving the action (*tell*), so use **me**: "please tell me." *Myself* is tempting in both because it sounds polite, but it only works when *I* is also the subject. **Menu 3:** *the warehouse* is one place, so **its**.'
      },
      {
        type: 'mc', stimulus: D_REFUND, skill: sProAgree, followUp: true,
        stem: 'Which correction should be made to sentence 1?',
        choices: ['Change *their* to *its*.', 'Change *their* to *they\'re*.', 'Change *will update* to *updated*.', 'Change *their* to *it\'s*.'],
        answer: 0,
        coach: [null, '*They\'re* means *they are*—check ownership for one company.', '*Starting Monday* refers to next week, so *will update* matches.', '*It\'s* means *it is*, not ownership.'],
        why: ['Correct. *Haldane Outdoor Supply* is one company.', '*They\'re* means *they are*.', '*Starting Monday* points to the future, so *will update* is right.', '*It\'s* means *it is*, not ownership.'],
        explain: 'The antecedent is *Haldane Outdoor Supply*, a single company, so the pronoun must be singular: **its** refund policy. Choice D is tempting because it is singular, but *it\'s* is a contraction of *it is*. "It is refund policy" makes no sense.'
      },
      {
        type: 'mc', stimulus: D_REFUND, skill: sProCase,
        stem: 'Which correction should be made to sentence 2?',
        choices: ['Change *myself* to *I*.', 'Change *myself* to *me*.', 'Change *Marco* to *him*.', 'Change *must be* to *must have been*.'],
        answer: 1,
        coach: ['Cover "Marco or"—would you say "approved by I"?', null, 'Replacing *Marco* with *him* leaves *myself* unfixed and makes *him* unclear.', 'The policy applies going forward, so *must be* fits.'],
        why: ['Cover "Marco or": "approved by I" sounds wrong.', 'Correct. After *by*, use the object form *me*.', 'This makes the sentence unclear and leaves the error.', 'The policy is about the future, so *must be* is right.'],
        explain: '*Myself* can only be used when *I* is also the subject, and here the subject is *Every request*. After *by*, the object form is needed: "approved by Marco or **me**." Choice A trades one error for another; cover "Marco or" and "approved by I" clearly fails.'
      },
      {
        type: 'mc', stimulus: D_REFUND, skill: sProClear, followUp: true,
        stem: 'Which revision of sentence 3 is clearest?',
        choices: ['When a customer calls the manager about a delayed refund, he or she should get an answer within one business day.', 'When a customer calls the manager about a delayed refund, him should get an answer within one business day.', 'When a customer calls the manager about a delayed refund, they should get an answer within one business day.', 'When a customer calls the manager about a delayed refund, the customer should get an answer within one business day.'],
        answer: 3,
        coach: ['*He or she* could still refer to either the customer or the manager.', '*Him* cannot be the subject of *should get*.', '*They* still doesn\'t tell whether the customer or manager is meant.', null],
        why: ['*He or she* still could mean the customer or the manager.', '*Him* is an object pronoun and cannot be the subject.', '*They* still does not say which person is meant.', 'Correct. Naming *the customer* removes all doubt.'],
        explain: 'In the original, *he* could mean the customer or the manager. The clearest fix replaces the pronoun with a noun: **the customer**. Choice A looks careful, but adding *or she* does not solve the real problem: the reader still can\'t tell which person should get an answer.'
      },
      {
        type: 'mc', skill: sProClear,
        stem: 'Which sentence has a pronoun **shift** error?',
        choices: ['When drivers finish a route, they should refuel the van.', 'If you lose your badge, you must report it to security.', 'When employees park in the garage, you need a permit.', 'Our clients trust us because we answer their calls quickly.'],
        answer: 2,
        coach: ['*Drivers* and *they* both stay in third-person plural.', '*You* and *your* stay consistently in second person.', null, '*Clients/their* and *us/we* each match consistently.'],
        why: ['*Drivers* and *they* match.', '*You* stays *you* all the way through.', 'Correct. The sentence starts with *employees* and shifts to *you*.', '*Clients/their* and *us/we* each stay consistent.'],
        explain: 'Choice C begins with *employees* (third person) and switches to *you* (second person). Fix: *When employees park in the garage, **they** need a permit.* Choice D is tempting because it has several pronouns, but each one matches: *their* goes with *clients*, and *we* goes with *us*.'
      },
      {
        type: 'drag', skill: sProCase,
        stem: 'Drag each pronoun to show whether it is used for the one **doing** the action or the one **receiving** it.',
        items: ['I', 'me', 'she', 'her', 'they', 'them', 'we', 'us'],
        targets: [{ label: 'Doing the action (subject)', answer: [0, 2, 4, 6] }, { label: 'Receiving the action (object)', answer: [1, 3, 5, 7] }],
        explain: '*I, she, they,* and *we* are subject pronouns: they do the action ("**We** finished the order"). *Me, her, them,* and *us* are object pronouns: they receive the action or follow words like *to, for, with,* and *between* ("Give it to **us**").'
      },
      {
        type: 'mc', skill: sProAgree,
        stem: 'Choose the word that correctly completes the sentence.\n\n*The box of old invoices was moved to storage, but ___ label fell off.*',
        choices: ['their', 'its', 'it\'s', 'they\'re'],
        answer: 1,
        coach: ['Cross out *of old invoices*—what does the label belong to?', null, '*It\'s* means *it is*—try "it is label fell off."', '*They\'re* means *they are*.'],
        why: ['*Their* matches *invoices*, but the label belongs to the box.', 'Correct. The antecedent is *box*, which is singular.', '*It\'s* means *it is*.', '*They\'re* means *they are*.'],
        explain: 'What lost the label? The **box**. *Of old invoices* only describes it. One box takes **its**. Choice A is the nearest-noun trap: *invoices* is plural and sits right before the blank.'
      },
      {
        type: 'mc', skill: sProCase,
        hint: 'Use the *he / him* test (*-m* matches *-m*) inside the clause containing the blank.',
        stem: 'Which sentence uses *who* or *whom* correctly?',
        choices: [
          'The inspector whom visited our kitchen praised the new freezer log.',
          'To who should new applicants submit their background forms?',
          'The driver who we trained last month now leads Route 8.',
          'The mechanic whom we hired in April fixed both lifts yesterday.'
        ],
        answer: 3,
        coach: [
          'Test the clause: "**he** visited our kitchen," not *him visited*, so it needs *who*.',
          'Test the question: "submit their forms to **him**," so after *To* it needs *whom*.',
          'Test the clause: "we trained **him** last month," so it needs *whom*.',
          null
        ],
        why: [
          '*He* visited our kitchen -> subject form *who* is required.',
          'After the preposition *To*, *him* fits -> *whom* is required.',
          '*We trained him* -> object form *whom* is required.',
          'Correct. *We hired him in April* takes the object form *whom*.'
        ],
        explain: 'Apply the *he / him* test: "we hired **him** in April" takes the object pronoun **whom** (*-m* matches *-m*). Choice A is a common trap where writers pick *whom* to sound formal even though *he* is doing the visiting.'
      },
      {
        type: 'mc', skill: sProClear,
        hint: 'Check for a shift between *one* and *you* or *they* and *you*.',
        stem: 'Which sentence avoids a pronoun person-shift error?',
        choices: [
          'If one wants to join the safety committee, you should email Ms. Park by Friday.',
          'When one works the night shift, one should check the parking lot lights before leaving.',
          'Whenever one takes a clinic tablet off site, you must log the serial number.',
          'If a visitor loses their badge, you must check in again at the lobby desk.'
        ],
        answer: 1,
        coach: [
          '*One* shifts to *you* mid-sentence.',
          null,
          '*One* shifts to *you* in the main clause.',
          'It starts with *a visitor* (third person) and shifts to *you* (second person).'
        ],
        why: [
          'Shifts from third-person *one* to second-person *you*.',
          'Correct. Both clauses consistently use *one*.',
          'Shifts from *one* to *you*.',
          'Shifts from *a visitor* to *you*.'
        ],
        explain: 'Choice B keeps third-person **one** consistent in both halves (*When one works..., one should...*). Every wrong choice begins in third person (*one* or *a visitor*) and slips into *you*.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sProAgree,
        stimulus: 'Sentence: "Lakeview Regional Hospital updated ___ visitor parking rules for the summer."',
        hint: 'Count how many hospitals are named (*Lakeview Regional Hospital*).',
        stem: 'Which pronoun completes the sentence?',
        choices: ['its', 'their', 'it\'s', 'they\'re'],
        answer: 0,
        coach: [null, 'One hospital is singular, not plural *their*.', '*It\'s* means *it is*—check whether "it is visitor parking rules" makes sense.', '*They\'re* means *they are*.'],
        explain: 'A single hospital takes the singular possessive **its**.'
      },
      {
        type: 'mc', skill: sProAgree,
        stimulus: 'Sentence: "The crate of seasonal decorations sat in the hallway because ___ lid would not latch."',
        hint: 'Cross out *of seasonal decorations* to see the true antecedent.',
        stem: 'Which word fits the blank?',
        choices: ['their', 'its', 'it\'s', 'they\'re'],
        answer: 1,
        coach: ['*Their* matches *decorations*, not the singular *crate*.', null, '*It\'s* expands to *it is*.', '*They\'re* expands to *they are*.'],
        explain: 'The lid belongs to one **crate**, so use **its**.'
      },
      {
        type: 'mc', skill: sProCase,
        stimulus: 'Sentence: "After the safety walk-through, Devon and ___ filed the inspection form."',
        hint: 'Cover "Devon and" to test *I, me,* or *myself*.',
        stem: 'Which pronoun completes the sentence correctly?',
        choices: ['I', 'me', 'myself', 'us'],
        answer: 0,
        coach: [null, 'Cover "Devon and"—would you say "me filed the inspection form"?', '*Myself* does not stand as the subject here.', 'Would you say "us filed the inspection form"?'],
        explain: 'Devon and the writer are performing the action (*filed*), so use the subject pronoun **I**.'
      },
      {
        type: 'mc', skill: sProCase,
        stimulus: 'Sentence: "The branch manager congratulated Nina and ___ on zero late shipments this quarter."',
        hint: 'Cover "Nina and" and try *I*, *me*, and *myself* after *congratulated*.',
        stem: 'Which pronoun fits correctly?',
        choices: ['I', 'me', 'myself', 'we'],
        answer: 1,
        coach: ['Would you say "congratulated I"?', null, '*Myself* only works when *I* is also the subject of the sentence.', 'Would you say "congratulated we"?'],
        explain: 'Receiving the action of *congratulated* calls for the object pronoun **me**.'
      },
      {
        type: 'mc', skill: sProClear,
        stimulus: 'Draft policy: "When nurses finish a double shift, you must log out of the medication cart before leaving."',
        hint: 'Notice the shift from *nurses* (third person plural) to *you*.',
        stem: 'Which revision fixes the pronoun shift?',
        choices: [
          'When nurses finish a double shift, they must log out of the medication cart before leaving.',
          'When nurses finish a double shift, he must log out of the medication cart before leaving.',
          'When nurses finish a double shift, yourself must log out of the medication cart before leaving.',
          'When nurses finish a double shift, us must log out of the medication cart before leaving.'
        ],
        answer: 0,
        coach: [null, '*He* is singular while *nurses* is plural.', '*Yourself* cannot serve as a subject and still shifts to second person.', '*Us* is an object form, not a subject form.'],
        explain: 'Changing *you* to **they** keeps the third-person plural consistent with *nurses*.'
      },
      {
        type: 'mc', skill: sProClear,
        stimulus: 'Sentence: "Tanya reminded her assistant that she needed to lock the back gate at closing."',
        hint: 'Ask who *she* refers to—Tanya or the assistant.',
        stem: 'Which revision makes the meaning unambiguous?',
        choices: [
          'Tanya reminded her assistant that the assistant needed to lock the back gate at closing.',
          'Tanya reminded her assistant that her needed to lock the back gate at closing.',
          'Tanya reminded her assistant that she or he needed to lock the back gate at closing.',
          'Tanya reminded her assistant that they needed to lock the back gate at closing.'
        ],
        answer: 0,
        coach: [null, '*Her* is an object pronoun and cannot be the subject of *needed*.', '*She or he* still leaves doubt about who locks the gate.', '*They* is still unclear about whether one or both people are responsible.'],
        explain: 'Replacing the ambiguous *she* with **the assistant** makes responsibility completely clear.'
      },
      {
        type: 'mc', skill: sProCase,
        stimulus: 'Memo question: "For ___ did the shipping clerk leave these signed delivery receipts?"',
        hint: 'Rewrite the question as a statement with *he* or *him*: "The clerk left these receipts for ___."',
        stem: 'Which pronoun correctly fills the blank?',
        choices: ['who', 'whom', 'who\'s', 'whose'],
        answer: 1,
        coach: [
          'After the preposition *for*, test *he* vs. *him*: "left receipts for him" requires *whom*.',
          null,
          '*Who\'s* means *who is*—try "For who is did the clerk..."',
          '*Whose* shows ownership before a noun (*whose receipts*).'
        ],
        explain: 'Reordering gives "left these signed delivery receipts for **him**," so the object form **whom** is required.'
      },
      {
        type: 'mc', skill: sProClear,
        stimulus: 'Policy draft: "If one wishes to request paid time off during December, you must submit Form 9 before November 1."',
        hint: 'Match the point of view throughout the sentence without shifting between *one* and *you*.',
        stem: 'Which revision fixes the person-shift error?',
        choices: [
          'If you wish to request paid time off during December, you must submit Form 9 before November 1.',
          'If one wishes to request paid time off during December, they must submit Form 9 before November 1.',
          'If you wish to request paid time off during December, one must submit Form 9 before November 1.',
          'If one wishes to request paid time off during December, we must submit Form 9 before November 1.'
        ],
        answer: 0,
        coach: [
          null,
          'Shifting from singular *one* to plural *they* leaves a mismatch.',
          'Opening with *you* and switching to *one* still creates a person shift.',
          'Switching from *one* to *we* shifts both person and number.'
        ],
        explain: 'Revising the opening to **If you wish...** keeps **you** consistent in both clauses and sounds natural in a workplace policy.'
      }
    ]
  });

  /* ======================================================================
     Lesson 4: Verb Tenses and Forms
     ====================================================================== */
  const P_SHIFT_VERB_OPENING = `Yesterday morning, the opening cashier unlocked the front door, turns on the registers, and realized nobody had wrote the safe count in the logbook.`;
  const sVerbSteady = 'Keep verb tense consistent';
  const sVerbPerfect = 'Use has, have, and had correctly';
  const sVerbIrreg = 'Use irregular past and helper verb forms';
  L({
    id: 'r-verbs', guided: true,
    examples: {
      [sVerbSteady]: 'Keep the tense steady',
      [sVerbPerfect]: 'Has, have, and had',
      [sVerbIrreg]: 'Irregular verbs'
    },
    objectives: ['Keep verb tense consistent unless the time changes', 'Use time clues to choose the right tense, including *has*, *have*, and *had*', 'Use the correct forms of common irregular verbs'],
    body: `
      **Quick check** · Which form fits after the helper *have*: *"We have (saw / seen) fewer delivery delays this month"*?

      :::solution Check your answer
      **Seen.** *Saw* stands alone in the simple past; *seen* pairs with a helper (*has, have, had*).
      :::

      A verb's **tense** tells *when* something happens: in the past, the present, or the future. When a writer switches tenses for no reason, readers lose track of what happened when. That matters a lot in workplace writing like incident reports, where the order of events is the whole point. On the GED, tense questions give you clues; you just have to find them.

      Read this opening log entry and spot **two** verb mistakes before checking the rules:

      > ${P_SHIFT_VERB_OPENING}

      :::solution Check your prediction
      First, *turns* jumps into the present inside a *Yesterday morning* past sentence (should be **turned**). Second, *had wrote* pairs a helper with the simple past instead of the helper form (should be **had written**). You'll fix both at the end of the lesson.
      :::

      If you watch the video, listen for how time clues in neighboring sentences settle tense drop-downs.

      {{video}}

      ## Keep the tense steady

      **Verb tense consistency** means keeping verbs in the same time frame—past, present, or future—unless a time clue shows that the moment actually changed. Staying in one tense keeps incident reports, instructions, and narratives clear from sentence to sentence.

      Why check neighboring sentences when the menu sentence has no time words? Because a date or phrase like *"Last night"* in sentence 1 controls every action in that paragraph until a new time word signals a switch.

      | Tense | Example | Clue words |
      |---|---|---|
      | Past | The crew **paved** the lot yesterday. | *yesterday, last week, in 2019, ago* |
      | Present | The crew **paves** one lot each week. | *every day, usually, now, always* |
      | Future | The crew **will pave** the lot next week. | *tomorrow, next month, soon* |

      Within a sentence or paragraph, stay in one tense unless the time really changes.

      | Wrong (tense shifts) | Right |
      |---|---|
      | The customer came in at noon and **asks** for a refund. | The customer came in at noon and **asked** for a refund. |
      | Every morning, Jo unlocks the gate and **turned** on the lights. | Every morning, Jo unlocks the gate and **turns** on the lights. |

      > [!key] The rule in one sentence
      > Use the tense that the time clues call for, and don't change tense unless the time changes.

      :::example A tense shift in a report
      > Last night, the alarm went off at 2 a.m. The guard checks every door and found a window open in the back office.

      **Find the time clue:** *Last night* and *went off* set the paragraph in the past. **Check each verb:** *went* (past), *checks* (present!), *found* (past). The odd one out is *checks*. **Fix:** *The guard **checked** every door and found a window open.*
      :::

      {{check:2}}

      ## Has, have, and had

      **Perfect tenses** pair a helping verb (*has, have, had,* or *will have*) with a past participle to show how one event connects to another time. Using *had* correctly signals an earlier past action that finished *before* another past event occurred.

      Why watch for *"by the time"* and *"since"*? *"Since 2019"* links the past to right now (*has worked*), while *"by the time the inspector arrived"* points even further back before a past event (*had cleaned*).

      | Form | Example | When to use it |
      |---|---|---|
      | has / have + verb | She **has worked** here since 2019. | Started in the past and still true now. Clues: *since, for, so far, already* |
      | had + verb | By the time the inspector arrived, we **had cleaned** the kitchen. | Finished *before* another past event. Clues: *by the time, before, already* |
      | will have + verb | By Friday, we **will have finished** the count. | Will be done before a future time. |

      {{check:0}}

      ## Ongoing actions and conditional if-clauses

      A **progressive tense** pairs a form of *be* (*is, are, was, were, will be*) with an **-ing** verb to show an action actively underway at a specific moment, while a **conditional *if*-clause** states a situation (*"If the truck arrives..."*) paired with what follows. Knowing both forms prevents you from dropping *-ing* helpers or putting *will* and *would have* inside an *if*-clause where they do not belong.

      Why avoid *will* and *would have* inside an *if*-clause? English puts future or hypothetical conditions in present tense (*arrives*) or past perfect (*had known*), saving *will* and *would have* strictly for the main result clause.

      | Pattern | Wrong | Right | Why |
      |---|---|---|---|
      | **Past progressive** (ongoing action interrupted) | Yesterday, Mia **reviewed** the log when the fire alarm rang. | Yesterday, Mia **was reviewing** the log when the fire alarm rang. | *Was reviewing* shows an action already in progress when the alarm interrupted. |
      | **Future progressive** (ongoing future action) | Tomorrow morning, Ms. Cho **attends** the safety seminar. | Tomorrow morning, Ms. Cho **will be attending** the safety seminar. | *Will be + -ing* shows an ongoing action across a future time. |
      | **Future conditional *if*-clause** | If the shipment **will arrive** tomorrow, we will unload Bay 1. | If the shipment **arrives** tomorrow, we will unload Bay 1. | Never put *will* inside an *if*-clause; use simple present (*arrives*). |
      | **Past unreal conditional *if*-clause** | If I **would have checked** the gauge, I would have caught the leak. | If I **had checked** the gauge, I would have caught the leak. | Use *had + past participle* inside the *if*-clause, and *would have* in the result. |

      :::example Spotting progressive and conditional clues
      > (1) While the crew (painted / was painting) the lobby yesterday, a delivery driver arrived early. (2) If the weather (clears / will clear) by noon, we will finish the exterior trim.

      In sentence 1, *While* plus an interrupting event (*arrived*) signals an ongoing past action: **was painting**. In sentence 2, the *if*-clause describes a future condition, so skip *will* inside the *if*-clause and pick simple present **clears**.
      :::

      {{check:5}}

      ## Irregular verbs

      **Irregular verbs** do not form the past by adding *-ed*; instead, they change spelling between the simple past (used alone) and the helper form (used with *has, have,* or *had*). Learning the high-frequency pairs prevents common slips like *has went*, *had wrote*, or *seen* standing without a helper.

      Why separate the "no helper" column from the "with has/have/had" column? Because simple past forms (*saw, went, wrote*) never take a helper, whereas helper forms (*seen, gone, written*) always require one.

      | Base | Past (no helper) | With has / have / had |
      |---|---|---|
      | go | went | gone |
      | see | saw | seen |
      | do | did | done |
      | write | wrote | written |
      | begin | began | begun |
      | take | took | taken |
      | drive | drove | driven |
      | break | broke | broken |
      | choose | chose | chosen |
      | bring | brought | brought |
      | fall | fell | fallen |
      | forget | forgot | forgotten |
      | freeze | froze | frozen |
      | grow | grew | grown |
      | know | knew | known |
      | speak | spoke | spoken |
      | steal | stole | stolen |
      | swear | swore | sworn |
      | throw | threw | thrown |
      | wear | wore | worn |

      > [!key] The rule in one sentence
      > The simple past (*saw, did, went*) stands alone, while the form used with a helper (*seen, done, gone*) always needs *has, have,* or *had*.

      Also: write **would have**, **could have**, and **should have**, never *would of*. The mistake comes from how *would've* sounds when spoken.

      :::steps Checking a verb on test day
      1. **Find the time clues** in the sentence and in the sentences around it.
      2. **Check the tense of nearby verbs.** The paragraph usually sets the pattern.
      3. **Look for helpers.** *Has, have,* or *had* calls for the helper form (*seen, gone, written*).
      4. **No helper?** Use the simple past (*saw, went, wrote*).
      5. **Watch for time-order words** such as *by the time* and *before*: they often call for *had*.
      :::

      :::example Irregular verbs in a work email
      > I have went to the supply room twice, but nobody has took the old toner away. The vendor seen the problem last week.

      **"have went"** has a helper, so it needs the helper form: *have **gone***. **"has took"** also has a helper: *has **taken***. **"seen"** has no helper, so it needs the simple past: *The vendor **saw** the problem last week.*
      :::

      {{check:1}}

      {{check:6}}

      ### Where did this go off track?

      {{check:3}}

      > [!warn] Common traps on verb questions
      > - **The clue is in another sentence.** A drop-down sentence may have no time words at all. Read the sentence before it.
      > - **Helper mix-ups.** *Has went* and *had saw* sound natural to many people but are wrong. *Seen* without a helper is wrong too.
      > - **"Would of."** It is never correct.
      > - **A tense that is right on its own but wrong in the paragraph.** *Asks* is a fine verb, but not in a paragraph about yesterday.

      > [!strategy] Underline the clues
      > On test day, quickly scan the whole paragraph for time words (*yesterday, since, by the time, next week*) before you open a verb menu. The answer is usually decided by a clue you've already read.

      ## Back to the opening cashier's log

      Return to the opening log entry and fix both the tense shift and the irregular verb form.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sVerbPerfect,
        hint: 'Notice "By the time the ambulance arrived"—the CPR happened *before* that past event.',
        stem: 'Choose the verb that correctly completes the sentence.\n\n*By the time the ambulance arrived, the lifeguard ___ CPR for five minutes.*',
        choices: ['performs', 'has performed', 'had performed', 'will perform'],
        answer: 2,
        coach: ['*Arrived* is past, so present tense *performs* clashes.', '*Has performed* connects to the present rather than an earlier past event.', null, '*Will perform* is future, yet the ambulance already arrived.'],
        why: ['*Arrived* is past, so the present tense doesn\'t fit.', '*Has performed* connects to now, not to another past event.', 'Correct. The CPR happened before the ambulance arrived, so use *had*.', 'The future makes no sense with *arrived*.'],
        explain: '*By the time* plus a past event (*arrived*) signals an action finished even earlier, so the answer is **had performed**. Choice B is tempting because it uses a helper, but *has* links the past to the present, not to another past moment.'
      },
      {
        type: 'dropdown', skill: sVerbIrreg,
        hint: 'First blank: *Last Tuesday* (no helper). Second blank: *have* + helper form.',
        stem: 'Choose the correct verb form for each menu.\n\nLast Tuesday, our team [[0]] using the new scheduling software. Since then, we have [[1]] fewer missed shifts.',
        blanks: [
          { options: ['begins', 'began', 'begun'], answer: 1 },
          { options: ['saw', 'seen', 'see'], answer: 1 }
        ],
        explain: '*Last Tuesday* is a past time with no helper, so use the simple past **began**. *Begun* needs a helper (*has begun*). In the second sentence, *have* is a helper, so it needs the helper form **seen**. *Have saw* is a common mistake.'
      },
      {
        type: 'mc', skill: sVerbSteady,
        stimulus: 'Paragraph: *Last Friday, the warehouse crew unloaded two trailers before lunch. Then the team ___ every pallet and stacked the boxes by aisle.*',
        hint: 'Keep the same past tense as *unloaded* and *stacked*.',
        stem: 'Which verb keeps the tense consistent?',
        choices: ['counts', 'counted', 'will count', 'is counting'],
        answer: 1,
        coach: ['*Counts* shifts into the present inside a *Last Friday* story.', null, '*Will count* shifts to the future.', '*Is counting* is present continuous, clashing with *unloaded* and *stacked*.'],
        explain: '*Last Friday*, *unloaded*, and *stacked* all sit in the simple past, so **counted** keeps the tense steady.'
      },
      {
        type: 'mc', skill: sVerbIrreg,
        stimulus: 'Draft note: *If the supplier had called earlier, we would of switched to our backup order.*',
        hint: 'Listen to how *would\'ve* sounds when spoken fast, and remember what two words it actually stands for.',
        stem: 'A learner wrote *would of* because it sounded right out loud. What is the correct standard form?',
        choices: ['would had', 'would have', 'would of been', 'will of'],
        answer: 1,
        coach: ['After *would*, use *have*, not *had*.', null, '*Would of been* keeps the *of* error.', '*Will of* also uses *of* instead of *have*.'],
        explain: '*Would\'ve* is short for **would have**—never *would of*.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_SHIFT_VERB_OPENING, skill: sVerbSteady,
        reflect: 'How did spotting *Yesterday morning* and the helper *had* guide both fixes?',
        hint: 'Match *unlocked* and *realized* in past tense, and pair *had* with the helper form of *write*.',
        stem: 'Which revision fixes both errors in the opening log entry?',
        choices: [
          'Yesterday morning, the opening cashier unlocked the front door, turned on the registers, and realized nobody had wrote the safe count in the logbook.',
          'Yesterday morning, the opening cashier unlocks the front door, turns on the registers, and realized nobody had written the safe count in the logbook.',
          'Yesterday morning, the opening cashier unlocked the front door, turned on the registers, and realized nobody had written the safe count in the logbook.',
          'Yesterday morning, the opening cashier unlocked the front door, turned on the registers, and realized nobody written the safe count in the logbook.'
        ],
        answer: 2,
        coach: ['Check *had wrote*—with a helper, *write* uses *written*.', '*Unlocks* and *turns* are present tense in a *Yesterday morning* log.', null, '*Written* needs a helper (*had written*), or else simple past *wrote* without a helper.'],
        explain: '**Turned** keeps all three actions in the simple past, and **had written** pairs the helper *had* with the correct irregular helper form.'
      },
      {
        type: 'dropdown', skill: sVerbSteady,
        hint: 'Blank 1: ongoing past action interrupted by *when the power flickered*. Blank 2: never put *will* inside an *if*-clause.',
        stem: 'Choose the correct verb form for each menu in this email.\n\nYesterday afternoon, our technician [[0]] the server rack when the power flickered. If the backup battery [[1]] the test tomorrow, we will reopen the front kiosks on schedule.',
        blanks: [
          { options: ['is inspecting', 'was inspecting', 'will be inspecting'], answer: 1 },
          { options: ['passes', 'will pass', 'would pass'], answer: 0 }
        ],
        explain: '**Menu 1:** *Yesterday afternoon* and *when the power flickered* call for the past progressive **was inspecting** (an action already in progress). **Menu 2:** in a future conditional *if*-clause, use simple present **passes**—never put *will* inside the *if*-clause.'
      },
      {
        type: 'mc', skill: sVerbIrreg,
        hint: 'Remember: *has, have,* or *had* takes the helper column (*frozen, worn, forgotten, fallen*), never simple past (*froze, wore, forgot, fell*).',
        stem: 'Which sentence uses irregular verb forms correctly?',
        choices: [
          'Because the pipes had froze overnight, the maintenance crew turned off the main valve.',
          'Every worker has wore a reflective safety vest on the loading dock all week.',
          'Someone had threw the broken thermometer into the regular trash bin.',
          'After the morning meeting ended, the manager realized she had forgotten her clipboard.'
        ],
        answer: 3,
        coach: [
          'After *had*, *freeze* uses *frozen*, not *froze*.',
          'After *has*, *wear* uses *worn*, not *wore*.',
          'After *had*, *throw* uses *thrown*, not *threw*.',
          null
        ],
        why: [
          '*Had froze* should be *had frozen*.',
          '*Has wore* should be *has worn*.',
          '*Had threw* should be *had thrown*.',
          'Correct. *Had forgotten* pairs the helper *had* with the correct helper form.'
        ],
        explain: 'Helper verbs (*has, have, had*) require the third irregular form: **had forgotten**. The wrong choices pair *had* or *has* with simple past forms (*froze, wore, threw*).'
      }
    ],
    keyPoints: [
      'Time clues (*yesterday, every day, next week*) tell you the tense.',
      'Stay in one tense unless the time actually changes.',
      '*Has/have* + verb links the past to now; *had* + verb shows an earlier past.',
      'Helper forms (*seen, gone, done, written*) need *has, have,* or *had*; simple past forms (*saw, went, did, wrote*) don\'t.',
      'Write *would have*, never *would of*.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sVerbSteady, followUp: true,
        stem: 'Choose the correct verb for each menu in this email.\n\n**Email** · To: Front desk staff · From: Dr. Helen Moss, Westfield Family Dental · Subject: Phone system\n\nThe new phone system [[0]] installed last Friday. Since then, several patients have [[1]] that their calls were dropped. The vendor [[2]] a technician tomorrow morning to fix the problem.',
        blanks: [
          { options: ['is', 'was', 'will be'], answer: 1 },
          { options: ['complain', 'complaining', 'complained'], answer: 2 },
          { options: ['sent', 'will send', 'has sent'], answer: 1 }
        ],
        explain: '**Menu 1:** *last Friday* is past, so **was**. **Menu 2:** *have* is a helper, so it needs **complained**. **Menu 3:** *tomorrow morning* is the future, so **will send**. *Has sent* is tempting because it sounds finished, but the technician is not coming until tomorrow.'
      },
      {
        type: 'mc', stimulus: D_INCIDENT, skill: sVerbSteady,
        stem: 'Which correction should be made to sentence 2?',
        choices: ['Change *asked* to *asks*.', 'Change *stops* to *will stop*.', 'Change *step off* to *stepped off*.', 'Change *stops* to *stopped*.'],
        answer: 3,
        coach: ['The incident happened on March 3, so both verbs belong in the past.', '*Will stop* shifts to the future in a past report.', 'After *to*, use the base verb *step off*.', null],
        why: ['This would make both verbs present, but the report is about March 3, which is past.', 'The future makes no sense in a report about something that already happened.', '*Asked all passengers to step off* is correct. After *to*, the verb stays in its base form.', 'Correct. The report is in the past tense, so *stopped* matches *asked*.'],
        explain: 'The report describes March 3, in the past tense (*noticed, pulled, asked*). *Stops* is the only present-tense verb, so change it to **stopped**. Choice A is tempting because it makes the two verbs in the sentence match, but they would match in the wrong tense.'
      },
      {
        type: 'mc', stimulus: D_INCIDENT, skill: sVerbIrreg, followUp: true,
        stem: 'Which correction should be made to sentence 3?',
        choices: ['Change *seen* to *saw*.', 'Change *seen* to *seeing*.', 'Change *arrived* to *arrives*.', 'Change *seen* to *has seen*.'],
        answer: 0,
        coach: [null, '*Arrived and seeing* breaks parallel form and lacks a full past verb.', '*Arrived* fits the March 3 past tense.', '*Has seen* links to now, clashing with *arrived* on March 3.'],
        why: ['Correct. With no helper, the simple past is *saw*.', '*Arrived and seeing* is not parallel and is not a complete verb.', '*Arrived* is already correct.', '*Has seen* would shift away from the past tense of the report.'],
        explain: '*Seen* needs a helper (*has seen, had seen*). This sentence has no helper, and the report is in the past, so use the simple past: **saw**. Choice D adds a helper, which fixes the form, but *has seen* links to the present and clashes with *arrived*.'
      },
      {
        type: 'mc', stimulus: D_INCIDENT, skill: sVerbPerfect, followUp: true,
        stem: 'Which sentence in the report is written correctly?',
        choices: ['Sentence 2', 'Sentence 3', 'Sentence 4', 'Sentence 5'],
        answer: 2,
        coach: ['Sentence 2 mixes present *stops* with past *asked*.', 'Sentence 3 uses *seen* without a helper.', null, 'Sentence 5 uses *has wrote* instead of *has written*.'],
        why: ['*Stops* shifts into the present tense.', '*Seen* is used without a helper.', 'Correct. *Had waited* shows the waiting happened before the bus arrived.', '*Has wrote* should be *has written*.'],
        explain: 'Sentence 4 uses *by the time* correctly: the waiting was already over forty minutes **before** the replacement bus arrived, so *had waited* is right. Sentence 5 is tempting because it has a helper, but *wrote* is the simple past; with *has*, it must be *has written*.'
      },
      {
        type: 'mc', skill: sVerbIrreg,
        stem: 'Which sentence is correct?',
        choices: ['If I had known about the delay, I would of called ahead.', 'If I had known about the delay, I would have called ahead.', 'If I had knew about the delay, I would have called ahead.', 'If I had known about the delay, I would have call ahead.'],
        answer: 1,
        coach: ['*Would of* is a spoken sound-alike mistake for *would have*.', null, 'After *had*, use *known*, not *knew*.', 'After *would have*, use *called*, not *call*.'],
        why: ['*Would of* is never correct.', 'Correct. *Had known* and *would have called* are both formed correctly.', '*Had* needs the helper form *known*, not *knew*.', '*Would have* needs the helper form *called*.'],
        explain: 'Choice B uses the helper forms correctly: *had **known*** and *would have **called***. Choice A is tempting because it sounds exactly like what people say out loud (*would\'ve*), but in writing it must be *would have*.'
      },
      {
        type: 'drag', skill: sVerbIrreg,
        stem: 'Drag each sentence to show whether its verb is **correct** or **needs a fix**.',
        items: ['She has drove the morning route for years.', 'They had already gone home.', 'He has wrote three reports this week.', 'We have taken the inventory.', 'The pipe has broke again.', 'I have chosen a new health plan.'],
        targets: [{ label: 'Correct', answer: [1, 3, 5] }, { label: 'Needs a fix', answer: [0, 2, 4] }],
        explain: 'With a helper (*has, have, had*), use the helper form: *gone, taken, chosen* are right. *Has drove* should be *has **driven***, *has wrote* should be *has **written***, and *has broke* should be *has **broken***.'
      },
      {
        type: 'mc', skill: sVerbSteady,
        stimulus: 'Every Monday, the kitchen staff checks the walk-in cooler. They throw out anything past its date, wipe down the shelves, and ___ the temperature in the log.',
        stem: 'Which verb correctly completes the passage?',
        choices: ['recorded', 'will have recorded', 'had recorded', 'record'],
        answer: 3,
        coach: ['*Every Monday* sets a current routine, not a past event.', '*Will have recorded* does not match a regular present-tense habit.', '*Had recorded* points to an earlier past, clashing with *checks, throw, wipe*.', null],
        why: ['*Recorded* is past, but the passage describes a weekly routine in the present.', 'The future perfect doesn\'t fit a routine.', '*Had recorded* points to an earlier past.', 'Correct. It matches *throw* and *wipe* in the present tense.'],
        explain: '*Every Monday* describes a routine, so the passage uses the present tense: *checks, throw, wipe*. The blank must match: **record**. Choice A is tempting because many reports are written in the past, but nothing in this passage points to a single past event.'
      },
      {
        type: 'dropdown', skill: sVerbSteady,
        stem: 'Choose the correct verb form for each menu in this schedule update.\n\n**Notice** · Clearview Transit\n\nNext Tuesday from 9:00 to 11:00 a.m., our safety team [[0]] an emergency drill in Garage B. If road crews [[1]] paving Elm Street by Monday afternoon, Route 4 buses will return to their normal stop.',
        blanks: [
          { options: ['was conducting', 'will be conducting', 'conducted'], answer: 1 },
          { options: ['finish', 'will finish', 'would finish'], answer: 0 }
        ],
        explain: '**Menu 1:** *Next Tuesday from 9:00 to 11:00 a.m.* points to an ongoing future event, so future progressive **will be conducting** fits. **Menu 2:** inside an *if*-clause about a future condition, use simple present **finish** rather than *will finish*.'
      },
      {
        type: 'mc', skill: sVerbSteady,
        hint: 'Keep *will* and *would have* out of the *if*-clause—put them only in the main result clause.',
        stem: 'Which conditional sentence is written in standard English?',
        choices: [
          'If the supplier will deliver the filters before noon, we will install them today.',
          'If I would have known the gate code changed, I would have arrived earlier.',
          'If the alarm sounds during a shift, staff members will gather at the north fence.',
          'If the clinic will open on Saturdays next month, more patients will book checkups.'
        ],
        answer: 2,
        coach: [
          'Never place *will* inside the *if*-clause; write *If the supplier delivers...*',
          'Never place *would have* inside the *if*-clause; write *If I had known...*',
          null,
          'Drop *will* from the *if*-clause: *If the clinic opens on Saturdays next month...*'
        ],
        why: [
          '*Will deliver* is inside the *if*-clause instead of simple present *delivers*.',
          '*Would have known* is inside the *if*-clause instead of *had known*.',
          'Correct. Simple present *sounds* sits inside the *if*-clause and *will gather* sits in the result clause.',
          '*Will open* is inside the *if*-clause instead of simple present *opens*.'
        ],
        explain: 'In conditional sentences, keep *will* and *would have* out of the *if*-clause. Choice C correctly uses simple present **sounds** after *If* and **will gather** in the result.'
      },
      {
        type: 'mc', skill: sVerbIrreg,
        hint: 'After helpers *has* or *had*, use the helper form (*fallen, spoken, grown, stolen*) rather than simple past.',
        stem: 'Which sentence uses irregular verb forms correctly?',
        choices: [
          'By the time the courier arrived, snow had fell across the loading ramp.',
          'Ms. Okafor has spoke with every department lead about the new overtime sheet.',
          'Over the past year, patient enrollment at the clinic has grown by 18 percent.',
          'Nobody knew who had stole the master key from the reception drawer.'
        ],
        answer: 2,
        coach: [
          'After *had*, *fall* uses *fallen*, not *fell*.',
          'After *has*, *speak* uses *spoken*, not *spoke*.',
          null,
          'After *had*, *steal* uses *stolen*, not *stole*.'
        ],
        why: [
          '*Had fell* should be *had fallen*.',
          '*Has spoke* should be *has spoken*.',
          'Correct. *Has grown* pairs *has* with the proper helper form.',
          '*Had stole* should be *had stolen*.'
        ],
        explain: '**Has grown** correctly pairs the helper *has* with the helper form of *grow*. The distractors mix *has* or *had* with simple past forms (*fell, spoke, stole*).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sVerbSteady,
        stimulus: 'Report: "Every evening at 9:00 p.m., the security guard locks the main gate, checks the loading bay, and ___ the alarm."',
        hint: 'Match the present-tense routine of *locks* and *checks*.',
        stem: 'Which verb keeps the tense consistent?',
        choices: ['sets', 'setted', 'had set', 'will have set'],
        answer: 0,
        coach: [null, '*Setted* is not a standard word.', '*Had set* shifts to an earlier past.', '*Will have set* shifts to future completion.'],
        explain: 'Because *Every evening* uses the present tense (*locks, checks*), **sets** keeps the tense steady.'
      },
      {
        type: 'mc', skill: sVerbSteady,
        stimulus: 'Email: "Last Thursday, our driver delivered the pallets to Suite 4, obtains a signature, and left before noon."',
        hint: 'Find the one verb that jumps into the present inside a *Last Thursday* sentence.',
        stem: 'Which fix makes the sentence consistent?',
        choices: [
          'Change *obtains* to *obtained*',
          'Change *delivered* to *delivers*',
          'Change *left* to *leaves*',
          'Change *obtains* to *will obtain*'
        ],
        answer: 0,
        coach: [null, '*Last Thursday* puts the entire action in the past.', 'Changing *left* leaves *delivered* in the past.', '*Will obtain* is future, clashing with *Last Thursday*.'],
        explain: '*Last Thursday*, *delivered*, and *left* are past tense, so *obtains* must become **obtained**.'
      },
      {
        type: 'mc', skill: sVerbPerfect,
        stimulus: 'Sentence: "By the time the plumber arrived at 3:00 p.m., the basement ___ with water for two hours."',
        hint: 'Look for the tense that shows an action already underway *before* another past event (*arrived*).',
        stem: 'Which verb form fits best?',
        choices: ['fills', 'has filled', 'had been filling', 'will fill'],
        answer: 2,
        coach: ['*Fills* is present tense, while *arrived* is past.', '*Has filled* links to the present rather than *before* 3:00 p.m.', null, '*Will fill* is future.'],
        explain: '*By the time* plus a past event (*arrived*) calls for the **had** form (**had been filling**).'
      },
      {
        type: 'mc', skill: sVerbPerfect,
        stimulus: 'Sentence: "Since opening in 2021, the community clinic ___ more than 4,000 patients."',
        hint: 'Notice *Since opening in 2021*—an action continuing from the past up to now.',
        stem: 'Which verb form completes the sentence?',
        choices: ['serves', 'has served', 'had served', 'will serve'],
        answer: 1,
        coach: ['Simple present *serves* misses the span from 2021 until now.', null, '*Had served* implies the clinic stopped before another past event.', '*Will serve* points only to the future.'],
        explain: 'An action that started in 2021 (*Since...*) and continues to the present uses **has served**.'
      },
      {
        type: 'dropdown', skill: sVerbIrreg,
        stem: 'Choose the correct irregular verb form for each blank.\n\nYesterday, the technician [[0]] the broken switch. She has [[1]] the replacement part in the service log.',
        blanks: [
          { options: ['seen', 'saw', 'had saw'], answer: 1 },
          { options: ['wrote', 'written', 'write'], answer: 1 }
        ],
        explain: 'Without a helper (*Yesterday...*), use simple past **saw**. After the helper *has*, use the helper form **written**.'
      },
      {
        type: 'mc', skill: sVerbIrreg,
        stimulus: 'Sentence: "By noon, the night crew had already ___ every box onto the staging pallets."',
        hint: 'Check which form of *take* goes after the helper *had*.',
        stem: 'Which form completes the sentence?',
        choices: ['took', 'taken', 'taking', 'taked'],
        answer: 1,
        coach: ['*Took* is simple past (no helper).', null, '*Taking* does not pair with *had* alone here.', '*Taked* is not a standard form; *take* is irregular.'],
        explain: 'After *had*, use the irregular helper form **taken**.'
      },
      {
        type: 'mc', skill: sVerbSteady,
        stimulus: 'Incident log: "At 8:15 a.m., the clerk ___ the cash drawer when a delivery driver knocked on the side door."',
        hint: 'Show an action already in progress when the knock interrupted it.',
        stem: 'Which progressive verb form fits best?',
        choices: ['counts', 'was counting', 'will be counting', 'has counted'],
        answer: 1,
        coach: [
          '*Counts* is present tense, while *knocked* is past.',
          null,
          '*Will be counting* is future, clashing with *knocked*.',
          '*Has counted* implies counting finished rather than being interrupted in progress.'
        ],
        explain: 'Past progressive **was counting** shows the ongoing action interrupted when the driver *knocked*.'
      },
      {
        type: 'mc', skill: sVerbSteady,
        stimulus: 'Draft memo: "If the regional manager ___ the revised budget tomorrow, our team will order the new carts right away."',
        hint: 'Remember: never use *will* inside the conditional *if*-clause.',
        stem: 'Which verb completes the *if*-clause in standard English?',
        choices: ['approves', 'will approve', 'would approve', 'had approved'],
        answer: 0,
        coach: [
          null,
          'Do not put *will* inside an *if*-clause for a future condition.',
          '*Would approve* clashes with *will order* in the result clause.',
          '*Had approved* is an unreal past condition that pairs with *would have ordered*, not *will order*.'
        ],
        explain: 'A future *if*-clause takes simple present (**approves**) while *will* stays in the result clause (*will order*).'
      },
      {
        type: 'mc', skill: sVerbIrreg,
        stimulus: 'Sentence: "By morning, the ice on the outdoor steps had ___ completely, and two workers had ___ rock salt across the walkway."',
        hint: 'Match *had* with the helper forms of *freeze* and *throw*.',
        stem: 'Which pair of verb forms completes the sentence?',
        choices: ['froze / threw', 'frozen / threw', 'froze / thrown', 'frozen / thrown'],
        answer: 3,
        coach: [
          'Both *froze* and *threw* are simple past forms that cannot follow *had*.',
          '*Threw* is simple past; after *had*, *throw* takes *thrown*.',
          '*Froze* is simple past; after *had*, *freeze* takes *frozen*.',
          null
        ],
        explain: 'Both verbs follow *had*, so use the helper forms **frozen** and **thrown**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 5: Modifiers and Parallel Structure
     ====================================================================== */
  const P_SHIFT_MOD_OPENING = `Walking into the break room, the smell of burnt popcorn hit us immediately. Our shift lead asked everyone to wipe tables, sweep crumbs, and checking the microwave timer.`;
  const sModPlace = 'Place modifiers next to what they describe';
  const sModDangle = 'Fix dangling opening modifiers';
  const sModParallel = 'Keep lists and pairs parallel';
  L({
    id: 'r-modifiers', guided: true,
    examples: {
      [sModPlace]: 'Misplaced modifiers',
      [sModDangle]: 'Dangling modifiers',
      [sModParallel]: 'Parallel structure'
    },
    objectives: ['Place describing words next to what they describe', 'Fix dangling modifiers at the start of a sentence', 'Keep items in a list or pair in the same form (parallel structure)'],
    body: `
      **Quick check** · Which sentence is clear about who owns the cracked windshield: *"The mechanic drove the van to the inspection station with a cracked windshield"* or *"The mechanic drove the van with a cracked windshield to the inspection station"*?

      :::solution Check your answer
      **The second sentence.** Placing *with a cracked windshield* right after *van* clarifies that the van—not the inspection station—has the cracked windshield.
      :::

      Some sentences have every word spelled right and every comma in place, yet they still say something silly, like a job site that drives itself or a schedule that is printed on a worker. These errors come from describing words in the wrong place. Others come from lists that change shape halfway through. Both kinds show up on the GED, and both are easy to fix once you know what to look for.

      Read this opening note and spot **two** errors—one at the start of sentence 1 and one in the list in sentence 2:

      > ${P_SHIFT_MOD_OPENING}

      :::solution Check your prediction
      First, *"the smell of burnt popcorn"* wasn't walking into the break room—*we* were (*"Walking into the break room, we immediately smelled burnt popcorn"*). Second, *checking* breaks the parallel list *wipe..., sweep..., and check...*. You'll fix a similar pair at the end of the lesson.
      :::

      If you watch the video, listen for why passive voice (*"the door was opened by..."*) often fails to fix a dangling opening phrase.

      {{video}}

      ## Misplaced modifiers

      A **modifier** is a word, phrase, or clause that describes or limits another word, and a **misplaced modifier** sits too far away from what it describes—making the sentence say something unintended. Moving the modifier right beside the word it modifies keeps your workplace writing accurate and clear.

      Why pay special attention to tiny limiting words like *only, almost, just,* and *nearly*? Moving *almost* by just two words flips *"almost worked forty hours"* (did not work at all) into *"worked almost forty hours"* (worked about 39 hours).

      | Wrong | Right |
      |---|---|
      | The manager handed out the schedules to the workers printed on blue paper. | The manager handed out the schedules printed on blue paper to the workers. |
      | The tenant called about the leak in a panic. | In a panic, the tenant called about the leak. |
      | She almost worked forty hours last week. | She worked almost forty hours last week. |

      > [!key] The rule in one sentence
      > Put a describing word or phrase right next to the thing it describes.

      {{check:2}}

      ## Dangling modifiers

      A **dangling modifier** is an opening describing phrase (often ending in *-ing* or starting with *To...*) whose real doer is missing or pushed away from the spot right after the comma. Fixing dangling modifiers matters because English attaches an opening phrase automatically to the **very first noun after the comma**—so *"Walking into the lobby, the smell of paint..."* claims the smell walked in.

      Why check the first noun right after the comma? Even a long, polite-sounding passive sentence (*"After finishing the training, a certificate is mailed..."*) still fails if the noun after the comma isn't the one who finished the training.

      | Wrong | Right |
      |---|---|
      | Walking into the lobby, the smell of paint was strong. | Walking into the lobby, I noticed the strong smell of paint. |
      | After finishing the training, a certificate is mailed to each worker. | After finishing the training, each worker receives a certificate by mail. |
      | To get a refund, the receipt must be shown. | To get a refund, you must show the receipt. |

      > [!key] The rule in one sentence
      > An opening describing phrase must be followed right away by the person or thing doing that action.

      :::example Asking "who is doing it?"
      > Driving to the job site, a flat tire slowed down the crew.

      **Ask who is driving.** The crew, not the tire. But *a flat tire* comes right after the comma, so the sentence says the tire was driving.

      **Fix:** put the doer right after the comma: *Driving to the job site, **the crew** got a flat tire.* Or rewrite the opening: *While the crew was driving to the job site, a flat tire slowed them down.*
      :::

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      ## Parallel structure

      **Parallel structure** means giving items in a list, series, or paired comparison (*not only... but also*, *either... or*) the exact same grammatical form. Keeping lists parallel makes job descriptions, instructions, and essay sentences smooth and effortless to read.

      Why check both sides of paired phrases like *not only... but also* and *both... and*? Whatever grammar shape follows the first half—a noun, an *-ing* phrase, or a prepositional phrase like *in the morning*—must follow the second half too.

      | Wrong | Right |
      |---|---|
      | The job requires lifting boxes, driving a forklift, and to keep records. | The job requires lifting boxes, driving a forklift, and keeping records. |
      | Please arrive on time, wear your badge, and you should silence your phone. | Please arrive on time, wear your badge, and silence your phone. |
      | The new plan is not only cheaper but also it is faster. | The new plan is not only cheaper but also faster. |
      | You can either call the office or an email to Ms. Kim. | You can either call the office or email Ms. Kim. |

      Paired words such as *not only... but also*, *either... or*, *neither... nor*, and *both... and* need the same form after each half.

      > [!key] The rule in one sentence
      > Items joined by *and* or *or*, or by pairs like *not only... but also*, must use the same grammar form.

      :::steps Checking modifiers and lists on test day
      1. **Opening phrase and a comma?** Ask who is doing the action, and make sure that person or thing comes right after the comma.
      2. **Describing phrase in the middle or end?** Check that it sits next to the word it describes.
      3. **Limiting word** (*only, almost, just, nearly*)? Put it right before the word it limits.
      4. **List or pair?** Read the first item, then make every other item match its form.
      :::

      :::example A job posting with a broken list
      > Warehouse associates will receive orders, packing boxes, and they will load trucks.

      The first item is *receive orders*, an action word plus its object. The others must match: *pack boxes* and *load trucks*. **Fix:** *Warehouse associates will receive orders, pack boxes, and load trucks.* Notice that the fix is also shorter, which is often a good sign on the GED.
      :::

      > [!warn] Common traps on modifier and parallel questions
      > - **A passive fix that still dangles.** "Arriving at the store, the doors were opened by the clerk" still puts *the doors* after the comma.
      > - **Only fixing part of the list.** Every item must match, including the last one.
      > - **The longer answer.** Wordy choices often add *they will* or *you should* and break the pattern.
      > - **Pairs that don't match.** Check what comes right after *not only* and right after *but also*.

      > [!strategy] Say the list out loud in your head
      > Read just the list items in a row: "receive, packing, they will load." The odd one out jumps out. On a drop-down, pick the option that makes the last item sound like the first.

      {{check:1}}

      ### Prepositions, articles, and bulleted lists

      **Parallel prepositions and articles** follow an "all-or-once" rule: either place the preposition (*in, on, to, for*) or article (*a, an, the*) before **every** item in a series, or place it **once** before the very first item—never on two items and missing on the third. In **bulleted workplace lists**, every bullet after an opening stem must begin in the same grammatical form so readers can scan tasks effortlessly.

      | Pattern | Wrong | Right |
      |---|---|---|
      | **Prepositions in a series** | Shifts run **in** the morning, **in** the afternoon, and the evening. | Shifts run **in** the morning, **in** the afternoon, and **in** the evening. *(or: in the morning, afternoon, and evening.)* |
      | **Articles in a series** | Pack **a** vest, **a** flashlight, and clipboard. | Pack **a** vest, **a** flashlight, and **a** clipboard. *(or: a vest, flashlight, and clipboard.)* |
      | **Bulleted list** (all bullets match) | Closing staff must: <br>• **Lock** the side gate <br>• **Sweeping** the lobby <br>• **You set** the alarm | Closing staff must: <br>• **Lock** the side gate <br>• **Sweep** the lobby <br>• **Set** the alarm |

      {{check:5}}

      ## Back to the break room scene

      Return to the opening sentences about the break room and fix both the dangling modifier and the broken list.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sModDangle,
        hint: 'Ask who was driving—put that person right after the comma.',
        stem: 'Which sentence is correct?',
        choices: ['Driving to the job site, the truck got a flat tire.', 'Driving to the job site, Marta got a flat tire.', 'Driving to the job site, a flat tire slowed Marta down.', 'Driving to the job site, the tire went flat on Marta\'s truck.'],
        answer: 1,
        coach: ['Can a truck drive itself to the job site?', null, 'That says *a flat tire* was driving to the job site.', 'That says *the tire* was driving.'],
        why: ['This says the truck was driving.', 'Correct. Marta was driving, and she comes right after the comma.', 'This says the flat tire was driving.', 'This says the tire was driving.'],
        explain: 'The phrase *Driving to the job site* must be followed by the person who was driving: **Marta**. Choice A is tempting because a truck does go to the job site, but a truck doesn\'t drive itself. A person does.'
      },
      {
        type: 'dropdown', skill: sModParallel,
        hint: 'Match *count..., process..., and [plain verb]*, and match *in the morning and [in the evening]*.',
        stem: 'Choose the option that keeps each list or pair parallel.\n\nNew cashiers will learn how to count a drawer, process returns, and [[0]]. Training is offered both in the morning and [[1]].',
        blanks: [
          { options: ['handling gift cards', 'handle gift cards', 'gift cards are handled'], answer: 1 },
          { options: ['also the evening', 'in the evening', 'when it is evening'], answer: 1 }
        ],
        explain: 'The list is *count a drawer, process returns,* and ___, so the last item must also be a plain action word: **handle gift cards**. *Handling* breaks the pattern. In the pair *both in the morning and* ___, the second half must match the first: **in the evening**.'
      },
      {
        type: 'mc', skill: sModPlace,
        stimulus: 'Draft sentence: *Our store only sells safety boots on weekends for $45.*',
        hint: 'Ask what *only* is meant to limit here—the verb *sells*, or the price *$45* / *weekends*?',
        stem: 'If the writer means the boots cost $45 (and no more), where does **only** belong?',
        choices: [
          'Our store sells safety boots on weekends for only $45.',
          'Only our store sells safety boots on weekends for $45.',
          'Our store sells only safety boots on weekends for $45.',
          'Our store sells safety boots only on weekends for $45.'
        ],
        answer: 0,
        coach: [null, 'Putting *Only* before *our store* means no other store sells them.', 'Putting *only* before *safety boots* means the store sells nothing else on weekends.', 'Putting *only* before *on weekends* limits the days, not the $45 price.'],
        explain: 'Small limiting words like *only* go directly before what they limit—putting **only** right before **$45** emphasizes the low price.'
      },
      {
        type: 'mc', skill: sModDangle,
        stimulus: 'Revision attempt: *After locking the warehouse gate, the alarm was set by Devon.*',
        hint: 'Check the very first noun after the comma—did *the alarm* lock the warehouse gate?',
        stem: 'A learner wrote this passive sentence to fix a dangling modifier. Why is it **still** wrong?',
        choices: [
          '*The alarm* still sits right after the comma, making it sound as if the alarm locked the gate.',
          'The sentence needs a semicolon instead of a comma.',
          'Adding *by Devon* makes the verb plural.',
          'Opening phrases can never start with *After*.'
        ],
        answer: 0,
        coach: [null, 'An opening phrase followed by a main clause takes a comma, not a semicolon.', '*Was set* is singular; the issue is which noun follows the comma.', '*After locking...* is fine as long as *Devon* follows the comma right away.'],
        explain: 'Even with *by Devon* at the end, **the alarm** sits right after the comma—so the modifier still dangles. Fix: *After locking the warehouse gate, **Devon** set the alarm.*'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_SHIFT_MOD_OPENING, skill: sModParallel,
        reflect: 'How did putting *we* right after the comma and matching *wipe, sweep, check* fix both sentences?',
        hint: 'Put *we* right after *Walking into the break room,* and make the third task match *wipe* and *sweep*.',
        stem: 'Which revision fixes **both** sentences in the opening break room note?',
        choices: [
          'Walking into the break room, the smell of burnt popcorn hit us immediately. Our shift lead asked everyone to wipe tables, sweep crumbs, and check the microwave timer.',
          'Walking into the break room, we immediately noticed the smell of burnt popcorn. Our shift lead asked everyone to wipe tables, sweep crumbs, and checking the microwave timer.',
          'Walking into the break room, we immediately noticed the smell of burnt popcorn. Our shift lead asked everyone to wipe tables, sweep crumbs, and check the microwave timer.',
          'Walking into the break room, burnt popcorn smelled strong to us. Our shift lead asked everyone to wipe tables, sweep crumbs, and check the microwave timer.'
        ],
        answer: 2,
        coach: ['Sentence 1 still puts *the smell* right after *Walking into the break room*.', 'Sentence 2 still has *checking* instead of *check*.', null, 'Sentence 1 says *burnt popcorn* was walking into the break room.'],
        explain: 'Putting **we** right after the comma fixes the dangling modifier, and **check** makes all three verbs (*wipe, sweep, check*) parallel.'
      },
      {
        type: 'mc', skill: sModParallel,
        hint: 'Check the "all-or-once" rule for prepositions and articles across all three items in a series.',
        stem: 'Which sentence keeps prepositions and articles parallel?',
        choices: [
          'Applicants must bring a photo ID, a signed checklist, and reference letter.',
          'Inspections happen on Monday, on Wednesday, and Friday afternoon.',
          'Technicians work in the lab, in the field, and in the repair bay.',
          'Please deliver the forms to the front desk, the billing office, or to Room 8.'
        ],
        answer: 2,
        coach: [
          'It uses *a* before the first two items (*a photo ID, a signed checklist*) and drops *a* before *reference letter*.',
          'It repeats *on* before Monday and Wednesday, then drops *on* before Friday.',
          null,
          'It puts *to* before the first and third items while dropping *to* before *the billing office*.'
        ],
        why: [
          'Missing *a* before *reference letter* breaks the pattern started by *a photo ID, a signed checklist*.',
          'Missing *on* before *Friday* breaks the pattern started by *on Monday, on Wednesday*.',
          'Correct. Repeating *in* before every item keeps all three phrases parallel.',
          'Missing *to* before *the billing office* breaks the parallel prepositions.'
        ],
        explain: 'Either repeat the preposition/article before **every** item or state it **once** before the first item. Choice C cleanly repeats **in** before all three phrases.'
      }
    ],
    keyPoints: [
      'Put describing words and phrases right next to what they describe.',
      'An opening phrase describes the first noun after the comma, so that noun must be the doer.',
      'Put *only, almost, just,* and *nearly* right before the word they limit.',
      'Items in a list or pair must use the same form.',
      'With *not only... but also* and *either... or*, match what follows each half.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sModParallel, followUp: true,
        stem: 'Choose the best option for each menu in this job posting.\n\n**Job posting** · Pinecrest Senior Living · Evening Dining Aide\n\nDining aides set tables, serve meals, and [[0]] after each shift. After reviewing your application, [[1]] within one week. The job offers not only competitive pay [[2]].',
        blanks: [
          { options: ['they clean the dining room', 'clean the dining room', 'cleaning the dining room'], answer: 1 },
          { options: ['you will be contacted by our manager', 'our manager will contact you', 'a phone call will be made to you'], answer: 1 },
          { options: ['but also free meals on every shift', 'but also you get free meals on every shift', 'but also eating free on every shift'], answer: 0 }
        ],
        explain: '**Menu 1:** the list is *set tables, serve meals,* and ___, so the last item must be a plain action word too: **clean the dining room**. **Menu 2:** who reviews the application? The manager, so the manager must come right after the comma: **our manager will contact you**. The first choice is tempting because it mentions the manager, but *you* comes right after the comma, which says you reviewed your own application. **Menu 3:** *not only competitive pay* is followed by a noun phrase, so *but also* must be too: **free meals on every shift**.'
      },
      {
        type: 'mc', stimulus: D_VOLUNTEER, skill: sModParallel,
        stem: 'Which correction should be made to sentence 1?',
        choices: ['Change *sort* to *sorting*.', 'Add *they* before *pack*.', 'Change *and they greet* to *and greet*.', 'Change *pack* to *are packing*.'],
        answer: 2,
        coach: ['Changing *sort* to *sorting* breaks it away from *pack* and *they greet*.', 'Adding *they* before *pack* still leaves *sort* without *they*.', null, '*Are packing* breaks away from *sort* and *greet*.'],
        why: ['This breaks the pattern in a new way.', 'Adding *they* everywhere would be wordy, and it still leaves *sort* without one.', 'Correct. Now all three items are plain action words: *sort, pack, greet*.', 'This breaks the pattern in a new way.'],
        explain: 'The list should read *sort donations, pack boxes, and greet families*. The extra *they* in the last item breaks the pattern. Choice B tries to make the items match by adding *they*, but it only fixes one item and makes the sentence wordy.'
      },
      {
        type: 'mc', stimulus: D_VOLUNTEER, skill: sModDangle, followUp: true,
        stem: 'Which revision of sentence 2 is correct?',
        choices: ['Arriving at 6 a.m. every Saturday, the loading dock is opened by Ray Okafor and his team.', 'Arriving at 6 a.m. every Saturday, Ray Okafor opens the loading dock.', 'The loading dock, arriving at 6 a.m. every Saturday, is opened by Ray Okafor.', 'Arriving at 6 a.m., every Saturday the loading dock is opened by Ray Okafor.'],
        answer: 1,
        coach: ['Check who follows the comma: *the loading dock* can\'t arrive at 6 a.m.', null, 'That puts *arriving at 6 a.m.* right next to *The loading dock*.', '*Every Saturday the loading dock* still has the dock arriving at 6 a.m.'],
        why: ['*The loading dock* still comes right after the comma, so the dock is still "arriving."', 'Correct. Ray is the one arriving, and he comes right after the comma.', 'This places the phrase right after *loading dock*, which makes it worse.', '*Every Saturday the loading dock* still follows the phrase.'],
        explain: 'Who arrives at 6 a.m.? **Ray Okafor**. He must come right after the opening phrase. Choice A is the trap: adding *and his team* makes it longer and more detailed, but the loading dock is still the first noun after the comma.'
      },
      {
        type: 'mc', stimulus: D_VOLUNTEER, skill: sModPlace, followUp: true,
        stem: 'Which revision of sentence 3 is correct?',
        choices: ['Almost Ray has worked here for twelve years.', 'Ray has worked almost here for twelve years.', 'Ray has worked here almost, for twelve years.', 'Ray has worked here for almost twelve years.'],
        answer: 3,
        coach: ['*Almost Ray* suggests he isn\'t quite Ray.', '*Almost here* makes it sound like he almost arrived here.', 'The comma breaks the phrase oddly and *almost* is still outside *twelve years*.', null],
        why: ['*Almost* now seems to limit *Ray*.', '*Almost here* makes no sense.', 'The comma breaks the sentence, and *almost* is still in the wrong place.', 'Correct. *Almost* limits *twelve years*.'],
        explain: 'The newsletter means Ray has worked there for a little less than twelve years, so *almost* goes right before **twelve years**. In the original, *has almost worked* suggests he nearly worked but didn\'t, which makes no sense. Choice C is tempting because it moves *almost* closer to the time, but the comma creates a new error.'
      },
      {
        type: 'mc', skill: sModParallel,
        stem: 'Which sentence has correct parallel structure?',
        choices: ['The landlord promised to fix the sink, paint the hallway, and replace the locks.', 'The landlord promised to fix the sink, paint the hallway, and replacing the locks.', 'The landlord promised to fix the sink, to paint the hallway, and that he would replace the locks.', 'The landlord promised fixing the sink, to paint the hallway, and replace the locks.'],
        answer: 0,
        coach: [null, '*Replacing* switches to *-ing* after *fix* and *paint*.', '*That he would replace* switches to a whole clause.', 'That mixes *-ing*, *to + verb*, and plain *replace*.'],
        why: ['Correct. *Fix, paint, replace*: all three match.', '*Replacing* breaks the pattern.', '*That he would replace* breaks the pattern.', 'The three items use three different forms.'],
        explain: 'In choice A, all three items follow *to* in the same form: *(to) fix, paint, replace*. Choice C is tempting because it repeats *to* for the first two items, which is fine, but the third item switches to *that he would replace*.'
      },
      {
        type: 'multi', skill: sModDangle,
        stem: 'Select **all** the sentences that contain a dangling or misplaced modifier.',
        choices: ['Hoping for a raise, the review made Kim nervous.', 'Nervous about her review, Kim practiced her answers.', 'The mechanic fixed the car for the customer with a new battery.', 'Covered in mud, the dog was washed by its owner.', 'After locking the doors, the alarm was set.'],
        answer: [0, 2, 4],
        explain: 'A dangles: the *review* is not hoping for a raise; Kim is. C is misplaced: it sounds like the *customer* has a new battery. E dangles: the *alarm* did not lock the doors. B is correct because Kim is the one who is nervous. D is correct because the dog is the one covered in mud.'
      },
      {
        type: 'dropdown', skill: sModDangle,
        stem: 'Choose the best option for each menu in this notice.\n\n[[0]], please return it to the front desk. Lost items are kept for 30 days and then [[1]].',
        blanks: [
          { options: ['If you find a wallet or phone in the lobby', 'Found in the lobby', 'A wallet or phone found in the lobby'], answer: 0 },
          { options: ['donating to charity', 'donated to charity', 'they donate them to charity'], answer: 1 }
        ],
        explain: '**Menu 1:** *Found in the lobby, please return it* never says what was found or who found it. *If you find a wallet or phone in the lobby* gives the sentence a clear doer (*you*) and a clear thing (*it*). **Menu 2:** the pair is *kept for 30 days and then* ___, so the second item must match *kept*: **donated to charity**.'
      },
      {
        type: 'mc', skill: sModParallel,
        hint: 'Follow the "all-or-once" rule: either repeat the preposition or article before every item, or place it once before the first.',
        stem: 'Which sentence follows the parallel rule for prepositions and articles?',
        choices: [
          'The mechanic packed a wrench, a flashlight, and diagnostic scanner.',
          'Drivers check tire pressure before dawn, at noon, and after the final route.',
          'Training workshops are held on Tuesdays, on Thursdays, and Saturday mornings.',
          'New hires tour the kitchen, the cold storage room, and loading dock.'
        ],
        answer: 1,
        coach: [
          'It puts *a* before the first two items and drops *a* before *diagnostic scanner*.',
          null,
          'It uses *on* before Tuesdays and Thursdays but drops *on* before Saturday mornings.',
          'It puts *the* before the first two nouns and drops *the* before *loading dock*.'
        ],
        why: [
          'Breaks article parallelism by omitting *a* before the last item.',
          'Correct. Every time phrase begins consistently with its preposition (*before, at, after*).',
          'Breaks preposition parallelism by omitting *on* before *Saturday mornings*.',
          'Breaks article parallelism by omitting *the* before *loading dock*.'
        ],
        explain: 'In choice B, each time item takes a clean preposition (**before** dawn, **at** noon, **after** the final route). Choices A, C, and D use an article or preposition on two items and drop it on the third.'
      },
      {
        type: 'mc', skill: sModParallel,
        stimulus: 'Handbook checklist:\n\nBefore leaving the lab, every technician must:\n- Rinse all glass beakers\n- Turn off the drying ovens\n- **Logging the final shelf temperature**',
        hint: 'Match the bold bullet to the base-verb commands *Rinse...* and *Turn off...*.',
        stem: 'Which revision makes the bulleted list parallel?',
        choices: [
          'To log the final shelf temperature',
          'The final shelf temperature should be logged',
          'Log the final shelf temperature',
          'Must log the final shelf temperature'
        ],
        answer: 2,
        coach: [
          'The first two bullets are plain base verbs (*Rinse*, *Turn off*), not *To + verb*.',
          'Switching to a full passive sentence breaks the command pattern.',
          null,
          '*Must* is already in the lead-in line (*every technician must:*), so repeating *Must* makes the bullet redundant and uneven.'
        ],
        why: [
          '*To log* does not match *Rinse* and *Turn off*.',
          'Passive phrasing breaks the bulleted command list.',
          'Correct. *Log* matches *Rinse* and *Turn off* as base verbs.',
          '*Must* repeats the stem and breaks alignment with the other bullets.'
        ],
        explain: 'Because the first two bullets start with plain base verbs (**Rinse**, **Turn off**), the third bullet must also start with a base verb: **Log the final shelf temperature**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sModPlace,
        stimulus: 'Sentence: "The supervisor emailed the safety checklist to new drivers printed on bright yellow paper."',
        hint: 'Ask what is printed on bright yellow paper—the checklist or the drivers?',
        stem: 'Which revision fixes the misplaced modifier?',
        choices: [
          'The supervisor emailed the safety checklist printed on bright yellow paper to new drivers.',
          'Printed on bright yellow paper, the supervisor emailed the safety checklist to new drivers.',
          'The supervisor emailed to new drivers the safety checklist who were printed on bright yellow paper.',
          'The supervisor printed on bright yellow paper emailed the safety checklist to new drivers.'
        ],
        answer: 0,
        coach: [null, 'Putting the phrase before *the supervisor* makes it sound as if the supervisor is printed on yellow paper.', 'Using *who were printed* attaches the paper to the drivers.', 'That says the supervisor is printed on yellow paper.'],
        explain: 'Moving *printed on bright yellow paper* directly beside **the safety checklist** clears up what is yellow.'
      },
      {
        type: 'mc', skill: sModPlace,
        stimulus: 'Sentence: "Maya nearly saved $300 by cooking dinner at home all month."',
        hint: 'Did Maya almost save (save $0), or save almost $300?',
        stem: 'Which revision places *nearly* so the sentence means she saved just under $300?',
        choices: [
          'Nearly Maya saved $300 by cooking dinner at home all month.',
          'Maya saved nearly $300 by cooking dinner at home all month.',
          'Maya saved $300 nearly by cooking dinner at home all month.',
          'Maya saved $300 by cooking nearly dinner at home all month.'
        ],
        answer: 1,
        coach: ['*Nearly Maya* sounds nonsensical.', null, 'Moving *nearly* after *$300* makes it modify *by cooking*.', '*Nearly dinner* makes it sound like the food wasn\'t quite dinner.'],
        explain: 'Placing **nearly** directly before **$300** limits the dollar amount accurately.'
      },
      {
        type: 'mc', skill: sModDangle,
        stimulus: 'Sentence: "Running late for the morning shift, the bus pulled away just as Devon reached the corner."',
        hint: 'Who was running late—the bus or Devon?',
        stem: 'Which revision fixes the dangling modifier?',
        choices: [
          'Running late for the morning shift, Devon watched the bus pull away just as he reached the corner.',
          'Running late for the morning shift, the corner was reached by Devon after the bus pulled away.',
          'The bus, running late for the morning shift, pulled away just as Devon reached the corner.',
          'Running late for the morning shift, the bus had just pulled away from the corner.'
        ],
        answer: 0,
        coach: [null, '*The corner* wasn\'t running late for a shift.', 'Devon was running late for the shift, not the bus.', '*The bus* still follows the comma, so the modifier still dangles.'],
        explain: 'Putting **Devon** immediately after the comma matches the opening phrase to the person running late.'
      },
      {
        type: 'mc', skill: sModDangle,
        stimulus: 'Sentence: "To qualify for the tuition discount, your employee badge must be scanned at registration."',
        hint: 'Ask who qualifies for the discount—*your employee badge* or *you*?',
        stem: 'Which revision corrects this dangling modifier?',
        choices: [
          'To qualify for the tuition discount, you must scan your employee badge at registration.',
          'To qualify for the tuition discount, registration requires your employee badge to be scanned.',
          'To qualify for the tuition discount, the scanner must read your employee badge.',
          'Qualified for the tuition discount, your employee badge must be scanned.'
        ],
        answer: 0,
        coach: [null, '*Registration* does not qualify for a discount.', '*The scanner* does not qualify for a discount.', '*Your employee badge* still sits right after the comma.'],
        explain: 'Putting **you** directly after the comma fixes the dangling opener clearly.'
      },
      {
        type: 'mc', skill: sModParallel,
        stimulus: 'Job ad: "Applicants should be detail-oriented, reliable, and able to work flexible hours." vs. "Applicants should be detail-oriented, reliable, and have the ability of working flexible hours."',
        hint: 'Match the three describing phrases after *should be*.',
        stem: 'Which revision of *"The clinic is clean, quiet, and it has helpful nurses"* is parallel?',
        choices: [
          'The clinic is clean, quiet, and welcoming.',
          'The clinic is clean, quiet, and has nurses who help.',
          'The clinic is clean, being quiet, and helpful.',
          'The clinic is clean, quiet, and they are helpful.'
        ],
        answer: 0,
        coach: [null, '*Has nurses who help* switches from adjectives to a verb phrase.', '*Being quiet* breaks the adjective pattern.', '*They are helpful* introduces a full clause.'],
        explain: '**Clean, quiet, and welcoming** uses three matching adjectives.'
      },
      {
        type: 'dropdown', skill: sModParallel,
        stem: 'Choose the parallel option for each menu.\n\nBefore locking up, cashiers must balance the drawer, [[0]], and set the alarm. The new break room is both brighter and [[1]].',
        blanks: [
          { options: ['locking the safe', 'lock the safe', 'the safe is locked'], answer: 1 },
          { options: ['more spacious', 'it has more space', 'having space'], answer: 0 }
        ],
        explain: 'Menu 1 matches *balance...* and *set...* with **lock the safe**. Menu 2 matches the adjective *brighter* with **more spacious**.'
      },
      {
        type: 'mc', skill: sModParallel,
        stimulus: 'Sentence: "Applicants may submit forms at the main desk, in the drop box, or ___."',
        hint: 'Match the first two prepositional phrases (*at the main desk, in the drop box*) with a parallel prepositional phrase.',
        stem: 'Which phrase completes the series with parallel structure?',
        choices: [
          'by email',
          'emailing our clerk',
          'they can email us',
          'an email works too'
        ],
        answer: 0,
        coach: [
          null,
          '*Emailing* switches from a prepositional phrase (*at..., in...*) to an *-ing* phrase.',
          'Adding a full clause (*they can email*) breaks the series pattern.',
          'Adding a complete clause breaks the parallel series.'
        ],
        explain: '**By email** is a prepositional phrase matching *at the main desk* and *in the drop box*.'
      },
      {
        type: 'mc', skill: sModParallel,
        stimulus: 'Closing checklist:\n\nAt the end of each shift, drivers are responsible for:\n- Sweeping the cab floor\n- Refilling the windshield fluid\n- **Check the rear brake lights**',
        hint: 'Match the bold bullet to *-ing* phrases (*Sweeping..., Refilling...*).',
        stem: 'Which revision makes the bulleted list parallel?',
        choices: [
          'To check the rear brake lights',
          'Checking the rear brake lights',
          'Rear brake lights must be checked',
          'The driver checks the rear brake lights'
        ],
        answer: 1,
        coach: [
          '*To check* does not match the *-ing* forms *Sweeping* and *Refilling*.',
          null,
          'Passive phrasing breaks the *-ing* pattern after *responsible for:*.',
          'A full sentence breaks the parallel *-ing* list.'
        ],
        explain: 'The opening preposition *for:* sets up *-ing* phrases (**Sweeping**, **Refilling**), so the third bullet must be **Checking the rear brake lights**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 6: Transitions and Combining Sentences
     ====================================================================== */
  const P_SHIFT_TRANS_OPENING = `The clinic added Saturday morning hours in March. ___, wait times on Monday mornings fell by 35 percent.`;
  const sTrJob = 'Choose transitions that fit meaning';
  const sTrPunct = 'Punctuate transitions correctly';
  const sTrCombine = 'Combine sentences clearly without wordiness';
  L({
    id: 'r-transitions', guided: true,
    examples: {
      [sTrJob]: 'Transitions by job',
      [sTrPunct]: 'Punctuating transitions',
      [sTrCombine]: 'Combining sentences'
    },
    objectives: ['Choose a transition that matches the relationship between two ideas', 'Punctuate transitions such as *however* and *therefore*', 'Combine short, choppy sentences without losing meaning or adding extra words'],
    body: `
      **Quick check** · Which transition signals a **result** rather than a contrast: *"therefore"* or *"nevertheless"*?

      :::solution Check your answer
      **Therefore.** *Therefore* introduces a logical consequence, while *nevertheless* signals a contrast ("even so").
      :::

      **Transitions** are signpost words like *however, for example,* and *as a result*. They tell the reader how one idea connects to the next. Pick the wrong one and the logic falls apart: "The store was busy. Therefore, we closed early" says something very different from "The store was busy. However, we closed early." The GED asks you to choose the transition that fits, and to combine choppy sentences into smoother ones.

      Read these two sentences and pick a transition that matches the relationship between Saturday hours and shorter Monday waits:

      > ${P_SHIFT_TRANS_OPENING}

      :::solution Check your prediction
      Opening on Saturdays *caused* Monday waits to drop, so the relationship is **result** (*As a result* or *Consequently*). You'll check how to combine and punctuate a similar link at the end of the lesson.
      :::

      If you watch the video, listen for how reading the sentence *before* a blank prevents wrong transition guesses.

      {{video}}

      ## Transitions by job

      **Transitions** are linking words and phrases grouped by the logical job they perform—adding a point, contrasting, showing a result, giving an example, ordering steps, or summing up. Matching the job to the relationship between the two sentences keeps you from choosing a formal-sounding word (*however*) when the ideas point in the same direction.

      Why cover the answer choices and name the relationship first? Because *however*, *therefore*, and *furthermore* all sound equally professional—only the logic between sentence 1 and sentence 2 tells you which group fits.

      | Job | Transitions | Example |
      |---|---|---|
      | Add a similar idea | *also, in addition, furthermore, moreover, similarly* | The van is new. **In addition**, it gets better mileage. |
      | Show a contrast | *however, but, on the other hand, nevertheless, instead, in contrast* | The van is new. **However**, it is too small for our deliveries. |
      | Show a result | *therefore, as a result, so, consequently, for this reason* | The van broke down. **As a result**, two deliveries were late. |
      | Give an example | *for example, for instance, such as* | Some routes are long. **For example**, Route 7 takes four hours. |
      | Show time or order | *first, next, then, meanwhile, finally* | **First**, check the oil. **Next**, check the tires. |
      | Sum up | *in conclusion, overall, in short* | **Overall**, the new van has saved us money. |

      > [!key] The rule in one sentence
      > Choose the transition whose job matches the relationship between the two ideas: same direction, opposite direction, result, example, or time.

      :::steps Choosing a transition on test day
      1. **Cover the transition.** Ignore the menu for a moment.
      2. **Read the sentence before and the sentence after.**
      3. **Name the relationship.** Does the second idea add, contrast, result, give an example, or come next in time?
      4. **Pick a word from that group** in the table above.
      5. **Check the punctuation** around it (see the next section).
      :::

      :::example Same sentence, two transitions
      > The new software saves time. ___, it costs less than the old system.

      The second sentence adds another **good** point about the software, so the relationship is *addition*: **In addition** or **Also**.

      > The new software saves time. ___, many workers find it confusing.

      Now the second sentence is a **downside**, the opposite direction. The relationship is *contrast*: **However** or **On the other hand**. *Therefore* would be wrong in both, because neither second sentence is a result of the first.
      :::

      {{check:0}}

      ## Punctuating transitions

      **Transition punctuation** refers to the rule that conjunctive adverbs—such as *however, therefore, consequently,* and *in addition*—require a period or semicolon before them when joining two complete sentences, followed by a comma. Learning this punctuation prevents you from creating comma splices with formal words that are *not* FANBOYS.

      Why is *"The store closed early, therefore, we lost sales"* wrong even with two commas? Because *therefore* is an adverb, not a FANBOYS word—only a period or semicolon has the strength to separate two complete thoughts before *therefore*.

      | Wrong | Right |
      |---|---|
      | The store closed early, therefore, we lost sales. | The store closed early; therefore, we lost sales. |
      | The store closed early, therefore, we lost sales. | The store closed early. Therefore, we lost sales. |
      | The manager however disagreed. | The manager, however, disagreed. |

      > [!key] The rule in one sentence
      > Between two complete sentences, put a period or semicolon *before* a transition like *however* and a comma *after* it.

      {{check:2}}

      ### Where did this go off track?

      {{check:3}}

      ## Combining sentences

      **Sentence combining** merges short, choppy sentences into one clear sentence using joining words, linking words, or describing phrases while preserving every fact and eliminating repeats. Clean combining helps both on GED language drop-downs and when polishing your own Extended Response paragraphs.

      Why watch out for redundant pairs like *"final outcome"* or *"past history"*? Test writers often build one grammatically correct choice that stays wordy—choosing the shortest complete, accurate option saves both words and clarity.

      | Method | Choppy | Combined |
      |---|---|---|
      | Joining word | The lot was full. I parked on the street. | The lot was full, so I parked on the street. |
      | Linking word | The office is closed. The phones still work. | Although the office is closed, the phones still work. |
      | Describing phrase | Mr. Lane is our new supervisor. He starts Monday. | Mr. Lane, our new supervisor, starts Monday. |
      | Cut the repeats | The meeting is Tuesday. The meeting is in Room 4. | The meeting is Tuesday in Room 4. |

      Watch for **wordiness**: phrases that say the same thing twice, such as *final outcome*, *free gift*, *join together*, and *past history*. The best answer is usually the shortest one that keeps the meaning.

      :::example Choosing the best combination
      > The library will close for two weeks. It is getting new carpet. Patrons can use the Elm Street branch.

      **What are the links?** The carpet is the *reason* for the closing, and using the other branch is the *result*.

      **Good:** *The library will close for two weeks to get new carpet, so patrons can use the Elm Street branch.* All three facts stay, the logic is right, and nothing repeats.

      **Not good:** *Because patrons can use the Elm Street branch, the library will close for two weeks.* The grammar is fine, but the logic is backward.
      :::

      > [!warn] Common traps on transition questions
      > - **A word from the wrong group.** *Therefore* and *however* both sound formal, but one shows a result and the other a contrast.
      > - **The right word, the wrong punctuation.** "..., however, ..." between two sentences is a comma splice.
      > - **A combination that flips the logic.** Check that causes come before effects and that *although* really introduces a contrast.
      > - **Wordy choices.** Repeating a word or idea is never the best answer.

      > [!strategy] Read two sentences, not one
      > A transition menu at the start of a sentence can only be answered by reading the sentence **before** it. Train yourself to always back up one sentence.

      {{check:1}}

      ### Subordination for emphasis and fixing stringy sentences

      **Coordination** joins two equally important clauses with a comma plus a FANBOYS word (*and, but, so*), whereas **subordination** places the less important background fact in a dependent clause (*although, because, while, since*) so the main clause carries the emphasis. Using subordination also cures **stringy sentences**—long chains linked by *and... and...* where every detail gets equal, flat weight.

      | Weak (flat coordination or stringy) | Stronger revision | Why it improves |
      |---|---|---|
      | The printer is ten years old, **and** it still prints clean receipts. | **Although the printer is ten years old,** it still prints clean receipts. | Subordinating the printer's age puts focus on its reliable output. |
      | We opened late, **and** the snow stopped at noon, **and** we served sixty guests, **and** we stayed open until nine. | **Although we opened late,** the snow stopped at noon, allowing us to serve sixty guests before closing at nine. | Cuts the *and... and...* chain and highlights the afternoon turnaround. |

      {{check:5}}

      {{check:6}}

      ## Back to the Saturday clinic hours

      Return to the opening sentences about Saturday hours and choose the option that connects both ideas accurately and punctuates them cleanly.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sTrJob,
        hint: 'Compare the two sentences: daily jams vs. zero jams in three months.',
        stem: 'Choose the transition that best connects these sentences.\n\n*Our old copier jammed almost every day. ___, the new one has not jammed once in three months.*',
        choices: ['As a result', 'In contrast', 'For example', 'Similarly'],
        answer: 1,
        coach: ['Did the old copier jamming *cause* the new one never to jam, or are the two copiers being contrasted?', null, 'Is the new copier\'s reliability an example of jamming every day?', '*Similarly* means "in the same way," yet these two results are opposites.'],
        why: ['The new copier working well is not caused by the old one jamming.', 'Correct. The two sentences describe opposite experiences.', 'The second sentence is not an example of the first.', '*Similarly* signals a likeness, but these are opposites.'],
        explain: 'The old copier jammed constantly; the new one never does. That is a **contrast**, so *In contrast* fits. *As a result* is tempting because buying a new copier may have been a result of the jams, but the sentence is not about buying it. It compares how the two copiers work.'
      },
      {
        type: 'mc', skill: sTrCombine,
        hint: 'Keep all three facts without repeating *she* or *who will process*.',
        stem: 'Which choice best combines these sentences?\n\n*Dana Brooks is our new payroll clerk. She will process all time cards. She starts on Monday.*',
        choices: ['Dana Brooks, our new payroll clerk, starts on Monday and will process all time cards.', 'Dana Brooks is our new payroll clerk, and she will process all time cards, and she starts on Monday.', 'Dana Brooks is our new payroll clerk, she will process all time cards starting on Monday.', 'Starting on Monday, Dana Brooks is our new payroll clerk who will process the time cards that she processes.'],
        answer: 0,
        coach: [null, 'Stringing three clauses together with *and... and* stays choppy.', 'Joining two complete sentences with only a comma creates a comma splice.', '*Process the time cards that she processes* repeats words needlessly.'],
        why: ['Correct. Every fact is kept, and the describing phrase removes the repeated *she*.', 'This is correct grammar, but the repeated *and she* makes it choppy and wordy.', 'This is a comma splice.', 'This repeats itself and is confusing.'],
        explain: 'Choice A keeps all three facts and uses a describing phrase (*our new payroll clerk*) so nothing repeats. Choice B is the tempting one because its grammar is correct, but stringing ideas together with *and... and* is wordy, which is exactly what combining is supposed to fix.'
      },
      {
        type: 'mc', skill: sTrPunct,
        stimulus: 'Draft: *The elevator inspection ran long ___ the 10:00 a.m. meeting started on time.*',
        hint: 'Look for a punctuation + contrast transition that joins two complete sentences without a comma splice.',
        stem: 'Which option correctly completes and punctuates the sentence?',
        choices: [
          ', however,',
          'however,',
          '; however,',
          '; therefore,'
        ],
        answer: 2,
        coach: ['A comma before *however* between two complete sentences creates a comma splice.', 'No punctuation before *however* creates a run-on.', null, 'Did the inspection running long *cause* the meeting to start on time? Check the contrast.'],
        explain: 'A **semicolon** before *however* and a comma after it separates the two complete thoughts while showing the contrast.'
      },
      {
        type: 'mc', skill: sTrJob,
        stimulus: 'Sentence: *The city widened Maple Street. Furthermore, traffic delays dropped by 20 percent.*',
        hint: 'Ask whether dropping traffic delays is just another similar item, or a *result* of widening the street.',
        stem: 'Why is *Furthermore* a weak transition here?',
        choices: [
          'Dropping traffic delays is a direct *result* of widening the street, so *As a result* or *Consequently* fits better than an addition word.',
          '*Furthermore* can never appear at the beginning of a sentence.',
          'Widening a street always requires a contrast word.',
          '*Furthermore* must never be followed by a comma.'
        ],
        answer: 0,
        coach: [null, '*Furthermore* often opens a sentence when adding a second point.', 'Here the second sentence is a positive result, not a contrast.', 'A comma after *Furthermore* at the start of a sentence is standard.'],
        explain: '*Furthermore* merely adds another parallel point, whereas **As a result** clearly signals cause and effect.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_SHIFT_TRANS_OPENING, skill: sTrPunct,
        reflect: 'How did checking both the cause-and-effect link and semicolon punctuation confirm your answer?',
        hint: 'Choose a result transition punctuated cleanly after a period or semicolon.',
        stem: 'Which option completes the opening clinic update correctly?',
        choices: [
          'The clinic added Saturday morning hours in March, as a result, wait times on Monday mornings fell by 35 percent.',
          'The clinic added Saturday morning hours in March; however, wait times on Monday mornings fell by 35 percent.',
          'The clinic added Saturday morning hours in March. Nevertheless, wait times on Monday mornings fell by 35 percent.',
          'The clinic added Saturday morning hours in March; as a result, wait times on Monday mornings fell by 35 percent.'
        ],
        answer: 3,
        coach: ['A comma before *as a result* between two complete sentences creates a comma splice.', '*However* signals a contrast, not a result.', '*Nevertheless* signals a contrast ("even so"), not a cause-and-effect outcome.', null],
        explain: 'Semicolon + **as a result,** fixes sentence boundaries and matches the cause-and-effect relationship.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stimulus: 'Sentences to combine: *The new scheduling app took two weeks to set up. It now saves managers three hours every week.*',
        hint: 'To spotlight saving three hours every week, put the setup time in an *Although* or *Even though* clause.',
        stem: 'Which combination best emphasizes **the weekly time savings**?',
        choices: [
          'Even though the new scheduling app saves managers three hours every week, it took two weeks to set up.',
          'The new scheduling app took two weeks to set up, and it now saves managers three hours every week.',
          'Even though the new scheduling app took two weeks to set up, it now saves managers three hours every week.',
          'The new scheduling app took two weeks to set up, so it now saves managers three hours every week.'
        ],
        answer: 2,
        coach: [
          'That puts the weekly savings inside *Even though* and leaves the setup time as the main emphasis.',
          'Coordination (*, and*) gives equal weight to both facts rather than emphasizing the savings.',
          null,
          'Taking two weeks to set up did not *cause* the time savings—check the contrast.'
        ],
        why: [
          'Subordinates the wrong idea and emphasizes the two-week setup.',
          'Equal coordination fails to highlight the payoff.',
          'Correct. Subordinating the setup delay keeps the spotlight on saving three hours every week.',
          'Misstates cause and effect (*so*).'
        ],
        explain: 'Subordination lets you tuck a minor drawback into a dependent clause (**Even though the new scheduling app took two weeks to set up**) so the main clause (**it now saves managers three hours every week**) carries the emphasis.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stimulus: 'Draft email: *The front gate sensor broke, and maintenance ordered a part, and security posted a guard at the booth, and deliveries stayed on schedule.*',
        hint: 'Eliminate the three *and* links by combining cause-and-effect cleanly.',
        stem: 'Which revision best combines these ideas without a stringy *and... and...* structure?',
        choices: [
          'When the front gate sensor broke, maintenance ordered a replacement part while security staffed the booth so deliveries stayed on schedule.',
          'The front gate sensor broke, maintenance ordered a part, security posted a guard, deliveries stayed on schedule.',
          'The front gate sensor broke, and maintenance ordered a part, and security posted a guard at the booth, so deliveries stayed on schedule.',
          'Breaking the front gate sensor, maintenance ordered a part and security posted a guard at the booth.'
        ],
        answer: 0,
        coach: [
          null,
          'Commas alone create three comma splices.',
          'Replacing only the last *and* with *so* still leaves a stringy four-clause chain.',
          '*Breaking the front gate sensor, maintenance...* falsely says maintenance broke the sensor and drops the deliveries fact.'
        ],
        why: [
          'Correct. Replaces *and... and...* with clear time and cause links (*When, while, so*).',
          'Creates comma splices.',
          'Still chains four independent clauses together awkwardly.',
          'Creates a dangling/illogical modifier and drops a key detail.'
        ],
        explain: 'Choice A replaces the repetitive *and... and...* chain with **When**, **while**, and **so**, preserving every fact while showing exact logical links.'
      }
    ],
    keyPoints: [
      'Name the relationship first: addition, contrast, result, example, or time. Then pick the transition.',
      'Always read the sentence before a transition menu.',
      'Use a period or semicolon before *however* or *therefore* between two sentences, and a comma after.',
      'A good combination keeps every fact and the right logic.',
      'The shortest correct choice is usually best; cut repeated words and ideas.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sTrJob, followUp: true,
        stem: 'Choose the best option for each menu in this memo.\n\n**Memo** · To: All Hillcrest Bakery staff · From: Joan Pak, Owner · Re: New ovens\n\nOur two new ovens will be installed next week. [[0]], we will close the kitchen on Tuesday and Wednesday. The new ovens use about 30 percent less energy than the old ones. [[1]], they bake more evenly, so we expect fewer burned batches. The installation will be [[2]] the front counter will stay open both days.',
        blanks: [
          { options: ['As a result', 'For example', 'However', 'Similarly'], answer: 0 },
          { options: ['Instead', 'In addition', 'Nevertheless', 'Otherwise'], answer: 1 },
          { options: ['noisy; however,', 'noisy, however,', 'noisy however,'], answer: 0 }
        ],
        explain: '**Menu 1:** closing the kitchen is a **result** of the installation, so *As a result*. **Menu 2:** baking more evenly is another good point, added to the energy savings, so *In addition*. *Nevertheless* is tempting because it sounds formal, but it signals a contrast. **Menu 3:** *The installation will be noisy* and *the front counter will stay open* are two complete sentences joined by *however*, so they need a **semicolon** before it and a comma after it. The two-comma choice is a comma splice.'
      },
      {
        type: 'mc', skill: sTrJob,
        stem: 'Which transition best connects these sentences?\n\n*Tenants may pay rent online or by check. ___, cash payments are no longer accepted at the office.*',
        choices: ['For example', 'Therefore', 'However', 'Similarly'],
        answer: 2,
        coach: ['Is refusing cash an example of paying online or by check?', 'Does allowing online payments cause banning cash, or do the two sentences contrast what is allowed vs. disallowed?', null, '*Similarly* shows likeness rather than an exception.'],
        why: ['Cash is not an example of paying online or by check.', 'No longer taking cash is not a result of allowing online payments.', 'Correct. The first sentence says what is allowed; the second says what is not.', '*Similarly* signals a likeness, but these ideas point in opposite directions.'],
        explain: 'The first sentence lists payment methods that are allowed; the second names one that is **not**. That is a contrast, so *However* fits. *Therefore* is tempting because the two rules seem connected, but nothing in the first sentence *causes* the second.'
      },
      {
        type: 'mc', skill: sTrCombine, followUp: true,
        stem: 'Which choice best combines these sentences?\n\n*The bridge on Route 9 will close for repairs. The repairs will take three weeks. Drivers should use Mill Road.*',
        choices: ['The bridge on Route 9 will close for repairs, the repairs will take three weeks, drivers should use Mill Road.', 'Because drivers should use Mill Road, the bridge on Route 9 will close for three weeks of repairs.', 'The bridge on Route 9 will close for repairs that will take three weeks of repair time, and drivers should use Mill Road.', 'The bridge on Route 9 will close for three weeks of repairs, so drivers should use Mill Road.'],
        answer: 3,
        coach: ['Commas alone between three complete sentences create comma splices.', 'That reverses cause and effect—drivers use Mill Road *because* the bridge closes.', '*Repairs... three weeks of repair time* repeats the same word unnecessarily.', null],
        why: ['Joining three sentences with commas creates comma splices.', 'This flips the cause and the effect.', '*Repairs... repair time* says the same thing twice.', 'Correct. All the facts are kept, the logic is right, and nothing repeats.'],
        explain: 'Choice D keeps every fact, uses *so* to show that using Mill Road is the result of the closing, and cuts the repeated word *repairs*. Choice C is tempting because it is grammatically correct and keeps every fact, but *repairs that will take three weeks of repair time* is wordy.'
      },
      {
        type: 'drag', skill: sTrJob,
        stem: 'Drag each transition to the job it does.',
        items: ['However', 'As a result', 'For instance', 'In addition', 'Nevertheless', 'Therefore', 'For example', 'Furthermore'],
        targets: [{ label: 'Contrast', answer: [0, 4] }, { label: 'Result', answer: [1, 5] }, { label: 'Example', answer: [2, 6] }, { label: 'Addition', answer: [3, 7] }],
        explain: '*However* and *nevertheless* show a **contrast**. *As a result* and *therefore* show a **result**. *For instance* and *for example* introduce an **example**. *In addition* and *furthermore* **add** a similar idea.'
      },
      {
        type: 'mc', skill: sTrPunct, followUp: true,
        stem: 'Which sentence is punctuated correctly?',
        choices: ['The fire drill ran long, consequently, the meeting started late.', 'The fire drill ran long; consequently, the meeting started late.', 'The fire drill ran long consequently, the meeting started late.', 'The fire drill ran long, consequently the meeting started late.'],
        answer: 1,
        coach: ['A comma before *consequently* creates a comma splice.', null, 'Missing punctuation before *consequently* creates a run-on.', 'Missing the semicolon before and comma after *consequently* leaves a comma splice.'],
        why: ['Two complete sentences joined by a comma: a comma splice.', 'Correct. A semicolon before *consequently* and a comma after it.', 'With no punctuation before *consequently*, this is a run-on.', 'Still a comma splice.'],
        explain: '*The fire drill ran long* and *the meeting started late* are both complete sentences. *Consequently* is a transition, not a FANBOYS word, so it needs a **semicolon** (or period) before it and a comma after it. Choice A looks careful with two commas, but it is still a comma splice.'
      },
      {
        type: 'dropdown', skill: sTrJob,
        stem: 'Choose the best transition for each menu in this email.\n\nHi Marcus,\n\nI reviewed the three bids for the parking lot repair. The lowest bid is from Delmar Paving. [[0]], online reviews of that company mention several jobs finished late. Ridge Asphalt costs about $900 more, but every review praises its work. [[1]], I recommend that we hire Ridge Asphalt.',
        blanks: [
          { options: ['However', 'Therefore', 'For example', 'Likewise'], answer: 0 },
          { options: ['In contrast', 'Meanwhile', 'For this reason', 'For instance'], answer: 2 }
        ],
        explain: '**Menu 1:** a low price is good news; late jobs are bad news. That contrast calls for **However**. **Menu 2:** the recommendation is the result of the reasons just given, so **For this reason**. *In contrast* is tempting because the email compares two companies, but this sentence draws a conclusion; it does not set up a difference.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stem: 'Which sentence is the clearest and least wordy?',
        choices: ['The outcome of the vote will be announced at the meeting.', 'The final outcome of the vote will be announced at the meeting.', 'The final end result of the vote will be announced at the meeting.', 'The outcome of the vote that was voted on will be announced at the meeting.'],
        answer: 0,
        coach: [null, 'An *outcome* is already final, so *final outcome* repeats itself.', '*Final end result* stacks three words with the same meaning.', '*Vote that was voted on* repeats the word needlessly.'],
        why: ['Correct. It says everything once.', 'An outcome is already final, so *final* repeats the idea.', '*Final, end,* and *result* all say the same thing.', '*Vote that was voted on* repeats itself.'],
        explain: 'Choice A says everything the others say, with no repeats. Choice B is the most tempting because *final outcome* is a common phrase, but an outcome is already the final result, so *final* adds nothing.'
      },
      {
        type: 'mc', skill: sTrCombine,
        hint: 'Tuck the staff absences into an *Although* clause so quick call answering stays in the main clause.',
        stem: 'Which combination uses subordination to emphasize that **customer calls were answered quickly**?',
        choices: [
          'Two receptionists were out sick on Monday, and customer calls were answered within two rings.',
          'Although two receptionists were out sick on Monday, customer calls were answered within two rings.',
          'Although customer calls were answered within two rings, two receptionists were out sick on Monday.',
          'Because customer calls were answered within two rings, two receptionists were out sick on Monday.'
        ],
        answer: 1,
        coach: [
          'Joining with *, and* gives equal weight rather than spotlighting quick call handling.',
          null,
          'Putting *customer calls were answered* inside *Although* downplays it and emphasizes the absences.',
          'Quick call answering did not cause two staff members to be sick.'
        ],
        why: [
          'Coordination gives both ideas equal weight.',
          'Correct. *Although* puts the absences in the background so fast service takes center stage.',
          'Flips which idea is subordinated.',
          'Reverses logic with *Because*.'
        ],
        explain: 'Putting the staffing obstacle in a dependent **Although** clause makes the main clause—**customer calls were answered within two rings**—stand out clearly.'
      },
      {
        type: 'mc', skill: sTrCombine,
        hint: 'Turn the opening step into a phrase (*After checking...*) and list the three remaining actions cleanly.',
        stem: 'Which revision best fixes this stringy sentence?\n\n*We checked the walk-in cooler, and we tossed expired milk, and we labeled the new trays, and we logged the temperature before 7:00 a.m.*',
        choices: [
          'After checking the walk-in cooler, we tossed expired milk, labeled the new trays, and logged the temperature before 7:00 a.m.',
          'We checked the walk-in cooler, we tossed expired milk, we labeled the new trays, we logged the temperature before 7:00 a.m.',
          'We checked the walk-in cooler, and tossed expired milk, and labeled the new trays, and logged the temperature before 7:00 a.m.',
          'Checking the walk-in cooler, the expired milk was tossed and the trays were labeled before 7:00 a.m.'
        ],
        answer: 0,
        coach: [
          null,
          'Commas alone join four complete sentences into comma splices.',
          'Repeating *and... and... and* keeps the choppy stringy rhythm.',
          'Drops *we*, creating a dangling modifier (*the expired milk* was not checking the cooler), and omits logging the temperature.'
        ],
        why: [
          'Correct. Subordinates the first step (*After checking...*) and combines the rest into one clean parallel series.',
          'Creates comma splices.',
          'Repeats *and* needlessly between every item.',
          'Creates a dangling modifier and omits a required fact.'
        ],
        explain: 'Choice A turns the opening action into a neat **After checking** phrase and combines the remaining actions into one crisp list (**tossed..., labeled..., and logged...**).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sTrJob,
        stimulus: 'Memo: "The Oak Street clinic offers free blood-pressure checks every Tuesday. ___, it provides flu shots without an appointment on Saturdays."',
        hint: 'Decide whether flu shots add a second similar service or contrast with Tuesday checks.',
        stem: 'Which transition fits best?',
        choices: ['In addition', 'However', 'As a result', 'Otherwise'],
        answer: 0,
        coach: [null, 'Flu shots on Saturday add another helpful service rather than contrasting.', 'Offering blood-pressure checks did not *cause* Saturday flu shots.', '*Otherwise* means "if not," which makes no sense here.'],
        explain: 'Adding a second free clinic service calls for an addition transition: **In addition**.'
      },
      {
        type: 'mc', skill: sTrJob,
        stimulus: 'Email: "Several tenants requested covered bike racks near Building B. ___, management will install two sheltered racks by the end of May."',
        hint: 'See the link between tenants requesting racks and management installing them.',
        stem: 'Which transition fits the relationship best?',
        choices: ['Nevertheless', 'Therefore', 'For instance', 'In contrast'],
        answer: 1,
        coach: ['*Nevertheless* shows a contrast ("even so"), yet management agreed to their request.', null, 'Installing the racks is a result of the requests, not an example of a request.', 'There is no contrast between the request and fulfilling it.'],
        explain: 'Installing the racks is the **result** of tenant requests, so **Therefore** fits.'
      },
      {
        type: 'mc', skill: sTrPunct,
        stimulus: 'Sentence: "The morning shipment arrived late ___ the afternoon crew still finished sorting on time."',
        hint: 'Use semicolon + contrast transition + comma between two complete sentences.',
        stem: 'Which choice punctuates and connects the sentence correctly?',
        choices: [
          '; nevertheless,',
          ', nevertheless,',
          'nevertheless,',
          '; therefore,'
        ],
        answer: 0,
        coach: [null, 'A comma before *nevertheless* creates a comma splice.', 'No punctuation before *nevertheless* makes a run-on.', 'Finishing on time despite a late shipment is a contrast, not a *therefore* result.'],
        explain: 'Two complete sentences joined by *nevertheless* need a **semicolon** before it and a **comma** after it.'
      },
      {
        type: 'mc', skill: sTrPunct,
        stimulus: 'Sentence: "The main water valve must be replaced ___ we will shut off building water from 1:00 to 3:00 p.m."',
        hint: 'Check both punctuation and cause-and-effect logic.',
        stem: 'Which option is punctuated and worded correctly?',
        choices: [
          ', therefore,',
          '; therefore,',
          '; however,',
          'therefore,'
        ],
        answer: 1,
        coach: ['A comma alone before *therefore* creates a comma splice.', null, '*However* reverses the cause-and-effect logic.', 'Missing punctuation before *therefore* makes a run-on.'],
        explain: 'A **semicolon** before **therefore,** properly connects two complete thoughts in a cause-and-effect pair.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stimulus: 'Choppy sentences: "Ms. Rivera is our safety officer. She leads Tuesday drills. She also updates the emergency binder."',
        hint: 'Look for the shortest choice that keeps all three facts with no repeated *she* or *safety*.',
        stem: 'Which choice combines these sentences most clearly?',
        choices: [
          'Ms. Rivera, our safety officer, leads Tuesday drills and updates the emergency binder.',
          'Ms. Rivera is our safety officer, and she leads Tuesday drills, and she also updates the emergency binder.',
          'Ms. Rivera, our safety officer, she leads Tuesday drills and updates the emergency binder.',
          'Leading Tuesday drills, the emergency binder is also updated by Ms. Rivera, who is our safety officer.'
        ],
        answer: 0,
        coach: [null, 'Repeating *and she* keeps the sentence wordy.', 'Using both *Ms. Rivera* and *she* as subjects in one clause is a double-subject error.', '*Leading Tuesday drills, the emergency binder...* creates a dangling modifier.'],
        explain: 'Turning *our safety officer* into an appositive phrase lets **Ms. Rivera** take both verbs (*leads... and updates...*) concisely.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stimulus: 'Wordy sentence: "In my personal opinion, the final end result of the survey shows that workers want free coffee."',
        hint: 'Cut redundant phrases (*personal opinion*, *final end result*) while keeping the meaning.',
        stem: 'Which revision removes wordiness cleanly?',
        choices: [
          'The survey results show that workers want free coffee.',
          'In my opinion personally, the end result of the survey shows workers want free coffee.',
          'The final end outcome of the survey shows workers want free coffee.',
          'The survey, which was a survey, shows workers want free coffee.'
        ],
        answer: 0,
        coach: [null, '*In my opinion personally* still repeats the same idea.', '*Final end outcome* stacks three redundant words.', '*Survey, which was a survey* repeats needlessly.'],
        explain: '**The survey results show that workers want free coffee** keeps the exact meaning in less than half the words.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stimulus: 'Facts: "(1) Route 12 crosses a steep hill. (2) Hybrid buses handle Route 12 smoothly without losing speed."',
        hint: 'To highlight how well hybrid buses perform, tuck the steep hill into an *Even though* clause.',
        stem: 'Which revision best uses subordination to emphasize the performance of hybrid buses?',
        choices: [
          'Route 12 crosses a steep hill, and hybrid buses handle it smoothly without losing speed.',
          'Even though hybrid buses handle Route 12 smoothly without losing speed, the route crosses a steep hill.',
          'Even though Route 12 crosses a steep hill, hybrid buses handle it smoothly without losing speed.',
          'Because hybrid buses handle Route 12 smoothly without losing speed, the route crosses a steep hill.'
        ],
        answer: 2,
        coach: [
          'Coordination (*, and*) leaves both statements equally weighted.',
          'Putting bus performance after *Even though* emphasizes the hill instead.',
          null,
          'Buses handling the route smoothly did not *cause* the hill.'
        ],
        explain: 'Subordinating the steep hill with **Even though** focuses the reader on the main point: **hybrid buses handle it smoothly without losing speed**.'
      },
      {
        type: 'mc', skill: sTrCombine,
        stimulus: 'Draft notice: "The heating vent rattled loudly, and tenants called the office, and the technician tightened a loose bracket, and the hallway stayed quiet all night."',
        hint: 'Break the four-part *and* chain into clear cause-and-effect sentences.',
        stem: 'Which revision fixes the stringy sentence cleanly?',
        choices: [
          'When tenants reported a loudly rattling heating vent, the technician tightened a loose bracket, so the hallway stayed quiet all night.',
          'The heating vent rattled loudly, tenants called the office, the technician tightened a bracket, the hallway stayed quiet.',
          'The heating vent rattled loudly, and tenants called the office, and the technician tightened a bracket, so the hallway stayed quiet.',
          'Rattling loudly, the technician tightened a loose bracket for the tenants.'
        ],
        answer: 0,
        coach: [
          null,
          'Joining four independent clauses with commas creates comma splices.',
          'Chaining four clauses with *and/and/so* keeps the stringy rhythm.',
          'Starts with *Rattling loudly* before *the technician*, making it sound as if the technician was rattling.'
        ],
        explain: 'Choice A combines the problem and repair logically (**When..., ... so...**) while keeping every key fact and cutting the stringy *and* chain.'
      }
    ]
  });

  /* ======================================================================
     Lesson 7: Commonly Confused Words
     ====================================================================== */
  const P_USE_OPENING = `**Shift Note** · Midtown Repair Garage

(1) All bay doors must be locked before drivers turn in they're keys. (2) A late lockup can effect morning dispatch times.`;
  const sUseTheir = 'Tell apart their, there, and they\'re';
  const sUsePoss = 'Use contractions and possessives accurately';
  const sUsePairs = 'Choose between commonly confused word pairs';
  L({
    id: 'r-usage', guided: true,
    examples: {
      [sUseTheir]: 'The big three: their, there, they\'re',
      [sUsePoss]: 'Contractions vs. possessives',
      [sUsePairs]: 'Other commonly confused words'
    },
    objectives: ['Tell apart *their, there,* and *they\'re* and other sound-alike words', 'Use *its/it\'s, your/you\'re,* and *whose/who\'s* correctly', 'Choose between pairs like *affect/effect, then/than,* and *accept/except*'],
    body: `
      **Quick check** before we start: read *"Your package is over there."* Do *your* and *there* mean the same thing if you change them to *you're* and *their*?

      :::solution Check your answer
      No. *You're* means *you are* ("you are package" makes no sense), and *their* means "belongs to them" ("over their" leaves no place word). Even when words sound identical out loud, spelling changes the meaning completely.
      :::

      Some words sound alike but mean different things: *their* and *there*, *your* and *you're*, *affect* and *effect*. Spell check won't catch them, because each one is a real word. But a reader will, and so will the GED. Read this quick garage note—can you spot the two sound-alike mix-ups before the end of the lesson?

      > ${P_USE_OPENING}

      :::solution Keep this in mind as we go
      Check **they're** in sentence 1 (are the keys *they are*, or do they belong to the drivers?) and **effect** in sentence 2 (is it a thing, or an action meaning *change*?). We will come back to fix both at the end of the lesson.
      :::

      As you watch, listen for the quick substitution test that tells *they're*, *their*, and *there* apart in seconds.

      {{video}}

      ## The big three: their, there, they're

      *Their*, *there*, and *they're* sound identical in speech, so readers rely on spelling to tell ownership, location, and a contraction apart. Learning one quick test for each keeps you from guessing on workplace forms and RLA drop-downs.

      Why does this trio trip people up? Because all three appear in the same everyday sentences, and spell check accepts every one of them.

      | Word | Meaning | Example |
      |---|---|---|
      | **their** | belongs to them | The drivers left **their** keys at the desk. |
      | **there** | a place, or *there is / there are* | Put the boxes over **there**. **There** are two messages. |
      | **they're** | they are | **They're** coming at noon. |

      :::example Guided test on the big three
      > *(Their / There / They're)* are three boxes left in *(their / there / they're)* truck because *(their / there / they're)* running behind.

      - **Blank 1:** *They are* are three boxes fails, and the boxes don't belong to anyone here, so use **There** (*there are*).
      - **Blank 2:** The truck belongs to them, so use **their**.
      - **Blank 3:** Substitute *they are*: *they are running behind* works, so use **they're**.
      :::

      > [!key] The rule in one sentence
      > If you can say "they are," write *they're*; if something belongs to them, write *their*; otherwise, write *there*.

      {{check:2}}

      ## Contractions vs. possessives

      A **contraction** shortens two words with an apostrophe, while a **possessive pronoun** shows ownership without any apostrophe at all. Telling the two apart prevents one of the most common editing errors in workplace writing.

      Why do writers mix these up? Because regular nouns use *'s* for ownership (*Maria's badge*), so an apostrophe on *it's* or *who's* looks like ownership even when it actually stands for a missing letter.

      | Contraction (letters left out) | Possessive (ownership) | Test |
      |---|---|---|
      | **it's** = it is / it has | **its** = belonging to it | Say "it is." If that works, use *it's*. |
      | **you're** = you are | **your** = belonging to you | Say "you are." |
      | **who's** = who is / who has | **whose** = belonging to whom | Say "who is." |
      | **they're** = they are | **their** = belonging to them | Say "they are." |

      :::example The expand test
      > The store changed (its / it's) hours, and (its / it's) now open until 9 p.m.

      **First blank:** try "The store changed *it is* hours." That makes no sense, so use the possessive: **its** hours.

      **Second blank:** try "*it is* now open until 9 p.m." That works, so use the contraction: **it's** now open.
      :::

      {{check:0}}

      {{check:3}}

      ## Other commonly confused words

      Many other high-frequency pairs sound similar but do completely different grammar jobs—for example, showing an action versus naming a thing, or marking time versus making a comparison. Matching each word to its job lets you choose accurately without memorizing dozens of unrelated sentences.

      Why check the word's job before choosing? Because two words that sound close (*affect/effect*, *then/than*) never fill the same slot in a sentence.

      | Words | How to tell them apart | Example |
      |---|---|---|
      | **to / too / two** | *too* = also or more than enough; *two* = 2 | Send it **to** me. It's **too** late. I need **two** copies. |
      | **then / than** | *then* = time; *than* = comparison | Clock in, **then** check the board. She is faster **than** I am. |
      | **affect / effect** | *affect* is usually a verb (to change); *effect* is usually a noun (a result) | The cuts will **affect** overtime. The cuts had a big **effect**. |
      | **accept / except** | *accept* = take or agree to; *except* = leaving out | We **accept** cards. Everyone **except** Ana got the email. |
      | **lose / loose** | *lose* = misplace or fail to win; *loose* = not tight | Don't **lose** your badge. A bolt is **loose**. |
      | **principal / principle** | *principal* = main, or the head of a school; *principle* = a rule or belief | The **principal** reason is cost. She has strong **principles**. |
      | **advice / advise** | *advice* is a noun; *advise* is a verb | Thanks for the **advice**. I **advise** you to wait. |
      | **passed / past** | *passed* = went by (a verb); *past* = earlier time, or beyond | The truck **passed** us. In the **past**, we closed at 5. |
      | **fewer / less** | *fewer* = items you can count; *less* = an uncountable amount | **Fewer** errors mean **less** wasted time. |
      | **ensure / insure** | *ensure* = make sure or guarantee; *insure* = cover with insurance | Lock Bay 2 to **ensure** safety. We **insure** every van. |
      | **complement / compliment** | *complement* = complete or match well; *compliment* = praise | The chart **complements** the memo. Thanks for the **compliment**. |
      | **cite / site** | *cite* = quote or refer to as proof; *site* = location or webpage | **Cite** Page 4 of the manual. Meet at the north **site**. |
      | **led / lead** | *led* = past tense of *lead*; *lead* = present tense or the metal | Yesterday she **led** the drill. Today I **lead** it. |
      | **were / we're** | *were* = past verb; *we're* = we are | They **were** late. Today **we're** opening early. |

      :::steps Handling a confused-word menu
      1. **Spot the pair.** If the choices sound alike, this is a usage question.
      2. **Expand any apostrophe** (*it's* → *it is*) and read the sentence again.
      3. **Ask what job the word does:** is it a thing (noun) or an action (verb)? That settles *affect/effect* and *advice/advise*.
      4. **Time or comparison?** That settles *then/than*.
      5. **Read the sentence with your choice** to make sure it makes sense.
      :::

      :::example Editing a voicemail transcript
      > Hi, this is Ray from Delgado Plumbing. Your water heater is older then we thought, so it might effect your hot water this week. We can't except the old warranty, but we'll call you tomorrow.

      **"older then"** compares, so it should be **than**. **"effect your hot water"** is an action (to change), so it should be **affect**. **"except the old warranty"** means agree to or take, so it should be **accept**. *Your* and *we'll* are already correct.
      :::

      > [!warn] Common traps on usage questions
      > - **The apostrophe that looks "more correct."** *It's* and *who's* look more complete, but they only mean *it is* and *who is*.
      > - **"Its'" and "your's."** These words don't exist. Neither do *their's* or *her's*.
      > - **Affect and effect.** If *the* or *an* comes right before the word, it's almost always the noun: *effect*.
      > - **Could of.** It is always *could have*.

      > [!strategy] Memory tricks
      > **Affect** is an **a**ction. **Then** tells **t**ime (when); **than** comp**a**res. **Lose** has **lost** an *o*. Your school **principal** is your **pal**, a person. On a drop-down, use these tricks to decide in seconds, and save your time for the reading questions.

      {{check:1}}

      {{check:5}}

      ## Everyday speech vs. standard written English

      **Nonstandard usage** includes casual phrases people say out loud every day—such as *irregardless*, *try and*, or *suppose to*—that are marked incorrect in standard American English on the GED and in formal workplace writing. Knowing which everyday habits fail formal rules keeps you from picking an option only because it sounds conversational.

      Why does *suppose to* sneak past so many writers? When spoken quickly before *to*, the *-d* in *supposed to* and *used to* blends into the *t*, making readers forget to write it.

      | Spoken habit (nonstandard) | Standard English (use on GED) | Why |
      |---|---|---|
      | We will **try and** finish early. | We will **try to** finish early. | Use *try to* before an action verb. |
      | **Irregardless** of the rain, we stayed open. | **Regardless** of the rain, we stayed open. | *Regardless* already means "without regard"; *irregardless* is nonstandard. |
      | You are **suppose to** sign in first. | You are **supposed to** sign in first. | Keep the *-d* on *supposed to* (and *used to*). |
      | Finish the checklist **anyways**. | Finish the checklist **anyway**. | Standard English uses *anyway* without *-s*. |
      | He **could care less** about overtime. | He **couldn't care less** about overtime. | If your care is already at zero, you *couldn't* care less. |

      {{check:6}}

      Now return to the Midtown Repair Garage shift note from the start of the lesson and apply both tests together.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sUsePoss,
        hint: 'Try expanding *it\'s* to *it is*: does "because it is brakes" make sense?',
        stem: 'Choose the word that correctly completes the sentence.\n\n*The delivery van is back in the shop because ___ brakes are making noise again.*',
        choices: ['it\'s', 'its', 'its\'', 'it is'],
        answer: 1,
        coach: ['Expand *it\'s* to *it is*: "because it is brakes" makes no sense.', null, '*Its\'* is not a real English word.', '"Because it is brakes are making noise" does not make sense.'],
        why: ['"Because it is brakes" makes no sense.', 'Correct. The brakes belong to the van, so use the possessive *its*.', '*Its\'* is not a word.', '"Because it is brakes" makes no sense.'],
        explain: 'The brakes belong to the van, so the possessive **its** is right. Expand choice A: "because *it is* brakes are making noise" makes no sense. Choice A is still the most tempting, because the apostrophe looks like it shows ownership. It doesn\'t; in *it\'s*, it only replaces missing letters.'
      },
      {
        type: 'dropdown', skill: sUsePairs,
        hint: 'Ask whether the first blank is an action (verb) and whether the second blank shows ownership.',
        stem: 'Choose the correct word for each menu.\n\nThe new parking rules will [[0]] everyone who drives to work. Please park in [[1]] assigned space starting Monday.',
        blanks: [
          { options: ['affect', 'effect', 'effects'], answer: 0 },
          { options: ['you\'re', 'your\'s', 'your'], answer: 2 }
        ],
        explain: 'The rules will *change* drivers, an action, so the verb **affect** is right. *Effect* is usually a noun ("the rules will have an effect"). In the second sentence, the space belongs to you, so use the possessive **your**. *You\'re* means *you are*, and *your\'s* is not a word.'
      },
      {
        type: 'mc', skill: sUseTheir,
        hint: 'Check each blank: ownership (*their*), place/existence (*there*), or *they are* (*they\'re*).',
        stem: 'Which sentence uses *their*, *there*, and *they\'re* correctly?',
        choices: [
          'Their are four crates stacked near there desk because they\'re loading early.',
          'There are four crates stacked near they\'re desk because their loading early.',
          'There are four crates stacked near their desk because they\'re loading early.',
          'They\'re are four crates stacked near their desk because there loading early.'
        ],
        answer: 2,
        coach: [
          '*Their are* should be *There are*, and *there desk* needs ownership (*their*).',
          '*They\'re desk* ("they are desk") and *their loading* ("belongs to them loading") are swapped.',
          null,
          '*They\'re are* expands to "they are are," and *there loading* lacks a verb (*they\'re*).'
        ],
        explain: '**There** begins *There are*; **their** shows the desk belongs to them; **they\'re** expands to *they are loading early*.'
      },
      {
        type: 'mc', skill: sUsePoss,
        hint: 'Look closely at the word ending in *\'s* after *their*—is that a real possessive pronoun?',
        stem: 'A supervisor wrote this reminder:\n\n*"Every driver must sign out a scanner, because each scanner keeps its battery logs, and supervisors check their\'s at noon."*\n\nWhich mistake needs to be fixed?',
        choices: [
          'Change *its* to *it\'s*.',
          'Change *supervisors* to *supervisor\'s*.',
          'Change *every* to *they\'re*.',
          'Change *their\'s* to *theirs*.'
        ],
        answer: 3,
        coach: [
          '*Its* is already right because the battery logs belong to the scanner (*it is battery logs* fails).',
          '*Supervisors* is a plain plural subject here, so it takes no apostrophe.',
          '*Every* modifies *driver* and has nothing to do with *they are*.',
          null
        ],
        explain: '**Their\'s** is not a word. Possessive pronouns (*its, yours, theirs, ours, whose*) never use an apostrophe, so write **theirs**.'
      },
      {
        type: 'mc', skill: sUsePairs, stimulus: P_USE_OPENING, contextInLesson: true,
        hint: 'In sentence 1, ask if the keys belong to the drivers. In sentence 2, ask if *can ___* needs a verb.',
        stem: 'Which pair of corrections fixes both usage errors in the Midtown Repair Garage shift note?',
        choices: [
          'Sentence 1: change *they\'re* to *their*; Sentence 2: change *effect* to *affect*.',
          'Sentence 1: change *they\'re* to *there*; Sentence 2: change *effect* to *effects*.',
          'Sentence 1: change *turn in* to *turn inn*; Sentence 2: change *can effect* to *can have affect*.',
          'Sentence 1: change *their* to *they\'re*; Sentence 2: leave *effect* unchanged.'
        ],
        answer: 0,
        coach: [
          null,
          '*There keys* points to a place rather than ownership, and *can effects* is not standard grammar.',
          '*Inn* is a hotel, and *have* would still take the noun *effect*, not *affect*.',
          'Sentence 1 currently says *they\'re* ("they are keys"), which is wrong, and *can effect* needs the action verb *affect*.'
        ],
        explain: 'The keys belong to the drivers, so sentence 1 needs **their**. After *can*, the sentence needs an action verb meaning "change," so sentence 2 needs **affect**.'
      },
      {
        type: 'dropdown', skill: sUsePairs,
        hint: 'Check countable items (*fewer*) vs. uncountable amounts (*less*), making sure (*ensure*) vs. policy (*insure*), and matching (*complement*) vs. praise (*compliment*).',
        stem: 'Choose the correct word for each menu in this warehouse email.\n\nUsing barcodes has meant [[0]] shipping mistakes and [[1]] wasted packaging. Please double-check every label to [[2]] accuracy; the color-coded chart will [[3]] our written checklist.',
        blanks: [
          { options: ['less', 'fewer'], answer: 1 },
          { options: ['less', 'fewer'], answer: 0 },
          { options: ['ensure', 'insure'], answer: 0 },
          { options: ['compliment', 'complement'], answer: 1 }
        ],
        explain: '**Menu 1:** *mistakes* can be counted one by one, so **fewer**. **Menu 2:** *packaging* is a bulk amount, not individual items, so **less**. **Menu 3:** to *make sure* of accuracy is **ensure** (*insure* refers to financial insurance). **Menu 4:** to go well with or complete the checklist is **complement** (think *compl**e**te*; *compliment* with an *i* means praise).'
      },
      {
        type: 'mc', skill: sUsePairs,
        hint: 'Check *regardless*, *try to*, *supposed to*, *anyway*, and *couldn\'t care less*.',
        stem: 'Which sentence uses **standard English** with no informal or nonstandard wording?',
        choices: [
          'Irregardless of the traffic detour, the morning shuttle arrived at 7:00 a.m.',
          'Technicians are suppose to lock the chemical cabinet before lunch.',
          'Please try to label every sample bin before the inspector arrives.',
          'Even after the system update, the old badge reader failed anyways.'
        ],
        answer: 2,
        coach: [
          '*Irregardless* is nonstandard; use *Regardless*.',
          '*Suppose to* drops the required *-d*; write *supposed to*.',
          null,
          '*Anyways* is nonstandard; write *anyway* without *-s*.'
        ],
        why: [
          'Nonstandard *irregardless* should be *Regardless*.',
          'Missing *-d*: it must be *supposed to*.',
          'Correct. *Try to label* is standard written English.',
          'Nonstandard *anyways* should be *anyway*.'
        ],
        explain: 'Choice C uses **try to** instead of *try and*. Each wrong choice contains a common nonstandard usage trap: *irregardless*, *suppose to*, and *anyways*.'
      }
    ],
    keyPoints: [
      '*Their* = belongs to them; *there* = a place or *there is*; *they\'re* = they are.',
      'Expand contractions to test them: *it\'s* = it is, *you\'re* = you are, *who\'s* = who is.',
      'Possessive pronouns (*its, your, whose, their*) never take an apostrophe.',
      '*Affect* is usually a verb; *effect* is usually a noun.',
      '*Then* is about time; *than* compares.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sUseTheir, followUp: true,
        stem: 'Choose the correct word for each menu in this letter.\n\n**Letter** · Oak Valley Water Department\n\nDear Customer,\n\nStarting July 1, [[0]] will be a new rate for water use over 5,000 gallons a month. Most households use less [[1]] that amount, so the change will not [[2]] their bills. If you have questions about [[3]] account, call us at 555-0187.',
        blanks: [
          { options: ['their', 'there', 'they\'re'], answer: 1 },
          { options: ['than', 'then', 'that'], answer: 0 },
          { options: ['effect', 'affect', 'effects'], answer: 1 },
          { options: ['you\'re', 'your', 'your\'s'], answer: 1 }
        ],
        explain: '**Menu 1:** *there will be* is the "there is / there are" use, so **there**. **Menu 2:** the sentence compares amounts, so **than**. **Menu 3:** the change will not *change* bills, an action, so the verb **affect**. *Effect* is tempting because it is the more familiar word, but it is usually a noun. **Menu 4:** the account belongs to you, so **your**.'
      },
      {
        type: 'mc', skill: sUsePoss, followUp: true, stimulus: D_LEASE,
        hint: 'Expand *you\'re* to *you are* and see whether it fits before *signed form*.',
        stem: 'Which correction should be made to sentence 2?',
        choices: ['Change *you\'re* to *yours*.', 'Change *you\'re* to *your*.', 'Change *to* to *too*.', 'Change *by* to *buy*.'],
        answer: 1,
        coach: ['*Yours* stands alone without a noun after it ("the form is yours"), not before *signed form*.', null, '*To the office* shows direction, so *to* is already correct.', '*By May 30* sets a deadline ("no later than"), so *by* is correct.'],
        why: ['"Return yours signed form" makes no sense.', 'Correct. The form belongs to you, so use the possessive *your*.', '*To the office* shows direction, so *to* is right.', '*By May 30* means "no later than," so *by* is right.'],
        explain: 'Expand *you\'re*: "Please return *you are* signed form" makes no sense. The form belongs to the reader, so the possessive **your** is right. Choice A is tempting because *yours* is also possessive, but it is used alone ("the form is yours"), not before a noun.'
      },
      {
        type: 'mc', skill: sUsePoss, stimulus: D_LEASE,
        hint: 'Try expanding *who\'s* to *who is* before *leases*.',
        stem: 'Which correction should be made to sentence 3?',
        choices: ['Change *who\'s* to *who*.', 'Change *leases* to *lease\'s*.', 'Change *will receive* to *will recieve*.', 'Change *who\'s* to *whose*.'],
        answer: 3,
        coach: ['"Residents who leases end" leaves *leases* unattached; it needs ownership (*whose*).', '*Leases* is a plain plural noun here, not showing ownership.', '*Receive* is already spelled correctly (*e* before *i* after *c*).', null],
        why: ['"Residents who leases end" makes no sense.', '*Leases* is a plain plural here, so no apostrophe.', '*Receive* is already spelled correctly (*i* before *e* except after *c*).', 'Correct. The leases belong to the residents, so use *whose*.'],
        explain: 'Expand *who\'s*: "Residents *who is* leases end in June" makes no sense. The leases belong to the residents, so use the possessive **whose**. Choice B moves the apostrophe to a new place, but *leases* is just a plural and needs no apostrophe at all.'
      },
      {
        type: 'mc', skill: sUsePairs, followUp: true, stimulus: D_LEASE,
        hint: 'Does *will not ___* need a thing (noun) or an action (verb)?',
        stem: 'Which correction should be made to sentence 4?',
        choices: ['Change *your* to *you\'re*.', 'Change *effect* to *effects*.', 'Change *effect* to *affect*.', 'Change *fees* to *fee\'s*.'],
        answer: 2,
        coach: ['*You\'re* means *you are*; "you are parking fees" fails.', '*Will not effects* is a plural noun after *will not*, where a verb is needed.', null, '*Fees* is a plain plural here and does not own anything.'],
        why: ['The fees belong to the reader, so *your* is correct.', '*Will not effects* is still the wrong word, and it adds an agreement error.', 'Correct. *Affect* is the verb meaning "to change."', '*Fees* is a plain plural, so no apostrophe.'],
        explain: 'After *will not*, the sentence needs an action word: the rent amounts will not *change* your fees. The verb is **affect**. Choice B keeps the wrong word and adds an *-s*, which only makes it worse.'
      },
      {
        type: 'drag', skill: sUsePairs,
        hint: 'Match meaning first: *accept* = receive/agree, *except* = leave out, *lose* = misplace/fail to keep, *loose* = not tight.',
        stem: 'Drag each word into the sentence where it belongs.',
        items: ['accept', 'except', 'lose', 'loose'],
        targets: [
          { label: 'The store will ___ returns without a receipt.', answer: [0] },
          { label: 'Everyone ___ Ana got the email.', answer: [1] },
          { label: 'We might ___ the contract if we miss the deadline.', answer: [2] },
          { label: 'One bolt on the stair railing is ___.', answer: [3] }
        ],
        explain: '*Accept* means to take or agree to (the store will **accept** returns). *Except* means leaving out (everyone **except** Ana). *Lose* means to fail to keep (we might **lose** the contract). *Loose* means not tight (the bolt is **loose**).'
      },
      {
        type: 'mc', skill: sUsePairs,
        hint: 'Check each confused pair: *principal/principle*, *then/than*, *could have*, and *advice/advise*.',
        stem: 'Which sentence is correct?',
        choices: ['The principal reason for the delay was a staffing shortage.', 'The new hire is faster then anyone else on the line.', 'Lena could of finished the order if the part had arrived.', 'Please let me know if you need any advise on the forms.'],
        answer: 0,
        coach: [null, 'Comparing speeds calls for *than*, not the time word *then*.', '*Could of* is a spoken error; the standard form is *could have*.', 'After *any*, the sentence needs a noun (*advice*), not the verb *advise*.'],
        why: ['Correct. *Principal* means "main" here.', 'This is a comparison, so it should be *than*.', 'It should be *could have*.', 'After *any*, a noun is needed: *advice*.'],
        explain: 'In choice A, *principal* means "main," which is correct. Choice D is tempting because *advise* looks and sounds close to *advice*, but *any* must be followed by a noun (a thing), and the noun is **advice**.'
      },
      {
        type: 'mc', skill: sUsePoss,
        hint: 'Expand the first blank to *you are*; check ownership on the second blank.',
        stem: 'Which pair of words correctly completes the sentence?\n\n*If ___ going to the training, bring ___ ID badge.*',
        choices: ['you\'re / your', 'your / you\'re', 'you\'re / you\'re', 'your / your'],
        answer: 0,
        coach: [null, 'Read it with both swapped: "If your going... bring you are ID badge." Neither fits.', 'Check the second blank: "bring *you are* ID badge" does not make sense.', 'Check the first blank: "If your going" needs the contraction *you\'re* (*you are*).'],
        why: ['Correct. "If *you are* going... bring *your* badge."', 'Both are reversed.', 'The second blank needs ownership: "bring *you are* badge" makes no sense.', 'The first blank needs *you are*: "If your going" makes no sense.'],
        explain: 'Expand the first blank: "If **you are** going" works, so use *you\'re*. The second blank shows ownership of the badge, so use **your**. Choice C is tempting if you only check the first blank, but "bring you are ID badge" makes no sense.'
      },
      {
        type: 'mc', skill: sUseTheir,
        hint: 'Test each blank: *they are*, a place, or belonging to them.',
        stem: 'Which sentence uses *their*, *there*, and *they\'re* correctly?',
        choices: [
          'The inspectors left there clipboards over their because they\'re taking lunch.',
          'The inspectors left they\'re clipboards over there because their taking lunch.',
          'The inspectors left their clipboards over there because they\'re taking lunch.',
          'The inspectors left their clipboards over they\'re because there taking lunch.'
        ],
        answer: 2,
        coach: [
          '*There clipboards* lacks ownership (*their*), and *over their* is not a place word (*there*).',
          '"Left *they are* clipboards" and "*their* taking lunch" are both backward.',
          null,
          '*Over they\'re* expands to "over they are," and *there taking* needs *they\'re*.'
        ],
        explain: 'The clipboards belong to the inspectors (**their**), *over* points to a place (**there**), and **they\'re** expands to *they are taking lunch*.'
      },
      {
        type: 'dropdown', skill: sUsePairs,
        stem: 'Choose the correct word for each menu in this safety recap.\n\n**Memo** · Riverbend Construction · Site Update\n\nLast week, Supervisor Carla Gomez [[0]] the safety walkthrough at our River Street [[1]]. During the briefing, she chose to [[2]] Page 4 of the handbook on hard-hat rules. Remember that [[3]] inspecting every scaffold before Friday.',
        blanks: [
          { options: ['lead', 'led'], answer: 1 },
          { options: ['cite', 'site'], answer: 1 },
          { options: ['cite', 'site'], answer: 0 },
          { options: ['were', 'we\'re'], answer: 1 }
        ],
        explain: '**Menu 1:** *Last week* is past tense, so use **led** (*lead* is present tense or the metal). **Menu 2:** a physical location is a **site**. **Menu 3:** quoting or referring to a handbook rule is **cite**. **Menu 4:** expand *we are inspecting* -> **we\'re** (*were* is past tense and would read "were inspecting" without a subject!).'
      },
      {
        type: 'mc', skill: sUsePairs,
        hint: 'Look for standard *regardless*, *try to*, *supposed to*, and *couldn\'t care less*.',
        stem: 'Which sentence uses standard English usage correctly?',
        choices: [
          'He could care less whether the break room gets a second microwave, so he never voted.',
          'Regardless of the rain delay, crews will try to finish paving the north lot today.',
          'Please try and return the signed handbook acknowledgment by Friday at noon.',
          'Drivers are suppose to log fuel mileage even when the route takes under ten miles.'
        ],
        answer: 1,
        coach: [
          'If he had zero interest (*never voted*), he *couldn\'t* care less—saying *could care less* implies he still cares.',
          null,
          'Standard written English uses *try to return*, not *try and return*.',
          '*Suppose to* is missing its *-d*; write *supposed to*.'
        ],
        why: [
          '*Could care less* reverses the intended meaning; standard usage is *couldn\'t care less*.',
          'Correct. *Regardless* and *try to finish* are both standard English.',
          '*Try and* is informal speech; standard writing requires *try to*.',
          'Missing *-d*: it must be *supposed to*.'
        ],
        explain: 'Choice B uses both **Regardless** (never *irregardless*) and **try to finish** (never *try and finish*). Choice A uses the common misspoken *could care less* instead of *couldn\'t care less*.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sUseTheir,
        hint: 'Look for *they are* vs. belonging to them vs. place.',
        stem: 'Which word correctly completes the sentence?\n\n*The night-shift nurses said ___ ready to review the updated chart format.*',
        choices: ['their', 'there', 'they\'re', 'theirs'],
        answer: 2,
        coach: ['*Their* shows ownership before a noun, but nothing is owned after the blank.', '*There* names a place or begins *there is/are*, not *they are*.', null, '*Theirs* is a standalone possessive pronoun and leaves the sentence without a verb.'],
        explain: 'Say *they are*: "The night-shift nurses said **they are** ready..." fits cleanly, so use the contraction **they\'re**.'
      },
      {
        type: 'mc', skill: sUseTheir,
        hint: 'Does the first blank name a place/existence or ownership? What about the second blank?',
        stem: 'Which pair completes the announcement?\n\n*___ are extra safety vests in the locker room for crews who forgot ___ gear.*',
        choices: ['There / their', 'Their / there', 'They\'re / their', 'There / they\'re'],
        answer: 0,
        coach: [null, '*Their are* wrongly puts a possessive before *are*, and *forgot there* lacks ownership.', '*They\'re are* expands to "they are are," which repeats the verb.', '*Forgot they\'re gear* expands to "forgot they are gear."'],
        explain: '**There** begins *There are*, and **their** shows the gear belongs to the crews.'
      },
      {
        type: 'mc', skill: sUsePoss,
        hint: 'Expand *who\'s* to *who is*: does that fit before *badge*?',
        stem: 'Choose the word that completes the lost-and-found notice.\n\n*___ badge was left on the front reception counter?*',
        choices: ['Who\'s', 'Whose', 'Who', 'Whom'],
        answer: 1,
        coach: ['*Who\'s* expands to *who is*: "Who is badge was left" makes no sense.', null, '"Who badge was left" leaves out ownership.', '"Whom badge was left" does not show ownership.'],
        explain: 'The sentence asks who owns the badge, so use the possessive **Whose**.'
      },
      {
        type: 'mc', skill: sUsePoss,
        hint: 'Check *it\'s* (*it is*) vs. *its* (ownership) on each choice.',
        stem: 'Which sentence uses contractions and possessives correctly?',
        choices: [
          'The printer jammed again, and it\'s tray won\'t open.',
          'Your welcome to join our safety walk if its not raining.',
          'The scanner lost its signal because its battery is dead.',
          'Whose going to check whether the warehouse locked it\'s gate?'
        ],
        answer: 2,
        coach: [
          '"It is tray won\'t open" fails; the tray belongs to the printer (*its*).',
          '"Your welcome" should be *You\'re* (*You are*), and *its not* should be *it\'s* (*it is*).',
          null,
          '"Whose going" should be *Who\'s* (*Who is*), and *it\'s gate* should be *its*.'
        ],
        explain: 'In choice C, both *its signal* and *its battery* show ownership by the scanner, so neither takes an apostrophe.'
      },
      {
        type: 'mc', skill: sUsePairs,
        hint: 'Look for a sentence where *past/passed*, *accept/except*, *affect/effect*, or *then/than* fits its grammar job.',
        stem: 'Which sentence uses the underlined word pair correctly?',
        choices: [
          'Everyone **accept** Jordan stayed late to finish the inventory.',
          'The new bus route had a positive **effect** on morning wait times.',
          'Please sign the receipt, **than** place it in the green folder.',
          'We walked **passed** the loading dock on our way to training.'
        ],
        answer: 1,
        coach: [
          'Leaving Jordan out requires *except*, not *accept*.',
          null,
          'Showing the next step in time requires *then*, not the comparison word *than*.',
          'After the verb *walked*, *past* (beyond) is needed; *passed* is itself a verb.'
        ],
        explain: 'After *a positive*, the sentence names a result (a noun), so **effect** is right.'
      },
      {
        type: 'mc', skill: sUsePairs,
        hint: 'Ask whether the first blank compares two things and whether the second blank means *not tight*.',
        stem: 'Which pair completes the maintenance note?\n\n*This gasket fits tighter ___ the old one, which came ___ during testing.*',
        choices: ['then / lose', 'than / lose', 'then / loose', 'than / loose'],
        answer: 3,
        coach: [
          '*Then* marks time rather than comparison, and *lose* means misplace.',
          '*Lose* is a verb meaning misplace or fail to win, not "not tight."',
          '*Tighter ___ the old one* is a comparison, so use *than*, not *then*.',
          null
        ],
        explain: '**Than** makes a comparison (*tighter than*), and **loose** (two *o*\'s) is the adjective meaning *not tight*.'
      },
      {
        type: 'mc', skill: sUsePairs,
        stimulus: 'Draft memo: "Having ___ errors on intake forms helps ___ that clinic patients wait ___ minutes in the lobby."',
        hint: 'Match countable nouns (*errors*, *minutes*) with *fewer* and "make sure" with *ensure*.',
        stem: 'Which words fill the blanks in order?',
        choices: [
          'fewer / ensure / fewer',
          'less / insure / fewer',
          'fewer / insure / less',
          'less / ensure / less'
        ],
        answer: 0,
        coach: [
          null,
          'Both *errors* and *minutes* can be counted (*fewer*), and *insure* refers to insurance.',
          '*Insure* means buy insurance, and *minutes* are counted individually (*fewer*).',
          'Both *errors* and *minutes* are countable items, so use *fewer* rather than *less*.'
        ],
        explain: 'Countable nouns (*errors*, *minutes*) take **fewer**, and "make sure" takes **ensure**.'
      },
      {
        type: 'mc', skill: sUsePairs,
        stimulus: 'Draft notice: "We will try and deliver the parts before noon, ___ of the road closure, because drivers are ___ to call dispatch on arrival."',
        hint: 'Replace *try and* with *try to*, avoid *irregardless*, and keep the *-d* on *supposed*.',
        stem: 'Which revision puts the whole sentence into standard English?',
        choices: [
          'We will try to deliver the parts before noon, irregardless of the road closure, because drivers are supposed to call dispatch on arrival.',
          'We will try to deliver the parts before noon, regardless of the road closure, because drivers are supposed to call dispatch on arrival.',
          'We will try and deliver the parts before noon, regardless of the road closure, because drivers are suppose to call dispatch on arrival.',
          'We will try to deliver the parts before noon, regardless of the road closure, because drivers are suppose to call dispatch on arrival.'
        ],
        answer: 1,
        coach: [
          '*Irregardless* is nonstandard; use *regardless*.',
          null,
          'Both *try and* and *suppose to* are nonstandard.',
          '*Suppose to* omits the required *-d* (*supposed to*).'
        ],
        explain: 'Standard written English uses **try to**, **regardless**, and **supposed to**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 8: Commas, Apostrophes, and Capitalization
     ====================================================================== */
  const P_PUNCT_OPENING = `**Notice** · Harbor Clinic

When the waiting room fills up the front desk calls backup nurses. All patient's charts are stored behind Reception in Room 4.`;
  const sPunctCommas = 'Use commas accurately';
  const sPunctNoComma = 'Avoid unnecessary commas';
  const sPunctApost = 'Use apostrophes for ownership and contractions';
  const sPunctCaps = 'Apply capitalization rules';
  L({
    id: 'r-punctuation', guided: true,
    examples: {
      [sPunctCommas]: 'Five comma rules to know',
      [sPunctNoComma]: 'When not to use a comma',
      [sPunctApost]: 'Apostrophes',
      [sPunctCaps]: 'Capitalization'
    },
    objectives: ['Use commas after openers, before joining words, and around extra information', 'Know when not to use a comma', 'Use apostrophes for ownership and contractions, but never for plain plurals', 'Capitalize specific names and titles but not general words'],
    body: `
      **Quick check** before we start: read *"Let's eat, Grandma"* next to *"Let's eat Grandma."* What is the small mark actually doing there?

      :::solution Check your answer
      The comma separates the sentence from the person being spoken to (*direct address*), which prevents a hilarious misreading! Commas, apostrophes, and capital letters are small marks that signal structure, ownership, and exact names.
      :::

      Commas, apostrophes, and capital letters are small marks with big jobs. A missing comma can make a sentence hard to follow, a stray apostrophe can turn a plural into nonsense, and a wrong capital letter can make a professional letter look careless. Look at this Harbor Clinic notice—can you spot the three small mark issues before we study each rule?

      > ${P_PUNCT_OPENING}

      :::solution Keep this in mind as we go
      Look closely at the opening clause (*When the waiting room fills up...*), the apostrophe in *patient's* (one patient or all patients?), and the capital *R* in *Reception*. We will come back to fix all three at the end of the lesson.
      :::

      As you watch, listen for the difference between **extra** information (which takes two commas) and **needed** information (which takes none).

      {{video}}

      ## Five comma rules to know

      A **comma** marks a brief structural boundary inside a sentence—after an opener, before a joining word between full sentences, between list items, or around extra details. Knowing these five reliable comma spots keeps you from guessing by where you feel like pausing.

      Why not just put a comma wherever you pause to breathe? Because people pause in different places when speaking, whereas standard written English follows clear sentence boundaries.

      | Rule | Example |
      |---|---|
      | **1. Before a FANBOYS word joining two complete sentences** | The van is loaded, **but** the driver is not here yet. |
      | **2. After an introductory word, phrase, or clause** (an opener that comes before the main sentence) | **However,** the truck arrived early. **After the morning shift,** lock up. **When the alarm sounds,** leave by the nearest exit. |
      | **3. Around extra information** that could be removed without changing the main meaning | Ms. Diaz**,** our new supervisor**,** starts Monday. |
      | **4. Between items in a list of three or more** | Bring gloves, goggles, and boots. |
      | **5. In dates and addresses, and when speaking to someone by name** | On June 5, 2026, we moved to Toledo, Ohio. Thank you, Ms. Grant, for your help. |

      About rule 2: set off opening words (*First,*), multi-word opening phrases (*In the main lobby,*), and opening clauses (*When the alarm sounds,*) with a comma—but when a *because, when,* or *if* clause comes at the **end** of a sentence, no comma belongs before it. (Writers do keep a comma before an ending contrast clause starting with *although* or *even though*.)

      About rule 4: some writers put a comma before the final *and* in a list ("gloves, goggles, and boots") and some don't ("gloves, goggles and boots"). Both are accepted, and the GED doesn't test it. This site uses the comma.

      **Extra vs. needed information.** In "Ms. Diaz, our new supervisor, starts Monday," the phrase *our new supervisor* is extra: the sentence already names her. But in "Employees who work nights get a bonus," the words *who work nights* tell us **which** employees. They are needed, so they get **no** commas.

      :::example Guided test on comma rules
      > After the morning meeting ends please sign the logbook, and Supervisor Ray Morales, our safety lead, will collect it.

      - *After the morning meeting ends* is an opening clause with a subject (*meeting*) and verb (*ends*), so it needs a comma after *ends*.
      - *, and* joins two full sentences, so the comma before *and* is right.
      - *our safety lead* is extra information renaming Ray Morales, so it needs commas on both sides.
      :::

      {{check:0}}

      ## When not to use a comma

      An **unnecessary comma** splits words that belong together—most often separating a subject from its verb, putting commas around needed information, or joining two full sentences with a comma alone. Cutting wrong commas is just as important on RLA editing questions as adding missing ones.

      Why do unnecessary commas appear in drafts? Because long subjects and descriptive clauses make writers pause out loud, tempting them to drop a comma right before the verb.

      | Wrong | Right | Why |
      |---|---|---|
      | The man who owns the building, is on vacation. | The man who owns the building is on vacation. | Never put a single comma between a subject and its verb. |
      | Employees, who work nights, get a bonus. | Employees who work nights get a bonus. | Needed information gets no commas. |
      | The printer is broken, we called for repairs. | The printer is broken, so we called for repairs. | A comma alone can't join two sentences. |
      | Maria and Jamal reviewed the report, and signed the form. | Maria and Jamal reviewed the report and signed the form. | Do not put a comma before FANBOYS between two subjects or two verbs sharing one subject. |
      | We finished early, because everyone pitched in. | We finished early because everyone pitched in. | No comma before an ending *because/when/if* clause (keep a comma before contrast *although/even though*). |

      > [!key] The rule in one sentence
      > Use a comma to set off openers, extra information, and items in a list, and before FANBOYS joining two sentences, but never between a subject and its verb.

      :::example Commas in a work email
      > If the shipment arrives before noon please call me right away. Mr. Ochoa who runs the receiving dock will help you unload.

      **Sentence 1** begins with an opening clause (*If the shipment arrives before noon*), so it needs a comma after *noon*.

      **Sentence 2:** the sentence already names Mr. Ochoa, so *who runs the receiving dock* is extra information. Put commas on both sides: *Mr. Ochoa, who runs the receiving dock, will help you unload.*
      :::

      {{check:2}}

      {{check:5}}

      ## Apostrophes

      An **apostrophe** does two specific jobs: showing **ownership** (whose thing it is) and marking **missing letters** in a contraction. Checking for those two jobs keeps you from sprinkling apostrophes onto ordinary plural nouns.

      Why ask "does it own something, or are letters missing?" first? Because many writers add *'s* whenever a noun ends in *-s*, turning plain plurals like *three invoices* into errors.

      | Situation | Rule | Example |
      |---|---|---|
      | One owner | add **'s** | the driver**'s** license, the company**'s** policy |
      | More than one owner, ending in -s | add **'** after the s | the drivers**'** lounge (one lounge for many drivers) |
      | More than one owner, not ending in -s | add **'s** | the children**'s** room, the women**'s** team |
      | Contraction | place the apostrophe **exactly where letters are removed** | do not = don**'**t (not *do'nt*), cannot = can**'**t (not *ca'nt*), could not = couldn**'**t (not *could'nt*) |
      | Plain plural | **no** apostrophe | three invoices (not *invoice's*) |
      | Possessive pronoun | **no** apostrophe | its, yours, theirs, ours |

      Quick test for ownership: turn it into an "of" phrase. *The lounge of the drivers* → the owner is *drivers* → **drivers'**.

      > [!key] The rule in one sentence
      > Use an apostrophe for ownership or missing letters, never just to make a word plural.

      {{check:1}}

      {{check:6}}

      ## Capitalization

      **Capitalization** marks proper nouns—specific names of people, places, organizations, holidays, days, and months—while leaving general categories lowercase. Separating specific names from general descriptions stops you from over-capitalizing workplace memos.

      Why do workplace memos have so many wrong capitals? Because writers often capitalize important-sounding roles (*the Building Manager*) or seasons (*this Spring*) out of habit, even when standard rules require lowercase.

      | Capitalize | Don't capitalize |
      |---|---|
      | Specific names: Mercy Hospital, Lake Erie, the Department of Labor | General words: a hospital, the lake, a government agency |
      | A title right before a name: Mayor Ruiz, Dr. Chen | A title alone or after a name: the mayor; Ana Ruiz, mayor of Elk Grove |
      | Days, months, holidays: Monday, March, Labor Day | Seasons: spring, summer, fall, winter |
      | Regions: the South, the Midwest | Directions: drive south on Route 5 |
      | Languages and nationalities: Spanish, Vietnamese | Most school subjects: math, history |
      | **Proper adjectives** formed from proper nouns: Mexican food, Victorian era | General nouns after them: food, era |
      | **Direct-address titles** speaking to someone: "Good morning, Manager," "Thank you, Doctor." | Titles used about someone without a name: "Ask the manager," "Call a doctor." |
      | **Specific numbered or named courses**: Biology 101, Algebra II | General school subjects: biology, algebra |
      | **Religions & religious holidays**: Islam, Christianity, Judaism, Buddhism, Ramadan | General religious terms: a religion, a holiday service |

      > [!key] The rule in one sentence
      > Capitalize the names of specific people, places, organizations, days, and months, and leave general words in lowercase.

      :::steps Checking punctuation on test day
      1. **Comma menu?** Look for an opening clause, extra information, two complete sentences, or a list. If none applies, you probably don't need a comma.
      2. **Never split** the subject from its verb with one comma.
      3. **Apostrophe menu?** Ask: does it own something, or are letters missing? If neither, no apostrophe.
      4. **One owner or many?** Decide before you choose *'s* or *s'*.
      5. **Capital letter menu?** Ask: is this a specific name, or a general word?
      :::

      :::example Editing a notice
      > The tenant's meeting will be held this Spring in the lobby. Please bring your questions for the Building Manager.

      **"tenant's meeting":** the meeting belongs to many tenants, so use **tenants'**. **"Spring":** seasons are lowercase, so **spring**. **"Building Manager":** this title is not followed by a name, so lowercase it: **the building manager**.
      :::

      > [!warn] Common traps on punctuation questions
      > - **The extra comma.** A comma between a long subject and its verb—or before *and* linking two verbs for one subject—feels natural, but it is wrong.
      > - **The plural or misplaced apostrophe.** *Invoice's*, *driver's* (for more than one driver), and misplaced contractions like *do'nt* or *ca'nt* are always wrong.
      > - **The job title.** *Manager*, *mayor*, and *director* are lowercase unless they come right before a name **or** address someone directly (*"Good morning, Manager"*).
      > - **Seasons and directions.** *Summer* and *north* are lowercase unless they start a sentence or name a region.
      > - **Sentence-start drop-down trap.** Check what sits right before a drop-down menu: if a **period** comes just before the blank, the first word inside the blank must start with a **capital letter**; after a comma, keep it lowercase unless it is *I* or a proper noun.

      > [!strategy] Fewer is often safer
      > Many wrong drop-down choices add commas or capital letters that aren't needed. If you can't name the rule that calls for a comma or a capital, it's probably not needed.

      {{check:3}}

      {{check:7}}

      Now return to the Harbor Clinic notice from the opening and check all three marks together.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sPunctCommas,
        hint: 'Find where the opening clause (*When the alarm sounds*) finishes and the main sentence begins.',
        stem: 'Which sentence uses commas correctly?',
        choices: ['When the alarm sounds everyone, should leave by the nearest exit.', 'When, the alarm sounds, everyone should leave by the nearest exit.', 'When the alarm sounds, everyone should leave by the nearest exit.', 'When the alarm sounds everyone should leave, by the nearest exit.'],
        answer: 2,
        coach: [
          'The comma here splits the subject *everyone* from its verb *should leave*, and the opening clause ends without a comma.',
          'The commas break inside the opening clause instead of marking the end of it.',
          null,
          'Putting a comma after *leave* breaks the verb phrase and leaves the opening clause unpunctuated.'
        ],
        why: ['This comma splits the subject *everyone* from its verb, and the opening clause has no comma.', 'The commas break up the opening clause instead of ending it.', 'Correct. The comma comes right after the opening clause.', 'The comma is in the wrong place, and the opening clause has none.'],
        explain: '*When the alarm sounds* is an opening clause, so the comma goes right after it, before the main sentence begins. Choice A is tempting because it has only one comma, but that comma separates *everyone* from *should leave*, a subject from its verb.'
      },
      {
        type: 'dropdown', skill: sPunctApost,
        hint: 'Check *two* (many owners ending in *-s*) and ask whether *director* comes before or after the name.',
        stem: 'Choose the correct option for each menu in this email.\n\nThe two [[0]] desks will be moved to the second floor next week, according to [[1]].',
        blanks: [
          { options: ['nurses\'', 'nurse\'s', 'nurses'], answer: 0 },
          { options: ['Dr. Mendez, the clinic Director', 'Dr. Mendez, the clinic director', 'dr. Mendez, the clinic director'], answer: 1 }
        ],
        explain: '*Two* tells you there is more than one nurse, and the desks belong to them, so use **nurses\'**. *Nurse\'s* is for one nurse, and *nurses* without an apostrophe doesn\'t show ownership. In the second menu, *Dr.* comes right before a name, so it is capitalized, but *director* comes after the name, so it is lowercase.'
      },
      {
        type: 'mc', skill: sPunctNoComma,
        hint: 'Watch out for commas that split a long subject from its verb or isolate needed *who/that* information.',
        stem: 'Which sentence avoids unnecessary commas?',
        choices: [
          'The mechanic who inspected the two vans yesterday, left a checklist on the counter.',
          'The mechanic who inspected the two vans yesterday left a checklist on the counter.',
          'The mechanic, who inspected the two vans yesterday, left a checklist on the counter.',
          'The mechanic who inspected, the two vans yesterday left a checklist on the counter.'
        ],
        answer: 1,
        coach: [
          'Putting one comma after *yesterday* separates the subject (*The mechanic who inspected the two vans yesterday*) from its verb (*left*).',
          null,
          '*Who inspected the two vans yesterday* identifies *which* mechanic, so it is needed information and should not have commas.',
          'Putting a comma after *inspected* splits the verb from its object (*the two vans*).'
        ],
        explain: '**The mechanic who inspected the two vans yesterday** is the complete subject, and *who inspected the two vans yesterday* is needed to tell which mechanic. No comma belongs inside it or right before the verb *left*.'
      },
      {
        type: 'mc', skill: sPunctCaps,
        hint: 'Check seasons, directions, and job titles not placed right before a name.',
        stem: 'A clerk drafted this flyer:\n\n*"The community garden opens this Fall, so please speak with the Lead Coordinator if you want a plot near Maple Street."*\n\nWhich mistake needs to be fixed?',
        choices: [
          'Change *community garden* to *Community Garden*.',
          'Change *Maple Street* to *maple street*.',
          'Change *you* to *You*.',
          'Lowercase *Fall* and *Lead Coordinator*.'
        ],
        answer: 3,
        coach: [
          '*The community garden* is a general place description here, not an official proper name.',
          '*Maple Street* is a specific street name, so both words stay capitalized.',
          '*You* is never capitalized in the middle of a sentence.',
          null
        ],
        explain: 'Seasons (**fall**) and job titles standing alone without a name (**lead coordinator**) are lowercase in standard English.'
      },
      {
        type: 'mc', skill: sPunctCommas, stimulus: P_PUNCT_OPENING, contextInLesson: true,
        hint: 'Check the opening clause, *All patient\'s* (many patients), and whether *Reception* is a formal proper name.',
        stem: 'Which revision fixes all three punctuation and capitalization issues in the Harbor Clinic notice?',
        choices: [
          'When the waiting room fills up, the front desk calls backup nurses. All patients\' charts are stored behind reception in Room 4.',
          'When the waiting room fills up the front desk, calls backup nurses. All patients charts are stored behind Reception in Room 4.',
          'When, the waiting room fills up, the front desk calls backup nurses. All patient\'s charts are stored behind reception in Room 4.',
          'When the waiting room fills up, the front desk calls backup nurses. All patients\' charts are stored behind reception in room 4.'
        ],
        answer: 0,
        coach: [
          null,
          'The comma splits *desk* from *calls*, *patients* lacks the ownership apostrophe, and *Reception* is a general area.',
          'The comma after *When* breaks the opening clause, and *patient\'s* shows only one patient.',
          '*Room 4* names a specific numbered room and stays capitalized, unlike the general word *reception*.'
        ],
        explain: 'Sentence 1 needs a comma after the opening clause *When the waiting room fills up*. Sentence 2 needs **patients\'** (charts belonging to all patients) and lowercase **reception** (a general clinic area, while **Room 4** stays capitalized as a numbered room).'
      },
      {
        type: 'mc', skill: sPunctNoComma,
        hint: 'Check whether a new subject follows *and*, and check whether *because* sits at the beginning or end of the sentence.',
        stem: 'Which sentence is punctuated correctly?',
        choices: [
          'Elena and David checked the pallet labels, and signed the shipping log.',
          'After the afternoon shift we swept the loading dock, because a bag of flour tore.',
          'Elena, and David checked the pallet labels and signed the shipping log.',
          'After the afternoon shift, we swept the loading dock because a bag of flour tore.'
        ],
        answer: 3,
        coach: [
          'There is only one subject (*Elena and David*) doing two verbs (*checked* and *signed*), so no comma belongs before *and*.',
          'The opening phrase (*After the afternoon shift*) needs a comma after *shift*, and no comma belongs before the ending *because* clause.',
          'Do not put a comma inside a compound subject (*Elena and David*).',
          null
        ],
        why: [
          'Compound predicate (*checked... and signed...*): no comma before *and*.',
          'Missing comma after the introductory phrase and extra comma before ending *because*.',
          'Unnecessary comma splitting the two subjects *Elena* and *David*.',
          'Correct. Comma after the introductory phrase *After the afternoon shift*, and no comma before the ending *because* clause.'
        ],
        explain: 'Choice D sets off the introductory phrase **After the afternoon shift,** with a comma and omits any comma before the ending **because** clause. Choice A wrongly drops a comma before *and* in a compound predicate where no new subject follows *and*.'
      },
      {
        type: 'mc', skill: sPunctApost,
        hint: 'In contractions like *don\'t, can\'t,* and *couldn\'t*, put the apostrophe between *n* and *t* where the *o* was removed.',
        stem: 'Which sentence uses contraction and ownership apostrophes correctly?',
        choices: [
          'We could\'nt unlock the supply cabinet because the key wasn\'t on its hook.',
          'Please do\'nt leave the bay door open when drivers can\'t see the ramp.',
          'The night crew couldn\'t finish sorting because two pallet jacks didn\'t charge.',
          'Even if the courier ca\'nt reach Gate 2, he won\'t leave packages outside.'
        ],
        answer: 2,
        coach: [
          'In *could not*, the *o* between *n* and *t* was cut, so write *couldn\'t*, not *could\'nt*.',
          'In *do not*, the *o* was removed between *n* and *t*, so write *don\'t*, not *do\'nt*.',
          null,
          'In *cannot*, letters were cut between *n* and *t*, so write *can\'t*, not *ca\'nt*.'
        ],
        why: [
          '*Could\'nt* misplaces the apostrophe before *n*.',
          '*Do\'nt* misplaces the apostrophe before *n*.',
          'Correct. Both *couldn\'t* and *didn\'t* place the apostrophe where *o* was removed.',
          '*Ca\'nt* misplaces the apostrophe before *n*.'
        ],
        explain: 'In *-n\'t* contractions, the letter **o** from *not* is dropped, so the apostrophe always sits between **n** and **t**: **couldn\'t** and **didn\'t**.'
      },
      {
        type: 'mc', skill: sPunctCaps,
        hint: 'Capitalize proper adjectives (*Mexican, Italian*), specific numbered courses (*Biology 101*), religions (*Islam*), and titles used in direct address.',
        stem: 'Which sentence uses capital letters correctly?',
        choices: [
          'Good morning, Manager, could you sign my schedule form for Biology 101?',
          'Our cafeteria serves mexican food on Thursdays and offers vegetarian options for students observing Ramadan.',
          'Please ask the Manager if our tuition benefit covers biology and Algebra II.',
          'During the Victorian Era, public libraries grew rapidly while many people studied christianity and world religions.'
        ],
        answer: 0,
        coach: [
          null,
          'Proper adjectives like *Mexican* are capitalized even though *food* stays lowercase.',
          '*The manager* is not a direct address and has no name after it, so *manager* stays lowercase (while *Biology* general vs. *Algebra II* numbered is right).',
          '*Era* is a general noun (*Victorian era*), while religions like *Christianity* must be capitalized.'
        ],
        why: [
          'Correct. Direct-address title *Manager* and specific numbered course *Biology 101* are capitalized.',
          '*Mexican* is a proper adjective and must be capitalized.',
          '*Manager* without a name or direct address stays lowercase.',
          '*Era* stays lowercase, and the religion *Christianity* must be capitalized.'
        ],
        explain: 'Choice A correctly capitalizes **Manager** (used in direct address as someone\'s name) and **Biology 101** (a specific numbered course). Choice B misses the proper adjective *Mexican*.'
      }
    ],
    keyPoints: [
      'Use commas after an opening clause, around extra information, between list items, and before FANBOYS joining two sentences.',
      'Never put a single comma between a subject and its verb, and don\'t put commas around needed information.',
      'Apostrophes show ownership or missing letters, never a plain plural.',
      'One owner: *\'s*. Many owners ending in -s: *s\'*.',
      'Capitalize specific names and titles right before a name; keep seasons, directions, and general job titles lowercase.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sPunctCaps, followUp: true,
        stem: 'Choose the correct option for each menu in this email.\n\n**Email** · To: All Lakeview Grocery cashiers · From: Tom Reyes, Store Manager · Subject: Holiday hours\n\nThe store will close at 6 p.m. on [[0]] and reopen at 7 a.m. the next day. Since the hours are [[1]] check the schedule posted near the time clock. If you can work an extra shift, let me or [[2]] know by Friday. All [[3]] new schedules will be posted next week.',
        blanks: [
          { options: ['Thanksgiving Day', 'thanksgiving day', 'Thanksgiving day'], answer: 0 },
          { options: ['changing, please', 'changing please', 'changing. Please'], answer: 0 },
          { options: ['Assistant Manager Jen Cho', 'assistant manager Jen Cho', 'Assistant manager Jen Cho'], answer: 0 },
          { options: ['cashier\'s', 'cashiers\'', 'cashiers'], answer: 1 }
        ],
        explain: '**Menu 1:** *Thanksgiving Day* is the name of a holiday, so both words are capitalized. **Menu 2:** *Since the hours are changing* is an opening clause, so it needs a **comma** after it. A period would leave it as a fragment. **Menu 3:** a title right before a name is capitalized: **Assistant Manager Jen Cho**. **Menu 4:** the schedules belong to all the cashiers, so **cashiers\'**. *Cashier\'s* is tempting, but it means one cashier.'
      },
      {
        type: 'mc', skill: sPunctCommas, followUp: true, stimulus: D_BOOKSALE,
        hint: 'Find the end of the opening clause *After the sale ends*.',
        stem: 'Which correction should be made to sentence 2?',
        choices: ['Add a comma after *sale*.', 'Add a comma after *pack*.', 'Add a comma after *ends*.', 'Change *county* to *County*.'],
        answer: 2,
        coach: ['Putting a comma after *sale* splits the opening clause in the middle.', 'Putting a comma after *pack* separates the verb from its object (*the leftover books*).', null, '*The county shelter* is a general description rather than an official name, so lowercase is right.'],
        why: ['A comma here would split the opening clause in half.', 'A comma here would separate the verb *pack* from its object.', 'Correct. *After the sale ends* is an opening clause.', '*County shelter* here is a general description, not an official name, so it stays lowercase.'],
        explain: '*After the sale ends* is an opening clause with its own subject (*sale*) and verb (*ends*), so it needs a comma after it: *After the sale ends, we will pack...* Choice D is tempting because counties are places, but *the county shelter* is not the shelter\'s official name.'
      },
      {
        type: 'mc', skill: sPunctApost, followUp: true, stimulus: D_BOOKSALE,
        hint: 'Ask whether the volunteers own the next word (*who*), or if *volunteers* is simply more than one person.',
        stem: 'Which correction should be made to sentence 3?',
        choices: ['Change *volunteer\'s* to *volunteers\'*.', 'Change *volunteer\'s* to *volunteers*.', 'Add a comma after *setup*.', 'Change *who* to *whom*.'],
        answer: 1,
        coach: ['*Volunteers\'* still shows ownership, yet nothing belongs to the volunteers here.', null, 'A comma after *setup* would split the subject from the verb *should arrive*.', '*Who* is the subject of *signed up*, so *who* is correct.'],
        why: ['*Volunteers\'* shows ownership, but the volunteers don\'t own anything here.', 'Correct. This is a plain plural, so it needs no apostrophe.', 'A comma there would split the subject from its verb.', '*Who* is the subject of *signed up*, so *who* is correct.'],
        explain: 'The sentence is about more than one volunteer, and nothing belongs to them, so the word is a plain plural: **volunteers**. Choice A is tempting because it moves the apostrophe to the "plural" position, but any apostrophe is wrong when there is no ownership.'
      },
      {
        type: 'mc', skill: sPunctCommas, stimulus: D_BOOKSALE,
        hint: 'Notice *Our new branch manager, Luis Ferrer will open...* — extra information needs commas on both sides.',
        stem: 'Which correction should be made to sentence 4?',
        choices: ['Add a comma after *Ferrer*.', 'Move the comma after *manager* so it follows *new*.', 'Change *branch manager* to *Branch Manager*.', 'Add a comma after *doors*.'],
        answer: 0,
        coach: [null, 'Moving the comma after *new* separates an adjective from the noun it modifies.', 'Because *branch manager* stands before a comma rather than directly modifying the name without pause, it stays lowercase.', 'A comma after *doors* would split the verb phrase from the time *at 9 a.m.*'],
        why: ['Correct. The name is extra information and needs a comma on both sides.', 'This would split *new* from *branch manager*.', 'The title is not right before the name, so it stays lowercase.', 'This would split the verb from the time.'],
        explain: 'The library has one new branch manager, so the name *Luis Ferrer* is extra information. Extra information needs commas on **both** sides: *Our new branch manager, Luis Ferrer, will open the doors.* Choice C is tempting because job titles are sometimes capitalized, but only when the title comes right before the name with no comma (*Branch Manager Luis Ferrer*).'
      },
      {
        type: 'multi', skill: sPunctApost,
        hint: 'For each choice, check whether an apostrophe marks ownership or a contraction—and reject plain plurals or *it\'s* meaning ownership.',
        stem: 'Select **all** the sentences that use apostrophes correctly.',
        choices: ['The drivers\' lounge is on the second floor.', 'Three new printer\'s arrived today.', 'The company raised it\'s prices.', 'We\'ll post the children\'s schedule tomorrow.', 'Each tenant\'s parking pass expires in June.'],
        answer: [0, 3, 4],
        explain: 'A is correct: the lounge belongs to many drivers, so *drivers\'*. D is correct: *we\'ll* is a contraction, and *children* is a plural that does not end in -s, so *children\'s*. E is correct: *each tenant* is one owner, so *tenant\'s*. B is wrong because *printers* is a plain plural. C is wrong because the possessive is *its*; *it\'s* means *it is*.'
      },
      {
        type: 'mc', skill: sPunctCaps,
        hint: 'Check seasons (*summer*), days/holidays, standalone titles (*mayor*), and compass directions (*north*).',
        stem: 'Which sentence uses capital letters correctly?',
        choices: ['Every Summer, the city hires lifeguards for the pool on Elm Street.', 'Our office will be closed on Monday for Memorial Day.', 'Please send the report to the Mayor\'s office by friday.', 'Drive North on Route 12 until you reach the Hospital.'],
        answer: 1,
        coach: ['Seasons like *summer* stay lowercase unless they start a sentence.', null, '*The mayor\'s office* has no name right after *mayor*, and *Friday* must be capitalized.', '*North* as a travel direction and *hospital* as a general noun stay lowercase.'],
        why: ['Seasons are lowercase: *summer*.', 'Correct. Days and holidays are capitalized.', '*Mayor* is not before a name, and *Friday* must be capitalized.', '*North* is a direction here, and *hospital* is a general word.'],
        explain: 'Choice B capitalizes a day (*Monday*) and a holiday (*Memorial Day*), and nothing else. Choice A is tempting because *Elm Street* is correctly capitalized, but *Summer* is a season and should be lowercase.'
      },
      {
        type: 'mc', skill: sPunctNoComma, followUp: true,
        hint: 'Ask whether *who work more than 40 hours* is needed to identify which employees get overtime.',
        stem: 'Which sentence is punctuated correctly?',
        choices: ['Employees, who work more than 40 hours, will be paid overtime.', 'Employees who work more than 40 hours, will be paid overtime.', 'Employees who work, more than 40 hours will be paid overtime.', 'Employees who work more than 40 hours will be paid overtime.'],
        answer: 3,
        coach: ['Adding commas turns *who work more than 40 hours* into extra detail, wrongly implying all employees work overtime.', 'A single comma after *hours* splits the complete subject from its verb *will be paid*.', 'Putting a comma after *work* splits the verb from *more than 40 hours*.', null],
        why: ['The commas make *who work more than 40 hours* look like extra information, which would mean all employees get overtime.', 'A single comma separates the subject from its verb.', 'This comma splits *work* from *more than 40 hours*.', 'Correct. The *who* part is needed to tell which employees, so it gets no commas.'],
        explain: '*Who work more than 40 hours* tells us **which** employees get overtime, so it is needed information and gets no commas. Choice A is tempting because the commas look neat, but they change the meaning: they suggest that all employees work more than 40 hours.'
      },
      {
        type: 'mc', skill: sPunctNoComma,
        hint: 'Do not put a comma before *and* in a compound predicate or before an ending *because* clause; keep a comma before an ending *although* clause.',
        stem: 'Which sentence is punctuated correctly?',
        choices: [
          'The technician inspected the boiler, and replaced two worn valves before noon.',
          'The technician inspected the boiler and replaced two worn valves, because pressure was dropping.',
          'The technician, and his apprentice inspected the boiler and replaced two worn valves.',
          'The technician inspected the boiler and replaced two worn valves, although one gauge still flickered.'
        ],
        answer: 3,
        coach: [
          'One subject (*The technician*) performs two actions (*inspected... and replaced...*), so no comma goes before *and*.',
          'Do not put a comma before an ending *because* clause.',
          'Never put a comma inside a compound subject (*The technician and his apprentice*).',
          null
        ],
        why: [
          'Compound predicate (*inspected... and replaced...*): no comma before *and* when no new subject follows.',
          'Unnecessary comma before an ending *because* clause.',
          'Unnecessary comma splitting the compound subject.',
          'Correct. No comma inside the compound predicate, and a comma is kept before the ending contrast clause (*although...*).'
        ],
        explain: 'Choice D leaves the compound predicate (**inspected the boiler and replaced two worn valves**) free of commas while keeping a comma before the contrasting clause starting with **although**.'
      },
      {
        type: 'mc', skill: sPunctApost,
        hint: 'Put contraction apostrophes exactly where omitted letters stood (*don\'t, can\'t, couldn\'t*), and never add them to plain plurals.',
        stem: 'Which sentence uses apostrophes correctly?',
        choices: [
          'Drivers couldn\'t open the side gate because its latch had rusted.',
          'We do\'nt allow open beverages near the electrical panels.',
          'Even with a crowbar, the two mechanics ca\'nt budge the stuck bolt.',
          'Notice said that two new forklift\'s won\'t arrive until Friday.'
        ],
        answer: 0,
        coach: [
          null,
          'In *do not*, the *o* is omitted between *n* and *t*, so write *don\'t*, not *do\'nt*.',
          'Write *can\'t* (letters missing between *n* and *t*), not *ca\'nt*.',
          '*Two new forklifts* is a plain plural—no apostrophe on *forklifts*.'
        ],
        why: [
          'Correct. *Couldn\'t* puts the apostrophe where *o* was removed, and *its* shows ownership without an apostrophe.',
          '*Do\'nt* misplaces the contraction apostrophe.',
          '*Ca\'nt* misplaces the contraction apostrophe.',
          '*Forklift\'s* uses an apostrophe on a plain plural.'
        ],
        explain: 'Choice A places the apostrophe properly in **couldn\'t** (between *n* and *t* where *o* is missing) and uses possessive **its** without an apostrophe.'
      },
      {
        type: 'dropdown', skill: sPunctCaps,
        stem: 'Choose the correct option for each menu in this community center orientation email.\n\n**Email** · Elmwood Adult Learning Center\n\n[[0]] thank you for signing up for our evening tutoring program. Students enrolled in [[1]] meet in Room 204 at 6:00 p.m. Every Thursday after class, we also share [[2]] in the lounge. Please note that the building closes early for [[3]] on select Fridays.',
        blanks: [
          { options: ['Welcome, volunteer,', 'Welcome, Volunteer,', 'welcome, volunteer,'], answer: 1 },
          { options: ['introductory accounting 101', 'Introductory Accounting 101', 'Introductory accounting 101'], answer: 1 },
          { options: ['italian snacks', 'Italian snacks', 'Italian Snacks'], answer: 1 },
          { options: ['jewish observances', 'Jewish observances', 'Jewish Observances'], answer: 1 }
        ],
        explain: '**Menu 1:** At the start of a sentence, capitalize **Welcome**, and capitalize **Volunteer** because it directly addresses the reader by role. **Menu 2:** Specific numbered courses (**Introductory Accounting 101**) capitalize their main words. **Menu 3:** Proper adjectives (**Italian**) are capitalized while *snacks* stays lowercase. **Menu 4:** Names of religions and religious groups (**Jewish**) are capitalized, while *observances* stays lowercase.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPunctCommas,
        hint: 'Check for commas after an opening clause, between list items, or before a FANBOYS word joining two full sentences.',
        stem: 'Which sentence uses commas correctly?',
        choices: [
          'Before you leave the warehouse, lock the side door and sign the sheet.',
          'Before you leave the warehouse lock the side door, and sign the sheet.',
          'Before, you leave the warehouse, lock the side door and sign the sheet.',
          'Before you leave the warehouse lock the side door and, sign the sheet.'
        ],
        answer: 0,
        coach: [
          null,
          'There is no comma after the opening clause, and *sign the sheet* is not a full sentence after *, and*.',
          'A comma after *Before* cuts inside the opening clause.',
          'Putting a comma after *and* splits the joining word from its verb.'
        ],
        explain: '*Before you leave the warehouse* is an opening clause, so a comma follows *warehouse*. Because *sign the sheet* has no new subject, no comma goes before *and*.'
      },
      {
        type: 'mc', skill: sPunctCommas,
        hint: 'Look for a nonessential phrase renaming an already specific person or place—it needs commas on both sides.',
        stem: 'Which sentence punctuates extra information correctly?',
        choices: [
          'Carla Vega our regional trainer will lead Friday\'s orientation.',
          'Carla Vega, our regional trainer will lead Friday\'s orientation.',
          'Carla Vega our regional trainer, will lead Friday\'s orientation.',
          'Carla Vega, our regional trainer, will lead Friday\'s orientation.'
        ],
        answer: 3,
        coach: [
          'Without commas, *our regional trainer* runs straight into the subject name.',
          'Extra information needs a closing comma too; one comma leaves *trainer* attached to the verb.',
          'Only one comma puts a single break between subject and verb; an opening comma after *Vega* is also needed.',
          null
        ],
        explain: 'Since the sentence already names **Carla Vega**, *our regional trainer* is extra information and takes commas before and after it.'
      },
      {
        type: 'mc', skill: sPunctNoComma,
        hint: 'Make sure no single comma splits a long subject from its verb or turns two full sentences into a comma splice.',
        stem: 'Which sentence contains NO comma errors?',
        choices: [
          'All deliveries arriving after 5 p.m., go straight to bay three.',
          'Any box that looks water damaged should be set aside for inspection.',
          'The lobby lights flickered twice, the technician reset the breaker.',
          'Packages, that lack a barcode, cannot be scanned at check-in.'
        ],
        answer: 1,
        coach: [
          'A single comma after *p.m.* wrongly separates the subject (*All deliveries arriving after 5 p.m.*) from its verb (*go*).',
          null,
          'Two complete sentences joined only by a comma create a comma splice.',
          '*That lack a barcode* identifies which packages cannot be scanned, so it is needed information and takes no commas.'
        ],
        explain: 'In choice B, *that looks water damaged* is needed information defining which box, and no comma separates the subject from *should be set aside*.'
      },
      {
        type: 'mc', skill: sPunctNoComma,
        hint: 'Notice where the comma sits relative to the subject (*The clinic\'s new intake form*) and the verb (*takes*).',
        stem: 'How should this sentence be corrected?\n\n*The clinic\'s new intake form on the blue clipboard, takes only three minutes to fill out.*',
        choices: [
          'Add a second comma after *clinic\'s*.',
          'Move the comma so it follows *only*.',
          'Delete the comma after *clipboard*.',
          'Add a comma after *minutes*.'
        ],
        answer: 2,
        coach: [
          'Adding another comma inside the subject breaks up the phrase even more.',
          'Putting a comma after *only* splits the adverb from *three minutes*.',
          null,
          'Putting a comma after *minutes* interrupts the phrase *three minutes to fill out*.'
        ],
        explain: 'Never place a single comma between a subject (*The clinic\'s new intake form on the blue clipboard*) and its verb (*takes*). Deleting the comma fixes the sentence.'
      },
      {
        type: 'mc', skill: sPunctApost,
        hint: 'Ask whether *weeks* owns anything, or whether *employees* is plural before *parking*.',
        stem: 'Which sentence uses apostrophes correctly?',
        choices: [
          'All of the employees\' badges were updated before Monday.',
          'Two delivery truck\'s arrived while the gate was still locked.',
          'Every shift supervisor keeps they\'re keys on a lanyard.',
          'The bakery closed early on Sunday\'s during January.'
        ],
        answer: 0,
        coach: [
          null,
          '*Two delivery trucks* is a plain plural—no ownership and no missing letters.',
          'The keys belong to the supervisors (*their*), not *they are* (*they\'re*).',
          '*Sundays* means more than one Sunday here, so it takes no apostrophe.'
        ],
        explain: 'In choice A, the badges belong to multiple **employees** (ending in *-s*), so **employees\'** puts the apostrophe right after the *-s*.'
      },
      {
        type: 'mc', skill: sPunctApost,
        hint: 'Think of the "of" phrase: *the uniforms of the workers*, and check the plural noun *children*.',
        stem: 'Which pair completes the dry-cleaner sign?\n\n*Pickup hours for ___ uniforms and ___ coats are listed below.*',
        choices: [
          'worker\'s / children\'s',
          'workers\' / childrens\'',
          'workers\' / children\'s',
          'workers / childrens'
        ],
        answer: 2,
        coach: [
          '*Worker\'s* shows only one worker, though both *workers* and *children* here are plural owners.',
          '*Children* already means plural without an *-s*, so add *\'s* (*children\'s*), not *s\'*.',
          null,
          'Both words show ownership of the uniforms and coats, so both need apostrophes.'
        ],
        explain: 'Multiple **workers** (ending in *-s*) take **workers\'**, while **children** (plural without *-s*) takes **children\'s**.'
      },
      {
        type: 'mc', skill: sPunctCaps,
        hint: 'Check proper names (cities, specific institutions, titles right before a name) against general nouns and compass directions.',
        stem: 'Which sentence uses capital letters correctly?',
        choices: [
          'Turn West at the traffic light to reach Mercy Clinic.',
          'Turn west at the traffic light to reach Mercy Clinic.',
          'Turn west at the Traffic Light to reach Mercy Clinic.',
          'Turn west at the traffic light to reach mercy clinic.'
        ],
        answer: 1,
        coach: [
          '*West* here is a travel direction, not a region of the country, so keep it lowercase.',
          null,
          '*Traffic light* is a general object, not a proper name.',
          '*Mercy Clinic* is the specific name of a clinic, so both words must be capitalized.'
        ],
        explain: 'Specific organization names (**Mercy Clinic**) are capitalized, while compass directions (**west**) and general nouns (**traffic light**) stay lowercase.'
      },
      {
        type: 'mc', skill: sPunctCaps,
        hint: 'Check whether a job title comes directly before a name, and keep seasons lowercase.',
        stem: 'Which sentence uses capital letters correctly?',
        choices: [
          'Director Cho announced that the night-shift schedule starts this Spring.',
          'Director Cho announced that the night-shift schedule starts this spring.',
          'director Cho announced that the night-shift schedule starts this spring.',
          'Director Cho announced that the Night-Shift Schedule starts this spring.'
        ],
        answer: 1,
        coach: [
          '*Spring* is a season and stays lowercase.',
          null,
          'When a title (*Director*) comes right before a name (*Cho*), capitalize it.',
          '*Night-shift schedule* is a general workplace phrase, not a proper title.'
        ],
        explain: '**Director Cho** puts a title directly before a name (capitalized), and **spring** is a season (lowercase).'
      },
      {
        type: 'mc', skill: sPunctCommas,
        hint: 'Set off introductory words (*However,*) and phrases (*In the front lobby,*), plus names/titles in direct address.',
        stem: 'Which sentence uses commas correctly?',
        choices: [
          'In the morning shift please check every extinguisher. However we test alarms on Fridays.',
          'In the morning shift, please check every extinguisher. However, we test alarms on Fridays.',
          'In the morning shift, please check every extinguisher. However we test alarms on Fridays.',
          'In the morning shift please check, every extinguisher. However, we test alarms on Fridays.'
        ],
        answer: 1,
        coach: [
          'Both the introductory phrase (*In the morning shift*) and the introductory word (*However*) need commas after them.',
          null,
          'Add a comma after the introductory word *However* at the start of the second sentence.',
          'Do not put a comma after *check*, and put a comma after *In the morning shift*.'
        ],
        explain: 'Introductory phrases (**In the morning shift,**) and introductory transition words (**However,**) are followed by commas.'
      },
      {
        type: 'mc', skill: sPunctNoComma,
        hint: 'Check compound predicates (no comma before *and*) and ending *because/when* clauses (no comma before them).',
        stem: 'Which sentence contains NO unnecessary commas?',
        choices: [
          'Omar locked the supply closet, and turned off the warehouse lights.',
          'We canceled outdoor deliveries, when lightning struck near the yard.',
          'Omar locked the supply closet and turned off the warehouse lights before leaving.',
          'Omar, and Tanya locked the supply closet and turned off the warehouse lights.'
        ],
        answer: 2,
        coach: [
          'Do not put a comma before *and* when there is no new subject for *turned off*.',
          'Do not put a comma before an ending *when* clause.',
          null,
          'Do not put a comma between two joined subjects (*Omar and Tanya*).'
        ],
        explain: 'Choice C omits commas inside the compound predicate (*locked... and turned off...*) and before the ending time phrase (*before leaving*).'
      },
      {
        type: 'mc', skill: sPunctApost,
        hint: 'Check that the apostrophe replaces the missing *o* in *-n\'t* contractions and never splits *n* from before.',
        stem: 'Which sentence places all apostrophes correctly?',
        choices: [
          'The delivery team ca\'nt unload Bay 3 until the mechanic clears the ramp.',
          'We couldn\'t print the labels because the printer wouldn\'t connect.',
          'Please do\'nt stack heavy cartons above the red safety line.',
          'Drivers wo\'nt receive weekend keys without a signed form.'
        ],
        answer: 1,
        coach: [
          'Write *can\'t* (apostrophe between *n* and *t*), not *ca\'nt*.',
          null,
          'Write *don\'t* (apostrophe between *n* and *t*), not *do\'nt*.',
          'Write *won\'t* (apostrophe between *n* and *t*), not *wo\'nt*.'
        ],
        explain: 'In **couldn\'t** and **wouldn\'t**, the apostrophe sits directly between *n* and *t* where the *o* of *not* was omitted.'
      },
      {
        type: 'dropdown', skill: sPunctCaps,
        stem: 'Choose the correct option for each menu in this college program memo.\n\nClasses in the evening trade track start Monday. [[0]] can register for [[1]] at the advising desk. Thank you, [[2]] for guiding students through enrollment and posting local [[3]] schedules.',
        blanks: [
          { options: ['evening students', 'Evening students', 'Evening Students'], answer: 1 },
          { options: ['general chemistry 101', 'General Chemistry 101', 'General chemistry 101'], answer: 1 },
          { options: ['Advisor,', 'advisor,', 'Advisor'], answer: 0 },
          { options: ['hindu holiday', 'Hindu holiday', 'Hindu Holiday'], answer: 1 }
        ],
        explain: '**Menu 1:** Because a period comes right before the menu, **Evening** must start with a capital letter while *students* stays lowercase. **Menu 2:** Specific numbered courses (**General Chemistry 101**) capitalize their main words. **Menu 3:** Direct-address title (**Advisor,**) is capitalized when speaking to the person directly and takes a closing comma. **Menu 4:** Names of religions (**Hindu**) are capitalized while *holiday* stays lowercase.'
      }
    ]
  });

  /* ======================================================================
     Lesson 9: Paragraph Organization, Style, and Mixed Editing (Capstone)
     ====================================================================== */
  const P_STYLE_OPENING = `**Draft Memo** · Oakridge Supply

(1) Starting Monday, all Oakridge Supply drivers must submit mileage logs on the shared tablet before leaving the lot. (2) Our old paper clipboard system was basically totally messed up in a big way and wasted tons of time every single week. (3) The break room coffee maker was also replaced with a larger machine on Tuesday. (4) If the tablet screen freeze, drivers should call dispatch right away.`;

  const D_CLINIC_DRAFT = `**Draft Memo** · Pinewood Clinic · Patient Portal Launch

(1) [Topic sentence needed here.] (2) Patients can view lab results online within 24 hours instead of waiting for a mailed copy. (3) They can also send refill requests directly to their nurse at any hour of the day. (4) The waiting room magazine rack was moved closer to the north window on Wednesday. (5) Using these online tools saves front-desk staff more than six hours of phone calls each week.`;

  const D_WAREHOUSE_DRAFT = `**Draft Policy** · Ridgecrest Manufacturing · Assembly Eye Protection

(1) Starting May 1, safety goggles will be required in every assembly bay at Ridgecrest Manufacturing. (2) Two near-miss incidents last quarter showed that tiny metal shavings can bounce well past the grinding stations. (3) Wearing wrap-around goggles protects workers' eyes without slowing down assembly work. (4) Clean pairs in three sizes are stocked beside the Bay 1 time clock at the start of every shift. (5) Used goggles should be dropped into the green sanitizing bin before you leave the floor. (6) Maintenance staff disinfect and repackage every bin overnight so fresh pairs are ready by 6:00 a.m.`;

  const sEditOrg = 'Organize and unify paragraphs';
  const sEditSplit = 'Split or combine paragraphs cleanly';
  const sEditStyle = 'Choose formal tone, precision, and conciseness';
  const sEditMixed = 'Edit mixed-skill workplace documents';

  L({
    id: 'r-editing-style', guided: true,
    examples: {
      [sEditOrg]: 'Topic sentences, unity, and order',
      [sEditSplit]: 'Splitting and combining paragraphs',
      [sEditStyle]: 'Formal tone, precision, and conciseness',
      [sEditMixed]: 'Mixed-skill editing in action'
    },
    objectives: [
      'Choose a strong topic sentence, order ideas logically, and remove off-topic details',
      'Decide when to split a long paragraph or combine short paragraphs',
      'Revise drafts for formal workplace tone, precise wording, and conciseness',
      'Edit mixed-skill GED drop-down menus where multiple grammar and style rules interact'
    ],
    body: `
      **Quick check** · Which sentence does **not** belong in a paragraph about morning loading-dock safety rules:
      *(A) Drivers must wear reflective vests in Bay 1. (B) Wheel chocks must be placed before unloading any trailer. (C) The break room microwave was replaced last Thursday.*

      :::solution Check your answer
      **Sentence C.** Even if the microwave detail is completely true, it has nothing to do with loading-dock safety rules. Good paragraphs cut off-topic facts.
      :::

      On the GED Reasoning Through Language Arts test—and in real workplace emails, memos, and your Extended Response essay—correct commas and verbs are only part of the job. Editors also decide how paragraphs should be organized, which sentences stay on topic, when to keep tone professional and concise, and how to fix **multiple grammar and style rules inside a single drop-down menu**.

      Read this rough draft memo from Oakridge Supply and predict **three edits** it needs before anyone sends it out:

      > ${P_STYLE_OPENING}

      :::solution Check your prediction
      Look closely at three trouble spots: (1) sentence 2 uses casual slang and wordy filler (*"basically totally messed up in a big way"*), (2) sentence 3 jumps off topic to the break room coffee maker, and (3) sentence 4 has a subject-verb agreement error (*tablet screen freeze*). You'll assemble the complete polished memo at the end of this lesson.
      :::

      If you watch the video, listen for how checking topic, tone, and sentence mechanics in order helps you solve complex editing questions without missing a hidden flaw.

      {{video}}

      ## Topic sentences, unity, and order

      A **topic sentence** states the single main idea of a paragraph, **paragraph unity** means every sentence directly develops that idea, and **logical order** arranges sentences using clear time, cause-and-effect, or transition cues. Checking all three keeps workplace readers from stumbling over sudden topic detours or scrambled steps.

      Why does a true fact sometimes need to be cut from a draft? A detail can be 100% factual yet still break paragraph unity if it belongs to a completely different subject.

      | Organization check | What to look for | Strong editing move |
      |---|---|---|
      | **Topic sentence** | Covers every valid detail in the paragraph without being too narrow (one detail) or too broad (the whole industry). | Pick the sentence that names both the subject and the paragraph's main point. |
      | **Unity** | Does every sentence support the topic sentence? | Delete any sentence that drifts to an unrelated topic, even if it is interesting or true. |
      | **Logical order** | Check time words (*first, next, before, afterward*) and reference words (*this change, these steps, however*). | Put steps in time order, problems before solutions, and any noun *before* a pronoun that refers back to it. |

      :::example Fixing unity and order in a customer notice
      > (1) Our billing portal crashed briefly on Tuesday morning. (2) The break room vending machine also ran out of bottled water. (3) Once service returned, all pending payments processed normally. (4) Engineers traced the outage to a power surge at 8:15 a.m.

      - **Unity:** Sentence 2 (the vending machine) has nothing to do with the billing portal outage—**delete it**.
      - **Order:** Sentence 4 explains *why* the crash in sentence 1 happened, and sentence 3 starts with *"Once service returned"* (after the outage). Moving sentence 4 right after sentence 1 gives clean time order: crash → cause → recovery.
      :::

      {{check:0}}

      {{check:1}}

      ## Splitting and combining paragraphs

      A **paragraph split** divides a long block of text right where the focus shifts to a new subtopic, step, or speaker, while **combining paragraphs** merges short, choppy one- or two-sentence paragraphs that actually develop the exact same point. Balancing paragraph breaks makes multi-sentence memos easy to scan on a screen or printed notice board.

      Why avoid both giant wall-of-text paragraphs and tiny disconnected one-sentence paragraphs? Readers use paragraph breaks as visual signposts showing where one job ends and the next begins.

      | Decision | When to do it | Example clue |
      |---|---|---|
      | **Split a paragraph** | The writer moves from *why a policy changed* to *how to follow it*, jumps to a new time/place, or changes speakers. | Sentences 1–3 cover *schedule changes*; Sentence 4 begins *"To request an exemption, fill out..."* → **Split before Sentence 4.** |
      | **Combine paragraphs** | Two short paragraphs next to each other explain the *same* rule, reason, or group of examples. | Paragraph 1 gives one benefit of bike racks; Paragraph 2 (one sentence) adds a second benefit of bike racks → **Combine them.** |

      :::example Finding the clean split point
      > (1) Starting June 1, Ridgeway Apartments will move all recycling carts from the front sidewalk to the gated alley behind Building B. (2) Keeping the carts off the sidewalk clears space for wheelchairs and strollers. (3) It also prevents wind from blowing loose paper onto the street. (4) To reach the alley gate, use the four-digit keypad beside the side door. (5) Your apartment's new gate code will arrive in next week's email.

      Sentences 1–3 explain **what is changing and why**. Sentences 4–5 shift cleanly to **how residents access the new gate**. The natural place to split into a second paragraph is **right before sentence 4**.
      :::

      {{check:2}}

      ## Formal tone, precision, and conciseness

      **Formal tone** uses respectful, objective wording appropriate for workplaces and academic writing (free of slang, exaggeration, or clichés), **precision** replaces vague fillers (*stuff, things, nice, huge mess*) with exact terms, and **conciseness** removes repeated or padded phrases (*due to the fact that, at this point in time*) without cutting real meaning. Mastering these three style habits improves both GED drop-down answers and your own Extended Response writing.

      Why isn't the shortest choice *always* the right choice? Conciseness trims empty padding—it never deletes important facts, deadlines, or safety rules from the original sentence.

      | Style problem | Weak draft | Strong revision |
      |---|---|---|
      | **Slang or cliché** | We need to **get our act together** and **hit the ground running** with the new forms. | Staff must **adopt the updated intake forms immediately**. |
      | **Vague filler** | There was a **big weird issue with the thing** in Bay 3. | Mechanics reported a **hydraulic fluid leak in Lift 3**. |
      | **Wordy padding** | **Due to the fact that** the dock is wet **at this point in time**, walk slowly. | **Because** the dock is wet **now**, walk slowly. |
      | **Redundant pairs** | **Each and every** worker must review **past history** and **collaborate together**. | **Every** worker must review the **history** and **collaborate**. |

      :::example Trimming wordiness without losing meaning
      > Original: *In order to make sure we avoid having any accidental late fees at the end of the month, all invoices must be approved by Ms. Vance before 4:00 p.m. on Friday.*

      - **Too wordy:** keeps *"In order to make sure we avoid having any accidental..."*
      - **Too short (drops meaning):** *"All invoices must be approved before Friday."* (Deletes **who** approves them, **4:00 p.m.**, and **why**!)
      - **Best concise revision:** *"To avoid late fees, Ms. Vance must approve all invoices before 4:00 p.m. Friday."* Every real fact stays; only padding is cut.
      :::

      ### Where did this go off track?

      {{check:3}}

      {{check:4}}

      ## Mixed-skill editing in action

      **Mixed-skill editing** means checking a single drop-down blank for two or three different rules at once—such as sentence boundaries, capitalization after a period, verb tense or agreement, pronoun matching, parallel structure, and formal conciseness. Real GED language drop-downs rarely announce which rule they are testing, so a fast four-pass check keeps you from picking a tempting "half-fixed" distractor.

      Why do half-fixed options fool careful readers? Once you spot and fix the obvious comma splice in Option A, it is easy to stop checking—missing a lowercase letter after a period or a sneaky verb disagreement inside that same option.

      :::steps Four-pass check for mixed drop-downs
      1. **Boundaries and punctuation:** Read both sides of the menu. Avoid run-ons, comma splices, fragments, and stray commas inside compound predicates.
      2. **Capitals and apostrophes:** If a period sits just before the blank, capitalize the first word. Verify contractions (*can't, it's, there's*) and possessives.
      3. **Core grammar:** Check subject-verb agreement, verb tense/conditional *if*-clauses, pronoun agreement/case (*who/whom*), and dangling modifiers/parallelism.
      4. **Style and meaning:** Reject slang, wordy filler, and options that quietly drop an important fact or flip cause and effect.
      :::

      > [!warn] Common traps on mixed editing menus
      > - **The half-fixed choice.** One option fixes the comma splice yet keeps a subject-verb error (*"There's three..."*) or a lowercase word right after a period.
      > - **The wordy "official" choice.** Long phrases like *due to the fact that* or *each and every* sound serious but lose points to shorter standard options.
      > - **The over-trimmed choice.** A short option that deletes a key fact, number, or condition is wrong even when its grammar is clean.

      :::example Unpacking a three-rule menu
      > Our clinic added Saturday hours last month. [[0]] many evening slots available now.

      Suppose the menu offers:
      - *A. Wait times fell, there are* → Comma splice!
      - *B. Wait times fell. there are* → Missing capital letter on *there* after the period!
      - *C. Wait times fell. There's* → *There's* (*There is*) disagrees with plural *many evening slots*!
      - *D. Wait times fell. There are* → **Passes all three:** period ends sentence 1, *There* starts with a capital letter, and *are* agrees with plural *slots*.
      :::

      {{check:5}}

      ## Back to the Oakridge Supply memo

      Return to the rough Oakridge Supply draft from the start of the lesson and choose the revision that fixes its off-topic detail, informal style, and agreement error all together.

      {{check:6}}
    `,
    checks: [
      {
        type: 'mc', skill: sEditOrg,
        stimulus: `Paragraph draft:\n\n[Topic sentence needed here.] Replacing older halogen bulbs with LED fixtures cut warehouse lighting electricity use by 38 percent in six months. Motion sensors in storage aisles now turn lights off automatically whenever no forklift enters for ten minutes. Staff members also turn off break room monitors at the end of every shift.`,
        hint: 'Pick a sentence that covers *all three* examples (LED bulbs, motion sensors, turning off monitors) without drifting outside the warehouse.',
        stem: 'Which sentence works best as the **topic sentence** for this paragraph?',
        choices: [
          'Installing bright LED bulbs in overhead fixtures is the only way a warehouse can lower monthly power bills.',
          'Electric utilities across the country have raised commercial rates sharply over the past decade.',
          'Simple lighting and equipment habits have lowered our warehouse electricity use.',
          'Motion sensors save energy whenever warehouse storage aisles sit empty for long stretches.'
        ],
        answer: 2,
        coach: [
          'Saying LED bulbs are *the only way* ignores motion sensors and turning off monitors.',
          'National electric rates go far beyond what this single warehouse paragraph discusses.',
          null,
          'Motion sensors cover only one sentence in the paragraph, not LEDs or break room monitors.'
        ],
        why: [
          'Too narrow and inaccurate (*only way* contradicts the other two examples).',
          'Too broad and off-topic—national utility rates are never discussed in the paragraph.',
          'Correct. Covers LED fixtures, motion sensors, and equipment shutoff under one clear main point.',
          'Too narrow—covers only the motion-sensor detail.'
        ],
        explain: 'A strong topic sentence covers **every** supporting detail in the paragraph. Choice C captures both lighting changes (LEDs and sensors) and monitor shutoffs. Choice D is the tempting narrow trap: it sounds specific, yet leaves out two of the three sentences.'
      },
      {
        type: 'drag', skill: sEditOrg,
        hint: 'Follow the time clues: *First*, *Next*, *After diluting...*, and *Finally*.',
        stem: 'Arrange these four workplace safety sentences in **logical order** from first to last.',
        items: [
          'After diluting the solution, wipe down the stainless-steel prep tables.',
          'Finally, rinse the empty bucket and log the cleaning time on the chart.',
          'First, inspect the safety seal on the chemical drum before opening it.',
          'Next, pour the cleaner slowly into the labeled mixing bucket.'
        ],
        targets: [{ label: 'First to last (logical order)', answer: [2, 3, 0, 1], ordered: true }],
        explain: 'Time-order words make the exact sequence clear: **First**, inspect the seal (item 3); **Next**, pour into the mixing bucket (item 4); **After diluting the solution**, wipe down the tables (item 1); **Finally**, rinse the bucket and log the time (item 2).'
      },
      {
        type: 'mc', skill: sEditSplit,
        stimulus: `**Draft Memo** · Clearview Transit · Route Cards\n\n(1) Starting Monday, all bus operators will carry updated laminated route cards on evening runs. (2) Last month's construction detours made the older paper sheets outdated and hard to read in dim cab lighting. (3) The new cards highlight every temporary stop in bright yellow ink. (4) Drivers can pick up their new set at the dispatcher window between 5:30 a.m. and 7:00 p.m. (5) Please sign the roster sheet when taking a card so spare copies stay accounted for.`,
        hint: 'Look for where the memo stops explaining *why the cards changed* and shifts to *how drivers pick them up*.',
        stem: 'If this memo is divided into two clear paragraphs, where should the **second paragraph** begin?',
        choices: [
          'Before sentence 3',
          'Before sentence 4',
          'Before sentence 5',
          'Do not split; all five sentences belong in one paragraph'
        ],
        answer: 1,
        coach: [
          'Sentence 3 still describes what the new cards look like and why they help.',
          null,
          'Sentence 4 already began the pickup instructions—splitting before sentence 5 breaks those instructions in half.',
          'Separating the background/purpose (1–3) from pickup instructions (4–5) helps drivers scan directions quickly.'
        ],
        why: [
          'Sentence 3 continues describing the new cards themselves.',
          'Correct. Sentences 1–3 introduce the new cards and why they changed; sentences 4–5 give pickup steps.',
          'Splitting before sentence 5 strands sentence 4 (pickup time/window) inside the background paragraph.',
          'Splitting at the shift from background to action steps makes the memo much easier to scan.'
        ],
        explain: 'Sentences 1–3 focus on **what the new cards are and why they were updated**, while sentences 4–5 shift to **how and where drivers collect them**. Starting Paragraph 2 at **sentence 4** cleanly separates background from action steps.'
      },
      {
        type: 'mc', skill: sEditStyle,
        stimulus: 'Original rule: *All delivery drivers must inspect hydraulic brake lines and tire tread before leaving the yard each morning.*\n\nLearner revision: *All drivers must inspect trucks daily.*',
        hint: 'Compare what important safety specifics disappeared in the learner\'s short version.',
        stem: 'A learner chose *"All drivers must inspect trucks daily"* because it is the shortest choice. Why is that revision **weak**?',
        choices: [
          'It cuts essential facts—removing *hydraulic brake lines*, *tire tread*, and *before leaving the yard*.',
          'It uses informal slang instead of formal workplace wording.',
          'It creates a subject-verb agreement error with *drivers*.',
          'It introduces a comma splice.'
        ],
        answer: 0,
        coach: [
          null,
          '*Inspect trucks daily* is formal wording—the flaw is what key information is missing.',
          '*Drivers must inspect* agrees properly.',
          'There is only one clause and no comma.'
        ],
        why: [
          'Correct. Conciseness trims empty filler, never critical items (*brake lines, tire tread*) or timing (*before leaving the yard*).',
          'The wording is plain and formal, not slang.',
          'Subject-verb agreement is correct.',
          'There is no comma splice.'
        ],
        explain: 'Good conciseness removes wasted words without erasing real meaning. Dropping **hydraulic brake lines, tire tread,** and **before leaving the yard** leaves drivers unsure *what* to check and *when*.'
      },
      {
        type: 'mc', skill: sEditStyle,
        stimulus: 'Draft email line: *If you guys run into any crazy issues with the new thingamajig, give Sam a shout ASAP.*',
        hint: 'Replace slang (*you guys, crazy issues, thingamajig, give... a shout ASAP*) with exact, polite workplace wording.',
        stem: 'Which revision best matches **formal workplace tone and precision**?',
        choices: [
          'If you folks hit any kind of wild snag with the new handheld gadget, holler at Sam right away.',
          'If you guys encounter weird problems with the new machine in Bay 2, reach out to Sam soon.',
          'If staff members notice issues with the thing in Bay 2, please tell Sam.',
          'If you experience technical problems with the new barcode scanner, please notify Sam immediately.'
        ],
        answer: 3,
        coach: [
          '*Folks, wild snags, gadget,* and *holler* remain casual slang.',
          '*You guys* and *weird problems* are still overly informal and vague.',
          '*The thing in Bay 2* stays vague instead of naming the exact device.',
          null
        ],
        why: [
          'Replaces one set of slang with another (*wild snags, holler*).',
          'Keeps casual *you guys* and vague *weird problems*.',
          'Leaves the vague noun *thing* and drops the urgency (*ASAP / immediately*).',
          'Correct. Uses formal, courteous wording and names the exact device (*barcode scanner*) and urgency (*immediately*).'
        ],
        explain: 'Choice D removes casual filler and vague nouns (*thingamajig*) and uses precise, respectful workplace language (**experience any technical problems**, **new barcode scanner**, **notify Sam immediately**).'
      },
      {
        type: 'dropdown', skill: sEditMixed,
        hint: 'Blank 0: boundary + capital letter + *there are*. Blank 1: keep *will* out of *if*-clauses and keep *you* consistent. Blank 2: concise, formal parallel noun phrase.',
        stem: 'Choose the best option for each menu in this workplace notice.\n\n**Notice** · Harborview Logistics\n\nThe west loading gate closes at 6:00 [[0]] two night-shift attendants stationed at Gate B. If [[1]] after 6:00 p.m., you must check in at the Gate B desk. Drivers must submit signed trip sheets, fuel receipts, and [[2]] before clocking out.',
        blanks: [
          { options: ['p.m., there are', 'p.m. there are', 'p.m. There\'s', 'p.m. There are'], answer: 3 },
          { options: ['one arrives', 'you will arrive', 'you arrive', 'one will arrive'], answer: 2 },
          { options: ['reporting vehicle damage', 'reports of vehicle damage', 'reports about any bad truck stuff', 'reports that document vehicle damage'], answer: 1 }
        ],
        explain: '**Menu 1:** Ends sentence 1 with a period, starts sentence 2 with a capital **T**, and uses **There are** to match plural *two night-shift attendants* (*There\'s* = *There is*). **Menu 2:** Matches **you** in the main clause (no *one -> you* shift) and uses present tense **arrive** inside the *if*-clause (no *will*). **Menu 3:** Uses **reports of vehicle damage**—a concise, formal noun phrase parallel with *signed trip sheets* and *fuel receipts*.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_STYLE_OPENING, skill: sEditMixed,
        reflect: 'Which three problems did you fix—unity, tone/wordiness, and grammar—and how did checking one at a time prevent mistakes?',
        hint: 'Cut the off-topic coffee maker sentence, replace *"basically totally messed up in a big way"*, and fix *"screen freeze"* to *"screen freezes"*.',
        stem: 'Which revision best edits the opening Oakridge Supply memo?',
        choices: [
          'Starting Monday, all Oakridge Supply drivers must submit mileage logs on the shared tablet before leaving the lot. Our old paper clipboard system was basically totally messed up and wasted time every week. If the tablet screen freezes, drivers should call dispatch right away.',
          'Starting Monday, all Oakridge Supply drivers must submit mileage logs on the shared tablet before leaving the lot. Our old paper clipboard system was unreliable and wasted staff time each week. If the tablet screen freezes, drivers should call dispatch right away.',
          'Starting Monday, all Oakridge Supply drivers must submit mileage logs on the shared tablet before leaving the lot. Our old paper clipboard system was unreliable and wasted staff time each week. The break room coffee maker was also replaced Tuesday. If the tablet screen freeze, call dispatch right away.',
          'Starting Monday, all Oakridge Supply drivers must submit mileage logs on the shared tablet before leaving the lot. Our old paper clipboard system was unreliable and wasted staff time each week. If the tablet screen freeze, drivers should call dispatch right away.'
        ],
        answer: 1,
        coach: [
          'That cuts the coffee maker sentence and fixes *freezes*, yet leaves casual wordiness (*basically totally messed up*).',
          null,
          'That keeps the off-topic coffee maker sentence and the agreement error (*screen freeze*).',
          'That fixes the tone and unity, yet misses the agreement error in sentence 4 (*screen freeze* -> *screen freezes*).'
        ],
        explain: 'Choice B solves all three problems: it removes the off-topic coffee maker sentence, replaces slang and wordy filler with **unreliable and wasted staff time each week**, and fixes subject-verb agreement (**screen freezes**).'
      }
    ],
    keyPoints: [
      'A strong topic sentence covers all valid details in the paragraph—neither too narrow nor too broad.',
      'Delete off-topic details even when they are true, and check time/transition clues for sentence order.',
      'Split a paragraph where the topic shifts (such as background to instructions); combine tiny paragraphs that share one point.',
      'Replace slang and vague fillers with precise formal terms, and trim padding without deleting essential facts.',
      'On mixed drop-downs, check all four passes: boundaries, capitalization/apostrophes, grammar, and formal concise style.'
    ],
    quiz: [
      {
        type: 'dropdown', skill: sEditMixed, followUp: true,
        stem: 'Choose the best option for each menu in this store email.\n\n**Email** · Maple Grove Hardware · Spring Sale Setup\n\nOur spring garden sale begins Friday [[0]] two delivery crates are still missing. All garden-center associates should wear gloves while unloading mulch. After stacking the bags, [[1]] before noon. Please lock the greenhouse gate, turn off the hose, and [[2]] before clocking out.',
        blanks: [
          { options: ['morning, however,', 'morning, therefore,', 'morning; however,', 'morning; therefore,'], answer: 2 },
          { options: ['the wooden pallets should be swept clean', 'associates should sweep the wooden pallets', 'every wooden pallet has been swept by associates', 'you ought to go ahead and sweep the wooden pallets'], answer: 1 },
          { options: ['tidy up all the messy stuff around the registers', 'sweeping the register counter', 'sweep the register counter', 'make sure that you sweep the register counter area'], answer: 2 }
        ],
        explain: '**Menu 1:** Two complete thoughts joined by *however* need a **semicolon** before *however* (no comma splice) and a contrast link rather than *therefore*. **Menu 2:** Who stacked the bags? **Associates** must follow the comma to fix the dangling modifier, while avoiding a *you* shift, past-tense shift, and filler (*go ahead and*). **Menu 3:** **Sweep the register counter** is formal, concise, and parallel with *lock...* and *turn off...*.'
      },
      {
        type: 'mc', stimulus: D_CLINIC_DRAFT, skill: sEditOrg, followUp: true,
        hint: 'Find the topic sentence that covers lab results, refill requests, and saved staff phone hours.',
        stem: 'Which sentence should be placed in blank (1) as the **topic sentence** of the Pinewood Clinic memo?',
        choices: [
          'Clinic staff spend many hours answering routine patient phone calls every day.',
          'Patients often dislike waiting up to a full week for printed lab test copies.',
          'Pinewood Clinic\'s new online patient portal saves time for patients and staff.',
          'Health care clinics across the entire state are investing heavily in modern digital software platforms.'
        ],
        answer: 2,
        coach: [
          'That covers only sentence 5 (staff phone hours) and misses lab results and refill requests.',
          'That covers only sentence 2 (lab results) and leaves out refills and staff savings.',
          null,
          'That reaches far beyond Pinewood Clinic to clinics across the whole state.'
        ],
        why: [
          'Too narrow—covers only the staff phone-time detail.',
          'Too narrow—focuses only on waiting for lab copies.',
          'Correct. Covers patient convenience (labs and refills) and staff efficiency.',
          'Too broad—discusses clinics statewide rather than Pinewood Clinic.'
        ],
        explain: 'Choice C names **Pinewood Clinic\'s new online patient portal** and previews benefits for **both patients and staff**, tying together lab results (2), refill requests (3), and reduced phone hours (5). Choice D is the classic too-broad distractor.'
      },
      {
        type: 'mc', stimulus: D_CLINIC_DRAFT, skill: sEditOrg,
        hint: 'Ask which detail has nothing to do with the online patient portal.',
        stem: 'Which sentence breaks paragraph unity and should be **deleted** from the Pinewood Clinic memo?',
        choices: ['Sentence 2', 'Sentence 3', 'Sentence 4', 'Sentence 5'],
        answer: 2,
        coach: [
          'Sentence 2 directly shows a patient benefit of the new portal.',
          'Sentence 3 gives a second key feature of the online portal.',
          null,
          'Sentence 5 explains the benefit of the online portal for front-desk staff.'
        ],
        why: [
          'Supports the portal topic directly.',
          'Supports the portal topic directly.',
          'Correct. Moving the waiting room magazine rack is unrelated to the online patient portal.',
          'Supports the portal topic by showing reduced staff call volume.'
        ],
        explain: 'Sentence 4 (**The waiting room magazine rack was moved...**) is completely off-topic in a paragraph about launching an online patient portal and should be deleted.'
      },
      {
        type: 'mc', stimulus: D_WAREHOUSE_DRAFT, skill: sEditSplit, followUp: true,
        hint: 'Find where the memo stops explaining *why goggles are required* and starts explaining *how to get and clean them*.',
        stem: 'To give the Ridgecrest Manufacturing policy a clear two-paragraph structure, where should the writer **split** the memo?',
        choices: [
          'After sentence 1',
          'After sentence 2',
          'After sentence 3',
          'After sentence 4'
        ],
        answer: 2,
        coach: [
          'Sentences 2 and 3 continue explaining why goggles are required.',
          'Sentence 3 still explains the protection benefit of wearing goggles, belonging with sentences 1–2.',
          null,
          'Sentence 4 already introduces where clean goggles are stocked—splitting after 4 breaks the pickup/return steps apart.'
        ],
        why: [
          'Splits the policy rule from its safety reasons.',
          'Leaves sentence 3 (why goggles protect eyes) separated from the policy and grouped with locker/bin procedures.',
          'Correct. Sentences 1–3 cover the new requirement and its safety rationale; sentences 4–6 cover pickup, drop-off, and sanitizing.',
          'Splits the pickup step (4) from the return/sanitizing steps (5–6).'
        ],
        explain: 'Sentences 1–3 explain **the policy and why it is needed**; sentences 4–6 shift cleanly to **pickup, drop-off, and sanitizing procedures**. Splitting **after sentence 3** creates two focused paragraphs.'
      },
      {
        type: 'mc', skill: sEditStyle, followUp: true,
        hint: 'Replace slang (*thanks a bunch, hanging in there, giant mess*) with courteous, exact workplace wording.',
        stem: 'Which revision best fixes the informal, vague phrasing in this customer follow-up email?\n\n*Thanks a bunch for hanging in there while we sorted out the giant mess with your delivery.*',
        choices: [
          'Thank you for your patience while we resolved the delay with your shipment.',
          'Thanks a lot for sticking around while we fixed up the big problem with all of your stuff.',
          'We appreciate your patience while waiting during the delivery.',
          'Thank you kindly for chilling out while our crew dealt with that huge shipping headache today.'
        ],
        answer: 0,
        coach: [
          null,
          '*Thanks a lot, fixed up,* and *your stuff* stay informal and vague.',
          'Dropping *while we resolved the delay* removes key context and feels abrupt.',
          '*Chilling out* and *shipping headache* remain casual slang.'
        ],
        why: [
          'Correct. Respectful, precise, and professional workplace tone.',
          'Keeps slang and vague wording (*big problem, your stuff*).',
          'Too abrupt and removes the acknowledgment that a delivery problem was resolved.',
          'Uses casual slang (*chilling out, headache*).'
        ],
        explain: 'Choice A replaces slang (*thanks a bunch, hanging in there, giant mess*) with clear, courteous workplace language: **Thank you for your patience while we resolved the delay with your shipment.**'
      },
      {
        type: 'mc', skill: sEditStyle,
        hint: 'Replace *Due to the fact that* and *at this point in time* while keeping *north*, *south desk*, and *within 48 hours of their scheduled appointment*.',
        stem: 'Which revision removes **wordiness** without losing any important information?\n\n*Due to the fact that the north elevator is out of service at this point in time, all visitors must check in at the south desk within 48 hours of their scheduled appointment.*',
        choices: [
          'Because the north elevator is out of service, check in.',
          'Due to the fact that the north elevator is currently out of service right now, all visitors must check in at the south desk within 48 hours of their scheduled appointment.',
          'Since the elevator is out of service, all visitors must check in at the south desk.',
          'Because the north elevator is out of service, all visitors must check in at the south desk within 48 hours of their scheduled appointment.'
        ],
        answer: 3,
        coach: [
          'That deletes *north*, *south desk*, and *within 48 hours of their scheduled appointment*.',
          '*Due to the fact that* and *currently... right now* repeat the same idea wordily.',
          'That cuts *north* and *within 48 hours of their scheduled appointment*.',
          null
        ],
        why: [
          'Over-trimmed: loses location and deadline facts.',
          'Wordy (*Due to the fact that*, *currently... right now*) even though every fact is included.',
          'Over-trimmed: drops which elevator and the 48-hour rule.',
          'Correct. Replaces bloated phrases (*Due to the fact that*, *at this point in time*) with *Because* while keeping every fact.'
        ],
        explain: 'Choice D cuts empty padding (**Due to the fact that** → **Because**; **at this point in time** removed) while preserving every real fact, including **north elevator**, **south desk**, and **within 48 hours of their scheduled appointment**.'
      },
      {
        type: 'dropdown', skill: sEditMixed,
        stem: 'Choose the best option for each menu in this workplace notice.\n\n**Notice** · Brookside Laundry Services\n\nLast week, our boiler crew replaced two worn [[0]] have run smoothly since Thursday. All morning drivers [[1]] sign the steam log before starting their routes. Please fold clean linens [[2]] before noon.',
        blanks: [
          { options: ['valves, the new pumps', 'valves. the new pumps', 'valves. The new pumps', 'valves. The new pump'], answer: 2 },
          { options: ['are suppose to', 'are supposed to', 'supposed to', 'try and'], answer: 1 },
          { options: ['neatly, and stack them on Rack B', 'neatly and stack them on Rack B', 'neatly and stacking them on Rack B', 'neatly and stack them on Rack B together at once'], answer: 1 }
        ],
        explain: '**Menu 1:** Separates the two complete sentences with a period, capitalizes **The**, and matches plural *pumps* to *have* (**valves. The new pumps**). **Menu 2:** Standard usage requires **are supposed to** (keep the helper *are* and the *-d* on *supposed*, never *try and*). **Menu 3:** Uses **neatly and stack them on Rack B**—no unnecessary comma inside a compound predicate (*fold... and stack...*), parallel verb form, and concise wording.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sEditOrg,
        stimulus: `Paragraph draft:\n\n[Topic sentence needed here.] Outgoing leads now write down any open repair tickets in the red binder before leaving. Incoming leads review that binder during the first five minutes of their shift so no urgent machine check gets missed. As a result, morning handoffs now take half as long as they did in January.`,
        hint: 'Choose a sentence that connects writing in the red binder, reviewing it, and faster handoffs.',
        stem: 'Which sentence works best as the **topic sentence** for this paragraph?',
        choices: [
          'Red three-ring binders cost far less than wireless digital tablets for small local repair shops.',
          'A written shift-handoff binder has made crew transitions faster and more reliable.',
          'Outgoing leads sometimes forget to inspect older equipment before leaving at closing time.',
          'January brought the coldest morning temperatures of our entire winter delivery season.'
        ],
        answer: 1,
        coach: [
          'The paragraph never compares binder costs with tablets.',
          null,
          'The paragraph highlights the binder\'s success, not outgoing leads forgetting checks.',
          'January weather has nothing to do with shift handoffs.'
        ],
        explain: 'Choice B introduces **the shift-handoff binder** and previews both **reliability** and **speed**, covering every detail in the paragraph.'
      },
      {
        type: 'mc', skill: sEditOrg,
        stimulus: `Draft notice:\n\n(1) Starting June 5, Route 18 buses will board passengers at Gate 4 instead of Gate 1. (2) Crews are resurfacing the pavement outside Gate 1 over the next three weeks. (3) The downtown library added four new evening study rooms last month. (4) Clear orange signs along the main walkway will guide riders directly to Gate 4.`,
        hint: 'Spot the sentence that drifts to a completely unrelated building.',
        stem: 'Which sentence breaks paragraph unity and should be **removed**?',
        choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
        answer: 2,
        coach: [
          'Sentence 1 states the main bus-gate change.',
          'Sentence 2 explains why Gate 1 is closed.',
          null,
          'Sentence 4 explains how riders will find Gate 4.'
        ],
        explain: 'Sentence 3 (**The downtown library added four new evening study rooms...**) is unrelated to the Route 18 boarding change and breaks paragraph unity.'
      },
      {
        type: 'mc', skill: sEditSplit,
        stimulus: `**Notice** · Maplewood Community Center\n\n(1) Our annual neighborhood job fair will return to the main gym on Thursday, May 15, from 10:00 a.m. to 2:00 p.m. (2) More than twenty-five local employers in health care, warehousing, and office support plan to conduct on-site interviews. (3) Free résumé reviews will also be available near the west bleachers throughout the event. (4) To reserve an early interview slot, bring three printed copies of your résumé and sign in at Table A before 9:45 a.m. (5) Visitors arriving by bus can exit at Cedar Avenue and enter through the gym side doors.`,
        hint: 'Find where the notice stops describing *what the fair offers* and shifts to *how attendees prepare and arrive*.',
        stem: 'Where should this notice split into **two paragraphs**?',
        choices: [
          'Before sentence 4',
          'Before sentence 2',
          'Before sentence 3',
          'Before sentence 5'
        ],
        answer: 0,
        coach: [
          null,
          'Sentence 2 continues introducing the job fair itself.',
          'Sentence 3 still describes what services the fair offers.',
          'Splitting before sentence 5 separates sign-in instructions (sentence 4) from arrival instructions (sentence 5).'
        ],
        explain: 'Sentences 1–3 describe **the event and what is offered**; sentences 4–5 tell attendees **how to prepare, check in, and arrive**. Splitting **before sentence 4** creates two balanced paragraphs.'
      },
      {
        type: 'mc', skill: sEditSplit,
        stimulus: `Draft flyer:\n\nParagraph 1: Building fire alarms are tested on the first Wednesday of every month at 10:00 a.m. Maintenance staff post lobby reminders two days before each drill so residents are prepared.\n\nParagraph 2: During an actual alarm, gather beside the flagpoles across Oak Street so floor captains can take attendance.\n\nParagraph 3: Remain at that flagpole meeting spot until fire officials give the all-clear signal.\n\nParagraph 4: Monthly pest inspections will take place next Tuesday between 1:00 and 4:00 p.m., and residents should clear space beneath kitchen sinks beforehand.`,
        hint: 'Look for two short paragraphs that belong to the **same** subtopic (waiting at the Oak Street meeting spot during an alarm) while other topics stay separate.',
        stem: 'Which two short paragraphs should be **combined** into one unified paragraph?',
        choices: [
          'Paragraphs 1 and 2',
          'Paragraphs 2 and 3',
          'Paragraphs 3 and 4',
          'Paragraphs 1 and 4'
        ],
        answer: 1,
        coach: [
          'Paragraph 1 is about monthly test schedules, while Paragraph 2 is about gathering during an actual alarm.',
          null,
          'Paragraph 4 introduces a completely separate topic (pest inspections).',
          'Alarm testing schedules (1) and pest inspections (4) are unrelated.'
        ],
        explain: 'Paragraphs 2 and 3 are both one-sentence rules about **gathering and waiting beside the Oak Street flagpoles during an actual alarm**, so combining them strengthens unity while keeping test schedules and pest inspections separate.'
      },
      {
        type: 'mc', skill: sEditStyle,
        stimulus: 'Draft report line: *Because our old supplier dropped the ball twice, we got stuck with a ton of complaints from angry folks.*',
        hint: 'Replace slang and idioms (*dropped the ball, got stuck with, a ton of, folks*) with calm, precise business wording.',
        stem: 'Which revision best creates a **formal, precise workplace tone**?',
        choices: [
          'Since our old vendor messed up twice in a row, we caught a bunch of flak from upset customers.',
          'After our previous supplier missed two scheduled deliveries, we received numerous customer complaints.',
          'Due to our supplier failing at stuff twice, we got a huge pile of bad feedback from people.',
          'Our old supplier dropped the ball twice, creating a mountain of customer headaches for our front desk.'
        ],
        answer: 1,
        coach: [
          '*Messed up* and *caught a bunch of flak* are casual slang.',
          null,
          '*Failing at stuff* and *a lot of bad feedback* remain vague and informal.',
          '*Dropped the ball* and *pile of... headaches* keep the informal idioms.'
        ],
        explain: 'Choice B states exact facts (**missed two scheduled deliveries**, **numerous customer complaints**) in a calm, professional tone.'
      },
      {
        type: 'mc', skill: sEditStyle,
        stimulus: 'Policy sentence: *In the event that each and every employee turns in his or her safety quiz prior to Friday at noon, we can finish the audit early.*',
        hint: 'Replace *In the event that*, *each and every*, and *prior to* concisely without dropping *Friday at noon* or *audit*.',
        stem: 'Which revision is the most **concise** while keeping the full meaning?',
        choices: [
          'If each and every employee turns in the safety quiz prior to Friday at noon, we can finish early.',
          'If employees turn in the safety quiz before Friday, we can finish the audit.',
          'If every employee submits the safety quiz before noon Friday, we can finish the audit early.',
          'In the event that every single employee turns in the safety quiz prior to Friday at noon, we can wrap up the audit early.'
        ],
        answer: 2,
        coach: [
          '*Each and every* and *prior to* remain wordy, and *the audit* was cut.',
          'Dropping *at noon* and *early* deletes important details.',
          null,
          '*In the event that* is wordy filler, and *wrap up* is informal.'
        ],
        explain: 'Choice C cuts wordy filler (**If** for *In the event that*; **every** for *each and every*; **before** for *prior to*) while keeping every real detail (**noon Friday**, **audit early**).'
      },
      {
        type: 'dropdown', skill: sEditMixed,
        stem: 'Choose the best option for each menu in this center notice.\n\n**Notice** · Westlake Career Center\n\nThe evening computer lab closes at 8:00 [[0]] twelve open workstations on Tuesday nights. Workstations are reserved for students [[1]] and completing practice exams.',
        blanks: [
          { options: ['p.m., there are', 'p.m. there are', 'p.m. There\'s', 'p.m. There are'], answer: 3 },
          { options: ['who are writing essays', 'whom are writing essays', 'who write essays', 'who are currently in the middle of writing essays'], answer: 0 }
        ],
        explain: '**Menu 1:** Ends sentence 1 with a period, starts sentence 2 with a capital **T**, and matches plural *twelve open workstations* with **There are** (not *There\'s*). **Menu 2:** Uses the subject pronoun **who** (*they are writing*), matches the *-ing* form of **completing** (**writing essays**), and avoids wordy filler.'
      },
      {
        type: 'mc', skill: sEditMixed,
        stimulus: 'Draft note: *After reviewing the inspection sheets, the broken ladder was tagged by Diego and placed out of service.*',
        hint: 'Fix the dangling modifier (*who reviewed the sheets?*) while keeping the verb tense consistent and the phrasing concise.',
        stem: 'Which revision fixes **both** the grammar error and the awkward passive phrasing?',
        choices: [
          'After reviewing the inspection sheets, Diego tagged the broken ladder and placed it out of service.',
          'After reviewing the inspection sheets, the broken ladder was tagged by Diego, and placed out of service.',
          'Reviewing all of the morning inspection sheets, the broken ladder was tagged and placed out of service by Diego.',
          'After reviewing the inspection sheets, Diego tags the broken ladder and placed it out of service.'
        ],
        answer: 0,
        coach: [
          null,
          '*The broken ladder* still follows the comma (dangling modifier), and the comma before *and placed* is wrong.',
          '*The broken ladder* still sits right after the comma, so it sounds as if the ladder reviewed the sheets.',
          '*Tags* (present) clashes with *placed* (past).'
        ],
        explain: 'Choice A places **Diego** right after the opening phrase (fixing the dangling modifier), uses consistent past verbs (**tagged... and placed...**), and avoids wordy passive phrasing.'
      }
    ]
  });
})();
