/* Test query-aware passages against a mock DOM and public source responses.
 * No network calls, credentials, production comment content or third-party packages. */
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),{webcrypto,createHash}=require("node:crypto");
const {TextEncoder}=require("node:util");
const repository="proteinfoldingengine/WetLabEngine";
const web="https://github.com/"+repository+"/pull/";
const rows=[
  [284,100,"opener","2026-12-19T00:00:00Z","opening"],
  [284,101,"agent-one","2026-12-19T01:00:00Z","comment"],
  [284,102,"agent-two","2026-12-19T02:00:00Z","comment"],
  [284,103,"agent-three","2026-12-19T03:00:00Z","comment"],
  [111,200,"opener","2026-12-18T00:00:00Z","opening"],
  [111,201,"old-reviewer","2026-12-18T01:00:00Z","comment"],
  [111,202,"denied","2026-12-18T02:00:00Z","comment"],
];
const messages=[
  "Opening only",
  "Our collective coherence result follows from the example.",
  "Collective "+("background text ".repeat(60))+" coherence is separate here.",
  "A plain note",
  "Historical opening",
  'The <img src=x onerror=bad()> collective and COHERENCE terms are literal.',
  "Denied content"
];
const postings={};
rows.forEach((r,i)=>{
  const terms=new Set((messages[i]+" "+r[2]+" "+r[1]).normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}_]+/gu));
  for(const t of terms){const k=createHash("sha256").update(t).digest("hex").slice(0,16);(postings[k] ||= []).push(i);}
});
const index={schema:"retained-atlas.agent-discussion-search/v1",available:true,repository,indexed_at:"2026-12-20T00:00:00Z",threads:[{number:284,comments:3},{number:111,comments:2}],records:rows,postings};
const obj=r=>({id:r[1],html_url:web+r[0]+(r[4]==="opening"?"":"#issuecomment-"+r[1]),body:messages[rows.indexOf(r)]});
class Element {
  constructor(tag){this.tagName=tag;this.children=[];this.listeners={};this.attrs={};this.value="";this.hidden=false;this.disabled=false;this._text="";}
  set textContent(v){this.children=[];this._text=String(v);} get textContent(){return this._text+this.children.map(x=>x.textContent).join("");}
  append(...c){this.children.push(...c);} replaceChildren(...c){this._text="";this.children=c;}
  addEventListener(k,v){this.listeners[k]=v;} setAttribute(k,v){this.attrs[k]=v;} removeAttribute(k){delete this.attrs[k];}
  click(){return this.listeners.click?.();} all(tag){return this.children.flatMap(x=>[...(x.tagName===tag?[x]:[]),...x.all(tag)]);}
}
const ids=["form","query","scope","status","results","coverage","prev","next","paging"];
const ui=Object.fromEntries(ids.map(k=>["ra-ds-"+k,new Element("div")])), el=k=>ui["ra-ds-"+k];
const root=new Element("section");root.querySelector=s=>ui[s.slice(1)];el("scope").value="all";
const document={getElementById:()=>root,createElement:t=>new Element(t),createTextNode:t=>{const e=new Element("#text");e.textContent=t;return e;}};
const requests=[];
const fetch=async(url,opts)=>{
  requests.push(url);assert.equal(opts.credentials,"omit");
  if(url.startsWith("../"))return {ok:true,json:async()=>index};
  if(url.includes("/issues/284/comments?"))return {ok:true,json:async()=>rows.filter(r=>r[0]===284&&r[4]==="comment").map(obj)};
  const id=Number(url.split("/").at(-1));if(id===202)return {ok:false,status:403,headers:{get:()=>null}};
  return {ok:true,json:async()=>obj(rows.find(r=>r[1]===id))};
};
vm.runInNewContext(fs.readFileSync("docs/assets/agent-discussion-search-v2.js","utf8"),{document,crypto:webcrypto,TextEncoder,Uint8Array,Set,Map,Number,Date,Array,Math,String,Promise,Error,fetch});
// WebCrypto hashing and preview fetches are asynchronous. Wait for observable
// UI completion instead of assuming a fixed delay on a busy CI runner.
async function waitFor(predicate, description) {
  const deadline=Date.now()+10000;
  while(!predicate()) {
    if(Date.now()>=deadline) throw Error("Timed out waiting for "+description+"; status: "+el("status").textContent);
    await new Promise(resolve=>setTimeout(resolve,10));
  }
}
async function search(query) {
  el("query").value=query;
  el("form").listeners.submit({preventDefault(){}});
  await waitFor(()=>el("status").textContent!=="Searching the complete cross-thread index…", "search completion");
  await waitFor(()=>el("results").children.every(c=>!c.children[1]?.attrs["aria-busy"]), "matching passages");
}
(async()=>{
  await waitFor(()=>el("coverage").textContent.includes("both opening posts"), "index load");
  await search("collective coherence");
  assert.equal(el("results").children.length,3);
  assert.match(el("status").textContent,/3 matching messages · Part 2: 2 · Part 1: 1/);
  const cards=el("results").children;
  for(const c of cards) {
    const marks=c.children[1].all("mark").map(x=>x.textContent.toLowerCase());
    assert(marks.includes("collective")&&marks.includes("coherence"));
  }
  assert.equal(cards[0].children[1].all("p").length,2,"distant matches get separate passages");
  assert(cards[2].children[1].textContent.includes("<img src=x onerror=bad()>"));
  assert.equal(cards[2].children[1].all("img").length,0);
  assert.equal(requests.filter(x=>x.includes("/issues/284/comments?")).length,1,"nearby results share one public page");
  assert.equal(requests.length,3,"one index, one shared page, one standalone message");
  await cards[0].children[2].children[0].click();
  assert.equal(requests.length,3,"full read reuses the fetched source");
  assert.match(cards[0].children[3].textContent,/background text/);
  await search("old reviewer");
  assert.match(el("results").children[0].children[1].textContent,/Matched author/);
  assert.equal(requests.length,3,"same message reuses session-only source cache");
  await search("denied");
  assert.match(el("results").children[0].children[1].textContent,/HTTP 403/);
  assert.equal(el("results").children[0].children[2].children[1].href,web+"111#issuecomment-202");
  assert(requests.every(u=>!u.includes("collective coherence")));
  console.log("Discussion excerpt tests PASS: cross-thread, distant matches, safe highlighting, batched source reads, cached full text, metadata hits, denial fallback.");
})().catch(e=>{console.error(e);process.exitCode=1;});
