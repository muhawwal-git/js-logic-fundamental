
import { getPaymentBill } from './billing.js';

const kirimPesanKePenghuni = async () => {
    try {
        console.log("Menghubungkan ke sistem Kos Mawarang...");
        
        // Await akan menunggu hasil objek dari getPaymentBill
        const data = await getPaymentBill("Awal");
        
        // Menggunakan data objek yang sudah diterima
        console.log(`Halo ${data.nama}, tagihan bulan ini adalah Rp${data.tagihan.toLocaleString('id-ID')}.`);
        
    } catch (err) {
        console.error("Terjadi kesalahan:", err);
    }
};

kirimPesanKePenghuni();