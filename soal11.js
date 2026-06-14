// soal 5 //

// Data array penduduk
const pendudukArray = [
  { nama: "Ali", energi: 80, makanan: 2, emas: 50, aktif: true },
  { nama: "Budi", energi: 70, makanan: 0, emas: 30, aktif: false },
  { nama: "Citra", energi: 90, makanan: 1, emas: 70, aktif: true },
  { nama: "Dewi", energi: 60, makanan: 3, emas: 20, aktif: true }
];

// 1. Total energi
const totalEnergi = pendudukArray.reduce((total, penduduk) => total + penduduk.energi, 0);

// 2. Total makanan
const totalMakanan = pendudukArray.reduce((total, penduduk) => total + penduduk.makanan, 0);

// 3. Total emas
const totalEmas = pendudukArray.reduce((total, penduduk) => total + penduduk.emas, 0);

// 4. Jumlah penduduk aktif
const jumlahPendudukAktif = pendudukArray.filter(p => p.aktif).length;

// Menampilkan hasil
console.log("Total Energi:", totalEnergi);
console.log("Total Makanan:", totalMakanan);
console.log("Total Emas:", totalEmas);
console.log("Jumlah Penduduk Aktif:", jumlahPendudukAktif);

// hasil nomer 05 //
//Total Energi: 300
//Total Makanan: 6
//Total Emas: 170
//Jumlah Penduduk Aktif: 3