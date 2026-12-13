/* RLA Extended Response practice prompts. Original passages written for practice. */
(function () {
  const P = window.GED.essayPrompt;

  P({
    id: 'four-day-week',
    title: 'Should the city move to a four-day work week?',
    summary: 'A city analyst and a resident disagree about switching city workers to four 10-hour days.',
    prompt: `The following passages present two views on whether a city should move its employees to a four-day work week.

In your response, analyze both positions presented in the passages to determine which one is **better supported**. Use relevant and specific evidence from both passages to support your response.

Type your response in the box. You should expect to spend up to **45 minutes** planning, drafting and editing your response.`,
    passages: [
      {
        title: 'Passage 1: A Smarter Schedule for City Hall',
        source: 'Report summary by the city\'s Office of Budget and Planning',
        text: `For the past twelve months, three city departments (Parks, Permits and Water Billing) tested a four-day work week. Employees worked four 10-hour days instead of five 8-hour days. Total hours did not change. The results support expanding the schedule to all city departments.

First, the schedule saved money. City Hall's east wing, which houses the three departments, closed on Fridays. Electricity and heating costs for that wing fell by 19 percent compared with the year before, a savings of about $84,000.

Second, service to residents improved. Because offices now open at 7:00 a.m. and close at 6:00 p.m., residents can visit before or after a typical workday. The Permits office reported that average wait times dropped from 34 minutes to 21 minutes. Online reviews of the Water Billing office rose from 2.9 to 3.8 stars.

Third, employees were healthier and more likely to stay. Sick days in the three departments fell by 23 percent. Only 4 of 112 employees left their jobs during the trial, compared with 15 the year before. In an anonymous survey, 87 percent of participating employees said they preferred the new schedule.

Other public employers have reported similar results. A 2023 review of 41 local governments that adopted compressed schedules found that most reported lower overtime costs and easier hiring.

The four-day week is not a perk. It is a practical way to spend tax dollars more wisely while serving residents better.`
      },
      {
        title: 'Passage 2: Keep City Hall Open Five Days',
        source: 'Letter to the editor from a longtime resident',
        text: `I have lived in this city for thirty years, and I have never seen a worse idea than closing City Hall on Fridays. Government is supposed to serve the people, not the other way around.

Last month I needed to fix a problem with my water bill. I took a day off work on Friday, drove downtown, and found the doors locked. Nobody told me. That is not "better service." That is a city that has forgotten who pays the bills.

Everyone knows that people get tired after working ten hours. A tired worker makes mistakes, and mistakes at City Hall cost all of us. My neighbor, who works in construction, says that his crew is useless after the eighth hour. Why would city workers be any different?

Supporters say the plan saves money, but what about the businesses downtown that depend on Friday traffic? The sandwich shop across from City Hall will surely lose customers. Some people say the city's numbers look good, but numbers can be made to say anything.

The four-day week is just a way for city employees to get a three-day weekend at our expense. If private companies expect their workers to show up five days a week, why should government be different? The city council should end this experiment before it spreads any further.`
      }
    ],
    sample: `*This sample would likely earn high scores on all three traits.*

The debate over a four-day work week for city employees pits measured results against personal frustration. Although the resident in Passage 2 raises understandable concerns, the city's Office of Budget and Planning in Passage 1 presents the better-supported argument because it relies on specific data from a year-long trial, while the letter depends on a single anecdote, assumptions and emotional language.

The strongest feature of Passage 1 is its evidence. The report does not simply claim that the schedule works; it measures the results. Energy costs for the closed wing "fell by 19 percent," saving "about $84,000." Wait times in the Permits office dropped "from 34 minutes to 21 minutes," and sick days fell by 23 percent. These numbers come from the actual departments that tried the schedule, and they address cost, service and staff together. The report also points to a review of 41 other local governments, which shows that the results are not a fluke.

Passage 2, by contrast, rests mainly on one bad experience. The writer found the doors locked on a Friday, which is frustrating, but one visit cannot outweigh a year of data showing shorter waits and longer hours. The letter also relies on assumptions rather than proof. The claim that "everyone knows" people are tired after ten hours is supported only by a neighbor's comment about a construction crew, a very different kind of job. Likewise, the sandwich shop "will surely lose customers," but the writer offers no evidence that it has.

Finally, the letter dismisses the city's evidence without answering it. Saying that "numbers can be made to say anything" does not show that these numbers are wrong. Its closing charge that workers just want "a three-day weekend at our expense" is an attack on motives, not a reason.

In conclusion, the resident's frustration is real, and the city should communicate schedule changes more clearly. However, Passage 1 is better supported because it uses measurable, relevant evidence from the trial and from other cities, while Passage 2 relies on anecdote, unsupported generalizations and emotional appeals.`
  });

  P({
    id: 'evening-childcare-grant',
    title: 'Should the city fund free evening childcare at community centers?',
    summary: 'A workforce council brief and a budget oversight memo present closely balanced data on a citywide evening childcare plan.',
    prompt: `The following passages present two views on whether Harbor City should expand free evening childcare across all municipal community centers.

In your response, analyze both positions presented in the passages to determine which one is **better supported**. Use relevant and specific evidence from both passages to support your response.

Type your response in the box. You should expect to spend up to **45 minutes** planning, drafting and editing your response.`,
    passages: [
      {
        title: 'Passage 1: Evening Childcare Unlocks Work and Training',
        source: 'Policy brief by the Harbor City Workforce Council',
        text: `1. Nearly one in four hourly workers in Harbor City works evenings or rotating shifts, yet licensed childcare centers across the city close by 6:00 p.m. Last year, the city tested a nine-month pilot offering free evening childcare (5:30 p.m. to 9:00 p.m.) at two neighborhood community centers for 140 children ages three to ten. Those pilot results support funding the program across all fourteen city centers.

2. First, evening care helped parents keep jobs and advance their education. Follow-up surveys conducted with participating households showed that 74 percent of participating parents picked up additional evening shifts or enrolled in evening job-training classes. Average monthly earnings among participating households rose by $310 within six months.

3. Second, stable care lowered costly job turnover. Three local hospitality and warehouse employers that partnered with the pilot reported that annual turnover among parents using the centers fell from 28 percent to 16 percent. Because fewer households fell behind on rent during schedule changes, city emergency rental-aid claims in those two zip codes dropped by $42,000 over the nine months.

4. Critics point to the $185,000 price tag of the two-center pilot. However, the council estimates that higher payroll taxes and reduced emergency assistance offset roughly a quarter of operating costs. Without dependable evening options at trusted public buildings, low-income parents are locked out of hospital, transit, and logistics shifts that keep Harbor City running.`
      },
      {
        title: 'Passage 2: Count the Full Cost Before Expanding',
        source: 'Audit memo from the Harbor City Budget Oversight Committee',
        text: `1. Expanding free evening childcare to all fourteen community centers is an appealing goal, yet Harbor City's own budget records show that citywide rollout carries heavy financial risks and leaves key shift workers unserved. Before committing taxpayer funds, the city council should pause the expansion.

2. First, the expansion's full price exceeds what the pilot alone suggests. Accounting for certified evening staffing, security, and utilities at fourteen sites, the Budget Office projects an annual cost of $1.42 million. Under current city revenue caps, funding that amount would require either cutting 4 percent from daytime summer camps and youth sports or running a $600,000 budget gap unless new fees are introduced.

3. Second, center-based evening rooms were underused during part of the week. Attendance logs from the nine-month pilot show that while Thursday and Friday rooms reached 92 percent capacity, Monday and Tuesday attendance averaged just 61 percent of paid staff capacity. That uneven demand pushed the city's actual cost to $19.40 per child-hour—well above the $11.20 per child-hour spent on daytime childcare vouchers.

4. Finally, fixed community center hours leave out early-morning and overnight workers. Almost 40 percent of hospital and warehouse shift starts begin before 6:00 a.m. or run past 11:00 p.m., outside the 5:30 p.m. to 9:00 p.m. window. Direct sliding-scale vouchers for licensed home-based providers would serve a wider range of schedules at a lower hourly subsidy, and only three of eighteen major local employers agreed to contribute matching funds toward the centers.`
      }
    ],
    sample: `*Note: This is a closely balanced prompt. Because both passages present concrete pilot data alongside real gaps and assumptions, a writer can strongly defend either Passage 1 or Passage 2 depending on which criteria they weigh most heavily (household earnings and reliable evening supply vs. hourly cost efficiency and shift-hour coverage). Below is a high-scoring model defending Passage 2 while thoroughly evaluating Passage 1's evidence.*

Both passages examine the same nine-month Harbor City evening childcare pilot using official data, making this a closely balanced policy debate. Although Passage 1 demonstrates meaningful short-term gains for participating families and employers, Passage 2 is slightly better supported overall because it relies on verified attendance logs and full citywide budget projections to expose financial trade-offs and schedule gaps that Passage 1 overlooks.

Passage 2's strongest support comes from pairing citywide cost figures with actual pilot attendance records. Rather than dismissing the pilot, the Budget Oversight Committee cites attendance logs showing that Monday and Tuesday enrollment averaged only "61 percent of paid staff capacity," driving the cost up to "$19.40 per child-hour" compared with "$11.20 per child-hour" for daytime vouchers. Furthermore, scaling from two centers ($185,000) to fourteen sites raises the annual bill to "$1.42 million," forcing specific cuts to summer camps or a "$600,000 budget gap." Passage 2 also points out a critical mismatch in hours: nearly 40 percent of hospital and warehouse shifts start before 6:00 a.m. or run past 11:00 p.m., meaning a 5:30 to 9:00 p.m. center misses many of the workers it aims to help. To be fair, Passage 2 assumes licensed home-based evening providers exist to accept vouchers, which is not guaranteed, and its cost calculation ignores any downstream savings from fewer emergency rent claims.

Passage 1 still presents substantial evidence that cannot be dismissed lightly. Its nine-month data show that 74 percent of participating parents took extra shifts or classes, average monthly earnings rose by "$310," partner-employer turnover dropped from "28 percent to 16 percent," and local rental-aid claims fell by "$42,000." However, Passage 1 has two major vulnerabilities: it generalizes from a nine-month pilot in just two high-demand zip codes to all fourteen centers, and it relies on council estimates rather than verified tax data to claim that payroll taxes will offset a quarter of operating costs. Moreover, it never addresses why fifteen of eighteen major employers declined to contribute matching funds.

In conclusion, both documents ground their arguments in measurable figures rather than emotion. Nevertheless, Passage 2 builds the stronger case because its attendance logs and $1.42 million citywide projection reveal serious cost-per-hour inefficiencies and coverage gaps that Passage 1 leaves unanswered.

*(Note for writers: A response defending **Passage 1** can equally earn 6/6 if it highlights Passage 1's direct earnings, turnover, and $42,000 emergency-aid outcomes while critiquing Passage 2 for assuming private overnight home providers exist to accept vouchers and for ignoring employer retention savings.)*`
  });

  P({
    id: 'warehouse-automation',
    title: 'Should regional distribution hubs install automated sorting robots?',
    summary: 'An operations and safety report and sworn labor-hearing testimony clash over automated tote sorting in warehouses.',
    prompt: `The following passages present two views on whether regional distribution hubs should install automated sorting robots.

In your response, analyze both positions presented in the passages to determine which one is **better supported**. Use relevant and specific evidence from both passages to support your response.

Type your response in the box. You should expect to spend up to **45 minutes** planning, drafting and editing your response.`,
    passages: [
      {
        title: 'Passage 1: Safety and Accuracy Gains from Automated Sorting',
        source: 'Eighteen-month operations report, Northstar Freight Engineering Division',
        text: `1. Eighteen months ago, Northstar Freight installed automated tote-sorting robots at three regional distribution hubs while keeping manual sorting lines at three comparable facilities. A full comparison of injury logs, order accuracy, and staffing records shows that expanding automated sorting across all hubs improves both worker safety and delivery performance.

2. Most important, automation significantly reduced heavy lifting injuries. Before installation, sorters manually lifted 30-to-50-pound totes onto overhead belts thousands of times per shift. Across the eighteen-month review, OSHA-recordable shoulder and lower-back strain claims at automated hubs fell by 38 percent (from 52 claims to 32), while claims at the three manual hubs stayed nearly flat (rising slightly from 49 to 51).

3. Operational reliability also improved sharply. Package mis-sorts dropped from 2.4 percent to 0.7 percent, cutting costly customer re-shipping fees, and hourly hub throughput increased by 27 percent during peak holiday volume.

4. Although installing the robot systems required $4.8 million in upfront equipment across the three hubs, Northstar retrained 44 full-time sorters into robot-maintenance and quality-assurance technicians at an average base wage increase of $3.50 per hour. Nineteen temporary seasonal positions were not renewed after the system stabilized, yet permanent full-time headcount at all three hubs remained unchanged.`
      },
      {
        title: 'Passage 2: What the Engineering Report Leaves Off the Floor',
        source: 'Sworn testimony by Elena Morales, 14-year warehouse steward, State Labor Standards Hearing',
        text: `1. I have worked packing and sorting freight for fourteen years, and I know the difference between numbers on an engineer's spreadsheet and what happens on a concrete floor at 2:00 a.m. Before lawmakers praise automated hubs as a win for workers, they should listen to the people standing beside those machines.

2. First, robots did not make the work easier—they sped up the rest of the building. While fewer workers haul heavy totes onto high belts, packers downstream now face screens demanding 145 box scans per hour instead of the old 110-scan standard because robots feed bins without pausing. Several coworkers on my line wear wrist braces every evening from repetitive scanning, yet minor tendon pain rarely shows up as an official OSHA lost-time claim.

3. Second, the company's retraining story leaves out who lost hours. Almost all 44 workers chosen for technician classes held senior daytime roles, while nineteen night-shift seasonal workers—many of them longtime regulars who count on fall overtime—lost their income completely.

4. Finally, machines always end up hurting communities more than they help. Everyone on the floor watches mechanics scramble whenever a belt sensor jams, and I have no doubt that repair contracts and parts probably eat up half the money the company claims to save. Lawmakers should restrict warehouse automation until workers have an equal voice in setting line speeds.`
      }
    ],
    sample: `*This sample would likely earn high scores on all three traits.*

The debate over automated warehouse sorting contrasts an internal engineering report against firsthand labor testimony. Although the warehouse steward in Passage 2 raises serious questions about downstream work pace and seasonal job losses, the Northstar Freight Engineering Division in Passage 1 presents the better-supported argument because it backs its safety, accuracy, and staffing claims with an eighteen-month comparison across six facilities, whereas Passage 2 relies largely on unmeasured observations, guesses, and sweeping claims.

Passage 1's strongest advantage is its controlled, multi-site data. Rather than guessing that robots help workers, the report compares three automated hubs against three comparable manual hubs over eighteen months. Recordable shoulder and back strain claims dropped "by 38 percent (from 52 claims to 32)" at automated sites while remaining nearly flat ("49 to 51") at manual hubs—helping isolate the effect of the robots. It also tracks clear operational gains: mis-sorts fell from "2.4 percent to 0.7 percent," throughput rose "27 percent," and 44 full-time sorters gained technician roles paying "$3.50 per hour" more while permanent headcount held steady. Of course, because Passage 1 comes from the company's own engineering division, it has an interest in emphasizing successes and passes lightly over the nineteen unrenewed seasonal roles.

Passage 2 offers valuable on-the-floor context from fourteen years of experience, yet much of its evidence remains anecdotal or unproven. Morales makes a plausible point that scan quotas jumped from "110" to "145 box scans per hour" and that wrist soreness can go unrecorded in official OSHA logs, and her note about senior daytime workers receiving most technician slots highlights an equity gap. However, citing "several coworkers" wearing wrist braces lacks company-wide injury counts to test against Passage 1's 38 percent strain reduction. More critically, Passage 2 weakens its case with sweeping assumptions. Declaring that machines "always end up hurting communities more than they help" is an unsupported overgeneralization, and claiming repair contracts "probably eat up half the money" relies on pure speculation rather than maintenance invoices or budget figures.

In sum, Passage 2 convincingly shows why regulators should watch line speeds and seasonal layoffs closely. Still, Passage 1 builds the better-supported position by grounding safety, accuracy, and retraining claims in multi-hub comparison metrics rather than guesswork.`
  });

  P({
    id: 'apprenticeship-stipends',
    title: 'Should state workforce grants fund trainee stipends or employer hiring bonuses?',
    summary: 'A state performance investigation and a trade association editorial debate how to grow skilled-trade apprenticeships.',
    prompt: `The following passages present two views on whether state workforce grants should prioritize direct stipends for apprentices or hiring bonuses for employers.

In your response, analyze both positions presented in the passages to determine which one is **better supported**. Use relevant and specific evidence from both passages to support your response.

Type your response in the box. You should expect to spend up to **45 minutes** planning, drafting and editing your response.`,
    passages: [
      {
        title: 'Passage 1: Living Stipends Keep Adult Trainees in the Program',
        source: 'Performance investigation report by the State Workforce Audit Office',
        text: `1. Across the state, electrical, plumbing, and HVAC employers report thousands of unfilled openings, yet nearly half of adult apprentices drop out during their first six months. To determine which grant design produces more licensed tradespeople, the State Workforce Audit Office tracked 1,100 apprentices across fourteen regional training programs from 2022 through 2024.

2. Programs that split state grants into $350 weekly classroom stipends for trainees had markedly stronger retention. While apprentices typically work full time once placed on job sites, the first twelve weeks require unpaid daytime classroom safety and code instruction. Trainees receiving the $350 stipend completed the classroom phase at a rate of 88 percent, compared with 59 percent among equally qualified trainees without stipends. Most dropouts in the non-stipend group cited rent, childcare, and transportation bills during exit interviews.

3. By contrast, a companion grant offering employers a $2,500 hiring bonus per new apprentice increased initial job postings by 14 percent, but six-month retention among those hires stood at only 61 percent. Tax records further showed that one-third of firms claiming hiring bonuses had already hired similar numbers of first-year trainees in prior years, meaning bonus funds often paid companies for hiring they planned to do anyway. Shifting grant dollars toward trainee stipends yields more completed apprenticeships per public dollar.`
      },
      {
        title: 'Passage 2: Without Employer Incentives, Training Slots Dry Up',
        source: 'Editorial by the President of the Regional Trade Contractors Alliance',
        text: `1. Lawmakers eager to hand out weekly stipends to trainees are ignoring a basic truth of the construction industry: a student with a certificate cannot build a career if no licensed contractor can afford to supervise them on the job site. If the state cuts employer hiring bonuses, training slots will disappear overnight.

2. Mentoring a brand-new apprentice is expensive. In a survey of our member companies, contractors estimated that pairing an inexperienced trainee with a master electrician slows crew productivity during the first four months and adds insurance and tool-breakage expenses. A $2,500 hiring bonus helps small family-owned firms absorb that upfront drag so they can take a chance on newcomers instead of competing only for experienced journeymen.

3. Supporters of stipends argue that adult learners need money for bills during classroom weeks. Yet anyone truly committed to learning a lucrative trade can save ahead of time or pick up weekend work, just as previous generations did. Handing out $350 checks every week risks attracting applicants who only want quick cash rather than a demanding career.

4. State agencies love to publish complicated spreadsheets, but contractors know how real jobs work. Keeping hiring bonuses in place is the only reliable way to keep experienced shops opening their doors to the next generation.`
      }
    ],
    sample: `*This sample would likely earn high scores on all three traits.*

In deciding how state workforce grants can best grow skilled-trade apprenticeships, the State Workforce Audit Office in Passage 1 presents a substantially better-supported argument than the trade association editorial in Passage 2. Passage 1 grounds its recommendation in a multi-year investigation tracking 1,100 trainees and employer tax records, whereas Passage 2 relies on informal estimates, unsupported character assumptions, and a false either/or claim.

The strength of Passage 1 lies in its direct, comparative evidence from 2022 to 2024 across fourteen training programs. First, it identifies the specific financial barrier driving early dropouts: twelve weeks of unpaid daytime instruction. With a $350 weekly stipend, completion jumped to "88 percent, compared with 59 percent" among equally qualified trainees without stipends, backed by exit interviews citing rent and childcare bills. Just as important, Passage 1 directly tests the alternative policy—$2,500 employer hiring bonuses—and documents two weaknesses: six-month retention remained low at "61 percent," and tax records showed "one-third of firms" collected bonuses for hiring numbers they had already maintained in prior years. This multi-year data directly ties grant design to completed apprenticeships.

Passage 2 raises a legitimate industry concern—mentoring beginners slows crews down and adds insurance and tool costs—yet fails to prove that employer bonuses solve it. Its member survey offers "estimated" costs without giving dollar figures or comparing how many extra apprentices small contractors actually hired because of the bonus. Worse, Passage 2 leans on faulty reasoning in its final paragraphs. Suggesting that stipend recipients "only want quick cash" ignores Passage 1's exit interviews and completion numbers while offering no evidence of abuse. Dismissing audit findings as "complicated spreadsheets" rejects verifiable tax and retention records without identifying a single error, and insisting bonuses are "the only reliable way" creates a false choice when 88 percent stipend retention proves another path works.

Overall, while Passage 2 highlights real mentoring expenses that small shops face, Passage 1 is far better supported because it uses audited tax data and 1,100-trainee outcomes to show that trainee stipends turn grant dollars into finished apprenticeships.`
  });
})();
