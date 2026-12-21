'use strict';
// No shell spawning, no files written, no network, no terminal queries.
// Run in a disposable terminal tab. Alternate screen is restored on normal exit or Ctrl-C.
const corpus=require('../tests/fixtures/myanmar.json');
const out=process.stdout,esc='\x1b[';
if(!out.isTTY||!process.stdin.isTTY){console.error('Run this fixture in an interactive local terminal.');process.exitCode=1;return;}
let restored=false;const restore=()=>{if(!restored){restored=true;out.write(esc+'0m'+esc+'?25h'+esc+'?1049l');}};
const stop=()=>{restore();process.exit(0);};process.on('SIGINT',stop);process.on('SIGTERM',stop);process.on('exit',restore);
out.write(esc+'?1049h'+esc+'2J'+esc+'H');
out.write('MyanmarTerminal | TUI fixture (press Enter to exit)\r\n');
out.write('Columns: 1234567890123456789012345678901234567890\r\n');
for(let i=0;i<corpus.length;i++)out.write(esc+'36m'+String(i+1).padStart(2)+' '+esc+'0m'+corpus[i].text+' | END\r\n');
out.write('\r\n'+esc+'33m'+'Cursor redraw: '+esc+'0m'+'ကြောင်မ');
out.write('\r'+esc+'2K'+'Cursor redraw: မြန်မာ | END\r\n');
out.write('Mixed styles: '+esc+'1m'+'ပြဿနာ'+esc+'0m'+' | '+esc+'32m'+'ကြော်'+esc+'0m'+' | END\r\n');
out.write('Inspect wrapping, markers, style boundaries, cursor and redraw.\r\n');
process.stdin.resume();process.stdin.once('data',stop);
