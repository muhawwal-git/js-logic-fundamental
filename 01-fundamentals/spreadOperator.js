// // // const serverLama = { id: "SVR-01", ram: "8GB", os: "Ubuntu" };

// // // const serverBaru = {
// // //     ...serverLama,
// // //     ram: "16GB",
// // //     os: "windows"
    
// // // };
// // // console.log(serverBaru)
// // // console.log(serverLama)

// // const spekLama = ["RAM 8GB", "SSD 256GB"];
// // const spekBaru = [...spekLama]; // Membuat salinan independen

// // spekBaru[0] = "RAM 16GB";
// // spekBaru[1] = "SSD 512";

// // console.log(spekLama[0]); // Tetap "RAM 8GB" (Aman!)
// // console.log(spekBaru[0], spekLama [1])

// // const alamat = ["nametek", "dervas", "pilar", "nametek"]
// // const alladd = [...new Set(alamat)];
// // console.log(alladd)

// const perangkatLantai1 = ["Router-Core", "Switch-Distribution"];
// const perangkatLantai2 = ["Access-Point-A", "Access-Point-B"];

// const inventaris = ["Server - Log", ...perangkatLantai1, ...perangkatLantai2]
// console.log(inventaris);

// const configAwal = {
//   ip: "192.168.1.1",
//   subnet: "255.255.255.0",
//   firewall: "Non-Aktif",
//   lastUpdate: "2023-12-01"
// };

// const configTerbaru = {
//     ...configAwal,
//     firewall: "Aktif",
//     lastUpdate: "2026-01-17"
// };

// console.log(configTerbaru);
// console.log(configAwal)

const profile = {
  nickname: "Awal",
  major: "TKJ",
  semester: 2
};

const {nickname, major} = profile;
const {major: jurusan} = profile;

console.log(`saya ${nickname}, dari jurusan ${jurusan}`)