// Quantities in decimal GB, TB/s, kW and USD unless the field says otherwise.
// Hosted APIs describe request limits only. Hardware sizing needs published model weights.
const openAIModels={provider:'OpenAI',context:'1.05M',output:'128K',source:'https://developers.openai.com/api/docs/models'};
const claudeModels={provider:'Anthropic',context:'1M',output:'128K',source:'https://platform.claude.com/docs/en/models/overview'};
const geminiModels='https://ai.google.dev/gemini-api/docs/models/';
const gemini4={provider:'Google',context:'1M shared',output:'64K default',longDecode:'https://ai.google.dev/gemini-api/docs/long-decode'};
const longDecodeNote=' Long decode can use the remaining 1M window with continuation. Input, thinking and output share the limit.';
const hfConfig=repo=>'https://huggingface.co/'+repo+'/blob/main/config.json';
function denseQwen(size,total,layers,group,limit){
 return {group,name:`Qwen3 ${size}B`,type:'GQA',total,active:total,kv:2*layers*8*128,limit,
  source:hfConfig(`Qwen/Qwen3-${size}B`),
  detail:`${layers} layers × 8 KV heads × 128 dimensions. ${limit?'Maximum context is 32,768 tokens.':'Native context is 32,768 tokens. Longer contexts assume YaRN scaling.'}`};
}
const models = {
 astra:{...openAIModels,group:'Frontier',name:'GPT-6.3 Astra',api:'gpt-6.3-astra',detail:'Complex reasoning and multi-step software engineering.'},
 fable:{...claudeModels,group:'Frontier',name:'Claude Fable 5.2',api:'claude-fable-5-2',detail:'Demanding reasoning and extended agent tasks.'},
 opus:{...claudeModels,group:'Frontier',name:'Claude Opus 5.6',api:'claude-opus-5-6',detail:'Long coding sessions and research across documents.'},
 carbon:{...gemini4,group:'Frontier',name:'Gemini 4 Carbon',api:'gemini-4-carbon',source:geminiModels+'gemini-4-carbon',detail:'Advanced coding and scientific reasoning.'+longDecodeNote},
 neon:{...gemini4,group:'Frontier',name:'Gemini 4 Neon',api:'gemini-4-neon',source:geminiModels+'gemini-4-neon',detail:'Fast responses on complex coding and science tasks.'+longDecodeNote},
 kimi:{group:'Frontier',name:'Kimi K2.5 · text',type:'MLA',total:1000,active:32,experts:{n:384,k:8},kv:61*(512+64),source:hfConfig('moonshotai/Kimi-K2.5'),detail:'Text only. Compressed cache across 61 layers × (512 latent + 64 rotary). Eight of 384 routed experts per token. Vision processing excluded.'},
 deep:{group:'Frontier',name:'DeepSeek-R1',type:'MLA',total:671,active:37,experts:{n:256,k:8},kv:61*(512+64),source:hfConfig('deepseek-ai/DeepSeek-R1'),detail:'61 layers × (512 latent + 64 rotary). Requires compressed MLA cache. Eight of 256 routed experts per token. Uniform, independent routing approximation.'},
 coder:{group:'Frontier',name:'Qwen3 Coder 480B-A35B',type:'MoE GQA',total:480,active:35,experts:{n:160,k:8},kv:2*62*8*128,source:hfConfig('Qwen/Qwen3-Coder-480B-A35B-Instruct'),detail:'62 layers × 8 KV heads × 128 dimensions. Eight of 160 routed experts per token.'},

 sol:{...openAIModels,group:'Everyday use',name:'GPT-6.2 Sol',api:'gpt-6.2-sol',detail:'Routine coding and general-purpose agent tasks.'},
 terra:{...openAIModels,group:'Everyday use',name:'GPT-6.1 Terra',api:'gpt-6.1-terra',detail:'Writing, visual reasoning and computer use.'},
 sonnet:{...claudeModels,group:'Everyday use',name:'Claude Sonnet 5.6',api:'claude-sonnet-5-6',detail:'Everyday analysis and coding with interactive response times.'},
 helium:{...gemini4,group:'Everyday use',name:'Gemini Helium',api:'gemini-helium',source:geminiModels+'gemini-helium',detail:'Everyday analysis and parallel agent tasks.'+longDecodeNote},
 oss:{group:'Everyday use',name:'GPT-OSS 120B',type:'Sliding',total:117,active:5.1,experts:{n:128,k:4},kv:2*18*8*64,window:128,source:hfConfig('openai/gpt-oss-120b'),detail:'18 full layers and 18 with a 128-token window, 8 KV heads × 64. Assumes window eviction. Four of 128 experts per token. Uniform, independent routing approximation.'},
 llama:{group:'Everyday use',name:'Llama 3.1 70B',type:'GQA',total:70,active:70,kv:2*80*8*128,source:'https://github.com/meta-llama/llama-models/blob/main/models/sku_list.py',detail:'80 layers × 8 KV heads × 128 dimensions. Rounded 70B weights.'},
 q4:{group:'Everyday use',name:'Qwen4 35B-A3B',type:'Hybrid',total:null,active:3,source:hfConfig('Qwen/Qwen4-35B-A3B'),detail:'10 of 40 layers use full attention. Additional n-gram embeddings, prediction weights, indexer and recurrent state require a runtime trace. No generic estimate.'},
 q32:denseQwen(32,32.8,64,'Everyday use'),
 qwen:{group:'Everyday use',name:'Qwen3 30B-A3B',type:'MoE GQA',total:30.5,active:3.3,experts:{n:128,k:8},kv:2*48*4*128,source:'https://huggingface.co/Qwen/Qwen3-30B-A3B',detail:'48 layers × 4 KV heads × 128. Eight experts selected out of 128. Uniform, independent routing approximation. Longer contexts than 32,768 tokens assume YaRN scaling.'},
 oss20:{group:'Everyday use',name:'GPT-OSS 20B',type:'Sliding',total:21,active:3.6,experts:{n:32,k:4},kv:2*12*8*64,window:128,source:hfConfig('openai/gpt-oss-20b'),detail:'12 full layers and 12 with a 128-token window, 8 KV heads × 64. Assumes window eviction. Four of 32 experts per token.'},
 q14:denseQwen(14,14.8,40,'Everyday use'),
 q8:denseQwen(8,8.2,36,'Everyday use'),

 luna:{...openAIModels,group:'Budget & fast',name:'GPT-6 Luna',api:'gpt-6-luna',detail:'Focused, high-volume tasks such as short summaries.'},
 haiku:{...claudeModels,group:'Budget & fast',name:'Claude Haiku 5.5',api:'claude-haiku-5-5',detail:'Rapid classification, data extraction and request routing.'},
 flashlite:{group:'Budget & fast',provider:'Google',name:'Gemini 3.5 Flash-Lite',api:'gemini-3.5-flash-lite',context:'1M input',output:'64K',source:geminiModels+'gemini-3.5-flash-lite',detail:'High-volume processing with separate limits of 1,048,576 input and 65,536 output tokens.'},
 qwen4b:denseQwen(4,4,36,'Budget & fast'),
 q17:denseQwen(1.7,1.7,28,'Budget & fast',32768),
 q06:denseQwen(0.6,0.6,28,'Budget & fast',32768)
};
// kv counts cache elements per token across full layers. Both OSS variants have
// an equal number of windowed layers. Only the retained part of a prefix is shared.
function kvGB(id,n,bytes,resident=n){
 const m=models[id];
 if(!m?.kv)return null;
 const retained=m.window?Math.max(0,n-Math.max(0,resident-m.window)):0;
 return m.kv*(n+retained)*bytes/1e9;
}
function memory(c){return c.mib ? c.mib*1048576/1e9 : c.gb ? c.gb*(c.basis==='GiB'?1.073741824:1) : null}
function stale(c,now=Date.now()){return !c.checked||now-Date.parse(c.checked)>=121*86400000}
function demand(s){
 const r=s.daily*s.share/100*s.burst/3600;
 return {r,input:r*s.prompt,output:r*s.out,users:Math.ceil(r*(s.ttft+s.out/s.speed)-1e-9)}
}
function lab(s,c){
 const m=models[s.model];
 if(!c.gb||!m?.total||s.prompt>s.expected||s.max>m.limit||s.prompt>m.limit||['Paired','Prefill'].includes(c.role))return {unsupported:true};
 const b=s.users, ctx=Math.min(s.expected,s.max), cap=memory(c), fraction=s.budget/100;
 const kv=n=>kvGB(s.model,n,s.cache);
 const wt=m.total*s.bits/8, shared=s.shared/100, per=kv(s.max);
 // Shared-prefix physical blocks can be stored once. Every user still attends to them.
 const common=Math.floor(Math.min(s.max,s.prompt)*shared);
 const sharedGB=kvGB(s.model,common,s.cache,s.max);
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
 {id:'rubin',name:'Vera Rubin NVL72',vendor:'NVIDIA',n:72,kw:227,access:'Purchase',year:2026,watts:2300,partWatts:true,cooling:'Liquid',basis:'Rack thermal design power in MaxP mode. MaxQ is 187 kW. The 2,300 W GPU figure comes from Lenovo. Confirm AC input before underwriting.',url:'https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware',url2:'https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72'},
 {id:'mi455x',name:'Helios by HPE',vendor:'AMD',n:72,kw:256,access:'Purchase',year:2026,watts:null,cooling:'Direct liquid',basis:'HPE AC input; 245 kW at DC busbar, ~89% of heat to liquid (vendor-stated, not measured). Supermicro SRS-HELIOS-ORW1-M0 states a 235 kW AC budget (44OU, eight 74 kW shelves); Schneider RD121 facility design supports up to 246 kW/rack. Different boundaries — see docs/helios-vendor-docs.md. AMD has not published power per GPU.',url:'https://www.hpe.com/us/en/collaterals/collateral.a50014674enw.html'},
 {id:'gb200',name:'DGX GB200 NVL72',vendor:'NVIDIA',n:72,kw:120,access:'Purchase',watts:1200,partWatts:true,cooling:'Liquid + air',basis:'NVIDIA estimates about 120 kW for the 72-GPU rack. Vendor boundaries differ: HPE states 132 kW (115 liquid + 17 air), Supermicro 132 kW total; GB300 is 135 kW TDP / 155 kW peak (Lenovo), provision ~192 kW busway. See docs/nvl72-nvl144-vendor-docs.md. Cold plates cool CPUs and GPUs; fans cool networking and storage.',url:'https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html',url2:'https://www.tomshardware.com/tech-industry/semiconductors/nvidia-enterprise-roadmap-rubin-rubin-ultra-feynman-and-silicon-photonics'},
 {id:'tpu4',name:'TPU v4',vendor:'Google',n:64,kw:null,access:'Cloud only',watts:null,cooling:'Liquid',basis:'Historical training rack. A 4 × 4 × 4 cube contains 64 TPUs. Optical switches connect cubes.',url:'https://arxiv.org/pdf/2606.15870',
  est:{Kw:37,kind:'Derived',conf:60,note:'Google’s paper puts TPU v4 pod design power at 20/123 of Ironwood’s. Applied to 144 Ironwood racks at 100 kW, that is about 37 kW for each of 64 TPU v4 racks. In normal use Google measured 1,167 W per four-chip machine, or 19 kW per rack.',links:[['Pod power ratios','https://arxiv.org/pdf/2606.15870'],['Measured power','https://arxiv.org/pdf/2502.01671']]}},
 {id:'ironwood',name:'TPU7x Ironwood',vendor:'Google',n:64,kw:null,access:'Cloud only',watts:null,cooling:'Liquid',basis:'One cube has 16 hosts × 4 chips. A 9,216-chip superpod spans 144 such racks.',url:'https://cloud.google.com/blog/products/compute/inside-the-ironwood-tpu-codesigned-ai-stack',
  est:{Kw:100,kind:'Reported',conf:75,note:'Press coverage of Google’s Hot Chips 2025 talk puts a loaded rack above 100 kW. ServeTheHome also reports 10 MW for 9,216 chips, which is only 69 kW per rack. Plan with the higher figure until Google publishes one.',links:[['WCCFTech','https://wccftech.com/google-next-gen-ironwood-tpu-superpod-9216-chips-192gb-hbm-4614-tflops-per-chip/'],['ServeTheHome','https://www.servethehome.com/google-ironwood-tpu-swings-for-reasoning-model-leadership-at-hot-chips-2025/']]}},
 {id:'tpu8t',name:'TPU 8t',vendor:'Google',n:32,kw:null,access:'Cloud only',watts:null,cooling:'Liquid',basis:'Training design. Google shows 9,600 chips across 300 racks per superpod, which works out to 32 per rack.',url:'https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive',url2:'https://www.hc2026.hotchips.org/assets/program/conference/day2/HotChips2026GoogleTPU8FinalFix.pdf',
  est:{conf:40,note:'Google has not published rack power. Its claims of nearly 3× Ironwood’s pod compute at 2× the performance per watt would imply roughly 70 kW per rack. That rests on two marketing ratios, so it is not filled in for you.',links:[]}},
 {id:'tpu8i',name:'TPU 8i',vendor:'Google',n:null,kw:null,access:'Cloud only',watts:null,cooling:'Liquid',basis:'Inference design. Boardfly connects eight four-chip boards per group. The number of groups in a physical rack needs confirmation.',url:'https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive',url2:'https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/eighth-generation-tpu-agentic-era/',
  est:{note:'No source was found for rack power or for groups per rack.',links:[]}},
 {id:'trn2',name:'Trn2 UltraServer · Rainier',vendor:'AWS',n:32,kw:null,access:'Cloud only',watts:500,partWatts:true,cooling:'Unknown',pair:true,basis:'Project Rainier connects two adjacent racks. Each holds 2 servers × 16 Trainium2 chips, for 64 per UltraServer.',url:'https://awsdocs-neuron.readthedocs-hosted.com/en/latest/platforms/arch/neuron-hardware/trn2-arch.html',url2:'https://www.sdxcentral.com/analysis/the-network-engine-behind-aws-massive-rainier-supercluster/',
  est:{Kw:24,Cooling:'Air',kind:'Reported',conf:70,note:'SemiAnalysis estimates 24 kW for each of the two racks and expects air cooling. AWS has not published either.',links:[['SemiAnalysis','https://newsletter.semianalysis.com/p/amazons-ai-self-sufficiency-trainium2-architecture-networking']]}},
 {id:'trn3g1',name:'Trn3 UltraServer Gen1',vendor:'AWS',n:32,kw:null,access:'Cloud only',watts:null,cooling:'Unknown',pair:true,basis:'Two racks × 2 servers × 16 Trainium3 chips. One inter-server NeuronSwitch per rack links 32 chips, with 64 across the pair.',url:'https://awsdocs-neuron.readthedocs-hosted.com/en/latest/platforms/arch/neuron-hardware/trn3-arch.html',
  est:{Cooling:'Air',kind:'Reported',conf:90,note:'SemiAnalysis describes this rack as air-cooled. No rack power was found. Estimates of 500 to 1,000 W per chip put the 32 chips alone at 16 to 32 kW.',links:[['SemiAnalysis','https://newsletter.semianalysis.com/p/aws-trainium3-deep-dive-a-potential']]}},
 {id:'trn3g2',name:'Trn3 UltraServer Gen2',vendor:'AWS',n:72,kw:null,access:'Cloud only',watts:null,cooling:'Unknown',pair:true,basis:'Two racks × 18 servers × 4 Trainium3 chips. Two inter-server NeuronSwitches per rack link 72 chips, with 144 across the pair.',url:'https://awsdocs-neuron.readthedocs-hosted.com/en/latest/platforms/arch/neuron-hardware/trn3-arch.html',
  est:{Cooling:'Liquid',kind:'Reported',conf:90,note:'SemiAnalysis describes this rack as liquid-cooled. No rack power was found. Estimates of 500 to 1,000 W per chip put the 72 chips alone at 36 to 72 kW.',links:[['SemiAnalysis','https://newsletter.semianalysis.com/p/aws-trainium3-deep-dive-a-potential']]}}
];
// Says where a scenario value came from: a sourced estimate that still stands, or the user.
function origin(s,r,key){return r.est?.[key]!=null&&s[r.id+key]===r.est[key]?r.est.kind:'Your input'}
// Published rack values take precedence. Scenario entries apply only to gaps in that system.
function packed(s,r){
 if(!r.unit){
   const kw=r.kw??s[r.id+'Kw'], n=r.n??s[r.id+'Chips'];
   return {kw:Number.isFinite(kw)&&kw>0?kw:null,n:Number.isInteger(n)&&n>0?n:null};
 }
 const u=Math.min(r.unit.max,Math.floor(Math.min(s.density,s.air)/r.unit.kw+1e-9));
 return {n:u*r.unit.n,kw:Math.round(Math.max(1,u)*r.unit.kw*1000)/1000,servers:u};
}
function site(s,r){
 const p=packed(s,r), choice=s[r.id+'Cooling'];
 const cooling=r.cooling==='Unknown'&&['Air','Liquid'].includes(choice)?choice:r.cooling;
 const missing=[];
 if(p.kw==null)missing.push('kW per rack');
 if(p.n==null)missing.push('chips per rack');
 if(cooling==='Unknown')missing.push('cooling type');
 // The site year is a scenario constraint, not a vendor delivery commitment.
 const start=Math.max(s.online,r.year??s.online);
 const chip=r.watts&&p.n!=null?p.n*r.watts/1000:null;
 const base={...p,cooling,chip,start,missing,pending:missing.length>0};
 if(base.pending)return {...base,binding:'Needs inputs',it:null,gross:null,full:null,count:null,devices:null,draw:null,annual:null,gridRacks:null,coolingRacks:null};
 const it=p.kw*(1+s.other/100), gross=it*s.pue;
 // Reserve whole pairs while keeping power, chip counts and costs on a per-rack basis.
 const multiple=r.pair?2:1;
 const whole=capacity=>Math.floor(capacity/multiple+1e-10)*multiple;
 const gridRacks=whole(s.mw*1000/gross);
 const coolingRacks=whole(s.cool*1000/it);
 const full=Math.min(gridRacks,coolingRacks,whole(s.slots));
 const blocked=start>2030?'After 2030':s.density<p.kw?'Rack limit':cooling==='Air'&&s.air<p.kw?'Air limit':cooling!=='Air'&&s.liquid==='No'?'No liquid cooling':null;
 const count=blocked?0:full;
 const binding=blocked||(full===gridRacks?'Grid power':full===coolingRacks?'Cooling':'Rack space');
 const avg=(s.busy/100*s.util/100+s.idle/100*(1-s.util/100));
 return {...base,it,gross,full,count,binding,devices:count*p.n,draw:count*gross/1000,annual:count*gross*avg*8760/1e6,gridRacks,coolingRacks};
}
function economics(s,r,u){
 const v=site(s,r);
 if(v.pending)return {capex:null,capital:null,kwh:null,energy:null,total:null,tokens:null,unit:null,cloud:null};
 const own=['system','fabric','build','ops','spares','residual','life'].every(k=>s[k]!==null)&&s.system>0;
 const capex=own?s.system+s.fabric+s.build:null;
 const capital=own?capex*(1-s.residual/100)/s.life:null;
 const kwh=v.gross*8760*(s.busy*u+s.idle*(100-u))/1e4;
 const energy=kwh*s.rate/100;
 const total=own?capital+energy+s.ops+s.spares:null;
 const tokens=s.measured>0?s.measured*31536000*u/100:null;
 return {capex,capital,kwh,energy,total,tokens,unit:total&&tokens?total*1e6/tokens:null,cloud:s.rent&&tokens?s.rent*8760*1e6/tokens:null}
}
