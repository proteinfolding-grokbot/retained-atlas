/* Exercise the public archive explorer against the committed snapshot without
 * network requests, visitor counters, or a browser dependency. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => JSON.parse(fs.readFileSync(`docs/${name}.json`, 'utf8'));
const coverage = read('research-coverage');
const base = 'https://example.org/retained-atlas/';
const inventory = read('research-documents');
const queue = read('archive-reconciliation-status');
const page = fs.readFileSync('docs/wiki/research-coverage.md', 'utf8');
const js = fs.readFileSync('docs/assets/coverage.js', 'utf8');
const states = {review_supported:'direct', screened_historical:'coordinator', unread:'unread', alias_only:'aliases'};
const counts = Object.fromEntries(Object.keys(states).map(k=>[k,{groups:0,locations:0}]));
for (const [blob, locations, matches, state] of queue.groups) {
  counts[state].groups++;
  counts[state].locations+=locations.length;
}
const manuscript = page.match(/^\| Manuscript \| \*\*([\d,]+)\*\* \| (\d+) adopted references and (\d+) later working-copy entries/m);
assert(manuscript, 'missing manuscript coverage summary');
assert.equal(Number(manuscript[1].replaceAll(',','')), coverage.paper.length);
assert.equal(Number(manuscript[2])+Number(manuscript[3]), coverage.paper.length);
assert.equal(coverage.current_working_reference_count, coverage.paper.length);

const delta = read('archive-batch30');
assert.equal(delta.changes.length,24);
for(const [row,blob,prior,current] of delta.changes){
  assert.equal(inventory.documents[row][2],blob);
  const match=queue.groups.filter(g=>g[0]===blob);
  assert.equal(match.length,1);
  assert.deepEqual(match[0][1],[row]);
  assert.equal(match[0][3],prior);
  counts[prior].groups--; counts[prior].locations--;
  counts[current].groups++; counts[current].locations++;
}
const disposition=read('archive-batch30-review');
assert.equal(disposition.changes.length,5);
for(const [row,blob,prior,current] of disposition.changes){
  assert.equal(inventory.documents[row][2],blob);
  assert.equal(prior,'screened_historical');
  assert.equal(current,'review_supported');
  assert(delta.changes.some(x=>x[0]===row && x[1]===blob && x[3]===prior));
  counts[prior].groups--; counts[prior].locations--;
  counts[current].groups++; counts[current].locations++;
}
assert.deepEqual(counts, {
  review_supported:{groups:198,locations:200},
  screened_historical:{groups:433,locations:436},
  unread:{groups:2627,locations:2815},
  alias_only:{groups:16,locations:18}
});

class Element {
  constructor() { this.children=[]; this.hidden=false; this.disabled=false; this.value=''; this._text=''; }
  set textContent(value) { this._text=String(value); this.children=[]; }
  get textContent() { return this._text+this.children.map(c=>c.textContent).join(''); }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children=items; this._text=''; }
}
async function mount(snapshot, updates=delta, review=disposition) {
  const ui=Object.fromEntries(['select','input','ol','output','button','[data-status-warning]'].map(k=>[k,new Element()]));
  ui.select.value='paper'; ui['[data-status-warning]'].hidden=true;
  const options=Object.fromEntries(['groups',...Object.values(states)].map(k=>[k,new Element()]));
  ui.select.querySelector=s=>options[s.match(/value="([^"]+)"/)?.[1]];
  const root={querySelector:s=>ui[s]};
  const data={'research-coverage':structuredClone(coverage),'research-documents':inventory,'archive-reconciliation-status':structuredClone(snapshot),'archive-batch30':updates,'archive-batch30-review':review,
    progress:read('progress'),'claim-evidence':read('claim-evidence'),bot_comms:read('bot_comms')};
  const fetch=async url=>{const key=url.pathname.split('/').at(-1).replace(/\.json$/,''); return {ok:data[key]!=null,json:async()=>data[key]};};
  vm.runInNewContext(js,{document:{querySelector:()=>root,createElement:()=>new Element()},location:{href:base+'wiki/research-coverage/'},URL,fetch});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(typeof ui.select.onchange,'function','explorer failed to initialize');
  const choose=kind=>{ui.select.value=kind;ui.select.onchange();};
  const search=value=>{ui.input.value=value;ui.input.oninput();};
  return {ui,options,choose,search};
}
(async()=>{
  const {ui,choose,search}=await mount(queue);
  assert(ui['[data-status-warning]'].hidden,'valid snapshot must not trigger fallback');
  const count=()=>Number(ui.output.textContent.match(/shown of (\d+)/)?.[1]);
  // Inspect the actual links emitted by the explorer, including later pages.
  function linksFor(kind, expected) {
    choose(kind);
    assert.equal(count(), expected);
    while (!ui.button.hidden) {
      const before = ui.ol.children.length;
      ui.button.onclick();
      assert(ui.ol.children.length > before, 'pagination must advance');
    }
    assert.equal(ui.ol.children.length, expected);
    return ui.ol.children.map(item => item.children.slice(2).map(a => {
      assert(a.href, kind+' has a link with no destination in '+item.children[0].textContent);
      assert.equal(new URL(a.href).protocol, 'https:');
      return a.href;
    }));
  }
  linksFor('paper', coverage.paper.length);
  linksFor('claims', read('claim-evidence').entries.length);
  const records = read('progress').entries;
  const progressLinks = linksFor('progress', records.length);
  for (const [i, row] of records.entries()) assert.equal(progressLinks[i][0], row.url);
  linksFor('communications', read('bot_comms').events.length);
  const routes = coverage.routes.routes;
  const routeLinks = linksFor('routes', routes.length + coverage.routes.withdrawals.length);
  for (const [i, route] of routes.entries()) {
    const urls = route.evidence.map(value => {
      if (value === 'index.md') return base+'wiki/';
      if (value.endsWith('.md') && !value.includes('/')) return base+'wiki/'+value.slice(0,-3)+'/';
      if (value === '../recovered-routes.json') return base+'recovered-routes.json';
      return value;
    });
    assert.deepEqual(routeLinks[i].filter(u=>!u.startsWith('https://raw.githubusercontent.com/') || urls.includes(u)), [base+'wiki/'+route.slug+'/', ...urls]);
  }
  const documents = linksFor('documents', inventory.documents.length);
  for (const [i, [,,,,slugs]] of inventory.documents.entries()) {
    const expected = slugs.map(s => base+'wiki/'+(s==='index' ? '' : s+'/'));
    assert.deepEqual(documents[i].slice(1, 1+slugs.length), expected);
  }
  const visuals = linksFor('visuals', coverage.visuals.length);
  for (const [i, {url, path}] of coverage.visuals.entries()) {
    const [raw, source] = visuals[i];
    assert.equal(source, url);
    assert.equal(new URL(raw).origin, 'https://raw.githubusercontent.com');
    assert.equal(new URL(raw).pathname, new URL(source).pathname.replace('/blob/', '/'));
    assert(decodeURIComponent(new URL(raw).pathname).endsWith('/'+path));
  }
  linksFor('unique', new Set(coverage.visuals.map(x=>x.blob)).size);
  console.log('Explorer links PASS across', routes.length, 'routes,', documents.length, 'documents and', visuals.length, 'original visual locations.');
  choose('gaps');
  assert.equal(count(),Object.values(counts).reduce((n,c)=>n+c.locations,0));
  assert.equal(ui.ol.children.length,15);
  ui.button.onclick(); assert.equal(ui.ol.children.length,45);
  choose('groups'); assert.equal(count(),queue.groups.length);
  for(const [state,kind] of Object.entries(states)) {
    choose(kind); assert.equal(count(),counts[state].groups, kind);
    if(counts[state].groups) assert(ui.ol.children[0].children[1].textContent.length>0);
  }
  // Search a second filename from a duplicate group, rather than its headline.
  const alternate=queue.groups.find(([,rows])=>rows.length>1&&inventory.documents[rows[0]][1]!==inventory.documents[rows[1]][1]);
  assert(alternate,'need duplicate-location control');
  const [blob,rows]=alternate;
  choose('groups'); search(inventory.documents[rows[1]][1]);
  assert(ui.ol.children.some(item=>item.children[1].textContent.includes(blob)),'alternate path did not find exact source group');
  // The UI must fail closed even if the file exists but one source changes.
  const corrupt=structuredClone(queue); corrupt.groups[0][0]='0'.repeat(40);
  for(const bad of [null,corrupt]) {
    const result=await mount(bad);
    assert(!result.ui['[data-status-warning]'].hidden);
    assert(Object.values(result.options).every(o=>o.disabled));
    result.choose('gaps');
    assert(result.ui.ol.children.every(item=>!item.children[1].textContent.includes('independent review')));
  }
  const wrong=structuredClone(delta); wrong.changes[0][1]='0'.repeat(40);
  const repeated=structuredClone(delta); repeated.changes[0]=repeated.changes[1];
  for(const bad of [null,wrong,repeated]){
    const result=await mount(queue,bad);
    assert(!result.ui['[data-status-warning]'].hidden);
    assert(Object.values(result.options).every(o=>o.disabled));
  }
  const badReview=structuredClone(disposition);
  badReview.changes[0][0]=0;
  for (const bad of [null,badReview]){
    const result=await mount(queue,delta,bad);
    assert(!result.ui['[data-status-warning]'].hidden);
    assert(Object.values(result.options).every(o=>o.disabled));
  }
  console.log('Archive coverage PASS: exact committed inventory; all review categories; alternate paths; pagination; manuscript count; missing/corrupt snapshot fallback.');
})().catch(error=>{console.error(error);process.exitCode=1;});
