/* Extra practice · Social Studies Unit 3. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u3-history.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------------------------------------------------------------- ss-colonial */
  P('ss-colonial', [
    {
      type: 'mc',
      skill: 'Compare impacts of the Columbian Exchange',
      stimulus: 'Historical summary: Maize (corn) and cassava, both first grown in the Americas, spread to West and Central Africa in the 1500s and 1600s. Sweet potatoes and maize also became common in parts of China. Historians link these hardy, high-calorie crops to population growth in Africa, Asia and Europe in the centuries after 1492.',
      stem: 'Which conclusion is best supported by the summary?',
      choices: [
        'European farmers carried maize and cassava from Africa to the Americas.',
        'Crops first grown in the Americas raised food supplies in Africa and Asia.',
        'The Columbian Exchange changed diets in the Americas but nowhere else.',
        'American crops slowed population growth by replacing older food crops.'
      ],
      answer: 1,
      hint: 'Check where the crops were first grown and where they spread.',
      why: [
        'This reverses the direction: maize and cassava began in the Americas.',
        'Correct: the summary links American crops to more food and population growth in the Eastern Hemisphere.',
        'The summary describes changes in Africa, China and Europe.',
        'The summary says populations grew, not that growth slowed.'
      ],
      explain: 'The Columbian Exchange moved plants, animals and diseases in **both** directions. Maize, cassava and sweet potatoes from the Americas became staple foods in Africa and Asia, and historians connect them to population growth there.'
    },
    {
      type: 'multi',
      skill: 'Compare impacts of the Columbian Exchange',
      stem: 'Which of these were carried from the Eastern Hemisphere (Europe, Africa or Asia) to the Americas after 1492? Select all that apply.',
      choices: ['Cattle', 'Tomatoes', 'Sugarcane', 'Smallpox', 'Tobacco', 'Wheat'],
      answer: [0, 2, 3, 5],
      hint: 'Sort by where each plant, animal or disease existed before 1492.',
      why: [
        'Correct: cattle were brought to the Americas by Europeans.',
        'Tomatoes were first grown in the Americas and traveled east to Europe.',
        'Correct: sugarcane came from Asia by way of Europe and was planted in the Caribbean starting in 1493.',
        'Correct: smallpox came from the Eastern Hemisphere and devastated Indigenous peoples.',
        'Tobacco was native to the Americas and became a major export to Europe.',
        'Correct: Europeans brought wheat to the Americas.'
      ],
      explain: 'Cattle, sugarcane, smallpox and wheat moved **west** to the Americas. Tomatoes and tobacco were American plants that moved **east**. Sugarcane matters because it led to Caribbean sugar plantations worked by enslaved people.'
    },
    {
      type: 'mc',
      skill: 'Compare impacts of the Columbian Exchange',
      stimulus: 'Historical summary: Spanish colonists on Hispaniola forced Taíno people to work in gold mines and fields. Within about 50 years after 1492, epidemics of smallpox and measles, together with forced labor and violence, had nearly destroyed the Taíno population. As sugar plantations spread in the 1500s, Spanish and Portuguese colonists increasingly bought enslaved Africans as workers.',
      stem: 'Which sequence of causes and effects does the summary best support?',
      choices: [
        'Sugar plantations spread first, and they created the Old World diseases that then started the slave trade.',
        'Enslaved Africans carried smallpox to the islands, which ended the colonists\' demand for any Taíno labor.',
        'Taíno workers stayed numerous enough that colonists never needed to import other workers for their sugar fields.',
        'Disease and forced labor devastated Indigenous workers, so colonists turned to enslaved Africans for plantation labor.'
      ],
      answer: 3,
      hint: 'Put the events in order: what happened to the Taíno first, and what did colonists do next?',
      why: [
        'Plantations did not create the diseases; the diseases arrived with Europeans.',
        'The summary credits epidemics brought after 1492, not enslaved Africans, and colonists still wanted labor.',
        'The summary says the Taíno population was nearly destroyed.',
        'Correct: Indigenous population collapse plus growing plantations increased demand for enslaved African labor.'
      ],
      explain: 'The summary describes a chain: Eastern Hemisphere diseases and forced labor caused the Taíno population to collapse. As sugar plantations expanded, colonists replaced lost Indigenous labor with enslaved Africans. This links the Columbian Exchange to the Atlantic slave trade.'
    },
    {
      type: 'dropdown',
      skill: 'Connect colonial geography to regional economies',
      stimulus: '**Practice letter (invented):** *A planter writes to a London merchant, 1745* — "Your ships sail up our broad tidewater river and load hogsheads of tobacco at my own wharf. We have little need of a great market town, for the river brings the market to my door."',
      stem: 'The letter describes the [[0]] Colonies, where [[1]] help explain why few large port cities developed there.',
      blanks: [
        { options: ['New England', 'Middle', 'Southern'], answer: 2 },
        { options: ['navigable rivers reaching individual plantations', 'rocky harbors suited to shipbuilding', 'fertile valleys producing surplus wheat'], answer: 0 }
      ],
      hint: 'Which region grew tobacco, and how did the river affect where goods were loaded?',
      explain: 'Tobacco planting points to the **Southern Colonies**. Deep tidewater rivers let ocean ships load crops at plantation docks, so the region developed fewer large trading cities than New England or the Middle Colonies.'
    },
    {
      type: 'mc',
      skill: 'Connect colonial geography to regional economies',
      stimulus: `**Practice climate table (invented, rounded):** *Average frost-free growing season, 1700s*

| Colonial region | Growing season (days) |
|---|---|
| New England | 140 |
| Middle Colonies | 180 |
| Southern Colonies | 250 |`,
      stem: 'Which conclusion is best supported by the table and what you know about colonial economies?',
      choices: [
        'The long Southern growing season suited labor-intensive cash crops such as rice and tobacco.',
        'New England\'s short season made it the colonies\' leading exporter of grain.',
        'The Middle Colonies had the longest season, so they specialized in indigo.',
        'The length of the growing season had little effect on what colonists farmed.'
      ],
      answer: 0,
      hint: 'Which region has the most days for crops to grow?',
      why: [
        'Correct: the South had the longest season, which supported plantation cash crops.',
        'New England had the shortest season and relied more on fishing, timber and trade.',
        'The table shows the Southern Colonies, not the Middle Colonies, with the longest season, and indigo was a Southern crop.',
        'Climate strongly shaped each region\'s economy.'
      ],
      explain: 'The Southern Colonies\' roughly 250-day season let planters grow tobacco, rice and indigo for export. The Middle Colonies\' moderate season suited wheat. New England\'s short season and rocky soil pushed colonists toward fishing, shipbuilding and trade.'
    },
    {
      type: 'fill',
      skill: 'Trace triangular trade and labor systems',
      stimulus: `**Practice population table (invented, rounded):** *Southern Colonies, 1750*

| Group | Population |
|---|---|
| Total population | 600,000 |
| Enslaved people | 240,000 |`,
      stem: 'According to the practice table, what percent of the Southern Colonies\' population was enslaved in 1750?',
      answer: [40],
      unit: '%',
      hint: 'Divide the part by the total, then multiply by 100.',
      explain: '240,000 ÷ 600,000 = 0.40, and 0.40 × 100 = **40%**. A share this large shows how heavily the plantation economy depended on enslaved labor.'
    },
    {
      type: 'mc',
      skill: 'Trace triangular trade and labor systems',
      stimulus: '**Practice ship log (invented):** *Sloop* Endeavor, *home port Newport, Rhode Island, 1762* — Leg 1: Sailed to the Gold Coast of West Africa carrying 90 barrels of Newport rum. Leg 2: Exchanged rum for captive Africans and carried them to Jamaica. Leg 3: Sold the captives and loaded molasses for Newport\'s distilleries.',
      stem: 'How did this route tie New England\'s economy to slavery even though relatively few enslaved people worked on New England farms?',
      choices: [
        'New England merchants avoided the slave trade by selling their goods only in London.',
        'New England farms depended on enslaved labor for most of their wheat harvests.',
        'New England rum bought captives in Africa, and molasses from slave plantations kept the distilleries running.',
        'The route carried enslaved Caribbean workers north to crew New England fishing fleets.'
      ],
      answer: 2,
      hint: 'Follow the rum and the molasses through all three legs.',
      why: [
        'The log shows trade with West Africa and Jamaica, not London.',
        'New England\'s economy was built on trade, fishing and small farms, not wheat plantations.',
        'Correct: New England distilleries both supplied the trade and depended on slave-grown molasses.',
        'The log shows captives sold in Jamaica, not brought to New England.'
      ],
      explain: 'Rum distilled in New England was traded for captive Africans, who were carried across the Middle Passage to the Caribbean. Molasses from Caribbean sugar plantations, worked by enslaved people, returned to New England to make more rum. Merchants profited from slavery without large plantations at home.'
    },
    {
      type: 'mc',
      skill: 'Trace triangular trade and labor systems',
      stimulus: '**Practice pamphlet (invented):** *A London merchant, 1720* — "Colonies are of value to this kingdom only so far as they send us the raw goods we lack and buy the finished goods our workshops make. A colony that makes for itself what England could sell it robs the mother country."',
      stem: 'Which colonial activity would the author most likely oppose?',
      choices: [
        'Colonists shipping raw tobacco to English ports',
        'English workshops selling cloth to colonial shops',
        'Laws requiring colonial goods to travel on English ships',
        'Colonists building iron mills to make tools for sale in other colonies'
      ],
      answer: 3,
      hint: 'Mercantilism wanted colonies to supply raw materials and buy finished goods.',
      why: [
        'Sending raw goods to England is exactly what the author wants.',
        'Selling English goods in the colonies benefits the mother country.',
        'Shipping rules like the Navigation Acts supported mercantilism.',
        'Correct: colonial manufacturing would compete with English workshops.'
      ],
      explain: 'Under **mercantilism**, colonies existed to enrich the mother country. They exported raw materials and bought English manufactured goods. Colonial iron tools would replace English products, so the author would oppose them. Parliament\'s Iron Act of 1750 limited new colonial iron mills for this reason.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-revolution */
  P('ss-revolution', [
    {
      type: 'mc',
      skill: 'Analyze founding claims in primary documents',
      stimulus: `*Two grievances against King George III, from the Declaration of Independence (July 4, 1776)*

> He has kept among us, in times of peace, Standing Armies without the Consent of our legislatures.

> For imposing Taxes on us without our Consent:`,
      stem: 'Which British actions do these grievances most directly refer to?',
      choices: [
        'French attacks on frontier farms during the French and Indian War',
        'Congress\'s failure to raise money under the Articles of Confederation',
        'Spanish control of shipping on the Mississippi River',
        'Taxes such as the Stamp Act and British troops kept in the colonies after 1763'
      ],
      answer: 3,
      hint: 'Both grievances accuse the king and Parliament of acting without colonial consent.',
      why: [
        'France was Britain\'s enemy in that war, and the Declaration accuses the king.',
        'The Articles were written after the Declaration, so they cannot be its grievance.',
        'Spain is not the target of the Declaration\'s complaints.',
        'Correct: Parliament taxed the colonies and stationed troops there after 1763 without colonial approval.'
      ],
      explain: 'After the French and Indian War, Britain kept about 10,000 troops in North America and taxed the colonies (Stamp Act, Townshend Acts) to pay war costs. Colonists had no representatives in Parliament, so they called these actions taxation and military rule **without consent**.'
    },
    {
      type: 'dropdown',
      skill: 'Trace how British taxes led to colonial resistance',
      stem: 'In 1767 the [[0]] taxed glass, paint, paper, lead and tea imported into the colonies. In 1770, the same year British soldiers killed five colonists in the [[1]], Parliament repealed most of these duties after colonial boycotts hurt British merchants, but it kept the tax on [[2]].',
      blanks: [
        { options: ['Stamp Act', 'Townshend Acts', 'Intolerable Acts'], answer: 1 },
        { options: ['Boston Tea Party', 'Boston Massacre', 'Battle of Lexington'], answer: 1 },
        { options: ['paper', 'glass', 'tea'], answer: 2 }
      ],
      hint: 'The tax Parliament kept became the target of a famous 1773 protest.',
      explain: 'The **Townshend Acts** (1767) taxed imported goods. Boycotts led Parliament to repeal most of them in 1770, the year of the **Boston Massacre**. Parliament kept the tax on **tea** to assert its right to tax the colonies, which set up the 1773 Boston Tea Party.'
    },
    {
      type: 'mc',
      skill: 'Trace how British taxes led to colonial resistance',
      stimulus: `**Practice sources (invented):**
- *Broadside A, printed by Boston patriots, March 1770:* "Soldiers fired without cause upon peaceful citizens, murdering five in a bloody massacre."
- *Report B, by a British officer, March 1770:* "A mob pelted our sentries with ice, stones and clubs, and the men fired only when they believed their lives in danger."`,
      stem: 'Which conclusion about these two sources is best supported?',
      choices: [
        'Broadside A must be more reliable than Report B, because its authors lived in Boston and knew the town well.',
        'Report B must be completely accurate, because a British officer was present and had official duties.',
        'Each source reflects its author\'s side, so a historian should compare both with other evidence such as trial testimony.',
        'The two sources agree on every important detail of how the shooting started.'
      ],
      answer: 2,
      hint: 'What does each author want readers to believe?',
      why: [
        'Living nearby does not remove the patriots\' strong motive to stir anger.',
        'Being present does not remove the officer\'s motive to defend his soldiers.',
        'Correct: both are one-sided, so other evidence is needed to judge what happened.',
        'They disagree on whether the crowd attacked first.'
      ],
      explain: 'Each source has a clear purpose: the broadside rallies opposition to British troops, and the officer defends his men. Historians compare such accounts with other evidence. At the real trials, defended by John Adams, most of the soldiers were acquitted after witnesses described a threatening crowd.'
    },
    {
      type: 'fill',
      skill: 'Trace how British taxes led to colonial resistance',
      stimulus: `**Practice trade table (invented, rounded):** *Value of British goods shipped to the colonies*

| Year | Value |
|---|---|
| 1768 (before the boycott) | £2.0 million |
| 1769 (during the non-importation boycott) | £1.2 million |`,
      stem: 'By what percent did the value of British goods shipped to the colonies fall from 1768 to 1769?',
      answer: [40],
      unit: '%',
      hint: 'Find the drop, then divide by the starting value.',
      explain: 'Drop: £2.0 million − £1.2 million = £0.8 million. Percent decrease: 0.8 ÷ 2.0 = 0.40 = **40%**. A loss this size helps explain why British merchants pressured Parliament to repeal most of the Townshend duties.'
    },
    {
      type: 'mc',
      skill: 'Explain why the Articles of Confederation failed',
      stimulus: `*Article II, Articles of Confederation (ratified 1781)*

> Each state retains its sovereignty, freedom, and independence, and every power, jurisdiction, and right, which is not by this Confederation expressly delegated to the United States, in Congress assembled.`,
      stem: 'How did this principle contribute to the weakness of the national government?',
      choices: [
        'It gave Congress broad power to tax citizens directly.',
        'States kept every power not expressly given to Congress, so Congress could not force them to pay taxes or follow common trade rules.',
        'It created a strong president who could veto state laws.',
        'It abolished the state governments in favor of one national legislature.'
      ],
      answer: 1,
      hint: 'Who keeps the power when the document is silent?',
      why: [
        'Congress under the Articles could only request money from the states.',
        'Correct: with sovereignty kept by the states, Congress had few powers it could enforce.',
        'The Articles created no national executive at all.',
        'Article II says the states keep their sovereignty.'
      ],
      explain: 'Article II reserved to the states every power not **expressly** delegated. Because Congress was never given power to tax or regulate trade, it could only ask the states for money, and states set their own trade rules. The 1787 Constitution fixed this by granting those powers to Congress directly.'
    },
    {
      type: 'multi',
      skill: 'Explain why the Articles of Confederation failed',
      stem: 'Which statements describe weaknesses of the national government under the Articles of Confederation? Select all that apply.',
      choices: [
        'Congress could not levy taxes directly on citizens.',
        'Each state\'s votes in Congress were based on its population.',
        'Amendments required the approval of all 13 states.',
        'There was no national executive to enforce laws.',
        'Congress could draft citizens directly into a large national army.'
      ],
      answer: [0, 2, 3],
      hint: 'Under the Articles, each state had one vote and Congress depended on the states.',
      why: [
        'Correct: Congress could only request money from the states.',
        'Each state had one vote regardless of size.',
        'Correct: a single state could block any amendment.',
        'Correct: there was no president to carry out national laws.',
        'Congress relied on state militias and had no power to draft.'
      ],
      explain: 'The Articles gave Congress no power to tax, no executive branch and no national courts, and changes needed **unanimous** approval. Each state had **one vote**. These gaps led to the 1787 Constitutional Convention.'
    },
    {
      type: 'mc',
      skill: 'Explain why the Articles of Confederation failed',
      stimulus: 'Historical summary: The Northwest Ordinance of 1787, passed by Congress under the Articles of Confederation, created a government for the territory north of the Ohio River. It set steps for new states to join the Union as equals of the original thirteen, banned slavery in the territory, and encouraged public education.',
      stem: 'A student writes, "The government under the Articles accomplished nothing." Which evidence best challenges this claim?',
      choices: [
        'Congress under the Articles forced every state to pay its full share of the war debt.',
        'A national army created by the Articles quickly ended Shays\'s Rebellion.',
        'The Articles created the federal court system still used today.',
        'Congress set up an orderly process for creating new, equal states in the Northwest Territory.'
      ],
      answer: 3,
      hint: 'Use the summary, and check each choice against what Congress could actually do.',
      why: [
        'Congress could not force states to pay, which was a central weakness.',
        'Massachusetts militia, paid partly by private donors, put down the rebellion.',
        'Federal courts were created under the Constitution, not the Articles.',
        'Correct: the Northwest Ordinance was a lasting achievement of the Articles government.'
      ],
      explain: 'Despite its weaknesses, the Confederation Congress passed the **Northwest Ordinance**, which became the model for how territories became states. The other choices describe powers the Articles government lacked.'
    },
    {
      type: 'mc',
      skill: 'Analyze founding claims in primary documents',
      stimulus: `*Article III, Articles of Confederation (ratified 1781)*

> The said States hereby severally enter into a firm league of friendship with each other...

*Opening of the Preamble, U.S. Constitution (1787)*

> We the People of the United States, in Order to form a more perfect Union...`,
      stem: 'What does the contrast between these two openings show?',
      choices: [
        'The Constitution grounds its authority in the people as a whole, while the Articles described an alliance among separate states.',
        'Both documents say that the states, not the people, are the source of national authority.',
        'The Articles created a closer union than the Constitution did.',
        'The Preamble lists the specific powers given to Congress.'
      ],
      answer: 0,
      hint: 'Compare who is acting in each sentence: "the said States" or "We the People."',
      why: [
        'Correct: "We the People" signals a government created by the people, not just a league of states.',
        'The Preamble names the people, not the states.',
        'A "more perfect Union" was meant to be stronger than the league.',
        'The Preamble states purposes; Article I lists Congress\'s powers.'
      ],
      explain: 'The Articles called the union a **league of friendship** among sovereign states. The Constitution begins with **"We the People,"** claiming authority from the people of the whole nation. This supported a stronger national government that could act directly on citizens.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-expansion */
  P('ss-expansion', [
    {
      type: 'mc',
      skill: 'Evaluate territorial growth and its human costs',
      stimulus: `*From John L. O'Sullivan, "Annexation," United States Magazine and Democratic Review (July–August 1845)*

> ...the fulfilment of our manifest destiny to overspread the continent allotted by Providence for the free development of our yearly multiplying millions.`,
      stem: 'What justification for expansion does the author use?',
      choices: [
        'A legal argument based on the 1803 purchase treaty with France',
        'A warning that expansion would worsen conflict over slavery',
        'A claim that God intended Americans to spread across the continent as their population grew',
        'A demand for overseas naval bases to protect trade with Asia'
      ],
      answer: 2,
      hint: 'Look at the words "Providence" and "yearly multiplying millions."',
      why: [
        'The excerpt does not mention a treaty or purchase.',
        'The excerpt celebrates expansion and does not warn about slavery.',
        'Correct: "Providence" means divine will, and the growing population is the stated need.',
        'Overseas bases were a later (1890s) imperialist argument, not a continental one.'
      ],
      explain: 'O\'Sullivan coined **"manifest destiny"**: the belief that Providence (God) intended the United States to spread across North America to make room for its growing population. The phrase ignores the Native nations and Mexican citizens already living on that land.'
    },
    {
      type: 'drag',
      skill: 'Evaluate territorial growth and its human costs',
      stem: 'Drag each description to the territory it matches.',
      items: [
        'Bought from France, roughly doubling the size of the nation',
        'Divided with Britain at the 49th parallel by treaty',
        'Transferred by the Treaty of Guadalupe Hidalgo after a war',
        'Bought from Mexico for a southern railroad route'
      ],
      targets: [
        { label: 'Louisiana Purchase (1803)', answer: [0] },
        { label: 'Oregon Country (1846)', answer: [1] },
        { label: 'Mexican Cession (1848)', answer: [2] },
        { label: 'Gadsden Purchase (1853)', answer: [3] }
      ],
      hint: 'Two were purchases; check which country sold each one.',
      explain: 'The **Louisiana Purchase** came from France. The **Oregon** treaty with Britain set the border at the 49th parallel. The **Mexican Cession** followed the Mexican-American War. The **Gadsden Purchase** bought a strip of land from Mexico for a southern railroad route.'
    },
    {
      type: 'mc',
      skill: 'Evaluate territorial growth and its human costs',
      stimulus: 'Historical summary: The 1848 Treaty of Guadalupe Hidalgo promised that Mexican citizens who stayed in the ceded lands could become U.S. citizens and that their property would be protected. California\'s Land Act of 1851 then required owners to prove their old Spanish and Mexican land grants before a federal commission and in the courts. Many Californio families spent years and large legal fees defending their titles, and many lost much of their land to debts, lawyers and settlers.',
      stem: 'What does this summary show about the human costs of U.S. expansion?',
      choices: [
        'The treaty\'s promises did not prevent many Mexican Americans from losing land under new U.S. legal processes.',
        'Mexican residents were required to leave California after 1848.',
        'The Land Act returned all Spanish land grants to Native nations.',
        'Californio families gained more land under U.S. rule than they had held under Mexico.'
      ],
      answer: 0,
      hint: 'Compare what the treaty promised with what happened under the 1851 law.',
      why: [
        'Correct: costly legal challenges stripped many families of land despite the treaty.',
        'The treaty let residents stay and become citizens.',
        'Land went mostly to new settlers, lawyers and lenders, not Native nations.',
        'The summary says many lost land.'
      ],
      explain: 'A promise on paper did not guarantee protection in practice. The burden of proving titles in U.S. courts cost many **Californios** their land, one of the human costs of the Mexican Cession.'
    },
    {
      type: 'mc',
      skill: 'Connect transportation changes to settlement',
      stimulus: 'Historical summary: The Erie Canal opened in 1825, linking the Hudson River at Albany to Lake Erie at Buffalo. Shipping a ton of freight between Buffalo and New York City soon cost roughly 90 percent less than hauling it by wagon. Towns grew along the canal, and settlers poured into the Great Lakes region.',
      stem: 'What was a major effect of the Erie Canal?',
      choices: [
        'It shifted Midwestern trade away from New York toward New Orleans.',
        'It made shipping Midwestern farm goods east far cheaper, helping New York City become the nation\'s leading port.',
        'It ended the need for further railroad construction in the Northeast.',
        'It mainly carried gold seekers to California in 1849.'
      ],
      answer: 1,
      hint: 'Follow the route: where did goods from the Great Lakes now flow?',
      why: [
        'The canal pulled trade toward New York, away from the Mississippi route.',
        'Correct: cheap water transport tied Great Lakes farms to New York City.',
        'Railroads soon expanded across the region anyway.',
        'The canal ran across New York State, far from California.'
      ],
      explain: 'By cutting freight costs dramatically, the **Erie Canal** connected Great Lakes farms to the Atlantic through New York City. It spurred settlement of the Old Northwest and helped make New York the country\'s busiest port.'
    },
    {
      type: 'fill',
      skill: 'Connect transportation changes to settlement',
      stimulus: `**Practice population table (invented, rounded):** *Non-Native population of California*

| Year | Population |
|---|---|
| 1848 (before gold was widely known) | 15,000 |
| 1852 | 225,000 |`,
      stem: 'According to the practice table, the 1852 population was how many times the 1848 population?',
      answer: [15],
      hint: 'Divide the later population by the earlier one.',
      explain: '225,000 ÷ 15,000 = **15**. Growth this fast shows how the Gold Rush pulled migrants by ship and overland trail, which helped California qualify for statehood by 1850.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze how expansion worsened the slavery debate',
      stem: 'In 1846 the [[0]] proposed banning slavery in any land won from Mexico. It passed the House but failed in the Senate. Four years later, the Compromise of 1850 admitted [[1]] as a free state.',
      blanks: [
        { options: ['Wilmot Proviso', 'Missouri Compromise', 'Kansas-Nebraska Act'], answer: 0 },
        { options: ['Kansas', 'California', 'Missouri'], answer: 1 }
      ],
      hint: 'The first measure was proposed during the Mexican-American War; the state joined right after the Gold Rush.',
      explain: 'The **Wilmot Proviso** (1846) never became law, but it split Congress along sectional lines. The Compromise of 1850 admitted **California** as a free state and let other parts of the Mexican Cession decide by popular sovereignty.'
    },
    {
      type: 'mc',
      skill: 'Analyze how expansion worsened the slavery debate',
      stimulus: 'Historical summary: The Free Soil Party, formed in 1848, campaigned under the slogan "Free Soil, Free Speech, Free Labor, and Free Men." It opposed allowing slavery into the western territories. Many members were not abolitionists; they mainly wanted western land reserved for free white farmers and workers.',
      stem: 'Which statement best describes the Free Soil Party\'s position?',
      choices: [
        'It demanded the immediate abolition of slavery in every state.',
        'It supported popular sovereignty so each territory could choose for itself.',
        'It opposed slavery\'s spread into the territories, though many members did not seek to end it in the South.',
        'It wanted Kansas admitted as a slave state to keep the Senate balanced.'
      ],
      answer: 2,
      hint: 'The summary separates stopping the spread of slavery from abolishing it.',
      why: [
        'The summary says many members were not abolitionists.',
        'Popular sovereignty could allow slavery into a territory, which Free Soilers opposed.',
        'Correct: the party focused on keeping slavery out of the West.',
        'Free Soilers opposed new slave territory.'
      ],
      explain: '**Free soil** meant keeping slavery out of the territories, not necessarily abolishing it where it existed. Its ideas later helped shape the Republican Party, whose opposition to slavery\'s expansion alarmed the South.'
    },
    {
      type: 'mc',
      skill: 'Analyze how expansion worsened the slavery debate',
      stimulus: 'Historical summary: Before 1850 the Union had 15 free states and 15 slave states, giving each side 30 senators. California\'s admission as a free state in 1850 made the count 16 free states and 15 slave states. Most western land still available for new states lay in regions poorly suited to plantation agriculture.',
      stem: 'Why did many Southern leaders view California\'s admission as a threat?',
      choices: [
        'California\'s admission automatically abolished slavery in Texas.',
        'Slave states would lose all of their seats in the House of Representatives.',
        'The Missouri Compromise line was extended to the Pacific Ocean.',
        'Free states would now hold a Senate majority, weakening the South\'s power to block antislavery measures.'
      ],
      answer: 3,
      hint: 'Count senators before and after 1850.',
      why: [
        'Each state set its own laws; Texas remained a slave state.',
        'House seats depend on population and were not removed.',
        'Extending the line was proposed but was not part of the 1850 Compromise.',
        'Correct: 32 free-state senators to 30 slave-state senators ended the balance.'
      ],
      explain: 'The Senate had been the South\'s safeguard because each section held an equal number of seats. With 16 free states, free-state senators outnumbered slave-state senators **32 to 30**, and future western states seemed likely to be free.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-civil-war */
  P('ss-civil-war', [
    {
      type: 'mc',
      skill: 'Analyze catalysts and opposing wartime resources',
      stimulus: `*From Abraham Lincoln's "House Divided" speech, Illinois Republican State Convention (June 16, 1858)*

> A house divided against itself cannot stand. I believe this government cannot endure, permanently half slave and half free. I do not expect the Union to be dissolved—I do not expect the house to fall—but I do expect it will cease to be divided. It will become all one thing or all the other.`,
      stem: 'What does Lincoln predict in this excerpt?',
      choices: [
        'The Union would soon be dissolved by secession.',
        'Slavery would remain permanently in the South alongside free states.',
        'The nation could not stay split between slavery and freedom and would become all one or the other.',
        'Congress would immediately abolish slavery in every state.'
      ],
      answer: 2,
      hint: 'Read the sentence beginning "I do not expect the Union to be dissolved."',
      why: [
        'Lincoln says directly that he does not expect the Union to be dissolved.',
        'He says the government cannot endure permanently half slave and half free.',
        'Correct: he predicts the division will end one way or the other.',
        'He makes a prediction, not a call for immediate abolition by Congress.'
      ],
      explain: 'Lincoln gave this speech while running for the U.S. Senate against Stephen Douglas. Many white Southerners read it as a sign that Republicans meant to end slavery eventually, which deepened sectional fear before the 1860 election.'
    },
    {
      type: 'mc',
      skill: 'Analyze catalysts and opposing wartime resources',
      stimulus: 'Historical summary: In October 1859, abolitionist John Brown led about 20 men in a raid on the federal armory at Harpers Ferry, Virginia, hoping to arm enslaved people for an uprising. U.S. Marines captured him, and Virginia hanged him that December. Some Northern writers praised him as a martyr, while Southern newspapers warned that Northerners wanted to start slave revolts.',
      stem: 'Why did the raid deepen the divide between North and South?',
      choices: [
        'Northern and Southern leaders jointly condemned Brown, easing tensions.',
        'Many white Southerners saw the raid as proof that Northerners would encourage slave uprisings, while some Northerners honored Brown.',
        'The raid freed thousands of enslaved people across Virginia.',
        'The raid persuaded Congress to repeal the Fugitive Slave Act.'
      ],
      answer: 1,
      hint: 'Compare the reactions described in the last sentence.',
      why: [
        'The summary shows sharply different reactions, not joint condemnation.',
        'Correct: opposite reactions to Brown hardened each side\'s fears.',
        'The raid failed quickly and freed no large numbers of people.',
        'The Fugitive Slave Act stayed in force until the war.'
      ],
      explain: 'The raid failed, but Northern praise for Brown convinced many white Southerners that the North threatened their safety and slavery itself. That fear made secession more appealing after Lincoln\'s election a year later.'
    },
    {
      type: 'fill',
      skill: 'Analyze catalysts and opposing wartime resources',
      stimulus: `*Electoral votes in the presidential election of 1860*

| Candidate | Electoral votes |
|---|---|
| Abraham Lincoln (Republican) | 180 |
| John C. Breckinridge (Southern Democrat) | 72 |
| John Bell (Constitutional Union) | 39 |
| Stephen A. Douglas (Northern Democrat) | 12 |`,
      stem: 'How many more electoral votes did Lincoln win than the other three candidates combined?',
      answer: [57],
      hint: 'Add the three other candidates\' votes first.',
      explain: '72 + 39 + 12 = 123. Then 180 − 123 = **57**. Lincoln won a clear majority almost entirely from free states. He was not even on the ballot in most Southern states, which convinced the Deep South it had lost its voice in national politics.'
    },
    {
      type: 'mc',
      skill: 'Trace how Union war goals expanded to emancipation',
      stimulus: `*From President Abraham Lincoln's letter to newspaper editor Horace Greeley (August 22, 1862)*

> My paramount object in this struggle is to save the Union, and is not either to save or to destroy slavery. If I could save the Union without freeing any slave I would do it, and if I could save it by freeing all the slaves I would do it; and if I could save it by freeing some and leaving others alone I would also do that.`,
      stem: 'According to the letter, what was Lincoln\'s main war aim in August 1862?',
      choices: [
        'Ending slavery everywhere, even if it cost the Union',
        'Keeping slavery legal in every state to win back Southern support',
        'Recognizing Confederate independence in order to end the war',
        'Saving the Union, using whatever policy on slavery would best achieve it'
      ],
      answer: 3,
      hint: 'Find the phrase "paramount object."',
      why: [
        'He says his object is not either to save or to destroy slavery.',
        'He lists freeing some or all enslaved people as acceptable options.',
        'Saving the Union is the opposite of recognizing the Confederacy.',
        'Correct: preserving the Union came first, and slavery policy was a means to that end.'
      ],
      explain: 'In August 1862, Lincoln framed slavery policy as a tool for saving the Union. A month later, after Antietam, he issued the preliminary Emancipation Proclamation. Freeing some enslaved people became a way to weaken the Confederacy, and the war\'s aims expanded.'
    },
    {
      type: 'dropdown',
      skill: 'Trace how Union war goals expanded to emancipation',
      stem: 'After the Union victory at [[0]] in September 1862, Lincoln announced the preliminary Emancipation Proclamation. Once the war had an antislavery purpose, Britain, which had already abolished slavery in its empire, became less likely to [[1]]. Permanent, nationwide abolition still required the [[2]].',
      blanks: [
        { options: ['Antietam', 'Gettysburg', 'Fort Sumter'], answer: 0 },
        { options: ['send troops to help the Union', 'recognize the Confederacy', 'ban cotton imports'], answer: 1 },
        { options: ['14th Amendment', '13th Amendment', 'Compromise of 1877'], answer: 1 }
      ],
      hint: 'The battle came in 1862, before Gettysburg. A proclamation was a war measure, not a permanent constitutional change.',
      explain: '**Antietam** (September 17, 1862) gave Lincoln the victory he wanted before announcing emancipation. An antislavery war made it harder for Britain to **recognize the Confederacy**. Because the proclamation was a wartime order, the **13th Amendment** (1865) was needed to end slavery everywhere.'
    },
    {
      type: 'mc',
      skill: 'Evaluate Reconstruction amendments and their setbacks',
      stimulus: `*15th Amendment, Section 1 (ratified 1870)*

> The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude.

Historical note: Women's rights leaders Elizabeth Cady Stanton and Susan B. Anthony opposed the amendment's final wording.`,
      stem: 'Based on the text, why did these women\'s rights leaders object?',
      choices: [
        'It did not bar voting discrimination on account of sex, so women could still be excluded.',
        'It allowed states to deny the vote on account of race.',
        'It abolished slavery without paying former owners.',
        'It granted citizenship only to people born after 1870.'
      ],
      answer: 0,
      hint: 'List the three grounds the amendment names. What is missing?',
      why: [
        'Correct: the amendment names race, color and previous servitude but not sex.',
        'The amendment forbids denying the vote on account of race.',
        'Abolition was the 13th Amendment, and the text says nothing about owners.',
        'Citizenship was addressed by the 14th Amendment, not this text.'
      ],
      explain: 'The 15th Amendment protected voting rights against discrimination by race, color or previous condition of servitude. It left out **sex**, so states could still bar women from voting. That split the women\'s movement and was not fixed until the 19th Amendment (1920).'
    },
    {
      type: 'multi',
      skill: 'Evaluate Reconstruction amendments and their setbacks',
      stem: 'Which developments helped bring Reconstruction to an end or weakened its protections? Select all that apply.',
      choices: [
        'Withdrawal of federal troops from the South after the Compromise of 1877',
        'Violence by the Ku Klux Klan and similar groups against Black voters and officials',
        'The Freedmen\'s Bureau expanding its schools across the South through the 1890s',
        'Northern attention shifting to economic problems after the Panic of 1873',
        'A federal law guaranteeing farmland to every freed family'
      ],
      answer: [0, 1, 3],
      hint: 'Two of the choices describe things that never happened.',
      why: [
        'Correct: removing troops left Black Southerners without federal protection.',
        'Correct: terror campaigns kept many Black citizens from voting.',
        'The Bureau was shut down by 1872.',
        'Correct: the depression turned many Northern voters away from Reconstruction.',
        'No such law passed; most freed families never received land.'
      ],
      explain: 'Violence, a long economic depression after 1873, shrinking Northern support and the **Compromise of 1877** ended federal Reconstruction. The Freedmen\'s Bureau closed early, and land redistribution never happened. Those failures left many families dependent on sharecropping.'
    },
    {
      type: 'fill',
      skill: 'Evaluate Reconstruction amendments and their setbacks',
      stimulus: `**Practice sharecropper account (invented):** *Year-end settlement, 1870*

| Item | Amount |
|---|---|
| Family's half share of the cotton crop, sold | $120 |
| Charges at the landowner's store for seed, tools and food, plus interest | $135 |`,
      stem: 'After the crop is settled, how many dollars does the family still owe the landowner?',
      answer: [15],
      unit: 'dollars',
      hint: 'Subtract the crop money from the store charges.',
      explain: '$135 − $120 = **$15** still owed. Debt carried into the next year bound many sharecropping families to the same landowner, limiting the freedom the 13th Amendment had promised.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-industrial */
  P('ss-industrial', [
    {
      type: 'mc',
      skill: 'Connect industrial inventions to urban growth',
      stimulus: 'Historical summary: In 1854, Elisha Otis publicly demonstrated a passenger-safe elevator with a brake that stopped it from falling if the cable snapped. In 1885, Chicago\'s Home Insurance Building used an iron-and-steel frame, rather than thick stone walls, to carry its weight. Within two decades, offices in many large cities rose ten to twenty stories.',
      stem: 'How did these innovations change American cities?',
      choices: [
        'They pushed factories and offices out of cities into rural areas.',
        'They mainly helped farmers store grain on the Great Plains.',
        'They slowed urban growth by making buildings costlier than farmland.',
        'They let cities grow upward, packing more offices and workers into downtowns.'
      ],
      answer: 3,
      hint: 'What does a safe elevator plus a strong frame make possible?',
      why: [
        'The innovations concentrated business in cities.',
        'The summary describes city office buildings, not farm storage.',
        'Tall buildings let more activity fit on expensive city land.',
        'Correct: steel frames and safe elevators made skyscrapers practical.'
      ],
      explain: 'Steel-frame construction and safe elevators made **skyscrapers** possible. Cities could grow vertically, so more businesses and workers fit into crowded downtowns during rapid urbanization.'
    },
    {
      type: 'mc',
      skill: 'Connect industrial inventions to urban growth',
      stimulus: 'Historical summary: In 1888, Frank Sprague\'s electric streetcar system opened in Richmond, Virginia. Within about fifteen years, most large U.S. cities had electric trolley lines reaching several miles beyond downtown.',
      stem: 'Which change in city life most likely resulted?',
      choices: [
        'Workers now had to live within walking distance of their jobs.',
        'Middle-class families could live in new neighborhoods farther out and ride to work downtown.',
        'Cities stopped growing because travel became too expensive.',
        'Railroads between cities were abandoned in favor of trolleys.'
      ],
      answer: 1,
      hint: 'Streetcars extended how far people could travel each day.',
      why: [
        'Streetcars freed people from living within walking distance.',
        'Correct: trolley lines created "streetcar suburbs."',
        'Cities kept growing rapidly.',
        'Intercity railroads kept expanding; trolleys served local trips.'
      ],
      explain: 'Electric streetcars let people commute several miles cheaply. New **streetcar suburbs** grew along the lines, and cities spread outward while downtowns stayed the center of work and shopping.'
    },
    {
      type: 'fill',
      skill: 'Connect industrial inventions to urban growth',
      stimulus: `**Practice census table (invented, rounded):** *Population of a Midwestern rail and steel city*

| Year | Population |
|---|---|
| 1870 | 300,000 |
| 1900 | 1,700,000 |`,
      stem: 'By how many people did the city\'s population increase from 1870 to 1900?',
      answer: [1400000, '1.4 million'],
      unit: 'people',
      hint: 'Subtract the earlier population from the later one.',
      explain: '1,700,000 − 300,000 = **1,400,000** people. Growth like this came from rural migrants and immigrants drawn by factory, rail and steel jobs.'
    },
    {
      type: 'mc',
      skill: 'Analyze immigration shifts, nativism, and labor conflicts',
      stimulus: 'Historical summary: On May 4, 1886, at a Chicago rally in Haymarket Square supporting an eight-hour workday, someone threw a bomb at police. The explosion and the gunfire that followed killed several officers and civilians. Eight anarchists were convicted, although the evidence never showed who threw the bomb. Membership in the Knights of Labor, which many Americans linked to the violence, fell sharply in the following years.',
      stem: 'What effect did the Haymarket Affair have on the labor movement?',
      choices: [
        'Public opinion turned against unions, and the Knights of Labor declined.',
        'Congress immediately passed an eight-hour-day law for all workers.',
        'Employers recognized the Knights of Labor as the voice of all workers.',
        'Anarchist groups gained wide public support across the country.'
      ],
      answer: 0,
      hint: 'Read the last sentence of the summary.',
      why: [
        'Correct: many Americans blamed organized labor, and the Knights lost members.',
        'A national eight-hour standard for most workers came only in 1938.',
        'The summary shows the Knights losing strength.',
        'The affair increased public fear of anarchists.'
      ],
      explain: 'After Haymarket, many Americans connected unions with violence and radicalism. The **Knights of Labor** declined, and the more cautious **American Federation of Labor** became the leading labor organization.'
    },
    {
      type: 'drag',
      skill: 'Analyze immigration shifts, nativism, and labor conflicts',
      stem: 'Drag each description to the labor organization or event it matches.',
      items: [
        'Welcomed skilled and unskilled workers, including women and Black workers, in the 1880s',
        'A federation of skilled craft unions focused on wages, hours and conditions',
        'Steelworkers fought Pinkerton guards hired by a Carnegie plant manager',
        'A factory fire that killed 146 garment workers and led to new safety laws'
      ],
      targets: [
        { label: 'Knights of Labor', answer: [0] },
        { label: 'American Federation of Labor (AFL)', answer: [1] },
        { label: 'Homestead Strike (1892)', answer: [2] },
        { label: 'Triangle Shirtwaist Fire (1911)', answer: [3] }
      ],
      hint: 'One group was open to nearly all workers; another organized by skilled craft.',
      explain: 'The **Knights of Labor** organized broadly across skill, gender and race. Samuel Gompers\'s **AFL** united skilled trades. At **Homestead**, manager Henry Clay Frick brought in Pinkerton guards, and violence broke out. The **Triangle Shirtwaist** fire in New York led to new workplace safety laws.'
    },
    {
      type: 'mc',
      skill: 'Analyze immigration shifts, nativism, and labor conflicts',
      stimulus: 'Historical summary: The Immigration Act of 1924 limited yearly immigration from each European country to 2 percent of the number of people from that country living in the United States in 1890. Most Italian, Polish, Greek and Eastern European Jewish immigrants had arrived after 1890.',
      stem: 'Why did lawmakers base the quotas on the 1890 census rather than a later one?',
      choices: [
        'The 1890 census was the most recent census available in 1924.',
        'Using 1890 figures increased immigration from Asia.',
        'An earlier census sharply cut quotas for Southern and Eastern Europeans, reflecting nativist pressure.',
        'Using 1890 figures raised total immigration above prewar levels.'
      ],
      answer: 2,
      hint: 'Which groups were small in the United States in 1890?',
      why: [
        'Censuses in 1900, 1910 and 1920 had already been taken.',
        'The 1924 law barred nearly all immigration from Asia.',
        'Correct: the 1890 base favored Northern and Western Europeans.',
        'The law was designed to reduce immigration.'
      ],
      explain: 'Groups that came mostly after 1890 had small 1890 populations, so they received tiny quotas. The choice reflected **nativist** fears about "new" immigrants from Southern and Eastern Europe.'
    },
    {
      type: 'dropdown',
      skill: 'Evaluate Progressive reforms and constitutional amendments',
      stem: 'To weaken party bosses, Progressive reformers such as Wisconsin governor Robert La Follette promoted the [[0]], which let voters choose their party\'s candidates. The [[1]] let citizens put a proposed law on the ballot by petition, and the [[2]] let voters remove an elected official before the end of the term.',
      blanks: [
        { options: ['direct primary', 'referendum', 'recall'], answer: 0 },
        { options: ['recall', 'initiative', 'direct primary'], answer: 1 },
        { options: ['initiative', 'direct primary', 'recall'], answer: 2 }
      ],
      hint: 'Match each tool to the step it changed: choosing candidates, proposing laws or removing officials.',
      explain: 'The **direct primary** took candidate selection away from party conventions. The **initiative** let citizens propose laws, and the **recall** let them remove officials early. All three gave voters more direct power.'
    },
    {
      type: 'mc',
      skill: 'Evaluate Progressive reforms and constitutional amendments',
      stimulus: 'Historical summary: After a mob in Memphis lynched three of her friends in 1892, journalist Ida B. Wells investigated hundreds of lynchings. In pamphlets such as *Southern Horrors* (1892), she showed that the usual excuse, that victims had attacked white women, was usually false, and that many victims were targeted for economic success or for challenging segregation.',
      stem: 'How did Wells\'s work reflect the methods of Progressive Era reformers?',
      choices: [
        'She relied on government reports to defend local lynching laws.',
        'She argued that federal courts had already ended lynching.',
        'She kept her findings private to protect local officials.',
        'She used investigative reporting and evidence to expose an injustice and stir public pressure.'
      ],
      answer: 3,
      hint: 'Muckrakers gathered facts and published them to spur reform.',
      why: [
        'No such laws protected lynching, and she challenged official excuses.',
        'Lynching continued for decades, which is why she campaigned.',
        'She published widely, even after her newspaper office was destroyed.',
        'Correct: like muckrakers, she gathered evidence and published it to demand change.'
      ],
      explain: 'Like other **muckrakers**, Wells investigated, documented and published. Her data-driven reporting exposed lynching as racial terror and built support for anti-lynching campaigns. She also helped found the NAACP in 1909.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-imperialism */
  P('ss-imperialism', [
    {
      type: 'mc',
      skill: 'Analyze motives and catalysts for U.S. overseas expansion',
      stimulus: `*From Rudyard Kipling, "The White Man's Burden: The United States and the Philippine Islands," McClure's Magazine (February 1899)*

> Take up the White Man's burden—
> Send forth the best ye breed—
> Go bind your sons to exile
> To serve your captives' need;`,
      stem: 'Which motive for imperialism do the poem\'s title and opening lines express?',
      choices: [
        'An economic argument about finding markets for surplus factory goods',
        'A strategic plan for building coaling stations across the Pacific',
        'A belief that Americans had a duty to rule and "civilize" peoples they saw as inferior',
        'A demand that the United States grant the Philippines immediate independence'
      ],
      answer: 2,
      hint: 'Focus on the word "burden" and the phrase "your captives\' need."',
      why: [
        'The lines say nothing about markets or trade.',
        'The lines do not mention naval or military strategy.',
        'Correct: the poem presents ruling others as a racial duty, an ideological motive.',
        'The poem urges taking up rule, not granting independence.'
      ],
      explain: 'Kipling\'s poem, addressed to Americans debating the Philippines, framed colonial rule as a duty owed by white nations to people it portrayed as needing guidance. This **ideological** motive drew on racist beliefs and Social Darwinism. Anti-imperialists rejected it.'
    },
    {
      type: 'mc',
      skill: 'Analyze motives and catalysts for U.S. overseas expansion',
      stimulus: 'Historical summary: Under an 1875 treaty, Hawaiian sugar entered the United States without a tariff. The McKinley Tariff of 1890 removed the tariff on all foreign raw sugar and paid U.S. sugar growers a bonus of 2 cents per pound, wiping out Hawaii\'s advantage. Hawaii\'s economy slumped. In 1893, American planters and businessmen, backed by U.S. Marines, overthrew Queen Liliuokalani and soon asked to be annexed.',
      stem: 'Which economic motive does the summary suggest for the planters\' push for annexation?',
      choices: [
        'They wanted Hawaii to stop selling sugar to any foreign market.',
        'Annexation would make Hawaiian sugar domestic, so it could share U.S. growers\' benefits.',
        'Annexation would let Hawaii set its own tariffs on U.S. goods.',
        'They hoped to replace sugar with cotton grown by Hawaiian farmers.'
      ],
      answer: 1,
      hint: 'Who received the 2-cent bonus under the 1890 tariff?',
      why: [
        'The planters depended on selling sugar to the United States.',
        'Correct: as U.S. territory, Hawaii\'s sugar would no longer count as foreign.',
        'A U.S. territory would follow U.S. trade law.',
        'The summary is about protecting sugar profits.'
      ],
      explain: 'The 1890 tariff favored **domestic** sugar. Annexation would make Hawaiian planters domestic producers. Economic self-interest, along with naval strategy, drove the 1893 overthrow and the 1898 annexation.'
    },
    {
      type: 'fill',
      skill: 'Analyze motives and catalysts for U.S. overseas expansion',
      stimulus: `**Practice trade table (invented, rounded):** *Value of U.S. exports*

| Year | Exports |
|---|---|
| 1870 | $0.4 billion |
| 1900 | $1.4 billion |`,
      stem: 'According to the practice table, the value of exports in 1900 was how many times the value in 1870?',
      answer: [3.5],
      hint: 'Divide the 1900 value by the 1870 value.',
      explain: '1.4 ÷ 0.4 = **3.5**. Fast-growing exports encouraged business leaders to seek new overseas markets and the naval power to protect trade routes, an economic motive for expansion.'
    },
    {
      type: 'dropdown',
      skill: 'Evaluate territories, China policy, and anti-imperialist debate',
      stem: 'Under the Foraker Act of 1900, [[0]] received a governor appointed by the U.S. president and an elected lower house. The Jones Act of 1917 then granted its residents [[1]]. The Philippines, by contrast, became fully independent in [[2]].',
      blanks: [
        { options: ['Cuba', 'Puerto Rico', 'Hawaii'], answer: 1 },
        { options: ['U.S. citizenship', 'full statehood', 'independence'], answer: 0 },
        { options: ['1902', '1934', '1946'], answer: 2 }
      ],
      hint: 'One island acquired in 1898 is still a U.S. territory today.',
      explain: '**Puerto Rico** remained a U.S. territory; the Jones Act made its people **U.S. citizens** in 1917. The Philippines gained full independence on July 4, **1946**, after a transition promised in 1934.'
    },
    {
      type: 'mc',
      skill: 'Evaluate territories, China policy, and anti-imperialist debate',
      stimulus: 'Historical summary: Filipino revolutionaries led by Emilio Aguinaldo fought Spain alongside U.S. forces in 1898 and declared independence that June. In the Treaty of Paris (December 1898), Spain instead transferred the Philippines to the United States in exchange for $20 million. Fighting between U.S. and Filipino forces began in February 1899 and officially lasted until 1902. Historians estimate that at least 200,000 Filipino civilians died.',
      stem: 'What was the main cause of the Philippine-American War?',
      choices: [
        'Spain tried to retake the islands after signing the treaty.',
        'Filipino leaders demanded that the islands become a U.S. state.',
        'Japan invaded the islands in 1899.',
        'Filipinos who expected independence resisted U.S. annexation.'
      ],
      answer: 3,
      hint: 'Compare what Filipinos declared in June 1898 with what the treaty did.',
      why: [
        'Spain gave up the islands in the treaty.',
        'Aguinaldo\'s forces declared independence.',
        'Japan did not invade the Philippines until World War II.',
        'Correct: annexation denied the independence Filipinos had declared.'
      ],
      explain: 'Filipinos had fought for independence from Spain. When the Treaty of Paris handed the islands to the United States, they resisted, and a costly war followed. The conflict strengthened the arguments of the **Anti-Imperialist League**.'
    },
    {
      type: 'mc',
      skill: 'Evaluate territories, China policy, and anti-imperialist debate',
      stimulus: 'Historical summary: In 1900, the Boxers, a Chinese movement opposed to foreign influence, besieged foreign diplomats in Beijing. About 2,500 U.S. troops joined an eight-nation force that ended the siege. Secretary of State John Hay then sent a second Open Door note asking the powers to preserve China\'s "territorial and administrative" integrity.',
      stem: 'What did the second Open Door note seek, beyond equal trading rights?',
      choices: [
        'Keeping China whole so that no power could carve it into colonies that might shut out U.S. trade',
        'Annexing Chinese ports as permanent U.S. territories',
        'Banning all trade between China and Europe',
        'Repealing the Chinese Exclusion Act'
      ],
      answer: 0,
      hint: 'What does "territorial integrity" mean for a country?',
      why: [
        'Correct: an intact China protected U.S. access to its markets.',
        'The United States sought trade access, not Chinese colonies.',
        'The policy sought open trade for all powers.',
        'Chinese exclusion continued until 1943.'
      ],
      explain: 'After the Boxer Rebellion, the U.S. feared that other powers would divide China into colonies. Hay\'s note asked them to respect China\'s **territorial integrity** so that its markets stayed open to U.S. trade.'
    },
    {
      type: 'mc',
      skill: 'Explain the Panama Canal and the Roosevelt Corollary',
      stimulus: `*From President James Monroe's Annual Message to Congress (December 2, 1823)*

> ...the American continents, by the free and independent condition which they have assumed and maintain, are henceforth not to be considered as subjects for future colonization by any European powers.`,
      stem: 'Which 1905 action shows how President Theodore Roosevelt expanded this principle?',
      choices: [
        'Recognizing renewed Spanish rule over Cuba',
        'Taking over customs collection in the Dominican Republic to repay its European creditors',
        'Withdrawing all U.S. warships from the Caribbean',
        'Inviting European navies to collect Latin American debts'
      ],
      answer: 1,
      hint: 'The Roosevelt Corollary claimed a U.S. right to step in so that Europe would not.',
      why: [
        'Spain had lost Cuba in 1898, and Monroe opposed European control.',
        'Correct: the U.S. intervened directly to keep European powers out.',
        'The Corollary increased the U.S. naval presence in the region.',
        'The Corollary was meant to prevent European intervention.'
      ],
      explain: 'Monroe warned Europe against new colonies in the Americas. Roosevelt went further and claimed that the **United States** could act as an "international police power." In 1905 it took control of Dominican customs so European creditors would have no reason to intervene.'
    },
    {
      type: 'multi',
      skill: 'Explain the Panama Canal and the Roosevelt Corollary',
      stem: 'Which statements about the Panama Canal are accurate? Select all that apply.',
      choices: [
        'It was built by Colombia, which kept ownership of the canal.',
        'It shortened the sea route from New York to San Francisco by roughly 8,000 miles.',
        'It let the U.S. Navy move warships between the Atlantic and Pacific quickly.',
        'It opened in 1898, in time for the Spanish-American War.',
        'Building it required controlling yellow fever and malaria by eliminating mosquito breeding sites.'
      ],
      answer: [1, 2, 4],
      hint: 'Check the builder, the opening date and the main dangers to workers.',
      why: [
        'The United States built and controlled the canal after Panama broke from Colombia in 1903.',
        'Correct: ships no longer had to sail around South America.',
        'Correct: a two-ocean navy was a key strategic goal.',
        'The canal opened in 1914.',
        'Correct: Dr. William Gorgas led mosquito-control efforts that cut disease deaths.'
      ],
      explain: 'The U.S.-built canal opened in **1914**. It cut thousands of miles from coast-to-coast voyages, helped trade and naval power, and was finished only after mosquito control reduced deadly tropical diseases.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-world-wars */
  P('ss-world-wars', [
    {
      type: 'mc',
      skill: 'Explain why the U.S. entered World War I and rejected the League',
      stimulus: `*From President Woodrow Wilson's address to Congress asking for a declaration of war (April 2, 1917)*

> The world must be made safe for democracy. ... We have no selfish ends to serve. We desire no conquest, no dominion.`,
      stem: 'How did Wilson frame the purpose of U.S. entry into World War I?',
      choices: [
        'As a war to gain colonies from Germany',
        'As a defense of democratic ideals rather than a war of conquest',
        'As a short police action limited to Mexico',
        'As a way to restore British control of the seas'
      ],
      answer: 1,
      hint: 'Look at what Wilson says the United States does not want.',
      why: [
        'Wilson says "We desire no conquest, no dominion."',
        'Correct: Wilson presented the war as a fight for democracy.',
        'The address asked for war against Germany, not action in Mexico.',
        'Wilson stresses ideals, not British power.'
      ],
      explain: 'German submarine attacks and the Zimmermann Telegram were the immediate causes. Wilson framed entry in idealistic terms, making the world **safe for democracy**, and later proposed the League of Nations to keep the peace.'
    },
    {
      type: 'mc',
      skill: 'Trace World War II entry, homefront policies, and global aftermath',
      stimulus: 'Historical summary: In February 1942, the *Pittsburgh Courier*, a leading Black newspaper, launched the "Double V" campaign: victory over fascism abroad and victory over racial discrimination at home. A year earlier, A. Philip Randolph\'s threatened March on Washington had pushed President Roosevelt to issue Executive Order 8802, banning discrimination in defense industries.',
      stem: 'What was the central argument of the Double V campaign?',
      choices: [
        'Fighting fascism overseas while tolerating racism at home was inconsistent, so both fights mattered.',
        'Black Americans should refuse military service until segregation ended.',
        'The war should end quickly through negotiations with Germany.',
        'Defense factories should hire only military veterans.'
      ],
      answer: 0,
      hint: 'What do the two V\'s stand for?',
      why: [
        'Correct: the campaign linked the war against fascism to the fight for equal rights.',
        'The campaign supported the war effort while demanding equality.',
        'The campaign called for victory, not a negotiated peace.',
        'The summary concerns racial discrimination, not veterans.'
      ],
      explain: 'The **Double V** campaign supported the war against fascism while pointing to segregation in the military and discrimination in jobs at home. Wartime activism like this helped lay groundwork for the postwar civil rights movement.'
    },
    {
      type: 'mc',
      skill: 'Explain why the U.S. entered World War I and rejected the League',
      stimulus: `*From President George Washington's Farewell Address (1796)*

> It is our true policy to steer clear of permanent alliances with any portion of the foreign world...`,
      stem: 'Which 1919 position most closely echoes Washington\'s advice?',
      choices: [
        'Wilson\'s argument that the U.S. must join the League of Nations',
        'The decision to send U.S. troops to France in 1917',
        'Support for Wilson\'s Fourteen Points',
        'Senators\' objection that the League could commit the U.S. to defend other nations'
      ],
      answer: 3,
      hint: 'Which side in 1919 wanted to avoid lasting commitments to other countries?',
      why: [
        'Joining the League was the permanent commitment Washington warned against.',
        'Entering the war was the opposite of steering clear.',
        'The Fourteen Points included the League proposal.',
        'Correct: opponents of the Treaty of Versailles cited this tradition of avoiding permanent alliances.'
      ],
      explain: 'Washington\'s warning became a long tradition of avoiding permanent alliances. In 1919, Senate opponents of the treaty argued that the League\'s collective-security pledge could pull the U.S. into foreign wars. The Senate never ratified the Treaty of Versailles.'
    },
    {
      type: 'mc',
      skill: 'Evaluate New Deal programs and the end of the Great Depression',
      stimulus: `*From President Franklin D. Roosevelt's First Inaugural Address (March 4, 1933)*

> So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance.

Context: By March 1933, thousands of banks had failed, and many states had closed their banks to stop depositors from withdrawing their savings.`,
      stem: 'Why did Roosevelt stress fear in this address?',
      choices: [
        'He was warning Americans about a coming foreign invasion.',
        'He was announcing that the Depression had already ended.',
        'Panic was driving people to pull money from banks, so restoring confidence was itself part of recovery.',
        'He blamed unemployed workers for causing the crisis.'
      ],
      answer: 2,
      hint: 'Connect the quote to the bank failures in the context note.',
      why: [
        'The address concerns the economic emergency, not invasion.',
        'He spoke at the worst point of the crisis.',
        'Correct: bank runs fed on fear, so confidence mattered.',
        'He did not blame workers.'
      ],
      explain: 'Bank runs were self-reinforcing: fear caused withdrawals, which caused failures, which caused more fear. Roosevelt declared a national bank holiday days later. Deposit insurance (the FDIC) followed in 1933 to make confidence last.'
    },
    {
      type: 'fill',
      skill: 'Evaluate New Deal programs and the end of the Great Depression',
      stimulus: `*U.S. annual unemployment rate (historical estimates)*

| Year | Unemployment rate |
|---|---|
| 1937 | 14.3% |
| 1938 | 19.0% |

Context: In 1937 the federal government cut spending to balance the budget, and the Federal Reserve tightened credit.`,
      stem: 'By how many percentage points did unemployment rise from 1937 to 1938?',
      answer: [4.7],
      tol: 0.01,
      unit: 'percentage points',
      hint: 'Subtract the 1937 rate from the 1938 rate.',
      explain: '19.0 − 14.3 = **4.7** percentage points. This "Roosevelt Recession" shows that the recovery was still fragile in the late 1930s. Unemployment fell to wartime lows only after World War II mobilization.'
    },
    {
      type: 'multi',
      skill: 'Evaluate New Deal programs and the end of the Great Depression',
      stem: 'Which of these New Deal agencies or programs still exist today? Select all that apply.',
      choices: [
        'Works Progress Administration (WPA)',
        'Federal Deposit Insurance Corporation (FDIC)',
        'Securities and Exchange Commission (SEC)',
        'Civilian Conservation Corps (CCC)',
        'Social Security'
      ],
      answer: [1, 2, 4],
      hint: 'Temporary relief jobs programs ended during World War II; reforms remained.',
      why: [
        'The WPA was a relief program that ended in 1943.',
        'Correct: the FDIC still insures bank deposits.',
        'Correct: the SEC still regulates the stock market.',
        'The CCC was a relief program that ended in 1942.',
        'Correct: Social Security still pays retirement and disability benefits.'
      ],
      explain: '**Relief** programs such as the WPA and CCC put people to work during the emergency and ended when war jobs replaced them. **Reform** measures such as the FDIC, SEC and Social Security became lasting parts of the federal government.'
    },
    {
      type: 'dropdown',
      skill: 'Trace World War II entry, homefront policies, and global aftermath',
      stem: 'Before Pearl Harbor, the 1941 [[0]] allowed the United States to send weapons and supplies to Britain and other nations fighting the Axis. After the December 7, 1941 attack, Congress declared war on [[1]]. Four days later, [[2]] declared war on the United States.',
      blanks: [
        { options: ['Neutrality Act', 'Lend-Lease Act', 'Marshall Plan'], answer: 1 },
        { options: ['Germany', 'Italy', 'Japan'], answer: 2 },
        { options: ['Germany and Italy', 'the Soviet Union', 'Britain and France'], answer: 0 }
      ],
      hint: 'One law ended strict neutrality by lending arms. Japan\'s Axis partners responded to the U.S. declaration.',
      explain: 'The **Lend-Lease Act** (March 1941) made the U.S. the "arsenal of democracy" before it entered the war. Congress declared war on **Japan** on December 8, 1941, and **Germany and Italy** declared war on the United States on December 11.'
    },
    {
      type: 'mc',
      skill: 'Trace World War II entry, homefront policies, and global aftermath',
      stimulus: `*From President Franklin D. Roosevelt's address to Congress (December 8, 1941)*

> Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.`,
      stem: 'Why did Roosevelt describe the attack as "sudden and deliberate"?',
      choices: [
        'To admit that the United States had provoked the attack',
        'To suggest that the attack had been an accident',
        'To announce the relocation of Japanese Americans',
        'To stress that Japan struck without warning, uniting the public behind a declaration of war'
      ],
      answer: 3,
      hint: 'Before December 1941, many Americans opposed entering the war.',
      why: [
        'The speech blames Japan, not the United States.',
        '"Deliberately" means on purpose, the opposite of an accident.',
        'Internment came months later, under Executive Order 9066 in February 1942.',
        'Correct: the wording made the attack a clear act of aggression, which rallied a divided public.'
      ],
      explain: 'Before Pearl Harbor, isolationist groups such as the America First Committee had wide support. Roosevelt\'s words cast the attack as unprovoked treachery. Congress declared war on Japan within hours, with only one dissenting vote.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-cold-war */
  P('ss-cold-war', [
    {
      type: 'mc',
      skill: 'Explain containment, alliances, and proxy conflicts',
      stimulus: `*From President John F. Kennedy's Inaugural Address (January 20, 1961)*

> Let every nation know, whether it wishes us well or ill, that we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe, in order to assure the survival and the success of liberty.`,
      stem: 'Which Cold War policy does this passage most clearly express?',
      choices: [
        'A promise to withdraw from overseas alliances',
        'A broad commitment to resist communist expansion worldwide, at great cost if needed',
        'A plan to share nuclear weapons with the Soviet Union',
        'A pledge to focus only on domestic programs'
      ],
      answer: 1,
      hint: 'What would "support any friend, oppose any foe" mean in 1961?',
      why: [
        'Supporting "any friend" means keeping and widening alliances.',
        'Correct: the passage restates containment as a global, open-ended commitment.',
        'Nothing in the passage suggests sharing weapons with a rival.',
        'The passage is about the nation\'s role in the world.'
      ],
      explain: 'Kennedy\'s pledge restated **containment**: the U.S. would bear heavy costs to stop communism from spreading. That commitment helped lead to deeper U.S. involvement in Vietnam during the 1960s.'
    },
    {
      type: 'mc',
      skill: 'Explain containment, alliances, and proxy conflicts',
      stimulus: 'Historical summary: After China sent troops into the Korean War in late 1950, General Douglas MacArthur publicly urged bombing Chinese bases and widening the war. President Harry Truman wanted to keep the conflict limited and avoid a larger war with China and possibly the Soviet Union. In April 1951, Truman removed MacArthur from command. The war ended in a 1953 armistice.',
      stem: 'Which principles did Truman act on when he removed MacArthur?',
      choices: [
        'Military commanders, not presidents, should set wartime foreign policy.',
        'Containment required rolling back communism in China by any means.',
        'Congress must approve the removal of any general.',
        'Civilian leaders control the military, and containment called for a limited war in Korea.'
      ],
      answer: 3,
      hint: 'Who is commander in chief under the Constitution?',
      why: [
        'Truman asserted the opposite: the president sets policy.',
        'Truman rejected widening the war into China.',
        'The president can remove commanders without congressional approval.',
        'Correct: Truman enforced civilian control and limited aims.'
      ],
      explain: 'As commander in chief, Truman enforced **civilian control of the military**. His goal was containment, holding the line in Korea, not a wider war with China. The armistice left Korea divided near its prewar border.'
    },
    {
      type: 'drag',
      skill: 'Explain containment, alliances, and proxy conflicts',
      stem: 'Drag each country to the alliance it belonged to by the end of 1955.',
      items: ['United States', 'Poland', 'Canada', 'Hungary', 'West Germany', 'Czechoslovakia'],
      targets: [
        { label: 'NATO', answer: [0, 2, 4] },
        { label: 'Warsaw Pact', answer: [1, 3, 5] }
      ],
      hint: 'NATO joined the U.S. with Western Europe; the Warsaw Pact joined the Soviet Union with Eastern Europe.',
      explain: 'The U.S. and Canada were founding **NATO** members in 1949, and West Germany joined in May 1955. Days later, the Soviet Union formed the **Warsaw Pact** with Eastern European communist states including Poland, Hungary and Czechoslovakia.'
    },
    {
      type: 'fill',
      skill: 'Explain containment, alliances, and proxy conflicts',
      stimulus: 'Historical summary: At the end of World War II, Korea was divided along a line of latitude into a Soviet-backed North and a U.S.-backed South. North Korea invaded the South in June 1950. When the 1953 armistice ended the fighting, the new border ran close to the original dividing line.',
      stem: 'Along which numbered parallel of latitude was Korea divided in 1945? Enter the number.',
      answer: [38],
      hint: 'The line is often called the "___th parallel."',
      explain: 'Korea was divided at the **38th parallel**. The armistice line, now the Demilitarized Zone, runs near it. Containment kept South Korea independent but did not reunify the peninsula.'
    },
    {
      type: 'mc',
      skill: 'Analyze the nuclear arms race, Red Scare, and Cold War end',
      stimulus: `*From President John F. Kennedy's address to the nation on Soviet missiles in Cuba (October 22, 1962)*

> It shall be the policy of this Nation to regard any nuclear missile launched from Cuba against any nation in the Western Hemisphere as an attack by the Soviet Union on the United States, requiring a full retaliatory response upon the Soviet Union.`,
      stem: 'Which strategy does this statement rely on?',
      choices: [
        'Deterrence: promising full retaliation against the Soviet Union itself for any missile launched from Cuba',
        'Disarmament: a pledge to dismantle U.S. missiles first',
        'Isolationism: leaving other Western Hemisphere nations to defend themselves',
        'Détente: an immediate treaty to share nuclear technology'
      ],
      answer: 0,
      hint: 'What does Kennedy promise to do if a missile is launched?',
      why: [
        'Correct: the threat of massive retaliation was meant to stop a launch from ever happening.',
        'Kennedy threatens a response; he does not offer to disarm.',
        'He extends protection to "any nation in the Western Hemisphere."',
        'Détente came later, and the speech threatens rather than cooperates.'
      ],
      explain: 'Kennedy made the Soviet Union directly responsible for any launch from Cuba, a form of **deterrence**. In the same speech he announced a naval "quarantine" of Cuba. The crisis ended days later when the Soviets agreed to remove the missiles.'
    },
    {
      type: 'mc',
      skill: 'Analyze the nuclear arms race, Red Scare, and Cold War end',
      stimulus: 'Historical summary: In 1954, the Senate held televised hearings on Senator Joseph McCarthy\'s charges of communist influence in the U.S. Army. When McCarthy attacked a young lawyer at the firm of Army counsel Joseph Welch, Welch replied, "Have you no sense of decency, sir, at long last? Have you left no sense of decency?" Millions watched. In December 1954, the Senate voted to censure McCarthy.',
      stem: 'What does this summary suggest about how McCarthyism declined?',
      choices: [
        'The hearings proved that most Army officers were communist agents.',
        'The Supreme Court removed McCarthy from the Senate.',
        'Televised exposure of McCarthy\'s tactics turned public and Senate opinion against him.',
        'The Senate expanded McCarthy\'s investigations after the hearings.'
      ],
      answer: 2,
      hint: 'What changed after millions of viewers saw the hearings?',
      why: [
        'The hearings damaged McCarthy\'s credibility; they did not prove his charges.',
        'Courts do not remove senators; the Senate censured him.',
        'Correct: seeing his bullying on television helped turn opinion against him.',
        'The Senate censured him instead.'
      ],
      explain: 'Television let the public see McCarthy\'s reckless accusations firsthand. His popularity fell, and the Senate **censured** him in 1954. The phrase "McCarthyism" came to mean unfair accusations made without evidence.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze the nuclear arms race, Red Scare, and Cold War end',
      stem: 'Months after the Cuban Missile Crisis, the 1963 [[0]] banned nuclear weapons tests in the atmosphere, in outer space and underwater. In 1987, President Ronald Reagan and Soviet leader Mikhail Gorbachev signed the [[1]], the first agreement to eliminate an entire class of nuclear missiles.',
      blanks: [
        { options: ['Limited Test Ban Treaty', 'SALT I agreement', 'INF Treaty'], answer: 0 },
        { options: ['SALT I agreement', 'Limited Test Ban Treaty', 'INF Treaty'], answer: 2 }
      ],
      hint: 'One treaty limited testing; the later one removed intermediate-range missiles.',
      explain: 'The **Limited Test Ban Treaty** (1963) was an early step toward arms control after the near-war over Cuba. The **INF (Intermediate-Range Nuclear Forces) Treaty** of 1987 eliminated a whole category of missiles as Cold War tensions eased.'
    },
    {
      type: 'mc',
      skill: 'Analyze the nuclear arms race, Red Scare, and Cold War end',
      stimulus: `*From President Ronald Reagan's speech at the Brandenburg Gate, West Berlin (June 12, 1987)*

> General Secretary Gorbachev, if you seek peace, if you seek prosperity for the Soviet Union and Eastern Europe, if you seek liberalization: Come here to this gate! Mr. Gorbachev, open this gate! Mr. Gorbachev, tear down this wall!

Context: Soviet leader Mikhail Gorbachev had begun policies of *glasnost* (openness) and *perestroika* (economic restructuring).`,
      stem: 'Why did Reagan aim this challenge directly at Gorbachev?',
      choices: [
        'Gorbachev had personally ordered the wall built in 1961.',
        'Reagan wanted Gorbachev to prove his reforms were real by removing the symbol of a divided Europe.',
        'Gorbachev had announced plans to invade West Berlin.',
        'Reagan was inviting Gorbachev to bring the Soviet Union into NATO.'
      ],
      answer: 1,
      hint: 'Notice the "if you seek..." conditions and the context note.',
      why: [
        'East Germany built the wall in 1961, when Khrushchev led the Soviet Union.',
        'Correct: Reagan tied Gorbachev\'s promised openness to tearing down the wall.',
        'No such plan existed; Gorbachev was easing tensions.',
        'The speech does not mention NATO membership.'
      ],
      explain: 'Reagan used Gorbachev\'s own language of reform to challenge him publicly. Two years later, in November 1989, East Germans opened the **Berlin Wall**, and the Soviet Union dissolved in December 1991.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-civil-rights */
  P('ss-civil-rights', [
    {
      type: 'mc',
      skill: 'Distinguish key Civil Rights laws and amendments',
      stimulus: `Historical context: On June 11, 1963, Alabama Governor George Wallace stood in a doorway at the University of Alabama to block two Black students from enrolling, stepping aside only after federalized National Guard troops arrived. That evening President John F. Kennedy spoke to the nation:

> We are confronted primarily with a moral issue. It is as old as the scriptures and is as clear as the American Constitution.

Eight days later, Kennedy sent Congress a broad civil rights bill.`,
      stem: 'The bill Kennedy proposed was passed after his death. Which law did it become?',
      choices: [
        'The Voting Rights Act of 1965, which suspended literacy tests',
        'The Civil Rights Act of 1964, which banned segregation in public places and job discrimination',
        'The Fair Housing Act of 1968, which banned discrimination in housing',
        'The 24th Amendment, which banned poll taxes in federal elections'
      ],
      answer: 1,
      hint: 'Kennedy was assassinated in November 1963. Which law passed the following year?',
      why: [
        'The Voting Rights Act came later, after the Selma marches of 1965.',
        'Correct: President Johnson signed Kennedy\'s bill as the Civil Rights Act of 1964.',
        'Fair housing was added in 1968, after Dr. King\'s assassination.',
        'The 24th Amendment was a constitutional amendment, not Kennedy\'s 1963 bill.'
      ],
      explain: 'Kennedy framed civil rights as a **moral issue** and proposed major legislation. After his assassination, President Lyndon Johnson pushed it through Congress as the **Civil Rights Act of 1964**, which banned segregation in public accommodations and discrimination in employment.'
    },
    {
      type: 'mc',
      skill: 'Analyze nonviolent civil disobedience and grassroots organizing',
      stimulus: 'Historical summary: In the summer of 1964, the Student Nonviolent Coordinating Committee (SNCC) and allied groups brought about 1,000 volunteers, mostly white college students, to Mississippi to help Black residents register to vote and to teach in "Freedom Schools." In June, three workers, James Chaney, Andrew Goodman and Michael Schwerner, were murdered by Klansmen working with local law officers. Organizers had expected the volunteers\' presence to draw national press attention to conditions in Mississippi.',
      stem: 'Which strategy did Freedom Summer organizers use?',
      choices: [
        'Organizing an armed force to replace local police',
        'Relying only on lawsuits filed in Mississippi state courts',
        'Persuading the state legislature to repeal its voting laws',
        'Combining grassroots voter registration with national publicity to pressure the federal government'
      ],
      answer: 3,
      hint: 'Why might organizers want the national press to notice?',
      why: [
        'Freedom Summer was a nonviolent project.',
        'The project focused on registration and education, not state lawsuits.',
        'The Mississippi legislature strongly resisted change.',
        'Correct: local organizing plus national attention built pressure for federal action.'
      ],
      explain: 'Freedom Summer paired door-to-door **grassroots organizing** with national publicity. The murders shocked the country and added pressure that helped lead to the Voting Rights Act of 1965.'
    },
    {
      type: 'mc',
      skill: 'Distinguish key Civil Rights laws and amendments',
      stimulus: `*From Title IX of the Education Amendments of 1972*

> No person in the United States shall, on the basis of sex, be excluded from participation in, be denied the benefits of, or be subjected to discrimination under any education program or activity receiving Federal financial assistance.`,
      stem: 'Which situation would most likely violate this law?',
      choices: [
        'A public university that receives federal aid offers athletic scholarships only to men.',
        'A private social club that receives no federal money admits only women.',
        'A bus company refuses to hire a driver because of the driver\'s race.',
        'A landlord refuses to rent to a family because of its religion.'
      ],
      answer: 0,
      hint: 'Check two conditions: discrimination by sex, and an education program receiving federal funds.',
      why: [
        'Correct: it is sex discrimination in a federally funded education program.',
        'The club is not an education program and receives no federal funds.',
        'Race discrimination in hiring falls under Title VII of the Civil Rights Act of 1964.',
        'Housing discrimination falls under the Fair Housing Act of 1968.'
      ],
      explain: 'Title IX applies to **sex** discrimination in **federally funded education**. It greatly expanded athletic and academic opportunities for women and girls. It shows how the women\'s movement built on civil rights laws.'
    },
    {
      type: 'dropdown',
      skill: 'Distinguish key Civil Rights laws and amendments',
      stem: 'Title VII of the Civil Rights Act of 1964 created the [[0]] to investigate complaints of job discrimination. In *Heart of Atlanta Motel v. United States* (1964), the Supreme Court upheld the law\'s ban on segregated hotels because Congress has the power to regulate [[1]].',
      blanks: [
        { options: ['Equal Employment Opportunity Commission', 'Federal Deposit Insurance Corporation', 'Department of Homeland Security'], answer: 0 },
        { options: ['taxes', 'interstate commerce', 'national defense'], answer: 1 }
      ],
      hint: 'The motel served many travelers from other states.',
      explain: 'The **EEOC** enforces federal laws against workplace discrimination. In *Heart of Atlanta Motel*, the Court reasoned that segregated hotels discouraged Black travelers and burdened **interstate commerce**, which Congress may regulate.'
    },
    {
      type: 'multi',
      skill: 'Analyze nonviolent civil disobedience and grassroots organizing',
      stem: 'Civil disobedience means deliberately and peacefully breaking a law seen as unjust and accepting the penalty. Which actions are examples? Select all that apply.',
      choices: [
        'Filing a lawsuit in federal court',
        'Sitting at a whites-only lunch counter and refusing to leave',
        'Writing letters to members of Congress',
        'Marching without a city permit to protest segregation and accepting arrest',
        'Using "whites only" bus terminal waiting rooms in defiance of local segregation laws'
      ],
      answer: [1, 3, 4],
      hint: 'Separate legal channels from peaceful law-breaking.',
      why: [
        'A lawsuit works through the legal system and breaks no law.',
        'Correct: sit-ins peacefully violated segregation rules and risked arrest.',
        'Letter writing is legal political participation.',
        'Correct: protesters broke a permit law on purpose and accepted the consequences.',
        'Correct: Freedom Riders defied local segregation laws without violence.'
      ],
      explain: 'Lawsuits and letters are legal methods. **Civil disobedience** means openly and peacefully breaking unjust laws, as in sit-ins, unpermitted marches and the Freedom Rides, and then accepting arrest to expose the injustice.'
    },
    {
      type: 'fill',
      skill: 'Distinguish key Civil Rights laws and amendments',
      stimulus: 'Historical timeline: The 15th Amendment, ratified in 1870, barred voting discrimination based on race. The Voting Rights Act, which gave the federal government tools to enforce that promise, was signed in 1965.',
      stem: 'How many years passed between ratification of the 15th Amendment and the signing of the Voting Rights Act?',
      answer: [95],
      unit: 'years',
      hint: 'Subtract the earlier year from the later year.',
      explain: '1965 − 1870 = **95** years. For nearly a century, poll taxes, literacy tests and intimidation blocked a right the Constitution already guaranteed. The Voting Rights Act added federal enforcement.'
    },
    {
      type: 'mc',
      skill: 'Analyze nonviolent civil disobedience and grassroots organizing',
      stimulus: 'Historical summary: Section 504 of the Rehabilitation Act of 1973 banned discrimination against people with disabilities in programs receiving federal funds, but the government delayed issuing the rules needed to enforce it. In April 1977, more than 100 disability activists occupied a federal office building in San Francisco for nearly four weeks. Community groups, including the Black Panther Party, brought them food. The regulations were signed by the end of the month.',
      stem: 'How did this protest connect to earlier Black civil rights activism?',
      choices: [
        'It relied on armed resistance to seize government records.',
        'It sought to overturn *Brown v. Board of Education*.',
        'It used a nonviolent sit-in to pressure federal officials to enforce a civil rights law.',
        'It aimed to end federal funding for disability programs.'
      ],
      answer: 2,
      hint: 'What tactic did the activists use, and what did they want?',
      why: [
        'The occupation was peaceful.',
        'Activists wanted to extend civil rights protections, not reverse them.',
        'Correct: activists borrowed the sit-in tactic to win enforcement of Section 504.',
        'They wanted funded programs to stop discriminating, not lose funding.'
      ],
      explain: 'The **504 sit-in** applied the nonviolent sit-in tactic to disability rights. Its success helped build momentum for the Americans with Disabilities Act of 1990.'
    },
    {
      type: 'mc',
      skill: 'Distinguish key Civil Rights laws and amendments',
      stimulus: '**Practice scenario (invented):** In 1966, a Southern school district still runs separate schools for Black and white students. Federal education officials warn that the district will lose its federal school funds unless it desegregates.',
      stem: 'Which law gave federal officials the power to withhold these funds?',
      choices: [
        'The Fair Housing Act of 1968',
        'The 24th Amendment',
        'The Voting Rights Act of 1965',
        'The Civil Rights Act of 1964'
      ],
      answer: 3,
      hint: 'The power had to exist by 1966 and concern programs that receive federal money.',
      why: [
        'This law did not exist until 1968 and concerns housing.',
        'The 24th Amendment concerns poll taxes.',
        'The Voting Rights Act concerns voting.',
        'Correct: Title VI of the 1964 act bars discrimination in federally funded programs.'
      ],
      explain: '**Title VI** of the Civil Rights Act of 1964 bans discrimination in any program receiving federal funds. Combined with new federal school aid in 1965, the threat of losing money pushed many Southern districts to desegregate, a decade after *Brown*.'
    }
  ]);

  /* ---------------------------------------------------------------- ss-modern */
  P('ss-modern', [
    {
      type: 'mc',
      skill: 'Analyze globalization, technology, and economic shifts',
      stimulus: '**Practice scenario (invented):** A U.S. furniture company moves its assembly work from North Carolina to a country with lower wages. It keeps its design, marketing and online sales teams in the United States. Its sofas now sell for 15% less.',
      stem: 'Which trade-off does this scenario illustrate?',
      choices: [
        'Lower costs and prices for consumers, but fewer U.S. assembly jobs',
        'Higher prices for consumers, but more U.S. factory jobs',
        'No change in jobs, because design work and assembly work are the same',
        'A ban on importing finished furniture into the United States'
      ],
      answer: 0,
      hint: 'Who gains from the move, and who loses?',
      why: [
        'Correct: outsourcing cut prices but moved assembly jobs overseas.',
        'The scenario says prices fell and assembly left the U.S.',
        'Assembly jobs left even though design jobs stayed.',
        'Nothing in the scenario mentions a ban.'
      ],
      explain: '**Outsourcing** production to lower-wage countries can lower prices for consumers. It also costs workers in the industry their jobs, while higher-skill design and service work often stays. This trade-off is central to debates over globalization.'
    },
    {
      type: 'fill',
      skill: 'Analyze globalization, technology, and economic shifts',
      stimulus: `**Practice survey table (invented, rounded):** *Share of U.S. adults who use the internet*

| Year | Share |
|---|---|
| 2000 | 50% |
| 2020 | 90% |`,
      stem: 'By how many percentage points did the share of adults using the internet rise from 2000 to 2020?',
      answer: [40],
      unit: 'percentage points',
      hint: 'Subtract the 2000 share from the 2020 share.',
      explain: '90% − 50% = **40** percentage points. As internet use became nearly universal, online shopping, remote services and digital jobs reshaped the economy of the Information Age.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze globalization, technology, and economic shifts',
      stem: 'The North American Free Trade Agreement (1994) removed most tariffs among the United States, Canada and [[0]]. It was replaced in 2020 by the [[1]]. In 2001, China joined the [[2]], deepening its trade ties with the United States.',
      blanks: [
        { options: ['Mexico', 'Japan', 'Brazil'], answer: 0 },
        { options: ['European Union', 'United States–Mexico–Canada Agreement (USMCA)', 'World Bank'], answer: 1 },
        { options: ['World Trade Organization', 'North Atlantic Treaty Organization', 'United Nations Security Council'], answer: 0 }
      ],
      hint: 'NAFTA covered North America. The last blank names a body that sets rules for global trade.',
      explain: 'NAFTA linked the U.S., Canada and **Mexico**. The **USMCA** updated it in 2020. China\'s entry into the **World Trade Organization** in 2001 sharply increased imports of Chinese goods. That trade is linked both to lower prices and to manufacturing job losses in some U.S. regions.'
    },
    {
      type: 'multi',
      skill: 'Analyze globalization, technology, and economic shifts',
      stimulus: `**Practice employment table (invented):** *Change in U.S. jobs, 2010–2020*

| Occupation | Change | Main factor cited by analysts |
|---|---|---|
| Home health aides | +80% | Aging population |
| Software developers | +50% | Demand for apps and online services |
| Bank tellers | −15% | ATMs and mobile banking |
| Travel agents | −20% | Online booking sites |
| Postal clerks | −25% | Email and online bill payment |`,
      stem: 'Which conclusions are supported by the table? Select all that apply.',
      choices: [
        'Some service occupations grew quickly.',
        'Every service occupation in the table gained jobs.',
        'Jobs that online tools or machines can partly replace tended to shrink.',
        'Manufacturing employment rose during the decade.',
        'Analysts linked growth in home health jobs to an aging population.'
      ],
      answer: [0, 2, 4],
      hint: 'Check each statement against the rows. Watch for words like "every."',
      why: [
        'Correct: home health aides and software developers grew rapidly.',
        'Bank tellers, travel agents and postal clerks lost jobs.',
        'Correct: each declining job is linked to ATMs, websites or email.',
        'The table includes no manufacturing data.',
        'Correct: the table lists an aging population as the main factor.'
      ],
      explain: 'The table shows technology replacing some routine service tasks while other jobs grow. Statement B overgeneralizes, and Statement D goes beyond the data. A conclusion should stay within the evidence given.'
    },
    {
      type: 'mc',
      skill: 'Evaluate post-Cold War security and domestic policy trade-offs',
      stimulus: 'Historical summary: Facing likely impeachment after tape recordings showed he had helped cover up the Watergate break-in, President Richard Nixon resigned on August 9, 1974. One month later, President Gerald Ford granted Nixon a "full, free, and absolute pardon," saying the country needed to move past the scandal. Ford\'s approval rating dropped sharply.',
      stem: 'Which trade-off was at the center of the debate over Ford\'s pardon?',
      choices: [
        'Expanding presidential war powers versus congressional oversight',
        'Ending a divisive national ordeal versus holding a former president accountable in court',
        'Lowering taxes versus reducing the federal deficit',
        'Free trade versus protecting factory jobs'
      ],
      answer: 1,
      hint: 'What did the pardon end, and what did it prevent?',
      why: [
        'War powers were debated in the 1973 War Powers Act, not the pardon.',
        'Correct: the pardon ended the scandal but meant Nixon would never be tried.',
        'The pardon had nothing to do with taxes.',
        'The pardon had nothing to do with trade.'
      ],
      explain: 'Ford argued that a long trial would keep the country divided. Critics said the pardon put a president above the law. The debate, along with Watergate itself, deepened public distrust of government in the 1970s.'
    },
    {
      type: 'mc',
      skill: 'Evaluate post-Cold War security and domestic policy trade-offs',
      stimulus: `**Practice policy pair (invented figures modeled on federal survey trends):**
- *Report A (federal survey summary):* After the Affordable Care Act (2010) expanded Medicaid and created insurance marketplaces, the share of Americans without health insurance fell from about 16% in 2010 to about 9% in 2016.
- *Report B (interview with a restaurant owner):* "My insurance costs went up, so I kept my staff under 50 full-time workers to avoid the employer coverage rule."`,
      stem: 'Which conclusion is best supported by both reports?',
      choices: [
        'The law had no measurable effect on insurance coverage.',
        'Every business in the country cut workers\' hours because of the law.',
        'Report B proves that the uninsured rate rose after 2010.',
        'The law expanded coverage, but some employers reported costs that shaped their hiring decisions.'
      ],
      answer: 3,
      hint: 'Use Report A for national data and Report B for one employer\'s experience.',
      why: [
        'Report A shows a large drop in the uninsured rate.',
        'One owner\'s choice cannot show what every business did.',
        'One interview cannot outweigh national survey data.',
        'Correct: it combines the national trend with the reported cost to one employer.'
      ],
      explain: 'Report A gives national evidence of wider coverage. Report B gives one employer\'s experience of the costs. A balanced conclusion uses both without overgeneralizing from a single interview.'
    },
    {
      type: 'mc',
      skill: 'Evaluate post-Cold War security and domestic policy trade-offs',
      stimulus: `**Practice debate (invented):**
- *Speaker 1:* "U.S. crude oil production more than doubled between 2010 and 2019. This was the best thing ever to happen to American workers."
- *Speaker 2:* "Fracking wells use large volumes of water, and some nearby residents have reported contaminated wells. We should ban fracking everywhere immediately."`,
      stem: 'Which sentence states a factual claim that could be checked with data?',
      choices: [
        '"This was the best thing ever to happen to American workers."',
        '"We should ban fracking everywhere immediately."',
        '"U.S. crude oil production more than doubled between 2010 and 2019."',
        '"Energy policy is the most important issue facing voters."'
      ],
      answer: 2,
      hint: 'A factual claim can be measured; an opinion uses judgment words like "best" or "should."',
      why: [
        '"Best thing ever" is a value judgment.',
        '"Should" signals a policy opinion.',
        'Correct: production totals can be checked against federal energy data.',
        'This sentence was not in the debate, and "most important" is a judgment.'
      ],
      explain: 'Production figures can be verified with government records. U.S. output did more than double over that decade. Words like **best** and **should** mark opinions. Separating facts from opinions is the first step in weighing energy policy trade-offs.'
    },
    {
      type: 'drag',
      skill: 'Evaluate post-Cold War security and domestic policy trade-offs',
      stem: 'Sort each policy or debate into the main issue it involved.',
      items: [
        'USA PATRIOT Act\'s expanded surveillance powers (2001)',
        'Troubled Asset Relief Program (TARP) bank rescue (2008)',
        'Creation of TSA airport screening (2001)',
        'Dodd-Frank Wall Street Reform Act (2010)',
        'Debate over NSA collection of phone records (revealed 2013)',
        'American Recovery and Reinvestment Act stimulus (2009)'
      ],
      targets: [
        { label: 'Security versus civil liberties', answer: [0, 2, 4] },
        { label: 'Economic crisis and financial regulation', answer: [1, 3, 5] }
      ],
      hint: 'Three items followed the 9/11 attacks; three followed the 2007–2009 financial crisis.',
      explain: 'The **PATRIOT Act**, **TSA** screening and **NSA** data collection raised questions about trading privacy for security after 9/11. **TARP**, the 2009 **stimulus** and **Dodd-Frank** responded to the Great Recession by rescuing banks, boosting spending and adding new financial rules.'
    }
  ]);
})();
