// // // const dataPendaftaran = ["Awal", "TKJ", "Semester 2", "PNUP", "Makassar"];

// // // const [nama, prodi, ...other] = dataPendaftaran;
// // // console.log(nama);
// // // console.log(prodi);
// // // console.log(other);

// // const routerSettings = {
// //   serialNumber: "PNUP-7721-TKJ",
// //   ipAddress: "192.168.10.1",
// //   firmware: "v2.0.4"
// //   // Note: Kunci 'status' sengaja tidak ada di sini
// // };

// // const {serialNumber: id, ipAddress, status = "Disconnected"} = routerSettings;
// // console.log(`server ${id} memiliki IP ${ipAddress} dengan status ${status}`);

// // const serverLog = ["2026-01-18", "19:20:00", "SUCCESS", "Database Connected", "Admin: Awal"];

// // const [tanggal, waktu, ,...pesandetail] = serverLog;
// // console.log(`log pada ${tanggal} pukul ${waktu} :`)
// // console.log(pesandetail)

// const serverInfo = {
//   id: "SVR-01",
//   isOnline: true,
//   uptime: "99.9%"
// };

// const getStatus = ({isOnline}) => isOnline ? "sistem aktif" : "sistem down"
// console.log(getStatus(serverInfo));

const pasien = {
  nama: "Andi",
  antrian: 5,
  sudahDiperiksa: false
};

const cekStatus = (data) => data.sudahDiperiksa ? "silahkan ambil obat" : "menunggu";
console.log(cekStatus(pasien))