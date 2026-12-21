(function(root){
'use strict';
// Experimental adapter for xterm.js 6 DOM renderer. No buffer/PTY mutation.
// Child-list observation handles row replacement by cursor, redraw, selection,
// link hover and scrolling. Attribute changes by this adapter do not retrigger it.
function attachSlotRenderer(terminal,host,onReport,options={}){
 let frame=0,disposed=false,observer;
 function schedule(){if(disposed||frame)return;frame=requestAnimationFrame(render);}
 function render(){
  frame=0;if(disposed||host.hidden)return;
  const container=host.querySelector('.xterm-rows');
  if(!container){onReport('DOM renderer not available');return;}
  const buffer=terminal.buffer.active;
  let adjusted=0,overflow=0,skipped=0,flowed=0,flowFallback=0;
  const flow=options.flow===true;
  const selected=terminal.hasSelection();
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
   let visualWidths=slots.map(s=>s.width);
   const eligible=flow&&root.MyanmarFlow.canFlow({
    normal:buffer.type==='normal',
    cursorRow:buffer.viewportY+y>=buffer.baseY+buffer.cursorY,
    wrapped:line.isWrapped,
    nextWrapped:!!buffer.getLine(buffer.viewportY+y+1)?.isWrapped,
    selected
   });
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
   if(eligible){
    // Measure the browser-shaped text at its intrinsic width. Range measures
    // advance; scrollWidth may also include visible overflow. No text copied
    // to persistent storage. A pixel guard avoids rounding-induced clipping.
    const extents=spans.map((s,i)=>{
     if(!slots[i].myanmar)return 0;
     s.style.width='max-content';
     const range=document.createRange();range.selectNodeContents(s);
     return Math.max(range.getBoundingClientRect().width,s.scrollWidth)+1;
    });
    const plan=root.MyanmarFlow.planFlow(slots,extents,cellWidth,terminal.cols);
    if(plan){
     visualWidths=plan.widths;
     if(plan.changed)flowed++;
    }else flowFallback++;
    for(let i=0;i<spans.length;i++)spans[i].style.width=(visualWidths[i]*cellWidth)+'px';
   }
   for(let i=0;i<spans.length;i++)if(slots[i].myanmar&&spans[i].scrollWidth>spans[i].clientWidth+1)overflow++;
  }
  onReport(adjusted+' Myanmar spans · '+overflow+' too wide · '+skipped+' rows skipped'+(flow?' · '+flowed+' flow rows · '+flowFallback+' capacity fallback':''));
 }
 observer=new MutationObserver(schedule);observer.observe(host,{childList:true,subtree:true});
 const events=[terminal.onRender(schedule),terminal.onScroll(schedule),terminal.onResize(schedule),terminal.onSelectionChange(schedule)];
 schedule();
 return {dispose(){disposed=true;observer.disconnect();for(const e of events)e.dispose();if(frame)cancelAnimationFrame(frame);}};
}
root.attachMyanmarSlotRenderer=attachSlotRenderer;
})(globalThis);
