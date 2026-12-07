// =============================================
// Sistem Perhitungan Belanja — Pertemuan 8
// Hasilnya bisa dilihat di Console (F12 -> Console)
// =============================================

// 1. ARRAY OF OBJECTS: banyak data produk dalam satu variabel
const daftarProduk = [
    { nama: "Kopi Susu", harga: 15000, jumlah: 2 },
    { nama: "Roti Bakar", harga: 12000, jumlah: 1 },
    { nama: "Teh Manis", harga: 8000, jumlah: 3 }
];

// 2. FUNGSI: menerima harga dan jumlah, mengembalikan (return) hasil kali
function hitungTotal(harga, jumlah) {
    return harga * jumlah;
}

// 3. VARIABEL dengan let karena nilainya akan berubah
let totalBelanja = 0;

console.log("DAFTAR BELANJA");

// 4. PERULANGAN: ulangi untuk setiap produk di dalam array
for (const produk of daftarProduk) {
    const subtotal = hitungTotal(produk.harga, produk.jumlah);
    totalBelanja = totalBelanja + subtotal;
    console.log(produk.nama + " x" + produk.jumlah + ": Rp" + subtotal);
}

console.log("----------------");
console.log("Total: Rp" + totalBelanja);

// 5. PERCABANGAN: ambil keputusan berdasarkan kondisi
if (totalBelanja >= 50000) {
    console.log("Selamat, Anda mendapat diskon!");
} else {
    console.log("Belum memenuhi syarat diskon.");
}
