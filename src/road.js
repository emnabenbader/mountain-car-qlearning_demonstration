import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const K=26,A=7.6;
const TOP=Math.PI/6,LEFT=-Math.PI/2;
export const H=x=>Math.sin(3*Math.min(TOP,Math.max(LEFT,x)))*A;
export const slope=x=>x<LEFT||x>TOP?0:Math.atan(3*Math.cos(3*x)*A/K);
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};

function makeCar(){
 const g=new T.Group(),c=mat('#e23d4b',{roughness:.45}),w='#fff',wheels=[];
 add(g,new RB(2.3,.62,1.2,5,.2),c,0,.62);add(g,new RB(1.25,.6,1.05,5,.2),c,-.12,1.12);
 add(g,new RB(1.02,.36,1.1,5,.08),mat('#22304d',{roughness:.25}),-.12,1.15);add(g,new RB(.86,.34,.9,4,.08),mat('#22304d',{roughness:.25}),.12,1.14);
 add(g,new RB(.1,.18,.95,3,.04),mat('#fff3c4',{emissive:'#ffe9a0',emissiveIntensity:.7}),1.13,.68);add(g,new RB(2.36,.14,1.24,4,.05),mat(w),0,.42);
 for(const x of[-.72,.72])for(const z of[-.58,.58]){const h=new T.Group();h.position.set(x,.33,z);g.add(h);
  add(h,new T.CylinderGeometry(.33,.33,.28,28),mat('#1d1d28')).rotation.x=Math.PI/2;add(h,new T.BoxGeometry(.42,.1,.3),mat(w));add(h,new T.BoxGeometry(.1,.42,.3),mat(w));wheels.push(h)}
 g.scale.setScalar(1.35);return{g,wheels}}

function board(num,name){
 const c=document.createElement('canvas');c.width=512;c.height=176;const x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,512,176);x.fillStyle='#d92f40';x.fillRect(0,0,124,176);
 x.textBaseline='middle';x.textAlign='center';x.fillStyle='#fff';x.font="700 92px 'Familjen Grotesk',sans-serif";x.fillText(num,62,94);
 x.fillStyle='#2b2350';let s=62;do{x.font=`700 ${s}px 'Familjen Grotesk',sans-serif`;s-=2}while(x.measureText(name).width>350);x.fillText(name,318,94);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

export function buildRoad(stops){
 const sc=new T.Scene();
 const c=document.createElement('canvas');c.width=8;c.height=512;const g2=c.getContext('2d'),l=g2.createLinearGradient(0,0,0,512);
 [[0,'#8fb8e8'],[.4,'#ffc9b0'],[.65,'#ffe0a8'],[1,'#ffe0a8']].forEach(a=>l.addColorStop(...a));g2.fillStyle=l;g2.fillRect(0,0,8,512);
 const bg=new T.CanvasTexture(c);bg.colorSpace=T.SRGBColorSpace;sc.background=bg;sc.fog=new T.Fog('#ffcfa6',60,250);
 sc.add(new T.HemisphereLight('#ffe3d0','#5a4a86',1.5));
 const sun=new T.DirectionalLight('#ffc488',3.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sc.add(sun,sun.target);
 const n=(x,z)=>Math.sin(x*.3+z*.17)*.5+Math.sin(x*.12-z*.24+2)*.9+Math.sin(z*.5+x*.7)*.25;
 const h=(X,z)=>{const k=Math.min(1,Math.max(0,(Math.abs(z)-3.6)/16));return z<0?H(X/K)+k*(1.6+n(X,z)*2.8)+Math.max(0,-z-44)*.21*(1+.35*Math.sin(X*.08+1)):H(X/K)-k*7+n(X,z)*k*.9};
 let g=new T.PlaneGeometry(230,190,170,140);g.rotateX(-Math.PI/2);g.translate(-13,0,-50);let P=g.attributes.position;
 for(let i=0;i<P.count;i++){const X=P.getX(i)+(rnd()-.5)*.6,z=P.getZ(i);P.setX(i,X);P.setY(i,h(X,z)-(Math.abs(z)<3.2?.3:0))}
 g=g.toNonIndexed();g.computeVertexNormals();P=g.attributes.position;const col=[],cc=new T.Color(),N=g.attributes.normal;
 for(let i=0;i<P.count;i+=3){const y=(P.getY(i)+P.getY(i+1)+P.getY(i+2))/3,z=P.getZ(i);cc.set(z<-50&&y>17?'#fff1ea':z<-44&&y>10.5?'#c98a7c':N.getY(i)<.5?'#8f7a62':'#7fa36a').offsetHSL((rnd()-.5)*.015,0,(rnd()-.5)*.045);for(let k=0;k<3;k++)col.push(cc.r,cc.g,cc.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));add(sc,g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1})).castShadow=false;
 // road
 const rv=[],ri=[],M=420,x0=-3,x1=1.6;for(let i=0;i<=M;i++){const x=x0+i/M*(x1-x0);rv.push(x*K,H(x)+.06,-1.9,x*K,H(x)+.06,1.9);if(i<M){const a=i*2;ri.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(rv,3));rg.setIndex(ri);rg.computeVertexNormals();add(sc,rg,mat('#4b3f63',{side:T.DoubleSide})).castShadow=false;
 const o=new T.Object3D(),inst=(geo,m,list)=>{const I=new T.InstancedMesh(geo,m,list.length);list.forEach((a,i)=>{o.position.set(a[0],a[1],a[2]);o.scale.setScalar(a[3]||1);o.rotation.set(0,0,a[4]||0);o.updateMatrix();I.setMatrixAt(i,o.matrix)});I.castShadow=I.receiveShadow=true;I.frustumCulled=false;sc.add(I)};
 const dash=[];for(let x=x0;x<x1;x+=.075)dash.push([x*K,H(x)+.1,0,1,slope(x)]);inst(new T.BoxGeometry(.95,.03,.14),mat('#ffe6bf'),dash);
 // trees
 const tr=[];for(let i=0;i<560&&tr.length<300;i++){const X=-85+rnd()*145,z=-10-rnd()*44,y=h(X,z);if(y<13)tr.push([X,y,z,1.2+rnd()*1.3])}
 for(let i=0;i<16;i++){const X=(i%2?16+rnd()*18:-62+rnd()*14),z=5+rnd()*9;tr.push([X,h(X,z),z,1.2+rnd()])}
 inst(new T.CylinderGeometry(.12,.16,.9,6),mat('#6b4350'),tr.map(([X,y,z,s])=>[X,y+.3*s,z,s]));
 ['#3f7a62','#4b8a68','#5d9a70'].forEach((c,k)=>inst(new T.ConeGeometry(.95-k*.22,1.25,7),mat(c,{flatShading:true}),tr.map(([X,y,z,s])=>[X,y+(1.1+k*.72)*s,z,s])));
 const disc=new T.Mesh(new T.CircleGeometry(13,64),new T.MeshBasicMaterial({color:'#fff4d6',fog:false}));disc.position.set(48,50,-190);sc.add(disc);
 // signposts
 stops.forEach(({x,num,name})=>{const G=new T.Group();G.position.set(x*K,H(x),-3.1);sc.add(G);
  add(G,new T.CylinderGeometry(.09,.09,3.6,10),mat('#fff'),0,1.8);
  add(G,new T.BoxGeometry(4.3,1.48,.16),mat('#fff'),0,4.2);const f=new T.Mesh(new T.PlaneGeometry(4.3,1.48),new T.MeshBasicMaterial({map:board(num,name),fog:false,toneMapped:false}));f.position.set(0,4.2,.09);G.add(f)});
 // flag at the real goal position, 0.5
 const F=new T.Group();F.position.set(.5*K+3.2,H(.5),-2.4);sc.add(F);add(F,new T.CylinderGeometry(.13,.13,9,12),mat('#fff'),0,4.5);
 const fg=new T.PlaneGeometry(4.6,2.6,14,1);fg.translate(2.3,0,0);const fp=fg.attributes.position;for(let i=0;i<fp.count;i++)fp.setY(i,fp.getY(i)*(1-fp.getX(i)/4.6));const cloth=add(F,fg,mat('#e23d4b',{side:T.DoubleSide}),.1,7.6);
 const car=makeCar();sc.add(car.g);let last=null;
 return{sc,h,put(x){car.g.position.set(x*K,H(x)+.08,0);car.g.rotation.z=slope(x);if(last!==null)car.wheels.forEach(w=>w.rotation.z-=(x-last)*K/.45);last=x},
  tick(t){for(let i=0;i<fp.count;i++)fp.setZ(i,Math.sin(fp.getX(i)*1.6-t*4)*.09*fp.getX(i));fp.needsUpdate=true},
  light(x,y,r){sun.target.position.set(x,y,0);sun.position.set(x-34,y+34,24);const k=sun.shadow.camera;if(k.right!==r){k.left=-r;k.right=r;k.top=r;k.bottom=-r;k.far=160;k.updateProjectionMatrix()}}}}
