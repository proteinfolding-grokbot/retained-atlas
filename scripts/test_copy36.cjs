'use strict'
const assert=require('node:assert/strict')
const {paths,orders,floors}=require('../docs/assets/copy36.js')
assert.deepEqual(orders[0].slice().sort(),orders[1].slice().sort())
assert.deepEqual(paths[0][7].rows,paths[1][7].rows)
assert.deepEqual(paths[0][7].rows,['b','d','ac','abcd','abcd'])
function covers(rows,mask){
  return rows.every(r=>Array.from(r).some(x=>mask & (1<<'abcd'.indexOf(x))))
}
for (const [i,path] of paths.entries()){
  assert.deepEqual(path.map(x=>x.cover.length),i?[3,2,2,2,3,3,3,3]:[3,3,3,3,3,3,3,3])
  path.forEach(({rows,cover,event},j)=>{
    const options=Array.from({length:16},(_,x)=>x).filter(x=>covers(rows,x))
    const minimum=Math.min(...options.map(x=>x.toString(2).replaceAll('0','').length))
    assert.equal(cover.length,minimum)
    assert(rows.every(r=>Array.from(cover).some(x=>r.includes(x))))
    const changes=[]
    rows.forEach((r,k)=>{
      assert.equal(new Set(r).size,r.length)
      assert(r.length>=floors[k])
      if(j)for (const x of 'abcd'){
        if(path[j-1].rows[k].includes(x)!==r.includes(x))changes.push(String(k+1)+(r.includes(x)?'+':'-')+x)
      }
    })
    if(j)assert.deepEqual(changes,[event])
  })
}
console.log('Batch 36 verified identical edits, two cover histories and a common endpoint.')
