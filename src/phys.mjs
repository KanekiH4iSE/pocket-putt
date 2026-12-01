export const R=.14,HR=.24,BR=.3,MAXV=13,WF=3.4,STEP=1/240,SPL=.75,SPW=1.7;
export const WIND={'>':[1,0],'<':[-1,0],'^':[0,-1],'v':[0,1]};
export const BOOST={e:[1,0],w:[-1,0],n:[0,-1],s:[0,1]};
export const PAIR={A:'a',a:'A',B:'b',b:'B',C:'c',c:'C'};
export function norm(d){const W=Math.max(...d.g.map(r=>r.length)),g=d.g.map(r=>r.padEnd(W,'.'));const L={n:d.n,p:d.p,g,W,H:g.length};
L.at=(c,r)=>(r<0||r>=L.H||c<0||c>=W)?'.':g[r][c];
L.find=ch=>{for(let r=0;r<L.H;r++){const c=g[r].indexOf(ch);if(c>=0)return{c,r}}return null};
L.list=chs=>{const o=[];for(let r=0;r<L.H;r++)for(let c=0;c<W;c++)if(chs.includes(g[r][c]))o.push({c,r,ch:g[r][c],x:c+.5-W/2,z:r+.5-L.H/2});return o};
const h=L.find('H')||{c:0,r:0};L.hx=h.c+.5-W/2;L.hz=h.r+.5-L.H/2;L.wells=L.list('gr');L.spin=L.list('x');return L}
export const cx=(L,c)=>c+.5-L.W/2,cz=(L,r)=>r+.5-L.H/2;
export const tileAt=(L,x,z)=>L.at(Math.floor(x+L.W/2),Math.floor(z+L.H/2));
export function problems(L){const e=[];if(!L.find('S'))e.push('no tee');if(!L.find('H'))e.push('no hole');
for(const a of'ABC')if(!!L.find(a)!==!!L.find(a.toLowerCase()))e.push(`portal ${'ABC'.indexOf(a)+1} needs both ends`);return e}
export function spinners(s,L,t,ev){let hit=false;for(const p of L.spin){const th=t*SPW*(((p.c+p.r)%2)?1:-1),ux=Math.cos(th),uz=Math.sin(th);
 const dx=s.x-p.x,dz=s.z-p.z;if(dx*dx+dz*dz>(SPL+R+.1)**2)continue;let k=Math.max(-SPL,Math.min(SPL,dx*ux+dz*uz));
 const qx=p.x+ux*k,qz=p.z+uz*k,ex=s.x-qx,ez=s.z-qz,d=Math.hypot(ex,ez),m=R+.06;
 if(d<m&&d>1e-6){const nx=ex/d,nz=ez/d,w=SPW*(((p.c+p.r)%2)?1:-1),bvx=-w*uz*k,bvz=w*ux*k;s.x=qx+nx*m;s.z=qz+nz*m;
  const rv=(s.vx-bvx)*nx+(s.vz-bvz)*nz;if(rv<0){s.vx-=1.8*rv*nx;s.vz-=1.8*rv*nz;hit=true;ev.push(['spin'])}}}return hit}
export function step(s,L,dt,ev,t){
const ch=tileAt(L,s.x,s.z),w=WIND[ch];
if(w){s.vx+=w[0]*WF*dt;s.vz+=w[1]*WF*dt}
for(const g of L.wells){const dx=g.x-s.x,dz=g.z-s.z,d=Math.hypot(dx,dz);
 if(g.ch==='g'){if(d<2.4&&d>1e-4){const f=9*(1-d/2.4)+1.5;s.vx+=dx/d*f*dt;s.vz+=dz/d*f*dt}if(d<.17){s.mode='void';s.timer=0;ev.push(['void']);return}}
 else if(d<1.7&&d>1e-4){const f=8*(1-d/1.7);s.vx-=dx/d*f*dt;s.vz-=dz/d*f*dt}}
const hx=L.hx-s.x,hz=L.hz-s.z,hd=Math.hypot(hx,hz);let sp=Math.hypot(s.vx,s.vz);
if(hd<.5&&hd>1e-4){const k=2.4*(1-hd/.5);s.vx+=hx/hd*k*dt;s.vz+=hz/hd*k*dt}
if(hd<HR&&sp<4.2){s.mode='sink';s.timer=0;ev.push(['sink']);return}
const fr=ch===':'?4.5:ch==='='?.18:.9,dc=ch===':'?1.2:ch==='='?.08:.45;sp=Math.hypot(s.vx,s.vz);
if(sp>0){const n=Math.max(0,sp*Math.exp(-fr*dt)-dc*dt);s.vx*=n/sp;s.vz*=n/sp}
const px=s.x,pz=s.z;s.x+=s.vx*dt;s.z+=s.vz*dt;
const c0=Math.floor(s.x+L.W/2),r0=Math.floor(s.z+L.H/2);
for(let r=r0-1;r<=r0+1;r++)for(let c=c0-1;c<=c0+1;c++){const t2=L.at(c,r);
 if(t2==='#'){const x0=c-L.W/2,z0=r-L.H/2,qx=Math.max(x0,Math.min(s.x,x0+1)),qz=Math.max(z0,Math.min(s.z,z0+1)),dx=s.x-qx,dz=s.z-qz,d=Math.hypot(dx,dz);
  if(d<R){if(d<1e-6){s.x=px;s.z=pz;s.vx*=-.6;s.vz*=-.6;continue}
   const nx=dx/d,nz=dz/d;s.x+=nx*(R-d);s.z+=nz*(R-d);const vn=s.vx*nx+s.vz*nz;
   if(vn<0){s.vx-=1.72*vn*nx;s.vz-=1.72*vn*nz;if(-vn>.6)ev.push(['wall',-vn])}}}
 else if(t2==='o'){const bx=cx(L,c),bz=cz(L,r),dx=s.x-bx,dz=s.z-bz,d=Math.hypot(dx,dz),m=R+BR;
  if(d<m&&d>1e-6){const nx=dx/d,nz=dz/d;s.x=bx+nx*m;s.z=bz+nz*m;const vn=s.vx*nx+s.vz*nz;
   if(vn<0){s.vx-=2*vn*nx;s.vz-=2*vn*nz}s.vx+=nx*2.6;s.vz+=nz*2.6;ev.push(['bump',c+','+r])}}}
spinners(s,L,t,ev);
const c2=Math.floor(s.x+L.W/2),r2=Math.floor(s.z+L.H/2),key=c2+','+r2,t3=L.at(c2,r2);
if(s.lock&&s.lock!==key)s.lock=null;
if(PAIR[t3]&&s.lock!==key&&Math.hypot(s.x-cx(L,c2),s.z-cz(L,r2))<.3){const q=L.find(PAIR[t3]);
 if(q){s.x=cx(L,q.c);s.z=cz(L,q.r);s.lock=q.c+','+q.r;ev.push(['portal',key,s.lock])}}
const b=BOOST[t3];if(b&&s.lock!==key){s.lock=key;const sp2=Math.hypot(s.vx,s.vz),ns=Math.min(15,Math.max(sp2,3)+6);s.vx=b[0]*ns;s.vz=b[1]*ns;s.x=b[0]?s.x:cx(L,c2);s.z=b[1]?s.z:cz(L,r2);ev.push(['boost',key])}
const t4=tileAt(L,s.x,s.z);
if(t4==='.'){s.mode='fall';s.vy=0;s.timer=0;ev.push(['fall']);return}
if(t4==='~'){s.mode='splash';s.timer=0;ev.push(['splash']);return}
sp=Math.hypot(s.vx,s.vz);s.still=sp<.2?s.still+dt:0;
if(s.still>.3){s.vx=s.vz=0;s.mode='still'}}
