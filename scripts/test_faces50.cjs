// Rebuild the signed face values with periodic finite differences and a breadth-first distance.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const docs=path.join(__dirname,'..','docs');
const installed=fs.existsSync(path.join(docs,'assets','faces50.js'));
const code=fs.readFileSync(installed ? path.join(docs,'assets','faces50.js') : path.join(__dirname,'faces50.js'),'utf8');
const html=fs.readFileSync(installed ? path.join(docs,'wiki','historical-discoveries.md') : path.join(__dirname,'faces50.html'),'utf8');
assert.equal(html.split('<section id="faces50"').length,2);
const markup=html.match(/<section id="faces50"[\s\S]*?<\/section>/)[0];
assert.match(markup,/data-panel hidden/);
assert.match(markup,/data-static>All 18 readings/);
const choices=[...markup.matchAll(/<button type="button" data-radius="(\d)" aria-pressed="(\w+)"/g)].map(([,radius,pressed])=>({
  dataset:{radius}, pressed,
  setAttribute(k,v){assert.equal(k,'aria-pressed');this.pressed=v;},
  addEventListener(k,v){assert.equal(k,'click');this.click=v;}
}));
assert.deepEqual(choices.map(b=>b.dataset.radius),['0','1','2','3','6']);
const els={};
for(const key of ['grid','list','static','title','a','b','c','rank','changes','story','count','panel']) {
  assert.equal(markup.match(new RegExp('data-'+key+'\\b','g')).length,1);
  els[key]={hidden:key==='panel'};
}
const panel={
  querySelector:q=>els[q.slice(6,-1)],
  querySelectorAll:q=>q==='button[data-radius]'?choices:null
};
vm.runInNewContext(code,{document:{getElementById:()=>null}});
vm.runInNewContext(code,{document:{getElementById:id=>id==='faces50'?panel:null}});
assert(els.static.hidden && !els.panel.hidden);
const grid=f=>Array.from({length:49},(_,k)=>f(k%7,Math.floor(k/7)));
const at=(x,y)=>((x+7)%7)+7*((y+7)%7);
const adjacent=(a,x,y)=>a[at(x+1,y)]+a[at(x-1,y)]+a[at(x,y+1)]+a[at(x,y-1)];
let q=grid((x,y)=>y===0 ? Number(x===1)-Number(x===0) : 0);
const K=[0,1,2].map(()=>{
  const east=grid((x,y)=>q[at(x+2,y)]-q[at(x-1,y)]);
  const north=grid((x,y)=>q[at(x,y+2)]-q[at(x,y-1)]);
  const curl=grid((x,y)=>east[at(x,y)]+north[at(x+1,y)]-east[at(x,y+1)]-north[at(x,y)]);
  q=grid((x,y)=>adjacent(q,x,y));
  return grid((x,y)=>4*curl[at(x,y)]-adjacent(curl,x,y));
});
const rows=grid((x,y)=>K.map(column=>column[at(x,y)]));
assert.deepEqual([rows[7],rows[14],rows[15]],[[-10,12,-24],[2,-12,26],[-1,7,-19]]);
const target=rows.map(([a,b,c])=>6*a+53*b+24*c);
const distances=grid(()=>Infinity);
distances[0]=distances[42]=0;
for(let level=1;level<=6;level++)for(let i=0;i<49;i++){
  const x=i%7, y=Math.floor(i/7);
  if([at(x+1,y),at(x-1,y),at(x,y-1),at(x,y+1)].some(t=>distances[t]===level-1)){
    distances[i]=Math.min(level,distances[i]);
  }
}
function verify(r){
  assert.deepEqual(choices.filter(b=>b.pressed==='true').map(b=>+b.dataset.radius),[r]);
  const visible=distances.map((d,i)=> d<=r ? i : -1).filter(i=>i>=0);
  const shown=[...els.grid.innerHTML.matchAll(/<span data-square="(\d),(\d)"[^>]*>(.*?)<\/span>/g)];
  assert.equal(shown.length,49);
  const indices=shown.map(([,x,y])=>at(+x,+y));
  assert.equal(new Set(indices).size,49);
  assert.deepEqual([indices[24],indices[31]],[0,42]);
  for(let k=0;k<49;k++){
    const i=indices[k];
    const label={7:'<b>A</b>',14:'<b>B</b>',15:'<b>C</b>'}[i]||'';
    const value=target[i]===0?'0':target[i]<0?'−91':'+91';
    assert([0,91,-91].includes(target[i]));
    assert.equal(shown[k][3],distances[i]<=r ? label+value : '');
  }
  assert.equal(els.list.innerHTML.match(/<span>/g).length,visible.length);
  assert.equal(els.list.innerHTML.includes('(1, 2) −91'),r>=3);
  const changed=visible.filter(i=>target[i]!==0).length;
  assert.equal(els.changes.textContent,String(changed));
  assert.equal(els.count.textContent,visible.length+' of 49');
  const pivots=[];
  for(const i of visible){
    let row=rows[i].slice();
    for(let k=0;k<3;k++){
      if(!row[k])continue;
      if(!pivots[k]){pivots[k]=row;break;}
      row=row.map((v,j)=>v*pivots[k][k]-row[k]*pivots[k][j]);
    }
  }
  assert.equal(els.rank.textContent,pivots.filter(Boolean).length+' of 3');
  assert.equal(els.a.textContent,r>=1?'0':'Outside');
  assert.equal(els.b.textContent,r>=2?'0':'Outside');
  assert.equal(els.c.textContent,r>=3?'−91':'Outside');
  if(r===2)assert.deepEqual([visible.length,changed],[18,0]);
  if(r===3)assert.deepEqual([visible.length,changed],[31,8]);
}
verify(2);
for(const b of [...choices,...choices.slice().reverse()]){b.click();verify(+b.dataset.radius);}
console.log('Batch 50 passed all 49 signed circulation differences and cumulative ranks at five distances.');
