(function(G){
  const add=G.assessmentBank('math');
  const old=G.flattenTest(G.tests['math-1']).map(it=>it.q);
  const from=i=>typeof i==='number'?old[i]:i;
  const extra={
    order:'m-order-ops|Find 18 − 2 × (7 − 4)².|0|9|144|12|Square the difference of 3 first. Twice 9 uses all 18.',
    discount:'m-percent-change|A supplier increases a rate by 10%, then cuts the higher rate by 10%. How does the result compare to the original?|1% lower|Unchanged|1% higher|10% lower|Test $100. After the increase it becomes $110. Subtracting $11 leaves $99.',
    bill:'m-equation-word|A bookstore earns $6 per book after costs. After paying a $90 fair fee it has $138 profit. How many books did it sell?|38|#|||Before the fee it earned $228. Divide by $6 per book.',
    line:'m-line-equations|Which line contains (−2, 1) and (2, 13)?|y = 3x + 7|y = 4x + 9|y = 3x − 7|y = 6x + 13|Rise 12 over run 4 gives 3. At x = 2 subtract 6 from 13 for the intercept.',
    center:'m-central-tendency|A team records 8, 11, 14, 14 and 18 minutes. What is the range in minutes?|10|#|||Subtract the shortest time from the longest.',
    factor:'m-factoring|Which product equals 4x² − 25?|(2x − 5)(2x + 5)|(4x − 5)(x + 5)|(2x − 5)²|(x − 5)(x + 5)|This is the difference of the squares of 2x and 5.',
    sub:'m-functions|A table lists f(1) = 4, f(2) = 7 and f(3) = 12. Find f(3) − f(1).|8|#|||Subtract the outputs, 12 − 4.',
    split:'m-ratios|A crew needs 36 liters of a mixture with 2 parts concentrate to 7 parts water. How many liters of water are needed?|28|#|||Nine parts total 36 liters. Each part is 4 liters, so seven parts use 28 liters.'
  };
  function pair(name,area,dok,code,a,b,practice=false,section=1) {
    add(name,area,dok,[from(a),from(b),extra[name]].filter(Boolean),{practice,section,context:practice?'workplace':'academic'});
    const indicators={
      order:['Q.2.b','Q.2.a','Q.2.b'],number:['Q.1.a','Q.1.b'],roots:['Q.2.c','Q.1.d'],
      compare:['Q.1.a','Q.1.c'],sort:['Q.1.a','Q.2.a'],cash:['Q.2.e','Q.2.e'],powers:['Q.2.e','Q.3.a']
    };
    G.tests.math.slots.at(-1).variants.forEach(([q],i)=>{
      q.indicator=indicators[name]?.[i] || code;
      if(practice) q.practice=({model:'MP.2.a',bill:'MP.2.a',limit:'MP.2.a',area:'MP.2.a',forecast:'MP.5.a',intercept:'MP.2.c'})[name] || 'MP.1.e';
    });
  }
  pair('order',0,1,'Q.2',0,'m-fractions-ops|Evaluate 3/4 ÷ 1/8 − 2.|4|6|2|8|Dividing by an eighth gives six. Subtract two last.',false,0);
  pair('number',0,1,'Q.1',1,'m-factors|What is the least common multiple of 6 and 15?|30|3|60|90|Multiples of 15 start at 15 and 30. Only the second is divisible by 6.',false,0);
  pair('evaluate',2,1,'A.1',2,'m-expressions|Simplify 4(a − 2) − 3a.|a − 8|a − 2|7a − 8|a + 8|Distribute 4 to both terms before combining 4a and −3a.');
  pair('roots',0,1,'Q.2',3,'m-signed-numbers|What is the distance from −8 to 3 on a number line?|11|#|||Count 8 units to zero and 3 more to reach 3.',false,0);
  pair('compare',0,1,'Q.1',4,'m-exponents|Which expression equals 7^3 × 7^2?|7^5|49^5|7^6|14^5|The product contains five factors of seven.',false,0);

  pair('discount',0,2,'Q.3',6,'m-interest|After 3 years an investment of $800 has earned $96 in simple interest. What annual percentage rate was used?|4%|12%|3%|8%|The yearly interest is $32. Divide 32 by 800 to get 0.04.',true);
  pair('rates',0,2,'Q.3',23,'m-proportions|A print shop runs two identical presses for 4 hours to finish 960 flyers. How many hours would three presses need for 1,800 flyers at that rate?|5|#|||One press prints 960 ÷ 8 = 120 per hour. Three print 360 per hour, so divide 1,800 by 360.',true);
  pair('scale',0,1,'Q.3',5,'m-ratios|A blueprint uses 1 inch for 8 feet. How many feet does 3.5 inches represent?|28|#|||Multiply 3.5 by 8 feet per inch.');
  pair('powers',0,1,'Q.2','m-sci-notation|A sensor records 2 × 10^4 readings each day. How many readings are collected in 30 days?|6 × 10^5|6 × 10^4|2 × 10^6|6 × 10^6|Multiply 20,000 by 30 for 600,000, then write it in scientific notation.',43);
  pair('percent',0,1,'Q.3',24,'m-percent-change|A $50 fare increases by 12%. What is the new fare in dollars?|56|#|||Add 0.12 × 50, or $6, to $50.');
  pair('split',0,2,'Q.3',41,'m-percents|A store takes 20% off a $150 mixer, then adds 5% sales tax. What is the final cost?|$126|$127.50|$120|$157.50|Apply the tax to the reduced price of $120. The tax is $6.',true);
  pair('cash',0,2,'Q.2',42,'m-word-problems|A delivery driver loads 43 boxes weighing 12.5 lb each. The van can carry 700 lb of boxes. How many more whole boxes of that weight can fit?|13|#|||Capacity is 700 ÷ 12.5 = 56 boxes. Subtract the 43 already loaded.',true);
  pair('sort',0,1,'Q.1',20,{type:'drag',lesson:'m-signed-numbers',points:2,stem:'Sort the expressions by sign.',items:['−3 × 4','−2 − (−5)','(−3)²','6 ÷ (−2)'],targets:[{label:'Positive',answer:[1,2]},{label:'Negative',answer:[0,3]}],explain:'The four results are −12, 3, 9 and −3. Subtracting a negative adds its opposite.'},false,0);

  pair('circle',1,1,'Q.4',11,'m-perimeter-area|A rectangle has area 63 square feet and width 7 feet. Find its perimeter in feet.|32|#|||The length is 63 ÷ 7 = 9 feet. Double 9 + 7.');
  pair('diagonal',1,2,'Q.4',12,'m-circles|A circular sign needs 31.4 ft of trim around its edge. Using 3.14 for π, how many square feet of paint coverage are needed for one face?|78.5|314|15.7|98.6|Divide the circumference by π for a diameter of 10 ft. Square the radius of 5 and multiply by 3.14.',true);
  pair('volume',1,1,'Q.5',17,'m-volume|A box holds 720 cubic inches and has a base area of 90 square inches. How tall is it in inches?|8|#|||Divide volume by base area to find height.');
  pair('chance',1,2,'Q.8',18,'m-counting|A committee selects a chair and a different secretary from six people. How many assignments are possible?|30|15|12|36|There are six choices for chair and five left for secretary. The roles are distinct.');
  pair('center',1,1,'Q.7',28,'m-central-tendency|The mean of four readings is 15. Three readings are 10, 12 and 20. What is the fourth?|18|#|||Four readings total 60. Subtract the known sum of 42.');
  pair('net',1,2,'Q.5',32,'m-surface-area|A painter coats just the curved wall of a cylinder of diameter 10 m and height 4 m. Use π = 3.14. What area is coated?|125.6 m²|251.2 m²|314 m²|62.8 m²|Unroll the wall into a rectangle. Its width is the circumference, 31.4 m, and its height is 4 m.',true);
  pair('data',1,2,'Q.6',33,'m-data-displays|A chart shows total shipments of 600 on Monday and 800 on Tuesday. Damaged goods were 4% and 3% respectively. Which day had more damaged goods?|The counts were equal|Monday by 1|Tuesday by 6|Monday by 8|Multiply each percentage by its own total. Both products are 24.',true);
  pair('shape',1,2,'Q.4',35,'m-composite|A shop floor measures 16 m by 10 m. A triangular section with base 6 m and height 4 m will remain bare. Each tile carton covers 5 m². How many whole cartons must be bought?|30|#|||Subtract half of 6 × 4 from 160. Divide 148 by 5 and round 29.6 up.',true);
  pair('measure',1,1,'Q.4',26,'m-angles-shapes|A pentagon has perimeter 46 cm. Four sides measure 6, 8, 9 and 10 cm. Find the missing length in cm.|13|#|||The known sides total 33 cm. Subtract from 46.');

  pair('solve',2,1,'A.2',8,'m-linear-equations|Solve 3(x + 5) = 6.|−3|3|7|−13|Divide both sides by three to get x + 5 = 2, then subtract five.');
  pair('factor',2,1,'A.1',14,'m-factoring|Factor 6x² − 15x completely.|3x(2x − 5)|3(2x − 5)|3x(2x + 5)|6x(x − 9)|Both terms contain 3x. Divide each by that common factor.');
  pair('reverse',2,1,'A.3',15,'m-inequalities|Which number satisfies both x > −1 and 2x ≤ 5?|2|−1|3|−2|The interval runs from just above −1 through 2.5.');
  pair('model',2,2,'A.1',16,{type:'dropdown',lesson:'m-expressions',points:2,stem:'A workshop has 120 screws. Each bench uses 8. After b benches the number remaining is [[0]]. After 9 benches, [[1]] screws remain.',blanks:[{options:['8b − 120','120b − 8','120 − 8b','112b'],answer:2},{options:['72','48','112','39'],answer:1}],explain:'Subtract eight for every bench. Nine benches use 72 screws, leaving 48.'},true);
  pair('system',2,2,'A.2',21,'m-systems|A store sells 22 items for $92. Pens cost $2 and folders cost $6. How many folders sold?|12|#|||At $2 each the total would be $44. Each folder adds $4, so the $48 difference represents 12 folders.');
  pair('roots2',2,2,'A.4','m-quadratics|A ball’s modeled height reaches zero when 16t² = 144. Which time after launch fits the model?|3 seconds|9 seconds|−3 seconds|8 seconds|Divide by 16 and take the positive square root of 9. Negative time precedes launch.','m-quadratics|A student divides x² = 7x by x and reports 7 as the only root. What was lost?|The root 0|The root −7|A second root of 7|No solution was lost|Division by x excludes zero. Factoring gives x(x − 7) = 0.');
  pair('bill',2,2,'A.2',27,'m-equation-word|After a 15% commission, an artist receives $204 from a sale. What price in dollars did the buyer pay?|240|#|||The artist keeps 85% of the price. Solve 0.85p = 204.',true);
  pair('multiply',2,1,'A.1',29,'m-polynomials|Simplify (5x² + 3x) − (2x² − x + 4).|3x² + 4x − 4|3x² + 2x + 4|7x² + 2x + 4|3x² + 2x − 4|Change all three signs in the second group before adding like terms.');
  pair('limit',2,2,'A.3',36,'m-inequalities|A warehouse needs at least 220 labels and has 37. Labels come in rolls of 25. What is the minimum number of rolls to order?|8|#|||The shortfall is 183. Seven rolls supply 175, so an eighth is necessary.',true);
  pair('expand',2,1,'A.1',37,'m-rational-expressions|For x ≠ 3, simplify (x² − 9)/(x − 3).|x + 3|x − 3|x² + 3|1|Factor the numerator as (x − 3)(x + 3) and cancel the nonzero factor.');
  pair('area',2,2,'A.1',45,'m-expressions|A theater has r rows of 18 seats. Three seats in each row and 10 additional seats are blocked. Which expression counts available seats?|15r − 10|18r − 13|15(r − 10)|18(r − 3) − 10|Each row contributes 15 seats before the extra ten are removed.',true);
  pair('check',2,3,'A.2','m-linear-equations|Ana says 4(x + 1) = 4x + 7 is true for all x because the x terms cancel. Which response identifies the flaw?|Cancellation leaves a false statement, so no value works.|Cancellation means x is zero.|There is one root because the equation is linear.|The sides agree when x is 3.|Expanding leaves 4 = 7. No choice of x can change that contradiction.','m-systems|Two estimates are 2p + 4q = 30 and 3p + 6q = 45. Why can a buyer not determine each price uniquely?|Both describe the same constraint.|The totals contradict one another.|Both prices must be zero.|The prices must be equal.|Scaling the first equation by 1.5 gives the second. Any pair on the first line also fits the second.');
  pair('rewrite',2,2,'A.2','m-linear-equations|Solve V = Bh for h, assuming B is positive. The result is [[0]].|V/B|B/V|V − B|VB|Divide both sides by B.','m-linear-equations|In 2a + b = c, the value of a is [[0]].|(c − b)/2|c − b/2|2(c − b)|(b − c)/2|Subtract b first, then halve the entire difference.');

  pair('slope',3,1,'A.5',9,'m-slope|Find the slope of 4x + 2y = 9.|−2|2|4|4.5|Solve for y. The coefficient of x is −4/2.');
  pair('sub',3,1,'A.7',22,'m-functions|For g(t) = 18 − 2t, what input gives an output of 4?|7|#|||Set 18 − 2t equal to 4 and solve 2t = 14.');
  pair('line',3,2,'A.6',31,'m-line-equations|A line parallel to y = −4x + 9 passes through (−1, 2). Which equation fits?|y = −4x − 2|y = −4x + 6|y = x/4 + 2|y = 4x + 6|Keep the slope −4. Substitution gives 2 = 4 + b, so b = −2.');
  pair('locate',3,1,'A.5',34,G.barItem('m-coordinate-plane','A graph shows y at four x values. Which bar represents a point on the line y = x + 5?',['x = −2','x = −1','x = 1','x = 2'],[1,4,2,5],'y units','x = −1','Substitute each x. Only −1 + 5 gives the plotted y value of 4.'));
  pair('table',3,2,'A.7',39,'m-functions|A machine produces 12 parts at minute 1, 24 at minute 3 and 36 at minute 5. Which linear rule fits all three readings?|P = 6t + 6|P = 12t|P = 6t|P = 12t − 6|Each two minutes add 12 parts. The rate is 6 per minute and the initial count is 6.');
  pair('compare-lines',3,2,'A.6',40,{type:'dropdown',points:2,lesson:'m-line-equations',stem:'Line P runs through (2, 5) and (4, 6). Its slope is [[0]]. A perpendicular line has slope [[1]].',blanks:[{options:['2','−2','0.5','−0.5'],answer:2},{options:['−0.5','−2','2','0.5'],answer:1}],explain:'Rise 1 over run 2 gives 0.5. The negative reciprocal is −2.'});
  pair('intercept',3,2,'A.5','m-functions|A tank holds V = 900 − 25t liters after t minutes. What does the horizontal intercept mean?|The tank empties after 36 minutes.|The tank starts with 36 liters.|It drains 900 liters per minute.|It holds 25 liters at the start.|The horizontal intercept occurs at zero volume. Solve 900 − 25t = 0.','m-slope|A delivery chart has miles on the horizontal axis and total dollars on the vertical axis. The line passes through (0, 8) and (6, 17). Which charge is per mile?|$1.50|$8|$2.83|$9|The base fee is $8. Divide the additional $9 by 6 miles.',true);
  pair('valid',3,2,'A.7','m-functions|Which pair of points must be removed or changed for a graph to represent a function of x? Choose the conflicting pair.|(4, 2) and (4, 9)|(3, 2) and (7, 2)|(2, 4) and (4, 2)|(0, 0) and (1, 1)|Input 4 cannot have both 2 and 9 as outputs.','m-functions|A graph joins (0, 3), (2, 8), (4, 6) and (7, 2) with straight segments. Over which full interval is the graph decreasing?|2 to 7|0 to 2|0 to 7|1 to 4|After the peak at x = 2, both remaining segments slope downward.');
  pair('origin',3,2,'A.5','m-slope|A proportional relationship passes through (8, 14). What is y when x is 20?|35|#|||The rate is 14/8, so multiply 20 by 1.75.','m-coordinate-plane|A line crosses the axes at (0, 6) and (3, 0). What is the y-coordinate when x = 5?|-4|#|||The slope is −2. Start at 6 and subtract 2 five times.');
  pair('growth',3,2,'A.7','m-functions|A shop records inventory of 120, 108, 96 and 84 at equal intervals. If the linear trend continues, what is the sixth reading?|60|#|||Subtract 12 twice from the fourth reading.','m-functions|An equipment service estimates resale value by V(t) = 5000(0.8)^t. What percentage of value is lost each year?|20%|80%|8%|0.8%|A factor of 0.8 retains 80%, leaving a 20% loss.');
  pair('forecast',3,3,'A.7','m-functions|Carrier A charges 20 + 4x dollars for x crates. Carrier B charges $42 for 6 crates and $54 for 10, with a linear fee. A clerk recommends A for 12 crates. Evaluate the recommendation.|Choose B, which costs $8 less.|Choose A, which costs $8 less.|They cost the same.|Choose B, which costs $12 less.|B adds $3 per crate and starts at $24, so B costs $60 against A’s $68.','m-functions|A straight-line model of weekly sales passes through (1, 60) and (4, 30). A forecast predicts −10 sales in week 8. Which conclusion is strongest?|The calculation fits the line, but the model becomes unrealistic after week 7.|Sales must become negative in week 8.|The slope should be positive because the weeks increase.|The line predicts zero in week 4.|The line loses ten sales a week and reaches zero at week 7. Counts cannot keep falling below zero.',true);
})(window.GED);
