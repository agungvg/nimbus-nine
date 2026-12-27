const c=document.getElementById('game'),x=c.getContext('2d');
const W=520,H=900,$=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const challengeScore=+params.get('challenge')||0, challengeName=(params.get('name')||'Rival').slice(0,18);
let seed=(+params.get('seed')||0)>>>0 || ((new Date().toISOString().slice(0,10).replaceAll('-','')*1)>>>0);
function rng(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const img={};[['arena','assets/arena-v12.jpg'],['ship','assets/ship-v5.png'],['orb','assets/item-orb.png'],['ring','assets/item-ring.png'],['shield','assets/item-shield.png'],['mine','assets/item-mine.png'],['magnet','assets/item-magnet.png'],['repair','assets/item-repair.png'],['boss','assets/boss-v11.png'],['drone','assets/drone-v11.png']].forEach(([n,src])=>{img[n]=new Image();img[n].src=src;img[n].onload=()=>draw()});
let ship={x:260,y:720,vx:0,vy:0,tilt:0},target={x:260,y:720},items=[],parts=[],floats=[],motes=[];
let score=0,lives=3,time=60,combo=0,comboT=0,playing=false,paused=false,last=0,spawn=0,slow=0,shake=0,shield=false,dashT=0,dashCD=0;
let streak=0,bestStreak=0,drones=[],bullets=[],ebullets=[],fireT=0,droneT=3,boss=null,bossDone=false,gems=0,kills=0,choice1=false,choice2=false,upg={twin:0,wing:0,magnetR:230,dashCDMax:2.2,comboHold:2.6},well=null,warps=[];
let countdown=0,hintT=0,seenHints=+(localStorage.getItem('nimbusHints')||0),attractT=0,resultT=0,prevBest=0,rankPos=0;
let flash=0,phase=0,perfect=0,missionDone=false,caught=0,maxCombo=0,nearMiss=0,hits=0,scroll=0,magnet=0,waveT=5,idleT=0,soundOn=localStorage.getItem('nimbusSound')!=='0',skin=+(localStorage.getItem('nimbusSkin')||0);
const MODS=[{n:'GEM RUSH',d:'gems ×2 today'},{n:'CHARGE BLOOM',d:'charge orbs rain thicker'},{n:'STORM FRONT',d:'more mines, score +25%'},{n:'ACE SKY',d:'extra drone waves, gems +1'}];const MOD=MODS[seed%4];
const SKINS=[{n:'Neon White',f:'none',need:0},{n:'Magenta Pulse',f:'hue-rotate(72deg) saturate(1.35)',need:400},{n:'Ultraviolet',f:'hue-rotate(150deg) saturate(1.3)',need:800}];
for(let i=0;i<90;i++)motes.push({x:Math.random()*W,y:Math.random()*H,s:Math.random()*2.2+.6,v:.25+Math.random()*.9,o:.25+Math.random()*.65});
let AC=null;function beep(f,d=.09,type='sine',g=.05){if(!soundOn)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(g,AC.currentTime);gn.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(gn).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,1800)}
function hint(t,sec=2.4){const e=$('hint');e.textContent=t;e.style.opacity=1;hintT=sec}
function banner(t){const e=$('banner');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,1400)}
function ranks(){try{return JSON.parse(localStorage.getItem('nimbusRanks')||'[]')}catch(e){return[]}}
function renderRanks(){const r=ranks();$('rankTable').innerHTML=r.length?r.map((e,i)=>`<tr><td>${i+1}. ${e.name}</td><td>${e.score}</td></tr>`).join(''):'<tr><td>No runs yet — set the booth record.</td><td>0</td></tr>'}
function renderSkins(){const best=+localStorage.getItem('nimbusBest')||0;$('skins').innerHTML=SKINS.map((s,i)=>`<button class="${i===skin?'':'ghost'}" data-skin="${i}">${best>=s.need?s.n:s.n.split(' ')[0]+' · '+s.need}</button>`).join('');
document.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{const i=+b.dataset.skin;if(best<SKINS[i].need){toast('Score '+SKINS[i].need+' to unlock '+SKINS[i].n);return}skin=i;localStorage.setItem('nimbusSkin',i);renderSkins();draw()})}
function mission(){if(caught<20)return`Mission: catch orbs ${caught}/20`;if(maxCombo<10)return`Mission: reach 10× combo (best ${maxCombo}×)`;if(hits===0)return'Mission: finish untouched';return'OVERDRIVE soon — protect the combo'}
function reset(){seed=((+params.get('seed')||0)>>>0)||seed;score=0;lives=3;time=60;combo=0;comboT=0;items=[];parts=[];floats=[];caught=0;maxCombo=0;nearMiss=0;hits=0;phase=0;perfect=0;missionDone=false;shield=false;slow=0;dashT=0;dashCD=0;magnet=0;waveT=5;drones=[];bullets=[];ebullets=[];fireT=0;droneT=2.5;boss=null;bossDone=false;gems=0;kills=0;graze=0;streak=0;bestStreak=0;choice1=false;choice2=false;nova=0;novaFx=0;arcs=[];shots=0;shotHits=0;perfectStreak=0;flyers=[];after=[];timeline=[0];tlT=0;const HG=hangar();nova=(HG.nova||0)*25;upg={twin:0,wing:0,magnetR:230+(HG.magnet||0)*70,dashCDMax:Math.max(1.1,2.2-(HG.dash||0)*.35),comboHold:2.6};well=null;warps=[];ship={x:260,y:720,vx:0,vy:0,tilt:0};target={x:260,y:720};playing=true;paused=false;countdown=1.35;prevBest=+localStorage.getItem('nimbusBest')||0;resultT=0;last=performance.now();
document.body.classList.remove('menu','result');$('menu').classList.add('hidden');$('over').classList.add('hidden');$('coach').classList.add('hidden');$('pauseOverlay').classList.add('hidden');$('dash').style.display='block';
if(challengeScore){$('ghost').classList.remove('hidden');$('ghostText').textContent=`⚔ Ghost pace: beat ${challengeName} · ${challengeScore}`}
banner(MOD.n+' · '+MOD.d.toUpperCase());$('nova').style.display='block';if(seenHints<2)hint('👆 Drag to steer — catch cyan charge',3);beep(660,.12,'triangle',.06);requestAnimationFrame(loop)}
function spawnItem(force,x0,y0){const r=rng(),elapsed=60-time;let type=force||(r<.15+elapsed*.0013+(phase>=3?.05:0)+(MOD.n==='STORM FRONT'?.06:0)?'mine':r<.25?'ring':r<.30?'shield':r<.34?'magnet':r<.365&&lives<3?'repair':'orb');
items.push({x:x0??(52+rng()*(W-104)),y:y0??-46,vy:150+rng()*130+elapsed*3.4,type,r:type==='mine'?30:27,rot:(rng()-.5)*.7,vr:(rng()-.5)*1.4,ph:rng()*6.28,near:false})}
function spawnWave(){const kind=Math.floor(rng()*3),cx=110+rng()*300;
if(kind===0){for(let i=0;i<7;i++)spawnItem('orb',cx+Math.sin(i/6*Math.PI)*120-60,-46-i*54);banner('CHARGE ARC')}
else if(kind===1){for(let i=0;i<5;i++)spawnItem(i===2?'ring':'orb',86+i*87,-46-Math.abs(i-2)*36);banner('PORTAL LINE')}
else{const gap=90+rng()*340;for(let i=0;i<6;i++){const gx=58+i*81;if(Math.abs(gx-gap)>62)spawnItem('mine',gx,-52)}spawnItem('orb',gap,-52);banner('MINE GATE — FIND THE GAP')}}
function burst(px,py,col,n=18,sp=190){n=Math.max(4,Math.round(n*(typeof quality!=='undefined'?quality:1)));for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.3+Math.random());parts.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.55+Math.random()*.5,t:0,s:2+Math.random()*4,col})}}
function floatText(px,py,t,col='#67e8f9'){floats.push({x:px,y:py,t,col,life:1})}
function end(){if(!playing)return;playing=false;document.body.classList.add('result');$('dash').style.display='none';$('nova').style.display='none';$('ghost').classList.add('hidden');
const best=Math.max(score,+localStorage.getItem('nimbusBest')||0);localStorage.setItem('nimbusBest',best);$('best').textContent=best;
const r=ranks();const ini=($('initials').value||'YOU').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,3)||'YOU';r.push({name:ini+(challengeScore?' (duel)':''),score});r.sort((a,b)=>b.score-a.score);rankPos=r.findIndex(e=>e.score===score&&e.name.startsWith(ini))+1;localStorage.setItem('nimbusRanks',JSON.stringify(r.slice(0,5)));renderRanks();renderSkins();resultT=30;
$('final').textContent=score;$('grade').textContent=score>=950?'S':score>=700?'A':score>=480?'B':score>=300?'C':'D';
const bd=[['Charge',caught,42],['Combo',maxCombo,24],['Style',nearMiss,10],['Hull left',Math.max(0,lives),3]];
$('breakdown').innerHTML=bd.map(([n,v,m])=>`<div><span>${n}</span><i><b style="width:${Math.min(100,v/m*100)}%"></b></i><em>${v}</em></div>`).join('');
$('verdict').textContent=challengeScore?(score>challengeScore?`⚔ You beat ${challengeName} by ${score-challengeScore}! Send the rematch link.`:`${challengeName} holds the sky by ${challengeScore-score}. One more run?`):score>900?'SKY LEGEND — booth champion material.':score>550?'Storm rider. The combo loves you.':score>300?'Warm-up flight. Chase the combo meter.':'The clouds win this round. Drag earlier, dash later.';
const nextSkin=SKINS.find(s=>best<s.need);
$('nextGoal').innerHTML=(score>prevBest&&prevBest>0?'<b>★ NEW PERSONAL BEST</b> · ':'')+`Booth rank <b>#${rankPos||'—'}</b> · `+(nextSkin?`Next unlock <b>${nextSkin.n}</b> at ${nextSkin.need} (${best}/${nextSkin.need})<i><b style="width:${Math.min(100,best/nextSkin.need*100)}%"></b></i>`:'All skins unlocked — chase grade S (950).');
const stars=[hits===0,maxCombo>=15,bossDone];const gemTotal=(+localStorage.getItem('nimbusGems')||0)+gems;localStorage.setItem('nimbusGems',gemTotal);
localStorage.setItem('nimbusXP',pilotXP()+score);localStorage.setItem('nimbusRuns',(+localStorage.getItem('nimbusRuns')||0)+1);
timeline.push(score);drawTimeline();renderHangar();const pr=$('pilotStat');if(pr)pr.textContent=pilotRank();
$('stats').textContent=`${stars.map(v=>v?'★':'☆').join('')} Untouched/15× Combo/Boss Break · Drones ${kills} · Gems +${gems} (total ${gemTotal}) · Orbs ${caught} · Perfect ${perfect} · Near-miss ${nearMiss} · Hits ${hits} · Graze ${graze} · Accuracy ${shots?Math.round(shotHits/shots*100):0}% · ${MOD.n} · ★ ${achDone.length}`;
$('over').classList.remove('hidden');beep(score>550?880:440,.25,'triangle',.07)}
function drawCover(im,off){if(!im.complete||!im.naturalWidth)return;const s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;
let y=((off%h)+h)%h-h;x.drawImage(im,(W-w)/2,y,w,h);x.drawImage(im,(W-w)/2,y+h,w,h)}
// --- Premium geometric silhouettes (vector, no raster blobs) ---
const SKINCOL=[['#f8fafc','#334155','#22d3ee'],['#fdf2f8','#831843','#ec4899'],['#ede9fe','#4c1d95','#a78bfa']];
function poly(ctx,pts){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()}
function drawShip(ctx,s=1){const[body,shade,edge]=SKINCOL[skin];ctx.save();ctx.scale(s,s);
 // engine glow
 let eg=ctx.createRadialGradient(0,52,2,0,52,44);eg.addColorStop(0,edge+'cc');eg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=eg;ctx.beginPath();ctx.ellipse(0,52,30,20,0,0,7);ctx.fill();
 // swept delta wings with notched tips
 let wg=ctx.createLinearGradient(-78,0,78,0);wg.addColorStop(0,shade);wg.addColorStop(.5,'#cbd5e1');wg.addColorStop(1,shade);
 ctx.fillStyle=wg;ctx.strokeStyle=edge;ctx.lineWidth=1.6;ctx.shadowColor=edge;ctx.shadowBlur=10;
 poly(ctx,[[-14,-6],[-78,44],[-70,52],[-38,38],[-30,58],[-12,44]]);ctx.fill();ctx.stroke();
 poly(ctx,[[14,-6],[78,44],[70,52],[38,38],[30,58],[12,44]]);ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;
 // wing accent slits
 ctx.strokeStyle=edge;ctx.lineWidth=3;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-58,40);ctx.lineTo(-34,30);ctx.moveTo(58,40);ctx.lineTo(34,30);ctx.stroke();
 // fuselage: long dart nose -> tapered tail
 let fg=ctx.createLinearGradient(-18,0,18,0);fg.addColorStop(0,shade);fg.addColorStop(.42,body);fg.addColorStop(.58,'#ffffff');fg.addColorStop(1,shade);
 ctx.fillStyle=fg;poly(ctx,[[0,-84],[13,-34],[17,18],[11,56],[4,48],[-4,48],[-11,56],[-17,18],[-13,-34]]);ctx.fill();
 ctx.strokeStyle='rgba(15,23,42,.35)';ctx.lineWidth=1;ctx.stroke();
 // spine ridge + canopy teardrop
 ctx.strokeStyle=edge;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-80);ctx.lineTo(0,-30);ctx.stroke();
 let cg=ctx.createLinearGradient(0,-46,0,8);cg.addColorStop(0,'#a5f3fc');cg.addColorStop(.55,'#0e7490');cg.addColorStop(1,'#082f49');
 ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(0,-48);ctx.quadraticCurveTo(10,-26,8,2);ctx.quadraticCurveTo(4,12,0,12);ctx.quadraticCurveTo(-4,12,-8,2);ctx.quadraticCurveTo(-10,-26,0,-48);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(-3,-30,2.4,9,-.25,0,7);ctx.fill();
 // twin tail fins + engine slits
 ctx.fillStyle=shade;poly(ctx,[[-11,34],[-24,58],[-12,56]]);ctx.fill();poly(ctx,[[11,34],[24,58],[12,56]]);ctx.fill();
 ctx.fillStyle=edge;ctx.shadowColor=edge;ctx.shadowBlur=12;
 [-7,7].forEach(ex=>{ctx.beginPath();ctx.ellipse(ex,52,3.2,6,0,0,7);ctx.fill()});
 ctx.restore()}
function drawItem(ctx,type,t){ctx.save();
 if(type==='orb'){ // hexagonal charge cell + diamond core + orbiting arcs
  ctx.rotate(Math.sin(t/600)*.18);
  let g=ctx.createLinearGradient(-24,-24,24,24);g.addColorStop(0,'#ecfeff');g.addColorStop(.5,'#22d3ee');g.addColorStop(1,'#0369a1');
  ctx.fillStyle=g;ctx.strokeStyle='#a5f3fc';ctx.lineWidth=2;ctx.shadowColor='#22d3ee';ctx.shadowBlur=16;
  poly(ctx,[[0,-27],[23,-13],[23,13],[0,27],[-23,13],[-23,-13]]);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle='#082f49';poly(ctx,[[0,-15],[11,0],[0,15],[-11,0]]);ctx.fill();
  ctx.fillStyle='#fff';poly(ctx,[[0,-8],[5,0],[0,8],[-5,0]]);ctx.fill();
  ctx.strokeStyle='rgba(165,243,252,.9)';ctx.lineWidth=2.5;const a=t/420;
  [a,a+Math.PI].forEach(s=>{ctx.beginPath();ctx.arc(0,0,33,s,s+1.15);ctx.stroke()});
 }else if(type==='ring'){ // thin double portal torus with ticks
  ctx.strokeStyle='#54e0ff';ctx.shadowColor='#54e0ff';ctx.shadowBlur=16;ctx.lineWidth=5;
  ctx.beginPath();ctx.ellipse(0,0,27,27,0,0,7);ctx.stroke();
  ctx.lineWidth=1.8;ctx.strokeStyle='#cffafe';ctx.beginPath();ctx.ellipse(0,0,19,19,0,0,7);ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle='#ecfeff';for(let i=0;i<4;i++){const a=t/500+i*Math.PI/2;ctx.save();ctx.translate(Math.cos(a)*27,Math.sin(a)*27);ctx.rotate(a);ctx.fillRect(-2,-5,4,10);ctx.restore()}
  ctx.fillStyle='rgba(84,224,255,.22)';ctx.beginPath();ctx.arc(0,0,17,0,7);ctx.fill();
 }else if(type==='shield'){ // hex shield + chevron
  let g=ctx.createLinearGradient(0,-28,0,28);g.addColorStop(0,'#e9d5ff');g.addColorStop(.55,'#a855f7');g.addColorStop(1,'#581c87');
  ctx.fillStyle=g;ctx.strokeStyle='#e9d5ff';ctx.lineWidth=2;ctx.shadowColor='#a855f7';ctx.shadowBlur=16;
  poly(ctx,[[0,-28],[22,-18],[22,6],[0,29],[-22,6],[-22,-18]]);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(-11,-4);ctx.lineTo(0,6);ctx.lineTo(11,-4);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-11,6);ctx.lineTo(0,16);ctx.lineTo(11,6);ctx.stroke();
 }else if(type==='magnet'){ // horseshoe magnet, crisp poles
  ctx.shadowColor='#facc15';ctx.shadowBlur=16;ctx.lineCap='butt';
  ctx.strokeStyle='#dc2626';ctx.lineWidth=15;ctx.beginPath();ctx.arc(0,-4,17,Math.PI,0);ctx.stroke();
  ctx.strokeStyle='#f8fafc';ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(-17,-4);ctx.lineTo(-17,16);ctx.moveTo(17,-4);ctx.lineTo(17,16);ctx.stroke();
  ctx.shadowBlur=0;ctx.strokeStyle='rgba(69,26,3,.55)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,-4,24.5,Math.PI,0);ctx.stroke();
  ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(0,-4,5,0,7);ctx.fill();
 }else if(type==='repair'){
  let g=ctx.createLinearGradient(0,-26,0,26);g.addColorStop(0,'#dcfce7');g.addColorStop(.55,'#22c55e');g.addColorStop(1,'#166534');
  ctx.fillStyle=g;ctx.strokeStyle='#bbf7d0';ctx.lineWidth=2;ctx.shadowColor='#22c55e';ctx.shadowBlur=16;
  poly(ctx,[[0,-27],[23,-13],[23,13],[0,27],[-23,13],[-23,-13]]);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle='#fff';ctx.fillRect(-5,-15,10,30);ctx.fillRect(-15,-5,30,10);
 }else{ // mine: angular 8-spike star, dark metal, red core
  ctx.rotate(t/900);
  ctx.fillStyle='#1f2937';ctx.strokeStyle='#f87171';ctx.lineWidth=1.8;ctx.shadowColor='#ef4444';ctx.shadowBlur=14;
  const pts=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?17:31;pts.push([Math.cos(a)*r,Math.sin(a)*r])}
  poly(ctx,pts);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle='#374151';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();
  ctx.strokeStyle='rgba(248,113,113,.8)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.stroke();
  const pulse=.75+.25*Math.sin(t/160);
  let cg=ctx.createRadialGradient(0,0,1,0,0,10*pulse);cg.addColorStop(0,'#fff1f2');cg.addColorStop(.4,'#f43f5e');cg.addColorStop(1,'#881337');
  ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,0,9*pulse,0,7);ctx.fill();
 }
 ctx.restore()}

// --- v10 reference systems: Sky Force/Phoenix drones+boss, Geometry Wars warp, Archero choices ---
function spawnDrones(){const kind=Math.floor(rng()*3),cx=120+rng()*280;
if(kind===0)for(let i=0;i<5;i++)drones.push({x:cx+(i-2)*54,y:-40-Math.abs(i-2)*36,hp:2,ph:i,shoot:1.6+rng()});
else if(kind===1)for(let i=0;i<4;i++)drones.push({x:cx+(i%2?70:-70),y:-40-i*56,hp:2,ph:i*1.3,shoot:1.8+rng()});
else for(let i=0;i<6;i++)drones.push({x:70+i*76,y:-40-(i%2)*44,hp:i===2?7:3,ph:i*.8,shoot:2+rng(),elite:i===2,kind:i===2?'carrier':i%2?'weaver':'gunner'});drones.push({x:90+rng()*340,y:-70,hp:2,ph:9,shoot:9,kind:'kamikaze'});drones.push({x:80+rng()*360,y:-90,hp:4,ph:5,shoot:2.6,kind:'sniper',aim:0});
banner('DRONE WAVE')}
function spawnBoss(){boss={x:W/2,y:96,hp:90,max:90,t:0,shoot:1.2,laser:0,laserT:3.2,intro:1.15};banner('⚠ WARNING — GATEKEEPER');beep(180,.4,'sawtooth',.08);beep(120,.55,'sawtooth',.06)}
function explode(px,py,col='#fbbf24'){burst(px,py,col,42,340);burst(px,py,'#fff7ed',18,220);warps.push({x:px,y:py,t:0});shake=Math.max(shake,document.body.classList.contains('reduced')?0:9)}
const UPGRADES=[['Twin Cannons','+1 auto-fire stream'],['Support Wing','wing drone fires with you'],['Wide Magnet','magnet radius +140'],['Rapid Dash','dash cooldown −0.8s'],['Hull Plating','+1 hull now'],['Combo Keeper','combo meter drains slower']];
function offerChoice(){paused=true;const pool=[...UPGRADES].sort(()=>rng()-.5).slice(0,3);
$('choiceCards').innerHTML=pool.map(u=>`<button class="choiceCard" data-upg="${u[0]}"><b>${u[0]}</b><span>${u[1]}</span></button>`).join('');
$('choiceOverlay').classList.remove('hidden');banner('CHOOSE UPGRADE');
document.querySelectorAll('.choiceCard').forEach(b=>b.onclick=()=>{const n=b.dataset.upg;
if(n==='Twin Cannons')upg.twin++;else if(n==='Support Wing')upg.wing++;else if(n==='Wide Magnet')upg.magnetR+=140;
else if(n==='Rapid Dash')upg.dashCDMax=Math.max(.9,upg.dashCDMax-.8);else if(n==='Hull Plating')lives=Math.min(4,lives+1);
else upg.comboHold+=1.1;
$('choiceOverlay').classList.add('hidden');paused=false;last=performance.now();toast(n+' online');beep(990,.18,'triangle',.07);requestAnimationFrame(loop)})}
function drawDrone(d,t){if(img.drone&&img.drone.complete&&img.drone.naturalWidth){x.save();x.translate(d.x,d.y);x.rotate(Math.sin(t/500+d.ph)*.12);x.shadowColor='#f43f5e';x.shadowBlur=16;const dw=d.elite?92:74,dh=dw*img.drone.naturalHeight/img.drone.naturalWidth;x.drawImage(img.drone,-dw/2,-dh/2,dw,dh);x.restore();if(d.flash>0){x.save();x.globalAlpha=d.flash*.75;x.fillStyle='#fff';x.beginPath();x.arc(d.x,d.y,34,0,7);x.fill();x.restore()}if(d.kind==='sniper'&&d.aim){x.save();x.strokeStyle='rgba(251,191,36,.85)';x.lineWidth=1.6;x.setLineDash([3,7]);x.beginPath();x.moveTo(d.x,d.y+20);x.lineTo(ship.x,ship.y);x.stroke();x.restore()}if(d.kind==='kamikaze'){x.save();x.strokeStyle='rgba(251,113,133,.9)';x.setLineDash([5,6]);x.beginPath();x.moveTo(d.x,d.y);x.lineTo(ship.x,ship.y);x.stroke();x.restore()}if(d.elite){x.save();x.strokeStyle='rgba(251,191,36,.9)';x.lineWidth=2;x.beginPath();x.arc(d.x,d.y,42+Math.sin(t/200)*3,0,7);x.stroke();x.restore()}return}x.save();x.translate(d.x,d.y);x.rotate(Math.sin(t/500+d.ph)*.14);
let g=x.createLinearGradient(-34,0,34,0);g.addColorStop(0,'#0f172a');g.addColorStop(.5,'#64748b');g.addColorStop(1,'#0f172a');
x.fillStyle=g;x.strokeStyle='#fb7185';x.lineWidth=2;x.shadowColor='#f43f5e';x.shadowBlur=12;
poly(x,[[-6,-24],[-36,10],[-30,16],[-14,4],[-12,24],[-4,14]]);x.fill();x.stroke();
poly(x,[[6,-24],[36,10],[30,16],[14,4],[12,24],[4,14]]);x.fill();x.stroke();x.shadowBlur=0;
let fg=x.createLinearGradient(-11,0,11,0);fg.addColorStop(0,'#1e293b');fg.addColorStop(.5,'#cbd5e1');fg.addColorStop(1,'#1e293b');
x.fillStyle=fg;poly(x,[[0,32],[9,6],[11,-18],[4,-26],[-4,-26],[-11,-18],[-9,6]]);x.fill();
x.fillStyle='#f43f5e';x.shadowColor='#f43f5e';x.shadowBlur=14;x.beginPath();x.ellipse(0,8,5,9,0,0,7);x.fill();x.shadowBlur=0;
x.fillStyle='#fff';x.beginPath();x.arc(0,8,2,0,7);x.fill();
x.fillStyle='#fda4af';[-27,27].forEach(lx=>{x.beginPath();x.arc(lx,9,2.6,0,7);x.fill()});
x.restore()}
function drawBoss(t){if(!boss)return;if(img.boss&&img.boss.complete&&img.boss.naturalWidth){x.save();x.translate(boss.x,boss.y);x.shadowColor='#ec4899';x.shadowBlur=28;const bw=340,bh=bw*img.boss.naturalHeight/img.boss.naturalWidth;x.drawImage(img.boss,-bw/2,-bh/2,bw,bh);x.restore();
[-64,0,64].forEach((cx,i)=>{const pulse=1+Math.sin(t/160+i)*.22;x.save();x.fillStyle=i===1?'rgba(244,63,94,.85)':'rgba(251,191,36,.85)';x.shadowColor=x.fillStyle;x.shadowBlur=20;x.beginPath();x.arc(boss.x+cx,boss.y+(i===1?10:-6),(i===1?13:9)*pulse,0,7);x.fill();x.restore()});
if(boss.laser>0){x.save();x.strokeStyle=boss.laser<.45?'rgba(244,63,94,.95)':'rgba(244,63,94,.35)';x.lineWidth=boss.laser<.45?14:3;x.shadowColor='#f43f5e';x.shadowBlur=24;x.beginPath();x.moveTo(boss.x,boss.y+58);x.lineTo(boss.x,H);x.stroke();x.restore()}
x.save();x.fillStyle='rgba(5,12,32,.72)';x.fillRect(54,boss.y+86,W-108,16);x.fillStyle='#f43f5e';x.fillRect(56,boss.y+88,(W-112)*Math.max(0,boss.hp/boss.max),12);x.fillStyle='#fff';x.font='1000 11px system-ui';x.textAlign='center';x.fillText('GATEKEEPER',W/2,boss.y+98);x.restore();return}x.save();x.translate(boss.x,boss.y);
let g=x.createLinearGradient(-120,0,120,0);g.addColorStop(0,'#1e293b');g.addColorStop(.35,'#94a3b8');g.addColorStop(.55,'#e2e8f0');g.addColorStop(.75,'#64748b');g.addColorStop(1,'#1e293b');
x.fillStyle=g;x.strokeStyle='#f472b6';x.lineWidth=2.5;x.shadowColor='#ec4899';x.shadowBlur=24;
// layered dreadnought: side wings, armor plates, cannons
poly(x,[[-150,26],[-96,-34],[-58,-14],[-84,44]]);x.fill();x.stroke();
poly(x,[[150,26],[96,-34],[58,-14],[84,44]]);x.fill();x.stroke();
poly(x,[[-96,-30],[-52,-62],[52,-62],[96,-30],[74,42],[30,64],[-30,64],[-74,42]]);x.fill();x.stroke();x.shadowBlur=0;
x.strokeStyle='rgba(148,163,184,.55)';x.lineWidth=1.5;
[-52,0,52].forEach(px=>{x.beginPath();x.moveTo(px,-58);x.lineTo(px*.72,58);x.stroke()});
x.beginPath();x.moveTo(-88,-6);x.lineTo(88,-6);x.stroke();
x.fillStyle='#0f172a';[-118,118].forEach(px=>{x.fillRect(px-7,18,14,34);x.fillStyle='#f43f5e';x.beginPath();x.arc(px,54,5,0,7);x.fill();x.fillStyle='#0f172a'});
x.strokeStyle='rgba(244,114,182,.8)';x.lineWidth=3;x.beginPath();x.moveTo(-70,44);x.lineTo(70,44);x.stroke();
x.fillStyle='rgba(15,23,42,.75)';for(let i=-3;i<=3;i++){x.beginPath();x.arc(i*24,-38,3,0,7);x.fill()}
x.fillStyle='#f472b6';[-88,88].forEach(px=>{x.save();x.translate(px,-2);x.rotate(px<0?.5:-.5);x.fillRect(-16,-3,32,6);x.restore()});
let bg2=x.createLinearGradient(0,-62,0,64);bg2.addColorStop(0,'rgba(255,255,255,.28)');bg2.addColorStop(.5,'rgba(255,255,255,0)');bg2.addColorStop(1,'rgba(0,0,0,.35)');
x.fillStyle=bg2;poly(x,[[-96,-30],[-52,-62],[52,-62],[96,-30],[74,42],[30,64],[-30,64],[-74,42]]);x.fill();
[-64,0,64].forEach((cx,i)=>{const pulse=1+Math.sin(t/180+i)*.18;x.fillStyle=i===1?'#f43f5e':'#fbbf24';x.shadowColor=x.fillStyle;x.shadowBlur=18;x.beginPath();x.arc(cx,i===1?8:-8,(i===1?17:12)*pulse,0,7);x.fill();x.shadowBlur=0;x.fillStyle='#fff';x.beginPath();x.arc(cx,i===1?8:-8,4,0,7);x.fill()});
x.restore();
// boss HP bar
x.save();x.fillStyle='rgba(5,12,32,.72)';x.fillRect(54,boss.y+72,W-108,16);x.fillStyle='#f43f5e';x.fillRect(56,boss.y+74,(W-112)*Math.max(0,boss.hp/boss.max),12);
x.fillStyle='#fff';x.font='1000 11px system-ui';x.textAlign='center';x.fillText('GATEKEEPER',W/2,boss.y+84);x.restore()}
function drawWarpGrid(t){x.save();x.strokeStyle='rgba(103,232,249,.13)';x.lineWidth=1;
const step=44;for(let gx=0;gx<=W;gx+=step){x.beginPath();for(let gy=0;gy<=H;gy+=step){let dx=0,dy=0;
const pts=[[ship.x,ship.y,26],...(boss?[[boss.x,boss.y,42]]:[]),...warps.map(w=>[w.x,w.y,60*(1-w.t)])];
pts.forEach(([px,py,amp])=>{const d=Math.hypot(gx-px,gy-py);if(d<190&&d>1){const f=amp*Math.exp(-d/95);dx+=(gx-px)/d*f;dy+=(gy-py)/d*f}});
gy===0?x.moveTo(gx+dx,gy+dy):x.lineTo(gx+dx,gy+dy)}x.stroke()}
for(let gy=0;gy<=H;gy+=step){x.beginPath();for(let gx=0;gx<=W;gx+=step){let dx=0,dy=0;
const pts=[[ship.x,ship.y,26],...(boss?[[boss.x,boss.y,42]]:[]),...warps.map(w=>[w.x,w.y,60*(1-w.t)])];
pts.forEach(([px,py,amp])=>{const d=Math.hypot(gx-px,gy-py);if(d<190&&d>1){const f=amp*Math.exp(-d/95);dx+=(gx-px)/d*f;dy+=(gy-py)/d*f}});
gx===0?x.moveTo(gx+dx,gy+dy):x.lineTo(gx+dx,gy+dy)}x.stroke()}x.restore()}


// --- v12: enemy archetypes, graze, fever, storm, achievements, music ---
let graze=0,nova=0,novaFx=0,arcs=[],shots=0,shotHits=0,perfectStreak=0,achDone=JSON.parse(localStorage.getItem('nimbusAch')||'[]'),musicT=0,beat=0,hitstop=0;
// --- v14: hangar meta-progression, pilot rank, flyers, afterimages, timeline, adaptive quality ---
let flyers=[],after=[],timeline=[],tlT=0,fpsAvg=60,quality=1;
const HANGAR=[['magnet','Magnet Coil','+70 magnet radius / level',40],['nova','Nova Capacitor','start run with +25% NOVA / level',50],['dash','Dash Thruster','dash cooldown -0.35s / level',45]];
function hangar(){try{return JSON.parse(localStorage.getItem('nimbusHangar')||'{}')}catch(e){return{}}}
function pilotXP(){return +localStorage.getItem('nimbusXP')||0}
function pilotRank(){const xp=pilotXP();return xp>=6000?'SKY LEGEND':xp>=3500?'ACE':xp>=1800?'STORM RIDER':xp>=800?'WING PILOT':xp>=250?'CADET':'ROOKIE'}
function renderHangar(){const h=hangar(),g=+localStorage.getItem('nimbusGems')||0;const el=$('hangarList');if(!el)return;
$('gemBank').textContent='◆ '+g+' gems banked · Pilot '+pilotRank()+' · XP '+pilotXP();
el.innerHTML=HANGAR.map(([id,n,d,cost])=>{const lv=h[id]||0,max=lv>=3,price=cost*(lv+1);
return `<div class="leg"><span class="dot" style="flex-basis:52px;width:52px;font-size:13px;letter-spacing:2px;color:#fde68a">${'◆'.repeat(lv)}${'◇'.repeat(3-lv)}</span><div style="flex:1"><b>${n} Lv${lv}</b><span>${d}</span></div><button class="small ${max||g<price?'ghost':''}" data-buy="${id}" ${max?'disabled':''}>${max?'MAX':'◆ '+price}</button></div>`}).join('');
document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const id=b.dataset.buy,hh=hangar(),lv=hh[id]||0,item=HANGAR.find(z=>z[0]===id),price=item[3]*(lv+1),bank=+localStorage.getItem('nimbusGems')||0;
if(lv>=3||bank<price){toast('Need ◆ '+price+' gems — break drones & the Gatekeeper');return}
localStorage.setItem('nimbusGems',bank-price);hh[id]=lv+1;localStorage.setItem('nimbusHangar',JSON.stringify(hh));renderHangar();toast(item[1]+' Lv'+(lv+1)+' installed');beep(1180,.2,'triangle',.07)});}
function drawTimeline(){const cv=$('timeline');if(!cv)return;const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);
g.strokeStyle='rgba(103,232,249,.25)';g.beginPath();g.moveTo(0,cv.height-8);g.lineTo(cv.width,cv.height-8);g.stroke();
if(timeline.length<2)return;const mx=Math.max(...timeline,1);g.strokeStyle='#22d3ee';g.lineWidth=2.5;g.shadowColor='#22d3ee';g.shadowBlur=8;g.beginPath();
timeline.forEach((v,i)=>{const px=i/(timeline.length-1)*cv.width,py=cv.height-8-(v/mx)*(cv.height-18);i?g.lineTo(px,py):g.moveTo(px,py)});g.stroke();
g.fillStyle='#f0abfc';const lx=cv.width-3,ly=cv.height-8-(timeline[timeline.length-1]/mx)*(cv.height-18);g.beginPath();g.arc(lx,ly,3.5,0,7);g.fill()}
function achieve(id,label){if(achDone.includes(id))return;achDone.push(id);localStorage.setItem('nimbusAch',JSON.stringify(achDone));banner('★ '+label);toast('Achievement: '+label)}
function trafficLights(t){x.save();for(let i=0;i<46;i++){const lx=(i*137)%W,ly=((i*211+scroll*(1.4+(i%3)*.5))%(H+40))-20;x.globalAlpha=.5+.5*Math.sin(t/300+i);x.fillStyle=i%3?'#a5f3fc':'#fde68a';x.shadowColor=x.fillStyle;x.shadowBlur=8;x.beginPath();x.arc(lx,ly,2.2,0,7);x.fill()}x.restore()}
function stormFx(t){if(time>30||!playing)return;x.save();if(Math.random()<.012){x.strokeStyle='rgba(224,242,254,.85)';x.lineWidth=2.5;x.shadowColor='#a5f3fc';x.shadowBlur=18;let lx=60+Math.random()*(W-120);x.beginPath();x.moveTo(lx,110);for(let i=0;i<6;i++){lx+=(Math.random()-.5)*56;x.lineTo(lx,110+i*54)}x.stroke();beep(90,.18,'sawtooth',.025)}x.restore()}
function feverAura(t){if(combo<15)return;x.save();x.translate(ship.x,ship.y);for(let i=0;i<2;i++){x.strokeStyle=`rgba(240,171,252,${.55-i*.2})`;x.lineWidth=2.5;x.shadowColor='#e879f9';x.shadowBlur=22;x.beginPath();x.arc(0,0,66+i*13+Math.sin(t/140+i)*4,t/500+i*2.1,t/500+i*2.1+4.4);x.stroke()}x.restore()}
function music(dt){if(!soundOn||!playing)return;musicT-=dt;if(musicT<=0){musicT=.42;const bass=[110,110,131,98,110,110,165,147][beat++%8];beep(bass,.34,'triangle',.028);if(beat%4===0)beep(bass*4,.12,'sine',.012)}}

function draw(){x.save();x.clearRect(0,0,W,H);
let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#050816');g.addColorStop(.6,'#1e1b4b');g.addColorStop(1,'#831843');x.fillStyle=g;x.fillRect(0,0,W,H);
if(shake>0.3)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
try{x.filter='saturate(.82) brightness(.58) contrast(1.08)'}catch(e){}
drawCover(img.arena,scroll);
try{x.filter='none'}catch(e){}
// cinematic grade + vignette
let vg=x.createRadialGradient(W/2,H*.42,H*.25,W/2,H*.5,H*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,6,24,.58)');x.fillStyle=vg;x.fillRect(0,0,W,H);
x.fillStyle='rgba(6,8,32,.14)';x.fillRect(0,0,W,H);let lane=x.createLinearGradient(0,0,W,0);lane.addColorStop(0,'rgba(3,6,24,.42)');lane.addColorStop(.5,'rgba(3,6,24,.05)');lane.addColorStop(1,'rgba(3,6,24,.42)');x.fillStyle=lane;x.fillRect(0,0,W,H);
// v12 clean arena: no warp grid overlay
trafficLights(performance.now());
// v14 edge tower parallax + lane rails (depth without cluttering center)
x.save();for(let i=0;i<7;i++){const ty=((i*173+scroll*1.9)%(H+220))-110,th=90+(i%3)*46;
x.fillStyle='rgba(4,10,34,.5)';x.fillRect(-6,ty,34,th);x.fillRect(W-28,ty+52,34,th);
x.fillStyle=i%2?'rgba(103,232,249,.75)':'rgba(251,191,36,.75)';
for(let wy=0;wy<4;wy++){x.globalAlpha=.45+.4*Math.sin(performance.now()/420+i+wy);x.fillRect(8,ty+12+wy*20,5,3);x.fillRect(W-14,ty+64+wy*20,5,3)}}
x.globalAlpha=1;x.strokeStyle='rgba(103,232,249,.16)';x.lineWidth=2;x.setLineDash([16,26]);x.lineDashOffset=-scroll*2;
x.beginPath();x.moveTo(44,0);x.lineTo(44,H);x.moveTo(W-44,0);x.lineTo(W-44,H);x.stroke();x.setLineDash([]);x.restore();
// phase color grade
x.fillStyle=time>45?'rgba(251,191,36,.05)':time>30?'rgba(34,211,238,.04)':time>10?'rgba(244,63,94,.06)':'rgba(217,70,239,.10)';x.fillRect(0,0,W,H);
motes.forEach(m=>{x.globalAlpha=m.o*(0.6+0.4*Math.sin(performance.now()/700+m.x));x.fillStyle='#a5f3fc';x.beginPath();x.arc(m.x,m.y,m.s,0,7);x.fill()});x.globalAlpha=1;
// items
items.forEach(it=>{x.globalAlpha=document.body.classList.contains('result')?.32:1;const bob=Math.sin(performance.now()/280+it.ph)*3;x.save();x.translate(it.x,it.y+bob);
const glow=it.type==='mine'?'rgba(255,45,85,.34)':it.type==='ring'?'rgba(84,224,255,.34)':it.type==='shield'?'rgba(190,90,255,.34)':it.type==='magnet'?'rgba(250,204,21,.36)':it.type==='repair'?'rgba(34,197,94,.36)':'rgba(34,211,238,.36)';
let rg=x.createRadialGradient(0,0,2,0,0,26);rg.addColorStop(0,glow);rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.beginPath();x.arc(0,0,26,0,7);x.fill();
x.scale(.84,.84);drawItem(x,it.type,performance.now()+it.ph*1000);
x.restore()});x.globalAlpha=1;
// hazard edge warnings (shape + color, readable at a glance)
items.filter(i=>i.type==='mine'&&i.y<130).forEach(i=>{x.save();x.translate(i.x,118);x.fillStyle='#fb7185';x.shadowColor='#f43f5e';x.shadowBlur=12;x.beginPath();x.moveTo(0,14);x.lineTo(-11,-4);x.lineTo(11,-4);x.closePath();x.fill();x.restore()});
drones.forEach(d=>drawDrone(d,performance.now()));
// v14 enemy HP pips + kind tag + spawn warning chevrons
drones.forEach(d=>{x.save();if(d.y<46){x.translate(d.x,112);x.fillStyle='#f43f5e';x.shadowColor='#f43f5e';x.shadowBlur=12;x.beginPath();x.moveTo(0,13);x.lineTo(-12,-5);x.lineTo(12,-5);x.closePath();x.fill();x.fillStyle='#fff';x.font='1000 10px system-ui';x.textAlign='center';x.fillText('!',0,5)}
else{const max=d.elite?7:d.kind==='sniper'?4:d.kind==='gunner'?3:2;for(let i=0;i<max;i++){x.fillStyle=i<d.hp?'#fb7185':'rgba(255,255,255,.18)';x.fillRect(d.x-(max*9)/2+i*9,d.y+42,7,3.5)}
if(d.kind){x.fillStyle='rgba(255,225,230,.85)';x.font='800 8px system-ui';x.textAlign='center';x.fillText(d.kind.toUpperCase(),d.x,d.y+56)}}x.restore()});
drawBoss(performance.now());
// v14 boss intro warning stripes + letterbox
if(boss&&boss.intro>0){x.save();x.fillStyle='rgba(2,4,16,.72)';x.fillRect(0,0,W,54);x.fillRect(0,H-54,W,54);
for(let i=-2;i<16;i++){x.fillStyle=i%2?'rgba(244,63,94,.85)':'rgba(251,191,36,.85)';x.save();x.translate(i*38,54);x.rotate(.6);x.fillRect(0,-8,19,16);x.restore();
x.save();x.translate(i*38,H-54);x.rotate(.6);x.fillRect(0,-8,19,16);x.restore()}
x.fillStyle='#fff';x.font='italic 1000 25px system-ui';x.textAlign='center';x.shadowColor='#f43f5e';x.shadowBlur=18;x.fillText('⚠ GATEKEEPER INBOUND',W/2,H-72);x.restore()}stormFx(performance.now());feverAura(performance.now());
bullets.forEach(b=>{x.save();x.strokeStyle='rgba(34,211,238,.45)';x.lineWidth=2;x.beginPath();x.moveTo(b.x,b.y+34);x.lineTo(b.x,b.y);x.stroke();x.fillStyle='#a5f3fc';x.shadowColor='#22d3ee';x.shadowBlur=12;x.beginPath();x.ellipse(b.x,b.y,4,15,0,0,7);x.fill();x.restore()});
ebullets.forEach(b=>{x.save();x.fillStyle='#fda4af';x.shadowColor='#f43f5e';x.shadowBlur=14;x.beginPath();x.arc(b.x,b.y,6,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(b.x,b.y,2.2,0,7);x.fill();x.restore()});
if(well){x.save();x.translate(well.x,well.y);x.strokeStyle='rgba(167,139,250,.85)';x.lineWidth=3;x.shadowColor='#8b5cf6';x.shadowBlur=20;for(let i=0;i<3;i++){x.beginPath();x.arc(0,0,18+i*13,performance.now()/300+i,performance.now()/300+i+4.2);x.stroke()}x.fillStyle='#0f0524';x.beginPath();x.arc(0,0,13,0,7);x.fill();x.restore()}
// trail + particles
parts.forEach(p=>{x.globalAlpha=Math.max(0,1-p.t/p.life);x.fillStyle=p.col;x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()});x.globalAlpha=1;
// v13: chain arcs, nova shockwave, rain, engine flame, support wings
arcs.forEach(a=>{x.save();x.strokeStyle='rgba(165,243,252,.9)';x.lineWidth=2;x.shadowColor='#22d3ee';x.shadowBlur=14;x.beginPath();x.moveTo(a.x1,a.y1);for(let i=1;i<5;i++)x.lineTo(a.x1+(a.x2-a.x1)*i/5+(Math.random()-.5)*22,a.y1+(a.y2-a.y1)*i/5+(Math.random()-.5)*22);x.lineTo(a.x2,a.y2);x.stroke();x.restore()});
if(novaFx>0){x.save();x.translate(ship.x,ship.y);x.strokeStyle=`rgba(240,171,252,${novaFx})`;x.lineWidth=6;x.shadowColor='#e879f9';x.shadowBlur=30;x.beginPath();x.arc(0,0,(1-novaFx)*430,0,7);x.stroke();x.restore()}
if(playing&&time<=30&&time>10){x.save();x.strokeStyle='rgba(186,230,253,.34)';x.lineWidth=1.4;for(let i=0;i<42;i++){const rx=(i*89+performance.now()/7)%W,ry=(i*151+performance.now()/1.7)%H;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-7,ry+26);x.stroke()}x.restore()}
if(playing){x.save();x.translate(ship.x,ship.y+58);let fl=26+Math.sin(performance.now()/45)*7+(dashT>0?34:0);let fg2=x.createLinearGradient(0,0,0,fl+22);fg2.addColorStop(0,'rgba(255,255,255,.95)');fg2.addColorStop(.35,'rgba(34,211,238,.85)');fg2.addColorStop(1,'rgba(167,139,250,0)');x.fillStyle=fg2;x.beginPath();x.moveTo(-9,0);x.quadraticCurveTo(0,fl+24,9,0);x.closePath();x.fill();x.restore();
for(let i=0;i<upg.wing;i++){x.save();x.translate(ship.x+(i%2?58:-58),ship.y+8+Math.sin(performance.now()/300+i)*4);x.rotate(ship.tilt);x.scale(.42,.42);drawShip(x,1);x.restore()}}
// v14 dash afterimages + pickup fly-to-HUD streaks
after.forEach(a=>{x.save();x.globalAlpha=a.t*.4;x.translate(a.x,a.y);x.rotate(a.tilt);x.scale(.62,.62);drawShip(x,1);x.restore()});
flyers.forEach(f=>{x.save();x.strokeStyle=f.col;x.lineWidth=2.5;x.shadowColor=f.col;x.shadowBlur=10;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(f.x+(70-f.x)*.18,f.y+(46-f.y)*.18);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(f.x,f.y,3.5,0,7);x.fill();x.restore()});
// ship shadow, glow, sprite
x.save();x.translate(ship.x,ship.y+66);x.fillStyle='rgba(10,8,40,.35)';x.beginPath();x.ellipse(0,0,52,12,0,0,7);x.fill();x.restore();
let sg=x.createRadialGradient(ship.x,ship.y,4,ship.x,ship.y,70);sg.addColorStop(0,'rgba(34,211,238,.32)');sg.addColorStop(1,'rgba(167,139,250,0)');x.fillStyle=sg;x.beginPath();x.arc(ship.x,ship.y,70,0,7);x.fill();
x.save();x.translate(ship.x,ship.y);x.rotate(ship.tilt);
if(img.ship.complete&&img.ship.naturalWidth){try{x.filter=SKINS[skin].f}catch(e){}const sw=document.body.classList.contains('menu')?172:104,sh=sw*img.ship.naturalHeight/img.ship.naturalWidth;x.shadowColor='rgba(34,211,238,.55)';x.shadowBlur=22;x.drawImage(img.ship,-sw/2,-sh/2,sw,sh);try{x.filter='none'}catch(e){}}else drawShip(x,1.05);
x.restore();
x.save();x.fillStyle='#fff';x.shadowColor='#22d3ee';x.shadowBlur=10;x.beginPath();x.arc(ship.x,ship.y,4,0,7);x.fill();x.restore();
if(shield){x.save();x.translate(ship.x,ship.y-6);x.strokeStyle='rgba(226,180,255,.9)';x.lineWidth=2;x.shadowColor='#be5aff';x.shadowBlur=18;
x.beginPath();x.arc(0,0,54,0,7);x.fillStyle='rgba(168,85,247,.08)';x.fill();x.stroke();x.restore()}
if(playing&&dashCD>0){x.save();x.strokeStyle='rgba(103,232,249,.55)';x.lineWidth=3;x.beginPath();x.arc(ship.x,ship.y,54,-Math.PI/2,-Math.PI/2+(1-dashCD/upg.dashCDMax)*6.283);x.stroke();x.restore()}if(dashT>0){x.save();x.strokeStyle='rgba(84,224,255,.75)';x.lineWidth=3;x.beginPath();x.arc(ship.x,ship.y,56,0,7);x.stroke();x.restore()}
// foreground cloud wisps (parallax depth)
x.save();for(let i=0;i<6;i++){const wy=((i*210+scroll*2.6)%(H+180))-90,wx=(i%2?W-40:40)+Math.sin(performance.now()/1600+i)*22;
let wg=x.createRadialGradient(wx,wy,4,wx,wy,120);wg.addColorStop(0,'rgba(224,242,254,.20)');wg.addColorStop(1,'rgba(224,242,254,0)');x.fillStyle=wg;x.beginPath();x.ellipse(wx,wy,130,34,0,0,7);x.fill()}x.restore();
if(dashT>0||(playing&&time<=10)){x.save();x.strokeStyle='rgba(165,243,252,.5)';x.lineWidth=2;for(let i=0;i<26;i++){const sx=(i*97+((performance.now()/3)%97))%W,sy=(i*173+performance.now()/2.2)%H;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx,sy+34+(i%4)*12);x.stroke()}x.restore()}
if(playing&&(combo>=15||lives<=1)){x.save();const ec=lives<=1?'244,63,94':'240,171,252';const pulse=.16+.1*Math.sin(performance.now()/180);
let eg2=x.createRadialGradient(W/2,H/2,H*.34,W/2,H/2,H*.72);eg2.addColorStop(0,'rgba(0,0,0,0)');eg2.addColorStop(1,`rgba(${ec},${pulse})`);x.fillStyle=eg2;x.fillRect(0,0,W,H);x.restore()}
if(flash>0){x.fillStyle=`rgba(244,63,94,${flash*.32})`;x.fillRect(0,0,W,H)}
floats.forEach(f=>{x.globalAlpha=Math.max(0,f.life);x.fillStyle=f.col;x.font='1000 21px system-ui';x.textAlign='center';x.shadowColor='#000';x.shadowBlur=8;x.fillText(f.t,f.x,f.y)});x.globalAlpha=1;
if(slow>0){x.fillStyle='rgba(84,224,255,.10)';x.fillRect(0,0,W,H)}
if(time<=10&&playing){x.fillStyle='#f0abfc';x.font='italic 1000 31px system-ui';x.textAlign='center';x.shadowColor='#000';x.shadowBlur=14;x.fillText('OVERDRIVE ×2',W/2,138)}
x.restore();
$('score').textContent=score;$('time').textContent=Math.max(0,Math.ceil(time));$('time').style.color=time<=10&&playing?'#f0abfc':'#fff';$('lives').textContent='♥'.repeat(Math.max(0,lives))||'—';
$('mission').textContent=mission();$('phaseFill').style.width=((60-time)/60*100)+'%';
const pw=[];if(shield)pw.push('🛡 SHIELD READY');if(magnet>0)pw.push('🧲 MAGNET '+Math.ceil(magnet)+'s');if(slow>0)pw.push('◐ SLOW-MO '+slow.toFixed(1)+'s');if(dashCD>0)pw.push('↯ DASH '+dashCD.toFixed(1)+'s');$('powerTray').innerHTML=pw.map(t=>`<span>${t}</span>`).join('');
$('combo').textContent=combo>=3?combo+'× COMBO · SCORE ×'+Math.min(5,1+Math.floor(combo/4))*(time<=10?2:1):'';$('comboFill').style.width=(combo>=3?Math.max(0,comboT/upg.comboHold*100):0)+'%';
if(challengeScore){$('ghostYou').style.width=Math.min(100,score/challengeScore*100)+'%';const d=score-Math.round(challengeScore*(60-time)/60);$('ghostText').textContent=`⚔ Ghost pace vs ${challengeName} · ${d>=0?'+':''}${d} pts · target ${challengeScore}`}
$('nova').textContent=nova>=100?'NOVA!':'NOVA '+Math.floor(nova)+'%';$('nova').style.opacity=nova>=100?1:.62;$('dash').textContent=dashCD>0?Math.ceil(dashCD):'DASH';$('dash').style.opacity=dashCD>0?.55:1}
function hit(it){const mult=Math.min(5,1+Math.floor(combo/4))*(time<=10?2:1);
if(it.type==='mine'){if(seenHints<2){hint('Mine! Skim it +15 or DASH through',2.4);seenHints++;localStorage.setItem('nimbusHints',seenHints)}if(dashT>0){burst(it.x,it.y,'#67e8f9',24,260);floatText(it.x,it.y-34,'DASH THROUGH!','#a5f3fc');score+=20;beep(1240,.12,'triangle',.06);return}if(shield){shield=false;burst(it.x,it.y,'#cd8cff',30,260);floatText(it.x,it.y-34,'SHIELD BLOCK!','#cd8cff');beep(520,.16,'triangle',.07);return}
lives--;hits++;streak=0;flash=document.body.classList.contains('reduced')?0:.55;combo=0;comboT=0;shake=document.body.classList.contains('reduced')?0:20;burst(it.x,it.y,'#ff4d6d',34,300);floatText(it.x,it.y-34,'HULL HIT','#ff8fa3');beep(130,.28,'sawtooth',.07);if(navigator.vibrate)navigator.vibrate(90);if(lives<=0)end();return}
combo++;comboT=upg.comboHold;nova=Math.min(100,nova+7);flyers.push({x:it.x,y:it.y,t:0,col:it.type==='ring'?'#54e0ff':it.type==='shield'?'#cd8cff':it.type==='magnet'?'#facc15':'#22d3ee'});if(seenHints<2&&caught===0&&it.type==='orb'){hint('Combo builds ×5 — keep catching!',2.4);seenHints++;localStorage.setItem('nimbusHints',seenHints)}maxCombo=Math.max(maxCombo,combo);if(Math.hypot(it.x-ship.x,it.y-ship.y)<22&&(it.type==='orb'||it.type==='ring')){perfect++;perfectStreak++;if(perfectStreak===5){score+=75;banner('PERFECT ×5 +75')}score+=5*mult;floatText(ship.x,ship.y-86,'PERFECT +'+5*mult,'#f0abfc')}
if(it.type==='shield'){shield=true;score+=15*mult;burst(it.x,it.y,'#cd8cff',26,220);floatText(it.x,it.y-34,'SHIELD UP','#cd8cff');beep(740,.16,'triangle',.06)}
else if(it.type==='magnet'){magnet=8;score+=15*mult;burst(it.x,it.y,'#facc15',28,230);floatText(it.x,it.y-34,'MAGNET 8s','#fde68a');beep(840,.18,'triangle',.06)}
else if(it.type==='repair'){lives=Math.min(3,lives+1);score+=15*mult;burst(it.x,it.y,'#4ade80',28,230);floatText(it.x,it.y-34,'HULL +1','#86efac');beep(700,.18,'triangle',.06)}
else if(it.type==='ring'){slow=2.6;score+=25*mult;caught++;burst(it.x,it.y,'#54e0ff',28,230);floatText(it.x,it.y-34,'+'+25*mult+' SLOW-MO','#8becff');beep(920,.16,'sine',.06)}
else{caught++;if(combo>=10)items.filter(o=>o!==it&&o.type==='orb'&&Math.hypot(o.x-it.x,o.y-it.y)<190).slice(0,3).forEach(o=>arcs.push({x1:it.x,y1:it.y,x2:o.x,y2:o.y,t:.28}));score+=10*mult*(MOD.n==='STORM FRONT'?1.25:1);burst(it.x,it.y,'#22d3ee',20,200);floatText(it.x,it.y-34,'+'+10*mult);beep(620+Math.min(500,combo*28),.08,'sine',.045)}
if(!missionDone&&caught>=20&&maxCombo>=10){missionDone=true;banner('MISSION COMPLETE +100');score+=100;beep(1320,.22,'triangle',.07)}if(combo>=20)achieve('combo20','20× COMBO');if(combo>0&&combo%10===0){banner(combo+'× COMBO!');beep(1040,.2,'triangle',.07)}}
function loop(t){if(!playing||paused)return;let dt=Math.min(.05,(t-last)/1000);last=t;
fpsAvg=fpsAvg*.95+(1/Math.max(dt,.001))*.05;quality=fpsAvg<42?.45:fpsAvg<54?.7:1; // v14 adaptive particle quality
tlT+=dt;if(tlT>=1){tlT=0;timeline.push(score)}
flyers.forEach(f=>{f.t+=dt*2.1;f.x+=(70-f.x)*dt*7;f.y+=(46-f.y)*dt*7});flyers=flyers.filter(f=>f.t<1);
after.forEach(a=>a.t-=dt*2.6);after=after.filter(a=>a.t>0);
if(dashT>0)after.push({x:ship.x,y:ship.y,tilt:ship.tilt,t:1});if(hitstop>0){hitstop-=dt;draw();requestAnimationFrame(loop);return}music(dt);const rawDt=dt;if(slow>0){slow-=dt;dt*=.45}
if(countdown>0){countdown-=rawDt;const cd=$('countdown');cd.classList.remove('hidden');cd.textContent=countdown>0.9?'3':countdown>0.45?'2':'1';if(countdown<=0)cd.classList.add('hidden')}else time-=rawDt;hintT=Math.max(0,hintT-rawDt);if(hintT===0)$('hint').style.opacity=0;const ph=time>45?1:time>30?2:time>10?3:4;if(ph>phase){phase=ph;if(ph===2)banner('PHASE 2 · STORM RISING');if(ph===3)banner('PHASE 3 · MINE FRONT')}scroll+=rawDt*(playing?26:8);spawn-=dt;
if(countdown<=0&&spawn<=0){spawnItem();spawn=Math.max(.30,.78-(60-time)*.0075-(MOD.n==='CHARGE BLOOM'?.14:0))}
if(comboT>0){comboT-=rawDt;if(comboT<=0)combo=0}
dashCD=Math.max(0,dashCD-rawDt);dashT=Math.max(0,dashT-rawDt);magnet=Math.max(0,magnet-rawDt);waveT-=rawDt;if(countdown<=0&&waveT<=0){spawnWave();waveT=6.5+rng()*2.5}
// smooth ship follow + tilt + trail
const px=ship.x,py=ship.y,k=1-Math.pow(.0001,rawDt);ship.x+=(target.x-ship.x)*k;ship.y+=(target.y-ship.y)*k;
ship.vx=(ship.x-px)/Math.max(rawDt,.001);ship.tilt+=((Math.max(-.38,Math.min(.38,ship.vx*.00055)))-ship.tilt)*.12;
if(Math.random()<.75)parts.push({x:ship.x+(Math.random()-.5)*26,y:ship.y+58,vx:-ship.vx*.08,vy:150+Math.random()*90,life:.5,t:0,s:2.5+Math.random()*3.5,col:dashT>0?'#f472b6':'#22d3ee'});
motes.forEach(m=>{m.y+=m.v;if(m.y>H+4){m.y=-4;m.x=Math.random()*W}});

// v10 combat loop
fireT-=rawDt;if(countdown<=0&&fireT<=0){fireT=.17;const streams=1+upg.twin;shots+=streams+upg.wing;for(let i=0;i<streams;i++)bullets.push({x:ship.x+(i-(streams-1)/2)*16,y:ship.y-52,vx:(i-(streams-1)/2)*36,vy:-640});
for(let i=0;i<upg.wing;i++)bullets.push({x:ship.x+(i%2?58:-58),y:ship.y-6,vx:0,vy:-620})}
droneT-=rawDt;if(countdown<=0&&droneT<=0&&time>14){spawnDrones();droneT=(MOD.n==='ACE SKY'?5.2:7)+rng()*3}
if(countdown<=0&&time<=12&&!boss&&!bossDone)spawnBoss();
if(!choice1&&time<=42&&countdown<=0){choice1=true;offerChoice();return}
if(!choice2&&time<=22&&countdown<=0){choice2=true;offerChoice();return}
if(!well&&time<36&&time>34)well={x:110+rng()*300,y:300+rng()*220,t:5};
if(well){well.t-=rawDt;items.forEach(it=>{const dx=well.x-it.x,dy=well.y-it.y,d=Math.hypot(dx,dy);if(d>24){it.x+=dx/d*120*dt;it.y+=dy/d*120*dt}});if(well.t<=0)well=null}
arcs.forEach(a=>a.t-=rawDt);arcs=arcs.filter(a=>a.t>0);novaFx=Math.max(0,novaFx-rawDt*1.4);warps.forEach(w=>w.t+=rawDt*1.8);warps=warps.filter(w=>w.t<1);
bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt});bullets=bullets.filter(b=>b.y>-30);
drones.forEach(d=>{d.flash=Math.max(0,(d.flash||0)-rawDt*8);if(d.kind==='kamikaze'){const a=Math.atan2(ship.y-d.y,ship.x-d.x);d.x+=Math.cos(a)*128*dt;d.y+=Math.sin(a)*128*dt}else if(d.kind==='weaver'){d.y+=118*dt;d.x+=Math.sin(performance.now()/240+d.ph)*150*dt}else if(d.kind==='carrier'){d.y+=52*dt}else{d.y+=86*dt;d.x+=Math.sin(performance.now()/620+d.ph)*46*dt}d.shoot-=rawDt;
if(d.kind==='sniper'){if(d.y<150)d.y+=70*dt;else d.x+=Math.sin(performance.now()/900+d.ph)*38*dt;d.aim=d.shoot<.85?1:0;
if(d.shoot<=0){d.shoot=2.7;const a=Math.atan2(ship.y-d.y,ship.x-d.x);ebullets.push({x:d.x,y:d.y+24,vx:Math.cos(a)*390,vy:Math.sin(a)*390,sniper:true});beep(1500,.08,'square',.03)}}
else if(d.shoot<=0&&d.y>40&&d.y<520&&d.kind!=='kamikaze'){d.shoot=d.kind==='gunner'?1.25:2.1+rng()*1.4;const a=Math.atan2(ship.y-d.y,ship.x-d.x);const n=d.kind==='gunner'?3:1;for(let j=0;j<n;j++){const aa=a+(j-(n-1)/2)*.18;ebullets.push({x:d.x,y:d.y+22,vx:Math.cos(aa)*205,vy:Math.sin(aa)*205})}}});
drones=drones.filter(d=>d.y<H+60&&d.hp>0);
if(boss){boss.t+=rawDt;if(boss.intro>0){boss.intro-=rawDt;boss.y+=(222-boss.y)*rawDt*2.4}else boss.x=W/2+Math.sin(boss.t*.75)*118;boss.shoot-=rawDt;
if(boss.hp<boss.max*.65&&Math.random()<.5*quality)parts.push({x:boss.x+(Math.random()-.5)*170,y:boss.y+(Math.random()-.5)*50,vx:(Math.random()-.5)*30,vy:-46-Math.random()*40,life:.9,t:0,s:5+Math.random()*7,col:boss.hp<boss.max*.3?'#fb923c':'rgba(148,163,184,.8)'}); // v14 boss damage smoke/fire
boss.laserT-=rawDt;if(boss.laserT<=0&&boss.laser<=0){boss.laser=.95;boss.laserT=3.4;banner('LASER — MOVE!')}if(boss.laser>0){boss.laser-=rawDt;if(boss.laser<.45&&Math.abs(ship.x-boss.x)<26&&dashT<=0&&!boss.laserHit){boss.laserHit=true;hit({type:'mine',x:ship.x,y:ship.y})}if(boss.laser<=0)boss.laserHit=false}
if(boss.shoot<=0){const enrage=boss.hp<boss.max*.3;boss.shoot=enrage?.62:1.05;for(let i=-2;i<=2;i++){const a=Math.PI/2+i*.34+(enrage?Math.sin(boss.t*3)*.22:0);ebullets.push({x:boss.x,y:boss.y+52,vx:Math.cos(a)*225,vy:Math.sin(a)*225})}if(enrage&&!boss.enraged){boss.enraged=true;banner('GATEKEEPER ENRAGED');spawnDrones()}}}
ebullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;
const bd=Math.hypot(b.x-ship.x,b.y-ship.y);if(!b.grazed&&bd<46&&bd>=20){b.grazed=true;graze++;score+=5;floatText(ship.x,ship.y-92,'GRAZE +5','#f0abfc');if(graze>=10)achieve('graze10','BULLET GRAZER')}if(bd<20){b.y=H+999;if(dashT<=0)hit({type:'mine',x:b.x,y:ship.y})}});
ebullets=ebullets.filter(b=>b.y<H+40&&b.y>-40);
bullets.forEach(b=>{drones.forEach(d=>{if(b.y>-99&&Math.hypot(b.x-d.x,b.y-d.y)<30){b.y=-999;shotHits++;d.hp--;d.flash=1;burst(d.x,d.y,'#fda4af',10,180);
if(d.hp<=0){kills++;nova=Math.min(100,nova+5);streak++;bestStreak=Math.max(bestStreak,streak);gems+=(d.elite?10:3)*(MOD.n==='GEM RUSH'?2:1)+(MOD.n==='ACE SKY'?1:0);score+=d.elite?90:30;if(streak>0&&streak%5===0){banner(streak+' KILL STREAK');score+=50}explode(d.x,d.y);floatText(d.x,d.y-30,(d.elite?'+90 ◆10 ELITE':'+30 ◆3'),'#fde68a');beep(520,.14,'triangle',.06);if(d.kind==='carrier'){spawnItem('orb',d.x-34,d.y);spawnItem('shield',d.x,d.y);spawnItem('orb',d.x+34,d.y);achieve('carrier','CARRIER DOWN')}else if(rng()<.22)spawnItem(rng()<.5?'orb':'magnet',d.x,d.y);if(kills>=25)achieve('ace25','25 DRONES DOWN')}}});
if(boss&&b.y>-99&&Math.abs(b.x-boss.x)<118&&Math.abs(b.y-boss.y)<58){b.y=-999;shotHits++;boss.hp--;score+=5;if((boss.hp===60||boss.hp===30)&&!boss['core'+boss.hp]){boss['core'+boss.hp]=1;score+=100;gems+=8;banner('CORE CRACKED +100');explode(boss.x+(boss.hp===60?-64:64),boss.y,'#fbbf24');slow=Math.max(slow,.7)}burst(b.x,b.y,'#fda4af',6,150);
if(boss.hp<=0){bossDone=true;gems+=25*(MOD.n==='GEM RUSH'?2:1);score+=300;explode(boss.x,boss.y,'#f472b6');banner('BOSS BREAK +300');achieve('boss','GATEKEEPER BROKEN');hitstop=.09;floatText(boss.x,boss.y,'◆ +25','#fde68a');boss=null;ebullets=[]}}});
drones.forEach(d=>{if(Math.hypot(d.x-ship.x,d.y-ship.y)<44){d.hp=0;explode(d.x,d.y);if(dashT<=0)hit({type:'mine',x:d.x,y:d.y});else score+=20}});

items.forEach(it=>{if(magnet>0&&it.type!=='mine'){const dx=ship.x-it.x,dy=ship.y-it.y,d0=Math.hypot(dx,dy);if(d0<upg.magnetR&&d0>1){it.x+=dx/d0*260*dt;it.y+=dy/d0*260*dt}}it.y+=it.vy*dt;it.rot+=it.vr*dt;const d=Math.hypot(it.x-ship.x,it.y-ship.y);
if(it.type==='mine'&&!it.near&&d<88&&d>=48&&it.y>ship.y-30){it.near=true;nearMiss++;score+=15;floatText(ship.x,ship.y-96,'NEAR MISS +15','#8becff');beep(1180,.09,'sine',.04)}
if(d<48){it.y=H+999;hit(it)}});
items=items.filter(i=>i.y<H+70);
parts.forEach(p=>{p.t+=rawDt;p.x+=p.vx*rawDt;p.y+=p.vy*rawDt;p.vy+=130*rawDt});parts=parts.filter(p=>p.t<p.life);
// foreground cloud wisps (parallax depth)
x.save();for(let i=0;i<6;i++){const wy=((i*210+scroll*2.6)%(H+180))-90,wx=(i%2?W-40:40)+Math.sin(performance.now()/1600+i)*22;
let wg=x.createRadialGradient(wx,wy,4,wx,wy,120);wg.addColorStop(0,'rgba(224,242,254,.20)');wg.addColorStop(1,'rgba(224,242,254,0)');x.fillStyle=wg;x.beginPath();x.ellipse(wx,wy,130,34,0,0,7);x.fill()}x.restore();
if(dashT>0||(playing&&time<=10)){x.save();x.strokeStyle='rgba(165,243,252,.5)';x.lineWidth=2;for(let i=0;i<26;i++){const sx=(i*97+((performance.now()/3)%97))%W,sy=(i*173+performance.now()/2.2)%H;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx,sy+34+(i%4)*12);x.stroke()}x.restore()}
if(flash>0){x.fillStyle=`rgba(244,63,94,${flash*.32})`;x.fillRect(0,0,W,H)}
floats.forEach(f=>{f.y-=42*rawDt;f.life-=rawDt*.85});floats=floats.filter(f=>f.life>0);
shake*=.86;flash=Math.max(0,flash-rawDt*1.6);draw();
if(time<=10&&time+rawDt>10)banner('OVERDRIVE ×2');
if(time<=0){time=0;draw();end()}else requestAnimationFrame(loop)}
function move(e){const r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;
target.x=Math.max(58,Math.min(W-58,(p.clientX-r.left)/r.width*W));
target.y=Math.max(150,Math.min(H-92,(p.clientY-r.top)/r.height*H))}
let lastTap=0;
c.addEventListener('pointerdown',e=>{move(e);const now=performance.now();if(now-lastTap<320)dash();lastTap=now});
c.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')move(e)});
c.addEventListener('touchmove',e=>{move(e);e.preventDefault()},{passive:false});
function dash(){if(!playing||paused||dashCD>0)return;dashT=.38;dashCD=upg.dashCDMax;target.y=Math.max(150,target.y-120);burst(ship.x,ship.y+54,'#54e0ff',22,240);beep(980,.14,'triangle',.06);if(navigator.vibrate)navigator.vibrate(35)}
$('dash').onclick=dash;
function fireNova(){if(!playing||paused||nova<100)return;nova=0;novaFx=1;ebullets=[];items.filter(i=>i.type==='mine').forEach(i=>{burst(i.x,i.y,'#f0abfc',16,240);i.y=H+999;score+=15});drones.forEach(d=>{d.hp-=3;d.flash=1;if(d.hp<=0){kills++;gems+=3;score+=30;explode(d.x,d.y)}});if(boss){boss.hp-=14;score+=70;explode(boss.x,boss.y,'#e879f9')}banner('NOVA PULSE');beep(220,.35,'sawtooth',.08);beep(1320,.25,'triangle',.06);if(navigator.vibrate)navigator.vibrate(70);achieve('nova','NOVA PULSE')}
$('nova').onclick=fireNova;
addEventListener('keydown',e=>{const kk=e.key.toLowerCase();if(e.key==='ArrowLeft'||kk==='a')target.x-=34;if(e.key==='ArrowRight'||kk==='d')target.x+=34;if(e.key==='ArrowUp'||kk==='w')target.y-=30;if(e.key==='ArrowDown'||kk==='s')target.y+=30;if(e.key==='Escape'&&playing)togglePause();if(e.key===' '){e.preventDefault();playing?dash():reset()}if(e.key==='p'||e.key==='P')togglePause();if(kk==='n')fireNova()});
function togglePause(){if(!playing)return;paused=!paused;$('pause').textContent=paused?'▶':'⏸';$('pauseOverlay').classList.toggle('hidden',!paused);if(!paused){last=performance.now();requestAnimationFrame(loop)}else draw()}
function applySettings(){$('setMotion').textContent='Motion: '+(document.body.classList.contains('reduced')?'Calm':'Full');$('setContrast').textContent='Contrast: '+(document.body.classList.contains('contrast')?'High':'Std');$('setDash').textContent='DASH: '+(document.body.classList.contains('dashLeft')?'Left':'Right')}
[['setMotion','reduced','nimbusReduced'],['setContrast','contrast','nimbusContrast'],['setDash','dashLeft','nimbusDashLeft']].forEach(([id,cls,key])=>{if(localStorage.getItem(key)==='1')document.body.classList.add(cls);$(id).onclick=()=>{document.body.classList.toggle(cls);localStorage.setItem(key,document.body.classList.contains(cls)?'1':'0');applySettings()}});applySettings();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing&&!paused)togglePause()});
addEventListener('blur',()=>{if(playing&&!paused)togglePause()});
c.addEventListener('contextmenu',e=>e.preventDefault());
$('pause').onclick=togglePause;$('resume').onclick=togglePause;$('restartPause').onclick=()=>{paused=false;$('pauseOverlay').classList.add('hidden');reset()};
$('sound').textContent=soundOn?'🔊':'🔇';$('sound').onclick=()=>{soundOn=!soundOn;localStorage.setItem('nimbusSound',soundOn?'1':'0');$('sound').textContent=soundOn?'🔊':'🔇';toast(soundOn?'Sound on':'Sound off')};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(o=>o.classList.toggle('on',o===b));document.querySelectorAll('.sheet').forEach(s=>s.classList.toggle('on',s.id==='sheet-'+b.dataset.sheet));document.body.dataset.sheet=b.dataset.sheet});
// Sky Coach tutorial
const COACH=[['assets/ship-v5.png','Drag the racer','Your ship follows your finger anywhere on screen. Keep it low to react, high to grab charge early.'],['assets/item-orb.png','Chain the charge','Charge orbs build your combo to ×5. The meter drains fast — keep catching to hold the multiplier.'],['assets/item-mine.png','Respect the mines','Storm mines cost a hull heart. Skim one for +15 style, or DASH straight through with brief invincibility.'],['assets/item-magnet.png','Grab the power cores','Portal slows time, shield blocks a mine, magnet pulls charge in, repair restores hull.'],['assets/item-ring.png','NOVA + duel','Catches and kills charge NOVA — tap it to clear mines and bullets. Final 10s OVERDRIVE ×2; challenge links replay this exact seeded sky.']];
let coachI=0;
function showCoach(i){coachI=i;$('coachStep').textContent=(i+1)+'/5';$('coachIcon').innerHTML=`<img src="${COACH[i][0]}" alt="" style="width:58px;height:58px;object-fit:contain">`;$('coachTitle').textContent=COACH[i][1];$('coachText').textContent=COACH[i][2];$('coachDots').innerHTML=COACH.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('');$('coachNext').textContent=i===4?'▶ Play 60s':'Next';$('menu').classList.add('hidden');$('coach').classList.remove('hidden')}
$('coachBtn').onclick=()=>showCoach(0);
$('coachSkip').onclick=()=>{$('coach').classList.add('hidden');$('menu').classList.remove('hidden')};
$('coachNext').onclick=()=>{coachI<4?showCoach(coachI+1):reset()};
$('start').onclick=reset;$('again').onclick=reset;$('menuBtn').onclick=()=>{attractT=0;resultT=0;$('over').classList.add('hidden');$('menu').classList.remove('hidden');document.body.classList.add('menu');ship={x:260,y:438,vx:0,vy:0,tilt:0};items=[];draw()};
function challengeURL(){const u=new URL(location.href);u.search='';u.searchParams.set('challenge',score);u.searchParams.set('name','Lyso');u.searchParams.set('seed',seed);return u.toString()}
$('challenge').onclick=async()=>{const url=challengeURL(),text=`⚔ I scored ${score} in Nimbus Nine. Same seeded sky — beat me: ${url}`;
try{if(navigator.share)await navigator.share({title:'Nimbus Nine challenge',text,url});else{await navigator.clipboard.writeText(text);toast('Challenge link copied')}}catch(e){}};
$('share').onclick=async()=>{const text=`I scored ${score} in Nimbus Nine ☁️ Best combo ${maxCombo}×. Can you beat my neon sky run?`;
try{if(navigator.share)await navigator.share({title:'Nimbus Nine',text});else{await navigator.clipboard.writeText(text);toast('Score copied')}}catch(e){}};
$('shareCard').onclick=()=>{const cv=document.createElement('canvas');cv.width=1200;cv.height=630;const g=cv.getContext('2d');
if(img.arena.complete)g.drawImage(img.arena,0,-260,1200,2120);g.fillStyle='rgba(6,9,34,.45)';g.fillRect(0,0,1200,630);
if(img.ship.complete)g.drawImage(img.ship,700,70,440,440);else{g.save();g.translate(920,310);drawShip(g,2.1);g.restore()}
g.fillStyle='#67e8f9';g.font='italic 900 34px system-ui';g.fillText('NIMBUS NINE · NEON SKY ARENA',64,110);
g.fillStyle='#fff';g.font='1000 150px system-ui';g.fillText(score,60,300);
g.font='800 38px system-ui';g.fillText(`Best combo ${maxCombo}× · Orbs ${caught} · Near-misses ${nearMiss}`,64,380);
g.font='700 32px system-ui';g.fillStyle='#f0abfc';g.fillText('60 seconds above the cloud city. Beat my run.',64,450);
const a=document.createElement('a');a.download='nimbus-nine-score.png';a.href=cv.toDataURL('image/png');a.click();toast('Score card PNG downloaded')};
$('best').textContent=localStorage.getItem('nimbusBest')||0;renderRanks();renderSkins();renderHangar();{const pr=$('pilotStat');if(pr)pr.textContent=pilotRank();const gs=$('gemStat');if(gs)gs.textContent='◆ '+(+localStorage.getItem('nimbusGems')||0)}$('dailyMod').textContent='TODAY · '+MOD.n+' — '+MOD.d;$('achList').innerHTML=achDone.length?achDone.map(a=>'★ '+a).join(' · '):'No achievements yet — graze bullets, break the Gatekeeper, fire a NOVA.';
if(challengeScore)$('challengeLine').innerHTML=`⚔ <b>${challengeName}</b> scored <b>${challengeScore}</b> on this exact seeded sky. Beat the ghost pace in 60 seconds.`;
ship={x:260,y:438,vx:0,vy:0,tilt:0};target={x:260,y:438};
(function idle(t){idleT=t/1000;if(!playing){attractT+=.016;
if(document.body.classList.contains('result')&&resultT>0){resultT-=.016;if(resultT<=0)$('menuBtn').click()}
if(document.body.classList.contains('menu')&&attractT>14&&items.length<7&&Math.random()<.03)items.push({x:70+Math.random()*380,y:-40,vy:90+Math.random()*70,type:['orb','ring','shield','magnet'][Math.floor(Math.random()*4)],r:28,rot:0,vr:0,ph:Math.random()*6,near:false});
items.forEach(i=>i.y+=i.vy*.016);items=items.filter(i=>i.y<H+70);scroll+=.22;ship.y=(document.body.dataset.sheet&&document.body.dataset.sheet!=='play'?330:438)+Math.sin(idleT*1.4)*10;ship.x=260+Math.sin(idleT*.7)*16;ship.tilt=Math.sin(idleT*.7)*.07;
if(Math.random()<.5)parts.push({x:ship.x+(Math.random()-.5)*44,y:ship.y+72,vx:0,vy:120+Math.random()*70,life:.55,t:0,s:2.4+Math.random()*3,col:'#22d3ee'});
parts.forEach(p=>{p.t+=.016;p.x+=p.vx*.016;p.y+=p.vy*.016});parts=parts.filter(p=>p.t<p.life);
motes.forEach(m=>{m.y+=m.v*.55;if(m.y>H+4){m.y=-4;m.x=Math.random()*W}});draw()}requestAnimationFrame(idle)})(0);
// staged demo modes for screenshots: ?demo=menu|game|guide|ranks|coach|over
const demo=params.get('demo');
if(demo){const stage=()=>{if(demo==='guide'||demo==='ranks'||demo==='hangar')document.querySelector(`[data-sheet="${demo}"]`).click();
if(demo==='coach')showCoach(1);
if(demo==='game'||demo==='over'){reset();score=demo==='over'?847:486;combo=18;maxCombo=18;comboT=2;caught=31;nearMiss=4;time=demo==='over'?0:34;shield=true;nova=100;arcs=[{x1:260,y1:690,x2:150,y2:470,t:9},{x1:260,y1:690,x2:380,y2:430,t:9}];ship.x=260;ship.y=690;target={x:260,y:690};
items=[];const types=['orb','mine','ring','magnet','shield','orb','mine','repair'];
types.forEach((t,i)=>items.push({x:74+(i*59)%380,y:150+i*64,vy:0,type:t,r:28,rot:(i%3-1)*.25,vr:0,ph:i,near:false}));
burst(260,610,'#22d3ee',26,220);floatText(260,590,'+50');drones=[{x:130,y:300,hp:2,ph:0,shoot:9,kind:'weaver'},{x:260,y:240,hp:7,ph:1,shoot:9,elite:true,kind:'carrier'},{x:390,y:300,hp:2,ph:2,shoot:9,kind:'gunner'},{x:110,y:520,hp:2,ph:3,shoot:9,kind:'kamikaze'}];bullets=[{x:252,y:560,vx:0,vy:0},{x:268,y:500,vx:0,vy:0},{x:252,y:440,vx:0,vy:0}];ebullets=[{x:210,y:330,vx:0,vy:0},{x:320,y:360,vx:0,vy:0}];well={x:420,y:470,t:5};flyers=[{x:170,y:520,t:0,col:'#22d3ee'},{x:330,y:430,t:0,col:'#54e0ff'}];after=[{x:232,y:716,tilt:-.2,t:.8},{x:248,y:704,tilt:-.1,t:.55}];timeline=[0,42,96,180,260,389,486];if(params.get('boss'))boss={x:260,y:222,hp:58,max:90,t:1,shoot:9,intro:params.get('intro')?1:0};if(params.get('choice'))offerChoice();
if(demo==='over'){playing=false;document.body.classList.remove('menu');document.body.classList.add('result');$('banner').style.opacity=0;$('grade').textContent='A';$('breakdown').innerHTML=[['Charge',31,42],['Combo',12,24],['Style',4,10],['Hull left',2,3]].map(([n,v,m])=>`<div><span>${n}</span><i><b style="width:${v/m*100}%"></b></i><em>${v}</em></div>`).join('');$('dash').style.display='none';$('final').textContent=score;$('verdict').textContent='Storm rider. The combo loves you.';const nextSkin=SKINS.find(s=>best<s.need);
$('nextGoal').innerHTML=(score>prevBest&&prevBest>0?'<b>★ NEW PERSONAL BEST</b> · ':'')+`Booth rank <b>#${rankPos||'—'}</b> · `+(nextSkin?`Next unlock <b>${nextSkin.n}</b> at ${nextSkin.need} (${best}/${nextSkin.need})<i><b style="width:${Math.min(100,best/nextSkin.need*100)}%"></b></i>`:'All skins unlocked — chase grade S (950).');
drawTimeline();$('stats').textContent='★★☆ Untouched/15× Combo/Boss Break · Drones 14 · Gems +31 · Accuracy 68% · ACE SKY';$('nextGoal').innerHTML='Booth rank <b>#1</b> · Next unlock <b>Ultraviolet</b> at 800 (847/800)<i><b style="width:100%"></b></i>';$('over').classList.remove('hidden')}else{playing=false;countdown=0;$('countdown').classList.add('hidden');hint('👆 Drag to steer — catch cyan charge',99);$('banner').style.opacity=0}}
draw()};
setTimeout(stage,650)}
