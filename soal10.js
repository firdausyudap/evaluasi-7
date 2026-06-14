// soal 4 //

// Object Kerajaan
const kerajaan = {
    penduduk: [
        { nama: "Andi", energi: 90, makanan: 2, emas: 150, aktif: true },
        { nama: "Budi", energi: 70, makanan: 1, emas: 250, aktif: true },
        { nama: "Citra", energi: 45, makanan: 3, emas: 180, aktif: true },
        { nama: "Dewi", energi: 20, makanan: 0, emas: 100, aktif: true }
    ],

    // Simulasi 1 hari
    simulasiHari() {
        console.log("=== SIMULASI HARI INI ===");

        for (const p of this.penduduk) {
            if (!p.aktif) continue;

            let makananDidapat = 0;

            // Fase mencari makanan
            if (p.energi >= 80) {
                makananDidapat = 3;
            } else if (p.energi >= 50) {
                makananDidapat = 2;
            } else if (p.energi >= 30) {
                makananDidapat = 1;
            }

            p.makanan += makananDidapat;
            p.energi -= 15;

            // Jika energi habis maka tumbang
            if (p.energi <= 0) {
                p.aktif = false;
                p.energi = 0;
            }

            console.log(
                `${p.nama} mendapat ${makananDidapat} makanan, energi sekarang ${p.energi}`
            );
        }
    },

    // Menampilkan seluruh data penduduk
    laporan() {
        console.log("\n=== LAPORAN PENDUDUK ===");

        for (const p of this.penduduk) {
            console.log(
                `Nama: ${p.nama}, Energi: ${p.energi}, Makanan: ${p.makanan}, Emas: ${p.emas}, Aktif: ${p.aktif}`
            );
        }
    },

    // Menghitung penduduk aktif
    pendudukAktif() {
        return this.penduduk.filter(p => p.aktif).length;
    },

    // Menghitung penduduk tumbang
    pendudukTumbang() {
        return this.penduduk.filter(p => !p.aktif).length;
    },

    // Mencari penduduk terkaya
    pendudukTerkaya() {
        return this.penduduk.reduce((terkaya, p) =>
            p.emas > terkaya.emas ? p : terkaya
        );
    },

    // Mencari penduduk paling lapar
    pendudukTerlapar() {
        return this.penduduk.reduce((terlapar, p) =>
            p.makanan < terlapar.makanan ? p : terlapar
        );
    }
};

// Menjalankan simulasi
kerajaan.simulasiHari();

// Menampilkan laporan
kerajaan.laporan();

// Menampilkan statistik
console.log("\n=== STATISTIK ===");
console.log("Penduduk Aktif:", kerajaan.pendudukAktif());
console.log("Penduduk Tumbang:", kerajaan.pendudukTumbang());

console.log(
    "Penduduk Terkaya:",
    kerajaan.pendudukTerkaya().nama,
    "- Emas:",
    kerajaan.pendudukTerkaya().emas
);

console.log(
    "Penduduk Terlapar:",
    kerajaan.pendudukTerlapar().nama,
    "- Makanan:",
    kerajaan.pendudukTerlapar().makanan
);

// hasil nomer 04 //

//=== SIMULASI HARI INI ===
//Andi mendapat 3 makanan, energi sekarang 75
//Budi mendapat 2 makanan, energi sekarang 55
//Citra mendapat 1 makanan, energi sekarang 30
//Dewi mendapat 0 makanan, energi sekarang 5

//=== LAPORAN PENDUDUK ===
//Nama: Andi, Energi: 75, Makanan: 5, Emas: 150, Aktif: true
//Nama: Budi, Energi: 55, Makanan: 3, Emas: 250, Aktif: true
//Nama: Citra, Energi: 30, Makanan: 4, Emas: 180, Aktif: true
//Nama: Dewi, Energi: 5, Makanan: 0, Emas: 100, Aktif: true

//=== STATISTIK ===
//Penduduk Aktif: 4
//Penduduk Tumbang: 0
//Penduduk Terkaya: Budi - Emas: 250
//Penduduk Terlapar: Dewi - Makanan: 0