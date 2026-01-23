const dataKamar = [
    { no: "01", nama: "Siti", info: {wa: "08123467", lunas: true}},
    { no: "02", nama: "", info: null, lunas:false}
];

const laporan = dataKamar.map((k) => {
    const kontak = k.info?.wa || "nomor belum ada";
    const pesan = k.lunas &&  "segera bayar";
    return `${k.nama || "kosong"} - ${kontak} ${pesan || ""}`
});

console.log(laporan);

const nama = "Awal";
const lunas = false;

console.log(nama && !lunas && "Tagih sekarang");

let koneksiStabil = true;
let passwordBenar = true;

let aksesRouter = koneksiStabil && passwordBenar && "SELAMAT DATANG DI ROUTER PNUP";

console.log(aksesRouter);

// ?? (nullish coalescing) = memberikan nilai cadangan hanya jika datanya benar benar null atau undefined
// || (Logical OR) = memberikan nilai cadangan untuk semua nilai yang dianggap false/falsy
// && (Logical AND) = menjalankan perintah berikutnya apabiila syaratnya terpenuhi
// ?. (optional chaining) = mencegah aplikasi crash, memberikan nilai yang kosong menjadi undefined

