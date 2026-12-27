
'use strict';
const $=q=>document.querySelector(q), by=id=>chips.find(c=>c.id===id);
const pages={guide:'How it works',outlook:'2030 outlook',compare:'Accelerators',inference:'Inference lab',cost:'Economics',pipeline:'Roadmap',signals:'Watchlist',method:'Methods'};
const deviceGroups=['Frontier','Cloud deployed','Business AI','Local AI'];
const modelGroups=['Frontier','Everyday use','Budget & fast'];
// Each scenario belongs to one system. Sourced estimates prefill gaps and stay editable.
const rackFields={};
for(const r of racks){
 if(r.kw==null)rackFields[r.id+'Kw']=r.est?.Kw??null;
 if(r.n==null)rackFields[r.id+'Chips']=null;
 if(r.cooling==='Unknown')rackFields[r.id+'Cooling']=r.est?.Cooling??'Unknown';
}
const defaults={...rackFields,category:'All',page:'guide',rack:'rubin',mw:100,cool:90,slots:600,online:2028,density:275,air:40,liquid:'Yes',pue:1.3,other:8,busy:85,idle:30,util:60,rate:9.14,system:null,fabric:null,build:null,ops:null,spares:null,life:5,residual:0,measured:null,rent:null,model:'llama',chip:'b200',bits:4,cache:2,users:8,shared:0,allow:15,expected:32768,max:32768,prompt:2000,out:500,ttft:2,speed:20,accept:1,eff:75,mfu:50,compute:'bf16',override:null,budget:90,daily:1000000,share:15,burst:1,unit:'GB',access:'All',vendor:'All',stage:'All',sort:'Featured',region:'All',lever:'All',show:'Include targets',growth:14.4,asof:'2026-12',metric:'kW per rack',pick:'d270,b200,mi455x,tpu8i'};
// Version 1.0 links omitted values equal to the defaults of that release. Restore those first.
const legacy={page:'outlook',rack:'maia300',density:200,air:60,rate:8.51,chip:'d270'};
let s={...defaults}, query='',observer=false,more8=false,liveTimer;
const phone=matchMedia('(max-width:760px)');
const fmt=(x,d=1)=>x==null||!isFinite(x)?'—':Number(x).toLocaleString('en-US',{maximumFractionDigits:d});
const usd=x=>x==null?'—':'$'+(x>=1000?fmt(x,0):x>=1?fmt(x,2):Number(x).toLocaleString('en-US',{maximumSignificantDigits:3})), esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const source=(url,label='Source')=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
const tag=(val,kind='')=>`<span class="tag ${kind}">${esc(val)}</span>`;
const box=html=>`<section class="box">${html}</section>`;
function head(k,t,p){
 const i=TOUR.findIndex(item=>item.page===s.page);
 return `<div class="head"><div>
 <div class="eyebrow"><span class="round">${i+1}</span> ${k}</div>
 <h1><span class="swash">${t}</span></h1><p>${p}</p>
 </div>${vignette(s.page)}</div>`;
}
const stats=arr=>`<div class="stats">${arr.map(([a,b,c])=>`<div class="stat"><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join('')}</div>`;
const table=(headers,rows)=>`<div class="scroll"><table><thead><tr>${headers.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const tr=(arr,pick=false,extra=false)=>`<tr class="${pick?'pick':''}${extra?' extra':''}">${arr.map(x=>`<td>${x}</td>`).join('')}</tr>`;
const num=(k,label,min=0,max=1e12,step='any')=>`<label>${label}<input type="number" ${defaults[k]===null||Object.hasOwn(rackFields,k)?'placeholder="Unknown"':'required'} data-key="${k}" value="${s[k]??''}" min="${min}" max="${max}" step="${step}"></label>`;
function select(k,label,choices){
 function option(x){
  if(x.rows)return `<optgroup label="${esc(x.title)}">${x.rows.map(option).join('')}</optgroup>`;
  const [v,n]=Array.isArray(x)?x:[x,x];
  return `<option value="${esc(v)}" ${String(v)===String(s[k])?'selected':''}>${esc(n)}</option>`;
 }
 return `<label>${label}<select data-key="${k}">${choices.map(option).join('')}</select></label>`;
}
const options=(rows,k)=>['All',...new Set(rows.map(r=>r[k]).sort())];
const group=(a,duo=false)=>`<div class="inputs ${duo?'duo':''}">${a.join('')}</div>`;
const seg=(k,choices)=>`<div class="seg">${choices.map(x=>`<button data-set="${k}" data-v="${x}" aria-pressed="${s[k]===x}" class="${s[k]===x?'active':''}">${x}</button>`).join('')}</div>`;
const go=(page,txt,cls='line')=>`<button data-go="${page}" class="${cls}">${txt}</button>`;
const details=(t,h,open=false)=>`<details ${open?'open':''}><summary>${t}</summary>${h}</details>`;
const palette=['#156ab2','#117d69','#ce5925','#8651aa'];
const gridPower='https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary', pueRef='https://intelligence.uptimeinstitute.com/resource/growing-pue-advantage-larger-data-centers', energyRef='https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_b';
const rackOptions=()=>select('rack','Reference system',rackGroups.map(({title,rows})=>({title,rows:rows.map(r=>[r.id,r.vendor+' '+r.name])})));
const rackGroups=[
 {title:'Published power figures',rows:racks.filter(r=>r.kw!=null)},
 ...['Google','AWS'].map(v=>({title:v+' · cloud scenarios',rows:racks.filter(r=>r.vendor===v)}))
];
const rackSource=r=>source(r.url,r.vendor+' '+r.name)+(r.url2?' · '+source(r.url2,'Details'):'');
function rackInputs(r){
 if(r.kw!=null)return '';
 const fields=[num(r.id+'Kw','kW / rack',1,10000)];
 if(!r.n)fields.push(num(r.id+'Chips','Chips / rack',1,10000,1));
 if(r.cooling==='Unknown')fields.push(select(r.id+'Cooling','Cooling',['Unknown','Air','Liquid']));
 return `<div class="rackinputs"><b>${r.vendor} ${r.name} · rack inputs</b>
 <p class="small">${r.basis} ${rackSource(r)}</p>${estimateNote(r)}${group(fields)}
 <p class="small">Replace an estimate with your own figure for one complete rack, including hosts and switches. These entries stay with this system in your scenario.</p></div>`;
}
const estimateNote=r=>r.est?`<p class="small"><b>${r.est.Kw?r.est.kind+' estimate · '+fmt(r.est.Kw)+' kW':'Rack power not found'}</b> · ${r.est.note} ${r.est.conf?`Our confidence${r.est.Kw?'':r.est.Cooling?' in the cooling type':' in that figure'}: ${r.est.conf}%.`:''} ${r.est.links.map(([n,u])=>source(u,n)).join(' · ')}</p>`:'';
const chosen=()=>racks.find(r=>r.id===s.rack);
function outlook(){
return head('Site readiness','2030 outlook','See which AI systems fit a power budget, where cooling becomes a constraint and what it takes to deliver inference at scale.')+`<div id="global">${globalMetrics()}</div>
<div id="site" class="split"><div id="rackplot">${rackPlot()}</div>
${box(`<div class="row"><h2>Site assumptions</h2>${tag('Editable')}</div>${group([num('mw','Grid supply · MW',1),num('density','Rack limit · kW',1),num('cool','Cooling · MW thermal',1),select('liquid','Liquid cooling at racks',['Yes','No']),num('air','Air cooling limit · kW/rack',1,200),num('slots','Rack positions',1,1e6,1),num('pue','Design PUE',1,4),num('other','Other IT · %',0,200),num('online','Grid online · year',2026,2040,1),rackOptions()],true)}
<p class="note">Hypothetical site. The air limit is a planning assumption, so replace it with your facility’s design value. Other IT covers shared network and storage loads. PUE applies once. ${source(pueRef,'PUE context')}</p><div class="actions"><button data-preset="retrofit" class="line">Retrofit</button><button data-preset="greenfield" class="line">New build</button></div>`)}</div>
<div id="racktable">${rackTable()}</div>
${box(`<div class="row"><h2>What changes the investment case?</h2>${go('cost','Model economics →')}</div>
<div class="cards"><div><h3>Power delivery</h3><p>Compare contracted capacity with energization dates. A delayed substation can strand purchased accelerators. Check grid agreements, feed redundancy and ramp schedules.</p></div><div><h3>Cooling and construction</h3><p>Confirm usable rack density, coolant distribution, heat rejection and floor loading. A site can have spare megawatts while a row exceeds its cooling limit.</p></div><div><h3>Delivered inference</h3><p>Request measured, quality-matched tokens per second and wall power under a latency target. More installed chips can still mean fewer usable tokens.</p></div></div>`)}`;
}
function globalMetrics(){
 const r=chosen(), v=site(s,r);
 return stats([['All data centers · 2030','950 TWh',`${source(gridPower,'IEA projection')} · all data centers, +96% from 2025`],['AI-focused sites','3×',`Electricity use, 2025 to 2030 · ${source(gridPower,'IEA')}`],['Site power',fmt(s.mw)+' MW','Illustrative grid connection'],[r.name+' · 2030',v.pending?'Pending':fmt(v.count,0)+' racks',v.pending?v.binding:(r.kw==null?origin(s,r,'Kw')+' kW · ':'Limited by ')+v.binding.toLowerCase()]])
}
function rackPlot(){
 return box(`<div class="row"><h2>Rack readiness</h2>${seg('metric',['kW per rack','Chips per rack','Racks online','Accelerators'])}</div>
 <p class="small">Select a system to inspect it. Google and AWS publish layouts but not rack power. Values marked Reported or Derived are estimates you can replace.</p>
 <div id="rackbars">${rackBars()}</div>${rackInputs(chosen())}
 <div id="insight">${rackInsight()}</div>
 <p class="note">Capacity screen only. Thermal design power, AC input and rack envelopes differ. Chip counts alone cannot establish speed or availability.</p>`);
}
function rackBars(){
 const key=s.metric, power=key==='kW per rack', chipsPer=key==='Chips per rack';
 const data=racks.map(r=>{const v=site(s,r);return {r,v,value:power?v.kw:chipsPer?v.n:key==='Racks online'?v.count:v.devices}});
 const max=Math.max(...data.map(d=>d.value??0),power?s.density:0,1)*1.05;
 return rackGroups.map(({title,rows},i)=>`<h3 class="band">${title}</h3>`+data.filter(d=>rows.includes(d.r)).map(({r,v,value})=>{
  const selected=r.id===s.rack;
  const caption=chipsPer?(r.pair?2*v.n+' per pair':'Per rack'):power?(v.n==null?'Chips unknown':r.pair?v.n+' per rack × 2':v.n+' chips/rack'):v.binding;
  const from=value==null||r.kw!=null||(chipsPer&&r.n!=null)?'':origin(s,r,chipsPer?'Chips':'Kw')+' · ';
  return `<div class="barrow ${selected?'current':''}">
   <button class="${selected?'active':''}" data-set="rack" data-v="${r.id}" aria-pressed="${selected}"><small>${r.vendor}${r.access==='Cloud only'?' · cloud only':''}</small><b>${r.name}</b></button>
   ${value==null?`<button class="missing" data-set="rack" data-v="${r.id}" data-edit="true" aria-label="Edit assumptions for ${r.name}">${power?'Enter kW':chipsPer?'Enter chips':'Set inputs'}</button>`:
   `<div class="track">${value?`<div class="fill" style="width:${100*value/max}%;background:${selected?palette[0]:palette[i+1]}"></div>`:''}${power?`<i class="marker" style="left:${100*s.density/max}%"></i>`:''}</div>`}
   <div class="num"><b>${value==null?'Unknown':fmt(value)+(power?' kW':'')}</b><small>${from}${caption}</small></div></div>`
 }).join('')).join('')+(power?`<div class="key"><span><i style="width:3px;background:#b64b14"></i>Rack limit · ${fmt(s.density)} kW</span><span>See each power basis below</span></div>`:'');
}
function rackInsight(){
 const r=chosen(),v=site(s,r);
 if(v.pending)return `<div class="warnbox"><b>${r.name} · capacity pending</b><br>Supply ${v.missing.join(' and ')} to calculate site capacity and cost.</div>`;
 return `<div class="${v.count?'call':'warnbox'}"><b>${r.name}${r.kw==null?' · '+origin(s,r,'Kw').toLowerCase()+' kW':''} &nbsp;·&nbsp; ${v.binding}</b><br>${v.count?`${fmt(v.count)} racks support ${fmt(v.devices)} physical accelerators${r.pair?` in ${fmt(v.count/2)} complete UltraServers`:''} at ${fmt(v.draw)} MW design load. ${fmt(v.gridRacks)} racks fit the grid budget and ${fmt(v.coolingRacks)} fit the cooling budget.`:v.start>2030?'The estimated online date falls after 2030.':blockedText(s,r,v)}</div>`
}
function blockedText(s,r,v){
 if(v.binding==='Rack limit')return `The rack needs ${fmt(v.kw-s.density)} kW more capacity per position. More grid power alone will not close this gap.`;
 if(v.binding==='Air limit')return `${r.unit?'One server':'One rack'} needs ${fmt(v.kw)} kW of air cooling. Your limit is ${fmt(s.air)} kW per rack.`;
 if(v.binding==='No liquid cooling')return 'This rack needs liquid cooling, which the site does not have. Budget for coolant distribution or choose an air-cooled system.';
 return r.pair?'A complete UltraServer requires two rack positions within all limits.':'No full rack fits the stated limits.';
}
function rackTable(){
 return box(`<div class="row"><h2>From chip to facility</h2>${go('inference','Test inference →')}</div><p>Three power boundaries per rack, with your shared IT allowance and PUE.</p>
 ${table(['System / source','Chips / rack','Access','Chip subtotal','Rack basis','IT incl. shared','Facility','Cooling','2030 limit'],racks.map(r=>{
 const v=site(s,r),kw=x=>x==null?'Unknown':fmt(x)+' kW';
 return tr([rackSource(r),fmt(v.n)+(r.n==null&&v.n?'*':''),r.access,kw(v.chip)+(r.partWatts?'†':''),kw(v.kw)+(r.kw==null&&v.kw?'*':''),kw(v.it),kw(v.gross),v.cooling+(r.cooling==='Unknown'&&v.cooling!=='Unknown'?'*':''),tag(v.binding,v.count?'good':'warn')],s.rack===r.id)
 }))}
 <p class="small">* Estimate or your input. † Uses chip power from a partner or the press. AWS counts include complete two-rack UltraServers only.</p>
 ${details('System layouts and power sources',racks.map(r=>`<p class="small"><b>${rackSource(r)}</b> · ${r.basis}</p>${estimateNote(r)}`).join(''))}
 <p class="note">Chip totals are already inside rack power. This screen assumes site-wide cooling removes all IT heat. It does not check the share of heat that liquid-cooled racks still reject to room air. It treats rack limits as usable after redundancy. Grid, cooling, commissioning and supply feasibility require confirmation. Operational 2030 capacity is conditional on vendor delivery.</p>`);
}
function cost(){
 return head('Investment model','Cost per million tokens','Compare utilization and electricity sensitivity for a single rack. Enter a complete cost stack and matching delivered throughput to unlock cost per million output tokens.')
 +box(`<h2>Operating assumptions</h2>${rackInputs(chosen())}${group([rackOptions(),num('rate','Electricity · US ¢/kWh',0),num('busy','Active draw · % of design',1,100),num('idle','Idle draw · % of design',0,100),num('util','Serving utilization · %',1,100),num('pue','Annual PUE proxy',1,4),num('other','Other IT · %',0,200)])}
 <p class="note">${source(energyRef,'US industrial average')} · 9.14¢/kWh, 2026 year to date, preliminary. The 2025 average was 8.51¢. All load fractions are illustrative. PUE starts at 1.30 for a large facility. ${source('https://datacenters.google/intl/en/efficiency/','Google')} reported 1.09 for 2025. ${source(pueRef,'Uptime Institute')} reported 1.52 across its 2026 survey.</p>`)
 +`<div id="economics">${costResult()}</div>`
 +box(`<h2>Cost inputs · USD per rack</h2><p>Use installed costs, excluding any items already in another line. Leave unknowns empty. For cloud equipment these are operator assumptions.</p>
 ${group([num('system','Compute and hosts · $',1),num('fabric','Network and optics · $'),num('build','Site and cooling · $'),num('spares','Spares per year · $'),num('ops','Operations per year · $'),num('life','Useful life · years',1,40),num('residual','Residual value · %',0,99),num('measured','Delivered output tok/s · busy',0.01),num('rent','All-in cloud · $/rack-hour',0.01)])}
 <p class="note">Use one matched, quality-checked workload and service target across the full rack. Rent assumes continuous reservation with bundled power. Inputs are hypothetical unless you supply evidence. Do not share confidential pricing in scenario links.</p>`)
}
function costResult(){
 const r=chosen(),v=site(s,r),a=economics(s,r,s.util);
 if(v.pending)return `<div class="warnbox">${r.name} requires ${v.missing.join(' and ')} before costs can be calculated. ${go('outlook','See rack readiness')}</div>`;
 if(s.idle>s.busy)return '<div class="warnbox">Idle power exceeds busy power. Correct the load fractions.</div>';
 if(!v.n)return `<div class="warnbox"><b>No ${r.name} server fits this rack.</b> ${blockedText(s,r,v)} Change the site assumptions on the 2030 outlook page to model costs.</div>`;
 return `<p class="small">Rack modeled · ${r.name}${r.kw==null?' · '+origin(s,r,'Kw').toLowerCase()+' rack power':''}${r.pair?' · enter half of each two-rack total per rack':''} · ${v.n} accelerators · ${fmt(v.kw)} kW${v.servers?` · ${v.servers} servers, set by your rack and air limits`:''}</p>`+stats([['Annual energy · rack',fmt(a.kwh/1e6,2)+' GWh','At modeled load'],['Electricity · rack / year',usd(a.energy),'No demand charges'],['Owned · $/M output',usd(a.unit),a.unit?'Input scenario':'Missing costs or throughput'],['Cloud · $/M output',usd(a.cloud),a.cloud?'Reserved 8,760 hours':'Missing rent or throughput']])
 +box(`<h2>Utilization sensitivity · ${r.name}</h2>
 ${table(['Serving load','Annual power bill','Capital / M tokens','Total owned / M','Cloud / M'],[...new Set([30,60,90,s.util])].sort((a,b)=>a-b).map(u=>{let e=economics(s,r,u);return tr([u+'%',usd(e.energy),e.tokens&&e.capital!=null?usd(e.capital*1e6/e.tokens):'—',usd(e.unit),usd(e.cloud)],s.util===u)}))}
 <div class="call">The ${fmt(s.mw)} MW scenario fits <b>${fmt(v.count)} racks</b> under the stated constraints. ${v.count?`Modeled annual facility use is <b>${fmt(v.annual)} GWh</b>. ${a.capex?'Installed capital is '+usd(a.capex*v.count)+'.':'Installed capital requires cost inputs.'}`:'Check the rack limit and grid timing before extrapolating costs.'}</div>
 ${details('How the costs are calculated','<p>Annual capital = installed cost × (1 − residual fraction) ÷ life. Add spares, operations and load-weighted electricity. Delivered tokens = busy throughput × utilization × seconds per year. Divide annual cost by delivered tokens in millions. At fixed throughput, 30% vs 90% utilization triples capital per token. Financing, taxes, ramp losses and grid tariffs are excluded.</p>')}`)
}


// Vendor label as published. Conversions need a stated basis.
const labeled=c=>c.gb?`${fmt(c.gb)} ${c.label||(c.basis==='GiB'?'GiB':'GB')}`:'—';
const basisNote=c=>c.basis==='Unknown'?'basis not stated':`binary, ${fmt(memory(c),1)} decimal GB`;
const unit=(x,d=2)=>x==null?'—':fmt(x/(s.unit==='GiB'?1.073741824:1),d)+' '+s.unit;
const label=c=>c.vendor+' '+c.name;
const more=c=>`<button data-info="${c.id}" class="info" aria-haspopup="dialog">${label(c)}</button>`;
const picked=()=>s.pick.split(',').map(by).filter(Boolean);
const sourceList=c=>c.sources.map((url,i)=>source(url,'Reference '+(i+1))).join(' · ');
const tb=c=>c.bw?fmt(c.bw,c.bw<1?3:2)+' TB/s':'—';
const reference={...defaults,model:'q8',users:1,bits:8,expected:4096,max:4096,cache:2,eff:75,accept:1};
function speedLabel(c){
 if(!c.bw||!c.gb||c.role!=='Both')return c.role==='Paired'?'Paired system':'Unverified';
 const v=lab(reference,c);
 return v.expected?.estimate?`≈${fmt(v.expected.estimate,0)} tok/s`:'Needs multiple devices';
}
const speedNote=(id='')=>`<p class="small"><b>Estimated decode speed</b> · ${source(models.q8.source,'Qwen3 8B')}, one user, 8-bit weights, 4,096 tokens, 2-byte cache, 75% of peak memory bandwidth. ${source('https://jax-ml.github.io/scaling-book/inference/','Bandwidth model')}. Actual speed depends on runtime and workload. <button class="info" data-preset="reference" data-device="${id}">Try this workload →</button></p>`;
const when=c=>c.timing||c.year;
const watts=c=>{const [a,b]=c.w_range||[];return c.w?fmt(c.w)+' W':a?(b?`${fmt(a)}–${fmt(b)} W`:`&gt;${fmt(a)} W`):'—'};
const powerCell=c=>watts(c)+(c.w_kind?`<small>${c.w_kind}</small>`:'');
const powerReviewed='2026-12-26';
function comparison(){
 const list=picked();
 return box(`<div class="row"><h2>Side by side · ${list.length} of 4</h2></div>
 ${list.length?table(['Per device',...list.map(c=>`${more(c)} <button aria-label="Remove ${esc(c.name)}" data-pick="${c.id}">×</button>`)],[
 ['Estimated speed',speedLabel],['Peak bandwidth',tb],['Group',c=>c.group],['Stage',c=>tag(c.stage,c.stage==='Released'?'good':'warn')],['Access',c=>c.access],['Memory',c=>labeled(c)+`<small>${c.mem||'—'}${c.gb?' · '+basisNote(c):''}</small>`],
 ['Power per chip',powerCell],['Chips per system',c=>c.scale||'—'],['BF16 dense peak',c=>c.bf16?fmt(c.bf16)+' TFLOPS':'—'],['FP8 dense peak',c=>c.fp8?fmt(c.fp8)+' TFLOPS':'—'],['Role',c=>c.role==='Both'?'Prefill + decode':c.role||'Unknown'],['Model fit',c=>c.gb?`<button data-lab="${c.id}">${models[s.model].api?'Try Qwen3 8B':'Run in lab'} →</button>`:'Unverified']
 ].map(([title,render])=>tr([title,...list.map(render)]))):'<p>Select up to four devices in the catalog below.</p>'}
 ${speedNote()}<p class="note">Published specifications and calculated dense peaks. Maximum ratings differ by form factor. Missing fields remain blank. Power is the vendor’s design rating unless a label says otherwise. A measured average sits well below a design rating, so do not compare the two. Memory shows each vendor’s own label. Where a vendor does not say whether GB is binary, true capacity could be 7.4% higher, so small gaps are not meaningful. Rubin’s sparse NVFP4 and AMD’s MXFP4 figures cannot be compared directly. Select a name for details.</p>`);
}
function compare(){
 return head('Hardware evidence','Accelerator comparison','Compare memory, bandwidth, access and power. Change the selection below or choose any point on the chart to see its evidence.')
 +`<div id="picked">${comparison()}</div>`+box(`<div class="row"><h2>Hardware catalog</h2><div class="actions"><button class="line" data-download="chips">Export JSON ↓</button><button data-clean="chips">Clear filters</button></div></div>
 ${group([`<label>Find hardware<input id="search" placeholder="Name, vendor, type" value="${esc(query)}"></label>`,select('category','Group',['All',...deviceGroups]),select('vendor','Vendor',options(chips,'vendor')),select('access','Access',options(chips,'access')),select('stage','Lifecycle',[...options(chips,'stage'),'Current releases']),select('sort','Order',['Featured','Year','Memory','Bandwidth'])])}<div id="catalog">${catalog()}</div>`);
}
function scatter(rows){
 const a=rows.filter(c=>c.gb&&c.bw);if(!a.length)return '';
 const small=phone.matches,W=small?380:800,H=small?360:265,L=small?38:65,Rt=W-(small?14:63),B=H-55;
 const xmax=Math.max(100,Math.ceil(Math.max(...a.map(c=>c.gb))/100)*100), ymax=Math.max(5,Math.ceil(Math.max(...a.map(c=>c.bw))/5)*5);
 const X=v=>L+v/xmax*(Rt-L),Y=v=>B-v/ymax*(B-30),sel=picked(),near=small?16:11;
 // Merge dots that would cover each other. Selected devices anchor their group.
 const groups=[];
 for(const c of [...a].sort((p,q)=>sel.includes(q)-sel.includes(p))){
  const x=X(c.gb),y=Y(c.bw),g=groups.find(g=>Math.hypot(g.x-x,g.y-y)<near);
  if(g)g.items.push(c);else groups.push({x,y,items:[c]});
 }
 let placed=[];
 const dots=groups.map(g=>{
  const names=g.items.filter(c=>sel.includes(c)),one=g.items.length===1,c=g.items[0],i=sel.indexOf(c);
  const title=g.items.map(c=>`${label(c)} · ${labeled(c)} · ${tb(c)}`).join('\n');
  const end=g.x>(L+Rt)/2;let ly=g.y-12;
  while(names.length&&placed.some(p=>Math.abs(p.y-ly)<14&&Math.abs(p.x-g.x)<150))ly-=14;
  if(names.length)placed.push({x:g.x,y:ly});
  return `<g class="dot" role="button" tabindex="0" ${one?`data-info="${c.id}"`:`data-group="${g.items.map(c=>c.id).join(',')}"`} aria-label="${esc(g.items.map(label).join(', '))}"><title>${esc(title)}</title><circle cx="${g.x}" cy="${g.y}" r="14" fill="transparent" stroke="none"/><circle class="mark" cx="${g.x}" cy="${g.y}" r="${one?(i>=0?6:5):8.5}" fill="${palette[i]||(one?'#7f9dae':'#567a8f')}" stroke="white"/>${one?'':`<text class="count" x="${g.x}" y="${g.y+3.8}" text-anchor="middle">${g.items.length}</text>`}${names.length?`<text class="name" text-anchor="${end?'end':'start'}" x="${g.x+(end?-7:7)}" y="${ly}">${esc(names.map(c=>c.name).join(', '))}</text>`:''}</g>`}).join('');
 return `<div class="scroll"><svg viewBox="0 0 ${W} ${H}" class="svg" role="group" aria-label="Labeled memory versus peak bandwidth">
 <text x="${small?4:10}" y="15">TB/s</text>${[0,1,2,3,4,5].map(i=>`<path style="stroke:var(--line)" d="M${L} ${Y(ymax*i/5)}H${Rt}"/><text x="${L-10}" y="${Y(ymax*i/5)+4}" text-anchor="end">${ymax*i/5}</text><text x="${X(xmax*i/5)}" y="${B+21}" text-anchor="middle">${fmt(xmax*i/5)}</text>`).join('')}<text x="${(L+Rt)/2}" y="${H-8}" text-anchor="middle">Labeled memory per device (vendor GB or GiB)</text>${dots}</svg></div>`;
}
function catalog(){
 const rows=chips.filter(c=>(s.category==='All'||c.group===s.category)&&[c.vendor,c.name,c.kind,c.mem,c.id].join(' ').toLowerCase().includes(query.toLowerCase())&&(s.vendor==='All'||c.vendor===s.vendor)&&(s.access==='All'||c.access===s.access)&&(s.stage==='All'||c.stage===s.stage||(s.stage==='Current releases'&&c.stage==='Released'&&!stale(c))));
 if(s.sort!=='Featured')rows.sort((a,b)=>s.sort==='Bandwidth'?b.bw-a.bw:s.sort==='Year'?b.year-a.year:b.gb-a.gb);
 return scatter(rows)+`<div class="row"><p>${rows.length} of ${chips.length} records · colored dots show selected devices. A number means several devices share that spot. Both metrics required for plotting.</p>${go('signals','See watchlist →')}</div>`+
 speedNote()+`<p class="small">Groups reflect typical use. Cloud deployed includes released provider chips. Previews and roadmap devices keep their own status. Sorting applies within each group.</p>`+
 deviceGroups.map(title=>{
  const list=rows.filter(c=>c.group===title);
  if(!list.length)return '';
  return `<h3 class="band">${title} <span>${list.length}</span></h3>`+table(['Configuration','Est. speed','Peak bandwidth','Compare','Memory','Year / target','Access','Status','Power'],list.map((c,i)=>tr([
   more(c)+`<small>${c.kind} · ${c.mem||'Memory unknown'}</small>`,`<b class="speed">${speedLabel(c)}</b>`,tb(c),
   `<button class="line" data-pick="${c.id}">${picked().includes(c)?'Remove':'+ Add'}</button>`,labeled(c),when(c),c.access,tag(stale(c)?'Stale':c.stage),powerCell(c)
  ],picked().includes(c),!more8&&i>=4)))
 }).join('')+(deviceGroups.some(t=>rows.filter(c=>c.group===t).length>4)?moreButton(rows.length,4):'')+(!rows.length?'<div class="call">No matches. Clear the filters to see other products.</div>':'')
}
// Long lists are shortened on phones only. CSS shows every row on larger screens and in print.
const moreButton=(n,max)=>!more8&&n>max?`<button class="line showmore" data-more>Show all ${n}</button>`:'';
function signals(){
 return head('Competitive intelligence','Inference watchlist','Track suppliers that could lower delivered cost or shorten response time. Each entry names the next piece of evidence needed. No performance ranking is implied.')
 +box(`<div class="row"><h2>Signals to monitor</h2><button class="line" data-download="watch">Export JSON ↓</button></div>${group([select('region','Region',options(watch,'region')),select('lever','Potential advantage',['All','Cost','Speed','Both']),`<label>Find a company<input id="search" placeholder="Search watchlist" value="${esc(query)}"></label>`])}<p class="note">Evidence reviewed ${span(watch)} · Includes vendor claims and unconfirmed leads. Check regional access, production volumes and independent workload tests before assigning value.</p>`)+`<div id="catalog">${watchCards()}</div>`
}
function watchCards(){
 const rows=watch.filter(w=>(s.region==='All'||w.region===s.region)&&(s.lever==='All'||w.lever===s.lever||w.lever==='Both')&&(w.vendor+' '+w.name).toLowerCase().includes(query.toLowerCase()));
 return `<p>${rows.length} candidates · ${watch.length} tracked</p><div class="cards">${rows.map((w,i)=>`<article class="tile${!more8&&i>=8?' extra':''}"><div class="row">${tag(w.lever==='Both'?'Cost + speed':w.lever,'good')}<small>${w.region}</small></div><h3>${w.vendor}</h3><b>${w.name}</b><p>${w.signal}</p><div class="note"><b>What would confirm it?</b><p>${w.proof}</p></div>${source(w.url,'Review evidence')}</article>`).join('')}</div>${moreButton(rows.length,8)}`
}
function inference(){
 const m=models[s.model], hosted=!!m.api;
 const modelOptions=modelGroups.map(title=>({title,rows:Object.entries(models).filter(([,m])=>m.group===title).map(([k,m])=>[k,m.name+(m.api?' · API':!m.total?' · trace needed':'')])}));
 const opts=deviceGroups.map(title=>({title,rows:chips.filter(c=>c.group===title&&(c.gb||c.role==='Paired')).map(c=>[c.id,`${label(c)} · ${c.bw?tb(c):speedLabel(c)}`])}));
 const modelSelect=select('model','Model',modelOptions);
 const target=num('speed','Target tok/s per user',.01,1e6);
 const prompt=num('prompt','Prompt tokens',1,131072,1),ttft=num('ttft','First token target · sec',.01,1e5);
 return head('Workload engineering','Inference lab','Choose a hosted API to plan request volume or open weights to test memory, prompt processing and generation speed.')
 +`<div class="actions"><button class="line" data-preset="hosted">Hosted API</button><button class="line" data-preset="local">Workstation</button><button class="line" data-preset="server">Single server</button><button class="line" data-preset="cloud">Cloud scale</button>${hosted?'':seg('unit',['GB','GiB'])}</div>`
 +box(hosted?group([modelSelect,prompt,ttft,target]):`<div class="workload">${group([modelSelect,select('chip','Device · peak bandwidth',opts)])}</div>
 <p class="small">${m.group} · ${m.total?fmt(m.total,2)+'B total parameters · '+fmt(m.active,2)+'B active per token':'Hybrid architecture'} · Select an API model to plan hosted demand.</p>
 ${group([select('bits','Weight storage',[ [4,'4 bits'],[8,'8 bits'],[16,'16 bits'] ]),num('users','Concurrent sequences',1,1e7,1),target])}
 ${group([num('max','Max resident tokens',1,131072,1),num('expected','Expected resident tokens',1,131072,1),prompt,ttft,select('cache','Cache bytes / element',[[2,'2 bytes'],[1,'1 byte']])])}
 ${details('Efficiency, runtime and memory assumptions',group([num('eff','Decode bandwidth · %',1,100),num('mfu','Prefill compute · %',1,100),select('compute','Compute format',[['bf16','BF16'],['fp8','FP8'],['int4','INT4 · enter peak'],['fp4','FP4 · enter peak']]),num('override','Dense peak override · PF/s',0.001,1e6),num('allow','Planning allowance · %',0,200),num('budget','Memory budget · %',1,100),num('shared','Shared prompt · %',0,100),num('accept','Accepted tokens / step',1,10)])+
 `<p class="note">The default 75% bandwidth and 50% compute are editable planning assumptions informed by ${source('https://haoran-qiu.com/pdf/medha-preprint.pdf#page=11','Medha, Figs. 19–20')}. Measurements vary with sequence length, batch size, hardware and runtime. They are not card-specific benchmarks. A dense peak override must match the selected compute format. The 90% budget is a configurable runtime reservation. Another 15% on weights and cache covers working space, scales and fragmentation.</p>`)}
 `)+`<div id="results">${labResult()}</div>`
 +box(`<div class="row"><h2>Demand to concurrency</h2>${hosted?tag('Traffic estimate'):`<button class="line" data-preset="apply">Use calculated sessions ↑</button>`}</div>
 ${group([num('daily','Requests per day',1,1e12,1),num('share','Peak-hour share · %',.01,100),num('out','Output tokens / request',1,131072,1),num('burst','Burst multiplier',1,100)])}
 <div id="demand">${demandResult()}</div><p class="note">Peak hour average × burst factor. Sessions ≈ requests/s × (first token seconds + output length ÷ user speed), rounded up. Separate prompt and generation pools require separate queues. Demand does not establish device count or tail latency.</p>`)
}
const compute=pf=>pf>=1?fmt(pf,2)+' PFLOPS':fmt(pf*1000,0)+' TFLOPS';
function demandResult(){const d=demand(s);return stats([['Peak requests/s',fmt(d.r),'Modeled arrivals'],['Prompt tok/s',fmt(d.input,0),'Prefill demand'],['Output tok/s',fmt(d.output,0),'Decode demand'],['Active sessions',fmt(d.users,0),'Steady state']])}
function hostedResult(m){
 const seconds=s.ttft+s.out/s.speed;
 const long=m.longDecode&&s.out>65536;
 const excess=m.api==='gemini-3.5-flash-lite'&&s.out>65536;
 const nearLimit=m.output==='128K'&&s.out>128000;
 return box(`<div class="row"><h2>${m.provider} · ${m.name}</h2>${tag(m.group,'good')}</div>
 <p>${m.detail}</p><p><code>${m.api}</code> · ${source(m.source,'API specifications')}${m.longDecode?' · '+source(m.longDecode,'Long decode'):''}</p>
 ${stats([['Context',m.context,'Provider limit · tokens'],['Output',m.output,'Provider limit · tokens'],['Response target',fmt(seconds,2)+' s','First token + generation'],['Daily output',fmt(s.daily*s.out/1e6,2)+'M','Requested tokens']])}
 ${nearLimit?'<div class="warnbox">Near the advertised 128K output limit. Check exact token limits and allow for reasoning.</div>':''}
 ${excess||long?`<div class="warnbox">${long?'This response requires long decode with continuation.':'Requested output exceeds the listed limit. Reduce output tokens per request.'}</div>`:''}
 <p class="note">Hosted API · Response time uses your target speed. Reasoning tokens, retries and throttling can increase demand. The linked API specifications do not establish model weights or serving hardware. Chip fit, rack count and achieved tok/s remain unverified.</p>`);
}
function labResult(){
 if(models[s.model].api)return hostedResult(models[s.model]);
 const c=by(s.chip),m=models[s.model],l=lab(s,c);
 const other=s.compute==='bf16'?'fp8':'bf16', swap=l.pf==null&&c[other]?` <button class="line" data-set="compute" data-v="${other}">Use published ${other.toUpperCase()} peak</button>`:'';
 const refs=`<p class="note">${source(m.source,'Model configuration')} · ${more(c)} · ${source('https://docs.nvidia.com/dynamo/dev/kv-offload/configure-kvcr-for-v-llm','Cache math')} · ${go('method','Benchmark evidence →','')}</p>`;
 if(s.prompt>s.expected)return '<div class="warnbox">Expected resident tokens must include the whole prompt. Increase the expected length or shorten the prompt.</div>';
 if(s.expected>s.max||s.prompt>s.max)return '<div class="warnbox">Maximum context must cover both the expected resident length and the prompt. Adjust the lengths to continue.</div>';
 if(l.unsupported)return box(`<h2>Architecture-specific sizing required</h2><p>${c.role==='Paired'?c.note:m.detail}</p><p>Cache, memory fit and speed are unverified.</p>${refs}`);
 const d=l.expected, fit=l.devices===1,nominal=l.need<=memory(c);
 const decode=x=>x.peak==null?tag('Unverified'):x.peak<s.speed?tag('Ruled out by bandwidth','warn'):x.estimate<s.speed?tag('Miss at selected efficiency','warn'):tag('Not ruled out · unverified','good');
 const pre=l.time==null?tag('Not computed'):l.time>s.ttft?tag('First token ruled out','warn'):l.planned>s.ttft?tag('Miss at selected efficiency','warn'):tag('Not ruled out · unverified','good');
 return stats([['Planning memory',unit(l.need,1),`Weights + cache + ${s.allow}%`],['Memory budget',unit(l.usable,1),fit?'Fits stated budget':nominal?'Nominal fit only':'Needs multiple devices'],['Decode · tok/s/user',fmt(d.estimate),d.estimate!=null?`Target ${s.speed} · modeled`:!fit?'Needs more than one device':'Bandwidth not published'],l.planned?['Prefill · seconds',fmt(l.planned,3),`Target ${s.ttft} · optimistic compute time`]:['Prefill · compute needed',compute(l.flops/s.ttft*100/s.mfu),!fit?'Per prompt · needs more than one device':`Per prompt for ${s.ttft} s · no published ${s.compute.toUpperCase()} peak`]])
 +box(`<div class="row"><h2>${m.name} on ${label(c)}</h2>${tag(c.stage+' · '+c.access)}</div>
 <div class="stack">${[l.wt,l.cache,l.need-l.wt-l.cache].map((v,i)=>`<div style="width:${100*v/l.need}%;background:${palette[i]}"></div>`).join('')}</div>
 <div class="key">${['Weights','KV cache','Allowance'].map((x,i)=>`<span><i style="background:${palette[i]}"></i>${x} ${unit([l.wt,l.cache,l.need-l.wt-l.cache][i])}</span>`).join('')}</div>
 <div class="${fit?'call':'warnbox'}"><b>${fit?'Fits the modeled budget':nominal?'Fits nominal capacity only':'Exceeds single-device capacity'}</b> · ${labeled(c)} labeled. ${l.devicesIfBinary<l.devices?`If the label is binary, ${l.devicesIfBinary===1?'one device would fit':l.devicesIfBinary+' devices would fit'}.`:''} ${fit?'Confirm runtime, format and actual free memory.':`At least ${l.devices} devices by memory alone. Multi-device interconnect, topology, collective latency and sharding unverified. No combined speed estimate.`} ${c.id==='d480'?'Partner ceiling only. Bandwidth unknown.':''}</div>
 <p>${m.type} · ${m.detail} ${m.experts?`At this batch size, estimated expert coverage is ${fmt(l.overlap*100)}%. Skewed routing would change the result.`:''}</p>
 ${table(['Decode case','Read / step','Needed TB/s','Peak tok/s/user','Modeled tok/s/user','Verdict'],[[d,'Expected'],[l.full,'Maximum']].map(([x,t])=>tr([t,unit(x.read),fmt(x.required,2),fmt(x.peak),fmt(x.estimate),decode(x)])))}
 <p class="small">${`The batch reads weights once plus each session’s resident cache. Prefix sharing reduces storage. Reads still count every session. One step yields ${s.accept} ${s.accept===1?'token':'tokens'} per user under your assumption. Extra verification cost is excluded.`}</p>
 <h3>Time to first token &nbsp; ${pre}</h3><p>${fmt(l.flops/s.ttft,3)} PFLOPS sustained needed per prompt · ${fmt(l.flops/s.ttft*100/s.mfu,3)} PFLOPS needed at ${s.mfu}% efficiency. ${l.time?`Peak floor ${fmt(l.time,4)} s at ${fmt(l.pf,4)} dense ${s.compute.toUpperCase()} PFLOPS${s.override?' (override)':''}.`:`${!fit?'The workload exceeds one device.':`No published dense ${s.compute.toUpperCase()} peak for this device.`}${swap}`} Excludes quadratic attention work, queueing, communication and sampling.</p>
 <p class="note"><b>Runtime compatibility, end-to-end latency, quality and cost remain unverified.</b> Weight storage and compute precision are independent. This screen assumes support for the selected combination. ${c.id==='8060s'?source('benchmark.md','Download local protocol'):''}</p>${refs}`)
}


const intelBench='https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html';
const amdBench='https://newsroom.amd.com/news/amd-advances-instinct-mi400-series-ai-scientific-computing/';
const news='https://www.investing.com/news/stock-market-news/exclusiveintel-wins-major-china-ai-chip-commitments-as-nvidia-falters-5099561';
const aws='https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip';
function pipeline(){
 return head('2017 — 2030','Deployment roadmap','Vendor target years and deployment evidence are separate. The 2030 outlook is an editable energy scenario, independent of the product claims.')
 +box(`<div class="row"><h2>Hardware milestones</h2>${seg('show',['Include targets','Released only'])}</div>
 <div class="timeline">${[[2017,2022],[2023,2025],[2026,2026],[2027,2027],[2028,2029]].map(([a,b])=>{const subset=chips.filter(c=>c.year>=a&&c.year<=b&&(s.show==='Include targets'||c.stage==='Released')).sort((x,y)=>x.year-y.year);return subset.length?`<section class="year"><b>${a===b?a:a+'–'+String(b).slice(-2)}</b>${subset.map(c=>`<p>${more(c)}<small>${c.timing||c.year+' · '+c.stage}</small></p>`).join('')}</section>`:''}).join('')}</div>
 <p class="note">Dates represent product introduction or a vendor’s intended deployment year. Lifecycle describes the checked snapshot. Cloud-only systems may have regional restrictions. No product launch is assumed for 2030.</p>`)
 +box(`<div class="row"><h2>2030 electricity scenarios</h2>${source(gridPower,'IEA baseline')}</div><p>Worldwide data centers, including non-AI loads. Compound the 2025 base of 485 TWh for five years. Adjust the central annual growth rate to test a slower or faster build-out.</p>${group([num('growth','Central annual demand growth · %',-30,60),num('pue','Illustrative PUE',1,4)])}<div id="scenarios">${scenarios()}</div>`)
 +box(`<div class="row"><h2>How targets change</h2>${seg('asof',['2026-01','2026-12'])}</div><p>Trainium4 versus Trainium3 · ${s.asof==='2026-01'?'December 2025 target, at least 6× compute and 4× bandwidth.':'December 2026 update, 10× compute, 5× bandwidth and 2× capacity.'} ${source(aws,'AWS claim history')}</p><p class="note">This selector changes the AWS claim snapshot only. Neither target represents measured, latency-matched throughput.</p>`)
}
function scenarios(){
 const rates=[s.growth-4,s.growth,s.growth+4], t=rates.map(r=>485*(1+r/100)**5);
 return table(['Scenario','Growth / year','2030 TWh','Average facility GW','Implied IT GW'],rates.map((r,i)=>tr([['Low','Central','High'][i],fmt(r,2)+'%',fmt(t[i]),fmt(t[i]/8.76),fmt(t[i]/8.76/s.pue)],i===1)))+`<p class="note">Low and high use ±4 percentage points for sensitivity. These are scenarios, not confidence intervals. The IEA projects 950 TWh, equivalent to 108.4 GW of average demand. Peak grid requirements differ.</p>`
}
function method(){
 return head('Evidence register','Sources and methods','Evidence checked '+span(chips)+'. Open any device in Accelerators for its vendor documents. All projections and site economics are scenarios.')
 +box(`<h2>What counts as ready?</h2><p>Check production status, actual access, electrical and cooling headroom, workload evidence and delivered cost independently. This Atlas does not assign a composite investment score.</p>
 ${table(['Layer','What the site uses','What still needs proof'],[
 tr(['Hardware','Vendor specifications per device. Tables show the vendor’s label. Fit tests convert GiB and exact MiB to bytes, and treat a GB label of unstated basis as decimal, the cautious reading.','Usable memory, delivery allocation and software support.']),
 tr(['Deployment','Minimum of whole racks allowed by power, heat rejection and positions. Apply the density limit, liquid or air cooling limits and start year.','Grid agreement, redundancy, liquid infrastructure, regional availability and lead times.']),
 tr(['Inference','Total weights plus per-layer KV cache and allowance. Peak limits and adjustable operating factors are distinct.','Hardware and runtime test with the same model, quality, batch and latency.']),
 tr(['Economics','User-provided costs, average power at active and idle loads and delivered tokens.','Contract pricing, availability, metered load and financial assumptions.'])])}
 <p class="note">Each device carries its own check date and lists any claim its sources did not confirm. Blank fields are unpublished or not found. Current releases exclude evidence older than 120 days. Introduction years can precede retail or cloud availability. Targets are retained separately from availability. Peak BF16 and FP8 figures are dense. Where a vendor publishes only a labeled sparse peak, the dense value is half. For AWS and Intel devices the dense reading is inferred from the vendor’s own tables, and each device’s details say how. Google TPU and AMD MI455X/MI450X FP8 figures are left out because their sources do not settle the basis.</p>`)
 +box(`<h2>How power figures are labeled</h2>${table(['Label','What it means'],[
 tr(['No label','The chip vendor’s own design rating.']),
 tr(['Partner spec','Published by a server maker that sells the chip.']),
 tr(['Measured average','Google’s fleet measurement per TPU. Actual use, not a design limit.']),
 tr(['Whole processor','A shared limit for CPU and graphics together.']),
 tr(['Reported','Press or analyst figure the vendor has not confirmed.']),
 tr(['Derived','Calculated here from published ratios.']),
 tr(['Reports disagree','A range covering conflicting third-party figures.'])])}
 <p>Each estimate shows our confidence, which is a judgment and not a statistic. Rack power is filled in only at 60% or higher. No usable power figure was found for ${chips.filter(c=>!c.w&&!c.w_range).map(c=>c.name).join(', ')}.</p>`)
 +box(`<h2>Two measurements that cannot be ranked together</h2>${table(['Test','Throughput','Workload and gaps'],[
 tr([source(intelBench,'Intel D270'),'2,119.5 output tok/s aggregate','Intel preproduction result. One card, Qwen4-35B-A3B, MXFP4 weights and KV, vLLM, 64 requests, 8,192 in / 1,024 out. Mean first token 2.137 s. Prefix caching enabled, hit rate unknown. MTP acceptance length 2.60.']),
 tr([source(amdBench,'AMD MI455X'),'21,333 tok/s per GPU','AMD-tested DeepSeek-R1 in an MLPerf Offline configuration. Device count, precision and latency target unspecified here. No claim of an independently audited submission.'])])}
 <p class="note">Quality parity against a named reference, comparable tail latency and wall power are unverified. Neither result populates the unit cost calculator automatically.</p>`)
 +box(`<h2>Intel’s proposed China deployment</h2><p>${tag('Conflicting reports','warn')} ${source(news,'Reuters · Dec 22')} reported purchase commitments exceeding two million Crescent Island units. Its sources differed on whether orders had been placed. Intel did not confirm named customers. Shipment eligibility, variant, timing and price remain uncertain.</p><p>At two million units and the reported $8,000–11,000 each, the scenario spans $16–22 billion. That volume at 350 W would total 700 MW in accelerator limits alone. It is neither booked revenue nor a site power forecast.</p>`)
 +box(`<h2>Model assumptions and local validation</h2><p>Weight GB = billions of parameters × bits ÷ 8. A dense attention cache stores two tensors per layer, head and token. Decode throughput assumes one batch weight read plus all attended cache bytes each step. Prefill approximates two operations per active parameter per prompt token. No latency or benchmark result is inferred from a peak alone.</p>${speedNote()}<p class="small">New model and rack sources reviewed December 26, 2026. Group labels are editorial. Hosted API limits describe requests and cannot establish accelerator performance.</p>${Object.entries(models).map(([id,m])=>`<p>${source(m.source,m.name)} · ${m.group} · ${m.api?'Hosted API · ':''}${m.detail} ${m.source.includes('/blob/main/config.json')?source(m.source.split('/blob/')[0],'Model card'):''}${m.longDecode?source(m.longDecode,'Long decode'):''}</p>`).join('')}
 <div class="call"><b>Windows 11 · Radeon 8060S</b><p>No local measurements yet. Test llama.cpp with Vulkan first, then optionally HIP after confirming support. Use 96 GB graphics / 32 GB host as the reference split and record actual placement.</p><a href="benchmark.md" download>Download the benchmark protocol ↓</a></div>`)
}
const day=x=>new Date(x+'T00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
function span(rows){const a=rows.map(r=>r.checked).sort(),b=a.at(-1);return a[0]===b?day(b):day(a[0])+' to '+day(b)}
const views={guide,outlook,compare,inference,cost,pipeline,signals,method};
const allowed={category:['All',...deviceGroups],page:Object.keys(pages),chip:chips.filter(c=>c.gb||c.role==='Paired').map(x=>x.id),rack:racks.map(x=>x.id),model:Object.keys(models),compute:['bf16','fp8','int4','fp4'],vendor:options(chips,'vendor'),access:options(chips,'access'),stage:[...options(chips,'stage'),'Current releases'],region:options(watch,'region'),lever:['All','Both','Cost','Speed'],sort:['Featured','Memory','Bandwidth','Year'],metric:['kW per rack','Chips per rack','Racks online','Accelerators'],show:['Include targets','Released only'],asof:['2026-01','2026-12'],unit:['GB','GiB'],liquid:['Yes','No'],bits:[4,8,16],cache:[1,2]};
function urlState(){
 const params=new URLSearchParams();
 // An emptied rack estimate must survive a reload, so record it as an empty value.
 for(const [k,v] of Object.entries(s))if(v!==defaults[k]&&(v!==null||Object.hasOwn(rackFields,k)))params.set(k,v??'');
 if(query)params.set('q',query);
 if([...params].length)params.set('v','1.6');
 return location.pathname+([...params].length?'#'+params:'');
}
function restore(){
 s={...defaults};
 const p=new URLSearchParams(location.hash.slice(1));
 const base=!p.has('v')&&[...p.keys()].some(k=>k==='q'||Object.hasOwn(defaults,k))?{...defaults,...legacy}:['1.1','1.2'].includes(p.get('v'))?{...defaults,page:'outlook'}:defaults; // Before 1.3 the outlook was the opening page.
 s={...base};query=(p.get('q')||'').slice(0,120);
 for(const [k,v] of p){
   if(!Object.hasOwn(defaults,k))continue;
   if(Object.hasOwn(rackFields,k)){
    if(k.endsWith('Cooling')){if(['Air','Liquid','Unknown'].includes(v))s[k]=v}
    else if(v==='')s[k]=null;
    else if(Number(v)>=1&&Number(v)<=10000&&(!k.endsWith('Chips')||Number.isInteger(Number(v))))s[k]=Number(v);
    continue;
   }
   if(k==='pick'){s.pick=[...new Set(v.split(',').filter(by))].slice(0,4).join(',');continue}
   const a=typeof defaults[k]==='string'?v:Number(v);
   if(allowed[k]?allowed[k].includes(a):typeof a==='number'&&Number.isFinite(a)&&a>=-30&&a<=1e12)s[k]=a;
 }
 // Ignore out-of-range values even if their controls are on a different page.
 const limits=document.createElement('div');
 const model=s.model;
 // Validate hardware fields even when an API hides those controls.
 if(models[model].api)s.model='llama';
 limits.innerHTML=[outlook,inference,cost,pipeline].map(f=>f()).join('');
 s.model=model;
 for(const e of limits.querySelectorAll('input[type=number]'))if(!e.validity.valid)s[e.dataset.key]=base[e.dataset.key];
}
function sync(){history.replaceState(null,'',urlState())}
// Rendering replaces the page, so find the same control again by its data attributes.
function focusKey(){
 const el=document.activeElement;if(!el||el===document.body)return null;
 const region='#'+(el.parentElement?.closest('[id]')?.id||'app');
 const key=el.id?'#'+el.id:Object.entries(el.dataset).map(([k,v])=>`[data-${k}="${CSS.escape(v)}"]`).join('');
 return key?{key:region+' '+key,region}:null;
}
function announce(){
 clearTimeout(liveTimer);
 liveTimer=setTimeout(()=>{
  const id=['results','economics','global','catalog','scenarios'].map(x=>$('#'+x)).find(Boolean);if(!id)return;
  const st=[...id.querySelectorAll('.stat')].map(e=>[...e.children].slice(0,2).map(x=>x.textContent).join(' '));
  $('#live').textContent=st.length?st.join('. '):id.id==='catalog'?id.querySelector('p')?.textContent||'':'Results updated';
 },800);
}
function render(){
 const key=focusKey(), open=[...document.querySelectorAll('#app details[open]')].map(d=>d.firstElementChild.textContent);
 document.title=(s.page==='guide'?'':pages[s.page]+' · ')+'Accelerator Atlas · 2030 infrastructure outlook';
 $('#checked').textContent='Evidence checked '+span(chips);
 $('#nav').innerHTML=Object.entries(pages).map(([id,title])=>`<button data-go="${id}" ${id===s.page?'class="active" aria-current="page"':''}>${title}</button>`).join('');
 $('#app').className='wrap tone-'+s.page;
 $('#app').innerHTML=views[s.page]();$('#app .hero,#app .head').insertAdjacentHTML('afterend',helpPanel(s.page));$('#app').insertAdjacentHTML('beforeend',tourNav(s.page));sync();
 for(const d of document.querySelectorAll('#app details'))if(open.includes(d.firstElementChild.textContent))d.open=true;
 if(key){const el=$(key.key)||(key.region==='#picked'&&$('#picked button'))||$('#app h1');if(el){if(el.tagName==='H1')el.tabIndex=-1;el.focus({preventScroll:true})}}
}
function navigate(page){
 if(s.page!==page){query='';more8=false}
 s.page=page;history.pushState(null,'',urlState());render();window.scrollTo(0,0);
}
function update(){
 const regions={global:globalMetrics,rackbars:rackBars,insight:rackInsight,racktable:rackTable,results:labResult,demand:demandResult,economics:costResult,scenarios,catalog:s.page==='signals'?watchCards:catalog};
 for(const [id,f] of Object.entries(regions)){let el=$('#'+id);if(el)el.innerHTML=f()}
 sync();announce();
}
function notify(msg){$('#toast').textContent=msg;clearTimeout(observer);observer=setTimeout(()=>$('#toast').textContent='',3200)}
function modal(html){const d=$('#dialog');if(d.open)d.close();d.innerHTML=`<button class="close line" data-close>Close ×</button>${html}`;d.querySelector('h2').id='dialog-title';d.showModal()}
function info(c){
 modal(`<div class="label">${c.vendor} · ${c.kind}</div><h2>${c.name}</h2>${tag(c.stage)} ${tag(c.access)} ${tag(c.year)} ${stale(c)?tag('Stale','warn'):''}
 <p>${c.group} · ${c.note}</p><p><b>${speedLabel(c)}</b> · reference workload</p>${c.gb&&c.bw?speedNote(c.id):''}${table(['Specification','Value'],[['Role',c.role==='Both'?'Prefill + decode':c.role||'Unknown'],['Year',when(c)],['Labeled capacity',labeled(c)],['Planning capacity',unit(memory(c),3)],['Memory format',c.mem||'—'],['Peak bandwidth',tb(c)],['Power per chip',powerCell(c)],['Chips per system',c.scale||'—'],['Dense BF16 peak',c.bf16?fmt(c.bf16)+' TFLOPS':'—'],['Dense FP8 peak',c.fp8?fmt(c.fp8)+' TFLOPS':'—']].map(row=>tr(row)))}
 <p class="small">Basis · ${c.mib?'Exact observed MiB':c.basis==='Unknown'?'Unspecified, decimal if available':c.basis}. ${[c.gb,c.bw,c.w??c.w_range,c.bf16,c.fp8].filter(x=>x==null).length} of 5 quantitative fields unavailable. Last checked ${day(c.checked)}. Power and chip counts reviewed ${day(powerReviewed)}.${c.w_basis?' Power: '+esc(c.w_basis)+(c.w_conf?` Our confidence: ${c.w_conf}%.`:''):''}${c.fp8_basis?' FP8: '+esc(c.fp8_basis):''}</p>${c.unconfirmed?.length?`<div class="warnbox"><b>Not confirmed by the sources reviewed</b><br>${esc(c.unconfirmed.join(', '))}</div>`:''}
 <p>${sourceList(c)}</p><div class="actions">${c.gb||c.role==='Paired'?`<button class="primary" data-lab="${c.id}">${models[s.model].api?'Try Qwen3 8B':'Check inference'} →</button>`:''}<button data-pick="${c.id}" class="line">${picked().includes(c)?'Remove from comparison':'Add to comparison'}</button></div>`)
}
const rackCosts=['system','fabric','build','ops','spares','measured','rent'];
function clearRackCosts(){
 for(const field of rackCosts)s[field]=null;
}
const presets={hosted:{model:'astra'},retrofit:{mw:40,density:65,cool:30,slots:450,online:2027,rack:'b200',liquid:'No',air:40},greenfield:{mw:250,density:275,cool:200,slots:900,online:2029,rack:'mi455x',liquid:'Yes',air:40},local:{chip:'8060s',model:'qwen',users:1,max:8192,expected:4096,prompt:512,bits:4},server:{chip:'mi355x',model:'llama',users:8,max:32768,expected:32768,prompt:2000,bits:8},cloud:{chip:'trn3',model:'oss',users:32,max:32768,expected:8192,prompt:4096,bits:4}};
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.key;
 if(el.id==='search'){query=el.value;update();return}
 if(!k||!el.validity.valid)return;
 const servers=site(s,chosen()).servers;
 s[k]=el.value===''?null:typeof defaults[k]==='string'?el.value:Number(el.value);
 if(k==='chip'||k==='compute'){s.override=null;const reset=$('[data-key="override"]');if(reset)reset.value=''}
 if(k==='model'){render();announce();return}
 if(k==='rack'){clearRackCosts();render();$('.rackinputs')?.scrollIntoView({block:'nearest'});return}
 if((servers!==site(s,chosen()).servers||k.endsWith('Chips'))&&rackCosts.some(f=>s[f]!=null)){clearRackCosts();for(const field of rackCosts){const input=$('[data-key="'+field+'"]');if(input)input.value=''}
 notify('Rack layout changed. Rack costs and throughput were cleared.')}
 update();
});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.key&&!el.validity.valid){el.value=s[el.dataset.key]??'';notify('Outside the input range. Previous value restored.')}});
document.addEventListener('keydown',e=>{if(e.target.matches('.dot')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('click',async e=>{
 const el=e.target.closest('button,[data-info],[data-group],a[data-go]');if(!el)return;
 const a=el.dataset;e.preventDefault();
 if(a.info)return info(by(a.info));
 if($('#dialog').open)$('#dialog').close();
 if(a.go)return navigate(a.go);
 if(a.scroll)return $('#'+a.scroll).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 if(a.lab){
  s.chip=a.lab;s.override=null;
  if(models[s.model].api){s.model='q8';s.max=Math.max(s.max,s.prompt);s.expected=Math.max(s.expected,s.prompt)}
  return navigate('inference')
 }
 if(a.preset==='reference'){
  if(a.device&&by(a.device)?.bw)s.chip=a.device;
  else if(!by(s.chip).bw)s.chip=defaults.chip;
  for(const k of ['model','users','bits','expected','max','cache','eff','accept','prompt','budget','allow','shared','override','compute'])s[k]=reference[k];
  return navigate('inference')
 }
 if(a.pick){let ids=picked().map(c=>c.id);if(ids.includes(a.pick))ids=ids.filter(x=>x!==a.pick);else if(ids.length<4)ids.push(a.pick);else {modal(`<h2>Replace a device</h2><p>Select the device to replace with ${label(by(a.pick))}.</p>${ids.map(id=>`<button class="line" data-swap="${id}" data-new="${a.pick}">${label(by(id))}</button>`).join(' ')}`);return}s.pick=ids.join(',');render();notify('Comparison updated');return}
 if(a.swap){s.pick=s.pick.split(',').map(x=>x===a.swap?a.new:x).join(',');render();return}
 if(a.set){
  if(a.set==='rack'&&s.rack!==a.v)clearRackCosts();
  s[a.set]=a.v;render();announce();
  if(a.set==='rack'&&site(s,chosen()).pending){
   const panel=$('.rackinputs');
   panel.scrollIntoView({block:'nearest'});panel.querySelector('input').focus({preventScroll:true})
  }
  return
 }
 if('more' in a){
  const all='#catalog tbody tr, #catalog .tile', first=[...document.querySelectorAll(all)].findIndex(row=>row.classList.contains('extra'));
  more8=true;update();
  const rows=document.querySelectorAll(all);rows[first]?.querySelector('button,a')?.focus();return
 }
 if(a.group){return modal(`<h2>Devices at this point</h2><div class="actions">${a.group.split(',').map(id=>`<button class="line" data-info="${id}">${label(by(id))}</button>`).join('')}</div>`)}
 if(a.clean){query='';Object.assign(s,{category:'All',vendor:'All',stage:'All',access:'All',sort:'Featured'});render();return}
 if(a.preset){if(a.preset==='apply'){const n=demand(s).users;if(n>1e7)return notify('Demand exceeds the lab session limit');s.users=n;window.scrollTo(0,0)}else{if(presets[a.preset].rack)clearRackCosts();Object.assign(s,presets[a.preset]);s.override=null;if(presets[a.preset].chip)s.compute='bf16'}render();return}
 if(a.download){const blob=new Blob([JSON.stringify({schema:'1.6',exported:new Date().toISOString().slice(0,10),records:a.download==='chips'?chips:watch},null,2)],{type:'application/json'});const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=a.download+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000);return}
 if(el.id==='reset'){s={...defaults,page:s.page};query='';render();notify('All scenario inputs reset');return}
 if(el.id==='share'){if(rackCosts.some(k=>s[k]!=null)&&!confirm('This link will include the cost and throughput figures you entered. Copy the complete scenario?'))return;sync();try{await navigator.clipboard.writeText(location.href);notify('Scenario link copied, including your inputs')}catch{modal(`<h2>Scenario link</h2><input readonly value="${esc(location.href)}">`);$('#dialog input').select()}}
});
phone.addEventListener('change',()=>{if(s.page==='compare')update()});
window.addEventListener('popstate',()=>{if($('#dialog').open)$('#dialog').close();restore();render()});
restore();render();

