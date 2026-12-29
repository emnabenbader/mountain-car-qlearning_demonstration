// Same equations as Gymnasium's MountainCar-v0.
export const N=30,LIMIT=200;
export const best=q=>q.indexOf(Math.max(...q));
export const bin=(x,lo,hi,n)=>Math.min(n-1,Math.max(0,Math.floor((x-lo)/(hi-lo)*n)));
export function step([x,v],a){v+=(a-1)*.001-Math.cos(3*x)*.0025;v=Math.max(-.07,Math.min(.07,v));x=Math.max(-1.2,Math.min(.6,x+v));if(x===-1.2&&v<0)v=0;return[x,v]}
export const done=([x,v])=>x>=.5&&v>=0;
function run(x,act){let s=[x,0];const r=[s];while(r.length<=LIMIT&&!done(s))r.push(s=step(s,act(s)));return r}
export const trainedRun=(q,x)=>run(x,([p,v])=>best(q[bin(p,-1.2,.6,N)][bin(v,-.07,.07,N)]));
export const randomRun=x=>run(x,()=>Math.random()*3|0);
export const start=()=>-.6+Math.random()*.2;
