// // // // // // // // // // // const daftarObat = [
// // // // // // // // // // //   { nama: "Paracetamol", harga: 10000 },
// // // // // // // // // // //   { nama: "Amoxicillin", harga: 25000 }
// // // // // // // // // // // ];

// // // // // // // // // // // const namaObat = daftarObat.map(obat => obat.harga);
// // // // // // // // // // // console.log(namaObat);
// // // // // // // // // // // const labelharga = daftarObat.map(obat => `${obat.nama} harganya adalah ${obat.harga}`);
// // // // // // // // // // // console.log(labelharga)

// // // // // // // // // // // const hargaAsli = [15000, 20000, 35000, 50000];

// // // // // // // // // // // const hargaAdmin = hargaAsli.map((jadi) => jadi + 2000);
// // // // // // // // // // // console.log(hargaAdmin);

// // // // // // // // // // const pasien = ["Ahmad", "Siti", "Bambang"];
// // // // // // // // // // const sapaan = pasien.map((sapa, index) => `Selamat datang ${sapa}, kamu antrian ke ${index + 1}`);
// // // // // // // // // // console.log(sapaan)

// // // // // // // // // const stokObat = [
// // // // // // // // //   { id: 1, nama: "paracetamol", stok: 10 },
// // // // // // // // //   { id: 2, nama: "amoxicillin", stok: 5 },
// // // // // // // // //   { id: 3, nama: "obat batuk", stok: 20 }
// // // // // // // // // ];

// // // // // // // // // const obat = stokObat.map(namaObat => namaObat.nama.toUpperCase());
// // // // // // // // // console.log(obat);

// // // // // // // // const stokObat = [
// // // // // // // //   { id: 1, nama: "paracetamol", stok: 10 },
// // // // // // // //   { id: 2, nama: "amoxicillin", stok: 5 },
// // // // // // // //   { id: 3, nama: "obat batuk", stok: 20 }
// // // // // // // // ];

// // // // // // // // const obatTersedia = stokObat.filter(item => item.stok > 5).map(item => item.nama.toUpperCase());
// // // // // // // // console.log(obatTersedia);


// // // // // // // const daftarObat = [
// // // // // // //   { id: 1, nama: "paracetamol", stok: 20 },
// // // // // // //   { id: 2, nama: "amoxicillin", stok: 8 },
// // // // // // //   { id: 3, nama: "vitamin c", stok: 5 },
// // // // // // //   { id: 4, nama: "obat batuk", stok: 15 }
// // // // // // // ];

// // // // // // // const stokTersedia = daftarObat.filter(item => item.stok < 10);
// // // // // // // const fix = stokTersedia.map((item,index) => `${index + 1}. peringatan : ${item.nama.toUpperCase()} sisa ${item.stok}` );
// // // // // // // console.log(fix)

// // // // // // const inventory = [
// // // // // //   { nama: "Paracetamol", harga: 10000, stok: 15 },
// // // // // //   { nama: "Amoxicillin", harga: 25000, stok: 8 },
// // // // // //   { nama: "Vitamin C", harga: 5000, stok: 50 },
// // // // // //   { nama: "Obat Batuk", harga: 15000, stok: 12 }
// // // // // // ];

// // // // // // const totalharga = inventory.reduce ((harga, tambah) => {
// // // // // //   return harga + tambah.harga * tambah.stok;
// // // // // // }, 0);

// // // // // // console.log(totalharga);

// // // // // // const pengeluaran = [10000, 5000, 20000]; // Misal: jajan hari ini

// // // // // // const total = pengeluaran.reduce((wadah, item) => {
// // // // // //   return wadah + item;
// // // // // // }, 0);

// // // // // // console.log(total); 

// // // // // const pengeluaran = [5000, 4000, 12000];

// // // // // const fix =pengeluaran.reduce((total, hasil) => {
// // // // // return total + hasil;
// // // // // }, 0);

// // // // // console.log(fix)

// // // // const ukuranFile = [150, 300, 50, 100, 450];

// // // // // TUGAS: Hitung total semua ukuran file di atas
// // // // const totalSize = ukuranFile.reduce((wadah, file) => {
// // // //   return wadah + file;
// // // // }, 0);

// // // // console.log(totalSize); // Hasil yang diharapkan: 1050

// // // // const durasiKlip = [15, 45, 120, 30, 60]; // dalam detik

// // // // // TUGAS: Temukan angka paling besar menggunakan .reduce()
// // // // const klipTerpanjang = durasiKlip.reduce((juara, klip) => {
// // // //     if (klip > juara) {
// // // //         return klip;
// // // //     }
// // // //     else {
// // // //         return juara;
// // // //     }
  
  
// // // // }, 0);

// // // // console.log(klipTerpanjang); // Hasil yang diharapkan: 120

// // // const dataBayar = ["Lunas", "Belum", "Lunas"];

// // // const hasilRekap = dataBayar.reduce((rekap, status) => {
// // //   // Putaran 1: status = "Lunas"
// // //   // rekap["Lunas"] = (undefined || 0) + 1 => { Lunas: 1 }

// // //   // Putaran 2: status = "Belum"
// // //   // rekap["Belum"] = (undefined || 0) + 1 => { Lunas: 1, Belum: 1 }

// // //   // Putaran 3: status = "Lunas"
// // //   // rekap["Lunas"] = (1 || 0) + 1 => { Lunas: 2, Belum: 1 }

// // //   rekap[status] = (rekap[status] || 0) + 1;
// // //   return rekap; // WAJIB: Balikkan buku catatannya untuk putaran berikutnya!
// // // }, {});

// // // console.log(hasilRekap); // { Lunas: 2, Belum: 1 }

// // // const kotakKabel = ['UTP', 'Fiber', 'UTP', 'Fiber', 'UTP', 'Coaxial'];

// // // // TUGAS: Ubah array di atas menjadi objek { UTP: 3, Fiber: 2, Coaxial: 1 }
// // // const laporanStok = kotakKabel.reduce((rekap, jenis) => {
// // //   // 1. Gunakan logika OR (||) untuk mengecek apakah jenis kabel sudah ada di rekap
// // //   // 2. Jika belum ada (undefined), mulai dari 0, lalu tambah 1
// // //   rekap[jenis] = (rekap[jenis] || 0) + 1;

// // //   // 3. Jangan lupa kembalikan (return) rekap-nya
// // //   return rekap;
// // // }, {}); // <--- Ingat, wadah awalnya adalah objek kosong {}

// // // console.log(laporanStok);

// // // const daftarFile = ['mp4', 'mov', 'mp4', 'avi', 'mov', 'mp4', 'mkv'];
// // // const laporanFile = daftarFile.reduce((rekap, format) => {
// // //  rekap[format] = (rekap[format] || 0) + 1;
// // //  return rekap;
// // // }, {});

// // // console.log(laporanFile);

// // const daftarServer = [
// //   { id: 1, nama: "Server-Utama", status: "Aktif", beban: 40, lokasi: "Gedung-A" },
// //   { id: 2, nama: "Server-Backup", status: "Mati", beban: 0, lokasi: "Gedung-B" },
// //   { id: 3, nama: "Server-Database", status: "Aktif", beban: 85, lokasi: "Gedung-A" },
// //   { id: 4, nama: "Server-Web", status: "Aktif", beban: 60, lokasi: "Gedung-C" },
// //   { id: 5, nama: "Server-Proxy", status: "Mati", beban: 0, lokasi: "Gedung-B" }
// // ];

// // const serverAktif = daftarServer.filter(item => item.status === "Aktif");
// // console.log(serverAktif);

// // const laporan = serverAktif.map((server, index) => `${index + 1} ${server.nama} berada di ${server.lokasi}, dengan beban ${server.beban}`);
// // console.log(laporan);

// // const laporan2 = daftarServer.reduce((accumulator, currentValue) => {
// //     const tempat = currentValue.lokasi;
// //     accumulator[tempat] = (accumulator[tempat] || 0) + 1;
// //     return accumulator;
// // }, {});
// // console.log(laporan2)

// const jajan = [
//   { nama: "Kopi", kategori: "Minuman", harga: 20000 },
//   { nama: "Roti", kategori: "Makanan", harga: 15000 },
//   { nama: "Es Teh", kategori: "Minuman", harga: 5000 }
// ];

// // TUGAS: Hitung ada berapa item di tiap kategori
// const rekapJajan = jajan.reduce((wadah, item) => {
//   const kat = item.kategori; // Ambil labelnya (Minuman/Makanan)
//   wadah[kat] = (wadah[kat] || 0) + 1; // Isi ke buku catatan
//   return wadah;
// }, {});

// console.log(rekapJajan); // Hasil: { Minuman: 2, Makanan: 1 }

const userLogs = [
  { id: 101, username: "awal_tkj", status: "Success", ip: "192.168.1.1", role: "Admin" },
  { id: 102, username: "guest_user", status: "Failed", ip: "10.0.0.5", role: "Guest" },
  { id: 103, username: "dosen_pnup", status: "Success", ip: "192.168.1.10", role: "User" },
  { id: 104, username: "hacker_gabut", status: "Failed", ip: "172.16.0.1", role: "Guest" },
  { id: 105, username: "admin_utama", status: "Success", ip: "192.168.1.1", role: "Admin" }
];

const daftarRole = userLogs.reduce((wadah, item) => {
const us = item.role;
wadah[us] = (wadah[us] || 0) + 1;
return wadah;
}, {});

console.log(daftarRole);