const assert=require('node:assert/strict');
const {whole,makeDeck,findPair,createGame,drawCard,pairCards,discardCard,autoTurn}=require('./game.js');
assert(whole({n:1,d:2},{n:2,d:4}));assert(!whole({n:5,d:6},{n:2,d:6}));
assert.equal(makeDeck().length,80);
function verify(s){
 const cards=[...s.deck,...s.discard,...s.hands.flat(),...s.pairs.flat(2)];assert.equal(cards.length,80);assert.equal(new Set(cards.map(c=>c.id)).size,80);
 s.pairs.flat().forEach(pair=>assert(whole(...pair)));
}
for(let game=0;game<500;game++){
 const s=createGame();verify(s);assert(s.hands.every(h=>h.length%2===0));
 let turns=0;
 while(s.phase!=='finished'&&turns<61){autoTurn(s);verify(s);assert(s.hands.every(h=>h.length%2===0));turns++;}
 assert.equal(s.phase,'finished');assert(turns<=60);assert([-1,0,1].includes(s.winner));
}
const a={id:0,n:1,d:2},b={id:1,n:2,d:4},c={id:2,n:1,d:3};
const s={deck:[],discard:[a,b,c],hands:[[],[]],pairs:[[],[]],turn:0,phase:'draw',turns:[0,0]};
assert(drawCard(s,'deck'));assert.equal(s.discard[0].id,c.id);assert.equal(s.hands[0].length,1);assert(!drawCard(s,'discard'));
const ending={deck:[],discard:[],hands:[[a,b,c],[{id:3,n:1,d:4},{id:4,n:1,d:5}]],pairs:[[],[]],turn:0,phase:'pair',turns:[0,0]};
assert(!pairCards(ending,[a.id,a.id]));assert(!pairCards(ending,[a.id,c.id]));assert(pairCards(ending,[a.id,b.id]));assert(discardCard(ending,c.id));assert.equal(ending.winner,0);assert.equal(ending.phase,'finished');assert(!discardCard(ending,c.id));
const limit={deck:[],discard:[],hands:[[a,b],[c,{id:5,n:1,d:8},{id:6,n:1,d:7}]],pairs:[[],[]],turn:1,phase:'pair',turns:[30,29]};
assert(discardCard(limit,5));assert.equal(limit.phase,'finished');assert.equal(limit.winner,-1);
class Element{
 constructor(){this.children=[];this.attributes={};this.listeners={};}
 set textContent(value){this.text=value;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}setAttribute(k,v){this.attributes[k]=v;}focus(){}scrollIntoView(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['scores','deck-count','top-discard','draw-discard','draw-deck','computer-hand','safari-call','hand','selection','pair','discard','computer-turn','step','status','results','result-title','summary','log','feedback','restart','again'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
// Deterministic seeded shuffle for a reproducible UI run.
const originalRandom=Math.random;let seed=42;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
try{
 delete require.cache[require.resolve('./game.js')];require('./game.js');
 assert(ids.results.hidden);assert(!ids['draw-deck'].disabled);assert(ids.pair.disabled);
 ids['draw-deck'].click();assert(ids['draw-deck'].disabled);assert(ids.hand.children.every(b=>!b.disabled));
 ids.hand.children[0].click();assert(!ids.discard.disabled);ids.discard.click();assert(!ids['computer-turn'].hidden);assert(ids.hand.children.every(b=>b.disabled));
 ids['computer-turn'].click();if(ids.results.hidden)assert(!ids['draw-deck'].disabled);
 ids.restart.click();assert(ids.results.hidden);assert.equal(ids.selection.textContent,'0 selected · choose 2 to pair or 1 to discard');assert(!ids['draw-deck'].disabled);
}finally{Math.random=originalRandom;}
console.log('Passed: 500 complete matches, 80-card conservation, valid pairs, deck recycling, final discard, turn limit, UI turn handoff and restart.');
