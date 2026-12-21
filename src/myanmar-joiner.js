(function(root){
'use strict';
// xterm character joiners expect UTF-16 offsets within a same-style string.
// Keep the existing terminal's width contract; never mutate PTY data.
const script=/\p{Script_Extensions=Myanmar}/u, letterOrMark=/[\p{L}\p{M}]/u;
const my=c=>script.test(c)&&letterOrMark.test(c);
const control=c=>c==='\u200c'||c==='\u200d';
function joinMyanmar(text){
  const out=[];let start=-1,end=0,count=0,offset=0;
  function flush(){if(count>1)out.push([start,end]);start=-1;count=0;}
  for(const c of text){
    const next=offset+c.length;
    if(my(c)){
      if(start<0)start=offset;
      end=next;count++;
    }else if(control(c)&&start>=0){
      // Include a join control only when followed by another Myanmar character.
      // end intentionally remains at the last Myanmar character.
    }else flush();
    offset=next;
  }
  flush();return out;
}
const api={joinMyanmar};
if(typeof module==='object'&&module.exports)module.exports=api;else root.MyanmarJoiner=api;
})(typeof globalThis!=='undefined'?globalThis:this);
