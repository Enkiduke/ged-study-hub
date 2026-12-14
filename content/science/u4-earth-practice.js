/* Extra practice · Science Unit 4. Original GED-style questions; commercial prep books informed topics and styles only.
   GED.practice(lessonId, [...]) appends items as lesson-id-p0, -p1... Append only: never reorder or delete published items.
   Each item's skill must match a check or quiz skill in u4-earth.js exactly. */
(function () {
  'use strict';
  const P = window.GED.practice;

  P('s-earth', [
    {
      type: 'mc',
      skill: "Identify Earth's layers and plate boundaries",
      stimulus: `**Practice seismology summary**

| Wave type | Travels through solids? | Travels through liquids? |
|---|---|---|
| P-waves (primary) | Yes | Yes |
| S-waves (secondary) | Yes | No |

After a large earthquake, stations on the far side of Earth record P-waves but **no S-waves**. The S-waves disappear wherever their path would have crossed the layer that lies between about 2,900 km and 5,100 km deep.`,
      stem: 'Which conclusion about Earth’s interior do these observations best support?',
      choices: [
        'The crust is much thicker beneath the continents than beneath the oceans.',
        'The outer core is liquid, because S-waves cannot pass through it.',
        'The inner core is liquid, because P-waves slow down when they reach it.',
        'The whole mantle is molten, so no earthquake waves can cross it.'
      ],
      answer: 1,
      hint: 'Which wave type stops, and what kind of material stops it?',
      why: [
        'This may be true, but the wave data say nothing about crust thickness.',
        'Correct: S-waves cannot travel through liquid, so a layer that blocks them at that depth must be liquid: the outer core.',
        'The inner core is solid; the data describe S-waves vanishing, not P-waves slowing.',
        'If the mantle were molten, S-waves would vanish much closer to the earthquake; the mantle is solid rock that flows only slowly.'
      ],
      explain: 'S-waves travel only through solids. Because they vanish where their path crosses the layer from about 2,900 to 5,100 km deep, that layer must be liquid. That layer is the **outer core**, made of molten iron and nickel.'
    },
    {
      type: 'drag',
      skill: "Identify Earth's layers and plate boundaries",
      stem: 'Sort each real-world location into the type of plate boundary that shapes it.',
      items: [
        'East Africa: the land stretches and a rift valley widens as plates move apart',
        'Himalayas: two continental plates collide and crumple into the world’s tallest mountains',
        'New Zealand’s Alpine Fault: two plates grind sideways past each other',
        'Japan Trench: Pacific seafloor sinks beneath another plate, feeding a chain of volcanoes'
      ],
      targets: [
        { label: 'Divergent boundary', answer: [0] },
        { label: 'Convergent boundary', answer: [1, 3] },
        { label: 'Transform boundary', answer: [2] }
      ],
      hint: 'Ask whether the plates move apart, push together or slide past. One boundary type gets two locations.',
      explain: 'A widening rift means plates move apart (**divergent**). Colliding continents and a sinking seafloor plate both mean plates push together (**convergent**). Sideways grinding along a fault is a **transform** boundary.'
    },
    {
      type: 'mc',
      skill: "Identify Earth's layers and plate boundaries",
      stimulus: `Earth’s rigid outer shell, the **lithosphere**, is made of the crust plus the very top of the mantle. It is broken into plates. Below it, from roughly 100 km to 350 km deep, the **asthenosphere** is solid rock that is hot enough to flow very slowly, like stiff putty. Heat rising from deeper in the mantle keeps this rock slowly circulating.`,
      stem: 'Based on the passage, which layer allows the plates to move across Earth’s surface?',
      choices: [
        'The lithosphere, because it is the softest and most liquid layer',
        'The outer core, because its molten metal pushes directly on the crust',
        'The crust alone, because it floats on ocean water',
        'The asthenosphere, because its slowly flowing rock lets the rigid plates above it shift'
      ],
      answer: 3,
      hint: 'Find the layer the passage describes as able to flow, and where it sits relative to the plates.',
      why: [
        'The passage calls the lithosphere rigid; it is the plates themselves, not the layer they move on.',
        'The outer core lies about 2,900 km down, far below the plates, and does not touch the crust.',
        'Plates include continents and seafloor, and they rest on mantle rock, not on ocean water.',
        'Correct: the asthenosphere lies just below the plates and flows slowly, so the rigid plates can move over it.'
      ],
      explain: 'The rigid **lithosphere** is broken into plates. They ride on the **asthenosphere**, a hot layer of solid rock that flows slowly. Circulating heat in the mantle helps drag the plates along.'
    },
    {
      type: 'mc',
      skill: 'Classify rocks and interpret rock layers',
      stimulus: `**Practice road-cut sketch, described from top to bottom**

| Position | What the geologist sees |
|---|---|
| Top | Layer A: dark basalt from an old lava flow |
| Middle | Layer B: sandstone with reptile footprints |
| Bottom | Layer C: shale with fish fossils |
| Cutting across | A vertical band of igneous rock (a *dike*) cuts through Layers C and B but stops at the base of Layer A |

A feature that cuts across rock layers must be younger than the layers it cuts.`,
      stem: 'Which list puts these events in order from **oldest to youngest**?',
      choices: [
        'Layer C, Layer B, the dike, Layer A',
        'Layer A, the dike, Layer B, Layer C',
        'The dike, Layer C, Layer B, Layer A',
        'Layer C, the dike, Layer B, Layer A'
      ],
      answer: 0,
      hint: 'Use bottom-to-top order for the layers, then place the dike after every layer it cuts.',
      why: [
        'Correct: the layers formed from the bottom up (C, then B). The dike cuts both, so it came after them, and Layer A covered the dike last.',
        'This is youngest to oldest; it reverses the order the question asks for.',
        'The dike reaches the deepest layer, but it cuts across C, so it must be younger than C.',
        'The dike cuts through Layer B as well, so Layer B had to exist before the dike formed.'
      ],
      explain: 'By superposition, **Layer C** (bottom) is oldest, then **Layer B**. The dike cuts both, so it formed after them. It stops below **Layer A**, so the lava flow covered it later. Oldest to youngest: C, B, dike, A.'
    },
    {
      type: 'dropdown',
      skill: 'Classify rocks and interpret rock layers',
      stem: 'A granite mountain wears down into sand grains that wash into a lake, pile up and harden into new rock. That new rock is [[0]] rock. If it is later buried deep inside a mountain range and changed by heat and pressure **without melting**, it becomes [[1]] rock.',
      blanks: [
        { options: ['igneous', 'sedimentary', 'metamorphic'], answer: 1 },
        { options: ['igneous', 'sedimentary', 'metamorphic'], answer: 2 }
      ],
      hint: 'First step: what forms when loose grains are pressed and cemented? Second step: what forms when rock is changed but not melted?',
      explain: 'Cemented sand grains form **sedimentary** rock. When heat and pressure change rock without melting it, the result is **metamorphic** rock. Only rock that melts and cools again becomes igneous. These are steps in the rock cycle.'
    },
    {
      type: 'fill',
      skill: 'Classify rocks and interpret rock layers',
      stimulus: `**Practice dating lab**

A tiny crystal from an igneous rock contains uranium-235, a radioactive isotope with a half-life of about **700 million years**. Lab tests show that only **25%** of the crystal’s original uranium-235 remains. The rest has decayed into lead.`,
      stem: 'About how old is the crystal, in millions of years?',
      answer: [1400, '1,400'],
      suffix: 'million years',
      hint: 'How many times must an amount be cut in half to go from 100% to 25%?',
      explain: '100% → 50% is one half-life, and 50% → 25% is a second. Two half-lives × 700 million years = **1,400 million years** (1.4 billion years).'
    },
    {
      type: 'multi',
      skill: 'Distinguish weathering from erosion',
      stimulus: `**A park ranger’s field notes (practice)**

1. Water seeps into a crack in a granite boulder, freezes overnight and widens the crack.
2. A fast creek rolls gravel half a kilometer downstream after a storm.
3. Lichens growing on a rock release weak acids that pit its surface.
4. After heavy rain, a hillside of loose soil slides down onto a trail.`,
      stem: 'Which notes describe **weathering**? Select all that apply.',
      choices: ['Note 1', 'Note 2', 'Note 3', 'Note 4'],
      answer: [0, 2],
      hint: 'Weathering breaks down or dissolves rock where it is. Erosion moves material to a new place.',
      why: [
        'Correct: frost wedging breaks the boulder where it sits, so it is physical weathering.',
        'The creek is carrying gravel to a new place, so this is erosion.',
        'Correct: lichen acids chemically break down the rock surface in place, so this is chemical weathering.',
        'Gravity is moving soil downhill, so this is erosion (mass movement).'
      ],
      explain: '**Weathering** breaks rock down where it is. Frost wedging (Note 1) is physical weathering, and lichen acids (Note 3) cause chemical weathering. **Erosion** moves material: the creek moves gravel (Note 2) and gravity moves the landslide soil (Note 4).'
    },
    {
      type: 'mc',
      skill: 'Distinguish weathering from erosion',
      stimulus: `**Practice highway maintenance records** for three sites along one mountain road

| Site | Freeze–thaw cycles per year | Rockfall cleanups per year |
|---|---:|---:|
| Low valley | 4 | 1 |
| Mid slope | 38 | 6 |
| High pass | 95 | 17 |

A freeze–thaw cycle is a day when the temperature drops below freezing and then rises above it again.`,
      stem: 'Which statement best explains the pattern and labels the processes correctly?',
      choices: [
        'Warm temperatures in the valley dissolve the rock (weathering), and freezing then glues loose rock in place.',
        'Freezing water carries rock downhill (weathering), and the cracks that open in the cliffs are erosion.',
        'Water that freezes and expands in cracks breaks rock loose (weathering), and gravity then carries it downhill (erosion).',
        'The falling rock is deposition, so neither weathering nor erosion explains the pattern in the data.'
      ],
      answer: 2,
      hint: 'Compare the two columns. Then ask which step breaks rock and which step moves it.',
      why: [
        'The valley has the fewest cleanups, and the data link rockfall to freezing, not warmth.',
        'This swaps the terms: breaking rock is weathering, and moving it is erosion.',
        'Correct: more freeze–thaw cycles go with more rockfall. Frost wedging breaks rock (weathering), and gravity moves it (erosion).',
        'Deposition is where material ends up; the rock first has to be broken and moved.'
      ],
      explain: 'Rockfall rises with the number of freeze–thaw cycles. Water expands as it freezes in cracks and pries rock apart (**frost wedging**, a form of weathering). Gravity then pulls the loose rock downslope (**erosion**). The data show an association across three sites; they do not rule out other factors such as slope steepness.'
    }
  ]);

  P('s-resources', [
    {
      type: 'mc',
      skill: 'Compare renewable and nonrenewable energy trade-offs',
      stimulus: `**Practice planning table: approximate life-cycle CO₂ for electricity sources**

| Source | Life-cycle CO₂ (grams per kWh) | Can it run on demand, day or night? |
|---|---:|---|
| Coal | 1,000 | Yes |
| Natural gas | 450 | Yes |
| Solar panels | 45 | No (daylight only) |
| Wind turbines | 12 | No (only when windy) |`,
      stem: 'A city wants the largest possible cut in CO₂ but must keep the lights on during calm nights. Which plan is best supported by the table?',
      choices: [
        'Expand wind power and add battery storage or backup power for calm periods.',
        'Switch from coal to natural gas, because natural gas produces no CO₂.',
        'Rely on solar panels alone, because they produce the most power at night.',
        'Keep burning coal, because it has the lowest CO₂ per kWh in the table.'
      ],
      answer: 0,
      hint: 'Find the lowest number in the CO₂ column, then check that source’s weakness in the last column.',
      why: [
        'Correct: wind has the lowest CO₂ per kWh, but it varies, so storage or backup covers calm nights.',
        'Natural gas emits less than coal, but 450 g per kWh is far from zero.',
        'Solar panels produce nothing at night, as the table shows.',
        'Coal has the highest CO₂ per kWh in the table, not the lowest.'
      ],
      explain: 'Wind (12 g/kWh) has the smallest carbon footprint, but it cannot run on demand. Pairing it with **storage or backup** addresses that trade-off. Gas cuts CO₂ compared with coal but does not eliminate it, and solar cannot cover nights by itself.'
    },
    {
      type: 'fill',
      skill: 'Compare renewable and nonrenewable energy trade-offs',
      stimulus: `**Practice household energy record**

A family installs rooftop solar panels. Over one year:

- The panels produce **5,400 kWh** of electricity.
- The family uses **9,000 kWh** of electricity in total.
- The rest comes from the local grid, which mostly burns natural gas.`,
      stem: 'What percent of the family’s yearly electricity did the solar panels supply?',
      answer: [60],
      suffix: '%',
      hint: 'Divide the amount the panels produced by the total amount used.',
      explain: '5,400 ÷ 9,000 = 0.6, which is **60%**. The other 40% (3,600 kWh) still came from the gas-fired grid.'
    },
    {
      type: 'mc',
      skill: 'Compare renewable and nonrenewable energy trade-offs',
      stimulus: 'A paper mill town builds a power plant that burns wood chips and pellets made from fast-growing trees planted on nearby farmland. The plant’s brochure calls this fuel, called **biomass**, a renewable energy source.',
      stem: 'Which statement best evaluates the brochure’s claim?',
      choices: [
        'Biomass is renewable because burning wood produces no smoke or pollution.',
        'Biomass is nonrenewable because it is burned in a power plant, just as coal is.',
        'Biomass is renewable because new trees can regrow within years, but burning it still releases CO₂ and soot and requires large areas of land.',
        'Biomass is renewable because wood turns into new fossil fuel within a few decades.'
      ],
      answer: 2,
      hint: 'A resource is renewable if it can be replaced on a human time scale. Being renewable does not make it free of trade-offs.',
      why: [
        'Burning wood does release smoke, soot and CO₂.',
        'Burning a fuel does not make it nonrenewable; what matters is how fast it can be replaced.',
        'Correct: trees regrow on a human time scale, but burning them pollutes the air and growing them uses a lot of land.',
        'Fossil fuels take millions of years to form, not decades.'
      ],
      explain: '**Biomass** counts as renewable because the plants can be regrown within years. It still has trade-offs: burning it releases CO₂ and particles, and growing enough fuel takes a lot of land.'
    },
    {
      type: 'dropdown',
      skill: 'Distinguish nuclear fission from nuclear fusion',
      stem: 'Inside a nuclear power reactor, a neutron strikes a uranium-235 nucleus, which [[0]] into two smaller nuclei and releases energy plus two or three more neutrons. Those neutrons strike other uranium nuclei, keeping a [[1]] going that heats water into steam.',
      blanks: [
        { options: ['splits', 'fuses', 'burns'], answer: 0 },
        { options: ['combustion reaction', 'chain reaction', 'greenhouse effect'], answer: 1 }
      ],
      hint: 'Which process breaks a heavy nucleus apart? What do you call it when each reaction triggers more reactions?',
      explain: 'In **fission**, a heavy uranium nucleus **splits**. The freed neutrons split more nuclei in a self-sustaining **chain reaction**. No burning (combustion) takes place. Fusion, the opposite process, joins light nuclei together, as in the Sun.'
    },
    {
      type: 'mc',
      skill: 'Distinguish nuclear fission from nuclear fusion',
      stimulus: 'Engineers have built experimental fusion machines for decades, and some tests have released bursts of energy. Fusion fuel, such as hydrogen isotopes taken from seawater, is plentiful, and fusion produces far less long-lived radioactive waste than fission. Yet power companies still rely on fission reactors.',
      stem: 'Based on what you know about fusion, what is the main reason it does not yet supply everyday electricity?',
      choices: [
        'Fusion creates more long-lasting radioactive waste than fission does.',
        'The hydrogen fuel needed for fusion is too rare to collect.',
        'Fusion works by splitting heavy atoms, which is too unstable to control.',
        'Fusion needs temperatures of millions of degrees to force nuclei together, and keeping that going while getting out more energy than goes in is very hard.'
      ],
      answer: 3,
      hint: 'The passage rules out two of the choices. Think about what it takes to push two positively charged nuclei together.',
      why: [
        'The passage says fusion produces far less long-lived waste than fission.',
        'The passage says the fuel is plentiful in seawater.',
        'Splitting heavy atoms is fission; fusion joins light nuclei.',
        'Correct: positively charged nuclei repel each other, so fusion requires extreme heat and pressure that are very difficult to sustain and contain.'
      ],
      explain: 'Fusion joins light nuclei, which repel each other because both are positive. Forcing them together takes **millions of degrees**. Stars manage it with enormous gravity, but on Earth, holding such hot fuel steady long enough to gain energy has proved very difficult.'
    },
    {
      type: 'multi',
      skill: 'Connect pollutants to atmospheric and water impacts',
      stem: 'Which pollutants are correctly matched with an environmental impact? Select all that apply.',
      choices: [
        'Sulfur dioxide from coal plants: acid rain that lowers the pH of lakes',
        'Carbon dioxide from cars: the main cause of the hole in the ozone layer',
        'Chlorofluorocarbons (CFCs) from old refrigerants: breakdown of stratospheric ozone',
        'Fertilizer runoff from farms: lower nutrient levels in nearby lakes',
        'Methane from landfills and livestock: trapping heat as a greenhouse gas'
      ],
      answer: [0, 2, 4],
      hint: 'Separate the three problems: acid rain, ozone thinning and greenhouse warming. Then check what fertilizer adds to water.',
      why: [
        'Correct: sulfur dioxide reacts with moisture in the air to form acid rain.',
        'CO₂ traps heat, but ozone thinning is caused mainly by CFCs.',
        'Correct: chlorine released from CFCs destroys ozone molecules high in the stratosphere.',
        'Fertilizer adds nutrients, which feed algae blooms; it does not lower nutrient levels.',
        'Correct: methane is a powerful greenhouse gas.'
      ],
      explain: '**SO₂** causes acid rain, **CFCs** destroy stratospheric ozone and **methane** traps heat. CO₂ is a greenhouse gas but is not the main cause of ozone loss. Fertilizer *raises* nutrient levels, which can trigger algae blooms and oxygen loss.'
    },
    {
      type: 'mc',
      skill: 'Connect pollutants to atmospheric and water impacts',
      stimulus: `**Practice regional air-quality record** (after power plants added sulfur scrubbers)

| Year | Regional SO₂ emissions (thousand tons) | Average rain pH |
|---|---:|---:|
| 1985 | 900 | 4.3 |
| 1995 | 700 | 4.5 |
| 2005 | 450 | 4.7 |
| 2020 | 150 | 5.1 |

Rain with no pollution is naturally slightly acidic, about pH 5.6. On the pH scale, lower numbers are more acidic.`,
      stem: 'Which conclusion is best supported by the data?',
      choices: [
        'Rain became more acidic over time, because the pH numbers went up.',
        'As SO₂ emissions fell, rain became less acidic, though it was still more acidic than unpolluted rain in 2020.',
        'The data prove that carbon dioxide is the main cause of acid rain in the region.',
        'By 2020, rain in the region had reached a neutral pH of 7.'
      ],
      answer: 1,
      hint: 'Remember which direction on the pH scale means less acidic, then compare 2020 with 5.6.',
      why: [
        'A higher pH means less acidic, not more.',
        'Correct: SO₂ fell from 900 to 150 thousand tons while pH rose from 4.3 to 5.1, but 5.1 is still below 5.6.',
        'The table tracks SO₂, not CO₂, so it cannot support a claim about CO₂.',
        'The highest pH in the table is 5.1, not 7.'
      ],
      explain: 'Emissions dropped and pH rose, so rain became **less acidic** as SO₂ fell. At 5.1, rain in 2020 was still more acidic than clean rain (about 5.6). The pattern fits SO₂ causing acid rain, though one region’s record alone shows an association.'
    },
    {
      type: 'mc',
      skill: 'Connect pollutants to atmospheric and water impacts',
      stimulus: 'A power plant pumps river water through its equipment to cool it, then returns the water to the river about 8 °C warmer. Biologists downstream count fewer trout and find fish crowding near the surface, gulping air.',
      stem: 'What is the most likely reason the warm discharge harms the fish?',
      choices: [
        'Warm water holds more dissolved oxygen, which poisons the fish.',
        'Heat turns river water acidic, the same way acid rain does.',
        'Warm water holds less dissolved oxygen, so fish have trouble getting enough to breathe.',
        'Warm water thins the ozone layer, exposing fish to more ultraviolet light.'
      ],
      answer: 2,
      hint: 'Think about the clue that fish are gulping at the surface. What gas do they need from the water?',
      why: [
        'Warm water holds less dissolved oxygen, not more.',
        'Heat alone does not create acid rain; acid rain comes from sulfur and nitrogen oxides.',
        'Correct: gases dissolve less well in warmer water, so this thermal pollution lowers oxygen levels.',
        'Warm river water has no effect on ozone high in the stratosphere.'
      ],
      explain: 'This is **thermal pollution**. Warmer water holds less dissolved oxygen, and fish also use oxygen faster when it is warm. Gulping at the surface is a sign of low oxygen. Cold-water fish such as trout are especially sensitive.'
    }
  ]);

  /* PART2 */
})();
