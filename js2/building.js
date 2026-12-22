//building.js
//dinding bata, keramik, fasad dan kanopi.

function mat(color, opsi = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.78 }, opsi));
}
function kotak(w, h, d, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function silinder(rAtas, rBawah, tinggi, material, x, y, z, segmen = 18) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rAtas, rBawah, tinggi, segmen), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function buatTeksturUbin() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#c9bea9'; g.fillRect(0, 0, 256, 256);
  //keramik beige dengan nat abu-cokelat dan variasi permukaannya halus.
  for(let i=0;i<1800;i++){ const v=Math.floor(190+Math.random()*35); g.fillStyle=`rgba(${v},${v-7},${v-18},0.10)`; g.fillRect(Math.random()*256,Math.random()*256,2,2); }
  g.strokeStyle = '#8f8577'; g.lineWidth = 5; g.strokeRect(2, 2, 252, 252);
  g.strokeStyle = 'rgba(255,246,225,.55)'; g.lineWidth = 2; g.strokeRect(9, 9, 238, 238);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 14); return t;
}
function buatTeksturBata() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = '#d9c6a5'; g.fillRect(0,0,512,256);
  const h = 32, w = 64;
  for (let y=0; y<256; y+=h) {
    g.strokeStyle = '#a99472'; g.lineWidth = 3; g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke();
    const offset = ((y/h)%2) ? -w/2 : 0;
    for (let x=offset; x<512; x+=w) { g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+h); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3,2); return t;
}
function buatTeksturKayu(warnaDasar = '#8b5b35') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = warnaDasar; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 34; i++) {
    const y = i * 8 + Math.random() * 5;
    g.strokeStyle = i % 3 === 0 ? 'rgba(54,31,17,.22)' : 'rgba(238,190,126,.16)';
    g.lineWidth = i % 4 === 0 ? 2 : 1;
    g.beginPath(); g.moveTo(0, y);
    g.bezierCurveTo(70, y - 3, 150, y + 4, 256, y - 1); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); return t;
}
function buatTeksturPapanNama() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160;
  const g = c.getContext('2d'); g.fillStyle='#176b43'; g.fillRect(0,0,1024,160);
  g.strokeStyle='#f4d36a'; g.lineWidth=12; g.strokeRect(7,7,1010,146);
  g.fillStyle='#fff'; g.font='bold 58px Arial'; g.textAlign='center'; g.textBaseline='middle';
  g.fillText('WARUNG MADURA  •  BUKA 24 JAM',512,83,920);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
}
function buatTeksturCadangan() {
  const c=document.createElement('canvas'); c.width=800; c.height=400; const g=c.getContext('2d');
  g.fillStyle='#34495e'; g.fillRect(0,0,800,400); g.fillStyle='#fff'; g.textAlign='center'; g.font='bold 42px Arial'; g.fillText('FOTO KELOMPOK',400,190);
  return new THREE.CanvasTexture(c);
}

// Lantai utama 14 x 14; permukaan lantai berada pada y=0.
const lantai = new THREE.Mesh(new THREE.BoxGeometry(14, 0.22, 14), mat(0xe8ddc9,{map:buatTeksturUbin(),bumpMap:buatTeksturUbin(),bumpScale:0.025,roughness:0.88}));
lantai.position.set(0,-0.11,0); lantai.receiveShadow=true; scene.add(lantai);

// Dinding belakang dan samping, bata krem
const bata = mat(0xf0dfbf,{map:buatTeksturBata(),bumpMap:buatTeksturBata(),bumpScale:0.035,roughness:0.96});
const dindingBelakang = kotak(14,4.25,0.22,bata,0,2.125,-6.9);
const dindingKiri = kotak(0.22,4.25,13.8,bata,-6.9,2.125,0);
const dindingKanan = kotak(0.22,4.25,13.8,bata,6.9,2.125,0);
scene.add(dindingBelakang,dindingKiri,dindingKanan);

// Lis kayu di sudut dan bagian atas dinding.
const kayuLis = mat(0x68452c,{roughness:0.82});
[-6.72,6.72].forEach(x=>scene.add(kotak(0.12,4.25,0.16,kayuLis,x,2.125,-0.02)));
scene.add(kotak(14,0.12,0.18,kayuLis,0,4.22,-6.72));

// Balok atas terbuka (cutaway) sebagai tempat menggantung lampu.
const balok = mat(0x523923,{roughness:0.84});
scene.add(kotak(13.7,0.16,0.22,balok,0,4.18,-6.48));
scene.add(kotak(0.22,0.16,13.2,balok,-6.48,4.18,0));
scene.add(kotak(0.22,0.16,13.2,balok,6.48,4.18,0));
// Balok melintang tepat di atas lampu; kabel lampu menggantung dari struktur ini.
scene.add(kotak(13.1,0.16,0.22,balok,0,4.18,-3.8));
scene.add(kotak(13.1,0.16,0.22,balok,0,4.18,2.0));

//bidang nama warung di atas 
const fasad = mat(0xc8b99f,{roughness:0.9});
scene.add(kotak(14,0.9,0.28,fasad,0,3.65,6.88));
const teksturPapan = buatTeksturPapanNama();
const matPapan = new THREE.MeshStandardMaterial({map:teksturPapan,emissive:0xffffff,emissiveMap:teksturPapan,emissiveIntensity:0,roughness:0.65});
scene.add(kotak(7.7,0.92,0.16,mat(0x245d3d),0,3.72,7.07));
const tulisanPapan = new THREE.Mesh(new THREE.PlaneGeometry(7.45,0.72),matPapan);
tulisanPapan.position.set(0,3.72,7.16); scene.add(tulisanPapan);

// Kanopi merah-putih bergaris dengan bibir kain bergelombang.
const kanopi = new THREE.Group();
kanopi.add(kotak(10.2,0.12,1.65,mat(0x8d2c24),0,0,0));
for(let i=0;i<10;i++){
  const x=-4.59+i*1.02, warna=i%2===0?0xc74435:0xf5eee2;
  kanopi.add(kotak(1.0,0.035,1.58,mat(warna),x,0.08,0));
  const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.51,0.51,0.05,16,1,false,0,Math.PI),mat(warna));
  lip.rotation.z=Math.PI/2; lip.position.set(x, -0.045,0.77); kanopi.add(lip);
}
kanopi.position.set(0,3.08,7.75); kanopi.rotation.x=-0.04; scene.add(kanopi);

// Tiang fasad dan bingkai pintu geser.
const tiangMat=mat(0x57402f,{roughness:0.8});
[-6.35,6.35].forEach(x=>scene.add(kotak(0.18,2.9,0.18,tiangMat,x,1.45,6.92)));
const kusen=mat(0x3d342b,{metalness:0.25,roughness:0.5});
scene.add(kotak(0.09,2.65,0.12,kusen,-5.8,1.32,6.83),kotak(0.09,2.65,0.12,kusen,5.8,1.32,6.83));
scene.add(kotak(11.6,0.08,0.12,kusen,0,0.08,6.83));

// Teras depanny lebih gelap seperti beton luar toko.
const teras = new THREE.Mesh(new THREE.BoxGeometry(14,0.12,2.5),mat(0x898477,{roughness:0.96}));
teras.position.set(0,-0.02,8.15); teras.receiveShadow=true; scene.add(teras);