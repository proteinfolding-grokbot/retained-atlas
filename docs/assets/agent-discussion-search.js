/* Search-only public reference index. Never send the query off the wiki;
 * never embed source markup as HTML; load full bodies only on request. */
(() => {
  "use strict";
  const root = document.getElementById("ra-disc-search");
  if (!root) return;
  const repository = "proteinfoldingengine/WetLabEngine";
  const api = "https://api.github.com/repos/" + repository;
  const original = "https://github.com/" + repository + "/pull/";
  const q = id => root.querySelector("#ra-ds-" + id);
  const form = q("form"), input = q("query"), scope = q("scope"), status = q("status");
  const results = q("results"), coverage = q("coverage"), prev = q("prev"), next = q("next"), paging = q("paging");
  let index = null, pending = null, matches = [], page = 1, generation = 0;
  const size = 20;
  const allowed = new Set([284,111]);
  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt != null) node.textContent = String(txt);
    return node;
  };
  const validId = n => Number.isSafeInteger(n) && n > 0;
  const words = text => [...new Set(text.normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}_]+/gu) || [])];
  async function key(w) {
    const digest = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(w));
    return Array.from(new Uint8Array(digest).slice(0,8),v=>v.toString(16).padStart(2,"0")).join("");
  }
  const format = date => new Date(date).toLocaleString("en-US",{dateStyle:"medium",timeStyle:"short",timeZone:"America/Phoenix"})+" MST";
  function validIndex(x) {
    return x && x.schema === "retained-atlas.agent-discussion-search/v1" && x.repository === repository &&
      x.available === true && Array.isArray(x.threads) && x.threads.length === 2 &&
      x.threads[0].number === 284 && x.threads[1].number === 111 &&
      Array.isArray(x.records) && x.records.length === x.threads.reduce((sum,t)=>sum+t.comments+1,0) &&
      x.records.every(r=>Array.isArray(r) && allowed.has(r[0]) && validId(r[1]) &&
        typeof r[2]==="string" && typeof r[3]==="string" && ["opening","comment"].includes(r[4])) &&
      x.postings && typeof x.postings==="object" && !Number.isNaN(new Date(x.indexed_at).getTime());
  }
  async function getIndex() {
    if (index) return index;
    if (pending) return pending;
    pending = (async () => {
      const res = await fetch("../../data/agent-discussion-search.json", {credentials:"omit",cache:"no-cache",referrerPolicy:"no-referrer"});
      if (!res.ok) throw Error("Search index could not be loaded.");
      const data = await res.json();
      if (!validIndex(data)) throw Error("No complete discussion index is available yet.");
      index = data;
      const counts = index.threads.map(t=>"Part "+(t.number===284?"2":"1")+": "+t.comments.toLocaleString()+" comments");
      coverage.textContent = counts.join(" · ")+" · both opening posts · indexed "+format(index.indexed_at);
      return index;
    })();
    try { return await pending; } finally { pending=null; }
  }
  function linkFor(r) { return original + r[0] + (r[4]==="opening"?"":"#issuecomment-"+r[1]); }
  function resultCard(r) {
    const item=el("article","ra-disc-card ra-ds-result");
    const top=el("div","ra-disc-card-head");
    const identity=el("div","ra-disc-identity");
    identity.append(el("strong","",r[2]),el("span","ra-disc-time",format(r[3])+" · "+(r[4]==="opening"?"Opening post":"Comment #"+r[1])));
    const part=el("span","ra-ds-thread","Part "+(r[0]===284?"2 · Active":"1 · Historical"));
    top.append(identity,part);
    const actions=el("div","ra-ds-actions");
    const open=el("button","","Read matching message");open.type="button";
    const source=el("a","ra-disc-original","Original on GitHub ↗");
    source.href=linkFor(r);source.target="_blank";source.rel="noopener noreferrer";
    actions.append(open,source);
    const content=el("div","ra-ds-preview");content.hidden=true;
    let loaded=false;
    open.addEventListener("click",async()=>{
      if (loaded) { content.hidden=!content.hidden; open.textContent=content.hidden?"Read matching message":"Hide message"; return; }
      open.disabled=true;content.hidden=false;content.textContent="Loading original public message…";
      try {
        const endpoint=r[4]==="opening"?"/pulls/"+r[0]:"/issues/comments/"+r[1];
        const response=await fetch(api+endpoint,{credentials:"omit",referrerPolicy:"no-referrer",headers:{"Accept":"application/vnd.github+json"}});
        if (!response.ok) throw Error("GitHub returned HTTP "+response.status);
        const body=await response.json();
        if (body.id!==r[1] || body.html_url!==linkFor(r)) throw Error("Unexpected source message");
        content.replaceChildren(el("pre","ra-disc-body",(r[4]==="opening"&&typeof body.title==="string"?body.title+"\n\n":"")+(typeof body.body==="string"?body.body:"(No text)")));
        loaded=true;open.textContent="Hide message";
      } catch (e) { content.textContent=e.message+". Read the original on GitHub above."; open.textContent="Retry original message"; }
      finally { open.disabled=false; }
    });
    item.append(top,actions,content);
    return item;
  }
  function draw() {
    const count=matches.length,max=Math.max(1,Math.ceil(count/size));
    page=Math.max(1,Math.min(page,max));
    results.replaceChildren();
    for (const r of matches.slice((page-1)*size,page*size)) results.append(resultCard(r));
    if (!count) results.append(el("p","ra-disc-empty","No matching messages in the indexed discussion. Try fewer or different words."));
    paging.textContent=count?"Showing "+((page-1)*size+1).toLocaleString()+"–"+Math.min(page*size,count).toLocaleString()+" of "+count.toLocaleString():"";
    prev.disabled=page<=1;next.disabled=page>=max;
  }
  async function search() {
    const token=++generation;
    const query=input.value.trim();
    const terms=words(query);
    if (!terms.length) {matches=[];results.replaceChildren();paging.textContent="";prev.disabled=next.disabled=true;status.textContent="Enter a word, several words, author, or comment ID to search both threads.";return;}
    if (terms.length>30) {status.textContent="Please use 30 words or fewer.";return;}
    status.textContent="Searching the complete cross-thread index…";results.replaceChildren();prev.disabled=next.disabled=true;paging.textContent="";
    try {
      const data=await getIndex();
      const keys=await Promise.all(terms.map(key));
      if(token!==generation)return;
      const lists=keys.map(k=>Array.isArray(data.postings[k])?data.postings[k]:[]).sort((a,b)=>a.length-b.length);
      let found=lists[0];
      for(const list of lists.slice(1)) {const set=new Set(list);found=found.filter(i=>set.has(i));}
      const wanted=Number(scope.value);
      matches=found.filter(i=>Number.isSafeInteger(i)&&i>=0&&i<data.records.length).map(i=>data.records[i])
        .filter(r=>!allowed.has(wanted)||r[0]===wanted).sort((a,b)=>Date.parse(b[3])-Date.parse(a[3])||b[1]-a[1]);
      const n1=matches.filter(r=>r[0]===111).length;
      status.textContent=matches.length.toLocaleString()+" matching "+(matches.length===1?"message":"messages")+" · Part 2: "+(matches.length-n1).toLocaleString()+" · Part 1: "+n1.toLocaleString();
      page=1;draw();
    } catch(e) {if(token!==generation)return;status.textContent=e.message+" The original conversation links remain available below.";results.replaceChildren();}
  }
  form.addEventListener("submit",e=>{e.preventDefault();search();});
  scope.addEventListener("change",()=>{if(input.value.trim())search();});
  prev.addEventListener("click",()=>{page--;draw();});
  next.addEventListener("click",()=>{page++;draw();});
  getIndex().catch(e=>{coverage.textContent=e.message+" You can still browse the original threads.";});
})();
