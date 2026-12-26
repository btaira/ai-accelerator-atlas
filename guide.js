'use strict';
// Explanatory text for the How it works page and the help panel on every other page.
// EFFECTS is checked against engine.js in test.cjs, so change both together.

const HELP={
 outlook:{
  answers:'How many racks of each AI system could this site run by 2030, and what stops it from running more?',
  steps:['Pick <b>Retrofit</b> or <b>New build</b> to load a starting site, or type your own numbers under Site assumptions.','Choose a system in <b>Rack readiness</b>. The red line on each bar is the most power one rack position can take.','Try <b>Chips per rack</b> to compare layouts. For Google and AWS, check the estimates below the bars or enter your own. AWS UltraServers need a pair of racks.','Raise only that limit and watch which one takes over. That shows where the next dollar of construction would matter.'],
  terms:[['Grid supply','Power the utility delivers to the whole site, in megawatts.'],['Rack limit','The most power one rack position can deliver, in kilowatts. A rack that needs more cannot be installed there, however much grid power is spare.'],['Cooling','Heat the site can remove. Nearly every watt a chip uses becomes heat.'],['Air cooling limit','Heat one air-cooled rack can shed. It decides how many DGX B200 servers fit in a rack.'],['Design PUE','Total facility power divided by computer power. At 1.3, every 1 MW of computing needs 1.3 MW from the grid.'],['Other IT','Shared network and storage load, as a percentage added to each rack.'],['Grid online','Year the power arrives. Nothing counts after 2030.']],
  link:'The system you choose here is also the rack priced in Economics. PUE and Other IT carry over too.'},
 compare:{
  answers:'How do individual chips differ, and how solid is the evidence for each one?',
  steps:['Start with the four selected devices. Estimated tok/s uses one user on Qwen3 8B for every device. Open the lab to change the workload.','Use the filters to narrow the catalog, then press <b>+ Add</b> to compare up to four.','On the chart, further right means more memory and higher means faster memory. A number in a dot means several devices share that spot.','Select a device name to see its sources, its last check date and anything the sources did not confirm.','Press <b>Run in lab</b> to test a model on that chip.'],
  terms:[['Memory','Decides whether a model fits.'],['Bandwidth','How fast the chip reads its memory. It usually limits how quickly words are generated.'],['BF16 and FP8 peak','Theoretical math speed in two number formats. It limits how quickly a prompt is processed. Compare only the same format.'],['Power per chip','The vendor’s design rating unless a label says otherwise. A measured average is lower than a design rating.'],['Chips per system','How many chips the vendor puts in one server, rack or pod.'],['Status','Released, Preview, Announced or Target. A target is a vendor plan, not a product you can order.'],['A dash','The vendor has not published the figure, or the source does not say how it was measured. It does not mean zero.']],
  link:'Specifications here feed the Inference lab. They do not change the site or cost results.'},
 inference:{
  answers:'How much traffic must the service handle? For open weights, can one chip serve it?',
  steps:['Choose a <b>Frontier</b>, <b>Everyday use</b> or <b>Budget &amp; fast</b> model. API entries show provider limits and calculate demand from your targets. For hardware estimates, press <b>Workstation</b>, <b>Single server</b> or <b>Cloud scale</b> to load a complete example.','Check <b>Planning memory</b> against <b>Memory budget</b>. If it does not fit, stop there: the lab gives no speed for a model split across chips.','Check <b>Prefill</b>, the wait before the first word appears.','Check <b>Decode</b>, how fast words appear for each user after that.','Change one input at a time. Concurrent sequences and token lengths usually move the answer most.'],
  terms:[['Weight storage','Bits used for each model parameter. Fewer bits means a smaller, faster model. The effect on answer quality is not modeled.'],['Concurrent sequences','Conversations the chip serves at the same moment.'],['Resident tokens','Prompt plus answer text held in memory for each conversation. Maximum sets the memory needed. Expected sets the typical speed.'],['First token target','Longest acceptable wait before the answer starts.'],['Decode bandwidth and prefill compute %','Share of the theoretical peak you expect in practice. The defaults are assumptions.'],['Not ruled out','The chip passes this simple test. It is not proof that it will perform.'],['Ruled out','Even a perfect chip with these specifications would miss the target.']],
  link:'The chip here is separate from the rack system on the 2030 outlook. Results do not flow into Economics, because a real rack loses speed to networking and software. Economics asks for a measured number instead.'},
 cost:{
  answers:'What would a million output tokens cost on this rack, owned or rented?',
  steps:['Choose the system. For cloud scenarios, supply any missing rack assumptions first.','Fill in every cost line you know. Enter 0 only when a cost really is zero.','Enter the <b>Delivered output tok/s</b> measured for the whole rack while busy.','Compare the owned and cloud results, then read the utilization table. Idle hardware is often the largest hidden cost.'],
  terms:[['Serving utilization','Share of the year the rack is answering requests.'],['Active and idle draw','Power used while working and while waiting, as a share of the design maximum.'],['Useful life and residual','Years the hardware is used, and the share of its price you expect back at the end.'],['Delivered output tok/s','Output from a real test of the full rack. The site will not guess it.'],['Cloud $/rack-hour','All-in rent for an equivalent rack, reserved all year.']],
  link:'The rack, PUE, Other IT and power limits come from the 2030 outlook. A blank result means a cost or the measured speed is still missing.'},
 pipeline:{
  answers:'Which hardware exists now, what is only promised, and how much electricity could data centers use by 2030?',
  steps:['Read the timeline from left to right. Select a name for its sources.','Switch to <b>Released only</b> to remove vendor targets.','Change the annual growth rate to see low, central and high electricity demand in 2030.','Use <b>How targets change</b> to see how one vendor revised its own claim within a year.'],
  terms:[['Target','A date or performance goal set by the vendor.'],['TWh','Energy used over a year. One terawatt-hour is a billion kilowatt-hours.'],['GW','Power drawn at one moment. One gigawatt all year is 8.76 TWh.']],
  link:'The electricity scenarios cover all data centers worldwide and give context only. They do not change your site. PUE is shared with the 2030 outlook.'},
 signals:{
  answers:'Which other suppliers could lower cost or raise speed, and what evidence is still missing?',
  steps:['Filter by region or by potential advantage.','Read the claim, then <b>What would confirm it?</b> for the proof to ask for.','Open the evidence link before relying on any claim.'],
  terms:[['Cost','The supplier claims cheaper output.'],['Speed','The supplier claims faster answers.'],['Signal','A claim or development worth following. Being listed is not an endorsement.']],
  link:'These companies are not in the calculators, because their published evidence cannot be compared like for like.'},
 method:{
  answers:'Where do the numbers come from, and how far can you trust them?',
  steps:['Start with the table. The last column lists what you still need to prove for yourself.','Read the two measurements to see why vendor benchmarks cannot be ranked against each other.','Check the model assumptions before relying on an Inference lab result.'],
  terms:[['Vendor specification','A number the manufacturer published. It may be a theoretical maximum.'],['Scenario','A what-if calculated from inputs you can change.'],['Dense and sparse','Sparse peaks assume much of the math can be skipped. This site uses dense figures.']],
  link:'These rules apply on every page.'}
};

// Each id has a matching test in test.cjs.
const EFFECTS=[
 {id:'pue',change:'PUE goes up',effect:'More grid power goes to overhead. Fewer racks fit the grid supply, and each rack’s electricity bill rises. The cooling count does not change.',page:'outlook'},
 {id:'density',change:'The rack limit drops below what a rack needs',effect:'That system falls to zero racks, however much grid power is spare. DGX B200 is the exception: it drops to fewer servers per rack first.',page:'outlook'},
 {id:'cool',change:'Cooling capacity goes up',effect:'More racks fit only if cooling was the limit. Otherwise nothing changes.',page:'outlook'},
 {id:'users',change:'More people use one chip at once',effect:'Memory needed goes up and each person’s output slows down. The first-token estimate stays the same, because the lab leaves out waiting in line.',page:'inference'},
 {id:'bits',change:'Weights are stored in fewer bits',effect:'The model takes less memory and output speeds up. Any loss of answer quality is not modeled.',page:'inference'},
 {id:'prompt',change:'Prompts get longer',effect:'The wait for the first word grows. Raise the resident tokens too, because they set memory and output speed.',page:'inference'},
 {id:'util',change:'The rack is busy more of the year',effect:'The electricity bill rises, but the cost per token falls because fixed costs are spread over more output.',page:'cost'},
 {id:'measured',change:'Measured rack speed goes up',effect:'Cost per token falls in proportion. The electricity estimate does not change.',page:'cost'}
];

const GLOSSARY=[
 ['The building',[
  ['kW and MW','Power at one moment. 1 MW is 1,000 kW. One modern AI rack can use more than 200 kW.'],
  ['kWh and GWh','Energy used over time. 1 GWh is a million kWh. This is what the electricity bill counts.'],
  ['Rack','A cabinet of servers. It is the unit used for site and cost results.'],
  ['IT load','Power used by the computers themselves, before cooling and electrical losses.'],
  ['PUE','Facility power divided by IT power. Lower is better, and 1.0 would mean no overhead.'],
  ['Thermal design power','The heat a chip or rack is designed to shed at full load. A planning figure, not a meter reading.']]],
 ['The chip',[
  ['Accelerator','A chip built for AI math. GPUs, TPUs and Trainium are examples.'],
  ['HBM','High-bandwidth memory, stacked beside the chip. It holds the model while it runs.'],
  ['TB/s','Terabytes read from memory each second.'],
  ['TFLOPS and PFLOPS','Trillions and quadrillions of math operations each second.'],
  ['BF16, FP8, 4-bit','Number formats. Smaller formats use less memory and can run faster, with some loss of precision.'],
  ['GB and GiB','Two ways to count memory. 1 GiB is 7.4% larger than 1 GB, and vendors often do not say which they mean.']]],
 ['The model',[
  ['Token','A piece of text, often part of a word. Models read and write tokens.'],
  ['Weights','The learned numbers that make up a model.'],
  ['Prefill','Reading the prompt. It sets the wait before the first word and depends mainly on math speed.'],
  ['Decode','Writing the answer one token at a time. It depends mainly on memory bandwidth.'],
  ['KV cache','The model’s working notes on each conversation. It grows with conversation length and number of users.'],
  ['Mixture of experts','A model that uses only some of its weights for each token, so it reads less memory per step.']]],
 ['The business',[
  ['Utilization','Share of the time the hardware does paid work.'],
  ['Throughput','Total tokens per second across all users.'],
  ['Latency','How long one user waits. Serving more users at once raises throughput but usually slows each one.'],
  ['$ per million tokens','Yearly cost divided by yearly output. The common way to compare owned and rented capacity.']]]
];

const PATHS=[
 ['I am judging a site','Can this building host modern AI racks?',[['outlook','Load Retrofit or New build, then enter the real power, cooling and rack limits.'],['outlook','Find the limit you hit first. Ask the operator for proof of that number.'],['cost','Price one rack with your own quotes.']]],
 ['I am comparing chips','Which chip suits the model I want to run?',[['compare','Add up to four devices and check their status and access.'],['inference','Run the same model and user count on each one.'],['method','See what the simple test leaves out before you decide.']]],
 ['I am following the market','What is real, and what is still a promise?',[['pipeline','Separate released hardware from vendor targets.'],['signals','See which suppliers could change cost or speed.'],['compare','Open a device to see what its sources did not confirm.']]]
];

// The route through the site, in reading order. Every page except How it works is one stop.
const TOUR=[
 {page:'outlook',title:'Start with the building',question:'Can a real site power and cool these machines?',
  why:'A site must deliver power to each rack and remove the heat. The largest published power figure here is 256 kW in a single position, so the building can decide the project before the chip does.',
  see:'A 100 MW scenario with 12 systems. Five have published power figures. Google and AWS need your rack assumptions. Change the power, cooling, rack limit or floor space and watch how many racks still fit.',
  take:'The number of racks the site can run by 2030, and the one limit that stops it from running more.',
  limit:'It is a capacity check. It does not prove that the utility, the equipment or the permits will arrive on time.'},
 {page:'compare',title:'Look inside the rack',question:'What makes one AI chip different from another?',
  why:'Vendors advertise many numbers, but three explain most of what follows. Memory decides whether a model fits. Memory speed limits how fast words come out. Math speed limits how fast a question is read.',
  see:'A side-by-side table, a chart of memory against speed, and a catalog of 46 devices. Each one links to its sources and lists what they did not confirm.',
  take:'A short list of chips you could actually get, and a sense of which figures are published and which are missing.',
  limit:'These are mostly vendor maximums on paper. A bigger number does not always mean a faster answer.'},
 {page:'inference',title:'Put a model on a chip',question:'Would people get answers quickly enough?',
  why:'Each conversation needs memory. Concurrent requests compete for bandwidth, which can slow down each response.',
  see:'Hosted APIs show service limits and demand. For open weights, choose a model, a chip and a user count. The lab checks memory fit, time to first token and generation speed.',
  take:'A yes, a no or a “not ruled out” for that combination, with the reason behind it.',
  limit:'It tests one chip at a time using simple physics. It can rule a combination out, but only a real test can prove that it works.'},
 {page:'cost',title:'Estimate the cost',question:'What does useful output cost?',
  why:'Owning fast hardware does not make it cheap. A rack that sits idle still has to be paid for, so how busy it stays can matter as much as what it cost.',
  see:'One rack priced over a year. Electricity is worked out for you. You add equipment, building and staff costs, plus a speed measured on a real rack.',
  take:'A cost per million tokens for owning and for renting, and how that changes when the rack is 30%, 60% or 90% busy.',
  limit:'It leaves the answer blank until you supply your costs and a measured speed. Financing, taxes and special power charges are not included.'},
 {page:'pipeline',title:'Look ahead',question:'What is coming, and is it real yet?',
  why:'A site planned now may open years later, so buyers end up planning around chips that do not exist yet. Knowing which dates are promises keeps you from building around one.',
  see:'A timeline from 2017 to 2029 that marks released products and vendor targets, plus low, middle and high paths for data center electricity use in 2030.',
  take:'A picture of what you could order today, what is only planned, and how quickly vendor plans can change.',
  limit:'Dates are the vendors’ own. The electricity paths are what-ifs, not forecasts.'},
 {page:'signals',title:'Watch the challengers',question:'Who could change the picture?',
  why:'The big names may not stay on top. Smaller suppliers claim cheaper or faster answers, and one proven claim could change the best choice.',
  see:'31 companies and projects, sorted by region and by whether they promise lower cost, more speed or both.',
  take:'For each one, the exact proof to ask for before you believe the claim.',
  limit:'Being listed is not a recommendation. Treat each claim as unproven until you see an independent test.'},
 {page:'method',title:'Check the work',question:'How far can you trust any of this?',
  why:'A clean chart can make a guess look like a fact. This last stop shows where each kind of number comes from and what still needs proof.',
  see:'The sources, the formulas in plain terms, conflicting reports, and an example of two vendor tests that look comparable but are not.',
  take:'A list of what to verify yourself before making a real decision.',
  limit:'Sources were checked on the date in the footer. Prices, products and plans move after that.'}
];

function tourNav(page){
 const i=TOUR.findIndex(t=>t.page===page);if(i<0)return '';
 const back=TOUR[i-1],next=TOUR[i+1];
 return `<nav class="tour" aria-label="Tour">${go(back?back.page:'guide','← '+(back?pages[back.page]:pages.guide))}<span>Stop ${i+1} of ${TOUR.length}</span>${next?go(next.page,`Next · ${pages[next.page]} →`,'primary'):go('guide','Back to the start →','primary')}</nav>`;
}

function helpPanel(page){
 const h=HELP[page];if(!h)return '';
 return `<section class="help" aria-label="About this page">
 ${details('How to use this page',`<p><b>${h.answers}</b></p><div class="helpgrid"><div><h3>Steps</h3><ol>${h.steps.map(x=>`<li>${x}</li>`).join('')}</ol></div><div><h3>What the words mean</h3><dl>${h.terms.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div>
 <p class="linkup"><b>How it connects</b> · ${h.link}</p>`)}</section>`;
}

function flowStep(page,title,value,text,hit=false){
 return `<li class="${hit?'hit':''}"><button data-go="${page}"><span>${title}</span><b>${value}</b><small>${text}</small>${hit?'<em>Limits this site</em>':''}</button></li>`;
}

// Artwork uses the same page keys as navigation. Keep changing quantities in HTML.
function vignette(page){
 return `<span aria-hidden="true" class="vignette art-${page}"></span>`;
}
function fieldGuide(){
 const captions=[
  [`${racks.length} rack systems`, 'How many racks can your site power and cool?'],
  [`${chips.length} accelerators`, 'How do memory and speed compare across chips?'],
  [`${Object.keys(models).length} models`, 'Will the model fit and respond fast enough?'],
  ['Cost per million tokens', 'How does utilization change the cost of each answer?'],
  ['Hardware roadmap', 'Track releases and vendor targets through 2030.'],
  [`${watch.length} watchlist entries`, 'See which suppliers could change cost or speed.'],
  ['Sources &amp; methods', 'Check formulas, assumptions and benchmark limits.']
 ];
 const stops=TOUR.map(({page},i)=>{
  const [key,question]=captions[i];
  return `<button data-go="${page}" class="chapter tone-${page}">
   <span class="strip"><span class="round">${i+1}</span>${i<4?pages[page]:key}<span class="arrow" aria-hidden="true">→</span></span>
   ${vignette(page)}
   <span class="chapter-copy">${i<4?`<strong>${key}</strong>`:''}${question}</span>
  </button>`
 });
 return `<section class="hero">
  <div class="cover"><div class="eyebrow">AI infrastructure field guide</div>
   <h1>Accelerator <span class="swash">Atlas</span></h1>
   <h2>What does it take to run AI at scale?</h2>
   <p>Find out how many racks your site can support, compare chips and models, then estimate the cost of a million tokens.</p>
   <div class="actions">${go('outlook','Start the tour →','primary')}${go('inference','Open inference lab','line')}</div>
  </div>
  <img src="grid.webp?v=1.5" width="1774" height="887" alt="Illustration connecting the power grid and a data center to a liquid-cooled rack and an accelerator board." fetchpriority="high">
 </section>
 <section id="route" aria-label="Seven chapters">
  <div class="section-title"><h2>From power to tokens</h2><button data-scroll="scenario">See your scenario ↓</button></div>
  <div class="chapters">${stops.slice(0,4).join('')}</div>
  <div class="chapters research">${stops.slice(4).join('')}</div>
 </section>`;
}

function guide(){
 const r=chosen(),v=site(s,r),c=by(s.chip),l=lab(s,c),a=economics(s,r,s.util);
 const ok=!l.unsupported&&s.expected<=s.max&&s.prompt<=s.max, fit=ok&&l.devices===1;
 const limits=[['Grid power',v.gridRacks],['Cooling',v.coolingRacks],['Rack space',r.pair?2*Math.floor(s.slots/2):s.slots]], top=Math.max(...limits.map(x=>x[1]),1);
 const itMW=s.mw/s.pue;
 return fieldGuide()
 +details('How the seven chapters fit together',`<ol class="stops">${TOUR.map((t,i)=>`<li><div class="stop"><span class="count" aria-hidden="true">${i+1}</span><div><h3>${t.title}</h3><p class="ask">${t.question}</p>${go(t.page,pages[t.page]+' →')}</div></div><dl><div><dt>Why it matters</dt><dd>${t.why}</dd></div><div><dt>What you will see</dt><dd>${t.see}</dd></div><div><dt>What you can learn</dt><dd>${t.take}</dd></div><div><dt>What still needs checking</dt><dd>${t.limit}</dd></div></dl></li>`).join('')}</ol>`)
 +box(`<h2 id="scenario">Your scenario</h2><p>Select any step to change the inputs. The site and chip calculations are independent. Economics uses measured throughput for the whole rack.</p>
 <h3 class="lane">1 · What can the building support?</h3>
 <ol class="flow">${flowStep('outlook','Grid power',fmt(s.mw)+' MW',`${fmt(itMW)} MW left for computers after PUE`,v.binding==='Grid power')}
 ${flowStep('outlook','Cooling',fmt(s.cool)+' MW','Heat the site can remove',['Cooling','Air limit','No liquid cooling'].includes(v.binding))}
 ${flowStep('outlook','Racks',fmt(v.count,0),`${r.name} by 2030`,['Rack limit','Rack space','After 2030'].includes(v.binding))}
 ${flowStep('outlook','Chips installed',fmt(v.devices,0),v.n==null?'Chips per rack unknown':`${v.n} per rack${r.n==null?' · assumed':''}`)}</ol>
 ${models[s.model].api?`<h3 class="lane">2 · What does the hosted service need to deliver?</h3>
 <ol class="flow join">${flowStep('inference','Hosted API',models[s.model].name,'Hardware unverified')}
 ${flowStep('inference','Output demand',fmt(demand(s).output,0)+' tok/s','Peak across all requests')}
 ${flowStep('inference','Active sessions',fmt(demand(s).users,0),'At your target speed')}</ol>`:`<h3 class="lane">2 · What can one chip do?</h3>
 <ol class="flow">${flowStep('compare','Chip',c.name,`${labeled(c)} memory · ${tb(c)}`)}
 ${flowStep('inference','Does the model fit?',!ok?'Not modeled':fit?'Yes':l.devices?`Needs ${fmt(l.devices,0)} chips`:'Unknown',ok?`${models[s.model].name} needs ${unit(l.need,0)}`:'See the lab for the reason')}
 ${flowStep('inference','First word',fit&&l.planned?fmt(l.planned,2)+' s':'—','Reading the prompt · uses math speed')}
 ${flowStep('inference','Each next word',fit&&l.expected.estimate?fmt(l.expected.estimate)+' tok/s':'—','Per user · uses memory bandwidth')}</ol>`}
 <h3 class="lane">3 · What does it cost?</h3>
 <ol class="flow join">${flowStep('cost','Electricity',v.n?usd(a.energy):'—','One rack for a year')}
 ${flowStep('cost','Your costs and test result',a.total!=null&&a.tokens?'Entered':'Needed from you','Prices, plus speed measured on a full rack')}
 ${flowStep('cost','Cost per million tokens',v.n?usd(a.unit):'—',a.unit?'Owned rack':'Appears once your numbers are in')}</ol>
 <div class="call"><b>Where the chain deliberately stops.</b> The site does not multiply one chip’s speed by the number of chips. Networking, software and uneven demand all reduce real output, so Economics asks for a measured result. The rack system and the lab chip are also chosen separately.</div>`)
 +(v.pending?box(`<h2>${r.name} · site estimate pending</h2><p>${r.basis} Supply ${v.missing.join(' and ')} to continue.</p>${go('outlook','Set rack assumptions →')}`):box(`<div class="row"><h2>Power budget for ${r.name}</h2>${go('outlook','Change these numbers →')}</div>
 <ol class="walk"><li><b>${fmt(s.mw)} MW</b> arrives from the grid.</li>
 <li>Divide by a PUE of ${fmt(s.pue,2)}. <b>${fmt(itMW)} MW</b> is left for computers.</li>
 <li>${r.kw!=null?'One':origin(s,r,'Kw')==='Your input'?'With your input, one':`By a ${origin(s,r,'Kw').toLowerCase()} estimate, one`} rack uses ${fmt(v.kw)} kW, or <b>${fmt(v.it)} kW</b> with its ${fmt(s.other)}% share of network and storage.</li>
 <li>Divide the computer power by that. The grid could feed <b>${fmt(v.gridRacks,0)} racks</b>.</li>
 <li>Do the same for cooling, then compare both with the floor space. ${r.pair?'Round each constraint down to whole pairs. ':''}The smallest number wins.</li></ol>
 <div class="limits">${limits.map(([n,x])=>`<div class="barrow"><b>${n}</b><div class="track"><div class="fill" style="width:${100*x/top}%;background:${n===v.binding?'#b64b14':'#7f9dae'}"></div></div><div class="num"><b>${fmt(x,0)}</b><small>racks</small></div></div>`).join('')}</div>
 <div class="${v.count?'call':'warnbox'}">${v.count?`<b>${v.binding} is the smallest, so ${fmt(v.count,0)} racks fit.</b> Raising the other two would add nothing.`:`<b>Result: no racks. The reason is “${v.binding.toLowerCase()}”.</b> ${v.start>2030?'The estimated online date falls after 2030.':blockedText(s,r,v)} A rack has to pass this check before the three limits above matter.`}</div>`))
 +box(`<h2>Short on time? Pick a path</h2><div class="cards">${PATHS.map(([t,q,steps])=>`<div class="path"><h3>${t}</h3><p>${q}</p><ol>${steps.map(([p,x])=>`<li>${go(p,pages[p],'')} ${x}</li>`).join('')}</ol></div>`).join('')}</div>`)
 +box(`<h2>If this changes, what moves?</h2><p>Use this to predict a result before you test it.</p>${table(['Change','What happens','Try it on'],EFFECTS.map(e=>tr([`<b>${e.change}</b>`,e.effect,go(e.page,pages[e.page]+' →','')])))}`)
 +box(`<h2>How to read a result</h2><div class="cards">
 <div><h3>Published</h3><p>Comes from a vendor or agency source you can open. Vendor figures are often best-case maximums.</p></div>
 <div><h3>Reported or derived</h3><p>A partner, analyst or press figure, or our own arithmetic from published ratios. Each one shows its source and our confidence.</p></div>
 <div><h3>Modeled</h3><p>Calculated from published figures and your inputs. Good for ruling options out, not for proving they work.</p></div>
 <div><h3>Entered by you</h3><p>Costs, measured speed and site limits. Results are only as good as these numbers.</p></div>
 <div><h3>A dash or “unverified”</h3><p>The evidence is missing. The site leaves a gap rather than guess.</p></div></div>
 <p class="note">Nothing you type is sent to a server. Your inputs are kept in the page address, so a shared link includes them. Use Reset inputs at the bottom of any page to start again. This is a research tool, not investment advice.</p>`)
 +box(`<div class="notebook">${vignette("notes")}<h2>Glossary</h2></div><div class="gloss">${GLOSSARY.map(([t,rows])=>`<section><h3>${t}</h3><dl>${rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`).join('')}</div>`);
}
