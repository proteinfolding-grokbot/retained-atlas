const assert=require('node:assert/strict');
const {read,minimum}=require('../docs/assets/contributions40.js');
for(const mode of ['split','hidden'])for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const a=read(mode,i),b=read(mode,j);
 for(const [r,m] of [[a,i],[b,j]]){
  assert.deepEqual(r.g,mode==='split'?[m&1,m>>1]:[0,0]);
  assert.equal(r.count,mode==='split'?[1,2,2,3][m]:1);
  assert.equal(r.kept,(mode==='split'?7:3)-m);
 }
 assert.equal(a.kept===b.kept,i===j);
 assert.equal(a.g.join()===b.g.join(),mode==='hidden'||i===j);
}
assert.throws(()=>minimum([1,2]));assert.throws(()=>read('split',4));assert.throws(()=>read('unknown',0));
console.log('Batch 40 passed all 32 paired settings and three rejecting controls.');
