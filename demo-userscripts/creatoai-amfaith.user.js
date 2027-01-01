// ==UserScript==
// @name         CreatoAI™ live demo – American Faith Academy (behavior engine)
// @namespace    creatotech
// @version      1.0
// @description  Demo of CreatoAI™ adapting amfaith.com to real visitor behavior (family interest, scroll attention, hover, clicks, page visits, form focus, exit intent, dwell)
// @match        https://amfaith.com/*
// @match        https://www.amfaith.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(()=>{
if(window.__creatoai){window.__creatoai.destroy();}
const SS=window.sessionStorage,KEY='caf1';
const path=(location.pathname.replace(/\/+$/,'')||'/');
const isHome=path==='/';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const safe=f=>{try{f();}catch(e){console.warn('CreatoAI',e);}};
const MEET='/information-meeting',ASK='/contact#form';
const D=()=>({sig:{scroll:0,secs:0,pages:0,views:0,looks:0,clicks:0,exits:0},int:{},sc:{soar:0,pace:0,flex:0,military:0,college:0,career:0,curious:0},log:[],pg:[],vp:[],acts:0,off:false,hud:true,lastExit:0});
let M;try{M=Object.assign(D(),JSON.parse(SS.getItem(KEY)||'{}'));}catch(e){M=D();}
const save=()=>{try{SS.setItem(KEY,JSON.stringify(M));}catch(e){}};
M.sig.scroll=0;if(!M.pg.includes(path))M.pg.push(path);M.sig.pages=M.pg.length;
const SV={
 soarmath:{t:'SOAR Math',d:'$69/month for Grades 3\u201312. Start anytime. Month-to-month.',href:'/soar-math',w:{soar:3}},
 soarla:{t:'SOAR Language Arts',d:'$69/month for Grades 3\u201312. Personalized, mastery-paced.',href:'/soar-language-arts',w:{soar:3}},
 soar:{t:'SOAR Essentials',d:'Math + Language Arts together, $99/month for Grades 3\u201312.',href:'/soar-essentials',w:{soar:3,pace:1}},
 pace:{t:'A Personal, Mastery-Paced Model',d:'Some students need more time. Others need greater challenge. AFA meets them at their actual level.',href:'/unique-learning-needs',w:{pace:3}},
 flex:{t:'Families Needing Flexibility',d:'Travel teams, ministry rhythms, family business, farm life. The school adjusts.',href:'/families-needing-flexibility',w:{flex:3}},
 iron:{t:'Iron Academy',d:'For student-athletes: classical Christian education around training, competition and travel.',href:'/iron-academy/',w:{flex:3}},
 military:{t:'Military & Mobile Families',d:'Same curriculum and same standards, regardless of base, deployment or postal code.',href:'/military-and-mobile',w:{military:3}},
 college:{t:'College-Bound Students',d:'Rigorous formation that turns out students universities want.',href:'/college-bound',w:{college:3}},
 ctrack:{t:'College Track',d:'Built for the student headed to a four-year university.',href:'/college-track',w:{college:3}},
 career:{t:'Career-Focused Students',d:'Trade pathways and real-world certifications for kids made to build things.',href:'/career-focused',w:{career:3}},
 trade:{t:'Trade Programs',d:'Classical formation plus certifications plus apprenticeship pathways.',href:'/trade',w:{career:3}},
 curious:{t:'Families Who Love to Learn',d:'Curious kids whose questions outrun the standard curriculum.',href:'/families-who-love-to-learn',w:{curious:3}},
 tuition:{t:'Tuition',d:'K\u20132 is 10 payments of $226. Grades 3\u201312 is 12 payments of $250.',href:'/tuition',w:{military:.4,flex:.4,college:.4,career:.4,curious:.4,pace:.4}},
 day:{t:'Explore a School Day',d:'See how a student\u2019s day is organized, and what parents can see.',href:'/experience',w:{military:.3,flex:.3}},
 quote:{t:'Information Meeting',d:'A free 60-minute virtual meeting. Ask the hard questions. No pressure.',href:MEET,w:{}}
};
const K2='K\u20132: $2,260/year',G3='Grades 3\u201312: $3,000/year';
const PS={
 explorer:{label:'Exploring',accent:'#e5b94e',fg:'#01202f'},
 soar:{label:'Math & language arts',accent:'#f2c14e',fg:'#01202f',bar:'Help with math or language arts, $69/month each. Both for $99.',link:'Start SOAR',
  h1:'You don\u2019t have to change schools <em>to change the experience.</em>',sub:'Personalized, Socratic Math and Language Arts instruction for students in Grades 3\u201312. SOAR asks your child to explain their thinking, finds where understanding breaks down, and teaches what they need.',tag:'SOAR Math $69/month. Language Arts $69/month. Both for $99/month.',cta:'See how SOAR works',href:'/soar',
  band:{h:'Other programs adapt the practice. SOAR adapts the teaching.',s:'Keep your current school. Add personalized instruction in the subject your child needs, for Grades 3\u201312.',big:'$69',unit:'per month, per subject',lab:'SOAR Math or Language Arts',chips:['Start anytime','Month-to-month','Grades 3\u201312','Both subjects $99']},
  go:['Start SOAR','/soar'],secs:['soar-push','begin','for-your-family'],card:'/soar',nav:['/programs'],sticky:'Start SOAR from $69/month',exit:{h:'School isn\u2019t clicking in one subject?',s:'SOAR Math or Language Arts is $69/month, and both together are $99/month. Start anytime, month-to-month.'}},
 pace:{label:'Wants a personal pace',accent:'#9fd6c2',fg:'#06281f',bar:'More time, or more challenge? AFA meets students at their actual level.',link:'See how',
  h1:'Some students need more time. <em>Others need greater challenge.</em>',sub:'AFA\u2019s personalized, mastery-paced model gives students room to work from their actual level, inside a classical Christian education.',tag:'Complete education from $226/month.',cta:'See how it works',href:'/unique-learning-needs',
  band:{h:'School that meets your child at their actual level.',s:'A personalized, mastery-paced model for students who need more time, and for students who need more challenge.',big:'Mastery',unit:'paced, not calendar paced',lab:'Personalized learning',chips:['K\u201312+','Mastery-paced',K2,G3]},
  go:['Join a free information meeting',MEET],secs:['for-your-family','soar-push','morning'],card:'/unique-learning-needs',nav:['/programs','/experience'],sticky:'Talk through your child\u2019s needs',exit:{h:'Wondering if AFA fits your child?',s:'Bring your questions to a free 60-minute virtual information meeting. No pressure.'}},
 flex:{label:'Athlete or busy family',accent:'#f0a35e',fg:'#2b1300',bar:'Travel teams, ministry, family business, farm life. The school adjusts.',link:'See flexibility',
  h1:'Academics that fit <em>a real family.</em>',sub:'Travel sports, ministry rhythms, family business, farm life. The school adjusts. Student-athletes can look at Iron Academy, built around training, competition and travel.',tag:'Complete education from $226/month.',cta:'See how it flexes',href:'/families-needing-flexibility',
  band:{h:'Your season is full. School can travel with it.',s:'Iron Academy helps dedicated student-athletes pursue a fully online classical Christian education around training, competition and travel.',big:'Online',unit:'classical Christian education',lab:'Iron Academy',chips:['Travel teams','Ministry rhythms','Family business','Farm life']},
  go:['Explore Iron Academy','/iron-academy/'],secs:['iron-academy-feature','for-your-family','morning'],card:'/families-needing-flexibility',nav:['/iron-academy','/experience'],sticky:'See a flexible school week',exit:{h:'Juggling a full schedule?',s:'See how AFA fits around travel, training and family life at a free 60-minute virtual information meeting.'}},
 military:{label:'Military / mobile family',accent:'#a9c7e8',fg:'#061c33',bar:'Moving again? Same curriculum and same standards, wherever you\u2019re based.',link:'For military families',
  h1:'A school that <em>moves with you.</em>',sub:'Same curriculum, same standards, same rhythm of faithful learning \u2014 regardless of base, deployment, or postal code.',tag:'Complete education from $226/month.',cta:'See military & mobile',href:'/military-and-mobile',
  band:{h:'New base. Same school.',s:'Your address can change. The curriculum, the standards and the daily rhythm of learning do not.',big:'1 school',unit:'wherever you\u2019re stationed',lab:'Military & mobile families',chips:['Same curriculum','Same standards',K2,G3]},
  go:['Join a free information meeting',MEET],secs:['for-your-family','morning','begin'],card:'/military-and-mobile',nav:['/admissions','/experience'],sticky:'Plan your next move with us',exit:{h:'PCS or a move coming up?',s:'Ask how AFA moves with your family at a free 60-minute virtual information meeting. No pressure.'}},
 college:{label:'College-bound family',accent:'#e6b0c2',fg:'#3a0a1d',bar:'College-bound? Strong on the page. Stronger in person.',link:'See college-bound',
  h1:'Rigorous formation that turns out <em>students universities want.</em>',sub:'Strong on the page. Stronger in person. The work is rigorous, the writing is real, and the thinking is sharp.',tag:'Grades 3\u201312: $250/month, 12 payments.',cta:'See the college track',href:'/college-track',
  band:{h:'Universities can spot an AFA graduate.',s:'A college track built for the student headed to a four-year university, rooted in something deeper than admissions.',big:'College',unit:'track',lab:'Headed to a university',chips:['Rigorous work','Real writing','Classical formation',G3]},
  go:['See the college track','/college-track'],secs:['for-your-family','pillars','begin'],card:'/college-bound',nav:['/programs','/admissions'],sticky:'Plan the college path',exit:{h:'Planning ahead for college?',s:'Ask about the college track at a free 60-minute virtual information meeting. No pressure.'}},
 career:{label:'Career / trades family',accent:'#d6c08a',fg:'#2a2005',bar:'Made to build things? Trade pathways and real-world certifications.',link:'See trade programs',
  h1:'For the kid God made <em>to build things.</em>',sub:'Trade pathways. Real-world certifications. The same classical foundation as our college track. The same dignity.',tag:'Grades 3\u201312: $250/month, 12 payments.',cta:'See trade programs',href:'/trade',
  band:{h:'Some kids are made to build things. We honor that.',s:'Classical formation plus real-world certifications plus apprenticeship pathways.',big:'Trade',unit:'pathways',lab:'Hands, heart and head',chips:['Real-world certifications','Apprenticeship pathways','Classical foundation',G3]},
  go:['See trade programs','/trade'],secs:['for-your-family','rhythm','begin'],card:'/career-focused',nav:['/programs','/admissions'],sticky:'Explore the trade path',exit:{h:'Is your child a builder?',s:'Ask about trade pathways and certifications at a free 60-minute virtual information meeting. No pressure.'}},
 curious:{label:'Loves to learn',accent:'#c9b8ea',fg:'#1d1038',bar:'Questions that outrun the curriculum? We feed them.',link:'See how',
  h1:'We feed curious kids, <em>then make them hungrier.</em>',sub:'For curious kids whose questions outrun the standard curriculum, and the family whose dinner-table conversations are the best part of the day.',tag:'Complete education from $226/month.',cta:'See if this is you',href:'/families-who-love-to-learn',
  band:{h:'Formation over information.',s:'The classical trivium of grammar, logic and rhetoric follows how children actually grow.',big:'Classical',unit:'grammar, logic, rhetoric',lab:'For curious kids',chips:['K\u201312+','Classical trivium',K2,G3]},
  go:['Join a free information meeting',MEET],secs:['for-your-family','conviction','pillars'],card:'/families-who-love-to-learn',nav:['/about','/programs'],sticky:'Feed their curiosity',exit:{h:'Got a kid full of questions?',s:'Bring yours too. Join a free 60-minute virtual information meeting. No pressure.'}}
};
const total=()=>M.sig.views+M.sig.clicks+M.sig.exits+(M.sig.scroll>30?1:0);
function persona(){
 const e=Object.entries(M.sc).sort((a,b)=>b[1]-a[1]);const k=e[0][0],v=e[0][1];
 if(v>=2)return{k,conf:Math.min(96,Math.round(40+v*8))};
 return{k:'explorer',conf:Math.min(35,8+total()*5)};
}
const pathSv={'/information-meeting':'quote','/contact':'quote','/admissions':'quote','/soar':'soar','/apply-soar-essentials':'soar'};Object.keys(SV).forEach(k=>{pathSv[SV[k].href.replace(/\/+$/,'')]=k;});
const curSv=pathSv[path]||null;
function svOf(a){
 if(a.host!==location.host)return null;
 return pathSv[a.pathname.replace(/\/+$/,'')]||null;
}
function rank(n){
 const p=persona().k;
 return Object.keys(SV).filter(k=>k!==curSv&&k!=='quote').map((k,i)=>({k,s:Math.min(4,M.int[k]||0)+((SV[k].w[p]||0)*4)-i*0.01})).sort((a,b)=>b.s-a.s).slice(0,n-1).map(x=>x.k).concat(['quote']);
}
const reason=k=>{const p=persona().k;if(k==='quote')return 'Talk to a person';return (M.int[k]||0)>0?'You showed interest':(SV[k].w[p]>=1?'Best match':'Also offered');};
const css=document.createElement('style');css.id='ca-css';
css.textContent=`
#ca-hud{position:fixed;right:12px;top:12px;width:300px;max-height:calc(100vh - 24px);overflow:auto;background:#01202f;color:#fbf7f1;border-radius:10px;font:12px/1.45 Arial,sans-serif;z-index:2147483000;box-shadow:0 10px 40px rgba(0,0,0,.5);border:1px solid #1f5473;text-align:left}
#ca-hud.min .bd{display:none}
#ca-hud .hh{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;background:#01304a;border-radius:10px 10px 0 0;position:sticky;top:0;z-index:2}
#ca-hud.min .hh{border-radius:10px}
#ca-hud .dot{width:8px;height:8px;border-radius:50%;background:#e5b94e;animation:cap 1.6s infinite}
#ca-hud .hh b{font-size:13px}#ca-hud .hh span{color:#a8c3d3;font-size:10px;letter-spacing:.06em;text-transform:uppercase;margin-left:auto}
#ca-hud .bd{padding:10px 12px 12px}
#ca-hud .big{display:block;width:100%;background:#e5b94e;color:#01202f;border:0;border-radius:6px;padding:10px;margin-bottom:10px;font:700 12px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
#ca-hud .seg{display:flex;border:1px solid #1f5473;border-radius:6px;overflow:hidden;margin-bottom:10px}
#ca-hud .seg button{flex:1;background:transparent;color:#a8c3d3;border:0;padding:8px 4px;font:700 11px Arial,sans-serif;cursor:pointer;letter-spacing:.05em;text-transform:uppercase}
#ca-hud .seg button.on{background:#e5b94e;color:#01202f}
#ca-hud .lb{font:700 10px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#86a9bd;margin:10px 0 4px}
#ca-hud .pers{font-size:16px;font-weight:700;display:flex;justify-content:space-between;align-items:baseline}
#ca-hud .pers i{font-style:normal;color:#e5b94e;font-size:13px}
#ca-hud .cb{height:6px;background:#0d4362;border-radius:3px;margin-top:6px;overflow:hidden}
#ca-hud .cb span{display:block;height:100%;background:var(--ca,#e5b94e);transition:width .5s}
#ca-hud .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
#ca-hud .gr div{background:#062c41;border-radius:5px;padding:5px 4px;text-align:center}
#ca-hud .gr b{display:block;font-size:14px;color:#fff}#ca-hud .gr small{color:#86a9bd;font-size:9px;text-transform:uppercase;letter-spacing:.02em}
#ca-hud .ib{display:flex;align-items:center;gap:6px;margin:3px 0}#ca-hud .ib em{width:112px;font-style:normal;color:#cfdfe8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ca-hud .ib span{flex:1;height:6px;background:#0d4362;border-radius:3px;overflow:hidden}#ca-hud .ib span i{display:block;height:100%;background:#e5b94e}
#ca-hud ul{list-style:none;margin:0;padding:0}
#ca-hud .fd li{padding:5px 0;border-bottom:1px solid #0d3a54;color:#dfeaf0;font-size:11px}#ca-hud .fd li small{color:#7d9fb2;margin-right:6px;font-family:ui-monospace,Menlo,monospace}
#ca-hud .fd li:first-child{color:#fff}
#ca-hud .nb{background:#062c41;border-radius:6px;padding:8px 10px;border-left:3px solid var(--ca,#e5b94e)}
#ca-hud .nb b{color:#fff;font-size:13px;display:block}#ca-hud .nb small{color:#a8c3d3}
#ca-hud .imp{background:#062c41;border-radius:6px;padding:8px 10px;margin-top:10px}
#ca-hud .imp b{font-size:15px;color:#e5b94e}#ca-hud .imp small{display:block;color:#7d9fb2;font-size:10px;margin-top:2px}
#ca-hud .tr li{color:#a8c3d3;padding:1px 0}#ca-hud .tr li.ok{color:#e5b94e}
#ca-hud .sm{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:6px}
#ca-hud .sm button{background:#062c41;color:#dfeaf0;border:1px solid #1f5473;border-radius:5px;padding:6px 2px;font:600 10px Arial,sans-serif;cursor:pointer}
#ca-hud .sm button:hover{border-color:#e5b94e}
.ca-off .ca-x:not(.ca-keep){display:none!important}
.ca-flash{outline:3px solid #e5b94e;outline-offset:-3px;animation:caf 2.6s ease-out}
@keyframes caf{0%{outline-color:#e5b94e;box-shadow:inset 0 0 0 9999px rgba(229,185,78,.22)}100%{outline-color:transparent;box-shadow:inset 0 0 0 9999px rgba(229,185,78,0)}}
.ca-ftag{position:absolute;top:10px;left:10px;z-index:30;background:#e5b94e;color:#01202f;font:700 11px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:6px 10px;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,.3);pointer-events:none}
.ca-pill{display:inline-block;margin-left:7px;background:var(--cap,#e5b94e);color:#111;font:700 9px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:3px 6px;border-radius:3px;vertical-align:middle;animation:cap 1.8s 3}
.ca-best{position:absolute;top:-12px;left:16px;z-index:5;background:var(--cap,#e5b94e);color:#111;font:700 11px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:5px 11px;border-radius:3px;box-shadow:0 4px 12px rgba(0,0,0,.25)}
#ca-rail{display:block;padding:44px 24px 48px;background:#f3ece0;font-family:Arial,sans-serif;text-align:left}
#ca-rail .rh{max-width:1080px;margin:0 auto 18px;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px}
#ca-rail .rh b{font-size:28px;color:#222;font-weight:700}
#ca-rail .rh span{color:#666;font-size:13px}
#ca-rail .rg{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.ca-card{display:flex;flex-direction:column;background:#fff;border:1px solid #d8dde2;border-top:5px solid var(--ca,#b08a3e);text-decoration:none;color:#333;transition:transform .2s,box-shadow .2s;border-radius:4px}
.ca-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.14)}
.ca-card .n{padding:16px 16px 0;font-size:18px;line-height:1.25;font-weight:700;color:#1b1b1b}
.ca-card .d{padding:8px 16px 0;font-size:13px;line-height:1.5;color:#555;flex:1}
.ca-card .why{margin:12px 16px 16px;align-self:flex-start;background:var(--ca,#a31621);color:var(--fg,#fff);font:700 10px Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;padding:5px 9px;border-radius:2px}
#ca-cta{position:fixed;left:20px;bottom:20px;z-index:2147482400;background:var(--ca);color:var(--fg);text-decoration:none;font-family:Arial,sans-serif;padding:11px 20px 12px;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,.45)}
#ca-cta small{display:block;font:700 9px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
#ca-cta b{font-size:16px;letter-spacing:.02em}
#ca-cta.pulse{animation:cpulse 1s 3}
@keyframes cpulse{0%{box-shadow:0 0 0 0 var(--ca)}100%{box-shadow:0 0 0 22px transparent}}
#ca-nudge{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);width:min(520px,90vw);background:#111;border:2px solid var(--ca);color:#fff;font-family:Arial,sans-serif;padding:14px 18px;z-index:2147482500;box-shadow:0 12px 40px rgba(0,0,0,.5);text-align:left}
#ca-nudge b{display:block;font:700 10px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ca);margin-bottom:4px}
#ca-nudge a{color:var(--ca);font-weight:700}
#ca-toast{position:fixed;top:14px;left:calc(50% - 150px);transform:translateX(-50%) translateY(-90px);background:#01202f;color:#fff;border:1px solid #e5b94e;font:600 13px Arial,sans-serif;padding:10px 16px;border-radius:30px;z-index:2147483002;transition:transform .35s;max-width:560px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
#ca-toast.on{transform:translateX(-50%) translateY(0)}#ca-toast i{color:#e5b94e;font-style:normal;margin-right:6px}
#ca-modal{position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:2147483003;display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif}
#ca-modal .c{background:#111;max-width:480px;width:90%;padding:32px 30px;text-align:center;border-top:6px solid var(--ca);color:#fff}
#ca-modal .tg{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#aaa}
#ca-modal h3{font:700 28px/1.15 Arial,sans-serif;margin:10px 0;color:var(--ca);padding:0}
#ca-modal p{color:#ddd;font-size:16px;line-height:1.5;margin:0 0 20px}
#ca-modal .go{display:inline-block;background:var(--ca);color:var(--fg);padding:14px 26px;text-decoration:none;font-weight:700;font-size:14px;border-radius:3px;margin:0 4px 6px}
#ca-modal .go.alt{background:transparent;color:var(--ca);border:2px solid var(--ca);padding:12px 24px}
#ca-modal .no{display:block;margin:12px auto 0;background:none;border:0;color:#999;cursor:pointer;font-size:12px}
@keyframes cap{50%{opacity:.35}}
html.ca-dock body{margin-right:312px}
@media(max-width:900px){#ca-hud{width:240px}#ca-rail .rg{grid-template-columns:repeat(2,1fr)}}

#ca-band{display:block;background:#01304a;border-top:3px solid var(--ca);border-bottom:3px solid var(--ca);color:#fff;padding:34px 24px;animation:capop .5s}
@keyframes capop{from{opacity:0;transform:translateY(16px)}}
#ca-band .bw{max-width:1080px;margin:0 auto;display:flex;gap:34px;align-items:center;flex-wrap:wrap;text-align:left}
#ca-band .bp{flex:0 0 220px;text-align:center;border:2px solid var(--ca);padding:18px 14px;border-radius:6px}
#ca-band .bp small{display:block;font:700 11px Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--ca)}
#ca-band .bp b{display:block;font:700 40px/1.1 ivypresto-headline,Georgia,serif;color:#fff;margin:6px 0 2px}
#ca-band .bp span{font:13px Arial,sans-serif;color:#ddd}
#ca-band .bt{flex:1;min-width:280px}
#ca-band .tg{font:700 11px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ca)}
#ca-band h2{font:700 clamp(26px,3vw,38px)/1.12 ivypresto-headline,Georgia,serif;color:var(--ca);margin:8px 0 8px;padding:0}
#ca-band p{font:16px/1.5 Arial,sans-serif;margin:0 0 10px;color:#eee;padding:0}
#ca-band .ch span{display:inline-block;border:1px solid var(--ca);color:var(--ca);padding:4px 10px;margin:3px 6px 3px 0;font:700 12px Arial,sans-serif;letter-spacing:.04em}
#ca-band .go{display:inline-block;margin:12px 10px 0 0;background:var(--ca);color:var(--fg);padding:13px 24px;font:700 14px Arial,sans-serif;letter-spacing:.06em;text-decoration:none;border-radius:3px}
#ca-band .go.alt{background:transparent;color:var(--ca);border:2px solid var(--ca);padding:11px 22px}
#ca-band{position:relative;z-index:2}#ca-rail{position:relative;z-index:2}
#ca-hud,#ca-hud *{box-sizing:border-box}
#ca-band .bp b.lg{font-size:32px}
#ca-rail .rh b{font-family:ivypresto-headline,Georgia,serif;font-size:34px;color:#01304a}
.ca-best{position:absolute!important;top:16px!important;left:auto!important;right:16px!important;bottom:auto!important;width:auto!important;margin:0!important}
#ca-hud{max-height:calc(100vh - 100px)}
.ca-ftag{position:absolute!important;width:auto!important;top:-13px!important}
.ca-hotcard .ca-ftag{top:auto!important;bottom:12px!important;left:20px!important}
.header-nav-links a{position:relative}.header-nav-links .ca-pill{position:absolute;top:-17px;left:50%;transform:translateX(-50%);margin:0;line-height:1;white-space:nowrap}
.ca-hotcard{box-shadow:inset 0 0 0 4px var(--cap)!important}
#ca-band .tl{display:inline-block;margin-left:6px;color:#ddd;font:14px Arial,sans-serif}
`;
document.head.appendChild(css);
const nodes=[css],rm=[];let timers=[];
const L=(t,f,o,target=document)=>{target.addEventListener(t,f,o);rm.push(()=>target.removeEventListener(t,f,o));};
let booting=true,toastEl,toastT;
function say(m){
 if(!toastEl){toastEl=document.createElement('div');toastEl.id='ca-toast';toastEl.className='ca-x';document.body.appendChild(toastEl);nodes.push(toastEl);}
 toastEl.innerHTML='<i>\u25CF</i>'+esc(m);toastEl.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('on'),3400);
}
function flash(el,label){
 if(!el)return;
 el.classList.remove('ca-flash');void el.offsetWidth;el.classList.add('ca-flash');
 if(getComputedStyle(el).position==='static')el.style.position='relative';
 const t=document.createElement('div');t.className='ca-ftag ca-x';t.textContent=label||'CreatoAI\u2122 adapted this';el.appendChild(t);
 setTimeout(()=>{t.remove();el.classList.remove('ca-flash');},2800);
}
function act(m,toast){
 if(booting)return;
 M.log.unshift({t:Date.now(),m});M.log=M.log.slice(0,30);M.acts=(M.acts||0)+1;save();if(toast)say(m);
}
const hudEl=document.createElement('div');hudEl.id='ca-hud';hudEl.className='ca-x ca-keep';document.body.appendChild(hudEl);nodes.push(hudEl);
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const clock=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0');};
function hud(){
 const p=persona(),P=PS[p.k],g=M.sig;
 hudEl.style.setProperty('--ca',P.accent);hudEl.classList.toggle('min',!M.hud);document.documentElement.classList.toggle('ca-dock',!!M.hud);
 const top=Object.entries(M.int).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const mx=Math.max(1,...top.map(e=>e[1]));
 const best=rank(2)[0],up=Math.min(.65,(M.acts||0)*.06),a0=2.0,a1=a0*(1+up);
 const chk=(ok,t)=>`<li class="${ok?'ok':''}">${ok?'\u2713':'\u25CB'} ${t}</li>`;
 hudEl.innerHTML=`<div class="hh" data-a="min"><div class="dot"></div><b>CreatoAI\u2122</b><span>${M.hud?'live visitor read \u25BE':'open \u25B8'}</span></div>
 <div class="bd">
 <button class="big" data-a="play">\u25B6 Play a demo visitor</button>
 <div class="seg"><button data-a="off" class="${M.off?'on':''}">Static site</button><button data-a="on" class="${M.off?'':'on'}">CreatoAI\u2122 on</button></div>
 <div class="lb">Who is this visitor?</div>
 <div class="pers"><span>${esc(P.label)}</span><i>${p.k==='explorer'?'learning\u2026':p.conf+'% sure'}</i></div>
 <div class="cb"><span style="width:${p.conf}%"></span></div>
 <div class="lb">Best offer for them right now</div>
 <div class="nb"><b>${esc(SV[best].t)}</b><small>${esc(SV[best].d)}</small></div>
 <div class="lb">Live behavior (measured)</div>
 <div class="gr"><div><b id="ca-sc">${g.scroll}%</b><small>scroll</small></div><div><b id="ca-secs">${fmt(g.secs)}</b><small>time</small></div><div><b>${g.pages}</b><small>pages</small></div><div><b>${g.views}</b><small>interests</small></div><div><b>${g.looks}</b><small>link looks</small></div><div><b>${g.clicks}</b><small>clicks</small></div><div><b>${g.exits}</b><small>exit tries</small></div><div><b>${M.acts||0}</b><small>changes</small></div></div>
 <div class="lb">Interests learned</div>
 ${top.length?top.map(e=>`<div class="ib"><em>${esc(SV[e[0]].t.split(' ').slice(0,3).join(' '))}</em><span><i style="width:${Math.round(e[1]/mx*100)}%"></i></span></div>`).join(''):'<div style="color:#7d9fb2">none yet</div>'}
 <div class="lb">What CreatoAI\u2122 just did</div>
 <ul class="fd">${M.log.length?M.log.slice(0,5).map(l=>`<li><small>${clock(l.t)}</small>${esc(l.m)}</li>`).join(''):'<li style="color:#7d9fb2">Nothing yet. Interact with the page.</li>'}</ul>
 <div class="imp"><div class="lb" style="margin-top:0">Visit-to-inquiry likelihood</div><b>${a0.toFixed(1)}% \u2192 ${a1.toFixed(1)}%</b><small>Illustrative model for demo purposes. Not a measured result.</small></div>
 <div class="lb">Try it</div>
 <ul class="tr">${chk(g.scroll>=30,'Scroll down the page')}${chk(g.looks>=1,'Hover a family type or program for a second')}${chk(g.pages>=2,'Open Military, College or SOAR')}${chk(g.exits>=1,'Move the mouse up and out of the window')}${chk(g.clicks>=1,'Click a program or Information Meeting')}</ul>
 <div class="lb">Demo controls</div>
 <div class="sm"><button data-a="soar">SOAR help</button><button data-a="pace">Own pace</button><button data-a="flex">Athlete</button><button data-a="military">Military</button><button data-a="college">College</button><button data-a="career">Trades</button><button data-a="curious">Curious</button><button data-a="exit">Exit intent</button><button data-a="reset">Reset visitor</button><button data-a="quit" style="grid-column:span 3">Remove demo</button></div>
 </div>`;
}
let S=[],hero=null,foot=null,svc=null,orig=[],grids=[],band=null,railEl=null,ctaEl=null,nudgeEl=null;
let hs={},hso={},bar={},baro={};
let heroSig='',bandSig='',colSig='',railSig='',ctaSig='',pillSig='',secSig='';
const norm=p=>p.replace(/\/+$/,'');
function findAnchors(){
 S=[...document.querySelectorAll('body>section')].filter(x=>!x.id.startsWith('ca-'));
 hero=isHome?$('#hero'):S[0];foot=$('body>footer');
 bar={p:$('.promo-bar p'),a:$('.promo-bar-link')};
 if(bar.p&&bar.a)baro={p:bar.p.innerHTML,a:bar.a.innerHTML,h:bar.a.getAttribute('href')};else bar={};
 if(!isHome||!hero)return;
 orig=S;svc=$('#for-your-family');
 grids=['.families-grid','#begin .card-grid-inner'].map($).filter(Boolean).map(g=>({g,k:[...g.children]}));
 hs={h1:$('#hero h1'),sub:$('#hero .hero-sub'),tag:$('#hero .hero-tag'),cta:$('#hero .hero-cta .btn-primary')};
 Object.keys(hs).forEach(k=>{if(hs[k])hso[k]=hs[k].innerHTML;});if(hs.cta)hso.href=hs.cta.getAttribute('href');
}
function restoreHero(){
 Object.keys(hs).forEach(k=>{if(hs[k])hs[k].innerHTML=hso[k];});if(hs.cta)hs.cta.setAttribute('href',hso.href);
 if(bar.p){bar.p.innerHTML=baro.p;bar.a.innerHTML=baro.a;bar.a.setAttribute('href',baro.h);}
}
function applyHero(){
 const p=persona();
 if(M.off||p.k==='explorer'){if(heroSig){restoreHero();heroSig='';}return;}
 if(p.k===heroSig)return;heroSig=p.k;
 const P=PS[p.k];
 if(hs.h1)hs.h1.innerHTML=P.h1;if(hs.sub)hs.sub.textContent=P.sub;if(hs.tag)hs.tag.textContent=P.tag;
 if(hs.cta){hs.cta.innerHTML=esc(P.cta)+' <span class="arrow">\u2192</span>';hs.cta.setAttribute('href',P.href);}
 if(bar.p){bar.p.innerHTML='<strong>\u2605 '+esc(P.bar)+'</strong>';bar.a.innerHTML=esc(P.link)+' <span class="arrow">\u2192</span>';bar.a.setAttribute('href',P.href);}
 if(isHome&&hero){flash(hero.querySelector('.hero-inner')||hero,'CreatoAI\u2122 rewrote the hero');act('Rewrote the headline, offer and button for: '+P.label,false);}
}
function applyBand(){
 if(!hero)return;
 const p=persona();
 if(M.off||p.k==='explorer'){if(band)band.style.display='none';bandSig='';return;}
 const P=PS[p.k],B=P.band;
 if(!band){band=document.createElement('section');band.id='ca-band';band.className='ca-x';nodes.push(band);}
 if(band.previousElementSibling!==hero)hero.after(band);
 band.style.display='';band.style.setProperty('--ca',P.accent);band.style.setProperty('--fg',P.fg);
 if(p.k===bandSig)return;bandSig=p.k;
 const same=norm(P.go[1])===path,go=same?['Join a free information meeting',MEET]:P.go;
 const alt=go[1]===MEET?['Ask a question',ASK]:['Join a free information meeting',MEET];
 band.innerHTML=`<div class="bw"><div class="bp"><small>${esc(B.lab)}</small><b class="${B.big.length>5?'lg':''}">${esc(B.big)}</b><span>${esc(B.unit)}</span></div><div class="bt"><div class="tg">CreatoAI\u2122 \u00B7 personalized for: ${esc(P.label)}</div><h2>${esc(B.h)}</h2><p>${esc(B.s)}</p><div class="ch">${B.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div><a class="go" href="${go[1]}">${esc(go[0])}</a><a class="go alt" href="${alt[1]}">${esc(alt[0])}</a></div></div>`;
 band.style.animation='none';void band.offsetWidth;band.style.animation='';
 flash(band,'CreatoAI\u2122 added this for them');
}
function applyPills(){
 const p=persona();const sg=M.off?'off':p.k;if(sg===pillSig)return;pillSig=sg;
 document.querySelectorAll('.ca-pill').forEach(x=>x.remove());
 if(M.off||p.k==='explorer')return;
 const P=PS[p.k],seen={};
 document.querySelectorAll('.header-nav-links a').forEach(a=>{
  const h=norm(a.pathname);if(!P.nav.includes(h)||seen[h]||!a.offsetWidth)return;seen[h]=1;
  const s=document.createElement('span');s.className='ca-pill ca-x';s.style.setProperty('--cap',P.accent);s.textContent='\u2605 for you';a.appendChild(s);
 });
}
function applyCta(){
 const p=persona();
 if(M.off||p.k==='explorer'){if(ctaEl)ctaEl.style.display='none';ctaSig='';return;}
 const P=PS[p.k];
 if(!ctaEl){ctaEl=document.createElement('a');ctaEl.id='ca-cta';ctaEl.className='ca-x';document.body.appendChild(ctaEl);nodes.push(ctaEl);}
 ctaEl.style.display='';ctaEl.style.setProperty('--ca',P.accent);ctaEl.style.setProperty('--fg',P.fg);
 if(p.k===ctaSig)return;ctaSig=p.k;ctaEl.href=p.k==='soar'?'/soar':MEET;
 ctaEl.innerHTML=`<small>CreatoAI\u2122 suggests</small><b>${esc(P.sticky)} \u2192</b>`;
 ctaEl.classList.remove('pulse');void ctaEl.offsetWidth;ctaEl.classList.add('pulse');
}
function restoreCols(){
 grids.forEach(({g,k})=>k.forEach(c=>{g.appendChild(c);c.classList.remove('ca-hotcard');const b=c.querySelector('.ca-best');if(b)b.remove();}));
}
function applyCols(){
 if(!isHome||!grids.length)return;
 const p=persona();const sg=(M.off||p.k==='explorer')?'':p.k;
 if(sg===colSig)return;colSig=sg;
 restoreCols();if(!sg)return;
 const P=PS[p.k];let top=null;
 grids.forEach(({g,k})=>{const c=k.find(x=>x.pathname&&norm(x.pathname)===P.card);if(c){top=c;g.prepend(c);}});
 if(!top)return;
 top.classList.add('ca-hotcard');top.style.setProperty('--cap',P.accent);
 if(getComputedStyle(top).position==='static')top.style.position='relative';
 const b=document.createElement('div');b.className='ca-best ca-x';b.textContent='\u2605 Best match';top.appendChild(b);
 flash(top,'CreatoAI\u2122 moved this first');
}
function restoreSecs(){for(let i=1;i<orig.length;i++)orig[i-1].after(orig[i]);}
function applySecs(){
 if(!isHome||orig.length<8)return;
 const p=persona();const sg=(M.off||p.k==='explorer')?'':(p.conf>=60?p.k:'');
 if(sg===secSig)return;secSig=sg;
 restoreSecs();railSig='';if(band&&band.isConnected)hero.after(band);
 if(!sg)return;
 let a=(band&&band.isConnected)?band:hero;
 const first=PS[p.k].secs.map(id=>orig.find(x=>x.id===id)).filter(Boolean);
 first.concat(orig.slice(1).filter(x=>!first.includes(x))).forEach(x=>{a.after(x);a=x;});
 flash(first[0],'CreatoAI\u2122 moved this section up');
 act('Re-ordered the page for: '+PS[p.k].label,true);
}
function applyRail(){
 const p=persona();
 if(M.off)return;
 if(p.k==='explorer'&&total()<1)return;
 const list=rank(4),sg=p.k+list.join()+(isHome&&svc?'h':'i');
 if(sg===railSig&&railEl&&railEl.isConnected)return;
 const had=!!railEl&&railEl.isConnected;railSig=sg;
 if(!railEl){railEl=document.createElement('section');railEl.id='ca-rail';railEl.className='ca-x';nodes.push(railEl);}
 if(isHome&&svc)svc.after(railEl);else if(foot)foot.before(railEl);else document.body.appendChild(railEl);
 const P=PS[p.k];
 railEl.style.setProperty('--ca',p.k==='explorer'?'#e5b94e':P.accent);railEl.style.setProperty('--fg',P.fg);
 railEl.innerHTML=`<div class="rh"><b>Picked for you</b><span>CreatoAI\u2122 re-ranks these live as you browse</span></div><div class="rg">${list.map(k=>{const s=SV[k];return `<a class="ca-card" data-k="${k}" href="${esc(s.href)}"><div class="n">${esc(s.t)}</div><div class="d">${esc(s.d)}</div><span class="why">${esc(reason(k))}</span></a>`;}).join('')}</div>`;
 flash(railEl,had?'CreatoAI\u2122 re-ranked this row':'CreatoAI\u2122 added this row');
 act(had?'Re-ranked "Picked for you" from live behavior':'Added a "Picked for you" row from what you just did',true);
}
function render(){
 let kp=null,y0=0;
 if(isHome&&scrollY>200){kp=orig.find(x=>{const r=x.getBoundingClientRect();return r.top<=innerHeight/2&&r.bottom>=innerHeight/2;});if(kp)y0=kp.getBoundingClientRect().top;}
 render0();
 if(kp){const d=kp.getBoundingClientRect().top-y0;if(Math.abs(d)>1)window.scrollTo({top:scrollY+d,behavior:'instant'});}
}
function render0(){
 document.body.classList.toggle('ca-off',!!M.off);
 if(M.off){safe(()=>{restoreHero();heroSig='';restoreCols();colSig='';restoreSecs();secSig='';applyPills();});safe(hud);safe(fixHdr);return;}
 safe(applyHero);safe(applyBand);safe(applyPills);safe(applyCta);safe(applyCols);safe(applySecs);safe(applyRail);safe(hud);safe(fixHdr);save();
}
function track(k,w,how){
 if(!SV[k])return;
 const before=persona().k;
 if(k==='quote'){const t=persona();if(t.k!=='explorer')M.sc[t.k]+=2*w;M.int[k]=(M.int[k]||0)+w;}
 else{M.int[k]=(M.int[k]||0)+w;const W=SV[k].w;if(Object.values(W).some(x=>x>=1))Object.keys(M.sc).forEach(p=>{if(!W[p])M.sc[p]*=.7;});Object.entries(W).forEach(([p,x])=>M.sc[p]+=x*w);}
 M.sig.views++;
 act(how+' "'+SV[k].t+'"',false);
 const after=persona();
 if(after.k!==before&&nudgeEl)nudgeEl.remove();
 if(after.k!==before)act('Visitor read: '+PS[after.k].label+' ('+after.conf+'% sure)',true);
 render();
}
let hl=null,ht=0;
L('mouseover',e=>{
 if(M.off||!e.target.closest)return;
 const a=e.target.closest('a');
 if(a&&!a.closest('#ca-hud,#ca-modal')){if(a!==hl){hl=a;ht=Date.now();}}
});
L('mouseout',e=>{
 if(hl&&!(e.relatedTarget&&hl.contains(e.relatedTarget))){
  const a=hl,dt=Date.now()-ht;hl=null;
  if(dt>=500&&!M.off){const k=a.dataset&&a.dataset.k?a.dataset.k:svOf(a);if(k){M.sig.looks++;track(k,1,'Looked at');}}
 }
 if(!e.relatedTarget&&e.clientY<=0&&!M.off)exitIntent();
});
L('click',e=>{
 if(M.off||!e.target.closest)return;
 const a=e.target.closest('a');if(!a||a.closest('#ca-hud'))return;
 const k=a.dataset&&a.dataset.k?a.dataset.k:svOf(a);
 if(k){M.sig.clicks++;track(k,2,'Clicked');}
},true);
L('focusin',e=>{
 if(M.off||!e.target.closest||!e.target.closest('form'))return;
 if(M.formFocused)return;M.formFocused=1;M.sig.clicks++;track('quote',2,'Started typing in the');
});
let tick=0;
const iv=setInterval(()=>{if(document.hidden)return;M.sig.secs++;tick++;const el=$('#ca-secs');if(el)el.textContent=fmt(M.sig.secs);if(tick%5===0)save();},1000);
timers.push(iv);
const FX=['.promo-bar','#afa-header'];
function fixHdr(){FX.map($).filter(Boolean).forEach(h=>{const on=!!M.hud&&getComputedStyle(h).position==='fixed';on?h.style.setProperty('width','calc(100% - 312px)','important'):h.style.removeProperty('width');on?h.style.setProperty('right','auto','important'):h.style.removeProperty('right');});}
const onScroll=()=>{
 fixHdr();const d=document.documentElement,pct=Math.round(Math.min(100,((window.scrollY+window.innerHeight)/d.scrollHeight)*100));
 if(pct>M.sig.scroll){const prev=M.sig.scroll;M.sig.scroll=pct;const el=$('#ca-sc');if(el)el.textContent=pct+'%';if(prev<30&&pct>=30)render();}
};
L('scroll',onScroll,{passive:true},window);
function watchAttention(){
 if(!('IntersectionObserver' in window))return;
 const hs=[['#soar-push h2','soar'],['#iron-academy-feature h2','iron']].map(([q,k])=>({el:$(q),k})).filter(x=>x.el);
 const map=new Map(hs.map(x=>[x.el,x.k])),tm=new Map(),done=new Set();
 const io=new IntersectionObserver(es=>es.forEach(e=>{
  const k=map.get(e.target);
  if(e.isIntersecting){tm.set(e.target,setTimeout(()=>{if(!M.off&&!playing&&!done.has(k)){done.add(k);track(k,.5,'Spent time on');}},1800));}
  else clearTimeout(tm.get(e.target));
 }),{threshold:0.9});
 map.forEach((k,el)=>io.observe(el));
 rm.push(()=>io.disconnect());
}
function exitIntent(){
 if(Date.now()-M.lastExit<20000||$('#ca-modal'))return;
 M.lastExit=Date.now();M.sig.exits++;
 act('Exit intent detected: showing a personalized offer',true);render();
 const p=persona(),P=PS[p.k];
 const X=P.exit||{h:'What does your child need right now?',s:'Join a free 60-minute virtual information meeting. Ask the hard questions. No pressure.'};
 const m=document.createElement('div');m.id='ca-modal';m.className='ca-x';m.style.setProperty('--ca',P.accent);m.style.setProperty('--fg',P.fg);
 m.innerHTML=`<div class="c"><div class="tg">Exit intent \u00B7 personalized by CreatoAI\u2122</div><h3>${esc(X.h)}</h3><p>${esc(X.s)}</p>${p.k==='soar'?'<a class="go" href="/soar">See how SOAR works</a>':`<a class="go" href="${MEET}">Join an information meeting</a>`}<a class="go alt" href="${ASK}">Ask a question</a><button class="no">No thanks</button></div>`;
 document.body.appendChild(m);nodes.push(m);
 m.querySelector('.no').onclick=()=>m.remove();
 m.addEventListener('click',ev=>{if(ev.target===m)m.remove();});
}
function showNudge(){
 if(M.off||nudgeEl)return;
 const p=persona(),k=rank(2)[0],s=SV[k];
 nudgeEl=document.createElement('div');nudgeEl.id='ca-nudge';nudgeEl.className='ca-x';nudgeEl.style.setProperty('--ca',p.k==='explorer'?'#e5b94e':PS[p.k].accent);
 nudgeEl.innerHTML=`<b>Still deciding? CreatoAI\u2122 noticed.</b>${esc(s.t)}: ${esc(s.d)} <a href="${esc(s.href)}">Take a look</a>`;
 document.body.appendChild(nudgeEl);nodes.push(nudgeEl);
 act('Dwell on this page: nudged "'+s.t+'"',true);
 timers.push(setTimeout(()=>{if(nudgeEl)nudgeEl.remove();},14000));
}
let playing=false;
async function play(){
 if(playing)return;
 if(!isHome){SS.setItem('caf_autoplay','1');location.href='/';return;}
 playing=true;
 M=Object.assign(D(),{pg:[path],hud:true});M.sig.pages=1;
 heroSig=bandSig=colSig=railSig=ctaSig=pillSig=secSig='';
 if(railEl){railEl.remove();railEl=null;}
 restoreHero();restoreCols();restoreSecs();window.scrollTo(0,0);save();render();say('Demo visitor started. Watch the page.');
 await sleep(2000);if(svc)svc.scrollIntoView({behavior:'smooth',block:'start'});
 await sleep(4200);M.sig.looks++;track('military',1,'Looked at');
 await sleep(3800);window.scrollTo({top:0,behavior:'smooth'});
 await sleep(3800);if(band)band.scrollIntoView({behavior:'smooth',block:'center'});
 await sleep(3600);if(svc)svc.scrollIntoView({behavior:'smooth',block:'center'});
 await sleep(3600);M.sig.looks++;track('tuition',1,'Looked at');
 await sleep(1200);if(railEl)railEl.scrollIntoView({behavior:'smooth',block:'center'});
 await sleep(3600);window.scrollTo({top:0,behavior:'smooth'});
 await sleep(2200);M.lastExit=0;exitIntent();
 playing=false;
}
hudEl.addEventListener('click',e=>{
 const a=e.target.closest('[data-a]');if(!a)return;e.preventDefault();
 const k=a.dataset.a;
 if(k==='min'){M.hud=!M.hud;hud();fixHdr();save();}
 else if(k==='off'){M.off=true;save();render();}
 else if(k==='on'){M.off=false;heroSig=bandSig=colSig=railSig=ctaSig=pillSig=secSig='';save();render();}
 else if(PS[k]&&k!=='explorer'){M.sc[k]=Math.max(4,...Object.values(M.sc))+2;M.sig.views++;if(nudgeEl)nudgeEl.remove();act('Simulated visitor: '+PS[k].label,true);render();}
 else if(k==='exit'){M.lastExit=0;exitIntent();}
 else if(k==='play'){play();}
 else if(k==='reset'){M=Object.assign(D(),{pg:[path]});M.sig.pages=1;restoreHero();heroSig=bandSig=colSig=railSig=ctaSig=pillSig=secSig='';if(nudgeEl){nudgeEl.remove();}if(railEl){railEl.remove();railEl=null;}restoreCols();restoreSecs();const m=$('#ca-modal');if(m)m.remove();save();render();}
 else if(k==='quit'){window.__creatoai.destroy();}
});
safe(findAnchors);
const p0=persona().k;let opened=null;
if(curSv&&!M.vp.includes(path)){M.vp.push(path);opened=curSv;if(curSv==='quote'){const t=persona();if(t.k!=='explorer')M.sc[t.k]+=2;}else{const sv=SV[curSv];if(Object.values(sv.w).some(x=>x>=1))Object.keys(M.sc).forEach(p=>{if(!sv.w[p])M.sc[p]*=.5;});Object.entries(sv.w).forEach(([p,x])=>M.sc[p]+=x*3);}M.int[curSv]=(M.int[curSv]||0)+3;M.sig.views++;}
render();
safe(watchAttention);
timers.push(setTimeout(()=>{booting=false;if(opened){act('Opened "'+SV[opened].t+'"',false);const p=persona();if(p.k!==p0)act('Visitor read: '+PS[p.k].label+' ('+p.conf+'% sure)',true);else if(p.k!=='explorer')act('Carried "'+PS[p.k].label+'" onto this page',true);hud();}if(SS.getItem('caf_autoplay')){SS.removeItem('caf_autoplay');play();}},400));
timers.push(setTimeout(showNudge,9000));
onScroll();
window.__creatoai={destroy(){
 timers.forEach(t=>{clearTimeout(t);clearInterval(t);});rm.forEach(f=>f());
 M.off=true;
 safe(()=>{restoreHero();restoreCols();restoreSecs();});
 document.body.classList.remove('ca-off');document.documentElement.classList.remove('ca-dock');FX.map($).filter(Boolean).forEach(h=>['width','right'].forEach(p=>h.style.removeProperty(p)));document.querySelectorAll('.ca-flash').forEach(x=>x.classList.remove('ca-flash'));
 nodes.forEach(n=>n.remove());document.querySelectorAll('.ca-pill,.ca-ftag,.ca-best').forEach(x=>x.remove());
 delete window.__creatoai;
}};
})();
