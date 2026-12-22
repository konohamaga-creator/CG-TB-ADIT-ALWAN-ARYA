// Warung Madura 3D — bagian: scene.js
/* ==================================================================
   1. SETUP DASAR (Scene, Kamera, Renderer)
   ================================================================== */
const WARNA_SIANG = 0x87ceeb;   // biru langit
const WARNA_MALAM = 0x0a0a1a;   // biru gelap malam

// Scene dengan latar biru langit + kabut
const scene = new THREE.Scene();
scene.background = new THREE.Color(WARNA_SIANG);
scene.fog = new THREE.Fog(WARNA_SIANG, 20, 60);

// Kamera perspektif: fov 60, near 0.1, far 100
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(9, 9, 15);

// Renderer dengan antialias dan bayangan lembut
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
document.body.appendChild(renderer.domElement);

// Saat jendela diubah ukurannya, perbarui aspek kamera & ukuran renderer
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
