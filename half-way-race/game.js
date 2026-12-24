'use strict';
const FRACTIONS=[[1,4],[2,3],[1,2],[3,8],[4,5],[2,4],[1,3],[5,8],[3,6],[2,5],[7,10],[4,8],[3,7],[5,6],[5,10],[4,9],[7,8],[6,12],[5,12],[9,14]].map(([n,d])=>({n,d}));
function compareHalf({n,d}){return 2*n<d?'<':2*n===d?'=':'>';}
function moveResult(previous,die,correct){return {target:Math.min(20,previous+die),position:correct?Math.min(20,previous+die):previous,won:correct&&previous+die>=20};}
function fractionHTML({n,d}){return `<span class="fraction" role="img" aria-label="${n} over ${d}"><span aria-hidden="true">${n}</span><span aria-hidden="true">${d}</span></span>`;}
if(typeof module!=='undefined')module.exports={FRACTIONS,compareHalf,moveResult};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),names=['Amber','Violet','Sky','Rose'],symbols=['●','◆','▲','■'];let positions,player,phase,target,die;
 function render(){
  el('scores').replaceChildren(...positions.map((position,i)=>{const card=document.createElement('div');card.className=`score ${i===player?'active':''}`;card.textContent=`${symbols[i]} ${names[i]} · ${position?'Square '+position:'START'}`;return card;}));
  el('board').replaceChildren(...FRACTIONS.map((f,i)=>{const cell=document.createElement('div');cell.className=`cell ${target===i+1?'current':''}`;const number=document.createElement('span');number.className='cell-number';number.textContent=`${i+1}${i===19?' ⚑':''}`;const value=document.createElement('span');value.innerHTML=fractionHTML(f);const tokens=document.createElement('div');tokens.className='tokens';positions.forEach((position,p)=>{if(position===i+1){const token=document.createElement('span');token.className=`token player-${p}`;token.textContent=`${symbols[p]} ${names[p][0]}`;token.setAttribute('aria-label',names[p]);tokens.append(token);}});cell.append(number,value,tokens);return cell;}));
 }
 function showStrips(){
  if(!target)return;const f=FRACTIONS[target-1];el('strips').replaceChildren();
  for(const [value,label] of [[f,`${f.n}/${f.d}: ${f.n} of ${f.d} equal parts`],[{n:1,d:2},'1/2: one of two equal parts']]){
   const title=document.createElement('p');title.className='strip-label';title.textContent=label;
   const strip=document.createElement('div');strip.className='strip';strip.setAttribute('aria-hidden','true');
   for(let k=0;k<value.d;k++){const segment=document.createElement('span');if(k<value.n)segment.className='filled';strip.append(segment);}
   el('strips').append(title,strip);
  }
  const note=document.createElement('p');note.className='strip-note';note.textContent='The dashed line marks halfway on both strips.';el('strips').append(note);el('strips').hidden=false;el('hint').hidden=true;
 }
 function roll(){
  if(phase!=='roll')return;phase='answer';die=1+Math.floor(Math.random()*6);target=moveResult(positions[player],die,true).target;const f=FRACTIONS[target-1];
  el('dice').textContent=`Rolled ${die} → target ${target}`;el('status').textContent='Choose the sign that makes this comparison true.';el('roll').hidden=true;el('question').innerHTML=fractionHTML(f)+'<span aria-hidden="true">?</span>'+fractionHTML({n:1,d:2});el('question').setAttribute('aria-label',`Compare ${f.n} over ${f.d} with one half`);
  el('choices').replaceChildren(...['<','=','>'].map((sign,i)=>{const button=document.createElement('button');button.type='button';button.dataset.value=sign;button.textContent=sign;const label=document.createElement('small');label.textContent=['Less than','Equal to','Greater than'][i];button.append(label);button.addEventListener('click',()=>answer(sign));return button;}));el('hint').hidden=false;render();el('question').focus();
 }
 function answer(sign){
  if(phase!=='answer')return;const f=FRACTIONS[target-1],expected=compareHalf(f),correct=sign===expected,result=moveResult(positions[player],die,correct);positions[player]=result.position;phase=result.won?'won':'review';
  for(const button of el('choices').children){button.disabled=true;if(button.dataset.value===expected)button.classList.add('correct');else if(button.dataset.value===sign)button.classList.add('incorrect');}
  el('feedback').textContent=`${correct?'Correct! Move to square '+target+'.':'Stay at '+(result.position?'square '+result.position:'START')+'.'} Compare twice the numerator with the denominator: 2 × ${f.n} = ${2*f.n}, and ${2*f.n} ${expected} ${f.d}. So ${f.n}/${f.d} ${expected} 1/2.`;
  el('status').textContent=result.won?`${names[player]} reaches the finish and wins!`:'Check the strips, then pass the device.';if(result.won)el('turn').textContent=`${names[player]} wins!`;el('next').hidden=result.won;showStrips();render();(result.won?el('restart'):el('next')).focus();
 }
 function prepare(){phase='roll';target=null;el('turn').textContent=`${names[player]}’s turn`;el('status').textContent='Roll to choose your target square.';el('roll').hidden=false;el('next').hidden=true;el('hint').hidden=true;el('strips').hidden=true;el('dice').textContent='';el('question').replaceChildren();el('question').removeAttribute('aria-label');el('choices').replaceChildren();el('feedback').textContent='';render();}
 function start(){positions=Array(Number(el('players').value)).fill(0);player=0;prepare();}
 el('roll').addEventListener('click',roll);el('hint').addEventListener('click',showStrips);el('next').addEventListener('click',()=>{if(phase!=='review')return;player=(player+1)%positions.length;prepare();el('roll').focus();});for(const [id,event] of [['restart','click'],['players','change']])el(id).addEventListener(event,()=>{start();el('roll').focus();});start();
}
