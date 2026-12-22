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