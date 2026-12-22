// Archive Batch 35. Every row is a fork. Each mask describes one leaf.
(() => {
 'use strict'
 const start = [1,2,2,4,1,4]
 const swap = start.map((x,i)=>start[i^1])
 const pair = start.map((x,i)=>x|swap[i])
 const pop = x=>(x&1)+((x>>1)&1)+((x>>2)&1)
 const delta = (a,b)=>a.reduce((s,x,i)=>s+pop(x^b[i]),0)
 const loss = a=>[0,2,4].filter(i=>a[i]&a[i+1]).length
 const matches = a=>a.filter((x,i)=>x===start[i]).length
 const ordered = [start]
 for (const i of [0,2,4]){
   for (const [j,v] of [[i,pair],[i+1,pair],[i,swap],[i+1,swap]]){
     const next = ordered[ordered.length-1].slice()
     next[j]=v[j]
     ordered.push(next)
   }
 }
 const routes={together:[start,swap],relaxed:[start,pair,swap],ordered}
 const labels=x=>[1,2,4].filter(b=>x&b).map(b=>({1:'a',2:'b',4:'c'})[b]).join('')
 if (typeof module!=='undefined' && module.exports) module.exports={routes,delta,loss,matches,labels}
 if (typeof document==='undefined') return
 const root=document.getElementById('triangle35')
 if (!root) return
 const sel=s=>root.querySelector(s),pick=sel('select'),next=sel('[data-next]'),prior=sel('[data-back]')
 const canvas=sel('svg'),out=sel('output'),history=sel('input')
 const ink={a:'#81dcff',b:'#f9cc80',c:'#b1edc4'}
 const hint={
   together:'Every branch exchanges its two labels in one step. All three forks remain disjoint.',
   relaxed:'First give each leaf both labels. Then remove its original one. All three forks can overlap at once.',
   ordered:'A supplied order chooses one leaf at a time. Only one fork ever needs overlapping leaves.'
 }
 let step=0
 function draw(tag,attrs,content=''){
   const el=document.createElementNS(canvas.namespaceURI,tag)
   for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v)
   el.textContent=content
   canvas.append(el)
 }
 const text=(x,y,t,size=13,color='#ecf4ff',weight=550)=>draw('text',{x,y,fill:color,'font-size':size,'text-anchor':'middle','font-weight':weight},t)
 function cards(x,y,mask){
   const values=labels(mask)
   Array.from(values).forEach((l,i)=>{
     const pos=x+21*(i-(values.length-1)/2)
     draw('rect',{x:pos-9,y:y-14,width:18,height:24,rx:5,fill:ink[l]})
     text(pos,y+3,l,16,'#0b2235',700)
   })
 }
 function show(){
   const route=routes[pick.value],a=route[step],prev=route[Math.max(0,step-1)]
   canvas.replaceChildren()
   const line=(d,color='#6c91ad')=>draw('path',{d,fill:'none',stroke:color,'stroke-width':1.8})
   line('M180 36 V47 H62 V61 M180 47 V61 M180 47 H298 V61')
   cards(180,23,7)
   for(let j=0;j<3;j++){
     const x=62+j*118, shared=a[2*j]&a[2*j+1]
     line('M'+x+' 86 v13 h-26 v13 M'+x+' 99 h26 v13',shared?'#ffac89':undefined)
     cards(x,75,pair[2*j])
     for(let k=0;k<2;k++){
       const i=2*j+k, px=x+(k?26:-26),changed=prev[i]!==a[i]
       draw('rect',{x:px-24,y:112,width:48,height:38,rx:8,fill:'#203856',stroke:changed?'#ffe9a5':'#496685','stroke-width':changed?2.5:1})
       cards(px,133,a[i])
       if(history.checked)text(px,170,'was '+labels(start[i]),12,a[i]===start[i]?'#b2c5dd':'#ffddac')
     }
     text(x,196,shared?'Overlap':'Disjoint',13,shared?'#ffb395':'#bdebd4')
   }
   const aligned=history.checked?matches(a)+' of 6 positions match their initial labels.':'Only the present labels are shown.'
   const desc=[0,2,4].map(i=>labels(pair[i])+' holds '+labels(a[i])+' and '+labels(a[i+1])).join('. ')
   canvas.setAttribute('aria-label',desc+'. '+aligned)
   sel('[data-hint]').textContent=hint[pick.value]
   sel('[data-step]').textContent='Step '+step+' of '+(route.length-1)
   prior.disabled=step===0
   next.disabled=step===route.length-1
   const count=delta(prev,a)
   const ending=next.disabled?' Each pair has reversed. Exchanging sibling positions matches the start.':''
   out.textContent=count+' membership '+(count===1?'change':'changes')+' this step. '+loss(a)+' of 3 forks overlap. '+aligned+ending
 }
 pick.onchange=()=>{step=0;show()}
 next.onclick=()=>{step++;show()}
 prior.onclick=()=>{step--;show()}
 history.onchange=show
 sel('[data-end]').onclick=()=>{step=routes[pick.value].length-1;show()}
 sel('[data-reset]').onclick=()=>{step=0;show()}
 show()
 root.hidden=false
})()
