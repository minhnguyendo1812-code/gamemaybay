/* city.js — Đồ họa thành phố nâng cấp (Đổ bóng, vỉa hè, đèn đường, xe hơi chi tiết) */
(function(){
if(!window.CITYQ)return;
const Q=window.CITYQ;
let sd=12345;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const dm=new T.Object3D(),cc=new T.Color();
const flat=c=>new T.MeshStandardMaterial({color:c,roughness:0.7,metalness:0.2});

// --- TEXTURE TÒA NHÀ (KÍNH BAN NGÀY & ĐÈN BAN ĐÊM) ---
function tex(lit){
    const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');
    // Nền
    g.fillStyle=lit?'#050510':'#b0c4de';g.fillRect(0,0,128,256);
    // Vẽ các ô cửa sổ
    for(let y=0;y<32;y++)for(let x=0;x<8;x++){
        const on=lit&&R()<0.6;
        if(lit) g.fillStyle=on?'#ffd700':'#000000';
        else g.fillStyle=R()<0.2?'#88aacc':'#6a8caf';
        g.fillRect(4+x*16, 4+y*8, 12, 6);
    }
    // Các dải phân cách tầng
    g.fillStyle=lit?'#000':'#8da3b8';
    for(let y=0;y<256;y+=32) g.fillRect(0,y,128,2);
    
    const t=new T.CanvasTexture(c);t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;
    return t;
}
const bMat=new T.MeshStandardMaterial({
    map:tex(0), emissiveMap:tex(1), emissive:new T.Color(0,0,0),
    roughness:0.4, metalness:0.6
});

const blds=[],roofs=[],houses=[],trees=[],parks=[],hit=[],ST=[],RP=[],RU=[],RI=[],SP=[],SL=[];
let carBodies=[], carRoofs=[];

function addRoad(x0,z0,x1,z1,hor,y){
    const b=RP.length/3;
    RP.push(x0,y,z0,x1,y,z0,x1,y,z1,x0,y,z1);
    if(hor){const L=(x1-x0)/24;RU.push(0,0,L,1,L,1,0,1);}
    else{const L=(z1-z0)/24;RU.push(0,0,1,0,1,L,0,L);}
    RI.push(b,b+2,b+1,b,b+3,b+2);
}

function city(cx,cz,half,hMax,ax){
    const sp=150,n=Math.floor(half/sp);
    
    // Vẽ đường & Vỉa hè
    for(let i=-n;i<=n;i++){
        const p=i*sp;
        ST.push({a:0,p:cx+p,c:cz,h:half});ST.push({a:1,p:cz+p,c:cx,h:half});
        // Đường chính
        addRoad(cx+p-8,cz-half,cx+p+8,cz+half,0,6.12);
        addRoad(cx-half,cz+p-8,cx+half,cz+p+8,1,6.14);
    }
    
    for(let i=-n;i<n;i++)for(let j=-n;j<n;j++){
        const x=cx+(i+.5)*sp,z=cz+(j+.5)*sp,d=Math.hypot(x-cx,z-cz);
        if(d>half||Math.abs(x-ax)<320||nearRw(x,z,120))continue;
        
        const k=Math.max(0,1-d/half);
        
        // Công viên (nhiều cây xanh)
        if(R()<0.12){
            parks.push([x,z]);
            if(Q>1)for(let q=0;q<15;q++)trees.push([x+(R()-.5)*130, z+(R()-.5)*130, 2+R()*4]);
            continue;
        }
        
        // Nhà ở ngoại vi
        if(hMax<=40){
            for(let q=0;q<(Q>1?4:2);q++){
                const w=15+R()*10,h=8+R()*12;
                const x2=x+(R()-.5)*80,z2=z+(R()-.5)*80;
                houses.push([x2,6.0,z2,w,h,w]);
                hit.push([x2,z2,w,w,h+5]); // Thêm chiều cao cho va chạm
            }
            if(Q>1&&R()<0.8)trees.push([x+(R()-.5)*130,z+(R()-.5)*130,3.5]);
            continue;
        }
        
        // Tòa nhà cao tầng (Giật cấp)
        const w=(k>.55?40:30)+R()*20;
        if(k>.4){
            const h1=30+R()*40, h2=h1+20+R()*k*hMax, h3=h2+10+R()*50;
            // Đế
            blds.push([x,6.0,z,w,12,w*0.9,0]);
            blds.push([x,18.0,z,w*0.8,h1,w*0.8,1]);
            roofs.push([x,18.0+h1,z,w*0.85,2,w*0.85]);
            // Thân
            blds.push([x,20.0+h1,z,w*0.65,h2-h1,w*0.65,1]);
            roofs.push([x,20.0+h2,z,w*0.7,2,w*0.7]);
            // Đỉnh
            if(R()<0.7){
                blds.push([x,22.0+h2,z,w*0.4,h3-h2,w*0.4,1]);
                roofs.push([x,22.0+h3,z,w*0.45,2,w*0.45]);
                // Cột ăng ten
                roofs.push([x,24.0+h3,z,1.5,15,1.5]);
            }
            let maxH = 24.0 + h3 + 15;
            hit.push([x,z,w,w*0.9,maxH]); // Thêm chiều cao
        } else {
            const h=15+R()*30;
            blds.push([x,6.0,z,w,h,w*0.9,0]);
            roofs.push([x,6.0+h,z,w*0.95,1.5,w*0.85]);
            hit.push([x,z,w,w*0.9,6.0+h]); // Thêm chiều cao
        }
    }
}

AP.forEach(a=>{
    city(a.x+1500,a.z-150,1200,200,a.x);
    city(a.x-1600,a.z+250,850,15,a.x);
});

// --- KHỞI TẠO VẬT THỂ ---
function inst(geo,mat,arr,fp,fc){
    if(!arr.length)return null;
    const m=new T.InstancedMesh(geo,mat,arr.length);m.count=arr.length;
    arr.forEach((b,i)=>{fp(b);dm.updateMatrix();m.setMatrixAt(i,dm.matrix);if(fc){fc(b);m.setColorAt(i,cc);}});
    m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;S.add(m);return m;
}

const box=new T.BoxGeometry(1,1,1).translate(0,.5,0);
const ico=new T.IcosahedronGeometry(1,0);

// 1. Vỉa hè (Nền xám dưới chân tòa nhà)
inst(box,flat(0x888888),parks,p=>{dm.position.set(p[0],6.05,p[1]);dm.scale.set(140,0.1,140);dm.rotation.set(0,0,0);});

// 2. Tòa nhà
inst(box,bMat,blds,b=>{dm.position.set(b[0],b[1],b[2]);dm.scale.set(b[3],b[4],b[5]);dm.rotation.set(0,0,0);},
    b=>{ cc.setHSL(.6,0.1,0.9); }
);

// 3. Nóc nhà
inst(box,flat(0x444444),roofs,r=>{dm.position.set(r[0],r[1],r[2]);dm.scale.set(r[3],r[4],r[5]);dm.rotation.set(0,0,0);});

// 4. Nhà ở
inst(box,bMat,houses,h=>{dm.position.set(h[0],h[1],h[2]);dm.scale.set(h[3],h[4],h[5]);dm.rotation.set(0,0,0);},
    h=>{ cc.setHSL(0.08+R()*0.1, 0.4, 0.7); }
);
inst(new T.ConeGeometry(0.707,1,4).rotateY(Math.PI/4).translate(0,.5,0),flat(0xaa3333),houses,h=>{dm.position.set(h[0],h[1]+h[4],h[2]);dm.scale.set(h[3]*1.1,8,h[5]*1.1);dm.rotation.set(0,0,0);});

// 5. Cây xanh (Nhiều hình dáng)
if(Q>1){
    inst(ico,flat(0x2a6a2a),trees,t=>{dm.position.set(t[0],6.35+t[2]*0.8,t[1]);dm.scale.set(t[2],t[2]*1.2,t[2]);dm.rotation.set(0,R()*6.28,0);},
        ()=>cc.setHSL(0.25+R()*0.1,0.6,0.3));
}

// 6. Mặt đường
{const g=new T.BufferGeometry(),nm=[];for(let i=0;i<RP.length/3;i++)nm.push(0,1,0);
g.setAttribute('position',new T.Float32BufferAttribute(RP,3));g.setAttribute('normal',new T.Float32BufferAttribute(nm,3));g.setAttribute('uv',new T.Float32BufferAttribute(RU,2));g.setIndex(RI);
const m=new T.Mesh(g,flat(0x222222));m.receiveShadow=true;m.frustumCulled=false;S.add(m);}

// --- ĐÈN ĐƯỜNG (STREET LIGHTS) ---
const lampGeo=new T.CylinderGeometry(0.5,0.5,15,6).translate(0,7.5,0);
const bulbGeo=new T.SphereGeometry(1.5,8,8);
const lampMat=new T.MeshStandardMaterial({color:0x555555});
const bulbMat=new T.MeshBasicMaterial({color:0xffeeaa});
const lamps=[], bulbs=[];
ST.forEach(s=>{
    for(let t=-s.h;t<s.h;t+=40){
        if(R()<0.3)continue;
        if(s.a==0){lamps.push([s.p+8,6.1,s.c+t]);bulbs.push([s.p+8,13.6,s.c+t]);}
        else{lamps.push([s.c+t,6.1,s.p+8]);bulbs.push([s.c+t,13.6,s.p+8]);}
    }
});
inst(lampGeo,lampMat,lamps,l=>{dm.position.set(l[0],l[1],l[2]);dm.scale.set(1,1,1);dm.rotation.set(0,0,0);});
const bulbMesh=inst(bulbGeo,bulbMat,bulbs,b=>{dm.position.set(b[0],b[1],b[2]);dm.scale.set(1,1,1);dm.rotation.set(0,0,0);});

// --- XE CỘ (ĐẦY ĐỦ CHI TIẾT) ---
const carBodyGeo=new T.BoxGeometry(2,1,4.5).translate(0,0.8,0);
const carRoofGeo=new T.BoxGeometry(1.8,0.8,2.5).translate(0,1.6,-0.2);
const carHeadGeo=new T.BoxGeometry(1.8,0.2,0.2);
const carTailGeo=new T.BoxGeometry(1.8,0.2,0.2);

const carBodyMat=flat(0xffffff);
const carRoofMat=new T.MeshStandardMaterial({color:0x111111,roughness:0.1,metalness:0.9});
const carHeadMat=new T.MeshBasicMaterial({color:0xffffcc});
const carTailMat=new T.MeshBasicMaterial({color:0xff3333});

function mkAg(n,spd,off,y,ped){
    const a=[];
    for(let i=0;i<n;i++){
        const s=Math.floor(R()*ST.length);
        a.push({s,t:R()*2*ST[s].h,d:R()<.5?-1:1,v:spd*(.7+R()*.6),o:ped?off*(R()<.5?1:-1):off, c:new T.Color().setHSL(R(),0.7,0.5)});
    }
    if(ped){
        const im=new T.InstancedMesh(new T.BoxGeometry(.6,1.8,.6).translate(0,.9,0),flat(0xffffff),n);
        a.forEach((q,i)=>im.setColorAt(i,q.c));
        im.castShadow=true;im.frustumCulled=false;S.add(im);return{im,a,y};
    } else {
        const bm=new T.InstancedMesh(carBodyGeo,carBodyMat,n);
        const rm=new T.InstancedMesh(carRoofGeo,carRoofMat,n);
        const hm=new T.InstancedMesh(carHeadGeo,carHeadMat,n);
        const tm=new T.InstancedMesh(carTailGeo,carTailMat,n);
        a.forEach((q,i)=>bm.setColorAt(i,q.c));
        [bm,rm,hm,tm].forEach(m=>{m.castShadow=true;m.frustumCulled=false;S.add(m);});
        return {bm,rm,hm,tm,a,y};
    }
}
const cars=mkAg(Q>1?800:300, 15, 3.5, 6.2, 0);
const peds=mkAg(Q>1?1000:400, 1.8, 9, 6.35, 1);

function stepAg(g,dt,isCar){
    g.a.forEach((q,i)=>{
        const s=ST[q.s],L=2*s.h;
        q.t+=q.d*q.v*dt;
        if(q.t>L)q.t-=L; else if(q.t<0)q.t+=L;
        const o=isCar?q.o*q.d:q.o;
        let px,pz,dx,dz;
        if(s.a==0){px=s.p+o;pz=s.c-s.h+q.t;dx=0;dz=q.d;}
        else{px=s.c-s.h+q.t;pz=s.p+o;dx=q.d;dz=0;}
        const ry=Math.atan2(dx,dz);
        
        dm.position.set(px,g.y,pz); dm.rotation.set(0,ry,0); dm.scale.set(1,1,1); dm.updateMatrix();
        if(isCar){
            g.bm.setMatrixAt(i,dm.matrix);
            g.rm.setMatrixAt(i,dm.matrix);
            // Đèn pha (trước) & Đèn hậu (sau)
            dm.position.set(px+dx*2.1, g.y+0.8, pz+dz*2.1); dm.updateMatrix(); g.hm.setMatrixAt(i,dm.matrix);
            dm.position.set(px-dx*2.1, g.y+0.8, pz-dz*2.1); dm.updateMatrix(); g.tm.setMatrixAt(i,dm.matrix);
        }else{
            g.im.setMatrixAt(i,dm.matrix);
        }
    });
    if(isCar){g.bm.instanceMatrix.needsUpdate=true;g.rm.instanceMatrix.needsUpdate=true;g.hm.instanceMatrix.needsUpdate=true;g.tm.instanceMatrix.needsUpdate=true;}
    else{g.im.instanceMatrix.needsUpdate=true;}
}

// --- VA CHẠM ---
const GR={};
hit.forEach(h=>{
    for(let kx=Math.floor((h[0]-h[2]/2)/100);kx<=Math.floor((h[0]+h[2]/2)/100);kx++)
    for(let kz=Math.floor((h[1]-h[3]/2)/100);kz<=Math.floor((h[1]+h[3]/2)/100);kz++)
        (GR[kx+','+kz]||(GR[kx+','+kz]=[])).push(h);
});
window.cityBlock=(x,z)=>{
    const l=GR[Math.floor(x/100)+','+Math.floor(z/100)];
    if(!l)return false;
    for(const h of l)if(Math.abs(x-h[0])<h[2]/2+1&&Math.abs(z-h[1])<h[3]/2+1)return true;
    return false;
};

// Hàm mới: Trả về độ cao của tòa nhà tại (x, z)
window.cityH=(x,z)=>{
    const l=GR[Math.floor(x/100)+','+Math.floor(z/100)];
    if(!l)return 0;
    let maxY=0;
    for(const h of l){
        if(Math.abs(x-h[0])<h[2]/2 && Math.abs(z-h[1])<h[3]/2){
            maxY = Math.max(maxY, h[4] || 100); // h[4] là chiều cao lưu trong mảng hit
        }
    }
    return maxY;
};

// --- CẬP NHẬT MỖI FRAME ---
window.cityU=dt=>{
    stepAg(cars,dt,true);
    stepAg(peds,dt,false);
    
    // Bật/tắt đèn đường & cửa sổ theo thời gian
    const isNight = W.dk < 0.4;
    
    // Cửa sổ tòa nhà phát sáng
    const nt = Math.max(0, 1-W.dk*2);
    bMat.emissive.setRGB(nt, nt*0.8, nt*0.5);
    
    // Đèn đường phát sáng
    bulbMat.color.setHex(isNight ? 0xffeeaa : 0x555555);
    bulbMesh.material = isNight ? bulbMat : lampMat;
    
    // Đèn xe phát sáng
    carHeadMat.color.setHex(isNight ? 0xffffff : 0xaaaaaa);
    carTailMat.color.setHex(isNight ? 0xff0000 : 0x550000);
};
})();
