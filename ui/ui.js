/* ==================================================================
   10. PANEL UI — INTERAKSI CAHAYA
   ================================================================== */

// Slider intensitas cahaya matahari (dan neon saat malam)
intensitas.addEventListener("input", () => {
  const v = parseFloat(intensitas.value);
  sun.intensity = v;
  if (malam) {
    neon.intensity = v * 2;
    neon2.intensity = v * 2;
  }
  updateLabels();
});

// Color picker warna cahaya matahari
warnaCahaya.addEventListener("input", () => {
  sun.color.set(warnaCahaya.value);
});

/* ==================================================================
   11. MODE SIANG / MALAM
   ================================================================== */
let malam = false;

function toggleMode() {
  malam = !malam;

  if (malam) {
    scene.background.set(WARNA_MALAM);
    scene.fog.color.set(WARNA_MALAM);
    ambient.intensity = 0.18;
    hemi.intensity = 0.16;
    sun.intensity = 0.08;
    neon.intensity = 1.8;
    neon2.intensity = 1.8;
    matNeon.emissiveIntensity = 1.6; // tabung neon menyala terang
    matPapan.emissiveIntensity = 0.9; // papan nama menyala
    matBanner.emissiveIntensity = 0.35;
    btnMode.textContent = "☀️ Mode Siang";
  } else {
    scene.background.set(WARNA_SIANG);
    scene.fog.color.set(WARNA_SIANG);
    ambient.intensity = 0.34;
    hemi.intensity = 0.3;
    sun.intensity = 1.3;
    neon.intensity = 1.0;
    neon2.intensity = 1.0;
    matNeon.emissiveIntensity = 0.48;
    matPapan.emissiveIntensity = 0;
    matBanner.emissiveIntensity = 0;
    btnMode.textContent = "🌙 Mode Malam";
  }

  // Samakan slider intensitas dengan intensitas matahari saat ini
  intensitas.value = sun.intensity;
  updateLabels();
}

btnMode.addEventListener("click", toggleMode);

/* ==================================================================
   12. TOMBOL SUDUT PANDANG KAMERA
   ================================================================== */
$("btnDepan").addEventListener("click", () => setView("depan"));
$("btnAtas").addEventListener("click", () => setView("atas"));
$("btnReset").addEventListener("click", () => setView("default")); // reset kamera

// Sinkronkan slider dengan objek default (rak) saat halaman dibuka
pilihObjek("rak");

/* ==================================================================
   13. TAMPILKAN / SEMBUNYIKAN PANEL KONTROL
   ================================================================== */
const panel = $("panel");
const btnHidePanel = $("btnHidePanel");
const btnShowPanel = $("btnShowPanel");

btnHidePanel.addEventListener("click", () => {
  panel.classList.add("hidden");
  btnShowPanel.classList.add("visible");
});

btnShowPanel.addEventListener("click", () => {
  panel.classList.remove("hidden");
  btnShowPanel.classList.remove("visible");
});
