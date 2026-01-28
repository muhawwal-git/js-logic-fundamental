// Kita bagi fungsinya agar bisa dipakai di tempat lain
export const hitungSewa = (hargaBulan, durasi) => {
    return hargaBulan * durasi;
};

export const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(angka);
};