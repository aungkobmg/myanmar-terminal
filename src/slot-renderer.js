(function(root){
'use strict';
// Experimental adapter for xterm.js 6 DOM renderer. No buffer/PTY mutation.
// Child-list observation handles row replacement by cursor, redraw, selection,
// link hover and scrolling. Attribute changes by this adapter do not retrigger it.
function attachSlotRenderer(terminal,host,onReport){
 let frame=0,disposed=false,observer;
 function schedule(){if(disposed||frame)return;frame=requestAnimationFrame(render);}
 function render(){
  frame=0;if(disposed||host.hidden)return;
  const container=host.querySelector('.xterm-rows');
  if(!container){onReport('DOM renderer not available');return;}
  const buffer=terminal.buffer.active;
  let adjusted=0,overflow=0,skipped=0;
  for(let y=0;y<Math.min(terminal.rows,container.children.length);y++){
   const row=container.children[y],spans=Array.from(row.children);
   // Undo our previous overrides before matching the current rendered row.
   for(const span of spans){if(span.dataset.mmSlot==='1'){
    span.style.width=span.dataset.mmOldWidth;
    span.style.letterSpacing=span.dataset.mmOldSpacing;
    span.style.overflow=span.dataset.mmOldOverflow;
    span.style.boxSizing=span.dataset.mmOldBox;
    delete span.dataset.mmSlot;
   }}
   if(!spans.some(s=>root.MyanmarSlots.hasMyanmar(s.textContent||'')))continue;
   if(spans.some(s=>s.tagName!=='SPAN'||s.children.length)){skipped++;continue;}
   const line=buffer.getLine(buffer.viewportY+y),rowWidth=parseFloat(row.style.width);
   if(!line||!Number.isFinite(rowWidth)||rowWidth<=0||!terminal.cols){skipped++;continue;}
   const cells=[];
   for(let x=0;x<terminal.cols;x++){
    const c=line.getCell(x);if(!c)break;
    cells.push({width:c.getWidth(),text:c.isInvisible()?' ':(c.getChars()||' ')});
   }
   const slots=root.MyanmarSlots.matchSpans(spans.map(s=>s.textContent||''),cells);
   if(!slots){skipped++;continue;}
   const cellWidth=rowWidth/terminal.cols;
   if(slots.reduce((n,s)=>n+s.width,0)>terminal.cols){skipped++;continue;}
   for(let i=0;i<spans.length;i++){
    const s=spans[i],slot=slots[i];
    s.dataset.mmOldWidth=s.style.width;s.dataset.mmOldSpacing=s.style.letterSpacing;
    s.dataset.mmOldOverflow=s.style.overflow;s.dataset.mmOldBox=s.style.boxSizing;s.dataset.mmSlot='1';
    s.style.boxSizing='border-box';s.style.width=(slot.width*cellWidth)+'px';
    if(slot.myanmar){
     // Normal shaping within the existing logical cells. Never squeeze the font.
     // Clip overflow rather than overlap the next cell; report it explicitly.
     s.style.letterSpacing='0px';s.style.overflow='hidden';adjusted++;
    }
   }
   for(let i=0;i<spans.length;i++)if(slots[i].myanmar&&spans[i].scrollWidth>spans[i].clientWidth+1)overflow++;
  }
  onReport(adjusted+' Myanmar spans · '+overflow+' too wide · '+skipped+' rows skipped');
 }
 observer=new MutationObserver(schedule);observer.observe(host,{childList:true,subtree:true});
 const events=[terminal.onRender(schedule),terminal.onScroll(schedule),terminal.onResize(schedule)];
 schedule();
 return {dispose(){disposed=true;observer.disconnect();for(const e of events)e.dispose();if(frame)cancelAnimationFrame(frame);}};
}
root.attachMyanmarSlotRenderer=attachSlotRenderer;
})(globalThis);
