# Pertemuan 04 — CSS Dasar

**Fase 1A · Frontend · Pertemuan 4 · Menuju Assignment 1**

> HTML menentukan *apa* isi halaman; CSS menentukan *bagaimana* isi itu terlihat.

---

## Di Pertemuan Ini

Website polos dari Pertemuan 3 mulai diberi warna, jenis huruf, jarak, dan garis tepi dengan CSS.

Setelah selesai, kamu bisa:

1. Membaca dan menulis aturan CSS.
2. Membuat file `style.css` dan menghubungkannya ke halaman HTML.
3. Memilih elemen dengan selector elemen, **class**, dan **id**.
4. Mengatur warna, latar, huruf, dan perataan teks.
5. Memahami **margin**, **padding**, dan **border**.
6. Mencari penyebab saat CSS "tidak jalan".

## Sebelum Mulai

- [ ] Sudah punya website multi-halaman ([Pertemuan 03](../03-html-lanjutan/README.md)).
- [ ] Sudah mengenal `<div>` sebagai kotak pembungkus.

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **CSS** | Bahasa untuk mengatur tampilan | — |
| **Selector** | Memilih elemen mana yang diatur | `p`, `.kartu`, `#judul` |
| **Property** | Hal yang diatur | `color` |
| **Value** | Nilainya | `blue` |
| **`class`** | Label yang boleh dipakai banyak elemen; di CSS diawali `.` | `class="kartu"` → `.kartu` |
| **`id`** | Label unik untuk satu elemen; di CSS diawali `#` | `id="judul"` → `#judul` |
| **Kode warna HEX** | Warna ditulis `#` + 6 karakter | `#19375f` |
| **`px`** | Satuan ukuran (titik di layar) | `16px` |
| **Padding / border / margin** | Jarak di dalam kotak / garis tepi / jarak di luar kotak | — |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-04-CSS-Dasar.pdf`](materi/Modul-04-CSS-Dasar.pdf) (slide: `materi/Slide-04-CSS-Dasar.pptx`).
3. Buka [`contoh/portal-umkm/index.html`](contoh/portal-umkm/index.html), lalu bandingkan dengan contoh Pertemuan 3 yang masih polos.
4. Kerjakan **Praktik Terpandu**, **Latihan**, lalu **Cek Pemahaman**.

---

## Ringkasan Materi

### 1. Membaca Aturan CSS

```css
p {
    color: blue;
    font-size: 18px;
}
```

Dibaca: *"Untuk semua `p`, buat warnanya biru dan ukuran hurufnya 18px."*

| Bagian | Pada contoh | Keterangan |
|--------|-------------|------------|
| **Selector** | `p` | Siapa yang diatur |
| **Property** | `color`, `font-size` | Apa yang diatur |
| **Value** | `blue`, `18px` | Diatur menjadi apa |

Perhatikan tanda bacanya: `{ }` membungkus aturan, `:` memisahkan property dan value, `;` mengakhiri setiap baris.

### 2. Menghubungkan File CSS

Tulis CSS di file terpisah bernama `style.css`, lalu hubungkan dari `<head>` **setiap** halaman:

```html
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="style.css">
    <title>Warung Berkah</title>
</head>
```

```
portal-umkm/
├── index.html
├── produk.html
└── style.css      ← satu file CSS dipakai semua halaman
```

`href="style.css"` mengikuti aturan path yang sama seperti link dan gambar. Jika CSS ada di folder `css/`, tulis `href="css/style.css"`.

> Ada juga cara menulis CSS langsung di tag (`style="..."`) atau di `<style>`. Untuk proyek DAWET, **selalu pakai file terpisah**.

### 3. Tiga Jenis Selector

```html
<h1 id="judul-toko">Warung Berkah</h1>

<div class="kartu-produk">Nasi Goreng</div>
<div class="kartu-produk">Es Teh</div>
```

```css
h1 { color: #19375f; }                         /* elemen: semua <h1> */
.kartu-produk { border: 1px solid #cbd5e1; }   /* class: semua elemen ber-class kartu-produk */
#judul-toko { font-size: 32px; }               /* id: satu elemen ber-id judul-toko */
```

| Jenis | Tulis di CSS | Kapan dipakai |
|-------|--------------|---------------|
| Elemen | `h1` | Semua elemen jenis itu |
| Class | `.nama` | Komponen yang berulang, misal kartu produk. **Paling sering dipakai** |
| Id | `#nama` | Satu elemen yang unik |

### 4. Warna, Latar, dan Huruf

```css
body {
    background-color: #f8fafc;        /* warna latar */
    color: #1e293b;                   /* warna teks */
    font-family: Arial, sans-serif;   /* jenis huruf */
}

h1 {
    font-size: 28px;                  /* ukuran huruf */
    text-align: center;               /* rata tengah */
}
```

Kode warna bisa dicari di Google dengan kata kunci **"color picker"**.

### 5. Box Model: Setiap Elemen adalah Kotak

```
┌──────────── margin (jarak ke kotak lain) ────────────┐
│  ┌────────────── border (garis tepi) ─────────────┐  │
│  │  ┌────────── padding (jarak dalam) ─────────┐  │  │
│  │  │                 ISI                      │  │  │
│  │  └──────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

```css
.kartu-produk {
    padding: 16px;                 /* isi tidak menempel ke garis */
    border: 1px solid #cbd5e1;     /* tebal, jenis garis, warna */
    margin: 12px 0;                /* atas-bawah 12px, kiri-kanan 0 */
}
```

### 6. Menata Link Navigasi

```css
nav a {                          /* semua <a> yang ada di dalam <nav> */
    color: white;
    text-decoration: none;       /* hilangkan garis bawah */
    margin-right: 16px;
}
```

Jika menu belum berjajar rapi, itu wajar. Pertemuan 5 akan mengajarkan cara menyusunnya dengan Flexbox.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/portal-umkm/index.html`](contoh/portal-umkm/index.html) | Website Pertemuan 3 yang sudah dihubungkan ke CSS |
| [`contoh/portal-umkm/style.css`](contoh/portal-umkm/style.css) | CSS lengkap dengan komentar: warna, huruf, navigasi, kartu produk, box model |
| `contoh/portal-umkm/produk.html` | Kartu produk memakai `class="kartu-produk"` |

Coba ubah `padding: 16px` pada `.kartu-produk` menjadi `40px`, simpan, lalu amati.

---

## Praktik Terpandu

1. Salin folder `minggu-03/portal-umkm/` menjadi `minggu-04/portal-umkm/`.
2. Buat file `style.css` di dalam folder tersebut. Pastikan namanya bukan `style.css.txt`.
3. Tambahkan `<link rel="stylesheet" href="style.css">` di `<head>` **setiap** halaman.
4. Ketik CSS pertama, simpan, lalu lihat hasilnya:

   ```css
   body {
       font-family: Arial, sans-serif;
       background-color: #f8fafc;
   }
   h1 {
       color: #1d4ed8;
   }
   ```

5. Beri `class="kartu-produk"` pada setiap `<div>` produk, lalu beri padding, border, dan margin.
6. Atur link navigasi dengan selector `nav a`.
7. Ubah **satu hal** saja setiap kali, simpan, dan amati. Dengan begitu kamu tahu property mana yang menyebabkan perubahan.

## Latihan

1. Pilih 2–3 warna utama dan pakai secara konsisten di semua halaman.
2. Beri warna latar dan padding pada `<header>` dan `<footer>`.
3. Buat class `.harga` dengan warna hijau dan huruf tebal (`font-weight: bold`).
4. Atur lebar gambar produk dengan class, bukan dengan atribut `width` di HTML.

## Simpan Hasil Kerjamu

Simpan folder `minggu-04/portal-umkm/`. Tulis di `catatan.txt`: *"Apa yang berubah setelah memakai CSS?"* **Belum perlu GitHub**.

---

## Cek Pemahaman

1. Apa arti selector, property, dan value? Tunjukkan pada satu contoh.
2. Bagaimana cara menghubungkan `style.css` ke HTML?
3. Apa beda class dan id? Mana yang lebih sering dipakai?
4. Apa beda padding dan margin?
5. CSS-mu tidak berubah apa-apa. Sebutkan tiga hal yang akan kamu periksa.

## Jika CSS Tidak Berhasil

Periksa berurutan:

1. File CSS sudah disimpan?
2. Browser sudah di-refresh?
3. Nama file benar `style.css` (bukan `style.css.txt`)?
4. `href` pada `<link>` sudah sesuai lokasi file?
5. Selector cocok dengan HTML? `.kartu-produk` di CSS butuh `class="kartu-produk"` di HTML, dan ejaannya harus sama persis.
6. Tanda `{ }`, `:`, dan `;` sudah lengkap?

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-04-CSS-Dasar.pdf` | Modul bacaan lengkap |
| `materi/Slide-04-CSS-Dasar.pptx` | Slide presentasi |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/portal-umkm/` | Website contoh + `style.css` |
| `arsip/` | File lama, tidak perlu dibaca |

## Referensi

- MDN — [CSS styling basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics)
- MDN — [The box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 03 — HTML Lanjutan](../03-html-lanjutan/README.md) | [Pertemuan 05 — CSS Layout](../05-css-layout-flexbox-grid/README.md) |
