/* Social Studies Unit 3: U.S. History
   All primary-source excerpts are verified public-domain text (National Archives,
   Library of Congress, U.S. Supreme Court, and standard historical transcriptions).
   Practice civic records and sample tables are clearly labeled as invented practice material. */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ======================================================================
     Shared public-domain excerpts & reusable figures
     ====================================================================== */

  const EX_MAYFLOWER = `
*From the Mayflower Compact (November 11, 1620)*

Having undertaken, for the Glory of God, and Advancement of the Christian Faith, and Honour of our King and Country, a Voyage to plant the first Colony in the northern Parts of Virginia, do by these presents solemnly and mutually, in the presence of God and one of another, covenant and combine ourselves together into a civil Body Politick, for our better ordering and preservation, and furtherance of the ends aforesaid; and by virtue hereof to enact, constitute, and frame, such just and equal Laws, Ordinances, Acts, Constitutions, and Offices, from time to time, as shall be thought most meet and convenient for the general good of the Colony; unto which we promise all due submission and obedience.`;

  const EX_DECLARATION = `
*From the Declaration of Independence (July 4, 1776)*

We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.—That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed,—That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their Safety and Happiness.`;

  const EX_SENECA_FALLS = `
*From the Declaration of Sentiments, Seneca Falls Convention (July 1848)*

We hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness; that to secure these rights governments are instituted, deriving their just powers from the consent of the governed.`;

  const EX_EMANCIPATION = `
*From the Emancipation Proclamation, President Abraham Lincoln (January 1, 1863)*

That on the first day of January, in the year of our Lord one thousand eight hundred and sixty-three, all persons held as slaves within any State or designated part of a State, the people whereof shall then be in rebellion against the United States, shall be then, thenceforward, and forever free... And I further declare and make known, that such persons of suitable condition, will be received into the armed service of the United States to garrison forts, positions, stations, and other places, and to man vessels of all sorts in said service.`;

  const EX_GETTYSBURG = `
*From the Gettysburg Address, President Abraham Lincoln (November 19, 1863)*

Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.

...

It is rather for us to be here dedicated to the great task remaining before us—that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion—that we here highly resolve that these dead shall not have died in vain—that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.`;

  const EX_TRUMAN = `
*From President Harry S. Truman's Address to Congress (March 12, 1947, the Truman Doctrine)*

I believe that it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures. I believe that we must assist free peoples to work out their own destinies in their own way.`;

  const EX_BROWN = `
*From the U.S. Supreme Court decision in Brown v. Board of Education (May 17, 1954), written by Chief Justice Earl Warren*

We conclude that in the field of public education the doctrine of 'separate but equal' has no place. Separate educational facilities are inherently unequal.`;

  const EX_ROOSEVELT_COR = `
*From President Theodore Roosevelt's Fourth Annual Message to Congress (December 6, 1904, the Roosevelt Corollary)*

Chronic wrongdoing, or an impotence which results in a general loosening of the ties of civilized society, may in America, as elsewhere, ultimately require intervention by some civilized nation, and in the Western Hemisphere the adherence of the United States to the Monroe Doctrine may force the United States, however reluctantly, in flagrant cases of such wrongdoing or impotence, to the exercise of an international police power.`;

  const EX_ANTI_IMPERIALIST = `
*From the Platform of the American Anti-Imperialist League (October 1899)*

We maintain that governments derive their just powers from the consent of the governed.`;

  /* ======================================================================
     Lesson 1: Colonial America (15m)
     ====================================================================== */
  const sColExchange = 'Compare impacts of the Columbian Exchange';
  const sColRegions = 'Connect colonial geography to regional economies';
  const sColTrade = 'Trace triangular trade and labor systems';

  const FIG_COL_TRIANGLE = F.fig(
    F.svg(520, 230, 'Diagram of Atlantic triangular trade showing arrows and cargo labels between North America, Europe, and West Africa',
      '<rect width="520" height="230" fill="#fff"/>' +
      '<rect x="20" y="128" width="142" height="58" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.8"/>' +
      '<text x="91" y="152" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">13 Colonies &amp;</text>' +
      '<text x="91" y="170" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">Caribbean</text>' +
      '<rect x="195" y="16" width="130" height="48" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>' +
      '<text x="260" y="45" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">Great Britain</text>' +
      '<rect x="358" y="128" width="142" height="58" rx="8" fill="#fce7f3" stroke="#9d174d" stroke-width="1.8"/>' +
      '<text x="429" y="152" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">West Africa</text>' +
      '<text x="429" y="170" font-size="11.5" text-anchor="middle" fill="#475569">(Middle Passage)</text>' +
      '<line x1="115" y1="126" x2="195" y2="62" stroke="#2563eb" stroke-width="2.4"/>' +
      '<polygon points="195,62 184,65 190,73" fill="#2563eb"/>' +
      '<text x="122" y="80" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e3a8a">Raw goods: tobacco,</text>' +
      '<text x="122" y="95" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e3a8a">sugar, timber, furs</text>' +
      '<line x1="325" y1="62" x2="405" y2="126" stroke="#ea580c" stroke-width="2.4"/>' +
      '<polygon points="405,126 394,123 400,115" fill="#ea580c"/>' +
      '<text x="405" y="80" font-size="11.5" font-weight="700" text-anchor="middle" fill="#9a3412">Cloth, guns, metal</text>' +
      '<text x="405" y="95" font-size="11.5" font-weight="700" text-anchor="middle" fill="#9a3412">goods, rum</text>' +
      '<line x1="355" y1="164" x2="165" y2="164" stroke="#b91c1c" stroke-width="2.6"/>' +
      '<polygon points="165,164 175,159 175,169" fill="#b91c1c"/>' +
      '<text x="260" y="154" font-size="11.5" font-weight="700" text-anchor="middle" fill="#991b1b">Enslaved Africans (Middle Passage)</text>' +
      '<text x="260" y="208" font-size="11.5" text-anchor="middle" fill="#475569">Britain also shipped manufactured goods directly back to the 13 Colonies.</text>'
    ),
    'Atlantic triangular trade routes: Colonies sent raw materials to Britain, Britain traded manufactured goods to West Africa, and enslaved Africans were forced across the Middle Passage to the Americas.'
  );

  const TBL_COL_LEDGER = `
**Practice colonial port ledger (invented):** *Share of total outward cargo value by region, 1750*

| Colonial region | Tobacco, rice, indigo | Grain and flour | Fish, timber, ships |
|---|---|---|---|
| **New England** | 2% | 8% | 72% |
| **Middle Colonies** | 4% | 68% | 14% |
| **Southern Colonies** | 84% | 7% | 5% |`;

  const P_COL_CARGO = `**Practice shipping record (invented):** *Boston Harbor Customs Manifest, October 1752* — Ship *Harbor Gull*, bound for Barbados and London. Outward cargo: 420 barrels of salted cod, 65 pine masts, and 180 oak barrel staves.`;

  L({
    id: 'ss-colonial',
    guided: true,
    objectives: [
      'Explain how the Columbian Exchange reshaped populations, crops, and animals across hemispheres',
      'Connect the climate and soil of New England, Middle, and Southern colonies to their economies',
      'Trace how mercantilism and triangular trade tied colonial raw goods to enslaved labor'
    ],
    examples: {
      [sColExchange]: 'The Columbian Exchange and early settlements',
      [sColRegions]: 'Three colonial regions shaped by geography',
      [sColTrade]: 'Triangular trade and the Middle Passage'
    },
    body: `
      **Quick check** · Reading a percentage table: Suppose a practice colonial port ledger shows that 68% of the Middle Colonies' outward cargo was grain and flour, while 8% of New England's cargo was grain and flour. How many percentage points higher was the Middle Colonies' grain share?

      :::solution Check your answer
      **60 percentage points higher** (68% - 8% = 60 percentage points). Subtracting percentages in the same column is a quick way to compare two regions on a GED table.
      :::

      Imagine you are reviewing a 1752 customs manifest from Boston Harbor:

      > ${P_COL_CARGO}

      Before reading the regional breakdown, predict why a ship leaving Boston carried salted fish and pine timber instead of wheat or tobacco—and what British laws expected the colonies to send back in exchange for manufactured tools and cloth.

      :::solution Check your prediction
      New England had thin, rocky soil and a short growing season, so large-scale grain or cash-crop farming rarely paid. Dense forests and deep harbors pushed Boston's economy toward fishing, timber, and shipbuilding. Under British mercantilism, colonies supplied raw materials like timber and crops while buying finished goods from Britain. You will test this reasoning at the end of the lesson.
      :::

      If you watch the video, listen for how climate and geography separated the thirteen English colonies into three distinct economic regions.

      {{video}}

      ## The Columbian Exchange and early settlements

      The **Columbian Exchange** was the massive transfer of plants, animals, people, and diseases between the Americas (the Western Hemisphere) and Europe, Africa, and Asia (the Eastern Hemisphere) that began after Christopher Columbus reached the Caribbean in 1492. Understanding this exchange explains why European colonization reshaped both continents so rapidly.

      Why did European arrival cause such a steep drop in Indigenous populations? Native peoples had no prior exposure or immunity to Old World diseases such as smallpox and measles, which spread along trade routes and devastated communities across North and South America. At the same time, crops native to the Americas—such as potatoes, corn (maize), and tomatoes—transformed diets and boosted population growth in Europe, Africa, and Asia, while Europeans brought horses, cattle, pigs, and wheat to the Americas.

      When English settlers began arriving in North America in the early 1600s, they also brought practices of **self-government**—rules written and agreed to by settlers themselves for daily order. At Jamestown, Virginia (1607), colonists survived by turning to tobacco cultivation and formed the House of Burgesses (1619), an early elected assembly. In 1620, the Pilgrims aboard the *Mayflower* signed the **Mayflower Compact** before stepping ashore in Massachusetts.

      > ${EX_MAYFLOWER}

      Notice the phrase *"covenant and combine ourselves together into a civil Body Politick"* and *"just and equal Laws."* Even while declaring loyalty to the English king, settlers practiced making laws together for the good of the colony.

      {{check:0}}

      ## Three colonial regions shaped by geography

      A **colonial region** is a group of neighboring colonies that shared similar land, climate, and ways of making a living. Linking geography to trade helps you predict what a region exported without memorizing long lists.

      Why did the thirteen English colonies develop such different economies along the same Atlantic coast? Soil quality, winter length, and river access made different crops profitable in each area.

      | Region | Geography and climate | Main economic activities | Settlers and society |
      |---|---|---|---|
      | **New England** (MA, NH, CT, RI) | Rocky soil, cold winters, dense forests, deep harbors | Shipbuilding, fishing, whaling, lumber, port trade | Mostly Puritan and other religious dissenters living in compact towns |
      | **Middle Colonies** (NY, NJ, PA, DE) | Fertile soil, milder winters, wide navigable rivers | Grain farming ("breadbasket": wheat, oats), livestock, ironworks | Diverse settlers (English, Dutch, German, Scots-Irish), Quakers promoting religious tolerance |
      | **Southern Colonies** (MD, VA, NC, SC, GA) | Rich coastal plains, long hot growing seasons | Plantation cash crops (tobacco, rice, indigo) sold for export | Small farms alongside large plantations reliant on indentured and enslaved labor |

      ${TBL_COL_LEDGER}

      Look at the table above: New England's cargo was concentrated in fish and timber (72%), the Middle Colonies led in grain and flour (68%), and the Southern Colonies centered on cash crops like tobacco, rice, and indigo (84%).

      {{check:1}}

      ## Triangular trade and the Middle Passage

      **Mercantilism** is the economic policy Britain used to build national wealth by controlling colonial trade so that colonies exported raw materials and bought British manufactured goods. To enforce mercantilism, Parliament passed the Navigation Acts, which required key colonial exports to pass through English ports on English or colonial ships.

      Why did this trade system drive the forced migration of millions of Africans? Southern and Caribbean plantations needed year-round labor for sugar, tobacco, and rice. Early landowners used **indentured servants**—people who signed contracts to work for four to seven years in exchange for Atlantic passage—but planters increasingly replaced temporary servants with **chattel slavery**, a permanent, hereditary system in which enslaved Africans were treated as legal property.

      ${FIG_COL_TRIANGLE}

      Notice the three legs shown in the diagram:
      1. Colonies and Caribbean islands shipped raw sugar, tobacco, timber, and furs to Great Britain (or rum to West Africa).
      2. British merchants traded cloth, metal tools, and firearms in West Africa.
      3. Slave ships carried enslaved Africans across the **Middle Passage**—the brutal ocean crossing marked by extreme overcrowding, disease, and high death rates—to the Americas and the Caribbean.

      {{check:2}}

      > [!warn] Common traps on Colonial America questions
      > - **Ignoring geography:** New England colonists grew food for their own families, not huge wheat exports; the Middle Colonies were the "breadbasket."
      > - **Confusing indentured servitude with slavery:** Indentured servants had temporary contracts; enslaved Africans were held for life, and their children inherited enslaved status.
      > - **Reading mercantilism backward:** Under mercantilism, Britain wanted the *colonies* to send raw materials and buy *British* finished goods, not the other way around.

      ## Back to the Boston Harbor manifest

      Return to the 1752 Boston customs manifest carrying salted cod, pine masts, and oak barrel staves. Use both the regional table and the triangular trade rules to check why that ship carried those exact goods.

      {{check:3}}
    `,
    checks: [
      {
        type: 'mc', skill: sColExchange,
        stimulus: 'Historical summary: After 1492, European ships carried wheat, horses, and smallpox to the Americas, while returning to Europe with potatoes, maize (corn), and silver.',
        hint: 'Think about why diseases from the Eastern Hemisphere caused such severe population losses in the Americas.',
        stem: 'Which statement best describes an immediate effect of the Columbian Exchange on Indigenous peoples of the Americas?',
        choices: [
          'They adopted European steam engines to expand coastal shipping.',
          'Old World diseases caused steep population losses because Native communities lacked prior immunity.',
          'Native American cities grew rapidly because wheat immediately replaced corn everywhere.',
          'European monarchs ended all colonization attempts after 1520.'
        ],
        answer: 1,
        coach: ['Steam engines did not exist in the 1500s—watch out for anachronisms.', null, 'While Europeans introduced wheat, Indigenous populations dropped sharply rather than rising rapidly.', 'European colonization expanded after 1520 rather than ending.'],
        explain: 'Because Indigenous peoples had no prior exposure or immunity to Old World illnesses such as smallpox and measles, disease was the leading cause of catastrophic population decline during the Columbian Exchange.'
      },
      {
        type: 'drag', skill: sColRegions,
        hint: 'Match rocky harbors to shipbuilding, "breadbasket" grain to Middle Colonies, and long hot growing seasons to cash crops.',
        stem: 'Drag each colonial characteristic into the region it best describes.',
        items: [
          'Shipbuilding and salted cod exports from deep harbors',
          'Large plantations growing tobacco, rice, and indigo',
          'Mixed wheat farming across fertile river valleys ("breadbasket")',
          'Compact Puritan towns shaped by rocky soil and long winters',
          'Quaker-founded settlements with diverse Dutch and German neighbors',
          'Reliance on enslaved labor for year-round cash-crop harvests'
        ],
        targets: [
          { label: 'New England Colonies', answer: [0, 3] },
          { label: 'Middle Colonies', answer: [2, 4] },
          { label: 'Southern Colonies', answer: [1, 5] }
        ],
        explain: 'New England relied on harbors, timber, and fishing (0, 3). The Middle Colonies combined fertile grain farming with diverse settlers (2, 4). The Southern Colonies used long growing seasons and enslaved labor for cash crops (1, 5).'
      },
      {
        type: 'mc', skill: sColTrade, contextInLesson: true,
        stimulus: FIG_COL_TRIANGLE,
        hint: 'Look at the arrow leaving the 13 Colonies and Caribbean toward Great Britain, and read the definition of mercantilism.',
        stem: 'According to the triangular trade diagram and British mercantilism, what economic role were the colonies expected to play?',
        choices: [
          'To pay West African rulers directly with manufactured steamships',
          'To export finished cloth and metal firearms to London factories',
          'To ban all trade with Caribbean islands and rely only on overland routes',
          'To supply raw materials like timber and sugar while buying British manufactured goods'
        ],
        answer: 3,
        coach: ['Steamships did not exist in the 1700s, and West Africa received goods from Britain.', 'Check the arrow labels: cloth and metal goods traveled from Great Britain, not from the colonies.', 'Notice the diagram groups the 13 Colonies and Caribbean together in Atlantic sea trade.', null],
        explain: 'Under **mercantilism**, Britain treated colonies as sources of raw materials (sugar, tobacco, timber, furs) and captive markets for British-made cloth, tools, and firearms.'
      },
      {
        type: 'dropdown', skill: sColRegions, contextInLesson: true,
        stimulus: P_COL_CARGO + '\n\n' + TBL_COL_LEDGER,
        hint: 'Match Boston\'s region to the top export column in the ledger and consider why Barbados plantations bought barrel staves.',
        stem: 'The 1752 Boston manifest reflects the economy of [[0]], where rocky soil pushed merchants toward [[1]] rather than plantation cash crops.',
        blanks: [
          { options: ['New England', 'the Middle Colonies', 'the Southern Colonies'], answer: 0 },
          { options: ['rice and indigo', 'fishing and timber', 'wheat and oats'], answer: 1 }
        ],
        explain: 'Boston is in Massachusetts (**New England**). As the ledger shows, 72% of New England\'s outward cargo value came from **fishing and timber** (salted cod, pine masts, and oak barrel staves used to ship Caribbean sugar and molasses).'
      }
    ],
    keyPoints: [
      'The Columbian Exchange transferred crops, livestock, people, and diseases across the Atlantic, devastating Indigenous populations while reshaping global diets.',
      'Geography shaped the thirteen colonies: New England focused on timber, fishing, and trade; Middle Colonies on grain; Southern Colonies on plantation cash crops.',
      'Under British mercantilism, colonies sent raw goods to Britain and bought British manufactured goods.',
      'Triangular trade linked European goods, the Middle Passage of enslaved Africans, and colonial cash crops.'
    ],
    quiz: [
      {
        type: 'mc', skill: sColExchange, followUp: true,
        stimulus: EX_MAYFLOWER,
        prediction: 'Before reading the choices, note in your own words what the signers agreed to create for "the general good of the Colony."',
        predictionHint: 'Look at the phrases "civil Body Politick" and "just and equal Laws."',
        hint: 'Focus on who agrees to make and obey the laws in this 1620 agreement.',
        stem: 'Which colonial principle is best illustrated by this excerpt from the Mayflower Compact (1620)?',
        choices: [
          'Establishing self-government by agreeing to follow laws made for the general good',
          'Abolishing the British monarchy immediately',
          'Guaranteeing freedom of religion to all non-Christian nations',
          'Replacing farming with manufacturing in New England towns'
        ],
        answer: 0,
        coach: [null, 'Look at line 2—they still describe themselves as "loyal subjects of our dread Sovereign Lord King James."', 'The compact focuses on forming a civil government for their colony, not global religious rules.', 'The excerpt discusses lawmaking, not manufacturing.'],
        explain: 'By promising to combine into a *"civil Body Politick"* and enact *"just and equal Laws"* for the common good, the Mayflower Compact became an early model of **colonial self-government**.'
      },
      {
        type: 'mc', skill: sColRegions, followUp: true,
        stimulus: TBL_COL_LEDGER,
        hint: 'Compare the Middle Colonies row with the Southern Colonies row across all three cargo columns.',
        stem: 'Based on the practice 1750 port ledger, which conclusion is best supported by the data?',
        choices: [
          'Middle Colonies produced no agricultural goods for export.',
          'Southern Colonies exported more fish and timber than cash crops.',
          'Each colonial region depended heavily on one dominant category of outward cargo.',
          'New England exported a higher share of grain than the Middle Colonies.'
        ],
        answer: 2,
        coach: ['Grain and flour (68%) are agricultural goods!', 'Look at Southern Colonies: 84% was tobacco, rice, and indigo compared with 5% fish and timber.', null, 'Compare 8% (New England grain) to 68% (Middle Colonies grain).'],
        explain: 'In the ledger, over two-thirds of each region\'s cargo falls into a single column: 72% fish/timber for New England, 68% grain/flour for the Middle Colonies, and 84% cash crops for the South.'
      },
      {
        type: 'mc', skill: sColTrade, followUp: true,
        stimulus: 'Historical summary: Under the Navigation Acts of the 1660s, England required colonial tobacco and sugar to be shipped only on English or colonial vessels and to pass through English ports before reaching foreign buyers.',
        hint: 'Ask which European country gained taxes and shipping profits from routing colonial trade through its own ports.',
        stem: 'What was the primary goal of the Navigation Acts described above?',
        choices: [
          'To encourage the colonies to trade freely with France and Spain',
          'To protect Indigenous hunting grounds west of the Appalachians',
          'To enforce mercantilism by keeping colonial trade profits inside the British Empire',
          'To end the plantation system in Virginia and South Carolina'
        ],
        answer: 2,
        coach: ['Passing through English ports restricted trade with rival powers rather than freeing it.', 'The Proclamation of 1763, not the 1660s Navigation Acts, addressed western land settlement.', null, 'Tobacco and sugar plantations grew under this system rather than ending.'],
        explain: 'The Navigation Acts put **mercantilism** into practice by channeling valuable colonial raw goods through English ports and ships so Britain captured the duties and profits.'
      },
      {
        type: 'fill', skill: sColRegions,
        stimulus: TBL_COL_LEDGER,
        hint: 'Find the tobacco, rice, and indigo percentage for the Southern Colonies and subtract the percentage for New England.',
        stem: 'According to the practice 1750 colonial port ledger, how many percentage points higher was the Southern Colonies\' share of tobacco, rice, and indigo exports than New England\'s share?',
        suffix: 'percentage points',
        answer: [82],
        explain: 'In the practice ledger, tobacco, rice, and indigo accounted for **84%** of Southern Colonies cargo and **2%** of New England cargo: 84 - 2 = **82 percentage points**.'
      },
      {
        type: 'mc', skill: sColTrade,
        stimulus: 'Comparison of colonial labor systems: An indentured servant signed a contract to work for 4 to 7 years in exchange for ship passage to Virginia. An enslaved African brought through the Middle Passage was held in bondage for life, and any children born to an enslaved mother were also enslaved by colonial law.',
        hint: 'Focus on the two differences stated directly in the passage: length of service and legal status of children.',
        stem: 'How did chattel slavery in the English colonies differ from indentured servitude?',
        choices: [
          'Chattel slavery was permanent and hereditary, whereas indentured servitude lasted for a set contract period.',
          'Indentured servants were paid British naval officers.',
          'Chattel slavery was limited to New England shipbuilding towns.',
          'Indentured servants could never earn freedom, whereas enslaved people served seven-year terms.'
        ],
        answer: 0,
        coach: [null, 'Indentured servants worked off the cost of ship passage, not as naval officers.', 'Slavery existed across the colonies, especially on Southern and Caribbean plantations.', 'Careful—you reversed the two systems. Re-read which one lasted 4 to 7 years.'],
        explain: 'Indentured servitude ended after a fixed contract (usually 4–7 years), while **chattel slavery** was lifelong and passed down from parent to child.'
      },
      {
        type: 'mc', skill: sColExchange,
        stimulus: 'Historical summary: Before 1492, horses did not exist in North America, and potatoes did not exist in Europe. By the 1700s, Plains Indigenous nations used horses to hunt buffalo across wide distances, and potatoes had become a staple food feeding growing European populations.',
        hint: 'Look for a choice that captures two-way movement across the Atlantic rather than one-sided change.',
        stem: 'What broader historical pattern do both examples illustrate?',
        choices: [
          'European rulers banned all New World crops from entering Europe.',
          'Potatoes grew only in rocky New England soil.',
          'Plains nations traveled across the Atlantic Ocean to purchase horses in Spain.',
          'The Columbian Exchange altered daily life and economies on both sides of the Atlantic.'
        ],
        answer: 3,
        coach: ['Potatoes became a European staple, so they were not banned.', 'Potatoes came from the Andes in South America and thrived across Europe.', 'Horses were brought to the Americas by Spanish colonizers and spread overland.', null],
        explain: 'Both examples show two-way ecological exchange: Old World animals (horses) transformed life in the Americas, while New World crops (potatoes) transformed European food supplies.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sColExchange,
        stimulus: 'Record summary: In 1545, Spanish miners opened massive silver mines at Potosi in South America. That silver flowed across the Atlantic to Europe and across the Pacific to Asia, funding European wars and global trade.',
        hint: 'Connect American silver flowing to Europe and Asia with the concept of global exchange after 1492.',
        stem: 'Which development best explains how South American silver reshaped the world after 1492?',
        choices: [
          'It caused European nations to abandon sea trade and return to local barter.',
          'It linked the economies of the Americas, Europe, and Asia into a single global trade network.',
          'It ended Spanish interest in American colonies.',
          'It eliminated all diseases carried across the Atlantic Ocean.'
        ],
        answer: 1,
        coach: ['Global sea trade expanded sharply rather than shrinking to barter.', null, 'Silver wealth increased European competition for colonies.', 'Silver mining did not stop infectious diseases.'],
        explain: 'American silver tied the Western and Eastern Hemispheres into an interconnected global economy—another major effect of the post-1492 **Columbian Exchange**.'
      },
      {
        type: 'mc', skill: sColExchange,
        stimulus: 'Demographic summary: Scholars estimate that in parts of Mexico and the Caribbean, Indigenous populations dropped by 80% to 90% within a century of European contact, even in villages far from direct battles.',
        hint: 'Ask what could spread rapidly from person to person beyond battlefields.',
        stem: 'Why did Indigenous communities far from European armies suffer such severe population losses?',
        choices: [
          'They sailed to Europe in large numbers to find factory jobs.',
          'A series of earthquakes destroyed every coastal town.',
          'All crops in Mexico stopped growing after 1500.',
          'Old World infectious diseases spread rapidly along Native trade networks ahead of soldiers.'
        ],
        answer: 3,
        coach: ['Voluntary migration to European factories did not happen in the 1500s.', 'Disease, not earthquakes, explains widespread demographic collapse.', 'Native maize, beans, and squash continued to be grown.', null],
        explain: 'Viruses like smallpox spread from village to village along Indigenous trade paths, causing catastrophic losses even where European troops had never marched.'
      },
      {
        type: 'mc', skill: sColRegions,
        stimulus: 'Practice civic record (invented): A 1748 merchant journal from Philadelphia records buying wheat and flour from German-speaking farmers along the Susquehanna River and shipping barrels downstream to coastal buyers.',
        hint: 'Identify which colonial region is famous for mixed European settlers, Philadelphia trade, and wheat ("breadbasket") farming.',
        stem: 'Which colonial region is described in this journal entry?',
        choices: ['Spanish Florida', 'The Middle Colonies', 'The Southern Piedmont', 'New England'],
        answer: 1,
        coach: ['Philadelphia was in Pennsylvania, an English Middle Colony.', null, 'The Southern colonies centered on tobacco, rice, and indigo rather than Philadelphia wheat.', 'New England\'s rocky soil did not support large wheat surpluses for export.'],
        explain: 'Philadelphia, diverse German and English farmers, and grain exports identify the **Middle Colonies**—often called the colonial "breadbasket."'
      },
      {
        type: 'mc', skill: sColRegions,
        stimulus: 'Practice colonial advertisement (invented): "Wanted in Charleston, 1740: Experienced canal builders and field hands for low-lying coastal rice estates during the long, humid summer season."',
        hint: 'Match Charleston, rice estates, and a long humid summer season to the right region.',
        stem: 'Why were large rice estates concentrated around Charleston rather than in Massachusetts?',
        choices: [
          'Massachusetts banned all forms of agriculture in 1700.',
          'Charleston had steeper mountains and colder winters than Boston.',
          'South Carolina had a long, warm growing season and wet coastal lowlands suited to rice.',
          'Rice could only be sold inside New England towns.'
        ],
        answer: 2,
        coach: ['Massachusetts colonists farmed for local food; they did not ban agriculture.', 'Charleston is warm and flat along the coast, not mountainous or colder than Boston.', null, 'South Carolina rice was exported widely across the Atlantic.'],
        explain: 'Geography determined cash crops: South Carolina\'s warm, humid coastal plains supported **Southern plantation rice** cultivation, unlike rocky, cold New England.'
      },
      {
        type: 'mc', skill: sColTrade,
        stimulus: 'Historical summary: In 1789, Olaudah Equiano published an autobiography describing how, as a child in West Africa, he was kidnapped, marched to the coast, and chained below deck on a crowded ship bound for Barbados.',
        hint: 'Name the specific leg of Atlantic triangular trade from West Africa to the Americas.',
        stem: 'Which leg of the Atlantic trading system does Equiano\'s account describe?',
        choices: [
          'The Middle Passage',
          'The overland Oregon Trail',
          'The Transcontinental Railroad',
          'The Columbian grain route to London'
        ],
        answer: 0,
        coach: [null, 'The Oregon Trail was an 1840s wagon route in western North America.', 'Railroads were built in the 1800s.', 'Grain went from North America to Europe or the Caribbean, not enslaved Africans from West Africa.'],
        explain: 'The forced ocean voyage carrying enslaved Africans from West Africa to the Americas and the Caribbean is known as the **Middle Passage**.'
      },
      {
        type: 'mc', skill: sColTrade,
        stimulus: 'Historical summary: Under British trade rules in 1732, colonists in North America were barred from exporting colonial-made wool hats to other colonies or abroad, protecting hatmakers inside England.',
        hint: 'Connect a law protecting English manufacturers from colonial competition to British economic policy.',
        stem: 'What economic policy does the Hat Act of 1732 demonstrate?',
        choices: [
          'Mercantilism, which favored home-country manufacturers over colonial competitors',
          'Free trade, which removed every barrier between colonies and foreign ports',
          'Socialism, which required equal wages for every artisan',
          'Isolationism, which stopped British ships from crossing the Atlantic'
        ],
        answer: 0,
        coach: [null, 'Banning colonial exports is the opposite of free trade.', 'This law protected private English guilds and trade balance, not equal-wage socialism.', 'Britain relied heavily on Atlantic shipping.'],
        explain: 'Banning colonial finished goods like hats ensured colonies remained buyers of English manufactures—a classic rule of **mercantilism**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 2: The American Revolution (20m)
     ====================================================================== */
  const sRevCauses = 'Trace how British taxes led to colonial resistance';
  const sRevDocs = 'Analyze founding claims in primary documents';
  const sRevGov = 'Explain why the Articles of Confederation failed';

  const FIG_REV_TIMELINE = F.fig(
    F.numberLine({
      min: 1760, max: 1790, step: 5, labelEvery: 5, width: 540,
      label: 'Timeline of the American Revolution from 1763 to 1787',
      points: [
        { v: 1763, label: '1763 War ends', color: '#2563eb' },
        { v: 1765, label: '1765 Stamp Act', color: '#ea580c', below: true },
        { v: 1776, label: '1776 Declaration', color: '#b91c1c' },
        { v: 1781, label: '1781 Yorktown', color: '#15803d', below: true },
        { v: 1783, label: '1783 Paris Treaty', color: '#7c3aed' },
        { v: 1787, label: '1787 Constitution', color: '#1b2533', below: true }
      ]
    }),
    'Key milestones from the end of the French and Indian War (1763) to the drafting of the U.S. Constitution (1787).'
  );

  const P_REV_CIRCULAR = `**Practice colonial circular letter (invented):** *Merchants Committee of Cedarport, May 1766* — "To defend our liberties without bloodshed, let every shopkeeper in town pledge to buy no British woolens or paper goods until Parliament repeals taxes passed without our consent."`;

  L({
    id: 'ss-revolution',
    guided: true,
    objectives: [
      'Trace how British war debt, taxes, and colonial boycotts escalated into the Revolutionary War',
      'Analyze natural rights and consent of the governed in the Declaration of Independence',
      'Compare weaknesses of the Articles of Confederation with solutions in the 1787 Constitution'
    ],
    examples: {
      [sRevCauses]: 'From French and Indian War debt to resistance',
      [sRevDocs]: 'Natural rights in the Declaration of Independence',
      [sRevGov]: 'From victory to a stronger Constitution'
    },
    body: `
      **Quick check** · Reading a timeline span: The Stamp Act was passed in 1765, and the Declaration of Independence was adopted in 1776. How many years passed between those two events?

      :::solution Check your answer
      **11 years** (1776 - 1765 = 11). Remembering that gap helps avoid a common GED trap: colonists did not demand total independence the day the first tax passed.
      :::

      Read this practice merchant notice inspired by colonial protests in the 1760s:

      > ${P_REV_CIRCULAR}

      Predict why colonists chose a **boycott** (refusing to buy British goods) in 1766 rather than immediately declaring independence and fighting a war.

      :::solution Check your prediction
      In 1766, most colonists still saw themselves as British subjects who wanted Parliament to respect their rights, not break away completely. Hitting British merchants' profits through boycotts pushed Parliament to repeal unpopular taxes without starting an armed rebellion. You will revisit that distinction at the end of the lesson.
      :::

      If you watch the video, listen for how each British tax led to a sharper colonial response between 1763 and 1776.

      {{video}}

      ## From French and Indian War debt to resistance

      A **colonial tax boycott** was an organized refusal to buy British goods in order to pressure Parliament to repeal taxes passed without colonial representation. Tracing the chain of cause and effect from 1763 to 1776 shows why peaceful protests eventually turned into armed conflict.

      Why did Britain suddenly start taxing the thirteen colonies after decades of leaving them largely alone? Winning the **French and Indian War (1754–1763)** forced France out of North America, but it left Great Britain with massive war debt and heavy costs to station troops along the frontier. British leaders argued the colonies should help pay for their own defense. Colonists replied with **"no taxation without representation"**—because they had no elected members in Parliament, only their own colonial assemblies could tax them.

      ${FIG_REV_TIMELINE}

      | British measure (year) | What Britain did | Colonial response |
      |---|---|---|
      | **Proclamation of 1763** | Barred colonial settlement west of the Appalachians | Angry frontier settlers ignored the line |
      | **Sugar Act (1764) & Stamp Act (1765)** | Taxed imported molasses and printed paper goods | Boycotts, Stamp Act Congress, protests forced Stamp Act repeal (1766) |
      | **Declaratory (1766) & Townshend Acts (1767)** | Claimed full authority; taxed glass, lead, paint, paper, tea | Renewed boycotts; British troops sent to Boston |
      | **Tea Act & Boston Tea Party (1773)** | Gave British East India Co. tea monopoly | Sons of Liberty dumped 342 chests of tea into Boston Harbor |
      | **Coercive / Intolerable Acts (1774)** | Closed Boston Harbor, restricted town meetings, expanded **Quartering** (housing troops) | **First Continental Congress** met to coordinate boycotts and defense |

      {{check:0}}

      {{check:1}}

      ## Natural rights in the Declaration of Independence

      The **Declaration of Independence** (adopted July 4, 1776) is the founding document written mainly by Thomas Jefferson to explain why the thirteen colonies were separating from Great Britain. Knowing its core logic helps you connect Enlightenment ideas to American political claims.

      Why did the Continental Congress wait until 1776—after fighting had already broken out at Lexington and Concord (April 1775)—to declare independence? Many delegates hoped for reconciliation with King George III until Thomas Paine's pamphlet *Common Sense* (January 1776) convinced broad audiences that breaking from monarchy was necessary.

      > ${EX_DECLARATION}

      Read the sequence inside that single paragraph:
      1. People hold **unalienable rights** (rights that cannot be taken away), including life, liberty, and the pursuit of happiness.
      2. Governments get their legitimate authority from the **consent of the governed**.
      3. When a government destroys those rights, the people have the right to alter or abolish it—followed in the document by a long list of specific grievances against the king.

      Winning independence still required military endurance and foreign help. After the American victory at **Saratoga (1777)** proved the Continental Army could win major battles, **France** signed an alliance (1778) supplying money, troops, and warships. Combined American and French forces trapped the British army at **Yorktown (1781)**, leading to the **Treaty of Paris (1783)**, in which Britain formally recognized U.S. independence.

      {{check:2}}

      ## From victory to a stronger Constitution

      The **Articles of Confederation** (ratified 1781) was the United States' first national plan of government, intentionally keeping the central government weak so states kept most power. Examining why that first system broke down explains what the 1787 Constitution was built to fix.

      Why did the founders create such a weak central government at first? Fresh from fighting a distant king and Parliament, Americans feared a strong national executive or national tax power. Yet by the mid-1780s, veterans went unpaid, states taxed each other's goods, and **Shays' Rebellion (1786–1787)**—an armed uprising by indebted Massachusetts farmers—showed the Confederation could not keep order or raise troops on its own.

      | Weakness under Articles of Confederation | Fix in the 1787 U.S. Constitution |
      |---|---|
      | Congress could not levy taxes; had to ask states for money | Congress gained power to tax and borrow |
      | No national president or independent federal court system | Created executive branch (President) and federal judiciary |
      | Congress could not regulate interstate or foreign trade | Congress gained power to regulate interstate and foreign commerce |
      | Amending required all 13 states to agree | Amendments required two-thirds of Congress and three-fourths of states |

      {{check:3}}

      > [!warn] Timeline traps on the American Revolution
      > - **1776 vs. 1787:** The **Declaration of Independence (1776)** announced separation from Britain; it did *not* set up the three-branch government. That came later in the **U.S. Constitution (1787)**.
      > - **Early protests vs. independence:** In 1765, protesters sought repeal of specific taxes ("no taxation without representation"), not yet a separate country.

      ## Back to the 1766 merchant boycott

      Return to the 1766 Cedarport circular letter calling on shopkeepers to boycott British woolens and paper. Connect that tactic to the 1765–1776 shift in colonial goals.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sRevCauses, contextInLesson: true,
        stimulus: 'Context summary: After winning the French and Indian War (1754–1763), Britain faced heavy war debt and stationed troops in North America. Parliament passed the Sugar Act (1764) and Stamp Act (1765), arguing colonies should help pay for their defense.',
        hint: 'Focus on why colonists opposed the Stamp Act even when the tax rate itself was modest.',
        stem: 'Why did colonists object so strongly to the Stamp Act of 1765?',
        choices: [
          'They refused to pay any taxes passed by their own local assemblies.',
          'They had already adopted the U.S. Constitution banning all paper taxes.',
          'They believed Parliament had no right to tax them when they had no elected representatives there.',
          'They wanted France to regain control of Quebec and the Ohio Valley.'
        ],
        answer: 2,
        coach: ['Colonists paid taxes voted by their own colonial legislatures; the issue was who voted for the tax.', 'The U.S. Constitution was written 22 years later in 1787.', null, 'Colonists fought alongside Britain against France and did not want French rule restored.'],
        explain: 'The core colonial objection was **"no taxation without representation"**: colonists accepted taxes approved by their own elected assemblies, not by a Parliament in London where they had no seat.'
      },
      {
        type: 'fill', skill: sRevCauses, contextInLesson: true,
        stimulus: FIG_REV_TIMELINE,
        hint: 'Subtract the year the French and Indian War ended (1763) from the year the Treaty of Paris recognized U.S. independence (1783).',
        stem: 'Using the timeline, how many years passed between the end of the French and Indian War in 1763 and the Treaty of Paris recognizing U.S. independence in 1783?',
        suffix: 'years',
        answer: [20],
        explain: '1783 - 1763 = **20 years** separated the Treaty of Paris ending the French and Indian War and the Treaty of Paris ending the Revolutionary War.'
      },
      {
        type: 'mc', skill: sRevDocs, contextInLesson: true,
        stimulus: EX_DECLARATION,
        hint: 'Check what the excerpt says gives a government its "just powers."',
        stem: 'According to this excerpt from the Declaration of Independence, where does a government\'s rightful authority come from?',
        choices: [
          'Hereditary kings chosen by birthright',
          'The consent of the governed',
          'Military victories won over neighboring nations',
          'Parliamentary trade monopolies'
        ],
        answer: 1,
        coach: ['The Declaration rejects hereditary monarchy rather than basing authority on it.', null, 'Military force is not named as the source of just power.', 'Trade monopolies like the Tea Act were grievances, not legitimate authority.'],
        explain: 'The excerpt states directly that governments derive *"their just powers from the consent of the governed"* in order to protect unalienable rights.'
      },
      {
        type: 'drag', skill: sRevGov,
        hint: 'Remember that the Articles of Confederation lacked tax power, a president, and federal courts, which the 1787 Constitution added.',
        stem: 'Drag each feature to show whether it describes the **Articles of Confederation (1781)** or the **U.S. Constitution (1787)**.',
        items: [
          'Congress could not levy direct taxes and had to request funds from states',
          'Created an executive branch led by a President and a federal court system',
          'Required unanimous agreement of all 13 states to pass amendments',
          'Gave Congress power to regulate interstate and foreign commerce'
        ],
        targets: [
          { label: 'Articles of Confederation (1781)', answer: [0, 2] },
          { label: 'U.S. Constitution (1787)', answer: [1, 3] }
        ],
        explain: 'Under the Articles, Congress lacked tax power (0) and needed all 13 states to amend the plan (2). The 1787 Constitution added a President and federal courts (1) and gave Congress commerce power (3).'
      },
      {
        type: 'mc', skill: sRevCauses, contextInLesson: true,
        stimulus: P_REV_CIRCULAR,
        hint: 'Notice the phrase "defend our liberties without bloodshed" and the year 1766—ten years before independence was declared.',
        stem: 'What does this 1766 merchant circular show about colonial goals in the decade before 1776?',
        choices: [
          'Merchants supported Parliament\'s right to tax paper goods without consent.',
          'French warships had already arrived in Cedarport harbor in 1766.',
          'Colonial leaders were already fighting to abolish every state legislature.',
          'Early protests used economic pressure to win repeal of taxes rather than seeking immediate independence.'
        ],
        answer: 3,
        coach: ['The circular explicitly opposes taxes "passed without our consent."', 'The French alliance was signed in 1778, twelve years later.', 'State/colonial legislatures were where colonists wanted taxing power kept.', null],
        explain: 'In 1766, boycotts aimed to hurt British trade so Parliament would repeal specific taxes—showing that resistance escalated over time before **independence** became the formal goal in 1776.'
      }
    ],
    keyPoints: [
      'British debt from the French and Indian War (1754–1763) led to new colonial taxes, sparking boycotts and "no taxation without representation."',
      'The Declaration of Independence (1776) grounded independence in unalienable rights and the consent of the governed.',
      'French support after Saratoga (1777) helped secure victory at Yorktown (1781) and independence in the 1783 Treaty of Paris.',
      'Weaknesses in the Articles of Confederation—no tax power, no executive, no national commerce rule—led delegates to write the U.S. Constitution in 1787.'
    ],
    quiz: [
      {
        type: 'mc', skill: sRevCauses, followUp: true,
        stimulus: 'Historical sequence (1773–1774): After Boston protesters dumped 342 chests of East India Company tea into Boston Harbor in December 1773, Parliament passed the Coercive (Intolerable) Acts in 1774, closing Boston Harbor, restricting Massachusetts town meetings, and expanding the Quartering Act.',
        prediction: 'Before reading the choices, predict how the other twelve colonies reacted when Parliament singled out Massachusetts with harsh punishments.',
        predictionHint: 'Did the other colonies stay quiet out of fear, or unite to support Boston?',
        hint: 'Remember what meeting took place in Philadelphia later in 1774.',
        stem: 'What was the major colonial effect of the Coercive (Intolerable) Acts of 1774?',
        choices: [
          'Massachusetts merchants repaid Britain immediately to reopen the harbor.',
          'Delegates from twelve colonies met in the First Continental Congress to coordinate aid and boycotts.',
          'Southern colonies withdrew from Atlantic trade permanently.',
          'Parliament granted colonies three seats in the House of Commons.'
        ],
        answer: 1,
        coach: ['Instead of backing down, colonists rallied behind Boston.', null, 'Colonies coordinated a unified boycott of British trade, not a permanent withdrawal from all Atlantic commerce.', 'Parliament never granted colonial seats in the House of Commons.'],
        explain: 'Rather than isolating Massachusetts, the **Intolerable Acts** alarmed the other colonies and spurred them to convene the **First Continental Congress (1774)**.'
      },
      {
        type: 'mc', skill: sRevDocs, followUp: true,
        stimulus: EX_DECLARATION,
        hint: 'Look at the final clause of the excerpt: what can people do when a government becomes "destructive of these ends"?',
        stem: 'According to the Declaration of Independence, what should citizens do if a government repeatedly violates their basic rights?',
        choices: [
          'Stop participating in local town meetings',
          'Wait for the monarch to appoint new governors',
          'Pay higher taxes to stabilize the treasury',
          'Alter or abolish that government and form a new one that protects their safety and happiness'
        ],
        answer: 3,
        coach: ['It calls for active civic change, not withdrawal.', 'The excerpt places action in the hands of the people, not the monarch.', 'Taxes are not mentioned as a remedy for destructive government.', null],
        explain: 'The excerpt explicitly states *"it is the Right of the People to alter or to abolish it, and to institute new Government"* when a ruler destroys natural rights.'
      },
      {
        type: 'mc', skill: sRevGov, followUp: true,
        stimulus: 'Historical summary (1786–1787): Under the Articles of Confederation, Congress owed millions in Revolutionary War debt to soldiers and foreign lenders, yet had no authority to collect taxes. In western Massachusetts, debt-strapped farmers led by Daniel Shays shut down county courts to stop farm foreclosures, and the national government lacked funds or troops to respond.',
        hint: 'Ask what national weakness Shays\' Rebellion exposed to leaders across the states.',
        stem: 'How did the events of 1786–1787 influence the Constitutional Convention?',
        choices: [
          'They persuaded leaders that the national government needed real powers to tax, maintain order, and enforce laws.',
          'They convinced delegates to abolish all state courts permanently.',
          'They proved that unanimous state approval made amendments quick and reliable.',
          'They led the United States to rejoin Great Britain under a new treaty.'
        ],
        answer: 0,
        coach: [null, 'State courts continued to exist under the Constitution.', 'Unanimous approval made amending the Articles nearly impossible, not quick.', 'No movement sought to rejoin the British Empire.'],
        explain: 'Congress\'s inability to pay debts or respond to **Shays\' Rebellion** convinced delegates in Philadelphia to replace the Articles with a stronger **Constitution (1787)**.'
      },
      {
        type: 'dropdown', skill: sRevCauses,
        stimulus: 'Military turning points (1777–1783): The American victory at Saratoga in 1777 convinced France to enter the war as a U.S. ally. In 1781, French warships blocked British escape by sea while American and French troops surrounded Cornwallis on land.',
        hint: 'Match the 1781 decisive battle and the 1783 peace agreement.',
        stem: 'Following the French alliance, combined forces won the decisive 1781 siege at [[0]], leading Great Britain to recognize American independence in the 1783 [[1]].',
        blanks: [
          { options: ['Boston', 'Yorktown', 'Saratoga'], answer: 1 },
          { options: ['Mayflower Compact', 'Treaty of Paris', 'Articles of Confederation'], answer: 1 }
        ],
        explain: 'French naval and army aid helped trap General Cornwallis at **Yorktown (1781)**, and British recognition of U.S. independence became official in the **Treaty of Paris (1783)**.'
      },
      {
        type: 'mc', skill: sRevDocs,
        stimulus: 'A student writes: "The Declaration of Independence (1776) created the office of the U.S. President and the Supreme Court so that colonists could enforce their new laws."',
        hint: 'Check which document was written in 1776 and which document created the three branches of government in 1787.',
        stem: 'Which correction fixes the historical mistake in the student\'s statement?',
        choices: [
          'The Articles of Confederation created the Supreme Court in 1776.',
          'George Washington wrote the Declaration of Independence to pass the Stamp Act.',
          'The Declaration of Independence explained why the colonies broke from Britain; the 1787 Constitution later created the President and Supreme Court.',
          'The Declaration of Independence was actually written in 1789 after the French Revolution.'
        ],
        answer: 2,
        coach: ['The Articles of Confederation had no national court system or president.', 'Washington led the army; Jefferson drafted the Declaration, and Parliament passed the Stamp Act.', null, 'The Declaration of Independence was adopted in 1776, before the 1789 French Revolution.'],
        explain: 'A classic GED trap blends 1776 and 1787. The **Declaration (1776)** justified independence, whereas the **U.S. Constitution (1787)** established the Presidency and federal courts.'
      },
      {
        type: 'mc', skill: sRevGov,
        stimulus: 'Practice historical comparison (invented summaries): Document A (1787 merchant petition from Riverton) complains that neighboring states charge tariffs on Riverton wagons crossing state lines. Document B (1787 farm town meeting) worries that giving a central Congress broad tax powers could repeat Parliament\'s distant taxes.',
        hint: 'Notice how one source highlights trade problems under the Articles while the other fears overreach by a strong central government.',
        stem: 'Which constitutional principle was designed to address *both* concerns—fixing interstate trade barriers while limiting central abuse?',
        choices: [
          'Returning power to the Articles of Confederation without changes',
          'Giving every state governor a lifetime veto over federal laws',
          'Granting Congress commerce powers while dividing government into three branches with checks and balances',
          'Letting the President levy taxes without congressional approval'
        ],
        answer: 2,
        coach: ['Keeping the Articles unchanged would leave interstate tariff barriers unsolved.', 'State governors do not hold lifetime vetoes over federal law.', null, 'Under the Constitution, Congress—not the President alone—holds the power to levy taxes.'],
        explain: 'The 1787 Constitution solved interstate trade disputes by granting Congress commerce power, while addressing fears of tyranny through **separation of powers and checks and balances**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sRevCauses,
        stimulus: 'Historical summary: After the Seven Years\' War (French and Indian War) ended in 1763, Britain prohibited colonial settlement west of the Appalachian Mountains in the Proclamation of 1763 to avoid costly frontier wars with Native American nations.',
        hint: 'Ask why British officials tried to limit westward settlement while also taxing the colonies.',
        stem: 'Why did the Proclamation of 1763 anger many colonists?',
        choices: [
          'It blocked colonists from moving onto western lands they expected to settle after the war.',
          'It gave all New England harbors back to France.',
          'It abolished colonial assemblies in Virginia and Pennsylvania.',
          'It forced every colonist to serve in the British navy.'
        ],
        answer: 0,
        coach: [null, 'France lost its North American mainland territories in 1763.', 'Colonial assemblies remained active in 1763.', 'The Proclamation governed western land boundaries, not naval service.'],
        explain: 'Many colonists had fought or invested in land claims in the Ohio River Valley; barring settlement west of the Appalachians created early resentment toward British rule.'
      },
      {
        type: 'mc', skill: sRevCauses,
        stimulus: 'Practice civic record (invented): Town resolution, 1774 — "Whereas Parliament has closed the port of Boston, our town shall ship 200 barrels of corn overland to Boston families and halt all purchases of British tea."',
        hint: 'Notice the date (1774) and the mention of closing Boston Harbor.',
        stem: 'Which British action directly prompted towns across the colonies to send aid like this to Boston?',
        choices: [
          'The Stamp Act repeal of 1766',
          'The ratification of the Bill of Rights',
          'The Treaty of Paris of 1783',
          'The Coercive (Intolerable) Acts of 1774'
        ],
        answer: 3,
        coach: ['The Stamp Act repeal eased tensions temporarily in 1766.', 'The Bill of Rights was ratified in 1791.', 'The 1783 Treaty of Paris ended the Revolutionary War.', null],
        explain: 'Closing Boston Harbor was a centerpiece of the **Coercive (Intolerable) Acts of 1774**, which ironically united the other colonies in support of Massachusetts.'
      },
      {
        type: 'mc', skill: sRevDocs,
        stimulus: 'Paraphrase of Thomas Paine\'s *Common Sense* (January 1776): Paine argued that it made no sense for an island (Britain) to rule an entire continent, and that hereditary kings held no natural right to govern free people.',
        hint: 'Think about what shift in colonial opinion *Common Sense* helped produce in early 1776.',
        stem: 'How did Thomas Paine\'s *Common Sense* influence the American Revolution?',
        choices: [
          'It persuaded Parliament to give the colonies seats in the House of Lords.',
          'It urged colonists to declare full independence from Britain and monarchy rather than seeking compromise with the king.',
          'It outlined the three-branch system used in the 1787 Constitution.',
          'It proposed keeping King George III as head of a North American empire.'
        ],
        answer: 1,
        coach: ['Paine addressed American colonists, not Parliament.', null, 'The three-branch Constitution came in 1787, eleven years later.', 'Paine attacked hereditary monarchy directly.'],
        explain: 'Written in plain language for ordinary readers, *Common Sense* shifted public opinion from seeking tax compromises toward full **independence (1776)**.'
      },
      {
        type: 'mc', skill: sRevDocs,
        stimulus: 'Historical summary: In Section 2 of the Declaration of Independence, Jefferson listed 27 grievances against King George III—including dissolving colonial legislatures, keeping standing armies in peacetime, and imposing taxes without consent.',
        hint: 'Connect the grievances back to the principle stated in the Declaration\'s opening: if a government destroys rights, people may replace it.',
        stem: 'Why did the Declaration of Independence include a long list of specific grievances against the king?',
        choices: [
          'To list the exact border lines between Canada and Mexico',
          'To propose a new tax rate for imported molasses',
          'To nominate George Washington as the first President',
          'To provide evidence that British rule had become destructive of colonists\' rights, justifying independence'
        ],
        answer: 3,
        coach: ['Borders with Mexico were not part of the 1776 Declaration.', 'The list cites grievances to prove tyranny, not to set new tax rates.', 'The presidency did not exist until 1789 under the 1787 Constitution.', null],
        explain: 'Under social-contract reasoning, people must show *why* a government has broken its duty. The 27 grievances served as **evidence** justifying separation.'
      },
      {
        type: 'mc', skill: sRevGov,
        stimulus: 'Practice historical problem (invented): In 1785, Congress under the Articles of Confederation asked the 13 states to contribute $3 million to pay foreign war debts, but states sent less than a quarter of the requested amount.',
        hint: 'Ask why Congress could not force the states to pay their assigned shares in 1785.',
        stem: 'Which weakness of the Articles of Confederation caused this budget shortfall?',
        choices: [
          'The President vetoed every tax bill Congress passed.',
          'Congress had no constitutional power to levy or collect taxes directly.',
          'All paper money had been replaced by gold coins in 1781.',
          'The Supreme Court ruled war debts unconstitutional.'
        ],
        answer: 1,
        coach: ['There was no President under the Articles of Confederation.', null, 'Paper currency issues actually worsened inflation; the core barrier was lack of tax authority.', 'There was no national Supreme Court under the Articles.'],
        explain: 'Under the **Articles of Confederation**, Congress could only *request* money from states; without taxing power, the national government remained chronically broke.'
      },
      {
        type: 'mc', skill: sRevGov,
        stimulus: 'Historical summary: During the 1787–1788 ratification debate, Federalists argued for a stronger national government under the new Constitution, while Anti-Federalists warned it lacked a list of individual protections and could overpower the states.',
        hint: 'Remember what was added shortly after ratification (1791) to win over skeptical states.',
        stem: 'How did supporters of the Constitution satisfy Anti-Federalist concerns during ratification?',
        choices: [
          'By keeping the unanimous amendment rule from the Articles',
          'By deleting the office of the President before the vote',
          'By promising to add a Bill of Rights protecting individual freedoms after ratification',
          'By letting British judges review American court cases'
        ],
        answer: 2,
        coach: ['Article V replaced unanimous consent with supermajorities.', 'The presidency remained in Article II of the Constitution.', null, 'U.S. courts remained independent of British authority.'],
        explain: 'Promising a **Bill of Rights** (ratified as the first ten amendments in 1791) reassured Anti-Federalists that individual liberties would be protected against federal overreach.'
      }
    ]
  });

  /* ======================================================================
     Lesson 3: The Early Republic and Westward Expansion (20m)
     ====================================================================== */
  const sExpLand = 'Evaluate territorial growth and its human costs';
  const sExpTech = 'Connect transportation changes to settlement';
  const sExpSection = 'Analyze how expansion worsened the slavery debate';

  const FIG_EXP_TIMELINE = F.fig(
    F.numberLine({
      min: 1800, max: 1870, step: 10, labelEvery: 10, width: 540,
      label: 'Timeline of U.S. expansion and sectional milestones from 1803 to 1869',
      points: [
        { v: 1803, label: '1803 Louisiana', color: '#2563eb' },
        { v: 1812, label: '1812 War', color: '#64748b', below: true },
        { v: 1830, label: '1830 Removal Act', color: '#b91c1c' },
        { v: 1849, label: '1849 Gold Rush', color: '#ea580c', below: true },
        { v: 1854, label: '1854 KS-NE Act', color: '#7c3aed' },
        { v: 1869, label: '1869 Rail link', color: '#15803d', below: true }
      ]
    }),
    'Major milestones from the Louisiana Purchase (1803) to the completion of the Transcontinental Railroad (1869).'
  );

  const P_EXP_PAIR = `
**Source A — Newspaper editorial summary (1845):** Advocates of **"Manifest Destiny"** argued that the United States was destined to spread from the Atlantic to the Pacific, describing western plains and valleys as open land waiting for American farms and towns.

**Source B — Historical record of Cherokee removal (1830–1839):** Following the **Indian Removal Act of 1830**, U.S. troops forced roughly 16,000 Cherokee people from their farms, towns, and schools in the Southeast to Indian Territory (present-day Oklahoma) along the **Trail of Tears**, where an estimated 4,000 died from cold, hunger, and disease.`;

  const TBL_EXP_COMPROMISE = `
| Law (year) | What it did | Effect on sectional tension |
|---|---|---|
| **Missouri Compromise (1820)** | Admitted Missouri (slave) and Maine (free); banned slavery north of latitude 36°30' in the Louisiana Territory | Kept Senate balance temporarily for 30+ years |
| **Compromise of 1850** | Admitted California (free); allowed popular sovereignty in Utah/New Mexico; passed stricter Fugitive Slave Act | Angered both abolitionists (Fugitive Slave Act) and pro-slavery leaders |
| **Kansas-Nebraska Act (1854)** | Allowed settlers in Kansas and Nebraska (**popular sovereignty**) to vote on slavery, repealing the 36°30' ban | Sparked violent clashes ("Bleeding Kansas") and broke apart national parties |`;

  L({
    id: 'ss-expansion',
    guided: true,
    objectives: [
      'Trace how the Louisiana Purchase, War of 1812, and Manifest Destiny expanded U.S. borders while displacing Native nations',
      'Distinguish the roles of the Oregon Trail, California Gold Rush, and Transcontinental Railroad in western settlement',
      'Explain how adding new western territories deepened conflict over slavery'
    ],
    examples: {
      [sExpLand]: 'Louisiana Purchase, Manifest Destiny, and removal',
      [sExpTech]: 'Trails, Gold Rush, and the Transcontinental Railroad',
      [sExpSection]: 'Compromises over slavery in new territories'
    },
    body: `
      **Quick check** · Comparing land area: Before 1803, the United States covered about 890,000 square miles. The Louisiana Purchase added roughly 828,000 square miles. Did that purchase shrink the nation, increase it slightly, or nearly double its size?

      :::solution Check your answer
      **It nearly doubled the size of the country.** Adding 828,000 square miles to 890,000 square miles almost doubled U.S. territory overnight and secured control of the Mississippi River and the port of New Orleans.
      :::

      Compare these two perspectives on 19th-century expansion:

      > ${P_EXP_PAIR}

      If a historian reads Source A's claim about "open land waiting for farms," what does Source B force them to question before accepting that claim?

      :::solution Check your prediction
      Source B shows the West and Southeast were **not empty**—Native American nations already lived, farmed, and governed communities on those lands. "Open land" reflected settler expansion goals, not the reality on the ground. You will check this source comparison at the end of the lesson.
      :::

      If you watch the video, listen for how expanding territory created two colliding trends: booming western growth and a bitter national crisis over slavery.

      {{video}}

      ## Louisiana Purchase, Manifest Destiny, and removal

      **Manifest Destiny** was the 1840s belief that the United States was meant to expand its territory all the way to the Pacific Ocean. Examining both expansionist arguments and Indigenous records helps you evaluate who benefited and who paid the price.

      Why did U.S. borders expand so rapidly after 1800? In 1803, President Thomas Jefferson bought the **Louisiana Purchase** from France for $15 million, securing New Orleans so western farmers could ship grain down the Mississippi River. Soon after, the **War of 1812 (1812–1815)**—fought against Britain over trade restrictions and impressment of U.S. sailors—confirmed U.S. independence, weakened British-allied Indigenous confederacies, and boosted national confidence. By the 1840s, the United States annexed Texas (1845), settled the Oregon boundary with Britain (1846), and gained California and the Southwest after the **Mexican-American War (1846–1848)**.

      ${FIG_EXP_TIMELINE}

      Yet expansion meant forced displacement for Native peoples. Under the **Indian Removal Act of 1830**, signed by President Andrew Jackson, the federal government pressured and forced Southeastern nations—including Cherokee, Creek, Choctaw, Chickasaw, and Seminole communities—to move west of the Mississippi River. Even after the Supreme Court ruled in *Worcester v. Georgia* (1832) that Georgia could not enforce state laws inside Cherokee territory, removal went forward, culminating in the **Trail of Tears (1838–1839)**.

      {{check:0}}

      {{check:1}}

      ## Trails, Gold Rush, and the Transcontinental Railroad

      **Westward transportation routes** were the overland paths and rail lines that carried settlers, miners, and goods across the continent during the 1800s. Keeping each route's purpose straight prevents a classic GED mix-up.

      Why did western migration accelerate in waves between 1840 and 1870? First, in the 1840s, families traveled six months by covered wagon along the **Oregon Trail** seeking fertile farmland in the Pacific Northwest. Next, in 1848–1849, the **California Gold Rush** drew hundreds of thousands of "Forty-Niners" from the eastern states, Europe, Latin America, and China, rapidly turning California into a state (1850). Finally, completed in **1869** at Promontory Summit, Utah, the **Transcontinental Railroad**—built largely by **Irish and Chinese immigrant** laborers—cut coast-to-coast travel from months to roughly a week and connected western cattle, grain, and mines to eastern factories.

      {{check:2}}

      > [!warn] Two completely different "railroads"
      > Do not confuse the **Transcontinental Railroad** (an 1869 steel-track train line across the West) with the **Underground Railroad** (a secret pre-Civil War network of people and safe houses helping enslaved people escape to freedom in the North and Canada).

      ## Compromises over slavery in new territories

      **Sectionalism** is intense loyalty to the interests of one's own region—North, South, or West—above the nation as a whole. Every time the United States added new western land, Congress faced an urgent question: would new states allow slavery or ban it?

      Why did adding one state threaten national stability? Both free states and slave states watched the U.S. Senate closely: if either side gained a lasting majority, it feared the other would pass or block laws on slavery and tariffs.

      ${TBL_EXP_COMPROMISE}

      Notice how each compromise held for less time than the one before it. The **Kansas-Nebraska Act (1854)** replaced a clear geographic boundary (36°30') with **popular sovereignty**—letting local voters decide—which drew armed pro-slavery and anti-slavery settlers into **"Bleeding Kansas"** and pushed the nation toward civil war.

      {{check:3}}

      ## Back to the 1845 editorial and Cherokee removal

      Return to Source A ("Manifest Destiny" and "open land") and Source B (Cherokee removal along the Trail of Tears). Use what you learned to identify what Source A leaves out.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sExpLand,
        stimulus: 'Historical summary: In 1803, U.S. envoys hoping to buy just the port of New Orleans were offered the entire Louisiana Territory by France for $15 million, roughly three cents an acre.',
        hint: 'Think about why western American farmers needed New Orleans before buying the whole territory.',
        stem: 'Why was securing New Orleans and the Mississippi River so important to the United States in 1803?',
        choices: [
          'Western farmers needed the river and port to ship crops to market without foreign blockades.',
          'New Orleans was the only city with factories building steam locomotives in 1803.',
          'The purchase immediately ended slavery throughout all southern states.',
          'France threatened to move the U.S. capital to Oregon.'
        ],
        answer: 0,
        coach: [null, 'Steam locomotives were not running in the U.S. in 1803.', 'Slavery actually expanded into Louisiana and nearby territories.', 'Oregon was far outside French control in 1803.'],
        explain: 'Before railroads existed, farmers west of the Appalachians floated grain and pork down the Mississippi River to **New Orleans**; controlling that port secured U.S. trade.'
      },
      {
        type: 'mc', skill: sExpLand, contextInLesson: true,
        stimulus: 'Context summary: In Worcester v. Georgia (1832), the U.S. Supreme Court ruled that Georgia had no authority inside Cherokee territory. Nevertheless, federal and state officials enforced the Indian Removal Act of 1830, leading to the 1838–1839 Trail of Tears.',
        hint: 'Ask what gap existed between the Supreme Court\'s 1832 ruling and what actually happened in 1838.',
        stem: 'What does the contrast between *Worcester v. Georgia* (1832) and the Trail of Tears show about federal power in the 1830s?',
        choices: [
          'Court protections meant little when the executive branch refused to enforce them against removal pressure.',
          'The Cherokee Nation voted unanimously to sell all its lands in 1832.',
          'Supreme Court rulings automatically stop all state and executive actions immediately.',
          'Georgia became an independent country in 1838.'
        ],
        answer: 0,
        coach: [null, 'The Cherokee Nation petitioned Congress and fought removal in court.', 'Look at what happened in 1838—the ruling did not stop removal.', 'Georgia remained part of the United States.'],
        explain: 'Because the Supreme Court has no army of its own, its ruling in *Worcester v. Georgia* could not protect the Cherokee when President Jackson and state officials moved ahead with removal.'
      },
      {
        type: 'dropdown', skill: sExpTech,
        hint: 'Match the 1840s wagon route, the 1849 mining boom, and the 1869 coast-to-coast rail connection.',
        stem: 'In the 1840s, farm families traveled overland in wagons along the [[0]], whereas the 1849 boom in California was sparked by the [[1]], and coast-to-coast rail travel opened in 1869 via the [[2]].',
        blanks: [
          { options: ['Underground Railroad', 'Oregon Trail', 'Trail of Tears'], answer: 1 },
          { options: ['California Gold Rush', 'Louisiana Purchase', 'Missouri Compromise'], answer: 0 },
          { options: ['Underground Railroad', 'Transcontinental Railroad', 'Erie Canal'], answer: 1 }
        ],
        explain: 'Families walked and drove wagons along the **Oregon Trail**; miners rushed west in the **California Gold Rush**; and the **Transcontinental Railroad** (not the secret Underground Railroad) connected Atlantic and Pacific rail lines in 1869.'
      },
      {
        type: 'mc', skill: sExpSection, contextInLesson: true,
        stimulus: TBL_EXP_COMPROMISE,
        hint: 'Compare how the Missouri Compromise (1820) handled western territories versus how the Kansas-Nebraska Act (1854) changed that rule.',
        stem: 'According to the table, why did the Kansas-Nebraska Act of 1854 worsen sectional conflict?',
        choices: [
          'It banned railroad construction across Kansas and Nebraska.',
          'It gave the Supreme Court power to appoint all western territorial governors.',
          'It repealed the 36°30\' geographic ban on slavery and let local settlers vote on the issue, triggering violent clashes.',
          'It immediately freed every enslaved person in Missouri and Maine.'
        ],
        answer: 2,
        coach: ['Stephen Douglas pushed the Kansas-Nebraska Act partly to promote a northern railroad route.', 'Popular sovereignty gave the vote to territorial settlers, not governors chosen by the Court.', null, 'It did not free enslaved people in Missouri.'],
        explain: 'Repealing the 1820 Missouri Compromise line and adopting **popular sovereignty** triggered a race by armed pro-slavery and anti-slavery settlers into **"Bleeding Kansas."**'
      },
      {
        type: 'mc', skill: sExpLand, contextInLesson: true,
        stimulus: P_EXP_PAIR,
        hint: 'Compare how Source A describes western lands with the reality documented in Source B.',
        stem: 'Why is Source A\'s description of western lands as "open land waiting for American farms" misleading when compared with Source B?',
        choices: [
          'It claims the Oregon Trail reached Florida instead of the Pacific Northwest.',
          'It ignores the fact that Indigenous nations already lived on, farmed, and governed those lands before forced removal.',
          'It exaggerates the height of the Appalachian Mountains.',
          'It proves that the Trail of Tears took place before the Declaration of Independence.'
        ],
        answer: 1,
        coach: ['Source A discusses Atlantic-to-Pacific expansion, not Florida.', null, 'Mountains are not the issue in comparing these two texts.', 'The Trail of Tears happened in the 1830s, decades after 1776.'],
        explain: 'Source A presents "Manifest Destiny" as settling empty wilderness, leaving out the **Indigenous communities** displaced by treaties, military force, and the Indian Removal Act.'
      }
    ],
    keyPoints: [
      'The Louisiana Purchase (1803) nearly doubled U.S. land area, and the War of 1812 strengthened national sovereignty while weakening Native confederacies.',
      'Manifest Destiny justified Atlantic-to-Pacific expansion, but came with forced displacement such as the Indian Removal Act (1830) and Trail of Tears.',
      'The Oregon Trail (1840s), California Gold Rush (1849), and Transcontinental Railroad (1869) accelerated western settlement and trade.',
      'Each territorial addition forced a new fight over slavery—from the Missouri Compromise (1820) to the Kansas-Nebraska Act (1854).'
    ],
    quiz: [
      {
        type: 'mc', skill: sExpLand, followUp: true,
        stimulus: 'Historical summary (1846–1848): After the United States annexed Texas in 1845, border disputes led to the Mexican-American War (1846–1848). Under the Treaty of Guadalupe Hidalgo (1848), Mexico ceded a vast region—including present-day California, Nevada, Utah, Arizona, and New Mexico—to the United States.',
        prediction: 'Before reading the choices, predict what immediate political problem adding California and the Southwest created inside the United States.',
        predictionHint: 'Remember why adding new western land alarmed both northern and southern members of Congress.',
        hint: 'Connect the 1848 Mexican Cession to the 1850 debate in Congress.',
        stem: 'What was a major domestic consequence of gaining the Mexican Cession in 1848?',
        choices: [
          'It eliminated the U.S. Navy because Atlantic trade stopped.',
          'It restored French control over the Louisiana Territory.',
          'It ended all immigration to California for the next fifty years.',
          'It triggered fierce new conflict over whether slavery would expand into the acquired territories.'
        ],
        answer: 3,
        coach: ['Atlantic and Pacific sea trade both expanded after 1848.', 'France had sold Louisiana in 1803.', 'The Gold Rush in 1848–1849 brought massive migration into California.', null],
        explain: 'Adding huge new lands in 1848 forced Congress into the bitter **Compromise of 1850** debate over whether slavery would be allowed in the Mexican Cession.'
      },
      {
        type: 'mc', skill: sExpTech, followUp: true,
        stimulus: 'Practice historical comparison (invented summaries): In 1845, traveling from Independence, Missouri, to California by wagon took roughly five to six months across plains, deserts, and mountain passes. In 1870, a passenger boarding a train in Omaha could reach Sacramento in under a week.',
        hint: 'Consider how cutting travel time from six months to under a week affected goods, ranchers, and western towns.',
        stem: 'How did the completion of the Transcontinental Railroad (1869) change the U.S. economy?',
        choices: [
          'It prevented farmers from shipping grain to eastern cities.',
          'It integrated western raw goods and eastern factories into one national market while speeding settlement.',
          'It served mainly as a secret route helping enslaved people reach Canada.',
          'It replaced every ocean port on the East Coast.'
        ],
        answer: 1,
        coach: ['Railroads expanded rather than blocked grain shipping.', null, 'That describes the Underground Railroad, not the 1869 Transcontinental Railroad.', 'East Coast ports like New York and Boston continued to boom.'],
        explain: 'By cutting cross-country travel from months to days, the **Transcontinental Railroad** bound western mines, farms, and cattle ranches to eastern markets and accelerated western population growth.'
      },
      {
        type: 'mc', skill: sExpSection, followUp: true,
        stimulus: TBL_EXP_COMPROMISE,
        hint: 'Look at how the Compromise of 1850 addressed both free-state wishes (California) and slaveholder demands (Fugitive Slave Act).',
        stem: 'Which provision of the Compromise of 1850 especially angered northern abolitionists and free Black communities?',
        choices: [
          'Banning slavery north of latitude 36°30\' in 1820',
          'Admitting California as a free state',
          'Opening the Transcontinental Railroad in Utah',
          'Passing a stricter Fugitive Slave Act requiring citizens and officials to help return suspected escapees'
        ],
        answer: 3,
        coach: ['The 36°30\' line was part of the earlier 1820 Missouri Compromise.', 'Admitting California as a free state pleased northern lawmakers rather than angering abolitionists.', 'The Transcontinental Railroad was completed in 1869, after the Civil War.', null],
        explain: 'The stricter **Fugitive Slave Act of 1850** put free Black residents at risk of kidnapping and forced northerners to assist in capturing escapees, turning many moderates against slavery.'
      },
      {
        type: 'drag', skill: sExpTech,
        hint: 'Separate the pre-Civil War escape network, the 1840s settler wagon path, the 1830s forced removal, and the 1869 rail link.',
        stem: 'Drag each 19th-century movement or route to the description that matches it.',
        items: [
          'Secret pre-Civil War network helping enslaved people escape north',
          '1840s overland wagon route for families heading to the Pacific Northwest',
          '1869 coast-to-coast rail line built largely by Chinese and Irish workers',
          'Forced relocation of Cherokee and other Southeastern nations to Indian Territory'
        ],
        targets: [
          { label: 'Underground Railroad', answer: [0] },
          { label: 'Oregon Trail', answer: [1] },
          { label: 'Transcontinental Railroad', answer: [2] },
          { label: 'Trail of Tears', answer: [3] }
        ],
        explain: 'Each name refers to a distinct route: **Underground Railroad** (escape network), **Oregon Trail** (wagon migration), **Transcontinental Railroad** (1869 steam rail), and **Trail of Tears** (forced Indigenous removal).'
      },
      {
        type: 'fill', skill: sExpLand,
        stimulus: FIG_EXP_TIMELINE,
        hint: 'Subtract the year of the Louisiana Purchase (1803) from the year of the California Gold Rush (1849).',
        stem: 'According to the timeline, how many years passed between the Louisiana Purchase in 1803 and the California Gold Rush in 1849?',
        suffix: 'years',
        answer: [46],
        explain: '1849 - 1803 = **46 years** passed between the Louisiana Purchase and the California Gold Rush.'
      },
      {
        type: 'mc', skill: sExpSection,
        stimulus: 'Historical summary: After the Kansas-Nebraska Act of 1854 opened Kansas Territory to popular sovereignty, armed supporters of slavery from Missouri and anti-slavery settlers from New England flooded into Kansas, setting up rival governments and fighting deadly skirmishes.',
        hint: 'Ask what the violence in "Bleeding Kansas" showed about letting local settlers vote on slavery.',
        stem: 'What did the violence in "Bleeding Kansas" demonstrate about popular sovereignty?',
        choices: [
          'Leaving slavery to local territorial votes provoked armed conflict instead of compromise.',
          'It solved the national slavery debate peacefully within one election.',
          'Settlers in Kansas had no interest in national politics.',
          'The Supreme Court banned voting in all western territories in 1854.'
        ],
        answer: 0,
        coach: [null, 'Rival governments and deadly skirmishes show the opposite of peaceful resolution.', 'Voters and militias poured into Kansas precisely because the political stakes were so high.', 'Congress, not the Supreme Court, passed the 1854 Kansas-Nebraska Act allowing territorial votes.'],
        explain: 'Instead of calming sectional anger, **popular sovereignty** turned Kansas into a violent battleground (**"Bleeding Kansas"**) and deepened the split leading to the Civil War.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sExpLand,
        stimulus: 'Historical summary: During the War of 1812, British forces burned public buildings in Washington, D.C., but U.S. defenders held Baltimore\'s Fort McHenry and won a major victory at New Orleans in January 1815.',
        hint: 'Look at the broader political effect of surviving a second war with Great Britain.',
        stem: 'What was a major long-term result of the War of 1812 for the United States?',
        choices: [
          'U.S. manufacturing collapsed completely during the war.',
          'France bought back the Louisiana Territory in 1815.',
          'The United States confirmed its independence and experienced a surge of national confidence and westward growth.',
          'Britain re-established colonial rule over New England.'
        ],
        answer: 2,
        coach: ['British blockades actually spurred early U.S. textile manufacturing.', 'Louisiana remained part of the United States.', null, 'The Treaty of Ghent restored prewar boundaries; Britain did not regain colonies.'],
        explain: 'Surviving the **War of 1812** proved the young republic could defend its sovereignty, stimulated domestic manufacturing, and accelerated westward migration.'
      },
      {
        type: 'mc', skill: sExpLand,
        stimulus: 'Practice historical comparison (invented summary): An 1835 federal report celebrates opening 10 million acres of Creek and Choctaw farmland in Alabama and Mississippi to cotton planters. A Choctaw elder\'s petition recalls families marching west in winter sleet with inadequate blankets and rations.',
        hint: 'Compare the two perspectives: cotton boom vs. human cost of removal.',
        stem: 'Taken together, what do these two sources reveal about the Indian Removal Act of 1830?',
        choices: [
          'Cotton planting only happened in Massachusetts and Maine.',
          'Choctaw and Creek leaders requested winter marches to build new railroads.',
          'Opening land for cotton expansion came at the direct cost of forced, deadly displacement of Indigenous nations.',
          'The Indian Removal Act protected Native farms permanently inside Alabama.'
        ],
        answer: 2,
        coach: ['Cotton expanded across the Deep South (Alabama and Mississippi), not New England.', 'Removal was coerced under the 1830 law, not a voluntary railroad project.', null, 'The Act forced Native nations *out* of Alabama and Mississippi.'],
        explain: 'Pairing both records shows that the cotton boom in the Deep South was made possible by **forced removal** of Southeastern Indigenous nations.'
      },
      {
        type: 'mc', skill: sExpTech,
        stimulus: 'Historical summary: In 1849, roughly 80,000 prospectors ("Forty-Niners") poured into California from the eastern United States, Latin America, Europe, and China after gold was discovered at Sutter\'s Mill.',
        hint: 'Think about what rapid population growth did to California\'s political status just one year later, in 1850.',
        stem: 'How did the California Gold Rush quickly affect national politics?',
        choices: [
          'California gained enough residents to apply for statehood immediately, forcing the Compromise of 1850 over slavery.',
          'California remained unpopulated until 1900.',
          'Chinese miners were immediately elected to the U.S. Senate in 1850.',
          'Gold discoveries ended the need for the Transcontinental Railroad.'
        ],
        answer: 0,
        coach: [null, 'The Gold Rush caused a population explosion in 1849.', 'Chinese immigrants faced heavy discrimination and were barred from citizenship under early naturalization laws.', 'Western mining growth actually increased demand for a transcontinental rail link.'],
        explain: 'California\'s rapid Gold Rush population boom allowed it to bypass territorial status and seek admission as a free state in **1850**, triggering a major congressional crisis.'
      },
      {
        type: 'mc', skill: sExpTech,
        stimulus: 'Historical summary: During construction of the Transcontinental Railroad in the 1860s, the Central Pacific Railroad hired over 10,000 Chinese immigrant workers to blast tunnels and lay track across the steep Sierra Nevada mountains, while the Union Pacific relied heavily on Irish immigrants and Civil War veterans.',
        hint: 'Focus on who supplied the labor that overcame the hardest geographic barriers.',
        stem: 'Which statement is best supported by this historical summary?',
        choices: [
          'Only enslaved laborers built the western rail lines after 1865.',
          'Both railroad companies refused to hire any workers born outside the United States.',
          'The Central Pacific abandoned its route before reaching the Sierra Nevada.',
          'Immigrant workers performed dangerous mountain and plains construction that made the 1869 rail link possible.'
        ],
        answer: 3,
        coach: ['Slavery was abolished in 1865; the text names Chinese and Irish immigrant laborers.', 'Both companies relied heavily on immigrant labor.', 'Workers blasted through the Sierra Nevada to complete the link in 1869.', null],
        explain: 'Irish and especially **Chinese immigrant workers** carried out dangerous blasting and track-laying across the West to complete the Transcontinental Railroad in 1869.'
      },
      {
        type: 'mc', skill: sExpSection,
        stimulus: 'Historical summary: In 1820, Missouri applied to enter the Union as a slave state when there were 11 free states and 11 slave states. Congress paired Missouri\'s admission with Maine as a free state and drew the 36°30\' line across the remaining Louisiana Purchase.',
        hint: 'Ask why Congress paired Missouri and Maine at the exact same time.',
        stem: 'What immediate political goal did the Missouri Compromise of 1820 accomplish?',
        choices: [
          'It ended slavery in all Southern states by 1830.',
          'It preserved an equal balance of free and slave states in the U.S. Senate.',
          'It allowed California to join as a free state.',
          'It gave Texas back to Spain.'
        ],
        answer: 1,
        coach: ['Slavery continued in Southern states and in Missouri.', null, 'California was admitted 30 years later under the Compromise of 1850.', 'Texas was not part of the 1820 Missouri Compromise.'],
        explain: 'Pairing Missouri (slave) and Maine (free) kept the U.S. Senate tied at **12 free states and 12 slave states**, delaying—though not solving—the national conflict over slavery.'
      },
      {
        type: 'mc', skill: sExpSection,
        stimulus: 'Practice historical comparison (invented summaries): In 1854, a northern senator warned that opening Kansas to slavery broke a 34-year promise made in 1820. A southern senator argued that settlers moving west should be free to decide local laws for themselves without Congress banning their property.',
        hint: 'Name the specific policy allowing local territorial voters to decide whether to permit slavery.',
        stem: 'Which policy was the southern senator defending in this 1854 debate?',
        choices: [
          'Mercantilism',
          'Nullification of the Bill of Rights',
          'Judicial review',
          'Popular sovereignty'
        ],
        answer: 3,
        coach: ['Mercantilism was British colonial trade policy in the 1600s–1700s.', 'The debate was over territorial voter authority on slavery, not the Bill of Rights.', 'Judicial review is the Supreme Court\'s power to strike down unconstitutional laws.', null],
        explain: 'Letting settlers in a territory vote on whether to permit slavery was called **popular sovereignty**—the core principle of the 1854 Kansas-Nebraska Act.'
      }
    ]
  });

  /* ======================================================================
     Lesson 4: The Civil War and Reconstruction (25m)
     ====================================================================== */
  const sCwCauses = 'Analyze catalysts and opposing wartime resources';
  const sCwGoals = 'Trace how Union war goals expanded to emancipation';
  const sCwRecon = 'Evaluate Reconstruction amendments and their setbacks';

  const FIG_CW_RESOURCES = F.fig(
    F.compareBars({
      max: 100, width: 480, labelWidth: 135,
      label: 'Union share of combined 1861 U.S. wartime resources (National Park Service historical estimates)',
      rows: [
        { label: 'Total population', value: 71, color: '#2563eb', text: '71% Union (22M vs 9M)' },
        { label: 'Railroad track', value: 71, color: '#2563eb', text: '71% Union (22k vs 9k mi)' },
        { label: 'Factories', value: 83, color: '#15803d', text: '83% Union (101k vs 21k)' },
        { label: 'Firearms output', value: 97, color: '#ea580c', text: '97% Union' }
      ]
    }),
    'Approximate Union share of combined U.S. wartime resources in 1861 (based on National Park Service historical estimates). Note: 3.5 million of the Confederacy\'s 9 million people were enslaved.'
  );

  const TBL_CW_RESOURCES = `
*1861 North vs. South resource comparison (National Park Service estimates)*

| Resource (1861) | Union (North) | Confederacy (South) | Strategic meaning |
|---|---|---|---|
| **Total population** | ~22 million | ~9 million (~3.5M enslaved) | Union could absorb heavy losses and sustain larger armies |
| **Railroad mileage** | ~22,000 miles | ~9,000 miles | Standardized Northern rail moved troops and supplies faster |
| **Factories** | ~101,000 | ~21,000 | North produced ~97% of U.S. firearms and most iron/locomotives |
| **Geography & goal** | Had to invade and hold Southern territory | Fighting defensively on familiar home ground | Confederacy only needed to outlast Northern willingness to fight |`;

  const TBL_CW_RECON = `
| Reconstruction measure | Year | What it established | Backlash or limit in the South |
|---|---|---|---|
| **13th Amendment** | 1865 | Abolished slavery throughout the entire United States | Southern **Black Codes** restricted freedpeople's mobility and work |
| **Freedmen's Bureau** | 1865 | Built schools, negotiated labor contracts, provided food and legal aid | Underfunded and resisted by hostile local officials |
| **14th Amendment** | 1868 | Granted birthright citizenship and equal protection under the law | **Sharecropping** trapped families in debt; courts later narrowed equal protection |
| **15th Amendment** | 1870 | Barred denying the vote based on race, color, or previous servitude | After 1877, **poll taxes, literacy tests**, and violence disenfranchised Black voters |`;

  L({
    id: 'ss-civil-war',
    guided: true,
    objectives: [
      'Trace the political catalysts of the Civil War and compare Union vs. Confederate advantages',
      'Explain how Union war aims expanded from preserving the Union to abolishing slavery through the Emancipation Proclamation and Gettysburg Address',
      'Compare the 13th, 14th, and 15th Amendments with the setbacks that ended Reconstruction in 1877'
    ],
    examples: {
      [sCwCauses]: 'Catalysts for war and the balance of resources',
      [sCwGoals]: 'From preserving the Union to emancipation',
      [sCwRecon]: 'Reconstruction amendments and backlash'
    },
    body: `
      **Quick check** · Reading population shares: In 1861, the Confederate states held roughly 9 million people, of whom about 3.5 million were enslaved African Americans. Roughly what percent of the Confederacy's population was enslaved—about 10%, 39%, or 75%?

      :::solution Check your answer
      **About 39%** (3.5 ÷ 9 ≈ 0.389, or 39%). That means nearly two out of every five residents of the Confederacy were enslaved—leaving a smaller free white population for military mobilization while raising fears of slave resistance behind Confederate lines.
      :::

      Think about a key presidential decision during the Civil War: in 1861, Abraham Lincoln stated that his primary goal was preserving the Union, even if slavery remained where it already existed. Yet on January 1, 1863, he issued the **Emancipation Proclamation**. Why did that order free enslaved people in rebelling Confederate states, while leaving slavery untouched in loyal Union **border states** like Maryland and Kentucky?

      :::solution Check your prediction
      Lincoln used his constitutional authority as Commander-in-Chief to seize Confederate labor as a military measure, while avoiding measures that might push loyal slaveholding border states (Maryland, Kentucky, Missouri, and Delaware) into joining the Confederacy. You will verify the exact wording and outcome later in the lesson.
      :::

      If you watch the video, listen for how the war's resources, shifting war aims, and Reconstruction amendments reshaped the meaning of American citizenship.

      {{video}}

      ## Catalysts for war and the balance of resources

      A **sectional catalyst** is a specific event that deepens distrust until peaceful compromise breaks down. Tracking the catalysts from 1854 to 1861 shows why the Civil War erupted, while comparing resources explains why the war lasted four grueling years.

      Why did compromise collapse in the late 1850s? Antislavery writing like Harriet Beecher Stowe's 1852 novel ***Uncle Tom's Cabin*** vividly dramatized family separations under slavery and the Fugitive Slave Act, winning Northern converts to abolitionism while hardening Southern defenses. After the Kansas-Nebraska Act (1854) triggered bloodshed in Kansas, the Supreme Court issued its ***Dred Scott v. Sandford*** (1857) ruling, declaring that African Americans were not U.S. citizens and that Congress could not ban slavery in federal territories. In **1860**, Republican candidate **Abraham Lincoln** won the presidency without carrying a single Southern state, pledging to stop slavery's *expansion* into western territories. Fearing federal interference with slavery, eleven Southern states seceded to form the Confederacy, and Confederate forces fired on **Fort Sumter** in April 1861, starting the war. Four slaveholding **border states**—Delaware, Maryland, Kentucky, and Missouri—remained in the Union, giving the North vital rivers, rail lines, and buffer territory around Washington, D.C.

      ${FIG_CW_RESOURCES}

      ${TBL_CW_RESOURCES}

      Look at both sides of the comparison table. The Union dominated population, railroads, and factories, allowing its naval blockade (**Anaconda Plan**) and war production to wear down Confederate armies. Yet the Confederacy held a major initial advantage: it only needed to defend home territory until Northern voters tired of casualties.

      {{check:0}}

      {{check:1}}

      ## From preserving the Union to emancipation

      **Emancipation** is the legal freeing of enslaved people. Understanding when and why Union war goals expanded helps you avoid treating the war's 1861 aims and its 1863–1865 aims as identical.

      Why did Lincoln shift from a war solely to restore the Union to a war that also targeted slavery? Enslaved people themselves fled toward Union lines as "contraband," weakening Confederate farms and supply lines. Meanwhile, after the Union victory at **Antietam** (September 1862), Lincoln issued the **Emancipation Proclamation** (effective January 1, 1863), transforming the war into a moral and military struggle against slavery and discouraging Britain and France—where antislavery sentiment was strong—from recognizing the Confederacy.

      > ${EX_EMANCIPATION}

      Read the two crucial limits and expansions inside that excerpt:
      - First, it freed enslaved people *"within any State or designated part of a State, the people whereof shall then be in rebellion"*—rebelling Confederate states, not loyal border states.
      - Second, it formally opened Union military service to Black men, and nearly 180,000 African American soldiers—including regiments like the 54th Massachusetts—fought for the Union.

      Later that year, after the pivotal Union victory at **Gettysburg** (July 1863), Lincoln delivered the **Gettysburg Address** (November 1863), linking the sacrifices of Union soldiers back to the Declaration's promise that *"all men are created equal."*

      > ${EX_GETTYSBURG}

      Notice Lincoln's phrase *"a new birth of freedom"*—reframing the Civil War as a test of whether democratic self-government could survive and live up to equality. Confederate General Robert E. Lee surrendered at **Appomattox Court House** in April 1865, preserving the Union and ending the war.

      {{check:2}}

      ## Reconstruction amendments and backlash

      **Reconstruction (1865–1877)** was the twelve-year federal effort to rebuild the war-torn South, bring former Confederate states back into the Union, and define the rights of four million newly freed African Americans. Looking at both constitutional victories and local backlash explains why civil rights battles continued a century later.

      Why did Congress pass three constitutional amendments in just five years? During the war, Lincoln proposed the lenient **Ten Percent Plan (1863)**, allowing a Southern state to rejoin once 10% of its 1860 voters swore loyalty and accepted emancipation. After Lincoln's assassination in April 1865, President **Andrew Johnson** pardoned many former Confederates quickly and vetoed civil rights bills while Southern legislatures passed **Black Codes**—laws restricting where freedpeople could live, work, and testify. **Radical Republicans** in Congress broke with Johnson: they overrode his vetoes to pass the **Civil Rights Act of 1866** (defining citizenship and equal civil rights before the 14th Amendment wrote those guarantees into the Constitution) and the **Reconstruction Act of 1867**, which divided ten former Confederate states into **five military districts** under Union generals and required them to ratify the 14th Amendment and allow Black men to vote. When Johnson fired Secretary of War Edwin Stanton in defiance of Congress, the House **impeached President Johnson (1868)**; the Senate acquitted him by just **one vote**.

      ${TBL_CW_RECON}

      ### Economic traps and convict leasing after 1865

      Economic exploitation and legal loopholes also limited freedom. Because freed families rarely received land of their own, many fell into **sharecropping**, farming landowners' plots in exchange for a share of the crop while trapped in year-after-year debt for seed and tools. Even more starkly, the **13th Amendment** abolished slavery *"except as a punishment for crime whereof the party shall have been duly convicted."* Southern states exploited that exception by arresting Black men under vague Black Code vagrancy or loitering laws and forcing prisoners into **convict leasing (penal labor)**—renting unpaid prison crews to coal mines, railroads, and timber camps under brutal conditions. In the disputed election compromise of **1877**, federal troops withdrew from the South, ending Reconstruction. Southern state legislatures then passed **Jim Crow** segregation laws and used poll taxes, literacy tests, and violence to strip Black citizens of the vote for decades.

      {{check:3}}

      {{check:4}}

      {{check:5}}

      {{check:6}}

      > [!warn] Common traps on Civil War and Reconstruction questions
      > - **Overstating the Emancipation Proclamation:** It freed enslaved people in *rebelling* Confederate states, not in loyal Union border states. Nationwide abolition required the **13th Amendment (1865)**.
      > - **Mixing up the 13th, 14th, and 15th Amendments:** Remember **"Free, Citizens, Vote"**: 13th = freedom, 14th = citizenship & equal protection, 15th = voting rights.
    `,
    checks: [
      {
        type: 'mc', skill: sCwCauses, contextInLesson: true,
        stimulus: FIG_CW_RESOURCES + '\n\n' + TBL_CW_RESOURCES,
        hint: 'Compare the North\'s 83% factory share and 97% firearms share with the South\'s defensive goal in the last row.',
        stem: 'Based on the 1861 resource comparison, what was the Confederacy\'s strongest strategic advantage at the start of the Civil War?',
        choices: [
          'Control of the world\'s largest ocean navy to blockade Northern ports',
          'Fighting a defensive war on familiar territory where survival alone counted as victory',
          'More than twice as many miles of standardized railroad track',
          'Superior factory production and firearms manufacturing'
        ],
        answer: 1,
        coach: ['The Union controlled the U.S. Navy and mounted the Anaconda Plan blockade against the South.', null, 'The Union held 71% of railroad mileage (22,000 vs 9,000 miles).', 'Look at the factories and firearms bars—the Union led overwhelmingly in both.'],
        explain: 'Although the North dominated industry, railroads, and population, the **Confederacy** fought defensively on familiar land and only needed to outlast Northern public support.'
      },
      {
        type: 'drag', skill: sCwCauses,
        hint: 'Separate prewar catalysts (1857–1861) from the four slaveholding border states that remained loyal to the Union.',
        stem: 'Drag each item to show whether it was a **prewar catalyst (1857–1861)** or a **loyal Union border state**.',
        items: [
          '*Dred Scott v. Sandford* ruling (1857) denying Black citizenship',
          'Maryland and Kentucky remaining in the Union despite permitting slavery',
          '1860 election of Abraham Lincoln without carrying Southern states',
          'Missouri and Delaware keeping vital rivers and rails inside the Union'
        ],
        targets: [
          { label: 'Prewar catalyst (1857–1861)', answer: [0, 2] },
          { label: 'Loyal Union border state', answer: [1, 3] }
        ],
        explain: '*Dred Scott* (0) and Lincoln\'s 1860 election (2) triggered secession, whereas Maryland, Kentucky, Missouri, and Delaware (1, 3) were slaveholding **border states** that stayed loyal to the Union.'
      },
      {
        type: 'mc', skill: sCwGoals, contextInLesson: true,
        stimulus: EX_EMANCIPATION,
        hint: 'Check two details in the excerpt: *where* slavery was ended and *what* new military role was opened.',
        stem: 'What dual impact did the Emancipation Proclamation (1863) have on the Union war effort?',
        choices: [
          'It immediately ended slavery in Maryland and Kentucky while banning Black soldiers from combat.',
          'It required Confederate voters to ratify the 14th Amendment before Fort Sumter.',
          'It declared enslaved people in rebelling states free and authorized Black men to serve in the Union armed forces.',
          'It ended the Civil War peacefully in January 1863.'
        ],
        answer: 2,
        coach: ['Re-read the opening condition ("in rebellion") and the final sentence about "armed service."', 'Fort Sumter happened in 1861, and the 14th Amendment was ratified in 1868.', null, 'The war continued until April 1865.'],
        explain: 'The **Emancipation Proclamation** applied to states *"in rebellion"* (excluding loyal border states) and opened the Union Army and Navy to Black soldiers and sailors.'
      },
      {
        type: 'dropdown', skill: sCwRecon,
        hint: 'Use the memory cue "Free (13), Citizens (14), Vote (15)."',
        stem: 'During Reconstruction, the [[0]] Amendment abolished slavery nationwide, the [[1]] Amendment guaranteed birthright citizenship and equal protection, and the [[2]] Amendment barred denying the vote based on race.',
        blanks: [
          { options: ['13th', '14th', '15th'], answer: 0 },
          { options: ['13th', '14th', '15th'], answer: 1 },
          { options: ['13th', '14th', '15th'], answer: 2 }
        ],
        explain: 'In order: the **13th Amendment (1865)** abolished slavery, the **14th Amendment (1868)** defined citizenship and equal protection, and the **15th Amendment (1870)** protected Black male voting rights against racial bars.'
      },
      {
        type: 'mc', skill: sCwRecon, contextInLesson: true,
        stimulus: TBL_CW_RECON,
        hint: 'Look at the rightmost column in the Reconstruction table for both economic and voting setbacks.',
        stem: 'Why did the 13th, 14th, and 15th Amendments fail to secure lasting equality for Southern Black families after 1877?',
        choices: [
          'Sharecropping trapped families in debt while state poll taxes, literacy tests, and violence stripped away voting rights.',
          'Supreme Court rulings overturned the 13th Amendment and restored legal slavery in 1877.',
          'The Freedmen\'s Bureau gave every freed family 500 acres of plantation land.',
          'All former enslaved families moved to Western Europe after 1870.'
        ],
        answer: 0,
        coach: [null, 'Slavery was never legally restored; the 13th Amendment remained in force.', 'Land redistribution largely did not occur, which is why sharecropping spread.', 'Almost all freedpeople remained in the United States, mostly in the South until later Great Migration waves.'],
        explain: 'After federal troops withdrew in **1877**, economic dependence through **sharecropping** and political exclusion via **poll taxes, literacy tests, and Jim Crow laws** undermined Reconstruction\'s promises.'
      },
      {
        type: 'mc', skill: sCwRecon,
        stem: 'Why did **Radical Republicans** in Congress pass the **Civil Rights Act of 1866** and the **Reconstruction Act of 1867** over President Andrew Johnson\'s objections?',
        choices: [
          'To restore Confederate plantations and repeal the 13th Amendment',
          'To enforce freedpeople\'s citizenship and voting rights through five military districts after Johnson\'s lenient policies allowed Southern Black Codes',
          'To keep Southern states permanently outside the United States forever',
          'To end the Freedmen\'s Bureau and allow poll taxes nationwide'
        ],
        answer: 1,
        hint: 'Contrast Johnson\'s lenient Reconstruction policies with Congress\'s enforcement through military districts and the 14th Amendment.',
        coach: [
          'Radical Republicans fought to expand Black citizenship and civil rights, not restore slavery.',
          null,
          'The 1867 Act set conditions (ratifying the 14th Amendment and Black male suffrage) for readmission.',
          'Congress expanded the Freedmen\'s Bureau and tried to curb state discrimination.'
        ],
        explain: 'When Johnson vetoed protections and tolerated **Black Codes**, Congress overrode him with the **1866 Civil Rights Act** and the **1867 Reconstruction Act**, placing the South under **five military districts** until states protected equal rights and Black suffrage.'
      },
      {
        type: 'mc', skill: sCwRecon,
        stimulus: 'Constitutional clause (13th Amendment, 1865): *"Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States..."*',
        stem: 'How did many Southern states exploit the **"except as a punishment for crime"** clause after the Civil War?',
        choices: [
          'By abolishing all state prisons and freeing every inmate',
          'By using Black Codes and petty offenses to arrest Black residents and lease them out for unpaid penal labor (convict leasing)',
          'By banning sharecropping contracts across the South',
          'By granting automatic pardons to anyone convicted of vagrancy'
        ],
        answer: 1,
        hint: 'Connect petty arrests under Black Codes to leasing prisoners out to private mines, railroads, and farms.',
        coach: [
          'Southern prison populations surged sharply under targeted enforcement.',
          null,
          'Sharecropping expanded alongside convict leasing rather than being banned.',
          'Vagrancy laws were used to convict and force labor, not grant pardons.'
        ],
        explain: 'Under the 13th Amendment\'s criminal-punishment exception, Southern authorities used targeted arrests and **convict leasing** to extract forced **penal labor** for mines, railroads, and plantations.'
      }
    ],
    keyPoints: [
      'Sectional catalysts—including *Uncle Tom\'s Cabin* (1852), *Dred Scott* (1857), Lincoln\'s 1860 election, secession, and Fort Sumter (1861)—sparked the Civil War.',
      'The Union held major population, railroad, and industrial advantages, while the Confederacy fought defensively and border states (MD, KY, MO, DE) stayed loyal.',
      'The Emancipation Proclamation (1863) freed enslaved people in rebelling Confederate areas and authorized Black Union troops; the Gettysburg Address redefined the war as a "new birth of freedom."',
      'Congress clashed with President Johnson (impeaching him in 1868) to pass the Civil Rights Act of 1866, the 1867 Reconstruction Act (five military districts), and the 13th–15th Amendments.',
      'Sharecropping, convict leasing (under the 13th Amendment\'s crime exception), and the 1877 troop withdrawal enabled decades of Jim Crow disenfranchisement.'
    ],
    quiz: [
      {
        type: 'mc', skill: sCwCauses, followUp: true,
        stimulus: 'Historical summary (1857–1860): In Dred Scott v. Sandford (1857), Chief Justice Roger Taney wrote that enslaved people were property protected by the Fifth Amendment and that Congress had no authority to ban slavery in any U.S. territory. Three years later, Abraham Lincoln ran on a platform opposing the spread of slavery into western territories.',
        prediction: 'Before looking at the choices, predict why Southern planters panicked when Lincoln won the 1860 election even though he promised not to abolish slavery inside existing Southern states.',
        predictionHint: 'Think about what stopping slavery\'s *expansion* meant for future free-state majorities in the U.S. Senate.',
        hint: 'Connect blocking slavery in territories to long-term power in Congress and Southern distrust of the new Republican Party.',
        stem: 'Why did Lincoln\'s 1860 election trigger immediate secession in the Deep South even though he pledged not to touch slavery where it already existed?',
        choices: [
          'Southern leaders believed blocking slavery\'s expansion would isolate slave states as a permanent minority in Congress.',
          'Lincoln had already signed the 13th Amendment before taking office.',
          'Great Britain ordered South Carolina to leave the Union in 1860.',
          'Lincoln lost the northern electoral vote and won only border states.'
        ],
        answer: 0,
        coach: [null, 'The 13th Amendment was passed by Congress in 1865, not 1860.', 'Secession was decided by Southern state conventions, not British orders.', 'Lincoln swept northern free states and won the electoral majority without Southern electoral votes.'],
        explain: 'Southern leaders saw that banning slavery from new territories would eventually give **free states** an overwhelming majority in Congress and the Electoral College, threatening slavery\'s future.'
      },
      {
        type: 'mc', skill: sCwGoals, followUp: true,
        stimulus: EX_EMANCIPATION,
        hint: 'Remember the opening lesson question: why did Lincoln apply emancipation only to areas "in rebellion"?',
        stem: 'Why did the Emancipation Proclamation of January 1, 1863, NOT free enslaved people in loyal border states such as Kentucky and Maryland?',
        choices: [
          'Congress forbade Black soldiers from serving in border-state regiments.',
          'The Supreme Court struck down emancipation inside Union states in 1862.',
          'Lincoln issued the order under his war powers against rebelling Confederate states to avoid pushing loyal border states into secession.',
          'Slavery had already been banned in Kentucky and Maryland before 1860.'
        ],
        answer: 2,
        coach: ['Black soldiers did enlist from border states later in the war.', 'No Supreme Court ruling struck down emancipation in 1862.', null, 'Kentucky and Maryland were slaveholding border states until 1864–1865.'],
        explain: 'Acting as Commander-in-Chief, Lincoln framed emancipation as a wartime military measure targeting **rebelling states** so loyal slaveholding border states would remain in the Union.'
      },
      {
        type: 'mc', skill: sCwRecon, followUp: true,
        stimulus: 'Constitutional text summary: The 14th Amendment (1868) states that all persons born or naturalized in the United States are citizens, and bars any state from denying any person "equal protection of the laws" or depriving anyone of life, liberty, or property without "due process of law."',
        hint: 'Ask which earlier Supreme Court ruling and which postwar Southern laws the 14th Amendment was specifically written to overturn.',
        stem: 'Which pair of injustices was the 14th Amendment directly designed to overturn?',
        choices: [
          'The Mayflower Compact and the Stamp Act',
          'The *Dred Scott* denial of citizenship and discriminatory Southern Black Codes',
          'The Missouri Compromise line and the 18th Amendment',
          'The War Powers Act and the Chinese Exclusion Act'
        ],
        answer: 1,
        coach: ['Those belong to the colonial/revolutionary era.', null, 'The 18th Amendment (Prohibition) came 51 years later in 1919.', 'Those laws were passed in 1882 and 1973.'],
        explain: 'By establishing birthright citizenship and equal protection against state abuses, the **14th Amendment** overturned *Dred Scott* (1857) and invalidated state **Black Codes**.'
      },
      {
        type: 'mc', skill: sCwCauses,
        stimulus: FIG_CW_RESOURCES + '\n\n' + TBL_CW_RESOURCES,
        hint: 'Notice how the Union\'s 22,000 miles of railroad and 97% firearms share matched a multi-year war of supplies and blockades.',
        stem: 'Which Union strategy directly took advantage of the Northern resource leads shown in the chart and table?',
        choices: [
          'Asking Confederate factories to manufacture rifles for Northern troops',
          'Abandoning all railroad networks in favor of covered wagons',
          'Waiting passively inside Washington, D.C., without building warships',
          'Using superior industry and naval power to blockade Confederate ports and supply sustained offensives across rail lines'
        ],
        answer: 3,
        coach: ['The North held 97% of firearms output, not the South.', 'Northern standardized railroads were one of the Union\'s decisive logistics strengths.', 'Staying purely passive would have handed victory to the Confederate defensive goal.', null],
        explain: 'The Union\'s **Anaconda Plan** naval blockade and sustained rail-supplied campaigns leveraged Northern factories, ships, and manpower against Confederate shortages.'
      },
      {
        type: 'fill', skill: sCwRecon,
        stimulus: 'Historical timeline: The Civil War ended and the 13th Amendment was ratified in 1865. Federal Reconstruction ended with the withdrawal of federal troops from Southern states in 1877.',
        hint: 'Subtract 1865 from 1877.',
        stem: 'How many years did federal Reconstruction last between the end of the Civil War in 1865 and the withdrawal of federal troops in 1877?',
        suffix: 'years',
        answer: [12],
        explain: '1877 - 1865 = **12 years** of federal Reconstruction.'
      },
      {
        type: 'mc', skill: sCwGoals,
        stimulus: EX_GETTYSBURG,
        hint: 'Look at the opening sentence ("all men are created equal") and the closing pledge ("new birth of freedom").',
        stem: 'In the Gettysburg Address (1863), how did Lincoln connect the Civil War to the 1776 Declaration of Independence?',
        choices: [
          'He argued that the Constitution of 1787 should be replaced by British parliamentary rule.',
          'He portrayed the war as a test of whether a nation dedicated to equality and self-government could endure and achieve a "new birth of freedom."',
          'He urged Union armies to abandon Gettysburg and sign an immediate peace recognizing secession.',
          'He declared that only New England states belonged to the original nation.'
        ],
        answer: 1,
        coach: ['Lincoln praised "government of the people, by the people, for the people," not British monarchy.', null, 'He called on listeners to stay dedicated to the unfinished cause, not surrender.', 'He spoke of the whole nation brought forth "four score and seven years ago."'],
        explain: 'Lincoln invoked 1776 (*"Four score and seven years ago"*) to argue that preserving the Union and expanding liberty fulfillment—*"a new birth of freedom"*—proved democratic government could survive.'
      },
      {
        type: 'mc', skill: sCwCauses,
        stem: 'How did Harriet Beecher Stowe\'s 1852 novel ***Uncle Tom\'s Cabin*** intensify sectional conflict before the Civil War?',
        choices: [
          'It proposed the Kansas-Nebraska Act to expand slavery into western territories.',
          'It dramatized the human cruelty of slavery and the Fugitive Slave Act, turning many Northern readers firmly toward abolition while provoking angry defenses across the South.',
          'It convinced Northern states to enforce the Fugitive Slave Act more strictly.',
          'It served as Abraham Lincoln\'s 1863 Emancipation Proclamation.'
        ],
        answer: 1,
        hint: 'Think about how a bestselling antislavery novel shaped public opinion in both the North and the South.',
        coach: [
          'Stephen Douglas proposed the Kansas-Nebraska Act in 1854.',
          null,
          'The novel increased Northern resistance to returning enslaved escapees.',
          '*Uncle Tom\'s Cabin* was an 1852 novel, not Lincoln\'s 1863 executive proclamation.'
        ],
        explain: 'Published in 1852, ***Uncle Tom\'s Cabin*** humanized enslaved families for millions of readers, fueling Northern antislavery sentiment and sharpening sectional distrust.'
      },
      {
        type: 'mc', skill: sCwRecon,
        stem: 'How did Lincoln\'s wartime **Ten Percent Plan (1863)** compare with the **Reconstruction Act of 1867** passed by Radical Republicans?',
        choices: [
          'Lincoln\'s plan required military occupation for twenty years, whereas Congress pardoned every Confederate leader immediately.',
          'Lincoln offered rapid readmission once 10% of 1860 voters swore loyalty and accepted emancipation, whereas Congress later divided the South into five military districts and required 14th Amendment ratification and Black male suffrage.',
          'Both plans refused to abolish slavery anywhere in the Confederacy.',
          'Lincoln\'s plan impeached Andrew Johnson in 1863.'
        ],
        answer: 1,
        hint: 'Contrast Lincoln\'s lenient wartime reconciliation approach with Congress\'s strict 1867 enforcement.',
        coach: [
          'You reversed the two approaches: Lincoln\'s was lenient (10%), while Congress deployed military districts in 1867.',
          null,
          'Both required accepting emancipation (and later the 13th and 14th Amendments).',
          'Johnson was Vice President until 1865 and was impeached by the House in 1868.'
        ],
        explain: 'Lincoln\'s **Ten Percent Plan** aimed for quick reunion, whereas Congress\'s **1867 Reconstruction Act** imposed **five military districts** to protect Black suffrage and civil rights.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCwCauses,
        stimulus: 'Historical summary: In April 1861, after seven Southern states seceded, Confederate artillery fired on U.S. soldiers stationed at Fort Sumter in Charleston Harbor, South Carolina. When President Lincoln called for 75,000 volunteers to suppress the rebellion, four more Southern states—including Virginia—seceded.',
        hint: 'Ask what immediate political effect Fort Sumter and Lincoln\'s troop call had on states in the Upper South.',
        stem: 'What happened immediately after the Confederate attack on Fort Sumter in April 1861?',
        choices: [
          'Congress repealed the 13th Amendment.',
          'France invaded Charleston Harbor to seize Fort Sumter.',
          'Every Southern state returned peacefully to the Union within two weeks.',
          'Armed conflict began and four Upper South states joined the Confederacy, while four border states stayed in the Union.'
        ],
        answer: 3,
        coach: ['The 13th Amendment did not exist until 1865.', 'France did not invade Charleston Harbor.', 'Instead of returning peacefully, four additional states seceded after Fort Sumter.', null],
        explain: 'Fort Sumter marked the outbreak of war and split the remaining slaveholding states: Virginia, Arkansas, Tennessee, and North Carolina joined the Confederacy, while MD, KY, MO, and DE stayed in the Union.'
      },
      {
        type: 'mc', skill: sCwCauses,
        stimulus: 'Historical summary: By 1864, Confederate inflation had soared, Southern rail lines had worn out without replacement iron, and Union blockades cut cotton exports to Europe by over 90%. Meanwhile, Northern farms and factories expanded output throughout the war.',
        hint: 'Connect wartime shortages in the Confederacy with the North\'s industrial and naval edge.',
        stem: 'What conclusion does this 1864 comparison support?',
        choices: [
          'As the war dragged on, the North\'s industrial base and naval blockade severely weakened the Confederacy\'s ability to supply armies.',
          'Cotton exports to Britain doubled Confederate tax revenue in 1864.',
          'Southern factories built more locomotives in 1864 than Northern factories.',
          'Northern agriculture collapsed because of the Anaconda Plan.'
        ],
        answer: 0,
        coach: [null, 'Cotton exports were cut by over 90%, not doubled.', 'The South lacked iron and replacement rail capacity.', 'Northern farm output actually expanded during the war.'],
        explain: 'In a prolonged war of attrition, Northern manufacturing and naval blockades steadily choked off Confederate trade, rail repairs, and military supplies.'
      },
      {
        type: 'mc', skill: sCwGoals,
        stimulus: 'Historical summary: In July 1863, the Union Army of the Potomac defeated Lee\'s invasion of Pennsylvania at Gettysburg, and the next day Union forces under Ulysses S. Grant captured Vicksburg on the Mississippi River, splitting the Confederacy in two.',
        hint: 'Identify why losing Vicksburg and Gettysburg within 24 hours marked a turning point.',
        stem: 'Why were the Union victories at Gettysburg and Vicksburg in July 1863 considered major turning points?',
        choices: [
          'They forced Abraham Lincoln to cancel the Emancipation Proclamation.',
          'They opened the Transcontinental Railroad to passenger trains.',
          'They ended Lee\'s ability to invade the North and gave the Union full control of the Mississippi River.',
          'They persuaded Maryland and Delaware to join the Confederacy.'
        ],
        answer: 2,
        coach: ['Lincoln kept the Emancipation Proclamation in force.', 'The Transcontinental Railroad opened six years later in 1869.', null, 'Maryland and Delaware remained loyal Union states.'],
        explain: 'Gettysburg ended Lee\'s second and final Northern invasion, while **Vicksburg** gave the Union control of the entire **Mississippi River**, cutting off Texas and Arkansas from the rest of the Confederacy.'
      },
      {
        type: 'mc', skill: sCwGoals,
        stimulus: 'Historical summary: Roughly 179,000 Black men served in the Union Army and another 19,000 in the Union Navy during the Civil War—nearly 10% of total Union forces—despite initially receiving lower pay than white soldiers until Congress equalized pay in 1864.',
        hint: 'Connect Black military service back to the 1863 policy shift and its postwar impact.',
        stem: 'How did the enlistment of nearly 200,000 Black soldiers and sailors affect the Civil War and its aftermath?',
        choices: [
          'It forced the Union to abandon the naval blockade.',
          'It prevented Congress from passing the 15th Amendment.',
          'It strengthened Union manpower and fortified African Americans\' claim to full citizenship and voting rights after the war.',
          'It caused enslaved people in rebelling states to support the Confederacy.'
        ],
        answer: 2,
        coach: ['Black sailors strengthened the Union Navy and blockade.', 'Their wartime sacrifice helped build support for the 14th and 15th Amendments.', null, 'Black troops fought for the Union and freedom, not the Confederacy.'],
        explain: 'Black troops provided vital manpower for the Union victory and strengthened demands for **equal citizenship and suffrage** during Reconstruction.'
      },
      {
        type: 'mc', skill: sCwRecon,
        stimulus: 'Practice historical comparison (invented summaries): An 1866 Freedmen\'s Bureau report from Oak County notes that 450 freed adults and children enrolled in new evening reading classes, while a local plantation contract binds workers to hand over half their cotton crop and buy all food on credit from the landowner\'s store.',
        hint: 'Match the two records to the two sides of Reconstruction: educational progress vs. sharecropping debt.',
        stem: 'Together, what do these two records illustrate about Reconstruction?',
        choices: [
          'Freedpeople eagerly pursued education through the Freedmen\'s Bureau even while sharecropping contracts kept many families economically dependent.',
          'The Freedmen\'s Bureau banned reading classes for adults in 1866.',
          'Sharecropping made most former enslaved families wealthy landowners within one season.',
          'Cotton farming stopped completely across the South after 1865.'
        ],
        answer: 0,
        coach: [null, 'The Freedmen\'s Bureau actively opened schools and literacy classes.', 'High store credit and low crop shares usually trapped sharecroppers in debt.', 'Cotton remained central to the Southern economy under sharecropping.'],
        explain: 'Reconstruction brought real gains in schools and community institutions alongside harsh economic traps like **sharecropping**.'
      },
      {
        type: 'mc', skill: sCwRecon,
        stimulus: 'Historical summary: After federal troops left the South in 1877, Southern states wrote new laws requiring voters to pay a poll tax and pass complex "understanding" or literacy tests administered by white registrars—while adding "grandfather clauses" that exempted poorer white citizens whose grandfathers could vote before 1867.',
        hint: 'Ask what these voting rules were specifically engineered to do without openly saying "race."',
        stem: 'How did poll taxes, literacy tests, and grandfather clauses bypass the 15th Amendment?',
        choices: [
          'They paid every citizen a tax refund for casting a ballot.',
          'They lowered the national voting age to 18 in Southern states.',
          'They allowed women to vote in federal elections before 1920.',
          'They used non-racial criteria on paper to block Black citizens from voting while keeping white voters eligible.'
        ],
        answer: 3,
        coach: ['A poll tax charged citizens money to vote rather than paying them.', 'The 26th Amendment lowered the voting age to 18 in 1971.', 'Women\'s suffrage was established nationwide by the 19th Amendment in 1920.', null],
        explain: 'Because the 15th Amendment banned explicit racial bars, **Jim Crow** lawmakers used seemingly neutral hurdles (poll taxes, biased literacy tests, and grandfather clauses) to **disenfranchise** Black voters.'
      },
      {
        type: 'mc', skill: sCwRecon,
        stem: 'Why did the U.S. House of Representatives impeach President **Andrew Johnson** in **1868**?',
        choices: [
          'Because Johnson tried to stop the North from entering World War I',
          'Because Johnson clashed bitterly with Radical Republicans over Reconstruction vetoes and violated the Tenure of Office Act by firing Secretary of War Edwin Stanton',
          'Because Johnson refused to sign the 1862 Homestead Act',
          'Because the Supreme Court ordered the House to remove all presidents every four years'
        ],
        answer: 1,
        hint: 'Connect Johnson\'s clashes with Radical Republicans over Reconstruction and his firing of Stanton.',
        coach: [
          'World War I happened nearly fifty years later (1914–1918).',
          null,
          'Abraham Lincoln signed the Homestead Act in 1862.',
          'Impeachment is a constitutional check initiated solely by the House of Representatives.'
        ],
        explain: 'After repeated vetoes over Reconstruction laws, Johnson removed Secretary of War Edwin Stanton in defiance of Congress, leading the House to **impeach** him (though the Senate acquitted him by **one vote**).'
      },
      {
        type: 'mc', skill: sCwRecon,
        stem: 'What was the primary goal of the **Civil Rights Act of 1866** passed over President Johnson\'s veto?',
        choices: [
          'To affirm that all persons born in the U.S. (except untaxed Native Americans at the time) were citizens with equal legal rights—countering Southern Black Codes',
          'To withdraw all federal troops from the South immediately',
          'To create poll taxes and literacy tests for federal elections',
          'To establish sharecropping quotas across Mississippi'
        ],
        answer: 0,
        hint: 'Ask what Southern state laws Congress was countering in 1866 before the 14th Amendment was ratified in 1868.',
        coach: [
          null,
          'Federal troop withdrawal ended Reconstruction later in 1877.',
          'Poll taxes and literacy tests were Jim Crow barriers enacted later.',
          'Sharecropping emerged out of local plantation labor arrangements, not federal civil rights law.'
        ],
        explain: 'Passed over Johnson\'s veto in 1866, the **Civil Rights Act** struck down Southern **Black Codes** by affirming citizenship and equal contract/court rights—principles soon enshrined in the **14th Amendment**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 5: Industrialization, Immigration, and the Progressive Era (20m)
     ====================================================================== */
  const sIndGrowth = 'Connect industrial inventions to urban growth';
  const sIndLabor = 'Analyze immigration shifts, nativism, and labor conflicts';
  const sIndProg = 'Evaluate Progressive reforms and constitutional amendments';

  const FIG_IND_URBAN = F.fig(
    F.lineChart({
      title: 'U.S. Urban Population Share, 1860–1920 (U.S. Census)',
      labels: ['1860', '1880', '1900', '1920'],
      values: [20.0, 28.2, 39.6, 51.2],
      ymin: 0, ymax: 60, ystep: 10,
      ylabel: 'Urban share (%)',
      xlabel: 'Census year',
      notes: [
        { i: 0, dy: -16, text: '20.0% → 28.2%', color: '#2563eb' },
        { i: 2, dy: -16, text: 'Crossed 50% in 1920', color: '#15803d' }
      ]
    }),
    'Share of U.S. residents living in urban areas across four census years (U.S. Census Bureau historical statistics). In 1920, more than half of Americans lived in cities and towns for the first time.'
  );

  const P_IND_DEBATE = `
**Practice industrial dispute records (invented):**
- *Mill Owners' Association Flyer (1894):* "Cutting the 12-hour day to 8 hours will raise steel costs and close Riverbend Mill."
- *Ironworkers Union Leaflet (1894):* "At 12 hours a day, six days a week, workers suffer exhaustion injuries and still fall behind on rent and groceries."`;

  const TBL_IND_REFORMS = `
| Progressive reform or amendment | Year(s) | Problem targeted | What it changed |
|---|---|---|---|
| **Sherman & Clayton Antitrust Acts** | 1890, 1914 | Monopolies and price-fixing trusts | Allowed federal breakup of unfair monopolies and protected union strikes |
| **Meat Inspection & Pure Food and Drug Acts** | 1906 | Contaminated food and mislabeled medicine (exposed by *The Jungle*) | Required federal sanitary inspections and honest ingredient labels |
| **16th Amendment** | 1913 | Heavy reliance on tariffs hitting consumers | Authorized a federal graduated income tax |
| **17th Amendment** | 1913 | Corrupt state legislative deals picking U.S. Senators | Established direct election of U.S. Senators by voters |
| **18th Amendment** | 1919 | Alcohol abuse linked to poverty and domestic harm | Prohibited manufacture and sale of alcohol (later repealed by 21st) |
| **19th Amendment** | 1920 | Exclusion of women from the ballot | Guaranteed women's right to vote nationwide |`;

  L({
    id: 'ss-industrial',
    guided: true,
    objectives: [
      'Explain how new inventions, steel production, and railroads fueled big business and rapid urbanization',
      'Compare "old" and "new" immigration patterns, nativist backlash, and the rise of labor unions',
      'Evaluate how muckrakers, settlement houses, and Progressive reforms expanded regulation and democracy'
    ],
    examples: {
      [sIndGrowth]: 'Steel, railroads, and rapid urbanization',
      [sIndLabor]: 'New immigration and the rise of labor unions',
      [sIndProg]: 'Progressive reforms and expanded democracy'
    },
    body: `
      **Quick check** · Reading change in percentage points: According to U.S. Census data, the share of Americans living in urban areas climbed from 20.0% in 1860 to 51.2% in 1920. By how many percentage points did the urban share rise?

      :::solution Check your answer
      **31.2 percentage points** (51.2 - 20.0 = 31.2). That steep shift reflects millions of rural residents and immigrants moving into factory cities.
      :::

      Compare these two practice flyers from an 1894 steel town dispute:

      > ${P_IND_DEBATE}

      If you wanted to test whether workers' wages really fell behind living costs in 1894, what third source beyond both flyers would give you the strongest evidence?

      :::solution Check your prediction
      You would need independent payroll logs paired with local rent and grocery price records across several months—showing actual take-home pay versus household expenses rather than taking either flyer's claim on faith. You will revisit this source check at the end of the lesson.
      :::

      If you watch the video, listen for how industrial growth created both immense wealth and unsafe city and factory conditions that sparked the Progressive movement.

      {{video}}

      ## Steel, railroads, and rapid urbanization

      **Industrialization** is the shift from hand tools and farming to machine-powered factories and large-scale manufacturing. Following how steel and electricity connected factories to cities explains why the United States became the world's top industrial producer by 1900.

      Why did factories and skyscrapers grow so rapidly between 1865 and 1920? The **Bessemer process** made steel far cheaper and stronger, enabling nationwide **railroad networks**, steel-framed skyscrapers, and bridges. New inventions—such as Thomas Edison's electric lighting and power grids, Alexander Graham Bell's telephone, and Henry Ford's moving **assembly line**—lowered production costs and pulled millions of workers into industrial cities like Chicago, Pittsburgh, and New York. Business leaders like Andrew Carnegie (steel) and John D. Rockefeller (oil) built giant **trusts and monopolies** that controlled whole industries and crushed smaller rivals.

      ${FIG_IND_URBAN}

      Look at the trend in the graph: urban population climbed steadily in every census, crossing **50%** for the first time in **1920** (51.2%).

      {{check:0}}

      ## New immigration and the rise of labor unions

      **Nativism** is hostility toward immigrants paired with policies favoring native-born residents. Understanding who arrived between 1880 and 1920—and why native-born workers sometimes feared competition—explains both immigration restrictions and labor organizing.

      Why did immigration spark sharper backlash after 1880? Earlier **"old immigration"** (before 1880) came mostly from Northern and Western Europe (Britain, Ireland, Germany). By contrast, **"new immigration"** (1880–1920) brought millions of newcomers from **Southern and Eastern Europe** (Italy, Poland, Russia, Greece) alongside Asian immigrants on the West Coast—speaking unfamiliar languages and practicing Catholic, Jewish, or Orthodox faiths. Facing pressure from West Coast nativist groups and unions, Congress passed the **Chinese Exclusion Act of 1882**, the first major federal law banning immigration of a specific nationality.

      Meanwhile, factory workers faced 12-hour shifts, child labor, low wages, and dangerous machines with no safety net. Workers formed **labor unions**—such as the Knights of Labor and the **American Federation of Labor (AFL)** led by Samuel Gompers—to bargain together (**collective bargaining**) for an eight-hour workday, higher pay, and safer shops. Major strikes like the **Homestead Strike (1892)** and **Pullman Strike (1894)** often ended violently when state militias or federal troops intervened on the side of business owners.

      {{check:1}}

      {{check:2}}

      ## Progressive reforms and expanded democracy

      The **Progressive Era (1890s–1920)** was a broad reform movement aimed at curbing corporate monopolies, cleaning up corrupt city politics, and protecting workers and consumers. Tracing how writers, community leaders, and voters pushed laws through Congress shows how democracy expanded during this period.

      Why did reform succeed in the early 1900s after decades of *laissez-faire* (hands-off) government? Investigative journalists called **muckrakers** exposed abuses—such as Upton Sinclair's *The Jungle* (1906) on unsanitary meatpacking and Ida Tarbell's reporting on Standard Oil—pushing voters and Presidents Theodore Roosevelt and Woodrow Wilson to act. In crowded cities, reformers like **Jane Addams** opened **settlement houses** (such as Chicago's Hull House) offering childcare, English classes, and job aid to immigrant families, while Roosevelt championed **conservation** by setting aside national forests and parks.

      ${TBL_IND_REFORMS}

      Women's suffrage also drew on a long fight stretching back to the **1848 Seneca Falls Convention**, where Elizabeth Cady Stanton and Lucretia Mott modeled the **Declaration of Sentiments** directly on the Declaration of Independence.

      > ${EX_SENECA_FALLS}

      Notice the two added words: *"all men **and women** are created equal."* Seventy-two years after Seneca Falls, relentless campaigning by suffragists won ratification of the **19th Amendment (1920)**.

      {{check:3}}

      ## Back to the 1894 Riverbend Mill dispute

      Return to the 1894 Mill Owners' flyer and Ironworkers Union leaflet, and combine the Seneca Falls excerpt with the Progressive reforms table to evaluate claims and expanded rights.

      {{check:4}}
    `,
    checks: [
      {
        type: 'fill', skill: sIndGrowth, contextInLesson: true,
        stimulus: FIG_IND_URBAN,
        hint: 'Find the first dot on the line graph whose percentage is above 50%.',
        stem: 'According to the U.S. Census line graph, in which census year did the urban share of the U.S. population first exceed 50%?',
        answer: [1920],
        explain: 'In **1920**, the urban share reached **51.2%**, marking the first census in which more Americans lived in urban areas than in rural areas.'
      },
      {
        type: 'mc', skill: sIndLabor,
        stimulus: 'Historical summary: Between 1880 and 1920, over 20 million immigrants arrived in the United States, mostly from Southern and Eastern Europe, settling heavily in northeastern and midwestern factory cities. Meanwhile, on the Pacific Coast, Congress passed the Chinese Exclusion Act of 1882.',
        hint: 'Contrast "new immigration" origins (1880–1920) with earlier Northern/Western European migration, and connect to nativist laws.',
        stem: 'Which statement accurately describes U.S. immigration and federal policy between 1880 and 1920?',
        choices: [
          'Nearly all immigrants arrived from England and settled solely on Southern plantations.',
          'Most immigrants came from Southern and Eastern Europe to work in growing cities, while Congress banned Chinese laborers in 1882.',
          'Urban factory growth pushed European immigrants to leave cities immediately for Alaska.',
          'Congress eliminated all immigration restrictions for every country in 1882.'
        ],
        answer: 1,
        coach: ['English/German/Irish migration dominated the earlier "old immigration" before 1880.', null, 'Immigrants settled heavily in industrial cities where factory jobs were concentrated.', 'The Chinese Exclusion Act of 1882 *added* strict nationality bans rather than removing restrictions.'],
        explain: 'The 1880–1920 wave ("new immigration") shifted toward **Southern and Eastern Europe**, while **nativism** led Congress to pass the **Chinese Exclusion Act (1882)**.'
      },
      {
        type: 'mc', skill: sIndLabor,
        stimulus: 'Historical summary: During the 1894 Pullman Strike, rail workers protested wage cuts after the company refused to lower rents in its company town. A federal court issued an injunction halting the strike, and federal troops were deployed to keep mail trains moving.',
        hint: 'Ask whose side the federal government and courts typically took during major Gilded Age strikes in the 1890s.',
        stem: 'What does the 1894 Pullman Strike reveal about the federal government\'s role in labor disputes before Progressive reforms?',
        choices: [
          'Unions were barred from organizing only in agricultural states.',
          'Congress immediately passed a national minimum wage during the 1894 strike.',
          'Railroad owners voluntarily handed control of factories to the AFL.',
          'Federal courts and troops frequently stepped in to break strikes on the side of employers.'
        ],
        answer: 3,
        coach: ['Industrial rail and factory towns were the main sites of union conflict.', 'A national minimum wage came decades later during the New Deal (1938).', 'Pullman refused union negotiation and relied on federal injunctions.', null],
        explain: 'Before Progressive-era protections like the Clayton Antitrust Act (1914), federal injunctions and troops repeatedly broke strikes such as **Homestead (1892)** and **Pullman (1894)**.'
      },
      {
        type: 'drag', skill: sIndProg,
        hint: 'Remember: 16th = Income tax, 17th = Direct Senators, 19th = Women\'s suffrage, Pure Food & Drug = honest labels/safety.',
        stem: 'Drag each Progressive reform to the matching description.',
        items: [
          'Guaranteed women\'s right to vote across the entire United States',
          'Required sanitary factory standards and honest labels on food and medicine',
          'Allowed voters directly—not state legislatures—to elect U.S. Senators',
          'Authorized a federal graduated income tax'
        ],
        targets: [
          { label: '16th Amendment (1913)', answer: [3] },
          { label: '17th Amendment (1913)', answer: [2] },
          { label: '19th Amendment (1920)', answer: [0] },
          { label: 'Pure Food & Drug / Meat Inspection Acts (1906)', answer: [1] }
        ],
        explain: 'The **16th Amendment** created the federal income tax; the **17th** established direct Senate elections; the **19th** guaranteed women\'s suffrage; and the **1906 food/drug acts** enforced consumer safety.'
      },
      {
        type: 'mc', skill: sIndProg, contextInLesson: true,
        stimulus: P_IND_DEBATE + '\n\n' + EX_SENECA_FALLS,
        hint: 'Ask what independent record resolves the 1894 wage dispute, and connect Seneca Falls (1848) to the 19th Amendment (1920).',
        stem: 'Comparing these sources, which pair of conclusions is best supported by evidence?',
        choices: [
          'The 1894 union leaflet alone proves steel mills would go bankrupt; Seneca Falls immediately passed the 19th Amendment in 1848.',
          'Payroll and local price records are needed to verify the 1894 wage dispute; the Seneca Falls claim of equality laid the groundwork for the 19th Amendment.',
          'Neither source relates to workers or political rights in U.S. history.',
          'The Mill Owners\' flyer proves workers overpaid for groceries; the 18th Amendment was written at Seneca Falls.'
        ],
        answer: 1,
        coach: ['One partisan leaflet cannot verify living costs alone, and the 19th Amendment was ratified in 1920, not 1848.', null, 'Both documents directly address industrial labor disputes and voting rights.', 'The 18th Amendment covered Prohibition; Seneca Falls focused on women\'s equality and suffrage.'],
        explain: 'Verifying economic disputes requires **payroll and price records** beyond partisan flyers, and the **1848 Seneca Falls Declaration of Sentiments** articulated the equality principle fulfilled nationally by the **19th Amendment (1920)**.'
      }
    ],
    keyPoints: [
      'Bessemer steel, railroads, electricity, and mass production fueled corporate monopolies and pushed the U.S. urban population past 50% by 1920.',
      '"New immigration" (1880–1920) shifted toward Southern and Eastern Europe, triggering nativism and laws like the Chinese Exclusion Act (1882).',
      'Workers formed unions (like the AFL) for collective bargaining, often facing fierce resistance during 1890s strikes.',
      'Muckrakers, settlement houses, antitrust laws, conservation, and the 16th–19th Amendments reshaped regulation and democratic participation.'
    ],
    quiz: [
      {
        type: 'mc', skill: sIndGrowth, followUp: true,
        stimulus: 'Historical summary (1870–1900): Henry Bessemer\'s steelmaking method cut the cost of turning iron into steel by more than 80%. Within three decades, steel rails replaced weaker iron tracks, steel girders allowed 20-story office buildings in Chicago, and mechanized farm equipment poured onto western prairies.',
        prediction: 'Before reading the choices, predict how cheap, strong steel changed *both* city skylines and western agriculture at the same time.',
        predictionHint: 'Think about vertical building in cities and heavy rail shipping across regions.',
        hint: 'Look for a single cause-and-effect link connecting cheaper steel to both urban growth and national markets.',
        stem: 'How did the Bessemer steel process transform the American economy between 1870 and 1900?',
        choices: [
          'It ended immigration to industrial cities after 1880.',
          'It forced steel mills to shut down and return production to rural workshops.',
          'It enabled taller city buildings and heavier, faster rail networks linking regional markets.',
          'It replaced electricity with whale oil lighting.'
        ],
        answer: 2,
        coach: ['Steel and factory growth pulled millions of immigrants into cities.', 'Steel mills expanded into massive industrial centers like Pittsburgh.', null, 'Electric power expanded alongside steel rather than returning to whale oil.'],
        explain: 'Cheaper steel supported **skyscrapers**, stronger **railroads**, and heavy machinery—driving both rapid **urbanization** and integrated national markets.'
      },
      {
        type: 'mc', skill: sIndLabor, followUp: true,
        stimulus: 'Historical comparison: Between 1840 and 1870, large numbers of immigrants arrived from Ireland and Germany ("old immigration"). Between 1890 and 1914, the majority of newcomers arrived from Italy, Russia, Austria-Hungary, and Greece ("new immigration"), while federal laws already barred most Chinese laborers since 1882.',
        hint: 'Focus on the geographic shift in European origins and the rise of targeted restriction.',
        stem: 'Which statement accurately contrasts "old" and "new" immigration?',
        choices: [
          '"New" immigrants came mainly from Southern and Eastern Europe to industrial cities and faced growing nativist restrictions.',
          '"Old" immigrants came mostly from Asia and settled only in California.',
          '"New" immigrants faced zero discrimination because all quotas were abolished in 1882.',
          '"Old" and "new" immigrants arrived exclusively from South America.'
        ],
        answer: 0,
        coach: [null, 'Before 1870, most European immigrants came from Ireland, Germany, and Britain.', 'The 1882 Chinese Exclusion Act restricted immigration, and later quotas targeted Southern/Eastern Europe.', 'European nations accounted for the vast majority of both waves.'],
        explain: 'The shift from Northern/Western Europe to **Southern and Eastern Europe** brought cultural and religious diversity to factory cities alongside rising **nativism**.'
      },
      {
        type: 'mc', skill: sIndProg, followUp: true,
        stimulus: 'Historical summary (1906): After journalist Upton Sinclair published *The Jungle*, vividly describing spoiled meat and unsafe conditions in Chicago slaughterhouses, public outcry led President Theodore Roosevelt to push Congress to pass the Meat Inspection Act and the Pure Food and Drug Act in 1906.',
        hint: 'Notice how an investigative writer sparked direct federal regulation of private industry.',
        stem: 'What broader Progressive Era pattern does the passage of the 1906 food safety laws illustrate?',
        choices: [
          'Muckraking journalism exposed industrial abuses, pressuring the federal government to regulate business to protect consumers.',
          'Business owners voluntarily dismantled all federal regulatory agencies in 1906.',
          'Writers persuaded Congress to return to strict *laissez-faire* non-interference.',
          'The Supreme Court banned investigative newspapers under the 16th Amendment.'
        ],
        answer: 0,
        coach: [null, 'The 1906 laws *created* federal inspection powers rather than dismantling agencies.', 'Regulation expanded consumer oversight, moving away from pure laissez-faire.', 'Freedom of the press protected investigative reporting, and the 16th Amendment came in 1913.'],
        explain: '**Muckrakers** like Upton Sinclair and Ida Tarbell uncovered hidden dangers, mobilizing voters and Progressive leaders to regulate food, medicine, and monopolies.'
      },
      {
        type: 'dropdown', skill: sIndProg,
        stimulus: TBL_IND_REFORMS,
        hint: 'Match the 1913 senate election reform and the 1920 voting-rights expansion.',
        stem: 'To reduce corruption by party bosses and state legislatures, the [[0]] Amendment gave voters direct power to elect U.S. Senators; seven years later, the [[1]] Amendment secured women\'s right to vote nationwide.',
        blanks: [
          { options: ['16th', '17th', '18th'], answer: 1 },
          { options: ['17th', '18th', '19th'], answer: 2 }
        ],
        explain: 'The **17th Amendment (1913)** established direct popular election of U.S. Senators, and the **19th Amendment (1920)** guaranteed women\'s suffrage.'
      },
      {
        type: 'mc', skill: sIndLabor,
        stimulus: P_IND_DEBATE,
        hint: 'Ask what concrete evidence would test whether the Mill Owners\' cost warning or the Union\'s wage complaint is accurate.',
        stem: 'Suppose a researcher wants to evaluate the Ironworkers Union\'s claim that workers fell behind on rent and groceries in 1894. Which source would provide the strongest evidence?',
        choices: [
          'A national map of railroad lines in Texas',
          'A photograph of the outside of Riverbend Mill',
          'Weekly payroll ledgers compared against local Riverbend rent and grocery price records',
          'A competing speech by the mill owner saying steel prices are dropping'
        ],
        answer: 2,
        coach: ['Texas rail maps do not measure wages or rents in Riverbend.', 'A building photo shows architecture, not wages or living expenses.', null, 'A competing speech gives another opinion, not household cost measurements.'],
        explain: 'Checking **actual wages (payroll ledgers)** against **local living costs (rent and grocery prices)** directly tests whether pay covered family expenses.'
      },
      {
        type: 'mc', skill: sIndGrowth,
        stimulus: 'Historical summary (1889–1910): In Chicago\'s crowded immigrant neighborhoods, Jane Addams and Ellen Gates Starr founded Hull House. The settlement house offered free kindergarten for working mothers, English and citizenship classes, public baths, and a meeting hall for neighborhood labor and housing reform.',
        hint: 'Connect Hull House to the rapid urban growth shown on the census chart.',
        stem: 'Why did settlement houses like Hull House become vital institutions in late-19th-century cities?',
        choices: [
          'They moved all factory workers back to frontier farms in Oregon.',
          'They helped poor and immigrant city residents navigate overcrowded urban life while advocating for city sanitation and labor reforms.',
          'They replaced the U.S. Census Bureau in counting urban populations.',
          'They enforced the Chinese Exclusion Act inside Chicago schools.'
        ],
        answer: 1,
        coach: ['Settlement houses served families staying and working inside industrial cities.', null, 'The Census Bureau continued conducting federal counts.', 'Hull House served immigrant families with education and social services rather than enforcing exclusion.'],
        explain: 'Rapid **urbanization** outpaced city housing and schools; **settlement houses** like Hull House stepped in to provide practical services and push for municipal reforms.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sIndGrowth,
        stimulus: 'Practice business record (invented): By 1902, Consolidated Oil owned 85% of the nation\'s oil refineries and negotiated secret shipping rebates with railroads, forcing independent drillers to sell out or shut down.',
        hint: 'Identify the type of business organization described and which federal law targeted it.',
        stem: 'What business structure does this record illustrate, and which Progressive-era action addressed it?',
        choices: [
          'A cooperative farm, created by the 17th Amendment',
          'A settlement house, funded by the Pure Food and Drug Act',
          'A labor union, targeted by the 19th Amendment',
          'A monopoly or trust, targeted by the Sherman and Clayton Antitrust Acts'
        ],
        answer: 3,
        coach: ['The 17th Amendment governed Senate elections.', 'Settlement houses served urban neighborhoods; Pure Food & Drug regulated labels.', 'The 19th Amendment guaranteed women\'s suffrage.', null],
        explain: 'Controlling 85% of refineries to crush competitors describes a **monopoly/trust**, which Congress targeted using the **Sherman (1890)** and **Clayton (1914) Antitrust Acts**.'
      },
      {
        type: 'mc', skill: sIndGrowth,
        stimulus: 'Historical summary: In 1913, Henry Ford introduced a moving assembly line in Highland Park, Michigan, cutting the time needed to assemble a Model T chassis from over 12 hours to roughly 93 minutes and lowering the car\'s retail price.',
        hint: 'Connect faster, standardized assembly-line production to prices and consumer access.',
        stem: 'How did the moving assembly line affect manufacturing and consumers?',
        choices: [
          'It doubled assembly time and restricted cars solely to royal families.',
          'It increased output and lowered prices, making complex goods like automobiles affordable to middle-class families.',
          'It eliminated all factory jobs in Michigan.',
          'It ended the need for steel and rubber in manufacturing.'
        ],
        answer: 1,
        coach: ['Assembly time dropped from 12 hours to 93 minutes, and prices fell sharply.', null, 'Factory employment in Detroit boomed as auto sales surged.', 'Auto manufacturing increased demand for steel, glass, and rubber.'],
        explain: 'Mass production on the **assembly line** boosted efficiency, cut prices, and turned cars from luxury items into widespread consumer goods.'
      },
      {
        type: 'mc', skill: sIndLabor,
        stimulus: 'Historical summary: Unlike earlier broad organizations that sought to reform all of society, Samuel Gompers\'s American Federation of Labor (AFL, founded 1886) organized skilled craft workers and focused on "bread-and-butter" goals: higher wages, shorter hours, and safer workplaces through collective bargaining.',
        hint: 'Define what "collective bargaining" means for workers negotiating with an employer.',
        stem: 'Why did skilled workers organize into the AFL to use collective bargaining?',
        choices: [
          'The AFL barred workers from asking for shorter workdays.',
          'Individual workers already had equal power with giant corporations.',
          'The AFL wanted to abolish wages and outlaw all factories.',
          'Negotiating together as a union gave workers far more leverage over pay and hours than bargaining individually.'
        ],
        answer: 3,
        coach: ['Shorter hours (the eight-hour day) were a central AFL demand.', 'One lone worker could easily be replaced; united bargaining gave leverage.', 'The AFL accepted capitalism and negotiated within it for better pay and hours.', null],
        explain: '**Collective bargaining** allows a union to negotiate one contract covering all members, giving workers united leverage over wages, hours, and safety.'
      },
      {
        type: 'mc', skill: sIndLabor,
        stimulus: 'Practice civic record (invented): An 1885 town council petition from Harbor Bend urges Congress to extend bans on Asian immigrant workers, claiming newcomers accept lower pay than native-born dockworkers.',
        hint: 'Name the attitude reflected in opposing immigrants to protect native-born privileges.',
        stem: 'Which historical trend does the Harbor Bend petition reflect?',
        choices: [
          'Nativism, which fueled federal laws like the Chinese Exclusion Act of 1882',
          'Progressive conservation of national forests',
          'Abolitionism during the Civil War',
          'Women\'s suffrage organizing at Seneca Falls'
        ],
        answer: 0,
        coach: [null, 'Conservation protected wilderness and public lands.', 'Abolitionism opposed slavery before 1865.', 'Seneca Falls (1848) focused on women\'s rights.'],
        explain: 'Blaming immigrants for wage competition and demanding nationality-based exclusion bans are hallmarks of **nativism**, seen in the **Chinese Exclusion Act (1882)**.'
      },
      {
        type: 'mc', skill: sIndProg,
        stimulus: 'Historical summary: During his presidency (1901–1909), Theodore Roosevelt used the Forest Reserve Act and Antiquities Act to protect roughly 230 million acres of public land, creating national forests, bird reserves, and monuments while pushing for regulated logging and water projects.',
        hint: 'Recall the Progressive Era term for managing and protecting natural resources for future generations.',
        stem: 'Which Progressive goal did Roosevelt\'s land policies advance?',
        choices: [
          'Repeal of the 16th Amendment income tax',
          'Elimination of all national parks',
          'Conservation of natural resources against unchecked industrial exploitation',
          'Prohibition of all passenger railroads in western states'
        ],
        answer: 2,
        coach: ['The 16th Amendment was ratified in 1913, after Roosevelt left office.', 'Roosevelt expanded national parks and monuments rather than eliminating them.', null, 'Railroads continued operating across the West.'],
        explain: 'Balancing resource use with protecting wilderness and watersheds defined the Progressive **conservation** movement championed by Roosevelt.'
      },
      {
        type: 'mc', skill: sIndProg,
        stimulus: 'Historical summary: In 1913, Congress and the states ratified the 16th Amendment, allowing Congress to tax personal incomes without dividing the tax by state population. Before 1913, the federal government raised most of its money from tariffs on imported goods.',
        hint: 'Think about why Progressives preferred an income tax over high tariffs on everyday imported goods.',
        stem: 'Why did Progressive reformers campaign for the 16th Amendment?',
        choices: [
          'It banned the sale of alcoholic beverages nationwide.',
          'It guaranteed women the right to vote in presidential elections.',
          'A graduated income tax placed a larger share of federal funding on higher earners rather than relying solely on tariffs that raised consumer prices.',
          'It allowed state legislatures to appoint U.S. Senators.'
        ],
        answer: 2,
        coach: ['Prohibition was the 18th Amendment (1919).', 'Women\'s suffrage was the 19th Amendment (1920).', null, 'The 17th Amendment ended state-legislature selection of Senators in favor of direct election.'],
        explain: 'Progressives backed the **16th Amendment** so federal revenue could come from a **graduated income tax** based on ability to pay rather than tariffs that raised prices for working families.'
      }
    ]
  });

  /* ======================================================================
     Lesson 5b: U.S. Imperialism and the Spanish-American War (15m)
     ====================================================================== */
  const sImpMotives = 'Analyze motives and catalysts for U.S. overseas expansion';
  const sImpOutcomes = 'Evaluate territories, China policy, and anti-imperialist debate';
  const sImpCanal = 'Explain the Panama Canal and the Roosevelt Corollary';

  const FIG_IMP_TIMELINE = F.fig(
    F.numberLine({
      min: 1890, max: 1916, step: 4, labelEvery: 4, width: 540,
      label: 'Timeline of U.S. Overseas Expansion from 1898 to 1914',
      points: [
        { v: 1898, label: '1898 War & Hawaii', color: '#b91c1c' },
        { v: 1899, label: '1899 Open Door', color: '#2563eb', below: true },
        { v: 1901, label: '1901 Platt Amend.', color: '#ea580c' },
        { v: 1904, label: '1904 Corollary', color: '#7c3aed', below: true },
        { v: 1914, label: '1914 Canal opens', color: '#15803d' }
      ]
    }),
    'Key milestones of U.S. imperialism: 1898 Spanish-American War and Hawaii annexation, 1899 Open Door Policy in China, 1901 Platt Amendment in Cuba, 1904 Roosevelt Corollary, and 1914 opening of the Panama Canal.'
  );

  const TBL_IMP_OUTCOMES = `
| Territory or policy | Key date | What happened | Long-term status or impact |
|---|---|---|---|
| **Hawaii** | 1893 / 1898 | U.S. sugar planters overthrew Queen Liliʻuokalani (1893); Congress annexed islands (1898) | Strategic mid-Pacific naval base at Pearl Harbor; became 50th state in 1959 |
| **Cuba** | 1898 / 1901 | Gained formal independence from Spain, yet **Platt Amendment** restricted foreign treaties | Allowed U.S. intervention and leased **Guantánamo Bay** naval base |
| **Puerto Rico & Guam** | 1898 | Ceded by Spain in the Treaty of Paris after U.S. victory | Remained unincorporated U.S. territories (residents are U.S. citizens today) |
| **Philippines** | 1898–1902 | U.S. paid Spain $20M; Filipino nationalists fought U.S. rule in bloody war | Remained U.S. colony until independence in **1946** |
| **China (Open Door)** | 1899–1900 | Secretary of State John Hay urged equal trading access across European spheres | Protected U.S. commercial access in China without annexing territory |
| **Panama Canal & Roosevelt Corollary** | 1903–1914 | U.S. backed Panamanian independence (1903); canal opened (1914); 1904 Corollary claimed police power | Cut Atlantic–Pacific shipping miles sharply; triggered U.S. interventions in Latin America |`;

  L({
    id: 'ss-imperialism',
    guided: true,
    objectives: [
      'Identify economic, strategic, and ideological motives behind late-19th-century U.S. imperialism, including Hawaii annexation and the USS Maine',
      'Compare Treaty of Paris outcomes for Cuba, Puerto Rico, Guam, and the Philippines alongside the Open Door Policy in China',
      'Evaluate arguments of imperialists versus the Anti-Imperialist League and explain how the Panama Canal and Roosevelt Corollary expanded U.S. power in Latin America'
    ],
    examples: {
      [sImpMotives]: 'Motives for expansion and the 1898 war',
      [sImpOutcomes]: 'Territories, China, and the anti-imperialist debate',
      [sImpCanal]: 'The Panama Canal and Roosevelt Corollary'
    },
    body: `
      **Quick check** · Reading route savings: Before 1914, a steamship sailing from New York City to San Francisco had to travel roughly **13,000 miles** around the southern tip of South America. Using the **Panama Canal**, that voyage dropped to about **5,200 miles**. Roughly how many miles did the canal save per trip?

      :::solution Check your answer
      **About 7,800 miles** (13,000 − 5,200 = 7,800). Cutting nearly 8,000 miles off coast-to-coast voyages transformed both U.S. commercial shipping and the ability to move the U.S. Navy rapidly between the Atlantic and Pacific oceans.
      :::

      Imagine it is **December 1898**. The United States has just defeated Spain in a brief four-month war. Spain is offering to cede **Puerto Rico**, **Guam**, and the **Philippines**—over 7,000 islands across the Pacific with millions of inhabitants who just fought Spain for their own independence. Predict the central constitutional dilemma dividing Americans in 1898: should the United States govern overseas territories without granting residents voting representation, or insist on self-government everywhere?

      :::solution Check your prediction
      **Imperialists** argued the U.S. needed Pacific naval bases, trade gateways to Asia, and raw materials to match European empires—while the **Anti-Imperialist League** warned that ruling distant peoples without their consent betrayed the Declaration of Independence. You will test both arguments directly in this lesson.
      :::

      If you watch the video, listen for how sensational newspaper headlines, naval strategy, and factory production combined to pull the United States onto the global stage in 1898.

      {{video}}

      ## Motives for expansion and the 1898 war

      **Imperialism** is a policy in which a stronger nation extends political, economic, or military control over weaker territories. After the 1890 U.S. Census declared the domestic western frontier closed, three powerful motives pushed American leaders toward overseas expansion:
      - **Economic motives:** Booming industrial factories and farms needed new **overseas export markets** and reliable raw materials (such as sugar, rubber, and minerals).
      - **Strategic / military motives:** Naval strategist **Alfred Thayer Mahan** argued in *The Influence of Sea Power upon History* (1890) that world powers needed a modern steel navy backed by overseas **coaling stations** and island harbors—making **Hawaii** (where U.S. sugar planters overthrew Queen Liliʻuokalani in 1893 before Congress annexed the islands in **1898**) especially valuable for Pearl Harbor.
      - **Ideological motives:** Proponents invoked competitive nationalism and misguided **Social Darwinism**—claiming industrialized nations had a duty to spread Western institutions and Christianity abroad.

      In **1898**, crisis erupted in Spanish-ruled **Cuba**, just 90 miles from Florida. Rival New York newspapers led by **Joseph Pulitzer** and **William Randolph Hearst** practiced **yellow journalism**—printing exaggerated, sensational headlines about Spanish brutality to boost newspaper sales and whip up public outrage. When the U.S. battleship ***USS Maine*** exploded mysteriously in Havana Harbor on **February 15, 1898** (killing over 260 American sailors), yellow press headlines blamed Spain immediately (*"Remember the Maine!"*) before investigators could determine the true cause. Congress declared war in April 1898.

      :::example Evaluating yellow journalism vs. physical evidence
      Suppose a student reads an 1898 newspaper headline screaming *"SPANISH MINE DESTROYS THE MAINE!"* and concludes that 1898 evidence proved Spain planted a bomb. Why must a historian pause? Sensational **yellow journalism** aimed to sell papers and stir war fever without waiting for verified proof—and later naval reviews showed an accidental internal coal-bunker fire could have triggered the blast.
      :::

      ${FIG_IMP_TIMELINE}

      {{check:0}}

      {{check:1}}

      ## Territories, China, and the anti-imperialist debate

      An **imperial treaty outcome** defines who governs newly acquired lands and what rights their residents hold. After quick U.S. naval victories in Manila Bay and Cuba, the **Treaty of Paris (December 1898)** reshaped U.S. reach across the Caribbean and Pacific—while sparking fierce debate at home.

      Why did U.S. leaders treat **Cuba**, **Puerto Rico**, **Guam**, and the **Philippines** differently from western territories like Oregon or Kansas? Earlier western territories had been expected to become equal states, whereas overseas islands sparked questions about race, self-government, and commercial access to Asia:

      ${TBL_IMP_OUTCOMES}

      Notice two major flashpoints beyond the 1898 treaty itself:
      - **Open Door Policy (1899–1900):** Fearing European powers and Japan would carve China into closed trading zones ("spheres of influence"), U.S. Secretary of State **John Hay** issued the **Open Door Notes**, urging all powers to keep **China's ports open to equal trade** by every nation without colonizing China outright.
      - **Imperialists vs. the Anti-Imperialist League:** While imperialists argued colonies ensured global power and Asian trade, Filipino fighters led by Emilio Aguinaldo resisted U.S. occupation in the brutal **Philippine-American War (1899–1902)**. At home, **Mark Twain, Jane Addams, and Andrew Carnegie** formed the **Anti-Imperialist League**, grounding their opposition directly in 1776 principles:

      > ${EX_ANTI_IMPERIALIST}

      {{check:2}}

      {{check:3}}

      ## The Panama Canal and Roosevelt Corollary

      A **corollary** is an official addition or extension attached to an earlier national policy. After 1900, President **Theodore Roosevelt** paired **"Big Stick" diplomacy** (*"speak softly and carry a big stick"*) with major engineering and military steps in Latin America.

      Why did Roosevelt push so aggressively to build a canal across Central America? Moving warships and freight between the Atlantic and Pacific oceans quickly was vital once the U.S. held Caribbean and Pacific territories. When Colombia rejected a U.S. treaty for a canal strip in its province of Panama in **1903**, Roosevelt sent U.S. warships to support a Panamanian independence revolt and immediately signed a treaty with the new Panamanian government—completing the **Panama Canal** in **1914**.

      To keep European powers from using unpaid Latin American debts as an excuse to send European warships into the Western Hemisphere, Roosevelt issued the **Roosevelt Corollary (1904)** to the **1823 Monroe Doctrine**:

      > ${EX_ROOSEVELT_COR}

      Notice how Roosevelt stretched the Monroe Doctrine: whereas the 1823 Monroe Doctrine warned Europe *not* to colonize the Americas, the **1904 Roosevelt Corollary** declared the United States itself an **"international police power"** willing to intervene directly in Latin American affairs (later followed by President William Howard Taft's **Dollar Diplomacy**, which favored U.S. bank loans and investments abroad over military force—though both bred resentment across Latin America).

      ## Back to the December 1898 overseas question

      Return to the opening debate over Puerto Rico, Guam, Cuba, and the Philippines. Imperialists saw naval coaling stations, sugar, and Asian trade access through the Open Door; anti-imperialists saw a betrayal of **consent of the governed** and republican self-rule.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sImpMotives,
        stimulus: 'Practice historical comparison (invented summaries): In February 1898, a New York newspaper banner reads: *"WAR ONLY! SPANISH TORPEDO SUNK OUR MAINE!"* Meanwhile, a U.S. Navy captain\'s log warns that official divers have not yet confirmed whether the blast came from an outside mine or an internal coal fire.',
        hint: 'Ask what **yellow journalism** emphasized versus what the naval inquiry still needed to verify.',
        stem: 'A student concludes from the 1898 headline that official investigators had already proved Spain bombed the *USS Maine*. Why is that student mistaken?',
        choices: [
          'The *USS Maine* sank in Manila Bay rather than Havana Harbor.',
          'The 1898 headline reflects sensational **yellow journalism** designed to boost sales and rally war support before investigators established the blast\'s cause.',
          'U.S. Navy captains never wrote logs during the 1890s.',
          'Newspapers in 1898 were forbidden from printing opinions about Spain.'
        ],
        answer: 1,
        coach: [
          'The *USS Maine* exploded in Havana Harbor, Cuba (Manila Bay was in the Philippines).',
          null,
          'Navy logs were official primary records.',
          'Pulitzer and Hearst competed fiercely with sensational war headlines.'
        ],
        explain: '**Yellow journalism** prioritized dramatic headlines (*"Remember the Maine!"*) to stir public emotion and sell newspapers—jumping ahead of physical investigation.'
      },
      {
        type: 'dropdown', skill: sImpMotives,
        hint: 'Match Alfred Thayer Mahan\'s naval thesis and the strategic Pacific island chain annexed in 1898.',
        stem: 'To supply a modern two-ocean steel fleet with overseas coaling stations, U.S. naval thinkers backed the 1898 annexation of [[0]], after U.S. sugar planters had helped overthrow [[1]] in 1893.',
        blanks: [
          { options: ['Hawaii', 'Alaska', 'Canada'], answer: 0 },
          { options: ['Queen Liliʻuokalani', 'Emilio Aguinaldo', 'Toussaint Louverture'], answer: 0 }
        ],
        explain: 'Annexing **Hawaii (1898)**—after planters overthrew **Queen Liliʻuokalani** in 1893—secured Pearl Harbor as a vital mid-Pacific coaling and naval station.'
      },
      {
        type: 'drag', skill: sImpOutcomes,
        hint: 'Match Cuba\'s intervention clause, the $20M Pacific colony, and China\'s equal-trade policy.',
        stem: 'Drag each 1898–1901 territory or policy to its matching outcome.',
        items: [
          'Declared formally independent from Spain, yet forced to accept U.S. intervention rights and Guantánamo Bay via the Platt Amendment',
          'Ceded by Spain for $20 million, leading to a three-year war with Filipino nationalists seeking full independence',
          'Urged European powers and Japan to keep Chinese ports open equally to trade from all nations',
          'Ceded by Spain in 1898 and kept as an unincorporated Caribbean U.S. territory'
        ],
        targets: [
          { label: 'Cuba', answer: [0] },
          { label: 'Philippines', answer: [1] },
          { label: 'China (Open Door Policy)', answer: [2] },
          { label: 'Puerto Rico', answer: [3] }
        ],
        explain: '**Cuba** accepted the Platt Amendment; the **Philippines** resisted U.S. annexation; **China** was addressed via John Hay\'s **Open Door Policy**; and **Puerto Rico** (along with Guam) became a U.S. territory.'
      },
      {
        type: 'mc', skill: sImpOutcomes, contextInLesson: true,
        stimulus: EX_ANTI_IMPERIALIST,
        hint: 'Connect the Anti-Imperialist League\'s 1899 platform directly back to the 1776 Declaration of Independence.',
        stem: 'How did members of the **Anti-Imperialist League** (such as Mark Twain and Jane Addams) challenge the annexation of the Philippines in 1899?',
        choices: [
          'They argued governing distant populations against their will violated America\'s founding principle of consent of the governed.',
          'They argued the Philippines had no seaports for trade.',
          'They demanded that the United States annex Spain itself instead.',
          'They supported closing China\'s ports to all U.S. merchants.'
        ],
        answer: 0,
        coach: [
          null,
          'Manila Bay was a major deepwater harbor—the League\'s objection was democratic principle, not geography.',
          'Anti-imperialists opposed overseas empire altogether.',
          'Open Door trade (without colonies) appealed even to critics of territorial annexation.'
        ],
        explain: 'Quoting the Declaration\'s *"consent of the governed,"* the **Anti-Imperialist League** argued that holding overseas colonies contradicted American democracy.'
      },
      {
        type: 'mc', skill: sImpCanal, contextInLesson: true,
        stimulus: EX_ROOSEVELT_COR,
        hint: 'Contrast the 1823 Monroe Doctrine ("Europe stay out") with Roosevelt\'s 1904 claim ("U.S. may intervene as police power").',
        stem: 'How did the **Roosevelt Corollary (1904)** change U.S. foreign policy in the Western Hemisphere?',
        choices: [
          'It ordered the U.S. Navy to dismantle the Panama Canal.',
          'It expanded the Monroe Doctrine by claiming the United States had a right to intervene as an "international police power" in Latin American nations.',
          'It invited European empires to establish new colonies in South America.',
          'It ended all U.S. trade and diplomatic contact with Cuba and Panama.'
        ],
        answer: 1,
        coach: [
          'Roosevelt championed building and protecting the Panama Canal.',
          null,
          'Roosevelt intervened specifically to keep European creditors and empires out.',
          'The U.S. deepened economic and strategic control in the Caribbean and Central America.'
        ],
        explain: 'Extending the 1823 Monroe Doctrine, the **Roosevelt Corollary** asserted that the U.S. could act as an **"international police power"** in Latin America—justifying repeated interventions.'
      }
    ],
    keyPoints: [
      'U.S. imperialism in the 1890s was driven by industrial export markets, naval coaling stations (Mahan, Hawaii 1898), and nationalist/Social Darwinist arguments.',
      'Yellow journalism and the 1898 explosion of the USS Maine fueled the Spanish-American War.',
      'The 1898 Treaty of Paris brought Puerto Rico, Guam, and the Philippines under U.S. control while Cuba fell under the Platt Amendment; the Open Door Policy sought equal trade in China.',
      'Imperialists favored global markets and bases, while the Anti-Imperialist League argued overseas colonies betrayed "consent of the governed."',
      'The Panama Canal (1914) slashed Atlantic–Pacific shipping distances, while the 1904 Roosevelt Corollary asserted U.S. "police power" in Latin America.'
    ],
    quiz: [
      {
        type: 'mc', skill: sImpMotives, followUp: true,
        stimulus: 'Historical summary (1890–1898): In *The Influence of Sea Power upon History* (1890), Admiral Alfred Thayer Mahan argued that industrial nations needed a strong navy, merchant fleet, and overseas refueling islands. In July 1898, during the Spanish-American War, the United States annexed Hawaii.',
        hint: 'Connect Mahan\'s strategic argument about Pacific refueling stops with Pearl Harbor in Hawaii.',
        stem: 'Which motive best explains why naval leaders pushed to annex Hawaii in 1898?',
        choices: [
          'Hawaii sat halfway across the Pacific, providing a crucial coaling and naval station at Pearl Harbor.',
          'Hawaii contained the only coal mines inside North America.',
          'Hawaii bordered Spain directly across the Mediterranean Sea.',
          'The 1823 Monroe Doctrine required annexing every Pacific island.'
        ],
        answer: 0,
        coach: [
          null,
          'Hawaii is an island chain in the mid-Pacific, not a North American coal belt.',
          'Hawaii lies in the Pacific Ocean thousands of miles from Spain.',
          'The Monroe Doctrine addressed the Western Hemisphere (the Americas), not mid-Pacific refueling islands.'
        ],
        explain: 'Mahan\'s strategy emphasized mid-ocean refueling stations; annexing **Hawaii** secured **Pearl Harbor** for U.S. naval and commercial shipping toward Asia.'
      },
      {
        type: 'mc', skill: sImpOutcomes, followUp: true,
        stimulus: TBL_IMP_OUTCOMES,
        prediction: 'Before reading the choices, compare what happened in **Cuba** under the Platt Amendment with what happened in the **Philippines** after 1898.',
        predictionHint: 'Notice that Cuba was nominally independent yet restricted, while the Philippines was annexed outright.',
        hint: 'Check both the Cuba row and the Philippines row in the outcome table.',
        stem: 'How did Cuba\'s post-1898 status differ from that of the Philippines?',
        choices: [
          'Cuba remained an independent nation restricted by the Platt Amendment, whereas the United States annexed the Philippines directly and fought a war against Filipino independence forces.',
          'Both Cuba and the Philippines became U.S. states in 1901.',
          'Spain kept full colonial control over both Cuba and the Philippines.',
          'The Philippines accepted the Platt Amendment peacefully while Spain annexed Cuba.'
        ],
        answer: 0,
        coach: [
          null,
          'Neither became a U.S. state; only Hawaii (later, 1959) and Alaska became states.',
          'Spain lost both colonies in the 1898 Treaty of Paris.',
          'You swapped the two: the Platt Amendment applied to Cuba, while Filipinos fought U.S. annexation.'
        ],
        explain: 'Cuba became formally independent under U.S. oversight (**Platt Amendment**), whereas the **Philippines** was annexed by the U.S. ($20M to Spain), sparking the **Philippine-American War**.'
      },
      {
        type: 'mc', skill: sImpCanal, followUp: true,
        stimulus: 'Historical summary (1903–1914): After Colombia rejected a canal lease in 1903, Panama declared independence with U.S. naval ships anchored offshore. Within days, the new Panamanian government granted the United States control of the Canal Zone, and the Panama Canal opened in 1914.',
        hint: 'Consider both the commercial benefit (miles saved) and the military benefit (moving warships between two oceans).',
        stem: 'Why was completing the Panama Canal in 1914 a major priority for U.S. foreign and economic policy?',
        choices: [
          'It allowed commercial cargo and the U.S. Navy to move between the Atlantic and Pacific without sailing thousands of miles around South America.',
          'It banned European merchant ships from ever crossing the Atlantic Ocean.',
          'It gave Colombia direct ownership of Pearl Harbor.',
          'It eliminated the need for steamships in U.S. trade.'
        ],
        answer: 0,
        coach: [
          null,
          'The canal operated as a global shipping shortcut for paying vessels rather than banning Atlantic shipping.',
          'Panama broke away from Colombia in 1903, and Pearl Harbor is in Hawaii.',
          'Steamships used the canal heavily to save fuel and time.'
        ],
        explain: 'Connecting the Atlantic and Pacific through **Panama** saved ~7,800 miles per trip—cutting shipping costs and enabling a two-ocean U.S. Navy.'
      },
      {
        type: 'mc', skill: sImpOutcomes,
        stimulus: 'Historical summary (1899): Britain, France, Germany, Russia, and Japan had carved coastal ports in China into exclusive trading "spheres of influence." U.S. Secretary of State John Hay sent diplomatic letters urging all nations to respect equal trade rights across China.',
        hint: 'Ask what **Open Door** means for U.S. businesses wanting to sell goods inside China.',
        stem: 'What was the main goal of John Hay\'s **Open Door Policy** (1899)?',
        choices: [
          'To ensure U.S. merchants could trade freely throughout China without being shut out by European or Japanese spheres of influence',
          'To divide China into forty-eight U.S. states',
          'To force China to close all harbors to foreign ships permanently',
          'To transfer the Panama Canal Zone to Japan'
        ],
        answer: 0,
        hint: 'Focus on "equal trade rights across China."',
        coach: [
          null,
          'The U.S. opposed formal partition of China into closed colonies.',
          'Hay wanted ports kept *open* to trade, not closed.',
          'The Panama Canal was in Central America, unrelated to China\'s ports.'
        ],
        explain: 'The **Open Door Policy** aimed to protect China\'s territorial integrity enough that **U.S. goods and investors** kept equal commercial access everywhere in China.'
      },
      {
        type: 'fill', skill: sImpCanal,
        stimulus: FIG_IMP_TIMELINE,
        hint: 'Subtract the year of the Spanish-American War (1898) from the year the Panama Canal opened (1914).',
        stem: 'According to the timeline, how many years passed between the Spanish-American War in 1898 and the opening of the Panama Canal in 1914?',
        suffix: 'years',
        answer: [16],
        explain: '1914 − 1898 = **16 years**.'
      },
      {
        type: 'drag', skill: sImpMotives,
        stem: 'Sort each argument or factor from 1898–1904 into **Pro-Imperialist Argument** or **Anti-Imperialist Argument**.',
        items: [
          'Industrial factories need new overseas export markets and naval coaling stations',
          'Ruling distant territories without voting rights betrays the Declaration\'s "consent of the governed"',
          'Competing with European empires protects U.S. trade access in Asia',
          'Building and policing an overseas empire draws the U.S. into costly foreign wars'
        ],
        targets: [
          { label: 'Pro-Imperialist Argument', answer: [0, 2] },
          { label: 'Anti-Imperialist Argument', answer: [1, 3] }
        ],
        hint: 'Separate economic/naval competition arguments from constitutional self-rule and anti-war objections.',
        explain: 'Imperialists stressed **export markets, coaling bases, and global rivalry**, whereas the Anti-Imperialist League warned against **denying self-government** and **costly foreign entanglements**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sImpMotives,
        stimulus: 'Historical context (1898): Competing New York newspapers published sensational stories and dramatic drawings blaming Spain for the explosion of the *USS Maine* in Havana Harbor before investigators had completed testing the wreckage.',
        hint: 'Name the sensationalized press style practiced by Pulitzer and Hearst in the 1890s.',
        stem: 'Which term describes this style of exaggerated reporting that helped push the U.S. toward war in 1898?',
        choices: [
          'Muckraking antitrust reform',
          'Yellow journalism',
          'Open Door diplomacy',
          'Dollar Diplomacy'
        ],
        answer: 1,
        coach: [
          'Muckrakers exposed domestic corporate and sanitation abuses in the Progressive Era.',
          null,
          'Open Door diplomacy protected U.S. trading access in China.',
          'Dollar Diplomacy promoted U.S. loans and investments abroad under President Taft.'
        ],
        explain: '**Yellow journalism** used sensational, emotionally charged headlines to boost circulation and inflamed public demand for war against Spain.'
      },
      {
        type: 'mc', skill: sImpMotives,
        stimulus: 'Practice historical comparison (invented summaries): An 1895 factory association pamphlet warns that U.S. mills now produce more cotton cloth and farm machinery than domestic buyers can purchase, urging Congress to secure overseas trade outlets and Pacific harbors.',
        hint: 'Identify which category of expansion motive the pamphlet emphasizes.',
        stem: 'Which motive for U.S. imperialism does this 1895 pamphlet primarily express?',
        choices: [
          'Desire for overseas export markets to absorb surplus industrial goods',
          'Opposition to all international shipping',
          'Support for returning western lands to Spain',
          'Efforts to abolish U.S. manufacturing'
        ],
        answer: 0,
        coach: [
          null,
          'The pamphlet urges *expanding* overseas shipping, not stopping it.',
          'Manufacturers wanted overseas customers, not returning land to Spain.',
          'Securing export outlets aimed to keep U.S. factories growing.'
        ],
        explain: 'Expanding U.S. industry sought **foreign export markets** and raw materials—a central **economic motive** for 1890s imperialism.'
      },
      {
        type: 'mc', skill: sImpOutcomes,
        stimulus: 'Historical summary (1901): Under the Platt Amendment, Cuba could not sign foreign treaties that compromised its independence, had to allow U.S. military intervention to preserve order, and leased land for a U.S. naval station at Guantánamo Bay.',
        hint: 'Notice how Cuban independence operated in practice under the Platt Amendment.',
        stem: 'What political relationship did the Platt Amendment establish between the United States and Cuba?',
        choices: [
          'Cuba became a U.S. state with two Senators in Washington.',
          'Cuba gained nominal independence while remaining a U.S. protectorate subject to U.S. intervention.',
          'Cuba rejoined the Spanish Empire.',
          'The United States banned all American trade with Cuba.'
        ],
        answer: 1,
        coach: [
          'Cuba never became a U.S. state.',
          null,
          'Spain ceded sovereignty over Cuba in 1898.',
          'U.S. sugar and banking investments in Cuba expanded heavily.'
        ],
        explain: 'The **Platt Amendment** made Cuba a U.S. **protectorate**, limiting Cuban sovereignty and securing **Guantánamo Bay**.'
      },
      {
        type: 'mc', skill: sImpOutcomes,
        stimulus: 'Historical note: In 1899, writer Mark Twain joined the Anti-Imperialist League, arguing that while liberating Cuba from Spain made sense, forcing Filipinos to accept U.S. colonial rule contradicted America\'s own 1776 Revolution.',
        hint: 'Connect Twain\'s criticism to the core principle in the Declaration of Independence.',
        stem: 'Which principle did anti-imperialists say U.S. rule over the Philippines violated?',
        choices: [
          'Mercantilism',
          'Yellow journalism',
          'Consent of the governed',
          'Unrestricted submarine warfare'
        ],
        answer: 2,
        coach: [
          'Mercantilism is colonial trade control—what anti-imperialists criticized rather than championed.',
          'Yellow journalism was sensational newspaper coverage.',
          null,
          'Unrestricted submarine warfare occurred during World War I.'
        ],
        explain: 'Anti-imperialists argued that ruling Filipinos without their vote or consent betrayed **"consent of the governed."**'
      },
      {
        type: 'mc', skill: sImpCanal,
        stimulus: 'Historical comparison: In 1823, President James Monroe warned European powers not to establish new colonies in the Americas. In 1904, President Theodore Roosevelt warned that if a Latin American nation fell into chronic debt or instability, the United States could step in directly to restore order and prevent European intervention.',
        hint: 'Compare Monroe\'s defensive warning to Europe with Roosevelt\'s active intervention role.',
        stem: 'How did the 1904 Roosevelt Corollary differ from the original 1823 Monroe Doctrine?',
        choices: [
          'The Monroe Doctrine promised U.S. troops inside Europe, while the Corollary banned U.S. ships from the Caribbean.',
          'The Monroe Doctrine barred European colonization in the Americas, while the Roosevelt Corollary added a U.S. claim to intervene directly in Latin America as a regional police power.',
          'The Roosevelt Corollary gave Spain permission to re-colonize Cuba.',
          'Both documents urged Latin American nations to join the League of Nations.'
        ],
        answer: 1,
        coach: [
          'Monroe focused on keeping Europe out of the Americas, and Roosevelt expanded U.S. intervention inside the Caribbean and Latin America.',
          null,
          'Both policies opposed renewed European control in the Americas.',
          'The League of Nations was proposed in 1919 after WWI.'
        ],
        explain: 'While the **Monroe Doctrine (1823)** warned Europe away, the **Roosevelt Corollary (1904)** asserted an active U.S. **"international police power"** inside Latin America.'
      },
      {
        type: 'mc', skill: sImpCanal,
        stimulus: 'Historical comparison: Theodore Roosevelt favored "Big Stick" naval backing in Panama (1903), whereas his successor President William Howard Taft promoted "Dollar Diplomacy," encouraging U.S. banks to invest in Latin American railways and pay off European debts.',
        hint: 'Contrast military/naval leverage with financial investment as tools of influence.',
        stem: 'What did Taft\'s **Dollar Diplomacy** and Roosevelt\'s **"Big Stick" diplomacy** have in common?',
        choices: [
          'Both withdrew all U.S. businesses and warships from the Caribbean permanently.',
          'Both sought to protect U.S. strategic and economic interests in Latin America while keeping European powers out.',
          'Both abolished the Monroe Doctrine in favor of British rule.',
          'Both relied solely on the Anti-Imperialist League to settle foreign disputes.'
        ],
        answer: 1,
        coach: [
          'Both increased U.S. involvement in the Caribbean and Central America.',
          null,
          'Both aimed to keep European powers from dominating the region.',
          'The Anti-Imperialist League opposed U.S. interventionism.'
        ],
        explain: 'Although **"Big Stick"** stressed naval pressure and **Dollar Diplomacy** stressed U.S. bank investments, both aimed to secure U.S. influence and prevent European intervention in Latin America.'
      }
    ]
  });

  /* ======================================================================
     Lesson 6: World War I, the Great Depression, and World War II (25m)
     ====================================================================== */
  const sWw1 = 'Explain why the U.S. entered World War I and rejected the League';
  const sWwDep = 'Evaluate New Deal programs and the end of the Great Depression';
  const sWw2 = 'Trace World War II entry, homefront policies, and global aftermath';

  const FIG_WW_UNEMP = F.fig(
    F.lineChart({
      title: 'U.S. Annual Unemployment Rate, 1929–1944 (BLS / Historical Estimates)',
      labels: ['1929', '1933', '1937', '1940', '1944'],
      values: [3.2, 24.9, 14.3, 14.6, 1.2],
      ymin: 0, ymax: 30, ystep: 5,
      ylabel: 'Unemployment (%)',
      xlabel: 'Year',
      colorTrend: true,
      notes: [
        { i: 0, dy: -16, text: 'Peak: 24.9% (1933)', color: '#15803d' },
        { i: 3, dy: -16, text: 'WWII drop to 1.2%', color: '#ea580c' }
      ]
    }),
    'U.S. annual average unemployment rate from the 1929 stock market crash through the New Deal and World War II mobilization (Bureau of Labor Statistics historical estimates).'
  );

  const TBL_WW_NEWDEAL = `
| New Deal program | Category | What it did |
|---|---|---|
| **Civilian Conservation Corps (CCC)** | Relief | Employed young men in planting trees, building parks, and flood control |
| **Works Progress Administration (WPA)** | Relief / Recovery | Created millions of public-works jobs building roads, schools, bridges, and murals |
| **Federal Deposit Insurance Corp. (FDIC)** | Reform | Insured individual bank deposits so panics would not wipe out family savings |
| **Social Security Act (1935)** | Reform | Created pensions for retirees and federal-state unemployment insurance |`;

  const TBL_WW_WARS = `
| War & dates | Why the U.S. stayed out at first | What triggered U.S. entry | Major outcome & postwar shift |
|---|---|---|---|
| **World War I** (1914–1918; U.S. entered **1917**) | President Wilson urged neutrality away from European alliances | German unrestricted submarine warfare (*Lusitania*, 1915; renewed 1917) & **Zimmermann Telegram** | Allied victory; **Senate rejected** Treaty of Versailles & League of Nations |
| **World War II** (1939–1945; U.S. entered **1941**) | 1930s Neutrality Acts & isolationism despite Axis aggression & Munich **appeasement** failure | Japanese surprise attack on **Pearl Harbor** (December 7, 1941) | Allied victory (Midway, D-Day, Pacific); **UN**, **Marshall Plan**, **GI Bill** |`;

  L({
    id: 'ss-world-wars',
    guided: true,
    objectives: [
      'Trace the causes of World War I, why the U.S. shifted from neutrality to entry in 1917, and why the Senate rejected the League of Nations',
      'Analyze the causes of the 1929 Great Depression, compare New Deal relief, recovery, and reform programs, and evaluate when unemployment actually ended',
      'Explain how Pearl Harbor drew the U.S. into World War II, examine homefront shifts including Japanese American internment, and summarize the postwar global order'
    ],
    examples: {
      [sWw1]: 'World War I from neutrality to Versailles',
      [sWwDep]: 'The Great Depression and the New Deal',
      [sWw2]: 'World War II and the postwar order'
    },
    body: `
      **Quick check** · Comparing rates on a chart: In 1929, U.S. unemployment was about 3.2%. By 1933, it reached 24.9%. By how many percentage points did unemployment jump between 1929 and 1933?

      :::solution Check your answer
      **21.7 percentage points** (24.9 - 3.2 = 21.7). Nearly one out of every four American workers was unemployed at the depth of the Great Depression.
      :::

      Many learners assume Franklin D. Roosevelt's **New Deal** ended Great Depression unemployment completely during the 1930s. Look ahead at the unemployment rates from 1933 (24.9%), 1937 (14.3%), 1940 (14.6%), and 1944 (1.2%): what historical event actually pushed unemployment down from 14.6% in 1940 to 1.2% in 1944?

      :::solution Check your prediction
      New Deal jobs and bank reforms cut unemployment sharply from 24.9% to about 14% and prevented total collapse, but **World War II military mobilization and factory production**—not the New Deal alone—brought unemployment down to 1.2% in 1944. You will test that evidence later in the lesson.
      :::

      If you watch the video, listen for the repeating pattern across both world wars: initial U.S. reluctance to join overseas conflicts, followed by direct threats that triggered full national mobilization.

      {{video}}

      ## World War I from neutrality to Versailles

      **Isolationism** is a foreign policy of staying out of overseas wars and permanent political alliances. Comparing 1914 and 1917 explains why the United States reversed neutrality to enter World War I—and why isolationism returned right after the war ended.

      Why did war erupt in Europe in 1914? Four long-term **MAIN** forces—**M**ilitarism, **A**lliances, **I**mperialism, and **N**ationalism—turned a regional crisis into a world war. At first, President Woodrow Wilson kept the United States neutral, trading with Europe while avoiding combat. However, German U-boats (submarines) attacked merchant and passenger ships—sinking the British liner ***Lusitania*** in 1915 (killing 128 Americans) and resuming unrestricted submarine warfare in early 1917—while British intelligence intercepted the **Zimmermann Telegram**, a secret German proposal urging Mexico to attack the United States. Congress declared war in April **1917**.

      On the homefront, factories shifted to war supplies, hundreds of thousands of African Americans moved north for industrial jobs in the **Great Migration**, women took factory and nursing roles (boosting momentum for the 19th Amendment), and the Supreme Court upheld wartime speech limits in *Schenck v. United States* (1919). After the 1918 armistice, Wilson urged his **Fourteen Points** and a **League of Nations**, but the U.S. Senate **rejected the Treaty of Versailles** because senators feared Article 10 of the League covenant could drag the United States into foreign wars without congressional approval.

      ${TBL_WW_WARS}

      {{check:0}}

      ## The Great Depression and the New Deal

      The **Great Depression (1929–1941)** was the deepest and longest economic downturn in modern U.S. history, marked by bank failures, mass joblessness, and farm collapse. Reading the 1929–1944 unemployment curve alongside New Deal programs shows both what government reform accomplished and what remained unfinished until World War II.

      Why did the economy collapse after the October **1929 stock market crash**? Stock speculation on borrowed money ("buying on margin"), uneven wealth distribution, falling farm prices, high tariffs that shrank global trade, and unchecked **bank runs**—panic withdrawals that forced thousands of banks to close—wiped out savings and credit. On **Black Tuesday (October 29, 1929)**, panicked investors dumped over 16 million shares in a single day, wiping out billions in paper wealth and accelerating the downturn. As foreclosures spread and President Herbert Hoover initially resisted direct federal relief, evicted families built makeshift shantytowns out of scrap wood and tin that critics sarcastically called **Hoovervilles**. Meanwhile, on the Great Plains, severe drought and over-plowing created the **Dust Bowl**, forcing thousands of ruined farm families to migrate west to California.

      ${FIG_WW_UNEMP}

      Taking office in 1933, President Franklin D. Roosevelt launched the **New Deal**, built around **Relief, Recovery, and Reform**:

      ${TBL_WW_NEWDEAL}

      Notice both parts of the graph above: New Deal relief and bank reforms (like the **FDIC** and **Social Security**) helped drop unemployment from **24.9% in 1933** to **14.3% in 1937**, yet unemployment remained stubbornly near **14.6% in 1940** until massive World War II factory orders and military drafts absorbed millions of workers.

      {{check:1}}

      {{check:2}}

      {{check:5}}

      ## World War II and the postwar order

      **Appeasement** is the policy of giving in to an aggressor's territorial demands in hopes of avoiding a wider war. Seeing why appeasement failed in the 1930s clarifies how World War II began—and why the United States abandoned isolationism after 1941.

      Why did World War II become the largest conflict in human history? In the 1930s, **fascism**—an authoritarian, ultranationalist political movement led by a dictator who suppresses all opposition, controls schools and media, glorifies military conquest, and subordinates individual rights to the state—gained power in **Italy (Benito Mussolini)** and **Nazi Germany (Adolf Hitler)** alongside militarist **Japan**. Testing Britain and France, European democracies whose **Munich Agreement (1938)** appeased Hitler by conceding part of Czechoslovakia, Germany then invaded Poland in September 1939. The United States stayed officially neutral until **December 7, 1941**, when Japan launched a surprise attack on the U.S. naval base at **Pearl Harbor**, Hawaii.

      On the **homefront**, wartime mobilization transformed daily life:
      - Millions of women (**"Rosie the Riveter"**) stepped into shipyards and aircraft plants while rationing conserved gas, rubber, and sugar.
      - Yet civil liberties suffered a severe blow: under **Executive Order 9066 (1942)**, the federal government forcibly removed roughly 120,000 **Japanese Americans**—two-thirds of them U.S. citizens—from West Coast homes into **internment camps**, an action upheld by the Supreme Court in *Korematsu v. United States* (1944) and formally apologized for by Congress in 1988.

      Major Allied turning points—the **Battle of Midway (1942)** in the Pacific and the **D-Day invasion of Normandy (June 6, 1944)** in Europe—pushed back Axis forces, uncovering the full horror of the **Holocaust**, Nazi Germany's systematic murder of six million Jews and millions of others. In August 1945, the United States dropped **atomic bombs** on Hiroshima and Nagasaki, ending the war with Japan. Rather than retreating into isolationism as in 1919, the United States helped launch the **United Nations (1945)**, funded European rebuilding through the **Marshall Plan**, and passed the **GI Bill (1944)** helping returning veterans pay for college and homes.

      {{check:3}}

      ## Back to what ended Depression unemployment

      Return to the opening question about New Deal programs versus World War II mobilization using the 1929–1944 unemployment graph and the postwar summary.

      {{check:4}}

      {{check:6}}
    `,
    checks: [
      {
        type: 'mc', skill: sWw1,
        stimulus: 'Historical summary (1917–1919): In early 1917, Germany resumed sinking merchant ships without warning and sent the Zimmermann Telegram proposing a military alliance with Mexico against the United States. Two years later, after the Allied victory, the U.S. Senate voted down the Treaty of Versailles containing the League of Nations.',
        hint: 'Separate *why* the U.S. entered in 1917 from *why* Senators opposed the League in 1919.',
        stem: 'Which pair accurately explains both U.S. entry into World War I (1917) and the Senate\'s rejection of the Treaty of Versailles (1919)?',
        choices: [
          'Unrestricted submarine warfare and the Zimmermann Telegram triggered entry; Senators feared the League of Nations would pull the U.S. into future foreign wars without congressional consent.',
          'Pearl Harbor triggered WWI entry; the Senate rejected the treaty because it banned American tariffs.',
          'The Dust Bowl forced entry in 1917; President Wilson vetoed the League of Nations himself.',
          'Mexico invaded Texas in 1917; the treaty required the U.S. to join the Axis powers.'
        ],
        answer: 0,
        coach: [null, 'Pearl Harbor happened in 1941 (World War II), not 1917.', 'The Dust Bowl occurred in the 1930s, and President Wilson strongly *supported* the League.', 'Mexico rejected Germany\'s proposal, and Axis powers belonged to WWII.'],
        explain: 'Direct threats to U.S. shipping and territory (submarine attacks and the **Zimmermann Telegram**) ended neutrality in 1917, while post-war isolationist fears over **Article 10** led the Senate to reject the **League of Nations**.'
      },
      {
        type: 'fill', skill: sWwDep, contextInLesson: true,
        stimulus: FIG_WW_UNEMP,
        hint: 'Subtract the 1944 unemployment rate (1.2%) from the 1933 peak rate (24.9%).',
        stem: 'According to the unemployment graph, by how many percentage points did the U.S. unemployment rate fall from its 1933 peak (24.9%) to 1944 (1.2%)?',
        suffix: 'percentage points',
        answer: [23.7],
        explain: '24.9 - 1.2 = **23.7 percentage points**, reflecting partial recovery during the 1930s followed by wartime full employment by 1944.'
      },
      {
        type: 'drag', skill: sWwDep,
        hint: 'Match immediate public-works jobs (CCC/WPA) to Relief/Recovery, and permanent banking or retirement safeguards (FDIC/Social Security) to Reform.',
        stem: 'Drag each New Deal program to match its primary focus.',
        items: [
          'Insured individual bank deposits to prevent panic bank runs',
          'Hired unemployed workers to build public schools, roads, and parks (WPA & CCC)',
          'Created old-age pensions and unemployment insurance for future downturns'
        ],
        targets: [
          { label: 'Immediate jobs (Relief / Recovery)', answer: [1] },
          { label: 'Banking safeguard (Reform)', answer: [0] },
          { label: 'Long-term safety net (Reform)', answer: [2] }
        ],
        explain: 'The **CCC and WPA** put jobless workers directly to work; the **FDIC** reformed banking confidence; and the **Social Security Act** created long-term retirement and unemployment insurance.'
      },
      {
        type: 'mc', skill: sWw2,
        stimulus: 'Historical summary (1941–1945): After Japan bombed Pearl Harbor on December 7, 1941, U.S. factories converted rapidly to produce planes and ships, hiring millions of women and minority workers. In February 1942, Executive Order 9066 authorized the military removal of roughly 120,000 Japanese Americans from the West Coast into internment camps without individual trials.',
        hint: 'Look for a statement that captures *both* expanded industrial opportunity and wartime violation of civil liberties.',
        stem: 'What contradiction on the U.S. World War II homefront does this summary reveal?',
        choices: [
          'Women were legally barred from defense factories until 1946.',
          'Pearl Harbor caused Congress to close every U.S. shipyard and airplane factory.',
          'Executive Order 9066 granted immediate college scholarships to all West Coast residents.',
          'While wartime mobilization opened factory jobs to women and minorities, the federal government stripped Japanese Americans of liberty without due process.'
        ],
        answer: 3,
        coach: ['Millions of women entered wartime manufacturing ("Rosie the Riveter").', 'Factories expanded rapidly into full war production after Pearl Harbor.', 'Executive Order 9066 forced Japanese Americans into internment camps; the GI Bill provided veterans\' scholarships.', null],
        explain: 'World War II expanded industrial employment for women and minorities even as **Executive Order 9066** violated the constitutional due-process rights of **Japanese Americans**.'
      },
      {
        type: 'dropdown', skill: sWw2, contextInLesson: true,
        stimulus: FIG_WW_UNEMP + '\n\n' + TBL_WW_WARS,
        hint: 'Check what brought unemployment down to 1.2% in 1944, and contrast post-WWI rejection of the League with post-WWII leadership in 1945.',
        stem: 'Data from 1929–1944 show that while New Deal programs eased the crisis, [[0]] finally reduced unemployment to 1.2%; afterward, unlike 1919, the U.S. helped establish the [[1]] to maintain global cooperation.',
        blanks: [
          { options: ['World War II mobilization', 'the 1938 Munich Agreement', 'the Treaty of Versailles'], answer: 0 },
          { options: ['League of Nations', 'United Nations', 'Civilian Conservation Corps'], answer: 1 }
        ],
        explain: '**World War II mobilization** ended mass Depression unemployment (1.2% in 1944), and after 1945 the United States stepped into global leadership by helping found the **United Nations** and funding the Marshall Plan.'
      },
      {
        type: 'mc', skill: sWwDep,
        stem: 'Why were makeshift Depression-era shantytowns nicknamed **"Hoovervilles"** after the October 1929 crash?',
        choices: [
          'They were permanent apartment towers funded by President Hoover\'s New Deal.',
          'Homeless residents sarcastically named the scrap-wood camps after President Herbert Hoover, whom critics blamed for resisting direct federal aid to struggling families.',
          'Hoover constructed them as military barracks before World War I.',
          'They were built exclusively for wealthy stockbrokers after Black Tuesday.'
        ],
        answer: 1,
        hint: 'Connect the nickname to public frustration with President Hoover\'s early response after Black Tuesday.',
        coach: [
          'The New Deal was President Franklin D. Roosevelt\'s program starting in 1933, not Hoover\'s.',
          null,
          'Hoover took office in 1929, eleven years after WWI ended.',
          'Evicted working families, farmers, and unemployed city residents lived in Hoovervilles.'
        ],
        explain: 'Critics coined **"Hoovervilles"** out of frustration after **Black Tuesday (Oct. 29, 1929)**, blaming President Hoover for relying on voluntary charity rather than direct federal relief.'
      },
      {
        type: 'mc', skill: sWw2,
        stem: 'Which combination of traits best defines the **fascist** regimes that rose in Europe during the 1920s and 1930s?',
        choices: [
          'Multi-party democracy, free press, and strict judicial checks on executives',
          'Ultranationalism, one-party dictatorship, suppression of opposition and free speech, and glorification of military force',
          'Abolition of all national armies in favor of local town meetings',
          'Worker-owned cooperatives replacing all central state power'
        ],
        answer: 1,
        hint: 'Recall the core features shared by Mussolini\'s Italy and Hitler\'s Nazi Germany.',
        coach: [
          'Fascism violently dismantled multi-party elections and press freedoms.',
          null,
          'Fascism glorified military power and territorial conquest.',
          'Fascist regimes demanded total obedience to an all-powerful nationalist state.'
        ],
        explain: '**Fascism** combined extreme nationalism, single-party dictatorship, censorship and violence against critics, and military aggression.'
      }
    ],
    keyPoints: [
      'Submarine warfare and the Zimmermann Telegram pulled the U.S. into WWI in 1917, but the Senate rejected the Treaty of Versailles and League of Nations in 1919.',
      'Black Tuesday (Oct. 29, 1929), bank runs, Hoovervilles, and the Dust Bowl marked the Great Depression; New Deal programs (CCC, WPA, FDIC, Social Security) provided relief and lasting reform, while WWII mobilization ended unemployment.',
      'Fascism (ultranationalist one-party dictatorship in Italy and Germany) and failed appeasement at Munich led to WWII; Pearl Harbor (Dec. 7, 1941) brought the U.S. into the war, marked by Allied victories (Midway, D-Day) alongside Japanese American internment.',
      'After 1945, the U.S. embraced global leadership through the United Nations and Marshall Plan while passing the GI Bill at home.'
    ],
    quiz: [
      {
        type: 'mc', skill: sWw1, followUp: true,
        stimulus: 'Historical summary (1919): President Woodrow Wilson urged the Senate to ratify the Treaty of Versailles, warning that without a League of Nations, future disputes would spark another world war. Senator Henry Cabot Lodge and others objected to Article 10, which pledged League members to defend each other\'s territory against aggression.',
        prediction: 'Before reading the choices, predict what constitutional power Senators worried Article 10 would take away from Congress.',
        predictionHint: 'Under the U.S. Constitution, which branch has the sole power to declare war?',
        hint: 'Focus on Congress\'s constitutional authority over declaring war.',
        stem: 'Why did Senator Lodge and his allies oppose joining the League of Nations under Article 10?',
        choices: [
          'They wanted the United States to remain part of the Austro-Hungarian Empire.',
          'They feared Article 10 could commit the United States to foreign wars automatically, bypassing Congress\'s power to declare war.',
          'They opposed signing any trade agreements with Great Britain.',
          'They believed the League gave Germany too many votes in the U.S. Senate.'
        ],
        answer: 1,
        coach: ['The Austro-Hungarian Empire collapsed at the end of WWI.', null, 'The objection focused on military commitments in Article 10, not trade with Britain.', 'Germany was initially excluded from the League and never held U.S. Senate votes.'],
        explain: 'Opponents argued Article 10 undermined **Congress\'s constitutional war power** and risked entangling the United States in permanent European conflicts.'
      },
      {
        type: 'mc', skill: sWwDep, followUp: true,
        stimulus: TBL_WW_NEWDEAL,
        hint: 'Think about why panicky depositors rushed banks in 1930–1932 and which agency stopped that cycle.',
        stem: 'Which New Deal reform directly restored public trust in the banking system so families would stop withdrawing all their cash during panics?',
        choices: [
          'The Civilian Conservation Corps (CCC)',
          'The Zimmermann Telegram',
          'The GI Bill',
          'The Federal Deposit Insurance Corporation (FDIC)'
        ],
        answer: 3,
        coach: ['The CCC hired young men for conservation and park work.', 'The Zimmermann Telegram was a 1917 WWI diplomatic message.', 'The GI Bill was passed in 1944 for WWII veterans.', null],
        explain: 'By insuring deposits against bank collapse, the **FDIC** ended devastating **bank runs** and stabilized American savings.'
      },
      {
        type: 'mc', skill: sWw2, followUp: true,
        stimulus: 'Historical sequence (1938–1944): At the 1938 Munich Conference, Britain and France agreed to let Nazi Germany annex part of Czechoslovakia in exchange for Hitler\'s promise of peace. Six months later Germany seized the rest of Czechoslovakia and soon invaded Poland. After entering the war in 1941, the Allies turned the tide at Midway (1942) and Normandy on D-Day (June 6, 1944).',
        hint: 'Connect the failure of the 1938 Munich Agreement to the lesson leaders drew about appeasement.',
        stem: 'What strategic lesson did Allied leaders draw from the failure of the 1938 Munich Agreement?',
        choices: [
          'Signing neutrality laws prevented Germany from invading neighboring countries.',
          'Conceding territory to aggressive dictatorships encouraged further conquest rather than securing peace.',
          'Appeasement ended the Holocaust before 1940.',
          'Naval battles like Midway made amphibious landings like D-Day unnecessary.'
        ],
        answer: 1,
        coach: ['U.S. neutrality laws and Munich did not stop Axis invasions.', null, 'The Holocaust intensified after Germany invaded Poland and the Soviet Union.', 'Midway was the Pacific turning point, while D-Day opened the Western Front in Europe.'],
        explain: 'Because **appeasement** at Munich only emboldened Hitler to demand and seize more territory, postwar leaders rejected appeasement in favor of collective security.'
      },
      {
        type: 'mc', skill: sWw2,
        stimulus: 'Historical comparison (1942–1988): In Korematsu v. United States (1944), the Supreme Court upheld the wartime exclusion of Japanese Americans from the West Coast as a military necessity. In 1988, Congress passed the Civil Liberties Act, formally apologizing and paying reparations to surviving internees, stating the policy had been driven by racial prejudice, war hysteria, and failed leadership.',
        hint: 'Notice how the 1988 Act evaluated the 1942–1944 internment policy.',
        stem: 'What does comparing the 1944 ruling with the 1988 Civil Liberties Act show about constitutional rights during wartime?',
        choices: [
          'Executive Order 9066 applied equally to German, Italian, and Japanese Americans on the West Coast.',
          'The 1988 law expanded internment camps across the Midwest.',
          'Fear during wartime can lead officials and courts to approve civil-rights violations later recognized as unjust.',
          'The Supreme Court immediately apologized in 1944 and closed every camp.'
        ],
        answer: 2,
        coach: ['Mass exclusion and internment targeted Japanese Americans specifically.', 'The 1988 Act apologized and paid reparations for the injustice.', null, 'In 1944, the Court upheld the exclusion rather than closing the camps.'],
        explain: 'Wartime panic led to mass **internment** without trial under Executive Order 9066, which Congress later acknowledged in 1988 was an unconstitutional failure driven by prejudice and hysteria.'
      },
      {
        type: 'mc', skill: sWw1,
        stimulus: 'Historical summary (1916–1920): During World War I, wartime factories in northern cities faced acute labor shortages after European immigration slowed and young men enlisted. In response, over 500,000 African Americans moved from the rural South to cities like Chicago, Detroit, and New York in the first wave of the Great Migration.',
        hint: 'Identify both the "push/pull" economic trigger and the demographic result of the Great Migration.',
        stem: 'How did World War I accelerate the Great Migration inside the United States?',
        choices: [
          'Northern wartime factory openings drew hundreds of thousands of Black families away from Southern poverty and Jim Crow laws.',
          'Congress forced all Detroit auto workers to move to Southern farms in 1917.',
          'Southern sharecroppers were drafted exclusively to build the Panama Canal.',
          'The GI Bill paid for Black veterans to move to California in 1918.'
        ],
        answer: 0,
        coach: [null, 'Migration moved strongly *toward* northern industrial cities, not away from them.', 'The Panama Canal opened in 1914 before U.S. entry into WWI.', 'The GI Bill was enacted in 1944 during WWII.'],
        explain: 'Northern wartime labor shortages created factory opportunities (**pull factor**) that combined with Jim Crow oppression (**push factor**) to spark the **Great Migration**.'
      },
      {
        type: 'mc', skill: sWwDep,
        stimulus: FIG_WW_UNEMP,
        hint: 'Look carefully at the 1937 and 1940 data points before concluding what the graph does and does NOT support.',
        stem: 'A student writes: "The graph proves that New Deal programs eliminated Great Depression unemployment by 1937." Why is that claim inaccurate?',
        choices: [
          'Although unemployment dropped from 24.9% to 14.3% by 1937, it stayed near 14.6% in 1940 and fell to 1.2% only during WWII mobilization.',
          'Unemployment actually rose to 24.9% in 1940 because the FDIC closed all U.S. banks.',
          'Unemployment never rose above 3.2% during the entire 1930s.',
          'The graph shows unemployment rates in Great Britain rather than the United States.'
        ],
        answer: 0,
        coach: [null, 'Look at the 1940 value—it is 14.6%, not 24.9%, and FDIC stabilized banks.', '3.2% was the pre-crash 1929 rate before unemployment surged.', 'The title identifies U.S. annual unemployment rates from BLS estimates.'],
        explain: 'The graph shows major relief (24.9% down to 14.3%), not elimination: double-digit unemployment persisted through 1940 until **WWII war production** drove the rate to **1.2%**.'
      },
      {
        type: 'mc', skill: sWwDep,
        stem: 'What happened on **Black Tuesday (October 29, 1929)**, and how did it worsen conditions across the wider economy?',
        choices: [
          'Stock prices crashed in panic selling of over 16 million shares, wiping out wealth, triggering bank runs, and shrinking business investment and jobs.',
          'President Roosevelt signed the Social Security Act into law.',
          'The United States joined World War II after the bombing of Pearl Harbor.',
          'Federal deposit insurance immediately guaranteed every stock portfolio against losses.'
        ],
        answer: 0,
        hint: 'Connect the October 29, 1929 market panic to banks, loans, and employment.',
        coach: [
          null,
          'Social Security was enacted six years later in 1935.',
          'Pearl Harbor happened twelve years later on December 7, 1941.',
          'The FDIC was created in 1933 to insure bank *deposits*, not stock market investments.'
        ],
        explain: '**Black Tuesday** was the climactic crash of the 1929 stock market; combined with margin debt and bank panics, it helped launch the **Great Depression**.'
      },
      {
        type: 'mc', skill: sWw2,
        stem: 'Why did the rise of **fascist** dictatorships in Italy and Germany threaten peace across Europe during the 1930s?',
        choices: [
          'Fascist leaders pledged permanent disarmament and submitted all border disputes to the League of Nations.',
          'Fascist regimes glorified military conquest and aggressive expansion, seizing neighboring territories while Western democracies initially tried appeasement.',
          'Fascist governments outlawed factories and banned all international trade.',
          'Fascism required free elections every two years.'
        ],
        answer: 1,
        hint: 'Link fascist militarism and expansionism to events like the 1938 Munich crisis and 1939 invasion of Poland.',
        coach: [
          'Hitler and Mussolini withdrew from limits and rearmed rapidly.',
          null,
          'Fascist states heavily mobilized factories for rearmament.',
          'Fascist regimes abolished competitive elections and jailed opponents.'
        ],
        explain: 'Because **fascism** celebrated military strength and conquest, Italy invaded Ethiopia and Nazi Germany annexed Austria, Czechoslovakia, and Poland—igniting World War II.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sWw1,
        stimulus: 'Historical summary (1919): In Schenck v. United States, Charles Schenck was convicted under the Espionage Act of 1917 for mailing flyers urging young men to resist the WWI military draft. Justice Oliver Wendell Holmes Jr. wrote that speech creating a "clear and present danger" during wartime is not protected by the First Amendment.',
        hint: 'Ask what broad constitutional lesson *Schenck* shows about free speech during wartime.',
        stem: 'What principle did the Supreme Court establish in *Schenck v. United States* (1919)?',
        choices: [
          'The First Amendment applies only to state legislatures, not Congress.',
          'Draft resistance was protected as mandatory civic duty in 1917.',
          'Free speech can be limited by the government during wartime if it poses a "clear and present danger."',
          'All political flyers are immune from federal law during declared wars.'
        ],
        answer: 2,
        coach: ['The First Amendment directly limits Congress ("Congress shall make no law...").', 'The Court ruled against interfering with wartime recruitment.', null, 'The Court *upheld* Schenck\'s conviction rather than granting immunity.'],
        explain: 'In *Schenck* (1919), the Court ruled that civil liberties such as **free speech** are not absolute and may face tighter restrictions when wartime speech presents a *"clear and present danger."*'
      },
      {
        type: 'mc', skill: sWw1,
        stimulus: 'Practice historical comparison (invented summaries): In January 1917, a Kansas newspaper editorial warns that European empires are dragging American ships into someone else\'s war. By April 1917, the same editor argues that Germany\'s telegram offering Texas and Arizona to Mexico leaves the U.S. no choice but to fight.',
        hint: 'Identify the diplomatic event that shifted public opinion between January and April 1917.',
        stem: 'Which event directly drove the shift in the editor\'s position between January and April 1917?',
        choices: [
          'The 1929 stock market crash',
          'The Zimmermann Telegram',
          'The signing of the Marshall Plan',
          'The 1938 Munich Conference'
        ],
        answer: 1,
        coach: ['The stock market crash occurred in 1929.', null, 'The Marshall Plan began in 1948 after WWII.', 'The Munich Conference happened in 1938.'],
        explain: 'Germany\'s **Zimmermann Telegram**—proposing an alliance with Mexico to reclaim U.S. territory—convinced reluctant Americans that the war directly threatened the United States.'
      },
      {
        type: 'mc', skill: sWwDep,
        stimulus: 'Historical summary (1932–1936): During the 1930s, severe multi-year drought combined with decades of deep plowing stripped topsoil across Oklahoma, Kansas, and the Texas Panhandle, triggering massive black dust storms ("Dust Bowl") that buried crops and drove over 300,000 people toward California.',
        hint: 'Recognize that both natural drought AND human farming practices caused the Dust Bowl.',
        stem: 'What dual factors caused the 1930s Dust Bowl crisis on the Great Plains?',
        choices: [
          'The Social Security Act banning wheat planting in 1935',
          'WWII atomic testing across Kansas farms',
          'Heavy hurricanes flooding Oklahoma farms from the Gulf of Mexico',
          'Severe drought combined with over-plowing that removed native prairie grasses holding the soil'
        ],
        answer: 3,
        coach: ['Social Security created retirement and unemployment benefits, not crop bans.', 'Nuclear testing began in 1945.', 'The crisis was caused by extreme dryness and wind erosion, not coastal hurricanes.', null],
        explain: 'Removing deep-rooted prairie grass to plant wheat left topsoil exposed when prolonged **drought** hit, turning the Plains into the **Dust Bowl**.'
      },
      {
        type: 'mc', skill: sWwDep,
        stimulus: 'Historical summary (1935): Before the Social Security Act of 1935, elderly Americans who could no longer work often depended solely on family or local poorhouses, and laid-off factory workers received no public unemployment checks.',
        hint: 'Identify how the Social Security Act permanently altered the federal role in household economic security.',
        stem: 'How did the Social Security Act of 1935 change the relationship between the federal government and citizens?',
        choices: [
          'It guaranteed every citizen a lifetime government factory job.',
          'It created a lasting federal safety net providing old-age pensions, unemployment insurance, and aid for dependents.',
          'It replaced state income taxes with local property taxes.',
          'It eliminated all private banks across the country.'
        ],
        answer: 1,
        coach: ['Temporary jobs came from the WPA/CCC; Social Security created ongoing social insurance.', null, 'Tax structures did not abolish state taxes.', 'The FDIC strengthened private banking rather than abolishing banks.'],
        explain: 'Unlike temporary relief jobs, the **Social Security Act (1935)** built a permanent **social safety net** for retirees, disabled residents, and unemployed workers.'
      },
      {
        type: 'mc', skill: sWw2,
        stimulus: 'Historical summary (1944–1948): After World War II, the U.S. Servicemen\'s Readjustment Act (GI Bill, 1944) paid tuition and offered low-interest home loans to millions of returning veterans, while the Marshall Plan (1948) sent over $13 billion in economic aid to rebuild Western Europe.',
        hint: 'Compare the domestic goal of the GI Bill with the international goal of the Marshall Plan.',
        stem: 'What shared purpose connected the GI Bill at home and the Marshall Plan abroad?',
        choices: [
          'Both cut off all U.S. exports to European cities.',
          'Both funded military internment camps inside Western Europe.',
          'Both forced veterans and Europeans to return to 1920s isolationism.',
          'Both invested public funds to prevent a postwar economic collapse and stabilize democratic societies.'
        ],
        answer: 3,
        coach: ['The Marshall Plan boosted U.S.–European trade and reconstruction.', 'Neither law funded internment camps.', 'The Marshall Plan was a major international commitment, moving away from isolationism.', null],
        explain: 'After 1945, leaders worried about sliding back into depression or instability; the **GI Bill** expanded the U.S. middle class while the **Marshall Plan** rebuilt Western Europe\'s economies.'
      },
      {
        type: 'mc', skill: sWw2,
        stimulus: 'Historical summary (1945): After Germany\'s surrender in Europe, Japan continued fighting fiercely at Iwo Jima and Okinawa with heavy casualties on both sides. In August 1945, President Harry Truman authorized atomic bombs on Hiroshima and Nagasaki, leading to Japan\'s surrender while launching the nuclear age.',
        hint: 'Notice both the immediate military outcome and the long-term global consequence.',
        stem: 'What dual impact did the use of atomic weapons in August 1945 have?',
        choices: [
          'It brought a rapid end to World War II in the Pacific while opening a global nuclear arms race.',
          'It prevented the United Nations from ever holding a meeting.',
          'It convinced the Soviet Union to dissolve immediately in 1945.',
          'It reversed the Allied D-Day landings in France.'
        ],
        answer: 0,
        coach: [null, 'The UN Charter was signed in 1945 and the UN began operating immediately.', 'The Soviet Union tested its own atomic bomb in 1949, starting the Cold War arms race.', 'Germany surrendered in Europe three months earlier in May 1945.'],
        explain: 'Hiroshima and Nagasaki ended **World War II** without an Allied land invasion of Japan, while ushering in the Cold War **nuclear arms race**.'
      },
      {
        type: 'mc', skill: sWwDep,
        stimulus: '**Practice historical diary excerpt (invented, 1932):** *"Outside St. Louis, hundreds of laid-off rail workers nailed crate lumber and flattened tin cans into shacks along the riverbank, calling the muddy rows Hooverville."*',
        stem: 'What economic conditions of the early 1930s created settlements like the one described?',
        choices: [
          'Mass unemployment, home foreclosures, and bank failures following the 1929 crash before New Deal relief began',
          'Full wartime employment during World War II',
          'High factory bonuses after the passage of the GI Bill',
          'The completion of the Transcontinental Railroad in 1869'
        ],
        answer: 0,
        hint: 'Check the year (1932) and the residents ("laid-off rail workers").',
        coach: [
          null,
          'Wartime full employment arrived in the 1940s, dropping unemployment to 1.2%.',
          'The GI Bill passed in 1944.',
          'The Transcontinental Railroad finished over sixty years earlier.'
        ],
        explain: 'By 1932, the 1929 crash (**Black Tuesday**), bank collapses, and near-25% unemployment left evicted workers living in **Hoovervilles**.'
      },
      {
        type: 'mc', skill: sWw2,
        stem: 'How did a **fascist** state such as Nazi Germany differ from a democratic republic like the United States in the 1930s?',
        choices: [
          'Fascism concentrates unchecked power in a single nationalist dictator and bans rival parties and free speech, whereas a republic protects constitutional rights and elections.',
          'Fascism grants citizens the right to vote out leaders every four years.',
          'Democratic republics outlaw all independent newspapers.',
          'Fascist states depend on checks and balances among independent branches.'
        ],
        answer: 0,
        hint: 'Compare political freedoms, opposition parties, and limits on executive power.',
        coach: [
          null,
          'Fascist dictatorships abolish free competitive elections.',
          'The First Amendment protects free press in the U.S.; fascist states censor and control media.',
          'Fascist regimes destroy independent courts and legislative checks.'
        ],
        explain: '**Fascism** eliminates independent courts, opposition parties, and civil liberties under dictatorial one-party rule.'
      }
    ]
  });

  /* ======================================================================
     Lesson 7: The Cold War (20m)
     ====================================================================== */
  const sCwContainment = 'Explain containment, alliances, and proxy conflicts';
  const sCwNuclear = 'Analyze the nuclear arms race, Red Scare, and Cold War end';

  const FIG_COLD_WAR_TL = F.fig(
    F.numberLine({
      min: 1945, max: 1995, step: 5, labelEvery: 10, width: 520,
      label: 'Cold War timeline from 1947 to 1991',
      points: [
        { v: 1947, label: '1947 Truman Doc.', color: '#2563eb' },
        { v: 1949, label: '1949 NATO', color: '#15803d', below: true },
        { v: 1962, label: '1962 Missile Crisis', color: '#b91c1c' },
        { v: 1973, label: '1973 War Powers Act', color: '#ea580c', below: true },
        { v: 1989, label: '1989 Wall falls', color: '#7c3aed' },
        { v: 1991, label: '1991 USSR ends', color: '#1b2533', below: true }
      ]
    }),
    'Selected Cold War milestones (1947–1991): Truman Doctrine (1947), NATO formed (1949), Cuban Missile Crisis (1962), War Powers Act after Vietnam escalation (1973), fall of the Berlin Wall (1989), and dissolution of the Soviet Union (1991).'
  );

  const P_TRUMAN_DOCTRINE = `**Primary source excerpt · President Harry S. Truman, Address to Congress (March 12, 1947; public domain)**

> I believe that it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures. I believe that we must assist free peoples to work out their own destinies in their own way. I believe that our help should be primarily through economic and financial aid which is essential to economic stability and orderly political processes.`;

  L({
    id: 'ss-cold-war',
    guided: true,
    objectives: [
      'Explain containment, the Truman Doctrine, the Marshall Plan, and the rivalry between NATO and the Warsaw Pact',
      'Compare how containment shaped the Berlin Airlift, Korean War, and Vietnam War, including domestic debates and the War Powers Act',
      'Trace the nuclear arms race, Cuban Missile Crisis, Space Race, McCarthyism, and the end of the Cold War (1989–1991)'
    ],
    examples: {
      [sCwContainment]: 'Containment, alliances, and proxy wars',
      [sCwNuclear]: 'Nuclear crisis, homefront tension, and Soviet collapse'
    },
    body: `
      **Quick check** · Why is the post-1945 rivalry between the United States and the Soviet Union called a **"Cold War"** rather than a direct shooting war between the two superpowers?

      :::solution Check your answer
      **Because U.S. and Soviet troops never fought a direct full-scale war against each other.** Instead, they competed through nuclear deterrence, alliances, economic aid, space achievements, and regional proxy conflicts.
      :::

      Suppose you are reading a 1947 presidential speech asking Congress for $400 million in aid to Greece and Turkey, and a 1973 law limiting how long a President can commit U.S. troops abroad without congressional approval. How did early Cold War promises of **containment** eventually lead Congress to pass the **War Powers Act**? Keep that connection in mind.

      :::solution Check your hunch
      Early Cold War containment led presidents to commit forces to regional conflicts like Korea and Vietnam; after years of undeclared escalation in Vietnam, Congress passed the **War Powers Act (1973)** to reassert constitutional limits on unilateral troop deployments.
      :::

      If you watch the video, listen for how containment shaped both European aid programs and Asian proxy wars.

      {{video}}

      ## Containment, alliances, and proxy wars

      **Containment** was the post-World War II U.S. strategy aimed at preventing Soviet communism from spreading into additional countries without launching an all-out war against the USSR itself. Understanding containment connects European aid, military alliances, and Asian conflicts into one clear pattern.

      Why did U.S. leaders pair economic aid with military alliances after 1945? Because leaders believed poverty and devastation invited communist takeovers, while collective defense deterred Soviet expansion.

      ${P_TRUMAN_DOCTRINE}

      - **Iron Curtain & Marshall Plan (1947–1948):** Winston Churchill warned that an "Iron Curtain" divided Soviet-controlled Eastern Europe from Western Europe (a political/military boundary, not a single brick wall). The **Marshall Plan** invested billions in Western European recovery; when the USSR blockaded West Berlin (1948–1949), the **Berlin Airlift** supplied the city by air.
      - **NATO (1949) vs. Warsaw Pact (1955):** Rival military alliances committing members to mutual defense.
      - **Proxy wars in Asia:** Guided by the **domino theory** (the fear that if one nation turned communist, neighbors would follow), the U.S. fought in the **Korean War (1950–1953)** under a UN coalition and escalated the **Vietnam War (1960s–1973)**.

      ### The Vietnam War: guerrilla conflict and withdrawal

      In Vietnam, after the Gulf of Tonkin Resolution (1964) expanded presidential war-making, conventional U.S. forces faced the **Vietcong**—communist guerrilla fighters in South Vietnam allied with North Vietnam—who used **guerrilla warfare** (ambushes, hidden tunnels, and blending among civilians) and received weapons along the **Ho Chi Minh Trail**, a vital supply network winding through neighboring Laos and Cambodia. In **January 1968**, North Vietnamese and Vietcong forces launched the **Tet Offensive**, a surprise wave of coordinated attacks across South Vietnamese cities during the Lunar New Year. Although U.S. and South Vietnamese troops repelled the attacks militarily, dramatic television footage shattered official promises that victory was right around the corner—fueling massive **draft protests** on college campuses, motivating the **26th Amendment (1971)** lowering the voting age to 18, and pushing President Richard Nixon to adopt **Vietnamization** (gradually withdrawing U.S. troops while equipping South Vietnamese forces to take over). The **Paris Peace Accords (1973)** ended direct U.S. combat before Saigon fell in 1975, and Congress passed the **War Powers Act (1973)** to check future undeclared deployments.

      {{check:0}}

      {{check:1}}

      {{check:5}}

      ## Nuclear crisis, homefront tension, and Soviet collapse

      **Nuclear deterrence and MAD (Mutually Assured Destruction):** As both the United States and the Soviet Union built vast stockpiles of hydrogen bombs and intercontinental missiles, strategists recognized **Mutually Assured Destruction (MAD)**—the reality that if either superpower launched a nuclear first strike, enough surviving enemy missiles would retaliate to destroy *both* nations completely. Paradoxically, that balance of terror deterred direct U.S.–Soviet warfare while raising fears of accidental catastrophe. At home, fear of Soviet espionage sparked a **Second Red Scare** and **McCarthyism** (1950s), in which Senator Joseph McCarthy made sweeping, often unverified accusations of disloyalty that ruined careers before the Senate censured him.

      Why did the Cold War end relatively peacefully between 1989 and 1991? Because severe economic strain and Soviet leader Mikhail Gorbachev's reforms—**glasnost** (political openness) and **perestroika** (economic restructuring)—weakened Soviet control over Eastern Europe, leading to the fall of the **Berlin Wall (1989)** and the **dissolution of the Soviet Union (1991)**.

      ${FIG_COLD_WAR_TL}

      :::example Reading the 1962 Cuban Missile Crisis on the timeline
      In October 1962, U.S. reconnaissance planes photographed Soviet nuclear missile sites under construction in Cuba—just 90 miles from Florida. President John F. Kennedy imposed a naval quarantine rather than launching an invasion, and tense diplomacy led the USSR to remove the missiles while the U.S. pledged not to invade Cuba (and later removed missiles from Turkey).
      :::

      {{check:2}}

      {{check:3}}

      {{check:6}}

      ## Returning to our opening question

      Tracing the timeline from Truman's 1947 aid speech to the 1973 War Powers Act explains the full arc: containment began with economic aid and collective defense (**Truman Doctrine, Marshall Plan, NATO**), expanded into prolonged military intervention in Vietnam, and prompted Congress to pass the **War Powers Act** requiring the President to notify Congress within 48 hours of troop deployment and seek approval within 60 days.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sCwContainment, contextInLesson: true, stimulus: P_TRUMAN_DOCTRINE,
        stem: 'According to President Truman\'s 1947 address, what should be the primary method of U.S. support for nations resisting outside pressure?',
        choices: [
          'Immediate nuclear strikes against neighboring empires',
          'Annexing Greece and Turkey as U.S. states',
          'Economic and financial aid to support stability and self-determination',
          'Ending all U.S. trade with Europe'
        ],
        answer: 2,
        hint: 'Read the final sentence of Truman\'s excerpt carefully.',
        coach: [
          'Truman makes no mention of nuclear strikes.',
          'The excerpt emphasizes letting free peoples "work out their own destinies," not annexation.',
          null,
          'Truman called for increased aid and engagement, not cutting off trade.'
        ],
        explain: 'Truman argued that U.S. support should come **"primarily through economic and financial aid"** to preserve stability and democratic order.'
      },
      {
        type: 'drag', skill: sCwContainment,
        stem: 'Match each Cold War event or policy to its description.',
        items: [
          'Allied cargo planes supplied West Berlin for nearly a year during a Soviet land blockade',
          'A collective defense alliance formed by the U.S., Canada, and Western European nations in 1949',
          'A U.S. program providing billions in economic aid to rebuild Western Europe after WWII'
        ],
        targets: [
          { label: 'Marshall Plan', answer: [2] },
          { label: 'Berlin Airlift', answer: [0] },
          { label: 'NATO', answer: [1] }
        ],
        hint: 'Separate economic recovery (Marshall Plan), breaking the 1948 blockade (Berlin Airlift), and the 1949 military alliance (NATO).',
        explain: 'The **Marshall Plan** funded recovery, the **Berlin Airlift** supplied blockaded West Berlin, and **NATO** created a mutual-defense alliance.'
      },
      {
        type: 'mc', skill: sCwNuclear, contextInLesson: true, stimulus: FIG_COLD_WAR_TL,
        stem: 'Using the Cold War timeline, which sequence shows the events in correct chronological order from earliest to latest?',
        choices: [
          'Berlin Wall falls → Cuban Missile Crisis → NATO formed',
          'Cuban Missile Crisis → Truman Doctrine → USSR ends',
          'Truman Doctrine → Cuban Missile Crisis → Berlin Wall falls → USSR ends',
          'USSR ends → War Powers Act → NATO formed'
        ],
        answer: 2,
        hint: 'Read the dates along the timeline from left (1945) to right (1995).',
        coach: [
          'The Berlin Wall fell in 1989, decades *after* NATO formed (1949) and the Cuban Missile Crisis (1962).',
          'The Truman Doctrine (1947) came 15 years *before* the Cuban Missile Crisis (1962).',
          null,
          'The USSR dissolved at the very end of the timeline in 1991.'
        ],
        explain: 'From left to right on the timeline: **Truman Doctrine (1947)** → **Cuban Missile Crisis (1962)** → **Berlin Wall falls (1989)** → **USSR ends (1991)**.'
      },
      {
        type: 'dropdown', skill: sCwNuclear,
        stem: 'During the 1950s, [[0]] used unverified accusations of communist subversion that damaged civil liberties at home. In the late 1980s, Soviet leader Mikhail Gorbachev introduced [[1]] (political openness) shortly before Eastern European communist regimes collapsed.',
        blanks: [
          { options: ['McCarthyism', 'the Marshall Plan', 'the GI Bill'], answer: 0 },
          { options: ['domino theory', 'glasnost', 'containment'], answer: 1 }
        ],
        hint: 'Match the 1950s domestic Red Scare senator and Gorbachev\'s policy of openness.',
        explain: '**McCarthyism** refers to Senator Joseph McCarthy\'s 1950s loyalty investigations, and **glasnost** ("openness") was Gorbachev\'s political reform.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stem: 'Why did Congress pass the War Powers Act in 1973 near the end of U.S. involvement in Vietnam?',
        choices: [
          'To limit how long a President can deploy U.S. troops without congressional authorization',
          'To give the President unlimited authority to declare war without Congress',
          'To require the Supreme Court to command military operations',
          'To abolish the Department of Defense'
        ],
        answer: 0,
        hint: 'Think about the constitutional balance between Congress (Article I) and the President (Article II) after years of undeclared war.',
        coach: [
          null,
          'The law *restricted* rather than expanded unilateral presidential war-making.',
          'The Supreme Court has no military command role.',
          'The Department of Defense remained intact.'
        ],
        explain: 'The **War Powers Act (1973)** requires the President to notify Congress within 48 hours of sending troops into hostilities and withdraw them after 60 days unless Congress approves.'
      },
      {
        type: 'drag', skill: sCwContainment,
        stem: 'Match each **Vietnam War** term or turning point to its description.',
        items: [
          'Supply network through Laos and Cambodia carrying weapons from North Vietnam to fighters in the South',
          'Surprise January 1968 attacks across South Vietnamese cities that turned U.S. public opinion against the war',
          'Nixon\'s policy of gradually withdrawing U.S. troops while training South Vietnamese forces to take over combat',
          'Communist guerrilla forces inside South Vietnam fighting U.S. and South Vietnamese troops'
        ],
        targets: [
          { label: 'Vietcong', answer: [3] },
          { label: 'Ho Chi Minh Trail', answer: [0] },
          { label: 'Tet Offensive (1968)', answer: [1] },
          { label: 'Vietnamization', answer: [2] }
        ],
        hint: 'Match the Southern guerrilla force, the cross-border supply trail, the 1968 turning-point offensive, and the U.S. troop-withdrawal strategy.',
        explain: 'The **Vietcong** waged **guerrilla warfare** supplied via the **Ho Chi Minh Trail**; the **1968 Tet Offensive** eroded U.S. public support; and **Vietnamization** shifted combat back to South Vietnam ahead of the **1973 Paris Peace Accords**.'
      },
      {
        type: 'mc', skill: sCwNuclear,
        stem: 'What did Cold War strategists mean by **MAD (Mutually Assured Destruction)**?',
        choices: [
          'A disarmament treaty that destroyed every nuclear warhead in 1955',
          'The nuclear standoff in which any first strike by one superpower would trigger massive retaliation destroying both sides',
          'A Marshall Plan loan program for rebuilding West German factories',
          'A U.S. naval blockade around West Berlin'
        ],
        answer: 1,
        hint: 'Look closely at the word "Mutually"—both attacker and defender face annihilation.',
        coach: [
          'Both superpowers kept thousands of warheads throughout the Cold War.',
          null,
          'Economic recovery aid was the Marshall Plan.',
          'West Berlin was landlocked; the 1948 crisis was the Berlin Blockade and Airlift.'
        ],
        explain: 'Under **Mutually Assured Destruction (MAD)**, both superpowers held second-strike nuclear arsenals so neither could launch nuclear war without guaranteeing its own destruction.'
      }
    ],
    keyPoints: [
      'Containment sought to stop communism\'s spread through economic recovery (Marshall Plan), alliances (NATO), and proxy conflicts (Korea, Vietnam).',
      'In Vietnam, Vietcong guerrilla warfare along the Ho Chi Minh Trail and the 1968 Tet Offensive fueled draft protests, leading to Vietnamization, the 1973 Paris Peace Accords, and the War Powers Act.',
      'The "Iron Curtain" described the political division between Soviet-controlled Eastern Europe and Western Europe.',
      'Mutually Assured Destruction (MAD) and the Cuban Missile Crisis (1962) shaped the nuclear arms race before Gorbachev\'s reforms (glasnost and perestroika) preceded the fall of the Berlin Wall (1989) and Soviet breakup (1991).'
    ],
    quiz: [
      {
        type: 'mc', skill: sCwContainment, followUp: true,
        stimulus: '**Historical context:** In March 1946, former British Prime Minister Winston Churchill declared that "an iron curtain has descended across the Continent" of Europe, stretching from the Baltic to the Adriatic Sea.',
        prediction: 'Before checking the choices, was Churchill describing a literal physical barrier built in 1946 across the entire continent?',
        predictionHint: 'Notice whether Churchill spoke in 1946—fifteen years *before* the Berlin Wall was built in 1961.',
        stem: 'What did Churchill\'s phrase "iron curtain" symbolize in 1946?',
        choices: [
          'A literal steel fence stretching across every European nation',
          'The border between North and South Korea',
          'A British tariff wall blocking U.S. farm exports',
          'The political and ideological division between Soviet-dominated Eastern Europe and democratic Western Europe'
        ],
        answer: 3,
        hint: 'Keep the 1946 date and European geography in mind.',
        coach: [
          'The Berlin Wall was built only around West Berlin in 1961; the "iron curtain" was a metaphor for ideological division.',
          'Churchill specifically referred to the European Continent.',
          'Churchill was warning about Soviet political control, not agricultural tariffs.',
          null
        ],
        explain: 'The **"iron curtain"** symbolized the sharp political and military division separating Soviet-controlled Eastern Europe from Western Europe.'
      },
      {
        type: 'mc', skill: sCwNuclear, followUp: true,
        stimulus: '**Historical context:** In October 1957, the Soviet Union launched *Sputnik*, the first artificial Earth satellite. In response, the U.S. created NASA (1958) and funded major science and engineering education programs.',
        stem: 'How did the launch of Sputnik affect U.S. domestic and Cold War policy?',
        choices: [
          'It ended all Cold War competition between the U.S. and USSR.',
          'It accelerated the Space Race and triggered federal investment in science, engineering, and education.',
          'It convinced the U.S. to disband NATO.',
          'It eliminated nuclear weapons from Europe.'
        ],
        answer: 1,
        hint: 'Notice both NASA and the education funding mentioned in the context.',
        coach: [
          'Sputnik *intensified* technological rivalry rather than ending the Cold War.',
          null,
          'NATO remained central to U.S. defense policy.',
          'Nuclear arsenals continued growing after 1957.'
        ],
        explain: '*Sputnik* sparked the **Space Race** and led Congress to create **NASA** and expand federal science and math education.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stem: 'Which Cold War theory argued that if South Vietnam fell to communism, neighboring countries across Southeast Asia would soon follow?',
        choices: ['Social contract theory', 'Popular sovereignty', 'Comparative advantage', 'Domino theory'],
        answer: 3,
        hint: 'Picture a row of tiles tipping one another over.',
        coach: [
          'Social contract theory is an Enlightenment concept about government legitimacy.',
          'Popular sovereignty means citizens hold supreme political power.',
          'Comparative advantage is an economics principle about trade.',
          null
        ],
        explain: 'The **domino theory** held that one nation becoming communist would topple neighboring countries like falling dominoes.'
      },
      {
        type: 'fill', skill: sCwNuclear,
        stem: 'In what year did the Berlin Wall fall, signaling the collapse of communist rule in Eastern Europe?',
        answer: [1989],
        hint: 'It occurred two years before the Soviet Union dissolved in 1991.',
        explain: 'The **Berlin Wall fell in 1989**, followed two years later by the dissolution of the USSR in 1991.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stimulus: '**Practice historical comparison (invented summary):** In 1964, Congress passed the Gulf of Tonkin Resolution authorizing broad military action in Vietnam. In 1973, Congress passed the War Powers Act over President Nixon\'s veto.',
        stem: 'What shift in Congress\'s stance toward presidential war-making do these two laws show?',
        choices: [
          'Congress surrendered its power to declare war permanently in 1973.',
          'Congress moved from granting broad discretion to the President in 1964 to reasserting constitutional limits in 1973.',
          'Congress banned all U.S. alliances in Europe.',
          'Both laws gave the Supreme Court authority to deploy troops.'
        ],
        answer: 1,
        hint: 'Compare the blank check of 1964 with overriding a presidential veto to restrict deployments in 1973.',
        coach: [
          'The 1973 law *reclaimed* congressional authority rather than surrendering it.',
          null,
          'Neither law concerned European alliances.',
          'Courts do not deploy troops.'
        ],
        explain: 'After giving broad latitude in 1964, Congress passed the **1973 War Powers Act** to curb prolonged undeclared wars.'
      },
      {
        type: 'mc', skill: sCwNuclear,
        stem: 'How did the Cuban Missile Crisis (1962) end?',
        choices: [
          'U.S. forces invaded Moscow.',
          'Cuba joined the Warsaw Pact and kept nuclear missiles permanently.',
          'The Soviet Union removed missiles from Cuba after a U.S. naval quarantine and diplomatic negotiations.',
          'The United Nations abolished both NATO and the Warsaw Pact.'
        ],
        answer: 2,
        hint: 'Recall President Kennedy\'s choice between an immediate invasion and a naval blockade ("quarantine") plus diplomacy.',
        coach: [
          'No U.S. invasion of the Soviet Union ever occurred.',
          'The crisis ended specifically because the Soviet missiles were withdrawn from Cuba.',
          null,
          'Both NATO and the Warsaw Pact continued operating for decades.'
        ],
        explain: 'President Kennedy\'s **naval quarantine** and back-channel diplomacy led the USSR to **withdraw missiles from Cuba** while avoiding nuclear war.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stem: 'Why did the **1968 Tet Offensive** mark a major political turning point in the United States even though U.S. and South Vietnamese forces repelled the attacks?',
        choices: [
          'It immediately forced the Soviet Union to dissolve in 1968.',
          'Seeing coordinated Vietcong attacks inside Saigon and major cities convinced many Americans that official claims of an easy, imminent victory were misleading.',
          'It ended the military draft inside the United States the next day.',
          'It persuaded China to join NATO.'
        ],
        answer: 1,
        hint: 'Contrast military outcome in Vietnam with the political effect on U.S. viewers watching TV at home.',
        coach: [
          'The USSR dissolved in 1991, over twenty years later.',
          null,
          'Draft protests intensified after Tet, and the draft ended later in 1973 alongside the Paris Peace Accords.',
          'China was not part of NATO.'
        ],
        explain: 'Televised fighting across South Vietnam during the **Tet Offensive** opened a credibility gap at home, surging antiwar and **draft protests** and leading to **Vietnamization**.'
      },
      {
        type: 'mc', skill: sCwNuclear,
        stem: 'How did **Mutually Assured Destruction (MAD)** influence U.S. and Soviet military behavior during crises such as the 1962 Cuban Missile Crisis?',
        choices: [
          'It encouraged both superpowers to launch immediate nuclear attacks whenever border talks stalled.',
          'Fear of certain mutual annihilation gave both leaders strong incentives to avoid direct nuclear war and pursue diplomatic back-channels.',
          'It forced both sides to abandon conventional alliances like NATO and the Warsaw Pact.',
          'It prevented either nation from launching satellites into orbit.'
        ],
        answer: 1,
        hint: 'Ask how knowing *both* countries would be destroyed affected brinkmanship.',
        coach: [
          'Mutual destruction deterred leaders from firing nuclear weapons.',
          null,
          'NATO and the Warsaw Pact remained active throughout the Cold War.',
          'The Space Race accelerated alongside nuclear deterrence.'
        ],
        explain: 'Because **MAD** guaranteed catastrophic retaliation against any nuclear first strike, both superpowers carefully avoided direct nuclear exchange during Cold War crises.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCwContainment,
        stem: 'What was the main purpose of the Marshall Plan (1948)?',
        choices: [
          'To rebuild Western European economies so democratic governments could resist communist instability',
          'To divide Berlin into four zones',
          'To create the Space Race',
          'To send U.S. troops into Korea'
        ],
        answer: 0,
        hint: 'Think about how economic recovery connected to containment in post-WWII Europe.',
        coach: [
          null,
          'Allied agreements at Potsdam and Yalta divided Germany and Berlin in 1945.',
          'The Space Race began after Sputnik in 1957.',
          'The Korean War began in 1950.'
        ],
        explain: 'The **Marshall Plan** provided massive economic aid to rebuild Western Europe and stabilize democratic governments.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stem: 'How did the U.S. and its allies respond when the Soviet Union blocked all road, rail, and canal access to West Berlin in 1948?',
        choices: [
          'They launched the Berlin Airlift, flying food and fuel into West Berlin for nearly a year.',
          'They surrendered West Berlin to Soviet control.',
          'They built the Berlin Wall.',
          'They dissolved NATO.'
        ],
        answer: 0,
        hint: 'If land and water routes were blocked, which route remained open?',
        coach: [
          null,
          'The Allies refused to abandon West Berlin.',
          'East Germany and the USSR built the Berlin Wall in 1961.',
          'NATO was founded in 1949 during the crisis, not dissolved.'
        ],
        explain: 'During the **Berlin Airlift (1948–1949)**, Allied planes delivered essential supplies by air until the Soviets lifted the blockade.'
      },
      {
        type: 'mc', skill: sCwNuclear,
        stem: 'Which term describes Senator Joseph McCarthy\'s 1950s campaign of accusing government workers and citizens of communist sympathies, often without solid evidence?',
        choices: ['Isolationism', 'Perestroika', 'McCarthyism', 'Containment'],
        answer: 2,
        hint: 'The term is named directly after the Wisconsin Senator.',
        coach: [
          'Isolationism means avoiding foreign entanglements.',
          'Perestroika was a 1980s Soviet economic reform.',
          null,
          'Containment was foreign policy abroad, not domestic loyalty hearings.'
        ],
        explain: '**McCarthyism** refers to reckless 1950s accusations of disloyalty during the Second Red Scare.'
      },
      {
        type: 'mc', skill: sCwNuclear,
        stem: 'Which event marked the official end of the Cold War in December 1991?',
        choices: [
          'The signing of the Treaty of Versailles',
          'The dissolution of the Soviet Union into 15 independent republics',
          'The Gulf of Tonkin incident',
          'The creation of the Warsaw Pact'
        ],
        answer: 1,
        hint: 'Look at the final event on the Cold War timeline (1991).',
        coach: [
          'The Treaty of Versailles ended World War I in 1919.',
          null,
          'The Gulf of Tonkin incident occurred in 1964 during the Vietnam War.',
          'The Warsaw Pact was formed in 1955 near the start of the Cold War.'
        ],
        explain: 'The Cold War ended when the **Soviet Union dissolved in December 1991**.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stem: 'What happened after the United States signed the **Paris Peace Accords** in January **1973**?',
        choices: [
          'U.S. combat troops completed their withdrawal from Vietnam under Vietnamization, though fighting later resumed and Saigon fell in 1975.',
          'North and South Vietnam immediately joined the Marshall Plan.',
          'The Soviet Union pulled all troops out of Eastern Europe in 1973.',
          'Congress passed the Gulf of Tonkin Resolution for the first time.'
        ],
        answer: 0,
        hint: 'Separate the 1973 U.S. combat withdrawal from the final 1975 outcome in Vietnam.',
        coach: [
          null,
          'The Marshall Plan was a 1948 Western European recovery program.',
          'Eastern Europe remained under Soviet control until 1989.',
          'The Gulf of Tonkin Resolution passed nine years earlier in 1964.'
        ],
        explain: 'The **1973 Paris Peace Accords** ended direct U.S. military involvement following **Vietnamization**; two years later, North Vietnamese forces captured Saigon in 1975.'
      },
      {
        type: 'mc', skill: sCwContainment,
        stem: 'Why was **guerrilla warfare** used by the Vietcong so difficult for conventional U.S. forces to defeat in Vietnam?',
        choices: [
          'The Vietcong fought exclusively in large, open tank battles across flat deserts.',
          'Small mobile units used jungle cover, hidden tunnels, ambushes, and cross-border supplies from the Ho Chi Minh Trail to wear down conventional troops.',
          'U.S. forces refused to use helicopters or aircraft in Vietnam.',
          'The Vietcong relied solely on nuclear submarines.'
        ],
        answer: 1,
        hint: 'Contrast small-unit ambush and jungle concealment against heavy conventional firepower.',
        coach: [
          'Conventional tank battles characterize open terrain, not dense jungle guerrilla tactics.',
          null,
          'U.S. forces relied heavily on helicopters and air power.',
          'The Vietcong fought as ground guerrillas supplied overland via the Ho Chi Minh Trail.'
        ],
        explain: 'By using **ambushes, tunnels, local terrain, and Ho Chi Minh Trail supply lines**, Vietcong guerrillas avoided decisive open battles and turned the conflict into a prolonged war of attrition.'
      }
    ]
  });

  /* ======================================================================
     Lesson 8: The Civil Rights Movement (20m)
     ====================================================================== */
  const sCrTactics = 'Analyze nonviolent civil disobedience and grassroots organizing';
  const sCrLaws = 'Distinguish key Civil Rights laws and amendments';

  const civilRightsTable = `**Reference table: Major Civil Rights Milestones (1954–1968)**

| Milestone & year | What it outlawed or changed |
|---|---|
| ***Brown v. Board of Education* (1954)** | Declared racial segregation in public schools unconstitutional (14th Amendment) |
| **Civil Rights Act of 1964** | Banned segregation in public accommodations (hotels, restaurants) and discrimination in employment |
| **24th Amendment (1964)** | Banned poll taxes in federal elections |
| **Voting Rights Act of 1965** | Outlawed literacy tests and authorized federal oversight of voter registration |
| **Fair Housing Act (Civil Rights Act of 1968)** | Prohibited racial and religious discrimination in the sale or rental of housing |`;

  const P_KING_BIRMINGHAM = `**Primary source excerpt · Dr. Martin Luther King Jr., "Letter from Birmingham Jail" (April 16, 1963; public domain / historical address context)**

> Injustice anywhere is a threat to justice everywhere. We are caught in an inescapable network of mutuality, tied in a single garment of destiny... Anyone who lives inside the United States can never be considered an outsider anywhere within its bounds.`;

  L({
    id: 'ss-civil-rights',
    guided: true,
    objectives: [
      'Explain how nonviolent civil disobedience—boycotts, sit-ins, Freedom Rides, and marches—challenged Jim Crow segregation',
      'Distinguish among the Civil Rights Act of 1964, the 24th Amendment, the Voting Rights Act of 1965, and the Fair Housing Act of 1968',
      'Connect the Black Civil Rights Movement to broader struggles for women\'s, Hispanic, and disability equality'
    ],
    examples: {
      [sCrTactics]: 'Nonviolent protest and grassroots organizing',
      [sCrLaws]: 'Federal laws and amendments that reshaped rights'
    },
    body: `
      **Quick check** · True or false: When the **Fifteenth Amendment** was ratified in 1870, Black citizens across the South were immediately able to vote freely without barriers.

      :::solution Check your answer
      **False.** Although the 15th Amendment prohibited explicit racial voting bans, Jim Crow states used **poll taxes, biased literacy tests, and violence** for nearly a century until the 24th Amendment (1964) and Voting Rights Act (1965).
      :::

      Suppose a GED question describes a restaurant refusing service to Black travelers in 1963, and a county registrar giving an impossible literacy test in 1964. Which exact federal law stopped the restaurant discrimination, and which stopped the literacy test? Keep those two laws distinct as we study the Civil Rights Movement.

      :::solution Check your hunch
      The **Civil Rights Act of 1964** outlawed discrimination in **public accommodations and employment**, while the **Voting Rights Act of 1965** outlawed **literacy tests** and protected voter registration.
      :::

      If you watch the video, listen for why civil rights organizers chose **nonviolent direct action** to win public and legislative support.

      {{video}}

      ## Nonviolent protest and grassroots organizing

      **Nonviolent civil disobedience** is the deliberate, peaceful refusal to obey unjust laws while accepting legal consequences in order to expose unfairness to the public conscience. Rather than waiting passively for slow court battles alone, ordinary citizens organized boycotts, sit-ins, and marches to force change.

      Why did organizers pair economic pressure with peaceful discipline even when met with arrests or violence? Because boycotts hurt segregated businesses financially, and televised peaceful resistance contrasted sharply with official brutality, building nationwide support for federal action.

      ${P_KING_BIRMINGHAM}

      - **Montgomery Bus Boycott (1955–1956):** Sparked when **Rosa Parks** refused to give up her seat; led by local organizers including **Martin Luther King Jr.** Black residents walked and carpooled for 381 days until the Supreme Court ruled bus segregation unconstitutional.
      - **Little Rock Nine (1957):** When nine Black students enrolled at all-white Central High School in Little Rock, Arkansas under *Brown*, Governor Orval Faubus deployed the Arkansas National Guard to block them. President Dwight D. Eisenhower responded by placing the Guard under federal command and sending the **101st Airborne Division** to escort the students safely inside—showing that federal power would enforce court-ordered desegregation.
      - **Sit-ins & Freedom Rides (1960–1961):** College students sat peacefully at segregated lunch counters (SNCC), while **Freedom Riders** (CORE) rode interstate buses to test federal integration orders despite mob attacks.
      - **March on Washington (1963) & Selma (1965):** Mass peaceful demonstrations spotlighted jobs, freedom, and voting rights, directly pressuring Congress and the President to act.

      {{check:0}}

      {{check:1}}

      {{check:5}}

      ## Federal laws and amendments that reshaped rights

      **Civil rights legislation** turns constitutional ideals into enforceable federal rules with penalties and oversight. A classic GED test trap swaps the **Civil Rights Act of 1964**, the **Voting Rights Act of 1965**, and the **Fair Housing Act of 1968**—so tie each law to the exact barrier it broke.

      Why did Congress need *three* separate laws in four years? Because each tackled a distinct area of daily life: workplaces and public businesses (1964), the ballot box (1965), and housing (1968).

      ${civilRightsTable}

      :::example Matching a real scenario to the exact law
      Suppose an employer refuses to hire qualified applicants because of their religion or race. Which law from the table applies? **The Civil Rights Act of 1964** (Title VII), because it specifically covers **employment** and public accommodations—not the 1965 Voting Rights Act.
      :::

      The Civil Rights Movement also inspired parallel struggles, including **Cesar Chavez** and **Dolores Huerta** leading United Farm Workers grape boycotts for labor rights, **Title IX (1972)** barring sex discrimination in federally funded schools, and the **Americans with Disabilities Act (1990)** requiring accessible public spaces.

      ### Lyndon B. Johnson's Great Society

      Alongside passing landmark civil rights legislation, President **Lyndon B. Johnson** launched the **Great Society (1964–1966)**—an ambitious set of federal programs declaring a **"War on Poverty"** and expanding education and health access. Key programs included **Medicare** (health insurance for adults age 65 and older), **Medicaid** (health coverage for low-income families), **Head Start** (early childhood preschool for disadvantaged children), and the Elementary and Secondary Education Act funding public schools. While supporters credited Great Society programs with slashing elderly poverty and widening healthcare access, critics argued the programs expanded federal bureaucracy and strained the budget alongside Vietnam War spending.

      {{check:2}}

      {{check:3}}

      {{check:6}}

      ## Returning to our opening question

      Returning to the opening pair: a segregated restaurant violating public-accommodations access falls under the **Civil Rights Act of 1964**, whereas a county registrar using discriminatory literacy tests falls under the **Voting Rights Act of 1965**.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sCrTactics, contextInLesson: true, stimulus: P_KING_BIRMINGHAM,
        stem: 'In Dr. King\'s "Letter from Birmingham Jail," why does he reject the claim that civil rights activists from other towns are "outsiders"?',
        choices: [
          'Because nonviolent protests are legal only outside a person\'s home state',
          'Because state laws always override the U.S. Constitution',
          'Because local officials invited federal troops to run city buses',
          'Because every American community is interconnected and injustice in one place threatens justice across the whole country'
        ],
        answer: 3,
        hint: 'Focus on "inescapable network of mutuality" and "never be considered an outsider."',
        coach: [
          'Peaceful assembly is protected in every state.',
          'Dr. King appealed to constitutional and moral justice above local segregation ordinances.',
          'City officials in Birmingham arrested demonstrators rather than inviting federal troops.',
          null
        ],
        explain: 'King argued that Americans share an **"inescapable network of mutuality,"** making racial injustice anywhere a national concern for all citizens.'
      },
      {
        type: 'drag', skill: sCrTactics,
        stem: 'Match each Civil Rights protest tactic to its target and outcome.',
        items: [
          'Black residents walked and carpooled for over a year, hurting transit revenue until bus segregation fell',
          'Integrated groups rode interstate buses through the South to test federal desegregation rulings',
          'Students occupied segregated lunch counters peacefully to challenge store policies'
        ],
        targets: [
          { label: 'Montgomery Bus Boycott', answer: [0] },
          { label: 'Sit-ins', answer: [2] },
          { label: 'Freedom Rides', answer: [1] }
        ],
        hint: 'Match transit boycott (Montgomery), lunch counters (sit-ins), and interstate buses (Freedom Rides).',
        explain: 'The **Montgomery Bus Boycott** targeted city buses; **sit-ins** challenged lunch counters; **Freedom Rides** tested interstate bus desegregation.'
      },
      {
        type: 'mc', skill: sCrLaws, contextInLesson: true, stimulus: civilRightsTable,
        stem: 'Which federal law specifically outlawed discriminatory literacy tests and sent federal registrars to protect Black citizens\' access to the ballot?',
        choices: [
          'Brown v. Board of Education (1954)',
          'Voting Rights Act of 1965',
          'Civil Rights Act of 1964',
          'Fair Housing Act of 1968'
        ],
        answer: 1,
        hint: 'Check the table row focused specifically on literacy tests and voter registration.',
        coach: [
          '*Brown* desegregated public schools.',
          null,
          'The 1964 Act targeted public accommodations and employment discrimination.',
          'The 1968 Act targeted housing discrimination.'
        ],
        explain: 'The **Voting Rights Act of 1965** outlawed literacy tests and established federal oversight of voter registration.'
      },
      {
        type: 'dropdown', skill: sCrLaws,
        stem: 'A hotel owner who refuses rooms based on race violates the [[0]]. Meanwhile, a landlord who refuses to rent an apartment because of a family\'s religion or race violates the [[1]].',
        blanks: [
          { options: ['24th Amendment', 'Civil Rights Act of 1964', 'Voting Rights Act of 1965'], answer: 1 },
          { options: ['Fair Housing Act of 1968', '13th Amendment', '19th Amendment'], answer: 0 }
        ],
        hint: 'Match public lodging/businesses (1964) and renting/selling homes (1968).',
        explain: 'Hotels fall under public accommodations in the **Civil Rights Act of 1964**; renting homes falls under the **Fair Housing Act of 1968**.'
      },
      {
        type: 'mc', skill: sCrLaws,
        stimulus: '**Practice data comparison (invented from typical 1960s registration patterns):** In a Southern state, 7% of eligible Black adults were registered to vote in 1964. By 1968, Black voter registration in that state reached 59%.',
        stem: 'Which pair of 1964–1965 federal actions best explains this sharp rise in registration?',
        choices: [
          'The Fair Housing Act and the Marshall Plan',
          'The Sherman Antitrust Act and the 18th Amendment',
          'The 19th Amendment and the GI Bill',
          'The 24th Amendment banning federal poll taxes and the Voting Rights Act of 1965 banning literacy tests'
        ],
        answer: 3,
        hint: 'Look for the two federal changes between 1964 and 1965 that directly removed poll taxes and literacy tests.',
        coach: [
          'Fair Housing (1968) addressed homes, and the Marshall Plan rebuilt Europe.',
          'Those earlier laws targeted monopolies and Prohibition.',
          'The 19th Amendment (1920) and GI Bill (1944) came decades earlier.',
          null
        ],
        explain: 'Eliminating poll taxes (**24th Amendment, 1964**) and banning literacy tests with federal registrars (**Voting Rights Act, 1965**) caused Black voter registration to surge.'
      },
      {
        type: 'mc', skill: sCrTactics,
        stem: 'Why did President Dwight D. Eisenhower deploy federal troops of the **101st Airborne Division** to Little Rock, Arkansas in **1957**?',
        choices: [
          'To stop the Montgomery Bus Boycott in Alabama',
          'To enforce federal court desegregation orders and protect the Little Rock Nine after Arkansas Governor Orval Faubus used state National Guard troops to block them from Central High School',
          'To enforce literacy tests at Little Rock polling places',
          'To close all public high schools permanently across Arkansas'
        ],
        answer: 1,
        hint: 'Recall the constitutional clash between Governor Faubus and the federal *Brown* ruling in 1957.',
        coach: [
          'Montgomery was in Alabama in 1955–1956, not Little Rock in 1957.',
          null,
          'Federal troops acted to protect students\' constitutional access, not block voters.',
          'Eisenhower sent troops specifically so the nine Black students could attend Central High School safely.'
        ],
        explain: 'When Governor Faubus tried to block integration with state forces, Eisenhower federalized the Guard and sent the **101st Airborne** to uphold the **Supremacy Clause** and *Brown v. Board* for the **Little Rock Nine**.'
      },
      {
        type: 'drag', skill: sCrLaws,
        stem: 'Match each **Great Society** program launched under President Lyndon B. Johnson to its target group or goal.',
        items: [
          'Federal health insurance for older Americans age 65 and over',
          'Early childhood preschool, nutrition, and health readiness for children in low-income families',
          'Joint federal-state health coverage for low-income individuals and families'
        ],
        targets: [
          { label: 'Medicare', answer: [0] },
          { label: 'Medicaid', answer: [2] },
          { label: 'Head Start', answer: [1] }
        ],
        hint: 'Remember: Medicare = care for seniors (65+); Medicaid = aid for low-income households; Head Start = early preschool start.',
        explain: '**Medicare** covers seniors 65+, **Medicaid** covers low-income residents, and **Head Start** funds early preschool readiness under Johnson\'s **Great Society**.'
      }
    ],
    keyPoints: [
      'Nonviolent direct action—boycotts, sit-ins, Freedom Rides, and marches—paired moral pressure with economic and legal challenges to Jim Crow, while federal enforcement protected the Little Rock Nine (1957).',
      'Civil Rights Act of 1964: banned segregation in public accommodations and discrimination in employment.',
      '24th Amendment (1964) & Voting Rights Act of 1965: ended poll taxes and literacy tests, enforcing the 15th Amendment.',
      'Fair Housing Act of 1968 banned housing discrimination; LBJ\'s Great Society created Medicare, Medicaid, and Head Start, while parallel movements won Title IX (1972) and the ADA (1990).'
    ],
    quiz: [
      {
        type: 'mc', skill: sCrTactics, followUp: true,
        stimulus: '**Historical summary:** During the 1955–1956 Montgomery Bus Boycott, Black commuters made up roughly 70% of city bus riders. Organizers arranged carpools and walked miles to work for over a year.',
        prediction: 'Before looking at the choices, besides drawing media attention, why did a bus boycott put strong pressure on city leaders?',
        predictionHint: 'Think about what happens to a transit system\'s budget when 70% of its paying riders stop riding.',
        stem: 'How did the Montgomery Bus Boycott combine economic leverage with legal strategy?',
        choices: [
          'Refusing to ride caused severe financial losses for the bus system while federal courts heard a constitutional challenge ending bus segregation.',
          'Boycotters bought all the city buses themselves.',
          'The boycott targeted only interstate trains rather than city buses.',
          'Boycotters asked Congress to abolish all public transit.'
        ],
        answer: 0,
        hint: 'Connect lost ticket revenue (70% of riders) with the 1956 Supreme Court ruling.',
        coach: [
          null,
          'Residents organized volunteer carpools rather than buying the city transit company.',
          'Interstate buses were targeted later by the 1961 Freedom Rides.',
          'Residents wanted equal seating on public transit, not abolishing buses.'
        ],
        explain: 'Withdrawing 70% of fare revenue put sustained **economic pressure** on Montgomery while NAACP attorneys won a **Supreme Court** ruling against bus segregation.'
      },
      {
        type: 'mc', skill: sCrLaws, followUp: true,
        stem: 'A restaurant chain allows customers of all races inside, yet refuses to promote minority employees to management positions. Which milestone law directly prohibits this workplace discrimination?',
        choices: [
          'Fair Housing Act of 1968',
          '24th Amendment',
          'Civil Rights Act of 1964',
          'Voting Rights Act of 1965'
        ],
        answer: 2,
        hint: 'Check which law includes Title VII prohibiting discrimination in **employment**.',
        coach: [
          'The Fair Housing Act governs housing sales and rentals.',
          'The 24th Amendment banned poll taxes.',
          null,
          'The Voting Rights Act governs elections and voter registration, not workplace promotions.'
        ],
        explain: 'The **Civil Rights Act of 1964** outlawed discrimination in both public accommodations and **employment**.'
      },
      {
        type: 'mc', skill: sCrTactics,
        stem: 'How did Cesar Chavez and Dolores Huerta adapt Civil Rights tactics for agricultural workers in the 1960s?',
        choices: [
          'They opposed all federal labor protections.',
          'They formed a new political party to abolish farm labor.',
          'They led nonviolent strikes and nationwide consumer boycotts of grapes to win union contracts and safer working conditions.',
          'They focused exclusively on interstate bus terminals.'
        ],
        answer: 2,
        hint: 'Recall the United Farm Workers\' national consumer boycott strategy.',
        coach: [
          'They campaigned for stronger protections and union recognition.',
          'They organized the United Farm Workers union for better pay and safety, not to abolish farming jobs.',
          null,
          'Interstate bus terminals were the focus of the 1961 Freedom Rides.'
        ],
        explain: 'Chavez and Huerta used **nonviolent strikes and national consumer boycotts** to secure union recognition and safer conditions for farmworkers.'
      },
      {
        type: 'fill', skill: sCrLaws,
        stem: 'In what year was the Voting Rights Act signed into law, outlawing discriminatory literacy tests?',
        answer: [1965],
        hint: 'It passed one year after the Civil Rights Act of 1964 and right after the Selma marches.',
        explain: 'The **Voting Rights Act of 1965** outlawed literacy tests and authorized federal oversight of elections.'
      },
      {
        type: 'mc', skill: sCrLaws,
        stem: 'What key change did the 1990 Americans with Disabilities Act (ADA) require?',
        choices: [
          'Equal access and reasonable accommodations in employment, transit, and public buildings for people with disabilities',
          'Lower voting age to 16 for students',
          'Segregated schools for all vocational programs',
          'Elimination of all state income taxes'
        ],
        answer: 0,
        hint: 'Think of wheelchair ramps, accessible buses, and workplace accommodations.',
        coach: [
          null,
          'The voting age remains 18 under the 26th Amendment.',
          'The ADA promoted inclusion and access, not segregation.',
          'The ADA is a civil rights law, not a tax law.'
        ],
        explain: 'The **ADA (1990)** prohibited disability-based discrimination and required accessible public facilities, transit, and reasonable workplace accommodations.'
      },
      {
        type: 'mc', skill: sCrTactics,
        stem: 'Why did televised images of peaceful civil rights marchers facing police dogs and fire hoses in Birmingham and Selma accelerate federal legislation?',
        choices: [
          'They ended all public interest in voting rights.',
          'They persuaded the Supreme Court to reverse Brown v. Board.',
          'They showed that state governments had already ended Jim Crow.',
          'They convinced voters and lawmakers across the nation that federal intervention was urgently needed to protect constitutional rights.'
        ],
        answer: 3,
        hint: 'Think about how national television shaped public opinion outside the South.',
        coach: [
          'Television coverage dramatically *increased* national support for voting-rights action.',
          'The Supreme Court upheld civil rights protections rather than reversing Brown.',
          'The broadcasts proved local resistance was continuing, not ending.',
          null
        ],
        explain: 'National television exposed the brutality used against peaceful citizens, building broad public pressure for the **1964 Civil Rights Act** and **1965 Voting Rights Act**.'
      },
      {
        type: 'mc', skill: sCrTactics,
        stimulus: 'Historical summary (1957): When Arkansas Governor Orval Faubus called out the Arkansas National Guard to stop nine Black students from entering Central High School, President Eisenhower placed the state Guard under federal control and ordered U.S. Army soldiers to escort the **Little Rock Nine** into class.',
        stem: 'What constitutional principle did Eisenhower\'s intervention in Little Rock demonstrate?',
        choices: [
          'State governors can veto any U.S. Supreme Court ruling they dislike.',
          'Federal authority and constitutional court orders override state resistance under the Supremacy Clause.',
          'Only state legislatures may enforce the 14th Amendment.',
          'Public schools are exempt from the U.S. Constitution.'
        ],
        answer: 1,
        hint: 'Ask which level of authority prevailed when state officials tried to block a federal desegregation order.',
        coach: [
          'Eisenhower\'s action proved governors *cannot* nullify Supreme Court constitutional orders.',
          null,
          'Federal executive and judicial action enforced the 14th Amendment directly.',
          'Public schools operate under state/local control *within* the 14th Amendment\'s constitutional limits.'
        ],
        explain: 'Eisenhower\'s deployment of federal troops—reaffirmed a year later in *Cooper v. Aaron* (1958)—demonstrated that **valid federal constitutional rulings override state defiance**.'
      },
      {
        type: 'mc', skill: sCrLaws,
        stem: 'How did Lyndon B. Johnson\'s **Great Society** compare with Franklin D. Roosevelt\'s **New Deal**?',
        choices: [
          'Both programs abolished Social Security and reduced federal aid to schools.',
          'While the New Deal responded to the Great Depression with bank reforms and jobs, the Great Society expanded the federal safety net in a prosperous era through Medicare, Medicaid, Head Start, and federal school funding.',
          'The Great Society focused solely on building military bases abroad.',
          'The New Deal passed Medicare in 1935 while the Great Society repealed it in 1965.'
        ],
        answer: 1,
        hint: 'Compare 1930s emergency Depression relief with 1960s anti-poverty health and education programs.',
        coach: [
          'Both expanded rather than abolished social insurance and federal investment.',
          null,
          'Great Society programs targeted domestic poverty, health care, and education.',
          'Medicare and Medicaid were created in 1965 as part of the Great Society.'
        ],
        explain: 'Like the New Deal, the **Great Society** expanded federal responsibility for citizens\' welfare—creating **Medicare, Medicaid, Head Start**, and major education aid during the 1960s.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCrTactics,
        stem: 'What did the 1960 Greensboro sit-ins demonstrate about the Civil Rights Movement?',
        choices: [
          'Only federal judges participated in challenging Jim Crow.',
          'Young people and college students helped drive change through disciplined nonviolent protest at segregated businesses.',
          'Sit-ins aimed to raise sales taxes.',
          'Protesters demanded the closure of all universities.'
        ],
        answer: 1,
        hint: 'Remember who sat down peacefully at the Woolworth\'s lunch counter in Greensboro, North Carolina.',
        coach: [
          'Grassroots students, workers, and local residents led direct protests alongside courtroom lawyers.',
          null,
          'Sit-ins sought equal service, not higher taxes.',
          'Students challenged segregated lunch counters, not universities.'
        ],
        explain: 'The Greensboro sit-ins showed how **student-led nonviolent direct action** spread rapidly across the South to desegregate businesses.'
      },
      {
        type: 'mc', skill: sCrTactics,
        stem: 'Why were the 1961 Freedom Rides focused on interstate bus travel?',
        choices: [
          'To replace airplanes with buses',
          'To raise money for state highway tolls',
          'To protest federal speed limits',
          'To test whether Southern states were obeying Supreme Court rulings that banned segregation in interstate transportation'
        ],
        answer: 3,
        hint: 'The Supreme Court had already declared interstate bus segregation unconstitutional—yet terminals remained segregated.',
        coach: [
          'The goal was equal seating and access on buses and in terminals.',
          'Freedom Riders were testing constitutional desegregation orders, not highway tolls.',
          'Speed limits were unrelated to the rides.',
          null
        ],
        explain: '**Freedom Riders** rode integrated interstate buses to force enforcement of Supreme Court rulings banning segregation in interstate travel.'
      },
      {
        type: 'mc', skill: sCrLaws,
        stem: 'Which landmark measure prohibited discrimination in the sale, rental, and financing of housing?',
        choices: [
          '24th Amendment',
          'Fair Housing Act (Civil Rights Act of 1968)',
          'Title IX (1972)',
          'Voting Rights Act of 1965'
        ],
        answer: 1,
        hint: 'Look at the name of the 1968 statute passed shortly after Dr. King\'s assassination.',
        coach: [
          'The 24th Amendment banned federal poll taxes.',
          null,
          'Title IX prohibited sex discrimination in federally funded education.',
          'The Voting Rights Act protected ballot access.'
        ],
        explain: 'The **Fair Housing Act of 1968** made racial, religious, and national-origin discrimination illegal in housing.'
      },
      {
        type: 'mc', skill: sCrLaws,
        stem: 'How did the 24th Amendment (1964) and the Voting Rights Act of 1965 work together?',
        choices: [
          'One created the Electoral College and the other ended it.',
          'Both lowered the voting age to 18.',
          'One banned poll taxes in federal elections while the other outlawed literacy tests and protected voter registration.',
          'Both applied only to presidential primaries in New England.'
        ],
        answer: 2,
        hint: 'Match the two major barriers used to block Southern Black voters.',
        coach: [
          'The Electoral College was created in 1787 and still operates.',
          'Lowering the voting age to 18 came later with the 26th Amendment (1971).',
          null,
          'Both measures targeted nationwide and Southern disenfranchisement.'
        ],
        explain: 'The **24th Amendment** eliminated federal poll taxes and the **Voting Rights Act (1965)** ended literacy tests, dismantling legal barriers to the ballot.'
      },
      {
        type: 'mc', skill: sCrTactics,
        stem: 'Why was the **1957 integration of Central High School** by the **Little Rock Nine** a turning point after *Brown v. Board of Education* (1954)?',
        choices: [
          'It showed that turning *Brown* into reality required active federal enforcement when state leaders defied court orders.',
          'It ended all segregation in public accommodations and housing immediately in 1957.',
          'It convinced the Supreme Court to restore *Plessy v. Ferguson*.',
          'It abolished the U.S. Army Reserve.'
        ],
        answer: 0,
        hint: 'Think about the gap between a 1954 Court ruling on paper and opening school doors in 1957.',
        coach: [
          null,
          'Public accommodations (1964) and housing (1968) required major federal statutes years later.',
          'The Supreme Court unanimously reaffirmed *Brown* in *Cooper v. Aaron* (1958).',
          'Eisenhower used federalized National Guard and airborne troops to enforce the law.'
        ],
        explain: 'The **Little Rock Nine** crisis proved that court rulings alone could not end segregation without **federal enforcement** backed by the executive branch.'
      },
      {
        type: 'mc', skill: sCrLaws,
        stem: 'Which pair of 1965 **Great Society** laws addressed healthcare access for older Americans and low-income families?',
        choices: [
          'Sherman Antitrust Act and Pure Food and Drug Act',
          'Medicare and Medicaid',
          'GI Bill and Marshall Plan',
          'Hawley-Smoot Tariff and Homestead Act'
        ],
        answer: 1,
        hint: 'Match the two federal health insurance programs signed in 1965 under LBJ.',
        coach: [
          'Those were Progressive Era laws from 1890 and 1906.',
          null,
          'Those were 1944–1948 World War II and postwar programs.',
          'Those were 1862 and 1930 land and tariff statutes.'
        ],
        explain: '**Medicare** (seniors 65+) and **Medicaid** (low-income households) were cornerstone 1965 healthcare programs of LBJ\'s **Great Society**.'
      }
    ]
  });

  /* ======================================================================
     Lesson 9: Modern America (15m)
     ====================================================================== */
  const sModGlob = 'Analyze globalization, technology, and economic shifts';
  const sModPolicy = 'Evaluate post-Cold War security and domestic policy trade-offs';

  const FIG_MODERN_SERVICE = F.fig(
    F.compareBars({
      label: 'Practice Economic Data (invented): U.S. Jobs Shift by Sector',
      width: 470, labelWidth: 165, max: 90,
      rows: [
        { label: 'Services (1970)', value: 62, color: '#2563eb', text: '62%' },
        { label: 'Services (2020)', value: 80, color: '#15803d', text: '80%' },
        { label: 'Manufacturing (1970)', value: 26, color: '#ea580c', text: '26%' },
        { label: 'Manufacturing (2020)', value: 10, color: '#b91c1c', text: '10%' }
      ]
    }),
    'Practice economic data (invented, reflecting long-term U.S. structural trends): Between 1970 and 2020, service-sector jobs rose from 62% to 80% of employment while manufacturing\'s share fell from 26% to 10%.'
  );

  L({
    id: 'ss-modern',
    guided: true,
    objectives: [
      'Explain how globalization, free-trade agreements, and the Information Age reshaped U.S. jobs and consumer markets',
      'Identify causes and impacts of Watergate, the 9/11 attacks and Patriot Act debates, and the 2007–2009 Great Recession',
      'Evaluate policy trade-offs in modern U.S. debates over security, trade, health care, and energy'
    ],
    examples: {
      [sModGlob]: 'Globalization and the Information Age',
      [sModPolicy]: 'Security, trust, and domestic policy trade-offs'
    },
    body: `
      **Quick check** · When a U.S. retail company sells clothing sewn overseas at a lower sticker price than domestically sewn shirts, who benefits immediately—and which domestic group may face job pressure?

      :::solution Check your answer
      **Consumers** benefit from lower prices and wider choices, while **domestic factory workers** in competing industries may face layoffs or wage pressure. Recognizing both sides of a trade-off is essential on GED modern-history items.
      :::

      Suppose you are reading two short news excerpts from the 2000s: one praising the **USA PATRIOT Act** for helping intelligence agencies stop terrorist plots after **September 11, 2001**, and another warning that expanded surveillance threatens **Fourth Amendment** privacy. How do you evaluate modern policy passages like these without taking a partisan side? Keep that question in mind.

      :::solution Check your hunch
      On the GED, focus on the **core constitutional or economic trade-off** stated in the passage—here, balancing **national security** against **individual privacy protections**.
      :::

      If you watch the video, listen for how computers, the Internet, and global trade reshaped the modern U.S. economy.

      {{video}}

      ## Globalization and the Information Age

      **Globalization** is the growing economic, technological, and cultural interdependence among nations as goods, services, capital, and digital information cross borders rapidly. Alongside the **Information Age** (personal computers, the Internet, and automation), globalization transformed how Americans work and shop after the Cold War.

      Why did agreements like **NAFTA (1994)**—later updated as **USMCA (2020)**—and the **World Trade Organization (WTO)** spark intense debate? Because lowering tariffs expanded U.S. agricultural and tech exports and lowered prices for shoppers, yet also accelerated **offshoring** of some manufacturing jobs to lower-wage countries. **Multinational corporations**—large firms operating factories, research centers, and retail branches across many nations—shifted supply chains around the globe to cut costs and reach new markets.

      Alongside trade pacts, nations built international institutions and accords to manage shared economic, human-rights, and environmental challenges:
      - **Universal Declaration of Human Rights (UDHR, 1948):** Adopted by the UN General Assembly after World War II, setting shared global standards for basic human dignity, liberty, and legal equality (serving as a foundational moral and diplomatic standard rather than a binding national statute).
      - **G20 (Group of Twenty):** An international forum of major industrial and emerging economies (including the U.S., China, India, the EU, and the African Union) coordinating global banking rules, debt relief, and financial stability—especially since the 2008 global crisis.
      - **Paris Agreement (2015):** A global UN climate accord in which nearly every nation pledged voluntary national targets to curb greenhouse-gas emissions and slow global warming.

      ${FIG_MODERN_SERVICE}

      :::example Reading the sector-shift chart
      Look at the practice bar chart: between 1970 and 2020, manufacturing's share of jobs fell from **26% to 10%** (a 16-point drop), while services—including health care, education, finance, and software—grew from **62% to 80%**.
      :::

      {{check:0}}

      {{check:1}}

      {{check:6}}

      ## Security, trust, and domestic policy trade-offs

      **Policy trade-offs** occur when solving one national problem creates costs or risks in another area. Three major turning points since the 1970s illustrate how modern events reshaped American institutions and debates:

      Why study **Watergate**, **9/11**, and the **2007–2009 Great Recession** together? Because each tested constitutional checks, public trust, or economic stability in a different way.

      - **Watergate (1972–1974):** After a break-in at Democratic Party headquarters and a White House cover-up, *United States v. Nixon* (1974) affirmed that executive privilege does not put a President above criminal subpoenas. President Richard Nixon resigned, deepening long-term public skepticism toward government.
      - **September 11, 2001 & the War on Terror:** On 9/11, the militant extremist network **al-Qaeda**, led by **Osama bin Laden**, hijacked commercial airliners and killed nearly 3,000 people. When Afghanistan's ruling **Taliban** regime refused to hand over bin Laden and al-Qaeda camps, U.S. and allied forces invaded Afghanistan in late 2001, created the Department of Homeland Security, and passed the **USA PATRIOT Act**—sparking ongoing debates over national security vs. Fourth Amendment privacy. In **2003**, the U.S. launched the **Iraq War**, toppling dictator Saddam Hussein amid disputed intelligence claims about weapons of mass destruction and leading to a prolonged, costly insurgency.
      - **The Great Recession (2007–2009):** A collapse in **subprime mortgages** and complex mortgage-backed securities triggered bank failures, home foreclosures, and sharp job losses, leading to federal bank rescues and the 2009 economic stimulus package.
      - **Ongoing domestic debates:** Americans continue debating how to fund **Social Security and Medicare** as the population ages, expand affordable health care, manage immigration, and balance **fossil fuels vs. renewable energy** to address climate change.

      {{check:2}}

      {{check:3}}

      ## Returning to our opening question

      Revisit the Patriot Act comparison from the opening: evaluating modern U.S. issues means identifying the **evidence and trade-off** in each argument—such as **consumer savings vs. domestic factory jobs** in trade, or **national security vs. Fourth Amendment privacy** after 9/11—rather than relying on political slogans.

      {{check:4}}

      {{check:5}}
    `,
    checks: [
      {
        type: 'mc', skill: sModGlob, contextInLesson: true, stimulus: FIG_MODERN_SERVICE,
        stem: 'According to the practice employment chart, what major economic shift occurred between 1970 and 2020?',
        choices: [
          'Services expanded from 62% to 80% of jobs while manufacturing\'s share fell from 26% to 10%.',
          'Manufacturing grew larger than the service sector.',
          'Both services and manufacturing declined together.',
          'Manufacturing disappeared completely by 2020.'
        ],
        answer: 0,
        hint: 'Compare the 1970 and 2020 bars for Services and Manufacturing.',
        coach: [
          null,
          'Services remained much larger than manufacturing in both years.',
          'Services *rose* from 62% to 80% while manufacturing declined.',
          'Manufacturing still accounted for 10% of employment in 2020.'
        ],
        explain: 'The chart shows a long-term shift toward a **service and information economy** (62% → 80%) alongside a declining share of **manufacturing** jobs (26% → 10%).'
      },
      {
        type: 'drag', skill: sModGlob,
        stem: 'Sort each outcome of modern globalization and technology into whether critics view it as a challenge or supporters view it as a benefit.',
        items: [
          'Lower retail prices on everyday consumer goods and wider product variety',
          'Offshoring of some domestic factory jobs to countries with lower labor costs',
          'Expanded export markets for U.S. technology, software, and agricultural goods'
        ],
        targets: [
          { label: 'Benefit cited by supporters', answer: [0, 2] },
          { label: 'Challenge cited by critics', answer: [1] }
        ],
        hint: 'Separate consumer/export gains from domestic factory job displacement.',
        explain: 'Supporters point to **lower consumer prices** and **export markets**, whereas critics emphasize **offshoring** and pressure on domestic manufacturing workers.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'What constitutional principle was reaffirmed by the 1974 Supreme Court ruling in United States v. Nixon during the Watergate scandal?',
        choices: [
          'Executive privilege is not absolute, and no President is above the rule of law.',
          'The President can ignore all congressional and judicial subpoenas.',
          'Only state governors can investigate federal officials.',
          'The First Amendment bans newspapers from reporting on elections.'
        ],
        answer: 0,
        hint: 'Think about why President Nixon was ordered to hand over the White House audio tapes.',
        coach: [
          null,
          'The Supreme Court unanimously *rejected* Nixon\'s claim of absolute privilege.',
          'Watergate involved federal prosecutors, Congress, and the U.S. Supreme Court.',
          'Investigative journalism played a major role in uncovering Watergate.'
        ],
        explain: 'In *United States v. Nixon* (1974), the Supreme Court ruled that the President had to turn over subpoenaed tapes, affirming the **rule of law**.'
      },
      {
        type: 'dropdown', skill: sModPolicy,
        stem: 'After the September 11, 2001 attacks, debate over the USA PATRIOT Act centered on balancing [[0]] against [[1]].',
        blanks: [
          { options: ['agricultural subsidies', 'national security and counterterrorism', 'postal rates'], answer: 1 },
          { options: ['Fourth Amendment privacy rights', 'monarchical inheritance', 'tariff schedules'], answer: 0 }
        ],
        hint: 'Match the post-9/11 goal of preventing attacks with the Bill of Rights protection against warrantless surveillance.',
        explain: 'The USA PATRIOT Act debate weighed stronger **national security and counterterrorism** tools against **Fourth Amendment privacy** protections.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stimulus: '**Practice policy excerpt (invented):** A federal report notes that as baby boomers retire, the number of workers paying payroll taxes per retiree is shrinking, putting financial strain on Social Security and Medicare.',
        stem: 'Based strictly on the excerpt, what demographic change is straining Social Security and Medicare?',
        choices: [
          'Automation eliminated all service jobs.',
          'Payroll taxes were permanently repealed in 1990.',
          'An aging population reduces the ratio of active taxpaying workers to each retiree.',
          'Too few retirees are collecting benefits.'
        ],
        answer: 2,
        hint: 'Look at the relationship between retirees and taxpaying workers described in the sentence.',
        coach: [
          'Service jobs actually expanded; the issue here is population age structure.',
          'Payroll taxes continue funding both programs.',
          null,
          'The excerpt states *more* baby boomers are retiring, not fewer.'
        ],
        explain: 'When a large generation retires, fewer **taxpaying workers per retiree** support pay-as-you-go programs like Social Security and Medicare.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'Which statement accurately distinguishes U.S. military intervention in **Afghanistan (2001)** from the **2003 Iraq War** during the War on Terror?',
        choices: [
          'U.S. forces intervened in Afghanistan in 2001 to oust the Taliban regime sheltering Osama bin Laden and al-Qaeda after 9/11, whereas the 2003 Iraq War removed Saddam Hussein over disputed weapons claims.',
          'Both wars began in 1991 to dismantle the Berlin Wall.',
          'Iraq was invaded first in 2001 because the Taliban ruled Baghdad.',
          'Both conflicts were fought solely with trade tariffs rather than military forces.'
        ],
        answer: 0,
        hint: 'Match al-Qaeda / Taliban to Afghanistan (2001) and Saddam Hussein / WMD intelligence claims to Iraq (2003).',
        coach: [
          null,
          'The Berlin Wall fell in 1989.',
          'The Taliban ruled Afghanistan (Kabul); Saddam Hussein ruled Iraq (Baghdad).',
          'Both conflicts involved major U.S. and coalition military invasions.'
        ],
        explain: 'The 2001 invasion of **Afghanistan** targeted **al-Qaeda**, **Osama bin Laden**, and the **Taliban**, whereas the **2003 Iraq War** toppled Saddam Hussein amid disputed WMD intelligence.'
      },
      {
        type: 'drag', skill: sModGlob,
        stem: 'Match each global institution, business structure, or international accord to its main role.',
        items: [
          'Forum of major world economies coordinating international financial stability and crisis policy',
          '1948 United Nations framework outlining universal standards for human liberty and equality',
          '2015 climate accord under which nations set national pledges to limit global warming',
          'Businesses managing production, supply chains, and sales across multiple countries'
        ],
        targets: [
          { label: 'Multinational corporations', answer: [3] },
          { label: 'G20', answer: [0] },
          { label: 'Universal Declaration of Human Rights (1948)', answer: [1] },
          { label: 'Paris Agreement (2015)', answer: [2] }
        ],
        hint: 'Match global firms, the 20-member economic forum, the 1948 human-rights standard, and the 2015 climate accord.',
        explain: '**Multinational corporations** operate across borders; the **G20** coordinates major economies; the **UDHR (1948)** sets universal rights norms; and the **Paris Agreement (2015)** organizes national climate pledges.'
      }
    ],
    keyPoints: [
      'Globalization, multinational corporations, and the Information Age grew service and tech jobs while reducing manufacturing\'s employment share.',
      'Free-trade agreements (NAFTA/USMCA) involve trade-offs between lower consumer prices/exports and domestic worker displacement, alongside global frameworks like the G20, UDHR, and Paris Agreement.',
      'Watergate reaffirmed the rule of law; 9/11 (al-Qaeda/Osama bin Laden) led to the War on Terror (Taliban in Afghanistan 2001, Iraq War 2003) and Patriot Act privacy debates; the 2007–2009 Great Recession stemmed from housing and financial collapse.',
      'Read modern policy questions by identifying the core economic or constitutional trade-off in the supplied passage.'
    ],
    quiz: [
      {
        type: 'mc', skill: sModGlob, followUp: true,
        stimulus: '**Practice economic policy pair (invented):**\n- *Report A (Retail Association):* Lowering tariffs on imported appliances saved U.S. households an average of $140 per year and helped domestic software firms expand sales abroad.\n- *Report B (Midwest Union Council):* After tariffs fell, two regional appliance factories closed, displacing 900 experienced workers.',
        prediction: 'Before looking at the choices, what conclusion is supported by reading Report A and Report B together?',
        predictionHint: 'Notice that both reports describe real effects on different groups rather than proving the other false.',
        stem: 'Which conclusion best synthesizes Report A and Report B?',
        choices: [
          'Report B proves consumer prices actually rose after tariffs fell.',
          'Free trade produced broad consumer savings and export gains alongside concentrated job losses in competing domestic factories.',
          'Both reports agree that tariffs should be raised to 100%.',
          'Software firms lost jobs because of imported appliances.'
        ],
        answer: 1,
        hint: 'Combine the household/software outcome from Report A with the factory outcome from Report B.',
        coach: [
          'Report B discusses factory closures, not consumer appliance prices.',
          null,
          'Report A highlights benefits of *lowering* tariffs.',
          'Report A says software firms *expanded* sales abroad.'
        ],
        explain: 'Reading both reports together illustrates the classic trade-off of **globalization**: widespread consumer savings and export growth paired with localized factory job losses.'
      },
      {
        type: 'mc', skill: sModPolicy, followUp: true,
        stem: 'What triggered the 2007–2009 Great Recession in the United States?',
        choices: [
          'A complete shutdown of the Internet',
          'The passage of the 26th Amendment',
          'A sudden gold shortage in California',
          'A crisis in subprime mortgages and mortgage-backed financial assets that spread across banks and credit markets'
        ],
        answer: 3,
        hint: 'Recall the connection between housing loans and bank failures in 2007–2008.',
        coach: [
          'The Internet continued operating and growing.',
          'The 26th Amendment passed in 1971.',
          'Gold supply did not cause the 2007–2009 downturn.',
          null
        ],
        explain: 'Rising defaults on **subprime mortgages** destabilized banks holding mortgage-backed securities, freezing credit and triggering the **Great Recession**.'
      },
      {
        type: 'mc', skill: sModGlob,
        stem: 'How did the rise of the Internet and e-commerce in the late 1990s and 2000s change U.S. business and communication?',
        choices: [
          'It ended all international trade.',
          'It sped up global information flow, remote commerce, and productivity while disrupting traditional print and brick-and-mortar retail.',
          'It forced all service workers back into farming.',
          'It eliminated the need for computer hardware.'
        ],
        answer: 1,
        hint: 'Think of both the opportunities and disruptions brought by digital networks.',
        coach: [
          'Digital communication accelerated international trade and supply chains.',
          null,
          'Service and tech jobs expanded while farm employment stayed small.',
          'E-commerce increased demand for computing infrastructure.'
        ],
        explain: 'The **Information Age** boosted global communication and online commerce while reshaping traditional retail, media, and office jobs.'
      },
      {
        type: 'fill', skill: sModGlob,
        stem: 'Using the 1970–2020 practice figures (services rose from 62% to 80% of jobs; manufacturing fell from 26% to 10%), by how many percentage points did manufacturing\'s share of jobs decline?',
        suffix: 'percentage points',
        answer: [16],
        hint: 'Subtract 10% from 26%.',
        explain: '26% − 10% = **16 percentage points**.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'Why did the federal government create the Department of Homeland Security in 2002?',
        choices: [
          'To regulate stock prices during the 1929 crash',
          'To manage local public elementary schools',
          'To replace the U.S. Supreme Court',
          'To coordinate domestic counterterrorism, border security, and disaster preparedness after the 9/11 attacks'
        ],
        answer: 3,
        hint: 'Connect the 2002 agency creation to the major event of September 11, 2001.',
        coach: [
          'The SEC was created in the 1930s after the 1929 crash.',
          'Public schools are managed by states and local districts.',
          'The Supreme Court remains an independent judicial branch.',
          null
        ],
        explain: 'Congress created the **Department of Homeland Security** after 9/11 to unify intelligence sharing, border security, and emergency response.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'Which long-term political trend followed the Vietnam War and the 1970s Watergate scandal?',
        choices: [
          'Public trust in federal government officials dropped significantly and remained lower than in the 1950s.',
          'Voters abolished Congress.',
          'Presidential elections were canceled until 1990.',
          'Third parties won every presidential election after 1976.'
        ],
        answer: 0,
        hint: 'Think about how government secrecy and scandals affected citizens\' confidence.',
        coach: [
          null,
          'Congress continued exercising its constitutional powers.',
          'Presidential elections continued every four years without interruption.',
          'The two major parties continued winning presidential elections.'
        ],
        explain: 'Disillusionment over Vietnam and **Watergate** contributed to a lasting decline in **public trust in government**.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'Why did the United States and allied forces invade **Afghanistan** in October **2001** shortly after the September 11 attacks?',
        choices: [
          'To force the Soviet Union to remove nuclear missiles from Cuba',
          'To topple the Taliban government that sheltered Osama bin Laden and al-Qaeda training camps',
          'To join the Paris Agreement on climate change',
          'To enforce the Platt Amendment in Havana'
        ],
        answer: 1,
        hint: 'Connect the 9/11 hijackings by al-Qaeda to the regime controlling Afghanistan in 2001.',
        coach: [
          'The Cuban Missile Crisis happened in 1962 during the Cold War.',
          null,
          'The Paris Agreement was signed in 2015.',
          'The Platt Amendment applied to Cuba in 1901.'
        ],
        explain: 'Because Afghanistan\'s **Taliban** regime refused to surrender **Osama bin Laden** and dismantle **al-Qaeda**, U.S. and coalition forces invaded in late 2001.'
      },
      {
        type: 'mc', skill: sModGlob,
        stem: 'What makes the **Paris Agreement (2015)** different from an international law enforced by a world police force?',
        choices: [
          'It relies on participating nations setting, reporting, and updating their own national emissions-reduction pledges through transparency and diplomacy.',
          'It authorizes the G20 to shut down every national electric grid automatically.',
          'It applies only to countries located inside France.',
          'It bans multinational corporations from crossing oceans.'
        ],
        answer: 0,
        hint: 'Recall how sovereign nations participate in voluntary international climate accords.',
        coach: [
          null,
          'The G20 coordinates economic and financial policy rather than shutting down national power grids.',
          'Nearly every country worldwide signed the accord negotiated in Paris.',
          'The agreement addresses greenhouse emissions rather than banning global business.'
        ],
        explain: 'Under the **Paris Agreement (2015)**, sovereign nations submit nationally determined climate pledges rather than obeying an international enforcement army.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sModGlob,
        stem: 'What was the primary goal of regional trade agreements like NAFTA (1994) and USMCA (2020)?',
        choices: [
          'To merge all three countries into one nation',
          'To establish a single shared currency like the euro',
          'To reduce tariffs and trade barriers among the United States, Canada, and Mexico',
          'To ban all imports from Mexico and Canada'
        ],
        answer: 2,
        hint: 'Recall what "free trade" agreements aim to lower between neighboring countries.',
        coach: [
          'All three countries remain independent nations.',
          'The U.S., Canada, and Mexico kept their own separate currencies.',
          null,
          'Trade agreements aim to increase cross-border trade, not ban imports.'
        ],
        explain: '**NAFTA and USMCA** lowered tariffs and set shared trade rules across North America.'
      },
      {
        type: 'mc', skill: sModGlob,
        stem: 'A town loses a large appliance plant to overseas competition, while local hospitals and software support centers expand hiring. This illustrates what broad U.S. economic pattern?',
        choices: [
          'The end of consumer spending',
          'A return to 18th-century subsistence farming',
          'A shift away from manufacturing employment toward service and knowledge industries',
          'A complete ban on international trade'
        ],
        answer: 2,
        hint: 'Compare the contracting factory sector with the growing hospital/tech sectors.',
        coach: [
          'Consumer spending remains the largest part of the U.S. economy.',
          'Farming employs a very small share of the modern U.S. workforce.',
          null,
          'International trade expanded rather than being banned.'
        ],
        explain: 'Modern globalization and automation shifted U.S. employment from **manufacturing** toward **services and technology**.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'Why did civil liberties groups criticize parts of the 2001 USA PATRIOT Act?',
        choices: [
          'They argued expanded surveillance and warrantless data powers threatened Fourth Amendment privacy protections.',
          'They argued the law banned all military spending.',
          'They believed the law abolished the presidency.',
          'They objected to its lowering of tariffs.'
        ],
        answer: 0,
        hint: 'Recall the core constitutional tension after 9/11.',
        coach: [
          null,
          'The law expanded counterterrorism funding and authority rather than banning military spending.',
          'The presidency remained unchanged.',
          'The Patriot Act concerned national security, not trade tariffs.'
        ],
        explain: 'Critics worried that expanded government surveillance powers in the **Patriot Act** weakened **Fourth Amendment** privacy protections.'
      },
      {
        type: 'mc', skill: sModPolicy,
        stem: 'During the 2007–2009 Great Recession, why did foreclosures on subprime home mortgages hurt banks across the entire economy?',
        choices: [
          'Subprime mortgages applied only to agricultural tractors.',
          'Homeowners were legally forbidden from using banks after 2007.',
          'Federal law required every bank to close for two years.',
          'Those mortgages had been bundled into financial securities held by major banks and investors, causing widespread losses and freezing credit.'
        ],
        answer: 3,
        hint: 'Trace how local housing defaults spread to major financial institutions.',
        coach: [
          'Subprime mortgages were high-risk home loans.',
          'Consumers continued using banks; credit became harder to obtain.',
          'Banks remained open, though several major institutions failed or merged.',
          null
        ],
        explain: 'Because **mortgage-backed securities** spread housing losses across major financial institutions, foreclosures triggered a nationwide **credit freeze and recession**.'
      },
      {
        type: 'mc', skill: sModGlob,
        stem: 'Why was the **G20 (Group of Twenty)** elevated to annual heads-of-state summits beginning during the **2008 global financial crisis**?',
        choices: [
          'Because coordinating banking stability, stimulus, and trade across both advanced and large emerging economies required wider cooperation than older smaller clubs',
          'Because the United Nations dissolved in 2008',
          'Because multinational corporations outlawed all national currencies',
          'Because NAFTA ended trade between the U.S. and Canada'
        ],
        answer: 0,
        hint: 'Ask why a global credit freeze affecting Asia, Europe, and the Americas needed major emerging economies at the table.',
        coach: [
          null,
          'The UN remained active in diplomacy, peacekeeping, and climate accords.',
          'Nations continued using national and regional currencies.',
          'NAFTA remained in force until updated as USMCA in 2020.'
        ],
        explain: 'Because the 2008 crisis rippled across global banking and trade, **G20** summits brought the world\'s largest advanced and emerging economies together to coordinate recovery.'
      },
      {
        type: 'mc', skill: sModGlob,
        stem: 'How does a **multinational corporation** differ from a strictly local domestic business?',
        choices: [
          'A strictly local business pays lower property taxes than every multinational firm.',
          'A multinational corporation manages production facilities, supply chains, or retail branches across multiple countries to cut costs and reach global markets.',
          'Multinational corporations are barred from selling products inside the United States.',
          'A multinational corporation must be owned directly by the United Nations.'
        ],
        answer: 1,
        hint: 'Focus on operating facilities and supply chains across international borders.',
        coach: [
          'Tax bills depend on local, state, and international tax laws, not simply firm size.',
          null,
          'Many major U.S. retail and tech brands are multinational corporations selling heavily in the U.S.',
          'Multinational corporations are private or publicly traded companies, not UN agencies.'
        ],
        explain: '**Multinational corporations** operate across national borders, linking factories, suppliers, and consumers worldwide—a defining engine of modern **globalization**.'
      }
    ]
  });

})();
