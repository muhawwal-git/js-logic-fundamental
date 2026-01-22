// // const ping = 25;

// // const cekKoneksi = (ms) => ms < 50 ? "stabil" : "lag";
// // const info = cekKoneksi(90)

// // console.log(info)

// // const hargaTahunan = 7000000;

// // const formatHarga = (nominal) =>  ({
// //     original: nominal,
// //     formatted: `Rp${nominal}`
// // });

// // console.log(formatHarga(400000))

// // // UBAH KODE INI:
// // function hitungLuas(panjang, lebar) {
// //   return panjang * lebar;
// // }

// // // MENJADI SEPERTI INI:
// // const hitungLuasArrow = (panjang, lebar) => panjang*lebar;

// // const p1 = hitungLuas(60,12);
// // console.log(p1)

// const judul = "Belajar React";
// const penulis = "Awal";

// const buatBuku = (title, author) => ({judul: title, penulis:author})

// console.log(buatBuku(judul,penulis))


const suhu = 38;

const cekKesehatan = (derajat) => derajat > 37.5 ? "demam" : "normal"
console.log(cekKesehatan(80));

const username = "user_pro";
const role = "admin";

const setProfil = (name, status) => ({account: name, level: status});
console.log(setProfil(username,role));

const daftarAngka = [10, 20, 30, 40];
const hargaBagi = daftarAngka.map((angka) => angka / 2);
console.log(hargaBagi)