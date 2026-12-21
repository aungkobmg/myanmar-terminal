'use strict';
const {execFileSync}=require('node:child_process');
const expected=require('../tests/fixtures/myanmar.json').map(x=>x.text);
const BEGIN='MMT_CORPUS_BEGIN',END='MMT_CORPUS_END';
function compare(text,reference=expected){
  const lines=text.replace(/\r\n/g,'\n').split('\n');
  const starts=lines.reduce((a,s,i)=>s===BEGIN?[...a,i]:a,[]);
  const ends=lines.reduce((a,s,i)=>s===END?[...a,i]:a,[]);
  if(starts.length!==1||ends.length!==1||ends[0]<=starts[0]){
    return {status:'INVALID_SELECTION',beginMarkers:starts.length,endMarkers:ends.length};
  }
  const actual=lines.slice(starts[0]+1,ends[0]);
  const mismatch=[];
  for(let i=0;i<Math.max(actual.length,reference.length);i++)
    if(actual[i]!==reference[i])mismatch.push(i+1);
  return {status:mismatch.length?'FAIL':'PASS',expectedLines:reference.length,copiedLines:actual.length,mismatchedLines:mismatch};
}
module.exports={compare,BEGIN,END};
if(require.main===module){
  if(process.argv[2]==='print') console.log([BEGIN,...expected,END].join('\n'));
  else if(process.argv[2]==='verify'){
    if(process.platform!=='darwin'){console.error('Verification requires macOS pbpaste.');process.exitCode=2;}
    else try{
      const clip=execFileSync('pbpaste',{encoding:'utf8',maxBuffer:256*1024,timeout:5000,stdio:['ignore','pipe','ignore']});
      const result=compare(clip);
      console.log(JSON.stringify(result,null,2));
      process.exitCode=result.status==='PASS'?0:result.status==='FAIL'?1:2;
    }catch{console.error('Clipboard read failed; no contents printed.');process.exitCode=2;}
  }else{console.error('Use npm run copy-fixture or npm run verify-copy.');process.exitCode=2;}
}
