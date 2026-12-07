# Pertemuan 03 — HTML Lanjutan

**Fase 1A · Frontend · Pertemuan 3 · Menuju Assignment 1**

> Dari satu halaman menjadi satu website: beberapa halaman yang saling terhubung dan tersusun rapi.

---

## Di Pertemuan Ini

Halaman profil UMKM dari Pertemuan 2 dikembangkan menjadi **website kecil** dengan beberapa halaman: Beranda, Tentang, Produk, dan Kontak.

Setelah selesai, kamu bisa:

1. Membuat link ke website lain dan ke halaman lain milikmu.
2. Menulis **path** (alamat file) dengan benar, termasuk `../`.
3. Membuat menu navigasi dengan `<nav>`.
4. Menyusun halaman dengan tag semantic: `header`, `main`, `section`, `article`, `footer`.
5. Memakai `<div>` sebagai kotak pembungkus.

## Sebelum Mulai

- [ ] Sudah membuat halaman profil UMKM ([Pertemuan 02](../02-html-dasar/README.md)).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Link eksternal** | Link ke website lain (alamat lengkap `https://...`) | Link Instagram |
| **Link internal** | Link ke halaman lain di website sendiri | `href="produk.html"` |
| **Relative path** | Alamat file dihitung dari file yang sedang dibuka | `images/logo.png` |
| **`../`** | "Naik satu folder" | `../index.html` |
| **Navigasi** | Kumpulan link untuk berpindah halaman | Menu atas |
| **Semantic HTML** | Memakai tag sesuai **makna** isinya | `<header>`, `<footer>` |
| **`<div>`** | Kotak pembungkus tanpa makna khusus | Kotak kartu produk |
| **Multi-page** | Website dengan beberapa halaman | — |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-03-HTML-Lanjutan.pdf`](materi/Modul-03-HTML-Lanjutan.pdf) (slide: `materi/Slide-03-HTML-Lanjutan.pptx`).
3. Buka [`contoh/portal-umkm/index.html`](contoh/portal-umkm/index.html), lalu klik menu-menunya.
4. Kerjakan **Praktik**, **Latihan**, lalu **Cek Pemahaman**.

---

## Ringkasan Materi

### 1. Link ke Website Lain dan ke Halaman Sendiri

```html
<!-- eksternal: alamat lengkap -->
<a href="https://www.instagram.com/">Instagram</a>

<!-- internal: cukup nama file, karena berada di folder yang sama -->
<a href="tentang.html">Tentang Kami</a>
```

### 2. Path: "Dari file ini, file tujuan ada di mana?"

```
portal-umkm/
├── index.html
├── tentang.html
├── images/
│   └── warung.svg
└── pages/
    └── promo.html
```

| Dari file | Menuju | Tulis |
|-----------|--------|-------|
| `index.html` | `tentang.html` (folder sama) | `href="tentang.html"` |
| `index.html` | `images/warung.svg` (masuk folder) | `src="images/warung.svg"` |
| `pages/promo.html` | `index.html` (naik satu folder) | `href="../index.html"` |

Aturan path ini berlaku sama untuk `href` (link) dan `src` (gambar).

### 3. Navigasi dengan `<nav>`

```html
<nav>
    <a href="index.html">Beranda</a>
    <a href="tentang.html">Tentang</a>
    <a href="produk.html">Produk</a>
    <a href="kontak.html">Kontak</a>
</nav>
```

**Salin navigasi yang sama ke setiap halaman**, supaya pengunjung bisa berpindah dari halaman mana pun.

### 4. Semantic HTML: Tag yang Punya Makna

```
┌──────────────── <header> ────────────────┐
│  Judul website + <nav> menu              │
└──────────────────────────────────────────┘
┌──────────────── <main> ──────────────────┐
│  ┌──────────── <section> ─────────────┐  │
│  │  Satu bagian bertema, misal "Menu"  │  │
│  └─────────────────────────────────────┘  │
│  ┌──────────── <article> ─────────────┐  │
│  │  Isi mandiri, misal "Promo"         │  │
│  └─────────────────────────────────────┘  │
└──────────────────────────────────────────┘
┌──────────────── <footer> ────────────────┐
│  © 2026 Warung Berkah                    │
└──────────────────────────────────────────┘
```

| Tag | Untuk |
|-----|-------|
| `<header>` | Bagian kepala: judul/logo dan navigasi |
| `<nav>` | Menu navigasi |
| `<main>` | Isi utama halaman (**satu** per halaman) |
| `<section>` | Satu bagian dengan tema yang sama |
| `<article>` | Isi yang bisa berdiri sendiri: pengumuman, berita |
| `<footer>` | Bagian penutup: hak cipta, kontak |

Tag-tag ini **tidak mengubah tampilan**. Gunanya membuat struktur halaman jelas, baik untuk kamu sendiri, mesin pencari, maupun pembaca layar.

### 5. `<div>`: Kotak Pembungkus Serbaguna

Kalau tidak ada tag semantic yang cocok, pakai `<div>`. Contohnya untuk membungkus isi satu kartu produk:

```html
<div>
    <h3>Nasi Goreng</h3>
    <p>Nasi goreng telur dengan kerupuk.</p>
    <p>Rp12.000</p>
</div>
```

Sekarang `<div>` belum terlihat berpengaruh. Mulai Pertemuan 4, kotak-kotak ini akan diberi warna, garis tepi, dan disusun berdampingan dengan CSS.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/portal-umkm/index.html`](contoh/portal-umkm/index.html) | Beranda: header, nav, main, section, footer |
| `contoh/portal-umkm/tentang.html` | Halaman Tentang |
| `contoh/portal-umkm/produk.html` | Kartu produk dengan `<div>` dan promo dengan `<article>` |
| `contoh/portal-umkm/kontak.html` | Link eksternal: WhatsApp, Instagram, Maps |
| `contoh/portal-umkm/images/` | Gambar |

Coba klik semua menu. Lalu buka `produk.html` dengan DevTools (`F12`) dan temukan tiga elemen `<div>`.

---

## Praktik: Website Multi-halaman

1. Buat folder `DAWET/minggu-03/portal-umkm/`, lalu salin `index.html` dan `images/` dari `minggu-02`.
2. Buat tiga halaman lagi: `tentang.html`, `produk.html`, `kontak.html`.
3. Di **setiap** halaman:
   - [ ] kerangka HTML lengkap,
   - [ ] `<header>` berisi nama UMKM dan `<nav>` dengan link ke keempat halaman,
   - [ ] `<main>` berisi minimal satu `<section>`,
   - [ ] `<footer>` berisi hak cipta.
4. Di `produk.html`, bungkus setiap produk dengan `<div>`.
5. Di `kontak.html`, buat minimal satu link eksternal.
6. Uji semua link: klik setiap menu dari setiap halaman.

## Latihan

1. Tambahkan `<article>` berisi promo di halaman Produk.
2. Buat folder `pages/` berisi `promo.html`, lalu buat link dari `promo.html` kembali ke beranda dengan `../index.html`.
3. Tambahkan link Google Maps di halaman Kontak.

## Simpan Hasil Kerjamu

Simpan folder `minggu-03/portal-umkm/`, karena akan diberi CSS di Pertemuan 4. **Belum perlu GitHub**; semua diunggah di [Pertemuan 07](../07-git-github-dokumentasi/README.md).

---

## Cek Pemahaman

1. Apa perbedaan link eksternal dan internal?
2. Dari `pages/promo.html`, bagaimana menulis link ke `index.html`? Mengapa?
3. Mengapa navigasi perlu ditulis di setiap halaman?
4. Apa bedanya `<section>` dan `<article>`?
5. Kapan memakai `<div>`?

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Klik link muncul "File not found" | Nama file di `href` salah ketik, atau path keliru | Cocokkan nama file persis, termasuk huruf besar/kecil |
| Link dari subfolder tidak jalan | Lupa `../` | Tambahkan `../` untuk naik satu folder |
| Tampilan masih polos | Memang belum ada CSS | Normal! CSS dipelajari di Pertemuan 4 |

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-03-HTML-Lanjutan.pdf` | Modul bacaan lengkap |
| `materi/Slide-03-HTML-Lanjutan.pptx` | Slide presentasi |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/portal-umkm/` | Website contoh 4 halaman |
| `arsip/` | File lama, tidak perlu dibaca |

## Referensi

- MDN — [Creating links](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links)
- MDN — [Semantics](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 02 — HTML Dasar](../02-html-dasar/README.md) | [Pertemuan 04 — CSS Dasar](../04-css-dasar/README.md) |
