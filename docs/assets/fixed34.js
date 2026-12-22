// Batch 34. The root, side leaf, center and two lower leaves have indices 0…4.
(() => {
 'use strict'
 const root = typeof document !== 'undefined' && document.getElementById('fixed-leaf-demo')
 if (!root && typeof module === 'undefined') return
 const start = ['abc','a','bc','b','c']
 const edits = {center:[2,'a'],'side-b':[1,'b'],'side-c':[1,'c'],'lower-b':[3,'c'],'lower-c':[4,'b']}
 const twin = c => ({a:'a',b:'c',c:'b'})[c]
 const mirror = x => [0,1,2,4,3].map(i=>[...x[i]].map(twin).sort().join(''))
 const touch = (x,y) => [...x].some(c=>y.includes(c)) ? 1 : 2
 const profile = x => [touch(x[1],x[2]),touch(x[3],x[4])]
 const same = (x,y) => x.join('/')===y.join('/')
 const states = {start}
 for (const [name,[i,label]] of Object.entries(edits)) {
   const x=start.slice()
   x[i]=[...x[i],label].sort().join('')
   states[name]=x
 }
 const partners={}
 for (const name of Object.keys(edits)) {
   const image=mirror(states[name])
   partners[name]=Object.keys(edits).find(other=>same(states[other],image))
   if(!partners[name]) throw Error('Missing symmetry partner')
 }
 const paired=start.slice()
 for (const i of [3,4]) paired[i]=[...start[3],...start[4]].sort().join('')
 states.paired=paired
 states.finish=paired.map((s,i)=>i<3?s:s.replace(start[i],''))
 if (!root) { module.exports={states,partners,profile,mirror}; return }

 const get=q=>root.querySelector(q), select=get('select'), status=get('output')
 const flip=get('[data-flip]'), undo=get('[data-next]'), finish=get('[data-finish]')
 const alt=get('[data-alt]')
 const labels=['Root','Side leaf','Center','Lower 1','Lower 2']
 const coords=[[139,38],[60,123],[218,123],[157,209],[273,209]]
 const ink={a:'#8ed5ff',b:'#b1ecb8',c:'#edc4ff'}
 const board=get('[data-tree]')
 root.style.cssText='border:1px solid #899caf77;border-radius:.55rem;padding:.65rem;margin:1em auto;max-width:28rem;font-size:.77rem;line-height:1.45'
 board.style.cssText='background:#102038;border-radius:.45rem;margin:.5rem 0'
 root.querySelector('label').style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;font-weight:600'
 select.style.flex='1 1 10rem'
 for (const row of root.querySelectorAll('[data-controls]')) row.style.cssText='display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.48rem'
 for (const el of root.querySelectorAll('button,select')) {
   el.style.cssText+=';padding:.35rem .45rem;max-width:100%;min-height:2.2rem;cursor:pointer;background:var(--md-default-bg-color);color:inherit;border:1px solid #899caf99;border-radius:.32rem;font-size:.72rem'
 }
 status.style.cssText='display:block;min-height:3em'
 alt.style.cssText='margin-top:.65rem;padding-top:.55rem;border-top:1px solid #899caf77'
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 330 250')
 svg.setAttribute('role','img')
 svg.style.cssText='display:block;width:100%;height:auto;max-width:21rem;margin:auto'
 board.append(svg)
 function node(tag,attrs,value=''){
   const e=document.createElementNS(svg.namespaceURI,tag)
   for(const [k,v] of Object.entries(attrs)) e.setAttribute(k,v)
   e.textContent=value
   svg.append(e)
 }
 function draw(name) {
   const x=states[name], q=profile(x)
   const changed=edits[name]?[edits[name][0]]:name==='start'?[]:[3,4]
   svg.setAttribute('aria-label',x.map((s,i)=>labels[i]+' holds '+[...s].join(', ')).join('. ')+'. Root q '+q[0]+'. Center q '+q[1]+'.')
   svg.replaceChildren()
   for (const [i,j] of [[0,1],[0,2],[2,3],[2,4]]) {
     const [x1,y1]=coords[i],[x2,y2]=coords[j]
     node('path',{d:'M'+x1+' '+(y1+29)+' V'+(y1+43)+' H'+x2+' V'+(y2-29),fill:'none',stroke:'#809fbd','stroke-width':2})
   }
   coords.forEach(([cx,cy],i)=>{
     const mark=changed.includes(i)
     node('rect',{x:cx-50,y:cy-30,width:100,height:60,rx:9,fill:'#203754',stroke:mark?'#ffcc70':'#577594','stroke-width':mark?3:1})
     const title=labels[i]+(i===0?' · q '+q[0]:i===2?' · q '+q[1]:'')
     node('text',{x:cx,y:cy-9,fill:'#f1f7ff','text-anchor':'middle','font-size':14},title)
     Array.from(x[i]).forEach((c,j)=>{
       const px=cx+27*(j-(x[i].length-1)/2)
       node('rect',{x:px-11,y:cy-2,width:22,height:24,rx:5,fill:ink[c]})
       node('text',{x:px,y:cy+16,fill:'#11233b','font-size':18,'font-weight':700,'text-anchor':'middle'},c)
     })
   })
 }
 function show(name,action='') {
   select.value=name
   draw(name)
   const center=name==='center', other=edits[name]&&!center
   flip.disabled=!edits[name]
   undo.disabled=!center
   finish.disabled=name!=='paired'
   for(const b of [flip,undo,finish]) {
     b.style.opacity=b.disabled?'.55':'1'
     b.style.cursor=b.disabled?'default':'pointer'
   }
   const description=other?'This edit trades places with another. Its partner is “'+select.querySelector('[value="'+partners[name]+'"]').textContent+'”.':{
     start:'Five single edits are possible. Choose one to see its effect.',
     center:'Only one first edit stays fixed. The next fixed edit undoes it.',
     paired:'Both lower leaves gained a label together. Each holds b and c. Their original labels survive in the record.',
     finish:'Both lower leaves dropped their original labels together. The two leaves have exchanged labels.'
   }[name]
   status.textContent=action+description
 }
 select.addEventListener('change',()=>show(select.value))
 flip.addEventListener('click',()=>show(partners[select.value],select.value==='center'?'The center edit stays the same. ':'The other edit now appears. '))
 undo.addEventListener('click',()=>show('start','The center lost a. '))
 get('[data-pair]').addEventListener('click',()=>show('paired'))
 finish.addEventListener('click',()=>show('finish'))
 show('start')
 root.hidden=false
})()
