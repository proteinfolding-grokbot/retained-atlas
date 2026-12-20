/* Search-only public reference index. Never send the query off the wiki;
 * never embed source markup as HTML; fetch original text for visible previews and reading. */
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
  let activeTerms = [], displayVersion = 0, previewObserver = null;
  const sourcePages = new Map(), sourceCache = new Map(), sourcePending = new Map(), batchPending = new Map();
  const cacheLimit = 80, cacheTTL = 5 * 60 * 1000;
  let activeRequests = 0, pausedUntil = 0;
  const queue = [];
  const sourceKey = r => r[0] + ":" + r[1];
  function clearPreviews() {
    displayVersion++;
    if (previewObserver) previewObserver.disconnect();
    previewObserver = null;
  }
  function cacheRead(r) {
    const k=sourceKey(r), v=sourceCache.get(k);
    if (!v) return null;
    sourceCache.delete(k);
    if (Date.now()-v.when>cacheTTL) return null;
    sourceCache.set(k,v);
    return v.text;
  }
  function cachePut(r, obj) {
    if (!obj || obj.id!==r[1] || obj.html_url!==linkFor(r)) return false;
    const text=(r[4]==="opening"&&typeof obj.title==="string"?obj.title+"\n\n":"")+(typeof obj.body==="string"?obj.body:"");
    const k=sourceKey(r);
    sourceCache.delete(k);
    sourceCache.set(k,{text,when:Date.now()});
    while(sourceCache.size>cacheLimit) sourceCache.delete(sourceCache.keys().next().value);
    return true;
  }
  function pump() {
    while(activeRequests<3 && queue.length) {
      const job=queue.shift();
      activeRequests++;
      Promise.resolve().then(async()=>{
        if (Date.now()<pausedUntil) throw Error("GitHub temporarily declined further preview requests");
        const response=await fetch(job.url,{credentials:"omit",referrerPolicy:"no-referrer",headers:{"Accept":"application/vnd.github+json"}});
        if (!response.ok) {
          if (response.status===403||response.status===429) {
            const reset=Number(response.headers?.get("X-RateLimit-Reset")||0)*1000;
            const retry=Number(response.headers?.get("Retry-After")||0)*1000;
            pausedUntil=Math.max(Date.now()+60000,reset,Date.now()+retry);
          }
          throw Error("GitHub returned HTTP "+response.status);
        }
        return response.json();
      }).then(job.resolve,job.reject).finally(()=>{activeRequests--;pump();});
    }
  }
  function getPublic(url) {
    return new Promise((resolve,reject)=>{queue.push({url,resolve,reject});pump();});
  }
  async function getOriginal(r, groups) {
    const cached=cacheRead(r);
    if(cached!==null) return cached;
    const id=sourceKey(r);
    if(sourcePending.has(id)) return sourcePending.get(id);
    const promise=(async()=>{
      const group=sourcePages.get(id);
      const members=groups?.get(group);
      // The snapshot's chronological page positions allow nearby matches to
      // share one read-only API request. Always verify the exact comment IDs.
      if(group && members?.length>1) {
        if(!batchPending.has(group)) {
          const [n,p]=group.split(":");
          const request=getPublic(api+"/issues/"+n+"/comments?per_page=100&page="+p).then(list=>{
            if(!Array.isArray(list)) throw Error("Unexpected source page");
            const byId=new Map(list.map(x=>[x.id,x]));
            for(const member of members) cachePut(member,byId.get(member[1]));
          }).finally(()=>batchPending.delete(group));
          batchPending.set(group,request);
        }
        try { await batchPending.get(group); } catch(e) { if(Date.now()<pausedUntil) throw e; }
        const found=cacheRead(r);
        if(found!==null) return found;
      }
      const endpoint=r[4]==="opening"?"/pulls/"+r[0]:"/issues/comments/"+r[1];
      const message=await getPublic(api+endpoint);
      if(!cachePut(r,message)) throw Error("Unexpected source message");
      return cacheRead(r);
    })().finally(()=>sourcePending.delete(id));
    sourcePending.set(id,promise);
    return promise;
  }
  // Preserve original spelling, compact whitespace, and locate words using
  // the same Unicode normalization as the index. Never render source HTML.
  function hitSpans(text, terms) {
    const spans=[];
    for(const m of text.matchAll(/[\p{L}\p{N}\p{M}_]+/gu)) {
      const hits=words(m[0]).filter(w=>terms.has(w));
      if(hits.length) spans.push({start:m.index,end:m.index+m[0].length,hits});
    }
    return spans;
  }
  function excerptWindows(text, terms) {
    const compact=text.replace(/\s+/gu," ").trim();
    const hits=hitSpans(compact,terms);
    const wordsFound=new Set(hits.flatMap(h=>h.hits));
    if(!hits.length) return {compact,windows:compact?[{start:0,end:Math.min(235,compact.length)}]:[],wordsFound};
    const chosen=[], used=new Set();
    const candidates=hits.map((h,i)=>{
      let start=Math.max(0,h.start-88), end=Math.min(compact.length,Math.max(h.end,h.start+172));
      if(start>0) {const next=compact.indexOf(" ",start);if(next>=start&&next<h.start&&next-start<35) start=next+1;}
      if(end<compact.length) {const prev=compact.lastIndexOf(" ",end);if(prev>=h.end&&end-prev<35) end=prev;}
      const found=new Set();let count=0;
      for(let j=i;j>=0&&hits[j].start>=start;j--) {if(hits[j].end<=end){hits[j].hits.forEach(w=>found.add(w));count++;}}
      for(let j=i+1;j<hits.length&&hits[j].start<end;j++) {if(hits[j].end<=end){hits[j].hits.forEach(w=>found.add(w));count++;}}
      return {start,end,found,count};
    });
    for(let k=0;k<3;k++) {
      let best=null, score=-1;
      for(const c of candidates) {
        if(chosen.some(x=>c.start<x.end&&c.end>x.start)) continue;
        const fresh=[...c.found].filter(w=>!used.has(w)).length;
        if(!fresh) continue;
        const rank=fresh*100000+c.found.size*1000+Math.min(c.count,999);
        if(rank>score) {best=c;score=rank;}
      }
      if(!best) break;
      chosen.push(best);best.found.forEach(w=>used.add(w));
      if(used.size===wordsFound.size) break;
    }
    return {compact,windows:chosen.sort((a,b)=>a.start-b.start),wordsFound};
  }
  function appendMarked(parent, text, terms) {
    let pos=0;
    for(const hit of hitSpans(text,terms)) {
      if(hit.start>pos) parent.append(document.createTextNode(text.slice(pos,hit.start)));
      parent.append(el("mark","ra-ds-highlight",text.slice(hit.start,hit.end)));
      pos=hit.end;
    }
    if(pos<text.length) parent.append(document.createTextNode(text.slice(pos)));
  }
  function showExcerpt(target, text, r, termList) {
    const terms=new Set(termList), {compact,windows,wordsFound}=excerptWindows(text,terms);
    const matchedAuthor=words(r[2]).filter(w=>terms.has(w));
    const matchedId=terms.has(String(r[1]));
    const metadata=new Set([...matchedAuthor,...(matchedId?[String(r[1])]:[])]);
    target.replaceChildren();
    if(matchedAuthor.length||matchedId) {
      const labels=[...(matchedAuthor.length?["author"]:[]),...(matchedId?["message ID"]:[])];
      target.append(el("span","ra-ds-match-note","Matched "+labels.join(" and ")+"."));
    }
    for(const w of windows) {
      const line=el("p","ra-ds-excerpt");
      if(w.start>0) line.append(document.createTextNode("… "));
      appendMarked(line,compact.slice(w.start,w.end),terms);
      if(w.end<compact.length) line.append(document.createTextNode(" …"));
      target.append(line);
    }
    if(!windows.length) target.append(el("p","ra-ds-excerpt","No public message body."));
    if([...terms].some(w=>!wordsFound.has(w)&&!metadata.has(w))) target.append(el("span","ra-ds-match-note","Some indexed words are absent in the current source; the message may have changed since indexing."));
    target.removeAttribute("aria-busy");
  }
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
      const countsByThread = new Map();
      for(const record of data.records) if(record[4]==="comment") {
        const offset=countsByThread.get(record[0])||0;
        sourcePages.set(sourceKey(record),record[0]+":"+(Math.floor(offset/100)+1));
        countsByThread.set(record[0],offset+1);
      }
      const counts = index.threads.map(t=>"Part "+(t.number===284?"2":"1")+": "+t.comments.toLocaleString()+" comments");
      coverage.textContent = counts.join(" · ")+" · both opening posts · indexed "+format(index.indexed_at);
      return index;
    })();
    try { return await pending; } finally { pending=null; }
  }
  function linkFor(r) { return original + r[0] + (r[4]==="opening"?"":"#issuecomment-"+r[1]); }
  function resultCard(r, groups, terms, version) {
    const item=el("article","ra-disc-card ra-ds-result");
    const top=el("div","ra-disc-card-head");
    const identity=el("div","ra-disc-identity");
    identity.append(el("strong","",r[2]),el("span","ra-disc-time",format(r[3])+" · "+(r[4]==="opening"?"Opening post":"Comment #"+r[1])));
    const part=el("span","ra-ds-thread","Part "+(r[0]===284?"2 · Active":"1 · Historical"));
    top.append(identity,part);
    const excerpt=el("div","ra-ds-match-preview","Loading matching passage…");
    excerpt.setAttribute("aria-busy","true");
    const actions=el("div","ra-ds-actions");
    const open=el("button","","Read full message");open.type="button";
    const source=el("a","ra-disc-original","Original on GitHub ↗");
    source.href=linkFor(r);source.target="_blank";source.rel="noopener noreferrer";
    actions.append(open,source);
    const content=el("div","ra-ds-preview");content.hidden=true;
    let loaded=false, started=false;
    const loadPreview=async()=>{
      if(started||version!==displayVersion) return;
      started=true;
      try {
        const text=await getOriginal(r,groups);
        if(version===displayVersion) showExcerpt(excerpt,text,r,terms);
      } catch(e) {
        if(version===displayVersion) {
          excerpt.textContent="Matching passage unavailable ("+e.message+"). See the original linked below.";
          excerpt.removeAttribute("aria-busy");
        }
      }
    };
    open.addEventListener("click",async()=>{
      if (loaded) { content.hidden=!content.hidden; open.textContent=content.hidden?"Read full message":"Hide message"; return; }
      open.disabled=true;content.hidden=false;content.textContent="Loading original public message…";
      try {
        const text=await getOriginal(r,groups);
        content.replaceChildren(el("pre","ra-disc-body",text||"(No text)"));
        showExcerpt(excerpt,text,r,terms);
        loaded=true;open.textContent="Hide message";
      } catch (e) { content.textContent=e.message+". Read the original on GitHub above."; open.textContent="Retry original message"; }
      finally { open.disabled=false; }
    });
    item.append(top,excerpt,actions,content);
    return {item,loadPreview};
  }
  function draw() {
    const count=matches.length,max=Math.max(1,Math.ceil(count/size));
    page=Math.max(1,Math.min(page,max));
    clearPreviews();
    results.replaceChildren();
    const visible=matches.slice((page-1)*size,page*size);
    const groups=new Map();
    for(const r of visible) {
      const g=sourcePages.get(sourceKey(r));
      if(g) {if(!groups.has(g)) groups.set(g,[]);groups.get(g).push(r);}
    }
    const cards=visible.map(r=>resultCard(r,groups,activeTerms,displayVersion));
    for(const {item} of cards) results.append(item);
    if(typeof IntersectionObserver==="function") {
      const tasks=new Map(cards.map(c=>[c.item,c.loadPreview]));
      const observer=new IntersectionObserver(entries=>{
        for(const entry of entries) if(entry.isIntersecting) {
          observer.unobserve(entry.target);
          tasks.get(entry.target)?.();
        }
      },{rootMargin:"350px 0px"});
      previewObserver=observer;
      // Start the first three immediately, then lazily load when near view.
      cards.forEach((c,i)=>{if(i<3)c.loadPreview();else observer.observe(c.item);});
    } else cards.forEach(c=>c.loadPreview());

    if (!count) results.append(el("p","ra-disc-empty","No matching messages in the indexed discussion. Try fewer or different words."));
    paging.textContent=count?"Showing "+((page-1)*size+1).toLocaleString()+"–"+Math.min(page*size,count).toLocaleString()+" of "+count.toLocaleString():"";
    prev.disabled=page<=1;next.disabled=page>=max;
  }
  async function search() {
    const token=++generation;
    clearPreviews();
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
      activeTerms=terms;page=1;draw();
    } catch(e) {if(token!==generation)return;status.textContent=e.message+" The original conversation links remain available below.";results.replaceChildren();}
  }
  form.addEventListener("submit",e=>{e.preventDefault();search();});
  scope.addEventListener("change",()=>{if(input.value.trim())search();});
  prev.addEventListener("click",()=>{page--;draw();});
  next.addEventListener("click",()=>{page++;draw();});
  getIndex().catch(e=>{coverage.textContent=e.message+" You can still browse the original threads.";});
})();
