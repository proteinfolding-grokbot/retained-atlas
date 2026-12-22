// Check both complete edit sequences independently of the browser's cover enumeration.
const assert = require('node:assert/strict')
const routes = require('../docs/assets/location33.js')
const mask = s => [...s].reduce((bits,ch)=>bits | (1 << 'abcd'.indexOf(ch)),0)
const weight = n => n ? 1 + weight(n & (n-1)) : 0
function q(children) {
  let best=5
  for (let n=1;n<16;n++) if(children.every(x=>x&n)) best=Math.min(best,weight(n))
  return best
}
for(const [key,edits,focus,peak] of [['moving',8,2,1],['fixed',22,10,3]]) {
  const path=routes[key]
  assert.equal(path.length,edits+1)
  assert.equal(path[0].slots.join(' '),'a b c d abcd a b c d')
  assert.equal(path[edits].slots.join(' '),'b a c d abcd b a c d')
  assert.equal(path.findIndex(f=>f.index===0),focus)
  assert.equal(path[focus].loss,peak)
  assert.equal(Math.max(...path.map(f=>f.loss)),peak)
  for (const [i,f] of path.entries()) {
    assert.equal(f.slots.length,9)
    const bits=f.slots.map(mask)
    assert(f.slots.every((s,j)=>/^[abcd]+$/.test(s) && weight(bits[j])===s.length))
    assert(bits.slice(5).every(x=>(x & bits[4])===x))
    if(i) {
      const diff=bits.map((x,j)=>weight(x^mask(path[i-1].slots[j])))
      assert.equal(diff.reduce((a,b)=>a+b),1)
      assert.equal(diff[f.index],1)
    }
    assert.equal(q(bits.slice(0,5)),f.r)
    assert.equal(q(bits.slice(5)),f.v)
    assert.equal(8-f.r-f.v,f.loss)
    if(key==='fixed') assert.equal(f.r,4)
  }
}
assert.deepEqual(routes.moving.map(f=>''+f.r+f.v),['44','34','34','34','44','43','43','43','44'])
assert.equal(routes.fixed[10].slots[4],'a')
console.log('Batch 33 swap replay passed. All 30 single-label edits, 32 profiles and both peaks checked.')
