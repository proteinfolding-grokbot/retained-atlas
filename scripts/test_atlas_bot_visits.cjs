// Offline checks only. Never connect to the analytics service.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(__dirname + '/../docs/assets/atlas-visits.js','utf8');
function visit(query, host='proteinfolding-grokbot.github.io', privacy=false) {
  const url = new URL('https://' + host + '/retained-atlas/wiki/?q=abc' + query + '#topic');
  let sent = [], storage = 0, clean, timer;
  const article = {getBoundingClientRect:()=>({height:500,top:0,bottom:500})};
  let now=0;
  const env = {
    URL, location:url, navigator:{globalPrivacyControl:privacy}, window:{addEventListener(){}},
    history:{state:{},replaceState(_,title,address){clean=address}},
    document:{readyState:'complete',documentElement:{dataset:{}},visibilityState:'visible',
      hasFocus:()=>true,addEventListener(){},querySelector:()=>article,
      getElementById:()=>({src:'https://example.invalid/resource.gif?p=wiki'}),
      body:{appendChild(img){sent.push(new URL(img.src).pathname)}}},
    Image:class {},localStorage:{getItem(){storage++},setItem(){storage++}},
    performance:{now:()=>now},innerHeight:800,setInterval(fn){timer=fn}
  };
  vm.runInNewContext(source,env);
  for(let i=0;i<31;i++){now+=1000;timer?.()}
  return {sent,storage,clean,bot:env.document.documentElement.dataset.atlasBot};
}
for(const host of ['proteinfolding-grokbot.github.io','aaronspradlin.grok.me']){
  for(const bot of ['genesis','c3','followup','wiki-check','grok']){
    const r=visit('&atlas_bot='+bot,host);
    assert.deepEqual(r.sent,[]);
    assert.equal(r.bot,bot);
    assert.equal(r.storage,0);
    assert.equal(r.clean,'https://'+host+'/retained-atlas/wiki/?q=abc#topic');
  }
  for(const q of ['', '&atlas_bot=unknown','&atlas_bot=','&atlas_bot=c3&atlas_bot=genesis']){
    assert.deepEqual(visit(q,host).sent,['/visit.gif','/read.gif','/read.gif']);
  }
  assert.deepEqual(visit('',host,true).sent,[]);
}
console.log('Bot exclusions, ordinary navigation and privacy checks passed.');
