/* Social Studies Unit 5: Geography and the World */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ======================================================================
     SHARED FIGURES, TABLES, AND PASSAGES FOR UNIT 5
     ====================================================================== */

  // Lesson 1: ss-geo
  const geoGridSvg = (function () {
    const W = 500, H = 260, Lx = 64, Rx = 20, Ty = 28, By = 32;
    const pw = W - Lx - Rx, ph = H - Ty - By;
    const X = function (lon) { return Lx + (lon + 120) / 240 * pw; };
    const Y = function (lat) { return Ty + (75 - lat) / 150 * ph; };
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    // Climate bands (latitude)
    s += '<rect x="' + Lx + '" y="' + Y(75) + '" width="' + pw + '" height="' + (Y(60) - Y(75)) + '" fill="#e0f2fe"/>';
    s += '<rect x="' + Lx + '" y="' + Y(60) + '" width="' + pw + '" height="' + (Y(23.5) - Y(60)) + '" fill="#ecfdf5"/>';
    s += '<rect x="' + Lx + '" y="' + Y(23.5) + '" width="' + pw + '" height="' + (Y(-23.5) - Y(23.5)) + '" fill="#fef3c7"/>';
    s += '<rect x="' + Lx + '" y="' + Y(-23.5) + '" width="' + pw + '" height="' + (Y(-60) - Y(-23.5)) + '" fill="#ecfdf5"/>';
    s += '<rect x="' + Lx + '" y="' + Y(-60) + '" width="' + pw + '" height="' + (Y(-75) - Y(-60)) + '" fill="#e0f2fe"/>';
    // Grid lines
    [-120, -60, 0, 60, 120].forEach(function (lon) {
      const col = lon === 0 ? '#1f2937' : '#cbd5e1';
      s += F.line(X(lon), Ty, X(lon), H - By, col, lon === 0 ? 2 : 1, lon === 0 ? '6 4' : '');
      const lbl = lon === 0 ? '0°' : (lon < 0 ? Math.abs(lon) + '°W' : lon + '°E');
      s += F.text(X(lon), H - 12, lbl, { size: 11, anchor: 'middle', weight: lon === 0 ? 700 : 400, color: '#475569' });
    });
    [60, 30, 0, -30, -60].forEach(function (lat) {
      const col = lat === 0 ? '#b91c1c' : '#cbd5e1';
      s += F.line(Lx, Y(lat), W - Rx, Y(lat), col, lat === 0 ? 2.2 : 1);
      const lbl = lat === 0 ? '0°' : (lat > 0 ? lat + '°N' : Math.abs(lat) + '°S');
      s += F.text(Lx - 6, Y(lat) + 4, lbl, { size: 11, anchor: 'end', weight: lat === 0 ? 700 : 400, color: lat === 0 ? '#b91c1c' : '#475569' });
    });
    s += '<rect x="' + Lx + '" y="' + Ty + '" width="' + pw + '" height="' + ph + '" fill="none" stroke="#1f2937" stroke-width="1.5"/>';
    s += F.text(W / 2, 17, 'Practice Map Grid: Latitude, Longitude, and Climate Zones', { size: 13, weight: 700, anchor: 'middle' });
    s += F.text(X(0) + 6, Ty + 14, 'Prime Meridian (0° long)', { size: 10.5, weight: 700, color: '#1f2937', halo: true });
    s += F.text(X(-90), Y(0) - 6, 'Equator (0° lat)', { size: 10.5, weight: 700, color: '#b91c1c', anchor: 'middle', halo: true });
    s += F.text(X(88), Y(67.5) + 4, 'Polar zone', { size: 10, weight: 700, color: '#0369a1', anchor: 'middle' });
    s += F.text(X(88), Y(42) + 4, 'Temperate zone', { size: 10, weight: 700, color: '#15803d', anchor: 'middle' });
    s += F.text(X(0), Y(-12) + 4, 'Tropical zone (low latitudes)', { size: 10.5, weight: 700, color: '#b45309', anchor: 'middle' });
    // Sample places: Port A (10N, 60W), Town B (55N, 60W), Port C (10N, 60E)
    const pts = [
      { lon: -60, lat: 10, lbl: 'Port A (10°N, 60°W)', col: '#2563eb', dx: 8, dy: -8, anchor: 'start' },
      { lon: -60, lat: 55, lbl: 'Town B (55°N, 60°W)', col: '#7c3aed', dx: 8, dy: 4, anchor: 'start' },
      { lon: 60, lat: 10, lbl: 'Port C (10°N, 60°E)', col: '#ea580c', dx: -8, dy: -8, anchor: 'end' }
    ];
    pts.forEach(function (p) {
      s += '<circle cx="' + X(p.lon).toFixed(1) + '" cy="' + Y(p.lat).toFixed(1) + '" r="5" fill="' + p.col + '" stroke="#fff" stroke-width="1.5"/>';
      s += F.text(X(p.lon) + p.dx, Y(p.lat) + p.dy, p.lbl, { size: 11, weight: 700, color: p.col, anchor: p.anchor, halo: true });
    });
    return F.fig(F.svg(W, H, 'Latitude and longitude grid showing the Equator at 0 degrees latitude, Prime Meridian at 0 degrees longitude, Tropical, Temperate, and Polar zones, with Port A at 10N 60W, Town B at 55N 60W, and Port C at 10N 60E.', s), 'Practice diagram (invented locations): Latitude runs east-west to measure distance north or south of the Equator (driving climate). Longitude runs north-south to measure distance east or west of the Prime Meridian (driving time zones).');
  })();

  const geoTownTable = `**Practice regional record (invented): Port Verdan vs. Highridge Basin**

| Place | Elevation | Surrounding terrain | Main transport route | Primary natural hazard |
|---|---:|---|---|---|
| Port Verdan | 4 m (13 ft) | Flat coastal river delta | Deepwater harbor and barge river | Coastal storm flooding |
| Highridge Basin | 2,150 m (7,050 ft) | Steep mountain ridges on three sides | Two-lane mountain highway pass | Winter rockslides and snow closures |`;

  // Lesson 2: ss-environment
  const envEnergyPie = F.fig(F.pieChart({
    title: 'Practice Data (Invented): Silver Valley Power Grid (2025)',
    slices: [
      { label: 'Natural gas (nonrenewable)', pct: 42 },
      { label: 'Hydroelectric (renewable)', pct: 20 },
      { label: 'Coal (nonrenewable)', pct: 18 },
      { label: 'Wind (renewable)', pct: 12 },
      { label: 'Solar (renewable)', pct: 8 }
    ]
  }), 'Practice data (invented): share of regional electricity generation by source. Nonrenewable fossil fuels total 60% (42% natural gas + 18% coal); renewables total 40% (20% hydro + 12% wind + 8% solar).');

  const envIceChart = F.fig(F.lineChart({
    title: 'Practice Regional Record: North Sound Summer Sea Ice',
    labels: ['1995', '2000', '2005', '2010', '2015', '2020', '2025'],
    values: [6.8, 6.4, 5.9, 5.1, 5.3, 4.4, 3.8],
    ymin: 0, ymax: 8, ystep: 1,
    ylabel: 'Million sq km', xlabel: 'Year',
    colorTrend: true, steepest: 4,
    notes: [
      { i: 3, text: '+0.2 uptick', dy: -12, color: '#15803d' },
      { i: 4, text: 'steepest (-0.9)', dx: 6, dy: -12, anchor: 'start', color: '#ea580c' }
    ]
  }), 'Practice data (invented): late-summer ice cover in million sq km from 1995 (6.8) to 2025 (3.8). Green marks the slight 2010 to 2015 uptick; orange marks declines, steepest from 2015 to 2020.');

  const envRiverBrief = `**Practice regional brief (invented): Silver River Basin Compact**

The Silver River rises in highland **Country A**, flows 400 miles south through arid plains in **Country B**, and empties into the sea. Country A plans to build a large hydroelectric dam and divert 30% of spring runoff into new highland orchards. Country B's valley farmers depend on that spring floodwater to water grain crops and carry fertile silt downstream. After two years of drought, diplomats from both nations opened treaty talks to set minimum seasonal flow levels.`;

  // Lesson 3: ss-population
  const popMigrationBars = F.fig(F.compareBars({
    title: 'Practice Data (Invented): Displaced People by Region (Millions)',
    max: 14, labelWidth: 165, width: 480,
    rows: [
      { label: 'Region J: Displaced inside country', value: 8.4, color: '#2563eb', text: '8.4M (IDPs)' },
      { label: 'Region J: Crossed national border', value: 3.6, color: '#ea580c', text: '3.6M (Refugees)' },
      { label: 'Region K: Displaced inside country', value: 4.2, color: '#2563eb', text: '4.2M (IDPs)' },
      { label: 'Region K: Crossed national border', value: 6.1, color: '#ea580c', text: '6.1M (Refugees)' }
    ]
  }), 'Practice data (invented): in Region J, 8.4 million people remain displaced inside their own country (IDPs) while 3.6 million crossed a border (refugees). In Region K, 4.2 million are IDPs and 6.1 million are refugees.');

  const popPyramidSvg = (function () {
    const W = 500, H = 230;
    const bands = ['0–14', '15–29', '30–44', '45–59', '60+'];
    const xM = [17, 13, 10, 6, 4], xF = [17, 13, 10, 6, 4];
    const yM = [7, 9, 11, 12, 11], yF = [7, 9, 11, 12, 11];
    const cx1 = 126, cx2 = 382, scale = 4.2, bh = 22, gap = 26, y0 = 166;
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += F.text(cx1, 20, 'Country X (Rapid Growth)', { size: 13, weight: 700, anchor: 'middle' });
    s += F.text(cx2, 20, 'Country Y (Aging Population)', { size: 13, weight: 700, anchor: 'middle' });
    s += F.text(254, 42, 'Age', { size: 11, weight: 700, anchor: 'middle', color: '#475569' });
    bands.forEach(function (b, i) {
      const y = y0 - i * gap;
      const wxM = xM[i] * scale, wxF = xF[i] * scale;
      const wyM = yM[i] * scale, wyF = yF[i] * scale;
      s += '<rect x="' + (cx1 - wxM).toFixed(1) + '" y="' + y + '" width="' + wxM.toFixed(1) + '" height="' + bh + '" fill="#2563eb" fill-opacity=".82"/>';
      s += '<rect x="' + cx1 + '" y="' + y + '" width="' + wxF.toFixed(1) + '" height="' + bh + '" fill="#ea580c" fill-opacity=".82"/>';
      s += '<rect x="' + (cx2 - wyM).toFixed(1) + '" y="' + y + '" width="' + wyM.toFixed(1) + '" height="' + bh + '" fill="#2563eb" fill-opacity=".82"/>';
      s += '<rect x="' + cx2 + '" y="' + y + '" width="' + wyF.toFixed(1) + '" height="' + bh + '" fill="#ea580c" fill-opacity=".82"/>';
      s += F.text(254, y + 15, b, { size: 11, weight: 700, anchor: 'middle', color: '#1f2937' });
    });
    s += F.line(cx1, 56, cx1, y0 + bh + 4, '#1f2937', 1.4);
    s += F.line(cx2, 56, cx2, y0 + bh + 4, '#1f2937', 1.4);
    s += F.text(cx1 - 24, y0 + bh + 20, 'Male', { size: 11, weight: 700, anchor: 'end', color: '#2563eb' });
    s += F.text(cx1 + 24, y0 + bh + 20, 'Female', { size: 11, weight: 700, anchor: 'start', color: '#ea580c' });
    s += F.text(cx2 - 24, y0 + bh + 20, 'Male', { size: 11, weight: 700, anchor: 'end', color: '#2563eb' });
    s += F.text(cx2 + 24, y0 + bh + 20, 'Female', { size: 11, weight: 700, anchor: 'start', color: '#ea580c' });
    return F.fig(F.svg(W, H, 'Side-by-side population pyramids for Country X and Country Y across five age groups from 0 to 14 up to 60 plus.', s), 'Practice data (invented): Country X has a wide base (34% age 0–14, only 8% age 60+), showing rapid growth. Country Y has a narrow base (14% age 0–14, 46% age 45+), showing an aging population.');
  })();

  // Lesson 4: ss-civilizations
  const civTimelineSvg = (function () {
    const W = 540, H = 152, Lx = 30, Rx = 510, base = 78;
    const X = function (yr) { return Lx + (yr - 1050) / 950 * (Rx - Lx); };
    const pts = [
      { yr: 1095, top: true, dt: '1095–1291', lb: 'Crusades expand trade', col: '#2563eb' },
      { yr: 1440, top: false, dt: 'c. 1440', lb: 'Printing press', col: '#7c3aed' },
      { yr: 1492, top: true, dt: '1492–1600s', lb: 'Age of Exploration', col: '#15803d' },
      { yr: 1776, top: false, dt: '1776 & 1789', lb: 'Political revolutions', col: '#ea580c' },
      { yr: 1945, top: true, dt: '1945–1991', lb: 'UN & Cold War', col: '#b91c1c' }
    ];
    let s = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += F.text(W / 2, 16, 'Major European and Global Turning Points (1050–2000 C.E.)', { size: 12.5, weight: 700, anchor: 'middle' });
    s += F.line(Lx, base, Rx, base, '#1f2937', 2);
    [1100, 1300, 1500, 1700, 1900].forEach(function (t) {
      s += F.line(X(t), base - 4, X(t), base + 4, '#64748b', 1.2);
    });
    pts.forEach(function (p) {
      const x = X(p.yr), yEnd = p.top ? base - 22 : base + 22;
      s += F.line(x, base, x, yEnd, p.col, 1.8);
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + base + '" r="5" fill="' + p.col + '" stroke="#fff" stroke-width="1.5"/>';
      s += F.text(x, p.top ? yEnd - 16 : yEnd + 13, p.dt, { size: 10.5, weight: 700, anchor: 'middle', color: p.col });
      s += F.text(x, p.top ? yEnd - 4 : yEnd + 26, p.lb, { size: 10.5, anchor: 'middle', color: '#1f2937' });
    });
    return F.fig(F.svg(W, H, 'Timeline from 1095 to 1991 showing Crusades 1095 to 1291, Printing press around 1440, Age of Exploration 1492 to 1600s, Political revolutions 1776 and 1789, and UN and Cold War 1945 to 1991.', s), 'Key global transitions from the Crusades through 20th-century institutions.');
  })();

  const civEstatesTable = `**Historical summary: France's Three Estates (1789 Estimates)**

| Estate | Who belonged | Approximate share of population | Taxes and privileges |
|---|---|---:|---|
| **First Estate** | Catholic clergy | ~0.5% | Owned ~10% of land; largely exempt from direct royal taxes |
| **Second Estate** | Nobility | ~1.5% | Owned ~25% of land; held top government/military posts; exempt from most direct taxes |
| **Third Estate** | Peasants, city workers, merchants, lawyers | ~98% | Paid nearly all direct royal taxes, church tithes, and feudal dues |`;

  const civEstatesBars = F.fig(F.compareBars({
    title: 'France in 1789: Share of Population by Estate',
    max: 115, labelWidth: 155, width: 480,
    rows: [
      { label: '1st & 2nd Estates', value: 2, color: '#7c3aed', text: '~2%' },
      { label: '3rd Estate (Commoners)', value: 98, color: '#ea580c', text: '~98%' }
    ]
  }), 'In pre-revolution France (1789 estimates), the First and Second Estates together made up about 2% of the population, while the Third Estate made up about 98%.');

  /* ======================================================================
     LESSON 1: ss-geo — Geography Basics: Places and Regions (15m)
     ====================================================================== */
  const sGeoCoords = 'Use latitude and longitude coordinates';
  const sGeoLandforms = 'Analyze how landforms shape settlement';
  const sGeoRegions = 'Classify regions and culture hearths';
  const sGeoMaps = 'Select and interpret map types';

  L({
    id: 'ss-geo',
    guided: true,
    objectives: [
      'Locate places using latitude and longitude and connect latitude to climate zones',
      'Analyze how landforms and waterways influence settlement, trade, and natural hazards',
      'Distinguish formal, functional, and perceptual regions and identify culture hearths',
      'Choose the best map type for a specific geographic or civic question'
    ],
    examples: {
      [sGeoCoords]: 'Latitude, longitude, and climate zones',
      [sGeoLandforms]: 'How landforms and waterways shape life',
      [sGeoRegions]: 'Regions and culture hearths',
      [sGeoMaps]: 'Choosing the right map for the question'
    },
    body: `
      **Quick check** · A weather buoy sits at **15° N, 75° W**. Is it in the Northern or Southern Hemisphere, and the Eastern or Western Hemisphere?

      :::solution Check your answer
      **Northern and Western Hemispheres.** **N** (north of the 0° Equator) places it in the Northern Hemisphere, and **W** (west of the 0° Prime Meridian) places it in the Western Hemisphere.
      :::

      Suppose you are comparing two towns for a new job: **Oakridge** sits at **35° N** where a deep river meets the coast, while **Cedar Flats** sits at **62° N** inside a high mountain basin. Without stepping foot in either town, what can geography already tell you about winter temperatures, shipping access, and clock time?

      :::solution Check your prediction
      Because **62° N** is much farther from the Equator than **35° N**, Cedar Flats will have much colder, darker winters. Oakridge's coastal river gives it cheaper freight transport than a mountain basin—while neither latitude tells you the time zone without knowing longitude. You will test that full reasoning at the end of the lesson.
      :::

      If you watch the video, listen for the difference between lines that measure distance from the Equator and lines that measure distance from the Prime Meridian.

      {{video}}

      ## Latitude, longitude, and climate zones

      **Latitude** measures distance north or south of the **Equator** (0° latitude), which divides Earth into the Northern and Southern Hemispheres. **Longitude** measures distance east or west of the **Prime Meridian** (0° longitude), which divides Earth into the Eastern and Western Hemispheres.

      Why keep those two grids separate? Latitude controls **climate** because sunlight strikes the tropics near 0° almost straight on all year, hits temperate mid-latitudes (roughly 23.5° to 66.5°) at changing seasonal angles, and grazes polar high latitudes at a sharp slant. Longitude controls **time zones** because Earth turns 360° every 24 hours—so every 15° of longitude shifts local sun time by about one hour.

      ${geoGridSvg}

      > [!warn] Common trap: flipping latitude and longitude
      > Latitude lines run *flat* east-to-west like ladder rungs, yet they measure distance **north or south**. Longitude lines run *long* pole-to-pole, yet they measure distance **east or west**. Two cities at the same longitude share roughly the same clock time, not the same climate.

      {{check:0}}

      ## How landforms and waterways shape life

      **Topography** is the natural shape of the land—its mountains, plains, valleys, plateaus, and coastlines. Looking at topography explains why cities cluster in certain spots and why some places face higher trade costs or natural hazards.

      Why have major trade cities grown near navigable rivers, sheltered harbors, and flat plains rather than steep peaks? Moving heavy cargo by barge or ship costs far less than hauling it over mountain passes, and river floodplains deposit fertile soil. At the same time, low coastal deltas face flood and storm-surge risk, while mountain valleys limit road networks and can trap winter cold.

      ${geoTownTable}

      {{check:1}}

      ## Regions and culture hearths

      Geographers group places into **regions**—areas linked by at least one shared feature—to spot patterns across maps. They also trace **culture hearths**, the early centers such as Mesopotamia or the Nile Valley where farming, writing, and laws began and spread outward.

      Why distinguish three types of regions? Each type answers a different practical question:

      - **Formal region:** defined by official borders or measurable traits, such as a state, a country, or the Sahara desert climate belt.
      - **Functional region:** organized around a central hub and the connections radiating from it, such as a city bus network, airport hub, or local TV market.
      - **Perceptual (vernacular) region:** shaped by shared identity or popular ideas with fuzzy borders, such as "the Midwest" or "the Sunbelt."

      {{check:2}}

      ## Choosing the right map for the question

      A **thematic map** highlights one specific topic—such as elevation, climate, population, or time zones—rather than trying to show everything at once. Picking the right map first keeps you from reading the wrong kind of line or color key.

      Why match the map to the question? A **topographic map** uses closely spaced contour lines to show steep slopes and elevation; a **climate map** shows average temperature and rainfall bands; a **political map** shows borders and capitals; and a **time-zone map** tracks clock offsets along longitude.

      ### Where did this go off track?

      {{check:3}}

      ## Back to Oakridge and Cedar Flats

      Return to the opening decision comparing **Oakridge (35° N, coastal river mouth)** and **Cedar Flats (62° N, mountain basin)** and put all four geography tools together.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sGeoCoords, contextInLesson: true, stimulus: geoGridSvg,
        hint: 'Compare which two places share a latitude number and which two share a longitude number.',
        stem: 'On the practice map grid, which two places are in the **same climate zone** because of their latitude, and which two share roughly the **same time zone** because of their longitude?',
        choices: [
          'Port A and Town B share a climate zone; Port A and Port C share a time zone.',
          'Port A and Port C share a climate zone; Port A and Town B share a time zone.',
          'Town B and Port C share both a climate zone and a time zone.',
          'All three places share one time zone because all lie north of the Equator.'
        ],
        answer: 1,
        coach: [
          'Check the degrees: Port A and Town B are both at 60° W (longitude), not the same latitude.',
          null,
          'Town B is at 55° N, 60° W while Port C is at 10° N, 60° E—neither coordinate matches.',
          'Being north of the Equator sets hemisphere and climate belt, not clock time.'
        ],
        explain: 'Port A (10° N) and Port C (10° N) share a low **latitude** inside the Tropical zone, giving them similar solar heating. Port A (60° W) and Town B (60° W) share the same **longitude**, placing them in roughly the same time zone.'
      },
      {
        type: 'dropdown', skill: sGeoLandforms, contextInLesson: true, stimulus: geoTownTable,
        hint: 'Match each town\'s elevation and transport route to its advantage or risk.',
        stem: 'Based on the practice regional record, Port Verdan has lower shipping costs for heavy grain because of its [[0]], while Highridge Basin faces supply delays in winter because of its [[1]].',
        blanks: [
          { options: ['deepwater harbor and barge river', '2,150-meter elevation', 'mountain pass highway'], answer: 0 },
          { options: ['coastal storm surge', 'barge traffic', 'steep mountain highway pass'], answer: 2 }
        ],
        explain: 'Water transport via a harbor and barge river lowers bulk shipping costs at Port Verdan, whereas Highridge Basin relies on a steep mountain pass prone to rockslides and winter snow closures.'
      },
      {
        type: 'drag', skill: sGeoRegions,
        hint: 'Ask whether each area has official/measurable borders, a central service hub, or fuzzy cultural identity.',
        stem: 'Drag each geographic example to the type of **region** it best represents.',
        items: [
          'The state boundaries of Colorado',
          'The commuter rail zone radiating from downtown Chicago',
          '"The Heartland" as described in travel brochures',
          'The delivery area served by one regional warehouse'
        ],
        targets: [
          { label: 'Formal region', answer: [0] },
          { label: 'Functional region', answer: [1, 3] },
          { label: 'Perceptual region', answer: [2] }
        ],
        explain: 'Colorado has official legal borders (**formal**). A commuter rail network and a warehouse delivery area both organize around a central hub (**functional**). "The Heartland" has no single official boundary and rests on shared cultural perception (**perceptual**).'
      },
      {
        type: 'mc', skill: sGeoMaps,
        hint: 'Think about what contour lines measure versus what colors on a climate map show.',
        stem: 'A trail crew needs to spot a steep cliff before building a new footpath. A learner grabs a **political map** because it clearly marks county lines and highway numbers. Why is that the wrong map for this task?',
        choices: [
          'A time-zone map is the standard tool for measuring hillside slope.',
          'County lines automatically change the steepness of a hill.',
          'A political map can only display coastal regions below sea level.',
          'A political map shows borders and towns, not the elevation contour lines found on a topographic map.'
        ],
        answer: 3,
        coach: [
          'Time-zone maps track longitude and clock offsets, not elevation.',
          'Borders are drawn on paper; they do not alter physical terrain.',
          'Political maps cover inland mountains too—they just focus on human boundaries.',
          null
        ],
        explain: 'To judge slope and elevation, the crew needs a **topographic map**, where closely packed contour lines reveal steep terrain. A political map only shows human jurisdictions and major roads.'
      },
      {
        type: 'mc', skill: sGeoCoords,
        hint: 'Connect Oakridge\'s latitude and river mouth with Cedar Flats\'s high latitude and basin.',
        stem: 'Returning to the opening job search: **Oakridge** (35° N, coastal river mouth) and **Cedar Flats** (62° N, mountain basin) both lie near **90° W longitude**. Which comparison is best supported by geography?',
        choices: [
          'Oakridge has milder winters and cheaper bulk shipping, while both towns share roughly the same clock time.',
          'Cedar Flats has a milder winter climate because high elevation warms basin air.',
          'Both towns share similar winter temperatures because they share 90° W longitude.',
          'Oakridge must sit in a different time zone because it sits 27 degrees south of Cedar Flats.'
        ],
        answer: 0,
        coach: [
          null,
          'Higher latitude (62° N) and high mountain elevation both make winters colder, not milder.',
          'Longitude sets time zones, not winter temperature.',
          'North-south separation (latitude) does not change clock time when longitude stays near 90° W.'
        ],
        explain: 'At **35° N**, Oakridge sits in the temperate zone and enjoys water access for trade; at **62° N**, Cedar Flats approaches polar latitudes. Because both sit near **90° W**, they share roughly the same time zone.'
      }
    ],
    keyPoints: [
      'Latitude (N/S of the Equator) shapes climate zones; longitude (E/W of the Prime Meridian) shapes time zones.',
      'Waterways and flat plains lower transport costs and attract cities, though coastal deltas carry flood risk.',
      'Regions can be formal (official/measurable borders), functional (hub-and-spoke networks), or perceptual (shared identity).',
      'Always match the question to the map type: topographic for elevation/slope, climate for weather patterns, political for borders.'
    ],
    quiz: [
      {
        type: 'mc', skill: sGeoCoords, followUp: true,
        stimulus: 'Practice shipping log (invented): Vessel Vega departs **Port Sol** (18° N, 70° W) and sails due north along the 70° W meridian to **Harbor North** (44° N, 70° W).',
        prediction: 'Before viewing the choices, predict what will change more for the crew during the voyage: local clock time or daytime air temperature.',
        predictionHint: 'Check which coordinate stays fixed (70° W) and which coordinate changes (18° N to 44° N).',
        stem: 'What geographic shift does Vessel Vega experience between Port Sol and Harbor North?',
        choices: [
          'It crosses the Equator into the Southern Hemisphere.',
          'It crosses the Prime Meridian into the Eastern Hemisphere.',
          'It moves from a tropical latitude into a cooler temperate latitude while staying in the same longitude band.',
          'It crosses several time zones while keeping the exact same tropical climate.'
        ],
        answer: 2,
        coach: [
          'Both stops are labeled N (north of the Equator).',
          'Both stops are at 70° W, so the ship stays in the Western Hemisphere.',
          null,
          'Check which coordinate changed: 70° W stayed constant, while 18° N moved to 44° N.'
        ],
        hint: 'Moving from 18° N to 44° N changes latitude, while staying on 70° W keeps longitude constant.',
        explain: 'Changing latitude from 18° N (tropics) to 44° N (mid-latitude temperate zone) alters climate and seasons, while staying at 70° W keeps the ship in the same longitude time band.'
      },
      {
        type: 'fill', skill: sGeoCoords,
        stimulus: 'Earth completes one full **360°** rotation every **24 hours**, creating time zones spaced at equal longitude intervals.',
        hint: 'Divide 360 degrees by 24 hours.',
        stem: 'How many degrees of longitude correspond to **one hour** of local sun time?',
        answer: [15, '15°', '15 degrees'],
        suffix: 'degrees',
        explain: 'Dividing 360° by 24 hours gives **15° of longitude per hour**. That is why time zones track east-west longitude rather than north-south latitude.'
      },
      {
        type: 'mc', skill: sGeoLandforms, followUp: true,
        stimulus: 'Practice survey (invented): Town M sits at the confluence of two wide navigable rivers with gentle banks. Town N sits 80 miles away in a steep canyon with seasonal flash floods and no rail line.',
        hint: 'Compare how terrain affects both daily freight costs and long-term population growth.',
        stem: 'Which geographic factor best explains why Town M grew into a major regional market center while Town N stayed small?',
        choices: [
          'Town M sits closer to the Prime Meridian than Town N.',
          'Canyons always receive more annual rainfall than river valleys.',
          'River junctions provide flat building land and low-cost water transport for goods.',
          'Flash floods make canyon towns attract heavier shipping traffic.'
        ],
        answer: 2,
        coach: [
          '80 miles apart has no meaningful effect via the Prime Meridian; landforms drive the difference here.',
          'Nothing in the survey states that canyons get more rain overall.',
          null,
          'Flash floods and lack of rail access raise hazard and transport costs rather than attracting trade.'
        ],
        explain: 'Navigable river junctions lower freight costs and offer flat space for docks, warehouses, and farms—classic reasons river valleys grow faster than steep canyons.'
      },
      {
        type: 'mc', skill: sGeoRegions, followUp: true,
        stimulus: 'Historical summary: Around 3500–3000 B.C.E., irrigated farming in **Mesopotamia** (between the Tigris and Euphrates rivers) produced grain surpluses, wheeled carts, and cuneiform writing that later spread across Southwest Asia.',
        hint: 'Look for the term describing an early center where innovations begin and spread outward.',
        stem: 'In human geography, Mesopotamia\'s role in spreading farming, writing, and urban organization makes it a classic example of a:',
        choices: [
          'Culture hearth',
          'Subpolar climate belt',
          'Perceptual region',
          'Functional transit zone'
        ],
        answer: 0,
        coach: [
          null,
          'Mesopotamia lies in warm river lowlands, not a subpolar zone.',
          'A perceptual region is a modern informal label like "the Midwest," not an origin center.',
          'Functional regions center on modern service hubs like an airport or warehouse.'
        ],
        explain: 'A **culture hearth** is an early center where foundational practices—such as agriculture, writing, and organized cities—developed and diffused to neighboring societies.'
      },
      {
        type: 'dropdown', skill: sGeoRegions,
        stimulus: 'Practice civic memo (invented): The county library system serves every town within a 25-mile bus loop around the central downtown branch, while the state highway atlas marks the official legal boundary of **Jefferson County**.',
        hint: 'Connect the hub-and-spoke bus loop to one region type and the legal county line to the other.',
        stem: 'The 25-mile bus loop centered on the downtown branch is a [[0]] region, whereas the official legal border of Jefferson County defines a [[1]] region.',
        blanks: [
          { options: ['formal', 'functional', 'perceptual'], answer: 1 },
          { options: ['formal', 'functional', 'perceptual'], answer: 0 }
        ],
        explain: 'A service area organized around a central hub (the downtown library) is a **functional** region, while an area defined by official legal boundaries (county lines) is a **formal** region.'
      },
      {
        type: 'mc', skill: sGeoMaps, followUp: true,
        stimulus: 'Practice planning request (invented): A solar energy company wants to compare average **annual sunshine and rainfall** across four western states before choosing where to build solar arrays.',
        hint: 'Think about which map displays long-term weather averages rather than terrain height or political borders.',
        stem: 'Which map type gives the solar company the most relevant information?',
        choices: [
          'A time-zone map',
          'A historical treaty map',
          'A topographic contour map',
          'A climate map'
        ],
        answer: 3,
        coach: [
          'Time zones track clock hours, not cloud cover or rainfall.',
          'Historical borders do not show sunshine or precipitation.',
          'Topographic maps show elevation and slope, not average sunshine and rain.',
          null
        ],
        explain: 'A **climate map** summarizes long-term weather patterns such as average sunshine, temperature, and precipitation—exactly what solar site planners need first.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sGeoCoords,
        stimulus: 'Practice flight note (invented): City P is located at **20° S, 45° W** and City Q is located at **20° N, 45° W**.',
        hint: 'Notice which coordinate has opposite hemisphere letters (S vs. N) and which coordinate is identical.',
        stem: 'Which statement accurately compares City P and City Q?',
        choices: [
          'Both lie in the Southern Hemisphere and experience winter during the same months.',
          'Both lie in the Western Hemisphere along the same longitude, but in opposite hemispheres relative to the Equator.',
          'City Q is colder solely because it lies west of the Prime Meridian.',
          'Both lie along the Prime Meridian at 0° longitude.'
        ],
        answer: 1,
        coach: [
          '20° N is in the Northern Hemisphere, so its seasons are opposite City P\'s in the Southern Hemisphere.',
          null,
          'East-west longitude does not determine temperature.',
          '45° W is west of the Prime Meridian, not on 0°.'
        ],
        explain: 'Both cities share **45° W** longitude (Western Hemisphere, similar clock time), while **20° S** and **20° N** place them on opposite sides of the Equator.'
      },
      {
        type: 'mc', skill: sGeoCoords,
        stimulus: 'Practice weather note (invented): Station Alpha sits at **5° S, 35° E** near sea level; Station Beta sits at **64° N, 20° W** near sea level.',
        hint: 'Compare their distances from 0° latitude (the Equator).',
        stem: 'Why does Station Alpha record warm temperatures all year while Station Beta has long, freezing winters?',
        choices: [
          'Station Alpha sits east of the Prime Meridian, which warms coastal air.',
          'Station Alpha has more time zones per degree than Station Beta.',
          'Station Beta receives less sunlight because it is in the Western Hemisphere.',
          'Station Alpha sits near the Equator (5° S) receiving direct sunlight year-round, while Station Beta sits near polar latitudes (64° N).'
        ],
        answer: 3,
        coach: [
          'Being east or west of the Prime Meridian does not create tropical heat.',
          'Time zones depend on longitude, not solar intensity.',
          'Western vs. Eastern Hemisphere has no direct effect on solar angle.',
          null
        ],
        explain: 'Latitude determines solar angle: low-latitude **5° S** gets direct sun year-round, whereas high-latitude **64° N** receives slanted sunlight and short winter days.'
      },
      {
        type: 'mc', skill: sGeoLandforms,
        stimulus: 'Practice hazard report (invented): Settlers built neighborhoods on a flat river delta only two feet above high tide because soil was rich and barge docks were nearby.',
        hint: 'Notice both the economic benefit and the physical risk of a low delta.',
        stem: 'What tradeoff does this settlement pattern illustrate?',
        choices: [
          'Flat deltas eliminate every natural hazard in exchange for rocky soil.',
          'Fertile soil and easy water transport come with high vulnerability to flooding and storm surges.',
          'River deltas block boat traffic and force cities to rely on mountain passes.',
          'Building at sea level prevents coastal storms from reaching inland towns.'
        ],
        answer: 1,
        coach: [
          'Being two feet above high tide creates flood risk, not zero hazard, and deltas have rich silt.',
          null,
          'Deltas sit at flat river mouths, not mountain passes.',
          'Low elevation makes storm-surge flooding more likely, not less.'
        ],
        explain: 'Low-lying river deltas offer **fertile soil and easy water trade**, yet their flat, near-sea-level terrain leaves settlements exposed to floods and storm surges.'
      },
      {
        type: 'mc', skill: sGeoLandforms,
        stimulus: 'Practice trade note (invented): Two inland valleys are separated by a 14,000-foot mountain range with only one unpaved pass open five months a year.',
        hint: 'Think about how a tall physical barrier affects trade and cultural contact.',
        stem: 'How does this mountain range most likely affect the two valleys?',
        choices: [
          'It encourages rapid daily commuting and identical dialects in both valleys.',
          'It guarantees both valleys share a flat, navigable shipping channel.',
          'It acts as a barrier that raises transport costs and keeps communities relatively isolated.',
          'It automatically creates a tropical climate on both valley floors.'
        ],
        answer: 2,
        coach: [
          'An unpaved pass closed seven months a year slows contact rather than speeding commuting.',
          'A 14,000-foot range blocks rivers from forming a flat shared shipping channel.',
          null,
          'High mountains do not create tropical heat.'
        ],
        explain: 'Steep mountain barriers restrict travel to narrow passes, raising shipping costs and often leading to distinct, more isolated local communities.'
      },
      {
        type: 'mc', skill: sGeoRegions,
        stimulus: 'Practice civic survey (invented): Residents in five towns disagree on exactly which counties belong to "Upstate," yet everyone agrees they share a quiet, rural identity.',
        hint: 'Look for the key clue: fuzzy borders shaped by shared cultural perception.',
        stem: 'What kind of region is "Upstate" in this survey?',
        choices: [
          'A perceptual region',
          'A climate zone',
          'A functional region',
          'A formal region'
        ],
        answer: 0,
        coach: [
          null,
          'No temperature or rainfall band is mentioned.',
          'No central hub like a transit line or warehouse defines the area.',
          'A formal region has agreed-upon legal or measurable borders—here residents disagree on the borders.'
        ],
        explain: 'When people share a mental picture of an area whose exact borders are fuzzy or debated, geographers classify it as a **perceptual (vernacular) region**.'
      },
      {
        type: 'mc', skill: sGeoRegions,
        stimulus: 'Practice business brief (invented): A city hospital serves ambulance routes within a 40-mile radius; outside 40 miles, patients go to a different regional trauma center.',
        hint: 'Ask what holds this area together—a legal border, a feeling, or a central service hub.',
        stem: 'Why is this ambulance service zone classified as a **functional region**?',
        choices: [
          'It is organized around a central hub (the hospital) and the routes connecting surrounding towns to it.',
          'Its boundary matches the state\'s mountain ridgeline.',
          'It is defined solely by people\'s opinions about local neighborhoods.',
          'It marks an ancient culture hearth where farming began.'
        ],
        answer: 0,
        coach: [
          null,
          'A 40-mile service radius is based on transport links to a hub, not a landform border.',
          'Opinions define a perceptual region, not an ambulance dispatch radius.',
          'A modern hospital service area is not an ancient culture hearth.'
        ],
        explain: 'A **functional region** is defined by interactions around a central node—here, the hospital and its 40-mile ambulance network.'
      },
      {
        type: 'mc', skill: sGeoMaps,
        stimulus: 'Practice scenario (invented): An engineer is checking whether a proposed rail line would cross a 500-foot canyon or stay on level ground.',
        hint: 'Which map uses contour lines to show elevation changes?',
        stem: 'Which map should the engineer examine first?',
        choices: [
          'A language-family map',
          'A population density map',
          'A topographic map',
          'A world time-zone map'
        ],
        answer: 2,
        coach: [
          'Language maps show cultural distribution, not ground elevation.',
          'Population density shows where people live, not terrain steepness.',
          null,
          'Time zones show clock hours, not canyons or hills.'
        ],
        explain: 'A **topographic map** uses contour lines to show elevation, valleys, and steep slopes—essential for planning roads or rail lines.'
      },
      {
        type: 'mc', skill: sGeoMaps,
        stimulus: 'Practice scenario (invented): A nationwide delivery company schedules live video calls between offices in Boston (71° W) and Denver (105° W) and needs exact clock offsets.',
        hint: 'Clock offsets depend on east-west longitude bands.',
        stem: 'Which map is designed specifically for this question?',
        choices: [
          'A topographic elevation map',
          'A time-zone map',
          'A precipitation climate map',
          'An agricultural soil map'
        ],
        answer: 1,
        coach: [
          'Elevation does not set local clock time.',
          null,
          'Rainfall maps show climate, not time offsets.',
          'Soil maps track farming potential, not clocks.'
        ],
        explain: 'A **time-zone map** divides Earth along longitude bands to show how many hours ahead or behind each location is.'
      }
    ]
  });

  /* ======================================================================
     LESSON 2: ss-environment — Humans and the Environment (15m)
     ====================================================================== */
  const sEnvResources = 'Compare renewable and nonrenewable resources';
  const sEnvDegrade = 'Analyze environmental degradation causes';
  const sEnvData = 'Interpret environmental trend data';
  const sEnvConflict = 'Evaluate transboundary resource conflicts';

  L({
    id: 'ss-environment',
    guided: true,
    objectives: [
      'Classify renewable and nonrenewable resources and explain how overuse depletes even renewable supplies',
      'Analyze human and natural causes of deforestation, desertification, pollution, and ice loss',
      'Interpret resource and environmental trend graphs without mistaking short-term upticks for reversals',
      'Evaluate why shared river basins and global commons require cross-border agreements'
    ],
    examples: {
      [sEnvResources]: 'Renewable and nonrenewable resources',
      [sEnvDegrade]: 'How land and ice systems degrade',
      [sEnvData]: 'Reading resource and ice trend graphs',
      [sEnvConflict]: 'Shared rivers and cross-border agreements'
    },
    body: `
      **Quick check** · A town reservoir drops from **80 million** cubic meters of water to **60 million** cubic meters during a dry year. What percent of its water volume did it lose?

      :::solution Check your math
      It lost **20 million** out of 80 million cubic meters: $20 \\div 80 = 0.25 = \\mathbf{25\\%}$. Even a renewable water supply shrinks if cities pump faster than rain refills it.
      :::

      Imagine sitting on the water committee in **Riverton**, a farming town downstream from a growing industrial city. Rainfall has dipped for five years while water pumping rose. Should the town vote first to drill deeper groundwater wells, subsidize water-saving drip irrigation, or negotiate a river-sharing compact with upstream cities? What evidence should guide that vote?

      :::solution Check your prediction
      Drilling deeper wells buys short-term water but drains underground aquifers faster than rain refills them. Pairing **conservation** (drip irrigation) with a **shared river compact** addresses both local waste and upstream supply. You will evaluate this choice at the end of the lesson.
      :::

      If you watch the video, listen for how human land-use choices—not just weather—can turn a dry spell into lasting soil or water loss.

      {{video}}

      ## Renewable and nonrenewable resources

      **Natural resources** are materials from Earth—such as sunlight, fresh water, forests, soil, coal, and metal ores—that people use to live and produce goods. **Renewable resources** replenish naturally on a human timescale (sunlight, wind, flowing water, and *managed* forests or fisheries), whereas **nonrenewable resources** (coal, oil, natural gas, minerals) formed over millions of years and exist in a fixed stock.

      Why does **sustainability**—meeting today's needs without exhausting tomorrow's supply—still matter for renewable resources? A forest, fish stock, or underground aquifer is only renewable if people harvest or pump it **no faster than nature replaces it**. **Conservation** stretches both renewable and finite supplies through efficiency and reduced waste.

      ${envEnergyPie}

      {{check:0}}

      ## How land and ice systems degrade

      **Environmental degradation** occurs when human activity or combined climate stress damages air, water, soil, or ecosystems so they support less life. Seeing how human choices interact with natural cycles helps you avoid blaming complex crises on a single cause.

      Why do three major forms of degradation often reinforce each other?

      - **Deforestation:** Clearing forests for lumber, grazing, or farms removes tree roots that hold soil and sponge up rain, increasing erosion and downstream flooding while releasing stored carbon.
      - **Desertification:** Overgrazing, poor irrigation, and drought turn dry farmland into barren dust. During the **1930s U.S. Dust Bowl**, plowing away deep-rooted native prairie grass on the Great Plains left dry topsoil exposed to fierce winds—proving that severe dust storms resulted from *both* drought and farming practices.
      - **Pollution and ice loss:** Industrial runoff and emissions foul water and warm the atmosphere. As bright sea ice and glaciers melt, darker ocean water or rock underneath absorbs more heat, speeding further warming.

      {{check:1}}

      ## Reading resource and ice trend graphs

      A **time-series trend graph** tracks measurements across regular intervals so analysts can separate long-term direction from noisy year-to-year bumps. Reading the full span—from start year to end year—prevents a classic test error.

      Why look across multiple decades instead of two adjacent points? Natural weather swings can create a brief rebound even inside a steep long-term decline.

      ${envIceChart}

      {{check:2}}

      ## Shared rivers and cross-border agreements

      A **transboundary resource** is any river, aquifer, fishery, or airshed that crosses political borders, meaning one region's use directly alters what neighbors receive. Because upstream walls or borders cannot stop polluted air or diverted river water, local rules alone often fail.

      Why do nations sign **international compacts and treaties**—from river-basin water agreements to the **1987 Montreal Protocol**, which phased out ozone-depleting chemicals worldwide? Shared rules keep one country from shifting scarcity or pollution costs onto everyone downstream.

      ${envRiverBrief}

      {{check:3}}

      ## Back to Riverton's water vote

      Return to **Riverton's water committee** decision and test which strategy actually protects long-term water supply.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sEnvResources,
        hint: 'Ask whether Earth replaces each resource within years/decades or only over millions of years.',
        stem: 'Drag each energy or material source into **Renewable** or **Nonrenewable**.',
        items: [
          'Sunlight for solar panels',
          'Coal mined underground',
          'Wind turning turbines',
          'Natural gas',
          'Replanted, managed timber',
          'Copper ore'
        ],
        targets: [
          { label: 'Renewable', answer: [0, 2, 4] },
          { label: 'Nonrenewable', answer: [1, 3, 5] }
        ],
        explain: 'Sunlight, wind, and carefully replanted forests renew on human timescales (**renewable**). Coal, natural gas, and copper ore took millions of years to form and cannot be replaced once mined (**nonrenewable**).'
      },
      {
        type: 'mc', skill: sEnvDegrade,
        hint: 'Think about what held the Great Plains topsoil in place before farmers plowed the prairie.',
        stem: 'Why do historians cite the **1930s U.S. Dust Bowl** as an example of human-environment interaction rather than pure bad weather?',
        choices: [
          'Drought never occurred on the Great Plains during the 1930s.',
          'Cutting down coastal mangroves caused dust storms across Kansas and Oklahoma.',
          'Farmers flooded the plains with ocean water, which killed every crop.',
          'Plowing up deep-rooted native grasses left topsoil loose, so when multi-year drought hit, winds blew the soil away.'
        ],
        answer: 3,
        coach: [
          'Severe drought definitely hit the Great Plains in the 1930s—human plowing made the land vulnerable to it.',
          'Mangroves grow along warm coasts, not the inland Great Plains.',
          'Ocean flooding did not happen on the Great Plains.',
          null
        ],
        explain: 'Deep-rooted prairie grasses normally anchor Plains soil during dry spells. Replacing them with plowed wheat fields left loose dirt unprotected when severe drought struck—turning dry weather into catastrophic **desertification**.'
      },
      {
        type: 'fill', skill: sEnvData, contextInLesson: true, stimulus: envIceChart,
        hint: 'Subtract the 2025 ice extent (3.8) from the 1995 ice extent (6.8).',
        stem: 'Using the practice sea-ice graph, by how many **million square kilometers** did North Sound summer sea ice decline overall from **1995 to 2025**?',
        answer: [3, 3.0],
        tol: 0.05,
        suffix: 'million sq km',
        explain: 'In 1995, ice extent was **6.8** million sq km; by 2025 it fell to **3.8** million sq km. Subtracting gives $6.8 - 3.8 = \\mathbf{3.0}$ million sq km, despite the small uptick between 2010 and 2015.'
      },
      {
        type: 'dropdown', skill: sEnvConflict, contextInLesson: true, stimulus: envRiverBrief,
        hint: 'Check what Country A plans to divert upstream and why diplomats are negotiating minimum flow rules.',
        stem: 'In the Silver River brief, Country A\'s diversion threatens Country B\'s farms by reducing [[0]], so both nations use a [[1]] to set enforceable sharing rules across the border.',
        blanks: [
          { options: ['spring floodwater and silt', 'coal reserves', 'offshore wind speeds'], answer: 0 },
          { options: ['higher import tariff', 'transboundary treaty', 'highway speed limit'], answer: 1 }
        ],
        explain: 'Diverting 30% of spring runoff cuts **spring floodwater and silt** needed downstream. Because the river crosses national borders, only a **transboundary treaty** can coordinate both nations\' water use.'
      },
      {
        type: 'mc', skill: sEnvResources,
        hint: 'Remember that even a renewable groundwater aquifer depletes if pumping exceeds natural recharge.',
        stem: 'Returning to **Riverton\'s water vote**: why would drilling deeper wells *without* conservation or an upstream compact fail as a long-term fix?',
        choices: [
          'Deeper wells automatically turn nonrenewable oil into fresh water.',
          'Pumping groundwater faster than rain refills the aquifer eventually drains the deeper supply too.',
          'Drip irrigation uses three times more water than open-ditch flooding.',
          'Upstream cities legally own every drop of rain that falls on Riverton.'
        ],
        answer: 1,
        coach: [
          'Water wells do not convert oil into water.',
          null,
          'Drip irrigation delivers small amounts directly to roots, saving water compared with open ditches.',
          'No upstream city owns local rainfall; the issue is river inflow and groundwater recharge.'
        ],
        explain: 'Aquifers recharge slowly. If Riverton pumps faster than nature refills them, deeper wells only postpone depletion—making **conservation** (drip irrigation) and an **upstream compact** essential.'
      }
    ],
    keyPoints: [
      'Renewable resources (forests, fish, aquifers) still deplete if harvested or pumped faster than nature replaces them.',
      'Environmental degradation—such as deforestation, desertification, and ice loss—usually stems from human land/energy use interacting with natural systems.',
      'Read environmental trend lines across the full time span; a single short uptick does not reverse a multi-decade drop.',
      'Transboundary resources like shared rivers and airsheds require regional or international agreements to manage fairly.'
    ],
    quiz: [
      {
        type: 'mc', skill: sEnvResources, followUp: true, contextInLesson: false,
        stimulus: envEnergyPie,
        hint: 'Add the percentages of the three renewable slices (Hydroelectric, Wind, Solar) or subtract nonrenewables from 100%.',
        stem: 'According to the Silver Valley Power Grid chart, what combined percentage of electricity comes from **renewable** sources?',
        choices: ['60%', '80%', '20%', '40%'],
        answer: 3,
        coach: [
          '60% is the combined nonrenewable share (42% natural gas + 18% coal).',
          'Check the five slice labels again; only hydro, wind, and solar are renewable.',
          '20% is hydroelectric alone—add wind and solar too.',
          null
        ],
        explain: 'Adding the three renewable slices gives $20\\% + 12\\% + 8\\% = \\mathbf{40\\%}$. Natural gas (42%) and coal (18%) total 60% nonrenewable.'
      },
      {
        type: 'mc', skill: sEnvData, followUp: true,
        stimulus: envIceChart,
        prediction: 'Before checking the choices, state what someone would get wrong if they looked only at the segment from 2010 to 2015.',
        predictionHint: 'Compare the 2010–2015 segment against the full 1995–2025 line.',
        stem: 'A commentator claims the North Sound sea-ice record proves that *"sea ice stopped shrinking after 2010."* How does the full graph refute that claim?',
        choices: [
          'The 2010–2015 uptick (+0.2 million sq km) was followed by the steepest drop on the graph and an overall decline through 2025.',
          'Ice cover dropped to zero in 2015 and never returned.',
          'Ice cover rose steadily in every five-year interval after 2000.',
          'The graph measures ocean depth rather than sea-ice area.'
        ],
        answer: 0,
        coach: [
          null,
          'In 2015, ice extent was 5.3 million sq km, not zero.',
          'Every interval except 2010–2015 moved downward.',
          'Check the y-axis label: Million sq km of summer sea ice.'
        ],
        hint: 'Look at what happened immediately after 2015.',
        explain: 'Focusing only on the small 2010–2015 bump (5.1 to 5.3) ignores the sharp drop from 2015 to 2020 (5.3 to 4.4) and further decline to 3.8 in 2025.'
      },
      {
        type: 'mc', skill: sEnvDegrade, followUp: true,
        stimulus: 'Practice field report (invented): Logging crews cleared 70% of steep hillside forest above Brookside Valley to open cattle pastures. After heavy autumn rains, muddy landslides washed away two bridges and buried valley cornfields in silt.',
        hint: 'Connect tree removal on steep slopes to what tree roots normally do during heavy rain.',
        stem: 'Which cause-and-effect chain best explains the disaster in Brookside Valley?',
        choices: [
          'Cattle pastures always prevent rainwater from reaching valley rivers.',
          'Bridge construction pulled groundwater up to the mountain ridge.',
          'Deforestation removed deep roots that anchor soil and absorb runoff, triggering erosion and mudslides.',
          'Planting new forests caused the hillside soil to dry out and blow away.'
        ],
        answer: 2,
        coach: [
          'Cleared pasture absorbs far less rain than dense forest, increasing surface runoff.',
          'Bridges in the valley did not draw water up to the ridge.',
          null,
          'The crews cleared forest rather than planting trees.'
        ],
        explain: 'Tree canopies slow falling rain and tree roots bind hillside soil. Clearing the slopes (**deforestation**) allowed heavy rain to wash loose topsoil downhill as landslides.'
      },
      {
        type: 'mc', skill: sEnvConflict, followUp: true,
        stimulus: 'Historical summary: In **1987**, dozens of nations signed the **Montreal Protocol** to phase out ozone-depleting chlorofluorocarbons (CFCs) used in sprays and refrigerators, because CFCs drifted high into the global stratosphere regardless of where they were released.',
        hint: 'Ask why one country banning CFCs alone could not fix the global ozone layer.',
        stem: 'Why was an international treaty necessary rather than relying on individual city or national laws alone?',
        choices: [
          'The treaty replaced wind and solar power with coal.',
          'Only coastal cities used refrigerators during the 1980s.',
          'CFC gases spread through the shared global atmosphere, so emissions from one country damaged the ozone shield above all countries.',
          'Stratospheric ozone stays strictly inside the borders of whichever country emits CFCs.'
        ],
        answer: 2,
        coach: [
          'The Montreal Protocol regulated ozone-depleting chemicals, not wind/solar.',
          'Refrigerators were used worldwide, inland and coastal alike.',
          null,
          'High-altitude winds mix gases globally—chemicals do not respect borders.'
        ],
        explain: 'The upper atmosphere is a **transboundary (global) commons**. Because CFCs mix worldwide, protecting the ozone layer required coordinated international commitments.'
      },
      {
        type: 'fill', skill: sEnvResources,
        stimulus: 'Practice conservation log (invented): A town replaces leaky irrigation canals losing **40%** of river water with sealed pipes that reduce loss to **10%**. When **1,000** acre-feet enter the system, how many more acre-feet actually reach farms with sealed pipes than with leaky canals?',
        hint: 'Find how much water reaches farms before (60% of 1,000) and after (90% of 1,000), then subtract.',
        stem: 'How many **additional acre-feet** of water reach the farms?',
        answer: [300, '300 acre-feet'],
        suffix: 'acre-feet',
        explain: 'With 40% lost, 60% reached farms ($0.60 \\times 1{,}000 = 600$). With 10% lost, 90% reaches farms ($0.90 \\times 1{,}000 = 900$). Conservation saves $900 - 600 = \\mathbf{300}$ acre-feet without pumping a drop more.'
      },
      {
        type: 'dropdown', skill: sEnvDegrade,
        stimulus: 'Practice climate note (invented): Arctic sea ice reflects most incoming sunlight back to space, whereas dark open ocean water absorbs most sunlight.',
        hint: 'Trace what happens to absorbed heat as white ice shrinks and dark water expands.',
        stem: 'As warming melts bright Arctic sea ice, more [[0]] is exposed, which [[1]] solar heat absorption and accelerates further melting.',
        blanks: [
          { options: ['dark open ocean water', 'snow-covered mountains', 'fresh desert sand'], answer: 0 },
          { options: ['decreases', 'eliminates', 'increases'], answer: 2 }
        ],
        explain: 'Replacing reflective white ice with **dark open ocean water** **increases** heat absorption, creating a reinforcing warming cycle.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sEnvResources,
        stimulus: 'Practice fishery report (invented): Anchovy catches along Bay West doubled between 2018 and 2022 after industrial trawlers added sonar nets. By 2024, young fish populations collapsed.',
        hint: 'Ask whether fish are renewable and why stocks still collapsed.',
        stem: 'What does this report illustrate about renewable biological resources?',
        choices: [
          'Even a renewable resource becomes depleted when harvested faster than it can reproduce.',
          'Fish are nonrenewable minerals formed over millions of years.',
          'Once a fishery collapses, ocean currents prevent any future fishing anywhere.',
          'Sonar nets automatically double the food supply of young fish.'
        ],
        answer: 0,
        coach: [
          null,
          'Fish populations reproduce on human timescales—they are renewable if managed sustainably.',
          'Recovery is possible if harvesting pauses, though collapse harms local ecosystems.',
          'Sonar helps boats catch fish faster; it does not feed fish.'
        ],
        explain: 'Fish are **renewable** only when catch rates stay below reproduction rates. Overfishing faster than recovery causes depletion.'
      },
      {
        type: 'mc', skill: sEnvResources,
        stimulus: 'Practice energy note (invented): A county has rich wind corridors and an aging underground coal seam estimated to last 35 years at current mining rates.',
        hint: 'Compare a resource with a fixed underground supply against an ongoing atmospheric flow.',
        stem: 'Which classification accurately describes these two local resources?',
        choices: [
          'Wind is nonrenewable because speeds change daily; coal is renewable because miners dig new shafts.',
          'Both coal and wind are renewable resources.',
          'Both coal and wind are nonrenewable resources.',
          'Wind is renewable, whereas coal is nonrenewable because the seam holds a finite stock.'
        ],
        answer: 3,
        coach: [
          'Daily weather variation does not make wind finite; mining new shafts only taps existing fixed coal.',
          'Coal takes millions of years to form and is not replenished on a human timescale.',
          'Wind energy is continuously driven by solar heating of Earth\'s atmosphere.',
          null
        ],
        explain: '**Wind** is continually renewed by atmospheric circulation, whereas **coal** exists in a fixed geologic stock that shrinks with each ton burned.'
      },
      {
        type: 'mc', skill: sEnvDegrade,
        stimulus: 'Practice soil report (invented): Herders fenced four times as many goats onto fragile semi-arid grassland for ten dry years, stripping protective shrubs down to bare clay.',
        hint: 'Identify the process turning dry grassland into barren desert-like land.',
        stem: 'Which environmental problem is described in this report?',
        choices: [
          'Glacial rebound',
          'Desertification',
          'Acid rain',
          'Ocean acidification'
        ],
        answer: 1,
        coach: [
          'Glacial rebound is land rising after ice sheets melt.',
          null,
          'Acid rain comes from industrial emissions dissolving in precipitation, not overgrazing.',
          'Ocean acidification affects marine waters, not semi-arid inland pastures.'
        ],
        explain: 'Overgrazing combined with dry conditions strips plant cover from semi-arid soil, driving **desertification**.'
      },
      {
        type: 'mc', skill: sEnvDegrade,
        stimulus: 'Practice water study (invented): After fertilizer runoff from upstream farms washed into Lake Pine, massive algae mats grew, died, and decayed—using up dissolved oxygen needed by fish.',
        hint: 'Notice how agricultural chemical runoff alters lake oxygen levels.',
        stem: 'Which human activity directly triggered the fish decline in Lake Pine?',
        choices: [
          'Measuring dissolved oxygen with boat sensors',
          'Wind turbine shadows over nearby hills',
          'Replanting native pine forests along the shore',
          'Nutrient pollution from farm fertilizer runoff'
        ],
        answer: 3,
        coach: [
          'Sensors measure oxygen; they do not consume it.',
          'Wind turbines on hills do not add nutrients or remove dissolved oxygen from lakes.',
          'Replanting forest buffers actually filters runoff and protects lakes.',
          null
        ],
        explain: 'Excess **fertilizer runoff** fuels rapid algae blooms whose decay strips dissolved oxygen from lake water—a classic pollution chain.'
      },
      {
        type: 'mc', skill: sEnvData,
        stimulus: 'Practice aquifer log (invented): Well depth to groundwater in Basin C measured **40 ft** in 1990, **55 ft** in 2000, **52 ft** in 2005 (after one wet winter), **74 ft** in 2015, and **88 ft** in 2025.',
        hint: 'Remember that a *deeper* measurement to water means the water table dropped further underground.',
        stem: 'Which conclusion is best supported by the 35-year log?',
        choices: [
          'Groundwater recovered permanently after 2000 because depth decreased from 55 ft to 52 ft.',
          'The water table dropped more than twice as far below the surface overall (40 ft down to 88 ft), showing long-term depletion.',
          'The aquifer stayed at the exact same level in every decade.',
          'The wet winter of 2005 eliminated all future pumping demand.'
        ],
        answer: 1,
        coach: [
          'Depth fell slightly in 2005 (55 ft to 52 ft), then dropped steeply to 74 ft and 88 ft.',
          null,
          'Depth rose from 40 ft to 88 ft—a 48-foot drop in the water table.',
          'One wet year only nudged the level temporarily before depletion resumed.'
        ],
        explain: 'Depth to water increased from **40 ft to 88 ft** (+48 ft deeper), proving long-term **aquifer depletion** despite one brief rebound in 2005.'
      },
      {
        type: 'mc', skill: sEnvData,
        stimulus: 'Practice forest table (invented): Annual forest cleared in Province R fell from **12,000 hectares** in 2015 to **9,000 hectares** in 2020 and **6,000 hectares** in 2025.',
        hint: 'Be careful: "annual forest cleared" fell, yet 6,000 hectares were still cleared in 2025.',
        stem: 'Which statement accurately interprets these figures?',
        choices: [
          'Province R gained 6,000 hectares of new forest in 2025.',
          'Deforestation stopped completely by 2025.',
          'The *pace* of annual forest clearing slowed by half from 2015 to 2025, though 6,000 hectares were still lost in 2025.',
          'Twice as much forest was cleared in 2025 as in 2015.'
        ],
        answer: 2,
        coach: [
          'The table measures forest *cleared*, not forest planted.',
          '6,000 hectares were still cleared in 2025—that is slower, not zero.',
          null,
          '12,000 down to 6,000 is half as much, not twice as much.'
        ],
        explain: 'Annual clearing dropped from 12,000 to 6,000 hectares (a **50% slowdown** in rate), yet positive clearing still means total forest area continued shrinking.'
      },
      {
        type: 'mc', skill: sEnvConflict,
        stimulus: 'Practice border note (invented): Two states share the Redrock Aquifer. State X bans lawn watering during droughts, while State Y gives tax breaks to new water-bottling plants pumping from the same underground layer.',
        hint: 'Think about why State X\'s conservation effort cannot protect the aquifer by itself.',
        stem: 'Why are State X\'s conservation rules unlikely to stabilize the Redrock Aquifer alone?',
        choices: [
          'Underground aquifers cross state lines, so heavy pumping in State Y drains the shared supply.',
          'Lawn watering bans increase rainfall in neighboring states.',
          'State boundaries act as solid underground rock walls.',
          'Bottling plants return 100% of pumped water directly back into the aquifer.'
        ],
        answer: 0,
        coach: [
          null,
          'Watering bans save water locally; they do not change rainfall elsewhere.',
          'Political borders drawn on maps do not block underground water flow.',
          'Bottled water is shipped away, removing water from the local basin.'
        ],
        explain: 'A shared underground aquifer is a **transboundary resource**. Without a joint interstate compact, heavier pumping on one side undercuts conservation on the other.'
      },
      {
        type: 'mc', skill: sEnvConflict,
        stimulus: 'Practice treaty summary (invented): Three countries along the Blue Delta signed an accord requiring each nation to notify neighbors before building dams and to keep 60% of natural dry-season river flow reaching the sea.',
        hint: 'Look at the two goals of the accord: advance notice and minimum downstream flow.',
        stem: 'What problem is this accord primarily designed to prevent?',
        choices: [
          'Upstream countries shutting off dry-season water needed by downstream farms and wetlands',
          'Fish migrating naturally up the river channel',
          'Downstream countries building wind turbines on coastal hills',
          'Seasonal rainfall changing latitude lines'
        ],
        answer: 0,
        coach: [
          null,
          'Keeping 60% flow helps fish and wetlands rather than blocking them.',
          'Coastal wind turbines do not divert river flow.',
          'Rainfall never alters latitude lines.'
        ],
        explain: 'Mandatory notice and a 60% dry-season flow floor prevent upstream dams from starving downstream farms, towns, and delta ecosystems of water.'
      }
    ]
  });

  /* ======================================================================
     LESSON 3: ss-population — Population and Migration (15m)
     ====================================================================== */
  const sPopPushPull = 'Classify push and pull migration factors';
  const sPopTypes = 'Compare internal and forced migration';
  const sPopPyramids = 'Interpret population pyramids and growth';
  const sPopCulture = 'Analyze cultural diffusion and diaspora';

  L({
    id: 'ss-population',
    guided: true,
    objectives: [
      'Distinguish push factors from pull factors in voluntary and forced migration',
      'Compare internal migration, international migration, refugees, and internally displaced persons',
      'Interpret population pyramids and explain why population grows even as fertility rates decline',
      'Analyze cultural diffusion, diaspora communities, and assimilation'
    ],
    examples: {
      [sPopPushPull]: 'Push and pull factors in migration',
      [sPopTypes]: 'Internal, international, and forced migration',
      [sPopPyramids]: 'Population pyramids and growth rates',
      [sPopCulture]: 'Cultural diffusion, diaspora, and assimilation'
    },
    body: `
      **Quick check** · Over 20 years, a town's average family size drops from **3.8 children** to **2.1 children**, while total population rises from **20,000** to **24,000** because a large generation of young adults had children and fewer elderly residents died early. Did the total population shrink?

      :::solution Check your answer
      **No—it grew by 4,000 people.** A falling **fertility rate** (children per woman) slows *how fast* a population grows, yet total population still climbs whenever total births plus arrivals outnumber deaths plus departures.
      :::

      Suppose you work in a state planning office comparing two counties: **County North** has an aging workforce and shrinking schools, while **County South** opened two factories and gained thousands of residents under age 30. What does that population shift mean for public budgets—and even for how many seats a region holds in Congress?

      :::solution Check your prediction
      County North will need more clinics and eldercare services while County South needs new classrooms and housing. On a national scale, sustained migration shifts population counts on the ten-year **U.S. Census**, which reapportions seats in the **U.S. House of Representatives**. You will apply this reasoning at the end of the lesson.
      :::

      If you watch the video, listen for the difference between hardships pushing people out of a home and opportunities pulling them toward a destination.

      {{video}}

      ## Push and pull factors in migration

      **Migration** is the long-term movement of people from one place to another. **Push factors** are hardships—such as war, persecution, crop failure, drought, or job loss—that drive people away from home, whereas **pull factors** are attractions—such as higher wages, safety, political freedom, or family networks—that draw people toward a destination.

      Why look for *both* at once? Most migrations combine economic, environmental, and political pressures. During the **1840s Irish Potato Famine**, blight destroyed staple food crops (an environmental and economic push) while growing U.S. railroad and factory jobs (an economic pull) drew over a million Irish emigrants across the Atlantic.

      {{check:0}}

      ## Internal, international, and forced migration

      **Internal migration** happens inside one country's borders—such as workers moving from rural farms to cities, post-1945 families moving to suburbs, or millions of Americans moving toward warmer southern and western **Sunbelt** states, which shifts congressional seats after each U.S. Census. **International migration** crosses national borders.

      Why separate **refugees** from **internally displaced persons (IDPs)**? Both flee war, violence, or disaster against their will, yet a **refugee** crosses an *international* border seeking protection, while an **IDP** remains *inside* their home country's borders under their own government's jurisdiction.

      ${popMigrationBars}

      {{check:1}}

      ## Population pyramids and growth rates

      A **population pyramid** is a double horizontal bar graph showing age groups from youngest at the bottom to oldest at the top, split by male and female. Reading its shape reveals whether a society is growing rapidly, stabilizing, or aging.

      Why does a falling **fertility rate** (average births per woman) not immediately shrink total population? Two forces create **population momentum**: first, a large cohort of young people entering parenthood still produces many births even at two children per family; second, improved healthcare lowers death rates so older generations live longer.

      ${popPyramidSvg}

      > [!warn] Common trap: fertility rate vs. total population
      > A declining fertility rate means *fewer children per family*—it does **not** automatically mean total population is shrinking. Check whether births plus immigration still exceed deaths plus emigration.

      {{check:2}}

      ## Cultural diffusion, diaspora, and assimilation

      When people move or trade, ideas move with them. **Cultural diffusion** is the spread of foods, languages, beliefs, or technologies from one group to another; a **diaspora** is a community living outside its ancestral homeland while keeping shared cultural ties; and **assimilation** is the process by which newcomers adopt customs or language of a surrounding society—often blending traditions rather than erasing them.

      Why tell these three apart? On the GED, a passage might show a neighborhood keeping homeland festivals (**diaspora**), adopting local workplace slang (**assimilation**), and introducing a new spice or music style to neighbors (**cultural diffusion**).

      {{check:3}}

      ## Back to County North and County South

      Return to the opening state planning office problem and combine migration shifts with age structure to predict civic outcomes.

      {{check:4}}
    `,
    checks: [
      {
        type: 'drag', skill: sPopPushPull,
        hint: 'Ask whether each condition drives people away from an origin (push) or attracts them to a destination (pull).',
        stem: 'Drag each factor into **Push factor** or **Pull factor**.',
        items: [
          'Prolonged drought destroying village crops',
          'Factory opening with higher wages and steady shifts',
          'Religious persecution by local authorities',
          'Relatives already settled with affordable housing leads'
        ],
        targets: [
          { label: 'Push factor', answer: [0, 2] },
          { label: 'Pull factor', answer: [1, 3] }
        ],
        explain: 'Drought and persecution drive residents away from home (**push factors**). Steady factory wages and supportive family networks attract migrants toward a new city (**pull factors**).'
      },
      {
        type: 'mc', skill: sPopTypes, contextInLesson: true, stimulus: popMigrationBars,
        hint: 'Remember: crossing an international border defines a refugee; staying inside one\'s home country defines an IDP.',
        stem: 'Based on the practice displacement chart, which statement accurately compares **Region J** and **Region K**?',
        choices: [
          'Region K has fewer total displaced people than Region J because IDPs do not count as displaced.',
          'Neither region experienced any internal displacement.',
          'Most displaced people in Region J stayed inside their own country as IDPs, whereas most in Region K crossed a border as refugees.',
          'Region J has more refugees across borders than Region K.'
        ],
        answer: 2,
        coach: [
          'Total displaced in Region K is 4.2 + 6.1 = 10.3M vs. 12.0M in Region J—not because IDPs are excluded.',
          'Blue bars show 8.4M IDPs in Region J and 4.2M in Region K.',
          null,
          'Compare the orange bars: Region J has 3.6M refugees while Region K has 6.1M.'
        ],
        explain: 'In Region J, **8.4 million** of 12.0 million displaced people stayed inside their home country (IDPs). In Region K, **6.1 million** of 10.3 million crossed a national border (refugees).'
      },
      {
        type: 'mc', skill: sPopPyramids, contextInLesson: true, stimulus: popPyramidSvg,
        hint: 'Look at which age bands are widest in Country X versus Country Y.',
        stem: 'Comparing the two practice population pyramids, which policy pressure is **Country Y** far more likely to face over the next 15 years?',
        choices: [
          'Rapid overcrowding in elementary schools from a booming 0–14 age group',
          'Rising demand for retirement pensions and eldercare clinics as a large 45+ cohort ages',
          'A shortage of residents over age 60 compared with residents under age 15',
          'Immediate population doubling without any immigration'
        ],
        answer: 1,
        coach: [
          'A booming 0–14 base describes Country X (34%), not Country Y (14%).',
          null,
          'In Country Y, 22% of people are already 60+—larger than the 14% aged 0–14.',
          'With a narrow youth base, Country Y faces slow growth or decline, not rapid doubling.'
        ],
        explain: 'Country Y\'s wide upper bars (46% age 45+) and narrow base (14% age 0–14) point to an aging workforce and growing demand for pensions and senior healthcare.'
      },
      {
        type: 'dropdown', skill: sPopCulture,
        hint: 'Match spreading customs to the wider public with cultural diffusion, and adopting host-country habits with assimilation.',
        stem: 'When immigrant bakers open shops that introduce cardamom pastries to a whole city, that spread is [[0]]; when their grandchildren speak the local language at work while still celebrating heritage holidays in a tight-knit [[1]], they show partial assimilation alongside cultural pride.',
        blanks: [
          { options: ['cultural diffusion', 'forced displacement', 'reapportionment'], answer: 0 },
          { options: ['diaspora community', 'formal census tract', 'polar climate zone'], answer: 0 }
        ],
        explain: 'Neighbors adopting new foods illustrates **cultural diffusion**, while an overseas community keeping shared heritage traditions forms a **diaspora community**.'
      },
      {
        type: 'mc', skill: sPopTypes,
        hint: 'Connect internal migration of working-age families to both local schools and U.S. Census counts.',
        stem: 'Returning to the opening planning scenario: if thousands of young adults move from **State North** to **State South** over a decade, what combined outcome should planners expect?',
        choices: [
          'State South\'s total population will shrink even if births and arrivals outnumber deaths.',
          'Both states will keep identical House seat counts because internal migration is not counted by the Census.',
          'State North will automatically gain congressional seats because its remaining residents are older.',
          'State South will face rising demand for schools and housing and can gain seats in the U.S. House of Representatives after the next Census.'
        ],
        answer: 3,
        coach: [
          'When births plus newcomers exceed deaths and departures, total population rises.',
          'The decennial U.S. Census counts where residents live and reapportions the 435 House seats.',
          'U.S. House seats are based on total resident count, not average age.',
          null
        ],
        explain: 'Internal migration of young adults brings more families and births to **State South** (requiring schools and housing) and shifts **U.S. House seats** toward growing states after the Census.'
      }
    ],
    keyPoints: [
      'Migration usually combines push factors (war, drought, job loss) driving people out and pull factors (jobs, safety, family) drawing them in.',
      'Refugees cross international borders for safety; internally displaced persons (IDPs) flee within their own country.',
      'A falling fertility rate slows growth, yet total population keeps growing if young cohorts and lower death rates keep births above deaths.',
      'Migration reshapes both political representation (like Sunbelt Census gains) and culture through diffusion, diaspora networks, and assimilation.'
    ],
    quiz: [
      {
        type: 'mc', skill: sPopPyramids, followUp: true,
        stimulus: 'Practice demographic table (invented): **Republic of Verda**\n\n- 1985: Average births per woman = **4.6**; Total population = **18 million**\n- 2025: Average births per woman = **2.3**; Total population = **29 million** (with 45% of residents under age 25 and longer life expectancy)',
        prediction: 'Before looking at the choices, explain in one sentence why Verda\'s population grew by 11 million even though family size was cut in half.',
        predictionHint: 'Notice the age of residents (45% under 25) and longer life expectancy.',
        stem: 'Which explanation accounts for Verda\'s rising total population despite its falling fertility rate?',
        choices: [
          'A lower fertility rate automatically doubles immigration.',
          'A large young generation entering parenthood plus longer lifespans kept total births higher than total deaths.',
          'Demographers miscounted because 2.3 children per woman is below zero.',
          'Families in 2025 had more children per woman than families in 1985.'
        ],
        answer: 1,
        coach: [
          'Fertility rate measures births per woman, not immigration law.',
          null,
          '2.3 births per woman is still positive growth when a huge young cohort is having children and fewer people die early.',
          '2.3 is half of 4.6, not larger.'
        ],
        hint: 'Look at the share of people under age 25 and the note about life expectancy.',
        explain: '**Population momentum** keeps total population climbing when a large youth cohort reaches childbearing age and improved healthcare lowers mortality—even as average births per woman drop.'
      },
      {
        type: 'fill', skill: sPopPyramids,
        stimulus: 'Practice city demographic log (invented): In **Cedar City** last year, there were **1,400 births**, **950 deaths**, **600 residents moving in**, and **250 residents moving out**.',
        hint: 'Compute natural change (births minus deaths) plus net migration (in minus out).',
        stem: 'By how many people did Cedar City\'s total population **increase** last year?',
        answer: [800, '800 people'],
        suffix: 'people',
        explain: 'Natural increase is $1{,}400 - 950 = 450$. Net migration is $600 - 250 = 350$. Adding both gives $450 + 350 = \\mathbf{800}$ people.'
      },
      {
        type: 'mc', skill: sPopPushPull, followUp: true,
        stimulus: 'Historical summary: Between **1910 and 1970**, during the **Great Migration**, roughly six million African Americans left the rural U.S. South—escaping Jim Crow segregation, disenfranchisement, and boll-weevil crop losses—for industrial jobs and greater civic freedom in northern, midwestern, and western cities.',
        hint: 'Identify the negative conditions left behind (push) versus the opportunities sought (pull).',
        stem: 'In this historical migration, which pairing correctly identifies one **push factor** and one **pull factor**?',
        choices: [
          'Push: greater civic freedom in northern cities; Pull: boll-weevil crop losses',
          'Push: affordable rail tickets; Pull: drought in the rural South',
          'Push: higher factory wages in Detroit; Pull: Jim Crow segregation',
          'Push: Jim Crow segregation and crop losses; Pull: industrial jobs in northern and western cities'
        ],
        answer: 3,
        coach: [
          'Freedom was sought in destination cities (pull); crop losses hit the origin farms (push).',
          'Drought/crop loss pushed farmers away rather than pulling them.',
          'Higher wages attracted migrants (pull); segregation drove people out (push).',
          null
        ],
        explain: 'Segregation, violence, and crop failure in the South acted as **push factors**, while factory wages and wider civic freedom in destination cities acted as **pull factors**.'
      },
      {
        type: 'mc', skill: sPopTypes, followUp: true,
        stimulus: 'Historical context: After **1950**, affordable automobiles, federally backed mortgages, and new highways encouraged millions of U.S. urban households to relocate just outside central cities into single-family tracts—a pattern called **suburbanization**.',
        hint: 'Ask whether moving from a city center to an outer ring within the same country is internal or international.',
        stem: 'How do geographers classify post-1950 suburbanization?',
        choices: [
          'Internal migration shifting population within the same metropolitan regions',
          'International refugee flight across national borders',
          'A drop in global fertility below replacement',
          'Forced displacement caused by coastal sea-level rise'
        ],
        answer: 0,
        coach: [
          null,
          'Families moved within the same U.S. metro areas without crossing international borders.',
          'Suburbanization happened alongside the post-WWII baby boom, not falling fertility.',
          'Highways and housing policy—not sea-level rise—drove 1950s suburban growth.'
        ],
        explain: 'Moving from central cities to nearby suburbs takes place inside national borders, making it a major wave of **internal migration**.'
      },
      {
        type: 'mc', skill: sPopCulture, followUp: true,
        stimulus: 'Practice cultural profile (invented): Families from the island of **Mira** settled in three port cities abroad. Fifty years later, their descendants run Mira-language radio hours and send money back to relatives on the island while working in local schools and hospitals.',
        hint: 'Look for the term describing a scattered community overseas maintaining shared ties to a homeland.',
        stem: 'The Mira communities living abroad while maintaining ties to their homeland are an example of a:',
        choices: [
          'Population pyramid',
          'Nonrenewable resource',
          'Diaspora',
          'Topographic barrier'
        ],
        answer: 2,
        coach: [
          'A population pyramid is an age-and-sex chart.',
          'People and cultural networks are not nonrenewable mineral stocks.',
          null,
          'A topographic barrier is a physical landform like a mountain range.'
        ],
        explain: 'A **diaspora** consists of communities scattered outside an ancestral homeland who preserve cultural links, language, or economic ties to that homeland.'
      },
      {
        type: 'dropdown', skill: sPopTypes,
        stimulus: 'Practice humanitarian bulletin (invented): Severe flooding forced 45,000 coastal villagers in Nation M to move 90 miles inland to higher-ground camps inside Nation M, while 12,000 border residents crossed into neighboring Nation N.',
        hint: 'Check who stayed inside Nation M versus who crossed into Nation N.',
        stem: 'The 45,000 villagers sheltered inside Nation M are classified as [[0]], whereas the 12,000 who crossed into Nation N are classified as [[1]].',
        blanks: [
          { options: ['internally displaced persons (IDPs)', 'international refugees', 'suburban commuters'], answer: 0 },
          { options: ['internally displaced persons (IDPs)', 'refugees', 'internal migrants'], answer: 1 }
        ],
        explain: 'Displaced people who stay within their own country\'s borders are **IDPs**, while those who cross an international border for safety are **refugees**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPopPushPull,
        stimulus: 'Practice interview (invented): "I loved my hometown, yet once the town\'s only cannery closed, there were zero full-time jobs left. I moved to Oak City after hearing the shipyards were hiring mechanics with paid training."',
        hint: 'Separate the job loss in the hometown from the paid training in Oak City.',
        stem: 'In this worker\'s decision, what served as the **pull factor**?',
        choices: [
          'The closure of the hometown cannery',
          'A hurricane that flooded the hometown dock',
          'Shipyard mechanic openings with paid training in Oak City',
          'A law forbidding anyone from leaving the hometown'
        ],
        answer: 2,
        coach: [
          'The cannery closing pushed the worker out; a pull factor draws someone toward the destination.',
          'No hurricane is mentioned, and a storm would be a push factor.',
          null,
          'Nothing restricted departure.'
        ],
        explain: 'The cannery closure was the **push factor**, while the shipyard jobs and paid training in Oak City were the **pull factor**.'
      },
      {
        type: 'mc', skill: sPopPushPull,
        stimulus: 'Practice migration summary (invented): Rising ocean salt ruined rice fields along River Delta V, prompting 30,000 farmers to relocate to highland industrial towns offering clean water and textile jobs.',
        hint: 'Identify what forced farmers off the delta versus what drew them to highland towns.',
        stem: 'Which classification correctly labels the two causes of this migration?',
        choices: [
          'Environmental push factor (salted fields) and economic pull factor (textile jobs)',
          'Political pull factor (salted fields) and cultural push factor (clean water)',
          'Environmental pull factor (salted fields) and military push factor (textile jobs)',
          'Suburbanization pull factor only'
        ],
        answer: 0,
        coach: [
          null,
          'Ruined rice fields push farmers out; clean water attracts them.',
          'Salt-ruined soil is a hardship (push), not an attraction (pull).',
          'Both an origin hardship and a destination attraction are described.'
        ],
        explain: 'Saltwater ruining crops is an **environmental push factor**, and highland textile jobs with clean water act as **pull factors**.'
      },
      {
        type: 'mc', skill: sPopTypes,
        stimulus: 'Practice U.S. Census note (invented): Between 2010 and 2020, Sunbelt State A grew by 14% largely from domestic newcomers moving from colder northern states, while State B\'s population stayed nearly flat.',
        hint: 'Recall how the U.S. Constitution ties Census counts to congressional representation.',
        stem: 'What political impact can this internal migration pattern produce after the Census?',
        choices: [
          'Domestic migration cancels residents\' right to vote in presidential elections.',
          'Every state automatically receives ten new Senators.',
          'State B gains extra House seats to compensate for losing residents.',
          'State A can gain seats in the U.S. House of Representatives while slow-growing states lose seats.'
        ],
        answer: 3,
        coach: [
          'Moving between U.S. states does not erase voting rights.',
          'Every state always has exactly two U.S. Senators regardless of population.',
          'House seats follow population growth, not population loss.',
          null
        ],
        explain: 'The 435 seats in the **U.S. House of Representatives** are reapportioned every ten years based on Census population, shifting representation toward faster-growing Sunbelt states.'
      },
      {
        type: 'mc', skill: sPopTypes,
        stimulus: 'Practice relief log (invented): Civil conflict in Province Z drove 80,000 families out of their villages into temporary tent cities inside Province Z\'s capital, without crossing any national border.',
        hint: 'Check whether the families crossed an international border.',
        stem: 'Why are these 80,000 families classified as **internally displaced persons (IDPs)** rather than refugees?',
        choices: [
          'They moved voluntarily in search of higher seasonal wages.',
          'They were forced from home yet remained inside their own nation\'s borders.',
          'They traveled by airplane across two oceans.',
          'Only single individuals without children can be refugees.'
        ],
        answer: 1,
        coach: [
          'Civil conflict forced them to flee—it was not voluntary wage migration.',
          null,
          'They stayed inside their own nation without crossing an international border.',
          'Refugee status depends on crossing an international border due to persecution/conflict, not family size.'
        ],
        explain: 'Both refugees and IDPs flee involuntarily, yet **IDPs** remain inside their home country\'s borders.'
      },
      {
        type: 'mc', skill: sPopPyramids,
        stimulus: 'Practice profile (invented): Country M\'s population pyramid looks almost like a narrow rectangle from ages 0 to 59, with a slightly wider bulge at ages 60–75 and a shrinking 0–14 base.',
        hint: 'A shrinking base means fewer young workers are entering the workforce.',
        stem: 'Which long-term economic challenge does Country M\'s pyramid signal?',
        choices: [
          'An explosive surge in kindergarten enrollment next year',
          'Rapid doubling of total population within ten years',
          'Too many teenagers competing for entry-level farm work',
          'A shrinking share of working-age adults supporting a growing retired population'
        ],
        answer: 3,
        coach: [
          'A shrinking 0–14 base means fewer young children, not a kindergarten surge.',
          'Narrow bases point toward slow growth or decline, not doubling.',
          'A narrow base signals fewer young people, not an excess of teenagers.',
          null
        ],
        explain: 'When the retired 60+ share expands while the 0–14 youth base shrinks, **fewer future workers** must support pensions and healthcare for **more retirees**.'
      },
      {
        type: 'mc', skill: sPopPyramids,
        stimulus: 'Practice census forecast (invented): Nation K\'s fertility rate fell from **3.2** births per woman in 2005 to **2.1** in 2025, yet its population grew from **40 million** to **46 million** over those twenty years.',
        hint: 'Ask why a population can grow even when fertility drops to 2.1.',
        stem: 'Which factor best explains why Nation K did **not** shrink between 2005 and 2025?',
        choices: [
          'Demographers count only residents under age 18 in total population.',
          'A large earlier generation of young adults had children while improved healthcare reduced death rates.',
          'Lowering the fertility rate forces residents to stay indoors.',
          'Fertility rate measures total deaths minus births.'
        ],
        answer: 1,
        coach: [
          'Total population counts residents of every age.',
          null,
          'Fertility rate describes childbearing patterns, not movement laws.',
          'Fertility rate measures average births per woman, not deaths minus births.'
        ],
        explain: '**Population momentum** (a large young adult cohort) combined with rising life expectancy keeps total births above total deaths for decades after fertility falls.'
      },
      {
        type: 'mc', skill: sPopCulture,
        stimulus: 'Practice city history (invented): After West African musicians settled in Harbor Town, local jazz bands blended West African drum rhythms into street parades, and grocery stores across town began stocking plantains and hibiscus tea.',
        hint: 'Look for cultural practices spreading from newcomers to the wider local population.',
        stem: 'Which concept does Harbor Town\'s changing music and food scene best illustrate?',
        choices: [
          'Desertification',
          'Political reapportionment',
          'Cultural diffusion',
          'Total isolation'
        ],
        answer: 2,
        coach: [
          'Desertification is dryland degradation.',
          'Reapportionment adjusts legislative seats based on Census counts.',
          null,
          'Blending music and groceries shows cultural exchange, not isolation.'
        ],
        explain: 'When music rhythms and foods spread from one community into the wider city\'s daily life, that exchange is **cultural diffusion**.'
      },
      {
        type: 'mc', skill: sPopCulture,
        stimulus: 'Practice family note (invented): After moving to a new country, first-generation parents spoke only their native tongue at home, whereas their children became fluent in the host country\'s language at school and adopted local sports and holidays.',
        hint: 'Notice how the younger generation adopts customs and language of the host society.',
        stem: 'Which process is most visible in the children\'s shift toward the host country\'s language and customs?',
        choices: [
          'Assimilation',
          'Push-factor displacement',
          'Deforestation',
          'Topographic isolation'
        ],
        answer: 0,
        coach: [
          null,
          'The passage describes adapting after arrival, not why the parents left home.',
          'Deforestation involves clearing trees.',
          'No mountain or island barrier is isolating the family.'
        ],
        explain: 'Adopting the language, sports, and everyday customs of a surrounding society over generations illustrates **assimilation**.'
      }
    ]
  });

  /* ======================================================================
     LESSON 4: ss-civilizations — Early Civilizations and World History (20m)
     ====================================================================== */
  const sCivEarly = 'Trace agricultural surplus to river civilizations';
  const sCivClassical = 'Compare classical and Americas civilizations';
  const sCivTransform = 'Connect Middle Ages to global exploration';
  const sCivRevolutions = 'Distinguish political and industrial revolutions';

  L({
    id: 'ss-civilizations',
    guided: true,
    objectives: [
      'Explain how the Neolithic agricultural surplus led to specialized jobs, cities, and river-valley civilizations',
      'Compare river-valley kingdoms with maritime Greece, the Roman Republic, and Maya, Aztec, and Inca societies',
      'Trace how feudalism, the Crusades, the Renaissance, and the Reformation led to global exploration',
      'Distinguish political revolutions (American, French) from the Industrial Revolution and 20th-century shifts'
    ],
    examples: {
      [sCivEarly]: 'From farming surplus to river civilizations',
      [sCivClassical]: 'Mediterranean republics and Americas empires',
      [sCivTransform]: 'Feudalism, Renaissance, and global trade',
      [sCivRevolutions]: 'Age of Revolutions and modern shifts'
    },
    body: `
      **Quick check** · **Hammurabi's Code** dates to about **1750 B.C.E.**, and the **Roman Republic** began around **509 B.C.E.** Which came first, and roughly how many years separated them?

      :::solution Check your timeline math
      **Hammurabi's Code came first.** Because **B.C.E.** years count backward toward 1 B.C.E. (just like negative numbers approaching zero), $1750 - 509 = \\mathbf{1{,}241\\text{ years}}$ separated them.
      :::

      Imagine designing a museum exhibit wall with four turning points: (1) Mesopotamia's irrigation canals, (2) Europe's printing press, (3) the 1789 French Revolution, and (4) Britain's shift from hand looms to steam-powered textile factories. Which changes transformed **how people produce food and goods**, and which transformed **who holds political power**?

      :::solution Check your prediction
      Irrigation canals and steam-powered factories transformed **economic production and daily work**, whereas the French Revolution transformed **political power and rights**—and the printing press accelerated ideas across both. You will test this distinction at the end of the lesson.
      :::

      If you watch the video, listen for why reliable river harvests let some people stop farming full-time and specialize as builders, lawmakers, and artisans.

      {{video}}

      ## From farming surplus to river civilizations

      The **Neolithic Revolution** (beginning around 10,000 B.C.E.) was the shift from nomadic hunting and gathering to settled farming and animal herding. Farming created an **agricultural surplus**—more grain than one household needed right away—which allowed permanent towns, **specialized jobs** (potters, soldiers, scribes, merchants), and organized government.

      Why did the earliest complex civilizations rise along major rivers? Rivers supplied irrigation water, fertile flood silt, and boat transport:

      - **Mesopotamia** (Tigris and Euphrates rivers): city-states, cuneiform writing, and **Hammurabi's Code** (c. 1750 B.C.E., a surviving written law code whose penalties varied strictly by social class—paraphrase/historical summary).
      - **Ancient Egypt** (Nile River): predictable floods, centralized pharaohs, stone monuments, and hieroglyphic records.
      - **Ancient China** (Yellow / Huang He River): flood-control dikes, bronze metallurgy, and early dynasties.

      {{check:0}}

      ## Mediterranean republics and Americas empires

      Unlike flat river kingdoms, a **maritime civilization** grows around sea lanes and rocky coastlines, and a **republic** governs through elected representatives rather than a hereditary king. Comparing geography explains why their governments looked different.

      Why did **Ancient Greece** develop independent city-states instead of one unified kingdom? Steep mountains and islands separated valleys, encouraging sea trade; in **Athens**, male citizens voted directly on laws in an Assembly (**direct democracy**). Later, the **Roman Republic** (509–27 B.C.E.) used elected consuls, a Senate, and written laws (the Twelve Tables)—ideas that directly influenced U.S. Founders.

      Across the Atlantic, three major **Mesoamerican and Andean civilizations** adapted ingeniously to diverse environments without Old World horses or iron: the **Maya** (astronomical calendars and city-states), the **Aztec** (island capital Tenochtitlan with fertile *chinampa* "floating" garden beds), and the **Inca** (Andean mountain terrace farms, paved roads, and knotted *quipu* accounting cords).

      {{check:1}}

      ## Feudalism, Renaissance, and global trade

      After Rome's western empire fell, medieval Europe relied on **feudalism**—a system where kings granted land to nobles for military service while peasants (serfs) worked the land in exchange for protection. Over several centuries, trade and learning broke open that local system.

      Why did Europe's focus shift outward toward oceans? The **Crusades** (1095–1291) and **Silk Road** trade reintroduced spices, silk, paper, and preserved classical/Islamic science to growing merchant towns. Around 1440, **Gutenberg's movable-type printing press** multiplied books rapidly—fueling the **Renaissance** (rebirth of art and science) and the **Reformation** (1500s split in Western Christianity). Seeking direct spice routes, European voyages launched the **Age of Exploration** and the **Columbian Exchange**, transferring crops like potatoes and corn worldwide while spreading Old World diseases that devastated Indigenous Americas populations.

      ${civTimelineSvg}

      {{check:2}}

      ## Age of Revolutions and modern shifts

      A **political revolution** overthrows or remakes who holds government power, whereas an **economic or technological revolution** transforms how goods are made and transported. Never mix up the two on the GED!

      Why did the **American Revolution** (1776 Declaration of Independence: *"Governments are instituted among Men, deriving their just powers from the consent of the governed"*) and the **French Revolution** (1789) erupt around the same era? Both drew on **Enlightenment** arguments against unchecked royal taxation and unequal privilege—sharpest in France's **Three Estates** system. Meanwhile, Britain's **Industrial Revolution** (late 1700s–1800s) replaced hand tools with coal-fired **steam engines** and factories, pulling millions from farms into crowded industrial cities.

      ${civEstatesTable}

      ${civEstatesBars}

      {{check:3}}

      In the twentieth century, two **World Wars** (1914–1918 and 1939–1945) exhausted European empires—leading to the **United Nations** (1945), **decolonization** across Asia and Africa, the **Cold War** rivalry between the United States and Soviet Union (1947–1991), and modern global trade networks.

      ## Back to the museum exhibit wall

      Return to the opening museum wall and classify political versus economic turning points accurately.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sCivEarly,
        hint: 'Ask what had to exist before some residents could spend all day carving stone, keeping accounts, or governing.',
        stem: 'Why was an **agricultural surplus** necessary for early river-valley towns to develop specialized crafts, armies, and written law?',
        choices: [
          'Surplus grain allowed some people to stop farming full-time and specialize in building, trade, and governance.',
          'Surplus grain eliminated all need for rivers or irrigation canals.',
          'Hunting and gathering produced larger permanent cities than farming did.',
          'Written law codes had to be carved before anyone learned how to plant seeds.'
        ],
        answer: 0,
        coach: [
          null,
          'River irrigation was the engine that created reliable grain surpluses in the first place.',
          'Nomadic bands moved with herds and did not build large permanent cities.',
          'Farming settlements came thousands of years before the earliest written law codes.'
        ],
        explain: 'When irrigated river harvests yielded more food than farmers ate themselves (**surplus**), towns could feed full-time artisans, scribes, soldiers, and rulers.'
      },
      {
        type: 'drag', skill: sCivClassical,
        hint: 'Connect river law to Mesopotamia, direct citizen voting to Athens, representative Senate to Rome, and mountain terraces/quipu to the Inca.',
        stem: 'Drag each civic or geographic adaptation to the civilization it matches.',
        items: [
          'Hammurabi\'s Code and Tigris-Euphrates canals',
          'Direct democracy in a mountain-divided city-state',
          'Representative Senate and written Twelve Tables',
          'Andean terrace farms and knotted quipu records'
        ],
        targets: [
          { label: 'Mesopotamia', answer: [0] },
          { label: 'Ancient Athens', answer: [1] },
          { label: 'Roman Republic', answer: [2] },
          { label: 'Inca Empire', answer: [3] }
        ],
        explain: 'Mesopotamia pioneered river irrigation and Hammurabi\'s written law; Athens practiced direct democracy; the Roman Republic built representative institutions; and the Inca engineered mountain terraces and *quipu* cords.'
      },
      {
        type: 'dropdown', skill: sCivTransform, contextInLesson: true, stimulus: civTimelineSvg,
        hint: 'Trace how printing sped up ideas in the 1400s and how oceanic voyages linked hemispheres after 1492.',
        stem: 'After the Crusades revived town trade, Gutenberg\'s [[0]] (~1440) spread Renaissance and Reformation texts rapidly across Europe, while oceanic voyages after 1492 triggered the [[1]] of crops, livestock, and diseases between hemispheres.',
        blanks: [
          { options: ['movable-type printing press', 'steam locomotive', 'feudal manor wall'], answer: 0 },
          { options: ['Code of Hammurabi', 'Columbian Exchange', 'Neolithic Revolution'], answer: 1 }
        ],
        explain: 'The **movable-type printing press** lowered the cost of spreading ideas during the Renaissance and Reformation, and post-1492 transatlantic voyages initiated the **Columbian Exchange**.'
      },
      {
        type: 'fill', skill: sCivRevolutions, contextInLesson: true, stimulus: civEstatesTable + '\n\n' + civEstatesBars,
        hint: 'Check the percentage row for the Third Estate (peasants, workers, merchants, lawyers).',
        stem: 'According to the 1789 French Estates data, the **Third Estate** accounted for about what percentage of France\'s population while paying nearly all direct royal taxes?',
        answer: [98, '98%'],
        suffix: '%',
        explain: 'The **Third Estate** comprised roughly **98%** of the French population (while the Clergy and Nobility made up ~2% yet owned ~35% of the land and paid little direct tax)—fueling demands that ignited the 1789 French Revolution.'
      },
      {
        type: 'mc', skill: sCivRevolutions,
        hint: 'Separate changes in *government authority* from changes in *energy and manufacturing*.',
        stem: 'Returning to the opening **museum exhibit wall**: which grouping correctly separates **political** turning points from **economic/technological** turning points?',
        choices: [
          'Both the Industrial Revolution and Hammurabi\'s Code replaced kings with elected parliaments.',
          'The printing press and irrigation canals were both 20th-century Cold War alliances.',
          'Political: French Revolution; Economic/technological: Mesopotamian irrigation and Britain\'s steam-powered Industrial Revolution',
          'Political: Steam-powered factories; Economic/technological: the 1789 French Revolution'
        ],
        answer: 2,
        coach: [
          'The Industrial Revolution transformed manufacturing and energy, not parliamentary elections; Hammurabi ruled as a king.',
          'Irrigation began millennia ago and Gutenberg\'s press dates to c. 1440, long before the Cold War.',
          null,
          'Factories changed production (economic/technological); the French Revolution overthrew royal rule (political).'
        ],
        explain: 'The **1789 French Revolution** remade political power and citizenship, whereas **irrigation farming** and the **Industrial Revolution** transformed how societies produce food and manufactured goods.'
      }
    ],
    keyPoints: [
      'Neolithic farming surpluses enabled specialized jobs, permanent cities, and early river-valley laws and governments.',
      'Mountainous Greece and Rome developed maritime trade and citizen-based governance, while Maya, Aztec, and Inca societies engineered complex cities and agriculture.',
      'Revived trade after the Crusades, Gutenberg\'s printing press, and oceanic exploration connected distant hemispheres.',
      'Separate political revolutions (changing government authority, as in 1776 and 1789) from the Industrial Revolution (changing energy and production).'
    ],
    quiz: [
      {
        type: 'mc', skill: sCivEarly, followUp: true,
        stimulus: 'Historical summary (paraphrase of **Hammurabi\'s Code**, c. 1750 B.C.E.): Under Babylonian law, penalties for assault or property damage depended on status—injuring a noble brought harsher bodily punishment than injuring a commoner or enslaved person.',
        hint: 'Notice both that laws were written down publicly and that penalties differed by rank.',
        stem: 'What does this feature of Hammurabi\'s Code reveal about early Mesopotamian society?',
        choices: [
          'It operated with no written rules and treated every person with identical equality.',
          'It established a formal written legal system while reinforcing strict social hierarchy.',
          'It was drafted by elected Roman senators in 509 B.C.E.',
          'It banned farming and trade inside walled cities.'
        ],
        answer: 1,
        coach: [
          'The code was famously carved in stone—and it clearly treated ranks unequally.',
          null,
          'Hammurabi ruled Babylon around 1750 B.C.E., over 1,200 years before Rome\'s Republic.',
          'The code regulated irrigation, wages, and trade rather than banning them.'
        ],
        hint: 'Look at the contrast between written law and unequal punishments.',
        explain: 'Hammurabi\'s Code was a milestone in **written public law**, yet unlike modern ideals of equal justice, its punishments mirrored a rigid social hierarchy.'
      },
      {
        type: 'mc', skill: sCivClassical, followUp: true,
        stimulus: 'Historical comparison: The **Aztec** capital of Tenochtitlan sat on a marshy island in Lake Texcoco, where farmers built fertile *chinampa* garden beds from lake mud and reeds. Meanwhile, the **Inca** ruled steep Andes mountain valleys using stone terrace walls and suspension bridges.',
        prediction: 'Before viewing the choices, state in one phrase what both civilizations solved using very different geography.',
        predictionHint: 'Both had to feed large cities in challenging landscapes (wet lake island vs. steep mountains).',
        stem: 'What shared achievement do Aztec *chinampas* and Inca mountain terraces illustrate?',
        choices: [
          'Both societies abandoned agriculture to hunt buffalo across flat plains.',
          'Both societies lived along the Nile River floodplain.',
          'Both societies relied entirely on European iron plows imported in 1200 C.E.',
          'Both societies engineered farmland adapted to difficult local geography to support dense populations.'
        ],
        answer: 3,
        coach: [
          'Both engineered intensive farming rather than abandoning agriculture.',
          'Tenochtitlan was in central Mexico and the Inca lived in the South American Andes.',
          'Both empires developed these systems independently before European contact in the 1500s.',
          null
        ],
        hint: 'Focus on how each farming method fit its local terrain (lake bed vs. steep slope).',
        explain: 'The Aztecs turned shallow lake beds into rich gardens while the Inca turned steep mountainsides into flat stepped fields—showing advanced environmental engineering.'
      },
      {
        type: 'mc', skill: sCivTransform, followUp: true,
        stimulus: 'Historical summary: During Europe\'s **Middle Ages**, peasants bound to a lord\'s estate grew local food in exchange for protection. After **1300**, expanding Mediterranean and Asian trade fueled banking cities in Italy, while **1500s** voyages brought silver, sugar, potatoes, and maize into Atlantic trade.',
        hint: 'Trace how growing trade and towns shifted power away from self-contained feudal manors.',
        stem: 'Which long-term shift does this historical sequence describe?',
        choices: [
          'The Roman Empire conquered Tenochtitlan in 1095.',
          'Europe moved from localized feudal manors toward interconnected urban trade and global commerce.',
          'Feudal manors replaced all ocean shipping after 1600.',
          'Printing presses forced European cities to abandon money and return to barter.'
        ],
        answer: 1,
        coach: [
          'The Roman Empire fell in Western Europe centuries earlier, and Spanish expeditions reached Tenochtitlan in 1519.',
          null,
          'Ocean trade expanded rapidly after 1500 rather than disappearing.',
          'Trade expansion relied on banking and coinage, not abandoning money.'
        ],
        explain: 'Growing merchant cities, banking, and overseas voyages gradually replaced isolated **feudal estates** with integrated global trade.'
      },
      {
        type: 'mc', skill: sCivRevolutions, followUp: true,
        stimulus: 'Verified excerpt from the **Declaration of Independence** (1776): *"We hold these truths to be self-evident, that all men are created equal... That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed."*  \n\nHistorical summary (1789): France\'s *Declaration of the Rights of Man and of the Citizen* declared that sovereignty resides in the nation and that law applies equally to all citizens.',
        hint: 'Ask what both documents say about *where government authority comes from*.',
        stem: 'Which shared Enlightenment principle links these two revolutionary documents?',
        choices: [
          'Only clergy and nobles deserve legal protection.',
          'Kings inherit absolute authority directly without public consent.',
          'Steam engines should replace all written constitutions.',
          'Legitimate government authority rests on citizens\' rights and consent rather than unchecked royal birthright.'
        ],
        answer: 3,
        coach: [
          'Equal legal standing challenged nobility and clergy privileges.',
          'Both documents reject unchecked royal power in favor of public consent.',
          'Neither document discusses steam machinery.',
          null
        ],
        explain: 'Both the 1776 U.S. Declaration and France\'s 1789 Declaration grounded legitimate government in **natural rights, legal equality, and the consent of the governed**.'
      },
      {
        type: 'fill', skill: sCivEarly,
        stimulus: 'Historical timeline note: The **Neolithic Revolution** began around **10,000 B.C.E.**, and **Hammurabi\'s Code** was issued around **1750 B.C.E.**',
        hint: 'Both dates are B.C.E., so subtract 1,750 from 10,000.',
        stem: 'Roughly how many years passed between the start of the Neolithic Revolution (10,000 B.C.E.) and Hammurabi\'s Code (1750 B.C.E.)?',
        answer: [8250, '8,250', '8250 years'],
        suffix: 'years',
        explain: 'Because both dates are **B.C.E.**, subtract the smaller number from the larger: $10{,}000 - 1{,}750 = \\mathbf{8{,}250\\text{ years}}$.'
      },
      {
        type: 'dropdown', skill: sCivRevolutions,
        stimulus: 'Historical comparison: Between **1760 and 1850**, Britain mechanized spinning and weaving with coal-powered steam engines, while after **1945**, dozens of colonies across Asia and Africa won independence and joined the **United Nations**.',
        hint: 'Match mechanized factories to the Industrial Revolution and colonies winning independence to decolonization.',
        stem: 'Britain\'s shift to coal-fired factories defines the [[0]], whereas former colonies gaining self-rule after World War II is known as [[1]].',
        blanks: [
          { options: ['Industrial Revolution', 'Reformation', 'Crusades'], answer: 0 },
          { options: ['feudalism', 'decolonization', 'mercantilism'], answer: 1 }
        ],
        explain: 'Steam-powered mechanization transformed work during the **Industrial Revolution**, and the post-1945 independence of colonized nations in Asia and Africa is **decolonization**.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCivEarly,
        stimulus: 'Historical summary: Along the **Nile River**, annual floods arrived on a dependable summer schedule, leaving nutrient-rich black silt across narrow valley fields bordered by desert.',
        hint: 'Connect predictable river silt to food supply and stable government.',
        stem: 'How did the Nile\'s geography shape Ancient Egyptian civilization?',
        choices: [
          'Predictable fertile floods supported large harvests and centralized rule while surrounding deserts shielded Egypt from frequent invasion.',
          'Severe mountain snowstorms isolated Egyptian villages into competing island democracies.',
          'Saltwater tides forced Egyptians to abandon farming for ocean whaling.',
          'Because the Nile froze year-round, pyramids were built to store coal.'
        ],
        answer: 0,
        coach: [
          null,
          'Mountainous island city-states describe Greece, not the Nile valley.',
          'The Nile is a freshwater river, and Egypt depended on grain farming.',
          'Egypt has a warm desert-river climate; the Nile does not freeze year-round.'
        ],
        explain: 'Dependable Nile floods fed a dense population with grain surpluses, while desert borders helped central pharaonic rule endure for centuries.'
      },
      {
        type: 'mc', skill: sCivEarly,
        stimulus: 'Historical note: Early **Yellow River (Huang He)** communities in China built earthen dikes and canals to control devastating spring floods and water millet fields.',
        hint: 'Think about why large flood-control projects pushed communities toward organized leadership.',
        stem: 'What civic impact did managing Yellow River floods have on early Chinese settlements?',
        choices: [
          'It prevented China from developing writing or bronze tools.',
          'It shifted Chinese farming toward South American terraces.',
          'Coordinating dike building across villages encouraged strong central leadership and early state organization.',
          'Flood dikes eliminated all social roles except hunting.'
        ],
        answer: 2,
        coach: [
          'Early Chinese dynasties produced bronze work and early writing systems.',
          'Terrace farming in the Andes belonged to the Inca.',
          null,
          'Organized public works expanded specialized labor rather than returning to hunting.'
        ],
        explain: 'Large-scale irrigation and flood-control dikes required coordinated labor and planning across towns, strengthening **centralized early states**.'
      },
      {
        type: 'mc', skill: sCivClassical,
        stimulus: 'Historical summary: In **Athens** (5th century B.C.E.), adult male citizens gathered in person on the Pnyx hill to debate and vote directly on laws. In the **Roman Republic**, citizens elected magistrates and relied on a Senate to debate policy.',
        hint: 'Compare voting directly in person versus electing officials to represent citizens.',
        stem: 'Which institutional difference separates Athenian democracy from the Roman Republic?',
        choices: [
          'Athens was ruled by an Inca emperor, whereas Rome had no written laws.',
          'Rome granted voting rights to enslaved people while Athens banned all voting.',
          'Athens practiced direct democracy where citizens voted on laws themselves, whereas Rome used a representative republic with elected officials.',
          'Neither Athens nor Rome allowed any citizens to participate in public decisions.'
        ],
        answer: 2,
        coach: [
          'Rome had the written Twelve Tables, and the Inca Empire was in South America.',
          'Neither Athens nor Rome granted political voting rights to enslaved people.',
          null,
          'Both involved citizen participation, though restricted by class, gender, and citizenship status.'
        ],
        explain: 'Athenian male citizens voted directly on legislation (**direct democracy**), while Romans elected representatives (**republic**)—a model later adapted in the U.S. Constitution.'
      },
      {
        type: 'mc', skill: sCivClassical,
        stimulus: 'Historical summary: In the **Maya** lowlands (c. 250–900 C.E.), rival city-states built stepped temple-pyramids, tracked eclipses with accurate calendars, and wrote with hieroglyphic glyphs.',
        hint: 'Notice the political structure: rival city-states rather than one unified empire.',
        stem: 'How was Maya political organization similar to early Ancient Greece?',
        choices: [
          'Both were organized into independent city-states sharing culture and trade rather than one centralized empire.',
          'Both relied on steam-powered river barges.',
          'Both sat along the banks of the Tigris River.',
          'Both banned mathematics and astronomy.'
        ],
        answer: 0,
        coach: [
          null,
          'Steam power emerged in the 1700s.',
          'The Tigris River is in Southwest Asia (Mesopotamia).',
          'Both Greece and the Maya made major advances in math and astronomy.'
        ],
        explain: 'Like Greek city-states, the Maya flourished across independent **city-states** linked by shared calendars, glyphs, and trade.'
      },
      {
        type: 'mc', skill: sCivTransform,
        stimulus: 'Historical summary: During the **1500s Reformation**, reformers such as Martin Luther used printed pamphlets in everyday German rather than Latin to question Catholic Church practices—winning rapid support across northern Europe.',
        hint: 'Combine two innovations: movable-type printing and translating texts into everyday local languages.',
        stem: 'Why did the printing press accelerate the Reformation?',
        choices: [
          'The press prevented Europeans from sailing across the Atlantic Ocean.',
          'Printing presses forced every European town to close its markets and return to feudalism.',
          'Books could only be read by Roman senators.',
          'Printed pamphlets in local languages spread reformers\' arguments to thousands of readers before authorities could silence them.'
        ],
        answer: 3,
        coach: [
          'Printed navigation charts actually aided oceanic voyages.',
          'Towns and literacy grew rather than returning to isolated manors.',
          'Printing in everyday German opened ideas to ordinary literate townspeople, not senators.',
          null
        ],
        explain: 'Gutenberg\'s press made cheap **vernacular pamphlets** possible, letting Reformation debates spread rapidly across borders.'
      },
      {
        type: 'mc', skill: sCivTransform,
        stimulus: 'Historical summary: After **1492**, American crops such as potatoes and maize boosted calories and population growth across Europe and Asia, while Old World smallpox and measles caused catastrophic population declines among Indigenous peoples of the Americas.',
        hint: 'Identify the global biological and agricultural exchange linking both hemispheres.',
        stem: 'What major historical process do both outcomes describe?',
        choices: [
          'The Cold War',
          'The Columbian Exchange',
          'Hammurabi\'s Code',
          'Suburbanization'
        ],
        answer: 1,
        coach: [
          'The Cold War was a 20th-century geopolitical rivalry (1947–1991).',
          null,
          'Hammurabi\'s Code was ancient Babylonian law.',
          'Suburbanization refers to 20th-century city-to-suburb housing shifts.'
        ],
        explain: 'The post-1492 transfer of plants, animals, people, and diseases between the Americas and Afro-Eurasia is called the **Columbian Exchange**.'
      },
      {
        type: 'mc', skill: sCivRevolutions,
        stimulus: 'Historical summary: In **1830s** Britain, railway lines powered by coal-burning steam locomotives cut a three-day stagecoach trip between Manchester and Liverpool down to under two hours, while textile mills drew rural families into factory towns.',
        hint: 'Ask whether this shift changed *constitutions* or *transport, energy, and production*.',
        stem: 'Which revolution does this 1830s transformation represent?',
        choices: [
          'The Protestant Reformation',
          'The American Revolution',
          'The Neolithic Revolution',
          'The Industrial Revolution'
        ],
        answer: 3,
        coach: [
          'The Reformation was a 1500s religious movement.',
          'The American Revolution (1775–1783) was a political independence war.',
          'The Neolithic Revolution (c. 10,000 B.C.E.) was the transition to settled farming.',
          null
        ],
        explain: 'Steam locomotives, coal power, and mechanized factories are hallmarks of the **Industrial Revolution**, an economic and technological transformation.'
      },
      {
        type: 'mc', skill: sCivRevolutions,
        stimulus: 'Historical summary: Between **1947 and 1991**, the United States and the Soviet Union never fought each other directly in full-scale war, yet competed intensely through nuclear deterrence, alliances (NATO and the Warsaw Pact), proxy conflicts, and the Space Race.',
        hint: 'Identify the 20th-century ideological and geopolitical rivalry after World War II.',
        stem: 'How do historians label this 1947–1991 global rivalry?',
        choices: [
          'The Renaissance',
          'The Cold War',
          'European feudalism',
          'The Age of Exploration'
        ],
        answer: 1,
        coach: [
          'The Renaissance was Europe\'s 1300s–1500s cultural rebirth.',
          null,
          'Feudalism was medieval Europe\'s land-and-loyalty system.',
          'The Age of Exploration occurred in the 1400s–1600s.'
        ],
        explain: 'Because the two superpowers competed globally through alliances, technology, and proxy wars without direct open warfare between them, the era is called the **Cold War**.'
      }
    ]
  });
})();
