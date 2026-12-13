/* Extra practice · Social Studies Unit 2. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u2-civics.js exactly.
   Founding-document and court-opinion excerpts are quoted from public-domain texts; all named countries, towns, people and data sets are invented for practice. */
(function () {
  'use strict';
  const P = window.GED.practice;

  /* ---------------- ss-foundations ---------------- */
  P('ss-foundations', [
    {
      type: 'mc',
      skill: 'Compare systems of government',
      stimulus: `**Practice civic profile (invented):** In the Republic of Teshar, voters elect a president to a five-year term in an election separate from the one for the National Congress. The president chooses cabinet ministers, who may not also serve in Congress. Congress can remove the president only through impeachment for serious crimes, not by a vote of no confidence.`,
      stem: 'Which feature shows that Teshar has a presidential system rather than a parliamentary system?',
      choices: [
        'Citizens vote in regular elections for national offices.',
        'The chief executive is elected separately from the legislature and cannot be removed by a simple no-confidence vote.',
        'A written constitution describes the powers of government.',
        'The national legislature passes the country\'s laws.'
      ],
      answer: 1,
      hint: 'Look for the feature that a parliamentary democracy would NOT share.',
      why: [
        'Both presidential and parliamentary democracies hold regular elections, so this does not tell them apart.',
        'Correct: in a parliamentary system the legislature\'s majority chooses and can remove the prime minister; a separately elected, fixed-term executive is the mark of a presidential system.',
        'Many parliamentary democracies also have written constitutions.',
        'Legislatures make laws in both systems.'
      ],
      explain: 'The key difference is **how the chief executive is chosen and removed**. In a parliamentary democracy, the prime minister comes from the legislature\'s majority and can lose office through a no-confidence vote. Teshar\'s president is elected separately and serves a fixed term unless impeached, which is a **presidential system** like that of the United States.'
    },
    {
      type: 'multi',
      skill: 'Compare systems of government',
      stem: 'A human-rights report describes conditions in several countries. Which descriptions indicate a **dictatorship**, in which one ruler holds power without meaningful limits?',
      choices: [
        'State-run television is the only legal news source, and critics are jailed without trial.',
        'The leader postpones all scheduled national elections indefinitely.',
        'Independent courts may overturn laws that violate the constitution.',
        'Several opposition parties compete in regular, free elections.',
        'The leader\'s decrees take effect as law, and no court or legislature may review them.'
      ],
      answer: [0, 1, 4],
      hint: 'For each description, ask whether anyone outside the ruler can check or replace the ruler.',
      why: [
        'Correct: silencing critics and controlling the news removes public checks on the ruler.',
        'Correct: canceling elections means the people cannot replace the ruler.',
        'Independent judicial review is a limit on power, which a dictatorship lacks.',
        'Free, competitive elections describe a democracy.',
        'Correct: decrees that no court or legislature can review show unlimited personal power.'
      ],
      explain: 'A **dictatorship** concentrates power in one ruler and removes the checks that could limit or replace that ruler: a free press, elections and independent courts. Choices 1, 2 and 5 describe those checks being removed. Choices 3 and 4 describe limits that belong to constitutional democracies.'
    },
    {
      type: 'mc',
      skill: 'Compare systems of government',
      stimulus: `**Practice civic profile (invented):** The nation of Corvel holds national elections every four years. However, only adults who own at least 500 acres of farmland may vote or run for office. About 2 percent of adults meet this requirement. The elected council makes all national laws.`,
      stem: 'Which term best describes Corvel\'s government?',
      choices: [
        'Direct democracy, because citizens vote on every national law themselves',
        'Representative democracy, because officials win elections',
        'Absolute monarchy, because one hereditary ruler holds all power',
        'Oligarchy, because a small privileged group holds political power'
      ],
      answer: 3,
      hint: 'Elections alone do not decide the answer. Ask who is allowed to take part.',
      why: [
        'Corvel\'s voters elect a council; they do not vote on each law directly.',
        'This is the trap: elections take place, but excluding 98 percent of adults means the people as a whole do not govern.',
        'No single hereditary ruler is described; a council of landowners governs.',
        'Correct: power is limited to a tiny group of wealthy landowners, which is rule by the few.'
      ],
      explain: 'An **oligarchy** is rule by a small group. Corvel holds elections, but only about 2 percent of adults, the large landowners, may take part. Political power therefore stays with a narrow elite rather than with the people as a whole.'
    },
    {
      type: 'mc',
      skill: 'Trace historical roots of limited government',
      stem: 'Which early colonial institution is the best example of **representative** government, in which voters chose delegates to make laws for them?',
      choices: [
        'The Virginia House of Burgesses (first met in 1619)',
        'The Mayflower Compact (1620)',
        'Magna Carta (1215)',
        'The Declaration of Independence (1776)'
      ],
      answer: 0,
      hint: 'Look for an elected lawmaking body that met in an English colony.',
      why: [
        'Correct: the House of Burgesses was an elected assembly of delegates, the first representative legislature in the English American colonies.',
        'The Mayflower Compact was an agreement among settlers to govern themselves; it did not create an elected assembly of delegates.',
        'Magna Carta limited the English king\'s power in England; it did not create a colonial legislature.',
        'The Declaration announced independence; it was not a colonial lawmaking body.'
      ],
      explain: 'The **Virginia House of Burgesses** first met at Jamestown in 1619. Free male colonists who met property requirements elected burgesses to make local laws. It was an early model of **representative government** in America. The Mayflower Compact is an example of self-government by agreement, not of an elected legislature.'
    },
    {
      type: 'mc',
      skill: 'Trace historical roots of limited government',
      stimulus: `**Primary source excerpt · Declaration of Independence (1776), list of grievances against King George III (public domain)**

> For depriving us in many cases, of the benefits of Trial by Jury:`,
      stem: 'The colonists claimed this grievance violated a long-standing protection. Which earlier tradition were they most likely relying on?',
      choices: [
        'The divine right of kings, which held that monarchs answer only to God',
        'English legal traditions such as judgment by one\'s peers, traced back to Magna Carta',
        'Athenian direct democracy, in which citizens voted on every law',
        'The Roman practice of electing two consuls each year'
      ],
      answer: 1,
      hint: 'The colonists saw themselves as English subjects claiming rights that kings had long been required to respect.',
      why: [
        'The divine right of kings is the idea the colonists were rejecting, since it puts the king above the law.',
        'Correct: Magna Carta promised free men lawful judgment by their peers, and trial by jury became one of the traditional "rights of Englishmen."',
        'Athenian democracy concerned how laws were made, not jury trials for English subjects.',
        'Roman consuls were executive officials; electing them has nothing to do with jury trials.'
      ],
      explain: 'Magna Carta (1215) said free men could not be punished except by the **lawful judgment of their peers** or the law of the land. Trial by jury grew into a core English right. The colonists argued that the king was taking away rights that English law had protected for centuries.'
    },
    {
      type: 'drag',
      skill: 'Trace historical roots of limited government',
      stem: 'Sort each influence on American government into the place and period it came from.',
      items: [
        'Elected senators and magistrates in a republic without a king',
        'An assembly where citizens voted on laws themselves',
        'A charter forcing King John to accept limits on royal power',
        'A 1689 act barring the monarch from raising taxes without Parliament\'s consent',
        'Settlers at Plymouth agreeing to make "just and equal laws" together',
        'An elected assembly of burgesses meeting at Jamestown'
      ],
      targets: [
        { label: 'Ancient Greece and Rome', answer: [0, 1] },
        { label: 'England', answer: [2, 3] },
        { label: 'English colonies in America', answer: [4, 5] }
      ],
      hint: 'Two items are ancient, two are English laws, and two happened in the colonies.',
      explain: 'The **Roman Republic** (elected officials, no king) and **Athens** (citizens voting directly) are ancient models. **Magna Carta** (1215) and the **English Bill of Rights** (1689) limited English monarchs. The **Mayflower Compact** (1620) and the **House of Burgesses** (1619) were early experiments in colonial self-government.'
    },
    {
      type: 'dropdown',
      skill: 'Apply Enlightenment ideas to founding texts',
      stem: 'Thomas Hobbes argued that people should give nearly all their freedom to an [[0]] ruler to escape chaos. John Locke argued instead that people keep [[1]] rights and may replace a government that violates them. Montesquieu\'s warning against putting all power in one set of hands appears in the U.S. Constitution as [[2]].',
      blanks: [
        { options: ['all-powerful', 'elected', 'ceremonial'], answer: 0 },
        { options: ['hereditary', 'natural', 'no'], answer: 1 },
        { options: ['federal supremacy', 'separation of powers', 'popular sovereignty'], answer: 1 }
      ],
      hint: 'Hobbes feared disorder more than tyranny; Locke feared tyranny; Montesquieu wanted power divided.',
      explain: 'In *Leviathan* (1651), **Hobbes** argued for a strong, **all-powerful** sovereign to keep order. **Locke** held that people have **natural** rights to life, liberty and property, and that a government that violates them can be replaced. **Montesquieu**, in *The Spirit of the Laws* (1748), urged dividing power, which the framers built into the Constitution as the **separation of powers** among three branches.'
    },
    {
      type: 'mc',
      skill: 'Apply Enlightenment ideas to founding texts',
      stimulus: `**Primary source excerpt · Declaration of Independence (1776), list of grievances against King George III (public domain)**

> He has dissolved Representative Houses repeatedly, for opposing with manly firmness his invasions on the rights of the people.`,
      stem: 'How does this grievance support the Declaration\'s argument based on Enlightenment ideas?',
      choices: [
        'It shows that the colonists wanted a hereditary king to rule America instead.',
        'It argues that only the king should decide colonial taxes.',
        'It shows the king shutting down elected assemblies, denying government by the consent of the governed.',
        'It claims that religious leaders should govern the colonies.'
      ],
      answer: 2,
      hint: 'What does a "Representative House" do, and whose consent does it express?',
      why: [
        'The Declaration rejects the king\'s rule; it does not ask for a new hereditary ruler.',
        'The colonists objected to taxes imposed without their consent, the opposite of this claim.',
        'Correct: dissolving the colonists\' elected assemblies removed their way of consenting to laws, which the Declaration says is the source of just government.',
        'Nothing in the grievance concerns religious rule.'
      ],
      explain: 'The Declaration says governments derive "their just powers from the consent of the governed." Colonial **representative assemblies** were how colonists gave that consent. By dissolving them for defending the people\'s rights, the king was, in the colonists\' view, breaking the **social contract**.'
    }
  ]);

  /* ---------------- ss-constitution ---------------- */
  P('ss-constitution', [
    {
      type: 'mc',
      skill: 'Explain why the Constitution replaced the Articles',
      stimulus: `**Practice vote record (invented example based on the rules of the Articles of Confederation):** A measure asking the states to contribute money for repaying war debts comes before the Confederation Congress. Each state delegation casts one vote.

| Result | Number of states |
|---|---|
| Yes | 8 |
| No | 3 |
| Delegation absent | 2 |`,
      stem: 'What happens to the measure under the Articles of Confederation?',
      choices: [
        'It passes, because 8 is a majority of the 11 states that voted.',
        'It fails, because measures to raise or spend money needed the approval of 9 of the 13 states.',
        'It passes, but only after the President signs it.',
        'It fails, because every law required all 13 states to agree.'
      ],
      answer: 1,
      hint: 'The Articles set a supermajority for important measures, and the unanimous rule applied only to amendments.',
      why: [
        'A simple majority of states present was not enough for money measures under the Articles.',
        'Correct: the Articles required 9 of 13 states for major measures such as appropriating money, so 8 votes fall short.',
        'There was no President or national executive under the Articles.',
        'Unanimous approval was required to amend the Articles, not to pass every measure.'
      ],
      explain: 'Under the Articles, each state had one vote, and important actions such as **appropriating money needed 9 of the 13 states**. With two delegations absent, even a strong majority could fail. Rules like this made the national government slow and weak, one reason the framers replaced the Articles in 1787.'
    },
    {
      type: 'mc',
      skill: 'Explain why the Constitution replaced the Articles',
      stimulus: `**Practice scenario (invented):** In 1786 the Confederation Congress passes a resolution. Whether it is carried out depends entirely on each state government, because no national official is responsible for enforcing it. Several states simply ignore it.`,
      stem: 'Which feature of the U.S. Constitution most directly responded to this problem?',
      choices: [
        'A Bill of Rights listing individual freedoms',
        'Equal representation of the states in the Senate',
        'The Tenth Amendment reserving powers to the states',
        'A single national executive who must "take Care that the Laws be faithfully executed"'
      ],
      answer: 3,
      hint: 'The problem is enforcement. Which branch carries out the laws?',
      why: [
        'The Bill of Rights protects individuals; it does not create anyone to enforce national laws.',
        'Senate representation settled a dispute between large and small states, not an enforcement gap.',
        'Reserving power to states would make the enforcement problem worse, not better.',
        'Correct: Article II created a President with the duty to enforce federal law, which the Articles lacked.'
      ],
      explain: 'The Articles had **no executive branch**, so national decisions relied on the states to carry them out. Article II, Section 3 of the Constitution says the President "shall take Care that the Laws be faithfully executed," giving the national government its own way to enforce its laws.'
    },
    {
      type: 'mc',
      skill: 'Apply constitutional principles to civic scenarios',
      stimulus: `**Primary source excerpt · U.S. Constitution, Article I, Section 9 (public domain)**

> The Privilege of the Writ of Habeas Corpus shall not be suspended, unless when in Cases of Rebellion or Invasion the public Safety may require it.
>
> No Bill of Attainder or ex post facto Law shall be passed.`,
      stem: 'These provisions best illustrate which constitutional principle?',
      choices: [
        'Popular sovereignty',
        'Federalism',
        'Limited government',
        'Checks and balances'
      ],
      answer: 2,
      hint: 'Notice the words "shall not." What do these clauses do to the government\'s power?',
      why: [
        'Popular sovereignty is about power coming from the people, not about specific actions government may not take.',
        'Federalism divides power between national and state governments; these clauses restrict Congress itself.',
        'Correct: the clauses list things the government is forbidden to do, placing firm limits on its power.',
        'Checks and balances let one branch block another; these clauses are flat prohibitions, not one branch checking another.'
      ],
      explain: '**Limited government** means the government has only the powers the people grant it, and some actions are forbidden outright. Article I, Section 9 bars Congress from suspending habeas corpus (the right to challenge unlawful detention in court) except in a rebellion or invasion. It also bars punishing people by legislative decree (bills of attainder) and punishing acts after the fact (ex post facto laws).'
    },
    {
      type: 'multi',
      skill: 'Apply constitutional principles to civic scenarios',
      stem: 'Which constitutional provisions most directly reflect **popular sovereignty**, the idea that government power comes from the people?',
      choices: [
        'Article I: "The House of Representatives shall be composed of Members chosen every second Year by the People of the several States"',
        'Article II: the President may veto bills passed by Congress',
        'Seventeenth Amendment: senators are to be "elected by the people thereof"',
        'Tenth Amendment: powers not delegated to the United States are reserved to the states',
        'Article III: federal judges "shall hold their Offices during good Behaviour"'
      ],
      answer: [0, 2],
      hint: 'Look for provisions where the people themselves choose who governs.',
      why: [
        'Correct: the people directly elect House members every two years.',
        'The veto is a check between branches, not a grant of power from the people.',
        'Correct: the Seventeenth Amendment moved Senate elections from state legislatures to the voters.',
        'This describes federalism, the division of power between national and state governments.',
        'Lifetime tenure protects judicial independence; judges are appointed, not chosen by the people.'
      ],
      explain: '**Popular sovereignty** appears wherever the people choose their officials. The people elect the House (Article I, Section 2) and, since 1913, the Senate (Seventeenth Amendment). The veto is a **check and balance**, the Tenth Amendment reflects **federalism**, and judicial tenure supports an **independent judiciary**.'
    },
    {
      type: 'mc',
      skill: 'Apply constitutional principles to civic scenarios',
      stimulus: `**Practice scenario (invented):** The state legislature of Westvale raises the minimum age for a beginner\'s driving permit from 15 to 16. The same year, Congress passes a law setting rest-break rules for truck drivers who haul goods across state lines.`,
      stem: 'Which principle explains why each government acted in its own area?',
      choices: [
        'Separation of powers',
        'Federalism',
        'Judicial review',
        'Rule of law'
      ],
      answer: 1,
      hint: 'Two different levels of government are acting, not two branches of one government.',
      why: [
        'Separation of powers divides authority among branches of one government; here a state and the national government each act.',
        'Correct: federalism divides power between the states (driver licensing) and the national government (interstate commerce).',
        'No court is reviewing a law in this scenario.',
        'The rule of law means everyone must obey the law; it does not explain why each level handles a different subject.'
      ],
      explain: 'Under **federalism**, states keep powers such as licensing drivers, while Congress regulates commerce "among the several States," which includes interstate trucking. Each level governs its own sphere.'
    },
    {
      type: 'fill',
      skill: 'Trace the formal amendment process',
      stem: 'Article V lets Congress call a national convention to propose amendments when two-thirds of the state legislatures apply for one. With 50 states, what is the minimum number of state legislatures that must apply?',
      answer: [34],
      unit: 'states',
      hint: 'Find two-thirds of 50. A fraction of a state cannot apply, so round up.',
      explain: 'Two-thirds of 50 is 50 × 2/3 ≈ 33.3. Thirty-three states would fall short of two-thirds, so **34** state legislatures must apply. (This method of proposing an amendment has never been used successfully; all 27 amendments were proposed by Congress.)'
    },
    {
      type: 'mc',
      skill: 'Trace the formal amendment process',
      stimulus: `**Timeline · The Twenty-seventh Amendment**

- **September 1789:** Congress proposes an amendment saying that a change in members\' pay cannot take effect until after the next House election. Congress sets no deadline for ratification.
- **1789–1791:** Only six states ratify it.
- **1980s:** A renewed public campaign leads many more states to ratify.
- **May 1992:** The required three-fourths of states is reached, and the amendment takes effect.`,
      stem: 'What does this timeline show about the amendment process?',
      choices: [
        'Ratification can happen long after Congress proposes an amendment when no time limit is set.',
        'Amendments must be ratified within ten years or they expire automatically.',
        'The President must sign an amendment before states may ratify it.',
        'The Supreme Court decides when enough states have ratified an amendment.'
      ],
      answer: 0,
      hint: 'Count the years between proposal and ratification, and note what Congress did not include.',
      why: [
        'Correct: with no deadline set, the proposal remained open, and states finished ratifying it about 203 years later.',
        'Article V sets no automatic deadline; Congress may add one, but it did not for this amendment.',
        'The President has no formal role in the amendment process.',
        'Ratification depends on the states\' votes; the timeline shows no court deciding it.'
      ],
      explain: 'Article V requires proposal (usually by two-thirds of both houses of Congress) and ratification by three-fourths of the states, but sets **no time limit**. Congress may attach a deadline. Because it did not in 1789, the Twenty-seventh Amendment could still be ratified in **1992**.'
    },
    {
      type: 'drag',
      skill: 'Trace the formal amendment process',
      stem: 'Sort each action by its role in the formal process for amending the U.S. Constitution.',
      items: [
        'A two-thirds vote in both the House and the Senate',
        'A national convention called at the request of two-thirds of the states',
        'Approval by the legislatures of three-fourths of the states',
        'Approval by ratifying conventions in three-fourths of the states',
        'The President\'s signature',
        'A ruling by the Supreme Court'
      ],
      targets: [
        { label: 'Can propose an amendment', answer: [0, 1] },
        { label: 'Can ratify an amendment', answer: [2, 3] },
        { label: 'No formal role in Article V', answer: [4, 5] }
      ],
      hint: 'Proposal uses two-thirds; ratification uses three-fourths. Some officials are left out entirely.',
      explain: '**Proposal:** two-thirds of both houses of Congress, or a national convention called by two-thirds of the states. **Ratification:** three-fourths of the state legislatures, or conventions in three-fourths of the states (used only for the Twenty-first Amendment in 1933). The **President** and the **Supreme Court** have no formal role in Article V.'
    }
  ]);

  /* ---------------- ss-rights ---------------- */
  P('ss-rights', [
    {
      type: 'mc',
      skill: 'Identify protections in the Bill of Rights',
      stimulus: `**Primary source excerpt · Sixth Amendment, U.S. Constitution (1791; public domain)**

> In all criminal prosecutions, the accused shall enjoy the right to a speedy and public trial, by an impartial jury of the State and district wherein the crime shall have been committed, which district shall have been previously ascertained by law, and to be informed of the nature and cause of the accusation; to be confronted with the witnesses against him; to have compulsory process for obtaining witnesses in his favor, and to have the Assistance of Counsel for his defence.

**Practice scenario (invented):** A man is arrested and charged with theft. He has a lawyer and knows the charge against him, but prosecutors postpone his trial again and again without good reason. He stays in jail for three years with no trial.`,
      stem: 'Which phrase from the Sixth Amendment most directly applies to his situation?',
      choices: [
        '"to be confronted with the witnesses against him"',
        '"to have the Assistance of Counsel for his defence"',
        '"to be informed of the nature and cause of the accusation"',
        '"the right to a speedy and public trial"'
      ],
      answer: 3,
      hint: 'He already has a lawyer and knows the charge. What is he being denied?',
      why: [
        'His trial has not started, so no witnesses have testified against him yet.',
        'The scenario says he has a lawyer.',
        'The scenario says he knows the charge.',
        'Correct: years of unjustified delay deny his right to a speedy trial.'
      ],
      explain: 'The scenario rules out the counsel and notice rights, since he has a lawyer and knows the charge. The problem is **delay**. The Sixth Amendment\'s guarantee of a **speedy and public trial** keeps the government from holding accused people for years without proving its case.'
    },
    {
      type: 'mc',
      skill: 'Identify protections in the Bill of Rights',
      stimulus: `**Practice scenario (invented):** A state transportation department needs a strip of farmland to widen a highway. It takes ownership of the land and tells the farmer she will receive no payment because the road benefits the public.`,
      stem: 'Which amendment in the Bill of Rights protects the farmer, and how?',
      choices: [
        'The First Amendment, because she may petition the government',
        'The Fifth Amendment, because private property may not be taken for public use without just compensation',
        'The Fourth Amendment, because the government may not search her farm without a warrant',
        'The Eighth Amendment, because the loss of land is a cruel and unusual punishment'
      ],
      answer: 1,
      hint: 'The government may take the land for a public road. The question is what it owes her.',
      why: [
        'She may petition, but that right does not require the state to pay her.',
        'Correct: the Takings Clause of the Fifth Amendment requires just compensation when property is taken for public use.',
        'No search is involved; the issue is the taking of land.',
        'The Eighth Amendment concerns criminal punishment, and she has not been charged with a crime.'
      ],
      explain: 'The Fifth Amendment ends: "nor shall private property be taken for public use, without just compensation." The government may use **eminent domain** to take land for a highway, but it must **pay the owner a fair price**. (This limit applies to states through the Fourteenth Amendment.)'
    },
    {
      type: 'multi',
      skill: 'Identify protections in the Bill of Rights',
      stem: 'Which situations involve a right protected by the **First Amendment**?',
      choices: [
        'A group gathers peacefully in a city park to protest a new fee.',
        'A newspaper publishes an editorial criticizing the governor.',
        'A homeowner refuses to let soldiers live in her house during peacetime.',
        'A business asks for a jury in a civil lawsuit over a $5,000 contract.',
        'Residents deliver a signed request asking the city council to repair a bridge.'
      ],
      answer: [0, 1, 4],
      hint: 'The First Amendment covers religion, speech, press, assembly and petition.',
      why: [
        'Correct: peaceful protest in a public park is the right to assemble.',
        'Correct: printing criticism of officials is freedom of the press.',
        'Refusing to house soldiers is protected by the Third Amendment.',
        'A jury in civil cases is protected by the Seventh Amendment.',
        'Correct: a signed request to officials is a petition to the government.'
      ],
      explain: 'The First Amendment protects five freedoms: **religion, speech, press, assembly and petition**. The park protest (assembly), the editorial (press) and the signed request (petition) all fit. Quartering soldiers falls under the **Third** Amendment, and civil jury trials under the **Seventh**.'
    },
    {
      type: 'mc',
      skill: 'Identify protections in the Bill of Rights',
      stimulus: `**Primary source excerpt · Fourth Amendment, U.S. Constitution (1791; public domain)**

> The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.

**Practice scenario (invented):** A sworn officer asks a judge for a warrant that would allow police to search "any building on Elm Street for evidence of any crime."`,
      stem: 'Based on the excerpt, what is the main problem with this warrant request?',
      choices: [
        'It is not supported by an oath or affirmation.',
        'It does not particularly describe the place to be searched or the things to be seized.',
        'It must first be approved by a jury.',
        'Only Congress may approve search warrants.'
      ],
      answer: 1,
      hint: 'Compare the wording of the request with the last requirement listed in the amendment.',
      why: [
        'The scenario says a sworn officer made the request, so the oath requirement is met.',
        'Correct: "any building" and "any crime" are the kind of general warrants the amendment forbids.',
        'Judges, not juries, issue warrants.',
        'Courts issue warrants; Congress has no role in approving them.'
      ],
      explain: 'The Fourth Amendment requires warrants to rest on probable cause, be supported by oath or affirmation, and **particularly describe** the place and the items or persons sought. A warrant for "any building" and "any crime" is a **general warrant**, the kind British officials used against colonists and the framers meant to ban.'
    },
    {
      type: 'mc',
      skill: 'Explain the Reconstruction Amendments and equal protection',
      stimulus: `**Primary source excerpt · Fourteenth Amendment, Section 1 (1868; public domain)**

> ...nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.

**Practice scenario (invented):** A state agency cancels a restaurant owner\'s business license with no notice, no explanation and no chance for a hearing. Every restaurant owner in the state faces the same rules.`,
      stem: 'Which part of the Fourteenth Amendment most directly applies?',
      choices: [
        'The Due Process Clause, because the state took away a property interest without fair procedures',
        'The Equal Protection Clause, because the owner was treated worse than a protected group',
        'The Citizenship Clause, because the owner may have been born in another state',
        'The Thirteenth Amendment, because losing a license is a form of forced labor'
      ],
      answer: 0,
      hint: 'The scenario stresses that everyone faces the same rules. What is missing is a fair process.',
      why: [
        'Correct: canceling a license without notice or a hearing denies due process of law.',
        'The scenario says all owners face the same rules, so no unequal treatment is described.',
        'Where the owner was born has nothing to do with the license decision.',
        'The Thirteenth Amendment bans slavery and involuntary servitude, not license decisions.'
      ],
      explain: 'The **Due Process Clause** requires states to use fair procedures, such as notice and a chance to be heard, before taking away life, liberty or property (including a license to run a business). The **Equal Protection Clause** applies when a state treats similar people differently, which this scenario rules out.'
    },
    {
      type: 'dropdown',
      skill: 'Explain the Reconstruction Amendments and equal protection',
      stem: 'After the Civil War, the Thirteenth Amendment, ratified in [[0]], abolished slavery. The Fourteenth Amendment (1868) defined national citizenship, and the [[1]] Amendment (1870) barred denying the vote on account of race. Together these are called the [[2]] Amendments.',
      blanks: [
        { options: ['1791', '1865', '1920'], answer: 1 },
        { options: ['Fifteenth', 'Nineteenth', 'Twenty-fourth'], answer: 0 },
        { options: ['Progressive', 'Reconstruction', 'Federalist'], answer: 1 }
      ],
      hint: 'All three were ratified within about five years of the Civil War\'s end.',
      explain: 'The **Thirteenth** (1865), **Fourteenth** (1868) and **Fifteenth** (1870) Amendments are the **Reconstruction Amendments**. The Nineteenth (1920) and Twenty-fourth (1964) came much later, and 1791 is when the Bill of Rights was ratified.'
    },
    {
      type: 'mc',
      skill: 'Trace amendments expanding voting and civic rights',
      stimulus: `**Practice scenario:** Before 1961, a lifelong resident of Washington, D.C., could not cast a vote that counted toward choosing the President, because the District is not a state and the Constitution gave electors only to states.`,
      stem: 'Which amendment changed this situation?',
      choices: [
        'The Nineteenth Amendment',
        'The Twenty-fourth Amendment',
        'The Twenty-sixth Amendment',
        'The Twenty-third Amendment'
      ],
      answer: 3,
      hint: 'The problem is geographic, not about sex, money or age.',
      why: [
        'The Nineteenth Amendment (1920) barred denying the vote on account of sex.',
        'The Twenty-fourth Amendment (1964) banned poll taxes in federal elections.',
        'The Twenty-sixth Amendment (1971) lowered the voting age to 18.',
        'Correct: the Twenty-third Amendment (1961) gave the District of Columbia electors in presidential elections.'
      ],
      explain: 'The **Twenty-third Amendment** (1961) gave Washington, D.C., electoral votes, no more than the least populous state (currently 3). D.C. residents still have no voting members of Congress.'
    },
    {
      type: 'fill',
      skill: 'Trace amendments expanding voting and civic rights',
      stimulus: `**Primary source excerpts · U.S. Constitution (public domain)**

> **Amendment XIX (1920):** The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of sex.

> **Amendment XXVI, Section 1 (1971):** The right of citizens of the United States, who are eighteen years of age or older, to vote shall not be denied or abridged by the United States or by any State on account of age.`,
      stem: 'In 1972, a 19-year-old citizen is told she is too young to vote in her state\'s election. Enter the number of the amendment that protects her in this situation.',
      answer: [26],
      hint: 'She is turned away because of her age, not her sex.',
      explain: 'She is being denied the vote **on account of age**, and she is over 18. The **Twenty-sixth Amendment** (1971) protects citizens 18 and older from age-based denial. The Nineteenth protects against denial on account of sex, which is not the reason given here.'
    }
  ]);

  /* ---------------- ss-branches ---------------- */
  P('ss-branches', [
    {
      type: 'mc',
      skill: 'Distinguish the structure and powers of the three branches',
      stimulus: `**Constitutional qualifications for Congress (Article I)**

| Office | Minimum age | Years as a U.S. citizen | Residence |
|---|---|---|---|
| U.S. Representative | 25 | 7 | Inhabitant of the state |
| U.S. Senator | 30 | 9 | Inhabitant of the state |

**Practice scenario (invented):** Lena Ortiz is 28 years old, became a naturalized citizen 10 years ago, and has lived in her state for 12 years.`,
      stem: 'For which office does Lena currently meet the constitutional qualifications?',
      choices: [
        'U.S. House of Representatives only',
        'U.S. Senate only',
        'Both the House and the Senate',
        'Neither, because naturalized citizens may not serve in Congress'
      ],
      answer: 0,
      hint: 'Check each requirement in each row: age, citizenship and residence.',
      why: [
        'Correct: she meets the House\'s age (25), citizenship (7 years) and residence rules, but she is under 30.',
        'At 28, she is younger than the Senate\'s minimum age of 30.',
        'Her citizenship qualifies for both, but her age rules out the Senate.',
        'Naturalized citizens may serve in Congress; only the President must be a natural-born citizen.'
      ],
      explain: 'Lena meets every House requirement: 28 ≥ 25, 10 ≥ 7 years of citizenship, and she lives in the state. For the Senate, 10 ≥ 9 years of citizenship works, but **28 < 30**, so she must wait two years. Naturalized citizens may serve in Congress.'
    },
    {
      type: 'drag',
      skill: 'Distinguish the structure and powers of the three branches',
      stem: 'Sort each term length or qualification into the office it belongs to.',
      items: [
        'Two-year term',
        'Must be at least 25 years old',
        'Six-year term',
        'Must be at least 30 years old',
        'Four-year term',
        'Must be a natural-born citizen at least 35 years old'
      ],
      targets: [
        { label: 'U.S. Representative', answer: [0, 1] },
        { label: 'U.S. Senator', answer: [2, 3] },
        { label: 'President', answer: [4, 5] }
      ],
      hint: 'The chamber with the shortest term also has the lowest minimum age.',
      explain: '**Representatives** serve 2-year terms and must be at least 25. **Senators** serve 6-year terms and must be at least 30. The **President** serves a 4-year term and must be a natural-born citizen, at least 35, and a U.S. resident for 14 years.'
    },
    {
      type: 'mc',
      skill: 'Distinguish the structure and powers of the three branches',
      stimulus: `**Practice scenario (invented):** A federal law bans "vehicles" on trails in national wildlife refuges. A park visitor is fined for riding an electric bicycle on a refuge trail. She argues that an electric bicycle is not a "vehicle" under the law.`,
      stem: 'Which branch has the final responsibility for deciding what the law\'s word "vehicle" means in her case?',
      choices: [
        'The Legislative branch, because Congress wrote the law',
        'The Executive branch, because the park agency issued the fine',
        'The Judicial branch, because courts interpret laws in actual cases',
        'The state government, because the refuge is located inside a state'
      ],
      answer: 2,
      hint: 'Each branch has a different job: making laws, carrying them out, and interpreting them in disputes.',
      why: [
        'Congress can rewrite the law for the future, but it does not decide individual cases.',
        'The agency enforces the law, but its reading can be challenged in court.',
        'Correct: federal courts interpret the meaning of federal laws when real disputes arise.',
        'A national wildlife refuge is federal land governed by federal law.'
      ],
      explain: 'The **Legislative** branch makes laws, the **Executive** branch enforces them, and the **Judicial** branch **interprets** them. When a person disputes how a federal law applies to her, a federal court decides what the law means in that case.'
    },
    {
      type: 'mc',
      skill: 'Trace checks and balances between branches',
      stimulus: `**Practice scenario (invented):** A man is convicted of a federal tax crime in a U.S. District Court and sentenced to two years in prison. Several months later, the President grants him a full pardon, and he is released.`,
      stem: 'Which check and balance does this scenario illustrate?',
      choices: [
        'The Legislative branch checking the Executive branch',
        'The Executive branch checking the Judicial branch',
        'The Judicial branch checking the Legislative branch',
        'The states checking the federal government'
      ],
      answer: 1,
      hint: 'Who made the original decision, and who reversed its effect?',
      why: [
        'Congress takes no action in this scenario.',
        'Correct: the President\'s pardon power can undo the punishment a federal court imposed.',
        'No court is reviewing a law passed by Congress.',
        'No state is involved; this is a federal conviction and a federal pardon.'
      ],
      explain: 'Article II gives the President power to grant **pardons** for federal offenses (except in impeachment cases). A pardon lets the **Executive** branch check the **Judicial** branch by canceling a sentence a federal court imposed.'
    },
    {
      type: 'multi',
      skill: 'Trace checks and balances between branches',
      stem: 'Which actions are checks that **Congress** can use on the **President**?',
      choices: [
        'Overriding a veto with a two-thirds vote in both houses',
        'Declaring a presidential action unconstitutional',
        'Refusing to fund a program the President requests',
        'Pardoning a person convicted of a federal crime',
        'Rejecting a treaty in the Senate'
      ],
      answer: [0, 2, 4],
      hint: 'Ask which branch holds each power. Only some belong to Congress.',
      why: [
        'Correct: an override lets Congress pass a law over the President\'s veto.',
        'Declaring actions unconstitutional is judicial review, a power of the courts.',
        'Correct: Congress controls federal spending, so it can deny money for a presidential plan.',
        'Pardons belong to the President, not Congress.',
        'Correct: a treaty needs approval by two-thirds of the senators present.'
      ],
      explain: 'Congress checks the President by **overriding vetoes**, controlling **appropriations** (the "power of the purse"), and through the Senate\'s role in **approving treaties** and appointments. Judicial review belongs to the courts, and pardons are a presidential power.'
    },
    {
      type: 'mc',
      skill: 'Trace checks and balances between branches',
      stimulus: `**Practice record (invented):** The House of Representatives votes 230–205 to impeach a federal judge for accepting bribes. At the Senate trial, all 100 senators are present, and 60 vote to convict while 40 vote to acquit.`,
      stem: 'What is the result?',
      choices: [
        'The judge is removed, because a majority voted against him in both chambers.',
        'The judge is not removed, because conviction requires two-thirds of the senators present, or 67 of 100.',
        'The judge was never impeached, because the House needs a two-thirds vote to impeach.',
        'The judge is removed, because the Chief Justice makes the final decision at the trial.'
      ],
      answer: 1,
      hint: 'The House and the Senate need different vote thresholds.',
      why: [
        'A simple majority is enough to impeach in the House, but not to convict in the Senate.',
        'Correct: two-thirds of 100 is 66.7, so 67 votes are needed and 60 falls short.',
        'The House impeaches by a simple majority, and 230 of 435 is a majority.',
        'The Chief Justice presides only over a President\'s impeachment trial, and senators cast the votes.'
      ],
      explain: '**Impeachment** (formal charges) needs a simple majority in the House: 230 of 435 is enough. **Conviction and removal** need two-thirds of senators present. With 100 present, 2/3 × 100 ≈ 66.7, so **67 votes** are required. With only 60 votes to convict, the judge is acquitted and stays in office.'
    },
    {
      type: 'dropdown',
      skill: 'Follow how a bill becomes a law and limits on executive action',
      stimulus: `**Primary source excerpt · U.S. Constitution, Article I, Section 7 (public domain)**

> If any Bill shall not be returned by the President within ten Days (Sundays excepted) after it shall have been presented to him, the Same shall be a Law, in like Manner as if he had signed it, unless the Congress by their Adjournment prevent its Return, in which Case it shall not be a Law.`,
      stem: 'Bill A is presented to the President while Congress remains in session, and the President neither signs nor returns it for 12 days, not counting Sundays. Bill A [[0]]. Bill B is presented, and Congress adjourns its session four days later; the President never signs it. Bill B [[1]].',
      blanks: [
        { options: ['becomes law without a signature', 'dies by a pocket veto', 'returns to Congress for an override vote'], answer: 0 },
        { options: ['becomes law without a signature', 'dies by a pocket veto', 'returns to Congress for an override vote'], answer: 1 }
      ],
      hint: 'The outcome depends on whether Congress is still in session to receive a returned bill.',
      explain: 'If Congress stays in session and the President does nothing for ten days (Sundays excepted), the bill **becomes law without a signature**. If Congress adjourns before the ten days are up and the President does not sign, the adjournment "prevent[s] its Return," and the bill dies. This is a **pocket veto**, and Congress cannot override it.'
    },
    {
      type: 'mc',
      skill: 'Follow how a bill becomes a law and limits on executive action',
      stimulus: `**Practice scenario (invented):** Frustrated that Congress has not acted, a President signs an executive order creating a new 2 percent federal tax on online purchases and directs the Treasury Department to begin collecting it next month.`,
      stem: 'Why would a federal court most likely block this order?',
      choices: [
        'Executive orders cannot be used for any purpose in the federal government.',
        'Only the states may tax online purchases.',
        'The order needed approval from the Supreme Court before it was signed.',
        'The Constitution gives the power to lay and collect taxes to Congress, and an executive order cannot create a tax that no law authorizes.'
      ],
      answer: 3,
      hint: 'An executive order must rest on power the President already has from the Constitution or from a law.',
      why: [
        'Presidents may use executive orders to direct how federal agencies carry out existing laws.',
        'Taxing is a concurrent power; Congress may tax online purchases.',
        'The Supreme Court does not approve orders in advance; courts review them only when someone sues.',
        'Correct: Article I gives the taxing power to Congress, so the President cannot create a new tax alone.'
      ],
      explain: 'An **executive order** directs the executive branch in carrying out powers the President already has. Article I, Section 8 gives **Congress** the power to "lay and collect Taxes," and revenue bills must start in the House. An order that creates a new tax without a law exceeds the President\'s power, and a court would likely block it after a lawsuit.'
    }
  ]);

  /* ---------------- ss-federalism ---------------- */
  P('ss-federalism', [
    {
      type: 'mc',
      skill: 'Classify enumerated, reserved, and concurrent powers',
      stimulus: `**Primary source excerpt · U.S. Constitution, Article I, Section 10 (public domain)**

> No State shall enter into any Treaty, Alliance, or Confederation; grant Letters of Marque and Reprisal; coin Money; emit Bills of Credit; make any Thing but gold and silver Coin a Tender in Payment of Debts...

**Practice scenario (invented):** A coastal state\'s governor signs a formal treaty with a foreign country dividing fishing rights in nearby ocean waters.`,
      stem: 'Based on the excerpt, how would a court most likely view the governor\'s treaty?',
      choices: [
        'Valid, because fishing is a reserved power of the states',
        'Valid, because making treaties is a concurrent power',
        'Invalid, because states are forbidden to make treaties, a power the Constitution gives to the national government',
        'Invalid, because only the state legislature, not the governor, may sign treaties'
      ],
      answer: 2,
      hint: 'Read the first words of the excerpt closely.',
      why: [
        'States do regulate fishing inside their own waters, but a treaty with a foreign nation is a different matter.',
        'Treaty-making is not shared; Article I, Section 10 denies it to the states.',
        'Correct: states may not enter treaties; the President makes them with the Senate\'s consent.',
        'No part of a state government may make treaties, so the problem is not which state official signed.'
      ],
      explain: 'Article I, Section 10 says "No State shall enter into any Treaty." Under Article II, the **President** makes treaties with the advice and consent of two-thirds of the Senate present. Foreign relations are a **national** power, so the governor\'s treaty is invalid.'
    },
    {
      type: 'multi',
      skill: 'Classify enumerated, reserved, and concurrent powers',
      stem: 'Which of these powers are **reserved** mainly to the states?',
      choices: [
        'Setting requirements for a teaching license',
        'Running a national postal service',
        'Creating county and city governments',
        'Admitting new states to the Union',
        'Setting the minimum age for a driver\'s license',
        'Collecting taxes'
      ],
      answer: [0, 2, 4],
      hint: 'Reserved powers are not given to Congress and concern daily life within a state. Watch for a power both levels share.',
      why: [
        'Correct: states license teachers and other professionals.',
        'Article I gives Congress the power to establish post offices.',
        'Correct: local governments are created by states under state law.',
        'Article IV gives Congress the power to admit new states.',
        'Correct: driver licensing is a state power.',
        'Taxing is a concurrent power held by both the states and the national government.'
      ],
      explain: '**Reserved powers** (Tenth Amendment) include licensing professions, creating local governments and licensing drivers. Post offices and admitting new states are **enumerated** federal powers. Collecting taxes is **concurrent**: both levels do it.'
    },
    {
      type: 'mc',
      skill: 'Classify enumerated, reserved, and concurrent powers',
      stimulus: `**Practice scenario (invented):** At a gas station in the state of Merrin, a receipt shows two taxes on each gallon: one collected by the federal government and one collected by the state. A driver writes to the newspaper claiming that taxing the same gallon twice is unconstitutional.`,
      stem: 'Which response best explains why the driver\'s claim is incorrect?',
      choices: [
        'Taxing is a concurrent power, so both the national and state governments may tax the same purchase.',
        'Only the federal government may tax gasoline, so the state tax is the only problem.',
        'Taxing is a reserved power, so the federal tax is the unconstitutional one.',
        'The Supremacy Clause requires states to give their tax revenue to the federal government.'
      ],
      answer: 0,
      hint: 'Is the power to tax given to one level, kept by the other, or held by both?',
      why: [
        'Correct: both levels of government hold the power to tax at the same time.',
        'States also have the power to tax; it is not exclusive to the federal government.',
        'Congress has the power to "lay and collect Taxes" under Article I, Section 8.',
        'The Supremacy Clause settles conflicts between laws; it does not transfer state tax money.'
      ],
      explain: '**Concurrent powers** are held by both the national and state governments. Taxing is the most common example, which is why a single purchase can carry both a federal and a state tax. Nothing in the Constitution forbids it.'
    },
    {
      type: 'fill',
      skill: 'Classify enumerated, reserved, and concurrent powers',
      stem: 'Article I, Section 8 lists the powers of Congress and ends with the Necessary and Proper Clause. A power that is not listed but is justified as necessary to carry out a listed power is called a(n) ________ power.',
      answer: ['implied', 'implied power', 'implied powers'],
      hint: 'The power is not stated outright; it is suggested by, or follows from, the listed powers.',
      explain: 'Powers drawn from the Necessary and Proper (or "Elastic") Clause are **implied powers**. For example, Congress\'s power to create a national bank is implied by its listed powers to tax, borrow and regulate commerce.'
    },
    {
      type: 'mc',
      skill: 'Compare local government structures and federal supremacy',
      stimulus: `**Case summary · McCulloch v. Maryland (1819)**

Congress chartered the Second Bank of the United States. Maryland passed a tax on bank notes issued by banks not chartered by the state, which applied to the national bank\'s Baltimore branch. The branch\'s cashier, James McCulloch, refused to pay. Chief Justice John Marshall, writing for a unanimous Court, ruled that Congress had the power to create the bank and that Maryland could not tax it, reasoning "that the power to tax involves the power to destroy."`,
      stem: 'Which principle did the Court apply when it struck down Maryland\'s tax?',
      choices: [
        'Reserved powers: a state may tax any business operating within its borders.',
        'Concurrent powers: both governments could tax the bank equally.',
        'Popular sovereignty: Maryland voters had to approve the bank.',
        'National supremacy: a state cannot use its powers to interfere with a valid federal institution.'
      ],
      answer: 3,
      hint: 'Marshall worried that a state tax could be used to destroy something Congress lawfully created.',
      why: [
        'The Court rejected this idea, ruling that a state\'s taxing power does not reach a federal institution.',
        'The Court did not allow the state to tax the national bank at all.',
        'The case turned on federal and state power, not on a vote by Maryland\'s people.',
        'Correct: because federal law is supreme, Maryland could not tax and possibly destroy a lawful federal bank.'
      ],
      explain: 'In *McCulloch v. Maryland*, the Court upheld the bank as an **implied power** under the Necessary and Proper Clause. It then applied the **Supremacy Clause**: because "the power to tax involves the power to destroy," a state may not tax a valid federal institution. Federal law and institutions prevail over conflicting state action.'
    },
    {
      type: 'mc',
      skill: 'Compare local government structures and federal supremacy',
      stimulus: `**Practice city profile (invented):** Under the city charter of Linden Falls, voters elect a seven-member city council. The council sets the budget, passes ordinances and hires a professional city manager, who directs all city departments and appoints department heads. Residents are angry after the manager eliminates the city\'s summer pool program.`,
      stem: 'Which officials can remove the city manager if residents want new leadership?',
      choices: [
        'The voters, by recalling the manager in a citywide election',
        'The city council, because it hires the manager and can replace the manager',
        'The state governor, because all city officials report to the governor',
        'The department heads, by a majority vote among themselves'
      ],
      answer: 1,
      hint: 'In this system, who chose the manager in the first place?',
      why: [
        'The manager is appointed, not elected, so voters act through the council they elect.',
        'Correct: in a council-manager government, the elected council hires and can fire the manager.',
        'City managers answer to the city council, not to the governor.',
        'Department heads are appointed by and report to the manager.'
      ],
      explain: 'Linden Falls uses a **council-manager** system. Voters elect the council, and the council hires the city manager to run daily operations. Residents who want a change should pressure the **council**, which can direct or replace the manager.'
    },
    {
      type: 'dropdown',
      skill: 'Compare local government structures and federal supremacy',
      stem: 'Counties, cities and school districts are created under [[0]] law. If a valid state law and a city ordinance conflict, the [[1]] generally controls, and if a valid federal law conflicts with a state law, the [[2]] controls.',
      blanks: [
        { options: ['federal', 'state', 'international'], answer: 1 },
        { options: ['city ordinance', 'state law', 'county charter'], answer: 1 },
        { options: ['state law', 'federal law', 'stricter law'], answer: 1 }
      ],
      hint: 'Trace who creates whom. The higher level usually prevails in a conflict.',
      explain: 'The U.S. Constitution does not create local governments; **states** create them through state constitutions, laws and charters. Because cities exist under state authority, a valid **state law** generally overrides a conflicting city ordinance. Under the Supremacy Clause, a valid **federal law** overrides a conflicting state law.'
    },
    {
      type: 'mc',
      skill: 'Compare local government structures and federal supremacy',
      stimulus: `**Practice scenario (invented):** The city of Harbor Point passes an ordinance banning single-use plastic grocery bags. A year later, the state legislature passes a law saying that only the state may regulate grocery packaging and that local bag bans are void.`,
      stem: 'What is the most likely result?',
      choices: [
        'The state law controls, because cities hold only the powers their state grants them.',
        'The city ordinance controls, because it was passed first.',
        'The city ordinance controls, because the Tenth Amendment reserves power to cities.',
        'Both stay in force, and stores may choose which rule to follow.'
      ],
      answer: 0,
      hint: 'Cities are not mentioned in the U.S. Constitution. Where does their power come from?',
      why: [
        'Correct: local governments get their authority from the state, so a state may override (preempt) local ordinances.',
        'Passing a law first does not protect it from a higher level of government.',
        'The Tenth Amendment reserves powers to the states or the people, not to cities.',
        'In a conflict, one rule must win; businesses cannot simply choose.'
      ],
      explain: 'Local governments are **created by states** and hold only the powers states grant. When a state law **preempts** (overrides) a local ordinance, the state law generally controls, unless the state\'s own constitution protects that local power.'
    }
  ]);

  /* ---------------- ss-elections ---------------- */
  P('ss-elections', [
    {
      type: 'mc',
      skill: 'Distinguish parties, primaries, and interest groups',
      stimulus: `**Practice state rules (invented):**

- **State North:** Only voters registered with a party may vote in that party\'s primary. Unaffiliated voters receive no primary ballot for partisan races.
- **State South:** On primary day, any registered voter may choose either party\'s ballot, without registering with a party.

Dana lives in State North and is registered as unaffiliated (no party).`,
      stem: 'What can Dana do in the upcoming presidential primary in State North?',
      choices: [
        'She may choose either party\'s ballot on primary day.',
        'She must vote in both parties\' primaries.',
        'She cannot vote in a party\'s partisan primary unless she first registers with that party by the state\'s deadline.',
        'She may vote only in the general election caucus.'
      ],
      answer: 2,
      hint: 'Decide whether State North has a closed or an open primary.',
      why: [
        'Choosing either ballot on primary day describes State South\'s open primary.',
        'No primary system requires voting in both parties\' primaries.',
        'Correct: State North uses a closed primary, limited to registered party members.',
        'Caucuses are part of the nominating process, not the general election.'
      ],
      explain: 'State North holds a **closed primary**: only registered party members vote in that party\'s primary. State South holds an **open primary**. To vote in State North\'s primary, Dana would have to register with a party before the deadline.'
    },
    {
      type: 'multi',
      skill: 'Distinguish parties, primaries, and interest groups',
      stem: 'Which activities are typical of a **political party** but NOT of an interest group?',
      choices: [
        'Nominating candidates to run for office under its name',
        'Lobbying legislators on a single issue',
        'Writing a platform meant to win control of the government',
        'Filing a lawsuit to challenge a regulation',
        'Organizing its elected members into a majority or minority caucus in Congress'
      ],
      answer: [0, 2, 4],
      hint: 'A party wants to run the government. An interest group wants to influence whoever runs it.',
      why: [
        'Correct: parties nominate candidates; interest groups may endorse candidates but do not run them under their own label.',
        'Lobbying on a single issue is the main activity of an interest group.',
        'Correct: party platforms cover many issues because parties seek to govern.',
        'Interest groups often go to court to challenge policies.',
        'Correct: party members in Congress organize to choose leaders and control committees.'
      ],
      explain: 'A **political party** tries to **win elections and control government**: it nominates candidates, writes a broad platform and organizes its elected members. An **interest group** tries to **influence policy** on its issues through lobbying, lawsuits, advertising and endorsements, without running its own candidates.'
    },
    {
      type: 'fill',
      skill: 'Explain how the Electoral College works',
      stem: 'Washington, D.C., has no senators or voting representatives in Congress. Under the Twenty-third Amendment, how many electoral votes does it cast in a presidential election?',
      answer: [3],
      unit: 'electoral votes',
      hint: 'The amendment gives D.C. no more electors than the least populous state, which has one representative and two senators.',
      explain: 'The Twenty-third Amendment gives D.C. as many electors as it would have if it were a state, but **no more than the least populous state**. The smallest states have 1 representative + 2 senators = 3 electors, so D.C. has **3**. That is why the total is 435 + 100 + 3 = 538.'
    },
    {
      type: 'mc',
      skill: 'Explain how the Electoral College works',
      stimulus: `**Practice state results (invented):** State Lakeland has 4 electoral votes and uses a district method. Two electoral votes go to the statewide popular-vote winner, and one goes to the winner of each of its two congressional districts.

| Area | Winner |
|---|---|
| Statewide | Candidate Price |
| District 1 | Candidate Price |
| District 2 | Candidate Young |`,
      stem: 'How are Lakeland\'s electoral votes divided?',
      choices: [
        'Price 4, Young 0',
        'Price 2, Young 2',
        'Price 3, Young 1',
        'Price 1, Young 3'
      ],
      answer: 2,
      hint: 'Add the statewide votes to the district votes for each candidate.',
      why: [
        'This would be correct under winner-take-all, but Lakeland awards district votes separately.',
        'This gives Young the statewide votes, but Price won statewide.',
        'Correct: Price gets 2 statewide + 1 for District 1 = 3; Young gets 1 for District 2.',
        'This reverses the results.'
      ],
      explain: 'Price earns **2** statewide electoral votes plus **1** for District 1, for **3**. Young earns **1** for District 2. Today, Maine and Nebraska use a district method like this; the other states and D.C. award all their electors to the statewide winner.'
    },
    {
      type: 'mc',
      skill: 'Explain how the Electoral College works',
      stimulus: `**Practice scenario (invented):** After a census, State Ridgeway\'s population grows more slowly than the nation\'s. Reapportionment reduces its seats in the U.S. House from 10 to 9.`,
      stem: 'How does this change Ridgeway\'s electoral votes in the next presidential election?',
      choices: [
        'They stay at 12, because each state\'s senators never change.',
        'They fall from 12 to 11.',
        'They fall from 10 to 9.',
        'They fall from 12 to 10.'
      ],
      answer: 1,
      hint: 'Electoral votes equal House seats plus senators. Only one of those numbers changed.',
      why: [
        'The two senators stay the same, but the House seats do change the total.',
        'Correct: 10 + 2 = 12 before, and 9 + 2 = 11 after.',
        'This forgets to add the state\'s two senators.',
        'Losing one House seat removes only one electoral vote.'
      ],
      explain: 'A state\'s electoral votes equal its **House seats + 2 senators**. Before: 10 + 2 = **12**. After reapportionment: 9 + 2 = **11**. Because House seats are reassigned after each census, a state\'s electoral votes can change every ten years.'
    },
    {
      type: 'mc',
      skill: 'Interpret election data, polling, and campaign finance',
      stimulus: `**Practice data (invented) · Voter turnout by age group, Pine County**

| Age group | 2016 turnout | 2020 turnout |
|---|---|---|
| 18–29 | 41% | 52% |
| 65 and older | 70% | 74% |`,
      stem: 'Which conclusion is supported by the table?',
      choices: [
        'More voters ages 18–29 than voters 65 and older cast ballots in 2020.',
        'Turnout among voters 65 and older fell between 2016 and 2020.',
        'The turnout gap between the two groups widened between 2016 and 2020.',
        'Turnout rose in both groups, and the gap between them narrowed from 29 to 22 percentage points.'
      ],
      answer: 3,
      hint: 'Subtract the younger group\'s rate from the older group\'s rate for each year.',
      why: [
        'The table shows percentages, not numbers of voters, so it cannot show which group cast more ballots.',
        'Turnout for 65 and older rose from 70% to 74%.',
        'The gap shrank from 29 points to 22 points.',
        'Correct: 70 − 41 = 29 and 74 − 52 = 22, so the gap narrowed while both rates rose.'
      ],
      explain: 'Both groups rose: 18–29 went up 11 points (41% to 52%), and 65+ went up 4 points (70% to 74%). The gap was 70 − 41 = **29** points in 2016 and 74 − 52 = **22** points in 2020. Turnout rates are percentages of each group, so they cannot tell you which group cast more total ballots.'
    },
    {
      type: 'fill',
      skill: 'Interpret election data, polling, and campaign finance',
      stimulus: `**Practice campaign report (invented) · Candidate Morales for State Senate, total receipts**

| Source | Amount |
|---|---|
| Individual contributions | $1,200,000 |
| PAC contributions | $300,000 |
| Candidate\'s own money | $500,000 |`,
      stem: 'What percent of the campaign\'s total receipts came from individual contributions?',
      answer: [60],
      unit: '%',
      hint: 'First add all three sources to find the total.',
      explain: 'Total receipts = $1,200,000 + $300,000 + $500,000 = **$2,000,000**. Individual share = 1,200,000 ÷ 2,000,000 = 0.60 = **60%**.'
    },
    {
      type: 'mc',
      skill: 'Interpret election data, polling, and campaign finance',
      stimulus: `**Practice poll (invented):** A random telephone and online survey of 900 likely voters in a governor\'s race finds Candidate Kerr at 54% and Candidate Liu at 42%, with 4% undecided. The margin of error is ±3 percentage points.`,
      stem: 'Which conclusion is best supported by the poll?',
      choices: [
        'Kerr will win the election by exactly 12 points.',
        'Kerr leads by more than the margin of error, so the lead is unlikely to be explained by sampling error alone.',
        'The race is a statistical tie because there is a margin of error.',
        'Liu is ahead once undecided voters are counted.'
      ],
      answer: 1,
      hint: 'Find the range for each candidate using ±3 points, then see whether the ranges overlap.',
      why: [
        'A poll is a snapshot with uncertainty; it cannot predict an exact final margin.',
        'Correct: Kerr\'s range (51–57%) does not overlap Liu\'s range (39–45%).',
        'Every poll has a margin of error; a tie applies only when the ranges overlap.',
        'Even if every undecided voter chose Liu, she would reach only 46%.'
      ],
      explain: 'With ±3 points, Kerr\'s likely range is 54 ± 3 = **51% to 57%**, and Liu\'s is 42 ± 3 = **39% to 45%**. The ranges do not overlap, so Kerr\'s lead is real at the time of the poll. A poll still cannot guarantee the final result, because opinions can change before Election Day.'
    }
  ]);

  /* ---------------- ss-citizenship ---------------- */
  P('ss-citizenship', [
    {
      type: 'mc',
      skill: 'Distinguish citizenship paths and noncitizen statuses',
      stimulus: `**Simplified summary of general naturalization requirements (U.S. Citizenship and Immigration Services)**

An applicant generally must be at least 18 years old and a lawful permanent resident for **5 years**, or for **3 years** if married to and living with a U.S. citizen during those 3 years. The applicant must also show good moral character, pass English and civics tests, and take the Oath of Allegiance.

**Practice profiles (invented):**

- **Amira**, 30, has been a lawful permanent resident for 4 years and has been married to and living with a U.S. citizen that entire time.
- **Bruno**, 41, has been a lawful permanent resident for 4 years and is not married.
- **Chen**, 35, has lived in the U.S. for 6 years on a temporary work visa.
- **Dalia**, 16, has been a lawful permanent resident for 6 years.`,
      stem: 'Assuming each person meets the character and testing requirements, who meets the age and residence requirements to apply for naturalization now?',
      choices: ['Bruno', 'Chen', 'Dalia', 'Amira'],
      answer: 3,
      hint: 'Check three things for each person: permanent resident status, years of residence and age.',
      why: [
        'Bruno has 4 years as a permanent resident and is not married to a citizen, so he needs 5 years.',
        'A temporary work visa is not lawful permanent residence, however long the stay.',
        'Dalia has enough years, but she is under 18.',
        'Correct: Amira is over 18 and has 4 years as a permanent resident while married to a citizen, which exceeds the 3-year rule.'
      ],
      explain: 'Only **lawful permanent residents** who meet the time rule may apply. Amira qualifies under the **3-year rule** for spouses of citizens. Bruno needs 5 years, Chen is not a permanent resident, and Dalia is under 18. (Children under 18 may gain citizenship through a citizen parent, but they do not apply for naturalization themselves.)'
    },
    {
      type: 'multi',
      skill: 'Distinguish citizenship paths and noncitizen statuses',
      stem: 'Which are recognized ways a person can become a U.S. citizen?',
      choices: [
        'Living in the United States on a student visa for ten years',
        'Being born in Texas',
        'Paying federal income taxes for five years',
        'Completing naturalization as a lawful permanent resident',
        'Being born abroad to a U.S. citizen parent who meets the legal residence requirements'
      ],
      answer: [1, 3, 4],
      hint: 'Citizenship comes from birth or from naturalization. Time spent or taxes paid do not grant it.',
      why: [
        'A student visa is temporary, and time spent on it does not make anyone a citizen.',
        'Correct: anyone born in the United States and subject to its jurisdiction is a citizen under the Fourteenth Amendment.',
        'Many noncitizens pay taxes; paying them does not grant citizenship.',
        'Correct: naturalization is the legal process for permanent residents to become citizens.',
        'Correct: federal law grants citizenship at birth to many children born abroad to citizen parents.'
      ],
      explain: 'A person becomes a citizen **by birth** (born in the U.S., or born abroad to a qualifying citizen parent) or **by naturalization**. Paying taxes and long temporary stays are not paths to citizenship.'
    },
    {
      type: 'dropdown',
      skill: 'Distinguish citizenship paths and noncitizen statuses',
      stem: 'A person who flees persecution and receives protection after arriving at or inside the United States is granted [[0]]. A person who is approved for protection while still outside the United States and then resettled here is admitted as a [[1]].',
      blanks: [
        { options: ['asylum', 'a tourist visa', 'citizenship'], answer: 0 },
        { options: ['permanent citizen', 'refugee', 'nonimmigrant student'], answer: 1 }
      ],
      hint: 'Both protect people fleeing persecution. The difference is where the person is when protection is approved.',
      explain: '**Asylum** is granted to people already in the United States or at a port of entry who meet the definition of fleeing persecution. **Refugees** are approved for protection while outside the country and are then resettled here. Both may later apply for permanent residence and, eventually, citizenship.'
    },
    {
      type: 'mc',
      skill: 'Separate legal duties from voluntary civic engagement',
      stimulus: `**Practice scenario (invented):** Marcus, a U.S. citizen, turns 18 this month. He lists four things he plans to do soon.`,
      stem: 'Which item on his list is a legal requirement rather than a voluntary civic responsibility?',
      choices: [
        'Registering to vote',
        'Joining a political party',
        'Registering with the Selective Service System',
        'Volunteering at a polling place'
      ],
      answer: 2,
      hint: 'Which one can lead to legal penalties if he skips it?',
      why: [
        'Registering to vote is encouraged, but no law requires it.',
        'Joining a party is entirely voluntary.',
        'Correct: federal law requires most men ages 18 through 25 to register with the Selective Service.',
        'Serving as a poll worker is a valuable but voluntary form of participation.'
      ],
      explain: 'Most men living in the U.S. must **register with the Selective Service** within 30 days of turning 18. Failing to register can bring penalties and loss of eligibility for some federal benefits and jobs. Voting, joining a party and volunteering are **voluntary civic responsibilities**.'
    },
    {
      type: 'drag',
      skill: 'Separate legal duties from voluntary civic engagement',
      stem: 'Sort each action into the correct category for an adult U.S. citizen.',
      items: [
        'Filing a required federal income tax return',
        'Attending a school board meeting',
        'Appearing for jury service after receiving a summons',
        'Volunteering at a community food bank',
        'Testifying in court after being served a subpoena',
        'Following local news about the city budget'
      ],
      targets: [
        { label: 'Legal duty', answer: [0, 2, 4] },
        { label: 'Voluntary civic responsibility', answer: [1, 3, 5] }
      ],
      hint: 'A legal duty carries penalties if it is ignored.',
      explain: '**Legal duties** are required by law: filing required tax returns, answering a jury summons and obeying a subpoena to testify. **Voluntary responsibilities** such as attending public meetings, volunteering and staying informed strengthen democracy but are not required.'
    },
    {
      type: 'mc',
      skill: 'Separate legal duties from voluntary civic engagement',
      stimulus: `**Practice social media post (invented):** "Reminder: if you skip the presidential election, the federal government will fine you $50. Voting is mandatory for all citizens!"`,
      stem: 'Which statement correctly evaluates the post?',
      choices: [
        'It is accurate, because federal law fines citizens who skip presidential elections.',
        'It is accurate only for citizens who are already registered to vote.',
        'It is inaccurate, because only state elections are mandatory.',
        'It is inaccurate, because no U.S. law requires citizens to vote; voting is a right and a voluntary civic responsibility.'
      ],
      answer: 3,
      hint: 'Is voting listed with jury duty and taxes, or with volunteering and attending meetings?',
      why: [
        'No federal law requires voting or fines nonvoters; some other countries, such as Australia, do.',
        'Registration does not create a legal obligation to vote.',
        'No state requires citizens to vote either.',
        'Correct: U.S. citizens have the right to vote but are not legally required to use it.'
      ],
      explain: 'In the United States, **voting is a right and a civic responsibility, not a legal duty**. No federal or state law fines citizens for not voting. Some countries, such as Australia, do require voting, which may explain the confusion.'
    },
    {
      type: 'mc',
      skill: 'Navigate voter registration, ballots, and nonpartisan information',
      stimulus: `**Practice county voter guide (invented) · General election: Tuesday, November 3**

- **Registration deadline:** Applications must be received **15 days before** Election Day. This state does not offer same-day registration.
- **Early voting:** October 20 through October 31 at the county library.
- **ID:** Bring a photo ID or a current utility bill showing your name and address.

Jordan, a 20-year-old citizen who has never registered, submits a registration form on **October 25**.`,
      stem: 'Can Jordan vote in this general election?',
      choices: [
        'Yes, at any early voting site before October 31',
        'Yes, if Jordan brings a photo ID on Election Day',
        'No, because the registration deadline was October 19',
        'No, because the registration deadline was October 31'
      ],
      answer: 2,
      hint: 'Count back 15 days from November 3.',
      why: [
        'Early voting is open only to people registered by the deadline.',
        'An ID proves identity, but it cannot make up for a missed registration deadline in a state without same-day registration.',
        'Correct: 15 days before November 3 is October 19, and Jordan applied six days late.',
        'October 31 is the last day of early voting, not the registration deadline.'
      ],
      explain: 'November 3 minus 15 days is **October 19** (3 days back to October 31, then 12 more to October 19). Jordan\'s form arrived on October 25, after the deadline, and the state has no same-day registration. Jordan will be registered for later elections. Registration rules vary by state, so voters should check their own state\'s deadline early.'
    },
    {
      type: 'mc',
      skill: 'Navigate voter registration, ballots, and nonpartisan information',
      stimulus: `**Practice sample ballot (invented) · City Council, At-Large**

*Vote for no more than TWO.*

- ☐ R. Abbott
- ☐ M. Delgado
- ☐ T. Nguyen
- ☐ S. Okafor

A voter fills in the ovals for Abbott, Delgado **and** Nguyen.`,
      stem: 'What is the most likely result for this contest on the voter\'s ballot?',
      choices: [
        'All three votes count, because each candidate received one mark.',
        'Only the first two names marked are counted.',
        'The contest is overvoted, so none of the voter\'s choices in that race is likely to count.',
        'The entire ballot, including every other race, is thrown out.'
      ],
      answer: 2,
      hint: 'Read the instruction line under the title of the contest.',
      why: [
        'The instruction allows at most two choices, so three marks break the rule.',
        'Election officials cannot tell which two the voter meant, so they do not choose for the voter.',
        'Correct: marking more choices than allowed is an overvote, and votes in that contest usually are not counted.',
        'An overvote generally affects only that contest; the voter\'s other choices still count.'
      ],
      explain: 'Marking more candidates than a contest allows is an **overvote**. Because officials cannot know the voter\'s true choices, that contest is usually not counted, but the rest of the ballot still is. Many scanners warn voters of an overvote so they can request a new ballot, which is why it pays to read each instruction line before marking.'
    }
  ]);

  /* ---------------- ss-cases ---------------- */
  P('ss-cases', [
    {
      type: 'mc',
      skill: 'Trace how cases reach the U.S. Supreme Court',
      stimulus: `**How the Supreme Court chooses cases:** Most cases reach the Supreme Court when a losing party files a petition for a **writ of certiorari** (an order to send up the lower court\'s record). By long-standing practice, the Court grants review only when at least **four** of the nine Justices vote to hear the case.

**Practice scenario (invented):** A company loses its appeal in a U.S. Court of Appeals and petitions the Supreme Court. Three Justices vote to hear the case, and six vote not to.`,
      stem: 'What happens next?',
      choices: [
        'The Supreme Court hears the case because at least one Justice wanted to.',
        'The case returns to the U.S. District Court for a new trial.',
        'The Supreme Court reverses the Court of Appeals, 6–3.',
        'The petition is denied, and the Court of Appeals ruling stands.'
      ],
      answer: 3,
      hint: 'Compare the number of votes to hear the case with the number the practice requires.',
      why: [
        'One vote is not enough; the practice requires four.',
        'Denying review does not order a new trial.',
        'A vote on whether to hear a case is not a ruling on its merits.',
        'Correct: with only three votes, certiorari is denied, so the lower court\'s decision remains in effect.'
      ],
      explain: 'Under the **rule of four**, at least four Justices must vote to grant certiorari. Three votes are not enough, so the petition is **denied**. Denial is not a ruling on the merits; it simply leaves the Court of Appeals decision in place. The Court accepts only a small fraction of the thousands of petitions it receives each year.'
    },
    {
      type: 'mc',
      skill: 'Trace how cases reach the U.S. Supreme Court',
      stimulus: `**Primary source excerpt · U.S. Constitution, Article III, Section 2 (public domain)**

> In all Cases affecting Ambassadors, other public Ministers and Consuls, and those in which a State shall be Party, the supreme Court shall have original Jurisdiction.

**Practice scenario (invented):** Two neighboring states disagree about how much water each may take from a river that flows through both.`,
      stem: 'Based on the excerpt, why can this dispute begin in the Supreme Court instead of a lower court?',
      choices: [
        'Because every federal case must begin in the Supreme Court',
        'Because the states are parties, and the Constitution gives the Supreme Court original jurisdiction in such cases',
        'Because water disputes are criminal cases',
        'Because Congress must first vote to send the case to the Court'
      ],
      answer: 1,
      hint: '"Original jurisdiction" means the power to hear a case first, not on appeal.',
      why: [
        'Most federal cases begin in U.S. District Courts and reach the Supreme Court only on appeal.',
        'Correct: the excerpt gives the Supreme Court original jurisdiction when a state is a party.',
        'A dispute over water rights between states is a civil matter, not a criminal one.',
        'The excerpt gives the Court this power directly; no vote of Congress is required.'
      ],
      explain: 'Most cases reach the Supreme Court through its **appellate jurisdiction** after lower courts rule. Article III gives the Court **original jurisdiction** in a few kinds of cases, including those in which a state is a party. Disputes **between states**, such as those over shared rivers, can therefore be filed directly in the Supreme Court.'
    },
    {
      type: 'dropdown',
      skill: 'Trace how cases reach the U.S. Supreme Court',
      stem: 'A criminal case under state law begins in a state trial court. After a conviction, the defendant appeals through the state appeals courts to the [[0]]. The U.S. Supreme Court may then review the case only if it raises a [[1]], and only if the Justices grant a [[2]].',
      blanks: [
        { options: ['U.S. District Court', 'state\'s highest court', 'U.S. Court of Appeals'], answer: 1 },
        { options: ['dispute about state law only', 'disagreement over the jury\'s findings of fact', 'question of federal law or the U.S. Constitution'], answer: 2 },
        { options: ['presidential pardon', 'writ of certiorari', 'congressional subpoena'], answer: 1 }
      ],
      hint: 'State cases stay in the state system until they reach the top. The Supreme Court then looks only at federal questions.',
      explain: 'State cases move up through the **state** court system to the **state\'s highest court**. They do not pass through federal District Courts or Courts of Appeals. The U.S. Supreme Court can review a state case only when it involves a **federal or constitutional question**, as in *Gideon v. Wainwright*, and only if it grants a **writ of certiorari**.'
    },
    {
      type: 'mc',
      skill: 'Apply landmark civil rights and judicial review rulings',
      stimulus: `**Primary source excerpt · Brown v. Board of Education of Topeka (1954), opinion of Chief Justice Earl Warren for a unanimous Court (public domain)**

> We conclude that in the field of public education the doctrine of "separate but equal" has no place. Separate educational facilities are inherently unequal.

**Practice scenario (invented):** In 1955, a school board announces it will build two identical new high schools, one for white students and one for Black students, with the same budgets, books and teacher salaries. It argues that this plan satisfies the Constitution.`,
      stem: 'Based on the excerpt, why would the school board\'s plan still violate the Constitution?',
      choices: [
        'Because the Court ruled that separating students by race is itself unequal, even if the buildings and budgets match',
        'Because the two schools would not have exactly the same number of students',
        'Because the federal government must approve all new school buildings',
        'Because the Fifteenth Amendment guarantees all students the right to vote in school elections'
      ],
      answer: 0,
      hint: 'Focus on the word "inherently."',
      why: [
        'Correct: "inherently unequal" means that state-required separation is unequal no matter how equal the facilities are.',
        'The ruling did not turn on student counts; it rejected separation by race itself.',
        'Brown did not require federal approval of school construction.',
        'The Fifteenth Amendment concerns voting by race in elections, and Brown rested on the Fourteenth Amendment\'s Equal Protection Clause.'
      ],
      explain: '*Plessy v. Ferguson* (1896) allowed segregation if facilities were "equal." *Brown* rejected that idea: separate schools are **"inherently unequal,"** so even identical buildings violate the **Equal Protection Clause** of the Fourteenth Amendment. Equalizing resources cannot cure state-enforced segregation.'
    },
    {
      type: 'mc',
      skill: 'Apply landmark civil rights and judicial review rulings',
      stimulus: `**Case summary · Marbury v. Madison (1803)**

Near the end of his term, President John Adams appointed William Marbury as a justice of the peace, but Marbury\'s commission was never delivered. The new Secretary of State, James Madison, refused to deliver it. Marbury asked the Supreme Court directly to order delivery, relying on a section of the Judiciary Act of 1789 that Congress said gave the Court that power.`,
      stem: 'What did the Supreme Court strike down in this case?',
      choices: [
        'President Adams\'s appointment of Marbury',
        'A Virginia state law about the appointment of judges',
        'The part of the Judiciary Act of 1789 that tried to expand the Court\'s original jurisdiction beyond what Article III allows',
        'An executive order issued by President Thomas Jefferson'
      ],
      answer: 2,
      hint: 'The Court asked whether Congress could give it a power the Constitution did not list.',
      why: [
        'Chief Justice Marshall said Marbury had a right to his commission; the appointment itself was not struck down.',
        'The case involved a federal law, not a state law.',
        'Correct: the Court held that this section of a federal law conflicted with Article III and was therefore void.',
        'No executive order was at issue; the dispute concerned a commission that was not delivered.'
      ],
      explain: 'Chief Justice John Marshall reasoned that Congress could not add to the Supreme Court\'s **original jurisdiction** as defined in Article III. Because that part of the **Judiciary Act of 1789** conflicted with the Constitution, it was void. This established **judicial review**: the Court\'s power to declare acts of Congress unconstitutional.'
    },
    {
      type: 'multi',
      skill: 'Apply landmark civil rights and judicial review rulings',
      stem: 'Which Supreme Court cases centered on the **Equal Protection Clause** of the Fourteenth Amendment?',
      choices: [
        'Gideon v. Wainwright (1963)',
        'Plessy v. Ferguson (1896)',
        'Texas v. Johnson (1989)',
        'Brown v. Board of Education (1954)',
        'Marbury v. Madison (1803)'
      ],
      answer: [1, 3],
      hint: 'Look for cases about whether states could separate people by race.',
      why: [
        'Gideon concerned the Sixth Amendment right to counsel, applied to the states through due process.',
        'Correct: Plessy upheld segregation under the Equal Protection Clause ("separate but equal").',
        'Texas v. Johnson concerned First Amendment symbolic speech.',
        'Correct: Brown overturned Plessy in public schools under the Equal Protection Clause.',
        'Marbury came before the Fourteenth Amendment (1868) and established judicial review.'
      ],
      explain: '*Plessy* (1896) and *Brown* (1954) both interpreted the **Equal Protection Clause**: *Plessy* allowed "separate but equal," and *Brown* rejected it in public education. *Gideon* concerned the **right to counsel**, *Texas v. Johnson* concerned **free speech**, and *Marbury* established **judicial review** decades before the Fourteenth Amendment.'
    },
    {
      type: 'mc',
      skill: 'Identify constitutional protections in speech and trial rulings',
      stimulus: `**Primary source excerpt · Tinker v. Des Moines Independent Community School District (1969), opinion of Justice Abe Fortas for the Court (public domain)**

> It can hardly be argued that either students or teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate.

*In Tinker, the Court ruled 7–2 that public school students could wear black armbands to protest the Vietnam War, because the silent protest did not substantially disrupt school.*

**Practice scenario (invented):** A public high school suspends three students for wearing green wristbands to protest the city\'s plan to close a public library. The students do not interrupt classes, and no disruption occurs.`,
      stem: 'Under the reasoning in Tinker, how would a court most likely view the suspensions?',
      choices: [
        'As allowed, because students have no free-speech rights on school grounds',
        'As allowed, because only spoken words, not symbols, count as speech',
        'As a violation of the First Amendment, because the silent symbolic protest caused no substantial disruption',
        'As a violation of the Sixth Amendment, because the students did not have lawyers'
      ],
      answer: 2,
      hint: 'Tinker asks whether the expression substantially disrupted school.',
      why: [
        'Tinker held the opposite: students keep their rights "at the schoolhouse gate."',
        'Like armbands, wristbands are symbolic speech, which the First Amendment protects.',
        'Correct: as in Tinker, a quiet symbolic protest that does not disrupt school is protected expression.',
        'The Sixth Amendment covers criminal trials, not school discipline.'
      ],
      explain: '*Tinker* held that students in public schools keep their **First Amendment** rights. Schools may limit expression that causes **substantial disruption**, but a silent symbolic protest that does not interfere with classes is protected. The green wristbands match the armbands in *Tinker*.'
    },
    {
      type: 'mc',
      skill: 'Identify constitutional protections in speech and trial rulings',
      stimulus: `**Practice scenario (invented):** Police arrest a woman on suspicion of robbery and question her at the station for several hours. No one tells her that she has the right to remain silent or the right to a lawyer. She eventually confesses, and prosecutors want to use the confession at trial.`,
      stem: 'Which Supreme Court ruling and constitutional protection most directly apply?',
      choices: [
        'Gideon v. Wainwright and the Sixth Amendment right to a jury of peers',
        'Miranda v. Arizona and the Fifth Amendment protection against self-incrimination',
        'Texas v. Johnson and the First Amendment right to symbolic speech',
        'Brown v. Board of Education and the Equal Protection Clause'
      ],
      answer: 1,
      hint: 'The problem is a confession made during police questioning in custody.',
      why: [
        'Gideon concerned the right to an appointed lawyer at trial, and the jury right is a different Sixth Amendment protection.',
        'Correct: Miranda requires police to warn people in custody of their rights before questioning, or the statements generally cannot be used as evidence of guilt.',
        'Nothing in the scenario involves expression or protest.',
        'Brown concerned racial segregation in public schools.'
      ],
      explain: 'In *Miranda v. Arizona* (1966), the Supreme Court ruled 5–4 that the **Fifth Amendment** protection against self-incrimination requires police to warn people in custody **before questioning**. The warnings include the right to remain silent, that statements can be used in court, and the right to a lawyer. A confession obtained without these warnings generally cannot be used to prove guilt.'
    }
  ]);
})();
