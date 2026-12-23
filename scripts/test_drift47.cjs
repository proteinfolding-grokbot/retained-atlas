// Run beside drift47.js or from scripts/ in the wiki checkout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const nearby = path.join(__dirname, 'drift47.js');
const js = fs.readFileSync(fs.existsSync(nearby) ? nearby : path.join(__dirname, '../docs/assets/drift47.js'), 'utf8');
const node = angle => ({
  style: {}, dataset: {angle: String(angle)},
  setAttribute(k,v) { this[k] = v; },
  addEventListener(k,fn) { this[k] = fn; }
});
const buttons = [0,60,119,120].map(node);
const elements = {};
const panel = {
  hidden: true,
  querySelector: key => elements[key] ??= node(),
  querySelectorAll: key => key === 'button[data-angle]' ? buttons : []
};
const input = panel.querySelector('#d47-limit');
input.value = '60';
vm.runInNewContext(js, {document:{getElementById: () => null}});
vm.runInNewContext(js, {document:{getElementById: id => id === 'drift47' ? panel : null}});
assert.equal(panel.hidden,false);
const rate = () => elements['[data-rate]'].textContent;
assert.equal(rate(),'50.5215%');
for (const [i,s] of ['52.6786%','50.5215%','50.00008%','50%'].entries()) {
  buttons[i].click();
  assert.equal(rate(),s);
}
let prior = 53;
for (let d=0; d<=180; d++) {
  input.value = String(d);
  input.input();
  const y = parseFloat(rate());
  const t = 2 * Math.sin(d * Math.PI / 360) / Math.sqrt(3);
  const exact = d >= 120 ? 50 : 50 + 18.75 * (1-t)**2 / (7-t);
  assert.ok(Math.abs(y-exact) <= .00005 && y <= prior);
  assert.equal(y > 50, d < 120);
  assert.equal(elements['[data-kind]'].textContent, d < 120 ? 'Proven lower bound' : 'Exact optimum');
  assert.equal(input['aria-valuetext'],d+'°');
  for (const b of buttons) assert.equal(b['aria-pressed'],String(b.dataset.angle===input.value));
  prior = y;
}
console.log('Batch 47 passed all 181 angle limits, the 120° boundary and four presets.');
