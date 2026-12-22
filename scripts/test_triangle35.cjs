const assert = require('node:assert/strict')
const {routes,delta,loss,matches,labels} = require('../docs/assets/triangle35.js')
const names = x=>x.map(labels)
const reference = ['a','b','b','c','a','c']
for (const [kind,route] of Object.entries(routes)){
  const [length,maxChange,maxLoss] = {ordered:[12,1,1],together:[1,12,0],relaxed:[2,6,3]}[kind]
  assert.equal(route.length,length+1)
  assert.deepEqual(names(route[0]),reference)
  assert.deepEqual(names(route.at(-1)),reference.map((_,i)=>reference[i^1]))
  const changes=[]
  for(const [j,row] of route.entries()){
    const actual=names(row)
    const allowed=['ab','bc','ac']
    assert.equal(row.length,6)
    for (let i=0;i<6;i++){
      assert(actual[i].length>0&&[...actual[i]].every(c=>allowed[i>>1].includes(c)))
    }
    const forks=[0,2,4].map(i=>[...actual[i]].some(c=>actual[i+1].includes(c)))
    assert.equal(loss(row),forks.filter(Boolean).length)
    if(kind!=='ordered')assert(forks.every(overlap=>overlap===forks[0]))
    assert.equal(matches(row),actual.filter((s,i)=>s===reference[i]).length)
    if(j>0){
      const before=names(route[j-1])
      let total=0
      for(let i=0;i<6;i++)for(const c of 'abc')total+=Number(before[i].includes(c)!==actual[i].includes(c))
      assert.equal(delta(route[j-1],row),total)
      changes.push(total)
    }
  }
  assert.equal(Math.max(...changes),maxChange)
  assert.equal(Math.max(...route.map(loss)),maxLoss)
  assert.equal(changes.reduce((a,b)=>a+b),12)
  assert.equal(matches(route.at(-1)),0)
}
console.log('Batch 35 triangle replay passed for all three routes, label assignments, deviations and aligned histories.')

// Enumerate every admitted triangle state before imposing symmetry. Use
// label indices 0,1,2. The branch indexed by i omitted i at the start.
const branches=[]
for(let m=1;m<8;m++)for(let x=1;x<8;x++)for(let y=1;y<8;y++){
  if(((x|y)&m)===(x|y))branches.push([m,x,y])
}
assert.equal(branches.length,79)
const count=x=>[1,2,4].filter(b=>x&b).length
const hit=[]
for(let i=0;i<8;i++)hit[i]=[1,2,4,3,5,6,7].filter(b=>b&i)
function fixed(t,p){
  const image=x=>p.reduce((m,j,i)=>m|(((x>>i)&1)<<j),0)
  for(let i=0;i<3;i++){
    const [a,b]=[0,1,2].filter(j=>j!==i), [m,x,y]=t[i]
    const [s,u,v]=t[p[i]]
    if(image(m)!==s||image(x)!==(p[a]<p[b]?u:v)||image(y)!==(p[a]<p[b]?v:u))return false
  }
  return true
}
const exact=[],relaxed=[]
let admitted=0,exactCount=0,oneCount=0
for(const a of branches)for(const b of branches)for(const c of branches){
  admitted++
  const top=hit[a[0]].find(mask=>(mask&b[0])&&(mask&c[0]))
  const t=[a,b,c]
  const deviation=Math.abs(count(top)-2)+t.filter(([,x,y])=>x&y).length
  if(deviation>1)continue
  if(deviation===0)exactCount++
  else oneCount++
  if(!fixed(t,[1,0,2])||!fixed(t,[0,2,1]))continue
  ;(deviation?relaxed:exact).push(t.flat())
}
assert.deepEqual([admitted,exactCount,oneCount,exact.length,relaxed.length],[493039,48,6900,2,2])
const distance=(u,v)=>u.reduce((total,x,i)=>total+count(x^v[i]),0)
assert.equal(distance(...exact),12)
assert.equal(distance(...relaxed),12)
for(const s of exact)assert.deepEqual(relaxed.map(t=>distance(s,t)).sort((a,b)=>a-b),[3,15])
console.log('Triangle cross-check passed across 493039 states. Two exact and two additional invariant states at unit deviation.')
