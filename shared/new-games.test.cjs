const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
const M=require('./math.js'),R=require('./race.js'),S=require('./super-maths.js'),P=require('../prime-jump/game.js'),C=require('../roll-convert/game.js'),H=require('../equivalent-superheroes/game.js');
assert.equal(M.mixed(14,4),'3 1/2');assert.equal(M.mixed(16,8),'2');
for(const line of [[0,1,2,3],[3,9,15,21],[2,9,16,23],[5,10,15,20]]){const b=Array(36).fill(null);line.forEach(i=>b[i]=0);assert.equal(M.line(b,0).length,4);}
const wrapped=Array(36).fill(null);[4,5,6,7].forEach(i=>wrapped[i]=0);assert.equal(M.line(wrapped,0).length,0);
assert.equal(P.classify(1),'Neither');
const primes=[2,3,5,7,11,13,17,19,23,29];for(let n=1;n<=30;n++)assert.equal(P.classify(n),n===1?'Neither':primes.includes(n)?'Prime':'Composite');
assert.equal(P.config.resolve(1,0,false).position,0);assert.equal(P.config.resolve(30,27,false).position,27);assert.equal(P.config.resolve(13,10,true).stars,1);
// Independently evaluate the trusted authored operation labels to audit each board.
function gcd(a,b){return b?gcd(b,a%b):a;}
function evaluate(n,label){
 let js=label.replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/').replaceAll('⅓','(1/3)').replaceAll('⅕','(1/5)');
 js=js.replace(/LCM\((\d+),(\d+)\)/g,(_,a,b)=>String(a*b/gcd(+a,+b))).replace(/GCD\((\d+),(\d+)\)/g,(_,a,b)=>String(gcd(+a,+b))).replace(/Avg\(([^)]+)\)/g,(_,list)=>{const values=list.split(',').map(Number);return '('+values.reduce((a,b)=>a+b,0)+'/'+values.length+')';});
 js=js.replace(/\(√(\d+)\)²/g,'($1)');
 js=js.replace(/√(\d+)/g,'sqrt($1)').replace(/∛(\d+)/g,'cbrt($1)');
 // Powers bind more tightly than a unary minus; add parentheses around bases.
 js=js.replace(/(\([^()]+\)|\d+)²/g,'pow($1,2)').replace(/(\([^()]+\)|\d+)³/g,'pow($1,3)');
 js=js.replace(/(\d|\))(?=\()/g,'$1*');
 return Function('sqrt','cbrt','pow',`return ${n}${js}`)(Math.sqrt,Math.cbrt,Math.pow);
}
for(const level of ['junior','senior']){
 const config=S.config(level),entries=level==='junior'?S.junior:S.senior;
 assert.equal(new Set(entries.map(([n])=>n)).size,entries.length);
 for(const[n,label,raw]of entries){assert(Math.abs(evaluate(n,label)-raw)<1e-10,`${level} square ${n}: ${label}`);const q=config.question(n);assert.equal(new Set(q.choices).size,4);assert(q.choices.includes(q.answer));const result=config.resolve(n,0,true);assert(result.position>=1&&result.position<=100);assert(Number.isInteger(result.position));assert.equal(config.resolve(n,0,false).position,n);}
 assert(config.question(4).auto);assert(config.resolve(100,99,true).won);
 // At least one legal roll sequence can reach 100 despite arithmetic jumps.
 const seen=new Set([0]),queue=[0];while(queue.length){const pos=queue.shift();for(let die=1;die<=6;die++){const landing=Math.min(100,pos+die),dest=config.resolve(landing,pos,true).position;if(!seen.has(dest)){seen.add(dest);queue.push(dest);}}}assert(seen.has(100));
}
assert.equal(S.config('junior').resolve(96,90,true).position,96);assert.equal(S.config('junior').resolve(97,91,true).position,100);
assert.equal(S.config('senior').question(19).answer,'Not a whole number');assert.equal(S.config('senior').resolve(30,25,true).position,30);assert.equal(S.config('senior').resolve(46,40,true).position,6);
for(const config of [S.config('junior'),S.config('senior'),P.config])for(const count of [2,3,4]){
 const s=R.start(count);for(let turn=0;turn<20;turn++){assert(R.roll(s,6,config.size));assert(!R.roll(s,1,config.size));const q=config.question(s.landing);R.apply(s,config.resolve(s.landing,s.previous,true));if(s.phase==='finished')break;assert(R.next(s));}assert(s.positions.every(n=>n>=0&&n<=config.size));
}
assert.equal(C.FRACTIONS.length,36);assert.deepEqual(C.parseMixed('2','',''),{w:2,n:0,d:1});assert.equal(C.parseMixed('2','1','0'),null);assert.equal(C.parseMixed('999999999999999999999','',''),null);
for(let index=0;index<36;index++){
 const s=C.start(),f=C.FRACTIONS[index],r=f.n%f.d,g=M.gcd(r,f.d);C.roll(s,Math.floor(index/6)+1);assert(!C.choose(s,(index+6)%36));assert(C.choose(s,index));assert(C.submit(s,{w:Math.floor(f.n/f.d),n:r/g,d:f.d/g}));assert.equal(s.board[index],0);assert.equal(C.submit(s,{w:0,n:0,d:1}),null);
}
let c=C.start();c.board.fill(1,0,6);C.roll(c,1);assert.equal(c.phase,'review');assert(C.next(c));assert.equal(c.player,1);
c=C.start();[0,1,2].forEach(i=>c.board[i]=0);C.roll(c,1);C.choose(c,3);C.submit(c,{w:1,n:1,d:5});assert.equal(c.winner,0);assert.equal(c.phase,'finished');
c=C.start();C.roll(c,1);C.choose(c,0);assert.equal(C.submit(c,{w:1,n:2,d:4}),false);assert.equal(c.board[0],null);
assert.equal(H.TRACK.length,20);assert.equal(H.TOKENS.length,15);
for(const q of H.TRACK.filter(q=>!q.special)){assert.equal(q.n*q.targetD,q.answer*q.d);assert(H.TOKENS.some(t=>t.n===q.answer&&t.d===q.targetD));}
let h=H.start();H.roll(h,4);assert.equal(h.phase,'extra');assert.equal(h.turns[0],0);H.roll(h,1);assert.equal(h.phase,'answer');H.submit(h,2);assert.equal(h.turns[0],1);
h=H.start();h.positions[0]=11;H.roll(h,1);assert.equal(h.positions[0],14);H.submit(h,4);assert.equal(h.owners[3],0);
h=H.start();h.positions[0]=7;H.roll(h,1);assert(h.skip[0]);H.next(h);h.positions[1]=0;H.roll(h,1);H.submit(h,2);H.next(h);assert.equal(h.turn,0);assert.equal(h.phase,'review');assert.equal(h.turns[0],2);assert(!h.skip[0]);
h=H.start();h.positions[0]=14;H.roll(h,1);H.submit(h,3);H.next(h);h.positions[1]=17;H.roll(h,1);H.submit(h,3);assert.equal(h.owners.filter(v=>v!==null).length,2);
for(const count of [2,3,4])for(let trial=0;trial<100;trial++){
 const s=H.start(count);let actions=0;
 while(s.phase!=='finished'&&actions<1000){if(s.phase==='roll'||s.phase==='extra')H.roll(s,1+Math.floor(Math.random()*6));else if(s.phase==='answer')H.submit(s,H.TRACK[s.positions[s.turn]].answer);else H.next(s);actions++;}
 assert.equal(s.phase,'finished');assert(s.turns.every(t=>t<=10));assert(H.winners(s).length);assert(s.owners.every(v=>v===null||(v>=0&&v<count)));
}
// Exercise the real browser scripts with a small DOM adapter, without browser dependencies.
class Element{
 constructor(){this.children=[];this.dataset={};this.style={};this.attrs={};this.listeners={};this.value='2';this.classList={add(){}};}
 set textContent(v){this.text=v;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}setAttribute(k,v){this.attrs[k]=v;}removeAttribute(k){delete this.attrs[k];}focus(){}scrollIntoView(){}
 addEventListener(type,cb){this.listeners[type]=cb;}click(){this.listeners.click();}querySelector(){return this.children.find(b=>b.listeners.click&&!b.disabled);}
}
function browser(scripts){const ids={};const context=vm.createContext({document:{getElementById:id=>ids[id]??(ids[id]=new Element()),createElement:()=>new Element(),createTextNode:text=>({textContent:text})},Math:Object.create(Math)});context.Math.random=()=>0;for(const file of scripts)vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});return ids;}
for(const folder of ['super-maths-junior','super-maths-senior','prime-jump']){
 const ids=browser(['shared/math.js','shared/race.js',...(folder.startsWith('super')?['shared/super-maths.js']:[]),`${folder}/game.js`]);assert.equal(ids.board.children.length,folder==='prime-jump'?30:100);ids.roll.click();assert(ids.roll.hidden);ids.choices.children[0].click();assert(ids.choices.children.every(b=>b.disabled));ids.next.click();assert.equal(ids.turn.textContent,'Violet’s turn');ids.restart.click();assert.equal(ids.turn.textContent,'Amber’s turn');
}
let ids=browser(['shared/math.js','roll-convert/game.js']);ids.roll.click();const open=ids.board.children.filter(b=>b.listeners.click&&!b.disabled);assert.equal(open.length,6);open[0].click();ids.whole.value='1';ids.numerator.value='1';ids.denominator.value='2';ids['answer-form'].listeners.submit({preventDefault(){}});assert(ids['answer-form'].hidden);ids.next.click();assert.equal(ids.turn.textContent,'Violet’s turn');ids.restart.click();assert(!ids.roll.hidden);
ids=browser(['shared/math.js','equivalent-superheroes/game.js']);assert.equal(ids.board.children.length,21);ids.roll.click();ids.answer.value='2';ids['answer-form'].listeners.submit({preventDefault(){}});assert(ids.feedback.textContent.includes('collected'));ids.next.click();assert.equal(ids.turn.textContent,'Violet’s turn');ids.restart.click();assert.equal(ids.turn.textContent,'Amber’s turn');
console.log('Passed: all Junior/Senior operations independently evaluated, Prime classifications, 36 conversions, row restrictions, wins/skips, 300 Superheroes matches, token claims, and all five browser-script flows.');
