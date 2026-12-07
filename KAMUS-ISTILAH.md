# Kamus Istilah DAWET

> Penjelasan istilah teknis dengan bahasa sehari-hari. Istilah dikelompokkan sesuai urutan pertemuan, jadi kamu bisa membacanya sedikit demi sedikit.

Tekan `Ctrl+F` di browser untuk mencari istilah dengan cepat.

---

## Daftar Isi

- [Web & Alat Kerja](#web--alat-kerja) — Pertemuan 0–1
- [HTML](#html) — Pertemuan 1–3
- [CSS](#css) — Pertemuan 4
- [Layout & Responsive](#layout--responsive) — Pertemuan 5–6
- [Git & GitHub](#git--github) — Pertemuan 7
- [JavaScript](#javascript) — Pertemuan 8
- [DOM & Event](#dom--event) — Pertemuan 9
- [Form & Penyimpanan Data](#form--penyimpanan-data) — Pertemuan 10

---

## Web & Alat Kerja

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Website** | Kumpulan halaman yang saling terhubung dan bisa dibuka lewat internet | Website toko, website kampus |
| **Halaman web** | Satu "lembar" website, biasanya satu file `.html` | `index.html`, `kontak.html` |
| **Browser** | Aplikasi untuk membuka halaman web | Chrome, Edge, Firefox |
| **Client** | Pihak yang meminta halaman, yaitu browser di perangkat pengguna | Laptopmu saat membuka website |
| **Server** | Komputer yang menyimpan website dan mengirimkannya saat diminta | Komputer milik penyedia hosting |
| **Frontend** | Bagian website yang dilihat dan dipakai pengguna (tampilan) | Tombol, menu, warna |
| **Backend** | Bagian di balik layar: server, penyimpanan data, logika | Menyimpan data pendaftaran ke database |
| **Code editor** | Aplikasi untuk menulis kode | Visual Studio Code |
| **VS Code** | Singkatan Visual Studio Code, code editor yang dipakai di DAWET | — |
| **Ekstensi** | Fitur tambahan untuk sebuah aplikasi | Live Server di VS Code |
| **Live Server** | Ekstensi VS Code yang membuka halaman di browser dan me-refresh otomatis saat file disimpan | Klik kanan → *Open with Live Server* |
| **DevTools** | Alat bawaan browser untuk melihat dan memeriksa isi halaman. Dibuka dengan `F12` | Tab Elements, Console |
| **Inspect** | Membuka DevTools tepat pada elemen yang diklik kanan | Klik kanan → *Inspect* |
| **File** | Satu dokumen yang tersimpan di komputer | `index.html` |
| **Folder / direktori** | Wadah berisi file dan folder lain | `DAWET/minggu-02/` |
| **Ekstensi file** | Akhiran nama file yang menunjukkan jenisnya | `.html`, `.css`, `.js` |
| **Refresh** | Memuat ulang halaman agar perubahan terlihat. Tombol `F5` | — |
| **URL** | Alamat sebuah halaman web | `https://www.google.com` |

---

## HTML

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **HTML** | *HyperText Markup Language*. Bahasa untuk menyusun **isi dan struktur** halaman: mana judul, paragraf, gambar | — |
| **Markup language** | Bahasa "penanda": memberi tanda pada teks, bukan memberi perintah/logika | HTML |
| **Tag** | Penanda dalam kurung sudut `< >` | `<p>` dan `</p>` |
| **Tag pembuka / penutup** | Awal dan akhir sebuah elemen. Tag penutup memakai garis miring `/` | `<h1>` … `</h1>` |
| **Elemen** | Satu kesatuan: tag pembuka + isi + tag penutup | `<p>Halo</p>` |
| **Atribut** | Informasi tambahan yang ditulis di dalam tag pembuka | `href="..."`, `src="..."` |
| **Nilai atribut** | Isi dari sebuah atribut, ditulis di dalam tanda kutip | `"kontak.html"` |
| **`<!DOCTYPE html>`** | Baris pertama file HTML yang memberi tahu browser bahwa ini dokumen HTML versi terbaru | — |
| **`<head>`** | Bagian informasi tentang halaman. Isinya **tidak tampil** di layar | `<title>`, `<meta>`, `<link>` |
| **`<body>`** | Bagian isi halaman yang **tampil** di layar | Judul, paragraf, gambar |
| **Metadata / `<meta>`** | Data tentang halaman, misalnya jenis huruf yang dipakai | `<meta charset="UTF-8">` |
| **charset UTF-8** | Pengaturan agar semua huruf dan simbol tampil dengan benar | — |
| **Heading** | Judul dan subjudul, dari `<h1>` (paling penting) sampai `<h6>` | `<h1>Warung Berkah</h1>` |
| **Paragraf** | Blok teks biasa, ditulis dengan `<p>` | — |
| **List** | Daftar. `<ul>` tanpa nomor, `<ol>` bernomor, setiap isi memakai `<li>` | Daftar menu |
| **Link / hyperlink** | Teks atau gambar yang bisa diklik untuk pindah halaman, dibuat dengan `<a>` | `<a href="kontak.html">Kontak</a>` |
| **`href`** | Atribut berisi alamat tujuan link | `href="https://wa.me/62..."` |
| **`src`** | Atribut berisi lokasi file, misalnya gambar | `src="images/menu.jpg"` |
| **`alt`** | Teks pengganti gambar, dibaca pembaca layar dan muncul jika gambar gagal dimuat | `alt="Foto nasi goreng"` |
| **Komentar** | Catatan di dalam kode yang tidak ditampilkan browser | `<!-- ini komentar -->` |
| **Path** | "Alamat" sebuah file dilihat dari file yang sedang dibuka | `images/logo.png` |
| **Relative path** | Path yang dihitung dari lokasi file saat ini | `tentang.html`, `../index.html` |
| **`../`** | Artinya "naik satu folder" | `../index.html` |
| **Link eksternal** | Link ke website lain, memakai alamat lengkap `https://...` | Link Instagram |
| **Link internal** | Link ke halaman lain di website yang sama | `href="produk.html"` |
| **Multi-page** | Website yang terdiri dari beberapa halaman | Beranda, Tentang, Kontak |
| **Navigasi / `<nav>`** | Kumpulan link untuk berpindah halaman | Menu di bagian atas website |
| **Semantic HTML** | Memakai tag sesuai **makna** isinya, bukan sekadar tampilannya | `<header>`, `<main>`, `<footer>` |
| **`<header>` / `<main>` / `<footer>`** | Bagian kepala, isi utama, dan penutup halaman | — |
| **`<section>`** | Satu bagian halaman yang membahas satu tema | Bagian "Menu Favorit" |
| **`<article>`** | Isi yang bisa berdiri sendiri | Satu pengumuman atau berita |
| **`<div>`** | Kotak pembungkus **tanpa makna khusus**. Dipakai untuk mengelompokkan elemen agar mudah diatur dengan CSS | Kotak kartu produk |
| **Aksesibilitas** | Usaha agar website bisa dipakai semua orang, termasuk penyandang disabilitas | Memberi `alt` pada gambar |

---

## CSS

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **CSS** | *Cascading Style Sheets*. Bahasa untuk mengatur **tampilan**: warna, ukuran, jarak, posisi | — |
| **Aturan CSS** | Satu perintah tampilan: selector + kurung kurawal berisi property dan value | `p { color: blue; }` |
| **Selector** | Bagian yang memilih elemen mana yang diberi gaya | `p`, `.menu`, `#judul` |
| **Property** | Hal yang ingin diatur | `color`, `font-size` |
| **Value** | Nilai untuk property tersebut | `blue`, `18px` |
| **Inline / internal / external CSS** | Tiga cara menulis CSS: di dalam tag, di dalam `<style>`, atau di file `.css` terpisah (**disarankan**) | `<link rel="stylesheet" href="style.css">` |
| **`class`** | Label pada elemen yang **boleh dipakai berulang**. Di CSS diawali titik `.` | `class="kartu"` → `.kartu { }` |
| **`id`** | Label **unik**, hanya untuk satu elemen di satu halaman. Di CSS diawali pagar `#` | `id="judul"` → `#judul { }` |
| **Kode warna HEX** | Cara menulis warna dengan `#` dan 6 karakter | `#19375f` (biru tua) |
| **`px` (pixel)** | Satuan ukuran tetap, titik terkecil di layar | `16px` |
| **`font-family`** | Jenis huruf | `Arial, sans-serif` |
| **Box model** | Setiap elemen dianggap kotak berlapis: isi → padding → border → margin | — |
| **Padding** | Jarak **di dalam** kotak, antara isi dan garis tepi | `padding: 16px;` |
| **Border** | Garis tepi kotak | `border: 1px solid black;` |
| **Margin** | Jarak **di luar** kotak, antara kotak dengan kotak lain | `margin: 12px;` |
| **`display`** | Mengatur cara elemen ditampilkan, misalnya `block`, `inline-block`, `flex`, `grid` | — |
| **Block / inline** | Elemen *block* selalu mulai di baris baru dan memenuhi lebar (`<p>`, `<div>`). Elemen *inline* berjajar dalam satu baris (`<a>`) | — |
| **Pseudo-class `:hover`** | Gaya yang berlaku saat kursor mouse berada di atas elemen | `a:hover { color: red; }` |

---

## Layout & Responsive

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Layout** | Tata letak: posisi dan susunan elemen di halaman | Menu di kiri, konten di kanan |
| **Container** | Elemen **induk** yang membungkus elemen lain | `<div class="cards">` |
| **Item** | Elemen **anak** di dalam container | Setiap `<div class="card">` |
| **Induk / anak** | Elemen yang membungkus disebut induk; yang dibungkus disebut anak | `<ul>` induk dari `<li>` |
| **Flexbox** | Cara menyusun item dalam **satu arah**: baris atau kolom | Navbar |
| **Grid** | Cara menyusun item dalam **baris dan kolom** sekaligus, seperti tabel | Daftar kartu produk |
| **Main axis / cross axis** | Di Flexbox: sumbu utama (arah susunan item) dan sumbu silang (tegak lurus dengannya) | Jika arahnya baris, sumbu utama = horizontal |
| **`justify-content`** | Mengatur posisi item di sepanjang sumbu utama | `space-between` |
| **`align-items`** | Mengatur posisi item di sepanjang sumbu silang | `center` |
| **`gap`** | Jarak antar-item | `gap: 20px;` |
| **`fr`** | Satuan Grid: "satu bagian" dari ruang yang tersisa | `repeat(3, 1fr)` = 3 kolom sama lebar |
| **Navbar** | Bar navigasi di bagian atas halaman | Logo + menu |
| **Responsive** | Tampilan menyesuaikan ukuran layar: HP, tablet, laptop | Kartu 3 kolom di laptop, 1 kolom di HP |
| **Viewport** | Area layar yang dipakai untuk menampilkan halaman | Layar HP ±375px |
| **Meta viewport** | Baris di `<head>` agar halaman tampil pas di layar HP | `<meta name="viewport" ...>` |
| **Satuan relatif** | Ukuran yang mengikuti ukuran lain, bukan angka tetap | `%`, `rem`, `vw` |
| **`%`** | Persen dari ukuran elemen induk | `width: 90%;` |
| **`rem`** | Ukuran yang mengikuti ukuran huruf dasar halaman (biasanya 16px). `2rem` = 32px | `font-size: 2rem;` |
| **`vw` / `vh`** | Persen dari lebar / tinggi layar | `100vh` = setinggi layar |
| **`max-width`** | Batas lebar maksimal | `max-width: 1100px;` |
| **`box-sizing: border-box`** | Membuat lebar elemen sudah termasuk padding dan border, sehingga ukuran lebih mudah ditebak | `* { box-sizing: border-box; }` |
| **Media query** | Aturan CSS yang hanya berlaku pada ukuran layar tertentu | `@media (max-width: 768px) { }` |
| **Breakpoint** | Lebar layar tempat tampilan mulai berubah | `768px`, `480px` |
| **Scroll horizontal** | Halaman bisa digeser ke samping karena ada elemen yang terlalu lebar. Ini tanda tampilan belum responsif | — |
| **Device Toolbar** | Tombol di DevTools untuk meniru layar HP atau tablet | Ikon HP di DevTools |

---

## Git & GitHub

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Git** | Aplikasi di laptop yang mencatat riwayat perubahan file, seperti "mesin waktu" | — |
| **GitHub** | Website untuk menyimpan proyek Git secara online dan membagikannya | github.com |
| **Version control** | Sistem pencatat versi/riwayat perubahan file | Git |
| **Repository (repo)** | Folder proyek yang riwayatnya dicatat Git | `dawet-assignment-1-nama` |
| **Local / remote** | *Local* = di laptopmu; *remote* = di GitHub | — |
| **Terminal** | Jendela untuk mengetik perintah teks ke komputer. Di VS Code: menu **Terminal → New Terminal** | — |
| **Perintah (command)** | Instruksi yang diketik di terminal | `git status` |
| **Working directory** | Folder tempat kamu mengedit file | — |
| **Staging area** | "Ruang tunggu" berisi perubahan yang akan disimpan ke riwayat | `git add .` |
| **Commit** | Menyimpan satu titik riwayat perubahan beserta pesan penjelasnya | `git commit -m "Menambah halaman produk"` |
| **Push** | Mengirim commit dari laptop ke GitHub | `git push` |
| **Pull** | Mengambil perubahan terbaru dari GitHub ke laptop | `git pull` |
| **Clone** | Menyalin repository dari GitHub ke laptop | `git clone URL` |
| **Branch** | Jalur pengerjaan terpisah. Di DAWET cukup memakai branch utama `main` | `main` |
| **Origin** | Nama default untuk alamat repository di GitHub | `git remote add origin URL` |
| **Public / private** | Repository yang bisa dilihat siapa saja / hanya kamu | Tugas DAWET wajib **public** |
| **README.md** | File penjelasan proyek, otomatis tampil di halaman GitHub | — |
| **Markdown (`.md`)** | Format teks sederhana untuk dokumentasi. `#` untuk judul, `-` untuk daftar | `# Judul` |
| **GitHub Pages** | Layanan gratis GitHub untuk menampilkan website dari repository agar bisa dibuka siapa saja | `username.github.io/nama-repo` |
| **Deploy** | Mengonlinekan website agar bisa diakses orang lain | Lewat GitHub Pages |

---

## JavaScript

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **JavaScript (JS)** | Bahasa pemrograman yang membuat halaman bisa **bereaksi**: menghitung, merespons klik, memeriksa isian | — |
| **Console** | Tab di DevTools untuk melihat hasil `console.log()` dan pesan error | `F12` → Console |
| **`console.log()`** | Perintah untuk menampilkan sesuatu di Console | `console.log("Halo");` |
| **Debugging** | Mencari dan memperbaiki kesalahan (bug) di kode | — |
| **Error** | Pesan bahwa ada yang salah di kode. Biasanya muncul merah di Console | `ReferenceError` |
| **Variabel** | "Kotak" bernama untuk menyimpan data | `let total = 0;` |
| **`let` / `const`** | Cara membuat variabel. `let` bisa diubah nilainya, `const` tidak | `const nama = "DAWET";` |
| **Tipe data** | Jenis data | — |
| **String** | Data teks, ditulis di dalam tanda kutip | `"Kopi Susu"` |
| **Number** | Data angka | `15000` |
| **Boolean** | Data benar/salah: `true` atau `false` | `true` |
| **Operator** | Simbol untuk menghitung atau membandingkan | `+`, `*`, `===`, `&&` |
| **`===`** | Memeriksa apakah dua nilai **sama persis** (nilai dan tipe) | `5 === 5` → `true` |
| **Percabangan (`if`)** | Menjalankan kode hanya jika sebuah syarat terpenuhi | `if (total >= 50000) { ... }` |
| **Perulangan (`for`, `while`)** | Menjalankan kode berkali-kali | Menampilkan semua produk |
| **Fungsi** | Kumpulan kode yang diberi nama dan bisa dipanggil berkali-kali | `function hitungTotal() { }` |
| **Parameter / argumen** | *Parameter* = "wadah" input saat membuat fungsi; *argumen* = nilai yang dikirim saat memanggilnya | `hitungTotal(harga)` / `hitungTotal(15000)` |
| **`return`** | Mengembalikan hasil dari sebuah fungsi | `return harga * jumlah;` |
| **Arrow function** | Cara singkat menulis fungsi dengan `=>` | `(a, b) => a + b` |
| **Array** | Daftar data dalam satu variabel. Urutan dimulai dari **0** | `["Kopi", "Teh"]` |
| **Index** | Nomor urut item di array, dimulai dari 0 | `produk[0]` = item pertama |
| **Object** | Kumpulan data berpasangan *nama: nilai* | `{ nama: "Kopi", harga: 15000 }` |
| **Properti object** | Satu pasangan nama–nilai di dalam object | `produk.harga` |
| **Array of objects** | Array yang isinya object, cocok untuk daftar produk | `[{...}, {...}]` |
| **Method** | Fungsi yang "menempel" pada data | `produk.push()`, `teks.trim()` |
| **Komentar JS** | Catatan di kode JS: `//` untuk satu baris | `// hitung total` |

---

## DOM & Event

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **DOM** | *Document Object Model*. "Peta" halaman yang dibuat browser dari HTML, sehingga JavaScript bisa membaca dan mengubah isi halaman | — |
| **`document`** | Pintu masuk JavaScript ke seluruh halaman | `document.getElementById(...)` |
| **Memilih elemen** | Mengambil elemen HTML agar bisa diubah lewat JavaScript | `document.querySelector(".kartu")` |
| **`textContent`** | Isi teks sebuah elemen. Aman untuk menampilkan isian pengguna | `judul.textContent = "Halo";` |
| **`innerHTML`** | Isi HTML sebuah elemen. **Hindari** untuk isian pengguna | — |
| **`classList`** | Cara menambah, menghapus, atau mengganti class elemen | `classList.toggle("dark")` |
| **Event** | Kejadian di halaman, misalnya klik atau mengetik | `click`, `input`, `submit` |
| **Event listener** | "Pendengar" yang menjalankan fungsi saat event terjadi | `tombol.addEventListener("click", ...)` |
| **`defer`** | Atribut `<script>` agar JS dijalankan setelah HTML selesai dibaca | `<script src="script.js" defer>` |
| **`createElement` / `appendChild`** | Membuat elemen baru lalu memasukkannya ke halaman | Menambah item daftar |
| **`null`** | Artinya "tidak ada". Muncul jika elemen yang dicari tidak ditemukan | Error `Cannot read properties of null` |

---

## Form & Penyimpanan Data

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Form** | Formulir isian di halaman web | Form pendaftaran |
| **Input** | Kolom isian | `<input type="email">` |
| **`<label>`** | Nama/keterangan untuk sebuah kolom isian | `<label for="email">Email</label>` |
| **`select` / `textarea` / `checkbox`** | Pilihan dropdown / kolom teks panjang / kotak centang | — |
| **`.value` / `.checked`** | Cara JavaScript membaca isi input / status checkbox | `input.value` |
| **Submit** | Mengirim formulir | Tombol "Daftar" |
| **Reload** | Halaman dimuat ulang dari awal | Terjadi otomatis saat form dikirim |
| **`preventDefault()`** | Mencegah perilaku bawaan browser, misalnya reload saat submit | `event.preventDefault();` |
| **Validasi** | Memeriksa apakah isian sudah lengkap dan benar | Email harus ada `@` |
| **`trim()`** | Menghapus spasi di awal dan akhir teks | `"  Kopi ".trim()` → `"Kopi"` |
| **Regex** | *Regular expression*. Pola untuk mengecek format teks | Pola nomor HP `08...` |
| **Render** | Menampilkan data menjadi elemen di halaman | Data array → kartu produk |
| **`filter()`** | Mengambil sebagian isi array yang memenuhi syarat | Pencarian produk |
| **localStorage** | Tempat penyimpanan kecil di browser. Data tetap ada walau halaman di-refresh | Menyimpan tema gelap |
| **JSON** | Format teks untuk menyimpan data array/object | `'[{"nama":"Kopi"}]'` |
| **`JSON.stringify()` / `JSON.parse()`** | Mengubah data menjadi teks JSON / mengembalikannya menjadi data | — |
| **Dark mode** | Tema tampilan gelap | — |

---

> Ada istilah yang belum ada di kamus ini? Sampaikan ke pengurus DAWET agar ditambahkan.
