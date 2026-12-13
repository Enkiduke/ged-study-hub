/* Extra practice · Science Unit 3. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u3-physical.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  // ---------------------------------------------------------------------------
  // s-atoms
  // ---------------------------------------------------------------------------
  P('s-atoms', [
    {
      type: 'mc',
      skill: 'Count protons, neutrons, electrons, and ion charge',
      stimulus: `**Practice data: four particles**

| Particle | Protons | Neutrons | Electrons |
|---|---:|---:|---:|
| W | 19 | 20 | 18 |
| X | 9 | 10 | 10 |
| Y | 20 | 20 | 20 |
| Z | 13 | 14 | 10 |`,
      stem: 'Which particle in the table is a **negative** ion?',
      choices: ['W', 'X', 'Y', 'Z'],
      answer: 1,
      hint: 'Net charge = protons − electrons. Which particle has more electrons than protons?',
      why: [
        'W has 19 − 18 = +1, so it is a positive ion.',
        'Correct: X has 9 − 10 = −1, one extra electron.',
        'Y has equal protons and electrons, so it is neutral.',
        'Z has 13 − 10 = +3, a positive ion that lost electrons.'
      ],
      explain: 'Find protons − electrons for each row: W = +1, **X = −1**, Y = 0, Z = +3. Only X has more electrons than protons, so only X is a negative ion. Neutrons have no charge and do not affect the result.'
    },
    {
      type: 'fill',
      skill: 'Count protons, neutrons, electrons, and ion charge',
      stem: 'An ion of selenium (atomic number 34) has a charge of 2−. How many electrons does the ion have?',
      answer: [36],
      unit: 'electrons',
      hint: 'A neutral atom has as many electrons as protons. A 2− charge means the atom gained some.',
      explain: 'Atomic number 34 means 34 protons, so a neutral atom has 34 electrons. A 2− charge means 2 extra electrons: 34 + 2 = **36 electrons**. Check: 34 − 36 = −2.'
    },
    {
      type: 'mc',
      skill: 'Use the periodic table and classify matter and bonds',
      stimulus: `**Periodic table positions**

| Element | Group | Period |
|---|---:|---:|
| Magnesium (Mg) | 2 | 3 |
| Calcium (Ca) | 2 | 4 |
| Sulfur (S) | 16 | 3 |
| Argon (Ar) | 18 | 3 |`,
      stem: 'Based on the table, which two elements would most likely show similar chemical behavior?',
      choices: ['S and Ar', 'Mg and S', 'Ca and Ar', 'Mg and Ca'],
      answer: 3,
      hint: 'Similar reactivity comes from the same number of outer electrons. Which column or row shows that?',
      why: [
        'S and Ar share a period (row), which only means the same number of shells.',
        'Mg and S are in the same row but different groups, so their outer electrons differ.',
        'Ca is a reactive Group 2 metal; Ar is an unreactive Group 18 noble gas.',
        'Correct: Mg and Ca are both in Group 2, so they have the same outer-electron count.'
      ],
      explain: 'Elements in the same **group (column)** have the same number of outer electrons and react in similar ways. Mg and Ca are both in **Group 2**. Sharing a period only means atoms have the same number of electron shells.'
    },
    {
      type: 'multi',
      skill: 'Use the periodic table and classify matter and bonds',
      stem: 'Which of these substances are **compounds**? Select all that apply.',
      choices: ['Oxygen gas (O₂)', 'Water (H₂O)', 'Sand stirred into water', 'Ammonia (NH₃)', 'Helium gas (He)'],
      answer: [1, 3],
      hint: 'A compound contains two or more *different* elements bonded in a fixed ratio.',
      why: [
        'O₂ has two atoms, but both are oxygen, so it is an element.',
        'Correct: hydrogen and oxygen are bonded in a fixed 2:1 ratio.',
        'Sand and water are not bonded; they can be separated, so this is a mixture.',
        'Correct: nitrogen and hydrogen are bonded in a fixed 1:3 ratio.',
        'Helium is a single element made of one kind of atom.'
      ],
      explain: '**Water (H₂O)** and **ammonia (NH₃)** each contain different elements chemically bonded in a fixed ratio, so they are compounds. O₂ and He contain only one kind of atom (elements). Sand in water is a mixture because the substances are not bonded.'
    },
    {
      type: 'mc',
      skill: 'Use the periodic table and classify matter and bonds',
      stimulus: `**Lab notes (practice data)**

- **Substance P** forms when magnesium (a metal) burns with oxygen (a nonmetal). It is a white solid that melts only above 2,800 °C and conducts electricity when melted.
- **Substance Q** forms when carbon and hydrogen (two nonmetals) bond. It is a gas at room temperature and does not conduct electricity.`,
      stem: 'Which statement best describes the bonds in these substances?',
      choices: [
        'P has covalent bonds and Q has ionic bonds.',
        'Both P and Q have ionic bonds.',
        'P has ionic bonds and Q has covalent bonds.',
        'Both P and Q are mixtures with no bonds.'
      ],
      answer: 2,
      hint: 'Ask which pair is a metal with a nonmetal and which pair is two nonmetals.',
      why: [
        'This reverses the pattern: metal + nonmetal usually transfer electrons.',
        'Carbon and hydrogen are both nonmetals, so they share electrons instead of transferring them.',
        'Correct: metal-to-nonmetal transfer makes ions in P; nonmetals share electrons in Q.',
        'Both form from a chemical reaction in a fixed ratio, so both are compounds with bonds.'
      ],
      explain: 'Magnesium (metal) transfers electrons to oxygen (nonmetal), forming ions held by **ionic bonds** in P. Carbon and hydrogen are both nonmetals, so they share electrons in **covalent bonds** in Q.'
    },
    {
      type: 'dropdown',
      skill: 'Compare isotopes and calculate half-life decay',
      stem: 'Chlorine-35 and chlorine-37 both have 17 protons. A chlorine-37 atom has [[0]] neutrons, and the two atoms are [[1]].',
      blanks: [
        { options: ['17', '20', '37', '18'], answer: 1 },
        { options: ['isotopes of the same element', 'two different elements', 'ions with different charges'], answer: 0 }
      ],
      hint: 'Mass number = protons + neutrons. Which particle count stays the same for both atoms?',
      explain: 'Neutrons = mass number − protons = 37 − 17 = **20**. Both atoms have 17 protons, so both are chlorine. They differ only in neutrons, which makes them **isotopes of the same element**.'
    },
    {
      type: 'mc',
      skill: 'Compare isotopes and calculate half-life decay',
      stimulus: `**Practice data: radioactive Sample R**

| Time (days) | Mass of Sample R remaining (g) |
|---:|---:|
| 0 | 240 |
| 3 | 120 |
| 6 | 60 |
| 9 | 30 |`,
      stem: 'If the pattern in the table continues, how much of Sample R will remain at day 15?',
      choices: ['7.5 g', '0 g', '15 g', '3.75 g'],
      answer: 0,
      hint: 'Find the half-life first, then keep halving the remaining mass.',
      why: [
        'Correct: two more 3-day half-lives after day 9 give 30 → 15 → 7.5 g.',
        'Decay halves what is left each time; it does not subtract a fixed amount until nothing is left.',
        '15 g is the amount at day 12, one half-life too early.',
        '3.75 g would be the amount at day 18, one half-life too many.'
      ],
      explain: 'The mass halves every **3 days**. From day 9 to day 15 is 6 days, or 2 more half-lives: 30 g → 15 g (day 12) → **7.5 g** (day 15).'
    },
    {
      type: 'fill',
      skill: 'Compare isotopes and calculate half-life decay',
      stem: 'A medical isotope has a half-life of 8 days. A hospital receives a 64 mg sample. After how many days will only 4 mg of the isotope remain?',
      answer: [32],
      unit: 'days',
      hint: 'Count how many times you must halve 64 mg to reach 4 mg.',
      explain: 'Halve until you reach 4 mg: 64 → 32 → 16 → 8 → 4. That is **4 half-lives**. 4 × 8 days = **32 days**.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-matter
  // ---------------------------------------------------------------------------
  P('s-matter', [
    {
      type: 'mc',
      skill: 'Distinguish mass from weight and calculate density',
      stimulus: `**Practice data**

A solid object has a mass of **54 g** and a volume of **20 cm³**. A student has four liquids that do not dissolve or react with it.

| Liquid | Density (g/cm³) |
|---|---:|
| Liquid A | 1.0 |
| Liquid B | 1.26 |
| Liquid C | 3.1 |
| Liquid D | 0.8 |`,
      stem: 'In which liquid would the object **float**?',
      choices: ['Liquid D', 'Liquid A', 'Liquid B', 'Liquid C'],
      answer: 3,
      hint: 'Find the object’s density first. An object floats in a liquid that is denser than it is.',
      why: [
        'Liquid D (0.8 g/cm³) is far less dense than the object, so it sinks.',
        'Liquid A (1.0 g/cm³) is less dense than 2.7 g/cm³, so the object sinks.',
        'Liquid B (1.26 g/cm³) is still less dense than 2.7 g/cm³.',
        'Correct: only Liquid C (3.1 g/cm³) is denser than the object (2.7 g/cm³).'
      ],
      explain: 'Density = mass ÷ volume = 54 g ÷ 20 cm³ = **2.7 g/cm³**. An object floats only in a liquid with a greater density. Only **Liquid C** (3.1 g/cm³) is denser than 2.7 g/cm³.'
    },
    {
      type: 'fill',
      skill: 'Distinguish mass from weight and calculate density',
      stem: 'A metal cube measures 2 cm on each side and has a mass of 72 g. What is its density in g/cm³?',
      answer: [9],
      unit: 'g/cm³',
      hint: 'Find the cube’s volume by multiplying length × width × height.',
      explain: 'Volume = 2 cm × 2 cm × 2 cm = 8 cm³. Density = 72 g ÷ 8 cm³ = **9 g/cm³**.'
    },
    {
      type: 'mc',
      skill: 'Distinguish mass from weight and calculate density',
      stem: 'A robotic rover has a mass of 900 kg on Earth. Gravity on Mars is about 0.38 times as strong as Earth’s. Which statement describes the rover on Mars?',
      choices: [
        'Its mass is still 900 kg, and its weight is about 0.38 times its Earth weight.',
        'Its mass drops to about 342 kg, and its weight drops too.',
        'Its mass and its weight both stay exactly the same.',
        'Its mass is still 900 kg, and its weight is about 2.6 times larger.'
      ],
      answer: 0,
      hint: 'Which quantity measures the amount of matter, and which one depends on the pull of gravity?',
      why: [
        'Correct: mass is the amount of matter; weight is gravity’s pull, which is weaker on Mars.',
        '900 × 0.38 = 342 changes the mass, but the rover has the same amount of matter.',
        'Weight depends on gravity, so it changes when gravity changes.',
        'Weaker gravity makes weight smaller, not larger.'
      ],
      explain: 'Mass is the amount of matter, so the rover still has **900 kg** of mass on Mars. Weight is the force of gravity on that mass. Mars’s gravity is about 0.38 times as strong, so the rover weighs about **0.38 times** its Earth weight.'
    },
    {
      type: 'mc',
      skill: 'Interpret particle motion and heating curves',
      stimulus: `**Practice data: heating Substance K**

Substance K starts as a solid and is heated at a steady rate.

| Time (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Temperature (°C) | 10 | 30 | 50 | 50 | 50 | 50 | 75 | 100 |`,
      stem: 'Between minute 4 and minute 10, the temperature stays at 50 °C even though heat is still being added. What is happening?',
      choices: [
        'The heater stopped working during those minutes.',
        'The particles are slowing down as the solid cools.',
        'The solid is melting, and the energy goes into changing state instead of raising temperature.',
        'The substance is boiling, so 50 °C is its boiling point.'
      ],
      answer: 2,
      hint: 'Substance K started as a solid. What is the first change of state it would go through?',
      why: [
        'The heating rate is steady, and the temperature rises again after minute 10.',
        'Heat is being added, so particles are not losing energy.',
        'Correct: a flat section is a change of state; the first one for a solid is melting.',
        'The first flat section after a solid is melting; boiling would come later at a higher temperature.'
      ],
      explain: 'A flat section on a heating curve means a **change of state**. The added energy separates particles instead of making them move faster, so temperature holds steady. Substance K began as a solid, so this first plateau shows **melting** at 50 °C.'
    },
    {
      type: 'dropdown',
      skill: 'Interpret particle motion and heating curves',
      stem: 'When water vapor on a cold window condenses into liquid droplets, the water particles [[0]] and move [[1]].',
      blanks: [
        { options: ['speed up', 'slow down'], answer: 1 },
        { options: ['farther apart', 'closer together'], answer: 1 }
      ],
      hint: 'The cold glass takes energy away from the vapor.',
      explain: 'The cold window absorbs thermal energy from the vapor, so the particles **slow down**. Slower particles are held by attractions and move **closer together**, forming a liquid.'
    },
    {
      type: 'multi',
      skill: 'Classify physical vs. chemical changes and gas pressure',
      stem: 'Which observations are evidence of a **chemical** change? Select all that apply.',
      choices: [
        'Bubbles of a new gas form when an antacid tablet drops into water.',
        'A puddle evaporates on a hot sidewalk.',
        'A copper roof slowly turns green over many years.',
        'A glass bottle shatters into pieces.',
        'A clear egg white turns solid white when it is cooked.'
      ],
      answer: [0, 2, 4],
      hint: 'Ask whether a new substance with different properties forms, or whether the same substance just changes shape or state.',
      why: [
        'Correct: the tablet’s ingredients react to produce a new gas.',
        'Evaporation is a change of state; it is still water.',
        'Correct: copper reacts with air and moisture to form a new green compound.',
        'Broken glass is still glass, only in smaller pieces.',
        'Correct: heat permanently changes the egg proteins into a new form that cannot be reversed.'
      ],
      explain: 'A chemical change makes a **new substance**, often shown by gas production, a color change, or a change that cannot be undone. The antacid fizzing, the green copper roof and the cooked egg all show new substances. Evaporation and breaking glass only change state or shape, so they are physical changes.'
    },
    {
      type: 'fill',
      skill: 'Classify physical vs. chemical changes and gas pressure',
      stem: 'A sealed syringe holds 30 mL of air at 1.0 atm. At constant temperature, the plunger is pulled out until the volume is 50 mL. Using Boyle’s Law (`P₁ × V₁ = P₂ × V₂`), what is the new pressure in atm?',
      answer: [0.6],
      unit: 'atm',
      hint: 'Multiply the starting pressure and volume, then divide by the new volume.',
      explain: '`P₁ × V₁ = 1.0 × 30 = 30`. Then `P₂ = 30 ÷ 50 =` **0.6 atm**. The volume grew, so the pressure dropped, as Boyle’s Law predicts.'
    },
    {
      type: 'mc',
      skill: 'Classify physical vs. chemical changes and gas pressure',
      stem: 'A weather balloon holds 2 m³ of helium at ground level, where the outside pressure is 1.0 atm. High in the atmosphere the pressure falls to 0.25 atm. Assuming the temperature stays constant, what is the balloon’s new volume?',
      choices: ['4 m³', '0.5 m³', '2 m³', '8 m³'],
      answer: 3,
      hint: 'Pressure and volume are inversely related. If pressure becomes one-fourth, what happens to volume?',
      why: [
        '4 m³ is only double; the pressure dropped to one-fourth, not one-half.',
        'Lower pressure lets the gas expand, so the volume must grow, not shrink.',
        'The volume changes when pressure changes at constant temperature.',
        'Correct: 1.0 × 2 = 0.25 × V₂, so V₂ = 8 m³.'
      ],
      explain: 'By Boyle’s Law, `1.0 atm × 2 m³ = 0.25 atm × V₂`. So `V₂ = 2 ÷ 0.25 =` **8 m³**. One-fourth the pressure means four times the volume.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-reactions
  // ---------------------------------------------------------------------------
  P('s-reactions', [
    {
      type: 'fill',
      skill: 'Apply conservation of mass and count atoms',
      stimulus: `**Practice data: sealed-flask reaction**

| Measurement | Mass (g) |
|---|---:|
| Flask + vinegar + balloon (before) | 152.4 |
| Baking soda added inside the balloon | 6.0 |
| Everything after the reaction, balloon still sealed | ? |`,
      stem: 'The baking soda is tipped from the balloon into the vinegar. The mixture fizzes and the balloon inflates, but nothing escapes. What total mass in grams should the scale read after the reaction?',
      answer: [158.4],
      unit: 'g',
      hint: 'In a closed system, all the atoms that started are still there at the end.',
      explain: 'Starting total = 152.4 g + 6.0 g = 158.4 g. The gas produced stays trapped in the balloon, so by the Law of Conservation of Mass the final reading is **158.4 g**.'
    },
    {
      type: 'mc',
      skill: 'Apply conservation of mass and count atoms',
      stem: 'A student burns 10.0 g of steel wool (mostly iron) in an open dish. After burning, the black product has a mass of 12.5 g. Which explanation is correct?',
      choices: [
        'Burning created 2.5 g of new matter.',
        'Oxygen atoms from the air combined with the iron and added their mass.',
        'The scale must be wrong, because mass can never change in an open dish.',
        'Heat has mass, and the steel wool absorbed 2.5 g of it.'
      ],
      answer: 1,
      hint: 'What reactant was taken in from the surroundings without being weighed at the start?',
      why: [
        'Matter is never created in a chemical reaction; the atoms were already present somewhere.',
        'Correct: iron reacts with oxygen gas from the air, so the product includes the oxygen’s mass.',
        'In an open dish, gases can enter or leave, so the measured mass can change.',
        'Heat is energy, not matter, and has no measurable mass here.'
      ],
      explain: 'Iron combines with **oxygen from the air** to form iron oxide. The oxygen was not weighed at the start, so the product is heavier. Mass is conserved overall: 10.0 g iron + 2.5 g oxygen = 12.5 g product.'
    },
    {
      type: 'mc',
      skill: 'Apply conservation of mass and count atoms',
      stem: 'In the balanced equation `2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O`, how many oxygen atoms are on the **product** side?',
      choices: ['7', '10', '14', '20'],
      answer: 2,
      hint: 'Multiply each subscript of O by the coefficient in front of its formula, then add.',
      why: [
        '7 is the coefficient of O₂, not a count of oxygen atoms on the product side.',
        '10 adds the coefficients 4 + 6 without counting atoms in each molecule.',
        'Correct: 4 × 2 = 8 in CO₂ plus 6 × 1 = 6 in H₂O gives 14.',
        '20 treats each H₂O as having 2 oxygen atoms; it has only 1.'
      ],
      explain: 'CO₂: 4 molecules × 2 O = 8 atoms. H₂O: 6 molecules × 1 O = 6 atoms. Total = 8 + 6 = **14 oxygen atoms**. This matches the reactant side: 7 O₂ × 2 = 14.'
    },
    {
      type: 'dropdown',
      skill: 'Balance chemical equations and classify reaction types',
      stem: 'To balance the equation for aluminum reacting with oxygen, fill in the coefficients: [[0]] Al + [[1]] O₂ → 2 Al₂O₃',
      blanks: [
        { options: ['2', '3', '4', '6'], answer: 2 },
        { options: ['2', '3', '4', '6'], answer: 1 }
      ],
      hint: 'Count the Al and O atoms in 2 Al₂O₃ first.',
      explain: '2 Al₂O₃ contains 2 × 2 = 4 Al and 2 × 3 = 6 O. So you need **4** Al atoms on the left and 6 O atoms, which is **3** O₂ molecules (3 × 2 = 6). Balanced: `4 Al + 3 O₂ → 2 Al₂O₃`.'
    },
    {
      type: 'drag',
      skill: 'Balance chemical equations and classify reaction types',
      stem: 'Match each balanced equation to its reaction type.',
      items: ['2 Mg + O₂ → 2 MgO', '2 HgO → 2 Hg + O₂', 'Cl₂ + 2 KBr → 2 KCl + Br₂', 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl'],
      targets: [
        { label: 'Synthesis', answer: [0] },
        { label: 'Decomposition', answer: [1] },
        { label: 'Single displacement', answer: [2] },
        { label: 'Double displacement', answer: [3] }
      ],
      hint: 'Count how many substances are on each side, and watch for an element trading places.',
      explain: 'Mg and O₂ **combine** into one product (synthesis). HgO **breaks apart** (decomposition). The element Cl₂ **replaces** Br in KBr (single displacement). BaCl₂ and Na₂SO₄ **trade partners** (double displacement).'
    },
    {
      type: 'mc',
      skill: 'Balance chemical equations and classify reaction types',
      stem: 'Propane (`C₃H₈`) burns in oxygen to make carbon dioxide and water. Which equation is correctly balanced?',
      choices: [
        'C₃H₈ + 3 O₂ → 3 CO₂ + 4 H₂O',
        'C₃H₈ + 5 O₂ → 3 CO₂ + 8 H₂O',
        'C₃H₈ + O₁₀ → 3 CO₂ + 4 H₂O',
        'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'
      ],
      answer: 3,
      hint: 'Check C, then H, then O on each side, and remember that only coefficients may change.',
      why: [
        'The left has only 6 O atoms, but the right has 6 + 4 = 10.',
        '8 H₂O gives 16 H atoms, but propane has only 8.',
        'Writing O₁₀ changes the formula of oxygen gas; balance with coefficients only.',
        'Correct: 3 C, 8 H and 10 O appear on both sides.'
      ],
      explain: 'Check `C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O`: C = 3 and 3; H = 8 and 4 × 2 = 8; O = 5 × 2 = 10 and (3 × 2) + 4 = 10. Every element balances, and no subscripts were changed.'
    },
    {
      type: 'mc',
      skill: 'Compare reaction energy diagrams and reaction rates',
      stimulus: `**Practice data: energy diagram readings for Reaction J**

| Point on diagram | Energy (kJ) |
|---|---:|
| Reactants | 40 |
| Top of the hill (peak) | 110 |
| Products | 15 |`,
      stem: 'Which statement correctly describes Reaction J?',
      choices: [
        'It is exothermic, releases 25 kJ, and has an activation energy of 70 kJ.',
        'It is endothermic and absorbs 25 kJ.',
        'It is exothermic and releases 95 kJ.',
        'It is exothermic, releases 25 kJ, and has an activation energy of 110 kJ.'
      ],
      answer: 0,
      hint: 'Net energy change compares reactants with products. Activation energy is measured from the reactants up to the peak.',
      why: [
        'Correct: products are 25 kJ lower than reactants, and the hill rises 110 − 40 = 70 kJ above the reactants.',
        'Products sit lower than reactants, so energy is released, not absorbed.',
        '95 kJ is the drop from the peak to the products, not the net change.',
        '110 kJ is the peak’s height from zero; activation energy starts at the reactants (40 kJ).'
      ],
      explain: 'Net change = products − reactants = 15 − 40 = −25 kJ, so the reaction is **exothermic** and releases **25 kJ**. Activation energy = peak − reactants = 110 − 40 = **70 kJ**.'
    },
    {
      type: 'multi',
      skill: 'Compare reaction energy diagrams and reaction rates',
      stimulus: `**Practice data: zinc in hydrochloric acid**

Each trial uses 1.0 g of zinc. The time is how long it takes to collect 50 mL of hydrogen gas. A shorter time means a faster reaction.

| Trial | Zinc form | Temperature (°C) | Acid concentration | Time (s) |
|---|---|---:|---|---:|
| 1 | One lump | 20 | 1 M | 120 |
| 2 | Powder | 20 | 1 M | 40 |
| 3 | One lump | 40 | 1 M | 55 |
| 4 | One lump | 20 | 2 M | 70 |`,
      stem: 'Which conclusions are supported by the data? Select all that apply.',
      choices: [
        'Doubling the acid concentration exactly doubled the reaction rate.',
        'Increasing the zinc’s surface area sped up the reaction.',
        'Powdered zinc at 40 °C would take exactly 15 s.',
        'Raising the temperature sped up the reaction.',
        'Increasing the acid concentration sped up the reaction.'
      ],
      answer: [1, 3, 4],
      hint: 'Compare each trial with Trial 1, changing only one factor at a time.',
      why: [
        'Doubling the rate would cut the time to 60 s, but Trial 4 took 70 s.',
        'Correct: Trial 2 (powder) took 40 s instead of 120 s.',
        'No trial combined powder and 40 °C, so this exact prediction is not tested.',
        'Correct: Trial 3 (40 °C) took 55 s instead of 120 s.',
        'Correct: Trial 4 (2 M) took 70 s instead of 120 s.'
      ],
      explain: 'Each of Trials 2–4 changes **one factor** from Trial 1, and each one is faster. That supports surface area, temperature and concentration as factors that speed the reaction. The data do not show an exact doubling (70 s, not 60 s). They also cannot predict an untested combination.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-solutions
  // ---------------------------------------------------------------------------
  const solTable = `**Practice data: grams that dissolve in 100 g of water**

| Temperature (°C) | 0 | 20 | 40 | 60 | 80 |
|---|---:|---:|---:|---:|---:|
| Salt X (g) | 12 | 22 | 38 | 60 | 88 |
| Salt Y (g) | 35 | 36 | 37 | 38 | 39 |`;

  P('s-solutions', [
    {
      type: 'mc',
      skill: 'Identify solutes, solvents, and read solubility curves',
      stimulus: solTable,
      stem: 'A student dissolves 45 g of Salt X in 100 g of water at 60 °C. How should this solution be classified?',
      choices: [
        'Saturated, because all of the salt dissolved',
        'Saturated, with 15 g of salt left at the bottom',
        'Unsaturated, and 45 g more salt could dissolve',
        'Unsaturated, and about 15 g more salt could dissolve'
      ],
      answer: 3,
      hint: 'Compare 45 g with the most Salt X that 100 g of water can hold at 60 °C.',
      why: [
        'Dissolving completely does not make a solution saturated; it is saturated only at the maximum.',
        'Salt is left over only when the amount added is greater than the maximum (60 g).',
        '45 g is the amount already dissolved, not the extra room left.',
        'Correct: the limit at 60 °C is 60 g, and 60 − 45 = 15 g more could dissolve.'
      ],
      explain: 'At 60 °C, 100 g of water can hold **60 g** of Salt X. 45 g is below that limit, so the solution is **unsaturated**. About 60 − 45 = **15 g** more could still dissolve.'
    },
    {
      type: 'fill',
      skill: 'Identify solutes, solvents, and read solubility curves',
      stimulus: solTable,
      stem: 'A saturated solution of Salt X in 100 g of water at 80 °C is cooled to 20 °C. How many grams of Salt X will come out of solution as crystals?',
      answer: [66],
      unit: 'g',
      hint: 'Find how much Salt X dissolves at each temperature, then find the difference.',
      explain: 'At 80 °C the water holds 88 g of Salt X. At 20 °C it can hold only 22 g. The extra 88 − 22 = **66 g** crystallizes out.'
    },
    {
      type: 'mc',
      skill: 'Identify solutes, solvents, and read solubility curves',
      stem: 'Sterling silver is a uniform solid mixture of 92.5% silver and 7.5% copper. Which substance is the **solvent** in sterling silver?',
      choices: [
        'Copper, because it is the metal that gets mixed in',
        'Silver, because it makes up the larger share of the mixture',
        'Neither, because solid metals cannot form solutions',
        'Both equally, because the mixture is uniform'
      ],
      answer: 1,
      hint: 'In a solution, which part is usually present in the greater amount?',
      why: [
        'The metal mixed in at a small amount is the solute, not the solvent.',
        'Correct: the solvent is the component present in the greatest amount.',
        'Alloys such as sterling silver, brass and steel are solid solutions.',
        'Being uniform makes it a solution, but the two parts still have different roles.'
      ],
      explain: 'Sterling silver is an **alloy**, which is a solid solution. The **solvent** is the substance present in the larger amount, **silver** (92.5%). Copper (7.5%) is the solute.'
    },
    {
      type: 'dropdown',
      skill: 'Predict freezing and boiling point changes',
      stimulus: `**Practice data: salt water freezing points**

| Salt dissolved in 100 g of water | Freezing point (°C) |
|---:|---:|
| 0 g | 0 |
| 5 g | −3 |
| 10 g | −6 |`,
      stem: 'Dissolving more salt makes the freezing point [[0]]. At sea level, the 10 g solution would boil at a temperature [[1]] 100 °C.',
      blanks: [
        { options: ['lower', 'higher', 'unchanged'], answer: 0 },
        { options: ['lower than', 'the same as', 'higher than'], answer: 2 }
      ],
      hint: 'Dissolved particles widen the range where water stays liquid.',
      explain: 'The table shows the freezing point dropping from 0 °C to −6 °C as salt is added, so it becomes **lower**. Dissolved particles also make it harder for water to escape as vapor, so the solution boils **higher than** 100 °C.'
    },
    {
      type: 'mc',
      skill: 'Predict freezing and boiling point changes',
      stem: 'A cook measures a pot of heavily salted water boiling at about 101 °C instead of 100 °C. Which explanation is correct?',
      choices: [
        'Salt adds extra heat energy to the water.',
        'Salt lowers the boiling point of water.',
        'Dissolved salt particles make it harder for water molecules to escape as vapor.',
        'The salt must boil away before the water can boil.'
      ],
      answer: 2,
      hint: 'Think about what dissolved particles do near the surface of the liquid.',
      why: [
        'Salt does not supply energy; the burner does.',
        'The measurement shows a higher boiling point, not a lower one.',
        'Correct: dissolved particles interfere with evaporation, raising the boiling point.',
        'Salt boils at a far higher temperature; it stays dissolved while the water boils.'
      ],
      explain: 'Dissolved salt particles get in the way of water molecules escaping into the air. The water must be heated a little more before it boils. This **boiling-point elevation** is why the reading is about 101 °C.'
    },
    {
      type: 'mc',
      skill: 'Predict freezing and boiling point changes',
      stimulus: `**Practice data: coolant mixtures**

| Antifreeze in mixture (%) | Freezing point (°C) |
|---:|---:|
| 0 | 0 |
| 20 | −8 |
| 40 | −24 |
| 60 | −52 |`,
      stem: 'A driver expects winter temperatures as low as −20 °C. Based on the table, what is the **lowest** antifreeze percentage that will keep the coolant from freezing?',
      choices: ['20%', '40%', '60%', '0%'],
      answer: 1,
      hint: 'The mixture’s freezing point must be colder than −20 °C.',
      why: [
        'A 20% mixture freezes at −8 °C, which is warmer than −20 °C.',
        'Correct: 40% freezes at −24 °C, which is colder than −20 °C.',
        '60% would work, but it is not the lowest percentage that protects to −20 °C.',
        'Pure water freezes at 0 °C, far above −20 °C.'
      ],
      explain: 'The coolant must stay liquid at −20 °C, so its freezing point must be below −20 °C. The 20% mixture freezes at −8 °C (too warm). The **40%** mixture freezes at −24 °C, so it is the lowest listed percentage that works.'
    },
    {
      type: 'fill',
      skill: 'Interpret the pH scale and neutralization',
      stem: 'A technician slowly adds a base to an acidic waste solution. The pH rises from 3 to 7, and the products are a salt and water. What one-word name describes this type of reaction?',
      answer: ['neutralization', 'neutralisation', 'neutralizing'],
      hint: 'The solution ends at the middle of the pH scale.',
      explain: 'An acid reacting with a base to form a salt and water is **neutralization**. It moves the pH toward 7, which is neutral.'
    },
    {
      type: 'mc',
      skill: 'Interpret the pH scale and neutralization',
      stimulus: `**Practice data: measured pH of samples**

| Sample | pH |
|---|---:|
| Car battery acid | 0.8 |
| Orange juice | 3.5 |
| Rainwater | 5.6 |
| Seawater | 8.1 |
| Bleach | 12.5 |`,
      stem: 'Which statement is supported by the table?',
      choices: [
        'Rainwater is slightly basic.',
        'Bleach is the strongest base listed.',
        'Orange juice is more acidic than battery acid.',
        'Seawater is exactly neutral.'
      ],
      answer: 1,
      hint: 'Below 7 is acidic, 7 is neutral and above 7 is basic. The farther from 7, the stronger.',
      why: [
        'A pH of 5.6 is below 7, so rainwater is slightly acidic.',
        'Correct: 12.5 is the highest pH listed, so bleach is the strongest base.',
        'Battery acid has the lower pH (0.8), so it is far more acidic.',
        'Seawater’s pH of 8.1 is above 7, so it is slightly basic.'
      ],
      explain: 'Higher pH above 7 means a stronger base, so **bleach (12.5)** is the strongest base. Rainwater (5.6) is acidic, seawater (8.1) is slightly basic, and battery acid (0.8) is more acidic than orange juice (3.5).'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-energy
  // ---------------------------------------------------------------------------
  P('s-energy', [
    {
      type: 'fill',
      skill: 'Compare and calculate kinetic and potential energy',
      stem: 'A 1,500 kg car travels at 20 m/s. Using `KE = 0.5 × m × v²`, what is its kinetic energy in joules?',
      answer: [300000],
      unit: 'J',
      hint: 'Square the speed before you multiply.',
      explain: '`v² = 20² = 400`. `KE = 0.5 × 1,500 × 400 = 750 × 400 =` **300,000 J**.'
    },
    {
      type: 'mc',
      skill: 'Compare and calculate kinetic and potential energy',
      stimulus: `**Practice data: four carts**

| Cart | Mass (kg) | Speed (m/s) |
|---|---:|---:|
| A | 2 | 6 |
| B | 4 | 3 |
| C | 1 | 8 |
| D | 8 | 2 |`,
      stem: 'Using `KE = 0.5 × m × v²`, which cart has the **most** kinetic energy?',
      choices: ['Cart A', 'Cart B', 'Cart C', 'Cart D'],
      answer: 0,
      hint: 'Calculate KE for each cart. Speed is squared, so it counts more than mass.',
      why: [
        'Correct: 0.5 × 2 × 36 = 36 J, the largest value.',
        'Cart B has 0.5 × 4 × 9 = 18 J.',
        'Cart C is fastest but has only 0.5 × 1 × 64 = 32 J.',
        'Cart D is heaviest but has only 0.5 × 8 × 4 = 16 J.'
      ],
      explain: 'A: 0.5 × 2 × 6² = **36 J**. B: 0.5 × 4 × 3² = 18 J. C: 0.5 × 1 × 8² = 32 J. D: 0.5 × 8 × 2² = 16 J. Cart A has the most. The heaviest cart and the fastest cart do not win because KE depends on both mass and speed squared.'
    },
    {
      type: 'mc',
      skill: 'Compare and calculate kinetic and potential energy',
      stem: 'A skier at rest at the top of a frictionless slope has 24,000 J of gravitational potential energy relative to the bottom. Partway down, her potential energy has dropped to 9,000 J. How much kinetic energy does she have at that point?',
      choices: ['24,000 J', '0 J', '33,000 J', '15,000 J'],
      answer: 3,
      hint: 'Without friction, PE + KE stays the same total.',
      why: [
        '24,000 J is the total; some of it is still stored as PE.',
        'She is moving partway down, so her KE is not zero.',
        'Adding the two PE values double-counts energy.',
        'Correct: 24,000 − 9,000 = 15,000 J has changed into KE.'
      ],
      explain: 'Total mechanical energy = 24,000 J (all PE at the top). Partway down, PE = 9,000 J, so KE = 24,000 − 9,000 = **15,000 J**.'
    },
    {
      type: 'dropdown',
      skill: 'Compare and calculate kinetic and potential energy',
      stem: 'A diver steps off a high platform. As she falls toward the pool, her gravitational potential energy [[0]] and her kinetic energy [[1]].',
      blanks: [
        { options: ['increases', 'decreases', 'stays the same'], answer: 1 },
        { options: ['increases', 'decreases', 'stays the same'], answer: 0 }
      ],
      hint: 'What happens to her height and her speed during the fall?',
      explain: 'As she falls, her height drops, so her **PE decreases**. She speeds up, so her **KE increases**. Ignoring air resistance, the PE lost equals the KE gained.'
    },
    {
      type: 'drag',
      skill: 'Trace energy transformations and conservation',
      stem: 'Match each device to its main energy transformation.',
      items: ['Solar panel on a roof', 'Electric desk fan', 'Wind-up toy car', 'Gas stove burner'],
      targets: [
        { label: 'Light → electrical', answer: [0] },
        { label: 'Electrical → mechanical (motion)', answer: [1] },
        { label: 'Elastic potential → kinetic', answer: [2] },
        { label: 'Chemical → thermal', answer: [3] }
      ],
      hint: 'For each device, ask what goes in and what useful form comes out.',
      explain: 'A solar panel turns **light** into **electrical** energy. A fan uses **electrical** energy to spin blades. A wind-up toy releases energy stored in a tightened **spring** as **motion**. A gas burner releases **chemical** energy in fuel as **heat**.'
    },
    {
      type: 'mc',
      skill: 'Trace energy transformations and conservation',
      stimulus: `**Practice data: electric winch test**

| Energy measurement | Amount (J) |
|---|---:|
| Electrical energy supplied to the motor | 500 |
| Potential energy gained by the lifted load | 350 |`,
      stem: 'The motor received 500 J but gave the load only 350 J of potential energy. What best explains the missing 150 J?',
      choices: [
        'The 150 J was destroyed inside the motor.',
        'The 150 J was stored as extra electricity in the wires.',
        'The 150 J was converted mostly into thermal energy and sound from friction.',
        'The 150 J was turned into extra mass in the load.'
      ],
      answer: 2,
      hint: 'Energy cannot be created or destroyed. Where does energy usually go when a motor runs?',
      why: [
        'The Law of Conservation of Energy says energy is never destroyed.',
        'The wires carry energy to the motor; they do not keep the leftover amount.',
        'Correct: friction and electrical resistance turn part of the input into heat and sound.',
        'Lifting a load raises its potential energy, not its mass.'
      ],
      explain: 'Energy is conserved: 500 J in = 350 J useful PE + **150 J** of other forms. In a real motor, friction and resistance change that 150 J mostly into **thermal energy** (and some sound) that spreads into the surroundings.'
    },
    {
      type: 'mc',
      skill: 'Identify heat transfer methods and compare specific heat',
      stimulus: `**Practice data: specific heat capacity**

| Material | Specific heat (J/g·°C) |
|---|---:|
| Glass | 0.84 |
| Granite | 0.79 |
| Lead | 0.13 |
| Olive oil | 1.97 |`,
      stem: 'Equal 200 g samples of each material receive the same amount of heat. Which sample has the **smallest** temperature increase?',
      choices: ['Glass', 'Granite', 'Lead', 'Olive oil'],
      answer: 3,
      hint: 'A high specific heat means a material needs more energy for each degree of warming.',
      why: [
        'Glass (0.84) needs less energy per degree than olive oil, so it warms more.',
        'Granite (0.79) has a lower specific heat than olive oil, so it warms more.',
        'Lead has the lowest specific heat, so it has the largest temperature increase.',
        'Correct: olive oil has the highest specific heat (1.97), so it warms the least.'
      ],
      explain: 'With equal masses and equal heat, the material with the **highest specific heat** changes temperature the least. **Olive oil (1.97 J/g·°C)** is highest. Lead (0.13) would heat up the most.'
    },
    {
      type: 'multi',
      skill: 'Identify heat transfer methods and compare specific heat',
      stem: 'Which examples are mainly heat transfer by **convection**? Select all that apply.',
      choices: [
        'Burner-heated air rising to fill a hot-air balloon',
        'Warm ocean currents carrying heat toward the poles',
        'Your hand warming as you hold a hot mug',
        'Feeling warmth from a heat lamp across a room',
        'Soup circulating from the bottom of a pot to the top as it heats'
      ],
      answer: [0, 1, 4],
      hint: 'Convection needs a moving fluid (liquid or gas) that carries heat with it.',
      why: [
        'Correct: warm, less dense air rises and carries heat with it.',
        'Correct: moving water carries thermal energy from place to place.',
        'Direct contact between the mug and your hand is conduction.',
        'Heat traveling as electromagnetic waves across the room is radiation.',
        'Correct: warm soup rises and cooler soup sinks in a circulating current.'
      ],
      explain: '**Convection** moves heat when a warmed fluid flows from one place to another. Rising air in a balloon, ocean currents and circulating soup are convection. Holding a mug is **conduction** (direct touch), and a heat lamp warms by **radiation**.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-waves
  // ---------------------------------------------------------------------------
  P('s-waves', [
    {
      type: 'fill',
      skill: 'Identify wave parts, types, and frequency-period relationships',
      stem: 'Ocean waves lift a buoy at a frequency of 0.2 Hz. Using `T = 1 ÷ f`, what is the period of each wave in seconds?',
      answer: [5],
      unit: 's',
      hint: 'Divide 1 by the frequency.',
      explain: '`T = 1 ÷ 0.2 =` **5 seconds**. A low frequency means a long time between waves.'
    },
    {
      type: 'mc',
      skill: 'Identify wave parts, types, and frequency-period relationships',
      stem: 'A sound wave travels through air at 340 m/s with a frequency of 680 Hz. Using `speed = wavelength × frequency`, what is its wavelength?',
      choices: ['0.5 m', '2 m', '231,200 m', '340 m'],
      answer: 0,
      hint: 'Rearrange the formula: wavelength = speed ÷ frequency.',
      why: [
        'Correct: 340 ÷ 680 = 0.5 m.',
        '2 comes from dividing frequency by speed, which flips the formula.',
        'Multiplying speed by frequency does not give wavelength.',
        '340 m is the distance the sound travels in one second, not one wavelength.'
      ],
      explain: 'Wavelength = speed ÷ frequency = 340 m/s ÷ 680 Hz = **0.5 m**. Check: 0.5 m × 680 Hz = 340 m/s.'
    },
    {
      type: 'mc',
      skill: 'Identify wave parts, types, and frequency-period relationships',
      stimulus: `**Practice data: two water waves in a tank**

| Measurement | Wave P | Wave Q |
|---|---:|---:|
| Height of crest above rest level | 5 cm | 2 cm |
| Distance from crest to next crest | 20 cm | 40 cm |
| Waves passing a marker each second | 3 | 3 |`,
      stem: 'Which statement is supported by the data?',
      choices: [
        'Wave Q has a higher frequency because its wavelength is longer.',
        'Wave P has an amplitude of 10 cm.',
        'Wave P has the larger amplitude, and both waves have a period of 1/3 second.',
        'Wave Q carries more energy because its wavelength is longer.'
      ],
      answer: 2,
      hint: 'Amplitude is measured from the rest level. Frequency is waves per second.',
      why: [
        'Both waves have the same frequency: 3 waves pass each second.',
        'Amplitude is measured from rest to crest (5 cm), not trough to crest.',
        'Correct: 5 cm > 2 cm, and T = 1 ÷ 3 Hz = 1/3 s for both.',
        'For these waves, the one with the larger amplitude (P) carries more energy.'
      ],
      explain: 'Amplitude is the rest-to-crest height, so P (**5 cm**) is larger than Q (2 cm). Both have f = 3 Hz, so both have a period of T = 1 ÷ 3 = **1/3 s**. A longer wavelength alone does not give a wave more energy.'
    },
    {
      type: 'dropdown',
      skill: 'Identify wave parts, types, and frequency-period relationships',
      stem: 'Sound is a [[0]] wave, which means it [[1]] a medium such as air or water to travel.',
      blanks: [
        { options: ['transverse electromagnetic', 'longitudinal mechanical'], answer: 1 },
        { options: ['requires', 'does not require'], answer: 0 }
      ],
      hint: 'Can sound cross the vacuum of space?',
      explain: 'Sound is a **longitudinal mechanical** wave: particles vibrate back and forth along the direction the wave travels. Mechanical waves **require** a medium, so sound cannot travel through a vacuum.'
    },
    {
      type: 'mc',
      skill: 'Compare waves across the electromagnetic spectrum',
      stimulus: `**Approximate wavelength ranges**

| Type of EM wave | Typical wavelength |
|---|---|
| Radio | about 1 m to many kilometers |
| Microwave | about 1 mm to 30 cm |
| Visible light | about 400 to 700 nanometers (nm) |
| X-ray | about 0.01 to 10 nm |`,
      stem: 'A laser emits light with a wavelength of 500 nm. What type of EM wave is this, and how does its frequency compare with a microwave’s?',
      choices: [
        'X-ray, with a lower frequency than microwaves',
        'Visible light, with a higher frequency than microwaves',
        'Visible light, with a lower frequency than microwaves',
        'Radio, with the same frequency as microwaves'
      ],
      answer: 1,
      hint: 'Find the range that contains 500 nm. Then remember: shorter wavelength means higher frequency.',
      why: [
        '500 nm is too long to be an X-ray, and X-rays have higher frequencies than microwaves.',
        'Correct: 500 nm is in the visible range and is much shorter than a microwave.',
        'Shorter wavelength means higher frequency, not lower.',
        'Radio wavelengths are at least about 1 m, far longer than 500 nm.'
      ],
      explain: '500 nm falls between 400 and 700 nm, so it is **visible light**. Its wavelength is far shorter than a microwave’s (1 mm or more), and all EM waves travel at the same speed in a vacuum. So it has a **higher frequency**.'
    },
    {
      type: 'multi',
      skill: 'Compare waves across the electromagnetic spectrum',
      stem: 'Which types of electromagnetic waves carry enough energy to be **ionizing**? Select all that apply.',
      choices: ['Gamma rays', 'Radio waves', 'X-rays', 'Infrared', 'Visible light'],
      answer: [0, 2],
      hint: 'Ionizing waves are at the short-wavelength, high-frequency end of the spectrum.',
      why: [
        'Correct: gamma rays have the highest frequency and energy.',
        'Radio waves have the lowest energy and are non-ionizing.',
        'Correct: X-rays can knock electrons off atoms, which is why lead shields are used.',
        'Infrared has lower energy than visible light and is non-ionizing.',
        'Visible light does not have enough energy to ionize atoms.'
      ],
      explain: 'Only high-frequency EM waves such as **gamma rays** and **X-rays** carry enough energy to knock electrons off atoms. Radio, infrared and visible light are lower-energy, non-ionizing waves.'
    },
    {
      type: 'mc',
      skill: 'Distinguish reflection and refraction',
      stem: 'A research ship sends a sonar pulse straight down. The pulse reflects off the seafloor, and the echo returns to the ship 2.0 seconds after it was sent. Sound travels about 1,500 m/s in seawater. How deep is the water?',
      choices: ['750 m', '1,500 m', '3,000 m', '6,000 m'],
      answer: 1,
      hint: 'In 2.0 seconds, the sound traveled down to the seafloor and back up.',
      why: [
        '750 m halves the distance twice; the round trip is 3,000 m.',
        'Correct: 1,500 m/s × 2.0 s = 3,000 m round trip, so the depth is 1,500 m.',
        '3,000 m is the full round trip, down and back.',
        '6,000 m doubles the round trip instead of halving it.'
      ],
      explain: 'Distance traveled = speed × time = 1,500 m/s × 2.0 s = 3,000 m. Because the pulse **reflected** and came back, that is a round trip. Depth = 3,000 ÷ 2 = **1,500 m**.'
    },
    {
      type: 'mc',
      skill: 'Distinguish reflection and refraction',
      stimulus: `**Student lab notes**

A narrow light beam is aimed at a glass block at an angle. A faint beam bounces off the front surface. Most of the light goes into the glass, where the beam changes direction right at the surface. It changes direction again as it leaves the far side of the block.`,
      stem: 'Which wave behavior explains why the beam changes direction as it **enters** the glass?',
      choices: [
        'Reflection, because the light bounces back off the glass',
        'Refraction, because the glass absorbs some colors of light',
        'Reflection, because any change in a beam’s direction is reflection',
        'Refraction, because the light’s speed changes as it enters a new medium'
      ],
      answer: 3,
      hint: 'The beam that changes direction keeps moving forward into the glass.',
      why: [
        'Reflection describes only the faint beam that bounced off the front surface.',
        'Absorption does not explain why a beam bends at a boundary.',
        'Both behaviors change direction; reflection sends the wave back, while refraction bends it into the new medium.',
        'Correct: light slows down in glass, and the change in speed bends the beam.'
      ],
      explain: 'The beam that enters the glass bends because light travels **slower** in glass than in air. Bending caused by a change in speed at a boundary is **refraction**. The faint beam that bounced off the front surface is reflection.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-motion
  // ---------------------------------------------------------------------------
  const rideTable = `**Practice data: a cyclist’s training ride**

| Time (min) | 0 | 10 | 20 | 30 | 40 |
|---|---:|---:|---:|---:|---:|
| Distance from start (km) | 0 | 3 | 6 | 6 | 10 |`;

  P('s-motion', [
    {
      type: 'mc',
      skill: 'Calculate speed and interpret distance-time graphs',
      stimulus: rideTable,
      stem: 'During which 10-minute interval was the cyclist moving **fastest**?',
      choices: ['0–10 min', '10–20 min', '20–30 min', '30–40 min'],
      answer: 3,
      hint: 'Find the distance covered in each 10-minute interval.',
      why: [
        'The cyclist covered 3 km in this interval.',
        'The cyclist covered 3 km in this interval as well.',
        'Distance did not change (6 km to 6 km), so the cyclist was stopped.',
        'Correct: the cyclist covered 10 − 6 = 4 km, the most distance in 10 minutes.'
      ],
      explain: 'Distance covered: 0–10 min = 3 km; 10–20 min = 3 km; 20–30 min = 0 km (stopped); **30–40 min = 4 km**. The most distance in equal time means the fastest speed. On a graph, this section would be the steepest.'
    },
    {
      type: 'fill',
      skill: 'Calculate speed and interpret distance-time graphs',
      stimulus: rideTable,
      stem: 'What was the cyclist’s average speed for the whole 40-minute ride, in kilometers per **hour**?',
      answer: [15],
      unit: 'km/h',
      hint: '40 minutes is 2/3 of an hour. Average speed = total distance ÷ total time, including the stop.',
      explain: 'Total distance = 10 km. Total time = 40 min = 40 ÷ 60 = 2/3 h. Average speed = 10 ÷ (2/3) = **15 km/h**. (Equivalently, 10 km ÷ 40 min = 0.25 km/min, and 0.25 × 60 = 15 km/h.)'
    },
    {
      type: 'mc',
      skill: 'Calculate speed and interpret distance-time graphs',
      stem: 'Two buses each travel at a steady 60 km/h on a straight highway. One heads north and the other heads south. Which statement is correct?',
      choices: [
        'They have the same speed but different velocities.',
        'They have the same speed and the same velocity.',
        'They have different speeds but the same velocity.',
        'Both buses are accelerating because they move in opposite directions.'
      ],
      answer: 0,
      hint: 'Velocity includes direction; speed does not.',
      why: [
        'Correct: same 60 km/h, but velocity also includes direction, and the directions differ.',
        'Velocity includes direction, so opposite directions mean different velocities.',
        'Both buses travel 60 km/h, so their speeds are equal.',
        'Each bus keeps a steady speed in a straight line, so neither is accelerating.'
      ],
      explain: '**Speed** is how fast; **velocity** is speed plus direction. Both buses go 60 km/h (same speed), but one goes north and one goes south (different velocities). Neither changes speed or direction, so neither accelerates.'
    },
    {
      type: 'fill',
      skill: 'Apply net force and the three laws of motion',
      stem: 'A worker pulls a 25 kg crate to the right with a force of 120 N. Friction pushes left on the crate with 45 N. Using `F = m × a`, what is the crate’s acceleration in m/s²?',
      answer: [3],
      unit: 'm/s²',
      hint: 'Find the net force first. Opposite forces subtract.',
      explain: 'Net force = 120 N − 45 N = 75 N to the right. `a = F ÷ m = 75 ÷ 25 =` **3 m/s²**.'
    },
    {
      type: 'mc',
      skill: 'Apply net force and the three laws of motion',
      stem: 'During launch, a rocket’s engines push hot exhaust gases downward. Which statement best explains why the rocket moves upward?',
      choices: [
        'The exhaust pushes against the ground, and the ground lifts the rocket.',
        'The rocket has no inertia once its engines start.',
        'The exhaust gases push back on the rocket with an equal force in the opposite direction.',
        'The downward force on the gases is larger than any force on the rocket.'
      ],
      answer: 2,
      hint: 'Which law describes forces that come in pairs?',
      why: [
        'Rockets also work in space, where there is no ground to push against.',
        'Every object with mass has inertia at all times.',
        'Correct: by Newton’s third law, the gases push the rocket up as hard as the rocket pushes them down.',
        'Action and reaction forces are always equal in size.'
      ],
      explain: 'By **Newton’s third law**, when the rocket pushes the exhaust gases down, the gases push the rocket **up with an equal force**. That upward push acts on the rocket and lifts it.'
    },
    {
      type: 'dropdown',
      skill: 'Apply net force and the three laws of motion',
      stem: 'A loaded delivery truck needs a larger net force than an empty truck to reach the same acceleration. This is described by Newton’s [[0]] law. If the same net force acts on a truck with twice the mass, its acceleration [[1]].',
      blanks: [
        { options: ['first', 'second', 'third'], answer: 1 },
        { options: ['doubles', 'does not change', 'is cut in half'], answer: 2 }
      ],
      hint: 'Rearrange F = m × a to a = F ÷ m.',
      explain: 'Newton’s **second** law (`F = m × a`) relates force, mass and acceleration. With the same force, `a = F ÷ m`, so doubling the mass makes the acceleration **half** as large.'
    },
    {
      type: 'mc',
      skill: 'Calculate momentum and apply universal gravity',
      stimulus: `**Practice data: four moving objects**

| Object | Mass (kg) | Speed (m/s) |
|---|---:|---:|
| Kicked soccer ball | 0.4 | 25 |
| Rolling bowling ball | 6 | 4 |
| Shopping cart | 20 | 1.5 |
| Person walking | 70 | 0.5 |`,
      stem: 'Using `p = m × v`, which object has the **least** momentum?',
      choices: ['Kicked soccer ball', 'Rolling bowling ball', 'Shopping cart', 'Person walking'],
      answer: 0,
      hint: 'Multiply mass by speed for each object.',
      why: [
        'Correct: 0.4 × 25 = 10 kg·m/s, the smallest value, even though it is the fastest.',
        'The bowling ball has 6 × 4 = 24 kg·m/s.',
        'The shopping cart has 20 × 1.5 = 30 kg·m/s.',
        'The walker is slowest but has 70 × 0.5 = 35 kg·m/s, the most.'
      ],
      explain: 'Momentum = mass × speed: soccer ball **10**, bowling ball 24, cart 30, walker 35 kg·m/s. The soccer ball is fastest but has so little mass that its momentum is the smallest.'
    },
    {
      type: 'multi',
      skill: 'Calculate momentum and apply universal gravity',
      stem: 'Which statements about gravity are correct? Select all that apply.',
      choices: [
        'The gravitational force between two objects gets weaker as the distance between them increases.',
        'In a vacuum, a hammer and a coin dropped together from the same height land at the same time.',
        'Doubling the distance between two objects cuts the gravitational force in half.',
        'At the same distance, increasing the mass of either object increases the gravitational force between them.',
        'Gravity acts only on objects that are touching Earth’s surface.'
      ],
      answer: [0, 1, 3],
      hint: 'Gravity follows 1 ÷ r², and every pair of masses attracts each other.',
      why: [
        'Correct: gravity weakens rapidly as distance grows.',
        'Correct: without air resistance, all objects fall with the same acceleration.',
        'Doubling distance reduces gravity to 1 ÷ 2² = 1/4, not 1/2.',
        'Correct: larger masses produce a stronger attraction.',
        'Gravity acts across distances, such as between Earth and the Moon.'
      ],
      explain: 'Gravity **weakens with distance** as 1 ÷ r², so doubling distance gives **one-fourth** the force, not half. **Larger masses** attract more strongly. In a **vacuum**, all objects fall at the same rate. Gravity also acts across space, not just at Earth’s surface.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-work
  // ---------------------------------------------------------------------------
  P('s-work', [
    {
      type: 'fill',
      skill: 'Calculate physics work and power',
      stem: 'A stock clerk lifts a 120 N box straight up 1.5 m onto a shelf. Using `W = F × d`, how much work does the clerk do on the box in joules?',
      answer: [180],
      unit: 'J',
      hint: 'The force and the distance moved are in the same direction (upward).',
      explain: '`W = F × d = 120 N × 1.5 m =` **180 J**.'
    },
    {
      type: 'fill',
      skill: 'Calculate physics work and power',
      stem: 'An elevator motor lifts a 6,000 N elevator car 12 m in 18 seconds. What is the motor’s power output in watts? (`W = F × d` and `P = W ÷ t`)',
      answer: [4000],
      unit: 'W',
      hint: 'Find the work first, then divide by the time.',
      explain: 'Work = 6,000 N × 12 m = 72,000 J. Power = 72,000 J ÷ 18 s = **4,000 W**.'
    },
    {
      type: 'mc',
      skill: 'Calculate physics work and power',
      stimulus: `**Practice data: stair-climb test (each staircase rises 4 m)**

| Student | Weight (N) | Time to climb (s) |
|---|---:|---:|
| Ana | 500 | 8 |
| Ben | 600 | 12 |
| Cy | 450 | 6 |`,
      stem: 'Which student developed the **greatest power** during the climb?',
      choices: [
        'Ben, because he did the most work',
        'Cy, with about 300 W',
        'Ana, with about 250 W',
        'All three, because they climbed the same height'
      ],
      answer: 1,
      hint: 'Find each student’s work (weight × height), then divide by time.',
      why: [
        'Ben did the most work (2,400 J), but he took longest, so his power is 200 W.',
        'Correct: 450 × 4 = 1,800 J, and 1,800 ÷ 6 = 300 W.',
        'Ana’s power is 2,000 ÷ 8 = 250 W, which is less than Cy’s.',
        'Power depends on weight and time too, and both differ among the students.'
      ],
      explain: 'Work = weight × 4 m: Ana 2,000 J, Ben 2,400 J, Cy 1,800 J. Power = work ÷ time: Ana 250 W, Ben 200 W, **Cy 300 W**. Cy did the least work but did it fastest, so he had the greatest power.'
    },
    {
      type: 'mc',
      skill: 'Calculate physics work and power',
      stem: 'In the physics sense, in which situation is work done on the object named?',
      choices: [
        'A driver pushes hard on a stuck car, but the car does not move.',
        'A waiter carries a tray across a room at a steady height (work by the upward holding force on the tray).',
        'A shopper lifts a bag of groceries from the floor to a counter.',
        'A hiker holds an umbrella still over her head during a storm.'
      ],
      answer: 2,
      hint: 'Work requires a force and movement in the direction of that force.',
      why: [
        'The car does not move, so d = 0 and no work is done on it.',
        'The holding force is upward, but the tray moves sideways, so that force does no work.',
        'Correct: the lifting force is upward, and the bag moves upward.',
        'The umbrella does not move, so no work is done on it.'
      ],
      explain: 'Work is done only when a force moves an object **in the direction of the force**. Lifting groceries applies an upward force through an upward distance, so **work is done**. In the other cases, the object either does not move or moves at right angles to the force.'
    },
    {
      type: 'dropdown',
      skill: 'Explain how simple machines trade force for distance',
      stem: 'An ideal pulley system lets a worker lift a 540 N load by pulling with only 90 N. The mechanical advantage is [[0]], and to raise the load 1 m, the worker must pull [[1]] of rope.',
      blanks: [
        { options: ['5', '6', '450'], answer: 1 },
        { options: ['1/6 m', '1 m', '6 m'], answer: 2 }
      ],
      hint: 'MA = output force ÷ input force. Ideal work in equals work out.',
      explain: 'MA = 540 N ÷ 90 N = **6**. Work out = 540 N × 1 m = 540 J, so the pull distance = 540 J ÷ 90 N = **6 m**. The machine trades a smaller force for a longer distance.'
    },
    {
      type: 'mc',
      skill: 'Explain how simple machines trade force for distance',
      stimulus: `**Practice data: ideal ramps**

Each ramp is used to raise a 900 N barrel to a loading platform 1.2 m high. Ignore friction.

| Ramp | Length (m) |
|---|---:|
| A | 2 |
| B | 3 |
| C | 4 |
| D | 6 |`,
      stem: 'What push force is needed along **Ramp C**?',
      choices: ['270 N', '3,600 N', '225 N', '900 N'],
      answer: 0,
      hint: 'Find the work to lift the barrel straight up. The ramp needs the same work spread over its length.',
      why: [
        'Correct: 900 × 1.2 = 1,080 J, and 1,080 ÷ 4 = 270 N.',
        '900 × 4 multiplies by the ramp length instead of dividing the work by it.',
        '900 ÷ 4 skips the 1.2 m height; the work is 1,080 J, not 900 J.',
        '900 N is the force to lift the barrel straight up without a ramp.'
      ],
      explain: 'Work to lift the barrel = 900 N × 1.2 m = 1,080 J. An ideal ramp needs the same work: force × 4 m = 1,080 J, so force = **270 N**. Longer ramps (like D) need even less force but a longer push.'
    },
    {
      type: 'multi',
      skill: 'Explain how simple machines trade force for distance',
      stem: 'Which statements are true of an **ideal** (frictionless) simple machine? Select all that apply.',
      choices: [
        'It can reduce the force needed to move a load.',
        'It can produce more work output than the work put in.',
        'It can change the direction of a force.',
        'If it reduces the force needed, the force must act over a longer distance.',
        'Adding friction would make the machine need less input work.'
      ],
      answer: [0, 2, 3],
      hint: 'Machines trade force and distance, but ideal work in always equals work out.',
      why: [
        'Correct: a ramp, lever or pulley can lower the effort force.',
        'No machine creates energy; ideal work out equals work in.',
        'Correct: a single fixed pulley lets you pull down to lift up.',
        'Correct: with work unchanged, a smaller force needs a longer distance.',
        'Friction makes a real machine need more input work, not less.'
      ],
      explain: 'Simple machines can **reduce force** or **change its direction**, but they never increase total work. Because ideal work in = work out, a smaller force must act over a **longer distance**. Friction only adds to the input work needed.'
    },
    {
      type: 'fill',
      skill: 'Explain how simple machines trade force for distance',
      stem: 'A lever has an effort arm of 2.4 m and a resistance arm of 0.6 m. Ignoring friction, how many newtons of effort are needed to lift an 800 N load?',
      answer: [200],
      unit: 'N',
      hint: 'Find the ideal mechanical advantage (effort arm ÷ resistance arm), then divide the load by it.',
      explain: 'Ideal MA = 2.4 m ÷ 0.6 m = 4. Effort = 800 N ÷ 4 = **200 N**.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-electricity
  // ---------------------------------------------------------------------------
  P('s-electricity', [
    {
      type: 'fill',
      skill: 'Analyze electric charges, circuits, and AC vs. DC',
      stem: 'A 9 V battery drives a current of 0.03 A through a circuit. Using Ohm’s Law (`V = I × R`), what is the circuit’s resistance in ohms?',
      answer: [300],
      unit: 'Ω',
      hint: 'Rearrange to R = V ÷ I.',
      explain: '`R = V ÷ I = 9 V ÷ 0.03 A =` **300 Ω**.'
    },
    {
      type: 'mc',
      skill: 'Analyze electric charges, circuits, and AC vs. DC',
      stimulus: `**Practice data: Ohm’s Law trials**

| Trial | Voltage (V) | Resistance (Ω) | Current (A) |
|---|---:|---:|---:|
| 1 | 6 | 3 | 2 |
| 2 | 6 | 6 | 1 |
| 3 | 12 | 6 | 2 |
| 4 | 12 | ? | 0.5 |`,
      stem: 'Using `V = I × R`, what resistance belongs in Trial 4?',
      choices: ['6 Ω', '24 Ω', '0.04 Ω', '12.5 Ω'],
      answer: 1,
      hint: 'Divide the voltage by the current.',
      why: [
        '6 Ω would give 12 ÷ 6 = 2 A, as in Trial 3, not 0.5 A.',
        'Correct: R = 12 V ÷ 0.5 A = 24 Ω.',
        '0.04 comes from dividing current by voltage, which flips the formula.',
        '12.5 adds voltage and current instead of dividing.'
      ],
      explain: '`R = V ÷ I = 12 ÷ 0.5 =` **24 Ω**. Check: 0.5 A × 24 Ω = 12 V. Higher resistance at the same voltage gives a smaller current, as the table shows.'
    },
    {
      type: 'mc',
      skill: 'Analyze electric charges, circuits, and AC vs. DC',
      stem: 'Three lamps are wired in **parallel** to a 120 V household circuit. One lamp is switched off. What happens to the other two lamps?',
      choices: [
        'Both go dark because the circuit is now open.',
        'They stay lit, and each still has the full 120 V across it.',
        'They stay lit, but each now gets 60 V.',
        'They glow brighter because each now gets 180 V.'
      ],
      answer: 1,
      hint: 'In a parallel circuit, each lamp has its own path back to the source.',
      why: [
        'Only a series circuit goes dark when one part opens; parallel branches have separate paths.',
        'Correct: each parallel branch is connected directly across the full source voltage.',
        'Voltage splits among parts in series, not among parallel branches.',
        'The source voltage stays 120 V; switching off a branch cannot increase it.'
      ],
      explain: 'In a **parallel** circuit, each branch connects directly to the source. Switching off one lamp opens only its own branch. The other lamps **stay lit** with the full **120 V** across each.'
    },
    {
      type: 'multi',
      skill: 'Analyze electric charges, circuits, and AC vs. DC',
      stem: 'An electrician needs materials that block the flow of electric current. Which materials are good **insulators**? Select all that apply.',
      choices: ['Copper', 'Rubber', 'Aluminum', 'Dry glass', 'Plastic'],
      answer: [1, 3, 4],
      hint: 'Metals let electrons move freely. Which materials do not?',
      why: [
        'Copper is a metal and an excellent conductor, which is why wires use it.',
        'Correct: rubber blocks electron flow and is used on tool handles and gloves.',
        'Aluminum is a metal conductor used in power lines.',
        'Correct: dry glass blocks current, which is why it is used in some insulators on power poles.',
        'Correct: plastic coatings on wires block current to prevent shocks.'
      ],
      explain: '**Insulators** such as rubber, dry glass and plastic block the flow of electrons. Metals such as copper and aluminum are **conductors** that let current flow freely.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze electric charges, circuits, and AC vs. DC',
      stem: 'A phone charger plugs into a wall outlet, which supplies [[0]]. The charger converts it to [[1]], which flows in one direction to charge the phone’s battery.',
      blanks: [
        { options: ['AC (alternating current)', 'DC (direct current)'], answer: 0 },
        { options: ['AC (alternating current)', 'DC (direct current)'], answer: 1 }
      ],
      hint: 'Which type of current reverses direction, and which type do batteries use?',
      explain: 'Wall outlets supply **AC**, which reverses direction many times each second. Batteries store and deliver one-way **DC**, so the charger converts AC to DC.'
    },
    {
      type: 'mc',
      skill: 'Analyze electric charges, circuits, and AC vs. DC',
      stimulus: `**Practice data: one kitchen circuit (120 V, protected by a 20 A circuit breaker)**

| Appliance (wired in parallel) | Current drawn (A) |
|---|---:|
| Toaster | 10 |
| Microwave oven | 12 |
| Phone charger | 0.5 |`,
      stem: 'What will most likely happen if the toaster and the microwave oven run at the same time on this circuit?',
      choices: [
        'Nothing, because each appliance draws less than 20 A on its own.',
        'The appliances will run at half power to share the current.',
        'The breaker will trip open because the total current reaches 22 A.',
        'The breaker will close more tightly to allow extra current.'
      ],
      answer: 2,
      hint: 'In a parallel circuit, the branch currents add up in the main supply wire.',
      why: [
        'The breaker responds to the total current in the main wire, not to each appliance separately.',
        'Parallel appliances each get full voltage; they do not automatically share a fixed current.',
        'Correct: 10 A + 12 A = 22 A, which is over the 20 A limit, so the breaker opens the circuit.',
        'A breaker protects wires by opening the circuit, never by allowing extra current.'
      ],
      explain: 'Parallel branch currents add in the main wire: 10 A + 12 A = **22 A**. That exceeds the **20 A** breaker rating, so the breaker trips **open** and stops the current before the wires overheat.'
    },
    {
      type: 'mc',
      skill: 'Explain electromagnets, motors, and generators',
      stimulus: `**Practice data: electromagnet test**

An iron bolt is wrapped with insulated wire connected to an adjustable power supply.

| Trial | Turns of wire | Current (A) | Paper clips lifted |
|---|---:|---:|---:|
| 1 | 10 | 1 | 4 |
| 2 | 20 | 1 | 8 |
| 3 | 10 | 2 | 8 |
| 4 | 20 | 2 | 15 |`,
      stem: 'Which conclusion is best supported by the data?',
      choices: [
        'Only the number of turns affects the magnet’s strength.',
        'Increasing the current makes the electromagnet weaker.',
        'Increasing either the number of turns or the current makes the electromagnet stronger.',
        'The electromagnet works the same without any current.'
      ],
      answer: 2,
      hint: 'Compare Trial 1 with Trial 2 (turns changed), then Trial 1 with Trial 3 (current changed).',
      why: [
        'Trial 3 shows that increasing current alone also doubled the clips lifted.',
        'Raising current from 1 A to 2 A increased the clips from 4 to 8.',
        'Correct: each change on its own doubled the clips, and both together lifted the most.',
        'No trial tested zero current, and an electromagnet needs current to produce its field.'
      ],
      explain: 'From Trial 1 to Trial 2, **more turns** raised the count from 4 to 8 clips. From Trial 1 to Trial 3, **more current** also raised it from 4 to 8. Trial 4, with both increased, lifted the most (15). Both factors strengthen the electromagnet.'
    },
    {
      type: 'mc',
      skill: 'Explain electromagnets, motors, and generators',
      stem: 'An electric toothbrush charges while sitting on its base, with no metal contacts touching. A coil in the base carries alternating current, and a coil inside the handle picks up current that charges the battery. Which principle makes this possible?',
      choices: [
        'Static electricity jumping from the base to the handle',
        'Ohm’s Law lowering the resistance of the plastic case',
        'Like magnetic poles attracting the two coils together',
        'Electromagnetic induction, in which a changing magnetic field produces current'
      ],
      answer: 3,
      hint: 'Alternating current makes the base coil’s magnetic field keep changing.',
      why: [
        'Static charge builds up and discharges; it does not supply a steady charging current.',
        'Ohm’s Law relates voltage, current and resistance; it does not explain how current crosses the gap.',
        'Like poles repel, and attraction alone does not produce a current.',
        'Correct: the base coil’s changing field induces a current in the handle coil.'
      ],
      explain: 'Current in the base coil creates a magnetic field. Because the current is AC, the field keeps **changing**. A changing magnetic field produces a current in a nearby coil. This is **electromagnetic induction**, the same principle generators use.'
    }
  ]);
})();
