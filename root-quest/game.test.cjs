const assert=require('node:assert/strict');
const {QUESTIONS,resolveMove,landingSquare}=require('./game.js');
assert.equal(QUESTIONS.length,24);
QUESTIONS.forEach(q=>assert.equal(new Set([q.answer,...q.distractors]).size,4));
assert.equal(QUESTIONS[12].answer,'Both');
const numericAnswers=[5,12,3,5,14,.9,6,20,7,7/8,8,45,null,10,.2,4/5,3,48,12,361,1728,.1,2,16];
QUESTIONS.forEach((q,i)=>{if(numericAnswers[i]===null)return;const parts=q.answer.split('/').map(Number);assert.equal(parts.length===2?parts[0]/parts[1]:parts[0],numericAnswers[i]);});
assert.deepEqual(resolveMove(0,1,false),{position:0,points:0,won:false});
assert.deepEqual(resolveMove(4,7,true),{position:7,points:5,won:false});
assert.deepEqual(resolveMove(4,8,true),{position:8,points:2,won:false});
assert.deepEqual(resolveMove(20,24,false),{position:20,points:0,won:false});
assert.deepEqual(resolveMove(20,24,true),{position:24,points:2,won:true});
assert.equal(landingSquare(23,6),24);
class Element{
 constructor(){this.children=[];this.classList={add(){}};this.listeners={};}
 set textContent(text){this.text=text;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}setAttribute(){}focus(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['scores','board','dice','status','roll','question','choices','feedback','turn','next','restart'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
delete require.cache[require.resolve('./game.js')];require('./game.js');
const originalRandom=Math.random;Math.random=()=>0; // Every roll is one.
try{
 assert.equal(ids.board.children.length,24);
 ids.roll.click();assert.equal(ids.question.textContent,QUESTIONS[0].prompt);
 ids.choices.children.find(b=>b.textContent!==QUESTIONS[0].answer).click();
 assert(ids.feedback.textContent.includes('START'));
 const before=ids.scores.children[0].children[1].textContent;
 ids.choices.children[0].click();assert.equal(ids.scores.children[0].children[1].textContent,before);
 ids.next.click();assert.equal(ids.turn.textContent,'Violet’s turn');
 let turns=0;
 while(!ids.turn.textContent.includes('wins!')&&turns<50){
   ids.roll.click();const q=QUESTIONS.find(q=>q.prompt===ids.question.textContent);assert(q);
   ids.choices.children.find(b=>b.textContent===q.answer).click();assert(ids.choices.children.every(b=>b.disabled));
   if(!ids.next.hidden)ids.next.click();turns++;
 }
 assert.equal(ids.turn.textContent,'Violet wins!');assert(ids.next.hidden);assert(ids.roll.hidden);
 ids.restart.click();assert.equal(ids.turn.textContent,'Amber’s turn');assert(!ids.roll.hidden);assert.equal(ids.choices.children.length,0);
}finally{Math.random=originalRandom;}
console.log('Passed: question data, scoring, start/finish boundaries, turn flow, duplicate-answer guard, full race, restart.');
