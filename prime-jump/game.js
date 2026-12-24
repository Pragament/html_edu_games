(function(root){
'use strict';
function factors(n){const out=[];for(let d=1;d<=n;d++)if(n%d===0)out.push(d);return out;}
function classify(n){return n===1?'Neither':factors(n).length===2?'Prime':'Composite';}
const config={size:30,stars:true,label:()=> 'CLASSIFY',question:n=>{const answer=classify(n),list=factors(n);return{prompt:`Classify ${n}`,answer,choices:['Prime','Composite','Neither'],explanation:n===1?'1 has only one positive factor, so it is neither prime nor composite.':`${n} has ${list.length} positive factors: ${list.join(', ')}. ${answer==='Prime'?'Exactly two factors makes it prime.':'More than two factors makes it composite.'}`};},resolve:(n,previous,correct)=>({position:correct?n:n===30?previous:Math.max(0,n-1),stars:correct&&classify(n)==='Prime'?1:0,won:correct&&n===30,note:correct&&classify(n)==='Prime'?'Earn one prime star.':!correct&&n===30?'Return to your position before the roll.':!correct?'Move back one square, stopping at START.':''})};
if(typeof module!=='undefined')module.exports={factors,classify,config};else root.EduRace.mount(config);
})(typeof globalThis!=='undefined'?globalThis:this);
