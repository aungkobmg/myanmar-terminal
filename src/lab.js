'use strict';
const $=id=>document.getElementById(id),ctx=document.createElement('canvas').getContext('2d');
const fields=['source','mode','font','size','cell'];
let revision=0;
async function render(){
 const ticket=++revision,size=Number($('size').value),cell=Number($('cell').value),font=$('font').value;
 const fontFamily=font==='sans-serif'?'sans-serif':`"${font}", sans-serif`,style=`${size}px ${fontFamily}`;
 const raw=$('source').value,text=raw.replaceAll('|','');
 $('sizeval').textContent=`${size} px`;$('cellval').textContent=`${cell} px`;
 try{await document.fonts.load(style,text||'မြန်မာ');}catch{}if(ticket!==revision)return;
 ctx.font=style;ctx.textAlign='left';
 const measure=MyanmarLayout.memoMeasure(s=>{const m=ctx.measureText(s);return {advance:m.width,left:m.actualBoundingBoxLeft??0,right:m.actualBoundingBoxRight??m.width};});
 const mode=$('mode').value, blocks=mode==='manual'?MyanmarLayout.splitManual(raw):mode==='run'?MyanmarLayout.splitRun(text):MyanmarLayout.splitGraphemes(text);
 const items=MyanmarLayout.allocate(blocks,measure,cell);
 $('reference').style.font=style;$('reference').textContent=text;
 $('fontstatus').textContent='Requested font: '+font+'. Browser fallback may apply; exact active glyph font is not verified.';
 for(const [id,fixed] of [['fixed',true],['multi',false]]){
  const parent=$(id);parent.replaceChildren();for(const item of items){
   const el=document.createElement('div');el.className='block';const n=fixed?1:item.cells;
   el.style.width=`${cell*n}px`;el.style.setProperty('--cell',`${cell}px`);
   const g=document.createElement('span');g.className='glyph';g.style.font=style;g.textContent=item.text;
   // Position the full advance box so ink overhang remains within allocated area.
   const scale=fixed&&item.extent>cell?cell/item.extent:1;
   g.style.position='absolute';g.style.left=`${(cell*n-item.extent*scale)/2-item.inkLeft*scale}px`;
   g.style.transformOrigin='left center';g.style.transform=`scaleX(${scale})`;
   const small=document.createElement('small');small.textContent=`${n}`;
   el.append(g,small);parent.append(el);
  }
 }
 const rows=$('rows');rows.replaceChildren();for(const item of items){
  const tr=document.createElement('tr');for(const value of [item.text,item.width.toFixed(2),item.extent.toFixed(2),item.cells,`${item.start}–${item.end-1}`,item.slack.toFixed(2)]){const td=document.createElement('td');td.textContent=value;tr.append(td);}tr.firstChild.style.font=style;rows.append(tr);
 }
 $('summary').textContent=`${items.length} blocks · ${items.reduce((a,b)=>a+b.cells,0)} cells · ${measure(text).advance.toFixed(2)} px full-run advance`;
}
fields.forEach(id=>$(id).addEventListener('input',render));document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>{$('source').value=b.dataset.sample;render();});render();
