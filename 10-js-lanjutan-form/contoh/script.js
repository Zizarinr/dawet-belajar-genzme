// =====================================================
// 1. KONSTANTA & PEMILIHAN ELEMEN
// =====================================================
const STORAGE_KEY = "dawet-mitra-umkm";
const DAFTAR_FIELD = ["namaUsaha", "pemilik", "email", "whatsapp", "kategori", "deskripsi", "setuju"];

const form = document.getElementById("formMitra");
const pesanStatus = document.getElementById("pesanStatus");
const daftarMitra = document.getElementById("daftarMitra");
const jumlahMitra = document.getElementById("jumlahMitra");
const inputCari = document.getElementById("cari");
const inputDeskripsi = document.getElementById("deskripsi");
const hitungKarakter = document.getElementById("hitungKarakter");

// Data utama aplikasi: array of objects
let mitra = muatData();

// =====================================================
// 2. LOCAL STORAGE: menyimpan & memuat data
// =====================================================
function muatData() {
    const dataTersimpan = localStorage.getItem(STORAGE_KEY);

    if (dataTersimpan === null) {
        return []; // belum pernah ada data
    }

    try {
        return JSON.parse(dataTersimpan); // string JSON -> array
    } catch (error) {
        console.error("Data di localStorage rusak, dimulai dari kosong.", error);
        return [];
    }
}

function simpanData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mitra)); // array -> string JSON
}

// =====================================================
// 3. MENGAMBIL NILAI DARI FORM
// =====================================================
function ambilDataForm() {
    return {
        namaUsaha: document.getElementById("namaUsaha").value.trim(),
        pemilik: document.getElementById("pemilik").value.trim(),
        email: document.getElementById("email").value.trim(),
        whatsapp: document.getElementById("whatsapp").value.trim(),
        kategori: document.getElementById("kategori").value,
        deskripsi: inputDeskripsi.value.trim(),
        setuju: document.getElementById("setuju").checked // checkbox -> true/false
    };
}

// =====================================================
// 4. VALIDASI: mengembalikan object berisi pesan error
// =====================================================
function validasi(data) {
    const errors = {};
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const polaWhatsapp = /^08[0-9]{8,11}$/; // diawali 08, total 10-13 angka

    if (data.namaUsaha === "") {
        errors.namaUsaha = "Nama usaha wajib diisi.";
    } else if (data.namaUsaha.length < 3) {
        errors.namaUsaha = "Nama usaha minimal 3 karakter.";
    }

    if (data.pemilik === "") {
        errors.pemilik = "Nama pemilik wajib diisi.";
    }

    if (data.email === "") {
        errors.email = "Email wajib diisi.";
    } else if (!polaEmail.test(data.email)) {
        errors.email = "Format email belum benar, contoh: nama@email.com";
    }

    if (data.whatsapp === "") {
        errors.whatsapp = "Nomor WhatsApp wajib diisi.";
    } else if (!polaWhatsapp.test(data.whatsapp)) {
        errors.whatsapp = "Nomor diawali 08 dan berisi 10-13 angka.";
    }

    if (data.kategori === "") {
        errors.kategori = "Pilih salah satu kategori.";
    }

    if (data.deskripsi.length < 20) {
        errors.deskripsi = "Deskripsi minimal 20 karakter.";
    }

    if (!data.setuju) {
        errors.setuju = "Centang persetujuan terlebih dahulu.";
    }

    return errors;
}

// =====================================================
// 5. MENAMPILKAN & MEMBERSIHKAN PESAN ERROR
// =====================================================
function tampilkanError(errors) {
    DAFTAR_FIELD.forEach((namaField) => {
        const pesan = errors[namaField] || ""; // kosong jika field valid
        document.getElementById("error-" + namaField).textContent = pesan;
        document.getElementById(namaField).classList.toggle("invalid", pesan !== "");
    });
}

function bersihkanError(namaField) {
    if (!DAFTAR_FIELD.includes(namaField)) return;
    document.getElementById("error-" + namaField).textContent = "";
    document.getElementById(namaField).classList.remove("invalid");
}

function tampilkanStatus(pesan, jenis) {
    pesanStatus.textContent = pesan;
    pesanStatus.className = "status " + jenis; // "sukses" atau "gagal"
}

// =====================================================
// 6. RENDER: mengubah array data menjadi elemen HTML
// =====================================================
function buatKartu(item) {
    const kartu = document.createElement("article");
    kartu.className = "card";

    const judul = document.createElement("h3");
    judul.textContent = item.namaUsaha; // textContent: aman dari HTML berbahaya

    const kategori = document.createElement("span");
    kategori.className = "badge";
    kategori.textContent = item.kategori;

    const deskripsi = document.createElement("p");
    deskripsi.textContent = item.deskripsi;

    const kontak = document.createElement("p");
    kontak.className = "kontak";
    kontak.textContent = item.pemilik + " | " + item.whatsapp + " | terdaftar " + item.tanggal;

    const tombolHapus = document.createElement("button");
    tombolHapus.className = "btn-hapus";
    tombolHapus.textContent = "Hapus";
    tombolHapus.addEventListener("click", () => hapusMitra(item.id));

    kartu.append(judul, kategori, deskripsi, kontak, tombolHapus);
    return kartu;
}

function render() {
    const kataKunci = inputCari.value.trim().toLowerCase();

    const hasil = mitra.filter((item) =>
        item.namaUsaha.toLowerCase().includes(kataKunci)
    );

    daftarMitra.textContent = ""; // kosongkan dulu sebelum digambar ulang
    jumlahMitra.textContent = mitra.length;

    if (hasil.length === 0) {
        const kosong = document.createElement("p");
        kosong.className = "kosong";
        kosong.textContent = mitra.length === 0
            ? "Belum ada mitra terdaftar."
            : "Tidak ada usaha yang cocok dengan pencarian.";
        daftarMitra.appendChild(kosong);
        return;
    }

    hasil.forEach((item) => {
        daftarMitra.appendChild(buatKartu(item));
    });
}

// =====================================================
// 7. AKSI: tambah & hapus data
// =====================================================
function hapusMitra(id) {
    const yakin = confirm("Hapus mitra ini dari daftar?");
    if (!yakin) return;

    mitra = mitra.filter((item) => item.id !== id);
    simpanData();
    render();
}

form.addEventListener("submit", (event) => {
    event.preventDefault(); // cegah halaman reload

    const data = ambilDataForm();
    const errors = validasi(data);
    tampilkanError(errors);

    if (Object.keys(errors).length > 0) {
        tampilkanStatus("Pendaftaran gagal. Periksa kembali isian yang ditandai merah.", "gagal");
        return; // berhenti di sini, data tidak disimpan
    }

    const mitraBaru = {
        id: Date.now(), // angka unik sederhana
        namaUsaha: data.namaUsaha,
        pemilik: data.pemilik,
        email: data.email,
        whatsapp: data.whatsapp,
        kategori: data.kategori,
        deskripsi: data.deskripsi,
        tanggal: new Date().toLocaleDateString("id-ID")
    };

    mitra.push(mitraBaru);
    simpanData();
    render();

    form.reset();
    hitungKarakter.textContent = "0";
    tampilkanStatus(data.namaUsaha + " berhasil didaftarkan!", "sukses");
});

// =====================================================
// 8. INTERAKSI SAAT MENGETIK
// =====================================================
// Event "input" dari setiap field "naik" (bubbling) ke form,
// jadi cukup satu listener untuk membersihkan error field yang sedang diubah.
form.addEventListener("input", (event) => {
    bersihkanError(event.target.id);
});

inputDeskripsi.addEventListener("input", () => {
    hitungKarakter.textContent = inputDeskripsi.value.length;
});

inputCari.addEventListener("input", render);

// Tampilkan data saat halaman pertama kali dibuka
render();
