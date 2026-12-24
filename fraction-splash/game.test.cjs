const assert=require('node:assert/strict');
const {TARGETS,equivalent,makeRound,scoreSelection}=require('./game.js');
assert(equivalent({n:2,d:4},{n:1,d:2}));assert(!equivalent({n:2,d:3},{n:3,d:4}));
for(const target of TARGETS)for(let attempt=0;attempt<50;attempt++){
 const round=makeRound(target);assert.equal(round.cards.length,9);assert.equal(new Set(round.cards.map(f=>`${f.n}/${f.d}`)).size,9);
 assert(round.cards.every(f=>f.n>0&&f.n<f.d));
 const matches=round.cards.map((f,i)=>equivalent(f,target)?i:-1).filter(i=>i>=0);
 assert.equal(matches.length,3);assert.equal(scoreSelection(round,matches),3);
 const wrong=round.cards.findIndex(f=>!equivalent(f,target));assert.equal(scoreSelection(round,[matches[0],matches[1],wrong]),2);
}
class Element{
 constructor(){this.children=[];this.style={};this.attributes={};this.listeners={};this.classList={add(){}};}
 set textContent(value){this.text=value;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}
 setAttribute(key,value){this.attributes[key]=value;}focus(){}scrollIntoView(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['round','progress','target','wall','feedback','next','check','cards','selection','score','results','summary','review','result-title','question','restart','again'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
delete require.cache[require.resolve('./game.js')];require('./game.js');
function value(node){const m=node.attributes['aria-label'].match(/(\d+) over (\d+)/);return{n:+m[1],d:+m[2]};}
assert(ids.check.disabled);ids.check.click();assert.equal(ids.progress.value,0);
for(let index=0;index<6;index++){
 const target=value(ids.target.children[0]);const matches=[],wrong=[];
 ids.cards.children.forEach((button,i)=>(equivalent(value(button),target)?matches:wrong).push(i));
 const selected=[matches[0],matches[1],wrong[0]];
 selected.forEach(i=>ids.cards.children[i].click());assert(!ids.check.disabled);
 ids.cards.children[wrong[1]].click();assert(ids.selection.textContent.includes('Deselect'));
 ids.cards.children[wrong[0]].click();assert(ids.check.disabled);ids.cards.children[wrong[0]].click();
 ids.check.click();assert(ids.cards.children.every(b=>b.disabled));assert.equal(ids.wall.children.length,4);assert.equal(ids.progress.value,index+1);
 const before=ids.score.textContent;ids.check.click();assert.equal(ids.score.textContent,before);
 ids.next.click();
}
assert.equal(ids.score.textContent,'12 / 18 matches');assert.equal(ids.results.hidden,false);assert.equal(ids.review.children.length,6);assert(ids.next.hidden);
ids.again.click();assert(ids.results.hidden);assert.equal(ids.progress.value,0);assert.equal(ids.score.textContent,'0 / 18 matches');assert(ids.check.disabled);
ids.cards.children[0].click();ids.restart.click();assert.equal(ids.selection.textContent,'0 of 3 selected');
console.log('Passed: 500 valid rounds, exact match counts, selection limit and deselection, scoring, duplicate-check guard, full game, review, restart.');
