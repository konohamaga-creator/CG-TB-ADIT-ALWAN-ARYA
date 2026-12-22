//pencahayaan
// Ambient dibuat lebih rendah agar warna material tidak tercuci putih.
const ambient = new THREE.AmbientLight(0xffe8cc, 0.38);
scene.add(ambient);
const hemi = new THREE.HemisphereLight(0xd9eaff, 0x786044, 0.32);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd49a, 1.3);
sun.position.set(-9, 13, 9);
sun.target.position.set(0, 0, 0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -11;
sun.shadow.camera.right = 11;
sun.shadow.camera.top = 12;
sun.shadow.camera.bottom = -12;
sun.shadow.camera.near = 0.5;
sun.shadow.camera.far = 38;
sun.shadow.bias = -0.00012;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 5;
sun.shadow.camera.updateProjectionMatrix();
scene.add(sun, sun.target);
// Lampu interior warm white, bukan putih kebiruan.
const neon = new THREE.PointLight(0xffc879, 1.0, 10, 2);
neon.position.set(-3, 3.55, -3.8);
scene.add(neon);
const neon2 = new THREE.PointLight(0xffc879, 1.0, 10, 2);
neon2.position.set(3, 3.55, -3.8);
scene.add(neon2);

*transforms.js :*
Commit "NAMA_Menambahkan transformasi objek"
code :
/* ==================================================================
   PANEL UI — INTERAKSI TRANSFORMASI OBJEK
   ================================================================== */
const $ = (id) => document.getElementById(id);

const selObjek = $('selObjek');
const px = $('px');
const pz = $('pz');
const ry = $('ry');
const sc = $('sc');
const intensitas = $('intensitas');
const warnaCahaya = $('warnaCahaya');
const btnMode = $('btnMode');

// Objek yang sedang aktif dipilih
let selected = objects.rak;

// Kotak kuning penanda objek terpilih
const penanda = new THREE.BoxHelper(selected, 0xffff00);
scene.add(penanda);

// Memperbarui semua label nilai slider
function updateLabels() {
  $('vpx').textContent = parseFloat(px.value).toFixed(1);
  $('vpz').textContent = parseFloat(pz.value).toFixed(1);
  $('vry').textContent = ry.value + '°';
  $('vsc').textContent = parseFloat(sc.value).toFixed(1);
  $('vin').textContent = parseFloat(intensitas.value).toFixed(1);
}

// Menyamakan nilai slider dengan posisi/rotasi/skala objek terpilih
function sinkronSlider() {
  px.value = selected.position.x;
  pz.value = selected.position.z;
  let derajat = THREE.MathUtils.radToDeg(selected.rotation.y) % 360;
  if (derajat < 0) derajat += 360;
  ry.value = Math.round(derajat);
  sc.value = selected.scale.x;
  updateLabels();
}

// Memilih objek berdasarkan nama kunci
function pilihObjek(kunci) {
  selected = objects[kunci];
  selObjek.value = kunci;
  penanda.setFromObject(selected);
  sinkronSlider();
}

// Dropdown pilih objek
selObjek.addEventListener('change', () => pilihObjek(selObjek.value));

// Slider posisi X
px.addEventListener('input', () => {
  selected.position.x = parseFloat(px.value);
  updateLabels();
});

// Slider posisi Z
pz.addEventListener('input', () => {
  selected.position.z = parseFloat(pz.value);
  updateLabels();
});

// Slider rotasi Y (derajat -> radian)
ry.addEventListener('input', () => {
  selected.rotation.y = THREE.MathUtils.degToRad(parseFloat(ry.value));
  updateLabels();
});

// Slider skala (seragam di 3 sumbu)
sc.addEventListener('input', () => {
  const s = parseFloat(sc.value);
  selected.scale.set(s, s, s);
  updateLabels();
});

// Memilih objek dengan klik mouse langsung di adegan (raycasting).
// Klik dibedakan dari drag kamera dengan batas pergeseran 5 piksel.
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let posisiTekan = null;

renderer.domElement.addEventListener('pointerdown', (e) => {
  posisiTekan = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (!posisiTekan) return;
  const geser = Math.hypot(e.clientX - posisiTekan.x, e.clientY - posisiTekan.y);
  posisiTekan = null;
  if (geser > 5) return; // ini drag kamera, bukan klik

  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const hasil = raycaster.intersectObjects(Object.values(objects), true);
  if (hasil.length > 0) {
    // Naik ke induk sampai menemukan group yang punya userData.kunci
    let obj = hasil[0].object;
    while (obj && !obj.userData.kunci) obj = obj.parent;
    if (obj) pilihObjek(obj.userData.kunci);
  }
});

*camera-controls.js :*
Commit "NAMA_Menambahkan kontrol kamera"
code :
/* ==================================================================
   8. KAMERA & ORBITCONTROLS
   ================================================================== */
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI / 2.1; // kamera tidak bisa ke bawah lantai
controls.minDistance = 3;
controls.maxDistance = 38;
controls.target.set(0, 1.5, 0);

// Mengatur sudut pandang tetap
function setView(mode) {
  if (mode === 'depan') {
    camera.position.set(0, 3.4, 17);
    controls.target.set(0, 1.5, 0);
  } else if (mode === 'atas') {
    camera.position.set(0, 21, 0.01);
    controls.target.set(0, 0, 0);
  } else { // 'default'
    camera.position.set(9, 9, 15);
    controls.target.set(0, 1.5, 0);
  }
  controls.update(); // WAJIB setelah posisi kamera diubah
}

setView('default');