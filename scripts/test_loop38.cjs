const {evaluate}=require('../docs/assets/loop38.js')
const assert=require('node:assert/strict')
const eq=(a,b)=>assert.ok(Math.abs(a-b)<1e-13)
for(const mode of ['none','shared','fixed'])for(let i=-100;i<=100;i++){
  const w=i*Math.LN2/100
  const {pair,trace}=evaluate(mode,i/100)
  const flipped=evaluate(mode,-i/100)
  for(let s=0;s<2;s++){
    const sign=1-2*s, m=mode==='none'?0:3
    eq(pair[s],(m*Math.cosh(w)+sign*5*Math.sinh(w))/128)
    const c=Math.cos(Math.atan((m+5*sign*Math.tanh(w))/8))
    eq(trace[s],mode==='fixed'?c:1+2*c)
    eq(pair[s],flipped.pair[1-s])
    eq(trace[s],flipped.trace[1-s])
    assert.ok(pair[s]>=-.05&&pair[s]<=.075)
    assert.ok(mode==='fixed'?trace[s]>=.75&&trace[s]<=1:trace[s]>=2.5&&trace[s]<=3)
  }
  assert.equal(pair[0]===pair[1],i===0)
  assert.equal(trace[0]===trace[1],i===0||mode==='none')
  if(i!==0&&mode!=='none')assert.ok((trace[1]-trace[0])*i>0)
}
eq(evaluate('shared',1).trace[0],13/5)
eq(evaluate('shared',1).trace[1],3)
eq(evaluate('fixed',1).trace[0],4/5)
eq(evaluate('fixed',1).trace[1],1)
console.log('Batch 38 passed three input choices across all 201 coefficient settings.')
const {det38}=require('../docs/assets/loop38.js')
assert.ok(Math.abs(det38(.4)-1.370179e-4)<1e-10)
assert.ok(Math.abs(det38(.8)+7.210837794e-6)<1e-13)
assert.ok(det38(.75821740030)>0 && det38(.75821740032)<0)
for(let j=4001;j<=8000;j++)assert.ok(det38(j/10000)<det38((j-1)/10000))
console.log('Candidate 46 passed the endpoint, bracket and 4000 consecutive-step tests.')
