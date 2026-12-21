'use strict';
const $=id=>document.getElementById(id),host=$('term'),lab=$('labframe'),status=$('status'),reading=$('reading');
let terminal,fit,mode,starting=false,running=false,disposeData,disposeExit;
function buttons(){ $('restart').disabled=starting||!mode; $('preview').disabled=!terminal||host.hidden; }
function closeReading(){reading.hidden=true;$('reading-text').textContent='';}
async function start(kind,force=false){
 if(starting)return;
 if(terminal&&mode===kind&&running&&!force){host.hidden=false;lab.hidden=true;fit.fit();terminal.focus();buttons();return;}
 if(running&&!window.confirm('This ends the current local shell. Save work first. Continue?'))return;
 starting=true;buttons();closeReading();
 try{
  if(terminal){await window.localTerminal.stop();running=false;disposeData?.();disposeExit?.();terminal.dispose();terminal=null;host.replaceChildren();}
  host.hidden=false;lab.hidden=true;mode=kind;
  terminal=new Terminal({fontFamily:'Menlo, Padauk, "Noto Sans Myanmar", monospace',fontSize:15,lineHeight:1.25,cursorBlink:true,scrollback:3000,allowProposedApi:kind!=='classic',theme:{background:'#10151c',foreground:'#e5ebf4',cursor:'#32d6a1'}});
  fit=new FitAddon.FitAddon();terminal.loadAddon(fit);
  if(kind==='grapheme'||kind==='myanmar'){if(!globalThis.UnicodeGraphemesAddon)throw Error('Experimental add-on unavailable');terminal.loadAddon(new UnicodeGraphemesAddon.UnicodeGraphemesAddon());}
  terminal.open(host);
  if(kind==='myanmar'){
    if(typeof terminal.registerCharacterJoiner!=='function'||!globalThis.MyanmarJoiner)throw Error('Myanmar joiner unavailable');
    terminal.registerCharacterJoiner(MyanmarJoiner.joinMyanmar);
  }
  fit.fit();terminal.onData(s=>{if(running)window.localTerminal.write(s);});terminal.onResize(({cols,rows})=>window.localTerminal.resize(cols,rows));
  disposeData=window.localTerminal.onData(s=>terminal?.write(s));disposeExit=window.localTerminal.onExit(c=>{running=false;terminal?.writeln(`\r\n[Shell exited: ${c}]`);status.textContent='Shell exited. Click Restart shell to open another.';buttons();});
  running=true;await window.localTerminal.start(terminal.cols,terminal.rows);
  if(running)status.textContent=kind==='classic'?'Classic xterm.js · baseline mode':kind==='myanmar'?'Myanmar shaping · experimental joined runs · original VT widths preserved':'Experimental xterm.js grapheme add-on · width compatibility not guaranteed';terminal.focus();
 }catch(e){running=false;status.textContent=`Unable to start terminal: ${e.message}`;disposeData?.();disposeExit?.();terminal?.dispose();terminal=null;host.replaceChildren();host.hidden=true;lab.hidden=false;}
 finally{starting=false;buttons();}
}
$('classic').onclick=()=>start('classic');$('grapheme').onclick=()=>start('grapheme');$('myanmar').onclick=()=>start('myanmar');$('restart').onclick=()=>start(mode,true);
$('lab').onclick=()=>{host.hidden=true;lab.hidden=false;closeReading();status.textContent='Unicode Lab · not connected to PTY';buttons();};
$('preview').onclick=()=>{
 if(!terminal)return;const b=terminal.buffer.active,lines=[];
 // Explicit local snapshot of the visible viewport; never modifies the VT grid.
 for(let i=0;i<terminal.rows;i++){const line=b.getLine(b.viewportY+i);if(line)lines.push(line.translateToString(true));}
 $('reading-text').textContent=terminal.getSelection()||lines.join('\n');reading.hidden=false;
};$('close-reading').onclick=()=>{closeReading();terminal?.focus();};
new ResizeObserver(()=>{if(terminal&&!host.hidden)try{fit.fit();}catch{}}).observe(host);buttons();
