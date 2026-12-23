(() => {
  'use strict';
  function install() {
    const root = document.getElementById('spread51');
    if (!root || root.dataset.ready) return;
    const at = key => root.querySelector('[data-'+key+']');
    const buttons = Array.from(root.querySelectorAll('button'));
    const neighbors = [[1,0],[-1,0],[0,1],[0,-1]];
    const axis = [-3,0,3];
    const subgroup = axis.flatMap(x => axis.map(y => [x,y]));
    function ratio(a,b) {
      if (a===0) return '0';
      let u=a, v=b;
      while (v) [u,v]=[v,u%v];
      return a/u+'/'+b/u;
    }
    // Keep integer path multiplicities until display. The largest denominator is 9^8.
    function sample(side, shifts) {
      const m=(side-1)/2, size=side*side;
      const levels=[Array(size).fill(0)];
      levels[0][m*side+m]=1;
      for (let n=1;n<=8;n++) {
        const next=Array(size).fill(0);
        levels[n-1].forEach((a,i)=>{
          const x=i%side, y=Math.floor(i/side);
          for (const [dx,dy] of shifts) {
            next[(y+dy+side)%side*side+(x+dx+side)%side]+=a;
          }
        });
        levels.push(next);
      }
      return {m,side,size,levels,base:shifts.length,first:levels.findIndex(a=>a[0]>0)};
    }
    // Approximate multipliers from the nine-block construction in sharp.md.
    // Each nonzero frequency is counted once. The two constant currents
    // share the single zero-frequency multiplier of the translation kernel.
    function signedExample(){
      const multipliers={'33':0,'03':0.08166036801781416,'22':0.1744618106193722,
        '23':0.2764989959396313,'13':0.6422486212567684,'01':0.7683440883053019,
        '11':0.8832363782258391,'02':0.8832363782258391,'12':0.939790887733458,'00':1};
      const levels=[null];
      for(let n=1;n<=8;n++){
        levels.push(Array.from({length:49},(_,i)=>{
          const x=i%7-3,y=Math.floor(i/7)-3;
          let k=0;
          for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
            const orbit=[Math.abs(u),Math.abs(v)].sort().join('');
            k+=multipliers[orbit]**n*Math.cos(2*Math.PI*(u*x+v*y)/7);
          }
          k/=49;
          // Only the four analytically established cancellations are exact zeros.
          if(n<8 && Math.abs(x)===3 && Math.abs(y)===3){
            if(Math.abs(k)>1e-13)throw new Error('Signed example failed its cancellation check');
            return 0;
          }
          return k;
        }));
      }
      return {m:3,side:7,size:49,base:1,levels,first:8};
    }
    const cases={seven:sample(7,neighbors),signed:signedExample(),nine:sample(9,neighbors),thirds:sample(9,subgroup)};
    let mode='seven', power=6;
    function draw() {
      const {m,side,size,levels,base,first}=cases[mode];
      const current=levels[power], denominator=base**power;
      const third=mode==='thirds', signed=mode==='signed';
      const grid=at('grid');
      grid.style.gridTemplateColumns='repeat('+side+',minmax(0,1fr))';
      grid.replaceChildren();
      let radius=0, count=0;
      const summary=new Map();
      current.forEach((value,i)=>{
        const x=Math.abs(i%side-m), y=Math.abs(Math.floor(i/side)-m);
        const cell=document.createElement('span');
        if (x===m && y===m) cell.classList.add('s51-corner');
        if (x+y===0) cell.classList.add('s51-center');
        if (value!==0) {
          if(value<0)cell.classList.add('s51-negative');
          cell.classList.add('s51-on');
          radius=Math.max(radius,x+y);
          count++;
          const key=Math.min(x,y)+','+Math.max(x,y);
          summary.set(key,signed?'approximately '+value.toPrecision(6):ratio(value,denominator));
        }
        grid.appendChild(cell);
      });
      at('description').textContent='Weight per shift, with all sign changes and coordinate swaps included. '+
        Array.from(summary,([k,v])=>'('+k+') has weight '+v).join('. ')+'. All other weights vanish.';
      at('ruletext').textContent=signed
        ? 'Positive and negative shifts cancel at the four corners through power seven. Compare powers 7 and 8. The map uses approximate weights. The proof establishes the exact zeros.'
        : third
        ? 'Average nine shifts. Choose each coordinate independently from −3, 0 and 3, including the zero shift.'
        : 'Average four equally weighted shifts, one step each to the left, right, up and down.';
      at('heading').textContent='Power '+power+' on '+side+' × '+side;
      at('count').textContent=count+' of '+size;
      at('radius').textContent=radius+' / '+(2*m);
      at('weight').textContent=signed ? (current[0]===0?'0':'≈ '+current[0].toFixed(9)) : ratio(current[0],denominator);
      at('first').textContent=third?'Never':String(first);
      at('story').textContent=signed
        ? (power<8 ? 'All 45 other shifts have nonzero weights. The four farthest shifts still cancel. This rule already reaches distance five.'
          : 'All 49 shifts now have nonzero weights. The four corner weights are small and strictly positive. A uniform current would still be unchanged.')
        : third
        ? 'All nine shifts retain weight 1/9. Adding two such shifts always gives another in the set. Every member arises from exactly nine ordered pairs, so the average stays unchanged at every positive power.'
        : power<first
        ? 'A shortest route to each corner needs '+m+' steps along each axis. With fewer than '+first+' factors, each corner has weight zero.'
        : power===first
        ? 'Each corner has '+current[0]+' shortest routes among '+denominator.toLocaleString('en-US')+' possible walks. This is the first power that includes all four corners.'
        : power===7
        ? 'A corner is still included. On the periodic grid, four steps one way equal three the other way. Taking four along one axis and three along the other gives 70 routes per corner.'
        : 'Each corner now has 630 routes. Of these, 560 use six net steps plus a reversal and 70 wrap along both axes. The first corner occurrence remains at power six.';
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rule!==undefined
        ? b.dataset.rule===mode : Number(b.dataset.power)===power)));
    }
    buttons.forEach(b=>b.addEventListener('click',()=>{
      if (b.dataset.rule!==undefined) mode=b.dataset.rule;
      else power=Number(b.dataset.power);
      draw();
    }));
    draw();
    at('panel').hidden=false;
    at('fallback').hidden=true;
    root.dataset.ready='true';
  }
  install();
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',install);
  if (typeof document$!=='undefined') document$.subscribe(install);
})();
