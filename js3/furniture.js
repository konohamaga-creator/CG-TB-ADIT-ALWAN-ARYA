//furniture.js
//Furnitur dan barang dagangan ditata ulang seperti warung madura .

const matNeon = new THREE.MeshStandardMaterial({color:0xfff5d7,emissive:0xffe5a0,emissiveIntensity:0.65,roughness:0.3});
const metal = mat(0x343a3b,{metalness:0.48,roughness:0.46});
const kayu = mat(0xffffff,{map:buatTeksturKayu('#79502f'),roughness:0.86});
const kayuTerang = mat(0xffffff,{map:buatTeksturKayu('#b17a45'),roughness:0.82});
const kaca = mat(0x9fcbd5,{transparent:true,opacity:0.30,roughness:0.12,metalness:0.08,depthWrite:false});

function buatPaket(warna=0xe74c3c, w=0.22, h=0.3, d=0.09){
  const g=new THREE.Group();
  g.add(kotak(w,h,d,mat(warna,{roughness:0.48} ),0,h/2,0));
  g.add(kotak(w*0.78,0.025,d*1.03,mat(0xf4e7c9,{roughness:0.65}),0,h*0.72,d*0.02));
  return g;
}
function buatKaleng(warna=0xd94a35){
  const g=new THREE.Group();
  g.add(silinder(0.105,0.105,0.27,mat(warna,{roughness:0.35,metalness:0.18}),0,0.135,0,20));
  g.add(silinder(0.108,0.108,0.025,mat(0xd8d5cb,{metalness:0.65,roughness:0.25}),0,0.28,0,20));
  return g;
}
function buatToples(warna=0xd4a85d){
  const g=new THREE.Group();
  g.add(silinder(0.14,0.14,0.3,mat(warna,{roughness:0.35,transparent:true,opacity:0.86}),0,0.15,0,20));
  g.add(silinder(0.15,0.15,0.035,mat(0x6b4930),0,0.32,0,20));
  return g;
}
function isiAmbalan(parent, lebar, z, y, jumlah=9, tipe='paket'){
  const warna=[0xd83c32,0xf0c52b,0x31985b,0x2878bd,0xe77a31,0x8c55a5,0xe9e0ce];
  for(let i=0;i<jumlah;i++){
    let item;
    if(tipe==='kaleng') item=buatKaleng(warna[i%warna.length]);
    else if(tipe==='toples') item=buatToples(warna[i%warna.length]);
    else item=buatPaket(warna[i%warna.length],Math.min(0.25,lebar/jumlah*0.72),0.34,0.12);
    item.position.set(-lebar/2+(i+0.5)*lebar/jumlah,y,z);
    parent.add(item);
  }
}
function buatRakDinding(lebar=5.6, tinggi=2.65, kedalaman=0.55, jumlahKolom=14){
  const g=new THREE.Group();
  g.add(kotak(lebar,tinggi,0.09,kayu,0,tinggi/2,-kedalaman/2+0.045));
  [-lebar/2+0.05,lebar/2-0.05].forEach(x=>g.add(kotak(0.09,tinggi,kedalaman,kayu,x,tinggi/2,0)));
  for(let r=0;r<4;r++){
    const y=0.18+r*0.62;
    g.add(kotak(lebar-0.12,0.07,kedalaman, kayuTerang,0,y,0));
    const n=Math.max(8,Math.floor(jumlahKolom*(r===0?0.8:1)));
    for(let i=0;i<n;i++){
      const warna=[0xd43d32,0xe3b92c,0x348a55,0x3477b8,0x9a5c9d,0xd77b35][(i+r*2)%6];
      const p=buatPaket(warna,Math.min(0.31,(lebar-0.2)/n*0.78),0.35,0.17);
      p.position.set(-(lebar-0.28)/2+(i+0.5)*(lebar-0.28)/n,y+0.04,0.12);
      g.add(p);
    }
  }
  return g;
}
function buatRakSamping(){
  const g=new THREE.Group();
  g.add(kotak(0.72,2.55,5.5,kayu,0,1.275,0));
  for(let r=0;r<4;r++){
    const y=0.18+r*0.62;
    g.add(kotak(0.82,0.07,5.45,kayuTerang,0,y,0));
    for(let i=0;i<9;i++){
      const b=buatBotolMinuman([0xb62e20,0xd6a51e,0x2b8d49,0x7b3b23][(i+r)%4]);
      b.scale.set(0.75,0.82,0.75); b.position.set(0.02,y+0.04,-2.25+i*0.56); g.add(b);
    }
  }
  return g;
}
function buatBotolMinuman(warna=0x2b8d49){
  const g=new THREE.Group();
  g.add(silinder(0.09,0.11,0.42,mat(warna,{roughness:0.22,metalness:0.08}),0,0.21,0,16));
  g.add(silinder(0.045,0.07,0.12,mat(warna),0,0.48,0,16));
  g.add(silinder(0.05,0.05,0.045,mat(0xf2d14b),0,0.56,0,12));
  return g;
}
function buatGondola(){
  const g=new THREE.Group(), W=2.35,D=1.25;
  g.add(kotak(W,1.85,0.12,kayu,0,0.93,0));
  for(let r=0;r<3;r++){
    const y=0.38+r*0.62;
    g.add(kotak(W,0.08,D,kayuTerang,0,y,0));
    for(let side of [-1,1]) for(let i=0;i<7;i++){
      const colors=[0xe0b52d,0xd94336,0x338d52,0x3475bd,0x9d5a9d,0xe27a2d];
      const p=buatPaket(colors[(i+r+(side===1?2:0))%colors.length],0.22,0.35,0.15);
      p.position.set(-0.92+i*0.31,y+0.04,side*0.36); g.add(p);
    }
  }
  // Penutup ujung dan kaki gondola.
  [-1.1,1.1].forEach(x=>g.add(kotak(0.08,1.85,1.2,metal,x,0.93,0)));
  return g;
}
function buatKulkas(){
  const g=new THREE.Group();
  const putih=mat(0xd9dedb,{roughness:0.38,metalness:0.10});
  g.add(kotak(1.15,2.15,0.9,putih,0,1.075,0));
  g.add(kotak(1.02,1.72,0.035,kaca,0,1.05,0.47));
  g.add(kotak(1.15,0.23,0.04,mat(0x2b8fba),0,2.0,0.48));
  for(let y of [0.48,0.95,1.42]){
    g.add(kotak(0.94,0.025,0.72,mat(0xd4d7d5),0,y,0.05));
    for(let i=0;i<4;i++){
      const b=buatBotolMinuman([0x278bc2,0xd63d31,0x35a65b,0xe4bb35][i]);
      b.scale.set(0.7,0.72,0.7); b.position.set(-0.35+i*0.23,y+0.03,0.08); g.add(b);
    }
  }
  g.add(kotak(0.035,0.55,0.045,metal,0.48,1.05,0.51));
  return g;
}
function buatEtalaseKaca(){
  const g=new THREE.Group();
  g.add(kotak(2.0,0.75,0.85,kayu,0,0.38,0));
  g.add(kotak(2.02,0.06,0.9,mat(0xd8c5a3),0,0.78,0));
  g.add(kotak(1.92,0.52,0.025,kaca,0,1.05,0.42));
  g.add(kotak(1.92,0.52,0.025,kaca,0,1.05,-0.42));
  g.add(kotak(0.025,0.52,0.82,kaca,-0.96,1.05,0));
  g.add(kotak(0.025,0.52,0.82,kaca,0.96,1.05,0));
  g.add(kotak(2.05,0.07,0.92,kayuTerang,0,1.34,0));
  for(let i=0;i<8;i++){
    const snack=buatToples([0xc98a3d,0xd7b15c,0x8c5c37,0xb65b35][i%4]);
    snack.scale.set(0.78,0.8,0.78); snack.position.set(-0.78+i*0.22,0.82,0.02); g.add(snack);
  }
  return g;
}
function buatMejaKasir(){
  const g=new THREE.Group();
  g.add(kotak(2.25,0.95,0.9,kayu,0,0.48,0));
  g.add(kotak(2.32,0.09,0.98,kayuTerang,0,0.98,0));
  // monitor, kalkulator dan buku catatan
  g.add(kotak(0.42,0.32,0.08,metal,-0.55,1.18,-0.18));
  g.add(kotak(0.55,0.045,0.34,mat(0x242424),-0.55,1.02,-0.08));
  g.add(kotak(0.25,0.05,0.18,mat(0x333333),0.25,1.05,0.08));
  g.add(kotak(0.36,0.035,0.25,mat(0xf2eee1),0.72,1.04,-0.1));
  return g;
}
function buatMejaPelanggan(){
  const g=new THREE.Group();
  g.add(kotak(1.35,0.09,0.85,kayuTerang,0,0.82,0));
  [[-0.56,-0.32],[0.56,-0.32],[-0.56,0.32],[0.56,0.32]].forEach(([x,z])=>g.add(kotak(0.07,0.8,0.07,kayu,x,0.4,z)));
  for(let i=0;i<3;i++){
    g.add(silinder(0.085,0.09,0.17,mat(0xe9e4d8),-0.35+i*0.35,0.95,0,16));
    g.add(silinder(0.095,0.095,0.025,mat(0x76543b),-0.35+i*0.35,1.05,0,16));
  }
  return g;
}
function buatBangku(){
  const g=new THREE.Group();
  g.add(kotak(2.0,0.13,0.55,kayuTerang,0,0.55,0));
  g.add(kotak(2.0,0.85,0.12,kayu,0,1.0,-0.22));
  [-0.82,0.82].forEach(x=>g.add(kotak(0.1,0.55,0.1,kayu,x,0.27,0)));
  return g;
}
function buatKursi(){
  const g=new THREE.Group(), plastik=mat(0xb6382d,{roughness:0.62});
  g.add(kotak(0.48,0.07,0.48,plastik,0,0.48,0));
  g.add(kotak(0.48,0.48,0.06,plastik,0,0.73,-0.21));
  [[-0.19,-0.19],[0.19,-0.19],[-0.19,0.19],[0.19,0.19]].forEach(([x,z])=>g.add(kotak(0.045,0.46,0.045,metal,x,0.23,z)));
  return g;
}
function buatLampuGantung(){
  const g=new THREE.Group();
  const kabel=mat(0x3e3b35,{metalness:0.45});
  g.add(silinder(0.012,0.012,0.48,kabel,0,0.24,0,8));
  g.add(kotak(1.75,0.09,0.24,metal,0,0.0,0));
  g.add(kotak(1.48,0.035,0.13,matNeon,0,-0.065,0));
  return g;
}
function buatGalon(){
  const g=new THREE.Group();
  g.add(silinder(0.23,0.28,0.85,mat(0x3a91bd,{transparent:true,opacity:0.72,roughness:0.2}),0,0.43,0,24));
  g.add(silinder(0.12,0.12,0.12,mat(0x286c98),0,0.91,0,20));
  return g;
}
function buatTabungGas(){
  const g=new THREE.Group(), hijau=mat(0x4b8c42,{roughness:0.48});
  g.add(silinder(0.22,0.25,0.82,hijau,0,0.48,0,20));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.22,20,12,0,Math.PI*2,0,Math.PI/2),hijau)).position.set(0,0.89,0);
  g.add(kotak(0.16,0.09,0.16,metal,0,0.96,0));
  return g;
}
function buatTelur(){
  const g=new THREE.Group();
  g.add(kotak(0.85,0.12,0.62,kayu,0,0.12,0));
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.09,12,10),mat(0xf1e4c8,{roughness:0.55}));
    e.scale.set(0.82,1.15,0.82); e.position.set(-0.28+j*0.19,0.24,-0.18+i*0.17); e.castShadow=true; g.add(e);
  }
  return g;
}
function buatKeranjang(){
  const g=new THREE.Group(), anyam=mat(0x9b7044,{roughness:0.9});
  g.add(kotak(0.7,0.38,0.55,anyam,0,0.19,0));
  for(let i=0;i<5;i++)g.add(kotak(0.025,0.34,0.56,mat(0xc49a62),-0.28+i*0.14,0.19,0));
  return g;
}
function buatPomMini(){
  const g=new THREE.Group();
  g.add(kotak(0.9,1.65,0.62,mat(0xd9d9d5),0,0.83,0));
  g.add(kotak(0.92,0.25,0.66,mat(0xb82f28),0,1.68,0));
  g.add(kotak(0.58,0.55,0.035,mat(0x242424),0,1.05,0.33));
  g.add(kotak(0.35,0.24,0.04,mat(0x1e4f3a),0,0.55,0.34));
  const hose=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.025,8,24,Math.PI),metal); hose.rotation.z=Math.PI/2; hose.position.set(0.48,0.65,0.15); g.add(hose);
  return g;
}
function buatGantunganSachet(){
  const g=new THREE.Group();
  g.add(kotak(3.0,0.07,0.1,metal,0,2.25,0));
  const colors=[0x5a3928,0xd43b2f,0xe8bd2c,0x328e55,0x3178b7,0x9c4d91,0xe27a2b];
  for(let c=0;c<8;c++){
    g.add(silinder(0.009,0.009,1.55,metal,-1.3+c*0.37,1.42,0,6));
    for(let r=0;r<5;r++)g.add(kotak(0.27,0.23,0.045,mat(colors[(c+r)%colors.length]),-1.3+c*0.37,2.05-r*0.29,0.035));
  }
  return g;
}
function buatRakDepanSnack(){
  const g=new THREE.Group();
  g.add(kotak(1.0,1.9,0.48,kayu,0,0.95,0));
  for(let r=0;r<4;r++){
    const y=0.25+r*0.48; g.add(kotak(1.08,0.06,0.55,kayuTerang,0,y,0));
    for(let i=0;i<4;i++){
      const p=buatPaket([0xe43c32,0xf0c52c,0x2f9955,0x327fc0][i],0.18,0.31,0.1);
      p.position.set(-0.39+i*0.26,y+0.04,0.12); g.add(p);
    }
  }
  return g;
}
function buatPot(){
  const g=new THREE.Group();
  g.add(silinder(0.25,0.19,0.42,mat(0x9a4d2f),0,0.21,0,20));
  const daun=mat(0x327a3b,{roughness:0.85});
  for(let i=0;i<7;i++){
    const leaf=new THREE.Mesh(new THREE.SphereGeometry(0.2,8,6),daun);
    leaf.scale.set(0.65,1.7,0.55); leaf.position.set(Math.sin(i)*0.18,0.62+(i%3)*0.12,Math.cos(i)*0.16); leaf.castShadow=true; g.add(leaf);
  }
  return g;
}

// Semua group ditata dalam ruang 14 x 14. Depan toko mengarah ke +Z.
const objects={
  rak:buatRakDinding(5.7,2.65,0.58,14),
  rakSampingKiri:buatRakSamping(),
  rakSampingKanan:buatRakSamping(),
  gondola:buatGondola(),
  kulkas:buatKulkas(),
  kulkasDepan:buatKulkas(),
  etalase:buatEtalaseKaca(),
  meja:buatMejaKasir(),
  mejaMakan:buatMejaPelanggan(),
  bangku:buatBangku(),
  kursi1:buatKursi(),
  kursi2:buatKursi(),
  lampu:buatLampuGantung(),
  lampu2:buatLampuGantung(),
  gantunganJajanan:buatGantunganSachet(),
  rakJajananKiri:buatRakDepanSnack(),
  rakJajananKanan:buatRakDepanSnack(),
  galon1:buatGalon(),
  galon2:buatGalon(),
  tabungGas1:buatTabungGas(),
  tabungGas2:buatTabungGas(),
  pomMini:buatPomMini(),
  telur:buatTelur(),
  keranjang:buatKeranjang(),
  pot:buatPot(),
};

// Rak dinding belakang.
objects.rak.position.set(0,0,-6.18);
// Rak samping berada dekat dinding kiri dan kanan.
objects.rakSampingKiri.position.set(-6.12,0,-2.25);
objects.rakSampingKanan.position.set(6.12,0,-2.25);
// Gondola di tengah.
objects.gondola.position.set(-0.75,0,-1.25);
// Kulkas dan area kasir di bagian depan-kiri.
objects.kulkas.position.set(-5.25,0,2.35); objects.kulkas.rotation.y=Math.PI/2;
objects.meja.position.set(-3.25,0,3.65);
objects.etalase.position.set(-4.75,0,2.55);
objects.telur.position.set(-5.65,0,3.75);
// Area pelanggan di sisi kanan.
objects.mejaMakan.position.set(3.45,0,1.25);
objects.bangku.position.set(5.45,0,0.95); objects.bangku.rotation.y=-Math.PI/2;
objects.kursi1.position.set(2.45,0,1.15); objects.kursi1.rotation.y=Math.PI/2;
objects.kursi2.position.set(3.65,0,2.45); objects.kursi2.rotation.y=Math.PI;
// Fixture atas digantung dari balok atas; tinggi disetel agar tidak menembus dinding.
objects.lampu.position.set(-3.0,3.65,-3.8);
objects.lampu2.position.set(3.0,3.65,-3.8);
// Display sachet dipasang pada dinding belakang,.
objects.gantunganJajanan.position.set(6.65,0,-2.0); objects.gantunganJajanan.rotation.y=-Math.PI/2;
// Rak display di sisi dekat pintu masuk.
objects.rakJajananKiri.position.set(-5.05,0,4.75);
objects.rakJajananKanan.position.set(5.05,0,4.75);
// Perlengkapan depan/teras.
objects.kulkasDepan.position.set(-5.35,0,7.95);
objects.galon1.position.set(-4.15,0,8.0); objects.galon2.position.set(-3.45,0,8.0);
objects.tabungGas1.position.set(3.8,0,8.0); objects.tabungGas2.position.set(4.45,0,8.0);
objects.pomMini.position.set(5.8,0,7.85);
objects.keranjang.position.set(2.85,0,8.05);
objects.pot.position.set(1.2,0,8.0);


Object.entries(objects).forEach(([key,obj])=>{obj.userData.kunci=key;scene.add(obj);});
