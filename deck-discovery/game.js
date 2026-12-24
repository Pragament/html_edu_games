'use strict';
function shuffle(items){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function isWhole(a,b){return a.n*b.d+b.n*a.d===a.d*b.d;}
function makeDeck(){const cards=[],denominators=[2,3,4,6,8,10];for(let i=0;i<40;i++){const d=denominators[i%6],n=1+Math.floor(Math.random()*(d-1));cards.push({id:cards.length,n,d});cards.push({id:cards.length,n:d-n,d});}return shuffle(cards);}
function createGame(players=2,length='quick'){
 const deck=makeDeck(),pile=[deck.pop()],count=length==='quick'?8:Math.floor(deck.length/players),hands=Array.from({length:players},()=>deck.splice(0,count));
 return{hands,pile,reserve:deck,collections:Array.from({length:players},()=>[]),correct:Array(players).fill(0),turn:0,phase:'flip',lastPair:null,lastResult:null,cardsEach:count};
}
function flip(s){
 if(s.phase!=='flip'||!s.hands[s.turn].length)return false;
 s.pile.push(s.hands[s.turn].shift());s.lastPair=s.pile.length>=2?s.pile.slice(-2):null;s.lastResult=null;s.phase=s.lastPair?'call':'review';return true;
}
function call(s,claim){
 if(s.phase!=='call')return null;
 const expected=isWhole(...s.lastPair),correct=claim===expected,captured=correct&&expected?s.pile.length:0;
 if(correct)s.correct[s.turn]++;
 if(captured){s.collections[s.turn].push(...s.pile);s.pile=[];}
 s.lastResult={expected,correct,captured};s.phase='review';return s.lastResult;
}
function advance(s){
 if(s.phase!=='review')return false;
 if(s.hands.every(h=>!h.length)){s.phase='finished';return true;}
 do{s.turn=(s.turn+1)%s.hands.length;}while(!s.hands[s.turn].length);
 s.phase='flip';s.lastPair=null;s.lastResult=null;return true;
}
function winners(s){const maxCards=Math.max(...s.collections.map(cards=>cards.length));const contenders=s.collections.map((cards,i)=>cards.length===maxCards?i:-1).filter(i=>i>=0);const maxCalls=Math.max(...contenders.map(i=>s.correct[i]));return contenders.filter(i=>s.correct[i]===maxCalls);}
if(typeof module!=='undefined')module.exports={isWhole,makeDeck,createGame,flip,call,advance,winners};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),names=['Amber','Violet','Sky','Rose'],symbols=['●','◆','▲','■'];let state;
 function notation({n,d}){const f=document.createElement('span');f.className='fraction';f.setAttribute('role','img');f.setAttribute('aria-label',`${n} over ${d}`);for(const number of [n,d]){const part=document.createElement('span');part.textContent=number;part.setAttribute('aria-hidden','true');f.append(part);}return f;}
 function showCard(id,card,empty){const box=el(id);box.className=`fraction-card ${id==='newest'?'newest':''} ${card?'':'empty'}`;if(card)box.replaceChildren(notation(card));else box.textContent=empty;}
 function render(){
  el('scores').replaceChildren(...state.hands.map((hand,i)=>{const box=document.createElement('div');box.className=`score ${i===state.turn&&state.phase!=='finished'?'active':''}`;const name=document.createElement('strong');name.textContent=`${symbols[i]} ${names[i]}`;const detail=document.createElement('span');detail.textContent=`${hand.length} to play · ${state.collections[i].length} captured · ${state.correct[i]} correct calls`;box.append(name,detail);return box;}));
  el('pile-count').textContent=`${state.pile.length} card${state.pile.length===1?'':'s'}`;
  // Keep the compared cards visible during review even after a capture.
  const visible=state.phase==='review'&&state.lastPair?state.lastPair:state.pile.slice(-2);
  showCard('previous',visible.length>=2?visible[0]:null,'Waiting for a second card');showCard('newest',visible.at(-1),'Pile is empty');
  el('pair-note').textContent=state.lastResult?.captured?'Pair shown for review; the pile has been collected.':state.pile.length<2?'Two cards are needed before you can compare.':'Only the top two cards matter, regardless of the cards below.';
  el('deal-note').textContent=`${state.cardsEach} cards dealt to each explorer · ${state.reserve.length} set aside`;
  el('turn').textContent=state.phase==='finished'?'All decks explored':`${names[state.turn]}’s turn`;
  el('flip').hidden=state.phase!=='flip';el('calls').hidden=state.phase!=='call';el('next').hidden=state.phase!=='review';
  el('status').textContent=state.phase==='flip'?'Flip one card from your personal deck.':state.phase==='call'?'Do the two newest fractions add to exactly one?':state.phase==='review'?'Read the explanation, then pass to the next explorer.':'The match is complete.';
 }
 function finish(){
  const winning=winners(state),captured=state.collections.reduce((sum,cards)=>sum+cards.length,0);el('results').hidden=false;
  el('result-title').textContent=winning.length===1?`${names[winning[0]]} wins!`:`${winning.map(i=>names[i]).join(' & ')} share the win`;
  el('summary').textContent=`${captured} cards captured. ${state.pile.length} central cards remain unclaimed; ${state.reserve.length} unused cards were set aside. Most captured cards wins, with correct calls breaking ties.`;
  el('final-scores').replaceChildren(...state.hands.map((_,i)=>{const p=document.createElement('p');p.textContent=`${names[i]}: ${state.collections[i].length} captured cards, ${state.correct[i]} correct calls.`;return p;}));el('result-title').focus();el('results').scrollIntoView({behavior:'instant',block:'start'});
 }
 function answer(claim){
  const result=call(state,claim);if(!result)return;const[a,b]=state.lastPair,n=a.n*b.d+b.n*a.d,d=a.d*b.d;
  el('feedback').textContent=`${result.correct?'Correct call!':'That call was incorrect.'} ${result.expected?'These cards make a whole.':'These cards do not make a whole.'} ${result.captured?`${names[state.turn]} captures all ${result.captured} cards.`:'The pile stays in the centre.'}`;
  el('working').textContent=`${a.n}/${a.d} + ${b.n}/${b.d} = ${n}/${d} ${n===d?'= 1':n<d?'< 1':'> 1'}`;el('working').hidden=false;render();el('next').focus();
 }
 function start(){state=createGame(Number(el('players').value),el('length').value);el('results').hidden=true;el('feedback').textContent='';el('working').hidden=true;render();}
 el('flip').addEventListener('click',()=>{if(!flip(state))return;el('feedback').textContent=state.lastPair?'':'A new pile starts with this card. No comparison yet.';el('working').hidden=true;render();(state.lastPair?el('whole'):el('next')).focus();});el('whole').addEventListener('click',()=>answer(true));el('not-whole').addEventListener('click',()=>answer(false));
 el('next').addEventListener('click',()=>{if(!advance(state))return;el('feedback').textContent='';el('working').hidden=true;render();if(state.phase==='finished')finish();else el('flip').focus();});
 for(const id of ['restart','again'])el(id).addEventListener('click',()=>{start();el('flip').focus();});for(const id of ['players','length'])el(id).addEventListener('change',start);start();
}
