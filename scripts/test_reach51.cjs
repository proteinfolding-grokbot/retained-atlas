// Directly enumerate all walks through six steps, including those that wrap.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const docs = path.join(__dirname,'..','docs');
const installed = fs.existsSync(path.join(docs,'assets','reach51.js'));
const html = fs.readFileSync(installed ? path.join(docs,'wiki','historical-discoveries.md') : path.join(__dirname,'reach51.html'),'utf8');
const code = fs.readFileSync(installed ? path.join(docs,'assets','reach51.js') : path.join(__dirname,'reach51.js'),'utf8');
assert.equal(html.split('<section id="reach51"').length,2);
const markup = html.match(/<section id="reach51"[\s\S]*?<\/section>/)[0];
assert.match(markup,/data-panel hidden/);
assert.match(markup,/data-fallback>[^<]*1, 2, 4, 6, 8, 9 and 10/);
const buttons=[];
for (const [,key,value,state] of markup.matchAll(/<button type="button" data-(r|view)="(\w+)" aria-pressed="(\w+)"/g)) {
  buttons.push({dataset:{[key]:value},pressed:state,
    setAttribute(k,v){assert.equal(k,'aria-pressed');this.pressed=v;},
    addEventListener(k,fn){assert.equal(k,'click');this.click=fn;}
  });
}
const pick=(key,v)=>buttons.find(b=>b.dataset[key]===String(v)).click();
assert.deepEqual(buttons.map(b=>b.dataset.r||b.dataset.view),['0','1','2','3','4','5','6','orbits','walks']);
const cells=[],elements={};
for (const key of ['panel','grid','support','poly','sdim','pdim','sbar','pbar','caption','description','answer','detail','edge','fallback']) {
  assert.equal(markup.split('data-'+key).length,2);
  elements[key]={hidden:key==='panel',style:{}};
}
elements.grid.appendChild=c=>cells.push(c);
const panel={dataset:{},querySelector:q=>elements[q.slice(6,-1)],querySelectorAll:q=>q==='button'?buttons:[]};
vm.runInNewContext(code,{document:{getElementById:()=>null}});
const document={
  getElementById:id=>id==='reach51'?panel:null,
  createElement:tag=>{assert.equal(tag,'span');return {};}
};
vm.runInNewContext(code,{document,document$:{subscribe:fn=>fn()}});
assert.equal(cells.length,49);
assert(!elements.panel.hidden && elements.fallback.hidden===true);
const runs=Array.from({length:7},()=>Array(49).fill(0));
const d=Array(49).fill(Infinity);
function walk(x,y,r) {
  const i=(x+10)%7+7*((y+10)%7);
  runs[r][i]++;
  d[i]=Math.min(d[i],r);
  if (r===6) return;
  walk(x+1,y,r+1);
  walk(x-1,y,r+1);
  walk(x,y+1,r+1);
  walk(x,y-1,r+1);
}
walk(0,0,0);
const txt=k=>elements[k].textContent;
assert.equal(txt('sdim'),'4');
assert.equal(txt('pdim'),'3');
for (let r=0;r<=6;r++){
  const support=[1,2,4,6,8,9,10][r];
  pick('r',r);
  for(const view of ['orbits','walks']){
    pick('view',view);
    assert.deepEqual(buttons.filter(b=>b.pressed==='true').map(b=>b.dataset.r||b.dataset.view),[String(r),view]);
    assert.equal(txt('sdim'),String(support));
    assert.equal(txt('pdim'),String(r+1));
    assert.equal(elements.sbar.style.width,support*10+'%');
    assert.equal(elements.pbar.style.width,(r+1)*10+'%');
    assert.equal(txt('support'),'Radius ≤ '+r);
    assert.equal(txt('poly'),'Degree ≤ '+r);
    assert.equal(txt('description').split(' has ').length,support+1);
    assert.equal(txt('description').includes('walks per site'),view==='walks');
    assert(txt('edge').startsWith(d.filter(k=>k<=r).length+' of 49'));
    assert(txt('detail') && txt('caption') && txt('answer'));
    cells.forEach((cell,i)=>{
      const orbit=[Math.abs(i%7-3),Math.abs(Math.floor(i/7)-3)].sort().join(',');
      assert.equal(cell.className,d[i]>r?'':d[i]===r?'r51-rim':'r51-inner');
      assert.equal(cell.textContent,d[i]>r?'':view==='walks'?String(runs[r][i]):orbit);
    });
    if(view==='walks'){
      assert.equal(cells.reduce((sum,c)=>sum+Number(c.textContent),0),4**r);
      if(r===2){
        assert.equal(cells[26].textContent,'1');
        assert.equal(cells[32].textContent,'2');
      }
    }
  }
}
console.log('Batch 51 passed all 14 settings, 49 shifts per setting and 5,461 walks of length zero through six.');
