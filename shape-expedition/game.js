'use strict';
const DIAGRAMS={
 cube:'<path d="M75 100 155 55 240 100 160 148Z" fill="#badadf"/><path d="M75 100V205L160 250V148Z" fill="#8bbbc9"/><path d="M160 148 240 100V205L160 250Z" fill="#d5e7e5"/><path d="M75 100 155 55 240 100V205L160 250 75 205Z M75 100 160 148 240 100 M160 148V250"/><path d="M155 55V160L75 205 M155 160 240 205" stroke-dasharray="6 6"/>',
 cuboid:'<path d="M45 120 115 65 265 100 195 155Z" fill="#badadf"/><path d="M45 120V205L195 245V155Z" fill="#8bbbc9"/><path d="M195 155 265 100V185L195 245Z" fill="#d5e7e5"/><path d="M45 120 115 65 265 100V185L195 245 45 205Z M45 120 195 155 265 100 M195 155V245"/><path d="M115 65V150L45 205 M115 150 265 185" stroke-dasharray="6 6"/>',
 cylinder:'<path d="M85 90V220C85 255 235 255 235 220V90" fill="#badadf"/><ellipse cx="160" cy="90" rx="75" ry="25" fill="#d5e7e5"/><path d="M85 90V220C85 255 235 255 235 220V90"/><path d="M85 220C85 185 235 185 235 220" stroke-dasharray="6 6"/>',
 cone:'<path d="M80 225 160 55 240 225C240 263 80 263 80 225Z" fill="#badadf"/><path d="M80 225C80 190 240 190 240 225" stroke-dasharray="6 6"/><circle cx="160" cy="55" r="3" fill="#24576a"/>',
 sphere:'<circle cx="160" cy="155" r="90" fill="#badadf"/><path d="M70 155C70 195 250 195 250 155"/><path d="M70 155C70 115 250 115 250 155" stroke-dasharray="6 6"/><ellipse cx="160" cy="155" rx="35" ry="90" stroke-dasharray="6 6"/>',
 circle:'<circle cx="160" cy="150" r="80" fill="#badadf"/>',
 square:'<rect x="80" y="70" width="160" height="160" fill="#badadf"/>',
 rectangle:'<rect x="55" y="100" width="210" height="110" fill="#badadf"/>',
 triangle:'<path d="M160 60 255 240H65Z" fill="#badadf"/>',
 'cone-top':'<circle cx="160" cy="150" r="80" fill="#badadf"/><circle cx="160" cy="150" r="4" fill="#24576a"/>',
 net:[[110,40],[60,90],[110,90],[160,90],[210,90],[110,140]].map(([x,y])=>`<rect x="${x}" y="${y}" width="50" height="50" fill="#badadf"/>`).join(''),
 'net-block':[[85,65],[135,65],[185,65],[85,115],[135,115],[185,115]].map(([x,y])=>`<rect x="${x}" y="${y}" width="50" height="50" fill="#badadf"/>`).join(''),
 'net-line':Array.from({length:6},(_,i)=>`<rect x="${25+i*45}" y="115" width="45" height="45" fill="#badadf"/>`).join(''),
 'net-five':[[135,50],[85,100],[135,100],[185,100],[135,150]].map(([x,y])=>`<rect x="${x}" y="${y}" width="50" height="50" fill="#badadf"/>`).join('')
};
const QUESTIONS=[
 ['Faces','cube','How many flat faces does a cube have?','6',['4','8','12'],'A cube has six square faces.'],
 ['Edges','cube','How many edges does a cube have?','12',['6','8','16'],'Four edges on top, four on the bottom, and four joining them make 12.'],
 ['Vertices','cuboid','How many vertices does a cuboid have?','8',['6','12','4'],'A cuboid has eight corners, called vertices.'],
 ['Everyday shapes','sphere','Which solid best models a round football?','Sphere',['Cone','Cylinder','Cuboid'],'A sphere is round in every direction, like the overall shape of a football.'],
 ['Everyday shapes','cylinder','Which solid best models a tin can?','Cylinder',['Sphere','Cube','Cone'],'A cylinder has two parallel circular flat faces and one curved surface.'],
 ['Top view','cylinder','What is the top view of this upright cylinder?','Circle',['Square','Rectangle','Triangle'],'Looking straight down at the circular top gives a circle.','views'],
 ['Faces','cube','What shape is every face of a cube?','Square',['Rectangle with unequal sides','Triangle','Circle'],'All six faces of a cube are equal squares.'],
 ['Surfaces','cylinder','How many circular flat faces does a cylinder have?','2',['0','1','3'],'The top and bottom are circles. Its curved surface is not a flat face.'],
 ['Vertices','cone','Which solid has one circular base and one vertex?','Cone',['Cylinder','Sphere','Cuboid'],'The pointed tip is the cone’s single vertex.'],
 ['Nets','cube','How many squares make a cube net?','6',['4','5','8'],'One square is needed for each of the cube’s six faces.'],
 ['Front view','cylinder','What is the front view of this upright cylinder?','Rectangle',['Circle','Triangle','Square'],'A straight-on front view has the cylinder’s height and diameter. This cylinder’s height differs from its diameter.','views'],
 ['Everyday shapes','cuboid','Which everyday object is best modelled by a cuboid?','Shoebox',['Ball','Ice-cream cone','Tin can'],'A shoebox has six rectangular faces and eight vertices.'],
 ['Vertices','sphere','Which pair of solids both have zero vertices?','Sphere and cylinder',['Sphere and cone','Cube and cylinder','Cone and cuboid'],'Neither a sphere nor a cylinder has corners. A cone has one vertex.'],
 ['Dimensions','cuboid','Which measurements describe three dimensions?','Length, width, height',['Length and width only','Area and perimeter','Radius only'],'A 3D object has extent in three directions: length, width, and height.'],
 ['2D and 3D','cube','Which statement correctly compares 2D and 3D shapes?','2D is flat; 3D has volume',['2D has volume; 3D is flat','Both have only two dimensions','Only 2D shapes have width'],'A 2D shape has two dimensions; a 3D solid occupies space.'],
 ['Nets','cube','Which arrangement can fold into a cube?','Cross net',['2 × 3 block','Six in a line','Five-square cross'],'The cross net folds into six distinct faces. The block overlaps, the straight line cannot close into a cube, and five squares are not enough.','nets'],
 ['Top view','cone','What is the top view of this upright cone?','Circle with centre dot',['Triangle','Rectangle','Square'],'The base projects to a circle; the tip projects to its centre.','cone-view'],
 ['Nets','cylinder','Which shapes make a closed cylinder’s net?','2 circles and 1 rectangle',['1 circle and 1 triangle','6 squares','3 circles'],'The rectangle wraps around the curved surface, and the circles close both ends.'],
 ['Side view','cube','What is a straight-on side view of a cube?','Square',['Circle','Triangle','Rectangle with unequal sides'],'Looking straight at a cube’s side shows one square face.','views'],
 ['Everyday shapes','sphere','Which pair correctly matches objects to solids?','Ball → sphere; die → cube',['Ball → cone; die → sphere','Can → cube; box → sphere','Die → cylinder; ball → cuboid'],'A round ball models a sphere, and an ordinary six-sided die models a cube.']
].map(([topic,diagram,prompt,answer,distractors,explanation,visual])=>({topic,diagram,prompt,answer,distractors,explanation,visual}));
const OPTION_DIAGRAMS={'Circle':'circle','Square':'square','Rectangle':'rectangle','Rectangle with unequal sides':'rectangle','Triangle':'triangle','Circle with centre dot':'cone-top','Cross net':'net','2 × 3 block':'net-block','Six in a line':'net-line','Five-square cross':'net-five'};
function shuffle(items){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function svgMarkup(key){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" aria-hidden="true" focusable="false"><g stroke="#24576a" stroke-width="2.5" fill="none" stroke-linejoin="round">${DIAGRAMS[key]}</g></svg>`;}
if(typeof module!=='undefined')module.exports={QUESTIONS,DIAGRAMS,OPTION_DIAGRAMS};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);let index,records,answered;
 function show(){
  answered=false;const q=QUESTIONS[index];
  el('progress-text').textContent=`Challenge ${index+1} of 20`;el('progress').value=index;
  el('score').textContent=`${records.filter(r=>r.correct).length} correct`;
  el('topic').textContent=q.topic;el('question').textContent=q.prompt;
  el('scene').innerHTML=svgMarkup(q.diagram);el('scene').setAttribute('role','img');
  el('scene').setAttribute('aria-label',`Diagram of a ${q.diagram}${['cone','cylinder'].includes(q.diagram)?' standing upright':''}`);
  el('scene-note').textContent=['cone','cylinder'].includes(q.diagram)?'Shown standing upright. Dashed lines show hidden parts.':'Dashed lines show hidden edges or parts. Drawings are not to scale.';
  el('feedback').textContent='';el('next').hidden=true;
  el('choices').replaceChildren(...shuffle([q.answer,...q.distractors]).map(value=>{
   const button=document.createElement('button');button.type='button';button.dataset.value=value;
   if(q.visual&&OPTION_DIAGRAMS[value])button.innerHTML=svgMarkup(OPTION_DIAGRAMS[value]);
   const label=document.createElement('span');label.textContent=value;button.append(label);
   button.addEventListener('click',()=>answer(value));return button;
  }));
 }
 function answer(value){
  if(answered)return;answered=true;const q=QUESTIONS[index],correct=value===q.answer;records.push({value,correct});
  for(const button of el('choices').children){button.disabled=true;if(button.dataset.value===q.answer)button.classList.add('correct');else if(button.dataset.value===value)button.classList.add('incorrect');}
  el('feedback').textContent=`${correct?'Correct!':`The answer is ${q.answer}.`} ${q.explanation}`;
  el('score').textContent=`${records.filter(r=>r.correct).length} correct`;el('progress').value=index+1;
  el('next').hidden=false;el('next').textContent=index===19?'See field notes →':'Next challenge →';el('next').focus();
 }
 function finish(){
  el('results').hidden=false;const score=records.filter(r=>r.correct).length;
  el('summary').textContent=`You answered ${score} of 20 correctly. Review your discoveries below.`;
  el('review').replaceChildren(...QUESTIONS.map((q,i)=>{const item=document.createElement('li');item.textContent=`${records[i].correct?'✓':'↻'} ${q.prompt}`;const note=document.createElement('span');note.textContent=`Your answer: ${records[i].value}. ${q.explanation}`;item.append(note);return item;}));
  el('next').hidden=true;el('progress-text').textContent='20 challenges complete';el('result-title').focus();el('results').scrollIntoView({behavior:'instant',block:'start'});
 }
 function start(){index=0;records=[];el('results').hidden=true;el('review').replaceChildren();show();}
 el('next').addEventListener('click',()=>{if(!answered)return;if(index===19){finish();return;}index++;show();el('question').focus();});
 for(const id of ['restart','again'])el(id).addEventListener('click',()=>{start();el('question').focus();});start();
}
