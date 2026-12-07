# Pertemuan 10 — JavaScript Lanjutan & Form

**Fase 1A · Frontend · Pertemuan 10 · Penutup Assignment 2**

> Form yang baik tidak hanya mengumpulkan data, tetapi juga memastikan datanya benar dan memberi tahu pengguna apa yang terjadi.

---

## Di Pertemuan Ini

Kamu akan membuat **form pendaftaran mitra UMKM** yang memeriksa isian pengguna, menampilkan pesan kesalahan, menampilkan data yang sudah terdaftar, dan menyimpannya di browser.

Setelah selesai, kamu bisa:

1. Menyusun formulir HTML yang rapi.
2. Mengambil isi `input`, `select`, `textarea`, dan `checkbox` dengan JavaScript.
3. Mengirim form **tanpa halaman dimuat ulang** (`preventDefault()`).
4. Memeriksa isian (validasi) dan menampilkan pesan error di bawah kolom yang salah.
5. Menampilkan data dari array ke halaman (*render*).
6. Menyimpan data di browser dengan `localStorage`.

## Sebelum Mulai

- [ ] Paham memilih elemen, `textContent`, `classList`, dan `addEventListener` ([Pertemuan 09](../09-dom-manipulation/README.md)).
- [ ] Paham array of objects dan fungsi ([Pertemuan 08](../08-javascript-dasar/README.md)).

## Istilah Baru

| Istilah | Arti sederhana | Contoh |
|---------|----------------|--------|
| **Form** | Formulir isian | Form pendaftaran |
| **`<label>`** | Nama kolom isian; `for`-nya harus sama dengan `id` input | `<label for="email">` |
| **Submit** | Mengirim form | Tombol *Daftar* |
| **Reload** | Halaman dimuat ulang dari awal (isian hilang) | — |
| **`preventDefault()`** | Mencegah browser melakukan reload saat submit | `event.preventDefault()` |
| **Validasi** | Memeriksa apakah isian lengkap dan benar | Email harus ada `@` |
| **`trim()`** | Membuang spasi di awal dan akhir teks | `" Kopi ".trim()` |
| **Regex** | Pola untuk mengecek format teks | Nomor HP diawali `08` |
| **Render** | Menampilkan data menjadi elemen di halaman | Array → kartu |
| **localStorage** | Penyimpanan kecil di browser, tetap ada setelah refresh | — |
| **JSON** | Format teks untuk menyimpan array/object | `JSON.stringify(data)` |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Baca modul lengkap: [`materi/Modul-10-JS-Lanjutan-Form.pdf`](materi/Modul-10-JS-Lanjutan-Form.pdf).
3. Buka [`contoh/index.html`](contoh/index.html) dan ikuti langkah di bagian **Studi Kasus**.
4. Baca [`contoh/script.js`](contoh/script.js). Setiap bagian diberi nomor dan komentar.
5. Kerjakan **Latihan Mandiri**, lalu **Evaluasi Pemahaman**.

---

## Ringkasan Materi

### 1. Anatomi Form

```html
<form id="formMitra" novalidate>
    <label for="namaUsaha">Nama Usaha</label>
    <input type="text" id="namaUsaha" name="namaUsaha">
    <small class="error" id="error-namaUsaha"></small>

    <button type="submit">Daftar Sekarang</button>
</form>
```

- `for` pada label **harus sama** dengan `id` input.
- `id` untuk JavaScript, `name` untuk pengiriman data ke server (Fase Backend).
- `novalidate` mematikan pesan validasi bawaan browser agar pesan diatur sendiri lewat JS.

### 2. Mengambil Nilai

```javascript
document.getElementById("namaUsaha").value.trim(); // input/select/textarea -> string
document.getElementById("setuju").checked;         // checkbox -> true/false
Number(document.getElementById("harga").value);    // string -> angka
```

### 3. Submit Tanpa Reload

```javascript
form.addEventListener("submit", (event) => {
    event.preventDefault();          // cegah reload
    const data = ambilDataForm();
    const errors = validasi(data);
    // ...
});
```

Pasang listener pada `submit` milik form (bukan `click` tombol), supaya menekan Enter juga tertangani.

### 4. Validasi

```javascript
function validasi(data) {
    const errors = {};
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const polaWhatsapp = /^08[0-9]{8,11}$/;   // 08 + 8-11 angka

    if (data.namaUsaha === "") errors.namaUsaha = "Nama usaha wajib diisi.";
    if (!polaEmail.test(data.email)) errors.email = "Format email belum benar.";
    if (!polaWhatsapp.test(data.whatsapp)) errors.whatsapp = "Nomor diawali 08, 10-13 angka.";
    if (!data.setuju) errors.setuju = "Centang persetujuan terlebih dahulu.";

    return errors; // kosong = semua valid
}

if (Object.keys(errors).length > 0) { /* masih ada error */ }
```

> Validasi frontend hanya membantu pengguna. Di Fase Backend, data **wajib** divalidasi ulang di server.

### 5. Menampilkan Pesan

```javascript
document.getElementById("error-email").textContent = "Format email belum benar.";
document.getElementById("email").classList.toggle("invalid", true); // tambah class merah
pesanStatus.textContent = "Berhasil didaftarkan!";
```

### 6. Render Data ke Halaman

```javascript
function render() {
    daftarMitra.textContent = "";            // kosongkan dulu
    mitra.forEach((item) => {
        const kartu = document.createElement("article");
        kartu.textContent = item.namaUsaha;  // textContent, BUKAN innerHTML
        daftarMitra.appendChild(kartu);
    });
}
```

Prinsip: **data adalah sumber kebenaran, tampilan mengikuti data.** Setiap data berubah, panggil `render()` lagi.

### 7. localStorage

```javascript
localStorage.setItem("dawet-mitra-umkm", JSON.stringify(mitra)); // simpan
const mitra = JSON.parse(localStorage.getItem("dawet-mitra-umkm")) || []; // muat
```

| Method | Fungsi |
|--------|--------|
| `setItem(key, value)` | Menyimpan string |
| `getItem(key)` | Mengambil string (`null` jika belum ada) |
| `removeItem(key)` | Menghapus data |
| `JSON.stringify()` / `JSON.parse()` | Array/object ↔ string |

Keterbatasan: data hanya ada di satu browser, bisa dihapus pengguna, dan **tidak boleh** berisi password atau data sensitif. Untuk data bersama, dibutuhkan server dan database (Fase 1B Backend).

---

## Studi Kasus: Form Pendaftaran Mitra UMKM

Buka `contoh/index.html` dengan Live Server, lalu coba:

1. Tekan **Daftar Sekarang** tanpa mengisi apa pun → semua pesan error muncul.
2. Isi email `nama@email` → pesan format email muncul.
3. Isi semua field dengan benar → kartu mitra muncul di sebelah kanan.
4. Refresh halaman → data tetap ada (localStorage).
5. Coba pencarian dan tombol **Hapus**.
6. Isi nama usaha dengan `<b>Tes</b>` → tampil sebagai teks biasa, bukan huruf tebal (efek `textContent`).
7. Perkecil layar → layout menjadi satu kolom.

Lihat data tersimpan di **DevTools → Application → Local Storage**.

---

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Halaman reload saat submit | Lupa `preventDefault()` atau listener di `click` tombol | Pasang di `submit` form + `preventDefault()` |
| Nilai selalu kosong | `.value` diambil di luar handler (saat halaman baru dibuka) | Ambil `.value` di dalam handler submit |
| `"15000" + 1000 = "150001000"` | `.value` bertipe string | Gunakan `Number()` |
| Data tampil dobel | `render()` tidak mengosongkan wadah | `wadah.textContent = ""` di awal render |
| Error `JSON.parse` | Isi localStorage bukan JSON valid | `try...catch`, atau hapus lewat DevTools |

---

## Latihan Mandiri

1. **Form kontak** — nama, email, pesan; tampilkan ringkasan isian di bawah form tanpa reload.
2. **Validasi kata sandi** — minimal 8 karakter dan konfirmasi harus sama.
3. **Kalkulator pesanan** — `select` menu + `number` jumlah; total harga berubah setiap isian berubah.
4. **Kembangkan studi kasus** — tambah field *Lokasi* (wajib, min. 5 karakter), filter per kategori, dan tombol *Hapus Semua* dengan konfirmasi.
5. **To-do list tersimpan** — tambah, tandai selesai, hapus, dan tetap ada setelah refresh.

---

## Evaluasi Pemahaman

1. Apa fungsi atribut `for` pada `<label>`?
2. Apa perbedaan `.value` dan `.checked`?
3. Mengapa `event.preventDefault()` diperlukan pada event submit?
4. Mengapa listener sebaiknya dipasang pada `submit` form, bukan `click` tombol?
5. Apa fungsi `trim()` dalam validasi?
6. Mengapa validasi frontend saja tidak cukup?
7. Apa yang dilakukan `classList.toggle()` dengan dua argumen?
8. Mengapa `textContent` lebih aman daripada `innerHTML` untuk data pengguna?
9. Mengapa `JSON.stringify()` diperlukan sebelum menyimpan ke localStorage?
10. Sebutkan dua keterbatasan localStorage.

**Kriteria penyelesaian:** mampu menyusun form dengan label yang benar, mengambil nilai berbagai input, submit tanpa reload, memvalidasi field wajib/panjang/format, menampilkan error per field dan pesan status, menyimpan data ke array of objects, me-render data, menyimpan/memuat dari localStorage, serta menjelaskan alur kodenya.

---

## Hubungan dengan Assignment 2

Modul 08–10 adalah bekal **Assignment 2: JavaScript Interaktif**. Form pada studi kasus ini boleh dijadikan titik awal, tetapi assignment harus dikembangkan sendiri sesuai ketentuan di [`tugas-fase-1a-frontend/assignment-2.md`](../tugas-fase-1a-frontend/assignment-2.md).

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-10-JS-Lanjutan-Form.pdf` | Modul bacaan lengkap |
| `materi/sumber/` | Sumber LaTeX modul (untuk pengurus) |
| `contoh/index.html` | Form pendaftaran mitra + daftar mitra |
| `contoh/style.css` | Tampilan, layout Grid 2 kolom, responsive |
| `contoh/script.js` | Validasi, render, pencarian, hapus, localStorage (diberi komentar bernomor) |

## Referensi

- MDN — [Web forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)
- MDN — [Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)
- MDN — [Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
- MDN — [Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- MDN — [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [javascript.info — Forms, controls](https://javascript.info/forms-controls)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 09 — DOM Manipulation](../09-dom-manipulation/README.md) | [Tugas Fase 1A Frontend](../tugas-fase-1a-frontend/README.md) |
