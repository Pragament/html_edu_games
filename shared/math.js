(function(root){
'use strict';
const M={};
M.gcd=(a,b)=>b?M.gcd(b,a%b):a;
M.shuffle=items=>{const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;};
M.mixed=(n,d)=>{const w=Math.floor(n/d),r=n%d,g=M.gcd(r,d);return r?`${w} ${r/g}/${d/g}`:String(w);};
M.number=value=>{
 const node=document.createElement('span');node.className='number-notation';const text=String(value);
 if(!/^(?:\d+(?: \d+\/\d+|\/\d+)?|\?\/\d+)$/.test(text)){node.textContent=text;return node;}
 const [whole,n,d]=text.includes(' ')?text.split(/[ /]/):text.includes('/')?['',...text.split('/')]:[text];
 node.setAttribute('role','img');node.setAttribute('aria-label',d?`${whole?whole+' and ':''}${n} over ${d}`:whole);
 if(whole){const part=document.createElement('span');part.textContent=whole;part.setAttribute('aria-hidden','true');node.append(part);}
 if(d){const f=document.createElement('span');f.className='fraction';f.setAttribute('aria-hidden','true');for(const v of[n,d]){const part=document.createElement('span');part.textContent=v;f.append(part);}node.append(f);}return node;
};
M.line=(board,player,width=6,length=4)=>{
 for(let y=0;y<width;y++)for(let x=0;x<width;x++)for(const[dy,dx]of[[0,1],[1,0],[1,1],[1,-1]]){const cells=Array.from({length},(_,k)=>[y+dy*k,x+dx*k]);if(cells.every(([r,c])=>r>=0&&r<width&&c>=0&&c<width&&board[r*width+c]===player))return cells.map(([r,c])=>r*width+c);}return[];
};
if(typeof module!=='undefined')module.exports=M;else root.EduMath=M;
})(typeof globalThis!=='undefined'?globalThis:this);
