(function(G){
  const add=G.assessmentBank('rla');
  const passage=(text,...rows)=>({text,rows});
  // Four craft questions per passage. The remaining items ask for evidence and arguments.
  function reading(name,genre,a,b,section=2,context='academic'){
    const long=a.rows.length===10;
    add(name,long?'0000111111':'000011111',long?'1223221232':'122322123',[a,b],{genre,section,context});
  }
  reading('work','informational',
    passage(`**Who should open the repair desk?**   
Staff report by Lina Cho, operations coordinator at the fictional West Street Tool Library

On the first Monday in April, a member returned a drill with a loose handle. The volunteer at the front desk knew how to tighten it but had no way to record the repair. She attached a red tag and carried the drill downstairs. It spent eleven days waiting for a technician who finished the job in four minutes. During those eleven days, three members asked to borrow a drill of that size.

A red tag once meant that a tool needed the attention of someone trained to take it apart. Over time it has come to mean something less precise. The person at the desk may have noticed a missing instruction sheet, a damaged case or an unfamiliar sound. All three concerns deserve attention. Only one necessarily calls for a technician to examine the machine itself.

In May we tried a different arrangement on Tuesdays and Thursdays. A trained volunteer at a second desk could replace a case, locate an instruction sheet or perform one of six minor repairs on a written list. Anything else still went downstairs. Each volunteer recorded the reason for the return, the action taken and the initials of a second person who checked the work. No tool went back on the shelf without that second signature.

Of the eighty tools sent to the second desk that month, fifty were ready to lend again the same day. The other thirty went to the technician. During the same month last year, only twelve of seventy tagged tools were ready the day they came in. Those numbers look encouraging, but last May included a flood that closed our basement for nearly a week. It would be a mistake to give the new desk credit for the entire difference.

The desk has a cost that our repair log does not capture. A volunteer who checks a case cannot also help a first-time borrower choose a tool. On trial days the line at the entrance sometimes stretched to the stairs. We did not record waiting times, and several unusually large school groups came through on those days.

I recommend another month of testing. Assign the extra desk to different days each week. Record entrance waits as well as repair times, and note the size of visiting groups. At the end of June we should be able to tell whether we have shortened a line or merely moved it from the basement to the front door.`,
      'r-structure|Why begin with the drill?|To show a delay caused by the existing procedure|To show why drills require a specialist’s attention|To argue that borrowers should fix loose handles|To trace a shortage to rising demand for drills|The contrast between eleven days and four minutes makes the bottleneck concrete.',
      'r-vocab|What does “capture” mean in the fifth paragraph?|Record|Seize|Attract|Conquer|The log leaves out a cost. The missing information concerns staff time.',
      'r-purpose-pov|Which description best fits Cho’s tone?|Hopeful but cautious|Angry and accusatory|Indifferent to results|Certain of success|She calls the numbers encouraging and immediately gives reasons for caution.',
      'r-structure|How does the final image of moving a line develop the report?|It links faster repairs to a possible delay elsewhere.|It suggests handling every repair at the entrance.|It credits the school groups with faster service.|It explains why the second desk belongs downstairs.|The closing image brings two measures of service into one comparison.',
      'r-main-idea|What action does Cho advocate?|Extend the trial with better measurements.|Adopt the current arrangement on every weekday.|Limit the trial to days with school visits.|Use last May’s figures to set a permanent goal.|The final paragraph proposes another month with new records.',
      'r-inference|Which detail most supports the inference that responsibility is shared?|A second person must initial the record.|A volunteer writes down the reason for a return.|The list permits six kinds of minor repairs.|A technician handles unfamiliar sounds.|Two people verify the work before lending resumes.',
      'r-arguments|Which number describes immediate returns under the trial?|50 of 80|30 of 80|12 of 70|6 of 30|Fifty tools were ready the same day. Thirty were referred downstairs.',
      'r-evaluate-args|Why does the flood weaken the year-to-year comparison?|Last year’s repair access was unusually limited.|It changed the types of tools volunteers could repair this year.|It explains why fewer tools needed tags this year.|Last year’s staff counted only flood damage.|A basement closure could account for some of the earlier delay.',
      'r-evaluate-args|Which finding would most strongly support keeping the desk?|Across comparable days, repairs speed up and entry waits stay steady.|On trial days with fewer visitors, the entrance line moves more quickly than before.|Volunteers report that minor repairs feel easier by the end of June.|The repair log shows more returned tools on Tuesdays than on Wednesdays.|The proposed comparison tests both the benefit and the possible cost.'),
    passage(`**An hour between shifts**   
A proposal from Ellis Grant, a supervisor at the fictional Pine Street Laundry

A hotel called last winter to ask why its blue towels had arrived at a restaurant across town. The answer sat in two places. On the morning crew’s clipboard, someone had noted that the hotel wanted deliveries at its side entrance. On the afternoon crew’s board, a driver had written that the side entrance at the restaurant was blocked. Both customers were listed by the name of the company that owned them. By the time a dispatcher put the pieces together, the restaurant had enough towels for a swimming pool.

At present the morning crew leaves at two and the afternoon crew starts at two. Messages travel by clipboard, board and, when someone remembers, a note under the telephone. We have been treating a change of shift as if it were a clean break in the work. A load that goes into a washer at ten minutes to two knows better.

In January we paid one dispatcher from each shift to spend an hour together on Fridays. They checked addresses on orders still in progress and agreed on a single written list of changes. During four Fridays with this arrangement, two deliveries out of two hundred went to the wrong address. During four Fridays in December, eight out of two hundred went astray. The total number of deliveries was identical, a comparison that looks unusually tidy on paper.

December orders, however, included gifts sent to temporary addresses. In January most orders went to regular customers. The two dispatchers also told me that the shared list was the part they found most useful. They spent the first fifteen minutes discussing unusual orders and much of the remaining time answering separate telephone calls. We may have purchased an hour when we needed only a quarter of one.

The payroll office estimates that a daily hour of overlap would cost more than we spent correcting delivery errors last year. That calculation covers drivers’ wages and fuel. It leaves out any future orders lost when a disappointed customer goes elsewhere. We have no reliable record of those losses, so I would hesitate to assign them a dollar value.

For the next six weeks, let us use a shared list every day. On alternating days, schedule fifteen minutes of conversation as well. Track the number of unfamiliar addresses, the number of errors and the time spent correcting them. If talking adds little to the written list, we can put the wages toward something else. If it catches mistakes that survive the list, we will know what those fifteen minutes buy.`,
      'r-tone-style|What effect does the swimming pool remark have?|It adds humor while illustrating the mistake.|It suggests that the restaurant can find a use for the delivery.|It blames the driver for ordering too many towels.|It explains the hotel’s unusual need for towels.|The exaggeration pictures the surplus of misplaced towels.',
      'r-figurative|What does the load that “knows better” illustrate?|Work continues across a shift boundary.|An unfinished order belongs to the crew that started it.|The crews use different washing methods.|Washers should be stopped at the shift change.|Giving the laundry a human judgment highlights unfinished work at two.',
      'r-vocab|In context, “overlap” means [[0]].|time when both shifts work together|a folded piece of fabric|a duplicated delivery|a disputed address|The payroll office is pricing shared working time.',
      'r-structure|Why follow the numerical comparison with a paragraph about gifts?|To qualify the apparent effect of the trial|To explain how dispatchers identified wrong deliveries|To show that January had fewer deliveries overall|To recommend scheduling trials only in December|Temporary addresses may have made December harder even without a scheduling difference.',
      'r-main-idea|What does Grant recommend testing?|Whether a short conversation improves a shared list|Whether an hour of conversation can replace written records|Whether new addresses cause every delivery error|Whether two dispatchers should work the entire shift together|The next trial varies conversation while retaining the list every day.',
      'r-inference|Which detail explains why the first error was plausible?|Both customers appeared under one company name.|The hotel and restaurant both requested a change of entrance.|Both crews worked together when the driver left.|The restaurant shared a side entrance with the hotel.|A shared name made the separate instructions easy to confuse.',
      'r-arguments|How many January deliveries were misdirected in the trial?|Two|Four|Eight|Fifteen|Two out of two hundred went to the wrong address.',
      'r-evaluate-args|Which cost did payroll omit?|Possible lost future business|Fuel for corrections|Drivers’ wages|Paid overlap|Grant distinguishes unrecorded customer losses from direct expenses.',
      'r-evaluate-args|Which result would most weaken the case for paid conversation?|Comparable days show equal error rates and correction times with or without talk.|On days with a discussion, the number of unfamiliar addresses rises but mistakes decline.|Dispatchers say that the shared list is easier to read after six weeks of use.|Errors fall equally in both groups but conversations shorten correction times.|If outcomes stay equal after accounting for address difficulty, the extra paid time has little demonstrated benefit.'),
    0,'workplace');
  reading('civic','informational',
    passage(`**The petition and the empty column**   
An original civic history essay about a fictional town archive

The first thing a visitor notices about the petition is the width of the paper. Unfolded, it runs the length of a small table. The second thing is the empty column. On the left, eighty-six people wrote their names beneath a request that the town build a bridge across the creek. On the right, a clerk ruled a matching set of lines beneath the heading “Objections.” Every line is blank.

A caption prepared for the town’s anniversary called the sheet evidence of unanimous support. For years that caption traveled with the petition to classrooms and public meetings. There was a pleasing symmetry to the story. The town spoke with one voice, the council listened, and a bridge appeared where neighbors had once waited for a ferry. A photograph of the opening ceremony seemed to complete the account.

The First Amendment to the United States Constitution protects the right to ask government to address grievances. A petition offers a way to exercise that right. It does not ordinarily require a canvasser to find everyone who disagrees, any more than a letter to a representative must include a second letter taking the opposite side. The distinction matters when a document designed to persuade becomes a document used to measure opinion.

A clerk’s notebook helps explain how this particular sheet circulated. For three Saturdays the petition rested on a counter at the grain exchange. The exchange stood beside the proposed northern end of the bridge. Farmers bringing wagons to market could sign while waiting for a receipt. Families who lived downstream and sold their produce in another county had little reason to visit the exchange.

Those families left other records. A letter printed in the county paper asked whether a new bridge would draw business away from a downstream settlement. Minutes from a public meeting recorded a request to repair the ferry instead. Neither source tells us how many people preferred the ferry. The letter establishes the existence of a concern, and the minutes show that an alternative reached the council. Together they give the empty column a different meaning.

The archive has kept the old caption in a drawer with the materials used to prepare the anniversary exhibit. Its replacement describes where the petition was displayed and directs visitors to the newspaper and the minutes. The old caption still has work to do. It tells a later reader how readily a community celebrating its past can mistake the voices preserved on one sheet for the voices of an entire town.`,
      'r-structure|Why does the opening emphasize the paper’s layout?|The blank space creates the central interpretive question.|The matching columns establish that both groups were equally represented.|The wide paper helps explain why the petition stayed at the exchange.|The lines document how the council counted a formal vote.|The empty column is the feature whose meaning changes with context.',
      'r-vocab|In this essay, “circulated” means [[0]].|was made available for signing|was paid as money|moved through pipes|was discarded|The notebook identifies where people encountered the sheet.',
      'r-purpose-pov|Which phrase signals the author’s distance from the original caption?|“a pleasing symmetry to the story”|“the width of the paper”|“three Saturdays”|“a counter at the grain exchange”|Calling attention to a satisfying story prepares the reader to question its simplicity.',
      'r-structure|How does the final paragraph return to the opening?|It shows how the same object can support a revised interpretation.|It argues that the clerk should have used separate sheets for each position.|It resolves the question by counting all downstream families.|It concludes that the petition should be withdrawn from display.|The petition remains unchanged while the explanation beside it changes.',
      'r-founding-docs|What distinction does the First Amendment discussion establish?|A protected request need not represent every opinion.|The right to petition requires an opportunity to record objections on the same page.|A successful petition must demonstrate agreement across neighborhoods.|The number of signatures determines whether a grievance is protected.|The right to present grievances does not impose survey requirements.',
      'r-inference|Why might downstream residents appear less often on the sheet?|Their usual market was elsewhere.|They had already submitted a separate petition to the council.|They usually sold their produce after the exchange closed.|The clerk recorded only residents who owned wagons.|The location favored those doing business at the grain exchange.',
      'r-arguments|What does the county letter establish directly?|Someone raised a concern about lost business.|The bridge had already reduced downstream sales.|Downstream merchants had agreed to support ferry repairs.|A majority wanted a bridge at a different site.|The writer asked about trade. One letter cannot establish majority opinion.',
      'r-compare-texts|How do the minutes add to the letter?|They document a specific alternative raised publicly.|They identify the author of the concern printed in the newspaper.|They confirm how much business the settlement lost.|They give the total number of people who used the ferry.|The request for ferry repairs supplies an alternative beyond the letter’s concern.',
      'r-evaluate-args|Which discovery would most strengthen the original claim of unanimity?|A complete household canvass recording support from every resident|A second petition with twice as many names from the grain exchange|A council resolution reporting that all members voted for construction|A newspaper story describing a large crowd at the bridge opening|A comprehensive independent record addresses missing voices directly.'),
    passage(`**Who is counted in “we”?**   
An original commentary for a fictional public library exhibit

In the entrance hall of our library hangs a copy of the United States Constitution. A reader who stops at the opening words encounters a speaker with a remarkably broad name. “We the People” sounds like an introduction, but it also poses a problem for anyone trying to describe a public decision. Who took part, through what process, and what can be said on behalf of those who stayed home?

The Preamble sets out purposes for the new government, among them justice and the general welfare. It does not supply a list of everyone who helped draft the document or a record of individual opinions. Its collective voice performs a different job. It locates the authority claimed for the government in a people rather than in a monarch. That distinction is easier to see if we compare the Preamble with a much smaller piece of public writing.

Last spring our library posted a sign announcing that the neighborhood had chosen longer Saturday hours. Beneath the announcement, a photograph showed a crowded room with nearly every hand raised. The room was indeed crowded. I was there, sitting on a windowsill, and I raised my own hand with considerable enthusiasm. I also helped write the announcement.

A week later a nurse who works alternate Saturdays asked when the choice had been made. The meeting had taken place on a Tuesday at noon. The nurse had been at work. So had the cooks in the school kitchen and the staff of the hardware store next door. A notice had appeared on the library door, where it was most likely to reach people who already used the building.

We checked the notes. Of sixty people present, fifty-two had supported longer Saturday hours. Six preferred a later closing time on weekdays. Two had asked for more information. The notes offered a strong reason to try Saturday hours and a poor reason to declare that the whole neighborhood had spoken. Both conclusions could stand at once.

The new sign gives the vote and the meeting date. It also invites comments by telephone, by mail and in person during a trial period. A tally of those comments will have limitations of its own. People with strong feelings may be especially likely to respond. Still, the next report will tell readers how the comments were collected. When we speak together, a few words about how we came together can make the difference between an invitation and a claim that the conversation is over.`,
      'r-structure|What is the function of the opening questions?|They introduce the issue of who can speak for a group.|They establish that voting is required for all public decisions.|They introduce a history of how libraries schedule meetings.|They question whether the Constitution should be on display.|The commentary repeatedly asks whose views are represented.',
      'r-vocab|What does “collective” mean in the second paragraph?|Speaking as a group|Stored for display|Repeated frequently|Expressed in secret|The author describes a voice that speaks for a people.',
      'r-purpose-pov|What does the author gain by admitting to writing the announcement?|Credibility as someone willing to examine a personal mistake|A basis for claiming that the announcement accurately represented all residents|Evidence that the library received independent advice|A reason to dismiss the nurse’s question as personal criticism|The writer includes personal responsibility in the criticism.',
      'r-structure|How does the last sentence develop the theme?|It contrasts inviting more voices with declaring a decision settled.|It treats collecting additional comments as a substitute for disclosing how the vote occurred.|It argues that a public invitation settles questions of representation.|It emphasizes reaching agreement before releasing the results.|The ending connects transparent process with an open conversation.',
      'r-founding-docs|What purpose does the author assign to the Preamble’s opening?|Identifying the people as the source of authority|Describing who attended the drafting convention|Recording which purposes attracted the most votes|Explaining how to measure support for a public policy|The author contrasts authority grounded in the people with authority grounded in a monarch.',
      'r-inference|What did the nurse’s question bring to light?|The meeting time limited who could attend.|The notice announced a vote on a different day.|The nurse had preferred weekday evenings to Saturdays.|The tally left out everyone who requested more information.|Several groups were at work during the midday meeting.',
      'r-arguments|Which statement is directly supported by the notes?|Most attendees supported longer Saturdays.|Most neighborhood workers preferred weekend service.|Six people voted against any extension of service.|Two people wanted the meeting rescheduled.|Fifty-two of sixty present supported the proposal.',
      'r-evaluate-args|Why might the new comments still be unrepresentative?|Strong opinions may make responses more likely.|The new channels still require a visit to the library.|The sign gives only the winning side of the tally.|People at the meeting are excluded from commenting.|The writer identifies voluntary response as a continuing limitation.',
      'r-compare-texts|What would the author most likely recommend for a school board announcing a survey result?|State who answered and how responses were gathered.|Publish the largest meeting’s outcome as the district view.|Summarize the winning position without describing the sample.|Wait to announce a result until every family agrees.|The library improves its report by identifying the process and the participants.'));

  reading('story','literary',
    passage(`**The last delivery**

When I came to collect the last crate, my father had already taken his name off the truck. A pale rectangle remained on the blue door. Around it the paint had faded almost to gray. He ran his thumb along the edge as if he might coax the two colors into agreement.

“Buyer coming today?” I asked.

“Tomorrow. Plenty of time for one delivery.”

The crate held twelve white cups for the diner at the end of River Road. For thirty years my father had delivered dishes to restaurants. He knew which doors stuck in wet weather and which cooks would insist you sit down for soup. I had spent my school vacations beside him, drawing little maps on the backs of invoices. Now I made maps for the county and he still gave me directions to my own apartment.

At the first intersection he pointed left. I turned right.

“New road,” I said. “Saves nine minutes.”

He studied the warehouses slipping past the window. The new road ran straight beside the railway, with a concrete wall between the pavement and the tracks. There was little to see except the occasional head of a passenger floating along the top of the wall. My father took the invoice from the dashboard and folded it into smaller and smaller squares.

At the diner, June lifted a cup to the light. “Same ones,” she said, pleased. She filled two and set a plate of toast between us. My father asked about her lemon tree. She asked about his knee. They took twenty minutes to settle whether the tree would survive another winter in its barrel.

On the way out June handed me a paper bag. “For the gentleman at the crossing,” she said.

I had forgotten him. On the old road a man in a green cap sold pears beside the railway crossing. My father always stopped there on his way home. Sometimes we bought fruit and sometimes the two men leaned against the truck and discussed the fortunes of a baseball team that had disappointed them both since childhood.

At the intersection I slowed down. My father reached toward the dashboard, where the invoice lay folded into a square no bigger than a postage stamp. He opened it carefully and smoothed it against his leg.

“Which way?” he asked.

I handed him a pencil. “Show me where the turn is.”

He drew the river first, a crooked line across the back of the bill. Then came the railway, the crossing and a tiny tree with three enormous pears. We sat there until the driver behind us gave a short, impatient tap on the horn.`,
      'r-figurative|What does the pale rectangle suggest?|A long-standing identity is being removed.|The father has repainted the door for a new customer.|The buyer wants a different color for the truck.|The narrator plans to restore the old lettering.|The unfaded area records the years a business name covered the paint.',
      'r-character|Why mention that the narrator makes maps professionally?|It makes the father’s constant directions gently ironic.|It establishes why the narrator must measure the new road for work.|It explains why the narrator left the county as a child.|It suggests the father is preparing for a career in mapping.|A professional mapmaker still receives directions to a familiar home.',
      'r-tone-style|What effect comes from describing floating passenger heads?|The view seems strange and disconnected from people.|The journey seems crowded with familiar faces from childhood.|The railway appears more inviting than the diner.|The narrator seems worried about the safety of the train.|The wall hides everything except a fragment of each traveler.',
      'r-structure|How does the final drawing echo the narrator’s childhood?|The father now draws on an invoice as the child once did.|The narrator again sketches directions while the father drives.|The father repeats the route he used to take to school.|The narrator completes an unfinished assignment for the county.|The repeated material links the final trip to earlier summers.',
      'r-inference|Which detail best suggests that the father feels uneasy on the new route?|He repeatedly folds the invoice.|He asks about June’s lemon tree.|He takes time to remove the lettering before the sale.|He agrees to finish one last order.|The repeated small action follows his silent look at the unfamiliar view.',
      'r-plot|What prompts the narrator to remember the pear seller?|June’s bag for the man at the crossing|The discussion about winter and the tree|The sight of a passenger above the wall|The father taking out the folded bill|June names the crossing as she hands over the bag.',
      'r-character|Which detail shows that the father’s visits extend beyond business?|He knows about June’s lemon tree.|He has an invoice.|He delivers white cups.|He plans to sell the truck.|The tree is a personal topic unrelated to the order.',
      'r-theme|Which contrast best supports the theme?|Nine minutes saved versus time spent renewing friendships|The faded door versus the brighter paint under the lettering|The diner’s familiar cups versus the buyer’s new truck|The railway wall versus the driver’s impatient horn|The shortcut saves time while leaving valued visits out of the journey.',
      'r-inference|Why does the narrator most likely ask for a map at the end?|To let the father guide a meaningful part of the trip|To check whether the shortcut appears on the county’s new map|To distract the father from the upcoming truck sale|To identify a faster route back to the apartment|The narrator knows maps and remembers the crossing. Asking signals a change in priorities.'),
    passage(`**A room for the piano**

Marta measured the doorway twice and wrote the number on her wrist. Thirty-one inches. The piano was thirty inches deep if you took off the handles, and the man who had come to move it said he could manage the turn. He was less confident about the stairs.

“Leave it here,” her brother said. “The new tenants might like it.”

Leo had been saying this about everything in their mother’s apartment. The tenants might like a cracked lamp, a tin of buttons, a clock that announced every hour with a cough. By the end of the afternoon Marta had begun to picture the tenants as unusually patient people with a fondness for repairs.

She opened the piano bench. Inside, beneath the exercises she had practiced as a child, lay a stack of programs from the little theater on Birch Street. Each had a date in their mother’s careful handwriting and a small star beside a name in the cast. The names changed from program to program. Marta recognized a neighbor, the woman who ran the corner shop and a boy who had once carried groceries upstairs for tips.

“She played for rehearsals,” Leo said.

“Mother?”

“Every Wednesday. Who did you think taught me those songs?”

Marta had moved away before Leo finished school. On her Sunday calls their mother had reported the price of oranges, a leak in the kitchen and the progress of a stubborn patch of basil. Marta had always asked the same question at the end. Anything else? Her mother had always said that was plenty.

The mover called from the hall. He needed a decision before his next job. Marta looked at the number on her wrist. She had cleared a space in her dining room, between the radiator and the table, where the piano would fit if nobody sat at the far end.

“Does the theater still have a piano?” she asked.

“It has a keyboard with two dead keys.”

Leo picked up the telephone. While he talked, Marta sat on the bench and tried the first few bars of an exercise. Her fingers found the notes slowly, like people feeling their way through a room after the lights go out. From the hall the mover began to hum a tune that followed her left hand.

By the time Leo hung up, she had found the ending. He gave her a thumbs-up and asked whether she wanted the programs.

“Keep them in the bench,” she said. Then she took the pencil from behind the mover’s ear and wrote the address on her wrist, just below the number.`,
      'r-tone-style|How does Marta’s imagined portrait of the tenants affect the tone?|It gently mocks Leo’s solution to clearing the apartment.|It suggests that Marta is seriously considering Leo’s advice.|It conveys relief that someone will repair the belongings.|It shifts blame for the clutter to the incoming tenants.|The list of damaged objects makes the imagined patience humorous.',
      'r-figurative|What does the comparison of fingers to people in darkness convey?|Uncertainty while recovering a familiar skill|A fear of performing exercises in front of an audience|A desire to reproduce the theater’s atmosphere|A frustration with the piano’s broken keys|Her fingers move slowly as she searches for remembered notes.',
      'r-structure|How do the two marks on Marta’s wrist frame the story?|The first concerns physical fit and the second a new destination.|The first points to the theater and the second confirms its dimensions.|The first records a deadline and the second a change of schedule.|Both reflect Marta’s efforts to make room at home.|The address reflects a decision based on new knowledge.',
      'r-character|Why include the details of Sunday calls?|To show how much Marta missed despite regular contact|To suggest the mother deliberately concealed her work from both children|To explain why Marta learned the rehearsal songs|To show that Leo rarely visited the apartment|Routine household updates left the theater work unmentioned.',
      'r-inference|What most strongly suggests the mother followed many performers’ progress?|She starred different names in dated programs.|She kept her daughter’s piano exercises in the bench.|She described the progress of a plant each week.|She asked a neighbor for help carrying groceries.|The changing names show attention to different cast members over time.',
      'r-plot|What discovery changes the direction of the conversation?|The programs in the bench|The damaged lamp|The old exercises under the seat|The measurement on Marta’s wrist|The programs lead Leo to explain their mother’s rehearsal work.',
      'r-character|Who knew about the Wednesday rehearsals before the move?|Leo|Only Marta|The new tenants|The mover alone|Leo explains the schedule to his surprised sister.',
      'r-theme|Which detail best supports the idea that music connects strangers?|The mover hums along with Marta.|The programs list several people Marta already knew.|Leo remembers learning songs as a child.|Marta recognizes the first few bars of an exercise.|The mover joins the music without a formal invitation.',
      'r-inference|Where is the piano most likely going, and why?|The theater, where it can replace a damaged keyboard|The dining room, where Marta had already cleared space by the radiator|The apartment, where Leo expects the tenants to use it|The shop, where a former cast member now works|The question about the theater, Leo’s call and the new address point to a donation.'));
  reading('report','informational',
    passage(`**A quieter count of birds**   
An original science feature about a simulated field project

Before sunrise on the first Sunday in May, a dozen volunteers spread out along the old railway trail. At each of twelve marked posts, one person stood still for ten minutes and wrote down every bird species seen or heard. A week later the volunteers returned with pocket recorders. This time they left the devices running at the posts and went for breakfast.

The recorders won, at least by the measure that first appeared in the park newsletter. Volunteers identified twenty species during their visits. People listening to the recordings later identified thirty-one. The newsletter suggested that the park could replace its annual walk with a row of small machines and come away with a better picture of the birds living along the trail.

That recommendation caught the attention of a retired sound engineer named Bea Lewis. She asked to borrow the recordings and the field sheets. The machines, she discovered, had recorded for an hour at each post. A listener could replay a faint call half a dozen times, slow it down and ask a friend for another opinion. A volunteer in the field had ten minutes and one chance to catch a sound before it faded.

Lewis cut a ten-minute segment from the beginning of each recording. She asked a second group of listeners to identify species using only those segments. They found eighteen. Among the species missing from their list was a hawk that three volunteers had seen circling silently above the trail the previous week. A microphone pointed at the sky would have had little to say about that hawk.

The shorter recordings do not settle the matter. A storm passed through the valley between the two Sundays. Some birds may have moved on. Others may have arrived. Even if the weather had stayed mild, comparing two dates in spring introduces a complication at a time when migration can change the population overnight.

This year the park plans to put a recorder beside each volunteer and start both counts at the same instant. Listeners will examine the first ten minutes separately from the remaining fifty. Volunteers will mark each identification as a sighting, a sound or both. The park can then ask two questions that the newsletter folded into one. How well does each method work in the same ten minutes? And what does an extra fifty minutes of listening add?

Lewis has volunteered for the early shift again. She likes a machine that can wait patiently beside a post for an hour, she says. She also likes looking up.`,
      'r-structure|What does the opening establish?|Two different ways of gathering observations|A simultaneous trial of two counting techniques|A disagreement over how to identify a bird call|A final decision about the timing of future walks|One visit uses observers and the next uses recorders.',
      'r-vocab|What does “segments” mean here?|Selected portions of recordings|Sections of the marked railway trail|Categories of migrating species|Intervals between the two walks|Lewis extracts ten minutes from each hour.',
      'r-tone-style|What is suggested by “at least by the measure” in paragraph two?|The initial conclusion depends on how success is defined.|The author suspects the listeners reported more birds than they heard.|The machines needed adjustments before the first count.|The volunteers had already settled on a standard of accuracy.|The qualifier signals that other comparisons may give different results.',
      'r-structure|Why end with Lewis liking to look up?|It recalls the silent hawk and a strength of human observers.|It suggests that Lewis would prefer to study migration from a hilltop.|It reveals her confidence that the new method will confirm the newsletter.|It suggests that she considers the recordings unnecessary.|The closing line recalls what a microphone misses.',
      'r-main-idea|Which claim best summarizes the article?|A fair comparison requires separating method from observation time and conditions.|The number of species recorded in an hour justifies replacing the annual walk.|Shortening the recordings proved that observers identify more species under all conditions.|The best way to measure migration is to count birds on successive Sundays.|The revised plan addresses both unequal duration and different dates.',
      'r-arguments|How many species did listeners identify in the shorter samples?|18|20|31|12|The second group found eighteen in the initial ten-minute segments.',
      'r-inference|What advantage did listeners have beyond recording duration?|They could replay uncertain calls.|They could choose which Sunday would have the most birds.|They could move to different posts during recording.|They could confirm every sound with a sighting.|Listeners could slow and repeat a sound.',
      'r-evaluate-args|Why is the storm important to the argument?|Bird populations may have differed between dates.|The park had to shorten the recording period to protect its machines.|It explains why all hawks left the valley before the count.|Volunteers missed the second walk because of the storm.|A population change could affect counts independently of method.',
      'r-compare-texts|How does the revised study differ from the newsletter recommendation?|It tests the methods together before replacing either.|It replaces observers at some posts to reduce staffing costs.|It compares full recordings only with shorter recordings.|It assigns volunteers and machines to separate weeks again.|Recorders will operate beside observers at the same time.',
      'r-evaluate-args|Which result would most strongly support using both methods?|Observers repeatedly add silent species while recordings add faint calls.|Both methods produce identical lists at every post during the first ten minutes.|Recordings include every species the walkers saw plus several others.|Listeners and observers agree on which post had the greatest variety.|Distinct, reliable contributions give a reason to combine the methods.'),
    passage(`**The price of an empty seat**   
An original feature about a fictional county bus service

Route Six carries an average of eight passengers on its last trip of the evening. The bus has forty seats. At a county hearing last month, a speaker held up a drawing of a bus with thirty-two empty squares and asked why the public should pay to carry so much air. The drawing appeared on the front page of the local paper the next morning.

It was an effective picture of a single trip. It was a less effective picture of the choices people make before they board a bus. A passenger who expects to work late may drive to the office in the morning if there is any chance of being stranded there at night. The mere presence of a late bus could help fill an earlier one, even on a day when the passenger finishes work on time.

The transit office tried to measure that effect when road construction forced it to suspend the last trip for three weeks in March. Morning boardings on Route Six fell from an average of two hundred per weekday to one hundred and seventy. On a nearby route that kept its evening service, morning boardings fell from two hundred to one hundred and ninety. Both routes served offices that closed for a week of renovations during the construction period.

A survey offered another clue. Drivers handed cards to morning riders after the late trip returned. Of the hundred people who mailed a card back, thirty said they sometimes depended on having a late option. The cards were anonymous, so the office could not tell whether those thirty were the same people who had stopped riding in March. People who never returned to the bus received no cards at all.

Operating the late trip costs the county two hundred dollars a night in wages and fuel. Canceling it would save much of that amount. The county would also lose fares from the eight evening riders and perhaps from others traveling earlier. How large that second loss might be remains the most expensive unanswered question in the debate.

Before the board draws a permanent line through the timetable, it could try a smaller vehicle on the last run. The county already owns two vans that sit idle after seven. A trial would need to track maintenance, driver pay and the number of riders turned away on unusually busy nights. A van with ten seats could look wonderfully efficient on an average night and leave a family waiting at the curb on another.`,
      'r-structure|What role does the drawing play in the article?|It presents a simple argument the author goes on to complicate.|It establishes that the county loses money on every morning journey.|It illustrates the proposed change to a smaller vehicle.|It summarizes the passenger survey completed after construction.|The empty squares frame a claim about waste that later paragraphs examine.',
      'r-vocab|What does “suspend” mean in paragraph three?|Stop temporarily|Hang above the street|Extend permanently|Raise the fare|The trip was interrupted for three weeks and later returned.',
      'r-purpose-pov|Which phrase most clearly expresses caution about the proposal for vans?|“leave a family waiting at the curb”|“sit idle after seven”|“look wonderfully efficient”|“a permanent line through the timetable”|The image shows a human consequence of insufficient capacity.',
      'r-structure|How does the second paragraph broaden the issue?|It connects an evening schedule to decisions made in the morning.|It contrasts the price of driving with the cost of a morning bus ticket.|It identifies construction as the reason riders fear being stranded.|It explains how much money the county loses on each trip.|The example shows how a fallback trip may influence earlier ridership.',
      'r-main-idea|Which statement best expresses the central argument?|Average evening occupancy alone cannot establish the full value of the trip.|The March decline proves that the county would lose money by canceling the last trip.|The survey establishes that thirty passengers ride the late bus every evening.|Using smaller vehicles would settle the budget question without further study.|The author considers earlier fares and peak demand alongside empty seats.',
      'r-arguments|How far did average morning boardings fall on Route Six?|30|10|20|170|Subtract 170 from the earlier 200.',
      'r-inference|Why include the nearby route?|To estimate how much decline might occur without losing evening service|To calculate the number of Route Six passengers who switched to the other service|To establish that office renovations caused the entire decline on both routes|To demonstrate that both routes had the same evening ridership|The nearby route kept its late trip while sharing some disruptions.',
      'r-evaluate-args|Which group did the card survey systematically miss?|Former riders who never came back|Riders who mailed cards|Morning passengers who received cards|Morning riders who used the late bus occasionally|Cards went only to people riding after service resumed.',
      'r-arguments|What assumption connects cancellation to lower morning fares?|Some morning riders depend on a late return option.|Drivers would collect fewer fares on each remaining trip by lowering prices.|Everyone who rides in the morning returns on the last bus.|A morning fare costs more than an evening fare.|The argument depends on a possible change in earlier travel decisions.',
      'r-evaluate-args|Which record would most directly test whether ten seats are enough?|Passenger demand for each individual night, including riders left behind|The total number of passengers carried over the year divided by operating days|The maximum number of passengers on the busiest morning trip|The number of people who reported sometimes needing a return option|An average hides occasional peaks. Recording unmet demand reveals capacity failures.'));

  const extra={
    modifier:'r-modifiers|Complete the sentence. Covered in fresh paint, [[0]].|the sign needed time to dry|we waited for the sign to dry|the crew waited indoors|I watched the sign dry|Place the object covered in paint immediately after the opening phrase.',
    verb:'r-verbs|Yesterday, the driver [[0]] a replacement part to the shop.|brought|bring|bringing|brings|Yesterday calls for the past tense of bring.',
    pronoun:'r-pronouns|The repair team returned the tool to [[0]] original case.|its|it’s|its’|their|The singular tool takes the possessive its. The apostrophe would form a contraction.',
    link:'r-transitions|Several jobs require a license. [[0]], drivers must hold a commercial license for this route.|For example|However|Otherwise|Meanwhile|The second sentence illustrates the general statement.',
    agreement:'r-subject-verb|Neither of the conference rooms [[0]] enough chairs for the group.|has|have|having|are having|Neither is singular here, so use has.'
  };
  function edit(name,section,a,b){
    add(name,2,2,[a,b,extra[name]].filter(Boolean),{section,context:'workplace'});
  }
  edit('agreement',0,
    'r-subject-verb|Complete the notice. Each of the supply bins [[0]] a new label.|needs|need|have needed|needing|The singular subject each takes needs. The nearby plural bins is inside a prepositional phrase.',
    'r-subject-verb|Complete the update. The list of approved vendors [[0]] on the shared drive.|is|are|have been|being|List is the singular subject. Vendors describes the contents.');
  edit('comma',0,
    'r-punctuation|Choose the correct wording for a memo. [[0]] please return your badge.|Before you leave,|Before, you leave|Before you, leave|Before you leave:|A comma separates the introductory dependent clause from the request.',
    'r-punctuation|Choose the best punctuation. Our only driver, [[0]] will call you.|Malik,|Malik|Malik:|Malik.|The name adds nonessential information about the only driver. Close the phrase with a second comma.');
  edit('link',0,
    'r-transitions|The printer has paper and plenty of ink. [[0]], it will not print a test page.|Nevertheless|For example|Consequently|Similarly|The failure contrasts with the apparently adequate supplies.',
    'r-transitions|The freezer failed overnight. [[0]], the kitchen had to discard its ice cream.|As a result|In contrast|For instance|Likewise|The second sentence describes a consequence of the first.');
  edit('verb',0,
    'r-verbs|By the time the truck arrived yesterday, we [[0]] the boxes.|had packed|will pack|have pack|packing|Past perfect places packing before another completed past event.',
    'r-verbs|Since the branch opened in May, we [[0]] over 300 cards, and we are still issuing more.|have issued|will issue|issuing|has issued|The interval extends to the present and we takes have.');
  edit('modifier',2,
    'r-modifiers|Choose the clearest completion. After inspecting the roof, [[0]].|the crew reported a leak|a leak was reported|the report showed a leak|a leak appeared in the report|The crew performed the inspection, so it must follow the introductory phrase.',
    'r-modifiers|Choose the clearest wording. While updating the schedule, [[0]].|I noticed a conflict|a conflict appeared to me|the schedule had a conflict|a conflict was noticed|The person updating the schedule must be the subject.');
  edit('style',2,
    G.sortItem('r-editing-style','Sort each phrase by whether it repeats the same meaning unnecessarily.',['advance planning ahead','next week','current inventory','return back'],'Redundant','Concise','Planning ahead already looks forward. Return already means go back. The other modifiers specify time.'),
    G.sortItem('r-editing-style','Sort the phrases for a plain-language notice.',['each and every applicant','all visitors','the original receipt','a final last warning'],'Redundant','Concise','Each and every repeats the same emphasis. Final and last also overlap. All and original supply useful distinctions.'));
  edit('pronoun',2,
    'r-pronouns|Complete the instruction. Please send the final schedule to Rae and [[0]].|me|I|my|mine|The object of to takes the object form me. Read the sentence without “Rae and” to check the phrase.',
    'r-pronouns|Complete the memo. The damaged cartons are on the dock. Please photograph [[0]] before pickup.|them|it|they|theirs|Cartons is plural and photograph needs an object pronoun.');
  edit('boundary',2,
    'r-sentences|Choose a complete, correctly joined sentence. [[0]]|The gate is locked, but the desk is open.|The gate is locked, the desk is open.|Although the gate is locked.|The gate is locked the desk is open.|A comma and coordinating conjunction join the two independent clauses.',
    'r-sentences|Which sentence is complete and correctly punctuated? [[0]]|Because the file was large, I sent a link.|Because the file was large.|The file was large, I sent a link.|I sent a link the file was large.|The opening reason needs an independent clause. A comma marks the boundary.');
  function correction(parts,answer,explain) {
    const lines=parts.map((word,i)=>'<g data-hs="'+word+'" tabindex="0" transform="translate(5 '+(i*38)+')"><rect width="265" height="32" rx="5" fill="#e2eef7"/><text x="12" y="22">'+word+'</text></g>');
    return {lesson:'r-usage',type:'hotspot',stem:'Read the notice from top to bottom. Select the line with an incorrect word.',svg:'<svg viewBox="0 0 280 155" role="group" aria-label="Four lines of a notice">'+lines.join('')+'</svg>',answer,explain};
  }
  edit('usage',2,
    correction(['All visitors','must show there passes','to the receptionist','before entering.'],'must show there passes','Use their to show that the passes belong to visitors. There refers to a place.'),
    correction(['The warehouse','will change','it’s opening hours','next month.'],'it’s opening hours','Use its for possession. The contraction it’s would mean it is or it has.'));
  const essay=(title,a,b,sample)=>({essay:{title,prompt:'Read both fictional arguments about '+title.toLowerCase()+'. Decide which position is better supported. Explain how the reasoning and evidence in both sources support your judgment. Organize your response in paragraphs and use specific details from both texts. Allow time to revise.',passages:[{title:a[0],text:a[1]},{title:b[0],text:b[1]}],sample}});
  add('essay',0,3,[
    essay('Replacing parking spaces with trees',
      ['Planning office testimony',`The town should replace twelve parking spaces on Cedar Avenue with six shade trees and benches. During a four-week trial, removable shade structures and benches occupied those spaces. Staff counted pedestrians at both ends of the block on the same weekdays and at the same hours during the trial and the preceding four weeks. Average daily foot traffic rose from 320 to 400. On nearby Elm Street, where no structures were installed, the count rose from 300 to 315.

A shaded bench gives people a place to rest between shops. Sixty of ninety people interviewed at the benches said that they planned to visit another store before leaving. We cannot tell how much they spent, and young trees will take years to provide the shade of a canopy. We propose keeping temporary shades until the trees mature.

Staff also counted vacant spaces in the public lot around the corner at noon and at four. At least eighteen spaces were open at each count. Keep the existing accessible spaces and loading zones on Cedar. Monitor parking during the first summer and publish the results.`],
      ['Merchants’ letter',`A parking space in front of a business is an invitation to stop. Take away twelve invitations and people will keep driving. At our monthly breakfast, seven of the nine owners present said that customers had complained about parking during the trial. One customer told me she drove around twice before finding a place near my window. Customers carrying large purchases cannot easily walk from the public lot.

The planning office counted people passing through. A person sitting on a bench might have brought lunch from home. A person at a parking meter has already decided to stop. We should count actual purchases before making a permanent change.

For fifteen years my store has relied on customers who know they can pull up outside. Other towns have planted trees in large pots without removing parking. We can put pots beside our shop doors and leave the street as it is. I believe every store would see better sales under that plan.`],
      `The planning office gives the stronger case for trying the change on Cedar Avenue. Its evidence measures both a possible benefit and the problem the merchants fear. The merchants raise a good question about sales, but their proposal for keeping all the spaces rests largely on what they expect customers to do.

The comparison with Elm Street makes the pedestrian counts useful. Traffic rose by eighty people a day on Cedar and by only fifteen on Elm. A general increase in people walking downtown might explain some of Cedar’s gain. The smaller increase nearby makes it harder to attribute the entire gain to that trend. Counting on matching weekdays and at matching hours also reduces the risk of comparing a busy weekend with a quiet morning.

The merchants rightly distinguish a visitor from a buyer. Even the sixty people who planned another stop might have spent nothing. The letter would be stronger if the owners had compared receipts during the trial with receipts from the earlier weeks. Seven owners hearing complaints shows that parking frustrated some customers, but it gives no indication of how many sales were lost. A customer might complain while completing a purchase.

The town’s parking counts address a different part of the issue. Eighteen vacancies could accommodate the twelve displaced cars at the times observed. They do not establish that a customer carrying a bulky purchase can manage the walk. Retaining loading zones offers a partial answer. I would also want evening counts before treating noon and four as representative.

Finally, the planning office recognizes a weakness in its own demonstration. A young tree cannot duplicate a canopy immediately, so temporary shade is part of the proposal. The merchants provide no comparable test of their prediction that pots will increase sales. With sales records added to the proposed monitoring, the town’s plan offers the more convincing path forward.`),
    essay('Paying for weekend museum admission',
      ['Director’s column',`I propose making the museum free every weekend. When we opened the doors without charge for our anniversary Saturday, 1,200 people came through. A normal Saturday draws 400. Families lined up before we opened, and the café sold out of sandwiches. The day showed what happens when we remove a price barrier.

A local foundation paid for live music, a visiting illustrator and extra advertising that weekend. Those attractions helped, but the main attraction was surely the word free. In our online poll, 94 percent of respondents agreed that museums should welcome everyone. I expect those supporters to contribute generously at a donation box.

We currently charge five dollars per visitor. If attendance triples, we need less than two dollars per person in donations to replace admission income. Increased café sales should cover the extra staffing. The anniversary was the most joyful day of my career. We should give every weekend that same energy.`],
      ['Treasurer’s report',`Start with one free Saturday each month and review after six months. The anniversary was a special event. We have a closer comparison from eight ordinary Saturdays last fall. We alternated free and paid dates, kept the same exhibitions and advertised all eight dates in the same places. Free Saturdays averaged 650 visitors and $780 in donations. Paid Saturdays averaged 400 visitors and $2,000 in admissions. Both figures exclude café sales.

On free days, café profit after food and staffing costs rose by $180 per day. Extra gallery staffing cost $140. Together those changes recover only $40 of the $1,220 gap between admissions and donations. Our education fund has $7,200 available for an access trial. Six free days at last fall’s average cost would fit that budget.

Fall visitors may differ from summer visitors, and some families may have waited for a free date instead of paying the previous week. Record attendance, contributions and staffing across the entire month. Ask first-time visitors how they heard about the program before deciding whether to expand it.`],
      `Both writers want more people to visit the museum. The treasurer makes the better argument about how much free admission the museum can afford. The director’s most striking number comes from a celebration that would be difficult to reproduce every week.

The anniversary drew three times the normal crowd. That is evidence that the museum can attract a large audience under favorable conditions. It tells us less about which condition mattered. Music, a visiting illustrator and extra publicity all arrived with the free tickets. The director acknowledges these attractions but offers no evidence for ranking the ticket price above them. The poll asks about welcoming visitors, which requires much less commitment than making a donation.

The treasurer compares eight ordinary Saturdays with similar advertising and exhibitions. On the free days attendance rose from 400 to 650, a substantial gain that still falls far short of tripling. The donations average $1.20 per visitor. At that rate even 1,200 visitors would contribute only $1,440 toward the usual $2,000. The director’s calculation about two dollars per person is reasonable as a goal, but the ordinary weekends give us evidence about actual giving.

The café illustrates another difference between the arguments. Selling out sounds impressive, yet food and labor cost money. The report counts profit and subtracts the extra gallery wages. That leaves only $40 to reduce the daily gap. The remaining $1,180 multiplied by six comes to $7,080, just within the available fund. A small increase in costs could use up the cushion.

The treasurer also identifies a possible weakness in the comparison. Visitors might shift a paid visit to a nearby free day. Tracking complete months would help show whether the museum reaches additional people. This willingness to test a limited proposal against both attendance and spending makes the report more persuasive.`)
  ],{section:1});
})(window.GED);
