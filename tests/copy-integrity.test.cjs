const test=require('node:test'),assert=require('node:assert/strict');
const {compare,BEGIN,END}=require('../scripts/copy-integrity.cjs');
const wrap=(lines)=>[BEGIN,...lines,END].join('\n');
test('exact fixture passes',()=>assert.deepEqual(compare(wrap(['ကြောင်မ','မြန်မာ']),['ကြောင်မ','မြန်မာ']),{status:'PASS',expectedLines:2,copiedLines:2,mismatchedLines:[]}));
test('copied command or incomplete selection is invalid, not corruption',()=>assert.equal(compare('npm run verify-copy',['မ']).status,'INVALID_SELECTION'));
test('changed Unicode is detected without printing clipboard text',()=>assert.deepEqual(compare(wrap(['က','မာ']),['က','မ']),{status:'FAIL',expectedLines:2,copiedLines:2,mismatchedLines:[2]}));
test('CRLF allowed but interior whitespace retained',()=>{assert.equal(compare(wrap(['မ']).replaceAll('\n','\r\n'),['မ']).status,'PASS');assert.equal(compare(wrap(['မ ']),['မ']).status,'FAIL');});
test('missing, repeated or reversed markers rejected',()=>{assert.equal(compare(BEGIN+'\nမ',['မ']).status,'INVALID_SELECTION');assert.equal(compare(BEGIN+'\n'+wrap(['မ']),['မ']).status,'INVALID_SELECTION');assert.equal(compare(END+'\nမ\n'+BEGIN,['မ']).status,'INVALID_SELECTION');});
