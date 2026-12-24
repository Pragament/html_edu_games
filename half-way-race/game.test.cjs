const assert=require('node:assert/strict');
const {FRACTIONS,compareHalf,moveResult}=require('./game.js');
assert.equal(FRACTIONS.length,20);
for(const f of FRACTIONS){assert(f.n>0&&f.n<f.d);assert.equal(compareHalf(f),f.n/f.d<.5?'<':f.n/f.d===.5?'=':'>');}
for(const sign of ['<','=','>'])assert(FRACTIONS.some(f=>compareHalf(f)===sign));
assert.equal(compareHalf({n:6,d:12}),'=');
assert.deepEqual(moveResult(0,1,false),{position:0,target:1,won:false});
assert.deepEqual(moveResult(18,6,false),{position:18,target:20,won:false});
assert.deepEqual(moveResult(18,6,true),{position:20,target:20,won:true});
class Element{
 constructor(){this.children=[];this.dataset={};this.classList={add(){}};this.listeners={};this.value='2';}
 set textContent(text){this.text=text;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}setAttribute(){}removeAttribute(){}focus(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['players','scores','board','strips','hint','dice','status','roll','question','choices','feedback','turn','next','restart'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
delete require.cache[require.resolve('./game.js')];require('./game.js');
const originalRandom=Math.random;Math.random=()=>0;
try{
 assert.equal(ids.board.children.length,20);
 for(const count of [2,3,4]){
  ids.players.value=String(count);ids.players.listeners.change();assert.equal(ids.scores.children.length,count);
  for(let p=0;p<count;p++){
   ids.roll.click();ids.hint.click();assert(!ids.strips.hidden);
   ids.choices.children.find(b=>b.dataset.value!==compareHalf(FRACTIONS[0])).click();
   assert(ids.scores.children[p].textContent.includes('START'));
   const before=ids.feedback.textContent;ids.choices.children[0].click();assert.equal(ids.feedback.textContent,before);
   ids.next.click();
  }
  assert.equal(ids.turn.textContent,'Amber’s turn');
 }
 ids.players.value='2';ids.players.listeners.change();
 let turns=0;
 while(!ids.turn.textContent.includes('wins!')&&turns<45){
  ids.roll.click();const target=Number(ids.dice.textContent.match(/target (\d+)/)[1]);
  ids.choices.children.find(b=>b.dataset.value===compareHalf(FRACTIONS[target-1])).click();
  if(!ids.next.hidden)ids.next.click();turns++;
 }
 assert.equal(ids.turn.textContent,'Amber wins!');assert(ids.next.hidden);assert(ids.roll.hidden);
 ids.restart.click();assert.equal(ids.turn.textContent,'Amber’s turn');assert(ids.strips.hidden);assert.equal(ids.choices.children.length,0);
}finally{Math.random=originalRandom;}
console.log('Passed: comparison accuracy, equivalent halves, movement, hints, 2–4 player rotation, full race, answer guard, restart.');
