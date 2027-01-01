'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8');
test('security: JavaScript parses and calculators disallow external scripts, forms and frames',()=>{
  for(const p of ['app.js','payroll.js','employee-hub.js','privacy.js'])new vm.Script(read(p),{filename:p});
  for(const p of ['index.html','employee-hub.html']){
    const html=read(p);
    const policy=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1];
    assert.ok(policy,p+' CSP missing');
    for(const rule of ["default-src 'none'","script-src 'self'","object-src 'none'","form-action 'none'","base-uri 'none'","frame-src 'none'"])assert.ok(policy.includes(rule),p+' '+rule);
    assert.ok(policy.includes(p==='index.html'?"connect-src 'none'":"connect-src 'self'"));
    assert.doesNotMatch(policy,/script-src[^;]*unsafe-/);
    assert.match(html,/<meta name="referrer" content="no-referrer">/);
    assert.match(html,/<script defer src="privacy\.js"><\/script>/);
    assert.match(html,/id="privacy-clear"/);
    assert.doesNotMatch(html,/<script\s+src="https?:|<script>\s*[^<]/i);
  }
});
test('security: no persistent storage or remote salary transport in application source',()=>{
  for(const p of ['app.js','employee-hub.js','payroll.js','privacy.js']){
    const js=read(p);
    assert.doesNotMatch(js,/\b(?:localStorage|sessionStorage|indexedDB|XMLHttpRequest|sendBeacon|WebSocket)\b|document\.cookie/);
    if(p==='app.js'||p==='payroll.js'||p==='privacy.js')assert.doesNotMatch(js,/\bfetch\s*\(/);
    if(p==='employee-hub.js')assert.deepEqual([...js.matchAll(/\bfetch\('([^']+)'/g)].map(x=>x[1]).sort(),['employee-tips.json','employee-updates.json']);
  }
  assert.match(read('app.js'),/r\.processLocally=true/);
  assert.match(read('app.js'),/v\.localService===true/);
  assert.match(read('employee-hub.js'),/x\.localService===true/);
  assert.match(read('app.js'),/epoch===privacyEpoch/);
});
function simulatePrivacy(){
  const listeners=new Map(), docListeners=new Map(), timers=new Map(), elements=new Map();
  let counter=0, clears=0, clock=10000;
  function on(map,event,fn){if(!map.has(event))map.set(event,[]);map.get(event).push(fn)}
  function fire(map,event,payload={}){for(const fn of map.get(event)||[])fn(payload)}
  function element(id){if(!elements.has(id)){const handlers=new Map();elements.set(id,{textContent:'',addEventListener:(event,fn)=>on(handlers,event,fn),click:()=>fire(handlers,'click')})}return elements.get(id)}
  const inputs=[{attrs:{},setAttribute(k,v){this.attrs[k]=v}}];
  const document={documentElement:{lang:'en'},body:{},hidden:false,getElementById:element,querySelectorAll:()=>inputs,addEventListener:(k,f)=>on(docListeners,k,f)};
  const window={addEventListener:(k,f)=>on(listeners,k,f),dispatchEvent:(event)=>{if(event.type==='namma:clear-private-data')clears++;fire(listeners,event.type,event)}};
  const sandbox={document,window,MutationObserver:class{observe(){}},Event:class{constructor(type){this.type=type}},Date:{now:()=>clock},setTimeout:(fn,ms)=>{const id=++counter;timers.set(id,{fn,ms});return id},clearTimeout:id=>timers.delete(id)};
  vm.runInNewContext(read('privacy.js'),sandbox);
  return {element,inputs,timers,document,clearCount:()=>clears,emit:(name,payload)=>fire(listeners,name,payload),docEmit:(name,payload)=>fire(docListeners,name,payload),advance:ms=>{clock+=ms}};
}
test('security: manual clear, page exit, cache restoration and idle reset fire',()=>{
  const s=simulatePrivacy();
  assert.equal(s.inputs[0].attrs.autocomplete,'off');
  assert.equal(s.timers.size,1);
  s.element('privacy-clear').click();assert.equal(s.clearCount(),1);
  assert.match(s.element('privacy-status').textContent,/cleared/i);
  s.emit('pagehide');assert.equal(s.clearCount(),2);
  s.emit('pageshow',{persisted:true});assert.equal(s.clearCount(),3);
  const timer=[...s.timers.values()][0];assert.equal(timer.ms,300000);
  timer.fn();assert.equal(s.clearCount(),4);
  s.docEmit('input');s.advance(300000);s.docEmit('visibilitychange');assert.equal(s.clearCount(),5);
});
