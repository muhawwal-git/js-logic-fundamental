// // Struktur: async function() { await ... }
// const tampilkanHarga = async () => {
//   try {
//     // Bayangkan 'await' itu tombol pause khusus baris ini
//     const hasil = await getHargaPromise(202); 
//     console.log(`Harga di dashboard: ${hasil}`);
//   } catch (err) {
//     console.log("Ada masalah jaringan:", err);
//   }
// };

// tampilkanHarga();

const checkRoomAvailable = (roomNumber) => {
    return new Promise((resolve, reject) => {
        console.log(`system is checking room ${roomNumber}...`);

        setTimeout(() => {
            const isAvailable = true;

            if (isAvailable) {
                resolve("room available!");
            }
            else {
                reject("sorry, room not available")
            }
        }, 2000);
        
    });
};

const bookingProcess = async () => {
    try{
        const status = await checkRoomAvailable(10);
        console.log(`dashboard: ${status}`);
    }catch (error) {
        console.log(`error: ${error}`);
        
    }
    
};

bookingProcess()