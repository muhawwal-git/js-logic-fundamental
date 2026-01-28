// const ambilDataCallback = (nomorKamar, callback) => {
//     console.log("Mencari data kamar...");
//     setTimeout(() => {
//         const data = { id: 1, nama: "Awal", kamar: nomorKamar };
//         callback(data);
//     }, 2000);
// };

// // Eksekusi: Masalahnya kodingan ini bakal "menjorok" ke dalam jika prosesnya banyak
// ambilDataCallback("101", (hasil) => {
//     console.log("Hasil Callback:", hasil);
// });

const searchData = (data, callback) => {
    console.log("searching data...");
    setTimeout(() => {
        const userData = {id: 1, name:"Awal", contact: "0987654", data: data};
        callback(userData);
    }, 1500);
    
};

searchData("benar", (response) => {
    console.log("hasil callback:", response)
})