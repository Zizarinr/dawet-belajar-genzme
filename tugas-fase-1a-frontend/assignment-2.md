# Assignment 2 — JavaScript Interaktif

**Fase 1A Frontend · Materi: Pertemuan 08–10**

> Hidupkan website Assignment 1: data dikelola JavaScript, halaman merespons pengguna, dan form pendaftaran mitra benar-benar memeriksa isiannya.

---

## Studi Kasus

Lanjutkan website UMKM dari Assignment 1. Salin proyek A1 ke repository baru, lalu tambahkan interaksi dengan JavaScript murni.

Repository: `dawet-assignment-2-<nama>`

Syarat mengikuti tahap ini: **Assignment 1 sudah dinyatakan lolos.**

---

## Ketentuan Wajib

### A. Data Produk dari JavaScript

- [ ] Data produk disimpan sebagai **array of objects** di `js/data.js` (minimal 6 produk, setiap produk punya `nama`, `harga`, `kategori`, `gambar`, `deskripsi`).
- [ ] Kartu produk di halaman Produk **dibuat oleh JavaScript** (`createElement` + `appendChild`). Tidak boleh ada kartu produk yang ditulis manual di HTML.
- [ ] Harga ditampilkan dalam format Rupiah, misalnya `Rp15.000` (petunjuk: `harga.toLocaleString("id-ID")`).

### B. Pencarian atau Filter Produk

- [ ] Ada **input pencarian** berdasarkan nama **atau** **filter kategori** (`select`/tombol). Boleh keduanya.
- [ ] Daftar berubah langsung tanpa reload.
- [ ] Jika tidak ada yang cocok, tampilkan pesan, misalnya "Produk tidak ditemukan".

### C. Dark / Light Mode

- [ ] Tombol untuk mengganti tema terang/gelap memakai `classList.toggle()` pada `body`.
- [ ] Pilihan tema **disimpan di localStorage**, sehingga tetap berlaku setelah refresh dan saat pindah halaman.

### D. Form Pendaftaran Mitra

Buat halaman baru `daftar-mitra.html`:

- [ ] Minimal **6 field**, wajib ada: teks, email, nomor WhatsApp, `select`, `textarea`, dan `checkbox` persetujuan.
- [ ] Event `submit` memakai `preventDefault()` (halaman tidak reload).
- [ ] Validasi JavaScript untuk:
  - field wajib tidak boleh kosong (gunakan `trim()`),
  - panjang minimal (misal nama ≥ 3, deskripsi ≥ 20 karakter),
  - format email,
  - format nomor WhatsApp (diawali `08`, 10–13 angka),
  - checkbox persetujuan harus dicentang.
- [ ] Pesan error tampil **di bawah field yang salah**, dan field ditandai (misal border merah).
- [ ] Pesan status sukses/gagal tampil tanpa reload; form dikosongkan setelah sukses.

### E. Daftar Mitra Tersimpan

- [ ] Data mitra yang valid disimpan ke array dan **localStorage**.
- [ ] Daftar mitra ditampilkan sebagai kartu di halaman yang sama dan **tetap ada setelah refresh**.
- [ ] Setiap kartu punya tombol **Hapus** (dengan konfirmasi).
- [ ] Data pengguna ditampilkan dengan `textContent`, bukan `innerHTML`.

### F. Kualitas Kode

- [ ] JavaScript di file eksternal (`js/`) dan dimuat dengan `defer`.
- [ ] Kode dipecah ke dalam **fungsi** dengan nama yang jelas (misal `validasi()`, `render()`, `simpanData()`).
- [ ] Tidak ada error di **Console** saat semua fitur dipakai.
- [ ] Tidak memakai library/framework.
- [ ] Contoh dari Pertemuan 10 **boleh dijadikan acuan, tetapi tidak disalin mentah-mentah**: sesuaikan field, kategori, dan tampilan dengan website UMKM-mu sendiri, serta tambahkan minimal **1 field** yang tidak ada di contoh.

### G. Git & Dokumentasi

- [ ] Minimal **5 commit baru** yang bermakna untuk fitur-fitur JavaScript.
- [ ] `README.md` sesuai [template pengumpulan](README.md#template-readme-pengumpulan), bagian *Konsep yang Diterapkan* menjelaskan DOM, event, validasi, dan localStorage.
- [ ] Screenshot: halaman produk (terang & gelap), form dengan pesan error, form sukses + daftar mitra.

---

## Petunjuk Singkat

**Tema tersimpan (dipakai di semua halaman):**

```javascript
const tombolTema = document.getElementById("tombolTema");

if (localStorage.getItem("tema") === "gelap") {
    document.body.classList.add("dark");
}

tombolTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const temaSekarang = document.body.classList.contains("dark") ? "gelap" : "terang";
    localStorage.setItem("tema", temaSekarang);
});
```

```css
body.dark {
    background-color: #121826;
    color: #e4e7eb;
}
```

**Urutan script di `produk.html`:**

```html
<script src="js/data.js" defer></script>
<script src="js/produk.js" defer></script>
```

Script dengan `defer` dijalankan **berurutan**, sehingga `produk.js` bisa memakai array dari `data.js`.

---

## Rubrik Penilaian

| Aspek | Bobot | Skor penuh jika… |
|-------|:-----:|------------------|
| Data produk & render DOM | 15 | Semua kartu dari array, format Rupiah, rapi |
| Pencarian / filter | 10 | Berjalan tanpa reload, ada pesan saat kosong |
| Dark mode tersimpan | 10 | Berfungsi di semua halaman dan bertahan setelah refresh |
| Form & validasi | 25 | Semua aturan validasi berjalan, error per field, status jelas, tanpa reload |
| Daftar mitra & localStorage | 15 | Tersimpan, tampil kembali setelah refresh, bisa dihapus, aman (`textContent`) |
| Kualitas kode | 10 | Terstruktur dalam fungsi, nama jelas, tanpa error console, tanpa library |
| Git & dokumentasi | 5 | Commit bermakna, README dan screenshot lengkap |
| Pemahaman | 10 | Mampu menjelaskan alur kode saat diverifikasi |
| **Total** | **100** | |

**Lolos:** total skor **≥ 70** **dan** semua ketentuan wajib terpenuhi.

### Verifikasi Pemahaman

Contoh pertanyaan penilai:

1. Apa yang terjadi jika `preventDefault()` dihapus?
2. Tunjukkan fungsi validasimu. Bagaimana kamu tahu semua field sudah valid?
3. Mengapa data perlu `JSON.stringify()` sebelum disimpan ke localStorage?
4. Jelaskan alur dari klik tombol tema sampai tema tetap tersimpan setelah refresh.
5. Mengapa memakai `textContent`, bukan `innerHTML`, untuk menampilkan data mitra?

---

## Nilai Tambah (Opsional)

- Fitur **edit** data mitra.
- Filter mitra berdasarkan kategori.
- Penghitung karakter pada textarea.
- Website dipublikasikan di GitHub Pages.

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Assignment 1](assignment-1.md) | [Project Fase 1A](project-fase-1a.md) |
