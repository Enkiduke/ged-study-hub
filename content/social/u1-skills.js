/* Social Studies Unit 1: Social Studies Skills */
(function () {
  'use strict';
  const L = window.GED.lesson;
  const F = window.GED.fig;

  /* ======================================================================
     SHARED SOURCES, FIGURES, AND VISUALS FOR UNIT 1
     ====================================================================== */

  // Lesson 1: ss-sources
  const oakridgePacket = `**Practice civic records (invented): Oakridge Bus Service Packet**

- **Document A — Rider Letter (October 4, 2024):** *"I take the 6:15 p.m. Oakridge Route 4 bus three nights a week, and it is always standing room only. Cutting evening buses would strand working parents."* — *Letter to the Oakridge Gazette, signed M. Patel*
- **Document B — Oakridge Transit Authority Boarding Report (2024):** *Automated door counters across all 260 weekday runs in 2024 recorded an average of 11.4 passengers on the 6:15 p.m. Route 4 trip (capacity: 38 seats).*
- **Document C — Oakridge Transit Authority Minutes (November 12, 2024):** *Motion to reduce Route 4 evening trips passed 4–1, effective January 2025.*
- **Document D — Local History Blog (2025):** *A college student summarizes how Oakridge expanded bus routes in the 1990s before trimming evening runs in the 2020s.*`;

  const factoryEssayQuote = `**Historical summary excerpt (for practice):** In a 2012 textbook essay on 19th-century textile mills, historian Dr. Elena Vance notes that mill wages drew rural workers into towns, but long shifts caused frequent injuries. Vance quotes an 1846 mill owner's letter to a newspaper: *"Our twelve-hour schedule keeps young hands disciplined and healthy."* Immediately after the quote, Vance cites hospital logs showing rising lung illness among mill workers.`;

  const declarationExcerpt = `**From the Declaration of Independence (July 4, 1776)**

> "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.—That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed..."`;

  const conservationPosterSvg = F.fig(F.svg(460, 235, 'Original practice propaganda-style poster modeled on 1940s homefront campaigns: bold title Save Fuel, Share the Ride, showing two workers in a carpool lane with a slogan urging citizens to carpool for victory.',
    '<rect width="460" height="235" fill="#fef3c7" stroke="#1b2533" stroke-width="2"/>' +
    '<rect x="12" y="12" width="436" height="44" fill="#b91c1c"/>' +
    '<text x="230" y="39" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">SAVE FUEL! SHARE THE RIDE!</text>' +
    '<rect x="30" y="72" width="180" height="106" rx="8" fill="#1e3a8a" stroke="#1b2533" stroke-width="1.5"/>' +
    '<circle cx="85" cy="112" r="14" fill="#fde68a"/><circle cx="155" cy="112" r="14" fill="#fde68a"/>' +
    '<rect x="65" y="130" width="40" height="32" fill="#93c5fd"/><rect x="135" y="130" width="40" height="32" fill="#93c5fd"/>' +
    '<text x="120" y="170" font-size="10.5" font-weight="700" text-anchor="middle" fill="#fff">4 WORKERS = 1 TANK</text>' +
    '<text x="330" y="96" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">Practice Poster (1943 Style)</text>' +
    '<text x="330" y="118" font-size="11.5" text-anchor="middle" fill="#1b2533">"Every empty seat helps</text>' +
    '<text x="330" y="134" font-size="11.5" text-anchor="middle" fill="#1b2533">waste vital rubber &amp; gas!"</text>' +
    '<text x="330" y="160" font-size="11" font-weight="700" text-anchor="middle" fill="#b91c1c">JOIN YOUR PLANT CAR CLUB</text>' +
    '<text x="230" y="210" font-size="10.5" font-style="italic" text-anchor="middle" fill="#475569">Issued by the Practice War Transport Board (invented sample for source analysis)</text>'
  ), 'Original practice poster (1943 homefront style): Red banner reads "SAVE FUEL! SHARE THE RIDE!" beside an illustration of workers carpooling ("4 WORKERS = 1 TANK") and text urging commuters to join a plant car club.');

  // Lesson 2: ss-pov
  const rivertonBridgeMailers = `**Practice civic mailers (invented): Riverton Bridge Toll Vote**

- **Mailer 1 (Citizens for Safe Bridges, October 2025):** *"Every morning, school buses cross the aging Riverton Bridge. Without this modest $1 toll, crumbling steel will put every child in danger. Vote YES before disaster strikes!"*
- **Mailer 2 (Westside Shoppers United, October 2025):** *"Politicians are raiding drivers' wallets with an unfair new toll to pay for a flashy vanity project. Real working families reject this greedy money grab. Vote NO!"*`;

  const meterLetters = `**Practice civic viewpoints (invented): Downtown Parking Meters**

- **Letter 1 (Downtown Merchants Association):** *"Adding two-hour meters on Main Street will bring customers back. Right now, commuters leave cars parked in front of shops all day, blocking paying visitors."*
- **Letter 2 (Evening Caregivers Coalition):** *"Some shopkeepers claim meters only hurt all-day commuters. Yet evening clinic aides and restaurant dishwashers work four- to eight-hour shifts and cannot run outside every two hours to feed a meter—nor can they afford $35 tickets on minimum wage."*`;

  // Lesson 3: ss-fact-opinion
  const millbrookBoardQuote = `**Practice civic testimony (invented): Millbrook School Board Hearing**

A speaker at Tuesday's hearing stated: *"Undoubtedly, extending the school day by 30 minutes is the worst policy in county history. Last Tuesday, three buses arrived ten minutes late at Maple Elementary."*`;

  const millbrookEveningTable = `**Practice civic data (invented): Millbrook Adult Learning Center Attendance**

| Term | Free on-site childcare offered? | Enrolled adults | Mean weekly attendance (%) | Certificates earned |
|---|---|---:|---:|---:|
| Fall 2023 | No | 84 | 62% | 39 |
| Spring 2024 | No | 88 | 64% | 42 |
| Fall 2024 | Yes (piloted) | 132 | 81% | 78 |
| Spring 2025 | Yes | 140 | 83% | 85 |`;

  // Lesson 4: ss-maps
  const riverbendMapSvg = F.fig(F.svg(500, 275, 'Practice thematic map of Riverbend County showing four districts, population density shading, legend, compass rose, and distance scale.',
    '<rect width="500" height="275" fill="#fff"/>' +
    '<text x="250" y="20" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1b2533">Riverbend County: Population Density (Practice Map)</text>' +
    '<rect x="20" y="38" width="275" height="64" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.8"/>' +
    '<text x="157" y="66" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1b2533">North Ridge</text>' +
    '<text x="157" y="84" font-size="11.5" text-anchor="middle" fill="#1b2533">60 / sq mi (Band 1)</text>' +
    '<rect x="20" y="102" width="120" height="86" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.8"/>' +
    '<text x="80" y="140" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1b2533">Pine Valley</text>' +
    '<text x="80" y="158" font-size="11.5" text-anchor="middle" fill="#1b2533">300 / sq mi (Band 3)</text>' +
    '<rect x="140" y="102" width="155" height="136" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.8"/>' +
    '<text x="217" y="164" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1b2533">Cedar Flats</text>' +
    '<text x="217" y="182" font-size="11.5" text-anchor="middle" fill="#1b2533">180 / sq mi (Band 2)</text>' +
    '<rect x="20" y="188" width="120" height="50" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.8"/>' +
    '<text x="80" y="209" font-size="12.5" font-weight="700" text-anchor="middle" fill="#fff">Harbor Point</text>' +
    '<text x="80" y="226" font-size="11.5" text-anchor="middle" fill="#fff">400 / sq mi (Band 4)</text>' +
    // Compass rose
    '<circle cx="455" cy="66" r="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>' +
    '<polygon points="455,46 450,64 460,64" fill="#1b2533"/>' +
    '<line x1="455" y1="64" x2="455" y2="82" stroke="#64748b" stroke-width="1.5"/>' +
    '<line x1="439" y1="66" x2="471" y2="66" stroke="#64748b" stroke-width="1.5"/>' +
    '<text x="455" y="42" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1b2533">N</text>' +
    '<text x="455" y="95" font-size="9.5" text-anchor="middle" fill="#475569">S</text>' +
    '<text x="431" y="70" font-size="9.5" text-anchor="end" fill="#475569">W</text>' +
    '<text x="479" y="70" font-size="9.5" text-anchor="start" fill="#475569">E</text>' +
    // Legend
    '<text x="315" y="116" font-size="12" font-weight="700" fill="#1b2533">Legend (people / sq mi)</text>' +
    '<rect x="315" y="126" width="16" height="14" fill="#dbeafe" stroke="#1e3a8a"/><text x="338" y="137" font-size="11.5" fill="#1b2533">Band 1: 0–99</text>' +
    '<rect x="315" y="148" width="16" height="14" fill="#93c5fd" stroke="#1e3a8a"/><text x="338" y="159" font-size="11.5" fill="#1b2533">Band 2: 100–199</text>' +
    '<rect x="315" y="170" width="16" height="14" fill="#60a5fa" stroke="#1e3a8a"/><text x="338" y="181" font-size="11.5" fill="#1b2533">Band 3: 200–299</text>' +
    '<rect x="315" y="192" width="16" height="14" fill="#1d4ed8" stroke="#1e3a8a"/><text x="338" y="203" font-size="11.5" fill="#1b2533">Band 4: 300+</text>' +
    // Scale bar
    '<line x1="20" y1="256" x2="120" y2="256" stroke="#1b2533" stroke-width="2.5"/>' +
    '<line x1="20" y1="250" x2="20" y2="262" stroke="#1b2533" stroke-width="2"/>' +
    '<line x1="70" y1="252" x2="70" y2="260" stroke="#1b2533" stroke-width="1.5"/>' +
    '<line x1="120" y1="250" x2="120" y2="262" stroke="#1b2533" stroke-width="2"/>' +
    '<text x="20" y="272" font-size="10.5" text-anchor="middle" fill="#475569">0</text>' +
    '<text x="70" y="272" font-size="10.5" text-anchor="middle" fill="#475569">5</text>' +
    '<text x="120" y="272" font-size="10.5" text-anchor="middle" fill="#475569">10 mi</text>' +
    '<text x="315" y="246" font-size="10.5" fill="#475569">Scale: 100 px = 10 miles</text>'
  ), 'Practice thematic map (invented): North Ridge (north), Pine Valley (west-central), Cedar Flats (east-central), and Harbor Point (southwest). Each district states its density in people per square mile.');

  const riverbendTable = `**Practice companion data (invented): Riverbend County Districts**

| District | Land area (sq mi) | Total population | Density (people / sq mi) |
|---|---:|---:|---:|
| North Ridge | 200 | 12,000 | 60 |
| Pine Valley | 50 | 15,000 | 300 |
| Cedar Flats | 100 | 18,000 | 180 |
| Harbor Point | 25 | 10,000 | 400 |`;

  const routeMapQuizSvg = F.fig(F.svg(460, 210, 'Practice route map showing Oakport, Milltown, Pinehaven, and Bayview with compass rose and distance scale.',
    '<rect width="460" height="210" fill="#f8fafc" stroke="#cbd5e1"/>' +
    '<text x="230" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">Coastal District Rail &amp; Port Map (Practice)</text>' +
    '<path d="M 30 165 Q 190 140 430 175" fill="none" stroke="#60a5fa" stroke-width="5"/>' +
    '<text x="230" y="190" font-size="10.5" font-style="italic" text-anchor="middle" fill="#1d4ed8">Bluewater Bay</text>' +
    '<line x1="90" y1="65" x2="210" y2="65" stroke="#334155" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<line x1="210" y1="65" x2="330" y2="125" stroke="#334155" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<circle cx="90" cy="65" r="6" fill="#c2410c"/><text x="90" y="52" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1b2533">Pinehaven</text>' +
    '<circle cx="210" cy="65" r="6" fill="#c2410c"/><text x="210" y="52" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1b2533">Milltown</text>' +
    '<circle cx="330" cy="125" r="6" fill="#c2410c"/><text x="342" y="129" font-size="11.5" font-weight="700" fill="#1b2533">Oakport</text>' +
    '<text x="150" y="82" font-size="10.5" text-anchor="middle" fill="#475569">2.0 in. on map</text>' +
    '<text x="255" y="110" font-size="10.5" text-anchor="end" fill="#475569">2.5 in. on map</text>' +
    // Compass
    '<text x="420" y="45" font-size="11" font-weight="700" text-anchor="middle" fill="#1b2533">N</text>' +
    '<line x1="420" y1="49" x2="420" y2="75" stroke="#1b2533" stroke-width="1.8"/>' +
    '<line x1="408" y1="62" x2="432" y2="62" stroke="#1b2533" stroke-width="1.8"/>' +
    '<text x="403" y="66" font-size="9.5" text-anchor="end" fill="#475569">W</text><text x="437" y="66" font-size="9.5" fill="#475569">E</text><text x="420" y="86" font-size="9.5" text-anchor="middle" fill="#475569">S</text>' +
    // Scale
    '<text x="30" y="135" font-size="11.5" font-weight="700" fill="#1b2533">Scale: 1 inch = 20 miles</text>'
  ), 'Practice route map: Pinehaven lies due west of Milltown (2.0 inches apart); Oakport lies southeast of Milltown (2.5 inches apart). Scale: 1 inch = 20 miles.');

  const wheatMapSvg = F.fig(F.svg(460, 215, 'Practice thematic map of Meadow County showing wheat harvest per acre across four townships.',
    '<rect width="460" height="215" fill="#fff"/>' +
    '<text x="230" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">Meadow County: 2024 Wheat Yield (Bushels / Acre)</text>' +
    '<rect x="25" y="38" width="130" height="75" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>' +
    '<text x="90" y="72" font-size="12" font-weight="700" text-anchor="middle" fill="#1b2533">North Hollow</text>' +
    '<text x="90" y="90" font-size="11" text-anchor="middle" fill="#1b2533">25 bu/acre</text>' +
    '<rect x="155" y="38" width="130" height="75" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>' +
    '<text x="220" y="72" font-size="12" font-weight="700" text-anchor="middle" fill="#1b2533">East Fork</text>' +
    '<text x="220" y="90" font-size="11" text-anchor="middle" fill="#1b2533">62 bu/acre</text>' +
    '<rect x="25" y="113" width="130" height="75" fill="#fcd34d" stroke="#92400e" stroke-width="1.5"/>' +
    '<text x="90" y="147" font-size="12" font-weight="700" text-anchor="middle" fill="#1b2533">West Plain</text>' +
    '<text x="90" y="165" font-size="11" text-anchor="middle" fill="#1b2533">44 bu/acre</text>' +
    '<rect x="155" y="113" width="130" height="75" fill="#b45309" stroke="#92400e" stroke-width="1.5"/>' +
    '<text x="220" y="147" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">South Creek</text>' +
    '<text x="220" y="165" font-size="11" text-anchor="middle" fill="#fff">78 bu/acre</text>' +
    '<text x="305" y="55" font-size="11.5" font-weight="700" fill="#1b2533">Legend (bu / acre)</text>' +
    '<rect x="305" y="66" width="14" height="12" fill="#fef3c7" stroke="#92400e"/><text x="325" y="76" font-size="11" fill="#1b2533">0–29 (Lightest)</text>' +
    '<rect x="305" y="86" width="14" height="12" fill="#fcd34d" stroke="#92400e"/><text x="325" y="96" font-size="11" fill="#1b2533">30–49</text>' +
    '<rect x="305" y="106" width="14" height="12" fill="#f59e0b" stroke="#92400e"/><text x="325" y="116" font-size="11" fill="#1b2533">50–69</text>' +
    '<rect x="305" y="126" width="14" height="12" fill="#b45309" stroke="#92400e"/><text x="325" y="136" font-size="11" fill="#1b2533">70+ (Darkest)</text>'
  ), 'Practice thematic map (2024 only): North Hollow (25 bu/acre), West Plain (44 bu/acre), East Fork (62 bu/acre), and South Creek (78 bu/acre). Total wheat acres per township are not shown.');

  const railTextPassage = `**Practice regional news note (invented): Coastal District Rail Washout**

*Port Chronicle, November 2024:* Heavy coastal storms washed out the single railroad bridge directly east of **Milltown** on Monday, suspending all freight trains heading southeast from Milltown to **Oakport** for three weeks. Trains running west between **Milltown** and **Pinehaven** remain open on schedule.`;

  const groupedWageTable = `**Practice workplace survey (invented): Daily Shift Travel Time (25 Workers)**

| Travel time interval (minutes) | Number of workers (frequency) | Cumulative workers |
|---|---:|---:|
| 0–14 minutes | 5 | 5 |
| 15–29 minutes | 9 | 14 |
| 30–44 minutes | 7 | 21 |
| 45–59 minutes | 4 | 25 |`;

  // Lesson 5: ss-data
  const turnoutLineChart = F.fig(F.lineChart({
    title: 'Practice Data: Oakridge Voter Turnout (2012–2024)',
    labels: ['2012', '2016', '2020', '2024'],
    values: [52, 58, 69, 64],
    ymin: 0, ymax: 80, ystep: 20,
    ylabel: 'Turnout (%)', xlabel: 'Election year',
    colorTrend: true, steepest: 1,
    notes: [
      { i: 1, text: '+11 pts', dx: -16, dy: -8, anchor: 'end', color: '#15803d' },
      { i: 2, text: '−5 pts', dx: 8, dy: -10, anchor: 'start', color: '#ea580c' }
    ]
  }), 'Practice data: share of registered Oakridge voters casting ballots rose from 52% (2012) to 58% (2016) and 69% (2020), then slipped to 64% (2024).');

  const truncatedLibraryChart = F.fig(F.lineChart({
    title: 'Handout 1: Weekly Library Visits (Truncated Axis)',
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    values: [960, 975, 985, 995],
    ymin: 950, ymax: 1000, ystep: 10,
    ylabel: 'Visits', xlabel: 'Month',
    width: 420, height: 230
  }), 'Practice misleading chart: visits grew only from 960 to 995 (under 4%), but starting the vertical axis at 950 makes the line look dramatically steep.');

  const twoBudgetPies = F.row(
    F.fig(F.pieChart({
      title: 'Oakridge Budget ($2 Million Total)',
      width: 380, height: 230,
      slices: [
        { label: 'Schools', pct: 45 },
        { label: 'Roads', pct: 30 },
        { label: 'Parks & Fire', pct: 25 }
      ]
    }), 'Practice data: Oakridge spends 30% of $2 million on roads ($0.6 million).'),
    F.fig(F.pieChart({
      title: 'Pineville Budget ($10 Million Total)',
      width: 380, height: 230,
      slices: [
        { label: 'Schools', pct: 50 },
        { label: 'Parks & Fire', pct: 30 },
        { label: 'Roads', pct: 20 }
      ]
    }), 'Practice data: Pineville spends 20% of $10 million on roads ($2.0 million).')
  );

  const budgetBridgeCartoon = F.fig(F.svg(500, 270, 'Original political cartoon titled The Budget Bridge: two officials cut a ribbon on a half-built bridge labeled Promises while Actual Funding is a tiny pile of boards and a gap labeled Rising Costs blocks City Services.',
    '<rect width="500" height="270" fill="#fffbeb" stroke="#1b2533" stroke-width="1.5"/>' +
    '<text x="250" y="22" font-size="14" font-weight="700" text-anchor="middle" fill="#1b2533">Political Cartoon: "The Budget Bridge"</text>' +
    // Left and right cliffs
    '<rect x="10" y="155" width="115" height="90" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="67" y="196" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1b2533">TAX REVENUE</text>' +
    '<rect x="380" y="155" width="110" height="90" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="435" y="196" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1b2533">CITY SERVICES</text>' +
    // River gap
    '<rect x="125" y="195" width="255" height="50" fill="#93c5fd"/>' +
    '<text x="252" y="225" font-size="12" font-weight="700" text-anchor="middle" fill="#1e3a8a">GAP: RISING COSTS</text>' +
    // Half bridge
    '<rect x="115" y="142" width="155" height="16" fill="#92400e" stroke="#1b2533" stroke-width="1.4"/>' +
    '<text x="192" y="154" font-size="10.5" font-weight="700" text-anchor="middle" fill="#fff">PROMISES</text>' +
    // Tiny wood pile
    '<rect x="22" y="136" width="46" height="16" fill="#d97706" stroke="#1b2533" stroke-width="1"/>' +
    '<text x="45" y="128" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1b2533">ACTUAL FUNDING</text>' +
    // Official cutting ribbon
    '<circle cx="242" cy="108" r="9" fill="#fde68a" stroke="#1b2533" stroke-width="1.4"/>' +
    '<rect x="234" y="117" width="16" height="25" fill="#1e3a8a"/>' +
    '<line x1="252" y1="126" x2="270" y2="120" stroke="#b91c1c" stroke-width="2.5"/>' +
    '<text x="242" y="92" font-size="10" font-weight="700" text-anchor="middle" fill="#1b2533">Official</text>' +
    // Commuter looking at gap
    '<circle cx="155" cy="112" r="8" fill="#fde68a" stroke="#1b2533" stroke-width="1.4"/>' +
    '<rect x="148" y="120" width="14" height="22" fill="#475569"/>' +
    '<text x="155" y="98" font-size="10" font-weight="700" text-anchor="middle" fill="#1b2533">Commuter</text>' +
    '<text x="250" y="262" font-size="11.5" font-style="italic" font-weight="700" text-anchor="middle" fill="#1b2533">Caption: "Grand opening—just watch that last step!"</text>'
  ), 'Original practice cartoon: A half-built bridge labeled "Promises" stretches from "Tax Revenue" partway over a river labeled "Gap: Rising Costs," stopping far short of "City Services." A tiny stack of boards on shore is labeled "Actual Funding," while an official cuts a ribbon as a commuter stares at the drop.');

  const umbrellaCartoonQuiz = F.fig(F.svg(460, 245, 'Original political cartoon: a tiny umbrella labeled $15 Tax Credit stands over a house drenched by heavy rain labeled Rising Rent and Groceries.',
    '<rect width="460" height="245" fill="#f1f5f9" stroke="#1b2533" stroke-width="1.5"/>' +
    '<text x="230" y="22" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1b2533">Political Cartoon: "Total Protection"</text>' +
    // Rain lines
    '<line x1="80" y1="45" x2="70" y2="195" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<line x1="145" y1="45" x2="135" y2="195" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<line x1="315" y1="45" x2="305" y2="195" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<line x1="380" y1="45" x2="370" y2="195" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<text x="230" y="48" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e3a8a">STORM: RISING RENT &amp; GROCERIES</text>' +
    // House
    '<rect x="175" y="135" width="110" height="65" fill="#fed7aa" stroke="#1b2533" stroke-width="1.5"/>' +
    '<polygon points="165,135 230,98 295,135" fill="#c2410c" stroke="#1b2533" stroke-width="1.5"/>' +
    '<text x="230" y="172" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1b2533">FAMILY BUDGET</text>' +
    // Tiny umbrella
    '<path d="M 205 84 Q 230 64 255 84 Z" fill="#16a34a" stroke="#1b2533" stroke-width="1.4"/>' +
    '<line x1="230" y1="84" x2="230" y2="100" stroke="#1b2533" stroke-width="2"/>' +
    '<text x="315" y="80" font-size="10.5" font-weight="700" fill="#15803d">"$15 TAX CREDIT"</text>' +
    '<line x1="258" y1="78" x2="288" y2="78" stroke="#15803d" stroke-width="1.2"/>' +
    '<text x="230" y="232" font-size="11.5" font-style="italic" font-weight="700" text-anchor="middle" fill="#1b2533">Caption: "Don\'t worry—you\'re completely covered!"</text>'
  ), 'Original practice cartoon: Heavy rain labeled "Storm: Rising Rent & Groceries" pours over a large house labeled "Family Budget," while a tiny umbrella labeled "$15 Tax Credit" sits above the peak of the roof. Caption reads: "Don\'t worry—you\'re completely covered!"');

  const transitBars = F.fig(F.compareBars({
    title: 'Practice Data: Riverton Commuter Survey',
    label: 'Riverton commuters by travel mode',
    max: 70,
    width: 440,
    labelWidth: 110,
    rows: [
      { label: 'Drive alone', value: 58, color: '#2563eb', text: '58%' },
      { label: 'Public bus', value: 22, color: '#16a34a', text: '22%' },
      { label: 'Carpool', value: 12, color: '#ea580c', text: '12%' },
      { label: 'Walk / bike', value: 8, color: '#7c3aed', text: '8%' }
    ]
  }), 'Practice data: share of surveyed Riverton commuters using each primary travel mode (totals 100%).');

  // Lesson 6: ss-cause
  const suffrageTimeline = F.fig(F.svg(520, 185, 'Historical timeline of U.S. women suffrage milestones from 1848 to 1920.',
    '<rect width="520" height="185" fill="#fff"/>' +
    '<text x="260" y="20" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1b2533">U.S. Women\'s Suffrage Milestones (1848–1920)</text>' +
    '<line x1="35" y1="95" x2="485" y2="95" stroke="#1f2937" stroke-width="2.5"/>' +
    // 1848 (x=50, below)
    '<circle cx="50" cy="95" r="5.5" fill="#2563eb" stroke="#fff" stroke-width="1.5"/>' +
    '<line x1="50" y1="101" x2="50" y2="128" stroke="#2563eb" stroke-width="1.5"/>' +
    '<text x="50" y="142" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563eb">1848</text>' +
    '<text x="50" y="156" font-size="10" text-anchor="middle" fill="#1b2533">Seneca Falls</text>' +
    '<text x="50" y="168" font-size="10" text-anchor="middle" fill="#1b2533">Convention</text>' +
    // 1869 (x=172, above)
    '<circle cx="172" cy="95" r="5.5" fill="#15803d" stroke="#fff" stroke-width="1.5"/>' +
    '<line x1="172" y1="89" x2="172" y2="62" stroke="#15803d" stroke-width="1.5"/>' +
    '<text x="172" y="42" font-size="11.5" font-weight="700" text-anchor="middle" fill="#15803d">1869</text>' +
    '<text x="172" y="55" font-size="10" text-anchor="middle" fill="#1b2533">Wyoming Territory grants vote</text>' +
    // 1878 (x=225, below)
    '<circle cx="225" cy="95" r="5.5" fill="#ea580c" stroke="#fff" stroke-width="1.5"/>' +
    '<line x1="225" y1="101" x2="225" y2="128" stroke="#ea580c" stroke-width="1.5"/>' +
    '<text x="225" y="142" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ea580c">1878</text>' +
    '<text x="225" y="156" font-size="10" text-anchor="middle" fill="#1b2533">Suffrage amendment</text>' +
    '<text x="225" y="168" font-size="10" text-anchor="middle" fill="#1b2533">first introduced</text>' +
    // 1920 (x=470, above)
    '<circle cx="470" cy="95" r="5.5" fill="#7c3aed" stroke="#fff" stroke-width="1.5"/>' +
    '<line x1="470" y1="89" x2="470" y2="62" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<text x="470" y="42" font-size="11.5" font-weight="700" text-anchor="middle" fill="#7c3aed">1920</text>' +
    '<text x="470" y="55" font-size="10" text-anchor="middle" fill="#1b2533">19th Amendment ratified</text>'
  ), 'Historical timeline: Seneca Falls Convention (1848), Wyoming Territory women\'s suffrage (1869), federal suffrage amendment introduced in Congress (1878), and 19th Amendment ratified (1920).');

  const oakridgeParksReport = `**Practice civic summary (invented): Oakridge Neighborhoods**

A city planner compared 12 Oakridge neighborhoods and noted that neighborhoods with more than three public parks also had higher median home prices. A local flyer concluded: *"Building a neighborhood park forces existing home values upward."* Meanwhile, another flyer noted that one week after the city painted a crosswalk on Elm Street, a new bakery opened on the corner, claiming *"the crosswalk caused the bakery to open."*`;

  /* ======================================================================
     LESSON 1: ss-sources — Primary and Secondary Sources (15m)
     ====================================================================== */
  const sSrcType = 'Distinguish primary and secondary sources';
  const sSrcMatch = 'Select credible, relevant sources';
  const sSrcClaim = 'Separate quoted voices from author claims';
  const sSrcVisual = 'Evaluate visual primary sources and their limitations';

  L({
    id: 'ss-sources',
    guided: true,
    objectives: [
      'Tell firsthand primary sources from later secondary accounts',
      'Use date, author, audience, and purpose to judge credibility and relevance',
      'Match a civic or historical question to the strongest evidence without confusing a quoted view for an author\'s conclusion',
      'Evaluate visual primary sources—photographs, propaganda posters, and works of art—for audience, message, staging, and limitations'
    ],
    examples: {
      [sSrcType]: 'Primary versus secondary sources',
      [sSrcMatch]: 'Matching a source to the question',
      [sSrcClaim]: 'Reading sources in context',
      [sSrcVisual]: 'Visual primary sources: photos, posters, and art'
    },
    body: `
      **Quick check** · Read this historical record header: *"Minutes of the Oakridge Town Council, October 12, 1954: Motion passed 5–2 to build a brick school on Pine Street."* When was this record created, and who wrote it?

      :::solution Check your answer
      It was created on **October 12, 1954**, by the **Oakridge Town Council** (its clerk) at the time the vote took place—making it a firsthand record of the decision.
      :::

      Imagine you are attending an Oakridge meeting about cutting a late bus route. In your packet sit a 2024 rider's letter saying *"the 6:15 p.m. bus is always standing room only,"* an automated 2024 boarding count table, the transit board's vote minutes, and a 2025 college history blog summarizing twenty years of local transit. Before deciding whether ridership justified keeping the bus, predict which single document directly measures how many people actually rode that bus across 2024.

      :::solution Check your prediction
      The **automated 2024 boarding count table** directly measures route-wide ridership across the whole year. The rider's letter captures one person's experience, the minutes document the vote itself, and the blog is a later overview. Let's check why each source plays a different job.
      :::

      If you watch the video, listen for how a secondary source can quote a primary source without making that primary speaker's opinion an established fact.

      {{video}}

      ## Primary versus secondary sources

      A **primary source** is a record created at the time of an event by someone who experienced or took part in it—such as a letter, speech, diary, meeting minutes, photograph, or law. A **secondary source** is an account written later by someone who did not witness the event and instead analyzes or summarizes primary sources, such as a textbook, biography, or history article. Knowing which type you are reading keeps you from treating a later summary as firsthand proof or treating one eyewitness's diary as the whole story.

      Why check *when* a source was created before trusting it? Because a 1776 declaration shows what founders argued in 1776, while a 2020 essay interprets how those ideas changed later laws.

      | Source type | Created when? | Examples | What it does best |
      |---|---|---|---|
      | **Primary source** | During or right after the event | *Declaration of Independence (1776)*, council minutes, 1930s farm diary, automated ridership logs | Shows direct words, official actions, or immediate observations |
      | **Secondary source** | Later, looking back | History textbook, biography, 2025 transit history blog | Combines multiple records to explain patterns and long-term impact |

      {{check:0}}

      ## Matching a source to the question

      **Relevance** means how directly a source answers the specific question being asked, while **credibility** is how trustworthy and accurate the source is for that question. A primary source is not automatically accurate or unbiased—an advocate writing a passionate letter may exaggerate, whereas official measurements or neutral records answer factual questions much better.

      Why let the *question* choose the source? Because the best source for *"Did the board vote to cut the route?"* is not the best source for *"How many riders rode the bus each night?"*

      > ${oakridgePacket}

      :::example Selecting the right Oakridge source
      Suppose a researcher asks: *"How many passengers typically rode the 6:15 p.m. Route 4 bus in 2024?"*
      - **Document A (Rider Letter)** is a primary source, but it reflects one rider's impression on three nights a week—and *always* is easy to overstate.
      - **Document B (Boarding Report)** is also a primary record, and its automated counts across 260 runs directly measure the route-wide average (11.4 riders).
      Document B wins because it is both firsthand and directly measures the exact question.
      :::

      {{check:1}}

      ## Reading sources in context

      **Historical context** is the time, place, audience, and purpose surrounding a source when it was created. Checking context prevents one of the most common GED traps: **mistaking a quoted primary source inside a secondary essay for the secondary author's own belief or proven fact.**

      Why read the sentences *around* a quotation? Because historians often quote a biased statement from the past precisely so they can test it against other records and show where it fell short.

      > ${factoryEssayQuote}

      In that excerpt, the claim that *"Our twelve-hour schedule keeps young hands disciplined and healthy"* belongs to the **1846 mill owner**, who had a financial reason to defend long shifts. Historian Elena Vance is not agreeing with it—she immediately pairs it with hospital logs showing rising illness.

      {{check:2}}

      ## Visual primary sources: photos, posters, and art

      **Visual primary sources** are images created during an event—including **historical photographs**, **propaganda posters**, and **works of art** (such as paintings, murals, or political prints). Just like letters or speeches, images carry a creator's point of view, **intended audience**, and **message**, so they must be tested for **staging** and **limitations** rather than accepted as complete neutral proof.

      Why question even a camera photograph or famous historical painting? A photographer chooses what to include or crop out and may ask subjects to pose; a propaganda poster aims to persuade rather than measure public compliance; and a painter—especially one painting decades later—uses artistic drama to honor heroes rather than document exact battle details.

      | Visual primary source | What it shows best | Key questions & limitations |
      |---|---|---|
      | **Historical photograph** | Clothing, tools, settings, and visible conditions of the moment | Was the scene **posed or candid**? What happened **outside the camera frame**? |
      | **Propaganda poster** | What officials or groups wanted the public to **feel or do** | Shows a campaign's **message and target audience**, not whether citizens actually obeyed |
      | **Work of art (painting/print)** | Cultural ideals, values, and how an event was dramatized | Watch the **date**: a painting created years later is a secondary interpretation, and contemporary art still uses symbolic exaggeration |

      ${conservationPosterSvg}

      :::example Evaluating a wartime-style carpool poster
      Look at the practice poster above. It is a **primary visual source** showing how a wartime transport board tried to persuade factory workers (**audience**) to carpool and conserve fuel and rubber (**message**). However, the poster alone **cannot prove** how many commuters actually formed carpools—you would need factory parking counts or fuel sales logs to measure real behavior.
      :::

      {{check:4}}

      ## Back to the Oakridge bus packet

      Return to the full Oakridge bus packet above and use source type, credibility, and context to evaluate all four documents together.

      {{check:3}}
    `,
    checks: [
      {
        type: 'drag', skill: sSrcType,
        stem: 'Drag each record into **Primary Source** or **Secondary Source**.',
        items: [
          'The Declaration of Independence, signed in July 1776',
          'A 2024 textbook chapter summarizing causes of the American Revolution',
          'A 1934 Oklahoma farmer\'s diary describing a dust storm',
          'A 2025 college blog reviewing twenty years of Oakridge bus changes'
        ],
        targets: [
          { label: 'Primary Source', answer: [0, 2] },
          { label: 'Secondary Source', answer: [1, 3] }
        ],
        hint: 'Ask whether the record was created during the event by a participant or written later looking back.',
        explain: 'The 1776 Declaration and the 1934 diary were created **at the time** by participants, so they are **primary sources**. The 2024 textbook chapter and 2025 blog look back later to summarize earlier events, making them **secondary sources**.'
      },
      {
        type: 'mc', skill: sSrcMatch, contextInLesson: true, stimulus: oakridgePacket,
        stem: 'Which document from the Oakridge packet provides the strongest evidence to establish **whether the transit board formally approved the evening service reduction**?',
        choices: [
          'Document A (the rider\'s letter to the Oakridge Gazette)',
          'Document C (the November 12, 2024 transit authority minutes)',
          'Document B (the 2024 automated boarding count report)',
          'Document D (the 2025 college history blog)'
        ],
        answer: 1,
        hint: 'Look for the official record of the board\'s vote.',
        coach: [
          'A rider\'s letter in October expresses concern before the vote—does it record the official decision?',
          null,
          'Boarding counts measure how many people rode, not whether a motion passed.',
          'A blog written later summarizes trends, whereas an official record logs the exact vote.'
        ],
        explain: '**Document C** consists of official meeting minutes recording the 4–1 vote on November 12, 2024. Boarding counts measure ridership, and the letter captures one rider\'s perspective.'
      },
      {
        type: 'mc', skill: sSrcClaim, contextInLesson: true, stimulus: factoryEssayQuote,
        stem: 'A student read Dr. Vance\'s essay and concluded: *"Dr. Vance argues that twelve-hour mill shifts kept young workers healthy."* Why is that student mistaken?',
        choices: [
          'Hospital logs in 1846 were written only by factory owners.',
          'The 1846 mill owner\'s letter is a secondary source written a century later.',
          'Dr. Vance never mentions how many hours mill workers worked per day.',
          'Dr. Vance is quoting an 1846 mill owner\'s defense and immediately contrasts it with hospital illness logs.'
        ],
        answer: 3,
        hint: 'Check who spoke the quoted words and what sentence follows the quotation.',
        coach: [
          'Nothing in the excerpt says factory owners wrote the hospital logs.',
          'An 1846 letter written by a participant at the time is a primary source, not a secondary one.',
          'Look closely at the quote—it explicitly says "twelve-hour schedule." Who said it?',
          null
        ],
        explain: 'The quoted claim belongs to the **1846 mill owner**, not Dr. Vance. She cites hospital logs right afterward to show rising lung illness—contradicting the owner\'s claim.'
      },
      {
        type: 'mc', skill: sSrcMatch, contextInLesson: true, stimulus: oakridgePacket,
        stem: 'Why is **Document A** (the rider\'s letter) less reliable than **Document B** (the boarding report) for determining the typical number of evening riders across the whole year?',
        choices: [
          'Document A reflects one rider\'s personal impression on three nights a week rather than systematic counts across 260 runs.',
          'Document A is a secondary source written many years after the bus route closed.',
          'Document A was written by the transit board chair to defend the budget.',
          'Document B is more trustworthy only because it uses shorter sentences.'
        ],
        answer: 0,
        hint: 'Compare what one commuter observes on selected nights with automated counts over 260 weekday runs.',
        coach: [
          null,
          'Check the date: October 4, 2024 is contemporary with the 2024 bus service, so it is a primary source.',
          'Check the signature: Document A was written by rider M. Patel, not the transit board chair.',
          'Sentence length does not determine credibility; systematic measurement across 260 runs does.'
        ],
        explain: 'Both Document A and Document B are 2024 primary sources, but **Document A** only reports one commuter\'s experience on some nights, while **Document B** counts passengers across 260 runs.'
      },
      {
        type: 'mc', skill: sSrcVisual, contextInLesson: true, stimulus: conservationPosterSvg,
        stem: 'What can a historian reliably establish from the practice **"Save Fuel! Share the Ride!"** poster, and what is its main limitation?',
        choices: [
          'It shows the board\'s persuasive campaign message to factory commuters, but cannot prove how many workers actually carpooled.',
          'It proves that 100% of factory workers stopped driving alone in 1943.',
          'It is a secondary source written fifty years after World War II.',
          'It provides an exact count of gallons of gasoline sold at county stations.'
        ],
        answer: 0,
        hint: 'Ask whether a persuasion poster measures actual behavior or only shows what organizers urged people to do.',
        coach: [
          null,
          'A persuasive poster urges action; it never proves everyone obeyed it.',
          'The sample represents a 1943 wartime campaign issued during the event (primary).',
          'No gasoline sales counts appear on the poster.'
        ],
        explain: 'Propaganda posters reliably document the **creator\'s message and target audience**, but cannot establish **how widely the public followed the campaign** without independent records.'
      }
    ],
    keyPoints: [
      'Primary sources are created at the time of an event; secondary sources analyze or summarize events afterward.',
      'Firsthand does not automatically mean unbiased or complete—match credibility and measurement to the question.',
      'Always check who is speaking inside a quotation: a secondary author often quotes a view in order to question or test it.',
      'Evaluate visual primary sources—photographs, propaganda posters, and artwork—for creator, audience, message, staging, and what lies outside the frame.',
      'Check date, author, audience, and purpose before deciding what a document can prove.'
    ],
    quiz: [
      {
        type: 'mc', skill: sSrcType, followUp: true,
        prediction: 'Before looking at the choices, decide which of the two records below is a primary source from 1776 and what it reveals.',
        predictionHint: 'Check the date and authorship of each item.',
        stimulus: `${declarationExcerpt}\n\n**Secondary overview:** In *Founding Arguments* (2019), historian R. Alvarez explains how colonial pamphlets and the 1776 Declaration shifted public support toward independence.`,
        stem: 'How should a historian classify the two texts above?',
        choices: [
          'The Declaration excerpt is a secondary source because it states general principles.',
          'Alvarez\'s book is a primary source because it cites colonial pamphlets.',
          'The Declaration excerpt is a primary source from 1776, and Alvarez\'s 2019 book is a secondary source.',
          'Both texts are primary sources because both discuss the year 1776.'
        ],
        answer: 2,
        hint: 'Compare when each text was written and whether its author took part in 1776 events.',
        coach: [
          'The Declaration was adopted in July 1776 by the Continental Congress itself.',
          'Citing primary sources makes a later book a secondary source, not a primary one.',
          null,
          'Discussing 1776 from the year 2019 does not make a modern book a primary source.'
        ],
        explain: 'The **Declaration of Independence (1776)** is a primary document produced during the Revolution. Alvarez\'s **2019 book** looks back and analyzes it, making it a secondary source.'
      },
      {
        type: 'mc', skill: sSrcMatch, followUp: true,
        stimulus: `**Practice civic records (invented): Cedarville Library Roof Repair**\n\n- **Record 1:** *Cedarville Building Inspector Report (May 2024):* "Roof trusses above the children's wing show water rot; temporary shoring installed."\n- **Record 2:** *Editorial in Cedarville Weekly (June 2024):* "The library roof has looked fine from the street for years; closing the building is an unnecessary overreaction."`,
        stem: 'A citizen wants to know whether the library roof actually had structural water damage in May 2024. Which record is stronger evidence, and why?',
        choices: [
          'Record 2, because looking at a building from the street is faster than an inspection.',
          'Record 2, because newspaper editorials speak for the whole community.',
          'Record 1, because an official inspector examined the interior trusses firsthand.',
          'Neither record, because both were written in 2024.'
        ],
        answer: 2,
        hint: 'Which writer actually inspected the roof trusses rather than glancing from the street?',
        coach: [
          'Convenience does not make street-level observation better evidence of interior truss rot.',
          'An editorial offers an opinion based only on street appearance, not an engineering check.',
          null,
          'Records from 2024 are timely for a 2024 structural question; compare their methods.'
        ],
        explain: '**Record 1** comes from a trained building inspector who examined the trusses directly, whereas Record 2 only states an editorial writer\'s impression from the street.'
      },
      {
        type: 'mc', skill: sSrcClaim, followUp: true,
        stimulus: `**Historical textbook note (for practice):** In a 2021 history article on westward railroads, Prof. S. Kim writes that federal land grants spurred rapid track building across the Plains. Kim quotes an 1868 railroad brochure boasting: *"Every mile of rail turns barren desert into instant wealth for every settler."* Kim then examines county tax records showing that many small farmers struggled with high shipping fees and drought.`,
        stem: 'What is Prof. Kim\'s purpose in quoting the 1868 railroad brochure?',
        choices: [
          'To show the optimistic sales pitch railroads used, before testing it against tax records',
          'To prove that every settler became wealthy as soon as tracks arrived',
          'To replace modern research with a primary advertisement',
          'To argue that county tax records from the 1860s are unreliable'
        ],
        answer: 0,
        hint: 'Notice the contrast between the brochure\'s boast and the county tax records in the next sentence.',
        coach: [
          null,
          'Look at the final sentence—do county tax records agree with "instant wealth for every settler"?',
          'Kim blends both sources to evaluate the claim, not to rely solely on an ad.',
          'Kim uses the tax records to check the brochure, not to dismiss the tax records.'
        ],
        explain: 'Prof. Kim quotes the **1868 brochure** to illustrate promotional claims of the era and immediately contrasts that pitch with county tax evidence showing farmers\' struggles.'
      },
      {
        type: 'mc', skill: sSrcMatch,
        stimulus: 'A researcher is studying how ordinary soldiers felt about daily rations during the U.S. Civil War (1861–1865). Four sources sit in an archive.',
        stem: 'Which source would provide the most direct evidence for the researcher\'s specific question?',
        choices: [
          'A 1995 documentary film about Civil War battle tactics',
          'A 2010 encyclopedia entry on Abraham Lincoln\'s cabinet',
          'An 1864 federal budget summary listing total army spending',
          'A collection of letters written by infantry soldiers to their families in 1863'
        ],
        answer: 3,
        hint: 'Look for a source created at the time by the people whose feelings the question asks about.',
        coach: [
          'A 1995 film about battle tactics is secondary and does not focus on soldiers\' feelings about food.',
          'An encyclopedia article about cabinet politics is neither firsthand nor about rations.',
          'Total spending numbers show money spent, not how soldiers felt about their meals.',
          null
        ],
        explain: '**1863 letters written by soldiers** are primary sources directly recording how ordinary troops experienced and felt about daily rations.'
      },
      {
        type: 'dropdown', skill: sSrcType,
        stimulus: 'In 1936, a federal photographer took portraits of migrant farm families in California. In 2018, a museum curator wrote an exhibit essay explaining how those photographs shaped New Deal relief debates.',
        stem: 'The 1936 photograph is a [[0]], while the curator\'s 2018 essay is a [[1]].',
        blanks: [
          { options: ['primary source', 'secondary source'], answer: 0 },
          { options: ['primary source', 'secondary source'], answer: 1 }
        ],
        hint: 'Match each record to whether it was created during the 1930s event or later.',
        explain: 'The **1936 photograph** was captured during the Great Depression (primary source). The **2018 museum essay** analyzes its impact decades later (secondary source).'
      },
      {
        type: 'mc', skill: sSrcClaim,
        stimulus: `**Practice civic report (invented):** In a 2025 report on water safety, engineer L. Gomez writes: *"Last summer's drought lowered reservoir levels by 18%. One commenter at the June forum claimed, 'Tap water is unsafe because the city stopped testing it.' However, state lab logs posted weekly from May through September show 100% of required tests were completed on schedule."*`,
        stem: 'According to the passage, which statement is accurate?',
        choices: [
          'Gomez agrees that the city stopped testing tap water during the summer.',
          'The quote about stopped testing comes from a forum commenter and is contradicted by state lab logs.',
          'State lab logs confirm that reservoir levels rose 18% during the summer.',
          'The forum commenter cited state lab logs to support the complaint.'
        ],
        answer: 1,
        hint: 'Trace who made the claim inside single quotes and what "However" introduces.',
        coach: [
          'Read after "However"—Gomez cites state lab logs showing tests were completed.',
          null,
          'Reservoir levels lowered by 18%, not rose.',
          'The state lab logs contradict the commenter; the commenter did not cite them.'
        ],
        explain: 'Gomez attributes the claim to a **forum commenter** and immediately refutes it using weekly **state lab logs**.'
      },
      {
        type: 'mc', skill: sSrcVisual, followUp: true,
        stimulus: '**Visual source summary (for practice):** In **1936**, a government agency photographer took a photograph showing smiling families outside a tidy new camp cabin in California. Accompanying field notes by the photographer reveal that three other tents in the camp had flooded the night before and were kept outside the camera frame.',
        stem: 'Why do the photographer\'s field notes matter when evaluating the 1936 photograph as historical evidence?',
        choices: [
          'They prove the 1936 photograph is a secondary source.',
          'They reveal framing and staging choices showing that one tidy photograph can omit harsh living conditions outside the frame.',
          'They show that photographs never count as primary sources.',
          'They prove no families actually lived in the camp.'
        ],
        answer: 1,
        hint: 'Ask what comparing the camera frame with the field notes shows about *selection and staging*.',
        coach: [
          'A photo taken at the time in 1936 is still a primary source.',
          null,
          'Photographs created during an event are visual primary sources—just selective ones.',
          'The notes confirm families were there, including in flooded tents nearby.'
        ],
        explain: 'Even real primary photographs reflect **framing and staging choices**—what the photographer chose to include or leave out of the frame.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sSrcType,
        stimulus: 'In 1863, President Abraham Lincoln delivered the Gettysburg Address at a cemetery dedication. In 2005, a historian published a book analyzing how audiences reacted to Lincoln\'s word choices.',
        stem: 'Which statement correctly classifies these two items?',
        choices: [
          'Both are primary sources because both relate to the Gettysburg Address.',
          'Both are secondary sources because both were published for the public.',
          'The 2005 book is a primary source because it studies historical audiences.',
          'The 1863 speech is a primary source, and the 2005 book is a secondary source.'
        ],
        answer: 3,
        hint: 'Check which item was created at the 1863 ceremony and which analyzes it later.',
        coach: [
          'A book written in 2005 is looking back more than 140 years later.',
          'The speech was delivered live in 1863—not a later summary.',
          'Studying past events from 2005 makes the book a secondary analysis.',
          null
        ],
        explain: 'Lincoln\'s **1863 speech** is a primary source from the event itself; the **2005 book** analyzing reactions to it is a secondary source.'
      },
      {
        type: 'mc', skill: sSrcType,
        stimulus: 'While researching a 1922 local flood in fictional Valley Forge Creek, a student finds four items in the town archive.',
        stem: 'Which item is a **secondary source**?',
        choices: [
          'A photograph taken from Main Street Bridge in October 1922',
          'A 1998 town centennial booklet summarizing the 1922 flood and later levee repairs',
          'A 1922 county engineer\'s damage map drawn two days after the flood',
          'A handwritten October 1922 diary entry by a shopkeeper sweeping mud out of her store'
        ],
        answer: 1,
        hint: 'Look for the item created decades after 1922 that summarizes what happened.',
        coach: [
          'A photograph taken during the 1922 flood is a primary visual record.',
          null,
          'A damage map drawn two days after the flood by a county engineer is a primary source.',
          'A 1922 diary by someone experiencing the flood is a primary source.'
        ],
        explain: 'The **1998 centennial booklet** was written 76 years later to summarize earlier events, making it a secondary source.'
      },
      {
        type: 'mc', skill: sSrcMatch,
        stimulus: 'Practice civic records (invented): A journalist wants to verify the exact date and final vote count when the Westfield School Board adopted a new start-time policy in 2023.',
        stem: 'Which source best answers this question?',
        choices: [
          'A 2025 regional education magazine essay on teen sleep habits',
          'A parent\'s 2024 social media post praising the later start time',
          'Official 2023 Westfield School Board meeting minutes recording motions and roll-call votes',
          'An undated campaign flyer promising to review school bus routes'
        ],
        answer: 2,
        hint: 'Which source officially records the date and roll-call vote of a public board?',
        coach: [
          'A regional essay on sleep habits does not document Westfield\'s specific vote.',
          'A parent\'s post in 2024 shares an opinion and may not have the exact roll-call vote.',
          null,
          'An undated campaign flyer states a future promise, not an adopted vote.'
        ],
        explain: '**Official meeting minutes** directly document the date, motion text, and exact roll-call vote count.'
      },
      {
        type: 'mc', skill: sSrcMatch,
        stimulus: 'Practice civic records (invented): Two sources describe a 1968 factory strike in fictional Harbor City. Source 1 is a union pamphlet printed during the strike urging workers to hold the line. Source 2 is a 2015 labor history book comparing union pamphlets, company payroll ledgers, and city police logs.',
        stem: 'Why would a student studying the **perspectives of striking workers in 1968** still value Source 1 despite its persuasive bias?',
        choices: [
          'Because Source 1 directly shows what demands and arguments strikers wanted the public to hear in 1968',
          'Because persuasive pamphlets are always completely accurate about company profits',
          'Because Source 2 contains no information from 1968',
          'Because primary sources never leave out any facts'
        ],
        answer: 0,
        hint: 'Think about what a biased primary pamphlet reveals when the question asks about workers\' *perspectives*.',
        coach: [
          null,
          'A strike pamphlet is an advocacy piece, not an audited financial statement.',
          'Source 2 draws on multiple 1968 records; it simply analyzes them from 2015.',
          'Any single primary source can be selective or one-sided.'
        ],
        explain: 'Even when biased, a **1968 union pamphlet** directly preserves the strikers\' own goals, tone, and arguments at that historical moment.'
      },
      {
        type: 'mc', skill: sSrcClaim,
        stimulus: 'Historical summary (for practice): In a 2017 study of colonial towns, Dr. M. Osei writes: *"A 1765 merchant\'s letter complained that the Stamp Act \'will ruin every honest shop within a month.\' Yet port customs ledgers from 1766 show overall goods imported into that harbor stayed steady until boycotts widened later."* ',
        stem: 'How does Dr. Osei treat the 1765 merchant\'s prediction?',
        choices: [
          'As a contemporary fear that was not fully borne out by 1766 port import ledgers',
          'As a proven historical fact that shops closed within a month',
          'As a secondary source written after 1766',
          'As evidence that port customs ledgers were forged'
        ],
        answer: 0,
        hint: 'Notice the transition word "Yet" right after the merchant\'s quotation.',
        coach: [
          null,
          'Read the next sentence: customs ledgers show imports stayed steady.',
          'A 1765 letter is a primary source, not a secondary one.',
          'Dr. Osei relies on the customs ledgers to check the letter, not to question them.'
        ],
        explain: 'Dr. Osei quotes the merchant to show contemporary alarm in 1765, then uses **1766 customs ledgers** to show imports did not immediately collapse.'
      },
      {
        type: 'mc', skill: sSrcClaim,
        stimulus: 'Practice civic summary (invented): A 2024 city housing report notes: *"A neighborhood flyer warned last fall that adding 40 townhomes on Oak Avenue would double elementary school crowding. Enrollment records from Oak Elementary this September show a net gain of just 6 students."* ',
        stem: 'Which statement accurately reflects the 2024 housing report?',
        choices: [
          'The report\'s author wrote the neighborhood flyer last fall.',
          'The report argues that enrollment records from Oak Elementary are inaccurate.',
          'The report quotes a neighborhood flyer\'s warning and contrasts it with actual September enrollment records.',
          'The report concludes that Oak Elementary\'s enrollment doubled.'
        ],
        answer: 2,
        hint: 'Separate what the neighborhood flyer predicted from what the housing report found in September.',
        coach: [
          'The housing report attributes the warning to a separate neighborhood flyer.',
          'The report uses the enrollment records as reliable evidence against the flyer\'s warning.',
          null,
          'Look at the second sentence: enrollment grew by just 6 students, nowhere near double.'
        ],
        explain: 'The report contrasts the **flyer\'s prediction** ("double crowding") with **September enrollment data** (just 6 additional students).'
      },
      {
        type: 'mc', skill: sSrcVisual,
        stimulus: '**Visual source comparison (historical context):** Emanuel Leutze painted *Washington Crossing the Delaware* in **1851**—75 years after the December 1776 night crossing—showing bright daylight, a large U.S. flag not yet adopted in 1776, and George Washington standing upright in a small rowboat.',
        stem: 'How should a historian treat Leutze\'s 1851 painting when studying the 1776 military crossing?',
        choices: [
          'As a literal eyewitness photograph of exact uniforms and lighting in 1776',
          'As proof that the U.S. flag was carried in battle during 1776',
          'As a later artistic interpretation meant to inspire patriotism, containing historical inaccuracies like daylight and the later flag',
          'As official Continental Army supply records from 1776'
        ],
        answer: 2,
        hint: 'Check the date (1851 vs. 1776) and the purpose of dramatic historical art.',
        coach: [
          'Cameras did not exist in 1776, and 1851 is 75 years after the event.',
          'The Stars and Stripes design was adopted in 1777, after the 1776 crossing.',
          null,
          'An 1851 oil painting is art, not an army supply ledger.'
        ],
        explain: 'Painted 75 years later, *Washington Crossing the Delaware* is a **later work of art** emphasizing heroic drama—not a literal record of 1776 conditions.'
      },
      {
        type: 'mc', skill: sSrcVisual,
        stimulus: '**Practice poster record (invented):** A 1918 town food-board poster shows a gleaming loaf of wheat bread beside the slogan: *"Save Wheat for Victory—Bake Cornbread Today!"*',
        stem: 'Which research question can this 1918 poster answer **most directly**?',
        choices: [
          'How many bushels of corn were harvested in Iowa in 1918',
          'What official wartime conservation message and consumer appeal the local food board promoted in 1918',
          'Whether every family in town stopped eating wheat bread',
          'Which recipe tasted best in 1918 bake-offs'
        ],
        answer: 1,
        hint: 'Match the poster to what propaganda and public campaign art actually document.',
        coach: [
          'Harvest totals require agricultural statistics, not a slogan poster.',
          null,
          'A poster shows the message urged on residents, not compliance rates.',
          'Taste preferences cannot be measured from a slogan.'
        ],
        explain: 'Campaign posters directly document the **message, imagery, and persuasive goals** promoted to the public—not harvest tonnage or actual household compliance.'
      }
    ]
  });

  /* ======================================================================
     LESSON 2: ss-pov — Point of View, Bias, and Propaganda (15m)
     ====================================================================== */
  const sPovCentral = 'Identify the central idea and supporting details';
  const sPovPurpose = 'Identify purpose, perspective, and assumptions';
  const sPovBias = 'Detect bias, loaded language, and irony';
  const sPovProp = 'Recognize propaganda techniques';

  L({
    id: 'ss-pov',
    guided: true,
    objectives: [
      'Identify the central idea of a social studies source and separate it from minor details or counterarguments',
      'Identify an author\'s purpose, point of view, and unstated assumptions',
      'Distinguish neutral reporting from loaded diction, bias, and irony',
      'Recognize common propaganda techniques such as selective facts and appeals to fear or patriotism'
    ],
    examples: {
      [sPovCentral]: 'Identifying the central idea of a source',
      [sPovPurpose]: 'Purpose, perspective, and hidden assumptions',
      [sPovBias]: 'Spotting bias, loaded words, and irony',
      [sPovProp]: 'How propaganda steers emotions'
    },
    body: `
      **Quick check** · Compare two headlines about the exact same council vote: **A)** *"Council approves 2% water rate adjustment"* and **B)** *"Council slaps families with water bill hike."* Which headline uses neutral wording, and which uses emotionally charged wording?

      :::solution Check your answer
      **A is neutral** (*approves*, *adjustment*), while **B is loaded** (*slaps*, *hike*) to make readers feel angry before reading the details.
      :::

      Imagine Riverton is voting on a $1 bridge toll. You get two mailers the same week:

      > ${rivertonBridgeMailers}

      Before deciding how to vote, predict what each mailer leaves out and how each tries to steer your emotions instead of giving complete engineering or budget facts.

      :::solution Check your prediction
      **Mailer 1** uses fear about school buses and children without showing any inspection report. **Mailer 2** uses angry labels (*raiding wallets*, *vanity project*) without stating what repairs cost. You will classify these exact tactics by the end of the lesson.
      :::

      If you watch the video, listen for how to tell a writer's *own* view apart from an opponent's view that the writer brings up only to argue against.

      {{video}}

      ## Identifying the central idea of a source

      A **central idea** is the single overarching claim or main point that an entire passage, speech, or historical document develops, while **supporting details** are the specific facts, examples, or numbers used to back up that point. Finding the central idea first prevents a classic reading error: mistaking one catchy example—or a rival opinion the author mentions only to reject—for the passage's main message.

      Why test candidate central ideas against *every* paragraph? Because a valid central idea covers the **whole** source rather than just one narrow sentence or minor fact.

      :::example Testing a central idea against supporting details
      Read this short civic summary (invented): *"Between 2018 and 2024, Millbrook added three evening clinic buses, installed curb ramps on Elm Street, and opened a bilingual transit hotline. Although paving Elm Street briefly slowed traffic in May, senior ridership rose 34% overall."*
      - **Too narrow:** *"Paving Elm Street slowed traffic in May."* (A minor concession, not the whole passage.)
      - **Central idea:** *"Millbrook expanded accessible transit services over six years, contributing to a 34% rise in senior ridership."* (Covers all three upgrades and the overall result.)
      :::

      {{check:4}}

      ## Purpose, perspective, and hidden assumptions

      An author's **purpose** is why a text was written (to inform, persuade, or critique), **point of view** is the writer's stance on the issue, and an **unstated assumption** is an idea the writer takes for granted without proving it. Checking all three keeps you from mistaking an opponent's summary for the author's own position or accepting a hidden premise.

      Why trace *who* is speaking in every sentence? Because persuasive writers often summarize what critics say (*"Some claim..."*) right before knocking that claim down with *"Yet..."* or *"However..."*

      > ${meterLetters}

      Notice that Letter 1 assumes without proof that empty metered spaces will automatically be filled by paying shoppers, while Letter 2 opens by summarizing shopkeepers' view (*"Some shopkeepers claim..."*) before rejecting it.

      {{check:0}}

      ## Spotting bias, loaded words, and irony

      **Bias** is a one-sided slant that favors one side or leaves out opposing evidence, while **loaded language** uses strongly positive or negative words to sway feelings rather than report neutrally. **Irony** occurs when a writer states the opposite of what they actually mean—often to mock a flawed policy—so taking an ironic sentence literally reverses the author's point.

      Why test individual words against neutral alternatives? Because biased writers rarely announce *"I am biased"*; they hide their slant inside verbs and adjectives like *gutted* instead of *reduced*, or *reckless* instead of *new*.

      | Neutral reporting | Loaded positive | Loaded negative |
      |---|---|---|
      | The city *closed* one branch. | The city *streamlined* services. | The city *abandoned* the neighborhood. |
      | Voters *debated* the tax. | Voters *rallied behind* the plan. | Voters *fought off* the scheme. |

      :::example Reading irony accurately
      An editorial opposing a bus cut writes: *"Yes, eliminating the last evening bus is a brilliant way to help night-shift nurses save money on shoes as they walk three miles home."*
      The writer is **not** praising the bus cut. Calling a long walk home in the dark *"brilliant"* is **irony** highlighting how harmful the cut is.
      :::

      {{check:1}}

      ## How propaganda steers emotions

      **Propaganda** is communication designed to influence public opinion or behavior by appealing to strong emotions rather than balanced evidence. Recognizing common propaganda techniques helps citizens step back and ask what hard data is missing before making a civic choice.

      Why learn the names of propaganda tactics? Because once you spot *fear appeal* or *selective facts*, the emotional pull loses its grip and you can check the numbers instead.

      - **Fear appeal:** Warns of immediate catastrophe (*"before disaster strikes!"*) without showing likelihood or evidence.
      - **Glittering generalities / virtue appeals:** Attaches admired words (*freedom*, *real working families*, *patriotism*) without proving the link.
      - **Card-stacking (selective facts):** Lists only facts supporting one side while hiding costs or counterevidence.
      - **Name-calling:** Replaces argument with negative labels (*"greedy money grab"*, *"scheme"*).

      {{check:2}}

      ## Back to the Riverton bridge mailers

      Return to the two Riverton bridge mailers from the start of the lesson and identify the specific propaganda appeal each mailer relies on.

      {{check:3}}
    `,
    checks: [
      {
        type: 'mc', skill: sPovPurpose, contextInLesson: true, stimulus: meterLetters,
        stem: 'In **Letter 2**, why does the Evening Caregivers Coalition begin with *"Some shopkeepers claim meters only hurt all-day commuters"*?',
        choices: [
          'To agree that meters never harm low-wage workers',
          'To state an opposing view in order to rebut it with evening workers\' schedules',
          'To prove that evening dishwashers prefer paying $35 tickets',
          'To argue that commuters should park in front of shops all day'
        ],
        answer: 1,
        hint: 'Look at the contrast word "Yet" in the very next sentence.',
        coach: [
          'Read the second sentence—does Letter 2 agree or push back?',
          null,
          'Letter 2 says workers cannot afford $35 tickets.',
          'Letter 2 focuses on evening workers, not defending all-day commuter parking.'
        ],
        explain: 'Letter 2 introduces the shopkeepers\' claim only to **rebut** it with the reality of four- to eight-hour evening shifts.'
      },
      {
        type: 'dropdown', skill: sPovBias,
        stem: 'Read each sentence and choose the best description.\n1. *"The county board approved a 1.5% sales tax increase by a 4–3 vote on Tuesday."* uses [[0]].\n2. *"Closing the clinic is clearly a genius move if your goal is leaving rural seniors stranded."* uses [[1]].',
        blanks: [
          { options: ['neutral reporting', 'loaded language', 'irony'], answer: 0 },
          { options: ['neutral reporting', 'loaded language', 'irony'], answer: 2 }
        ],
        hint: 'Check whether sentence 1 states verifiable facts calmly and whether sentence 2 means the opposite of "genius move."',
        explain: 'Sentence 1 states the vote count and rate without emotional spin (**neutral reporting**). Sentence 2 calls leaving seniors stranded a "genius move" to criticize the closure (**irony**).'
      },
      {
        type: 'mc', skill: sPovBias,
        stimulus: 'Editorial: "On Monday, city engineers released a 90-page study recommending storm-drain upgrades. Instead of acting, the mayor tossed the report into a drawer and bragged about saving pennies while basements flood."',
        stem: 'A learner said the word **"90-page"** in the first sentence is loaded language showing bias against the mayor. Why is that learner mistaken?',
        choices: [
          'The word "90-page" is used ironically to mean the report was empty.',
          '"Tossed" and "bragged" are neutral technical engineering terms.',
          'The editorial is completely neutral and supports the mayor\'s decision.',
          '"90-page" is a neutral factual description; the loaded bias appears later in "tossed," "bragged," and "saving pennies."'
        ],
        answer: 3,
        hint: 'Compare factual measurements with verbs that paint the mayor as careless.',
        coach: [
          'Nothing suggests "90-page" is ironic; it simply states the study\'s length.',
          '"Tossed" and "bragged" carry negative emotion, not neutral engineering meaning.',
          'Look at "tossed" and "bragged"—those show clear criticism of the mayor.',
          null
        ],
        explain: '**"90-page"** merely states length. The writer\'s bias shows through loaded verbs and phrases like **"tossed," "bragged,"** and **"saving pennies."**'
      },
      {
        type: 'mc', skill: sPovProp, contextInLesson: true, stimulus: rivertonBridgeMailers,
        stem: 'Which pair correctly identifies the propaganda techniques used in Mailer 1 and Mailer 2?',
        choices: [
          'Mailer 1 uses neutral statistics; Mailer 2 uses irony.',
          'Mailer 1 uses an appeal to fear; Mailer 2 uses name-calling and virtue appeals.',
          'Mailer 1 uses name-calling; Mailer 2 uses balanced cost-benefit data.',
          'Both mailers use only neutral reporting from engineering reports.'
        ],
        answer: 1,
        hint: 'Look at "before disaster strikes!" in Mailer 1 and "greedy money grab" / "real working families" in Mailer 2.',
        coach: [
          'Does Mailer 1 provide any statistics or inspection figures?',
          null,
          'Which mailer warns of school bus danger and disaster?',
          'Neither mailer cites engineering numbers or stays neutral.'
        ],
        explain: '**Mailer 1** stirs fear about school buses and disaster without inspection numbers (**fear appeal**). **Mailer 2** uses labels like *"greedy money grab"* and *"real working families"* (**name-calling** and **virtue appeal**).'
      },
      {
        type: 'mc', skill: sPovCentral,
        stimulus: '**Practice civic brief (invented):** *"When Oakridge replaced paper permit forms with an online portal in 2023, permit approval times dropped from 14 days to 4 days. Contractors saved dozens of trips to City Hall, and inspection scheduling errors fell by half—though residents without home computers still used a help desk at the public library."*',
        stem: 'Which statement best expresses the **central idea** of this passage?',
        choices: [
          'The public library kept a help desk open for residents.',
          'Switching to an online permit system sharply sped up approvals and cut errors for Oakridge.',
          'Paper permit forms were invented in 2023.',
          'City Hall closed its doors to all contractors.'
        ],
        answer: 1,
        hint: 'Choose the statement that captures the overall main point rather than a single minor qualification.',
        coach: [
          'The library help desk is only one small detail at the end, not the whole brief.',
          null,
          'Paper forms were replaced in 2023, not invented then.',
          'Contractors simply avoided extra trips; City Hall did not close.'
        ],
        explain: 'Faster approval times (14 to 4 days), fewer trips, and half as many errors all develop the **central idea** that the online portal improved permit efficiency.'
      }
    ],
    keyPoints: [
      'Identify the central idea that covers the whole passage before analyzing bias—do not confuse one narrow detail or conceded downside for the main point.',
      'Separate the author\'s own position from opposing claims introduced only to be rebutted.',
      'Check for unstated assumptions—ideas an author treats as true without providing proof.',
      'Loaded words (*slashed*, *gutted*) and irony (saying the opposite of what is meant) reveal attitude.',
      'Propaganda techniques—fear appeals, name-calling, glittering generalities, and selective facts—push emotions instead of complete evidence.'
    ],
    quiz: [
      {
        type: 'mc', skill: sPovPurpose, followUp: true,
        prediction: 'Before viewing the choices, state what unstated assumption the writer of this notice relies on.',
        predictionHint: 'Ask what must be true for online-only signup to work for *every* resident.',
        stimulus: '**Practice civic flyer (invented):** *"Starting next month, Oakridge residents can apply for senior heating discounts solely through our new smartphone app. Moving 100% online guarantees faster service for every senior household in town."* ',
        stem: 'Which unstated assumption does the flyer rely on?',
        choices: [
          'Paper application forms were never used in Oakridge before.',
          'Most city employees dislike answering phone calls.',
          'Heating costs rise during winter months.',
          'Every senior household has access to a smartphone and knows how to use the app.'
        ],
        answer: 3,
        hint: 'Look at the promise "for every senior household" right after "solely through our new smartphone app."',
        coach: [
          'Nothing implies paper forms were never used before—the flyer says "Starting next month."',
          'Employee preferences are not required for the flyer\'s claim about seniors.',
          'Winter heating costs do not explain why an app-only system works for *every* senior.',
          null
        ],
        explain: 'Claiming an app-only process guarantees faster service for **every senior household** quietly assumes all seniors own smartphones and can navigate the app.'
      },
      {
        type: 'mc', skill: sPovBias, followUp: true,
        stimulus: '**Opinion column (invented):** *"Critics argue that widening Oak Avenue will only bring louder traffic. That is shortsighted. Yes, bulldozing twenty front yards and adding four noisy lanes right past an elementary school sounds like an absolute dream for neighborhood peace—if you happen to live five miles away!"*',
        stem: 'Which statement best describes the columnist\'s point of view toward widening Oak Avenue?',
        choices: [
          'Strongly opposed, using irony to highlight harm to homes and the school',
          'Strongly in favor, because widening the road creates a dream neighborhood',
          'Neutral, giving equal praise to critics and supporters',
          'Undecided, waiting for traffic engineers to count cars'
        ],
        answer: 0,
        hint: 'Read the final clause: "—if you happen to live five miles away!"',
        coach: [
          null,
          'The phrase "an absolute dream" is followed by "bulldozing twenty front yards" and "live five miles away." Is that praise?',
          'Calling a plan "shortsighted" and mocking it with irony is not neutral.',
          'The writer takes a clear negative stance, not an undecided one.'
        ],
        explain: 'The writer opposes widening Oak Avenue. Calling four noisy lanes beside a school **"an absolute dream"** for someone five miles away is sharp **irony**.'
      },
      {
        type: 'mc', skill: sPovProp, followUp: true,
        stimulus: '**Practice campaign ad (invented):** *"Everyone in Millbrook is joining the Clean Parks Pledge! Don\'t get left behind while your neighbors sign up to protect our town\'s proud heritage."* ',
        stem: 'Which two propaganda techniques appear in this campaign ad?',
        choices: [
          'Irony and counterargument rebuttal',
          'Fear appeal and eyewitness testimony',
          'Bandwagon and virtue appeals ("proud heritage")',
          'Statistical sampling and neutral citation'
        ],
        answer: 2,
        hint: 'Notice "Everyone... is joining! Don\'t get left behind" and "proud heritage."',
        coach: [
          'The ad is sincere and one-sided, without irony or rebuttal.',
          'There is no threat of disaster and no eyewitness quote.',
          null,
          'No statistics or neutral citations appear in the ad.'
        ],
        explain: '**"Everyone... Don\'t get left behind"** uses the **bandwagon** appeal (follow the crowd), and **"proud heritage"** uses a **virtue appeal**.'
      },
      {
        type: 'mc', skill: sPovPurpose,
        stimulus: '**Paired practice letters (invented):**\n\n- **Letter A:** *"While some residents worry a curfew on leaf blowers is hard to enforce, quiet Saturdays let shift workers sleep and cut neighborhood exhaust."* \n- **Letter B:** *"Banning gas leaf blowers forces small landscapers to buy expensive new batteries overnight without any city rebate."*',
        stem: 'How do the authors of Letter A and Letter B differ in their main points of view?',
        choices: [
          'Both letters argue that city rebates will cover new batteries.',
          'Letter A opposes the curfew because enforcement is hard, while Letter B supports it.',
          'Letter A supports the curfew for sleep and air quality, while Letter B opposes the ban because of equipment costs for small businesses.',
          'Both letters focus solely on how noisy Saturdays help shift workers.'
        ],
        answer: 2,
        hint: 'Check what Letter A endorses after "While some residents worry..." and what Letter B warns against.',
        coach: [
          'Letter B specifically says there is "no city rebate."',
          'In Letter A, enforcement difficulty is the concern of "some residents," not the writer\'s own stance.',
          null,
          'Only Letter A mentions shift workers sleeping.'
        ],
        explain: '**Letter A** acknowledges enforcement worries but supports the curfew for rest and cleaner air; **Letter B** opposes the ban due to battery costs for small landscapers.'
      },
      {
        type: 'drag', skill: sPovBias,
        stem: 'Sort each phrase into **Neutral Description** or **Loaded Language**.',
        items: [
          'reduced staff by four positions',
          'slashed vital frontline workers',
          'increased property taxes by 1.2%',
          'soaked homeowners with another tax grab'
        ],
        targets: [
          { label: 'Neutral Description', answer: [0, 2] },
          { label: 'Loaded Language', answer: [1, 3] }
        ],
        hint: 'Look for verbs and nouns that inject anger or judgment beyond the bare facts.',
        explain: '**"Reduced staff by four positions"** and **"increased property taxes by 1.2%"** report measurable facts calmly. **"Slashed vital"** and **"soaked... tax grab"** push emotional outrage.'
      },
      {
        type: 'mc', skill: sPovProp,
        stimulus: '**Practice flyer (invented):** *"Our town\'s new recycling bins cost $40,000!"* (The flyer omits that landfill tipping fees dropped by $65,000 the same year, leaving the town $25,000 ahead.)',
        stem: 'Which propaganda technique is the flyer using by printing only the $40,000 cost?',
        choices: [
          'Card-stacking (selective facts)',
          'Irony',
          'Bandwagon',
          'Neutral cost accounting'
        ],
        answer: 0,
        hint: 'The $40,000 figure is real, but a crucial offsetting number is deliberately left out.',
        coach: [
          null,
          'The flyer states a real cost seriously, not sarcastically.',
          'It never claims "everyone agrees."',
          'Neutral accounting would include both the $40,000 cost and the $65,000 savings.'
        ],
        explain: 'Presenting one true figure while hiding offsetting savings is **card-stacking (selective facts)**.'
      },
      {
        type: 'mc', skill: sPovCentral, followUp: true,
        stimulus: '**Historical summary (1862 Homestead Act):** *"Passed during the Civil War, the Homestead Act of 1862 offered 160 acres of surveyed western land for a small filing fee to citizens or intending citizens who farmed it for five years. While rough weather, lack of tools, and railroad debt forced many settlers off their claims, the law drew hundreds of thousands of families onto the Great Plains and transformed Midwestern agriculture."*',
        stem: 'Which sentence best states the **central idea** of this historical summary?',
        choices: [
          'The Homestead Act accelerated western farm settlement across the Great Plains despite harsh challenges for many claimants.',
          'Every settler on the Great Plains became wealthy within five years.',
          'The Homestead Act required a $160 fee per acre.',
          'Railroads were outlawed in the Midwest in 1862.'
        ],
        answer: 0,
        hint: 'Look for the summary statement that balances the law\'s main impact with the hardship mentioned in the second sentence.',
        coach: [
          null,
          'The second sentence explicitly states many settlers were forced off their claims.',
          'It offered 160 *acres* for a small filing fee, not $160 per acre.',
          'Railroad debt is mentioned, meaning railroads were operating, not outlawed.'
        ],
        explain: 'The **central idea** integrates both sentences: the 1862 law spurred massive **Great Plains settlement** even though harsh conditions forced many families off claims.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sPovPurpose,
        stimulus: 'Practice editorial (invented): "Proponents say the stadium will fill nearby hotels every weekend. Yet independent audits of three comparable cities show hotel rooms stayed empty whenever concerts were rained out or teams had losing seasons."',
        stem: 'Which view does the editorial\'s author actually hold?',
        choices: [
          'The stadium is guaranteed to fill nearby hotels every weekend.',
          'Concerts never get rained out in comparable cities.',
          'Independent audits should be banned before building stadiums.',
          'Stadium hotel gains are uncertain, as shown by audits in comparable cities.'
        ],
        answer: 3,
        hint: 'Look after "Yet" to separate the proponents\' claim from the author\'s conclusion.',
        coach: [
          'Filling hotels every weekend is what "Proponents say," not what the author concludes.',
          'The text states rooms stayed empty *whenever* concerts were rained out.',
          'The author relies on the audits as evidence rather than opposing them.',
          null
        ],
        explain: 'The writer brings up proponents\' optimism only to challenge it with audit data from comparable cities.'
      },
      {
        type: 'mc', skill: sPovPurpose,
        stimulus: 'Practice notice (invented): "To qualify for the county weatherization grant, households must submit last year\'s tax return and two utility bills by November 15."',
        stem: 'What is the main purpose of this notice?',
        choices: [
          'To persuade voters to raise taxes for county grants',
          'To inform residents of the documents and deadline needed to apply',
          'To criticize utility companies for high winter bills',
          'To entertain readers with stories about home repairs'
        ],
        answer: 1,
        hint: 'Check whether the wording urges an opinion or gives practical application requirements.',
        coach: [
          'Nothing in the notice asks voters to raise taxes.',
          null,
          'High winter bills are not criticized here.',
          'The notice gives clear requirements, not a story.'
        ],
        explain: 'Neutral language listing required documents and a deadline shows the purpose is **to inform**.'
      },
      {
        type: 'mc', skill: sPovBias,
        stimulus: 'Practice letter (invented): "Sure, waiting 45 minutes on hold with the billing office is a wonderful way to spend my lunch break—especially when the recording reminds me every thirty seconds how important my call is!"',
        stem: 'What tone and technique does the writer use here?',
        choices: [
          'Sincere gratitude for clear billing updates',
          'Statistical sampling of customer calls',
          'Neutral reporting of phone hold statistics',
          'Irony, using praise ("wonderful") to criticize long hold times'
        ],
        answer: 3,
        hint: 'Does anyone actually want to spend a 45-minute lunch break on hold?',
        coach: [
          'Look at the frustration behind "45 minutes on hold" during lunch.',
          'Only one personal call is described, not a statistical sample.',
          'Words like "Sure" and "wonderful way to spend my lunch break" are sarcastic, not neutral.',
          null
        ],
        explain: 'Calling a 45-minute hold *"a wonderful way to spend my lunch break"* is **irony** expressing frustration.'
      },
      {
        type: 'mc', skill: sPovBias,
        stimulus: 'Two headlines report a city park vote.\n1: "City Council Debates 3-Acre Playground Upgrade"\n2: "City Council Pushes Costly Playground Boondoggle"',
        stem: 'Which word in Headline 2 most clearly signals negative bias?',
        choices: ['3-Acre', 'Boondoggle', 'Playground', 'City'],
        answer: 1,
        hint: 'Look for a slang/loaded noun meaning a wasteful, pointless project.',
        coach: [
          '"3-Acre" appears in Headline 1 and is an objective measurement.',
          null,
          '"Playground" names the facility neutrally.',
          '"City" simply identifies the government body.'
        ],
        explain: '**"Boondoggle"** is a loaded negative term labeling the project wasteful before presenting any evidence.'
      },
      {
        type: 'mc', skill: sPovProp,
        stimulus: 'Practice radio script (invented): "If Measure B fails, our streets will turn into dark, lawless alleys overnight. Protect your family—vote YES!"',
        stem: 'Which propaganda technique dominates this radio script?',
        choices: [
          'Expert statistical modeling',
          'Neutral cost comparison',
          'Fear appeal',
          'Historical primary citation'
        ],
        answer: 2,
        hint: 'Look at the extreme threat ("dark, lawless alleys overnight") paired with "Protect your family."',
        coach: [
          'No statistics or models are mentioned.',
          'No costs or budget numbers are compared.',
          null,
          'No historical document is cited.'
        ],
        explain: 'Predicting instant "lawless alleys overnight" without evidence to scare voters is a classic **fear appeal**.'
      },
      {
        type: 'mc', skill: sPovProp,
        stimulus: 'Practice flyer (invented): "True patriots who love freedom stand with our local zoning proposal. Only outsiders oppose it."',
        stem: 'Which propaganda techniques appear in these two sentences?',
        choices: [
          'Virtue appeals ("true patriots," "freedom") and name-calling ("outsiders")',
          'Irony and peer-reviewed evidence',
          'Balanced pros and cons',
          'Bandwagon backed by census data'
        ],
        answer: 0,
        hint: 'Look at how supporters are praised with grand words while opponents are dismissed with a label.',
        coach: [
          null,
          'The flyer speaks seriously and gives no research evidence.',
          'Only one side is praised; the other is dismissed.',
          'No census data is cited.'
        ],
        explain: 'Linking a local zoning rule to **"true patriots"** and **"freedom"** is a **virtue appeal**, while dismissing critics as **"outsiders"** is **name-calling**.'
      },
      {
        type: 'mc', skill: sPovCentral,
        stimulus: '**Practice civic editorial (invented):** *"For decades, county planners treated highway widening as the cure for rush-hour delays. Yet widening Highway 8 in 2016 attracted more suburban housing developments, returning traffic speeds to pre-2016 levels within four years. Adding bus lanes along Oak Corridor offers a more lasting way to move more commuters per lane."*',
        stem: 'What is the **central idea** of this editorial?',
        choices: [
          'Highway 8 was widened in the year 2016.',
          'Suburban housing developments should be banned across the county.',
          'Because widening highways often draws more traffic and fails to solve congestion long-term, the county should invest in dedicated bus lanes instead.',
          'Rush-hour traffic has disappeared on Highway 8.'
        ],
        answer: 2,
        hint: 'Combine the lesson learned from Highway 8 with the author\'s final recommendation.',
        coach: [
          '2016 is a supporting historical fact, not the overarching thesis.',
          'The author recommends bus lanes rather than banning housing.',
          null,
          'Traffic speeds fell back to pre-2016 congested levels within four years.'
        ],
        explain: 'The editorial builds from the **Highway 8 counterexample** to its central recommendation: invest in **dedicated bus lanes** rather than highway widening.'
      },
      {
        type: 'mc', skill: sPovCentral,
        stimulus: '**Practice historical note (invented summary):** *"In 1825, the Erie Canal cut freight rates across New York by roughly 90%. Grain from Ohio reached New York City docks in days instead of weeks, turning New York Harbor into the nation\'s busiest export port and inspiring rival canal projects in Pennsylvania and Ohio."*',
        stem: 'Which choice best summarizes the **central idea** of this note?',
        choices: [
          'The Erie Canal\'s dramatic drop in shipping costs propelled New York Harbor\'s dominance and spurred regional canal building.',
          'Ohio farmers preferred horse wagons over water transport.',
          'Pennsylvania had steeper mountains than New York.',
          'Grain spoiled quickly on New York City docks.'
        ],
        answer: 0,
        hint: 'Look for the statement tying lower freight rates to New York\'s port growth and rival canals.',
        coach: [
          null,
          'Farmers switched to the canal precisely because water freight was far cheaper and faster.',
          'Mountain terrain is not even mentioned in the note.',
          'Cutting transit from weeks to days helped goods arrive faster, not spoil.'
        ],
        explain: 'The **central idea** connects the 90% cost drop to **New York Harbor\'s rise** and the **wave of rival canals**.'
      }
    ]
  });

  /* ======================================================================
     LESSON 3: ss-fact-opinion — Fact, Opinion, and Evidence (15m)
     ====================================================================== */
  const sFoClassify = 'Distinguish facts, opinions, and reasoned judgments';
  const sFoEvidence = 'Evaluate whether evidence supports a claim';
  const sFoFlaws = 'Spot weak reasoning and unsupported claims';
  const sFoHypothesis = 'Test historical and social science hypotheses with evidence';

  L({
    id: 'ss-fact-opinion',
    guided: true,
    objectives: [
      'Separate verifiable facts, personal opinions, and evidence-based reasoned judgments',
      'Judge whether supplied data is relevant and sufficient to support a claim',
      'Spot reasoning flaws such as overgeneralization, true-but-irrelevant facts, and disguised opinions',
      'Evaluate what historical or economic evidence tests, supports, or disproves a social science hypothesis'
    ],
    examples: {
      [sFoClassify]: 'Facts, opinions, and reasoned judgments',
      [sFoEvidence]: 'Testing evidence for relevance and sufficiency',
      [sFoFlaws]: 'Spotting leaps and weak reasoning',
      [sFoHypothesis]: 'Testing a hypothesis in social science'
    },
    body: `
      **Quick check** · Which statement can be checked against public city records right now: **A)** *"The city spent $1.4 million on park lighting last year"* or **B)** *"Spending $1.4 million on park lighting was a waste of money"*?

      :::solution Check your answer
      **Statement A** is a verifiable fact (receipts and budgets can confirm it). **Statement B** is a value judgment—two people can look at the same $1.4 million receipt and disagree on whether it was worthwhile.
      :::

      At a Millbrook school board hearing, a speaker declares:

      > ${millbrookBoardQuote}

      Before reading further, predict which part of the speaker's testimony can actually be verified, which part is pure opinion, and whether the late buses actually prove the policy claim.

      :::solution Check your prediction
      The three late buses at Maple Elementary on Tuesday can be checked in bus logs. *"Worst policy in county history"* is an opinion—and late buses on one day do not prove anything about extending learning time by 30 minutes. Let's look at how to test claims like this step by step.
      :::

      If you watch the video, listen for the difference between an unsupported opinion and a *reasoned judgment* built directly from data.

      {{video}}

      ## Facts, opinions, and reasoned judgments

      A **fact** is a statement that can be proven true or false using records, measurements, or observation. An **opinion** is a personal belief, preference, or value judgment that cannot be proved true or false. A **reasoned judgment** sits in between: it is an evidence-based conclusion that connects specific data to a clear claim.

      Why separate *attributed opinions* and *strong adverbs* from proven facts? Because a sentence like *"Undoubtedly, the program failed"* or *"Mayor Lee called the library wonderful"* still contains an opinion—even with *"undoubtedly"* or a real quotation attached.

      | Category | What it does | Example |
      |---|---|---|
      | **Fact** | Can be verified by records or measurement | *Millbrook added free childcare in Fall 2024.* |
      | **Opinion** | Expresses personal taste or value judgment | *Childcare is the best idea the board ever had.* |
      | **Reasoned judgment** | Draws a conclusion explicitly supported by data | *Adding childcare coincided with higher attendance (81–83% vs. 62–64%) and nearly doubled certificates earned.* |

      {{check:0}}

      ## Testing evidence for relevance and sufficiency

      **Relevance** asks whether a piece of evidence actually connects to the specific claim being made, and **sufficiency** asks whether there is *enough* reliable data to support the conclusion. A true fact that does not measure the claimed outcome—or a single story stretched to cover a whole town—fails the evidence test.

      Why check *what the numbers actually measure* before picking a conclusion? Because GED traps often offer a choice that is true in real life—or true for one row—yet goes far beyond what the supplied table proves.

      > ${millbrookEveningTable}

      :::example Reading what the table proves—and doesn't prove
      Look at the Millbrook table: after free childcare began in Fall 2024, enrollment climbed from 84–88 to 132–140, mean attendance rose from 62–64% to 81–83%, and certificates roughly doubled (39–42 up to 78–85). That supports a **reasoned judgment** that childcare was followed by stronger enrollment and completion—yet it does **not** prove childcare was the *only* reason or that *every* adult in Millbrook prefers evening classes.
      :::

      {{check:1}}

      ## Spotting leaps and weak reasoning

      **Overgeneralization** stretches one small example into a sweeping rule using absolute words like *always*, *never*, *all*, or *none*. **Irrelevant evidence** brings up a true fact that has nothing to do with proving the main claim. Watching for these two flaws helps you reject tempting answers on GED argument questions.

      Why distrust absolute words like *always* and *every*? Because one single exception breaks an *"all"* or *"never"* claim—social studies data almost always shows trends and patterns, not 100% absolutes.

      {{check:2}}

      ## Testing a hypothesis in social science

      A **hypothesis** is a testable explanation or prediction about historical, civic, or economic behavior that can be checked against real-world evidence. In social science, strong evidence must be able to **either support or disprove** the hypothesis—not simply collect one convenient story while ignoring counterexamples or other causes.

      Why ask *"What evidence would disprove this hypothesis?"* before running a study? Because if you only look at towns that fit your guess, you cannot tell whether your explanation actually holds across similar cases.

      :::example Testing a historical or economic hypothesis
      Suppose an economist proposes this hypothesis: **"Raising a city's bus frequency from every 30 minutes to every 10 minutes increases total workday ridership."**
      - **What supports it?** Boarding counts on upgraded routes rising sharply compared with similar unchanged routes over the same months.
      - **What would weaken or disprove it?** Ridership staying flat or dropping after frequency triples—even when gas prices and job levels held steady.
      - **What is weak or irrelevant?** Interviewing two commuters who say they like blue buses.
      :::

      {{check:4}}

      ## Back to the Millbrook board speaker

      Return to the Millbrook school board speaker's testimony and evaluate both parts of the statement using relevance, sufficiency, and fact-vs-opinion rules.

      {{check:3}}
    `,
    checks: [
      {
        type: 'drag', skill: sFoClassify,
        stem: 'Drag each statement into **Verifiable Fact**, **Personal Opinion**, or **Reasoned Judgment**.',
        items: [
          'The city transit pass costs $42 per month in 2025.',
          'Public transit is always the most enjoyable way to travel.',
          'Because ridership rose 19% after evening buses were added, later hours likely met real commuter demand.'
        ],
        targets: [
          { label: 'Verifiable Fact', answer: [0] },
          { label: 'Personal Opinion', answer: [1] },
          { label: 'Reasoned Judgment', answer: [2] }
        ],
        hint: 'Look for a checkable price, a personal preference ("most enjoyable"), and a conclusion tied directly to a 19% rise.',
        explain: 'The **$42 price** is a verifiable fact. Calling transit **"most enjoyable"** is a personal opinion. Linking the **19% ridership gain** to commuter demand is an evidence-based **reasoned judgment**.'
      },
      {
        type: 'mc', skill: sFoEvidence, contextInLesson: true, stimulus: millbrookEveningTable,
        stem: 'Which **reasoned judgment** is best supported by the Millbrook Adult Learning Center table?',
        choices: [
          'Offering on-site childcare was accompanied by sharp increases in both attendance rate and certificates earned.',
          'Free childcare guarantees that 100% of enrolled adults will earn a certificate.',
          'Childcare workers in Millbrook earn higher wages than evening teachers.',
          'Enrollment will double again to 280 adults in Fall 2025.'
        ],
        answer: 0,
        hint: 'Compare Fall 2023/Spring 2024 against Fall 2024/Spring 2025 without going beyond the table.',
        coach: [
          null,
          'In Spring 2025, 85 out of 140 earned certificates—far below 100%.',
          'Staff wages do not appear anywhere in the table.',
          'Future enrollment in Fall 2025 cannot be guaranteed from past rows.'
        ],
        explain: 'The table shows attendance rising from **62–64% to 81–83%** and certificates jumping from **39–42 to 78–85** once childcare began—directly supporting that conclusion.'
      },
      {
        type: 'mc', skill: sFoFlaws,
        stimulus: 'Civic claim: "Undoubtedly, the Oakridge Library\'s new Saturday hours are a total failure. On Saturday morning, the library\'s front steps were newly painted, and my neighbor saw only two cars at 8:55 a.m."',
        stem: 'A learner called the first sentence a **proven fact** because it begins with *"Undoubtedly."* Why is that wrong?',
        choices: [
          'Facts never appear in sentences about public libraries.',
          'Two cars at 8:55 a.m. proves the library had zero visitors all day.',
          'Adding "Undoubtedly" shows strong confidence, but "a total failure" is still an unproved value judgment.',
          'The library\'s front steps were painted on Friday, not Saturday.'
        ],
        answer: 2,
        hint: 'Check whether confident adverbs like "undoubtedly" or "clearly" turn a judgment into measurable proof.',
        coach: [
          'Libraries have plenty of factual records (hours, visitor counts), just not here.',
          'Two cars before 9 a.m. opening does not establish total daily visitors.',
          null,
          'The paint day is not in dispute; the claim is about whether "Undoubtedly... total failure" is a fact.'
        ],
        explain: 'Strong adverbs like **"undoubtedly"** express certainty, not evidence. Labeling hours a **"total failure"** remains an opinion, and painted steps are irrelevant.'
      },
      {
        type: 'mc', skill: sFoFlaws, contextInLesson: true, stimulus: millbrookBoardQuote,
        stem: 'Which statement accurately evaluates the speaker\'s testimony at the Millbrook school board hearing?',
        choices: [
          'It proves the 30-minute policy failed because three buses were late.',
          'It combines an unproved value judgment ("worst policy") with an irrelevant single-day bus detail.',
          'It offers a reasoned judgment backed by countywide attendance records.',
          'It presents two verifiable facts that directly measure classroom learning.'
        ],
        answer: 1,
        hint: 'Test whether one Tuesday\'s bus delays actually measure the effect of a 30-minute longer school day.',
        coach: [
          'Three buses arriving late on one Tuesday does not test how 30 extra minutes affect learning.',
          null,
          'No countywide attendance records appear in the testimony.',
          '"Worst policy in county history" is an opinion, not a verifiable fact.'
        ],
        explain: 'The speaker mixes an **opinion** (*"worst policy in county history"*) with a **single-day detail** about buses that neither measures the new policy nor represents the whole county.'
      },
      {
        type: 'mc', skill: sFoHypothesis,
        stimulus: '**Practice research question (invented):** A historian forms the hypothesis: *"In 19th-century Midwestern towns, opening a railroad station caused local wheat shipments to double within five years."* ',
        stem: 'Which evidence would **most directly test and potentially disprove** this hypothesis?',
        choices: [
          'Grain shipping ledgers for twenty towns five years before and five years after rail stations opened, compared with nearby non-rail towns',
          'A celebratory speech given by a railroad president on opening day',
          'A photograph of the brick station waiting room in 1885',
          'Population statistics from coastal cities in New England'
        ],
        answer: 0,
        hint: 'Ask which evidence measures wheat shipments both before and after stations opened, with a comparison group.',
        coach: [
          null,
          'A promoter\'s speech expresses optimism, not actual shipment measurements.',
          'A building photo cannot measure bushels of wheat shipped.',
          'New England coastal cities do not test Midwestern rail towns.'
        ],
        explain: 'Testing a causal hypothesis requires **before-and-after shipment measurements** across multiple rail towns plus a non-rail comparison group.'
      }
    ],
    keyPoints: [
      'Facts can be verified; opinions express beliefs or values; reasoned judgments tie specific data to a defensible conclusion.',
      'Confident words like "undoubtedly" or attributing an opinion to someone else ("Mayor Lee said...") do not make the opinion itself true.',
      'Test evidence for relevance (does it measure the claim?) and sufficiency (is there enough data?).',
      'To test a social science hypothesis, ask what comparative before-and-after evidence would directly confirm or disprove it.',
      'Watch out for absolutes (always/never/all) and true-but-irrelevant details.'
    ],
    quiz: [
      {
        type: 'mc', skill: sFoEvidence, followUp: true,
        prediction: 'Before viewing the choices, state what additional fact you would need to know whether Eastside Clinic actually lowered ER wait times.',
        predictionHint: 'Compare what is measured in the paragraph with what is claimed in the last sentence.',
        stimulus: '**Practice civic report (invented):** *"Oakridge opened Eastside Walk-In Clinic in January. Between January and June, Eastside treated 2,400 minor sprains and ear infections. Therefore, Oakridge\'s main hospital emergency room wait times must have dropped by half."* ',
        stem: 'Why is the report\'s final conclusion insufficiently supported?',
        choices: [
          'The clinic opened in January rather than July.',
          'Walk-in clinics never treat sprains or ear infections.',
          '2,400 patients is too small to count as a verifiable number.',
          'The report provides Eastside\'s patient count, but gives zero before-and-after measurements of hospital ER wait times.'
        ],
        answer: 3,
        hint: 'Check whether any data from the *main hospital emergency room* appears in the report.',
        coach: [
          'The month of opening does not explain why ER wait times are missing.',
          'The text explicitly states Eastside treated sprains and ear infections.',
          '2,400 patients is a clear, verifiable count for Eastside Clinic—it just measures the wrong building.',
          null
        ],
        explain: 'To support a claim about hospital ER wait times dropping by half, the report needs **before-and-after ER wait time data**—not just clinic patient counts.'
      },
      {
        type: 'mc', skill: sFoClassify, followUp: true,
        stimulus: 'Read these four sentences about a proposed bike-lane network:\n1. The planned lane covers 4.2 miles along Elm Street.\n2. Adding bike lanes is a foolish waste of paint.\n3. In cities with similar winter climates, protected lanes increased bike commuting by 28% over three years, suggesting Elm Street could see meaningful commuter growth.\n4. Councilman Ortiz told reporters the lanes look ugly.',
        stem: 'Which sentence is a **reasoned judgment**?',
        choices: ['Sentence 1', 'Sentence 3', 'Sentence 2', 'Sentence 4'],
        answer: 1,
        hint: 'Look for a conclusion supported by comparative data rather than a bare number or pure personal taste.',
        coach: [
          'Sentence 1 states only a bare measurement (4.2 miles)—that is a verifiable fact.',
          null,
          'Sentence 2 is a personal opinion ("foolish waste") with no evidence.',
          'Sentence 4 reports an attributed opinion ("Ortiz told reporters... ugly"), not a reasoned judgment.'
        ],
        explain: '**Sentence 3** links a defensible conclusion (*"could see meaningful commuter growth"*) to relevant comparative data (*28% increase in similar cities*).'
      },
      {
        type: 'mc', skill: sFoFlaws, followUp: true,
        stimulus: '**Practice letter (invented):** *"I visited the Riverton farmers market at 1:45 p.m.—fifteen minutes before closing—and saw only four booths selling apples. Clearly, Riverton farmers never grow any vegetables, and everyone in the county buys produce at supermarkets."* ',
        stem: 'Which two reasoning flaws appear in this letter?',
        choices: [
          'Cause-and-effect proof and sufficient sample size',
          'Irony and verified census data',
          'Neutral attribution and balanced sampling',
          'Overgeneralization ("never," "everyone") and an unrepresentative, insufficient observation'
        ],
        answer: 3,
        hint: 'Consider visiting 15 minutes before closing once and then using the words "never" and "everyone."',
        coach: [
          'A single late-day visit is an insufficient sample, not sufficient.',
          'There is no census data or irony in this literal complaint.',
          'Visiting once near closing is neither neutral nor balanced.',
          null
        ],
        explain: 'Drawing sweeping rules (**"never," "everyone"**) from one visit right before closing time combines **overgeneralization** with **insufficient evidence**.'
      },
      {
        type: 'dropdown', skill: sFoClassify,
        stem: 'Classify each statement.\n1. *"The U.S. Constitution was drafted at the Philadelphia Convention in 1787."* is a [[0]].\n2. *"Delegate Roger Sherman argued that small states needed equal Senate votes, which remains the finest compromise ever written."* mixes attribution with [[1]].',
        blanks: [
          { options: ['verifiable fact', 'personal opinion', 'reasoned judgment'], answer: 0 },
          { options: ['a verifiable fact', 'an opinion', 'statistical proof'], answer: 1 }
        ],
        hint: 'Verify whether 1787 can be checked historically, and examine the phrase "finest compromise ever written."',
        explain: 'The 1787 drafting date is a **verifiable fact**. Calling it *"the finest compromise ever written"* is a value judgment (**an opinion**).'
      },
      {
        type: 'mc', skill: sFoEvidence,
        stimulus: '**Practice data (invented):** A city water report finds lead levels exceeded safety limits in **14 of 200** older homes built before 1950, and **0 of 200** homes built after 1990.',
        stem: 'Which claim is directly supported by this data?',
        choices: [
          'Homes built before 1950 were more likely to exceed lead limits in this sample than homes built after 1990.',
          'Every home built before 1950 has unsafe tap water.',
          'No home built after 1990 anywhere in the country ever has plumbing issues.',
          'Water pipes in 1950 were made of copper in every city.'
        ],
        answer: 0,
        hint: 'Check the sample counts (14 of 200 vs. 0 of 200) and reject absolutes like "every" or "anywhere in the country."',
        coach: [
          null,
          '186 of the 200 pre-1950 homes did *not* exceed limits, so "every" is false.',
          'This city sample cannot prove something about "everywhere in the country" or all plumbing issues.',
          'Pipe material is not stated in the summary.'
        ],
        explain: '7% of the sampled pre-1950 homes exceeded limits compared with 0% of the post-1990 sample, directly supporting that narrower conclusion without overgeneralizing.'
      },
      {
        type: 'mc', skill: sFoFlaws,
        stimulus: '**Practice argument (invented):** *"The town should not build a bike path along River Road, because River Road runs past three historic barns and my cousin broke his wrist riding a bicycle in 2018."* ',
        stem: 'Why is the cousin\'s 2018 injury weak evidence against building the River Road bike path?',
        choices: [
          'Historic barns are always unsafe for pedestrians.',
          'Injuries only matter if they happen on Tuesday.',
          'It is a personal anecdote that does not show whether a dedicated bike path increases or reduces riding safety.',
          'Bicycles were not invented until after 2018.'
        ],
        answer: 2,
        hint: 'Ask whether one relative\'s fall measures how safe a paved path is for the community.',
        coach: [
          'Nothing suggests barns threaten pedestrians.',
          'Day of the week has nothing to do with evidence quality.',
          null,
          'Bicycles have existed for well over a century.'
        ],
        explain: 'One person\'s past injury is an **irrelevant or insufficient anecdote**—it provides no safety data comparing roads with and without bike lanes.'
      },
      {
        type: 'mc', skill: sFoHypothesis, followUp: true,
        stimulus: '**Practice economic hypothesis (invented):** A city council staffer proposes the hypothesis: *"Eliminating late-return fines at public libraries increases the number of overdue books returned within 30 days."* ',
        stem: 'After a one-year trial with no late fines, which result would **disprove** the staffer\'s hypothesis?',
        choices: [
          'The library repainted its return drop-boxes.',
          'The share of overdue books returned within 30 days dropped from 78% before the trial to 54% during the fine-free year.',
          'Librarians noticed more families attending Saturday story hour.',
          'One patron returned a book that had been missing for three years.'
        ],
        answer: 1,
        hint: 'Look for systematic return-rate data moving in the *opposite* direction of the prediction.',
        coach: [
          'Drop-box paint is irrelevant to testing how fines affect return rates.',
          null,
          'Story hour attendance does not measure overdue book returns.',
          'A single three-year-old return is an anecdote, not an overall return rate.'
        ],
        explain: 'If the 30-day return rate **fell from 78% to 54%** after fines ended, that direct measurement contradicts and disproves the hypothesis.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sFoClassify,
        stimulus: 'Statement: "Between 2015 and 2024, Millbrook\'s annual recycling tonnage rose from 1,200 tons to 1,920 tons, a 60% increase."',
        stem: 'How should this statement be classified?',
        choices: [
          'An unsupported exaggeration',
          'A personal opinion',
          'A verifiable fact',
          'A propaganda slogan'
        ],
        answer: 2,
        hint: 'Check whether municipal weight records and arithmetic can verify 1,200, 1,920, and 60%.',
        coach: [
          '(1,920 − 1,200) ÷ 1,200 = 0.60 = 60%, which is exact.',
          'There is no value judgment or preference here.',
          null,
          'Neutral tonnage figures are not an emotional slogan.'
        ],
        explain: 'Municipal tonnage logs and arithmetic verify both numbers and the 60% increase, making it a **verifiable fact**.'
      },
      {
        type: 'mc', skill: sFoClassify,
        stimulus: 'Statement: "Because Oakridge\'s new job-training center graduated 88% of enrollees into full-time work within four months—compared with 52% under the old program—expanding the center\'s evening seats is a sound investment."',
        stem: 'Which label best fits this statement?',
        choices: [
          'A reasoned judgment backed by comparative outcome data',
          'A pure value judgment with zero evidence',
          'A false statement about percentages',
          'An irrelevant personal anecdote'
        ],
        answer: 0,
        hint: 'Notice how the conclusion ("a sound investment") is tied directly to 88% vs. 52% placement rates.',
        coach: [
          null,
          'The sentence explicitly cites 88% vs. 52% placement rates.',
          'No arithmetic error appears in the percentages.',
          'It relies on program graduation statistics, not a personal anecdote.'
        ],
        explain: 'Connecting an investment recommendation directly to **88% vs. 52% job placement** makes this a **reasoned judgment**.'
      },
      {
        type: 'mc', skill: sFoEvidence,
        stimulus: 'Practice data (invented): A county health department surveys 500 commuters at random and finds 74% would use a shaded walking trail if streetlights were added.',
        stem: 'Which conclusion is best supported by this survey?',
        choices: [
          'Surveys of 500 residents can predict exact winter snowfall.',
          'Exact usage of the trail will be 100% of all county residents.',
          'Commuters never drive cars when streetlights exist.',
          'Nearly three-quarters of surveyed commuters expressed interest in using a lit, shaded trail.'
        ],
        answer: 3,
        hint: 'Keep the claim matched closely to what 74% of 500 surveyed commuters actually measures.',
        coach: [
          'Snowfall has nothing to do with a commuter trail survey.',
          '74% is not 100%, and interest in a survey does not guarantee total usage.',
          '"Never drive cars" is an unsupported absolute.',
          null
        ],
        explain: '74% is just under three-quarters, and stating **"surveyed commuters expressed interest"** stays strictly within the evidence.'
      },
      {
        type: 'mc', skill: sFoEvidence,
        stimulus: 'Claim: "Adding an express bus between Harbor Point and downtown cut commuter driving times." Evidence offered: "Harbor Point buses are painted bright blue and carry 40 seats."',
        stem: 'Why does the offered evidence fail to support the claim?',
        choices: [
          '40 seats is always too small for any express bus.',
          'Bus color and seating capacity are true details, but they are irrelevant to whether driving times fell.',
          'Claims about driving times cannot be measured with clocks.',
          'Harbor Point has no roads leading downtown.'
        ],
        answer: 1,
        hint: 'Ask what data would actually prove driving times decreased.',
        coach: [
          'Capacity does not show whether commute times changed.',
          null,
          'Driving times can easily be measured in minutes.',
          'No text says Harbor Point lacks roads.'
        ],
        explain: 'Paint color and seat counts are **irrelevant** to measuring travel duration; the claim requires before-and-after commute times.'
      },
      {
        type: 'mc', skill: sFoFlaws,
        stimulus: 'Practice quote (invented): "Councilwoman Diaz said at Tuesday\'s meeting, \'Clearly, nobody in Cedarville wants a new skate park.\'"',
        stem: 'Why does Diaz\'s statement fail to prove that zero Cedarville residents want a skate park?',
        choices: [
          'Council members are forbidden from stating opinions.',
          'Meetings held on Tuesdays cannot be recorded in official minutes.',
          'Skate parks cannot be built in towns named Cedarville.',
          'An attributed opinion using "clearly" and "nobody" is not evidence unless backed by a representative survey or vote.'
        ],
        answer: 3,
        hint: 'Distinguish the fact that Diaz *said* it from whether her absolute claim ("nobody") is true.',
        coach: [
          'Elected officials frequently express opinions; the question is whether the claim is *proved*.',
          'Tuesday meetings are routinely recorded.',
          'Town names have no bearing on building parks.',
          null
        ],
        explain: 'It is a fact that Diaz *made* the statement, but **"nobody"** is an unsupported overgeneralization without survey or ballot proof.'
      },
      {
        type: 'mc', skill: sFoFlaws,
        stimulus: 'Practice letter (invented): "After the city lowered the speed limit on Oak Street from 35 mph to 25 mph, only one fender-bender occurred all year, down from nine the year before. Still, I hate driving 25 mph, so the lower speed limit obviously failed."',
        stem: 'What reasoning flaw weakens the writer\'s conclusion?',
        choices: [
          'Nine crashes minus one crash equals ten crashes.',
          'The writer treats personal dislike as proof while ignoring data showing crashes dropped from nine to one.',
          'Oak Street is shorter than one mile.',
          'Lowering a speed limit always increases traffic speeds.'
        ],
        answer: 1,
        hint: 'Compare the crash numbers (9 down to 1) against the writer\'s reason ("I hate driving 25 mph").',
        coach: [
          'Nine down to one is a drop of eight crashes.',
          null,
          'Street length is not given and does not explain the contradiction.',
          'Lowering limits is intended to slow traffic, and here crashes fell sharply.'
        ],
        explain: 'The writer relies on a **personal preference** (*"I hate driving 25 mph"*) and ignores direct safety evidence showing crashes fell from 9 to 1.'
      },
      {
        type: 'mc', skill: sFoHypothesis,
        stimulus: '**Practice sociological hypothesis (invented):** A researcher hypothesizes: *"Neighborhoods with shaded sidewalks and curb ramps experience higher daily walking rates among older adults than similar neighborhoods without them."* ',
        stem: 'Which study design would best test this hypothesis?',
        choices: [
          'Counting daily older-adult walkers across ten neighborhoods with shaded sidewalks/ramps and ten demographically similar neighborhoods lacking them',
          'Surveying teenagers at one suburban shopping mall about shoe brands',
          'Measuring concrete prices in five neighboring states',
          'Quoting one architect who prefers shaded trees'
        ],
        answer: 0,
        hint: 'Match the study design directly to older-adult walking rates across neighborhoods with and without the sidewalk features.',
        coach: [
          null,
          'Teenage shoe preferences do not test older-adult sidewalk walking.',
          'Concrete prices do not measure walking behavior.',
          'An architect\'s opinion does not measure actual walking rates.'
        ],
        explain: 'Comparing **observed older-adult walking counts** across matched neighborhoods that have vs. lack shaded sidewalks directly tests the hypothesis.'
      },
      {
        type: 'mc', skill: sFoHypothesis,
        stimulus: '**Practice historical hypothesis (invented):** A scholar hypothesizes: *"The 1944 GI Bill tuition benefit caused a sharp rise in college enrollment among returning veterans from working-class households."* ',
        stem: 'Which finding would **most strongly support** this hypothesis?',
        choices: [
          'College enrollment among working-class veterans surged sharply after 1945 compared with non-veterans of the same income bracket and earlier postwar cohorts.',
          'Several colleges built new football stadiums in 1928.',
          'High school graduation rates fell to zero in 1944.',
          'Tuition prices never existed before 1950.'
        ],
        answer: 0,
        hint: 'Look for a comparison isolating GI Bill-eligible veterans from non-veterans and pre-1944 trends.',
        coach: [
          null,
          '1928 stadium construction happened long before the 1944 GI Bill.',
          'High schools continued graduating students in 1944.',
          'Universities charged tuition long before 1950.'
        ],
        explain: 'Comparing **working-class veterans** receiving GI Bill tuition against similar non-veterans and earlier cohorts isolates the law\'s impact.'
      }
    ]
  });

  /* ======================================================================
     LESSON 4: ss-maps — Reading Maps (15m)
     ====================================================================== */
  const sMapParts = 'Use map titles, legends, scales, and directions';
  const sMapTheme = 'Interpret thematic and density maps';
  const sMapProj = 'Recognize map projections and distortion';
  const sMapIntegrate = 'Integrate written passages with maps and tables';

  L({
    id: 'ss-maps',
    guided: true,
    objectives: [
      'Read map titles, compass roses, legends, and distance scales accurately',
      'Interpret thematic maps while separating population density from total population',
      'Explain why flat map projections distort size, shape, or distance and avoid claims beyond the map',
      'Synthesize written passages with maps and tables to reach conclusions neither source supports alone'
    ],
    examples: {
      [sMapParts]: 'Map titles, legends, scales, and directions',
      [sMapTheme]: 'Reading thematic and population density maps',
      [sMapProj]: 'Map projections and distortion',
      [sMapIntegrate]: 'Integrating written text with maps and tables'
    },
    body: `
      **Quick check** · If a map's scale states ` + '`1 inch = 20 miles`' + `, how many miles apart are two towns located ` + '`2.5 inches`' + ` apart on that map?

      :::solution Check your answer
      ` + '`2.5 × 20 = 50 miles`' + `. Multiply map inches by the miles represented per inch.
      :::

      Imagine Riverbend County is placing one mobile health clinic stop. Looking only at the **population density** map below, one planner picks the darkest-shaded district, assuming it automatically has the most total people. Before checking the table, predict why the *densest* district and the *most populous* district might not be the same place.

      :::solution Check your prediction
      **Density** measures people packed into each square mile (` + '`population ÷ area`' + `), not total headcount. A tiny district can have high density with fewer total residents than a large district. Let's inspect the map and table to see how that works.
      :::

      If you watch the video, listen for why reading the map's *title* and *legend units* first saves you from mixing up total counts with averages or densities.

      {{video}}

      ## Map titles, legends, scales, and directions

      Every map uses four guideposts: the **title** (tells the subject and area), the **legend or key** (explains symbols, colors, or shading bands), the **compass rose** (shows north, south, east, and west), and the **scale** (converts map distance into real ground distance). Reading these four pieces first ensures you never guess what a color means or read a direction backward.

      Why check the compass rose even when north seems to be "up"? Because inset maps or historical route maps sometimes rotate direction—and intermediate directions like *southwest* combine vertical and horizontal position.

      ${riverbendMapSvg}

      {{check:0}}

      ## Reading thematic and population density maps

      A **thematic map** highlights one specific pattern across places—such as rainfall, trade routes, or **population density** (the average number of people living per square mile). Reading a thematic map carefully keeps you from falling into two classic GED traps: **confusing density with total population**, and **claiming facts about unlisted years or regions outside the map**.

      Why pair a density map with land area? Because ` + '`Total Population = Density × Land Area`' + `—a sprawling district shaded lightly can hold more people overall than a compact city neighborhood shaded darkest.

      ${riverbendTable}

      :::example Density versus total population in Riverbend County
      - **Harbor Point** is shaded darkest (Band 4: ` + '`400 / sq mi`' + `), yet because it covers only 25 sq mi, its total population is ` + '`10,000`' + `—the **smallest** total population in the county!
      - **Cedar Flats** is shaded medium (Band 2: ` + '`180 / sq mi`' + `), yet across 100 sq mi it holds ` + '`18,000`' + ` residents—the **largest** total population in the county.
      :::

      {{check:1}}

      ## Map projections and distortion

      A **map projection** is a method for flattening Earth's curved globe onto a flat page or screen. Because a curved sphere cannot lie flat without stretching or tearing, **every flat map distorts at least one property**—such as land area, shape, distance, or direction. Knowing which property a projection preserves stops you from misjudging the real size of continents or countries.

      Why do navigation maps often make places near the poles look huge? Because the **Mercator projection** keeps compass directions straight for sailors by stretching east-west lines near the poles—making Greenland look nearly as big as Africa, even though Africa is roughly 14 times larger in land area. **Equal-area projections** (like Mollweide or Gall-Peters) keep relative sizes accurate by curving shapes near the edges.

      {{check:2}}

      ## Integrating written text with maps and tables

      **Source integration** (or synthesis) means combining facts from a written passage with geographic data from a map or companion table to answer a question that neither source could answer on its own. GED social studies passages regularly pair a brief news report or historical text with a map so you must connect words, directions, distances, or borders together.

      Why avoid answering from the passage *or* the map alone? A text passage often supplies the *event or time* (such as a storm closing a bridge or a treaty date), while the map supplies the *direction, scale distance, or route*—only linking both reveals the real-world impact.

      ${railTextPassage}

      ${routeMapQuizSvg}

      :::example Synthesizing the rail washout text with the Coastal District map
      Suppose someone asks: *"How many miles of rail line remain open between Milltown and Pinehaven, and in which direction do those trains travel from Milltown?"*
      - From the **written report**, you learn which leg is still open (**Milltown ↔ Pinehaven**, while Milltown ↔ Oakport is closed).
      - From the **map**, you measure ` + '`2.0 in. × 20 miles/in. = 40 miles`' + ` and read the compass rose (**due west** from Milltown to Pinehaven).
      Neither the text nor the map alone could answer both parts of the question.
      :::

      {{check:4}}

      ## Back to the Riverbend clinic decision

      Return to the Riverbend County map and companion table to evaluate how both total population and density guide the mobile clinic plan.

      {{check:3}}
    `,
    checks: [
      {
        type: 'mc', skill: sMapParts, contextInLesson: true, stimulus: riverbendMapSvg,
        stem: 'Using the compass rose on the Riverbend County map, in which direction would you travel to go from **Cedar Flats** to **North Ridge**?',
        choices: ['Due south', 'Due east', 'North (or northwest)', 'Southeast'],
        answer: 2,
        hint: 'Locate Cedar Flats in the east-central area and find North Ridge directly above it along the northern border.',
        coach: [
          'Check the compass rose: S points downward, whereas North Ridge is above Cedar Flats.',
          'East moves toward the right edge, not up toward North Ridge.',
          null,
          'Southeast moves down and right—away from North Ridge.'
        ],
        explain: 'The compass rose places **North** at the top. Since North Ridge spans the northern edge above Cedar Flats, traveling from Cedar Flats to North Ridge heads **north (or northwest)**.'
      },
      {
        type: 'mc', skill: sMapTheme, contextInLesson: true, stimulus: `${riverbendMapSvg}\n\n${riverbendTable}`,
        stem: 'A student looked at the dark shading in **Harbor Point** and concluded: *"Harbor Point has more total residents than Cedar Flats."* Why is that conclusion wrong?',
        choices: [
          'Darker shading shows higher population density per square mile, not total population across land area.',
          'Cedar Flats has higher density per square mile than Harbor Point.',
          'The map actually shows highway miles rather than population.',
          'Harbor Point covers 200 square miles while Cedar Flats covers 25 square miles.'
        ],
        answer: 0,
        hint: 'Compare Harbor Point (400/sq mi across 25 sq mi) with Cedar Flats (180/sq mi across 100 sq mi).',
        coach: [
          null,
          'Check the numbers: 180/sq mi is lower than 400/sq mi.',
          'Check the map title and legend—it maps population density (people per square mile).',
          'You reversed the areas: North Ridge is 200 sq mi and Harbor Point is 25 sq mi.'
        ],
        explain: 'Dark shading indicates **high density** (`400/sq mi`), not largest headcount. Multiplying by area gives Harbor Point **10,000** people versus Cedar Flats\' **18,000**.'
      },
      {
        type: 'mc', skill: sMapProj,
        stem: 'On a **Mercator** world map, Greenland looks roughly the same size as Africa, even though Africa\'s real land area is about 14 times larger. What causes this?',
        choices: [
          'Mercator projections preserve straight compass directions by stretching land area near the poles.',
          'Greenland\'s ice sheet doubles in size every winter on satellite sensors.',
          'Equal-area projections always shrink Africa to make oceans easier to label.',
          'Mapmakers placed Greenland closer to the equator on Mercator maps.'
        ],
        answer: 0,
        hint: 'Remember what property the Mercator projection preserves for sailors and what property gets stretched near the poles.',
        coach: [
          null,
          'This distortion comes from geometry, not winter ice changes.',
          'The question describes a **Mercator** map, not an equal-area projection.',
          'Greenland sits at high northern latitudes far from the equator.'
        ],
        explain: 'To keep compass bearings straight for navigation, **Mercator projections** stretch east-west scale toward the poles, inflating high-latitude lands like Greenland.'
      },
      {
        type: 'mc', skill: sMapTheme, contextInLesson: true, stimulus: `${riverbendMapSvg}\n\n${riverbendTable}`,
        stem: 'If Riverbend County wants to place a walking clinic in the district with the **highest concentration of people per square mile**, where should it go—and which district has the **largest total population**?',
        choices: [
          'Highest concentration: Cedar Flats; Largest total population: Pine Valley',
          'Highest concentration: Pine Valley; Largest total population: North Ridge',
          'Highest concentration: Harbor Point; Largest total population: Cedar Flats',
          'Highest concentration: North Ridge; Largest total population: Harbor Point'
        ],
        answer: 2,
        hint: 'Read the highest density column first (`400/sq mi`), then the highest total population column (`18,000`).',
        coach: [
          'Cedar Flats has the largest total population, not the highest density.',
          'Pine Valley is 300/sq mi (second highest density) and 15,000 total (second highest total).',
          null,
          'North Ridge has the lowest density (`60/sq mi`), not the highest.'
        ],
        explain: '**Harbor Point** has the highest density (`400/sq mi`), making a walking stop reach nearby riders easily, while **Cedar Flats** holds the most total residents (`18,000`).'
      },
      {
        type: 'mc', skill: sMapIntegrate, contextInLesson: true, stimulus: `${railTextPassage}\n\n${routeMapQuizSvg}`,
        stem: 'Combining the **Coastal District Rail Washout** news note with the route map, which freight route is blocked for three weeks, and how far along the map scale is that closed leg?',
        choices: [
          'The 40-mile route due west from Milltown to Pinehaven',
          'The 50-mile route southeast from Milltown to Oakport',
          'Both rail routes into Bluewater Bay totaling 90 miles',
          'Only the 20-mile bridge inside Pinehaven'
        ],
        answer: 1,
        hint: 'Check the text to identify which town pair is suspended, then multiply that pair\'s map inches (`2.5 in.`) by `20 miles`.',
        coach: [
          'The text states trains between Milltown and Pinehaven remain open on schedule.',
          null,
          'Only the southeast leg to Oakport is suspended.',
          'The washed-out bridge is east of Milltown toward Oakport, and 2.5 × 20 = 50 miles.'
        ],
        explain: 'The news note identifies the suspended segment (**Milltown to Oakport**), and the map shows it runs **southeast** for `2.5 in. × 20 mi/in. = 50 miles`.'
      }
    ],
    keyPoints: [
      'Always read the title, legend units, compass rose, and scale bar before interpreting a map.',
      'Population density (people per square mile) is different from total population (density × land area).',
      'Never draw conclusions about time periods, neighboring regions, or totals that the map does not display.',
      'When a passage is paired with a map or table, link facts from *both* sources rather than stopping after reading only one.',
      'All flat map projections distort globe properties: Mercator preserves direction while stretching polar area; equal-area maps preserve size while curving shape.'
    ],
    quiz: [
      {
        type: 'mc', skill: sMapTheme, followUp: true,
        prediction: 'Before looking at the choices, examine the Meadow County map and list one fact it proves and one fact it cannot prove.',
        predictionHint: 'Check the year in the title and whether total farm acreage is listed.',
        stimulus: wheatMapSvg,
        stem: 'Which conclusion is **supported** by the Meadow County wheat yield map?',
        choices: [
          'East Fork harvested more total bushels of wheat than South Creek in 2024.',
          'South Creek produced more bushels per acre in 2024 than North Hollow.',
          'South Creek wheat yields climbed steadily every year from 2015 to 2024.',
          'Corn yields in West Plain were lower than wheat yields in 2024.'
        ],
        answer: 1,
        hint: 'Match the claim strictly to 2024 bushels per acre—the only metric shown.',
        coach: [
          'Total bushels depend on how many acres each township planted, which is not shown.',
          null,
          'The map covers only 2024, so multi-year trends from 2015–2024 are unknown.',
          'Corn yields do not appear anywhere on this wheat map.'
        ],
        explain: 'The map explicitly reports **78 bu/acre** in South Creek versus **25 bu/acre** in North Hollow for 2024. Total bushels, earlier years, and other crops are not shown.'
      },
      {
        type: 'fill', skill: sMapParts, followUp: true,
        stimulus: routeMapQuizSvg,
        stem: 'Using the scale on the Coastal District map (`1 inch = 20 miles`), how many miles apart are **Milltown** and **Oakport** along the dashed line?',
        suffix: 'miles',
        answer: [50],
        hint: 'Read the map distance in inches between Milltown and Oakport (`2.5 in.`), then multiply by `20 miles`.',
        explain: 'The dashed line from Milltown to Oakport measures `2.5 inches`. Multiplying `2.5 × 20` gives **50 miles**.'
      },
      {
        type: 'mc', skill: sMapProj, followUp: true,
        stem: 'A geographer wants a world map to compare the **true land area** of Brazil, India, and Russia accurately on one page. Which type of map projection should she choose?',
        choices: [
          'Any flat map, because flat maps never distort land area',
          'A street-grid city map, because it removes all curvature',
          'A Mercator projection, because it keeps polar areas equally scaled',
          'An equal-area projection, because it preserves relative land sizes'
        ],
        answer: 3,
        hint: 'Look for the projection family designed specifically to keep surface area proportional.',
        coach: [
          'Every flat projection of the round Earth distorts at least one property.',
          'A local city grid cannot display continents across the globe accurately.',
          'Mercator projections distort area heavily near the poles (making Russia look oversized).',
          null
        ],
        explain: 'An **equal-area projection** keeps land area proportional across latitudes, allowing fair size comparisons among Brazil, India, and Russia.'
      },
      {
        type: 'mc', skill: sMapParts,
        stimulus: routeMapQuizSvg,
        stem: 'According to the Coastal District map, in which direction is **Pinehaven** from **Milltown**?',
        choices: ['Due east', 'Due west', 'Southeast', 'Northeast'],
        answer: 1,
        hint: 'Start at Milltown and move toward Pinehaven using the compass rose.',
        coach: [
          'East goes toward the right side of the map.',
          null,
          'Oakport is southeast of Milltown, not Pinehaven.',
          'Pinehaven sits straight horizontally from Milltown, not upward.'
        ],
        explain: 'Pinehaven sits directly to the left of Milltown on the same horizontal line, which the compass rose marks as **due west**.'
      },
      {
        type: 'mc', skill: sMapTheme,
        stimulus: `**Practice data (invented):** On a state map, **County X** covers 1,000 square miles and has a population density of **12 people per square mile**. **County Y** covers 40 square miles and has a population density of **250 people per square mile**.`,
        stem: 'Which county has the **larger total population**?',
        choices: [
          'Both counties have the exact same population',
          'It is impossible to calculate population from area and density',
          'County Y, because 250 per square mile is higher than 12 per square mile',
          'County X, because 12 × 1,000 = 12,000 people compared with 250 × 40 = 10,000 people'
        ],
        answer: 3,
        hint: 'Multiply density by square miles for each county.',
        coach: [
          'Multiply each pair: `12 × 1,000` versus `250 × 40`.',
          'Total population equals density multiplied by land area.',
          'High density does not guarantee larger total headcount when land area is small.',
          null
        ],
        explain: 'County X has `12 × 1,000 = 12,000` residents, while County Y has `250 × 40 = 10,000` residents. **County X** has more total people despite its lower density.'
      },
      {
        type: 'dropdown', skill: sMapParts,
        stem: 'On a historical map, the [[0]] explains what dashed lines and shaded regions represent, while the [[1]] translates inches on the page into real miles.',
        blanks: [
          { options: ['legend (key)', 'compass rose', 'grid index'], answer: 0 },
          { options: ['title', 'scale bar', 'longitude line'], answer: 1 }
        ],
        hint: 'Match symbol meanings to the key and distance conversion to the measurement bar.',
        explain: 'The **legend (key)** decodes symbols and colors, while the **scale bar** converts map distance into ground miles or kilometers.'
      },
      {
        type: 'mc', skill: sMapIntegrate, followUp: true,
        stimulus: `**Practice agricultural memo (invented):** *"In April 2024, county soil agents tested groundwater pumps and recommended planting drought-resistant sorghum only in Meadow County townships harvesting fewer than 50 bushels of wheat per acre."* \n\n${wheatMapSvg}`,
        stem: 'Combining the agricultural memo with the Meadow County wheat map, which two townships qualify for the sorghum recommendation?',
        choices: [
          'East Fork and South Creek',
          'North Hollow and West Plain',
          'West Plain and South Creek',
          'North Hollow and East Fork only'
        ],
        answer: 1,
        hint: 'Use the rule from the memo ("fewer than 50 bushels per acre") and match it against the four map shading/yield labels.',
        coach: [
          'East Fork (62 bu/acre) and South Creek (78 bu/acre) both exceed 50 bu/acre.',
          null,
          'South Creek (78 bu/acre) is well above 50.',
          'East Fork harvested 62 bu/acre, which is not under 50.'
        ],
        explain: 'The memo supplies the threshold (**under 50 bu/acre**) and the map supplies the yields: **North Hollow (25)** and **West Plain (44)** qualify.'
      },
      {
        type: 'mc', skill: sMapIntegrate,
        stimulus: `**Practice clinic bulletin (invented):** *"Next year, Riverbend County will place one permanent pediatric annex in whichever district has BOTH at least 15,000 total residents AND a population density under 250 people per square mile."* \n\n${riverbendMapSvg}\n\n${riverbendTable}`,
        stem: 'Synthesizing the bulletin rule with the Riverbend map and table, which district qualifies for the pediatric annex?',
        choices: [
          'North Ridge',
          'Pine Valley',
          'Harbor Point',
          'Cedar Flats'
        ],
        answer: 3,
        hint: 'Check both conditions: Total population >= 15,000 AND Density < 250/sq mi.',
        coach: [
          'North Ridge has density 60/sq mi (< 250), yet its total population is only 12,000 (< 15,000).',
          'Pine Valley has 15,000 residents, yet its density is 300/sq mi (not under 250).',
          'Harbor Point has 10,000 residents and 400/sq mi density—failing both criteria.',
          null
        ],
        explain: 'Only **Cedar Flats** meets both conditions from the text and data: **18,000** total residents (≥ 15,000) and **180/sq mi** density (< 250).'
      }
    ],
    recall: [
      {
        type: 'fill', skill: sMapParts,
        stimulus: 'A county park map uses a scale where `1 inch = 8 miles`. A hiking trail measures `3.5 inches` on the map.',
        stem: 'What is the actual ground length of the trail in miles?',
        suffix: 'miles',
        answer: [28],
        hint: 'Multiply `3.5` inches by `8` miles per inch.',
        explain: '`3.5 × 8 = 28 miles`.'
      },
      {
        type: 'mc', skill: sMapParts,
        stimulus: 'A trail map shows the Ranger Station at the center. Bear Lake lies directly south of the station, and Pine Overlook lies directly east of Bear Lake.',
        stem: 'In which direction is **Pine Overlook** from the **Ranger Station**?',
        choices: ['Southeast', 'Southwest', 'Northwest', 'Northeast'],
        answer: 0,
        hint: 'Move down (south) to Bear Lake, then right (east) to Pine Overlook.',
        coach: [
          null,
          'East moves right, whereas west moves left.',
          'South and east put you in the lower-right, not upper-left.',
          'Bear Lake is south of the station, not north.'
        ],
        explain: 'Going south and then east places Pine Overlook **southeast** of the Ranger Station.'
      },
      {
        type: 'mc', skill: sMapTheme,
        stimulus: 'Practice data (invented): A thematic map shows **median household income** across four zip codes in 2024: Zip A ($48,000), Zip B ($62,000), Zip C ($71,000), and Zip D ($55,000).',
        stem: 'Which claim can be supported **solely** by this map?',
        choices: [
          'Zip A\'s income dropped sharply compared with 2020.',
          'Homes in Zip B are larger than homes in Zip D.',
          'Zip C had the highest median household income among the four zip codes in 2024.',
          'Zip C has the largest number of residents of any zip code.'
        ],
        answer: 2,
        hint: 'Check what the map actually measures (2024 median income) and exclude total population, 2020 trends, and house size.',
        coach: [
          'No 2020 figures appear on a 2024-only map.',
          'House square footage is not mapped.',
          null,
          'Median income tells nothing about total population size.'
        ],
        explain: 'Only **2024 median household income** is shown, confirming Zip C ($71,000) ranked highest among the four.'
      },
      {
        type: 'mc', skill: sMapTheme,
        stimulus: 'Practice data (invented): Town North covers 10 sq mi with a density of 500 people/sq mi. Town South covers 100 sq mi with a density of 80 people/sq mi.',
        stem: 'Which town has more **total people**, and by how many?',
        choices: [
          'Town South, by 8,000 people',
          'Town North, by 420 people',
          'Town South, by 3,000 people',
          'They have the same population'
        ],
        answer: 2,
        hint: 'Compute `10 × 500` and `100 × 80`, then find the difference.',
        coach: [
          '8,000 is Town South\'s *total* population; subtract Town North\'s 5,000.',
          '420 is the difference in densities (`500 − 80`), not total people.',
          null,
          'Multiply each density by its area first: 5,000 vs. 8,000.'
        ],
        explain: 'Town South has `100 × 80 = 8,000` residents; Town North has `10 × 500 = 5,000`. Town South has **3,000 more** people.'
      },
      {
        type: 'mc', skill: sMapProj,
        stem: 'Why does **every** flat map of the entire world contain some distortion?',
        choices: [
          'Because a curved spherical surface cannot be flattened without stretching or tearing area, shape, distance, or direction',
          'Because satellites cannot photograph oceans accurately',
          'Because cartographers disagree on how many continents exist',
          'Because compass needles always point south below the equator'
        ],
        answer: 0,
        hint: 'Think of peeling an orange and trying to press the peel completely flat.',
        coach: [
          null,
          'The problem is geometric—not a camera limitation.',
          'Continent counts have nothing to do with projecting a sphere onto a flat page.',
          'Compass behavior does not cause geometric distortion of a globe.'
        ],
        explain: 'Flattening a three-dimensional sphere onto a two-dimensional page mathematically forces distortion in at least one property.'
      },
      {
        type: 'mc', skill: sMapProj,
        stem: 'A ship captain planning a straight-compass course across the Atlantic Ocean prefers a **Mercator projection** over an equal-area projection mainly because Mercator maps:',
        choices: [
          'Show every polar island at its exact true square mileage',
          'Eliminate all distance distortion everywhere on Earth',
          'Curve the equator into a vertical oval',
          'Keep lines of constant compass direction straight across the chart'
        ],
        answer: 3,
        hint: 'Remember why sailors historically relied on Mercator charts despite their polar size distortion.',
        coach: [
          'Mercator *inflates* polar area; equal-area maps show true square mileage.',
          'Distance is stretched heavily at high latitudes on Mercator maps.',
          'Mercator charts keep the equator as a straight horizontal line.',
          null
        ],
        explain: 'Mercator maps preserve angles and **constant compass bearings as straight lines**, making navigation plotting straightforward.'
      },
      {
        type: 'mc', skill: sMapIntegrate,
        stimulus: `**Practice transit notice (invented):** *"Starting Monday, express shuttle buses will connect every town located at least 40 miles away from Milltown directly to Milltown Hospital."* \n\n${routeMapQuizSvg}`,
        stem: 'Combining the transit notice with the Coastal District map (`1 inch = 20 miles`), which town or towns qualify for express shuttle service to Milltown?',
        choices: [
          'Both Pinehaven (40 miles) and Oakport (50 miles)',
          'Oakport only (50 miles)',
          'Pinehaven only (40 miles)',
          'Neither town qualifies'
        ],
        answer: 0,
        hint: 'Notice "at least 40 miles" includes 40 miles or more; convert both map distances using 1 inch = 20 miles.',
        coach: [
          null,
          'Pinehaven is 2.0 in. × 20 = 40 miles, which meets "at least 40 miles."',
          'Oakport is 2.5 in. × 20 = 50 miles, which also exceeds 40 miles.',
          'Check both distances: 40 miles and 50 miles both meet the rule.'
        ],
        explain: 'Pinehaven lies `2.0 × 20 = 40 miles` away and Oakport lies `2.5 × 20 = 50 miles` away—both satisfy **"at least 40 miles."**'
      },
      {
        type: 'mc', skill: sMapIntegrate,
        stimulus: '**Practice farm brief (invented):** *"The 2024 county water board banned overhead sprinkler irrigation in districts receiving less than 15 inches of annual rainfall AND lying south of the 40°N parallel."* **Companion map summary:** District 1 sits at 42°N (12 in. rain); District 2 sits at 38°N (18 in. rain); District 3 sits at 37°N (11 in. rain); District 4 sits at 43°N (22 in. rain).',
        stem: 'Combining the brief with the map coordinates and rainfall totals, which district is subject to the sprinkler ban?',
        choices: ['District 1', 'District 2', 'District 3', 'District 4'],
        answer: 2,
        hint: 'Check both conditions: south of 40°N (< 40°N) AND under 15 inches of rain.',
        coach: [
          'District 1 is at 42°N, which is *north* of 40°N.',
          'District 2 receives 18 inches of rain, which is above the 15-inch cutoff.',
          null,
          'District 4 fails both conditions (north of 40°N and 22 inches of rain).'
        ],
        explain: '**District 3** lies at **37°N** (south of 40°N) and receives **11 inches** of rain (under 15 inches)—satisfying both parts of the rule.'
      }
    ]
  });

  /* ======================================================================
     LESSON 5: ss-data — Charts, Graphs, and Political Cartoons (20m)
     ====================================================================== */
  const sDataGraphs = 'Read bar, line, and circle graphs';
  const sDataStats = 'Calculate center, spread, and percent change';
  const sDataFreq = 'Find the median from a grouped frequency table';
  const sDataMislead = 'Spot misleading graphs and base traps';
  const sDataCartoon = 'Interpret political cartoon symbolism and irony';

  L({
    id: 'ss-data',
    guided: true,
    objectives: [
      'Read amounts, trends, and shares from bar, line, and circle (pie) graphs',
      'Compute mean, median, mode, range, and percent change from civic data',
      'Find the median value or median interval from a grouped frequency table using cumulative counts',
      'Spot misleading graph scales (truncated y-axes) and different pie-chart totals',
      'Decode symbolism, labels, exaggeration, and irony in political cartoons and visual primary sources'
    ],
    examples: {
      [sDataGraphs]: 'Reading bar, line, and circle graphs',
      [sDataStats]: 'Mean, median, mode, range, and percent change',
      [sDataFreq]: 'Finding the median from a grouped frequency table',
      [sDataMislead]: 'Spotting misleading graphs and base traps',
      [sDataCartoon]: 'Decoding political cartoons'
    },
    body: `
      **Quick check** · Put these five annual county unemployment rates in order from least to greatest and find the **median** (middle value): ` + '`6%, 4%, 9%, 5%, 6%`' + `.

      :::solution Check your answer
      Sorted order: ` + '`4%, 5%, 6%, 6%, 9%`' + `. The middle value is **6%**. Sorting first keeps you from accidentally picking 9% just because it sat in the middle of the unsorted list!
      :::

      Before a town budget vote, two handouts arrive in your mailbox. **Handout 1** prints a line graph showing weekly library visits shooting straight upward—until you spot that the vertical axis starts at ` + '`950`' + ` instead of ` + '`0`' + `. **Handout 2** puts two pie charts side by side and claims: *"Oakridge spends 30% on roads while Pineville spends 20%, so Oakridge spends more dollars on roads."* Predict why both handouts can mislead a hurried voter.

      :::solution Check your prediction
      In **Handout 1**, starting the axis at 950 exaggerates a tiny gain (from 960 to 995). In **Handout 2**, ` + '`30%`' + ` of a small budget can still be far fewer dollars than ` + '`20%`' + ` of a much larger budget! You will test both traps with real numbers in a moment.
      :::

      If you watch the video, listen for why reading axis numbers and total amounts comes before reading line steepness or slice percentages.

      {{video}}

      ## Reading bar, line, and circle graphs

      **Bar graphs** compare categories at a glance, **line graphs** track how a quantity rises or falls over time, and **circle (pie) graphs** show how one whole total divides into percentage parts adding to 100%. Checking the title, axis labels, and units first ensures you read what the numbers actually represent.

      Why trace the steepest line segment or widest bar carefully? Because a sharp climb between two years tells you *when* change happened fastest, while a drop reminds you not to assume trends only move one way.

      ${turnoutLineChart}

      {{check:0}}

      ## Mean, median, mode, range, and percent change

      Social studies tables often ask you to summarize numbers using **mean** (sum ÷ count), **median** (middle value after sorting), **mode** (most frequent value), **range** (largest minus smallest), and **percent change** (` + '`(new − old) ÷ old × 100%`' + `). Knowing all five lets you verify claims about wages, budgets, and test scores on your own.

      Why divide by the **old** (starting) value in percent change rather than the new value? Because percent change measures growth or decline *relative to where things started*.

      :::example Computing stats on Oakridge turnout
      Look at Oakridge's four turnout rates: ` + '`52%, 58%, 69%, 64%`' + `.
      - **Range:** ` + '`69 − 52 = 17 percentage points`' + `.
      - **Mean:** ` + '`(52 + 58 + 69 + 64) ÷ 4 = 243 ÷ 4 = 60.75%`' + `.
      - **Sorted median:** ` + '`52, 58, 64, 69`' + ` → average the middle two (` + '`58`' + ` and ` + '`64`' + `) = ` + '`61%`' + `.
      :::

      {{check:1}}

      ## Finding the median from a grouped frequency table

      A **frequency table** groups repeated survey answers or measurements into rows alongside a **frequency** (count) showing how many people or items fall in each category or **binned interval**. To find the **median** from a frequency table, never just pick the middle row of the table—instead, track the **cumulative count** from lowest to highest until you reach the middle observation.

      Why do social studies surveys publish grouped frequency tables instead of listing 500 individual answers? Tables pack large census or wage surveys into a few readable rows, so using cumulative counts lets you locate the true center quickly without writing out every number.

      ${groupedWageTable}

      :::example Finding the median interval in a grouped frequency table
      Look at the 25-worker travel-time table above:
      1. **Find total count ` + '`N`' + `:** ` + '`5 + 9 + 7 + 4 = 25`' + ` workers.
      2. **Find the middle position:** For an odd total ` + '`N`' + `, the middle person sits at position ` + '`(N + 1) ÷ 2 = (25 + 1) ÷ 2 = 13th`' + `. (If ` + '`N`' + ` were even, average the ` + '`N ÷ 2`' + ` and ` + '`N ÷ 2 + 1`' + ` positions.)
      3. **Add cumulative counts row by row:** Row 1 (` + '`0–14 min`' + `) holds workers **1–5**. Adding Row 2 (` + '`5 + 9 = 14`' + `) covers workers **6–14**.
      4. **Locate the 13th worker:** Since ` + '`13`' + ` falls between ` + '`6`' + ` and ` + '`14`' + `, the **median interval is ` + '`15–29 minutes`' + `**. (Because values inside a bin are grouped, you know the median *interval*, not an exact single minute without raw data!)
      :::

      {{check:5}}

      ## Spotting misleading graphs and base traps

      A **truncated axis** starts a vertical axis above zero, stretching small differences into dramatic-looking cliffs. A **base trap** occurs when someone compares percentages from two pie charts that have **different dollar totals**—forgetting that a smaller slice of a huge pie can outweigh a big slice of a small pie.

      Why check the **0** baseline and the pie's dollar total every time? Because both tricks use technically true numbers to create a false visual impression.

      ${truncatedLibraryChart}

      ${twoBudgetPies}

      {{check:2}}

      ## Decoding political cartoons

      A **political cartoon** uses **symbolism** (objects standing for big ideas), **exaggeration** (stretching size or danger), **labels**, and **irony** (a caption contradicting the drawing) to make a pointed critique about a policy or public issue. Cartoonists are rarely meant to be read literally—their goal is to expose a contradiction or unfairness at a glance.

      Why read the labels and caption *together* with the drawing? Because the contrast between reassuring words and a broken or tiny object in the picture usually carries the cartoon's real message.

      ${budgetBridgeCartoon}

      {{check:3}}

      ### Evaluating propaganda posters and historical photos

      Like political cartoons, **propaganda posters**, **historical photographs**, and **works of art** convey a perspective rather than neutral statistics. When a GED item pairs a poster or photograph with data, ask three questions: **Who created it and for which audience?** **What message or emotion is staged or emphasized?** And **what facts remain outside the frame** (such as how many citizens agreed or what data tables actually show)?

      {{check:6}}

      ## Back to the town budget handouts

      Use what you learned about bases, percentages, and graph scales to make a final check on budget and commuter data.

      {{check:4}}
    `,
    checks: [
      {
        type: 'mc', skill: sDataGraphs, contextInLesson: true, stimulus: turnoutLineChart,
        stem: 'According to the Oakridge voter turnout graph, during which four-year period did turnout increase by the **greatest** number of percentage points?',
        choices: ['2012 to 2016', '2016 to 2020', '2020 to 2024', '2012 to 2024 had equal gains every period'],
        answer: 1,
        hint: 'Subtract the start from the end for each four-year segment (or check the steepest line segment).',
        coach: [
          'From 2012 to 2016, turnout went from 52% to 58% (+6 points). Is another jump larger?',
          null,
          'From 2020 to 2024, turnout actually decreased from 69% to 64%.',
          'Turnout dropped from 2020 to 2024, so gains were not equal.'
        ],
        explain: 'Turnout climbed **+11 percentage points** from 2016 (58%) to 2020 (69%)—the steepest upward segment on the chart.'
      },
      {
        type: 'fill', skill: sDataStats,
        stimulus: '**Practice civic data (invented):** Oakridge\'s park maintenance budget grew from `$80,000` in 2023 to `$100,000` in 2024.',
        stem: 'What was the **percent increase** in the park maintenance budget from 2023 to 2024?',
        suffix: '%',
        answer: [25],
        hint: 'Use `(new − old) ÷ old × 100%`, dividing the `$20,000` increase by the starting `$80,000`.',
        explain: 'The increase is `$100,000 − $80,000 = $20,000`. Dividing by the old amount (`$80,000`) gives `0.25`, or **25%**.'
      },
      {
        type: 'mc', skill: sDataMislead, contextInLesson: true, stimulus: twoBudgetPies,
        stem: 'A reader looked at the two pie charts and said: *"Oakridge spends 30% on roads while Pineville spends 20%, so Oakridge spends more dollars on roads."* What mistake did the reader make?',
        choices: [
          'The reader added Oakridge\'s slices to equal 110% instead of 100%.',
          'Pie charts can never show percentages.',
          'The reader read Schools instead of Roads on Oakridge\'s chart.',
          'The reader compared percentages without checking the different total budgets ($2M vs. $10M).'
        ],
        answer: 3,
        hint: 'Compute actual road dollars for each town: `30% of $2 million` vs. `20% of $10 million`.',
        coach: [
          'Check the slices: `45 + 30 + 25 = 100%` and `50 + 30 + 20 = 100%`.',
          'Pie charts specialize in showing percentages of a whole.',
          '30% really is Oakridge\'s Roads slice—the trap is ignoring the two budget totals.',
          null
        ],
        explain: 'Oakridge spends `30% × $2M = $0.6M`, whereas Pineville spends `20% × $10M = $2.0M`. Ignoring **different base totals** reverses the true dollar comparison.'
      },
      {
        type: 'mc', skill: sDataCartoon, contextInLesson: true, stimulus: budgetBridgeCartoon,
        stem: 'What is the main point of **"The Budget Bridge"** political cartoon?',
        choices: [
          'City officials should buy sharper scissors for ribbon-cuttings.',
          'Officials are celebrating grand promises while failing to provide enough actual funding to cover rising costs and reach needed services.',
          'Commuters refuse to cross bridges even when they are completely finished.',
          'Rising costs have completely dried up the river below the bridge.'
        ],
        answer: 1,
        hint: 'Contrast the ribbon-cutting on "Promises" with the tiny pile of "Actual Funding" and the unfinished gap.',
        coach: [
          'This reads the scissors literally instead of asking what the ribbon-cutting symbolizes.',
          null,
          'Look closely: the bridge stops halfway across over the water—it is not finished!',
          'The river labeled "Rising Costs" is the obstacle blocking services, not dried up.'
        ],
        explain: 'By pairing a celebratory ribbon-cutting on **"Promises"** with a half-built span and tiny **"Actual Funding,"** the cartoon mocks officials making showy announcements that fall short of real needs.'
      },
      {
        type: 'mc', skill: sDataMislead, contextInLesson: true, stimulus: truncatedLibraryChart,
        stem: 'Look back at **Handout 1** (the truncated library chart). Why does the visual slope exaggerate the change in monthly visits?',
        choices: [
          'The chart plots months backward from April to January.',
          'Library visits actually dropped from 995 down to 960.',
          'The vertical axis starts at 950 instead of 0, stretching a small gain from 960 to 995 across the entire box.',
          '960 to 995 represents a 50% increase in visits.'
        ],
        answer: 2,
        hint: 'Check the bottom number on the y-axis and compare `960` with `995`.',
        coach: [
          'Months run normally left to right: Jan, Feb, Mar, Apr.',
          'Visits rose slightly from 960 to 995—they did not drop.',
          null,
          '`35 ÷ 960` is under 4%, nowhere near 50%.'
        ],
        explain: 'Starting the y-axis at **950** cuts off the lower 95% of the scale, making a modest **3.6% increase** (`+35` visits) look like a steep surge.'
      },
      {
        type: 'mc', skill: sDataFreq, contextInLesson: true,
        stimulus: `**Practice civic survey (invented): Monthly Library Visits per Household (31 Households)**

| Visits per month | Number of households (frequency) |
|---|---:|
| 0–1 visits | 6 |
| 2–3 visits | 8 |
| 4–5 visits | 11 |
| 6–7 visits | 6 |`,
        stem: 'Which interval contains the **median** number of monthly library visits across all 31 households?',
        choices: [
          '0–1 visits',
          '2–3 visits',
          '4–5 visits',
          '6–7 visits'
        ],
        answer: 2,
        hint: 'Compute `(31 + 1) ÷ 2 = 16th` household, then add frequencies down from the top row until you reach 16.',
        coach: [
          'The first row holds only households 1 through 6.',
          'Row 1 + Row 2 = `6 + 8 = 14` households—short of the 16th.',
          null,
          'Row 3 reaches `14 + 11 = 25`, which already includes the 16th household before Row 4.'
        ],
        explain: 'Total households = `6 + 8 + 11 + 6 = 31`. The middle household is the **16th** (`(31 + 1) ÷ 2`). Cumulative counts reach 6 in row 1, 14 in row 2, and **25** in row 3—placing the **16th household** in the **4–5 visits** interval.'
      },
      {
        type: 'mc', skill: sDataCartoon,
        stimulus: `**Visual source description (original practice scene):** A 1917-style civic poster shows a towering stack of silver coins labeled *"COMMUNITY BONDS"* blocking a dark storm cloud above a town schoolhouse, with the bold headline: *"BUY A SHARE—KEEP SCHOOLS STRONG!"*`,
        stem: 'What is the primary purpose and limitation of this visual primary source?',
        choices: [
          'It aims to persuade residents to buy bonds, though it does not prove how many bonds residents actually bought.',
          'It proves that 100% of residents bought community bonds in 1917.',
          'It provides an exact accounting ledger of schoolhouse construction costs.',
          'It shows that storm clouds destroyed the schoolhouse roof.'
        ],
        answer: 0,
        hint: 'Distinguish a poster\'s persuasive message and audience appeal from factual financial records.',
        coach: [
          null,
          'A persuasive poster urges action; it cannot prove citizen purchase totals.',
          'Symbolized coin stacks do not report real dollar budgets.',
          'The storm cloud is a visual symbol of budget risk, not a literal weather report.'
        ],
        explain: 'Like a political cartoon, a **propaganda or campaign poster** uses symbolism to **persuade an audience**, yet cannot document actual sales or outcomes without financial records.'
      }
    ],
    keyPoints: [
      'Read titles, axis labels, units, and baselines before interpreting any bar, line, or pie graph.',
      'Sort numbers before finding the median; compute percent change using `(new − old) ÷ old × 100%`.',
      'In a frequency table, add counts cumulatively from lowest to highest to locate the `(N + 1) ÷ 2` median position or interval.',
      'Watch for truncated y-axes (starting above zero) and pie-chart base traps (comparing percents across different totals).',
      'Decode political cartoons, propaganda posters, and historical photos through symbolism, audience, message, staging, and what evidence lies outside the frame.'
    ],
    quiz: [
      {
        type: 'mc', skill: sDataCartoon, followUp: true,
        prediction: 'Before reading the choices, explain in your own words what contrast makes the caption *"Don\'t worry—you\'re completely covered!"* ironic.',
        predictionHint: 'Compare the size of the "$15 Tax Credit" umbrella with the storm pouring onto the whole house.',
        stimulus: umbrellaCartoonQuiz,
        stem: 'Which message best expresses the cartoonist\'s point of view in **"Total Protection"**?',
        choices: [
          'A $15 annual tax credit is far too small to protect families from steep increases in rent and groceries.',
          'A $15 tax credit solves every financial storm a household faces.',
          'Homeowners should repair leaky roofs before buying groceries.',
          'Storms only damage houses with orange roofs.'
        ],
        answer: 0,
        hint: 'Look at the tiny green umbrella versus the massive rainstorm labeled "Rising Rent & Groceries."',
        coach: [
          null,
          'This takes the ironic caption literally and misses the tiny size of the umbrella.',
          'The rain represents living costs, not literal weather.',
          'Roof color is not the point—look at the labels on the storm, house, and umbrella.'
        ],
        explain: 'The cartoon exaggerates the mismatch between a **tiny $15 umbrella** and a massive **cost-of-living storm**, making the reassuring caption deeply ironic.'
      },
      {
        type: 'mc', skill: sDataGraphs, followUp: true,
        stimulus: transitBars,
        stem: 'If **500** Riverton commuters took this survey, how many reported traveling primarily by **public bus** or **carpool** combined?',
        choices: ['170 commuters', '110 commuters', '34 commuters', '290 commuters'],
        answer: 0,
        hint: 'Add the percentages for Public bus (`22%`) and Carpool (`12%`), then multiply by `500`.',
        coach: [
          null,
          '110 is `22%` of 500 (public bus only); include Carpool (`12%`) too.',
          '`22 + 12 = 34%`, not 34 individual people—apply 34% to 500 commuters.',
          '290 is `58%` of 500 (drive alone).'
        ],
        explain: 'Public bus (`22%`) plus Carpool (`12%`) equals `34%`. `0.34 × 500 = 170 commuters`.'
      },
      {
        type: 'fill', skill: sDataStats, followUp: true,
        stimulus: '**Practice civic data (invented):** Annual library book checkouts (in thousands) across five years were: `42, 38, 55, 42, 48`.',
        stem: 'Find the **median** number of checkouts (in thousands) after sorting the data.',
        suffix: 'thousand',
        answer: [42],
        hint: 'Sort the five numbers from least to greatest first (`38, 42, 42, 48, 55`), then pick the middle value.',
        explain: 'Sorted order is `38, 42, 42, 48, 55`. The third (middle) value is **42** thousand (forgetting to sort would falsely pick 55).'
      },
      {
        type: 'mc', skill: sDataMislead, followUp: true,
        stimulus: '**Practice data (invented):**\n- **Store A (40 total workers):** 50% work part-time.\n- **Store B (200 total workers):** 25% work part-time.',
        stem: 'Which store employs **more part-time workers**, and why?',
        choices: [
          'Store A, because smaller stores always have more part-time staff',
          'Both employ the exact same number of part-time workers',
          'Store B, because 25% of 200 (50 workers) exceeds 50% of 40 (20 workers)',
          'Store A, because 50% is twice 25%'
        ],
        answer: 2,
        hint: 'Multiply each percentage by that store\'s total workforce.',
        coach: [
          'Calculate the actual counts rather than guessing.',
          'Compute `0.50 × 40 = 20` vs. `0.25 × 200 = 50`.',
          null,
          'Comparing 50% and 25% without multiplying by 40 vs. 200 falls into the base trap.'
        ],
        explain: 'Store B employs **50** part-time workers (`25% of 200`), more than double Store A\'s **20** (`50% of 40`).'
      },
      {
        type: 'fill', skill: sDataStats,
        stimulus: '**Practice civic data (invented):** Five neighborhood clinics reported monthly patient wait times (in minutes): `18, 24, 15, 29, 14`.',
        stem: 'What is the **mean** (average) wait time across the five clinics?',
        suffix: 'minutes',
        answer: [20],
        hint: 'Add all five wait times (`18 + 24 + 15 + 29 + 14`) and divide by `5`.',
        explain: 'Sum = `18 + 24 + 15 + 29 + 14 = 100`. Dividing by `5` gives **20 minutes**.'
      },
      {
        type: 'dropdown', skill: sDataGraphs,
        stimulus: 'A researcher wants to display two civic datasets: (1) how a city\'s homicide rate changed every year from 2000 to 2024, and (2) how the 2024 city budget is divided into percentages summing to 100%.',
        stem: 'The best visual for Dataset 1 is a [[0]], while the best visual for Dataset 2 is a [[1]].',
        blanks: [
          { options: ['line graph', 'pie chart', 'compass rose'], answer: 0 },
          { options: ['line graph', 'pie chart', 'map scale'], answer: 1 }
        ],
        hint: 'Match continuous change over years to a trend chart and parts-of-a-whole percentages to a circle graph.',
        explain: 'A **line graph** clearly tracks year-by-year trends (2000–2024), while a **pie (circle) chart** displays percentage shares adding up to 100%.'
      },
      {
        type: 'mc', skill: sDataFreq, followUp: true,
        stimulus: `**Practice census-style table (invented): Annual Household Income Brackets in Oak District (40 Households)**

| Income bracket ($ thousands) | Number of households |
|---|---:|
| $0–$29k | 7 |
| $30k–$59k | 11 |
| $60k–$89k | 14 |
| $90k–$119k | 8 |`,
        stem: 'Which income bracket contains the **median** household in Oak District?',
        choices: [
          '$0–$29k',
          '$30k–$59k',
          '$60k–$89k',
          '$90k–$119k'
        ],
        answer: 2,
        hint: 'With 40 households (an even total), locate the 20th and 21st households using cumulative counts (`7`, `7 + 11 = 18`, `18 + 14 = 32`).',
        coach: [
          'Row 1 only covers households 1–7.',
          'Row 1 + Row 2 covers only `7 + 11 = 18` households—just short of the 20th and 21st.',
          null,
          'Households 19–32 all sit in the third row before reaching $90k–$119k.'
        ],
        explain: 'Total households = `40`, so the median falls between the **20th and 21st** households. Cumulative counts are `7` (row 1), `18` (row 2), and `32` (row 3)—placing both middle households inside **$60k–$89k**.'
      },
      {
        type: 'mc', skill: sDataCartoon,
        stimulus: '**Visual source comparison (invented):** A 1924 factory newsletter prints a staged group photograph of tidy, smiling workers beside a polished loom under the caption *"Happy Hands Build Prosperity."* A county health inspector\'s log from the same month notes high dust levels and three finger injuries in that weaving room.',
        stem: 'How does pairing the photograph with the inspector\'s log change a historian\'s evaluation of the photo?',
        choices: [
          'It shows the staged publicity photo emphasized an idealized message for readers while omitting documented workplace hazards.',
          'It proves the health inspector fabricated the log because workers smiled in the photo.',
          'It proves photographs are always secondary sources.',
          'It shows no one worked in the weaving room in 1924.'
        ],
        answer: 0,
        hint: 'Consider how a company-newsletter photo stages its subjects for an intended audience.',
        coach: [
          null,
          'Smiling for a posed newsletter camera does not disprove recorded safety hazards.',
          'A 1924 photograph is a primary source, though a selective and staged one.',
          'Both sources show workers in the weaving room.'
        ],
        explain: 'Company publicity photos are **staged for an audience**; comparing them against independent logs exposes what the camera frame left out.'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sDataGraphs,
        stimulus: F.fig(F.compareBars({
          title: 'Practice Data: County Household Heating Fuel',
          max: 60, width: 420, labelWidth: 110,
          rows: [
            { label: 'Natural gas', value: 48, color: '#2563eb', text: '48%' },
            { label: 'Electric', value: 32, color: '#16a34a', text: '32%' },
            { label: 'Propane', value: 14, color: '#ea580c', text: '14%' },
            { label: 'Wood / other', value: 6, color: '#64748b', text: '6%' }
          ]
        }), 'Practice data: percentage of county homes using each main heating source.'),
        stem: 'Based on the bar graph, how many percentage points **more** homes use natural gas than electric heat?',
        choices: ['14 points', '16 points', '20 points', '80 points'],
        answer: 1,
        hint: 'Subtract the Electric share (`32%`) from the Natural gas share (`48%`).',
        coach: [
          '14% is the share for Propane, not the difference between Natural gas and Electric.',
          null,
          'Check subtraction: `48 − 32`.',
          '80% is the *sum* of Natural gas and Electric (`48 + 32`), not the difference.'
        ],
        explain: '`48% − 32% = 16 percentage points`.'
      },
      {
        type: 'mc', skill: sDataGraphs,
        stimulus: F.fig(F.lineChart({
          title: 'Practice Data: Regional Bus Ridership (Millions)',
          labels: ['2019', '2020', '2021', '2022', '2023'],
          values: [24, 12, 15, 19, 22],
          ymin: 0, ymax: 30, ystep: 5,
          ylabel: 'Riders (millions)', xlabel: 'Year',
          width: 420, height: 220
        }), 'Practice data: annual ridership in millions from 2019 (24M) through 2023 (22M).'),
        stem: 'Which statement accurately describes the trend on the ridership line graph?',
        choices: [
          'Ridership reached its highest point in 2023.',
          'Ridership was identical in 2019 and 2022.',
          'Ridership climbed steadily every year from 2019 to 2023.',
          'Ridership fell sharply in 2020 and then rose steadily from 2020 to 2023, nearly returning to 2019 levels.'
        ],
        answer: 3,
        hint: 'Trace the line from 24 (2019) down to 12 (2020), then upward through 15, 19, and 22.',
        coach: [
          '2019 (24M) was still higher than 2023 (22M).',
          '2019 was 24M while 2022 was 19M.',
          'The line dropped sharply from 24M in 2019 to 12M in 2020.',
          null
        ],
        explain: 'Ridership dropped from **24M to 12M** in 2020, then recovered steadily to **22M** in 2023.'
      },
      {
        type: 'fill', skill: sDataStats,
        stimulus: 'Practice civic data (invented): Six monthly town meeting attendance counts were `18, 42, 24, 30, 12, 54`.',
        stem: 'What is the **range** of these attendance counts?',
        suffix: 'people',
        answer: [42],
        hint: 'Subtract the smallest count (`12`) from the largest count (`54`).',
        explain: 'Range = `maximum − minimum = 54 − 12 = 42 people`.'
      },
      {
        type: 'fill', skill: sDataStats,
        stimulus: 'Practice civic data (invented): Average monthly city water bills fell from `$60` in 2023 to `$51` in 2024 after leak repairs.',
        stem: 'By what **percent** did the average monthly bill decrease?',
        suffix: '%',
        answer: [15],
        hint: 'Divide the `$9` drop by the starting `$60` bill, then multiply by `100`.',
        explain: 'Drop = `$60 − $51 = $9`. Dividing by the original `$60` gives `9 ÷ 60 = 0.15`, or **15%**.'
      },
      {
        type: 'mc', skill: sDataMislead,
        stimulus: 'Practice data (invented): A graph comparing two clinics\' patient satisfaction scores (94% vs. 97%) starts its vertical axis at 90% and ends at 100%, making Clinic B\'s bar look over twice as tall as Clinic A\'s bar.',
        stem: 'Why is this bar graph visually misleading?',
        choices: [
          '97% is mathematically more than twice 94%.',
          'A truncated y-axis starting at 90% exaggerates a small 3-point difference.',
          'Bar graphs cannot display percentages.',
          'Patient satisfaction must always be drawn as a map.'
        ],
        answer: 1,
        hint: 'Look at the starting value of the vertical axis (90% instead of 0%).',
        coach: [
          '97 is only 3 percentage points above 94—nowhere near double.',
          null,
          'Bar graphs commonly display percentages when starting cleanly at 0%.',
          'Satisfaction scores are well suited to bar graphs starting at 0%.'
        ],
        explain: 'Starting the y-axis at **90%** rather than **0%** turns a tiny `3-point` gap into a bar that looks more than twice as tall.'
      },
      {
        type: 'mc', skill: sDataMislead,
        stimulus: 'Practice data (invented): District 1 has 1,000 registered voters and 60% voted. District 2 has 4,000 registered voters and 40% voted.',
        stem: 'Which district cast **more total ballots**?',
        choices: [
          'Both districts cast 1,000 ballots',
          'Neither district cast over 500 ballots',
          'District 1, because 60% is larger than 40%',
          'District 2, because 40% of 4,000 (1,600) is larger than 60% of 1,000 (600)'
        ],
        answer: 3,
        hint: 'Multiply each turnout percentage by its total number of registered voters.',
        coach: [
          '`0.60 × 1,000 = 600` and `0.40 × 4,000 = 1,600`.',
          'Both districts cast more than 500 ballots.',
          'Comparing percentages without checking total voters (`1,000` vs. `4,000`) is the base trap.',
          null
        ],
        explain: 'District 2 cast **1,600** ballots (`40% × 4,000`) compared with District 1\'s **600** (`60% × 1,000`).'
      },
      {
        type: 'mc', skill: sDataCartoon,
        stimulus: F.fig(F.svg(440, 210, 'Original political cartoon: a giant snowball labeled Unpaid Infrastructure Repairs rolls downhill toward a tiny snow shovel labeled Delayed Budget.',
          '<rect width="440" height="210" fill="#f8fafc" stroke="#1b2533" stroke-width="1.5"/>' +
          '<text x="220" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="#1b2533">Political Cartoon: "Saving Money Today"</text>' +
          '<polygon points="20,185 20,65 360,185" fill="#cbd5e1" stroke="#475569"/>' +
          '<circle cx="155" cy="86" r="36" fill="#fff" stroke="#1b2533" stroke-width="2"/>' +
          '<text x="155" y="83" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1b2533">UNPAID</text>' +
          '<text x="155" y="96" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1b2533">REPAIRS</text>' +
          '<rect x="330" y="156" width="16" height="28" fill="#ea580c" stroke="#1b2533"/>' +
          '<text x="372" y="152" font-size="9.5" font-weight="700" fill="#b91c1c">TINY SHOVEL:</text>' +
          '<text x="372" y="164" font-size="9.5" font-weight="700" fill="#b91c1c">DELAYED BUDGET</text>' +
          '<text x="220" y="202" font-size="11" font-style="italic" font-weight="700" text-anchor="middle" fill="#1b2533">Caption: "Look how little we spent this year!"</text>'
        ), 'Original practice cartoon: A huge snowball labeled "Unpaid Repairs" rolls downhill toward a tiny shovel labeled "Delayed Budget." Caption reads: "Look how little we spent this year!"'),
        stem: 'What point is this political cartoon making?',
        choices: [
          'Postponing needed repairs lets problems grow much bigger while making a delayed budget powerless to stop them.',
          'Cities should buy wider snow shovels before winter storms.',
          'Spending zero dollars on repairs guarantees roads stay smooth.',
          'Unpaid repairs shrink naturally as they roll downhill.'
        ],
        answer: 0,
        hint: 'Notice the growing snowball ("Unpaid Repairs") contrasted with the ironic caption ("Look how little we spent!").',
        coach: [
          null,
          'The snowball and shovel are symbols for repair debt and budget—not literal snow removal.',
          'The cartoon criticizes delaying spending, not praising zero spending.',
          'Snowballs grow larger rolling downhill, symbolizing escalating repair bills.'
        ],
        explain: 'The cartoon uses the rolling **snowball** and **ironic caption** to warn that delaying maintenance lets repair costs snowball out of control.'
      },
      {
        type: 'mc', skill: sDataCartoon,
        stimulus: '**Cartoon description (original):** A drawing shows a massive leaking water tank labeled *"CITY WATER MAIN."* Instead of replacing the rusted pipe, an official places one tiny sticky bandage labeled *"TEMPORARY PATCH #14"* over a gushing crack while water floods the street.',
        stem: 'What does *"TEMPORARY PATCH #14"* symbolize in this cartoon?',
        choices: [
          'Proof that sticky bandages can hold back city water mains',
          'The 14th street in the downtown business district',
          'Repeated short-term fixes that fail to solve a serious underlying infrastructure problem',
          'A medical kit kept inside city water trucks'
        ],
        answer: 2,
        hint: 'Notice the number "#14" and the tiny bandage against a gushing rusted pipe.',
        coach: [
          'Water floods the street around the tiny bandage—it fails.',
          '"#14" counts repeated patches, not a street name.',
          null,
          'A bandage on a water pipe is visual metaphor/symbolism, not a literal first-aid kit.'
        ],
        explain: 'Labeling the tiny bandage **"#14"** symbolizes repeated, inadequate stopgap measures used in place of lasting repairs.'
      },
      {
        type: 'fill', skill: sDataFreq,
        stimulus: `**Practice transit table (invented): Bus Wait Times in Minutes (19 Riders)**

| Wait time (minutes) | Number of riders |
|---|---:|
| 2 | 4 |
| 5 | 5 |
| 8 | 7 |
| 12 | 3 |`,
        stem: 'Using cumulative counts on this frequency table of 19 riders, what is the **median** wait time in minutes?',
        suffix: 'minutes',
        answer: [8],
        hint: 'Find the `(19 + 1) ÷ 2 = 10th` rider by adding rider counts from top (`4`, `4 + 5 = 9`, `9 + 7 = 16`).',
        explain: 'With 19 riders, the median is the **10th** rider. Rows 1 and 2 hold `4 + 5 = 9` riders, so the 10th rider sits in row 3 at **8 minutes** (note: do not blindly average `5` and `8` just because there are 4 rows!).'
      },
      {
        type: 'mc', skill: sDataFreq,
        stimulus: `**Practice civic table (invented): Books Read per Student in One Semester (27 Students)**

| Books read (interval) | Student count |
|---|---:|
| 0–2 books | 5 |
| 3–5 books | 10 |
| 6–8 books | 8 |
| 9–11 books | 4 |`,
        stem: 'A student guessed the median is in the **6–8 books** row *"because 6–8 sits near the middle and 8+4 is big."* Why is that wrong, and which interval holds the true median?',
        choices: [
          'The 14th student out of 27 (`(27 + 1) ÷ 2`) falls inside **3–5 books** because cumulative counts reach `5 + 10 = 15`.',
          'The median is 27 books because 27 students participated.',
          'The median falls in **9–11 books** because 11 is the highest number.',
          'It is impossible to narrow down the median interval from a frequency table.'
        ],
        answer: 0,
        hint: 'Find the 14th position (`(27 + 1) ÷ 2`) and add counts from the smallest interval upward (`5`, then `5 + 10 = 15`).',
        coach: [
          null,
          '27 is the total count of students, not the number of books read.',
          'Do not pick the maximum value when looking for the middle observation.',
          'Cumulative counts pinpoint exact median intervals cleanly.'
        ],
        explain: 'Total students = `27`, so the middle student is the **14th**. Row 1 covers students `1–5`, and Row 2 (`5 + 10 = 15`) covers students `6–15`—placing the median inside **3–5 books**.'
      }
    ]
  });

  /* ======================================================================
     LESSON 6: ss-cause — Cause, Effect, and Sequence in History (15m)
     ====================================================================== */
  const sCauseSeq = 'Read timelines and chronological order';
  const sCauseMulti = 'Distinguish root causes, triggers, and effects';
  const sCauseTrap = 'Separate causation from correlation and sequence';

  L({
    id: 'ss-cause',
    guided: true,
    objectives: [
      'Place historical milestones in chronological order and measure intervals on timelines',
      'Distinguish long-term root causes, immediate triggers, and short- or long-term effects',
      'Avoid mistaking sequence or correlation for proof of cause and effect'
    ],
    examples: {
      [sCauseSeq]: 'Reading timelines and sequence',
      [sCauseMulti]: 'Root causes, triggers, and effects',
      [sCauseTrap]: 'Sequence and correlation versus causation'
    },
    body: `
      **Quick check** · Put these three U.S. history milestones in chronological order from earliest to latest: ` + '`1920 (19th Amendment ratified)`' + `, ` + '`1848 (Seneca Falls Convention)`' + `, ` + '`1869 (Wyoming Territory grants women\'s suffrage)`' + `.

      :::solution Check your answer
      **1848** (Seneca Falls) → **1869** (Wyoming Territory) → **1920** (19th Amendment ratified). Checking exact years prevents backward claims about which event came first.
      :::

      Consider a city planning flyer about Oakridge:

      > ${oakridgeParksReport}

      Before reading further, predict what else might explain why neighborhoods with more parks have higher home prices—and why painting a crosswalk did not cause a bakery to open!

      :::solution Check your prediction
      Neighborhoods with higher land values or higher tax revenues may have been able to **build and maintain more parks** (reverse causation or a third factor like neighborhood wealth). Meanwhile, the bakery likely signed its lease months earlier—happening **after** the crosswalk does not mean the crosswalk caused it!
      :::

      If you watch the video, listen for the difference between an *immediate trigger* that starts a crisis and the *long-term causes* building underneath for years.

      {{video}}

      ## Reading timelines and sequence

      A **timeline** displays events in **chronological order** (from earliest date to latest) along a proportional scale. Reading dates and time spans carefully proves which events happened before others—and reminds you that a later event can never cause an earlier one.

      Why compute the number of years between timeline points? Because historical shifts like women's suffrage took decades of state-level experiments and organizing before becoming federal law.

      ${suffrageTimeline}

      {{check:0}}

      ## Root causes, triggers, and effects

      Historians break change into three layers: **long-term (root) causes** (deep conditions building over years), an **immediate trigger** (the single spark that sets off a crisis), and **effects** (short-term reactions and long-term outcomes). Separating those layers prevents treating the final spark as the *only* reason a major event happened.

      Why look beyond the immediate trigger? Because just as a dry forest needs years of drought before one match starts a wildfire, revolutions and recessions grow out of long-term pressures.

      :::example Layers of the American Revolution (1763–1783)
      - **Long-term causes:** Britain's war debt after 1763 led Parliament to tax colonies without colonial representation (Stamp Act, Townshend duties), clashing with colonial habits of self-government.
      - **Immediate trigger:** Armed clashes at Lexington and Concord in April 1775.
      - **Short-term effect:** Delegates formed the Continental Army and moved toward independence (1776).
      - **Long-term effect:** An independent United States drafted a written constitutional republic.
      :::

      {{check:1}}

      ## Sequence and correlation versus causation

      **Correlation** means two things move together (or occur near each other), whereas **causation** means one directly produces the other. Three classic GED traps confuse the two:
      - **Sequence trap (*post hoc*):** *"Event B happened after Event A, so A caused B."*
      - **Third-factor trap:** A hidden factor drives both A and B (hot weather drives *both* ice cream sales and sunburns).
      - **Reverse causation:** B actually causes A (big fires attract more firefighters—firefighters don't cause bigger fires!).

      Why test every causal claim for a missing third factor or reversed arrow? Because social studies tables show associations all the time without proving which force moved first.

      {{check:2}}

      ## Back to Oakridge parks and crosswalks

      Return to the two Oakridge flyers from the opening and apply what you learned about correlation, reverse causation, and sequence.

      {{check:3}}
    `,
    checks: [
      {
        type: 'fill', skill: sCauseSeq, contextInLesson: true, stimulus: suffrageTimeline,
        stem: 'According to the U.S. Women\'s Suffrage timeline, how many years passed between the **Seneca Falls Convention (1848)** and the **ratification of the 19th Amendment (1920)**?',
        suffix: 'years',
        answer: [72],
        hint: 'Subtract the earlier year (`1848`) from the later year (`1920`).',
        explain: '`1920 − 1848 = 72 years` passed between the 1848 Seneca Falls Convention and national ratification in 1920.'
      },
      {
        type: 'drag', skill: sCauseMulti,
        stimulus: '**Historical context (1930s Dust Bowl):** For decades, farmers plowed deep prairie grass across the Great Plains to plant wheat. When severe multi-year drought hit in the early 1930s, bare topsoil dried out and blew into massive dust storms across Oklahoma and neighboring states. Hundreds of thousands of families eventually migrated west toward California.',
        stem: 'Sort each historical factor from the Dust Bowl passage into **Long-term Cause**, **Immediate Trigger**, or **Effect**.',
        items: [
          'Decades of plowing deep prairie grass that held soil in place',
          'Severe multi-year drought drying the bare topsoil in the early 1930s',
          'Massive dust storms and migration of farm families westward'
        ],
        targets: [
          { label: 'Long-term Cause', answer: [0] },
          { label: 'Immediate Trigger', answer: [1] },
          { label: 'Effect', answer: [2] }
        ],
        hint: 'Separate the multi-decade land practice, the drought that set off the blowing soil, and the resulting storms and migration.',
        explain: 'Decades of plowing prairie grass built the **long-term vulnerability**. The 1930s drought served as the **trigger**, and massive dust storms plus westward migration were the **effects**.'
      },
      {
        type: 'mc', skill: sCauseTrap,
        stimulus: 'Practice health chart (invented): A county report observes that counties with more hospitals per 100,000 residents also record more treated pneumonia cases. A reader concludes: *"Hospitals cause residents to catch pneumonia."* ',
        stem: 'Which reasoning error explains why the reader\'s conclusion is flawed?',
        choices: [
          'Chronological timelines show hospitals were invented after pneumonia.',
          'Hospitals cannot treat pneumonia in counties under 100,000 residents.',
          'Reverse causation or third factor: larger, older, or sicker populations both need more hospitals and generate more diagnosed cases.',
          'Correlation means two numbers must always be subtracted.'
        ],
        answer: 2,
        hint: 'Ask whether hospitals create sick patients, or whether areas with more health needs and testing record more cases.',
        coach: [
          'Invention order does not explain why modern hospitals correlate with diagnosed cases.',
          'Population size per 100,000 is just a standard rate; hospitals do treat pneumonia.',
          null,
          'Correlation describes variables moving together, not subtraction.'
        ],
        explain: 'This is a **reverse-causation / third-factor** trap: areas with older populations and better medical diagnosis both build more hospitals and record more treated cases.'
      },
      {
        type: 'mc', skill: sCauseTrap, contextInLesson: true, stimulus: oakridgeParksReport,
        stem: 'How should a careful reader evaluate the two Oakridge flyer claims?',
        choices: [
          'The park flyer mistakes correlation for proof (wealthier areas may fund more parks), and the bakery flyer mistakes mere sequence for causation.',
          'Both flyers prove direct causation because parks and home prices correlate and the bakery opened after the crosswalk.',
          'Oakridge has zero parks in neighborhoods with lower home prices.',
          'Crosswalks always increase neighborhood home values within one week.'
        ],
        answer: 0,
        hint: 'Identify which flyer confuses *association* with cause, and which confuses *happening next* with cause.',
        coach: [
          null,
          'Neither correlation nor "after" proves one event caused the other.',
          'The report says "more than three public parks," not zero parks elsewhere.',
          'One week is far too short and no home-price change is linked to the crosswalk.'
        ],
        explain: 'Higher home prices and parks may share a **third factor** or reverse arrow (wealthier areas build parks), while opening a bakery after a crosswalk was painted is a **sequence (*post hoc*)** error.'
      }
    ],
    keyPoints: [
      'Read timelines left to right and check exact dates—an effect can never occur before its cause.',
      'Major historical turning points combine long-term root causes, an immediate trigger, and short- and long-term effects.',
      'Sequence ("B happened after A") and correlation ("A and B rise together") do not automatically prove causation.',
      'Always test causal claims for a hidden third factor or reverse causation.'
    ],
    quiz: [
      {
        type: 'mc', skill: sCauseTrap, followUp: true,
        prediction: 'Before viewing the choices, identify one **third factor** that could explain why both ice-cream sales and neighborhood bicycle thefts rise every July in Riverton.',
        predictionHint: 'Think about what weather and daylight changes happen in July.',
        stimulus: '**Practice civic data (invented):** Riverton police and commerce logs show that months with the highest ice-cream cone sales also have the highest bicycle theft reports. A flyer warns: *"Ice-cream shops attract bicycle thieves—ban summer ice-cream carts to stop bike theft!"*',
        stem: 'Why does the flyer\'s causal claim fail?',
        choices: [
          'Ice cream is only sold in winter months.',
          'Police logs never record the month of bicycle thefts.',
          'It relies on reverse causation because stolen bikes create ice cream.',
          'It mistakes correlation for causation: warm summer weather drives both outdoor ice-cream sales and more bicycles parked outdoors.'
        ],
        answer: 3,
        hint: 'Ask what seasonal condition increases both ice-cream eating and outdoor bike riding at the same time.',
        coach: [
          'Ice cream sales peak in warm summer months, not winter.',
          'The prompt states police logs recorded monthly reports.',
          'Reverse causation ("stolen bikes create ice cream") makes no sense here; look for a shared third factor.',
          null
        ],
        explain: '**Warm summer weather** is a **third factor** driving both ice-cream sales and outdoor bicycle riding, creating correlation without causation.'
      },
      {
        type: 'mc', skill: sCauseSeq, followUp: true,
        stimulus: suffrageTimeline,
        stem: 'Which event occurred **42 years before** the ratification of the 19th Amendment in 1920?',
        choices: [
          'Civil War ends (1865)',
          'Federal suffrage amendment first introduced in Congress (1878)',
          'Wyoming Territory grants women\'s suffrage (1869)',
          'Seneca Falls Convention (1848)'
        ],
        answer: 1,
        hint: 'Subtract `42` from `1920` (`1920 − 42 = ?`) and match that year on the timeline.',
        coach: [
          '1865 is not on this timeline and is `55 years` before 1920.',
          null,
          '`1920 − 1869 = 51 years`, not 42.',
          '`1920 − 1848 = 72 years`, not 42.'
        ],
        explain: '`1920 − 42 = 1878`, the year the federal suffrage amendment was first introduced in Congress.'
      },
      {
        type: 'mc', skill: sCauseMulti, followUp: true,
        stimulus: '**Historical summary (U.S. Civil War):** For decades before 1861, deep conflicts over the expansion of slavery, states\' rights, and economic differences divided North and South. After Abraham Lincoln was elected in November 1860, seven Southern states seceded. When Confederate forces fired on Fort Sumter in April 1861, open war began—leading ultimately to Union victory, emancipation, and the 13th, 14th, and 15th Amendments.',
        stem: 'In this sequence, what role did the **firing on Fort Sumter (April 1861)** play?',
        choices: [
          'It was a long-term economic cause dating back to 1800.',
          'It was an unrelated event that happened after Reconstruction ended.',
          'It was a long-term effect occurring after the 15th Amendment.',
          'It was the immediate trigger that turned sectional crisis into armed war.'
        ],
        answer: 3,
        hint: 'Separate multi-decade sectional tensions from the single April 1861 spark that opened fighting.',
        coach: [
          'Long-term conflicts over slavery and economics built up for decades before Fort Sumter.',
          'Fort Sumter opened the war in April 1861—before Reconstruction.',
          'The constitutional amendments came *after* the war as long-term effects.',
          null
        ],
        explain: 'Decades of conflict over slavery formed the **long-term causes**; the **firing on Fort Sumter** was the **immediate trigger** starting open warfare.'
      },
      {
        type: 'drag', skill: sCauseSeq,
        stem: 'Arrange these four events in **chronological order** from **Earliest (1st)** to **Latest (4th)**.',
        items: [
          '1776: Declaration of Independence adopted',
          '1787: U.S. Constitution drafted in Philadelphia',
          '1863: Gettysburg Address delivered',
          '1920: 19th Amendment ratified'
        ],
        targets: [
          { label: '1st (Earliest)', answer: [0] },
          { label: '2nd', answer: [1] },
          { label: '3rd', answer: [2] },
          { label: '4th (Latest)', answer: [3] }
        ],
        hint: 'Compare the four years: 1776, 1787, 1863, and 1920.',
        explain: 'Chronological order runs `1776` → `1787` → `1863` → `1920`.'
      },
      {
        type: 'mc', skill: sCauseTrap,
        stimulus: '**Practice civic claim (invented):** *"Last Monday, Oakridge installed new LED streetlights on Pine Street. On Wednesday, a thunderstorm knocked out power to three blocks. Therefore, LED streetlights caused the thunderstorm."* ',
        stem: 'Which logical fallacy does this claim commit?',
        choices: [
          'Reverse causation (thunderstorms installed the streetlights)',
          'Post hoc (mistaking time sequence for causation)',
          'Sampling bias in survey design',
          'Truncated y-axis manipulation'
        ],
        answer: 1,
        hint: 'Notice the argument relies entirely on Monday coming before Wednesday.',
        coach: [
          'Thunderstorms do not install streetlights.',
          null,
          'No survey was conducted.',
          'No graph or y-axis appears in this paragraph.'
        ],
        explain: 'Assuming Monday\'s streetlight installation caused Wednesday\'s storm simply because one happened before the other is the **sequence (*post hoc*)** error.'
      },
      {
        type: 'dropdown', skill: sCauseMulti,
        stimulus: 'In 1825, the opening of the Erie Canal cut shipping costs from Buffalo to New York City from about $100 a ton to under $10 a ton. Within twenty years, New York City\'s port trade surged and farm towns along the canal boomed.',
        stem: 'Lower shipping costs were an [[0]] of opening the Erie Canal, while New York City\'s trade boom over the next twenty years was a [[1]].',
        blanks: [
          { options: ['immediate effect', 'prior trigger', 'unrelated correlation'], answer: 0 },
          { options: ['long-term effect', 'root cause before 1825', 'reverse cause'], answer: 0 }
        ],
        hint: 'Match the direct drop in freight rates to the canal\'s immediate impact, and the twenty-year growth to its long-term outcome.',
        explain: 'Opening the canal immediately slashed shipping costs (**immediate effect**), which reshaped New York\'s trade and towns over decades (**long-term effect**).'
      }
    ],
    recall: [
      {
        type: 'mc', skill: sCauseSeq,
        stimulus: 'Timeline check: The U.S. Constitution was drafted in 1787, the Louisiana Purchase occurred in 1803, and the Erie Canal opened in 1825.',
        stem: 'Which statement about sequence is guaranteed by these dates?',
        choices: [
          'The Louisiana Purchase happened 38 years after the Erie Canal opened.',
          'The Erie Canal was built before the Constitution was drafted.',
          'The 1825 Erie Canal could not have caused the 1803 Louisiana Purchase.',
          'All three events occurred in the 1700s.'
        ],
        answer: 2,
        hint: 'Check the rule that an event in 1825 cannot cause an event that happened earlier in 1803.',
        coach: [
          '1803 came 22 years *before* 1825, not after.',
          '1825 is after 1787, not before.',
          null,
          '1803 and 1825 occurred in the 1800s.'
        ],
        explain: 'Because **1825** came after **1803**, the Erie Canal cannot be a cause of the Louisiana Purchase.'
      },
      {
        type: 'fill', skill: sCauseSeq,
        stimulus: 'Historical timeline check: The Homestead Act was signed into law in `1862`, and the Transcontinental Railroad was completed in `1869`.',
        stem: 'How many years after the Homestead Act was the Transcontinental Railroad completed?',
        suffix: 'years',
        answer: [7],
        hint: 'Subtract `1862` from `1869`.',
        explain: '`1869 − 1862 = 7 years`.'
      },
      {
        type: 'mc', skill: sCauseMulti,
        stimulus: 'Historical summary (World War I, 1914): For years, European powers built rival military alliances, expanded armies, and competed over colonies. In June 1914, the assassination of Archduke Franz Ferdinand set off declarations of war across the alliance system within weeks.',
        stem: 'In this historical account, what were the **rival military alliances and arms buildups**?',
        choices: [
          'Long-term root causes that made Europe explosive before 1914',
          'Immediate triggers occurring after August 1914',
          'Short-term peace treaties signed in 1918',
          'Irrelevant coincidences unrelated to the war'
        ],
        answer: 0,
        hint: 'Separate conditions building over years from the June 1914 assassination.',
        coach: [
          null,
          'The assassination in June 1914 was the immediate trigger; alliances built up over many prior years.',
          '1918 treaties came at the *end* of the war.',
          'Historians treat the alliance system as a central root cause.'
        ],
        explain: 'Years of **rival alliances and arms buildups** created the **long-term root causes**, while the assassination served as the immediate trigger.'
      },
      {
        type: 'mc', skill: sCauseMulti,
        stimulus: 'Historical summary (1929–1933): During the 1920s, risky stock speculation and weak bank regulations grew widespread. After the October 1929 stock market crash, panicked depositors rushed to withdraw cash, causing thousands of banks to fail and unemployment to surge past 20% by 1933.',
        stem: 'According to the passage, what was a major **effect** of panicked depositors rushing to withdraw cash?',
        choices: [
          'Thousands of banks failed and unemployment surged.',
          'Risky stock speculation began in 1935.',
          'Bank regulations became stricter in 1920.',
          'Depositors avoided banks before the 1920s boom.'
        ],
        answer: 0,
        hint: 'Look at the clause introduced by "causing" in the final sentence.',
        coach: [
          null,
          'Speculation happened during the 1920s before the crash.',
          'Weak bank regulations were a long-term cause in the 1920s, not an effect of 1929 bank runs.',
          'Panicked runs happened *after* the October 1929 crash.'
        ],
        explain: 'Bank failures and surging unemployment were direct **effects** of the post-crash banking panic.'
      },
      {
        type: 'mc', skill: sCauseTrap,
        stimulus: 'Practice civic data (invented): A city report notes that neighborhoods with more snowplows operating during storms also record more winter car accidents. A blogger claims: *"Operating snowplows causes winter car accidents."* ',
        stem: 'Why is the blogger\'s claim flawed?',
        choices: [
          'Accidents never happen when snow is on the road.',
          'Snowplows are counted in feet instead of trucks.',
          'Heavy snow and ice (a third factor) cause both more accidents and more snowplows being dispatched.',
          'Snowplows operate only during July heatwaves.'
        ],
        answer: 2,
        hint: 'Ask what weather condition drives both road accidents and snowplow dispatch at the same time.',
        coach: [
          'Snow and ice increase accident rates.',
          'Units are not the issue—the causal arrow is.',
          null,
          'Snowplows operate in winter storms, not July heatwaves.'
        ],
        explain: '**Severe winter weather** is the **third factor** triggering both snowplow deployment and slippery-road crashes.'
      },
      {
        type: 'mc', skill: sCauseTrap,
        stimulus: 'Practice workplace note (invented): "Our warehouse switched from paper clipboards to tablet scanners on May 1. On May 10, a delivery van got a flat tire on Highway 9. Tablet scanners clearly caused the flat tire."',
        stem: 'What makes this conclusion invalid?',
        choices: [
          'Warehouse workers cannot read paper clipboards.',
          'It relies on the sequence fallacy (*post hoc*): happening after May 1 does not prove tablet scanners caused a highway flat tire.',
          'Highway 9 has zero delivery vans.',
          'May 10 came before May 1.'
        ],
        answer: 1,
        hint: 'Check whether there is any plausible causal link or just one date following another.',
        coach: [
          'Nothing suggests workers couldn\'t read clipboards.',
          null,
          'The van was driving on Highway 9.',
          'May 10 is nine days *after* May 1.'
        ],
        explain: 'Assuming May 1 software changes caused a May 10 flat tire solely because one occurred before the other is the **sequence (*post hoc*)** trap.'
      }
    ]
  });
})();
