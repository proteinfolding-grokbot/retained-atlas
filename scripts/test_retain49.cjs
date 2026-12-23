// Verify the deployed diagram by reconstructing its environment vectors.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'docs');
const embedded = fs.existsSync(path.join(root, 'assets', 'retain49.js'));
const code = fs.readFileSync(embedded ? path.join(root, 'assets', 'retain49.js') : path.join(__dirname, 'retain49.js'), 'utf8');
const html = fs.readFileSync(embedded ? path.join(root, 'wiki', 'historical-discoveries.md') : path.join(__dirname, 'retain49.html'), 'utf8');
assert.equal(html.split('<section id="retain49"').length, 2);
const fragment = html.match(/<section id="retain49"[\s\S]+?<\/section>/)[0];
assert.match(fragment, /data-chooser hidden/);
assert.match(fragment, /data-adjacent>0\.9</);
assert.match(fragment, /data-opposite>0\.62</);
const buttons = [...fragment.matchAll(/<button type="button" data-limit="(\w+)" aria-pressed="(true|false)"/g)].map(([,limit,state]) => ({
  dataset:{limit}, 'aria-pressed':state,
  setAttribute(name,value) { this[name] = value; },
  addEventListener(name,fn) { this[name] = fn; }
}));
assert.deepEqual(buttons.map(b=>b.dataset.limit),['0','5','10','cut','20']);
const elements = {};
for (const [,attr] of fragment.matchAll(/(data-(?:chooser|heading|adjacent|opposite|edge|diagonal|story))/g)) {
  assert(!elements['['+attr+']']);
  elements['['+attr+']'] = {hidden:true,style:{}};
}
const panel = {querySelector:key=>elements[key],querySelectorAll:key=>key==='button[data-limit]'?buttons:null};
vm.runInNewContext(code,{document:{getElementById:()=>null}});
vm.runInNewContext(code,{document:{getElementById:id=>id==='retain49'?panel:null}});
assert.equal(elements['[data-chooser]'].hidden,false);
const near = (a,b) => assert(Math.abs(a-b)<1e-10, a+' differs from '+b);
const dot = ([a,b],[c,d])=>a*c+b*d;
function verify(mode) {
  for (const b of buttons) assert.equal(b['aria-pressed'],String(b.dataset.limit===mode));
  const eps = mode==='cut' ? (2-Math.sqrt(2))/4 : Number(mode)/100;
  const angle = Math.min(Math.acos(1-2*eps),Math.PI/4);
  const vectors = [angle,0,0,-angle].map(t=>[Math.cos(t),Math.sin(t)]);
  for (const v of vectors) near(dot(v,v),1);
  const adjacent = dot(vectors[0],vectors[1]);
  const opposite = dot(vectors[0],vectors[3]);
  for (const [i,j] of [[0,1],[0,2],[1,3],[2,3]]) near(dot(vectors[i],vectors[j]),adjacent);
  assert((1-adjacent)/2<=eps+1e-12);
  near(opposite,Math.max(0,1-8*eps+8*eps*eps));
  for (const [key,bar,value] of [['adjacent','edge',adjacent],['opposite','diagonal',opposite]]) {
    assert.equal(elements['[data-'+key+']'].textContent,String(Number(value.toFixed(4))));
    near(parseFloat(elements['[data-'+bar+']'].style.width),100*value);
  }
  assert(elements['[data-heading]'].textContent.includes(mode==='cut'?'14.64%':mode+'%'));
  assert(elements['[data-story]'].textContent.length>60);
}
verify('5');
for (const button of [...buttons,...buttons.slice().reverse()]) {button.click();verify(button.dataset.limit);}
console.log('Batch 49 passed both phase distances, four adjacent overlaps and the exact erasure threshold.');
