// Verify each meter against Born probabilities for both phase inputs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname, '../docs/assets/phase44.js'), 'utf8');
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
const turns = ['original', 'quarter'].map(turn => element({turn}));
const readers = ['labels', 'fixed', 'best'].map(reader => element({reader}));
const panel = {
  hidden: true,
  querySelector: get,
  querySelectorAll(key) {
    if (key === 'button[data-turn]') return turns;
    assert.equal(key, 'button[data-reader]');
    return readers;
  }
};
vm.runInNewContext(code, {document: {getElementById: () => null}});
vm.runInNewContext(code, {document: {getElementById: id => id === 'phase44' ? panel : null}});
assert.equal(panel.hidden, false);

// Orthogonal tag directions for the three uses are d, f, exp(iθ)a.
// Only the initial a component with carrier z interferes with the vacuum.
// Any carrier x term adds the same probability for both inputs and cancels.
function probability(t, r, j, sign) {
  if (r === 0) return 0.5; // label 0
  const amplitude = j === 0 ? Math.SQRT1_2 : 1;
  const phase = j === 3 ? t * Math.PI / 2 : 0;
  const readPhase = r === 2 ? phase : (j === 0 || j === 3) ? Math.PI / 2 : 0;
  const scale = r === 2 ? 1 : 1 / Math.sqrt(3);
  const angle = phase - readPhase;
  const x = sign * scale * amplitude;
  return ((1 + x * Math.cos(angle))**2 + (x * Math.sin(angle))**2) / 4;
}
function verify(t, r) {
  turns.forEach((b, k) => assert.equal(b['aria-pressed'], String(k === t)));
  readers.forEach((b, k) => assert.equal(b['aria-pressed'], String(k === r)));
  ['stop','1','2','3'].forEach((key, j) => {
    const gap = probability(t, r, j, 1) - probability(t, r, j, -1);
    const label = get('[data-value="' + key + '"]').textContent;
    const value = {'0':0, '1':1, '1/√2':Math.SQRT1_2, '1/√3':1/Math.sqrt(3)}[label];
    assert.ok(Math.abs(gap - value) < 1e-12);
    const width = get('[data-fill="' + key + '"]').style.width;
    assert.ok(width.endsWith('%') && Math.abs(parseFloat(width) - 100 * gap) < 1e-10);
  });
  const message = get('[data-explanation]').textContent;
  assert.match(message, r === 0 ? /every outcome label/ : r === 2 ? /perfectly/ :
    t === 0 ? /vanishes/ : /equally well/);
}
verify(0, 1);
for (const t of [1, 0]) {
  turns[t].click();
  for (const r of [0, 1, 2]) {
    readers[r].click();
    verify(t, r);
  }
}
for (const r of [0, 2, 1]) {
  readers[r].click();
  for (const t of [1, 0]) {
    turns[t].click();
    verify(t, r);
  }
}
console.log('Batch 44 passed all six phase and reader combinations in both control orders.');
