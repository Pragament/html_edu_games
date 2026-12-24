const assert=require('node:assert/strict');
const {FRACTIONS,isWhole,createGame,sumExplanation}=require('./game.js');
assert(isWhole({n:1,d:2},{n:2,d:4}));
assert(!isWhole({n:5,d:6},{n:2,d:6}));
assert(!isWhole({n:1,d:8},{n:1,d:8}));
assert.equal(sumExplanation({n:1,d:3},{n:2,d:3}),'1/3 + 2/3 = 9/9 = 1');
for(let i=0;i<500;i++) {
  const {hand,table}=createGame();
  assert.equal(hand.length,7);assert.equal(table.length,16);
  assert.equal(new Set(hand.map(x=>`${x.n}/${x.d}`)).size,7);
  const available=[...table];
  for(const card of hand){const j=available.findIndex(other=>isWhole(card,other));assert(j>=0,'Every hand must have a distinct available complement');available.splice(j,1);}
}
class Element {
  constructor(){this.children=[];this.classList={add(){}};this.listeners={};this.attributes={};}
  set textContent(value){this.text=value;this.children=[];}
  get textContent(){return this.text||'';}
  replaceChildren(...children){this.children=children;}
  append(...children){this.children.push(...children);}
  setAttribute(k,v){this.attributes[k]=v;}
  addEventListener(type,cb){this.listeners[type]=cb;}
  click(){this.listeners.click();} focus(){}
  querySelector(){return this.children.find(x=>!x.disabled);}
}
const ids=Object.fromEntries(['score','attempts','table','hand','status','feedback','next','restart'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element(),createTextNode:text=>({textContent:text})};
delete require.cache[require.resolve('./game.js')];require('./game.js');
assert.equal(ids.table.children.length,16);
ids.table.children[0].click();assert(ids.table.children.every(x=>x.disabled));
ids.next.click();assert.equal(ids.attempts.textContent,'1 attempt');
function revealedValue(){const label=ids.table.children.find(x=>x.attributes['aria-label'].includes(':')).attributes['aria-label'];const m=label.match(/: (\d+) over (\d+)/);return{n:+m[1],d:+m[2]};}
function handValue(button){const m=button.attributes['aria-label'].match(/Match (\d+) over (\d+)/);return m?{n:+m[1],d:+m[2]}:null;}
ids.table.children[0].click();
let value=revealedValue();let wrong=ids.hand.children.findIndex(b=>!isWhole(handValue(b),value));
ids.hand.children[wrong].click();assert.equal(ids.attempts.textContent,'2 attempts');
ids.hand.children[wrong].click();assert.equal(ids.attempts.textContent,'2 attempts');
ids.next.click();assert(!ids.table.children[0].disabled);
for(let i=0;i<16 && ids.score.textContent!=='7 / 7 pairs';i++) {
  if(ids.table.children[i].disabled)continue;
  ids.table.children[i].click();value=revealedValue();
  const match=ids.hand.children.findIndex(b=>{const h=handValue(b);return h&&isWhole(h,value);});
  if(match<0){ids.next.click();continue;}
  ids.hand.children[match].click();
  if(ids.score.textContent!=='7 / 7 pairs')ids.next.click();
}
assert.equal(ids.score.textContent,'7 / 7 pairs');assert(ids.next.hidden);
assert(ids.table.children.every(b=>b.disabled));
ids.restart.click();assert.equal(ids.score.textContent,'0 / 7 pairs');assert.equal(ids.attempts.textContent,'0 attempts');assert(ids.table.children.every(b=>!b.disabled));
console.log('Passed: 500 solvable deals, equivalent fractions, miss/skip accounting, duplicate-answer guard, complete game, restart.');
