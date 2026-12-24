'use strict';
const TARGETS=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,6],[5,6],[3,8],[5,8],[7,8]].map(([n,d])=>({n,d}));
function equivalent(a,b){return a.n*b.d===b.n*a.d;}
function shuffle(items){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function makeRound(target){
 const matches=[2,3,4].map(k=>({n:target.n*k,d:target.d*k}));
 const decoys=[2,3,4].flatMap(k=>[-1,1].map(offset=>({n:target.n*k+offset,d:target.d*k})));
 return {target,cards:shuffle([...matches,...decoys])};
}
function scoreSelection(round,selected){return selected.filter(i=>equivalent(round.target,round.cards[i])).length;}
if(typeof module!=='undefined')module.exports={TARGETS,equivalent,makeRound,scoreSelection};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);let rounds,index,selected,reviewing,records;
 function notation({n,d}){
  const fraction=document.createElement('span');fraction.className='fraction';fraction.setAttribute('role','img');fraction.setAttribute('aria-label',`${n} over ${d}`);
  for(const value of [n,d]){const part=document.createElement('span');part.textContent=value;part.setAttribute('aria-hidden','true');fraction.append(part);}return fraction;
 }
 function renderWall(){
  const target=rounds[index].target;el('wall').replaceChildren(...[1,2,3,4].map(k=>{
   const row=document.createElement('div');row.className='wall-row';const label=document.createElement('p');label.className='wall-label';label.textContent=k===1?`${target.n}/${target.d} · target`:reviewing?`${target.n*k}/${target.d*k} · multiply both by ${k}`:`${target.d*k} equal parts · reveal after checking`;
   const strip=document.createElement('div');strip.className='strip';strip.setAttribute('aria-hidden','true');
   for(let part=0;part<target.d*k;part++){const segment=document.createElement('span');if((reviewing||k===1)&&part<target.n*k)segment.className='filled';strip.append(segment);}
   const guide=document.createElement('i');guide.className='guide';guide.style.left=`${100*target.n/target.d}%`;strip.append(guide);row.append(label,strip);return row;
  }));
 }
 function renderCards(){
  const round=rounds[index];el('cards').replaceChildren(...round.cards.map((f,i)=>{
   const button=document.createElement('button');button.type='button';button.className=`card ${selected.has(i)?'selected':''}`;button.setAttribute('aria-pressed',String(selected.has(i)));button.setAttribute('aria-label',`${f.n} over ${f.d}`);button.append(notation(f));
   if(reviewing){const match=equivalent(f,round.target);const label=document.createElement('small');label.textContent=match?selected.has(i)?'✓ Matched':'↗ Missed match':selected.has(i)?'× Different amount':'Different amount';button.classList.add(match?selected.has(i)?'correct':'missed':selected.has(i)?'incorrect':'decoy');button.append(label);}
   button.disabled=reviewing;button.addEventListener('click',()=>toggle(i));return button;
  }));
  el('selection').textContent=`${selected.size} of 3 selected`;el('check').disabled=reviewing||selected.size!==3;
 }
 function toggle(i){
  if(reviewing)return;
  if(selected.has(i))selected.delete(i);else if(selected.size<3)selected.add(i);else{el('selection').textContent='Three cards are selected. Deselect one to swap it.';return;}
  renderCards();el('cards').children[i].focus();
 }
 function show(){
  selected=new Set();reviewing=false;el('round').textContent=`Round ${index+1} of 6`;el('progress').value=index;el('target').replaceChildren(notation(rounds[index].target));const label=document.createElement('strong');label.textContent='TARGET AMOUNT';el('target').append(label);el('feedback').textContent='';el('next').hidden=true;el('check').hidden=false;renderCards();renderWall();
 }
 function check(){
  if(reviewing||selected.size!==3)return;reviewing=true;const round=rounds[index],points=scoreSelection(round,[...selected]);records.push({points,selected:[...selected].map(i=>round.cards[i])});
  const total=records.reduce((sum,r)=>sum+r.points,0);el('score').textContent=`${total} / 18 matches`;el('progress').value=index+1;
  const matches=round.cards.filter(f=>equivalent(f,round.target)).sort((a,b)=>a.d-b.d);
  el('feedback').textContent=`${points} of your 3 choices match. ${round.target.n}/${round.target.d} = ${matches.map(f=>`${f.n}/${f.d}`).join(' = ')}. Multiply the numerator and denominator by the same number. All four shaded strips end at the dashed line.`;
  el('check').hidden=true;el('next').hidden=false;el('next').textContent=index===5?'See splash report →':'Next splash →';renderCards();renderWall();el('next').focus();
 }
 function finish(){
  el('results').hidden=false;const total=records.reduce((sum,r)=>sum+r.points,0);el('summary').textContent=`You found ${total} of 18 matches across six rounds. Every completed wall shows equal amounts with different-sized parts.`;
  el('review').replaceChildren(...rounds.map((round,i)=>{const item=document.createElement('li');item.textContent=`Target ${round.target.n}/${round.target.d}: ${records[i].points}/3 matches`;const note=document.createElement('span');note.textContent=`You selected ${records[i].selected.map(f=>`${f.n}/${f.d}`).join(', ')}. Equivalent cards: ${round.cards.filter(f=>equivalent(f,round.target)).map(f=>`${f.n}/${f.d}`).join(', ')}.`;item.append(note);return item;}));
  el('round').textContent='Six splashes complete';el('next').hidden=true;el('result-title').focus();el('results').scrollIntoView({behavior:'instant',block:'start'});
 }
 function start(){rounds=shuffle(TARGETS).slice(0,6).map(makeRound);index=0;records=[];el('results').hidden=true;el('review').replaceChildren();el('score').textContent='0 / 18 matches';show();}
 el('check').addEventListener('click',check);el('next').addEventListener('click',()=>{if(!reviewing)return;if(index===5){finish();return;}index++;show();el('question').focus();});for(const id of ['restart','again'])el(id).addEventListener('click',()=>{start();el('question').focus();});start();
}
