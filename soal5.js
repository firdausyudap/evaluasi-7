// Fase 4 – Pasar //
 
// 1. Membuat object penduduk
const penduduk = {
  nama: "Ali",
  emas: 50, // jumlah emas penduduk
  makanan: 0, // jumlah makanan yang dimiliki

  // 2. Method untuk membeli makanan
  beliMakanan: function() {
    const hargaMakanan = 10; // 1 makanan = 10 emas
    if (this.makanan >= 1) {
      console.log(`${this.nama} sudah memiliki 1 makanan hari ini. Tidak bisa membeli lagi hari ini.`);
    } else if (this.emas >= hargaMakanan) {
      this.emas -= hargaMakanan; // kurangi emas
      this.makanan += 1; // tambah makanan
      console.log(`${this.nama} berhasil membeli 1 makanan. Emas tersisa: ${this.emas}`);
    } else {
      console.log(`${this.nama} tidak cukup emas untuk membeli makanan.`);
    }
  },

  // 3. Method untuk menampilkan data penduduk
  tampilkanStatus: function() {
    console.log(`Nama: ${this.nama}, Emas: ${this.emas}, Makanan: ${this.makanan}`);
  }
};

// Contoh penggunaan:
penduduk.tampilkanStatus(); // tampilkan status awal

// Penduduk mencoba membeli makanan
penduduk.beliMakanan(); // berhasil
penduduk.tampilkanStatus();

penduduk.beliMakanan(); // gagal karena sudah punya 1 makanan
penduduk.tampilkanStatus();

// Mengurangi emas agar tidak cukup beli
penduduk.emas = 5;
penduduk.beliMakanan(); // gagal karena emas tidak cukup
penduduk.tampilkanStatus();

// hasil // 
//Nama: Ali, Emas: 50, Makanan: 0
//Ali berhasil membeli 1 makanan. Emas tersisa: 40
//Nama: Ali, Emas: 40, Makanan: 1
//Ali sudah memiliki 1 makanan hari ini. Tidak bisa membeli lagi hari ini.
//Nama: Ali, Emas: 40, Makanan: 1
//Ali sudah memiliki 1 makanan hari ini. Tidak bisa membeli lagi hari ini.
//Nama: Ali, Emas: 5, Makanan: 1