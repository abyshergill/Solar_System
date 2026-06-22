
'use strict';

// ── DATA ────────────────────────────────────────────────────────────────────
const SUN = {
  name:'The Sun', sub:'G-type Main Sequence Star', color:'#FDB813', isSun:true,
  facts:[
    ['Type','G-type Main Sequence Star'],['Diameter','1,392,700 km'],['Mass','1.989 x 10^30 kg'],
    ['Surface Temp','5,778 K'],['Core Temp','15,000,000 K'],['Age','~4.6 Billion Years'],
    ['Rotation','25-35 days (varies by latitude)'],['Planets Orbiting','8 confirmed planets'],
    ['Fun Fact','The Sun contains 99.86% of all mass in the Solar System and could fit 1.3 million Earths inside!']
  ]
};

const PLANETS = [
  {name:'Mercury',sub:'Terrestrial Planet - 1st from Sun',color:'#B8B8B8',atmColor:'#909090',r:6,orbit:88,spd:0.047,ang:0.5,
   facts:[['Type','Terrestrial Planet'],['Diameter','4,879 km'],['Mass','3.285 x 10^23 kg'],['Distance from Sun','57.9 million km'],['Orbital Period','88 Earth days'],['Day Length','59 Earth days'],['Temperature','-180 to +430 C'],['Moons','None'],['Fun Fact','Despite being closest to the Sun, Mercury is NOT the hottest planet - Venus holds that record!']],
   moons:[]},
  {name:'Venus',sub:'Terrestrial Planet - 2nd from Sun',color:'#E8C56A',atmColor:'#FFB347',r:10,orbit:132,spd:0.035,ang:2.2,
   facts:[['Type','Terrestrial Planet'],['Diameter','12,104 km'],['Mass','4.867 x 10^24 kg'],['Distance from Sun','108.2 million km'],['Orbital Period','225 Earth days'],['Day Length','243 Earth days (retrograde)'],['Temperature','462 C average'],['Moons','None'],['Fun Fact','Venus spins backwards - the Sun rises in the west and sets in the east! A Venusian day is longer than its year.']],
   moons:[]},
  {name:'Earth',sub:'Terrestrial Planet - 3rd from Sun',color:'#2E86AB',atmColor:'#4499FF',r:11,orbit:182,spd:0.029,ang:0.8,isEarth:true,
   facts:[['Type','Terrestrial Planet'],['Diameter','12,756 km'],['Mass','5.972 x 10^24 kg'],['Distance from Sun','149.6 million km (1 AU)'],['Orbital Period','365.25 days'],['Day Length','23 hours 56 minutes'],['Temperature','-88 to +58 C'],['Moons','1 (The Moon)'],['Fun Fact','Earth is the densest planet in the Solar System and the only one known to harbor life!']],
   moons:[
     {name:'The Moon',sub:'Natural Satellite of Earth',color:'#C8C8C8',atmColor:'#AAAAAA',r:3.2,orbit:24,spd:0.08,ang:1,
      facts:[['Type','Natural Satellite'],['Diameter','3,474 km'],['Mass','7.342 x 10^22 kg'],['Distance','384,400 km'],['Orbital Period','27.3 days'],['Temperature','-173 to +127 C'],['Fun Fact','The Moon is slowly drifting away from Earth at 3.8 cm per year. In billions of years, total solar eclipses will no longer occur!']]}
   ]},
  {name:'Mars',sub:'Terrestrial Planet - 4th from Sun',color:'#C1440E',atmColor:'#FF5533',r:8,orbit:238,spd:0.024,ang:4.1,
   facts:[['Type','Terrestrial Planet'],['Diameter','6,792 km'],['Mass','6.39 x 10^23 kg'],['Distance from Sun','227.9 million km'],['Orbital Period','687 Earth days'],['Day Length','24 hours 37 minutes'],['Temperature','-125 to +20 C'],['Moons','2 (Phobos & Deimos)'],['Fun Fact','Mars hosts Olympus Mons - the tallest volcano in the Solar System at 22 km high, nearly 3x the height of Everest!']],
   moons:[
     {name:'Phobos',sub:'Inner Moon of Mars',color:'#9A7B6A',atmColor:'#887060',r:2.5,orbit:18,spd:0.15,ang:0.3,
      facts:[['Type','Natural Satellite'],['Diameter','22.2 km'],['Orbital Period','7.66 hours'],['Distance from Mars','9,376 km'],['Fun Fact','Phobos orbits faster than Mars rotates! It will crash into Mars in about 50 million years.']]},
     {name:'Deimos',sub:'Outer Moon of Mars',color:'#B09A88',atmColor:'#997766',r:2,orbit:27,spd:0.09,ang:2.5,
      facts:[['Type','Natural Satellite'],['Diameter','12.6 km'],['Orbital Period','30.3 hours'],['Distance from Mars','23,460 km'],['Fun Fact','Deimos is so small you could almost throw a ball into orbit from its surface!']]}
   ]},
  {name:'Jupiter',sub:'Gas Giant - 5th from Sun',color:'#C99055',atmColor:'#CC8844',r:28,orbit:342,spd:0.013,ang:1.5,isJupiter:true,
   facts:[['Type','Gas Giant'],['Diameter','142,984 km'],['Mass','1.898 x 10^27 kg'],['Distance from Sun','778.5 million km'],['Orbital Period','11.86 Earth years'],['Day Length','9 hours 56 minutes'],['Temperature','-108 C at cloud top'],['Moons','95 confirmed moons'],["Fun Fact","Jupiter's Great Red Spot is a storm wider than Earth that has been raging for over 400 years!"]],
   moons:[
     {name:'Io',sub:'Galilean Moon of Jupiter',color:'#F5C518',atmColor:'#DDAA00',r:3.8,orbit:44,spd:0.06,ang:0.2,
      facts:[['Type','Galilean Moon'],['Diameter','3,643 km'],['Orbital Period','1.77 Earth days'],['Distance','421,700 km'],['Fun Fact','Io is the most volcanically active body in the Solar System with over 400 active volcanoes!']]},
     {name:'Europa',sub:'Galilean Moon of Jupiter',color:'#C8B89A',atmColor:'#AAAACC',r:3.3,orbit:57,spd:0.048,ang:1.8,
      facts:[['Type','Galilean Moon'],['Diameter','3,122 km'],['Orbital Period','3.55 Earth days'],['Distance','671,100 km'],['Fun Fact','Europa has a vast liquid water ocean beneath its icy crust - one of the best candidates for extraterrestrial life!']]},
     {name:'Ganymede',sub:'Galilean Moon of Jupiter',color:'#8899AA',atmColor:'#7788AA',r:4.2,orbit:70,spd:0.038,ang:3.5,
      facts:[['Type','Galilean Moon'],['Diameter','5,268 km'],['Orbital Period','7.15 Earth days'],['Distance','1,070,400 km'],['Fun Fact','Ganymede is the largest moon in the Solar System - bigger than Mercury - and has its own magnetic field!']]},
     {name:'Callisto',sub:'Galilean Moon of Jupiter',color:'#6B5B4A',atmColor:'#665544',r:3.9,orbit:85,spd:0.028,ang:5.2,
      facts:[['Type','Galilean Moon'],['Diameter','4,821 km'],['Orbital Period','16.7 Earth days'],['Distance','1,882,700 km'],['Fun Fact','Callisto has the most heavily cratered surface of any body in the Solar System!']]}
   ]},
  {name:'Saturn',sub:'Gas Giant - 6th from Sun',color:'#E4D191',atmColor:'#DDCC77',r:24,orbit:452,spd:0.009,ang:3.8,hasSaturnRings:true,
   facts:[['Type','Gas Giant'],['Diameter','120,536 km'],['Mass','5.683 x 10^26 kg'],['Distance from Sun','1.43 billion km'],['Orbital Period','29.46 Earth years'],['Day Length','10 hours 33 minutes'],['Temperature','-138 C at cloud top'],['Moons','146 confirmed moons'],['Fun Fact','Saturn is so low-density it could float on water - it is the least dense planet in the Solar System!']],
   moons:[
     {name:'Mimas',sub:'Moon of Saturn',color:'#C0C0C0',atmColor:'#AAAAAA',r:2.1,orbit:32,spd:0.068,ang:5,
      facts:[['Type','Natural Satellite'],['Diameter','396 km'],['Orbital Period','0.94 days'],['Distance','185,520 km'],['Fun Fact','Mimas looks exactly like the Death Star from Star Wars due to its giant Herschel Crater!']]},
     {name:'Enceladus',sub:'Moon of Saturn',color:'#E8F4F8',atmColor:'#BBDDFF',r:2.6,orbit:41,spd:0.052,ang:3.2,
      facts:[['Type','Natural Satellite'],['Diameter','504 km'],['Orbital Period','1.37 days'],['Distance','238,020 km'],["Fun Fact","Enceladus shoots enormous geysers of water ice from its south pole, actively feeding Saturn's E-ring!"]]},
     {name:'Titan',sub:'Largest Moon of Saturn',color:'#D4A020',atmColor:'#CC8810',r:4.2,orbit:60,spd:0.032,ang:0.8,
      facts:[['Type','Natural Satellite'],['Diameter','5,149 km'],['Orbital Period','15.95 days'],['Atmosphere','Dense nitrogen & methane'],['Fun Fact','Titan has liquid methane lakes and rain - the only place besides Earth known to have a liquid surface cycle!']]},
     {name:'Rhea',sub:'Moon of Saturn',color:'#C8C0B0',atmColor:'#BBBBAA',r:3,orbit:75,spd:0.024,ang:1.5,
      facts:[['Type','Natural Satellite'],['Diameter','1,528 km'],['Orbital Period','4.52 days'],['Distance','527,040 km'],['Fun Fact','Rhea may have its own faint ring system, potentially making it the only moon in the Solar System with rings!']]}
   ]},
  {name:'Uranus',sub:'Ice Giant - 7th from Sun',color:'#7DEEEA',atmColor:'#88EEFF',r:17,orbit:555,spd:0.0064,ang:1.2,hasUranusRings:true,
   facts:[['Type','Ice Giant'],['Diameter','51,118 km'],['Mass','8.681 x 10^25 kg'],['Distance from Sun','2.87 billion km'],['Orbital Period','84 Earth years'],['Day Length','17 hours 14 minutes'],['Temperature','-195 C (coldest planet)'],['Moons','28 known moons'],['Fun Fact','Uranus rotates on its side with a 98 degree axial tilt, so each pole gets 42 years of sunlight then 42 years of darkness!']],
   moons:[
     {name:'Miranda',sub:'Inner Moon of Uranus',color:'#B8A898',atmColor:'#AAAAAA',r:2,orbit:28,spd:0.048,ang:0.5,
      facts:[['Type','Natural Satellite'],['Diameter','472 km'],['Orbital Period','1.41 days'],['Fun Fact','Miranda has the tallest known cliff in the Solar System - Verona Rupes at 20 km high. Falling off it would take about 12 minutes!']]},
     {name:'Ariel',sub:'Moon of Uranus',color:'#D0C8B8',atmColor:'#BBBBAA',r:2.5,orbit:38,spd:0.035,ang:2.1,
      facts:[['Type','Natural Satellite'],['Diameter','1,158 km'],['Orbital Period','2.52 days'],['Fun Fact','Ariel has the youngest and brightest surface of all Uranian moons, hinting at recent geological activity!']]},
     {name:'Titania',sub:'Largest Moon of Uranus',color:'#A8C0C0',atmColor:'#88AAAA',r:3,orbit:50,spd:0.024,ang:4,
      facts:[['Type','Natural Satellite'],['Diameter','1,578 km'],['Orbital Period','8.7 days'],['Fun Fact','Titania is the largest moon of Uranus and likely has a subsurface liquid water ocean beneath its icy crust!']]}
   ]},
  {name:'Neptune',sub:'Ice Giant - 8th from Sun',color:'#4060D0',atmColor:'#3355EE',r:16,orbit:648,spd:0.005,ang:4.5,
   facts:[['Type','Ice Giant'],['Diameter','49,528 km'],['Mass','1.024 x 10^26 kg'],['Distance from Sun','4.50 billion km'],['Orbital Period','164.8 Earth years'],['Day Length','16 hours 6 minutes'],['Temperature','-200 C at cloud top'],['Moons','16 known moons'],['Fun Fact','Neptune has the strongest winds in the Solar System at 2,100 km/h - faster than the speed of sound on Earth!']],
   moons:[
     {name:'Triton',sub:'Largest Moon of Neptune',color:'#B0C8E0',atmColor:'#88AACC',r:3.6,orbit:32,spd:0.042,ang:2.2,
      facts:[['Type','Natural Satellite'],['Diameter','2,707 km'],['Orbital Period','5.88 days (retrograde)'],['Distance','354,760 km'],['Fun Fact','Triton orbits Neptune backwards and is slowly spiraling inward. In about 3.6 billion years it will be torn apart into a spectacular ring!']]},
     {name:'Proteus',sub:'Moon of Neptune',color:'#607090',atmColor:'#506080',r:2,orbit:46,spd:0.055,ang:5,
      facts:[['Type','Natural Satellite'],['Diameter','420 km'],['Orbital Period','1.12 days'],['Fun Fact','Proteus is so dark it absorbs 96% of all sunlight that hits it - even darker than asphalt!']]}
   ]}
];

// init trails and angles
PLANETS.forEach(p => {
  p.angle = p.ang; p.trail = [];
  p.moons.forEach(m => { m.angle = m.ang; m.trail = []; });
});

// ── CANVAS ──────────────────────────────────────────────────────────────────
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
let W = 0, H = 0;
function resize(){ W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

// ── STATE ────────────────────────────────────────────────────────────────────
let zoom = 1, panX = 0, panY = 0;
let sizeScale = 1.0, tiltFactor = 0.42, orbitStyle = 'dash';
let paused = false, simSpeed = 1, time = 0;
let mX = 0, mY = 0, dragging = false;
let dSX = 0, dSY = 0, dPX = 0, dPY = 0;
let hovObj = null, selObj = null, hits = [];
const TRAIL_P = 60, TRAIL_M = 28, BASE_ORBIT = 648;

function baseZoom(){ return (Math.min(W,H) * 0.44) / BASE_ORBIT; }
function initZoom(){ zoom = baseZoom(); panX = 0; panY = 0; }
initZoom();

// ── HELPERS ──────────────────────────────────────────────────────────────────
function ws(wx, wy){ return { x: W/2+panX+wx*sizeScale*zoom, y: H/2+panY+wy*sizeScale*zoom*tiltFactor }; }

function hexRGB(h){
  h = h.replace('#','');
  if(h.length===3) h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
  const n=parseInt(h,16); return [(n>>16)&255,(n>>8)&255,n&255];
}
function lighten(h,a){ const c=hexRGB(h); return `rgb(${Math.min(255,c[0]+a)},${Math.min(255,c[1]+a)},${Math.min(255,c[2]+a)})`; }
function darken(h,a){ const c=hexRGB(h); return `rgb(${Math.max(0,c[0]-a)},${Math.max(0,c[1]-a)},${Math.max(0,c[2]-a)})`; }
function hexA(h,al){ const c=hexRGB(h); return `rgba(${c[0]},${c[1]},${c[2]},${al.toFixed(3)})`; }
function depthMod(wy){
  const r = wy / (BASE_ORBIT * sizeScale);
  return { s: Math.max(0.85, Math.min(1.13, 1-r*0.13)), a: Math.max(0.6, Math.min(1, 1-r*0.3)) };
}

// ── STARS + ASTEROIDS ────────────────────────────────────────────────────────
const STARS = Array.from({length:500}, ()=>({x:Math.random()*2200-1100, y:Math.random()*2200-1100, r:Math.random()*1.3+0.2, o:Math.random()*0.6+0.2, t:Math.random()*Math.PI*2}));
const ASTS  = Array.from({length:200}, ()=>({a:Math.random()*Math.PI*2, r:286+Math.random()*44, sz:Math.random()*0.9+0.4, op:Math.random()*0.28+0.08}));

// ── DRAW BACKGROUND ──────────────────────────────────────────────────────────
function drawBG(){
  ctx.fillStyle='#000012'; ctx.fillRect(0,0,W,H);
  [[W*.15,H*.2,280,'rgba(12,0,42,0.2)'],[W*.87,H*.8,220,'rgba(0,12,42,0.15)'],[W*.5,H*.85,170,'rgba(0,24,14,0.1)']].forEach(([nx,ny,nr,nc])=>{
    const g=ctx.createRadialGradient(nx,ny,0,nx,ny,nr);
    g.addColorStop(0,nc); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  });
}

function drawStars(){
  STARS.forEach(s=>{
    const tw=0.7+0.3*Math.sin(s.t+time*0.28);
    const sx=((s.x+panX*.05+W/2+2200)%W+W)%W;
    const sy=((s.y+panY*.05+H/2+2200)%H+H)%H;
    ctx.beginPath(); ctx.arc(sx,sy,s.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${(s.o*tw).toFixed(2)})`; ctx.fill();
  });
}

// ── ORBIT ELLIPSES ───────────────────────────────────────────────────────────
function drawOrbit(r){
  if(orbitStyle==='off') return;
  const cx=W/2+panX, cy=H/2+panY;
  const rx=r*sizeScale*zoom, ry=rx*tiltFactor;
  ctx.beginPath(); ctx.ellipse(cx,cy,Math.max(1,rx),Math.max(0.1,ry),0,0,Math.PI*2);
  ctx.strokeStyle='rgba(255,255,255,0.07)'; ctx.lineWidth=0.7;
  if(orbitStyle==='dash') ctx.setLineDash([5,10]); else ctx.setLineDash([]);
  ctx.stroke(); ctx.setLineDash([]);
}
function drawMoonOrbit(psx,psy,r){
  if(orbitStyle==='off') return;
  const rx=r*sizeScale*zoom, ry=rx*tiltFactor;
  ctx.beginPath(); ctx.ellipse(psx,psy,Math.max(1,rx),Math.max(0.1,ry),0,0,Math.PI*2);
  ctx.strokeStyle='rgba(255,255,255,0.032)'; ctx.lineWidth=0.45;
  if(orbitStyle==='dash') ctx.setLineDash([3,7]); else ctx.setLineDash([]);
  ctx.stroke(); ctx.setLineDash([]);
}

function drawAsteroids(){
  ASTS.forEach(a=>{
    const wx=Math.cos(a.a+time*.004)*a.r, wy=Math.sin(a.a+time*.004)*a.r;
    const s=ws(wx,wy);
    ctx.beginPath(); ctx.arc(s.x,s.y,a.sz,0,Math.PI*2);
    ctx.fillStyle=`rgba(160,148,128,${a.op})`; ctx.fill();
  });
}

// ── MOTION TRAIL ─────────────────────────────────────────────────────────────
function drawTrail(trail, color){
  if(!trail||trail.length<2) return;
  const cx=W/2+panX, cy=H/2+panY;
  ctx.lineCap='round';
  for(let i=1;i<trail.length;i++){
    const p0=trail[i-1], p1=trail[i];
    const prog=i/trail.length;
    const x0=cx+p0.x*sizeScale*zoom, y0=cy+p0.y*sizeScale*zoom*tiltFactor;
    const x1=cx+p1.x*sizeScale*zoom, y1=cy+p1.y*sizeScale*zoom*tiltFactor;
    ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1);
    ctx.strokeStyle=hexA(color,prog*0.52);
    ctx.lineWidth=Math.max(0.4,prog*2.6);
    ctx.stroke();
  }
}

// ── SATURN RINGS ─────────────────────────────────────────────────────────────
function saturnRingFill(sx,sy,r){
  ctx.save(); ctx.translate(sx,sy); ctx.scale(1,tiltFactor);
  const rg=ctx.createRadialGradient(0,0,r*1.24,0,0,r*2.46);
  rg.addColorStop(0,'rgba(200,185,130,0.02)');
  rg.addColorStop(0.14,'rgba(220,202,148,0.72)');
  rg.addColorStop(0.46,'rgba(210,192,138,0.56)');
  rg.addColorStop(0.78,'rgba(195,178,124,0.4)');
  rg.addColorStop(1,'rgba(175,158,108,0.02)');
  ctx.beginPath();
  ctx.arc(0,0,r*2.46,0,Math.PI*2,false);
  ctx.arc(0,0,r*1.24,0,Math.PI*2,true);
  ctx.fillStyle=rg; ctx.fill();
  ctx.restore();
}

function uranusRings(sx,sy,r){
  ctx.save(); ctx.translate(sx,sy); ctx.scale(1,tiltFactor);
  ctx.strokeStyle='rgba(125,238,234,0.22)'; ctx.lineWidth=1;
  for(let rr=r*1.42;rr<=r*1.96;rr+=5){ ctx.beginPath(); ctx.arc(0,0,rr,0,Math.PI*2); ctx.stroke(); }
  ctx.restore();
}

// ── SURFACE FEATURES ─────────────────────────────────────────────────────────
function earthFeatures(sx,sy,r){
  ctx.save(); ctx.beginPath(); ctx.arc(sx,sy,r,0,Math.PI*2); ctx.clip();
  ctx.fillStyle='rgba(46,126,56,0.5)';
  ctx.beginPath(); ctx.ellipse(sx+r*.2,sy-r*.14,r*.34,r*.27,0.4,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(sx-r*.28,sy+r*.18,r*.21,r*.17,-0.3,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(230,244,255,0.35)';
  ctx.beginPath(); ctx.arc(sx,sy-r+2,r*.27,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(sx,sy+r-2,r*.17,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function jupiterFeatures(sx,sy,r){
  ctx.save(); ctx.beginPath(); ctx.arc(sx,sy,r,0,Math.PI*2); ctx.clip();
  [{y:-.43,h:.13,c:'rgba(170,105,46,0.4)'},{y:-.17,h:.08,c:'rgba(148,85,36,0.32)'},{y:.07,h:.14,c:'rgba(198,140,72,0.36)'},{y:.29,h:.10,c:'rgba(170,108,48,0.28)'}].forEach(b=>{
    ctx.fillStyle=b.c; ctx.fillRect(sx-r,sy+r*b.y,r*2,r*b.h);
  });
  ctx.beginPath(); ctx.ellipse(sx+r*.28,sy+r*.1,r*.17,r*.11,0,0,Math.PI*2);
  ctx.fillStyle='rgba(175,44,18,0.62)'; ctx.fill();
  ctx.restore();
}

// ── DRAW PLANET ──────────────────────────────────────────────────────────────
function drawPlanet(p, wx, wy){
  const s=ws(wx,wy);
  const dm=depthMod(wy);
  const r=Math.max(3.5, p.r*sizeScale*zoom)*dm.s;
  const isSel=selObj===p, isHov=hovObj&&hovObj.data===p;
  const dist=Math.sqrt(wx*wx+wy*wy)||1;
  const sdx=-wx/dist, sdy=-wy/dist;
  const hiX=s.x+sdx*r*.38, hiY=s.y+sdy*tiltFactor*r*.38;

  // Saturn: back rings (above planet center = behind)
  if(p.hasSaturnRings){
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,s.y); ctx.clip();
    saturnRingFill(s.x,s.y,r); ctx.restore();
  }

  // Atmospheric glow
  const atmR=r*(isSel?3.8:3.0);
  const ag=ctx.createRadialGradient(s.x,s.y,r*.5,s.x,s.y,atmR);
  ag.addColorStop(0,hexA(p.atmColor||p.color,0.20*dm.a));
  ag.addColorStop(0.5,hexA(p.atmColor||p.color,0.08*dm.a));
  ag.addColorStop(1,'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(s.x,s.y,atmR,0,Math.PI*2); ctx.fillStyle=ag; ctx.fill();

  // Outer energy ring pulse (when selected)
  if(isSel){
    const pr=r*(1.6+0.2*Math.sin(time*3));
    const pg=ctx.createRadialGradient(s.x,s.y,r,s.x,s.y,pr);
    pg.addColorStop(0,hexA(p.color,0.3)); pg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(s.x,s.y,pr,0,Math.PI*2); ctx.fillStyle=pg; ctx.fill();
  }

  ctx.save(); ctx.globalAlpha=dm.a;

  // Planet body
  const bg=ctx.createRadialGradient(hiX,hiY,0.5,s.x,s.y,r);
  bg.addColorStop(0,lighten(p.color,88)); bg.addColorStop(0.4,lighten(p.color,28));
  bg.addColorStop(0.72,p.color); bg.addColorStop(1,darken(p.color,68));
  ctx.beginPath(); ctx.arc(s.x,s.y,r,0,Math.PI*2); ctx.fillStyle=bg; ctx.fill();

  // Shadow overlay (dark side)
  const sg=ctx.createRadialGradient(s.x-sdx*r*.28,s.y-sdy*tiltFactor*r*.28,r*.28,s.x,s.y,r*1.02);
  sg.addColorStop(0,'rgba(0,0,15,0)'); sg.addColorStop(0.5,'rgba(0,0,15,0.22)'); sg.addColorStop(1,'rgba(0,0,15,0.66)');
  ctx.beginPath(); ctx.arc(s.x,s.y,r,0,Math.PI*2); ctx.fillStyle=sg; ctx.fill();

  // Surface features
  if(p.isEarth) earthFeatures(s.x,s.y,r);
  if(p.isJupiter) jupiterFeatures(s.x,s.y,r);

  // Rim highlight
  ctx.beginPath(); ctx.arc(s.x,s.y,r,0,Math.PI*2);
  ctx.strokeStyle=hexA(p.color,0.28); ctx.lineWidth=0.9; ctx.stroke();

  ctx.restore();

  // Uranus rings (over planet)
  if(p.hasUranusRings) uranusRings(s.x,s.y,r);

  // Saturn: front rings (below planet center = in front)
  if(p.hasSaturnRings){
    ctx.save(); ctx.beginPath(); ctx.rect(0,s.y,W,H); ctx.clip();
    saturnRingFill(s.x,s.y,r); ctx.restore();
  }

  // Selection ring
  if(isSel){ ctx.beginPath(); ctx.arc(s.x,s.y,r+5,0,Math.PI*2); ctx.strokeStyle='rgba(255,255,255,0.55)'; ctx.lineWidth=1.5; ctx.stroke(); }

  // Label
  const lop=(isHov||isSel)?0.92:0.42;
  const fs=Math.max(8,Math.min(12,r*.72));
  ctx.font=`${fs}px -apple-system,sans-serif`; ctx.textAlign='center';
  ctx.fillStyle=`rgba(255,255,255,${lop})`; ctx.fillText(p.name,s.x,s.y+r+13);
  hits.push({name:p.name,sx:s.x,sy:s.y,r,data:p});
  return {sx:s.x,sy:s.y};
}

// ── DRAW MOON ────────────────────────────────────────────────────────────────
function drawMoon(m, pWX, pWY){
  const mwx=pWX+Math.cos(m.angle)*m.orbit;
  const mwy=pWY+Math.sin(m.angle)*m.orbit;
  const s=ws(mwx,mwy);
  const dm=depthMod(mwy);
  const r=Math.max(2, m.r*sizeScale*zoom)*dm.s;
  const isSel=selObj===m, isHov=hovObj&&hovObj.data===m;

  if(isSel||isHov){
    const gg=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,r*3.5);
    gg.addColorStop(0,'rgba(255,255,255,0.14)'); gg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(s.x,s.y,r*3.5,0,Math.PI*2); ctx.fillStyle=gg; ctx.fill();
  }

  const ag=ctx.createRadialGradient(s.x,s.y,r*.4,s.x,s.y,r*2.6);
  ag.addColorStop(0,hexA(m.atmColor||m.color,0.14*dm.a)); ag.addColorStop(1,'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(s.x,s.y,r*2.6,0,Math.PI*2); ctx.fillStyle=ag; ctx.fill();

  ctx.save(); ctx.globalAlpha=dm.a;
  const dist=Math.sqrt(mwx*mwx+mwy*mwy)||1;
  const sdx=-mwx/dist, sdy=-mwy/dist;
  const hiX=s.x+sdx*r*.35, hiY=s.y+sdy*tiltFactor*r*.35;
  const bg=ctx.createRadialGradient(hiX,hiY,0.3,s.x,s.y,r);
  bg.addColorStop(0,lighten(m.color,58)); bg.addColorStop(0.5,m.color); bg.addColorStop(1,darken(m.color,48));
  ctx.beginPath(); ctx.arc(s.x,s.y,r,0,Math.PI*2); ctx.fillStyle=bg; ctx.fill();
  const sg=ctx.createRadialGradient(s.x-sdx*r*.24,s.y-sdy*tiltFactor*r*.24,r*.22,s.x,s.y,r*1.02);
  sg.addColorStop(0,'rgba(0,0,15,0)'); sg.addColorStop(0.5,'rgba(0,0,15,0.22)'); sg.addColorStop(1,'rgba(0,0,15,0.62)');
  ctx.beginPath(); ctx.arc(s.x,s.y,r,0,Math.PI*2); ctx.fillStyle=sg; ctx.fill();
  ctx.restore();

  if(isSel){ ctx.beginPath(); ctx.arc(s.x,s.y,r+3,0,Math.PI*2); ctx.strokeStyle='rgba(255,255,255,0.5)'; ctx.lineWidth=1; ctx.stroke(); }
  if(isHov||isSel){ ctx.font='8px -apple-system,sans-serif'; ctx.textAlign='center'; ctx.fillStyle='rgba(255,255,255,0.82)'; ctx.fillText(m.name,s.x,s.y+r+10); }
  hits.push({name:m.name,sx:s.x,sy:s.y,r,data:m});
}

// ── DRAW SUN ─────────────────────────────────────────────────────────────────
function drawSun(){
  const s=ws(0,0);
  const sr=Math.max(8,42*sizeScale*zoom);
  const cR=sr*(2.6+0.18*Math.sin(time*1.4));
  const cg=ctx.createRadialGradient(s.x,s.y,sr*.3,s.x,s.y,cR);
  cg.addColorStop(0,'rgba(255,210,50,0.52)'); cg.addColorStop(0.35,'rgba(255,140,20,0.18)');
  cg.addColorStop(0.7,'rgba(255,60,0,0.06)'); cg.addColorStop(1,'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(s.x,s.y,cR,0,Math.PI*2); ctx.fillStyle=cg; ctx.fill();
  const sg=ctx.createRadialGradient(s.x-sr*.3,s.y-sr*.3,1,s.x,s.y,sr);
  sg.addColorStop(0,'#FFFCB0'); sg.addColorStop(0.42,'#FFDD00'); sg.addColorStop(0.78,'#FFA500'); sg.addColorStop(1,'#FF4400');
  ctx.beginPath(); ctx.arc(s.x,s.y,sr,0,Math.PI*2); ctx.fillStyle=sg; ctx.fill();
  ctx.save(); ctx.globalAlpha=0.16;
  [[sr*.22,sr*.15,sr*.09],[sr*.28,-sr*.1,sr*.07],[-sr*.24,sr*.12,sr*.06]].forEach(([ox,oy,or])=>{
    ctx.beginPath(); ctx.arc(s.x+ox,s.y+oy,or,0,Math.PI*2); ctx.fillStyle='#A03800'; ctx.fill();
  });
  ctx.restore();
  if(selObj===SUN){ ctx.beginPath(); ctx.arc(s.x,s.y,sr+5,0,Math.PI*2); ctx.strokeStyle='rgba(255,220,80,0.65)'; ctx.lineWidth=1.8; ctx.stroke(); }
  hits.push({name:'The Sun',sx:s.x,sy:s.y,r:sr,data:SUN});
}

// ── UPDATE ───────────────────────────────────────────────────────────────────
function update(){
  if(paused) return;
  time += 0.016 * simSpeed;
  PLANETS.forEach(p=>{
    p.angle += p.spd * simSpeed * 0.016;
    p.trail.push({x:Math.cos(p.angle)*p.orbit, y:Math.sin(p.angle)*p.orbit});
    if(p.trail.length>TRAIL_P) p.trail.shift();
    p.moons.forEach(m=>{
      m.angle += m.spd * simSpeed * 0.016;
      m.trail.push({x:Math.cos(p.angle)*p.orbit+Math.cos(m.angle)*m.orbit, y:Math.sin(p.angle)*p.orbit+Math.sin(m.angle)*m.orbit});
      if(m.trail.length>TRAIL_M) m.trail.shift();
    });
  });
}

// ── RENDER ───────────────────────────────────────────────────────────────────
function render(){
  drawBG(); drawStars(); hits=[];
  PLANETS.forEach(p=>drawOrbit(p.orbit));
  drawAsteroids();

  // depth-sort
  const items=PLANETS.map(p=>({p,wx:Math.cos(p.angle)*p.orbit,wy:Math.sin(p.angle)*p.orbit}));
  items.sort((a,b)=>b.wy-a.wy);

  let sunDone=false;
  items.forEach(({p,wx,wy})=>{
    if(!sunDone&&wy<=0){ drawSun(); sunDone=true; }
    const ps=ws(wx,wy);
    p.moons.forEach(m=>drawMoonOrbit(ps.x,ps.y,m.orbit));
    drawTrail(p.trail,p.color);
    p.moons.forEach(m=>drawTrail(m.trail,m.color));
    drawPlanet(p,wx,wy);
    p.moons.forEach(m=>drawMoon(m,wx,wy));
  });
  if(!sunDone) drawSun();

  // hover
  let best=null, bestD=Infinity;
  hits.forEach(h=>{ const d=Math.hypot(mX-h.sx,mY-h.sy); if(d<=Math.max(h.r,10)&&d<bestD){bestD=d;best=h;} });
  hovObj=best;
  if(!dragging) cv.style.cursor=best?'pointer':'grab';
  const tip=document.getElementById('tip');
  if(best){ tip.textContent=best.name; tip.style.left=(mX+14)+'px'; tip.style.top=(mY-28)+'px'; tip.style.opacity='1'; }
  else tip.style.opacity='0';
  const bz=baseZoom();
  document.getElementById('zi').textContent=Math.round(zoom/bz*100)+'%';
}
function loop(){ update(); render(); requestAnimationFrame(loop); }
loop();

// ── INFO PANEL ───────────────────────────────────────────────────────────────
function drawPanelIcon(data){
  const pc=document.getElementById('pic');
  const px=pc.getContext('2d'); px.clearRect(0,0,60,60);
  const cx=30,cy=30;
  if(data.isSun){
    const gg=px.createRadialGradient(cx,cy,4,cx,cy,28); gg.addColorStop(0,'rgba(255,210,50,0.75)'); gg.addColorStop(1,'rgba(0,0,0,0)');
    px.beginPath();px.arc(cx,cy,28,0,Math.PI*2);px.fillStyle=gg;px.fill();
    const sg=px.createRadialGradient(cx-7,cy-7,2,cx,cy,18); sg.addColorStop(0,'#FFFCB0');sg.addColorStop(0.5,'#FFDD00');sg.addColorStop(1,'#FF5500');
    px.beginPath();px.arc(cx,cy,18,0,Math.PI*2);px.fillStyle=sg;px.fill(); return;
  }
  const r=Math.min(22,Math.max(6,(data.r||10)*1.9));
  if(data.hasSaturnRings){
    px.save();px.translate(cx,cy);px.scale(1,.3);
    const rg=px.createRadialGradient(0,0,r*1.2,0,0,r*2.2); rg.addColorStop(0.1,'rgba(220,200,145,0.7)');rg.addColorStop(1,'rgba(180,160,110,0.05)');
    px.beginPath();px.arc(0,0,r*2.2,0,Math.PI*2,false);px.arc(0,0,r*1.2,0,Math.PI*2,true);px.fillStyle=rg;px.fill();px.restore();
  }
  const bg=px.createRadialGradient(cx-r*.3,cy-r*.3,1,cx,cy,r);
  bg.addColorStop(0,lighten(data.color,75));bg.addColorStop(0.5,data.color);bg.addColorStop(1,darken(data.color,55));
  px.beginPath();px.arc(cx,cy,r,0,Math.PI*2);px.fillStyle=bg;px.fill();
}
function showPanel(data){
  selObj=data;
  document.getElementById('pname').textContent=data.name;
  document.getElementById('psub').textContent=data.sub||'';
  drawPanelIcon(data);
  const fl=document.getElementById('facts'); fl.innerHTML='';
  (data.facts||[]).forEach(([k,v])=>{
    if(k==='Fun Fact'){
      const b=document.createElement('div');b.className='funbox';
      b.innerHTML=`<div class="funlbl">&#10024; Fun Fact</div><div class="funtxt">${v}</div>`;
      fl.appendChild(b);
    } else {
      const row=document.createElement('div');row.className='fr';
      row.innerHTML=`<span class="fk">${k}</span><span class="fv">${v}</span>`;
      fl.appendChild(row);
    }
  });
  document.getElementById('panel').classList.add('open');
}
function closePanel(){ selObj=null; document.getElementById('panel').classList.remove('open'); }
document.getElementById('pcls').addEventListener('click',closePanel);

// ── EVENTS ───────────────────────────────────────────────────────────────────
cv.addEventListener('mousemove',e=>{ mX=e.clientX; mY=e.clientY; if(dragging){panX=dPX+(e.clientX-dSX);panY=dPY+(e.clientY-dSY);} });
cv.addEventListener('mousedown',e=>{ dragging=true;cv.classList.add('drag');dSX=e.clientX;dSY=e.clientY;dPX=panX;dPY=panY; });
cv.addEventListener('mouseup',e=>{ if(Math.abs(e.clientX-dSX)+Math.abs(e.clientY-dSY)<5&&hovObj) showPanel(hovObj.data); dragging=false;cv.classList.remove('drag'); });
cv.addEventListener('mouseleave',()=>{ dragging=false;cv.classList.remove('drag'); });
cv.addEventListener('wheel',e=>{
  e.preventDefault();
  const f=e.deltaY>0?.88:1.13, nz=Math.max(.05,Math.min(10,zoom*f));
  const emx=e.clientX-W/2-panX, emy=e.clientY-H/2-panY;
  panX-=emx*(nz/zoom-1); panY-=emy*(nz/zoom-1); zoom=nz;
},{passive:false});
let lastTD=0;
cv.addEventListener('touchstart',e=>{ e.preventDefault(); if(e.touches.length===1){dragging=true;dSX=e.touches[0].clientX;dSY=e.touches[0].clientY;dPX=panX;dPY=panY;} else if(e.touches.length===2) lastTD=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); },{passive:false});
cv.addEventListener('touchmove',e=>{ e.preventDefault(); if(e.touches.length===1&&dragging){mX=e.touches[0].clientX;mY=e.touches[0].clientY;panX=dPX+(mX-dSX);panY=dPY+(mY-dSY);} else if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);zoom=Math.max(.05,Math.min(10,zoom*(d/lastTD)));lastTD=d;} },{passive:false});
cv.addEventListener('touchend',e=>{ e.preventDefault(); if(e.changedTouches.length===1){const t=e.changedTouches[0];if(Math.abs(t.clientX-dSX)+Math.abs(t.clientY-dSY)<12){mX=t.clientX;mY=t.clientY;hits.forEach(h=>{if(Math.hypot(mX-h.sx,mY-h.sy)<=Math.max(h.r,10)){showPanel(h.data);return;}});}dragging=false;} },{passive:false});

// ── CONTROLS ─────────────────────────────────────────────────────────────────
document.getElementById('pbtn').addEventListener('click',()=>{
  paused=!paused;
  document.getElementById('pbtn').innerHTML=paused?'&#9654; Resume':'&#9646;&#9646; Pause';
});
document.getElementById('spd').addEventListener('input',e=>{ simSpeed=parseFloat(e.target.value); });

// Size control
let szScale=1.0;
function updSz(){ sizeScale=szScale; document.getElementById('szlbl').textContent=Math.round(szScale*100)+'%'; }
document.getElementById('szm').addEventListener('click',()=>{ szScale=Math.max(.3,+(szScale-.15).toFixed(2)); updSz(); });
document.getElementById('szp').addEventListener('click',()=>{ szScale=Math.min(3.0,+(szScale+.15).toFixed(2)); updSz(); });

// 3D Tilt
document.getElementById('tiltsl').addEventListener('input',e=>{ tiltFactor=parseFloat(e.target.value); });

// Orbit toggle
const OSTATES=['dash','solid','off'], OLABELS=['Orbits: Dash','Orbits: Solid','Orbits: Off'];
let oidx=0;
document.getElementById('orbtn').addEventListener('click',()=>{
  oidx=(oidx+1)%3; orbitStyle=OSTATES[oidx];
  const btn=document.getElementById('orbtn');
  btn.textContent=OLABELS[oidx];
  btn.classList.toggle('act',orbitStyle==='off');
});

// Reset
document.getElementById('rbtn').addEventListener('click',()=>{
  szScale=1.0; sizeScale=1.0; tiltFactor=0.42;
  document.getElementById('tiltsl').value=0.42;
  document.getElementById('szlbl').textContent='100%';
  oidx=0; orbitStyle='dash';
  document.getElementById('orbtn').textContent='Orbits: Dash';
  document.getElementById('orbtn').classList.remove('act');
  initZoom();
});

// ── SIDEBAR ──────────────────────────────────────────────────────────────────
const sb=document.getElementById('sidebar');
function makeDot(name,color,data){
  const d=document.createElement('div');d.className='sdot';
  const c=document.createElement('span');c.className='sdot-c';c.style.background=color;c.style.boxShadow=`0 0 5px ${color}88`;
  const n=document.createElement('span');n.className='sdot-n';n.textContent=name;
  d.appendChild(c);d.appendChild(n);
  d.addEventListener('click',()=>showPanel(data));
  sb.appendChild(d);
}
makeDot('The Sun','#FDB813',SUN);
PLANETS.forEach(p=>makeDot(p.name,p.color,p));