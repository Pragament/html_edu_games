'use strict';
const FRACTIONS = [{n:1,d:2},{n:1,d:3},{n:2,d:3},{n:1,d:4},{n:3,d:4},{n:1,d:5},{n:2,d:5},{n:3,d:5},{n:4,d:5},{n:1,d:6},{n:5,d:6},{n:1,d:8},{n:3,d:8},{n:5,d:8},{n:7,d:8}];
function shuffle(items) {
  const result = [...items];
  for (let i=result.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]]; }
  return result;
}
function isWhole(a,b) { return a.n*b.d+b.n*a.d===a.d*b.d; }
function createGame() {
  const hand=shuffle(FRACTIONS).slice(0,7);
  const complements=hand.map(({n,d})=>({n:d-n,d}));
  return {hand, table:shuffle([...complements,...shuffle(FRACTIONS).slice(0,9)])};
}
function sumExplanation(a,b) {
  const total=a.n*b.d+b.n*a.d, denominator=a.d*b.d;
  return `${a.n}/${a.d} + ${b.n}/${b.d} = ${total}/${denominator}${total===denominator?' = 1':total<denominator?' < 1':' > 1'}`;
}
if(typeof module!=='undefined') module.exports={FRACTIONS,isWhole,createGame,sumExplanation};
if(typeof document!=='undefined') {
  const el=id=>document.getElementById(id);
  let game, matchedHand, matchedTable, revealed, resolved, attempts;
  function fraction({n,d}) {
    const node=document.createElement('span'); node.className='fraction';
    node.setAttribute('aria-label',`${n} over ${d}`);
    for(const value of [n,d]) { const part=document.createElement('span'); part.textContent=value; part.setAttribute('aria-hidden','true'); node.append(part); }
    return node;
  }
  function render() {
    el('score').textContent=`${matchedHand.size} / 7 pairs`;
    el('attempts').textContent=`${attempts} attempt${attempts===1?'':'s'}`;
    el('table').replaceChildren(...game.table.map((value,i)=>{
      const card=document.createElement('button'); card.type='button';
      card.className=`card ${matchedTable.has(i)?'matched':revealed===i?'revealed':''}`;
      card.disabled=matchedTable.has(i)||revealed!==null;
      const position=document.createElement('span'); position.className='position'; position.textContent=i+1;
      if(matchedTable.has(i)) { card.textContent='✓ Matched'; card.setAttribute('aria-label',`Table card ${i+1}, matched`); }
      else if(revealed===i) {
        card.append(position,fraction(value));
        const strip=document.createElement('span'); strip.className='strip'; strip.setAttribute('aria-hidden','true');
        for(let k=0;k<value.d;k++) { const segment=document.createElement('span'); if(k<value.n)segment.className='filled'; strip.append(segment); }
        card.append(strip); card.setAttribute('aria-label',`Table card ${i+1}: ${value.n} over ${value.d}`);
      } else { const back=document.createElement('span');back.className='back';back.textContent='✦';card.append(position,back);card.setAttribute('aria-label',`Reveal table card ${i+1}, row ${Math.floor(i/4)+1}, column ${i%4+1}`); }
      card.addEventListener('click',()=>reveal(i)); return card;
    }));
    el('hand').replaceChildren(...game.hand.map((value,i)=>{
      const button=document.createElement('button');button.type='button';
      button.disabled=matchedHand.has(i)||revealed===null||resolved;
      if(matchedHand.has(i)){button.textContent='✓';button.className='matched';button.setAttribute('aria-label',`Hand card ${i+1}, matched`);}
      else {button.append(fraction(value));button.setAttribute('aria-label',`Match ${value.n} over ${value.d}`);}
      button.addEventListener('click',()=>choose(i));return button;
    }));
  }
  function reveal(i) {
    if(revealed!==null||matchedTable.has(i))return;
    revealed=i;resolved=false;
    el('status').textContent=`Card ${i+1} revealed. Which hand card makes one whole?`;
    el('feedback').textContent='';el('next').textContent='Hide card · no match';el('next').hidden=false;
    render();el('hand').querySelector('button:not(:disabled)').focus();
  }
  function choose(i) {
    if(revealed===null||resolved||matchedHand.has(i))return;
    attempts++;resolved=true;
    const a=game.hand[i], b=game.table[revealed], match=isWhole(a,b);
    if(match){matchedHand.add(i);matchedTable.add(revealed);}
    el('feedback').textContent=match?'A whole pair! Both cards cleared.':'These fractions do not make one whole. Remember this table card.';
    const equation=document.createElement('span');equation.className='equation';
    equation.setAttribute('aria-label',sumExplanation(a,b));
    equation.append(fraction(a),document.createTextNode(' + '),fraction(b),document.createTextNode(match?' = 1':a.n*b.d+b.n*a.d<a.d*b.d?' < 1':' > 1'));
    el('feedback').append(equation);
    const finished=matchedHand.size===7;
    el('status').textContent=finished?`Safari complete! Seven whole pairs in ${attempts} attempts.`:'Review the pair, then continue exploring.';
    el('next').textContent='Continue exploring →';el('next').hidden=finished;
    render();
    if(!match)el('hand').children[i].classList.add('selected');
    (finished?el('restart'):el('next')).focus();
  }
  function next() {
    if(revealed===null)return;
    if(!resolved)attempts++;
    const previous=revealed;revealed=null;resolved=false;
    el('feedback').textContent='';el('next').hidden=true;el('status').textContent='Reveal one table card.';
    render();
    const target=el('table').children[previous];
    (target.disabled?el('table').querySelector('button:not(:disabled)'):target).focus();
  }
  function start() {
    game=createGame();matchedHand=new Set();matchedTable=new Set();revealed=null;resolved=false;attempts=0;
    el('feedback').textContent='';el('next').hidden=true;el('status').textContent='Reveal one table card.';render();
  }
  el('restart').addEventListener('click',start);el('next').addEventListener('click',next);start();
}
