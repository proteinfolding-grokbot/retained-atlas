/* Two independent calculations for the fixed Batch 37 examples. */
;(() => {
  'use strict'
  const cases=[
    {name:'Path',nodes:3,edges:[[0,1,1],[1,2,1]],value:'Read vertex 1',reason:'Only vertex 1 touches the other group. Giving vertex 2 any weight can change the answer.'},
    {name:'Triangle',nodes:3,edges:[[0,1,1],[1,2,1],[0,2,1]],value:'Average both vertices',reason:'One edge from each vertex reaches the same neighbor. Each must count for half.'},
    {name:'Weighted',nodes:3,edges:[[0,1,2],[1,2,1],[0,2,1]],value:'Give vertex 1 twice the weight',reason:'Two thirds of the weight reaching the other group comes from vertex 1. One third comes from vertex 2.'},
    {name:'Split',nodes:4,edges:[[0,1,1],[1,2,1],[2,3,1]],value:'No local rule works',reason:'All group totals can be zero while the outer readings differ by two. The left and right connections demand opposite weights.'}
  ]
  function shares(c){
    const groups=[0,1,1,2],by=new Map()
    for (const [i,j,w] of c.edges) for(const [u,v] of [[i,j],[j,i]]){
      if(groups[u]===1 && groups[v]!==1){
        if(!by.has(v))by.set(v,[0,0])
        by.get(v)[u-1]+=w
      }
    }
    const all=[...by.values()].map(([a,b])=>a/(a+b))
    return all.every(x=>x===all[0]) ? [all[0],1-all[0]] : null
  }
  function read(u) {
    const M=u*(1.1+.05*u*u)/(1+.15*u*u)
    const T=[-1,0,1].map(k=>1+2*Math.cos(3*Math.atan((4+k*u)/3)))
    return {M,T}
  }
  if(typeof module!=='undefined')module.exports={cases,shares,read}
  if(typeof document==='undefined')return
  const node=document.querySelector('#readings37')
  if(!node)return
  const get=s=>node.querySelector(s)
  const buttons=[...node.querySelectorAll('[data-graphs] button')]
  function graph(index){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
    const c=cases[index],weights=shares(c)
    const pos=c.nodes===4?[[30,71],[117,71],[223,71],[310,71]]:[[47,71],[202,37],[202,105]]
    const svg=get('[data-picture]')
    const ns='http://www.w3.org/2000/svg'
    const add=(kind,attr,label='')=>{
      const el=document.createElementNS(ns,kind)
      for(const [k,v] of Object.entries(attr))el.setAttribute(k,v)
      el.textContent=label
      svg.append(el)
    }
    svg.replaceChildren()
    svg.setAttribute('aria-label',c.name+' graph. Vertices 1 and 2 form a group. '+c.reason)
    add('rect',{x:c.nodes===4?85:155,y:6,width:c.nodes===4?170:94,height:130,rx:19,fill:'#124645',stroke:'#57d6c5','stroke-dasharray':'5 4'})
    for(const [i,j,w] of c.edges){
      const [x1,y1]=pos[i],[x2,y2]=pos[j]
      add('line',{x1,x2,y1,y2,stroke:'#a5b9d3','stroke-width':w*2.8})
      if(w>1)add('text',{x:112,y:44,fill:'#ffce78'},'× 2')
    }
    pos.forEach(([cx,cy],i)=>{
      const inner=i===1||i===2
      add('circle',{cx,cy,r:17,fill:inner?'#70ebd4':'#e3eafa'})
      add('text',{x:cx,y:cy+6,fill:'#10213c','text-anchor':'middle','font-weight':700},i)
      if(inner&&weights)add('text',{x:264,y:cy+6,fill:'#adfff1'},(100*weights[i-1]).toFixed(index===2?1:0)+'%')
    })
    get('[data-rule]').textContent=c.value
    get('[data-reason]').textContent=c.reason
  }
  buttons.forEach((b,i)=>b.onclick=()=>graph(i))
  const slider=get('input')
  const fmt=v=>(v>0?'+':'')+v.toFixed(3).replace('-','−')
  function draw(){
    const u=Number(slider.value)/100,{M,T}=read(u)
    const txt='u = '+fmt(u)+'   ·   Common calibration '+fmt(M)
    get('[data-cal]').textContent=txt
    slider.setAttribute('aria-valuetext',txt)
    node.querySelectorAll('[data-curve]').forEach((row,i)=>{
      row.querySelector('strong').textContent=fmt(T[i])
      row.querySelector('i').style.left=(100*(T[i]+1)/.52)+'%'
    })
    get('[data-order]').textContent=u===0?'All three traces agree.':(u>0?'Positive':'Negative')+' hidden sign gives the lower trace.'
  }
  slider.oninput=draw
  node.querySelectorAll('button[data-u]').forEach(b=>b.onclick=()=>{slider.value=b.dataset.u;draw()})
  graph(0);draw();node.hidden=false
})()
