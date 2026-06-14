// soal 01 //

// Data awal penduduk kerajaan
const pendudukKerajaan = [
    { nama: "Ari", energi: 90, makanan: 2, emas: 30, status: "aktif" },
    { nama: "Bima", energi: 60, makanan: 1, emas: 10, status: "aktif" },
    { nama: "Citra", energi: 50, makanan: 0, emas: 50, status: "aktif" },
    { nama: "Dewi", energi: 20, makanan: 4, emas: 5, status: "aktif" },
    { nama: "Eko", energi: 75, makanan: 0, emas: 20, status: "aktif" }
];

/**
 * Fungsi untuk mensimulasikan 1 hari krisis pangan di kerajaan
 * @param {Array} daftarPenduduk - Array berisi objek penduduk
 * @returns {Array} Array baru dengan status penduduk yang sudah diperbarui
 */
function simulasiSatuHari(daftarPenduduk) {
    console.log("=== MEMULAI SIMULASI 1 HARI KRISIS PANGAN ===");

    // Menggunakan array method .map() untuk memproses setiap penduduk
    const dataTerbaru = daftarPenduduk.map(penduduk => {
        // Membuat salinan objek agar tidak mengubah data asli secara langsung (immutability)
        let p = { ...penduduk };

        // Aturan 1: Jika sudah mati/tidak aktif, tidak perlu diproses
        if (p.status === "mati") {
            return p;
        }

        // Aturan 2: Jika memiliki makanan, mereka akan makan
        if (p.makanan > 0) {
            p.makanan -= 1; // Makanan berkurang 1
            p.energi += 10; // Energi bertambah 10 karena makan
            console.log(` ${p.nama} makan. Sisa makanan: ${p.makanan}, Energi menjadi: ${p.energi}`);
        } 
        // Aturan 3: Jika tidak memiliki makanan, energi berkurang drastis
        else {
            p.energi -= 30; // Energi berkurang 30 karena kelaparan
            console.log(` ${p.nama} kelaparan (tidak ada makanan)! Energi turun menjadi: ${p.energi}`);
        }

        // Aturan 4: Pengecekan kondisi kritis / kematian akibat energi habis
        if (p.energi <= 0) {
            p.energi = 0;
            p.status = "mati";
            console.log(` KABAR DUKA: ${p.nama} telah meninggal karena kehabisan energi.`);
        }

        return p;
    });

    return dataTerbaru;
}

// --- EKSEKUSI SIMULASI ---

console.log("--- KONDISI KERAJAAN PAGI HARI ---");
console.table(pendudukKerajaan);

// Jalankan fungsi simulasi dan tampung hasilnya di variabel baru
const kondisiHariEsok = simulasiSatuHari(pendudukKerajaan);

console.log("\n--- KONDISI KERAJAAN MALAM HARI (SETELAH 1 HARI) ---");
console.table(kondisiHariEsok);

// hasil 01 //
//--- KONDISI KERAJAAN PAGI HARI ---
//┌─────────┬─────────┬─────────┬─────────┬────────┬──────────┐
//│ (index) │  nama   │ energi  │ makanan │  emas  │  status  │
//├─────────┼─────────┼─────────┼─────────┼────────┼──────────┤
//│    0    │  'Ari'  │   90    │    2    │   30   │ 'aktif'  │
//│    1    │ 'Bima'  │   60    │    1    │   10   │ 'aktif'  │
//│    2    │ 'Citra' │   50    │    0    │   50   │ 'aktif'  │
//│    3    │ 'Dewi'  │   20    │    4    │   5    │ 'aktif'  │
//│    4    │  'Eko'  │   75    │    0    │   20   │ 'aktif'  │
//└─────────┴─────────┴─────────┴─────────┴────────┴──────────┘

//=== MEMULAI SIMULASI 1 HARI KRISIS PANGAN ===
// Ari makan. Sisa makanan: 1, Energi menjadi: 100
// Bima makan. Sisa makanan: 0, Energi menjadi: 70
// Citra kelaparan (tidak ada makanan)! Energi turun menjadi: 20
// Dewi makan. Sisa makanan: 3, Energi menjadi: 30
// Eko kelaparan (tidak ada makanan)! Energi turun menjadi: 45

//--- KONDISI KERAJAAN MALAM HARI (SETELAH 1 HARI) ---
//┌─────────┬─────────┬─────────┬─────────┬────────┬──────────┐
//│ (index) │  nama   │ energi  │ makanan │  emas  │  status  │
//├─────────┼─────────┼─────────┼─────────┼────────┼──────────┤
//│    0    │  'Ari'  │   100   │    1    │   30   │ 'aktif'  │
//│    1    │ 'Bima'  │   70    │    0    │   10   │ 'aktif'  │
//│    2    │ 'Citra' │   20    │    0    │   50   │ 'aktif'  │
//│    3    │ 'Dewi'  │   30    │    3    │   5    │ 'aktif'  │
//│    4    │  'Eko'  │   45    │    0    │   20   │ 'aktif'  │
//└─────────┴─────────┴─────────┴─────────┴────────┴──────────┘