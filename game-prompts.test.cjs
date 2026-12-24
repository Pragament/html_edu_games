const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
const games=JSON.parse(fs.readFileSync('games.json','utf8'));
const api=require('./game-prompts.js');
assert.deepEqual(Object.keys(api.entries).sort(),games.map(g=>g.id).sort());
const prompts=new Set();
for(const game of games){
 const entry=api.entries[game.id],prompt=api.buildPrompt(game.id);
 assert(prompt.includes(game.title));assert(prompt.includes(entry.rules));assert(prompt.includes(entry.example));assert(prompt.includes(entry.checks));
 assert.equal(entry.aspects.length,4);assert(entry.aspects.every(a=>a.name&&a.explanation.length>50));assert(!prompt.includes('undefined'));prompts.add(prompt);
 const page=fs.readFileSync(game.url,'utf8');
 assert.equal((page.match(/src="\.\.\/game-prompts.js"/g)||[]).length,1);
 assert(page.includes(`data-game="${game.id}"`));assert(page.includes('href="../game-prompts.css"'));
}
assert.equal(prompts.size,games.length);
assert.throws(()=>api.buildPrompt('missing'));
class Element{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.dataset={};this.style={};this.listeners={};this.open=false;this.disabled=false;}
 set textContent(value){this.text=value;this.children=[];}get textContent(){return this.text||'';}
 append(...items){for(const item of items){if(item.tagName==='#FRAGMENT'){this.append(...item.children);continue;}item.parent=this;this.children.push(item);}}
 replaceChildren(...items){this.children=[];this.append(...items);}
 setAttribute(key,value){this.attrs[key]=value;}removeAttribute(key){delete this.attrs[key];}
 addEventListener(type,listener){this.listeners[type]=listener;}
 focus(){this.focused=true;}select(){this.selected=true;}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(child=>child!==this);}
 async click(){return this.listeners.click?.();}
}
function environment({clipboard=true,reject=false,fallback=true,id=null}={}){
 const copied=[],body=new Element('body'),main=new Element('main'),ids={games:new Element('div'),status:new Element('p')};body.append(main);
 const doc={body,currentScript:id?{dataset:{game:id}}:null,createElement:tag=>new Element(tag),createDocumentFragment:()=>new Element('#fragment'),querySelector:selector=>selector==='main'?main:null,getElementById:id=>ids[id],execCommand:command=>{assert.equal(command,'copy');const field=body.children.find(e=>e.tagName==='TEXTAREA');assert(field.selected);if(fallback)copied.push(field.value);return fallback;}};
 const context=vm.createContext({document:doc,navigator:clipboard?{clipboard:{writeText:async text=>{if(reject)throw new Error('Clipboard unavailable');copied.push(text);}}}:{},setTimeout:()=>1,clearTimeout(){},console,fetch:async()=>({ok:true,json:async()=>games})});
 vm.runInContext(fs.readFileSync('game-prompts.js','utf8'),context);return{context,copied,body,main,ids};
}
(async()=>{
 const env=environment();
 for(const game of games){
  const panel=env.context.GamePrompts.createPanel(game.id),[details,button,status]=panel.children;
  assert.equal(details.tagName,'DETAILS');assert.equal(details.open,false);assert.equal(button.tagName,'BUTTON');assert.equal(button.textContent,'Copy prompt');
  assert(!details.children.includes(button));assert.equal(details.children[0].tagName,'SUMMARY');
  const before=env.copied.length;await button.click();assert.equal(env.copied.length,before+1);assert.equal(env.copied.at(-1),api.buildPrompt(game.id));assert.equal(details.open,false);assert.equal(button.textContent,'Copied!');assert.equal(status.textContent,'Prompt copied.');assert(!button.disabled);
  details.open=true;await button.click();assert.equal(details.open,true);
 }
 for(const options of [{clipboard:false},{reject:true}]){
  const e=environment(options),panel=e.context.GamePrompts.createPanel('fraction-four');await panel.children[1].click();assert.equal(e.copied[0],api.buildPrompt('fraction-four'));assert.equal(panel.children[0].open,false);assert(!e.body.children.some(n=>n.tagName==='TEXTAREA'));assert(panel.children[1].focused);
 }
 const failure=environment({reject:true,fallback:false}),panel=failure.context.GamePrompts.createPanel('prime-jump');await panel.children[1].click();assert.equal(failure.copied.length,0);assert(panel.children[2].textContent.includes('unavailable'));assert.equal(panel.children[1].textContent,'Copy prompt');assert.equal(panel.children[0].open,false);assert(!panel.children[1].disabled);
 const page=environment({id:'safari-whole'});assert.equal(page.main.children.length,1);assert.equal(page.main.children[0].dataset.game,'safari-whole');assert.equal(page.main.children[0].children[0].open,false);
 const home=environment(),html=fs.readFileSync('index.html','utf8');const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1].replace('    loadGames();','    globalThis.ready = loadGames();');vm.runInContext(script,home.context);await home.context.ready;
 assert.equal(home.ids.games.children.length,games.length);assert(home.ids.status.hidden);
 for(const [i,card]of home.ids.games.children.entries()){
  assert.equal(card.tagName,'ARTICLE');assert.equal(card.children[0].tagName,'A');assert.equal(card.children[0].href,games[i].url);assert.equal(card.children[1].dataset.game,games[i].id);
  const [details,copy]=card.children[1].children;assert.equal(details.open,false);await copy.click();assert.equal(home.copied.at(-1),api.buildPrompt(games[i].id));assert.equal(details.open,false);
 }
 assert(fs.readFileSync('sw.js','utf8').includes('./game-prompts.js'));assert(fs.readFileSync('sw.js','utf8').includes('./game-prompts.css'));
 console.log('Passed: all 21 unique prompts and explanations, closed panels, exact copying without expansion, clipboard fallback/failure, page mounting, separate play links, catalog rendering, and offline assets.');
})().catch(error=>{console.error(error);process.exitCode=1;});
