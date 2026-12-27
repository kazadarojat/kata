# ⚡ Katakilat

<p align="center">
  <strong>Kamus multilingual yang cepat, praktis, dan siap menemani aktivitasmu.</strong>
  <br />
  Cari arti kata, pahami kosakata, dan bangun kebiasaan belajar — bahkan saat offline.
</p>

<p align="center">
  <a href="https://kazadarojat.github.io/kata/"><strong>🚀 Buka Katakilat</strong></a>
  &nbsp; · &nbsp;
  <a href="#-memulai">Panduan instalasi</a>
  &nbsp; · &nbsp;
  <a href="#-sumber-data--lisensi">Sumber data</a>
</p>

---

## 🌍 Tentang Katakilat

**Katakilat** adalah kamus multilingual berbasis web yang dirancang untuk mencari kosakata dengan cepat tanpa mengganggu aktivitas lain. Cocok dibuka dari HP saat membaca, belajar, atau bahkan ketika sedang bermain game.

Katakilat menghubungkan empat bahasa ke bahasa Indonesia:

| Bahasa | Kode | Dukungan |
| --- | :---: | --- |
| 🇬🇧 Inggris | `en` | Arti, definisi, contoh, dan pencarian kosakata |
| 🇫🇷 Prancis | `fr` | Arti Indonesia dan padanan bahasa Inggris |
| 🇩🇪 Jerman | `de` | Arti Indonesia dan padanan bahasa Inggris |
| 🏛️ Latin | `la` | Pencarian melalui padanan bahasa Inggris |

Aplikasi ini dibuat dengan pendekatan **offline-first**. Setelah data kamus selesai diunduh, fitur inti dapat digunakan tanpa koneksi internet.

## ✨ Fitur utama

### 🔎 Pencarian multilingual
- Cari kosakata Inggris, Prancis, Jerman, dan Latin dari satu tempat.
- Hasil pencarian dirancang agar tetap cepat dengan data kamus yang dibagi menjadi beberapa bagian.
- Pencarian bahasa Prancis, Jerman, dan Latin tetap dapat dilakukan tanpa mengetik tanda aksen.
- Koreksi ejaan membantu menemukan kata bahasa Inggris ketika terjadi salah ketik.

### 📖 Informasi kata
- Arti ringkas dalam bahasa Indonesia.
- Definisi dan beberapa makna kata.
- Kelas kata, contoh penggunaan, sinonim, dan antonim jika tersedia.
- Tautan referensi eksternal untuk penelusuran lebih lanjut.

### 🧠 Mode latihan kosakata
Belajar tidak berhenti setelah menemukan arti kata. Katakilat menyediakan beberapa cara untuk mengulang dan mengingat kosakata:

1. **Flashcard** — tinjau kata dan nilai seberapa baik kamu mengingatnya.
2. **Pilihan ganda** — uji pemahaman arti kata.
3. **Mencocokkan kata** — pasangkan kosakata dengan maknanya.
4. **Susun huruf** — latih ingatan ejaan melalui permainan kata.

Progres latihan, streak, dan catatan belajar disimpan secara lokal di browser.

### 📝 Baca teks
Tempelkan teks untuk menelusuri kata-kata di dalamnya. Ketuk kata yang ingin dipahami tanpa harus berpindah-pindah aplikasi.

### ⭐ Favorit dan catatan
- Simpan kata penting ke daftar favorit.
- Tambahkan catatan pribadi.
- Gunakan daftar favorit sebagai bahan latihan.
- Cadangkan dan pulihkan data melalui fitur di tab Favorit.

### 📱 PWA dan offline
- Dapat dipasang ke layar utama HP melalui browser yang mendukung PWA.
- Data kamus diunduh dan disimpan dalam Cache Storage.
- Tidak membutuhkan akun untuk penggunaan dasar.
- Favorit, catatan, dan progres tersimpan di browser perangkat.

---

## 🚀 Memulai

### Menggunakan versi web

Kunjungi:

**https://kazadarojat.github.io/kata/**

### Memasang di HP

Katakilat dapat dipasang seperti aplikasi melalui browser:

1. Buka [Katakilat](https://kazadarojat.github.io/kata/) di browser HP.
2. Tunggu proses persiapan data sampai muncul status **✓ Siap offline**.
3. Proses unduhan awal membutuhkan sekitar **40 MB** (bergantung pada versi dan data yang tersedia).
4. Setelah selesai, buka menu browser.
5. Pilih **Tambahkan ke layar utama** atau **Install app**, jika tersedia.
6. Buka Katakilat dari ikon di layar utama.

> **Penting:** Jangan tutup halaman sebelum status **Siap offline** muncul. Status tersebut menandakan proses pengunduhan data kamus telah selesai. Setelah itu, fitur inti dapat digunakan tanpa internet.

### Mengaktifkan GitHub Pages (untuk pemilik/fork repo)

1. Buka **Settings → Pages** pada repository.
2. Di bagian **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`.
4. Klik **Save**, lalu tunggu proses publikasi selesai.
5. Buka URL GitHub Pages repository tersebut.

---

## 💡 Tips penggunaan

- **Cari lebih cepat:** ketik beberapa huruf awal kata, lalu pilih hasil yang sesuai.
- **Tidak perlu memilih bahasa terlebih dahulu:** pencarian dapat menemukan kata dari bahasa yang didukung.
- **Aksen bukan hambatan:** tanda aksen pada kata Prancis dan Jerman tidak wajib diketik.
- **Periksa konteks:** satu kata bisa memiliki beberapa arti. Baca definisi atau contoh untuk memilih makna yang tepat.
- **Arti Latin:** alurnya menggunakan padanan Latin → Inggris → Indonesia. Jika arti Indonesia terasa janggal, periksa padanan Inggrisnya.
- **Jaga data belajar:** favorit dan catatan tersimpan pada browser dan alamat aplikasi yang digunakan. Gunakan **Cadangkan** dan **Pulihkan** sebelum berganti perangkat atau browser.

## 🧩 Cara kerja singkat

Katakilat menggunakan pendekatan sederhana agar tetap ringan dan dapat berjalan langsung di browser.

| Bagian | Peran |
| --- | --- |
| Antarmuka web | HTML, CSS, dan JavaScript |
| Mesin kamus Inggris | Data WordNet yang dibagi ke dalam berkas JSON |
| Kamus bahasa lain | Data Prancis, Jerman, dan Latin dalam berkas terpisah |
| Mesin pencarian | Normalisasi kata, pencarian data, dan bantuan koreksi ejaan |
| Modul latihan | Flashcard, kuis, pencocokan, dan susun huruf |
| Penyimpanan lokal | Favorit, catatan, dan progres belajar |
| PWA | Service worker dan Cache Storage untuk dukungan offline |

### Struktur berkas

| Berkas / direktori | Fungsi |
| --- | --- |
| `index.html` | Halaman utama dan antarmuka aplikasi |
| `baca.js` | Fitur membaca dan menelusuri kata dalam teks |
| `bahasa.js` | Pencarian dan pemuatan data bahasa |
| `latihan.js` | Modul latihan kosakata |
| `anim.js` | Animasi dan umpan balik interaksi |
| `sw.js` | Service worker untuk dukungan PWA |
| `d/` | Data kamus bahasa Inggris |
| `l/` | Data kamus Prancis, Jerman, dan Latin |
| `starts.json`, `exc.json`, `words.txt` | Indeks, pengecualian, dan kosakata pendukung |
| `dek.json` | Data dek latihan |
| `fonts/` | Aset font |

---

## ⚠️ Catatan akurasi

Katakilat menggabungkan beberapa sumber data dengan metode pengolahan yang berbeda. Karena itu, hasil terjemahan sebaiknya dipahami sebagai **bantuan memahami kosakata**, bukan pengganti kamus akademik atau referensi profesional.

- Sebagian padanan bahasa Indonesia untuk bahasa Prancis dan Jerman berasal dari data yang diproses secara otomatis. Kata langka atau teknis mungkin hanya memiliki padanan bahasa Inggris.
- Sebagian arti pada dek latihan disusun dengan bantuan AI, bukan kutipan resmi dari KBBI.
- Jalur Latin menggunakan bahasa Inggris sebagai perantara. Periksa definisi Inggris apabila hasil bahasa Indonesia kurang sesuai.
- Makna kata bergantung pada konteks, kelas kata, dan bidang penggunaannya.

Untuk istilah teknis, akademik, medis, hukum, atau penggunaan formal, selalu verifikasi melalui sumber tepercaya.

## 📚 Sumber data & lisensi

Data Katakilat diolah dari beberapa proyek dan sumber terbuka. Atribusi dan ketentuan lisensi masing-masing sumber tetap berlaku.

| Sumber | Penggunaan |
| --- | --- |
| [WordNet 3.0](https://wordnet.princeton.edu/) — Princeton University | Data leksikal dan definisi bahasa Inggris |
| [Wordnet Bahasa](https://github.com/ialan/wordnet-bahasa) | Padanan kosakata bahasa Indonesia |
| [Langle](https://github.com/stkhat/langle) | Data padanan Prancis–Inggris, Prancis–Indonesia, Jerman–Inggris, Jerman–Indonesia, dan Inggris–Indonesia |
| [Wiktionary](https://www.wiktionary.org/) / [Kaikki](https://kaikki.org/) | Sumber leksikografis untuk data Langle |
| [simplemma](https://github.com/adbar/simplemma) | Dukungan bentuk kata dan lemmatisasi |
| [WORDS — William A. Whitaker](https://github.com/mk270/whitakers-words) | Data kamus Latin |

**Catatan lisensi:**
- WordNet dan Wordnet Bahasa memiliki ketentuan lisensi masing-masing; lihat `LICENSE.txt`.
- Data turunan Langle yang disebutkan di atas menggunakan lisensi **CC BY-SA 4.0**. Lihat [ketentuan lisensinya](https://creativecommons.org/licenses/by-sa/4.0/).
- Data pendukung simplemma mencakup sumber dengan ketentuan lisensi berbeda, termasuk Open Database License dan CC BY-SA.
- William A. Whitaker memberikan izin penggunaan untuk program dan data WORDS sebagaimana dicantumkan pada sumbernya.
- Lisensi suatu dataset tidak otomatis berlaku untuk seluruh komponen repository. Periksa lisensi masing-masing sumber sebelum menggunakan atau mendistribusikan ulang datanya.

Detail lisensi dan atribusi tambahan tersedia di `LICENSE.txt` serta dokumentasi sumber data terkait.

---

## 🤝 Kontribusi

Ide, laporan bug, koreksi data, dan saran pengembangan sangat diterima.

Jika menemukan hasil pencarian yang keliru atau mengalami masalah:
1. Periksa apakah masalah dapat direproduksi.
2. Sertakan kata yang dicari, bahasa, dan hasil yang diharapkan.
3. Jelaskan perangkat dan browser yang digunakan jika masalah berkaitan dengan tampilan atau mode offline.
4. Buat [Issue](https://github.com/kazadarojat/kata/issues) atau ajukan Pull Request.

## 🗺️ Arah pengembangan

Beberapa area yang menarik untuk dikembangkan lebih lanjut:

- Pengayaan konteks dan contoh penggunaan kata.
- Penanda sumber dan tingkat kepercayaan untuk setiap padanan.
- Pengalaman belajar yang semakin adaptif.
- Pengembangan dukungan pelafalan.
- Pengelolaan dan sinkronisasi kosakata lintas perangkat.

## 📄 Lisensi

Repository ini menggabungkan kode aplikasi dan dataset dari berbagai sumber. Untuk ketentuan penggunaan, atribusi, dan distribusi ulang, periksa `LICENSE.txt` serta lisensi masing-masing dataset yang disebutkan di atas.

---

<p align="center">
  <strong>⚡ Katakilat</strong>
  <br />
  <em>Temukan kata. Pahami makna. Perkaya kosakata.</em>
  <br /><br />
  <a href="https://kazadarojat.github.io/kata/">Buka aplikasi</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/kazadarojat/kata/issues">Laporkan masalah</a>
</p>
