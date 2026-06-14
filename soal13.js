// Data awal penduduk
let penduduk = [
  { nama: "A", makanan: 2, energi: 50 },
  { nama: "B", makanan: 1, energi: 40 },
  { nama: "C", makanan: 0, energi: 60 }
];

// Fase 1 - Konsumsi
function faseKonsumsi(p) {
  if (p.makanan > 0) {
    p.makanan -= 1;
    p.energi += 10;
  } else {
    p.energi -= 20;
  }
  return p;
}

// Fase 2 - Mencari (setiap penduduk berpeluang dapat makanan baru)
function faseMencari(p) {
  if (p.energi > 0) {
    p.makanan += 1; // hasil mencari
    p.energi -= 5;  // energi berkurang karena usaha
  }
  return p;
}

// Fase 3 - Pasar (jual makanan jika stok > 2)
function fasePasar(p) {
  if (p.makanan > 2) {
    p.makanan -= 1;
    p.energi += 15; // energi bertambah dari hasil jual
  }
  return p;
}

// Fase 4 - Solidaritas (bagi makanan ke yang nol)
function faseSolidaritas(penduduk) {
  let donor = penduduk.find(p => p.makanan > 1);
  let penerima = penduduk.find(p => p.makanan === 0);
  if (donor && penerima) {
    donor.makanan -= 1;
    penerima.makanan += 1;
  }
  return penduduk;
}

// Simulasi 7 hari
for (let hari = 1; hari <= 7; hari++) {
  console.log(`\n=== Hari ${hari} ===`);

  // Jalankan fase berurutan
  penduduk = penduduk.map(faseKonsumsi);
  penduduk = penduduk.map(faseMencari);
  penduduk = penduduk.map(fasePasar);
  penduduk = faseSolidaritas(penduduk);

  // Tampilkan kondisi akhir hari
  penduduk.forEach(p => {
    console.log(`Penduduk ${p.nama} -> Makanan: ${p.makanan}, Energi: ${p.energi}`);
  });
}
 // hasil //
 //=== Hari 1 ===
//Penduduk A -> Makanan: 2, Energi: 55
//Penduduk B -> Makanan: 1, Energi: 45
//Penduduk C -> Makanan: 1, Energi: 35

//=== Hari 2 ===
//Penduduk A -> Makanan: 2, Energi: 60
//Penduduk B -> Makanan: 1, Energi: 50
//Penduduk C -> Makanan: 1, Energi: 40

//=== Hari 3 ===
//Penduduk A -> Makanan: 2, Energi: 65
//Penduduk B -> Makanan: 1, Energi: 55
//Penduduk C -> Makanan: 1, Energi: 45

//=== Hari 4 ===
//Penduduk A -> Makanan: 2, Energi: 70
//Penduduk B -> Makanan: 1, Energi: 60
//Penduduk C -> Makanan: 1, Energi: 50

//=== Hari 5 ===
//Penduduk A -> Makanan: 2, Energi: 75
//Penduduk B -> Makanan: 1, Energi: 65
//Penduduk C -> Makanan: 1, Energi: 55

//=== Hari 6 ===
//Penduduk A -> Makanan: 2, Energi: 80
//Penduduk B -> Makanan: 1, Energi: 70
//Penduduk C -> Makanan: 1, Energi: 60

//=== Hari 7 ===
//Penduduk A -> Makanan: 2, Energi: 85
//Penduduk B -> Makanan: 1, Energi: 75
//Penduduk C -> Makanan: 1, Energi: 65