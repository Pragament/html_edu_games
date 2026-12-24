'use strict';
const CATEGORIES=['Strength','Speed','Agility'];
function integer(min,max){return min+Math.floor(Math.random()*(max-min+1));}
function signed(value){return value<0?`− ${Math.abs(value)}`:`+ ${value}`;}
function makeStat(level){
 const m=level==='hard'?integer(-8,12)/2:integer(-4,6),c=integer(-6,6);
 if(level==='hard'){
  const x1=integer(-3,3),y1=integer(-4,4),dx=integer(1,3)*2,x2=x1+dx,y2=y1+m*dx;
  return {m,level,x1,y1,x2,y2,prompt:`(${x1}, ${y1}) and (${x2}, ${y2})`,explanation:`m = (${y2} − (${y1})) / (${x2} − (${x1})) = ${y2-y1}/${dx} = ${m}.`};
 }
 const a=level==='medium'?integer(2,5):1,b=a*m,k=a*c;
 return {m,level,a,b,c:k,prompt:`${a===1?'':a}y = ${b}x ${signed(k)}`,explanation:level==='medium'?`Divide every term by ${a}: y = ${m}x ${signed(c)}. The coefficient of x is ${m}.`:`In y = mx + c, the coefficient of x is the gradient: ${m}.`};
}
function deal(level){return {you:CATEGORIES.map(()=>makeStat(level)),computer:CATEGORIES.map(()=>makeStat(level))};}
function parseGradient(raw){
 const text=raw.trim().replaceAll('−','-');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(text))return null;
 const parts=text.split('/').map(Number),value=parts.length===2?parts[0]/parts[1]:parts[0];
 return Number.isFinite(value)?value:null;
}
function settle(you,computer,correct,pot,last){
 const cards=pot+2;
 if(!correct||you<computer)return {you:0,computer:cards,pot:0,outcome:'computer'};
 if(you>computer)return {you:cards,computer:0,pot:0,outcome:'you'};
 return last?{you:cards/2,computer:cards/2,pot:0,outcome:'split'}:{you:0,computer:0,pot:cards,outcome:'tie'};
}
if(typeof module!=='undefined')module.exports={CATEGORIES,makeStat,deal,parseGradient,settle};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);let cards,round,category,phase,score,pot,correctCount;
 function scores(){el('round').textContent=`Round ${round} / 8`;el('score').textContent=`You ${score[0]} · Computer ${score[1]}`;el('pot').textContent=`${pot} cards carried over`;}
 function choose(i){
  if(phase!=='choose'&&phase!=='answer')return;category=i;phase='answer';
  Array.from(el('categories').children).forEach((button,k)=>{button.className=`stat ${k===i?'selected':''}`;button.setAttribute('aria-pressed',String(k===i));});
  el('challenge-title').textContent=`Calculate your ${CATEGORIES[i].toLowerCase()} gradient`;
  el('problem').textContent=cards.you[i].prompt;el('answer-form').hidden=false;el('answer').value='';el('feedback').textContent='';el('status').textContent='Calculate your gradient, then reveal the computer’s card.';el('answer').focus();
 }
 function showRound(){
  cards=deal(el('level').value);category=null;phase='choose';scores();el('status').textContent='Choose one of your three categories.';
  el('categories').replaceChildren(...cards.you.map((stat,i)=>{const button=document.createElement('button');button.type='button';button.className='stat';button.setAttribute('aria-pressed','false');const title=document.createElement('strong');title.textContent=CATEGORIES[i];const equation=document.createElement('span');equation.textContent=stat.prompt;button.append(title,equation);button.addEventListener('click',()=>choose(i));return button;}));
  const back=document.createElement('div');back.className='card-back';const mark=document.createElement('span');mark.textContent='↗';const label=document.createElement('p');label.textContent='Stats revealed after your answer';back.append(mark,label);el('opponent').replaceChildren(back);
  el('challenge-title').textContent='Choose a category to begin';el('problem').textContent='';el('answer-form').hidden=true;el('feedback').textContent='';el('working').hidden=true;el('working').replaceChildren();el('next').hidden=true;el('answer').disabled=false;el('check').disabled=false;
 }
 function answer(event){
  event.preventDefault();if(phase!=='answer')return;
  const value=parseGradient(el('answer').value);
  if(value===null){el('feedback').textContent='Enter a number or a fraction with a nonzero denominator, such as -2 or 3/4.';el('answer').focus();return;}
  phase='review';const your=cards.you[category],other=cards.computer[category],correct=Math.abs(value-your.m)<1e-9;
  if(correct)correctCount++;
  const result=settle(your.m,other.m,correct,pot,round===8);score[0]+=result.you;score[1]+=result.computer;pot=result.pot;
  for(const button of el('categories').children)button.disabled=true;el('answer').disabled=true;el('check').disabled=true;
  el('opponent').replaceChildren(...cards.computer.map((stat,i)=>{const row=document.createElement('div');row.className=`revealed-stat ${i===category?'selected':''}`;const title=document.createElement('strong');title.textContent=CATEGORIES[i];const equation=document.createElement('span');equation.textContent=`${stat.prompt} → gradient ${stat.m}`;row.append(title,equation);return row;}));
  const messages={you:`You win ${result.you} cards! ${your.m} is greater than ${other.m}.`,computer:correct?`Computer wins ${result.computer} cards. ${other.m} is greater than ${your.m}.`:`Computer wins ${result.computer} cards because your gradient was incorrect.`,tie:`Equal gradients! ${pot} cards carry into the next round.`,split:`Final-round tie: each explorer receives ${result.you} of the remaining cards.`};
  el('feedback').textContent=`${correct?'Your gradient is correct.':`Your gradient is ${your.m}, not ${value}.`} ${messages[result.outcome]}`;
  for(const text of [`Your working: ${your.explanation}`,`Computer’s working: ${other.explanation}`]){const p=document.createElement('p');p.textContent=text;el('working').append(p);}el('working').hidden=false;
  el('status').textContent='Review the calculations and card totals.';scores();el('next').textContent=round===8?'See match result →':'Next round →';el('next').hidden=false;el('next').focus();
 }
 function finish(){phase='finished';el('next').hidden=true;el('results').hidden=false;el('result-title').textContent=score[0]===score[1]?'A shared victory':score[0]>score[1]?'You win the match!':'Stone Rover wins the match';el('summary').textContent=`You collected ${score[0]} cards; the computer collected ${score[1]}. You calculated ${correctCount} of 8 gradients correctly.`;el('status').textContent='Eight rounds complete.';el('result-title').focus();el('results').scrollIntoView({behavior:'instant',block:'start'});}
 function start(){round=1;score=[0,0];pot=0;correctCount=0;el('results').hidden=true;showRound();}
 el('answer-form').addEventListener('submit',answer);el('next').addEventListener('click',()=>{if(phase!=='review')return;if(round===8){finish();return;}round++;showRound();el('categories').children[0].focus();});for(const id of ['restart','again'])el(id).addEventListener('click',()=>{start();el('categories').children[0].focus();});el('level').addEventListener('change',start);start();
}
