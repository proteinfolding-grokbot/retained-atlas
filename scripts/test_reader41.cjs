// Exercise the actual controls and compare both bars with state amplitudes.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const fields = new Map();
const element = () => ({
  style:{}, dataset:{},
  setAttribute(k,v){this[k]=v},
  addEventListener(k,f){this[k]=f}
});
const pick = name => {
  if (!fields.has(name)) fields.set(name,element());
  return fields.get(name);
};
const buttons = ['0','30','45'].map(angle=>Object.assign(element(),{dataset:{angle}}));
const root = {hidden:true,querySelector:pick,querySelectorAll:()=>buttons};
const slider = pick('input');
slider.value = '0';
vm.runInNewContext(fs.readFileSync('docs/assets/reader41.js','utf8'),{
  document:{getElementById:key=>key==='reader41'?root:null}
});
assert.equal(root.hidden,false);
for(let d=0;d<=45;d++){
  slider.value=String(d);
  slider.input();
  const t=d*Math.PI/180;
  const x=Math.cos(t), y=Math.sin(t);
  const a=x*x+y*y/2, b=y*y+x*x/2;
  for(const [key,value] of [['a',a],['b',b]]){
    const label=pick('[data-p="'+key+'"]').textContent;
    assert.equal(pick('[data-bar="'+key+'"]').style.width,label);
    assert(Math.abs(parseFloat(label)-100*value)<0.00501);
  }
  assert(Math.abs(Number(pick('[data-tv]').textContent)-Math.abs(a-b))<0.000501);
  assert.equal(pick('[data-degree]').textContent,d+'°');
}
for(const [i,tv] of ['0.500','0.250','0.000'].entries()){
  buttons[i].click();
  assert.equal(pick('[data-tv]').textContent,tv);
  assert.equal(buttons[i]['aria-pressed'],'true');
}
console.log('Fixed reader PASS. All 46 settings and three exact anchors agree with the prepared states.');
