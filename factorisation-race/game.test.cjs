const assert=require('node:assert/strict');
const {QUESTIONS,resolveMove,landingSquare}=require('./game.js');
assert.equal(QUESTIONS.length,24);
QUESTIONS.forEach(q=>assert.equal(new Set([q.answer,...q.distractors]).size,4));
assert.equal(QUESTIONS[12].answer,'3m(2m + 3)');
// Compare the authored polynomial answers and distractors at enough points
// to distinguish these degree-two expressions. Only local authored data is evaluated.
function evaluate(expression,t){
 const js=expression.replaceAll('−','-').replace(/([a-z]|\([^()]+\))²/g,'($1)**2').replace(/([0-9a-z)])(?=[a-z(])/g,'$1*');
 return Function('x','y','a','m','p',`return ${js}`)(t,t+2,t-1,t+3,t-2);
}
assert.equal(QUESTIONS[0].answer,'1, 2, 3, 4, 6, 12');
for(const q of QUESTIONS.slice(1)){
 const expression=q.prompt.split(': ')[1];
 for(const t of [-4,-1,0,2,5])assert(evaluate(q.answer,t)===evaluate(expression,t),q.prompt);
 for(const wrong of q.distractors)assert([-4,-1,0,2,5].some(t=>evaluate(wrong,t)!==evaluate(expression,t)),`Ambiguous option: ${wrong}`);
}
assert.equal(QUESTIONS[22].answer,'3(a − 2)(a + 2)');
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
