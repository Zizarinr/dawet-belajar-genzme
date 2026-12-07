# Pertemuan 06 — Responsive Web Design

**Fase 1A · Frontend · Pertemuan 6 · Menuju Assignment 1**

> Satu halaman yang nyaman dibuka dari HP sampai laptop.

---

## Di Pertemuan Ini

Kebanyakan orang membuka website lewat HP. Di pertemuan ini kamu akan membuat tampilan website yang **menyesuaikan diri** dengan ukuran layar.

Setelah selesai, kamu bisa:

1. Menjelaskan apa itu *responsive web design*.
2. Memasang **meta viewport** dengan benar.
3. Memakai ukuran yang fleksibel (`%`, `max-width`, `rem`).
4. Membuat **media query** untuk mengubah tampilan di layar kecil.
5. Menguji tampilan HP dengan **Device Toolbar** di DevTools.

## Sebelum Mulai

- [ ] Sudah bisa memakai Flexbox dan Grid ([Pertemuan 05](../05-css-layout-flexbox-grid/README.md)).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Responsive** | Tampilan menyesuaikan ukuran layar | 3 kolom di laptop, 1 kolom di HP |
| **Viewport** | Area layar yang menampilkan halaman | Layar HP ±375px |
| **Meta viewport** | Baris di `<head>` agar halaman pas di layar HP | `<meta name="viewport" ...>` |
| **Satuan relatif** | Ukuran yang mengikuti ukuran lain | `%`, `rem` |
| **`max-width`** | Lebar maksimal | `max-width: 1100px` |
| **Media query** | CSS yang hanya berlaku di ukuran layar tertentu | `@media (max-width: 768px)` |
| **Breakpoint** | Lebar layar tempat tampilan berubah | `768px` |
| **Scroll horizontal** | Halaman bisa digeser ke samping, tanda tampilan belum responsif | — |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-06-Responsive-Web-Design.pdf`](materi/Modul-06-Responsive-Web-Design.pdf).
3. Buka [`contoh/index.html`](contoh/index.html), lalu kecilkan jendela browser pelan-pelan.
4. Kerjakan **Praktik**, **Latihan**, lalu **Cek Pemahaman**.

---

## Ringkasan Materi

### 1. Wajib: Meta Viewport

Tulis di `<head>` **setiap** halaman:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

Artinya: *"Lebar halaman = lebar layar perangkat, tanpa diperbesar atau diperkecil."* Tanpa baris ini, HP akan menampilkan halaman versi laptop yang mengecil dan sulit dibaca.

### 2. Ukuran Fleksibel

```css
* {
    box-sizing: border-box;   /* lebar elemen sudah termasuk padding & border */
}

.container {
    width: 90%;               /* 90% dari lebar layar */
    max-width: 1100px;        /* tapi tidak lebih dari 1100px di layar besar */
    margin: 0 auto;           /* posisikan di tengah */
}

img {
    max-width: 100%;          /* gambar tidak pernah lebih lebar dari wadahnya */
    height: auto;             /* tinggi menyesuaikan agar tidak gepeng */
}
```

**Kenapa `box-sizing: border-box`?** Tanpa aturan ini, elemen dengan `width: 100%` ditambah padding akan menjadi **lebih lebar dari 100%** dan keluar layar. Aturan ini membuat padding dan border dihitung **di dalam** lebar yang kamu tentukan. Tulis sekali di awal file CSS.

| Satuan | Artinya | Cocok untuk |
|--------|---------|-------------|
| `px` | Ukuran tetap | Garis tepi, detail kecil |
| `%` | Persen dari lebar elemen induk | Lebar container |
| `rem` | Kelipatan ukuran huruf dasar (biasanya 16px). `1.5rem` = 24px | Ukuran huruf, jarak |
| `vw` / `vh` | Persen dari lebar / tinggi layar | Bagian setinggi layar |

### 3. Media Query: "Kalau Layarnya Kecil, Ubah Ini"

```css
/* Aturan normal (layar lebar): 3 kolom */
.cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}

/* Hanya berlaku jika lebar layar 768px atau kurang */
@media (max-width: 768px) {
    .cards {
        grid-template-columns: 1fr;   /* jadi 1 kolom */
    }
}
```

Breakpoint yang umum dipakai:

| Lebar layar | Perangkat |
|-------------|-----------|
| ≤ 480px | HP |
| ≤ 768px | Tablet / HP besar |
| > 768px | Laptop & desktop |

Tulis media query **di bagian bawah** file CSS agar aturannya menimpa aturan sebelumnya.

### 4. Menguji Tampilan HP

1. Buka halaman di Chrome → tekan `F12`.
2. Klik ikon **Toggle device toolbar** (gambar HP & tablet) atau tekan `Ctrl+Shift+M`.
3. Pilih perangkat, misalnya *iPhone SE* (375px), atau isi lebar sendiri.
4. Periksa apakah ada **scroll horizontal**, teks terpotong, atau elemen bertumpuk.
5. Jika bisa, buka juga di HP sungguhan.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/index.html`](contoh/index.html) | Navbar, intro, dan tiga kartu |
| [`contoh/style.css`](contoh/style.css) | Container fleksibel + media query 768px (diberi komentar) |

Buka dengan Live Server, lalu perkecil jendela browser: di bawah 768px kartu menjadi 1 kolom dan navbar bersusun ke bawah.

---

## Praktik

Jadikan website UMKM milikmu responsif (salin dulu ke `minggu-06/`):

1. Pastikan **setiap** halaman memiliki meta viewport.
2. Tambahkan `* { box-sizing: border-box; }` dan `img { max-width: 100%; height: auto; }` di awal CSS.
3. Bungkus isi halaman dengan `.container` yang lebarnya 90% dan maksimal 1100px.
4. Buat media query `max-width: 768px`: grid produk menjadi 2 kolom, navbar bersusun ke bawah.
5. Buat media query `max-width: 480px`: grid produk menjadi 1 kolom.
6. Uji di Device Toolbar pada lebar 375px, 768px, dan layar penuh.

## Latihan

1. Perkecil ukuran judul `h1` di layar HP.
2. Pastikan tidak ada scroll horizontal di lebar 375px.
3. Catat di `catatan.txt` perubahan apa saja yang terjadi di setiap breakpoint.

> Setelah pertemuan ini, kamu sudah punya semua bekal tampilan untuk **Assignment 1**. Satu langkah lagi: mengunggahnya ke GitHub di Pertemuan 7.

---

## Cek Pemahaman

1. Apa yang dimaksud responsive web design?
2. Apa fungsi meta viewport? Apa yang terjadi jika tidak dipasang?
3. Mengapa lebar container memakai `%` dan `max-width`, bukan `px` saja?
4. Bacakan arti `@media (max-width: 768px) { ... }` dengan bahasamu sendiri.
5. Mengapa website harus diuji di lebih dari satu ukuran layar?

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Di HP halaman tampak kecil sekali | Lupa meta viewport | Tambahkan di `<head>` setiap halaman |
| Ada scroll ke samping | Ada elemen terlalu lebar (gambar atau `width` dalam px besar) | `img { max-width: 100%; }`, ganti `width` dengan `%`/`max-width` |
| Media query tidak berpengaruh | Ditulis **di atas** aturan normal sehingga tertimpa | Pindahkan media query ke bagian bawah file |
| Kurung tidak seimbang | Lupa `}` penutup media query | Media query punya dua lapis `{ }` |

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-06-Responsive-Web-Design.pdf` | Modul bacaan lengkap |
| `contoh/` | `index.html` + `style.css` |

## Referensi

- MDN — [Responsive web design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)
- MDN — [Using media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 05 — CSS Layout](../05-css-layout-flexbox-grid/README.md) | [Pertemuan 07 — Git, GitHub & Dokumentasi](../07-git-github-dokumentasi/README.md) |
