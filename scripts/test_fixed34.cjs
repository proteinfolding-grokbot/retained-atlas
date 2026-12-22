// Independent mask enumeration of every possible one-label toggle.
const assert=require('node:assert/strict')
const {states,partners,profile,mirror}=require('../docs/assets/fixed34.js')
const masks=x=>x.map(s=>[...s].reduce((m,c)=>m | (1<<'abc'.indexOf(c)),0))
const legal=x=>x[0]===7&&[0,0,2,2].every((p,i)=>x[i+1]>0&&(x[p]&x[i+1])===x[i+1])
const swap=m=>(m&1)|((m&2)<<1)|((m&4)>>1)
const reflect=x=>[0,1,2,4,3].map(i=>swap(x[i]))
const q=x=>[(x[1]&x[2])?1:2,(x[3]&x[4])?1:2]
const statesAsMasks=Object.fromEntries(Object.entries(states).map(([k,v])=>[k,masks(v)]))
function neighbors(x,bound=3){
  const result=[]
  for(let i=1;i<5;i++)for(const bit of [1,2,4]){
    const y=x.slice()
    y[i]^=bit
    if(legal(y)&&q(y)[0]+q(y)[1]>=bound)result.push(y)
  }
  return result
}
const key=x=>x.join(',')
const fixed=x=>key(reflect(x))===key(x)
const {start,center,paired,finish}=statesAsMasks
assert.deepEqual(start,[7,1,6,2,4])
assert.deepEqual(partners,{center:'center','side-b':'side-c','side-c':'side-b','lower-b':'lower-c','lower-c':'lower-b'})
for(const [name,x] of Object.entries(statesAsMasks)){
  assert(legal(x))
  assert.deepEqual(profile(states[name]),q(x))
  assert.deepEqual(masks(mirror(states[name])),reflect(x))
  assert.deepEqual(reflect(x),statesAsMasks[partners[name]||name])
}
const first=neighbors(start)
assert.equal(first.length,5)
assert.deepEqual(first.map(key).sort(),Object.keys(partners).map(k=>key(statesAsMasks[k])).sort())
assert.deepEqual(first.filter(fixed),[center])
assert.deepEqual(neighbors(center).filter(fixed),[start])
assert.deepEqual(neighbors(center,2).filter(fixed),[start])
// For each chosen opening, search with no return through the initial state.
// The remaining choices are unrestricted, apart from legality and loss.
const targets=[]
for(const a of [1,2,4])for(const b of [1,2,4]){
  if(a===b)continue
  const c=7^a^b
  const target=[7,a,b|c,b,c]
  if(key(target)!==key(start))targets.push(key(target))
}
assert.equal(new Set(targets).size,5)
for(const opening of first){
  const queue=[opening], reached=new Set([key(opening)])
  for(const x of queue)for(const y of neighbors(x)){
    if(key(y)===key(start)||reached.has(key(y)))continue
    reached.add(key(y))
    queue.push(y)
  }
  assert(targets.every(t=>reached.has(t)))
}
assert.deepEqual(paired,[7,1,6,6,6])
assert.deepEqual(finish,[7,1,6,4,2])
assert.deepEqual([start,paired,finish].map(q),[[2,2],[2,1],[2,2]])
for(const i of [3,4])assert.equal(paired[i]^start[i],finish[i])
console.log('Batch 34 passed. All 25 opening and destination pairs work without a return to the start. Five opening edits form one singleton and two pairs. The only fixed second edit reverses the first. Paired control checked separately.')
