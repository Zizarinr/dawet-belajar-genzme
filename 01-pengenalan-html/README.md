# Pertemuan 01 — Pengenalan Web & HTML

**Fase 1A · Frontend · Pertemuan 1 · Menuju Assignment 1**

> Membuat halaman web pertamamu dan memahami bagaimana browser menampilkannya.

---

## Di Pertemuan Ini

Kamu akan mengenal cara kerja website secara sederhana, lalu membuat halaman web pertamamu sendiri.

Setelah selesai, kamu bisa:

1. Menjelaskan apa itu website, browser, HTML, CSS, dan JavaScript.
2. Membuat file `index.html` dan membukanya di browser.
3. Mengenali bagian `<head>` dan `<body>` pada halaman HTML.
4. Membuka DevTools untuk melihat isi halaman.

## Sebelum Mulai

- [ ] Sudah menyelesaikan [Modul 00 — Persiapan](../00-persiapan/README.md): Chrome, VS Code, Live Server, dan folder `DAWET`.

## Istilah Baru

| Istilah | Arti sederhana |
|---------|----------------|
| **Website** | Kumpulan halaman yang saling terhubung |
| **Browser** | Aplikasi untuk membuka website (Chrome) |
| **Server** | Komputer yang menyimpan website dan mengirimkannya saat diminta |
| **HTML** | Bahasa untuk menyusun isi dan struktur halaman |
| **Tag** | Penanda dalam kurung sudut, misalnya `<body>` dan `</body>` |
| **`<head>` / `<body>`** | Bagian informasi halaman (tidak tampil) / bagian isi halaman (tampil) |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah.
2. Buka [`contoh/index.html`](contoh/index.html) dengan Live Server.
3. Kerjakan **Praktik**, lalu jawab **Cek Pemahaman**.

> Pertemuan ini belum punya modul PDF. Semua yang perlu kamu baca ada di halaman ini.

---

## Ringkasan Materi

### 1. Bagaimana Website Bekerja?

```
 Kamu (browser)                         Server
      │  1. "Tolong kirim halaman ini"     │
      │ ─────────────────────────────────► │
      │                                    │
      │  2. Mengirim file HTML, CSS, JS    │
      │ ◄───────────────────────────────── │
      │
  3. Browser menyusun file-file itu menjadi tampilan yang kamu lihat
```

Saat belajar, kamu tidak memerlukan server. File HTML di laptopmu bisa langsung dibuka oleh browser.

### 2. Tiga Bahasa Website

| Bahasa | Tugas | Diibaratkan rumah |
|--------|-------|-------------------|
| **HTML** | Menyusun isi: judul, paragraf, gambar, link | Tembok dan ruangan |
| **CSS** | Mengatur tampilan: warna, ukuran, jarak | Cat dan dekorasi |
| **JavaScript** | Membuat halaman bereaksi: klik, hitung, cek isian | Listrik dan saklar |

Pertemuan 1–3 fokus ke HTML, Pertemuan 4–6 ke CSS, dan Pertemuan 8–10 ke JavaScript.

### 3. Halaman HTML Pertama

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Halaman Pertamaku</title>
</head>
<body>
    <h1>Halo, DAWET!</h1>
    <p>Ini halaman web pertama saya.</p>
</body>
</html>
```

| Baris | Artinya |
|-------|---------|
| `<!DOCTYPE html>` | "Hai browser, ini dokumen HTML." Selalu ditulis di baris pertama |
| `<html lang="id">` | Pembungkus seluruh halaman; `lang="id"` artinya berbahasa Indonesia |
| `<head>` … `</head>` | Informasi tentang halaman. **Tidak tampil** di layar |
| `<meta charset="UTF-8">` | Agar semua huruf dan simbol tampil benar |
| `<title>` | Judul yang muncul di **tab** browser |
| `<body>` … `</body>` | Isi halaman yang **tampil** di layar |
| `<h1>` dan `<p>` | Judul besar dan paragraf (dibahas lengkap di Pertemuan 2) |

Perhatikan bahwa hampir setiap tag punya pasangan: **pembuka** `<body>` dan **penutup** `</body>` (ada garis miring `/`). Isi halaman ditulis di antara keduanya.

> **Jalan pintas VS Code:** di file `.html` yang masih kosong, ketik `!` lalu tekan `Enter`. Kerangka HTML akan muncul otomatis.

### 4. Melihat Hasil dan Mengubahnya

1. Simpan file (`Ctrl+S`).
2. Klik kanan di area kode → **Open with Live Server**.
3. Ubah teks di dalam `<body>`, simpan lagi, dan halaman di browser ikut berubah.

### 5. Mengintip Isi Halaman dengan DevTools

Tekan `F12` (atau klik kanan → **Inspect**) lalu buka tab **Elements**. Kamu akan melihat tag-tag yang sama dengan yang kamu tulis. Cara ini bisa dipakai untuk mengintip halaman web mana pun.

---

## Contoh Kode

| File | Isi |
|------|-----|
| [`contoh/index.html`](contoh/index.html) | Halaman HTML pertama dengan judul dan satu paragraf |

Coba: ganti tulisan di dalam `<h1>`, ganti isi `<title>`, lalu perhatikan bagian mana yang berubah di browser.

---

## Praktik

1. Di folder `DAWET/minggu-01/`, buat file baru bernama `index.html`.
2. Ketik kerangka HTML di atas **sendiri** (boleh memakai jalan pintas `!`).
3. Isi `<title>` dengan namamu.
4. Di dalam `<body>`, tulis perkenalan singkat 2–3 kalimat.
5. Buka dengan Live Server, lalu ubah teksnya dan amati perubahannya.
6. Buka DevTools (`F12`) → tab **Elements**, lalu temukan teks perkenalanmu.

**Tantangan:** tambahkan satu `<h1>` berisi namamu dan satu `<p>` berisi hobimu. Apa bedanya tampilan keduanya?

---

## Cek Pemahaman

1. Apa tugas HTML, CSS, dan JavaScript? Jelaskan dengan bahasamu sendiri.
2. Apa perbedaan isi `<head>` dan `<body>`?
3. Di mana tulisan dari `<title>` muncul?
4. Mengapa file halaman utama biasanya diberi nama `index.html`?
5. Apa yang terjadi jika file disimpan sebagai `index.txt`, bukan `index.html`?

---

## Kesalahan Umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Browser menampilkan kode, bukan halaman | Nama file bukan `.html` (mungkin `index.html.txt`) | Tampilkan ekstensi nama file di File Explorer, lalu ganti nama |
| Perubahan tidak muncul | Belum disimpan / belum di-refresh | `Ctrl+S`, lalu `F5` (jika tidak memakai Live Server) |
| Tulisan muncul di tempat aneh | Teks ditulis di luar `<body>` | Pindahkan ke antara `<body>` dan `</body>` |

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `contoh/` | Kode contoh siap dibuka |
| `arsip/` | File lama, tidak perlu dibaca |

## Referensi

- MDN — [Getting started with HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)
- MDN — [How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Modul 00 — Persiapan](../00-persiapan/README.md) | [Pertemuan 02 — HTML Dasar](../02-html-dasar/README.md) |
