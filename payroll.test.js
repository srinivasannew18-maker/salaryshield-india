const {test}=require('node:test');const assert=require('node:assert/strict');const {calculate}=require('./payroll');const p={gross:30000,otWage:15000,hours:200,otHours:10,multiplier:2,pfWage:20000,pfCap:15000,pfRate:12,esiWage:20000,esiRate:.75,other:500,lastWage:26000,years:5,months:6,actual:29000};for(const [key,value] of Object.entries({ot:1500,gross:31500,pf:1800,esi:150,deductions:2450,net:29050,gratuity:75000,difference:-50}))test(key,()=>assert.equal(calculate(p)[key],value));test('seven months rounds up',()=>assert.equal(calculate({...p,months:7}).gratuity,90000));test('uncapped PF',()=>assert.equal(calculate({...p,pfCap:0}).pf,2400));test('zero coverage',()=>assert.equal(calculate({...p,pfRate:0,esiRate:0}).deductions,500));test('gratuity cap',()=>assert.equal(calculate({...p,lastWage:1000000,years:40}).gratuity,2000000));for(const patch of [{hours:0},{gross:-1},{months:12},{years:1.5},{pfRate:101},{gross:NaN}])test('reject '+JSON.stringify(patch),()=>assert.throws(()=>calculate({...p,...patch})));
test('missing input rejected',()=>{const q={...p};delete q.gross;assert.throws(()=>calculate(q));});
test('negative net is retained',()=>assert.equal(calculate({...p,other:40000}).net,-10450));
test('zero overtime',()=>assert.equal(calculate({...p,otHours:0}).ot,0));
test('invalid ESI rate',()=>assert.throws(()=>calculate({...p,esiRate:101})));
test('invalid multiplier',()=>assert.throws(()=>calculate({...p,multiplier:0})));
const simpleV3=require('./simple.js').simple;
require('node:test')('beginner sample',()=>require('node:assert/strict').deepEqual(simpleV3(10000,500,600,75,100),{gross:10500,deductions:775,net:9725}));
require('node:test')('beginner rejects unknown',()=>require('node:assert/strict').throws(()=>simpleV3(10000,NaN,0,0,0)));
require('node:test')('beginner zero deductions',()=>require('node:assert/strict').equal(simpleV3(8000,0,0,0,0).net,8000));

const {quick,check,parseSlip}=require('./payroll.js');
const v4test=require('node:test'), v4assert=require('node:assert/strict');
v4test('quick 25000',()=>v4assert.deepEqual(quick(25000),{basic:25000,pf:3000,annual:36000,remaining:22000}));
v4test('quick low salary',()=>v4assert.equal(quick(8000).remaining,7040));
v4test('quick zero',()=>v4assert.equal(quick(0).pf,0));
v4test('quick rejects missing',()=>v4assert.throws(()=>quick('')));
v4test('quick rejects negative',()=>v4assert.throws(()=>quick(-1)));
v4test('quick rejects infinity',()=>v4assert.throws(()=>quick(Infinity)));
v4test('quick rejects too large',()=>v4assert.throws(()=>quick(1e9)));
v4test('quick rounds',()=>v4assert.equal(quick(1234.56).pf,148.15));
v4test('check exact',()=>v4assert.deepEqual(check(15000,1200,13800),{gross:15000,deductions:1200,net:13800,difference:0}));
v4test('check difference sign',()=>v4assert.equal(check(15000,1200,13000).difference,-800));
v4test('check missing actual',()=>v4assert.equal(check(10000,500,'').difference,null));
v4test('check negative net visible',()=>v4assert.equal(check(100,200,'').net,-100));
v4test('check rejects missing deduction',()=>v4assert.throws(()=>check(100,'','')));
v4test('parse known lines',()=>v4assert.deepEqual(parseSlip('Basic: 10,000\nGross: 15,000\nTotal deductions: 1,200\nNet pay: 13,800'),{basic:10000,gross:15000,deductions:1200,actual:13800}));
v4test('parse ignores personal and unknown lines',()=>v4assert.deepEqual(parseSlip('ID: 12345\nPF: 600'),{}));
v4test('parse duplicate conflicting gross',()=>v4assert.equal(parseSlip('Gross: 15000\nGross: 16000').gross,null));
v4test('parse Tamil',()=>v4assert.equal(parseSlip('அடிப்படை சம்பளம்: 8000').basic,8000));


test('employee tips schema and uniqueness',()=>{
  const fs=require('node:fs');
  const d=JSON.parse(fs.readFileSync(__dirname+'/employee-tips.json','utf8'));
  assert.equal(d.version,1);assert.equal(d.goal,365);
  assert.deepEqual(d.languageOrder,['en','ta','hi','te','kn']);
  assert.ok(d.tips.length>=7&&d.tips.length<=365);
  for(const key of ['id','date','topic'])assert.equal(new Set(d.tips.map(x=>x[key])).size,d.tips.length);
  for(const [j,x] of d.tips.entries()){
    assert.equal(x.id,j+1);assert.match(x.date,/^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(x.date+'T00:00:00Z').toISOString().slice(0,10),x.date);
    assert.ok(typeof x.topic==='string'&&x.topic.length>0);
    for(const key of ['title','action']){
      assert.equal(x[key].length,5);assert.ok(x[key].every(s=>typeof s==='string'&&s.trim().length>0));
    }
    if(x.source){const u=new URL(x.source.url);assert.equal(u.protocol,'https:');assert.ok(u.hostname.endsWith('.gov.in'));assert.ok(x.source.name);}
  }
});
test('employee hub JavaScript syntax and navigation',()=>{
  const fs=require('node:fs'),vm=require('node:vm');
  const hub=fs.readFileSync(__dirname+'/employee-hub.html','utf8');
  const main=fs.readFileSync(__dirname+'/index.html','utf8');
  assert.match(main,/employee-hub\.html#pro-tips/);
  assert.match(hub,/id="pro-tips"/);
  const scripts=[...hub.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length>0);for(const x of scripts)new vm.Script(x[1]);
});
test('employee tips unlock at 06:00 India time',()=>{
  const fs=require('node:fs'),vm=require('node:vm');
  const hub=fs.readFileSync(__dirname+'/employee-hub.html','utf8');
  const match=hub.match(/function availableTips\(\)\{[^\n]+\}/);
  assert.ok(match);
  const data=JSON.parse(fs.readFileSync(__dirname+'/employee-tips.json','utf8'));
  const get=iso=>vm.runInNewContext(match[0]+';availableTips().map(x=>x.id).join(",")',{Date:class extends Date{static now(){return Date.parse(iso)}},tipFeed:data,validTip:()=>true});
  assert.equal(get('2027-01-02T00:29:59Z'),'1');
  assert.equal(get('2027-01-02T00:30:00Z'),'2,1');
});
