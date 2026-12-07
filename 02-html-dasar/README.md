# Pertemuan 02 — HTML Dasar

**Fase 1A · Frontend · Pertemuan 2 · Menuju Assignment 1**

> Mengisi halaman dengan judul, paragraf, daftar, gambar, dan link, lalu menjadikannya halaman profil UMKM.

---

## Di Pertemuan Ini

Kamu akan mengenal tag-tag HTML yang paling sering dipakai, lalu membuat **halaman profil sebuah UMKM**.

Setelah selesai, kamu bisa:

1. Membedakan **tag**, **elemen**, dan **atribut**.
2. Menulis struktur dasar halaman HTML.
3. Memakai heading, paragraf, list, link, dan gambar.
4. Membuat halaman profil UMKM sederhana.

## Sebelum Mulai

- [ ] Sudah bisa membuat dan membuka `index.html` ([Pertemuan 01](../01-pengenalan-html/README.md)).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Tag** | Penanda dalam kurung sudut | `<p>`, `</p>` |
| **Elemen** | Tag pembuka + isi + tag penutup | `<p>Halo</p>` |
| **Atribut** | Informasi tambahan di dalam tag pembuka | `href="..."` |
| **Heading** | Judul dan subjudul, `<h1>` sampai `<h6>` | `<h1>Warung</h1>` |
| **List** | Daftar: `<ul>` tanpa nomor, `<ol>` bernomor | Daftar menu |
| **Link** | Teks yang bisa diklik untuk pindah halaman | `<a href="...">` |
| **Path** | Alamat sebuah file | `images/warung.svg` |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-02-HTML-Dasar.pdf`](materi/Modul-02-HTML-Dasar.pdf) (slide: `materi/Slide-02-HTML-Dasar.pptx`).
3. Buka [`contoh/index.html`](contoh/index.html). Setiap tag di sana diberi komentar penjelas.
4. Kerjakan **Praktik**, **Latihan**, lalu **Cek Pemahaman**.

---

## Ringkasan Materi

### 1. Tag, Elemen, dan Atribut

```html
<a href="https://wa.me/628123456789">Pesan lewat WhatsApp</a>
```

| Bagian | Pada contoh di atas |
|--------|--------------------|
| **Tag pembuka** | `<a href="https://wa.me/628123456789">` |
| **Atribut** (di dalam tag pembuka) | `href="https://wa.me/628123456789"` |
| **Isi** | `Pesan lewat WhatsApp` |
| **Tag penutup** | `</a>` |
| **Elemen** | Semuanya dari `<a ...>` sampai `</a>` |

- **Tag** memberi tahu browser jenis isi: `<a>` berarti link.
- **Atribut** ditulis di tag pembuka dengan pola `nama="nilai"`.
- **Elemen** adalah keseluruhannya.

### 2. Heading dan Paragraf

```html
<h1>Warung Berkah</h1>          <!-- judul utama, cukup satu per halaman -->
<h2>Menu Favorit</h2>           <!-- subjudul -->
<p>Makanan rumahan untuk mahasiswa.</p>
```

Pakai heading sesuai **urutan kepentingan** (h1 → h2 → h3), bukan untuk membesarkan tulisan. Ukuran huruf nanti diatur dengan CSS.

### 3. List (Daftar)

```html
<ul>                    <!-- ul: daftar TANPA nomor -->
    <li>Nasi Goreng</li>
    <li>Es Teh</li>
</ul>

<ol>                    <!-- ol: daftar BERNOMOR, urutan penting -->
    <li>Pilih menu</li>
    <li>Hubungi penjual</li>
</ol>
```

Setiap isi daftar memakai `<li>` (*list item*).

### 4. Link

```html
<a href="https://www.instagram.com/">Instagram kami</a>
```

`href` berisi alamat tujuan. Teks di antara `<a>` dan `</a>` adalah bagian yang bisa diklik.

### 5. Gambar

```html
<img src="images/warung.svg" alt="Ilustrasi bangunan Warung Berkah">
```

- `src` = lokasi file gambar. `images/warung.svg` artinya "file `warung.svg` di dalam folder `images`".
- `alt` = penjelasan gambar. Muncul jika gambar gagal dimuat dan dibacakan untuk pengguna tunanetra.
- `<img>` **tidak punya tag penutup**.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/index.html`](contoh/index.html) | Profil Warung Berkah: h1, p, img, ul, ol, dan link. Setiap tag diberi komentar |
| `contoh/images/warung.svg` | Gambar yang dipakai halaman |

Coba: ganti nama warung, tambah satu menu, lalu ganti `<ul>` menjadi `<ol>` dan amati bedanya.

---

## Praktik: Halaman Profil UMKM

Pilih satu UMKM (UMKM kampus, warung langganan, atau UMKM rekaan).

1. Buat struktur folder:

   ```
   DAWET/
   └── minggu-02/
       ├── index.html
       └── images/
           └── (gambar UMKM-mu)
   ```

2. Tulis halaman `index.html` yang berisi:
   - [ ] satu `<h1>` berisi nama UMKM,
   - [ ] satu `<p>` deskripsi singkat,
   - [ ] minimal tiga menu dengan `<ul>` dan `<li>`,
   - [ ] satu gambar dengan `<img>` dan `alt`,
   - [ ] satu link kontak (WhatsApp/Instagram) dengan `<a href>`.
3. Buka dengan Live Server dan pastikan gambar muncul.

> **Tips link WhatsApp:** `https://wa.me/628xxxx`. Angka `0` di depan nomor diganti `62`.

## Latihan

1. Tambahkan langkah pemesanan dengan `<ol>`.
2. Tambahkan harga pada setiap menu.
3. Beri komentar `<!-- ... -->` untuk menandai bagian-bagian halaman.
4. Ganti isi `<title>` sesuai nama UMKM.

## Simpan Hasil Kerjamu

Simpan folder `minggu-02` dan jangan dihapus, karena akan dikembangkan di Pertemuan 3. **Belum perlu diunggah ke GitHub**; semua hasil latihan diunggah sekaligus di [Pertemuan 07](../07-git-github-dokumentasi/README.md). Catat hal baru dan kendalamu di `catatan.txt`.

---

## Cek Pemahaman

1. Apa perbedaan tag, elemen, dan atribut?
2. Apa fungsi `href` dan `src`?
3. Kapan memakai `<ul>` dan kapan memakai `<ol>`?
4. Mengapa gambar perlu atribut `alt`?
5. Mengapa `<h1>` cukup satu per halaman?

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Gambar tidak muncul (ikon rusak) | Path atau nama file salah, termasuk huruf besar/kecil | Pastikan `src` sama persis dengan nama file dan foldernya |
| Semua teks setelah link ikut jadi link | Lupa menulis `</a>` | Tutup setiap tag yang dibuka |
| Daftar tidak bernomor | Memakai `<ul>` | Ganti dengan `<ol>` |

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-02-HTML-Dasar.pdf` | Modul bacaan lengkap |
| `materi/Slide-02-HTML-Dasar.pptx` | Slide presentasi |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/` | Kode contoh siap dibuka |
| `arsip/` | File lama (modul versi sebelumnya dan latihan lama), tidak perlu dibaca |

## Referensi

- MDN — [Basic HTML syntax](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)
- MDN — [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 01 — Pengenalan Web & HTML](../01-pengenalan-html/README.md) | [Pertemuan 03 — HTML Lanjutan](../03-html-lanjutan/README.md) |
