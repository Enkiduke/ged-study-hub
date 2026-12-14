/* Science Unit 2: Life Science */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  // =========================================================================
  // 1. s-cells — Cells: Structure and Function (20m)
  // =========================================================================
  const cellCompareFig = (function () {
    let s = '<rect width="470" height="232" fill="#fff"/>';
    // Animal cell (left)
    s += F.text(115, 20, 'Animal Cell (Eukaryote)', { size: 13, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += '<ellipse cx="115" cy="118" rx="88" ry="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>';
    s += '<circle cx="100" cy="108" r="24" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.8"/>';
    s += F.text(100, 112, 'Nucleus', { size: 11, weight: 700, anchor: 'middle' });
    // Mitochondria (animal)
    s += '<ellipse cx="156" cy="96" rx="16" ry="9" fill="#fed7aa" stroke="#ea580c" stroke-width="1.6"/>';
    s += '<path d="M144 96 Q150 91 156 96 Q162 101 168 96" fill="none" stroke="#9a3412" stroke-width="1.2"/>';
    s += F.text(158, 82, 'Mitochondrion', { size: 11, anchor: 'middle', color: '#9a3412', weight: 700 });
    // Small vacuole + ribosomes
    s += '<circle cx="64" cy="148" r="11" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>';
    s += F.text(64, 171, 'Small vacuole', { size: 11, anchor: 'middle', color: '#0369a1' });
    s += '<circle cx="145" cy="142" r="3" fill="#475569"/><circle cx="153" cy="148" r="3" fill="#475569"/>';
    s += F.text(152, 163, 'Ribosomes', { size: 11, anchor: 'middle', color: '#475569' });
    s += F.text(115, 208, 'Cell membrane (outer boundary)', { size: 11, anchor: 'middle', color: '#1d4ed8' });

    // Plant cell (right)
    s += F.text(350, 20, 'Plant Cell (Eukaryote)', { size: 13, weight: 700, anchor: 'middle', color: '#15803d' });
    s += '<rect x="256" y="38" width="188" height="156" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="3.2"/>';
    s += '<rect x="264" y="46" width="172" height="140" rx="10" fill="#f0fdf4" stroke="#2563eb" stroke-width="1.8"/>';
    // Large central vacuole
    s += '<rect x="336" y="72" width="76" height="84" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>';
    s += F.text(374, 111, 'Large', { size: 11, weight: 700, anchor: 'middle', color: '#0369a1' });
    s += F.text(374, 125, 'vacuole', { size: 11, weight: 700, anchor: 'middle', color: '#0369a1' });
    // Nucleus (plant)
    s += '<circle cx="298" cy="84" r="20" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.8"/>';
    s += F.text(298, 88, 'Nucleus', { size: 11, weight: 700, anchor: 'middle' });
    // Chloroplast
    s += '<ellipse cx="296" cy="136" rx="18" ry="10" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>';
    s += F.text(296, 158, 'Chloroplast', { size: 11, weight: 700, anchor: 'middle', color: '#15803d' });
    // Mitochondrion (plant)
    s += '<ellipse cx="364" cy="171" rx="15" ry="8" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>';
    s += F.text(398, 175, 'Mitochondrion', { size: 11, anchor: 'start', color: '#9a3412', weight: 700 });
    s += F.text(350, 210, 'Rigid cell wall + inner membrane', { size: 11, anchor: 'middle', color: '#15803d' });
    return F.fig(
      F.svg(470, 232, 'Side-by-side comparison of an animal cell and a plant cell', s),
      '<strong>Both cells</strong> share a cell membrane, cytoplasm, nucleus, ribosomes, and mitochondria. <strong>Plant cells</strong> also have a rigid cell wall, chloroplasts, and one large central vacuole.'
    );
  })();

  const osmosisTable = `**Practice Lab Trial: Potato Strips in Salt Solutions (30 minutes)**

| Beaker | Solution | Start mass (g) | End mass (g) | Change (g) |
|---|---|---:|---:|---:|
| A | 0% salt (pure water) | 10.0 | 11.4 | +1.4 |
| B | 0.9% salt (matches cell interior) | 10.0 | 10.0 | 0.0 |
| C | 5.0% salt (concentrated salt water) | 10.0 | 8.3 | −1.7 |`;

  const cellStr = 'Identify cell types and organelles';
  const cellTrans = 'Predict passive and active transport';

  L({
    id: 's-cells',
    guided: true,
    objectives: [
      'Distinguish prokaryotic and eukaryotic cells and identify plant and animal organelles',
      'Predict water and solute movement during passive and active transport'
    ],
    examples: {
      [cellStr]: 'Cell types and organelles',
      [cellTrans]: 'How materials cross the cell membrane'
    },
    body: `
      **Quick check** · A classroom microscope has a 10× eyepiece lens and a 40× objective lens. Total magnification equals eyepiece × objective. What is the total magnification?

      :::solution Check the multiplication
      10 × 40 = **400×**. Multiplying the two lens powers gives total magnification.
      :::

      You slice fresh cucumbers and sprinkle salt on them before dinner. Twenty minutes later, a puddle of liquid sits at the bottom of the bowl and the cucumber slices feel limp. Where did that water come from, and why did it move out of the cucumber?

      :::solution Think before reading on
      The liquid came from inside the cucumber cells. Keep reading to see how salt outside the cells pulls water across the cell membrane.
      :::

      ## Cell types and organelles

      A **cell** is the smallest living unit able to carry out life processes on its own. According to **cell theory**, all living organisms are made of cells, cells are the basic unit of structure and function in living things, and new cells form only from existing cells.

      Biologists sort cells into two main types based on how they hold their DNA. A **prokaryotic cell** (such as a bacterium) has no membrane-bound nucleus; its DNA floats in the **cytoplasm** (the jelly-like fluid filling the cell). A **eukaryotic cell** (found in plants, animals, fungi, and protists) keeps its DNA inside a membrane-bound **nucleus** and contains **organelles**—tiny specialized compartments that divide up the cell's work.

      Even inside one person, a nerve cell looks completely different from a skin cell. They still carry the **exact same DNA**; each cell simply switches on a different set of genes for its job.

      ${cellCompareFig}

      Each organelle handles a specific job:

      - **Cell membrane**: thin, flexible outer barrier that controls what enters and leaves the cell.
      - **Cytoplasm** and **ribosomes**: cytoplasm holds organelles in place; ribosomes build proteins.
      - **Nucleus**: stores DNA and coordinates cell activities in eukaryotes.
      - **Mitochondria**: break down sugar to release usable cellular energy (**ATP**) in *both* plant and animal cells.
      - **Vacuoles**: store water and nutrients (small and scattered in animal cells; one large central sac in plant cells).
      - **Chloroplasts** and **cell wall** (plants and algae, not animals): chloroplasts capture sunlight to make sugar, and the tough outer cell wall supports and protects the cell.

      :::example Comparing a leaf cell and a muscle cell
      A student looks at a green maple leaf cell and asks, “Does a leaf cell need mitochondria if it already has chloroplasts?”
      **Yes.** Chloroplasts capture light to *make* sugar, much like a kitchen baking bread. Mitochondria *release* usable ATP energy from that sugar so the plant cell can grow, repair itself, and pump minerals—even in the dark or underground in roots.
      :::

      If you watch the video, listen for which organelles appear in *both* plant and animal cells and which belong only to plants.

      {{video}}

      {{check:0}}

      {{check:1}}

      {{check:2}}

      ## How materials cross the cell membrane

      Every cell stays alive by moving water, nutrients, and wastes across its **selectively permeable** membrane—a barrier that lets some particles pass while blocking others. Moving substances works in two ways: **passive transport** requires no cell energy because particles spread from **higher to lower** concentration, whereas **active transport** burns cellular energy (**ATP**) to pump particles the opposite way, from **lower to higher** concentration.

      Two forms of passive transport show up often on the GED Science test:

      - **Diffusion**: dissolved particles (like oxygen or perfume scent) spread from where they are crowded to where they are less crowded.
      - **Osmosis**: water diffuses across a membrane toward the side with a **higher solute concentration** (more dissolved salt or sugar, meaning fewer free water molecules per unit volume).

      ${osmosisTable}

      :::example Predicting potato mass change in salt water
      In the practice table above, potato cells start near 0.9% salt inside. In **Beaker A** (0% salt), the outside has less salt and *more* free water, so water moves **into** the potato cells and mass rises from 10.0 g to 11.4 g. In **Beaker C** (5.0% salt), the outside is saltier than the cells, so water moves **out** toward the higher salt concentration and mass drops to 8.3 g.
      :::

      {{check:3}}

      {{check:4}}

      Now return to the salted cucumbers from the start of the lesson. Sprinkling salt on the outside creates a high solute concentration outside the cucumber cells, so water moves **out** of the cells by **osmosis** into the bowl, leaving the slices limp.
    `,
    checks: [
      {
        type: 'drag',
        skill: cellStr,
        stem: 'Sort each cell part into the correct group.',
        items: ['Nucleus', 'Mitochondria', 'Cell membrane', 'Chloroplast', 'Rigid cell wall'],
        targets: [
          { label: 'Both plant and animal cells', answer: [0, 1, 2] },
          { label: 'Plant cells (not animal cells)', answer: [3, 4] }
        ],
        hint: 'Ask which structures are needed to make food from sunlight and give stiff box-like support.',
        explain: 'Both plant and animal cells are eukaryotic, so both have a **nucleus**, **mitochondria**, and a **cell membrane**. Only plant cells have **chloroplasts** and a rigid **cell wall**.'
      },
      {
        type: 'mc',
        skill: cellStr,
        stem: 'An underground onion root cell has no chloroplasts because it grows in total darkness. How does this root cell get usable ATP energy for growth?',
        choices: [
          'Its mitochondria break down sugars delivered from the leaves to make ATP.',
          'Its cell wall converts soil minerals directly into ATP.',
          'Root cells do not need ATP because they do not move.',
          'Its large vacuole performs photosynthesis without light.'
        ],
        answer: 0,
        hint: 'Which organelle releases usable ATP energy in all eukaryotic cells, including plants?',
        coach: [
          null,
          'The cell wall gives structural support; it does not produce ATP.',
          'Every living cell uses ATP for transport, growth, and repair, even if it stays in place.',
          'Vacuoles store water and nutrients; photosynthesis requires light and chloroplasts.'
        ],
        explain: 'Plant cells contain **mitochondria** in addition to chloroplasts. Roots rely on mitochondria to convert sugars sent from the leaves into ATP.'
      },
      {
        type: 'mc',
        skill: cellStr,
        stem: 'After viewing cheek cells and muscle cells from the same person under a microscope, Jordan concludes, “These two cells must contain different DNA because they have different shapes.” What is wrong with Jordan’s conclusion?',
        choices: [
          'Cheek cells are prokaryotic, so they lack DNA.',
          'Muscle cells have no nucleus to store DNA.',
          'Body cells from the same organism share the same DNA, but activate different genes.',
          'Only plant cells keep the same DNA across different tissues.'
        ],
        answer: 2,
        hint: 'Do specialized cells in one body carry different genes, or turn different genes on and off?',
        coach: [
          'Human cheek cells are eukaryotic and have a clear nucleus containing DNA.',
          'Muscle cells are eukaryotic and often have one or even multiple nuclei.',
          null,
          'Both plants and animals specialize cells by activating different subsets of the same genome.'
        ],
        explain: 'Nearly all body cells in an organism carry the **same DNA**; specialization happens because each cell type turns on different genes.'
      },
      {
        type: 'dropdown',
        skill: cellTrans,
        stimulus: osmosisTable,
        contextInLesson: true,
        stem: 'Using the practice lab table, in **Beaker C** (5.0% salt), water moved [[0]] the potato cells by osmosis, causing the potato strips to [[1]] mass.',
        blanks: [
          { options: ['out of', 'into', 'equally in and out of'], answer: 0 },
          { options: ['gain', 'lose', 'keep the same'], answer: 1 }
        ],
        hint: 'Compare 5.0% salt outside with the 0.9% internal cell concentration. Water moves toward the higher solute concentration.',
        explain: 'Because 5.0% salt is more concentrated than the potato interior, water moved **out of** the cells toward the saltier solution, so the strips **lost** 1.7 g of mass.'
      },
      {
        type: 'mc',
        skill: cellTrans,
        stem: 'A nerve cell pumps sodium ions out of the cell, even though the sodium concentration is already higher outside than inside. Which process moves these ions, and why?',
        choices: [
          'Osmosis, because water always carries ions toward lower concentration',
          'Diffusion, because particles naturally move from lower to higher concentration',
          'Passive transport, because the cell membrane blocks sodium',
          'Active transport, because moving from lower to higher concentration requires ATP energy'
        ],
        answer: 3,
        hint: 'Notice the direction: from *lower* concentration inside to *higher* concentration outside.',
        coach: [
          'Osmosis is the movement of water, not pumped sodium ions.',
          'Diffusion moves particles from *higher* to *lower* concentration without energy.',
          'Passive transport cannot push particles uphill from low to high concentration.',
          null
        ],
        explain: 'Pumping ions from lower concentration to higher concentration goes against the natural gradient, so it is **active transport** and requires **ATP**.'
      }
    ],
    keyPoints: [
      'Prokaryotes have no nucleus; eukaryotes have a nucleus and membrane-bound organelles.',
      'Plant cells have BOTH chloroplasts (make sugar) and mitochondria (release ATP), plus a cell wall and large central vacuole.',
      'Passive transport (diffusion, osmosis) moves particles from high to low concentration without ATP; osmosis moves water toward higher solute concentration.',
      'Active transport uses ATP energy to move particles from low to high concentration.'
    ],
    quiz: [
      {
        type: 'mc',
        skill: cellStr,
        followUp: true,
        stem: 'A biologist examines two microbes from a pond. Microbe 1 has a cell wall and ribosomes, but no nucleus or mitochondria. Microbe 2 has a nucleus, chloroplasts, mitochondria, and a cell wall. How should the biologist classify them?',
        choices: [
          'Microbe 1 is a prokaryotic bacterium; Microbe 2 is a eukaryotic plant-like cell.',
          'Microbe 1 is a plant cell; Microbe 2 is a prokaryotic bacterium.',
          'Both are animal cells because both live in pond water.',
          'Both are prokaryotes because both have a cell wall.'
        ],
        answer: 0,
        hint: 'Check which microbe has a membrane-bound nucleus and which lacks a nucleus.',
        coach: [
          null,
          'Microbe 1 has no nucleus, so it cannot be a eukaryotic plant cell.',
          'Animal cells have nuclei and lack cell walls and chloroplasts.',
          'Prokaryotes lack a nucleus and mitochondria; Microbe 2 has both.'
        ],
        explain: 'Lacking a nucleus and mitochondria identifies **Microbe 1 as prokaryotic**. Having a nucleus, chloroplasts, mitochondria, and a cell wall identifies **Microbe 2 as a plant-like eukaryote**.'
      },
      {
        type: 'fill',
        skill: cellStr,
        stimulus: `**Practice Lab Identification Table**

| Sample | Nucleus | Cell Wall | Chloroplasts | Mitochondria |
|---|---|---|---|---|
| Cell 1 | Yes | Yes | Yes | Yes |
| Cell 2 | No | Yes | No | No |
| Cell 3 | Yes | No | No | Yes |`,
        stem: 'Based on the practice table, which cell number (1, 2, or 3) is most likely an **animal** cell? Cell [[0]]',
        answer: [3],
        hint: 'An animal cell is eukaryotic (has a nucleus and mitochondria) but lacks a cell wall and chloroplasts.',
        explain: '**Cell 3** has a nucleus and mitochondria, and no cell wall or chloroplasts—matching an animal cell. (Cell 1 is a plant cell; Cell 2 is a prokaryote.)'
      },
      {
        type: 'mc',
        skill: cellTrans,
        followUp: true,
        stimulus: 'In a practice experiment, a sealed dialysis bag containing 10% sugar water (and 90% water) is weighed at 50.0 g and placed into a beaker of pure distilled water (0% sugar, 100% water). The bag lets water pass through, but blocks sugar.',
        prediction: 'Before looking at the choices, predict whether the bag will gain mass, lose mass, or stay at 50.0 g—and state which direction water moves.',
        predictionHint: 'Compare the sugar concentration inside the bag (10%) with the pure water outside (0%).',
        stem: 'What happens to the mass of the dialysis bag after sitting in pure water?',
        choices: [
          'Mass decreases because sugar leaks out into the beaker.',
          'Mass stays at 50.0 g because water cannot cross the bag.',
          'Mass increases because water moves by osmosis into the 10% sugar bag.',
          'Mass decreases because water moves out toward the pure water.'
        ],
        answer: 2,
        hint: 'Water moves by osmosis toward the side with more dissolved solute (sugar).',
        coach: [
          'The prompt states the bag blocks sugar, so sugar cannot leave.',
          'Water can pass freely through the dialysis membrane.',
          null,
          'Water moves toward *higher* solute concentration (10% sugar), not toward 0% sugar.'
        ],
        explain: 'Because the bag has higher solute concentration (10% sugar) and sugar cannot cross, water moves **into** the bag by osmosis, increasing its mass.'
      },
      {
        type: 'mc',
        skill: cellTrans,
        stem: 'A hospital patient receives an IV fluid that is mistakenly far saltier than normal blood plasma. Soon, red blood cells shrink and wrinkle. Why?',
        choices: [
          'Water diffuses out of the cells by osmosis toward the saltier IV fluid.',
          'Salt actively pumps water out of the red blood cells using plasma ATP.',
          'Red blood cells burst as water rushes inward.',
          'Mitochondria stop working, causing the cell wall to collapse.'
        ],
        answer: 0,
        hint: 'Where is the solute (salt) concentration higher—inside the blood cell or in the overly salty IV fluid?',
        coach: [
          null,
          'Osmosis is passive transport; dissolved salt does not spend ATP to pump water.',
          'Cells swell and burst only when placed in a solution *less* salty than their interior.',
          'Animal cells like red blood cells do not have a cell wall.'
        ],
        explain: 'Water leaves the red blood cells by **osmosis** toward the higher salt concentration outside, causing the cells to shrink.'
      },
      {
        type: 'dropdown',
        skill: cellStr,
        stem: 'Complete the comparison: [[0]] cells lack a membrane-bound nucleus, while eukaryotic cells use [[1]] to release ATP energy from sugars.',
        blanks: [
          { options: ['Prokaryotic', 'Plant', 'Animal'], answer: 0 },
          { options: ['chloroplasts', 'mitochondria', 'cell walls'], answer: 1 }
        ],
        hint: 'Think about which major group has no nucleus, and which organelle releases ATP in all eukaryotes.',
        explain: '**Prokaryotic** cells have no nucleus. All eukaryotic cells (plants, animals, fungi, protists) use **mitochondria** to release ATP.'
      },
      {
        type: 'mc',
        skill: cellTrans,
        stem: 'A student writes: “Active transport and diffusion are both passive because molecules move down a concentration gradient.” Which correction makes the statement accurate?',
        choices: [
          'Both processes require ATP, though diffusion uses less energy.',
          'Active transport moves water passively, while diffusion uses ATP.',
          'Diffusion moves molecules from low to high concentration without ATP.',
          'Diffusion goes high to low without ATP; active transport goes low to high with ATP.'
        ],
        answer: 3,
        hint: 'Check which process goes uphill (low to high) and needs ATP energy.',
        coach: [
          'Passive diffusion requires zero cellular ATP.',
          'Osmosis (passive diffusion of water) uses no ATP; active transport pumps solutes with ATP.',
          'Moving from low to high concentration is uphill and cannot happen passively.',
          null
        ],
        explain: '**Diffusion** is passive (high to low, no ATP), whereas **active transport** moves particles from low to high concentration using **ATP**.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: cellStr,
        stem: 'A baker’s yeast cell is examined under a lab microscope. It has a nucleus, a cell wall, and mitochondria, but no chloroplasts. Based on these structures, what can you conclude?',
        choices: [
          'It is a prokaryote because it has a rigid cell wall.',
          'It is an animal cell because it lacks green chloroplasts.',
          'It is a eukaryote that cannot photosynthesize and absorbs sugars.',
          'It cannot produce any ATP energy without chloroplasts.'
        ],
        answer: 2,
        hint: 'Check the nucleus (eukaryote vs prokaryote) and chloroplasts (photosynthesis).',
        coach: [
          'Having a membrane-bound nucleus makes it a eukaryote; bacteria are not the only cells with walls.',
          'Animal cells do not have cell walls.',
          null,
          'Mitochondria produce ATP from absorbed sugars even without chloroplasts.'
        ],
        explain: 'The nucleus shows yeast is **eukaryotic**, and lacking chloroplasts means it cannot photosynthesize—it breaks down absorbed sugars in its **mitochondria**.'
      },
      {
        type: 'mc',
        skill: cellStr,
        stem: 'Why does a human heart muscle cell contain thousands of mitochondria, while a resting skin surface cell contains far fewer?',
        choices: [
          'Heart muscle cells contain extra DNA inside their cell walls.',
          'Heart muscle cells need far more ATP energy to contract continuously.',
          'Skin cells use chloroplasts instead of mitochondria.',
          'Mitochondria store water for muscle tissue.'
        ],
        answer: 1,
        hint: 'Connect the job of mitochondria to what a beating heart muscle does nonstop.',
        coach: [
          'Human cells have no cell walls, and extra mitochondria reflect energy demand.',
          null,
          'Human skin cells do not contain chloroplasts.',
          'Vacuoles store water; mitochondria release ATP energy.'
        ],
        explain: 'Mitochondria produce **ATP**. Because heart muscle contracts nonstop, it needs far more mitochondria than a low-energy skin cell.'
      },
      {
        type: 'mc',
        skill: cellTrans,
        stem: 'Wilted celery stalks are placed overnight in a glass of plain tap water and become firm and crisp by morning. Which process caused this change?',
        choices: [
          'Active transport pumped salt out of the celery.',
          'Water evaporated out of the stalks into the glass.',
          'Chloroplasts converted tap water into cell walls.',
          'Water moved into the celery cells by osmosis, filling vacuoles.'
        ],
        answer: 3,
        hint: 'Compare the solute concentration inside celery cells with plain tap water.',
        coach: [
          'Plant firmness (turgor) comes from water pushing inside vacuoles, not pumping salt out.',
          'Losing water makes celery limp, not crisp.',
          'Tap water does not turn into cell walls; water inflates existing cells.',
          null
        ],
        explain: 'Plain water has a lower solute concentration than the celery cells, so water entered the cells by **osmosis**, refilling the central vacuoles and making the stalks crisp.'
      },
      {
        type: 'fill',
        skill: cellTrans,
        stimulus: `**Practice Osmosis Trial: Model Cells in Four Solutions**

| Tube | External sugar | Start mass (g) | End mass (g) |
|---|---|---:|---:|
| 1 | 0% | 20.0 | 24.5 |
| 2 | 5% | 20.0 | 20.0 |
| 3 | 15% | 20.0 | 16.8 |`,
        stem: 'In Tube 1, how many grams of water entered the model cell?',
        suffix: 'g',
        answer: [4.5],
        tol: 0.05,
        hint: 'Subtract the start mass from the end mass for Tube 1.',
        explain: '24.5 g − 20.0 g = **4.5 g** of water entered by osmosis.'
      }
    ]
  });

  // =========================================================================
  // 2. s-cell-processes — Photosynthesis, Respiration, and Cell Division (20m)
  // =========================================================================
  const cycleSvg = (function () {
    let s = '<rect width="470" height="205" fill="#fff"/>';
    // Chloroplast box (left)
    s += '<rect x="18" y="48" width="166" height="96" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>';
    s += F.text(101, 72, 'Chloroplast', { size: 13, weight: 700, anchor: 'middle', color: '#15803d' });
    s += F.text(101, 90, 'Photosynthesis', { size: 12, weight: 700, anchor: 'middle' });
    s += F.text(101, 108, 'Uses: CO₂ + H₂O + Light', { size: 11, anchor: 'middle', color: '#1b2533' });
    s += F.text(101, 126, 'Makes: Glucose + O₂', { size: 11, anchor: 'middle', color: '#15803d', weight: 700 });
    // Mitochondrion box (right)
    s += '<rect x="286" y="48" width="166" height="96" rx="14" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/>';
    s += F.text(369, 72, 'Mitochondrion', { size: 13, weight: 700, anchor: 'middle', color: '#c2410c' });
    s += F.text(369, 90, 'Cellular Respiration', { size: 12, weight: 700, anchor: 'middle' });
    s += F.text(369, 108, 'Uses: Glucose + O₂', { size: 11, anchor: 'middle', color: '#1b2533' });
    s += F.text(369, 126, 'Makes: CO₂ + H₂O + ATP', { size: 11, anchor: 'middle', color: '#c2410c', weight: 700 });
    // Top arrow (left -> right): Glucose + O2
    s += '<path d="M188 68 Q235 34 282 68" fill="none" stroke="#15803d" stroke-width="2.4"/>';
    s += F.arrowHead(284, 69, 0.8, 0.6, '#15803d', 8);
    s += F.text(235, 32, 'Glucose (C₆H₁₂O₆) + O₂', { size: 11.5, weight: 700, anchor: 'middle', color: '#15803d', halo: true });
    // Bottom arrow (right -> left): CO2 + H2O
    s += '<path d="M282 126 Q235 162 188 126" fill="none" stroke="#ea580c" stroke-width="2.4"/>';
    s += F.arrowHead(186, 125, -0.8, -0.6, '#ea580c', 8);
    s += F.text(235, 174, 'CO₂ + H₂O', { size: 11.5, weight: 700, anchor: 'middle', color: '#c2410c', halo: true });
    // Energy flow labels
    s += F.text(101, 24, 'Sunlight in ↓', { size: 11.5, weight: 700, anchor: 'middle', color: '#ca8a04' });
    s += F.text(369, 174, 'ATP energy released ↓', { size: 11.5, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    return F.fig(
      F.svg(470, 205, 'Cycle between photosynthesis in chloroplasts and cellular respiration in mitochondria', s),
      '<strong>Matter cycles, energy flows:</strong> photosynthesis stores light energy as glucose and O₂; respiration releases ATP and returns CO₂ and H₂O.'
    );
  })();

  const lightChart = F.fig(
    F.lineChart({
      title: 'Practice Lab Data: Light Intensity vs. Photosynthesis Rate',
      labels: ['1', '2', '3', '4', '5', '6'],
      values: [4, 11, 18, 22, 22, 22],
      ymin: 0,
      ymax: 25,
      ystep: 5,
      xlabel: 'Light intensity (units)',
      ylabel: 'O₂ bubbles per minute',
      colorTrend: true,
      notes: [
        { i: 1, text: 'rising', dx: -14, dy: -10, color: '#15803d' },
        { i: 3, text: 'plateaus at 22', dx: 18, dy: -12, color: '#475569' }
      ]
    }),
    '<strong>Practice data:</strong> From level 1 to 4, oxygen output climbs from 4 to 22 bubbles/min. From level 4 to 6, output stays flat at 22 because another factor (such as CO₂ or temperature) limits the rate.'
  );

  const divTable = `| Feature | Mitosis | Meiosis |
|---|---|---|
| Purpose | Growth and tissue repair | Produce sex cells (gametes) |
| Cell divisions | 1 division | 2 divisions |
| Daughter cells | 2 identical cells | 4 genetically varied cells |
| Chromosome count (human) | 46 → 46 (diploid, 2*n*) | 46 → 23 (haploid, *n*) |`;

  const plantSvg = (function () {
    let s = '<rect width="470" height="215" fill="#fff"/>';
    // Left panel: Leaf Stomata & Gas Exchange
    s += F.text(112, 18, 'Leaf Stomata & Guard Cells', { size: 12, weight: 700, anchor: 'middle', color: '#15803d' });
    // Upper leaf tissue + waxy cuticle
    s += '<rect x="18" y="34" width="190" height="8" fill="#fde68a" stroke="#ca8a04" stroke-width="1.2"/>';
    s += F.text(113, 30, 'Waxy cuticle (blocks excess evaporation)', { size: 10, anchor: 'middle', color: '#92400e' });
    s += '<rect x="18" y="42" width="190" height="46" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>';
    s += F.text(113, 62, 'Mesophyll cells', { size: 11, weight: 700, anchor: 'middle', color: '#15803d' });
    s += F.text(113, 76, '(chloroplasts run photosynthesis)', { size: 10, anchor: 'middle', color: '#166534' });
    // Lower epidermis with stoma gap in middle
    s += '<rect x="18" y="88" width="66" height="16" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/>';
    s += '<rect x="142" y="88" width="66" height="16" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/>';
    // Guard cells flanking stoma
    s += '<ellipse cx="92" cy="96" rx="10" ry="12" fill="#4ade80" stroke="#166534" stroke-width="1.6"/>';
    s += '<ellipse cx="134" cy="96" rx="10" ry="12" fill="#4ade80" stroke="#166534" stroke-width="1.6"/>';
    s += F.text(113, 99, 'Stoma', { size: 10, weight: 700, anchor: 'middle', color: '#1b2533' });
    s += F.text(56, 122, 'Guard cells', { size: 10.5, weight: 700, anchor: 'middle', color: '#166534' });
    // Arrows through stoma
    s += F.line(106, 152, 106, 114, '#2563eb', 2) + F.arrowHead(106, 112, 0, -1, '#2563eb', 6);
    s += F.text(98, 156, 'CO₂ in', { size: 10.5, weight: 700, anchor: 'end', color: '#2563eb' });
    s += F.line(120, 112, 120, 150, '#ea580c', 2) + F.arrowHead(120, 152, 0, 1, '#ea580c', 6);
    s += F.text(128, 154, 'O₂ + H₂O vapor out', { size: 10.5, weight: 700, anchor: 'start', color: '#ea580c' });
    s += F.text(128, 168, '(transpiration)', { size: 10, anchor: 'start', color: '#9a3412' });
    s += F.text(112, 198, 'Closed at drought to save water', { size: 10.5, anchor: 'middle', color: '#475569' });

    // Divider
    s += F.line(236, 14, 236, 202, '#e2e8f0', 1.4);

    // Right panel: Flower Reproductive Anatomy
    s += F.text(354, 18, 'Flower Parts (Reproduction)', { size: 12, weight: 700, anchor: 'middle', color: '#7c3aed' });
    // Petals (backdrop)
    s += '<ellipse cx="305" cy="84" rx="28" ry="44" fill="#fce7f3" stroke="#db2777" stroke-width="1.4" transform="rotate(-18 305 84)"/>';
    s += '<ellipse cx="385" cy="84" rx="28" ry="44" fill="#fce7f3" stroke="#db2777" stroke-width="1.4" transform="rotate(18 385 84)"/>';
    // Sepals at base
    s += '<polygon points="325,154 294,162 318,144" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>';
    s += '<polygon points="365,154 396,162 372,144" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>';
    // Central Pistil (female): Stigma -> Style -> Ovary with Ovule
    s += '<ellipse cx="345" cy="134" rx="20" ry="24" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>';
    s += '<circle cx="345" cy="136" r="8" fill="#fff" stroke="#a16207" stroke-width="1.4"/>';
    s += '<rect x="340" y="64" width="10" height="48" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>';
    s += '<ellipse cx="345" cy="60" rx="14" ry="7" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>';
    // Male Stamens (left & right): Filament + Anther
    s += F.line(320, 142, 306, 76, '#ea580c', 2);
    s += '<ellipse cx="306" cy="72" rx="9" ry="5" fill="#fdba74" stroke="#c2410c" stroke-width="1.5"/>';
    s += F.line(370, 142, 384, 76, '#ea580c', 2);
    s += '<ellipse cx="384" cy="72" rx="9" ry="5" fill="#fdba74" stroke="#c2410c" stroke-width="1.5"/>';
    // Labels
    s += F.text(286, 56, 'Anther', { size: 10.5, weight: 700, anchor: 'end', color: '#c2410c' });
    s += F.text(286, 68, '(pollen)', { size: 9.5, anchor: 'end', color: '#9a3412' });
    s += F.text(286, 108, 'Filament', { size: 10, anchor: 'end', color: '#c2410c' });
    s += F.text(276, 134, 'Stamen', { size: 10.5, weight: 700, anchor: 'end', color: '#9a3412' });
    s += F.text(345, 42, 'Stigma (catches pollen)', { size: 10.5, weight: 700, anchor: 'middle', color: '#a16207' });
    s += F.text(398, 96, 'Style', { size: 10, anchor: 'start', color: '#a16207' });
    s += F.text(398, 132, 'Ovary & Ovule', { size: 10.5, weight: 700, anchor: 'start', color: '#a16207' });
    s += F.text(398, 145, '(Pistil = female)', { size: 9.5, anchor: 'start', color: '#78350f' });
    s += F.text(345, 198, 'Pollination: anther → stigma; Fertilization in ovule', { size: 10.5, anchor: 'middle', color: '#475569' });
    return F.fig(
      F.svg(470, 215, 'Left: leaf cross-section showing waxy cuticle, mesophyll chloroplasts, guard cells, and stoma for CO2 intake and O2 plus water vapor transpiration. Right: flower anatomy labeling stamen (anther and filament) and pistil (stigma, style, ovary, and ovule).', s),
      '<strong>Left:</strong> Guard cells open leaf <strong>stomata</strong> for gas exchange (CO₂ in, O₂ out) and transpiration, and close in drought. <strong>Right:</strong> Pollen moves from the male <strong>stamen</strong> (anther) to the female <strong>pistil</strong> (stigma → style → ovary/ovule).'
    );
  })();

  const procEnergy = 'Compare photosynthesis and cellular respiration';
  const procLimit = 'Analyze limiting factors in photosynthesis';
  const procDiv = 'Compare mitosis and meiosis';
  const procPlant = 'Explain leaf stomata, plant tropisms, and flower reproduction';

  L({
    id: 's-cell-processes',
    guided: true,
    objectives: [
      'Trace inputs, outputs, and organelles of photosynthesis and cellular respiration',
      'Identify limiting factors on photosynthesis rate graphs',
      'Contrast mitosis and meiosis by purpose, cell count, and chromosome number',
      'Explain how leaf stomata regulate gas exchange and transpiration, classify plant tropisms, and trace flower pollination and fertilization'
    ],
    examples: {
      [procEnergy]: 'Photosynthesis and cellular respiration',
      [procLimit]: 'Limiting factors in photosynthesis',
      [procDiv]: 'Cell division: mitosis and meiosis',
      [procPlant]: 'Plant structures, tropisms, and reproduction'
    },
    body: `
      **Quick check** · Which gas do people inhale to keep cells running, and which waste gas do we exhale?

      :::solution Check the gases
      We inhale **oxygen (O₂)** and exhale **carbon dioxide (CO₂)**.
      :::

      A sealed glass jar holding damp soil and green moss sits on a sunny windowsill for six months. No one opens the lid, yet the moss stays alive and green. How can living cells inside a sealed jar keep getting the gases they need?

      :::solution Make a prediction
      Think about which process uses CO₂ and releases O₂, and which process does the reverse. We will check your idea after looking at the cell cycle of gases.
      :::

      ## Photosynthesis and cellular respiration

      **Photosynthesis** is the chemical process in chloroplasts that uses light energy to turn carbon dioxide (**CO₂**) and water (**H₂O**) into glucose sugar (**C₆H₁₂O₆**) and oxygen (**O₂**):

      **6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂**

      **Cellular respiration** is the reverse chemical partnership in mitochondria: cells break down glucose with oxygen to release usable energy (**ATP**), giving off carbon dioxide and water as byproducts:

      **C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP**

      ${cycleSvg}

      A common trap is thinking plants *only* photosynthesize while animals *only* respire. In reality, **plants carry out both processes**. During sunny hours, photosynthesis makes more oxygen than the plant uses, so extra O₂ leaves the leaves. At night, photosynthesis pauses, but plant mitochondria keep running cellular respiration to make ATP.

      :::example Pondweed in light vs. dark
      A lab seals green pondweed in two water tubes with a dye that turns yellow when CO₂ increases. Tube 1 sits in bright light; Tube 2 sits in a dark cabinet.
      - In **Tube 1 (light)**, photosynthesis removes CO₂ faster than respiration makes it, so CO₂ drops.
      - In **Tube 2 (dark)**, photosynthesis stops while plant respiration continues, so CO₂ rises and turns the dye yellow.
      :::

      If you watch the video, listen for why photosynthesis and respiration are opposites in matter, yet one-way in energy.

      {{video}}

      {{check:0}}

      {{check:1}}

      ## Limiting factors in photosynthesis

      A **limiting factor** is any condition in shortest supply—such as light intensity, CO₂ concentration, or temperature—that caps how fast a reaction can run. Raising another ingredient helps only until that bottleneck takes over.

      ${lightChart}

      :::example Reading a plateau on a rate graph
      From light intensity 1 to 4, light is the limiting factor: brighter light raises oxygen output from 4 to 22 bubbles per minute. At level 4, adding even more light (levels 5 and 6) leaves the rate flat at **22 bubbles/min**. Beyond level 4, light is no longer the bottleneck—another factor such as low CO₂ or cool temperature is limiting the chloroplasts.
      :::

      {{check:2}}

      ## Cell division: mitosis and meiosis

      Cells also need energy to copy their DNA and divide. **Mitosis** is cell division that makes **2 genetically identical diploid (2*n*)** cells for body growth and wound repair. **Meiosis** is a two-step division that produces **4 genetically varied haploid (*n*)** gametes (sperm or egg cells) with half the chromosomes for sexual reproduction.

      ${divTable}

      Why must gametes have half the chromosome number? If a human sperm and egg each carried 46 chromosomes, fertilization would create a cell with 92. Cutting the count to **23** in meiosis ensures **23 + 23 = 46** when a sperm and egg join.

      :::example Comparing chromosome counts in a dog
      A dog’s skin cell is diploid with **78 chromosomes** (**2*n* = 78**).
      - When the dog heals a cut on its paw by **mitosis**, each new skin cell gets **78 chromosomes**.
      - When the dog produces sperm or egg cells by **meiosis**, each gamete receives **39 chromosomes** (***n* = 39**).
      :::

      {{check:3}}

      {{check:4}}

      ## Plant structures, tropisms, and reproduction

      Now that you see how plant cells run photosynthesis and divide by mitosis and meiosis, look at how whole plant organs coordinate those jobs in changing environments. A **leaf** maximizes photosynthesis while controlling water loss, a **tropism** steers plant growth toward helpful signals, and a **flower** houses the reproductive structures that form seeds.

      ${plantSvg}

      - **Leaf anatomy & stomata:** A waxy **cuticle** coats the outer leaf surface to block evaporation, protecting inner **mesophyll** cells packed with chloroplasts. Tiny adjustable pores called **stomata** (singular: *stoma*) sit mainly on the leaf underside, each flanked by two **guard cells**. When the plant has plenty of water, guard cells swell open so **CO₂** enters and **O₂** plus water vapor (**transpiration**) exit; during hot drought, guard cells collapse shut to conserve water—even though closing stomata temporarily slows photosynthesis by limiting CO₂ intake.
      - **Plant tropisms:** Plants grow directionally toward or away from stimuli: **phototropism** bends stems toward light for photosynthesis, **gravitropism** directs roots downward with gravity (anchoring and seeking water) and shoots upward against gravity, and **thigmotropism** causes tendrils or vines to coil around objects they touch.
      - **Flower reproduction:** Most flowers hold both male and female parts. The male **stamen** consists of a stalk (**filament**) holding up the pollen-producing **anther** (where meiosis makes haploid pollen). The female **pistil** consists of a sticky **stigma** (catches pollen), a **style** tube, and a swollen **ovary** containing **ovules** (eggs). **Pollination** is simply pollen landing on the stigma (carried by wind, bees, or birds); **fertilization** happens later when a pollen sperm cell travels down the style and fuses with an egg inside an ovule, turning the ovule into a **seed** and the surrounding ovary into a **fruit**.

      :::example How drought affects stomata and telling pollination from fertilization apart
      - On a dry 38 °C afternoon, a tomato plant's **guard cells close its stomata** to stop water loss from **transpiration**. Because closed stomata block CO₂ entry, sugar production slows even under bright sunlight.
      - A honeybee brushing pollen from a flower's **anther** onto another flower's **stigma** completes **pollination**, not fertilization yet—fertilization occurs only once sperm and egg unite inside the **ovary's ovule**.
      :::

      {{check:5}}

      {{check:6}}

      Now return to the sealed moss jar. In sunlight, moss chloroplasts absorb CO₂ and water to produce glucose and O₂; day and night, moss mitochondria (and soil microbes) use glucose and O₂ for cellular respiration, releasing CO₂ and water right back into the jar.
    `,
    checks: [
      {
        type: 'drag',
        skill: procEnergy,
        stem: 'Match each item to the process that uses or produces it as shown in the cycle diagram.',
        items: ['Occurs in chloroplasts', 'Releases ATP energy', 'Uses CO₂ and light as inputs', 'Breaks down glucose with O₂'],
        targets: [
          { label: 'Photosynthesis', answer: [0, 2] },
          { label: 'Cellular respiration', answer: [1, 3] }
        ],
        hint: 'Ask which process captures sunlight in chloroplasts and which breaks down glucose in mitochondria.',
        explain: '**Photosynthesis** occurs in chloroplasts and uses CO₂ and light. **Cellular respiration** breaks down glucose with O₂ in mitochondria to release **ATP**.'
      },
      {
        type: 'mc',
        skill: procEnergy,
        stem: 'A student writes: “Plants photosynthesize instead of doing cellular respiration.” Which statement corrects this mistake?',
        choices: [
          'Plants get ATP directly from soil minerals without using mitochondria.',
          'Plants perform both: chloroplasts make sugar, mitochondria make ATP.',
          'Plants respire only in sunlight and photosynthesize only at night.',
          'Photosynthesis produces ATP directly for roots without any glucose.'
        ],
        answer: 1,
        hint: 'Think about what chloroplasts build and what mitochondria release.',
        coach: [
          'Plants have mitochondria in every living cell to turn glucose into ATP.',
          null,
          'Photosynthesis requires light, so it cannot run in the dark; respiration runs continuously.',
          'Chloroplasts store energy in glucose; mitochondria convert glucose into usable ATP for cells.'
        ],
        explain: 'Plants run **both** processes: photosynthesis builds glucose in light, and cellular respiration in mitochondria supplies ATP continuously.'
      },
      {
        type: 'mc',
        skill: procLimit,
        stimulus: lightChart,
        contextInLesson: true,
        stem: 'In the practice lab graph, why does oxygen production stay flat at 22 bubbles per minute between light levels 4 and 6?',
        choices: [
          'Oxygen bubbles stop forming because photosynthesis shuts down at high light.',
          'Light is still the only limiting factor at levels 5 and 6.',
          'Another factor, such as CO₂ concentration or temperature, has become the limiting factor.',
          'The plant ran out of chloroplasts at level 4.'
        ],
        answer: 2,
        hint: 'When adding more light no longer speeds up the rate, what must be holding the reaction back?',
        coach: [
          'The rate stays steady at 22 bubbles/min, so photosynthesis is still running fast—not shut down.',
          'If light were still limiting, increasing light from 4 to 6 would raise the rate.',
          null,
          'Increasing light does not destroy chloroplasts at level 4.'
        ],
        explain: 'Once light reaches level 4, something else—like **CO₂ supply or temperature**—becomes the bottleneck, so extra light cannot raise the rate further.'
      },
      {
        type: 'fill',
        skill: procDiv,
        stem: 'A corn plant body cell has 20 chromosomes (2*n* = 20). How many chromosomes are inside a corn pollen gamete (*n*) produced by meiosis?',
        suffix: 'chromosomes',
        answer: [10],
        hint: 'Meiosis cuts the diploid chromosome number in half.',
        explain: 'Meiosis halves the diploid count: 20 ÷ 2 = **10 chromosomes** in each haploid gamete.'
      },
      {
        type: 'mc',
        skill: procDiv,
        stem: 'A farmer takes a cutting from a fruit tree and places it in soil so new root cells grow. A student claims those new root cells form by meiosis. Why is the student incorrect?',
        choices: [
          'Meiosis makes 2 identical cells, whereas mitosis makes 4 gametes.',
          'Plant roots do not contain DNA, so they divide without mitosis.',
          'Mitosis cuts the chromosome number in half for root growth.',
          'Root growth uses mitosis for identical cells, not meiosis for gametes.'
        ],
        answer: 3,
        hint: 'Match growth and repair to the division that keeps the exact same chromosome count.',
        coach: [
          'You have the two processes swapped: mitosis produces 2 identical cells, and meiosis produces 4 gametes.',
          'Every root cell has a nucleus with full DNA copied before division.',
          'Halving chromosomes happens in meiosis for reproduction, not in mitosis.',
          null
        ],
        explain: 'Growth and repair require genetically identical body cells with the full chromosome set, which is produced by **mitosis**, not meiosis.'
      },
      {
        type: 'drag',
        skill: procPlant,
        stem: 'Match each plant structure or tropism to its correct biological role.',
        items: [
          'Open and close leaf stomata to balance CO₂ intake and transpiration',
          'Bending a windowsill houseplant stem toward sunlight',
          'Roots growing downward into soil even if a seed is planted sideways',
          'Vines coiling tightly around a garden fence post upon contact'
        ],
        targets: [
          { label: 'Guard cells', answer: [0] },
          { label: 'Phototropism', answer: [1] },
          { label: 'Gravitropism', answer: [2] },
          { label: 'Thigmotropism', answer: [3] }
        ],
        hint: 'Match the word roots: photo = light, gravi = gravity, thigmo = touch, and guard cells = stoma gatekeepers.',
        explain: '**Guard cells** regulate stomata; **phototropism** responds to light, **gravitropism** to gravity, and **thigmotropism** to touch.'
      },
      {
        type: 'mc',
        skill: procPlant,
        stimulus: plantSvg,
        contextInLesson: true,
        stem: 'Using the flower diagram, which sequence correctly pairs **pollination** and **fertilization** with the flower structures involved?',
        choices: [
          'Pollination moves pollen from stigma to anther; fertilization forms seeds inside petals.',
          'Pollination moves pollen from anther to stigma; fertilization unites sperm and egg inside an ovule in the ovary.',
          'Pollination happens in leaf stomata; fertilization happens in the waxy cuticle.',
          'Pollination unites egg and sperm on the filament; fertilization produces pollen in the sepal.'
        ],
        answer: 1,
        hint: 'Trace pollen starting on the male stamen (anther) and ending inside the female pistil (stigma → style → ovary/ovule).',
        coach: [
          'Check the direction: pollen is made on the male **anther** and lands on the female **stigma**—and seeds form in the ovary/ovule.',
          null,
          'Stomata and cuticle belong to leaves for gas exchange and water conservation, not flower sexual reproduction.',
          'The filament only supports the anther, and sepals protect the flower bud.'
        ],
        explain: '**Pollination** transfers pollen from the **anther** (stamen) to the **stigma** (pistil); **fertilization** occurs when sperm fuses with an egg inside an **ovule** within the **ovary**.'
      }
    ],
    keyPoints: [
      'Photosynthesis (chloroplasts): CO₂ + H₂O + light → glucose + O₂.',
      'Cellular respiration (mitochondria): glucose + O₂ → CO₂ + H₂O + ATP (runs in both plants and animals).',
      'When a photosynthesis graph flattens out, another factor (light, CO₂, or temperature) is limiting the rate.',
      'Mitosis = 2 identical diploid (2n) body cells; Meiosis = 4 varied haploid (n) gametes.',
      'Guard cells open/close leaf stomata for gas exchange and transpiration; tropisms guide growth (light, gravity, touch); flowers use stamen (anther/filament) and pistil (stigma/style/ovary) for pollination and fertilization.'
    ],
    quiz: [
      {
        type: 'mc',
        skill: procEnergy,
        followUp: true,
        stem: 'A potted geranium is sealed inside a clear chamber in a dark room for 12 hours while sensors measure the air. How will the gas levels inside the chamber change?',
        choices: [
          'O₂ increases and CO₂ decreases because photosynthesis runs faster in the dark.',
          'Neither gas changes because plants become dormant without sunlight.',
          'O₂ decreases and CO₂ increases because cellular respiration continues without photosynthesis.',
          'Both O₂ and CO₂ increase as chloroplasts release ATP.'
        ],
        answer: 2,
        hint: 'In total darkness, which process stops and which process keeps running?',
        coach: [
          'Photosynthesis cannot run without light.',
          'Living plant cells continue cellular respiration day and night to produce ATP.',
          null,
          'Chloroplasts do not release CO₂ or ATP into the air in the dark.'
        ],
        explain: 'Without light, photosynthesis stops, but the plant still performs **cellular respiration**, consuming **O₂** and releasing **CO₂**.'
      },
      {
        type: 'dropdown',
        skill: procEnergy,
        stem: 'Complete the summary of cellular respiration: Mitochondria use [[0]] and oxygen to release usable [[1]], along with water and carbon dioxide.',
        blanks: [
          { options: ['glucose', 'light', 'chlorophyll'], answer: 0 },
          { options: ['starch', 'ATP', 'nitrogen'], answer: 1 }
        ],
        hint: 'What fuel molecule does photosynthesis build, and what energy molecule powers cell work?',
        explain: 'Cellular respiration breaks down **glucose** with oxygen to produce usable **ATP** energy.'
      },
      {
        type: 'mc',
        skill: procLimit,
        followUp: true,
        stimulus: `**Practice Greenhouse Trial: CO₂ Level vs. Sugar Production**
(Bright light and 25 °C held constant)

| CO₂ concentration (ppm) | Sugar made (mg/hr) |
|---:|---:|
| 100 | 8 |
| 300 | 19 |
| 600 | 31 |
| 900 | 31 |
| 1200 | 31 |`,
        stem: 'Based on the practice table, at which CO₂ level does CO₂ stop being the limiting factor?',
        choices: [
          '100 ppm',
          '300 ppm',
          '600 ppm',
          '1200 ppm'
        ],
        answer: 2,
        hint: 'Find the first concentration where adding even more CO₂ produces no extra sugar.',
        coach: [
          'From 100 to 300 ppm, sugar rises sharply, so CO₂ is still limiting.',
          'From 300 to 600 ppm, sugar increases from 19 to 31 mg/hr.',
          null,
          'The plateau already began earlier—check where 31 mg/hr first levels off.'
        ],
        explain: 'Sugar production climbs up to **600 ppm** (31 mg/hr) and stays at 31 mg/hr at 900 and 1200 ppm, showing CO₂ is no longer the limiting factor past 600 ppm.'
      },
      {
        type: 'fill',
        skill: procDiv,
        followUp: true,
        stem: 'A wheat body cell has 42 chromosomes (2*n* = 42). How many chromosomes are in a wheat egg cell formed by meiosis?',
        suffix: 'chromosomes',
        answer: [21],
        hint: 'Divide the diploid chromosome count by 2.',
        explain: '42 ÷ 2 = **21 chromosomes** in each haploid gamete.'
      },
      {
        type: 'mc',
        skill: procDiv,
        stem: 'Why do siblings with the same two parents look similar yet not identical (unless they are identical twins)?',
        choices: [
          'Mitosis deletes half of each parent’s DNA during childhood.',
          'Body cells mutate every time they divide by mitosis.',
          'Fertilized eggs keep only the mother’s chromosomes.',
          'Meiosis shuffles alleles and halves chromosomes in gametes.'
        ],
        answer: 3,
        hint: 'Which type of cell division creates egg and sperm cells with new allele combinations?',
        coach: [
          'Mitosis copies the full chromosome set identically without deleting DNA.',
          'Mitosis makes genetically identical copies; normal growth does not explain sibling differences.',
          'A fertilized egg combines half its chromosomes from each parent.',
          null
        ],
        explain: '**Meiosis** shuffles chromosome pairs and produces genetically varied haploid gametes, so each fertilization combines a fresh mix of alleles.'
      },
      {
        type: 'mc',
        skill: procLimit,
        stimulus: 'In a practice temperature test with bright light and high CO₂, a plant’s photosynthesis rate rises from 10 °C to 30 °C, peaks at 32 °C, and then plunges toward zero at 48 °C.',
        stem: 'Why does the photosynthesis rate plunge at 48 °C instead of continuing to rise?',
        choices: [
          'Chloroplasts turn into mitochondria above 32 °C.',
          'Excess heat damages the enzymes needed for photosynthesis.',
          'Water turns into glucose too quickly at 48 °C.',
          'Carbon dioxide freezes at high temperatures.'
        ],
        answer: 1,
        hint: 'Chemical reactions inside cells depend on protein catalysts (enzymes) that change shape in extreme heat.',
        coach: [
          'Chloroplasts and mitochondria are separate organelles and do not convert into each other.',
          null,
          'Rates fell toward zero, so sugar is not being made faster.',
          'High temperatures do not freeze gases.'
        ],
        explain: 'Photosynthesis relies on **enzymes**; excessive heat denatures (unfolds) those enzymes, shutting down the reaction.'
      },
      {
        type: 'mc',
        skill: procPlant,
        followUp: true,
        stem: 'During a severe summer heat wave and drought, a desert plant’s **guard cells** close almost all leaf **stomata** at midday. What direct effect does this have?',
        choices: [
          'It reduces transpiration water loss while slowing CO₂ intake.',
          'It turns the plant’s roots upward by gravitropism.',
          'It causes stamens to drop off before pollination.',
          'It speeds up photosynthesis by trapping extra oxygen inside chloroplasts.'
        ],
        answer: 0,
        hint: 'Ask what normally enters and exits through open stomata on a leaf.',
        coach: [
          null,
          'Roots continue downward gravitropism regardless of midday stomatal closure.',
          'Stomata are leaf pores, not flower parts.',
          'Closing stomata keeps water inside, yet cuts off the CO₂ supply needed for photosynthesis.'
        ],
        explain: 'Closing **stomata** sharply reduces water vapor loss (**transpiration**), protecting the plant from drying out while temporarily limiting **CO₂** intake.'
      },
      {
        type: 'mc',
        skill: procPlant,
        stimulus: plantSvg,
        stem: 'If an insect removes only the **anthers** from a flower before they mature, which reproductive step can that flower NO longer carry out on its own?',
        choices: [
          'Catching pollen from another flower on its sticky stigma',
          'Producing pollen grains for pollination',
          'Growing ovules inside its ovary',
          'Opening leaf stomata for transpiration'
        ],
        answer: 1,
        hint: 'Check what the anther on the stamen produces in the flower diagram.',
        coach: [
          'The female stigma, style, and ovary remain intact and can still receive pollen from another flower.',
          null,
          'Ovules form inside the female ovary, not inside the anther.',
          'Leaf stomata are unaffected when flower anthers are removed.'
        ],
        explain: 'The **anther** is the pollen-producing part of the male **stamen**; without anthers, that flower cannot make its own pollen (though its intact pistil can still receive pollen from another flower).'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: procEnergy,
        stem: 'Besides CO₂ and water, what essential energy carrier does cellular respiration produce for a cell?',
        choices: ['Sunlight', 'Chlorophyll', 'ATP', 'Oxygen'],
        answer: 2,
        hint: 'Name the small energy molecule mitochondria supply to power cell work.',
        coach: [
          'Sunlight is the input to photosynthesis, not a product of respiration.',
          'Chlorophyll is a green pigment in chloroplasts.',
          null,
          'Oxygen is an *input* used by cellular respiration, not a product.'
        ],
        explain: 'Cellular respiration breaks down glucose and O₂ to release **ATP** along with CO₂ and H₂O.'
      },
      {
        type: 'mc',
        skill: procEnergy,
        stem: 'A sealed glass tube contains water, a water snail, and a green water plant sitting in bright sunlight. Why do both organisms survive better together than alone in the sealed tube?',
        choices: [
          'The plant gives O₂ and food; the snail releases CO₂ for photosynthesis.',
          'The snail provides O₂ for the plant, and the plant provides CO₂ for the snail.',
          'Both organisms perform photosynthesis during the day.',
          'Neither organism performs cellular respiration while sealed.'
        ],
        answer: 0,
        hint: 'Match what a green plant releases in light with what an animal needs to breathe.',
        coach: [
          null,
          'Snails do not release O₂; they consume it and release CO₂.',
          'Animals such as snails lack chloroplasts and cannot photosynthesize.',
          'Both plants and snails perform cellular respiration continuously.'
        ],
        explain: 'In light, the plant releases **O₂** (used by the snail) and the snail releases **CO₂** (used by the plant for photosynthesis).'
      },
      {
        type: 'mc',
        skill: procLimit,
        stem: 'A greenhouse grower turns on bright LED lamps over tomato plants, but growth stays flat. When the grower adds CO₂ gas to the air, growth jumps by 40%. What was the limiting factor before CO₂ was added?',
        choices: ['Light intensity', 'Soil pH', 'Number of seeds', 'CO₂ concentration'],
        answer: 3,
        hint: 'Which change immediately caused growth to jump?',
        coach: [
          'Lamps were already bright, and raising light alone did not help.',
          'Soil pH was not changed in the trial.',
          'Existing plants grew faster when air composition changed.',
          null
        ],
        explain: 'Because adding **CO₂** caused growth to jump while light was already high, **CO₂ concentration** was the limiting factor.'
      },
      {
        type: 'fill',
        skill: procLimit,
        stimulus: `**Practice Lamp-Distance Trial**

| Lamp distance (cm) | O₂ bubbles per minute |
|---:|---:|
| 10 | 28 |
| 20 | 19 |
| 30 | 9 |`,
        stem: 'How many more O₂ bubbles per minute were produced at 10 cm than at 30 cm?',
        suffix: 'bubbles/min',
        answer: [19],
        hint: 'Subtract the bubble rate at 30 cm from the bubble rate at 10 cm.',
        explain: '28 − 9 = **19 bubbles/min** more at 10 cm because closer light gives higher light intensity.'
      },
      {
        type: 'mc',
        skill: procDiv,
        stem: 'A patient receives a skin graft from their own thigh to heal a burn. Which cell division process produces the new skin cells, and how do their chromosomes compare to the original thigh cells?',
        choices: [
          'Mitosis; identical chromosome count',
          'Meiosis; half as many chromosomes',
          'Meiosis; identical chromosome count',
          'Mitosis; double the chromosome count'
        ],
        answer: 0,
        hint: 'Tissue repair builds new body cells that must match the original tissue.',
        coach: [
          null,
          'Meiosis makes gametes for reproduction, not skin cells for healing.',
          'Meiosis halves chromosomes and makes varied cells.',
          'DNA copies before mitosis, then splits equally so each new cell keeps the same chromosome count.'
        ],
        explain: 'Healing and tissue repair rely on **mitosis**, producing genetically identical body cells with the **same chromosome count**.'
      },
      {
        type: 'dropdown',
        skill: procDiv,
        stem: 'Compare the products of cell division: Mitosis yields [[0]] genetically identical diploid cells, whereas meiosis yields [[1]] genetically varied haploid gametes.',
        blanks: [
          { options: ['two', 'four', 'eight'], answer: 0 },
          { options: ['two', 'four', 'six'], answer: 1 }
        ],
        hint: 'One division splits 1 cell into 2; two divisions split 1 cell into 4.',
        explain: 'Mitosis has one division producing **two** identical diploid cells; meiosis has two divisions producing **four** varied haploid gametes.'
      },
      {
        type: 'mc',
        skill: procPlant,
        stem: 'A gardener tips a potted bean seedling onto its side inside a dark cupboard for three days. When she opens the cupboard, the stem has curved upward and the roots have curved downward. Which plant response caused this?',
        choices: [
          'Phototropism toward cupboard light',
          'Transpiration through leaf guard cells',
          'Thigmotropism from touching soil',
          'Gravitropism (roots down, shoots up)'
        ],
        answer: 3,
        hint: 'Notice the seedling was in a *dark* cupboard, so light was absent—what cue tells roots down and shoots up?',
        coach: [
          'The cupboard was dark, so light could not guide the stem upward.',
          'Transpiration is water vapor loss from leaves, not directional root/stem bending.',
          'Thigmotropism is coiling around physical support like a trellis.',
          null
        ],
        explain: 'Even in total darkness, **gravitropism** directs roots downward (positive gravitropism) and shoots upward (negative gravitropism).'
      },
      {
        type: 'dropdown',
        skill: procPlant,
        stem: 'In a flowering plant, pollen grains leave the male [[0]], land on the sticky female [[1]], and deliver sperm cells down the style to fertilize an ovule inside the ovary.',
        blanks: [
          { options: ['anther', 'ovary', 'sepal'], answer: 0 },
          { options: ['stigma', 'filament', 'stoma'], answer: 0 }
        ],
        hint: 'Match male pollen producer (part of stamen) first, then the pollen-catching tip of the pistil.',
        explain: 'Pollen forms in the **anther** (stamen) and lands on the **stigma** (pistil) during pollination before fertilizing an ovule in the ovary.'
      }
    ]
  });

  // =========================================================================
  // 3. s-body — Human Body Systems (25m)
  // =========================================================================
  const systemsTable = `| System | Key Organs / Structures | Main Job & GED Watch-Out |
|---|---|---|
| Circulatory | Heart (4 chambers), **arteries** (away), **capillaries** (exchange), **veins** (back, with valves), blood | Transports O₂, nutrients, hormones, immune cells, and wastes |
| Respiratory | Nose, trachea, bronchi, lungs (**alveoli** air sacs) | Brings in O₂ and removes CO₂ across thin alveoli walls |
| Digestive | Mouth, stomach, enzymes, small intestine (**villi**), large intestine | Breaks down food; **villi** absorb nutrients; large intestine absorbs water |
| Nervous | Brain (cerebrum, cerebellum, brainstem), spinal cord, nerves | Sends **fast electrical signals** for immediate responses and coordination |
| Endocrine | Pancreas, thyroid, adrenal & pituitary glands | Releases **hormones** (chemical messengers like insulin) into blood for slower, longer control |
| Urinary | **Kidneys**, **ureters** (kidney → bladder), bladder, **urethra** (bladder → outside) | Filters nitrogen wastes (urea) and excess water from blood |
| Muscular | Skeletal, smooth, and cardiac muscles | Contracts to move bones, pump blood, and push food along tracts |
| Skeletal | Bones, cartilage, ligaments, joints, bone marrow | Supports body, protects organs, stores calcium, produces blood cells |
| Integumentary | Skin, hair, nails, sweat & oil glands | First-line physical barrier; makes vitamin D; cools body via sweat and skin vessels |
| Lymphatic (Immune) | Lymph vessels, lymph nodes, spleen, thymus, white blood cells | Returns leaked tissue fluid to blood and defends against pathogens |
| Reproductive | Ovaries & uterus (female); testes (male) | Produces haploid gametes (eggs/sperm) and sex hormones for reproduction |`;

  const heartSvg = (function () {
    let s = '<rect width="470" height="205" fill="#fff"/>';
    s += F.text(235, 18, 'Four Heart Chambers, Blood Path & One-Way Valves', { size: 12.5, weight: 700, anchor: 'middle' });
    // Right side of heart (viewer's left) = O2-poor (blue)
    s += '<rect x="118" y="42" width="112" height="58" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>';
    s += F.text(174, 67, 'Right Atrium', { size: 11.5, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += F.text(174, 82, '(receives from body)', { size: 9.5, anchor: 'middle', color: '#1e40af' });
    s += '<rect x="118" y="114" width="112" height="62" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>';
    s += F.text(174, 141, 'Right Ventricle', { size: 11.5, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += F.text(174, 156, '(pumps to lungs)', { size: 9.5, anchor: 'middle', color: '#1e40af' });
    // Left side of heart (viewer's right) = O2-rich (red/coral, thicker muscle wall on left ventricle)
    s += '<rect x="240" y="42" width="112" height="58" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>';
    s += F.text(296, 67, 'Left Atrium', { size: 11.5, weight: 700, anchor: 'middle', color: '#991b1b' });
    s += F.text(296, 82, '(receives from lungs)', { size: 9.5, anchor: 'middle', color: '#991b1b' });
    s += '<rect x="240" y="114" width="112" height="62" rx="8" fill="#fecaca" stroke="#991b1c" stroke-width="3.6"/>';
    s += F.text(296, 141, 'Left Ventricle', { size: 11.5, weight: 700, anchor: 'middle', color: '#991b1b' });
    s += F.text(296, 156, '(thick wall → whole body)', { size: 9.5, anchor: 'middle', color: '#7f1d1d' });
    // One-way valve markers between atria and ventricles
    s += F.line(174, 98, 174, 114, '#1e3a8a', 2.4) + F.arrowHead(174, 115, 0, 1, '#1e3a8a', 7);
    s += F.line(296, 98, 296, 114, '#991b1b', 2.4) + F.arrowHead(296, 115, 0, 1, '#991b1b', 7);
    s += F.text(235, 108, 'Valves', { size: 10, weight: 700, anchor: 'middle', color: '#1b2533', halo: true });
    // External flow labels
    s += F.line(28, 70, 114, 70, '#1d4ed8', 2.2) + F.arrowHead(116, 70, 1, 0, '#1d4ed8', 7);
    s += F.text(70, 56, 'Veins from body', { size: 10, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += F.text(70, 86, '(one-way valves)', { size: 9.5, anchor: 'middle', color: '#475569' });
    s += F.line(114, 146, 28, 146, '#1d4ed8', 2.2) + F.arrowHead(26, 146, -1, 0, '#1d4ed8', 7);
    s += F.text(70, 136, 'To Lungs', { size: 10.5, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += F.line(442, 70, 356, 70, '#b91c1c', 2.2) + F.arrowHead(354, 70, -1, 0, '#b91c1c', 7);
    s += F.text(400, 56, 'From Lungs', { size: 10.5, weight: 700, anchor: 'middle', color: '#991b1b' });
    s += F.line(356, 146, 442, 146, '#b91c1c', 2.4) + F.arrowHead(444, 146, 1, 0, '#b91c1c', 7);
    s += F.text(400, 136, 'Aorta to Body', { size: 10.5, weight: 700, anchor: 'middle', color: '#991b1b' });
    s += F.text(235, 195, 'Right side pumps O₂-poor blood to lungs; Left side pumps O₂-rich blood to body.', { size: 10.5, anchor: 'middle', color: '#475569' });
    return F.fig(
      F.svg(470, 205, 'Diagram of the four heart chambers: right atrium and right ventricle receive oxygen-poor blood from veins and pump it to lungs; left atrium and thick-walled left ventricle receive oxygen-rich blood from lungs and pump it via the aorta to the body, with one-way valves preventing backflow.', s),
      '<strong>Double-loop circulation:</strong> <strong>Veins</strong> (with one-way valves) return O₂-poor blood to the <strong>right atrium → right ventricle → lungs</strong>; O₂-rich blood returns to the <strong>left atrium → thick-walled left ventricle → body</strong>.'
    );
  })();

  const bloodBrainTable = `| Structure / Component | Primary Function |
|---|---|
| **Blood: Plasma** | Pale liquid (~55% of blood) carrying water, nutrients, hormones, and wastes |
| **Blood: Red blood cells (RBCs)** | Hemoglobin-packed cells carrying **oxygen** from lungs to tissues |
| **Blood: White blood cells (WBCs)** | Immune defenders that destroy pathogens and produce antibodies |
| **Blood: Platelets** | Cell fragments that trigger **blood clotting** to seal vessel leaks |
| **Brain: Cerebrum** | Largest folded region; handles **thinking, memory, language, senses, and voluntary movement** |
| **Brain: Cerebellum** | Back-base region; coordinates **balance, posture, and smooth movement** |
| **Brain: Brainstem (medulla)** | Connects to spinal cord; controls automatic **breathing, heart rate, and blood pressure** |`;

  const glucoseChart = F.fig(
    F.lineChart({
      title: 'Practice Clinical Data: Blood Glucose After a Meal',
      labels: ['0 min', '30 min', '60 min', '90 min', '120 min', '180 min'],
      values: [85, 145, 130, 100, 88, 86],
      ymin: 60,
      ymax: 160,
      ystep: 20,
      xlabel: 'Time after eating',
      ylabel: 'Blood glucose (mg/dL)',
      colorTrend: true,
      notes: [
        { i: 0, text: 'meal absorbed', dx: 4, dy: -10, color: '#15803d' },
        { i: 1, text: 'insulin released', dx: 12, dy: -12, color: '#ea580c' },
        { i: 4, text: 'near baseline', dx: 0, dy: -12, color: '#475569' }
      ]
    }),
    '<strong>Practice data:</strong> Blood glucose rises from 85 to 145 mg/dL at 30 minutes, triggering insulin release so cells absorb glucose and levels return toward 86 mg/dL.'
  );

  const bodyOrg = 'Trace levels of organization and system roles';
  const bodyInteract = 'Explain how body systems work together';
  const bodyHomeo = 'Analyze homeostasis and negative feedback';

  L({
    id: 's-body',
    guided: true,
    objectives: [
      'Trace levels of biological organization and identify structures of all 11 body systems, including heart chambers, vein valves, blood components, and brain regions',
      'Explain how circulatory, respiratory, digestive, urinary, nervous, and endocrine systems cooperate',
      'Analyze negative-feedback loops that maintain homeostasis'
    ],
    examples: {
      [bodyOrg]: 'Levels of organization and body systems',
      [bodyInteract]: 'How body systems interact',
      [bodyHomeo]: 'Homeostasis and negative feedback'
    },
    body: `
      **Quick check** · Which reaches a friend faster: a text message sent over a phone line or a paper letter mailed across town?

      :::solution Check the comparison
      A **text message** arrives almost instantly, while a **mailed letter** takes longer to travel. Your body uses both fast electrical signals (nerves) and slower bloodstream messengers (hormones) in much the same way.
      :::

      Imagine sprinting up three flights of stairs to catch a train. Within seconds, your leg muscles burn, your heart pounds, your breathing speeds up, and beads of sweat appear on your forehead. How do at least four separate body systems coordinate that response automatically?

      :::solution Think about what systems jump in
      Notice which systems move your legs, deliver oxygen, speed up your heart, and cool your skin. We will connect all of them by the end of this lesson.
      :::

      ## Levels of organization and body systems

      Complex bodies are built in layers from simple to complex. Similar **cells** group into a **tissue** (such as muscle tissue); two or more tissues form an **organ** (such as the heart); and organs working together form an **organ system** (such as the circulatory system), all combining into a whole **organism**:

      **cells → tissues → organs → organ systems → organism**

      ${systemsTable}

      Several pairs of look-alike terms show up often in GED questions—keep their locations and directions clear:

      - **Alveoli vs. villi**: both have huge surface area for diffusion, but **alveoli** are air sacs in the **lungs** (exchanging O₂ and CO₂), while **villi** are finger-like folds in the **small intestine** (absorbing digested nutrients).
      - **Arteries vs. veins**: **arteries** always carry blood **away** from the heart; **veins** always carry blood **back** to the heart. (Do not assume arteries always carry oxygen-rich blood: pulmonary arteries pump oxygen-poor blood away from the heart to the lungs!)
      - **Ureter vs. urethra**: **ureters** drain urine from each kidney into the bladder; the **urethra** carries urine out of the bladder.

      :::example Tracing a meal to muscle energy
      Suppose you eat a slice of whole-grain toast before a walk:
      1. **Digestive**: enzymes break starch into glucose, which **villi** in the small intestine absorb into capillaries (while the large intestine reclaims water).
      2. **Circulatory**: blood carries that glucose—along with O₂ picked up at lung **alveoli**—through vessels to leg muscle cells so mitochondria can make ATP.
      :::

      ### Inside the heart, blood, and brain

      Doctors check specific subparts inside the circulatory and nervous systems to locate problems accurately—knowing which heart chamber, blood component, or brain region handles each job prevents mixing them up on test questions.

      ${heartSvg}

      - **Four heart chambers & one-way valves:** The upper **right and left atria** receive returning blood, and the lower **right and left ventricles** pump blood outward. Because the **left ventricle** must push blood to the entire body (not just the nearby lungs), it has the thickest muscle wall. **One-way valves** inside the heart—and along low-pressure **veins** returning blood upward from the legs—snap shut between beats to prevent backward flow.

      ${bloodBrainTable}

      :::example Connecting heart chambers, blood parts, and brain regions to symptoms
      - **Veins vs. arteries:** Weak one-way **valves in leg veins** allow blood to pool downward (varicose veins), whereas high-pressure **arteries** rely on thick elastic walls rather than valves along the vessel.
      - **Blood test:** Low **platelets** cause slow clotting and bruising; low **red blood cells** cause fatigue because less O₂ reaches muscles.
      - **Brain check:** A concussion affecting the **cerebellum** disrupts balance and walking coordination, whereas damage to the **brainstem (medulla)** threatens automatic breathing and heart rate.
      :::

      If you watch the video, listen for how two systems pair up at microscopic exchange surfaces like alveoli and villi.

      {{video}}

      {{check:0}}

      {{check:1}}

      {{check:5}}

      {{check:6}}

      {{check:7}}

      ## How body systems interact

      No organ system works alone. Even picking up a warm cup of coffee requires sensory nerves, brain processing, skeletal muscle contraction, and bones acting as levers.

      Two control systems coordinate all the others, at different speeds:

      - The **nervous system** fires rapid **electrical signals** along neurons for split-second actions (pulling back from a hot pan, speeding up breathing during a sprint).
      - The **endocrine system** secretes chemical **hormones** (such as **insulin** or **adrenaline**) from glands into the bloodstream. Hormones travel more slowly than nerve impulses, but coordinate widespread, longer-lasting adjustments across organs.

      :::example Nervous vs. endocrine response to a sudden startle
      Suppose a car horn blasts right behind you as you cross a street:
      1. **Nervous**: ears send electrical signals to your brain, which instantly triggers leg muscles to jump onto the curb and signals your adrenal glands.
      2. **Endocrine + Circulatory**: adrenal glands release **adrenaline** into the blood, raising heart rate (circulatory) and opening airways (respiratory) so extra O₂ and glucose reach muscles for the next minute.
      :::

      {{check:2}}

      {{check:3}}

      ## Homeostasis and negative feedback

      **Homeostasis** is the body's ability to keep internal conditions—such as body temperature (~37 °C), blood pH, water balance, and blood glucose—within a narrow, healthy range despite outside changes.

      Most homeostatic controls work by **negative feedback**: when a condition drifts above or below its target set point, sensors trigger an action that **reverses** the drift and brings it back to normal—just like a home thermostat turning off a furnace once a room warms up.

      ${glucoseChart}

      :::example Blood sugar negative feedback
      In the practice chart above, eating a meal pushes blood glucose from 85 mg/dL to **145 mg/dL** at 30 minutes.
      1. The **pancreas** (endocrine system) senses high glucose and releases **insulin** into the blood.
      2. Insulin signals liver and muscle cells to absorb glucose, lowering blood glucose from 145 down to **88 mg/dL** by 120 minutes.
      3. Once blood glucose returns near baseline, insulin secretion slows down so sugar does not drop too low.
      :::

      {{check:4}}

      Now close the loop on sprinting up three flights of stairs: your **nervous** system fires signals to your **muscular** and **skeletal** systems to climb, then increases **respiratory** breathing and **circulatory** pumping to supply O₂ and remove CO₂. As muscles generate heat, negative feedback triggers sweat glands and widens skin blood vessels to cool you back toward 37 °C.
    `,
    checks: [
      {
        type: 'drag',
        skill: bodyOrg,
        stem: 'Match each specialized structure to the organ system where it performs its job.',
        items: ['Alveoli (gas exchange sacs)', 'Villi (nutrient absorption folds)', 'Kidneys (blood filtration)', 'Arteries (carry blood away from heart)'],
        targets: [
          { label: 'Respiratory', answer: [0] },
          { label: 'Digestive', answer: [1] },
          { label: 'Urinary', answer: [2] },
          { label: 'Circulatory', answer: [3] }
        ],
        hint: 'Check the body systems table for where air sacs, intestinal folds, filtration organs, and blood vessels belong.',
        explain: '**Alveoli** belong to the lungs (respiratory), **villi** line the small intestine (digestive), **kidneys** filter blood (urinary), and **arteries** carry blood away from the heart (circulatory).'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'A medical note describes “tiny, thin-walled structures surrounded by capillaries that maximize surface area to absorb digested amino acids and glucose.” Which structure and system are described?',
        choices: [
          'Alveoli in the respiratory system',
          'Villi in the digestive system',
          'Ureters in the urinary system',
          'Veins in the circulatory system'
        ],
        answer: 1,
        hint: 'Notice what is being absorbed: *digested amino acids and glucose*, not oxygen gas.',
        coach: [
          'Alveoli exchange O₂ and CO₂ gases in the lungs, not digested nutrients.',
          null,
          'Ureters carry urine from kidneys to the bladder.',
          'Veins return blood to the heart; they do not line the digestive tract to absorb food.'
        ],
        explain: 'Finger-like **villi** line the small intestine in the **digestive system**, giving huge surface area to move digested nutrients into capillaries.'
      },
      {
        type: 'mc',
        skill: bodyInteract,
        stem: 'When you touch a hot skillet, you jerk your hand back before you even finish feeling the pain. Minutes later, your heart still beats faster because a gland released adrenaline into your blood. How do these two responses differ?',
        choices: [
          'Pulling your hand back uses fast electrical nerve signals; adrenaline is a slower endocrine hormone carried in the blood.',
          'Pulling your hand back uses endocrine hormones; adrenaline is an electrical impulse in bones.',
          'Both responses are controlled solely by the digestive and urinary systems.',
          'Adrenaline travels along neurons faster than any nerve signal.'
        ],
        answer: 0,
        hint: 'Compare speed and carrier: neurons (electrical) vs. bloodstream (hormone).',
        coach: [
          null,
          'Bones do not carry adrenaline impulses, and reflexes run through neurons, not hormones.',
          'Rapid reflexes involve nervous and muscular systems; adrenaline comes from endocrine glands.',
          'Electrical nerve signals travel much faster than hormones moving through blood.'
        ],
        explain: 'The reflex uses rapid **nervous** electrical signals, while adrenaline is an **endocrine** hormone carried through the **circulatory** bloodstream for a longer-lasting effect.'
      },
      {
        type: 'dropdown',
        skill: bodyInteract,
        stem: 'Trace oxygen delivery during exercise: Air enters the lungs, where O₂ diffuses across [[0]] into blood capillaries. The heart pumps that blood out through [[1]] to deliver O₂ to working muscle cells.',
        blanks: [
          { options: ['alveoli', 'villi', 'ureters'], answer: 0 },
          { options: ['veins', 'arteries', 'bronchi'], answer: 1 }
        ],
        hint: 'Pick the lung gas-exchange sacs first, then the blood vessels that carry blood *away* from the heart.',
        explain: 'O₂ diffuses across lung **alveoli** into the blood, and the heart pumps blood away toward body tissues through **arteries**.'
      },
      {
        type: 'mc',
        skill: bodyHomeo,
        stimulus: glucoseChart,
        contextInLesson: true,
        stem: 'Using the practice blood glucose chart, what happens between 30 minutes and 120 minutes, and how does this show negative feedback?',
        choices: [
          'Blood glucose rises from 85 to 145 mg/dL, showing the pancreas stopped working.',
          'Blood glucose stays permanently at 145 mg/dL because negative feedback locks levels at the peak.',
          'Blood glucose drops from 145 to 88 mg/dL because insulin prompts cells to absorb glucose, reversing the spike.',
          'Blood glucose drops below 60 mg/dL because kidneys excrete all sugar.'
        ],
        answer: 2,
        hint: 'Read the values at 30 min and 120 min, then ask what brought the high value back down.',
        coach: [
          '85 to 145 mg/dL happened from 0 to 30 minutes, not 30 to 120 minutes.',
          'Trace the line after 30 minutes—it falls steadily back toward baseline.',
          null,
          'The chart stops at 86 mg/dL, never dropping below 60 mg/dL.'
        ],
        explain: 'From 30 to 120 minutes, glucose drops from **145 to 88 mg/dL**. High glucose triggers **insulin**, which reverses the rise back toward baseline—classic **negative feedback**.'
      },
      {
        type: 'drag',
        skill: bodyOrg,
        stem: 'Match each organ system or blood component to its primary function.',
        items: [
          'Forms a physical skin barrier, makes vitamin D, and cools the body with sweat',
          'Returns leaked fluid from tissues and filters pathogens through lymph nodes',
          'Produces haploid gametes (eggs or sperm) and sex hormones',
          'Cell fragments in blood that trigger clotting to stop bleeding'
        ],
        targets: [
          { label: 'Integumentary system', answer: [0] },
          { label: 'Lymphatic (Immune) system', answer: [1] },
          { label: 'Reproductive system', answer: [2] },
          { label: 'Platelets', answer: [3] }
        ],
        hint: 'Match skin/sweat, lymph fluid/nodes, gametes/hormones, and blood clotting.',
        explain: '**Integumentary** = skin barrier and cooling; **lymphatic** = tissue fluid return and immune defense; **reproductive** = gametes and sex hormones; **platelets** = blood clotting.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stimulus: heartSvg,
        contextInLesson: true,
        stem: 'Using the heart diagram, which heart chamber has the **thickest muscular wall**, and what keeps low-pressure blood in leg **veins** from flowing backward toward the feet?',
        choices: [
          'Left ventricle (pumps to body); one-way vein valves stop backflow',
          'Right ventricle (pumps to lungs); alveoli inside veins push blood up',
          'Left atrium; skeletal bones pump blood downward',
          'Right atrium; thick arterial pressure pushes leg vein blood backward'
        ],
        answer: 0,
        hint: 'Compare which ventricle pumps only to nearby lungs versus to the entire body, and check what prevents backflow in veins.',
        coach: [
          null,
          'The right ventricle pumps only a short distance to the lungs, and alveoli are air sacs in the lungs, not inside veins.',
          'The left atrium receives blood from the lungs, and leg muscles squeeze blood upward past one-way vein valves.',
          'Atria are thin-walled receiving chambers, and veins contain valves specifically to block backward flow.'
        ],
        explain: 'The **left ventricle** has the thickest muscular wall to pump oxygen-rich blood to the entire body, and **one-way valves** inside **veins** stop backflow.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stimulus: bloodBrainTable,
        contextInLesson: true,
        stem: 'After a head injury, a patient can still solve math problems and breathe normally while resting, yet stumbles and loses balance whenever trying to walk in a straight line. Which brain region was most likely affected?',
        choices: [
          'Brainstem (medulla)',
          'Cerebrum',
          'Cerebellum',
          'Right atrium'
        ],
        answer: 2,
        hint: 'Check which brain region coordinates balance and posture while thinking (cerebrum) and breathing (brainstem) remain normal.',
        coach: [
          'The brainstem regulates automatic breathing and heart rate, which are normal here.',
          'The cerebrum handles conscious thinking like math problems, which is intact.',
          null,
          'The right atrium is a chamber of the heart, not a region of the brain.'
        ],
        explain: 'The **cerebellum** coordinates **balance, posture, and smooth movement**, leaving conscious math (cerebrum) and breathing (brainstem) intact.'
      }
    ],
    keyPoints: [
      'Organization runs from smallest to largest: cells → tissues → organs → organ systems → organism across all 11 systems (including integumentary, lymphatic, and reproductive).',
      'Alveoli (lungs) exchange gases; villi (small intestine) absorb nutrients; arteries go away from the heart and veins return with one-way valves.',
      'Four heart chambers (right atrium/ventricle → lungs; left atrium/ventricle → body); blood holds plasma, RBCs (O₂), WBCs (immunity), and platelets (clotting); brain has cerebrum, cerebellum, and brainstem.',
      'Nervous signals are fast electrical messages; endocrine hormones travel in blood for broader, longer-lasting control.',
      'Homeostasis relies on negative feedback: a rise or drop triggers a response that reverses the change back toward a set point.'
    ],
    quiz: [
      {
        type: 'mc',
        skill: bodyOrg,
        followUp: true,
        stem: 'Both lung alveoli and small-intestine villi have heavily folded, thin surfaces packed with tiny capillaries. Why do both structures share this design?',
        choices: [
          'Thick walls and folds block diffusion between organs and blood.',
          'Both structures store urine before it enters the urethra.',
          'Both structures pump blood away from the heart.',
          'Large surface area and thin walls speed up diffusion into blood.'
        ],
        answer: 3,
        hint: 'Think about what folding and thin walls do to surface area and diffusion distance.',
        coach: [
          'Thin, folded surfaces speed up transport rather than blocking it.',
          'Urine is stored in the bladder, not in alveoli or villi.',
          'The heart pumps blood; alveoli and villi are exchange surfaces.',
          null
        ],
        explain: 'Thin walls shorten diffusion distance and folding expands **surface area**, speeding up gas exchange (alveoli) and nutrient absorption (villi).'
      },
      {
        type: 'fill',
        skill: bodyHomeo,
        followUp: true,
        stimulus: glucoseChart,
        stem: 'Using the practice blood glucose chart, by how many mg/dL did blood glucose decrease from 30 minutes to 120 minutes?',
        suffix: 'mg/dL',
        answer: [57],
        hint: 'Read the values at 30 min (145) and 120 min (88), then subtract.',
        explain: '145 mg/dL − 88 mg/dL = **57 mg/dL**.'
      },
      {
        type: 'mc',
        skill: bodyInteract,
        followUp: true,
        stem: 'After a high-protein meal, protein breakdown creates urea waste in the blood. Which two systems work together directly to filter urea out of the blood and send it to the bladder?',
        choices: [
          'Respiratory and skeletal systems',
          'Circulatory and urinary systems',
          'Nervous and muscular systems',
          'Digestive and respiratory systems'
        ],
        answer: 1,
        hint: 'Which system carries blood to the kidneys, and which system filters blood and transports urine via ureters?',
        coach: [
          'Lungs remove CO₂ gas, not dissolved urea waste.',
          null,
          'Nerves and muscles do not filter liquid waste out of blood.',
          'Digestive enzymes break down food; kidneys filter urea out of circulating blood.'
        ],
        explain: 'The **circulatory** system brings blood containing urea to the **urinary** system (kidneys), which filters it into urine sent down the ureters to the bladder.'
      },
      {
        type: 'dropdown',
        skill: bodyInteract,
        stem: 'Compare the body’s two control systems: The [[0]] system uses rapid electrical impulses along neurons, whereas the [[1]] system releases chemical hormones into the bloodstream.',
        blanks: [
          { options: ['nervous', 'endocrine', 'urinary'], answer: 0 },
          { options: ['digestive', 'endocrine', 'skeletal'], answer: 1 }
        ],
        hint: 'Match electrical impulses to neurons and chemical hormones to glands/bloodstream.',
        explain: 'The **nervous** system sends rapid electrical signals via neurons, while the **endocrine** system sends chemical **hormones** through the blood.'
      },
      {
        type: 'mc',
        skill: bodyHomeo,
        stem: 'While waiting outside on a freezing morning, your core body temperature begins to dip below 37 °C. Your muscles shiver and blood vessels in your skin narrow. How is this an example of homeostasis?',
        choices: [
          'It pushes body temperature even lower to match the cold air.',
          'It stops cellular respiration in muscle cells.',
          'It reverses the cooling drop by making and conserving heat.',
          'It switches off the nervous system until you go indoors.'
        ],
        answer: 2,
        hint: 'Ask whether shivering and narrowing skin vessels amplify the cooling or reverse it.',
        coach: [
          'Homeostasis opposes the cooling drift rather than letting temperature drop further.',
          'Shivering actually *increases* cellular respiration to release heat.',
          null,
          'The nervous system coordinates shivering and vessel narrowing.'
        ],
        explain: 'Shivering releases heat and narrower skin vessels reduce heat loss, **reversing** the drop toward 37 °C via **negative feedback**.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'A student writes: “All arteries carry oxygen-rich blood, and all veins carry oxygen-poor blood.” Which fact corrects this misconception?',
        choices: [
          'Veins never connect to capillaries anywhere in the body.',
          'Arteries carry only digestive nutrients, not oxygen.',
          'All blood vessels switch flow direction on every heartbeat.',
          'Arteries go away from the heart (e.g., to the lungs); veins return.'
        ],
        answer: 3,
        hint: 'Remember what *artery* vs. *vein* actually defines (direction relative to the heart), and think about the vessel going to the lungs.',
        coach: [
          'Capillaries always connect arteries to veins for gas and nutrient exchange.',
          'Systemic arteries carry oxygen-rich blood and nutrients to tissues.',
          'Valves keep blood flowing in one direction.',
          null
        ],
        explain: 'Arteries carry blood **away** from the heart (so pulmonary arteries carry oxygen-poor blood to the lungs), while veins return blood **toward** the heart (pulmonary veins carry oxygen-rich blood back).'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'Which pair correctly matches one of the body’s protective/support systems with its main function?',
        choices: [
          'Integumentary system: skin and glands form an outer barrier and regulate heat',
          'Reproductive system: filters urea waste from blood through the ureters',
          'Skeletal system: sends electrical impulses across synapses',
          'Lymphatic system: pumps red blood cells directly out of the left ventricle'
        ],
        answer: 0,
        hint: 'Match skin/sweat (integumentary), fluid return/immunity (lymphatic), gametes (reproductive), and support/marrow (skeletal).',
        coach: [
          null,
          'The urinary system filters urea via kidneys and ureters; the reproductive system makes gametes and sex hormones.',
          'Electrical impulses travel through the nervous system, not bones.',
          'The heart (circulatory) pumps blood; the lymphatic system drains tissue fluid and houses immune cells.'
        ],
        explain: 'The **integumentary system** (skin, hair, nails, sweat/oil glands) forms the body’s outer protective barrier and helps cool the body.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stimulus: heartSvg,
        stem: 'Trace the normal path of **oxygen-poor blood** returning from body tissues to pick up oxygen in the lungs:',
        choices: [
          'Left atrium → Left ventricle → Lungs',
          'Right ventricle → Right atrium → Aorta',
          'Right atrium → Right ventricle → Pulmonary arteries to lungs',
          'Veins → Left ventricle → Pulmonary veins to body'
        ],
        answer: 2,
        hint: 'Follow the blue chambers on the right side of the heart diagram from receiving atrium to pumping ventricle.',
        coach: [
          'The left side of the heart handles oxygen-rich blood arriving *from* the lungs.',
          'Blood flows from atrium into ventricle (guarded by one-way valves), and the aorta goes to the body.',
          null,
          'Veins deliver oxygen-poor blood into the right atrium first, never straight into the left ventricle.'
        ],
        explain: 'Oxygen-poor blood enters the **right atrium**, passes a one-way valve into the **right ventricle**, and exits to the **lungs** for gas exchange.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'A lab report shows a patient has plenty of **red blood cells**, normal **white blood cells**, and normal **plasma**, yet develops dangerous bruising because cuts keep bleeding slowly. Which blood component is most likely low?',
        choices: [
          'Alveoli',
          'Cerebellum cells',
          'Lymph nodes',
          'Platelets'
        ],
        answer: 3,
        hint: 'Which blood component forms clots to seal damaged blood vessels?',
        coach: [
          'Alveoli are gas-exchange sacs in the lungs.',
          'The cerebellum is a brain region for balance and coordination.',
          'Lymph nodes filter tissue fluid in the lymphatic system rather than clotting blood.',
          null
        ],
        explain: '**Platelets** are cell fragments in blood that trigger **clotting** to seal torn vessels; low platelets delay clotting.'
      },
      {
        type: 'dropdown',
        skill: bodyOrg,
        stem: 'Compare three major brain regions: The [[0]] handles conscious thought, speech, and memory, whereas the [[1]] regulates automatic breathing and heart rate.',
        blanks: [
          { options: ['cerebrum', 'cerebellum', 'brainstem'], answer: 0 },
          { options: ['cerebrum', 'cerebellum', 'brainstem'], answer: 2 }
        ],
        hint: 'Outer folded gray matter = conscious thought; lower stem connecting to spinal cord = involuntary life support.',
        explain: 'The **cerebrum** processes conscious thought and memory, while the **brainstem** (including the medulla) regulates automatic breathing and heart rate.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'Which list correctly orders biological organization from smallest to largest?',
        choices: [
          'Heart → cardiac muscle cell → muscle tissue → circulatory system',
          'Cardiac muscle cell → muscle tissue → heart → circulatory system',
          'Muscle tissue → cardiac muscle cell → circulatory system → heart',
          'Circulatory system → heart → muscle tissue → cardiac muscle cell'
        ],
        answer: 1,
        hint: 'Start with a single living unit (cell) and build up to the whole system.',
        coach: [
          'A heart is an organ made of many tissues and cells, so it cannot be smallest.',
          null,
          'A tissue is made of many cells, so cells come before tissues.',
          'This list goes from largest to smallest instead of smallest to largest.'
        ],
        explain: 'Organization builds from **cell → tissue → organ → organ system**: cardiac muscle cell → muscle tissue → heart → circulatory system.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'If an infection prevents the large intestine from doing its main job, which symptom is most likely to appear?',
        choices: [
          'Starch cannot be chewed in the mouth.',
          'Oxygen cannot diffuse into the lungs.',
          'Watery diarrhea, because less water is absorbed.',
          'Blood fails to pass through the kidneys.'
        ],
        answer: 2,
        hint: 'Check the primary function of the large intestine compared with the small intestine.',
        coach: [
          'Chewing and initial starch digestion happen in the mouth.',
          'Gas exchange happens in lung alveoli.',
          null,
          'Blood filtration happens in the kidneys.'
        ],
        explain: 'The **large intestine** absorbs water from undigested material; when it cannot absorb water, stools become watery.'
      },
      {
        type: 'mc',
        skill: bodyInteract,
        stem: 'Why do both breathing rate and heart rate increase together during vigorous exercise?',
        choices: [
          'Faster breathing swaps more O₂/CO₂; faster pumping delivers it.',
          'Faster heart rate stops blood from entering the lungs.',
          'Muscles stop needing oxygen during vigorous exercise.',
          'Faster breathing pumps urine through the ureters.'
        ],
        answer: 0,
        hint: 'Connect lung gas intake with blood transport to active muscle cells.',
        coach: [
          null,
          'Faster pumping moves *more* blood through the lungs to pick up oxygen.',
          'Active muscles burn more ATP and need *more* oxygen, not less.',
          'Breathing moves air in and out of the lungs, not urine.'
        ],
        explain: 'The **respiratory** system speeds up O₂/CO₂ exchange at the alveoli, and the **circulatory** system speeds up delivery to meet muscle ATP demand.'
      },
      {
        type: 'mc',
        skill: bodyInteract,
        stem: 'In a person with type 1 diabetes, the pancreas cannot produce insulin. After eating lunch, which interaction fails directly?',
        choices: [
          'The endocrine hormone fails to signal cells, so blood glucose stays high.',
          'The alveoli fail to let oxygen enter the blood.',
          'The kidneys fail to connect to the ureters.',
          'Stomach enzymes stop breaking down starch into glucose.'
        ],
        answer: 0,
        hint: 'Recall what insulin is (a hormone) and which organ produces it.',
        coach: [
          null,
          'Alveoli exchange O₂ and CO₂ gases, unaffected by lack of insulin.',
          'Ureters connect kidneys to the bladder; they do not depend on insulin.',
          'Digestion still breaks food into glucose; the problem is moving glucose from blood into cells.'
        ],
        explain: 'Without **insulin** from the pancreas (endocrine), blood carries plenty of glucose (circulatory), but body cells fail to absorb it.'
      },
      {
        type: 'mc',
        skill: bodyHomeo,
        stem: 'A furnace turns on when a room cools below 68 °F and shuts off as soon as the room reaches 68 °F. Which body process works by the same negative-feedback rule?',
        choices: [
          'A cut keeps bleeding faster without clotting.',
          'Hair grows longer every month regardless of temperature.',
          'Stomach acid digests protein faster as temperature drops to 0 °C.',
          'Sweating slows down once body temperature cools back to 37 °C.'
        ],
        answer: 3,
        hint: 'Look for a response that turns *down* or shuts *off* once a target set point is restored.',
        coach: [
          'Bleeding faster without stopping would amplify a loss rather than restore stability.',
          'Steady hair growth is not reversing a drift back to a set point.',
          'Enzymes do not speed up at 0 °C.',
          null
        ],
        explain: 'Just as a thermostat shuts off heat at 68 °F, **negative feedback** turns down sweating once body temperature returns to 37 °C.'
      },
      {
        type: 'fill',
        skill: bodyHomeo,
        stimulus: `**Practice Thermoregulation Log (Post-Run Cool-Down)**

| Time (min) | Body temp (°C) |
|---:|---:|
| 0 | 38.6 |
| 20 | 37.8 |
| 40 | 37.1 |`,
        stem: 'By how many degrees Celsius did body temperature drop over the 40-minute cool-down?',
        suffix: '°C',
        answer: [1.5],
        tol: 0.05,
        hint: 'Subtract the 40-minute temperature from the 0-minute temperature.',
        explain: '38.6 °C − 37.1 °C = **1.5 °C** drop back toward normal.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'Why do **veins** in your legs contain tiny **one-way valves**, whereas healthy arteries do not rely on valves along the leg?',
        choices: [
          'Veins carry oxygen-rich blood downward toward the feet.',
          'Vein blood moves under low pressure, so valves block backflow.',
          'Arteries contain no liquid plasma, only solid red blood cells.',
          'Veins absorb digested food directly through villi.'
        ],
        answer: 1,
        hint: 'Compare blood pressure inside veins returning upward against gravity with thick-walled arteries pushed directly by the heart.',
        coach: [
          'Leg veins carry blood *upward* back toward the heart, and systemic veins carry oxygen-poor blood.',
          null,
          'Both arteries and veins carry whole blood containing plasma, RBCs, WBCs, and platelets.',
          'Villi line the small intestine, not veins.'
        ],
        explain: 'Because vein blood moves under lower pressure back up toward the heart, **one-way valves** prevent backflow between heartbeats and muscle squeezes.'
      },
      {
        type: 'drag',
        skill: bodyOrg,
        stem: 'Match each blood component to its main role in the circulatory system.',
        items: [
          'Liquid portion carrying dissolved nutrients, hormones, and CO₂/urea waste',
          'Carry oxygen from lungs to tissues using hemoglobin',
          'Fight infections and destroy invading pathogens',
          'Cell fragments that seal cuts with blood clots'
        ],
        targets: [
          { label: 'Plasma', answer: [0] },
          { label: 'Red blood cells', answer: [1] },
          { label: 'White blood cells', answer: [2] },
          { label: 'Platelets', answer: [3] }
        ],
        hint: 'Separate liquid carrier, oxygen carrier, immune fighter, and clotting fragment.',
        explain: '**Plasma** is the fluid carrier, **RBCs** transport oxygen, **WBCs** fight pathogens, and **platelets** form clots.'
      },
      {
        type: 'mc',
        skill: bodyOrg,
        stem: 'A gymnast sticks a narrow landing on a balance beam while breathing steadily. Which pair correctly matches the brain region controlling balance and the body system returning leaked tissue fluid during recovery?',
        choices: [
          'Brainstem controls balance; integumentary system pumps fluid through ventricles',
          'Cerebrum controls balance; reproductive system stores red blood cells',
          'Cerebellum controls balance; lymphatic system returns tissue fluid and fights infection',
          'Cerebellum controls breathing; endocrine system uses one-way vein valves'
        ],
        answer: 2,
        hint: 'Recall which brain region coordinates balance/posture and which system drains tissue fluid via lymph nodes.',
        coach: [
          'The brainstem handles breathing and heart rate, not fine balance; the heart pumps blood.',
          'The cerebrum handles conscious thought, and the reproductive system makes gametes.',
          null,
          'The brainstem controls automatic breathing, not the cerebellum.'
        ],
        explain: 'The **cerebellum** coordinates balance and posture, and the **lymphatic system** returns leaked tissue fluid while defending against pathogens.'
      }
    ]
  });

  // =========================================================================
  // 4. s-health — Health, Nutrition, and Disease (15m)
  // =========================================================================
  const resistanceTable = `**Practice Lab Trial: Surviving Bacteria (%) After Antibiotic Treatment**

| Day | Dish A (Full 7-day dose) | Dish B (Stopped after Day 3) |
|---:|---:|---:|
| 1 | 100% | 100% |
| 3 | 35% | 35% |
| 5 | 5% | 58% |
| 7 | 0% | 84% |`;

  const nutritionTable = `**Practice Nutrition Comparison (Per 1 Serving)**

| Nutrient | Snack X | Snack Y | Energy value |
|---|---:|---:|---|
| Carbohydrates | 15 g | 28 g | 4 kcal/g |
| Protein | 4 g | 12 g | 4 kcal/g |
| Fat | 10 g | 2 g | 9 kcal/g |
| Vitamins, minerals, water | Trace / 8 g water | High vitamins / 15 g water | 0 kcal/g |`;

  const healthPath = 'Distinguish pathogens, immunity, and resistance';
  const healthNutr = 'Evaluate nutrition data and substance effects';

  L({
    id: 's-health',
    guided: true,
    objectives: [
      'Contrast bacterial and viral infections, immune defenses, and antibiotic resistance',
      'Calculate nutrient calories and distinguish physical dependence from psychological habituation'
    ],
    examples: {
      [healthPath]: 'Pathogens, immunity, and antibiotic resistance',
      [healthNutr]: 'Nutrition and substance effects'
    },
    body: `
      **Quick check** · Protein supplies 4 calories (kcal) per gram. A serving of beans has 10 g of protein. How many calories come from protein?

      :::solution Check the multiplication
      10 g × 4 kcal/g = **40 kcal**.
      :::

      Two coworkers get sick the same week—one with strep throat (bacteria) and one with seasonal flu (virus). Only one gets antibiotics, while the other is told antibiotics will not help. Why does the medicine work on one illness and fail on the other?

      :::solution Make a prediction
      Think about whether bacteria and viruses are both living cells.
      :::

      ## Pathogens, immunity, and antibiotic resistance

      A **pathogen** is any disease-causing agent, spread via airborne droplets, contaminated food or water, direct contact, or vectors like mosquitoes:

      - **Bacteria**: single-celled *living* organisms killed or stopped by **antibiotics**.
      - **Viruses**: *nonliving* particles (genetic material in a protein coat) that hijack host cells to reproduce. **Antibiotics do not kill viruses.**
      - **Fungi and parasites**: eukaryotic pathogens treated with antifungal or antiparasitic drugs.

      **Nonspecific barriers** (skin, mucus, stomach acid) block most invaders. Inside the body, the **specific immune response** builds targeted **antibodies** and **memory cells** for rapid future defense. A **vaccine** uses a harmless or weakened piece *before* illness to train memory cells—it prevents future infection rather than curing an active one.

      ${resistanceTable}

      :::example Why stopping antibiotics early fuels resistance
      In the practice trial, stopping on Day 3 (Dish B) left 35% of bacteria alive—mostly cells carrying a random resistance mutation. Without the drug on Days 4–7, survivors multiplied to **84%**. Finishing the full course (Dish A) cleared even tougher cells.
      :::

      If you watch the video, listen for the difference between nonspecific barriers and memory-cell immunity.

      {{video}}

      {{check:0}}

      {{check:1}}

      ## Nutrition and substance effects

      Cells rely on six **nutrient classes**: three supply energy (**carbohydrates** 4 kcal/g, **proteins** 4 kcal/g, **fats** 9 kcal/g), while **vitamins**, **minerals**, and **water** supply **0 kcal/g** yet drive enzyme activity, transport, and temperature control.

      ${nutritionTable}

      :::example Calculating total calories for Snack X
      Multiply each energy nutrient by its kcal/g:
      - Carbs: 15 g × 4 = 60 kcal; Protein: 4 g × 4 = 16 kcal; Fat: 10 g × 9 = 90 kcal.
      Total = **166 kcal**. Even with fewer grams than carbs, fat gives over half the calories at **9 kcal/g**.
      :::

      **Physical dependence** occurs when the body adapts chemically to a substance (nicotine, alcohol, opioids) and suffers **withdrawal** symptoms when stopped; **psychological habituation** is a strong mental habit without physical withdrawal.

      {{check:2}}

      {{check:3}}

      Now close the loop: strep throat is **bacterial** (antibiotics target bacteria and must be finished), while flu is **viral** inside host cells (only a prior **vaccine** primes memory cells).
    `,
    checks: [
      {
        type: 'drag',
        skill: healthPath,
        stem: 'Sort each feature or treatment into Bacteria or Viruses.',
        items: ['Single-celled living organism', 'Nonliving coat + genetic material', 'Treated effectively with antibiotics', 'Must hijack a host cell to copy itself'],
        targets: [
          { label: 'Bacteria', answer: [0, 2] },
          { label: 'Viruses', answer: [1, 3] }
        ],
        hint: 'Ask which pathogen is a living cell that antibiotics can target, and which needs a host cell.',
        explain: '**Bacteria** are living cells killed by antibiotics. **Viruses** are nonliving particles that hijack host cells and cannot be killed by antibiotics.'
      },
      {
        type: 'mc',
        skill: healthPath,
        stem: 'A student catches a viral cold and asks a pharmacist for a flu vaccine today to cure the cold, or antibiotics to clear it faster. Why will neither work as a cure for today’s cold?',
        choices: [
          'Vaccines prime memory cells ahead of time; antibiotics kill bacteria.',
          'Cold viruses are actually fungi that hide in stomach acid.',
          'Antibiotics work only when taken alongside a vaccine.',
          'Memory cells destroy antibiotics before they reach viruses.'
        ],
        answer: 0,
        hint: 'Check what vaccines do (prevention before exposure) and what antibiotics target (bacteria).',
        coach: [
          null,
          'Common colds are caused by viruses, not fungi.',
          'Antibiotics work directly on bacteria without needing a vaccine.',
          'Memory cells target pathogens, not antibiotic molecules.'
        ],
        explain: 'Antibiotics have no effect on **viruses**, and vaccines prime **memory cells** ahead of exposure rather than treating an illness already underway.'
      },
      {
        type: 'fill',
        skill: healthNutr,
        stimulus: nutritionTable,
        contextInLesson: true,
        stem: 'Using the practice nutrition table, calculate the total calories (kcal) in 1 serving of **Snack Y** (28 g carbs, 12 g protein, 2 g fat).',
        suffix: 'kcal',
        answer: [178],
        hint: 'Multiply carbs × 4, protein × 4, and fat × 9, then add them.',
        explain: '(28 × 4) + (12 × 4) + (2 × 9) = 112 + 48 + 18 = **178 kcal**.'
      },
      {
        type: 'mc',
        skill: healthNutr,
        stem: 'When Jamal tries to quit smoking cigarettes, he experiences headaches, sweating, and irritability for several days. When he tries to stop scrolling news apps at bedtime, he feels bored and misses the routine, with no physical symptoms. What does this contrast show?',
        choices: [
          'Both behaviors show physical dependence because both involve habits.',
          'Bedtime scrolling caused physical withdrawal because he missed the routine.',
          'Neither behavior involves brain signaling or the nervous system.',
          'Nicotine caused physical withdrawal; scrolling is psychological habituation.'
        ],
        answer: 3,
        hint: 'Which case involves physical withdrawal symptoms when the substance stops?',
        coach: [
          'Only a chemical physical dependence causes bodily withdrawal symptoms like sweating and headaches.',
          'Missing a routine without bodily symptoms is habituation, not physical withdrawal.',
          'Both habit loops and nicotine affect brain signaling, in different ways.',
          null
        ],
        explain: 'Physical **withdrawal** symptoms (headaches, sweating) indicate **physical dependence** on nicotine, while craving a routine without physical withdrawal shows **psychological habituation**.'
      }
    ],
    keyPoints: [
      'Bacteria are living cells treated with antibiotics; viruses hijack host cells and do not respond to antibiotics.',
      'Skin, mucus, and stomach acid are nonspecific barriers; antibodies and memory cells provide specific immunity.',
      'Stopping antibiotics early selects for resistant bacteria through natural selection.',
      'Carbs = 4 kcal/g, protein = 4 kcal/g, fat = 9 kcal/g; vitamins, minerals, and water provide 0 kcal/g.'
    ],
    quiz: [
      {
        type: 'mc',
        skill: healthPath,
        followUp: true,
        stem: 'Why does a measles vaccine protect a child before exposure, yet cannot cure a bacterial ear infection already causing fever?',
        choices: [
          'Vaccines only boost stomach acid and skin thickness.',
          'Measles vaccines are antibiotics that work only in the throat.',
          'Vaccines train viral memory cells; bacterial infections need antibiotics.',
          'Memory cells attack bacterial ear infections only if no fever is present.'
        ],
        answer: 2,
        hint: 'Remember two rules: vaccines are specific and preventive; bacterial infections are treated with antibiotics.',
        coach: [
          'Stomach acid and skin are nonspecific barriers, not trained by vaccines.',
          'Vaccines are not antibiotics—they train the immune system.',
          null,
          'Memory cells are specific to the pathogen in the vaccine (measles virus), not unrelated ear bacteria.'
        ],
        explain: 'A measles vaccine primes **specific memory cells** against the measles virus before exposure; treating an active **bacterial** infection requires **antibiotics**.'
      },
      {
        type: 'mc',
        skill: healthPath,
        stimulus: resistanceTable,
        stem: 'In the practice antibiotic trial, why did Dish B rebound from 35% on Day 3 to 84% by Day 7?',
        choices: [
          'The bacteria learned to become resistant after Day 3.',
          'Resistant survivors multiplied freely once dosing stopped.',
          'The antibiotic turned into nutrients for bacteria on Day 5.',
          'Stopping the medicine turned viruses into bacteria.'
        ],
        answer: 1,
        hint: 'Think of natural selection: which bacteria survived Day 3, and what happened when the antibiotic was removed?',
        coach: [
          'Individual bacteria do not choose or learn to mutate; variation already existed.',
          null,
          'Antibiotics do not convert into bacterial food.',
          'Viruses and bacteria are completely separate; one cannot turn into the other.'
        ],
        explain: 'Stopping early killed weaker bacteria while leaving **resistant variants** alive to multiply rapidly by Day 7.'
      },
      {
        type: 'fill',
        skill: healthNutr,
        followUp: true,
        stem: 'A trail bar contains 20 g of carbohydrates, 5 g of protein, and 8 g of fat. How many total calories (kcal) are in the bar?',
        suffix: 'kcal',
        answer: [172],
        hint: 'Use 4 kcal/g for carbs and protein, and 9 kcal/g for fat.',
        explain: '(20 × 4) + (5 × 4) + (8 × 9) = 80 + 20 + 72 = **172 kcal**.'
      },
      {
        type: 'mc',
        skill: healthNutr,
        stem: 'A nutrition label lists 15 g of carbohydrates and 10 g of fat per serving. A shopper says, “More calories come from carbs because 15 grams is greater than 10 grams.” What error did the shopper make?',
        choices: [
          'Carbohydrates provide 9 kcal/g while fat provides 4 kcal/g.',
          'Fat and carbohydrates both provide 0 kcal/g.',
          'You must subtract protein grams from fat grams first.',
          'Fat gives 9 kcal/g (90 kcal), while carbs give 4 kcal/g (60 kcal).'
        ],
        answer: 3,
        hint: 'Compare kcal per gram for fat vs. carbohydrates.',
        coach: [
          'Those energy values are reversed—fat is the more calorie-dense nutrient.',
          'Only vitamins, minerals, and water provide 0 kcal/g.',
          'Protein is added separately, never subtracted from fat.',
          null
        ],
        explain: 'Fat carries **9 kcal/g** (10 × 9 = 90 kcal), whereas carbohydrates carry **4 kcal/g** (15 × 4 = 60 kcal), so fat supplies more calories here.'
      },
      {
        type: 'dropdown',
        skill: healthPath,
        stem: 'Complete the immune defense summary: Skin and stomach acid act as [[0]] barriers against any invader, while antibodies and memory cells carry out the [[1]] immune response.',
        blanks: [
          { options: ['nonspecific', 'specific', 'antibiotic'], answer: 0 },
          { options: ['nonspecific', 'specific', 'bacterial'], answer: 1 }
        ],
        hint: 'One layer blocks all invaders alike; the other recognizes a single pathogen.',
        explain: 'Skin and stomach acid are **nonspecific** barriers; antibodies and memory cells target exact invaders in the **specific** immune response.'
      },
      {
        type: 'mc',
        skill: healthNutr,
        stem: 'Which nutrient class supplies zero calories yet makes up more than half of human body mass and carries dissolved nutrients and wastes?',
        choices: ['Protein', 'Fat', 'Water', 'Carbohydrates'],
        answer: 2,
        hint: 'Check which non-caloric nutrient acts as the main fluid medium in blood and cells.',
        coach: [
          'Protein supplies 4 kcal/g.',
          'Fat supplies 9 kcal/g.',
          null,
          'Carbohydrates supply 4 kcal/g.'
        ],
        explain: '**Water** supplies 0 kcal/g, makes up ~60% of body mass, and dissolves and transports substances throughout the body.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: healthPath,
        stem: 'A clinic patient has viral bronchitis. Why does the doctor refuse to prescribe an antibiotic?',
        choices: [
          'Antibiotics work only on bacteria and cannot stop viruses inside host cells.',
          'Antibiotics always cause allergies when taken with water.',
          'Viruses reproduce faster when treated with antibiotics.',
          'Bronchitis is caused by a vitamin deficiency.'
        ],
        answer: 0,
        hint: 'Recall what kind of pathogen antibiotics target.',
        coach: [
          null,
          'Most patients tolerate antibiotics fine when prescribed for bacterial infections.',
          'Antibiotics simply have no viral target; they do not feed viruses.',
          'Viral bronchitis is an infection, not a vitamin deficiency.'
        ],
        explain: '**Antibiotics** target living bacterial structures and cannot kill **viruses**.'
      },
      {
        type: 'mc',
        skill: healthPath,
        stem: 'Ten years after receiving a tetanus booster shot, a gardener steps on a rusty nail. Why can the immune system fight off tetanus toxins far faster than during a first-ever exposure?',
        choices: [
          'Skin automatically thickens around the nail.',
          'Stomach acid neutralizes bacteria in the foot.',
          'Memory cells rapidly trigger matching antibodies.',
          'The booster left antibiotics stored in muscles for ten years.'
        ],
        answer: 2,
        hint: 'Which specific immune cells remain in the body years after vaccination?',
        coach: [
          'Once a nail pierces the skin, the surface barrier has been breached.',
          'Stomach acid protects the digestive tract, not a puncture wound in the foot.',
          null,
          'Vaccines train immune cells; they do not store antibiotics in tissue.'
        ],
        explain: '**Memory cells** formed after vaccination rapidly trigger specific **antibodies** on a second exposure.'
      },
      {
        type: 'fill',
        skill: healthNutr,
        stem: 'A cup of plain yogurt contains 12 g of carbohydrates, 10 g of protein, and 4 g of fat. How many total calories (kcal) does it contain?',
        suffix: 'kcal',
        answer: [124],
        hint: 'Multiply 12 × 4, 10 × 4, and 4 × 9, then sum.',
        explain: '48 + 40 + 36 = **124 kcal**.'
      },
      {
        type: 'mc',
        skill: healthNutr,
        stem: 'A driver drinks coffee every morning at 7 a.m. When traveling without coffee, the driver develops pounding headaches and fatigue by noon that fade after sipping tea. What does this illustrate?',
        choices: [
          'Psychological habituation with zero physical effects',
          'Physical dependence with withdrawal symptoms',
          'A bacterial infection from travel',
          'A vitamin deficiency caused by tea'
        ],
        answer: 1,
        hint: 'Notice the physical headache and fatigue that stop once caffeine is restored.',
        coach: [
          'Pounding headaches and fatigue are physical withdrawal symptoms, not purely mental habits.',
          null,
          'Symptoms fading immediately after tea point to caffeine withdrawal, not infection.',
          'Tea relieved the caffeine withdrawal; it did not cause a deficiency.'
        ],
        explain: 'Physical symptoms like headaches and fatigue upon stopping caffeine reflect **physical dependence** and **withdrawal**.'
      }
    ]
  });

  // =========================================================================
  // 5. s-heredity — Heredity and Punnett Squares (20m)
  // =========================================================================
  const punnettBbBb = F.fig(
    F.areaBox({
      cols: ['B', 'b'],
      rows: ['B', 'b'],
      cells: [['BB', 'Bb'], ['Bb', 'bb']],
      colors: [['#dbeafe', '#dbeafe'], ['#dbeafe', '#fef3c7']],
      label: 'Punnett square for Bb crossed with Bb'
    }),
    '<strong>Cross Bb × Bb:</strong> Genotypes are 1 BB : 2 Bb : 1 bb (25% : 50% : 25%). Phenotypes are 3 dominant (blue boxes) : 1 recessive (yellow box), or 75% : 25%.'
  );

  const punnettBbbb = F.fig(
    F.areaBox({
      cols: ['B', 'b'],
      rows: ['b', 'b'],
      cells: [['Bb', 'bb'], ['Bb', 'bb']],
      colors: [['#dbeafe', '#fef3c7'], ['#dbeafe', '#fef3c7']],
      label: 'Punnett square for Bb crossed with bb'
    }),
    '<strong>Cross Bb × bb:</strong> Genotypes are 2 Bb : 2 bb (50% : 50%). Phenotypes are 50% dominant and 50% recessive.'
  );

  const pedigreeSvg = (function () {
    let s = '<rect width="360" height="175" fill="#fff"/>';
    s += F.text(18, 42, 'Gen I', { size: 11.5, weight: 700, color: '#475569' });
    s += F.text(18, 114, 'Gen II', { size: 11.5, weight: 700, color: '#475569' });
    // Gen I: Father (square, unaffected) + Mother (circle, unaffected)
    s += '<rect x="116" y="22" width="28" height="28" fill="#fff" stroke="#1e3a8a" stroke-width="2"/>';
    s += F.text(130, 41, '1', { size: 11, weight: 700, anchor: 'middle' });
    s += F.line(144, 36, 206, 36, '#1b2533', 1.8);
    s += '<circle cx="220" cy="36" r="14" fill="#fff" stroke="#1e3a8a" stroke-width="2"/>';
    s += F.text(220, 40, '2', { size: 11, weight: 700, anchor: 'middle' });
    // Vertical line down to sibship bar
    s += F.line(175, 36, 175, 72, '#1b2533', 1.8);
    s += F.line(105, 72, 245, 72, '#1b2533', 1.8);
    // Child 1: affected daughter (shaded circle)
    s += F.line(105, 72, 105, 96, '#1b2533', 1.8);
    s += '<circle cx="105" cy="110" r="14" fill="#1e3a8a" stroke="#1e3a8a" stroke-width="2"/>';
    s += F.text(105, 114, '1', { size: 11, weight: 700, anchor: 'middle', color: '#fff' });
    // Child 2: unaffected son (open square)
    s += F.line(175, 72, 175, 96, '#1b2533', 1.8);
    s += '<rect x="161" y="96" width="28" height="28" fill="#fff" stroke="#1e3a8a" stroke-width="2"/>';
    s += F.text(175, 115, '2', { size: 11, weight: 700, anchor: 'middle' });
    // Child 3: unaffected daughter (open circle)
    s += F.line(245, 72, 245, 96, '#1b2533', 1.8);
    s += '<circle cx="245" cy="110" r="14" fill="#fff" stroke="#1e3a8a" stroke-width="2"/>';
    s += F.text(245, 114, '3', { size: 11, weight: 700, anchor: 'middle' });
    // Legend
    s += '<rect x="30" y="148" width="14" height="14" fill="#fff" stroke="#1e3a8a" stroke-width="1.6"/>';
    s += F.text(50, 159, 'Male', { size: 11 });
    s += '<circle cx="105" cy="155" r="7" fill="#fff" stroke="#1e3a8a" stroke-width="1.6"/>';
    s += F.text(118, 159, 'Female', { size: 11 });
    s += '<circle cx="185" cy="155" r="7" fill="#1e3a8a" stroke="#1e3a8a" stroke-width="1.6"/>';
    s += F.text(198, 159, 'Shaded = affected trait', { size: 11, weight: 700, color: '#1e3a8a' });
    return F.fig(
      F.svg(360, 175, 'Two-generation pedigree: unaffected parents I-1 and I-2 have an affected daughter II-1 and two unaffected children II-2 and II-3', s),
      '<strong>Family pedigree:</strong> Unaffected parents (I-1 male, I-2 female) have one affected daughter (II-1, shaded) and two unaffected children (II-2, II-3).'
    );
  })();

  const heredPunnett = 'Predict offspring ratios with Punnett squares';
  const heredPedigree = 'Infer genotypes from pedigrees and chromosomes';

  L({
    id: 's-heredity',
    guided: true,
    objectives: [
      'Use Punnett squares to distinguish genotype from phenotype ratios, purebred vs. hybrid crosses, incomplete dominance, and codominance',
      'Infer carrier genotypes from pedigrees, distinguish autosomes from sex chromosomes in homologous pairs, and explain environmental effects'
    ],
    examples: {
      [heredPunnett]: 'Punnett squares and inheritance patterns',
      [heredPedigree]: 'Pedigrees, environment, and sex chromosomes'
    },
    body: `
      **Quick check** · If you flip two coins, four outcomes are equally likely: HH, HT, TH, TT. What percentage of outcomes have at least one H?

      :::solution Check the fraction
      Three out of four outcomes (HH, HT, TH) have at least one H, so 3/4 = **75%**. Punnett squares use the exact same probability math.
      :::

      Two brown-eyed parents welcome a baby with blue eyes, even though neither parent has blue eyes. Could the baby have inherited that trait from both parents—and how can a hidden trait “skip” a generation?

      :::solution Make a prediction
      Think about whether a parent can carry a hidden gene copy without showing it. We will prove how this works with a Punnett square and a family tree.
      :::

      ## Punnett squares and inheritance patterns

      Organisms pass traits in two ways: **asexual reproduction** produces offspring from one parent that are genetically identical clones, while **sexual reproduction** joins alleles from two parents to create genetic variation.

      An **allele** is a version of a gene (such as **B** for black fur or **b** for tan fur). An individual’s two-letter allele pair is its **genotype** (**BB**, **Bb**, or **bb**), while the observable trait is its **phenotype** (black or tan fur). A **dominant** allele (**B**) masks a **recessive** allele (**b**) when paired (**Bb**). Both alleles identical is **homozygous** (also called **purebred**, such as **BB** or **bb**); two different alleles is **heterozygous** (also called **hybrid**, such as **Bb**). Notice that a masked recessive allele does *not* vanish—a **Bb** hybrid parent can still pass **b** to children.

      A **Punnett square** is a 2×2 grid that combines every allele one parent can donate along the top with every allele the other parent can donate along the side.

      ${punnettBbBb}

      ${punnettBbbb}

      :::example Separating genotype % from phenotype %, incomplete dominance, and codominance
      In the **Bb × Bb** Punnett square above:
      - **Genotype ratio**: **1 BB : 2 Bb : 1 bb** → **25% BB (purebred dominant), 50% Bb (hybrid/heterozygous), 25% bb (purebred recessive)**.
      - **Phenotype ratio**: **BB** and both **Bb** boxes show the dominant trait, giving **3 dominant : 1 recessive (75% : 25%)**.

      Not all traits follow simple dominance:
      - **Incomplete dominance (blending):** Heterozygotes show an *intermediate blend*—red (**RR**) × white (**WW**) snapdragons produce 100% pink (**RW**) offspring, and **RW × RW** gives 25% red, 50% pink, 25% white.
      - **Codominance (both show fully):** *Both* alleles express fully and separately without blending. In chickens, crossing purebred black (**BB**) × purebred white (**WW**) yields 100% checkered **BW** offspring with *both* black and white feathers—not gray! Likewise, human **ABO blood type** shows codominance between **I^A** and **I^B** alleles: someone inheriting **I^A** from one parent and **I^B** from the other has **Type AB** blood expressing *both* A and B surface markers.
      :::

      If you watch the video, listen for how to read genotype vs. phenotype percentages directly from the four boxes.

      {{video}}

      {{check:0}}

      {{check:1}}

      {{check:2}}

      {{check:5}}

      ## Pedigrees, environment, and sex chromosomes

      When scientists study human families, they use a **pedigree**—a family tree chart where **squares** represent males, **circles** represent females, and **shaded shapes** show individuals expressing the trait. A **carrier** is a heterozygous person (**Aa**) who does not show a recessive condition yet can pass the **a** allele on.

      ${pedigreeSvg}

      :::example Inferring carrier parents from a pedigree
      In the pedigree above, both parents (I-1 and I-2) are **unaffected**, yet daughter II-1 is **affected**.
      - Could the trait be dominant? **No**—if it were dominant, at least one parent would have to carry and show the dominant allele.
      - Therefore, the trait is **recessive** (**aa** for II-1). To give II-1 two **a** alleles while staying unaffected, **both parents must be heterozygous carriers (Aa)**, not **AA**.
      :::

      Human body cells hold **46 chromosomes** arranged in **23 homologous pairs**—matching chromosome pairs (one inherited from the mother, one from the father) that carry the same genes in the same order, though possibly different alleles. Of those 23 pairs, **22 pairs are autosomes** (non-sex chromosomes 1–22 shared identically by males and females), while **1 pair consists of sex chromosomes**: females typically carry **XX** and males carry **XY**. Mothers always pass an **X**, while fathers pass either **X** or **Y** (50% chance each). Finally, genes do not act in a vacuum—**environment** (diet, sunlight, temperature, soil pH) also shapes **phenotype**, such as identical twins developing different weights or hydrangea plants changing flower color with soil acidity.

      {{check:3}}

      {{check:4}}

      {{check:6}}

      Now close the loop on the brown-eyed parents and blue-eyed baby: if blue eyes behave as a simple recessive trait (**bb**), both brown-eyed parents can be heterozygous **carriers (Bb)**, giving each child a **25% chance** of inheriting **bb** and showing blue eyes.
    `,
    checks: [
      {
        type: 'fill',
        skill: heredPunnett,
        stimulus: punnettBbBb,
        contextInLesson: true,
        stem: 'Using the `Bb × Bb` Punnett square, what percent of the offspring are expected to be **heterozygous** (`Bb`)?',
        suffix: '%',
        answer: [50],
        hint: 'Count how many of the 4 boxes contain Bb, then convert that fraction to a percent.',
        explain: 'Two out of four boxes are **Bb**, which is 2/4 = **50%**.'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'In pea plants, purple flowers (`P`) are dominant over white flowers (`p`). A student crosses `Pp × Pp` and claims, “50% of offspring will have purple flowers because `Pp` fills two of the four boxes.” What mistake did the student make?',
        choices: [
          'They confused heterozygous genotype % (50% Pp) with dominant phenotype % (75% purple, including PP).',
          'They forgot that `pp` plants also have purple flowers.',
          'They forgot that white is dominant over purple.',
          'Only 25% of offspring will have purple flowers because `PP` is only one box.'
        ],
        answer: 0,
        hint: 'Which boxes in `Pp × Pp` produce purple flowers (`PP`, `Pp`, or `pp`)?',
        coach: [
          null,
          '`pp` has two recessive alleles, so `pp` flowers are white.',
          'The problem states purple (`P`) is dominant over white (`p`).',
          'Both `PP` (1 box) and `Pp` (2 boxes) show the dominant purple color—3 boxes total.'
        ],
        explain: 'Both **PP** (25%) and **Pp** (50%) produce purple flowers, so **75%** show the dominant purple phenotype.'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'In snapdragons, flower color shows **incomplete dominance**: `RR` is red, `WW` is white, and `RW` is pink. If you cross two pink (`RW × RW`) snapdragons, what phenotypes appear in the offspring?',
        choices: [
          '100% pink',
          '75% red and 25% white',
          '25% red, 50% pink, and 25% white',
          '50% red and 50% white'
        ],
        answer: 2,
        hint: 'Set up the 2×2 grid for `RW × RW`: what are the four genotypes (`RR`, `RW`, `RW`, `WW`)?',
        coach: [
          '100% pink happens when you cross `RR × WW`, not `RW × RW`.',
          'In incomplete dominance, `RW` appears pink rather than red.',
          null,
          'Half the boxes are `RW`, which blends into pink.'
        ],
        explain: '`RW × RW` gives 1 `RR` (25% red), 2 `RW` (50% pink), and 1 `WW` (25% white).'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        stimulus: pedigreeSvg,
        contextInLesson: true,
        stem: 'Based on the pedigree, what must the genotypes of unaffected parents **I-1** and **I-2** be?',
        choices: [
          'Both must be homozygous dominant (`AA`).',
          'One must be `AA` and the other must be `aa`.',
          'Both must be heterozygous carriers (`Aa`).',
          'Both must be homozygous recessive (`aa`).'
        ],
        answer: 2,
        hint: 'Child II-1 is affected (`aa`) even though neither parent shows the trait.',
        coach: [
          'If both parents were `AA`, no child could inherit an `a` allele.',
          'Both I-1 and I-2 are unshaded (unaffected), so neither is `aa`.',
          null,
          'Unshaded shapes represent unaffected individuals, not `aa`.'
        ],
        explain: 'Because affected child II-1 (`aa`) needed one `a` from each parent while both parents are unaffected, both I-1 and I-2 must be **heterozygous carriers (`Aa`)**.'
      },
      {
        type: 'dropdown',
        skill: heredPedigree,
        stem: 'Complete the human genetics facts: In humans, the [[0]] determines sex by passing either an X or a Y chromosome, and [[1]] can change an organism’s phenotype without altering its DNA.',
        blanks: [
          { options: ['father', 'mother', 'older sibling'], answer: 0 },
          { options: ['environmental factors', 'Punnett squares', 'centromeres'], answer: 0 }
        ],
        hint: 'Which parent carries XY, and what outside conditions (like nutrition or soil pH) affect traits?',
        explain: 'The **father** (XY) passes either X or Y; **environmental factors** such as nutrition, sunlight, or temperature also shape phenotype.'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'A farmer crosses a **purebred** red cow (`RR`) with a **purebred** white bull (`WW`), and 100% of the **hybrid** calves (`RW`) grow roan coats showing *both* red hairs and white hairs side by side. Which inheritance pattern is this?',
        choices: [
          'Incomplete dominance, because red and white blended into solid pink hair',
          'Codominance, because both `R` and `W` alleles are fully and separately expressed',
          'Simple recessive inheritance, because white masked red completely',
          'A sex-linked trait carried only on the Y chromosome'
        ],
        answer: 1,
        hint: 'Notice both purebred parents (`RR`, `WW`) produce hybrid (`RW`) calves showing *both* traits distinctly, not a single blended color.',
        coach: [
          'In incomplete dominance, individual hairs would blend into an intermediate pink color rather than showing both red and white hairs side by side.',
          null,
          'Neither red nor white was masked here—both appear together.',
          'Both male and female calves can show roan coat color on autosomal genes.'
        ],
        explain: 'Crossing **purebred** `RR × WW` gives **hybrid (`RW`)** calves; seeing **both red and white hairs fully expressed** without blending is **codominance**.'
      },
      {
        type: 'dropdown',
        skill: heredPedigree,
        stem: 'In a typical human body cell, the 46 chromosomes form 23 [[0]] pairs: 22 pairs are [[1]] (carrying general body traits in both sexes) and 1 pair consists of sex chromosomes (`XX` or `XY`).',
        blanks: [
          { options: ['homologous', 'identical twin', 'codominant'], answer: 0 },
          { options: ['autosomes', 'gametes', 'zygotes'], answer: 0 }
        ],
        hint: 'Matching pairs with one chromosome from each parent are called homologous pairs; pairs 1–22 are non-sex chromosomes.',
        explain: 'Human body cells contain 23 **homologous** pairs—22 pairs of **autosomes** (non-sex chromosomes) plus 1 pair of sex chromosomes.'
      }
    ],
    keyPoints: [
      'Genotype is the allele pair (BB = purebred/homozygous, Bb = hybrid/heterozygous, bb); phenotype is the observable trait.',
      'In a dominant/recessive cross Bb × Bb, genotype is 1:2:1 (25% BB : 50% Bb : 25% bb) while phenotype is 3:1 (75% : 25%).',
      'Incomplete dominance blends heterozygotes (RW = pink), whereas codominance expresses both alleles fully (Type AB blood or spotted coats).',
      'Humans have 23 homologous chromosome pairs (22 pairs of autosomes + 1 pair of sex chromosomes XX/XY); unaffected parents having an affected child in a pedigree are carriers (Aa).'
    ],
    quiz: [
      {
        type: 'fill',
        skill: heredPunnett,
        followUp: true,
        stem: 'In pea plants, tall (`T`) is dominant over short (`t`). Cross a heterozygous tall plant (`Tt`) with a short plant (`tt`). What percent of offspring are expected to be short (`tt`)?',
        suffix: '%',
        answer: [50],
        hint: 'Fill a 2×2 square with `T, t` across the top and `t, t` down the side.',
        explain: 'The boxes are `Tt, Tt, tt, tt`, so 2 of 4 (**50%**) are short (`tt`).'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'A dark-haired guinea pig (`BB`) is crossed with a white-haired guinea pig (`bb`), and all 6 babies (`F₁`) have dark hair. A student concludes, “The white allele (`b`) disappeared forever.” Is the student right?',
        choices: [
          'Yes, dominant alleles erase recessive alleles permanently.',
          'No, all babies are `Bb` carriers and can pass `b` to future offspring.',
          'Yes, unless the babies live in a cold climate.',
          'No, half the babies must actually have white hair.'
        ],
        answer: 1,
        hint: 'Write the genotype of every baby from `BB × bb`. Do they still carry `b`?',
        coach: [
          'A dominant allele masks a recessive allele in phenotype; it does not destroy it.',
          null,
          'Temperature does not recreate an allele that was destroyed; `b` is simply still present in `Bb`.',
          'In `BB × bb`, 100% of offspring are `Bb` and show dark hair.'
        ],
        explain: 'All `F₁` offspring are **heterozygous (`Bb`)**—the `b` allele is masked, not gone, and can reappear if two `Bb` individuals cross.'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'In four-o’clock flowers (incomplete dominance), `RR` is red, `RW` is pink, and `WW` is white. Cross a pink (`RW`) flower with a white (`WW`) flower. What phenotypes are expected?',
        choices: [
          '100% pink',
          '75% red and 25% white',
          '25% red, 50% pink, and 25% white',
          '50% pink and 50% white'
        ],
        answer: 3,
        hint: 'Cross `R, W` with `W, W` in a 2×2 grid.',
        coach: [
          '100% pink requires crossing `RR × WW`.',
          'Neither parent has two `R` alleles, so `RR` (red) cannot form.',
          'That 1:2:1 ratio comes from `RW × RW`, not `RW × WW`.',
          null
        ],
        explain: 'The four boxes of `RW × WW` are `RW, RW, WW, WW`—**50% pink (`RW`) and 50% white (`WW`)**.'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        followUp: true,
        stimulus: pedigreeSvg,
        stem: 'Suppose affected daughter **II-1** (`aa`) later has children with a man who is homozygous unaffected (`AA`). What percent of their children are expected to show the recessive condition?',
        choices: ['25%', '50%', '100%', '0% (all are `Aa` carriers)'],
        answer: 3,
        hint: 'Cross `aa × AA`: what genotype does every child receive?',
        coach: [
          'Every child gets `A` from the father and `a` from the mother—can any child be `aa`?',
          '50% would happen only if the father were heterozygous (`Aa`).',
          '100% affected would happen only if both parents were `aa`.',
          null
        ],
        explain: 'Crossing `aa × AA` produces 100% **Aa** carriers, so **0%** of the children show the recessive condition.'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        stem: 'Two genetically identical hydrangea cuttings are planted in separate yards. Plant A grows in acidic soil and blooms blue; Plant B grows in alkaline soil and blooms pink. What does this demonstrate?',
        choices: [
          'Plant B mutated into a completely new species.',
          'Environment can alter phenotype despite identical DNA.',
          'Asexual plant cuttings never share the same DNA.',
          'Alkaline soil destroys all genes for flower color.'
        ],
        answer: 1,
        hint: 'Both cuttings share the exact same DNA, yet show different flower colors in different soils.',
        coach: [
          'Soil pH changed which pigment formed; it did not create a new species.',
          null,
          'Cuttings from one parent plant are clones with identical DNA.',
          'The genes are intact—soil pH simply changes how the pigment gene is expressed.'
        ],
        explain: 'Identical genotypes in different soils producing different flower colors show that **environment shapes phenotype**.'
      },
      {
        type: 'dropdown',
        skill: heredPedigree,
        stem: 'In human reproduction, an egg always carries an [[0]] chromosome, while a sperm carries either an X or a Y chromosome, giving each pregnancy about a [[1]]% chance of an XY embryo.',
        blanks: [
          { options: ['X', 'Y', 'XY'], answer: 0 },
          { options: ['25', '50', '75'], answer: 1 }
        ],
        hint: 'Females are XX; half of sperm carry X and half carry Y.',
        explain: 'Eggs carry **X**, and because half of sperm carry Y, there is a **50%** chance of an XY embryo.'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'In human ABO blood types, alleles `I^A` and `I^B` are **codominant** with each other. If a parent with Type AA (`I^A I^A`) has children with a parent with Type BB (`I^B I^B`), what blood type will all of their **hybrid** (`I^A I^B`) children have?',
        choices: [
          'Type AB, because both `I^A` and `I^B` markers are fully expressed',
          'Type A only, because `I^A` is dominant over `I^B`',
          'Type O, because A and B cancel out',
          'Half Type A and half Type B'
        ],
        answer: 0,
        hint: 'When two alleles are codominant in a heterozygote (`I^A I^B`), both traits appear fully.',
        coach: [
          null,
          'Neither `I^A` nor `I^B` masks the other; both are codominant.',
          'Type O requires two recessive `i` alleles, neither of which is present here.',
          'Every child gets `I^A` from one parent and `I^B` from the other, so 100% are `I^A I^B`.'
        ],
        explain: 'Crossing `I^A I^A × I^B I^B` yields 100% `I^A I^B`. Because `I^A` and `I^B` are **codominant**, every child expresses both markers (**Type AB**).'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        stem: 'A genetics counselor examines a human karyotype (chromosome map) showing **23 homologous pairs**: Pairs 1–22 appear identical in males and females, while Pair 23 is `XY`. Which statement accurately describes Pairs 1–22?',
        choices: [
          'They are **autosomes** in homologous pairs carrying non-sex traits.',
          'They exist only in haploid sperm and egg cells, not body cells.',
          'They are identical copies formed by asexual mitosis with zero alleles.',
          'They are **sex chromosomes** found only in male body cells.'
        ],
        answer: 0,
        hint: 'Distinguish the 22 non-sex chromosome pairs from Pair 23 (`XX` or `XY`).',
        coach: [
          null,
          'Haploid gametes have 23 *single* chromosomes, not 23 *pairs*.',
          'Each homologous pair matches one maternal and one paternal chromosome carrying thousands of genes.',
          'Pair 23 (`XX`/`XY`) is the sex chromosome pair; Pairs 1–22 are shared by both sexes.'
        ],
        explain: 'Pairs 1–22 are **autosomes** (44 total chromosomes) arranged as **homologous pairs**—one inherited from each parent—while Pair 23 determines sex.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: heredPunnett,
        stem: 'In cattle, hornless/polled (`P`) is dominant to horned (`p`). Cross two heterozygous polled cattle (`Pp × Pp`). What percent of calves are expected to be **homozygous dominant (`PP`)**?',
        suffix: '%',
        answer: [25],
        hint: 'How many of the 4 boxes in `Pp × Pp` are `PP`?',
        explain: 'One out of four boxes is `PP`, which is **25%**.'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'Two black-furred mice (`Bb × Bb`) produce 3 black babies and 1 tan baby (`bb`). If they have a fifth baby, what is the probability it will also have tan fur (`bb`)?',
        choices: ['25%, since each birth is independent', '0%, since they had a tan baby', '50%', '75%'],
        answer: 0,
        hint: 'Does a previous birth change the alleles in the next sperm and egg?',
        coach: [
          null,
          'Past offspring do not use up alleles; each fertilization starts fresh.',
          '50% would come from `Bb × bb`, not `Bb × Bb`.',
          '75% is the probability of *black* fur (`BB` or `Bb`), not tan (`bb`).'
        ],
        explain: 'Each pregnancy is independent: in `Bb × Bb`, the probability of `bb` stays **25%** every time.'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        stem: 'In a family pedigree, both parents show a rare genetic condition and all four of their children also show it. Which pattern fits best if the trait is recessive?',
        choices: [
          'Both parents must be homozygous dominant (`AA`).',
          'Only one parent carries a single recessive allele.',
          'A recessive trait never appears twice in a row.',
          'Both parents are `aa`, so every child inherits `aa`.'
        ],
        answer: 3,
        hint: 'If both parents are homozygous recessive (`aa`), what alleles can they pass on?',
        coach: [
          'Two `AA` parents cannot have affected children under a recessive pattern.',
          'For a recessive trait, both parents must supply an `a` allele.',
          'Recessive traits *can* appear in consecutive generations whenever two `aa` (or `aa × Aa`) parents have children.',
          null
        ],
        explain: 'When both parents are **homozygous recessive (`aa`)**, 100% of their children inherit `aa`.'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        stem: 'A person inherits a gene variant that raises cholesterol risk, yet lowers their blood cholesterol into the healthy range through daily exercise and diet. What does this show?',
        choices: [
          'Exercise rewrites DNA chromosomes in blood cells.',
          'Genes alone decide 100% of adult health outcomes.',
          'Phenotype reflects both genes and lifestyle/environment.',
          'Cholesterol is inherited only on the Y chromosome.'
        ],
        answer: 2,
        hint: 'Connect inherited risk (genotype) with diet and exercise (environment).',
        coach: [
          'Lifestyle does not rewrite your inherited gene sequence.',
          'If genes decided 100%, diet and exercise could not lower cholesterol.',
          null,
          'Cholesterol regulation involves many genes across non-sex chromosomes.'
        ],
        explain: 'Both **genetics** and **environment/lifestyle** interact to produce a person’s observable health traits (**phenotype**).'
      },
      {
        type: 'mc',
        skill: heredPunnett,
        stem: 'A horticulturist crosses two **purebred** pea plants—one homozygous tall (`TT`) and one homozygous short (`tt`)—and gets 100% **hybrid** (`Tt`) offspring. Next, in a separate **codominance** cross (`BB × WW` spotted flowers), the `BW` hybrids show both blue and white petals. Which statement correctly matches both terms?',
        choices: [
          '`Tt` and `BW` are purebred (homozygous); codominance blends blue and white.',
          'All offspring in `TT × tt` are short because `t` is hybrid.',
          '`TT`/`WW` are purebred; `Tt`/`BW` are hybrid; codominance shows both.',
          'Codominance means one allele hides the other completely.'
        ],
        answer: 2,
        hint: 'Match purebred = same two alleles (homozygous), hybrid = two different alleles (heterozygous), and codominance = both express fully.',
        coach: [
          'Different alleles (`Tt`, `BW`) are heterozygous (hybrid), and codominance shows both traits without blending.',
          '`Tt` carries the dominant `T` allele, so all `Tt` pea plants are tall.',
          null,
          'Hiding an allele completely is simple dominance, not codominance.'
        ],
        explain: '**Purebred** means homozygous (`TT`, `tt`, `BB`, `WW`), **hybrid** means heterozygous (`Tt`, `BW`), and **codominance** expresses both alleles fully without blending.'
      },
      {
        type: 'mc',
        skill: heredPedigree,
        stem: 'Why does a recessive genetic condition carried on an **autosome** (such as chromosome 7) affect both sons and daughters equally, unlike a trait carried on the Y chromosome?',
        choices: [
          'Only females carry autosomes in their body cells.',
          'Autosomes never participate in meiosis.',
          'Sons inherit two Y chromosomes from their mother.',
          'Autosomes form homologous pairs shared by both sexes.'
        ],
        answer: 3,
        hint: 'Check which chromosomes are shared identically across both sexes (pairs 1–22 vs. pair 23).',
        coach: [
          'Both males and females carry 22 pairs of autosomes.',
          'All 23 homologous pairs separate during meiosis to form gametes.',
          'Mothers carry `XX` and always pass an `X` chromosome.',
          null
        ],
        explain: 'Because **autosomes** (pairs 1–22) are present as homologous pairs in both males (`XY`) and females (`XX`), autosomal traits pass equally to sons and daughters.'
      }
    ]
  });

  // =========================================================================
  // 6. s-dna — DNA and Modern Genetics (15m)
  // =========================================================================
  const dnaLadderSvg = (function () {
    let s = '<rect width="460" height="176" fill="#fff"/>';
    s += F.text(230, 18, 'DNA Complementary Base Pairing & mRNA Transcription', { size: 12.5, weight: 700, anchor: 'middle' });
    // Backbones
    s += F.line(40, 48, 420, 48, '#1e3a8a', 4);
    s += F.line(40, 106, 420, 106, '#1e3a8a', 4);
    s += F.text(42, 36, 'DNA Strand 1 (Template)', { size: 11, weight: 700, color: '#1e3a8a' });
    s += F.text(42, 124, 'DNA Strand 2 (Complement)', { size: 11, weight: 700, color: '#1e3a8a' });
    const top = ['T', 'A', 'C', 'G', 'G', 'A'];
    const bot = ['A', 'T', 'G', 'C', 'C', 'T'];
    const rna = ['A', 'U', 'G', 'C', 'C', 'U'];
    const col = { A: '#2563eb', T: '#ea580c', C: '#15803d', G: '#7c3aed', U: '#dc2626' };
    for (let i = 0; i < 6; i++) {
      const x = 86 + i * 56;
      s += F.line(x, 50, x, 104, '#94a3b8', 2);
      s += '<rect x="' + (x - 13) + '" y="42" width="26" height="20" rx="4" fill="' + col[top[i]] + '"/>';
      s += F.text(x, 56, top[i], { size: 12, weight: 700, anchor: 'middle', color: '#fff' });
      s += '<rect x="' + (x - 13) + '" y="92" width="26" height="20" rx="4" fill="' + col[bot[i]] + '"/>';
      s += F.text(x, 106, bot[i], { size: 12, weight: 700, anchor: 'middle', color: '#fff' });
      // mRNA below
      s += '<rect x="' + (x - 13) + '" y="140" width="26" height="20" rx="4" fill="' + col[rna[i]] + '"/>';
      s += F.text(x, 154, rna[i], { size: 12, weight: 700, anchor: 'middle', color: '#fff' });
    }
    s += F.text(42, 154, 'mRNA:', { size: 11, weight: 700, color: '#dc2626' });
    s += F.text(280, 171, 'Codon 1: AUG   |   Codon 2: CCU', { size: 11, weight: 700, anchor: 'middle', color: '#475569' });
    return F.fig(
      F.svg(460, 176, 'DNA double-strand pairing T-A, A-T, C-G, G-C and mRNA copy AUG CCU', s),
      '<strong>Base-pair rules:</strong> In DNA, <strong>A pairs with T</strong> and <strong>C pairs with G</strong>. In mRNA, <strong>U</strong> replaces T when copying from the template strand.'
    );
  })();

  const codonTable = `**Practice Genetic Code Chart (mRNA Codons)**

| mRNA Codon | Amino Acid / Signal |
|---|---|
| AUG | Methionine (Start) |
| GCA | Alanine |
| UCU | Serine |
| UUC | Phenylalanine |
| UAA | Stop |`;

  const dnaCode = 'Decode DNA base pairing, proteins, and mutations';
  const dnaBiotech = 'Evaluate biotechnology claims and evidence';

  L({
    id: 's-dna',
    guided: true,
    objectives: [
      'Apply base-pairing rules, trace DNA → mRNA → protein synthesis, and explain mutations',
      'Distinguish testable scientific evidence from ethical or value claims in biotechnology passages'
    ],
    examples: {
      [dnaCode]: 'DNA structure, protein synthesis, and mutations',
      [dnaBiotech]: 'Modern genetics and biotechnology'
    },
    body: `
      **Quick check** · A 9-letter code is read three letters at a time (**CAT DOG ANT**). How many 3-letter words are in the message?

      :::solution Check the grouping
      9 ÷ 3 = **3 words**. Cells read genetic bases in 3-letter groups called codons in the exact same way.
      :::

      A clinic offers a DNA test for heart risk, while a grocery sells disease-resistant genetically modified (GM) papaya. How does a microscopic chemical code shape traits—and how do you separate lab facts from opinions about genetic technology?

      :::solution Think before reading
      Consider what DNA tells a cell to build, and which claims can be tested by measurement versus debated as values.
      :::

      ## DNA structure, protein synthesis, and mutations

      **DNA** is the double-helix molecule inside cells storing hereditary instructions. DNA coils into **chromosomes**—human body cells hold **46 chromosomes (23 pairs)**, while gametes hold **23**. Each **gene** is a DNA segment coding for a **protein**.

      DNA’s two strands link via **complementary base pairing**: **A** pairs with **T**, and **C** pairs with **G**.

      ${dnaLadderSvg}

      During **protein synthesis**, a cell copies one gene into **mRNA** (where **U** replaces T). A **ribosome** reads the mRNA in three-base **codons**, linking matching **amino acids** into a folded protein.

      ${codonTable}

      :::example Base pairing and translating a short code
      Suppose a DNA strand reads **TAC CGT AGA**.
      - Complementary **DNA** (T↔A, C↔G): **ATG GCA TCT**.
      - **mRNA** copy from the first strand (U replaces T): **AUG GCA UCU** → **Methionine – Alanine – Serine**.
      A **mutation** changes the DNA sequence. Swapping one base (**UCU** → **UAA**) inserts an early **Stop** and alters the protein, without deleting a whole chromosome.
      :::

      If you watch the video, listen for the three steps moving information from DNA to a finished protein.

      {{video}}

      {{check:0}}

      {{check:1}}

      ## Modern genetics and biotechnology

      **Biotechnology** applies DNA tools to medicine and farming—making human **insulin** in bacteria, breeding pest-resistant **GMO crops**, **genetic testing**, and **gene therapy**.

      Read biotechnology passages to separate **scientific evidence** (measured data such as crop yield or side effects) from **ethical or value judgments** (what society *should* allow or personal values).

      :::example Separating data from opinion
      *“In a 3-year trial, GM corn needed 45% less pesticide spray than standard corn. Still, some shoppers feel companies should not patent living crops.”*
      - **Scientific evidence**: 45% less pesticide spray measured in a 3-year trial.
      - **Value claim**: Whether companies *should* patent seeds.
      :::

      {{check:2}}

      {{check:3}}

      Now close the loop: a genetic test reads DNA base sequences (measurable lab evidence), while deciding how to share results or label GM papaya involves **ethical choices** beyond lab data.
    `,
    checks: [
      {
        type: 'fill',
        skill: dnaCode,
        stem: 'A template DNA strand has the base sequence **ATG CGA**. Write the complementary **DNA** sequence using A, T, C, and G.',
        answer: ['TACGCT', 'TAC GCT'],
        hint: 'Remember DNA base pairing: A pairs with T, and C pairs with G (no U in DNA).',
        explain: 'Pairing A↔T and C↔G turns `ATG CGA` into **TAC GCT**.'
      },
      {
        type: 'mc',
        skill: dnaCode,
        stimulus: codonTable,
        contextInLesson: true,
        stem: 'A single-base mutation changes an mRNA codon from **UCU** (Serine) to **UAA** (Stop). What is the most likely result?',
        choices: [
          'The cell loses an entire chromosome during mitosis.',
          'The ribosome stops building the protein early, producing a shortened, nonworking protein.',
          'The ribosome adds an extra Methionine at the end.',
          'Nothing changes because DNA only codes for lipids, not proteins.'
        ],
        answer: 1,
        hint: 'Check what `UAA` means in the codon chart.',
        coach: [
          'A single-base change alters one codon; it does not delete a whole chromosome.',
          null,
          '`AUG` is Methionine (Start); `UAA` signals Stop.',
          'Genes on DNA code for amino acid chains that fold into proteins.'
        ],
        explain: 'Changing `UCU` to `UAA` creates a premature **Stop** codon, cutting the protein short without deleting a chromosome.'
      },
      {
        type: 'drag',
        skill: dnaBiotech,
        stem: 'Sort each statement from a biotechnology report into Scientific evidence or Ethical / value judgment.',
        items: [
          'Bacteria carrying the human insulin gene produced 99% pure insulin in lab vats.',
          'GM soybeans had 18% fewer beetle-damaged leaves in test plots.',
          'Food labels ought to tell shoppers whenever a crop has inserted genes.',
          'Governments should ban editing human embryo DNA.'
        ],
        targets: [
          { label: 'Scientific evidence (measurable)', answer: [0, 1] },
          { label: 'Ethical / value judgment (opinion)', answer: [2, 3] }
        ],
        hint: 'Look for numbers measured in trials versus words like *ought* or *should*.',
        explain: 'Measurements of insulin purity and leaf damage are **scientific evidence**; statements about what governments or labels *ought* or *should* do are **ethical/value judgments**.'
      },
      {
        type: 'mc',
        skill: dnaBiotech,
        stem: 'An article states: “Engineered salmon grow to market weight in 18 months instead of 30 months, so supermarkets should avoid selling them because altering animal genes feels unnatural.” Which part is a factual finding rather than a value judgment?',
        choices: [
          'Supermarkets should avoid selling engineered salmon.',
          'Altering animal genes feels unnatural.',
          'Engineered salmon reach market weight in 18 months rather than 30 months.',
          'Consumers prefer natural salmon over faster-growing fish.'
        ],
        answer: 2,
        hint: 'Find the claim that can be checked directly with a calendar and a scale.',
        coach: [
          'What stores *should* do is a policy/value choice.',
          'Whether something feels “unnatural” is a personal value judgment.',
          null,
          'The sentence did not measure consumer preference; it gave growth time.'
        ],
        explain: 'Growth time (18 vs. 30 months) is a measurable **scientific observation**; “should avoid” and “feels unnatural” are **value judgments**.'
      }
    ],
    keyPoints: [
      'Human body cells have 46 chromosomes (23 pairs); gametes have 23.',
      'In DNA, A pairs with T and C pairs with G; mRNA uses U instead of T.',
      'Protein synthesis: DNA → mRNA (3-base codons) → amino acid chain at a ribosome.',
      'Separate measurable biotechnology trial data from ethical “should/ought” opinions.'
    ],
    quiz: [
      {
        type: 'fill',
        skill: dnaCode,
        followUp: true,
        stem: 'A segment of DNA has the base sequence **CCT AGA**. Write the complementary **DNA** strand.',
        answer: ['GGATCT', 'GGA TCT'],
        hint: 'Match C with G, T with A, and A with T.',
        explain: 'C→G, C→G, T→A, A→T, G→C, A→T gives **GGA TCT**.'
      },
      {
        type: 'mc',
        skill: dnaCode,
        stimulus: codonTable,
        stem: 'An mRNA strand reads **AUG GCA UUC UAA**. Using the practice genetic code chart, which amino acid sequence is built at the ribosome?',
        choices: [
          'Methionine – Alanine – Phenylalanine',
          'Methionine – Serine – Alanine',
          'Alanine – Serine – Phenylalanine',
          'Serine – Phenylalanine – Methionine'
        ],
        answer: 0,
        hint: 'Look up each 3-base codon in order: `AUG`, `GCA`, `UUC`, `UAA`.',
        coach: [
          null,
          '`GCA` codes for Alanine, not Serine (`UCU`).',
          '`AUG` is the first codon (Methionine), not Alanine.',
          'Read the codons in order from left to right starting with `AUG`.'
        ],
        explain: '`AUG` = Methionine, `GCA` = Alanine, `UUC` = Phenylalanine, and `UAA` signals **Stop**.'
      },
      {
        type: 'mc',
        skill: dnaCode,
        stem: 'A healthy human liver cell contains 46 chromosomes. How many chromosomes are in a human egg cell, and why?',
        choices: [
          '46, so the egg can divide by mitosis immediately',
          '23, so that fertilization with a 23-chromosome sperm restores 46 chromosomes',
          '92, so the embryo has spare DNA',
          '12, because liver cells hold four sets of chromosomes'
        ],
        answer: 1,
        hint: 'Think about what happens when sperm and egg combine at fertilization.',
        coach: [
          'Two 46-chromosome gametes would combine to 92 chromosomes.',
          null,
          'Gametes have *half* the body cell count, not double.',
          'Human body cells have 2 sets of 23 (46 total).'
        ],
        explain: 'Eggs and sperm each carry **23 chromosomes** so fertilization restores the normal diploid count of **46**.'
      },
      {
        type: 'mc',
        skill: dnaBiotech,
        followUp: true,
        stem: 'A farm report states: “Over four seasons, Bt cotton plots produced 14% higher yield with half as many insecticide applications. However, local farmers should reject patented seeds to protect traditional seed saving.” Which statement is testable scientific evidence?',
        choices: [
          'Farmers should reject patented seeds.',
          'Traditional seed saving is better for rural communities.',
          'Bt cotton plots produced 14% higher yield with half as many insecticide sprays.',
          'Patented seeds are unfair to small farms.'
        ],
        answer: 2,
        hint: 'Which statement reports numbers recorded in test plots?',
        coach: [
          '“Should reject” is an ethical or economic recommendation.',
          'Saying one practice is “better” depends on values unless a specific outcome is measured.',
          null,
          '“Unfair” is a value judgment, not a field measurement.'
        ],
        explain: 'Yield (+14%) and insecticide applications (halved) are **measurable field evidence**; fairness and seed-patent policies are **value judgments**.'
      },
      {
        type: 'dropdown',
        skill: dnaCode,
        stem: 'During protein synthesis, a gene’s DNA code is copied into [[0]], which travels to a [[1]] where three-base codons are translated into amino acids.',
        blanks: [
          { options: ['mRNA', 'lipids', 'starch'], answer: 0 },
          { options: ['vacuole', 'ribosome', 'cell wall'], answer: 1 }
        ],
        hint: 'Pick the single-stranded messenger molecule first, then the protein-building organelle.',
        explain: 'DNA is transcribed into **mRNA**, which carries 3-base codons to a **ribosome** to assemble amino acids.'
      },
      {
        type: 'mc',
        skill: dnaBiotech,
        stem: 'Scientists insert the human gene for insulin into *E. coli* bacteria, and the bacteria begin producing human insulin identical to pancreas insulin. Why does this work?',
        choices: [
          'Human DNA changes into bacterial cell walls automatically.',
          'Insulin is a carbohydrate made by bacterial chloroplasts.',
          'Bacteria have 46 human chromosomes inside a nucleus.',
          'Bacteria share the same genetic code and translate human codons.'
        ],
        answer: 3,
        hint: 'Ask why a bacterium can read human genetic instructions accurately.',
        coach: [
          'A single inserted gene produces a specific protein, not cell walls.',
          'Insulin is a protein, and bacteria lack chloroplasts.',
          'Bacteria have circular DNA without 46 human chromosomes.',
          null
        ],
        explain: 'Because the **genetic code is nearly universal** across all life, bacterial ribosomes translate the human gene’s mRNA codons into the exact human insulin protein.'
      }
    ],
    recall: [
      {
        type: 'fill',
        skill: dnaCode,
        stem: 'In a double-stranded DNA sample, **22%** of the bases are adenine (**A**). What percent of the bases are thymine (**T**)?',
        suffix: '%',
        answer: [22],
        hint: 'Every A in double-stranded DNA pairs with one T.',
        explain: 'Because A always pairs with T in double-stranded DNA, **%T = %A = 22%**.'
      },
      {
        type: 'mc',
        skill: dnaCode,
        stem: 'A single DNA base substitution changes one amino acid in the hemoglobin protein, causing red blood cells to bend into a sickle shape. Why does such a tiny DNA change affect the whole cell?',
        choices: [
          'Swapping one amino acid alters how hemoglobin folds and works.',
          'Changing one base deletes half of chromosome 11.',
          'One base change stops ribosomes from existing in the body.',
          'The substitution converts DNA directly into starch.'
        ],
        answer: 0,
        hint: 'Remember how a protein’s amino acid sequence determines its 3-D shape and job.',
        coach: [
          null,
          'A single-base substitution alters one codon, not half a chromosome.',
          'Ribosomes still work normally; they simply insert the altered amino acid.',
          'DNA codes for proteins, never turning directly into starch.'
        ],
        explain: 'Even one changed amino acid can alter how a **protein folds**, changing hemoglobin’s shape and the red blood cell’s form.'
      },
      {
        type: 'mc',
        skill: dnaBiotech,
        stimulus: 'In a small 1-year clinical trial of gene therapy for an inherited blood disorder, 9 of 10 patients stopped needing monthly blood transfusions during the 12 months after treatment.',
        stem: 'Which conclusion is best supported by this trial data, and what limitation remains?',
        choices: [
          'The therapy is proven 100% permanent for every human for life.',
          'Gene therapy failed because 1 patient still needed transfusions.',
          'The trial proves gene therapy is too expensive for clinics.',
          'It helped 9/10 patients for 1 year, while long-term safety needs study.'
        ],
        answer: 3,
        hint: 'Match the claim strictly to 9/10 patients over 1 year, and check what wasn’t measured yet.',
        coach: [
          'A 1-year study of 10 people cannot prove lifelong results for everyone.',
          '9 out of 10 patients improving is a strong positive result, not a failure.',
          'Cost was never mentioned or measured in the trial.',
          null
        ],
        explain: 'The data supports a 1-year benefit in 9 of 10 patients, while **long-term safety and results beyond 1 year** still need follow-up.'
      },
      {
        type: 'mc',
        skill: dnaBiotech,
        stem: 'A brochure for at-home genetic ancestry and health testing makes four statements. Which one is a value judgment rather than a scientific fact?',
        choices: [
          'Your saliva sample contains epithelial cheek cells with nuclear DNA.',
          'Comparing DNA markers can identify variants linked to lactose intolerance.',
          'Every adult has a moral duty to share their DNA results with relatives.',
          'Sequencing machines read A, T, C, and G base patterns.'
        ],
        answer: 2,
        hint: 'Look for a claim about moral obligation rather than lab biology.',
        coach: [
          'Saliva truly contains cheek cells with DNA—a testable biological fact.',
          'DNA marker testing for lactose-intolerance variants is a testable lab method.',
          null,
          'DNA sequencing reads base patterns—a factual description of the tool.'
        ],
        explain: 'Claims about a **moral duty** are value judgments; the other three describe testable biological facts.'
      }
    ]
  });

  // =========================================================================
  // 7. s-evolution — Evolution and Natural Selection (15m)
  // =========================================================================
  const beakChart = F.fig(
    F.lineChart({
      title: 'Practice Field Data: Average Finch Beak Depth Over 6 Years',
      labels: ['Yr 1', 'Yr 2', 'Yr 3*', 'Yr 4', 'Yr 5', 'Yr 6'],
      values: [8.8, 8.9, 9.8, 10.1, 9.6, 9.2],
      ymin: 8,
      ymax: 11,
      ystep: 1,
      xlabel: 'Study year (*Drought in Year 3 left mostly large, hard seeds)',
      ylabel: 'Average beak depth (mm)',
      colorTrend: true,
      notes: [
        { i: 1, text: 'drought begins', dx: -6, dy: -12, color: '#15803d' },
        { i: 3, text: 'rains return', dx: 12, dy: -10, color: '#ea580c' }
      ]
    }),
    '<strong>Practice data:</strong> Average beak depth climbed from 8.9 mm to 10.1 mm during the drought (Years 3–4) as deeper-beaked birds survived and reproduced, then eased toward 9.2 mm when rains brought small seeds back.'
  );

  const fossilTable = `**Practice Strata Table: Undisturbed Canyon Rock Layers**

| Layer | Depth (m) | Approx. Age (mya) | Fossils Found |
|---|---:|---:|---|
| Top (A) | 5 | 12 | Modern-style hoofed mammals, grasses |
| Middle (B) | 35 | 38 | Early four-toed hoofed mammals, ferns |
| Bottom (C) | 80 | 65 | Small 5-toed forest mammals, early flowering plants |`;

  const cladoSvg = (function () {
    let s = '<rect width="450" height="175" fill="#fff"/>';
    s += F.text(225, 18, 'Simple Evolutionary Tree (Cladogram)', { size: 12.5, weight: 700, anchor: 'middle' });
    // Main trunk line
    s += F.line(40, 145, 360, 45, '#1e3a8a', 2.4);
    // Branches
    s += F.line(90, 129, 90, 45, '#2563eb', 2.2);
    s += F.line(170, 104, 170, 45, '#2563eb', 2.2);
    s += F.line(250, 79, 250, 45, '#2563eb', 2.2);
    s += F.line(330, 54, 330, 45, '#2563eb', 2.2);
    // Labels
    s += F.text(90, 36, 'Shark', { size: 12, weight: 700, anchor: 'middle' });
    s += F.text(170, 36, 'Frog', { size: 12, weight: 700, anchor: 'middle' });
    s += F.text(250, 36, 'Lizard', { size: 12, weight: 700, anchor: 'middle' });
    s += F.text(330, 36, 'Rabbit', { size: 12, weight: 700, anchor: 'middle' });
    // Derived traits on trunk
    s += '<circle cx="66" cy="137" r="4" fill="#ea580c"/>' + F.text(68, 156, 'Backbone', { size: 11, color: '#9a3412', weight: 700 });
    s += '<circle cx="132" cy="116" r="4" fill="#ea580c"/>' + F.text(136, 134, 'Four limbs', { size: 11, color: '#9a3412', weight: 700 });
    s += '<circle cx="212" cy="91" r="4" fill="#ea580c"/>' + F.text(216, 110, 'Amniotic egg', { size: 11, color: '#9a3412', weight: 700 });
    s += '<circle cx="292" cy="66" r="4" fill="#ea580c"/>' + F.text(296, 86, 'Hair / fur', { size: 11, color: '#9a3412', weight: 700 });
    return F.fig(
      F.svg(450, 175, 'Cladogram branching Shark, Frog, Lizard, and Rabbit with traits Backbone, Four limbs, Amniotic egg, and Hair', s),
      '<strong>Reading the tree:</strong> Each orange dot marks a shared trait. <strong>Lizard and Rabbit</strong> share the most recent common ancestor (after amniotic egg); Shark branches off earliest.'
    );
  })();

  const evoSelect = 'Explain natural selection and population change';
  const evoEvidence = 'Interpret evidence for evolution and trees';

  L({
    id: 's-evolution',
    guided: true,
    objectives: [
      'Explain natural selection, speciation, genetic drift, and extinction in populations',
      'Interpret fossil layers, homologous structures, DNA comparisons, and evolutionary trees'
    ],
    examples: {
      [evoSelect]: 'Natural selection and population change',
      [evoEvidence]: 'Evidence for evolution and evolutionary trees'
    },
    body: `
      **Quick check** · On a snowy hillside, a brown rabbit and a white rabbit sit side by side. Which rabbit is less likely to be spotted by a hawk, and why?

      :::solution Check the survival advantage
      The **white rabbit** blends in with the snow, so it is less likely to be caught and more likely to survive and pass on its coat-color alleles.
      :::

      Farmers spray the same bug killer on a beetle field for five summers. In Year 1, 95% of beetles die; by Year 5, fewer than 20% die. Did individual beetles choose to mutate, or did something else shift the population?

      :::solution Make a prediction
      Think about whether any beetles were already resistant in Year 1 before spraying began.
      :::

      ## Natural selection and population change

      An **adaptation** is an inherited trait (like camouflage) that improves survival and reproduction. **Natural selection** shifts traits in a *population* over generations:

      1. **Overproduction**: more offspring are born than resources support.
      2. **Inherited variation**: individuals already differ genetically by chance.
      3. **Selection**: environmental pressures favor traits that fit best.
      4. **Differential reproduction**: survivors leave more offspring, spreading helpful alleles.

      Remember two rules: **individual organisms do not evolve genetically during their lifetime**, and **species do not mutate “because they need to.”**

      ${beakChart}

      :::example Why average beak depth rose during drought
      Average beak depth rose from 8.9 mm to **10.1 mm** during the Year 3–4 drought. Individual birds did *not* stretch their beaks—birds born with deeper beaks cracked tough seeds, survived, and raised deeper-beaked chicks.
      :::

      Other forces also shape populations: **geographic isolation** (a canyon or ocean blocking gene flow) drives **speciation** into new species; **genetic drift** shifts alleles randomly in small bottlenecked groups; and **extinction** occurs when habitats change faster than populations adapt.

      If you watch the video, listen for why natural selection acts on existing variation across generations.

      {{video}}

      {{check:0}}

      {{check:1}}

      ## Evidence for evolution and evolutionary trees

      Scientists trace common ancestry using three clues:

      - **Fossil record**: in undisturbed rock layers, **deeper layers are older** and upper layers are younger.
      - **Homologous structures**: body parts sharing an **ancestral bone plan** (human arm, whale flipper, bat wing), unlike *analogous* wings (bird vs. butterfly) that share only function.
      - **DNA similarity** and **evolutionary trees (cladograms)**: closely related species share more DNA and branch closer together.

      ${fossilTable}

      :::example Reading rock layers and DNA clues
      Layer C (80 m deep, 65 mya) is **oldest**, holding small 5-toed forest mammals before larger hoofed forms appear in Layers B and A.
      :::

      {{check:2}}

      {{check:3}}

      Now close the loop on the beetles: a few already carried a random resistance allele in Year 1; spraying killed susceptible beetles while resistant ones reproduced, leaving mostly resistant beetles by Year 5.
    `,
    checks: [
      {
        type: 'drag',
        skill: evoSelect,
        stem: 'Match each evolutionary process to its correct description.',
        items: [
          'Traits that improve survival become more common over generations.',
          'A river divides one squirrel group until two species form.',
          'A random hurricane wipes out half of a tiny island’s birds, shifting allele frequencies by chance.',
          'An entire species disappears when climate shifts too rapidly.'
        ],
        targets: [
          { label: 'Natural selection', answer: [0] },
          { label: 'Speciation (isolation)', answer: [1] },
          { label: 'Genetic drift', answer: [2] },
          { label: 'Extinction', answer: [3] }
        ],
        hint: 'Match *advantageous survival* to selection, *barrier* to speciation, *random chance* to drift, and *disappears* to extinction.',
        explain: '**Natural selection** favors useful traits, **speciation** follows isolation, **genetic drift** is random allele change in small populations, and **extinction** is species loss.'
      },
      {
        type: 'mc',
        skill: evoSelect,
        stimulus: beakChart,
        contextInLesson: true,
        stem: 'A student looks at the practice finch chart and writes: “During Year 3, small-beaked finches needed bigger beaks, so they mutated their DNA to grow deeper beaks before Year 4.” What is wrong with this explanation?',
        choices: [
          'Deeper-beaked birds survived and raised deeper-beaked chicks.',
          'Beak depth actually decreased in Year 3 of the study.',
          'Droughts prevent any island birds from reproducing.',
          'Small-beaked birds flew to another island to grow beaks.'
        ],
        answer: 0,
        hint: 'Ask when variation exists (before or after need) and whether evolution shifts a population or changes an adult bird.',
        coach: [
          null,
          'Check the chart: beak depth rose from 8.9 to 9.8 mm in Year 3.',
          'Some birds survived and reproduced—shifting the Year 4 average.',
          'Birds cannot change their inherited beak genes by moving islands.'
        ],
        explain: 'Organisms do not mutate on demand; **variation already existed**, and deeper-beaked birds survived the drought and passed those alleles on.'
      },
      {
        type: 'mc',
        skill: evoEvidence,
        stimulus: fossilTable,
        contextInLesson: true,
        stem: 'Using the practice strata table, what does the sequence from Layer C up to Layer A show?',
        choices: [
          'Layer A is older than Layer C because it is closer to the surface.',
          'Mammals shifted from small 5-toed forms to hoofed forms.',
          'Grasses lived 65 million years ago before flowering plants.',
          'Layer B was deposited after Layer A in the canyon.'
        ],
        answer: 1,
        hint: 'Remember that deeper undisturbed layers are older (65 mya) and upper layers are younger (12 mya).',
        coach: [
          'In undisturbed rock, top layers are younger (12 mya) and bottom layers are older (65 mya).',
          null,
          'Grasses appear in Layer A (12 mya), whereas early flowering plants are in Layer C (65 mya).',
          'Layer B (38 mya) is deeper and older than Layer A (12 mya).'
        ],
        explain: 'Reading from the oldest bottom layer (65 mya) to the youngest top layer (12 mya) shows a fossil transition from small 5-toed mammals to modern-style hoofed mammals.'
      },
      {
        type: 'mc',
        skill: evoEvidence,
        stem: 'A student says: “A dragonfly wing and a sparrow wing are homologous structures because both are used for flying.” Which correction is accurate?',
        choices: [
          'They are homologous because insects and birds are closely related.',
          'Neither wing structure is an inherited adaptation for flight.',
          'They are analogous; homologous wings share an ancestral bone plan.',
          'Homologous structures never contain internal bone anatomy.'
        ],
        answer: 2,
        hint: 'Contrast *shared bone ancestry* (homologous) with *same job, different parts* (analogous).',
        coach: [
          'Insects and birds have completely different wing anatomy and distant ancestry.',
          'Both wings are adaptations for flight, just built differently.',
          null,
          'Vertebrate homologous structures such as limbs share the exact same bone pattern.'
        ],
        explain: 'Dragonfly and bird wings share a function without a shared wing ancestor (**analogous**). **Homologous** structures—like a sparrow wing, bat wing, and human arm—share an ancestral bone pattern.'
      }
    ],
    keyPoints: [
      'Natural selection: overproduction → inherited variation → selection → differential reproduction across generations.',
      'Populations evolve over generations; individual organisms do not adapt genetically on demand.',
      'Deeper undisturbed rock layers hold older fossils; homologous structures share ancestral anatomy.',
      'Higher DNA similarity and closer branches on an evolutionary tree indicate a more recent common ancestor.'
    ],
    quiz: [
      {
        type: 'mc',
        skill: evoSelect,
        followUp: true,
        stimulus: 'In a practice survey of peppered moths living in a forest where soot gradually darkens tree bark over 10 years, 80% of moths start out light-colored and 20% start out dark-colored. Birds hunt moths visually during the day.',
        prediction: 'Predict how the percent of dark-colored moths will change over 10 generations on dark bark, and why.',
        predictionHint: 'Which moth color is harder for birds to spot on soot-darkened bark?',
        stem: 'Which outcome best explains how the moth population changes over 10 generations on soot-darkened bark?',
        choices: [
          'Light moths will turn dark during their own lifetime to hide.',
          'Dark moths blend in, survive birds, and leave more offspring.',
          'Both colors will stay at 80% light and 20% dark forever.',
          'Dark moths will die out because soot weakens wings.'
        ],
        answer: 1,
        hint: 'Ask which existing color variant is better camouflaged on dark bark and reproduces more.',
        coach: [
          'Individual adult moths cannot change their wing color genes.',
          null,
          'Differential survival shifts the percentages over generations.',
          'Dark camouflage reduces predation rather than killing dark moths.'
        ],
        explain: 'On dark bark, **dark moths** are harder for birds to spot, so more survive and pass dark-wing alleles to the next generation.'
      },
      {
        type: 'mc',
        skill: evoSelect,
        stem: 'A textbook error claims: “Ancestral giraffes stretched their necks to reach high leaves, and passed those stretched neck muscles to their calves.” How would modern natural selection explain long necks?',
        choices: [
          'Trees shrank every generation until giraffes looked taller.',
          'Calves stretched their necks inside the womb before birth.',
          'Long-necked giraffes never needed leafy tree food.',
          'Giraffes born with longer necks fed more and left more calves.'
        ],
        answer: 3,
        hint: 'Replace “acquired stretching” with inherited variation and differential reproduction.',
        coach: [
          'Shrinking trees would not lengthen giraffe neck bones.',
          'Acquired stretching does not rewrite reproductive DNA.',
          'Reaching high leaves provided *more* food, giving an energy advantage.',
          null
        ],
        explain: 'Natural selection acts on **inherited genetic variation**: giraffes born with longer-neck alleles gained more food and left more offspring.'
      },
      {
        type: 'mc',
        skill: evoSelect,
        stem: 'Millions of years ago, a deep canyon split one population of squirrels into North Rim and South Rim groups that could no longer cross or mate. Today, they have different fur colors and cannot interbreed even if placed together. What happened?',
        choices: [
          'Extinction wiped out both squirrel groups.',
          'Both groups shared identical DNA mutations on purpose.',
          'Geographic isolation stopped gene flow, leading to speciation.',
          'Active transport moved alleles across the canyon.'
        ],
        answer: 2,
        hint: 'What happens when a physical barrier separates one species into two non-breeding populations?',
        coach: [
          'Both populations are still alive today.',
          'Separate groups accumulate different random mutations and adaptations.',
          null,
          'Active transport moves molecules across cell membranes, not squirrels across canyons.'
        ],
        explain: '**Geographic isolation** blocked gene flow between the rims, allowing separate mutations and selection to drive **speciation**.'
      },
      {
        type: 'mc',
        skill: evoEvidence,
        followUp: true,
        stimulus: cladoSvg,
        stem: 'Using the evolutionary tree, which two animals share the most recent common ancestor?',
        choices: [
          'Shark and Frog',
          'Frog and Lizard',
          'Lizard and Rabbit',
          'Shark and Rabbit'
        ],
        answer: 2,
        hint: 'Follow the main trunk upward to find the two branches that split off closest to each other at the top right.',
        coach: [
          'Shark branched off earliest at the bottom left.',
          'Frog branched off earlier, before the amniotic egg trait evolved.',
          null,
          'Shark and Rabbit are at opposite ends of the tree.'
        ],
        explain: '**Lizard and Rabbit** branch closest together at the upper right after the amniotic egg node, so they share the most recent common ancestor.'
      },
      {
        type: 'dropdown',
        skill: evoEvidence,
        stem: 'Complete the evolution evidence rules: In undisturbed rock strata, [[0]] layers contain older fossils; meanwhile, a whale flipper and a human arm are [[1]] structures because they share a common bone pattern.',
        blanks: [
          { options: ['deeper', 'shallower', 'folded'], answer: 0 },
          { options: ['analogous', 'homologous', 'extinct'], answer: 1 }
        ],
        hint: 'Older sediments settle at the bottom first; shared bone ancestry = homologous.',
        explain: '**Deeper** layers are older, and shared skeletal ancestry defines **homologous** structures.'
      },
      {
        type: 'fill',
        skill: evoSelect,
        stimulus: `**Practice Survey: Antibiotic-Resistant Bacteria in Clinic Swabs**

| Year | Resistant swabs (%) |
|---:|---:|
| Year 1 | 12% |
| Year 2 | 29% |
| Year 3 | 54% |
| Year 4 | 78% |`,
        stem: 'By how many percentage points did antibiotic resistance increase from Year 1 to Year 4?',
        suffix: 'percentage points',
        answer: [66],
        hint: 'Subtract the Year 1 percentage from the Year 4 percentage.',
        explain: '78 − 12 = **66 percentage points**.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: evoSelect,
        stem: 'A volcanic eruption wipes out 90% of a small island’s beetle population purely by chance, leaving mostly green beetles even though brown beetles were equally healthy. Which process occurred?',
        choices: ['Artificial selection', 'Speciation by canyon formation', 'Photosynthesis', 'Genetic drift'],
        answer: 3,
        hint: 'What do we call random shifts in allele frequency in a small population after a chance disaster?',
        coach: [
          'Artificial selection is deliberate breeding by humans.',
          'No canyon split the beetles into two species.',
          'Photosynthesis is how plants make sugar.',
          null
        ],
        explain: 'When a random event shrinks a small population and shifts traits by chance rather than fitness, it is **genetic drift**.'
      },
      {
        type: 'mc',
        skill: evoSelect,
        stem: 'Why does rapid deforestation or sudden climate warming often lead to extinction instead of adaptation?',
        choices: [
          'Organisms refuse to use natural selection.',
          'Habitats change faster than populations adapt over generations.',
          'Extinction happens only to single-celled bacteria.',
          'DNA stops copying when trees are cut down.'
        ],
        answer: 1,
        hint: 'Compare the speed of environmental change with the time needed for generations of reproduction.',
        coach: [
          'Natural selection is not a choice organisms refuse.',
          null,
          'Extinction affects plants, animals, and many large species.',
          'Surviving organisms still copy DNA; the issue is losing habitat faster than populations adapt.'
        ],
        explain: 'Adaptation requires generations of differential reproduction; when habitats shift too fast, populations cannot adapt in time and face **extinction**.'
      },
      {
        type: 'mc',
        skill: evoEvidence,
        stimulus: `**Practice DNA Comparison Table**

| Species Pair | Shared DNA Sequence |
|---|---:|
| Species X & Species Y | 96% |
| Species X & Species Z | 81% |`,
        stem: 'Based on the practice DNA table, what can scientists infer?',
        choices: [
          'Species X and Species Y share a more recent common ancestor than X and Z.',
          'Species X and Species Z are the exact same species.',
          'Species Y and Species Z have zero genes in common.',
          'DNA cannot be used to study relationships between organisms.'
        ],
        answer: 0,
        hint: 'Higher shared DNA percentage indicates closer evolutionary relatedness.',
        coach: [
          null,
          '81% is lower than 96%, showing X and Z diverged earlier.',
          'Sharing 81% with X implies Y and Z also share many core genes.',
          'DNA similarity is one of the strongest tools for mapping evolutionary trees.'
        ],
        explain: 'Sharing **96%** of DNA shows **Species X and Y** diverged more recently from a common ancestor than X and Z (81%).'
      },
      {
        type: 'mc',
        skill: evoEvidence,
        stem: 'A bee wing is made of a stiff outer membrane with no bones, while a bat wing contains finger and arm bones. Both allow flight. How are these two wings classified?',
        choices: [
          'Homologous structures from a recent flying mammal ancestor',
          'Vestigial structures with no function',
          'Identical genotypes',
          'Analogous structures (similar job, different anatomy)'
        ],
        answer: 3,
        hint: 'Do they share an ancestral bone plan, or only the same job?',
        coach: [
          'Bees are insects with no bones and no flying-mammal ancestor.',
          'Both wings actively provide flight, so neither is vestigial.',
          'Bats and bees have very different genomes.',
          null
        ],
        explain: 'Because bee and bat wings evolved flight independently from completely different structures, they are **analogous structures**.'
      }
    ]
  });

  // =========================================================================
  // 8. s-ecosystems — Ecosystems and Energy Flow (20m)
  // =========================================================================
  const pondWebSvg = (function () {
    let s = '<rect width="460" height="225" fill="#fff"/>';
    s += F.text(230, 18, 'Practice Pond & Meadow Food Web (Arrows = Energy Flow)', { size: 12.5, weight: 700, anchor: 'middle' });
    // Boxes: Producers (left), Primary (mid-left), Secondary (mid-right), Tertiary (right)
    const box = function (x, y, w, h, title, sub, fill, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
        F.text(x + w / 2, y + 17, title, { size: 11.5, weight: 700, anchor: 'middle' }) +
        (sub ? F.text(x + w / 2, y + 31, sub, { size: 10.5, anchor: 'middle', color: '#475569' }) : '');
    };
    s += box(14, 48, 86, 40, 'Algae', 'Producer', '#dcfce7', '#15803d');
    s += box(14, 122, 86, 40, 'Marsh Grass', 'Producer', '#dcfce7', '#15803d');
    s += box(132, 48, 92, 40, 'Tadpole', '1° consumer', '#dbeafe', '#2563eb');
    s += box(132, 122, 92, 40, 'Grasshopper', '1° consumer', '#dbeafe', '#2563eb');
    s += box(256, 48, 86, 40, 'Sunfish', '2° consumer', '#fef3c7', '#d97706');
    s += box(256, 122, 86, 40, 'Frog', '2° consumer', '#fef3c7', '#d97706');
    s += box(368, 85, 78, 40, 'Heron', '3° consumer', '#fee2e2', '#b91c1c');
    s += box(160, 182, 175, 32, 'Decomposers (Bacteria & Fungi)', '', '#f1f5f9', '#475569');
    // Arrows eaten -> consumer
    const arr = function (x1, y1, x2, y2, col) {
      const dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
      return F.line(x1, y1, x2, y2, col || '#1b2533', 1.8) + F.arrowHead(x2, y2, dx / len, dy / len, col || '#1b2533', 7);
    };
    s += arr(100, 68, 129, 68);
    s += arr(100, 142, 129, 142);
    s += arr(224, 68, 253, 68);
    s += arr(224, 68, 253, 130); // Tadpole -> Frog
    s += arr(224, 142, 253, 142);
    s += arr(342, 68, 366, 98);
    s += arr(342, 142, 366, 112);
    // Dashed arrows to decomposers
    s += F.line(57, 162, 175, 182, '#64748b', 1.3, '4 3');
    s += F.line(300, 162, 285, 182, '#64748b', 1.3, '4 3');
    s += F.line(407, 125, 336, 195, '#64748b', 1.3, '4 3');
    return F.fig(
      F.svg(460, 225, 'Pond and meadow food web with arrows from producers Algae and Marsh Grass through Tadpole, Grasshopper, Sunfish, Frog to Heron and Decomposers', s),
      '<strong>Energy flows along the arrows:</strong> Algae → Tadpole → Sunfish or Frog → Heron; Marsh Grass → Grasshopper → Frog → Heron. Dashed lines go to decomposers.'
    );
  })();

  const energyBars = F.fig(
    F.compareBars({
      max: 10000,
      width: 460,
      labelWidth: 145,
      label: 'Practice ecosystem energy pyramid: 10,000 to 10 kcal',
      rows: [
        { label: 'Producers (100%)', value: 10000, color: '#15803d', text: '10,000 kcal' },
        { label: 'Primary (10%)', value: 1000, color: '#2563eb', text: '1,000 kcal' },
        { label: 'Secondary (1%)', value: 100, color: '#d97706', text: '100 kcal' },
        { label: 'Tertiary (0.1%)', value: 10, color: '#b91c1c', text: '10 kcal' }
      ]
    }),
    '<strong>Practice energy pyramid (10% rule):</strong> Only ~10% of energy passes to the next level; ~90% is used for life processes or lost as heat.'
  );

  const ecoEnergy = 'Trace food webs and the 10% energy rule';
  const ecoBalance = 'Analyze carrying capacity, symbiosis, and cycles';
  const ecoChange = 'Explain ecological succession, niches, and invasive species';

  const successionTable = `| Feature | Primary Succession | Secondary Succession |
|---|---|---|
| Starting surface | **Bare rock — no soil** (cooled lava, retreating glacier) | **Existing soil intact** (after wildfire, flood, or abandoned farm) |
| Pioneer species | **Lichens and mosses** break down rock to start soil | Fast-growing **grasses and weeds** sprout from remaining soil/seeds |
| Recovery speed | **Slow** (takes centuries to build topsoil first) | **Much faster** (soil and nutrients are already present) |
| Mature endpoint | Stable **climax community** (e.g., mature forest) | Restored **climax community** |`;

  L({
    id: 's-ecosystems',
    guided: true,
    objectives: [
      'Read food-web energy arrows, predict trophic cascades, and apply the 10% energy rule',
      'Analyze carrying capacity, symbiotic relationships, and carbon/water/nitrogen cycles',
      'Distinguish primary vs. secondary succession, habitat vs. ecological niche, biosphere, and invasive-species impacts'
    ],
    examples: {
      [ecoEnergy]: 'Food webs and energy pyramids',
      [ecoBalance]: 'Population limits, symbiosis, and matter cycles',
      [ecoChange]: 'Ecological succession and invasive species'
    },
    body: `
      **Quick check** · What is 10% of 5,000?

      :::solution Check the percent
      5,000 × 0.10 = **500** (move the decimal point one place left).
      :::

      A town sprays away every frog around a local pond to quiet nighttime noise. Within two summers, insect pests explode and nearby herons leave the area. How can removing just one middle animal disrupt both the bottom and top of an ecosystem?

      :::solution Make a prediction
      Think about what frogs eat (keeping pests down) and who eats frogs (feeding top predators).
      :::

      ## Food webs and energy pyramids

      All of Earth's living zones combined—land, oceans, and the lower atmosphere where organisms survive—make up the **biosphere**. Within the biosphere, an **ecosystem** includes all living **biotic** organisms (plants, animals, bacteria) and nonliving **abiotic** factors (sunlight, water, temperature, minerals) interacting in an area. Inside an ecosystem, an organism's **habitat** is its physical "address" (such as a marsh bank), whereas its **ecological niche** is its specific "job"—what it eats, who eats it, when it is active, and how it uses resources. Organisms play distinct energy roles in those niches:

      - **Producers** (plants, algae) capture sunlight (photosynthesis) or chemical energy (chemosynthesis) to build food.
      - **Consumers** eat other organisms: **primary** eat producers, **secondary** eat primary consumers, and **tertiary** eat secondary consumers.
      - **Decomposers** (bacteria and fungi) break down dead organisms and wastes, returning nutrients to soil and water.

      ${pondWebSvg}

      Always read food-web arrows carefully: an arrow points **from the organism being eaten to the organism eating it**, showing the direction **energy flows** (Algae → Tadpole means the tadpole eats algae, *not* the reverse).

      ${energyBars}

      Why are top predators rare? By the **10% rule**, each level uses or loses about **90%** of its energy for movement, growth, and heat, passing only **~10%** to the next consumer level.

      :::example Calculating energy across levels
      Suppose pond producers hold **8,000 kcal** of energy:
      - Primary consumers (tadpoles) receive ~10%: 8,000 × 0.10 = **800 kcal**.
      - Secondary consumers (sunfish) receive ~10% of that: 800 × 0.10 = **80 kcal**.
      :::

      If you watch the video, listen for what happens to the other 90% of energy at every feeding step.

      {{video}}

      {{check:0}}

      {{check:1}}

      ## Population limits, symbiosis, and matter cycles

      While energy flows one way and leaves as heat, **populations** have upper limits. **Carrying capacity** is the largest population an environment can support over time given **limiting factors** such as food, water, space, and predators.

      Species also form **symbiosis**—close, long-term living partnerships:
      - **Mutualism (+/+)**: both benefit (bees pollinating flowers while sipping nectar).
      - **Commensalism (+/0)**: one benefits, the other is unaffected (barnacles riding on a whale).
      - **Parasitism (+/−)**: one benefits while harming the host (ticks feeding on a deer).

      Finally, **matter cycles** endlessly: the **water cycle** moves moisture through evaporation, condensation, and precipitation; the **carbon cycle** trades CO₂ between photosynthesis, respiration, and combustion; and the **nitrogen cycle** depends on **nitrogen-fixing bacteria** in soil and root nodules to convert unusable atmospheric **N₂** gas into nitrates that plants need to build proteins and DNA.

      :::example Nitrogen bacteria and crop growth
      Plants are surrounded by air that is 78% nitrogen gas (N₂), yet cannot absorb N₂ directly. If a chemical spill kills **nitrogen-fixing bacteria** in soil, crops turn yellow and stop building proteins until nitrates are restored.
      :::

      {{check:2}}

      {{check:3}}

      {{check:4}}

      ## Ecological succession and invasive species

      Ecosystems are not frozen in place—volcanic eruptions, wildfires, and newly arrived organisms can remake a community over time. **Ecological succession** is the predictable series of community changes over time after bare land forms or a disturbance clears vegetation, while an **invasive species** is a non-native organism that spreads unchecked and harms native ecosystems.

      ${successionTable}

      - **Primary succession** begins on lifeless **bare rock with zero soil**; hardy **pioneer species** (such as lichens and mosses) slowly weather rock and trap decaying bits to form soil over centuries until grasses, shrubs, and a stable **climax community** establish.
      - **Secondary succession** follows a wildfire, hurricane, or plowed field where **soil stays intact**, allowing grasses, wildflowers, shrubs, and trees to return much more quickly.
      - **Invasive species & niches:** Because non-native invaders arrive without the **natural predators, parasites, or diseases** that kept them in check back home, their populations explode, stealing food, light, or nesting **niches** from native species and destabilizing the food web.

      :::example Comparing a lava field, a wildfire burn, and zebra mussels
      - **Lava vs. wildfire:** Cooled volcanic lava starts **primary succession** (no soil, lichens first, centuries to mature forest), whereas a burned pine forest starts **secondary succession** (soil and ash remain, fast recovery).
      - **Invasive disruption:** When non-native zebra mussels enter a Great Lakes ecosystem with few local predators, they filter out huge amounts of microscopic algae—starving native mussels and young fish that rely on that same food **niche**.
      :::

      {{check:5}}

      {{check:6}}

      Now close the loop on the sprayed pond: removing frogs freed grasshoppers from predation (so pests surged), reduced feeding pressure on algae and grass, and cut off energy flowing to herons, driving the birds away.
    `,
    checks: [
      {
        type: 'fill',
        skill: ecoEnergy,
        stimulus: energyBars,
        contextInLesson: true,
        stem: 'Using the 10% energy rule, if producers in a marsh hold **25,000 kcal** of energy, how many kilocalories reach the **secondary consumers** (level 3)?',
        suffix: 'kcal',
        answer: [250],
        hint: 'Take 10% twice: first from producers to primary consumers, then to secondary consumers.',
        explain: '25,000 × 0.10 = 2,500 kcal (primary); 2,500 × 0.10 = **250 kcal** (secondary).'
      },
      {
        type: 'mc',
        skill: ecoEnergy,
        stimulus: pondWebSvg,
        contextInLesson: true,
        stem: 'In the practice pond food web, what does the arrow pointing from **Algae → Tadpole** mean, and what happens if all tadpoles die?',
        choices: [
          'Algae eat tadpoles; sunfish populations would double.',
          'Energy flows algae → tadpoles; sunfish decline without food.',
          'Tadpoles decompose algae into nitrogen; grass vanishes.',
          'Herons directly eat algae when tadpoles disappear.'
        ],
        answer: 1,
        hint: 'Follow the arrow from the eaten organism to the consumer, then trace who relies only on tadpoles.',
        coach: [
          'Arrows point toward the eater (consumer), not toward the organism being eaten.',
          null,
          'Decomposers (bacteria and fungi) recycle dead matter, not tadpoles.',
          'Herons eat sunfish and frogs, not algae.'
        ],
        explain: 'Arrows show energy moving from **Algae to Tadpole** (tadpoles eat algae). Without tadpoles, **sunfish** lose their sole food source and decline.'
      },
      {
        type: 'drag',
        skill: ecoBalance,
        stem: 'Classify each symbiotic partnership.',
        items: [
          'Oxpecker birds eat ticks off a zebra, getting food while the zebra loses parasites.',
          'Epiphytic orchids perch high on tree branches for sunlight without harming or helping the tree.',
          'Heartworms live inside a dog’s blood vessels, absorbing nutrients and weakening the heart.'
        ],
        targets: [
          { label: 'Mutualism (+/+)', answer: [0] },
          { label: 'Commensalism (+/0)', answer: [1] },
          { label: 'Parasitism (+/−)', answer: [2] }
        ],
        hint: 'Check whether the second partner gains (+), is unaffected (0), or is harmed (−).',
        explain: 'Bird + zebra is **mutualism (+/+)**, orchid + tree is **commensalism (+/0)**, and heartworm + dog is **parasitism (+/−)**.'
      },
      {
        type: 'mc',
        skill: ecoBalance,
        stem: 'Why must soil bacteria convert atmospheric nitrogen gas (N₂) before plants can use nitrogen to build proteins?',
        choices: [
          'Bacteria turn N₂ gas into soil nitrates plants can absorb.',
          'Atmospheric N₂ is toxic unless plants breathe it via alveoli.',
          'Bacteria turn sunlight directly into nitrogen atoms.',
          'Plants only need nitrogen if photosynthesis stops.'
        ],
        answer: 0,
        hint: 'Remember which organism converts N₂ into nitrates in the nitrogen cycle.',
        coach: [
          null,
          'Plants have no alveoli, and N₂ is unusable rather than acutely toxic.',
          'Bacteria rearrange existing nitrogen molecules into nitrates; they do not create atoms from light.',
          'Plants need nitrogen continuously to build amino acids, proteins, and DNA.'
        ],
        explain: 'Plants cannot break the strong bond in N₂ gas, so **nitrogen-fixing bacteria** convert N₂ into nitrates absorbed through roots.'
      },
      {
        type: 'mc',
        skill: ecoBalance,
        stem: 'A student claims: “Removing all hawks from a meadow food chain (`Grass → Mice → Snakes → Hawks`) will not affect the grass at all because hawks do not eat grass.” What is wrong with this claim?',
        choices: [
          'Without hawks, snakes multiply and wipe out grass directly.',
          'Hawks actually get 90% of their calories from eating grass.',
          'Grass stops photosynthesizing when hawks leave.',
          'Fewer hawks allow more snakes, altering mice and grass.'
        ],
        answer: 3,
        hint: 'Trace a trophic cascade step by step: fewer hawks → more snakes → fewer mice → impact on grass.',
        coach: [
          'Snakes are carnivores; they eat mice, not grass.',
          'Hawks are tertiary consumers that eat snakes, not producers.',
          'Grass still photosynthesizes; its population changes because herbivore grazing changes.',
          null
        ],
        explain: 'Removing a top predator triggers a **trophic cascade**: fewer hawks allow more snakes, reducing mice and changing grazing pressure on **grass**.'
      },
      {
        type: 'drag',
        skill: ecoChange,
        stem: 'Sort each description into **Primary succession** or **Secondary succession**.',
        items: [
          'Begins on bare rock left by a retreating glacier with no topsoil',
          'Lichens act as pioneer species to slowly break down rock into soil',
          'Follows a forest wildfire where topsoil and buried seeds remain intact',
          'Rebuilds a plant community much faster because soil is already present'
        ],
        targets: [
          { label: 'Primary succession', answer: [0, 1] },
          { label: 'Secondary succession', answer: [2, 3] }
        ],
        hint: 'Ask the deciding question: Is soil already present at the start, or must pioneer lichens build soil from bare rock?',
        explain: '**Primary succession** starts on bare rock without soil using lichens; **secondary succession** starts on intact soil after a disturbance like wildfire and recovers faster.'
      },
      {
        type: 'mc',
        skill: ecoChange,
        stem: 'Two songbird species live in the exact same spruce forest **habitat**, yet Species A feeds only on insects high in the treetops while Species B feeds only on seeds on the forest floor. Next, an **invasive** insect-eating bird with no local predators arrives and takes over the treetops. Which statement is accurate?',
        choices: [
          'Species A and B held distinct niches, and the invader threatens Species A.',
          'Species A and B occupy the entire biosphere and cannot share a habitat.',
          'The invasive species will help Species A by eliminating all treetop insects.',
          'Secondary succession turns the treetops into bare rock.'
        ],
        answer: 0,
        hint: 'Separate *habitat* (same spruce forest) from *ecological niche* (what and where each bird eats), then trace who the invader competes with.',
        coach: [
          null,
          'The biosphere includes all life zones on Earth; multiple species commonly share one forest habitat by holding different niches.',
          'Stealing the same food resource without predators pushes native Species A out rather than helping it.',
          'Succession describes plant community changes over time, not an invasive bird turning trees to rock.'
        ],
        explain: 'Though sharing one **habitat** (spruce forest), Species A and B had distinct **ecological niches**. An **invasive species** lacking predators outcompetes Species A for its treetop niche.'
      }
    ],
    keyPoints: [
      'Food-web arrows point from the organism eaten to the consumer (direction of energy flow); the biosphere encompasses all ecosystems on Earth.',
      'Only ~10% of energy transfers to the next trophic level; ~90% is used or lost as heat.',
      'Carrying capacity is set by limiting factors; habitat is where an organism lives while ecological niche is its functional role.',
      'Nitrogen-fixing bacteria convert atmospheric N₂ into nitrates; primary succession starts on bare rock (slow) while secondary starts on intact soil (faster), and invasive species disrupt food webs when they lack natural predators.'
    ],
    quiz: [
      {
        type: 'mc',
        skill: ecoEnergy,
        followUp: true,
        stimulus: pondWebSvg,
        stem: 'Using the practice pond food web, if grasshoppers were wiped out by a targeted spray, which change would most likely follow?',
        choices: [
          'Frogs would shift more feeding onto tadpoles, increasing pressure on tadpoles and sunfish.',
          'Algae would immediately turn into frogs.',
          'Herons would start eating marsh grass directly.',
          'Decomposers would vanish because grasshoppers stopped breathing.'
        ],
        answer: 0,
        hint: 'Check what else frogs eat besides grasshoppers in the food web.',
        coach: [
          null,
          'Organisms cannot transform into different species.',
          'Herons are carnivores and do not eat marsh grass.',
          'Decomposers break down dead matter from all organisms, including dead grasshoppers.'
        ],
        explain: 'Frogs eat both grasshoppers and **tadpoles**. Losing grasshoppers pushes frogs to eat more tadpoles, reducing food for **sunfish** too.'
      },
      {
        type: 'fill',
        skill: ecoEnergy,
        stem: 'A meadow’s grasses store **40,000 kcal** of chemical energy. Using the 10% rule, how many kilocalories are available to **tertiary consumers** (level 4: Grass → Mouse → Snake → Hawk)?',
        suffix: 'kcal',
        answer: [40],
        hint: 'Multiply by 0.10 three times (primary = 4,000; secondary = 400; tertiary = ?).',
        explain: '40,000 → 4,000 (mouse) → 400 (snake) → **40 kcal** (hawk).'
      },
      {
        type: 'mc',
        skill: ecoEnergy,
        stem: 'A student reads `Grass → Rabbit` and says, “Grass eats rabbits.” How should you correct the student?',
        choices: [
          'Arrows point from consumer to producer, so both eat each other.',
          'Arrows show that rabbits provide sunlight to grass.',
          'Arrows trace energy from eaten (grass) to consumer (rabbit).',
          'Only decomposers ever have arrows pointing away from them.'
        ],
        answer: 2,
        hint: 'Remember which direction chemical energy moves when a rabbit eats grass.',
        coach: [
          'Arrows point from eaten to consumer, never from consumer to producer.',
          'Sunlight comes from the Sun, not from rabbits.',
          null,
          'Producers and consumers all have arrows pointing toward what eats them.'
        ],
        explain: 'Food-web arrows always trace **energy flow** from the organism being eaten (**grass**) to the organism that consumes it (**rabbit**).'
      },
      {
        type: 'mc',
        skill: ecoBalance,
        followUp: true,
        stimulus: `**Practice Wildlife Log: Deer Population on a Reserve**

| Year | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| Deer count | 25 | 55 | 98 | 122 | 118 | 121 |`,
        stem: 'Why did the deer population level off around 120 deer in Years 4–6?',
        choices: [
          'Every deer stopped reproducing permanently in Year 4.',
          'Carrying capacity dropped to zero in Year 6.',
          'Decomposers ate all the living deer.',
          'Deer hit carrying capacity (food/space/predator limits).'
        ],
        answer: 3,
        hint: 'Look at the stable plateau near 120—what environmental limit causes growth to level off?',
        coach: [
          'Births and deaths balanced each other; reproduction did not stop.',
          'A carrying capacity of zero would leave zero deer.',
          'Decomposers break down dead matter, not healthy living deer.',
          null
        ],
        explain: 'Population growth levels off near **120 deer** when births and deaths balance at the habitat’s **carrying capacity**.'
      },
      {
        type: 'dropdown',
        skill: ecoBalance,
        stem: 'In the nitrogen cycle, atmospheric [[0]] gas must be converted into usable soil nitrates by [[1]] before plants can absorb it through their roots.',
        blanks: [
          { options: ['nitrogen (N₂)', 'oxygen (O₂)', 'methane'], answer: 0 },
          { options: ['nitrogen-fixing bacteria', 'sunfish', 'viruses'], answer: 0 }
        ],
        hint: 'Identify the gas making up 78% of air and the soil microbes that convert it.',
        explain: 'Plants rely on **nitrogen-fixing bacteria** to convert atmospheric **nitrogen (N₂)** into nitrates.'
      },
      {
        type: 'mc',
        skill: ecoBalance,
        stem: 'A clownfish lives safely among stinging sea anemone tentacles, while chasing away fish that nibble on the anemone. Which relationship is this?',
        choices: [
          'Parasitism (+/−)',
          'Commensalism (+/0)',
          'Mutualism (+/+)',
          'Predation (+/−)'
        ],
        answer: 2,
        hint: 'Check whether the anemone also gains a benefit (+), stays neutral (0), or is harmed (−).',
        coach: [
          'Parasitism harms the host; the clownfish protects the anemone.',
          'Commensalism leaves the partner unaffected; here the anemone gets protection.',
          null,
          'Neither organism eats the other.'
        ],
        explain: 'The clownfish gets shelter and the anemone gets protection from predators—both benefit, making it **mutualism (+/+)**.'
      },
      {
        type: 'mc',
        skill: ecoChange,
        followUp: true,
        stem: 'After a volcanic eruption covers an island in fresh, hardened lava rock, biologists return decades later and observe lichens, mosses, and thin patches of dirt starting to support small grasses. Which stage and process are underway?',
        choices: [
          'Secondary succession starting from rich forest soil',
          'An invasive climax community destroying ocean nitrates',
          'Zero-soil mutualism replacing the biosphere',
          'Primary succession led by pioneers building new soil'
        ],
        answer: 3,
        hint: 'Fresh cooled lava rock has no soil—name the succession type and early colonizing species.',
        coach: [
          'Secondary succession requires intact soil from an earlier ecosystem; hardened lava starts with bare rock.',
          'Lichens and mosses are native pioneer colonizers here, not destructive invasive animals.',
          'Building soil on bare rock is ecological succession, not mutualism replacing the biosphere.',
          null
        ],
        explain: 'Starting on **bare rock without soil** is **primary succession**, where **pioneer species** (lichens/mosses) create soil step by step toward a **climax community**.'
      },
      {
        type: 'mc',
        skill: ecoChange,
        stem: 'Kudzu vine was introduced to the southeastern United States where native beetles and fungi rarely eat it. It grows rapidly over native shrubs and trees, blocking sunlight. Why does kudzu cause severe food-web damage as an **invasive species**?',
        choices: [
          'It fixes nitrogen into N₂ gas and cools the entire biosphere.',
          'It shrinks carrying capacity by having too many native predators.',
          'Without natural enemies, it outcompetes native food-web plants.',
          'It turns primary succession into bare lava rock.'
        ],
        answer: 2,
        hint: 'Ask why an introduced organism explodes in population when its natural enemies were left behind.',
        coach: [
          'Nitrogen-fixing bacteria convert N₂ into nitrates; kudzu harms ecosystems by shading out native producers.',
          'Invasive species spread precisely because they have *too few* natural predators, not too many.',
          null,
          'Kudzu overgrows existing vegetated landscapes; it does not create bare lava rock.'
        ],
        explain: 'Lacking natural predators or diseases in its new range, an **invasive species** outcompetes native organisms for light, space, or food niches and disrupts the native food web.'
      }
    ],
    recall: [
      {
        type: 'mc',
        skill: ecoEnergy,
        stem: 'Why do most ecosystems rarely support more than four or five consumer levels in a food chain?',
        choices: [
          'Top predators refuse to eat smaller animals.',
          'Decomposers block energy from leaving producers.',
          'About 90% of energy is lost at each step, limiting levels.',
          'Producers absorb energy back from carnivores.'
        ],
        answer: 2,
        hint: 'Apply the 10% rule across four or five steps.',
        coach: [
          'Energy limits—not predator preference—cap chain length.',
          'Decomposers recycle matter; they do not block energy from reaching consumers.',
          null,
          'Energy flows upward through consumers and leaves as heat; it does not cycle back to producers.'
        ],
        explain: 'Because **~90% of energy** is lost at each trophic step, too little energy remains after four or five transfers to support another predator level.'
      },
      {
        type: 'fill',
        skill: ecoEnergy,
        stem: 'In a lake food chain, primary consumers (zooplankton) hold **3,200 kcal** of energy. Using the 10% rule, how many kilocalories were stored in the **producers** (algae)?',
        suffix: 'kcal',
        answer: [32000],
        hint: 'Primary consumers hold 10% of the producers’ energy—multiply by 10 to work backward.',
        explain: '3,200 ÷ 0.10 = **32,000 kcal** in the producers.'
      },
      {
        type: 'mc',
        skill: ecoBalance,
        stem: 'A biologist surveys a desert ecosystem. Which pair lists only **abiotic** (nonliving) factors?',
        choices: [
          'Cacti and kangaroo rats',
          'Annual rainfall and summer soil temperature',
          'Hawks and desert bacteria',
          'Rattlesnakes and rock crevices'
        ],
        answer: 1,
        hint: 'Choose the pair containing zero living organisms.',
        coach: [
          'Cacti and kangaroo rats are living (biotic) organisms.',
          null,
          'Hawks and bacteria are both living (biotic).',
          'Rattlesnakes are living (biotic), even though rocks are abiotic.'
        ],
        explain: '**Annual rainfall and soil temperature** are nonliving physical conditions (**abiotic** factors).'
      },
      {
        type: 'mc',
        skill: ecoBalance,
        stem: 'How do burning fossil fuels and clearing large forests *both* contribute to rising atmospheric CO₂ in the carbon cycle?',
        choices: [
          'Clearing forests turns CO₂ into fossil fuels immediately.',
          'Burning fossil fuels speeds up nitrogen fixation in leaves.',
          'Forests produce only CO₂ and never absorb it.',
          'Burning adds CO₂; deforestation removes trees that absorb CO₂.'
        ],
        answer: 3,
        hint: 'Track both sides of the carbon ledger: one adds CO₂, and the other removes a CO₂ sink.',
        coach: [
          'Fossil fuels form over millions of years underground, not when trees are cleared.',
          'Combustion releases carbon gases, unrelated to nitrogen fixation in leaves.',
          'Growing forests absorb large amounts of CO₂ during photosynthesis.',
          null
        ],
        explain: 'Combustion **adds** CO₂ to the air, while deforestation **reduces photosynthesis** uptake, raising atmospheric CO₂ from both directions.'
      },
      {
        type: 'mc',
        skill: ecoChange,
        stem: 'A lightning wildfire burns across a prairie preserve, leaving black ash over intact soil and unharmed deep roots. Within two summers, grasses and wildflowers cover the ground again. Why did recovery happen so much faster than on a newly cooled volcanic island?',
        choices: [
          'Primary succession always finishes in two summers.',
          'Fires convert bare rock directly into climax oak trees overnight.',
          'Prairie fires eliminate all abiotic factors like sunlight and water.',
          'Secondary succession uses intact soil and roots for rapid regrowth.'
        ],
        answer: 3,
        hint: 'Compare whether soil was already present after the fire versus on bare volcanic rock.',
        coach: [
          'Primary succession on bare rock takes centuries to build soil—not two summers.',
          'Oak forests take many decades to establish and cannot grow from bare rock overnight.',
          'Sunlight, rain, and soil minerals remain after a fire.',
          null
        ],
        explain: 'Wildfires leave **topsoil intact**, starting **secondary succession** that recovers far faster than **primary succession** on bare rock.'
      },
      {
        type: 'mc',
        skill: ecoChange,
        stem: 'Which choice correctly orders ecological levels from a single organism’s **niche/habitat** all the way up to the global **biosphere**, and distinguishes niche from habitat?',
        choices: [
          'Biosphere → ecosystem → community; habitat is diet and niche is address.',
          'Biosphere = all life zones; habitat = location; niche = functional role.',
          'Habitat is larger than the biosphere, so two species in one niche cooperate.',
          'Niche covers abiotic rocks only, while habitat means all living predators.'
        ],
        answer: 1,
        hint: 'Remember: biosphere = global zone of all life; habitat = physical "address"; niche = ecological "job".',
        coach: [
          'Habitat is the physical location ("address"), while niche is the functional role ("job"), and biosphere is the largest level.',
          null,
          'The biosphere encompasses every habitat on Earth, and two species occupying the exact same niche compete intensely.',
          'A niche covers how a living organism eats, interacts, and uses resources; habitat includes abiotic and biotic surroundings.'
        ],
        explain: 'The **biosphere** is all life zones on Earth; inside an ecosystem, **habitat** is where a species lives and **ecological niche** is its specific role and resource use.'
      }
    ]
  });
})();
