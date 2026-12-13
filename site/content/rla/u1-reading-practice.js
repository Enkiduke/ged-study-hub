/* Extra practice · Language Arts Unit 1. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u1-reading.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------- Lesson 1: Main Idea and Supporting Details ---------- */
  P('r-main-idea', [
    {
      type: 'mc',
      skill: 'Identify the central claim',
      stimulus: `Pinecrest Hardware started offering free Saturday workshops last year. At first, the owner hoped only to sell more paint and tile. The classes have done much more than that. Customers who once called a plumber for a dripping faucet now fix it themselves after the plumbing class. Several renters say the wall-patching lesson saved them part of their security deposits. A retired electrician who took the first class now volunteers to teach the lighting workshop each month.`,
      stem: 'Which statement best expresses the main idea of the paragraph?',
      choices: [
        'Pinecrest Hardware sells paint, tile and plumbing supplies.',
        'Renters often lose part of their security deposits because of damaged walls.',
        'The free workshops have helped people in ways that go beyond the store\'s sales.',
        'Homeowners should learn to make every repair themselves instead of hiring help.'
      ],
      answer: 2,
      hint: 'Look for the sentence that the faucet, wall and volunteer examples all support.',
      why: [
        'This names the store\'s products, which is only background for the paragraph\'s point.',
        'This is one narrow detail, stretched into a claim the paragraph does not make.',
        'Correct: the faucet repairs, saved deposits and new volunteer all show benefits beyond sales.',
        'This goes too far. The paragraph never says people should do every repair themselves.'
      ],
      explain: 'The key sentence is "The classes have done much more than that." Every example that follows shows a benefit other than selling paint and tile: people fix faucets, renters save deposit money and a former student now teaches. The choice that covers all of them is the main idea.'
    },
    {
      type: 'mc',
      skill: 'Find a stated detail',
      stimulus: `**Riverside Public Pool: Summer Rules**

- The pool is open daily from 10:00 a.m. to 7:00 p.m.
- Children under 10 must have an adult with them in the water.
- The deep end closes 30 minutes before the pool closes.
- Lap lanes are reserved for adults from 10:00 to 11:00 a.m.
- Swim lessons meet Monday through Thursday at 9:00 a.m. before public hours.`,
      stem: 'According to the notice, when does the deep end close each day?',
      choices: ['At 6:30 p.m.', 'At 7:00 p.m.', 'At 11:00 a.m.', 'At 9:30 p.m.'],
      answer: 0,
      hint: 'Find the closing time first, then apply the deep-end rule.',
      why: [
        'Correct: the pool closes at 7:00 p.m., and the deep end closes 30 minutes earlier.',
        'This is when the whole pool closes, not the deep end.',
        'This is when adult lap lanes end, a different rule.',
        'This adds 30 minutes to a time instead of subtracting from the closing time.'
      ],
      explain: 'The notice gives two details you must combine: the pool closes at **7:00 p.m.**, and the deep end closes **30 minutes before** that. 7:00 minus 30 minutes is **6:30 p.m.**'
    },
    {
      type: 'multi',
      skill: 'Choose supporting evidence',
      stimulus: `Riverbend Medical Billing began letting its staff work from home two days a week last spring. Six months later, managers say the change has helped both employees and the company. Sick days fell by about one-fifth compared with the same months the year before. Two experienced billing coders who had planned to leave for other jobs decided to stay. Employees use a company laptop at home, and every team meets by video on Monday mornings. The office is on the third floor of the Commerce Building downtown.`,
      stem: 'Which **two** details best support the claim that the change has helped the company? Select all that apply.',
      choices: [
        'The office is on the third floor of the Commerce Building.',
        'Sick days fell by about one-fifth compared with the year before.',
        'Employees use a company laptop when they work at home.',
        'Two experienced coders who had planned to leave decided to stay.',
        'Every team meets by video on Monday mornings.'
      ],
      answer: [1, 3],
      hint: 'Ask of each detail: does it show a good result, or does it only describe how the plan works?',
      why: [
        'The office location is background. It shows no result of the change.',
        'Correct: fewer sick days is a measurable benefit after the change.',
        'This explains how home work is set up, not whether it helped.',
        'Correct: keeping experienced workers is a clear benefit to the company.',
        'This describes a routine, not a result.'
      ],
      explain: 'Supporting evidence must **prove** the claim. Fewer sick days and keeping two experienced coders are results that show the change helped. The laptop and video-meeting details explain how the plan works, and the office location is only setting.'
    },
    {
      type: 'drag',
      skill: 'Choose supporting evidence',
      stem: 'These sentences come from one paragraph about renters insurance. Drag each sentence to show whether it is the **main idea** or a **supporting detail**.',
      items: [
        'A policy can pay to replace belongings stolen in a break-in.',
        'For many tenants, renters insurance is an affordable way to protect against costly losses.',
        'Many policies cost about as much each month as a couple of fast-food meals.',
        'Some policies pay for a hotel stay if a fire makes the apartment unsafe to live in.'
      ],
      targets: [{ label: 'Main idea', answer: [1] }, { label: 'Supporting detail', answer: [0, 2, 3] }],
      hint: 'Which sentence is broad enough that the other three could be examples of it?',
      explain: 'The second sentence makes the general claim: renters insurance is **affordable** and **protects against costly losses**. The low monthly cost supports "affordable," and the theft and hotel examples support "protects against costly losses."'
    },
    {
      type: 'mc',
      skill: 'Identify the central claim',
      stimulus: `Rosa sets her alarm for 5:00 a.m. so she can work on fractions before her children wake up. On her lunch break at the nursing home, she reads practice passages in her car. After the kids are asleep, she watches one more lesson video, even when her eyes are heavy. Taped to the bathroom mirror is a sticky note with a date in June circled in red: her test day.`,
      stem: 'Which main idea is **suggested** by the paragraph?',
      choices: [
        'Rosa works long hours caring for patients at a nursing home.',
        'Rosa is not getting enough sleep, so her studying is probably not working.',
        'Rosa has more trouble with fractions than with any other subject.',
        'Rosa is determined to be ready for her test despite a busy life.'
      ],
      answer: 3,
      hint: 'The writer never states the point. What do all of Rosa\'s actions have in common?',
      why: [
        'The nursing home is one detail about where she spends lunch, not the point.',
        'This is a judgment the paragraph does not support. Nothing says her studying fails.',
        'Fractions are mentioned once. The paragraph does not compare subjects.',
        'Correct: studying at dawn, at lunch and late at night all point to her determination.'
      ],
      explain: 'When the main idea is implied, add up the details. Rosa studies before work, during lunch and after the children are in bed, and she keeps her test date in sight. Together these show she is **determined to prepare** while juggling work and family.'
    },
    {
      type: 'mc',
      skill: 'Find a stated detail',
      stimulus: `**To:** All Staff
**From:** Human Resources
**Subject:** Tuition help program

Applications for the tuition help program will be accepted from March 1 through March 15. Full-time employees who have worked here for at least six months may apply. The program pays up to $1,500 per year for classes at accredited schools, including GED preparation classes and test fees. Receipts must be turned in within 30 days after a class ends.`,
      stem: 'According to the memo, who may apply for the program?',
      choices: [
        'Any employee who works at least six months out of each year',
        'Full-time employees who have worked at the company for at least six months',
        'Part-time and full-time employees enrolled at accredited schools',
        'Employees who turn in their class receipts by March 15'
      ],
      answer: 1,
      hint: 'Find the sentence that begins with who may apply and match both conditions.',
      why: [
        'This twists "worked here for at least six months" into a seasonal schedule and drops "full-time."',
        'Correct: the memo names two conditions, full-time status and six months of service.',
        'The memo says full-time only, and accredited schools describe the classes, not who may apply.',
        'March 15 is the application deadline. Receipts are due 30 days after a class ends.'
      ],
      explain: 'The memo states: "Full-time employees who have worked here for at least six months may apply." Both conditions matter. Wrong answers either drop a condition, add part-time workers or mix up the application deadline with the receipt rule.'
    },
    {
      type: 'dropdown',
      skill: 'Identify the central claim',
      stimulus: `Last fall, Lakeside Middle School moved breakfast from the cafeteria into homerooms. Before the change, students had to arrive 20 minutes early to eat, and only about one in four did. Now breakfast is delivered to each room in insulated bags and eaten during the first ten minutes of class. Nearly 80 percent of students eat breakfast, and the school nurse reports fewer visits from students with stomachaches or headaches before lunch.`,
      stem: 'Complete the sentences about the paragraph.\n\nThe main idea is that [[0]]. The detail that gives the strongest support for this idea is that [[1]].',
      blanks: [
        { options: ['moving breakfast into classrooms has helped more students eat and feel well', 'the cafeteria at Lakeside Middle School is too small for all students', 'breakfast is delivered to homerooms in insulated bags'], answer: 0 },
        { options: ['students eat during the first ten minutes of class', 'nearly 80 percent of students now eat breakfast', 'breakfast used to be served in the cafeteria'], answer: 1 }
      ],
      hint: 'For the second blank, pick the detail that shows a result, not one that describes how the change works.',
      explain: 'The paragraph is about the **effect** of the change: more students eat and fewer feel sick. The bags and the ten-minute time describe how the plan works, and the cafeteria detail is background. The jump from one in four students to **nearly 80 percent** is the strongest proof. The paragraph never says the cafeteria is too small.'
    },
    {
      type: 'mc',
      skill: 'Choose supporting evidence',
      stimulus: `To the Editor:

The city council plans to close the Elm Street branch library on Sundays to save money. This would be a mistake. Sunday is the only day many working parents can bring their children to the library. Last year, Sunday visits made up nearly a quarter of the branch's total visits, even though the branch is open only four hours that day. The building's roof was replaced in 2019. The council should look for savings somewhere else.

—J. Alvarez`,
      stem: 'Which detail from the letter best supports the writer\'s claim that closing the branch on Sundays would be a mistake?',
      choices: [
        'The city council wants to save money.',
        'The building\'s roof was replaced in 2019.',
        'Sunday visits made up nearly a quarter of all visits, though Sunday hours are short.',
        'The council should look for savings somewhere else.'
      ],
      answer: 2,
      hint: 'Evidence is a fact that makes the claim more convincing. Which choice is a fact that proves Sundays matter?',
      why: [
        'This is the council\'s reason for closing, so it supports the other side.',
        'The roof is unrelated to whether Sunday hours are needed.',
        'Correct: heavy use in only four hours is evidence that Sunday matters to patrons.',
        'This is the writer\'s recommendation, a restatement of the opinion rather than evidence for it.'
      ],
      explain: 'The writer\'s claim is that Sunday hours are important. The best evidence is the fact that Sunday brings in **nearly a quarter** of visits in just **four hours**. Choice D repeats the writer\'s opinion. It does not prove it.'
    }
  ]);

  /* ---------- Lesson 2: Summarizing and Restating ---------- */
  P('r-summary', [
    {
      type: 'mc',
      skill: 'Summarize a passage',
      stimulus: `Beginning October 1, Marion County residents can sign up to receive text messages about road closures, snow emergencies and boil-water notices. The service is free, though standard message rates from a phone company may apply. Residents can choose which alerts they want and can cancel at any time by texting STOP. County officials say the texts will replace the automated phone calls that many residents complained came too late or in the middle of the night.`,
      stem: 'Which is the best summary of the notice?',
      choices: [
        'Marion County residents can cancel county alerts at any time by texting the word STOP.',
        'Starting October 1, Marion County will offer free text alerts that residents can customize, replacing automated calls that many found unhelpful.',
        'The county\'s new text alerts are a far better idea than the annoying phone calls residents used to get.',
        'Starting October 1, all Marion County residents must sign up for every type of county text alert.'
      ],
      answer: 1,
      hint: 'A summary covers what is changing, when, and why, without your opinion.',
      why: [
        'This is one minor detail, not the whole notice.',
        'Correct: it gives the what, when, key features and reason in neutral words.',
        'This adds the writer\'s opinion ("far better," "annoying"), which a summary leaves out.',
        'This is inaccurate. Signing up is optional, and residents choose which alerts they want.'
      ],
      explain: 'A good summary is short, complete and neutral. B includes the start date, the free and customizable service, and the reason (replacing unpopular calls). A is too narrow, C adds opinion, and D changes "can sign up" and "choose which alerts" into requirements.'
    },
    {
      type: 'mc',
      skill: 'Restate a sentence accurately',
      stimulus: 'Original sentence: "Employees may carry over up to five unused vacation days into the next year, but any days beyond five will be lost on December 31."',
      stem: 'Which sentence restates the original **without changing its meaning**?',
      choices: [
        'Employees must use at least five vacation days before December 31.',
        'Employees lose all unused vacation days on December 31 unless they ask to keep five.',
        'Employees can carry over unused days, and five extra days are added on December 31.',
        'Workers can save as many as five unused vacation days for next year, and any extra days expire at year\'s end.'
      ],
      answer: 3,
      hint: 'Check two things: how many days can be kept, and what happens to the rest.',
      why: [
        'The original sets a limit on saving days, not a minimum you must use.',
        'The original keeps five days automatically. Nothing says employees must ask.',
        'Nothing is added. The original limits how many days carry over.',
        'Correct: "as many as five" matches "up to five," and "expire at year\'s end" matches "lost on December 31."'
      ],
      explain: 'The sentence has two parts: a limit (**up to five** days carry over) and a consequence (days beyond five are **lost on December 31**). Only D keeps both parts. The others add a requirement, a condition or a bonus that the original never mentions.'
    },
    {
      type: 'multi',
      skill: 'Summarize a passage',
      stimulus: `Harlan Steel's new apprenticeship program pays trainees $17 an hour while they learn to run and repair the plant's machines. Trainees spend three days a week on the factory floor with an experienced mentor and two days in classes at Tri-County Technical College. After two years, graduates earn a state certificate and a guaranteed job at the plant. The first group of twelve trainees began in January. The college's classroom building, which the trainees use, was built in 1978.`,
      stem: 'Which **two** ideas belong in a summary of the paragraph? Select all that apply.',
      choices: [
        'Trainees are paid while they combine work on the factory floor with college classes.',
        'The college classroom building was built in 1978.',
        'Graduates earn a state certificate and a guaranteed job at the plant.',
        'This program is the best way for young people to start a career in manufacturing.'
      ],
      answer: [0, 2],
      hint: 'Keep the ideas a reader needs to understand the program. Drop trivia and opinions.',
      why: [
        'Correct: this captures how the program works, the central idea.',
        'The building\'s age is a minor detail that does not help explain the program.',
        'Correct: the outcome of the program is a key idea.',
        'This is an opinion. The paragraph never ranks the program against other paths.'
      ],
      explain: 'A summary keeps the **main points**: what the program is (paid training that mixes floor work and classes) and what it leads to (a certificate and a job). The year the building opened is trivia, and calling it "the best way" is an opinion the writer never states.'
    },
    {
      type: 'dropdown',
      skill: 'Restate a sentence accurately',
      stimulus: 'Original sentence: "Unless the forecast calls for lightning, the outdoor job fair will go on as planned, rain or shine."',
      stem: 'Complete the restatement so that it keeps the original meaning.\n\nIf the forecast calls only for rain, the job fair [[0]]. If the forecast calls for lightning, the job fair [[1]].',
      blanks: [
        { options: ['will be canceled', 'will still take place as planned', 'will move indoors'], answer: 1 },
        { options: ['will still take place as planned', 'will not go on as planned', 'will be moved to the following week'], answer: 1 }
      ],
      hint: '"Unless" names the one condition that changes the plan. "Rain or shine" covers everything else.',
      explain: '"Rain or shine" means rain alone does not stop the fair, so it **will still take place as planned**. "Unless the forecast calls for lightning" means lightning is the exception, so the fair **will not go on as planned**. The sentence does not say whether it would move indoors or to a new date, so those choices add information.'
    },
    {
      type: 'mc',
      skill: 'Summarize a passage',
      stimulus: `Theo had driven a delivery truck for nine years when his company announced it would switch to electric vans. He worried that he was too old to learn a new system. At the first training session, he struggled with the touch-screen dashboard and nearly walked out. A younger driver, Aisha, sat with him at lunch and showed him a few shortcuts. By the end of the month, Theo was the one answering questions from new drivers.`,
      stem: 'Which is the best summary of the passage?',
      choices: [
        'A veteran driver who doubted he could adapt to electric vans got help from a coworker and became confident enough to help others.',
        'At his first training session, Theo struggled with the touch-screen dashboard of an electric van.',
        'Electric delivery vans are much harder to drive than the trucks that older drivers are used to.',
        'After training, Aisha was promoted and became the supervisor of Theo and the new drivers.'
      ],
      answer: 0,
      hint: 'A summary of a story covers the beginning, the turning point and the end.',
      why: [
        'Correct: it covers Theo\'s worry, the help he got and how things turned out.',
        'This describes only one moment, not the whole passage.',
        'This is a generalization the passage never makes.',
        'This is inaccurate. Aisha is never promoted.'
      ],
      explain: 'The passage follows a change: Theo **doubts** himself, **gets help** from Aisha and **ends up helping others**. A includes all three. B is one detail, C is an outside generalization and D invents an event.'
    },
    {
      type: 'mc',
      skill: 'Restate a sentence accurately',
      stimulus: 'Original sentence: "Although the clinic\'s new hours start earlier, the pharmacy counter will keep its usual 9:00 a.m. opening time."',
      stem: 'Which sentence restates the original **without changing its meaning**?',
      choices: [
        'Both the clinic and its pharmacy counter will open earlier than 9:00 a.m.',
        'The pharmacy counter will now open earlier than the clinic does.',
        'The clinic will open earlier than before, but the pharmacy still opens at 9:00 a.m.',
        'The clinic will open at 9:00 a.m. so that it matches the pharmacy\'s hours.'
      ],
      answer: 2,
      hint: '"Although" sets up a contrast. Which part changes, and which stays the same?',
      why: [
        'This ignores the contrast. The pharmacy keeps its old time.',
        'This reverses the two places. The clinic is the one opening earlier.',
        'Correct: the clinic changes and the pharmacy stays at 9:00 a.m.',
        'This adds a reason and a time for the clinic that the original never gives.'
      ],
      explain: 'The original contrasts two things: the clinic\'s hours **start earlier**, but the pharmacy **keeps** its 9:00 a.m. opening. C keeps both parts and the contrast. A and B blur or reverse who changes, and D invents a reason.'
    },
    {
      type: 'drag',
      skill: 'Summarize a passage',
      stimulus: `Each year from February through April, volunteers at the Eastside Community Center help residents file their tax returns for free. The service is open to households earning less than $60,000 a year. Last year, volunteers filed about 1,100 returns and helped families claim roughly $1.3 million in refunds and credits. Every volunteer must pass a certification test before helping clients. Coffee and snacks are provided for volunteers during long Saturday shifts. "It's the most rewarding work I do all year," said one volunteer.`,
      stem: 'Drag each idea to show whether it **belongs in a summary** of the paragraph or should be **left out**.',
      items: [
        'Volunteers prepare free tax returns for residents from February through April.',
        'The service is for households earning less than $60,000 a year.',
        'Coffee and snacks are provided during Saturday shifts.',
        'One volunteer calls it the most rewarding work of the year.',
        'Last year the program helped families claim about $1.3 million.'
      ],
      targets: [{ label: 'Belongs in a summary', answer: [0, 1, 4] }, { label: 'Leave out', answer: [2, 3] }],
      hint: 'Ask whether a reader would misunderstand the program without that idea.',
      explain: 'A summary needs **what** the program does, **who** it serves and **what it achieved**. The snacks are a minor detail, and the volunteer\'s quote is one person\'s feeling, so both are left out.'
    },
    {
      type: 'mc',
      skill: 'Restate a sentence accurately',
      stimulus: 'Original sentence: "New hires will not receive a parking permit until they have completed the online safety course."',
      stem: 'Which sentence restates the original **without changing its meaning**?',
      choices: [
        'New hires who already have a parking permit do not need to take the safety course.',
        'New hires must finish the online safety course before they can get a parking permit.',
        'New hires must get a parking permit before they are allowed to take the safety course.',
        'New hires may take the safety course either online or at the parking office.'
      ],
      answer: 1,
      hint: '"Not ... until" tells you which step must come first.',
      why: [
        'This adds an exception the original never mentions.',
        'Correct: the course comes first, and the permit comes after.',
        'This reverses the order of the two steps.',
        'The original names only an online course and says nothing about a parking office.'
      ],
      explain: '"Will not receive a permit **until** they have completed the course" means the course is required **first**. B keeps that order. C flips it, and A and D add information that is not in the original.'
    }
  ]);

  /* ---------- Lesson 3: Making Inferences and Drawing Conclusions ---------- */
  P('r-inference', [
    {
      type: 'mc',
      skill: 'Make a supported inference',
      stimulus: `Janelle set two cups of coffee on the counter of Pruitt Auto Repair and slid one toward the owner. "You were right about the brakes," she said. "I should have listened to you in March." Mr. Pruitt glanced out the window at the tow truck in the lot, its hook still lowered, and reached for an order form.`,
      stem: 'Which inference is best supported by the passage?',
      choices: [
        'Janelle is a mechanic who works beside Mr. Pruitt at the shop every day.',
        'Mr. Pruitt is angry with Janelle and does not want to fix her car.',
        'Janelle has decided to sell her car and buy a newer one instead.',
        'Mr. Pruitt had warned Janelle about her brakes, and her car was later towed in.'
      ],
      answer: 3,
      hint: 'What does "I should have listened" tell you, and why might a tow truck be in the lot?',
      why: [
        'Nothing shows she works there. She is apologizing like a customer.',
        'He reaches for an order form, which suggests he will do the repair.',
        'Nothing in the passage mentions selling or buying a car.',
        'Correct: "you were right" and "should have listened in March" point to an earlier warning, and the tow truck suggests a breakdown.'
      ],
      explain: 'Combine the clues: Janelle admits Mr. Pruitt "was right about the brakes" and that she "should have listened" months ago. A tow truck has just been used. The supported inference is that she ignored his warning and her car had to be towed in.'
    },
    {
      type: 'mc',
      skill: 'Distinguish supported conclusions from guesses',
      stimulus: `**Notice to All Employees**

Effective immediately, all employees must badge in at the side entrance on Grant Street. The front lobby doors will stay locked until 9:00 a.m. Visitors who arrive before 9:00 a.m. should call the main desk at extension 200, and someone will meet them at the side door.`,
      stem: 'Which conclusion is best supported by the notice?',
      choices: [
        'An employee who arrives at 8:00 a.m. will not be able to enter through the front lobby.',
        'The company had a break-in through the front lobby last month.',
        'Visitors are no longer welcome at the building before noon.',
        'No one works at the main desk until 9:00 a.m.'
      ],
      answer: 0,
      hint: 'Pick the conclusion that follows directly from what the notice says, with no extra story added.',
      why: [
        'Correct: the lobby doors are locked until 9:00 a.m., so 8:00 a.m. arrivals must use the side entrance.',
        'This is a guess about the reason. The notice gives no reason at all.',
        'Visitors are still met at the side door, and nothing mentions noon.',
        'Early visitors are told to call the main desk, so someone is there before 9:00 a.m.'
      ],
      explain: 'A supported conclusion follows from the stated facts. The lobby is locked **until 9:00 a.m.** and employees must use the side entrance, so an 8:00 a.m. arrival cannot use the front. The break-in is an invented reason, and D is contradicted by the instruction to call the desk early.'
    },
    {
      type: 'mc',
      skill: 'Apply passage ideas to new situations',
      stimulus: `**Lakeline Electronics Return Policy**

- Unopened items may be returned within 30 days of purchase for a full refund.
- Opened items may be returned within 15 days of purchase for store credit only.
- Items damaged by the customer cannot be returned.`,
      stem: 'A customer opened and used a pair of headphones. On day 20 after buying them, he brings them back undamaged. Based on the policy, what will most likely happen?',
      choices: [
        'He will get a full refund, because 20 days is within 30 days.',
        'He will get store credit, because opened items earn store credit.',
        'He cannot return them, because opened items must come back within 15 days.',
        'He will get a full refund, because the headphones are not damaged.'
      ],
      answer: 2,
      hint: 'First decide which rule applies to opened items. Then check the time limit for that rule.',
      why: [
        'The 30-day limit applies only to unopened items.',
        'Store credit is only for opened items returned within 15 days, and 20 days is too late.',
        'Correct: opened items have a 15-day limit, and day 20 is past it.',
        'Being undamaged does not override the time limit for opened items.'
      ],
      explain: 'The headphones were **opened**, so the second rule applies: returns within **15 days** for store credit. Day 20 is past that limit, so the return will most likely be refused. Choices A and D apply the wrong rule, and B ignores the time limit.'
    },
    {
      type: 'dropdown',
      skill: 'Apply passage ideas to new situations',
      stimulus: `**Oak Hill Community Garden: Plot Rules**

1. Gardeners who planted and harvested a plot last season may keep the same plot this season.
2. All remaining plots are given out by lottery in March.
3. A plot left unweeded for three weeks in a row will be given to the next person on the waiting list.`,
      stem: 'Apply the rules to each situation.\n\nMai planted and harvested her plot last season, so this season she [[0]]. Luis has never had a plot, so he [[1]]. If Mai leaves her plot unweeded for a month in July, the plot [[2]].',
      blanks: [
        { options: ['can keep the same plot', 'must enter the March lottery', 'goes to the waiting list'], answer: 0 },
        { options: ['can keep the same plot', 'must enter the March lottery', 'will get the first open plot'], answer: 1 },
        { options: ['will stay hers for the season', 'will be given to the next person on the waiting list', 'will be put into next year\'s lottery'], answer: 1 }
      ],
      hint: 'Match each person to the rule that fits. A month is longer than three weeks.',
      explain: 'Rule 1 covers Mai: she harvested last season, so she **keeps her plot**. Luis is new, so Rule 2 applies and he **enters the lottery**. A month unweeded is longer than three weeks, so Rule 3 applies and the plot **goes to the next person on the waiting list**.'
    },
    {
      type: 'mc',
      skill: 'Tell valid generalizations from faulty ones',
      stimulus: `**Survey Results: Meal Breaks**

St. Anne's Hospital asked 60 night-shift nurses about meal breaks. Forty-one said they often skip their break when the unit is short-staffed. Twelve said they always take a full break. Seven did not answer the question.`,
      stem: 'Which generalization is **valid** based on the survey?',
      choices: [
        'All nurses skip their meal breaks when a hospital is busy.',
        'Most of the night-shift nurses surveyed often skip breaks when the unit is short-staffed.',
        'Nurses at every hospital in the country work through their meal breaks.',
        'Night-shift nurses at St. Anne\'s do not care about taking meal breaks.'
      ],
      answer: 1,
      hint: 'Check the numbers. Then look for the choice that stays within the group that was surveyed.',
      why: [
        '"All" is too strong. Twelve nurses said they always take a full break.',
        'Correct: 41 of 60 is more than half, and the statement stays within the group surveyed.',
        'The survey covers one hospital, not every hospital in the country.',
        'Skipping breaks when short-staffed does not show the nurses do not care.'
      ],
      explain: 'Forty-one out of 60 is about 68 percent, so "most" is accurate. B also limits the claim to the **nurses surveyed**. A uses "all" despite the 12 exceptions, C stretches one hospital to the whole country and D guesses at feelings the survey never measured.'
    },
    {
      type: 'multi',
      skill: 'Tell valid generalizations from faulty ones',
      stimulus: `**Fairview Library Laptop Lending: School-Year Report**

During the school year, 300 laptops were checked out. Adults looking for work or taking job training borrowed 210 of them, and students borrowed 90. Laptops were returned late 12 times.`,
      stem: 'Which **two** generalizations are valid based on the report? Select all that apply.',
      choices: [
        'Most laptop checkouts at Fairview were for adults seeking work or job training.',
        'Students never borrow laptops from public libraries.',
        'Every laptop borrower at Fairview Library is unemployed.',
        'Late returns were uncommon during the school year in the report.',
        'Libraries everywhere should stop lending laptops to students.'
      ],
      answer: [0, 3],
      hint: 'Work out the fractions: 210 out of 300, and 12 out of 300.',
      why: [
        'Correct: 210 of 300 is 70 percent, which is most.',
        'Students borrowed 90 laptops, so "never" is false.',
        'Some borrowers were students, and job training does not mean unemployed.',
        'Correct: 12 late returns out of 300 is only 4 percent.',
        'This is an opinion about all libraries that the data cannot support.'
      ],
      explain: 'A valid generalization fits the data and does not stretch beyond it. **210 ÷ 300 = 70 percent**, so most checkouts were job-related. **12 ÷ 300 = 4 percent**, so late returns were uncommon. The other choices use absolute words ("never," "every") or jump to a recommendation for all libraries.'
    },
    {
      type: 'mc',
      skill: 'Distinguish supported conclusions from guesses',
      stimulus: `During his first week as store manager, Mr. Okafor spent time at the registers, in the stockroom and on the loading dock. He asked each employee what slowed down their work and wrote the answers in a small notebook. The next Monday, a new pallet jack replaced the broken one, and the break schedule was posted a week in advance instead of the night before.`,
      stem: 'Which conclusion is best supported by the passage?',
      choices: [
        'Mr. Okafor once worked as a cashier and a stock clerk himself.',
        'The previous manager was fired for ignoring the employees.',
        'Employees did not trust Mr. Okafor during his first week.',
        'Mr. Okafor used what employees told him to make changes.'
      ],
      answer: 3,
      hint: 'Connect what he did in week one to what happened the next Monday.',
      why: [
        'Visiting the registers does not show he once worked there.',
        'The passage says nothing about the previous manager.',
        'Nothing describes how employees felt about him.',
        'Correct: he asked about problems, took notes, and then fixed a broken tool and a scheduling issue.'
      ],
      explain: 'The passage gives a clear chain: Mr. Okafor **asked** what slowed people down, **wrote down** the answers and, days later, **fixed** a broken pallet jack and the late break schedule. The other choices invent a past, a firing or feelings that the text never mentions.'
    },
    {
      type: 'mc',
      skill: 'Make a supported inference',
      stimulus: `Grandpa Luis held the letter at arm's length, then pulled it close to his face, then stretched his arm out again. He squinted, sighed and finally handed it to his granddaughter. "You read it to me, mija. The print on these things gets smaller every year."`,
      stem: 'What can you infer about Grandpa Luis?',
      choices: [
        'He is having trouble seeing the small print.',
        'He does not know how to read in English.',
        'He is afraid the letter contains bad news.',
        'He is angry with the person who sent the letter.'
      ],
      answer: 0,
      hint: 'Look at what he does with the letter and what he says about the print.',
      why: [
        'Correct: moving the letter back and forth, squinting and blaming the print size point to trouble seeing.',
        'This is a guess. He says the print is small, not that he cannot read the language.',
        'Nothing in the passage hints at what the letter says.',
        'His sigh shows frustration with the print, not anger at a person.'
      ],
      explain: 'All the clues are about **eyesight**: he keeps changing the distance, squints and says the print "gets smaller every year." The inference that fits every clue is that he has trouble seeing small print. The other choices go beyond the evidence.'
    }
  ]);

  /* ---------- Lesson 4: Word Meaning from Context ---------- */
  P('r-vocab', [
    {
      type: 'mc',
      skill: 'Use context clues',
      stimulus: 'The building manager warned tenants that the boiler repair would be **protracted**. Parts had to be ordered from overseas, and the work could stretch well into February.',
      stem: 'As used in the passage, what does **protracted** most likely mean?',
      choices: ['very expensive', 'lasting a long time', 'dangerous to be near', 'finished quickly'],
      answer: 1,
      hint: 'What does "stretch well into February" tell you about the repair?',
      why: [
        'Cost is never mentioned. The clues are about time.',
        'Correct: parts from overseas and work that stretches for weeks point to a long repair.',
        'Nothing in the passage suggests danger.',
        'This is the opposite of what the clues describe.'
      ],
      explain: 'The second sentence explains the word: parts must come from overseas, and the work could "**stretch well into February**." Both clues describe a long delay, so **protracted** means drawn out or lasting a long time.'
    },
    {
      type: 'mc',
      skill: 'Choose the right meaning in context',
      stimulus: 'Sentence: "During the staff meeting, the director said she would **table** the proposal until next month\'s budget numbers came in."',
      stem: 'Which meaning of **table** is used in the sentence?',
      choices: [
        'to place something on a piece of furniture',
        'to approve something right away',
        'to arrange information in rows and columns',
        'to set something aside to discuss later'
      ],
      answer: 3,
      hint: 'The phrase "until next month" tells you what happens to the proposal for now.',
      why: [
        'This is the furniture meaning, which does not fit a proposal in a meeting.',
        '"Until next month" shows the decision is delayed, not made right away.',
        'This is a meaning related to data tables, not to meetings.',
        'Correct: waiting "until next month\'s budget numbers came in" means postponing the discussion.'
      ],
      explain: '**Table** has several meanings. In a meeting, to table a proposal means to **put off discussing it**. The clue "until next month\'s budget numbers came in" shows the proposal is being set aside for later.'
    },
    {
      type: 'fill',
      skill: 'Use context clues',
      stimulus: 'Some job seekers feel that a gap in their work history is a **liability**. Career counselors, however, say a gap can become an asset if you explain what you learned during that time, such as caring for a family member or taking classes.',
      stem: 'The writer uses a contrast clue. Type the one word from the second sentence that means the **opposite** of liability.',
      answer: ['asset', 'an asset'],
      hint: 'Look for the word after "however" that names something helpful.',
      explain: 'The word **however** signals a contrast. Job seekers think a gap is a liability (a disadvantage), but counselors say it can become an **asset** (an advantage). So **liability** means something that works against you.'
    },
    {
      type: 'dropdown',
      skill: 'Choose the right meaning in context',
      stimulus: 'Notice: "The front office will **issue** new employee ID cards next week. If you have an **issue** with your new card, call the security desk at extension 315."',
      stem: 'Choose the meaning of each use of **issue**.\n\nIn the first sentence, issue means [[0]]. In the second sentence, issue means [[1]].',
      blanks: [
        { options: ['to give out', 'a problem', 'one edition of a magazine', 'a topic for debate'], answer: 0 },
        { options: ['to give out', 'a problem', 'one edition of a magazine', 'a topic for debate'], answer: 1 }
      ],
      hint: 'In one sentence issue is something the office does. In the other it is something you might have.',
      explain: 'In the first sentence, **issue** is a verb: the office will **give out** new cards. In the second, it is a noun: if you have **a problem** with your card, call security. Neither sentence is about a magazine or a debate.'
    },
    {
      type: 'mc',
      skill: 'Use word parts and connotation',
      stimulus: 'Sentence: "The new forklift\'s controls were so **counterintuitive** that even experienced drivers kept pulling the wrong lever."',
      stem: 'The prefix *counter-* means "against" or "opposite," and *intuitive* means "easy to understand without being taught." What does **counterintuitive** mean in this sentence?',
      choices: [
        'working the opposite of what people naturally expect',
        'easy to learn without any training',
        'placed on a counter or shelf',
        'designed for experienced drivers only'
      ],
      answer: 0,
      hint: 'Put the two parts together, then check the clue about experienced drivers.',
      why: [
        'Correct: "against" plus "naturally understood" means it goes against what people expect.',
        'This is the meaning of intuitive alone, without the prefix.',
        'This confuses the prefix counter- with the word for a countertop.',
        'Experienced drivers struggled, so the controls were not designed for them.'
      ],
      explain: '**Counter-** (against) + **intuitive** (naturally understood) = going against what people expect. The context agrees: even experienced drivers pulled the wrong lever, because the controls did not work the way they expected.'
    },
    {
      type: 'mc',
      skill: 'Use word parts and connotation',
      stimulus: 'A reporter is writing about a mayor who refuses to change her flood-control plan, even after strong criticism at a public hearing.',
      stem: 'Which word would give readers the **most positive** impression of the mayor?',
      choices: ['stubborn', 'pigheaded', 'determined', 'inflexible'],
      answer: 2,
      hint: 'All four words describe someone who will not change her mind. Which one sounds like praise?',
      why: [
        'Stubborn has a negative connotation of being unreasonable.',
        'Pigheaded is strongly negative and insulting.',
        'Correct: determined suggests strength and commitment, a positive connotation.',
        'Inflexible suggests being unable to adapt, which is negative.'
      ],
      explain: 'Words can share a **denotation** (dictionary meaning) but differ in **connotation** (the feeling they carry). All four mean "not changing one\'s mind." Only **determined** makes that trait sound admirable. Writers choose such words to shape how readers feel.'
    },
    {
      type: 'multi',
      skill: 'Use context clues',
      stimulus: 'My grandmother was famously **frugal**. She reused aluminum foil until it tore, cut grocery coupons every Sunday and kept the thermostat at 64 degrees all winter. Yet she was generous when it counted: she paid for my first semester at community college.',
      stem: 'Which **two** details are the best clues to the meaning of **frugal**? Select all that apply.',
      choices: [
        'She reused aluminum foil until it tore.',
        'She paid for my first semester at community college.',
        'She cut grocery coupons every Sunday.',
        'She was the writer\'s grandmother.'
      ],
      answer: [0, 2],
      hint: 'Frugal is explained by examples. Which examples show the same habit?',
      why: [
        'Correct: reusing foil is an example of avoiding waste and saving money.',
        'This is introduced with "Yet," so it shows a contrast with being frugal.',
        'Correct: clipping coupons is another example of careful spending.',
        'Being a grandmother tells nothing about the meaning of the word.'
      ],
      explain: 'The writer gives **example clues** right after the word: reusing foil, clipping coupons and keeping the heat low. All show careful saving, so **frugal** means careful with money. "Yet she was generous" signals a contrast, so paying for college is not an example of frugality.'
    },
    {
      type: 'mc',
      skill: 'Choose the right meaning in context',
      stimulus: 'Sentence: "Before the storm arrived, the roofing crew worked quickly to **secure** the loose metal panels."',
      stem: 'Which meaning of **secure** is used in the sentence?',
      choices: [
        'to get or obtain something',
        'to fasten something firmly in place',
        'to feel safe and confident',
        'to guard something against theft'
      ],
      answer: 1,
      hint: 'What would a crew do to loose panels before a storm?',
      why: [
        'The crew already has the panels. They are not trying to get them.',
        'Correct: loose panels must be fastened down before strong winds arrive.',
        'This meaning describes a person\'s feelings, not an action on panels.',
        'Nothing suggests the panels might be stolen. The danger is the storm.'
      ],
      explain: 'The clues are "**loose** metal panels" and "**before the storm**." A crew would fasten loose panels so the wind cannot tear them off. In this sentence, **secure** means to fasten firmly in place.'
    }
  ]);

  /* ---------- Lesson 5: Sequence, Cause and Effect, Compare and Contrast ---------- */
  const P_CDL = `**Two Paths to a Commercial Driver's License (CDL)**

Road Ready Academy, a private school, offers a four-week, full-time course for $5,200. Classes meet weekdays from 7:00 a.m. to 3:00 p.m., and the school helps graduates find jobs.

The Wayne Community College program costs $3,400 and takes ten weeks. Classes meet on weekday evenings and Saturdays.

Both programs include behind-the-wheel driving practice and prepare students for the state CDL exam.`;

  P('r-sequence-cause', [
    {
      type: 'drag',
      skill: 'Order events by time',
      stimulus: `Kendra received her forklift certificate on Friday. To get there, she had to pass a written test, which she took on Tuesday after studying the safety manual all weekend. Her supervisor had signed her up for the course the Thursday before, right after Kendra asked about moving to the loading crew. The driving test came on Wednesday, the day after the written test.`,
      stem: 'Put these events in the order in which they **happened**, from first to last.',
      items: [
        'Kendra passes the written test.',
        'Kendra receives her certificate.',
        'Her supervisor signs her up for the course.',
        'Kendra takes the driving test.',
        'Kendra studies the safety manual.'
      ],
      targets: [{ label: 'First to last', answer: [2, 4, 0, 3, 1], ordered: true }],
      hint: 'The passage starts at the end. Use the days of the week to rebuild the order.',
      explain: 'Thursday: her supervisor **signs her up**. The weekend: she **studies the manual**. Tuesday: the **written test**. Wednesday: the **driving test** ("the day after the written test"). Friday: the **certificate**. The passage mentions the certificate first, but it happened last.'
    },
    {
      type: 'mc',
      skill: 'Trace cause and effect',
      stimulus: `When the Route 12 bottling plant closed in 2023, about 400 people lost their jobs. Many families cut back on eating out, and two diners on Main Street closed within a year. At the same time, enrollment in the county college's evening welding and nursing-assistant courses nearly doubled as former plant workers trained for new careers.`,
      stem: 'According to the passage, what was one effect of the plant closing?',
      choices: [
        'The county college began offering welding courses for the first time.',
        'Enrollment in evening career courses at the county college nearly doubled.',
        'Families in the area began eating out more often.',
        'Two new diners opened on Main Street.'
      ],
      answer: 1,
      hint: 'Find a result the passage connects to former plant workers.',
      why: [
        'The passage says enrollment grew, not that the courses were new.',
        'Correct: former workers trained for new careers, so enrollment nearly doubled.',
        'This reverses the effect. Families cut back on eating out.',
        'This reverses the effect. Two diners closed.'
      ],
      explain: 'The plant closing caused job losses, which led to two effects: families **ate out less** (so two diners closed), and former workers **enrolled in training**, nearly doubling enrollment. Choices C and D flip the direction of the change, and A claims the courses were new, which the passage never says.'
    },
    {
      type: 'mc',
      skill: 'Trace cause and effect',
      stimulus: 'Because the warehouse switched from writing order numbers by hand to scanning barcodes, shipping errors fell by more than half. As a result, the customer service team received fewer complaint calls, and two of its members were moved to help with billing.',
      stem: 'According to the passage, what **directly** caused shipping errors to fall?',
      choices: [
        'The customer service team received fewer complaint calls.',
        'Two customer service workers were moved to billing.',
        'Workers wrote order numbers more carefully by hand.',
        'The warehouse began scanning barcodes.'
      ],
      answer: 3,
      hint: 'Find the clause that comes right after "Because."',
      why: [
        'Fewer calls happened as a result of fewer errors, so this is an effect.',
        'Moving staff came even later in the chain. It is an effect.',
        'The warehouse stopped writing numbers by hand.',
        'Correct: "Because the warehouse switched ... to scanning barcodes" names the cause.'
      ],
      explain: 'The signal word **because** introduces the cause: the switch to **scanning barcodes**. "As a result" introduces the effects that followed: fewer complaint calls and staff moved to billing. This is a **chain**: barcodes → fewer errors → fewer calls → staff moved.'
    },
    {
      type: 'multi',
      skill: 'Trace cause and effect',
      stimulus: 'After a dry summer, the Valley Reservoir dropped to 40 percent of its normal level. In response, the water district limited lawn watering to two days a week. Hay fields also produced less, so local feed prices rose, and some ranchers sold part of their herds early. In January, a heavy snowstorm began to refill the reservoir.',
      stem: 'Which **two** events were effects of the dry summer? Select all that apply.',
      choices: [
        'Lawn watering was limited to two days a week.',
        'A heavy snowstorm hit in January.',
        'Local feed prices rose.',
        'Ranchers bought more cattle than usual.'
      ],
      answer: [0, 2],
      hint: 'Look for signal words such as "In response" and "so."',
      why: [
        'Correct: "In response" links the watering limit to the low reservoir.',
        'The snowstorm is weather that came later. The dry summer did not cause it.',
        'Correct: dry weather meant less hay, "so local feed prices rose."',
        'The passage says ranchers sold part of their herds, the opposite.'
      ],
      explain: 'The dry summer caused low water, which led the district to **limit lawn watering**. It also meant less hay, **so feed prices rose**. The snowstorm is a separate later event, and ranchers **sold** cattle rather than buying more.'
    },
    {
      type: 'mc',
      skill: 'Compare and contrast details',
      stimulus: P_CDL,
      stem: 'Which statement describes a way the two programs are **alike**?',
      choices: [
        'Both include driving practice and prepare students for the state CDL exam.',
        'Both cost more than $5,000.',
        'Both hold classes during the day on weekdays.',
        'Both take about four weeks to complete.'
      ],
      answer: 0,
      hint: 'Look for the word "Both" in the passage.',
      why: [
        'Correct: the last paragraph says both programs include behind-the-wheel practice and prepare students for the exam.',
        'Only Road Ready costs more than $5,000. The college costs $3,400.',
        'Only Road Ready meets during the day. The college meets evenings and Saturdays.',
        'Only Road Ready takes four weeks. The college takes ten.'
      ],
      explain: 'The passage signals the similarity with "**Both** programs include behind-the-wheel driving practice and prepare students for the state CDL exam." The cost, schedule and length are all **differences** between the programs.'
    },
    {
      type: 'dropdown',
      skill: 'Compare and contrast details',
      stimulus: P_CDL,
      stem: 'Use the passage to complete each sentence.\n\nA student who works a full-time day job would most likely choose [[0]], because it [[1]]. A student who wants to finish training in the shortest time would choose [[2]].',
      blanks: [
        { options: ['Road Ready Academy', 'the community college program'], answer: 1 },
        { options: ['meets on weekday evenings and Saturdays', 'includes behind-the-wheel practice', 'helps graduates find jobs'], answer: 0 },
        { options: ['Road Ready Academy', 'the community college program'], answer: 0 }
      ],
      hint: 'Compare the class times and the length of each program.',
      explain: 'Road Ready meets **7:00 a.m. to 3:00 p.m. on weekdays**, which conflicts with a day job. The college meets **evenings and Saturdays**, so it fits a working student. Driving practice is offered by both, so it is not a reason to choose one. For speed, Road Ready takes **four weeks** compared with the college\'s ten.'
    },
    {
      type: 'mc',
      skill: 'Order events by time',
      stimulus: `Mr. Delgado's food truck finally opened on May 3. He spent most of April getting his health inspection and parking permit. He had bought the used truck in February, two months after he lost his restaurant job when the restaurant closed in December. In March, he repainted the truck and put in a new grill.`,
      stem: 'Which event happened **first**?',
      choices: [
        'Mr. Delgado bought the used truck.',
        'Mr. Delgado passed his health inspection.',
        'Mr. Delgado lost his restaurant job.',
        'Mr. Delgado put a new grill in the truck.'
      ],
      answer: 2,
      hint: 'Ignore the order of the sentences and list the months.',
      why: [
        'He bought the truck in February, after losing his job.',
        'The inspection was in April, near the end.',
        'Correct: he lost his job in December, before every other event.',
        'The grill went in during March.'
      ],
      explain: 'Put the months in order: **December** (lost his job), **February** (bought the truck), **March** (repainted and added a grill), **April** (inspection and permit), **May 3** (opened). The job loss is mentioned late in the passage but happened first.'
    },
    {
      type: 'mc',
      skill: 'Order events by time',
      stimulus: 'At the start of her shift, cashier Lin counted the cash drawer. Once the count matched the starting amount, she signed the shift log. Only then did she unlock the front door. Her first customer, she noticed, had been waiting outside since before she finished counting.',
      stem: 'What did Lin do **right after** her count matched the starting amount?',
      choices: [
        'She unlocked the front door.',
        'She signed the shift log.',
        'She helped her first customer.',
        'She counted the drawer a second time.'
      ],
      answer: 1,
      hint: 'Look for the signal words "Once" and "Only then."',
      why: [
        '"Only then" shows she unlocked the door after signing the log.',
        'Correct: "Once the count matched ... she signed the shift log."',
        'She could not help the customer until the door was unlocked.',
        'The passage never says she counted twice.'
      ],
      explain: 'Signal words give the order: she **counted** the drawer; "**once** the count matched," she **signed the log**; "**only then**" did she **unlock the door**. The customer had been waiting since earlier, but Lin could not help anyone until the door was open.'
    }
  ]);
})();
