const assert=require('node:assert/strict');
const {isWhole,makeDeck,createGame,flip,call,advance,winners}=require('./game.js');
assert(isWhole({n:1,d:2},{n:2,d:4}));assert(!isWhole({n:5,d:6},{n:2,d:6}));
assert.equal(makeDeck().length,80);
function verify(s){const all=[...s.hands.flat(),...s.pile,...s.reserve,...s.collections.flat()];assert.equal(all.length,80);assert.equal(new Set(all.map(c=>c.id)).size,80);}
for(const count of [2,3,4])for(const length of ['quick','full'])for(let repeat=0;repeat<30;repeat++){
 const s=createGame(count,length),played=Array(count).fill(0);assert(s.hands.every(h=>h.length===s.cardsEach));verify(s);
 let turns=0;
 while(s.phase!=='finished'&&turns<81){
  const player=s.turn;assert(flip(s));played[player]++;assert(!flip(s));
  if(s.phase==='call'){const claim=turns%3===0?!isWhole(...s.lastPair):isWhole(...s.lastPair);const result=call(s,claim);assert(result);assert.equal(call(s,claim),null);}
  verify(s);assert(advance(s));turns++;
 }
 assert.equal(s.phase,'finished');assert(played.every(n=>n===s.cardsEach));assert(winners(s).length>0);verify(s);
}
const a={id:0,n:1,d:3},b={id:1,n:2,d:3},c={id:2,n:1,d:4};
const s={hands:[[b],[c]],pile:[a],reserve:[],collections:[[],[]],correct:[0,0],turn:0,phase:'flip'};
flip(s);assert.deepEqual(call(s,true),{expected:true,correct:true,captured:2});assert.equal(s.pile.length,0);advance(s);flip(s);assert.equal(s.lastPair,null);assert.equal(s.phase,'review');advance(s);assert.equal(s.phase,'finished');assert.deepEqual(winners(s),[0]);
assert.deepEqual(winners({collections:[[a],[b]],correct:[2,3]}),[1]);assert.deepEqual(winners({collections:[[a],[b]],correct:[2,2]}),[0,1]);
class Element{
 constructor(){this.children=[];this.attributes={};this.listeners={};this.value='2';}
 set textContent(value){this.text=value;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}setAttribute(k,v){this.attributes[k]=v;}focus(){}scrollIntoView(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['players','length','scores','pile-count','previous','newest','pair-note','deal-note','turn','flip','calls','next','status','results','result-title','summary','final-scores','feedback','working','whole','not-whole','restart','again'].map(id=>[id,new Element()]));ids.length.value='quick';
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
delete require.cache[require.resolve('./game.js')];require('./game.js');
assert.equal(ids.scores.children.length,2);
let turns=0;
while(ids.results.hidden&&turns<20){
 ids.flip.click();assert(ids.flip.hidden);
 if(!ids.calls.hidden){ids.whole.click();const before=ids.feedback.textContent;ids['not-whole'].click();assert.equal(ids.feedback.textContent,before);assert(!ids.working.hidden);}
 ids.next.click();turns++;
}
assert.equal(turns,16);assert.equal(ids.results.hidden,false);assert.equal(ids['final-scores'].children.length,2);assert(ids.flip.hidden);
ids.again.click();assert(ids.results.hidden);assert(!ids.flip.hidden);assert.equal(ids['pile-count'].textContent,'1 card');
ids.players.value='4';ids.players.listeners.change();assert.equal(ids.scores.children.length,4);
ids.length.value='full';ids.length.listeners.change();assert(ids['deal-note'].textContent.includes('19 cards'));
console.log('Passed: 180 complete matches, equal turns, 80-card conservation, captures, fresh piles, wrong-call guard, tiebreaks, full UI match, restart and settings.');
