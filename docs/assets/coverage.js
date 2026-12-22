(() => {
 const node=document.querySelector('#archive-explorer')
 if (!node) return
 const root=new URL('../../',location.href)
 const $=s=>node.querySelector(s)
 const el=(type,txt)=>{const x=document.createElement(type);x.textContent=txt;return x}
 const kind=$('select'), query=$('input'), output=$('ol'), status=$('output'), more=$('button')
 // Source references are relative to docs/wiki, not the published explorer URL.
 const wiki=slug=>new URL(slug==='index'?'wiki/':'wiki/'+slug+'/',root).href
 function evidence(u){
  if(/^[a-z0-9-]+\.md$/.test(u))return wiki(u.slice(0,-3))
  if(u==='../recovered-routes.json')return new URL('recovered-routes.json',root).href
  return u
 }
 function visualLinks(u){
  // Preserve the exact revision and the encoded file path, even for large films.
  const match=u.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/([0-9a-f]{40}\/[^?#\s]+)$/)
  return match?['https://raw.githubusercontent.com/'+match[1]+'/'+match[2],u]:[u]
 }
 function link(u,t){
  if(typeof u!=='string'||!(u.startsWith('https://')||u.startsWith(root.href)))return el('span','Source unavailable')
  const a=el('a',t); a.href=u; return a
 }
 const get=async n=>{const r=await fetch(new URL(n+'.json',root));if(!r.ok)throw Error(n);return r.json()}
 const dispositionNames={review_supported:'Fresh direct independent review (bounded scope)',screened_historical:'Coordinator historical screening (not individually recertified)',unread:'Awaiting scientific screening',alias_only:'Same blob as directly path-matched content; not a review'}
 const queueChecks=(m,q)=>{
  const seen=new Set(), groups=new Set(), counts={}
  for(const [blob,locations,matches,state,priority] of q.groups){
   if(groups.has(blob)||!Object.hasOwn(dispositionNames,state)||!locations.length)throw Error('invalid status snapshot')
   groups.add(blob)
   if(state==='alias_only'&&!matches.length)throw Error('missing alias match')
   counts[state]=(counts[state]||0)+1
   for(const i of locations){const doc=m.documents[i];if(!doc||seen.has(i)||doc[2]!==blob||doc[4].length||doc[5].length)throw Error('invalid inventory row');seen.add(i)}
   for(const i of matches){const doc=m.documents[i];if(!doc||doc[2]!==blob||!(doc[4].length||doc[5].length))throw Error('invalid direct-match row')}
  }
  if(seen.size!==m.documents.filter(x=>!x[4].length&&!x[5].length).length)throw Error('incomplete inventory crosswalk')
  for(const state of Object.keys(dispositionNames)){const expected=state==='unread'?Object.entries(q.counts).filter(([k])=>/^[1-6]$/.test(k)).reduce((s,[k,v])=>s+v,0):(q.counts[state]||0);if((counts[state]||0)!==expected)throw Error('incorrect group counts')}
 }
 Promise.all([get('research-coverage'),get('research-documents'),get('progress'),get('claim-evidence'),get('bot_comms'),get('archive-reconciliation-status').catch(()=>null),get('archive-batch30').catch(()=>null),get('archive-batch30-review').catch(()=>null)]).then(([d,m,p,c,b,q,delta,disposition])=>{
 d.progress=p.entries; d.claims=c.entries; d.communications=b.events
 const rows={}
 // Keep the exact cited edition and offer the authors' open copy alongside it.
 const preprints={
  'https://doi.org/10.1103/PhysRevA.89.022336':'1306.4683',
  'https://doi.org/10.1103/PhysRevLett.92.060402':'quant-ph/0308043',
  'https://faculty.sites.iastate.edu/ytpoon/files/inline-files/GNR%20of%20set%20of%20matrices%20LAA_1.pdf':'1805.00602'
 }
 rows.paper=d.paper.map(x=>[x.number+' · '+x.title,x.scope,
    [x.url,x.review,...(preprints[x.url]?['https://arxiv.org/abs/'+preprints[x.url]]:[])]])
 rows.claims=d.claims.map(x=>[x.id+' · '+x.title,x.recorded_status+' · '+x.evidence_state+' · '+x.summary+' '+x.limits,[x.source.url]])
 rows.progress=d.progress.map(x=>[x.id,x.date+' · '+x.status+' · historical pointers',[x.url,...x.sources]])
 rows.communications=d.communications.map(x=>[x.id,x.date+(x.refs.length?' · coordination only':' · private source withheld'),x.refs])
 rows.routes=d.routes.routes.map(x=>[x.title,x.slug+' · '+x.group,[wiki(x.slug),...x.evidence.map(evidence)]]).concat(d.routes.withdrawals.map(x=>[x.slug,'Withdrawn '+x.date,[x.source]]))
 rows.visuals=d.visuals.map(x=>[x.path,x.collection+' · '+x.bytes+' bytes · '+x.blob,visualLinks(x.url)])
 const seen=new Set()
 rows.unique=rows.visuals.filter((x,i)=>{let b=d.visuals[i].blob;if(seen.has(b))return false;seen.add(b);return true})
 const paper='https://github.com/proteinfoldingengine/WetLabEngine/blob/'+d.cutoff+'/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md'
 rows.documents=m.documents.map(([k,p,b,n,w,a])=>[p,k+' · '+(w.length||a.length?'also cited':'inventory only')+' · '+b,[m.roots[k]+p.split('/').map(encodeURIComponent).join('/'),...w.map(wiki),...a.map(i=>paper+'#L'+i)]])
 rows.gaps=rows.documents.filter(x=>x[1].includes('inventory only'))
 const queueKinds=['groups','direct','coordinator','unread','aliases']
 try {
  if(!q)throw Error('missing status snapshot')
  queueChecks(m,q)
  // The published baseline stays immutable. Only join reviewed changes by
  // the exact inventory row, immutable blob and previously recorded status.
  if(delta?.batch!==30 || delta.changes.length!==24)throw Error('missing Batch 30 dispositions')
  const byBlob=new Map(q.groups.map(group=>[group[0],group]))
  const checked=new Set()
  for(const [row,blob,prior,current] of delta.changes){
   const group=byBlob.get(blob)
   if(checked.has(row)||!group||group[1].length!==1||group[1][0]!==row||group[3]!==prior)
    throw Error('Batch 30 source mismatch')
   if(!((prior==='unread'&&current==='screened_historical')||
        (prior==='screened_historical'&&current==='review_supported')))
    throw Error('unexpected disposition')
   checked.add(row)
   q.counts[prior==='unread'?group[4]:prior]--
   q.counts[current]++
   group[3]=current
  }
  if(Object.keys(q.counts).some(k=>q.counts[k]!==delta.counts[k]))throw Error('count mismatch')
  queueChecks(m,q)
  if(disposition?.batch!==30||disposition.changes.length!==5||disposition.review!=="https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7934891243")
   throw Error('missing or incorrect review receipt')
  for(const [row,blob,prior,current] of disposition.changes){
   const group=byBlob.get(blob)
   if(!checked.has(row)||group?.[1][0]!==row||prior!=='screened_historical'||group[3]!==prior||current!=='review_supported')
    throw Error('review source mismatch')
   group[3]=current
   q.counts[prior]--
   q.counts[current]++
  }
  if(Object.keys(q.counts).some(k=>q.counts[k]!==disposition.counts[k]))throw Error('incorrect reviewed counts')
  queueChecks(m,q)
  rows.groups=[];rows.direct=[];rows.coordinator=[];rows.unread=[];rows.aliases=[]
  const kindByStatus={review_supported:'direct',screened_historical:'coordinator',unread:'unread',alias_only:'aliases'}
  const byRow=new Map()
  for(const [blob,locations,matches,state,priority] of q.groups){
   const label=dispositionNames[state],doc=rows.documents[locations[0]]
   const scope=label+' · '+locations.length+' unmatched '+(locations.length===1?'location':'locations')+' · '+blob+(state==='unread'?' · triage priority '+priority:'')
   const links=[...locations,...matches].map(i=>rows.documents[i][2][0])
   const titles=locations.map(i=>rows.documents[i][0])
   const item=[titles[0],scope,links,titles.join(' ')]
   rows.groups.push(item);rows[kindByStatus[state]].push(item)
   for(const i of locations)byRow.set(i,label+(state==='unread'?' · triage priority '+priority:''))
  }
  rows.documents=rows.documents.map((x,i)=>[x[0],x[1]+' · '+(byRow.get(i)||'Direct path match; review status not inferred'),x[2]])
  rows.gaps=rows.documents.filter((x,i)=>byRow.has(i))
 } catch(e) {
  for(const k of queueKinds){const option=kind.querySelector('option[value="'+k+'"]');if(option)option.disabled=true}
  const warning=node.querySelector('[data-status-warning]');if(warning)warning.hidden=false
 }

 let count=15
 function draw(reset){
 if(reset)count=15
 const q=query.value.toLowerCase().trim(),k=kind.value
 const f=(rows[k]||[]).filter(x=>!q||x.flat().join(' ').toLowerCase().includes(q))
 output.replaceChildren()
 for(const [title,scope,links] of f.slice(0,count)){
 const li=el('li','');li.append(el('strong',title),el('div',scope))
 links.forEach((u,i)=>{
  let label=i?'Link '+(i+1):'Open'
  if(k==='progress')label=i?'Source '+i:'View record'
  if(k==='paper'&&i===1)label='Review'
  if(k==='paper'&&i===2)label='Open preprint'
  if((k==='visuals'||k==='unique')&&links.length===2)label=i?'GitHub source':'Open original'
  li.append(link(u,label+' ↗ '))
  if(['progress','communications','claims','routes','paper'].includes(k)&&(/\/(?:THREAD\.md|RESULTS\.json)(?:#.*)?$/.test(u)||/\.(?:zip|mp4|npz|docx|pdf)$/i.test(u))){
   const [raw,source]=visualLinks(u.split('#')[0])
   if(source)li.append(link(raw,'Original file ↗ '))
  }
 })
 output.append(li)
 }
 more.hidden=f.length<=count
 status.textContent=Math.min(f.length,count)+' shown of '+f.length+' '+(queueKinds.includes(k)?'identity groups':'matches')
 }
 query.oninput=()=>draw(true);kind.onchange=()=>{query.value='';draw(true)}
 more.onclick=()=>{count+=30;draw(false)};draw(true)
 }).catch(()=>{status.textContent='Use the two downloadable indexes below.'})
})()
