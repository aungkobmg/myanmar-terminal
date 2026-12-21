(function(root){
'use strict';
const myanmar=/\p{Script_Extensions=Myanmar}/u;
const letters=/[\p{L}\p{M}]/u;
const norm=s=>s.replace(/\u00a0/g,' ');
function hasMyanmar(s){return Array.from(s).some(c=>myanmar.test(c)&&letters.test(c));}
// Map complete DOM spans to consecutive logical cells. Never infer widths
// from the number of Unicode characters, CSS letter-spacing or pixels.
function matchSpans(texts,cells){
 let index=0,col=0;const slots=[];
 for(const raw of texts){
  const target=norm(raw);
  if(!target.length)return null;
  let text='',width=0;
  while(index<cells.length&&text.length<target.length){
   const cell=cells[index++];
   if(cell.width===0)continue;
   if(!Number.isInteger(cell.width)||cell.width<1||!cell.text)return null;
   text+=norm(cell.text);width+=cell.width;
   if(!target.startsWith(text))return null;
  }
  if(text!==target||!width)return null;
  slots.push({start:col,width,myanmar:hasMyanmar(raw)});col+=width;
 }
 // The renderer may trim only unpainted trailing spaces. Reject missing content.
 for(;index<cells.length;index++){
  const c=cells[index];if(c.width!==0&&norm(c.text).trim()!=='')return null;
 }
 return slots;
}
const api={hasMyanmar,matchSpans};
if(typeof module==='object'&&module.exports)module.exports=api;else root.MyanmarSlots=api;
})(typeof globalThis!=='undefined'?globalThis:this);
