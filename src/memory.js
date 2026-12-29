import * as T from 'three';
import {trainedRun,N,best} from './physics.js';
const W=.72,O=N*W/2;
export function buildMemory(D){
 const sc=new T.Scene();sc.background=new T.Color('#fff');sc.add(new T.HemisphereLight('#fff','#c9d3f5',2.1));
 const s=new T.DirectionalLight('#fff',2.2);s.position.set(-12,30,14);s.castShadow=true;s.shadow.mapSize.set(2048,2048);Object.assign(s.shadow.camera,{left:-18,right:18,top:18,bottom:-18});s.shadow.normalBias=.04;sc.add(s);
 const cost=(i,j)=>-Math.max(...D.q[i][j]);let mx=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)mx=Math.max(mx,cost(i,j));
 const hh=(i,j)=>D.visited[i][j]?.15+cost(i,j)/mx*7:.08,cs=['#1240e0','#9aa6c4','#ff5a36'].map(c=>new T.Color(c)),pale=new T.Color('#e4e9f7');
 const I=new T.InstancedMesh(new T.BoxGeometry(W*.86,1,W*.86),new T.MeshStandardMaterial({roughness:.55}),N*N),o=new T.Object3D();
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const h=hh(i,j);o.position.set((i+.5)*W-O,h/2,O-(j+.5)*W);o.scale.set(1,h,1);o.updateMatrix();I.setMatrixAt(i*N+j,o.matrix);I.setColorAt(i*N+j,D.visited[i][j]?cs[best(D.q[i][j])]:pale)}
 I.castShadow=I.receiveShadow=true;sc.add(I);
 const f=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.13}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;sc.add(f);
 // the path of one greedy episode, from a start at -0.5
 const run=trainedRun(D.q,-.5),pt=run.map(([x,v])=>{const a=(x+1.2)/1.8*N,b=(v+.07)/.14*N,i=Math.min(N-1,a|0),j=Math.min(N-1,b|0);return new T.Vector3(a*W-O,hh(i,j)+.8,O-b*W)});
 for(let k=0;k<3;k++)for(let i=1;i<pt.length-1;i++)pt[i].y=(pt[i-1].y+pt[i].y+pt[i+1].y)/3+.05;
 const cv=new T.CatmullRomCurve3(pt),G=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.5});sc.add(G);
 G.add(new T.Mesh(new T.TubeGeometry(cv,500,.1,10),m('#0c1330')));const ball=(r,c,p)=>{const b=new T.Mesh(new T.SphereGeometry(r,24,18),m(c));b.position.copy(p);G.add(b);return b};
 ball(.32,'#0c1330',pt[0]);ball(.44,'#ffcf24',pt.at(-1));const mv=ball(.42,'#fff',pt[0]);
 return{sc,cells:I,steps:run.length-1,path(on){G.visible=on},tick(t){mv.position.copy(cv.getPoint(Math.min(1,(t%6.5)/5.5)))},
  info(k){const fr=(n,d)=>n.toFixed(d).replace('.',',');const i=k/N|0,j=k%N,x=-1.2+(i+.5)*.06,v=-.07+(j+.5)*.14/N,q=D.q[i][j],a=['pousser à gauche','ne rien faire','pousser à droite'];
   const head=`Position ${fr(x,2)} ; vitesse ${fr(v,3)}\n`;return D.visited[i][j]?head+q.map((n,r)=>`${a[r]} : ${fr(n,1)}`).join('\n')+`\nMeilleure : ${a[best(q)]}`:head+'Jamais visitée pendant l’entraînement'}}}
