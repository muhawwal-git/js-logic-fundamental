const ambilDataDariServer = (id) => {
    return new Promise((resolve, reject) => {
        const statusKoneksi = true; // Simulasi kondisi jaringan TKJ

        setTimeout(() => {
            if (statusKoneksi) {
                resolve({ id: id, status: "Berhasil" }); // Kirim data sukses
            } else {
                reject("Request Time Out (RTO)"); // Kirim error
            }
        }, 2000); // Tunggu 2 detik
    });
};

const eksekusiTugas = async () => {
    try {
        console.log("Sedang memproses...");
        
        // Menunggu hasil dari Promise
        const hasil = await ambilDataDariServer(101);
        
        console.log("Data diterima:", hasil);

    } catch (error) {
        // Menangani jika terjadi error/RTO
        console.error("Terjadi masalah:", error);
    } finally {
        // Selalu dijalankan, baik sukses maupun gagal
        console.log("Proses selesai.");
    }
};

eksekusiTugas();