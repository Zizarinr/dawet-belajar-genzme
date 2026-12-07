# Assignment 1 — Web Foundation

**Fase 1A Frontend · Materi: Pertemuan 01–07**

> Bangun website profil UMKM yang terstruktur, rapi, responsif, dan terdokumentasi di GitHub.

---

## Studi Kasus

Buat **website profil satu UMKM** (boleh UMKM kampus seperti Jahiz, UNIDA Inn, WiseTea, atau UMKM di sekitarmu, boleh juga UMKM fiktif). Tampilan dibuat **sendiri dari nol**, tidak menyalin kode website asli.

Repository: `dawet-assignment-1-<nama>`

---

## Ketentuan Wajib

Semua poin di bawah harus terpenuhi agar tugas bisa dinilai.

### A. Struktur Halaman (HTML)

- [ ] Minimal **3 halaman** yang saling terhubung, contoh: `index.html` (Beranda), `produk.html`, `kontak.html` (boleh ditambah `tentang.html`).
- [ ] Setiap halaman memiliki navigasi yang sama dan link antarhalaman berfungsi (relative path).
- [ ] Memakai **semantic HTML**: `header`, `nav`, `main`, `section`, `footer` (dan `article` bila sesuai).
- [ ] Hanya ada **satu `h1`** per halaman; heading berurutan.
- [ ] Setiap gambar memiliki atribut `alt` yang deskriptif.
- [ ] Halaman Kontak berisi alamat/lokasi, jam buka, dan kontak (link WhatsApp/email/Instagram boleh dummy).

### B. Tampilan (CSS)

- [ ] Semua CSS ditulis di **file eksternal** (misal `css/style.css`), bukan inline style.
- [ ] Memakai **class** untuk styling komponen (bukan hanya selector tag).
- [ ] Ada efek `:hover` pada link navigasi atau tombol.
- [ ] Warna dan font konsisten di semua halaman.

### C. Layout

- [ ] Navbar disusun dengan **Flexbox**.
- [ ] Halaman Produk menampilkan minimal **6 kartu produk** (gambar, nama, harga, deskripsi singkat) yang disusun dengan **CSS Grid**.
- [ ] Footer ada di setiap halaman.

### D. Responsive

- [ ] Ada `<meta name="viewport" content="width=device-width, initial-scale=1.0">` di setiap halaman.
- [ ] Minimal **2 media query** (contoh: `max-width: 768px` dan `max-width: 480px`).
- [ ] Grid produk berubah jumlah kolom: desktop 3 kolom → tablet 2 → ponsel 1.
- [ ] Gambar tidak keluar dari layar (`max-width: 100%`).
- [ ] Tidak ada scroll horizontal di lebar 375px.

### E. Git & GitHub

- [ ] Repository **Public**.
- [ ] Minimal **5 commit** dengan pesan yang jelas (bukan `update`, `fix`, `asdf`).
  Contoh: `feat: tambah halaman produk dengan grid`, `style: buat navbar responsif`.
- [ ] Struktur folder rapi:

```
dawet-assignment-1-nama/
├── index.html
├── produk.html
├── kontak.html
├── css/
│   └── style.css
├── images/
├── screenshots/
└── README.md
```

### F. Dokumentasi

- [ ] `README.md` mengikuti [template pengumpulan](README.md#template-readme-pengumpulan).
- [ ] Screenshot desktop dan mobile ada di folder `screenshots/`.

---

## Rubrik Penilaian

| Aspek | Bobot | Skor penuh jika… |
|-------|:-----:|------------------|
| Struktur HTML & semantic | 15 | 3+ halaman, semantic tags tepat, satu `h1`, alt gambar, link berfungsi |
| CSS & konsistensi tampilan | 15 | CSS eksternal, memakai class, hover, tampilan rapi & konsisten |
| Layout Flexbox & Grid | 20 | Navbar Flexbox dan grid produk berjalan benar dan rapi |
| Responsive design | 20 | Nyaman dari 375px hingga desktop, tanpa scroll horizontal, kolom grid berubah |
| Git & GitHub | 10 | Repository public, ≥5 commit bermakna, struktur folder rapi |
| README & dokumentasi | 10 | Lengkap sesuai template, ada konsep yang diterapkan dan kendala |
| Pemahaman | 10 | Mampu menjelaskan kode sendiri saat diverifikasi |
| **Total** | **100** | |

**Lolos:** total skor **≥ 70** **dan** semua ketentuan wajib terpenuhi.

### Verifikasi Pemahaman

Penilai dapat meminta peserta menjelaskan (lisan atau video singkat), misalnya:

1. Mengapa navbar memakai Flexbox, sedangkan daftar produk memakai Grid?
2. Apa yang terjadi pada halaman saat lebar layar di bawah 768px?
3. Tunjukkan dan jelaskan satu media query yang kamu buat.
4. Bagaimana alur dari mengedit file sampai perubahan muncul di GitHub?

---

## Nilai Tambah (Opsional)

Tidak wajib, tetapi dapat menambah skor pada aspek terkait:

- Website dipublikasikan di **GitHub Pages**.
- Ada halaman Tentang dengan cerita singkat UMKM.
- Embed Google Maps di halaman Kontak.
- Memakai CSS variables (`:root { --warna-utama: ... }`).

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Ringkasan Tugas Fase 1A](README.md) | [Assignment 2](assignment-2.md) |
