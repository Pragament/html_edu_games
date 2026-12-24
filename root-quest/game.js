'use strict';
// Questions and bonus positions follow the checked printable Root Quest board.
const QUESTIONS = [
 ['Find √25.', '5', ['10','12.5','25'], '5² = 25.'],
 ['Find √144.', '12', ['14','72','24'], '12² = 144.'],
 ['Find ∛27.', '3', ['9','6','27'], '3³ = 27.'],
 ['Find ∛125.', '5', ['25','15','4'], '5³ = 125.'],
 ['Find √196.', '14', ['16','98','13'], '14² = 196.'],
 ['Find √0.81.', '0.9', ['0.09','9','0.81'], '0.9 × 0.9 = 0.81.'],
 ['Find ∛216.', '6', ['36','9','8'], '6³ = 216.'],
 ['Find √400.', '20', ['40','200','10'], '20² = 400.'],
 ['Find ∛343.', '7', ['49','9','13'], '7³ = 343.'],
 ['Find √(49/64).', '7/8', ['49/8','7/64','8/7'], '√49 / √64 = 7/8.'],
 ['Find ∛512.', '8', ['16','64','9'], '8³ = 512.'],
 ['Find √2025.', '45', ['35','55','405'], '45² = 2025.'],
 ['Is 729 a perfect square, a perfect cube, or both?', 'Both', ['Square only','Cube only','Neither'], '27² = 729 and 9³ = 729, so it is both.'],
 ['Find ∛1000.', '10', ['100','20','30'], '10³ = 1000.'],
 ['Find √0.04.', '0.2', ['0.02','2','0.4'], '0.2 × 0.2 = 0.04.'],
 ['Find ∛(64/125).', '4/5', ['8/5','4/25','5/4'], '∛64 / ∛125 = 4/5.'],
 ['Smallest positive integer to multiply 48 by to make a perfect square?', '3', ['2','4','6'], '48 = 2⁴ × 3. Multiplying by 3 makes 144 = 12².'],
 ['Find √2304.', '48', ['46','52','24'], '48² = 2304.'],
 ['Find ∛1728.', '12', ['24','18','144'], '12³ = 1728.'],
 ['What is the square of 19?', '361', ['38','381','289'], '19 × 19 = 361.'],
 ['Find the cube of 12.', '1728', ['144','36','1296'], '12 × 12 × 12 = 1728.'],
 ['Find √(1/100).', '1/10', ['1/50','1/100','1/20'], '√1 / √100 = 1/10 = 0.1.'],
 ['Smallest positive integer to divide 54 by to get a perfect cube?', '2', ['3','6','9'], '54 ÷ 2 = 27 = 3³. Dividing by 1 does not give a perfect cube.'],
 ['Find ∛4096.', '16', ['64','32','14'], '16³ = 4096.']
].map(([prompt,answer,distractors,explanation],i)=>({prompt,answer,distractors,explanation,bonus:[7,14,21].includes(i+1)}));
function shuffle(items){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function resolveMove(previous,landing,correct){
  return {position:correct?landing:landing===24?previous:Math.max(0,landing-1),points:correct?(QUESTIONS[landing-1].bonus?5:2):0,won:correct&&landing===24};
}
function landingSquare(position,roll){return Math.min(24,position+roll);}
if(typeof module!=='undefined')module.exports={QUESTIONS,resolveMove,landingSquare};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),names=['Amber','Violet'];
 let positions,scores,player,phase,previous,landing;
 function render(){
  el('scores').replaceChildren(...names.map((name,i)=>{const card=document.createElement('div');card.className=`score ${i?'violet':''} ${i===player?'active':''}`;const title=document.createElement('strong');title.textContent=`${i?'◆':'●'} ${name}`;const info=document.createElement('span');info.textContent=`${positions[i]?'Square '+positions[i]:'START'} · ${scores[i]} points`;card.append(title,info);return card;}));
  el('board').replaceChildren(...QUESTIONS.map((q,i)=>{const cell=document.createElement('div');cell.className=`cell ${q.bonus?'bonus':''} ${landing===i+1&&phase!=='roll'?'current':''}`;const number=document.createElement('span');number.className='cell-number';number.textContent=`${i+1}${q.bonus?' ★':''}`;const label=document.createElement('span');label.className='cell-label';label.textContent=i===23?'FINISH':q.bonus?'BONUS':'CHALLENGE';const tokens=document.createElement('div');tokens.className='tokens';positions.forEach((pos,p)=>{if(pos===i+1){const token=document.createElement('span');token.className=`token ${p?'violet':''}`;token.textContent=p?'◆ V':'● A';token.setAttribute('aria-label',names[p]);tokens.append(token);}});cell.append(number,label,tokens);return cell;}));
 }
 function roll(){
  if(phase!=='roll')return;phase='answer';previous=positions[player];
  const die=1+Math.floor(Math.random()*6);landing=landingSquare(previous,die);positions[player]=landing;
  el('dice').textContent=`Rolled ${die} → square ${landing}`;el('status').textContent=landing===24?'Solve the final challenge to win.':`Answer correctly to earn ${QUESTIONS[landing-1].bonus?5:2} points.`;
  el('roll').hidden=true;const q=QUESTIONS[landing-1];el('question').textContent=q.prompt;
  el('choices').replaceChildren(...shuffle([q.answer,...q.distractors]).map(value=>{const button=document.createElement('button');button.type='button';button.textContent=value;button.addEventListener('click',()=>answer(value));return button;}));render();el('question').focus();
 }
 function answer(value){
  if(phase!=='answer')return;const q=QUESTIONS[landing-1],correct=value===q.answer,result=resolveMove(previous,landing,correct);
  positions[player]=result.position;scores[player]+=result.points;phase=result.won?'won':'review';
  for(const button of el('choices').children){button.disabled=true;if(button.textContent===q.answer)button.classList.add('correct');else if(button.textContent===value)button.classList.add('incorrect');}
  el('feedback').textContent=`${correct?`Correct! +${result.points} points.`:`The answer is ${q.answer}.`} ${q.explanation} ${correct?'':landing===24?`Return to ${previous?'square '+previous:'START'}.`:`Move back to ${result.position?'square '+result.position:'START'}.`}`;
  el('status').textContent=result.won?`${names[player]} reaches the summit and wins!`:'Review the explanation, then pass the device.';
  if(result.won)el('turn').textContent=`${names[player]} wins!`;
  el('next').hidden=result.won;render();(result.won?el('restart'):el('next')).focus();
 }
 function prepare(){phase='roll';landing=null;el('turn').textContent=`${names[player]}’s turn`;el('status').textContent='Roll to continue your quest.';el('roll').hidden=false;el('next').hidden=true;el('dice').textContent='';el('question').textContent='';el('feedback').textContent='';el('choices').replaceChildren();render();}
 function start(){positions=[0,0];scores=[0,0];player=0;prepare();el('status').textContent='Both players start before square 1. Roll to begin.';}
 el('roll').addEventListener('click',roll);el('next').addEventListener('click',()=>{if(phase!=='review')return;player=1-player;prepare();el('roll').focus();});el('restart').addEventListener('click',()=>{start();el('roll').focus();});start();
}
