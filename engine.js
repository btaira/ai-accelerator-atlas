// Quantities in decimal GB, TB/s, kW and USD unless the field says otherwise.
const models = {
 llama:{name:'Llama 3.1 70B',type:'GQA',total:70,active:70,source:'https://github.com/meta-llama/llama-models/blob/main/models/sku_list.py',detail:'80 layers × 8 KV heads × 128 dimensions. Rounded 70B weights.'},
 deep:{name:'DeepSeek-R1',type:'MLA',total:671,active:37,experts:{n:256,k:8},source:'https://huggingface.co/deepseek-ai/DeepSeek-R1/blob/main/config.json',detail:'61 layers × (512 latent + 64 rotary). Requires compressed MLA cache. Eight of 256 routed experts per token. Uniform, independent routing approximation.'},
 oss:{name:'GPT-OSS 120B',type:'Sliding',total:117,active:5.1,experts:{n:128,k:4},source:'https://huggingface.co/openai/gpt-oss-120b/blob/main/config.json',detail:'18 full layers and 18 with a 128-token window, 8 KV heads × 64. Assumes window eviction. Four of 128 experts per token. Uniform, independent routing approximation.'},
 qwen:{name:'Qwen3 30B-A3B',type:'MoE GQA',total:30.5,active:3.3,experts:{n:128,k:8},source:'https://huggingface.co/Qwen/Qwen3-30B-A3B',detail:'48 layers × 4 KV heads × 128. Eight experts selected out of 128. Uniform, independent routing approximation.'},
 q4:{name:'Qwen4 35B-A3B',type:'Hybrid',total:null,active:3,source:'https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/config.json',detail:'10 of 40 layers use full attention. Additional n-gram embeddings, prediction weights, indexer and recurrent state require a runtime trace. No generic estimate.'}
};
function kvGB(id,n,bytes){
 const units={llama:2*80*8*128*n,deep:61*(512+64)*n,oss:2*18*8*64*(n+Math.min(n,128)),qwen:2*48*4*128*n};
 return Object.hasOwn(units,id) ? units[id]*bytes/1e9 : null;
}
function memory(c){return c.mib ? c.mib*1048576/1e9 : c.gb ? c.gb*(c.basis==='GiB'?1.073741824:1) : null}
function stale(c,now=Date.now()){return !c.checked||now-Date.parse(c.checked)>=121*86400000}
function demand(s){
 const r=s.daily*s.share/100*s.burst/3600;
 return {r,input:r*s.prompt,output:r*s.out,users:Math.ceil(r*(s.ttft+s.out/s.speed)-1e-9)}
}
function lab(s,c){
 const m=models[s.model], b=s.users, ctx=Math.min(s.expected,s.max), cap=memory(c), fraction=s.budget/100;
 const kv=n=>kvGB(s.model,n,s.cache);
 if(!m?.total||kv(ctx)==null||['Paired','Prefill'].includes(c.role))return {unsupported:true};
 const wt=m.total*s.bits/8, shared=s.shared/100, per=kv(s.max);
 // Shared-prefix physical blocks can be stored once. Every user still attends to them.
 const common=Math.floor(Math.min(s.max,s.prompt)*shared);
 const sharedGB=s.model==='oss'?2*18*8*64*s.cache*(common+Math.max(0,common-Math.max(0,s.max-128)))/1e9:kv(common);
 const cache=per*b-sharedGB*(b-1);
 const need=(wt+cache)*(1+s.allow/100), usable=cap?cap*fraction:null, devices=usable?Math.ceil(need/usable):null;
 // A vendor GB label with no stated basis may be binary, which would add 7.4%.
 const devicesIfBinary=usable&&c.basis==='Unknown'&&!c.mib?Math.ceil(need/(usable*1.073741824)):devices;
 // Expected share of expert weights touched by the batch, assuming uniform independent routing.
 const x=m.experts, overlap=x?1-(1-x.k/x.n)**b:1;
 const expert=x?(m.total-m.active)/(1-x.k/x.n):0;
 const weightsRead=(m.total-expert+expert*overlap)*s.bits/8;
 function decode(n){
   const read=weightsRead+b*kv(n);
   const peak=c.bw&&devices===1 ? c.bw*1000/read*s.accept: null;
   return {read,peak,estimate:peak?peak*s.eff/100:null,required:read*s.speed/s.accept/1000};
 }
 const rated={bf16:c.bf16,fp8:c.fp8}[s.compute];
 const pf=s.override>0?s.override:rated?rated/1000:null;
 const flops=2*m.active*s.prompt/1e6;
 const time=pf&&devices===1?flops/pf:null;
 return {wt,cache,need,usable,devices,devicesIfBinary,per,overlap,expected:decode(ctx),full:decode(s.max),pf,flops,time,planned:time?time/(s.mfu/100):null}
}
const racks=[
 {id:'b200',name:'DGX B200',vendor:'NVIDIA',n:32,kw:57.2,unit:{n:8,kw:14.3,max:4},access:'Purchase',year:2025,watts:1000,cooling:'Air',basis:'8-GPU servers at 14.3 kW max, packed up to 4 per rack within your rack and air limits. Excludes external switches.',url:'https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html'},
 {id:'maia300',name:'Maia 300',vendor:'Microsoft',n:96,kw:167,access:'Cloud only',year:2027,watts:950,cooling:'Liquid + air',basis:'Rack power envelope. Liquid removes over 80% of heat and air the rest. Azure deployment targeted for 2027. Cloud access only.',url:'https://blogs.microsoft.com/blog/2026/10/12/microsoft-to-expand-azure-maia-system-to-multi-gigawatt-deployments/'},
 {id:'rubin',name:'Vera Rubin NVL72',vendor:'NVIDIA',n:72,kw:227,access:'Purchase',year:2026,watts:null,cooling:'Liquid',basis:'Thermal design power proxy. Confirm AC input before underwriting.',url:'https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware'},
 {id:'mi455x',name:'Helios by HPE',vendor:'AMD',n:72,kw:256,access:'Purchase',year:2026,watts:null,cooling:'Direct liquid',basis:'AC input. 245 kW at DC busbar. Approximately 89% of heat goes to liquid.',url:'https://www.hpe.com/us/en/collaterals/collateral.a50014674enw.html'}
];
// Server-based racks hold as many whole servers as the rack and air limits allow.
function packed(s,r){
 if(!r.unit)return {n:r.n,kw:r.kw};
 const u=Math.min(r.unit.max,Math.floor(Math.min(s.density,s.air)/r.unit.kw+1e-9));
 return {n:u*r.unit.n,kw:Math.round(Math.max(1,u)*r.unit.kw*1000)/1000,servers:u};
}
function site(s,r){
 const p=packed(s,r), air=r.cooling==='Air';
 const chip=r.watts?p.n*r.watts/1000:null;
 const it=p.kw*(1+s.other/100), gross=it*s.pue;
 const gridRacks=Math.floor(s.mw*1000/gross);
 const coolingRacks=Math.floor(s.cool*1000/it);
 const full=Math.min(gridRacks,coolingRacks,s.slots);
 const start=Math.max(s.online,r.year);
 const blocked=start>2030?'After 2030':s.density<p.kw?'Rack limit':!p.n?'Air limit':!air&&s.liquid==='No'?'No liquid cooling':null;
 const count=blocked?0:full;
 const binding=blocked||(full===gridRacks?'Grid power':full===coolingRacks?'Cooling':'Rack space');
 const avg=(s.busy/100*s.util/100+s.idle/100*(1-s.util/100));
 return {n:p.n,kw:p.kw,servers:p.servers,chip,it,gross,full,start,count,binding,devices:count*p.n,draw:count*gross/1000,annual:count*gross*avg*8760/1e6,gridRacks,coolingRacks};
}
function economics(s,r,u){
 const own=['system','fabric','build','ops','spares','residual','life'].every(k=>s[k]!==null)&&s.system>0;
 const capex=own?s.system+s.fabric+s.build:null;
 const capital=own?capex*(1-s.residual/100)/s.life:null;
 const kwh=site(s,r).gross*8760*(s.busy*u+s.idle*(100-u))/1e4;
 const energy=kwh*s.rate/100;
 const total=own?capital+energy+s.ops+s.spares:null;
 const tokens=s.measured>0?s.measured*31536000*u/100:null;
 return {capex,capital,kwh,energy,total,tokens,unit:total&&tokens?total*1e6/tokens:null,cloud:s.rent&&tokens?s.rent*8760*1e6/tokens:null}
}
