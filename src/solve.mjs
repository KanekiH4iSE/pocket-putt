import {norm,step,STEP,MAXV,cx,cz,problems} from './phys.mjs';import {LEVELS} from './levels.mjs';
const only=process.argv[2]?+process.argv[2]:null;
function shot(L,x,z,ang,pw){const s={x,z,vx:Math.cos(ang)*pw*MAXV,vz:Math.sin(ang)*pw*MAXV,mode:'roll',still:0,lock:null};const ev=[];let t=0;for(let i=0;i<240*20&&s.mode==='roll';i++){step(s,L,STEP,ev,t);t+=STEP}return s}
for(const [i,d] of LEVELS.entries()){if(only!==null&&only!==i)continue;const L=norm(d);const pr=problems(L);
 // spinner clearance
 for(const p of L.spin)for(let r=p.r-1;r<=p.r+1;r++)for(let c=p.c-1;c<=p.c+1;c++)if('#o'.includes(L.at(c,r)))pr.push('spin clearance '+p.c+','+p.r);
 const S=L.find('S');let front=[{x:cx(L,S.c),z:cz(L,S.r)}],seen=new Set(),found=0,stats={};
 const ANG=48,PW=[.12,.2,.3,.42,.56,.72,.88,1];
 for(let depth=1;depth<=6&&!found;depth++){const nf=[];for(const p of front){for(let a=0;a<ANG;a++)for(const pw of PW){const s=shot(L,p.x,p.z,a/ANG*Math.PI*2,pw);
  if(depth===1)stats[s.mode]=(stats[s.mode]||0)+1;
  if(s.mode==='sink'){found=depth;break}
  if(s.mode==='still'){const k=Math.round(s.x*3)+','+Math.round(s.z*3);if(!seen.has(k)){seen.add(k);nf.push({x:s.x,z:s.z})}}}
  if(found)break}
  front=nf;if(front.length>400)front=front.sort(()=>Math.random()-.5).slice(0,400)}
 console.log(String(i+1).padStart(2),d.n.padEnd(16),'par',d.p,'solver',found||'>6',JSON.stringify(stats),pr.join(';'))}
