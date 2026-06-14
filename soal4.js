// Fase 3 – Mencari Makanan //

// Function mencari makanan
function mencariMakanan(energi) {
    let makanan = 0;

    // Menentukan jumlah makanan berdasarkan energi
    if (energi >= 80) {
        makanan = 3;
    } else if (energi >= 50) {
        makanan = 2;
    } else if (energi >= 30) {
        makanan = 1;
    } else {
        makanan = 0;
    }

    // Energi berkurang setelah mencari makanan
    energi -= 15;

    console.log("Makanan yang didapat:", makanan);
    console.log("Sisa energi:", energi);

    return {
        makanan,
        energi
    };
}

// Contoh penggunaan
mencariMakanan(90);
mencariMakanan(65);
mencariMakanan(40);
mencariMakanan(20);

// hasil //
//Makanan yang didapat: 3
//Sisa energi: 75
//Makanan yang didapat: 2
//Sisa energi: 50
//Makanan yang didapat: 1
//Sisa energi: 25
//Makanan yang didapat: 0
//Sisa energi: 5