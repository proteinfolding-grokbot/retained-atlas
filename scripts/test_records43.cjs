// Check the displayed values against the before/after distributions.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname, '../docs/assets/records43.js'), 'utf8');
const element = dataset => ({
  dataset, style: {},
  setAttribute(key, value) { this[key] = value; },
  addEventListener(event, f) { this[event] = f; }
});
const fields = new Map();
function get(key) {
  if (!fields.has(key)) fields.set(key, element({}));
  return fields.get(key);
}
const weights = ['0','1','2','3'].map(weight => element({weight}));
const readers = ['sector','constant'].map(reader => element({reader}));
const panel = {
  hidden: true,
  querySelector: get,
  querySelectorAll(key) {
    if (key === 'button[data-weight]') return weights;
    assert.equal(key, 'button[data-reader]');
    return readers;
  }
};
vm.runInNewContext(code, {document:{getElementById: () => null}});
vm.runInNewContext(code, {document:{getElementById: id => id === 'records43' ? panel : null}});
assert.equal(panel.hidden, false);
assert.equal(weights[0]['aria-pressed'], 'true');
assert.equal(readers[0]['aria-pressed'], 'true');
assert.equal(get('[data-value="state"]').textContent, '0');
assert.equal(get('[data-value="readout"]').textContent, '0');

function distance(p, q) {
  return p.reduce((d, x, i) => d + Math.abs(x - q[i]), 0) / 2;
}
function checkMeter(key, expected) {
  const text = get('[data-value="' + key + '"]').textContent;
  const [a, b = 1] = text.split('/').map(Number);
  assert.equal(a / b, expected);
  assert.equal(get('[data-fill="' + key + '"]').style.width, (100 * expected) + '%');
}
function verify(i, j) {
  const before = [(4 - i) / 4, i / 4];
  const after = [before[0] / before[0], 0];
  const read = p => j === 0 ? p : [p[0] + p[1]];
  checkMeter('state', distance(before, after));
  checkMeter('readout', distance(read(before), read(after)));
  weights.forEach((b, k) => assert.equal(b['aria-pressed'], String(k === i)));
  readers.forEach((b, k) => assert.equal(b['aria-pressed'], String(k === j)));
  const message = get('[data-explanation]').textContent;
  assert.match(message, i === 0 ? /already zero/ : /probability of p rises/);
  assert.match(message, j === 1 ? /same symbol/ : i === 0 ? /always reports p/ : /full change/);
}
for (const i of [1, 3, 2, 0]) {
  weights[i].click();
  for (const j of [0, 1]) {
    readers[j].click();
    verify(i, j);
  }
}
for (const j of [1, 0]) {
  readers[j].click();
  for (const i of [3, 2, 1, 0]) {
    weights[i].click();
    verify(i, j);
  }
}
console.log('Batch 43 passed all eight weight and reader combinations in both control orders.');
