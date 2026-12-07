// 1. MEMILIH ELEMEN: ambil elemen HTML berdasarkan id-nya
const deskripsi = document.getElementById("deskripsi");
const tombolUbah = document.getElementById("ubahDeskripsi");
const daftarProduk = document.getElementById("daftarProduk");
const tombolTambah = document.getElementById("tambahProduk");

// 2. EVENT: jalankan fungsi saat tombol "Ubah Informasi" diklik
tombolUbah.addEventListener("click", () => {
    // mengubah isi teks paragraf
    deskripsi.textContent = "Kami menyediakan produk lokal berkualitas!";
});

// 3. MEMBUAT ELEMEN BARU saat tombol "Tambah Produk" diklik
tombolTambah.addEventListener("click", () => {
    const produkBaru = document.createElement("li"); // buat <li> baru
    produkBaru.textContent = "Produk Baru";            // isi teksnya
    daftarProduk.appendChild(produkBaru);              // masukkan ke dalam <ul>
});
