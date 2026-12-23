(() => {
  const panel = document.getElementById('faces50');
  if (!panel) return;
  const item = name => panel.querySelector('[data-'+name+']');
  const choices = panel.querySelectorAll('button[data-radius]');
  // Batch 50 rings.json, rows ordered by increasing y and then x.
  // Entries are the signed circulation of 6 K0 + 53 K1 + 24 K2.
  const diff = [
    [0,0,0,0,0,0,0],
    [0,0,91,-91,-91,91,0],
    [0,-91,91,0,0,91,-91],
    [0,0,0,0,0,0,0],
    [0,91,-91,0,0,-91,91],
    [0,0,-91,91,91,-91,0],
    [0,0,0,0,0,0,0]
  ];
  const probes = {'0,1':'A','0,2':'B','1,2':'C'};
  const signed = v => v>0 ? '+'+v : v<0 ? '−'+(-v) : '0';
  function show(r) {
    for (const b of choices) b.setAttribute('aria-pressed',String(Number(b.dataset.radius)===r));
    const cells = [], readings = [];
    let count=0, changes=0;
    // Face (0,0) is just above the changed edge, with (0,6) just below it.
    for (const y of [3,2,1,0,6,5,4]) for (const x of [4,5,6,0,1,2,3]) {
      const key = x+','+y;
      const visible = Math.min(x,7-x)+Math.min(y,6-y)<=r;
      const sample = probes[key];
      const v = diff[y][x];
      if (sample) item(sample.toLowerCase()).textContent=visible ? signed(v) : 'Outside';
      if (!visible) {
        cells.push('<span data-square="'+key+'"></span>');
        continue;
      }
      readings.push('<span>('+x+', '+y+') '+signed(v)+'</span>');
      count++;
      if (v) changes++;
      const style = (v===0?'equal':v>0?'positive':'negative') + (sample?' sample':'');
      const label = sample ? '<b>'+sample+'</b>' : '';
      cells.push('<span data-square="'+key+'" class="'+style+'">'+label+signed(v)+'</span>');
    }
    item('grid').innerHTML=cells.join('');
    item('list').innerHTML=readings.join('');
    item('title').textContent = changes ? 'The readings diverge' : 'All '+count+' readings agree';
    item('count').textContent = count+' of 49';
    item('changes').textContent = String(changes);
    item('rank').textContent = Math.min(3,r)+' of 3';
    item('story').textContent = [
      'The two incident squares read zero for every rule in this family.',
      'One independent constraint appears. Two degrees of freedom remain.',
      'Even 18 matching readings leave one degree of freedom. Try three steps.',
      'Square C reveals a difference of −91. Its reading supplies the third independent constraint.'
    ][r] || 'Across the whole grid, the two rules differ on '+changes+' squares. The first differences appear three steps away.';
  }
  for (const b of choices) b.addEventListener('click',()=>show(Number(b.dataset.radius)));
  show(2);
  item('static').hidden = true;
  item('panel').hidden = false;
})();
