'use strict'
const assert = require('node:assert/strict')
const {cases,shares,read} = require('../docs/assets/readings37.js')
cases.forEach((c,i)=>{
  const result=shares(c), expected=[[1,0],[.5,.5],[2/3,1/3],null][i]
  if(!expected){assert.equal(result,null);return}
  expected.forEach((w,j)=>assert(Math.abs(w-result[j])<1e-14))
  // Each vertex-basis potential must produce the quotient forcing.
  for(let j=0;j<3;j++){
    const source=[0,0,0],x=[0,0,0]
    x[j]=1
    for(const [a,b,w] of c.edges){
      source[a]+=w*(x[a]-x[b])
      source[b]+=w*(x[b]-x[a])
    }
    const coarse=x[0]-result[0]*x[1]-result[1]*x[2]
    assert(Math.abs(source[0]-[1,2,3][i]*coarse)<1e-14)
  }
})
for(let j=-80;j<=80;j++){
  const u=j/100,{M,T}=read(u),reverse=read(-u)
  assert(Math.abs(M+reverse.M)<1e-13)
  assert(Math.abs(T[1]+109/125)<1e-13)
  for(const i of [0,1,2]){
    const r=(4+(i-1)*u)/3
    const q=1+2*(1-3*r*r)/Math.pow(1+r*r,1.5)
    assert(q>=-1&&q<=-.48&&Math.abs(T[i]-q)<1e-13)
    assert(Math.abs(T[i]-reverse.T[2-i])<1e-13)
  }
  assert.equal(Math.sign(T[0]-T[1]),Math.sign(j))
  assert.equal(Math.sign(T[1]-T[2]),Math.sign(j))
}
assert(Math.abs(read(.5).M-89/166)<1e-14)
console.log('Batch 37 passed four graph controls and all 161 source settings.')
