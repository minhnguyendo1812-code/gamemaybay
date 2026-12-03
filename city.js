/* city.js — đồ họa thành phố cho flight-sim.html
   Đặt cùng thư mục với flight-sim.html. Chất lượng: #q0 (tắt) / #q1 (nhẹ) / #q2 (đẹp) */
(function(){
if(!window.CITYQ)return;
const Q=window.CITYQ;
let sd=12345;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,dm=new T.Object3D(),cc=new T.Color();
const flat=c=>new T.MeshLambertMaterial({color:c});
function tex(lit){const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');g.fillStyle=lit?'#000':'#e8e4dc';g.fillRect(0,0,64,128);
 for(let y=0;y<16;y++)for(let x=0;x<6;x++){const on=lit&&R()<.5;g.fillStyle=lit?(on?'#ffd98a':'#000'):'#4a6683';g.fillRect(4+x*10,3+y*7.8,6,4.6)}
 const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const bMat=new T.MeshLambertMaterial({map:tex(0),emissiveMap:tex(1),emissive:new T.Color(0,0,0)});
const rc=document.createElement('canvas');rc.width=rc.height=64;
{const g=rc.getContext('2d');g.fillStyle='#3b3b40';g.fillRect(0,0,64,64);for(let i=0;i<300;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(Math.random()*64,Math.random()*64,2,2)}
 g.fillStyle='#ddd';g.fillRect(3,0,2,64);g.fillRect(59,0,2,64);g.fillStyle='#e8c030';g.fillRect(31,0,2,32)}
const rt=new T.CanvasTexture(rc);rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.anisotropy=4;
const blds=[],roofs=[],houses=[],slabs=[],parks=[],trees=[],hit=[],ST=[],RP=[],RU=[],RI=[];
function addRoad(x0,z0,x1,z1,hor,y){const b=RP.length/3;RP.push(x0,y,z0,x1,y,z0,x1,y,z1,x0,y,z1);
 if(hor){const L=(x1-x0)/24;RU.push(0,0,0,L,1,L,1,0)}else{const L=(z1-z0)/24;RU.push(0,0,1,0,1,L,0,L)}
 RI.push(b,b+2,b+1,b,b+3,b+2)}
function city(cx,cz,half,hMax,ax){const sp=130,n=Math.floor(half/sp);
 for(let i=-n;i<=n;i++){const p=i*sp;ST.push({a:0,p:cx+p,c:cz,h:half});ST.push({a:1,p:cz+p,c:cx,h:half});
  addRoad(cx+p-6,cz-half,cx+p+6,cz+half,0,6.12);addRoad(cx-half,cz+p-6,cx+half,cz+p+6,1,6.14)}
 for(let i=-n;i<n;i++)for(let j=-n;j<n;j++){const x=cx+(i+.5)*sp,z=cz+(j+.5)*sp,d=Math.hypot(x-cx,z-cz);
  if(d>half||Math.abs(x-ax)<320||nearRw(x,z,110))continue;
  slabs.push([x,z,sp-14]);const k=Math.max(0,1-d/half);
  if(R()<.08){parks.push([x,z]);if(Q>1)for(let q=0;q<10;q++)trees.push([x+(R()-.5)*100,z+(R()-.5)*100,3+R()*2]);continue}
  if(hMax<=40){for(let q=0;q<(Q>1?6:3);q++){const w=9+R()*6,h=4.5+R()*3,x2=x+(R()-.5)*88,z2=z+(R()-.5)*88;houses.push([x2,z2,w,h,w*(.9+R()*.3)]);hit.push([x2,z2,w,w])}
   if(Q>1&&R()<.7)trees.push([x+(R()-.5)*100,z+(R()-.5)*100,3.5]);continue}
  const w=(k>.55?42:30)+R()*(k>.55?40:28),dd=w*(.85+R()*.3);
  if(k>.5){const h=30+k*k*hMax*(.4+R()*.8);blds.push([x,6.35,z,w,12,dd,0]);blds.push([x,18.35,z,w*.72,h,dd*.72,1]);roofs.push([x,18.35+h,z,w*.78,1.6,dd*.78]);
   if(k>.85&&R()<.7)roofs.push([x,19.95+h,z,2,18,2]);hit.push([x,z,w,dd])}
  else{const h=8+R()*22*k*2+6;blds.push([x,6.35,z,w,h,dd,0]);roofs.push([x,6.35+h,z,w*1.02,1,dd*1.02]);hit.push([x,z,w,dd])}
  if(Q>1)for(let q=0;q<4;q++)if(R()<.5)trees.push([x+(q&1?53:-53),z+(q&2?53:-53),3+R()*1.5])}}
AP.forEach(a=>{city(a.x+1400,a.z-100,1100,170,a.x);city(a.x-1500,a.z+200,780,12,a.x)});
function inst(geo,mat,arr,fp,fc){const m=new T.InstancedMesh(geo,mat,Math.max(1,arr.length));m.count=arr.length;
 arr.forEach((b,i)=>{fp(b);dm.updateMatrix();m.setMatrixAt(i,dm.matrix);if(fc){fc(b);m.setColorAt(i,cc)}});m.frustumCulled=false;S.add(m);return m}
const box=new T.BoxGeometry(1,1,1).translate(0,.5,0),roof4=new T.ConeGeometry(.7071,1,4).rotateY(Math.PI/4).translate(0,.5,0),ico=new T.IcosahedronGeometry(1,0);
const at=(x,y,z,sx,sy,sz)=>{dm.position.set(x,y,z);dm.scale.set(sx,sy,sz);dm.rotation.set(0,0,0)};
inst(box,flat(0xffffff),slabs,s=>at(s[0],6,s[1],s[2],.35,s[2]),()=>cc.setHSL(0,0,.62+R()*.1));
inst(box,flat(0x3f8a3a),parks,p=>at(p[0],6.05,p[1],116,.36,116));
inst(box,bMat,blds,b=>at(b[0],b[1],b[2],b[3],b[4],b[5]),b=>b[6]?cc.setHSL(.57+R()*.05,.3,.45+R()*.25):cc.setHSL(.07+R()*.1,.12+R()*.2,.6+R()*.3));
inst(box,flat(0xffffff),roofs,r=>at(r[0],r[1],r[2],r[3],r[4],r[5]),()=>cc.setHSL(0,0,.32+R()*.2));
inst(box,bMat,houses,h=>at(h[0],6.35,h[1],h[2],h[3],h[4]),()=>cc.setHSL(.05+R()*.12,.25,.7+R()*.2));
inst(roof4,flat(0xffffff),houses,h=>at(h[0],6.35+h[3],h[1],h[2]*1.15,2.8,h[4]*1.15),()=>cc.setHSL(R()<.5?.02:.08,.5,.35));
if(Q>1)inst(ico,flat(0xffffff),trees,t=>at(t[0],6.35+t[2]*.9,t[1],t[2],t[2]*1.1,t[2]),()=>cc.setHSL(.27+R()*.08,.5,.28+R()*.12));
{const g=new T.BufferGeometry(),nm=[];for(let i=0;i<RP.length/3;i++)nm.push(0,1,0);
 g.setAttribute('position',new T.Float32BufferAttribute(RP,3));g.setAttribute('normal',new T.Float32BufferAttribute(nm,3));g.setAttribute('uv',new T.Float32BufferAttribute(RU,2));g.setIndex(RI);
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map:rt,side:T.DoubleSide}));m.frustumCulled=false;S.add(m)}
/* va chạm cho người đi bộ / xe */
const GR={};hit.forEach(h=>{for(let kx=Math.floor((h[0]-h[2]/2)/100);kx<=Math.floor((h[0]+h[2]/2)/100);kx++)for(let kz=Math.floor((h[1]-h[3]/2)/100);kz<=Math.floor((h[1]+h[3]/2)/100);kz++)(GR[kx+','+kz]||(GR[kx+','+kz]=[])).push(h)});
window.cityBlock=(x,z)=>{const l=GR[Math.floor(x/100)+','+Math.floor(z/100)];if(!l)return false;for(const h of l)if(Math.abs(x-h[0])<h[2]/2+1&&Math.abs(z-h[1])<h[3]/2+1)return true;return false};
/* người đi bộ, ô tô, thuyền */
function mkAg(n,geo,spd,off,y,ped){const im=new T.InstancedMesh(geo,flat(0xffffff),n),a=[];
 for(let i=0;i<n;i++){const s=Math.floor(R()*ST.length);a.push({s,t:R()*2*ST[s].h,d:R()<.5?-1:1,v:spd*(.7+R()*.6),o:ped?off*(R()<.5?1:-1):off});cc.setHSL(R(),ped?.5:.6,ped?.45:.5);im.setColorAt(i,cc)}
 im.frustumCulled=false;S.add(im);return{im,a,y}}
const cars=mkAg(Q>1?650:250,new T.BoxGeometry(1.9,1.4,4.4).translate(0,.7,0),11,3.3,6.2,0),peds=mkAg(Q>1?850:300,new T.BoxGeometry(.5,1.7,.4).translate(0,.85,0),1.4,8.5,6.35,1);
function stepAg(g,dt,car){g.a.forEach((q,i)=>{const s=ST[q.s],L=2*s.h;q.t+=q.d*q.v*dt;if(q.t>L)q.t-=L;else if(q.t<0)q.t+=L;const o=car?q.o*q.d:q.o;
 if(s.a==0){dm.position.set(s.p+o,g.y,s.c-s.h+q.t);dm.rotation.y=0}else{dm.position.set(s.c-s.h+q.t,g.y,s.p+o);dm.rotation.y=Math.PI/2}
 dm.scale.set(1,1,1);dm.updateMatrix();g.im.setMatrixAt(i,dm.matrix)});g.im.instanceMatrix.needsUpdate=true}
const BG=new T.InstancedMesh(new T.BoxGeometry(2.4,1.2,8).translate(0,.6,0),flat(0xffffff),40),bo=[];BG.frustumCulled=false;S.add(BG);
for(let i=0;i<40;i++){bo.push({k:i%3,t:(R()-.5)*28000,d:R()<.5?-1:1,v:4+R()*4,o:(R()-.5)*80});cc.setHSL(R(),.5,.55);BG.setColorAt(i,cc)}
function stepBoats(dt){bo.forEach((b,i)=>{b.t+=b.d*b.v*dt;if(b.t>14000)b.t=-14000;if(b.t<-14000)b.t=14000;let x,z,dx,dz;
 if(b.k==0){z=b.t;x=rx1(z)+b.o;dx=(rx1(z+10)-rx1(z))/10;dz=1}else if(b.k==1){z=b.t;x=rx2(z)+b.o;dx=(rx2(z+10)-rx2(z))/10;dz=1}else{x=b.t;z=rz3(x)+b.o;dz=(rz3(x+10)-rz3(x))/10;dx=1}
 dm.position.set(x,.2,z);dm.rotation.y=Math.atan2(dx*b.d,dz*b.d);if(H(x,z)>.5)dm.scale.set(0,0,0);else dm.scale.set(1,1,1);dm.updateMatrix();BG.setMatrixAt(i,dm.matrix)});BG.instanceMatrix.needsUpdate=true}
window.cityU=dt=>{stepAg(cars,dt,1);stepAg(peds,dt,0);stepBoats(dt);const nt=1-W.dk;bMat.emissive.setRGB(nt,nt*.85,nt*.55)};
})();
