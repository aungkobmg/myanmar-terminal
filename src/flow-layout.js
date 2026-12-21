(function(root){
'use strict';
// Output-only reallocation of existing visual spans. No terminal cell edits.
// Natural ink extent is rounded up to whole visual cells; fixed spans retain
// their original width. Return null when the line would no longer fit.
function planFlow(slots,extents,cellWidth,cols){
 if(!Array.isArray(slots)||!Array.isArray(extents)||slots.length!==extents.length||
    !Number.isFinite(cellWidth)||cellWidth<=0||!Number.isSafeInteger(cols)||cols<1)return null;
 let used=0,changed=0;const widths=[];
 for(let i=0;i<slots.length;i++){
  const s=slots[i];if(!s||!Number.isSafeInteger(s.width)||s.width<1)return null;
  let w=s.width;
  if(s.myanmar){
   const e=extents[i];if(!Number.isFinite(e)||e<0)return null;
   w=Math.max(1,Math.ceil(e/cellWidth-1e-9));
  }
  if(!Number.isSafeInteger(w)||w>cols-used)return null;
  widths.push(w);used+=w;if(w!==s.width)changed++;
 }
 return {widths,used,changed};
}
function canFlow({normal,cursorRow,wrapped,nextWrapped,selected}){
 return normal===true&&!cursorRow&&!wrapped&&!nextWrapped&&!selected;
}
const api={planFlow,canFlow};
if(typeof module==='object'&&module.exports)module.exports=api;else root.MyanmarFlow=api;
})(typeof globalThis!=='undefined'?globalThis:this);
