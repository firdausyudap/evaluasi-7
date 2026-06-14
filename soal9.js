// soal 3 //

// Data penduduk dan sumber daya kerajaan (contoh data simulasi)
const dataKerajaan = {
  makanan: 150,
  emas: 80,
  daftarPenduduk: [
    { nama: "Andi", energi: 12, status: "aktif" },
    { nama: "Budi", energi: 0, status: "tumbang" },
    { nama: "Siti", energi: 8, status: "aktif" },
    { nama: "Rina", energi: -3, status: "tumbang" },
    { nama: "Dedi", energi: 15, status: "aktif" }
  ]
};

// Fungsi utama untuk menampilkan hasil akhir simulasi
function tampilkanHasilAkhir(data) {
  console.log("=== HASIL AKHIR SIMULASI KERAJAAN ===");

  // 1. Daftar penduduk yang masih aktif
  const pendudukAktif = data.daftarPenduduk.filter(penduduk => penduduk.status === "aktif");
  console.log("\n Daftar Penduduk Masih Aktif:");
  if (pendudukAktif.length > 0) {
    pendudukAktif.forEach(p => console.log(`- ${p.nama} | Energi: ${p.energi}`));
  } else {
    console.log("Tidak ada penduduk yang aktif.");
  }

  // 2. Daftar penduduk yang tumbang
  const pendudukTumbang = data.daftarPenduduk.filter(penduduk => penduduk.status === "tumbang");
  console.log("\n Daftar Penduduk Tumbang:");
  if (pendudukTumbang.length > 0) {
    pendudukTumbang.forEach(p => console.log(`- ${p.nama}`));
  } else {
    console.log("Tidak ada penduduk yang tumbang.");
  }

  // 3. Total makanan kerajaan
  console.log(`\n Total Makanan Kerajaan: ${data.makanan}`);

  // 4. Total emas kerajaan
  console.log(` Total Emas Kerajaan: ${data.emas}`);

  // 5. Rata-rata energi penduduk aktif
  let rataRataEnergi = 0;
  if (pendudukAktif.length > 0) {
    const totalEnergi = pendudukAktif.reduce((jumlah, p) => jumlah + p.energi, 0);
    rataRataEnergi = totalEnergi / pendudukAktif.length;
  }
  console.log(` Rata-rata Energi Penduduk Aktif: ${rataRataEnergi.toFixed(2)}`);

  console.log("\n=== SELESAI ===");
}

// Panggil fungsi untuk menampilkan hasil
tampilkanHasilAkhir(dataKerajaan);

// hasil 03 //

//=== HASIL AKHIR SIMULASI KERAJAAN ===

 //Daftar Penduduk Masih Aktif:
//- Andi | Energi: 12
//- Siti | Energi: 8
//- Dedi | Energi: 15

// Daftar Penduduk Tumbang:
//- Budi
//- Rina

 //Total Makanan Kerajaan: 150
 //Total Emas Kerajaan: 80
 //Rata-rata Energi Penduduk Aktif: 11.67

//=== SELESAI ===