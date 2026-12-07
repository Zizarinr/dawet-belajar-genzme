# Pertemuan 07 — Git, GitHub & Dokumentasi

**Fase 1A · Frontend · Pertemuan 7 · Penutup Assignment 1**

> Menyimpan riwayat pekerjaanmu, mengunggahnya ke internet, dan menjelaskannya lewat README.

---

## Di Pertemuan Ini

Sejak Pertemuan 2, semua latihanmu baru tersimpan di laptop. Sekarang kamu akan mengunggahnya ke **GitHub** agar aman, bisa dilihat orang lain, dan bisa dinilai.

Setelah selesai, kamu bisa:

1. Menjelaskan beda **Git** dan **GitHub**.
2. Membuka **terminal** dan mengetik perintah dasar.
3. Menginstal dan mengatur Git.
4. Membuat repository di GitHub dan mengunggah proyek ke sana.
5. Melakukan **commit** dan **push** setiap kali ada perubahan.
6. Menulis `README.md` yang menjelaskan proyek.

## Sebelum Mulai

- [ ] Folder `DAWET` berisi latihan Pertemuan 2–6.
- [ ] File `catatan.txt` berisi hal baru dan kendala (untuk bahan README).
- [ ] Punya alamat email aktif untuk membuat akun GitHub.

## Istilah Baru

| Istilah | Arti sederhana |
|---------|----------------|
| **Git** | Aplikasi di laptop yang mencatat riwayat perubahan file, seperti "mesin waktu" |
| **GitHub** | Website tempat menyimpan proyek Git secara online |
| **Repository (repo)** | Folder proyek yang riwayatnya dicatat Git |
| **Terminal** | Jendela untuk mengetik perintah ke komputer |
| **Commit** | Menyimpan satu titik riwayat beserta pesan penjelasnya |
| **Push** | Mengirim commit dari laptop ke GitHub |
| **Staging (`git add`)** | Memilih perubahan yang akan di-commit |
| **Remote / origin** | Alamat repository di GitHub |
| **README.md** | File penjelasan proyek; tampil otomatis di halaman GitHub |
| **Markdown** | Format teks sederhana untuk README (`#` judul, `-` daftar) |

Istilah lain: [Kamus Istilah](../KAMUS-ISTILAH.md).

## Langkah Belajar

1. Baca **Ringkasan Materi** di bawah, lalu ikuti langkah-langkahnya sambil praktik langsung.
2. Baca modul lengkap: [`materi/Modul-07-Git-GitHub-Dokumentasi.pdf`](materi/Modul-07-Git-GitHub-Dokumentasi.pdf).
3. Lihat contoh README: [`contoh/README-contoh.md`](contoh/README-contoh.md).
4. Kerjakan **Praktik** sampai semua latihanmu muncul di GitHub.

---

## Ringkasan Materi

### 1. Git vs GitHub

| | Git | GitHub |
|---|-----|--------|
| Bentuknya | Aplikasi di laptop | Website |
| Tugasnya | Mencatat riwayat perubahan | Menyimpan dan membagikan repository secara online |
| Perlu internet? | Tidak | Ya |

Analogi: Git adalah **kamera** yang memotret kondisi proyekmu (commit), sedangkan GitHub adalah **album online** tempat foto-foto itu disimpan (push).

### 2. Mengenal Terminal

Terminal adalah tempat mengetik perintah. Di VS Code: menu **Terminal** → **New Terminal** (atau ``Ctrl+` ``). Terminal akan terbuka di bagian bawah, langsung di folder yang sedang kamu buka.

| Perintah | Fungsi |
|----------|--------|
| `pwd` | Menampilkan folder tempat kamu berada sekarang |
| `ls` | Melihat isi folder |
| `cd nama-folder` | Masuk ke folder |
| `cd ..` | Naik satu folder |

Ketik perintah lalu tekan `Enter`. Tekan panah `↑` untuk memunculkan perintah sebelumnya.

### 3. Install dan Atur Git (sekali saja)

1. Unduh Git dari <https://git-scm.com/downloads> → **Windows**.
2. Jalankan installer. Untuk pemula, **cukup klik Next terus** sampai selesai (pengaturan bawaan sudah aman).
3. **Tutup lalu buka ulang VS Code**, kemudian ketik di terminal:

```bash
git --version
```

Jika muncul `git version 2.xx`, Git berhasil terpasang. Lalu kenalkan dirimu ke Git:

```bash
git config --global user.name "Nama Kamu"
git config --global user.email "email-github-kamu@example.com"
```

Gunakan email yang **sama** dengan email akun GitHub.

### 4. Buat Akun dan Repository GitHub

1. Daftar di <https://github.com/signup>.
2. Setelah login, klik tombol **+** (kanan atas) → **New repository**.
3. Isi **Repository name**, misalnya `dawet-latihan-namakamu`.
4. Pilih **Public**.
5. **Jangan centang** *Add a README file*, agar repository benar-benar kosong.
6. Klik **Create repository**. Biarkan halaman ini terbuka, karena alamat repository akan dipakai sebentar lagi.

### 5. Unggah Proyek Pertama Kali

Buka folder proyek di VS Code, buka terminal, lalu ketik **satu per satu**:

```bash
git init                         # mulai mencatat riwayat di folder ini
git add .                        # pilih SEMUA file (titik = semua)
git commit -m "Initial commit"   # potret pertama + pesan
git branch -M main               # beri nama jalur utama "main"
git remote add origin https://github.com/USERNAME/NAMA-REPO.git   # alamat repo-mu
git push -u origin main          # kirim ke GitHub
```

Ganti `USERNAME/NAMA-REPO` dengan alamat yang tampil di halaman repository GitHub-mu.

**Push pertama kali** akan memunculkan jendela login GitHub. Pilih **Sign in with your browser**, login, lalu klik **Authorize**. Ini hanya perlu dilakukan sekali.

Refresh halaman repository di GitHub. File-filemu sekarang sudah ada di sana! 🎉

### 6. Alur Harian Setelahnya

Setiap kali selesai mengubah file:

```bash
git status                                   # lihat file apa saja yang berubah
git add .                                    # pilih perubahan
git commit -m "Menambahkan halaman produk"   # potret + pesan yang jelas
git push                                     # kirim ke GitHub
```

| Pesan commit yang baik ✅ | Kurang baik ❌ |
|---------------------------|---------------|
| `Menambahkan halaman produk` | `update` |
| `Membuat navbar responsif` | `fix` |
| `Memperbaiki gambar yang tidak muncul` | `final banget` |

Pesan yang baik menjelaskan **apa yang berubah**, sehingga riwayat proyekmu mudah dibaca.

### 7. Menulis README.md

README adalah "halaman depan" proyekmu di GitHub. Buat file `README.md` di folder utama proyek (sejajar dengan `index.html`):

```markdown
# Nama Proyek

Penjelasan singkat proyek ini.

## Fitur
- Halaman beranda
- Daftar produk

## Teknologi
- HTML
- CSS

## Kendala & Solusi
- Gambar tidak muncul → path diperbaiki menjadi images/warung.svg
```

| Tulis di README | Hasilnya di GitHub |
|-----------------|--------------------|
| `# Judul` | Judul besar |
| `## Subjudul` | Subjudul |
| `- item` | Daftar berbulatan |
| `![Teks](screenshots/hp.png)` | Menampilkan gambar |

Bahan isi README sudah kamu kumpulkan di `catatan.txt` sejak Pertemuan 2. Contoh lengkapnya ada di [`contoh/README-contoh.md`](contoh/README-contoh.md).

---

## Praktik

1. Install Git dan atur nama & email (langkah 3).
2. Buat akun GitHub dan repository **`dawet-latihan-namakamu`** (langkah 4).
3. Buka folder `DAWET` milikmu (berisi `minggu-02` sampai `minggu-06`) di VS Code.
4. Buat `README.md` yang menjelaskan isi setiap folder minggu dan hal yang kamu pelajari.
5. Unggah semuanya dengan langkah 5.
6. Ubah satu hal kecil, lalu lakukan commit & push kedua dengan pesan yang jelas.
7. Buka repository di GitHub dan pastikan semua file dan README tampil.

**Checklist:**

- [ ] `git --version` berhasil
- [ ] Repository `dawet-latihan-namakamu` sudah public
- [ ] Semua latihan Pertemuan 2–6 muncul di GitHub
- [ ] README tampil di halaman repository
- [ ] Minimal 2 commit dengan pesan yang jelas

> Setelah ini kamu siap mengerjakan **[Assignment 1](../tugas-fase-1a-frontend/assignment-1.md)**. Pakai langkah yang sama untuk repository `dawet-assignment-1-namakamu`.

---

## Cek Pemahaman

1. Apa beda Git dan GitHub?
2. Apa yang dilakukan `git add`, `git commit`, dan `git push`?
3. Mengapa pesan commit sebaiknya jelas?
4. Apa saja isi README yang baik?
5. Mengapa password atau data pribadi tidak boleh diunggah ke repository public?

## Kendala Umum

| Pesan / gejala | Penyebab | Solusi |
|----------------|----------|--------|
| `'git' is not recognized` | Git belum ter-install, atau VS Code belum dibuka ulang | Install Git, **tutup dan buka lagi** VS Code, lalu cek `git --version` |
| `Author identity unknown` | Nama/email belum diatur | Jalankan dua perintah `git config` di langkah 3 |
| `not a git repository` | Terminal tidak berada di folder proyek, atau belum `git init` | Buka folder proyek lewat **File → Open Folder**, lalu `git init` |
| `remote origin already exists` | `git remote add` dijalankan dua kali | Cek dengan `git remote -v`; ganti alamat dengan `git remote set-url origin URL` |
| `rejected ... (fetch first)` | Repository GitHub dibuat dengan README sehingga tidak kosong | Paling mudah: hapus repository itu, buat lagi **tanpa** centang README. **Jangan** pakai `push --force` |
| File tidak muncul di GitHub | Belum `add`/`commit`/`push` | Cek `git status` dan `git log --oneline` |

Masih macet? Salin pesan error-nya dan tanyakan di grup DAWET.

---

## Isi Folder

| Folder / file | Keterangan |
|---------------|------------|
| `README.md` | Panduan pertemuan ini |
| `materi/Modul-07-Git-GitHub-Dokumentasi.pdf` | Modul bacaan lengkap |
| `contoh/README-contoh.md` | Contoh README proyek |

## Referensi

- [Git — Downloads](https://git-scm.com/downloads)
- GitHub Docs — [Hello World](https://docs.github.com/en/get-started/start-your-journey/hello-world)
- GitHub Docs — [Basic writing and formatting syntax (Markdown)](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)

---

## Navigasi

| ← Sebelumnya | Berikutnya → |
|:---|:---|
| [Pertemuan 06 — Responsive Web Design](../06-responsive-web-design/README.md) | [Pertemuan 08 — JavaScript Dasar](../08-javascript-dasar/README.md) |
