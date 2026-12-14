/* RLA Unit 1: Reading Comprehension Basics
   All passages are original, except the history facts in the Galveston passage (public record). */
(function () {
  const L = window.GED.lesson;

  /* ---------- Shared passages (reused by several quiz questions, like the real test) ---------- */

  const P_SLEEP = `
**Rest Is Part of the Job**

*From the employee newsletter of Lakeview Regional Hospital*

Nearly a third of our staff works evenings or nights. These employees keep the hospital running while the rest of the city sleeps, but many of them tell us they struggle to rest during the day. The good news is that a few changes can make daytime sleep deeper and longer.

The human body runs on an internal clock that follows a cycle of about 24 hours. This clock is set mainly by light. Bright light tells the brain it is time to be awake, and darkness tells it to get ready for sleep. That is why the drive home after a night shift can work against you: morning sunlight signals your brain to start the day just when you need to wind down. Wearing dark sunglasses on the way home can help.

Once you are home, make your bedroom as dark, quiet, and cool as you can. Blackout curtains or a sleep mask block daylight. A fan or a white-noise app can cover the sounds of traffic and neighbors. Let family members know your sleep hours, and silence your phone.

Timing matters too. Caffeine can stay in the body for many hours, so a cup of coffee late in your shift may still keep you awake at 9 a.m. Try to have your last caffeinated drink in the first half of the shift. When you can, keep the same sleep schedule on your days off, even if you stay up a little later.

None of these steps is difficult on its own. Together, they give the body what it needs: a steady signal that it is time to rest.`;

  const P_HEAT_PLAN = `
**Warehouse Heat Plan Shows Early Results**

*From the Harbor County Business Weekly*

Last July, two workers at Northgate Distribution's warehouse on Route 9 were taken to the hospital with heat exhaustion. Both recovered, but the incidents pushed the company to change how it handles hot weather.

This spring, Northgate introduced a written heat plan. When the temperature inside the building rises above 85 degrees, every worker gets an extra 10-minute break each hour in an air-conditioned break room. Water stations, once found only near the loading docks, now stand at the end of every aisle. New employees start with shorter shifts and lighter loads during their first week so their bodies can adjust to the heat. Supervisors also received training to spot warning signs such as dizziness, heavy sweating, nausea, and confusion.

So far, the plan seems to be working. No heat illnesses were reported this summer, even during a nine-day stretch when outdoor temperatures topped 95 degrees. Operations manager Lena Ortiz admits that the number of boxes packed per hour dipped slightly during the hottest weeks. "That is a trade I will make every time," she said. "A worker in the hospital packs zero boxes."

Not every employee loves the change. Some say the hourly breaks interrupt their rhythm. Still, most workers who spoke to the Weekly said they feel safer than they did a year ago.`;

  const P_LAST_SHIFT = `
**Last Shift**

At 6:40 a.m., twenty minutes before his shift, Walt Kowalski was already standing beside Line 3. He had stood in the same spot for thirty-one years, close enough to hear the bottling machine's steady clatter change if anything went wrong.

"You know you could have stayed home today," said Tasha, the young line lead. "Nobody expects you to work on your last day."

Walt only shrugged and ran a thumb along the conveyor rail, checking for the loose bolt he had reported twice that month. It was still loose. He pulled a small wrench from his back pocket and tightened it himself.

All morning, people found reasons to walk past Line 3. A forklift driver stopped to shake his hand. Two women from shipping brought a card signed by what looked like half the plant. Walt thanked each of them quickly and turned back to the machine before they could see his face.

At lunch, Tasha found him sitting alone, his sandwich untouched. He held out the wrench.

"The bolt on the third rail," he said. "Check it every Monday. They'll tell you maintenance will handle it. Check it anyway."

She took the wrench and slipped it into her own pocket. "Every Monday," she said.

When the final whistle blew at 3:00, Walt did not move right away. He waited until the line went quiet, the last bottles rattling into their cases, before he picked up his lunchbox and walked toward the door.`;

  const P_HEAT_ISLAND = `
**Why Cities Run Hot**

On a summer afternoon, a downtown street can feel much hotter than a park only a few miles away. Scientists call this the *urban heat island* effect. Cities are often several degrees warmer than the countryside around them, and the difference can be even greater at night.

The cause lies mostly in what cities are made of. Dark roofs, asphalt roads, and parking lots absorb sunlight during the day and retain that heat for hours, slowly releasing it after the sun goes down. Tall buildings trap warm air and block breezes. In the countryside, by contrast, fields and forests stay cooler. Plants release water vapor through their leaves, a process that cools the air around them, much as sweat cools the skin.

The effects are not shared equally. Neighborhoods with few trees and many paved surfaces are hit hardest, and these are often neighborhoods where residents have lower incomes. Older adults, young children, and people who work outdoors are especially vulnerable, because extreme heat can quickly lead to dehydration and heat stroke.

Cities are now trying to mitigate the problem. Some are planting thousands of trees to widen the tree canopy, the layer of leaves and branches that shades the ground. Others offer rebates to building owners who install "cool roofs," which are coated in light colors that reflect sunlight instead of absorbing it. These steps will not cool a city overnight, but over time they can make summer streets safer for everyone.`;

  const P_GALVESTON = `
**The Storm That Rebuilt a City**

On September 8, 1900, a powerful hurricane struck Galveston, Texas, a busy port city built on a low, narrow island in the Gulf of Mexico. At the time, the highest point in the city stood less than nine feet above sea level. As the storm came ashore, it pushed a wall of seawater across the entire island. Winds tore houses apart, and the floating wreckage battered the buildings that were still standing. By the next morning, at least 6,000 people were dead. The storm remains the deadliest natural disaster in United States history.

Survivors could have abandoned the island. Instead, they decided to rebuild it so that such a disaster could never happen again. In 1902, workers began building a massive concrete seawall along the Gulf shore. When the first section, about three miles long, was finished in 1904, the city turned to an even bolder project: raising the ground itself. Over the next several years, homes, churches, and shops were lifted on jacks while sand pumped from the bottom of the bay was poured underneath. In some places near the seawall, the ground rose by as much as 17 feet.

The disaster changed more than the shoreline. Local leaders believed the old city council was too slow and divided to manage the recovery. In 1901, even before work on the seawall began, Galveston placed its government in the hands of a small commission of five members, each in charge of one area, such as finance or public safety. The "Galveston plan" soon spread, and hundreds of American cities adopted some form of commission government.

The new defenses faced a real test in 1915, when another strong hurricane hit the island. The seawall held, and far fewer people died than in 1900.`;

  const P_HEALTH_PLANS = `
**Choosing a Health Plan: HMO or PPO?**

*From an employee benefits guide*

During open enrollment, you will choose between two kinds of health plans.

With an **HMO** (health maintenance organization), you choose a primary care doctor who manages your care. If you need a specialist, such as a skin doctor or a heart doctor, your primary care doctor must first give you a referral. The HMO pays only for doctors and hospitals in its network, except in emergencies. In exchange for these limits, HMO premiums, the amount taken from each paycheck, are usually lower.

A **PPO** (preferred provider organization) gives you more freedom. You can see a specialist without a referral, and the plan still pays part of the cost if you visit a doctor outside its network, although you will pay more for that visit. Because of this flexibility, PPO premiums are usually higher.

Both plans cover preventive care, such as yearly checkups and many vaccines, at no extra cost when you use an in-network provider. If you rarely see a doctor and like having one person coordinate your care, an HMO may save you money. If you see specialists often or want to keep a doctor who is outside the network, a PPO may be worth the higher price.`;

  /* ======================================================================
     Lesson 1: Main Idea and Supporting Details
     ====================================================================== */
  const P_LED = 'Small changes at home can lower an electric bill. LED light bulbs use far less energy than old-style bulbs. Unplugging chargers and appliances when they are not in use stops them from drawing power. Washing clothes in cold water saves the energy that would be used to heat the water.';
  const P_GARDEN = 'When the empty lot on Fifth Avenue became the Fifth Avenue Community Garden, neighbors expected fresh vegetables. They did not expect the other changes. Residents who had lived on the same block for years without speaking now meet on Saturday mornings to weed and water. Older gardeners teach younger ones how to save seeds. Last summer, the group held its first block party, and more than 200 people came.';
  const P_BUS = 'A later bus helps adults attend evening classes at the trade school. The last bus used to leave at six. Now a bus leaves at nine. The new stop has a blue shelter. After the change, average attendance rose from 14 to 23 students per night.';
  const P_TECH_MEMO = `Starting next month, all field technicians will log repair notes on a shared tablet instead of turning in paper tickets on Fridays. Dispatchers will be able to see open parts requests the same afternoon, which means fewer return trips to the warehouse. Customers will also receive an automated text when a technician is ten minutes away. The fleet vans were washed last Tuesday.`;
  L({
    id: 'r-main-idea', guided: true, quizOrder: [6, 5, 7, 8, 0, 1, 2, 3, 4],
    examples: {
      'Identify the central claim': 'When the main idea is implied',
      'Choose supporting evidence': 'Supporting detail questions',
      'Find a stated detail': 'Where to look'
    },
    objectives: ['Tell the difference between a topic and a main idea', 'Find a main idea that is stated or only suggested', 'Pick out the details that support the main idea', 'Spot the wrong-answer traps on main idea questions'],
    body: `
      **Quick check** · Read this short headline: *"City Extends Free Transit Pass Program for Job Seekers."* In two or three words, what is the **topic**?

      :::solution Check your answer
      The topic is **free transit passes** (or the transit pass program). A topic names the subject in a few words; it does not state a full claim yet.
      :::

      Almost every reading passage on the GED comes with at least one question about its main idea. It is also the skill you use every day when you read a work email, a lease, or a news story and ask, "What is the point here?"

      Read this workplace memo and guess its main point before looking at any rules:

      > ${P_TECH_MEMO}

      :::solution Jot down a quick prediction
      Notice that three sentences describe how the new tablet system improves communication with dispatchers and customers—while one sentence about washing vans doesn't connect to that change. Hold onto your prediction; you'll test it at the end of the lesson.
      :::

      If you watch the video, listen for the difference between a broad topic and a full main idea sentence.

      {{video}}

      ## Topic, main idea, and details

      Every reading passage has a **topic** (the subject in a word or two), a **main idea** (the central point the author wants you to understand), and **supporting details** (the facts, examples, and numbers that back it up). Telling these three apart keeps you from picking a narrow detail when a question asks for the big picture.

      - **Topic**: what the text is about, in a word or two. *Example:* night-shift sleep.
      - **Main idea**: the most important point the author wants you to understand about the topic. It is a full sentence. *Example:* Night-shift workers can sleep better by controlling light, noise, and timing.
      - **Supporting details**: the facts, examples, reasons, and numbers that back up the main idea. *Example:* Blackout curtains block daylight.

      Why does this distinction matter? Think of a table: the main idea is the tabletop, and the supporting details are the legs that hold it up. If a sentence could be one of the legs, it is a detail, not the main idea.

      | | Question it answers | Example |
      |---|---|---|
      | Topic | What is it about? | Cross-training at work |
      | Main idea | What is the author's point about it? | Cross-training makes a small business stronger. |
      | Detail | How does the author show it? | Stockroom workers covered the registers when cashiers were sick. |

      ## Where to look

      A **stated main idea** is written out directly in one sentence of the passage, while an **implied main idea** is suggested by the details without being spelled out. Knowing where writers usually place a stated point saves reading time and helps you verify that every detail supports it.

      Why look at the first and last sentences first? Writers usually tell you their point up front so you know what to expect, or sum it up at the end after giving the evidence. Still, never assume—always test whether the rest of the text backs up that sentence.

      :::steps Finding the main idea
      1. **Name the topic.** In two or three words, what is this about?
      2. **Ask, "What is the author saying about that topic?"** Look at the first and last sentences first.
      3. **Test it.** Do most of the other sentences support this idea? If only one or two do, it is a detail.
      4. **Say it in your own words** in one sentence *before* you look at the answer choices.
      5. **Pick the choice closest to your sentence**, then make sure it covers the whole passage, not just one part.
      :::

      :::example A stated main idea
      > Cross-training makes a small business stronger. At Delgado Hardware, cashiers spend one week a month learning to work in receiving, and stockroom staff learn to run the registers. When two cashiers called in sick last December, stockroom workers stepped in and the lines never backed up. Employees also say the training makes their days less repetitive.

      **Topic:** cross-training. **What does the author say about it?** The first sentence makes a claim: it makes a business stronger. **Test it:** the December story shows the store kept running, and the comment about less repetitive days shows a second benefit. Every other sentence supports the first one. So the main idea is stated in sentence 1.

      Notice what is *not* the main idea: "Cashiers learn to work in receiving." That is true, but it is one leg of the table.
      :::

      {{check:0}}

      {{check:2}}

      ## When the main idea is implied

      An **implied main idea** is a central point that no single sentence states directly. You need to recognize implied main ideas because real-world emails and test passages often list several facts or actions and leave it to the reader to sum them up.

      Why add up the details instead of guessing? Because every valid implied main idea must fit **all** the key clues together, like pieces of the same puzzle.

      :::example An implied main idea
      > The Eastside Health Clinic now opens at 7:00 a.m. on weekdays instead of 9:00. It added Saturday hours last month. Patients can book appointments by text message, and a nurse returns calls the same day. The waiting room now has a children's play corner and free Wi-Fi.

      No sentence states the point. Ask what all the details have in common: earlier hours, weekend hours, easier booking, quick callbacks, a more comfortable waiting room. Each one makes the clinic **easier and more convenient for patients to use**. That is the implied main idea.

      A choice such as "The clinic opens at 7:00 a.m." is too narrow. A choice such as "Health care in America is improving" is too broad: the paragraph is about one clinic.
      :::

      {{check:3}}

      ## Supporting detail questions

      **Supporting detail questions** ask for a specific fact, reason, or example stated in the text to back up the author's point. Checking the passage line by line prevents you from falling for outside knowledge or familiar words placed in the wrong context.

      Why return to the text instead of answering from memory? Test writers often reuse a real word from the passage inside a wrong answer choice—switching who did what or which paragraph it came from.

      Detail questions often begin "According to the passage..." or "The author states that...". The answer is written in the text, usually in slightly different words. Go back and find it. Don't answer from memory, and don't answer from what *you* know about the topic.

      > [!warn] Common traps on main idea questions
      > Wrong answer choices on the GED are usually built in one of these ways:
      > - **Too narrow:** a true detail from the passage, but only one part of it.
      > - **Too broad:** a big statement that goes far beyond what the passage covers.
      > - **True, but not in the passage:** it may be a fact in real life, but this author never says it.
      > - **The opposite or a twist:** it uses words from the passage but changes the meaning.
      > - **Right idea, wrong part:** it sums up one paragraph, not the whole passage.

      > [!strategy] Predict, then match
      > For main idea questions, cover the answer choices and say the point in your own words first. Then find the closest match. If two choices seem right, pick the one that covers **more of the passage** without going beyond it.

      ### Where did this go off track?

      {{check:1}}

      ## Back to the technician memo

      Return to the memo from the opening of the lesson and test which details actually support its central point.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc',
        stimulus: P_LED,
        skill: 'Identify the central claim', hint: 'Which answer covers light bulbs, chargers and laundry?', stem: 'What is the main idea of the paragraph?',
        choices: ['LED bulbs use less energy than old-style bulbs.', 'Simple habits at home can reduce electricity costs.', 'Electric companies charge too much for power.', 'Cold water gets clothes cleaner than hot water.'],
        answer: 1,
        coach: ['That covers only one of the three examples. Which choice covers bulbs, chargers, and laundry?', null, 'Does the paragraph complain about utility rates, or show what a household can do?', 'Check the wording: does it say cold water cleans better, or saves something else?'],
        why: ['True, but it is only one of three examples. Too narrow.', 'Correct. The first sentence states it, and every other sentence is an example of it.', 'The paragraph never says this. It is an opinion from outside the text.', 'The paragraph says cold water saves energy, not that it cleans better.'],
        explain: 'The first sentence states the main idea, and the other three sentences give examples (LED bulbs, unplugging, cold water). The most tempting wrong answer, A, is a true detail, but it is only one leg of the table.'
      },
      {
        type: 'mc',
        stimulus: P_LED,
        skill: 'Identify the central claim', hint: 'Does this answer account for the other two examples?', stem: 'A learner chose "LED light bulbs use far less energy than old-style bulbs" as the main idea of the paragraph above. What kind of mistake is this?',
        choices: ['The choice is too broad.', 'The choice says the opposite of the passage.', 'The choice is too narrow.', 'The choice is not mentioned in the passage.'],
        answer: 2,
        coach: ['Does the choice cover more than the paragraph, or less than the whole paragraph?', 'The LED statement is actually true in the paragraph. Why isn\'t it the main idea?', null, 'Reread the second sentence—LED bulbs are right there. What is the problem with picking that sentence as the main idea?'],
        explain: 'The LED sentence **is** in the passage and is true, so it is not the opposite or missing. But it covers only one example, so it is **too narrow**. A main idea has to cover all the details.'
      },
      {
        type: 'mc',
        stimulus: 'At Oakridge Packaging, workers used to wait up to twenty minutes at the loading dock when two trucks arrived at the same time. In April, the supervisor assigned odd-numbered bays to morning deliveries and even-numbered bays to afternoon pickups. Since then, average dock wait time has dropped to six minutes.',
        skill: 'Find a stated detail',
        hint: 'Look at the first sentence for the earlier wait time.',
        stem: 'According to the paragraph, how long did workers wait at the loading dock **before** the April change?',
        choices: ['Six minutes', 'Up to twenty minutes', 'Only in the morning', 'Forty minutes'],
        answer: 1,
        coach: ['Six minutes is the wait time after the change. Look at the first sentence.', null, 'Morning and afternoon describe the new bay schedule, not the earlier wait time.', 'Where does forty appear? Check the exact number in sentence 1.'],
        explain: 'Sentence 1 states directly that workers "used to wait **up to twenty minutes**." Six minutes is the new average after the change.'
      },
      {
        type: 'mc',
        stimulus: 'By 7:15 a.m., the downtown bakery\'s pastry case was already half empty. Three regular customers walked out holding boxes tied with twine, while a line of office workers stretched past the front door. Behind the counter, the owner slid another tray of warm cinnamon rolls onto the rack.',
        skill: 'Identify the central claim',
        hint: 'Add up the half-empty case, the line out the door, and the extra tray coming out.',
        stem: 'Which main idea is **implied** by this paragraph?',
        choices: ['The bakery does not hire enough workers.', 'The bakery is very busy early in the morning.', 'Office workers only buy cinnamon rolls.', 'The bakery plans to open a second location.'],
        answer: 1,
        coach: ['Does the paragraph complain about staffing, or show high customer demand?', null, 'Cinnamon rolls are one detail, and the text never says office workers buy only those.', 'Nothing in the clues points to opening another store.'],
        explain: 'No single sentence states that the bakery is busy, yet the half-empty case by 7:15 a.m., customers leaving with boxes, and a line out the door all point to **a very busy morning**.'
      },
      {
        type: 'mc',
        contextInLesson: true,
        stimulus: P_TECH_MEMO,
        skill: 'Choose supporting evidence',
        reflect: 'How did your opening prediction compare with what the supporting details actually show?',
        hint: 'Ask which detail shows a benefit of switching to shared tablets.',
        stem: 'Which detail from the technician memo **does not** support the main idea that shared tablets will improve field service?',
        choices: [
          'Dispatchers will see open parts requests the same afternoon.',
          'Fewer return trips to the warehouse will be needed.',
          'Customers will receive an automated text when a technician is nearby.',
          'The fleet vans were washed last Tuesday.'
        ],
        answer: 3,
        coach: ['That detail shows faster communication from the tablet system.', 'Cutting extra warehouse trips is a direct result of logging requests on the tablet.', 'Customer texts are part of the automated system described in the memo.', null],
        explain: 'Dispatch visibility, fewer warehouse trips, and customer alerts all support the tablet rollout. **Washing the fleet vans** is a true statement in the memo that has nothing to do with the tablet system.'
      }
    ],
    keyPoints: [
      'The topic is a word or two; the main idea is a full sentence about the topic.',
      'Supporting details are the facts, examples, and reasons that hold up the main idea.',
      'If no sentence states the point, add up what the details have in common.',
      'Predict the main idea in your own words before reading the choices.',
      'Watch for choices that are too narrow, too broad, or true but not in the passage.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_SLEEP,
        skill: 'Identify the central claim', hint: 'Find the point that connects the advice in every paragraph.', stem: 'Which statement best expresses the main idea of the passage?',
        choices: ['Night-shift workers should give up coffee completely.', 'Working at night is harmful to a person\'s long-term health.', 'Night-shift workers can sleep better by managing light, noise, and timing.', 'The hospital needs more employees who are willing to work at night.'],
        answer: 2,
        coach: ['Does the passage say to quit coffee completely, or only to time it?', 'Check whether the passage discusses long-term health harms or practical sleep habits.', null, 'Hiring is not mentioned; look at what each paragraph tells current workers to do.'],
        why: ['Too far. The passage suggests timing caffeine, not giving it up, and caffeine is only one detail.', 'The passage never makes this claim. It is outside information.', 'Correct. Every paragraph gives one of these strategies.', 'The passage mentions night staff, but hiring is not its point.'],
        explain: 'Each body paragraph gives one kind of strategy: light (sunglasses), the bedroom (dark, quiet, cool), and timing (caffeine, steady schedule). The last paragraph sums it up. Choice A is tempting because caffeine is mentioned, but the passage only says to have the last cup earlier, and it is only one detail.'
      },
      {
        type: 'mc', stimulus: P_SLEEP,
        skill: 'Find a stated detail', followUp: true, hint: 'Reread the sentence about light on the way home.', stem: 'According to the passage, why can the drive home after a night shift make it harder to sleep?',
        choices: ['Traffic noise makes workers tense and alert.', 'Morning sunlight signals the brain that it is time to wake up.', 'Workers often drink coffee during the drive.', 'The drive cuts into the hours available for sleep.'],
        answer: 1,
        coach: ['Traffic noise is mentioned in paragraph 3 about the bedroom, not the drive.', null, 'Look at paragraph 4—coffee is discussed late in the shift, not on the drive.', 'Check paragraph 2 for what the drive exposes workers to.'],
        explain: 'The second paragraph says morning sunlight "signals your brain to start the day just when you need to wind down." Choice A borrows the word "traffic" from a different paragraph, where it is about noise at home, not the drive.'
      },
      {
        type: 'mc', stimulus: P_SLEEP,
        skill: 'Choose supporting evidence', hint: 'Which example shows that when you do something matters?', stem: 'Which detail from the passage best supports the idea that **timing** affects sleep?',
        choices: ['"A fan or a white-noise app can cover the sounds of traffic and neighbors."', '"Blackout curtains or a sleep mask block daylight."', '"Nearly a third of our staff works evenings or nights."', '"A cup of coffee late in your shift may still keep you awake at 9 a.m."'],
        answer: 3,
        coach: ['That detail is about blocking noise in the bedroom, not timing.', 'Curtains block light, which is discussed in the bedroom section.', 'That statistic introduces who the newsletter is for, not timing.', null],
        explain: 'The coffee sentence shows that *when* you do something (drink caffeine late in the shift) affects sleep hours later. The curtains and fan details support a different point: making the bedroom dark and quiet.'
      },
      {
        type: 'mc',
        stimulus: 'Last spring, the Maple Street Food Pantry served about 90 families a week. By fall, that number had grown to 140. The pantry\'s shelves are now often empty by Thursday, and volunteers have started turning people away before closing time. The pantry\'s director says donations have stayed about the same all year.',
        skill: 'Identify the central claim', stem: 'Which main idea is **suggested** by the paragraph?',
        choices: ['The pantry\'s volunteers are not working hard enough.', 'The need for food has grown faster than donations.', 'The pantry should close earlier on Thursdays.', 'Many new families moved to Maple Street in the fall.'],
        answer: 1,
        coach: ['Does the paragraph blame volunteers, or compare families served with donations?', null, 'Closing early is a guess about what to do, not what the numbers show.', 'The paragraph never says why more families needed food.'],
        hint: 'Put two details side by side: what happened to the number of families, and what happened to donations?',
        explain: 'Families served rose from 90 to 140, but donations "stayed about the same," so the shelves run out. The implied point is that **demand is outgrowing supply**. Choice D might explain the increase, but the paragraph never says why more families came.'
      },
      {
        type: 'drag',
        skill: 'Choose supporting evidence', hint: 'Which sentence could the others all support?', stem: 'These sentences come from one paragraph. Drag each sentence to show whether it is the **main idea** or a **supporting detail**.',
        items: ['Late payments can lower your credit score.', 'Setting up automatic bill payments can protect your credit and save you time.', 'Some utility companies give a small discount for automatic payments.', 'You no longer have to remember a dozen due dates each month.'],
        targets: [{ label: 'Main idea', answer: [1] }, { label: 'Supporting detail', answer: [0, 2, 3] }],
        explain: 'The second sentence makes the overall point (automatic payments protect credit and save time). The others are reasons that support it: avoiding late payments, getting a discount, and not tracking due dates. A detail is usually more specific than the main idea.'
      },
      {
        type: 'mc',
        stimulus: P_GARDEN, skill: 'Identify the central claim', followUp: true,
        hint: 'Which title can cover the whole story?',
        coach: [null, 'Do we get planting instructions, or do we learn about people?', 'What happened after the lot changed?', 'Which title also explains the block party?'],
        stem: 'Which title best fits the paragraph?',
        choices: ['A Garden That Grew a Neighborhood', 'How to Grow Vegetables in a City Lot', 'The Problem with Empty City Lots', 'Saving Seeds for Next Year'],
        answer: 0,
        explain: 'A good title states the main idea. The paragraph is about the unexpected result: neighbors got to know each other. Choice B is the trap: the garden grows vegetables, but the paragraph is not a how-to guide. Choice D is too narrow (one detail).'
      },
      {
        type: 'multi', stimulus: P_GARDEN, skill: 'Choose supporting evidence',
        prediction: 'In one sentence, what is the main idea of this paragraph?',
        predictionHint: 'What changed besides the vegetables?',
        stem: 'Which **two** details best show a change in how neighbors relate to one another?',
        choices: ['The lot used to be empty.', 'Neighbors who never spoke now weed and water together.', 'People expected vegetables.', 'The group held its first block party.'],
        answer: [1, 3], hint: 'Look for two things people do together now.',
        explain: 'Working side by side and holding a **first block party** both show new connections. The lot and the vegetables tell us about the setting and the original goal.'
      },
      {
        type: 'mc', stimulus: P_BUS, skill: 'Identify the central claim',
        stem: 'Which claim does the writer make about the new bus route?',
        choices: ['The route is popular because the buses are new.', 'The route helps more adults attend evening classes.', 'The school should offer weekend classes.', 'The school needs a larger parking lot.'],
        answer: 1, hint: 'What became possible once the bus ran later?',
        coach: ['Does the paragraph say anything about the age of the buses?', null, 'Weekend classes are not mentioned in the paragraph.', 'Parking is outside the paragraph; focus on evening attendance.'],
        explain: 'The new route gives students a way home after class. The change in attendance shows how much that matters.'
      },
      {
        type: 'mc', stimulus: P_BUS, skill: 'Choose supporting evidence', followUp: true,
        stem: 'Which sentence gives the strongest evidence that the route helps students attend class?',
        choices: ['The last bus used to leave at six.', 'The new stop has a blue shelter.', 'After the change, average attendance rose from 14 to 23 students per night.', 'Now a bus leaves at nine.'],
        answer: 2, hint: 'Which sentence measures what happened in the classroom?',
        coach: ['That describes the old schedule, not whether students attended.', 'The color of the shelter does not measure student attendance.', null, 'That states the new schedule, not the result in class.'],
        explain: 'The increase **from 14 to 23** directly measures attendance. The bus times explain how the change could help, but only the attendance count shows a result.'
      }
    ],
    recall: [
      { type: 'mc', skill: 'Identify the central claim', stimulus: 'A factory used to print all notices in English. Now it posts them in the three languages most workers use. Fewer workers miss training sessions, and more sign up for overtime before the deadline.',
        hint: 'What changed for both training and overtime?', stem: 'What is the main idea?', choices: ['Training is now optional.', 'Overtime is unpopular.', 'Multilingual notices help workers act on information.'], answer: 2,
        coach: ['Notice that fewer workers miss training—it is not optional.', 'More workers signed up for overtime, not fewer.', null],
        explain: 'Both training and overtime improved when workers could read the notices.' },
      { type: 'mc', skill: 'Identify the central claim', stimulus: 'The library moved a few desks into a quiet room. Job seekers use it for interviews by video. Students meet tutors there online. Even a small private space can make the library useful in new ways.',
        hint: 'Find what interviews and tutoring have in common.', stem: 'Which title covers the whole paragraph?', choices: ['One Quiet Room, Several New Uses', 'Preparing for Job Interviews', 'Finding a Tutor'], answer: 0,
        coach: [null, 'Job interviews are only one of the uses described.', 'Tutoring is only part of the paragraph; look for a title that covers both.'],
        explain: 'The room supports both interviews and tutoring. Each other title covers only one use.' },
      { type: 'mc', skill: 'Choose supporting evidence', stimulus: 'A grocery store tried clearer aisle signs. The signs are green. Staff now answer half as many questions about where to find products. The store will keep the signs.',
        hint: 'Look for a change in how often shoppers need help.', stem: 'Which detail best supports the idea that the signs help people find products?', choices: ['The signs are green.', 'Staff get half as many questions about product locations.', 'The signs will stay.'], answer: 1,
        coach: ['Color does not show whether shoppers found items more easily.', null, 'Keeping the signs is a decision, not the proof that they worked.'],
        explain: 'The drop in questions measures the specific difficulty that the signs were meant to fix.' },
      { type: 'mc', skill: 'Choose supporting evidence', stimulus: 'A repair shop began sending text reminders. The owner set up the system in May. Missed appointments fell from twelve a month to three. The messages include the shop address.',
        hint: 'Which sentence gives a before and after comparison?', stem: 'Which fact supports the claim that reminders help customers keep appointments?', choices: ['The launch was in May.', 'Each text includes the address.', 'Monthly missed appointments dropped from twelve to three.'], answer: 2,
        coach: ['The start month tells when it began, not whether it worked.', 'That tells what is inside the text, not whether customers showed up.', null],
        explain: 'The decrease directly measures how often customers missed their appointments.' },
      { type: 'mc', skill: 'Find a stated detail', stimulus: 'Bayside Credit Union recently updated its mobile app. Members can now deposit checks by taking a photo, lock a misplaced debit card with one tap, and set weekly balance alerts. Customer support remains open by phone from 8:00 a.m. to 6:00 p.m. on weekdays.',
        hint: 'Look at the end of the paragraph for the hours.', stem: 'According to the notice, when is customer support available by phone?',
        choices: ['Twenty-four hours a day', 'Only on weekends', 'Weekdays from 8:00 a.m. to 6:00 p.m.', 'Whenever a card is locked'],
        answer: 2,
        coach: ['The app works anytime, but check the last sentence for phone support.', 'Check whether the last sentence mentions weekends or weekdays.', null, 'Card locking is an app feature, not phone support hours.'],
        explain: 'The final sentence states directly that phone support is open **from 8:00 a.m. to 6:00 p.m. on weekdays**.' },
      { type: 'mc', skill: 'Find a stated detail', stimulus: 'To apply for the city apprentice program, applicants must be at least 18 years old and hold a high school diploma or GED credential. Applicants do not need prior trade experience, because the first four weeks cover basic tool safety.',
        hint: 'Check what the second sentence says is NOT required.', stem: 'According to the passage, why is prior trade experience **not** required?',
        choices: ['The city waives the rule for older applicants.', 'The first four weeks teach basic tool safety.', 'Applicants only work part-time during the summer.', 'Supervisors complete all tool handling.'],
        answer: 1,
        coach: ['Age 18 is required; it does not waive safety training.', null, 'Check the second sentence—summer schedules are not mentioned.', 'Apprentices learn tool safety themselves during the first four weeks.'],
        explain: 'The second sentence states that prior trade experience is unnecessary **because the first four weeks cover basic tool safety**.' }
    ]
  });

  /* ======================================================================
     Lesson 2: Summarizing and Restating
     ====================================================================== */
  const P_LIBRARY_VAN = `Westbrook County's mobile book van now stops at three apartment complexes on Thursday evenings instead of closing at 4:00 p.m. During the first month, evening checkouts rose by 40 percent, and sixty residents signed up for new library cards. Families told drivers that later hours let them visit after work and school. The van is painted bright blue.`;
  const sSumMain = 'Summarize a passage';
  const sSumRestate = 'Restate a sentence accurately';
  L({
    id: 'r-summary', guided: true,
    examples: {
      [sSumMain]: 'Summary or restatement?',
      [sSumRestate]: 'Restating a sentence'
    },
    objectives: ['Write or choose an accurate summary of a passage', 'Restate a sentence in different words without changing its meaning', 'Leave out opinions and minor details'],
    body: `
      **Quick check** · Which word describes a report that sticks to what the text actually says without adding personal opinions: **subjective** or **objective**?

      :::solution Check your answer
      **Objective.** An objective summary reports only what the author stated—never "I think" or "they should."
      :::

      The GED often asks you to pick the best summary of a passage or the best restatement of a sentence. Summarizing is also how you tell a coworker what a long memo said, or explain a letter from your insurance company to a family member.

      Read this short report and decide in your own words which single detail you would leave out of a two-sentence summary:

      > ${P_LIBRARY_VAN}

      :::solution Check your prediction
      Keep the later Thursday stops and the big jump in checkouts and new cards, because working families could finally visit. Leave out the color of the van—it is a minor detail. You'll test a full summary of this passage at the end of the lesson.
      :::

      If you watch the video, listen for why good summaries cut small examples and personal opinions.

      {{video}}

      ## Summary or restatement?

      A **summary** is a short version of a whole text in your own words, while a **restatement** (or **paraphrase**) says the same idea as a single sentence or short passage using different words. Telling them apart keeps you from picking a single-sentence restatement when a question asks for an overview of the entire text.

      - A **summary** includes the main idea and the most important supporting points, and it leaves out small details.
      - A **restatement** keeps *all* the meaning of the original sentence without adding or dropping ideas.

      Why must both be **objective**? Because the GED tests whether you understood *the author's* point—not whether you agree with it. A summary never adds "I think" or "this is a great idea" unless the author actually said it.

      :::steps How to summarize
      1. **Find the main idea** of the whole passage.
      2. **List the key points**: usually one per paragraph. Ask, "What does this paragraph add?"
      3. **Cut the extras**: examples, quotations, exact numbers, and side comments, unless the main point depends on them.
      4. **Put it in your own words**, in two to four sentences, in the same order the ideas matter.
      5. **Check it**: Is anything added that the author did not say? Is any opinion yours? Did you keep the author's meaning?
      :::

      :::example Weak summary vs. strong summary
      > The Pine Hill Library now lends more than books. Since January, residents with a library card can borrow tools such as drills, ladders, pressure washers, and sewing machines for up to one week. The program started after a survey showed that many residents could not afford tools they would use only once or twice a year. In its first three months, the tool shelf checked out 1,200 items. Librarians say the most popular item is the carpet cleaner, which has a waiting list.

      **Weak:** "The library's carpet cleaner is so popular that it has a waiting list, which shows that the library should buy more of them."
      Problems: it focuses on one minor detail, and the last part is the writer's opinion. The author never says the library should buy more.

      **Strong:** "Pine Hill Library now lends household tools to cardholders for up to a week because many residents could not afford tools they rarely use. The program has been popular since it began in January."
      Why it works: it gives the main idea (the library lends tools), the reason, and the result, in a few sentences, with no opinion added.
      :::

      {{check:2}}

      {{check:1}}

      ## Restating a sentence

      **Restating** means expressing an author's sentence in fresh words while keeping the exact same facts, connections, and limits. Writers and test makers test restatement because changing one connecting word or quantity ("some" to "all") quietly changes the truth of a statement.

      Why check those three parts—who, relationship, and strength—before choosing? Because wrong choices almost always reuse words from the original sentence while swapping cause and effect or inflating "many" into "all."

      To restate, keep three things the same:

      - **Who** did what.
      - **The relationship** between the ideas: cause and effect, contrast, time order, or condition ("if...then").
      - **How strong** the statement is. "Some" is not "all." "May" is not "will."

      :::example Choose the best restatement
      > *Despite repeated warnings from inspectors, the landlord did not repair the boiler until tenants filed a formal complaint with the city.*

      Which restatement keeps the meaning?

      - (a) Inspectors repaired the boiler after the tenants complained.
      - (b) The landlord repaired the boiler right after the inspectors warned him.
      - (c) The landlord ignored inspectors' warnings and fixed the boiler only after tenants complained to the city.
      - (d) Tenants complained to the city because inspectors refused to visit.

      Think it through. Who fixed the boiler? The landlord, so (a) is out. When? Only *after* the tenants' complaint, so (b) gets the time order wrong. Did inspectors refuse to visit? No, they warned him, so (d) invents a reason. **(c)** keeps the who, the order, and the "despite" contrast.
      :::

      {{check:0}}

      ### Where did this go off track?

      {{check:3}}

      > [!warn] Common traps on summary questions
      > - **One detail only:** an accurate sentence about one paragraph, presented as the summary of the whole text.
      > - **Opinion added:** words such as *should*, *unfair*, *wonderful* that the author never used.
      > - **New information:** a reason, result, or number that is not in the passage.
      > - **Meaning changed:** cause and effect swapped, time order reversed, or "some" turned into "all."
      > - **Too vague:** so general it could describe almost any passage on the topic.

      > [!strategy] Check a summary paragraph by paragraph
      > On the test, hold each summary choice up against the passage. Does it cover the beginning, the middle, *and* the end? A choice that matches only the first paragraph is almost always a trap. Then cross out any choice with even one word the author would not agree with.

      ## Back to the book van

      Test your opening judgment by choosing the summary of the mobile book van report that captures the key points without opinions or filler.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sSumRestate,
        hint: 'Check who caused the problem, what happened as a result, and the word "many."',
        stem: 'Read the sentence: *"Because the bus company cut evening service, many night-shift workers now pay for rides home that cost more than an hour\'s wages."* Which choice restates it best?',
        choices: ['Night-shift workers want the bus company to add more evening routes.', 'After evening buses were cut, many night workers began paying for costly rides home.', 'The bus company cut evening service because night workers stopped riding.', 'Rides home now cost all workers more than an hour\'s pay.'],
        answer: 1,
        coach: ['Does the sentence state what workers want, or what happened after the cut?', null, 'Check the word "Because"—did workers stop riding first, or did the bus company cut service first?', 'Watch the strength word: the sentence says "many night-shift workers," not "all workers."'],
        why: ['This adds a wish the sentence never states.', 'Correct. It keeps the cause (cut service), the effect (costly rides), and "many."', 'This reverses cause and effect.', 'This changes "many night-shift workers" to "all workers."'],
        explain: 'B keeps the cause and effect in the right order and keeps the word "many." C is the most tempting trap because it uses the same words, but it turns the effect into the cause.'
      },
      {
        type: 'mc', skill: sSumMain,
        hint: 'Look for the choice that covers what changed, why, and what it costs—without adding guesses.',
        stimulus: 'Starting next month, Granite City will collect recycling every week instead of every other week. City officials say overflowing bins had become a common complaint, and that weekly pickup will keep more paper and plastic out of the landfill. The change will add $1.50 to each household\'s monthly utility bill.',
        stem: 'Which is the best summary of the paragraph?',
        choices: ['Granite City residents complain too much about their recycling bins.', 'Granite City will add $1.50 to monthly utility bills next month.', 'Granite City will switch to weekly recycling pickup to reduce overflow and landfill waste, at a small added monthly cost.', 'Granite City is the first city in the state to offer weekly recycling pickup.'],
        answer: 2,
        coach: ['"Too much" is a judgment the paragraph never makes.', 'The $1.50 fee is one detail—what big service change is happening?', null, 'Does the paragraph compare Granite City to other cities in the state?'],
        explain: 'C covers the change, the reasons, and the cost. B is true but leaves out the main point (weekly pickup). A adds a judgment ("too much"), and D adds a fact the paragraph never states.'
      },
      {
        type: 'mc', skill: sSumMain,
        stimulus: 'Last fall, Cedar Park Recreation Center opened a free Saturday homework and reading club for middle-schoolers. Twenty-four students attended the first month, and local retirees volunteered as tutors. Because the room ran out of seating by November, the center moved the club into the main gym.',
        hint: 'Check which idea should come first and what a short summary can leave out.',
        stem: 'If you are summarizing this paragraph in one or two sentences, which detail is **least** needed?',
        choices: ['The center started a free Saturday homework club.', 'Local retirees volunteered to help.', 'The club moved to the main gym because attendance outgrew the room.', 'Exactly twenty-four students came in the first month.'],
        answer: 3,
        coach: ['That is the main event the paragraph is about.', 'Who ran the tutoring helps explain how the free club works.', 'The move to the gym shows the club grew and succeeded.', null],
        explain: 'Summaries keep the main change, key helpers, and outcome, and cut exact minor numbers like **twenty-four students in the first month** when "outgrew the room" already conveys the growth.'
      },
      {
        type: 'mc', skill: sSumRestate,
        stimulus: 'Original sentence: "Although the clinic waives late fees on a patient\'s first missed visit, a second missed appointment within six months carries a twenty-five-dollar charge."',
        hint: 'Compare what happens on the first miss versus the second miss.',
        stem: 'A learner restated this sentence as: *"The clinic charges twenty-five dollars every time a patient misses an appointment."* Why is this restatement inaccurate?',
        choices: ['It drops the condition that the first missed visit has no fee.', 'It changes twenty-five dollars to fifty dollars.', 'It says the clinic closes after six months.', 'It adds an opinion about whether the fee is fair.'],
        answer: 0,
        coach: [null, 'The dollar amount stayed twenty-five dollars—what part of the rule got left out?', 'Six months is the window between visits, not a closing date.', 'The learner\'s sentence states a rule, not a personal opinion.'],
        explain: 'Saying "every time" erases the **"Although" exception** for a patient\'s first missed visit. Good restatements keep conditions intact.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_LIBRARY_VAN, skill: sSumMain,
        reflect: 'Did your summary cut the color of the van and keep the shift to evening hours and its results?',
        hint: 'Pick the choice that reports the schedule change and results without minor details or opinions.',
        stem: 'Which is the best objective summary of the Westbrook book van report?',
        choices: [
          'The bright blue book van stops at three apartment complexes and is a wonderful service.',
          'Westbrook County extended its book van stops into Thursday evenings, leading to higher checkouts and new library cards from working families.',
          'Sixty residents signed up for library cards because the van used to close at 4:00 p.m.',
          'Every county should run an evening book van so working parents can borrow books.'
        ],
        answer: 1,
        coach: ['Watch out for "wonderful"—is that an objective summary or a personal opinion?', null, 'Did closing at 4:00 p.m. cause sixty sign-ups, or did staying open later allow them?', 'The passage does not say what "every county should" do.'],
        explain: 'Choice B includes the schedule change, the response (higher checkouts and new cards), and why families use it—while leaving out the van\'s color and any personal opinions.'
      }
    ],
    keyPoints: [
      'A summary gives the main idea and key points of the whole text, in your own words.',
      'A restatement says the same thing differently, with nothing added or lost.',
      'Keep it objective: no opinions the author did not express.',
      'Keep cause and effect, time order, and words like "some" or "may" exactly as the author had them.',
      'Test each summary choice against the beginning, middle, and end of the passage.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_HEAT_PLAN, skill: sSumMain, followUp: true,
        prediction: 'In two sentences, what caused Northgate to create the heat plan and what happened afterward?',
        predictionHint: 'Cover the beginning, middle, and end—no personal opinions.',
        stem: 'Which choice is the best summary of the article?',
        choices: ['After two workers suffered heat exhaustion, Northgate adopted a heat plan with extra breaks, water, and training, and no heat illnesses occurred this summer, though output dipped slightly.', 'Two Northgate workers were hospitalized with heat exhaustion last July, but both recovered.', 'Northgate\'s managers care more about worker safety than about how many boxes get packed.', 'Every warehouse in Harbor County should adopt a heat plan like the one at Northgate.'],
        answer: 0,
        coach: [null, 'That covers only paragraph 1—what happened this summer after the plan started?', 'Watch for opinions or mind-reading about what managers care about overall.', 'The word "should" turns this into advice not stated in the article.'],
        explain: 'A covers the cause (the two cases), the plan, and the results, in order. B is true but describes only the first paragraph. C and D add opinions that the article does not state.'
      },
      {
        type: 'mc', stimulus: P_HEAT_PLAN, skill: sSumRestate, followUp: true,
        stem: 'Which choice best restates this sentence from the article? *"New employees start with shorter shifts and lighter loads during their first week so their bodies can adjust to the heat."*',
        choices: ['New employees work shorter shifts because they are not yet skilled enough.', 'All employees work shorter shifts during the hottest week of the year.', 'For their first week, new workers get easier schedules to give their bodies time to get used to the heat.', 'New workers who cannot handle the heat are moved to lighter jobs.'],
        answer: 2,
        coach: ['Check the reason: is it about job skill or adjusting to heat?', 'Notice who gets shorter shifts—"new employees" or "all employees"?', null, 'Does the sentence say they are moved permanently, or started gently for one week?'],
        explain: 'C keeps who (new workers), when (first week), and why (to adjust to the heat). A gives a different reason (skill), and B changes "new employees" to "all employees."'
      },
      {
        type: 'dropdown', stimulus: P_HEAT_PLAN, skill: sSumMain,
        stem: 'Complete the summary of the article by choosing the best option for each blank.\n\nAfter [[0]], Northgate Distribution created a heat plan that adds hourly breaks, more water stations, and supervisor training. This summer, [[1]], although [[2]].',
        blanks: [
          { options: ['a nine-day heat wave', 'two workers got heat exhaustion', 'workers asked for air conditioning'], answer: 1 },
          { options: ['no heat illnesses were reported', 'every worker praised the plan', 'outdoor temperatures topped 95 degrees'], answer: 0 },
          { options: ['the plan will be dropped next year', 'output dipped slightly and some workers dislike the breaks', 'the company was fined by the county'], answer: 1 }
        ],
        explain: 'The plan began after **two workers got heat exhaustion** (paragraph 1). The result was that **no heat illnesses were reported** (paragraph 3). The downside is that **output dipped slightly and some workers dislike the breaks** (paragraphs 3 and 4). "Every worker praised the plan" is wrong: the article says some workers do not love it.'
      },
      {
        type: 'mc', stimulus: P_HEAT_PLAN, skill: sSumMain,
        stem: 'Which detail would be **least** important to include in a short summary of the article?',
        choices: ['The company added extra breaks when it is hot inside.', 'No heat illnesses were reported this summer.', 'The plan was started because workers got sick from the heat.', 'Water stations used to be found only near the loading docks.'],
        answer: 3,
        coach: ['Extra breaks are a core part of the new plan.', 'Zero heat illnesses is the main result of the plan.', 'The hospital cases explain why the plan exists.', null],
        explain: 'Where the water stations *used to be* is a small background detail. The reason for the plan, the main change (extra breaks), and the result (no illnesses) are all key points a summary needs.'
      },
      {
        type: 'mc', skill: sSumRestate,
        stimulus: 'Although the new phone system cost more to install than the old one, the office expects to save money within two years because monthly service fees are much lower.',
        stem: 'Which choice restates the sentence without changing its meaning?',
        choices: ['The new phone system was cheap to install, and its monthly fees are lower.', 'The new phone system had a higher setup cost, but lower monthly fees should make it cheaper over time.', 'The office will save money on phones within two months.', 'Monthly fees for the old phone system were lower than for the new one.'],
        answer: 1,
        coach: ['Check "cost more to install"—was the new system cheap to install?', null, 'Watch the time frame: two months or two years?', 'Which system has the lower monthly fees?'],
        explain: 'B keeps the contrast ("although" becomes "but"): higher setup cost, yet savings later from lower fees. A gets the setup cost backward, C changes "two years" to "two months," and D reverses which system has lower fees.'
      },
      {
        type: 'multi', skill: sSumMain,
        stimulus: P_HEAT_PLAN,
        stem: 'A learner is writing an objective summary of the Northgate article. Which sentences **belong** in the summary? Select all that apply.',
        choices: ['Northgate created a heat plan after two workers got heat exhaustion.', 'The heat plan is the smartest decision the company has ever made.', 'Workers now get extra breaks when it is very hot inside.', 'No heat illnesses were reported this summer.', 'Other companies are foolish not to copy this plan.'],
        answer: [0, 2, 3],
        explain: 'Sentences A, C, and D report what the article says. B and E are the writer\'s own opinions ("smartest," "foolish"). An objective summary leaves out opinions the author did not express.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sSumMain,
        stimulus: 'To cut morning traffic lines, Millbrook Elementary changed its drop-off lane into a one-way loop in September. Parent cars now move through in four minutes instead of twelve, and buses no longer wait behind private vehicles. A few parents still park on Side Street to walk younger children inside.',
        hint: 'Cover the change and the main result without focusing on a small side note or adding an opinion.',
        stem: 'Which is the best objective summary of the paragraph?',
        choices: [
          'Millbrook Elementary created a one-way drop-off loop that cut car wait times and kept buses moving.',
          'Parking on Side Street is unsafe and should be banned by the school.',
          'Every school with traffic problems needs a one-way loop.',
          'A few parents walk their younger children inside the school.'
        ],
        answer: 0,
        coach: [null, 'Does the paragraph say Side Street parking is unsafe or should be banned?', 'Watch out for "every school needs"—that is outside advice, not a summary.', 'That is a minor detail at the end rather than the main change and result.'],
        explain: 'Choice A states what changed (the one-way loop) and the main outcome (faster drop-off and clear bus lanes) without opinions or minor details.'
      },
      {
        type: 'mc', skill: sSumMain,
        stimulus: 'Greenway Transit replaced paper transfer slips with smart cards this spring. Riders tap once to board and get a free transfer within ninety minutes. Printing costs fell by $18,000 in the first quarter, though some seniors asked staff at the station for help setting up their cards.',
        hint: 'Pick the summary that reflects both the savings and the minor adjustment.',
        stem: 'Which sentence best summarizes the passage?',
        choices: [
          'Seniors dislike smart cards and refuse to ride Greenway Transit.',
          'Greenway Transit spent $18,000 printing paper transfer slips.',
          'Greenway Transit switched to smart cards that cut printing costs, though some riders needed initial help.',
          'Smart cards are a terrible change for riders who prefer paper.'
        ],
        answer: 2,
        coach: ['The passage says some seniors asked for help, not that they refused to ride.', 'Check what $18,000 measures—that is how much printing costs fell, not what smart cards cost.', null, '"Terrible" is an opinion not in the passage.'],
        explain: 'Choice C accurately summarizes the switch, the cost savings, and the minor rollout hurdle without exaggerating or adding opinions.'
      },
      {
        type: 'mc', skill: sSumRestate,
        stimulus: 'Unless a storm forces the ferry to cancel, commuters can expect departures every thirty minutes until 8:00 p.m.',
        hint: 'Keep the condition ("unless") and the schedule.',
        stem: 'Which choice restates the sentence accurately?',
        choices: [
          'The ferry runs every half hour until 8:00 p.m., except when storms cause cancellations.',
          'Storms cancel the 8:00 p.m. ferry every day.',
          'Commuters must wait thirty minutes after 8:00 p.m. for the last ferry.',
          'The ferry always runs every thirty minutes, regardless of weather.'
        ],
        answer: 0,
        coach: [null, 'Does the sentence say storms happen every day, or only when a storm forces a cancellation?', 'Check "until 8:00 p.m."—departures stop at 8:00 p.m., not thirty minutes after.', 'Watch "always" and "regardless of weather"—those erase the storm exception.'],
        explain: 'Choice A keeps the 30-minute schedule, the 8:00 p.m. cutoff, and the storm exception ("unless" -> "except when").'
      },
      {
        type: 'mc', skill: sSumRestate,
        stimulus: 'While several tenants requested reserved parking spaces, the association voted to keep all spaces shared so guests could still find spots.',
        hint: 'Keep both the contrast ("while") and the reason for the vote.',
        stem: 'Which choice best restates the sentence?',
        choices: [
          'The association reserved parking spaces for guests only.',
          'Although some tenants wanted assigned spots, the association kept parking shared to leave room for visitors.',
          'All tenants voted against reserved parking because guests complained.',
          'The association added new parking spaces for tenants and guests.'
        ],
        answer: 1,
        coach: ['Shared parking means no spaces are reserved, not reserved for guests only.', null, 'Check who requested reserved spots ("several tenants") and why the vote went the other way.', 'The vote kept existing spaces shared rather than building new ones.'],
        explain: 'Choice B preserves the contrast ("several tenants requested" vs. "association voted to keep all spaces shared") and the reason (so guests could find spots).'
      }
    ]
  });

  /* ======================================================================
     Lesson 3: Making Inferences and Drawing Conclusions
     ====================================================================== */
  const P_DOCK_OPENING = `When Nadia unlocked the bakery at 4:45 a.m., the display thermometer on the walk-in cooler blinked "52°F" instead of its usual "36°F." She pressed her palm against the metal door, felt warm air around the rubber seal, and immediately reached for her phone to cancel the morning cream-pie delivery.`;
  const sInferClues = 'Make a supported inference';
  const sInferConcl = 'Distinguish supported conclusions from guesses';
  const sInferApply = 'Apply passage ideas to new situations';
  const sInferGen = 'Tell valid generalizations from faulty ones';
  L({
    id: 'r-inference', guided: true,
    examples: {
      [sInferClues]: 'How to make an inference on the test',
      [sInferConcl]: 'Inferences in informational texts',
      [sInferApply]: 'Applying ideas to new situations',
      [sInferGen]: 'Valid vs. faulty generalizations'
    },
    objectives: ['Make inferences that are supported by clues in the text', 'Draw conclusions from several details together', 'Tell a supported inference from a guess that goes too far', 'Apply passage ideas to new hypothetical situations and test generalizations'],
    body: `
      **Quick check** · Your coworker texts: *"Bring a jacket—the conference room AC is stuck on high."* Is *"The room is cold"* **stated** directly or **inferred**?

      :::solution Check your answer
      **Inferred.** The text never uses the word *cold*, but "bring a jacket" and "AC stuck on high" are strong clues that point to it.
      :::

      Authors don't spell out everything. Much of reading, on the GED and in life, is figuring out what a writer *means* but doesn't say directly. When your manager writes, "Please make sure you're on time Monday, as we'll be short-staffed," you understand more than the words: Monday matters, and lateness would be a problem.

      Read this opening scene and guess why Nadia canceled the cream-pie delivery before reading any steps:

      > ${P_DOCK_OPENING}

      :::solution Check your prediction
      The cooler is too warm (52°F instead of 36°F), and warm air around the seal points to a broken door seal or cooling failure—meaning dairy pies could spoil. We'll test what goes *too far* on this passage at the end of the lesson.
      :::

      If you watch the video, listen for the difference between a clue-based inference and an unsupported guess.

      {{video}}

      ## What an inference is

      An **inference** is a smart guess based on clues in the text plus what you already know about how the world works, and a **conclusion** is a broader judgment built by putting several clues together. Knowing what counts as an inference keeps you from picking an answer that is merely repeated from the text—or one you invented out of thin air.

      Here is the formula:

      :::key
      **Clues in the text** + **what you know from life** = **inference**
      :::

      Why insist on clues in the text? Because a good inference sits between what is printed on the page and pure imagination: the text strongly points to it, even though it never says it word for word.

      | Statement about a text | What it is |
      |---|---|
      | "The memo says the office will close at noon Friday." | **Stated.** It is in the words. |
      | "Employees will probably leave early on Friday." | **Inference.** The clue (closing at noon) supports it. |
      | "The company is going out of business." | **Too far.** Nothing in the memo supports it. |

      ## How to make an inference on the test

      On test day, **inference questions** ask what a passage *suggests*, *implies*, or *most likely* shows rather than what it states word for word. Using a repeatable check prevents you from jumping to the most dramatic choice.

      Why test every answer against a specific line in the passage? Because on the GED, the safest supported answer always has concrete evidence you can point to.

      :::steps Making a supported inference
      1. **Read the question carefully.** What exactly are you being asked to figure out? A character's feeling? A reason? What will happen next?
      2. **Go back and find the clues.** Look at actions, word choice, what people say, and what is left out.
      3. **Ask, "What do these clues add up to?"** Use your life experience to connect them.
      4. **Test each choice: "Can I point to the line that proves this?"** If you can't point to support, cross it out.
      5. **Choose the safest supported answer**, not the most dramatic one.
      :::

      :::example Inference from a story
      > Renee read the letter twice, then set it face down on the kitchen table. She poured a cup of coffee and didn't drink it. When her son asked what was wrong, she smiled too quickly and said, "Nothing, baby. Go get your shoes on."

      **What can we infer about the letter?** The text never says what it contains. But look at the clues: she reads it twice (she's taking it in), turns it face down (she doesn't want to see it or doesn't want her son to), ignores her coffee (she is distracted), and smiles "too quickly" (the smile is forced). From life, we know people act this way when they get bad or worrying news and want to protect their kids.

      **Supported inference:** The letter contains news that upsets Renee, and she is hiding her worry from her son.

      **Too far:** "The letter is an eviction notice." It could be, but no clue tells us that. It could be a medical bill, a layoff, or something else.
      :::

      {{check:0}}

      {{check:2}}

      ## Inferences in informational texts

      **Informational inferences** apply the same clue-plus-experience thinking to workplace notices, articles, and public announcements. Writers often omit an obvious reason—such as a safety problem or a budget limit—expecting readers to connect two adjacent sentences.

      Why watch for sentences placed side by side? When a notice announces a rule change right beside a past problem, the author is usually signaling the reason without writing "because."

      :::example Inference from a notice
      > **To all residents of Building C:** Beginning Monday, the laundry room will be open from 8 a.m. to 8 p.m. only. The room will be locked at all other times. Management thanks the residents who reported the damage to the dryers last weekend.

      **Why are the hours changing?** The notice never says. But it mentions damage to the dryers right after announcing a lock. Putting those together, the most likely conclusion is that **the laundry room is being locked at night to prevent more damage**.

      Would "Management wants to save money on electricity" be supported? Not by this notice. It might be true somewhere, but the only clue here is the damage.
      :::

      > [!warn] Common traps on inference questions
      > - **Goes too far:** it *could* be true, but the text doesn't support it. Often the most dramatic choice.
      > - **Stated, not inferred:** it simply repeats a fact from the passage. It's true, but the question asked what the passage *suggests*.
      > - **Outside knowledge:** it relies on what you know about the topic instead of what this author wrote.
      > - **The opposite:** it misreads the clues, for example by taking a forced smile as real happiness.

      > [!strategy] Point to the proof
      > For every inference choice, put your finger (or your eyes) on the sentence that supports it. On the real test, you can't argue with the scorer, so the right answer will always have clear support in the passage. If you need to say "well, maybe, if...," it's the wrong answer.

      {{check:1}}

      ### Where did this go off track?

      {{check:3}}

      ## Applying ideas to new situations

      An **application question** asks how a rule, policy, or character trait from a passage would play out in a brand-new, **hypothetical situation** ("What if...?"). Practicing this transfer skill helps you handle real-world policy questions at work and GED questions that ask, *"Based on the passage, how would this person most likely handle..."*

      Why stay anchored to the text instead of inventing new rules? Even when a question moves outside the story's timeline, the right answer still follows the exact habits, priorities, or limits already proven in the passage.

      :::steps Applying a passage to a new scenario
      1. **Name the rule or pattern** proven in the text (for example: *"Only full-time workers with 90 days of service qualify for paid sick days"*).
      2. **Plug the new facts into that rule.** Do not add exceptions the passage never mentions.
      3. **Check whether the character or policy stays consistent.** Extreme reversals rarely fit unless the passage already showed a change of heart.
      :::

      :::example Applying a store policy to a new customer
      > **Return Policy:** *Oak City Hardware accepts unopened items with a paper or emailed receipt within 30 days for a full refund. Open items without damage may be exchanged for store credit within 14 days.*

      **New situation:** *Twelve days after buying a drill, Carlos opened the box, tested it once, and decided he needed a heavier model. He still has his receipt.*
      Can Carlos get a **full cash refund**? **No**—the policy limits full refunds to **unopened** items. Since it is within 14 days and undamaged, he qualifies for **store credit** only.
      :::

      {{check:5}}

      ## Valid vs. faulty generalizations

      A **generalization** is a broad statement drawn from specific examples or evidence, and **qualifiers** are limit words—such as *most*, *often*, *many*, or *sometimes*—that keep a broad claim honest about exceptions. Learning to check qualifiers prevents you from choosing an extreme *all/never/always* trap when the passage supports only a limited pattern.

      Why do single words like *most* vs. *all* decide so many GED questions? Because real evidence almost always shows a trend or majority with exceptions—turning *"many workers"* into *"every worker"* makes a true statement false.

      | Generalization type | Signal words (qualifiers) | Example |
      |---|---|---|
      | **Valid (measured)** | *most, many, some, often, usually, tend to, can* | "After the late bus launched, **many** evening learners found it easier to attend class." |
      | **Faulty (overbroad)** | *all, every, always, never, none, nobody* | "**Every** adult learner needs late-night transit to pass the test." |

      :::example Testing a generalization with qualifiers
      > *In a company survey of 80 delivery drivers, 64 said padded lifting belts reduced lower-back soreness during peak season, though 12 reported that the belts felt too warm in July and 4 preferred not to wear them.*

      - **Faulty generalization:** *"All delivery drivers prefer wearing padded lifting belts year-round."* (Wrong—16 drivers noted discomfort or skipped wearing them.)
      - **Valid generalization:** *"Most surveyed drivers found the belts helpful, though warm weather made them uncomfortable for some."* (Matches the **64 out of 80** majority while respecting the **12 + 4** exceptions.)
      :::

      {{check:6}}

      {{check:7}}

      ## Back to Nadia's bakery

      Return to the opening scene at 4:45 a.m. and separate what the clues actually prove from a guess that reaches too far.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sInferClues,
        hint: 'Look at his sigh and what he tells his sister to say to their mom.',
        stimulus: 'Marcus checked the schedule posted by the time clock. His name was listed for Saturday, Sunday, and the holiday on Monday. He let out a long breath, took out his phone, and typed a message to his sister: "Tell Mom I\'m sorry. Maybe next year."',
        stem: 'What can you infer from the paragraph?',
        choices: ['Marcus is happy to earn holiday pay.', 'Marcus will miss a family event because he has to work.', 'Marcus plans to quit his job after the holiday.', 'Marcus\'s sister also works at the same company.'],
        answer: 1,
        coach: ['Does a long sigh and apologizing sound happy?', null, 'Being disappointed about a shift does not prove he is quitting.', 'Check if there is any clue about where his sister works.'],
        why: ['His long breath and apology suggest disappointment, not happiness.', 'Correct. The schedule, the sigh, and "Maybe next year" all point to this.', 'Nothing in the paragraph suggests he plans to quit.', 'No clue says where his sister works.'],
        explain: 'Clues: he is scheduled for the holiday weekend, he sighs, and he apologizes to his mother with "Maybe next year." Together they suggest he will miss a family gathering. Choice C goes too far: being unhappy about a schedule is not the same as quitting.'
      },
      {
        type: 'mc', skill: sInferConcl,
        hint: 'Put two facts together: the new sign-in log and the missing items.',
        stimulus: 'Attention all staff: Beginning Monday, employees must sign the visitor log every time a delivery driver enters the stockroom. Supervisors will review the log at the end of each shift. Several high-value items have been unaccounted for during recent inventory counts.',
        stem: 'Based on the notice, which conclusion is **best supported**?',
        choices: ['The company plans to hire a security guard.', 'Delivery drivers have been caught stealing.', 'Management is trying to track who enters the stockroom because items have gone missing.', 'Supervisors do not trust their employees.'],
        answer: 2,
        coach: ['The notice mentions supervisors reviewing a log, not hiring a guard.', 'Does "unaccounted for" prove someone was caught stealing?', null, 'Notice who is signing the log—it tracks delivery drivers entering the stockroom.'],
        explain: 'The notice links a new sign-in rule to missing items, so the safest conclusion is that management wants to **track** stockroom access. Choice B goes too far: no one has been "caught"; items are only "unaccounted for."'
      },
      {
        type: 'mc', skill: sInferClues,
        stimulus: 'When the supervisor walked past Devon\'s station, Devon quickly minimized his browser window and opened a blank spreadsheet. His face grew warm, and he cleared his throat before asking if the weekly report was due at noon.',
        hint: 'Look at what Devon hid and how his body reacted.',
        stem: 'Which inference is best supported by Devon\'s actions?',
        choices: [
          'Devon was looking at something unrelated to work when the supervisor approached.',
          'Devon enjoys building spreadsheets more than writing reports.',
          'The supervisor plans to write Devon up for missing a deadline.',
          'Devon\'s computer crashed right before the supervisor arrived.'
        ],
        answer: 0,
        coach: [null, 'He opened a blank spreadsheet quickly—nothing shows he prefers spreadsheets.', 'We only see Devon ask when the report is due; nothing tells us what the supervisor will do.', 'Minimizing a browser and opening a spreadsheet shows his computer was working fine.'],
        explain: 'Hiding his browser, opening a blank sheet, blushing ("face grew warm"), and changing the subject point to **looking at something off-task**. Choices C and D invent details not supported by the clues.'
      },
      {
        type: 'mc', skill: sInferConcl,
        stimulus: 'Community Clinic Notice: "Due to upcoming parking lot repaving, our Main Street entrance will be closed next Tuesday and Wednesday. Please use the Oak Avenue doors, where staff will assist anyone using a wheelchair or walker."',
        hint: 'Compare what the notice actually says about Tuesday and Wednesday with the learner\'s guess.',
        stem: 'A learner read this notice and concluded: *"The Oak Avenue doors do not have a wheelchair ramp."* Why does that conclusion go too far?',
        choices: [
          'Offering staff help does not prove there is no ramp—staff may just be guiding visitors during the detour.',
          'The notice actually says the clinic is closed on Tuesday and Wednesday.',
          'Repaving a parking lot never affects building entrances.',
          'The Main Street entrance is only for delivery trucks.'
        ],
        answer: 0,
        coach: [null, 'Only the Main Street entrance is closed; patients are directed to Oak Avenue.', 'The notice explicitly says the Main Street entrance closes because of the repaving.', 'Nothing in the notice says Main Street is only for trucks.'],
        explain: 'Staff helping visitors could simply mean guiding people through an unfamiliar entrance or holding heavy doors. Concluding **there is no ramp** goes beyond the clues.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_DOCK_OPENING, skill: sInferConcl,
        reflect: 'Which clues in the passage did you use to rule out the wrong answers?',
        hint: 'Pick the safest conclusion that connects the 52°F reading, the warm air, and canceling the cream-pie delivery.',
        stem: 'Which conclusion about Nadia\'s bakery is **best supported** by the opening scene?',
        choices: [
          'Nadia plans to close the bakery permanently.',
          'Someone left the cooler door wide open overnight as a prank.',
          'The walk-in cooler is not staying cold enough to keep perishable items safe.',
          'Cream pies are the bakery\'s lowest-selling item.'
        ],
        answer: 2,
        coach: ['She canceled one morning delivery—nothing suggests closing permanently.', 'Warm air around the rubber seal could be a worn gasket or power failure, not a prank.', null, 'Nothing in the text compares pie sales.'],
        explain: 'The thermometer reading (52°F instead of 36°F), warm air at the seal, and canceling cream pies directly support **that the cooler is too warm to keep perishable food safe**.'
      },
      {
        type: 'mc', skill: sInferApply,
        stimulus: 'Building Safety Policy: "Contractors entering the laboratory wing must sign in at Security, wear visitor badges visibly above the waist, and be escorted by a lab supervisor at all times. Only badge-holding full-time lab staff may carry chemical storage keys."',
        hint: 'Test the new situation strictly against the policy rules—no invented exceptions.',
        stem: 'Suppose an experienced electrical contractor who has worked in the building ten times before arrives alone to fix a lab outlet. Based on the policy, what must happen?',
        choices: [
          'The contractor may enter alone because staff already know him.',
          'The contractor must receive a chemical storage key at Security.',
          'The contractor must sign in, wear a visible visitor badge, and wait for a lab supervisor escort.',
          'The contractor must hire a new full-time lab employee before starting repairs.'
        ],
        answer: 2,
        coach: [
          'The policy requires an escort "at all times" with no exception for repeat contractors.',
          'Only full-time lab staff may carry chemical storage keys.',
          null,
          'Nothing in the policy requires contractors to hire lab employees.'
        ],
        explain: 'The rule requires **all contractors**—even familiar ones—to sign in, display a badge above the waist, and have a **lab supervisor escort**.'
      },
      {
        type: 'mc', skill: sInferGen,
        stimulus: 'Library Pilot Report: "During our two-month Saturday morning tax-prep clinic, 46 out of 52 visitors brought all required W-2 forms and finished filing within an hour. Six visitors needed to return the following week because they lacked prior-year returns."',
        hint: 'Watch the qualifiers: does 46 out of 52 mean *every single* visitor, or *most* visitors?',
        stem: 'Which **generalization** is validly supported by the report?',
        choices: [
          'Nobody ever brings complete paperwork to free tax clinics.',
          'Most visitors came prepared to file in one visit, though a small share needed a follow-up.',
          'Every resident in town prefers Saturday mornings over weekday evenings.',
          'Free tax clinics always finish every return in under ten minutes.'
        ],
        answer: 1,
        coach: [
          '46 out of 52 came fully prepared, contradicting "nobody ever."',
          null,
          'The report never compares Saturday morning with weekday evenings or covers every town resident.',
          'It says within an hour (and 6 had to return), not always under ten minutes.'
        ],
        explain: 'With **46 out of 52** finishing in one visit and **6 returning**, the measured qualifier **"Most visitors... though a small share"** fits accurately.'
      },
      {
        type: 'mc', skill: sInferGen,
        stimulus: 'Store Memo: "In our downtown branch, four of seven evening cashiers asked to swap Friday night shifts for Tuesday mornings after city bus Route 3 reduced late service."',
        hint: 'Check why changing "four of seven evening cashiers" into "all retail workers" breaks the logic.',
        stem: 'A learner read this memo and concluded: *"All retail workers refuse to work Friday nights because of bus schedules."* What mistake did the learner make?',
        choices: [
          'Making an overbroad generalization using *all* from a small group of cashiers at one branch.',
          'Forgetting to read the name of the bus route.',
          'Ignoring that four cashiers asked to keep Friday shifts.',
          'Confusing Tuesday mornings with weekend overtime.'
        ],
        answer: 0,
        coach: [
          null,
          'The route number is less important than stretching four workers into *all retail workers*.',
          'Four cashiers asked to *swap* Friday nights, not keep them.',
          'Nothing mentions overtime.'
        ],
        explain: 'Four of seven cashiers at one store cannot support a sweeping **"All retail workers refuse..."** claim—that drops the qualifiers and goes far beyond the sample.'
      }
    ],
    keyPoints: [
      'An inference is a smart guess based on clues in the text plus what you know from life.',
      'A good inference is not stated outright, but the text clearly points to it.',
      'Look for clues in actions, word choice, dialogue, and what is left out.',
      'Always be able to point to the line that supports your answer.',
      'The most dramatic choice often goes too far.',
      'Apply passage policies or character habits consistently to new hypothetical situations without inventing outside exceptions.',
      'Watch qualifiers: valid generalizations use measured words (*most, often, some*), while faulty ones stretch to extremes (*all, always, never*).'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_LAST_SHIFT, skill: sInferClues, followUp: true,
        prediction: 'Before looking at the choices, why do you think Walt turned back to the machine right after thanking his coworkers?',
        predictionHint: 'Notice it is his last shift after 31 years.',
        stem: 'Walt turns back to the machine "before they could see his face." What does this detail suggest?',
        choices: ['Walt is annoyed that his coworkers keep interrupting his work.', 'Walt is emotional and does not want others to see it.', 'Walt is worried that the machine will break.', 'Walt does not recognize most of his coworkers.'],
        answer: 1,
        coach: ['He thanks each person quickly—does anything show irritation?', null, 'He checked the bolt earlier, but this moment happens right after people bring a signed card.', 'He worked there 31 years and thanks each person personally.'],
        explain: 'People hide their faces when they are close to tears or don\'t want to show strong feelings. It is his last day, and coworkers are bringing cards and shaking his hand. Choice A is the trap: he thanks people "quickly," but nothing suggests he is annoyed.'
      },
      {
        type: 'mc', stimulus: P_LAST_SHIFT, skill: sInferClues,
        stem: 'Why does Walt most likely give Tasha his wrench?',
        choices: ['He wants her to keep caring for the line the way he did.', 'He no longer needs tools because he is retiring.', 'He wants her to report the bolt to maintenance.', 'He is returning a tool that belongs to the company.'],
        answer: 0,
        coach: [null, 'Listen to what he says as he hands it over: "Check it every Monday."', 'He warns her that maintenance will say they\'ll handle it—so he tells her to check it anyway.', 'He pulled the small wrench from his own back pocket and tells her to use it on Mondays.'],
        explain: 'He gives her the wrench along with instructions ("Check it every Monday... Check it anyway"). He is passing on his habit of watching the line closely. Choice C is the opposite of what he says: he tells her not to rely on maintenance.'
      },
      {
        type: 'mc', stimulus: P_LAST_SHIFT, skill: sInferConcl, followUp: true,
        stem: 'Which conclusion about Walt is **best supported** by the passage as a whole?',
        choices: ['He was forced to retire before he was ready.', 'He has never gotten along with plant management.', 'He takes great pride in his work and finds it hard to leave.', 'He plans to come back to the plant as a part-time worker.'],
        answer: 2,
        coach: ['Does the passage ever say why he is leaving?', 'He distrusts maintenance follow-through on one bolt, but nothing shows a broader feud.', null, 'Wait—does he ever mention coming back part-time?'],
        hint: 'Look at what Walt does on his very last day, from the first sentence to the last.',
        explain: 'He arrives early, fixes the bolt himself, teaches Tasha, and waits until the line goes quiet before leaving. All of these show pride and difficulty letting go. Choice A goes too far: the passage never says *why* he is retiring.'
      },
      {
        type: 'mc', skill: sInferConcl,
        stimulus: '**From:** Building Management\n\n**To:** All Tenants, Riverside Apartments\n\nPlease remove all personal items from the hallways, including shoes, bikes, and strollers, by Thursday at 5 p.m. On Friday morning, a city fire inspector will visit the property. Items left in the hallways after Thursday will be removed by maintenance staff.',
        stem: 'What does the email suggest about the hallway items?',
        choices: ['Tenants have been complaining about their neighbors\' belongings.', 'The building is being sold, and the new owner wants clean hallways.', 'Items in the hallways may break fire safety rules.', 'Maintenance staff plan to throw all the items away.'],
        answer: 2,
        coach: ['No tenant complaints are mentioned—look at who is visiting Friday.', 'Nothing in the email mentions selling the building.', null, '"Removed" does not specify throwing items away; look at why Friday matters.'],
        explain: 'The request comes right before a fire inspector\'s visit, so the most likely reason is fire safety (hallways must be clear to escape). Choice D goes beyond the text: the email says items will be "removed," not thrown away.'
      },
      {
        type: 'drag', skill: sInferClues,
        stimulus: P_LAST_SHIFT,
        stem: 'Sort each statement about "Last Shift." Is it **stated** directly in the passage, or is it an **inference** the reader makes from clues?',
        items: ['Walt worked beside Line 3 for thirty-one years.', 'Walt\'s coworkers respect him.', 'Tasha takes Walt\'s advice seriously.', 'Walt tightened the loose bolt himself.'],
        targets: [{ label: 'Stated in the passage', answer: [0, 3] }, { label: 'Inference from clues', answer: [1, 2] }],
        explain: 'The thirty-one years and the bolt are written out in the text. No sentence says coworkers respect Walt, but people stopping by, shaking his hand, and signing a card suggest it. Tasha slipping the wrench into her own pocket and repeating "Every Monday" suggests she takes his advice seriously.'
      },
      {
        type: 'mc', skill: sInferConcl,
        stimulus: 'For years, the Corner Market was the only grocery store within walking distance of the Hillside neighborhood. When it closed in March, the nearest supermarket was three miles away, and the city bus that once stopped nearby had been cut the year before. By summer, the Hillside Community Center had started a weekly van service to the supermarket. Every seat was filled the first week.',
        stem: 'Which conclusion is **best supported** by the paragraph?',
        choices: ['The Corner Market closed because the bus route was cut.', 'Many Hillside residents had trouble getting groceries after the store closed.', 'The supermarket plans to open a new store in Hillside.', 'Hillside residents prefer the supermarket to the Corner Market.'],
        answer: 1,
        coach: ['Both events happened, but does the paragraph say the bus cut caused the store to close?', null, 'Nothing mentions the supermarket opening a branch.', 'Filling the van shows need after the market closed, not a preference while it was open.'],
        explain: 'Clues add up: the only nearby store closed, the supermarket is three miles away, the bus is gone, and the new van filled up right away. Choice A is tempting because both events are mentioned, but the paragraph never says one caused the other.'
      },
      {
        type: 'mc', stimulus: P_LAST_SHIFT, skill: sInferApply, followUp: true,
        hint: 'Remember how Walt handled the loose conveyor bolt himself and told Tasha not to wait on maintenance.',
        stem: 'Suppose Tasha is running Line 3 next month and notices a slightly loose guard bolt right before startup, even though maintenance promises to "check it next week." Based on "Last Shift," what would Walt most likely advise her to do?',
        choices: [
          'Wait until next week so maintenance does not get annoyed.',
          'Leave Line 3 running and write an anonymous complaint after shift.',
          'Ignore any bolts unless the whole machine stops.',
          'Tighten the bolt right away herself instead of waiting on maintenance.'
        ],
        answer: 3,
        coach: [
          'Walt explicitly warns Tasha: "They\'ll tell you maintenance will handle it. Check it anyway."',
          'Walt checks and fixes problems directly on the spot rather than waiting.',
          'Walt noticed subtle changes in the machine\'s clatter and fixed small bolts before failure.',
          null
        ],
        explain: 'Walt tightened the loose bolt himself and told Tasha, **"Check it anyway"** with his wrench—so he would urge her to **tighten it immediately** rather than wait.'
      },
      {
        type: 'mc', stimulus: P_HEAT_PLAN, skill: sInferGen, followUp: true,
        hint: 'Check paragraph 4 carefully: how do *some* workers feel vs. *most* workers?',
        stem: 'Which **generalization** about Northgate\'s heat plan is best supported by the article?',
        choices: [
          'Most interviewed workers feel safer under the heat plan, though not every worker likes the extra breaks.',
          'Every employee at Northgate loves taking hourly air-conditioned breaks.',
          'All warehouse heat plans reduce productivity by half.',
          'Hourly breaks never bother experienced packers.'
        ],
        answer: 0,
        coach: [
          null,
          'Paragraph 4 explicitly states: "Not every employee loves the change."',
          'Paragraph 3 says boxes packed "dipped slightly," not by half—and only covers Northgate, not all warehouses.',
          'Paragraph 4 notes some workers feel the breaks "interrupt their rhythm."'
        ],
        explain: 'Choice A matches the passage\'s exact qualifiers: **"most workers"** feel safer, while **"not every employee"** loves the hourly breaks.'
      },
      {
        type: 'mc', stimulus: P_HEAT_PLAN, skill: sInferApply,
        hint: 'Check the exact threshold (above 85 degrees) and new-hire rule in paragraph 2.',
        stem: 'Suppose outdoor temperatures hit 94°F next July, pushing the warehouse interior to 88°F on a day a new hire begins her second shift. Based on Northgate\'s heat plan, what should happen?',
        choices: [
          'Only full-time supervisors get breaks, while the new hire packs full heavy loads.',
          'The warehouse cancels all water stations because indoor heat is below 95°F.',
          'Everyone receives an extra 10-minute air-conditioned break each hour, and the new hire works a shorter shift with lighter loads.',
          'Every worker is sent home immediately whenever indoor heat tops 85°F.'
        ],
        answer: 2,
        coach: [
          'The plan gives *every worker* extra breaks above 85°F and gives new hires shorter shifts and lighter loads in week one.',
          'The 85°F indoor trigger applies regardless of outdoor 95°F temperatures, and water stations stand at every aisle.',
          null,
          'Workers receive extra 10-minute AC breaks above 85°F rather than closing the warehouse.'
        ],
        explain: 'Because 88°F exceeds **85 degrees inside**, **every worker** gets the hourly 10-minute AC break, and a second-day hire still receives **shorter shifts and lighter loads**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sInferClues,
        stimulus: 'At 6:05 p.m., the waiting room was empty except for Elena, who kept glancing at the wall clock and tapping the edge of her folder against her knee. Every time the hallway door clicked, she leaned forward before settling back into her chair.',
        hint: 'Notice how Elena watches the clock and reacts whenever the door sounds.',
        stem: 'What can you infer about Elena?',
        choices: ['She works as the building receptionist.', 'She is eager and anxious for her name or turn to be called.', 'She forgot why she came to the office.', 'She is waiting for a bus outside.'],
        answer: 1,
        coach: ['She is sitting in a waiting room holding a folder and watching the door.', null, 'Holding a folder and leaning toward the hallway door shows she knows exactly what she is waiting for.', 'She is watching an indoor hallway door, not a street stop.'],
        explain: 'Glancing at the clock, tapping her folder, and leaning forward at every door click all suggest **nervous anticipation** while waiting to be called.'
      },
      {
        type: 'mc', skill: sInferClues,
        stimulus: 'Before handing over the apartment keys, the property manager walked through the kitchen with a clipboard, snapped photos of a tiny scuff behind the stove, and wrote "pre-existing" next to the stove line on the checklist.',
        hint: 'Think about why a manager notes pre-existing scuffs before a tenant moves in.',
        stem: 'Why does the property manager most likely take photos and write "pre-existing"?',
        choices: [
          'To document the kitchen\'s condition so the new tenant is not blamed later.',
          'To prove the previous tenant should paint the entire apartment.',
          'To prepare an ad to sell the building.',
          'Because the stove does not work.'
        ],
        answer: 0,
        coach: [null, 'No evidence says the entire apartment needs painting over a tiny scuff.', 'He is handing keys to a new tenant, not listing the building for sale.', 'A scuff behind the stove does not mean the stove is broken.'],
        explain: 'Recording minor pre-existing wear at move-in protects **both tenant and landlord** by proving the scuff was already there.'
      },
      {
        type: 'mc', skill: sInferConcl,
        stimulus: 'City Water Notice: "Crews will flush hydrants along Pine Street between 9:00 a.m. and 2:00 p.m. on Wednesday. Water may appear rusty for several hours afterward. Please wait until tap water runs clear before washing white laundry."',
        hint: 'Connect the hydrant flushing, the rusty water, and the laundry warning.',
        stem: 'Which conclusion is **best supported** by the notice?',
        choices: [
          'Tap water on Pine Street will be permanently unsafe to drink.',
          'Flushing hydrants can temporarily stir up rust that stains light-colored clothes.',
          'Hydrants on Pine Street have never been tested before.',
          'City crews recommend replacing all laundry machines.'
        ],
        answer: 1,
        coach: ['"For several hours afterward" means temporary, not permanent.', null, 'Nothing says this is the first time hydrants were flushed.', 'Waiting until water clears prevents stains; no one recommends replacing machines.'],
        explain: 'Because the notice links hydrant flushing to temporary rusty water and warns against washing white laundry, the supported conclusion is that **stirred-up rust could stain white clothes**.'
      },
      {
        type: 'mc', skill: sInferConcl,
        stimulus: 'During its first two months, the county\'s evening GED tutoring lab stayed open until 8:00 p.m. Attendance logs showed an average of twelve students between 5:00 and 7:00 p.m., and only one student between 7:00 and 8:00 p.m. Starting next month, the lab will close at 7:00 p.m.',
        hint: 'Compare the attendance numbers in the two time blocks.',
        stem: 'What conclusion best explains why the county changed the closing time?',
        choices: [
          'Few students used the lab during its final hour.',
          'Tutors refused to work after 5:00 p.m.',
          'The county is canceling all evening GED classes.',
          'Twelve students complained about the 8:00 p.m. closing.'
        ],
        answer: 0,
        coach: [null, 'Tutors stayed until 8:00 p.m. for two months, and the lab will still run until 7:00 p.m.', 'Closing one hour earlier is not canceling all evening classes.', 'No complaints are mentioned—only low attendance after 7:00 p.m.'],
        explain: 'Only one student averaged between 7:00 and 8:00 p.m., which directly explains why the county decided to **close at 7:00 p.m.**'
      },
      {
        type: 'mc', skill: sInferApply,
        stimulus: 'Clinic Scheduling Rule: "Same-day urgent slots open at 7:30 a.m. for patients with acute symptoms such as fever or sudden pain. Routine annual physicals and prescription refills must be booked at least 48 hours ahead."',
        hint: 'Check whether the caller\'s need is an acute symptom or a routine request.',
        stem: 'Suppose a healthy patient calls at 8:00 a.m. asking for a same-day slot only to renew an allergy prescription before next week\'s trip. Based on the rule, how will the desk clerk respond?',
        choices: [
          'Book a same-day urgent slot immediately because she called after 7:30 a.m.',
          'Explain that routine prescription refills must be scheduled at least 48 hours in advance rather than in same-day urgent slots.',
          'Cancel all routine appointments for the rest of the month.',
          'Tell the patient to go to an emergency room for a routine refill.'
        ],
        answer: 1,
        coach: [
          'Same-day slots are reserved for acute symptoms like fever or sudden pain.',
          null,
          'Nothing suggests canceling routine appointments.',
          'The rule simply requires booking 48 hours ahead—not using an ER.'
        ],
        explain: 'Applying the rule consistently keeps same-day slots for acute symptoms and routes **routine refills** to appointments booked **48 hours ahead**.'
      },
      {
        type: 'mc', skill: sInferApply,
        stimulus: 'Neighborhood Tool Library Policy: "Cardholders may borrow up to three hand tools for seven days at no charge. Power tools require completing a 15-minute safety orientation once a year and carry a $2-per-day late fee."',
        hint: 'Match the borrower\'s items (one hammer + one circular saw) against both parts of the policy.',
        stem: 'Mateo checks out a hammer (hand tool) and a circular saw (power tool) after passing the safety orientation today, and returns both nine days later. Based on the policy, what applies?',
        choices: [
          'He pays $4 in late fees for the circular saw (two days past seven days).',
          'He is banned from borrowing hand tools permanently.',
          'He must retake the 15-minute safety orientation every single week.',
          'He owes no late fees because he only borrowed two tools.'
        ],
        answer: 0,
        coach: [
          null,
          'Nothing mentions a permanent ban for returning an item two days late.',
          'The safety orientation is required only "once a year."',
          'Power tools carry a $2-per-day late fee after the seven-day period.'
        ],
        explain: 'Hand tools carry no charge, whereas the **circular saw (power tool)** is two days past the seven-day limit at $2/day = **$4**.'
      },
      {
        type: 'mc', skill: sInferGen,
        stimulus: 'Community College Survey: "Among 120 evening welding students polled, 98 said flexible Tuesday/Thursday lab hours helped them keep daytime jobs, while 14 preferred Saturday-only labs and 8 said commute times mattered more than schedule."',
        hint: 'Pick the generalization whose qualifier accurately fits 98 out of 120 (about 82%).',
        stem: 'Which **generalization** is best supported by the survey?',
        choices: [
          'All welding students across the state dislike Saturday classes.',
          'Flexible weeknight lab hours help many evening welding students balance daytime jobs, though preferences vary.',
          'Commute distance never affects adult college learners.',
          'Every adult student works a full-time daytime job.'
        ],
        answer: 1,
        coach: [
          '14 students preferred Saturday-only labs, disproving "All... dislike."',
          null,
          '8 students said commute times mattered more than schedule, disproving "never."',
          'The survey doesn\'t say *every* adult student works a daytime job.'
        ],
        explain: 'Qualifiers like **many** and **though preferences vary** fit 98 out of 120 while respecting the 14 + 8 exceptions.'
      },
      {
        type: 'mc', skill: sInferGen,
        stimulus: 'Apartment Notice: "Three tenants on the fourth floor reported slow drains last Tuesday after older cast-iron pipes rattled during street paving."',
        hint: 'Avoid stretching "three tenants on the fourth floor" into every building or always.',
        stem: 'Which generalization stretches the notice into a **faulty** overstatement?',
        choices: [
          'Street paving may have disrupted drainage for some fourth-floor apartments.',
          'Several fourth-floor residents experienced slow drains last Tuesday.',
          'Cast-iron pipes in every apartment building always clog whenever street work happens.',
          'Pipe vibration during street work coincided with slow drains in three units.'
        ],
        answer: 2,
        coach: [
          '"May have" and "some" accurately qualify the three-unit report.',
          '"Several fourth-floor residents" accurately reflects three tenants.',
          null,
          'Noting the timing coincidence across three units stays faithful to the facts.'
        ],
        explain: 'Claiming pipes in **every** apartment building **always** clog leaps from three fourth-floor units to a universal rule with no proof.'
      }
    ]
  });

  /* ======================================================================
     Lesson 4: Word Meaning from Context
     ====================================================================== */
  const P_LEASE_OPENING = `Because the apartment building's roof was leaking, the landlord agreed to **waive** this month's late fee while tenants dealt with the repairs—though regular rent is still due on the first.`;
  const sVocabContext = 'Use context clues';
  const sVocabMulti = 'Choose the right meaning in context';
  const sVocabParts = 'Use word parts and connotation';
  L({
    id: 'r-vocab', guided: true,
    examples: {
      [sVocabContext]: 'Context clues',
      [sVocabMulti]: 'Words with more than one meaning',
      [sVocabParts]: 'Word parts'
    },
    objectives: ['Use context clues to figure out unfamiliar words', 'Choose the right meaning of a word with several meanings', 'Use common prefixes, roots, and suffixes as clues', 'Notice how word choice adds feeling'],
    body: `
      **Quick check** · In the sentence *"The supervisor gave a **brief** update that lasted less than two minutes,"* what word helps you know **brief** means "short"?

      :::solution Check your answer
      **"Less than two minutes"** gives a general-sense clue that *brief* means short.
      :::

      You will see words you don't know on the GED. That's normal, even for strong readers. The test doesn't expect you to have memorized a dictionary. It expects you to figure out what a word means **from the words around it**, the same way you do when you read a contract or a medical form.

      Read this opening sentence and predict in your own words what **waive** means before looking at any choices:

      > ${P_LEASE_OPENING}

      :::solution Check your prediction
      Think about what a landlord would do with a fee "while tenants dealt with the repairs"—especially since "though regular rent is still due." That contrast suggests **waive** means to drop or excuse the fee. You'll test your prediction at the end of the lesson.
      :::

      If you watch the video, listen for how covering an unfamiliar word helps you avoid dictionary traps.

      {{video}}

      ## Context clues

      **Context** means the words and sentences surrounding a word, and **context clues** are the hints inside those words that reveal what the unfamiliar word means. Looking at context keeps you from guessing wildly or picking an unrelated definition.

      Why start with context before checking the answer choices? Because test writers write wrong choices that look tempting in isolation—if you already predicted a simple replacement word, the trap choices stand out right away.

      | Clue type | What to look for | Example |
      |---|---|---|
      | **Definition** | The text explains the word, often after a comma, dash, or "which is" | The tree *canopy*, the layer of leaves and branches above, shades the street. |
      | **Restatement or synonym** | The same idea said again in simpler words; "or," "in other words" | The plan was *feasible*, or possible to carry out. |
      | **Contrast (antonym)** | A word with the opposite meaning; "but," "however," "unlike" | Unlike his *gregarious* brother, Sam was quiet and kept to himself. |
      | **Example** | A list of examples; "such as," "including" | *Perishable* foods, such as milk, meat, and fresh fruit, must be refrigerated. |
      | **General sense** | The logic of the whole sentence | After the long shift, she was so *fatigued* she fell asleep on the bus. |

      :::steps Figuring out a word on the test
      1. **Cover the word** (in your mind) and read the whole sentence, plus the sentence before and after.
      2. **Look for a clue**: a definition, a restatement, a contrast word, or examples.
      3. **Predict your own simple word** that would fit in the blank.
      4. **Plug each answer choice into the sentence** in place of the word. Read it back.
      5. **Choose the one that keeps the sentence's meaning**, not just the one that sounds right.
      :::

      :::example Using a contrast clue
      > The first manager's instructions were vague, but the new manager gives *explicit* directions, listing every step in writing.

      **Clues:** "but" signals a contrast with *vague* (unclear). The phrase "listing every step in writing" also describes what *explicit* directions look like. **Prediction:** clear, detailed. **Meaning:** *explicit* means stated clearly and fully.
      :::

      {{check:0}}

      ## Words with more than one meaning

      A **multiple-meaning word** is a familiar word that carries two or more completely different definitions depending on how it is used in a sentence. Recognizing these words matters because GED vocabulary questions regularly use the everyday meaning as a trap.

      Why plug the answer back into the sentence instead of picking the definition you know best? Because a word like *table* or *sound* can shift from a noun to a verb or adjective—only the meaning that preserves the sentence's logic can be right.

      :::example A multiple-meaning word
      > The committee will *table* the proposal until next month, when more members can attend.

      You know *table* as furniture. But that doesn't fit: you can't furniture a proposal. The clue "until next month" tells you something is being delayed. Here *table* means **to put off discussing**. Plug it in: "The committee will *postpone discussing* the proposal until next month." It works.
      :::

      Other examples: a *sound* argument (strong, reasonable), a *novel* idea (new and different), to *address* a problem (to deal with it), a *charge* on a bill (a cost).

      {{check:1}}

      ### Where did this go off track?

      {{check:2}}

      ## Word parts

      **Word parts** are the smaller pieces—a **prefix** at the start, a **root** carrying the core meaning, and a **suffix** at the end—that combine to build longer words. Breaking a long word into parts gives you a reliable backup whenever surrounding sentences offer few clues.

      Why check word parts along with context rather than memorizing huge vocabulary lists? Because learning a handful of common prefixes like *un-*, *re-*, and *dis-* unlocks hundreds of unfamiliar words you meet on forms and exams.

      | Part | Meaning | Examples |
      |---|---|---|
      | un-, in-, im-, dis- | not, opposite | unfair, inaccurate, impossible, dishonest |
      | re- | again, back | rebuild, return |
      | pre- | before | preview, prepay |
      | mis- | wrongly | misread, mislabel |
      | dis**proportion**ate**ly** | not + in proportion + manner | in an unequal way |
      | -less | without | careless, homeless |
      | -able, -ible | can be | readable, flexible |

      {{check:3}}

      ## Word choice and feeling

      **Connotation** is the emotional feeling or attitude—positive, negative, or neutral—that a word adds beyond its basic dictionary meaning. Noticing connotation helps you see whether an author is praising, warning, or criticizing without saying so outright.

      Why does connotation matter on test questions about word choice? *Thrifty* and *cheap* both mean "spends little money," yet *thrifty* sounds like praise while *cheap* sounds like criticism—swapping one for the other changes the author's tone.

      > [!warn] Common traps on vocabulary questions
      > - **The everyday meaning:** the most common definition of a word that has a different meaning in this sentence.
      > - **Look-alike words:** a choice that looks or sounds like the word (*adapt* vs. *adopt*, *affect* vs. *effect*).
      > - **Fits the grammar, not the meaning:** the sentence still reads smoothly, but it now says something different.
      > - **Right topic, wrong idea:** a word connected to the passage's subject that doesn't match this sentence.

      > [!strategy] Always plug it back in
      > Never pick an answer just because you recognize it as a dictionary meaning of the word. Put your choice into the sentence and reread it. If the sentence says the same thing the author meant, you have it.

      ## Back to the landlord notice

      Return to the opening sentence about the roof repair and test your prediction for **waive**.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sVocabContext,
        hint: 'Notice the contrast word "but" and what the few tenants actually did at the meeting.',
        stem: 'Read the sentence: "Most of the tenants were content with the new lease, but a few were so **irate** that they shouted at the property manager during the meeting." What does **irate** mean?',
        choices: ['Confused', 'Very angry', 'Pleased', 'Nervous'],
        answer: 1,
        coach: ['Would someone shout at a manager just from being confused? Look at "but" contrasting with *content*.', null, '"But" signals the opposite of *content* (satisfied). Would shouting show pleasure?', 'Shouting at someone during a meeting points to a stronger emotion than nervousness.'],
        explain: '"But" signals a contrast with *content* (satisfied), and shouting at the manager shows strong anger. *Irate* means **very angry**. "Pleased" is the opposite, and "confused" or "nervous" don\'t match the shouting.'
      },
      {
        type: 'mc', skill: sVocabMulti,
        hint: 'Ignore the everyday meaning of "sound" and look at the clue: "every detail matched the security video."',
        stem: 'Read the sentence: "The witness gave a **sound** explanation of what happened, and every detail matched the security video." What does **sound** mean here?',
        choices: ['Loud', 'Healthy', 'Reliable', 'Spoken'],
        answer: 2,
        coach: ['"Loud" is the everyday meaning, but can an explanation matching video evidence mean "loud"?', '"Sound" can mean healthy (as in "sound mind"), but check whether "healthy explanation" fits the clue.', null, 'Nothing in the sentence focuses on whether the witness spoke or wrote the explanation.'],
        explain: 'The clue is that every detail matched the video, so the explanation could be trusted. Here *sound* means **reliable, based on good reasons**. "Loud" is the everyday meaning of the word, which is the classic trap.'
      },
      {
        type: 'mc', skill: sVocabMulti,
        stimulus: 'Sentence: "The inspector decided to **harbor** no doubts after checking the safety log twice."',
        hint: 'Think about what "harbor" usually means as a noun versus what a person can do with doubts.',
        stem: 'A learner read this sentence and chose *"a sheltered port for ships"* as the meaning of **harbor**. What went wrong?',
        choices: [
          'The learner picked the everyday noun meaning instead of testing how the verb fits the sentence.',
          'The learner used a prefix instead of a suffix.',
          'The learner confused "harbor" with an antonym.',
          'The word "harbor" never has more than one meaning.'
        ],
        answer: 0,
        coach: [null, 'Harbor does not have a prefix or suffix here.', 'Nothing in the sentence uses an opposite meaning.', 'Common words like *harbor* often work as both nouns and verbs with different meanings.'],
        explain: 'In this sentence **harbor** is a verb meaning "to hold onto or keep in mind." Choosing *"a sheltered port for ships"* falls for the **everyday noun trap** without plugging it back into the sentence.'
      },
      {
        type: 'mc', skill: sVocabParts,
        stimulus: 'Sentence: "Because the patient\'s symptoms were **reversible**, the doctor expected a full recovery within two weeks."',
        hint: 'Break the word into re- (back), vers (turn), and -ible (can be).',
        stem: 'Using word parts and context, what does **reversible** mean here?',
        choices: [
          'Impossible to treat',
          'Able to be turned back or undone',
          'Happening again every two weeks',
          'Recorded in writing'
        ],
        answer: 1,
        coach: ['The sentence predicts a "full recovery," not something untreatable.', null, 'Notice "re-" here means "back" (undo), and "-ible" means "able to be"—not "every two weeks."', 'Check the root *vers* (turn) and the clue "full recovery."'],
        explain: 'The word parts *re-* (back) + *vers* (turn) + *-ible* (able to be) combine with "full recovery" to mean **able to be turned back or undone**.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_LEASE_OPENING, skill: sVocabContext,
        reflect: 'Which clue words in the opening sentence confirmed your prediction for "waive"?',
        hint: 'Look at the contrast in "though regular rent is still due on the first."',
        stem: 'In the opening sentence about the apartment roof repairs, what does **waive** mean?',
        choices: ['Double', 'Post on the lobby door', 'Give up or excuse', 'Collect in advance'],
        answer: 2,
        coach: ['Why would a landlord double a fee while tenants are dealing with a roof leak?', 'Nothing in the sentence mentions posting a notice.', null, 'Notice "though regular rent is still due"—what contrast does that create for the late fee?'],
        explain: 'The sentence contrasts excusing the late fee during repairs with regular rent still being due. To **waive** a fee means to **give up or excuse** it.'
      }
    ],
    keyPoints: [
      'Context clues include definitions, restatements, contrasts, examples, and the general sense of the sentence.',
      'Predict your own word, then plug each choice back into the sentence.',
      'For words with several meanings, the everyday meaning is often the trap.',
      'Prefixes, roots, and suffixes can help unlock long words.',
      'Connotation is the feeling a word carries, such as praise or criticism.'
    ],
    quiz: [
      {
        type: 'mc', stimulus: P_HEAT_ISLAND, skill: sVocabContext, followUp: true,
        prediction: 'Cover the word "retain" in paragraph 2 and substitute your own simple word that fits "slowly releasing it later."',
        predictionHint: 'If surfaces release heat hours later, what did they do with it first?',
        stem: 'In the second paragraph, what does the word **retain** mean?',
        choices: ['Reflect', 'Hold on to', 'Get rid of', 'Create'],
        answer: 1,
        coach: ['Cool roofs "reflect" sunlight in paragraph 4—what do dark roofs do with heat for hours?', null, 'If surfaces got rid of heat right away, they could not release it slowly after dark.', 'Surfaces absorb sunlight; they do not manufacture heat from nothing.'],
        explain: 'Dark surfaces absorb sunlight and *retain* heat "for hours, slowly releasing it after the sun goes down." Something released later had to be **held** first. "Get rid of" is the opposite, and "reflect" is what cool roofs do in a later paragraph.'
      },
      {
        type: 'mc', stimulus: P_HEAT_ISLAND, skill: sVocabContext,
        stem: 'As used in the fourth paragraph, what does **mitigate** mean?',
        choices: ['Study', 'Ignore', 'Explain', 'Lessen'],
        answer: 3,
        coach: ['Are planting trees and installing cool roofs research activities, or actions to fix heat?', 'The cities are taking action—that is the opposite of ignoring.', 'Check the examples right after the sentence: trees and cool roofs reduce heat.', null],
        explain: 'The rest of the paragraph lists steps (planting trees, cool roofs) that make summer streets "safer." Those steps **lessen** the problem. "Study" and "explain" are related to the topic, but the paragraph is about actions taken to reduce the heat, not research about it.'
      },
      {
        type: 'mc', stimulus: P_HEAT_ISLAND, skill: sVocabContext,
        stem: 'The author writes that older adults and outdoor workers are especially **vulnerable**. Which phrase from the passage best helps the reader understand this word?',
        choices: ['"hit hardest"', '"several degrees warmer"', '"block breezes"', '"over time"'],
        answer: 0,
        coach: [null, '"Several degrees warmer" describes the city temperature, not who is at risk of harm.', '"Block breezes" describes tall buildings, not people.', '"Over time" refers to when cooling steps take effect.'],
        explain: 'The sentence before says some neighborhoods are "hit hardest," and the same sentence says heat "can quickly lead to dehydration and heat stroke." *Vulnerable* means **easily harmed**. "Several degrees warmer" is about temperature, not about who is harmed.'
      },
      {
        type: 'fill', stimulus: P_HEAT_ISLAND, exact: true, skill: sVocabContext,
        hint: 'Look in paragraph 4 right before the comma that says ", the layer of leaves and branches that shades the ground."',
        stem: 'In the fourth paragraph, find the term that the author defines as "the layer of leaves and branches that shades the ground." Type the two-word term.',
        answer: ['tree canopy'],
        explain: 'The author uses a **definition clue**: "the tree canopy, the layer of leaves and branches that shades the ground." The definition comes right after the comma. (The answer is **tree canopy**.)'
      },
      {
        type: 'dropdown', skill: sVocabMulti, followUp: true,
        hint: 'Use "will reopen" for the first blank and "two-minute walk" for the second.',
        stem: 'Choose the word that best fits each sentence in this workplace notice.\n\nThe parking garage will be closed for repairs next week. This change is [[0]]; the garage will reopen on Monday, June 9. Employees who usually park there may use the overflow lot, which is [[1]] to the main entrance, only about a two-minute walk away.',
        blanks: [
          { options: ['permanent', 'temporary', 'optional', 'unusual'], answer: 1 },
          { options: ['adjacent', 'opposite', 'distant', 'similar'], answer: 0 }
        ],
        explain: 'The garage "will reopen," so the closing is **temporary** (lasting a short time), not permanent. The lot is "only about a two-minute walk away," so it is **adjacent** (next to or near). "Distant" contradicts the two-minute walk.'
      },
      {
        type: 'mc', skill: sVocabParts, followUp: true,
        hint: 'Put the three word parts together: not + in fair share + manner.',
        stem: 'A report states that the heat "falls **disproportionately** on low-income neighborhoods." Using the word parts *dis-* (not), *proportion* (a fair share), and *-ly* (in a certain way), what does the sentence mean?',
        choices: ['Low-income neighborhoods are affected less than other neighborhoods.', 'All neighborhoods are affected in exactly the same way.', 'Low-income neighborhoods are affected only during the day.', 'Low-income neighborhoods are affected in a way that is unequal and larger than their share.'],
        answer: 3,
        coach: ['Wait—if the impact is not in fair proportion, could it be smaller or larger?', 'The prefix *dis-* flips "proportion" to "not equal."', 'Word parts tell us about fairness of share, not time of day.', null],
        explain: '*Dis-proportion-ate-ly* means "not in proportion." The heat falls on these neighborhoods more than their fair share. Choice B is the opposite: it describes an equal effect.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sVocabContext,
        stimulus: 'Unlike the noisy daytime crew, the overnight cleaning team worked **discreetly**, moving carts along the carpeted hallway without waking any hotel guests.',
        hint: 'Notice the contrast with "noisy" and the clue "without waking any hotel guests."',
        stem: 'What does **discreetly** mean in this sentence?',
        choices: ['Quietly and carefully', 'Carelessly and loudly', 'Slowly and reluctantly', 'Only on weekends'],
        answer: 0,
        coach: [null, 'Look at "unlike the noisy daytime crew"—would the overnight team be loud?', 'Nothing suggests they disliked the work or moved slowly.', 'Check the clue about not waking sleeping guests.'],
        explain: 'The contrast with "noisy" and the goal of not waking guests show that **discreetly** means **quietly and carefully**.'
      },
      {
        type: 'mc', skill: sVocabContext,
        stimulus: 'The new billing software **streamlined** payroll—cutting a task that once took four hours down to thirty minutes.',
        hint: 'Look at the dash and what happened to the time needed: four hours down to thirty minutes.',
        stem: 'In this sentence, what does **streamlined** mean?',
        choices: ['Delayed', 'Made simpler and faster', 'Replaced with paper', 'Made more expensive'],
        answer: 1,
        coach: ['Cutting four hours to thirty minutes is the opposite of a delay.', null, 'Software is digital, and the clue focuses on saving time.', 'Nothing in the sentence mentions cost.'],
        explain: 'Reducing a four-hour task to thirty minutes shows **streamlined** means **made simpler and faster**.'
      },
      {
        type: 'mc', skill: sVocabMulti,
        stimulus: 'Because two team members were out sick, Maya had to **shoulder** the extra deliveries on Route 5 all afternoon.',
        hint: 'Ignore the body-part noun and plug in a verb that fits taking on extra deliveries.',
        stem: 'What does **shoulder** mean in this sentence?',
        choices: ['Cancel', 'Avoid', 'Take responsibility for', 'Complain about'],
        answer: 2,
        coach: ['If Maya did the Route 5 deliveries all afternoon, she did not cancel them.', 'She worked Route 5 because others were sick—that is taking work on, not avoiding it.', null, 'Nothing in the sentence shows Maya complaining.'],
        explain: 'As a verb, **to shoulder** extra work means to **take responsibility for** or carry the burden of it.'
      },
      {
        type: 'mc', skill: sVocabMulti,
        stimulus: 'The city will **draft** new parking rules next month after reviewing feedback from neighborhood business owners.',
        hint: 'Notice the words "new parking rules" and "next month"—this is an action done to a document.',
        stem: 'As used here, what does **draft** mean?',
        choices: ['A cold breeze', 'Write an early version of', 'Enforce with fines', 'Select for military service'],
        answer: 1,
        coach: ['"A cold breeze" is a noun meaning that cannot fit "will ___ new parking rules."', null, 'Writing the rules comes before enforcing them.', 'Military draft does not fit writing parking rules.'],
        explain: 'In policy and workplace writing, **draft** as a verb means to **write an early version of** a document or rule.'
      },
      {
        type: 'mc', skill: sVocabParts,
        stimulus: 'The safety inspector marked the label **illegible** because oil stains had smudged every number and warning.',
        hint: 'The prefix il- means "not," and leg comes from reading.',
        stem: 'What does **illegible** mean?',
        choices: ['Impossible to read', 'Required by law', 'Written in large print', 'Recently updated'],
        answer: 0,
        coach: [null, 'Notice *il-* means "not," and oil stains smudged the words—not legal status.', 'Smudged numbers are hard to read, not large and clear.', 'Smudged oil stains point to readability, not an update.'],
        explain: 'The prefix *il-* ("not") plus *legible* ("readable") and the clue "smudged every number" mean **impossible to read**.'
      },
      {
        type: 'mc', skill: sVocabParts,
        stimulus: 'Sentence A: "Dan is **careful** with household expenses." Sentence B: "Dan is **stingy** with household expenses."',
        hint: 'Compare the feeling each bolded word carries.',
        stem: 'How do the connotations of **careful** and **stingy** differ?',
        choices: [
          'Both words carry negative criticism.',
          'Careful suggests wise planning, while stingy carries a negative criticism of being unwilling to share or spend.',
          'Stingy praises Dan for saving, while careful criticizes him.',
          'The two words mean completely different actions with money.'
        ],
        answer: 1,
        coach: ['Does calling someone "careful" sound like an insult?', null, 'Swap them in your mind: which word sounds like a compliment?', 'Both describe spending very little—the difference is the writer\'s attitude.'],
        explain: '**Careful** carries positive approval, while **stingy** adds a negative judgment—even though both describe watching money closely.'
      }
    ]
  });

  /* ======================================================================
     Lesson 5: Sequence, Cause and Effect, Compare and Contrast
     ====================================================================== */
  const P_OAKDALE = `In January, a sudden freeze burst a water pipe above the Oakdale Community Center's gym. Because the floor was soaked for two days, the wood warped and had to be replaced. As a result, the center canceled its winter basketball league. Many of the teenagers who usually played on weeknights started spending evenings at a new youth program at the public library instead.`;
  const P_JOBS = `Darnell has two job offers. The warehouse job pays $19.50 an hour and offers health insurance after 60 days, but the shifts rotate between days and nights. The delivery job pays a little less, $18.75 an hour, and also offers health insurance after 60 days. Unlike the warehouse job, it has a fixed daytime schedule, which would let Darnell pick up his daughter from school.`;
  const P_SHIFT_OPENING = `On Friday morning, warehouse supervisor Ray noticed two pallets left near the exit door. Earlier, on Wednesday night, a rainstorm had leaked water onto Bay 4, so the Thursday morning crew moved the pallets out of the way to keep the boxes dry. While the exit stayed blocked, safety inspectors arrived for a surprise walk-through on Friday afternoon.`;
  const sSeqOrder = 'Order events by time';
  const sSeqCause = 'Trace cause and effect';
  const sSeqCompare = 'Compare and contrast details';
  L({
    id: 'r-sequence-cause', guided: true,
    examples: {
      [sSeqOrder]: 'Sequence',
      [sSeqCause]: 'Cause and effect',
      [sSeqCompare]: 'Compare and contrast'
    },
    objectives: ['Put events in the order they happened, even when the text jumps around', 'Identify causes and effects and the words that signal them', 'Compare and contrast two things described in a text'],
    body: `
      **Quick check** · In the sentence *"Because the delivery van broke down, the clinic received its flu shots a day late,"* which event happened **first**—the late delivery or the breakdown?

      :::solution Check your answer
      **The breakdown** happened first. "Because" signals the cause, and a cause always comes before its effect.
      :::

      Writers organize ideas in patterns. Three patterns show up constantly on the GED: **sequence** (what happened in what order), **cause and effect** (what made something happen), and **compare and contrast** (how things are alike and different). Spotting the pattern helps you find answers fast, and it helps in real life too, whether you are following a benefits enrollment process or comparing two job offers.

      Read this workplace report and predict which event actually happened **first**, even though it isn't mentioned first:

      > ${P_SHIFT_OPENING}

      :::solution Check your prediction
      Even though Ray noticed the pallets on Friday morning (sentence 1), the **Wednesday night rainstorm** came first, followed by moving the pallets on Thursday morning. You'll test the full sequence and cause chain at the end of the lesson.
      :::

      If you watch the video, listen for how signal words reveal which event happened first or caused another.

      {{video}}

      ## Signal words

      **Signal words** (also called **transition words**) are signpost words like *earlier*, *because*, and *unlike* that show how ideas connect across sentences. Spotting them right away keeps you from mixing up time order, causes, and comparisons.

      Why look for signal words before rereading every detail? Because writers rarely leave connections completely hidden—one short transition word tells you whether two events happened in sequence, caused each other, or contrast.

      | Pattern | Signal words |
      |---|---|
      | **Sequence** | first, next, then, after, before, later, finally, meanwhile, by the time, dates and times |
      | **Cause and effect** | because, since, so, as a result, therefore, led to, caused, due to, for this reason, if...then |
      | **Compare** (alike) | both, also, similarly, likewise, in the same way, as well as |
      | **Contrast** (different) | but, however, unlike, on the other hand, while, whereas, instead, in contrast |

      ## Sequence

      **Sequence** is the real-world chronological order in which events take place from earliest to latest. Tracking sequence matters because writers frequently start with a dramatic result and jump backward in time to explain how it began.

      Why build a quick timeline instead of relying on paragraph order? Because on the GED, wrong sequence choices almost always copy the order events are *told* in the passage rather than the order they *happened*.

      :::steps Sequence questions
      1. **Find every date, time, and time word** (before, after, earlier, by then).
      2. **Sketch a quick timeline** on your note board.
      3. **Place each event** on the timeline by its date or time word, not by where it appears in the passage.
      4. **Answer from the timeline.**
      :::

      {{check:2}}

      ## Cause and effect

      A **cause** is the reason something happens, and an **effect** is the outcome that follows from it. Tracing cause and effect helps you see whole chains of events—where one result triggers the next—without reversing which came first.

      Why check the direction of every link in a chain? Because an effect from earlier in the paragraph often causes the next event, and trap choices love flipping the cause and the effect.

      :::example A chain of causes and effects
      > ${P_OAKDALE}

      **Find the signals:** "Because" and "As a result."
      **Build the chain:** freeze → burst pipe → soaked floor → warped wood → floor replaced → league canceled → teens go to the library program.

      **Watch the direction.** A question might ask, "Why was the league canceled?" The answer is the damaged floor, not the freeze directly, and certainly not the library program. The library program is an *effect* of the cancellation, not a cause of it.
      :::

      {{check:0}}

      > [!note] Happening together is not the same as causing
      > If two things happen around the same time, that doesn't prove one caused the other. Only choose a cause-and-effect answer if the text actually links the two, with a signal word or a clear explanation.

      ### Where did this go off track?

      {{check:3}}

      ## Compare and contrast

      To **compare** means to identify how two or more subjects are alike, and to **contrast** means to point out how they are different. Sorting similarities from differences prevents you from assigning one option's feature to both choices.

      Why sketch a quick two-column chart before answering? When a passage jumps back and forth between two plans, cities, or job offers, putting each fact in its own column stops side mix-ups cold.

      :::example Comparing two job offers
      > ${P_JOBS}

      A quick chart makes it clear:

      | | Warehouse | Delivery |
      |---|---|---|
      | Pay | $19.50/hour | $18.75/hour |
      | Health insurance | after 60 days | after 60 days |
      | Schedule | rotating days and nights | fixed daytime |

      **Alike:** both offer insurance after 60 days ("also"). **Different:** pay and schedule ("but," "unlike"). If a question asks for the main advantage of the delivery job, the answer is the fixed daytime schedule, not the pay.
      :::

      > [!warn] Common traps on these questions
      > - **Order told, not order happened:** an answer that follows the passage's paragraph order instead of the real time order.
      > - **Cause and effect reversed:** it names the result as the reason.
      > - **Together, not caused:** two events the text mentions near each other, presented as cause and effect when the text never links them.
      > - **Mixed-up sides:** in a comparison, it gives one item a feature that belongs to the other.
      > - **Difference called a similarity:** "both" used for something only one of them has.

      > [!strategy] Make a quick chart or timeline
      > You get an erasable note board on test day. For a sequence question, jot the dates down in a line. For a comparison, draw a two-column chart. It takes 30 seconds and prevents the most common mistakes.

      {{check:1}}

      ## Back to the blocked exit

      Return to the opening report about the warehouse pallets and check both the true time order and the cause-and-effect link.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sSeqCause,
        hint: 'Look at the sentence right before "As a result, the center canceled its winter basketball league."',
        stimulus: P_OAKDALE,
        stem: 'In this passage, what was the **direct** cause of the basketball league being canceled?',
        choices: ['Teenagers preferred the library program.', 'The wood floor in the gym was damaged and had to be replaced.', 'The center ran out of money for the league.', 'There was a freeze in January.'],
        answer: 1,
        coach: ['Did the teens go to the library before or after the league was canceled?', null, 'Does the passage ever mention money or budget cuts?', 'The freeze started the chain—what directly led to canceling the league?'],
        why: ['This is an effect of the cancellation, not its cause.', 'Correct. "As a result" links the floor replacement to the cancellation.', 'The passage never mentions money.', 'The freeze started the chain, but the floor damage is what directly led to the cancellation.'],
        explain: 'The sentence right before "As a result, the center canceled its winter basketball league" says the floor warped and had to be replaced. The freeze is an earlier link in the chain. The library program is an effect that happened *after* the cancellation, so choice A reverses cause and effect.'
      },
      {
        type: 'mc', skill: sSeqCompare,
        hint: 'Look for the signal word "also" to find what both jobs share.',
        stimulus: P_JOBS,
        stem: 'In this passage, which statement describes a **similarity** between the two jobs?',
        choices: ['Both jobs pay $19.50 an hour.', 'Both jobs have a fixed daytime schedule.', 'Both jobs offer health insurance after 60 days.', 'Both jobs rotate between day and night shifts.'],
        answer: 2,
        coach: ['Only the warehouse job pays $19.50—check the delivery job pay.', 'Only the delivery job has a fixed daytime schedule.', null, 'Only the warehouse job rotates between day and night shifts.'],
        explain: 'The word "also" signals the similarity: the delivery job "also offers health insurance after 60 days." The other choices take a feature that belongs to only one job and say "both."'
      },
      {
        type: 'mc', skill: sSeqOrder,
        stimulus: 'By the time the clinic opened at 8:00 a.m., Nurse Carter had already checked the vaccine refrigerator. Before unlocking the front doors at 7:55 a.m., she reviewed the morning appointment list.',
        hint: 'Look at the time words "by the time" and "before"—do not go by sentence order.',
        stem: 'Which event happened **last**?',
        choices: [
          'Nurse Carter checked the vaccine refrigerator.',
          'Nurse Carter reviewed the morning appointment list.',
          'Nurse Carter unlocked the front doors at 7:55 a.m.',
          'The clinic opened at 8:00 a.m.'
        ],
        answer: 3,
        coach: ['"Had already checked" means that happened before 8:00 a.m.', '"Before unlocking the front doors" puts reviewing the list before 7:55 a.m.', 'Unlocking happened at 7:55 a.m.—check the time in sentence 1.', null],
        explain: 'Checking the refrigerator and reviewing the list happened before 7:55 a.m., unlocking happened at 7:55 a.m., and **the clinic opened at 8:00 a.m.** last.'
      },
      {
        type: 'mc', skill: sSeqCause,
        stimulus: 'Notice: "In June, the transit agency painted all subway station benches dark blue. That same month, ridership on the Green Line rose by 11 percent because three major employers opened new offices near Oak Station."',
        hint: 'Ask what the word "because" actually connects to the jump in ridership.',
        stem: 'A learner read this notice and claimed: *"Painting the benches blue caused ridership to rise by 11 percent."* What mistake did the learner make?',
        choices: [
          'Assuming two events that happened the same month have a cause-and-effect link, even though the text gives a different cause.',
          'Reversing the sequence of May and June.',
          'Confusing a comparison with a contrast.',
          'Ignoring the percentage increase on the Green Line.'
        ],
        answer: 0,
        coach: [null, 'May is never mentioned—check the reason given after "because."', 'The notice is explaining why ridership rose, not comparing two train lines.', 'The 11 percent rise is right in the notice; the problem is what caused it.'],
        explain: 'Painting the benches and rising ridership happened in the **same month**, but the text explicitly states that **new offices near Oak Station** caused the increase.'
      },
      {
        type: 'mc', contextInLesson: true, stimulus: P_SHIFT_OPENING, skill: sSeqOrder,
        reflect: 'How did tracking words like "Earlier" and "so" help you avoid the passage-order trap?',
        hint: 'Ignore which sentence comes first; line up Wednesday night, Thursday morning, Friday morning, and Friday afternoon.',
        stem: 'In the warehouse report, which choice gives the true order of events from **first to last**?',
        choices: [
          'Ray noticed the pallets → Wednesday rainstorm → crew moved pallets → inspectors arrived',
          'Wednesday rainstorm → Thursday crew moved pallets → Ray noticed the pallets → inspectors arrived',
          'Thursday crew moved pallets → Wednesday rainstorm → inspectors arrived → Ray noticed the pallets',
          'Inspectors arrived → Ray noticed the pallets → Wednesday rainstorm → Thursday crew moved pallets'
        ],
        answer: 1,
        coach: ['Remember that Ray noticed the pallets on Friday morning, *after* Wednesday and Thursday.', null, 'Check the days: Wednesday night comes before Thursday morning.', 'Friday afternoon is the latest time in the passage, not the earliest.'],
        explain: 'Time words put the sequence in order: **Wednesday night** rainstorm → **Thursday morning** moving the pallets → **Friday morning** Ray noticing them → **Friday afternoon** inspectors arriving.'
      }
    ],
    keyPoints: [
      'Signal words reveal the pattern: sequence, cause and effect, or compare and contrast.',
      'The order events are told is not always the order they happened. Use dates and time words.',
      'Check the direction of cause and effect: what came first, and what resulted?',
      'Two things happening together does not prove one caused the other.',
      'A quick timeline or two-column chart prevents mix-ups.'
    ],
    quiz: [
      {
        type: 'drag', stimulus: P_GALVESTON, skill: sSeqOrder,
        stem: 'Put these events in the order in which they **happened**, from first to last.',
        items: ['Workers begin building the seawall.', 'Galveston adopts a commission form of government.', 'A hurricane strikes Galveston and at least 6,000 people die.', 'Another strong hurricane tests the city\'s new defenses.', 'The city begins raising the level of the ground.'],
        targets: [{ label: 'First to last', answer: [2, 1, 0, 4, 3], ordered: true }],
        hint: 'The passage tells about the commission government after the seawall, but check its date.',
        explain: 'The hurricane hit in **1900**. The commission government came in **1901** ("even before work on the seawall began"). The seawall was begun in **1902**. Raising the ground started after the first section was finished in **1904**. The next big storm came in **1915**. The trap is putting the commission after the seawall just because the passage tells about it later.'
      },
      {
        type: 'mc', stimulus: P_GALVESTON, skill: sSeqCause, followUp: true,
        hint: 'Read paragraph 3 for what local leaders believed about the old city council.',
        stem: 'According to the passage, why did Galveston change its form of city government?',
        choices: ['The seawall project was too expensive for the old council.', 'Other cities had already succeeded with commission government.', 'Leaders thought the old council was too slow and divided to manage the recovery.', 'The 1915 hurricane showed that the old council had failed.'],
        answer: 2,
        coach: ['Check paragraph 3—does it mention seawall costs or how the council functioned?', 'Did other cities adopt the "Galveston plan" before or after Galveston did?', null, 'Remember when the change happened (1901) versus the 1915 storm.'],
        explain: 'The third paragraph says leaders "believed the old city council was too slow and divided to manage the recovery." Choice B reverses the order: other cities copied Galveston *afterward*. Choice D is impossible, because the change happened in 1901, years before 1915.'
      },
      {
        type: 'mc', stimulus: P_GALVESTON, skill: sSeqCause,
        hint: 'Look for a physical fact about the island before the storm hit.',
        stem: 'Which detail from the passage helps explain **why** the 1900 storm was so destructive?',
        choices: ['The highest point in the city was less than nine feet above sea level.', 'Hundreds of cities adopted some form of commission government.', 'The first section of the seawall was about three miles long.', 'Galveston was a busy port city.'],
        answer: 0,
        coach: [null, 'Adopting commission government was an *effect* after the storm, not a cause of the damage.', 'The seawall was built *after* 1900 to prevent future flooding.', 'Being a busy port city explains why people lived there, not why seawater covered the island.'],
        explain: 'Because the island was so low, the storm surge could cover all of it. That is a cause of the destruction. The seawall and commission details are *effects* of the storm, not causes. "A busy port city" is true but does not explain the damage.'
      },
      {
        type: 'mc', stimulus: P_HEALTH_PLANS, skill: sSeqCompare, followUp: true,
        prediction: 'Before looking at the choices, name one rule an HMO has that a PPO does not.',
        predictionHint: 'Check referrals and out-of-network doctors.',
        stem: 'According to the guide, how is a PPO **different** from an HMO?',
        choices: ['A PPO covers preventive care at no extra cost.', 'A PPO usually has lower premiums.', 'A PPO requires you to choose a primary care doctor.', 'A PPO lets you see a specialist without a referral.'],
        answer: 3,
        coach: ['Check the last paragraph—both plans cover preventive care.', 'Which plan usually has *lower* premiums, and which has *higher* premiums?', 'Choosing a primary care doctor is part of an HMO, not a PPO.', null],
        explain: 'The PPO paragraph says "you can see a specialist without a referral," while the HMO requires one. Choice A is a similarity, not a difference: the last paragraph says **both** plans cover preventive care. Choice B gives the PPO a feature that belongs to the HMO.'
      },
      {
        type: 'mc', stimulus: P_HEALTH_PLANS, skill: sSeqCompare,
        hint: 'Match the guide\'s advice in the final paragraph to each person\'s habits.',
        stem: 'Based on the guide, which employee would most likely be better off choosing the **HMO**?',
        choices: ['Ray, who sees a heart specialist several times a year', 'Mia, who wants to keep seeing a doctor outside the network', 'Joe, who rarely goes to the doctor and wants to pay less from each paycheck', 'Ana, who often needs to see specialists without waiting for a referral'],
        answer: 2,
        coach: ['Visiting a specialist often without referrals fits the PPO description.', 'Seeing an out-of-network doctor is a reason the guide gives for choosing a PPO.', null, 'Avoiding referrals for specialists is the main advantage of a PPO.'],
        explain: 'The guide says an HMO "may save you money" if you rarely see a doctor, because premiums are usually lower. Ray, Mia, and Ana all match the reasons the guide gives for choosing a **PPO**.'
      },
      {
        type: 'drag', skill: sSeqCause,
        stem: 'Read the paragraph, then drag each event to show whether it is a **cause** or an **effect** of the bakery\'s decision to start delivering.\n\n*When the bridge on Route 4 closed for repairs, Rosa\'s Bakery lost nearly half of its morning customers. To survive, Rosa began delivering bread and pastries to nearby offices. Within two months, delivery orders made up a third of her sales, and she hired her first driver.*',
        items: ['The bridge on Route 4 closed.', 'Rosa hired her first driver.', 'The bakery lost nearly half of its morning customers.', 'Delivery orders grew to a third of sales.'],
        targets: [{ label: 'Cause of the decision', answer: [0, 2] }, { label: 'Effect of the decision', answer: [1, 3] }],
        explain: 'The bridge closing led to the loss of customers, and both pushed Rosa to start delivering, so they are **causes**. The growth in delivery orders and the new driver came *after* the decision, so they are **effects**. The phrase "To survive" signals the reason for the decision.'
      },
      {
        type: 'mc', stimulus: P_GALVESTON, skill: sSeqOrder, followUp: true,
        hint: 'Track the dates in paragraphs 2 and 3: 1901, 1902, 1904.',
        stem: 'Which step in Galveston\'s recovery happened **earliest**?',
        choices: [
          'Raising homes and shops on jacks',
          'Switching to a five-member city commission',
          'Finishing the first three-mile section of seawall',
          'Testing the new seawall during the 1915 hurricane'
        ],
        answer: 1,
        coach: ['Raising the ground started after the first seawall section was finished in 1904.', null, 'The first seawall section was begun in 1902 and finished in 1904—check paragraph 3 for 1901.', '1915 came eleven years after the seawall section was finished.'],
        explain: 'Paragraph 3 notes that **in 1901, even before work on the seawall began**, Galveston switched to the five-member commission.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sSeqOrder,
        stimulus: 'The town library reopened its main reading room in August after a six-month remodel. Before closing for construction in February, librarians packed every book into labeled crates. Once the new carpet was laid in July, volunteers spent three weeks reshelving the collection.',
        hint: 'Match each event to its month: February, July, August.',
        stem: 'Which event happened **second** in time?',
        choices: [
          'Librarians packed books into labeled crates.',
          'The main reading room reopened.',
          'Volunteers reshelved the collection after new carpet was laid.',
          'The remodel was announced in August.'
        ],
        answer: 2,
        coach: ['Packing the books happened in February before closing—what came next?', 'Reopening happened in August, which is last.', null, 'August was when the reading room reopened, not when the remodel began.'],
        explain: 'Order by month: **February** (packed crates) → **July** (carpet laid and books reshelved) → **August** (reopened).'
      },
      {
        type: 'mc', skill: sSeqOrder,
        stimulus: 'By the time paramedics arrived at 9:18 a.m., Coach Ortiz had already applied an ice pack to the runner\'s ankle. Earlier, at 9:05 a.m., a teammate had called the training room when the runner tripped near the track.',
        hint: 'Use the exact clock times and "Earlier" to line up the three events.',
        stem: 'Which event happened **first**?',
        choices: [
          'Paramedics arrived at 9:18 a.m.',
          'Coach Ortiz applied an ice pack.',
          'A teammate called the training room after the runner tripped.',
          'Coach Ortiz drove to the hospital at 9:20 a.m.'
        ],
        answer: 2,
        coach: ['9:18 a.m. is the latest time mentioned.', 'Applying the ice pack happened before 9:18 a.m., after the teammate called at 9:05 a.m.', null, 'Nothing in the passage mentions driving to the hospital.'],
        explain: 'The runner tripping and the teammate calling at **9:05 a.m.** came first, followed by the ice pack and then paramedics arriving at **9:18 a.m.**'
      },
      {
        type: 'mc', skill: sSeqCause,
        stimulus: 'Because the city replaced older streetlights with bright LED fixtures along Maple Avenue, evening foot traffic increased and shopkeepers reported fewer broken windows.',
        hint: 'Look for what happened *because* of the new LED streetlights.',
        stem: 'According to the sentence, what was an **effect** of installing the LED streetlights?',
        choices: [
          'Maple Avenue shops stayed open later.',
          'Evening foot traffic increased.',
          'Older streetlights cost more to manufacture.',
          'The city raised taxes on shopkeepers.'
        ],
        answer: 1,
        coach: ['Shop hours are not mentioned in the sentence.', null, 'Manufacturing costs are never discussed.', 'Taxes are not mentioned in the sentence.'],
        explain: 'The sentence directly links the LED fixtures ("Because...") to two effects: **more evening foot traffic** and fewer broken windows.'
      },
      {
        type: 'mc', skill: sSeqCause,
        stimulus: 'After a new bridge cut commute times across the river by twenty minutes, housing prices in Westside rose sharply as more workers moved into the neighborhood.',
        hint: 'Follow the chain: bridge → faster commute → more workers moving in → higher prices.',
        stem: 'Why did housing prices in Westside rise, according to the passage?',
        choices: [
          'Westside banned new apartment construction.',
          'A new bridge shortened commutes, drawing more workers to move there.',
          'Workers in Westside received higher wages that year.',
          'The bridge required a high toll for commuters.'
        ],
        answer: 1,
        coach: ['Building bans are not mentioned.', null, 'Wages are not mentioned in the sentence.', 'Tolls are never mentioned—only shorter commute times.'],
        explain: 'Shorter commute times from the new bridge led **more workers to move to Westside**, which drove housing prices up.'
      },
      {
        type: 'mc', skill: sSeqCompare,
        stimulus: 'Both the Oak Street Clinic and the Harbor Clinic offer evening walk-in visits until 7:00 p.m. However, Oak Street accepts walk-ins on Saturdays, whereas Harbor Clinic is open Monday through Friday only and requires an appointment for lab work.',
        hint: 'Check what the signal words "Both" and "However/whereas" point to.',
        stem: 'How do the two clinics **differ**?',
        choices: [
          'Only Harbor Clinic offers evening walk-in visits until 7:00 p.m.',
          'Only Oak Street Clinic accepts walk-ins on Saturdays.',
          'Neither clinic performs lab work.',
          'Both clinics are closed on Fridays.'
        ],
        answer: 1,
        coach: ['"Both" clinics offer evening walk-in visits until 7:00 p.m.', null, 'Harbor Clinic performs lab work by appointment.', 'Harbor Clinic is open Monday through Friday.'],
        explain: 'Both clinics offer evening walk-ins until 7:00 p.m., but **only Oak Street Clinic is open to walk-ins on Saturdays**.'
      },
      {
        type: 'mc', skill: sSeqCompare,
        stimulus: 'Online banking statements are free and arrive the same day the billing cycle closes, while paper statements cost $2 per month and take five to seven days by mail. Both formats show the exact same transaction list and ending balance.',
        hint: 'Look at the second sentence for what the two formats share.',
        stem: 'Which statement describes a **similarity** between online and paper statements?',
        choices: [
          'Both cost $2 per month.',
          'Both arrive in five to seven days.',
          'Both list the same transactions and ending balance.',
          'Both are delivered by mail.'
        ],
        answer: 2,
        coach: ['Only paper statements charge $2 per month.', 'Online statements arrive the same day.', null, 'Online statements are not delivered by mail.'],
        explain: 'The final sentence explicitly states the similarity: **both formats show the exact same transaction list and ending balance**.'
      }
    ]
  });
})();
