/* Exercise the public archive explorer against the committed snapshot without
 * network requests, visitor counters, or a browser dependency. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => JSON.parse(fs.readFileSync(`docs/${name}.json`, 'utf8'));
const coverage = read('research-coverage');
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

class Element {
  constructor() { this.children=[]; this.hidden=false; this.disabled=false; this.value=''; this._text=''; }
  set textContent(value) { this._text=String(value); this.children=[]; }
  get textContent() { return this._text+this.children.map(c=>c.textContent).join(''); }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children=items; this._text=''; }
}
async function mount(snapshot) {
  const ui=Object.fromEntries(['select','input','ol','output','button','[data-status-warning]'].map(k=>[k,new Element()]));
  ui.select.value='paper'; ui['[data-status-warning]'].hidden=true;
  const options=Object.fromEntries(['groups',...Object.values(states)].map(k=>[k,new Element()]));
  ui.select.querySelector=s=>options[s.match(/value="([^"]+)"/)?.[1]];
  const root={querySelector:s=>ui[s]};
  const data={'research-coverage':structuredClone(coverage),'research-documents':inventory,'archive-reconciliation-status':snapshot,
    progress:{entries:[]},'claim-evidence':{entries:[]},bot_comms:{events:[]}};
  const fetch=async url=>{const key=url.pathname.split('/').at(-1).replace(/\.json$/,''); return {ok:data[key]!=null,json:async()=>data[key]};};
  vm.runInNewContext(js,{document:{querySelector:()=>root,createElement:()=>new Element()},location:{href:'https://example.org/wiki/research-coverage/'},URL,fetch});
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
  console.log('Archive coverage PASS: exact committed inventory; all review categories; alternate paths; pagination; manuscript count; missing/corrupt snapshot fallback.');
})().catch(error=>{console.error(error);process.exitCode=1;});
