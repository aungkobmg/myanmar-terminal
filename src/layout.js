(function(root){
'use strict';
// Measurement and cell allocation for the isolated lab, NOT a wcwidth contract.
function allocate(blocks,measure,cell){
  if(!Number.isFinite(cell)||cell<=0)throw new Error('Invalid cell width');
  let col=0;
  return blocks.map(text=>{
    const m=measure(text), width=typeof m==='number'?m:m?.advance;
    const left=typeof m==='number'?0:(m?.left??0), right=typeof m==='number'?width:(m?.right??width);
    if(![width,left,right].every(Number.isFinite)||width<0)throw new Error('Invalid measured width');
    // Ink can extend outside the logical advance. Include both overhangs.
    const inkLeft=Math.min(0,-left),inkRight=Math.max(width,right);
    const extent=inkRight-inkLeft;
    const cells=Math.max(1,Math.ceil(extent/cell-1e-9));
    if(!Number.isSafeInteger(cells)||!Number.isSafeInteger(col+cells))throw new Error('Cell range overflow');
    const item={text,width,extent,inkLeft,inkRight,cells,start:col,end:col+cells,slack:cells*cell-extent};
    col+=cells;return item;
  });
}
function splitManual(text){return text.split('|').filter(s=>s.length>0);}
function splitGraphemes(text){return Array.from(new Intl.Segmenter('my',{granularity:'grapheme'}).segment(text),x=>x.segment);}
function splitRun(text){return text?[text]:[];}
// Bounded cache; caller must use a separate cache per font/size/context.
function memoMeasure(measure,limit=512){
  if(!Number.isInteger(limit)||limit<1)throw new Error('Invalid cache size');
  const cache=new Map();
  return s=>{if(cache.has(s)){const m=cache.get(s);cache.delete(s);cache.set(s,m);return m;}
    const m=measure(s);cache.set(s,m);if(cache.size>limit)cache.delete(cache.keys().next().value);return m;};
}
function blockAt(items,column){
  if(!Number.isInteger(column)||column<0)return null;
  let lo=0,hi=items.length;
  while(lo<hi){const mid=(lo+hi)>>>1;if(items[mid].end<=column)lo=mid+1;else hi=mid;}
  const item=items[lo];return item&&column>=item.start?item:null;
}
const api={allocate,splitManual,splitGraphemes,splitRun,memoMeasure,blockAt};
if(typeof module==='object'&&module.exports)module.exports=api;else root.MyanmarLayout=api;
})(typeof globalThis!=='undefined'?globalThis:this);
