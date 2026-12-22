// Batch 32. Traced toggles from spokes32.py and roles32.py at cf27404a.
// Each move is [slot, signed one-based cell, minimum cover, unfinished slots].
(() => {
 'use strict'
 const root = typeof document !== 'undefined' && document.getElementById('participation-replay')
 if (!root && typeof module === 'undefined') return
 const moves = {"temporary":[[6,7,6,1],[6,13,6,1],[6,19,6,1],[6,25,6,1],[6,31,6,1],[6,-2,6,1],[6,-3,6,1],[6,-4,6,1],[6,-5,6,1],[6,-6,6,0],[3,4,5,1],[3,10,5,1],[3,16,5,1],[3,28,5,1],[3,34,5,1],[3,-19,5,1],[3,-20,5,1],[3,-21,5,1],[3,-23,5,1],[3,-24,5,0],[2,19,5,1],[2,-14,5,1],[2,22,5,1],[2,-15,5,1],[4,14,5,2],[4,-25,5,2],[2,25,5,2],[2,-17,5,2],[4,15,5,2],[4,-28,5,2],[2,28,5,2],[2,-18,5,2],[4,17,5,2],[4,-26,5,2],[4,18,5,2],[4,-27,5,2],[4,20,5,2],[4,-29,5,2],[4,21,5,2],[4,-30,5,2],[5,23,5,3],[5,-31,5,3],[5,24,5,3],[5,-32,5,3],[5,26,5,3],[5,-33,5,3],[5,27,5,3],[5,-34,5,3],[5,29,5,3],[5,-35,5,3],[5,30,5,3],[5,-36,5,3],[2,2,5,3],[2,3,5,3],[2,5,5,3],[2,6,5,3],[2,8,5,3],[2,9,5,3],[2,-13,5,3],[2,-16,5,3],[2,-19,5,3],[2,-22,5,3],[2,-25,5,3],[2,-28,5,3],[4,11,5,3],[4,-15,5,3],[2,15,5,3],[2,-2,5,3],[4,2,5,3],[4,-21,5,3],[2,21,5,3],[2,-5,5,3],[5,5,5,3],[5,-27,5,3],[2,27,5,3],[2,-6,5,3],[2,33,5,3],[2,-8,5,2],[5,6,5,2],[5,-5,5,2],[4,5,5,2],[4,-2,5,2],[5,2,5,2],[5,-23,5,2],[4,23,5,2],[4,-14,5,2],[5,8,5,2],[5,-29,5,2],[4,29,5,2],[4,-18,5,2],[4,35,5,2],[4,-20,5,1],[5,12,5,1],[5,-2,5,1],[5,18,5,1],[5,-8,5,1],[5,36,5,1],[5,-26,5,0],[1,2,5,1],[1,14,5,1],[1,20,5,1],[1,26,5,1],[1,32,5,1],[1,-7,5,1],[1,-9,5,1],[1,-10,5,1],[1,-11,5,1],[1,-12,6,0],[0,7,6,1],[0,13,6,1],[0,19,6,1],[0,25,6,1],[0,31,6,1],[0,-2,6,1],[0,-3,6,1],[0,-4,6,1],[0,-5,6,1],[0,-6,6,0]],"directed":[[6,7,6,1],[6,13,6,1],[6,19,6,1],[6,25,6,1],[6,31,6,1],[6,-2,6,1],[6,-3,6,1],[6,-4,6,1],[6,-5,6,1],[6,-6,6,0],[2,21,5,1],[3,16,5,2],[2,-16,5,2],[3,-21,6,2],[2,27,5,2],[4,17,5,3],[2,-17,5,3],[4,-27,6,3],[2,33,5,3],[5,18,5,4],[2,-18,5,4],[5,-33,6,4],[3,28,5,4],[4,23,5,4],[3,-23,5,4],[4,-28,6,4],[3,34,5,4],[5,24,5,4],[3,-24,5,4],[5,-34,6,4],[4,35,5,4],[5,30,5,4],[4,-30,5,4],[5,-35,6,4],[2,3,5,4],[2,-13,5,4],[3,4,5,4],[3,-19,5,4],[4,5,5,4],[4,-25,5,4],[5,6,5,4],[5,-31,5,4],[2,9,5,4],[2,-14,5,3],[1,2,5,4],[1,14,5,4],[1,20,5,4],[1,26,5,4],[1,32,5,4],[1,-7,5,4],[1,-9,5,4],[1,-10,5,4],[1,-11,5,4],[1,-12,5,3],[3,10,5,3],[3,-20,5,2],[4,11,5,2],[4,-26,5,1],[5,12,5,1],[5,-32,6,0],[0,7,6,1],[0,13,6,1],[0,19,6,1],[0,25,6,1],[0,31,6,1],[0,-2,6,1],[0,-3,6,1],[0,-4,6,1],[0,-5,6,1],[0,-6,6,0]],"transpose":[[0,7,6,1],[1,2,5,2],[6,7,5,3],[0,-2,5,3],[1,-7,6,3],[6,-2,6,3],[0,13,6,3],[2,3,5,4],[6,13,5,4],[0,-3,5,4],[2,-13,6,4],[6,-3,6,4],[0,19,6,4],[3,4,5,5],[6,19,5,5],[0,-4,5,5],[3,-19,6,5],[6,-4,6,5],[0,25,6,5],[4,5,5,6],[6,25,5,6],[0,-5,5,6],[4,-25,6,6],[6,-5,6,6],[0,31,6,6],[5,6,5,7],[6,31,5,7],[0,-6,5,6],[5,-31,6,6],[6,-6,6,5],[1,14,5,5],[2,9,5,5],[1,-9,5,5],[2,-14,6,5],[1,20,5,5],[3,10,5,5],[1,-10,5,5],[3,-20,6,5],[1,26,5,5],[4,11,5,5],[1,-11,5,5],[4,-26,6,5],[1,32,5,5],[5,12,5,5],[1,-12,5,4],[5,-32,6,4],[2,21,5,4],[3,16,5,4],[2,-16,5,4],[3,-21,6,4],[2,27,5,4],[4,17,5,4],[2,-17,5,4],[4,-27,6,4],[2,33,5,4],[5,18,5,4],[2,-18,5,3],[5,-33,6,3],[3,28,5,3],[4,23,5,3],[3,-23,5,3],[4,-28,6,3],[3,34,5,3],[5,24,5,3],[3,-24,5,2],[5,-34,6,2],[4,35,5,2],[5,30,5,2],[4,-30,5,1],[5,-35,6,0]]}
 const paths = {temporary:[118,3,41], directed:[70,4,20], transpose:[70,7,26]}
 const indices = [0,1,2,3,4,5,0]
 const cells = Array.from({length:36}, (_,i)=>i)
 const row = c=>Math.floor(c/6)
 const col = c=>c%6
 const start = indices.map(i=>cells.filter(c=>row(c)===i))
 const end = indices.map(i=>cells.filter(c=>col(c)===i))
 function check(ok) { if(!ok) throw Error('Invalid participation replay') }

 // Compute minimum covers from the memberships. A mask records which of the
 // seven slots are already hit. Keep the cheapest way to reach each mask.
 function minimum(sets) {
   const best=Array(128).fill(Infinity)
   best[0]=0
   for (const c of cells) {
     const hit=sets.reduce((v,s,i)=>s.has(c)?v|(1<<i):v,0)
     if(!hit) continue
     for (let k=127;k>=0;k--) best[k|hit]=Math.min(best[k|hit],best[k]+1)
   }
   return best[127]
 }
 function replay(name) {
   const sets = start.map(a=>new Set(a)), frames=[]
   function capture(slot,change,tau,count) {
     const state=sets.map((s,i)=>s.size===6&&start[i].every(x=>s.has(x))?'Row':
       s.size===6&&end[i].every(x=>s.has(x))?'Column':'Between')
     check(minimum(sets)===tau && [5,6].includes(tau))
     check(state.filter(s=>s==='Between').length===count)
     frames.push({slot,change,tau,count,state,sets:sets.map(s=>Array.from(s))})
   }
   capture(-1,0,6,0)
   for (const [i,x,t,d] of moves[name]) {
     const c=Math.abs(x)-1, s=sets[i]
     check(cells.includes(c) && s.has(c)===(x<0))
     if(name!=='temporary') check(end[i].includes(c)===(x>0))
     if(x>0) s.add(c)
     else s.delete(c)
     check(s.size>=6)
     capture(i,x,t,d)
   }
   const [length,peak,first]=paths[name]
   check(frames.length===length+1 && frames[length].state.every(s=>s==='Column'))
   check(Math.max(...frames.map(f=>f.count))===peak && frames.findIndex(f=>f.count===peak)===first)
   return frames
 }
 const data=Object.fromEntries(Object.keys(paths).map(name=>[name,replay(name)]))
 if(!root) { module.exports=data; return }

 const select=root.querySelector('select'), slider=root.querySelector('input')
 const action=root.querySelector('[data-edit]'), summary=root.querySelector('output')
 const previous=root.querySelector('[data-prev]'), next=root.querySelector('[data-next]')
 const boards=indices.map((i,k)=>{
   const card=document.createElement('div'), label=document.createElement('strong')
   const board=document.createElement('div'), kind=document.createElement('span')
   label.textContent=k===6?'1′':String(i+1)
   board.className='pr-grid'
   board.setAttribute('aria-hidden','true')
   const dots=cells.map(()=>board.appendChild(document.createElement('i')))
   card.append(label,board,kind)
   root.querySelector('[data-slots]').append(card)
   return {card,kind,dots}
 })
 function show(step) {
   const frames=data[select.value], f=frames[step], c=Math.abs(f.change)-1
   slider.max=frames.length-1
   slider.value=step
   previous.disabled=step===0
   next.disabled=step===frames.length-1
   summary.textContent='Edit '+step+' of '+slider.max+'  ·  '+f.count+' unfinished  ·  Minimum cover '+f.tau
   slider.setAttribute('aria-valuetext',summary.textContent)
   action.textContent=step===0?'Start with six rows and a second copy of row 1.':
     (f.change>0?'Added':'Removed')+' cell ('+(row(c)+1)+', '+(col(c)+1)+') '+(f.change>0?'to':'from')+
     ' slot '+(f.slot===6?'1′':String(f.slot+1))+'.'+(step===frames.length-1?' All seven slots match their destination.':'')
   boards.forEach(({card,kind,dots},i)=>{
     card.dataset.state=kind.textContent=f.state[i]
     card.classList.toggle('pr-active',f.slot===i)
     card.setAttribute('aria-label','Slot '+(i===6?'1 copy':i+1)+', '+f.state[i]+', '+f.sets[i].length+' labels')
     dots.forEach((dot,j)=>{
       dot.className=(f.sets[i].includes(j)?'pr-on':'')+(f.slot===i&&j===c?' pr-edited':'')
     })
   })
 }
 const peak=()=>show(paths[select.value][2])
 select.addEventListener('change',peak)
 slider.addEventListener('input',()=>show(Number(slider.value)))
 previous.addEventListener('click',()=>show(Math.max(0,Number(slider.value)-1)))
 next.addEventListener('click',()=>show(Math.min(Number(slider.max),Number(slider.value)+1)))
 root.querySelector('[data-peak]').addEventListener('click',peak)
 peak()
 root.hidden=false
})()
