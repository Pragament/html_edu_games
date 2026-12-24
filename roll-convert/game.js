(function(root){
'use strict';
const M=typeof module!=='undefined'?require('../shared/math.js'):root.EduMath;
const ROWS=[[[3,2],[4,3],[5,4],[6,5],[7,6],[11,8]],[[16,8],[5,2],[8,3],[11,4],[12,5],[14,6]],[[19,6],[29,8],[7,2],[10,3],[14,4],[17,5]],[[24,5],[29,6],[33,8],[9,2],[14,3],[16,4]],[[23,4],[29,5],[35,6],[41,8],[10,2],[17,3]],[[13,2],[19,3],[27,4],[31,5],[36,6],[53,8]]];
const FRACTIONS=ROWS.flat().map(([n,d])=>({n,d}));
function start(){return{board:Array(36).fill(null),player:0,row:null,selected:null,phase:'roll',line:[],winner:null};}
function roll(s,die){if(s.phase!=='roll')return false;s.row=die-1;s.phase=s.board.slice(s.row*6,s.row*6+6).every(v=>v!==null)?'review':'choose';return true;}
function choose(s,index){if(s.phase!=='choose'||Math.floor(index/6)!==s.row||s.board[index]!==null)return false;s.selected=index;return true;}
function parseMixed(w,n,d){
 const whole=w.trim(),numerator=n.trim(),denominator=d.trim();if(!/^\d+$/.test(whole)||!Number.isSafeInteger(Number(whole)))return null;
 if(!numerator&&!denominator)return{w:Number(whole),n:0,d:1};
 if(!/^\d+$/.test(numerator)||!/^\d+$/.test(denominator)||Number(denominator)===0)return null;
 const values={w:Number(whole),n:Number(numerator),d:Number(denominator)};
 return Object.values(values).every(Number.isSafeInteger)?values:null;
}
function submit(s,value){
 if(s.phase!=='choose'||s.selected===null)return null;
 const f=FRACTIONS[s.selected],r=f.n%f.d,g=M.gcd(r,f.d),correct=value.w===Math.floor(f.n/f.d)&&(r===0?value.n===0:value.n===r/g&&value.d===f.d/g);
 if(correct)s.board[s.selected]=s.player;s.line=M.line(s.board,s.player);s.phase=s.line.length||s.board.every(v=>v!==null)?'finished':'review';if(s.line.length)s.winner=s.player;return correct;
}
function next(s){if(s.phase!=='review')return false;s.player=1-s.player;s.phase='roll';s.row=null;s.selected=null;return true;}
const api={FRACTIONS,start,roll,choose,parseMixed,submit,next};if(typeof module!=='undefined'){module.exports=api;return;}
const el=id=>document.getElementById(id),names=['Coral','Violet'];let state;
function render(){
 el('scores').replaceChildren(...names.map((name,i)=>{const box=document.createElement('div');box.className=`score ${state.player===i?'active':''}`;box.textContent=`${i?'◆':'●'} ${name} · ${state.board.filter(v=>v===i).length} squares`;return box;}));
 const cells=[];for(let row=0;row<6;row++){const label=document.createElement('span');label.className='row-label';label.textContent=row+1;cells.push(label);for(let col=0;col<6;col++){const i=row*6+col,f=FRACTIONS[i],button=document.createElement('button');button.type='button';button.className=`square ${state.board[i]===0?'coral':state.board[i]===1?'violet':''} ${state.selected===i?'current':''} ${state.line.includes(i)?'winning':''}`;button.append(M.number(`${f.n}/${f.d}`));if(state.board[i]!==null){const mark=document.createElement('small');mark.textContent=state.board[i]?'◆ V':'● C';button.append(mark);}button.setAttribute('aria-label',`Row ${row+1}, column ${col+1}: ${f.n} over ${f.d}, ${state.board[i]===null?'open':names[state.board[i]]}`);button.disabled=state.phase!=='choose'||state.row!==row||state.board[i]!==null;button.addEventListener('click',()=>select(i));cells.push(button);}}
 el('board').replaceChildren(...cells);el('turn').textContent=state.phase==='finished'?state.winner===null?'The board is a draw':`${names[state.winner]} wins!`:`${names[state.player]}’s turn`;el('roll').hidden=state.phase!=='roll';el('next').hidden=state.phase!=='review';
}
function select(index){if(!choose(state,index))return;const f=FRACTIONS[index];el('question').replaceChildren(M.number(`${f.n}/${f.d}`),document.createTextNode(' = ?'));el('question').style.fontSize='32px';el('answer-form').hidden=false;for(const id of ['whole','numerator','denominator'])el(id).value='';el('feedback').textContent='';render();el('whole').focus();}
function prepare(){el('status').textContent='Roll a die to choose your row.';el('dice').textContent='';el('question').replaceChildren();el('answer-form').hidden=true;el('feedback').textContent='';render();}
el('roll').addEventListener('click',()=>{const die=1+Math.floor(Math.random()*6);if(!roll(state,die))return;el('dice').textContent=`Rolled ${die} → row ${die}`;el('status').textContent=state.phase==='review'?'This row is full. Your turn is skipped.':`Choose an open fraction in row ${die}.`;render();if(state.phase==='review')el('next').focus();else el('board').querySelector('button:not(:disabled)').focus();});
el('answer-form').addEventListener('submit',event=>{event.preventDefault();if(state.phase!=='choose'||state.selected===null)return;const value=parseMixed(el('whole').value,el('numerator').value,el('denominator').value);if(!value){el('feedback').textContent='Enter whole numbers only, with a positive denominator. For an exact whole number, leave both fraction fields blank.';return;}const f=FRACTIONS[state.selected],correct=submit(state,value);el('feedback').replaceChildren(document.createTextNode(`${correct?'Correct — square claimed!':'This square stays open.'} ${f.n} ÷ ${f.d} = ${Math.floor(f.n/f.d)} remainder ${f.n%f.d}. In simplest form: `),M.number(M.mixed(f.n,f.d)));el('answer-form').hidden=true;el('status').textContent=state.phase==='finished'?state.winner===null?'A full board without four — draw!':`${names[state.winner]} connects four!`:'Review the answer, then pass the device.';render();(state.phase==='finished'?el('restart'):el('next')).focus();});
el('next').addEventListener('click',()=>{if(!next(state))return;prepare();el('roll').focus();});el('restart').addEventListener('click',()=>{state=start();prepare();el('roll').focus();});state=start();prepare();
})(typeof globalThis!=='undefined'?globalThis:this);
