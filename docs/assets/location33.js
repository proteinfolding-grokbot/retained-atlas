// Batch 33. The center V is a child of the root and the parent of the inner leaves.
(() => {
 'use strict'
 const root = typeof document !== 'undefined' && document.getElementById('location-replay')
 if (!root && typeof module === 'undefined') return
 const labels = [...'abcd']
 const covers = Array.from({length:15}, (_,i) => labels.filter((_,j) => (i+1) & (1<<j)))
   .sort((a,b) => a.length-b.length)
 const hit = children => covers.find(c => children.every(s => c.some(x => s.includes(x)))).length
 const check = ok => { if (!ok) throw Error('Invalid Batch 33 swap') }

 // Slots 0–3 are side leaves, 4 is V, 5–8 are inner leaves. Each edit toggles one label.
 const swap = i => [[i+1,'a'],[i,'b'],[i,'a'],[i+1,'b']]
 const trim = [...'bcd'].map(x => [4,x])
 const moving = [...swap(0),...swap(5)]
 const fixed = [
   [6,'a'],[7,'a'],[8,'a'],[6,'b'],[7,'c'],[8,'d'],...trim,
   [0,'b'],[0,'a'],[1,'a'],[1,'b'],...trim,
   [5,'b'],[7,'c'],[8,'d'],[5,'a'],[7,'a'],[8,'a']
 ]
 function replay(moves,peak) {
   const slots = [...labels,'abcd',...labels]
   const frames = []
   function record(index,action) {
     check(slots.every(Boolean) && slots.slice(5).every(s => [...s].every(x => slots[4].includes(x))))
     const r = hit(slots.slice(0,5)), v = hit(slots.slice(5))
     frames.push({slots:[...slots],index,action,r,v,loss:8-r-v})
   }
   record(-1,'Both rows start in the same order.')
   for (const [i,x] of moves) {
     const remove = slots[i].includes(x)
     const place = i===4 ? 'Center V' : i<4 ? 'Side leaf '+(i+1) : 'Inner leaf '+(i-4)
     slots[i] = remove ? slots[i].replace(x,'') : [...slots[i],x].sort().join('')
     record(i,place+(remove?' loses ':' gains ')+x+'.')
   }
   check(slots.join(' ') === 'b a c d abcd b a c d')
   check(Math.max(...frames.map(f=>f.loss))===peak)
   return frames
 }
 const data = {moving:replay(moving,1),fixed:replay(fixed,3)}
 check(data.fixed.every(f=>f.r===4))
 if (!root) { module.exports=data; return }

 const get = q => root.querySelector(q)
 const select = get('select'), slider = get('input'), status = get('output')
 const prev = get('[data-prev]'), next = get('[data-next]')
 const gold = '#ffc96b', colors = ['#8ed5ff','#b4e2a1','#ffbd97','#d7b7ff']
 const add = (parent,tag,css,text='') => {
   const el = document.createElement(tag)
   el.style.cssText=css
   el.textContent=text
   parent.append(el)
   return el
 }
 root.style.cssText='padding:.7rem;border:1px solid #899caf77;border-radius:.55rem;margin:1em 0;font-variant-numeric:tabular-nums'
 get('[data-controls]').style.cssText='display:flex;flex-wrap:wrap;gap:.3rem'
 for(const el of root.querySelectorAll('button,select')) {
   el.style.cssText='padding:.35rem .5rem;max-width:100%;min-height:2.2rem;cursor:pointer;background:var(--md-default-bg-color);color:inherit;border:1px solid #899caf99;border-radius:.3rem;font-size:.72rem'
 }
 status.style.cssText='display:block;margin:.6rem 0;font-weight:700'
 slider.style.cssText='width:100%;accent-color:'+gold+';cursor:pointer;height:1.6rem'
 const board = get('[data-board]')
 board.style.cssText='background:#142033;color:#e4edf7;padding:.6rem;border-radius:.35rem;font-size:.72rem'
 const cards=[]
 function group(title,first,n) {
   const heading=add(board,'strong','display:block;margin-bottom:.2rem',title)
   const row=add(board,'div','display:grid;grid-template-columns:repeat('+n+',minmax(0,1fr));gap:.28rem;margin-bottom:.3rem')
   for(let j=0;j<n;j++) {
     const card=add(row,'div','text-align:center;background:#21334c;padding:.16rem;border:2px solid transparent;border-radius:.25rem')
     if(n>1) add(card,'span','display:block;font-size:.64rem',String(j+1))
     cards[first+j]=[card,add(card,'div','display:flex;justify-content:center;gap:.12rem')]
   }
   return heading
 }
 const outer=group('Side leaves',0,4)
 group('Center V',4,1)
 const inner=group('Inner leaves',5,4)
 const action=get('[data-action]'), trace=get('[data-trace]')
 action.style.cssText='font-size:.74rem;margin:.45rem 0'
 trace.style.cssText='display:flex;gap:2px;align-items:end;height:1.6rem'
 function show(step) {
   const frames=data[select.value], f=frames[step]
   slider.max=frames.length-1
   slider.value=step
   prev.disabled=step===0
   next.disabled=step===frames.length-1
   for(const b of [prev,next]) b.style.opacity=b.disabled?'.45':'1'
   status.textContent='Edit '+step+' of '+slider.max+' · Root q = '+f.r+' · V q = '+f.v+' · Loss '+f.loss
   slider.setAttribute('aria-valuetext',status.textContent+' · '+f.action)
   outer.textContent='Side leaves · Root q = '+f.r+' including V'
   inner.textContent='Inner leaves · V q = '+f.v
   action.textContent=f.action+(next.disabled?' Both exchanges are complete.':'')
   cards.forEach(([card,chips],i)=>{
     card.style.borderColor=i===f.index?gold:'transparent'
     chips.replaceChildren()
     for(const x of f.slots[i]) add(chips,'b','background:'+colors[labels.indexOf(x)]+';color:#142033;min-width:1.02rem;border-radius:.15rem',x)
   })
   trace.replaceChildren()
   frames.forEach((s,i)=>add(trace,'span','flex:1;height:'+(s.loss*30+8)+'%;border-radius:.1rem;background:'+(i===step?gold:'#86a8cb')))
 }
 // Both comparison frames show the first edit of side leaf 1 at peak loss.
 const peak=()=>show(data[select.value].findIndex(f=>f.index===0))
 select.addEventListener('change',peak)
 slider.addEventListener('input',()=>show(Number(slider.value)))
 prev.addEventListener('click',()=>show(Math.max(0,Number(slider.value)-1)))
 next.addEventListener('click',()=>show(Math.min(Number(slider.max),Number(slider.value)+1)))
 get('[data-peak]').addEventListener('click',peak)
 peak()
 root.hidden=false
})()
