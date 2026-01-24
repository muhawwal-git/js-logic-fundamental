// 1. Tangkap "Si Penginput" dan "Si Penampil"
const inputNama = document.querySelector("#input-nama");
const displayNama = document.querySelector("#display-nama");

// 2. Pasang 'Sensor' pada kolom input
// Kita gunakan event 'input' agar perubahannya terasa real-time (langsung)
inputNama?.addEventListener("input", () => {
    
    // 3. Ambil "ISI" dari kotak tersebut menggunakan .value
    const hasilKetik = inputNama.value;
    
    // 4. Pindahkan isinya ke elemen h3
    // Kita gunakan || (Ban Serep) semalam agar jika kosong tidak hampa
    displayNama.innerText = hasilKetik || "Nama akan muncul di sini";
    
    console.log("User sedang mengetik:", hasilKetik);
});