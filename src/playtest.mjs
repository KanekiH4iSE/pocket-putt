// Simulated playtester: picks the shot that ends closest to the hole, then executes it with human-like error.
import {norm,step,STEP,MAXV,cx,cz} from './phys.mjs';import {LEVELS} from './levels.mjs';
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(2*Math.PI*rnd());
function shot(L,x,z,ang,pw,t0){const s={x,z,vx:Math.cos(ang)*pw*MAXV,vz:Math.sin(ang)*pw*MAXV,mode:'roll',still:0,lock:null};let t=t0;for(let i=0;i<240*12&&s.mode==='roll';i++){step(s,L,STEP,[],t);t+=STEP}return s}
const AERR=+(process.argv[2]||5)*Math.PI/180,PERR=+(process.argv[3]||.08),RUNS=+(process.argv[4]||12);
for(const [i,d] of LEVELS.entries()){const L=norm(d),S=L.find('S');let tot=0,haz=0,capped=0;
 for(let run=0;run<RUNS;run++){let x=cx(L,S.c),z=cz(L,S.r),k=0,t=0,done=false;
  while(k<10&&!done){let best=null;for(let a=0;a<32;a++)for(const pw of[.15,.25,.35,.5,.65,.8,1]){const e=shot(L,x,z,a/32*6.283,pw,t);const sc=e.mode==='sink'?-1:e.mode==='still'?Math.hypot(e.x-L.hx,e.z-L.hz):99;if(!best||sc<best.sc)best={a:a/32*6.283,pw,sc}}
   const e=shot(L,x,z,best.a+gauss()*AERR,Math.min(1,Math.max(.05,best.pw*(1+gauss()*PERR))),t);k++;t+=3;
   if(e.mode==='sink')done=true;else if(e.mode==='still'){x=e.x;z=e.z}else{haz++;k++}}
  if(!done)capped++;tot+=Math.min(10,k)}
 console.log(String(i+1).padStart(2),d.n.padEnd(16),'par',d.p,'avg',(tot/RUNS).toFixed(1),'hazards/round',(haz/RUNS).toFixed(1),'gave up',capped)}
