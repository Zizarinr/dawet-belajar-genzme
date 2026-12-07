# Project Fase 1A — Mini Direktori UMKM Kampus

**Fase 1A Frontend · Project Akhir · Materi: Pertemuan 01–10**

> Satu website yang menggabungkan semua kemampuan frontend: struktur, tampilan, responsif, interaksi, pengolahan data, dan dokumentasi.

---

## Latar Belakang

Target besar DAWET adalah **Portal UMKM Kampus**: satu tempat untuk mengenal unit-unit usaha di lingkungan kampus. Project ini adalah **versi frontend**-nya. Data masih disimpan di file JavaScript dan localStorage. Di Fase 1B (Backend), data yang sama akan dipindahkan ke server dan database.

Repository: `dawet-project-1a-<nama>`
Syarat mengikuti tahap ini: **Assignment 1 dan Assignment 2 sudah dinyatakan lolos.**

---

## Halaman Wajib

| Halaman | File | Isi wajib |
|---------|------|-----------|
| Beranda | `index.html` | Hero (judul + ajakan), jumlah UMKM terdaftar (dihitung JS dari data), 3 UMKM unggulan yang di-render dari data, tombol ke Direktori dan Daftar |
| Direktori | `direktori.html` | Grid kartu **semua** UMKM, pencarian nama, filter kategori, urutkan (A–Z / Z–A atau terbaru), pesan jika kosong |
| Detail | `detail.html` | Informasi lengkap satu UMKM berdasarkan `?id=` di URL; tampilkan pesan + link kembali jika id tidak ditemukan |
| Daftar | `daftar.html` | Form pendaftaran UMKM dengan validasi lengkap (seperti Assignment 2) |
| Tentang | `tentang.html` | Penjelasan portal, cara mendaftar, kontak pengelola |

---

## Fitur Wajib

### 1. Data

- [ ] Minimal **8 UMKM dummy** di `js/data.js` dengan minimal 4 kategori berbeda.
- [ ] Setiap UMKM memiliki: `id`, `nama`, `kategori`, `pemilik`, `lokasi`, `jamBuka`, `whatsapp`, `deskripsi`, `produk` (array nama produk), dan `gambar`.
- [ ] UMKM yang didaftarkan lewat form disimpan di **localStorage**, lalu **digabung** dengan data dummy sehingga ikut muncul di Beranda (jumlah), Direktori, dan Detail.
- [ ] UMKM tanpa gambar memakai gambar *placeholder*.

### 2. Direktori

- [ ] Semua kartu dibuat dengan JavaScript (nama, kategori, lokasi, potongan deskripsi, tombol **Lihat Detail**).
- [ ] Pencarian, filter kategori, dan pengurutan **bisa dipakai bersamaan**, misalnya mencari "kopi" di kategori Minuman, diurutkan A–Z.
- [ ] Tombol **Lihat Detail** menuju `detail.html?id=<id UMKM>`.

### 3. Detail

- [ ] Membaca `id` dari URL, mencari UMKM yang cocok, dan menampilkan seluruh informasinya, termasuk daftar produk.
- [ ] Ada tombol **Hubungi via WhatsApp** dengan link `https://wa.me/62...` (ubah awalan `08` menjadi `628`).
- [ ] Jika id tidak ada/tidak ditemukan, tampilkan "UMKM tidak ditemukan" dan link kembali ke Direktori.

### 4. Form Pendaftaran

- [ ] Validasi lengkap seperti Assignment 2 (wajib, panjang minimal, email, WhatsApp, select, checkbox).
- [ ] Field tambahan: `lokasi`, `jamBuka`, dan `produk` (diisi dipisah koma, lalu diubah menjadi array dengan `split(",")` dan `trim()`).
- [ ] Setelah sukses, tampilkan pesan dan link ke halaman detail UMKM yang baru didaftarkan.

### 5. Tampilan & Navigasi

- [ ] Navbar dan footer sama di semua halaman; menu halaman aktif ditandai.
- [ ] **Menu hamburger** di layar kecil (buka/tutup dengan JavaScript + `classList.toggle()`).
- [ ] Dark/light mode tersimpan di localStorage dan berlaku di semua halaman.
- [ ] Responsif dan nyaman dipakai di 375px, 768px, dan desktop, tanpa scroll horizontal.

### 6. Kode & Publikasi

- [ ] HTML, CSS, dan JavaScript murni, tanpa library/framework.
- [ ] Struktur JS dipisah per fungsi/halaman, misalnya:

```
js/
├── data.js        ← data dummy UMKM
├── storage.js     ← simpan & muat dari localStorage, gabung data
├── main.js        ← tema, menu hamburger (dipakai semua halaman)
├── beranda.js
├── direktori.js
├── detail.js
└── daftar.js
```

- [ ] Tidak ada error di Console.
- [ ] Minimal **10 commit** bermakna.
- [ ] **Dipublikasikan di GitHub Pages**: repository → *Settings* → *Pages* → *Branch: main / root* → *Save*. Tunggu 1–2 menit, lalu cek link `https://<username>.github.io/dawet-project-1a-<nama>/`.

### 7. Dokumentasi

- [ ] `README.md` sesuai [template pengumpulan](README.md#template-readme-pengumpulan), ditambah:
  - link GitHub Pages di bagian atas,
  - daftar fitur per halaman,
  - penjelasan **alur data** (dari `data.js` + localStorage → digabung → di-render),
  - kendala & solusi.
- [ ] Screenshot setiap halaman (desktop) + minimal 2 screenshot mobile + 1 screenshot mode gelap.

---

## Petunjuk Teknis

**Membaca id dari URL di `detail.html`:**

```javascript
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id")); // detail.html?id=3 -> 3

const umkm = semuaUmkm().find((item) => item.id === id);

if (!umkm) {
    // tampilkan pesan "UMKM tidak ditemukan"
}
```

**Menggabungkan data dummy dan data pendaftaran:**

```javascript
function muatPendaftar() {
    return JSON.parse(localStorage.getItem("dawet-umkm")) || [];
}

function semuaUmkm() {
    return [...dataUmkm, ...muatPendaftar()]; // spread: gabung dua array
}
```

**Pencarian + filter + urutan sekaligus:**

```javascript
let hasil = semuaUmkm()
    .filter((u) => u.nama.toLowerCase().includes(kataKunci))
    .filter((u) => kategori === "Semua" || u.kategori === kategori);

hasil.sort((a, b) => a.nama.localeCompare(b.nama)); // A-Z
```

**Mengubah nomor ke link WhatsApp:**

```javascript
const nomorWa = "62" + umkm.whatsapp.slice(1);  // 0812... -> 62812...
tombolWa.href = "https://wa.me/" + nomorWa;
```

---

## Demo & Presentasi

Setiap peserta menyerahkan **video demo 5–8 menit** (link YouTube *unlisted*/Google Drive) **atau** demo langsung, berisi:

1. Tur semua halaman dan fitur di desktop.
2. Tampilan mobile (DevTools device toolbar) dan mode gelap.
3. Daftarkan satu UMKM baru → muncul di Direktori → buka Detail-nya.
4. Penjelasan kode untuk **dua bagian**: fungsi render direktori dan fungsi validasi form.
5. Satu kendala terbesar dan cara mengatasinya.

Setelah demo, penilai dapat mengajukan **tanya jawab ±5 menit** tentang kode.

---

## Rubrik Penilaian

| Aspek | Bobot | Skor penuh jika… |
|-------|:-----:|------------------|
| Kelengkapan fitur wajib | 30 | Semua halaman dan fitur wajib berjalan |
| Tampilan & responsive | 15 | Rapi, konsisten, nyaman di 375px–desktop, hamburger & dark mode berfungsi |
| Logika JavaScript | 20 | Render, gabung data, search + filter + sort, detail by id, localStorage berjalan benar |
| Kualitas kode & struktur | 10 | File JS terpisah rapi, fungsi jelas, tanpa error console, tanpa library |
| Git & deployment | 5 | ≥10 commit bermakna, GitHub Pages bisa diakses |
| Dokumentasi | 5 | README lengkap, ada alur data, screenshot lengkap |
| Demo & pemahaman | 15 | Demo jelas, mampu menjelaskan kode dan menjawab pertanyaan |
| **Total** | **100** | |

**Lolos:** total skor **≥ 75**, semua fitur wajib berjalan, **dan** aspek *Demo & pemahaman* minimal **10**.

---

## Nilai Tambah (Opsional)

Dapat menambah skor hingga maksimal 100:

- **Favorit**: tandai UMKM favorit (disimpan di localStorage) dan halaman/tab "Favorit Saya".
- **Edit & hapus** UMKM hasil pendaftaran.
- Skor **Lighthouse** Accessibility ≥ 90 (DevTools → Lighthouse).
- Animasi atau transisi halus pada kartu dan menu.

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Assignment 2](assignment-2.md) | [Sertifikasi Fase 1A](sertifikasi.md) |
