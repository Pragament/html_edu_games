const assert=require('node:assert/strict');
const {QUESTIONS,DIAGRAMS,OPTION_DIAGRAMS}=require('./game.js');
assert.equal(QUESTIONS.length,20);
for(const q of QUESTIONS){assert(DIAGRAMS[q.diagram]);assert.equal(new Set([q.answer,...q.distractors]).size,4);assert(q.explanation);if(q.visual)for(const choice of [q.answer,...q.distractors])assert(DIAGRAMS[OPTION_DIAGRAMS[choice]]);}
assert.equal(QUESTIONS[12].answer,'Sphere and cylinder');
assert.equal((DIAGRAMS.net.match(/<rect/g)||[]).length,6);
assert.equal((DIAGRAMS['net-five'].match(/<rect/g)||[]).length,5);
class Element{
 constructor(){this.children=[];this.dataset={};this.classList={add(){}};this.listeners={};}
 set textContent(text){this.text=text;this.children=[];}get textContent(){return this.text||'';}
 replaceChildren(...items){this.children=items;}append(...items){this.children.push(...items);}
 setAttribute(){}focus(){}scrollIntoView(){}
 addEventListener(type,callback){this.listeners[type]=callback;}click(){this.listeners.click();}
}
const ids=Object.fromEntries(['progress-text','progress','score','topic','question','scene','scene-note','feedback','next','choices','results','summary','review','result-title','restart','again'].map(id=>[id,new Element()]));
global.document={getElementById:id=>ids[id],createElement:()=>new Element()};
delete require.cache[require.resolve('./game.js')];require('./game.js');
assert.equal(ids.question.textContent,QUESTIONS[0].prompt);
ids.next.click();assert.equal(ids.question.textContent,QUESTIONS[0].prompt);
for(let i=0;i<20;i++){
 const q=QUESTIONS[i],value=i%2===0?q.answer:q.distractors[0];
 ids.choices.children.find(b=>b.dataset.value===value).click();
 assert(ids.choices.children.every(b=>b.disabled));
 ids.choices.children[0].click(); // Repeat clicks cannot add a second record.
 assert.equal(ids.progress.value,i+1);
 ids.next.click();
}
assert.equal(ids.score.textContent,'10 correct');
assert.equal(ids.review.children.length,20);assert.equal(ids.results.hidden,false);
assert(ids.summary.textContent.includes('10 of 20'));assert(ids.next.hidden);
ids.again.click();assert(ids.results.hidden);assert.equal(ids.progress.value,0);assert.equal(ids.score.textContent,'0 correct');assert.equal(ids.review.children.length,0);
ids.choices.children[0].click();ids.restart.click();assert.equal(ids.progress.value,0);assert(ids.choices.children.every(b=>!b.disabled));
console.log('Passed: 20-question data, diagram references, net counts, complete mixed-score round, answer guard, review, restart.');
