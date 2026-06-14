// Data awal penduduk kerajaan
let pendudukKerajaan = [
    { nama: "Ari", energi: 90, makanan: 2, emas: 30, status: "aktif" },
    { nama: "Bima", energi: 60, makanan: 1, emas: 10, status: "aktif" },
    { nama: "Citra", energi: 50, makanan: 0, emas: 50, status: "aktif" },
    { nama: "Dewi", energi: 20, makanan: 4, emas: 5, status: "aktif" },
    { nama: "Eko", energi: 75, makanan: 0, emas: 20, status: "aktif" }
];

// Variabel global simulator
let kasKerajaan = 0;
const daftarCuaca = ["Cerah", "Kemarau Ekstrem", "Badai Petir"];

/**
 * Fungsi Utama: Simulasi 1 Hari dengan Fitur Cuaca dan Pajak/Subsidi
 */
function jalankanSimulasiHariBaru(daftarPenduduk) {
    // 1. Tentukan Cuaca Hari Ini secara Acak
    const cuacaHariIni = daftarCuaca[Math.floor(Math.random() * daftarCuaca.length)];
    console.log(`\n==================================================`);
    console.log(`  BERITA HARI INI: Cuaca Kerajaan adalah [ ${cuacaHariIni.toUpperCase()} ]`);
    console.log(`==================================================`);

    // Proses data penduduk menggunakan .map()
    pendudukKerajaan = daftarPenduduk.map(penduduk => {
        let p = { ...penduduk };

        // Lewati jika penduduk sudah mati
        if (p.status === "mati") return p;

        // --- FASE 1: EFEK CUACA ---
        if (cuacaHariIni === "Kemarau Ekstrem" && p.makanan > 0) {
            p.makanan -= 1;
            console.log(` ${p.nama} kehilangan 1 makanan karena busuk akibat kemarau.`);
        } else if (cuacaHariIni === "Badai Petir") {
            if (Math.random() < 0.20) { // Peluang 20%
                p.energi -= 40;
                console.log(` KELINDAN! ${p.nama} tersambar petir! Energi berkurang 40.`);
            }
        }

        // --- FASE 2: ATURAN MAKAN HARIAN ---
        if (p.makanan > 0) {
            p.makanan -= 1;
            p.energi += 10;
            console.log(` ${p.nama} makan. Sisa makanan: ${p.makanan}, Energi: ${p.energi}`);
        } else {
            p.energi -= 30;
            console.log(` ${p.nama} tidak makan! Energi drop menjadi: ${p.energi}`);
        }

        // --- FASE 3: PEMUNGUTAN PAJAK KERAJAAN ---
        if (p.emas > 20) {
            p.emas -= 10;
            kasKerajaan += 10;
            console.log(` ${p.nama} membayar pajak 10 Emas. Sisa Emas: ${p.emas}`);
        }

        // Cek Batas Minimum Energi agar tidak mati sebelum fase subsidi
        if (p.energi <= 0) p.energi = 0;

        return p;
    });

    // --- FASE 4: SUBSIDI KERAJAAN (BANTUAN SOSIAL) ---
    console.log(`\n Kas Kerajaan Saat Ini: ${kasKerajaan} Emas. Memulai program subsidi...`);
    
    pendudukKerajaan.forEach(p => {
        if (p.status !== "mati" && p.energi <= 30 && kasKerajaan >= 15) {
            kasKerajaan -= 15; // 1 makanan subsidi berbiaya 15 emas dari kas
            p.makanan += 1;
            console.log(` SUBSIDI: ${p.nama} dalam kondisi kritis (Energi: ${p.energi}). Kerajaan memberikan 1 makanan gratis!`);
        }

        // Final cek: Jika energi tetap 0 setelah seluruh fase, dinyatakan mati
        if (p.energi === 0) {
            p.status = "mati";
            console.log(` KABAR DUKA: ${p.nama} meninggal dunia akibat krisis harian.`);
        }
    });
}

// --- EKSEKUSI SIMULASI KASUS ---

console.log("--- STATUS AWAL KERAJAAN ---");
console.table(pendudukKerajaan);

// Jalankan simulasi harian
jalankanSimulasiHariBaru(pendudukKerajaan);

console.log("\n--- STATUS AKHIR KERAJAAN (SETELAH EVENTS & PAJAK) ---");
console.table(pendudukKerajaan);
console.log(`Total Sisa Kas Kerajaan: ${kasKerajaan} Emas`);

// hasil //
//--- STATUS AWAL KERAJAAN ---
//┌─────────┬─────────┬────────┬─────────┬──────┬─────────┐
//│ (index) │ nama    │ energi │ makanan │ emas │ status  │
//├─────────┼─────────┼────────┼─────────┼──────┼─────────┤
//│ 0       │ 'Ari'   │ 90     │ 2       │ 30   │ 'aktif' │
//│ 1       │ 'Bima'  │ 60     │ 1       │ 10   │ 'aktif' │
//│ 2       │ 'Citra' │ 50     │ 0       │ 50   │ 'aktif' │
//│ 3       │ 'Dewi'  │ 20     │ 4       │ 5    │ 'aktif' │
//│ 4       │ 'Eko'   │ 75     │ 0       │ 20   │ 'aktif' │
//└─────────┴─────────┴────────┴─────────┴──────┴─────────┘

//==================================================
  //BERITA HARI INI: Cuaca Kerajaan adalah [ CERAH ]
//==================================================
// Ari makan. Sisa makanan: 1, Energi: 100
// Ari membayar pajak 10 Emas. Sisa Emas: 20
// Bima makan. Sisa makanan: 0, Energi: 70
// Citra tidak makan! Energi drop menjadi: 20
// Citra membayar pajak 10 Emas. Sisa Emas: 40
// Dewi makan. Sisa makanan: 3, Energi: 30
// Eko tidak makan! Energi drop menjadi: 45

// Kas Kerajaan Saat Ini: 20 Emas. Memulai program subsidi...
 //SUBSIDI: Citra dalam kondisi kritis (Energi: 20). Kerajaan memberikan 1 makanan gratis!

//--- STATUS AKHIR KERAJAAN (SETELAH EVENTS & PAJAK) ---
//┌─────────┬─────────┬────────┬─────────┬──────┬─────────┐
//│ (index) │ nama    │ energi │ makanan │ emas │ status  │
//├─────────┼─────────┼────────┼─────────┼──────┼─────────┤
//│ 0       │ 'Ari'   │ 100    │ 1       │ 20   │ 'aktif' │
//│ 1       │ 'Bima'  │ 70     │ 0       │ 10   │ 'aktif' │
//│ 2       │ 'Citra' │ 20     │ 1       │ 40   │ 'aktif' │
//│ 3       │ 'Dewi'  │ 30     │ 3       │ 5    │ 'aktif' │
//│ 4       │ 'Eko'   │ 45     │ 0       │ 20   │ 'aktif' │
//└─────────┴─────────┴────────┴─────────┴──────┴─────────┘
//Total Sisa Kas Kerajaan: 5 Emas