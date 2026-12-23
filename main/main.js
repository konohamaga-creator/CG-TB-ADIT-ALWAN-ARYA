//main.js
const arahKamera = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  penanda.update();
  renderer.render(scene, camera);
}
animate();
