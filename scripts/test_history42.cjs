// Compare the actual controls with direct counting and projected probability laws.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, '../docs/assets/history42.js'), 'utf8');
const fields = new Map();
const element = () => ({
  style: {},
  setAttribute(name, value) { this[name] = value; },
  addEventListener(name, handler) { this[name] = handler; }
});
const pick = key => {
  if (!fields.has(key)) fields.set(key, element());
  return fields.get(key);
};
const buttons = ['parity', 'blind', 'first'].map(law => ({...element(), dataset: {law}}));
const root = {
  hidden: true,
  querySelector: pick,
  querySelectorAll(key) {
    assert.equal(key, 'button[data-law]');
    return buttons;
  }
};
const depth = pick('input');
depth.value = '7';
vm.runInNewContext(script, {document: {getElementById: () => null}});
vm.runInNewContext(script, {document: {getElementById: id => id === 'history42' ? root : null}});
assert.equal(root.hidden, false);
assert.equal(pick('[data-tv="prefix"]').textContent, '0');
assert.equal(pick('[data-tv="full"]').textContent, '1');
assert.equal(buttons[0]['aria-pressed'], 'true');

function fromLaws(law, n) {
  const difference = new Map();
  function add(word, mass) {
    difference.set(word, (difference.get(word) || 0) + mass);
  }
  if (law === 'first') {
    // Each eligible slot takes half of that source's remaining mass.
    const tail = [1, -1];
    for (let i = 0; i < n; i++) {
      tail[i % 2] /= 2;
      add('0'.repeat(i) + '1' + '0'.repeat(n - i - 1), tail[i % 2]);
    }
    add('0'.repeat(n), tail[0] + tail[1]);
  } else {
    // Enumerate all eight-bit words. Any later independent fair bits
    // split each signed mass evenly, preserving its absolute sum.
    for (let i = 0; i < 256; i++) {
      const word = i.toString(2).padStart(8, '0');
      const prefix = word.slice(0, n);
      const odd = word.replaceAll('0', '').length % 2;
      if (law === 'blind') {
        add(prefix, 1/256);
        add(prefix, -1/256);
      } else {
        add(prefix, odd ? -1/128 : 1/128);
      }
    }
  }
  return [...difference.values()].reduce((sum, mass) => sum + Math.abs(mass), 0) / 2;
}

for (let n = 0; n <= 16; n++) {
  depth.value = String(n);
  depth.input();
  assert.equal(pick('[data-depth]').textContent, String(n));
  assert.equal(depth['aria-valuetext'], n + (n === 1 ? ' bit' : ' bits'));
  for (const button of buttons) {
    const law = button.dataset.law;
    button.click();
    assert.equal(depth.value, String(n));
    for (const b of buttons) assert.equal(b['aria-pressed'], String(b === button));
    assert.match(pick('[data-symmetry]').textContent, law === 'blind' ? /^Covariant/ : /^Outside/);
    assert.ok(pick('[data-read]').textContent.length > 0);
    const prefix = fromLaws(law, n);
    const full = law === 'blind' ? 0 : 1;
    for (const [key, value] of [['prefix', prefix], ['full', full]]) {
      const label = pick('[data-tv="' + key + '"]').textContent;
      const [numerator, denominator = 1] = label.split('/').map(Number);
      assert.equal(numerator / denominator, value, law + ' with ' + n + ' bits');
      assert.equal(pick('[data-bar="' + key + '"]').style.width, (100 * value) + '%');
    }
    if (law === 'first' && n) assert.ok(prefix > 0 && prefix < full);
  }
}
console.log('Batch 42 passed all 51 comparisons of prefix and full history TV across three recording rules.');
