# Modul 00 — Persiapan Sebelum Belajar

**Fase 1A · Frontend · Sebelum Pertemuan 1**

> Belum pernah membuat website? Tidak apa-apa. Modul ini menyiapkan semua alat yang kamu butuhkan, langkah demi langkah.

---

## Yang Akan Kamu Siapkan

Di akhir modul ini, laptopmu sudah punya:

- [ ] Browser **Google Chrome**
- [ ] Code editor **Visual Studio Code (VS Code)**
- [ ] Ekstensi **Live Server** di VS Code
- [ ] Folder latihan bernama **`DAWET`**
- [ ] Materi DAWET yang sudah di-*download*

Waktu yang dibutuhkan: sekitar 30–45 menit. Butuh koneksi internet untuk mengunduh aplikasi.

> **Git belum perlu diinstal sekarang.** Git dan GitHub baru dipelajari di Pertemuan 7.

---

## Istilah yang Akan Kamu Temui

| Istilah | Arti sederhana |
|---------|----------------|
| **Browser** | Aplikasi untuk membuka website, misalnya Chrome |
| **Code editor** | Aplikasi untuk menulis kode, seperti Microsoft Word tapi khusus kode |
| **Ekstensi** | Tambahan fitur untuk sebuah aplikasi |
| **File `.html`** | File halaman web. Bisa dibuka langsung oleh browser |
| **Folder proyek** | Satu folder yang berisi semua file sebuah website |

Istilah lain ada di [Kamus Istilah](../KAMUS-ISTILAH.md).

---

## Langkah 1 — Download Materi DAWET

1. Buka halaman repository DAWET di GitHub.
2. Klik tombol hijau **Code** → **Download ZIP**.
3. Buka file ZIP yang terunduh → klik kanan → **Extract All** (Ekstrak Semua).
4. Simpan hasil ekstrak di tempat yang mudah ditemukan, misalnya `Documents`.

Kamu juga bisa membaca materi langsung di website GitHub tanpa mengunduh.

---

## Langkah 2 — Install Google Chrome

1. Buka <https://www.google.com/chrome/>.
2. Klik **Download Chrome**, lalu jalankan file yang terunduh.
3. Ikuti langkah instalasi sampai selesai.

Browser lain (Edge, Firefox) juga bisa, tetapi semua panduan DAWET memakai Chrome agar tampilannya sama.

---

## Langkah 3 — Install Visual Studio Code

1. Buka <https://code.visualstudio.com/>.
2. Klik **Download for Windows** (atau sesuai sistem operasimu).
3. Jalankan installer. Pada halaman **Select Additional Tasks**, centang:
   - ✅ *Add "Open with Code" action to Windows Explorer file context menu*
   - ✅ *Add "Open with Code" action to Windows Explorer directory context menu*
   - ✅ *Add to PATH*
4. Klik **Next** → **Install** → **Finish**.

---

## Langkah 4 — Install Ekstensi Live Server

Live Server membuat halaman web **otomatis ter-refresh** setiap kali kamu menyimpan file.

1. Buka VS Code.
2. Klik ikon **Extensions** di sisi kiri (ikon empat kotak), atau tekan `Ctrl+Shift+X`.
3. Ketik **Live Server** di kotak pencarian.
4. Pilih **Live Server** buatan *Ritwick Dey*, lalu klik **Install**.

---

## Langkah 5 — Buat Folder Latihan

Semua latihanmu disimpan di satu folder agar rapi.

1. Buat folder baru bernama **`DAWET`**, misalnya di `Documents`.
2. Di dalamnya, buat satu folder untuk setiap pertemuan:

```
DAWET/
├── minggu-01/
├── minggu-02/
└── minggu-03/   ...dan seterusnya
```

3. Di VS Code: klik **File** → **Open Folder** → pilih folder `DAWET` → **Select Folder**.
   Jika muncul pertanyaan *"Do you trust the authors?"*, klik **Yes, I trust the authors**.

### Tampilkan ekstensi nama file (penting untuk Windows)

Windows sering menyembunyikan akhiran nama file seperti `.html` atau `.css`. Akibatnya file bisa tersimpan sebagai `index.html.txt` tanpa disadari.

- **Windows 11:** buka File Explorer → **View** → **Show** → centang **File name extensions**.
- **Windows 10:** buka File Explorer → tab **View** → centang **File name extensions**.

---

## Langkah 6 — Coba Membuat dan Membuka File HTML

1. Di VS Code, klik kanan folder `minggu-01` → **New File** → beri nama `index.html`.
2. Ketik `!` lalu tekan `Enter` (atau `Tab`). VS Code otomatis menuliskan kerangka halaman HTML.
3. Di antara `<body>` dan `</body>`, ketik: `Halo, saya siap belajar web!`
4. Simpan dengan `Ctrl+S`.
5. Klik kanan di area kode → **Open with Live Server**. Browser akan terbuka dan menampilkan tulisanmu.
6. Ubah tulisannya, lalu simpan lagi. Halaman di browser berubah otomatis.

Kalau Live Server bermasalah, kamu tetap bisa membuka halaman dengan **klik dua kali** file `index.html` di File Explorer. Bedanya, setelah menyimpan perubahan kamu perlu **refresh** browser sendiri (`F5`).

---

## Langkah 7 — Kenalan dengan DevTools

DevTools adalah "alat bongkar" bawaan browser untuk melihat isi halaman web. Alat ini akan sangat sering dipakai.

1. Buka halaman `index.html` tadi di Chrome.
2. Tekan `F12` (atau klik kanan → **Inspect**).
3. Tab penting yang akan dipakai nanti:

| Tab / tombol | Kegunaan | Dipakai mulai |
|--------------|----------|---------------|
| **Elements** | Melihat struktur HTML dan CSS halaman | Pertemuan 1 |
| **Device Toolbar** (ikon HP & tablet) | Melihat tampilan halaman di ukuran HP | Pertemuan 6 |
| **Console** | Melihat hasil dan pesan error JavaScript | Pertemuan 8 |
| **Application → Local Storage** | Melihat data yang disimpan browser | Pertemuan 10 |

---

## Tips VS Code untuk Pemula

| Tombol | Fungsi |
|--------|--------|
| `Ctrl+S` | Simpan file (biasakan setiap selesai mengetik) |
| `Ctrl+Z` | Batalkan perubahan terakhir |
| `Ctrl+/` | Jadikan baris sebagai komentar (atau sebaliknya) |
| `Shift+Alt+F` | Rapikan susunan kode otomatis |
| `Ctrl+B` | Buka/tutup panel daftar file |

Aktifkan **Auto Save** agar file tersimpan otomatis: menu **File** → centang **Auto Save**.

---

## Jika Ada Masalah

| Masalah | Solusi |
|---------|--------|
| Tidak ada pilihan **Open with Live Server** | Pastikan ekstensi sudah ter-install dan file yang dibuka berakhiran `.html`. Coba tutup lalu buka lagi VS Code |
| Halaman tidak berubah setelah kode diedit | File belum disimpan (`Ctrl+S`), atau browser belum di-refresh (`F5`) |
| File terbuka sebagai teks biasa di browser | Nama file mungkin `index.html.txt`. Tampilkan ekstensi nama file (Langkah 5), lalu ganti namanya |
| Tulisan `!` tidak berubah jadi kerangka HTML | Pastikan nama file berakhiran `.html`, lalu ketik `!` dan tekan `Enter` |

---

## Cara Belajar di DAWET

Setiap pertemuan punya pola yang sama:

```
NN-nama-pertemuan/
├── README.md   ← 1. MULAI DI SINI: ringkasan, istilah baru, langkah praktik
├── materi/     ← 2. modul PDF (bacaan lengkap) dan slide
├── contoh/     ← 3. kode contoh yang siap dibuka di browser
└── arsip/      ←    file lama, tidak perlu dibaca
```

Urutan belajar yang disarankan untuk setiap pertemuan:

1. Baca **README.md** pertemuan tersebut.
2. Baca modul **PDF** di folder `materi/`.
3. Buka kode di folder **`contoh/`**, coba ubah sedikit, lalu amati hasilnya.
4. Kerjakan **praktik** di folder `DAWET/minggu-NN/` milikmu sendiri. **Ketik ulang, jangan copy-paste**, karena mengetik sendiri membuat kamu lebih cepat paham.
5. Kerjakan **latihan** dan jawab **cek pemahaman**.
6. Catat hal baru dan kendalamu di file `catatan.txt`. Catatan ini nanti dipakai saat menulis README di Pertemuan 7.

Bingung dengan sebuah istilah? Cari di [Kamus Istilah](../KAMUS-ISTILAH.md).

---

## Checklist Siap Belajar

- [ ] Chrome ter-install
- [ ] VS Code ter-install
- [ ] Live Server ter-install dan berhasil membuka halaman
- [ ] Folder `DAWET` sudah dibuat dan dibuka di VS Code
- [ ] Ekstensi nama file sudah ditampilkan di File Explorer
- [ ] Sudah mencoba membuka DevTools (`F12`)

Semua sudah tercentang? Lanjut ke Pertemuan 1!

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Halaman Utama](../README.md) | [Pertemuan 01 — Pengenalan HTML](../01-pengenalan-html/README.md) |
