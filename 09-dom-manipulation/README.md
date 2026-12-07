# Pertemuan 09 — DOM Manipulation & Events

**Fase 1A · Frontend · Pertemuan 9 · Menuju Assignment 2**

> Membuat halaman bereaksi: tombol diklik, teks berubah, dan daftar bertambah.

---

## Di Pertemuan Ini

Di Pertemuan 8, hasil JavaScript hanya tampil di Console. Sekarang JavaScript akan **mengubah halaman** itu sendiri: mengganti teks, mengubah warna, dan menambah elemen saat pengguna mengklik tombol.

Setelah selesai, kamu bisa:

1. Menjelaskan apa itu DOM dengan bahasa sederhana.
2. Memilih elemen HTML lewat JavaScript.
3. Mengubah teks, atribut, dan class elemen.
4. Menjalankan kode saat pengguna mengklik atau mengetik (*event*).
5. Membuat dan menghapus elemen.

## Sebelum Mulai

- [ ] Paham variabel, fungsi, dan array ([Pertemuan 08](../08-javascript-dasar/README.md)).
- [ ] Ingat cara memberi `id` dan `class` pada elemen HTML (Pertemuan 4).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **DOM** | "Peta" halaman yang dibuat browser dari HTML. Lewat peta inilah JavaScript mengubah halaman | — |
| **`document`** | Pintu masuk JavaScript ke halaman | `document.getElementById("judul")` |
| **Memilih elemen** | Mengambil elemen HTML ke dalam variabel | `const judul = ...` |
| **`textContent`** | Isi teks elemen | `judul.textContent = "Halo"` |
| **`classList`** | Menambah/menghapus class | `classList.toggle("dark")` |
| **Event** | Kejadian: klik, mengetik, memilih | `click`, `input` |
| **Event listener** | "Pendengar" yang menjalankan fungsi saat event terjadi | `addEventListener("click", ...)` |
| **`defer`** | Menunda JS sampai HTML selesai dibaca | `<script src="script.js" defer>` |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-09-DOM-Manipulation.pdf`](materi/Modul-09-DOM-Manipulation.pdf).
3. Buka [`contoh/umkm-interaktif/index.html`](contoh/umkm-interaktif/index.html) dan klik kedua tombolnya.
4. Kerjakan **Latihan Mandiri**, lalu **Evaluasi Pemahaman**.

---

## Ringkasan Materi

### 1. Apa Itu DOM?

Saat browser membuka file HTML, browser mengubahnya menjadi **Document Object Model (DOM)**: struktur pohon (*tree*) berisi objek-objek yang mewakili setiap elemen. JavaScript tidak mengubah file HTML, melainkan mengubah DOM yang sedang ditampilkan browser.

```
document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        └── p
```

### 2. Menghubungkan JavaScript

```html
<head>
    <script src="script.js" defer></script>
</head>
```

`defer` membuat script dijalankan **setelah** seluruh HTML selesai dibaca, sehingga elemen sudah tersedia saat dipilih.

### 3. Memilih Elemen

```javascript
const judul = document.getElementById("judul");        // berdasarkan id
const tombol = document.querySelector(".btn-utama");   // elemen pertama yang cocok
const semuaKartu = document.querySelectorAll(".card"); // semua elemen yang cocok (NodeList)
```

| Method | Mengembalikan | Selector |
|--------|---------------|----------|
| `getElementById()` | 1 elemen | hanya id (tanpa `#`) |
| `querySelector()` | 1 elemen pertama | selector CSS apa pun |
| `querySelectorAll()` | NodeList (banyak) | selector CSS apa pun |

### 4. Mengubah Konten

```javascript
judul.textContent = "Warung Nusantara";        // teks biasa (aman)
kotak.innerHTML = "<strong>Promo!</strong>";   // menafsirkan HTML
```

Gunakan `textContent` untuk teks, terutama yang berasal dari input pengguna. `innerHTML` hanya untuk HTML yang kamu tulis sendiri.

### 5. Mengubah Atribut dan Tampilan

```javascript
gambar.setAttribute("src", "img/kopi.jpg");
kotak.style.backgroundColor = "#19375f";   // style langsung

kotak.classList.add("aktif");
kotak.classList.remove("aktif");
kotak.classList.toggle("dark");            // tambah jika belum ada, hapus jika sudah ada
```

Lebih disarankan mengatur tampilan lewat **class** (`classList`) daripada `style` langsung, agar CSS tetap terkumpul di file CSS.

### 6. Events

```javascript
tombol.addEventListener("click", () => {
    console.log("Tombol diklik!");
});

input.addEventListener("input", (event) => {
    preview.textContent = event.target.value;
});

pilihan.addEventListener("change", () => {
    console.log(pilihan.value);
});
```

| Event | Terjadi saat |
|-------|--------------|
| `click` | Elemen diklik |
| `input` | Isi input berubah (setiap ketikan) |
| `change` | Nilai berubah dan dikonfirmasi (select, checkbox) |

### 7. Membuat dan Menghapus Elemen

```javascript
const item = document.createElement("li");
item.textContent = "Teh Tarik";
daftarProduk.appendChild(item);   // tambahkan ke dalam ul

item.remove();                    // hapus elemen
```

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/umkm-interaktif/index.html`](contoh/umkm-interaktif/index.html) | Halaman toko dengan tombol *Ubah Informasi* dan *Tambah Produk* |
| `contoh/umkm-interaktif/style.css` | Tampilan |
| [`contoh/umkm-interaktif/script.js`](contoh/umkm-interaktif/script.js) | Memilih elemen, event klik, membuat elemen baru (diberi komentar) |

Coba ubah teks `"Produk Baru"` di `script.js` menjadi nama produk lain, lalu klik tombolnya lagi.

---

## Studi Kasus: Interaksi Website UMKM

Kode lengkapnya ada di folder `contoh/umkm-interaktif/`. Coba buat ulang sendiri di folder `DAWET/minggu-09/umkm-interaktif/`. Halaman memiliki judul toko, deskripsi, tombol **Ubah Informasi**, daftar produk, dan tombol **Tambah Produk**.

```javascript
const deskripsi = document.getElementById("deskripsi");
const tombolUbah = document.getElementById("ubahDeskripsi");
const daftarProduk = document.getElementById("daftarProduk");
const tombolTambah = document.getElementById("tambahProduk");

tombolUbah.addEventListener("click", () => {
    deskripsi.textContent = "Kami menyediakan produk lokal berkualitas!";
});

tombolTambah.addEventListener("click", () => {
    const produkBaru = document.createElement("li");
    produkBaru.textContent = "Produk Baru";
    daftarProduk.appendChild(produkBaru);
});
```


---

## Kesalahan Umum

| Gejala | Penyebab umum | Solusi |
|--------|---------------|--------|
| `Cannot read properties of null` | Elemen tidak ditemukan: id salah ketik, atau script jalan sebelum HTML dibaca | Cek id, pakai `defer` |
| Tidak terjadi apa-apa saat klik | Event listener dipasang ke elemen yang salah | `console.log()` elemennya dulu |
| Teks input pengguna menjadi HTML | Memakai `innerHTML` untuk data pengguna | Gunakan `textContent` |
| Bingung kenapa error | Tidak membuka Console | Selalu buka **DevTools → Console** |

---

## Latihan Mandiri

1. **Mengubah teks** — klik tombol untuk mengubah heading dan paragraf.
2. **Mengubah tampilan** — tombol yang mengubah warna latar elemen dengan `classList.toggle()`.
3. **Input interaktif** — tampilkan isi input ke paragraf setiap kali pengguna mengetik (event `input`).
4. **Daftar produk** — tombol untuk menambah `li` baru dengan `createElement()` dan `appendChild()`.
5. **Website UMKM** — kembangkan studi kasus: tombol tampil/sembunyi deskripsi, tombol ubah nama toko, minimal tiga produk, tombol tambah produk, dan tetap nyaman di mobile.

---

## Evaluasi Pemahaman

1. Apa yang dimaksud dengan DOM?
2. Mengapa JavaScript membutuhkan DOM untuk mengubah halaman HTML?
3. Apa perbedaan `getElementById()` dan `querySelector()`?
4. Apa perbedaan `textContent` dan `innerHTML`?
5. Apa fungsi `classList.toggle()`?
6. Apa yang dimaksud dengan event?
7. Apa fungsi `addEventListener()`?
8. Apa perbedaan event `click`, `input`, dan `change`?
9. Apa fungsi `document.createElement()`?
10. Mengapa `defer` membantu memastikan elemen HTML tersedia sebelum script dijalankan?

**Kriteria penyelesaian:** mampu menjelaskan konsep DOM, menghubungkan JS ke HTML, memilih elemen, mengubah teks/atribut/class, memakai event listener, mengambil nilai input sederhana, membuat dan menambahkan elemen baru, serta menjelaskan cara kerja kode yang dibuat.

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-09-DOM-Manipulation.pdf` | Modul bacaan lengkap |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/umkm-interaktif/` | Kode studi kasus siap dibuka |

## Referensi

- MDN — [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)
- MDN — [Document](https://developer.mozilla.org/en-US/docs/Web/API/Document)
- MDN — [Element](https://developer.mozilla.org/en-US/docs/Web/API/Element)
- MDN — [addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- MDN — [Introduction to Events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 08 — JavaScript Dasar](../08-javascript-dasar/README.md) | [Pertemuan 10 — JS Lanjutan & Form](../10-js-lanjutan-form/README.md) |
