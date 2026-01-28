// Ambil fungsinya dari file sebelah
import { hitungSewa, formatRupiah } from './finance.js';

const hargaKamar = 7000000 / 12; // Simulasi harga per bulan
const durasiSewa = 6;

const total = hitungSewa(hargaKamar, durasiSewa);
console.log(`Total tagihan Kos Mawarang: ${formatRupiah(total)}`);