// Menggunakan Array of Objects untuk data penduduk kerajaan
let pendudukKerajaan = [
    { nama: "Ari", energi: 90, makanan: 2, emas: 30, status: "aktif" },
    { nama: "Bima", energi: 60, makanan: 1, emas: 10, status: "aktif" },
    { nama: "Citra", energi: 50, makanan: 0, emas: 50, status: "aktif" },
    { nama: "Dewi", energi: 20, makanan: 4, emas: 5, status: "aktif" },
    { nama: "Eko", energi: 75, makanan: 0, emas: 20, status: "aktif" }
];

// FUNCTION 1: Simulasi Hari Baru (Penduduk makan untuk bertahan hidup)
function hariBaru(daftarPenduduk) {
    console.log("=== SIMULASI HARI BARU (WAKTUNYA MAKAN) ===");
    
    daftarPenduduk.forEach(p => {
        if (p.status === "kelaparan") {
            console.log(` ${p.nama} sudah tidak bisa bertahan dan keluar dari kerajaan.`);
            return;
        }

        if (p.makanan > 0) {
            p.makanan -= 1;
            p.energi += 10; // Makan menambah energi
            console.log(` ${p.nama} makan 1 porsi. Sisa makanan: ${p.makanan}, Energi: ${p.energi}`);
        } else {
            p.energi -= 30; // Tidak makan mengurangi energi drastis
            console.log(` ${p.nama} tidak punya makanan! Energi turun menjadi: ${p.energi}`);
        }

        // Cek jika energi habis
        if (p.energi <= 0) {
            p.status = "kelaparan";
            p.energi = 0;
            console.log(` STATUS: ${p.nama} sekarang KELAPARAN/KRITIS!`);
        }
    });
}

// FUNCTION 2: Simulasi Pasar (Penduduk membeli makanan menggunakan emas jika punya)
function beliMakananDiPasar(daftarPenduduk) {
    console.log("\n=== SIMULASI PASAR KERAJAAN ===");
    const HARGA_MAKANAN = 15; // 1 makanan = 15 emas

    daftarPenduduk.forEach(p => {
        if (p.status === "aktif" && p.makanan === 0) {
            if (p.emas >= HARGA_MAKANAN) {
                p.emas -= HARGA_MAKANAN;
                p.makanan += 1;
                console.log(` ${p.nama} membeli 1 makanan seharga ${HARGA_MAKANAN} emas. (Sisa Emas: ${p.emas})`);
            } else {
                console.log(` ${p.nama} ingin beli makanan tapi emasnya tidak cukup (Emas: ${p.emas})`);
            }
        }
    });
}

// --- EKSEKUSI SIMULASI KERAJAAN ---

// 1. Tampilkan data awal
console.log("DATA AWAL PENDIDUK:");
console.table(pendudukKerajaan);

// 2. Hari pertama dimulai (Krisis pangan terjadi)
hariBaru(pendudukKerajaan);

// 3. Penduduk yang tidak punya makanan mencoba membeli di pasar
beliMakananDiPasar(pendudukKerajaan);

// 4. Hasil akhir kondisi penduduk setelah krisis hari pertama
console.log("\nSTATUS AKHIR PENDIDUK KERAJAAN:");
console.table(pendudukKerajaan);

// hasil///

//┌─────────┬─────────┬────────┬─────────┬──────┬─────────┐
//│ (index) │ nama    │ energi │ makanan │ emas │ status  │
//├─────────┼─────────┼────────┼─────────┼──────┼─────────┤
//│ 0       │ 'Ari'   │ 90     │ 2       │ 30   │ 'aktif' │
//│ 1       │ 'Bima'  │ 60     │ 1       │ 10   │ 'aktif' │
//│ 2       │ 'Citra' │ 50     │ 0       │ 50   │ 'aktif' │
//│ 3       │ 'Dewi'  │ 20     │ 4       │ 5    │ 'aktif' │
//│ 4       │ 'Eko'   │ 75     │ 0       │ 20   │ 'aktif' │
//└─────────┴─────────┴────────┴─────────┴──────┴─────────┘
//=== SIMULASI HARI BARU (WAKTUNYA MAKAN) ===
 //Ari makan 1 porsi. Sisa makanan: 1, Energi: 100
 //Bima makan 1 porsi. Sisa makanan: 0, Energi: 70
 //Citra tidak punya makanan! Energi turun menjadi: 20
 //Dewi makan 1 porsi. Sisa makanan: 3, Energi: 30
 //Eko tidak punya makanan! Energi turun menjadi: 45

//=== SIMULASI PASAR KERAJAAN ===
// Bima ingin beli makanan tapi emasnya tidak cukup (Emas: 10)
 //Citra membeli 1 makanan seharga 15 emas. (Sisa Emas: 35)
 //Eko membeli 1 makanan seharga 15 emas. (Sisa Emas: 5)

//STATUS AKHIR PENDIDUK KERAJAAN:
//┌─────────┬─────────┬────────┬─────────┬──────┬─────────┐
//│ (index) │ nama    │ energi │ makanan │ emas │ status  │
//├─────────┼─────────┼────────┼─────────┼──────┼─────────┤
//│ 0       │ 'Ari'   │ 100    │ 1       │ 30   │ 'aktif' │
//│ 1       │ 'Bima'  │ 70     │ 0       │ 10   │ 'aktif' │
//│ 2       │ 'Citra' │ 20     │ 1       │ 35   │ 'aktif' │
//│ 3       │ 'Dewi'  │ 30     │ 3       │ 5    │ 'aktif' │
//│ 4       │ 'Eko'   │ 45     │ 1       │ 5    │ 'aktif' │
//└─────────┴─────────┴────────┴─────────┴──────┴─────────┘