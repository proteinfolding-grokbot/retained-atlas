// Compare the live support against an independent enumeration of all neighbor walks.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const docs = path.join(__dirname,'..','docs');
const installed = fs.existsSync(path.join(docs,'assets','spread51.js'));
const html = fs.readFileSync(installed ? path.join(docs,'wiki','historical-discoveries.md') : path.join(__dirname,'spread51.html'),'utf8');
const code = fs.readFileSync(installed ? path.join(docs,'assets','spread51.js') : path.join(__dirname,'spread51.js'),'utf8');
assert.equal(html.split('<section id="spread51"').length,2);
const markup = html.match(/<section id="spread51"[\s\S]*?<\/section>/)[0];
assert.match(markup,/data-panel hidden/);
assert.match(markup,/data-fallback>[^<]*power six[^<]*power eight/);
const buttons=[];
for (const [,key,value,state] of markup.matchAll(/<button type="button" data-(rule|power)="(\w+)" aria-pressed="(\w+)"/g)) {
  buttons.push({dataset:{[key]:value},pressed:state,
    setAttribute(k,v){assert.equal(k,'aria-pressed');this.pressed=v;},
    addEventListener(k,fn){assert.equal(k,'click');this.click=fn;}
  });
}
const pick=(key,v)=>buttons.find(b=>b.dataset[key]===String(v)).click();
assert.deepEqual(buttons.map(b=>b.dataset.rule||b.dataset.power),['seven','signed','nine','thirds','1','2','3','4','5','6','7','8']);
const cells=[], elements={};
for(const key of ['panel','grid','count','description','ruletext','heading','weight','first','radius','story','fallback']){
  assert(markup.includes('data-'+key));
  elements[key]={hidden:key==='panel',style:{}};
}
elements.grid.appendChild=c=>cells.push(c);
elements.grid.replaceChildren=()=>{cells.length=0;};
const panel={dataset:{},querySelector:q=>elements[q.slice(6,-1)],querySelectorAll:q=>q==='button'?buttons:[]};
vm.runInNewContext(code,{document:{getElementById:()=>null}});
const document={getElementById:id=>id==='spread51'?panel:null,
  createElement:tag=>{assert.equal(tag,'span');return {classList:new Set()};}};
vm.runInNewContext(code,{document,document$:{subscribe:fn=>fn()}});
assert(!elements.panel.hidden && elements.fallback.hidden===true);
const read=k=>elements[k].textContent;
assert.equal(read('heading'),'Power 6 on 7 × 7');
assert.equal(read('weight'),'5/1024');
const expected7=['0','0','0','0','0','5/1024','35/8192','315/32768'];
for(const mode of ['seven','nine','thirds']){
  const subgroup=mode==='thirds', l=mode==='seven'?7:9, m=(l-1)/2;
  const counts=Array.from({length:9},()=>Array(l*l).fill(0));
  function walk(x,y,n) {
    const at=(x+m+l)%l+l*((y+m+l)%l);
    counts[n][at]++;
    if(n===8)return;
    walk(x+1,y,n+1);walk(x-1,y,n+1);walk(x,y+1,n+1);walk(x,y-1,n+1);
  }
  if(!subgroup)walk(0,0,0);
  pick('rule',mode);
  for(let n=1;n<=8;n++){
    pick('power',n);
    assert.deepEqual(buttons.filter(b=>b.pressed==='true').map(b=>b.dataset.rule||b.dataset.power),[mode,String(n)]);
    assert.equal(cells.length,l*l);
    assert.equal(read('heading'),'Power '+n+' on '+l+' × '+l);
    assert.equal(read('first'),subgroup?'Never':String(l-1));
    assert.equal(read('weight'),l===7?expected7[n-1]:!subgroup && n===8?'35/32768':'0');
    assert(read('story') && read('ruletext') && read('description'));
    assert.equal(read('count'),(subgroup?9:Math.min(l*l,(n+1)**2))+' of '+(l*l));
    assert.equal(read('radius'),(subgroup?6:Math.min(n,l-1))+' / '+(l-1));
    cells.forEach((cell,i)=>{
      const x=Math.abs(i%l-m),y=Math.abs(Math.floor(i/l)-m);
      const raw=subgroup?Number(x%3===0 && y%3===0):counts[n][i];
      assert.equal(cell.classList.has('s51-on'),raw!==0);
      assert.equal(cell.classList.has('s51-corner'),x===m && y===m);
      assert.equal(cell.classList.has('s51-center'),i===(l*l-1)/2);
      if(raw){
        const key=[x,y].sort().join(',');
        const prefix='('+key+') has weight ';
        const frac=read('description').split(prefix)[1].split('.')[0];
        const [a,b]=frac.split('/').map(Number);
        assert.equal(a*(subgroup?9:4**n),raw*b);
      }
    });
  }
}
// Independently convolve the initial displacement weights from the
// high-precision calculation, without using the drawing code's multipliers.
const kernelByOrbit={'00':0.5516747782248067,'01':0.1323209600314539,'02':-0.04653572603773675,
  '03':-0.04258821817055549,'11':-0.004941587091915584,'12':-0.00880651602141132,
  '13':0.04886514742107004,'22':-0.04836748932831471,'23':0.021038051620774753,'33':0};
const orbit=i=>[Math.abs(i%7-3),Math.abs(Math.floor(i/7)-3)].sort();
const T=Array.from({length:49},(_,i)=>kernelByOrbit[orbit(i).join('')]);
let acc=T.map((_,i)=>Number(i===24));
pick('rule','signed');
for(let n=1;n<=8;n++){
  acc=acc.map((_,i)=>T.reduce((v,t,j)=>v+t*acc[(i%7-j%7+10)%7+7*((Math.floor(i/7)-Math.floor(j/7)+10)%7)],0));
  pick('power',n);
  assert(Math.abs(acc.reduce((a,b)=>a+b,0)-1)<1e-13);
  assert.equal(read('weight'),n===8?'≈ 0.000006522':'0');
  assert.equal(read('count'),n===8?'49 of 49':'45 of 49');
  assert.equal(read('first'),'8');
  assert.equal(read('radius'),n===8?'6 / 6':'5 / 6');
  assert.equal(cells.length,49);
  cells.forEach((cell,i)=>{
    const corner=orbit(i).join('')==='33';
    assert.equal(cell.classList.has('s51-negative'),acc[i]<-1e-12);
    assert.equal(cell.classList.has('s51-on'),Math.abs(acc[i])>1e-12);
    if(corner && n<8){assert(Math.abs(acc[i])<1e-14);return;}
    const key='('+orbit(i).join(',')+') has weight approximately ';
    const val=parseFloat(read('description').split(key)[1]);
    assert(Math.abs(val-acc[i])<Math.abs(acc[i])*0.000006);
  });
}
console.log('Batch 51 passed all 32 rule powers, every shift sign, exact corner controls and an independent signed convolution.');
