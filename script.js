const $=s=>document.querySelector(s),app=$('#app');
for(let i=0;i<14;i++){const b=document.createElement('div');b.className='bub';const s=14+Math.random()*40;b.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*15}s`;document.body.append(b)}
let S={best:{},badges:[]};try{S=Object.assign(S,JSON.parse(localStorage.getItem('chemquest1')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('chemquest1',JSON.stringify(S))}catch(e){}};
const run={pts:0,done:0},shuf=a=>[...a].sort(()=>Math.random()-.5);
const norm=s=>s.toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g,c=>'0123456789-+'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺'.indexOf(c)]).replace(/[₀-₉]/g,c=>String.fromCharCode(c.charCodeAt(0)-8320)).replace(/[\s,^{}]/g,'').replace(/[×*]/g,'x').replace(/[−–]/g,'-');
const EL="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ");
const pos=z=>[z<3?1:z<11?2:z<19?3:4,z==1?1:z==2?18:z<11?(z<5?z-2:z+8):z<19?(z<13?z-10:z):z-18];
const BADGE={1:"🧪 Lab Rookie",2:"⚛️ Atom Explorer",3:"🏆 Master Chemist",F:"🎓 Assessment Ace",streak:"🔥 Hot Streak (4 in a row)"};

const LV={
1:{name:"Level 1: Chemistry Basics",icon:"🧪",qs:[
{t:"mc",tag:"Real-world lab",q:"Lena writes: “The solution turned blue and smelled like vinegar.” What kind of data is this?",o:["Quantitative","Qualitative","Precise","Accurate"],a:1,h:"Is it made of numbers, or of things you sense?",e:"Descriptions that use the senses are <b>qualitative</b>. Quantitative data is numbers you can measure."},
{t:"tf",tag:"True or false",q:"Zeros that sit between two nonzero digits are significant.",a:true,h:"Think about the zeros in 1005.",e:"True! Zeros “trapped” between nonzero digits always count, so 1005 has 4 sig figs."},
{t:"mc",tag:"Real-world sports",q:"A player’s three free throws all hit the same spot on the backboard, far from the hoop. The shots are…",o:["Accurate and precise","Precise but not accurate","Accurate but not precise","Neither"],a:1,h:"Precision = close to each other. Accuracy = close to the target.",e:"The shots are close to each other (<b>precise</b>) but far from the target (<b>not accurate</b>)."},
{t:"match",tag:"Drag & match",q:"Match each scientist to their discovery. Drag a chip (or tap a chip, then a box).",p:[["Dalton","First modern atomic theory"],["Thomson","Electron (cathode ray tube)"],["Rutherford","Nucleus (gold foil)"],["Bohr","Electrons in energy levels"],["Chadwick","Neutron"]],h:"Gold foil → nucleus. Cathode rays → electron.",e:"Dalton → atoms theory; Thomson → electron; Rutherford → nucleus; Bohr → energy levels; Chadwick → neutron."},
{t:"hunt",tag:"Periodic table hunt",q:"Click ALL the <b>alkali metals</b> on this table.",a:["Li","Na","K"],h:"They’re in Group 1, but one Group 1 element is NOT a metal.",e:"Alkali metals are Group 1 metals: Li, Na, K. Hydrogen is in Group 1 but it’s a nonmetal."},
{t:"fill",tag:"Sci. notation",q:"Write 4500 in scientific notation (example format: 1.2 x 10^5).",a:["4.5x103","4.5e3"],h:"Move the decimal until one digit is left of it. How many places?",e:"4500 → 4.5 × 10³. The decimal moved 3 places, and big numbers get a positive exponent."},
{t:"fill",tag:"Atomic structure",q:"Sodium has atomic number 11 and mass number 23. How many <b>neutrons</b>?",a:["12"],h:"Neutrons = mass number − atomic number.",e:"23 − 11 = <b>12</b> neutrons."},
{t:"mc",tag:"Sig figs",q:"How many significant figures are in 0.00860?",o:["2","3","5","6"],a:1,h:"Leading zeros are only placeholders. What about the zero at the end?",e:"Leading zeros don’t count. 8, 6 and the final 0 (right of the decimal) do → <b>3</b>."}]},
2:{name:"Level 2: Apply Your Knowledge",icon:"⚛️",qs:[
{t:"mc",tag:"Sig figs",q:"How many significant figures are in <b>670,000.</b> (note the decimal point)?",o:["2","3","5","6"],a:3,h:"Zeros at the end AND with a decimal point are significant.",e:"The decimal point at the end makes every zero significant → <b>6</b>."},
{t:"fill",tag:"Calculation",q:"505 kg − 450.25 kg = ? (correct sig figs)",a:["55"],h:"Subtraction: match the fewest decimal places.",e:"505 − 450.25 = 54.75. 505 has 0 decimal places, so round to <b>55</b>."},
{t:"fill",tag:"Calculation",q:"1.278 m × 1.48 m = ? m² (correct sig figs)",a:["1.89"],h:"Multiplication: match the fewest sig figs.",e:"1.278 × 1.48 = 1.89144. 1.48 has 3 sig figs → <b>1.89</b>."},
{t:"mc",tag:"Isotopes",q:"Carbon-14 (atomic number 6) has how many protons and neutrons?",o:["6 protons, 14 neutrons","6 protons, 8 neutrons","8 protons, 6 neutrons","14 protons, 6 neutrons"],a:1,h:"The atomic number is the number of protons. 14 is the mass number.",e:"Protons = 6. Neutrons = 14 − 6 = <b>8</b>."},
{t:"fill",tag:"Ions",q:"A calcium ion, Ca<sup>2+</sup>, has how many <b>electrons</b>? (Ca = atomic number 20)",a:["18"],h:"A 2+ charge means electrons were lost.",e:"A neutral Ca has 20 electrons. Losing 2 leaves <b>18</b>."},
{t:"tf",tag:"True or false",q:"Atoms become ions by gaining or losing protons.",a:false,h:"What particles actually move between atoms?",e:"False! Atoms NEVER gain or lose protons. Ions form when atoms gain or lose <b>electrons</b>."},
{t:"match",tag:"Drag & match",q:"Match each family to its common ion charge.",p:[["Alkali metals","1+"],["Alkaline earth metals","2+"],["Halogens","1−"],["Oxygen group (O, S)","2−"],["Nitrogen group (N, P)","3−"]],h:"Charge = what it takes to reach a full outer shell (octet).",e:"Metals lose electrons (1+, 2+). Nonmetals gain electrons: halogens 1−, oxygen group 2−, nitrogen group 3−."},
{t:"hunt",tag:"Periodic table hunt",q:"Click ALL the <b>metalloids</b> (elements 1–36).",a:["B","Si","Ge","As"],h:"Look along the “staircase” between metals and nonmetals.",e:"Metalloids here: B, Si, Ge, As. They have properties of both metals and nonmetals."},
{t:"mc",tag:"🕵️ Mystery case file",q:"<b>Mystery element!</b> Clue 1: Period 3. Clue 2: a halogen. Clue 3: its ion has 18 electrons and a 1− charge. Who is it?",o:["Fluorine","Chlorine","Bromine","Argon"],a:1,h:"Halogen in period 3. Check its atomic number: 18 electrons with 1− means 17 protons.",e:"17 protons = <b>Chlorine</b>. Cl gains 1 electron → Cl⁻ with 18 electrons."}]},
3:{name:"Level 3: Chemistry Master Challenge",icon:"🏆",qs:[
{t:"fill",tag:"Percent error",q:"A student measures a mass of 9.5 g. The accepted value is 10.0 g. What is the percent error? (number only)",a:["5","5%","5.0","5.0%"],h:"|experimental − accepted| ÷ accepted × 100.",e:"|9.5 − 10.0| ÷ 10.0 × 100 = <b>5%</b>."},
{t:"fill",tag:"Calculation",q:"150.0 ÷ 4.104 = ? (correct sig figs)",a:["36.55"],h:"Both numbers have 4 sig figs.",e:"150.0 ÷ 4.104 = 36.5497… → <b>36.55</b>."},
{t:"fill",tag:"Ions",q:"An ion has 16 protons and 18 electrons. What is its charge? (example format: 2+ or 3−)",a:["2-","-2","s2-"],h:"Charge = protons − electrons.",e:"16 − 18 = −2. Sixteen protons is sulfur, so this is <b>S²⁻</b>."},
{t:"mc",tag:"Periodic trends",q:"Which element has the HIGHEST ionization energy?",o:["Na","Mg","Al","Cl"],a:3,h:"Same period: what happens to nuclear charge as you go right?",e:"Across a period, nuclear charge rises while shielding stays the same, so electrons are held tighter. <b>Cl</b> is farthest right."},
{t:"mc",tag:"Ionic radius",q:"Which is larger, a chlorine atom or a chloride ion (Cl⁻)?",o:["Cl⁻: extra electron adds repulsion","Cl: it has more electrons","They are the same size","Cl⁻: it has more protons"],a:0,h:"Cation < atom < anion. Do the protons change?",e:"Protons stay at 17 but electrons go from 17 to 18. More repulsion, so the <b>anion is larger</b>."},
{t:"fill",tag:"Ionic formulas",q:"Write the formula for aluminum oxide (Al³⁺ and O²⁻). Use criss-cross!",a:["al2o3"],h:"Charges become subscripts: Al gets O’s number, O gets Al’s.",e:"Criss-cross 3 and 2 → <b>Al₂O₃</b> (total +6 and −6)."},
{t:"mc",tag:"Naming",q:"What is the name of CuCl₂?",o:["copper chloride","copper(II) chloride","copper(I) chloride","copper dichloride"],a:1,h:"Copper is a transition metal, so its charge must be shown.",e:"Two Cl⁻ = 2−, so Cu is 2+ → <b>copper(II) chloride</b>."},
{t:"mc",tag:"Electron configuration",q:"Which is the electron configuration of neutral chlorine (17 electrons)?",o:["1s² 2s² 2p⁶ 3s² 3p⁵","1s² 2s² 2p⁶ 3s² 3p⁶","1s² 2s² 2p⁶ 3s² 3p³","1s² 2s² 2p⁵ 3s² 3p⁶"],a:0,h:"Add the exponents. The total must be 17, and the shells fill in order.",e:"2+2+6+2+5 = 17, with 7 valence electrons (3s² 3p⁵), just like a halogen."},
{t:"hunt",tag:"Periodic table hunt",q:"Click the element with the <b>highest electronegativity</b>.",a:["F"],h:"It’s in the upper right, but not the noble gases.",e:"<b>Fluorine</b> has the highest electronegativity. It pulls electrons the hardest."}]},
F:{name:"Final Challenge",icon:"🚀",final:1,qs:[
{t:"mc",tag:"Sig figs",q:"How many significant figures are in 7.080 × 10⁻⁷?",o:["3","4","5","7"],a:1,e:"Only the digits 7.080 count: 7, 0, 8 and the final 0 → <b>4</b>."},
{t:"fill",tag:"Sci. notation",q:"Write 0.0025 in scientific notation (format: 1.2 x 10^-3).",a:["2.5x10-3","2.5e-3"],e:"Move the decimal 3 places right: <b>2.5 × 10⁻³</b>. Small numbers get a negative exponent."},
{t:"mc",tag:"Atomic theory",q:"Rutherford’s gold foil experiment led to the discovery of…",o:["The electron","The neutron","The nucleus","Energy levels"],a:2,e:"A few alpha particles bounced back, showing a small, dense, positive <b>nucleus</b>."},
{t:"fill",tag:"Isotopes",q:"How many neutrons are in uranium-235? (U = atomic number 92)",a:["143"],e:"235 − 92 = <b>143</b> neutrons."},
{t:"fill",tag:"Ions",q:"How many electrons does an Al³⁺ ion have? (Al = atomic number 13)",a:["10"],e:"Neutral Al has 13. Losing 3 leaves <b>10</b>."},
{t:"mc",tag:"Periodic trends",q:"Which element is the most electronegative?",o:["Cl","F","O","Br"],a:1,e:"Electronegativity rises across a period and up a group. <b>F</b> is the top right (noble gases aside)."},
{t:"tf",tag:"Bonding",q:"In a metallic bond, valence electrons form a “sea” that moves freely around metal cations.",a:true,e:"True! The sea of electrons explains why metals conduct electricity and are malleable."},
{t:"fill",tag:"Formulas",q:"Write the formula for magnesium chloride (Mg²⁺ and Cl⁻).",a:["mgcl2"],e:"Criss-cross: Mg gets 1, Cl gets 2 → <b>MgCl₂</b>."},
{t:"mc",tag:"Naming",q:"What is the name of FeO?",o:["iron oxide","iron(II) oxide","iron(III) oxide","iron monoxide"],a:1,e:"O is 2−, so Fe is 2+ → <b>iron(II) oxide</b>."},
{t:"mc",tag:"Bonding",q:"Sodium (a metal) bonds with chlorine (a nonmetal). What type of bond forms?",o:["Ionic: electrons transferred","Metallic: sea of electrons","Ionic: electrons shared equally","Covalent: electrons transferred"],a:0,e:"Metal + nonmetal = <b>ionic</b>. Na transfers an electron to Cl, forming Na⁺ and Cl⁻."}]}
};
const total=Object.values(LV).reduce((n,l)=>n+l.qs.length,0);
const maxPts=k=>LV[k].qs.length*10+(LV[k].final?0:20);

function home(){
 const bd=Object.keys(BADGE).map(k=>`<span class="bd ${S.badges.includes(k)?'':'off'}">${BADGE[k]}</span>`).join('');
 app.innerHTML=`<div class="hero"><svg viewBox="-60 -60 120 120"><g class="orb"><ellipse rx="50" ry="18"/><ellipse rx="50" ry="18" transform="rotate(60)"/><ellipse rx="50" ry="18" transform="rotate(120)"/><circle class="e" cx="50" r="4"/><circle class="e" cx="-25" cy="-15.6" r="4" transform="rotate(60)"/><circle class="e" cx="-25" cy="15.6" r="4" transform="rotate(120)"/></g><circle class="n" r="9"/></svg><h1>Chem Quest: The Atom Adventure</h1><div>Beat 3 levels, then face the Final Challenge. 10 pts first try, 5 pts second try!</div></div>
 <div class="stats"><span class="pill">⭐ ${run.pts} pts this run</span><span class="pill">✅ ${run.done}/${total} questions</span></div>
 ${Object.keys(LV).map(k=>{const l=LV[k],b=S.best[k];return `<button class="lv ${l.final?'fin':''}" onclick="start('${k}')"><span class="ic">${l.icon}</span><span><b>${l.name}</b><small>${l.qs.length} missions · up to ${maxPts(k)} pts · ${b!=null?'Your best: '+b:'Not played yet'}</small></span></button>`}).join('')}
 <div style="text-align:center;margin-top:14px"><b>Badges</b></div><div class="badges">${bd}</div>`;
}
let cur;
function start(k){cur={k,i:0,pts:0,first:0,streak:0,top:0};ask()}
function ask(){
 const L=LV[cur.k],q=L.qs[cur.i],n=L.qs.length;let tries=0,get,reveal=()=>{},ansTxt='',extra='';
 app.innerHTML=`<div class="top"><button class="ghost" onclick="home()">⬅ Map</button><div class="bar"><i style="width:${cur.i/n*100}%"></i></div><b>⭐ ${run.pts}</b></div><section class="card"><div class="tag">${L.icon} ${L.final?'Final':'Level '+cur.k} · Q${cur.i+1}/${n} · ${q.tag}</div><h2>${q.q}</h2><div id="play"></div><div id="fb"></div><div class="row"><button id="chk" class="btn">Check ✔</button></div></section>`;
 const P=$('#play'),fb=(c,h)=>{const f=$('#fb');f.className='s '+c;f.innerHTML=h};
 if(q.t=='mc'||q.t=='tf'){
  const o=q.t=='tf'?['True','False']:q.o,ai=q.t=='tf'?(q.a?0:1):q.a;let sel=-1;
  o.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';b.innerHTML=t;b.onclick=()=>{sel=i;[...P.children].forEach(c=>c.classList.remove('sel'));b.classList.add('sel')};P.append(b)});
  get=()=>sel<0?null:sel==ai;ansTxt=o[ai];
 }else if(q.t=='fill'){
  P.innerHTML='<input class="fill" id="inp" autocomplete="off" placeholder="Type your answer…">';const inp=$('#inp');inp.focus();inp.onkeydown=e=>{if(e.key=='Enter')$('#chk').click()};
  get=()=>{const v=norm(inp.value);return v?q.a.map(norm).includes(v):null};ansTxt=q.a[0];
  reveal=()=>{inp.disabled=true};
 }else if(q.t=='match'){
  const rows=q.p,chips=shuf(rows.map(r=>r[1]));let place={},selC=null;
  const draw=()=>{const used=Object.values(place);P.innerHTML=`${rows.map((r,i)=>`<div class="mrow"><span>${r[0]}</span><div class="zone ${place[i]?'f':''}" data-i="${i}">${place[i]?`<b class="chip">${place[i]}</b>`:'drop here'}</div></div>`).join('')}<div class="bank">${chips.filter(c=>!used.includes(c)).map(c=>`<b class="chip ${selC==c?'sel':''}" draggable="true" data-c="${c}">${c}</b>`).join('')}</div>`};
  draw();
  P.onclick=e=>{const z=e.target.closest('.zone'),c=e.target.closest('[data-c]');
   if(z){const i=z.dataset.i;if(selC){place[i]=selC;selC=null}else delete place[i];draw()}else if(c){selC=selC==c.dataset.c?null:c.dataset.c;draw()}};
  P.ondragstart=e=>{const c=e.target.closest('[data-c]');if(c)e.dataTransfer.setData('text',c.dataset.c)};
  P.ondragover=e=>e.preventDefault();
  P.ondrop=e=>{e.preventDefault();const z=e.target.closest('.zone');if(z){place[z.dataset.i]=e.dataTransfer.getData('text');draw()}};
  get=()=>{if(Object.keys(place).length<rows.length)return null;let ok=0;rows.forEach((r,i)=>{if(place[i]==r[1])ok++;else delete place[i]});extra=` You have ${ok} of ${rows.length} right. The wrong ones were sent back.`;draw();return ok==rows.length};
  ansTxt=rows.map(r=>r[0]+' → '+r[1]).join('; ');
  reveal=()=>{rows.forEach((r,i)=>place[i]=r[1]);draw();P.onclick=null};
 }else if(q.t=='hunt'){
  const sel=new Set();P.innerHTML='<div class="pt"></div>';const g=P.firstChild;
  EL.forEach((s,i)=>{const [r,c]=pos(i+1),b=document.createElement('button');b.textContent=s;b.style.gridRow=r;b.style.gridColumn=c;b.onclick=()=>{sel.has(s)?sel.delete(s):sel.add(s);b.classList.toggle('sel')};g.append(b)});
  get=()=>{if(!sel.size)return null;const hit=[...sel].filter(s=>q.a.includes(s)).length,bad=sel.size-hit;extra=` ${hit} correct, ${bad} not right, ${q.a.length-hit} still to find.`;return bad==0&&hit==q.a.length};
  ansTxt=q.a.join(', ');
  reveal=()=>{[...g.children].forEach(b=>{b.onclick=null;const a=q.a.includes(b.textContent);if(a)b.className='good';else if(b.classList.contains('sel'))b.className='miss'})};
 }
 const chk=$('#chk');
 const done=(pts,first)=>{reveal();run.pts+=pts;cur.pts+=pts;run.done++;if(first){cur.first++;cur.streak++;cur.top=Math.max(cur.top,cur.streak)}else cur.streak=0;
  P.style.pointerEvents='none';chk.textContent=cur.i+1<n?'Next ➜':'Finish 🏁';chk.onclick=()=>{cur.i++;cur.i<n?ask():results()}};
 chk.onclick=()=>{
  const r=get();if(r===null){fb('try','👆 Pick or type an answer first!');return}
  tries++;
  if(r){done(tries==1?10:5,tries==1);fb('ok',(tries==1?'✅ <b>First try! +10 pts</b> ':'✅ <b>You got it! +5 pts</b> ')+q.e)}
  else if(L.final||tries>=2){done(0,false);fb('bad','❌ <b>Not this time.</b> Answer: <b>'+ansTxt+'</b>. '+q.e)}
  else fb('try','🔁 <b>Not quite. Try again!</b> 💡 Hint: '+q.h+extra);
 };
}
function results(){
 const L=LV[cur.k],k=cur.k,base=cur.pts,bonus=L.final?0:20,sc=base+bonus,mx=maxPts(k),pct=sc/mx,prev=S.best[k];
 run.pts+=bonus;
 const earned=[];const add=b=>{if(!S.badges.includes(b)){S.badges.push(b);earned.push(b)}};
 if(!L.final&&base>=L.qs.length*10*.6)add(k);if(L.final&&pct>=.8)add('F');if(cur.top>=4)add('streak');
 const isBest=prev==null||sc>prev;if(isBest)S.best[k]=sc;save();
 const stars=pct>=.9?'⭐⭐⭐':pct>=.6?'⭐⭐':'⭐';
 const next=k==1?2:k==2?3:k==3?'F':null;
 app.innerHTML=`<section class="card res"><div class="big">${stars}</div><h2>${L.name} complete!</h2><div class="stats"><span class="pill">Score: ${sc}/${mx}${bonus?' (incl. +20 level bonus)':''}</span><span class="pill">First-try answers: ${cur.first}/${L.qs.length}</span></div>
 <p>${prev==null?'First score saved!':isBest?`🎉 New personal best! (before: ${prev})`:`Your best is ${prev}. Can you beat it?`}</p>
 ${earned.length?`<div>New badges!</div><div class="badges">${earned.map(b=>`<span class="bd">${BADGE[b]}</span>`).join('')}</div>`:''}
 <p>${pct>=.9?'Outstanding! You’re ready for the test.':pct>=.6?'Nice work! Replay to lock in the tricky ones.':'Good start. Replay and use the hints to level up!'}</p>
 <div class="row" style="justify-content:center"><button class="btn" onclick="start('${k}')">🔁 Beat my score</button>${next?`<button class="btn" onclick="start('${next}')">Next: ${LV[next].icon} ➜</button>`:''}<button class="ghost" onclick="home()">🗺️ Map</button></div></section>`;
}
home();
