(function(root){
'use strict';
const M=typeof module!=='undefined'?require('../shared/math.js'):root.EduMath;
const TRACK=[{special:'START'},[1,2,4],[3,4,16],[2,6,3],{special:'ROLL AGAIN'},[1,5,10],[4,4,1],[6,12,2],{special:'MISS A TURN'},[4,16,4],[20,25,5],[2,3,6],{special:'MOVE +2'},[6,9,3],[2,4,8],[9,12,4],{special:'ROLL AGAIN'},[2,10,5],[15,20,4],[1,3,15]].map(value=>Array.isArray(value)?{n:value[0],d:value[1],targetD:value[2],answer:value[0]*value[2]/value[1]}:value);
const TOKENS=[[3,4],[2,3],[4,5],[4,8],[1,5],[1,1],[4,6],[3,4],[12,16],[2,4],[5,15],[1,3],[1,4],[1,2],[2,10]].map(([n,d])=>({n,d}));
function start(count=2){return{positions:Array(count).fill(0),turns:Array(count).fill(0),skip:Array(count).fill(false),owners:Array(15).fill(null),turn:0,phase:'roll',message:''};}
function endTurn(s){s.turns[s.turn]++;s.phase=s.turns.every(n=>n>=10)||s.owners.every(v=>v!==null)?'finished':'review';}
function roll(s,die){
 if(s.phase!=='roll'&&s.phase!=='extra')return false;
 s.positions[s.turn]=(s.positions[s.turn]+die)%20;let square=TRACK[s.positions[s.turn]];s.message='';
 if(square.special==='MOVE +2'){s.positions[s.turn]=(s.positions[s.turn]+2)%20;square=TRACK[s.positions[s.turn]];s.message='Move +2: solve the destination on space 15. ';}
 if(square.special==='ROLL AGAIN'){s.phase='extra';s.message='Extra roll! This is still the same turn.';}
 else if(square.special==='MISS A TURN'){s.skip[s.turn]=true;s.message='Miss a turn: your next scheduled turn will be skipped.';endTurn(s);}
 else if(square.special==='START'){s.message='START is a rest space. Your turn ends.';endTurn(s);}
 else{s.phase='answer';}return true;
}
function submit(s,answer){
 if(s.phase!=='answer')return null;const q=TRACK[s.positions[s.turn]],correct=answer===q.answer;
 const index=correct?TOKENS.findIndex((token,i)=>token.n===q.answer&&token.d===q.targetD&&s.owners[i]===null):-1;
 if(index>=0)s.owners[index]=s.turn;endTurn(s);return{correct,claimed:index>=0,answer:q.answer};
}
function next(s){
 if(s.phase!=='review')return false;do{s.turn=(s.turn+1)%s.turns.length;}while(s.turns[s.turn]>=10);
 s.message='';if(s.skip[s.turn]){s.skip[s.turn]=false;s.message='Your scheduled turn is skipped because of Miss a turn. It counts toward your ten turns.';endTurn(s);}else s.phase='roll';return true;
}
function winners(s){const scores=s.turns.map((_,i)=>s.owners.filter(v=>v===i).length),max=Math.max(...scores);return scores.map((value,i)=>value===max?i:-1).filter(i=>i>=0);}
const api={TRACK,TOKENS,start,roll,submit,next,winners};if(typeof module!=='undefined'){module.exports=api;return;}
const el=id=>document.getElementById(id),names=['Amber','Violet','Sky','Rose'],symbols=['●','◆','▲','■'];let state;
function gridPosition(i){if(i<=5)return[1,i+1];if(i<=10)return[i-4,6];if(i<=15)return[6,16-i];return[21-i,1];}
function render(){
 el('scores').replaceChildren(...state.turns.map((turns,i)=>{const box=document.createElement('div');box.className=`score ${i===state.turn?'active':''}`;box.textContent=`${symbols[i]} ${names[i]} · ${state.owners.filter(v=>v===i).length} tokens · ${turns}/10 turns`;return box;}));
 const spaces=TRACK.map((q,i)=>{const box=document.createElement('div');box.className=`square ${state.positions[state.turn]===i?'current':''}`;const [r,c]=gridPosition(i);box.style.gridRow=r;box.style.gridColumn=c;const number=document.createElement('strong');number.textContent=i+1;box.append(number);if(q.special){const text=document.createElement('span');text.textContent=q.special;box.append(text);}else{box.append(M.number(`${q.n}/${q.d}`));const target=document.createElement('span');target.textContent=`= ?/${q.targetD}`;box.append(target);}const tokens=document.createElement('div');tokens.className='tokens';state.positions.forEach((position,p)=>{if(position===i){const token=document.createElement('span');token.className=`token p${p}`;token.textContent=`${symbols[p]} ${names[p][0]}`;token.setAttribute('aria-label',names[p]);tokens.append(token);}});box.append(tokens);return box;});
 const center=document.createElement('div');center.className='perimeter-center';const heading=document.createElement('h3');heading.textContent='ANSWER TOKENS';const bank=document.createElement('div');bank.className='token-bank';TOKENS.forEach((token,i)=>{const owner=state.owners[i],circle=document.createElement('div');circle.className=`circle square ${owner!==null?'claimed p'+owner:''}`;circle.append(M.number(`${token.n}/${token.d}`));if(owner!==null){const mark=document.createElement('small');mark.textContent=`${symbols[owner]} ${names[owner][0]}`;circle.append(mark);}circle.setAttribute('aria-label',`${token.n} over ${token.d}, ${owner===null?'unclaimed':names[owner]}`);bank.append(circle);});center.append(heading,bank);el('board').replaceChildren(...spaces,center);
 el('turn').textContent=state.phase==='finished'?'Mission complete':`${names[state.turn]}’s turn`;el('roll').hidden=!['roll','extra'].includes(state.phase);el('roll').textContent=state.phase==='extra'?'Roll again':'Roll the die';el('next').hidden=state.phase!=='review';el('answer-form').hidden=state.phase!=='answer';
 if(state.phase==='finished'){const leaders=winners(state);el('results').hidden=false;el('result-title').textContent=leaders.length===1?`${names[leaders[0]]} wins!`:`${leaders.map(i=>names[i]).join(' & ')} share the win`;el('summary').textContent=state.turns.map((_,i)=>`${names[i]}: ${state.owners.filter(v=>v===i).length} tokens`).join(' · ');el('result-title').focus();}
}
function prompt(){el('question').replaceChildren();if(state.phase==='answer'){const q=TRACK[state.positions[state.turn]];el('question').append(M.number(`${q.n}/${q.d}`),document.createTextNode(' = '),M.number(`?/${q.targetD}`));el('question').setAttribute('aria-label',`${q.n} over ${q.d} equals what numerator over ${q.targetD}?`);}else el('question').removeAttribute('aria-label');}
function prepare(){el('dice').textContent='';el('feedback').textContent='';el('status').textContent=state.message||'Roll clockwise to find your challenge.';prompt();render();}
function reset(){state=start(Number(el('players').value));el('results').hidden=true;prepare();}
el('roll').addEventListener('click',()=>{const die=1+Math.floor(Math.random()*6);if(!roll(state,die))return;el('dice').textContent=`Rolled ${die} → space ${state.positions[state.turn]+1}`;el('status').textContent=state.message||'Find the missing numerator to collect its answer token.';el('feedback').textContent='';el('answer').value='';prompt();render();if(state.phase==='answer')el('answer').focus();else if(state.phase==='review')el('next').focus();});
el('answer-form').addEventListener('submit',event=>{event.preventDefault();if(state.phase!=='answer')return;const raw=el('answer').value.trim();if(!/^\d+$/.test(raw)){el('feedback').textContent='Enter a whole-number numerator.';return;}const q=TRACK[state.positions[state.turn]],result=submit(state,Number(raw));el('feedback').textContent=`${result.correct?'Correct!':`The missing numerator is ${q.answer}.`} ${q.n}/${q.d} = ${q.answer}/${q.targetD}, because both represent the same amount. ${result.claimed?'One answer token collected.':result.correct?'All exact matching circles are already covered; no token this turn.':'No token this turn.'}`;el('status').textContent='Review the equivalent fractions, then pass the device.';render();if(state.phase!=='finished')el('next').focus();});
el('next').addEventListener('click',()=>{if(!next(state))return;prepare();if(state.phase==='roll')el('roll').focus();else if(state.phase==='review')el('next').focus();});el('restart').addEventListener('click',reset);el('players').addEventListener('change',reset);reset();
})(typeof globalThis!=='undefined'?globalThis:this);
