// Fase 2 – Status //

// Membuat objek Penduduk sebagai contoh data
const penduduk = {
  nama: "Budi",
  energi: 0, // Nilai energi yang akan dicek
  status: "aktif" // Status awal
};

// Fungsi untuk menjalankan Fase 2 - Status
function cekStatusPenduduk(objPenduduk) {
  console.log("=== Fase 2 – Status ===");
  console.log(`Sebelum pengecekan: Nama = ${objPenduduk.nama}, Energi = ${objPenduduk.energi}, Status = ${objPenduduk.status}`);

  // Aturan: Jika energi <= 0, status menjadi "tumbang"
  if (objPenduduk.energi <= 0) {
    objPenduduk.status = "tumbang";
    // Penduduk yang tumbang tidak mengikuti fase berikutnya → ditandai dengan pesan
    console.log(`${objPenduduk.nama} tumbang. Tidak akan mengikuti fase berikutnya.`);
  } else {
    console.log(`${objPenduduk.nama} masih aktif. Bisa mengikuti fase berikutnya.`);
  }

  console.log(`Setelah pengecekan: Status = ${objPenduduk.status}`);
  console.log("------------------------");
}


// --- CONTOH PENGUJIAN ---

// Kasus 1: Energi sama dengan 0 → Tumbang
const penduduk1 = { nama: "Andi", energi: 0, status: "aktif" };
cekStatusPenduduk(penduduk1);

// Kasus 2: Energi kurang dari 0 → Tumbang
const penduduk2 = { nama: "Siti", energi: -5, status: "aktif" };
cekStatusPenduduk(penduduk2);

// Kasus 3: Energi lebih dari 0 → Tetap aktif
const penduduk3 = { nama: "Rina", energi: 10, status: "aktif" };
cekStatusPenduduk(penduduk3);

// hasil //

//=== Fase 2 – Status ===
//Sebelum pengecekan: Nama = Andi, Energi = 0, Status = aktif
//Andi tumbang. Tidak akan mengikuti fase berikutnya.
//Setelah pengecekan: Status = tumbang
//------------------------
//=== Fase 2 – Status ===
//Sebelum pengecekan: Nama = Siti, Energi = -5, Status = aktif
//Siti tumbang. Tidak akan mengikuti fase berikutnya.
//Setelah pengecekan: Status = tumbang
//------------------------
//=== Fase 2 – Status ===
//Sebelum pengecekan: Nama = Rina, Energi = 10, Status = aktif
//Rina masih aktif. Bisa mengikuti fase berikutnya.
//Setelah pengecekan: Status = aktif
//------------------------