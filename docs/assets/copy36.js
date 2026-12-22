// Batch 36. Compute both paths and their minimum covers from memberships.
(() => {
 'use strict'
 const letters='abcd'
 const floors=[1,1,2,2,2]
 const start=['abcd','d','ac','ab','bc']
 const copy=['1-a','1-d'], release=['5+a','5+d'], finish=['1-c','4+c','4+d']
 const orders=[[...copy,...release,...finish],[...release,...copy,...finish]]
 const subsets=Array.from({length:15},(_,i)=>Array.from(letters).filter((_,j)=>(i+1)&(1<<j)).join(''))
   .sort((a,b)=>a.length-b.length)
 function compute(rows,event){
   const cover=subsets.find(s=>rows.every(r=>Array.from(s).some(x=>r.includes(x))))
   if(!cover||rows.some((r,i)=>r.length<floors[i]))throw Error('invalid row')
   return {rows,event,cover}
 }
 function path(order){
   const states=[compute(start,'start')]
   for(const ev of order){
     const [row,op,x]=ev, i=Number(row)-1
     const a=states[states.length-1].rows.slice()
     if(a[i].includes(x)!==(op==='-'))throw Error('invalid edit')
     a[i]=op==='-'?a[i].replace(x,''):Array.from(a[i]+x).sort().join('')
     states.push(compute(a,ev))
   }
   return states
 }
 const paths=orders.map(path)
 if(typeof module!=='undefined'&&module.exports)module.exports={paths,orders,floors}
 if(typeof document==='undefined')return
 const root=document.getElementById('copy36')
 if(!root)return
 const sel=s=>root.querySelector(s)
 const node=(tag,cls,txt)=>{const t=document.createElement(tag);t.className=cls;t.textContent=txt;return t}
 let index=0
 function paint(){
   const board=sel('[data-board]')
   board.replaceChildren()
   for(let j=0;j<2;j++){
     const state=paths[j][index],{rows,event,cover}=state
     const panel=node('div','cp-panel','')
     panel.append(node('div','cp-title',j?'Release first':'Copy first'))
     const label=index?'Row '+event[0]+' '+(event[1]==='-'?'−':'+')+' '+event[2]:'Initial rows'
     panel.append(node('div','cp-event',label))
     rows.forEach((r,i)=>{
       const line=node('div','cp-row'+(Number(event[0])===i+1?' cp-change':''),'')
       line.append(node('span','cp-i',String(i+1)))
       for(const x of letters){
         const present=r.includes(x)
         line.append(node('span','cp-cell'+(present?(cover.includes(x)?' cp-use':' cp-have'):''),present?x:'·'))
       }
       line.setAttribute('aria-label','Row '+(i+1)+' holds '+r)
       panel.append(line)
     })
     panel.append(node('div','cp-min'+(cover.length<3?' cp-low':''),'Minimum '+cover.length))
     panel.append(node('div','cp-set','Cover '+Array.from(cover).join(' ')))
     board.append(panel)
   }
   sel('[data-step]').textContent='Step '+index+' of 7'
   for(const key of ['back','reset'])sel('[data-'+key+']').disabled=index===0
   for(const key of ['next','end'])sel('[data-'+key+']').disabled=index===7
   const why=['Both need three labels. Advance one step to see the difference.',
     'On the right, a now meets all three bottom rows. Together a and d meet every row.',
     'On the left, rows 1 and 5 now hold the same pair. On the right, a and d still suffice.',
     'The right first row still contains d. That keeps the two-label cover available for one more step.',
     'The two orders meet again. Row 1 now holds b and c, so a and d no longer cover everything.',
     'Row 1 keeps b alone. Three disjoint rows now force the minimum.',
     'Even as row 4 grows, rows 1, 2 and 3 still need three labels.',
     'Same endpoint. Releasing first lowered the minimum for three steps. Copying first kept it at three.']
   sel('output').textContent='Copy first '+paths[0][index].cover.length+' · Release first '+paths[1][index].cover.length+'. '+why[index]
 }
 function jump(n){index=Math.min(7,Math.max(0,n));paint()}
 sel('[data-reset]').onclick=()=>jump(0)
 sel('[data-back]').onclick=()=>jump(index-1)
 sel('[data-next]').onclick=()=>jump(index+1)
 sel('[data-end]').onclick=()=>jump(7)
 paint()
 root.hidden=false
})()
