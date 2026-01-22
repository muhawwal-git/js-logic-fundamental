// const dataKamar = [
//   { no: "01", nama: "Siti", lunas: true, tipe: "Tahunan", harga: 7000000 },
//   { no: "02", nama: "Nur", lunas: false, tipe: "6 Bulan", harga: 3700000 },
//   { no: "03", nama: "Aisyah", lunas: true, tipe: "Tahunan", harga: 7000000 },
//   { no: "04", nama: "Dewi", lunas: false, tipe: "6 Bulan", harga: 3700000 },
//   { no: "05", nama: "Kosong", lunas: false, tipe: "N/A", harga: 0 }
// ];

// const penghuni = dataKamar.map((orang => `kamar ${orang.no} ditempati oleh ${orang.nama}`));
// console.log(penghuni);

// const pembayaran =dataKamar.filter(tagihan => tagihan.lunas === false && tagihan.nama != "Kosong")
// console.log(pembayaran)

// const profit = dataKamar.filter(kamar => kamar.lunas).reduce((total, kamar) => total + kamar.harga, 0);
// console.log(profit)

// // Baris 18 & 19 digabung menjadi satu aliran data yang rapi
// const laporan = dataKamar.map(({ no, nama, lunas }) => {
//   return `${no} - ${nama} ${lunas ? "[LUNAS]" : "[TAGIH]"}`;
// });

// console.log(laporan);

// const laporanVip = dataKamar
//   .filter(k => k.harga > 5000000)
//   .map(k => `Kamar ${k.no} - ${k.nama} adalah Kelas VIP`);

// console.log(laporanVip);

// const laporankamar = dataKamar.filter(p => p.nama != "Kosong")

// 1. Kita buat dulu mesin pemformatnya

// const dataKamar = [
//   { no: "01", nama: "Siti", harga: 12000000, lunas: true, masuk: "Februari" },
//   { no: "02", nama: "Nur", harga: 7000000, lunas: false, masuk: "Februari" },
//   { no: "03", nama: "Aisyah", harga: 7000000, lunas: true, masuk: "Agustus" },
//   { no: "04", nama: "Dewi", harga: 7000000, lunas: false, masuk: "Agustus" },
//   { no: "05", nama: "Kosong", harga: 7000000, lunas: false, masuk: "Februari"},
// ];


// const formatRupiah = new Intl.NumberFormat("id-ID", {
//   style: "currency",
//   currency: "IDR",
//   minimumFractionDigits: 0, // Biar gak ada ,00 di belakang kalau kamu gak mau
// });


// const laporantahigan = dataKamar.filter(k => k.lunas === false && k.nama != "Kosong").map(k => `kamar ${k.no} atas nama ${k.nama} harap membayar sebesar ${formatRupiah.format(k.harga)}`);
// // console.log(laporantahigan);

// const laporanlunas = dataKamar.filter(l => l.lunas && l.nama != "Kosong").map(l => `terimakasih ${l.nama} sudah melunasi dengan biaya sebesar ${formatRupiah.format(l.harga)} aku cinta kamu`);
// // console.log(laporanlunas)

// const boss = dataKamar.filter(p => p.lunas).reduce((wadah, harga) => {
//   return wadah + harga.harga
// }, 0);

// // console.log(`${formatRupiah.format(boss)}`);


// const paymentRoom = dataKamar.map(({no, nama, masuk, harga})=> `kamar ${no} atas nama ${nama} pembayaran tahun berikutnya di bulan ${masuk} sebesar ${formatRupiah.format(harga)}`);
// // console.log(paymentRoom);

// const realNur = dataKamar[1];
// const updateNur = {
//   ...realNur,
//   lunas: "True"
// };

// // console.log(updateNur)
// // console.log(realNur)

// const realDewi = dataKamar[3];
// const updateDewi = {
//   ...realDewi,
//   masuk: "Februari"
// };

// console.log(updateDewi)

// const siti = dataKamar[0];
// const nur = dataKamar[1];

// console.log(siti.lunas && "Terima kasih sudah membayar tepat waktu")
// console.log(nur.lunas && "Terima kasih sudah membayar tepat waktu");


const dataKamar = [
  { no: "01", nama: "Siti", harga: 12000000, lunas: true, masuk: "Februari" },
  { no: "02", nama: "Nur", harga: 7000000, lunas: false, masuk: "Februari" },
  { no: "03", nama: "Aisyah", harga: 7000000, lunas: true, masuk: "Agustus" },
  { no: "04", nama: "Dewi", harga: 7000000, lunas: false, masuk: "Agustus" },
  { no: "05", nama: "Kosong", harga: 7000000, lunas: false, masuk: "Februari"},
];
// Coba lengkapi kodingan ini di pikiranmu, Wal:
// Coba lengkapi kodingan ini di pikiranmu, Wal:
const fasilitas = dataKamar.map(({nama, harga}) => {
  const bonus = harga > 7000000 && " + AC";
  return `${nama} ${bonus || ""}`;

});
console.log(fasilitas)

const tambahan = dataKamar.map(({nama, harga}) => {
  const displayname = nama || "Calon Penghuni";
  const pendingin = (harga > 7000000 && "AC") || "Kipas"
  return `${displayname} dapat ${pendingin}`
  
})
console.log(tambahan)