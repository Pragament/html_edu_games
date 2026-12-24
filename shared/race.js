(function(root){
'use strict';
const R={};
R.start=(count)=>({positions:Array(count).fill(0),stars:Array(count).fill(0),turn:0,phase:'roll',landing:null,previous:0,winner:null});
R.roll=(s,die,size)=>{if(s.phase!=='roll')return false;s.previous=s.positions[s.turn];s.landing=Math.min(size,s.previous+die);s.positions[s.turn]=s.landing;s.phase='answer';return true;};
R.apply=(s,result)=>{if(s.phase!=='answer')return false;s.positions[s.turn]=result.position;s.stars[s.turn]+=result.stars||0;if(result.won){s.winner=s.turn;s.phase='finished';}else s.phase='review';return true;};
R.next=s=>{if(s.phase!=='review')return false;s.turn=(s.turn+1)%s.positions.length;s.phase='roll';s.landing=null;return true;};
R.mount=config=>{
 const M=root.EduMath,el=id=>document.getElementById(id),names=['Amber','Violet','Sky','Rose'],symbols=['●','◆','▲','■'];let state,question;
 function render(){
  el('scores').replaceChildren(...state.positions.map((pos,i)=>{const box=document.createElement('div');box.className=`score ${i===state.turn?'active':''}`;const name=document.createElement('strong');name.textContent=`${symbols[i]} ${names[i]}`;const detail=document.createElement('span');detail.textContent=`${pos?'Square '+pos:'START'}${config.stars?' · '+state.stars[i]+' stars':''}`;box.append(name,detail);return box;}));
  el('board').replaceChildren(...Array.from({length:config.size},(_,i)=>{const n=i+1,box=document.createElement('div');box.className=`square ${state.landing===n?'current':''}`;const number=document.createElement('strong');number.textContent=n;const label=document.createElement('span');label.className='operation';label.textContent=n===config.size?'FINISH':config.label(n);const tokens=document.createElement('div');tokens.className='tokens';state.positions.forEach((pos,p)=>{if(pos===n){const token=document.createElement('span');token.className=`token p${p}`;token.textContent=`${symbols[p]} ${names[p][0]}`;token.setAttribute('aria-label',names[p]);tokens.append(token);}});box.append(number,label,tokens);return box;}));
  el('turn').textContent=state.phase==='finished'?`${names[state.winner]} wins!`:`${names[state.turn]}’s turn`;
 }
 function prepare(){el('status').textContent='Roll the die to begin your turn.';el('roll').hidden=false;el('next').hidden=true;el('dice').textContent='';el('question').textContent='';el('choices').replaceChildren();el('feedback').textContent='';render();}
 function answer(value){if(state.phase!=='answer')return;const correct=value===question.answer,result=config.resolve(state.landing,state.previous,correct);R.apply(state,result);
  for(const button of el('choices').children){button.disabled=true;if(button.dataset.value===question.answer)button.classList.add('correct');else if(button.dataset.value===value)button.classList.add('incorrect');}
  el('feedback').textContent=`${correct?'Correct!':`The answer is ${question.answer}.`} ${question.explanation} ${result.note||''}`;el('status').textContent=result.won?`${names[state.winner]} reaches the finish!`:`Your token is ${result.position?'on square '+result.position:'at START'}. Review, then pass the device.`;el('next').hidden=result.won;render();(result.won?el('restart'):el('next')).focus();
 }
 function roll(){const die=1+Math.floor(Math.random()*6);if(!R.roll(state,die,config.size))return;question=config.question(state.landing);el('roll').hidden=true;el('dice').textContent=`Rolled ${die} → square ${state.landing}`;el('question').textContent=question.prompt;
  if(question.auto){R.apply(state,config.resolve(state.landing,state.previous,true));el('feedback').textContent=question.explanation;el('status').textContent=state.phase==='finished'?`${names[state.winner]} reaches the finish!`:'No calculation on this square. Pass the device.';el('next').hidden=state.phase==='finished';render();(state.phase==='finished'?el('restart'):el('next')).focus();return;}
  el('status').textContent='Choose your answer.';el('choices').replaceChildren(...M.shuffle(question.choices).map(value=>{const button=document.createElement('button');button.type='button';button.dataset.value=value;button.textContent=value;button.addEventListener('click',()=>answer(value));return button;}));render();el('question').focus();
 }
 function start(){state=R.start(Number(el('players').value));prepare();}
 el('roll').addEventListener('click',roll);el('next').addEventListener('click',()=>{if(!R.next(state))return;prepare();el('roll').focus();});el('restart').addEventListener('click',()=>{start();el('roll').focus();});el('players').addEventListener('change',start);start();
};
if(typeof module!=='undefined')module.exports=R;else root.EduRace=R;
})(typeof globalThis!=='undefined'?globalThis:this);
