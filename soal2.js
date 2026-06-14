// Fase 1 – Konsumsi Makanan //

// Simulasi Fase 1 - Konsumsi Makanan
function faseKonsumsi(makanan, energi) {
  if (makanan > 0) {
    makanan -= 1;        // makanan berkurang 1
    energi += 10;        // energi bertambah 10
    console.log(`Makan berhasil! Sisa makanan: ${makanan}, Energi: ${energi}`);
  } else {
    energi -= 20;        // energi berkurang 20
    console.log(`Tidak ada makanan! Energi berkurang. Energi: ${energi}`);
  }
  return { makanan, energi };
}

// Contoh simulasi
let makanan = 2;
let energi = 50;

({ makanan, energi } = faseKonsumsi(makanan, energi)); // Fase 1
({ makanan, energi } = faseKonsumsi(makanan, energi)); // Fase 2
({ makanan, energi } = faseKonsumsi(makanan, energi)); // Fase 3


// hasil //
//Makan berhasil! Sisa makanan: 1, Energi: 60
//Makan berhasil! Sisa makanan: 0, Energi: 70
//Tidak ada makanan! Energi berkurang. Energi: 50