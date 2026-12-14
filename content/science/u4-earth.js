/* Science Unit 4: Earth and Space Science */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  // ---------- Lesson 1: s-earth visuals ----------
  const earthLayersSvg = (function () {
    let s = '<rect width="460" height="232" fill="#fff"/>';
    s += F.text(115, 16, "Earth's Layers (Cutaway)", { size: 12.5, weight: 700, anchor: 'middle' });
    // Quarter-circle cutaway centered at (24, 198)
    s += '<path d="M24 198 L24 30 A168 168 0 0 1 192 198 Z" fill="#92400e" stroke="#1b2533" stroke-width="1.5"/>';
    s += '<path d="M24 198 L24 40 A158 158 0 0 1 182 198 Z" fill="#ea580c" stroke="#1b2533" stroke-width="1.5"/>';
    s += '<path d="M24 198 L24 106 A92 92 0 0 1 116 198 Z" fill="#f59e0b" stroke="#1b2533" stroke-width="1.5"/>';
    s += '<path d="M24 198 L24 154 A44 44 0 0 1 68 198 Z" fill="#fef08a" stroke="#1b2533" stroke-width="1.5"/>';
    // Convection loop inside mantle
    s += '<path d="M104 88 A16 12 0 1 1 124 106" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 2"/>';
    s += F.arrowHead(124, 106, -0.5, 0.85, '#fff', 5);
    // Layer labels
    s += F.line(110, 48, 126, 36, '#1b2533', 1.2) + F.text(130, 38, 'Crust (solid rock)', { size: 11, weight: 700 });
    s += F.text(132, 126, 'Mantle', { size: 11.5, weight: 700, anchor: 'middle', color: '#fff' });
    s += F.text(132, 139, '(convecting)', { size: 11, anchor: 'middle', color: '#fff' });
    s += F.text(72, 148, 'Outer Core', { size: 11, weight: 700, anchor: 'middle', color: '#1b2533' });
    s += F.text(72, 160, '(liquid)', { size: 11, anchor: 'middle', color: '#1b2533' });
    s += F.line(48, 184, 72, 216, '#1b2533', 1.2) + F.text(76, 221, 'Inner Core (solid iron)', { size: 11, weight: 700 });

    // Divider
    s += F.line(232, 12, 232, 222, '#e5e9f0', 1.5);
    s += F.text(346, 16, 'Plate Boundaries', { size: 12.5, weight: 700, anchor: 'middle' });

    // 1. Divergent
    s += '<rect x="246" y="42" width="76" height="22" rx="3" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.5"/>';
    s += '<rect x="368" y="42" width="76" height="22" rx="3" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.5"/>';
    s += '<polygon points="330,64 345,42 360,64" fill="#ea580c"/>';
    s += F.line(292, 53, 260, 53, '#1e3a8a', 2) + F.arrowHead(260, 53, -1, 0, '#1e3a8a', 6);
    s += F.line(398, 53, 430, 53, '#1e3a8a', 2) + F.arrowHead(430, 53, 1, 0, '#1e3a8a', 6);
    s += F.text(346, 80, 'Divergent: pull apart (mid-ocean ridge)', { size: 11, weight: 700, anchor: 'middle' });

    // 2. Convergent
    s += '<polygon points="246,112 332,112 362,138 338,138 320,124 246,124" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.5"/>';
    s += '<polygon points="338,108 444,108 444,126 338,126" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>';
    s += '<polygon points="382,108 394,94 406,108" fill="#b91c1c"/>';
    s += F.line(262, 118, 298, 118, '#1e3a8a', 2) + F.arrowHead(298, 118, 1, 0, '#1e3a8a', 6);
    s += F.line(428, 117, 392, 117, '#92400e', 2) + F.arrowHead(392, 117, -1, 0, '#92400e', 6);
    s += F.text(346, 150, 'Convergent: collide (trench / volcano)', { size: 11, weight: 700, anchor: 'middle' });

    // 3. Transform
    s += '<rect x="256" y="164" width="178" height="17" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>';
    s += '<rect x="256" y="185" width="178" height="17" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>';
    s += F.line(276, 172, 326, 172, '#1b2533', 2) + F.arrowHead(326, 172, 1, 0, '#1b2533', 6);
    s += F.line(414, 193, 364, 193, '#1b2533', 2) + F.arrowHead(364, 193, -1, 0, '#1b2533', 6);
    s += F.text(346, 219, 'Transform: slide past (fault earthquakes)', { size: 11, weight: 700, anchor: 'middle' });

    return F.fig(F.svg(460, 232, "Cutaway diagram of Earth's four main layers and three types of plate boundaries", s),
      "<strong>Left:</strong> Earth's solid crust, convecting mantle, liquid outer core, and solid iron inner core. <strong>Right:</strong> Divergent plates pull apart, convergent plates collide, and transform plates slide past each other.");
  })();

  const cliffStrataTable = `| Depth position | Rock layer | Rock type | Fossils found |
|---|---|---|---|
| Layer 1 (top) | Sandstone | Sedimentary | Land plant leaves |
| Layer 2 (middle) | Shale | Sedimentary | Freshwater fish |
| Layer 3 (bottom) | Limestone | Sedimentary | Ocean seashells |`;

  const canyonStrataTable = `| Position | Layer description | Estimated age |
|---|---|---|
| Top | Sandstone with mammal tracks | 45 million years |
| Middle | Shale with fern imprints | 120 million years |
| Bottom | Limestone with coral fossils | 260 million years |`;

  const plateSynonymsTable = `| Plate Boundary | Margin Synonym | Crust Effect & Key Features |
|---|---|---|
| **Divergent** *(pull apart)* | **Constructive margin** | **Creates** new ocean crust (mid-ocean ridges, rift valleys) |
| **Convergent** *(collide)* | **Destructive margin** | **Destroys** old ocean crust via subduction (trenches, volcanoes, folded mountains) |
| **Transform** *(slide past)* | **Conservative margin** | **Conserves** crust—neither creates nor destroys rock (fault earthquakes) |`;

  const skEarthLayers = "Identify Earth's layers and plate boundaries";
  const skEarthRocks = 'Classify rocks and interpret rock layers';
  const skEarthSurface = 'Distinguish weathering from erosion';

  L({
    id: 's-earth',
    guided: true,
    objectives: [
      "Describe Earth's four layers and how plate boundaries (constructive, destructive, and conservative margins) shape surface features",
      'Classify igneous, sedimentary, and metamorphic rocks and order undisturbed rock layers',
      'Distinguish weathering from erosion and explain how glaciers and ice ages reshape land and sea level'
    ],
    examples: {
      [skEarthLayers]: "Earth's layers and moving plates",
      [skEarthRocks]: 'The rock cycle and reading rock layers',
      [skEarthSurface]: 'Weathering and erosion reshape the surface'
    },
    body: `
      **Quick check** · In a glass of oil and water, oil rises to the top and water stays underneath. Which property decides which layer floats above the other?

      :::solution Check your recall
      **Density.** Less dense material rises above denser material. The same principle explains why Earth's lightest rocks form the outer crust while dense iron and nickel sit in the core.
      :::

      While driving past a highway cut through a dry hillside, you spot bands of gray rock packed with ancient seashell fossils hundreds of miles from the ocean. How could seashells end up inside solid rock high above sea level? Keep that puzzle in mind as you read.

      :::solution Preview the puzzle
      Seashells settle on the ocean floor and turn into **sedimentary** rock over millions of years. Later, colliding tectonic plates can lift old seafloors up into hills and mountains, where wind and water expose the rock layers.
      :::

      ## Earth's layers and moving plates

      **Plate tectonics** is the theory that Earth's outer shell is broken into giant rigid slabs called **plates** that slowly move over a hotter, softer layer below. Understanding Earth's layers explains what drives that motion and why earthquakes, volcanoes, and mountain ranges cluster along plate edges.

      Earth has four main layers from outside to inside:
      - **Crust:** thin, solid outer rock layer.
      - **Mantle:** thick, hot rock that flows slowly by **convection** (hotter rock rises, cooler rock sinks), moving tectonic plates above.
      - **Outer core:** **liquid** iron and nickel whose motion creates Earth's magnetic field.
      - **Inner core:** **solid** iron and nickel; intense pressure keeps it solid despite extreme heat.

      Evidence for **continental drift** and the supercontinent **Pangaea** includes matching coastlines, identical fossils (like *Mesosaurus*) across oceans, and matching rock belts.

      ${earthLayersSvg}

      :::example Where plates pull apart, magma builds a mid-ocean ridge; where plates collide, one sinks into a trench. Which boundary builds each?
      Moving apart (**divergent**) forms a mid-ocean ridge and new seafloor. Colliding (**convergent**) pushes ocean crust into a subduction trench and fuels volcanoes. Sliding sideways (**transform**) builds fault stress that snaps as earthquakes.
      :::

      You may also see plate boundaries named by what they do to Earth's crust—**constructive**, **destructive**, or **conservative margins**:

      ${plateSynonymsTable}

      If you watch the video, listen for how mantle convection connects Earth's interior heat to plate movement at the surface.

      {{video}}

      {{check:0}}

      {{check:1}}

      {{check:5}}

      ## The rock cycle and reading rock layers

      Now that you know how plates build mountains and ocean floors, how do rocks record that history? The **rock cycle** describes how heat, pressure, and surface breakdown transform rock among three main types, helping geologists read both the environment and the age of a landscape.

      - **Igneous rock** cools from **magma** or **lava**; intense heat destroys fossils.
      - **Sedimentary rock** forms from compacted sand, mud, or shells—where **most fossils form**.
      - **Metamorphic rock** forms when heat and pressure change existing rock *without melting*.

      In undisturbed sedimentary layers, **relative dating** puts the **oldest** layer at the bottom and youngest at the top. **Radiometric dating** measures radioactive isotope decay to find an exact age in years.

      *Practice data — Cliff profile from a roadside survey:*

      ${cliffStrataTable}

      :::example In the practice cliff profile above, which layer is oldest, and what does the sequence suggest about how the area changed?
      In undisturbed layers, the bottom layer was laid down first. **Layer 3 (Limestone)** at the bottom is the oldest and holds ocean seashells, Layer 2 holds freshwater fish, and Layer 1 at the top holds land plants. Over time, this location shifted from an ocean floor to a freshwater basin and finally to dry land.
      :::

      {{check:2}}

      {{check:3}}

      ## Weathering and erosion reshape the surface

      Once tectonic forces lift rocks upward, surface forces break them down and carry them away. **Weathering** breaks solid rock into smaller pieces *in place*, whereas **erosion** transports that loose sediment to a new location. Separating the two prevents a common mistake when analyzing how landscapes wear down.

      - **Weathering (in place):** water freezing and expanding inside cracks, plant roots wedging rock apart, or acid rain dissolving limestone.
      - **Erosion (movement):** river currents, ocean waves, wind, glaciers, or gravity carrying sand and pebbles downhill or downstream.

      :::example A winter freeze cracks granite boulders along a cliff, and spring snowmelt washes the gravel into a valley stream. Which process is each step?
      Ice cracking the granite happens right where the boulder sits, so that is **weathering**. Water carrying the broken gravel into the stream moves the material away, so that is **erosion**.
      :::

      ### How glaciers and ice ages reshape land and sea level

      A **glacier** is a thick, slow-moving river of compacted snow and ice that behaves like a giant bulldozer. As glaciers grind across mountains and plains (**glacial erosion**), they carve broad **U-shaped valleys** (unlike V-shaped river valleys) and polish bedrock. When ice melts back, it drops unsorted heaps of boulders, gravel, and sand along its edges called **moraines**.

      Over Earth's history, climate swings through **ice ages**—alternating between cold **glacial periods** (when continental ice sheets expand) and warmer **interglacial periods** (when ice sheets retreat). Because growing glaciers lock vast amounts of ocean water on land as ice, **global sea level drops** during glacial advances and **rises** as glaciers melt during interglacial warming.

      {{check:4}}

      {{check:6}}

      ## Explaining the hillside seashells

      Return to the opening road-cut puzzle: seashell fossils inside solid hillside rock. Using all three ideas from this lesson, trace the full sequence: marine shells settled on a seafloor and were buried into **sedimentary** limestone; a **convergent** plate boundary later uplifted the seafloor into dry hills; and **weathering** and **erosion** wore away overlying rock to expose the layers.
    `,
    checks: [
      {
        type: 'mc', skill: skEarthLayers, stimulus: earthLayersSvg, contextInLesson: true,
        stem: "Using the cutaway diagram, which statement accurately pairs an inner layer with a plate boundary?",
        choices: [
          'The outer core is liquid iron and nickel, and divergent boundaries pull plates apart to build mid-ocean ridges.',
          'The inner core is liquid iron, and transform boundaries pull plates apart to form deep ocean trenches.',
          'The outer core is solid iron, and convergent boundaries slide plates sideways without creating volcanoes.',
          'The mantle is liquid metal, and divergent boundaries push plates together to fold tall mountain ranges.'
        ],
        answer: 0,
        hint: 'Check which core layer is labeled liquid in the diagram, then match the arrows for divergent plates.',
        coach: [
          null,
          'Look closely at the labels: the inner core is solid iron, and trenches form where plates collide (convergent), not pull apart.',
          'Swap the two core states: pressure keeps the inner core solid while the outer core is liquid. Also check which boundary slides sideways.',
          'The mantle is hot convecting rock, not liquid metal, and divergent plates move apart rather than colliding.'
        ],
        explain: "Earth's **outer core is liquid** (the inner core is kept solid by pressure), and **divergent** boundaries pull plates apart so magma rises to build mid-ocean ridges."
      },
      {
        type: 'drag', skill: skEarthLayers,
        stem: 'Match each tectonic movement and surface feature to the correct plate boundary.',
        items: [
          'Plates pull apart; new ocean crust forms at a ridge',
          'Plates collide; subduction trench or tall mountains form',
          'Plates slide past each other horizontally; frequent fault earthquakes'
        ],
        targets: [
          { label: 'Divergent boundary', answer: [0] },
          { label: 'Convergent boundary', answer: [1] },
          { label: 'Transform boundary', answer: [2] }
        ],
        hint: 'Think of the root words: diverge = move apart, converge = come together, transform = slide past.',
        explain: '**Divergent** plates pull apart (ridges), **convergent** plates collide (trenches/mountains), and **transform** plates slide past each other along faults.'
      },
      {
        type: 'mc', skill: skEarthRocks, stimulus: cliffStrataTable, contextInLesson: true,
        stem: 'Looking at the practice cliff profile, a student argues that Layer 1 (Sandstone) is the oldest because it sits at the top and is easiest to reach. What is wrong with this reasoning?',
        choices: [
          'Sandstone is an igneous rock, so it cannot be dated at all.',
          'Fossils only appear in the youngest layer of a cliff.',
          'In undisturbed strata, the oldest layer is at the bottom (Layer 3), not the top.',
          'Top layers always melt into metamorphic rock before bottom layers form.'
        ],
        answer: 2,
        hint: 'When sediment settles layer by layer over time, which layer has to be laid down first?',
        coach: [
          'Sandstone is made of cemented sand grains (sedimentary), and relative dating compares layer order.',
          'All three layers in this table contain fossils—plant leaves, fish, and seashells.',
          null,
          'Sedimentary layers at the surface are not melted; deep burial causes melting or metamorphism.'
        ],
        explain: 'By the law of superposition, undisturbed layers build from the bottom up. **Layer 3 (Limestone)** was deposited first and is the **oldest**.'
      },
      {
        type: 'dropdown', skill: skEarthRocks,
        stem: 'Fossils are most commonly preserved in [[0]] rock because layers of sand or mud bury remains without destroying them, whereas rock formed from cooled magma or lava is [[1]] rock.',
        blanks: [
          { options: ['igneous', 'sedimentary', 'metamorphic'], answer: 1 },
          { options: ['igneous', 'sedimentary', 'metamorphic'], answer: 0 }
        ],
        hint: 'One rock type forms gently from compacted particles; the other cools from melted rock.',
        explain: '**Sedimentary** rock forms from compacted sediment where fossils survive; **igneous** rock cools from molten magma or lava.'
      },
      {
        type: 'mc', skill: skEarthSurface,
        stem: 'Over decades, acid rain slowly dissolves pits into a marble statue, and heavy rainstorms wash the dissolved minerals and loose grit down a storm drain. Which choice labels both steps accurately?',
        choices: [
          'Both steps are erosion because water is involved in each.',
          'Dissolving the marble in place is weathering; washing the material away is erosion.',
          'Dissolving the marble in place is erosion; washing the material away is weathering.',
          'Both steps are weathering because the marble changed chemically.'
        ],
        answer: 1,
        hint: 'Ask which step breaks down rock in place and which step moves material to a new spot.',
        coach: [
          'Water can cause both processes, so look at whether the rock is breaking down in place or moving away.',
          null,
          'You reversed the two terms: breaking down in place happens before sediment is carried away.',
          'Washing grit down the storm drain transports material to another location, which goes beyond breaking it in place.'
        ],
        explain: 'Acid rain breaking down the marble where it stands is **weathering**; stormwater carrying particles down the drain is **erosion**.'
      },
      {
        type: 'drag', skill: skEarthLayers,
        stem: 'Match each plate-margin synonym to its corresponding boundary type and effect on Earth’s crust.',
        items: [
          'Divergent boundary: plates pull apart and build new ocean crust',
          'Convergent boundary: plates collide and subduct older crust into the mantle',
          'Transform boundary: plates slide past sideways without creating or destroying crust'
        ],
        targets: [
          { label: 'Constructive margin', answer: [0] },
          { label: 'Destructive margin', answer: [1] },
          { label: 'Conservative margin', answer: [2] }
        ],
        hint: 'Match the word meanings: construct = build new crust, destroy = subduct old crust, conserve = neither build nor destroy.',
        explain: '**Constructive** = divergent (creates crust); **destructive** = convergent (subducts crust); **conservative** = transform (conserves crust).'
      },
      {
        type: 'mc', skill: skEarthSurface,
        stem: 'During the peak of the last ice age, huge ice sheets covered much of North America and northern Europe. How did those glaciers reshape the landscape and affect global sea level?',
        choices: [
          'Glaciers carved narrow V-shaped canyons and raised sea level 100 m.',
          'Glaciers deposited only sorted beach sand and melted away ocean basins.',
          'Glaciers created constructive plate margins at the North Pole.',
          'Glaciers cut U-shaped valleys, drop moraines, and lower sea level.'
        ],
        answer: 3,
        hint: 'Ask what happens to global ocean water when massive ice sheets grow on land, and recall the valley shape and moraines glaciers leave.',
        coach: [
          'Rivers carve V-shaped valleys, and trapping ocean water inside land ice sheets *lowers* global sea level.',
          'Glaciers drop *unsorted* mixed rock and gravel (moraines), not sorted beach sand.',
          'Plate margins are driven by mantle convection, not surface glacial ice.',
          null
        ],
        explain: 'Moving **glaciers** erode broad **U-shaped valleys**, drop unsorted **moraines**, and **lower sea level** during glacial periods by storing ocean water in ice sheets on land.'
      }
    ],
    keyPoints: [
      'Crust (solid), mantle (convecting rock driving plates), outer core (liquid iron), inner core (solid iron under extreme pressure).',
      'Divergent (constructive) = pull apart; convergent (destructive) = collide/subduct; transform (conservative) = slide past.',
      'Fossils form in sedimentary rock; in undisturbed layers, bottom = oldest and top = youngest.',
      'Weathering breaks rock in place; erosion transports sediment away—glaciers carve U-shaped valleys, deposit moraines, and lower sea level during glacial periods.'
    ],
    quiz: [
      {
        type: 'mc', skill: skEarthLayers, followUp: true,
        stem: 'Earth’s inner core is hotter than its outer core, yet the outer core is liquid while the inner core is solid. Why does the inner core remain solid?',
        choices: [
          'The inner core is made of granite instead of iron.',
          'Ocean water cools the center of Earth through deep trenches.',
          'The inner core has stopped receiving heat from radioactive decay.',
          'Immense pressure from all the layers above forces the iron atoms into a solid.'
        ],
        answer: 3,
        hint: 'Think about how squeezing atoms tightly together affects whether a hot metal can stay liquid.',
        coach: [
          'Both parts of the core are made mostly of dense iron and nickel, not granite.',
          'Ocean water only reaches Earth’s crust, thousands of kilometers above the core.',
          'The inner core is actually the hottest layer—lack of heat is not the reason it stays solid.',
          null
        ],
        explain: 'At the very center of Earth, **extreme pressure** from overlying layers compresses iron and nickel so tightly that they remain **solid** despite temperatures exceeding 5,000 °C.'
      },
      {
        type: 'mc', skill: skEarthLayers,
        stem: 'Fossils of *Mesosaurus*, a small freshwater reptile that could not swim across an ocean, are found in both eastern South America and western Africa. What does this observation support?',
        choices: [
          'Those continents were once joined together in a single landmass (Pangaea) before drifting apart.',
          'Freshwater reptiles routinely migrated across thousands of kilometers of salty ocean.',
          'Identical species evolved independently at the exact same moment on separate continents.',
          'Transform faults pushed South America and Africa together within the last century.'
        ],
        answer: 0,
        hint: 'Consider how a non-ocean-swimming animal could leave fossils on both sides of the Atlantic Ocean.',
        coach: [
          null,
          'The question notes that *Mesosaurus* was a freshwater reptile unable to cross an ocean.',
          'Matching rock belts and coastlines alongside the exact same species point to a single connected habitat, not coincidence.',
          'Continents move only a few centimeters per year—separation took tens of millions of years, not a century.'
        ],
        explain: 'Matching fossils across continents separated by oceans are classic evidence for **continental drift** and the former supercontinent **Pangaea**.'
      },
      {
        type: 'mc', skill: skEarthRocks, followUp: true,
        stimulus: canyonStrataTable,
        stem: 'In the practice canyon table, a hiker finds a dinosaur-era fern imprint in the middle shale layer. Why are fossils like this far more likely in shale than in an adjacent granite intrusion (cooled magma)?',
        choices: [
          'Granite forms only on the Moon, where no ferns ever lived.',
          'Shale is sedimentary rock formed at mild surface temperatures, whereas molten magma destroys delicate fossils.',
          'Granite is younger than every sedimentary layer, so no life existed when it cooled.',
          'Shale is a metamorphic rock formed when lava cools rapidly underwater.'
        ],
        answer: 1,
        hint: 'Compare how sedimentary mud compacts into shale versus how igneous granite forms from hot liquid rock.',
        coach: [
          'Granite is common in Earth’s continental crust—its absence of fossils is due to how it forms.',
          null,
          'Life has existed for billions of years, and granite intrusions can cut into rocks of any age.',
          'Shale is sedimentary, not metamorphic, and lava cooling does not produce shale.'
        ],
        explain: '**Sedimentary** rocks like shale bury and preserve remains at surface temperatures; **igneous** rocks like granite crystallize from molten magma that destroys organic structures.'
      },
      {
        type: 'fill', skill: skEarthRocks,
        stem: 'In a practice radiometric dating lab, a rock sample starts with 80 grams of a radioactive parent isotope that has a half-life of 10 million years. After 20 million years (two half-lives), how many grams of the parent isotope remain?',
        suffix: 'grams',
        answer: [20],
        hint: 'Each half-life cuts the remaining parent isotope in half: 80 → ? → ?',
        explain: 'After 1 half-life (10 million years), 80 ÷ 2 = 40 g remain. After 2 half-lives (20 million years), 40 ÷ 2 = **20 grams** remain.'
      },
      {
        type: 'mc', skill: skEarthSurface, followUp: true,
        stem: 'Along a rocky coastline, ocean waves crash against cliffs and slowly carry sand grains miles down the beach to build a sandbar. Which process moves the sand down the beach?',
        choices: [
          'Subduction',
          'Metamorphism',
          'Erosion',
          'Relative dating'
        ],
        answer: 2,
        hint: 'Choose the process that specifically transports broken rock or sand from one place to another.',
        coach: [
          'Subduction is a tectonic plate sinking into the mantle, not waves carrying beach sand.',
          'Metamorphism transforms rock deep underground under heat and pressure.',
          null,
          'Relative dating is a method for ordering rock layers by age, not a physical wave process.'
        ],
        explain: 'Waves transporting sand along the coast move sediment from one location to another, which is **erosion**.'
      },
      {
        type: 'dropdown', skill: skEarthLayers,
        stem: 'Deep ocean trenches and volcanic island arcs form where one plate sinks beneath another at a [[0]] boundary, while frequent shallow earthquakes without major volcanism occur where plates slide sideways at a [[1]] boundary.',
        blanks: [
          { options: ['divergent', 'convergent', 'transform'], answer: 1 },
          { options: ['divergent', 'convergent', 'transform'], answer: 2 }
        ],
        hint: 'Subduction happens when plates collide; sliding sideways happens along a fault without pulling apart or sinking.',
        explain: 'Subduction trenches and volcanic arcs form at **convergent** boundaries; horizontal sliding and fault earthquakes occur at **transform** boundaries.'
      },
      {
        type: 'mc', skill: skEarthLayers,
        stem: 'A geology diagram labels the Mid-Atlantic Ridge as a **constructive plate margin** and the San Andreas Fault as a **conservative plate margin**. Which pair of standard boundary terms matches those two labels?',
        choices: [
          'Mid-Atlantic Ridge = convergent; San Andreas Fault = divergent',
          'Mid-Atlantic Ridge = transform; San Andreas Fault = convergent',
          'Mid-Atlantic = divergent (new crust); San Andreas = transform',
          'Both labels describe subduction trenches destroying crust.'
        ],
        answer: 2,
        hint: 'Match *constructive* (building crust as plates separate) and *conservative* (sliding past without creating/destroying crust).',
        coach: [
          'Convergent boundaries collide and destroy crust (destructive); divergent boundaries pull apart and build crust (constructive).',
          'Transform faults conserve crust as plates slide past sideways.',
          null,
          'Subduction trenches are *destructive* (convergent) margins.'
        ],
        explain: '**Constructive** = **divergent** (building new seafloor at ridges), **destructive** = **convergent**, and **conservative** = **transform** (sliding past without creating or destroying crust).'
      },
      {
        type: 'mc', skill: skEarthSurface,
        stem: 'Geologists hiking through a flat midwestern valley find a long curving ridge of mixed boulders, pebbles, and clay—and paleoclimate records show that when those glaciers later melted during a warmer **interglacial** period, low coastlines flooded. What are those unsorted rock ridges called, and why did coastlines flood?',
        choices: [
          'Subduction trenches; warming cooled the mantle.',
          'Moraines; melting land ice returned water to the oceans, raising sea level.',
          'Sedimentary fossils; wind blew ocean waves onto land.',
          'Rift valleys; constructive plates pulled continents downward.'
        ],
        answer: 1,
        hint: 'Name the unsorted debris ridge dropped at a glacier’s edge, and connect melting ice sheets to sea level.',
        coach: [
          'Subduction trenches form where ocean plates collide deep underwater.',
          null,
          'Unsorted glacier piles are moraines, and coastal flooding came from global sea-level rise.',
          'Rift valleys are divergent plate features, not glacial deposits.'
        ],
        explain: 'Unsorted sediment ridges left by retreating glaciers are **moraines**, and melting continental ice sheets during an **interglacial** period raise global **sea level**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: skEarthLayers,
        stem: 'What heat-driven process inside Earth’s mantle slowly moves tectonic plates across the surface?',
        choices: [
          'Mantle convection, where hotter rock rises and cooler rock sinks',
          'Ocean tides pulling directly on solid continents',
          'Weathering of mountain peaks by winter snowmelt',
          'Rapid spinning of the liquid inner core'
        ],
        answer: 0,
        hint: 'Remember how warm fluid rises and cooler fluid sinks in a loop.',
        coach: [
          null,
          'Tides move ocean water at the surface; they do not push Earth’s rigid tectonic plates.',
          'Weathering reshapes surface rocks, not the motion of whole plates.',
          'The inner core is solid, and plate motion is driven directly by slow flow in the mantle just beneath the crust.'
        ],
        explain: '**Mantle convection** circulates heat from Earth’s interior—hotter material rises and cooler material sinks—dragging overlying plates.'
      },
      {
        type: 'mc', skill: skEarthLayers,
        stem: 'At a mid-ocean ridge where seafloor spreading occurs, where is the **youngest** ocean crust located?',
        choices: [
          'Far away near the edges of continents',
          'Deep inside the solid inner core',
          'Right along the center of the ridge where new magma erupts',
          'At transform faults far from any volcanic activity'
        ],
        answer: 2,
        hint: 'New crust forms wherever magma rises between two separating plates.',
        coach: [
          'Crust near continents has been pushed away from the ridge for millions of years, so it is older.',
          'The inner core is metallic iron and nickel, not ocean crust.',
          null,
          'Transform faults slide existing crust sideways rather than creating fresh seafloor.'
        ],
        explain: 'At a divergent mid-ocean ridge, magma wells up and hardens right at the center, making crust **youngest at the ridge** and older farther away.'
      },
      {
        type: 'mc', skill: skEarthRocks,
        stem: 'Shale buried deep beneath a colliding mountain range is squeezed and baked—without melting—until its minerals realign into shiny bands of slate and schist. What type of rock has formed?',
        choices: [
          'Sedimentary rock',
          'Igneous rock',
          'Organic fossil rock',
          'Metamorphic rock'
        ],
        answer: 3,
        hint: 'Which rock type forms when heat and pressure alter existing rock without melting it?',
        coach: [
          'Shale started as sedimentary rock, but deep heat and pressure have changed it into a new rock type.',
          'Igneous rock forms only after rock melts completely into magma or lava and then cools.',
          'Fossils occur in sedimentary rocks; heat and pressure here changed the minerals directly.',
          null
        ],
        explain: 'Heat and pressure altering an existing rock *without* melting create **metamorphic rock**.'
      },
      {
        type: 'mc', skill: skEarthRocks,
        stimulus: `| Method used | Result reported for a basalt layer |
|---|---|
| Layer position | Older than the sandstone above it; younger than the limestone below it |
| Uranium-lead measurement | 185 million years old (± 2 million years) |`,
        stem: 'Which statement correctly names the two dating methods shown in the practice table?',
        choices: [
          'Both rows show radiometric dating because both give information about age.',
          'Row 1 is relative dating (order of events); Row 2 is radiometric dating (numerical age).',
          'Row 1 is radiometric dating; Row 2 is relative dating.',
          'Neither method works on rock layers formed before human history.'
        ],
        answer: 1,
        hint: 'One method compares "older vs. younger" by position; the other uses radioactive decay to assign years.',
        coach: [
          'Only the uranium-lead measurement uses radioactive decay to calculate years.',
          null,
          'Swap the two: comparing layer order is relative dating, while isotope decay gives a numerical radiometric age.',
          'Both relative and radiometric dating are built specifically to study rocks millions or billions of years old.'
        ],
        explain: 'Position order ("older than / younger than") is **relative dating**; isotope decay giving a numerical age in years is **radiometric dating**.'
      },
      {
        type: 'mc', skill: skEarthSurface,
        stem: 'In a dry desert, blowing sand grains blast against a sandstone pillar, wearing away tiny chips that wind then carries across a valley to build a sand dune. Which part is **weathering**?',
        choices: [
          'Sand grains chipping off the sandstone pillar in place',
          'Wind carrying the loose sand across the valley',
          'Sand piling up into a dune miles downwind',
          'Sunlight warming the desert air at noon'
        ],
        answer: 0,
        hint: 'Weathering is the breaking down of rock in place before it gets carried away.',
        coach: [
          null,
          'Moving loose sand across the valley is transport—that is erosion.',
          'Dropping sand to build a dune is deposition after erosion, not breaking rock in place.',
          'Air temperature change alone does not describe rock breakdown here.'
        ],
        explain: 'Breaking chips off the sandstone pillar in place is **weathering**; wind carrying those grains away is **erosion**.'
      },
      {
        type: 'fill', skill: skEarthSurface,
        stem: 'In a practice watershed study, a stream carried 120 tons of eroded soil per day when banks were covered with grass, and 300 tons per day after construction cleared the grass. By how many tons per day did erosion increase?',
        suffix: 'tons/day',
        answer: [180],
        hint: 'Subtract the vegetated erosion rate from the cleared-bank erosion rate.',
        explain: '300 − 120 = **180 tons/day** increase in sediment erosion.'
      },
      {
        type: 'dropdown', skill: skEarthLayers,
        stem: 'A convergent plate boundary where dense ocean crust sinks into a trench is also called a [[0]] margin, whereas a divergent boundary forming new seafloor at a ridge is called a [[1]] margin.',
        blanks: [
          { options: ['constructive', 'destructive', 'conservative'], answer: 1 },
          { options: ['constructive', 'destructive', 'conservative'], answer: 0 }
        ],
        hint: 'Subduction destroys old crust; seafloor spreading constructs new crust.',
        explain: 'Convergent boundaries destroy crust (**destructive** margin); divergent boundaries build new crust (**constructive** margin); transform boundaries slide past (**conservative** margin).'
      },
      {
        type: 'mc', skill: skEarthSurface,
        stem: 'How can a scientist looking at a mountain valley tell whether it was carved mainly by a **glacier** rather than a fast mountain river?',
        choices: [
          'Glaciers leave only smooth volcanic basalt without any rocks.',
          'Glaciers only exist at divergent plate boundaries beneath oceans.',
          'Wide U-shaped valleys and unsorted moraine piles mark glaciers.',
          'Rivers always raise global sea level while glaciers always evaporate.'
        ],
        answer: 2,
        hint: 'Compare the cross-section shape of a glacier-carved valley (wide U) with a river-cut valley (narrow V).',
        coach: [
          'Basalt is an igneous rock cooled from lava, not a glacial deposit.',
          'Glaciers form on cold land and high mountains.',
          null,
          'Growing glaciers lower global sea level; melting glaciers raise it.'
        ],
        explain: 'Wide **U-shaped valleys** and unsorted rock ridges (**moraines**) are signature evidence of **glacial erosion** and deposition.'
      }
    ]
  });

  // ---------- Lesson 2: s-resources visuals ----------
  const energyBars = F.fig(F.compareBars({
    label: 'Practice Town Electricity Generation Mix (Percent of Total)',
    max: 50,
    labelWidth: 112,
    rows: [
      { label: 'Natural gas', value: 42, color: '#ea580c', text: '42%' },
      { label: 'Coal', value: 24, color: '#64748b', text: '24%' },
      { label: 'Wind', value: 18, color: '#2563eb', text: '18%' },
      { label: 'Hydroelectric', value: 10, color: '#0891b2', text: '10%' },
      { label: 'Solar', value: 6, color: '#16a34a', text: '6%' }
    ]
  }), 'Practice data: Electricity generation mix for Oakridge Town (totals 100%). Natural gas and coal are fossil fuels; wind, hydro, and solar are renewable.');

  const townEnergyTable = `| Source | Type | Main advantage | Key trade-off |
|---|---|---|---|
| Coal | Nonrenewable | Steady power on demand | High CO₂ and sulfur emissions; mining impacts |
| Natural gas | Nonrenewable | Lower CO₂ than coal; steady backup | Still emits CO₂ and methane; finite supply |
| Wind | Renewable | No fuel cost or operating CO₂ | Output varies with wind; land/wildlife siting |
| Hydroelectric | Renewable | Steady renewable power; flood control | Dams flood habitats and block fish migration |
| Solar | Renewable | No operating emissions; modular | Drops at night/clouds; needs storage and land |`;

  const skResEnergy = 'Compare renewable and nonrenewable energy trade-offs';
  const skResNuclear = 'Distinguish nuclear fission from nuclear fusion';
  const skResImpacts = 'Connect pollutants to atmospheric and water impacts';

  L({
    id: 's-resources',
    guided: true,
    objectives: [
      'Classify renewable vs. nonrenewable resources, explain photovoltaic solar cells, and weigh extraction trade-offs including fracking and mining',
      'Distinguish nuclear fission in power plants from nuclear fusion in stars',
      'Connect fossil-fuel emissions, catalytic converters, CFCs, fertilizer runoff, freshwater scarcity (< 3%), and desertification/soil conservation to specific impacts'
    ],
    examples: {
      [skResEnergy]: 'Renewable and nonrenewable energy sources',
      [skResNuclear]: 'Nuclear fission and nuclear fusion',
      [skResImpacts]: 'How resource use affects air and water'
    },
    body: `
      **Quick check** · In a town's budget, 42% goes to housing and 24% goes to transportation. What combined percent do those two categories represent?

      :::solution Check the percent total
      42% + 24% = **66%**. Adding percent shares from a single 100% total works the same way on energy charts.
      :::

      A town council is voting on how to replace an aging coal plant. A flyer claims, "Switching to wind turbines or a hydroelectric dam has zero environmental downsides." Should the council treat that claim as scientifically accurate? Keep that flyer in mind.

      :::solution Check your hunch
      **No.** Wind and hydro cut air pollution and never run out, *but* every energy source carries trade-offs—such as intermittency, land use, or altered river habitats.
      :::

      ## Renewable and nonrenewable energy sources

      A **natural resource** is any energy or material supply drawn from Earth. **Renewable** sources replenish on a human timescale (solar, wind, hydro, geothermal, biomass), while **nonrenewable** sources (coal, oil, natural gas, uranium) are finite. Comparing both supply and trade-offs helps towns plan responsibly.

      ${energyBars}

      *Practice data — Oakridge Town planning table:*

      ${townEnergyTable}

      :::example Using Oakridge Town's electricity chart and table, what share of power comes from nonrenewable fossil fuels, and why must planners compare trade-offs even among renewables?
      I add the two fossil-fuel bars: 42% (natural gas) + 24% (coal) = **66%**. Switching to wind or hydro cuts CO₂ emissions, yet wind depends on changing weather and needs backup or battery storage, while hydroelectric dams flood valleys and disrupt fish migration.
      :::

      Notice how solar panels generate power differently from almost every other plant: **photovoltaic (PV) cells** use layered **semiconductors** (like silicon) to absorb sunlight and free electrons, creating DC electricity **directly without any spinning steam turbine**. Meanwhile, extracting nonrenewable fuels carries heavy land and water costs: **surface and underground mining** for coal or metal ores strips habitats and can create acidic mine drainage, while **hydraulic fracturing (fracking)** injects pressurized water, sand, and chemicals to crack deep shale rock for natural gas and oil—risking methane leaks, high local water demand, and potential groundwater contamination.

      If you watch the video, listen for why both fuel availability and environmental trade-offs matter when choosing an energy mix.

      {{video}}

      {{check:0}}

      {{check:1}}

      {{check:4}}

      ## Nuclear fission and nuclear fusion

      What about nuclear energy—neither a fossil fuel nor a renewable? **Nuclear energy** taps forces inside atomic nuclei, and separating **fission** from **fusion** clarifies what today's power plants actually do.

      - **Nuclear fission** splits heavy **uranium** nuclei in commercial power plants—generating steady power without CO₂, while producing **radioactive waste**.
      - **Nuclear fusion** joins light **hydrogen** nuclei into **helium** inside stars like the Sun, though commercial grid fusion remains experimental.

      :::example Why do nuclear power plants use uranium fission instead of hydrogen fusion?
      Uranium fission runs at controllable reactor temperatures today, whereas fusion requires star-like heat and pressure not yet practical for city grids.
      :::

      {{check:2}}

      ## How resource use affects air and water

      Whether we burn fuels, release industrial chemicals, or fertilize farmland, byproducts move through air and water. Matching each **pollutant** to its specific mechanism prevents mixing up unrelated environmental problems.

      - **Greenhouse warming:** CO₂ and methane trap outgoing **infrared heat** in the lower atmosphere.
      - **Ozone depletion:** **CFCs** broke down stratospheric **ozone**, letting more **ultraviolet (UV)** sunlight reach Earth (separate from heat trapping).
      - **Acid rain:** Sulfur dioxide and nitrogen oxides react with moisture to form acidic rain.
      - **Catalytic converters:** Mounted in car exhaust pipes, precious-metal catalysts convert toxic **carbon monoxide (CO)**, unburned fuel, and **nitrogen oxides** into less harmful CO₂, water, and nitrogen gas—sharply reducing urban smog and acid rain (though they do *not* capture CO₂).
      - **Eutrophication:** Excess **fertilizer runoff** fuels algae blooms; decaying algae consume **dissolved oxygen**, killing fish.
      - **Recycling:** Reusing metals like aluminum cuts mining waste and saves energy.

      ### Protecting freshwater (< 3%) and fertile soil

      Even though water covers ~71% of Earth, **over 97% is salty ocean water**. **Less than 3% of all Earth's water is freshwater**, and roughly two-thirds of that tiny share is frozen inside **ice caps and glaciers**—leaving **under 1%** readily accessible as liquid groundwater, lakes, and rivers.

      Topsoil is just as vulnerable: **desertification** turns dry farmland or grasslands into barren desert through drought, overgrazing, deforestation, and wind/water erosion. **Soil conservation** practices—such as **contour plowing** (plowing across slopes), **terracing**, **cover crops**, **crop rotation**, and **windbreaks** (rows of trees)—anchor soil and keep moisture underground.

      {{check:3}}

      {{check:5}}

      ## Revisiting the council flyer

      Return to the opening flyer claiming wind and hydro have "zero environmental downsides." Using Oakridge's planning table, you can give a balanced answer: wind and hydro eliminate fossil-fuel CO₂ and acid-rain emissions, *but* wind requires storage or backup for calm days and careful siting for wildlife, while hydro dams reshape rivers. Good energy policy weighs real benefits against real trade-offs.
    `,
    checks: [
      {
        type: 'mc', skill: skResEnergy, stimulus: energyBars, contextInLesson: true,
        stem: "Using Oakridge Town's electricity chart, what combined percent of electricity comes from **renewable** sources, and what is a real trade-off of expanding hydroelectricity?",
        choices: [
          '66% renewable; hydroelectricity releases large amounts of sulfur dioxide.',
          '34% renewable; hydroelectric dams flood land and block fish migration.',
          '34% renewable; hydroelectricity only works during sunny afternoons.',
          '24% renewable; hydroelectric power uses nonrenewable coal to pump water.'
        ],
        answer: 1,
        hint: 'Add Wind (18%), Hydroelectric (10%), and Solar (6%), then recall the river-habitat impact of dams.',
        coach: [
          '66% is natural gas plus coal—the nonrenewable fossil fuels. Add wind, hydro, and solar instead.',
          null,
          'Solar drops at night, not hydroelectricity—dams affect river ecosystems and fish movement.',
          'Coal is 24% on the chart; wind, hydro, and solar together are more than 24%.'
        ],
        explain: '18% (wind) + 10% (hydro) + 6% (solar) = **34% renewable**. While hydro produces no operating CO₂, dams flood habitats and block migrating fish.'
      },
      {
        type: 'drag', skill: skResEnergy,
        stem: 'Sort each energy resource into **Renewable** or **Nonrenewable**.',
        items: ['Solar panels', 'Coal', 'Hydroelectric dam', 'Uranium ore'],
        targets: [
          { label: 'Renewable', answer: [0, 2] },
          { label: 'Nonrenewable', answer: [1, 3] }
        ],
        hint: 'Ask which resources are naturally replenished on a human timescale and which exist in finite underground deposits.',
        explain: '**Solar** and **hydroelectric** power replenish continuously; **coal** and **uranium** exist in finite deposits.'
      },
      {
        type: 'dropdown', skill: skResNuclear,
        stem: 'Commercial nuclear power plants generate electricity by [[0]] heavy uranium atoms, whereas stars shine by [[1]] light hydrogen atoms into helium.',
        blanks: [
          { options: ['fission (splitting)', 'fusion (joining)'], answer: 0 },
          { options: ['fission (splitting)', 'fusion (joining)'], answer: 1 }
        ],
        hint: 'Fission splits heavy atoms; fusion joins light atoms.',
        explain: 'Power plants use **fission (splitting)** of uranium; stars are powered by **fusion (joining)** of hydrogen.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'A student writes: "Countries phased out CFC spray propellants to stop CO₂ from trapping infrared heat in the lower atmosphere." What error did the student make?',
        choices: [
          'CFCs react with rainwater to create acid rain over lakes and forests.',
          'CFCs are chemical fertilizers that trigger oxygen-draining algae blooms.',
          'CFCs thinned the ozone layer (raising UV), whereas CO₂ traps infrared heat.',
          'CFCs are nonrenewable fossil fuels burned inside coal power plants.'
        ],
        answer: 2,
        hint: 'Separate what the ozone layer blocks (UV) from what greenhouse gases trap (infrared heat).',
        coach: [
          'Acid rain comes mainly from sulfur dioxide and nitrogen oxides released by burning fossil fuels.',
          'Algae blooms are triggered by excess nitrogen and phosphorus fertilizers, not CFCs.',
          null,
          'CFCs were synthetic industrial chemicals used in coolants and aerosols, not fuels burned for energy.'
        ],
        explain: '**CFCs** destroyed stratospheric ozone, letting more **UV radiation** reach the ground. **Greenhouse gases** like CO₂ trap outgoing **infrared heat**.'
      },
      {
        type: 'mc', skill: skResEnergy,
        stem: 'How do **photovoltaic (PV) solar panels** generate electricity differently from coal, nuclear, or wind plants, and what trade-off is linked to **fracking** for natural gas?',
        choices: [
          'PV cells spin high-speed steam turbines; fracking cools underground rock.',
          'PV cells burn uranium pellets; fracking turns ocean water into freshwater.',
          'PV cells run only by burning biomass; fracking leaves zero waste fluid.',
          'PV cells turn sunlight directly into electricity; fracking risks water pollution.'
        ],
        answer: 3,
        hint: 'Recall what photovoltaic cells use (semiconductor light absorption, no turbine) and the environmental risks of hydraulic fracturing.',
        coach: [
          'Coal, nuclear, and wind use spinning turbines; PV solar cells convert sunlight directly to electricity with no moving turbine.',
          'Uranium powers nuclear fission reactors, not photovoltaic cells.',
          'PV panels need no fuel combustion, and fracking requires large volumes of water and chemical fluid.',
          null
        ],
        explain: '**Photovoltaic cells** turn sunlight directly into electricity using silicon semiconductors, whereas **fracking** injects pressurized fluid into shale rock and carries groundwater, water-use, and methane-leak risks.'
      },
      {
        type: 'drag', skill: skResImpacts,
        stem: 'Match each environmental fact or technology to its correct description.',
        items: [
          'Less than 3% of Earth’s total water (with most locked frozen in ice caps and glaciers)',
          'Exhaust device converting toxic CO, unburned fuel, and nitrogen oxides into CO₂, H₂O, and N₂',
          'Degradation of dry fertile land into desert due to overgrazing, drought, and soil loss',
          'Contour plowing, cover crops, terracing, and tree windbreaks used to anchor topsoil'
        ],
        targets: [
          { label: 'Earth’s freshwater supply', answer: [0] },
          { label: 'Catalytic converter', answer: [1] },
          { label: 'Desertification', answer: [2] },
          { label: 'Soil conservation', answer: [3] }
        ],
        hint: 'Match water scarcity, vehicle exhaust cleanup, dryland degradation, and erosion-prevention farming.',
        explain: 'Earth’s **freshwater is < 3%** (mostly frozen); **catalytic converters** clean toxic vehicle exhaust; **desertification** degrades drylands; **soil conservation** protects topsoil.'
      }
    ],
    keyPoints: [
      'Renewable energy (solar photovoltaic cells, wind, hydro, geothermal) replenishes quickly, yet still involves trade-offs; fossil fuel mining and fracking carry habitat, water, and methane risks.',
      'Nuclear power plants use uranium fission (producing radioactive waste, not CO₂); stars use hydrogen fusion.',
      'Greenhouse gases trap infrared heat; CFCs depleted ozone (raising UV); catalytic converters reduce toxic vehicle exhaust (CO, NOₓ) without capturing CO₂.',
      'Fertilizer runoff triggers eutrophication; < 3% of Earth’s water is freshwater (mostly in ice caps/glaciers), and soil conservation prevents desertification.'
    ],
    quiz: [
      {
        type: 'mc', skill: skResEnergy, followUp: true,
        stimulus: `| Option | Upfront cost | Operating CO₂ | Key challenge |
|---|---|---|---|
| Utility solar + batteries | High | None | Needs large sunny land area and battery storage |
| Natural gas turbine | Moderate | Moderate | Fuel price swings; emits CO₂; finite supply |`,
        stem: 'A sunny desert town compares the two options in the practice planning table. Which conclusion is best supported by the evidence?',
        choices: [
          'Solar cuts operating CO₂, yet still needs land and battery storage.',
          'Solar + batteries has zero costs or challenges once panels are built.',
          'Natural gas is renewable because turbines can run any time of day.',
          'Both power options release the exact same amount of carbon dioxide.'
        ],
        answer: 0,
        hint: 'Check both the advantage and the key challenge listed in the solar row.',
        coach: [
          null,
          'Look at the "Key challenge" column: solar still requires land and battery storage, plus high upfront cost.',
          'Running continuously makes natural gas reliable on demand, not renewable—gas deposits are finite.',
          'Solar has no operating CO₂, whereas natural gas emits moderate CO₂.'
        ],
        explain: 'The table shows solar + batteries cuts operating **CO₂** and avoids finite fuel dependence, while still requiring **land and storage**.'
      },
      {
        type: 'fill', skill: skResEnergy,
        stimulus: energyBars,
        stem: 'Using Oakridge Town’s electricity chart, if the town generates 500 million kWh of electricity per year and wind supplies 18%, how many million kWh come from wind?',
        suffix: 'million kWh',
        answer: [90],
        hint: 'Multiply 0.18 by 500.',
        explain: '0.18 × 500 = **90 million kWh**.'
      },
      {
        type: 'mc', skill: skResNuclear, followUp: true,
        stem: 'Which comparison accurately contrasts nuclear fission power plants with nuclear fusion in stars?',
        choices: [
          'Fission burns coal cleanly without releasing sulfur; fusion splits uranium atoms.',
          'Fission emits massive CO₂ during operation; fusion leaves behind uranium waste.',
          'Fission joins hydrogen nuclei into helium; fusion splits heavy uranium nuclei.',
          'Fission splits uranium and leaves radioactive waste; fusion joins hydrogen in stars.'
        ],
        answer: 3,
        hint: 'Remember: fission = split heavy nuclei (power plants); fusion = fuse light nuclei (stars).',
        coach: [
          'Nuclear fission splits uranium atoms; it does not burn coal.',
          'Nuclear fission plants do not emit CO₂ during generation, and fusion joins light hydrogen rather than leaving uranium waste.',
          'You reversed the definitions of fission and fusion.',
          null
        ],
        explain: 'Power plants split uranium via **fission** (creating radioactive waste without CO₂); stars fuse hydrogen into helium via **fusion**.'
      },
      {
        type: 'mc', skill: skResImpacts, followUp: true,
        stem: 'Why does thinning of the stratospheric ozone layer increase skin-cancer risk?',
        choices: [
          'More infrared heat from Earth escapes upward into deep space.',
          'More ultraviolet (UV) radiation from the Sun reaches Earth’s surface.',
          'Rainwater turns strongly acidic over coastal and inland cities.',
          'Excess fertilizer runoff becomes trapped inside shallow lakes.'
        ],
        answer: 1,
        hint: 'Recall which type of solar radiation the ozone layer absorbs.',
        coach: [
          'Escaping infrared heat relates to energy balance, not UV damage to skin.',
          null,
          'Acid rain is caused by sulfur dioxide and nitrogen oxides in the lower atmosphere, not ozone thinning.',
          'Fertilizer runoff causes water eutrophication, unrelated to stratospheric ozone.'
        ],
        explain: 'Stratospheric ozone absorbs harmful **UV radiation**. When ozone thins, more UV reaches the ground.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'After heavy spring rains wash farm fertilizer into a shallow lake, algae turn the water bright green. Two weeks later, dead fish wash ashore. What caused the fish to die?',
        choices: [
          'The fertilizer froze the surface of the lake.',
          'Algae blocked all sound waves underwater.',
          'Bacteria decomposing the dead algae used up dissolved oxygen in the water.',
          'Algae absorbed all the nitrogen and turned the lake into acid rain.'
        ],
        answer: 2,
        hint: 'Think about what happens to oxygen levels when huge amounts of dead algae decay.',
        coach: [
          'Spring rains and blooms happen in warm seasons, not freezing temperatures.',
          'Fish need dissolved oxygen to breathe through their gills, not sound waves.',
          null,
          'Acid rain comes from atmospheric gases, whereas eutrophication kills fish through oxygen depletion.'
        ],
        explain: 'In **eutrophication**, excess nutrients fuel an algae bloom; when algae die, decomposers consume **dissolved oxygen**, suffocating fish.'
      },
      {
        type: 'multi', skill: skResImpacts,
        stem: 'Select the **two** statements that accurately describe resource conservation and pollution control.',
        choices: [
          'Recycling aluminum cans saves a large fraction of the energy needed to refine new metal from ore.',
          'Burning coal instead of natural gas cuts carbon dioxide emissions in half.',
          'Reducing sulfur dioxide from smokestacks helps prevent acid rain.',
          'Adding extra chemical fertilizer to lawns reduces dissolved oxygen loss in nearby streams.'
        ],
        answer: [0, 2],
        hint: 'Check which two statements match energy savings from recycling and the cause of acid rain.',
        explain: '**Recycling aluminum** uses far less energy than mining and refining ore, and cutting **sulfur dioxide** directly reduces **acid rain**. Coal emits *more* CO₂ than natural gas, and extra fertilizer worsens eutrophication.'
      },
      {
        type: 'mc', skill: skResEnergy,
        stem: 'A rural clinic installs rooftop **photovoltaic (PV) panels** instead of relying solely on a natural-gas pipeline supplied by **hydraulic fracturing (fracking)**. Which comparison accurately describes the two?',
        choices: [
          'PV panels require uranium ore every month, while fracking leaks zero methane.',
          'Both PV panels and fracking rely on spinning steam turbines.',
          'PV converts sunlight cleanly; fracking risks methane leaks and water impacts.',
          'Fracking is renewable because shale cracks regrow every summer.'
        ],
        answer: 2,
        hint: 'Check how PV panels make electricity and the water/gas trade-offs of fracking.',
        coach: [
          'PV panels run on sunlight with no uranium; fracking can leak methane, a potent greenhouse gas.',
          'PV cells convert light directly to electrical current with no turbine.',
          null,
          'Natural gas extracted by fracking is a finite nonrenewable fossil fuel.'
        ],
        explain: '**PV cells** directly convert sunlight into electricity without operating emissions, while **fracking** extracts finite natural gas under high pressure with water-use, contamination, and methane risks.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'A student sees a globe covered mostly in blue ocean and writes: “Freshwater is abundant because over 70% of Earth is water, and most of that is drinkable freshwater in rivers and lakes.” What two corrections are needed?',
        choices: [
          'About 50% of Earth’s water is freshwater in rivers, and 50% is saltwater.',
          'Earth has zero freshwater in glaciers; 97% of water is in underground lakes.',
          'Freshwater makes up 25% of Earth’s water, mostly trapped inside magma.',
          'Over 97% is salty ocean water; < 3% is freshwater, mostly frozen in ice.'
        ],
        answer: 3,
        hint: 'Recall the fraction of saltwater (> 97%) vs. freshwater (< 3%) and where most freshwater sits.',
        coach: [
          'Freshwater is less than 3% of Earth’s water—nowhere near 50%.',
          'Most of Earth’s tiny freshwater reserve is frozen inside ice caps and glaciers.',
          'Over 97% of water is salty ocean water; less than 3% is freshwater.',
          null
        ],
        explain: 'Over 97% of Earth’s water is **saltwater**. **Less than 3% is freshwater**, and most of that is locked in **ice caps and glaciers**, leaving under 1% easily accessible.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'Why are modern gasoline cars equipped with **catalytic converters**, and which soil problem do **contour plowing** and **cover crops** help prevent?',
        choices: [
          'Catalytic converters capture 100% of CO₂; contour plowing increases acid rain.',
          'Converters cut toxic CO/NOₓ; contour plowing and cover crops stop soil loss.',
          'Catalytic converters add sulfur to fuel; cover crops strip topsoil during storms.',
          'Catalytic converters turn nitrogen into ozone; contour plowing causes eutrophication.'
        ],
        answer: 1,
        hint: 'Match exhaust catalyst cleanup (CO, hydrocarbons, NOₓ) and erosion-preventing farming practices.',
        coach: [
          'Catalytic converters still emit CO₂ (converting toxic CO into CO₂) while removing toxic smog and acid-rain pollutants.',
          null,
          'Catalytic converters remove harmful pollutants, and cover crops protect soil from washing or blowing away.',
          'Contour plowing traps rainwater and anchors soil rather than causing runoff eutrophication.'
        ],
        explain: '**Catalytic converters** convert toxic exhaust pollutants (`CO`, `NOₓ`, unburned hydrocarbons) into less harmful gases, while **contour plowing** and **cover crops** prevent topsoil loss and **desertification**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: skResEnergy,
        stem: 'Geothermal power plants tap underground heat to run steam turbines without burning fuel. What is the main limitation of geothermal electricity?',
        choices: [
          'It only generates electricity when summer sunlight hits solar panels.',
          'It releases thick coal smoke and sulfur dioxide every winter.',
          'High underground heat sits near the surface only in certain regions.',
          'It requires uranium fuel rods that must be replaced every month.'
        ],
        answer: 2,
        hint: 'Think about where Earth’s internal heat sits closest to the surface.',
        coach: [
          'That describes solar power, not underground geothermal heat.',
          'Geothermal taps underground heat and does not burn coal.',
          null,
          'Uranium fuel rods belong to nuclear fission reactors, not geothermal wells.'
        ],
        explain: '**Geothermal energy** is steady and renewable, but accessible high-heat reservoirs occur mainly in specific geologically active regions.'
      },
      {
        type: 'mc', skill: skResEnergy,
        stem: 'Why are coal, petroleum, and natural gas classified as **nonrenewable** resources?',
        choices: [
          'They formed over millions of years, far slower than humans consume them.',
          'They cannot be burned inside modern power plants.',
          'They are found only in the upper stratosphere.',
          'They produce zero energy when burned.'
        ],
        answer: 0,
        hint: 'Compare how long fossil fuels take to form with how fast society uses them.',
        coach: [
          null,
          'Fossil fuels still supply most of the world’s electricity and transportation fuel.',
          'Fossil fuels are extracted from sedimentary rock layers underground.',
          'Fossil fuels store concentrated chemical energy.'
        ],
        explain: 'Fossil fuels take **millions of years** to form underground, so once burned they cannot be replaced on a human timescale.'
      },
      {
        type: 'mc', skill: skResNuclear,
        stem: 'A utility evaluates nuclear fission as a replacement for a coal plant. Which advantage and challenge are accurate for nuclear fission?',
        choices: [
          'High CO₂ emissions during operation, but zero radioactive waste',
          'No CO₂ emissions during electricity generation, but long-lived radioactive waste',
          'Uses hydrogen from seawater directly in a cold reaction',
          'Produces acid rain whenever wind speeds drop'
        ],
        answer: 1,
        hint: 'Nuclear fission does not burn carbon, yet spent uranium fuel remains hazardous.',
        coach: [
          'Nuclear fission does not burn fossil fuels, so it does not release CO₂ during operation.',
          null,
          'Joining hydrogen is nuclear fusion, not commercial uranium fission.',
          'Nuclear plants do not emit sulfur dioxide or depend on wind speed.'
        ],
        explain: '**Nuclear fission** generates steady power with **no operating CO₂**, but creates **radioactive waste** requiring secure long-term storage.'
      },
      {
        type: 'mc', skill: skResNuclear,
        stem: 'Inside the core of our Sun, extreme temperatures and pressures force hydrogen nuclei together to form helium. What is this process called?',
        choices: [
          'Chemical combustion',
          'Fossil-fuel refining',
          'Nuclear fission',
          'Nuclear fusion'
        ],
        answer: 3,
        hint: 'Joining light nuclei together is the opposite of splitting heavy nuclei.',
        coach: [
          'Combustion rearranges electrons between atoms, whereas the Sun alters atomic nuclei.',
          'Refining separates oil components on Earth.',
          'Fission splits heavy atoms like uranium, rather than joining hydrogen.',
          null
        ],
        explain: 'Stars generate energy through **nuclear fusion**, joining light hydrogen nuclei into helium.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'Which emissions react with moisture in the atmosphere to form **acid rain**?',
        choices: [
          'Sulfur dioxide and nitrogen oxides from burning fossil fuels',
          'Helium gas escaping from party balloons',
          'Oxygen released by healthy forest trees',
          'Water vapor evaporating from clean mountain lakes'
        ],
        answer: 0,
        hint: 'Look for industrial combustion gases that turn water acidic.',
        coach: [
          null,
          'Helium is an unreactive noble gas and does not form acids.',
          'Oxygen is essential for life and does not acidify rain.',
          'Pure water vapor condenses into neutral or slightly natural rain, not industrial acid rain.'
        ],
        explain: '**Sulfur dioxide** and **nitrogen oxides** react with water vapor to form acidic precipitation (**acid rain**).'
      },
      {
        type: 'fill', skill: skResImpacts,
        stem: 'In a practice lake study, dissolved oxygen measured 9.2 mg/L before a fertilizer-driven algae bloom and dropped to 2.8 mg/L while the dead algae decomposed. By how many mg/L did dissolved oxygen fall?',
        suffix: 'mg/L',
        answer: [6.4],
        tol: 0.05,
        hint: 'Subtract the lower oxygen level from the starting oxygen level.',
        explain: '9.2 − 2.8 = **6.4 mg/L** decrease in dissolved oxygen.'
      },
      {
        type: 'mc', skill: skResEnergy,
        stem: 'Which environmental problem is most closely linked to **surface strip mining** for coal and **fracking** for natural gas?',
        choices: [
          'Ozone depletion from stratospheric aerosol spray cans',
          'Cooling of the Sun’s core fusion rate',
          'Blocking ocean tides during New Moon phases',
          'Habitat loss, acidic runoff, and groundwater risks'
        ],
        answer: 3,
        hint: 'Focus on land-surface and underground-water impacts when extracting fossil fuels.',
        coach: [
          'Ozone depletion came from industrial CFCs, not coal mining or fracking.',
          'Mining and drilling on Earth cannot alter solar nuclear fusion.',
          'Tides depend on Moon and Sun gravity.',
          null
        ],
        explain: 'Strip **mining** disturbs habitats and exposes acid-producing rock, while **fracking** uses high-pressure fluids that carry groundwater and methane-leak risks.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'A dry grazing region loses most of its grass cover after years of overgrazing and drought, letting winds strip away topsoil until crops can no longer grow. What is this process called, and which practice helps reverse it?',
        choices: [
          'Eutrophication; spraying more chemical fertilizer',
          'Acid rain; installing photovoltaic panels on glaciers',
          'Desertification; windbreaks, cover crops, contour plowing',
          'Subduction; burning natural gas in catalytic converters'
        ],
        answer: 2,
        hint: 'Name the turning of dryland into desert and choose farming practices that anchor topsoil.',
        coach: [
          'Eutrophication happens when nutrient runoff causes algae blooms in lakes and streams.',
          'Loss of dryland topsoil is desertification, prevented by soil conservation.',
          null,
          'Subduction is tectonic plate sinking, not topsoil degradation.'
        ],
        explain: 'Degrading dryland into barren desert is **desertification**, which **soil conservation** (windbreaks, cover crops, contour plowing) helps prevent.'
      },
      {
        type: 'mc', skill: skResImpacts,
        stem: 'Even after passing through a vehicle’s **catalytic converter**, exhaust gas still contains carbon dioxide (`CO₂`) and water vapor. Why do governments still require catalytic converters?',
        choices: [
          'They convert saltwater into freshwater inside the tailpipe.',
          'They turn `CO₂` directly into solid iron ore.',
          'They power electric cars using nuclear fission.',
          'They convert toxic CO, fuel vapors, and NOₓ into safer gases.'
        ],
        answer: 3,
        hint: 'Ask which dangerous smog and acid-rain gases a catalytic converter chemically cleans up.',
        coach: [
          'Catalytic converters treat engine exhaust gases, not saltwater.',
          'Catalytic converters leave `CO₂` as a gas while neutralizing toxic `CO` and `NOₓ`.',
          'Catalytic converters are used on combustion engines, not nuclear reactors.',
          null
        ],
        explain: '**Catalytic converters** convert poisonous **carbon monoxide**, **nitrogen oxides**, and unburned fuel into less harmful `CO₂`, `H₂O`, and `N₂`, reducing smog and acid rain.'
      }
    ]
  });

  // ---------- Lesson 3: s-weather visuals ----------
  const atmLayersTable = `| Layer | Altitude range | Temperature with height | Key feature |
|---|---|---|---|
| Troposphere | 0 – 12 km | Decreases | Holds almost all clouds, storms, and daily weather |
| Stratosphere | 12 – 50 km | **Increases** | Contains the ozone layer, which absorbs UV sunlight |
| Mesosphere | 50 – 80 km | Decreases | Coldest layer; most meteors burn up here |
| Thermosphere | 80+ km | Increases | Very thin air heated by high-energy solar radiation |`;

  const frontsTable = `| Front Type | How Air Masses Move | Typical Weather Pattern |
|---|---|---|
| **Cold front** | Dense cold air pushes rapidly *under* warm air | Brief heavy rain or thunderstorms, then cooler, drier air |
| **Warm front** | Warm air glides gently *over* cooler air | Broad layered clouds and steady light rain, then milder air |
| **Stationary front** | Cold and warm air masses stall side-by-side without advancing | Days of lingering clouds and prolonged wet weather |
| **Occluded front** | Faster cold front overtakes a warm front, lifting warm air aloft between two cold masses | Widespread clouds, rain/snow, and shifting winds as warm air rises |`;

  const weatherToolsTable = `| Weather Instrument | What It Measures | Forecast Clue |
|---|---|---|
| **Thermometer** | Air temperature (°C or °F) | Tracks warming, cooling, and frost risk |
| **Barometer** | **Air pressure** (millibars or inches Hg) | **Falling** pressure warns of low-pressure clouds/storms; **rising** signals fair skies |
| **Anemometer** | **Wind speed** (mph or km/h) | Spinning cups track gust strength before fronts or storms |
| **Hygrometer** | **Relative humidity** (% moisture in air) | Rising humidity signals moist air feeding rain or fog |
| **Rain gauge** | Liquid precipitation depth (mm or inches) | Measures how much rain fell at a station |`;

  const co2Chart = F.fig(F.lineChart({
    title: 'Practice Climate Station: Average Atmospheric CO₂ (ppm)',
    labels: ['1970', '1980', '1990', '2000', '2010', '2020'],
    values: [325, 340, 355, 370, 390, 415],
    ymin: 300,
    ymax: 430,
    ystep: 20,
    ylabel: 'CO₂ (ppm)',
    xlabel: 'Year',
    colorTrend: true,
    steepest: 4,
    notes: [{ i: 4, text: '+25 ppm', dx: -16, dy: -12, color: '#15803d' }]
  }), 'Practice station data: Atmospheric carbon dioxide (parts per million) climbed steadily every decade from 1970 to 2020, with the steepest jump (+25 ppm) between 2010 and 2020.');

  const skWeaWeatherClimate = 'Distinguish weather, climate, and fronts';
  const skWeaAtmosCycles = 'Trace atmospheric layers, currents, and the water cycle';
  const skWeaClimateEv = 'Interpret climate evidence and indicators';

  L({
    id: 's-weather',
    guided: true,
    objectives: [
      'Distinguish short-term weather, weather instruments, and all four moving fronts (cold, warm, stationary, occluded) from long-term regional climate',
      'Explain how uneven solar heating, prevailing winds (Coriolis effect), atmospheric layers, ocean currents, and the water cycle work',
      'Interpret climate indicators including CO₂ trends, melting ice, ocean acidification, and tree rings'
    ],
    examples: {
      [skWeaWeatherClimate]: 'Weather, climate, and moving fronts',
      [skWeaAtmosCycles]: 'Atmospheric layers, ocean currents, and the water cycle',
      [skWeaClimateEv]: 'Reading evidence of climate change'
    },
    body: `
      **Quick check** · A city's temperature rises from 12 °C at 6:00 AM to 27 °C at 3:00 PM. By how many degrees Celsius did it warm?

      :::solution Check the temperature change
      27 − 12 = **15 °C**. Comparing temperatures over hours tracks daily weather; comparing 30-year averages tracks climate.
      :::

      London, England sits farther north than Calgary, Canada, yet London rarely experiences Calgary's −20 °C winter freezes. Meanwhile, during one snowy January week, a friend texts: "So much for long-term warming—it's freezing outside today!" What two Earth-system ideas explain both?

      :::solution Preview the two ideas
      **Ocean currents** carry warm tropical water toward Western Europe, moderating London's climate, and one snowy week is short-term **weather**, not multi-decade **climate**.
      :::

      ## Weather, climate, and moving fronts

      **Weather** is the short-term state of the atmosphere at a specific time and place (today's rain, wind, or temperature), whereas **climate** is the long-term average pattern of temperature and precipitation over 30 years or more. Separating the two keeps a single cold snap or heat wave from being mistaken for a long-term trend.

      Day-to-day weather shifts when large air masses meet along a boundary called a **front**:

      ${frontsTable}

      :::example A forecast warns that a dense cold air mass will wedge under humid summer air this afternoon, triggering a short line of strong thunderstorms and a 10 °C drop by tonight. Meanwhile, a second storm system catches up to a slower warm front offshore, pinching all the warm air upward between two cool air masses. Which fronts are described?
      Cold air wedging directly under warm air is a **cold front**, bringing brief intense thunderstorms. A faster cold front overtaking a warm front and lifting the warm air completely off the ground is an **occluded front**. Both describe short-term **weather**, not 30-year climate.
      :::

      ### Measuring weather with instruments

      Forecasters track incoming fronts and storms using five standard **weather instruments**—each measuring a distinct property of the atmosphere:

      ${weatherToolsTable}

      {{check:0}}

      {{check:1}}

      {{check:5}}

      {{check:6}}

      ## Atmospheric layers, ocean currents, and the water cycle

      Why do global winds and currents exist in the first place? **Uneven solar heating** warms Earth's equator more strongly than the poles. Warm air rises at the equator and cooler air sinks toward the poles in huge **convection** cells, while Earth's rotation (the **Coriolis effect**) curves moving air into steady **prevailing winds**:
      - **Trade winds** (tropics, ~0°–30°): blow mainly **east to west**.
      - **Prevailing westerlies** (mid-latitudes, ~30°–60°, covering most of the United States and Europe): blow mainly **west to east**—which is why U.S. weather fronts usually travel from west to east across the continent!
      - **Polar easterlies** (poles, ~60°–90°): cold air blowing **east to west**.

      Notice the difference between two famous currents:
      - **Gulf Stream:** a warm **ocean current** flowing northward in the Atlantic Ocean, carrying tropical heat toward Western Europe.
      - **Jet stream:** a fast ribbon of **high-altitude wind** in the upper troposphere that steers weather systems across continents.

      As you move upward through Earth's **atmosphere**, temperature does *not* drop evenly in every layer:

      ${atmLayersTable}

      At the surface, solar heat also powers the **water cycle**: **evaporation** turns liquid water from oceans and lakes into vapor, **transpiration** releases water vapor from plant leaves, **condensation** cools vapor into cloud droplets, **precipitation** returns rain or snow to Earth, and **runoff** flows back toward rivers and oceans.

      If you watch the video, listen for why temperature reverses direction inside the stratosphere.

      {{video}}

      :::example Using the atmospheric table, why does temperature rise with altitude in the stratosphere even though it fell throughout the troposphere below it?
      In the troposphere, air is warmed mainly from Earth's surface below, so climbing higher gets colder. In the **stratosphere**, the **ozone layer absorbs incoming UV radiation**, warming the upper part of that layer.
      :::

      {{check:2}}

      {{check:3}}

      ## Reading evidence of climate change

      While weather changes hourly, scientists track **climate indicators** over decades to measure how the whole planet is shifting. Four major indicators work together:
      - **Atmospheric CO₂ and temperature records:** Rising greenhouse gases trap more outgoing infrared heat.
      - **Glacier melt and sea-level rise:** Melting land ice adds water to oceans, and warming seawater expands.
      - **Ocean acidification:** Oceans absorb excess atmospheric CO₂, forming carbonic acid that lowers ocean pH and weakens shells and coral skeletons.
      - **Tree rings:** Annual growth rings are wider during favorable, moist seasons and narrower during drought or stress, preserving past climate clues.

      ${co2Chart}

      {{check:4}}

      ## Answering the two opening puzzles

      Return to London vs. Calgary and the snowy-week text. First, the warm **Gulf Stream** (an ocean current—not the jet stream wind) keeps Western Europe milder in winter than inland North American cities at similar latitudes. Second, one freezing week is short-term **weather**, whereas multi-decade measurements like rising CO₂, shrinking glaciers, and rising sea levels reveal long-term **climate** trends.
    `,
    checks: [
      {
        type: 'mc', skill: skWeaWeatherClimate,
        stem: 'During an unusually cold three-day freeze in April, a social-media post claims: "Three days of frost prove the planet is not warming over time." Which critique is most accurate?',
        choices: [
          'Frost can only happen when a slow warm front moves overhead.',
          'Three days of frost are impossible inside the lower troposphere.',
          'Three days are short-term weather, not a multi-decade climate trend.',
          'Climate is defined as the average temperature during one weekend.'
        ],
        answer: 2,
        hint: 'Compare the timescale of three days with the timescale used to measure climate.',
        coach: [
          'Frost occurs when local air drops to freezing, regardless of warm-front labels.',
          'All surface frost and daily weather occur inside the troposphere.',
          null,
          'Climate is measured across 30 years or more, not a single weekend.'
        ],
        explain: 'Three cold days are **weather** (short-term conditions), whereas **climate** tracks 30-year and multi-decade global averages.'
      },
      {
        type: 'dropdown', skill: skWeaWeatherClimate,
        stem: 'When a dense cold air mass pushes rapidly beneath warm, moist air, a [[0]] front forms and commonly brings [[1]].',
        blanks: [
          { options: ['cold', 'warm'], answer: 0 },
          { options: ['brief heavy rain or thunderstorms', 'days of steady mild warming without clouds'], answer: 0 }
        ],
        hint: 'Fast upward lifting of warm moist air builds tall storm clouds quickly.',
        explain: 'A **cold** front wedges beneath warm air quickly, often triggering **brief heavy rain or thunderstorms**.'
      },
      {
        type: 'mc', skill: skWeaAtmosCycles, stimulus: atmLayersTable, contextInLesson: true,
        stem: 'Using the atmospheric layers table, why does temperature **increase** with altitude inside the stratosphere?',
        choices: [
          'Stratospheric ozone absorbs ultraviolet (UV) sunlight, warming that layer.',
          'Warm ocean currents flow directly through the stratosphere.',
          'All clouds and rainstorms trap heat only above 12 km.',
          'Meteors heat the stratosphere by burning up below 12 km.'
        ],
        answer: 0,
        hint: 'Read the "Key feature" column for the Stratosphere row.',
        coach: [
          null,
          'Ocean currents remain in Earth’s oceans, not kilometers up in the sky.',
          'The table notes that almost all clouds and storms stay below 12 km in the troposphere.',
          'According to the table, meteors burn up in the mesosphere (50–80 km), not below 12 km.'
        ],
        explain: 'The stratosphere contains the **ozone layer**, which absorbs high-energy **UV sunlight** and warms the air with height.'
      },
      {
        type: 'drag', skill: skWeaAtmosCycles,
        stem: 'Match each water-cycle process to what happens in that step.',
        items: [
          'Liquid water turns into vapor from ocean or lake surfaces',
          'Plants release water vapor through their leaves',
          'Water vapor cools into liquid droplets to form clouds',
          'Gravity pulls fallen rain over land toward streams and oceans'
        ],
        targets: [
          { label: 'Evaporation', answer: [0] },
          { label: 'Transpiration', answer: [1] },
          { label: 'Condensation', answer: [2] },
          { label: 'Runoff', answer: [3] }
        ],
        hint: 'Pay attention to the source of vapor (lakes vs. plants) and whether water is turning into droplets or flowing downhill.',
        explain: '**Evaporation** rises from water surfaces, **transpiration** comes from plants, **condensation** forms cloud droplets, and **runoff** flows back downhill.'
      },
      {
        type: 'fill', skill: skWeaClimateEv, stimulus: co2Chart, contextInLesson: true,
        stem: 'Using the practice CO₂ line graph, by how many ppm did average atmospheric CO₂ increase from 1980 (340 ppm) to 2020 (415 ppm)?',
        suffix: 'ppm',
        answer: [75],
        hint: 'Subtract the 1980 value from the 2020 value.',
        explain: '415 − 340 = **75 ppm** increase over those 40 years.'
      },
      {
        type: 'drag', skill: skWeaWeatherClimate, stimulus: weatherToolsTable, contextInLesson: true,
        stem: 'Match each weather instrument to the atmospheric measurement it records.',
        items: [
          'Measures atmospheric air pressure to warn of approaching low-pressure storms',
          'Measures wind speed using rotating cups',
          'Measures relative humidity (percent water vapor in the air)',
          'Collects and measures liquid rainfall depth'
        ],
        targets: [
          { label: 'Barometer', answer: [0] },
          { label: 'Anemometer', answer: [1] },
          { label: 'Hygrometer', answer: [2] },
          { label: 'Rain gauge', answer: [3] }
        ],
        hint: 'Use the prefixes: baro = pressure, anemo = wind, hygro = moisture.',
        explain: '**Barometer** = air pressure; **anemometer** = wind speed; **hygrometer** = humidity; **rain gauge** = precipitation depth.'
      },
      {
        type: 'mc', skill: skWeaWeatherClimate, stimulus: frontsTable, contextInLesson: true,
        stem: 'A fast-moving cold front overtakes a slower warm front, lifting the entire warm air mass completely off the ground between two cooler air masses and bringing broad clouds and rain. What kind of front has formed?',
        choices: [
          'A stationary front',
          'An occluded front',
          'A dry high-pressure ridge',
          'A warm front only'
        ],
        answer: 1,
        hint: 'Check the table row where a faster cold front catches up to a warm front and lifts it aloft.',
        coach: [
          'A stationary front stalls without one air mass overtaking the other.',
          null,
          'High-pressure ridges bring sinking fair air, not a front lifting warm air aloft.',
          'In a warm front, warm air advances gently over cold air rather than being pinched upward by a faster cold front.'
        ],
        explain: 'When a faster cold front overtakes a warm front and forces the warm air upward off the ground, it forms an **occluded front**.'
      }
    ],
    keyPoints: [
      'Weather is short-term (days); climate is the 30+ year pattern. Track weather with thermometers (temp), barometers (pressure), anemometers (wind speed), hygrometers (humidity), and rain gauges.',
      'Four fronts: cold (abrupt storms), warm (steady light rain), stationary (stalled, lingering wet weather), and occluded (cold overtakes warm, lifting warm air aloft).',
      'Uneven solar heating and the Coriolis effect drive prevailing winds (trade winds, westerlies steering U.S. weather west→east, polar easterlies); Gulf Stream = warm ocean current, jet stream = upper wind.',
      'Climate indicators include CO₂ rise, glacier melt, sea-level rise, ocean acidification, and tree rings.'
    ],
    quiz: [
      {
        type: 'mc', skill: skWeaWeatherClimate, followUp: true,
        stem: 'A student confuses the **Gulf Stream** with the **jet stream**. Which description correctly distinguishes the two?',
        choices: [
          'The Gulf Stream is an upper-air wind belt; the jet stream is a cold deep-ocean trench.',
          'Both are underground rivers flowing beneath North America.',
          'Both are high-altitude winds inside the stratosphere.',
          'The Gulf Stream is a warm Atlantic ocean current; the jet stream is a fast high-altitude wind that steers storms.'
        ],
        answer: 3,
        hint: 'One moves ocean water at the surface; the other moves air high in the troposphere.',
        coach: [
          'You swapped them: the Gulf Stream is water in the Atlantic, and the jet stream is air.',
          'Neither is underground—one is in the ocean and the other is high in the atmosphere.',
          'Only the jet stream is an atmospheric wind; the Gulf Stream moves ocean water.',
          null
        ],
        explain: 'The **Gulf Stream** is a warm **ocean current** warming Western Europe, whereas the **jet stream** is a high-altitude **wind** steering weather systems.'
      },
      {
        type: 'mc', skill: skWeaWeatherClimate,
        stimulus: `| Statement | Timeframe |
|---|---|
| A: "Expect 2 inches of rain and gusts to 35 mph this Tuesday." | One day |
| B: "Phoenix averages under 9 inches of rain per year with hot summers." | 30-year record |`,
        stem: 'Using the practice table, how should Statement A and Statement B be classified?',
        choices: [
          'Both describe climate because both mention rain.',
          'Statement A describes weather; Statement B describes climate.',
          'Statement A describes climate; Statement B describes weather.',
          'Both describe weather because wind and rain are atmospheric.'
        ],
        answer: 1,
        hint: 'Check the timeframe column for each statement.',
        coach: [
          'Mentioning rain does not make a forecast into climate—look at the timeframe.',
          null,
          'A single Tuesday forecast is short-term weather; a 30-year average is climate.',
          'Only Statement A describes a single day; a 30-year pattern is climate.'
        ],
        explain: 'One-day rain and wind are **weather** (Statement A); a 30-year rainfall average is **climate** (Statement B).'
      },
      {
        type: 'mc', skill: skWeaAtmosCycles, followUp: true,
        stem: 'What two factors combine to create Earth’s curved global wind belts (such as the trade winds and westerlies)?',
        choices: [
          'Uneven solar heating and Earth’s rotation (Coriolis effect)',
          'Ocean salinity differences and deep undersea volcanoes',
          'Earth’s magnetic field and the monthly Moon phases',
          'Metamorphic rock pressure and earthquake focus depth'
        ],
        answer: 0,
        hint: 'Ask what sets air rising and sinking globally, and what curves moving air sideways.',
        coach: [
          null,
          'Salinity affects deep ocean density, not global atmospheric wind belts.',
          'Earth’s magnetic field deflects charged solar particles, not tropospheric wind belts.',
          'Rock pressure and earthquakes happen underground, not in global wind circulation.'
        ],
        explain: '**Uneven solar heating** drives atmospheric convection, and **Earth’s rotation (Coriolis effect)** curves those winds into global belts.'
      },
      {
        type: 'mc', skill: skWeaAtmosCycles,
        stem: 'A forest canopy releases thousands of gallons of water vapor into the air on a warm afternoon, and clouds later form overhead. Which pair of water-cycle steps occurred in order?',
        choices: [
          'Runoff → precipitation',
          'Condensation → evaporation',
          'Transpiration → condensation',
          'Precipitation → runoff'
        ],
        answer: 2,
        hint: 'Name the release of vapor from plants first, then the cooling of vapor into cloud droplets.',
        coach: [
          'Runoff flows over land on the ground, not out of tree leaves into clouds.',
          'Condensation forms clouds; it happens after vapor enters the air, not before.',
          null,
          'Water vapor rising from leaves is not rain falling down as runoff.'
        ],
        explain: 'Trees releasing vapor is **transpiration**, and vapor cooling into cloud droplets is **condensation**.'
      },
      {
        type: 'mc', skill: skWeaClimateEv, followUp: true,
        stem: 'Scientists warn that rising atmospheric CO₂ causes **ocean acidification**. How does CO₂ change seawater chemistry?',
        choices: [
          'CO₂ freezes seawater near the equator.',
          'Excess CO₂ dissolves in seawater to form carbonic acid, lowering ocean pH.',
          'CO₂ removes all salt from coastal bays.',
          'CO₂ blocks sunlight from entering the stratosphere.'
        ],
        answer: 1,
        hint: 'What happens to pH when an acid forms in seawater?',
        coach: [
          'Adding CO₂ warms climate; it does not freeze equatorial oceans.',
          null,
          'CO₂ reacts with water molecules to form acid; it does not remove ocean salt.',
          'CO₂ traps outgoing infrared heat in the lower atmosphere rather than blocking sunlight in the stratosphere.'
        ],
        explain: 'Seawater absorbs atmospheric CO₂ to form **carbonic acid**, **lowering pH** (acidification) and stressing shell-building organisms.'
      },
      {
        type: 'fill', skill: skWeaClimateEv,
        stimulus: `| Year | Practice station sea level above 1985 baseline (mm) |
|---|---|
| 1985 | 0 |
| 2005 | 55 |
| 2025 | 120 |`,
        stem: 'Using the practice tide-gauge table, what was the average rate of sea-level rise per year over the 40 years from 1985 to 2025?',
        suffix: 'mm/year',
        answer: [3],
        hint: 'Divide the total rise (120 mm) by the number of years (40).',
        explain: '120 mm ÷ 40 years = **3 mm/year**.'
      },
      {
        type: 'mc', skill: skWeaWeatherClimate,
        stimulus: `**Practice Station Readings (invented): Tuesday Morning**

| Instrument | 6:00 AM | 10:00 AM |
|---|---:|---:|
| Barometer | 1018 mb | 998 mb |
| Hygrometer | 52% | 88% |
| Anemometer | 8 km/h | 34 km/h |`,
        stem: 'Looking at the practice station readings, which forecast best fits these three instrument changes—and what happens if an **occluded front** arrives next?',
        choices: [
          'Rising air pressure and dry calm skies are moving in.',
          'Air temperature dropped to 0 K while rain gauges stopped measuring humidity.',
          'Falling pressure with rising humidity and wind warns of a storm front.',
          'Only a stationary front can occur when barometric pressure drops.'
        ],
        answer: 2,
        hint: 'Notice what falling barometer (1018 → 998 mb), rising hygrometer (52% → 88%), and faster anemometer (8 → 34 km/h) tell forecasters together.',
        coach: [
          '1018 mb down to 998 mb is *falling* pressure, and 88% humidity with 34 km/h wind indicates storm conditions, not calm dry skies.',
          '0 K is absolute zero (impossible on Earth), and rain gauges measure rain depth, not humidity.',
          null,
          'Cold, warm, and occluded fronts are all low-pressure storm boundaries that cause pressure drops.'
        ],
        explain: 'A **barometer** drop (1018 → 998 mb) signals low pressure, while rising **hygrometer** humidity (88%) and **anemometer** wind speed (34 km/h) warn of an approaching storm or **occluded front**.'
      },
      {
        type: 'mc', skill: skWeaAtmosCycles,
        stem: 'Why do most winter storms and weather fronts travel from **west to east** across the central United States (around 35°–50° N latitude)?',
        choices: [
          'The tropical **trade winds** blow from west to east across North America.',
          'Deep-ocean earthquakes push storms eastward every winter.',
          'Stratospheric ozone pushes clouds toward the east.',
          'Mid-latitude **prevailing westerlies** curve eastward via the Coriolis effect.'
        ],
        answer: 3,
        hint: 'Match the mid-latitude wind belt (~30°–60° N) where winds blow *from* the west toward the east.',
        coach: [
          'Trade winds blow in the tropics (~0°–30°) from *east to west*.',
          'Earthquakes do not steer atmospheric wind belts.',
          'Weather fronts travel inside the lower troposphere, guided by prevailing westerlies and the jet stream.',
          null
        ],
        explain: 'Across mid-latitudes (30°–60°), Earth’s rotation (**Coriolis effect**) and convection form the **prevailing westerlies**, steering U.S. storms from **west to east**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: skWeaWeatherClimate,
        stem: 'A **warm front** approaches a town slowly, gliding up over cooler air near the ground. What weather usually accompanies a warm front?',
        choices: [
          'Sudden hail and a sharp 15 °C temperature drop',
          'Completely cloudless skies for a full week',
          'Widespread layered clouds and steady light rain, followed by milder air',
          'Immediate hurricane-force coastal storm surge'
        ],
        answer: 2,
        hint: 'Gentle upward sliding of warm air builds broad clouds rather than violent updrafts.',
        coach: [
          'Sudden storms and a sharp temperature drop happen along a fast cold front.',
          'Rising moist warm air cools and condenses into clouds, not clear skies.',
          null,
          'Warm fronts are broad synoptic boundaries, not tropical hurricanes.'
        ],
        explain: 'Because warm air rises gently over cooler air, a **warm front** brings broad clouds, steady light precipitation, and warmer temperatures afterward.'
      },
      {
        type: 'mc', skill: skWeaWeatherClimate,
        stem: 'Two cities sit at the same latitude: Coastville borders the ocean and Plainstown sits 900 km inland. Why does Coastville have milder winters and cooler summers than Plainstown?',
        choices: [
          'Water heats up and cools down much more slowly than land, moderating coastal temperatures.',
          'Inland cities are always closer to the Sun in summer.',
          'Coastal cities sit inside the stratosphere rather than the troposphere.',
          'Land reflects 100% of incoming sunlight all year.'
        ],
        answer: 0,
        hint: 'Compare how fast water changes temperature compared with soil and rock.',
        coach: [
          null,
          'Both cities are at the same latitude and essentially the exact same distance from the Sun.',
          'All cities sit at the bottom of the troposphere.',
          'Dark land surfaces absorb substantial sunlight and heat up rapidly.'
        ],
        explain: 'Oceans have a high heat capacity and change temperature slowly, moderating **coastal climates** compared with **inland** cities.'
      },
      {
        type: 'mc', skill: skWeaAtmosCycles,
        stem: 'In which layer of Earth’s atmosphere do thunderstorms, snowstorms, and commercial jet clouds mostly occur?',
        choices: [
          'Thermosphere',
          'Troposphere',
          'Mesosphere',
          'Outer core'
        ],
        answer: 1,
        hint: 'Recall the lowest layer of the atmosphere (0–12 km).',
        coach: [
          'The thermosphere is at the edge of space (80+ km) with almost no air or water vapor.',
          null,
          'The mesosphere sits 50–80 km up, far above weather clouds.',
          'The outer core is liquid metal deep inside Earth, not part of the atmosphere.'
        ],
        explain: 'The **troposphere** (0–12 km) holds most of the atmosphere’s mass and water vapor, making it the layer where daily **weather** happens.'
      },
      {
        type: 'mc', skill: skWeaAtmosCycles,
        stem: 'What force pulls rain and snow from clouds back to Earth and drives surface **runoff** down hillsides into rivers?',
        choices: [
          'Magnetism',
          'Nuclear fusion',
          'The Coriolis effect',
          'Gravity'
        ],
        answer: 3,
        hint: 'Which force pulls all mass—including raindrops and stream water—downward toward Earth’s center?',
        coach: [
          'Water is not pulled downward by Earth’s magnetic field.',
          'Nuclear fusion happens inside stars, not in raindrops.',
          'The Coriolis effect curves horizontal winds, rather than pulling water downhill.',
          null
        ],
        explain: '**Gravity** pulls precipitation downward and drives surface **runoff** downhill into streams and oceans.'
      },
      {
        type: 'mc', skill: skWeaClimateEv,
        stem: 'Researchers examine a cross-section of a 300-year-old oak tree and notice ten consecutive **very narrow growth rings** near the middle. What climate condition do those narrow rings most likely indicate?',
        choices: [
          'A prolonged multi-year drought or harsh growing conditions',
          'Ten years of unusually warm, wet spring weather',
          'A sudden shift in Earth’s liquid outer core',
          'An overnight cold front in October'
        ],
        answer: 0,
        hint: 'Trees add wider rings when water and warmth are plentiful, and narrower rings when stressed.',
        coach: [
          null,
          'Warm, wet growing seasons produce wide rings, not very narrow ones.',
          'Earth’s core does not control annual tree-ring thickness.',
          'Tree rings record entire growing seasons per year, not a single overnight front.'
        ],
        explain: 'Consecutive **narrow tree rings** indicate years of **drought or poor growing conditions**, making tree rings valuable climate indicators.'
      },
      {
        type: 'fill', skill: skWeaClimateEv,
        stem: 'In a practice harbor record, average sea level rose from 14 mm above baseline in 1990 to 94 mm above baseline in 2015. How many millimeters did sea level rise during those 25 years?',
        suffix: 'mm',
        answer: [80],
        hint: 'Subtract the 1990 measurement from the 2015 measurement.',
        explain: '94 − 14 = **80 mm** rise over 25 years.'
      },
      {
        type: 'mc', skill: skWeaWeatherClimate,
        stem: 'Which instrument warns of an incoming storm by detecting **falling air pressure**, and which front occurs when a cold front overtakes a warm front and lifts the warm air aloft?',
        choices: [
          'Anemometer; stationary front',
          'Hygrometer; warm front',
          'Barometer; occluded front',
          'Rain gauge; cold front'
        ],
        answer: 2,
        hint: 'Pressure = barometer; cold front overtaking warm front = occluded.',
        coach: [
          'Anemometers measure wind speed, and stationary fronts sit stalled without overtaking.',
          'Hygrometers measure humidity (moisture), not air pressure.',
          null,
          'Rain gauges measure precipitation depth after rain starts.'
        ],
        explain: 'A **barometer** measures air pressure (dropping before storms), and a cold front overtaking a warm front creates an **occluded front**.'
      },
      {
        type: 'dropdown', skill: skWeaAtmosCycles,
        stem: 'Driven by uneven solar heating and Earth’s rotation (the Coriolis effect), [[0]] blow from east to west near the tropics, whereas [[1]] blow from west to east across mid-latitudes like most of the United States.',
        blanks: [
          { options: ['trade winds', 'prevailing westerlies', 'polar easterlies'], answer: 0 },
          { options: ['trade winds', 'prevailing westerlies', 'polar easterlies'], answer: 1 }
        ],
        hint: 'Tropics (~0°–30°) = trade winds; mid-latitudes (~30°–60°) = westerlies.',
        explain: '**Trade winds** blow east-to-west in the tropics, while **prevailing westerlies** blow west-to-east across mid-latitudes.'
      }
    ]
  });

  // ---------- Lesson 4: s-hazards visuals ----------
  const quakeSvg = (function () {
    let s = '<rect width="460" height="202" fill="#fff"/>';
    // Sky and ground layers
    s += '<rect x="10" y="68" width="440" height="12" fill="#bbf7d0" stroke="#15803d" stroke-width="1"/>';
    s += '<rect x="10" y="80" width="440" height="110" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>';
    // Fault line
    s += F.line(166, 68, 254, 188, '#92400e', 2.4, '5 3');
    s += F.text(262, 182, 'Fault line', { size: 11, weight: 700, color: '#92400e' });
    // Plumb line from focus to epicenter
    s += F.line(214, 70, 214, 134, '#2563eb', 1.4, '3 3');
    // Concentric seismic waves from focus (214, 134)
    s += '<circle cx="214" cy="134" r="20" fill="none" stroke="#ea580c" stroke-width="1.4" stroke-dasharray="4 3"/>';
    s += '<circle cx="214" cy="134" r="38" fill="none" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="4 3"/>';
    s += '<circle cx="214" cy="134" r="56" fill="none" stroke="#ea580c" stroke-width="1" stroke-dasharray="4 3"/>';
    // Focus marker
    s += '<circle cx="214" cy="134" r="6" fill="#ea580c" stroke="#1b2533" stroke-width="1.5"/>';
    s += F.line(208, 134, 152, 134, '#1b2533', 1.2);
    s += F.text(146, 130, 'Focus (hypocenter)', { size: 11.5, weight: 700, anchor: 'end', color: '#b91c1c' });
    s += F.text(146, 144, 'underground rupture', { size: 11, anchor: 'end', color: '#475569' });
    // Epicenter marker on surface
    s += '<polygon points="214,58 217,65 224,65 218,69 220,76 214,72 208,76 210,69 204,65 211,65" fill="#2563eb" stroke="#1e3a8a" stroke-width="1"/>';
    s += F.line(214, 56, 214, 38, '#1e3a8a', 1.2);
    s += F.text(214, 22, 'Epicenter', { size: 12, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    s += F.text(214, 34, 'surface point directly above focus', { size: 11, anchor: 'middle', color: '#475569' });
    // Depth note box
    s += '<rect x="310" y="92" width="132" height="58" rx="6" fill="#fff" stroke="#cbd5e1"/>';
    s += F.text(376, 110, 'Depth matters:', { size: 11.5, weight: 700, anchor: 'middle' });
    s += F.text(376, 126, 'Shallow focus = less', { size: 11, anchor: 'middle', color: '#475569' });
    s += F.text(376, 140, 'rock to absorb waves', { size: 11, anchor: 'middle', color: '#475569' });
    return F.fig(F.svg(460, 202, 'Cross-section showing underground earthquake focus, seismic waves, and surface epicenter directly above', s),
      'The <strong>focus</strong> is where rock breaks underground; the <strong>epicenter</strong> is directly above it on Earth’s surface. Shallower focus depths usually produce stronger surface shaking.');
  })();

  const seismicStationTable = `| Practice event | Magnitude | Focus depth | Setting | Surface shaking | Tsunami alert? |
|---|---|---|---|---|---|
| Event X | 6.2 | 8 km (shallow) | On land | Severe | No (on land) |
| Event Y | 6.2 | 190 km (deep) | On land | Light to moderate | No (on land) |
| Event Z | 7.6 | 18 km (shallow) | Undersea | Strong offshore | Yes (seafloor shifted) |`;

  const skHazQuakes = 'Analyze earthquake and volcano hazards';
  const skHazStorms = 'Explain severe storm causes and warning alerts';
  const skHazMitigate = 'Evaluate hazard monitoring and mitigation';

  L({
    id: 's-hazards',
    guided: true,
    objectives: [
      'Distinguish earthquake focus from epicenter, compare logarithmic Richter magnitude to Mercalli intensity, and explain tsunami and volcanic hazards',
      'Explain hurricane and tornado drivers and tell a weather Watch from a Warning',
      'Evaluate monitoring tools and structural mitigation strategies'
    ],
    examples: {
      [skHazQuakes]: 'Earthquakes, tsunamis, and volcanoes',
      [skHazStorms]: 'Hurricanes, tornadoes, and storm alerts',
      [skHazMitigate]: 'Monitoring hazards and reducing damage'
    },
    body: `
      **Quick check** · A weather alert issued at 2:15 PM gives residents 20 minutes of lead time before a storm reaches town. By what time should everyone be in shelter?

      :::solution Check the timeline
      2:15 PM + 20 minutes = **2:35 PM**. Acting quickly on alerts turns forecast lead time into safety.
      :::

      Two towns feel a magnitude 6.2 earthquake. Town A reports minor cracks, while another town hit by a different magnitude 6.2 quake suffers collapsed walls. Meanwhile, your phone flashes a **"Tornado Watch."** Why can two equal-magnitude quakes cause very different shaking, and should you rush to a basement immediately for a Watch?

      :::solution Preview the answers
      **Focus depth** (how deep underground the rock breaks) strongly affects surface shaking, and a **Watch** means conditions are favorable—unlike a **Warning**, which means take shelter right away.
      :::

      ## Earthquakes, tsunamis, and volcanoes

      A **natural hazard** is a sudden Earth or weather event that threatens people and property. Understanding where energy starts and how it travels helps predict which communities face the greatest danger.

      In an earthquake, rock breaks along an underground fault:
      - **Focus (hypocenter):** underground point where rock ruptures.
      - **Epicenter:** point on Earth's **surface directly above** the focus.
      - **Depth vs. magnitude:** Magnitude measures total energy released, while a **shallow** focus usually shakes the surface harder than a **deep** focus of equal magnitude because waves lose less energy reaching towns.
      - **Tsunamis:** A strong *underwater* quake shifting the seafloor displaces seawater into tsunami waves. (Earthquakes do *not* trigger hurricanes.)

      **Volcanoes** erupt when magma and gas pressure reach the surface; large eruptions send sulfur aerosols into the stratosphere, reflecting sunlight and temporarily **cooling** climate.

      ${quakeSvg}

      *Practice data — Regional seismic monitoring summary:*

      ${seismicStationTable}

      :::example Compare Event X and Event Y in the practice seismic table. Both are magnitude 6.2 on land, yet Event X caused severe shaking while Event Y felt light to moderate. Why?
      Both released similar total energy (magnitude 6.2), but Event X had a **shallow focus (8 km)** compared with Event Y's **deep focus (190 km)**. Because seismic waves weaken as they travel through rock, the shallow quake shook the surface far harder.
      :::

      ### Measuring earthquakes: Richter scale vs. Mercalli scale

      Earthquakes are measured in two very different ways:
      - **Richter scale (logarithmic magnitude):** Measures seismic wave size and total energy released at the source. Because it is **logarithmic**—*not* linear—every **+1 whole-number increase** equals **10 times greater wave amplitude** and about **31.6 times** (roughly **32×**) **more energy released**! A **+2 step** (say, M5.0 to M7.0) means **10 × 10 = 100×** wave amplitude and **~1,000×** more energy.
      - **Modified Mercalli scale (I–XII intensity):** Measures **observed local shaking and damage** at a specific town. One single Richter magnitude produces higher Mercalli damage right over a shallow epicenter on soft soil and lower Mercalli damage far away on solid bedrock.

      {{check:0}}

      {{check:1}}

      {{check:4}}

      ## Hurricanes, tornadoes, and storm alerts

      A **hurricane** forms over **warm ocean water (≥ 26 °C)** and weakens over land or cold water; its deadliest coastal hazard is often **storm surge** (seawater pushed ashore). **Tornadoes** are violently rotating air columns from severe thunderstorms.
      - **Watch:** Conditions are favorable—stay alert and review your plan.
      - **Warning:** Hazard is occurring or imminent—**take shelter now**.

      If you watch the video, listen for how forecasters separate a Watch from a Warning and why storm surge causes the worst hurricane flooding.

      {{video}}

      {{check:2}}

      ## Monitoring hazards and reducing damage

      We cannot stop tectonic plates or hurricanes, so communities rely on **monitoring** (detecting threats early) and **mitigation** (building to limit damage). **Seismometers** track ground waves, **deep-ocean buoys** confirm offshore tsunamis, and **Doppler radar** plus **weather satellites** track storm rotation and paths. On land, **levees**, seawalls, and **seismic building codes** (flexible steel frames or base isolators) prevent catastrophic collapse.

      {{check:3}}

      ## Answering the opening questions

      Return to the two puzzles: a town over a **shallow** focus experiences much harsher shaking than a town above a deep focus of equal magnitude, and a **Tornado Watch** means stay alert and prepare to act—while a **Warning** is the signal to head immediately to a basement or interior room.
    `,
    checks: [
      {
        type: 'mc', skill: skHazQuakes, stimulus: quakeSvg, contextInLesson: true,
        stem: 'Using the earthquake cross-section, which statement accurately defines the **focus** and the **epicenter**?',
        choices: [
          'The focus is on the ground surface, and the epicenter is the deep fault line.',
          'The focus is an underwater hurricane, and the epicenter is where ash settles.',
          'The focus is the underground rupture point, and the epicenter is the surface point directly above it.',
          'Both terms name the exact same point inside Earth’s liquid outer core.'
        ],
        answer: 2,
        hint: 'Check which label sits underground on the fault line and which sits on the green surface above.',
        coach: [
          'You swapped them: look at which dot sits underground and which star sits on the surface.',
          'Hurricanes and volcanic ash are unrelated to earthquake focus and epicenter.',
          null,
          'Earthquakes occur in brittle crust and upper mantle rock, not in the liquid outer core, and the two points are at different depths.'
        ],
        explain: 'The **focus** is the underground break along the fault, and the **epicenter** is the point directly above it on Earth’s surface.'
      },
      {
        type: 'mc', skill: skHazQuakes, stimulus: seismicStationTable, contextInLesson: true,
        stem: 'In the practice seismic table, Event Z is undersea while Event X is on land. Why did Event Z trigger a tsunami alert when Event X did not?',
        choices: [
          'Shallow undersea quakes shift the seafloor and displace water; inland quakes cannot.',
          'Undersea earthquakes immediately turn ocean water into coastal hurricanes.',
          'Event X was deeper than 150 km, so its waves could not shake dry land.',
          'Tsunami alerts are issued only for weak earthquakes below magnitude 5.0.'
        ],
        answer: 0,
        hint: 'Think about what physical medium a tsunami travels through and what must move to launch it.',
        coach: [
          null,
          'Earthquakes do not create hurricanes—hurricanes are weather storms powered by warm ocean air and evaporation.',
          'Check the table: Event X was shallow (8 km), not deeper than 150 km.',
          'Major tsunamis require strong earthquakes that displace large volumes of seafloor, not weak tremors.'
        ],
        explain: 'A strong, shallow **undersea** earthquake lifts or drops the seafloor, pushing ocean water into a **tsunami**; an inland quake cannot displace ocean water.'
      },
      {
        type: 'dropdown', skill: skHazStorms,
        stem: 'A Tornado [[0]] means atmospheric conditions make tornadoes possible so you should stay alert, whereas a Tornado [[1]] means a tornado has been sighted or detected on radar and you must take shelter now.',
        blanks: [
          { options: ['Watch', 'Warning'], answer: 0 },
          { options: ['Watch', 'Warning'], answer: 1 }
        ],
        hint: 'Watch = keep watch for possible storms; Warning = danger is happening now.',
        explain: 'A **Watch** means conditions are favorable; a **Warning** means danger is imminent or occurring—take shelter immediately.'
      },
      {
        type: 'drag', skill: skHazMitigate,
        stem: 'Match each monitoring or mitigation tool to the hazard task it performs.',
        items: [
          'Measures seismic ground waves to locate an earthquake epicenter',
          'Detects spinning winds and rainfall intensity inside thunderstorms',
          'Absorbs sideways shaking so modern buildings bend rather than collapse'
        ],
        targets: [
          { label: 'Seismometer network', answer: [0] },
          { label: 'Doppler weather radar', answer: [1] },
          { label: 'Flexible seismic building codes', answer: [2] }
        ],
        hint: 'Separate underground wave sensors, storm-wind radar, and structural building design.',
        explain: '**Seismometers** record ground waves, **Doppler radar** tracks storm winds and rain, and **seismic building codes** help structures survive shaking.'
      },
      {
        type: 'mc', skill: skHazQuakes,
        stem: 'How does a **magnitude 7.0** earthquake compare with a **magnitude 5.0** earthquake on the **Richter scale**?',
        choices: [
          'It releases 1.4 times as much energy (7 ÷ 5) and 2 times larger waves.',
          'It produces 20 times larger wave amplitude and 63 times more energy.',
          'It makes 100× larger wave amplitude and ~1,000× more energy.',
          'Both quakes must have the exact same Modified Mercalli damage rating.'
        ],
        answer: 2,
        hint: 'Each +1 whole number on the logarithmic Richter scale multiplies wave amplitude by 10 and energy by ~31.6. Here the difference is +2.',
        coach: [
          'The Richter scale is logarithmic, not linear—never simply subtract 7 − 5 or divide 7 ÷ 5.',
          'You multiplied 10 × 2 instead of 10 × 10 (10²) for a 2-step jump.',
          null,
          'Mercalli intensity varies widely by distance, focus depth, and building quality.'
        ],
        explain: 'Going from 5.0 to 7.0 (+2 steps) multiplies wave amplitude by **10² = 100 times** and energy by **31.6² ≈ 1,000 times**.'
      }
    ],
    keyPoints: [
      'Focus = underground rupture; epicenter = surface point directly above; shallow quakes shake harder than deep ones; Richter magnitude is logarithmic (+1 = 10× amplitude, ~31.6× energy) while Mercalli measures local shaking/damage.',
      'Underwater quakes can launch tsunamis (never hurricanes); major volcanic ash/sulfur can temporarily cool climate.',
      'Hurricanes are fueled by warm ocean water and bring dangerous storm surge; Watch = possible, Warning = take shelter now.',
      'Monitoring (seismometers, buoys, radar) plus mitigation (levees, building codes) save lives.'
    ],
    quiz: [
      {
        type: 'mc', skill: skHazQuakes, followUp: true,
        stem: 'A magnitude 7.8 earthquake strikes 20 km beneath the ocean floor. Which combination of hazard terms applies accurately?',
        choices: [
          'The focus is on the ocean surface, and the quake will likely spawn a hurricane.',
          'The focus is 20 km underground, the epicenter is on the seafloor above it, and seafloor shifting can trigger a tsunami.',
          'The epicenter is 20 km underground, and the shallow depth prevents any surface waves.',
          'Because it is underwater, it poses no danger to coastal towns.'
        ],
        answer: 1,
        hint: 'Check where the focus and epicenter sit, and remember what hazard an undersea fault shift triggers.',
        coach: [
          'The focus is underground at 20 km depth, and earthquakes do not spawn hurricanes.',
          null,
          'You swapped focus and epicenter, and shallow quakes actually produce stronger surface shaking.',
          'Displaced ocean water can travel rapidly across the ocean as a dangerous coastal tsunami.'
        ],
        explain: 'The **focus** is 20 km below the seafloor, the **epicenter** sits directly above it, and sudden seafloor motion can launch a **tsunami**.'
      },
      {
        type: 'mc', skill: skHazQuakes,
        stem: 'In 1991, Mount Pinatubo blasted millions of tons of ash and sulfur dioxide gas into the stratosphere. Over the next year, average global surface temperatures dipped by roughly 0.5 °C. Why?',
        choices: [
          'Volcanic ash pushed Earth slightly farther away from the Sun.',
          'Volcanic eruptions halted all warm ocean currents worldwide.',
          'Sulfur gases trapped extra infrared heat near the ground.',
          'Sulfur aerosols in the stratosphere reflected incoming sunlight.'
        ],
        answer: 3,
        hint: 'Ask what happens to incoming sunlight when reflective haze spreads high in the stratosphere.',
        coach: [
          'Volcanoes cannot alter Earth’s orbit around the Sun.',
          'Surface ocean currents continue flowing normally during volcanic eruptions.',
          'Trapping extra heat would warm the surface, not cool it by 0.5 °C.',
          null
        ],
        explain: 'Stratospheric sulfur aerosols act like a high sunshade, **reflecting incoming sunlight** and causing temporary global **cooling**.'
      },
      {
        type: 'mc', skill: skHazStorms, followUp: true,
        stem: 'Why do hurricanes gain strength over warm tropical oceans but weaken rapidly after moving inland?',
        choices: [
          'Warm ocean evaporation fuels them; moving inland cuts off that heat and moisture.',
          'Undersea earthquakes accelerate hurricane winds only while over open ocean.',
          'Inland forests generate strong gravity that freezes rotating hurricane winds.',
          'Hurricanes require cold polar icebergs to maintain rapid wind rotation.'
        ],
        answer: 0,
        hint: 'Recall what fuel powers a hurricane’s heat engine.',
        coach: [
          null,
          'Hurricanes are atmospheric heat engines, not driven by earthquakes.',
          'Friction over land slows winds somewhat, while loss of warm ocean water cuts off the storm’s fuel—not gravity freezing.',
          'Cold water actually weakens hurricanes by reducing evaporation.'
        ],
        explain: 'Hurricanes run on heat and moisture from **warm ocean water**; moving over land cuts off that fuel supply.'
      },
      {
        type: 'mc', skill: skHazStorms,
        stem: 'A resident receives a **Flash Flood Warning** on her phone and decides to drive across a low creek bridge anyway, saying, "A warning just means keep an eye out later today." What is the danger in her misunderstanding?',
        choices: [
          'A Warning applies only to dry desert regions.',
          'A Watch means flooding is happening now, while a Warning is just a routine forecast.',
          'A Warning means dangerous flooding is occurring or imminent right now—not just possible later.',
          'Flash floods only happen during winter blizzards.'
        ],
        answer: 2,
        hint: 'Contrast "keep an eye out" (Watch) with what a Warning actually signals.',
        coach: [
          'Warnings are issued for the specific area currently at risk.',
          'You reversed the two alerts: Watch = possible, Warning = imminent or occurring.',
          null,
          'Flash floods commonly strike after heavy rainstorms in any warm or cool season.'
        ],
        explain: 'A **Warning** means the hazard is already happening or imminent—drivers should turn around immediately rather than crossing flooded roads.'
      },
      {
        type: 'mc', skill: skHazMitigate, followUp: true,
        stimulus: `| Building design (practice drill) | Damage after M6.8 quake |
|---|---|
| Unreinforced brick wall | Severe collapse |
| Flexible steel frame + base isolators | Minor drywall cracks |`,
        stem: 'What conclusion does the practice engineering table support?',
        choices: [
          'Base isolators stop earthquakes from occurring underground.',
          'Seismic building codes cannot prevent collapse, so only prediction helps.',
          'Flexible steel frames and base isolators dramatically reduce collapse risk during strong shaking.',
          'Unreinforced brick is safer because it is heavier than steel.'
        ],
        answer: 2,
        hint: 'Wait—check the damage column! Let us compare the two rows carefully.',
        coach: [
          'Buildings cannot stop tectonic plates from slipping underground.',
          'The table directly shows that flexible steel + base isolators prevented collapse.',
          null,
          'Unreinforced brick suffered severe collapse in the table because brittle masonry cracks under sideways shaking.'
        ],
        explain: 'Seismic mitigation—**flexible steel frames and base isolators**—allows structures to absorb shaking and avoid collapse.'
      },
      {
        type: 'fill', skill: skHazQuakes,
        stem: 'In a practice tsunami drill, an underwater earthquake launches a tsunami 900 km offshore. If the tsunami travels across the deep ocean at 600 km/h, how many hours will it take to reach the coast?',
        suffix: 'hours',
        answer: [1.5],
        tol: 0.05,
        hint: 'Divide distance (900 km) by speed (600 km/h).',
        explain: '900 km ÷ 600 km/h = **1.5 hours**.'
      },
      {
        type: 'mc', skill: skHazQuakes,
        stem: 'After a magnitude **6.0** earthquake, Town A (10 km away on soft fill) reports collapsed chimneys (Mercalli VIII), while Town B (90 km away on solid granite) reports rattling dishes (Mercalli IV). Which statement accurately explains why both reports describe the *same* earthquake?',
        choices: [
          'Town A had a higher Richter magnitude than Town B because chimneys fell.',
          'Each +1 on the Mercalli scale means 10 times faster ocean waves.',
          'Richter magnitude drops by 1 every 10 kilometers.',
          'Richter tracks total wave magnitude; Mercalli tracks local damage.'
        ],
        answer: 3,
        hint: 'Separate source energy (**Richter magnitude**, single number for the quake) from local damage (**Mercalli intensity**, varies by place).',
        coach: [
          'One earthquake has a single Richter magnitude; only *Mercalli intensity* changes from town to town.',
          '10× seismic wave amplitude per step describes the logarithmic Richter scale, not Mercalli intensity.',
          'Seismic waves weaken with distance (lowering Mercalli intensity), while the quake’s source magnitude remains 6.0.',
          null
        ],
        explain: 'An earthquake has one **Richter magnitude** (total source size), while **Mercalli intensity** varies by distance, depth, soil, and building construction.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: skHazQuakes,
        stem: 'Two earthquakes both register magnitude 6.5. Quake A breaks 12 km underground, while Quake B breaks 210 km underground. Why is surface damage near Quake A likely worse?',
        choices: [
          'Deeper earthquakes always move faster than shallow ones.',
          'Quake B automatically turns into a hurricane before reaching the surface.',
          'Surface shaking depends only on ocean tides, not focus depth.',
          'Quake A’s seismic waves travel a much shorter distance through rock before hitting buildings.'
        ],
        answer: 3,
        hint: 'What happens to wave energy as seismic waves pass through 210 km of rock versus 12 km?',
        coach: [
          'Even though deep rock transmits waves quickly, spreading over 210 km weakens surface shaking.',
          'Earthquakes never turn into hurricanes.',
          'Focus depth is a major factor in surface shaking intensity.',
          null
        ],
        explain: 'A **shallow focus** sends seismic waves straight to the surface with far less rock in between to absorb and spread out the energy.'
      },
      {
        type: 'mc', skill: skHazQuakes,
        stem: 'Which event is most likely to generate a ocean-crossing **tsunami**?',
        choices: [
          'A strong undersea earthquake abruptly shifting a large seafloor section',
          'A Category 4 hurricane spinning rapidly over warm tropical air',
          'A mild transform-fault tremor deep beneath an inland desert',
          'A Tornado Warning issued across flat midwestern farmland'
        ],
        answer: 0,
        hint: 'A tsunami needs sudden vertical displacement of a huge column of ocean water.',
        coach: [
          null,
          'Hurricanes push coastal **storm surge**, not seismic tsunamis.',
          'Inland desert quakes cannot displace ocean water.',
          'Tornadoes are atmospheric storms over land.'
        ],
        explain: 'A **tsunami** begins when an **underwater earthquake** (or undersea landslide) abruptly displaces a massive volume of seawater.'
      },
      {
        type: 'mc', skill: skHazStorms,
        stem: 'Why is **storm surge** often the deadliest part of a major hurricane making landfall?',
        choices: [
          'It freezes coastal highways and bridges into solid sheets of ice.',
          'It triggers deep earthquakes along nearby inland fault lines.',
          'Winds and low pressure push a wall of seawater inland, flooding coasts.',
          'It lifts ocean fish high into the dry upper stratosphere.'
        ],
        answer: 2,
        hint: 'Think about what happens when hurricane winds push seawater onto low coastal neighborhoods.',
        coach: [
          'Hurricanes form over warm water and do not freeze highways.',
          'Storms do not cause tectonic earthquakes.',
          null,
          'Storm surge is coastal flooding by seawater, not stratospheric winds.'
        ],
        explain: '**Storm surge** drives a deep wall of seawater onshore, flooding coastal communities far faster and higher than normal tides.'
      },
      {
        type: 'mc', skill: skHazStorms,
        stem: 'Your local weather service issues a **Severe Thunderstorm Watch** for the afternoon. What is the right response?',
        choices: [
          'Assume the storm is completely impossible and ignore updates.',
          'Keep monitoring forecasts and review where to shelter if a Warning is issued later.',
          'Drive out into open fields to search for lightning.',
          'Evacuate the state immediately because a tornado is already on your street.'
        ],
        answer: 1,
        hint: 'A Watch is an early heads-up that conditions are favorable—not an immediate emergency yet.',
        coach: [
          'A Watch means conditions are favorable, so staying informed is important.',
          null,
          'Seeking lightning outdoors puts you in danger.',
          'A Watch does not mean a tornado has already touched down on your street.'
        ],
        explain: 'During a **Watch**, stay alert and keep a shelter plan ready in case conditions escalate to a **Warning**.'
      },
      {
        type: 'mc', skill: skHazMitigate,
        stem: 'How do deep-ocean **DART tsunami buoys** help protect coastal cities after an undersea earthquake?',
        choices: [
          'They pump seawater away from beaches before waves arrive.',
          'They stop tectonic plates from slipping along subduction zones.',
          'They sense seafloor pressure changes as tsunami waves pass.',
          'They steer approaching hurricanes away from warm currents.'
        ],
        answer: 2,
        hint: 'Think of buoys as early offshore sensors confirming whether an ocean wave was actually launched.',
        coach: [
          'Buoys are measurement sensors, not giant water pumps.',
          'Buoys cannot halt plate tectonics.',
          null,
          'Tsunami buoys detect underwater wave pressure, not atmospheric hurricanes.'
        ],
        explain: 'Ocean tsunami buoys detect subtle **seafloor pressure changes** from passing tsunami waves and relay real-time data so officials can warn coasts promptly.'
      },
      {
        type: 'fill', skill: skHazMitigate,
        stem: 'In a practice coastal engineering model, peak storm-surge height increases from 1.8 meters in a Category 1 hurricane to 4.5 meters in a Category 3 hurricane. How many meters higher is the Category 3 surge?',
        suffix: 'm',
        answer: [2.7],
        tol: 0.05,
        hint: 'Subtract the Category 1 surge from the Category 3 surge.',
        explain: '4.5 − 1.8 = **2.7 m** higher storm surge.'
      },
      {
        type: 'fill', skill: skHazQuakes,
        stem: 'On the logarithmic **Richter scale**, each +1 whole-number step equals **10 times** greater seismic wave amplitude. How many times greater is the wave amplitude of a magnitude **6.0** earthquake compared with a magnitude **4.0** earthquake?',
        answer: [100],
        suffix: 'times',
        hint: 'Count the whole-number steps from 4.0 to 6.0 (2 steps), then multiply 10 × 10.',
        explain: 'A +2 step (6.0 − 4.0 = 2) multiplies wave amplitude by `10 × 10 =` **100 times** (and energy by roughly 1,000 times).'
      }
    ]
  });

  // ---------- Lesson 5: s-solar visuals ----------
  const planetTable = `| Planet | Group | Avg. distance from Sun (AU) | Key characteristics |
|---|---|---|---|
| Mercury | Inner (rocky) | 0.39 | Small, dense rocky world; extreme day/night swings; no moons |
| Mars | Inner (rocky) | 1.52 | Iron-rich rocky surface; thin CO₂ atmosphere; 2 small moons |
| Jupiter | Outer (gas giant) | 5.20 | Largest planet; mostly hydrogen/helium; low density; 90+ moons |
| Neptune | Outer (ice giant) | 30.05 | Cold methane-tinted outer world; deep icy mantle; rings and moons |`;

  const seasonsEclipsesSvg = (function () {
    let s = '<rect width="460" height="236" fill="#fff"/>';
    s += F.text(230, 16, 'Why Seasons Happen: 23.5° Axial Tilt (Not Sun Distance)', { size: 12, weight: 700, anchor: 'middle' });
    // Sun in middle
    s += '<circle cx="230" cy="66" r="20" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>';
    s += F.text(230, 70, 'Sun', { size: 11.5, weight: 700, anchor: 'middle', color: '#fff' });
    // Sunbeams left & right
    s += F.line(202, 58, 128, 58, '#d97706', 1.4) + F.arrowHead(128, 58, -1, 0, '#d97706', 5);
    s += F.line(202, 74, 128, 74, '#d97706', 1.4) + F.arrowHead(128, 74, -1, 0, '#d97706', 5);
    s += F.line(258, 58, 332, 58, '#d97706', 1.4) + F.arrowHead(332, 58, 1, 0, '#d97706', 5);
    s += F.line(258, 74, 332, 74, '#d97706', 1.4) + F.arrowHead(332, 74, 1, 0, '#d97706', 5);

    // Left Earth (June: N tilts toward Sun)
    s += '<circle cx="92" cy="66" r="21" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.5"/>';
    s += F.line(81, 92, 103, 40, '#b91c1c', 2);
    s += F.text(106, 40, 'N', { size: 11, weight: 700, color: '#b91c1c' });
    s += F.text(72, 98, 'S', { size: 11, weight: 700, color: '#b91c1c' });
    s += F.text(62, 54, 'June:', { size: 11, weight: 700, anchor: 'end' });
    s += F.text(62, 68, 'N. Summer', { size: 11, anchor: 'end', color: '#15803d' });
    s += F.text(62, 82, 'S. Winter', { size: 11, anchor: 'end', color: '#2563eb' });

    // Right Earth (Dec: N tilts away from Sun)
    s += '<circle cx="368" cy="66" r="21" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.5"/>';
    s += F.line(357, 92, 379, 40, '#b91c1c', 2);
    s += F.text(382, 40, 'N', { size: 11, weight: 700, color: '#b91c1c' });
    s += F.text(348, 98, 'S', { size: 11, weight: 700, color: '#b91c1c' });
    s += F.text(398, 54, 'Dec:', { size: 11, weight: 700 });
    s += F.text(398, 68, 'N. Winter', { size: 11, color: '#2563eb' });
    s += F.text(398, 82, 'S. Summer', { size: 11, color: '#15803d' });

    s += F.text(230, 114, 'Axis stays tilted the same direction all year (23.5°)', { size: 11, anchor: 'middle', color: '#475569' });
    s += F.line(14, 124, 446, 124, '#e5e9f0', 1.5);

    // Bottom Left: Solar Eclipse (Sun -> Moon -> Earth)
    s += F.text(115, 142, 'Solar Eclipse (New Moon)', { size: 11.5, weight: 700, anchor: 'middle' });
    s += '<circle cx="38" cy="178" r="15" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>';
    s += '<polygon points="116,171 174,175 174,181 116,185" fill="#94a3b8" fill-opacity=".6"/>';
    s += '<circle cx="116" cy="178" r="7" fill="#475569" stroke="#1b2533" stroke-width="1.2"/>';
    s += '<circle cx="182" cy="178" r="13" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.4"/>';
    s += F.text(38, 212, 'Sun', { size: 11, anchor: 'middle' }) + F.text(116, 212, 'Moon', { size: 11, anchor: 'middle' }) + F.text(182, 212, 'Earth', { size: 11, anchor: 'middle' });

    s += F.line(230, 132, 230, 224, '#e5e9f0', 1.5);

    // Bottom Right: Lunar Eclipse (Sun -> Earth -> Moon)
    s += F.text(345, 142, 'Lunar Eclipse (Full Moon)', { size: 11.5, weight: 700, anchor: 'middle' });
    s += '<circle cx="264" cy="178" r="15" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>';
    s += '<polygon points="342,165 408,172 408,184 342,191" fill="#64748b" fill-opacity=".5"/>';
    s += '<circle cx="342" cy="178" r="13" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.4"/>';
    s += '<circle cx="408" cy="178" r="7" fill="#b91c1c" stroke="#1b2533" stroke-width="1.2"/>';
    s += F.text(264, 212, 'Sun', { size: 11, anchor: 'middle' }) + F.text(342, 212, 'Earth', { size: 11, anchor: 'middle' }) + F.text(408, 212, 'Moon', { size: 11, anchor: 'middle' });

    return F.fig(F.svg(460, 236, 'Top: Earth 23.5 degree axial tilt in June and December causing opposite seasons. Bottom: Solar eclipse vs Lunar eclipse alignments.', s),
      '<strong>Top:</strong> Northern Hemisphere tilts toward the Sun in June (summer) and away in December (winter). <strong>Bottom:</strong> Moon between Sun and Earth causes a solar eclipse; Earth between Sun and Moon causes a lunar eclipse.');
  })();

  const eclipseShadowSvg = (function () {
    let s = '<rect width="460" height="176" fill="#fff"/>';
    s += F.text(230, 18, 'Eclipse Shadows (Umbra vs. Penumbra) & Solar Corona', { size: 12.5, weight: 700, anchor: 'middle' });
    // Sun on left
    s += '<circle cx="52" cy="96" r="32" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>';
    s += '<circle cx="52" cy="96" r="40" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>';
    s += F.text(52, 100, 'Sun', { size: 12, weight: 700, anchor: 'middle', color: '#fff' });
    s += F.text(52, 46, 'Corona (outer', { size: 9.5, weight: 700, anchor: 'middle', color: '#b45309' });
    s += F.text(52, 148, 'atmosphere)', { size: 9.5, weight: 700, anchor: 'middle', color: '#b45309' });
    // Moon in middle
    const mx = 196, my = 96, mr = 14;
    // Penumbra (lighter outer cone diverging toward Earth)
    s += '<polygon points="196,82 370,40 370,152 196,110" fill="#cbd5e1" fill-opacity=".55"/>';
    // Umbra (dark inner cone narrowing to point near Earth at 360)
    s += '<polygon points="196,82 356,93 356,99 196,110" fill="#334155" fill-opacity=".88"/>';
    s += '<circle cx="' + mx + '" cy="' + my + '" r="' + mr + '" fill="#475569" stroke="#1b2533" stroke-width="1.4"/>';
    s += F.text(mx, 128, 'Moon', { size: 10.5, weight: 700, anchor: 'middle' });
    // Earth on right
    s += '<circle cx="382" cy="96" r="32" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.6"/>';
    s += '<circle cx="352" cy="96" r="4" fill="#1b2533"/>';
    s += F.text(394, 100, 'Earth', { size: 11, weight: 700, anchor: 'middle', color: '#1e3a8a' });
    // Labels for Umbra and Penumbra
    s += F.line(288, 96, 288, 140, '#1b2533', 1.2);
    s += F.text(288, 154, 'Umbra (dark center →', { size: 10, weight: 700, anchor: 'middle', color: '#1b2533' });
    s += F.text(288, 166, 'total eclipse; corona visible)', { size: 9.5, anchor: 'middle', color: '#475569' });
    s += F.line(292, 66, 292, 42, '#475569', 1.2);
    s += F.text(292, 37, 'Penumbra (outer → partial eclipse)', { size: 10, weight: 700, anchor: 'middle', color: '#475569' });
    return F.fig(
      F.svg(460, 176, 'Solar eclipse shadow diagram showing the Sun with its outer corona, the Moon casting a dark central umbra for a total eclipse and a lighter outer penumbra for a partial eclipse onto Earth.', s),
      '<strong>Umbra vs. Penumbra:</strong> Inside the dark inner <strong>umbra</strong>, sunlight is completely blocked (a <strong>total eclipse</strong>, letting observers view the Sun’s faint outer <strong>corona</strong>). Inside the lighter <strong>penumbra</strong>, sunlight is only partly blocked (a <strong>partial eclipse</strong>).'
    );
  })();

  const skSolOrbits = 'Compare solar system objects and orbits';
  const skSolSeasons = 'Explain day, year, and Earth’s seasons';
  const skSolMoon = 'Explain Moon phases, tides, and eclipses';

  L({
    id: 's-solar',
    guided: true,
    objectives: [
      'Compare inner rocky planets, outer gas/ice giants, dwarf planets (Pluto and the Kuiper Belt), asteroids, comets, and meteoroids',
      "Explain rotation vs. revolution and why Earth's axial tilt—not distance—causes seasons",
      'Explain Moon phases, spring vs. neap tides, and solar vs. lunar eclipses (including umbra, penumbra, and the Sun’s corona)'
    ],
    examples: {
      [skSolOrbits]: 'Gravity, planets, and smaller worlds',
      [skSolSeasons]: 'Rotation, revolution, and why seasons happen',
      [skSolMoon]: 'Moon phases, tides, and eclipses'
    },
    body: `
      **Quick check** · A full circle measures 360°, and Earth spins once every 24 hours. How many degrees does Earth turn in 6 hours?

      :::solution Check the rotation fraction
      6 hours is one-quarter of 24 hours, so 360° ÷ 4 = **90°**. Daily spinning controls day and night; yearly orbiting sets up the seasons.
      :::

      Earth is actually *farther* from the Sun in July (about 152 million km) than in January (about 147 million km), yet July is summer in North America and winter in Australia. Meanwhile, a coastal tide chart labels October's highest tides **"Spring Tides."** What causes both surprises?

      :::solution Preview the solutions
      Seasons are caused by Earth's **23.5° axial tilt**, not distance from the Sun. And **"spring tides"** happen every month during Full and New Moon when Sun, Earth, and Moon line up—not only in the season of spring.
      :::

      ## Gravity, planets, and smaller worlds

      Our **solar system** is **heliocentric** (Sun-centered). **Gravity**—the mutual attraction between masses—balances each planet's forward motion to hold planets, moons, asteroids, and comets in curved orbits around the Sun.

      Planets fall into two main groups:
      - **Inner rocky (terrestrial) planets** (*Mercury, Venus, Earth, Mars*): small, dense worlds with solid rocky surfaces and few or no moons.
      - **Outer giants** (*Jupiter and Saturn* are **gas giants**; *Uranus and Neptune* are **ice giants**): massive, low-density planets with thick atmospheres, rings, and many moons.

      Smaller objects also orbit the Sun:
      - **Asteroids:** rocky or metallic bodies, mostly inside the **asteroid belt** between Mars and Jupiter.
      - **Kuiper Belt & dwarf planets (Pluto):** beyond Neptune's orbit lies the **Kuiper Belt**, a vast ring of icy worlds including **Pluto**. Pluto is classified as a **dwarf planet**—not a major planet—because although it orbits the Sun and is rounded by gravity, it shares its crowded icy neighborhood and has **not cleared other objects from its orbit**.
      - **Comets:** icy bodies following stretched elliptical orbits (many originating in the outer Kuiper Belt or beyond); near the Sun, solar heat vaporizes gas and dust into glowing tails pointing away from the Sun.
      - **Meteoroid → meteor → meteorite:** a rock fragment moving in space is a **meteoroid**; the streak of light as it burns in Earth's air is a **meteor**; any piece that survives and lands on the ground is a **meteorite**.

      ${planetTable}

      :::example Using the planet table, what two differences separate Mercury and Mars from Jupiter and Neptune?
      Mercury and Mars orbit close to the Sun (0.39 and 1.52 AU) and have dense **rocky surfaces** with 0 to 2 moons. Jupiter and Neptune orbit much farther out (5.20 and 30.05 AU) and are massive **gas or ice giants** with low density, rings, and many moons.
      :::

      {{check:0}}

      {{check:1}}

      {{check:5}}

      ## Rotation, revolution, and why seasons happen

      Earth moves in two distinct ways at once:
      - **Rotation** is Earth spinning on its axis once every ~24 hours, causing **day and night**.
      - **Revolution** is Earth orbiting the Sun once every ~365.25 days, defining **one year**.

      Because Earth's spin axis is tilted **23.5°** and points in the same direction in space all year, each hemisphere takes turns leaning toward and away from the Sun. In **June**, the Northern Hemisphere tilts toward the Sun, receiving steeper, more concentrated sunlight and longer days (**summer** in the North, **winter** in the South). In **December**, the Northern Hemisphere tilts away, receiving angled sunlight and shorter days (**winter** in the North, **summer** in the South). Distance from the Sun changes only slightly and does *not* cause the seasons.

      If you watch the video, listen for how axial tilt explains why North and South have opposite seasons at the exact same moment.

      {{video}}

      ${seasonsEclipsesSvg}

      {{check:2}}

      ## Moon phases, tides, and eclipses

      As the Moon orbits Earth roughly every 29.5 days, half the Moon is always lit by the Sun, and **Moon phases** occur because we see changing fractions of that lit half from Earth.

      The Moon's gravity also pulls ocean water into tidal bulges:
      - **Spring tides** (name means "springing forth," *not* the spring season) produce extra-high high tides and extra-low low tides twice every month—at **New Moon** and **Full Moon**—when the Sun, Moon, and Earth line up and combine their gravitational pulls.
      - **Neap tides** have a smaller gap between high and low tide at **First** and **Third Quarter**, when the Sun and Moon pull at right angles.

      When alignments are exact, shadows create **eclipses** with two distinct shadow zones:
      - **Umbra:** the dark inner cone of a shadow where sunlight is **completely blocked** → observers inside the umbra experience a **total eclipse**.
      - **Penumbra:** the lighter outer shadow where sunlight is **only partly blocked** → observers inside the penumbra experience a **partial eclipse**.
      - **Solar eclipse (Sun – Moon – Earth):** happens only at **New Moon**, when the Moon casts its shadow onto Earth. In the narrow path of the Moon's **umbra** (totality), the Sun's bright disk is covered, briefly revealing the **Sun's corona**—its faint, super-hot glowing outer atmosphere that is normally outshone by sunlight.
      - **Lunar eclipse (Sun – Earth – Moon):** happens only at **Full Moon**, when Earth casts its shadow onto the Moon.

      ${eclipseShadowSvg}

      {{check:3}}

      {{check:4}}

      {{check:6}}

      ## Solving the two opening puzzles

      Return to the July heat and October "Spring Tides." Earth is slightly farther from the Sun in July, yet the Northern Hemisphere enjoys summer because its **23.5° tilt** aims that half of Earth toward direct sunlight (while Australia tilts away into winter). And October's **"Spring Tide"** simply means New or Full Moon aligned the Sun and Moon—not that it is the season of spring!
    `,
    checks: [
      {
        type: 'mc', skill: skSolOrbits, stimulus: planetTable, contextInLesson: true,
        stem: 'Using the planet comparison table, which statement accurately contrasts inner and outer planets?',
        choices: [
          'Inner planets are huge gas worlds with dozens of moons, while outer planets are small and rocky.',
          'Inner planets are small rocky worlds near the Sun; outer planets are massive gas or ice giants much farther out.',
          'All planets orbit at the exact same distance of 1 AU from the Sun.',
          'Outer planets have solid granite surfaces and zero moons.'
        ],
        answer: 1,
        hint: 'Check the Group, Distance, and Key characteristics columns for Mercury/Mars vs. Jupiter/Neptune.',
        coach: [
          'You reversed the two groups: Jupiter and Neptune are the massive gas/ice giants.',
          null,
          'Look at the AU column: distances range from 0.39 AU to 30.05 AU.',
          'Jupiter and Neptune are gas and ice giants with many moons, not solid granite without moons.'
        ],
        explain: 'The inner planets (Mercury–Mars) are small, dense, **rocky worlds**; the outer planets (Jupiter–Neptune) are massive **gas and ice giants** far from the Sun.'
      },
      {
        type: 'dropdown', skill: skSolOrbits,
        stem: 'A rocky fragment traveling through space is a [[0]]; as it heats and glows in Earth’s atmosphere it becomes a [[1]]; and any fragment that lands on Earth’s surface is a [[2]].',
        blanks: [
          { options: ['meteoroid', 'meteor', 'meteorite'], answer: 0 },
          { options: ['meteoroid', 'meteor', 'meteorite'], answer: 1 },
          { options: ['meteoroid', 'meteor', 'meteorite'], answer: 2 }
        ],
        hint: 'Follow the sequence from space → atmosphere → ground ("-ite" hits the site!).',
        explain: 'In space = **meteoroid**; burning in air = **meteor**; on the ground = **meteorite**.'
      },
      {
        type: 'mc', skill: skSolSeasons, stimulus: seasonsEclipsesSvg, contextInLesson: true,
        stem: 'A student claims July is hot in Chicago because Earth moves closest to the Sun in July. How does the tilted-axis diagram disprove that claim?',
        choices: [
          'Earth’s orbit is a perfect square, so Sun distance never changes.',
          'In July, both Northern and Southern Hemispheres have summer together.',
          'At the same Sun distance in June, the North has summer and the South has winter.',
          'The Sun turns off half of its sunlight each winter in December.'
        ],
        answer: 2,
        hint: 'Ask what season the Southern Hemisphere experiences in June/July at the exact same distance from the Sun.',
        coach: [
          'Earth’s orbit is nearly circular (slightly elliptical), and distance alone cannot make opposite hemispheres have opposite seasons.',
          'Look at the June Earth in the diagram: Northern Hemisphere is in summer while Southern Hemisphere is in winter.',
          null,
          'The Sun radiates steadily all year; seasons come from how Earth’s tilt angles each hemisphere.'
        ],
        explain: 'If distance caused seasons, both hemispheres would have summer together. Opposite seasons in June and December prove **axial tilt** drives seasons.'
      },
      {
        type: 'drag', skill: skSolMoon,
        stem: 'Match each Sun–Earth–Moon event to its alignment or description.',
        items: [
          'Sun – Moon – Earth alignment; Moon’s shadow falls on Earth',
          'Sun – Earth – Moon alignment; Earth’s shadow falls on Moon',
          'Extra-large tidal range at New and Full Moon when Sun and Moon pull together',
          'Smaller tidal range at Quarter Moons when Sun and Moon pull at right angles'
        ],
        targets: [
          { label: 'Solar eclipse', answer: [0] },
          { label: 'Lunar eclipse', answer: [1] },
          { label: 'Spring tide', answer: [2] },
          { label: 'Neap tide', answer: [3] }
        ],
        hint: 'Check which body sits in the middle to cast the shadow, and which alignment pulls together vs. at 90°.',
        explain: '**Solar eclipse** puts Moon in the middle; **lunar eclipse** puts Earth in the middle; **spring tides** align pulls; **neap tides** pull at right angles.'
      },
      {
        type: 'mc', skill: skSolMoon,
        stem: 'A coastal harbor posts a "Spring Tide Advisory" in mid-October. Why is a spring tide happening in autumn?',
        choices: [
          '"Spring tide" refers to extra-high tides springing up at New and Full Moon any month of the year.',
          'The calendar printed April’s tide table by mistake.',
          'Earth’s axial tilt reverses in October and stops the Moon’s gravity.',
          'Spring tides happen whenever hurricanes cross the equator.'
        ],
        answer: 0,
        hint: 'Remember what "spring" means in "spring tide"—it happens twice every lunar month.',
        coach: [
          null,
          'Spring tides genuinely occur twice every month year-round, including October.',
          'Earth’s tilt never reverses abruptly, and Moon gravity acts year-round.',
          'Tides are driven by gravitational alignment of the Moon and Sun, not hurricanes.'
        ],
        explain: '**Spring tides** occur whenever New or Full Moon aligns the Sun and Moon—roughly twice every month, in every season.'
      },
      {
        type: 'mc', skill: skSolOrbits,
        stem: 'Astronomers classify **Pluto** as a **dwarf planet** orbiting inside the **Kuiper Belt** rather than as one of the eight major planets. Which reasoning explains that classification?',
        choices: [
          'Pluto orbits Earth instead of the Sun.',
          'Pluto is made entirely of hot glowing plasma like a star.',
          'Pluto is round and orbits the Sun, yet has not cleared its Kuiper Belt path.',
          'Pluto sits inside the rocky Asteroid Belt between Earth and Mars.'
        ],
        answer: 2,
        hint: 'Recall the third requirement for a full planet: clearing other debris from its orbital neighborhood beyond Neptune.',
        coach: [
          'Pluto orbits the Sun (beyond Neptune), not Earth.',
          'Pluto is a cold icy-and-rocky world, not a star.',
          null,
          'The rocky Asteroid Belt lies between Mars and Jupiter; Pluto orbits beyond Neptune in the icy Kuiper Belt.'
        ],
        explain: 'In the icy **Kuiper Belt** beyond Neptune, **Pluto** orbits the Sun and is spherical, yet shares its orbit with numerous other icy bodies—making it a **dwarf planet**.'
      },
      {
        type: 'mc', skill: skSolMoon, stimulus: eclipseShadowSvg, contextInLesson: true,
        stem: 'During a solar eclipse, City A lies directly inside the Moon’s dark **umbra**, while City B lies 800 km north inside the lighter **penumbra**. What will people in each city see (with proper eye safety)?',
        choices: [
          'City A sees a total solar eclipse and the glowing solar **corona**; City B sees a partial solar eclipse.',
          'City A sees a lunar eclipse; City B sees the Moon fully covered.',
          'Both cities see the solar corona equally well because penumbra means total darkness.',
          'City A sees a partial eclipse; City B sees a total eclipse.'
        ],
        answer: 0,
        hint: 'Check which shadow cone blocks 100% of the Sun’s bright face (umbra) versus only part of it (penumbra).',
        coach: [
          null,
          'A solar eclipse (Moon between Sun and Earth) happens at New Moon, never a lunar eclipse.',
          'The penumbra only partly blocks sunlight, so the bright solar face still hides the faint corona.',
          'You swapped the two shadows: umbra = dark center (total), penumbra = outer partial shadow.'
        ],
        explain: 'Inside the dark **umbra**, the Sun’s face is completely covered (**total eclipse**), making the Sun’s **corona** visible; inside the **penumbra**, only part of the Sun is covered (**partial eclipse**).'
      }
    ],
    keyPoints: [
      'Gravity holds heliocentric orbits; inner planets are small/rocky, outer planets are gas/ice giants, and dwarf planets like Pluto orbit among icy Kuiper Belt bodies beyond Neptune.',
      'Meteoroid (space) → meteor (burning in air) → meteorite (hits ground).',
      'Rotation (24 hr) = day/night; revolution (365 days) + 23.5° axial tilt = seasons (NOT Sun distance).',
      'Solar eclipse = Sun–Moon–Earth (New Moon); lunar eclipse = Sun–Earth–Moon (Full Moon); umbra = total shadow (revealing the Sun’s corona in total solar eclipses) while penumbra = partial shadow; spring tides occur every New/Full Moon.'
    ],
    quiz: [
      {
        type: 'mc', skill: skSolOrbits, followUp: true,
        stem: 'Earth races around the Sun at about 30 km/s. Why does Earth neither fly off into deep space nor fall straight into the Sun?',
        choices: [
          'The solar wind pushes Earth outward with equal magnetic force.',
          'Earth’s 23.5° axial tilt locks it onto a solid invisible track.',
          'The Sun’s gravity curves Earth’s forward motion into an orbit.',
          'There is zero gravity in outer space beyond Earth’s atmosphere.'
        ],
        answer: 2,
        hint: 'Combine Earth’s sideways forward inertia with the inward pull from the Sun.',
        coach: [
          'Solar wind is far too weak to balance planetary gravity.',
          'Axial tilt causes seasons; there is no physical track in space.',
          null,
          'Gravity reaches across the solar system and beyond—that is what holds moons, planets, and comets in orbit.'
        ],
        explain: 'A stable orbit is the balance between **forward motion** and the **Sun’s inward gravitational pull**.'
      },
      {
        type: 'mc', skill: skSolOrbits,
        stem: 'How does a **comet** differ from a typical **asteroid** in the solar system?',
        choices: [
          'Comets are icy with elongated orbits and tails near the Sun; asteroids are mostly rocky.',
          'Comets are larger than Jupiter, while asteroids orbit inside Earth’s deep oceans.',
          'Asteroids glow with long icy tails every night, while comets never orbit the Sun.',
          'Comets stay stationary between Mars and Earth while asteroids orbit backward.'
        ],
        answer: 0,
        hint: 'Contrast icy bodies with tails against rocky bodies in the main belt.',
        coach: [
          null,
          'Comets are small icy nuclei only a few kilometers wide, far smaller than Jupiter.',
          'It is comets—not asteroids—that vaporize ice to form glowing tails when approaching the Sun.',
          'All comets orbit the Sun, often along long elliptical paths.'
        ],
        explain: '**Comets** are icy bodies on elongated orbits whose vaporized ice forms tails near the Sun; **asteroids** are mostly rocky/metallic.'
      },
      {
        type: 'mc', skill: skSolSeasons, followUp: true,
        stem: 'Suppose a distant rocky planet spins on its axis once every 10 hours and orbits its star once every 500 Earth days. What do those two numbers tell you?',
        choices: [
          'One year on that planet lasts 10 hours, and one day lasts 500 Earth days.',
          'The planet has no gravity and no night side.',
          'The planet has 500 seasons per hour.',
          'One full day-night cycle lasts 10 hours (rotation), and one year lasts 500 Earth days (revolution).'
        ],
        answer: 3,
        hint: 'Match spinning on an axis to day/night, and orbiting the star to one year.',
        coach: [
          'You swapped rotation (day) and revolution (year).',
          'Spinning creates day and night, and orbiting a star requires gravity.',
          'A planet does not complete 500 orbits in a single hour.',
          null
        ],
        explain: '**Rotation** (10 hours) sets the length of a **day**, and **revolution** around the star (500 Earth days) sets the length of a **year**.'
      },
      {
        type: 'mc', skill: skSolSeasons,
        stimulus: `| Location | June 21 daylight | June 21 noon Sun angle | Dec 21 daylight | Dec 21 noon Sun angle |
|---|---|---|---|---|
| 40° N (USA) | ~15.0 hrs | High (73.5°) | ~9.3 hrs | Low (26.5°) |
| 40° S (Argentina) | ~9.3 hrs | Low (26.5°) | ~15.0 hrs | High (73.5°) |`,
        stem: 'Using the practice sunlight table, why is June 21 winter at 40° S while it is summer at 40° N?',
        choices: [
          'In June, 40° S is 100 times farther from the Sun than 40° N.',
          'In June, the Southern Hemisphere tilts away, getting shorter days and low Sun angles.',
          'No sunlight reaches any part of the Southern Hemisphere in June.',
          'Earth stops rotating on its axis during the month of June.'
        ],
        answer: 1,
        hint: 'Compare both daylight hours and noon Sun angle at 40° S in June.',
        coach: [
          'Both cities sit on the exact same planet at the exact same distance from the Sun.',
          null,
          '40° S still gets ~9.3 hours of daylight on June 21—just less than 15 hours.',
          'Earth rotates every 24 hours all year long.'
        ],
        explain: 'On June 21, **40° S tilts away** from the Sun, getting shorter days (~9.3 hrs) and a low Sun angle (26.5°), producing **winter**.'
      },
      {
        type: 'mc', skill: skSolMoon, followUp: true,
        stem: 'During a **total solar eclipse**, observers in a narrow path on Earth see the Sun briefly covered. Which alignment and Moon phase make this possible?',
        choices: [
          'Sun – Moon – Earth during a New Moon',
          'Sun – Earth – Moon during a Full Moon',
          'Moon – Sun – Earth during First Quarter',
          'Earth – Moon – Sun during a Full Moon'
        ],
        answer: 0,
        hint: 'Which object must sit directly between the Sun and Earth to block sunlight?',
        coach: [
          null,
          'Sun – Earth – Moon during Full Moon causes a lunar eclipse, where Earth shades the Moon.',
          'The Moon never orbits farther from Earth than the Sun.',
          'At Full Moon, Earth sits between the Sun and Moon, not the other way around.'
        ],
        explain: 'A **solar eclipse** happens only at **New Moon**, when the **Moon sits between Sun and Earth** (`Sun – Moon – Earth`).'
      },
      {
        type: 'fill', skill: skSolMoon,
        stimulus: `| Tide type (practice harbor) | High tide (m) | Low tide (m) |
|---|---|---|
| Spring tide (New Moon) | 5.4 | 0.2 |
| Neap tide (First Quarter) | 3.5 | 1.7 |`,
        stem: 'Using the practice harbor table, the tidal range is high tide minus low tide. How many meters larger is the **Spring tide** range than the **Neap tide** range?',
        suffix: 'm',
        answer: [3.4],
        tol: 0.05,
        hint: 'Find Spring range (5.4 − 0.2) and Neap range (3.5 − 1.7), then subtract.',
        explain: 'Spring range = 5.4 − 0.2 = 5.2 m. Neap range = 3.5 − 1.7 = 1.8 m. Difference = 5.2 − 1.8 = **3.4 m**.'
      },
      {
        type: 'mc', skill: skSolOrbits,
        stem: 'How does the **Kuiper Belt** (where **Pluto** orbits) differ from the main **Asteroid Belt**?',
        choices: [
          'The Kuiper Belt lies between Mercury and Venus; the Asteroid Belt lies outside Neptune.',
          'Both belts consist entirely of glowing stars orbiting Earth.',
          'Pluto cleared every object out of the Kuiper Belt to become a gas giant.',
          'Kuiper Belt = icy bodies past Neptune; Asteroid Belt = rocks near Mars.'
        ],
        answer: 3,
        hint: 'Check both location (beyond Neptune vs. Mars–Jupiter) and composition (icy vs. rocky).',
        coach: [
          'You reversed their locations: the Asteroid Belt is inner (Mars–Jupiter) and the Kuiper Belt is outer (beyond Neptune).',
          'Both belts contain small solar-system bodies orbiting the Sun, not stars orbiting Earth.',
          'Pluto is a small icy dwarf planet specifically because it has not cleared its crowded Kuiper Belt zone.',
          null
        ],
        explain: 'The **Asteroid Belt** holds mostly rocky bodies between **Mars and Jupiter**, whereas the **Kuiper Belt** holds icy worlds and dwarf planets like **Pluto** beyond **Neptune**.'
      },
      {
        type: 'mc', skill: skSolMoon, stimulus: eclipseShadowSvg,
        stem: 'Why is the **Sun’s corona** normally invisible from Earth on ordinary sunny days, yet visible to observers standing inside the Moon’s **umbra** during a total solar eclipse?',
        choices: [
          'The corona forms only during a Full Moon once every ten years.',
          'The corona sits inside Earth’s stratosphere and glows only at midnight.',
          'The Moon blocks the blinding solar surface, revealing the faint corona.',
          'The penumbra turns the corona into solid ice.'
        ],
        answer: 2,
        hint: 'Ask why a dim glowing outer halo around a bright spotlight is hard to see until you block the bright bulb itself.',
        coach: [
          'The corona is always present around the Sun; solar eclipses happen at New Moon, not Full Moon.',
          'The corona is the Sun’s outer atmosphere 150 million km away, not Earth’s stratosphere.',
          null,
          'Shadow zones block light; they cannot freeze the super-hot solar corona.'
        ],
        explain: 'Because the Moon completely covers the Sun’s dazzling surface inside the **umbra**, the much fainter outer **corona** becomes visible around the silhouette.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: skSolOrbits,
        stem: 'Why do outer planets like Jupiter and Saturn have much lower average densities than inner planets like Earth and Mars?',
        choices: [
          'They have almost no gravity holding their gas atoms together.',
          'They are solid spheres made completely of melted iron.',
          'They are tiny asteroids captured from another galaxy last year.',
          'They consist mostly of light gases and ices rather than rock and metal.'
        ],
        answer: 3,
        hint: 'Compare rock and metal with hydrogen, helium, and ices.',
        coach: [
          'Jupiter has the strongest surface gravity of any planet because of its huge total mass.',
          'Iron is very dense; inner rocky planets have large iron cores, whereas outer giants are mostly light gas and ice.',
          'Gas giants are massive planets formed billions of years ago.',
          null
        ],
        explain: 'Outer planets are built mostly of **hydrogen, helium, and ices**, giving them lower average density than dense **rock-and-metal** inner planets.'
      },
      {
        type: 'mc', skill: skSolOrbits,
        stem: 'A museum displays a 12-kilogram iron rock recovered from a farm field after a bright fireball streaked across the sky. What is the correct label for this recovered object?',
        choices: [
          'A comet',
          'A meteorite',
          'A gas giant',
          'A lunar eclipse'
        ],
        answer: 1,
        hint: 'Recall the name for a space rock fragment that survives Earth’s atmosphere and hits the ground.',
        coach: [
          'A comet is an icy body orbiting the Sun far out in space.',
          null,
          'A gas giant is a huge outer planet like Jupiter.',
          'A lunar eclipse is Earth’s shadow falling on the Moon.'
        ],
        explain: 'Once a fragment lands on Earth’s surface, it is a **meteorite**.'
      },
      {
        type: 'mc', skill: skSolSeasons,
        stem: 'Suppose another Earth-like planet had **0° axial tilt** (its axis stood straight up perpendicular to its orbit). How would that affect its seasons?',
        choices: [
          'Every month would bring extreme blizzards followed by extreme heat waves.',
          'Day and night would stop occurring across the entire planet.',
          'Every latitude would keep constant day lengths and Sun angles, with no seasons.',
          'The planet would immediately stop orbiting its central star.'
        ],
        answer: 2,
        hint: 'Without tilt, neither hemisphere ever leans toward or away from its star.',
        coach: [
          'Extreme swings happen when tilt is *larger*, not 0°.',
          'Rotation still creates day and night even at 0° tilt.',
          null,
          'Revolution depends on gravity and forward motion, not axial tilt.'
        ],
        explain: 'With **0° tilt**, sun angles and day lengths at each latitude stay constant all year, leaving **no true seasons**.'
      },
      {
        type: 'fill', skill: skSolSeasons,
        stem: 'Earth rotates 360° in 24 hours. How many degrees does Earth turn in 4 hours?',
        suffix: '°',
        answer: [60],
        hint: 'First find degrees per hour (360 ÷ 24), then multiply by 4.',
        explain: '360° ÷ 24 hours = 15° per hour. 15° × 4 = **60°**.'
      },
      {
        type: 'mc', skill: skSolMoon,
        stem: 'Why do **neap tides** have a smaller difference between high and low tide than spring tides?',
        choices: [
          'At Quarter Moons, Sun and Moon pull at 90°, partly canceling each other.',
          'The Moon stops exerting gravitational pull during Quarter Moon phases.',
          'Ocean water freezes across coastal bays during Quarter Moon phases.',
          'Neap tides happen only when Earth passes through a total solar eclipse.'
        ],
        answer: 0,
        hint: 'Picture the Sun pulling one way while the Moon pulls perpendicular to it.',
        coach: [
          null,
          'The Moon’s gravity is always present.',
          'Quarter Moon phases happen every month without freezing Earth’s oceans.',
          'Solar eclipses happen at New Moon (spring tides), not Quarter Moon.'
        ],
        explain: 'At First and Third Quarter, **Sun and Moon pull at right angles (90°)**, reducing the overall bulge to produce milder **neap tides**.'
      },
      {
        type: 'mc', skill: skSolMoon,
        stem: 'Why does the Moon appear to change shape from Crescent to Full and back over roughly 29.5 days?',
        choices: [
          'Earth’s shadow covers part of the Moon every single night of the year.',
          'Thick clouds inside the Moon’s atmosphere block half of its rocky surface.',
          'Half the Moon is sunlit, and we see changing parts of that lit half as it orbits.',
          'The Moon physically shrinks and expands in size over every 29.5 days.'
        ],
        answer: 2,
        hint: 'Remember: Earth’s shadow causes rare lunar eclipses—not ordinary monthly phases.',
        coach: [
          'Earth’s shadow only hits the Moon during occasional lunar eclipses, not every night.',
          'The Moon has virtually no atmosphere or clouds.',
          null,
          'The Moon’s physical size never changes; only our viewing angle of its sunlit side changes.'
        ],
        explain: '**Moon phases** occur because we see changing portions of the Moon’s **sunlit half** as it revolves around Earth.'
      },
      {
        type: 'mc', skill: skSolOrbits,
        stem: 'Suppose astronomers discover a spherical icy world orbiting the Sun at 45 AU (beyond Neptune) right alongside hundreds of similar icy objects in the **Kuiper Belt**. How would it be classified?',
        choices: [
          'A rocky terrestrial planet',
          'A gas giant',
          'A dwarf planet, just like Pluto',
          'A meteor burning inside Earth’s atmosphere'
        ],
        answer: 2,
        hint: 'Apply the same rules used to classify Pluto.',
        coach: [
          'Terrestrial planets (Mercury–Mars) are dense rocky worlds orbiting much closer to the Sun.',
          'Gas giants are massive hydrogen/helium planets like Jupiter and Saturn.',
          null,
          'A meteor is a streak of light in Earth’s air, not a spherical world at 45 AU.'
        ],
        explain: 'A round icy world orbiting the Sun in a crowded **Kuiper Belt** zone without clearing its path is a **dwarf planet** like **Pluto**.'
      },
      {
        type: 'dropdown', skill: skSolMoon,
        stem: 'During an eclipse, an observer inside the dark inner [[0]] sees a total eclipse (allowing the Sun’s [[1]] to be seen during totality), whereas an observer in the lighter outer penumbra sees only a partial eclipse.',
        blanks: [
          { options: ['umbra', 'penumbra', 'nebula'], answer: 0 },
          { options: ['corona', 'outer core', 'lithosphere'], answer: 0 }
        ],
        hint: 'Dark center shadow = umbra; the Sun’s faint outer atmosphere = corona.',
        explain: 'The **umbra** produces a total eclipse, revealing the Sun’s outer **corona** during a total solar eclipse.'
      }
    ]
  });

  // ---------- Lesson 6: s-universe visuals ----------
  const starTable = `| Star (practice catalog) | Distance (light-years) | Apparent magnitude | Absolute magnitude |
|---|---|---|---|
| Star K | 8.0 | +0.2 | +2.1 |
| Star L | 120.0 | +1.8 | −3.5 |
| Star M | 32.6 | +4.0 | +4.0 |
| Star N | 25.0 | −0.6 | −0.2 |`;

  const universePie = F.fig(F.pieChart({
    title: 'Estimated Composition of the Universe',
    slices: [
      { label: 'Dark energy', pct: 68, color: '#7c3aed' },
      { label: 'Dark matter', pct: 27, color: '#2563eb' },
      { label: 'Ordinary matter', pct: 5, color: '#16a34a' }
    ]
  }), 'Standard cosmological estimates: ~68% dark energy, ~27% dark matter, and only ~5% ordinary atomic matter (stars, planets, gas, and living things).');

  const galaxiesTable = `| Galaxy Shape | Visual Structure | Gas, Dust & Star Formation | Example |
|---|---|---|---|
| **Spiral** | Central bulge with flat rotating **spiral arms** | Rich in gas and dust; active **young star formation** | Our **Milky Way** |
| **Elliptical** | Smooth round or oval (football) glow; no arms | Very **little gas or dust**; mostly **older** stars | Giant M87 |
| **Irregular** | Asymmetrical, chaotic shape; no bulge or arms | Abundant gas and active star formation, often disturbed by gravity | Large Magellanic Cloud |`;

  const skUniStars = 'Describe nuclear fusion and stellar life cycles';
  const skUniScale = 'Interpret light-years and star magnitude';
  const skUniBigBang = 'Explain Big Bang evidence and cosmic composition';

  L({
    id: 's-universe',
    guided: true,
    objectives: [
      'Describe star energy (nuclear fusion) and compare Sun-like vs. massive star life cycles',
      'Use light-years as a distance unit, compare apparent vs. absolute star magnitude, and classify spiral, elliptical, and irregular galaxies',
      'Identify Big Bang evidence (galaxy redshift, CMB) and the composition of the universe'
    ],
    examples: {
      [skUniStars]: 'How stars shine and evolve',
      [skUniScale]: 'Cosmic scale, light-years, and brightness',
      [skUniBigBang]: 'The expanding universe and what fills it'
    },
    body: `
      **Quick check** · Which number is **smallest** (farthest left on a number line): **−1.5**, **+0.8**, or **+3.2**?

      :::solution Check negative numbers
      **−1.5** is smallest (most negative). Astronomers use that exact number system for star brightness—the more negative the number, the brighter the star!
      :::

      Stargazing with a friend, you notice Star A looks brighter than Star B. Your friend says, "Star A must be closer—and light from a galaxy 10 light-years away took 10 light-years of *time* to get here." Are both parts of that statement accurate? Keep that claim in mind.

      :::solution Preview the answer
      Not quite: a star can look brighter because it is closer **or** because it actually gives off more light, and a **light-year** measures *distance*, not time!
      :::

      ## How stars shine and evolve

      A **star** is a sphere of hot plasma powered by **nuclear fusion**, which joins **hydrogen** into **helium** and releases light and heat. (Earth's nuclear plants use **fission**, splitting heavy uranium atoms.)

      Stars form inside a **nebula** (gas and dust cloud) and spend most of their lives on the **main sequence** fusing hydrogen:
      - **Medium-mass (Sun-like) star:** swells into a **red giant**, sheds outer gas, and leaves a dense **white dwarf**.
      - **Massive star:** expands into a supergiant and explodes as a **supernova**, leaving a **neutron star** or **black hole**.

      :::example How does our Sun's late stage differ from a star 15 times more massive?
      As a medium-mass star, our Sun becomes a red giant and ends quietly as a **white dwarf**, whereas far more massive stars explode as **supernovae**.
      :::

      {{check:0}}

      ## Cosmic scale, light-years, and brightness

      Earth's **solar system** sits inside the **Milky Way galaxy**, one of billions of **galaxies** (giant gravity-bound systems of billions of stars, gas, dust, and dark matter) in the **universe**. Astronomers classify galaxies into three main shapes—**spiral**, **elliptical**, and **irregular**:

      ${galaxiesTable}

      Astronomers measure distance between stars and galaxies in **light-years**—the *distance* light travels in one year (~9.46 trillion km), **not a unit of time**.

      Brightness uses the **magnitude** scale (**more negative = brighter**):
      - **Apparent magnitude:** brightness as seen from Earth (affected by distance).
      - **Absolute magnitude:** true luminosity at a standard 32.6-light-year distance.

      *Practice data — Nearby and distant stars:*

      ${starTable}

      :::example In the practice star catalog, which star looks brightest from Earth, and which truly emits the most light?
      **Apparent magnitude** shows how bright a star looks from Earth: **Star N (−0.6)** is most negative, so it looks brightest. **Absolute magnitude** shows true output: **Star L (−3.5)** is most luminous, looking dimmer (+1.8) only because it sits 120 light-years away.
      :::

      If you watch the video, listen for how negative magnitude numbers and light-years work together.

      {{video}}

      {{check:1}}

      {{check:2}}

      {{check:4}}

      ## The expanding universe and what fills it

      Two major observations support the **Big Bang** (the hot, dense origin and ongoing expansion of space):
      1. **Galaxy redshift:** Distant galaxy light stretches toward redder wavelengths, showing space is expanding.
      2. **Cosmic microwave background (CMB):** Faint microwave afterglow filling all of space from the hot early universe.

      ${universePie}

      Only **~5%** of the cosmos is **ordinary matter** (atoms). About **27%** is **dark matter** (detected via gravity holding galaxies together), and **~68%** is **dark energy** (driving accelerating expansion).

      {{check:3}}

      ## Checking your friend's claim

      Return to the opening conversation: first, Star A looking brighter than Star B does *not* guarantee Star A is closer—it could be a distant powerhouse like **Star L** with a very negative absolute magnitude! Second, **10 light-years** measures *distance*, not time (though it does mean the light took **10 years** to travel that distance).
    `,
    checks: [
      {
        type: 'drag', skill: skUniStars,
        stem: 'Match each star stage or process to its correct description.',
        items: [
          'Giant cloud of gas and dust where stars form',
          'Long stable stage where hydrogen fuses into helium in the core',
          'Dense ember left after a Sun-like star sheds its red-giant layers',
          'Explosive death of a massive star creating a neutron star or black hole'
        ],
        targets: [
          { label: 'Nebula', answer: [0] },
          { label: 'Main-sequence star', answer: [1] },
          { label: 'White dwarf', answer: [2] },
          { label: 'Supernova', answer: [3] }
        ],
        hint: 'Follow star mass: Sun-like stars end quietly as white dwarfs; massive stars explode.',
        explain: 'Stars form in a **nebula**, fuse H → He on the **main sequence**, and end as **white dwarfs** (Sun-like) or **supernovae** (massive stars).'
      },
      {
        type: 'mc', skill: skUniScale, stimulus: starTable, contextInLesson: true,
        stem: 'Looking at the practice star catalog, a student says Star M (apparent +4.0) looks brighter from Earth than Star N (apparent −0.6), and Star K (absolute +2.1) gives off more true light than Star L (absolute −3.5). What mistake did the student make?',
        choices: [
          'The student assumed distance is measured in years rather than kilometers.',
          'The student treated larger positive magnitude numbers as brighter instead of more negative numbers.',
          'The student mixed up apparent magnitude with cosmic microwave radiation.',
          'The student assumed all stars sit at 32.6 light-years.'
        ],
        answer: 1,
        hint: 'Remember the Quick Check: on the magnitude scale, does −3.5 mean brighter or dimmer than +2.1?',
        coach: [
          'Distance is not the issue here—look at how the student compared +4.0 vs. −0.6 and +2.1 vs. −3.5.',
          null,
          'Both comparisons stayed inside the magnitude columns, not microwave radiation.',
          'Only absolute magnitude uses the 32.6 ly reference; the student read the numbers backward.'
        ],
        explain: 'On the **magnitude scale**, **lower / more negative numbers are brighter**. Star N (−0.6) looks brighter than Star M (+4.0), and Star L (−3.5) is far more luminous than Star K (+2.1).'
      },
      {
        type: 'mc', skill: skUniScale,
        stem: 'A science blog writes: "That galaxy is so old that its birthday happened 2.5 million light-years ago." What is scientifically wrong with that sentence?',
        choices: [
          'Nothing—light-years measure historical time just like centuries.',
          'Galaxies do not emit light.',
          'Light travels instantaneously across space.',
          'A light-year is a unit of distance, not an amount of time.'
        ],
        answer: 3,
        hint: 'Check what a light-year actually measures: time or distance?',
        coach: [
          'Even though the word "year" appears in the name, a light-year measures how far light travels—a distance.',
          'Galaxies are full of billions of shining stars.',
          'Light travels at a finite speed (~300,000 km/s), taking 1 year to cover 1 light-year.',
          null
        ],
        explain: 'A **light-year** is a unit of **distance** (the distance light travels in one year), not a unit of time.'
      },
      {
        type: 'mc', skill: skUniBigBang, stimulus: universePie, contextInLesson: true,
        stem: 'Using the composition chart and Big Bang evidence, which statement is accurate?',
        choices: [
          'Ordinary matter is ~5%, and redshift plus the CMB support expansion.',
          'Ordinary matter is 68%, and galaxies are collapsing rapidly together.',
          'Dark energy is only 5% and halts all expansion of distant galaxies.',
          'Stars and planets account for 95% of all mass and energy in space.'
        ],
        answer: 0,
        hint: 'Read the green 5% slice and recall the two pieces of Big Bang evidence.',
        coach: [
          null,
          '68% is dark energy, not ordinary matter, and redshift shows galaxies are moving apart.',
          'Dark energy is the largest slice (68%) and drives accelerating expansion.',
          '95% is dark matter + dark energy combined; ordinary matter is only ~5%.'
        ],
        explain: 'Only **~5%** of the universe is **ordinary matter**, while **galaxy redshift** and **CMB radiation** provide key evidence for the Big Bang and cosmic expansion.'
      },
      {
        type: 'drag', skill: skUniScale, stimulus: galaxiesTable, contextInLesson: true,
        stem: 'Match each galaxy shape to its structural features and star-forming activity.',
        items: [
          'Flat rotating arms with abundant gas and young stars (like our Milky Way)',
          'Smooth round or oval shape with little gas/dust and mostly older stars',
          'Asymmetrical, patchy shape with no clear bulge or arms and abundant gas'
        ],
        targets: [
          { label: 'Spiral galaxy', answer: [0] },
          { label: 'Elliptical galaxy', answer: [1] },
          { label: 'Irregular galaxy', answer: [2] }
        ],
        hint: 'Match rotating arms (spiral), smooth oval of old stars (elliptical), and patchy asymmetrical shape (irregular).',
        explain: '**Spiral** galaxies (like the Milky Way) have rotating gas-rich arms; **elliptical** galaxies are smooth ovals of older stars; **irregular** galaxies lack clear symmetry.'
      }
    ],
    keyPoints: [
      'Stars shine via nuclear fusion (hydrogen → helium); Sun-like stars end as white dwarfs, massive stars as supernovae → neutron stars/black holes.',
      'A light-year is a unit of DISTANCE, not time; galaxies take spiral (Milky Way), elliptical, or irregular shapes.',
      'On magnitude scales, lower/more negative = brighter; apparent = brightness from Earth, absolute = true luminosity.',
      'Big Bang evidence: galaxy redshift (expansion) + cosmic microwave background; universe is ~5% ordinary matter, ~27% dark matter, ~68% dark energy.'
    ],
    quiz: [
      {
        type: 'mc', skill: skUniStars, followUp: true,
        stem: 'How does the nuclear reaction powering our Sun differ from the nuclear reaction inside a commercial power plant on Earth?',
        choices: [
          'The Sun burns fossil fuels with oxygen; Earth plants fuse hydrogen.',
          'Both reactors split heavy uranium nuclei into lighter elements.',
          'The Sun fuses hydrogen into helium; Earth plants split uranium (fission).',
          'The Sun runs on chemical batteries; Earth plants trigger supernovae.'
        ],
        answer: 2,
        hint: 'Match fusion (joining light atoms) and fission (splitting heavy atoms) to the Sun and power plants.',
        coach: [
          'Fossil fuels require chemical burning with oxygen, which does not power stars.',
          'Stars fuse light hydrogen; they do not run on uranium fission.',
          null,
          'Stars shine by nuclear fusion, and power plants on Earth cannot contain a supernova.'
        ],
        explain: 'Stars generate energy through **nuclear fusion** (hydrogen → helium), whereas power plants split uranium via **nuclear fission**.'
      },
      {
        type: 'dropdown', skill: skUniStars,
        stem: 'After fusing hydrogen in its core, a medium-mass star like our Sun expands into a red giant and ends as a [[0]], whereas a much more massive star explodes as a [[1]] and can leave behind a neutron star or black hole.',
        blanks: [
          { options: ['white dwarf', 'supernova', 'nebula'], answer: 0 },
          { options: ['white dwarf', 'supernova', 'red giant'], answer: 1 }
        ],
        hint: 'Medium stars leave quiet dense cores; massive stars end in violent explosions.',
        explain: 'Sun-like stars end as **white dwarfs**; massive stars explode as **supernovae**.'
      },
      {
        type: 'mc', skill: skUniScale, followUp: true,
        stimulus: `| Star | Distance (light-years) | Apparent magnitude | Absolute magnitude |
|---|---|---|---|
| Alpha | 18 | −0.4 | +1.2 |
| Beta | 250 | +2.3 | −4.8 |
| Gamma | 32.6 | +1.5 | +1.5 |`,
        stem: 'Using the practice star table, which star looks brightest in Earth’s night sky, and which star actually produces the most light (highest true luminosity)?',
        choices: [
          'Alpha looks brightest from Earth (−0.4); Beta has the highest true luminosity (−4.8).',
          'Beta looks brightest from Earth (+2.3); Alpha has the highest true luminosity (+1.2).',
          'Gamma looks brightest from Earth (+1.5); Alpha has the highest true luminosity (−0.4).',
          'Alpha both looks brightest and has the highest true luminosity.'
        ],
        answer: 0,
        hint: 'Remember: more negative = brighter! Check Apparent magnitude first, then Absolute magnitude.',
        coach: [
          null,
          'Larger positive numbers (+2.3) are dimmer, not brighter. Look for the most negative number in each column.',
          'Check −0.4 vs. +1.5 for apparent, and −4.8 vs. +1.2 for absolute.',
          'Alpha is brightest from Earth (−0.4), but Beta’s absolute magnitude (−4.8) is far brighter than Alpha’s (+1.2).'
        ],
        explain: '**Alpha (−0.4)** has the most negative apparent magnitude so it looks brightest from Earth; **Beta (−4.8)** has the most negative absolute magnitude so it has the highest true luminosity.'
      },
      {
        type: 'fill', skill: skUniScale,
        stem: 'A light-year is the distance light travels in 1 year. In a practice astronomy log, light leaving a distant star cluster takes 450 years to reach Earth. How many light-years away is that star cluster?',
        suffix: 'light-years',
        answer: [450],
        hint: 'If light travels 1 light-year in 1 year, how far does it travel in 450 years?',
        explain: 'At 1 light-year of distance per year of travel, 450 years of light travel means the cluster is **450 light-years** away.'
      },
      {
        type: 'mc', skill: skUniBigBang, followUp: true,
        stem: 'Astronomers observe that light from nearly all distant galaxies is shifted toward redder wavelengths, and a faint microwave glow fills the entire sky. What do these two observations support?',
        choices: [
          'The solar system sits inside a stationary universe that never changes.',
          'Earth’s ozone layer turns starlight red.',
          'Every galaxy is collapsing rapidly into the Sun.',
          'Space is expanding from a hot, dense early state (the Big Bang).'
        ],
        answer: 3,
        hint: 'Stretched red wavelengths indicate receding galaxies; the microwave glow is thermal afterglow from an early hot cosmos.',
        coach: [
          'Redshift shows galaxies moving apart, proving the universe is expanding rather than static.',
          'Ozone absorbs UV light locally; redshift is observed across distant galaxies.',
          'Redshift indicates expansion outward, not collapse into our Sun.',
          null
        ],
        explain: '**Galaxy redshift** (cosmic expansion) and **cosmic microwave background radiation** are key evidence for the **Big Bang**.'
      },
      {
        type: 'mc', skill: skUniBigBang,
        stimulus: universePie,
        stem: 'Based on the cosmic composition chart and how galaxies hold together, how do astronomers know **dark matter** exists even though it emits no light?',
        choices: [
          'Dark matter glows bright green inside Earth’s troposphere.',
          'Dark matter (~27%) exerts measurable gravitational pull on stars and galaxies.',
          'Dark matter makes up 100% of Earth’s crust and oceans.',
          'Dark matter blocks all radio signals from the Moon.'
        ],
        answer: 1,
        hint: 'Even invisible mass still pulls on nearby stars and galaxies with gravity.',
        coach: [
          'Dark matter does not emit or reflect light and is not concentrated in Earth’s atmosphere.',
          null,
          'Crust and oceans are made of ordinary atomic matter (part of the 5% slice).',
          'Radio signals from the Moon reach Earth freely; dark matter is inferred on galactic scales via gravity.'
        ],
        explain: 'Although **dark matter** does not shine, its **gravitational pull** keeps fast-spinning galaxies bound together.'
      },
      {
        type: 'mc', skill: skUniScale,
        stem: 'A telescope survey photographs a huge galaxy shaped like a smooth, featureless oval containing almost no cool gas or dust and populated mainly by older reddish stars. Which type of galaxy is it?',
        choices: [
          'An elliptical galaxy',
          'A spiral galaxy like the Milky Way',
          'An irregular galaxy',
          'A planetary nebula'
        ],
        answer: 0,
        hint: 'Recall which galaxy shape is a smooth oval/sphere with little dust and mostly older stars.',
        coach: [
          null,
          'Spiral galaxies have flat rotating arms rich in gas, dust, and young blue stars.',
          'Irregular galaxies look patchy and asymmetrical with abundant gas and new star formation.',
          'A nebula is a single gas cloud around a dying or forming star, not an entire galaxy of billions of stars.'
        ],
        explain: 'Smooth round or oval galaxies with little gas/dust and mostly older stars are **elliptical galaxies**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: skUniStars,
        stem: 'Inside a cold **nebula**, what force pulls gas and dust particles together until the core becomes hot and dense enough to start nuclear fusion?',
        choices: [
          'Gravity',
          'Acid rain',
          'Tectonic subduction',
          'Wind erosion'
        ],
        answer: 0,
        hint: 'Which fundamental force pulls all matter with mass toward a common center?',
        coach: [
          null,
          'Acid rain is an atmospheric pollution process on Earth.',
          'Subduction occurs between Earth’s rocky tectonic plates.',
          'Wind erosion moves sand on planetary surfaces, not interstellar nebulae.'
        ],
        explain: '**Gravity** collapses gas and dust inside a nebula, compressing and heating the core until **nuclear fusion** ignites.'
      },
      {
        type: 'mc', skill: skUniStars,
        stem: 'Which sequence shows the correct life stages of a **medium-mass star** like our Sun from birth to final remnant?',
        choices: [
          'White dwarf → supernova → nebula → main sequence',
          'Black hole → red giant → main sequence → nebula',
          'Main sequence → neutron star → nebula → red giant',
          'Nebula → main-sequence star → red giant → white dwarf'
        ],
        answer: 3,
        hint: 'Start with a cloud of gas/dust (nebula) and end quietly with a dense white dwarf.',
        coach: [
          'White dwarfs are the end stage of a Sun-like star, not the beginning, and Sun-like stars do not go supernova.',
          'Black holes form after massive supernovae, not before the main sequence.',
          'Neutron stars are dense remnants of massive stars, not a step before a nebula.',
          null
        ],
        explain: 'A Sun-like star evolves from **nebula → main-sequence star → red giant → white dwarf**.'
      },
      {
        type: 'mc', skill: skUniScale,
        stem: 'Two stars give off the exact same true amount of light (both have absolute magnitude +1.0). Star P is 15 light-years from Earth, while Star Q is 90 light-years away. How do they look from Earth?',
        choices: [
          'Star Q appears brighter because it is farther away.',
          'Star P appears brighter (lower/more negative apparent magnitude) because it is closer.',
          'Both stars appear equally dim because absolute magnitude never changes.',
          'Neither star can be seen because 15 light-years is a unit of time.'
        ],
        answer: 1,
        hint: 'Imagine two identical flashlights: one 15 feet away and one 90 feet away.',
        coach: [
          'Light spreads out with distance, so the farther star looks dimmer, not brighter.',
          null,
          'True output is equal, but apparent brightness from Earth depends strongly on distance.',
          'A light-year is a distance, and nearby stars are easily visible.'
        ],
        explain: 'With equal true luminosity, the **closer star (Star P)** looks brighter from Earth, giving it a smaller (more negative) **apparent magnitude**.'
      },
      {
        type: 'mc', skill: skUniScale,
        stem: 'Which list correctly orders cosmic structures from **smallest to largest**?',
        choices: [
          'Universe → Milky Way galaxy → solar system',
          'Milky Way galaxy → solar system → universe',
          'Solar system → Milky Way galaxy → universe',
          'Solar system → universe → Milky Way galaxy'
        ],
        answer: 2,
        hint: 'Place our Sun and planets first, then our home galaxy, then everything in space.',
        coach: [
          'That order runs from largest to smallest instead of smallest to largest.',
          'Our solar system sits inside the Milky Way galaxy, so the solar system is smaller.',
          null,
          'The Milky Way is one galaxy inside the much larger universe.'
        ],
        explain: 'From smallest to largest: **solar system → Milky Way galaxy → universe**.'
      },
      {
        type: 'mc', skill: skUniBigBang,
        stem: 'When astronomers see **redshift** in light coming from distant galaxies, what does that shift tell them?',
        choices: [
          'Space is expanding, stretching light waves as galaxies move farther apart.',
          'Every distant star is cooling into a solid iron core.',
          'The Milky Way is pulling every other galaxy directly toward Earth.',
          'Light travels slower in red colors than in blue colors.'
        ],
        answer: 0,
        hint: 'Stretching a wave makes its wavelength longer (toward the red end of the spectrum).',
        coach: [
          null,
          'Galactic redshift is caused by cosmic expansion stretching wavelengths, not iron cores.',
          'Movement toward Earth would compress waves (blueshift), whereas distant galaxies show redshift (moving apart).',
          'All wavelengths of light travel at the same speed in vacuum.'
        ],
        explain: '**Redshift** happens when expanding space stretches light waves to longer wavelengths as distant galaxies recede.'
      },
      {
        type: 'fill', skill: skUniBigBang,
        stimulus: universePie,
        stem: 'Using the cosmic composition circle graph, what combined percentage of the universe consists of **dark energy** and **dark matter** together?',
        suffix: '%',
        answer: [95],
        hint: 'Add the Dark energy percentage (68%) and Dark matter percentage (27%).',
        explain: '68% + 27% = **95%** (leaving only 5% ordinary matter).'
      },
      {
        type: 'mc', skill: skUniScale,
        stem: 'What shape is our home **Milky Way galaxy**, and how does it differ from an **irregular galaxy**?',
        choices: [
          'Elliptical; the Milky Way has no gas or young stars.',
          'Irregular; both have identical flat spiral arms.',
          'Spiral; irregular galaxies contain zero gravity or dark matter.',
          'Spiral with rotating arms; irregular galaxies lack symmetry.'
        ],
        answer: 3,
        hint: 'Recall the shape of the Milky Way and contrast it with galaxies distorted without a clear bulge or arms.',
        coach: [
          'Our Milky Way is a barred spiral galaxy with gas-rich arms forming new stars.',
          'Irregular galaxies lack organized spiral arms or smooth symmetry.',
          'All galaxies are bound together by gravity and dark matter.',
          null
        ],
        explain: 'The **Milky Way** is a **spiral galaxy** with a central bulge and rotating arms, whereas **irregular galaxies** lack a regular bulge or symmetric arms.'
      }
    ]
  });
})();
