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
   const key=state==='unread'?priority:state
   counts[key]=(counts[key]||0)+1
   for(const i of locations){const doc=m.documents[i];if(!doc||seen.has(i)||doc[2]!==blob||doc[4].length||doc[5].length)throw Error('invalid inventory row');seen.add(i)}
   for(const i of matches){const doc=m.documents[i];if(!doc||doc[2]!==blob||!(doc[4].length||doc[5].length))throw Error('invalid direct-match row')}
  }
  if(seen.size!==m.documents.filter(x=>!x[4].length&&!x[5].length).length)throw Error('incomplete inventory crosswalk')
  const keys=['1','2','3','4','5','6','alias_only','review_supported','screened_historical']
  if(Object.keys(q.counts).length!==keys.length||keys.some(k=>q.counts[k]!==counts[k]))throw Error('incorrect group counts')
 }
 // Pin the scope of each receipt. Counts alone cannot distinguish a proof from
 // a supporting record with the same priority. Batch 30 also closes Batch 29.
 const stages=[
  {name:'archive-batch30',batch:30,base:'d5b778cc3ba3665aacf1db1a809696624ddac048',
   screen:[672,673,674,804,805,806,874,875,876,877,878,879,880,885,944,945,982,983,984],
   promote:[790,793,796,799,802],review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7934384450'},
  {name:'archive-batch30-review',batch:30,promote:[673,805,874,876,879],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7934891243',screening:'33b4a92e187a813e2dd10971d4a3dad77a9c9be8'},
  {name:'archive-batch31',batch:31,base:'113c7172daae78df55cf6d08d50a7a0690bb5c80',
   screen:[675,676,677,678,679,680,682,683,684,686,687,688,689,690,691,692,693,886,887,888,889,890,891]},
  {name:'archive-batch31-review',batch:31,promote:[677,679,684,686,689,692],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7937600404',screening:'1632f3e16928d30dc26dd029ec2c8fbc5ff88041'},
  {name:'archive-batch32',batch:32,base:'f7218d2c59a68550a414838574eb90c909d94c1d',
   screen:[681,881,882,883,884,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010]},
  {name:'archive-batch32-review',batch:32,promote:[1006,1007,1009,881,882,884],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7938317418',screening:'975a5ce4677cbfc1a06d4b3c3e40a5fa7bed58f7'},
  {name:'archive-batch33',batch:33,base:'8f2b9cc30481196fb761b77976c7d9ea0a0d42eb',
   screen:[3588,3589,3591,3592,3593,3594,3595,3597,3598,3599,3600,3602,3603,3604,3605,3607,3608,3609,3610,3611,3613,3614,3615,3616,3617,3619,3620]},
  {name:'archive-batch33-review',batch:33,promote:[3592,3598,3603,3608,3614,3620],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7939227973',screening:'0f1347c0736ff6b871e7d82495c9052d9d22515e'},
  {name:'archive-batch34',batch:34,base:'6be4bfb6cbe49f8e4bf831b6ed4f8919b2bb831d',
   screen:[3621,3622,3623,3625,3626,3627,3628,3629,3631,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652]},
  {name:'archive-batch34-review',batch:34,promote:[3626,3632,3639,3646,3652],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7954022745',screening:'dec163512329d7924d00f0e905e7ebf861c018fe'},
  {name:'archive-batch35',batch:35,base:'5dd3ae33b9810849f2b2d28c5ce07b832c4f48be',
   screen:[3653,3654,3655,3656,3657,3658,3659,3660,3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3681]},
  {name:'archive-batch35-review',batch:35,promote:[3661,3664,3665],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7957222983',screening:'031823167ec31dca56bd8c5aa0e92840736e6206'},
  {name:'archive-batch36',batch:36,base:'2b6139f4920f9fa6bd54618377b5368f17b2588c',
   screen:[3682,3683,3685,3687,3688,3689,3690,3691,3692,3694,3695,3698,3699,3700,3701,3703,3705,3706,3707,3708,3711,3712,3713,3716,3717,3718,3719,3720,3722,3723]},
  {name:'archive-batch36-review',batch:36,promote:[3685,3689,3691,3692,3717],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7958968263',screening:'72aab161aef419f3787d0bf3954474e08db1c7f4'},
  {name:'archive-batch37',batch:37,base:'c8d4ea76b4797147b1bd637a1f875f38ade870ce',
   screen:[3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300,3301,3302,3303,3304,3305,3306,3307]},
  {name:'archive-batch37-review',batch:37,promote:[3286,3287,3294,3298,3299,3303],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7962708738',screening:'248bfa0db122c17e8787551ddde27da9d348ae8e'}
 ]
 function applyStage(q,byBlob,stage,receipt){
  const screen=new Set(stage.screen),promote=new Set(stage.promote)
  if(receipt?.batch!==stage.batch||!Array.isArray(receipt.changes)||receipt.changes.length!==screen.size+promote.size||
     JSON.stringify(receipt.columns)!=='["row","blob","previous","current"]'||
     receipt.base_blob!==stage.base||receipt.review!==stage.review||receipt.screening_blob!==stage.screening)
   throw Error('missing or incorrect receipt '+stage.name)
  for(const change of receipt.changes){
   if(!Array.isArray(change)||change.length!==4)throw Error('invalid source entry')
   const [row,blob,prior,current]=change,group=byBlob.get(blob)
   if(!group||group[1].length!==1||group[1][0]!==row||group[3]!==prior)
    throw Error('source mismatch')
   const screening=prior==='unread'&&current==='screened_historical'&&screen.delete(row)
   const reviewed=prior==='screened_historical'&&current==='review_supported'&&promote.delete(row)
   if(!screening&&!reviewed)throw Error('unexpected disposition')
   q.counts[screening?group[4]:prior]--
   q.counts[current]++
   group[3]=current
  }
  if(Object.keys(q.counts).length!==Object.keys(receipt.counts).length||
     Object.keys(q.counts).some(k=>q.counts[k]!==receipt.counts[k]))throw Error('incorrect receipt counts')
 }
 const optional=name=>get(name).catch(()=>null)
 Promise.all([get('research-coverage'),get('research-documents'),get('progress'),get('claim-evidence'),get('bot_comms'),
  optional('archive-reconciliation-status'),...stages.map(stage=>optional(stage.name))]).then(([d,m,p,c,b,q,...receipts])=>{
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
  const byBlob=new Map(q.groups.map(group=>[group[0],group]))
  stages.forEach((stage,i)=>applyStage(q,byBlob,stage,receipts[i]))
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
