import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {buildRoad,H,K} from './road.js';
import {buildMemory} from './memory.js';
import {trainedRun,randomRun,start,done} from './physics.js';
import {STOPS} from './stops.js';
const $=s=>document.querySelector(s),panel=$('#panel'),bar=$('#bar'),fade=$('#fade'),hud=$('#hud'),tip=$('#tip'),canvas=$('#view');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=0,R,road,mem,sim=null,mode='road';

// ---------- text: works even if 3D is unavailable ----------
function text(){const s=STOPS[cur];panel.className=s.kind==='open'||s.kind==='end'?'open':s.kind==='page'?'page':'';panel.innerHTML=s.html;panel.scrollTop=0;
 if(!panel.className){const w=document.createElement('div');w.className='who';const b=document.createElement('b');b.textContent=`Phase ${s.num}`;w.append(b);panel.prepend(w)}
 s.init?.(panel,{steps:mem?mem.steps:''});
 panel.querySelector('[data-next]')?.addEventListener('click',()=>go(cur+1));panel.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>startSim(b.dataset.run));
 [...bar.querySelectorAll('[data-i]')].forEach((b,i)=>{b.classList.toggle('done',i<cur);i===cur?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});bar.firstChild.disabled=!cur;bar.lastChild.disabled=cur===STOPS.length-1}
bar.innerHTML='<button class="arrow" aria-label="Précédent">←</button>'+STOPS.map((s,i)=>`<button data-i="${i}" data-n="${s.num||{open:'Go',end:'Fin'}[s.kind]||s.name.slice(0,2)}" aria-label="${s.name}">${s.short||s.name}</button>`).join('')+'<button class="arrow" aria-label="Suivant">→</button>';
bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.blur();b.dataset.i?go(+b.dataset.i):go(cur+(b===bar.firstChild?-1:1))};
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.target.type==='range'&&e.key.startsWith('Arrow'))return;
 if(['ArrowRight','PageDown'].includes(e.key)){e.preventDefault();go(cur+1)}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(cur-1)}else if(e.key==='Home')go(0);else if(e.key==='End')go(STOPS.length-1);else if(e.key==='Escape'&&sim)endSim();else if(e.key==='f'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}});
addEventListener('hashchange',()=>{const n=+location.hash.slice(1);if(n!==cur)go(n)});

// ---------- camera ----------
const cam=new T.PerspectiveCamera(33,1,.5,500),look=new T.Vector3(),toP=new T.Vector3(),toL=new T.Vector3();let orbit,shift=0,toShift=0,carX=-1.62,drive=null,light=0;
const isMem=s=>s.kind==='memory'||s.kind==='path',carAt=s=>s.kind==='open'||s.name==='Équipe'?-.86:s.kind==='end'||s.kind==='page'?.5:s.x;
const small=()=>innerWidth<=800;
function wide(){const k=Math.max(1,1.78/(innerWidth/innerHeight));toP.set(-9,17,24+58*k);toL.set(-13,10,-6);toShift=0}
function aim(){const s=STOPS[cur];if(sim||s.kind==='open'||s.kind==='page')return wide();if(s.kind==='end'){toP.set(14,H(.5)+7,40);toL.set(8,H(.5)+9,-8);toShift=0;return}
 const x=s.x*K,y=H(s.x);toP.set(x+5,y+6.5,21);toL.set(x,y+2.6,-1);if(small()){toP.set(x+7,y+10,40);toL.set(x,y+1,-1)}toShift=1}
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,1.5)*quality);R.setSize(w,h,false);cam.aspect=w/h;aim();view()}
function view(){const w=innerWidth,h=innerHeight;if(shift<.001)cam.clearViewOffset();else if(small())cam.setViewOffset(w,h,0,h*.3*shift,w,h);else cam.setViewOffset(w,h,-Math.min(w*.42,720)/2*shift,h*.03*shift,w,h);cam.updateProjectionMatrix()}
function snap(){cam.position.copy(toP);look.copy(toL);shift=toShift}

function scene(m){mode=m;orbit.enabled=m!=='road';tip.hidden=true;if(m!=='road'){mem.path(m==='path');cam.position.set(18,29,43);orbit.target.set(0,1.2,0);if(small())cam.position.multiplyScalar(1.5);shift=1;orbit.update()}else snap()}
let fadeT;
function go(i,now){i=Math.max(0,Math.min(STOPS.length-1,i|0));if(i===cur&&!now)return;const was=cur;cur=i;history.replaceState(null,'','#'+i);if(sim){sim=null;hud.hidden=true;panel.hidden=false}text();if(!R)return;
 const s=STOPS[i],m=isMem(s)?s.kind:'road',to=carAt(s);aim();clearTimeout(fadeT);fade.classList.remove('on');
 const jump=now||calm;if(m==='road'&&mode==='road'&&!jump){drive={a:carX,b:to,t:0,d:Math.min(3,1.1+Math.abs(to-carX)*1.6)};return}
 drive=null;carX=to;if(jump){fade.classList.remove('on');scene(m)}else if(m===mode)scene(m);else{fade.classList.add('on');fadeT=setTimeout(()=>{scene(m);fade.classList.remove('on')},360)}}

// ---------- live games in the valley ----------
function startSim(kind){if(!R)return;const x=start(),path=kind==='random'?randomRun(x):trainedRun(window.DATA.q,x);drive=null;sim={kind,path,t:-.9,end:0};panel.hidden=true;hud.hidden=false;$('#hudTitle').textContent=kind==='random'?'Agent au hasard':'Agent entraîné';$('#hudText').textContent=`Départ à la position ${x.toFixed(2).replace('-','−').replace('.',',')}`;aim()}
function endSim(){sim=null;hud.hidden=true;panel.hidden=false;carX=carAt(STOPS[cur]);aim()}
$('#hudClose').onclick=endSim;

// ---------- pointer on the memory ----------
const ray=new T.Raycaster(),pt=new T.Vector2();let hover=null;
canvas.addEventListener('pointermove',e=>{hover=mode!=='road'&&!e.buttons?e:null;if(!hover)tip.hidden=true});canvas.addEventListener('pointerleave',()=>{hover=null;tip.hidden=true});
canvas.addEventListener('pointerup',e=>{if(mode!=='road')hover=e});
function point(){if(!hover)return;const e=hover;hover=null;pt.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pt,cam);const h=ray.intersectObject(mem.cells)[0];tip.hidden=!h;if(h){tip.textContent=mem.info(h.instanceId).replaceAll('-','−');tip.style.left=Math.min(e.clientX+18,innerWidth-300)+'px';tip.style.top=Math.max(8,Math.min(e.clientY-20,innerHeight-240))+'px'}}

// lower the 3D resolution when frames are slow
let last=0,quality=1,slow=0,seen=0;
function adapt(d){if(d>.5)return;if(++seen<20)return;slow=slow*.95+d*.05;if(seen>80&&slow>.03&&quality>.5){quality-=.25;seen=20;slow=.016;size()}}
function frame(ms){requestAnimationFrame(frame);const t=ms/1000,dt=Math.min(.05,t-last);adapt(t-last);last=t;
 if(mode==='road'){
  if(sim){sim.t+=dt;const p=sim.path,k=Math.max(0,Math.min(p.length-1,sim.t*25)),i=Math.floor(k),a=p[i],b=p[Math.min(i+1,p.length-1)];carX=a[0]+(b[0]-a[0])*(k-i);$('#hudSteps').textContent=`Pas ${i}`;
   if(i===p.length-1&&!sim.end){sim.end=1;$('#hudText').textContent=done(p[i])?`Drapeau atteint. Score : −${i}`:'Temps écoulé, drapeau non atteint. Score : −200'}}
  else if(drive){drive.t+=dt/drive.d;const u=Math.min(1,drive.t),e=u*u*(3-2*u);carX=drive.a+(drive.b-drive.a)*e;if(u===1)drive=null}
  road.put(carX);road.tick(calm?0:t);const f=calm?1:1-Math.exp(-dt*2.6);cam.position.lerp(toP,f);look.lerp(toL,f);if(Math.abs(shift-toShift)>.0005){shift+=(toShift-shift)*f;view()}
  // stay above the ground while flying over a hill
  cam.position.y=Math.max(cam.position.y,road.h(cam.position.x,cam.position.z)+2.5);cam.lookAt(look);
  const far=toShift?0:1;far?road.light(-13,0,46):road.light(look.x,look.y,24);R.render(road.sc,cam)}
 else{if(shift!==1||light!==innerWidth){shift=1;light=innerWidth;view()}orbit.update();mem.tick(calm?6:t);point();R.render(mem.sc,cam)}}

async function init(){text();try{await Promise.all(['500','700'].map(w=>document.fonts.load(w+" 40px 'Familjen Grotesk'")));
  R=new T.WebGLRenderer({canvas,antialias:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  road=buildRoad(STOPS.filter(s=>s.x!==undefined));mem=buildMemory(window.DATA);
  orbit=new OrbitControls(cam,canvas);Object.assign(orbit,{enablePan:false,minDistance:16,maxDistance:75,maxPolarAngle:1.45,enabled:false});
  addEventListener('resize',size);size();go(+location.hash.slice(1)||0,true);road.put(carX);requestAnimationFrame(frame)}
 catch(e){R=null;console.error(e);const p=document.createElement('p');p.className='note';p.textContent='La 3D n’est pas disponible dans ce navigateur. Les explications restent accessibles.';panel.append(p)}}
init();
