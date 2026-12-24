const assert=require('node:assert/strict');
const {makeStat,deal,parseGradient,settle}=require('./game.js');
for(const [input,expected] of [['-2',-2],['−3',-3],['3/4',.75],['-1 / 2',-.5],['.5',.5],['0',0],['1/-2',-.5]])assert.equal(parseGradient(input),expected);
for(const input of ['', '1/0','Infinity','2x','1/2/3','1e9','0/0'])assert.equal(parseGradient(input),null);
for(const level of ['easy','medium','hard'])for(let i=0;i<500;i++){
 const stat=makeStat(level);
 if(level==='hard'){assert(stat.x1!==stat.x2);assert.equal((stat.y2-stat.y1)/(stat.x2-stat.x1),stat.m);}
 else assert.equal(stat.b/stat.a,stat.m);
 assert.equal(deal(level).you.length,3);
}
assert.equal(settle(-1,-3,true,0,false).outcome,'you');
assert.equal(settle(5,2,false,4,false).computer,6);
assert.equal(settle(2,2,true,4,false).pot,6);
assert.deepEqual(settle(2,2,true,14,true),{you:8,computer:8,pot:0,outcome:'split'});
for(const pot of [0,2,4,14])for(const correct of [true,false])for(const last of [true,false])for(const opponent of [-5,2,5]){
 const result=settle(2,opponent,correct,pot,last);assert.equal(result.you+result.computer+result.pot,pot+2);
}
class Element{
 constructor(){this.children=[];this.listeners={};this.value='easy';}
 set textContent(value){this.text=value;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}
 setAttribute(){}focus(){}scrollIntoView(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['level','round','score','pot','categories','challenge-title','problem','answer-form','answer','feedback','status','opponent','working','next','check','results','result-title','summary','restart','again'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
const originalRandom=Math.random;Math.random=()=>0;
try{
 delete require.cache[require.resolve('./game.js')];require('./game.js');
 const submit=()=>ids['answer-form'].listeners.submit({preventDefault(){}});
 ids.categories.children[0].click();ids.answer.value='1/0';submit();assert(!ids.check.disabled);assert(ids.feedback.textContent.includes('nonzero'));
 for(let round=1;round<=8;round++){
  ids.categories.children[0].click();ids.answer.value=round===1?'10':'-4';submit();
  assert(ids.check.disabled);assert(ids.categories.children.every(b=>b.disabled));
  const before=ids.score.textContent;submit();assert.equal(ids.score.textContent,before);
  assert.equal(ids.opponent.children.length,3);assert(!ids.working.hidden);ids.next.click();
 }
 assert.equal(ids.results.hidden,false);assert.equal(ids.score.textContent,'You 7 · Computer 9');assert.equal(ids.pot.textContent,'0 cards carried over');assert(ids.summary.textContent.includes('7 of 8'));
 ids.again.click();assert(ids.results.hidden);assert.equal(ids.score.textContent,'You 0 · Computer 0');
 ids.level.value='hard';ids.level.listeners.change();ids.categories.children[0].click();assert(ids.problem.textContent.includes('and'));assert(!ids.check.disabled);
}finally{Math.random=originalRandom;}
console.log('Passed: 1,500 generated statistics, fraction input, signed comparisons, card conservation, tie carryovers, full match, answer guard, restart, difficulty switch.');
