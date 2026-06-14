// =====================
// DATA AWAL (TIDAK DIUBAH)
// =====================
const dataKerajaan = {
  makanan: 150,
  emas: 80,
  daftarPenduduk: [
    { nama: "Andi", energi: 12, status: "aktif" },
    { nama: "Budi", energi: 0, status: "aktif" }, // Status awal masih aktif, akan dicek ulang
    { nama: "Siti", energi: 8, status: "aktif" },
    { nama: "Rina", energi: -3, status: "aktif" }, // Status awal masih aktif, akan dicek ulang
    { nama: "Dedi", energi: 15, status: "aktif" }
  ]
};

// =====================
// FUNGSI FASE 2: CEK STATUS (aturan: energi <= 0 → tumbang)
// =====================
function cekStatusSemuaPenduduk(data) {
  data.daftarPenduduk.forEach(penduduk => {
    if (penduduk.energi <= 0) {
      penduduk.status = "tumbang"; // Ubah status sesuai aturan
    }
    // Penduduk aktif tetap aktif, tidak diubah
  });
}

// =====================
// FUNGSI TAMPILKAN HASIL AKHIR (Soal 3)
// =====================
function tampilkanHasilAkhir(data) {
  // Pisahkan penduduk aktif dan tumbang
  const pendudukAktif = data.daftarPenduduk.filter(p => p.status === "aktif");
  const pendudukTumbang = data.daftarPenduduk.filter(p => p.status === "tumbang");

  // Hitung rata-rata energi penduduk aktif
  let rataRataEnergi = 0;
  if (pendudukAktif.length > 0) {
    const totalEnergi = pendudukAktif.reduce((jumlah, p) => jumlah + p.energi, 0);
    rataRataEnergi = totalEnergi / pendudukAktif.length;
  }

  // Tampilkan semua data yang diminta
  console.log("=== HASIL AKHIR SIMULASI ===");
  
  console.log("\n📌 Daftar Penduduk Masih Aktif:");
  if (pendudukAktif.length > 0) {
    pendudukAktif.forEach(p => console.log(`- ${p.nama} | Energi: ${p.energi}`));
  } else {
    console.log("Tidak ada penduduk aktif.");
  }

  console.log("\n📌 Daftar Penduduk Tumbang:");
  if (pendudukTumbang.length > 0) {
    pendudukTumbang.forEach(p => console.log(`- ${p.nama}`));
  } else {
    console.log("Tidak ada penduduk tumbang.");
  }

  console.log(`\n📦 Total Makanan Kerajaan: ${data.makanan}`);
  console.log(`💰 Total Emas Kerajaan: ${data.emas}`);
  console.log(`⚡ Rata-rata Energi Penduduk Aktif: ${rataRataEnergi.toFixed(2)}`);

  return { pendudukAktif, rataRataEnergi };
}

// =====================
// FUNGSI ANALISIS: Tentukan yang PALING BERPELUANG bertahan
// =====================
function tentukanPalingBerpeluang(pendudukAktif, rataRata) {
  if (pendudukAktif.length === 0) {
    console.log("\n=== ANALISIS PENENTUAN ===");
    console.log("Tidak ada penduduk yang bertahan.");
    return;
  }

  // Cari penduduk dengan energi tertinggi
  let palingBerpeluang = pendudukAktif.reduce((tertinggi, saatIni) => {
    return saatIni.energi > tertinggi.energi ? saatIni : tertinggi;
  }, pendudukAktif[0]);

  // Tampilkan hasil analisis & alasan
  console.log("\n=== ANALISIS: PENDUDUK PALING BERPELUANG BERTAHAN ===");
  console.log(`👉 Nama: ${palingBerpeluang.nama}`);
  console.log("\n📝 Alasan Berdasarkan Data:");
  console.log(`1. Memiliki energi tertinggi (${palingBerpeluang.energi}) di antara semua penduduk aktif.`);
  console.log(`2. Jauh di atas rata-rata energi kelompok aktif (${rataRata.toFixed(2)}).`);
  console.log(`3. Cadangan energi paling besar, sehingga paling lambat mencapai batas tumbang (energi ≤ 0) jika terjadi pengurangan energi di fase selanjutnya.`);
  console.log(`4. Penduduk lain memiliki energi lebih rendah: Andi (12), Siti (8) → risiko tumbang lebih cepat.`);
  console.log(`5. Budi dan Rina sudah tumbang sejak awal karena energi ≤ 0.`);
}

// =====================
// EKSEKUSI SELURUH ALUR PROGRAM
// =====================
console.log("=== DATA AWAL (TIDAK DIUBAH) ===");
console.log(JSON.stringify(dataKerajaan, null, 2)); // Tampilkan data asli

// Langkah 1: Jalankan pengecekan status
cekStatusSemuaPenduduk(dataKerajaan);

// Langkah 2: Tampilkan hasil akhir simulasi
const dataHasil = tampilkanHasilAkhir(dataKerajaan);

// Langkah 3: Tentukan dan jelaskan siapa yang paling berpeluang
tentukanPalingBerpeluang(dataHasil.pendudukAktif, dataHasil.rataRataEnergi);

// hasil // 

//=== DATA AWAL (TIDAK DIUBAH) ===
//{
  //"makanan": 150,
  //"emas": 80,
  //"daftarPenduduk": [
    //{
     // "nama": "Andi",
     // "energi": 12,
     // "status": "aktif"
    //},
    //{
    //  "nama": "Budi",
    //  "energi": 0,
    //  "status": "aktif"
    //},
    //{
    //  "nama": "Siti",
    //  "energi": 8,
    //  "status": "aktif"
    //},
    //{
    //  "nama": "Rina",
    //  "energi": -3,
    //  "status": "aktif"
    //},
    //{
    //  "nama": "Dedi",
    //  "energi": 15,
    //  "status": "aktif"
    //}
 // ]
//}
//=== HASIL AKHIR SIMULASI ===

// Daftar Penduduk Masih Aktif:
//- Andi | Energi: 12
//- Siti | Energi: 8
//- Dedi | Energi: 15

// Daftar Penduduk Tumbang:
//- Budi
//- Rina

//Total Makanan Kerajaan: 150
// Total Emas Kerajaan: 80
// Rata-rata Energi Penduduk Aktif: 11.67

//=== ANALISIS: PENDUDUK PALING BERPELUANG BERTAHAN ===
// Nama: Dedi

// Alasan Berdasarkan Data:
//1. Memiliki energi tertinggi (15) di antara semua penduduk aktif.
//2. Jauh di atas rata-rata energi kelompok aktif (11.67).
//3. Cadangan energi paling besar, sehingga paling lambat mencapai batas tumbang (energi ≤ 0) jika terjadi pengurangan energi di fase selanjutnya.
//4. Penduduk lain memiliki energi lebih rendah: Andi (12), Siti (8) → risiko tumbang lebih cepat.
// k\1]
// ['l;kjmhnvbc5. Budi dan Rina sudah tumbang sejak awal karena energi ≤ 0.