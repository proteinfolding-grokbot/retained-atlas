// Check the five target rates, the obstruction and each deletion witness.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname, '../docs/assets/feedback45.js'), 'utf8');
const element = dataset => ({
  dataset,
  setAttribute(k, v) { this[k] = v; },
  addEventListener(event, callback) { this[event] = callback; }
});
const all = ['A', 'B', 'C', '4', '1'];
const flags = ['low', 'full'].map(flag => element({flag}));
const omissions = ['none', ...all].map(omit => element({omit}));
const verdict = element({});
const info = element({});
const panel = {
  hidden: true,
  querySelector: k => ({'[data-verdict]':verdict,'[data-explanation]':info})[k],
  querySelectorAll: k => ({'button[data-flag]':flags,'button[data-omit]':omissions})[k]
};
vm.runInNewContext(code, {document: {getElementById: () => null}});
vm.runInNewContext(code, {document: {getElementById: id => id === 'feedback45' ? panel : null}});
assert.equal(panel.hidden, false);

const rows = {A:[36,-4,5], B:[106,-7,54], C:[5,2,9]};
const weights = {A:7011, B:-7360, C:2534};
const H = [2,0,0,3];
const identity = [1,0,1,1];
const targets = {A:'24/41',B:'53/120',C:'5/21',4:'1',1:'1/2'};
// The signed sum isolates the x response. Scale out all denominators.
const scale = 41*160*14;
assert.deepEqual([0,1,2].map(j => Object.entries(rows).reduce((sum,[id,row]) =>
  sum + weights[id]*row[j]*(scale/(row[0]+row[2])), 0)), [2185*scale,0,0]);
assert.ok(13*3 < 2*20);
// Matrix entries (h,y/sqrt(3),t) share a denominator n.
const witnesses = {A:[77,-54,39,156], B:[116,-39,24,192], C:[4961,-2121,516,8256]};
function positive(h,y,t) {
  assert.ok(h >= 0 && t >= 0 && 3*h*t >= y*y);
}
function rate([a,r,b],[h,y,t,n]) {
  return [a*h+2*r*y+b*t,(a+b)*n];
}
function format([a,b]) {
  const gcd = (x,y) => y ? gcd(y,x%y) : x;
  const g = gcd(a,b);
  return b === g ? String(a/g) : (a/g)+'/'+(b/g);
}
function predict(omit) {
  const M = witnesses[omit] || H;
  const out = Object.fromEntries(Object.entries(rows).map(([id,row]) => [id,format(rate(row,M))]));
  if (witnesses[omit]) {
    const [h,y,t,n] = M;
    positive(h,y,t);
    positive(13*n-20*h,-20*y,13*n-20*t);
    // The skips have no conclusive flag. The z block gives zero.
    out[4] = '1';
    out[1] = '1/2';
  } else {
    const [a,b] = rate(rows.C,omit === '4' ? [1,0,3,3] : identity);
    const [c,d] = omit === 'none' ? [0,1] : rate(rows.C,H);
    out[4] = format([a,b]);
    out[1] = format([a*d+b*c,2*b*d]);
  }
  return out;
}
assert.deepEqual(predict('none'),targets);
function verify(flag, omit) {
  for (const b of flags) assert.equal(b['aria-pressed'],String(flag === b.dataset.flag));
  for (const b of omissions) assert.equal(b['aria-pressed'],String(omit === b.dataset.omit));
  assert.equal(verdict['data-feasible'], String(flag === 'full' || omit !== 'none'));
  if (omit === 'none') {
    assert.match(info.textContent,/2\/3/);
    assert.match(verdict.textContent,flag === 'full' ? /^One test/ : /^No single test/);
  } else {
    const rates = predict(omit);
    assert.deepEqual(all.filter(id => rates[id] !== targets[id]), [omit]);
    assert.ok(info.textContent.includes('target of '+targets[omit]+'.'));
    if (flag === 'low') assert.ok(info.textContent.includes('gives '+rates[omit]+' against'));
    else assert.match(verdict.textContent,/all five/);
  }
}
verify('low','none');
for (const f of flags) {
  f.click();
  for (const o of omissions) { o.click(); verify(f.dataset.flag,o.dataset.omit); }
}
for (const o of omissions) {
  o.click();
  for (const f of flags) { f.click(); verify(f.dataset.flag,o.dataset.omit); }
}
console.log('Batch 45 passed the five-history identity, deletion witnesses and twelve display settings.');
