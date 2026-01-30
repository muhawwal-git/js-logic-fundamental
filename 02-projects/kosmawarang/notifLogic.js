const getPaymentBill = (name) => {
    return new Promise((resolve, reject) => {
        const paymentBill = true;

        setTimeout(() => {
            if (paymentBill) {
                resolve({
                    name: name,
                    bill: 750000
                 });
            } else {
                reject("Failed to collect the bill"); // Kirim error
            }
        }, 2000); // Tunggu 2 detik
    });
};

const eksekusiTugas = async () => {
    try {
        console.log("Sedang memproses...");
        
        // Menunggu hasil dari Promise
        const hasil = await getPaymentBill("awal");
        
        console.log(`halo ${hasil.name}, your boarding bill: Rp${hasil.bill} `);

    } catch (error) {
        // Menangani jika terjadi error/RTO
        console.error("Terjadi masalah:", error);
    } finally {
        // Selalu dijalankan, baik sukses maupun gagal
        console.log("Proses selesai.");
    }
};

eksekusiTugas();