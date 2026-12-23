// Exercise the deployed markup and script. Rebuild each device from its branch matrices.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'docs');
const embedded = fs.existsSync(path.join(root, 'assets', 'pairs48.js'));
const code = fs.readFileSync(embedded ? path.join(root, 'assets', 'pairs48.js') : path.join(__dirname, 'pairs48.js'), 'utf8');
const html = fs.readFileSync(embedded ? path.join(root, 'wiki', 'historical-discoveries.md') : path.join(__dirname, 'pairs48.html'), 'utf8');
assert.equal(html.split('<section id="pairs48"').length, 2);
const fragment = html.match(/<section id="pairs48"[\s\S]+?<\/section>/)[0];
const buttons = [...fragment.matchAll(/<button type="button" data-device="(\w+)" aria-pressed="(true|false)"/g)].map(([,device,state]) => ({
  dataset:{device}, 'aria-pressed':state,
  setAttribute(name,value) { this[name] = value; },
  addEventListener(name,fn) { this[name] = fn; }
}));
assert.deepEqual(buttons.map(b=>b.dataset.device),['shared','independent','uniform','12','13','23']);
const elements = {};
for (const [,attr] of fragment.matchAll(/(data-(?:(?:label|distance|accuracy|bar)="\d+"|story))/g)) {
  assert(!elements['['+attr+']']);
  elements['['+attr+']'] = {style:{},children:Array.from({length:4},()=>({style:{}}))};
}
assert.equal((fragment.match(/<span><\/span>/g)||[]).length,12);
const panel = {hidden:true, querySelector:key=>elements[key],querySelectorAll:key=>key==='button[data-device]'?buttons:null};
vm.runInNewContext(code,{document:{getElementById:()=>null}});
vm.runInNewContext(code,{document:{getElementById:id=>id==='pairs48'?panel:null}});
assert.equal(panel.hidden,false);
const near = (a,b) => assert(Math.abs(a-b)<1e-10, a+' differs from '+b);
const pairs = ['12','13','23'];
const law = [99,67,67,67];
const fourier = [[297,0,0],[0,201,0],[0,0,201],[3,99,99]];
const signs = [[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1]];
const target = [[99,0],[-67,0],[-16,Math.sqrt(4233)],[-16,-Math.sqrt(4233)]];
// In units of 1/300. Real and imaginary parts of the off-diagonal on each branch.
function coefficient(mode,pair,r) {
  const i=Number(pair[0])-1, j=Number(pair[1])-1;
  if (mode==='uniform') return [75*signs[r][i]*signs[r][j],0];
  if (mode==='shared') {
    const [x,y,z] = fourier[r];
    assert(x>=0 && y>=0 && z>=0);
    near((x+y+z)/3,law[r]);
    const theta = (i-j)*2*Math.PI/3;
    return [(x+(y+z)*Math.cos(theta))/3,(y-z)*Math.sin(theta)/3];
  }
  return pair===mode?target[r]:[0,0];
}
function verify(mode) {
  for (const b of buttons) assert.equal(b['aria-pressed'],String(b.dataset.device===mode));
  const weights = mode==='uniform'?[75,75,75,75]:law;
  for (const [r,n] of weights.entries()) {
    const label=elements['[data-label="'+r+'"]'];
    assert.equal(label.textContent,'ABCD'[r]+' · '+n);
    near(parseFloat(label.style.width),n/3);
  }
  for (const pair of pairs) {
    const cs=weights.map((_,r)=>coefficient(mode,pair,r));
    for (const part of [0,1]) near(cs.reduce((v,x)=>v+x[part],0),0);
    const lengths = cs.map(c=>Math.hypot(...c));
    for (const [r,n] of lengths.entries()) {
      assert(n<=weights[r]+1e-10);
      near(parseFloat(elements['[data-bar="'+pair+'"]'].children[r].style.width),n/3);
    }
    const D=lengths.reduce((v,w)=>v+w,0)/300;
    const text=elements['[data-distance="'+pair+'"]'].textContent;
    assert(['0','1','53/60'].includes(text));
    const [num,den=1]=text.split('/').map(Number);
    near(num/den,D);
    assert.equal(elements['[data-accuracy="'+pair+'"]'].textContent,Math.round(5000*(1+D))/100+'%');
  }
  assert(elements['[data-story]'].textContent.length>60);
  if(mode==='shared') assert.match(elements['[data-story]'].textContent,/open/);
}
verify('shared');
for (const b of [...buttons, ...buttons.slice().reverse()]) {
  b.click();
  verify(b.dataset.device);
}
console.log('Batch 48 passed all six devices, their label contributions, three pair distances and equal-prior accuracies.');
