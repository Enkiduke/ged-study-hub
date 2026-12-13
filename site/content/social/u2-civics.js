/* Social Studies Unit 2: Civics and Government
   All practice scenarios and invented civic records are original.
   Founding-document excerpts use verified public-domain text (National Archives transcriptions). */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ======================================================================
     SHARED SOURCES, TABLES, AND FIGURES FOR UNIT 2
     ====================================================================== */

  const P_DECLARATION = `**Primary source excerpt · Declaration of Independence (July 4, 1776), Continental Congress (public domain)**

> We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.—That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed,—That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their Safety and Happiness.`;

  const P_PREAMBLE = `**Primary source excerpt · Preamble to the U.S. Constitution (1787, ratified 1788; public domain)**

> We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.`;

  const P_FED51 = `**Primary source excerpt · The Federalist No. 51 (February 1788), attributed to James Madison (public domain)**

> If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself.`;

  const P_AMEND1 = `**Primary source excerpt · First Amendment to the U.S. Constitution (ratified December 15, 1791; public domain)**

> Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.`;

  const P_AMEND14 = `**Primary source excerpt · Fourteenth Amendment, Section 1 (ratified July 9, 1868; public domain)**

> All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.`;

  const govTypesTable = `**Reference table: Major Systems of Government**

| System | Who holds supreme power | How leaders are chosen | Example or key feature |
|---|---|---|---|
| **Direct democracy** | Citizens directly | Citizens vote on laws themselves | Ancient Athens (free male citizens); local ballot initiatives |
| **Representative democracy (republic)** | Citizens through elected officials | Voters elect representatives | United States; France |
| **Parliamentary democracy** | Elected legislature (parliament) | Majority party/coalition chooses prime minister | United Kingdom; Canada |
| **Constitutional monarchy** | Elected parliament under a constitution | Monarch is ceremonial head of state; voters elect parliament | Modern United Kingdom; Japan |
| **Absolute monarchy** | King or queen with unlimited power | Hereditary birthright | 17th-century France under Louis XIV |
| **Oligarchy** | A small elite group | Wealth, family, military, or single-party control | Power restricted to a ruling few |
| **Aristocracy** | A privileged hereditary noble class | Inherited titles, land wealth, and noble birth | Historical European nobility holding legal rank |
| **Theocracy** | Religious leaders or divine law | Clerical authorities interpret sacred law as state law | Historical Papal States; modern Iran's clerical system |
| **Authoritarian / Dictatorship** | Single leader or regime | Force, rigged elections, or single-party rule | Suppresses political rivals while leaving some private life untouched |
| **Totalitarianism** | Single dictator or state party controlling all life | State controls media, schools, economy, and beliefs | Extreme total control over public and private life (e.g., Stalin's USSR) |
| **Fascism** | Far-right nationalist dictatorship | One-party militant rule glorifying state and military | Rejects democracy, crushes opposition (e.g., Mussolini's Italy, Nazi Germany) |
| **Anarchy** | No formal government authority | Absence of state rulers, laws, or enforcement | Society operating without a recognized central government |`;

  const articlesVsConstTable = `**Reference table: Articles of Confederation (1781) vs. U.S. Constitution (1787)**

| Feature | Articles of Confederation | U.S. Constitution |
|---|---|---|
| **Taxation** | Congress could only ask states for money | Congress can levy and collect taxes |
| **Trade** | States set their own tariffs and currencies | Congress regulates interstate and foreign trade; one national currency |
| **Executive branch** | None | President enforces federal laws |
| **Judicial branch** | No national court system | Supreme Court and federal courts |
| **Passing laws** | 9 of 13 states required | Majority of both houses of Congress + presidential signature (or 2/3 override) |
| **Amending the charter** | Unanimous consent (13 of 13 states) | 2/3 of both houses of Congress + 3/4 of states |`;

  const checksSvg = F.fig(
    F.svg(520, 220, 'Checks and balances diagram showing Legislative, Executive, and Judicial branches checking one another',
      '<rect width="520" height="220" fill="#fff"/>' +
      '<rect x="180" y="12" width="160" height="44" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' +
      F.text(260, 32, 'LEGISLATIVE', { size: 12, weight: 700, anchor: 'middle', color: '#1e3a8a' }) +
      F.text(260, 47, 'Congress (makes laws)', { size: 10.5, anchor: 'middle', color: '#1b2533' }) +
      '<rect x="18" y="156" width="170" height="48" rx="8" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>' +
      F.text(103, 176, 'EXECUTIVE', { size: 12, weight: 700, anchor: 'middle', color: '#c2410c' }) +
      F.text(103, 192, 'President (enforces laws)', { size: 10.5, anchor: 'middle', color: '#1b2533' }) +
      '<rect x="332" y="156" width="170" height="48" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
      F.text(417, 176, 'JUDICIAL', { size: 12, weight: 700, anchor: 'middle', color: '#15803d' }) +
      F.text(417, 192, 'Courts (interpret laws)', { size: 10.5, anchor: 'middle', color: '#1b2533' }) +
      F.line(195, 56, 118, 152, '#1e3a8a', 1.8) + F.arrowHead(118, 152, -0.62, 0.78, '#1e3a8a', 8) +
      F.line(95, 152, 178, 56, '#c2410c', 1.8) + F.arrowHead(178, 56, 0.65, -0.76, '#c2410c', 8) +
      F.text(106, 95, 'Vetoes bills', { size: 10.5, weight: 700, anchor: 'end', color: '#c2410c' }) +
      F.text(165, 118, 'Overrides veto (2/3),', { size: 10, weight: 700, anchor: 'start', color: '#1e3a8a' }) +
      F.text(165, 130, 'impeaches, confirms', { size: 10, weight: 700, anchor: 'start', color: '#1e3a8a' }) +
      F.line(325, 56, 402, 152, '#1e3a8a', 1.8) + F.arrowHead(402, 152, 0.62, 0.78, '#1e3a8a', 8) +
      F.line(425, 152, 342, 56, '#15803d', 1.8) + F.arrowHead(342, 56, -0.65, -0.76, '#15803d', 8) +
      F.text(412, 95, 'Judicial review', { size: 10.5, weight: 700, anchor: 'start', color: '#15803d' }) +
      F.text(355, 118, 'Confirms &amp;', { size: 10, weight: 700, anchor: 'end', color: '#1e3a8a' }) +
      F.text(355, 130, 'impeaches judges', { size: 10, weight: 700, anchor: 'end', color: '#1e3a8a' }) +
      F.line(192, 174, 326, 174, '#c2410c', 1.8) + F.arrowHead(326, 174, 1, 0, '#c2410c', 8) +
      F.line(326, 190, 192, 190, '#15803d', 1.8) + F.arrowHead(192, 190, -1, 0, '#15803d', 8) +
      F.text(260, 168, 'Nominates judges', { size: 10, weight: 700, anchor: 'middle', color: '#c2410c' }) +
      F.text(260, 204, 'Reviews executive actions', { size: 10, weight: 700, anchor: 'middle', color: '#15803d' })
    ),
    'Checks and balances: Congress overrides vetoes, confirms appointees, and can impeach; the President vetoes bills and nominates judges; federal courts use judicial review to strike down unconstitutional laws or executive actions.'
  );

  const federalismTable = `**Reference table: Division of Powers Under U.S. Federalism**

| Power category | Who holds it | Examples |
|---|---|---|
| **Enumerated (delegated) powers** | National (federal) government only | Coin money, declare war, make treaties, regulate interstate and foreign trade, run the military |
| **Reserved powers (10th Amendment)** | State governments | Public schools, driver's licenses, state police, marriage laws, organizing local governments |
| **Concurrent (shared) powers** | Both federal and state governments | Collect taxes, build roads, borrow money, establish courts, enforce laws |`;

  const electoralBars = F.fig(F.compareBars({
    label: 'Practice Election Data (invented): State Electoral Weight',
    width: 470, labelWidth: 120, max: 30,
    rows: [
      { label: 'State A (pop. 12M)', value: 20, color: '#2563eb', text: '20 electoral votes' },
      { label: 'State B (pop. 3M)', value: 6, color: '#ea580c', text: '6 electoral votes' },
      { label: 'State C (pop. 1M)', value: 4, color: '#16a34a', text: '4 electoral votes' }
    ]
  }), 'Practice civic data (invented): Every state gets 2 electoral votes for its two Senators plus at least 1 for its House seats, so smaller states hold more electoral votes per resident than larger states.');

  const turnoutChart = F.fig(F.lineChart({
    title: 'Practice Data (invented): Registered Voter Turnout',
    labels: ['2012', '2014', '2016', '2018', '2020', '2022'],
    values: [62, 42, 61, 53, 67, 47],
    ymin: 30, ymax: 75, ystep: 15,
    ylabel: 'Turnout (%)', xlabel: 'Election year',
    colorTrend: true
  }), 'Practice civic data (invented): Presidential years (2012: 62%, 2016: 61%, 2020: 67%) show noticeably higher voter turnout than midterm years (2014: 42%, 2018: 53%, 2022: 47%).');

  const courtHierarchySvg = F.fig(
    F.svg(460, 196, 'Three-tier federal court hierarchy from District Courts up to the U.S. Supreme Court',
      '<rect width="460" height="196" fill="#fff"/>' +
      '<rect x="110" y="10" width="240" height="44" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' +
      F.text(230, 29, 'U.S. Supreme Court (9 Justices)', { size: 12, weight: 700, anchor: 'middle', color: '#1e3a8a' }) +
      F.text(230, 45, 'Final authority on U.S. Constitution', { size: 10.5, anchor: 'middle', color: '#1b2533' }) +
      F.line(230, 74, 230, 56, '#1e3a8a', 2) + F.arrowHead(230, 56, 0, -1, '#1e3a8a', 8) +
      '<rect x="85" y="76" width="290" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>' +
      F.text(230, 95, 'U.S. Courts of Appeals (13 Circuits)', { size: 12, weight: 700, anchor: 'middle', color: '#1b2533' }) +
      F.text(230, 111, 'Reviews legal errors from trial courts (no jury)', { size: 10.5, anchor: 'middle', color: '#475569' }) +
      F.line(230, 140, 230, 122, '#475569', 2) + F.arrowHead(230, 122, 0, -1, '#475569', 8) +
      '<rect x="60" y="142" width="340" height="44" rx="8" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/>' +
      F.text(230, 161, 'U.S. District Courts (94 Trial Courts)', { size: 12, weight: 700, anchor: 'middle', color: '#c2410c' }) +
      F.text(230, 177, 'Hears evidence, witnesses, and jury verdicts first', { size: 10.5, anchor: 'middle', color: '#1b2533' })
    ),
    'Federal appellate hierarchy: cases begin in U.S. District Courts (trial courts with witnesses and juries), can be appealed to U.S. Courts of Appeals (which review legal procedure), and may be petitioned to the U.S. Supreme Court.'
  );

  /* ======================================================================
     LESSON 1: ss-foundations — Foundations of American Democracy (20m)
     ====================================================================== */
  const sFndSystems = 'Compare systems of government';
  const sFndRoots = 'Trace historical roots of limited government';
  const sFndEnlight = 'Apply Enlightenment ideas to founding texts';

  L({
    id: 'ss-foundations',
    guided: true,
    objectives: [
      'Distinguish among direct democracy, representative democracy, parliamentary democracy, monarchy, oligarchy, aristocracy, theocracy, authoritarianism, totalitarianism, fascism, and anarchy',
      'Explain how ancient Athens, Rome, Magna Carta, the English Bill of Rights, and the Mayflower Compact shaped limited government',
      'Identify natural rights, social contract, and consent of the governed in founding-era documents'
    ],
    examples: {
      [sFndSystems]: 'Systems of government',
      [sFndRoots]: 'Historical roots of limited government',
      [sFndEnlight]: 'Enlightenment ideas and the social contract'
    },
    body: `
      **Quick check** · In a small town, every registered voter attends an annual town meeting and votes directly on the school budget. Is that an example of a **direct democracy** or a **representative democracy**?

      :::solution Check your answer
      **Direct democracy.** Citizens vote on the policy themselves rather than electing a council member to vote on their behalf.
      :::

      Suppose you read a news article about a country that still has a king, yet voters elect a parliament whose majority party chooses the prime minister and passes every law. A friend calls the country a dictatorship because it has a monarch. How would you check whether your friend is right? Keep that question in mind as we compare how governments actually distribute power.

      :::solution Check your hunch
      The title "king" alone does not tell you who holds real power. You must check whether a **constitution and elected legislature** limit the monarch's authority—which makes it a **constitutional monarchy** and parliamentary democracy, not a dictatorship.
      :::

      If you watch the video, listen for how John Locke's idea of natural rights influenced the Declaration of Independence.

      {{video}}

      ## Systems of government

      A **system of government** describes who holds supreme political authority and how laws and leaders are chosen. Knowing these categories helps you read international news and GED civics scenarios without being misled by titles alone.

      Why look at *who makes laws* and *how leaders can be removed* rather than a country's official name? Because many authoritarian regimes include words like "democratic" or "republic" in their formal titles while banning opposition parties.

      ${govTypesTable}

      :::example Comparing presidential and parliamentary democracies
      In the **United States** (a presidential republic), voters choose the president separately from Congress. In **Canada** (a parliamentary democracy), voters elect members of Parliament, and the leader of the majority party becomes prime minister. Both are representative democracies because citizens hold ultimate power through free elections.
      :::

      Notice also how non-democratic or rare systems differ from one another: an **aristocracy** vests rule in a hereditary noble class (a specific type of **oligarchy**); a **theocracy** bases state law on religious authority; **totalitarianism** goes beyond ordinary dictatorship by controlling schools, media, speech, and private life (as seen in both communist totalitarian states and **fascism**, a militant ultranationalist dictatorship); and **anarchy** describes the complete absence of organized government.

      {{check:0}}

      {{check:5}}

      ## Historical roots of limited government

      **Limited government** is the principle that even rulers and lawmakers must obey written laws and respect citizens' rights. The founders of the United States did not invent this idea from scratch—they borrowed and adapted earlier experiments that restrained absolute power.

      Why did American colonists rely on British legal documents even while protesting British taxes? Because English traditions like **Magna Carta (1215)** and the **English Bill of Rights (1689)** gave them established legal arguments against arbitrary rule.

      - **Ancient Athens (5th century BCE):** Practiced **direct democracy**, where eligible citizens (free adult men—not women, enslaved people, or noncitizens) debated and voted on laws directly in an assembly.
      - **Roman Republic (509–27 BCE):** Used a **representative republic** with elected officials, a Senate, written laws, and checks between branches so no single leader could seize total control.
      - **Magna Carta (1215):** English nobles forced King John to sign a charter stating that the king was not above the law and could not imprison free men without lawful judgment (**habeas corpus** and **due process** roots).
      - **Mayflower Compact (1620):** Pilgrims aboard the *Mayflower* signed an agreement to form a self-governing community and obey "just and equal laws" they passed together—an early model of **self-government**.
      - **English Bill of Rights (1689):** Required the monarch to get Parliament's consent to raise taxes or keep a peacetime army, and protected free debate in Parliament and trial by jury.

      {{check:1}}

      {{check:2}}

      ## Enlightenment ideas and the social contract

      The **Enlightenment** was a 17th- and 18th-century European intellectual movement that applied reason to politics and human rights. Thinkers such as **John Locke** argued that all people possess **natural rights** (life, liberty, and property) that no government grants and no ruler may legitimately take away.

      Why does Locke's **social contract** matter so much on the GED? Because it explains the logic of the American Revolution: people agree to form a government to protect their natural rights, so government gets its authority from the **consent of the governed**. If a government violates those rights, the people have the right to alter or replace it.

      ${P_DECLARATION}

      :::example Tracing Enlightenment ideas in the Declaration
      In the excerpt above, "endowed by their Creator with certain unalienable Rights" reflects **natural rights**. "Deriving their just powers from the consent of the governed" states the **social contract**. And "Right of the People to alter or to abolish it" applies Locke's conclusion when a ruler breaks that contract.
      :::

      {{check:3}}

      ## Returning to our opening question

      Look back at the country with a king, an elected parliament, and a prime minister chosen by the majority party. Because the monarch's role is ceremonial and elected lawmakers hold real governing power under a constitution, the country is a **constitutional monarchy** with a **parliamentary democracy**—not a dictatorship or absolute monarchy.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sFndSystems,
        stem: 'Sort each country description into the correct system of government.',
        items: [
          'A small council of military generals makes all national laws without elections.',
          'Voters elect a legislature, and the legislature\'s majority party selects the prime minister.',
          'A hereditary monarch has unlimited power to pass laws and imprison critics.'
        ],
        targets: [
          { label: 'Parliamentary democracy', answer: [1] },
          { label: 'Oligarchy', answer: [0] },
          { label: 'Absolute monarchy', answer: [2] }
        ],
        hint: 'Match who holds power: an elected legislature, a small ruling elite, or one unlimited hereditary ruler.',
        explain: 'A prime minister chosen by an elected legislature defines a **parliamentary democracy**; rule by a small elite of generals is an **oligarchy**; unlimited hereditary rule is an **absolute monarchy**.'
      },
      {
        type: 'mc', skill: sFndRoots,
        stem: 'Which historical document first established the English legal principle that even the monarch must obey the law and cannot imprison free people arbitrarily?',
        choices: ['The Mayflower Compact (1620)', 'Magna Carta (1215)', 'The Articles of Confederation (1781)', 'The Federalist Papers (1788)'],
        answer: 1,
        hint: 'Look for the 13th-century charter forced upon King John by English nobles.',
        coach: [
          'The Mayflower Compact created self-government for Pilgrims in 1620, centuries after English nobles first limited a king.',
          null,
          'The Articles of Confederation was the first U.S. national framework after independence, not an English charter.',
          'The Federalist Papers argued for ratifying the U.S. Constitution in 1787–1788.'
        ],
        explain: '**Magna Carta (1215)** limited King John\'s power and laid early foundations for the rule of law and due process.'
      },
      {
        type: 'mc', skill: sFndRoots,
        stem: 'A student claims, "Ancient Athens was just like the modern United States because every adult resident voted for representatives in Congress." What is the main flaw in this statement?',
        choices: [
          'Athens was ruled by an absolute monarch who appointed all assembly members.',
          'Athens copied its system directly from the U.S. Constitution.',
          'Athens had no written laws or civic courts of any kind.',
          'Athens was a direct democracy that restricted voting to free male citizens, not a universal representative republic.'
        ],
        answer: 3,
        hint: 'Check both how Athenians voted (directly vs. through representatives) and who was allowed to vote.',
        coach: [
          'Athenian democracy replaced monarchy with citizen assemblies.',
          'Ancient Athens existed over two thousand years before the U.S. Constitution.',
          'Athens actually had citizen juries and public laws; the error is about voting format and eligibility.',
          null
        ],
        explain: 'Ancient Athens practiced **direct democracy** (citizens voted on laws themselves) and excluded women, enslaved people, and noncitizens—so it was neither representative nor universal.'
      },
      {
        type: 'dropdown', skill: sFndEnlight, contextInLesson: true, stimulus: P_DECLARATION,
        stem: 'In the Declaration of Independence excerpt, "deriving their just powers from the consent of the governed" reflects the Enlightenment principle of [[0]], while "unalienable Rights" reflects [[1]].',
        blanks: [
          { options: ['absolute monarchy', 'the social contract', 'mercantilism'], answer: 1 },
          { options: ['natural rights', 'hereditary privilege', 'judicial review'], answer: 0 }
        ],
        hint: 'Consent of the governed is the agreement between people and government; unalienable rights are rights people are born with.',
        explain: '**The social contract** holds that government authority comes from the consent of the governed, and **natural rights** are unalienable rights every person possesses.'
      },
      {
        type: 'mc', skill: sFndSystems,
        stimulus: '**Practice civic profile (invented):** In the nation of Valoria, citizens elect 250 members to a National Assembly every four years. A constitution guarantees free speech and independent courts. A ceremonial queen signs bills passed by the Assembly, and the leader of the largest party serves as prime minister.',
        stem: 'Which term best describes Valoria\'s system of government?',
        choices: ['Constitutional monarchy with a parliamentary democracy', 'Direct democracy', 'Absolute monarchy', 'Authoritarian dictatorship'],
        answer: 0,
        hint: 'Notice that the queen is ceremonial while an elected parliament and prime minister govern under a constitution.',
        coach: [
          null,
          'Citizens elect 250 representatives to an Assembly instead of voting directly on every law.',
          'In an absolute monarchy, the monarch holds unlimited power rather than a ceremonial role.',
          'Free elections, a constitution, and independent courts contradict authoritarian dictatorship.'
        ],
        explain: 'A ceremonial monarch paired with an elected parliament and prime minister under a constitution defines a **constitutional monarchy with a parliamentary democracy**.'
      },
      {
        type: 'drag', skill: sFndSystems,
        stem: 'Match each country or legal description to the political system it illustrates.',
        items: [
          'Religious clerics govern according to sacred law as the nation\'s highest legal authority',
          'A single far-right ultranationalist dictator crushes rival parties and demands total loyalty to the state',
          'Hereditary titled nobles inherit seats and exclusive lawmaking power by noble birth',
          'All central governing institutions collapse, leaving no formal state laws or rulers'
        ],
        targets: [
          { label: 'Theocracy', answer: [0] },
          { label: 'Fascism (totalitarian)', answer: [1] },
          { label: 'Aristocracy', answer: [2] },
          { label: 'Anarchy', answer: [3] }
        ],
        hint: 'Match religious rule to theocracy, ultranationalist dictatorship to fascism, inherited noble class to aristocracy, and absence of government to anarchy.',
        explain: 'Clerical rule defines a **theocracy**; militant ultranationalist dictatorship defines **fascism**; rule by inherited noble rank defines **aristocracy**; and the absence of formal government defines **anarchy**.'
      }
    ],
    keyPoints: [
      'Check who actually holds power and whether leaders can be removed by free elections—not just a country\'s title.',
      'Direct democracies let citizens vote on laws themselves; representative democracies elect officials to make laws.',
      'Separate non-democratic and distinct systems clearly: aristocracy (hereditary nobles), theocracy (religious rule), authoritarian/totalitarian regimes (including fascism), and anarchy (no government).',
      'Magna Carta (1215), the Mayflower Compact (1620), and the English Bill of Rights (1689) built traditions of limited self-government.',
      'Enlightenment social contract theory states that governments exist by consent of the governed to protect natural rights.'
    ],
    quiz: [
      {
        type: 'mc', skill: sFndSystems, followUp: true,
        stimulus: '**Practice civic profile (invented):** In the Republic of Keldor, only members of a single ruling committee of 12 wealthy industrialists may run for office or vote on national budgets. Citizens cannot form rival political parties.',
        stem: 'Which system of government best fits Keldor?',
        choices: ['Direct democracy', 'Parliamentary democracy', 'Oligarchy', 'Constitutional monarchy'],
        answer: 2,
        hint: 'Ask how many people actually hold governing power in Keldor.',
        coach: [
          'In a direct democracy, citizens—not a 12-member committee—vote directly on laws.',
          'Parliamentary democracies rely on competitive elections and multiple parties.',
          null,
          'Keldor has no monarch and no democratic parliament.'
        ],
        explain: 'When a small elite group (12 wealthy industrialists) monopolizes political power, the system is an **oligarchy**.'
      },
      {
        type: 'mc', skill: sFndRoots, followUp: true,
        stimulus: '**Primary source excerpt · Mayflower Compact (November 11, 1620; public domain, modernized spelling):** "We... covenant and combine ourselves together into a civil body politic, for our better ordering and preservation... and by virtue hereof to enact, constitute, and frame such just and equal laws... as shall be thought most meet and convenient for the general good of the colony, unto which we promise all due submission and obedience."',
        prediction: 'Before looking at the choices, what democratic idea were the signers agreeing to create?',
        predictionHint: 'Notice who is making the laws and who promises to obey them.',
        stem: 'Which principle of American government is most clearly demonstrated by the Mayflower Compact?',
        choices: [
          'Separation of federal and state tax powers',
          'Judicial review of unconstitutional statutes',
          'Self-government based on mutual agreement of the governed',
          'Hereditary rule by a royal governor'
        ],
        answer: 2,
        hint: 'The signers agreed together to make and obey their own "just and equal laws."',
        coach: [
          'The Pilgrims were forming one local settlement, not a federal-state system.',
          'Judicial review developed much later under the U.S. Constitution (1803).',
          null,
          'The signers were agreeing among themselves rather than obeying a hereditary monarch\'s decrees.'
        ],
        explain: 'By pledging to enact and obey "just and equal laws" together, the Mayflower Compact modeled **self-government by mutual consent**.'
      },
      {
        type: 'mc', skill: sFndEnlight, followUp: true,
        stimulus: P_DECLARATION,
        stem: 'According to the Declaration of Independence excerpt, when do the people have the right to alter or abolish a government?',
        choices: [
          'Whenever the government becomes destructive of protecting people\'s unalienable rights',
          'Whenever a new monarch inherits the throne',
          'Every four years regardless of performance',
          'Only after a foreign nation approves the change'
        ],
        answer: 0,
        hint: 'Re-read the clause starting with "That whenever any Form of Government..."',
        coach: [
          null,
          'The excerpt does not mention royal inheritance as a trigger.',
          'The excerpt states a condition based on protecting rights, not a fixed four-year schedule.',
          'The text assigns this right to "the People," not a foreign power.'
        ],
        explain: 'The excerpt explicitly states that "whenever any Form of Government becomes destructive of these ends" (securing unalienable rights), the people have the right to alter or abolish it.'
      },
      {
        type: 'mc', skill: sFndSystems,
        stem: 'How is the chief executive typically chosen in a parliamentary democracy compared with a presidential democracy like the United States?',
        choices: [
          'In both systems, the monarch appoints the chief executive for life.',
          'In a parliamentary system, voters elect the prime minister on a separate national ballot.',
          'In a presidential system, the Supreme Court selects the president.',
          'In a parliamentary system, the majority party or coalition in the elected legislature chooses the prime minister.'
        ],
        answer: 3,
        hint: 'Think about the relationship between the legislature (parliament) and the prime minister.',
        coach: [
          'Democracies choose leaders through elections, not lifetime royal appointments.',
          'Separate executive elections describe a presidential system, not a parliamentary one.',
          'In the U.S. presidential system, voters choose electors who elect the president, not the Supreme Court.',
          null
        ],
        explain: 'In a **parliamentary democracy**, the prime minister comes from and is chosen by the majority party or coalition in the elected parliament.'
      },
      {
        type: 'mc', skill: sFndRoots,
        stem: 'Which contribution from the English Bill of Rights (1689) later appeared in the U.S. Constitution?',
        choices: [
          'Giving the king sole authority to suspend laws passed by Parliament',
          'Requiring legislative approval before raising taxes or maintaining a peacetime army',
          'Granting all power to a single unicameral assembly with no executive',
          'Eliminating trial by jury in criminal cases'
        ],
        answer: 1,
        hint: 'The 1689 Bill of Rights restricted the king and strengthened elected representatives.',
        coach: [
          'The English Bill of Rights explicitly banned the monarch from suspending laws without Parliament.',
          null,
          'The U.S. Constitution created a bicameral Congress and an independent executive.',
          'It protected trial by jury rather than eliminating it.'
        ],
        explain: 'The **English Bill of Rights (1689)** prohibited monarchs from taxing or keeping a peacetime army without Parliament\'s consent—powers the U.S. Constitution assigned to Congress.'
      },
      {
        type: 'dropdown', skill: sFndEnlight,
        stem: 'Enlightenment philosopher John Locke argued that governments are formed through a [[0]] to protect people\'s [[1]], such as life and liberty.',
        blanks: [
          { options: ['royal decree', 'social contract', 'trade embargo'], answer: 1 },
          { options: ['natural rights', 'divine right of kings', 'tariff schedules'], answer: 0 }
        ],
        hint: 'Match Locke\'s mutual-agreement term and his term for rights every human is born with.',
        explain: 'Locke\'s **social contract** theory explains that people consent to government in order to protect their **natural rights**.'
      },
      {
        type: 'mc', skill: sFndSystems,
        stimulus: '**Practice civic comparison (invented):** In **State M**, an authoritarian regime bans opposition parties yet leaves private shops, churches, and family choices mostly alone as long as citizens do not protest politics. In **State T**, the ruling party dictates what schools teach, monitors private messages, bans independent churches, and directs every newspaper and factory.',
        stem: 'Which pair correctly distinguishes **State M** from **State T**?',
        choices: [
          'State M is a direct democracy; State T is an aristocracy.',
          'State M is an authoritarian dictatorship; State T is a totalitarian regime.',
          'State M is a theocracy; State T is anarchy.',
          'Both states are constitutional monarchies.'
        ],
        answer: 1,
        hint: 'Recall the difference between suppressing political opposition only versus controlling every sphere of public and private life.',
        coach: [
          'Neither state allows free citizen voting or noble hereditary rule.',
          null,
          'Neither clerical rule nor absence of government fits State M or State T.',
          'Neither state has a monarch limited by a constitution.'
        ],
        explain: 'An **authoritarian** government blocks political rivals while leaving many daily spheres alone, whereas a **totalitarian** regime seeks total control over public and private life.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sFndSystems,
        stimulus: '**Practice civic profile (invented):** In the city-state of Maris, citizens gather every month to vote directly on zoning rules and tax rates without electing council members.',
        stem: 'Which form of government is Maris practicing?',
        choices: ['Representative republic', 'Constitutional monarchy', 'Oligarchy', 'Direct democracy'],
        answer: 3,
        hint: 'Notice whether citizens vote on rules themselves or through elected officials.',
        coach: [
          'A representative republic relies on elected officials rather than direct citizen votes on every rule.',
          'There is no monarch mentioned in Maris.',
          'An oligarchy limits power to a small elite, not all citizens.',
          null
        ],
        explain: 'When citizens vote directly on policies without elected intermediaries, the system is a **direct democracy**.'
      },
      {
        type: 'mc', skill: sFndSystems,
        stem: 'Which feature separates a constitutional monarchy from an absolute monarchy?',
        choices: [
          'An absolute monarchy forbids hereditary succession.',
          'A constitutional monarchy limits the monarch\'s power through a constitution and elected legislature.',
          'An absolute monarchy holds free parliamentary elections every two years.',
          'A constitutional monarchy has no written laws.'
        ],
        answer: 1,
        hint: 'Focus on the word "constitutional" versus "absolute."',
        coach: [
          'Both forms typically use hereditary monarchs; the difference is whether their power is limited.',
          null,
          'Free parliamentary elections that govern the state belong to constitutional democracies, not absolute monarchies.',
          'The exact opposite is true: a constitution sets written limits on power.'
        ],
        explain: 'In a **constitutional monarchy**, a constitution and elected legislature limit the monarch\'s authority, whereas an absolute monarch holds unchecked power.'
      },
      {
        type: 'mc', skill: sFndRoots,
        stem: 'Why do historians credit the Roman Republic as an influence on the U.S. Constitution?',
        choices: [
          'Rome granted voting rights to every resident regardless of status.',
          'Rome abolished all taxes and standing armies.',
          'Rome used elected representatives, a Senate, and checks among branches to prevent one-person rule.',
          'Rome was a parliamentary monarchy with a prime minister.'
        ],
        answer: 2,
        hint: 'Think of the structural features the U.S. borrowed—including the name of the upper house of Congress.',
        coach: [
          'Roman citizenship and voting were restricted, excluding women and enslaved people.',
          'Rome collected taxes and maintained a large army.',
          null,
          'The Roman Republic had no monarch or prime minister.'
        ],
        explain: 'The **Roman Republic** modeled representative government, a Senate, written laws, and divided powers designed to prevent tyranny.'
      },
      {
        type: 'fill', skill: sFndRoots,
        stem: 'What 1215 English charter forced King John to accept that even the monarch is subject to the law?',
        answer: ['Magna Carta', 'the Magna Carta'],
        hint: 'Its Latin name means "Great Charter."',
        explain: '**Magna Carta (1215)** established the principle that the ruler is bound by the rule of law.'
      },
      {
        type: 'mc', skill: sFndEnlight,
        stimulus: '**Practice civic essay excerpt (invented):** "No ruler owns the citizens of a nation. Officials hold office only as trustees hired by voters to safeguard equal rights and public safety."',
        stem: 'Which Enlightenment idea does this excerpt best express?',
        choices: ['Consent of the governed', 'Mercantilism', 'Divine right of kings', 'Absolute sovereignty'],
        answer: 0,
        hint: 'Focus on the idea that officials serve as "trustees hired by voters."',
        coach: [
          null,
          'Mercantilism is an economic policy about colonial trade, not political legitimacy.',
          'Divine right claims kings answer only to God, not to voters.',
          'Absolute sovereignty gives rulers unchecked authority.'
        ],
        explain: 'Describing officials as trustees hired by voters expresses **consent of the governed**—the core of the social contract.'
      },
      {
        type: 'mc', skill: sFndEnlight,
        stem: 'According to John Locke\'s social contract theory, what is the primary purpose of government?',
        choices: [
          'To protect individuals\' natural rights to life, liberty, and property',
          'To expand royal territory through conquest',
          'To ensure equal incomes for every citizen',
          'To eliminate all local laws and courts'
        ],
        answer: 0,
        hint: 'Recall why people agree to leave a state of nature and form a government under Locke\'s theory.',
        coach: [
          null,
          'Conquest serves monarchs, not the natural rights of citizens.',
          'Locke focused on protecting natural rights and property, not equalizing incomes.',
          'Locke viewed fair laws and impartial judges as essential to protecting rights.'
        ],
        explain: 'Locke argued that people form governments primarily to **protect their natural rights**—life, liberty, and property.'
      },
      {
        type: 'mc', skill: sFndSystems,
        stem: 'How does an **aristocracy** differ from a **theocracy**?',
        choices: [
          'An aristocracy is ruled by a hereditary noble class, whereas a theocracy is governed by religious leaders or sacred law.',
          'An aristocracy means zero government exists, whereas a theocracy elects a prime minister.',
          'Both systems ban all inherited titles and religious courts.',
          'An aristocracy requires every adult citizen to vote directly on every law.'
        ],
        answer: 0,
        hint: 'Look closely at *who* holds governing authority in each term.',
        coach: [
          null,
          'Absence of government is anarchy, not aristocracy.',
          'Aristocracy relies on hereditary noble rank, and theocracy relies on religious authority.',
          'Citizens voting directly on every law is direct democracy.'
        ],
        explain: '**Aristocracy** puts power in the hands of a hereditary noble elite, whereas a **theocracy** derives governing authority from religious leadership and sacred law.'
      },
      {
        type: 'mc', skill: sFndSystems,
        stem: 'Which political term describes a far-right dictatorial ideology—such as Benito Mussolini\'s regime in 1920s–1930s Italy—that glorifies the nation and military, suppresses opposition, and rejects individual democratic rights?',
        choices: ['Anarchy', 'Parliamentary democracy', 'Fascism', 'Direct democracy'],
        answer: 2,
        hint: 'Recall the authoritarian/totalitarian movement led by Mussolini and Hitler in interwar Europe.',
        coach: [
          'Anarchy is the absence of state authority, the opposite of an all-powerful nationalist state.',
          'Parliamentary democracies rely on competitive elections and opposition parties.',
          null,
          'Direct democracy places lawmaking directly in citizens\' hands.'
        ],
        explain: '**Fascism** combines ultranationalism, military glorification, and one-party dictatorship that crushes dissent.'
      }
    ]
  });

  /* ======================================================================
     LESSON 2: ss-constitution — The Constitution and Its Principles (25m)
     ====================================================================== */
  const sConArticles = 'Explain why the Constitution replaced the Articles';
  const sConPrinciples = 'Apply constitutional principles to civic scenarios';
  const sConAmend = 'Trace the formal amendment process';

  L({
    id: 'ss-constitution',
    guided: true,
    objectives: [
      'Compare the weaknesses of the Articles of Confederation with the powers created by the U.S. Constitution',
      'Identify popular sovereignty, limited government, rule of law, separation of powers, checks and balances, and the Supremacy Clause',
      'Explain how the Constitution is amended under Article V and how the Necessary and Proper Clause allows flexibility'
    ],
    examples: {
      [sConArticles]: 'From the Articles of Confederation to the Constitution',
      [sConPrinciples]: 'Core principles of the Constitution',
      [sConAmend]: 'Amending and adapting the Constitution'
    },
    body: `
      **Quick check** · Under the Articles of Confederation, Congress had no power to tax states directly—it could only request contributions. What problem would that cause right after a costly war?

      :::solution Check your answer
      The national government could not reliably **pay off war debts or fund defense**, because states could ignore requests for money.
      :::

      Suppose a state legislature passes a law declaring that federal safety standards do not apply to factories inside its borders, while a citizen group argues that the President can veto a proposed constitutional amendment to stop it. How does the U.S. Constitution actually answer both claims? Keep those two questions in mind as we examine the charter written in 1787.

      :::solution Check your hunch
      Neither claim matches the Constitution: the **Supremacy Clause (Article VI)** makes valid federal law supreme over conflicting state law, and **Article V** gives the President no formal veto over constitutional amendments.
      :::

      If you watch the video, listen for how separation of powers and checks and balances work together to prevent abuse.

      {{video}}

      ## From the Articles of Confederation to the Constitution

      The **Articles of Confederation (1781–1789)** was the first national framework of the United States, designed to keep most power in the hands of the 13 individual states. Because colonists had just rebelled against a powerful king, they deliberately made the national government weak—so weak that it could not tax, regulate trade between states, or enforce its own laws.

      Why did delegates meet in Philadelphia in 1787 to write a brand-new Constitution instead of simply patching the Articles? Because amending the Articles required **all 13 states** to agree, and economic crises like Shays' Rebellion showed that the national government needed real authority to collect taxes, maintain order, and unify commerce.

      ${articlesVsConstTable}

      {{check:0}}

      ## Core principles of the Constitution

      **Constitutional principles** are the foundational rules built into the 1787 framework to balance two goals at once: giving government enough power to function while stopping any leader or branch from becoming a tyrant.

      Why did the framers open with *"We the People"* in the Preamble? Because under **popular sovereignty**, ultimate political authority belongs to the people, not to a monarch or to individual state governments acting alone.

      ${P_PREAMBLE}

      Six core principles appear repeatedly on the GED:
      - **Popular sovereignty:** Government power comes from the people.
      - **Limited government & rule of law:** Government may exercise only powers granted by the Constitution, and every official—including the President—must obey the law.
      - **Separation of powers:** National power is divided among three distinct branches: **Legislative** (makes laws), **Executive** (enforces laws), and **Judicial** (interprets laws).
      - **Checks and balances:** Each branch can restrain the other two so no single branch dominates.
      - **Federalism:** Power is shared between the national government and state governments.
      - **Supremacy Clause (Article VI):** When a valid federal law or the Constitution conflicts with a state law, federal law prevails.

      ${P_FED51}

      :::example Reading Madison's argument in Federalist No. 51
      Madison says a government must first "control the governed" (have enough strength to keep order, unlike the Articles) and next "oblige it to control itself" (use **separation of powers** and **checks and balances** to restrain officials).
      :::

      {{check:1}}

      {{check:2}}

      ## Amending and adapting the Constitution

      An **amendment** is a formal written change or addition to the Constitution. The framers made the amendment process under **Article V** deliberately demanding so the Constitution would stay stable, yet possible to update as the nation changed (unlike the Articles' impossible 13-of-13 rule).

      Why does the Constitution also remain workable after more than two centuries with only 27 amendments? Because its language is a broad framework, and the **Necessary and Proper Clause** (Article I, Section 8—often called the **Elastic Clause**) lets Congress pass laws needed to carry out its listed powers. Debates over **strict construction** (reading powers narrowly) versus **loose construction** (reading implied powers broadly) have shaped American law since the 1790s.

      **Article V Formal Amendment Process (two steps):**
      1. **Proposal:** Either by a **2/3 vote** in both houses of Congress (used for all 27 amendments so far), OR by a national convention called by Congress at the request of **2/3 of state legislatures** (never yet used).
      2. **Ratification:** Either by **3/4 of state legislatures** (38 of 50 states today), OR by special ratifying conventions in **3/4 of states** (used once, for the 21st Amendment).

      Notice who is *not* in Article V: the **President does not sign or veto constitutional amendments**.

      {{check:3}}

      ## Returning to our opening questions

      Now revisit the two claims from the opening:
      1. Can a state declare federal safety laws invalid inside its borders? **No**—the **Supremacy Clause** makes valid federal laws supreme over conflicting state laws.
      2. Can the President veto a proposed constitutional amendment? **No**—Article V requires supermajorities in Congress (2/3) and the states (3/4), with no presidential veto.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sConArticles, contextInLesson: true, stimulus: articlesVsConstTable,
        stem: 'Based on the comparison table, why was it nearly impossible to fix financial problems under the Articles of Confederation?',
        choices: [
          'Only 9 states were allowed to print their own money.',
          'The U.S. Supreme Court struck down every state tariff.',
          'Congress could not levy taxes directly, and amending the Articles required all 13 states to agree.',
          'The President repeatedly vetoed tax bills passed by Congress.'
        ],
        answer: 2,
        hint: 'Check both the Taxation row and the Amending the charter row for the Articles.',
        coach: [
          'The table notes states set their own currencies, not a 9-state cap.',
          'There was no national court system under the Articles.',
          null,
          'Look at the Executive branch row: there was no President under the Articles.'
        ],
        explain: 'Under the Articles, Congress lacked taxing power and needed **unanimous consent (13 of 13 states)** to amend the charter, blocking financial reforms.'
      },
      {
        type: 'mc', skill: sConPrinciples, contextInLesson: true, stimulus: P_FED51,
        stem: 'In The Federalist No. 51, what constitutional design feature is James Madison defending when he says you must "oblige [the government] to control itself"?',
        choices: [
          'Unanimous state consent for all federal taxes',
          'Internal checks and balances across separated branches',
          'Abolishing all laws because citizens will govern themselves',
          'Giving the executive branch unchecked emergency power'
        ],
        answer: 1,
        hint: 'Ask how a government made of imperfect humans ("not angels") can restrain its own officials.',
        coach: [
          'Unanimous state consent was a weakness of the Articles Madison wanted to replace.',
          null,
          'Madison explicitly says "if men were angels, no government would be necessary," meaning government IS necessary.',
          'Unchecked executive power would destroy internal controls rather than create them.'
        ],
        explain: 'Madison argued that **separation of powers and checks and balances** force government branches to control one another.'
      },
      {
        type: 'drag', skill: sConPrinciples,
        stem: 'Match each civic scenario to the constitutional principle it demonstrates.',
        items: [
          'A federal court strikes down a state law that conflicts with a valid federal civil rights act.',
          'A governor is prosecuted in court for taking bribes, just like any private citizen.',
          'The opening phrase "We the People" declares that authority comes from citizens.'
        ],
        targets: [
          { label: 'Popular sovereignty', answer: [2] },
          { label: 'Rule of law', answer: [1] },
          { label: 'Supremacy Clause', answer: [0] }
        ],
        hint: 'Link "We the People" to popular sovereignty, holding officials legally accountable to rule of law, and federal-over-state conflict to the Supremacy Clause.',
        explain: '"We the People" expresses **popular sovereignty**; prosecuting an official shows **rule of law**; federal law overriding conflicting state law applies the **Supremacy Clause**.'
      },
      {
        type: 'dropdown', skill: sConAmend,
        stem: 'Under Article V, all 27 constitutional amendments so far were proposed by a [[0]] vote in both houses of Congress and ratified by [[1]] of the states.',
        blanks: [
          { options: ['simple majority', 'two-thirds (2/3)', 'unanimous'], answer: 1 },
          { options: ['half (1/2)', 'two-thirds (2/3)', 'three-fourths (3/4)'], answer: 2 }
        ],
        hint: 'Proposal requires a 2/3 supermajority in Congress; ratification requires an even higher fraction of states.',
        explain: 'Article V requires a **two-thirds (2/3)** vote in both houses of Congress to propose an amendment and **three-fourths (3/4)** of the states to ratify it.'
      },
      {
        type: 'mc', skill: sConAmend,
        stem: 'A commentator says, "Even if two-thirds of Congress and 40 states approve a constitutional amendment, the President can still kill it with a veto." Why is this claim incorrect?',
        choices: [
          'Amendments require 45 states before reaching the President\'s desk.',
          'The President can veto amendments only during an election year.',
          'Only the Supreme Court can veto a constitutional amendment.',
          'Article V gives the President no formal role in signing or vetoing constitutional amendments.'
        ],
        answer: 3,
        hint: 'Compare how ordinary laws are passed (Article I) with how amendments are ratified (Article V).',
        coach: [
          'Three-fourths of 50 states is 38 states, and amendments never go to the President for a veto.',
          'Article V does not include any election-year veto rule.',
          'The Supreme Court does not veto constitutional amendments either.',
          null
        ],
        explain: 'Under **Article V**, constitutional amendments bypass the President—once proposed by 2/3 of Congress and ratified by 3/4 of states (38 of 50), an amendment takes effect without presidential signature.'
      }
    ],
    keyPoints: [
      'The Constitution replaced the weak Articles of Confederation by adding federal taxing power, interstate commerce regulation, an executive, and national courts.',
      'Core principles—popular sovereignty, rule of law, separation of powers, checks and balances, federalism, and the Supremacy Clause—balance effectiveness with restraint.',
      'Article V requires 2/3 of Congress (or a state-called convention) to propose an amendment and 3/4 of states to ratify it; the President has no veto.',
      'The Necessary and Proper Clause gives Congress implied powers to carry out its enumerated duties.'
    ],
    quiz: [
      {
        type: 'mc', skill: sConArticles, followUp: true,
        stimulus: '**Practice historical summary:** In 1786, indebted farmers in western Massachusetts shut down county courts in Shays\' Rebellion. Because the Confederation Congress lacked funds and authority to raise a national force quickly, state leaders had to fund a militia privately.',
        prediction: 'Before reading the choices, what weakness of the Articles of Confederation did this event highlight?',
        predictionHint: 'Notice what the national Congress lacked the power to do.',
        stem: 'How did events like Shays\' Rebellion influence the Constitutional Convention of 1787?',
        choices: [
          'They convinced delegates to abolish all state militias permanently.',
          'They showed that the national government needed stronger powers to tax and maintain domestic order.',
          'They led delegates to require unanimous approval from all 13 states for every federal law.',
          'They persuaded delegates to restore British colonial rule.'
        ],
        answer: 1,
        hint: 'Connect the national government\'s inability to fund or raise forces to the Preamble goal "insure domestic Tranquility."',
        coach: [
          'The Constitution preserved state militias rather than abolishing them.',
          null,
          'The Articles already required unanimous consent for amendments, which was part of the problem.',
          'Delegates aimed to strengthen American self-government, not return to Britain.'
        ],
        explain: 'Shays\' Rebellion convinced leaders that the Articles were too weak to keep order or raise revenue, driving them to write a stronger **Constitution**.'
      },
      {
        type: 'mc', skill: sConPrinciples, followUp: true,
        stimulus: P_PREAMBLE,
        stem: 'Which phrase in the Preamble best reflects the principle of popular sovereignty?',
        choices: [
          '"insure domestic Tranquility"',
          '"establish Justice"',
          '"provide for the common defence"',
          '"We the People of the United States"'
        ],
        answer: 3,
        hint: 'Popular sovereignty means government power comes from the citizens themselves.',
        coach: [
          '"Domestic Tranquility" refers to internal peace and order.',
          '"Establish Justice" refers to fair courts and laws.',
          '"Common defence" describes a goal of government (security), not the source of its authority.',
          null
        ],
        explain: '**"We the People of the United States"** declares that the citizens—not kings or states alone—are the source of constitutional authority.'
      },
      {
        type: 'mc', skill: sConAmend, followUp: true,
        stem: 'Why did the framers include the Necessary and Proper Clause (Article I, Section 8) in the Constitution?',
        choices: [
          'To let Congress pass laws needed to carry out its listed powers as new issues arise',
          'To allow states to ignore federal laws they consider unnecessary',
          'To let the President amend the Constitution without state approval',
          'To require every federal law to expire after ten years'
        ],
        answer: 0,
        hint: 'Think about why it is also nicknamed the "Elastic Clause."',
        coach: [
          null,
          'The Supremacy Clause forbids states from ignoring valid federal laws.',
          'Article V governs amendments, and the President cannot amend the Constitution.',
          'The clause deals with implied legislative powers, not expiration dates.'
        ],
        explain: 'The **Necessary and Proper Clause** grants Congress implied powers so it can adapt to new circumstances while carrying out its enumerated duties.'
      },
      {
        type: 'fill', skill: sConAmend,
        stem: 'With 50 states in the United States today, what is the minimum number of states (three-fourths, rounded up to a whole state) required to ratify a constitutional amendment?',
        answer: [38],
        hint: 'Calculate 3/4 of 50 (37.5) and round up because a fraction of a state cannot ratify.',
        explain: 'Three-fourths of 50 is 37.5, so at least **38 states** must ratify an amendment.'
      },
      {
        type: 'mc', skill: sConPrinciples,
        stimulus: '**Practice civic scenario (invented):** A state passes a law setting a $6.00 minimum wage for all workers. A federal statute sets a $7.25 national minimum wage for covered workers.',
        stem: 'Under which constitutional provision must covered employers in that state pay at least the federal $7.25 rate?',
        choices: ['The Preamble', 'The Third Amendment', 'The Supremacy Clause (Article VI)', 'The Tenth Amendment'],
        answer: 2,
        hint: 'Which clause resolves direct conflicts between valid federal law and state law?',
        coach: [
          'The Preamble states broad goals rather than resolving federal-state legal conflicts.',
          'The Third Amendment addresses quartering soldiers in private homes.',
          null,
          'The Tenth Amendment reserves unlisted powers to the states; it does not let states override valid federal statutes.'
        ],
        explain: 'The **Supremacy Clause (Article VI)** establishes that valid federal laws take precedence over conflicting state laws.'
      },
      {
        type: 'mc', skill: sConArticles,
        stem: 'Which power did Congress gain under the U.S. Constitution that it lacked under the Articles of Confederation?',
        choices: [
          'The power to declare war',
          'The power to send ambassadors abroad',
          'The power to regulate interstate commerce and levy taxes',
          'The power to sign treaties with foreign nations'
        ],
        answer: 2,
        hint: 'The Confederation Congress could conduct war and diplomacy, but it lacked two vital economic powers.',
        coach: [
          'Congress already had the power to declare war under the Articles.',
          'Sending ambassadors was already allowed under the Articles.',
          null,
          'Making treaties was already permitted under the Articles.'
        ],
        explain: 'Under the Articles, Congress lacked the power to **tax** and to **regulate interstate commerce**—both were added in the 1787 Constitution.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sConArticles,
        stem: 'Why did states impose competing tariffs on each other\'s goods during the 1780s under the Articles of Confederation?',
        choices: [
          'The national Congress lacked authority to regulate interstate trade.',
          'The President ordered states to raise tariffs.',
          'The Supreme Court banned free trade between states.',
          'The Articles prohibited all foreign trade.'
        ],
        answer: 0,
        hint: 'Recall which branches and trade powers were missing under the Articles.',
        coach: [
          null,
          'There was no President under the Articles of Confederation.',
          'There was no national Supreme Court under the Articles.',
          'The problem was Congress\'s lack of trade authority, not a ban on foreign trade.'
        ],
        explain: 'Because the Articles gave Congress **no power to regulate interstate commerce**, individual states taxed neighboring states\' goods.'
      },
      {
        type: 'mc', skill: sConArticles,
        stem: 'How many of the 13 states had to approve an amendment to the Articles of Confederation?',
        choices: ['7 states', '9 states', '10 states', 'All 13 states'],
        answer: 3,
        hint: 'Remember why fixing the Articles proved practically impossible.',
        coach: [
          'A simple majority of 7 was not enough under the Articles.',
          'Nine states were needed to pass major laws, not to amend the charter.',
          'Ten states is roughly three-fourths, which became the Constitution\'s rule later.',
          null
        ],
        explain: 'Amending the Articles required **unanimous approval (all 13 states)**, so a single state could block any reform.'
      },
      {
        type: 'mc', skill: sConPrinciples,
        stem: 'A mayor argues that because she won a landslide election, local police cannot investigate her for misusing city funds. Which constitutional principle directly refutes her claim?',
        choices: ['Popular sovereignty', 'Rule of law', 'Electoral College', 'Elastic Clause'],
        answer: 1,
        hint: 'Which principle says no government official is above the law?',
        coach: [
          'Popular sovereignty means voters choose officials, not that elected leaders are immune from criminal law.',
          null,
          'The Electoral College elects the President, not city mayors.',
          'The Elastic Clause addresses Congress\'s implied powers.'
        ],
        explain: '**Rule of law** means every person—including elected leaders—is accountable under the law.'
      },
      {
        type: 'mc', skill: sConPrinciples,
        stem: 'Dividing national authority among Congress, the President, and the federal courts is known as what principle?',
        choices: ['Direct democracy', 'Unitary government', 'Judicial supremacy', 'Separation of powers'],
        answer: 3,
        hint: 'Focus on the act of splitting lawmaking, enforcement, and interpretation into three distinct branches.',
        coach: [
          'Direct democracy refers to citizens voting directly on laws.',
          'A unitary government concentrates power in one central authority without federal-state sharing.',
          'Judicial supremacy would place one branch above the others rather than dividing power.',
          null
        ],
        explain: '**Separation of powers** divides legislative, executive, and judicial functions among three independent branches.'
      },
      {
        type: 'mc', skill: sConAmend,
        stem: 'What fraction of both houses of Congress is required to propose a constitutional amendment?',
        choices: ['Simple majority (more than half)', 'Two-thirds (2/3)', 'Three-fourths (3/4)', 'Unanimous (100%)'],
        answer: 1,
        hint: 'Proposal in Congress requires a supermajority, though slightly lower than the 3/4 needed for state ratification.',
        coach: [
          'A simple majority passes ordinary bills, not constitutional amendments.',
          null,
          'Three-fourths is the fraction of states required to ratify, not Congress\'s proposal threshold.',
          'Unanimous consent was the Articles of Confederation rule, not Article V.'
        ],
        explain: 'Article V requires a **two-thirds (2/3)** vote in both the House and the Senate to propose an amendment.'
      },
      {
        type: 'mc', skill: sConAmend,
        stem: 'A debate erupts over whether Congress may charter a national agency not specifically named in the Constitution to carry out its power to regulate interstate commerce. Supporters of the agency are relying on which clause?',
        choices: ['The Twenty-Second Amendment', 'The Second Amendment', 'The Necessary and Proper Clause', 'The Full Faith and Credit Clause'],
        answer: 2,
        hint: 'Which Article I clause grants Congress implied powers to carry out its listed duties?',
        coach: [
          'The Twenty-Second Amendment sets presidential term limits.',
          'The Second Amendment concerns the right to keep and bear arms.',
          null,
          'Full Faith and Credit requires states to respect each other\'s public records and court rulings.'
        ],
        explain: 'The **Necessary and Proper Clause** allows Congress to pass laws implied by and useful for carrying out its enumerated powers.'
      }
    ]
  });

  /* ======================================================================
     LESSON 3: ss-rights — The Bill of Rights and Later Amendments (20m)
     ====================================================================== */
  const sRigBor = 'Identify protections in the Bill of Rights';
  const sRigRecon = 'Explain the Reconstruction Amendments and equal protection';
  const sRigVote = 'Trace amendments expanding voting and civic rights';

  L({
    id: 'ss-rights',
    guided: true,
    objectives: [
      'Identify key freedoms and rights of the accused in the First, Fourth, Fifth, Sixth, and Eighth Amendments',
      'Explain how the Thirteenth, Fourteenth, and Fifteenth Amendments reshaped citizenship, due process, and equal protection',
      'Trace how the Nineteenth, Twenty-Fourth, and Twenty-Sixth Amendments expanded voting rights'
    ],
    examples: {
      [sRigBor]: 'The Bill of Rights and individual liberties',
      [sRigRecon]: 'The Reconstruction Amendments',
      [sRigVote]: 'Amendments that expanded voting and democracy'
    },
    body: `
      **Quick check** · Which five freedoms are protected by the **First Amendment**? Try to name at least three before checking.

      :::solution Check your list
      The First Amendment protects five freedoms: **religion, speech, press, peaceful assembly, and petitioning the government**. (Notice that voting rights and gun ownership are in *other* amendments, not the First.)
      :::

      Suppose a city council passes an ordinance banning peaceful sidewalk demonstrations outside City Hall because officials dislike the protesters' message. Later, a resident asks why a state or city must obey the First Amendment if the text begins *"Congress shall make no law..."* How do the Bill of Rights and the Fourteenth Amendment work together to answer that?

      :::solution Check your hunch
      The **First Amendment** protects peaceful assembly and speech against federal restriction, and the **Fourteenth Amendment (1868)** extended due process and core constitutional protections to limit **state and local governments** as well.
      :::

      If you watch the video, listen for why Anti-Federalists insisted on adding a Bill of Rights before ratifying the Constitution.

      {{video}}

      ## The Bill of Rights and individual liberties

      The **Bill of Rights** is the name for the first ten amendments to the U.S. Constitution, ratified in 1791 to protect individual liberties and limit federal power. Anti-Federalists worried the new national government would abuse citizens' rights unless those protections were written explicitly into the Constitution.

      Why read the exact wording of an amendment before jumping to a conclusion? Because common GED distractors slip a right from one amendment (such as the Second Amendment's right to bear arms or the Nineteenth Amendment's right to vote) into a question about the First Amendment.

      ${P_AMEND1}

      **Key Bill of Rights Protections Tested on the GED:**
      - **1st Amendment:** Freedom of religion (no government-established religion + free exercise), speech, press, peaceful assembly, and petition.
      - **2nd Amendment:** Right to keep and bear arms.
      - **4th Amendment:** Protection against unreasonable searches and seizures; warrants require probable cause.
      - **5th Amendment:** Due process of law (federal), protection against self-incrimination ("pleading the Fifth"), no double jeopardy (being tried twice for the same crime after acquittal), and fair compensation if government takes private property (eminent domain).
      - **6th Amendment:** Right to a speedy, public jury trial in criminal cases, to know the charges, to confront witnesses, and to have legal counsel (a lawyer).
      - **8th Amendment:** No excessive bail or fines, and no cruel and unusual punishment.
      - **10th Amendment:** Powers not delegated to the federal government are reserved to the states or the people.

      {{check:0}}

      {{check:1}}

      ## The Reconstruction Amendments

      The **Reconstruction Amendments**—the **13th, 14th, and 15th Amendments**, ratified between 1865 and 1870 after the Civil War—abolished slavery and redefined citizenship and civil rights nationwide.

      Why was the **14th Amendment** such a turning point in constitutional law? Because the original Bill of Rights restricted only the *federal* government. The 14th Amendment explicitly barred **states** from denying any person **due process of law** or **equal protection of the laws**, which later allowed federal courts to apply Bill of Rights protections against state and local abuses.

      ${P_AMEND14}

      - **13th Amendment (1865):** Abolished slavery and involuntary servitude throughout the United States, *"except as a punishment for crime whereof the party shall have been duly convicted."*
      - **14th Amendment (1868):** Established birthright and naturalized citizenship, and barred states from denying due process or equal protection of the laws.
      - **15th Amendment (1870):** Prohibited denying the right to vote based on *"race, color, or previous condition of servitude."* (In practice, many states later used poll taxes and literacy tests to block Black voters until federal enforcement laws in the 1960s.)

      {{check:2}}

      ## Amendments that expanded voting and democracy

      A **voting-rights amendment** removes a legal barrier that previously excluded a group of citizens from the ballot box. Tracking these amendments chronologically shows how American democracy gradually broadened over two centuries.

      Why did expanding the vote require constitutional amendments and later federal enforcement laws? Because states controlled most voter eligibility rules, so national standards had to be written directly into the Constitution.

      | Amendment | Year | What it changed |
      |---|---:|---|
      | **15th** | 1870 | Barred denying the vote based on race, color, or previous servitude |
      | **17th** | 1913 | Established direct election of U.S. Senators by voters (instead of state legislatures) |
      | **19th** | 1920 | Guaranteed women's right to vote nationwide |
      | **22nd** | 1951 | Limited the President to two elected terms |
      | **24th** | 1964 | Banned poll taxes in federal elections |
      | **26th** | 1971 | Lowered the national voting age from 21 to 18 (during the Vietnam War draft) |

      {{check:3}}

      ## Returning to our opening question

      If a city council bans peaceful sidewalk demonstrations because officials dislike the protesters' message, it violates **First Amendment** rights to speech and peaceful assembly—and those protections bind the city and state through the **Fourteenth Amendment's** Due Process Clause.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sRigBor, contextInLesson: true, stimulus: P_AMEND1,
        stem: 'Which right is NOT listed in the First Amendment excerpt?',
        choices: [
          'Protection against unreasonable police searches',
          'The right to petition the government',
          'Freedom of the press',
          'The right to peaceably assemble'
        ],
        answer: 0,
        hint: 'Check each choice directly against the five freedoms named in the excerpt.',
        coach: [
          null,
          '"To petition the Government for a redress of grievances" is at the end of the excerpt.',
          '"Freedom... of the press" is explicitly listed in the excerpt.',
          '"Right of the people peaceably to assemble" is explicitly listed.'
        ],
        explain: 'Protection against unreasonable searches and seizures is in the **Fourth Amendment**, not the First Amendment.'
      },
      {
        type: 'drag', skill: sRigBor,
        stem: 'Match each legal safeguard to the Bill of Rights amendment that guarantees it.',
        items: [
          'Police must obtain a warrant based on probable cause before searching a home.',
          'A defendant in a criminal trial has the right to a lawyer and a speedy jury trial.',
          'A person acquitted of a crime cannot be tried again for the exact same offense.'
        ],
        targets: [
          { label: 'Fourth Amendment', answer: [0] },
          { label: 'Fifth Amendment', answer: [2] },
          { label: 'Sixth Amendment', answer: [1] }
        ],
        hint: 'Match searches to the 4th, double jeopardy to the 5th, and counsel/jury trial to the 6th.',
        explain: 'Warrants for searches belong to the **4th Amendment**; protection against double jeopardy belongs to the **5th Amendment**; right to counsel and a speedy jury trial belong to the **6th Amendment**.'
      },
      {
        type: 'mc', skill: sRigRecon, contextInLesson: true, stimulus: P_AMEND14,
        stem: 'How did the Fourteenth Amendment change the relationship between the U.S. Constitution and state governments?',
        choices: [
          'It barred states from denying any person due process of law or equal protection of the laws.',
          'It gave states the power to cancel federal citizenship.',
          'It abolished state legislatures and merged all states into one district.',
          'It applied only to federal courts and left state laws untouched.'
        ],
        answer: 0,
        hint: 'Look at the repeated words "No State shall..." in Section 1.',
        coach: [
          null,
          'Section 1 guarantees citizenship to all persons born or naturalized in the U.S. and forbids states from abridging it.',
          'States kept their legislatures; they simply had to respect constitutional due process and equal protection.',
          'The text specifically begins "No State shall...", directly restricting state governments.'
        ],
        explain: 'The **Fourteenth Amendment** directly restricted states by requiring them to uphold **due process** and **equal protection of the laws**.'
      },
      {
        type: 'dropdown', skill: sRigVote,
        stem: 'The [[0]] guaranteed women the right to vote in 1920, and the [[1]] lowered the voting age to 18 in 1971.',
        blanks: [
          { options: ['15th Amendment', '19th Amendment', '22nd Amendment'], answer: 1 },
          { options: ['17th Amendment', '24th Amendment', '26th Amendment'], answer: 2 }
        ],
        hint: 'Match 1920 women\'s suffrage and 1971 youth voting during the Vietnam era.',
        explain: 'The **19th Amendment (1920)** secured women\'s suffrage, and the **26th Amendment (1971)** lowered the voting age to 18.'
      },
      {
        type: 'mc', skill: sRigBor,
        stimulus: '**Practice civic scenario (invented):** A town ordinance bans residents from holding a quiet, peaceful rally on the public plaza outside Town Hall to protest a proposed utility fee.',
        stem: 'Which two First Amendment freedoms does this ordinance most directly restrict?',
        choices: [
          'Right to bear arms and freedom of the press',
          'Protection against self-incrimination and excessive bail',
          'Freedom of speech and the right to peaceably assemble and petition',
          'Free exercise of religion and trial by jury'
        ],
        answer: 2,
        hint: 'Look at what the residents are doing: gathering peacefully in public to express opposition to a government policy.',
        coach: [
          'Neither firearms nor newspapers are involved in this scenario.',
          'Self-incrimination (5th) and excessive bail (8th) apply to criminal proceedings.',
          null,
          'Trial by jury is a Sixth Amendment right, and the rally is not a religious service.'
        ],
        explain: 'Banning a peaceful public protest over a town policy restricts **freedom of speech**, **peaceable assembly**, and **petitioning the government** under the First Amendment.'
      }
    ],
    keyPoints: [
      'The First Amendment protects religion, speech, press, peaceful assembly, and petition—not voting or criminal trial rights.',
      'The 4th, 5th, 6th, and 8th Amendments protect privacy, due process, legal counsel, jury trials, and fair punishment.',
      'The 13th, 14th, and 15th Amendments ended slavery, guaranteed citizenship and equal protection against states, and barred racial voting bans.',
      'Later amendments (17th, 19th, 24th, 26th) broadened democracy by adding direct Senate elections, women\'s suffrage, poll-tax bans, and voting at age 18.'
    ],
    quiz: [
      {
        type: 'mc', skill: sRigBor, followUp: true,
        stimulus: '**Practice legal scenario (invented):** Without a warrant or emergency, police enter a homeowner\'s locked garage and seize private papers to look for possible evidence of an unrelated crime.',
        stem: 'Which amendment most directly protects the homeowner against this search?',
        choices: ['First Amendment', 'Fourth Amendment', 'Sixth Amendment', 'Eighth Amendment'],
        answer: 1,
        hint: 'Which amendment guards against unreasonable searches and seizures?',
        coach: [
          'The First Amendment covers expression and religion, not police searches.',
          null,
          'The Sixth Amendment covers trial rights like counsel and a jury.',
          'The Eighth Amendment covers bail and punishment after arrest or conviction.'
        ],
        explain: 'The **Fourth Amendment** protects people from unreasonable searches and seizures without a warrant based on probable cause.'
      },
      {
        type: 'mc', skill: sRigRecon, followUp: true,
        stimulus: '**Primary source excerpt · Thirteenth Amendment, Section 1 (1865; public domain):** "Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction."',
        prediction: 'Before looking at the choices, notice the qualifying phrase in the middle of the sentence. What exception does it leave open?',
        predictionHint: 'Read the words right after "except as..."',
        stem: 'According to the exact text of the Thirteenth Amendment, what exception did it permit?',
        choices: [
          'Only federal territories were covered by the ban.',
          'Private plantations were exempt if they paid taxes.',
          'States could keep slavery for ten more years.',
          'Involuntary servitude remained permitted as punishment for a crime after lawful conviction.'
        ],
        answer: 3,
        hint: 'Match the choice directly to the "except as..." clause in the text.',
        coach: [
          'The text applies to "the United States, or any place subject to their jurisdiction."',
          'No tax exemption appears in the amendment.',
          'There is no ten-year phase-out in the text.',
          null
        ],
        explain: 'The Thirteenth Amendment abolished slavery nationwide while including an explicit exception for **punishment for a crime** after due conviction.'
      },
      {
        type: 'mc', skill: sRigVote, followUp: true,
        stimulus: '**Historical context:** During the 1960s, eighteen-year-old citizens could be drafted to fight in the Vietnam War, yet in most states they could not legally vote until age 21.',
        stem: 'Which constitutional amendment directly addressed this gap?',
        choices: ['Nineteenth Amendment', 'Twenty-Sixth Amendment', 'Twenty-Fourth Amendment', 'Twenty-Second Amendment'],
        answer: 1,
        hint: 'Recall the 1971 amendment summed up by the slogan "old enough to fight, old enough to vote."',
        coach: [
          'The 19th Amendment (1920) granted women\'s suffrage.',
          null,
          'The 24th Amendment (1964) banned poll taxes in federal elections.',
          'The 22nd Amendment (1951) limited presidents to two elected terms.'
        ],
        explain: 'The **Twenty-Sixth Amendment (1971)** lowered the national voting age to 18.'
      },
      {
        type: 'mc', skill: sRigBor,
        stem: 'During a criminal trial, a witness declines to answer a question because the answer could expose them to criminal prosecution. Which amendment protects this right against self-incrimination?',
        choices: ['Eighth Amendment', 'Tenth Amendment', 'Second Amendment', 'Fifth Amendment'],
        answer: 3,
        hint: 'Think of the everyday phrase "pleading the ___."',
        coach: [
          'The Eighth Amendment bans excessive bail and cruel and unusual punishment.',
          'The Tenth Amendment reserves unlisted powers to states and the people.',
          'The Second Amendment addresses bearing arms.',
          null
        ],
        explain: 'The **Fifth Amendment** protects individuals from being forced to testify against themselves.'
      },
      {
        type: 'mc', skill: sRigVote,
        stem: 'Why did the Twenty-Fourth Amendment (1964) ban poll taxes in federal elections?',
        choices: [
          'Poll taxes had been used to prevent low-income and Black citizens from voting.',
          'Poll taxes paid for presidential campaigns.',
          'Poll taxes only applied to citizens under age 21.',
          'Poll taxes were required by the original Bill of Rights.'
        ],
        answer: 0,
        hint: 'Ask who was blocked from the ballot when states charged a fee to vote.',
        coach: [
          null,
          'Poll taxes were fees charged to voters at registration/voting, not campaign funds.',
          'Poll taxes applied to adult voters of all ages.',
          'The Bill of Rights never required poll taxes.'
        ],
        explain: 'States had used **poll taxes** as a financial barrier to disenfranchise Black and low-income voters; the 24th Amendment outlawed them in federal elections.'
      },
      {
        type: 'mc', skill: sRigRecon,
        stem: 'Why did the Fifteenth Amendment (1870) alone not immediately secure voting access for all Black citizens across the South?',
        choices: [
          'It applied only to local school board elections.',
          'It was repealed five years later by Congress.',
          'Many states created indirect barriers—such as literacy tests and poll taxes—until federal enforcement laws in the 1960s.',
          'It applied only to women voters.'
        ],
        answer: 2,
        hint: 'Think about how Jim Crow states evaded a ban on explicit racial restrictions.',
        coach: [
          'It covered all federal, state, and local elections.',
          'The 15th Amendment was never repealed.',
          null,
          'Women\'s suffrage came later with the 19th Amendment in 1920.'
        ],
        explain: 'Although the **15th Amendment** barred explicit racial bans, states used literacy tests, poll taxes, and intimidation until the 24th Amendment (1964) and Voting Rights Act (1965).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sRigBor,
        stem: 'A judge sets $5 million bail for a minor parking violation. Which amendment protects citizens against excessive bail?',
        choices: ['First Amendment', 'Fourth Amendment', 'Eighth Amendment', 'Sixth Amendment'],
        answer: 2,
        hint: 'Which amendment addresses bail, fines, and cruel or unusual punishment?',
        coach: [
          'The First Amendment protects expression and religion.',
          'The Fourth Amendment governs searches and seizures.',
          null,
          'The Sixth Amendment covers trial procedure and counsel.'
        ],
        explain: 'The **Eighth Amendment** prohibits excessive bail, excessive fines, and cruel and unusual punishments.'
      },
      {
        type: 'mc', skill: sRigBor,
        stem: 'Why did Anti-Federalists demand a Bill of Rights during the 1787–1788 ratification debates?',
        choices: [
          'They wanted explicit written protections for individual liberties against federal overreach.',
          'They wanted to give the President unlimited veto authority.',
          'They wanted to prevent Congress from collecting any taxes.',
          'They wanted to abolish state governments.'
        ],
        answer: 0,
        hint: 'Remember what Anti-Federalists feared about a stronger national government.',
        coach: [
          null,
          'Anti-Federalists feared a too-strong executive, not a weak one.',
          'The Bill of Rights protected liberties and reserved state powers; it did not remove Congress\'s taxing power.',
          'Anti-Federalists strongly defended state powers.'
        ],
        explain: 'Anti-Federalists insisted on a **Bill of Rights** to place explicit written limits on federal power and safeguard individual liberties.'
      },
      {
        type: 'mc', skill: sRigRecon,
        stem: 'Which clause of the Fourteenth Amendment requires states to treat people in similar circumstances fairly under the law?',
        choices: ['The Commerce Clause', 'The Quartering Clause', 'The Necessary and Proper Clause', 'The Equal Protection Clause'],
        answer: 3,
        hint: 'Look at the final phrase of Section 1 of the 14th Amendment.',
        coach: [
          'The Commerce Clause is in Article I and gives Congress power over interstate trade.',
          'Quartering soldiers is addressed in the Third Amendment.',
          'The Necessary and Proper Clause grants Congress implied legislative powers.',
          null
        ],
        explain: 'The **Equal Protection Clause** of the Fourteenth Amendment forbids any state from denying any person within its jurisdiction the equal protection of the laws.'
      },
      {
        type: 'fill', skill: sRigRecon,
        stem: 'Which amendment number (enter a number) established birthright citizenship and applied due process and equal protection to the states in 1868?',
        answer: [14, '14th'],
        hint: 'It is the middle of the three Reconstruction Amendments (13th, ___, 15th).',
        explain: 'The **14th Amendment (1868)** defined national and state citizenship and guaranteed due process and equal protection.'
      },
      {
        type: 'mc', skill: sRigVote,
        stem: 'How did the Seventeenth Amendment (1913) make the U.S. Senate more directly accountable to citizens?',
        choices: [
          'It gave every state Senators based on population.',
          'It shifted the selection of U.S. Senators from state legislatures to direct popular election by voters.',
          'It allowed Senators to appoint the President.',
          'It shortened Senate terms from six years to two years.'
        ],
        answer: 1,
        hint: 'Think about how Senators were chosen before 1913 versus after.',
        coach: [
          'Every state still has exactly two Senators regardless of population.',
          null,
          'Senators do not appoint the President.',
          'Senate terms remain six years.'
        ],
        explain: 'The **Seventeenth Amendment** replaced state-legislature selection with **direct election of U.S. Senators** by each state\'s voters.'
      },
      {
        type: 'mc', skill: sRigVote,
        stem: 'Which constitutional amendment limited a President to two elected four-year terms?',
        choices: ['Seventeenth Amendment', 'Nineteenth Amendment', 'Twenty-Sixth Amendment', 'Twenty-Second Amendment'],
        answer: 3,
        hint: 'It was ratified in 1951 after Franklin D. Roosevelt was elected four times.',
        coach: [
          'The 17th Amendment created direct election of Senators.',
          'The 19th Amendment secured women\'s right to vote.',
          'The 26th Amendment lowered the voting age to 18.',
          null
        ],
        explain: 'The **Twenty-Second Amendment (1951)** caps presidential service at two elected terms.'
      }
    ]
  });

  /* ======================================================================
     LESSON 4: ss-branches — The Three Branches of Government (25m)
     ====================================================================== */
  const sBrRoles = 'Distinguish the structure and powers of the three branches';
  const sBrChecks = 'Trace checks and balances between branches';
  const sBrLaw = 'Follow how a bill becomes a law and limits on executive action';

  L({
    id: 'ss-branches',
    guided: true,
    objectives: [
      'Compare the membership, terms, and core powers of Congress (House and Senate), the Executive branch, and the Federal Judiciary',
      'Apply checks and balances—including vetoes, 2/3 overrides, Senate confirmations, impeachment, and judicial review—to real scenarios',
      'Explain how a bill becomes a law and how executive orders differ from legislation'
    ],
    examples: {
      [sBrRoles]: 'Structure and powers of the three branches',
      [sBrChecks]: 'Checks and balances in action',
      [sBrLaw]: 'How a bill becomes a law and executive limits'
    },
    body: `
      **Quick check** · Which branch of the federal government has the constitutional power to **declare war**—the President or Congress?

      :::solution Check your answer
      **Congress (the Legislative branch).** The President is Commander-in-Chief of the armed forces, but only Congress can formally declare war and fund the military.
      :::

      Suppose the President signs an executive order creating a new federal agency, and at the same time nominates a Supreme Court justice whom many Senators oppose. Can Congress or the courts step in, and how? Keep that scenario in mind as we map what each branch can—and cannot—do.

      :::solution Check your hunch
      Yes: the **Senate** can refuse to confirm the judicial nominee, **Congress** controls funding and can pass laws overriding agency policy, and **federal courts** can strike down an executive order that exceeds constitutional or statutory authority.
      :::

      If you watch the video, listen for the difference between the House of Representatives and the Senate in size, term length, and special powers.

      {{video}}

      ## Structure and powers of the three branches

      The **three branches of government**—Legislative, Executive, and Judicial—each perform a distinct job under Articles I, II, and III of the Constitution. Knowing each branch's exact powers prevents the most common GED civics trap: assigning a power to the wrong branch or chamber.

      Why did the framers split Congress into **two chambers (bicameral)**? Under the Great Compromise of 1787, the **House of Representatives** gives larger states more seats based on population, while the **Senate** gives every state equal representation (2 Senators each).

      | Branch | Composition & terms | Core constitutional powers |
      |---|---|---|
      | **Legislative (Congress)** | **House:** 435 members (by state population), 2-yr terms. **Senate:** 100 members (2 per state), 6-yr terms | Make federal laws, levy taxes, appropriate funds, declare war, regulate interstate commerce. **House** originates revenue bills & impeaches; **Senate** tries impeachments, confirms nominees, ratifies treaties (2/3 vote) |
      | **Executive** | President & Vice President (4-yr terms), Cabinet, federal agencies | Enforce federal laws, Commander-in-Chief, negotiate treaties, veto bills, issue executive orders, grant federal pardons, nominate judges & Cabinet officials |
      | **Judicial** | Supreme Court (9 justices) + lower federal courts; appointed for life during good behavior | Interpret federal laws and the Constitution, settle disputes between states, exercise **judicial review** |

      Why do federal judges serve **lifetime appointments** (during good behavior) instead of running for re-election? So they can rule impartially according to the Constitution without fearing voter backlash or political pressure from the President or Congress.

      ### The Cabinet, federal agencies, and the Vice President

      Inside the Executive branch, the **Cabinet** consists of the Vice President and the heads (**Secretaries**, plus the **Attorney General**) of 15 major executive departments—such as State, Defense, Treasury, and Education—who advise the President and manage national policy. The President nominates Cabinet heads, and the **Senate** must confirm them. Beneath and alongside departments sit **federal agencies** (like the EPA, FDA, and Social Security Administration), which write technical regulations and enforce laws passed by Congress. Meanwhile, the **Vice President** holds a unique constitutional bridge between branches: Article I names the Vice President **President of the Senate**, with authority to preside over the chamber and cast the **tie-breaking vote** whenever the 100 Senators split 50–50.

      {{check:0}}

      {{check:5}}

      ## Checks and balances in action

      **Checks and balances** is the system that lets each branch limit the actions of the other two. Rather than relying on officials' goodwill, the Constitution builds mutual restraint into every major power.

      Why does the President *nominate* federal judges while the Senate *confirms* them? Because splitting the appointment process prevents either branch from packing the courts unilaterally.

      ${checksSvg}

      :::example Tracing an impeachment check
      Impeachment is a two-step check inside Congress: first, a simple majority of the **House of Representatives** votes to **impeach** (bring formal charges against a federal official). Next, the **Senate** holds the trial; removal from office requires a **two-thirds (2/3) vote** of Senators present.
      :::

      {{check:1}}

      {{check:2}}

      ## How a bill becomes a law and executive limits

      A **bill** is a proposed law that must pass both the House and the Senate in identical form before going to the President. An **executive order** is a directive issued by the President to manage federal agencies under existing laws—it does *not* bypass the Constitution or create permanent new funding without Congress.

      Why must a bill clear both chambers and the President? Because slowing down lawmaking forces compromise across different regions and parties.

      :::steps From bill to federal law
      1. **Introduction & Committee:** A member of the House or Senate introduces a bill; committees study, hold hearings, and revise it.
      2. **Floor Vote in Both Chambers:** Both the House and Senate must pass the exact same text (a conference committee resolves differences).
      3. **Presidential Action:** The President may **sign** the bill into law, or **veto** (reject) it.
      4. **Veto Override:** Congress can override a presidential veto with a **two-thirds (2/3) vote** in *both* the House and the Senate.
      :::

      {{check:3}}

      ## Returning to our opening scenario

      In our opening scenario, the President's judicial nominee cannot take office unless confirmed by a majority of the **Senate**, and an executive order cannot override the Constitution or spend money Congress has not appropriated—meaning **Congress** and the **federal courts** both hold direct constitutional checks.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sBrRoles,
        stem: 'Sort each constitutional power into the chamber or branch that holds it.',
        items: [
          'Ratifies foreign treaties by a two-thirds vote and confirms federal judges',
          'Has 435 members apportioned by state population and brings impeachment charges',
          'Serves as Commander-in-Chief and grants federal pardons'
        ],
        targets: [
          { label: 'House of Representatives', answer: [1] },
          { label: 'Senate', answer: [0] },
          { label: 'Executive (President)', answer: [2] }
        ],
        hint: 'Match 435 population-based seats to the House, treaty ratification/confirmations to the Senate, and Commander-in-Chief/pardons to the President.',
        explain: 'The **House** has 435 population-based seats and impeaches; the **Senate** ratifies treaties and confirms nominees; the **President** is Commander-in-Chief and grants federal pardons.'
      },
      {
        type: 'mc', skill: sBrChecks, contextInLesson: true, stimulus: checksSvg,
        stem: 'According to the checks-and-balances diagram, how can the Judicial branch check both Congress and the President?',
        choices: [
          'By vetoing bills before Congress votes on them',
          'By using judicial review to declare laws or executive actions unconstitutional',
          'By impeaching Senators who vote against court rulings',
          'By appointing new Cabinet secretaries'
        ],
        answer: 1,
        hint: 'Follow the green arrows leaving the Judicial box.',
        coach: [
          'Vetoing bills is an Executive power, not a Judicial power.',
          null,
          'Impeachment belongs to Congress (House impeaches, Senate tries), not the courts.',
          'The President nominates Cabinet secretaries and the Senate confirms them.'
        ],
        explain: 'Federal courts check both branches through **judicial review**, striking down laws or executive actions that violate the Constitution.'
      },
      {
        type: 'mc', skill: sBrRoles,
        stem: 'Why did the framers give federal judges lifetime appointments ("during good behavior") rather than two- or four-year elected terms?',
        choices: [
          'To reward judges for staying loyal to the President who appointed them',
          'To prevent the Senate from ever reviewing a judge\'s qualifications',
          'To shield judges from electoral and political pressure so they can rule impartially under the Constitution',
          'To give the Judicial branch authority to write federal tax laws'
        ],
        answer: 2,
        hint: 'Think about what happens to judicial independence if a judge has to campaign for re-election.',
        coach: [
          'Lifetime tenure actually lets judges rule *against* the President who nominated them.',
          'The Senate still confirms every federal judge before they take office.',
          null,
          'Only Congress writes federal tax laws.'
        ],
        explain: 'Lifetime appointments protect **judicial independence**, allowing judges to follow the Constitution rather than short-term political pressure.'
      },
      {
        type: 'dropdown', skill: sBrLaw,
        stem: 'If the President vetoes a bill passed by Congress, the bill can still become law if [[0]] of both the House and Senate vote to override the veto. Meanwhile, a presidential [[1]] directs federal agencies under existing law but cannot violate the Constitution.',
        blanks: [
          { options: ['a simple majority', 'two-thirds (2/3)', 'three-fourths (3/4)'], answer: 1 },
          { options: ['executive order', 'constitutional amendment', 'judicial review'], answer: 0 }
        ],
        hint: 'Recall the veto-override fraction and the name for presidential directives to agencies.',
        explain: 'Congress needs a **two-thirds (2/3)** vote in both chambers to override a veto, and a presidential **executive order** manages agencies within existing constitutional and legal limits.'
      },
      {
        type: 'mc', skill: sBrChecks,
        stimulus: '**Practice civic scenario (invented):** The House of Representatives votes 230–200 to impeach a federal judge for accepting bribes. A commentator claims the judge is immediately removed from the bench.',
        stem: 'Why is the commentator\'s claim incorrect?',
        choices: [
          'Impeachment by the House brings formal charges; removal requires a two-thirds conviction vote in the Senate.',
          'The President must also sign an impeachment order.',
          'Only the Supreme Court can impeach a federal judge.',
          'Federal judges can only be removed by a national popular referendum.'
        ],
        answer: 0,
        hint: 'Separate the House\'s role from the Senate\'s role in impeachment.',
        coach: [
          null,
          'The President has no role in impeachment proceedings.',
          'Impeachment is a legislative check held by Congress, not the Supreme Court.',
          'The Constitution uses a congressional impeachment-and-trial process, not a national referendum.'
        ],
        explain: 'The **House** impeaches (charges), but the official is removed only if **two-thirds of the Senate** votes to convict.'
      },
      {
        type: 'mc', skill: sBrRoles,
        stem: 'When the 100-member U.S. Senate splits **50–50** on a major bill or confirmation vote, who casts the constitutional **tie-breaking vote**?',
        choices: [
          'The Speaker of the House',
          'The Chief Justice of the Supreme Court',
          'The Vice President of the United States',
          'The Secretary of State'
        ],
        answer: 2,
        hint: 'Check Article I: which executive official serves constitutionally as President of the Senate?',
        coach: [
          'The Speaker of the House leads the House of Representatives, not the Senate.',
          'The Chief Justice presides only over presidential impeachment trials, without casting legislative votes.',
          null,
          'The Secretary of State is a Cabinet official advising on foreign policy, not a Senate officer.'
        ],
        explain: 'Under Article I, Section 3, the **Vice President** serves as President of the Senate and casts the decisive vote whenever Senators tie 50–50.'
      }
    ],
    keyPoints: [
      'Congress is bicameral: 435 House members (2-year terms, by population) and 100 Senators (6-year terms, 2 per state); the Vice President breaks 50–50 Senate ties.',
      'The President\'s Cabinet advises on policy and leads executive departments (confirmed by the Senate), while federal agencies carry out and enforce federal statutes.',
      'Checks and balances divide power: presidential vetoes vs. 2/3 overrides, Senate confirmations/treaty ratification, House impeachment + Senate trial, and judicial review.',
      'Federal judges serve for life during good behavior to protect judicial independence.',
      'Executive orders direct federal agencies within existing law; they cannot override the Constitution or appropriate unapproved funds.'
    ],
    quiz: [
      {
        type: 'mc', skill: sBrRoles, followUp: true,
        stem: 'Which pair correctly matches a chamber of Congress with its representation formula and term length?',
        choices: [
          'House of Representatives: based on state population, 2-year term',
          'Senate: based on state population, 2-year term',
          'House of Representatives: 2 per state, 6-year term',
          'Senate: 435 members total, 4-year term'
        ],
        answer: 0,
        hint: 'Check which chamber is population-based (435 seats) and which gives every state 2 seats.',
        coach: [
          null,
          'Population-based seats and 2-year terms describe the House, not the Senate.',
          'Two per state and 6-year terms describe the Senate, not the House.',
          'The Senate has 100 members (2 per state) serving 6-year terms.'
        ],
        explain: 'The **House of Representatives** has 435 seats apportioned by state population with **2-year terms**, while the Senate has 100 seats (2 per state) with 6-year terms.'
      },
      {
        type: 'mc', skill: sBrChecks, followUp: true,
        stimulus: '**Practice civic scenario (invented):** The President negotiates a trade and defense treaty with three allied nations and announces it will take effect immediately upon her signature.',
        prediction: 'Before looking at the choices, which constitutional check must happen before a U.S. treaty takes legal effect?',
        predictionHint: 'Check which chamber of Congress shares treaty power with the President.',
        stem: 'Which constitutional check prevents the treaty from taking effect by presidential signature alone?',
        choices: [
          'The House of Representatives must pass the treaty by a 3/4 vote.',
          'Every state governor must approve the treaty.',
          'Two-thirds of the Senate must vote to ratify the treaty.',
          'The Supreme Court must ratify all treaties before signing.'
        ],
        answer: 2,
        hint: 'Look at the Senate\'s special foreign-policy powers under Article II.',
        coach: [
          'Treaty ratification belongs to the Senate (2/3 vote), not the House.',
          'Foreign policy is a federal power; state governors do not ratify treaties.',
          null,
          'Courts interpret treaties in disputes; they do not ratify them.'
        ],
        explain: 'Under Article II, the President negotiates treaties, but **two-thirds of the Senate** must ratify a treaty for it to take effect.'
      },
      {
        type: 'mc', skill: sBrLaw, followUp: true,
        stimulus: '**Practice civic record (invented):** Congress passes the Clean Transit Act. The House approves version A, while the Senate approves version B with different funding levels.',
        stem: 'What must happen before the Clean Transit Act can be sent to the President for signature?',
        choices: [
          'The President chooses whether to sign version A or version B.',
          'Both chambers must resolve the differences and pass the exact same bill text.',
          'The Supreme Court merges the two versions.',
          'Version A automatically becomes law because the House is larger.'
        ],
        answer: 1,
        hint: 'Can two different versions of a bill go to the President at once?',
        coach: [
          'The President can only sign or veto one identical bill passed by both chambers.',
          null,
          'The Judicial branch does not draft or merge legislation.',
          'Both the House and Senate are equal partners in passing bills.'
        ],
        explain: 'Before reaching the President, both the House and Senate must pass **the exact same bill text** (often finalized in a conference committee).'
      },
      {
        type: 'mc', skill: sBrChecks,
        stem: 'Which action is an example of the Legislative branch checking the Executive branch?',
        choices: [
          'The Supreme Court declaring an executive order unconstitutional',
          'The President vetoing a spending bill',
          'The President granting a pardon to a federal prisoner',
          'The Senate rejecting a presidential nominee for a federal agency'
        ],
        answer: 3,
        hint: 'Look for an action taken BY Congress (House or Senate) to restrain the President.',
        coach: [
          'Striking down an executive order is the Judicial branch checking the Executive.',
          'A veto is the Executive checking the Legislative branch.',
          'Granting a pardon is an Executive power checking the Judicial branch.',
          null
        ],
        explain: 'When the **Senate** refuses to confirm a presidential nominee, the **Legislative branch** checks the Executive branch.'
      },
      {
        type: 'fill', skill: sBrRoles,
        stem: 'How many total voting members serve in the U.S. Congress (House of Representatives + Senate combined)?',
        answer: [535],
        hint: 'Add the 435 House members and the 100 Senators.',
        explain: '435 House members + 100 Senators = **535** voting members of Congress.'
      },
      {
        type: 'mc', skill: sBrLaw,
        stem: 'How does an executive order differ from a federal statute passed by Congress?',
        choices: [
          'An executive order cannot be overturned by a future President.',
          'An executive order directs federal agencies within existing law and can be reversed by a later President, Congress, or the courts.',
          'An executive order requires approval from three-fourths of state legislatures.',
          'An executive order can amend the U.S. Constitution directly.'
        ],
        answer: 1,
        hint: 'Compare the permanence and constitutional limits of an executive directive versus a law or amendment.',
        coach: [
          'A future President can revoke a prior President\'s executive order.',
          null,
          'State ratification is for constitutional amendments, not executive orders.',
          'No executive order can amend or override the Constitution.'
        ],
        explain: 'An **executive order** manages federal agencies under existing law and can be modified or overturned by future presidents, legislation, or judicial review.'
      },
      {
        type: 'mc', skill: sBrRoles,
        stem: 'What is the main role of federal regulatory and executive agencies (such as the FDA or EPA) in the U.S. system of government?',
        choices: [
          'To rewrite constitutional amendments without state approval',
          'To implement and enforce federal laws passed by Congress through specific technical rules and inspections',
          'To cast tie-breaking votes in the U.S. Senate',
          'To veto bills passed by the House of Representatives'
        ],
        answer: 1,
        hint: 'Recall which branch agencies belong to and what happens after Congress passes a broad statute like the Clean Air Act.',
        coach: [
          'Only Congress and the states can amend the Constitution under Article V.',
          null,
          'The Vice President casts tie-breaking votes in the Senate.',
          'Only the President holds the veto power.'
        ],
        explain: 'Executive **federal agencies** carry out statutes passed by Congress by issuing detailed safety or environmental rules and monitoring compliance.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sBrRoles,
        stem: 'Which branch of the federal government has the constitutional power to levy taxes and appropriate federal funds?',
        choices: ['State governors', 'Judicial branch (Supreme Court)', 'Executive branch (President)', 'Legislative branch (Congress)'],
        answer: 3,
        hint: 'Recall who holds the "power of the purse" under Article I.',
        coach: [
          'State governors manage state budgets, not federal taxes.',
          'Federal courts interpret laws; they do not levy taxes.',
          'The President proposes a budget, but cannot levy taxes or spend funds without Congress.',
          null
        ],
        explain: 'Article I grants the **Legislative branch (Congress)** the power to levy taxes and appropriate federal funds.'
      },
      {
        type: 'mc', skill: sBrRoles,
        stem: 'How many U.S. Senators represent each state regardless of its population?',
        choices: ['2', '1', '4', 'It depends on the census'],
        answer: 0,
        hint: 'Remember the Great Compromise: equal representation in the Senate, population-based in the House.',
        coach: [
          null,
          'Each state sends more than one Senator.',
          'Four per state would make 200 Senators instead of 100.',
          'The census determines House seats, not Senate seats.'
        ],
        explain: 'Every state is represented by exactly **2 U.S. Senators**, giving 100 Senators across 50 states.'
      },
      {
        type: 'mc', skill: sBrChecks,
        stem: 'A federal court rules that a newly passed congressional statute violates the First Amendment. Which check is being exercised?',
        choices: ['Filibuster', 'Impeachment', 'Judicial review', 'Executive veto'],
        answer: 2,
        hint: 'What is the name of the courts\' power to invalidate unconstitutional laws?',
        coach: [
          'A filibuster is a Senate debate tactic, not a court ruling.',
          'Impeachment removes federal officials; it does not strike down laws.',
          null,
          'Only the President exercises a veto.'
        ],
        explain: '**Judicial review** allows federal courts to declare laws or executive actions unconstitutional.'
      },
      {
        type: 'mc', skill: sBrChecks,
        stem: 'Which chamber of Congress holds the trial and votes on whether to remove an impeached official from office?',
        choices: ['The House of Representatives', 'The Supreme Court', 'The Senate', 'The Cabinet'],
        answer: 2,
        hint: 'The House brings the charges; which chamber serves as the jury?',
        coach: [
          'The House votes to impeach (bring charges), while the other chamber conducts the trial.',
          'The Chief Justice presides over a presidential trial, but does not cast the removal vote.',
          null,
          'Cabinet officials are executive appointees with no impeachment trial power.'
        ],
        explain: 'The **Senate** conducts the impeachment trial and must reach a two-thirds vote to convict and remove an official.'
      },
      {
        type: 'mc', skill: sBrLaw,
        stem: 'In which chamber of Congress must federal revenue (tax) bills originate according to Article I, Section 7?',
        choices: ['The House of Representatives', 'The Senate', 'The Executive Office', 'The Supreme Court'],
        answer: 0,
        hint: 'The framers gave this power to the chamber directly elected every two years by population.',
        coach: [
          null,
          'The Senate may amend tax bills, but cannot originate them.',
          'The President can suggest tax policy, but bills must originate in Congress.',
          'Courts do not write tax bills.'
        ],
        explain: 'Article I, Section 7 requires all **revenue (tax) bills** to originate in the **House of Representatives**.'
      },
      {
        type: 'mc', skill: sBrLaw,
        stem: 'If 435 House members and 100 Senators all vote on overriding a presidential veto, what minimum votes are needed in each chamber?',
        choices: ['218 in the House and 51 in the Senate', '435 in the House and 100 in the Senate', '327 in the House and 75 in the Senate', '290 in the House and 67 in the Senate'],
        answer: 3,
        hint: 'Compute two-thirds (2/3) of 435 and two-thirds (2/3) of 100, rounding up.',
        coach: [
          '218 and 51 are simple majorities, not two-thirds supermajorities.',
          'Unanimous votes are not required to override a veto.',
          '327 and 75 are three-fourths, which is for state ratification of amendments.',
          null
        ],
        explain: 'Two-thirds of 435 is **290**, and two-thirds of 100 is 66.67, which rounds up to **67 Senators**.'
      },
      {
        type: 'mc', skill: sBrRoles,
        stem: 'Before a President\'s nominee for **Secretary of Defense** or **Attorney General** can officially take office in the Cabinet, what constitutional step must happen?',
        choices: [
          'A majority vote of confirmation by the U.S. Senate',
          'Approval by two-thirds of state governors',
          'A national popular referendum',
          'Confirmation by the U.S. Supreme Court'
        ],
        answer: 0,
        hint: 'Remember the Senate\'s "advice and consent" check on presidential appointments.',
        coach: [
          null,
          'State governors have no role in confirming federal Cabinet nominees.',
          'Cabinet officials are appointed, not elected by national vote.',
          'The Supreme Court does not confirm Executive Cabinet secretaries.'
        ],
        explain: 'Presidential nominees to the **Cabinet** must be confirmed by a majority vote in the **Senate** before taking office.'
      },
      {
        type: 'mc', skill: sBrRoles,
        stimulus: '**Practice civic update (invented):** A bill expanding rural broadband passes the House of Representatives. In the U.S. Senate, all 100 Senators vote, ending in an exact **50 yes, 50 no** tie.',
        stem: 'What happens next under the U.S. Constitution?',
        choices: [
          'The bill automatically returns to the House for a third vote.',
          'The Chief Justice breaks the tie.',
          'The Vice President may cast a tie-breaking vote to pass or defeat the bill in the Senate.',
          'The President signs the bill without any Senate passage.'
        ],
        answer: 2,
        hint: 'Recall the Vice President\'s legislative duty as President of the Senate.',
        coach: [
          'A 50–50 Senate tie is resolved inside the Senate before going to the President.',
          'The Chief Justice does not vote on legislation.',
          null,
          'Both chambers must pass a bill before the President can sign it into law.'
        ],
        explain: 'When the Senate ties 50–50, the **Vice President** (as President of the Senate) casts the deciding vote.'
      }
    ]
  });

  /* ======================================================================
     LESSON 5: ss-federalism — Federalism: National, State, and Local (15m)
     ====================================================================== */
  const sFedPowers = 'Classify enumerated, reserved, and concurrent powers';
  const sFedLocal = 'Compare local government structures and federal supremacy';

  L({
    id: 'ss-federalism',
    guided: true,
    objectives: [
      'Distinguish enumerated federal powers, reserved state powers (10th Amendment), and concurrent shared powers',
      'Compare mayor-council and council-manager city government structures',
      'Apply the Supremacy Clause to conflicts between federal and state laws'
    ],
    examples: {
      [sFedPowers]: 'Enumerated, reserved, and concurrent powers',
      [sFedLocal]: 'Local governments and resolving conflicts'
    },
    body: `
      **Quick check** · Which level of government issues your **driver's license**—the U.S. Department of Transportation in Washington, D.C., or your **state** government?

      :::solution Check your answer
      **Your state government.** Issuing driver's licenses and overseeing public schools are reserved state powers under the Tenth Amendment.
      :::

      Suppose a city resident wants to fix a broken streetlight, while a state passes a rule setting a lower minimum wage than federal law. How do you know which level of government handles each issue, and which law wins when federal and state rules clash? Keep that in mind as we map American federalism.

      :::solution Check your hunch
      Local municipal governments handle street maintenance and zoning, while the **Supremacy Clause** ensures valid federal standards (like a higher federal minimum wage for covered workers) override lower conflicting state laws.
      :::

      If you watch the video, listen for how the Tenth Amendment defines reserved powers.

      {{video}}

      ## Enumerated, reserved, and concurrent powers

      **Federalism** is the constitutional division of authority between one national government and fifty state governments. Dividing power prevents a single distant bureaucracy from controlling every local detail while keeping national defense, foreign policy, and currency unified.

      Why does the Constitution assign currency and treaties solely to the national government while leaving schools and local policing to the states? Because nationwide trade and defense require one uniform rule, whereas communities have different local needs.

      ${federalismTable}

      :::example Checking a power on the chart
      When you pay both **federal income tax** and **state income tax**, you are seeing a **concurrent (shared) power** in action. By contrast, only Congress can **coin money** (enumerated), and only states set **high school graduation requirements** (reserved).
      :::

      {{check:0}}

      {{check:1}}

      ## Local governments and resolving conflicts

      **Local government** includes counties, cities, towns, and school districts created under state constitutions and state charters. Because the U.S. Constitution does not establish cities directly, states decide how local governments are organized.

      Why do some cities hire a professional **city manager** while others rely on a strong elected **mayor**? Knowing the difference helps voters hold the right official accountable for city budgets and daily services.

      - **Mayor-council system:** Voters elect both a mayor (executive who runs departments and may veto council ordinances) and a city council (legislative).
      - **Council-manager system:** Voters elect a city council, which sets policy and hires an appointed, nonpartisan **city manager** to run daily operations. (In this model, the mayor is often a council member with ceremonial duties rather than chief administrator.)

      When a **state or local law conflicts with a valid federal law or constitutional right**, the **Supremacy Clause (Article VI)** requires courts to enforce the federal rule. States can grant *more* protection (such as a higher state minimum wage than the federal floor), but cannot drop *below* mandatory federal standards.

      {{check:2}}

      {{check:3}}
    `,
    checks: [
      {
        type: 'drag', skill: sFedPowers, contextInLesson: true, stimulus: federalismTable,
        stem: 'Sort each government power into the correct category under U.S. federalism.',
        items: [
          'Declaring war and coining national currency',
          'Issuing driver\'s licenses and setting public school curricula',
          'Collecting taxes and building public highways'
        ],
        targets: [
          { label: 'Enumerated (federal only)', answer: [0] },
          { label: 'Reserved (state)', answer: [1] },
          { label: 'Concurrent (shared)', answer: [2] }
        ],
        hint: 'Ask whether only Congress holds the power, only states hold it, or both levels exercise it.',
        explain: 'War and currency are **enumerated** federal powers; driver\'s licenses and schools are **reserved** to states; taxing and building roads are **concurrent**.'
      },
      {
        type: 'mc', skill: sFedPowers,
        stem: 'Which constitutional amendment explicitly states that powers not delegated to the United States, nor prohibited to the states, are reserved to the states or the people?',
        choices: ['First Amendment', 'Tenth Amendment', 'Fourteenth Amendment', 'Fifth Amendment'],
        answer: 1,
        hint: 'It is the final amendment in the 1791 Bill of Rights.',
        coach: [
          'The First Amendment protects speech, press, religion, assembly, and petition.',
          null,
          'The Fourteenth Amendment (1868) addresses citizenship, due process, and equal protection.',
          'The Fifth Amendment covers federal due process and self-incrimination.'
        ],
        explain: 'The **Tenth Amendment** establishes the constitutional basis for **reserved state powers**.'
      },
      {
        type: 'mc', skill: sFedLocal,
        stimulus: '**Practice civic charter (invented):** In the city of Oakridge, voters elect a five-member City Council every two years. The council votes on the city budget and hires a full-time professional administrator to supervise police, water, and street departments.',
        stem: 'Which form of municipal government does Oakridge use?',
        choices: ['Absolute mayor-council', 'Federal district rule', 'Direct parliamentary system', 'Council-manager system'],
        answer: 3,
        hint: 'Notice who runs daily city departments: an elected mayor or an administrator hired by the council?',
        coach: [
          'In a mayor-council system, voters elect a mayor directly to run city departments.',
          'Oakridge is governed locally under its state charter, not as a federal district.',
          'Parliamentary systems describe national legislatures, not a council hiring a city manager.',
          null
        ],
        explain: 'When an elected city council hires a professional administrator to run daily operations, the city uses a **council-manager system**.'
      },
      {
        type: 'dropdown', skill: sFedLocal,
        stem: 'If a state law conflicts with a valid federal statute on interstate commerce, [[0]] prevails because of the [[1]] in Article VI.',
        blanks: [
          { options: ['state law', 'federal law', 'county ordinance'], answer: 1 },
          { options: ['Supremacy Clause', 'Tenth Amendment', 'Third Amendment'], answer: 0 }
        ],
        hint: 'Recall which level takes priority in a valid federal-state conflict and which Article VI clause says so.',
        explain: 'Under the **Supremacy Clause** (Article VI), valid **federal law** overrides conflicting state law.'
      }
    ],
    keyPoints: [
      'Federalism divides power between the national government (enumerated powers), states (reserved powers under the 10th Amendment), and both (concurrent powers).',
      'Local governments (cities, counties, school districts) derive their authority from state constitutions and charters.',
      'In a council-manager city, the elected council hires a professional manager; in a mayor-council city, voters elect an executive mayor.',
      'Under the Supremacy Clause, states may exceed federal floors (like minimum wage) but cannot violate valid federal laws.'
    ],
    quiz: [
      {
        type: 'mc', skill: sFedPowers, followUp: true,
        stem: 'Which action is an exclusive (enumerated) power of the federal government rather than a state or concurrent power?',
        choices: [
          'Maintaining state highway patrols',
          'Negotiating treaties with foreign nations',
          'Collecting personal income taxes',
          'Operating public school systems'
        ],
        answer: 1,
        hint: 'States are specifically barred from conducting their own foreign diplomacy.',
        coach: [
          'Policing is primarily a reserved state power.',
          null,
          'Both federal and state governments collect taxes (concurrent power).',
          'Public education is a reserved state and local power.'
        ],
        explain: 'Only the national government may **negotiate treaties with foreign nations** and conduct foreign affairs.'
      },
      {
        type: 'mc', skill: sFedLocal, followUp: true,
        stimulus: '**Practice policy table (invented):** Federal Minimum Wage = $7.25/hr (for covered workers). State X Minimum Wage = $11.00/hr. State Y Minimum Wage = $6.00/hr.',
        prediction: 'Before checking the choices, which wage must covered employers pay in State X, and which in State Y?',
        predictionHint: 'Remember that states may set a higher floor than federal law, but cannot go below a valid federal minimum.',
        stem: 'Under U.S. federalism and the Supremacy Clause, what minimum hourly wage applies to covered workers in State X and State Y?',
        choices: [
          '$7.25 in State X and $6.00 in State Y',
          '$11.00 in State X and $6.00 in State Y',
          '$11.00 in State X and $7.25 in State Y',
          '$7.25 in both State X and State Y'
        ],
        answer: 2,
        hint: 'Employers must satisfy whichever valid standard is higher for covered workers.',
        coach: [
          'State X\'s $11.00 wage is higher than the federal floor, so it remains valid; State Y\'s $6.00 wage drops below the federal law.',
          'State Y cannot pay covered workers less than the valid federal $7.25 minimum.',
          null,
          'Federal minimum wage sets a floor, not a ceiling, so State X can require $11.00.'
        ],
        explain: 'Federal law sets a minimum floor ($7.25), overriding State Y\'s lower $6.00 rate, while State X is free to require a higher **$11.00** state minimum.'
      },
      {
        type: 'mc', skill: sFedPowers,
        stem: 'Both the federal government and state governments establish courts, borrow money, and levy taxes. What are these shared authorities called?',
        choices: ['Concurrent powers', 'Enumerated powers', 'Implied powers', 'Reserved powers'],
        answer: 0,
        hint: 'Look for the word meaning "exercised at the same time by both levels."',
        coach: [
          null,
          'Enumerated powers are specifically assigned to the federal government.',
          'Implied powers flow from the Necessary and Proper Clause to Congress.',
          'Reserved powers belong only to the states under the 10th Amendment.'
        ],
        explain: 'Powers exercised simultaneously by both federal and state governments are **concurrent powers**.'
      },
      {
        type: 'mc', skill: sFedLocal,
        stem: 'How is a city manager chosen in a council-manager municipal government?',
        choices: [
          'Appointed by the elected city council',
          'Appointed by the state governor',
          'Elected directly in a citywide ballot',
          'Selected by county judges'
        ],
        answer: 0,
        hint: 'Look closely at the two words in the name: "council-manager."',
        coach: [
          null,
          'State governors do not appoint city managers.',
          'Mayors are directly elected in mayor-council systems; city managers are hired professionals.',
          'Judges do not appoint municipal executives.'
        ],
        explain: 'In a **council-manager** system, voters elect the city council, and the council appoints the **city manager**.'
      },
      {
        type: 'fill', skill: sFedPowers,
        stem: 'Which amendment in the Bill of Rights (enter a number) reserves unlisted powers to the states or the people?',
        answer: [10, '10th'],
        hint: 'It is the last of the original ten amendments.',
        explain: 'The **10th Amendment** reserves to the states or the people any powers not delegated to the federal government.'
      },
      {
        type: 'mc', skill: sFedLocal,
        stem: 'Where do city and county governments obtain their legal authority to collect local property taxes and set zoning rules?',
        choices: [
          'From federal executive orders',
          'From international trade agreements',
          'From state constitutions and charters granted by their state government',
          'Directly from Article II of the U.S. Constitution'
        ],
        answer: 2,
        hint: 'Check which level of government creates and regulates municipalities.',
        coach: [
          'Federal executive orders manage federal agencies, not local city charters.',
          'Trade agreements regulate commerce between nations, not city zoning.',
          null,
          'Article II covers the U.S. President, not local towns or counties.'
        ],
        explain: 'Because the U.S. Constitution does not create cities or counties, **local governments derive their powers from state constitutions and state laws**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sFedPowers,
        stem: 'A state passes a law printing its own official dollar bills for local stores. Why is this unconstitutional?',
        choices: [
          'Only city councils are allowed to print money.',
          'Coining and issuing currency is an exclusive enumerated power of Congress.',
          'Printing money is a concurrent power requiring Senate confirmation.',
          'The Tenth Amendment bans all paper money.'
        ],
        answer: 1,
        hint: 'Look at Article I\'s enumerated powers and the limits placed on states.',
        coach: [
          'Cities cannot print currency either.',
          null,
          'Currency is exclusively national, not concurrent.',
          'The Tenth Amendment reserves unlisted powers, while coining money is explicitly delegated to Congress.'
        ],
        explain: 'Issuing currency is an **enumerated federal power**, and the Constitution prohibits states from coining money.'
      },
      {
        type: 'mc', skill: sFedPowers,
        stem: 'Which responsibility belongs primarily to state and local governments rather than the federal government?',
        choices: [
          'Signing defense treaties',
          'Regulating international tariffs',
          'Declaring war on another nation',
          'Setting local public school budgets and teacher licensing rules'
        ],
        answer: 3,
        hint: 'Which item is a reserved power close to local communities?',
        coach: [
          'Treaties are exclusively federal.',
          'Foreign tariffs are exclusively federal.',
          'War powers are exclusively federal.',
          null
        ],
        explain: 'Public education and professional licensing are **reserved state and local powers**.'
      },
      {
        type: 'mc', skill: sFedLocal,
        stem: 'Why might a voter in a council-manager city contact the city council rather than the city manager to complain about city budget priorities?',
        choices: [
          'The city manager is appointed by the President.',
          'The elected city council sets policy and budget priorities and oversees the hired city manager.',
          'City managers are forbidden from managing city departments.',
          'City councils directly enforce traffic tickets.'
        ],
        answer: 1,
        hint: 'Distinguish who makes policy and holds voter accountability versus who carries out daily operations.',
        coach: [
          'City managers are hired locally by the city council, not appointed by the President.',
          null,
          'Running daily city departments is the city manager\'s main job.',
          'Police departments enforce traffic laws, not city council members personally.'
        ],
        explain: 'In a council-manager system, the **elected city council** sets policy and budgets and can replace the appointed city manager.'
      },
      {
        type: 'mc', skill: sFedLocal,
        stem: 'A state law conflicts with a valid U.S. constitutional right protected by federal law. Which outcome follows under the Supremacy Clause?',
        choices: [
          'The state law remains valid inside that state only.',
          'Voters must hold a national referendum to choose.',
          'Both laws are voided automatically.',
          'The U.S. Constitution and valid federal law override the conflicting state law.'
        ],
        answer: 3,
        hint: 'Recall the ranking established in Article VI.',
        coach: [
          'States cannot opt out of valid federal constitutional protections.',
          'Courts enforce the Supremacy Clause without waiting for a referendum.',
          'Federal law stays in force; only the conflicting state provision is struck down.',
          null
        ],
        explain: 'The **Supremacy Clause** makes the Constitution and valid federal statutes supreme over conflicting state laws.'
      }
    ]
  });

  /* ======================================================================
     LESSON 6: ss-elections — Elections, Parties, and the Electoral College (20m)
     ====================================================================== */
  const sElParties = 'Distinguish parties, primaries, and interest groups';
  const sElCollege = 'Explain how the Electoral College works';
  const sElData = 'Interpret election data, polling, and campaign finance';

  L({
    id: 'ss-elections',
    guided: true,
    objectives: [
      'Distinguish primary elections from general elections, party nominating conventions, swing voters, and interest groups',
      'Calculate state electoral votes and explain how a candidate can win the national popular vote yet lose the Electoral College',
      'Identify polling limitations and campaign finance limits (hard money, soft money, and independent spending) from civic data'
    ],
    examples: {
      [sElParties]: 'Political parties, primaries, and interest groups',
      [sElCollege]: 'How the Electoral College elects the President',
      [sElData]: 'Polling, campaign finance, and election data'
    },
    body: `
      **Quick check** · In a U.S. presidential election, how many total **electoral votes** are there across all 50 states plus Washington, D.C., and how many are needed to win?

      :::solution Check your answer
      There are **538 electoral votes** total (435 House + 100 Senate + 3 for D.C.), and a candidate needs a majority of **270** to win.
      :::

      Suppose Candidate A wins 51% of the national popular vote, yet Candidate B wins 280 electoral votes. A new voter asks, "How can someone win fewer total votes nationwide and still become President?" Keep that question in mind as we unpack parties, primaries, and the Electoral College.

      :::solution Check your hunch
      The United States does not elect the President by a single national popular total; it uses **51 separate state-and-D.C. contests**, where winning a state by a narrow margin usually awards *all* of that state's electoral votes (**winner-take-all**).
      :::

      If you watch the video, listen for why states with smaller populations have slightly more electoral votes per resident than large states.

      {{video}}

      ## Political parties, primaries, and interest groups

      A **political party** is an organization of voters and candidates who share a broad **platform** and nominate candidates to win public office. An **interest group** (or advocacy group/lobby) does *not* run its own candidates for office; instead, it tries to influence lawmakers and public opinion on specific issues such as farming, clean water, or small business taxes.

      Why separate **primary elections** from **general elections**? In a **primary election**, voters within a party choose who will represent that party on the ballot; in the **general election**, voters choose among the different parties' nominees (plus independents and third-party candidates) to fill the office. In presidential elections, each major party follows its primaries with a **national nominating convention**, where delegates officially nominate the presidential and vice-presidential ticket and adopt the party's **platform** (statement of goals).

      - **Two-party system & swing voters:** Historically, the Democratic and Republican parties win most major U.S. offices, though **third parties** can shape debate by raising overlooked issues or drawing votes in close races. Campaigns also compete intensely for **swing voters**—independent or undecided voters not firmly loyal to either major party, especially in competitive **swing states** whose electoral votes frequently decide the presidency.
      - **PACs (Political Action Committees):** Organizations formed by interest groups, unions, or corporations to raise and spend regulated funds supporting or opposing candidates.

      {{check:0}}

      ## How the Electoral College elects the President

      The **Electoral College** is the constitutional system for choosing the U.S. President and Vice President. Each state receives a number of electors equal to its **total congressional delegation (House seats + 2 Senators)**, plus 3 electors for Washington, D.C. (under the 23rd Amendment), totaling **538**.

      Why can a candidate win the Electoral College without winning the national popular vote? Because in **48 states and D.C.**, the winner of that state's popular vote receives **100% of the state's electoral votes** (winner-take-all—only Maine and Nebraska split theirs by district). Winning several large states by tiny margins while losing other states by huge landslides can produce 270+ electoral votes with fewer total national votes.

      ${electoralBars}

      :::example Calculating electoral votes from congressional seats
      Suppose a state has **8 members in the U.S. House of Representatives**. How many electoral votes does it hold? Add its **2 U.S. Senators**: 8 + 2 = **10 electoral votes**.
      :::

      {{check:1}}

      {{check:2}}

      ## Polling, campaign finance, and election data

      A **public opinion poll** estimates what voters think by surveying a smaller **sample** of people. For a poll to be trustworthy, the sample must be **representative and random** and account for its **margin of error** (for example, ±3 percentage points).

      Why treat a narrow poll lead—such as 49% to 47% with a ±3% margin of error—with caution? Because when the gap (2 points) is smaller than the margin of error (3 points), the race is statistically **too close to call**.

      **Practice election survey (invented): Oak County Mayoral Poll (n = 600 likely voters, margin of error ±3.5%)**

      | Candidate | Poll share | True range with ±3.5% margin |
      |---|---:|---|
      | Candidate Morales | 48% | 44.5% – 51.5% |
      | Candidate Chen | 45% | 41.5% – 48.5% |
      | Undecided | 7% | 3.5% – 10.5% |

      ### Campaign finance limits, soft money, and independent spending

      **Campaign finance laws** regulate how money is raised, limited, and disclosed in elections to reduce corruption. Direct donations given to a candidate's campaign are **hard money**, subject to strict federal dollar limits per election and public donor reporting to the Federal Election Commission (FEC). Historically, **soft money** referred to unlimited donations given to political parties for "party-building" or broad issue ads rather than direct candidate advocacy—a loophole largely closed at the national party level by the **Bipartisan Campaign Reform Act (2002)**. Later, Supreme Court rulings such as ***Citizens United v. FEC* (2010)** held that corporations, unions, and **Super PACs** may spend unlimited funds independently on political speech as long as they do not coordinate directly with a candidate's campaign.

      {{check:3}}

      {{check:5}}

      ## Returning to our opening question

      Now you can answer the new voter clearly: because 48 states award all their electors on a **winner-take-all** basis and every state receives at least 3 electors regardless of size, winning narrow majorities in key states can reach **270 electoral votes** even while losing the nationwide popular vote total.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sElParties,
        stem: 'Match each civic organization or election stage to its correct description.',
        items: [
          'An organization that raises awareness and lobbies Congress on clean-water rules without nominating candidates',
          'An election where voters choose among nominees from different parties to fill an office',
          'An intra-party election where voters select their party\'s nominee for the fall ballot'
        ],
        targets: [
          { label: 'Primary election', answer: [2] },
          { label: 'General election', answer: [1] },
          { label: 'Interest group', answer: [0] }
        ],
        hint: 'Separate intra-party nomination, inter-party final selection, and issue advocacy without running candidates.',
        explain: 'A **primary** chooses a party\'s nominee; a **general election** selects the officeholder across parties; an **interest group** lobbies on issues without running candidates.'
      },
      {
        type: 'fill', skill: sElCollege,
        stem: 'A state has 11 representatives in the U.S. House of Representatives. How many total electoral votes does that state cast in a presidential election?',
        answer: [13],
        hint: 'Every state gets one elector per House member plus one for each of its two U.S. Senators.',
        explain: '11 House seats + 2 Senate seats = **13 electoral votes**.'
      },
      {
        type: 'mc', skill: sElCollege, contextInLesson: true, stimulus: electoralBars,
        stem: 'Based on the practice Electoral Weight chart, why does State C (1 million residents) have more electoral votes per million people than State A (12 million residents)?',
        choices: [
          'Every state automatically receives 2 electoral votes for its two Senators regardless of population.',
          'State C receives extra bonus electors for higher voter turnout.',
          'State A loses electoral votes if its voters split between two parties.',
          'House seats are divided equally among all states regardless of population.'
        ],
        answer: 0,
        hint: 'Calculate electoral votes per million residents: State C has 4 per 1M, while State A has 20 per 12M (~1.67 per 1M). Why?',
        coach: [
          null,
          'Electoral votes depend on congressional seats from the census, not voter turnout.',
          'Most states use winner-take-all; splitting votes does not reduce a state\'s total electors.',
          'Only Senate seats (2 per state) are equal; House seats depend on population.'
        ],
        explain: 'Because every state starts with **2 Senate electors** plus at least 1 House seat, smaller states hold slightly higher electoral weight per resident.'
      },
      {
        type: 'mc', skill: sElData,
        stimulus: '**Practice election survey (invented): Oak County Mayoral Poll (n = 600 likely voters, margin of error ±3.5%)**\n- Candidate Morales: 48%\n- Candidate Chen: 45%\n- Undecided: 7%',
        stem: 'What is the most accurate conclusion from this poll?',
        choices: [
          'The poll is invalid because 600 people is always too small to survey.',
          'Chen will automatically win all 7% of undecided voters.',
          'The race is statistically too close to call because the 3-point gap is smaller than the ±3.5% margin of error.',
          'Morales is guaranteed to win by 3 percentage points.'
        ],
        answer: 2,
        hint: 'Check whether the two candidates\' possible true ranges (44.5%–51.5% and 41.5%–48.5%) overlap.',
        coach: [
          'A random sample of 600 likely voters can produce a valid ±3.5% poll.',
          'Undecided voters could split in either direction or stay home.',
          null,
          'A poll is an estimate with a margin of error, never a guarantee.'
        ],
        explain: 'Morales\'s range (44.5%–51.5%) and Chen\'s range (41.5%–48.5%) overlap, so the race is **within the margin of error**.'
      },
      {
        type: 'mc', skill: sElCollege,
        stem: 'How can a presidential candidate win the national popular vote and still lose the presidency?',
        choices: [
          'The Supreme Court can overturn the popular vote in swing states.',
          'Primary elections count toward the Electoral College total.',
          'Winner-take-all state rules allow a candidate to win narrow majorities in enough states to reach 270 electoral votes despite fewer total votes nationwide.',
          'Only citizens over age 30 are counted in the Electoral College.'
        ],
        answer: 2,
        hint: 'Think about how 48 states award all of their electors to whoever wins that state\'s plurality.',
        coach: [
          'The Supreme Court does not overturn state popular votes to award the presidency.',
          'Primaries only select party nominees; they do not allocate electoral votes.',
          null,
          'All eligible voters age 18+ vote on the same ballot.'
        ],
        explain: 'Because most states use **winner-take-all** allocation, winning key states narrowly while losing other states by wide margins can produce **270+ electoral votes** without a national popular-vote plurality.'
      },
      {
        type: 'dropdown', skill: sElData,
        stem: 'Under federal campaign finance rules, direct contributions to a candidate\'s campaign subject to strict dollar caps are called [[0]], whereas the 2002 Bipartisan Campaign Reform Act largely banned national parties from raising unlimited [[1]] for party-building.',
        blanks: [
          { options: ['hard money', 'soft money', 'exit polls'], answer: 0 },
          { options: ['hard money', 'soft money', 'party platforms'], answer: 1 }
        ],
        hint: 'Match capped direct candidate donations with unlimited historical party donations.',
        explain: '**Hard money** is directly regulated and capped per candidate; **soft money** previously flowed without caps to political parties before 2002 reforms restricted it.'
      }
    ],
    keyPoints: [
      'Political parties nominate candidates (via primaries and nominating conventions); interest groups lobby on issues without running candidates.',
      'Swing voters—undecided or independent voters in competitive states—often decide close elections.',
      'Each state\'s electoral votes equal House seats + 2 Senators (538 total; 270 to win); winner-take-all rules allow popular-vote vs. electoral-vote splits.',
      'Federal law caps and discloses hard-money candidate donations and banned national party soft money in 2002, though Super PACs can make unlimited independent expenditures.',
      'Evaluate polls by sample quality and margin of error: overlapping ranges mean a race is too close to call.'
    ],
    quiz: [
      {
        type: 'mc', skill: sElParties, followUp: true,
        stimulus: '**Practice civic scenario (invented):** The Farmers Water Alliance publishes scorecards rating lawmakers on irrigation policy and sends representatives to testify before congressional committees, but never places its own candidates on any ballot.',
        stem: 'What kind of political organization is the Farmers Water Alliance?',
        choices: ['An interest group', 'An executive agency', 'A major political party', 'A third party'],
        answer: 0,
        hint: 'Notice that it lobbies lawmakers on a specific issue without nominating candidates for office.',
        coach: [
          null,
          'An executive agency is a government body enforcing laws, not a private advocacy group.',
          'Political parties nominate candidates to run on ballots.',
          'Third parties run candidates on ballots even when they rarely win.'
        ],
        explain: 'An organization that seeks to influence legislation on specific issues without running candidates is an **interest group**.'
      },
      {
        type: 'mc', skill: sElCollege, followUp: true,
        stimulus: '**Practice election table (invented): Two-State Presidential Example**\n\n| State | Electoral votes | Candidate X votes | Candidate Y votes |\n|---|---:|---:|---:|\n| State North (winner-take-all) | 15 | 510,000 | 490,000 |\n| State South (winner-take-all) | 10 | 200,000 | 600,000 |',
        prediction: 'Before looking at the choices, calculate both the total popular votes and the total electoral votes each candidate wins from these two states.',
        predictionHint: 'Add popular votes across both states, then assign 100% of each state\'s electoral votes to that state\'s winner.',
        stem: 'Using winner-take-all rules on this two-state table, which outcome occurs?',
        choices: [
          'Candidate X wins both the popular vote and the electoral votes.',
          'Candidate Y wins all 25 electoral votes.',
          'Candidate X and Candidate Y tie in electoral votes.',
          'Candidate Y wins the popular vote (1,090,000 to 710,000), while Candidate X wins more electoral votes (15 to 10).'
        ],
        answer: 3,
        hint: 'X wins State North (15 EV) by 20,000 votes; Y wins State South (10 EV) by 400,000 votes.',
        coach: [
          'Check total popular votes: X has 710,000 while Y has 1,090,000.',
          'Under winner-take-all, X takes all 15 electors from State North.',
          '15 electoral votes vs. 10 electoral votes is not a tie.',
          null
        ],
        explain: 'Candidate Y wins the combined popular vote (**1,090,000** vs. 710,000), while Candidate X takes State North\'s **15 electoral votes** to lead 15 to 10.'
      },
      {
        type: 'mc', skill: sElData, followUp: true,
        stimulus: '**Practice campaign finance chart (invented):** In a city council race, Candidate Alvarez raised $80,000 total (60% from small individual donors under $200). Candidate Brooks raised $200,000 total (30% from small individual donors under $200).',
        stem: 'Which candidate actually collected more total dollars from small individual donors?',
        choices: [
          'Candidate Alvarez ($48,000 vs. $30,000)',
          'Candidate Brooks ($60,000 vs. $48,000)',
          'Both raised the exact same dollar amount from small donors.',
          'There is not enough information to calculate dollar amounts.'
        ],
        answer: 1,
        hint: 'Convert each percentage into actual dollars using each candidate\'s total fundraising.',
        coach: [
          'Check Brooks\'s calculation: 30% of $200,000 is $60,000, not $30,000.',
          null,
          '$48,000 and $60,000 are not equal.',
          'Both totals and both percentages are given, so you can multiply to find exact dollars.'
        ],
        explain: 'Alvarez raised 0.60 × $80,000 = $48,000 from small donors, while **Brooks raised 0.30 × $200,000 = $60,000**—a classic base-size trap.'
      },
      {
        type: 'mc', skill: sElParties,
        stem: 'In U.S. presidential elections, how do third-party candidates most often influence the outcome even when they do not win?',
        choices: [
          'They automatically appoint the Vice President.',
          'They replace the Senate in confirming judges.',
          'They prevent the Electoral College from meeting.',
          'They draw attention to neglected issues and can draw votes from major-party candidates in close states.'
        ],
        answer: 3,
        hint: 'Think about why major parties sometimes adopt ideas first championed by third parties.',
        coach: [
          'The Vice President is elected on the winning ticket (or by the Senate in a deadlock).',
          'Third parties have no special Senate confirmation role.',
          'The Electoral College still meets under constitutional timelines.',
          null
        ],
        explain: 'Third parties push neglected issues onto the national agenda and can affect margins in close races.'
      },
      {
        type: 'fill', skill: sElCollege,
        stem: 'What is the minimum number of electoral votes (out of 538) required to win a U.S. presidential election?',
        answer: [270],
        hint: 'A majority is more than half of 538 (538 ÷ 2 = 269, plus 1).',
        explain: 'Half of 538 is 269, so a candidate needs at least **270 electoral votes** for a majority.'
      },
      {
        type: 'mc', skill: sElData,
        stimulus: '**Practice polling note (invented):** A radio show asks listeners to call in and answer, "Do you favor eliminating all city parking meters?" Ninety-two percent of callers say yes.',
        stem: 'Why is this call-in poll unreliable for estimating what all city residents think?',
        choices: [
          'Radio stations are legally banned from reporting percentages.',
          'Call-in polls rely on a self-selected, non-random sample of people who listen and feel strongly enough to phone in.',
          'It failed to include residents from neighboring states.',
          'Any poll over 90% must be rounded errors.'
        ],
        answer: 1,
        hint: 'Compare a random sample of all residents with voluntary call-in participants.',
        coach: [
          'Stations may report call-in results; the issue is statistical bias.',
          null,
          'Only city residents are affected by city parking meters.',
          'High percentages can happen; the problem is who responded.'
        ],
        explain: 'Voluntary call-in polls suffer from **self-selection bias**—they reflect vocal listeners, not a random, representative cross-section of residents.'
      },
      {
        type: 'mc', skill: sElParties,
        stem: 'After presidential primaries and caucuses conclude in the spring, what two official functions does a major party\'s **national nominating convention** perform?',
        choices: [
          'It counts general-election ballots and appoints Supreme Court justices.',
          'It formally nominates the party\'s presidential and vice-presidential ticket and adopts the party platform.',
          'It sets federal income tax brackets for the coming four years.',
          'It replaces the Electoral College vote in November.'
        ],
        answer: 1,
        hint: 'Think of the formal summer gathering where delegates ratify who will represent the party and what policies the party supports.',
        coach: [
          'Congress counts Electoral College ballots in January, and the President nominates justices.',
          null,
          'Congress passes federal tax laws, not party conventions.',
          'The Electoral College meets in December after the November general election.'
        ],
        explain: 'At a **national nominating convention**, delegates formally confirm the party\'s **nominees** and ratify the **party platform**.'
      },
      {
        type: 'mc', skill: sElData,
        stem: 'Under the Supreme Court\'s *Citizens United v. FEC* (2010) framework, what distinguishes a **Super PAC** from an ordinary campaign committee?',
        choices: [
          'A Super PAC may raise and spend unlimited funds on political ads as long as it operates independently and does not coordinate with a candidate\'s campaign.',
          'A Super PAC can pass state tax laws directly.',
          'A Super PAC is required to hide all donors forever and merge with a candidate\'s staff.',
          'A Super PAC receives automatic federal matching funds without registering.'
        ],
        answer: 0,
        hint: 'Focus on the crucial legal rule separating independent spending from direct campaign coordination.',
        coach: [
          null,
          'Super PACs are private political committees with no lawmaking power.',
          'Super PACs must disclose donors to the FEC and are strictly barred from coordinating directly with candidates.',
          'Super PACs raise private donations rather than federal matching funds.'
        ],
        explain: '**Super PACs** can make unlimited **independent expenditures** advocating for or against candidates, provided they do **not coordinate** directly with campaigns.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sElParties,
        stem: 'What is the main purpose of a primary election?',
        choices: [
          'To ratify a constitutional amendment',
          'To count Electoral College ballots in Congress',
          'To select each political party\'s nominee before the general election',
          'To appoint Supreme Court justices'
        ],
        answer: 2,
        hint: 'Ask what happens before the final general election between rival parties.',
        coach: [
          'Amendments are ratified by state legislatures or conventions, not primaries.',
          'Congress counts electoral votes in January after the general election.',
          null,
          'Justices are nominated by the President and confirmed by the Senate.'
        ],
        explain: 'A **primary election** narrows each party\'s field to one nominee who advances to the general election.'
      },
      {
        type: 'mc', skill: sElParties,
        stem: 'What is the key difference between a political party and a Political Action Committee (PAC)?',
        choices: [
          'Parties nominate candidates on ballots; PACs raise and spend campaign funds to support or oppose candidates on behalf of an interest group.',
          'PACs can pass federal laws without Congress.',
          'Parties cannot endorse candidates for President.',
          'PACs are part of the Judicial branch.'
        ],
        answer: 0,
        hint: 'Compare running candidates under a party label versus fundraising for advocacy.',
        coach: [
          null,
          'Only Congress passes federal laws.',
          'Nominating and supporting presidential candidates is a party\'s central function.',
          'PACs are private political organizations, not government courts.'
        ],
        explain: '**Political parties** nominate and run candidates, whereas **PACs** pool donations to back or oppose candidates aligned with a group\'s interests.'
      },
      {
        type: 'fill', skill: sElCollege,
        stem: 'If a state has 18 U.S. Representatives in the House, how many total electoral votes does that state receive?',
        answer: [20],
        hint: 'Add the state\'s 2 U.S. Senators to its House seats.',
        explain: '18 House seats + 2 Senators = **20 electoral votes**.'
      },
      {
        type: 'mc', skill: sElCollege,
        stem: 'If no presidential candidate receives at least 270 electoral votes, which body chooses the President under the Twelfth Amendment?',
        choices: [
          'The U.S. House of Representatives (voting by state delegation)',
          'The U.S. Supreme Court',
          'A national run-off referendum of all voters',
          'The outgoing Cabinet'
        ],
        answer: 0,
        hint: 'Recall the constitutional contingency process in the legislative branch.',
        coach: [
          null,
          'The Supreme Court does not elect the President in an Electoral College tie.',
          'The Constitution does not use a national run-off referendum.',
          'The Cabinet has no role in selecting the next President.'
        ],
        explain: 'Under the Twelfth Amendment, if no candidate reaches 270 electoral votes, the **House of Representatives** elects the President (one vote per state delegation).'
      },
      {
        type: 'mc', skill: sElData,
        stem: 'A poll shows Candidate A at 50% and Candidate B at 48%, with a ±4% margin of error. What can you conclude?',
        choices: [
          'The percentages must add to 100%, so the poll is fake.',
          'Candidate B is mathematically certain to win.',
          'Because the 2-point gap is well inside the ±4% margin of error, either candidate could actually be ahead.',
          'Candidate A has an insurmountable lead.'
        ],
        answer: 2,
        hint: 'Compare the 2-point difference between candidates to the 4-point margin of error.',
        coach: [
          'The remaining 2% represents undecided voters.',
          'Candidate B could be behind or ahead within the margin of error.',
          null,
          'Candidate A\'s range (46%–54%) overlaps almost completely with Candidate B\'s (44%–52%).'
        ],
        explain: 'When the gap between candidates (2%) is smaller than the margin of error (±4%), the race is **statistically tied / too close to call**.'
      },
      {
        type: 'mc', skill: sElData,
        stem: 'Why do exit polls conducted as voters leave polling places sometimes mislead commentators early on election night?',
        choices: [
          'Exit polls only ask noncitizens how they voted.',
          'Mail-in/absentee voters and certain precincts may not be fully represented in early exit-poll interviews.',
          'Exit polls are illegal in presidential years.',
          'Voters are required by law to lie to pollsters.'
        ],
        answer: 1,
        hint: 'Think about which voters do NOT walk out of an in-person polling place on Election Day.',
        coach: [
          'Only people leaving polling stations after voting are interviewed.',
          null,
          'Exit polls are legal; they simply have sampling limits.',
          'Participation is voluntary, though response bias can affect accuracy.'
        ],
        explain: 'In-person exit polls can miss **mail-in or early voters** and must be weighted carefully across precincts before final results are counted.'
      },
      {
        type: 'mc', skill: sElParties,
        stimulus: '**Practice election map note (invented):** In State K, roughly 44% of voters consistently favor Party A, 44% consistently favor Party B, and 12% describe themselves as independent voters who split differently each election cycle.',
        stem: 'Why do presidential campaigns spend far more money and visit time in State K than in a state where 70% favor one party?',
        choices: [
          'Because State K\'s **swing voters** can tip its winner-take-all electoral votes in a close race',
          'Because candidates are legally barred from campaigning in states above 60% party loyalty',
          'Because swing voters cast two ballots each on Election Day',
          'Because State K chooses the Senate Speaker'
        ],
        answer: 0,
        hint: 'Connect undecided/independent swing voters with winner-take-all Electoral College strategy.',
        coach: [
          null,
          'Candidates may campaign anywhere; they simply focus resources where electoral votes are genuinely competitive.',
          'Every eligible voter casts one ballot.',
          'States do not choose a "Senate Speaker."'
        ],
        explain: 'In winner-take-all states with close margins, **swing voters** determine who captures all of that state\'s electoral votes.'
      },
      {
        type: 'mc', skill: sElData,
        stem: 'Why did Congress pass the Bipartisan Campaign Reform Act of 2002 targeting **"soft money"**?',
        choices: [
          'To ban all citizens from volunteering on campaigns',
          'To close a loophole allowing unlimited corporate, union, and wealthy donations to national political parties',
          'To require candidates to pay a poll tax before appearing on ballots',
          'To outlaw primary elections in swing states'
        ],
        answer: 1,
        hint: 'Recall the problem with unregulated donations flowing to national political parties before 2002.',
        coach: [
          'Volunteering is protected civic participation and unaffected by soft-money caps.',
          null,
          'Poll taxes were banned by the 24th Amendment (1964).',
          'Primaries remained governed by state and party rules.'
        ],
        explain: 'Before 2002, donors bypassed hard-money candidate limits by giving unlimited **soft money** to national parties; the law curbed that national party loophole.'
      }
    ]
  });

  /* ======================================================================
     LESSON 7: ss-citizenship — Citizens: Rights and Responsibilities (15m)
     ====================================================================== */
  const sCitPath = 'Distinguish citizenship paths and noncitizen statuses';
  const sCitDuty = 'Separate legal duties from voluntary civic engagement';
  const sCitVote = 'Navigate voter registration, ballots, and nonpartisan information';

  L({
    id: 'ss-citizenship',
    guided: true,
    objectives: [
      'Explain birthright citizenship, naturalization requirements, and differences among resident aliens (green card holders), nonresident aliens (visa holders), and refugees',
      'Distinguish mandatory civic duties (obeying laws, paying taxes, jury service) from voluntary civic responsibilities (voting, volunteering, public comment)',
      'Navigate practical voter registration, polling-place and absentee rules, and nonpartisan ballot guides',
      'Interpret voter turnout data across election cycles'
    ],
    examples: {
      [sCitPath]: 'Paths to citizenship and legal statuses',
      [sCitDuty]: 'Civic duties, responsibilities, and participation',
      [sCitVote]: 'Practical guide to registering and voting'
    },
    body: `
      **Quick check** · Which of these is a **mandatory legal duty** for U.S. citizens rather than a voluntary choice: **voting in a local election** or **serving on a jury if summoned**?

      :::solution Check your answer
      **Serving on a jury if summoned.** Voting is a vital civic responsibility and right, but it is voluntary; jury service, obeying laws, and paying lawful taxes are mandatory legal duties.
      :::

      Suppose two neighbors live in the same apartment building. One moved here five years ago with a green card (lawful permanent resident) and is studying for her naturalization interview; the other was born in Ohio. Which rights and duties do they share right now, and which belong only to citizens? Keep that comparison in mind as we review citizenship and civic life.

      :::solution Check your hunch
      Both must **obey laws and pay taxes**, and both enjoy **constitutional due process and free speech**. However, **voting in federal elections, serving on juries, and holding a U.S. passport** require U.S. citizenship.
      :::

      If you watch the video, listen for the difference between mandatory civic duties and voluntary civic responsibilities.

      {{video}}

      ## Paths to citizenship and legal statuses

      **Citizenship** is full legal membership in a nation, carrying both protections and obligations. Understanding how people become citizens—and how different noncitizen statuses work—helps you read civic policies and immigration charts accurately.

      Why does the Fourteenth Amendment protect **birthright citizenship**? To ensure that anyone born on U.S. soil (subject to U.S. jurisdiction) is automatically a citizen, preventing states from creating a permanent second-class population.

      - **Birthright citizenship:** Automatic citizenship for anyone born in the United States (or born abroad to U.S. citizen parents meeting legal rules).
      - **Naturalization:** The legal process for a lawful permanent resident (generally age 18+, 5 years of permanent residence—or 3 if married to a U.S. citizen—good moral character, English & U.S. civics test, and Oath of Allegiance) to become a U.S. citizen.
      - **Lawful permanent resident (green card holder):** Authorized to live and work permanently in the U.S., pays taxes, and is protected by laws, but cannot vote in federal elections or serve on federal juries. In federal tax and legal terminology, a green card holder is a **resident alien**—a noncitizen living permanently (or meeting long-term residency tests) inside the United States.
      - **Nonimmigrant visa holder (nonresident alien):** Authorized to stay temporarily for a specific purpose (such as studying, tourism, or temporary seasonal work) while keeping permanent home ties abroad—legally termed a **nonresident alien**.
      - **Refugee:** A person granted protection after fleeing persecution in their home country because of race, religion, nationality, political opinion, or social group.

      {{check:0}}

      {{check:4}}

      ## Civic duties, responsibilities, and participation

      **Civic duties** are actions required by law so the constitutional system can function; **civic responsibilities** are voluntary actions citizens take to keep democracy responsive and communities strong.

      Why is **jury duty** mandatory even though it disrupts work schedules? Because the **Sixth Amendment** guarantees every accused person an impartial jury of peers—a right that collapses if citizens refuse to serve.

      | Mandatory civic duties | Voluntary civic responsibilities |
      |---|---|
      | Obey federal, state, and local laws | Register and vote in local, state, and federal elections |
      | Pay lawful income, sales, and property taxes | Attend school board or city council meetings |
      | Serve on a jury when summoned (citizens) | Volunteer, join neighborhood/civic associations, stay informed |
      | Register for Selective Service (required for most males ages 18–25) | Contact elected officials or sign petitions |

      ${turnoutChart}

      :::example Reading the voter turnout chart
      Look at the peak and dip years on the line chart: **presidential election years** (2012, 2016, 2020) stay above 60%, while **midterm congressional years** (2014, 2018, 2022) drop to 42%–53%—even though Congress and state/local leaders decide taxes, schools, and local laws.
      :::

      {{check:1}}

      {{check:2}}

      ## Practical guide to registering and voting

      **Voter registration** is the process of adding your name and current address to your local election roll so officials can verify eligibility and assign the correct ballot for your district. Knowing the practical steps—from checking registration deadlines to comparing **nonpartisan voter guides**—turns the constitutional right to vote into an easy routine.

      Why prepare before Election Day? Deadlines for registering, rules for requesting an **absentee or mail-in ballot**, and photo/address ID checks vary by state, and local ballots often include nonpartisan judges, school levies, and ballot initiatives alongside federal races.

      :::steps Practical checklist for voting in U.S. elections
      1. **Register and verify early:** Check your state or county election office website ahead of the registration deadline (and update registration whenever you move or change your name).
      2. **Research the full ballot using nonpartisan sources:** Read official state **ballot pamphlets** (which summarize propositions and include pro/con arguments) or nonpartisan civic guides (such as the League of Women Voters or candidate questionnaires) rather than relying solely on campaign ads.
      3. **Choose your voting method:** Vote at an **early voting** site, at your assigned neighborhood **polling place** on Election Day (confirming hours and any required ID), or by **absentee / mail-in ballot** (following signature and return-deadline instructions carefully).
      :::

      {{check:5}}

      ## Returning to our opening comparison

      Returning to the two neighbors: both pay taxes, obey laws, and hold First and Fourth Amendment protections. Once the green-card holder passes her civics exam and takes the **Oath of Allegiance** through **naturalization**, she gains the right to vote in federal elections, serve on juries, and hold a U.S. passport—just like her Ohio-born neighbor.

      {{check:3}}
    `,
    checks: [
      {
        type: 'drag', skill: sCitPath,
        stem: 'Match each person\'s description to the correct legal status.',
        items: [
          'A graduate student authorized to stay in the U.S. for two years while completing a degree',
          'A person who has held a green card for five years, passes a civics test, and takes the Oath of Allegiance',
          'A person admitted to the U.S. after fleeing political persecution in their home country'
        ],
        targets: [
          { label: 'Naturalized citizen', answer: [1] },
          { label: 'Nonimmigrant visa holder', answer: [0] },
          { label: 'Refugee', answer: [2] }
        ],
        hint: 'Match temporary study to visa holder, Oath of Allegiance to naturalized citizen, and fleeing persecution to refugee.',
        explain: 'Temporary study uses a **visa**; taking the civics test and Oath completes **naturalization**; fleeing persecution defines a **refugee**.'
      },
      {
        type: 'mc', skill: sCitDuty,
        stem: 'Which activity is a mandatory legal duty rather than a voluntary civic responsibility?',
        choices: [
          'Voting in a presidential primary election',
          'Writing a letter to a city council member',
          'Volunteering at a neighborhood food pantry',
          'Appearing for jury service when summoned by a court'
        ],
        answer: 3,
        hint: 'Ask which item carries legal penalties if ignored.',
        coach: [
          'Voting is a vital civic responsibility, not legally compulsory in the United States.',
          'Petitioning officials is a protected right, not a legal requirement.',
          'Community volunteering is valuable, but entirely voluntary.',
          null
        ],
        explain: '**Serving on a jury when summoned** is a mandatory civic duty that supports the Sixth Amendment right to a jury trial.'
      },
      {
        type: 'mc', skill: sCitDuty, contextInLesson: true, stimulus: turnoutChart,
        stem: 'According to the practice Voter Turnout chart, how many percentage points higher was turnout in the 2020 presidential election than in the 2022 midterm election?',
        choices: ['14 percentage points', '20 percentage points', '25 percentage points', '6 percentage points'],
        answer: 1,
        hint: 'Subtract the 2022 percentage (47%) from the 2020 percentage (67%).',
        coach: [
          'Check the 2020 and 2022 data points: 67% minus 47%.',
          null,
          '25 percentage points would be 67% minus 42% (which was 2014).',
          '6 percentage points is the gap between 2016 (61%) and 2020 (67%).'
        ],
        explain: '2020 turnout was **67%** and 2022 turnout was **47%**, a difference of **20 percentage points**.'
      },
      {
        type: 'dropdown', skill: sCitPath,
        stem: 'A lawful permanent resident (green card holder) is legally required to [[0]], but must complete [[1]] before voting in federal elections.',
        blanks: [
          { options: ['pay lawful taxes', 'serve in Congress', 'vote in every primary'], answer: 0 },
          { options: ['naturalization', 'a tourist visa', 'jury service'], answer: 0 }
        ],
        hint: 'Check what noncitizens already do by law versus what requires full U.S. citizenship.',
        explain: 'Lawful permanent residents must **pay taxes** and obey laws, and must complete **naturalization** to vote in federal elections.'
      },
      {
        type: 'dropdown', skill: sCitPath,
        stem: 'Under federal status rules, a green card holder authorized to live permanently in the U.S. is classified as a [[0]], whereas an international visitor here on a 90-day tourist visa is classified as a [[1]].',
        blanks: [
          { options: ['resident alien', 'nonresident alien', 'naturalized voter'], answer: 0 },
          { options: ['resident alien', 'nonresident alien', 'birthright citizen'], answer: 1 }
        ],
        hint: 'Match permanent residence (green card) versus short-term temporary stay (tourist visa).',
        explain: 'A green card holder living permanently in the U.S. is a **resident alien**, whereas a short-term visa visitor is a **nonresident alien**.'
      },
      {
        type: 'mc', skill: sCitVote,
        stimulus: '**Practice voter scenario (invented):** Elena moved across town in September, plans to travel out of state on Tuesday' + "'" + 's Election Day in November, and wants to understand three local bond measures before voting.',
        stem: 'Which steps should Elena take under standard state voting procedures?',
        choices: [
          'Wait until December to update her address and vote at her old polling place anyway.',
          'Update her voter registration address before her state\'s deadline, request an absentee/mail-in ballot early, and review a nonpartisan state voter pamphlet on the bond measures.',
          'Ask a candidate\'s campaign flyer for an unbiased explanation of all three measures.',
          'Skip registration because citizens automatically receive ballots without an updated address.'
        ],
        answer: 1,
        hint: 'Address all three parts of Elena\'s situation: moving, traveling on Election Day, and researching local bond measures neutrally.',
        coach: [
          'Voting after the deadline or at an outdated precinct can cause your ballot to be rejected or limited.',
          null,
          'Campaign flyers are partisan advocacy, not nonpartisan ballot guides.',
          'Most states require updating registration when you move so you receive the correct local ballot.'
        ],
        explain: 'Updating registration before the deadline ensures the right local ballot; requesting an **absentee ballot** covers Election Day travel; and **nonpartisan voter pamphlets** give balanced pros and cons.'
      }
    ],
    keyPoints: [
      'People become U.S. citizens by birth (on U.S. soil or through qualifying citizen parents) or by naturalization.',
      'Lawful permanent residents (resident aliens), temporary visa holders (nonresident aliens), and refugees each hold distinct legal authorizations and rights.',
      'Civic duties (obeying laws, paying taxes, jury duty) are legally required; civic responsibilities (voting, volunteering, public participation) are voluntary.',
      'To cast a ballot smoothly, check state registration deadlines, confirm polling-place or absentee rules, and consult nonpartisan voter guides.',
      'Presidential elections consistently draw higher turnout than midterm elections, even though midterms decide Congress and many state/local offices.'
    ],
    quiz: [
      {
        type: 'mc', skill: sCitPath, followUp: true,
        stem: 'Which step is part of the standard U.S. naturalization process for an adult lawful permanent resident?',
        choices: [
          'Winning a local city council election first',
          'Renouncing all rights under the Bill of Rights',
          'Purchasing real estate in at least two states',
          'Demonstrating basic English ability and passing a U.S. history and civics exam before taking an Oath of Allegiance'
        ],
        answer: 3,
        hint: 'Recall the residency, test, and oath steps required to become a naturalized citizen.',
        coach: [
          'Noncitizens cannot run for federal or most local offices before naturalizing.',
          'Naturalized citizens gain full constitutional rights rather than giving them up.',
          'Property ownership is never a requirement for U.S. citizenship.',
          null
        ],
        explain: 'Adult applicants for **naturalization** demonstrate residency, pass an English and **U.S. civics exam**, and take the **Oath of Allegiance**.'
      },
      {
        type: 'mc', skill: sCitDuty, followUp: true,
        stimulus: '**Practice civic survey (invented):** In a county survey of 400 residents, 68% say they always read local news, 44% attended a public meeting, and 18% asked to be excused from jury duty without a valid legal reason.',
        prediction: 'Before looking at the choices, why does skipping jury duty harm other citizens\' constitutional rights?',
        predictionHint: 'Connect citizen juries to the Sixth Amendment.',
        stem: 'Why do courts treat jury duty as a mandatory legal obligation rather than a voluntary activity like attending a public meeting?',
        choices: [
          'Because the Sixth Amendment right to an impartial jury depends on citizens participating across the community',
          'Because juries pass local tax laws',
          'Because only jurors are allowed to vote in the next election',
          'Because jury service pays higher wages than regular jobs'
        ],
        answer: 0,
        hint: 'Link citizen jury pools to the Sixth Amendment\'s guarantee of an impartial jury.',
        coach: [
          null,
          'Legislatures and voters pass taxes; juries decide facts in court cases.',
          'Voting rights do not depend on having been called for jury duty.',
          'Jury stipends are modest; duty is grounded in constitutional fairness, not pay.'
        ],
        explain: 'Mandatory **jury duty** ensures criminal and civil courts have an impartial cross-section of the community to uphold **Sixth Amendment** trial rights.'
      },
      {
        type: 'mc', skill: sCitPath,
        stem: 'How does a lawful permanent resident (green card holder) differ from a nonimmigrant student visa holder?',
        choices: [
          'A student visa holder automatically becomes a citizen upon graduation.',
          'A green card holder can vote for President immediately.',
          'A green card holder is authorized to live and work permanently in the U.S., whereas a student visa is temporary and tied to schooling.',
          'Only the student visa holder pays sales tax.'
        ],
        answer: 2,
        hint: 'Compare "permanent resident" with "temporary nonimmigrant visa."',
        coach: [
          'Graduating from a university does not automatically grant citizenship.',
          'Voting in federal elections requires U.S. citizenship.',
          null,
          'Everyone buying taxable goods pays sales tax.'
        ],
        explain: 'A **lawful permanent resident** has long-term authorization to live and work in the U.S. and may apply for naturalization later, whereas a **student visa** is temporary.'
      },
      {
        type: 'mc', skill: sCitDuty,
        stem: 'A neighborhood group organizes a voter registration drive and writes letters to the state legislature about bridge repairs. How are these actions best classified?',
        choices: [
          'Mandatory civic duties required by federal law',
          'Judicial review actions',
          'Voluntary civic participation protected by the First Amendment',
          'Executive orders'
        ],
        answer: 2,
        hint: 'Ask whether the government forces citizens to run drives or write letters, or protects their freedom to do so.',
        coach: [
          'Neither running a registration drive nor writing legislators is legally required.',
          'Judicial review is exercised by courts, not neighborhood groups.',
          null,
          'Executive orders are issued by executives, not private residents.'
        ],
        explain: 'Organizing community drives and petitioning lawmakers are forms of **voluntary civic participation** protected by First Amendment freedoms.'
      },
      {
        type: 'fill', skill: sCitDuty,
        stimulus: '**Practice data (invented):** County A has 50,000 registered voters. In the 2022 midterm, 24,000 ballots were cast.',
        stem: 'What was County A\'s voter turnout percentage in 2022?',
        suffix: '%',
        answer: [48],
        hint: 'Divide 24,000 ballots by 50,000 registered voters, then multiply by 100.',
        explain: '24,000 ÷ 50,000 = 0.48 = **48%** turnout.'
      },
      {
        type: 'mc', skill: sCitPath,
        stem: 'In the late 1800s, the federal civil service merit system (starting with the Pendleton Act of 1883) replaced much of the political patronage ("spoils") system. What was the goal of this reform?',
        choices: [
          'To hire government workers based on competitive exams and qualifications rather than party loyalty',
          'To let presidents fire all federal judges after each election',
          'To require all federal workers to run for Congress',
          'To abolish all federal agencies'
        ],
        answer: 0,
        hint: 'Contrast "merit" (competence and exams) with "patronage" (political favors).',
        coach: [
          null,
          'Federal judges hold constitutional lifetime tenure and were never part of civil service patronage.',
          'Civil service employees are nonpartisan staff, not members of Congress.',
          'Merit reform professionalized agencies rather than abolishing them.'
        ],
        explain: 'The **civil service merit system** shifted government hiring toward exams and professional qualifications rather than political favors.'
      },
      {
        type: 'mc', skill: sCitVote, followUp: true,
        stimulus: '**Practice civic comparison (invented):** Before a November election, a first-time voter sees four websites explaining a state minimum-wage ballot measure: (1) an official state Secretary of State voter pamphlet printing full bill text plus independent budget impact and pro/con statements; (2) a restaurant lobbyist blog; (3) an anonymous social media meme; and (4) a union campaign postcard.',
        stem: 'Which source provides the strongest **nonpartisan** baseline for understanding what the ballot measure actually proposes?',
        choices: [
          'The official state voter pamphlet with bill text and pro/con arguments',
          'The anonymous social media meme',
          'The restaurant lobbyist blog alone',
          'The union campaign postcard alone'
        ],
        answer: 0,
        hint: 'Look for the source designed to present official text, fiscal analysis, and both sides without endorsing a vote.',
        coach: [
          null,
          'Anonymous memes frequently distort numbers and skip actual bill text.',
          'A lobbyist blog represents one interested industry\'s viewpoint.',
          'A campaign postcard argues one side rather than presenting neutral text and both arguments.'
        ],
        explain: 'Official **state voter pamphlets** (and nonpartisan civic guides like the League of Women Voters) summarize actual legal language, fiscal notes, and **both pro and con views**.'
      },
      {
        type: 'mc', skill: sCitPath,
        stimulus: '**Practice tax and residency note (invented):** Mateo lives in the U.S. on a temporary 10-month student exchange visa and plans to return home after exams. His cousin Sofia holds a green card, owns a home in Chicago, and has lived and worked in the U.S. for four years.',
        stem: 'In U.S. legal and tax classifications, how are Mateo and Sofia categorized?',
        choices: [
          'Mateo is a resident alien; Sofia is a nonresident alien.',
          'Both Mateo and Sofia are birthright citizens.',
          'Mateo is a nonresident alien; Sofia is a resident alien (lawful permanent resident).',
          'Neither Mateo nor Sofia is subject to U.S. laws.'
        ],
        answer: 2,
        hint: 'Match temporary visa stay vs. permanent green-card residence.',
        coach: [
          'You reversed them: Sofia holds permanent residency (green card), while Mateo is here temporarily.',
          'Neither was born in the U.S. or naturalized yet.',
          null,
          'Both must obey U.S. laws while living in the country.'
        ],
        explain: 'Mateo\'s temporary visa makes him a **nonresident alien**, whereas Sofia\'s permanent green card status classifies her as a **resident alien**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCitPath,
        stem: 'Which person holds U.S. citizenship automatically at birth under the Fourteenth Amendment?',
        choices: [
          'Anyone visiting the United States on a 30-day tourist visa',
          'A refugee arriving at a U.S. airport',
          'Any adult who has worked in the U.S. for three years',
          'A baby born inside the United States (subject to U.S. jurisdiction)'
        ],
        answer: 3,
        hint: 'Look at the first sentence of the Fourteenth Amendment: "All persons born or naturalized in the United States..."',
        coach: [
          'A tourist visa grants temporary entry, not citizenship.',
          'Refugees receive protected status and may apply for permanent residence and naturalization later.',
          'Working in the U.S. does not automatically confer citizenship without naturalization.',
          null
        ],
        explain: 'Under the Fourteenth Amendment, **birth on U.S. soil** (subject to U.S. jurisdiction) grants birthright citizenship.'
      },
      {
        type: 'mc', skill: sCitPath,
        stem: 'Which right belongs to a U.S. citizen but NOT to a lawful permanent resident?',
        choices: [
          'Fair compensation if private property is taken for public use',
          'Voting in U.S. presidential and congressional elections',
          'Protection from unreasonable searches under the Fourth Amendment',
          'Freedom of religion under the First Amendment'
        ],
        answer: 1,
        hint: 'Constitutional protections for "persons" apply broadly; which right is tied specifically to citizenship?',
        coach: [
          'Fifth Amendment property and due process protections apply to persons generally.',
          null,
          'Fourth Amendment privacy protections apply broadly.',
          'First Amendment protections apply to residents as well as citizens.'
        ],
        explain: 'Voting in federal elections (along with federal jury service and holding a U.S. passport) is reserved for **U.S. citizens**.'
      },
      {
        type: 'mc', skill: sCitDuty,
        stem: 'Which pair lists ONLY mandatory civic duties for U.S. citizens?',
        choices: [
          'Attending town halls and paying property taxes',
          'Voting in local elections and joining a political party',
          'Volunteering at a library and obeying traffic laws',
          'Paying lawful taxes and serving on a jury when summoned'
        ],
        answer: 3,
        hint: 'Check that BOTH items in the pair are required by law.',
        coach: [
          'Attending town halls is voluntary.',
          'Both voting and joining a political party are voluntary.',
          'Volunteering at a library is voluntary.',
          null
        ],
        explain: '**Paying taxes** and **serving on a jury when summoned** are both legally required civic duties.'
      },
      {
        type: 'mc', skill: sCitDuty,
        stem: 'Why is a non-presidential federal election (held every four years halfway through a President\'s term) called a midterm election, and why does it matter?',
        choices: [
          'Only state governors appear on midterm ballots.',
          'Voters elect all 435 House members and one-third of the Senate, shaping which party controls Congress.',
          'Midterm elections decide whether to keep the Supreme Court.',
          'Turnout in midterms is always higher than in presidential years.'
        ],
        answer: 1,
        hint: 'Recall House 2-year terms and Senate 6-year staggered terms.',
        coach: [
          'Every U.S. House seat and one-third of U.S. Senate seats are on the federal midterm ballot too.',
          null,
          'Supreme Court justices are appointed for life, not elected in midterms.',
          'Turnout is historically much *lower* in midterm elections than in presidential years.'
        ],
        explain: '**Midterm elections** decide all 435 House seats, one-third of the Senate, and many state and local offices—directly shaping national lawmaking.'
      },
      {
        type: 'mc', skill: sCitVote,
        stem: 'Why should a registered voter check their county election office rules several weeks **before** Election Day if they plan to vote by **absentee / mail-in ballot**?',
        choices: [
          'Because states set advance request deadlines, witness or signature rules, and mail return cutoffs that can disqualify late ballots',
          'Because absentee ballots can only be cast in presidential primaries',
          'Because voters must retake a civics test every time they request a mail-in ballot',
          'Because polling places close permanently for voters who request absentee rules'
        ],
        answer: 0,
        hint: 'Focus on deadlines and technical signature/return requirements.',
        coach: [
          null,
          'Absentee/mail-in ballots are used in local, primary, midterm, and presidential general elections.',
          'Only naturalization applicants take a civics exam—never registered voters.',
          'Checking rules early preserves your options rather than closing polling places.'
        ],
        explain: 'Absentee and mail-in ballots require meeting **request deadlines, signature/ID rules, and return cutoffs** so your vote counts.'
      },
      {
        type: 'mc', skill: sCitVote,
        stem: 'A citizen who registered to vote at age 18 recently moved to a new county within the same state. What is the safest step to take before the next election?',
        choices: [
          'Wait until after Election Day to update county records',
          'Assume federal tax returns automatically update local polling-place rolls',
          'Update voter registration with the new county address ahead of the state deadline',
          'Vote twice—once in the old county and once in the new county'
        ],
        answer: 2,
        hint: 'Registration lists are tied to your current residence so you get the right local ballot.',
        coach: [
          'Waiting until after Election Day leaves you unassigned or registered in the wrong local district.',
          'Tax filings do not automatically update local election precincts unless your state offers an explicit opt-in.',
          null,
          'Voting twice is illegal—update your address so you cast one valid ballot in your new district.'
        ],
        explain: 'Updating your **voter registration** when you move ensures your name appears at your **new polling place** with the right local school and city races.'
      },
      {
        type: 'mc', skill: sCitPath,
        stem: 'Which statement accurately describes the rights of a **resident alien (green card holder)** compared with a **nonresident alien (temporary tourist or student visa holder)**?',
        choices: [
          'Only a nonresident alien may vote for President.',
          'A resident alien may live and work permanently in the U.S. and apply for naturalization later, whereas a nonresident alien is admitted temporarily for a specific purpose.',
          'Both resident aliens and nonresident aliens are automatically U.S. citizens after one year.',
          'Neither group receives Fourth Amendment or due-process protections in U.S. courts.'
        ],
        answer: 1,
        hint: 'Contrast permanent residence and eligibility for future naturalization with temporary nonimmigrant stay.',
        coach: [
          'Neither resident nor nonresident aliens may vote in federal elections.',
          null,
          'Citizenship requires birthright qualification or completing naturalization (normally 3–5 years of permanent residence plus civics testing).',
          'Constitutional due-process protections for "persons" apply even to noncitizens.'
        ],
        explain: 'A **resident alien (lawful permanent resident)** has indefinite authorization to live and work in the U.S. and a path to naturalization, unlike a temporary **nonresident alien**.'
      }
    ]
  });

  /* ======================================================================
     LESSON 8: ss-cases — Landmark Supreme Court Cases (20m)
     ====================================================================== */
  const sCasCourts = 'Trace how cases reach the U.S. Supreme Court';
  const sCasRights = 'Apply landmark civil rights and judicial review rulings';
  const sCasAccused = 'Identify constitutional protections in speech and trial rulings';

  L({
    id: 'ss-cases',
    guided: true,
    objectives: [
      'Trace the three-tier federal court hierarchy from trial courts to appeals courts to the Supreme Court',
      'Compare Marbury v. Madison, Plessy v. Ferguson, Brown v. Board of Education, and Cooper v. Aaron',
      'Explain how Gideon v. Wainwright and Texas v. Johnson applied the Sixth and First Amendments'
    ],
    examples: {
      [sCasCourts]: 'The federal court hierarchy and judicial review',
      [sCasRights]: 'Equal protection from Plessy to Brown',
      [sCasAccused]: 'Rights of the accused and free expression'
    },
    body: `
      **Quick check** · In a federal trial court, a jury finds a defendant guilty, and the defense lawyer argues the judge barred key evidence illegally. Does an **appeals court** hold a brand-new jury trial, or review whether the trial judge followed the law?

      :::solution Check your answer
      **An appeals court reviews whether the trial judge followed the law and Constitution.** Appeals courts do not call witnesses or seat new juries; they examine the written trial record and legal briefs.
      :::

      Suppose a state legislature in 1958 announces it will ignore *Brown v. Board of Education* because the U.S. Constitution does not specifically mention public schools. Can a state refuse to follow a Supreme Court interpretation of the Fourteenth Amendment? Keep that question in mind as we examine landmark cases.

      :::solution Check your hunch
      **No.** Under the **Supremacy Clause** and *Cooper v. Aaron* (1958), state officials are legally bound by Supreme Court interpretations of the U.S. Constitution.
      :::

      If you watch the video, listen for how *Brown v. Board of Education* (1954) overturned *Plessy v. Ferguson* (1896).

      {{video}}

      ## The federal court hierarchy and judicial review

      The **federal judiciary** is a three-level court system where cases begin with evidence at trial, move upward if a party appeals a legal error, and can reach the nine-justice U.S. Supreme Court. Knowing what happens at each level keeps you from confusing trial verdicts with constitutional appeals.

      Why does the Supreme Court hear only a small fraction of the thousands of petitions sent to it each year? Because it focuses mainly on cases raising major **constitutional questions** or conflicting rulings across federal **Courts of Appeals**.

      ${courtHierarchySvg}

      In ***Marbury v. Madison* (1803)**, Chief Justice John Marshall established **judicial review**—the Supreme Court's authority to declare an act of Congress (and later state laws or executive actions) unconstitutional and void. Even then, critics such as Thomas Jefferson worried that unelected lifetime judges could wield too much power, showing that the scope of judicial review has been debated since the early republic.

      {{check:0}}

      ## Equal protection from Plessy to Brown

      **Precedent** is an earlier court decision that guides later rulings—yet the Supreme Court can overturn its own precedent when a prior ruling proves constitutionally wrong. The clash between *Plessy v. Ferguson* and *Brown v. Board of Education* is one of the most frequently tested pairings on the GED.

      Why did *Brown* have to overturn *Plessy* directly rather than simply ordering slightly nicer facilities? Because *Plessy* treated legally enforced segregation as compatible with the Fourteenth Amendment's Equal Protection Clause, whereas *Brown* ruled that state-mandated racial separation itself creates inequality.

      | Case & year | Constitutional issue | Core holding |
      |---|---|---|
      | ***Dred Scott v. Sandford* (1857)** | Citizenship & slavery in territories | Ruled Black people could not be U.S. citizens and struck down the Missouri Compromise (later overturned by the 13th and 14th Amendments) |
      | ***Plessy v. Ferguson* (1896)** | 14th Amendment Equal Protection | Upheld racial segregation under the **"separate but equal"** doctrine, enabling Jim Crow laws |
      | ***Brown v. Board of Education* (1954)** | 14th Amendment Equal Protection | Overturned *Plessy* in public education, ruling **"separate educational facilities are inherently unequal"** |
      | ***Cooper v. Aaron* (1958)** | Supremacy Clause & integration | Confirmed states cannot nullify or ignore Supreme Court constitutional rulings |

      ### Majority, concurring, and dissenting Supreme Court opinions

      When the nine Justices decide a case, they publish written explanations that fall into three categories:
      - **Majority opinion:** Signed by at least five Justices (when all nine sit), this states the Court's official ruling and sets **binding legal precedent** nationwide.
      - **Concurring opinion:** Written by a Justice who votes **with** the majority's outcome, but explains different or narrower legal reasoning.
      - **Dissenting opinion:** Written by Justices who **disagree** with the majority's ruling. A dissent has **no binding legal force** when written—yet historically, powerful dissents guide future judges and citizens to overturn unjust precedents.

      In ***Plessy v. Ferguson* (1896)**, for example, **Justice John Marshall Harlan** wrote the lone dissent rejecting "separate but equal" laws: *"Our Constitution is color-blind, and neither knows nor tolerates classes among citizens."* Nearly sixty years later, *Brown v. Board of Education* (1954) adopted Harlan's core equality reasoning and overturned *Plessy*.

      {{check:1}}

      {{check:2}}

      {{check:5}}

      ## Rights of the accused and free expression

      **Civil liberties rulings** apply the Bill of Rights—often through the Fourteenth Amendment's Due Process Clause—to protect individuals against unfair state prosecutions or government censorship.

      Why does the First Amendment protect offensive or unpopular symbolic protest while the Sixth Amendment guarantees a lawyer even for people who cannot afford one? Because constitutional rights exist precisely to protect unpopular speakers and vulnerable defendants when majority opinion turns against them.

      - ***Gideon v. Wainwright* (1963):** Clarence Earl Gideon was charged with a felony in Florida and denied an appointed lawyer because state law provided counsel only in capital cases. The Supreme Court ruled unanimously that the **6th Amendment right to counsel** (applied to states via the 14th Amendment) requires states to provide a lawyer to felony defendants who cannot afford one.
      - ***Texas v. Johnson* (1989):** Gregory Lee Johnson was arrested for burning a U.S. flag during a political protest. The Supreme Court held that burning the flag as political expression is **symbolic speech** protected by the **1st Amendment**, even when the act deeply offends most observers.

      {{check:3}}

      ## Returning to our opening question

      If a state government claims it can ignore *Brown v. Board of Education*, *Cooper v. Aaron* (1958) answers directly: because the U.S. Constitution is the **"supreme Law of the Land"** under Article VI, state officials are bound by the Supreme Court's constitutional rulings.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sCasCourts, contextInLesson: true, stimulus: courtHierarchySvg,
        stem: 'According to the federal court hierarchy diagram, how does a U.S. Court of Appeals differ from a U.S. District Court?',
        choices: [
          'District Courts only hear constitutional amendments, while Appeals Courts seat criminal juries.',
          'Appeals Courts are higher than the U.S. Supreme Court.',
          'District Courts hold original trials with witnesses and juries, while Appeals Courts review legal errors from the trial record without a jury.',
          'District Courts appoint Supreme Court justices.'
        ],
        answer: 2,
        hint: 'Read the descriptions inside the bottom and middle boxes of the diagram.',
        coach: [
          'Check the diagram carefully: District Courts are trial courts with juries, not Appeals Courts.',
          'The Supreme Court sits at the top of the diagram above the 13 Courts of Appeals.',
          null,
          'The President nominates and the Senate confirms justices.'
        ],
        explain: '**District Courts** conduct trials with witnesses and juries, whereas **Courts of Appeals** review the trial record for legal errors without a jury.'
      },
      {
        type: 'drag', skill: sCasRights,
        stem: 'Match each landmark Supreme Court case to its constitutional holding.',
        items: [
          'Declared "separate educational facilities are inherently unequal," overturning segregation in public schools',
          'Established judicial review, allowing federal courts to strike down unconstitutional laws',
          'Upheld state-mandated racial segregation under the "separate but equal" doctrine'
        ],
        targets: [
          { label: 'Marbury v. Madison (1803)', answer: [1] },
          { label: 'Plessy v. Ferguson (1896)', answer: [2] },
          { label: 'Brown v. Board of Education (1954)', answer: [0] }
        ],
        hint: 'Match 1803 judicial review, 1896 "separate but equal," and 1954 "inherently unequal."',
        explain: '*Marbury* (1803) established **judicial review**; *Plessy* (1896) upheld **"separate but equal"**; *Brown* (1954) overturned *Plessy* in public education.'
      },
      {
        type: 'mc', skill: sCasRights,
        stem: 'Which constitutional clause did the Supreme Court rely on in Brown v. Board of Education (1954) to rule that state-segregated public schools are unconstitutional?',
        choices: [
          'The Equal Protection Clause of the Fourteenth Amendment',
          'The Second Amendment right to bear arms',
          'The Fifth Amendment protection against double jeopardy',
          'The Necessary and Proper Clause of Article I'
        ],
        answer: 0,
        hint: 'Look at the constitutional basis shared by both Plessy (1896) and Brown (1954).',
        coach: [
          null,
          'The Second Amendment was not involved in school segregation.',
          'Double jeopardy applies to repeat criminal trials, not public schools.',
          'Article I defines Congress\'s implied powers, not state school segregation.'
        ],
        explain: 'In *Brown v. Board of Education*, the Court ruled that segregated public schools violate the **Equal Protection Clause of the Fourteenth Amendment**.'
      },
      {
        type: 'dropdown', skill: sCasAccused,
        stem: 'In Gideon v. Wainwright (1963), the Supreme Court held that the [[0]] guarantees indigent felony defendants an appointed lawyer in state courts. In Texas v. Johnson (1989), the Court ruled that political flag burning is protected as symbolic speech under the [[1]].',
        blanks: [
          { options: ['First Amendment', 'Sixth Amendment', 'Eighth Amendment'], answer: 1 },
          { options: ['First Amendment', 'Fourth Amendment', 'Tenth Amendment'], answer: 0 }
        ],
        hint: 'Connect right to legal counsel (6th) and free political expression (1st).',
        explain: '*Gideon* enforced the **Sixth Amendment** right to counsel; *Texas v. Johnson* protected symbolic political expression under the **First Amendment**.'
      },
      {
        type: 'mc', skill: sCasRights,
        stimulus: '**Practice historical summary:** In 1957–1958, Arkansas officials argued that a state governor and legislature were not bound by the Supreme Court\'s 1954 *Brown* ruling unless Congress passed a specific law forcing integration.',
        stem: 'How did the Supreme Court respond in Cooper v. Aaron (1958)?',
        choices: [
          'It ruled that under the Supremacy Clause, Supreme Court interpretations of the Constitution bind state officials.',
          'It agreed that states could pause integration indefinitely.',
          'It returned the case to a state jury.',
          'It repealed the Fourteenth Amendment.'
        ],
        answer: 0,
        hint: 'Recall what the Supremacy Clause says about the U.S. Constitution and state officials.',
        coach: [
          null,
          'The Court unanimously rejected Arkansas\'s claim.',
          'Constitutional authority under Article VI is a legal question, not a state jury question.',
          'Courts cannot repeal constitutional amendments.'
        ],
        explain: 'In ***Cooper v. Aaron* (1958)**, the Supreme Court affirmed that state officials are bound by constitutional rulings under Article VI\'s **Supremacy Clause**.'
      },
      {
        type: 'dropdown', skill: sCasRights,
        stem: 'When five Supreme Court Justices agree on both the outcome and reasoning of a ruling, their written decision is the [[0]] opinion that sets binding precedent. When a Justice disagrees with the outcome—as Justice Harlan did in Plessy v. Ferguson (1896)—that Justice writes a [[1]] opinion.',
        blanks: [
          { options: ['majority', 'concurring', 'dissenting'], answer: 0 },
          { options: ['majority', 'concurring', 'dissenting'], answer: 2 }
        ],
        hint: 'Match the binding 5+ Justice ruling to majority, and disagreement with the ruling to dissenting.',
        explain: 'The **majority opinion** sets binding precedent; a **dissenting opinion** explains why a Justice disagreed (and can inspire future reversals like *Brown* overturning *Plessy*).'
      }
    ],
    keyPoints: [
      'Federal cases start in District Courts (trials with juries), move to Courts of Appeals (legal review), and may reach the Supreme Court.',
      'Marbury v. Madison (1803) established judicial review—courts can strike down unconstitutional laws.',
      'Majority opinions set binding precedent, concurring opinions agree with the outcome for different reasons, and dissenting opinions preserve counterarguments that can reshape future law.',
      'Brown v. Board of Education (1954) overturned Plessy v. Ferguson (1896) under the 14th Amendment\'s Equal Protection Clause; Cooper v. Aaron (1958) confirmed states are bound by the ruling.',
      'Gideon v. Wainwright (1963) guaranteed appointed lawyers (6th Amendment), and Texas v. Johnson (1989) protected symbolic political speech (1st Amendment).'
    ],
    quiz: [
      {
        type: 'mc', skill: sCasCourts, followUp: true,
        stimulus: '**Historical context:** After *Marbury v. Madison* (1803), Thomas Jefferson wrote privately that letting unelected, lifetime federal judges alone decide what the Constitution means risked turning the Constitution into "a mere thing of wax in the hands of the judiciary."',
        prediction: 'Before looking at the choices, what concern was Jefferson raising about judicial review?',
        predictionHint: 'Notice who is making constitutional decisions—unelected judges appointed for life—versus elected representatives.',
        stem: 'Which tension in American democracy does Jefferson\'s critique highlight?',
        choices: [
          'Whether District Courts should eliminate all lawyers',
          'Whether states should abolish their own supreme courts',
          'Whether unelected judges with lifetime tenure hold too much power compared with elected branches',
          'Whether the President should serve for life'
        ],
        answer: 2,
        hint: 'Focus on the contrast between unelected lifetime judges and democratic accountability.',
        coach: [
          'Jefferson\'s critique was about judicial supremacy over the Constitution, not banning lawyers.',
          'Jefferson supported state institutions rather than abolishing state courts.',
          null,
          'The President is elected for four-year terms, not lifetime tenure.'
        ],
        explain: 'Jefferson worried that unchecked **judicial review** gave unelected lifetime judges excessive authority over elected branches.'
      },
      {
        type: 'mc', skill: sCasRights, followUp: true,
        stimulus: '**Paired Supreme Court holdings (public domain concepts):**\n- *Plessy v. Ferguson* (1896): Held that racially segregated railroad cars did not violate the 14th Amendment as long as facilities were equal.\n- *Brown v. Board of Education* (1954): Held that in public education, "the doctrine of \'separate but equal\' has no place. Separate educational facilities are inherently unequal."',
        stem: 'How did the 1954 Brown ruling directly reject the reasoning of Plessy?',
        choices: [
          'Brown argued that the 14th Amendment applied only to railroads, not schools.',
          'Brown concluded that legally mandated racial separation itself creates inequality, even if buildings or budgets look similar.',
          'Brown ruled that states could keep segregated schools if voters approved them.',
          'Brown relied on the Third Amendment rather than the Fourteenth Amendment.'
        ],
        answer: 1,
        hint: 'Focus on the word "inherently" in Brown\'s holding.',
        coach: [
          'Brown applied the 14th Amendment directly to public schools.',
          null,
          'Constitutional rights under the 14th Amendment cannot be voted away by a state majority.',
          'Brown was decided squarely under the 14th Amendment\'s Equal Protection Clause.'
        ],
        explain: '*Brown* declared separate schools **"inherently unequal,"** rejecting *Plessy*\'s claim that forced segregation could ever satisfy equal protection.'
      },
      {
        type: 'mc', skill: sCasAccused, followUp: true,
        stimulus: '**Practice legal scenario (invented):** A state court tries a low-income defendant for burglary without assigning a defense lawyer because the defendant cannot afford legal fees.',
        stem: 'Which landmark Supreme Court precedent does this state court\'s refusal violate?',
        choices: ['Marbury v. Madison', 'Plessy v. Ferguson', 'Dred Scott v. Sandford', 'Gideon v. Wainwright'],
        answer: 3,
        hint: 'Which 1963 ruling enforced the Sixth Amendment right to appointed counsel in state felony trials?',
        coach: [
          '*Marbury* established judicial review.',
          '*Plessy* addressed racial segregation on trains.',
          '*Dred Scott* was an 1857 ruling on slavery and citizenship.',
          null
        ],
        explain: '***Gideon v. Wainwright* (1963)** requires states to provide an attorney to felony defendants who cannot afford one.'
      },
      {
        type: 'mc', skill: sCasCourts,
        stem: 'If a federal District Court judge makes a legal mistake during a trial, what is the next court in the federal hierarchy where the losing side normally appeals?',
        choices: [
          'Directly to a county town hall',
          'A U.S. Court of Appeals',
          'The U.S. Senate Judiciary Committee',
          'The President\'s Cabinet'
        ],
        answer: 1,
        hint: 'Check the middle tier between District Courts and the Supreme Court.',
        coach: [
          'Town halls are local legislative/civic bodies, not appellate courts.',
          null,
          'Senate committees hold hearings and review judicial nominees; they do not hear case appeals.',
          'Executive agencies do not hear appeals from federal trial courts.'
        ],
        explain: 'Appeals from U.S. District Courts go first to a **U.S. Court of Appeals** before a party can petition the Supreme Court.'
      },
      {
        type: 'mc', skill: sCasAccused,
        stem: 'Why did the Supreme Court rule in Texas v. Johnson (1989) that burning a U.S. flag during a protest could not be criminalized under Texas law?',
        choices: [
          'Because the Fifth Amendment protects all outdoor fires',
          'Because states are barred from passing any criminal laws',
          'Because the flag belonged to a federal agency',
          'Because expressive political protest—even when deeply offensive—is protected symbolic speech under the First Amendment'
        ],
        answer: 3,
        hint: 'Focus on why the First Amendment protects unpopular political messages.',
        coach: [
          'The Fifth Amendment deals with trial due process and property, not flag protest.',
          'States pass most criminal laws, provided they do not violate First Amendment rights.',
          'Ownership of the cloth was not the constitutional reason.',
          null
        ],
        explain: 'The Court held that political flag burning is **symbolic speech** protected by the **First Amendment**, which shields even offensive political expression from government punishment.'
      },
      {
        type: 'mc', skill: sCasRights,
        stem: 'Which constitutional amendments permanently overturned the Supreme Court\'s 1857 ruling in Dred Scott v. Sandford?',
        choices: [
          'The 13th and 14th Amendments',
          'The 1st and 2nd Amendments',
          'The 18th and 21st Amendments',
          'The 22nd and 26th Amendments'
        ],
        answer: 0,
        hint: 'Dred Scott denied citizenship to Black Americans and protected slavery in territories; which post-Civil War amendments ended slavery and guaranteed birthright citizenship?',
        coach: [
          null,
          'The 1st and 2nd Amendments were ratified in 1791, decades before Dred Scott.',
          'The 18th and 21st Amendments enacted and repealed Prohibition.',
          'The 22nd and 26th Amendments addressed presidential terms and voting at age 18.'
        ],
        explain: 'The **13th Amendment (1865)** abolished slavery and the **14th Amendment (1868)** guaranteed birthright citizenship, nullifying *Dred Scott*.'
      },
      {
        type: 'mc', skill: sCasRights,
        stimulus: '**Primary source excerpt · Justice John Marshall Harlan, dissenting in *Plessy v. Ferguson* (1896; public domain):**\n\n> "Our Constitution is color-blind, and neither knows nor tolerates classes among citizens. In respect of civil rights, all citizens are equal before the law."',
        stem: 'Why did Justice Harlan\'s 1896 dissent remain historically important even though he lost the vote 7–1 in *Plessy v. Ferguson*?',
        choices: [
          'Because a dissenting opinion automatically overrides the seven Justices in the majority immediately',
          'Because it preserved a constitutional equality argument that later helped shape *Brown v. Board of Education* (1954)',
          'Because dissenting opinions are passed directly into constitutional amendments without state ratification',
          'Because Harlan\'s dissent applied only to federal tax laws'
        ],
        answer: 1,
        hint: 'Think about why losing Justices write detailed dissents instead of staying silent.',
        coach: [
          'A dissent does not carry immediate legal force—the majority ruling stands until overturned.',
          null,
          'Only Article V (Congress + 3/4 of states) can ratify constitutional amendments.',
          'Harlan was rejecting racial segregation under the 14th Amendment\'s civil rights protections.'
        ],
        explain: 'Although a **dissenting opinion** is not binding law when written, it preserves an enduring legal argument that future Supreme Courts—as in *Brown* (1954)—can adopt when overturning precedent.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCasCourts,
        stem: 'What principle was established by Chief Justice John Marshall in Marbury v. Madison (1803)?',
        choices: ['Popular sovereignty', 'Separate but equal', 'Judicial review', 'Executive privilege'],
        answer: 2,
        hint: 'Name the courts\' power to invalidate laws that conflict with the Constitution.',
        coach: [
          'Popular sovereignty comes from the Constitution\'s Preamble.',
          '"Separate but equal" came from Plessy v. Ferguson (1896).',
          null,
          'Executive privilege involves presidential communications, not Marbury.'
        ],
        explain: '***Marbury v. Madison* (1803)** established **judicial review**, affirming that the Supreme Court can strike down unconstitutional laws.'
      },
      {
        type: 'mc', skill: sCasCourts,
        stem: 'Why do appellate courts normally review legal arguments and the written trial record instead of calling new witnesses?',
        choices: [
          'Appellate courts only handle traffic tickets.',
          'Witnesses are legally banned from federal District Courts too.',
          'Appellate courts decide whether the trial court applied the law fairly, not re-argue witness testimony from scratch.',
          'The Seventh Amendment forbids appellate judges from reading transcripts.'
        ],
        answer: 2,
        hint: 'Separate the job of a trial court (finding facts) from an appeals court (checking legal procedure).',
        coach: [
          'Federal appellate courts review major civil, criminal, and constitutional appeals.',
          'Witnesses testify in District Courts, which are trial courts.',
          null,
          'Reading trial transcripts and briefs is the main work of appellate judges.'
        ],
        explain: 'Trial courts establish facts with witnesses and juries, while **appellate courts** review whether the trial judge applied the law and Constitution properly.'
      },
      {
        type: 'mc', skill: sCasRights,
        stem: 'Which 1896 Supreme Court ruling gave constitutional approval to Jim Crow segregation laws for nearly sixty years?',
        choices: ['Plessy v. Ferguson', 'Brown v. Board of Education', 'Texas v. Johnson', 'Gideon v. Wainwright'],
        answer: 0,
        hint: 'It upheld "separate but equal" accommodations on Louisiana railroads.',
        coach: [
          null,
          '*Brown* (1954) struck down school segregation rather than approving Jim Crow.',
          '*Texas v. Johnson* (1989) protected symbolic speech under the First Amendment.',
          '*Gideon* (1963) concerned the Sixth Amendment right to counsel.'
        ],
        explain: '***Plessy v. Ferguson* (1896)** upheld "separate but equal" laws, enabling decades of legalized Jim Crow segregation.'
      },
      {
        type: 'mc', skill: sCasRights,
        stem: 'What did the Supreme Court decide in Brown v. Board of Education (1954)?',
        choices: [
          'Only private schools must integrate.',
          'States may ignore the Fourteenth Amendment in public education.',
          'Federal courts may not hear civil rights cases.',
          'Racial segregation in public schools is unconstitutional even if facilities look physically equal.'
        ],
        answer: 3,
        hint: 'Recall the Court\'s phrase: "inherently unequal."',
        coach: [
          '*Brown* applied specifically to public schools operated by states and districts.',
          '*Brown* enforced the 14th Amendment\'s Equal Protection Clause against states.',
          'Federal courts actively heard and enforced desegregation rulings.',
          null
        ],
        explain: '*Brown* ruled that **state-segregated public schools are inherently unequal** and violate the Fourteenth Amendment.'
      },
      {
        type: 'mc', skill: sCasAccused,
        stem: 'Which constitutional right did Gideon v. Wainwright (1963) guarantee to felony defendants who cannot afford an attorney?',
        choices: [
          'First Amendment freedom of assembly',
          'Sixth Amendment right to legal counsel',
          'Third Amendment quartering protection',
          'Eighth Amendment protection against bail'
        ],
        answer: 1,
        hint: 'Match legal representation in criminal trials to its Bill of Rights amendment.',
        coach: [
          'First Amendment covers expression and religion.',
          null,
          'Third Amendment addresses quartering troops.',
          'Eighth Amendment prohibits *excessive* bail, not bail itself.'
        ],
        explain: '***Gideon v. Wainwright*** applied the **Sixth Amendment right to counsel** to state felony trials.'
      },
      {
        type: 'mc', skill: sCasAccused,
        stem: 'A city arrests a demonstrator for peacefully burning a cardboard replica of a tax bill at a rally against higher fees. Under Texas v. Johnson (1989), how would a federal court evaluate the arrest?',
        choices: [
          'It is unprotected because burning paper is never political.',
          'Political expression is protected only inside Congress.',
          'It violates the Tenth Amendment.',
          'Nonviolent symbolic protest expressing a political message is protected speech under the First Amendment (subject to neutral safety laws).'
        ],
        answer: 3,
        hint: 'Focus on the principle from Texas v. Johnson: government cannot punish a political message simply because people find the symbol offensive.',
        coach: [
          'Symbolic actions communicating a political idea count as expression.',
          'First Amendment protections apply to citizens in public spaces nationwide.',
          'The Tenth Amendment governs state vs. federal powers, not protest speech.',
          null
        ],
        explain: 'Under ***Texas v. Johnson***, the government cannot ban **symbolic political expression** simply because listeners dislike or are offended by the message.'
      },
      {
        type: 'mc', skill: sCasCourts,
        stem: 'In a 6–3 Supreme Court decision, one Justice agrees with the 6-Justice majority\'s final outcome, yet writes separately because she thinks a narrower constitutional clause applies. What is that separate opinion called?',
        choices: [
          'A majority opinion',
          'A dissenting opinion',
          'A concurring opinion',
          'A trial verdict'
        ],
        answer: 2,
        hint: 'Separate agreeing on the outcome with different reasoning from disagreeing with the outcome.',
        coach: [
          'The majority opinion speaks for the full coalition backing the main reasoning.',
          'A dissenting opinion disagrees with the final outcome.',
          null,
          'Trial verdicts come from District Court juries or judges, not Supreme Court Justices.'
        ],
        explain: 'A **concurring opinion** agrees with the majority\'s outcome while offering distinct or narrower legal reasoning.'
      },
      {
        type: 'mc', skill: sCasRights,
        stem: 'How does a **majority opinion** differ from a **dissenting opinion** in a Supreme Court ruling?',
        choices: [
          'A majority opinion establishes binding legal precedent nationwide, whereas a dissenting opinion states why minority Justices disagreed without creating binding law.',
          'A dissenting opinion overturns the majority opinion immediately.',
          'Both majority and dissenting opinions bind lower federal courts equally.',
          'A majority opinion requires unanimous 9–0 agreement in every case.'
        ],
        answer: 0,
        hint: 'Focus on which opinion becomes binding precedent for lower courts.',
        coach: [
          null,
          'A dissent cannot overturn the majority; only a later Court ruling or constitutional amendment can.',
          'Lower courts follow the binding majority opinion, not dissents.',
          'A simple majority of participating Justices (5 of 9) creates binding precedent—unanimity is not required.'
        ],
        explain: 'The **majority opinion** creates binding precedent that lower courts must follow, whereas a **dissenting opinion** explains minority objections and informs future legal debate.'
      }
    ]
  });

})();
