# Pertemuan 05 — CSS Layout: Flexbox & Grid

**Fase 1A · Frontend · Pertemuan 5 · Menuju Assignment 1**

> Mengatur posisi dan susunan elemen: menu berjajar rapi, kartu produk tersusun dalam kolom.

---

## Di Pertemuan Ini

Kamu akan belajar dua cara modern menyusun tata letak halaman: **Flexbox** untuk menyusun satu baris/kolom, dan **Grid** untuk baris dan kolom sekaligus.

Setelah selesai, kamu bisa:

1. Mengenali **container** (induk) dan **item** (anak).
2. Menyusun navbar dengan Flexbox.
3. Menyusun kartu produk dalam beberapa kolom dengan Grid.
4. Memilih kapan memakai Flexbox dan kapan memakai Grid.

## Sebelum Mulai

- [ ] Paham class, padding, margin, dan border ([Pertemuan 04](../04-css-dasar/README.md)).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Layout** | Tata letak elemen di halaman | Menu di atas, kartu berjajar |
| **Container** | Elemen **induk** yang diberi `display: flex` atau `display: grid` | `<header class="navbar">` |
| **Item** | Elemen **anak** langsung di dalam container | `<h2>` dan `<nav>` di dalam navbar |
| **Flexbox** | Menyusun item dalam **satu arah** | Navbar, deretan tombol |
| **Grid** | Menyusun item dalam **baris dan kolom** | Daftar kartu produk |
| **Sumbu utama / sumbu silang** | Arah susunan item / arah tegak lurusnya | Jika item berjajar ke samping, sumbu utama = horizontal |
| **`gap`** | Jarak antar-item | `gap: 20px` |
| **`fr`** | "Satu bagian" dari ruang yang tersedia | `1fr 1fr` = 2 kolom sama lebar |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-05-CSS-Layout-Flexbox-Grid.pdf`](materi/Modul-05-CSS-Layout-Flexbox-Grid.pdf).
3. Buka [`contoh/layout.html`](contoh/layout.html), lalu ubah nilai-nilai di `style.css`.
4. Mainkan game gratis **[Flexbox Froggy](https://flexboxfroggy.com/#id)** (tersedia bahasa Indonesia) dan **[Grid Garden](https://cssgridgarden.com/)**.
5. Kerjakan **Praktik**, **Latihan**, lalu **Cek Pemahaman**.

---

## Ringkasan Materi

### 1. Container dan Item

```html
<div class="container">        <!-- container (induk) -->
    <div class="item">Satu</div>   <!-- item (anak) -->
    <div class="item">Dua</div>
    <div class="item">Tiga</div>
</div>
```

Aturan layout ditulis pada **container**, dan semua item di dalamnya ikut tersusun.

### 2. Flexbox: Menyusun Satu Arah

```css
.navbar {
    display: flex;                   /* 1. aktifkan Flexbox */
    justify-content: space-between;  /* 2. sebar item: kiri & kanan */
    align-items: center;             /* 3. sejajarkan tengah secara vertikal */
    gap: 20px;                       /* 4. jarak antar-item */
}
```

| Property | Fungsi | Nilai yang sering dipakai |
|----------|--------|---------------------------|
| `flex-direction` | Arah susunan | `row` (ke samping, bawaan), `column` (ke bawah) |
| `justify-content` | Posisi di sepanjang arah susunan | `flex-start`, `center`, `space-between` |
| `align-items` | Posisi di arah sebaliknya | `center`, `flex-start` |
| `gap` | Jarak antar-item | `20px` |

```
justify-content: space-between

┌────────────────────────────────────────────┐
│ [DAWET]                  [Beranda][Kontak] │
└────────────────────────────────────────────┘
```

### 3. Grid: Baris dan Kolom

```css
.cards {
    display: grid;                          /* aktifkan Grid */
    grid-template-columns: repeat(3, 1fr);  /* 3 kolom sama lebar */
    gap: 20px;
}
```

```
┌────────┐ ┌────────┐ ┌────────┐
│ Kartu1 │ │ Kartu2 │ │ Kartu3 │
└────────┘ └────────┘ └────────┘
┌────────┐ ┌────────┐
│ Kartu4 │ │ Kartu5 │      ← item ke-4 otomatis pindah ke baris baru
└────────┘ └────────┘
```

`repeat(3, 1fr)` sama dengan `1fr 1fr 1fr`, yaitu tiga kolom yang lebarnya sama.

### 4. Flexbox atau Grid?

| Kebutuhan | Pilih |
|-----------|-------|
| Navbar, deretan menu atau tombol | **Flexbox** |
| Menyejajarkan logo dan menu | **Flexbox** |
| Daftar kartu produk, galeri foto | **Grid** |
| Halaman dengan sidebar dan konten | **Grid** |

Keduanya boleh dipakai bersamaan, misalnya navbar dengan Flexbox dan daftar produk dengan Grid.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/layout.html`](contoh/layout.html) | Navbar dan tiga kartu |
| [`contoh/style.css`](contoh/style.css) | Navbar dengan Flexbox, kartu dengan Grid (diberi komentar) |

Coba ubah:

- `justify-content: space-between` menjadi `center`. Apa yang terjadi?
- `repeat(3, 1fr)` menjadi `repeat(2, 1fr)`.
- Tambahkan kartu keempat di HTML.

---

## Praktik

Terapkan layout ke website UMKM milikmu (salin dulu ke `minggu-05/`):

1. Beri `class="navbar"` pada `<header>`, lalu susun nama UMKM dan menu dengan Flexbox.
2. Jadikan `<nav>` sebagai Flexbox juga agar link berjajar dengan jarak `gap`.
3. Bungkus kartu-kartu produk dengan `<div class="daftar-produk">`, lalu susun 3 kolom dengan Grid.
4. Pastikan nama UMKM dan menu sejajar secara vertikal (`align-items: center`).

## Latihan

1. Pindahkan menu navigasi ke sebelah kiri.
2. Buat empat kartu dan ubah jaraknya menjadi `30px`.
3. Ubah `flex-direction` menjadi `column`, lalu jelaskan perbedaannya.

---

## Cek Pemahaman

1. Apa perbedaan utama Flexbox dan Grid?
2. Pada `<header class="navbar"><h2>..</h2><nav>..</nav></header>`, mana container dan mana item?
3. Apa beda `justify-content` dan `align-items`?
4. Mengapa Grid cocok untuk daftar produk?
5. Beri satu contoh halaman yang memakai Flexbox dan Grid bersamaan.

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| `display: flex` tidak berpengaruh | Ditulis pada item, bukan pada container | Tulis di elemen **induk** |
| Hanya sebagian elemen tersusun | Elemen yang ingin disusun bukan anak langsung container | Periksa struktur HTML di DevTools → Elements |
| Kartu menempel satu sama lain | Belum ada `gap` | Tambahkan `gap: 20px` pada container |

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-05-CSS-Layout-Flexbox-Grid.pdf` | Modul bacaan lengkap |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/` | `layout.html` + `style.css` |

## Referensi

- [Flexbox Froggy](https://flexboxfroggy.com/#id) dan [Grid Garden](https://cssgridgarden.com/): game belajar
- MDN — [Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox)
- MDN — [Grids](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 04 — CSS Dasar](../04-css-dasar/README.md) | [Pertemuan 06 — Responsive Web Design](../06-responsive-web-design/README.md) |
