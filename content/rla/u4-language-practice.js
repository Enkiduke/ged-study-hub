/* Extra practice · Language Arts Unit 4. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u4-language.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------- r-sentences ---------- */
  P('r-sentences', [
    {
      type: 'dropdown', skill: 'Edit sentence boundaries in documents',
      hint: 'For each menu, decide whether the words on each side could stand alone as sentences.',
      stem: "Choose the correct option for each menu in this email to residents.\n\nHello residents,\n\nThe east elevator will be out of service from Monday through [[0]] be delivered on Wednesday. Until then, please use the west elevator or the [[1]] heavy items should call the front desk for help. We know this is an [[2]] thank you for your patience.",
      blanks: [
        { options: ['Thursday, the new cables will', 'Thursday. The new cables will', 'Thursday the new cables will', 'Thursday. Because the new cables will'], answer: 1 },
        { options: ['stairs. Residents carrying', 'stairs, residents carrying', 'stairs residents carrying'], answer: 0 },
        { options: ['inconvenience, we', 'inconvenience we', 'inconvenience, and we'], answer: 2 }
      ],
      explain: "**Menu 1:** *The east elevator will be out of service from Monday through Thursday* and *The new cables will be delivered on Wednesday* are both complete sentences, so a **period** goes between them. A comma alone makes a comma splice, no punctuation makes a run-on, and *Because the new cables will be delivered* is a fragment. **Menu 2:** *Until then, please use the west elevator or the stairs* is complete, and so is *Residents carrying heavy items should call the front desk*. Use a period. **Menu 3:** a **comma plus *and*** correctly joins two complete sentences. The comma-only choice is a comma splice."
    },
    {
      type: 'mc', skill: 'Fix sentence fragments',
      stimulus: "Notice draft: *Applications for the evening welding class are due Friday. Including a copy of your photo ID and proof of address.*",
      hint: 'Does the second word group have a subject and a full verb? A command can be a complete sentence.',
      stem: 'Which revision fixes the fragment correctly?',
      choices: [
        'Applications for the evening welding class are due Friday, include a copy of your photo ID and proof of address.',
        'Applications for the evening welding class are due Friday. Which must include a copy of your photo ID and proof of address.',
        'Applications for the evening welding class are due Friday. Include a copy of your photo ID and proof of address.',
        'Applications for the evening welding class are due Friday. Including a copy of your photo ID, and proof of address.'
      ],
      answer: 2,
      why: [
        '*Include a copy...* is a complete command, so joining it to the first sentence with only a comma makes a comma splice.',
        '*Which must include...* cannot stand alone after a period, so it is still a fragment.',
        'Correct. *Include a copy...* is a command with the subject *you* understood, so it is a complete sentence.',
        'This is still a fragment, and the comma before *and proof* splits a simple pair.'
      ],
      explain: "*Including a copy of your photo ID and proof of address* has no subject and no full verb, so it is a fragment. Changing *Including* to the command *Include* makes a complete sentence (the subject *you* is understood). Choice A fixes the fragment but creates a new error: two complete sentences joined by only a comma."
    },
    {
      type: 'mc', skill: 'Fix run-ons and comma splices',
      stimulus: "Comma splice: *The night bus no longer stops at Pine Avenue, riders should walk to the stop at Fifth Street.*",
      hint: 'Which choice joins the two complete sentences with a correct connector and keeps the meaning?',
      stem: 'Which revision correctly fixes the comma splice?',
      choices: [
        'The night bus no longer stops at Pine Avenue, therefore riders should walk to the stop at Fifth Street.',
        'The night bus no longer stops at Pine Avenue riders should walk to the stop at Fifth Street.',
        'The night bus no longer stops at Pine Avenue, although riders should walk to the stop at Fifth Street.',
        'The night bus no longer stops at Pine Avenue, so riders should walk to the stop at Fifth Street.'
      ],
      answer: 3,
      why: [
        '*Therefore* is not a FANBOYS word, so a comma before it still leaves a comma splice.',
        'Removing the comma turns the comma splice into a run-on.',
        '*Although* signals a contrast, but walking to Fifth Street is a result of the change, not a contrast.',
        'Correct. A comma plus *so* joins two complete sentences and shows the result.'
      ],
      explain: "Both halves are complete sentences. A **comma plus the FANBOYS word *so*** joins them and shows cause and effect: the stop moved, *so* riders walk to Fifth Street. *Therefore* after a comma is the classic trap. It would need a semicolon: *...Pine Avenue; therefore, riders...*"
    },
    {
      type: 'dropdown', skill: 'Edit sentence boundaries in documents',
      hint: 'Check both sides of each menu for a complete thought.',
      stem: "Choose the correct option for each menu in this memo.\n\n**To:** Packing Line Staff\n**Re:** Holiday overtime\n\nOvertime shifts for December are now posted on the board by the break [[0]] sign up by November 30. Shifts are assigned in the order people sign [[1]] get first pick. Dolores in payroll can answer questions about pay [[2]] in the office on Tuesdays and Thursdays.",
      blanks: [
        { options: ['room, please', 'room please', 'room. Please'], answer: 2 },
        { options: ['up, the earliest names', 'up, so the earliest names', 'up the earliest names'], answer: 1 },
        { options: ['rates. She is', 'rates, she is', 'rates. Who is'], answer: 0 }
      ],
      explain: "**Menu 1:** *Overtime shifts... are now posted on the board by the break room* and *Please sign up by November 30* are two complete sentences, so they need a **period**. **Menu 2:** a comma alone between *Shifts are assigned...* and *the earliest names get first pick* is a comma splice. Adding **so** after the comma joins them and shows the result. **Menu 3:** *She is in the office...* is complete. *Who is in the office...* after a period is a fragment, and the comma choice is a comma splice."
    },
    {
      type: 'multi', skill: 'Fix sentence fragments',
      hint: 'For each one, ask: who or what is doing something, and is the thought finished?',
      stem: 'Select **all** the word groups that are fragments.',
      choices: [
        'Remember to bring your insurance card to every appointment.',
        'The nurse who checked your blood pressure during the visit.',
        'Whenever the waiting room gets crowded on Monday mornings.',
        'The pharmacy closes early on Sundays.',
        'Hoping to get the refill before the weekend.'
      ],
      answer: [1, 2, 4],
      why: [
        'Not a fragment. It is a command, and the subject *you* is understood.',
        'Fragment. *The nurse* never gets a main verb; *checked* belongs to the describing part.',
        'Fragment. *Whenever* sets up a condition, but nothing finishes the thought.',
        'Not a fragment. *The pharmacy* is the subject and *closes* is the verb.',
        'Fragment. There is no subject, and *hoping* alone is not a full verb.'
      ],
      explain: "A complete sentence needs a subject, a verb, and a finished thought. The nurse sentence is a long subject with no main verb. *Whenever...* is a dependent clause with no main clause. *Hoping to get the refill...* has no subject or full verb. The first choice is a command (a complete sentence), and the pharmacy sentence is complete."
    },
    {
      type: 'mc', skill: 'Fix run-ons and comma splices',
      stimulus: "Run-on: *We unloaded the truck then we counted every pallet.*",
      hint: 'Is *then* one of the FANBOYS words (*for, and, nor, but, or, yet, so*)?',
      stem: 'Which revision correctly fixes the run-on?',
      choices: [
        'We unloaded the truck, then we counted every pallet.',
        'We unloaded the truck, and then we counted every pallet.',
        'We unloaded the truck then, we counted every pallet.',
        'We unloaded the truck, we then counted every pallet.'
      ],
      answer: 1,
      why: [
        '*Then* is not a FANBOYS word, so a comma before it is still a comma splice.',
        'Correct. The comma plus *and* joins the two complete sentences, and *then* keeps the time order.',
        'Moving the comma after *then* still leaves two sentences joined by only a comma.',
        'Moving *then* does not help; this is still two complete sentences joined by a comma.'
      ],
      explain: "*We unloaded the truck* and *we counted every pallet* are both complete sentences. *Then* is a time word, not a joining word, so it cannot connect them after a comma. Adding **and** fixes it: *We unloaded the truck, and then we counted every pallet.* A period would also work."
    },
    {
      type: 'dropdown', skill: 'Fix run-ons and comma splices',
      hint: 'Two complete sentences need a period, a semicolon, or a comma plus a FANBOYS word.',
      stem: "Choose the correct option for each menu in this letter.\n\nDear Mr. Abernathy,\n\nThank you for reporting the leak under your kitchen [[0]] plumber will visit on Thursday between 1 and 3 p.m. Please empty the cabinet [[1]] can reach the pipes quickly. The repair is covered by your home [[2]] will not receive a bill.",
      blanks: [
        { options: ['sink. Our', 'sink, our', 'sink our', 'sink; and our'], answer: 0 },
        { options: ['beforehand, he', 'beforehand so that he', 'beforehand. So that he'], answer: 1 },
        { options: ['warranty, you', 'warranty, so you', 'warranty you'], answer: 1 }
      ],
      explain: "**Menu 1:** *Thank you for reporting the leak under your kitchen sink* and *Our plumber will visit...* are complete sentences, so a **period** separates them. The comma is a comma splice, nothing is a run-on, and a semicolon should not be followed by *and*. **Menu 2:** *so that he can reach the pipes* explains the purpose and attaches to the sentence with no comma. The comma choice is a comma splice, and *So that he can reach the pipes quickly* after a period is a fragment. **Menu 3:** a **comma plus *so*** joins the two complete sentences and shows the result."
    },
    {
      type: 'mc', skill: 'Edit sentence boundaries in documents',
      stimulus: "**Flyer** · Maple Street Community Garden\n\n(1) The community garden will hold a workday on Saturday, April 12. (2) Volunteers should bring gloves and a water bottle. (3) Tools will be provided, anyone who has a wheelbarrow is welcome to bring it. (4) Lunch will be served at noon.",
      hint: 'Find the sentence that joins two complete thoughts with only a comma.',
      stem: 'Which change corrects sentence 3?',
      choices: [
        'Change *provided, anyone* to *provided. Anyone*.',
        'Change *provided, anyone* to *provided anyone*.',
        'Change *provided, anyone* to *provided, because anyone*.',
        'Change *anyone who has* to *anyone, who has*.'
      ],
      answer: 0,
      why: [
        'Correct. Sentence 3 is two complete sentences, and a period separates them.',
        'Removing the comma turns the comma splice into a run-on.',
        '*Because* says tools are provided because people own wheelbarrows, which makes no sense.',
        'This adds an unneeded comma and leaves the comma splice in place.'
      ],
      explain: "*Tools will be provided* and *anyone who has a wheelbarrow is welcome to bring it* are both complete sentences joined by only a comma, which is a **comma splice**. A period fixes it. Sentences 1, 2, and 4 are already correct."
    }
  ]);

  /* ---------- r-subject-verb ---------- */
  P('r-subject-verb', [
    {
      type: 'dropdown', skill: 'Edit agreement in workplace documents',
      hint: 'Find the true subject of each verb. With *either... or*, match the closer subject.',
      stem: "Choose the correct option for each menu in this email.\n\nHi everyone,\n\nThe new parking passes for the north lot [[0]] ready for pickup. Each of the passes [[1]] a sticker with your employee number. Either Rosa or the security guards [[2]] hand them out at the front desk from 7 to 9 a.m. this week.",
      blanks: [
        { options: ['is', 'are', 'was being'], answer: 1 },
        { options: ['has', 'have', 'are having'], answer: 0 },
        { options: ['are going to', 'is going to', 'goes to'], answer: 0 }
      ],
      explain: "**Menu 1:** the subject is *passes* (plural). *For the north lot* is a describing phrase, so the verb is **are**. **Menu 2:** the subject is *Each* (one at a time), not *passes*, so the verb is **has**. **Menu 3:** with *either... or*, the verb matches the closer subject, *security guards* (plural), so **are going to**."
    },
    {
      type: 'mc', skill: 'Handle tricky subjects and intervening phrases',
      hint: 'Cross out describing phrases, flip *here* sentences, and check which subject is closer to the verb.',
      stem: 'Which sentence uses correct subject-verb agreement?',
      choices: [
        'The cost of the new uniforms are being split between the company and the staff.',
        'Here is the forms you asked for last week.',
        'Everybody on the night crews have to attend the meeting.',
        'Neither the cashiers nor the manager knows the new safe code.'
      ],
      answer: 3,
      why: [
        'The subject is *cost* (singular), so it should be *is being split*. *Of the new uniforms* is a describing phrase.',
        'Flip it: *the forms are here*. The plural subject *forms* needs *are*.',
        '*Everybody* is singular, so it should be *has to attend*. *On the night crews* does not change that.',
        'Correct. With *neither... nor*, the verb matches the closer subject, *manager* (singular): *knows*.'
      ],
      explain: "Choice D follows the *neither... nor* rule: match the subject closer to the verb. *Manager* is singular, so *knows* is right. In A, the subject is *cost*, not *uniforms*. In B, the real subject *forms* comes after the verb. In C, *everybody* is singular even though it refers to many people."
    },
    {
      type: 'mc', skill: 'Match singular and plural subjects and verbs',
      stimulus: "Draft: *Mr. Patel inspect the fire extinguishers on the first Monday of every month.*",
      hint: 'Is the subject one person or more than one? Which verb form goes with *he*?',
      stem: 'Which revision is correct?',
      choices: [
        'Mr. Patel are inspecting the fire extinguishers on the first Monday of every month.',
        'Mr. Patel have inspected the fire extinguishers on the first Monday of every month.',
        'Mr. Patel inspects the fire extinguishers on the first Monday of every month.',
        'Mr. Patel inspecting the fire extinguishers on the first Monday of every month.'
      ],
      answer: 2,
      why: [
        '*Are* goes with plural subjects. Mr. Patel is one person.',
        '*Have* goes with plural subjects or *I/you*. One person would need *has*.',
        'Correct. One person (*he*) takes the *-s* verb: *inspects*.',
        'An *-ing* word with no helper verb is not a full verb, so this is a fragment.'
      ],
      explain: "*Mr. Patel* is one person, so the present-tense verb needs an **-s**: *Mr. Patel inspects*. Try *he* in his place: *he inspects*, not *he inspect* or *he are inspecting*."
    },
    {
      type: 'dropdown', skill: 'Handle tricky subjects and intervening phrases',
      hint: 'Skip over phrases that begin with *in* or *of*. With *there*, look after the verb for the subject.',
      stem: "Choose the correct option for each menu in this library notice.\n\n**Riverside Branch Library: Computer Lab Rules**\n\nThe printers in the computer lab [[0]] ten cents per page. There [[1]] a limit of two hours per visit when others are waiting. A list of free computer classes [[2]] posted beside the front door.",
      blanks: [
        { options: ['charge', 'charges', 'is charging'], answer: 0 },
        { options: ['is', 'are', 'were'], answer: 0 },
        { options: ['are', 'is', 'were'], answer: 1 }
      ],
      explain: "**Menu 1:** the subject is *printers* (plural); *in the computer lab* is a describing phrase, so **charge**. **Menu 2:** in a *there* sentence, the subject comes after the verb. The subject is *a limit* (singular), so **is**. *Were* is also the wrong tense for a rule that applies now. **Menu 3:** the subject is *a list* (one list), not *classes*, so **is**."
    },
    {
      type: 'mc', skill: 'Handle tricky subjects and intervening phrases',
      stimulus: "*The news about the plant's two new contracts ___ lifted everyone's spirits.*",
      hint: 'What is the subject? Some nouns end in *-s* but name just one thing.',
      stem: 'Which verb correctly completes the sentence?',
      choices: ['has', 'have', 'are', 'were'],
      answer: 0,
      why: [
        'Correct. *News* is singular, and *about the plant\'s two new contracts* is only a describing phrase.',
        '*Have* matches *contracts*, but *contracts* sits inside the describing phrase and is not the subject.',
        '*Are* is plural and also does not fit with *lifted*.',
        '*Were* is plural and does not fit with *lifted*.'
      ],
      explain: "The subject is *news*, which is singular even though it ends in *-s* (we say *the news is good*). Cross out *about the plant's two new contracts*: *The news **has** lifted everyone's spirits.*"
    },
    {
      type: 'multi', skill: 'Edit agreement in workplace documents',
      stimulus: "**Employee Newsletter** · Food drive update\n\n(1) Our Elm Street store has raised $1,200 for the county food bank. (2) Each of the volunteers were given a thank-you card. (3) The boxes of canned food sits near the loading door. (4) There are still two collection bins in the lobby. (5) Neither the manager nor the shift leads plans to end the drive early.",
      hint: 'For each sentence, find the true subject first, then check the verb.',
      stem: 'Select **all** the sentences that contain a subject-verb agreement error.',
      choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4', 'Sentence 5'],
      answer: [1, 2, 4],
      why: [
        'Correct as written. *Store* is singular, so *has raised* agrees.',
        'Error. The subject is *Each*, which is singular, so it should be *was given*.',
        'Error. The subject is *boxes* (plural), so it should be *sit*.',
        'Correct as written. The subject *bins* comes after the verb and is plural, so *are* agrees.',
        'Error. With *neither... nor*, match the closer subject, *shift leads* (plural): *plan*.'
      ],
      explain: "Sentences 2, 3, and 5 have errors. **2:** *Each... was given*. **3:** *The boxes... sit* (ignore *of canned food*). **5:** the closer subject is *shift leads*, so *plan*. Sentences 1 and 4 already agree."
    },
    {
      type: 'dropdown', skill: 'Match singular and plural subjects and verbs',
      hint: 'Is each subject one thing or more than one?',
      stem: "Choose the correct option for each menu in this message.\n\nHi Marcus,\n\nThe boxes you ordered [[0]] in the stockroom. Lena [[1]] the inventory sheet every Friday, so she can tell you where they are. The shelves near the back [[2]] labeled by aisle number.",
      blanks: [
        { options: ['is', 'are', 'was'], answer: 1 },
        { options: ['update', 'updates', 'updating'], answer: 1 },
        { options: ['are', 'is', 'has'], answer: 0 }
      ],
      explain: "**Menu 1:** *boxes* is plural, so **are**. **Menu 2:** *Lena* is one person, so the verb takes *-s*: **updates**. *Updating* with no helper is not a full verb. **Menu 3:** *shelves* is plural, so **are**. *Near the back* only describes them."
    },
    {
      type: 'mc', skill: 'Edit agreement in workplace documents',
      stimulus: "**Notice** · Brookside Family Clinic\n\n(1) Starting next month, the clinic will open at 7:30 a.m. (2) Patients who arrive before 8:00 should check in at the side entrance. (3) The forms that every new patient fills out is available on our website. (4) Bringing them already filled out saves about ten minutes.",
      hint: 'In sentence 3, cross out the describing clause that starts with *that* and find the main verb.',
      stem: 'Which correction should be made to sentence 3?',
      choices: [
        'Change *fills* to *fill*.',
        'Insert a comma after *out*.',
        'Change *is available* to *being available*.',
        'Change *is* to *are*.'
      ],
      answer: 3,
      why: [
        '*Fills* goes with *every new patient*, which is singular, so it is already correct.',
        'A comma here would separate the subject from its verb.',
        '*Being available* is not a full verb, so the sentence would become a fragment.',
        'Correct. The main subject is *forms* (plural), so the verb should be *are*.'
      ],
      explain: "Cross out *that every new patient fills out*. What is left is *The forms... is available*. *Forms* is plural, so the verb must be **are**. Choice A is the trap: *fills* belongs to the describing clause, where its subject is *every new patient* (singular)."
    }
  ]);

  /* ---------- r-pronouns ---------- */
  P('r-pronouns', [
    {
      type: 'dropdown', skill: 'Choose subject and object pronoun forms',
      hint: 'Cover the other name and say the sentence with the pronoun alone. For *who/whom*, try *he* or *him*.',
      stem: "Choose the correct option for each menu in this email.\n\nHi Gloria,\n\nThanks for covering the Saturday shift. Devon and [[0]] will open the store at 8 a.m. The district manager asked [[1]] and Devon to count the safe before opening. If you have questions, the person [[2]] trained us both is Mr. Kim.",
      blanks: [
        { options: ['me', 'I', 'myself'], answer: 1 },
        { options: ['I', 'myself', 'me'], answer: 2 },
        { options: ['who', 'whom', 'which'], answer: 0 }
      ],
      explain: "**Menu 1:** cover *Devon and*: *I will open the store*, not *me will open*. Use **I**. **Menu 2:** cover *and Devon*: *The district manager asked me*. Use **me**. *Myself* only works when *I* is also the subject. **Menu 3:** inside the clause, *he trained us both*. *He* is a subject, so use **who**. *Which* is for things, not people."
    },
    {
      type: 'mc', skill: 'Match pronouns to antecedents',
      hint: 'Trace each pronoun back to the noun it replaces. Is that noun one thing or more than one?',
      stem: 'Which sentence uses pronouns correctly?',
      choices: [
        'The hardware store on Main Street lowered their prices on paint.',
        'Each drawer in the tool cabinet has their own lock.',
        'Both tenants said they would renew their leases.',
        'If drivers miss a delivery, you must leave a note on the door.'
      ],
      answer: 2,
      why: [
        'A store is one thing, so it should be *its prices*.',
        'The antecedent is *each drawer*, one thing, so it should be *its own lock*.',
        'Correct. *Tenants* is plural, so *they* and *their* agree.',
        'The sentence shifts from *drivers* to *you*. It should be *they must leave a note*.'
      ],
      explain: "Only choice C matches each pronoun to its noun: *both tenants* (plural) → *they*, *their*. A business like a store is one thing (*its*), *each drawer* is one thing (*its*), and a sentence about *drivers* should not switch to *you*."
    },
    {
      type: 'mc', skill: 'Fix unclear pronouns and shifts',
      stimulus: "Draft: *When Alicia called the landlord about the broken heater, she said it would be fixed by Friday.*",
      hint: 'Could *she* point to two different people? The clearest fix names the person.',
      stem: 'Which revision makes the meaning clear?',
      choices: [
        'When Alicia called the landlord about the broken heater, they said it would be fixed by Friday.',
        'When Alicia called the landlord about the broken heater, the landlord said it would be fixed by Friday.',
        'When Alicia called the landlord about the broken heater, she or he said it would be fixed by Friday.',
        'When Alicia called the landlord about the broken heater, she said that it would be fixed by Friday.'
      ],
      answer: 1,
      why: [
        '*They* is even vaguer. It does not clearly point to either person.',
        'Correct. Repeating *the landlord* removes all doubt about who made the promise.',
        '*She or he* still leaves two possible people.',
        'Adding *that* does not change who *she* refers to, so it is still unclear.'
      ],
      explain: "In the draft, *she* could mean Alicia or the landlord. On the GED, the best fix usually **replaces the unclear pronoun with a noun**. *The landlord said it would be fixed* makes it clear who made the promise."
    },
    {
      type: 'dropdown', skill: 'Match pronouns to antecedents',
      hint: 'Ask whether each pronoun replaces one thing or more than one, and do not switch to *you* or *we*.',
      stem: "Choose the correct option for each menu in this notice.\n\n**Notice from Westgate Credit Union**\n\nWestgate Credit Union is updating [[0]] mobile app on June 3. Members who use the app should update [[1]] phones before that date. If a member forgets, [[2]] will be asked to update when logging in.",
      blanks: [
        { options: ['their', 'its', "it's"], answer: 1 },
        { options: ['their', 'his', 'your'], answer: 0 },
        { options: ['you', 'the member', 'we'], answer: 1 }
      ],
      explain: "**Menu 1:** the credit union is one organization, so **its**. *It's* means *it is*. **Menu 2:** *Members* is plural, so **their**. *Your* would shift from *members* to *you*. **Menu 3:** the sentence is about *a member*. Repeating **the member** keeps the person consistent. *You* and *we* both shift away from *a member*."
    },
    {
      type: 'mc', skill: 'Choose subject and object pronoun forms',
      hint: 'Cover the other name in each sentence and say it with the pronoun alone.',
      stem: 'Which sentence is correct?',
      choices: [
        'Her and the other drivers finished the route early.',
        'The supervisor gave the new keys to Ramon and I.',
        'The owner thanked Paulo and me for staying late.',
        'Myself and Tasha will lead the training on Friday.'
      ],
      answer: 2,
      why: [
        'Cover the others: *Her finished the route* sounds wrong. It should be *She and the other drivers*.',
        'Cover *Ramon and*: *gave the keys to I* sounds wrong. After *to*, use *me*.',
        'Correct. *The owner thanked me* works, so *Paulo and me* is right.',
        '*Myself* cannot be a subject. It should be *Tasha and I will lead*.'
      ],
      explain: "Use the **cover test**. *The owner thanked me* sounds right, so *Paulo and me* is correct. In A, *she* is needed as a subject. In B, *me* is needed after *to*. In D, *myself* cannot replace *I*."
    },
    {
      type: 'mc', skill: 'Choose subject and object pronoun forms',
      stimulus: "*Please give the spare apartment key to the neighbor ___ you trust most.*",
      hint: 'Rewrite the describing part in normal order with *he* or *him*: *you trust ___ most.*',
      stem: 'Which word correctly completes the sentence?',
      choices: ['who', 'which', 'whose', 'whom'],
      answer: 3,
      why: [
        '*You trust he most* sounds wrong, so the subject form *who* does not fit.',
        '*Which* is for things, and the neighbor is a person.',
        '*Whose* shows ownership, but nothing is owned here.',
        'Correct. *You trust him most*: *him* ends in *-m*, so use *whom*.'
      ],
      explain: "Look only at the describing part: *___ you trust most*. In normal order it reads *you trust **him** most*. The neighbor receives the trust, so use the object form **whom**."
    },
    {
      type: 'dropdown', skill: 'Fix unclear pronouns and shifts',
      hint: 'For each menu, ask: could a reader tell exactly who or what the word refers to?',
      stem: "Choose the correct option for each menu in this email.\n\nTeam,\n\nWhen Ben handed the quarterly report to Mr. Lopez, [[0]] noticed that page 4 was missing. The printer jammed and the copier ran out of toner, and [[1]] delayed the report by a day. If staff members need a printed copy, [[2]] can ask the front desk.",
      blanks: [
        { options: ['he', 'Mr. Lopez', 'they'], answer: 1 },
        { options: ['it', 'these two problems', 'that'], answer: 1 },
        { options: ['you', 'they', 'one'], answer: 1 }
      ],
      explain: "**Menu 1:** *he* could mean Ben or Mr. Lopez. Naming **Mr. Lopez** makes it clear. **Menu 2:** *it* and *that* could point to the printer, the copier, or the toner. **These two problems** clearly refers to both events. **Menu 3:** the sentence begins with *staff members*, so stay with **they**. *You* and *one* shift to a different person."
    },
    {
      type: 'mc', skill: 'Fix unclear pronouns and shifts',
      stimulus: "Draft: *Tenants who want a parking permit must show proof of address, and you must renew it every year.*",
      hint: 'The sentence starts with *tenants*. Which pronoun should the second half use?',
      stem: 'Which revision fixes the shift in person?',
      choices: [
        'Tenants who want a parking permit must show proof of address, and they must renew it every year.',
        'Tenants who want a parking permit must show proof of address, and you must renew them every year.',
        'Tenants who want a parking permit must show proof of address, and one must renew it every year.',
        'A tenant who wants a parking permit must show proof of address, and you must renew it every year.'
      ],
      answer: 0,
      why: [
        'Correct. *They* matches *tenants*, and *it* still refers to the permit.',
        'This keeps the shift to *you*, and *them* no longer matches one permit.',
        '*One* is still a shift away from *tenants*.',
        'Changing to *a tenant* does not fix anything, because the sentence still switches to *you*.'
      ],
      explain: "The sentence begins with *tenants* (third person, plural) and then switches to *you* (second person). Stay with the same person: *Tenants... they must renew it every year.*"
    }
  ]);

  /* ---------- r-verbs ---------- */
  P('r-verbs', [
    {
      type: 'dropdown', skill: 'Keep verb tense consistent',
      hint: 'The report describes something that already happened. Keep every action in that time.',
      stem: "Choose the correct option for each menu in this shift report.\n\n**Shift Report: Tuesday, March 4**\n\nAt 2:15 p.m., a customer slipped near the produce display. I [[0]] off the area right away and placed a wet-floor sign. The customer [[1]] that she was not hurt. Afterward, I [[2]] the spill and wrote this report.",
      blanks: [
        { options: ['block', 'blocked', 'will block'], answer: 1 },
        { options: ['says', 'is saying', 'said'], answer: 2 },
        { options: ['cleaned up', 'have cleaned up', 'clean up'], answer: 0 }
      ],
      explain: "The report tells about events that are over (*slipped, placed, was, wrote*), so every menu needs **simple past**: **blocked**, **said**, and **cleaned up**. Present forms (*block, says, clean up*), future (*will block*), and *have cleaned up* all break the steady past-tense time line."
    },
    {
      type: 'mc', skill: 'Use has, have, and had correctly',
      stimulus: "*The tenants ___ two complaints about the noise so far this month.*",
      hint: '*So far* links the past to right now. Which form shows that?',
      stem: 'Which verb correctly completes the sentence?',
      choices: ['filed', 'have filed', 'had filed', 'has filed'],
      answer: 1,
      why: [
        'Simple past does not connect to *so far*, which means up to now.',
        'Correct. *Have* + *filed* shows an action that continues up to now, and *have* matches plural *tenants*.',
        '*Had filed* points to a time before another past event, but nothing else happened in the past here.',
        '*Has* goes with a singular subject, but *tenants* is plural.'
      ],
      explain: "*So far this month* means from the start of the month up to now, which calls for **has** or **have** + the past form. *Tenants* is plural, so **have filed**."
    },
    {
      type: 'mc', skill: 'Use has, have, and had correctly',
      stimulus: "*By the time the fire trucks arrived, the night manager ___ everyone out of the building.*",
      hint: 'Which action finished first? Also check the spelling of the past form of *lead*.',
      stem: 'Which verb correctly completes the sentence?',
      choices: ['leads', 'has led', 'had lead', 'had led'],
      answer: 3,
      why: [
        'Present tense does not fit a story about the past.',
        '*Has led* connects to the present, but this action finished before another past event.',
        'The past form of *lead* is spelled *led*. *Lead* is the present tense or the metal.',
        'Correct. *Had led* shows the manager finished before the trucks arrived.'
      ],
      explain: "*By the time the fire trucks arrived* signals that the manager's action happened **before** another past event. That calls for **had** + past participle. The past participle of *lead* is spelled **led**, so the answer is *had led*."
    },
    {
      type: 'dropdown', skill: 'Use irregular past and helper verb forms',
      hint: 'With *has* or *have*, use the helper form. With no helper, use the simple past.',
      stem: "Choose the correct option for each menu in this email.\n\nHi Carla,\n\nI have [[0]] the signed lease to the rental office. Marco [[1]] the moving truck to the new building yesterday, and the movers have already [[2]] the couch upstairs.",
      blanks: [
        { options: ['brung', 'brought', 'bringed'], answer: 1 },
        { options: ['drove', 'driven', 'drived'], answer: 0 },
        { options: ['took', 'taken', 'taked'], answer: 1 }
      ],
      explain: "**Menu 1:** the helper form of *bring* is **brought** (*have brought*). *Brung* and *bringed* are not standard. **Menu 2:** there is no helper, so use the simple past **drove**. *Driven* needs *has, have,* or *had*. **Menu 3:** after *have*, use the helper form **taken**. *Took* is the simple past and never follows *have*."
    },
    {
      type: 'mc', skill: 'Use irregular past and helper verb forms',
      hint: 'Check whether each verb has a helper, and whether it uses the right form for that.',
      stem: 'Which sentence uses verbs correctly?',
      choices: [
        'The new hire has already gone home for the day.',
        'The pipes had froze before the plumber arrived.',
        'Someone has stole the copper wire from the job site.',
        'I seen the delivery truck at the corner this morning.'
      ],
      answer: 0,
      why: [
        'Correct. After *has*, the helper form *gone* is right.',
        'After *had*, use the helper form *frozen*, not *froze*.',
        'After *has*, use the helper form *stolen*, not *stole*.',
        '*Seen* needs a helper. With no helper, use *saw*.'
      ],
      explain: "Simple past forms (*froze, stole, saw*) stand alone. Helper forms (*gone, frozen, stolen, seen*) need *has, have,* or *had*. Only choice A pairs the helper *has* with the helper form *gone*."
    },
    {
      type: 'multi', skill: 'Keep verb tense consistent',
      hint: 'Look for a time clue in each sentence, then check that every verb matches it.',
      stem: 'Select **all** the sentences that shift tense incorrectly.',
      choices: [
        'Yesterday the crew paints the hallway and then cleaned the brushes.',
        'Last week, Dana trained two new cashiers and showed them the register.',
        'Every morning, Lee unlocks the gate and turned on the lights.',
        'Tomorrow the inspector will visit and will check the exits.',
        'When the power went out, the freezer stopped running.'
      ],
      answer: [0, 2],
      why: [
        'Shift. *Yesterday* calls for past tense, but *paints* is present. It should be *painted*.',
        'Steady. *Trained* and *showed* are both past, matching *last week*.',
        'Shift. *Every morning* describes a habit in the present, so *turned* should be *turns*.',
        'Steady. Both verbs are future, matching *tomorrow*.',
        'Steady. *Went* and *stopped* are both past.'
      ],
      explain: "The first and third sentences mix times. *Yesterday* needs *painted*, and a daily habit (*every morning*) needs *unlocks... turns*. The other three keep one time frame throughout."
    },
    {
      type: 'dropdown', skill: 'Keep verb tense consistent',
      hint: 'Keep *will* and *would have* out of an *if*-clause. Use *was/were* + *-ing* for an action in progress when something else happened.',
      stem: "Choose the correct option for each menu in this notice.\n\n**Pool Closing Notice**\n\nThe city pool will close for repairs on July 8. If the work [[0]] on schedule, the pool will reopen on July 22. Last summer, crews [[1]] the deep end when a pipe burst, and the repairs took an extra month. If we [[2]] about that pipe sooner, we would have replaced it then.",
      blanks: [
        { options: ['will stay', 'stays', 'stayed'], answer: 1 },
        { options: ['were repainting', 'are repainting', 'repaint'], answer: 0 },
        { options: ['would have known', 'had known', 'know'], answer: 1 }
      ],
      explain: "**Menu 1:** a future condition uses simple present inside the *if*-clause: **If the work stays on schedule**, the pool will reopen. **Menu 2:** the crews' work was in progress when the pipe burst, so use past progressive: **were repainting**. **Menu 3:** an unreal past condition uses *had* + past participle inside the *if*-clause, paired with *would have* in the result: **If we had known..., we would have replaced it**."
    },
    {
      type: 'mc', skill: 'Use irregular past and helper verb forms',
      stimulus: "**Memo** · Valley Distribution Center\n\n(1) Our warehouse switched to handheld scanners in January. (2) Since then, picking errors have dropped by half. (3) Before the switch, workers had wrote each order number by hand. (4) Several workers have asked for extra scanner training.",
      hint: 'Look for a helper verb paired with the wrong form.',
      stem: 'Which correction should be made to the memo?',
      choices: [
        'In sentence 1, change *switched* to *has switched*.',
        'In sentence 2, change *have dropped* to *dropped*.',
        'In sentence 3, change *had wrote* to *had written*.',
        'In sentence 4, change *have asked* to *had asked*.'
      ],
      answer: 2,
      why: [
        '*In January* names a finished past time, so simple past *switched* is right.',
        '*Since then* links the past to now, so *have dropped* is right.',
        'Correct. After *had*, use the helper form *written*, not the simple past *wrote*.',
        'The requests connect to the present, so *have asked* is right. *Had asked* would need another past event.'
      ],
      explain: "*Wrote* is the simple past of *write* and cannot follow a helper. With *had*, use **written**. The other verbs already fit their time clues: *in January* (simple past), *since then* (*have dropped*), and an ongoing situation (*have asked*)."
    }
  ]);

  /* ---------- r-modifiers ---------- */
  P('r-modifiers', [
    {
      type: 'dropdown', skill: 'Keep lists and pairs parallel',
      hint: 'Match each menu choice to the form of the other items in its list or pair.',
      stem: "Choose the correct option for each menu in this job posting.\n\n**Now Hiring: Kitchen Assistant**\n\nDuties include washing dishes, stocking the walk-in cooler, and [[0]]. The ideal candidate is reliable, friendly, and [[1]]. You can apply online or [[2]] at the front counter.",
      blanks: [
        { options: ['to prep vegetables', 'prepping vegetables', 'vegetables need prepping'], answer: 1 },
        { options: ['works quickly', 'a fast worker', 'quick'], answer: 2 },
        { options: ['in person', 'you can come in person', 'coming in person'], answer: 0 }
      ],
      explain: "**Menu 1:** the other duties are *-ing* phrases (*washing, stocking*), so use **prepping vegetables**. **Menu 2:** *reliable* and *friendly* are describing words, so the third item should be one too: **quick**. **Menu 3:** *online* is a short phrase telling how, so match it with **in person**. *You can come in person* repeats the whole sentence pattern."
    },
    {
      type: 'mc', skill: 'Fix dangling opening modifiers',
      stimulus: "Draft: *Rushing to catch the bus, the lunch bag was left on the kitchen counter.*",
      hint: 'Who was rushing? That person should come right after the comma.',
      stem: 'Which revision fixes the dangling modifier?',
      choices: [
        'Rushing to catch the bus, the kitchen counter held the lunch bag.',
        'The lunch bag, rushing to catch the bus, was left on the kitchen counter.',
        'Rushing to catch the bus, the lunch bag was left by me on the kitchen counter.',
        'Rushing to catch the bus, I left my lunch bag on the kitchen counter.'
      ],
      answer: 3,
      why: [
        'Now the counter is rushing to catch the bus.',
        'This still says the lunch bag was rushing.',
        'The subject is still *the lunch bag*, so the bag is still the one rushing.',
        'Correct. *I* comes right after the opener, so the person is the one rushing.'
      ],
      explain: "An opening phrase like *Rushing to catch the bus* describes whoever comes right after the comma. Only a person can rush for a bus, so the subject must be **I**. Choice C is tempting because it mentions *me*, but *me* is buried at the end. The subject is still the lunch bag."
    },
    {
      type: 'mc', skill: 'Place modifiers next to what they describe',
      hint: 'What is stapled to the invoice? Put that phrase next to it.',
      stem: 'Which sentence places the modifier correctly?',
      choices: [
        'The clerk handed the receipt to the customer stapled to the invoice.',
        'The clerk handed the customer the receipt stapled to the invoice.',
        'Stapled to the invoice, the clerk handed the receipt to the customer.',
        'The clerk, stapled to the invoice, handed the receipt to the customer.'
      ],
      answer: 1,
      why: [
        'This makes it sound as if the customer is stapled to the invoice.',
        'Correct. *Stapled to the invoice* sits right next to *the receipt*.',
        'This says the clerk is stapled to the invoice.',
        'This also says the clerk is stapled to the invoice.'
      ],
      explain: "The receipt is the thing stapled to the invoice, so the phrase belongs right after **the receipt**. In every other choice, the phrase lands next to a person."
    },
    {
      type: 'dropdown', skill: 'Fix dangling opening modifiers',
      hint: 'After each opening phrase, name the person or group who actually did that action.',
      stem: "Choose the correct option for each menu in this email.\n\nHi all,\n\nAfter reviewing the budget, [[0]] to cut the spring picnic. To save money next year, [[1]] a smaller venue. Looking at last year's numbers, [[2]] about $800 on decorations alone.",
      blanks: [
        { options: ['the board decided', 'the picnic was decided', 'a decision was made'], answer: 0 },
        { options: ['a booking will go to', 'we will book', 'booking will be done at'], answer: 1 },
        { options: ['the total showed', 'spending reached', 'I noticed we spent'], answer: 2 }
      ],
      explain: "**Menu 1:** a board can review a budget, but a picnic or *a decision* cannot. Use **the board decided**. **Menu 2:** *To save money* needs someone doing the saving: **we will book**. **Menu 3:** only a person can look at numbers, so **I noticed we spent**. The other choices put a thing (*the total*, *spending*) right after the opener."
    },
    {
      type: 'mc', skill: 'Keep lists and pairs parallel',
      stimulus: "Draft: *The new policy asks drivers to check tire pressure, logging their miles, and that they report any damage.*",
      hint: 'Pick one pattern for all three items and use it every time.',
      stem: 'Which revision makes the list parallel?',
      choices: [
        'The new policy asks drivers to check tire pressure, logging their miles, and reporting any damage.',
        'The new policy asks drivers to check tire pressure, to log their miles, and that they report any damage.',
        'The new policy asks drivers to check tire pressure, log their miles, and report any damage.',
        'The new policy asks drivers checking tire pressure, log their miles, and to report any damage.'
      ],
      answer: 2,
      why: [
        'The first item is still *to check*, while the other two are *-ing* forms.',
        'The last item is still a *that* clause instead of a *to* form.',
        'Correct. All three items use the same form: *check, log, report*.',
        'This mixes *checking*, *log*, and *to report*.'
      ],
      explain: "In a parallel list, every item has the same grammar form. *To check tire pressure, log their miles, and report any damage* uses the same base verb for all three, with *to* shared at the start."
    },
    {
      type: 'multi', skill: 'Fix dangling opening modifiers',
      hint: 'For each opener, ask who did the action. Is that person or thing right after the comma?',
      stem: 'Select **all** the sentences with a dangling modifier.',
      choices: [
        'Driving to work, a deer ran across the road in front of me.',
        'While cooking dinner, Rosa burned her hand on the pan.',
        'After signing the lease, the keys were handed to the new tenant.',
        'Tired after the double shift, Malik took the bus home.',
        'To get a refund, customers must bring the receipt.'
      ],
      answer: [0, 2],
      why: [
        'Dangling. This says the deer was driving to work.',
        'Correct as written. Rosa was cooking, and *Rosa* follows the comma.',
        'Dangling. This says the keys signed the lease.',
        'Correct as written. Malik was tired, and *Malik* follows the comma.',
        'Correct as written. Customers are the ones getting the refund.'
      ],
      explain: "An opener describes whatever comes right after the comma. In the first sentence, the deer seems to be driving. In the third, the keys seem to sign the lease. Fixes: *While I was driving to work, a deer ran across the road* and *After signing the lease, the new tenant received the keys.*"
    },
    {
      type: 'dropdown', skill: 'Place modifiers next to what they describe',
      hint: 'Read each choice and ask what each describing phrase is attached to.',
      stem: "Choose the correct option for each menu in this notice.\n\n**Notice to Residents: Bulk Trash Pickup**\n\n[[0]] will be collected on Tuesday. [[1]]",
      blanks: [
        { options: ['Large items such as old couches and mattresses', 'Old couches and mattresses, such as large items,', 'Such as old couches and mattresses, large items'], answer: 0 },
        { options: ['A list taped to the laundry room door shows which items are accepted.', 'A list shows which items are accepted taped to the laundry room door.', 'Taped to the laundry room door, accepted items are shown on a list.'], answer: 0 }
      ],
      explain: "**Menu 1:** *such as old couches and mattresses* gives examples of *large items*, so it must come right after **large items**. **Menu 2:** the list is what is taped to the door, so *taped to the laundry room door* belongs right after **a list**. In the other choices, the items themselves seem to be taped to the door."
    },
    {
      type: 'mc', skill: 'Keep lists and pairs parallel',
      hint: 'With pairs like *both... and* or *not only... but also*, the words after each part should match.',
      stem: 'Which sentence is parallel?',
      choices: [
        'The clinic offers flu shots not only to adults but also to children.',
        'The training covers both how to lift safely and the use of the pallet jack.',
        'Applicants should either email a résumé or they can drop one off.',
        'Our goal is serving customers quickly and to keep the store clean.'
      ],
      answer: 0,
      why: [
        'Correct. *To adults* and *to children* have the same form.',
        '*How to lift safely* and *the use of the pallet jack* have different forms.',
        '*Email a résumé* is a verb phrase, but *they can drop one off* is a full clause.',
        '*Serving* and *to keep* do not match.'
      ],
      explain: "In choice A, the words after *not only* (*to adults*) and *but also* (*to children*) match exactly. Fixes for the others: *both how to lift safely and how to use the pallet jack*; *either email a résumé or drop one off*; *serving customers quickly and keeping the store clean*."
    }
  ]);

  /* ---------- r-transitions ---------- */
  P('r-transitions', [
    {
      type: 'dropdown', skill: 'Choose transitions that fit meaning',
      hint: 'Decide the job of each transition: adding, contrasting, or setting a condition.',
      stem: "Choose the best option for each menu in this letter.\n\nDear Ms. Farah,\n\nYour application for the electrical apprenticeship program was complete and on time. [[0]] your references spoke highly of your work. [[1]] all spots for the spring session are already filled, so we have placed you on the waiting list. [[2]] a spot opens, we will call you right away.",
      blanks: [
        { options: ['In addition,', 'However,', 'For example,'], answer: 0 },
        { options: ['Therefore,', 'Similarly,', 'Unfortunately,'], answer: 2 },
        { options: ['Unless', 'If', 'Although'], answer: 1 }
      ],
      explain: "**Menu 1:** the strong references are another good point, added to the complete application, so **In addition**. **Menu 2:** the sentence brings bad news that does not follow from the good points, so **Unfortunately** fits. *Therefore* would mean the good application caused the spots to fill. **Menu 3:** the call depends on a spot opening, so **If**. *Unless* reverses the meaning."
    },
    {
      type: 'mc', skill: 'Choose transitions that fit meaning',
      stimulus: "*The new scheduling app lets workers swap shifts from their phones. ___, managers no longer have to approve every change by hand.*",
      hint: 'Is the second sentence a contrast, an example, or a result of the first?',
      stem: 'Which transition best completes the passage?',
      choices: ['On the other hand', 'For instance', 'Nevertheless', 'As a result'],
      answer: 3,
      why: [
        '*On the other hand* signals a contrast, but the second sentence is a benefit of the first.',
        '*For instance* introduces an example, but this is a consequence, not an example of swapping shifts.',
        '*Nevertheless* means *in spite of that*, which does not fit good news that follows from the app.',
        'Correct. Managers do less work because of the app, so this is a result.'
      ],
      explain: "The app lets workers swap shifts themselves, and that **causes** managers to stop approving each change by hand. A cause-and-effect transition fits: **As a result**."
    },
    {
      type: 'mc', skill: 'Punctuate transitions correctly',
      hint: 'When *however* joins two complete sentences, it needs a semicolon before it and a comma after it.',
      stem: 'Which sentence punctuates the transition correctly?',
      choices: [
        'The bridge reopened on Monday, however the left lane is still closed.',
        'The bridge reopened on Monday; however, the left lane is still closed.',
        'The bridge reopened on Monday; however the left lane is still closed.',
        'The bridge reopened on Monday however, the left lane is still closed.'
      ],
      answer: 1,
      why: [
        'A comma before *however* leaves a comma splice.',
        'Correct. A semicolon before *however* and a comma after it.',
        'The semicolon is right, but *however* also needs a comma after it.',
        'With no punctuation before *however*, this is a run-on.'
      ],
      explain: "Both sides are complete sentences. When *however* links them, use a **semicolon before** and a **comma after**: *...on Monday; however, the left lane...* A period also works: *...on Monday. However, the left lane...*"
    },
    {
      type: 'dropdown', skill: 'Punctuate transitions correctly',
      hint: 'A transition between two sentences needs a period or semicolon before it. A transition that opens a sentence needs a comma after it.',
      stem: "Choose the correct option for each menu in this memo.\n\n**To:** Front Desk Staff\n\nThe phone system will be upgraded on [[0]] calls may drop between noon and 1 p.m. that day. The work should take about an [[1]] please write down the number of any caller who is cut off. [[2]] new system will let callers leave voicemail after hours.",
      blanks: [
        { options: ['Thursday, as a result,', 'Thursday; as a result,', 'Thursday as a result,'], answer: 1 },
        { options: ['hour. In the meantime,', 'hour, in the meantime', 'hour in the meantime,'], answer: 0 },
        { options: ['Also; the', 'Also the', 'Also, the'], answer: 2 }
      ],
      explain: "**Menu 1:** *as a result* joins two complete sentences, so it needs a **semicolon before** and a **comma after**. **Menu 2:** *In the meantime* starts a new sentence after a **period** and takes a comma after it. The comma-only choice is a comma splice. **Menu 3:** an opening transition is followed by a **comma**, not a semicolon."
    },
    {
      type: 'mc', skill: 'Combine sentences clearly without wordiness',
      stimulus: "Choppy draft: *The food pantry needs volunteers. The volunteers are needed on Saturday mornings. The volunteers will sort donated cans.*",
      hint: 'Keep every fact, but say *volunteers* only once.',
      stem: 'Which choice combines the sentences most effectively?',
      choices: [
        'The food pantry needs volunteers, and the volunteers are needed on Saturday mornings, and they will sort donated cans.',
        'Volunteers are needed by the food pantry, who on Saturday mornings will be sorting the cans that were donated.',
        'The food pantry needs volunteers on Saturday mornings to sort donated cans.',
        'The food pantry needs volunteers to sort cans.'
      ],
      answer: 2,
      why: [
        'This strings the sentences together with *and... and* and repeats *volunteers*.',
        '*Who* seems to refer to the food pantry, and the sentence is wordy.',
        'Correct. One clear sentence keeps who, when, and what.',
        'This drops the fact that volunteers are needed on Saturday mornings, and that the cans are donated.'
      ],
      explain: "Choice C keeps all three facts (volunteers, Saturday mornings, sorting donated cans) in one short sentence. Choice D is shorter, but it loses facts. Choice A just glues the sentences together with *and*."
    },
    {
      type: 'multi', skill: 'Combine sentences clearly without wordiness',
      stimulus: "Draft: *Due to the fact that the elevator is broken at this point in time, deliveries will be brought up the stairs by staff.*",
      hint: 'Keep the reason, who carries the deliveries, and where they go. Cut only padding.',
      stem: 'Select **all** the revisions that keep every fact and remove the wordiness.',
      choices: [
        'Because the elevator is broken, staff will carry deliveries up the stairs.',
        'Staff will carry deliveries up the stairs because the elevator is broken.',
        'Due to the fact that the elevator is broken, staff will carry deliveries up the stairs at this time.',
        'Staff will carry deliveries.',
        'The elevator is broken, staff will carry deliveries up the stairs.'
      ],
      answer: [0, 1],
      why: [
        'Correct. *Because* replaces *due to the fact that*, and all the facts remain.',
        'Correct. The same facts in a different order, with no padding.',
        'This keeps the wordy *due to the fact that* and adds *at this time*.',
        'Too short: it drops the reason and the stairs.',
        'This joins two complete sentences with only a comma (a comma splice).'
      ],
      explain: "*Due to the fact that* means *because*, and *at this point in time* adds nothing when the verb *is* already means now. Choices A and B say the same thing in fewer words. Concise does not mean cutting facts (D) or breaking punctuation rules (E)."
    },
    {
      type: 'dropdown', skill: 'Combine sentences clearly without wordiness',
      hint: 'Choose the version that is clear and complete without repeating words.',
      stem: "Choose the best option for each menu in this email.\n\nHi Jordan,\n\nI checked the storage unit this morning. [[0]] I will send photos this afternoon. [[1]]\n\nThanks,\nPriya",
      blanks: [
        { options: ['The roof is leaking, and it is leaking above the back shelves, and the leak is getting worse.', 'The roof is leaking above the back shelves, and the leak is getting worse.', 'The roof above the back shelves, which is leaking, it is getting worse.'], answer: 1 },
        { options: ['Please call the roofer before Friday, since rain is forecast for the weekend.', 'Please call the roofer before Friday, and the reason is that rain is forecast, and it is for the weekend.', 'Please call the roofer. Before Friday. Rain is forecast for the weekend.'], answer: 0 }
      ],
      explain: "**Menu 1:** the second choice says where the leak is and that it is getting worse, without repeating *leaking*. The first choice is stringy, and the third has an extra *it* that leaves the sentence tangled. **Menu 2:** the first choice uses *since* to give the reason in one clean sentence. The second is padded, and the third breaks the idea into fragments."
    },
    {
      type: 'mc', skill: 'Choose transitions that fit meaning',
      stimulus: "**Clinic Update**\n\n(1) Our clinic now offers evening appointments on Tuesdays. (2) Patients who work during the day no longer need to take time off for checkups. (3) Some patients have asked for Saturday hours as well. (4) We are not able to add Saturday hours this year.",
      hint: 'How does sentence 4 relate to the request in sentence 3?',
      stem: 'Which transition should begin sentence 4?',
      choices: ['However,', 'For example,', 'As a result,', 'In addition,'],
      answer: 0,
      why: [
        'Correct. Sentence 4 turns down the request in sentence 3, which is a contrast.',
        'Sentence 4 is not an example of the request.',
        'Patients asking for Saturday hours does not cause the clinic to refuse them.',
        'Sentence 4 does not add a similar point; it goes against the request.'
      ],
      explain: "Sentence 3 says patients want Saturday hours, and sentence 4 says the clinic cannot offer them. That is a **contrast**, so **However** fits."
    }
  ]);

  /* ---------- r-usage ---------- */
  P('r-usage', [
    {
      type: 'dropdown', skill: "Tell apart their, there, and they're",
      hint: 'Try *they are* in each blank first. Then ask: is it ownership or a place/existence?',
      stem: "Choose the correct word for each menu in this child care notice.\n\nDear Families,\n\nParents should label [[0]] children's jackets and lunch boxes. [[1]] are extra hooks by the back door for wet boots. If children arrive after 9 a.m., [[2]] still welcome to eat breakfast until 9:30.",
      blanks: [
        { options: ['there', 'their', "they're"], answer: 1 },
        { options: ['Their', "They're", 'There'], answer: 2 },
        { options: ["they're", 'their', 'there'], answer: 0 }
      ],
      explain: "**Menu 1:** the jackets belong to the parents' children, so the ownership word **their**. **Menu 2:** *There are extra hooks* tells that something exists, so **There**. **Menu 3:** *they are still welcome* makes sense, so **they're**."
    },
    {
      type: 'mc', skill: "Tell apart their, there, and they're",
      hint: 'Replace each one with *they are*, *belonging to them*, or *in that place* and see which makes sense.',
      stem: 'Which sentence uses *their*, *there*, or *they\'re* correctly?',
      choices: [
        'The drivers left there keys at the front desk.',
        'Their is a sign-up sheet on the break room wall.',
        "They're going to repaint the parking lines over there on Sunday.",
        'The tenants said their worried about the rent increase.'
      ],
      answer: 2,
      why: [
        'The keys belong to the drivers, so it should be *their keys*.',
        'This tells that a sheet exists, so it should be *There is*.',
        'Correct. *They are going to repaint* and *over there* (a place) are both right.',
        '*They are worried* is meant, so it should be *they\'re*.'
      ],
      explain: "In choice C, *They're* = *they are* and *there* = a place. Choice A needs *their* (ownership), B needs *There* (something exists), and D needs *they're* (*they are*)."
    },
    {
      type: 'mc', skill: 'Use contractions and possessives accurately',
      stimulus: "Draft: *The company updated it's website, and customers can now check they're order status online.*",
      hint: 'Expand each apostrophe word. Does *it is* or *they are* make sense?',
      stem: 'Which revision is correct?',
      choices: [
        "The company updated its' website, and customers can now check their order status online.",
        'The company updated its website, and customers can now check their order status online.',
        "The company updated it's website, and customers can now check their order status online.",
        'The company updated its website, and customers can now check there order status online.'
      ],
      answer: 1,
      why: [
        '*Its\'* is not a real word.',
        'Correct. *Its* and *their* both show ownership with no apostrophe.',
        '*It\'s* means *it is*. *The company updated it is website* makes no sense.',
        '*There* is a place word. The order status belongs to the customers, so use *their*.'
      ],
      explain: "Possessive pronouns never take an apostrophe: the website belongs to the company (**its**), and the order status belongs to the customers (**their**). *It's* always means *it is* or *it has*, and *its'* does not exist."
    },
    {
      type: 'dropdown', skill: 'Use contractions and possessives accurately',
      hint: 'For contractions, put the apostrophe where letters are missing. For ownership, decide whether there is one owner or many.',
      stem: "Choose the correct option for each menu in this email.\n\nHi team,\n\n[[0]] been a busy week. Please put all the [[1]] timesheets in Ana's inbox by Friday. If you [[2]] finished yours, let me know.",
      blanks: [
        { options: ["It's", 'Its', "Its'"], answer: 0 },
        { options: ["driver's", "drivers'", 'drivers'], answer: 1 },
        { options: ["have'nt", 'havent', "haven't"], answer: 2 }
      ],
      explain: "**Menu 1:** *It has been a busy week*, so the contraction **It's**. **Menu 2:** *all the timesheets* belong to many drivers, so put the apostrophe after the *s*: **drivers'**. *Driver's* would mean one driver. **Menu 3:** *have not* drops the *o* in *not*, so the apostrophe goes there: **haven't**."
    },
    {
      type: 'mc', skill: 'Choose between commonly confused word pairs',
      stimulus: "*The new parking rules will ___ everyone who works the night shift.*",
      hint: 'Is the missing word an action (verb) or a thing (noun)?',
      stem: 'Which word correctly completes the sentence?',
      choices: ['effect', 'except', 'accept', 'affect'],
      answer: 3,
      why: [
        '*Effect* is usually a noun (a result). After *will*, the sentence needs a verb.',
        '*Except* means *leaving out*, which does not fit after *will*.',
        '*Accept* means *take* or *agree to*. Rules do not agree to workers.',
        'Correct. *Affect* is the verb meaning *to change* or *have an impact on*.'
      ],
      explain: "After *will*, the sentence needs an action word. **Affect** is the verb: the rules will *change things for* night-shift workers. Memory trick: **a**ffect is an **a**ction."
    },
    {
      type: 'dropdown', skill: 'Choose between commonly confused word pairs',
      hint: 'Ask what job each word does: time or comparison, take or leave out, noun or verb.',
      stem: "Choose the correct word for each menu in this notice.\n\n**Lost and Found Policy**\n\nFound items are held for 30 days and [[0]] donated to a local shelter. We cannot [[1]] responsibility for items left in unlocked lockers. We [[2]] you to keep valuables at home.",
      blanks: [
        { options: ['than', 'then', 'them'], answer: 1 },
        { options: ['accept', 'except', 'expect'], answer: 0 },
        { options: ['advise', 'advice', 'advices'], answer: 0 }
      ],
      explain: "**Menu 1:** the items are donated *after that*, a time word: **then**. *Than* compares. **Menu 2:** *accept responsibility* means *take on* responsibility: **accept**. **Menu 3:** the sentence needs a verb after *We*: **advise**. *Advice* is a noun."
    },
    {
      type: 'mc', skill: 'Choose between commonly confused word pairs',
      hint: 'Watch for everyday spoken habits that are not standard in writing.',
      stem: 'Which sentence uses standard written English?',
      choices: [
        'We are supposed to clock out before we take our lunch break.',
        'Irregardless of the weather, the farmers market will open at 8 a.m.',
        'Please try and arrive ten minutes before your interview.',
        'The store could of stayed open later on Friday.'
      ],
      answer: 0,
      why: [
        'Correct. *Supposed to* keeps the *-d*.',
        '*Irregardless* is nonstandard. Use *Regardless*.',
        'Before an action verb, use *try to*, not *try and*.',
        '*Could of* is a sound-alike mistake for *could have*.'
      ],
      explain: "Choice A uses the standard form *supposed to*. The others contain spoken habits marked wrong in formal writing: *irregardless* (use *regardless*), *try and* (use *try to*), and *could of* (use *could have*)."
    },
    {
      type: 'multi', skill: 'Choose between commonly confused word pairs',
      hint: 'Test each word with its meaning: countable or not, match or praise, misplace or not tight, main or rule.',
      stem: 'Select **all** the sentences that use commonly confused words correctly.',
      choices: [
        'There were fewer complaints this month than last month.',
        'The new shelves complement the old cabinets nicely.',
        'Please don\'t loose the key to the supply closet.',
        'The principle reason for the delay was a staff shortage.',
        'We passed the safety inspection on our first try.'
      ],
      answer: [0, 1, 4],
      why: [
        'Correct. Complaints can be counted (*fewer*), and *than* compares.',
        'Correct. *Complement* means *match well*, which fits shelves and cabinets.',
        'Wrong. *Loose* means *not tight*. To misplace is *lose*.',
        'Wrong. *Principle* is a rule. The *main* reason is the *principal* reason.',
        'Correct. *Passed* is the verb meaning *got through*.'
      ],
      explain: "Choices A, B, and E are correct. Choice C needs **lose** (misplace), and choice D needs **principal** (main)."
    }
  ]);

  /* ---------- r-punctuation ---------- */
  P('r-punctuation', [
    {
      type: 'dropdown', skill: 'Use commas accurately',
      hint: 'Look for an opening clause, a full date, and extra information that renames someone.',
      stem: "Choose the correct option for each menu in this letter.\n\nDear Mr. Ito,\n\n[[0]] we will mail your new insurance card. Your coverage begins on [[1]] and lasts for one year. [[2]] will answer any questions about your plan.",
      blanks: [
        { options: ['After your payment clears,', 'After your payment clears', 'After, your payment clears'], answer: 0 },
        { options: ['March 1 2027,', 'March 1, 2027,', 'March, 1 2027'], answer: 1 },
        { options: ['Ms. Reyes our claims agent', 'Ms. Reyes, our claims agent', 'Ms. Reyes, our claims agent,'], answer: 2 }
      ],
      explain: "**Menu 1:** *After your payment clears* is an opening clause, so put a comma after it. **Menu 2:** in a date with a year inside a sentence, put commas between the day and the year and after the year: **March 1, 2027,**. **Menu 3:** *our claims agent* is extra information that renames Ms. Reyes, so it needs commas on **both** sides."
    },
    {
      type: 'mc', skill: 'Use commas accurately',
      stimulus: "Draft: *Ray Chen who manages the night crew will lead Thursday's forklift training.*",
      hint: 'The sentence already names the person. Is *who manages the night crew* extra or needed?',
      stem: 'Which revision is punctuated correctly?',
      choices: [
        "Ray Chen, who manages the night crew will lead Thursday's forklift training.",
        "Ray Chen who manages the night crew, will lead Thursday's forklift training.",
        "Ray Chen who, manages the night crew, will lead Thursday's forklift training.",
        "Ray Chen, who manages the night crew, will lead Thursday's forklift training."
      ],
      answer: 3,
      why: [
        'Extra information needs a comma on both sides. This is missing the closing comma.',
        'This is missing the opening comma, and the single comma splits the subject from its verb.',
        'The commas are in the wrong places and split *who* from its verb.',
        'Correct. The extra information is set off with commas on both sides.'
      ],
      explain: "*Ray Chen* is already named, so *who manages the night crew* is extra information. Extra information gets a **pair** of commas: one before *who* and one after *crew*."
    },
    {
      type: 'mc', skill: 'Avoid unnecessary commas',
      hint: 'Does *who pay rent online* tell which tenants? If so, it is needed and gets no commas.',
      stem: 'Which sentence is punctuated correctly?',
      choices: [
        'Tenants who pay rent online, receive a confirmation email.',
        'Tenants who pay rent online receive a confirmation email.',
        'Tenants, who pay rent online, receive a confirmation email.',
        'Tenants who pay rent online receive, a confirmation email.'
      ],
      answer: 1,
      why: [
        'A single comma separates the subject from its verb *receive*.',
        'Correct. *Who pay rent online* tells which tenants, so no commas.',
        'Commas make the description extra, as if all tenants pay online. Here it tells which tenants.',
        'A comma should not separate a verb from its object.'
      ],
      explain: "*Who pay rent online* identifies **which** tenants get the email, so it is needed information and takes **no** commas. Choice A is the most common trap: a comma placed where a reader might pause, right between the subject and the verb."
    },
    {
      type: 'dropdown', skill: 'Avoid unnecessary commas',
      hint: 'Check each comma: does it split a subject from its verb, two verbs that share one subject, or an ending *when* clause?',
      stem: "Choose the correct option for each menu in this email.\n\nHi Sam,\n\nThe printer on the second [[0]] working again. Luis cleaned the paper [[1]] the toner. Please let me know if it [[2]] print the payroll reports.",
      blanks: [
        { options: ['floor is', 'floor, is', 'floor is,'], answer: 0 },
        { options: ['tray, and replaced', 'tray and replaced', 'tray and, replaced'], answer: 1 },
        { options: ['jams, when you', 'jams when, you', 'jams when you'], answer: 2 }
      ],
      explain: "**Menu 1:** *The printer on the second floor* is the subject, and *is* is the verb. Never split them with one comma. **Menu 2:** *Luis* does both actions (*cleaned... and replaced*), so no comma before *and*. **Menu 3:** a *when* clause at the **end** of a sentence takes no comma."
    },
    {
      type: 'mc', skill: 'Use apostrophes for ownership and contractions',
      stimulus: "Draft: *The two nurses lockers are next to the patients waiting room.*",
      hint: 'How many nurses own the lockers? Is the waiting room for one patient or many?',
      stem: 'Which revision is correct?',
      choices: [
        "The two nurse's lockers are next to the patient's waiting room.",
        "The two nurses lockers' are next to the patients' waiting room.",
        "The two nurses' lockers are next to the patients' waiting room.",
        "The two nurses' locker's are next to the patients waiting room."
      ],
      answer: 2,
      why: [
        '*Nurse\'s* means one nurse, but there are two. The waiting room is also for many patients.',
        'The apostrophe belongs on the owners (*nurses*), not on the things owned (*lockers*).',
        'Correct. Many owners ending in *-s* take an apostrophe after the *s*: *nurses\'*, *patients\'*.',
        '*Lockers* is a plain plural and needs no apostrophe, and *patients* still needs one.'
      ],
      explain: "Use the *of* test: *the lockers of the nurses* (plural owner ending in *s* → **nurses'**) and *the waiting room of the patients* (→ **patients'**). *Lockers* is just a plural, so it gets no apostrophe."
    },
    {
      type: 'multi', skill: 'Use apostrophes for ownership and contractions',
      hint: 'For each apostrophe, ask: does it show ownership or missing letters? If neither, it should not be there.',
      stem: 'Select **all** the sentences that use apostrophes correctly.',
      choices: [
        "The men's restroom is closed for cleaning.",
        "We sold forty ticket's for the raffle.",
        "The store didn't change its hours for the holiday.",
        "Mrs. Lee's two son's both work at the garage.",
        "The employees' parking lot was repaved last week."
      ],
      answer: [0, 2, 4],
      why: [
        'Correct. *Men* is a plural that does not end in *s*, so add *\'s*.',
        'Wrong. *Tickets* is a plain plural and needs no apostrophe.',
        'Correct. *Didn\'t* marks the missing *o*, and possessive *its* has no apostrophe.',
        'Wrong. *Mrs. Lee\'s* is right, but *sons* is a plain plural.',
        'Correct. The lot belongs to many employees, so the apostrophe goes after the *s*.'
      ],
      explain: "Choices A, C, and E are correct. Choice B should be *tickets*, and choice D should be *Mrs. Lee's two sons*. An apostrophe never makes a word plural."
    },
    {
      type: 'dropdown', skill: 'Apply capitalization rules',
      hint: 'Capitalize specific names, days, months, and holidays. Leave job titles without a name and seasons lowercase.',
      stem: "Choose the correct option for each menu in this memo.\n\n**Memo** · To: All Staff\n\nThe office will close early on [[0]]. Please send any questions to [[1]] before then. Next [[2]] we will move to our new building on Lincoln Avenue.",
      blanks: [
        { options: ['the Friday before Thanksgiving', 'the friday before thanksgiving', 'the Friday Before Thanksgiving'], answer: 0 },
        { options: ['our Office Manager, Ms. Hale,', 'our office manager, Ms. Hale,', 'our office manager, ms. Hale,'], answer: 1 },
        { options: ['Spring,', 'Spring', 'spring,'], answer: 2 }
      ],
      explain: "**Menu 1:** days of the week and holidays are capitalized (*Friday*, *Thanksgiving*), but an ordinary word like *before* is not. **Menu 2:** a job title that is not right before a name stays lowercase (*office manager*), while the name and its title *Ms.* are capitalized. **Menu 3:** seasons are lowercase, and the opening phrase *Next spring* takes a comma."
    },
    {
      type: 'mc', skill: 'Apply capitalization rules',
      hint: 'For each capital, ask: is this a specific name, or a general word?',
      stem: 'Which sentence uses capital letters correctly?',
      choices: [
        'The new clerk speaks Spanish and is taking a history class at Valley Community College.',
        'Our Doctor said to take the medicine with food.',
        'Drive North on Route 9 until you reach the Hospital.',
        'My aunt moved to the midwest after she retired from the Post office.'
      ],
      answer: 0,
      why: [
        'Correct. *Spanish* and the college name are capitalized; the general subject *history* is not.',
        '*Doctor* is a general title here, with no name after it, so it should be lowercase.',
        '*North* is a direction and *hospital* is a general word, so both should be lowercase.',
        '*Midwest* names a region and should be capitalized. *Post Office* should be fully capitalized or written as *the post office*.'
      ],
      explain: "Choice A capitalizes a language (*Spanish*) and a specific school name (*Valley Community College*) and leaves the general subject *history* lowercase. The others capitalize general words (*Doctor, North, Hospital*) or miss a region (*Midwest*)."
    }
  ]);

  /* ---------- r-editing-style ---------- */
  P('r-editing-style', [
    {
      type: 'dropdown', skill: 'Edit mixed-skill workplace documents',
      hint: 'Check each menu for tense, agreement, the right confused word, and sentence boundaries.',
      stem: "Choose the correct option for each menu in this memo.\n\n**To:** All Volunteers\n**From:** Teresa Gomez, Volunteer Coordinator\n**Re:** Winter coat drive\n\nThank you for helping with this year's coat drive. Last year, volunteers [[0]] more than 400 coats. This year, the collection boxes [[1]] in the lobby of every branch library. Volunteers should check [[2]] assigned boxes twice a week. If a box is full, please bring the coats to the community [[3]] will store them in Room 2.",
      blanks: [
        { options: ['collect', 'collected', 'have collected'], answer: 1 },
        { options: ['are located', 'is located', 'was located'], answer: 0 },
        { options: ['there', 'their', "they're"], answer: 1 },
        { options: ['center, we', 'center we', 'center. We'], answer: 2 }
      ],
      explain: "**Menu 1:** *Last year* is a finished past time, so simple past **collected**. **Menu 2:** the subject *boxes* is plural, so **are located**. **Menu 3:** the boxes belong to the volunteers: **their**. **Menu 4:** *please bring the coats to the community center* and *We will store them in Room 2* are two complete sentences, so use a **period**."
    },
    {
      type: 'mc', skill: 'Choose formal tone, precision, and conciseness',
      stimulus: "Draft: *Hey guys, the inspection thing is happening Tuesday, so make sure the kitchen is super clean or we're in big trouble.*",
      hint: 'Keep the facts (what, when, what to do), and replace slang and vague words.',
      stem: 'Which revision best uses formal, precise language?',
      choices: [
        'Hey everyone, the health inspection is on Tuesday, so the kitchen needs to be super clean.',
        'The health inspection is on Tuesday, so please make sure the kitchen is thoroughly clean.',
        'The inspection thing is on Tuesday; therefore, the kitchen must be cleaned in a very clean way.',
        'Please clean the kitchen.'
      ],
      answer: 1,
      why: [
        '*Hey everyone* and *super clean* are still too casual for a workplace notice.',
        'Correct. It names the event and the day, and it replaces slang with precise, formal words.',
        '*Inspection thing* is vague, and *cleaned in a very clean way* is wordy and repetitive.',
        'Too short. It drops the inspection and the day.'
      ],
      explain: "A strong formal revision keeps every real fact (a health inspection, Tuesday, a clean kitchen) and replaces slang (*hey guys, super, big trouble*) and vague words (*thing*) with exact ones. Choice D is the over-trimmed trap: it is clean but loses key facts."
    },
    {
      type: 'mc', skill: 'Choose formal tone, precision, and conciseness',
      stimulus: "Draft: *At this point in time, we are currently in the process of reviewing each and every application that was submitted to us for the open cashier position.*",
      hint: 'Cut phrases that repeat an idea, but keep what is being reviewed and for which job.',
      stem: 'Which revision is the most concise without losing meaning?',
      choices: [
        'We are now reviewing every application for the open cashier position.',
        'We are currently, at this time, reviewing all of the applications for the open cashier position.',
        'We are reviewing applications.',
        'In the process of reviewing each and every application for the open cashier position.'
      ],
      answer: 0,
      why: [
        'Correct. It keeps every fact and cuts the padding.',
        '*Currently* and *at this time* repeat the same idea.',
        'Too short. It drops which position the applications are for.',
        'This is a fragment and keeps the wordy *each and every*.'
      ],
      explain: "*At this point in time*, *currently*, and *in the process of* all just mean *now*. *Each and every* means *every*. Choice A keeps the real facts (reviewing every application, open cashier position) in a short, complete sentence."
    },
    {
      type: 'mc', skill: 'Organize and unify paragraphs',
      stimulus: "**Member Newsletter** · Lakeview Food Co-op\n\n(1) The Lakeview Food Co-op will begin offering home delivery on May 1. (2) Members can place orders online or by phone until 10 a.m. for same-day delivery. (3) The co-op was founded in 1987 by a group of twelve families. (4) Deliveries cost $3 for orders under $40 and are free for larger orders.",
      hint: 'Which sentence is true but not about the main topic of the paragraph?',
      stem: 'Which sentence should be removed to improve the unity of the paragraph?',
      choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
      answer: 2,
      why: [
        'Sentence 1 is the topic sentence: it introduces home delivery.',
        'Sentence 2 explains how to order a delivery, which supports the topic.',
        'Correct. The co-op\'s history has nothing to do with the new delivery service.',
        'Sentence 4 gives delivery costs, which supports the topic.'
      ],
      explain: "The paragraph is about the **new home delivery service**. Sentences 2 and 4 explain how to order and what it costs. Sentence 3 may be true and interesting, but it is about the co-op's history, so it breaks the paragraph's unity."
    },
    {
      type: 'mc', skill: 'Organize and unify paragraphs',
      stimulus: "**Notice** · Hartwell Manufacturing\n\n(1) ___ (2) Workers who bike to the plant can now lock their bikes in a covered rack near Gate C. (3) The company also pays half the cost of a monthly bus pass. (4) Staff who carpool with two or more coworkers get a reserved parking spot near the main entrance.",
      hint: 'The best topic sentence covers all three details without being too broad or too narrow.',
      stem: 'Which sentence is the best topic sentence for this paragraph?',
      choices: [
        'Many people ride bicycles for exercise.',
        'The bike rack near Gate C is covered.',
        'Parking near the main entrance is limited.',
        'The company now offers several benefits for workers who do not drive to work alone.'
      ],
      answer: 3,
      why: [
        'Too broad and off topic. The paragraph is about company benefits, not exercise.',
        'Too narrow. It covers only the bike rack in sentence 2.',
        'Too narrow, and the paragraph does not discuss a parking shortage.',
        'Correct. Biking, bus passes, and carpooling are all ways to avoid driving alone.'
      ],
      explain: "A topic sentence names the paragraph's main point and covers every detail. Biking (sentence 2), bus passes (sentence 3), and carpooling (sentence 4) are all **benefits for workers who don't drive alone**. The other choices are too broad or cover only one detail."
    },
    {
      type: 'mc', skill: 'Split or combine paragraphs cleanly',
      stimulus: "**Shop News** · Corner Oven Bakery\n\nParagraph A: (1) Our bakery will start a loyalty program on June 1. (2) Customers will earn one point for every dollar they spend.\n\nParagraph B: (3) After earning 50 points, customers get a free loaf of bread.\n\nParagraph C: (4) We are also hiring two part-time cashiers. (5) Applications are available at the counter.",
      hint: 'Which short paragraphs are about the same topic?',
      stem: 'Which change would most improve the organization of this notice?',
      choices: [
        'Combine paragraphs B and C.',
        'Move sentence 4 to the end of paragraph A.',
        'Combine paragraphs A and B.',
        'Split paragraph A after sentence 1.'
      ],
      answer: 2,
      why: [
        'Paragraph B is about the loyalty program, and paragraph C is about hiring. They are different topics.',
        'Sentence 4 is about hiring, so it does not belong with the loyalty program.',
        'Correct. Paragraphs A and B both explain the loyalty program, so they belong together.',
        'Sentences 1 and 2 are about the same program. Splitting them would make the notice choppier.'
      ],
      explain: "Paragraph B is a single sentence that continues explaining the **loyalty program** from paragraph A, so the two should be combined. Paragraph C switches to a new topic (hiring), so it correctly stands alone."
    },
    {
      type: 'dropdown', skill: 'Choose formal tone, precision, and conciseness',
      hint: 'Choose wording that is formal, clear, and free of padding.',
      stem: "Choose the best option for each menu in this notice.\n\n**Notice to Tenants**\n\nThe management office [[0]] on Monday, October 6. [[1]], rent payments can be left in the locked drop box beside the mailroom door. We [[2]] for any inconvenience.",
      blanks: [
        { options: ['is gonna be shut', 'will be closed', 'will be closed and not open at all'], answer: 1 },
        { options: ['While the office is closed during that time period on that day', 'While the office is closed', 'While we are out doing our thing'], answer: 1 },
        { options: ['apologize', 'are super sorry', 'would like to say that we apologize'], answer: 0 }
      ],
      explain: "**Menu 1:** **will be closed** is formal and complete. *Gonna be shut* is slang, and *closed and not open at all* repeats itself. **Menu 2:** **While the office is closed** is clear. The first choice pads the sentence with *during that time period on that day*, and the third is too casual. **Menu 3:** **apologize** is direct and formal. *Super sorry* is slang, and *would like to say that we apologize* is wordy."
    },
    {
      type: 'dropdown', skill: 'Edit mixed-skill workplace documents',
      hint: 'Run the four-pass check on each menu: boundaries, capitals and apostrophes, grammar, then style.',
      stem: "Choose the correct option for each menu in this letter.\n\nDear Ms. Bradley,\n\nThank you for contacting Northside Appliance Repair. Our technician, [[0]] will arrive between 9 and 11 a.m. on Thursday. He will inspect the [[1]] give you a written estimate. [[2]] no charge for the visit if you choose our repair service. Please make sure a parking spot is [[3]] will be bringing heavy tools.",
      blanks: [
        { options: ['Mr. Dale', 'Mr. Dale,', 'mr. Dale,'], answer: 1 },
        { options: ['dryer and', 'dryer, and', 'dryer. And'], answer: 0 },
        { options: ['Their is', "Theirs'", 'There is'], answer: 2 },
        { options: ['available, he', 'available because he', 'available. Because he'], answer: 1 }
      ],
      explain: "**Menu 1:** *Mr. Dale* renames *our technician* and is extra information, so it needs a closing comma to match the one after *technician*. *Mr.* is capitalized. **Menu 2:** *He* does both actions (*inspect... and give*), so no comma before *and*. **Menu 3:** *There is no charge* tells that something exists, so **There is**. **Menu 4:** a comma alone makes a comma splice, and *Because he will be bringing heavy tools* after a period is a fragment. **because he** joins the reason to the sentence correctly."
    }
  ]);

})();
