/* The course map. Every subject -> units -> lessons. Lesson bodies, quizzes and tests live in separate files
   (listed in `file`) that load only when needed. `vq` is the YouTube search used by tools/find-videos.py. */
(function () {
  'use strict';
  const GED = window.GED;

  GED.subjects = [
    {
      id: 'math', name: 'Mathematical Reasoning', short: 'Math', color: '#2563eb', iconPath: 'M3 7h8M7 3v8M14 7h7M4 15l6 6M4 21l6-6M14 16h7M14 20h7',
      blurb: 'Number sense, percents, data, algebra, graphs and geometry.',
      format: {
        time: '115 minutes', questions: 'About 46 questions',
        parts: 'Part 1: 5 questions without a calculator. Part 2: the rest, with the on-screen TI-30XS calculator.',
        types: 'Multiple choice, fill-in-the-blank, drop-down, drag-and-drop, and hot spot (click on a graph).',
        tools: 'Formula sheet, on-screen calculator (Part 2), and a symbol tool for typing answers.',
        split: 'About 45% quantitative problem solving (numbers, percents, data, geometry) and 55% algebraic problem solving.'
      },
      units: [
        { id: 'm1', title: 'Number Sense and Operations', file: 'content/math/u1-number-sense.js', lessons: [
          { id: 'm-whole-numbers', title: 'Whole Numbers, Place Value, and Rounding', min: 15, vq: 'place value rounding whole numbers math' },
          { id: 'm-word-problems', title: 'Solving Word Problems Step by Step', min: 15, vq: 'how to solve math word problems step by step GED' },
          { id: 'm-signed-numbers', title: 'Negative Numbers and Absolute Value', min: 20, vq: 'adding subtracting negative numbers khan academy' },
          { id: 'm-order-ops', title: 'Order of Operations', min: 15, vq: 'order of operations PEMDAS khan academy' },
          { id: 'm-factors', title: 'Factors, Multiples, GCF, and LCM', min: 20, vq: 'greatest common factor least common multiple' }
        ] },
        { id: 'm2', title: 'Decimals and Fractions', file: 'content/math/u2-fractions.js', lessons: [
          { id: 'm-decimals', title: 'Working with Decimals', min: 20, vq: 'decimal operations add subtract multiply divide decimals' },
          { id: 'm-fractions-basics', title: 'Fraction Basics', min: 20, vq: 'simplifying fractions equivalent fractions mixed numbers' },
          { id: 'm-fractions-ops', title: 'Adding, Subtracting, Multiplying, and Dividing Fractions', min: 25, vq: 'adding fractions unlike denominators khan academy' },
          { id: 'm-fdp', title: 'Fractions, Decimals, and Percents', min: 15, vq: 'converting fractions decimals percents' }
        ] },
        { id: 'm3', title: 'Ratios, Proportions, and Percents', file: 'content/math/u3-ratios.js', lessons: [
          { id: 'm-ratios', title: 'Ratios and Unit Rates', min: 15, vq: 'ratios and unit rates khan academy' },
          { id: 'm-proportions', title: 'Proportions and Scale', min: 20, vq: 'solving proportions word problems' },
          { id: 'm-percents', title: 'Solving Percent Problems', min: 20, vq: 'percent word problems part whole percent' },
          { id: 'm-percent-change', title: 'Percent Change, Discounts, Tax, and Tips', min: 20, vq: 'percent increase decrease word problems' },
          { id: 'm-interest', title: 'Simple Interest', min: 15, vq: 'simple interest formula I=prt' }
        ] },
        { id: 'm4', title: 'Exponents, Roots, and Scientific Notation', file: 'content/math/u4-exponents.js', lessons: [
          { id: 'm-exponents', title: 'Exponents and Exponent Rules', min: 20, vq: 'exponent rules properties of exponents' },
          { id: 'm-roots', title: 'Square Roots and Cube Roots', min: 15, vq: 'square roots and cube roots khan academy' },
          { id: 'm-sci-notation', title: 'Scientific Notation', min: 15, vq: 'scientific notation khan academy' }
        ] },
        { id: 'm5', title: 'Data, Statistics, and Probability', file: 'content/math/u5-data.js', lessons: [
          { id: 'm-graphs', title: 'Reading Tables, Charts, and Graphs', min: 20, vq: 'reading bar graphs line graphs pie charts' },
          { id: 'm-data-displays', title: 'Box Plots, Histograms, and Frequency Tables', min: 20, vq: 'box plot quartiles histogram frequency table pictograph' },
          { id: 'm-central-tendency', title: 'Mean, Median, Mode, and Range', min: 20, vq: 'mean median mode range khan academy' },
          { id: 'm-probability', title: 'Probability', min: 20, vq: 'basic probability khan academy' },
          { id: 'm-counting', title: 'Counting, Combinations, and Permutations', min: 15, vq: 'counting principle permutations combinations' }
        ] },
        { id: 'm6', title: 'Algebra: Expressions and Equations', file: 'content/math/u6-algebra.js', lessons: [
          { id: 'm-expressions', title: 'Algebraic Expressions', min: 20, vq: 'evaluating and writing algebraic expressions' },
          { id: 'm-polynomials', title: 'Polynomials: Combine, Multiply, and FOIL', min: 25, vq: 'multiplying polynomials FOIL method' },
          { id: 'm-factoring', title: 'Factoring Expressions', min: 25, vq: 'factoring quadratics trinomials khan academy' },
          { id: 'm-linear-equations', title: 'Solving Linear Equations', min: 25, vq: 'solving multi step equations khan academy' },
          { id: 'm-equation-word', title: 'Writing Equations from Word Problems', min: 20, vq: 'writing equations from word problems algebra' },
          { id: 'm-inequalities', title: 'Inequalities', min: 20, vq: 'solving linear inequalities number line' },
          { id: 'm-quadratics', title: 'Quadratic Equations', min: 25, vq: 'solving quadratic equations quadratic formula' },
          { id: 'm-rational-expressions', title: 'Rational Expressions and Dividing Polynomials', min: 20, vq: 'simplifying rational expressions dividing polynomials undefined' }
        ] },
        { id: 'm7', title: 'Graphs and Functions', file: 'content/math/u7-graphs.js', lessons: [
          { id: 'm-coordinate-plane', title: 'The Coordinate Plane', min: 15, vq: 'coordinate plane plotting points four quadrants' },
          { id: 'm-slope', title: 'Slope', min: 20, vq: 'slope of a line rise over run khan academy' },
          { id: 'm-line-equations', title: 'Equations of Lines', min: 25, vq: 'slope intercept form y=mx+b' },
          { id: 'm-systems', title: 'Systems of Equations', min: 25, vq: 'solving systems of equations substitution elimination' },
          { id: 'm-functions', title: 'Functions', min: 25, vq: 'functions function notation khan academy' }
        ] },
        { id: 'm8', title: 'Geometry', file: 'content/math/u8-geometry.js', lessons: [
          { id: 'm-angles-shapes', title: 'Angles, Lines, Triangles, and Quadrilaterals', min: 20, vq: 'angles parallel lines transversals triangles quadrilaterals' },
          { id: 'm-perimeter-area', title: 'Perimeter and Area', min: 20, vq: 'area and perimeter rectangles triangles parallelograms' },
          { id: 'm-circles', title: 'Circles', min: 15, vq: 'circumference and area of a circle khan academy' },
          { id: 'm-pythagorean', title: 'The Pythagorean Theorem', min: 20, vq: 'pythagorean theorem khan academy' },
          { id: 'm-volume', title: 'Volume', min: 20, vq: 'volume of cylinder cone sphere prism' },
          { id: 'm-surface-area', title: 'Surface Area', min: 20, vq: 'surface area of prisms and cylinders' },
          { id: 'm-composite', title: 'Combined Shapes and Scale Drawings', min: 15, vq: 'area of composite figures' }
        ] },
        { id: 'm9', title: 'Math Test Skills', file: 'content/math/u9-test-skills.js', lessons: [
          { id: 'm-calculator', title: 'Using the TI-30XS Calculator', min: 15, vq: 'TI-30XS multiview calculator GED tutorial' },
          { id: 'm-strategies', title: 'Math Test Strategies', min: 15, vq: 'GED math test tips strategies' }
        ] }
      ]
    },
    {
      id: 'rla', name: 'Reasoning Through Language Arts', short: 'Language Arts', color: '#9333ea', iconPath: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
      blurb: 'Reading comprehension, grammar and editing, and the essay.',
      format: {
        time: '150 minutes, including a 45-minute essay and a 10-minute break',
        questions: 'About 46 questions plus 1 essay',
        parts: 'Section 1: reading and language. Section 2: the essay (Extended Response). Break. Section 3: more reading and language.',
        types: 'Multiple choice, drop-down editing, drag-and-drop, selecting an area and the essay.',
        tools: 'No calculator. Spell check is off in the essay.',
        split: 'About 75% informational texts (workplace, science, social studies, U.S. founding documents) and 25% literature.'
      },
      units: [
        { id: 'r1', title: 'Reading Comprehension Basics', file: 'content/rla/u1-reading.js', lessons: [
          { id: 'r-main-idea', title: 'Main Idea and Supporting Details', min: 20, vq: 'main idea and supporting details reading' },
          { id: 'r-summary', title: 'Summarizing and Restating', min: 15, vq: 'how to summarize a text reading comprehension' },
          { id: 'r-inference', title: 'Making Inferences and Drawing Conclusions', min: 20, vq: 'making inferences reading comprehension' },
          { id: 'r-vocab', title: 'Word Meaning from Context', min: 15, vq: 'context clues vocabulary' },
          { id: 'r-sequence-cause', title: 'Sequence, Cause and Effect, Compare and Contrast', min: 20, vq: 'text structure cause and effect compare contrast' }
        ] },
        { id: 'r2', title: 'Analyzing Informational Texts and Arguments', file: 'content/rla/u2-informational.js', lessons: [
          { id: 'r-purpose-pov', title: "Author's Purpose and Point of View", min: 20, vq: 'authors purpose and point of view' },
          { id: 'r-structure', title: 'How Texts Are Organized', min: 15, vq: 'informational text structures' },
          { id: 'r-arguments', title: 'Claims, Reasons, and Evidence', min: 20, vq: 'claims evidence reasoning argument' },
          { id: 'r-evaluate-args', title: 'Evaluating Arguments: Fact, Opinion, and Faulty Reasoning', min: 25, vq: 'logical fallacies explained' },
          { id: 'r-compare-texts', title: 'Comparing Two Texts', min: 20, vq: 'comparing two texts paired passages' },
          { id: 'r-text-graphics', title: 'Combining Text with Charts, Tables, and Diagrams', min: 20, vq: 'integrating information text graphics charts reading comprehension' },
          { id: 'r-founding-docs', title: 'Reading U.S. Founding Documents', min: 20, vq: 'Declaration of Independence explained' }
        ] },
        { id: 'r3', title: 'Reading Literature', file: 'content/rla/u3-literature.js', lessons: [
          { id: 'r-plot', title: 'Plot, Setting, and Conflict', min: 15, vq: 'elements of plot story structure' },
          { id: 'r-character', title: 'Characters and Their Motives', min: 15, vq: 'character traits motivation literature' },
          { id: 'r-theme', title: 'Theme', min: 15, vq: 'how to find the theme of a story' },
          { id: 'r-figurative', title: 'Figurative Language', min: 20, vq: 'figurative language simile metaphor personification' },
          { id: 'r-tone-style', title: 'Tone, Mood, and Narrator', min: 15, vq: 'tone and mood in literature' }
        ] },
        { id: 'r4', title: 'Grammar and Language Editing', file: 'content/rla/u4-language.js', lessons: [
          { id: 'r-sentences', title: 'Complete Sentences: Fragments, Run-ons, and Comma Splices', min: 20, vq: 'fragments run-ons comma splices' },
          { id: 'r-subject-verb', title: 'Subject-Verb Agreement', min: 15, vq: 'subject verb agreement' },
          { id: 'r-pronouns', title: 'Pronouns', min: 15, vq: 'pronoun antecedent agreement' },
          { id: 'r-verbs', title: 'Verb Tenses and Forms', min: 15, vq: 'verb tense consistency' },
          { id: 'r-modifiers', title: 'Modifiers and Parallel Structure', min: 20, vq: 'misplaced modifiers parallel structure' },
          { id: 'r-transitions', title: 'Transitions and Combining Sentences', min: 15, vq: 'transition words combining sentences' },
          { id: 'r-usage', title: 'Commonly Confused Words', min: 15, vq: 'commonly confused words their there they\'re' },
          { id: 'r-punctuation', title: 'Commas, Apostrophes, and Capitalization', min: 25, vq: 'comma rules apostrophes' },
          { id: 'r-editing-style', title: 'Paragraph Organization, Style, and Mixed Editing', min: 20, vq: 'paragraph organization conciseness tone revising editing GED' }
        ] },
        { id: 'r5', title: 'The Essay (Extended Response)', file: 'content/rla/u5-essay.js', lessons: [
          { id: 'r-essay-prompt', title: 'Understanding the Essay Task', min: 15, vq: 'GED extended response essay explained' },
          { id: 'r-essay-analyze', title: 'Analyzing the Two Arguments', min: 20, vq: 'GED essay how to analyze arguments' },
          { id: 'r-essay-plan', title: 'Planning Your Essay', min: 15, vq: 'GED essay outline template' },
          { id: 'r-essay-write', title: 'Writing Your Essay', min: 25, vq: 'how to write GED RLA essay' },
          { id: 'r-essay-revise', title: 'Revising and Editing', min: 15, vq: 'proofreading tips essay' }
        ] }
      ]
    },
    {
      id: 'science', name: 'Science', short: 'Science', color: '#16a34a', iconPath: 'M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
      blurb: 'Life science, physical science, earth and space, and science reasoning.',
      format: {
        time: '90 minutes', questions: 'About 34 to 40 questions',
        parts: 'One section. Some questions share a passage, chart or diagram.',
        types: 'Multiple choice, fill-in-the-blank, drop-down, drag-and-drop, and hot spot.',
        tools: 'On-screen calculator and a symbol tool.',
        split: 'About 40% life science, 40% physical science, 20% earth and space science. Most questions test reading graphs, data and experiments.'
      },
      units: [
        { id: 's1', title: 'Science Practices', file: 'content/science/u1-practices.js', lessons: [
          { id: 's-method', title: 'The Scientific Method and Experiments', min: 20, vq: 'scientific method independent dependent variables' },
          { id: 's-graphs', title: 'Reading Science Graphs, Tables, and Diagrams', min: 20, vq: 'interpreting graphs in science' },
          { id: 's-stats', title: 'Using Data and Statistics in Science', min: 15, vq: 'mean median mode range science data' },
          { id: 's-reasoning', title: 'Evaluating Evidence and Conclusions', min: 15, vq: 'claim evidence reasoning science' },
          { id: 's-formulas', title: 'Using Science Formulas', min: 15, vq: 'speed density formula science' }
        ] },
        { id: 's2', title: 'Life Science', file: 'content/science/u2-life.js', lessons: [
          { id: 's-cells', title: 'Cells: Structure and Function', min: 20, vq: 'cell organelles structure function' },
          { id: 's-cell-processes', title: 'Photosynthesis, Respiration, and Cell Division', min: 20, vq: 'photosynthesis and cellular respiration' },
          { id: 's-body', title: 'Human Body Systems', min: 25, vq: 'human body systems overview' },
          { id: 's-health', title: 'Health, Nutrition, and Disease', min: 15, vq: 'how the immune system works' },
          { id: 's-heredity', title: 'Heredity and Punnett Squares', min: 20, vq: 'punnett squares genetics' },
          { id: 's-dna', title: 'DNA and Modern Genetics', min: 15, vq: 'DNA genes chromosomes explained' },
          { id: 's-evolution', title: 'Evolution and Natural Selection', min: 15, vq: 'natural selection evolution' },
          { id: 's-ecosystems', title: 'Ecosystems and Energy Flow', min: 20, vq: 'food chains food webs energy pyramid' }
        ] },
        { id: 's3', title: 'Physical Science', file: 'content/science/u3-physical.js', lessons: [
          { id: 's-atoms', title: 'Atoms, Elements, and the Periodic Table', min: 20, vq: 'atoms and the periodic table explained' },
          { id: 's-matter', title: 'States and Properties of Matter', min: 15, vq: 'states of matter physical chemical changes' },
          { id: 's-reactions', title: 'Chemical Reactions and Equations', min: 20, vq: 'balancing chemical equations' },
          { id: 's-solutions', title: 'Solutions, Acids, and Bases', min: 15, vq: 'acids bases pH scale' },
          { id: 's-energy', title: 'Energy and Heat', min: 20, vq: 'kinetic potential energy conservation of energy' },
          { id: 's-waves', title: 'Waves, Sound, and Light', min: 15, vq: 'waves wavelength frequency amplitude' },
          { id: 's-motion', title: 'Motion and Forces', min: 25, vq: 'newtons three laws of motion' },
          { id: 's-work', title: 'Work, Power, and Simple Machines', min: 15, vq: 'work power simple machines' },
          { id: 's-electricity', title: 'Electricity and Magnetism', min: 15, vq: 'electric circuits explained' }
        ] },
        { id: 's4', title: 'Earth and Space Science', file: 'content/science/u4-earth.js', lessons: [
          { id: 's-earth', title: "Earth's Structure and Plate Tectonics", min: 20, vq: 'plate tectonics layers of the earth' },
          { id: 's-resources', title: 'Natural Resources', min: 15, vq: 'renewable and nonrenewable resources' },
          { id: 's-weather', title: 'Weather, Climate, and Cycles', min: 20, vq: 'weather vs climate water cycle' },
          { id: 's-hazards', title: 'Natural Hazards', min: 15, vq: 'earthquakes volcanoes hurricanes natural hazards' },
          { id: 's-solar', title: 'Earth and the Solar System', min: 20, vq: 'seasons tides moon phases explained' },
          { id: 's-universe', title: 'Stars and the Universe', min: 15, vq: 'life cycle of stars big bang' }
        ] }
      ]
    },
    {
      id: 'social', name: 'Social Studies', short: 'Social Studies', color: '#c2410c', iconPath: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
      blurb: 'Civics and government, U.S. history, economics, and geography.',
      format: {
        time: '70 minutes', questions: 'About 35 to 40 questions',
        parts: 'One section. Many questions use a passage, map, chart, political cartoon or historical document.',
        types: 'Multiple choice, fill-in-the-blank, drop-down, drag-and-drop, and hot spot.',
        tools: 'On-screen calculator.',
        split: 'About 50% civics and government, 20% U.S. history, 15% economics, 15% geography and the world.'
      },
      units: [
        { id: 'ss1', title: 'Social Studies Skills', file: 'content/social/u1-skills.js', lessons: [
          { id: 'ss-sources', title: 'Primary and Secondary Sources', min: 15, vq: 'primary vs secondary sources' },
          { id: 'ss-pov', title: 'Point of View, Bias, and Propaganda', min: 15, vq: 'bias and propaganda techniques' },
          { id: 'ss-fact-opinion', title: 'Fact, Opinion, and Evidence', min: 15, vq: 'fact vs opinion' },
          { id: 'ss-maps', title: 'Reading Maps', min: 15, vq: 'how to read a map map skills' },
          { id: 'ss-data', title: 'Charts, Graphs, and Political Cartoons', min: 20, vq: 'how to analyze political cartoons' },
          { id: 'ss-cause', title: 'Cause, Effect, and Sequence in History', min: 15, vq: 'cause and effect in history' }
        ] },
        { id: 'ss2', title: 'Civics and Government', file: 'content/social/u2-civics.js', lessons: [
          { id: 'ss-foundations', title: 'Foundations of American Democracy', min: 20, vq: 'enlightenment ideas american government' },
          { id: 'ss-constitution', title: 'The Constitution and Its Principles', min: 25, vq: 'principles of the constitution separation of powers checks and balances' },
          { id: 'ss-rights', title: 'The Bill of Rights and Later Amendments', min: 20, vq: 'bill of rights explained' },
          { id: 'ss-branches', title: 'The Three Branches of Government', min: 25, vq: 'three branches of government' },
          { id: 'ss-federalism', title: 'Federalism: National, State, and Local', min: 15, vq: 'federalism explained' },
          { id: 'ss-elections', title: 'Elections, Parties, and the Electoral College', min: 20, vq: 'electoral college explained' },
          { id: 'ss-citizenship', title: 'Citizens: Rights and Responsibilities', min: 15, vq: 'rights and responsibilities of citizens' },
          { id: 'ss-cases', title: 'Landmark Supreme Court Cases', min: 20, vq: 'landmark supreme court cases' }
        ] },
        { id: 'ss3', title: 'U.S. History', file: 'content/social/u3-history.js', lessons: [
          { id: 'ss-colonial', title: 'Colonial America', min: 15, vq: 'thirteen colonies history' },
          { id: 'ss-revolution', title: 'The American Revolution', min: 20, vq: 'causes of the american revolution' },
          { id: 'ss-expansion', title: 'The Early Republic and Westward Expansion', min: 20, vq: 'westward expansion manifest destiny' },
          { id: 'ss-civil-war', title: 'The Civil War and Reconstruction', min: 25, vq: 'civil war and reconstruction summary' },
          { id: 'ss-industrial', title: 'Industrialization, Immigration, and the Progressive Era', min: 20, vq: 'gilded age progressive era' },
          { id: 'ss-imperialism', title: 'U.S. Imperialism and the Spanish-American War', min: 15, vq: 'US imperialism Spanish American War 1898' },
          { id: 'ss-world-wars', title: 'World War I, the Great Depression, and World War II', min: 25, vq: 'great depression and world war 2 summary' },
          { id: 'ss-cold-war', title: 'The Cold War', min: 20, vq: 'cold war summary' },
          { id: 'ss-civil-rights', title: 'The Civil Rights Movement', min: 20, vq: 'civil rights movement summary' },
          { id: 'ss-modern', title: 'Modern America', min: 15, vq: 'united states history since 1980' }
        ] },
        { id: 'ss4', title: 'Economics', file: 'content/social/u4-economics.js', lessons: [
          { id: 'ss-econ-basics', title: 'Scarcity, Choices, and Supply and Demand', min: 20, vq: 'supply and demand explained' },
          { id: 'ss-markets', title: 'Economic Systems and Markets', min: 15, vq: 'economic systems market command mixed' },
          { id: 'ss-gov-econ', title: 'Government and the Economy', min: 20, vq: 'fiscal policy vs monetary policy federal reserve' },
          { id: 'ss-personal-finance', title: 'Work, Credit, and Consumer Economics', min: 15, vq: 'how credit and interest work' },
          { id: 'ss-trade', title: 'Trade and the Global Economy', min: 15, vq: 'international trade tariffs explained' }
        ] },
        { id: 'ss5', title: 'Geography and the World', file: 'content/social/u5-geography.js', lessons: [
          { id: 'ss-geo', title: 'Geography Basics: Places and Regions', min: 15, vq: 'five themes of geography' },
          { id: 'ss-environment', title: 'Humans and the Environment', min: 15, vq: 'human environment interaction' },
          { id: 'ss-population', title: 'Population and Migration', min: 15, vq: 'push and pull factors migration' },
          { id: 'ss-civilizations', title: 'Early Civilizations through the Reformation', min: 20, vq: 'early river valley civilizations' },
          { id: 'ss-world-modern', title: 'Exploration, Revolutions, and Modern World History', min: 20, vq: 'age of exploration revolutions industrial revolution world history' }
        ] }
      ]
    }
  ];

  // One generated test per subject. The original Math form remains addressable by ID.
  GED.testList = [
    ['math','Mathematical Reasoning',115,46],
    ['rla','Reasoning Through Language Arts',150,46],
    ['science','Science',90,36],
    ['social','Social Studies',70,36]
  ].map(([subject,title,minutes,count]) => ({
    id: subject, subject, title, minutes, count, available: true, file: 'content/tests/' + subject + '.js'
  }));
  GED.testArchive = GED.testList.concat({id:'math-1',subject:'math',file:'content/tests/math-1.js'});

  // ---- lookups ----
  GED.subject = function (id) { return GED.subjects.find(function (s) { return s.id === id; }); };
  GED.findLessonMeta = function (id) {
    for (const s of GED.subjects) for (const u of s.units) {
      const i = u.lessons.findIndex(function (l) { return l.id === id; });
      if (i >= 0) return { subject: s, unit: u, lesson: u.lessons[i], index: i };
    }
    return null;
  };
  GED.allLessons = function (subjectId) {
    const out = [];
    GED.subjects.forEach(function (s) {
      if (subjectId && s.id !== subjectId) return;
      s.units.forEach(function (u) { u.lessons.forEach(function (l) { out.push({ subject: s, unit: u, lesson: l }); }); });
    });
    return out;
  };
  // Published units register through index.html so availability is known on the first page.
  // Keep direct links working for newly added content before it is listed in the index.
  GED.loadUnit = function (unit) {
    if (unit.lessons.every(l => GED.lessons[l.id])) return Promise.resolve(true);
    return GED.loadScript(unit.file);
  };
  GED.loadLesson = function (id) {
    const m = GED.findLessonMeta(id);
    if (!m) return Promise.resolve(null);
    if (GED.lessons[id]) return Promise.resolve(GED.lessons[id]);
    return GED.loadUnit(m.unit).then(function () { return GED.lessons[id] || null; });
  };
})();
