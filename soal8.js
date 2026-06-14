// soal 2 //

// Data awal penduduk
let penduduk = [
  { nama: "A", makanan: 3, energi: 50 },
  { nama: "B", makanan: 1, energi: 40 },
  { nama: "C", makanan: 0, energi: 60 }
];

// Function Fase 1 - Konsumsi Makanan
function faseKonsumsi(p) {
  if (p.makanan > 0) {
    p.makanan -= 1;     // makanan berkurang 1
    p.energi += 10;     // energi bertambah 10
  } else {
    p.energi -= 20;     // energi berkurang 20
  }
  return p;
}

// Simulasi 7 hari
for (let hari = 1; hari <= 7; hari++) {
  console.log(`\n=== Hari ${hari} ===`);
  
  // Semua penduduk menjalani fase konsumsi
  penduduk = penduduk.map(faseKonsumsi);

  // Tampilkan kondisi akhir hari
  penduduk.forEach(p => {
    console.log(`Penduduk ${p.nama} -> Makanan: ${p.makanan}, Energi: ${p.energi}`);
  });
}

// hasil //
//=== Hari 1 ===
//Penduduk A -> Makanan: 2, Energi: 60
//Penduduk B -> Makanan: 0, Energi: 50
//Penduduk C -> Makanan: 0, Energi: 40

//=== Hari 2 ===
//Penduduk A -> Makanan: 1, Energi: 70
//Penduduk B -> Makanan: 0, Energi: 30
//Penduduk C -> Makanan: 0, Energi: 20

//=== Hari 3 ===
//Penduduk A -> Makanan: 0, Energi: 80
//Penduduk B -> Makanan: 0, Energi: 10
//Penduduk C -> Makanan: 0, Energi: 0

//=== Hari 4 ===
//Penduduk A -> Makanan: 0, Energi: 60
//Penduduk B -> Makanan: 0, Energi: -10
//Penduduk C -> Makanan: 0, Energi: -20

//=== Hari 5 ===
//Penduduk A -> Makanan: 0, Energi: 40
//Penduduk B -> Makanan: 0, Energi: -30
//Penduduk C -> Makanan: 0, Energi: -40

//=== Hari 6 ===
//Penduduk A -> Makanan: 0, Energi: 20
//Penduduk B -> Makanan: 0, Energi: -50
//Penduduk C -> Makanan: 0, Energi: -60

//=== Hari 7 ===
//Penduduk A -> Makanan: 0, Energi: 0
//Penduduk B -> Makanan: 0, Energi: -70
//Penduduk C -> Makanan: 0, Energi: -80
