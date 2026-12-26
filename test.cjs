
const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const app=read('app.js');
const {chips,watch,racks,lab,kvGB,memory,site,demand,economics,stale,defaults,legacy}=
 vm.runInNewContext([read('chips.js'),read('watch.js'),read('engine.js'),app.slice(0,app.indexOf('// Version 1.0 links'))+app.match(/const legacy=.*;/)[0], '({chips,watch,racks,lab,kvGB,memory,site,demand,economics,stale,defaults,legacy})'].join('\n'));
let tested=0;
function check(x,what){assert.ok(x,what);tested++}
function near(a,b,e=.0001){check(Math.abs(a-b)<e,`${a} expected ${b}`)}
const chip=id=>chips.find(x=>x.id===id);
const run=(o={},id='d270')=>lab({...defaults,...o},chip(id));
check(new Set(chips.map(c=>c.id)).size===chips.length,'unique devices');
for(const c of chips){
 check(c.sources.length && c.sources.every(u=>new URL(u).protocol==='https:'),c.id);
 check(['gb','bw','bf16','w'].every(k=>c[k]===null||c[k]>0),'positive or missing '+c.id);
}
for(const w of watch)check(w.signal&&w.proof&&new URL(w.url).protocol==='https:',w.vendor);
near(memory(chip('d270')),171.79,.01);
near(kvGB('llama',32768,2),10.73741824);
near(kvGB('deep',32768,2),2.3027,.001);
near(kvGB('oss',32768,2),2*18*8*64*2*(32768+128)/1e9);
check(kvGB('unknown',5,2)===null&&run({model:'q4'}).unsupported,'unsupported caches');
check(run({},'trn3sr').unsupported,'paired exclusion');
[1,4,8,16,32].forEach((users,i)=>near(run({users}).need,[52.6,89.6,139,237.8,435.4][i],.051));
near(run({cache:1}).cache,run().cache/2);
near(run({prompt:32768,shared:50}).cache,4.5*run().per);
near(run().expected.peak,12.4,.03);
near(run().expected.estimate,9.3,.03);
near(run().expected.required,2.42,.01);
near(run({expected:8192}).expected.peak,26.55,.04);
near(run({accept:2.6}).expected.peak,32.3,.06);
check(run({users:32},'d480').expected.peak===null,'no invented partner bandwidth');
check(run({users:16}).devices===2&&run({users:16}).expected.peak===null,'multi-chip speed withheld');
check(run({compute:'int4'},'mi350x').time===null,'precision guard');
near(run({override:1,prompt:32768}).planned,9.17504);
check(run({override:1,prompt:2048}).planned<2,'short prefill');
near(demand(defaults).users,1125);
near(demand(defaults).output,20833.333,.01);
const m=racks.find(r=>r.id==='maia300');
const old={...defaults,...legacy}, rack=id=>racks.find(r=>r.id===id);
near(site(old,m).chip,91.2);
near(site(old,m).gross,167*1.08*1.3);
near(site(old,m).count,426);
near(site({...old,online:2031},m).count,0);
near(site(old,rack('rubin')).count,0);
near(site(old,rack('b200')).count,600);
// v1.1 defaults: every reference system fits, and grid power binds the liquid-cooled ones.
near(site(defaults,rack('rubin')).count,Math.floor(100000/(227*1.08*1.3)));
check(racks.every(r=>site(defaults,r).count>0),'default site fits every system');
near(site(defaults,rack('b200')).kw,28.6);
near(site(defaults,rack('b200')).n,16);
near(site({...defaults,air:60},rack('b200')).n,32);
near(site({...defaults,air:60,density:42.9},rack('b200')).n,24);
check(site({...defaults,air:60,density:42.9},rack('b200')).count>0,'exact density limit fits');
check(site({...defaults,air:10},rack('b200')).binding==='Air limit','air limit');
check(['rubin','mi455x','maia300'].every(id=>site({...defaults,liquid:'No'},rack(id)).count===0),'liquid cooling required');
// Mixture-of-experts reads: one user touches the active set, a very large batch touches everything.
for(const [model,active,total] of [['oss',5.1,117],['deep',37,671],['qwen',3.3,30.5]]){
 const read=users=>run({model,users,bits:8,cache:2,max:1,expected:1,prompt:1},'mi455x').expected.read-users*kvGB(model,1,2);
 near(read(1),active,.001);near(read(100000),total,.001);
}
check(run({model:'oss'},'mi455x').expected.estimate>0,'GPT-OSS decode');
near(lab({...defaults,compute:'fp8'},{...chip('mi455x'),fp8:20000}).pf,20);
check([...chips,...watch].every(x=>/^\d{4}-\d\d-\d\d$/.test(x.checked)),'every record carries a check date');
check(chips.every(c=>Array.isArray(c.unconfirmed)),'every device lists unconfirmed fields');
check(chips.every(c=>!c.fp8||(c.fp8>0&&c.fp8_basis)),'every FP8 peak states its basis');
near(memory(chip('mi300x')),206.158,.01);
check(stale({}),'undated evidence is stale');
check(economics(defaults,m,60).unit===null,'cost withheld');
const fixture={...defaults,rate:0,measured:1400,system:2000000,ops:0,spares:0,build:0,fabric:0};
near(economics(fixture,m,30).unit/economics(fixture,m,90).unit,3);
check(economics(fixture,m,90).kwh>0,'free electricity still uses energy');
check(stale({checked:'2026-01-01'},Date.parse('2026-05-02')),'stale evidence');
// The guide's cause-and-effect statements must match the calculations.
const guideText=vm.runInNewContext(read('guide.js')+';({HELP,TOUR,EFFECTS,PATHS,GLOSSARY})');
const pageIds=[...app.match(/const pages=\{(.*?)\};/)[1].matchAll(/(\w+):'/g)].map(x=>x[1]);
check(pageIds.every(p=>p==='guide'||guideText.HELP[p]),'every page has help');
check(pageIds[0]==='guide'&&defaults.page==='guide'&&legacy.page==='outlook','guide opens first, older links keep the outlook');
check(guideText.TOUR.map(t=>t.page).join()===pageIds.slice(1).join(),'tour visits every page in menu order');
check(guideText.TOUR.some(t=>t.see.includes(`${chips.length} devices`))&&guideText.TOUR.some(t=>t.see.startsWith(`${watch.length} companies`)),'tour counts match the data');
check([...guideText.EFFECTS.map(e=>e.page),...guideText.PATHS.flatMap(p=>p[2].map(x=>x[0]))].every(p=>pageIds.includes(p)),'guide links resolve');
const R=rack('rubin'), S=o=>site({...defaults,...o},R), B=o=>run(o,'b200'), costs=o=>economics({...fixture,rate:9.14,...o},R,o.util??60);
const effects={
 pue:()=>S({pue:1.5}).gridRacks<S({}).gridRacks&&S({pue:1.5}).coolingRacks===S({}).coolingRacks&&costs({pue:1.5}).energy>costs({}).energy,
 density:()=>S({density:226,mw:5000}).count===0&&site({...defaults,density:20},rack('b200')).n===8&&site({...defaults,density:20},rack('b200')).count>0,
 cool:()=>S({cool:200}).count===S({}).count&&S({cool:60}).binding==='Cooling'&&S({cool:70}).count>S({cool:60}).count,
 users:()=>B({users:9}).need>B({}).need&&B({users:9}).expected.estimate<B({}).expected.estimate&&B({users:9}).planned===B({}).planned,
 bits:()=>B({users:2,bits:4}).need<B({users:2,bits:8}).need&&B({users:2,bits:4}).expected.estimate>B({users:2,bits:8}).expected.estimate,
 prompt:()=>B({prompt:4000}).planned>B({}).planned&&B({prompt:4000}).need===B({}).need,
 util:()=>costs({util:90}).energy>costs({util:30}).energy&&costs({util:90}).unit<costs({util:30}).unit,
 measured:()=>Math.abs(costs({measured:2800}).unit*2-costs({}).unit)<1e-9&&costs({measured:2800}).energy===costs({}).energy
};
for(const e of guideText.EFFECTS)check(effects[e.id]?.(),'guide effect '+e.id);
check(Object.keys(effects).length===guideText.EFFECTS.length,'every effect is tested');
console.log(`${tested} checks passed for ${chips.length} device records and ${watch.length} watchlist entries`);

