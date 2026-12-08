{
const NS='http://www.w3.org/2000/svg';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clip=(s,n)=>{s=String(s||'').replace(/[#*_`>|]+/g,'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1).trimEnd()+'…':s};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const words=t=>(String(t||'').match(/\S+/g)||[]).length;
const lines=t=>String(t||'').split('\n').length;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SKILLS=window.LAB_SKILLS||[];const SKM=Object.fromEntries(SKILLS.map(s=>[s.id,s]));
const DEMO=window.LAB_DEMO||null;

/* ---------- the studio ---------- */
const DEPTS={strat:{name:'Strategy & Capital'},prod:{name:'Product & Design'},dev:{name:'Engineering'},mkt:{name:'Marketing'},sales:{name:'Sales'},growth:{name:'Growth'}};
const SK=['#f1c7a5','#d9a27b','#a86b48','#6e4430','#ffd9bd','#c08a62'];
const ROSTER=[
 {id:'vera',name:'Vera',role:'Venture analyst',dept:'strat',sk:['jobs-to-be-done','mom-test','continuous-discovery'],look:[4,'#6b3a1f','long',1]},
 {id:'noor',name:'Noor',role:'Strategist',dept:'strat',sk:['blue-ocean-strategy','good-strategy-bad-strategy','obviously-awesome','crossing-the-chasm'],look:[3,'#0f0f0f','bun',0]},
 {id:'cyrus',name:'Cyrus',role:'CFO & fundraising',dept:'strat',sk:['lean-analytics','monetizing-innovation','good-strategy-bad-strategy'],look:[1,'#2a2a2a','short',1]},
 {id:'pia',name:'Pia',role:'Product lead',dept:'prod',sk:['inspired-product','lean-ux','37signals-way','design-sprint'],look:[0,'#d8a55a','bun',0]},
 {id:'remy',name:'Remy',role:'Product designer',dept:'prod',sk:['refactoring-ui','top-design','web-typography','design-everyday-things'],look:[5,'#1a1a1a','curly',0]},
 {id:'juno',name:'Juno',role:'User researcher',dept:'prod',sk:['mom-test','continuous-discovery','ux-heuristics'],look:[2,'#b5452b','long',0]},
 {id:'ada',name:'Ada',role:'Tech lead',dept:'dev',sk:['system-design','clean-architecture','release-it'],look:[1,'#5a2e1a','long',1]},
 {id:'finn',name:'Finn',role:'Full-stack builder',dept:'dev',sk:['refactoring-ui','cro-methodology','37signals-way'],look:[0,'#e0b96a','curly',0]},
 {id:'rhea',name:'Rhea',role:'QA & design review',dept:'dev',sk:['ux-heuristics','steve-jobs-design-review','release-it'],look:[3,'#1a1a1a','buzz',0]},
 {id:'maya',name:'Maya',role:'Brand strategist',dept:'mkt',sk:['storybrand-messaging','made-to-stick','obviously-awesome'],look:[0,'#2b1d16','long',0]},
 {id:'leo',name:'Leo',role:'Content & community',dept:'mkt',sk:['contagious','made-to-stick','hooked-ux'],look:[2,'#151515','curly',0]},
 {id:'iris',name:'Iris',role:'Performance marketer',dept:'mkt',sk:['one-page-marketing','cro-methodology','scorecard-marketing','influence-psychology'],look:[4,'#b5452b','bun',0]},
 {id:'omar',name:'Omar',role:'Offer & pricing lead',dept:'sales',sk:['hundred-million-offers','monetizing-innovation'],look:[1,'#1c1c1c','short',1]},
 {id:'nadia',name:'Nadia',role:'Outbound lead',dept:'sales',sk:['predictable-revenue','influence-psychology'],look:[3,'#0f0f0f','long',0]},
 {id:'theo',name:'Theo',role:'Closer',dept:'sales',sk:['negotiation','influence-psychology','crossing-the-chasm'],look:[0,'#c9a25a','short',0]},
 {id:'sami',name:'Sami',role:'Growth lead',dept:'growth',sk:['cold-start-problem','contagious','lean-startup'],look:[5,'#2a1a10','buzz',0]},
 {id:'zoe',name:'Zoe',role:'Analytics lead',dept:'growth',sk:['lean-analytics','lean-startup'],look:[4,'#3b2a20','bun',1]},
 {id:'kai',name:'Kai',role:'Retention lead',dept:'growth',sk:['improve-retention','hooked-ux','drive-motivation'],look:[2,'#121212','short',0]}];
const DIRA={id:'atlas',name:'Atlas',role:'Managing partner',dept:null,sk:['good-strategy-bad-strategy','lean-startup','traction-eos','high-output-management','team-topologies'],look:[1,'#3a3a3a','short',0]};
const AG=[DIRA,...ROSTER];
const AGM=Object.fromEntries(AG.map(a=>[a.id,a]));
const col=a=>a&&a.dept?`var(--${a.dept})`:'var(--suit)';
const skName=id=>SKM[id]?SKM[id].name:id;

function face(a){
  const [sk,hc,hs,gl]=a.look,s=SK[sk];
  const back=hs==='long'?`<path d="M19 27C18 11 46 11 45 27L46 45H39L40 27C36 21 28 21 24 27L25 45H18Z" fill="${hc}"/>`:'';
  const front={short:`<path d="M20.5 26C20 12 44 12 43.5 26C40 19.5 25 19.5 20.5 26Z" fill="${hc}"/>`,long:`<path d="M21 25C21 13 43 13 43 25C38 18 26 18 21 25Z" fill="${hc}"/>`,
    bun:`<circle cx="32" cy="11" r="6" fill="${hc}"/><path d="M21 25C21 13 43 13 43 25C38 18.5 26 18.5 21 25Z" fill="${hc}"/>`,
    curly:[[22,21],[26,15.5],[32,13.5],[38,15.5],[42,21]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.6" fill="${hc}"/>`).join(''),
    buzz:`<path d="M21 24C22 14 42 14 43 24C38 19.5 26 19.5 21 24Z" fill="${hc}" opacity=".8"/>`}[hs];
  const g=gl?`<g fill="none" stroke="#121417" stroke-width="1.6"><circle cx="27.5" cy="27" r="3.6"/><circle cx="36.5" cy="27" r="3.6"/><path d="M31.1 27h1.8"/></g>`:'';
  return {back,head:`<rect x="28" y="34" width="8" height="9" rx="3" fill="${s}"/><ellipse cx="32" cy="27" rx="11" ry="12.5" fill="${s}"/><ellipse cx="21.5" cy="28" rx="2" ry="3" fill="${s}"/><ellipse cx="42.5" cy="28" rx="2" ry="3" fill="${s}"/>${front}<circle cx="27.5" cy="27.5" r="1.4" fill="#121417"/><circle cx="36.5" cy="27.5" r="1.4" fill="#121417"/><path d="M28.5 32.5Q32 35.5 35.5 32.5" fill="none" stroke="#121417" stroke-width="1.5" stroke-linecap="round"/>${g}`};
}
const AVC={};
function avatar(a){if(AVC[a.id])return AVC[a.id];const f=face(a),c=col(a);return AVC[a.id]=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="color-mix(in srgb,${c} 24%,var(--card))"/>${f.back}<path d="M9 66C11 47 21 42 32 42S53 47 55 66Z" fill="${c}"/><path d="M26 42L32 50L38 42Z" fill="#fff" opacity=".85"/>${f.head}</svg>`}
function sprite(a){
  const f=face(a),c=col(a),s=SK[a.look[0]];
  return `<g class="ring"><ellipse rx="20" ry="10" class="selr"/></g><ellipse class="shd" rx="11" ry="5"/>
  <g class="legs"><rect class="l1" x="-5.6" y="-17" width="4.8" height="17" rx="2.2" fill="#2b2f3a"/><rect class="l2" x="0.8" y="-17" width="4.8" height="17" rx="2.2" fill="#2b2f3a"/></g>
  <g class="up"><rect x="-13.6" y="-33" width="4.6" height="16" rx="2.3" fill="${c}"/><rect x="9" y="-33" width="4.6" height="16" rx="2.3" fill="${c}"/>
  <path d="M-10 -14L-10.5 -28Q-10.5 -35.5 -3.5 -35.5H3.5Q10.5 -35.5 10.5 -28L10 -14Z" fill="${c}"/><path d="M-10 -14L-10.2 -19H10.2L10 -14Z" fill="#000" opacity=".14"/>
  <path d="M-3.4 -35.5L0 -30.5L3.4 -35.5Z" fill="#fff" opacity=".9"/>${a.dept?'':'<path d="M-1.3 -31L0 -21L1.3 -31Z" fill="var(--mkt)"/>'}
  <circle cx="-11.3" cy="-16.5" r="2.5" fill="${s}"/><circle cx="11.3" cy="-16.5" r="2.5" fill="${s}"/>
  <g transform="translate(0 -44.5) scale(.72) translate(-32 -27)">${f.back}${f.head}</g>
  <g class="doc"><rect x="-7" y="-29" width="14" height="17" rx="1.5" fill="#fff" stroke="#14161a" stroke-width="1"/><path d="M-4 -25H4M-4 -21.5H4M-4 -18H1.5" stroke="${c}" stroke-width="1.6"/></g></g>`;
}

/* ---------- the playbook: zero to hero in seven gated stages ---------- */
const MODELS=['B2B SaaS','Consumer app','Marketplace','E-commerce brand','Service or agency','Creator or media','Physical product','Other'];
const HTMLRULES=`TECHNICAL RULES
- One complete HTML document that starts with <!DOCTYPE html>. All CSS in one <style> in the head; all JavaScript in one <script> at the end of the body.
- No external files, fonts, images, libraries or network requests: use system font stacks, inline SVG and CSS.
- No localStorage, sessionStorage, cookies, alert, confirm or prompt. Keep state in memory.
- Every form calls event.preventDefault() and shows an in-page confirmation. Signups and checkout are demos: say so in small print and never ask for real card numbers.
- Responsive from 360px to 1440px; accessible: labels, visible focus, AA contrast. Follow the design direction's palette and type exactly.
- Polished like a funded startup's product, not a wireframe. Keep it under 700 lines.
- Output only the HTML document: no Markdown fences, no commentary before or after.`;
const STAGES=[
 {id:'thesis',name:'Thesis',q:'Is this worth building?',gate:'IC screen',only:'venture',tasks:[
  {k:'problem',a:'vera',w:1,t:'Problem & job to be done',sk:['jobs-to-be-done','mom-test'],len:340,spec:'Write the problem thesis. Sections: Job statement (When…, I want to…, so I can…); The struggling moment (when it hurts, how often, what it costs); Who feels it most (the sharpest segment, with a concrete example customer); Current workarounds and what each costs; Forces of progress (push, pull, anxiety, habit); Riskiest assumptions: 5, ranked, each with the cheapest real-world test and the result that would prove it wrong.'},
  {k:'market',a:'noor',w:1,t:'Market map & strategy kernel',sk:['blue-ocean-strategy','good-strategy-bad-strategy'],len:360,spec:'Map the market and the strategy. Sections: Category and competitive alternatives (direct, indirect, do-nothing; name real companies only if you are confident they exist, otherwise describe the type); Market size, top-down and bottom-up with the arithmetic shown, labelled as estimates; Why now (2-3 shifts); Blue Ocean ERRC grid (Eliminate, Reduce, Raise, Create) as a small table; Strategy kernel (Rumelt): diagnosis, guiding policy, 3 coherent actions.'},
  {k:'goalmath',a:'cyrus',w:2,from:['problem','market'],t:'Goal math & unit economics',sk:['lean-analytics','monetizing-innovation'],len:340,spec:'Reverse-engineer the founder\'s goal. Sections: Goal math as a small table (target, price hypothesis, customers needed, new customers per month, months); Unit economics sketch (price, gross margin, CAC by likely channel, payback months, LTV, LTV:CAC); Capital plan (bootstrap or raise, how much, which milestones it buys); Kill numbers: the 3 figures that would kill this thesis if true. Every figure is an estimate; show the assumptions.'}]},
 {id:'discover',name:'Discover',q:'Who exactly has this problem, and what do they do today?',gate:'Customer review',tasks:[
  {k:'interviews',a:'juno',w:1,t:'Customer discovery kit',sk:['mom-test','continuous-discovery'],len:360,spec:'Build the customer discovery kit. Sections: Recruiting plan to book 10 conversations in 7 days (where to find these people, the outreach message written out, any incentive); Interview script following the Mom Test (8-10 questions about past behaviour and current spending; no pitching, no hypotheticals); What to listen for (signals of a real problem versus polite interest); Commitment asks to end each conversation (time, reputation or money); A snapshot template to log each interview.'},
  {k:'icp',a:'vera',w:1,t:'Beachhead & ideal customer',sk:['jobs-to-be-done','crossing-the-chasm'],len:360,spec:'Define who we sell to first. Sections: 3 candidate beachhead segments scored 1-5 on pain, ability to pay, reachability and word-of-mouth density, as a small table; The chosen beachhead and why (Crossing the Chasm logic); Ideal customer profile (demographics or firmographics, trigger events, budget owner, current tools and spend); Two personas (name, role, job to be done, pains, where they hang out: named communities, sites, events, newsletters).'},
  {k:'position',a:'noor',w:2,from:['icp','problem','market'],t:'Positioning',sk:['obviously-awesome','crossing-the-chasm'],len:340,spec:'Position the product with April Dunford\'s five steps: competitive alternatives; unique attributes (true and unique); value themes (the "so what?" of each attribute); best-fit customer characteristics; market category (head-to-head, subcategory or new) with the reasoning. Finish with a positioning statement and a 30-second elevator pitch for the beachhead.'}]},
 {id:'define',name:'Define',q:'What exactly do we sell, at what price, and what is the MVP?',gate:'Offer review',tasks:[
  {k:'offer',a:'omar',w:1,from:['position','icp'],t:'Grand Slam Offer & pricing',sk:['hundred-million-offers','monetizing-innovation'],len:380,spec:'Design the offer and the pricing. Sections: Value equation for this customer (dream outcome, perceived likelihood, time delay, effort and sacrifice); Core offer; 3-5 named bonuses, each killing a named objection, with a stated value; A guarantee we can honour; Honest scarcity or urgency; Offer name; Pricing: willingness-to-pay questions to validate, three packages (good, better, best) as a small table with price points (estimates) and contents; pricing model and why.'},
  {k:'brand',a:'maya',w:1,from:['position','icp'],t:'Brand story & messaging',sk:['storybrand-messaging','made-to-stick'],len:360,spec:'Write the brand story and messaging. Sections: StoryBrand BrandScript (the customer and what they want; external, internal and philosophical problem; us as guide with empathy and authority; the 3-step plan; direct and transitional calls to action; failure stakes; the success picture); The one-liner; 3 homepage headline options with subheads; SUCCESs check of the main line; Name check (keep the working name or propose 3 better ones); Voice: 4 do and don\'t rules.'},
  {k:'prd',a:'pia',w:2,from:['offer','brand','interviews'],t:'MVP product spec',sk:['inspired-product','37signals-way','lean-ux'],len:380,spec:'Write the MVP spec. Sections: Outcome (the customer and business result the MVP must move); The core job flow in 5-7 steps; Scope: must-have now versus later, within a 2-6 week appetite (Shape Up); The four big risks (value, usability, feasibility, viability) and how we de-risk each; Success metrics with targets; The first shippable web version: the exact screens and interactions it must contain.'},
  {k:'design',a:'remy',w:2,from:['brand','position'],t:'Design direction',sk:['refactoring-ui','top-design','web-typography'],len:320,spec:'Set a design direction a developer can build from directly. Sections: 3 design principles for this product; Type: a system-font pairing and a 4-size scale in px; Colour: 5-6 colours with hex values and roles (one dominant, one support, one accent); Spacing scale, radius and shadow; The 3 key MVP screens described section by section; The signature visual idea that makes it memorable.'}]},
 {id:'validate',name:'Validate',q:'Will real people commit before we build big?',gate:'Evidence review',only:'venture',tasks:[
  {k:'smoke',a:'iris',w:1,from:['offer','brand','icp'],t:'Smoke test & landing experiment',sk:['cro-methodology','one-page-marketing','scorecard-marketing'],len:360,spec:'Plan a smoke test the founder can run this week. Sections: Hypothesis and the conversion event; Landing page outline (sections, the headline from our messaging, the call to action); 3 ad angles, each with a hook line and primary text; Targeting on one or two channels that fit this audience; Budget, duration and sample size needed (estimates); Success thresholds and the decision rule (proceed, iterate, stop); A lead magnet or scorecard quiz to capture emails.'},
  {k:'outbound',a:'nadia',w:1,from:['icp','offer'],t:'Outreach & pre-sale sprint',sk:['predictable-revenue','influence-psychology'],len:360,spec:'Design a 10-day outreach and pre-sale sprint. Sections: List recipe for 50 ideal prospects (exact filters, sources, search strings); A 4-touch sequence across email, DM and phone with the copy written out (short, specific, no hype); The pre-sale ask (deposit, paid pilot or letter of intent) and how to make yes easy; Daily activity targets; The reply and conversion rates below which we change course.'},
  {k:'experiments',a:'zoe',w:2,from:['smoke','outbound','problem'],t:'Experiment board & the one metric',sk:['lean-analytics','lean-startup'],len:340,spec:'Set the validation scoreboard. Sections: The Lean Analytics stage we are in and the One Metric That Matters with its line in the sand (number and date); Experiment board as a table: hypothesis, test, metric, threshold, deadline, owner; What the founder\'s evidence ledger proves and does not prove (quote it exactly, or say plainly that nothing is logged yet); The pivot-or-persevere rule for the next gate.'}]},
 {id:'build',name:'Build',q:'Ship a real, working first version.',gate:'Ship review',tasks:[
  {k:'arch',a:'ada',w:1,from:['prd'],t:'Technical plan to production',sk:['system-design','clean-architecture','release-it'],len:360,spec:'Write the technical plan from MVP to production. Sections: Recommended stack with reasons (favour boring, proven tools); Components and data flow; Data model: main entities with key fields; Integrations and build-versus-buy decisions; Security, privacy and compliance basics for this market; Three milestones from today\'s single-page MVP to v1, each with scope and an effort estimate; Production-readiness checklist (timeouts, monitoring, backups).'},
  {k:'mvp',a:'finn',w:1,kind:'html',from:['prd','design','brand','offer','position'],t:'Product v1: working MVP',sk:['refactoring-ui','cro-methodology','37signals-way'],spec:'Build the venture\'s first product as ONE complete, self-contained web page that works right now in a browser. It must contain: (1) a marketing section: headline and subhead from the messaging, three benefit blocks, the offer and pricing packages, a 4-question FAQ and a signup or waitlist form; (2) the working product: the core job flow from the MVP spec, fully interactive (a booking flow, calculator, configurator, dashboard, planner or generator, whichever fits this venture), with realistic sample data clearly labelled as sample data.'},
  {k:'qa',a:'rhea',w:2,from:['mvp','prd'],t:'QA & design review',sk:['ux-heuristics','steve-jobs-design-review'],len:360,spec:'Review the shipped MVP (its full HTML is included above) as a demanding QA lead and design reviewer. Sections: Scores out of 10 for usability (Krug and Nielsen heuristics), visual design, copy clarity and the "insanely simple" test, each with one line why; Broken or missing flows versus the spec; Bugs and accessibility issues (contrast, labels, keyboard, mobile at 360px); Fix list: the 8 most valuable changes, numbered, each specific enough to implement directly.'},
  {k:'polish',a:'finn',w:3,kind:'html',from:['mvp','qa'],t:'Product v2: QA fixes shipped',sk:['refactoring-ui','cro-methodology'],spec:'Ship v2: take product v1 (full HTML above) and implement every item on Rhea\'s fix list that you can. Keep everything that already works. Output the complete improved document.'}]},
 {id:'launch',name:'Launch',q:'Put it in front of the right people and win the first customers.',gate:'Launch review',tasks:[
  {k:'ads',a:'iris',w:1,from:['position','offer','brand','icp'],t:'Ad campaign kit',sk:['one-page-marketing','influence-psychology','made-to-stick'],len:400,spec:'Build the launch ad kit. Sections: Channel choice (two channels that fit this audience and budget) and audiences for each; 6 hooks (the first 3 seconds or headline); 3 short video ad scripts in UGC style with timings (hook, problem, demo, proof, call to action), written out; 3 static ad copies (headline, primary text, CTA); Budget split for the first 30 days (estimate) and the creative testing plan with kill and scale rules.'},
  {k:'content',a:'leo',w:1,from:['brand','position'],t:'Launch content engine',sk:['contagious','made-to-stick'],len:380,spec:'Build the launch content engine. Sections: STEPPS check of the launch story (social currency, triggers, emotion, public, practical value, stories) with how we score on each; The launch-day post, written out; A 14-day content calendar as a table (day, channel, angle, hook); 2 community posts for named communities where the beachhead hangs out; One remarkable, shareable asset people would pass on.'},
  {k:'sales',a:'theo',w:1,from:['offer','icp','position'],t:'Sales playbook',sk:['negotiation','influence-psychology'],len:380,spec:'Write the sales playbook. Sections: Discovery call (calibrated how and what questions, in order); Demo flow in 6 steps tied to the offer; The 6 toughest objections with responses using labels and mirrors; Pricing and negotiation rules (anchors, what we never discount, what we trade instead); Closing plan and follow-up cadence. If the model is self-serve, add the self-serve conversion path and when a human steps in.'},
  {k:'launch',a:'sami',w:2,from:['ads','content','sales','icp'],t:'Launch plan to 100 customers',sk:['cold-start-problem','lean-startup'],len:380,spec:'Write the launch plan to the first 100 customers. Sections: The atomic network or first niche to saturate, and why; Launch sequence (2 weeks pre-launch, launch week day by day, 4 weeks post-launch); 10 named channels, communities or partners ranked by expected yield (estimates); Launch-day run of show; Weekly milestones to 100 customers and the metric that says it is working.'},
  {k:'handover',a:'atlas',w:3,only:'client',from:['launch','offer','position','arch'],t:'Client handover report',sk:['good-strategy-bad-strategy','traction-eos'],len:420,spec:'Write the client handover report. Sections: Executive summary in one paragraph; What we delivered (each document and the product build, one line each); The strategy in brief (positioning, offer, pricing); 30/60/90-day plan for the client\'s team; KPIs and targets; Risks and how to manage them; The next three decisions the client must make.'}]},
 {id:'scale',name:'Scale',q:'Turn traction into a machine and reach the goal.',gate:'Board review',only:'venture',tasks:[
  {k:'retention',a:'kai',w:1,from:['prd','offer','experiments'],t:'Retention system',sk:['improve-retention','hooked-ux'],len:360,spec:'Design the retention system. Sections: The activation moment (the action that predicts a customer stays) and the target time to reach it; Onboarding: first session, day 1, 3, 7 and 14 messages written out; The habit loop (trigger, action, variable reward, investment) applied to this product; Churn warning signals and the save play for each; Retention metric and cohort targets (estimates).'},
  {k:'loops',a:'sami',w:1,from:['launch','position'],t:'Growth loops & channels',sk:['cold-start-problem','contagious'],len:340,spec:'Design the growth engine. Sections: 2-3 growth loops, each as steps (input, action, output that feeds the next input) with its key conversion rate (estimate); Referral and word-of-mouth mechanics with the incentive; Network effects, if any, and how to reach the tipping point; Channel scaling order: when to add each channel and the signal that says it is saturated.'},
  {k:'northstar',a:'zoe',w:1,from:['experiments','goalmath'],t:'North Star & weekly scorecard',sk:['lean-analytics'],len:320,spec:'Set the metrics system. Sections: North Star metric and why it reflects customer value; Input metrics tree (3-5 inputs that drive it); Weekly scorecard of 10 numbers as a table (metric, owner, target, red line); Monthly cohort and funnel analyses; Alert thresholds that trigger action.'},
  {k:'model',a:'cyrus',w:2,from:['goalmath','retention','loops','offer'],t:'Financial model & funding plan',sk:['lean-analytics','monetizing-innovation'],len:420,spec:'Build the financial model and the funding plan. Sections: Key assumptions; an 8-quarter model as a table by quarter (customers, ARPU, revenue, gross margin, sales and marketing spend, team cost, net burn, cash at end); Bear, base and bull scenarios and the month each reaches the founder\'s goal; Funding need, round type (bootstrap, angels, pre-seed, seed) and use of funds; Investor targets by type and the pitch narrative in 5 lines; Valuation logic and dilution. All numbers are model estimates.'},
  {k:'memo',a:'atlas',w:3,from:['model','northstar','retention','loops'],t:'Board memo: the path to the goal',sk:['good-strategy-bad-strategy','traction-eos','high-output-management','team-topologies'],len:440,spec:'Write the board memo. Sections: Where the venture stands (what is evidenced versus assumed, quoting the evidence ledger honestly); Strategy kernel in 3 lines; 90-day rocks (EOS), 3-5, each with an owner role; The team to hire, in order, with team topology (stream-aligned, platform, enabling); Operating cadence (weekly meeting, scorecard, quarterly planning); Top 5 risks with mitigations; Return paths (profitability, raise, acquisition) and what each requires; The 5 decisions the founder must make this week.'}]}];
const STM=Object.fromEntries(STAGES.map(s=>[s.id,s]));
const stagesFor=v=>STAGES.filter(s=>!s.only||s.only===(v&&v.mode||'venture'));
const tasksFor=(st,v=V)=>st.tasks.filter(t=>!t.only||t.only===(v&&v.mode||'venture'));
const TDEF=Object.fromEntries(STAGES.flatMap(s=>s.tasks.map(t=>[t.k,{...t,stage:s.id}])));
const TIER={fast:{doc:'quick',gate:'default',code:'default'},balanced:{doc:'default',gate:'default',code:'default'},deep:{doc:'default',gate:'complex',code:'complex'}};
const EVT=['Customer interview','Survey response','Waitlist signup','Pre-sale or deposit','Paying customer','Revenue','Experiment result','Other'];

/* ---------- isometric geometry ---------- */
const TW=28,TH=14,WH=96,N=26,T=13;
const P=(x,y,z=0)=>[(x-y)*TW,(x+y)*TH-z];
const pp=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const poly=(a,c,st)=>`<polygon class="${c}" points="${pp(a)}"${st?` style="${st}"`:''}/>`;
const quad=(x0,y0,x1,y1,z=0)=>[P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)];
const box=(x,y,w,d,h,m,z0=0)=>poly([P(x,y+d,z0),P(x+w,y+d,z0),P(x+w,y+d,z0+h),P(x,y+d,z0+h)],m+'l')+poly([P(x+w,y,z0),P(x+w,y+d,z0),P(x+w,y+d,z0+h),P(x+w,y,z0+h)],m+'r')+poly(quad(x,y,x+w,y+d,z0+h),m+'t');
const wB=(x0,x1,z0,z1)=>[P(x0,0,z0),P(x1,0,z0),P(x1,0,z1),P(x0,0,z1)];
const wA=(y0,y1,z0,z1)=>[P(0,y1,z0),P(0,y0,z0),P(0,y0,z1),P(0,y1,z1)];
const mB=(x,z)=>{const [a,b]=P(x,0,z);return `matrix(.8944 .4472 0 1 ${a.toFixed(1)} ${b.toFixed(1)})`};
const mA=(y,z)=>{const [a,b]=P(0,y,z);return `matrix(.8944 -.4472 0 1 ${a.toFixed(1)} ${b.toFixed(1)})`};
const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
function win(q){const [bl,br,tr,tl]=q,bi=(u,v)=>lerp(lerp(bl,br,u),lerp(tl,tr,u),v);
  return poly(q,'win')+poly([bi(.12,0),bi(.3,0),bi(.62,1),bi(.44,1)],'refl')+`<path class="mul" d="M${lerp(bl,br,.5)}L${lerp(tl,tr,.5)}"/>`+[[.2,.7],[.7,.82],[.82,.45],[.35,.4]].map(([u,v])=>{const p=bi(u,v);return `<circle class="star" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.3"/>`}).join('')}

const ROOMS={strat:[0,0,1,[8.5,8.5]],prod:[9,0,1,[13,8.5]],dev:[18,0,1,[17.5,8.5]],mkt:[0,9,1,[8.5,13]],sales:[18,9,1,[17.5,13]],growth:[0,18,0,[8.5,17.5]]};
for(const d in ROOMS){const [ox,oy,back,hub]=ROOMS[d];ROSTER.filter(a=>a.dept===d).forEach((a,i)=>{
  const dx=ox+1.6+i*2.4,deskY=back?oy+2.7:oy+5.9,sx=dx-.35,sy=deskY-.95;
  a.desk={dx,deskY};
  a.home={x:sx,y:sy,sit:true,room:d,hub,out:back?[[dx+1.2,sy],[dx+1.2,oy+4.2]]:[[sx,oy+3.6]]};
  a.visit=back?{x:dx-.2,y:oy+3.8,room:d,hub}:{x:dx+.75,y:oy+3.9,room:d,hub};
})}
DIRA.home={x:11.2,y:11.2,room:'center'};
const RING=[185,265,145,305,105,345,65,25].map(d=>({x:T+3*Math.cos(d*Math.PI/180),y:T+3*Math.sin(d*Math.PI/180),room:'center'}));
const LH=[13,17.5],SH=[17.5,17.5];
const SPOTS=[
 {x:14.7,y:20.4,room:'lounge',hub:LH,out:[[13.5,20.4]],say:['Coffee time.','Refuelling.','Who finished the oat milk?']},
 {x:15.9,y:20.4,room:'lounge',hub:LH,out:[[13.5,20.4]],say:['One espresso, then back to it.','Quick coffee.']},
 {x:11.4,y:24.7,room:'lounge',hub:LH,out:[[14,24.7]],say:['Thinking on the sofa.','Quick break.']},
 {x:12.8,y:24.7,room:'lounge',hub:LH,out:[[14,24.7]],say:['Stretching my legs.','Back in five.']},
 {x:19.7,y:20,room:'ship',hub:SH,say:['Printing the deck.','Fresh off the printer.']},
 {x:24.1,y:20.6,room:'ship',hub:SH,say:['Checking the build server.','All green.']}];

/* ---------- build the office ---------- */
function buildFloor(){
  let h=poly([P(0,N,0),P(N,N,0),P(N,N,-16),P(0,N,-16)],'sl1')+poly([P(N,0,0),P(N,N,0),P(N,N,-16),P(N,0,-16)],'sl2')+poly(quad(0,0,N,N),'flr');
  let d='';for(let i=1;i<N;i++)d+=`M${P(i,0)}L${P(i,N)}M${P(0,i)}L${P(N,i)}`;
  h+=`<path class="grd" d="${d}"/>`;
  for(const k in ROOMS){const [ox,oy]=ROOMS[k];h+=`<polygon id="cp-${k}" class="carpet" style="--c:var(--${k})" points="${pp(quad(ox+.2,oy+.2,ox+7.8,oy+7.8))}"/>`}
  h+=poly(quad(9.3,18.3,16.7,25.7),'rug');
  {const [tx,ty]=P(T,T);h+=`<ellipse class="rug" cx="${tx}" cy="${ty}" rx="${(3.3*39.6).toFixed(1)}" ry="${(3.3*19.8).toFixed(1)}"/>`}
  {const [px,py]=P(21.9,22.4);h+=`<ellipse class="pad" cx="${px}" cy="${py}" rx="${(2.1*39.6).toFixed(1)}" ry="${(2.1*19.8).toFixed(1)}"/>`}
  h+=poly(wA(0,N,0,WH),'wa')+poly(wB(0,N,0,WH),'wb');
  h+=poly([P(0,0,WH),P(N,0,WH),P(N,-.4,WH),P(-.4,-.4,WH)],'wt')+poly([P(0,0,WH),P(0,N,WH),P(-.4,N,WH),P(-.4,-.4,WH)],'wt');
  h+=poly([P(N,0,-16),P(N,-.4,-16),P(N,-.4,WH),P(N,0,WH)],'wc')+poly([P(0,N,-16),P(-.4,N,-16),P(-.4,N,WH),P(0,N,WH)],'wc');
  [[1.4,3.8,34,84],[19.2,21.4,34,84],[22.8,25,34,84]].forEach(w=>h+=win(wB(...w)));
  [[5,7.6,34,84],[10,12.4,34,84]].forEach(w=>h+=win(wA(...w)));
  h+=poly(wA(1,4.2,30,80),'cork');
  const nc=['var(--strat)','var(--prod)','#ffffff','var(--mkt)'];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)h+=poly(wA(1.3+i*.98,1.3+i*.98+.7,36+j*14,47+j*14),'',`fill:${nc[(i+j)%4]}`);
  h+=poly(wB(9.6,16.4,28,80),'scr')+`<text class="wtxt" transform="${mB(10.1,68)}">Now in stage</text><text class="wnum" id="stName" transform="${mB(10.1,46)}">Ready</text>`+poly(wB(10.1,15.9,34,40),'trk')+`<polygon id="stBar" class="bar" points="${pp(wB(10.1,10.1,34,40))}"/>`;
  h+=poly(wA(19.2,25.2,28,80),'brd')+`<text class="wlbl" transform="${mA(24.9,68)}">IC score by stage</text><polyline id="icLine" class="gline" points=""/>`;
  h+=`<text class="logo" transform="${mA(16.9,66)}">Venture</text><text class="logo" transform="${mA(16.9,42)}">Lab</text>`;
  $('floor').innerHTML=h;
}
buildFloor();

const ENTS=[];let ORDER=[];
function ent(markup,k){const g=document.createElementNS(NS,'g');g.innerHTML=markup;$('ents').appendChild(g);ENTS.push({el:g,k});return g}
let under='';
for(const a of ROSTER){const {dx,deskY}=a.desk,s=a.home;
  const g=ent(box(dx-.8,deskY-.4,1.6,.8,17,'wd')+box(s.x-.32,deskY-.34,.62,.24,1.5,'kb',17)+box(dx-.6,deskY+.08,.12,.12,2,'mn',17)+box(dx-.9,deskY+.1,.72,.08,15,'mn',19)+box(dx+.42,deskY-.12,.16,.16,6,'mg',17),dx+deskY);
  g.setAttribute('class','desk');g.id='dk-'+a.id;g.style.setProperty('--c',col(a));
  ent(box(s.x-.06,s.y-.06,.12,.12,9,'st')+box(s.x-.3,s.y-.28,.6,.56,4,'st',9)+box(s.x-.3,s.y-.44,.6,.12,18,'st',12),s.x+s.y-.3);
  const [gx,gy]=P(s.x+.2,deskY-.3);under+=`<ellipse id="gw-${a.id}" class="glow" style="--c:${col(a)}" cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" rx="60" ry="30"/>`;
}
{const [gx,gy]=P(T-1,T-1);under+=`<ellipse id="gw-atlas" class="glow" style="--c:var(--suit)" cx="${gx}" cy="${gy}" rx="80" ry="40"/>`}
$('under').innerHTML=under;
{const [tx,ty]=P(T,T),rx=1.45*39.6,ry=1.45*19.8,th=17;
 ent(`<path class="tbs" d="M${(tx-rx).toFixed(1)} ${ty-th}V${ty}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${(tx+rx).toFixed(1)} ${ty}V${ty-th}Z"/><ellipse class="tbt" cx="${tx}" cy="${ty-th}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"/>`+box(12.3,12.2,.62,.42,1.5,'mn',th)+box(13.3,12.8,.5,.36,3,'pa',th)+box(12.6,13.5,.4,.3,2,'pa',th),T*2)}
const PLANT=box(-.25,-.25,.5,.5,13,'pt')+'<ellipse class="leaf1" cx="0" cy="-26" rx="13" ry="11"/><ellipse class="leaf2" cx="-7" cy="-33" rx="9" ry="8"/><ellipse class="leaf1" cx="7" cy="-37" rx="8" ry="8"/><ellipse class="leaf2" cx="1" cy="-45" rx="7" ry="6"/>';
for(const [x,y] of [[8.5,.6],[17.5,.6],[.6,8.5],[.6,17.5],[25.4,25.4],[9.6,25.4],[25.4,8.4],[8.4,25.4]]){const [sx,sy]=P(x,y);ent(`<g transform="translate(${sx} ${sy})">${PLANT}</g>`,x+y)}
ent(box(14.2,18.9,2.7,.8,30,'ct')+box(14.5,19,.7,.5,17,'mn',30)+box(15.9,19.2,.16,.16,6,'mg',30)+box(16.3,19.15,.16,.16,6,'mg',30),35.6);
{const g=ent(box(10.4,23,3,.95,10,'dp')+box(10.4,23,3,.28,24,'dp')+box(10.4,23,.28,.95,16,'dp')+box(13.12,23,.28,.95,16,'dp'),36.9);g.style.setProperty('--c','var(--prod)')}
ent(box(19.2,18.7,.9,.7,18,'pr')+box(19.35,18.85,.6,.4,2,'pa',18),38.5);
{let l='';for(let r=0;r<6;r++)for(let c=0;c<3;c++){const p=P(25.2+c*.22,20.9,14+r*7.5);l+=`<circle class="led" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.8" style="animation-delay:${((r*3+c)*.37%1.6).toFixed(2)}s"/>`}
 ent(box(25,19,.8,1.9,60,'rk')+l,45.8)}
{const g=ent(box(21.4,21.9,1,1,13,'ct')+`<g class="cube" id="cube">${box(21.6,22.1,.6,.6,13,'cb',13)}</g>`,45);}

/* ---------- state ---------- */
const S={tasks:[],tstage:null,running:false,speed:1,atlas:'idle',feed:[],view:null,tab:'board',intake:false,list:[],reading:null,prodSel:null,dev:'desk',kq:'',kd:'all',runStart:0,bar:null,form:{mode:'venture',pilot:'auto',brain:'balanced'},store:false,delAsk:false};
let V=null,sample=null,downloads=null,runTok=0,ctrl=null,sel='atlas',hov=null,follow=false,clock=0;
const taskOf=id=>{const ts=S.tasks.filter(t=>t.a===id);return ts.find(t=>t.status==='working'||t.status==='review')||ts.find(t=>t.status==='queued')||ts.find(t=>t.status==='error')||ts[ts.length-1]};
function stateOf(a){if(a.talking)return 'talking';if(a.revising)return 'working';if(!a.dept){const t=taskOf('atlas');if(t&&(t.status==='working'||t.status==='review'))return t.status;return S.atlas}const t=taskOf(a.id);return t?t.status:'idle'}
const LABEL={idle:'Available',queued:'Assigned, waiting',working:'Working',review:'Bringing work to Atlas',done:'Delivered',error:'Blocked',stopped:'Paused',thinking:'Planning',briefing:'Running the huddle',coordinating:'Coordinating the team',judging:'Chairing the investment committee',writing:'Writing',talking:'Talking to you'};

const ov=$('ov');
for(const a of AG){
  Object.assign(a,{x:a.home.x,y:a.home.y,route:[],at:a.home,sitting:!!a.home.sit,ph:0,carry:false,busy:false,handing:false,wander:false,talking:false,revising:false,chat:[],sayUntil:0,lastG:0,_st:''});
  const g=document.createElementNS(NS,'g');g.setAttribute('class','per');g.style.setProperty('--c',col(a));g.innerHTML=sprite(a);$('ents').appendChild(g);
  a.g=g;a.legs=g.querySelector('.legs');a.l1=g.querySelector('.l1');a.l2=g.querySelector('.l2');a.up=g.querySelector('.up');
  ENTS.push({el:g,a});
  a.tag=document.createElement('div');a.tag.className='tag';a.tag.style.setProperty('--c',col(a));a.tag.innerHTML=`<span>${esc(a.name)}</span><span class="ic"><i></i><i></i><i></i></span>`;ov.appendChild(a.tag);
  a.bub=document.createElement('div');a.bub.className='bub';ov.appendChild(a.bub);
}
const RLAB=[...Object.keys(ROOMS).map(d=>{const [ox,oy]=ROOMS[d];return [DEPTS[d].name,`var(--${d})`,P(ox+.7,oy+7.5)]}),['Investment committee','var(--suit)',P(T+2.6,T+2.6)],['Lounge','var(--prod)',P(9.8,25.6)],['Ship bay','var(--growth)',P(18.8,25.6)]].map(([txt,c,p])=>{const e=document.createElement('div');e.className='rl';e.style.setProperty('--c',c);e.textContent=txt;ov.appendChild(e);return {p,e}});

/* ---------- camera ---------- */
const stage=$('stage'),svg=$('svg');
const cam={cx:0,cy:320,s:1,goal:null};let W=800,H=500,fitS=1,camInit=false,camDirty=true;
const fitScale=()=>Math.min(W/1560,H/890);
function fit(){fitS=fitScale();cam.s=W<620?Math.max(fitS,W/900):fitS;cam.cx=0;cam.cy=W<620?300:322;cam.goal=null;camDirty=true}
function applyCam(){cam.s=Math.min(2.6,Math.max(fitS*.8,cam.s));cam.cx=Math.min(780,Math.max(-780,cam.cx));cam.cy=Math.min(760,Math.max(-120,cam.cy));svg.setAttribute('viewBox',`${(cam.cx-W/2/cam.s).toFixed(1)} ${(cam.cy-H/2/cam.s).toFixed(1)} ${(W/cam.s).toFixed(1)} ${(H/cam.s).toFixed(1)}`)}
const toScreen=(x,y)=>[(x-cam.cx)*cam.s+W/2,(y-cam.cy)*cam.s+H/2];
function zoomAt(px,py,ns){const wx=(px-W/2)/cam.s+cam.cx,wy=(py-H/2)/cam.s+cam.cy;cam.s=Math.min(2.6,Math.max(fitS*.8,ns));cam.cx=wx-(px-W/2)/cam.s;cam.cy=wy-(py-H/2)/cam.s;cam.goal=null;camDirty=true}
const stageRO=new ResizeObserver(()=>{W=stage.clientWidth;H=stage.clientHeight;if(!camInit){fit();camInit=true}else fitS=fitScale();camDirty=true});stageRO.observe(stage);
function glideTo(a){const [sx,sy]=P(a.x,a.y);cam.goal=[sx,sy-30]}
function hit(px,py){let best=null,bd=1e9;for(const a of AG){const [sx,sy]=P(a.x,a.y),[x,y]=toScreen(sx,sy-28),d=Math.hypot(x-px,y-py);if(d<bd){bd=d;best=a}}return bd<Math.max(22,32*cam.s)?best:null}
const ptrs=new Map();let drag=null,pinch=null,moved=false;
const rel=e=>{const r=svg.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,rel(e));if(ptrs.size===2){const [p,q]=[...ptrs.values()];pinch={d:Math.hypot(p[0]-q[0],p[1]-q[1]),s:cam.s};moved=true}else{moved=false;drag={p:rel(e),cx:cam.cx,cy:cam.cy}}});
svg.addEventListener('pointermove',e=>{const p=rel(e);
  if(!ptrs.has(e.pointerId)){const h=hit(...p);hov=h?h.id:null;svg.classList.toggle('pt',!!h);return}
  ptrs.set(e.pointerId,p);
  if(pinch&&ptrs.size===2){const [a,b]=[...ptrs.values()];zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,pinch.s*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d);return}
  if(drag){const dx=p[0]-drag.p[0],dy=p[1]-drag.p[1];if(!moved&&Math.hypot(dx,dy)>5){moved=true;svg.classList.add('drag');setFollow(false)}if(moved){cam.cx=drag.cx-dx/cam.s;cam.cy=drag.cy-dy/cam.s;cam.goal=null;camDirty=true}}});
const endPtr=e=>{const p=rel(e);ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size){if(!moved&&e.type==='pointerup'){const h=hit(...p);if(h)select(h.id,false)}drag=null;svg.classList.remove('drag')}};
svg.addEventListener('pointerup',endPtr);svg.addEventListener('pointercancel',endPtr);
svg.addEventListener('pointerleave',()=>{hov=null});
svg.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const p=rel(e);zoomAt(p[0],p[1],cam.s*Math.exp(-e.deltaY*.002))},{passive:false});
$('zIn').onclick=()=>zoomAt(W/2,H/2,cam.s*1.25);
$('zOut').onclick=()=>zoomAt(W/2,H/2,cam.s/1.25);
$('zFit').onclick=()=>{setFollow(false);fit()};
function setFollow(on){follow=on;$('follow').setAttribute('aria-pressed',on);if(!on)cam.goal=null}
$('follow').onclick=()=>{setFollow(!follow);if(follow&&cam.s<.8)zoomAt(W/2,H/2,1.1)};

/* ---------- movement ---------- */
function detour(p,q){const vx=q[0]-p[0],vy=q[1]-p[1],L=vx*vx+vy*vy;if(L<.01)return null;let t=((T-p[0])*vx+(T-p[1])*vy)/L;t=Math.max(0,Math.min(1,t));let nx=p[0]+vx*t-T,ny=p[1]+vy*t-T,n=Math.hypot(nx,ny);if(n>=2.1)return null;if(n<.05){nx=-vy;ny=vx;n=Math.hypot(nx,ny)}return [T+nx/n*2.6,T+ny/n*2.6]}
function goTo(a,tg){
  if(a.resolve){const r=a.resolve;a.resolve=null;r(false)}
  if(a.at===tg&&!a.route.length)return Promise.resolve(true);
  const from=a.at,pts=[];
  if(from&&from.out)pts.push(...from.out);
  if(!from||from.room!==tg.room){if(from&&from.hub)pts.push(from.hub);if(tg.hub)pts.push(tg.hub)}
  if(tg.out)pts.push(...[...tg.out].reverse());
  pts.push([tg.x,tg.y]);
  const route=[];let cur=[a.x,a.y];
  for(const p of pts){if(Math.hypot(p[0]-cur[0],p[1]-cur[1])<.05)continue;const d=detour(cur,p);if(d)route.push(d);route.push(p);cur=p}
  a.at=null;a.target=tg;a.sitting=false;
  if(reduce||!route.length){a.x=tg.x;a.y=tg.y;a.route=[];a.at=tg;a.sitting=!!tg.sit;return Promise.resolve(true)}
  a.route=route;return new Promise(r=>{a.resolve=r});
}
function arrive(a){a.at=a.target;a.sitting=!!(a.target&&a.target.sit);const r=a.resolve;a.resolve=null;if(r)r(true)}
const nap=ms=>new Promise(r=>setTimeout(r,reduce?0:ms/S.speed));
function say(a,text,ms=2800){a.bub.textContent=clip(text,110);a.sayUntil=performance.now()+ms}
setInterval(()=>{
  if(reduce||document.hidden)return;
  const free=ROSTER.filter(a=>!a.busy&&!a.handing&&!a.wander&&!a.talking&&!a.revising&&!a.route.length&&a.at===a.home&&stateOf(a)!=='queued');
  if(!free.length||Math.random()<.35)return;
  const sp=pick(SPOTS.filter(s=>!s.taken));if(!sp)return;
  const a=pick(free);sp.taken=true;a.wander=true;
  goTo(a,sp).then(r=>{if(!r){sp.taken=false;a.wander=false;return}if(Math.random()<.5)say(a,pick(sp.say),2200);
    setTimeout(()=>{sp.taken=false;if(a.wander&&a.at===sp)goTo(a,a.home).then(()=>{a.wander=false});else a.wander=false},(3500+Math.random()*4500)/S.speed)});
},2600);
async function callIn(a){a.wander=false;if(a.at!==a.home||a.route.length)await goTo(a,a.home)}

/* ---------- frame loop ---------- */
const GLY={strat:['%','∑','$','?'],prod:['✎','→','◎','□'],dev:['</>','{ }','01','=>'],mkt:['Aa','¶','#','“ ”'],sales:['$','+1','%','✓'],growth:['↑','×2','%','∞'],dir:['§','→','✓']};
function glyph(a){const b=a.desk?P(a.desk.dx-.4,a.desk.deskY-.2,46):P(T-1.6,T-1.6,52),t=document.createElementNS(NS,'text');
  t.setAttribute('x',(b[0]+Math.random()*36-18).toFixed(1));t.setAttribute('y',b[1].toFixed(1));t.setAttribute('class','gly');t.setAttribute('text-anchor','middle');t.setAttribute('fill',a.dept?col(a):'var(--ink)');
  t.textContent=pick(GLY[a.dept||'dir']);$('fx').appendChild(t);setTimeout(()=>t.remove(),1500)}
function pose(a){
  const [sx,sy]=P(a.x,a.y),walking=a.route.length>0,sit=!walking&&a.sitting;
  const tr=`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`;if(tr!==a._tr){a.g.setAttribute('transform',tr);a._tr=tr}
  const ang=walking?Math.sin(a.ph)*26:0,bob=walking?-Math.abs(Math.cos(a.ph))*1.6:0,k=`${sit}${ang.toFixed(0)}${bob.toFixed(1)}`;
  if(k!==a._pk){a._pk=k;a.legs.setAttribute('display',sit?'none':'inline');a.l1.setAttribute('transform',`rotate(${ang.toFixed(1)} -3.2 -17)`);a.l2.setAttribute('transform',`rotate(${(-ang).toFixed(1)} 3.2 -17)`);a.up.setAttribute('transform',`translate(0 ${sit?5:bob.toFixed(1)})`)}
  if(a.carry!==a._carry){a._carry=a.carry;a.g.classList.toggle('carry',a.carry)}
}
function onState(a,st){
  const gw=$('gw-'+a.id);if(gw)gw.classList.toggle('on',st==='working'||st==='writing'||st==='judging');
  const dk=$('dk-'+a.id);if(dk)dk.classList.toggle('on',st==='working');
  tagClass(a);sched('strip','walls');if(a.id===sel)sched('insp');
}
function tagClass(a){a.tag.className=`tag s-${a._st}${a.id===sel?' sel':''}`;a.g.classList.toggle('sel',a.id===sel)}
let last=0;
function frame(t){
  const dt=last?Math.min(.05,(t-last)/1000):0;last=t;
  for(const a of AG){
    if(a.route.length){const [tx,ty]=a.route[0],dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),st=2.6*S.speed*dt;
      if(d<=st){a.x=tx;a.y=ty;a.route.shift();if(!a.route.length)arrive(a)}else{a.x+=dx/d*st;a.y+=dy/d*st}
      a.ph+=dt*12*Math.min(S.speed,2)}
    pose(a);
    const st=stateOf(a);if(st!==a._st){a._st=st;onState(a,st)}
    if(!reduce&&(st==='working'||st==='writing'||st==='judging')&&t-a.lastG>600/S.speed){a.lastG=t;glyph(a)}
  }
  for(const e of ENTS)e.kv=e.a?e.a.x+e.a.y+.05:e.k;
  const sorted=[...ENTS].sort((p,q)=>p.kv-q.kv);
  if(sorted.some((e,i)=>e!==ORDER[i])){ORDER=sorted;const bx=$('ents');for(const e of sorted)bx.appendChild(e.el)}
  if(follow&&AGM[sel])glideTo(AGM[sel]);
  if(cam.goal){cam.cx+=(cam.goal[0]-cam.cx)*.1;cam.cy+=(cam.goal[1]-cam.cy)*.1;camDirty=true;if(!follow&&Math.hypot(cam.goal[0]-cam.cx,cam.goal[1]-cam.cy)<1)cam.goal=null}
  const moveLab=camDirty;
  if(camDirty){applyCam();camDirty=false}
  for(const a of AG){
    const [sx,sy]=P(a.x,a.y),sit=a.sitting&&!a.route.length,[x,y]=toScreen(sx,sy-(sit?54:60));
    const vis=x>-60&&x<W+60&&y>-10&&y<H+70,show=vis&&(cam.s>=.62||a._st!=='idle'||a.id===sel||a.id===hov);
    const tf=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
    if(tf!==a._tf){a._tf=tf;a.tag.style.transform=tf;a.bub.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,calc(-100% - 30px))`}
    a.tag.classList.toggle('hide',!show);a.bub.classList.toggle('on',vis&&t<a.sayUntil);
  }
  if(moveLab)for(const r of RLAB){const [x,y]=toScreen(...r.p);r.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`}
  requestAnimationFrame(frame);
}

/* ---------- rendering helpers ---------- */
const RENDER={},dirty=new Set();let rq=0;
function sched(...ks){ks.forEach(k=>dirty.add(k));if(!rq)rq=requestAnimationFrame(()=>{rq=0;const d=[...dirty];dirty.clear();d.forEach(k=>RENDER[k]&&RENDER[k]())})}
const schedAll=()=>sched('board','insp','strip','stats','pipe','gate','room','prod','score','feed','vcard','walls','tabs','vsel');
function md(t){
  const out=[];let list=null,tbl=null;
  const inl=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*(\S.*?)\*(?=[\s).,;:!?]|$)/g,'$1<em>$2</em>');
  const closeL=()=>{if(list){out.push(`</${list}>`);list=null}};
  const closeT=()=>{if(tbl){out.push('<div class="tw"><table>'+tbl.map((r,i)=>'<tr>'+r.map(c=>i===0?`<th>${inl(c)}</th>`:`<td>${inl(c)}</td>`).join('')+'</tr>').join('')+'</table></div>');tbl=null}};
  for(const raw of String(t||'').split('\n')){const l=raw.trim();let m;
    if(/^\|.*\|$/.test(l)){closeL();if(/^\|[\s:|-]+\|$/.test(l))continue;(tbl=tbl||[]).push(l.slice(1,-1).split('|').map(c=>c.trim()));continue}
    closeT();
    if(m=l.match(/^[-*•]\s+(.*)/)){if(list!=='ul'){closeL();out.push('<ul>');list='ul'}out.push(`<li>${inl(m[1])}</li>`);continue}
    if(m=l.match(/^\d+[.)]\s+(.*)/)){if(list!=='ol'){closeL();out.push('<ol>');list='ol'}out.push(`<li>${inl(m[1])}</li>`);continue}
    closeL();
    if(!l||/^(-{3,}|\*{3,}|```.*)$/.test(l))continue;
    out.push((m=l.match(/^#{1,6}\s+(.*)/))?`<h4>${inl(m[1])}</h4>`:`<p>${inl(l)}</p>`)}
  closeL();closeT();return out.join('');
}
const stageList=()=>stagesFor(V||{mode:S.form.mode});
const viewIdx=()=>{const n=stageList().length;if(S.view!=null)return Math.min(S.view,n-1);return V?Math.min(V.stage,n-1):0};
const docList=()=>V?Object.values(V.docs):[];
const fmtT=ms=>{const s=Math.floor(ms/1000);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const elapsed=()=>V?(V.elapsed||0)+(S.running?Date.now()-S.runStart:0):0;
const decCls=d=>d==='go'?'go':d==='kill'?'kill':'pivot';
const decTxt=d=>({go:'GO',pivot:'PIVOT',kill:'KILL'}[d]||'–');
const scoreCol=s=>s>=70?'var(--ok)':s>=50?'#c98a00':'var(--bad)';
function log(id,text){S.feed.unshift({id,text,t:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'})});if(S.feed.length>300)S.feed.length=300;sched('feed','tabs')}
function setTask(t,st){t.status=st;sched('board','insp','stats','strip','pipe','walls')}
function touch(t){sched('board','stats');if(t&&AGM[t.a]&&t.a===sel)sched('insp');if(t&&t.kind==='html')codeView(t);if(t&&S.reading===t.k)sched('reader')}
function setAtlas(st){S.atlas=st;sched('insp','strip','stats','pipe')}
function select(id,glide){sel=id;AG.forEach(tagClass);sched('insp','strip');if(glide&&!follow)glideTo(AGM[id])}
const flash=(b,txt)=>{if(!b)return;const o=b.dataset.o||b.textContent;b.dataset.o=o;b.textContent=txt;setTimeout(()=>{b.textContent=o},1700)};

RENDER.strip=()=>{$('strip').innerHTML=AG.map(a=>`<button type="button" class="mini s-${stateOf(a)}" data-id="${a.id}" style="--c:${col(a)}" aria-label="${esc(a.name)}, ${esc(LABEL[stateOf(a)]||'')}" aria-current="${a.id===sel}"><span class="av">${avatar(a)}</span><span class="dot"></span></button>`).join('')};
let iKey='';
RENDER.insp=()=>{
  const a=AGM[sel],st=stateOf(a),isDir=!a.dept,t=taskOf(a.id);
  $('insp').style.setProperty('--c',col(a));
  const k=sel+st;if(k!==iKey){iKey=k;$('ihead').innerHTML=`<span class="av">${avatar(a)}</span><div><h3>${esc(a.name)}</h3><p class="note">${esc(a.role)} · ${isDir?'Chairs the investment committee':esc(DEPTS[a.dept].name)}</p><span class="pill">${esc(LABEL[st]||st)}</span></div>`;
    $('iKn').innerHTML=a.sk.map(s=>`<button type="button" data-k="${s}">${esc(skName(s))}</button>`).join('')}
  const cur=V&&stageList()[Math.min(V.stage,stageList().length-1)];
  $('iNow').textContent=t&&t.status!=='done'?`${cur?cur.name+': ':''}${t.t}${t.status==='queued'&&t.from&&t.from.length?' (waits for teammates\' work)':''}`:
    isDir?(S.atlas==='judging'?'Chairing the investment committee for this stage.':V?(V.phase==='gate'?'Waiting for your decision at the gate.':V.phase==='done'?'The venture plan is complete. Ask what comes next.':`Running the ${cur?cur.name:''} stage.`):'Waiting for an idea. Atlas screens it, staffs each stage and chairs every gate.'):
    a.revising?'Revising a document after your notes.':`Not on the current stage. ${a.name} picks up whenever the playbook calls for ${a.role.toLowerCase()} work.`;
  const mine=isDir?[...docList().filter(d=>d.agent==='atlas'),...Object.keys(V?V.gates:{}).map(s=>({key:'gate:'+s,title:`IC memo: ${STM[s].name}`,stage:s}))]:docList().filter(d=>d.agent===a.id);
  $('iWorkH').textContent=isDir?'Memos and decisions':'Work in the data room';
  $('iWork').innerHTML=mine.length?mine.map(d=>`<button type="button" class="dl" data-doc="${esc(d.key)}"><span>${esc(d.title)}</span><small>${esc(STM[d.stage]?STM[d.stage].name:'')}${d.rev?` · rev ${d.rev}`:''}</small></button>`).join(''):`<p class="note">Nothing filed yet.</p>`;
  $('chatH').textContent=`Talk to ${a.name}`;
  $('thread').innerHTML=a.chat.length?a.chat.map(m=>`<div class="msg ${m.who}">${esc(m.text)}</div>`).join(''):`<p class="note">${isDir?'Ask Atlas about the thesis, the gates or what to do next.':`Ask ${esc(a.name)} about their work or their field.`}</p>`;
  $('chatIn').disabled=!sample;$('chatSend').disabled=!sample||a.talking;$('chatIn').placeholder=sample?`Message ${a.name}`:'Chat needs live agents';
  $('chatNote').textContent=sample?'':'Chat, revisions and your own ventures need Claude access on this page. The demo venture plays without it.';
};
const COLS=[['Queued',['queued','todo','stopped','error']],['Working',['working']],['With Atlas',['review']],['Done',['done']]];
RENDER.board=()=>{
  const list=stageList(),i=viewIdx(),st=list[i],g=V&&V.gates[st.id];
  $('bTitle').textContent=`Stage ${i+1} of ${list.length} · ${st.name}`;
  $('bSub').textContent=`${st.q} ${V?(V.demo?`Demo venture: ${V.name}.`:`${V.name}.`):'Launch an idea to staff this stage.'}`;
  $('bGate').innerHTML=g?`${esc(st.gate)}: <span class="dec ${decCls(g.decision)}">${decTxt(g.decision)}</span> ${g.score}/100`:`Gate: ${esc(st.gate)}`;
  const live=V&&S.tstage===st.id&&S.tasks.length;
  const items=live?S.tasks:tasksFor(st).map(d=>({...d,status:V&&V.docs[d.k]?'done':'todo'}));
  $('board').innerHTML=COLS.map(([name,sts],ci)=>{const cards=items.filter(t=>sts.includes(t.status));
    return `<div class="col"><h3>${name}<span>${cards.length}</span></h3>${cards.map(t=>{const a=AGM[t.a],d=V&&V.docs[t.k],enter=live&&t._c!==ci;if(live)t._c=ci;
      const body=t.status==='done'?(d?d.body:t.out):t.out;
      const meta=t.status==='todo'?'Not started':t.status==='error'?'Blocked: '+esc(clip(t.err||'request failed',60)):t.status==='stopped'?'Paused':t.status==='queued'?(t.from&&t.from.length?`Wave ${t.w} · builds on ${t.from.filter(k=>TDEF[k]).map(k=>AGM[TDEF[k].a].name).filter((v,j,arr)=>arr.indexOf(v)===j).slice(0,2).join(' & ')}`:`Wave ${t.w}`):t.status==='working'?(t.kind==='html'?`${lines(t.out)} lines of code so far`:`${words(t.out)} words so far`):t.status==='review'?'Walking it over to Atlas':(t.kind==='html'?`${lines(body)} lines · runs in the Product tab`:`${words(body)} words${d&&d.rev?` · rev ${d.rev}`:''}`);
      return `<button type="button" class="card${enter?' enter':''}" data-id="${a.id}" data-doc="${(d||t.status==='working')?esc(t.k):''}" style="--c:${col(a)}"><span class="av">${avatar(a)}</span><span><b>${esc(a.name)}</b> <i>${esc(a.role)}</i><span class="tk">${esc(t.t)}</span><span class="sk">${t.sk.map(skName).map(esc).join(' · ')}</span><span class="mt">${meta}</span></span></button>`}).join('')||`<p class="empty">${ci===0&&!items.length?'Nothing here.':'Nothing here.'}</p>`}</div>`}).join('');
};
RENDER.stats=()=>{
  const list=stageList(),passed=V?Math.min(V.stage,list.length):0,gs=V?list.map(s=>V.gates[s.id]).filter(Boolean):[];
  $('sStage').textContent=`${passed} / ${list.length}`;
  $('sScore').textContent=gs.length?gs[gs.length-1].score:'–';
  $('sDocs').textContent=docList().filter(d=>d.kind!=='html').length+gs.length;
  $('sShip').textContent=V?V.product.length:0;
  $('sEv').textContent=V?V.evidence.length:0;
  $('sTime').textContent=fmtT(elapsed());
};
RENDER.pipe=()=>{
  const list=stageList(),vi=viewIdx();
  $('pipe').innerHTML=list.map((st,i)=>{const g=V&&V.gates[st.id];let cls='',sub=st.q;
    if(V){if(i<V.stage||V.phase==='done')cls='done';else if(i===V.stage){cls=V.phase==='gate'?(g&&g.decision==='kill'?'kill':'gate'):V.phase==='running'?'active':''}}
    if(g)sub=`IC ${g.score} · ${decTxt(g.decision)}`;if(V&&i===V.stage&&V.phase==='running')sub=S.atlas==='judging'?'IC in session':'In progress';if(V&&i===V.stage&&V.phase==='gate')sub=`Your call · IC ${g?g.score:''}`;
    return `<button type="button" class="stg ${cls}" data-i="${i}" aria-current="${vi===i}"><span class="n">${cls==='done'?'✓':i+1}</span><b>${esc(st.name)}</b><small>${esc(sub)}</small></button>`}).join('');
};
RENDER.gate=()=>{
  const b=$('gatebar');if(!V||!S.bar){b.hidden=true;return}
  const list=stagesFor(V),m=S.bar.m;b.hidden=false;
  if(m==='judging'){const st=STM[S.bar.st];b.innerHTML=`<div class="gh"><span class="score" style="--c:var(--suit)">IC</span><div><b>${esc(st.gate)} in session</b><p class="note">Atlas is weighing the ${esc(st.name)} work${V.evidence.length?' against your evidence':''}.</p></div></div>`;return}
  if(m==='error'){b.innerHTML=`<div class="gh"><span class="score" style="--c:var(--bad)">!</span><div><b>The studio paused</b><p>${esc(S.bar.msg||'Something went wrong.')}</p></div></div><div class="row"><button class="btn sm" data-g="resume" type="button"${sample?'':' disabled'}>Resume</button><button class="btn ghost sm" data-g="close" type="button">Close</button></div>`;return}
  if(m==='done'){const g=V.gates[list[list.length-1].id];b.innerHTML=`<div class="gh"><span class="score" style="--c:${g?scoreCol(g.score):'var(--ok)'}">${g?g.score:'✓'}</span><div><b>${V.mode==='client'?'Client package delivered':'Venture plan complete'}</b><p>${esc(g?g.headline:'All stages passed.')}</p></div></div><div class="row"><button class="btn sm" data-g="room" type="button">Open the data room</button>${V.product.length?'<button class="btn ghost sm" data-g="prod" type="button">Open the product</button>':''}<button class="btn ghost sm" data-g="close" type="button">Close</button></div>`;return}
  const st=STM[S.bar.st],g=V.gates[st.id];if(!g){b.hidden=true;return}
  const i=list.indexOf(st),next=list[i+1],waiting=V.phase==='gate'&&V.stage===i;
  b.innerHTML=`<div class="gh"><span class="score" style="--c:${scoreCol(g.score)}">${g.score}</span><div><b>${esc(st.gate)} · <span class="dec ${decCls(g.decision)}">${decTxt(g.decision)}</span></b><p>${esc(g.headline)}</p></div></div>
  ${g.conditions.length?`<p class="note">${g.decision==='kill'?'Why':'Conditions'}: ${esc(g.conditions.slice(0,2).join(' · '))}</p>`:''}
  ${waiting?`<div class="row"><button class="btn ${g.decision==='kill'?'warn':'go'} sm" data-g="go" type="button"${sample||V.demo?'':' disabled'}>${g.decision==='kill'?'Override and continue':next?`Continue to ${esc(next.name)}`:'Finish'}</button><button class="btn ghost sm" data-g="rerun" type="button"${sample?'':' disabled'}>Rerun with my notes</button><button class="btn ghost sm" data-g="pause" type="button">Pause</button><button class="btn ghost sm" data-g="memo" type="button">Read the memo</button></div>
  <form class="revf" id="gForm" hidden><textarea id="gNote" rows="2" placeholder="What should the team do differently this time?" aria-label="Notes for the rerun"></textarea><div class="row"><button class="btn sm" type="submit">Rerun ${esc(st.name)}</button><button class="btn ghost sm" type="button" data-g="cancel">Cancel</button></div></form>`:
  `<p class="note">${V.pilot==='auto'&&V.phase==='running'?(g.decision==='go'&&next?`Autopilot: moving on to ${esc(next.name)}.`:g.decision==='pivot'?'Autopilot: the team reruns this stage with the IC\'s conditions.':''):''}</p>`}`;
};
RENDER.vcard=()=>{
  const showIntake=!V||V.demo||S.intake;
  $('intake').hidden=!showIntake;$('vcard').hidden=showIntake;
  $('launch').disabled=!sample;
  $('launch').textContent=sample?'Launch the venture':'Launch needs live agents';
  $('modeLine').innerHTML=sample?'<b>Live studio on.</b> Every agent is a real Claude call on your account; a full venture is about 30 calls and runs while this page is open.':'<b>Demo mode.</b> Watch a sample venture. Live agents switch on when this page has Claude access.';
  if(showIntake||!V)return;
  $('vName').textContent=V.name;$('vIdea').textContent=V.idea;
  const list=stagesFor(V);
  $('vTags').innerHTML=[`<span class="goal">Goal: ${esc(V.goal)}</span>`,`<span>${esc(V.model)}</span>`,V.market?`<span>${esc(V.market)}</span>`:'',V.mode==='client'?`<span>Client: ${esc(V.client||'unnamed')}</span>`:''].join('');
  $('vPhase').textContent={idle:'Ready to start',running:`Working on ${list[Math.min(V.stage,list.length-1)].name}`,gate:'Waiting for your decision',paused:'Paused',done:'Complete'}[V.phase]||V.phase;
  $('vGo').hidden=S.running||V.phase==='done';$('vGo').textContent=V.phase==='idle'?'Start':V.phase==='gate'?'Continue':'Resume';$('vGo').disabled=!sample;
  $('vStop').hidden=!S.running;
  $('delAsk').hidden=!S.delAsk;
  $('pilotSeg2').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===V.pilot));
  $('modeLine2').innerHTML=sample?(S.store?'Saved to your account as you go.':'This venture lives in this page until you export it.'):'Live agents are off, so this venture is read-only here.';
};
RENDER.vsel=()=>{
  const s=$('vsel'),has=S.list.length>0;s.hidden=!has;$('newV').hidden=!(V&&!V.demo);$('newV').textContent=S.intake&&V?`Back to ${clip(V.name,24)}`:'New venture';
  if(!has)return;
  s.innerHTML=`<option value="">Your ventures (${S.list.length})</option>`+S.list.map(v=>`<option value="${esc(v.id)}"${V&&V.id===v.id?' selected':''}>${esc(v.name)} · ${esc(v.phase==='done'?'complete':`stage ${Math.min((v.stage||0)+1,7)}`)}</option>`).join('');
};
RENDER.walls=()=>{
  const list=stageList(),i=V?Math.min(V.stage,list.length-1):0,st=list[i];
  $('stName').textContent=V?(V.phase==='done'?'Complete':st.name):'Ready';
  const ts=V&&S.tstage===st.id?S.tasks:[],frac=V&&V.phase==='done'?1:ts.length?ts.filter(t=>t.status==='done').length/ts.length:0;
  $('stBar').setAttribute('points',pp(wB(10.1,10.1+5.8*frac,34,40)));
  const sc=V?list.map(s=>V.gates[s.id]).filter(Boolean).map(g=>g.score):[];
  $('icLine').setAttribute('points',sc.length?pp(sc.map((s,j)=>P(0,24.6-j*(4.8/6),34+s/100*34))):'');
  $('cube').classList.toggle('on',!!(V&&V.product.length));
  for(const d in ROOMS){const on=ROSTER.some(a=>a.dept===d&&['working','review'].includes(a._st));$('cp-'+d).classList.toggle('hot',on)}
};
const TABS=[['board','Stage board'],['room','Data room'],['prod','Product'],['score','Scorecard'],['know','Knowledge'],['feed','Activity']];
RENDER.tabs=()=>{
  const ct={room:docList().filter(d=>d.kind!=='html').length,prod:V?V.product.length:0,score:V?V.evidence.length:0,know:SKILLS.length,feed:S.feed.length};
  $('tabs').innerHTML=TABS.map(([k,n])=>`<button type="button" class="tab" role="tab" id="tab-${k}" aria-controls="p-${k}" aria-selected="${S.tab===k}" tabindex="${S.tab===k?0:-1}" data-t="${k}">${n}${ct[k]!=null?`<span class="ct">${ct[k]}</span>`:''}</button>`).join('');
  TABS.forEach(([k])=>{$('p-'+k).hidden=S.tab!==k});
};
function setTab(k,focus){S.tab=k;sched('tabs',k==='prod'?'prod':k==='know'?'know':k==='room'?'room':k==='score'?'score':'board');if(k==='know')RENDER.know();if(focus)setTimeout(()=>{const b=$('tab-'+k);b&&b.focus()},30)}
RENDER.room=()=>{
  if(!V){$('room').innerHTML='<p class="note">The data room fills as the studio works.</p>';return}
  $('room').innerHTML=stagesFor(V).map(st=>{const g=V.gates[st.id];
    const docs=[...tasksFor(st).map(t=>V.docs[t.k]).filter(Boolean),...docList().filter(d=>d.stage===st.id&&!TDEF[d.key])];
    const rows=docs.map(d=>{const a=AGM[d.agent];return `<button type="button" class="drow" data-doc="${esc(d.key)}" style="--c:${col(a)}"><span class="av">${avatar(a)}</span><span><b>${esc(d.title)}</b><small>${esc(a.name)}, ${esc(a.role)}</small></span><span class="r">${d.kind==='html'?`${lines(d.body)} lines of HTML`:`${words(d.body).toLocaleString()} words`}${d.rev?` · rev ${d.rev}`:''}</span></button>`});
    if(g)rows.push(`<button type="button" class="drow" data-doc="gate:${st.id}" style="--c:var(--suit)"><span class="av">${avatar(DIRA)}</span><span><b>IC memo: ${esc(st.gate)}</b><small>Atlas, Managing partner</small></span><span class="r"><span class="dec ${decCls(g.decision)}">${decTxt(g.decision)}</span> ${g.score}/100</span></button>`);
    return `<div class="rstage"><h3>${esc(st.name)} <span class="note">${esc(st.q)}</span></h3>${rows.join('')||'<p class="note">Not reached yet.</p>'}</div>`}).join('');
};
let frameKey='';
RENDER.prod=()=>{
  const fr=$('frame'),side=$('pside');fr.classList.toggle('phone',S.dev==='phone');
  const coding=S.tasks.find(t=>t.kind==='html'&&t.status==='working')||(AGM.finn.revising&&S.revTask);
  const vers=V?V.product.filter(k=>V.docs[k]):[];
  if(coding&&!(S.prodSel&&vers.includes(S.prodSel)&&S.prodPin)){if(frameKey!=='code'){frameKey='code';fr.innerHTML='<pre class="code" id="code" aria-live="off"></pre>'}$('code').textContent=coding.out||'Finn is starting…'}
  else if(!vers.length){frameKey='';fr.innerHTML=`<div style="display:grid;place-items:center;padding:24px;text-align:center;color:#5b616b;font-size:15px;max-width:44ch">${V?'The engineering room ships the product in the Build stage. It will run here.':'Launch a venture to see its product here.'}</div>`}
  else{const k=vers.includes(S.prodSel)?S.prodSel:vers[vers.length-1];S.prodSel=k;const d=V.docs[k],key=k+':'+d.at;
    if(frameKey!==key){frameKey=key;fr.innerHTML='';const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-forms');f.title=`${d.title} preview`;f.srcdoc=d.body;fr.appendChild(f)}}
  const cur=V&&S.prodSel&&V.docs[S.prodSel];
  side.innerHTML=`<div class="box"><h3>Builds</h3>${vers.length?`<div class="vers">${vers.map((k,i)=>`<button type="button" data-v="${esc(k)}" aria-pressed="${k===S.prodSel}"><b>v${i+1}</b> · ${esc(V.docs[k].title.replace(/^Product v\d+:\s*/,''))}<br><small class="note">${lines(V.docs[k].body)} lines${V.docs[k].trunc?' · cut short':''}</small></button>`).join('')}</div>`:'<p class="note">No builds yet.</p>'}${coding?'<p class="note" style="margin-top:8px">Finn is writing code now; it appears on the left as it streams.</p>':''}</div>
  ${cur?`<div class="box"><h3>Take it with you</h3><div class="row"><button class="btn sm" id="pDl" type="button">Download .html</button><button class="btn ghost sm" id="pOpen" type="button">Full screen</button></div><p class="note" style="margin-top:8px">A single self-contained file: host it on any static host and it works.</p></div>
  <div class="box"><h3>Request changes</h3><form class="revf" id="pForm"><textarea id="pIn" rows="3" placeholder="e.g. Add a pricing toggle for annual plans and make the booking flow two steps" aria-label="Change request for the product"></textarea><button class="btn sm" type="submit"${sample&&!S.running&&!AGM.finn.revising?'':' disabled'}>Send to Finn</button></form><p class="note" style="margin-top:6px">${!sample?'Needs live agents.':S.running?'Available between runs, or when the venture is paused at a gate.':AGM.finn.revising?'Finn is building the next version.':'Finn ships a new version; earlier builds stay listed.'}</p></div>`:''}`;
};
function codeView(t){if(S.tab!=='prod')return;if(frameKey!=='code'){sched('prod');return}const c=$('code');if(c){c.textContent=t.out||'';c.scrollTop=c.scrollHeight}}
RENDER.score=()=>{
  const list=stageList();
  $('ich').innerHTML=`<div class="ich">${list.map(st=>{const g=V&&V.gates[st.id];return `<b>${esc(st.name)}</b><div class="bar" title="${g?g.score:'not yet'}"><i style="width:${g?g.score:0}%;--c:${g?scoreCol(g.score):'transparent'}"></i></div>${g?`<p class="hl"><span class="dec ${decCls(g.decision)}">${decTxt(g.decision)}</span> ${g.score}/100 · ${esc(g.headline)}</p>`:'<p class="hl">Not reached yet.</p>'}`}).join('')}</div>`;
  const k=V?V.kpis:[];
  $('kpis').innerHTML=k.length?k.map(x=>`<div class="kpi"><b>${esc(x.value)}</b><span>${esc(x.label)}${x.basis==='evidence'?' · evidence':' · estimate'}</span></div>`).join(''):'<p class="note">The first gate sets these.</p>';
  const ev=V?V.evidence:[],tot={};ev.forEach(e=>{tot[e.type]=(tot[e.type]||0)+(Number(e.value)||1)});
  $('evsum').innerHTML=ev.length?Object.entries(tot).map(([t,n])=>`<span><b>${t==='Revenue'?n.toLocaleString():n}</b>${esc(t.toLowerCase())}${t==='Revenue'?'':n===1?'':'s'}</span>`).join(''):'<span class="note">Nothing logged yet. Gates without evidence are capped at 80.</span>';
  $('evl').innerHTML=ev.map(e=>`<li><span><b>${esc(e.type)}${e.value?` · ${esc(e.value)}`:''}</b> ${esc(e.note)} <span class="note">${new Date(e.at).toLocaleDateString()}</span></span><button type="button" data-ev="${esc(e.id)}" aria-label="Remove this entry">Remove</button></li>`).join('');
  $('facts').innerHTML=V&&V.facts.length?V.facts.map(f=>`<li>${esc(f)}</li>`).join(''):'<li class="note" style="list-style:none;margin-left:-20px">Locked in at the first gate.</li>';
};
RENDER.know=()=>{
  const q=S.kq.trim().toLowerCase(),dept=S.kd;
  const users=id=>AG.filter(a=>a.sk.includes(id));
  $('kfil').innerHTML=[['all','All teams'],...Object.entries(DEPTS).map(([k,v])=>[k,v.name]),['partner','Partner']].map(([k,n])=>`<button type="button" class="chip" data-kd="${k}" aria-pressed="${dept===k}">${esc(n)}</button>`).join('');
  const items=SKILLS.filter(s=>{const us=users(s.id);if(dept!=='all'&&!us.some(a=>dept==='partner'?!a.dept:a.dept===dept))return false;if(!q)return true;return (s.name+' '+s.book+' '+s.author+' '+s.principle+' '+s.concepts.map(c=>c.t).join(' ')).toLowerCase().includes(q)});
  $('kgrid').innerHTML=items.map(s=>`<article class="kc" id="k-${s.id}"><h3>${esc(s.name)}</h3><p class="by">${esc(s.book)} · ${esc(s.author)}</p><p>${esc(s.principle)}</p><details><summary>Frameworks and checks</summary><ul>${s.concepts.map(c=>`<li><b>${esc(c.t)}</b>${c.c?`: ${esc(c.c)}`:''}</li>`).join('')}</ul>${s.checks.length?`<p class="note">Self-checks</p><ul>${s.checks.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}</details><div class="users">${users(s.id).map(a=>`<span class="av" title="${esc(a.name)}">${avatar(a)}</span>`).join('')}</div></article>`).join('')||'<p class="note">No playbook matches that search.</p>';
};
RENDER.feed=()=>{$('feed').innerHTML=S.feed.length?S.feed.slice(0,200).map(e=>`<li style="--k:${col(AGM[e.id])}"><span><b>${esc(AGM[e.id].name)}</b> ${esc(e.text)}</span><time>${e.t}</time></li>`).join(''):'<li style="--k:transparent"><span class="note">Launch a venture to see the studio at work.</span></li>';$('feedCount').textContent=S.feed.length+' events'};

/* ---------- the reader ---------- */
function gateMd(st,g){return `### Verdict\n**${decTxt(g.decision)} · ${g.score}/100.** ${g.headline}\n\n${g.rationale}\n\n### Risks\n${g.risks.map(r=>'- '+r).join('\n')||'- None named.'}\n\n### Conditions for the next stage\n${g.conditions.map(r=>'- '+r).join('\n')||'- None.'}\n\n### Headline numbers\n${g.kpis.map(k=>`- **${k.label}:** ${k.value} (${k.basis==='evidence'?'evidence':'estimate'})`).join('\n')||'- None yet.'}\n\n### Fact sheet after this gate\n${g.facts.map(f=>'- '+f).join('\n')}\n\n### Next focus\n${g.next_focus||''}`}
function readerDoc(){const k=S.reading;if(!k||!V)return null;if(k.startsWith('gate:')){const s=k.slice(5),g=V.gates[s];return g?{key:k,gate:true,agent:'atlas',title:`IC memo: ${STM[s].gate}`,stage:s,kind:'md',body:gateMd(STM[s],g),sk:DIRA.sk}:null}
  const d=V.docs[k];if(d)return d;const t=S.tasks.find(x=>x.k===k);return t?{key:k,agent:t.a,title:t.t,stage:t.stage,kind:t.kind||'md',body:t.out,sk:t.sk,live:true}:null}
let rFrame='';
function openDoc(k){S.reading=k;rFrame='';$('reader').hidden=false;$('rForm').hidden=true;RENDER.reader();setTimeout(()=>$('rClose').focus(),20)}
function closeDoc(){S.reading=null;$('reader').hidden=true;rFrame=''}
RENDER.reader=()=>{
  const d=readerDoc();if(!d){if(S.reading)closeDoc();return}
  const a=AGM[d.agent],html=d.kind==='html';
  $('sheet').style.setProperty('--c',col(a));$('sheet').classList.toggle('wide',html);
  $('rAv').innerHTML=avatar(a);$('rTitle').textContent=d.title;
  $('rBy').textContent=`${a.name}, ${a.role} · ${STM[d.stage]?STM[d.stage].name+' stage':''}${d.rev?` · revised ${d.rev}×`:''}${d.live?' · writing now':''}`;
  if(html){const key=d.key+':'+(d.at||'live');if(d.live){rFrame='';$('rBody').innerHTML=`<pre class="code" style="min-height:60vh">${esc(d.body||'')}</pre>`}else if(rFrame!==key){rFrame=key;$('rBody').innerHTML='<div class="frame"></div>';const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-forms');f.title=d.title;f.srcdoc=d.body;$('rBody').firstChild.appendChild(f)}}
  else $('rBody').innerHTML=`<div class="md">${md(d.body)||'<p class="note">Starting…</p>'}</div>`;
  $('rKn').innerHTML=(d.sk||[]).map(s=>`<button type="button" data-k="${s}">${esc(skName(s))}</button>`).join('');
  $('rDl').textContent=html?'Download .html':'Download .md';
  const can=!d.gate&&!d.live&&!!sample&&!S.running&&!a.revising&&!V.demo;
  $('rRev').hidden=!!d.gate;$('rRev').disabled=!can;
  $('rNote').textContent=d.gate||d.live?'':!sample?'Revisions need live agents.':V.demo?'Launch your own venture to revise.':S.running?'Available when the studio pauses at a gate.':a.revising?'Revising now…':'';
  $('rSend').textContent=`Send to ${a.name}`;
};
$('rClose').onclick=closeDoc;
$('reader').addEventListener('click',e=>{if(e.target===$('reader'))closeDoc()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('reader').hidden)closeDoc()});
$('rCopy').onclick=async()=>{const d=readerDoc();if(!d)return;try{await navigator.clipboard.writeText(d.body);flash($('rCopy'),'Copied')}catch(_){flash($('rCopy'),'Copy blocked')}};
$('rDl').onclick=()=>{const d=readerDoc();if(!d)return;saveFile(`${slug(V.name)}-${slug(d.title)}.${d.kind==='html'?'html':'md'}`,d.kind==='html'?d.body:`# ${d.title}\n\n${d.body}\n`,$('rDl'))};
$('rRev').onclick=()=>{$('rForm').hidden=false;$('rIn').focus()};
$('rCancel').onclick=()=>{$('rForm').hidden=true};
$('rForm').addEventListener('submit',e=>{e.preventDefault();const v=$('rIn').value.trim(),d=readerDoc();if(!v||!d)return;$('rIn').value='';$('rForm').hidden=true;reviseDoc(d.key,v)});

/* ---------- files ---------- */
const slug=s=>String(s||'venture').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'venture';
async function saveFile(name,data,btn){
  if(downloads){try{await downloads.save({filename:name,data});flash(btn,'Saved');return}catch(e){if(e&&e.code==='declined'){flash(btn,'Cancelled');return}if(e&&e.code==='rate_limited'){flash(btn,'Try again');return}}}
  try{await navigator.clipboard.writeText(data);flash(btn,'Copied instead')}catch(_){flash(btn,'Blocked here')}
}
function roomMd(){
  if(!V)return '';const out=[`# ${V.name}: Venture Lab data room`,'',`**Idea:** ${V.idea}`,`**Goal:** ${V.goal}`,`**Model:** ${V.model}${V.market?` · **Market:** ${V.market}`:''}`,''];
  if(V.facts.length)out.push('## Fact sheet',...V.facts.map(f=>'- '+f),'');
  if(V.evidence.length)out.push('## Evidence ledger',...V.evidence.map(e=>`- ${e.type}${e.value?` (${e.value})`:''}: ${e.note}`),'');
  for(const st of stagesFor(V)){const ds=docList().filter(d=>d.stage===st.id),g=V.gates[st.id];if(!ds.length&&!g)continue;out.push(`## Stage: ${st.name}`,'');
    for(const d of ds){const a=AGM[d.agent];out.push(`### ${d.title} (${a.name}, ${a.role})`,'',d.kind==='html'?`_Working web product, ${lines(d.body)} lines of HTML. Download it from the Product tab._`:d.body,'')}
    if(g)out.push(`### IC memo: ${st.gate} (Atlas)`,'',gateMd(st,g),'')}
  out.push('---','Written by Venture Lab agents. Figures are model estimates unless the evidence ledger says otherwise.');return out.join('\n');
}

/* ---------- persistence ---------- */
const store={db:null,uid:null};
const withTimeout=(p,ms=10000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:'unavailable',message:'timed out'}),ms))]);
const vcol=()=>store.db.collection('data/users/'+store.uid);
const dref=(vid,k)=>vcol().doc(vid).collection('docs').doc(k);
const plain=o=>JSON.parse(JSON.stringify(o));
async function initStore(){
  try{const c=window.claude;if(!c||!c.use)return;const [db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const uid=await user.id();if(!uid)return;
    store.db=db;store.uid=uid;S.store=true;
    const snap=await withTimeout(vcol().get());
    S.list=snap.docs.filter(d=>d.id.startsWith('v-')).map(d=>{const x=d.data()||{};return {id:d.id,name:String(x.name||'Untitled venture'),stage:Number(x.stage)||0,phase:String(x.phase||'idle'),updated:Number(x.updated)||0}}).sort((p,q)=>q.updated-p.updated);
    sched('vsel','vcard');
  }catch(_){if(!store.db)S.store=false;sched('vcard')}
}
const wq=new Map();
function persist(path,data){if(!store.db)return;let q=wq.get(path);if(!q){q={busy:false,next:null};wq.set(path,q)}q.next=data;if(!q.busy)pump(path,q)}
async function pump(path,q){q.busy=true;while(q.next){const d=q.next;q.next=null;
  try{await store.db.doc(path).set(d)}catch(e){if(e&&e.code==='unavailable'){await sleep(700+Math.random()*900);try{await store.db.doc(path).set(d)}catch(_){}}else if(e&&e.code==='quota_exceeded'){log('atlas','could not save: this page\'s storage is full. Delete an old venture or export this one.')}}}
  q.busy=false}
let metaT=0;
function saveMeta(){if(!V||V.demo||!store.db)return;V.updated=Date.now();clearTimeout(metaT);metaT=setTimeout(()=>{if(!V||V.demo)return;const {docs,...meta}=V;persist(`data/users/${store.uid}/${V.id}`,plain(meta));
  const e=S.list.find(x=>x.id===V.id),row={id:V.id,name:V.name,stage:V.stage,phase:V.phase,updated:V.updated};if(e)Object.assign(e,row);else S.list.unshift(row);sched('vsel')},500)}
function saveDoc(d){if(!V||V.demo||!store.db)return;persist(`data/users/${store.uid}/${V.id}/docs/${d.key}`,plain(d))}
async function openVenture(id){
  if(!store.db||!id)return;if(V&&V.id===id&&!S.intake)return;
  pauseRun(true);
  try{const [m,ds]=await withTimeout(Promise.all([vcol().doc(id).get(),vcol().doc(id).collection('docs').get()]));if(!m.exists)return;
    const v=plain(m.data());v.docs={};ds.docs.forEach(d=>{v.docs[d.id]=plain(d.data())});
    v.gates=v.gates||{};v.facts=v.facts||[];v.kpis=v.kpis||[];v.evidence=v.evidence||[];v.product=(v.product||[]).filter(k=>v.docs[k]);v.progress=v.progress||{};v.notes=v.notes||{};
    if(v.phase==='running')v.phase='paused';
    loadV(v);log('atlas',`opened ${v.name}`);
  }catch(_){log('atlas','could not open that venture right now')}
}
function loadV(v){V=v;S.intake=false;S.tasks=[];S.tstage=null;S.view=null;S.bar=v.phase==='gate'?{m:'verdict',st:stagesFor(v)[Math.min(v.stage,stagesFor(v).length-1)].id}:v.phase==='done'?{m:'done'}:null;S.prodSel=v.product[v.product.length-1]||null;S.delAsk=false;
  AG.forEach(a=>{a.chat=[];a.carry=false;a.busy=false;a.revising=false});frameKey='';schedAll();if(S.tab==='know')RENDER.know()}
async function deleteVenture(){
  if(!V||V.demo)return;const id=V.id,keys=Object.keys(V.docs);pauseRun(true);
  if(store.db){try{for(const k of keys)await dref(id,k).delete();await vcol().doc(id).delete()}catch(_){}}
  S.list=S.list.filter(x=>x.id!==id);V=null;S.intake=true;S.bar=null;S.tasks=[];S.tstage=null;S.delAsk=false;log('atlas','deleted a venture');schedAll();
}

/* ---------- Claude calls ---------- */
async function ask(prompt,{onText,json,tier='default',signal,full}={}){
  for(let k=0;k<2;k++){
    try{
      if(json){if(typeof sample.json==='function')return await sample.json(prompt,{signal,modelTier:tier});
        const r=await sample(prompt,{signal,modelTier:tier,cache:false});const m=r.text.match(/\{[\s\S]*\}/);return JSON.parse(m?m[0]:r.text)}
      const r=await sample(prompt,{signal,cache:false,modelTier:tier,onText:onText?({text})=>onText(text):undefined});return full?r:r.text;
    }catch(e){if(e&&e.code==='rate_limited'&&k===0&&!(signal&&signal.aborted)){await sleep(6000);continue}throw e}
  }
}
function apiFail(e){if(e&&(e.code==='not_granted'||e.code==='sampling_disabled')){sample=null;schedAll()}}
function packs(ids){return ids.map(id=>SKM[id]).filter(Boolean).map(s=>`## ${s.name} (${s.book}, ${s.author})\nPrinciple: ${s.principle}\nKey concepts:\n${s.concepts.map(c=>`- ${c.t}${c.c?': '+c.c:''}`).join('\n')}${s.checks.length?`\nSelf-check before you finish:\n${s.checks.map(c=>'- '+c).join('\n')}`:''}`).join('\n\n')}
function evidenceText(){return V.evidence.length?V.evidence.map(e=>`- ${new Date(e.at).toLocaleDateString()} · ${e.type}${e.value?` (${e.value})`:''}: ${e.note}`).join('\n'):'- None logged yet. Never invent interviews, quotes, users, signups, revenue or results. Where evidence is needed, say exactly what to collect and how.'}
function dossier(st){
  const list=stagesFor(V),prevG=list.slice(0,list.indexOf(st)).map(s=>V.gates[s.id]&&{s,g:V.gates[s.id]}).filter(Boolean).pop();
  const note=st&&V.notes[st.id];
  return `VENTURE
Working name: ${V.name}
Idea: ${V.idea}
Founder's goal: ${V.goal}
Business model: ${V.model}${V.market?`\nMarket: ${V.market}`:''}
${V.mode==='client'?`Engagement: the studio is delivering this for the client "${V.client||'the client'}" as their outsourced venture team.`:'Ownership: the studio is building this as its own venture with the founder.'}

FACT SHEET (decisions locked so far; stay consistent, or flag clearly if you recommend changing one)
${V.facts.length?V.facts.map(f=>'- '+f).join('\n'):'- Nothing locked yet.'}

FOUNDER'S EVIDENCE LEDGER (the only real customer evidence that exists)
${evidenceText()}${prevG?`

LATEST IC DECISION (${prevG.s.name}): ${prevG.g.score}/100, ${decTxt(prevG.g.decision)}. ${prevG.g.headline}
Conditions for this stage: ${prevG.g.conditions.join('; ')||'none'}`:''}${note?`

NOTE FOR THIS STAGE (rerun): ${note}`:''}`;
}
function fromText(t){
  const out=[];for(const k of t.from||[]){const d=V.docs[k];if(!d)continue;const a=AGM[d.agent];
    if(d.kind==='html')out.push(t.kind==='html'||t.k==='qa'?`### FULL HTML OF ${d.title} (by ${a.name})\n${d.body.slice(0,70000)}`:`### ${d.title} (by ${a.name})\n[A working single-file web product, ${lines(d.body)} lines of HTML, shipped and running.]`);
    else out.push(`### ${d.title} (by ${a.name}, ${a.role})\n${d.body.slice(0,4200)}`)}
  return out.length?`TEAMMATES' WORK YOU BUILD ON\n${out.join('\n\n')}`:'';
}
function workPrompt(t){
  const a=AGM[t.a],st=STM[t.stage],list=stagesFor(V),i=list.indexOf(st);
  return `You are ${a.name}, ${a.role} at Venture Lab, an AI venture studio that takes ideas from zero to a scaled company. Atlas is the managing partner; 18 specialists work across strategy, product, engineering, marketing, sales and growth. You are among the best in the world at your craft.

${dossier(st)}

STAGE ${i+1} of ${list.length}: ${st.name}. ${st.q}

YOUR PLAYBOOKS (apply them explicitly; name a framework where you use it)
${packs(t.sk)}

${fromText(t)}

YOUR ASSIGNMENT: ${t.t}
${t.spec}

${t.kind==='html'?HTMLRULES:`FORMAT: Markdown with ### section headings, bullets and numbered steps; a small table only where the assignment asks for one. About ${t.len||340} words. Specific to this venture: names, numbers, channels and real copy lines, never generic advice. Label every number that is not founder evidence as an estimate. No preamble, no sign-off.`}`;
}
function gatePrompt(st){
  const list=stagesFor(V),i=list.indexOf(st),ts=tasksFor(st),client=V.mode==='client';
  const work=ts.map(t=>V.docs[t.k]).filter(Boolean).map(d=>`### ${d.title} (by ${AGM[d.agent].name})\n${d.kind==='html'?`[Working web product shipped: ${lines(d.body)} lines of HTML${d.trunc?', possibly cut short':''}.]`:d.body.slice(0,3000)}`).join('\n\n');
  const hist=list.slice(0,i).map(s=>V.gates[s.id]&&`- ${s.name}: ${V.gates[s.id].score}/100 ${decTxt(V.gates[s.id].decision)}. ${V.gates[s.id].headline}`).filter(Boolean).join('\n');
  return `You are Atlas, managing partner of Venture Lab${client?', running this client engagement. This gate is your quality review before the client sees the work':' and chair of its investment committee'}.

${dossier(st)}

STAGE JUST COMPLETED (${i+1} of ${list.length}): ${st.name}. ${st.q}
${hist?`Earlier gates:\n${hist}\n`:''}
THE TEAM'S WORK THIS STAGE
${work||'(nothing was delivered)'}

Judge this stage like a top-tier venture partner: rigorous, specific, honest. Score 0-100 how strong the case is to proceed. Real evidence counts far more than plans: ${V.evidence.length?'weigh the evidence ledger carefully':'no evidence is logged, so the score must not exceed 80'}. Penalise generic work, internal contradictions and missing pieces.
Decision: ${client?'"go" (ready for the client) or "pivot" (rework this stage; your conditions say how)':'"go" (proceed), "pivot" (rerun this stage with a sharper direction; your conditions say how) or "kill" (a fatal flaw: stop and tell the founder why)'}.
facts: the complete updated fact sheet, at most 12 short "Label: decision" lines that later stages must respect (positioning, beachhead, offer, price, channels and so on). Keep earlier facts unless this stage changed them.
kpis: up to 4 headline numbers so far, each with basis "estimate" or "evidence".
${st.id==='thesis'&&V.autoName?'name: a crisp working name for the venture, 1-3 words.\n':''}Reply with JSON only:
{${st.id==='thesis'&&V.autoName?'"name":"…",':''}"score":72,"decision":"go","headline":"one-sentence verdict","rationale":"2-3 sentences","risks":["…"],"conditions":["what the next stage must do"],"facts":["Beachhead: …"],"kpis":[{"label":"…","value":"…","basis":"estimate"}],"next_focus":"one sentence"}`;
}
const strs=(a,n,m=220)=>Array.isArray(a)?a.map(x=>clip(typeof x==='string'?x:JSON.stringify(x),m)).filter(Boolean).slice(0,n):[];
function normGate(g){g=g&&typeof g==='object'?g:{};let d=String(g.decision||'go').toLowerCase();if(!['go','pivot','kill'].includes(d))d='go';if(V.mode==='client'&&d==='kill')d='pivot';
  let sc=Math.round(Number(g.score));if(!isFinite(sc))sc=60;sc=Math.max(0,Math.min(100,sc));if(!V.evidence.length&&!V.demo)sc=Math.min(sc,80);
  return {name:g.name?clip(g.name,40):'',score:sc,decision:d,headline:clip(g.headline||'The committee reviewed the stage.',240),rationale:clip(g.rationale||'',700),risks:strs(g.risks,5),conditions:strs(g.conditions,5),facts:strs(g.facts,12,160),
    kpis:(Array.isArray(g.kpis)?g.kpis:[]).slice(0,4).map(k=>({label:clip(k&&k.label||'',60),value:clip(k&&k.value||'',40),basis:k&&k.basis==='evidence'?'evidence':'estimate'})).filter(k=>k.label&&k.value),next_focus:clip(g.next_focus||'',240)}}
function extractHtml(s){s=String(s||'').replace(/^\s*```[a-z]*\s*/i,'').replace(/```\s*$/,'');const i=s.search(/<!doctype html|<html/i);if(i>0)s=s.slice(i);const j=s.toLowerCase().lastIndexOf('</html>');if(j>=0)s=s.slice(0,j+7);return s.trim()}

/* ---------- orchestration ---------- */
async function pool(items,n,fn){let i=0;const w=async()=>{while(i<items.length){const it=items[i++];await fn(it)}};await Promise.all(Array.from({length:Math.min(n,items.length)},w))}
async function typeOut(full,on,ok,mult=1){if(reduce){on(full);return}let i=0;while(i<full.length){if(!ok())return;i=Math.min(full.length,i+Math.ceil((5+Math.random()*7)*S.speed*mult));on(full.slice(0,i));await sleep(30)}}
function setRunning(on){S.running=on;if(on){S.runStart=Date.now();clearInterval(clock);clock=setInterval(()=>sched('stats'),500)}else{if(V&&S.runStart)V.elapsed=(V.elapsed||0)+Date.now()-S.runStart;S.runStart=0;clearInterval(clock)}schedAll();if(S.reading)sched('reader')}
function homeAll(){AG.forEach(a=>{a.carry=false;a.busy=false;a.handing=false;if(a.at!==a.home)goTo(a,a.home)})}
function pauseRun(silent){
  if(!S.running)return;runTok++;try{ctrl&&ctrl.abort()}catch(_){}
  S.tasks.forEach(t=>{if(t.status!=='done'&&t.status!=='error')t.status='stopped'});
  if(V&&V.phase==='running')V.phase='paused';S.bar=null;setAtlas('idle');
  if(!silent){say(DIRA,'Pausing here. Everyone back to your desks.',2800);log('atlas','paused the studio')}
  homeAll();setRunning(false);saveMeta();
}
function fail(e,ok){if(!ok())return;runTok++;apiFail(e);
  const msg=e&&e.code==='not_granted'?'Live agents were not allowed on this page.':e&&e.code==='rate_limited'?'Claude is rate-limiting this page right now. Resume in a few minutes.':(e&&e.message)||'Something went wrong.';
  log('atlas','paused: '+msg);say(DIRA,'We hit a problem. Pausing.',3500);
  S.tasks.forEach(t=>{if(t.status!=='done'&&t.status!=='error')t.status='stopped'});
  if(V)V.phase='paused';S.bar={m:'error',msg};setAtlas('idle');homeAll();setRunning(false);saveMeta();
}
async function runVenture(){
  if(S.running||!V||V.phase==='done')return;
  if(!V.demo&&!sample){S.bar={m:'error',msg:'Live agents are off on this page, so the studio cannot work on this venture here.'};sched('gate');return}
  const tok=++runTok,ok=()=>tok===runTok;ctrl=new AbortController();
  V.phase='running';S.bar=null;S.view=null;setRunning(true);saveMeta();
  try{
    const list=stagesFor(V);
    while(V.stage<list.length){
      const st=list[V.stage];
      await runStage(st,ok);if(!ok())return;
      const g=await icGate(st,ok);if(!ok())return;
      if(V.pilot==='auto'&&(g.decision==='go'||(g.decision==='pivot'&&g.runs>=2))){await nap(2400);if(!ok())return;if(g.decision==='pivot')log('atlas',`moved on after a second pass on ${st.name}, with conditions`);V.stage++;S.bar=null;S.view=null;saveMeta();schedAll();continue}
      if(V.pilot==='auto'&&g.decision==='pivot'){V.notes[st.id]='The IC asked for a sharper second pass: '+(g.conditions.join('; ')||g.headline);V.progress[st.id]=null;log('atlas',`sent ${st.name} back for a sharper pass`);await nap(2400);if(!ok())return;continue}
      V.phase='gate';S.bar={m:'verdict',st:st.id};log('atlas',`is waiting for your decision on ${st.name}`);setRunning(false);saveMeta();return;
    }
    V.phase='done';S.bar={m:'done'};finale(ok);
  }catch(e){fail(e,ok);return}
  setRunning(false);saveMeta();
}
async function finale(ok){
  log('atlas',V.mode==='client'?'delivered the client package':'completed the venture plan');say(DIRA,V.mode==='client'?'Package delivered. Proud of this team.':'Zero to a plan for scale. Great work, everyone!',3600);
  const crew=[...ROSTER].sort(()=>Math.random()-.5).slice(0,6);await Promise.all(crew.map((a,i)=>goTo(a,RING[i])));
  crew.slice(0,3).forEach((a,i)=>setTimeout(()=>say(a,pick(['Ship it!','Onwards.','What a run.','Next venture?']),2200),600+i*700));
  await nap(3200);crew.forEach(a=>goTo(a,a.home));
}
async function runStage(st,ok){
  const prev=V.progress[st.id];
  if(!prev)V.progress[st.id]={run:((V.runs&&V.runs[st.id])||0)+1,done:[]};
  V.runs=V.runs||{};V.runs[st.id]=V.progress[st.id].run;
  const prog=V.progress[st.id],defs=tasksFor(st);
  S.tstage=st.id;
  const crewIds=[...new Set(defs.map(d=>d.a).filter(id=>id!=='atlas'))];
  S.tasks=defs.map(d=>({...d,stage:st.id,slot:Math.max(0,crewIds.indexOf(d.a)),status:prog.done.includes(d.k)&&V.docs[d.k]?'done':'queued',out:prog.done.includes(d.k)&&V.docs[d.k]?V.docs[d.k].body:'',err:''}));
  schedAll();
  const todo=S.tasks.filter(t=>t.status!=='done');
  if(todo.length){
    setAtlas('briefing');log('atlas',`opened the ${st.name} stage${prog.run>1?` (pass ${prog.run})`:''}`);say(DIRA,`${st.name}: ${st.q}`,3200);
    const crew=[...new Set(todo.map(t=>t.a))].map(id=>AGM[id]).filter(a=>a.dept);
    crew.forEach(a=>{a.busy=true;a.wander=false});
    await Promise.all(crew.map(a=>goTo(a,RING[crewIds.indexOf(a.id)%8])));if(!ok())return;
    todo.forEach(t=>log('atlas',`assigned ${AGM[t.a].name}: ${t.t}`));
    await nap(2400);if(!ok())return;
    [...crew].sort(()=>Math.random()-.5).slice(0,2).forEach((a,i)=>setTimeout(()=>say(a,pick(['On it.','Got it.','Starting now.','Leave it with me.']),1800),i*500));
    setAtlas('coordinating');
    const firstW=Math.min(...todo.map(t=>t.w));
    crew.forEach(a=>{if(!todo.some(t=>t.a===a.id&&t.w===firstW)){a.busy=false;goTo(a,a.home)}});
    const waves=[...new Set(todo.map(t=>t.w))].sort((p,q)=>p-q);
    for(const w of waves){const wave=S.tasks.filter(t=>t.w===w&&t.status!=='done');if(!wave.length)continue;
      if(w!==waves[0]){log('atlas',`opened wave ${w}: building on what just landed`);say(DIRA,'Next wave: build on what just landed.',2600)}
      await pool(wave,V.demo?4:3,t=>doTask(t,ok,prog));if(!ok())return}
  }
  if(!S.tasks.some(t=>t.status==='done'))throw new Error(`No work was delivered in ${st.name}. Resume to try again.`);
}
async function doTask(t,ok,prog){
  const a=AGM[t.a];a.busy=true;a.wander=false;
  const srcT=(t.from||[]).map(k=>S.tasks.find(x=>x.k===k&&x.status==='done'&&x.a!==t.a)).find(Boolean),src=srcT&&AGM[srcT.a];
  if(src&&src.dept&&!src.busy&&!src.handing){
    src.handing=true;src.carry=true;src.wander=false;log(src.id,`walked their ${srcT.t.toLowerCase()} over to ${a.name}`);
    await Promise.all([a.dept?goTo(a,a.home):Promise.resolve(),goTo(src,a.dept?a.visit:RING[7])]);if(!ok())return;
    say(src,`${a.name}, here's my work to build on.`,2600);await nap(1200);if(!ok())return;
    src.carry=false;say(a,'Thanks, building on it now.',2400);goTo(src,src.home).then(()=>{src.handing=false});
  }else{await goTo(a,a.home);if(!ok())return}
  setTask(t,'working');log(a.id,'started: '+t.t);if(t.kind==='html'&&S.tab==='prod')sched('prod');
  try{
    if(V.demo){const body=t.kind==='html'?(DEMO.product[t.k]||DEMO.product.mvp):(DEMO.docs[t.k]||'');await nap(300+Math.random()*700);await typeOut(body,x=>{t.out=x;touch(t)},ok,t.kind==='html'?9:1);if(!ok())return}
    else{const tier=TIER[V.brain||'balanced'][t.kind==='html'?'code':'doc'];
      const r=await ask(workPrompt(t),{tier,signal:ctrl.signal,full:true,onText:x=>{t.out=x;touch(t)}});
      t.out=t.kind==='html'?extractHtml(r.text):r.text;t.trunc=t.kind==='html'&&(r.truncated||!/<\/html>/i.test(t.out))}
  }catch(e){if(!ok())return;if(e&&(e.code==='not_granted'||e.code==='sampling_disabled'))throw e;t.err=(e&&e.message)||'Request failed';setTask(t,'error');log(a.id,'is blocked: '+t.err);say(a,'I hit a problem with this one.',3000);a.busy=false;goTo(a,a.home);return}
  if(!ok())return;
  fileDoc(t,prog);
  await deliver(a,t,ok);
}
function fileDoc(t,prog){
  const prev=V.docs[t.k];
  const d={key:t.k,stage:t.stage,agent:t.a,title:t.t,kind:t.kind||'md',body:t.out,rev:prev?(prev.rev||0)+1:0,at:Date.now(),sk:t.sk,trunc:!!t.trunc};
  V.docs[t.k]=d;if(prog&&!prog.done.includes(t.k))prog.done.push(t.k);
  if(d.kind==='html'){V.product=V.product.filter(k=>k!==t.k);V.product.push(t.k);S.prodSel=t.k;S.prodPin=false}
  saveDoc(d);saveMeta();sched('room','prod','tabs','stats','insp','walls');if(S.reading===t.k)sched('reader');
}
async function deliver(a,t,ok){
  setTask(t,'review');a.carry=true;log(a.id,'is bringing their work to Atlas');
  await goTo(a,a.dept?RING[t.slot%8]:a.home);if(!ok())return;
  say(a,(t.kind==='html'?'Shipped: ':'Done: ')+clip(t.t,60),2600);await nap(1300);if(!ok())return;
  if(a.dept)say(DIRA,pick(['Filed in the data room. Nice work.','Approved. On to the next.','Sharp. This goes to the IC.','Exactly what we needed.']),2200);
  if(t.kind==='html'){const [cx,cy]=P(21.9,22.4,40);for(let i=0;i<5;i++)setTimeout(()=>{const g=document.createElementNS(NS,'text');g.setAttribute('x',(cx+Math.random()*60-30).toFixed(1));g.setAttribute('y',cy);g.setAttribute('class','gly');g.setAttribute('fill','var(--growth)');g.textContent=pick(['✓','↑','★','v'+V.product.length]);$('fx').appendChild(g);setTimeout(()=>g.remove(),1500)},i*180)}
  a.carry=false;setTask(t,'done');log(a.id,t.kind==='html'?`shipped ${t.t.toLowerCase()} (${lines(t.out)} lines)`:`filed "${t.t}" (${words(t.out)} words)`);a.busy=false;goTo(a,a.home);
}
async function icGate(st,ok){
  const crew=[...new Set(S.tasks.filter(t=>t.status==='done').map(t=>t.a))].map(id=>AGM[id]).filter(a=>a.dept);
  setAtlas('judging');S.bar={m:'judging',st:st.id};sched('gate');
  log('atlas',`convened the ${st.gate}`);say(DIRA,`${st.gate}. Let's decide.`,2600);
  crew.forEach(a=>{a.busy=true;a.wander=false});
  await Promise.all(crew.map((a,i)=>goTo(a,RING[i%8])));if(!ok())return;
  let g;
  if(V.demo){await nap(2600);if(!ok())return;g=DEMO.gates[st.id]||{score:70,decision:'go',headline:'Proceed.'}}
  else g=await ask(gatePrompt(st),{json:true,tier:TIER[V.brain||'balanced'].gate,signal:ctrl.signal});
  if(!ok())return;
  g=normGate(g);const prev=V.gates[st.id];g.runs=(prev&&V.progress[st.id]&&V.progress[st.id].run>1?(prev.runs||1)+1:1);g.at=Date.now();
  V.gates[st.id]=g;if(g.facts.length)V.facts=g.facts;if(g.kpis.length)V.kpis=g.kpis;
  if(st.id==='thesis'&&V.autoName&&g.name){V.name=g.name;V.autoName=false}
  setAtlas('idle');S.bar={m:'verdict',st:st.id};saveMeta();
  say(DIRA,`${decTxt(g.decision)}, ${g.score} out of 100. ${g.headline}`,5200);log('atlas',`${st.gate}: ${decTxt(g.decision)} at ${g.score}/100. ${g.headline}`);
  crew.slice(0,2).forEach((a,i)=>setTimeout(()=>say(a,g.decision==='go'?pick(['Let\'s go.','Onwards.','Love it.']):g.decision==='pivot'?pick(['Fair. Back to it.','Sharper next pass.']):pick(['Ouch. Fair call.','Hard but right.']),2000),1600+i*600));
  schedAll();
  await nap(2800);
  crew.forEach(a=>{a.busy=false;goTo(a,a.home)});
  return g;
}
function gateAct(act,note){
  if(!V||S.running)return;
  const list=stagesFor(V),st=list[Math.min(V.stage,list.length-1)];
  if(act==='go'){log('atlas',`got your go on ${st.name}`);V.stage++;S.view=null;if(V.stage>=list.length){V.phase='done';S.bar={m:'done'};saveMeta();schedAll();finale(()=>true);return}S.bar=null;V.phase='paused';runVenture()}
  else if(act==='rerun'){V.notes[st.id]=note||'Take a sharper second pass.';V.progress[st.id]=null;log('atlas',`will rerun ${st.name} with your notes`);V.phase='paused';runVenture()}
  else if(act==='pause'){V.phase='paused';S.bar=null;saveMeta();schedAll()}
}

/* ---------- revisions, product changes and chat ---------- */
async function reviseDoc(key,note){
  if(!sample||S.running||!V||V.demo)return;const d=V.docs[key];if(!d)return;const a=AGM[d.agent];if(a.revising)return;
  const tok=runTok;a.revising=true;a.busy=true;a.wander=false;sched('insp','reader','prod');
  log(a.id,`is revising "${d.title}": ${clip(note,80)}`);say(a,'Good note. Revising now.',2400);await callIn(a);
  const html=d.kind==='html',t={k:html?'build'+(V.product.length+1):key,a:a.id,stage:d.stage,t:html?`Product v${V.product.length+1}: ${clip(note,48)}`:d.title,kind:d.kind,sk:d.sk,out:'',status:'working',slot:0,w:1};
  if(html){S.revTask=t;S.prodPin=false;if(S.tab==='prod')sched('prod')}
  const prompt=`You are ${a.name}, ${a.role} at Venture Lab.

${dossier(STM[d.stage])}

YOUR PLAYBOOKS
${packs(d.sk||a.sk)}

${html?'THE CURRENT PRODUCT (full HTML)':`YOUR DOCUMENT "${d.title}"`}
${d.body.slice(0,70000)}

THE FOUNDER'S CHANGE REQUEST: ${note}

${html?`Ship the next version: apply the change request, keep everything that works, and output the complete updated document.\n\n${HTMLRULES}`:`Rewrite the full document to address the request. Keep what works. Markdown with ### headings, about ${(TDEF[key]&&TDEF[key].len)||340} words. Output only the document.`}`;
  try{const r=await ask(prompt,{tier:TIER[V.brain||'balanced'][html?'code':'doc'],full:true,onText:x=>{t.out=x;if(html)codeView(t);else{V.docs[key]={...d,body:x};if(S.reading===key)sched('reader')}}});
    if(tok!==runTok&&S.running){}
    const body=html?extractHtml(r.text):r.text;
    if(html){const nd={key:t.k,stage:'build',agent:a.id,title:t.t,kind:'html',body,rev:0,at:Date.now(),sk:d.sk,trunc:r.truncated||!/<\/html>/i.test(body)};V.docs[t.k]=nd;V.product.push(t.k);S.prodSel=t.k;saveDoc(nd);log(a.id,`shipped ${t.t} (${lines(body)} lines)`);say(a,'New build is live in the Product tab.',3000)}
    else{const nd={...d,body,rev:(d.rev||0)+1,at:Date.now()};V.docs[key]=nd;saveDoc(nd);log(a.id,`revised "${d.title}"`);say(a,'Revised and refiled.',2400)}
    saveMeta();
  }catch(e){apiFail(e);if(!html)V.docs[key]=d;log(a.id,'could not revise: '+((e&&e.message)||'request failed'))}
  a.revising=false;a.busy=false;S.revTask=null;frameKey='';schedAll();if(S.reading)sched('reader');
}
async function chat(a,msg){
  if(!sample||a.talking)return;
  a.chat.push({who:'you',text:msg});const rep={who:'agent',text:'…'};a.chat.push(rep);a.talking=true;sched('insp');
  const mine=V?docList().filter(d=>d.agent===a.id&&d.kind!=='html'):[];
  const ctx=!V?'No venture is loaded yet.':!a.dept?`${dossier(stagesFor(V)[Math.min(V.stage,stagesFor(V).length-1)])}\n\nGATES SO FAR\n${stagesFor(V).map(s=>V.gates[s.id]&&`- ${s.name}: ${V.gates[s.id].score}/100 ${decTxt(V.gates[s.id].decision)}. ${V.gates[s.id].headline}`).filter(Boolean).join('\n')||'- none yet'}`:`${dossier(stagesFor(V)[Math.min(V.stage,stagesFor(V).length-1)])}\n\nYOUR WORK SO FAR\n${mine.map(d=>`### ${d.title}\n${d.body.slice(0,1500)}`).join('\n\n')||'(nothing filed yet)'}`;
  const hist=a.chat.slice(0,-1).slice(-10).map(m=>`${m.who==='you'?'Founder':a.name}: ${m.text}`).join('\n');
  try{const r=await ask(`You are ${a.name}, ${a.role} at Venture Lab, an AI venture studio${a.dept?`, in the ${DEPTS[a.dept].name} team`:''}. Your playbooks: ${a.sk.map(skName).join(', ')}.

${ctx}

CONVERSATION
${hist}

Reply as ${a.name} to the founder's last message in 2 to 5 sentences: direct, expert and specific to this venture. If they share real customer results, suggest logging them in the evidence ledger. Plain text only.`,{tier:'quick',onText:x=>{rep.text=x;say(a,x,4500);if(a.id===sel)sched('insp')}});rep.text=r}
  catch(e){apiFail(e);rep.text=e&&e.code==='rate_limited'?'I\'m swamped right now. Ask me again in a moment.':'Sorry, I could not answer just now.'}
  say(a,rep.text,5000);a.talking=false;sched('insp');
}

/* ---------- controls ---------- */
const PRESETS=[
 ['Studio booking app','A booking and payments app for boutique fitness studios in Casablanca that fills classes and ends no-shows','$15k in monthly revenue within 12 months','B2B SaaS','Morocco, French and Arabic'],
 ['AI invoice clerk','An AI assistant that reads supplier invoices from email and books them into accounting software for small businesses','$40k monthly recurring revenue within 18 months','B2B SaaS','France and Belgium'],
 ['Handmade rug brand','An online brand selling handmade Moroccan rugs directly from cooperatives to buyers in Europe','€50k in monthly sales within 12 months, profitably','E-commerce brand','European Union'],
 ['Tutor marketplace','A marketplace matching high-school students with vetted university tutors for exam prep, online and in person','10,000 booked sessions a month within 24 months','Marketplace','Gulf countries, English and Arabic']];
$('presets').innerHTML=PRESETS.map(([n],i)=>`<button class="chip" type="button" data-p="${i}">${esc(n)}</button>`).join('');
$('presets').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=PRESETS[b.dataset.p];$('idea').value=p[1];$('goal').value=p[2];$('model').value=p[3];$('market').value=p[4]};
$('model').innerHTML=MODELS.map(m=>`<option>${esc(m)}</option>`).join('');
$('evType').innerHTML=EVT.map(m=>`<option>${esc(m)}</option>`).join('');
$('legend').innerHTML=Object.entries(DEPTS).map(([k,v])=>`<span style="--c:var(--${k})">${esc(v.name)}</span>`).join('');
function seg(id,fn){$(id).onclick=e=>{const b=e.target.closest('[data-v]');if(!b||b.disabled)return;$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.v)}}
seg('forSeg',v=>{S.form.mode=v;$('client').hidden=v!=='client';$('launch').textContent=sample?(v==='client'?'Start the client project':'Launch the venture'):'Launch needs live agents';if(!V||V.demo)sched('pipe','board')});
seg('pilotSeg',v=>{S.form.pilot=v});
seg('pilotSeg2',v=>{if(V){V.pilot=v;saveMeta();log('atlas',v==='auto'?'switched to autopilot at the gates':'will wait for your approval at each gate')}});
seg('brainSeg',v=>{S.form.brain=v});
seg('devSeg',v=>{S.dev=v;sched('prod')});
$('speed').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;S.speed=+b.dataset.s;$('speed').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('intake').addEventListener('submit',e=>{e.preventDefault();launch()});
$('idea').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();launch()}});
function launch(){
  if(!sample)return;const idea=$('idea').value.trim();if(!idea){$('idea').focus();return}
  pauseRun(true);
  const f={idea,goal:$('goal').value.trim(),model:$('model').value,market:$('market').value.trim(),mode:S.form.mode,client:$('client').value.trim(),pilot:S.form.pilot,brain:S.form.brain};
  const now=Date.now(),first=idea.replace(/^(an?|the)\s+/i,'').split(/\s+/).slice(0,3).join(' ');
  V={id:'v-'+now.toString(36)+Math.random().toString(36).slice(2,6),name:f.mode==='client'?(f.client||'Client project'):first.charAt(0).toUpperCase()+first.slice(1),autoName:f.mode!=='client',idea:f.idea,goal:f.goal||'Build a profitable, fast-growing company',model:f.model,market:f.market,mode:f.mode,client:f.client,pilot:f.pilot,brain:f.brain,stage:0,phase:'idle',gates:{},facts:[],kpis:[],evidence:[],docs:{},product:[],progress:{},notes:{},runs:{},created:now,updated:now,elapsed:0,demo:false};
  S.intake=false;S.feed=[];S.tasks=[];S.tstage=null;S.view=null;S.bar=null;S.prodSel=null;AG.forEach(a=>{a.chat=[]});frameKey='';
  log('atlas',`received a new ${f.mode==='client'?'client brief':'venture idea'}`);say(DIRA,'New idea on the table. Let\'s see if it\'s worth building.',3000);
  schedAll();saveMeta();runVenture();
  stage.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}
$('vGo').onclick=()=>{if(!V)return;if(V.phase==='gate')gateAct('go');else runVenture()};
$('vStop').onclick=()=>pauseRun();
$('vExport').onclick=()=>saveFile(`${slug(V.name)}-data-room.md`,roomMd(),$('vExport'));
$('vDel').onclick=()=>{S.delAsk=true;sched('vcard')};
$('delNo').onclick=()=>{S.delAsk=false;sched('vcard')};
$('delYes').onclick=deleteVenture;
$('newV').onclick=()=>{if(S.intake&&V&&!V.demo){S.intake=false;schedAll();return}S.intake=true;schedAll();setTimeout(()=>$('idea').focus(),30)};
$('vsel').onchange=e=>{const id=e.target.value;if(id)openVenture(id)};
$('gatebar').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;
  if(g==='go')gateAct('go');else if(g==='pause')gateAct('pause');else if(g==='rerun'){$('gForm').hidden=false;$('gNote').focus()}else if(g==='cancel')$('gForm').hidden=true;
  else if(g==='memo'&&S.bar&&S.bar.st)openDoc('gate:'+S.bar.st);else if(g==='close'){S.bar=null;sched('gate')}else if(g==='resume'){S.bar=null;runVenture()}
  else if(g==='room'){setTab('room');$('tabs').scrollIntoView({behavior:reduce?'auto':'smooth'})}else if(g==='prod'){setTab('prod');$('tabs').scrollIntoView({behavior:reduce?'auto':'smooth'})}});
$('gatebar').addEventListener('submit',e=>{e.preventDefault();gateAct('rerun',$('gNote').value.trim())});
$('pipe').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;S.view=+b.dataset.i;setTab('board');sched('pipe','board')};
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)setTab(b.dataset.t)};
$('tabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const i=TABS.findIndex(([k])=>k===S.tab),n=(i+(e.key==='ArrowRight'?1:-1)+TABS.length)%TABS.length;setTab(TABS[n][0],true)});
$('strip').onclick=e=>{const b=e.target.closest('[data-id]');if(b)select(b.dataset.id,true)};
$('board').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;select(b.dataset.id,true);if(b.dataset.doc)openDoc(b.dataset.doc)};
$('room').onclick=e=>{const b=e.target.closest('[data-doc]');if(b)openDoc(b.dataset.doc)};
$('iWork').onclick=e=>{const b=e.target.closest('[data-doc]');if(b)openDoc(b.dataset.doc)};
function showPack(id){closeDoc();S.kq=skName(id);S.kd='all';$('kq').value=S.kq;setTab('know');setTimeout(()=>{const el=$('k-'+id);if(el){el.querySelector('details').open=true;el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})}},60)}
$('iKn').onclick=e=>{const b=e.target.closest('[data-k]');if(b)showPack(b.dataset.k)};
$('rKn').onclick=e=>{const b=e.target.closest('[data-k]');if(b)showPack(b.dataset.k)};
$('kq').addEventListener('input',e=>{S.kq=e.target.value;RENDER.know()});
$('kfil').onclick=e=>{const b=e.target.closest('[data-kd]');if(b){S.kd=b.dataset.kd;RENDER.know()}};
$('pside').addEventListener('click',e=>{const v=e.target.closest('[data-v]');if(v){S.prodSel=v.dataset.v;S.prodPin=true;sched('prod');return}
  if(e.target.id==='pDl'){const d=V&&V.docs[S.prodSel];if(d)saveFile(`${slug(V.name)}-${slug(d.title)}.html`,d.body,e.target)}
  if(e.target.id==='pOpen'&&S.prodSel)openDoc(S.prodSel)});
$('pside').addEventListener('submit',e=>{e.preventDefault();const v=$('pIn').value.trim();if(!v||!V||!S.prodSel)return;$('pIn').value='';reviseDoc(S.prodSel,v)});
$('roomCopy').onclick=async()=>{try{await navigator.clipboard.writeText(roomMd());flash($('roomCopy'),'Copied')}catch(_){flash($('roomCopy'),'Copy blocked')}};
$('roomDl').onclick=()=>V&&saveFile(`${slug(V.name)}-data-room.md`,roomMd(),$('roomDl'));
$('evForm').addEventListener('submit',e=>{e.preventDefault();if(!V)return;const note=$('evNote').value.trim();if(!note){$('evNote').focus();return}
  V.evidence.unshift({id:'e'+Date.now().toString(36),type:$('evType').value,value:$('evVal').value.trim().slice(0,24),note:note.slice(0,400),at:Date.now()});
  $('evNote').value='';$('evVal').value='';log('atlas',`logged your evidence: ${clip(note,70)}`);saveMeta();sched('score','stats','tabs','gate')});
$('evl').onclick=e=>{const b=e.target.closest('[data-ev]');if(!b||!V)return;V.evidence=V.evidence.filter(x=>x.id!==b.dataset.ev);saveMeta();sched('score','stats','tabs')};
$('chatForm').addEventListener('submit',e=>{e.preventDefault();const v=$('chatIn').value.trim();if(!v)return;$('chatIn').value='';chat(AGM[sel],v)});

/* ---------- boot ---------- */
function startDemo(){
  if(!DEMO||(V&&!V.demo))return;
  const now=Date.now();
  V={id:'demo',name:DEMO.name,autoName:false,idea:DEMO.idea,goal:DEMO.goal,model:DEMO.model,market:DEMO.market,mode:'venture',client:'',pilot:'auto',brain:'balanced',stage:0,phase:'idle',gates:{},facts:[],kpis:[],evidence:[],docs:{},product:[],progress:{},notes:{},runs:{},created:now,updated:now,elapsed:0,demo:true};
  log('atlas','is running the demo venture');schedAll();runVenture();
}
AG.forEach(a=>{a._st=stateOf(a);tagClass(a)});
$('idea').value=PRESETS[0][1];$('goal').value=PRESETS[0][2];$('model').value=PRESETS[0][3];$('market').value=PRESETS[0][4];
schedAll();
requestAnimationFrame(frame);
const use=n=>{try{return window.claude&&window.claude.use?Promise.resolve(window.claude.use(n)).catch(()=>null):Promise.resolve(null)}catch(_){return Promise.resolve(null)}};
use('sample').then(s=>{sample=s||null;schedAll()});
use('downloads').then(d=>{downloads=d||null});
const storeP=initStore();
Promise.race([storeP,sleep(2500)]).then(()=>sleep(400)).then(()=>{if(V)return;if(S.list.length)openVenture(S.list[0].id);else startDemo()});
}
