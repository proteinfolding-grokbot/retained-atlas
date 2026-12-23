(() => {
  const panel = document.getElementById('cuts50');
  if (!panel) return;
  const item = name => panel.querySelector('[data-' + name + ']');
  const modes = panel.querySelectorAll('button[data-mode]');
  const cuts = panel.querySelectorAll('button[data-cut]');
  let mode = 'minimum', cut = 0;

  // Integer units of 1/1274 throughout. The zero-mean solution of the
  // periodic Laplacian with charge −1 at (0,0) and +1 at (1,0).
  const D = 1274;
  const potential = [
    [-312,312,124,48,0,-48,-124],
    [-81,81,68,34,0,-34,-68],
    [-25,25,33,20,0,-20,-33],
    [-11,11,19,13,0,-13,-19]
  ];
  const phi = (x,y) => potential[Math.min(y,7-y)][x%7];
  const edges = [];
  for (let y=0; y<7; y++) for (let x=0; x<7; x++) {
    edges.push({x,y,h:true,base:phi(x,y)-phi(x+1,y)});
    edges.push({x,y,h:false,base:phi(x,y)-phi(x,y+1)});
  }
  function across(j,k) {
    return edges.reduce((v,e,i)=>v+(e.h && e.x===k ? j[i] : 0),0);
  }
  const minimum = edges.map(e=>e.base);
  // A uniform horizontal addition leaves every vertex and face unchanged.
  // Seven horizontal edges cross each column cut.
  const zero = Array.from({length:7},(_,k)=>edges.map(e=>e.base-(e.h ? across(minimum,k)/7 : 0)));
  const mean = edges.map((_,i)=>zero.reduce((sum,j)=>sum+j[i],0)/7);
  const local = edges.map((_,i)=>i===0 ? -D : 0);
  function fraction(v) {
    if (!v) return '0';
    const gcd = (a,b) => b ? gcd(b,a%b) : a;
    const factor = gcd(Math.abs(v),D);
    return (v<0 ? '−' : '') + Math.abs(v)/factor + (factor===D ? '' : '/' + D/factor);
  }

  // Rotate the coordinate origin for display only. The source stays centered.
  const slot = k=>(k+3)%7;
  function diagram(j) {
    const col = 53 + 46*slot(cut);
    const line = (x1,y1,x2,y2,color,width) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" />`;
    const bits = ['<svg viewBox="0 0 336 346" xmlns="http://www.w3.org/2000/svg" focusable="false">'];
    for (let k=0; k<7; k++) {
      const X = 53+46*slot(k);
      bits.push(`<text x="${X}" y="14" text-anchor="middle" fill="${k===cut?'#e5bcff':'#a0bbcf'}" font-size="13" font-weight="bold">${k}</text>`);
    }
    for (let k=0; k<7; k++) {
      const offset=46*k;
      bits.push(line(7,40+offset,329,40+offset,'#375368',1),line(30+offset,17,30+offset,339,'#375368',1));
    }
    for (const x of col===329 ? [col,7] : [col]) {
      bits.push(`<path d="M${x} 18V339" stroke="#e5bcff" stroke-width="2.5" stroke-dasharray="5 5"/> `);
    }
    edges.forEach(({x,y,h},i)=>{
      const a=30+46*slot(x), b=40+46*slot(y);
      const wrap = slot(h ? x : y)===6;
      const value=j[i], mag=Math.sqrt(Math.abs(value)/D);
      const width = (1.3+8*mag).toFixed(2);
      const ink = '#81e5d1';
      bits.push(`<g transform="translate(${a},${b}) rotate(${h?0:90})" data-units="${value}">`);
      if (value) {
        // Keep the arrow tip clear of the source markers and grid dots.
        const head = 4+4*mag;
        const pos = wrap ? (value>0 ? 20 : -296) : (value>0 ? 33 : 13);
        const back = pos-Math.sign(value)*(6+5*mag);
        if (wrap) {
          bits.push(line(0,0,value>0 ? back+1 : 23,0,ink,width));
          bits.push(line(value>0 ? -299 : back-1,0,-276,0,ink,width));
        } else {
          bits.push(line(value>0 ? 0 : 46,0,back+Math.sign(value),0,ink,width));
          bits.push(line(pos,0,value>0 ? 46 : 0,0,ink,1.2));
        }
        bits.push(`<path d="M${back} ${-head}L${pos} 0L${back} ${head}Z" fill="${ink}"/>`);
      }
      bits.push('</g>');
    });
    for (const e of edges) {
      if (!e.h) continue;
      const X=30+46*slot(e.x),Y=40+46*slot(e.y);
      if (e.y===0 && e.x<=1) {
        bits.push(`<circle cx="${X}" cy="${Y}" r="11" fill="#ffcf82" stroke="#091c2a" stroke-width="2"/>`);
        bits.push(line(X-5,Y,X+5,Y,'#152434',2.5));
        if (e.x===1) bits.push(line(X,Y-5,X,Y+5,'#152434',2.5));
      } else bits.push(`<circle cx="${X}" cy="${Y}" r="3.5" fill="#f1f7fd" stroke="#091c2a" stroke-width="1.4"/>`);
    }
    bits.push('</svg>');
    return bits.join('');
  }
  function draw() {
    const j = {minimum,local,zero:zero[cut],mean}[mode];
    for (const b of modes) b.setAttribute('aria-pressed',String(mode===b.dataset.mode));
    for (const b of cuts) b.setAttribute('aria-pressed',String(cut===Number(b.dataset.cut)));
    item('grid').innerHTML = diagram(j);
    item('count').textContent = j.filter(v=>v!==0).length+' of 98';
    item('position').textContent = 'Flow across cut '+cut;
    item('flow').textContent = fraction(across(j,cut));
    item('distance').textContent = fraction(Math.sqrt(j.reduce((n,v,i)=>n+(v-minimum[i])**2,0)));
    item('story').textContent = {
      local:'Reversing the added unit on one edge restores balance everywhere. No distant edge needs to respond.',
      minimum:'Minimizing the sum of squared currents spreads the response over 86.7% of edges. Move the cut to count the same current elsewhere.',
      zero:cut===0
        ? 'Here the net flow across cut 0 must vanish. A uniform addition of 6/49 on every horizontal edge achieves this. Try cut 1.'
        : 'Each of the six other cuts requires a uniform change of −1/49 on horizontal edges. Keeping the target at zero changes the rule when the cut moves off the source.',
      mean:'Averaging the seven currents obtained by imposing zero at different cuts exactly recovers the minimum. The six smaller shifts cancel the single larger one.'
    }[mode];
  }
  for (const b of modes) b.addEventListener('click',()=>{mode=b.dataset.mode;draw();});
  for (const b of cuts) b.addEventListener('click',()=>{cut=Number(b.dataset.cut);draw();});
  draw();
  item('fallback').hidden = true;
  item('controls').hidden = false;
})();
