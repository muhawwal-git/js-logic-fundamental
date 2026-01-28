// Struktur: return new Promise((resolve, reject) => { ... })
const getHargaPromise = (idKamar) => {
  return new Promise((resolve, reject) => {
    const sukses = true;
    setTimeout(() => {
      if(sukses) resolve(700000); // Berhasil!
      else reject("Koneksi RTO"); // Gagal!
    }, 2000);
  });
};

// Cara Panggil (.then & .catch):
getHargaPromise()
  .then(hasil => console.log(hasil))
  .catch(err => console.log(err));