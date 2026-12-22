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