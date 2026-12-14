(function(G){
  const add=G.assessmentBank('science');
  const study=(title,body,...rows)=>({text:'**'+title+'** · Simulated research data\n\n'+body,rows});
  const group=(name,topic,a,b)=>add(name,topic,'122',[a,b],{skills:'012',context:'workplace'});
  group('plants',0,
    study('Nursery trial','A grower randomly assigns 60 similar seedlings to equal groups. All get identical soil, pots and light. After four weeks, average height gains are shown.\n\n|Water daily|20 mL|40 mL|60 mL|\n|---|---|---|---|\n|Gain (cm)|3|8|6|',
      's-graphs|Which measurement is the response variable?|Height gain|Water volume|Soil type|Pot size|The grower changes water volume and measures how much the plants grow.',
      's-method|Why is the statement “More water always increases growth” poorly supported?|Growth drops from the middle to the highest dose.|All pots get equal light.|The plants had four weeks to grow.|There were equal numbers in each group.|The 60 mL group gained less than the 40 mL group, a direct counterexample.',
      's-stats|What was the mean gain in cm across all 60 seedlings, rounded to one decimal place?|5.7|#|||Equal group sizes give each mean equal weight. Divide 17 by 3 and round.'),
    study('Seed storage','Each of three warehouses stores 80 seeds from the same batch for six months. One warehouse stays at 5°C, another at 15°C and another at 25°C. Humidity varies by site. In identical germination trays, 72, 60 and 44 seeds sprout respectively.',
      's-cells|What outcome is used here as a sign that a seed is viable?|Sprouting|Storage temperature|Time in storage|Warehouse humidity|A sprout is observable evidence that growth has begun.',
      's-method|Which change would best isolate the effect of temperature?|Hold humidity constant across storage conditions.|Use different seed varieties at each site.|Give warmer seeds more time to sprout.|Test only the largest seeds at 5°C.|Humidity varies with location and could explain some of the difference.',
      's-stats|How many percentage points separate the sprouting rates at 5°C and 25°C?|35|#|||72/80 is 90% and 44/80 is 55%. Subtract the two rates.'));
  group('populations',0,
    study('Pond census','Technicians survey equal lengths of two shorelines. Pond A has reeds and Pond B has bare banks.\n\n|Young frogs counted|May|June|July|\n|---|---|---|---|\n|Pond A|24|30|42|\n|Pond B|20|16|14|\n\nA volunteer credits the reeds for the difference.',
      's-graphs|Which observation was recorded at Pond B?|Counts fell each month.|Counts peaked in July.|Counts rose by six overall.|Counts stayed constant.|The recorded sequence is 20, 16, 14.',
      's-reasoning|What additional evidence would most strengthen the volunteer’s explanation?|A similar pattern after randomly adding reeds to some comparable ponds|A photograph of one frog near reeds|A second copy of the July count|A description of the volunteer’s experience|A randomized comparison helps separate reed cover from other pond differences.',
      's-ecosystems|By what percent did the count at Pond A change from May to July?|75% increase|43% increase|18% increase|175% increase|The increase was 18 relative to the May baseline of 24.'),
    study('Bacterial cultures','Lab workers split a bacterial culture between two dishes. At hour zero each has 200 visible colonies. After treatment, dish A has 50 colonies and untreated dish B has 400. A second worker finds that descendants of several surviving colonies grow in fresh treated dishes.',
      's-evolution|Which observation suggests some bacteria can grow with the treatment present?|Descendants grew in treated dishes.|Dish B started with 200 colonies.|The culture was split in two.|The untreated count rose.|Growth in fresh treatment provides direct evidence of tolerance.',
      's-method|Which comparison would best test whether tolerance is inherited?|Grow descendants of survivors and original stock under identical treatment.|Use a larger dish only for survivors.|Count the survivors twice on the first day.|Compare the two dishes before treatment only.|Different lineages under the same conditions can reveal persistence of the trait.',
      's-stats|At the end, how many times as large is the untreated colony count as the treated count?|8|#|||Divide 400 by 50. The initial counts are irrelevant to this ratio.'));
  group('thermal',1,
    study('Delivery containers','A kitchen fills containers with equal amounts of water at 80°C. After 30 minutes in the same room, the water is 52°C in steel, 65°C in foam-lined steel and 60°C in glass. Only the glass container has no lid.',
      's-energy|Which container showed the smallest temperature drop?|Foam-lined steel|Glass|Plain steel|All three cooled equally|The highest final temperature represents the smallest loss from the shared start.',
      's-method|How could the kitchen make a fairer comparison of wall materials?|Use identical lids on all three.|Start the glass container hotter.|Double the volume in steel.|Measure glass after just 15 minutes.|An open top provides a second route for heat loss.',
      's-formulas|What was the average rate of temperature decrease in the glass container in °C per minute, rounded to two decimals?|0.67|#|||Divide the 20-degree change by 30 minutes.'),
    study('Melting wax','A technician heats a wax sample with constant power.\n\n|Minutes|0|2|4|6|8|\n|---|---|---|---|---|---|\n|Temperature (°C)|20|36|52|52|60|\n\nBoth liquid and solid wax are visible at minute 5.',
      's-matter|During which interval was the recorded temperature constant?|4–6 minutes|0–2 minutes|2–4 minutes|6–8 minutes|Both endpoints of the 4–6 interval are 52°C.',
      's-reasoning|Which observation best supports a phase change during heating?|Solid and liquid coexist while the temperature levels off.|The heater uses electricity.|The reading starts above zero.|The final temperature exceeds 36°C.|Energy can go into melting while temperature remains steady.',
      's-graphs|If the initial 0–4 minute rate had continued, what temperature in °C would be expected at minute 8?|84|#|||The initial increase was 32°C in four minutes. Add another 32 to 52.'));
  group('forces',1,
    study('Cart track','A 2 kg cart starts from rest on a level track. Sensors measure acceleration for three net forces.\n\n|Force (N)|2|4|6|\n|---|---|---|---|\n|Acceleration (m/s²)|1|2|3|',
      's-motion|Which quantity stayed constant across trials?|Cart mass|Net force|Acceleration|Final speed after one second|Every trial used the same 2 kg cart.',
      's-method|How should a worker test whether acceleration depends on mass?|Change mass while keeping net force fixed.|Double mass and force together.|Use only the existing readings.|Change the track angle for each mass.|The existing trials change force. A mass experiment needs a fixed net force.',
      's-formulas|If the pattern holds, what net force in newtons gives an acceleration of 4.5 m/s²?|9|#|||Each acceleration reading is half the force reading. Double 4.5.'),
    study('Loading dock','A crew raises the same crate 1.5 m using three ramps. Average pushing force is parallel to each ramp. Work in joules equals force in newtons times distance in meters.\n\n|Ramp|A|B|C|\n|---|---|---|---|\n|Length (m)|3|5|6|\n|Force (N)|210|130|110|',
      's-work|Which measurement describes the effort per unit of distance pushed?|Force|Vertical rise|Crate mass|Ramp length|Work divided by distance gives the applied force.',
      's-reasoning|A worker claims the longest ramp requires the least work. How should this be checked?|Compare force times length for each ramp.|Compare only the force readings.|Rank only the lengths.|Divide height by force.|A smaller force acts over a longer distance, so the products matter.',
      's-work|How many more joules are required on C than on A?|30|#|||C requires 660 J and A requires 630 J. Subtract to compare.'));
  group('weather',2,
    study('Downtown weather','Two sensors at the same height record air temperature at the same time. One is above a parking lot and one above a lawn.\n\n|Site|Noon|4 pm|8 pm|\n|---|---|---|---|\n|Lot (°C)|31|37|32|\n|Lawn (°C)|29|32|26|',
      's-weather|At what recorded time was the lot warmest?|4 pm|Noon|8 pm|Midnight|The largest lot reading is 37°C.',
      's-method|Which procedure would best detect a systematic difference between the sensors themselves?|Run them side by side before comparing sites.|Move both into separate buildings.|Record only the warmer sensor.|Take one reading on a second lawn.|Side-by-side sensors experience the same air. A persistent difference then suggests instrument bias.',
      's-graphs|How much larger was the gap between sites at 8 pm than at noon, in °C?|4|#|||The late gap is 6 and the early gap is 2. Subtract 2 from 6.'),
    study('Storm station','At a coastal station, readings at 6 am, 9 am and noon show air pressure of 1014, 1008 and 999 hPa. Wind speeds at those times are 12, 18 and 30 km/h. The weather office flags a fall of at least 10 hPa within six hours.',
      's-weather|Which trend appears in the records?|Pressure falls as wind speed rises.|Both readings rise.|Wind speed stays steady.|Pressure first rises then falls.|Pressure decreases twice while wind increases twice.',
      's-reasoning|Why are these records insufficient to predict every future storm?|They cover one place during a single six-hour period.|They include two variables.|All intervals are equally spaced.|The units differ between variables.|A forecasting rule needs testing across many independent weather events.',
      's-graphs|By how many hPa did the six-hour pressure drop exceed the flag threshold?|5|#|||The drop is 1014 − 999 = 15 hPa. Subtract the 10 hPa threshold.'));
  group('ground',2,
    study('Model watershed','Workers pour 500 mL onto each sloped tray. Tray 1 has gravel, tray 2 has packed clay and tray 3 has grass over soil. After five minutes the collected runoff volumes are 150, 420 and 100 mL. The trays have equal surface areas.',
      's-resources|Which surface produced the most runoff?|Packed clay|Gravel|Grass over soil|All produced 500 mL|The second tray yielded 420 mL, the highest collection.',
      's-method|What should be measured to test whether the trays also differ in erosion?|Dry mass of sediment in each runoff sample|Color of the original watering can|Number of workers|Area of the collection room|Erosion moves soil particles. Dry sediment mass measures transported material.',
      's-stats|What percent of the water applied to gravel was recovered as runoff?|30%|70%|15%|3%|The recovered fraction is 150/500. Multiply by 100.'),
    study('Fault monitoring','Survey crews measure separation between two markers on opposite sides of a fault.\n\n|Year|2015|2018|2021|2024|\n|---|---|---|---|---|\n|Distance (mm)|5000|5012|5024|5036|\n\nAn engineer wants to forecast future displacement.',
      's-earth|What did crews directly measure?|Distance between markers|Depth of the fault|Energy stored in rock|Time of the next earthquake|Only marker separation is listed as a measured quantity.',
      's-reasoning|Which assumption is needed to project the trend another six years?|The average separation rate remains similar.|The markers start at zero distance.|No other faults exist.|Each reading is exactly one year apart.|A linear projection extends the past rate into the future.',
      's-formulas|What was the average annual increase in millimeters per year over the record?|4|#|||The total change of 36 mm spans nine years, not four years.'));
  const extra={
    inherit:'s-stats|In a simulated habitat survey, 12 of 40 tagged animals return. At that rate how many of 150 tagged animals would return?|45|#|||Multiply the observed fraction 12/40 by 150.',
    motion:'s-energy|A stretched band is held motionless. Which energy store increases as the band stretches?|Elastic potential|Kinetic|Nuclear|Chemical energy in fuel|Deformation stores energy that can be released as motion.',
    formula:'s-work|Power equals work divided by time. Find the power in watts for 1,800 joules in 12 seconds.|150|#|||Divide 1,800 joules by 12 seconds.',
    sky:'s-weather|A station reports that the air holds 70% of the water vapor it could hold at the same temperature. What quantity is reported?|Relative humidity|Wind speed|Rainfall depth|Air pressure|The percentage compares current vapor with saturation at that temperature.',
    control:'s-method|Students test a fertilizer on identical plants but give treated plants twice the water. Which change isolates fertilizer effects?|Give all plants the same amount of water.|Use a different species for each group.|Measure only the treated plants.|Give both groups fertilizer.|The extra water is another possible cause of a growth difference.',
    density:'s-motion|A runner completes 300 m in 50 s, rests 10 s, then travels 100 m in 20 s. What is the average speed over the entire session in m/s?|5|#|||The full 400 m takes 80 seconds including rest. Divide distance by total time.'
  };
  const pair=(name,topic,dok,skill,a,b)=>add(name,topic,dok,[a,b,extra[name]].filter(Boolean),{skills:[skill]});
  pair('cell',0,1,0,
    's-cells|A membrane lets water through but blocks large proteins. Which term fits this observation?|Selective permeability|Cell division|Photosynthesis|Mutation|The membrane permits some substances to cross while restricting others.',
    's-dna|A report compares sequences ATCG and ATTG from the same location in two samples. Which change is visible?|One base substitution|Loss of two bases|Duplication of the sequence|Reversal of every base|Both sequences have four letters. Only the third letter differs.');
  pair('inherit',0,2,2,
    's-heredity|Each of two parents independently passes either allele T or t with equal probability. What is the chance of offspring with two t alleles?|25%|50%|75%|100%|Multiply the two independent one-half probabilities.',
    's-ecosystems|In a model food chain, 10% of energy reaches each next level. Plants store 24,000 kJ. How many kJ reach animals that eat the plant eaters?|240|#|||Two transfers occur. First 2,400 kJ reach plant eaters, then one tenth reaches their predators.');
  pair('control',0,2,1,
    's-method|Volunteers choose whether to try a new study routine. Those who choose it improve most. What would reduce the effect of motivation on group assignment?|Randomly assign willing volunteers to routines.|Select only the most motivated volunteers for the new routine.|Use a different final test for each group.|Discard low scores from the new group.|People who volunteer for the routine may already differ. Random assignment reduces that bias.',
    's-ecosystems|A team estimates wildflower abundance by sampling only beside paths. Which change would make the estimate more representative of the whole field?|Use randomly located equal-sized plots across the field.|Count twice on the same path.|Choose only plots with blooms.|Measure the widest path.|Random sites give plants away from paths a chance to enter the sample.');
  pair('body',0,1,0,
    's-body|Blood leaving a lung has more oxygen than blood entering it. Which process best accounts for the measurement?|Gas exchange|Digestion|Blood clotting|Water filtration|Oxygen moves from air spaces into blood at the lung surface.',
    's-cell-processes|Leaf disks release oxygen under bright light when carbon dioxide and water are available. What process supplies this oxygen?|Photosynthesis|Fermentation|Diffusion alone|Cell division|During photosynthesis, light energy drives reactions that release oxygen from water.');
  pair('chart',0,2,2,
    G.barItem('s-graphs','A simulated survey covered 20 equal plots. Which species averaged 1.5 sightings per plot?',['Finch','Wren','Robin','Crow'],[20,40,30,15],'sightings','Robin','Multiply 1.5 by 20 to find the required total of 30.'),
    G.barItem('s-graphs','In simulated counts, which habitat has twice as many nests as the marsh?',['Woods','Marsh','Pasture','Dunes'],[32,12,18,24],'nests','Dunes','Twice 12 is 24. Compare the totals for the four habitats.'));
  pair('hypothesis',0,1,1,
    's-method|A researcher predicts that longer daylight increases flowering. The independent variable is [[0]].|hours of daylight|number of flowers|plant height at harvest|number of petals|The proposed cause is the length of light exposure.',
    's-health|An anonymous survey asks how many hours each person slept yesterday. The data source is [[0]].|self-report|a controlled experiment|a genetic test|a sensor recording|Participants describe their own behavior from memory.');
  pair('ecology',0,3,1,
    's-ecosystems|A lake loses fish after a fertilizer spill during a hot week. Which investigation best separates heating from fertilizer effects?|Compare replicated tanks with and without fertilizer at each of two temperatures.|Compare a hot fertilized tank to a cool untreated tank.|Test several doses only in hot water.|Count fish once after the spill.|Testing each combination separates the effects and can reveal interaction between them.',
    's-evolution|Darker beetles are more common near dark rocks. Which test best separates camouflage from an inherited preference for dark ground?|Place equal numbers of stationary light and dark models on both backgrounds and count attack marks.|Watch which rocks live beetles choose.|Count only dark beetles at one site.|Compare beetle sizes in a jar.|Models cannot choose habitat. Differences in attacks across matched backgrounds can test visibility to predators.');
  pair('classify',0,2,1,
    G.sortItem('s-method','Sort these observations of a leaf.',['Width 4 cm','Rough texture','Dark green','Mass 2 g'],'Quantitative','Qualitative','Width and mass have numerical measurements. Texture and color describe qualities.'),
    G.sortItem('s-method','A lab changes light color and counts bubbles. Sort these parts of the experiment.',['Lamp distance held fixed','Number of bubbles','Bubbles per minute','Same water volume'],'Controlled condition','Measured outcome','Distance and volume stay fixed. Bubble counts and rates are recorded results.'));
  pair('atoms',1,1,0,
    's-atoms|Two atoms have 8 protons each but different neutron counts. They are [[0]].|isotopes of one element|different elements|identical in mass|necessarily ions|The proton count defines the element. The neutron difference changes the isotope.',
    's-reactions|Which observation most directly indicates formation of a new substance?|A solid with new properties forms when two clear solutions mix.|A wire bends.|Ice melts.|A crystal is crushed.|A precipitate can be a reaction product. Changing size or state alone need not change composition.');
  pair('formula',1,1,2,
    's-electricity|Using V = IR, find the voltage across a 6 ohm resistor carrying 2.5 amperes.|15|#|||Multiply current by resistance, 2.5 × 6 = 15 volts.',
    's-waves|Wave speed equals frequency times wavelength. What speed in m/s results from 50 Hz and 0.4 m?|20|#|||Multiply 50 cycles per second by 0.4 meter per cycle.');
  pair('dissolve',1,2,1,
    's-solutions|A student wants to know whether stirring changes how much salt can ultimately dissolve. What should be compared?|Mass dissolved at saturation at equal temperature and volume|Time for the first grain to disappear|Speed of the stirring rod|Temperature of an empty cup|Dissolving faster and dissolving a larger final quantity are different outcomes.',
    's-reactions|Gas escapes from an open flask and its measured mass drops. What change best checks conservation of total mass?|Include the collected gas and flask contents in both mass measurements.|Double the starting liquid.|Weigh only the gas afterward.|Record the liquid volume instead.|An open measurement omits escaping matter. Account for all products and reactants.');
  pair('motion',1,1,0,
    's-motion|A speed sensor reads 4, 4, 4 and 4 m/s at one-second intervals. Which statement describes the readings?|Recorded speed is constant.|The object is stationary.|Direction is known.|Speed doubles every second.|Each reading has the same nonzero magnitude. No direction was recorded.',
    's-waves|A trace shows the same spacing between crests but taller peaks above the center line. Which quantity increased?|Amplitude|Wavelength|Distance between crests|Number of cycles shown|Amplitude measures displacement from the center line.');
  pair('density',1,2,2,
    's-matter|A 54 g object raises a water reading from 40 to 60 mL when submerged. Density is mass divided by volume. Find its density in g/mL.|2.7|#|||The object displaces 20 mL. Divide 54 by 20.',
    's-energy|A 600 W motor runs for 20 s and delivers 9,000 J of useful work. Input energy equals power times time. What is its efficiency?|75%|15%|67%|133%|Input is 12,000 J. Divide useful output by input.');
  pair('repeat',1,2,1,
    's-method|One of five balance readings is ten times the others. What should a careful investigator do first?|Check the units and calibration, then repeat the measurement.|Delete it without comment.|Report only that reading.|Change it to the average.|Investigate a possible measurement error before deciding whether exclusion is justified.',
    's-method|A sound meter always reads 5 dB high against a reference. Why will taking 100 readings alone fail to correct this?|The offset affects every reading in the same direction.|Averages always increase error.|One reading is necessarily more accurate.|Sound cannot be measured repeatedly.|A consistent calibration error persists in the average.');
  pair('design',1,2,1,
    's-waves|A worker compares two sound barriers using different speakers. What revision best tests the barrier material alone?|Use the same recorded sound, volume and distances for both.|Move the microphone nearer for the thicker barrier.|Use music for one and speech for the other.|Change volume until readings match.|Keep source and geometry fixed so differences can be attributed to the barriers.',
    's-electricity|A technician tests wire length and resistance. Longer wires also happen to be thinner. Why is the result ambiguous?|Thickness also varies with length.|Resistance cannot be measured.|Length is an outcome variable.|Long wires always carry zero current.|Two properties changed together, so their separate effects cannot be inferred.');
  pair('balance',1,1,1,
    's-energy|To measure energy used by an appliance over a day, which measurement plan fits best?|Read a cumulative energy meter at the start and end.|Measure the cord length.|Record peak power once.|Count the appliance buttons.|The difference between meter readings covers the whole interval.',
    's-matter|Which instrument directly measures the volume of a small liquid sample?|Graduated cylinder|Balance|Spring scale|Thermometer|A graduated cylinder has marks in volume units.');
  pair('sky',2,1,0,
    's-solar|Which motion accounts for alternating daylight and darkness at most locations on Earth?|Earth rotating on its axis|Earth orbiting the Sun once a year|The Moon orbiting Earth|Seasonal changes in tilt|Rotation turns a location toward and away from sunlight.',
    's-universe|A galaxy is described as two million light-years away. What does this number measure?|Distance|Mass|Brightness|Temperature|A light-year is the distance light travels in one year.');
  pair('round',[1,0],2,2,
    's-solutions|A mixture contains 12 g of salt in 300 mL of solution. Water is added to make 600 mL total. How many grams of salt are now in each 100 mL?|2|#|||The 12 grams are distributed across six 100 mL portions.',
    's-body|A simulated pulse record shows 18 beats in 15 seconds at rest and 29 in 15 seconds after walking. What is the increase in beats per minute?|44|#|||The difference is 11 beats per quarter minute. Multiply by four.');
})(window.GED);

