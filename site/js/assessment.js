// Paired alternatives are interchangeable within a slot. A passage is one indivisible choice.
(function (G) {
  'use strict';
  const part = (title, minutes, pause = 0) => ({title, minutes, pause, lockOnLeave:true});
  const plans = G.blueprints = {
    math: {
      areas:['Rational numbers','Measurement and geometry','Expressions and equations','Graphs and functions'],
      targets:[25,20,30,25], counts:[12,9,14,11], sizes:[5,41],
      parts:[{...part('Without calculator',0,3),calculator:false}, {title:'With calculator'}],
      tools:{calculator:true,formulas:true,symbols:true}, work:110,
      intro:'Complete five questions without a calculator. After a three-minute transition, use the calculator for the remaining 41. Both parts share 110 working minutes.'
    },
    rla: {
      areas:['Text features and techniques','Evidence and arguments','English conventions'],
      targets:[35,45,20], counts:[16,21,9], sizes:[13,1,33],
      parts:[part('Reading and editing',27),part('Extended response',45,10),part('Reading and language',65)],
      tools:{},work:137,
      intro:'Read and edit for 27 minutes, write an essay for 45 minutes, then take a ten-minute break before the final 65 minutes. Score your essay separately using the writing guide.'
    },
    science: {
      areas:['Life science','Physical science','Earth and space'],targets:[40,40,20],counts:[14,15,7],swap:[0,1],
      skills:['Evidence and arguments','Scientific processes','Quantitative reasoning'],skillCounts:[11,14,11],
      sizes:[36],parts:[{title:'Science'}],tools:{calculator:true},work:88,
      intro:'Use evidence from experiments, graphs and short reports. You have 88 working minutes with no break.'
    },
    social: {
      areas:['Civics and government','United States history','Economics','Geography and the world'],
      targets:[50,20,15,15],counts:[18,7,6,5],swap:[2,3], sizes:[36],
      parts:[{title:'Social Studies'}],tools:{calculator:true},work:68,
      intro:'Interpret sources, maps and economic data. You have 68 working minutes with no break.'
    }
  };
  function check(ok, message) { if (!ok) throw Error(message); }
  // Author the key first. Place it deterministically so that saved responses never change.
  function question(id, row) {
    if (typeof row !== 'string') return {...row};
    const [lesson,stem,key,a,b,c,explain] = row.split('|');
    const q = {lesson,stem,explain};
    if (a === '#') return {...q,type:'fill',answer:[Number(key)]};
    const choices = [a,b,c];
    // Offset the concentration of B keys in the immutable legacy Math choices.
    const positions = {'math-order-2-0':3,'math-number-1-0':3,'math-discount-1-0':3,
      'math-powers-0-0':3,'math-solve-1-0':3,'math-check-0-0':3,'math-valid-0-0':3,
      'math-diagonal-1-0':2,'math-line-2-0':2,'math-area-1-0':2};
    const answer = positions[id] ?? Array.from(id).reduce((n,ch)=> (n*31+ch.charCodeAt(0))>>>0,0)%4;
    choices.splice(answer,0,key);
    return stem.includes('[[0]]') ? {...q,type:'dropdown',blanks:[{options:choices,answer}]} : {...q,type:'mc',choices,answer};
  }
  G.sortItem = (lesson,stem,items,left,right,explain)=>({
    type:'drag',lesson,stem,items,targets:[{label:left,answer:[0,3]},{label:right,answer:[1,2]}],explain
  });
  G.barItem = (lesson,stem,labels,values,unit,answer,explain)=>{
    const desc=labels.map((x,i)=>x+' '+values[i]+' '+unit).join(', ');
    const bars=labels.map((x,i)=>{
      const w=180*values[i]/Math.max(...values);
      return '<g data-hs="'+x+'" aria-label="'+x+' '+values[i]+' '+unit+'"><text x="4" y="20">'+x+'</text><rect x="85" y="2" width="'+w+'" height="26" fill="#96c7de"/><text x="'+(92+w)+'" y="20">'+values[i]+'</text></g>';
    }).map((g,i)=>g.replace('<g ','<g transform="translate(0 '+(i*36)+')" '));
    return {type:'hotspot',lesson,stem:stem+' Select a bar. Values in '+unit+'.',answer,explain,
      svg:'<svg viewBox="0 0 340 150" role="group" aria-label="'+desc+'">'+bars.join('')+'</svg>'};
  };
  // Indicator families from the assessment guide. Keep lesson links independent.
  function indicator(subject,lesson,skill,topic) {
    if(subject==='science'){
      if(skill==='0') return 'SP.1.a';
      if(skill==='1') return lesson==='s-method'?'SP.2':'SP.3.b';
      return lesson==='s-stats'?'SP.8.a':lesson==='s-formulas'?'SP.7.b':'SP.6.b';
    }
    if(subject==='social'){
      return ({'ss-maps':'SSP.6.b','ss-data':'SSP.6','ss-pov':'SSP.5','ss-sources':'SSP.1',
        'ss-fact-opinion':'SSP.7.a','ss-cause':'SSP.3','ss-cases':'SSP.7','ss-personal-finance':'SSP.6.a'})[lesson] || 'SSP.2.b';
    }
    if(subject==='rla'){
      if(topic===1) return lesson==='r-evaluate-args'?'R.8.5':lesson==='r-main-idea'?'R.2':'W.1';
      return ({'r-structure':'R.5.4','r-vocab':'R.4','r-purpose-pov':'R.6.1','r-tone-style':'R.4',
        'r-character':'R.3.2','r-figurative':'R.4','r-subject-verb':'L.1.7','r-usage':'L.1.1',
        'r-modifiers':'L.1.5','r-editing-style':'L.1.8','r-punctuation':'L.2.4','r-pronouns':'L.1.3',
        'r-sentences':'L.2.2','r-transitions':'L.1.9','r-verbs':'W.3'})[lesson];
    }
  }
  G.assessmentBank = function (subject) {
    const plan = plans[subject], meta = G.testList.find(t=>t.id===subject);
    const slots = [];
    const bank = {...meta, ...plan, version:1, slots};
    G.test(bank);
    return function add(name, area, depths, alternatives, options={}) {
      const section = options.section || 0;
      const variants = alternatives.map((v,index)=>{
        const family = subject+'-'+name+'-'+index;
        if (v.essay) return [{...v.essay,id:family,essayTask:true,family,section}];
        return (v.rows || [v]).map((row,j)=>{
          const q = question(family+'-'+j,row);
          const topic = typeof area==='string' ? Number(area[j]) : Array.isArray(area) ? area[index] : area;
          const dok = Number(String(depths)[j]);
          const skill = options.skills?.[j];
          return {
            ...q,id:q.id || family+'-'+j, family, section, topic, area:plan.areas[topic],
            points:q.points || 1, dok, difficulty:['','Foundational','Applied','Advanced'][dok],
            indicator:q.indicator || indicator(subject,q.lesson,skill,topic), practice:options.practice || false,
            skill:skill == null ? undefined : plan.skills[skill],
            stimulus:v.text || q.stimulus, genre:options.genre, context:options.context || 'academic'
          };
        });
      });
      slots.push({name,variants,alternate:Array.isArray(area)});
    };
  };
  G.bankItems = bank => bank.slots.flatMap(s=>s.variants.flat());
  function validateItem(q) {
    if (q.essayTask) {
      check(q.prompt && q.sample && q.passages?.length===2 && q.passages.every(p=>p.text),q.id+' essay sources');
      return;
    }
    check(q.stem && q.explain && q.area && q.difficulty && q.indicator && G.findLessonMeta(q.lesson) &&
      Number.isInteger(q.points) && q.points>0, q.id+' missing metadata');
    const valid = (list,k)=>list?.length>=2 && list.every(Boolean) && new Set(list).size===list.length && Number.isInteger(k) && !!list[k];
    const ok = {
      mc:()=>valid(q.choices,q.answer),
      dropdown:()=>q.blanks?.length && q.blanks.every((b,i)=>valid(b.options,b.answer)&&q.stem.includes('[['+i+']]')),
      fill:()=>q.answer?.length && q.answer.every(x=>typeof x==='number'? Number.isFinite(x):!!x),
      drag:()=>q.targets?.length && q.targets.every(t=>t.answer.every(i=>q.items[i])),
      hotspot:()=>q.svg?.includes('data-hs="'+q.answer+'"'),
      multi:()=>q.answer?.length && q.answer.every(i=>valid(q.choices,i))
    };
    check(ok[q.type]?.(),q.id+' invalid answer or format');
  }
  G.validateForm = function (bank,items,parity) {
    const {subject:s,counts,swap,sizes} = bank;
    const qs = items.filter(q=>!q.essayTask);
    const expected = counts.slice();
    const profile=plans[s];
    check(bank.parts.length===sizes.length && bank.parts.every((p,i)=>i===sizes.length-1 || p.lockOnLeave),'Section locks');
    check(bank.work+bank.parts.reduce((a,p)=>a+(p.pause||0),0)+(s==='rla'?3:2)===bank.minutes,'Invalid time budget');
    if(s==='rla') check(bank.parts.map(p=>p.minutes).join()==='27,45,65' && bank.parts[1].pause===10,'RLA clock');
    if(s==='math') check(bank.parts[0].pause===3 && bank.parts[1].calculator!==false,'Math transition');
    check(qs.every(q=>q.area===profile.areas[q.topic] && Number.isInteger(q.dok) && q.dok>=1 && q.dok<=3),'Area or depth mismatch');
    if (swap && parity) [expected[swap[0]],expected[swap[1]]] = [expected[swap[1]],expected[swap[0]]];
    const total = qs.reduce((n,q)=>n+q.points,0);
    const require = (ok,m)=>check(ok,s+' coverage: '+m);
    require(qs.length===bank.count && new Set(items.map(q=>q.id)).size===items.length,'item count or duplicate');
    require(sizes.every((n,i)=>items.filter(q=>q.section===i).length===n),'section size');
    expected.forEach((n,i)=>{
      const group = qs.filter(q=>q.topic===i);
      require(group.length===n && Math.abs(group.reduce((a,q)=>a+q.points,0)/total-bank.targets[i]/100)<=0.04,bank.areas[i]);
    });
    const count = f=>qs.filter(f).length;
    require(count(q=>q.context==='workplace') && count(q=>q.context==='academic'),'contexts');
    require(count(q=>q.type==='mc') && count(q=>q.type==='dropdown'),'formats');
    if (s==='math') {
      require(count(q=>q.dok===2)===23 && count(q=>q.practice)===14,'reasoning');
      require(qs.every(q=>/^Q\.[12]\.[a-d]$/.test(q.indicator)===(q.section===0)),'calculator-prohibited indicator');
      require(bank.parts[0].calculator===false && bank.tools.formulas && bank.tools.symbols,'reference tools');
    } else if (s==='rla') {
      const texts = new Map(qs.filter(q=>q.genre).map(q=>[q.stimulus,q.genre]));
      require(texts.size===4 && [...texts.values()].filter(g=>g==='literary').length===1,'passage mix');
      for (const text of texts.keys()) {
        const n=text.trim().split(/\s+/).length;
        require(n>=400 && n<=900,'passage length '+n+' '+text.slice(0,32));
      }
      require(items.filter(q=>q.essayTask && q.section===1).length===1,'essay');
    } else {
      const groups = new Map();
      for (const q of qs) if(q.stimulus) groups.set(q.stimulus,(groups.get(q.stimulus)||0)+1);
      require([...groups.values()].every(n=>n===2||n===3) && count(q=>q.stimulus)===18,'scenario groups');
      if(s==='science') require(count(q=>q.dok>=2)===22 && bank.skills.every((v,i)=>count(q=>q.skill===v)===bank.skillCounts[i]),'science practices');
    }
    require(!!bank.tools.calculator===(s!=='rla'),'calculator');
    for(const type of s==='rla'?['drag','hotspot']:['fill','drag','hotspot']) require(count(q=>q.type===type),type);
  };
  function build(bank,items,form) {
    const parts = bank.parts.map((part,i)=>{
      const group=items.filter(q=>q.section===i);
      return group[0]?.essayTask ? {...part,essay:group[0]} : {...part,items:group};
    });
    return {...bank,parts,form};
  }
  G.restoreForm = function(bank,form) {
    if(!bank.slots) return bank;
    check(form?.version===bank.version,'This attempt requires a different question bank version.');
    const lookup=new Map(G.bankItems(bank).map(q=>[q.id,q]));
    const items=form.ids.map(id=>lookup.get(id));
    check(items.every(Boolean),'A saved question is missing. Your attempt was kept.');
    G.validateForm(bank,items,form.parity);
    check(items.every((q,i)=>i===0||q.section>=items[i-1].section),'Invalid section order');
    return build(bank,items,form);
  };
  G.generateForm = function(bank,history={},random=Math.random,seen=()=>false) {
    const all=G.bankItems(bank);
    check(new Set(all.map(q=>q.id)).size===all.length,'Duplicate question ID');
    all.forEach(validateItem);
    const sources=new Map();
    for(const q of all){
      for(const source of [q.stimulus,q.svg,...(q.passages||[]).map(p=>p.text)].filter(Boolean)){
        check(!sources.has(source)||sources.get(source)===q.family,'Repeated stimulus in '+q.id);
        sources.set(source,q.family);
      }
    }
    const {last,counts={}}=history;
    const parity=last ? 1-last.parity : 0;
    const previous=new Set(last?.ids);
    const groups=[], reserve=[];
    for(const slot of bank.slots) {
      const variants=slot.variants;
      check(variants.length>=2 && variants.every(v=>v.length),slot.name+' needs two alternatives');
      const ranked=variants.map((v,i)=>({v,i,n:counts[v[0].id]||0,recent:+previous.has(v[0].id),seen:+v.some(seen),tie:random()}))
        .sort((a,b)=>a.n-b.n || a.recent-b.recent || a.seen-b.seen || a.tie-b.tie);
      const selected=slot.alternate ? parity : ranked[0].i;
      groups.push(variants[selected]);
      reserve.push(ranked.find(r=>r.i!==selected).v);
    }
    for(let i=groups.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1));
      [groups[i],groups[j]]=[groups[j],groups[i]];
    }
    const items=groups.flat().sort((a,b)=>a.section-b.section);
    G.validateForm(bank,items,parity);
    G.validateForm(bank,reserve.flat(),1-parity);
    const texts=new Set(items.map(q=>q.stimulus).filter(Boolean));
    check(!reserve.flat().some(q=>texts.has(q.stimulus)),'Shared passage across forms');
    const form={version:bank.version,parity,ids:items.map(q=>q.id),sizes:bank.sizes.slice()};
    return build(bank,items,form);
  };
})(window.GED);
