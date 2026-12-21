const test=require('node:test'),assert=require('node:assert/strict');
const {joinMyanmar}=require('../src/myanmar-joiner.js');
const joined=s=>joinMyanmar(s).map(([a,b])=>s.slice(a,b));
test('Myanmar words joined without splitting marks',()=>assert.deepEqual(joined('ကြောင်မ ကြော် ပြဿနာ မင်္ဂလာပါ'),['ကြောင်မ','ကြော်','ပြဿနာ','မင်္ဂလာပါ']));
test('ASCII, spaces, punctuation and digits remain outside joins',()=>assert.deepEqual(joined('A မြန်မာ၊ B ၁၂ ကြော်။'),['မြန်မာ','ကြော်']));
test('UTF-16 offsets work after astral characters',()=>assert.deepEqual(joinMyanmar('🎵မြန်မာ'),[[2,2+'မြန်မာ'.length]]));
test('single Myanmar letter and English text do not need joins',()=>assert.deepEqual(joinMyanmar('A မ က foo'),[]));
test('internal join controls preserved; trailing controls excluded',()=>assert.deepEqual(joined('က\u200dကြ\u200c A'),['က\u200dကြ']));
test('ranges are ordered, disjoint and inside the original string',()=>{for(const {text} of require('./fixtures/myanmar.json')){let end=0;for(const [a,b] of joinMyanmar(text)){assert.ok(a>=end&&b>a&&b<=text.length);end=b;}}});
