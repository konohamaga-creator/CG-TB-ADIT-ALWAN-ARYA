// Foto kelompok asli dipasang sebagai bingkai pada dinding belakang.
const loader = new THREE.TextureLoader();
const matBanner = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.72,
  side: THREE.DoubleSide,
  emissive: 0xffffff,
  emissiveIntensity: 0,
});
const teksturFoto = loader.load(
  "assets/foto-kelompok.jpg",
  undefined,
  undefined,
  () => {
    console.warn(
      "Foto kelompok belum tersedia. Silakan ganti assets/foto-kelompok.jpg dengan foto asli kelompok.",
    );
    const cadangan = buatTeksturCadangan();
    matBanner.map = cadangan;
    matBanner.emissiveMap = cadangan;
    matBanner.needsUpdate = true;
  },
);
teksturFoto.encoding = THREE.sRGBEncoding;
matBanner.map = teksturFoto;
matBanner.emissiveMap = teksturFoto;
// Bingkai menempel pada dinding belakang (z negatif), menghadap ke dalam toko.
scene.add(kotak(3.35, 1.9, 0.1, mat(0x68472e), 0, 3.0, -6.72));
const banner = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 1.68), matBanner);
banner.position.set(0, 3.0, -6.655);
banner.receiveShadow = true;
scene.add(banner);
