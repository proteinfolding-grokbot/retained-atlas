/* Batch 38. A random-unitary channel at strength ln 2. */
;(() => {
  'use strict'
  function evaluate(mode, lambda) {
    const fixed=mode==='fixed', beta=mode==='none'?0:3/64
    const x=2**(-1-lambda), y=2**(-1+lambda), d=(x+y)/2, b=(y-x)/2
    const pair=[1,-1].map(sign=>d*beta+sign*b*5/64)
    const trace=pair.map(v=>(fixed?0:1)+(fixed?1:2)/Math.hypot(1,v*8/d))
    return {pair,trace}
  }
  if(typeof module!=='undefined')module.exports={evaluate}
  if(typeof document==='undefined')return
  const root=document.getElementById('loop38')
  if(!root)return
  let mode='shared'
  const get=s=>root.querySelector(s), slider=get('input')
  const plans=[...root.querySelectorAll('[data-plan]')]
  const write=(s,t)=>get(s).textContent=t
  const fmt=x=>x.toFixed(5).replace('-','−')
  function plot(s,vals,lo,hi){
    const area=get(s)
    area.querySelector('[data-values]').textContent='● '+fmt(vals[0])+'    ◆ '+fmt(vals[1])
    area.querySelectorAll('i').forEach((p,i)=>p.style.left=(100*(vals[i]-lo)/(hi-lo))+'%')
  }
  function update(){
    const a=Number(slider.value)/100, {pair,trace}=evaluate(mode,a)
    const fixed=mode==='fixed'
    for(const el of plans)el.setAttribute('aria-pressed',String(el.dataset.plan===mode))
    write('[data-description]',{
      shared:'The two inputs start with the same pair signal. A hidden three-site sign changes how that signal responds.',
      none:'Remove the shared pair term. Opposite rotations can now have exactly the same trace.',
      fixed:'Change the first edge. All eight probabilities of a Z, Z, X measurement now stay fixed across settings. The loop trace uses a different scale.'
    }[mode])
    const low=fixed ? 0.75 : 2.5, high=fixed?1:3
    write('[data-lo]',low.toFixed(2))
    write('[data-hi]',high.toFixed(2))
    write('[data-lambda]',a.toFixed(2).replace('-','−'))
    plot('[data-pair]',pair,-.05,.075)
    plot('[data-trace]',trace,low,high)
    write('[data-result]',a===0?'Both readings agree. The two source components are still active.':
      mode==='none'?'The pair distinguishes the signs. The loop trace misses the difference.':
      'Both readings distinguish the signs. The '+(a>0?'plus':'minus')+' input gives the lower loop trace.')
  }
  plans.forEach(btn=>btn.onclick=()=>{mode=btn.dataset.plan;update()})
  root.querySelectorAll('[data-arm]').forEach(btn=>btn.onclick=()=>{slider.value=btn.dataset.arm;update()})
  slider.oninput=update
  update()
  root.hidden=false
})()

/* Evaluate candidate 46 with the Bernstein coefficients from exit38.json. */
;(() => {
  'use strict'
  function det38(u){
    const c=[0.0007888211072497739, 0.0003882932238133844, 0.00011614512468308485, -3.402801318963707e-05, -5.630982304417378e-05]
    const t=-Math.expm1(-2*u)
    for(let k=4;k>0;k--)for(let j=0;j<k;j++)c[j]+=t*(c[j+1]-c[j])
    return c[0]
  }
  if(typeof module!=='undefined')module.exports.det38=det38
  if(typeof document==='undefined')return
  const node=document.getElementById('crossing38')
  if(!node)return
  const get=s=>node.querySelector(s),slider=get('input'),controls=node.querySelectorAll('[data-point]')
  function paint(atRoot){
    const u=atRoot ? 0.758217400309 : Number(slider.value)/10000
    const det=det38(u)
    get('.cross-track span').style.left=String((u-.4)*250)+'%'
    get('[data-strength]').textContent=atRoot?'≈ 0.7582174003':u.toFixed(4)
    get('[data-determinant]').textContent=atRoot?'Determinant zero at the exact root. The pair no longer defines a unique full orientation.':
      'Determinant '+det.toExponential(5)+'. '+(det>0?'The polar factor is a proper rotation.':'The polar factor has improper orientation.')
    slider.setAttribute('aria-valuetext',get('[data-strength]').textContent)
    for(const el of controls)el.setAttribute('aria-pressed',String(atRoot?el.dataset.point==='root':el.dataset.point===slider.value))
  }
  slider.oninput=()=>paint(false)
  for(const el of controls)el.onclick=()=>{
    const root=el.dataset.point==='root'
    slider.value=root?'7582':el.dataset.point
    paint(root)
  }
  paint(false)
  node.hidden=false
})()
