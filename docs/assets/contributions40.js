(function(){
'use strict';
function minimum(views){
 let best=views.length+1;
 for(let s=1;s<(1<<views.length);s++){
  let union=0,n=0;
  views.forEach((v,i)=>{if(s>>i&1){union|=v;n++}});
  if(union===7)best=Math.min(n,best);
 }
 if(best>views.length)throw Error('incomplete cover');
 return best;
}
function read(mode,mask){
 if(!['split','hidden'].includes(mode)||!Number.isInteger(mask)||mask<0||mask>3)throw Error('invalid example');
 const full=mode==='split';
 const views=m=>full?[7^m,1,2]:[3^m,7];
 const f=m=>minimum(views(m));
 const zero=f(0);
 if(f(3)-f(1)-f(2)+zero!==0)throw Error('events are not independent here');
 const g=[f(mask&1)-zero,f(mask&2)-zero];
 if(zero+g[0]+g[1]!==f(mask))throw Error('invalid decomposition');
 return {kept:views(mask)[0],count:f(mask),g};
}
if(typeof module!=='undefined')module.exports={minimum,read};
if(typeof document==='undefined')return;
const root=document.getElementById('contributions40');
if(!root||root.dataset.initialized)return;
root.dataset.initialized='1';
const all=s=>Array.from(root.querySelectorAll(s)),at=s=>root.querySelector(s);
let mode='split',states;
function render(){
 const full=mode==='split';
 at('[data-setup]').textContent=full?
 'One view holds A, B and C. Two backups hold A and B separately. C must stay in the first view. Tap a child to remove or restore it in either example.':
 'The editable view starts with A and B. A separate fixed view holds all three children. Tap a child to change the editable view.';
 const pair=at('[data-pair]');const results=states.map(s=>read(mode,s));
 for(const [i,r] of results.entries()){
  const card=pair.children[i];
  for(const b of card.querySelectorAll('button')){
   const bit=Number(b.dataset.bit),name=bit===1?'A':'B',present=!(states[i]&bit);
   b.setAttribute('aria-pressed',String(present));b.textContent=name+(present?' kept':' removed');
  }
  card.querySelector('[data-kept]').textContent='Editable view · '+(['A','B','C'].filter((x,j)=>r.kept>>j&1).join(' + ')||'root only');
  card.querySelector('[data-total]').textContent=r.count;
  card.querySelector('[data-parts]').textContent='('+r.g.join(', ')+')';
 }
 const [a,b]=results;
 at('[data-conclusion]').textContent=a.kept===b.kept?'The two covers are identical. Change one child to compare different covers.':
 a.count!==b.count?'The totals differ. Both readings distinguish these covers.':
 a.g.join()!==b.g.join()?'Same minimum, different contributions. The ordered pair tells you which backup is needed. The total alone loses that distinction.':
 'Both readings agree despite a real change. The fixed view already covers every child. The editable view is redundant for this test.';
 for(const b of all('[data-case]'))b.setAttribute('aria-pressed',String(mode===b.dataset.case));
}
function choose(m){mode=m;states=mode==='split'?[1,2]:[0,1];render()}
for(let i=0;i<2;i++){
 const card=document.createElement('div');card.className='c40-card';
 card.innerHTML='<small>Cover '+(i+1)+'</small><div class="c40-chips"><button type="button" data-bit="1"></button><button type="button" data-bit="2"></button></div><span data-kept></span><div class="c40-metric">Minimum views <strong data-total></strong></div><div class="c40-metric">Contributions (A, B) <strong data-parts></strong></div>';
 for(const b of card.querySelectorAll('button'))b.onclick=()=>{states[i]^=Number(b.dataset.bit);render()};
 at('[data-pair]').appendChild(card);
}
for(const b of all('[data-case]'))b.onclick=()=>choose(b.dataset.case);
at('[data-reset]').onclick=()=>choose(mode);
choose(mode);root.hidden=false;
})();
