const vm = require('node:vm');
const assert = require('node:assert/strict');
const code = require('node:fs').readFileSync('docs/assets/atlas-visits.js','utf8');
function run(host,hash='',opt=false) {
  let time=0, top=0, tick, focused=true;
  const listeners={}, events=[], storage=new Map();
  const article={prepend(){},getBoundingClientRect:()=>({top,height:2000,bottom:top+2000})};
  const document={visibilityState:'visible',hasFocus:()=>focused,createElement:()=>({}),
    referrer:'https://'+host+'/thread?secret=1',querySelector:()=>article,
    getElementById:()=>({src:'https://example.org/resource.gif?p=wiki/test'}),
    body:{appendChild:i=>events.push(new URL(i.src))},addEventListener(){}};
  const window={addEventListener:(n,f)=>listeners[n]=f}; window.top=window;
  vm.runInNewContext(code,{document,window,innerHeight:600,location:{hostname:'proteinfolding-grokbot.github.io',hash},
    URL,Image:class{},performance:{now:()=>time},navigator:{globalPrivacyControl:opt},
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    setInterval:f=>tick=f});
  if (opt || hash) return assert.equal(events.length,0);
  assert.equal(events.length,1);
  assert.equal(events[0].href.includes('secret'),false);
  const advance=n=>{while(n--){time+=1000;tick()}};
  const count=m=>events.filter(u=>u.searchParams.get('m')===m).length;
  focused=false;advance(35);focused=true;document.visibilityState='hidden';advance(40);
  assert.equal(events.length,1);document.visibilityState='visible';
  listeners.wheel({isTrusted:false});advance(40);assert.equal(events.length,1);
  listeners.wheel({isTrusted:true});advance(32);
  assert.equal(count('t30'),1);assert.equal(count('d25'),1);assert.equal(count('engaged'),0);
  top=-500;advance(2);assert.equal(count('engaged'),1);
  advance(60);assert.equal(count('t60'),0);
  listeners.keydown({isTrusted:true});top=-1300;advance(35);
  assert.equal(count('engaged'),1);assert.equal(count('t60'),1);assert.equal(count('d90'),1);
  assert.equal(events.filter(u=>u.pathname==='/visit.gif').length,1);
  return events[0].searchParams.get('s');
}
for(const [h,n] of Object.entries({'gemini.google.com':'Gemini','chatgpt.com':'ChatGPT','claude.ai':'Claude',
 'grok.com':'Grok','perplexity.ai':'Perplexity','google.com':'search','other.example':'other'})) assert.equal(run(h),n);
run('google.com','#atlas-ignore');run('google.com','',true);
console.log('Readership tests passed');
