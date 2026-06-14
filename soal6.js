// Fase 5 – Solidaritas //

// Soal: Sistem Distribusi Bantuan Penduduk

const desa = {
    // Array untuk menyimpan data penduduk
    penduduk: [
        { nama: "Budi", aktif: true, makanan: 5, energi: 80 },
        { nama: "Siti", aktif: true, makanan: 2, energi: 50 },
        { nama: "Andi", aktif: true, makanan: 2, energi: 40 },
        { nama: "Ani", aktif: false, makanan: 1, energi: 30 }, // Tidak aktif (tidak ikut membantu/menerima)
        { nama: "Eko", aktif: true, makanan: 6, energi: 90 }
    ],

    // Method untuk menjalankan program bantuan
    jalankanProgramBantuan: function() {
        console.log("--- MEMULAI PROGRAM BANTUAN ---");

        // 1. Identifikasi pemberi bantuan (Aktif & Makanan > 3)
        // Kita gunakan filter untuk mencari siapa saja yang wajib membantu
        const pemberi = this.penduduk.filter(p => p.aktif && p.makanan > 3);

        if (pemberi.length === 0) {
            console.log("Tidak ada penduduk yang memenuhi kriteria untuk membantu.");
            return;
        }

        pemberi.forEach(donatur => {
            // 2. Cari penerima terbaik (Aktif, Makanan paling sedikit, Energi terendah)
            // Kita filter penduduk yang aktif
            let kandidatPenerima = this.penduduk.filter(p => p.aktif);

            // Kita urutkan (sort) berdasarkan makanan terkecil, 
            // jika makanan sama, urutkan berdasarkan energi terkecil.
            kandidatPenerima.sort((a, b) => {
                if (a.makanan !== b.makanan) {
                    return a.makanan - b.makanan; // Makanan paling sedikit
                }
                return a.energi - b.energi; // Energi paling rendah
            });

            const penerima = kandidatPenerima[0];

            // 3. Eksekusi pemberian bantuan
            if (penerima && donatur.nama !== penerima.nama) {
                donatur.makanan -= 1;
                penerima.makanan += 1;
                console.log(`${donatur.nama} memberikan 1 makanan kepada ${penerima.nama}`);
            }
        });
        
        this.tampilkanStatus();
    },

    // Method untuk menampilkan status terbaru
    tampilkanStatus: function() {
        console.log("\n--- STATUS AKHIR PENDUDUK ---");
        this.penduduk.forEach(p => {
            console.log(`${p.nama} | Status: ${p.aktif ? 'Aktif' : 'Pasif'} | Makanan: ${p.makanan} | Energi: ${p.energi}`);
        });
    }
};

// Eksekusi program
desa.tampilkanStatus();
desa.jalankanProgramBantuan();

// hasil //
//--- STATUS AKHIR PENDUDUK ---
//Budi | Status: Aktif | Makanan: 5 | Energi: 80
//Siti | Status: Aktif | Makanan: 2 | Energi: 50
//Andi | Status: Aktif | Makanan: 2 | Energi: 40
//Ani | Status: Pasif | Makanan: 1 | Energi: 30
//Eko | Status: Aktif | Makanan: 6 | Energi: 90
//--- MEMULAI PROGRAM BANTUAN ---
//Budi memberikan 1 makanan kepada Andi
//Eko memberikan 1 makanan kepada Siti

//--- STATUS AKHIR PENDUDUK ---
//Budi | Status: Aktif | Makanan: 5 | Energi: 80
//Siti | Status: Aktif | Makanan: 2 | Energi: 50
//Andi | Status: Aktif | Makanan: 2 | Energi: 40
//Ani | Status: Pasif | Makanan: 1 | Energi: 30
//Eko | Status: Aktif | Makanan: 6 | Energi: 90
//--- MEMULAI PROGRAM BANTUAN ---
//Budi memberikan 1 makanan kepada Andi
//Eko memberikan 1 makanan kepada Siti