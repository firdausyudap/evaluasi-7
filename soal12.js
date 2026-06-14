// soal 06 // 

// Fungsi untuk memeriksa apakah sebuah nilai memiliki sifat iterable
function isIterable(value) {
  return value != null && typeof value[Symbol.iterator] === 'function';
}

// Contoh data dari program sebelumnya
const names = ["Andi", "Budi", "Citra", "Dewi", "Asep", "Aulia"]; // array (iterable)
const singleName = names[0]; // string (iterable: karakter)

const dompet = { 
  pemilik: "Rina", 
  saldo: 100000, 
  topUp() {}, 
  bayar() {}, 
  cekSaldo() {} 
}; // plain object (non-iterable)

const pemilik = dompet.pemilik; // string (iterable)
const saldo = dompet.saldo; // number (non-iterable)

function biayaParkir() {} // function (non-iterable)
const contohDurasi = [0.1, 1, 2, 3, 7.5]; // array contoh (iterable)
const angka = 5; // number (non-iterable)

// Fungsi untuk menampilkan hasil pemeriksaan ke console
function logIterable(name, value) {
  console.log(`${name.padEnd(25)}: ${isIterable(value) ? "✅ Iterable" : "❌ Non-iterable"}`);
}

// --- 1. TAMPILKAN HASIL PEMERIKSAAN ---
console.log("=== PEMERIKSAAN ITERABLE / NON-ITERABLE ===");
logIterable("names (array)", names);
logIterable("singleName (string)", singleName);
logIterable("dompet (object)", dompet);
logIterable("dompet.pemilik (string)", pemilik);
logIterable("dompet.saldo (number)", saldo);
logIterable("biayaParkir (function)", biayaParkir);
logIterable("contohDurasi (array)", contohDurasi);
logIterable("angka (number)", angka);

// --- 2. DEMONSTRASI PROSES ITERASI ---
console.log("\n=== DEMONSTRASI ITERASI (JIKA ITERABLE) ===");

if (isIterable(names)) {
  console.log("Iterasi names dengan for...of:");
  for (const n of names) {
    console.log(" -", n);
  }
}

if (isIterable(singleName)) {
  // Menggunakan spread operator [...] untuk memecah string menjadi array karakter
  console.log(`Iterasi singleName (karakter): [${[...singleName].join(", ")}]`);
}

if (!isIterable(dompet)) {
  console.log(" dompet adalah plain object => tidak bisa menggunakan for...of langsung.");
}

// hasil 06 //
//*=== PEMERIKSAAN ITERABLE / NON-ITERABLE ===
//names (array)            :  Iterable
//singleName (string)      :  Iterable
//dompet (object)          :  Non-iterable
//dompet.pemilik (string)  :  Iterable
//dompet.saldo (number)    :  Non-iterable
//biayaParkir (function)   :  Non-iterable
//contohDurasi (array)     :  Iterable
//angka (number)           :  Non-iterable

//=== DEMONSTRASI ITERASI (JIKA ITERABLE) ===
//Iterasi names dengan for...of:
 //- Andi
 //- Budi
 //- Citra
 //- Dewi
 //- Asep
 //- Aulia
//Iterasi singleName (karakter): [A, n, d, i]
// dompet adalah plain object => tidak bisa menggunakan for...of langsung.