'use strict';
// Questions follow the checked Factorisation Race by Akshith & Poojan Prince.
const QUESTIONS = [
 ['Find all positive factors of 12.', '1, 2, 3, 4, 6, 12', ['1, 2, 3, 6, 12','2, 3, 4, 6','1, 2, 4, 8, 12'], 'The factor pairs are 1 × 12, 2 × 6, and 3 × 4.'],
 ['Factorise completely: 2x + 6', '2(x + 3)', ['2(x + 6)','3(x + 2)','2(x − 3)'], 'Both terms share 2: 2x ÷ 2 = x and 6 ÷ 2 = 3.'],
 ['Factorise completely: 5a + 10', '5(a + 2)', ['5(a + 10)','10(a + 5)','5(a − 2)'], 'Take out the greatest common factor, 5.'],
 ['Factorise completely: 3x + 9y', '3(x + 3y)', ['3(x + 9y)','3(x + y)','9(x + 3y)'], 'Divide each term by 3 to get x + 3y.'],
 ['Factorise completely: 4m + 8', '4(m + 2)', ['4(m + 8)','8(m + 4)','4(m − 2)'], 'The greatest common factor is 4; 8 ÷ 4 = 2.'],
 ['Factorise completely: 6x + 12', '6(x + 2)', ['6(x + 12)','12(x + 6)','6(x − 2)'], 'Take out 6 from both terms.'],
 ['Factorise completely: 8a + 12', '4(2a + 3)', ['4(2a + 12)','8(a + 3)','4(2a − 3)'], 'The greatest common factor of 8 and 12 is 4.'],
 ['Factorise completely: x² + 3x', 'x(x + 3)', ['x(x + 3x)','3x(x + 1)','x(x − 3)'], 'Both terms contain x. Dividing by x leaves x + 3.'],
 ['Factorise completely: 2y² + 6y', '2y(y + 3)', ['2y(y + 6)','2(y + 3)','2y(y − 3)'], 'Both terms share 2y. The remaining terms are y and 3.'],
 ['Factorise completely: 5p² + 10p', '5p(p + 2)', ['5p(p + 10)','5(p + 2)','5p(p − 2)'], 'Take out 5p to leave p + 2.'],
 ['Factorise completely: 3x² + 12x', '3x(x + 4)', ['3x(x + 12)','3(x + 4)','3x(x − 4)'], 'The greatest common factor is 3x; 12x ÷ 3x = 4.'],
 ['Factorise completely: 4a² + 8a', '4a(a + 2)', ['4a(a + 8)','4(a + 2)','4a(a − 2)'], 'Take out 4a from both terms.'],
 ['Factorise completely: 6m² + 9m', '3m(2m + 3)', ['3m(2m + 9)','3(2m + 3)','3m(2m − 3)'], 'The greatest common factor is 3m, leaving 2m + 3.'],
 ['Factorise completely: 12x + 18', '6(2x + 3)', ['6(2x + 18)','3(2x + 3)','6(2x − 3)'], 'The greatest common factor of 12 and 18 is 6.'],
 ['Factorise completely: x² − 9', '(x − 3)(x + 3)', ['(x − 3)²','(x − 9)(x + 9)','(x + 3)²'], 'Use the difference of squares: x² − 3² = (x − 3)(x + 3).'],
 ['Factorise completely: a² − 16', '(a − 4)(a + 4)', ['(a − 4)²','(a − 8)(a + 8)','(a + 4)²'], '16 = 4², so use the difference of squares.'],
 ['Factorise completely: x² + 5x + 6', '(x + 2)(x + 3)', ['(x + 1)(x + 6)','(x − 2)(x − 3)','(x + 2)(x − 3)'], 'Find two numbers with sum 5 and product 6: 2 and 3.'],
 ['Factorise completely: x² + 7x + 12', '(x + 3)(x + 4)', ['(x + 2)(x + 6)','(x − 3)(x − 4)','(x + 1)(x + 12)'], '3 + 4 = 7 and 3 × 4 = 12.'],
 ['Factorise completely: x² + 8x + 15', '(x + 3)(x + 5)', ['(x + 1)(x + 15)','(x − 3)(x − 5)','(x + 3)(x − 5)'], '3 + 5 = 8 and 3 × 5 = 15.'],
 ['Factorise completely: x² − 25', '(x − 5)(x + 5)', ['(x − 5)²','(x − 25)(x + 25)','(x + 5)²'], '25 = 5². Apply the difference of squares.'],
 ['Factorise completely: x² + 9x + 20', '(x + 4)(x + 5)', ['(x + 2)(x + 10)','(x − 4)(x − 5)','(x + 4)(x − 5)'], '4 + 5 = 9 and 4 × 5 = 20.'],
 ['Factorise completely: 2x² + 8x', '2x(x + 4)', ['2x(x + 8)','2(x + 4)','2x(x − 4)'], 'Take out 2x, leaving x + 4.'],
 ['Factorise completely: 3a² − 12', '3(a − 2)(a + 2)', ['3(a − 2)²','3(a − 4)(a + 4)','(a − 2)(a + 2)'], 'First take out 3: 3(a² − 4). Then factor the difference of squares to get 3(a − 2)(a + 2).'],
 ['Factorise completely: x² − 4x + 4', '(x − 2)²', ['(x + 2)²','(x − 4)(x + 1)','(x − 2)(x + 2)'], 'This is a perfect square: x² − 2 × x × 2 + 2² = (x − 2)(x − 2).']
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
  el('status').textContent=result.won?`${names[player]} finishes the race and wins!`:'Review the explanation, then pass the device.';
  if(result.won)el('turn').textContent=`${names[player]} wins!`;
  el('next').hidden=result.won;render();(result.won?el('restart'):el('next')).focus();
 }
 function prepare(){phase='roll';landing=null;el('turn').textContent=`${names[player]}’s turn`;el('status').textContent='Roll to continue the race.';el('roll').hidden=false;el('next').hidden=true;el('dice').textContent='';el('question').textContent='';el('feedback').textContent='';el('choices').replaceChildren();render();}
 function start(){positions=[0,0];scores=[0,0];player=0;prepare();el('status').textContent='Both players start before square 1. Roll to begin.';}
 el('roll').addEventListener('click',roll);el('next').addEventListener('click',()=>{if(phase!=='review')return;player=1-player;prepare();el('roll').focus();});el('restart').addEventListener('click',()=>{start();el('roll').focus();});start();
}
