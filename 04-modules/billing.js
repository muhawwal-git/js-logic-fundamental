
export const getPaymentBill = (name) => {
    return new Promise((resolve, reject) => {
        const isConnected = true;

        setTimeout(() => {
            if (isConnected) {
                // Mengirimkan objek sebagai hasil sukses
                resolve({ 
                    nama: name, 
                    tagihan: 750000 
                });
            } else {
                reject("Gagal terhubung ke database Samata");
            }
        }, 2000);
    });
};