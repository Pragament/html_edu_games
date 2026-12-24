'use strict';
function shuffle(items){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function whole(a,b){return a.n*b.d+b.n*a.d===a.d*b.d;}
function makeDeck(){
 const cards=[],denominators=[2,3,4,5,6,8,10];
 for(let i=0;i<40;i++){const d=denominators[i%denominators.length],n=1+Math.floor(Math.random()*(d-1));cards.push({id:cards.length,n,d});cards.push({id:cards.length,n:d-n,d});}
 return shuffle(cards);
}
function findPair(hand){for(let i=0;i<hand.length;i++)for(let j=i+1;j<hand.length;j++)if(whole(hand[i],hand[j]))return[i,j];return null;}
function removeStartingPairs(hand,pairs){let indices;while((indices=findPair(hand))){const [i,j]=indices;pairs.push([hand[i],hand[j]]);hand.splice(j,1);hand.splice(i,1);}}
function end(s,winner,reason){s.phase='finished';s.winner=winner;s.reason=reason;}
function createGame(){
 const deck=makeDeck(),hands=[deck.splice(0,8),deck.splice(0,8)],pairs=[[],[]];
 hands.forEach((hand,i)=>removeStartingPairs(hand,pairs[i]));
 const s={deck,discard:[deck.pop()],hands,pairs,turn:0,phase:'draw',turns:[0,0],winner:null,reason:''};
 if(hands.some(h=>h.length===0))end(s,hands[0].length===hands[1].length?-1:hands[0].length===0?0:1,'starting hand');return s;
}
function drawCard(s,source){
 if(s.phase!=='draw')return false;
 if(source==='deck'&&!s.deck.length&&s.discard.length>1){const top=s.discard.pop();s.deck=shuffle(s.discard);s.discard=[top];}
 const pile=source==='deck'?s.deck:s.discard;if(!pile.length)return false;
 s.hands[s.turn].push(pile.pop());s.phase='pair';return true;
}
function pairCards(s,ids){
 if(s.phase!=='pair'||ids.length!==2||ids[0]===ids[1])return false;
 const hand=s.hands[s.turn],a=hand.find(c=>c.id===ids[0]),b=hand.find(c=>c.id===ids[1]);
 if(!a||!b||!whole(a,b))return false;
 s.pairs[s.turn].push([a,b]);s.hands[s.turn]=hand.filter(c=>!ids.includes(c.id));
 if(!s.hands[s.turn].length)end(s,s.turn,'empty hand');return true;
}
function discardCard(s,id){
 if(s.phase!=='pair')return false;const hand=s.hands[s.turn],index=hand.findIndex(c=>c.id===id);if(index<0)return false;
 s.discard.push(hand.splice(index,1)[0]);s.turns[s.turn]++;
 if(!hand.length){end(s,s.turn,'empty hand');return true;}
 if(s.turns[0]>=30&&s.turns[1]>=30){const a=s.hands[0].length,b=s.hands[1].length;end(s,a===b?-1:a<b?0:1,'turn limit');return true;}
 s.turn=1-s.turn;s.phase='draw';return true;
}
function autoTurn(s){
 if(s.phase!=='draw')return [];
 const who=s.turn,hand=s.hands[who],top=s.discard.at(-1),events=[];
 const source=top&&hand.some(c=>whole(c,top))?'discard':'deck';
 if(!drawCard(s,source)&&!drawCard(s,source==='deck'?'discard':'deck')){end(s,-1,'no cards available');return events;}
 events.push(`${who===0?'You':'Computer'} drew a card.`);
 let indices;
 while(s.phase==='pair'&&(indices=findPair(s.hands[who]))){const cards=indices.map(i=>s.hands[who][i]);pairCards(s,cards.map(c=>c.id));events.push(`${who===0?'You':'Computer'} paired ${cards[0].n}/${cards[0].d} + ${cards[1].n}/${cards[1].d} = 1.`);}
 if(s.phase==='pair'){const card=s.hands[who].at(-1);discardCard(s,card.id);events.push(`${who===0?'You':'Computer'} discarded ${card.n}/${card.d}.`);}return events;
}
if(typeof module!=='undefined')module.exports={whole,makeDeck,findPair,createGame,drawCard,pairCards,discardCard,autoTurn};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);let state,selected;
 function notation({n,d}){const f=document.createElement('span');f.className='fraction';f.setAttribute('role','img');f.setAttribute('aria-label',`${n} over ${d}`);for(const number of [n,d]){const part=document.createElement('span');part.textContent=number;part.setAttribute('aria-hidden','true');f.append(part);}return f;}
 function log(text){const item=document.createElement('li');item.textContent=text;el('log').append(item);el('log').scrollTop=el('log').scrollHeight;}
 function render(){
  const own=state.hands[0],bot=state.hands[1],active=state.turn===0&&state.phase==='pair',drawing=state.turn===0&&state.phase==='draw';
  el('scores').textContent=`You: ${own.length} cards · ${state.pairs[0].length} pairs | Computer: ${bot.length} cards · ${state.pairs[1].length} pairs`;
  el('deck-count').textContent=`${state.deck.length} cards${!state.deck.length&&state.discard.length>1?' · reshuffle available':''}`;
  const top=state.discard.at(-1);el('top-discard').replaceChildren(...(top?[notation(top)]:[]));el('draw-discard').disabled=!drawing||!top;el('draw-deck').disabled=!drawing||(!state.deck.length&&state.discard.length<2);
  el('computer-hand').textContent=`${bot.length} hidden cards · ${state.turns[1]} / 30 turns completed`;
  el('safari-call').textContent=[own.length===2?'You call SAFARI!':'',bot.length===2?'Computer calls SAFARI!':''].filter(Boolean).join(' ');
  el('hand').replaceChildren(...own.map(card=>{const button=document.createElement('button');button.type='button';button.className=selected.includes(card.id)?'selected':'';button.setAttribute('aria-pressed',String(selected.includes(card.id)));button.setAttribute('aria-label',`${card.n} over ${card.d}`);button.append(notation(card));button.disabled=!active;button.addEventListener('click',()=>toggle(card.id));return button;}));
  el('selection').textContent=`${selected.length} selected · choose 2 to pair or 1 to discard`;
  el('pair').disabled=!active||selected.length!==2;el('discard').disabled=!active||selected.length!==1;
  el('computer-turn').hidden=state.phase==='finished'||state.turn!==1;
  el('step').textContent=drawing?'Step 1: draw from either pile.':active?'Step 2: make optional whole pairs. Step 3: discard one card.':'Your turn is complete.';
  el('status').textContent=state.phase==='finished'?'Safari complete.':state.turn===1?'Pass to the computer explorer.':`Your turn ${state.turns[0]+1} / 30 · ${drawing?'Draw one card.':'Pair cards, then discard.'}`;
  if(state.phase==='finished'){
   el('results').hidden=false;el('result-title').textContent=state.winner===-1?'A shared safari':state.winner===0?'You win the safari!':'Computer wins the safari';
   el('summary').textContent=`${state.reason==='turn limit'?'The 30-turn limit was reached; the smaller hand wins.':state.reason==='starting hand'?'Starting pairs cleared a hand.':'An explorer cleared their hand.'} You have ${own.length} cards left; the computer has ${bot.length}.`;
  }
 }
 function toggle(id){if(state.turn!==0||state.phase!=='pair')return;if(selected.includes(id))selected=selected.filter(value=>value!==id);else if(selected.length<2)selected.push(id);else{el('selection').textContent='Deselect a card before choosing another.';return;}render();const index=state.hands[0].findIndex(c=>c.id===id);el('hand').children[index].focus();}
 function draw(source){if(state.turn!==0||!drawCard(state,source))return;selected=[];el('feedback').textContent='Card drawn. Look for fractions that add to one.';log(`You drew from the ${source==='deck'?'main deck':'discard pile'}.`);render();el('hand').children[0].focus();}
 function finishFocus(){if(state.phase==='finished'){el('result-title').focus();el('results').scrollIntoView({behavior:'instant',block:'start'});}}
 function start(){state=createGame();selected=[];el('results').hidden=true;el('log').replaceChildren();el('feedback').textContent='Starting whole pairs have been removed for both explorers.';log(`Starting pairs: you ${state.pairs[0].length}, computer ${state.pairs[1].length}.`);render();finishFocus();}
 el('draw-deck').addEventListener('click',()=>draw('deck'));el('draw-discard').addEventListener('click',()=>draw('discard'));
 el('pair').addEventListener('click',()=>{if(selected.length!==2||state.turn!==0)return;const cards=selected.map(id=>state.hands[0].find(c=>c.id===id));if(cards.some(c=>!c))return;const [a,b]=cards;if(pairCards(state,selected)){const text=`${a.n}/${a.d} + ${b.n}/${b.d} = 1. Whole pair removed!`;el('feedback').textContent=text;log(text);selected=[];}else{const numerator=a.n*b.d+b.n*a.d,denominator=a.d*b.d;el('feedback').textContent=`${a.n}/${a.d} + ${b.n}/${b.d} = ${numerator}/${denominator}, which is ${numerator<denominator?'less':'greater'} than 1. Choose another pair or discard one card.`;}render();finishFocus();});
 el('discard').addEventListener('click',()=>{if(state.turn!==0||selected.length!==1)return;const card=state.hands[0].find(c=>c.id===selected[0]);if(!card||!discardCard(state,card.id))return;log(`You discarded ${card.n}/${card.d}.`);selected=[];el('feedback').textContent='Card discarded. Your turn is complete.';render();if(state.phase!=='finished')el('computer-turn').focus();finishFocus();});
 el('computer-turn').addEventListener('click',()=>{if(state.turn!==1||state.phase!=='draw')return;autoTurn(state).forEach(log);selected=[];el('feedback').textContent='Computer turn complete. Review the journal, then draw.';render();if(state.phase!=='finished')el('draw-deck').focus();finishFocus();});
 for(const id of ['restart','again'])el(id).addEventListener('click',start);start();
}
