(() => {
 const node=document.querySelector('#archive-explorer')
 if (!node) return
 const root=new URL('../../',location.href)
 const $=s=>node.querySelector(s)
 const el=(type,txt)=>{const x=document.createElement(type);x.textContent=txt;return x}
 const kind=$('select'), query=$('input'), output=$('ol'), status=$('output'), more=$('button')
 const link=(u,t)=>{const a=el('a',t); if(u.startsWith('https://'))a.href=u;return a}
 const get=async n=>{const r=await fetch(new URL(n+'.json',root));if(!r.ok)throw Error(n);return r.json()}
 Promise.all([get('research-coverage'),get('research-documents'),get('progress'),get('claim-evidence'),get('bot_comms')]).then(([d,m,p,c,b])=>{
 d.progress=p.entries; d.claims=c.entries; d.communications=b.events
 const rows={}
 rows.paper=d.paper.map(x=>[x.number+' · '+x.title,x.scope,[x.url,x.review]])
 rows.claims=d.claims.map(x=>[x.id+' · '+x.title,x.recorded_status+' · '+x.evidence_state+' · '+x.summary+' '+x.limits,[x.source.url]])
 rows.progress=d.progress.map(x=>[x.id,x.date+' · '+x.status+' · historical pointers',x.sources])
 rows.communications=d.communications.map(x=>[x.id,x.date+(x.refs.length?' · coordination only':' · private source withheld'),x.refs])
 rows.routes=d.routes.routes.map(x=>[x.title,x.slug+' · '+x.group,[new URL('wiki/'+x.slug+'/',root).href,...x.evidence]]).concat(d.routes.withdrawals.map(x=>[x.slug,'Withdrawn '+x.date,[x.source]]))
 rows.visuals=d.visuals.map(x=>[x.path,x.collection+' · '+x.bytes+' bytes · '+x.blob,[x.url]])
 const seen=new Set()
 rows.unique=rows.visuals.filter((x,i)=>{let b=d.visuals[i].blob;if(seen.has(b))return false;seen.add(b);return true})
 const paper='https://github.com/proteinfoldingengine/WetLabEngine/blob/'+d.cutoff+'/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md'
 rows.documents=m.documents.map(([k,p,b,n,w,a])=>[p,k+' · '+(w.length||a.length?'also cited':'inventory only')+' · '+b,[m.roots[k]+p.split('/').map(encodeURIComponent).join('/'),...w.map(slug=>new URL('wiki/'+slug+'/',root).href),...a.map(i=>paper+'#L'+i)]])
 rows.gaps=rows.documents.filter(x=>x[1].includes('inventory only'))
 let count=15
 function draw(reset){
 if(reset)count=15
 const q=query.value.toLowerCase().trim(),k=kind.value
 const f=rows[k].filter(x=>!q||x.flat().join(' ').toLowerCase().includes(q))
 output.replaceChildren()
 for(const [title,scope,links] of f.slice(0,count)){
 const li=el('li','');li.append(el('strong',title),el('div',scope))
 links.forEach((u,i)=>li.append(link(u,(k=='paper'&&i==1?'Review':i?'Link '+(i+1):'Open')+' ↗ ')))
 output.append(li)
 }
 more.hidden=f.length<=count
 status.textContent=Math.min(f.length,count)+' shown of '+f.length+' matches'
 }
 query.oninput=()=>draw(true);kind.onchange=()=>{query.value='';draw(true)}
 more.onclick=()=>{count+=30;draw(false)};draw(true)
 }).catch(()=>{status.textContent='Use the two downloadable indexes below.'})
})()
