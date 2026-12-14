/* Extra practice · Science Unit 2. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u2-life.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  // ---------------------------------------------------------------------------
  // s-cells
  // ---------------------------------------------------------------------------
  P('s-cells', [
    {
      type: 'mc',
      skill: 'Identify cell types and organelles',
      stimulus: `**Practice Microscope Notes: Sample Q (invented data)**

| Structure | Observed? |
|---|---|
| Rigid cell wall | Yes |
| Cell membrane | Yes |
| DNA | Yes: one loop lying loose in the cytoplasm, with no membrane around it |
| Ribosomes | Yes |
| Mitochondria | No |
| Chloroplasts | No |

Cell length: about 2 micrometers (far smaller than a typical plant or animal cell).`,
      stem: 'Which classification of Sample Q is best supported by the notes?',
      choices: [
        'A plant cell, because it has a rigid cell wall',
        'A prokaryotic cell, because its DNA is not inside a nucleus',
        'An animal cell, because it has no chloroplasts',
        'A eukaryotic cell, because it contains ribosomes'
      ],
      answer: 1,
      hint: 'Which observation separates the two main cell types?',
      why: [
        'Bacteria and fungi have cell walls too. A plant cell would also have a nucleus and mitochondria.',
        'Correct: DNA floating freely with no nucleus or other membrane-bound organelles marks a prokaryote such as a bacterium.',
        'Animal cells have no cell wall and keep their DNA inside a nucleus.',
        'Ribosomes are found in every type of cell, so they cannot show that a cell is eukaryotic.'
      ],
      explain: 'The key clue is the DNA. In Sample Q it lies loose in the cytoplasm with **no nucleus**, and the cell has no membrane-bound organelles such as mitochondria. That makes it a **prokaryotic** cell, most likely a bacterium. A cell wall and ribosomes appear in several kinds of cells, so they do not decide the question.'
    },
    {
      type: 'multi',
      skill: 'Identify cell types and organelles',
      stimulus: `**Practice Pond Survey: Organism R (invented data)**

| Structure | Present? |
|---|---|
| Nucleus | Yes |
| Mitochondria | Yes |
| Chloroplasts | Yes, many |
| Cell wall | Yes |
| Large central vacuole | Yes |`,
      stem: 'Which statements about Organism R are supported by the survey? Select all that apply.',
      choices: [
        'It is a eukaryote.',
        'It cannot release energy from sugar, because chloroplasts replace mitochondria.',
        'It is a prokaryote, because it has a cell wall.',
        'It can capture light energy to make sugar.',
        'Its DNA lies loose in the cytoplasm.'
      ],
      answer: [0, 3],
      hint: 'Check each statement against one row of the table.',
      why: [
        'Correct: a nucleus and other membrane-bound organelles mean the cell is eukaryotic.',
        'The table lists mitochondria, and they release ATP from sugar. Chloroplasts make sugar but do not replace mitochondria.',
        'A cell wall does not make a cell prokaryotic. Plant cells have walls and nuclei.',
        'Correct: chloroplasts capture light energy for photosynthesis.',
        'The cell has a nucleus, so its DNA is stored inside the nucleus.'
      ],
      explain: 'Organism R has a **nucleus**, so it is a **eukaryote** and its DNA is inside that nucleus. Its **chloroplasts** let it make sugar from light, and its **mitochondria** release ATP from that sugar. A cell wall, chloroplasts and a large vacuole suggest a plant or alga.'
    },
    {
      type: 'mc',
      skill: 'Identify cell types and organelles',
      stimulus: 'Cells in the human pancreas make and release large amounts of digestive enzymes into the small intestine. Digestive enzymes are proteins.',
      stem: 'Which cell structure would you expect these pancreas cells to have in unusually large numbers?',
      choices: [
        'Chloroplasts, which capture light energy',
        'A cell wall, which gives rigid support',
        'A large central vacuole, which stores water',
        'Ribosomes, which build proteins'
      ],
      answer: 3,
      hint: 'The cells are making a large amount of one type of molecule. Which structure makes that molecule?',
      why: [
        'Human cells have no chloroplasts, and making enzymes does not need light.',
        'Animal cells, including pancreas cells, have no cell wall.',
        'A large central vacuole is a plant cell feature, and it stores materials rather than making proteins.',
        'Correct: enzymes are proteins, and ribosomes are the structures that build proteins.'
      ],
      explain: 'Digestive enzymes are **proteins**, and **ribosomes** build proteins. A cell that makes and exports large amounts of protein needs many ribosomes. The other choices are plant cell structures or have different jobs.'
    },
    {
      type: 'dropdown',
      skill: 'Predict passive and active transport',
      stimulus: 'An ocean seaweed has cells about as salty as seawater, roughly 3.5% dissolved salts. A student moves a piece of the seaweed from ocean water into a tank of fresh water, which has almost no dissolved salt.',
      stem: 'In the fresh water, water moves [[0]] the seaweed cells by [[1]], so the cells [[2]].',
      blanks: [
        { options: ['into', 'out of', 'neither into nor out of'], answer: 0 },
        { options: ['active transport', 'osmosis', 'cell division'], answer: 1 },
        { options: ['swell and press against their cell walls', 'shrink away from their cell walls', 'stay exactly the same size'], answer: 0 }
      ],
      hint: 'Which side of the membrane has the higher solute concentration now?',
      explain: 'The cells (about 3.5% salt) now have a **higher solute concentration** than the fresh water around them. In **osmosis**, water moves toward the higher solute concentration, so water moves **into** the cells. The cells fill and **swell against their cell walls**. The wall keeps a plant or algal cell from bursting.'
    },
    {
      type: 'fill',
      skill: 'Predict passive and active transport',
      stimulus: `**Practice Lab Trial: Carrot Slices in Sugar Water (1 hour, invented data)**

| Sugar in outside water | Start mass (g) | End mass (g) | Change (g) |
|---:|---:|---:|---:|
| 0% | 5.0 | 5.6 | +0.6 |
| 2% | 5.0 | 5.3 | +0.3 |
| 4% | 5.0 | 5.0 | 0.0 |
| 8% | 5.0 | 4.4 | −0.6 |`,
      stem: 'At which outside sugar concentration (in %) did the carrot slices show **no net movement** of water?',
      answer: [4, '4%'],
      unit: '% sugar',
      hint: 'Look for the row where the mass did not change.',
      explain: 'At **4%** sugar the mass stayed at 5.0 g, so water entered and left the cells at the same rate. The solute concentration outside roughly matched the inside of the carrot cells. In weaker solutions water moved in (mass rose). At 8% water moved out (mass fell).'
    },
    {
      type: 'mc',
      skill: 'Predict passive and active transport',
      stimulus: `**Practice Root Uptake Study (invented data)**

| Roots | Nitrate in soil water | Nitrate inside root cells | Nitrate uptake over 1 hour |
|---|---:|---:|---|
| Untreated | 0.5 mM | 15 mM | Continues steadily |
| Treated with a chemical that blocks ATP production | 0.5 mM | 15 mM | Stops |

mM = millimoles per liter, a concentration unit.`,
      stem: 'Which process most likely moves nitrate into these root cells?',
      choices: [
        'Osmosis, because water carries nitrate toward the higher solute concentration',
        'Diffusion, because nitrate spreads from where it is crowded to where it is not',
        'Active transport, because nitrate moves against its gradient and uptake needs ATP',
        'Passive transport, because nitrate ions pass freely through the root cell wall'
      ],
      answer: 2,
      hint: 'Compare the two concentrations, then look at what happened when ATP was blocked.',
      why: [
        'Osmosis is the movement of water, not of dissolved ions like nitrate.',
        'Diffusion runs from high to low concentration. Here nitrate moves from 0.5 mM to 15 mM, which is low to high.',
        'Correct: nitrate moves from low to high concentration, and uptake stops without ATP. Both point to active transport.',
        'Passive transport needs no ATP, yet blocking ATP stopped uptake.'
      ],
      explain: 'Nitrate moves from the soil water (**0.5 mM**) into root cells that already hold far more (**15 mM**). That is **against** the concentration gradient. When ATP production is blocked, uptake stops. Moving a substance uphill using ATP is **active transport**.'
    },
    {
      type: 'mc',
      skill: 'Predict passive and active transport',
      stimulus: `**Practice Diffusion Trial (invented data)**

One drop of food dye is added to a still beaker of water. Nothing is stirred. Students time how long the color takes to spread evenly.

| Water temperature | Time to spread evenly |
|---:|---:|
| 5 °C | 14 minutes |
| 20 °C | 7 minutes |
| 40 °C | 3 minutes |`,
      stem: 'Which conclusion is best supported by these results?',
      choices: [
        'Diffusion is faster in warmer water, and no cell energy is involved.',
        'The dye spreads by active transport, which works faster in warm water.',
        'In cold water, the dye moves from low concentration toward high concentration.',
        'Temperature had no effect, since the dye spread evenly at every temperature.'
      ],
      answer: 0,
      hint: 'There are no cells in the beaker. What trend do the times show?',
      why: [
        'Correct: the spreading time drops as temperature rises, and spreading in plain water is passive diffusion.',
        'There are no cells or ATP in a beaker of water, so active transport is impossible.',
        'At every temperature the dye spreads from high concentration (the drop) to low concentration.',
        'The final result was the same, but the time to get there fell from 14 to 3 minutes. That is an effect.'
      ],
      explain: 'The dye spreads from where it is concentrated to where it is not. That is **diffusion**, a passive process that needs no cell energy. Warmer water molecules move faster, so the time falls from **14 minutes at 5 °C** to **3 minutes at 40 °C**.'
    },
    {
      type: 'drag',
      skill: 'Identify cell types and organelles',
      stem: 'Match each cell structure to its main job.',
      items: ['Chloroplast', 'Cell membrane', 'Ribosome', 'Nucleus', 'Mitochondrion'],
      targets: [
        { label: 'Builds proteins', answer: [2] },
        { label: 'Releases usable ATP energy from sugar', answer: [4] },
        { label: 'Stores DNA in a eukaryotic cell', answer: [3] },
        { label: 'Captures light energy to make sugar', answer: [0] },
        { label: 'Controls what enters and leaves the cell', answer: [1] }
      ],
      hint: 'Two of these structures deal with energy. Decide which one makes sugar and which one releases energy from it.',
      explain: '**Ribosomes** build proteins. **Mitochondria** release ATP from sugar. The **nucleus** stores DNA. **Chloroplasts** capture light to make sugar. The **cell membrane** controls what crosses the cell boundary.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-cell-processes
  // ---------------------------------------------------------------------------
  const elodeaTable = `**Practice Elodea Trial (invented data): O₂ bubbles per minute at 25 °C**

| Light level | Low-CO₂ water | High-CO₂ water |
|---:|---:|---:|
| 0 | 0 | 0 |
| 2 | 8 | 9 |
| 4 | 14 | 18 |
| 6 | 15 | 26 |
| 8 | 15 | 30 |`;

  P('s-cell-processes', [
    {
      type: 'mc',
      skill: 'Compare photosynthesis and cellular respiration',
      stimulus: `**Practice Sealed-Jar Trial (invented data)**

| Jar | Contents | Location | CO₂ at start | CO₂ after 4 hours |
|---|---|---|---:|---:|
| 1 | Spinach plant | Bright light | 400 ppm | 310 ppm |
| 2 | Spinach plant | Dark cabinet | 400 ppm | 520 ppm |
| 3 | No plant | Bright light | 400 ppm | 400 ppm |`,
      stem: 'Which conclusion is best supported by the results?',
      choices: [
        'The spinach carried out cellular respiration only while it was in the dark.',
        'Bright light by itself removes CO₂ from the air inside a sealed jar.',
        'In the dark, the spinach carried out photosynthesis faster than respiration.',
        'In light, the spinach used CO₂ faster than its own respiration released it.'
      ],
      answer: 3,
      hint: 'Use Jar 3 to rule out one idea. Then remember which process a plant runs both day and night.',
      why: [
        'Plants respire in light too. In Jar 1, photosynthesis simply removed CO₂ faster than respiration added it.',
        'Jar 3 had light but no plant, and its CO₂ did not change.',
        'Photosynthesis needs light. CO₂ rose in the dark, which shows respiration with no photosynthesis.',
        'Correct: CO₂ fell in light because photosynthesis took in more CO₂ than respiration gave off.'
      ],
      explain: 'Jar 3 is the control: light alone did not change CO₂. In **Jar 2 (dark)** photosynthesis stopped, but respiration kept releasing CO₂, so CO₂ rose to 520 ppm. In **Jar 1 (light)** the plant still respired, but **photosynthesis used CO₂ faster**, so the level dropped to 310 ppm.'
    },
    {
      type: 'dropdown',
      skill: 'Compare photosynthesis and cellular respiration',
      stimulus: `Two processes in a leaf cell:

- **Process 1:** 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂
- **Process 2:** C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP`,
      stem: 'Process 2 is [[0]]. It takes place in the [[1]], and the CO₂ it releases can be used again by [[2]].',
      blanks: [
        { options: ['photosynthesis', 'cellular respiration', 'mitosis'], answer: 1 },
        { options: ['chloroplasts', 'nucleus', 'mitochondria'], answer: 2 },
        { options: ['photosynthesis', 'cellular respiration', 'meiosis'], answer: 0 }
      ],
      hint: 'Which process breaks down sugar with oxygen to release ATP?',
      explain: 'Process 2 breaks glucose down with oxygen to release **ATP**. That is **cellular respiration**, and it happens in the **mitochondria**. Its CO₂ product is a reactant in Process 1, **photosynthesis**, so the two processes recycle each other’s materials.'
    },
    {
      type: 'fill',
      skill: 'Analyze limiting factors in photosynthesis',
      stimulus: elodeaTable,
      stem: 'At light level 8, how many more O₂ bubbles per minute did the plant in high-CO₂ water produce than the plant in low-CO₂ water?',
      answer: [15],
      unit: 'bubbles per minute',
      hint: 'Read both values in the light level 8 row and subtract.',
      explain: 'At light level 8 the high-CO₂ plant made **30** bubbles per minute and the low-CO₂ plant made **15**. 30 − 15 = **15** more bubbles per minute.'
    },
    {
      type: 'mc',
      skill: 'Analyze limiting factors in photosynthesis',
      stimulus: elodeaTable,
      stem: 'In the low-CO₂ water, the rate stays at 15 bubbles per minute from light level 6 to light level 8. What is the best explanation?',
      choices: [
        'Light is still the limiting factor, so the plant needs even brighter light.',
        'CO₂ supply is the limiting factor, since more CO₂ raised the rate at the same light.',
        'The plant ran out of chlorophyll after light level 6.',
        'The brighter light at level 8 damaged the plant’s leaves.'
      ],
      answer: 1,
      hint: 'More light did not help the low-CO₂ plant. What did the high-CO₂ plant do at the same light levels?',
      why: [
        'If light were limiting, raising light from 6 to 8 would have raised the rate, but it did not.',
        'Correct: at the same light level, the high-CO₂ plant kept speeding up, so CO₂ was the bottleneck.',
        'Nothing in the data shows chlorophyll running out, and the rate held steady instead of dropping.',
        'Damage would lower the rate. The rate stayed level, and the high-CO₂ plant did well at level 8.'
      ],
      explain: 'A plateau means the factor being increased is no longer limiting. For the low-CO₂ plant, extra light did nothing after level 6. At those same light levels the high-CO₂ plant rose from 26 to 30 bubbles per minute. So **CO₂ concentration** was the limiting factor in the low-CO₂ water.'
    },
    {
      type: 'mc',
      skill: 'Compare mitosis and meiosis',
      stimulus: 'A domestic cat’s body cells each contain 38 chromosomes (2*n* = 38). The cat heals a scratched ear by making new skin cells, and it also produces egg cells.',
      stem: 'Which choice correctly describes the new cells?',
      choices: [
        'Skin cells: 38 chromosomes, identical to the parent cell. Egg cells: 19 chromosomes, genetically varied.',
        'Skin cells: 19 chromosomes, identical to the parent cell. Egg cells: 38 chromosomes, genetically varied.',
        'Skin cells: 38 chromosomes, genetically varied. Egg cells: 19 chromosomes, identical to each other.',
        'Skin cells: 38 chromosomes. Egg cells: 38 chromosomes, since every cell keeps the full set.'
      ],
      answer: 0,
      hint: 'Which division is used for repair, and which one makes gametes?',
      why: [
        'Correct: mitosis makes identical diploid skin cells, and meiosis makes haploid egg cells with varied combinations of alleles.',
        'This swaps the counts. Mitosis keeps the full 38, and meiosis halves it.',
        'This swaps the features. Mitosis makes identical copies, and meiosis makes varied gametes.',
        'Gametes must carry half the set (19) so that fertilization restores 38.'
      ],
      explain: 'Repairing skin uses **mitosis**, which gives cells with the full **38** chromosomes that are identical to the parent cell. Egg cells come from **meiosis**, which halves the count to **19** (*n*) and shuffles alleles, so each egg is genetically different. 19 + 19 = 38 when an egg and sperm join.'
    },
    {
      type: 'multi',
      skill: 'Compare mitosis and meiosis',
      stem: 'Which statements describe **meiosis** but NOT mitosis? Select all that apply.',
      choices: [
        'It replaces worn-out cells lining the stomach.',
        'It produces gametes such as sperm and egg cells.',
        'It cuts the chromosome number in half.',
        'It produces two daughter cells identical to the parent cell.',
        'It includes two rounds of division.'
      ],
      answer: [1, 2, 4],
      hint: 'Ask whether each statement concerns growth and repair or making sex cells.',
      why: [
        'Replacing body cells is growth and repair, which is the job of mitosis.',
        'Correct: meiosis makes gametes for sexual reproduction.',
        'Correct: meiosis turns diploid (2*n*) cells into haploid (*n*) cells.',
        'Two identical daughter cells are the result of mitosis.',
        'Correct: meiosis has two divisions and ends with four cells. Mitosis has one division.'
      ],
      explain: '**Meiosis** has **two divisions**, **halves the chromosome number** and produces **gametes**. **Mitosis** has one division and makes two identical cells for growth and repair, such as replacing stomach lining.'
    },
    {
      type: 'mc',
      skill: 'Explain leaf stomata, plant tropisms, and flower reproduction',
      stimulus: `**Practice Leaf Survey (invented data): Stomata per square millimeter**

| Plant | How its leaves are held | Upper surface | Lower surface |
|---|---|---:|---:|
| Bean | In the air | 40 | 250 |
| Oak | In the air | 0 | 400 |
| Water lily | Floating flat on a pond, underside touching water | 450 | 0 |`,
      stem: 'Which explanation best accounts for the water lily’s pattern of stomata?',
      choices: [
        'Water lilies absorb pond water through stomata on their upper surface.',
        'Water lilies do not carry out photosynthesis, so they need fewer stomata.',
        'Stomata exchange gases with air, and only the top of a floating leaf meets air.',
        'Stomata on the lower surface would stay closed all the time in the dark.'
      ],
      answer: 2,
      hint: 'What passes through stomata, and which side of a floating leaf can reach it?',
      why: [
        'Stomata let gases and water vapor in and out. The upper surface faces air, not pond water.',
        'Water lilies are green plants that photosynthesize, and they have many stomata on top.',
        'Correct: CO₂ must enter and O₂ and water vapor must leave, so stomata are placed on the side facing air.',
        'Stomata open and close in response to light and water. The lower surface of this leaf has none at all.'
      ],
      explain: 'Stomata are pores for **gas exchange**: CO₂ enters and O₂ and water vapor leave. Bean and oak leaves hang in air, so they keep most stomata on the shaded underside, which limits water loss. A water lily’s underside rests on water, so its stomata are on the **upper surface**, the only side open to air.'
    },
    {
      type: 'drag',
      skill: 'Explain leaf stomata, plant tropisms, and flower reproduction',
      stem: 'Sort each plant response into the tropism it shows.',
      items: [
        'A bean shoot bends toward a sunny window',
        'A cucumber tendril coils around a garden string',
        'The root of a seed planted on its side turns to grow downward',
        'A sprouting stem pushes upward out of dark soil'
      ],
      targets: [
        { label: 'Phototropism', answer: [0] },
        { label: 'Thigmotropism', answer: [1] },
        { label: 'Gravitropism', answer: [2, 3] }
      ],
      hint: 'Name the stimulus in each case: light, touch or gravity. Underground there is no light.',
      explain: 'Bending toward light is **phototropism**. Coiling around something touched is **thigmotropism**. Roots growing down and shoots growing up in dark soil are both responses to gravity, or **gravitropism**.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-body
  // ---------------------------------------------------------------------------
  P('s-body', [
    {
      type: 'mc',
      skill: 'Trace levels of organization and system roles',
      stimulus: '**Practice clinic note (invented case):** A patient’s blood test shows low counts of red blood cells, white blood cells and platelets. Further tests show the problem began in the tissue where all three are produced.',
      stem: 'Which organ system contains the tissue where these blood cells are produced?',
      choices: [
        'The lymphatic system, through its lymph nodes',
        'The integumentary system, through the skin',
        'The skeletal system, through the bone marrow',
        'The urinary system, through the kidneys'
      ],
      answer: 2,
      hint: 'Red blood cells, white blood cells and platelets all form inside part of a bone.',
      why: [
        'Lymph nodes filter fluid and hold white blood cells, but they do not make red blood cells or platelets.',
        'Skin is a barrier and helps cool the body. It does not make blood cells.',
        'Correct: bone marrow in the skeletal system produces red blood cells, white blood cells and platelets.',
        'Kidneys filter wastes out of blood. They do not produce blood cells.'
      ],
      explain: 'Among its jobs, the **skeletal system** produces blood cells in **bone marrow**. A problem in the marrow lowers red blood cells, white blood cells and platelets together.'
    },
    {
      type: 'dropdown',
      skill: 'Trace levels of organization and system roles',
      stimulus: 'Path of urine: **Kidney → Tube A → storage organ → Tube B → outside the body**',
      stem: 'Tube A is the [[0]]. The storage organ is the [[1]], and Tube B is the [[2]].',
      blanks: [
        { options: ['ureter', 'urethra', 'artery'], answer: 0 },
        { options: ['small intestine', 'bladder', 'left ventricle'], answer: 1 },
        { options: ['ureter', 'urethra', 'trachea'], answer: 1 }
      ],
      hint: 'One tube connects the kidney to the bladder. The other leads out of the bladder.',
      explain: 'Each **ureter** carries urine from a kidney to the **bladder**, which stores it. The **urethra** carries urine from the bladder out of the body.'
    },
    {
      type: 'mc',
      skill: 'Trace levels of organization and system roles',
      stimulus: `A student labels four items from a study of digestion:

- **W:** the stomach
- **X:** one mucus-making cell
- **Y:** the digestive system
- **Z:** a lining layer made of many similar mucus-making cells`,
      stem: 'Which order lists the items from the smallest level of organization to the largest?',
      choices: [
        'X, Z, W, Y',
        'Z, X, W, Y',
        'X, W, Z, Y',
        'W, Z, X, Y'
      ],
      answer: 0,
      hint: 'Name each item’s level: cell, tissue, organ or organ system.',
      why: [
        'Correct: a cell (X) groups into a tissue (Z), tissues form an organ (W), and organs form a system (Y).',
        'A tissue is made of cells, so the single cell (X) must come before the tissue (Z).',
        'The lining layer (Z) is a tissue, and tissues build organs, so Z comes before the stomach (W).',
        'This starts with the organ. A single cell is the smallest level listed.'
      ],
      explain: 'X is a **cell**. Z is a **tissue** made of similar cells. W, the stomach, is an **organ** built from tissues. Y is the **organ system**. So the order is **X → Z → W → Y**.'
    },
    {
      type: 'mc',
      skill: 'Explain how body systems work together',
      stimulus: `**Practice data (invented): Share of the heart’s blood output going to each region**

| Region | At rest, before eating | 1 hour after a large meal |
|---|---:|---:|
| Digestive organs | 25% | 35% |
| Skeletal muscles | 20% | 15% |
| Kidneys | 20% | 19% |
| Brain | 14% | 14% |
| All other tissues | 21% | 17% |`,
      stem: 'Which explanation best accounts for the change in blood flow to the digestive organs after the meal?',
      choices: [
        'The stomach begins pumping blood toward itself in place of the heart.',
        'The lungs need extra blood in the stomach in order to absorb oxygen.',
        'Skeletal muscles absorb nutrients directly from food in the stomach.',
        'More blood flows past the small intestine to carry absorbed nutrients to cells.'
      ],
      answer: 3,
      hint: 'After digestion, how do nutrients get from the small intestine to the rest of the body?',
      why: [
        'The heart is still the pump. The data show where its output goes, not a new pump.',
        'Oxygen enters blood in the lungs’ alveoli, not in the stomach.',
        'Muscles receive nutrients from blood. They do not take them directly from food.',
        'Correct: the digestive and circulatory systems work together. Villi absorb nutrients into blood, and blood carries them away.'
      ],
      explain: 'After a meal, the share of blood sent to digestive organs rises from **25% to 35%**. Nutrients absorbed by the **villi** of the small intestine enter capillaries, and the **circulatory system** carries them to cells throughout the body. Blood flow to muscles drops a little to make up the difference.'
    },
    {
      type: 'multi',
      skill: 'Explain how body systems work together',
      stem: 'A basketball player sprints down the court. Which statements correctly describe two body systems working together? Select all that apply.',
      choices: [
        'Nervous and muscular: motor nerves signal leg muscles to contract.',
        'Digestive and urinary: the small intestine filters urea out of the blood.',
        'Muscular and skeletal: muscles pull on bones to move the joints.',
        'Endocrine and nervous: the pancreas sends electrical impulses to the leg muscles.',
        'Respiratory and circulatory: the lungs load oxygen into blood that the heart pumps to muscles.'
      ],
      answer: [0, 2, 4],
      hint: 'Check each organ named: does it really do the job described?',
      why: [
        'Correct: nerve signals trigger muscle contraction.',
        'The kidneys, part of the urinary system, filter urea. The small intestine absorbs nutrients.',
        'Correct: muscles contract and pull on bones, which act as levers at joints.',
        'The pancreas is a gland that releases hormones into the blood. Electrical impulses travel along nerves.',
        'Correct: oxygen diffuses into blood in the alveoli, and the heart pumps that blood to working muscles.'
      ],
      explain: 'Three pairs are accurate: **nerves signal muscles**, **muscles pull bones**, and **lungs and the heart deliver oxygen**. The kidneys, not the small intestine, filter urea. The pancreas sends chemical signals (hormones), not electrical ones.'
    },
    {
      type: 'mc',
      skill: 'Analyze homeostasis and negative feedback',
      stimulus: `**Practice log after a very salty meal (invented data)**

| Time after meal | Blood solute level (normal = 100) | Thirst rating (0–10) | Urine output (mL per hour) |
|---|---:|---:|---:|
| 0 hours | 100 | 1 | 60 |
| 1 hour | 106 | 7 | 25 |
| 3 hours | 101 | 2 | 55 |`,
      stem: 'Which statement best explains how these data show negative feedback?',
      choices: [
        'The rise in solute level set off responses that pushed it even higher.',
        'The rise in solute level set off thirst and less urine, which brought the level back toward normal.',
        'The kidneys stopped working after the salty meal and never recovered.',
        'Thirst increased because the body was producing more urine.'
      ],
      answer: 1,
      hint: 'Did the responses make the change bigger or reverse it?',
      why: [
        'A response that pushes a change further would be positive feedback, and the level actually fell back to 101.',
        'Correct: drinking more and saving water by making less urine reversed the change, which is negative feedback.',
        'Urine output dropped to 25 mL per hour and then rose back to 55, so the kidneys were working.',
        'Urine output went down, not up, while thirst rose.'
      ],
      explain: 'The salty meal pushed the solute level **above normal (106)**. The body responded with **more thirst** (7 out of 10) and **less urine** (25 mL per hour), which adds and saves water. By 3 hours the level was back near **100** and the responses eased. A response that reverses a change is **negative feedback**.'
    },
    {
      type: 'fill',
      skill: 'Analyze homeostasis and negative feedback',
      stimulus: `**Practice glucose test after a sugary drink (invented data, mg/dL)**

| Time | Person A (pancreas works normally) | Person B (pancreas makes no insulin) |
|---:|---:|---:|
| 0 min | 90 | 115 |
| 30 min | 150 | 200 |
| 60 min | 120 | 235 |
| 120 min | 92 | 245 |`,
      stem: 'At 120 minutes, how many mg/dL higher is Person B’s blood glucose than Person A’s?',
      answer: [153],
      unit: 'mg/dL',
      hint: 'Use only the 120-minute row.',
      explain: 'At 120 minutes, Person B is at **245** mg/dL and Person A is at **92** mg/dL. 245 − 92 = **153 mg/dL**. Person A’s insulin brought glucose back near the start. With no insulin, Person B’s glucose kept climbing because the feedback loop was broken.'
    },
    {
      type: 'mc',
      skill: 'Analyze homeostasis and negative feedback',
      stimulus: 'On a 35 °C afternoon, a hiker climbing a steep trail has a core body temperature of 37.6 °C. Normal is about 37 °C.',
      stem: 'Which response would bring the hiker’s temperature back toward normal by negative feedback?',
      choices: [
        'Narrowing blood vessels in the skin and shivering',
        'Stopping sweat production to save body water',
        'Widening blood vessels in the skin and sweating',
        'Raising core temperature further to match the air'
      ],
      answer: 2,
      hint: 'The temperature is too high. Which response releases heat?',
      why: [
        'Narrowing skin vessels and shivering keep heat in and make heat, which would raise the temperature.',
        'Stopping sweat would remove the body’s main way of cooling, so the temperature would keep rising.',
        'Correct: widened skin vessels release heat, and evaporating sweat cools the skin.',
        'Pushing the temperature further from normal is the opposite of negative feedback.'
      ],
      explain: 'Negative feedback **reverses** a change. When core temperature rises above the set point, the body **widens skin blood vessels** to release heat and **sweats** so that evaporation cools the skin. This brings temperature back toward 37 °C.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-health
  // ---------------------------------------------------------------------------
  P('s-health', [
    {
      type: 'mc',
      skill: 'Distinguish pathogens, immunity, and resistance',
      stimulus: `**Practice lab report (invented case): Pathogen from a patient sample**

- Genetic material wrapped in a protein coat
- No cell membrane, cytoplasm or ribosomes
- Does not grow on a nutrient dish by itself
- Multiplies only after entering living host cells`,
      stem: 'What type of pathogen is described, and would an antibiotic be an effective treatment?',
      choices: [
        'A bacterium; yes, antibiotics kill it',
        'A virus; no, antibiotics do not kill it',
        'A fungus; yes, antibiotics kill it',
        'A virus; yes, antibiotics kill it'
      ],
      answer: 1,
      hint: 'Is this pathogen a living cell?',
      why: [
        'Bacteria are living cells with membranes and ribosomes, and they can grow on a nutrient dish.',
        'Correct: a protein coat around genetic material that reproduces only inside host cells is a virus, and antibiotics do not work on viruses.',
        'Fungi are eukaryotic cells, and they are treated with antifungal drugs, not antibiotics.',
        'The identification is right, but antibiotics target bacteria, not viruses.'
      ],
      explain: 'Genetic material in a **protein coat**, with no cell parts, that multiplies **only inside host cells** describes a **virus**. Antibiotics attack bacterial cells, so they have no effect on viruses. Vaccines help prevent many viral diseases, and some viruses can be treated with antiviral drugs.'
    },
    {
      type: 'drag',
      skill: 'Distinguish pathogens, immunity, and resistance',
      stem: 'Sort each defense into the correct part of the immune system.',
      items: [
        'Stomach acid destroys microbes in swallowed food',
        'Memory cells recognize a virus the body met years ago',
        'Sticky mucus traps dust and bacteria in the airways',
        'Antibodies attach to one particular strain of flu virus',
        'Unbroken skin keeps microbes from entering the body'
      ],
      targets: [
        { label: 'Nonspecific barrier (works against any invader)', answer: [0, 2, 4] },
        { label: 'Specific immune response (targets one pathogen)', answer: [1, 3] }
      ],
      hint: 'Does the defense need to recognize a particular pathogen?',
      explain: '**Stomach acid**, **mucus** and **skin** block or destroy any invader, so they are nonspecific barriers. **Antibodies** and **memory cells** target one particular pathogen, so they belong to the specific immune response.'
    },
    {
      type: 'mc',
      skill: 'Distinguish pathogens, immunity, and resistance',
      stimulus: `**Practice school outbreak survey (invented data)**

| Group | Students | Students who got sick |
|---|---:|---:|
| Vaccinated | 900 | 27 |
| Not vaccinated | 100 | 25 |`,
      stem: 'Which conclusion is best supported by the survey?',
      choices: [
        'The illness must be bacterial, because a vaccine had an effect on it.',
        'Vaccinated students got sick more often, since 27 cases is more than 25.',
        'The vaccine gave complete protection to every vaccinated student.',
        'Unvaccinated students got sick at a much higher rate than vaccinated students.'
      ],
      answer: 3,
      hint: 'The groups are very different sizes. Compare the percent of each group that got sick.',
      why: [
        'Vaccines protect against both viral and bacterial diseases, so this does not identify the pathogen.',
        'Raw counts are misleading here. 27 of 900 is 3%, but 25 of 100 is 25%.',
        '27 vaccinated students still got sick, so protection was strong but not complete.',
        'Correct: 25 ÷ 100 = 25% of unvaccinated students got sick, compared with 27 ÷ 900 = 3% of vaccinated students.'
      ],
      explain: 'Compare rates, not raw counts. Vaccinated: 27 ÷ 900 = **3%**. Not vaccinated: 25 ÷ 100 = **25%**. The unvaccinated rate is more than eight times higher, which supports strong but not perfect protection from the vaccine.'
    },
    {
      type: 'multi',
      skill: 'Distinguish pathogens, immunity, and resistance',
      stimulus: '**Practice health bulletin:** Each dose of an antibiotic kills the bacteria that it can affect. Any bacteria that happen to carry a resistance trait survive, and they can multiply and spread.',
      stem: 'Which actions help slow the spread of antibiotic-resistant bacteria? Select all that apply.',
      choices: [
        'Taking leftover antibiotics for a viral cold',
        'Finishing the full prescribed course of an antibiotic',
        'Stopping an antibiotic as soon as symptoms fade',
        'Using antibiotics only when a doctor diagnoses a bacterial infection',
        'Sharing a prescribed antibiotic with a sick relative'
      ],
      answer: [1, 3],
      hint: 'Which actions leave survivors behind, or expose bacteria to a drug for no reason?',
      why: [
        'Antibiotics cannot treat a cold virus, and the unneeded dose selects for resistant bacteria in the body.',
        'Correct: a full course kills the tougher bacteria that survive the first few days.',
        'Stopping early leaves partly resistant survivors that can multiply.',
        'Correct: avoiding unneeded doses reduces the chances for resistant bacteria to take over.',
        'The relative may not have a bacterial infection, and a partial supply is often too little to clear one.'
      ],
      explain: 'Resistance spreads when antibiotics kill the bacteria they affect and leave resistant survivors. **Finishing the full course** clears the tougher survivors, and **using antibiotics only for diagnosed bacterial infections** avoids needless selection. Leftover, shared or half-finished doses all leave room for resistant bacteria.'
    },
    {
      type: 'fill',
      skill: 'Evaluate nutrition data and substance effects',
      stimulus: `**Practice breakfast label: one bowl of oatmeal with milk**

| Nutrient | Amount |
|---|---:|
| Carbohydrates | 32 g |
| Protein | 9 g |
| Fat | 5 g |

Energy values: carbohydrates 4 kcal/g, protein 4 kcal/g, fat 9 kcal/g.`,
      stem: 'How many total calories (kcal) are in one bowl?',
      answer: [209],
      unit: 'kcal',
      hint: 'Multiply each nutrient by its energy value, then add.',
      explain: 'Carbohydrates: 32 × 4 = 128 kcal. Protein: 9 × 4 = 36 kcal. Fat: 5 × 9 = 45 kcal. Total = 128 + 36 + 45 = **209 kcal**.'
    },
    {
      type: 'mc',
      skill: 'Evaluate nutrition data and substance effects',
      stimulus: `**Practice snack label: one cup of granola**

| Nutrient | Amount | Energy value |
|---|---:|---:|
| Carbohydrates | 40 g | 4 kcal/g |
| Protein | 6 g | 4 kcal/g |
| Fat | 12 g | 9 kcal/g |`,
      stem: 'About what percent of the granola’s calories come from fat?',
      choices: ['37%', '21%', '12%', '63%'],
      answer: 0,
      hint: 'Find the total calories first, then the calories from fat.',
      why: [
        'Correct: fat gives 108 kcal out of 292 kcal in total, and 108 ÷ 292 ≈ 0.37.',
        'This is fat’s share of the grams (12 ÷ 58). Fat has more calories per gram than the others.',
        'This is the number of grams of fat, not a percent of calories.',
        'This is the share of calories from carbohydrates and protein, not from fat.'
      ],
      explain: 'Calories: carbohydrates 40 × 4 = 160, protein 6 × 4 = 24, fat 12 × 9 = **108**. Total = 292 kcal. Fat share = 108 ÷ 292 ≈ **0.37, or 37%**. Fat makes up only 21% of the grams, but it supplies 9 kcal per gram.'
    },
    {
      type: 'dropdown',
      skill: 'Evaluate nutrition data and substance effects',
      stimulus: `**Case 1:** After taking a prescription opioid pain medicine daily for several months, a patient stops suddenly. For several days the patient has sweating, muscle aches and nausea.

**Case 2:** A person who plays a phone game every evening goes camping without a phone. The person feels restless and keeps thinking about the game but has no physical symptoms.`,
      stem: 'Case 1 best shows [[0]], marked by [[1]]. Case 2 best shows [[2]].',
      blanks: [
        { options: ['physical dependence', 'psychological habituation', 'an immune response'], answer: 0 },
        { options: ['withdrawal symptoms', 'antibody production', 'a vitamin deficiency'], answer: 0 },
        { options: ['physical dependence', 'psychological habituation', 'antibiotic resistance'], answer: 1 }
      ],
      hint: 'Does stopping cause bodily symptoms, or only a strong urge?',
      explain: 'In Case 1 the body has adapted chemically to the drug, so stopping causes **withdrawal symptoms**. That is **physical dependence**. Case 2 is a strong mental habit with no physical withdrawal, which is **psychological habituation**.'
    },
    {
      type: 'mc',
      skill: 'Evaluate nutrition data and substance effects',
      stimulus: `**Practice drink comparison (one bottle or carton each)**

| Drink | Carbohydrates | Protein | Fat |
|---|---:|---:|---:|
| Milk (250 mL) | 12 g | 8 g | 5 g |
| Sports drink (590 mL) | 34 g | 0 g | 0 g |
| Orange juice (240 mL) | 28 g | 1 g | 0 g |
| Bottled water (500 mL) | 0 g | 0 g | 0 g |

Energy values: carbohydrates 4 kcal/g, protein 4 kcal/g, fat 9 kcal/g.`,
      stem: 'Which drink supplies the most calories per bottle or carton?',
      choices: [
        'Milk, because it is the only drink that contains fat',
        'Orange juice, because fruit sugar contains the most energy',
        'The sports drink, with 136 kcal',
        'Bottled water, because the body needs it most'
      ],
      answer: 2,
      hint: 'Work out the calories for each drink. Do not judge by a single nutrient.',
      why: [
        'Milk has 48 + 32 + 45 = 125 kcal. Fat helps, but there is not enough of it to beat 136.',
        'Orange juice has 28 × 4 + 1 × 4 = 116 kcal, which is less than the sports drink.',
        'Correct: 34 g × 4 kcal/g = 136 kcal, the highest total.',
        'Water is essential, but it supplies 0 kcal.'
      ],
      explain: 'Milk: 12 × 4 + 8 × 4 + 5 × 9 = 48 + 32 + 45 = 125 kcal. Sports drink: 34 × 4 = **136 kcal**. Orange juice: 28 × 4 + 1 × 4 = 116 kcal. Water: 0 kcal. The sports drink supplies the most, all from carbohydrates.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-heredity
  // ---------------------------------------------------------------------------
  P('s-heredity', [
    {
      type: 'mc',
      skill: 'Predict offspring ratios with Punnett squares',
      stimulus: `In tomatoes, red fruit (\`R\`) is dominant over yellow fruit (\`r\`). A grower crosses a red-fruited plant of unknown genotype with a yellow-fruited plant (\`rr\`).

| Offspring | Number |
|---|---:|
| Red fruit | 21 |
| Yellow fruit | 19 |`,
      stem: 'What is the most likely genotype of the red-fruited parent?',
      choices: ['`RR`', '`rr`', '`Rr`', 'It cannot be inferred from the offspring.'],
      answer: 2,
      hint: 'Sketch the Punnett square for each possible red parent crossed with `rr`. Which one gives about half yellow?',
      why: [
        '`RR × rr` gives only `Rr` offspring, so every plant would have red fruit.',
        'An `rr` plant has yellow fruit, but this parent has red fruit.',
        'Correct: `Rr × rr` gives 2 `Rr` : 2 `rr`, about half red and half yellow, which matches 21 : 19.',
        'The roughly 1 : 1 ratio is strong evidence. Only one red genotype could produce yellow offspring.'
      ],
      explain: `Cross \`Rr × rr\`:

| | \`R\` | \`r\` |
|---|---|---|
| \`r\` | \`Rr\` | \`rr\` |
| \`r\` | \`Rr\` | \`rr\` |

The expected ratio is **1 red : 1 yellow**, close to the observed 21 : 19. An \`RR\` parent could not pass on \`r\`, so it could not produce yellow fruit.`
    },
    {
      type: 'fill',
      skill: 'Predict offspring ratios with Punnett squares',
      stimulus: 'In pea plants, green pods (`G`) are dominant over yellow pods (`g`). A breeder crosses two heterozygous plants (`Gg × Gg`) and plants 240 of the resulting seeds.',
      stem: 'About how many of the 240 seeds are expected to grow into plants with **yellow** pods?',
      answer: [60],
      unit: 'seeds',
      hint: 'Find the fraction of the Punnett square that is `gg`, then apply it to 240.',
      explain: '`Gg × Gg` gives 1 `GG` : 2 `Gg` : 1 `gg`. Only `gg` has yellow pods, which is **1/4** of the offspring. 240 × 1/4 = **60 seeds**.'
    },
    {
      type: 'dropdown',
      skill: 'Predict offspring ratios with Punnett squares',
      stimulus: `**Practice breeding results in a hypothetical lizard species**

- **Cross 1:** purebred long-tailed (\`LL\`) × purebred short-tailed (\`SS\`) → all offspring have **medium-length** tails.
- **Cross 2:** purebred black-scaled (\`BB\`) × purebred white-scaled (\`WW\`) → all offspring have **separate black scales and white scales** mixed together.`,
      stem: 'Cross 1 shows [[0]]. Cross 2 shows [[1]]. If two medium-tailed offspring from Cross 1 are crossed with each other, about [[2]] of their young are expected to have medium-length tails.',
      blanks: [
        { options: ['complete dominance', 'incomplete dominance', 'codominance'], answer: 1 },
        { options: ['complete dominance', 'incomplete dominance', 'codominance'], answer: 2 },
        { options: ['25%', '50%', '75%', '100%'], answer: 1 }
      ],
      hint: 'A blend in between is one pattern. Both traits showing fully side by side is the other.',
      explain: 'A **medium** tail is a blend between the parents, so Cross 1 shows **incomplete dominance**. Black and white scales appearing together shows **codominance**. Crossing `LS × LS` gives 1 `LL` : 2 `LS` : 1 `SS`, so **50%** are expected to be `LS` with medium tails.'
    },
    {
      type: 'mc',
      skill: 'Predict offspring ratios with Punnett squares',
      stimulus: 'In guinea pigs, black fur (`B`) is dominant over white fur (`b`). Over several years, two black guinea pigs produce 31 black offspring and 10 white offspring.',
      stem: 'Which parent genotypes best explain these results?',
      choices: ['`Bb × Bb`', '`BB × bb`', '`BB × Bb`', '`bb × bb`'],
      answer: 0,
      hint: 'Find the approximate ratio of black to white. Then decide which cross can give white offspring at all.',
      why: [
        'Correct: `Bb × Bb` gives an expected 3 black : 1 white, and 31 : 10 is close to 3 : 1.',
        'One `bb` parent would be white, and `BB × bb` gives only black offspring.',
        '`BB × Bb` cannot produce `bb`, so no white offspring would appear.',
        'Two `bb` parents would both be white and would have only white offspring.'
      ],
      explain: 'White offspring are `bb`, so **each black parent must carry `b`**. That makes both parents `Bb`. The cross `Bb × Bb` predicts **3 black : 1 white**. 31 : 10 is about 3.1 : 1, which is close to that prediction.'
    },
    {
      type: 'mc',
      skill: 'Infer genotypes from pedigrees and chromosomes',
      stimulus: `**Practice pedigree (written form).** The trait is recessive: affected people are \`aa\`.

| Person | Sex | Affected? | Parents |
|---|---|---|---|
| I-1 | Male | Yes | — |
| I-2 | Female | No | — |
| II-1 | Female | No | I-1 and I-2 |
| II-2 | Male | Yes | I-1 and I-2 |
| II-3 | Male | No | I-1 and I-2 |`,
      stem: 'What is the genotype of daughter II-1?',
      choices: [
        '`AA`',
        '`aa`',
        'Either `AA` or `Aa`; the pedigree cannot tell',
        '`Aa`'
      ],
      answer: 3,
      hint: 'What allele must II-1 have received from her father, I-1?',
      why: [
        'Her father is `aa`, so he can pass on only `a`. She cannot be `AA`.',
        'An `aa` person would show the trait, but II-1 is unaffected.',
        'Her father’s genotype settles the question: she must have received an `a` from him.',
        'Correct: she is unaffected, so she has at least one `A`, and her `aa` father gave her an `a`.'
      ],
      explain: 'I-1 is affected, so he is `aa` and every child receives an `a` from him. II-1 is unaffected, so her other allele must be `A`. Her genotype is **`Aa`**, which makes her a carrier.'
    },
    {
      type: 'dropdown',
      skill: 'Infer genotypes from pedigrees and chromosomes',
      stimulus: `**Practice greenhouse trial (invented data).** Ten cuttings are taken from one parent plant, so all ten cuttings are clones. Five grow at 15 °C and five grow at 30 °C. All other conditions are the same.

| Temperature | Average height after 6 weeks |
|---:|---:|
| 15 °C | 22 cm |
| 30 °C | 48 cm |`,
      stem: 'Because the cuttings have [[0]] DNA, the height difference was caused by [[1]]. This shows that phenotype depends on [[2]].',
      blanks: [
        { options: ['different', 'identical', 'no'], answer: 1 },
        { options: ['the environment', 'different alleles', 'mutations during the trial'], answer: 0 },
        { options: ['genes only', 'environment only', 'both genes and environment'], answer: 2 }
      ],
      hint: 'If the genes are the same, what was the only thing that differed?',
      explain: 'Clones from one parent have **identical** DNA, and the only condition that changed was temperature. The height difference therefore came from **the environment**. Genes set the possibilities and the environment shapes the result, so phenotype depends on **both genes and environment**.'
    },
    {
      type: 'mc',
      skill: 'Infer genotypes from pedigrees and chromosomes',
      stimulus: 'A couple has three daughters and is expecting a fourth child. A relative says, “After three girls, a boy is almost guaranteed this time.”',
      stem: 'What is the probability that the fourth child will be a son?',
      choices: [
        'Nearly 100%, because a son is due after three daughters',
        'About 50%, because each sperm carries either an X or a Y',
        'About 25%, because three daughters show the father makes mostly X sperm',
        '0%, because the mother passes only X chromosomes'
      ],
      answer: 1,
      hint: 'Do earlier births change which chromosome the next sperm carries?',
      why: [
        'Each pregnancy is independent. Earlier births do not change the odds.',
        'Correct: the mother always gives an X, and the father’s sperm carries X or Y with about equal chance.',
        'Three births are far too few to show any bias, and each sperm still has about a 50% chance of carrying Y.',
        'The mother always gives an X, but the father can give a Y, which produces a son.'
      ],
      explain: 'The **mother always passes an X**. The **father passes X or Y**, with about a 50% chance of each. Every pregnancy is a new event, so the chance of an XY son is still about **50%**, whatever happened before.'
    },
    {
      type: 'multi',
      skill: 'Infer genotypes from pedigrees and chromosomes',
      stimulus: 'A rare condition is controlled by one gene with two alleles, `A` and `a`. Neither parent in a family has the condition, but one of their four children, a son, has it.',
      stem: 'Which statements must be true? Select all that apply.',
      choices: [
        'The condition cannot be dominant; it must be recessive.',
        'Both parents are carriers (`Aa`).',
        'Every unaffected child in the family is a carrier (`Aa`).',
        'Each future child of this couple has a 25% chance of having the condition.',
        'The condition can affect only sons, because the affected child is a son.'
      ],
      answer: [0, 1, 3],
      hint: 'Sketch `Aa × Aa`. Which boxes could an unaffected child be?',
      why: [
        'Correct: if the trait were dominant, an affected child would need at least one affected parent.',
        'Correct: the affected son is `aa`, so each unaffected parent must have given him an `a` while also carrying an `A`.',
        'An unaffected child could be `AA` or `Aa`. In `Aa × Aa`, 1 of the 3 unaffected boxes is `AA`.',
        'Correct: `Aa × Aa` gives `aa` in 1 of 4 boxes for every pregnancy.',
        'One affected son is not evidence that the trait is limited to one sex. A gene on an autosome affects both sexes.'
      ],
      explain: 'Two unaffected parents with an affected child means the trait is **recessive** and **both parents are `Aa`**. Their Punnett square gives 1 `AA` : 2 `Aa` : 1 `aa`, so each child has a **25%** chance of being `aa`. Unaffected children may be `AA` or `Aa`, so not every one must be a carrier.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-dna
  // ---------------------------------------------------------------------------
  const codonChart = `**Practice Genetic Code Chart (selected mRNA codons)**

| mRNA codon | Amino acid or signal |
|---|---|
| AUG | Methionine (Start) |
| AAA | Lysine |
| GAA | Glutamic acid |
| GUA | Valine |
| UGG | Tryptophan |
| CCC | Proline |
| UAG | Stop |`;

  const riceReport = `**Practice farm bulletin (invented report)**

A three-year field trial compared a gene-edited, drought-tolerant rice with the standard local variety. In the two dry years, the edited rice yielded an average of 2.9 tons per hectare, compared with 2.1 tons for the standard rice. In the wet year, both varieties yielded about 4.0 tons per hectare. Lab tests found no difference in protein content. Some residents argue that changing the DNA of food crops is wrong. A council member says the region should be proud to lead in new farm technology.`;

  P('s-dna', [
    {
      type: 'fill',
      skill: 'Decode DNA base pairing, proteins, and mutations',
      stimulus: 'A DNA template strand reads **TAC TTT CTT**. In mRNA, uracil (**U**) takes the place of thymine (T), so A in DNA pairs with U in mRNA.',
      stem: 'Write the mRNA sequence copied from this template strand.',
      answer: ['AUGAAAGAA', 'AUG AAA GAA'],
      hint: 'Pair each base: T → A, A → U, C → G, G → C.',
      explain: 'Pair each DNA base with its mRNA partner: T → A, A → U, C → G and G → C. **TAC TTT CTT** becomes **AUG AAA GAA**.'
    },
    {
      type: 'mc',
      skill: 'Decode DNA base pairing, proteins, and mutations',
      stimulus: codonChart,
      stem: 'An mRNA strand reads **AUG CCC UGG AAA UAG**. Which amino acid chain does the ribosome build?',
      choices: [
        'Methionine – Lysine – Tryptophan – Proline',
        'Methionine – Proline – Tryptophan – Lysine – Glutamic acid',
        'Proline – Tryptophan – Lysine',
        'Methionine – Proline – Tryptophan – Lysine'
      ],
      answer: 3,
      hint: 'Read the codons in order from the start codon. What does UAG tell the ribosome?',
      why: [
        'This puts the middle codons in the wrong order. The ribosome reads the strand in order.',
        'UAG is a stop signal, so no amino acid is added for it.',
        'AUG is the start codon, and it also adds methionine.',
        'Correct: AUG, CCC, UGG and AAA add four amino acids in order, and UAG ends the chain.'
      ],
      explain: 'Read three bases at a time: **AUG** = methionine (start), **CCC** = proline, **UGG** = tryptophan, **AAA** = lysine and **UAG** = stop. The chain is **Met – Pro – Trp – Lys**.'
    },
    {
      type: 'mc',
      skill: 'Decode DNA base pairing, proteins, and mutations',
      stimulus: `${codonChart}

A gene’s normal mRNA reads **AUG GAA AAA UGG**. A one-base substitution changes it to **AUG GUA AAA UGG**.`,
      stem: 'What is the effect of this mutation on the protein?',
      choices: [
        'The protein stops early at the second codon.',
        'Glutamic acid is replaced by valine, and the other amino acids stay the same.',
        'Every amino acid after the second codon changes.',
        'Nothing changes, because one base is too small to affect a protein.'
      ],
      answer: 1,
      hint: 'Translate the second codon before and after the change.',
      why: [
        'GUA codes for valine, not a stop signal, so the chain keeps going.',
        'Correct: GAA (glutamic acid) becomes GUA (valine), and the other codons are unchanged.',
        'A substitution swaps one base without shifting the others, so the later codons still read AAA and UGG.',
        'One changed base can change an amino acid, and that can change the protein’s shape and function.'
      ],
      explain: 'Only the second codon changes: **GAA (glutamic acid) → GUA (valine)**. The other codons stay AUG, AAA and UGG, so the protein is **Met – Val – Lys – Trp** instead of Met – Glu – Lys – Trp. A single amino acid swap like this can change how a protein folds and works.'
    },
    {
      type: 'fill',
      skill: 'Decode DNA base pairing, proteins, and mutations',
      stimulus: 'A lab measures the bases in a sample of double-stranded DNA and finds that **31%** of them are guanine (**G**).',
      stem: 'What percent of the bases in the sample are adenine (**A**)?',
      answer: [19, '19%'],
      unit: '%',
      hint: 'G pairs with C. Find G + C first, then split what is left between A and T.',
      explain: 'G pairs with C, so C = 31% too. G + C = 62%, which leaves 100% − 62% = 38% for A + T. A pairs with T, so A = 38% ÷ 2 = **19%**.'
    },
    {
      type: 'multi',
      skill: 'Evaluate biotechnology claims and evidence',
      stimulus: riceReport,
      stem: 'Which statements from the bulletin are scientific evidence that could be checked by measurement? Select all that apply.',
      choices: [
        'In dry years, the edited rice yielded 2.9 tons per hectare, compared with 2.1 tons.',
        'Changing the DNA of food crops is wrong.',
        'The region should be proud to lead in new farm technology.',
        'In the wet year, both varieties yielded about 4.0 tons per hectare.',
        'Lab tests found no difference in protein content.'
      ],
      answer: [0, 3, 4],
      hint: 'Could a scale, a field measurement or a lab test settle the statement?',
      why: [
        'Correct: crop yield is a measured result from the field trial.',
        'This is a moral judgment about what people should do, and data cannot settle it.',
        'Pride is a value or opinion, not a measurable result.',
        'Correct: the wet-year yields are measured data.',
        'Correct: protein content was measured in a lab.'
      ],
      explain: 'The **yield figures** and the **protein test** are measured results that other researchers could check. Statements about what is **wrong** or what people should be **proud** of are value judgments.'
    },
    {
      type: 'mc',
      skill: 'Evaluate biotechnology claims and evidence',
      stimulus: riceReport,
      stem: 'Which conclusion is best supported by the trial data?',
      choices: [
        'The edited rice outyields the standard rice in every type of weather.',
        'The edited rice is proven safe for every person to eat for life.',
        'The edited rice has an advantage mainly in dry conditions.',
        'The standard rice variety should be banned from local farms.'
      ],
      answer: 2,
      hint: 'Compare the dry-year and wet-year results.',
      why: [
        'In the wet year, both varieties yielded about the same, so the advantage is not universal.',
        'The trial measured yield and protein, not long-term health effects in people.',
        'Correct: the edited rice yielded more only in the dry years. In the wet year the yields matched.',
        'Whether to ban a crop is a policy decision, not a conclusion drawn from these data.'
      ],
      explain: 'The edited rice beat the standard rice in **dry years** (2.9 vs. 2.1 tons per hectare) but matched it in the **wet year** (about 4.0 each). The data support an advantage under drought only. They say nothing about lifelong safety, and banning a variety is a value decision.'
    },
    {
      type: 'mc',
      skill: 'Evaluate biotechnology claims and evidence',
      stimulus: '**Practice advertisement (invented):** “Our DNA-matched diet plan is scientifically proven! We tested a cheek swab from 8 customers, designed a meal plan for each one, and all 8 lost weight in a month.”',
      stem: 'What is the biggest weakness in the evidence for this claim?',
      choices: [
        'The sample is very small, and there was no control group of similar dieters without DNA matching.',
        'DNA cannot be collected from a cheek swab.',
        'Weight cannot be measured accurately enough to show a change.',
        'The customers’ DNA probably changed during the diet.'
      ],
      answer: 0,
      hint: 'If these 8 people had dieted without the DNA test, might they also have lost weight?',
      why: [
        'Correct: with only 8 people and no comparison group, the weight loss could come from dieting alone.',
        'Cheek swabs are a common, real way to collect DNA.',
        'Scales measure weight easily. The problem is what caused the change.',
        'A diet does not change a person’s DNA sequence, and this does not explain the flaw in the test.'
      ],
      explain: 'The claim credits **DNA matching**, but any meal plan might help people lose weight. Without a **control group** of similar people on an ordinary diet, and with only **8 people**, the trial cannot show that the DNA part made any difference.'
    },
    {
      type: 'dropdown',
      skill: 'Evaluate biotechnology claims and evidence',
      stem: 'Putting a working gene into a patient’s cells to treat an inherited disorder is [[0]]. Reading a person’s DNA to check for a disease-linked allele is [[1]]. Inserting a pest-resistance gene into corn DNA produces a [[2]].',
      blanks: [
        { options: ['gene therapy', 'genetic testing', 'vaccination'], answer: 0 },
        { options: ['gene therapy', 'genetic testing', 'vaccination'], answer: 1 },
        { options: ['clone', 'hybrid made by cross-pollination', 'genetically modified (GMO) crop'], answer: 2 }
      ],
      hint: 'Which technique changes cells, which one only reads DNA, and which one adds a gene to a crop?',
      explain: 'Adding a working gene to treat a disorder is **gene therapy**. Reading DNA for a particular allele is **genetic testing**. Placing a new gene directly into a crop’s DNA creates a **genetically modified (GMO) crop**. Cross-pollination only mixes genes the plants already have.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-evolution
  // ---------------------------------------------------------------------------
  P('s-evolution', [
    {
      type: 'mc',
      skill: 'Explain natural selection and population change',
      stimulus: `**Practice field study (invented data): Guppies in two streams**

| Stream | Predator fish present? | Brightly colored males, Year 0 | Brightly colored males, Year 5 |
|---|---|---:|---:|
| Stream 1 | Many | 60% | 22% |
| Stream 2 | None | 58% | 71% |

Guppies produce several generations each year.`,
      stem: 'Which explanation best accounts for the change in Stream 1?',
      choices: [
        'Male guppies in Stream 1 chose to become duller to avoid predators.',
        'Predators caught more bright males, so dull males left more offspring.',
        'The predator fish caused mutations that made the guppies duller.',
        'Both streams changed by chance alone, so selection played no part.'
      ],
      answer: 1,
      hint: 'Which males were easiest for predators to see, and which ones survived to reproduce?',
      why: [
        'Individuals cannot choose their inherited color. The population changed over generations.',
        'Correct: bright males were spotted and eaten more often, so alleles for dull color became more common.',
        'Predators do not cause the mutations. The variation in color already existed.',
        'The streams changed in opposite directions that match where predators live, which points to selection.'
      ],
      explain: 'Color already **varied** among the guppies. In Stream 1, predators removed more of the easy-to-see bright males, so **dull males survived and reproduced more**. Over many generations the share of bright males fell from 60% to 22%. Stream 2, with no predators, did not change in that direction.'
    },
    {
      type: 'fill',
      skill: 'Explain natural selection and population change',
      stimulus: `**Practice lake study (invented data).** Before shell-crushing crabs entered a lake, the average shell thickness of its snails was **1.2 mm**. Ten years later, a biologist measures five snails from the surviving population:

| Snail | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| Shell thickness (mm) | 1.6 | 1.8 | 1.5 | 1.7 | 1.9 |`,
      stem: 'How many millimeters thicker is the average shell of the five measured snails than the average before the crabs arrived?',
      answer: [0.5, '.5'],
      tol: 0.001,
      unit: 'mm',
      hint: 'Find the mean of the five measurements, then subtract 1.2.',
      explain: 'Mean = (1.6 + 1.8 + 1.5 + 1.7 + 1.9) ÷ 5 = 8.5 ÷ 5 = **1.7 mm**. Difference: 1.7 − 1.2 = **0.5 mm**. Snails with thicker shells were harder for crabs to crush, so they survived and passed on the trait.'
    },
    {
      type: 'mc',
      skill: 'Explain natural selection and population change',
      stimulus: 'A storm washes a floating log carrying 12 lizards onto an empty island. By chance, most of these 12 carry an allele for striped skin that is rare on the mainland. Many generations later, most lizards on the island are striped, although stripes give no survival advantage there.',
      stem: 'Which process best explains why striped lizards are common on the island?',
      choices: [
        'Natural selection, because predators on the island prefer plain lizards',
        'The lizards grew stripes during their lives and passed them to their young',
        'The storm caused mutations that produced the stripe allele',
        'Genetic drift, because a small group by chance carried an unusual mix of alleles'
      ],
      answer: 3,
      hint: 'The passage says stripes give no survival advantage. What role did chance play?',
      why: [
        'The passage gives no predator preference, and stripes give no advantage.',
        'Traits that develop during a lifetime are not inherited, and stripe color is set by alleles.',
        'The stripe allele already existed on the mainland before the storm.',
        'Correct: a small founding group happened to carry many stripe alleles, and chance, not advantage, shaped the population.'
      ],
      explain: 'Only 12 lizards started the island population, and by chance they carried an uncommon allele. A random change in allele frequency in a small population is **genetic drift**. No selection is needed, because stripes gave no advantage.'
    },
    {
      type: 'dropdown',
      skill: 'Explain natural selection and population change',
      stimulus: 'Field mice live on pale, sandy soil where owls hunt at night. Some mice have light fur and some have dark fur.',
      stem: 'Fur color among the mice varies [[0]]. Owls spot dark mice more easily, so light mice [[1]]. Over many generations, the share of light-furred mice in the population [[2]].',
      blanks: [
        { options: ['because mice choose their color', 'because of inherited genetic differences', 'only after owls arrive'], answer: 1 },
        { options: ['survive and reproduce more often', 'grow lighter fur during their lives', 'stop reproducing'], answer: 0 },
        { options: ['decreases', 'stays the same', 'increases'], answer: 2 }
      ],
      hint: 'Follow the steps: variation, selection, then more offspring from the survivors.',
      explain: 'Natural selection needs **inherited variation**, which already exists among the mice. Owls remove more dark mice, so **light mice survive and reproduce more often**. Their alleles spread, and the share of light mice **increases** over generations.'
    },
    {
      type: 'mc',
      skill: 'Interpret evidence for evolution and trees',
      stimulus: `**Shared traits table** (✓ = trait present)

| Animal | Backbone | Jaws | Four limbs | Shelled egg laid on land | Hair |
|---|:---:|:---:|:---:|:---:|:---:|
| Lamprey | ✓ | | | | |
| Trout | ✓ | ✓ | | | |
| Frog | ✓ | ✓ | ✓ | | |
| Lizard | ✓ | ✓ | ✓ | ✓ | |
| Mouse | ✓ | ✓ | ✓ | ✓ | ✓ |

Mammals such as the mouse develop inside a set of protective membranes that evolved from this type of egg, so they are counted as having the trait.`,
      stem: 'Based on the shared traits, which animal is most closely related to the lizard?',
      choices: ['Mouse', 'Frog', 'Trout', 'Lamprey'],
      answer: 0,
      hint: 'Count how many traits each animal shares with the lizard.',
      why: [
        'Correct: the mouse shares all four of the lizard’s traits, more than any other animal.',
        'The frog shares three traits but lacks the shelled egg.',
        'The trout shares only a backbone and jaws.',
        'The lamprey shares only a backbone, so it branched off earliest.'
      ],
      explain: 'The lizard has four traits: backbone, jaws, four limbs and a shelled egg. The **mouse** shares all four, the frog three, the trout two and the lamprey one. Sharing more inherited traits points to a **more recent common ancestor**.'
    },
    {
      type: 'multi',
      skill: 'Interpret evidence for evolution and trees',
      stimulus: '**Homologous structures** share an inherited bone plan from a common ancestor, even when they are used for different jobs. **Analogous structures** do a similar job but are built differently and do not come from a shared ancestral structure.',
      stem: 'Which pairs are **homologous** structures? Select all that apply.',
      choices: [
        'A moth’s wing and a hummingbird’s wing',
        'A penguin’s flipper and a horse’s front leg',
        'A beetle’s hard wing cover and a turtle’s shell',
        'A frog’s front leg and a lizard’s front leg',
        'A dog’s front leg and a seal’s front flipper'
      ],
      answer: [1, 3, 4],
      hint: 'Ask whether both structures contain the same set of limb bones.',
      why: [
        'Both are used for flight, but an insect wing has no bones. They are analogous.',
        'Correct: both are vertebrate forelimbs built on the same bone plan.',
        'Both protect the animal, but an insect’s wing cover and a reptile’s shell are built differently. They are analogous.',
        'Correct: both are vertebrate forelimbs with the same arrangement of bones.',
        'Correct: a seal’s flipper contains the same arm and finger bones as a dog’s leg.'
      ],
      explain: 'The penguin, horse, frog, lizard, dog and seal limbs are all **vertebrate forelimbs** with the same basic bones, so those pairs are **homologous**. Insect wings and wing covers have no bones, so pairing them with bird wings or turtle shells gives **analogous** structures that share only a job.'
    },
    {
      type: 'mc',
      skill: 'Interpret evidence for evolution and trees',
      stimulus: `**Practice cliff profile (invented layers; undisturbed)**

| Layer | Position | Fossils found |
|---|---|---|
| 1 | Top | Small mammal teeth |
| 2 | Upper middle | Ferns and small reptile bones |
| 3 | Lower middle | Trilobites |
| 4 | Bottom | No fossils |`,
      stem: 'Which conclusion is best supported by the cliff profile?',
      choices: [
        'The mammals in Layer 1 lived before the trilobites in Layer 3.',
        'The trilobite fossils are the youngest fossils in the cliff.',
        'The trilobites in Layer 3 lived earlier than the reptiles in Layer 2.',
        'All of these organisms lived at the same time, because they are in one cliff.'
      ],
      answer: 2,
      hint: 'In undisturbed layers, which ones formed first?',
      why: [
        'Layer 1 is on top, so it is the youngest layer. Its mammals lived after the trilobites.',
        'Layer 3 lies below Layers 1 and 2, so its fossils are older, not younger.',
        'Correct: lower layers are older, so the trilobites came before the reptiles above them.',
        'Different layers formed at different times, so the fossils show a sequence of ages.'
      ],
      explain: 'In undisturbed rock, **deeper layers are older**. Layer 3 (trilobites) lies below Layer 2 (reptiles), which lies below Layer 1 (mammals). So the order of appearance is trilobites, then reptiles, then mammals.'
    },
    {
      type: 'mc',
      skill: 'Interpret evidence for evolution and trees',
      stimulus: `**Comparison of one protein that is 104 amino acids long** (approximate values)

| Species | Amino acids that differ from the human protein |
|---|---:|
| Chimpanzee | 0 |
| Rhesus monkey | 1 |
| Dog | 11 |
| Chicken | 13 |
| Baker’s yeast | 44 |`,
      stem: 'Which conclusion is best supported by the table?',
      choices: [
        'Humans and yeast share no common ancestor, because 44 amino acids differ.',
        'Humans evolved from chimpanzees, because their proteins are identical.',
        'Dogs and chickens are equally related to humans, since both differ by more than 10.',
        'Humans share a more recent common ancestor with rhesus monkeys than with dogs.'
      ],
      answer: 3,
      hint: 'Fewer differences mean a more recent common ancestor.',
      why: [
        'Even yeast matches 60 of the 104 amino acids, which supports a very distant shared ancestor.',
        'Identical proteins show close kinship from a recent common ancestor, not that one living species came from the other.',
        'The dog differs by 11 and the chicken by 13. The numbers are close but not equal, and they still rank the relationships.',
        'Correct: the rhesus monkey differs by 1 amino acid and the dog by 11, so the monkey is more closely related to humans.'
      ],
      explain: 'Species that split from a common ancestor more recently have had less time to build up differences. The rhesus monkey (1 difference) is **more closely related** to humans than the dog (11). Living species are relatives that share ancestors, not ancestors of each other.'
    }
  ]);

  // ---------------------------------------------------------------------------
  // s-ecosystems
  // ---------------------------------------------------------------------------
  const meadowWeb = `**Practice meadow food web** (each arrow points from the organism eaten to the organism that eats it)

- Grass → Grasshopper
- Grass → Rabbit
- Grasshopper → Frog
- Frog → Snake
- Rabbit → Snake
- Snake → Hawk
- Rabbit → Hawk`;

  P('s-ecosystems', [
    {
      type: 'mc',
      skill: 'Trace food webs and the 10% energy rule',
      stimulus: `**Practice kelp forest food web** (each arrow points from the organism eaten to the organism that eats it)

- Kelp → Sea urchin
- Kelp → Snail
- Sea urchin → Sea otter
- Snail → Crab
- Crab → Sea otter`,
      stem: 'If hunting removes all the sea otters from this kelp forest, which change is most likely to follow first?',
      choices: [
        'Kelp increases, because sea otters no longer eat the kelp.',
        'Sea urchins decrease, because they lose their food source.',
        'Sea urchins increase and graze away more kelp.',
        'Snails disappear, because sea otters were their main food.'
      ],
      answer: 2,
      hint: 'Follow the arrows that lead into the sea otter. What do otters eat?',
      why: [
        'No arrow runs from kelp to sea otter, so otters do not eat kelp.',
        'Urchins eat kelp, not otters. Losing otters removes a predator, not their food.',
        'Correct: with their predator gone, urchins multiply and eat more kelp.',
        'Snails are eaten by crabs, and the arrows show that otters do not eat snails directly.'
      ],
      explain: 'Sea otters eat sea urchins and crabs. Without otters, **sea urchins multiply** and eat more **kelp**, so the kelp declines. Removing a top predator can affect producers two steps down the food chain.'
    },
    {
      type: 'fill',
      skill: 'Trace food webs and the 10% energy rule',
      stimulus: `**Practice pond energy data (invented)**

| Level | Energy stored |
|---|---:|
| Producers (algae and pond plants) | 18,000 kcal |
| Primary consumers (snails and insect larvae) | 1,620 kcal |`,
      stem: 'What percent of the producers’ energy reached the primary consumers?',
      answer: [9, '9%'],
      unit: '%',
      hint: 'Divide the primary consumers’ energy by the producers’ energy, then convert to a percent.',
      explain: '1,620 ÷ 18,000 = 0.09, or **9%**. That is close to the usual 10% rule. Most of the remaining energy was used for life processes or lost as heat.'
    },
    {
      type: 'multi',
      skill: 'Trace food webs and the 10% energy rule',
      stimulus: meadowWeb,
      stem: 'Which statements are supported by the food web? Select all that apply.',
      choices: [
        'Rabbits and grasshoppers are both primary consumers.',
        'Hawks get energy that came from grass through more than one food chain.',
        'The arrow Snake → Hawk means that snakes eat hawks.',
        'The grass holds more total stored energy than all the hawks.',
        'Frogs are producers because they eat insects.'
      ],
      answer: [0, 1, 3],
      hint: 'Trace each chain that starts at the grass. Remember which way the arrows point.',
      why: [
        'Correct: both eat grass, a producer, so both are primary consumers.',
        'Correct: Grass → Rabbit → Hawk and Grass → Rabbit → Snake → Hawk both carry energy to hawks.',
        'Arrows point toward the eater, so hawks eat snakes.',
        'Correct: only about 10% of energy passes to each higher level, so producers hold the most.',
        'Producers make their own food. A frog eats grasshoppers, which makes it a secondary consumer.'
      ],
      explain: 'Rabbits and grasshoppers eat grass, so they are **primary consumers**. Hawks receive grass energy through several chains, such as Grass → Rabbit → Hawk. Because about 90% of energy is lost at each step, **producers hold far more energy** than top predators. Arrows show the direction energy flows, toward the eater.'
    },
    {
      type: 'mc',
      skill: 'Analyze carrying capacity, symbiosis, and cycles',
      stimulus: `**Practice pond fish counts (invented data).** A pond is stocked with 40 fish in Year 1. A drought in Year 8 shrinks the pond to about half its usual volume, and it stays small afterward.

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Fish | 40 | 95 | 180 | 240 | 255 | 250 | 252 | 190 | 130 | 128 |`,
      stem: 'Which statement best explains the pattern in the fish counts?',
      choices: [
        'The carrying capacity stayed about 250 fish after the drought.',
        'The carrying capacity was about 250 fish until the drought cut space and resources, lowering it.',
        'The fish population fell because the fish reached their maximum lifespan in Year 8.',
        'Without the drought, the population would have kept growing year after year.'
      ],
      answer: 1,
      hint: 'Where did the counts level off before Year 8, and where after?',
      why: [
        'After the drought the counts leveled off near 130, not 250.',
        'Correct: the counts leveled near 250, then dropped and leveled near 130 once the pond shrank.',
        'The data link the drop to the drought. Nothing suggests that all the fish aged at once.',
        'The counts had already leveled off around 250 by Years 5 to 7, before the drought.'
      ],
      explain: 'From Years 5 to 7 the counts held steady near **250**. That was the pond’s **carrying capacity**. The drought halved the pond’s water, which cut space, oxygen and food, so the population fell and leveled off near **130**, a new, lower carrying capacity.'
    },
    {
      type: 'dropdown',
      skill: 'Analyze carrying capacity, symbiosis, and cycles',
      stimulus: `- **Pair 1:** Cattle egrets follow grazing cattle and eat the insects the cattle stir up. The cattle are not helped or harmed.
- **Pair 2:** A tapeworm lives in a dog’s intestine and absorbs digested food. The dog loses weight.
- **Pair 3:** Cleaner shrimp pick parasites from inside a fish’s mouth and eat them. The fish loses its parasites.`,
      stem: 'Pair 1 is [[0]]. Pair 2 is [[1]]. Pair 3 is [[2]].',
      blanks: [
        { options: ['mutualism', 'commensalism', 'parasitism'], answer: 1 },
        { options: ['mutualism', 'commensalism', 'parasitism'], answer: 2 },
        { options: ['mutualism', 'commensalism', 'parasitism'], answer: 0 }
      ],
      hint: 'For each pair, decide whether each partner is helped, harmed or unaffected.',
      explain: 'Egrets gain and cattle are unaffected (+/0), which is **commensalism**. The tapeworm gains and the dog is harmed (+/−), which is **parasitism**. The shrimp gets food and the fish gets cleaned (+/+), which is **mutualism**.'
    },
    {
      type: 'mc',
      skill: 'Analyze carrying capacity, symbiosis, and cycles',
      stimulus: `**Practice crop rotation trial (invented data).** Neither field received fertilizer this year.

| Field | Last year’s crop | Soil nitrate this spring | This year’s corn yield |
|---|---|---:|---:|
| 1 | Soybeans (roots have nodules with nitrogen-fixing bacteria) | 32 mg/kg | 9.8 tons per hectare |
| 2 | Corn | 18 mg/kg | 7.6 tons per hectare |`,
      stem: 'Which explanation best accounts for the higher corn yield in Field 1?',
      choices: [
        'The soybeans absorbed nitrogen gas through their leaves and released it from their roots.',
        'The soybeans added extra carbon dioxide to the soil, which corn roots absorbed.',
        'The corn in Field 1 fixed nitrogen from the air by itself.',
        'Bacteria in soybean root nodules converted N₂ into nitrates that stayed in the soil.'
      ],
      answer: 3,
      hint: 'What do nitrogen-fixing bacteria do, and what does the nitrate column show?',
      why: [
        'Plants cannot use nitrogen gas directly. Bacteria must convert it first.',
        'Plants take in CO₂ from the air through stomata. The data point to nitrate, not CO₂.',
        'Corn does not have nitrogen-fixing nodules. Field 2’s corn did not gain extra nitrate.',
        'Correct: the nodule bacteria fixed N₂ into nitrates, which raised soil nitrate to 32 mg/kg for this year’s corn.'
      ],
      explain: 'Nitrogen-fixing bacteria in soybean root nodules turn unusable **N₂ gas** into **nitrates**. Field 1’s soil held more nitrate (32 vs. 18 mg/kg), and corn uses nitrogen to build proteins and DNA, so it grew better (9.8 vs. 7.6 tons per hectare).'
    },
    {
      type: 'mc',
      skill: 'Explain ecological succession, niches, and invasive species',
      stimulus: `**Practice field log: an abandoned farm field**

| Years after farming stopped | Main plants observed |
|---:|---|
| 1 | Crabgrass and other weeds |
| 5 | Goldenrod, tall grasses and shrubs |
| 20 | Young pine trees |
| 60 | Mature oak and hickory forest |`,
      stem: 'Which statement best describes the changes in this field?',
      choices: [
        'Secondary succession, because soil was already present when farming stopped',
        'Primary succession, because the first plants to grow were weeds',
        'Primary succession, because the forest took decades to develop',
        'Not succession, because the plant community kept changing over time'
      ],
      answer: 0,
      hint: 'What was the field’s starting surface, bare rock or existing soil?',
      why: [
        'Correct: an abandoned farm still has its soil, so plants return quickly in secondary succession.',
        'Primary succession starts on bare rock with lichens and mosses, not with weeds in existing soil.',
        'Primary succession takes centuries just to form soil. Sixty years to a forest is fast because soil was already there.',
        'Succession is exactly this series of community changes over time.'
      ],
      explain: 'Farm soil remained when farming stopped, so this is **secondary succession**. Weeds came first, then shrubs, then pines, and finally a mature oak and hickory forest, the **climax community**. It happened in decades rather than centuries because no new soil had to form.'
    },
    {
      type: 'dropdown',
      skill: 'Explain ecological succession, niches, and invasive species',
      stimulus: `**Practice pond survey (invented data).** A non-native floating plant, called Species X here, was dumped into a pond from a home aquarium. Its home region has insects and diseases that feed on it, but the pond has none.

| Measurement | Before Species X | 4 years later |
|---|---:|---:|
| Pond surface covered by Species X | 0% | 85% |
| Light reaching 1 m below the surface | 70% | 8% |
| Native underwater plant species | 12 | 3 |`,
      stem: 'Species X spread rapidly because it arrived without its [[0]]. Its floating mats block [[1]] from reaching the native underwater plants. By taking over their role and resources, Species X pushes native plants out of their [[2]].',
      blanks: [
        { options: ['producers', 'natural predators and diseases', 'decomposers'], answer: 1 },
        { options: ['oxygen gas', 'sunlight', 'nitrogen gas'], answer: 1 },
        { options: ['niche', 'biosphere', 'climax community'], answer: 0 }
      ],
      hint: 'Use the passage for the first blank and the light row of the table for the second.',
      explain: 'In the pond, Species X has none of the **natural predators and diseases** that control it at home, so it covers 85% of the surface. The mats cut the **sunlight** reaching 1 m below the surface from 70% to 8%, which starves native plants. The invader takes over their **niche**, and native species drop from 12 to 3.'
    }
  ]);
})();
