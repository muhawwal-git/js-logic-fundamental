// 1. Kita buat dulu mesin pemformatnya
const formatRupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0, // Biar gak ada ,00 di belakang kalau kamu gak mau
});

const ongkir = 25000;
console.log(`biaya antar kunci kos adalah ${formatRupiah.format(ongkir)}`);
