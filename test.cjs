
const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const app=read('app.js');
const {chips,watch,racks,lab,kvGB,memory,site,demand,economics,stale,defaults}=
 vm.runInNewContext([read('chips.js'),read('watch.js'),read('engine.js'),app.slice(0,app.indexOf('let s=')), '({chips,watch,racks,lab,kvGB,memory,site,demand,economics,stale,defaults})'].join('\n'));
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
check(run({compute:'fp8'},'mi350x').time===null,'precision guard');
near(run({override:1,prompt:32768}).planned,9.17504);
check(run({override:1,prompt:2048}).planned<2,'short prefill');
near(demand(defaults).users,1125);
near(demand(defaults).output,20833.333,.01);
const m=racks.find(r=>r.id==='maia300');
near(site(defaults,m).chip,91.2);
near(site(defaults,m).gross,167*1.08*1.3);
near(site(defaults,m).count,426);
near(site({...defaults,online:2031},m).count,0);
near(site(defaults,racks.find(r=>r.id==='rubin')).count,0);
check(economics(defaults,m,60).unit===null,'cost withheld');
const fixture={...defaults,rate:0,measured:1400,system:2000000,ops:0,spares:0,build:0,fabric:0};
near(economics(fixture,m,30).unit/economics(fixture,m,90).unit,3);
check(economics(fixture,m,90).kwh>0,'free electricity still uses energy');
check(stale({checked:'2026-01-01'},Date.parse('2026-05-02')),'stale evidence');
console.log(`${tested} checks passed for ${chips.length} device records and ${watch.length} watchlist entries`);

