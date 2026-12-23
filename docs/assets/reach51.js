(() => {
  'use strict';
  function install() {
    const root = document.getElementById('reach51');
    if (!root || root.dataset.ready) return;
    const el = key => root.querySelector('[data-' + key + ']');
    const buttons = Array.from(root.querySelectorAll('button'));
    const sites = Array.from({length:49}, (_, i) => {
      const x = Math.abs(i%7-3), y = Math.abs(Math.floor(i/7)-3);
      return {distance:x+y, orbit:Math.min(x,y)+','+Math.max(x,y)};
    });
    // Columns of powers of the four-neighbor sum on the periodic grid.
    const powers = [sites.map(s => Number(s.distance===0))];
    for (let r=1; r<=6; r++) {
      const a = powers[r-1];
      powers.push(sites.map((_, i) => {
        const x=i%7, row=i-x;
        return a[row+(x+6)%7]+a[row+(x+1)%7]+a[(i+7)%49]+a[(i+42)%49];
      }));
    }
    const cells = sites.map(() => {
      const cell = document.createElement('span');
      el('grid').appendChild(cell);
      return cell;
    });
    let radius=2, view='orbits';
    function draw() {
      const groups = new Map(), shell = new Map();
      let allowed=0;
      sites.forEach(({distance,orbit}, i) => {
        const cell = cells[i], count=powers[radius][i];
        if (distance>radius) {
          cell.className='';
          cell.textContent='';
          return;
        }
        allowed++;
        if (!groups.has(orbit)) groups.set(orbit,{sites:0, walks:count});
        groups.get(orbit).sites++;
        if (distance===radius) shell.set(orbit,count);
        cell.className=distance===radius?'r51-rim':'r51-inner';
        cell.textContent=view==='orbits'?orbit:String(count);
      });
      const dim=groups.size, pdim=radius+1, gap=dim-pdim;
      el('support').textContent='Radius ≤ '+radius;
      el('poly').textContent='Degree ≤ '+radius;
      el('sdim').textContent=String(dim);
      el('pdim').textContent=String(pdim);
      el('sbar').style.width=dim*10+'%';
      el('pbar').style.width=pdim*10+'%';
      el('caption').textContent=view==='orbits'
        ? 'Start at the center. Each pair gives the two unsigned displacements, smaller first. Matching pairs share a weight by symmetry. Blank sites are outside the limit.'
        : 'Walks of exactly '+radius+(radius===1?' step':' steps')+' from the center to each site, allowing wraparound. These are the coefficients of one power of A. A polynomial can mix in lower powers.';
      el('description').textContent='Allowed shift classes. '+Array.from(groups,
        ([key,g]) => '('+key+') has '+g.sites+(g.sites===1?' site':' sites')+
        (view==='walks'?', walks per site '+g.walks:'')).join('. ')+'.';
      el('answer').textContent=gap===0?'Both limits allow the same family.':
        'The radius allows '+gap+' more independent '+(gap===1?'coefficient.':'coefficients.');
      el('detail').textContent=[
        'Only the center is allowed. Both rules can multiply a cycle by any scalar.',
        'The four neighbors share one weight. The center has another. Any such rule is a linear combination of the identity and A.',
        'There are two shortest walks to each diagonal site and one to each straight site. A quadratic gives the diagonal twice the straight weight. The radius alone allows equal nonzero weights on the four straight shifts and zero on the diagonals.',
        'At three steps, the shorter powers cannot reach the rim. The cubic term gives each bent shift three times the weight of each straight shift.',
        'There are six shortest walks to a (2,2) shift and four to a (1,3) shift. Only the fourth power reaches them, locking their weights in a 3 to 2 ratio.',
        'This step adds one new class and one new power. The difference in dimensions from the earlier steps remains.',
        'All shifts are allowed. The first seven powers, starting at the identity, span only seven of the ten dimensions. Degree nine suffices for the full family.'
      ][radius];
      el('edge').textContent=allowed+' of 49 shifts allowed. At the limit, shortest walks per site are '+
        Array.from(shell, ([k,v]) => v+' at ('+k+')').join(' and ')+'.';
      buttons.forEach(b => b.setAttribute('aria-pressed',String(
        b.dataset.r!==undefined?Number(b.dataset.r)===radius:b.dataset.view===view)));
    }
    buttons.forEach(b => b.addEventListener('click', () => {
      if (b.dataset.r!==undefined) radius=Number(b.dataset.r);
      else view=b.dataset.view;
      draw();
    }));
    draw();
    el('panel').hidden=false;
    el('fallback').hidden=true;
    root.dataset.ready='true';
  }
  install();
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',install);
  if (typeof document$!=='undefined') document$.subscribe(install);
})();
