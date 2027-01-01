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

test('employee education: local scripts, five-language content and safe navigation',()=>{
  for(const p of ['employee-health','employee-benefits']){
    const html=read(p+'.html'),js=read(p+'.js');
    new vm.Script(js,{filename:p+'.js'});
    assert.match(html,/connect-src 'none'/);
    assert.match(html,/form-action 'none'/);
    assert.match(html,/script-src 'self'/);
    assert.ok(html.includes('src="'+p+'.js"'));
    assert.doesNotMatch(js,/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|indexedDB|sendBeacon|WebSocket)\b|document\.cookie/);
    assert.match(js,/localService===true/);
    const json=js.match(/const D=(\{[^\n]+\});\n/);
    assert.ok(json,p+' public content');
    const d=JSON.parse(json[1]);
    const validateStrings=x=>{assert.equal(x.length,5);assert.ok(x.every(v=>typeof v==='string'&&v.trim()))};
    if(p==='employee-health'){
      assert.equal(d.shifts.length,3);
      assert.deepEqual(d.shifts.map(x=>x.hours),['06:00–14:00','14:00–22:00','22:00–06:00']);
      for(const shift of d.shifts){
        validateStrings(shift.name);
        const [start,end]=shift.sleep.split('–').map(x=>{const [h,m]=x.split(':').map(Number);return h*60+m});
        assert.equal((end-start+1440)%1440,480);
        for(const [,text] of shift.steps)validateStrings(text);
      }
      for(const c of d.cards){validateStrings(c[1]);validateStrings(c[2])}
      Object.values(d.labels).forEach(validateStrings);
    }else{
      assert.equal(d.cards.length,8);
      for(const c of d.cards){validateStrings(c.slice(0,5));validateStrings(c[5]);assert.equal(new URL(c[6]).protocol,'https:')}
      Object.values(d.ui).forEach(validateStrings);
    }
    assert.ok(read('index.html').includes(p+'.html'));
    assert.ok(read('employee-hub.html').includes(p+'.html'));
    assert.ok(read('sitemap.xml').includes(p+'.html'));
  }
});
