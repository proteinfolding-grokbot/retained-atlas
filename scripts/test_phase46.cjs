// Check the orthogonal pair, all five branch outputs and the two order controls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'docs');
const embedded = fs.existsSync(path.join(root, 'assets', 'phase46.js'));
const code = fs.readFileSync(embedded ? path.join(root, 'assets', 'phase46.js') : path.join(__dirname, 'phase46.js'), 'utf8');
const html = fs.readFileSync(embedded ? path.join(root, 'wiki', 'historical-discoveries.md') : path.join(__dirname, 'phase46.html'), 'utf8');
const fragment = html.match(/<section id="phase46"[\s\S]+?<\/section>/)[0];
const one = tag => assert.equal(fragment.split(tag).length, 2, tag);
one('role="status"');
one('aria-live="polite"');
one('aria-atomic="true"');
one('5/688');
const buttons = [...fragment.matchAll(/<button type="button" data-test="(\w+)" aria-pressed="(true|false)"/g)].map(([,test,state]) => ({
  dataset: {test}, 'aria-pressed': state,
  setAttribute(name, value) { this[name] = value; },
  addEventListener(name, fn) { this[name] = fn; }
}));
assert.deepEqual(buttons.map(b => b.dataset.test), ['gate','mix','pool','coherent','dephased']);
const elements = {};
for (const attr of ['data-question','data-explanation','data-gap','data-fill="calibrated"','data-fill="reversed"','data-value="calibrated"','data-value="reversed"']) {
  one(attr);
  elements['['+attr+']'] = {style:{}};
}
const panel = {hidden:true, querySelector:s=>elements[s], querySelectorAll:s=>s==='button[data-test]' ? buttons : null};
vm.runInNewContext(code, {document:{getElementById:()=>null}});
vm.runInNewContext(code, {document:{getElementById:id=>id==='phase46' ? panel : null}});
assert.equal(panel.hidden,false);

// States (z+s x)/sqrt(2). Branch amplitudes below omit the divisor 2 sqrt(2).
const branches = s => [[2,0],[s,s],[0,0],[-s,0],[0,s]];
const outer = ([z,x]) => [z*z,z*x,x*z,x*x].map(v => v+0);
const norm = ([z,x]) => z*z + x*x;
assert.equal(1 + (-1)*1, 0);
assert.deepEqual(branches(-1).map(outer), branches(1).map(outer));
function predict(s) {
  const modes = branches(s);
  assert.equal(modes.reduce((a,v)=>a+norm(v),0),8);
  const left = modes[0], right = modes[3];
  // The calibrated operation rotates z to (z−x)/sqrt(2) and x to (z+x)/sqrt(2).
  // Projecting the fresh record onto the equal sum of labels 0 and 3 adds
  // amplitudes. Dephasing adds their separate squared norms instead.
  return {
    gate: s*s / 2,
    mix: (s-1)**2 / 4,
    pool: (s*s+1) / 4,
    coherent: norm(left.map((v,i)=>v+right[i])) / 16,
    dephased: (norm(left)+norm(right)) / 16
  };
}
const format = x => {
  for (let d=1; d<=16; d++) if (Number.isInteger(x*d)) return d===1 ? String(x) : (x*d)+'/'+d;
  throw new Error('Unexpected probability');
};
function verify(test) {
  const a = predict(-1)[test], b = predict(1)[test];
  for (const button of buttons) assert.equal(button['aria-pressed'],String(button.dataset.test===test));
  for (const [key,value] of [['calibrated',a],['reversed',b]]) {
    assert.equal(elements['[data-value="'+key+'"]'].textContent,format(value));
    assert.equal(elements['[data-fill="'+key+'"]'].style.width,100*value+'%');
  }
  assert.equal(elements['[data-gap]'].textContent,format(Math.abs(a-b)));
  assert.match(elements['[data-question]'].textContent,/^Chance of/);
  assert.ok(elements['[data-explanation]'].textContent.length>50);
}
verify('gate');
for (const button of [...buttons, ...buttons.slice().reverse()]) {
  button.click();
  verify(button.dataset.test);
}
console.log('Batch 46 passed all five resolved branch comparisons and five reading choices in both control orders.');
