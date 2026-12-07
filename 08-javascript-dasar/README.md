# Pertemuan 08 — JavaScript Dasar

**Fase 1A · Frontend · Pertemuan 8 · Menuju Assignment 2**

> HTML menyusun isi, CSS mengatur tampilan, dan JavaScript membuat halaman bisa **berpikir**: menghitung, memilih, dan mengulang.

---

## Di Pertemuan Ini

Kamu mulai belajar bahasa pemrograman pertama di DAWET. Hasil program di pertemuan ini ditampilkan di **Console** browser, belum di halaman. Mengubah halaman dengan JavaScript dipelajari di Pertemuan 9.

> Sudah pernah belajar dasar pemrograman (misalnya Python atau C++) di kuliah? Konsepnya sama: variabel, percabangan, perulangan, fungsi. Yang berbeda hanya cara menulisnya.

Setelah selesai, kamu bisa:

1. Menghubungkan file JavaScript ke HTML dan memakai Console.
2. Membuat variabel dan mengenali tipe data dasar.
3. Memakai operator, percabangan (`if`), dan perulangan (`for`).
4. Membuat fungsi dengan parameter dan `return`.
5. Mengolah array dan object sederhana.

## Sebelum Mulai

- [ ] Sudah menyelesaikan Pertemuan 1–7 (dan sebaiknya Assignment 1).
- [ ] Sudah tahu cara membuka DevTools (`F12`).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Console** | Tab di DevTools untuk melihat hasil program dan pesan error | `F12` → Console |
| **Variabel** | Kotak bernama untuk menyimpan data | `let total = 0;` |
| **String / Number / Boolean** | Teks / angka / benar-salah | `"Kopi"`, `15000`, `true` |
| **Operator** | Simbol untuk menghitung atau membandingkan | `+`, `===`, `&&` |
| **Percabangan** | Menjalankan kode jika syarat terpenuhi | `if (...) { }` |
| **Perulangan** | Menjalankan kode berulang kali | `for (...) { }` |
| **Fungsi** | Kumpulan kode bernama yang bisa dipanggil berkali-kali | `function hitung() { }` |
| **Array** | Daftar data; urutannya dimulai dari **0** | `["Kopi", "Teh"]` |
| **Object** | Data berpasangan *nama: nilai* | `{ nama: "Kopi", harga: 15000 }` |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-08-JavaScript-Dasar.pdf`](materi/Modul-08-JavaScript-Dasar.pdf).
3. Buka [`contoh/index.html`](contoh/index.html), tekan `F12` → **Console**, lalu baca [`contoh/script.js`](contoh/script.js) baris demi baris.
4. Kerjakan **Praktik Terpadu**, **Latihan**, lalu **Evaluasi Pemahaman**.

---

## Ringkasan Materi

### 1. Peran JavaScript

| Teknologi | Peran |
|-----------|-------|
| HTML | Struktur dan konten |
| CSS | Tampilan |
| JavaScript | Logika dan interaksi |

JavaScript dapat ditambahkan lewat `<script src="script.js"></script>` sebelum `</body>`, atau langsung di dalam `<script>`.

```javascript
console.log("Hello, DAWET!");
```

Console (buka **DevTools → Console**) dipakai untuk melihat hasil program dan membantu *debugging*.

### 2. Variabel dan Tipe Data

```javascript
let total = 0;        // bisa diubah
const nama = "DAWET"; // tidak bisa di-reassign
```

| Tipe | Contoh |
|------|--------|
| String | `"Kopi Susu"` |
| Number | `15000` |
| Boolean | `true` / `false` |
| Array | `["HTML", "CSS"]` |
| Object | `{ nama: "Kopi", harga: 15000 }` |

Gunakan `typeof` untuk memeriksa tipe data.

### 3. Operator

```javascript
// Aritmatika
10 + 5;  10 - 5;  10 * 5;  10 / 5;  10 % 3;

// Perbandingan (gunakan === dan !==)
10 === 10;  10 !== 5;  10 > 5;  10 <= 5;

// Logika
true && false;  true || false;  !true;
```

`===` membandingkan nilai **dan** tipe, sehingga lebih aman daripada `==`.

### 4. Percabangan

```javascript
if (totalBelanja >= 50000) {
    console.log("Selamat, Anda mendapat diskon!");
} else if (totalBelanja >= 30000) {
    console.log("Hampir dapat diskon.");
} else {
    console.log("Belum memenuhi syarat diskon.");
}

switch (hari) {
    case "Senin":
        console.log("Awal minggu");
        break;
    default:
        console.log("Hari biasa");
}
```

### 5. Perulangan

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i);
}

let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}
```

`break` menghentikan perulangan; `continue` melewati iterasi saat ini.

### 6. Fungsi

```javascript
function hitungTotal(harga, jumlah) {   // function declaration
    return harga * jumlah;
}

const hitungTotal2 = function (harga, jumlah) {  // function expression
    return harga * jumlah;
};

const hitungTotal3 = (harga, jumlah) => harga * jumlah; // arrow function
```

**Parameter** adalah variabel di definisi fungsi; **argument** adalah nilai yang dikirim saat pemanggilan.

### 7. Array

```javascript
const produk = ["Kopi", "Roti", "Teh"];

produk[0];        // "Kopi" — index dimulai dari 0
produk.length;    // 3
produk.push("Susu");
produk.pop();
produk.forEach((item) => console.log(item));
```

### 8. Object

```javascript
const produk = {
    nama: "Kopi Susu",
    harga: 15000,
    stok: 10
};

produk.nama;        // "Kopi Susu"
produk["harga"];    // 15000
produk.stok = 8;    // mengubah properti
```

**Array of objects** dipakai untuk menyimpan banyak data terstruktur, misalnya daftar produk.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/index.html`](contoh/index.html) | Halaman berisi petunjuk membuka Console |
| [`contoh/script.js`](contoh/script.js) | Program perhitungan belanja (bagian *Praktik Terpadu*), diberi komentar bernomor |

Coba ubah jumlah barang di `script.js`, simpan, lalu refresh halaman. Apakah pesan diskonnya berubah?

---

## Praktik Terpadu: Sistem Perhitungan Belanja

Buat `script.js` berisi data produk (kode lengkapnya juga ada di `contoh/script.js`), lalu hitung total belanja dan tentukan diskon.

```javascript
const daftarProduk = [
    { nama: "Kopi Susu", harga: 15000, jumlah: 2 },
    { nama: "Roti Bakar", harga: 12000, jumlah: 1 },
    { nama: "Teh Manis", harga: 8000, jumlah: 3 }
];

function hitungTotal(harga, jumlah) {
    return harga * jumlah;
}

let totalBelanja = 0;

console.log("DAFTAR BELANJA");

for (const produk of daftarProduk) {
    const subtotal = hitungTotal(produk.harga, produk.jumlah);
    totalBelanja += subtotal;
    console.log(produk.nama + ": Rp" + subtotal);
}

console.log("----------------");
console.log("Total: Rp" + totalBelanja);

if (totalBelanja >= 50000) {
    console.log("Selamat, Anda mendapat diskon!");
} else {
    console.log("Belum memenuhi syarat diskon.");
}
```

Program ini menggabungkan **array of objects**, **fungsi**, **perulangan**, **variabel**, **operator**, dan **percabangan**. Hubungkan `script.js` ke HTML, buka halaman, lalu lihat hasilnya di tab Console.

---

## Latihan Mandiri

1. **Variabel & operator** — buat variabel nama toko, nama produk, harga, jumlah; hitung total dan tampilkan dengan `console.log()`.
2. **Percabangan** — tentukan pesan berdasarkan `stok`: `> 0` → "Produk tersedia", `0` → "Produk habis", `< 0` → "Data stok tidak valid".
3. **Perulangan** — buat array minimal lima nama produk, tampilkan semuanya ke console.
4. **Fungsi** — buat `hitungDiskon(harga, persentase)` yang mengembalikan harga setelah diskon. Contoh: `hitungDiskon(100000, 10)` → `90000`.
5. **Object & array** — buat `daftarProduk` berisi minimal tiga object (`nama`, `harga`, `stok`), lalu tampilkan nama, harga, total stok, dan produk yang stoknya lebih dari nol.

---

## Evaluasi Pemahaman

1. Apa perbedaan `let` dan `const`?
2. Apa perbedaan tipe data String, Number, dan Boolean?
3. Mengapa `===` lebih disarankan daripada `==`?
4. Kapan menggunakan percabangan `if-else`?
5. Apa perbedaan perulangan `for` dan `while`?
6. Apa perbedaan parameter dan argument?
7. Mengapa index array dimulai dari nol?
8. Apa perbedaan array dan object?
9. Mengapa array of objects berguna untuk menyimpan data produk?
10. Jelaskan cara kerja program perhitungan belanja pada modul ini.

**Kriteria penyelesaian:** mampu membuat file JS eksternal dan menghubungkannya ke HTML, memakai console, membuat variabel dan tipe data dasar, memakai operator, percabangan, perulangan, fungsi dengan parameter & return, serta mengolah array dan object tanpa sekadar menyalin contoh.

---

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Console kosong | File JS belum terhubung, atau nama/path di `src` salah | Periksa `<script src="script.js">` |
| `Uncaught ReferenceError: ... is not defined` | Nama variabel salah ketik (huruf besar/kecil berbeda) | `totalBelanja` ≠ `totalbelanja` |
| `Uncaught SyntaxError` | Kurung, kutip, atau kurawal tidak lengkap | Lihat nomor baris di pesan error, lalu periksa sekitarnya |
| `"15000" + 1000` menjadi `"150001000"` | Salah satu nilai bertipe string | Pastikan angka tidak ditulis dalam tanda kutip |

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-08-JavaScript-Dasar.pdf` | Modul bacaan lengkap |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/` | `index.html` + `script.js` |

## Referensi

- MDN — [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- MDN — [JavaScript First Steps](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting)
- MDN — [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [javascript.info](https://javascript.info/)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 07 — Git, GitHub & Dokumentasi](../07-git-github-dokumentasi/README.md) | [Pertemuan 09 — DOM Manipulation](../09-dom-manipulation/README.md) |
