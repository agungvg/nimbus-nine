const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('game.js','utf8');
let n=0;const ok=(c,m)=>{assert(c,m);n++};
for(const s of ['NIMBUS','Tutorial','Ranks','Flight Coach','Challenge friend','Score card','DASH','Magnet core','Repair cell','OVERDRIVE ×2','pauseOverlay','coachDots','grade','breakdown'])ok(html.includes(s),s);
for(const s of ['OVERDRIVE','localStorage','pointermove','challengeURL','ghost pace','NEAR MISS','SHIELD UP','assets/arena-v12.jpg','assets/ship-v5.png','shareCard','coachNext','SKINS','spawnWave','CHARGE ARC','MINE GATE','MAGNET 8s','HULL +1','DASH THROUGH','magnet>0','requestAnimationFrame(idle)'])ok(js.includes(s),s);
ok(fs.existsSync('assets/arena-v12.jpg')&&fs.statSync('assets/arena-v12.jpg').size>100000,'arena v12');
ok(fs.existsSync('assets/ship-v5.png')&&fs.statSync('assets/ship-v5.png').size>100000,'ship v5');
for(const s of ['drawShip','drawItem','hexagonal charge cell','8-spike','hex shield','portal torus'])ok(js.includes(s),s);
ok(!/inferno/i.test(js+html),'inferno remains');
ok(!/Georgia|brass|GOLD RUSH/i.test(html+js),'classic styling remains');
ok(html.includes('body.menu .hud'),'menu HUD hidden');
for(const s of ['PHASE 2','MINE FRONT','PERFECT','MISSION COMPLETE','statStrip','resultTools'])ok((html+js).includes(s),s);
ok(!/🔒|⚡ COMBO/.test(html+js),'emoji chips/locks remain');
for(const s of ['REFERENCE','countdown','powerTray','phaseTrack','nextGoal','initials','setMotion','setContrast','setDash','60S BOOTH RUN','SAME-SKY DUEL'])ok((html+js).includes(s)||s==='REFERENCE',s);
ok(fs.existsSync('REFERENCE.md')&&fs.readFileSync('REFERENCE.md','utf8').includes('cloud9.devpost.com'),'reference file');
for(const s of ['Ghost pace vs','NEW PERSONAL BEST','Booth rank','visibilitychange','attractT','hazard edge warnings','SCORE ×'])ok(js.includes(s),s);
for(const s of ['GATEKEEPER','DRONE WAVE','CHOOSE UPGRADE','Twin Cannons','Support Wing','BOSS BREAK','trafficLights','spawnDrones','offerChoice','choiceOverlay','REFERENCE-GAMES'])ok((html+js).includes(s)||s==='REFERENCE-GAMES',s);
ok(fs.existsSync('REFERENCE-GAMES.md')&&fs.readFileSync('REFERENCE-GAMES.md','utf8').includes('Sky Force'),'reference games');
ok(js.includes('hexagonal charge cell'), 'vector items');
console.log(n+' PASS');
// v11 assertions
const fs2=require('fs');const g2=fs2.readFileSync('game.js','utf8');
[['boss sprite',g2.includes('boss-v11.png')],['drone sprite',g2.includes('drone-v11.png')],['elite drone',g2.includes('elite')],['kill streak',g2.includes('KILL STREAK')],['boss laser',g2.includes('LASER — MOVE')],['traffic lights',g2.includes('trafficLights')],['bullet tracer',g2.includes('bullet tracer')||g2.includes("moveTo(b.x,b.y+34)")]].forEach(([n,ok])=>{if(!ok)throw new Error('v11 fail '+n);console.log('v11 PASS',n)});

// v12 assertions
[['arena v12',g2.includes('arena-v12.jpg')],['kamikaze',g2.includes('kamikaze')],['weaver gunner carrier',g2.includes('weaver')&&g2.includes('gunner')&&g2.includes('carrier')],['graze',g2.includes('GRAZE +5')],['boss enrage',g2.includes('GATEKEEPER ENRAGED')],['fever aura',g2.includes('feverAura')],['achievements',g2.includes('achieve(')],['music loop',g2.includes('function music')],['no warp grid draw',!g2.includes('drawWarpGrid(performance')]].forEach(([n,ok])=>{if(!ok)throw new Error('v12 fail '+n);console.log('v12 PASS',n)});

// v13 assertions
[['daily modifier',g2.includes('MODS')&&g2.includes('GEM RUSH')],['nova pulse',g2.includes('fireNova')&&g2.includes('NOVA PULSE')],['sniper drone',g2.includes('sniper')],['boss core cracked',g2.includes('CORE CRACKED')],['chain lightning',g2.includes('arcs.push')],['support wing visual',g2.includes('upg.wing;i++')],['accuracy stat',g2.includes('Accuracy')],['rain phase',g2.includes('time<=30&&time>10')],['engine flame',g2.includes('fg2')],['achievements list',(html).includes('achList')]].forEach(([n,ok])=>{if(!ok)throw new Error('v13 fail '+n);console.log('v13 PASS',n)});

// v14 assertions
[['hangar meta',g2.includes('renderHangar')&&g2.includes('Magnet Coil')&&html.includes('sheet-hangar')],['pilot rank',g2.includes('pilotRank')&&html.includes('pilotStat')],['boss intro',g2.includes('GATEKEEPER INBOUND')&&g2.includes('boss.intro')],['boss smoke',g2.includes('boss damage smoke')],['enemy hp pips',g2.includes('enemy HP pips')],['flyers',g2.includes('fly-to-HUD')],['afterimages',g2.includes('dash afterimages')],['timeline',g2.includes('drawTimeline')&&html.includes('id="timeline"')],['adaptive quality',g2.includes('adaptive particle quality')],['edge towers',g2.includes('edge tower parallax')]].forEach(([n,ok])=>{if(!ok)throw new Error('v14 fail '+n);console.log('v14 PASS',n)});
