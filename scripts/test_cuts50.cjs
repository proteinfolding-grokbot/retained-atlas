// Check the exact integers drawn in the grid against the source and target equations.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const docs = path.join(__dirname,'..','docs');
const installed = fs.existsSync(path.join(docs,'assets','cuts50.js'));
const html = fs.readFileSync(installed ? path.join(docs,'wiki','historical-discoveries.md') : path.join(__dirname,'cuts50.html'),'utf8');
const code = fs.readFileSync(installed ? path.join(docs,'assets','cuts50.js') : path.join(__dirname,'cuts50.js'),'utf8');
assert.equal(html.split('<section id="cuts50"').length,2);
const markup = html.match(/<section id="cuts50"[\s\S]*?<\/section>/)[0];
assert.match(markup,/data-controls hidden/);
assert.match(markup,/data-fallback>[^<]*85 of the 98 edges/);
const buttons = {mode:[],cut:[]};
for (const [,group,value,state] of markup.matchAll(/<button type="button" data-(mode|cut)="(\w+)" aria-pressed="(\w+)"/g)) {
  buttons[group].push({dataset:{[group]:value},pressed:state,
    setAttribute(key,v){assert.equal(key,'aria-pressed');this.pressed=v;},
    addEventListener(key,fn){assert.equal(key,'click');this.click=fn;}
  });
}
assert.deepEqual(buttons.mode.map(b=>b.dataset.mode),['local','minimum','zero','mean']);
assert.deepEqual(buttons.cut.map(b=>b.dataset.cut),['0','1','2','3','4','5','6']);
const elements = {};
for (const key of ['controls','fallback','count','distance','position','flow','grid','story']) {
  assert.equal(markup.split('data-'+key).length,2);
  elements[key]={hidden:key==='controls'};
}
const panel = {
  querySelector:q=>elements[q.slice(6,-1)],
  querySelectorAll:q=>buttons[q.slice(12,-1)]
};
vm.runInNewContext(code,{document:{getElementById:()=>null}});
vm.runInNewContext(code,{document:{getElementById:id=>id==='cuts50'?panel:null}});
assert(!elements.controls.hidden && elements.fallback.hidden===true);
const D=1274;
const strip = a=>a.map(x=>x===0 ? 0 : x);
function readCurrent(mode,cut) {
  const svg = elements.grid.innerHTML;
  assert(!/NaN|Infinity|undefined/.test(svg));
  assert.equal(svg.match(/<circle /g).length,49);
  assert.equal(svg.match(/stroke-dasharray=/g).length,cut===3 ? 2 : 1);
  const j=[...svg.matchAll(/data-units="(-?\d+)"/g)].map(m=>Number(m[1]));
  assert.equal(j.length,98);
  const xEdge=(x,y)=>j[2*(7*((y+7)%7)+((x+7)%7))];
  const yEdge=(x,y)=>j[2*(7*((y+7)%7)+((x+7)%7))+1];
  const across=Array(7).fill(0), vertical=Array(7).fill(0);
  let absCurl=0;
  for(let y=0;y<7;y++) for(let x=0;x<7;x++) {
    const balance=xEdge(x-1,y)+yEdge(x,y-1)-xEdge(x,y)-yEdge(x,y);
    assert.equal(balance,y!==0?0:x===0?D:x===1?-D:0);
    const curl=xEdge(x,y)+yEdge(x+1,y)-xEdge(x,y+1)-yEdge(x,y);
    absCurl+=Math.abs(curl);
    across[x]+=xEdge(x,y);
    vertical[y]+=yEdge(x,y);
  }
  assert.equal(absCurl,mode==='local'?2*D:0);
  assert(vertical.every(v=>v===0));
  if(mode==='zero')assert.equal(across[cut],0);
  if(mode==='minimum'||mode==='mean')assert.equal(across.reduce((s,v)=>s+v,0),0);
  assert.equal(j.filter(v=>v).length,mode==='local'?1:85);
  assert.equal(elements.count.textContent,mode==='local'?'1 of 98':'85 of 98');
  assert.equal(elements.position.textContent,'Flow across cut '+cut);
  assert.equal(elements.flow.textContent,mode==='zero'?'0':mode==='local'?(cut?'0':'−1'):(cut?'1/7':'−6/7'));
  for(const [group,current] of [['mode',mode],['cut',String(cut)]]) {
    assert.deepEqual(buttons[group].filter(b=>b.pressed==='true').map(b=>b.dataset[group]),[current]);
  }
  return strip(j);
}
const minimum=readCurrent('minimum',0);
const matrix={};
for(const modeButton of buttons.mode) {
  modeButton.click();
  const mode = modeButton.dataset.mode;
  matrix[mode]=buttons.cut.map((cutButton,cut)=>{
    cutButton.click();
    const row=readCurrent(mode,cut);
    const distance=mode==='local'?5:mode==='zero'?(cut?1:6):0;
    assert.equal(row.reduce((s,v,i)=>s+(v-minimum[i])**2,0),(distance*D/7)**2);
    assert.equal(elements.distance.textContent,distance?distance+'/7':'0');
    return row;
  });
  if(mode!=='zero')assert(matrix[mode].every(r=>r.every((v,i)=>v===matrix[mode][0][i])));
}
for(let i=0;i<98;i++){
  assert.equal(matrix.mean[0][i],minimum[i]);
  assert.equal(matrix.zero.reduce((sum,row)=>sum+row[i],0),7*minimum[i]);
  assert.equal(matrix.local[0][i],i===0?-D:0);
}
for(let k=1;k<7;k++){
  assert.deepEqual(matrix.zero[k],matrix.zero[1]);
  assert.equal(matrix.zero[k].reduce((s,v,i)=>s+(v-matrix.zero[0][i])**2,0),D*D);
}
console.log('Batch 50 passed 28 response and cut settings, all 98 edge values, balance, circulation, distances and average.');
