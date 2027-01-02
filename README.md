<p align="center">
  <a href="https://kazadarojat.github.io/kata/"><img src="docs/banner.png" alt="Katakilat: arti kata secepat kilat, tanpa keluar dari permainanmu" width="100%"></a>
</p>

<p align="center">
  <a href="https://kazadarojat.github.io/kata/"><img src="https://img.shields.io/badge/Buka_Katakilat-FF6B9A?style=for-the-badge" alt="Buka Katakilat"></a>
  <img src="https://img.shields.io/badge/4_bahasa-35C6FF?style=for-the-badge" alt="4 bahasa">
  <img src="https://img.shields.io/badge/Bisa_offline-6EE7A8?style=for-the-badge" alt="Bisa offline">
  <img src="https://img.shields.io/badge/Tanpa_akun-FFD84A?style=for-the-badge" alt="Tanpa akun">
</p>

<p align="center">
  Pernah cari arti <em>contemplation</em> lalu cuma disodori kata serapannya?<br>
  Katakilat memberi padanan lain seperti <strong>renungan</strong>, lengkap dengan definisi, lalu membantumu mengingatnya.
</p>

<p align="center">
  <a href="#-tampilan">Tampilan</a> ·
  <a href="#-fitur">Fitur</a> ·
  <a href="#-latihan">Latihan</a> ·
  <a href="#-pasang-di-hp">Pasang di HP</a> ·
  <a href="#%EF%B8%8F-seberapa-akurat">Akurasi</a> ·
  <a href="#-sumber-data--lisensi">Sumber data</a>
</p>

---

## 📱 Tampilan

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/cari.png" alt="Hasil pencarian kata arcane" width="300"><br>
      <strong>Cari</strong><br>
      <sub>Arti cepat, definisi, dan padanan di bahasa lain</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/baca.png" alt="Baca kalimat: frasa give up dikenali" width="300"><br>
      <strong>Baca kalimat</strong><br>
      <sub>Ketuk <em>gave</em>, frasa <em>give up</em> ikut muncul</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/latihan.png" alt="Tab latihan" width="300"><br>
      <strong>Latihan</strong><br>
      <sub>Ulang hari ini dan berbagai mode permainan</sub>
    </td>
    <td align="center">
      <img src="docs/isian.png" alt="Latihan isian rumpang" width="300"><br>
      <strong>Isian Rumpang</strong><br>
      <sub>Latihan dari kalimat yang kamu simpan sendiri</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/daftar.png" alt="Tab Daftar berisi daftar Akademik dan Reverse1999" width="300"><br>
      <strong>Daftar buatanmu</strong><br>
      <sub>Pisahkan kata kuliah dari kata permainan</sub>
    </td>
    <td align="center">
      <img src="docs/akar.png" alt="Kartu akar kata bene- pada kata benevolent" width="300"><br>
      <strong>Akar kata</strong><br>
      <sub>Satu akar Latin atau Yunani, banyak kata</sub>
    </td>
  </tr>
</table>

## 🔁 Cara pakainya

Dibuat untuk situasi ini: tangan satu main di tablet, tangan lain pegang HP.

```mermaid
flowchart LR
  A[Ketemu kata asing] --> B[Cari atau tempel kalimat]
  B --> C[Simpan ke favorit atau daftar]
  C --> D[Latihan]
  D --> E[Hafal]
  classDef biru fill:#35C6FF,stroke:#17233F,stroke-width:2px,color:#17233F
  classDef kuning fill:#FFD84A,stroke:#17233F,stroke-width:2px,color:#17233F
  classDef merah fill:#FF6B9A,stroke:#17233F,stroke-width:2px,color:#17233F
  classDef ungu fill:#A99BFF,stroke:#17233F,stroke-width:2px,color:#17233F
  classDef hijau fill:#6EE7A8,stroke:#17233F,stroke-width:2px,color:#17233F
  class A merah
  class B biru
  class C kuning
  class D ungu
  class E hijau
```

## ✨ Fitur

| | Fitur | Isinya |
|:-:|---|---|
| 🔎 | **Satu kotak cari** | Inggris, Prancis, Jerman, dan Latin sekaligus. Aksen boleh tidak diketik, salah ketik kata Inggris dibantu koreksi. |
| 📖 | **Arti berlapis** | Arti Indonesia, definisi, jenis kata, contoh, sinonim, antonim, dan tautan cek KBBI. |
| 📝 | **Baca kalimat** | Tempel dialog, ketuk kata yang asing. Frasa dan idiom ikut dikenali, termasuk yang terpisah seperti *give it up*. Kata majemuk Jerman juga. |
| ⭐ | **Favorit + kalimat asal** | Kata tersimpan bersama kalimat tempat kamu menemukannya. Bisa juga menambah kata sendiri. |
| 📚 | **Daftar buatan sendiri** | Misalnya *Akademik* atau *Reverse1999*. Satu kata boleh masuk beberapa daftar, dan tiap daftar bisa dilatih sendiri. |
| 🕵️ | **Catatan pencarian** | Kata yang berulang kali dicari tetapi belum disimpan, dan kata yang tidak ada di kamus. |
| 🌱 | **Akar kata** | Kartu akar Latin dan Yunani, termasuk istilah medis. Hanya untuk kata yang sudah dikurasi, bukan tebakan dari awalan. |
| 🎓 | **Level CEFR** | Label A1–C2 di kata Inggris (±8.800 kata, perkiraan). Tab Daftar bisa disaring per level. |
| 🎨 | **Tema** | Permen (bawaan), Mint, Lavender, Persik, Malam pastel, Cerah, atau mengikuti mode HP. Pilihannya tersimpan di perangkat. |
| 🔊 | **Pengucapan** | Memakai suara bawaan HP. |
| 💾 | **Cadangan** | Favorit, daftar, dan progres bisa dicadangkan lalu dipulihkan. |

**Isi kamus:** ±156 ribu entri Inggris · ±93 ribu Jerman · ±50 ribu Prancis · ±39 ribu Latin

## 🧠 Latihan

Sumber katanya bisa dipilih: dek pilihan aplikasi, dek acak per level CEFR (A1–C2), favorit, atau salah satu daftarmu. Favorit dan daftar bisa disaring per level.

| Mode | Cara main |
|---|---|
| 🔥 **Ulang hari ini** | Satu tombol untuk kata yang jatuh tempo, favorit didahulukan |
| 🃏 **Flashcard** | Ingat dulu, balik kartu, nilai sendiri |
| 🎯 **Tebak Arti** | Pilihan ganda, bisa dibalik arahnya |
| 🧩 **Pasangkan** | Jodohkan kata dan arti secepatnya |
| 🔤 **Susun Kata** | Eja kata dari artinya |
| ⌨️ **Ketik Jawaban** | Lihat artinya, ketik katanya |
| ✏️ **Isian Rumpang** | Isi kata yang hilang di kalimat yang kamu simpan |

Kata baru dihitung **hafal** hanya kalau kamu sudah bisa mengetiknya sendiri. Jeda ulangnya makin panjang, sampai 120 hari.

## 📲 Pasang di HP

1. Buka **<https://kazadarojat.github.io/kata/>** memakai Wi-Fi.
2. Tunggu sampai muncul **✓ Siap offline**. Data yang tersimpan di HP sekitar **45 MB**.
3. Buka menu browser, lalu pilih **Tambahkan ke layar utama** atau **Install app**.
4. Buka dari ikonnya. Sekarang bisa dipakai tanpa internet.

> [!TIP]
> **Kalau ada pembaruan:** buka aplikasi saat online. Yang diunduh hanya berkas yang berubah, lalu muncul **Versi baru siap**. Ketuk **Muat ulang** kapan pun kamu sempat; sebelum diketuk, versi lama tetap dipakai.
>
> Khusus pembaruan Desember 2026, hampir seluruh data kamus Inggris berubah (unduhan sampai sekitar 36 MB sebelum kompresi), jadi pakai Wi-Fi. Kalau dari versi sebelumnya tombol itu belum ada, biarkan beberapa menit, tutup, lalu buka lagi.

> [!IMPORTANT]
> Favorit, daftar, dan progres hanya tersimpan di browser HP itu. Gunakan **Cadangkan** di tab Daftar sebelum ganti HP atau menghapus data browser. Catatan pencarian tidak ikut dicadangkan.

## ⚖️ Seberapa akurat?

Anggap Katakilat sebagai **bantuan cepat**, bukan pengganti KBBI atau kamus akademik.

- Sebagian padanan Indonesia terasa kaku, bernuansa Melayu, atau bukan pilihan yang paling wajar. Kalau janggal, baca definisi Inggrisnya.
- Pada uji kecil 59 kata, arti yang tampil pertama tepat pada 46 kata (78%), naik dari 42 di versi sebelumnya. Kunci jawabannya disusun sendiri (dibantu AI), bukan dicocokkan ke KBBI, jadi anggap sebagai gambaran kasar.
- Sekitar separuh entri Inggris belum punya arti Indonesia.
- Level CEFR diberikan per kata dan jenis kata, bukan per arti, dan banyak kata tidak terdaftar. Tidak berlabel bukan berarti sulit.
- Kartu dek per level mengambil arti otomatis dari kamus, jadi sebagian meleset atau tidak cocok dengan definisinya.
- Sebagian arti ditulis AI: dek kata pilihan aplikasi, arti 70 idiom, dan seluruh kartu akar kata.
- Frasa terpisah ditebak dari pola kalimat, jadi bisa salah kenal.
- Arti Latin diterjemahkan otomatis lewat bahasa Inggris.
- Definisi yang tampil pertama belum tentu makna yang cocok dengan kalimatmu.

Untuk istilah medis, hukum, atau akademik, selalu cek sumber resmi.

---

<details>
<summary><strong>🛠️ Untuk pengembang</strong></summary>

<br>

Web statis: HTML, CSS, dan JavaScript tanpa server, dengan service worker untuk mode offline.

| Berkas / folder | Fungsi |
|---|---|
| `index.html` | Halaman utama, pencarian, favorit, daftar, dan akar kata |
| `baca.js` | Baca kalimat |
| `bahasa.js` | Kamus Prancis, Jerman, dan Latin |
| `latihan.js` | Mode latihan |
| `anim.js` | Animasi dan umpan balik |
| `sw.js` | Service worker |
| `d/` | Data kamus Inggris |
| `l/` | Data Prancis, Jerman, dan Latin |
| `starts.json`, `exc.json`, `words.txt` | Indeks, bentuk tak beraturan, daftar kata untuk koreksi |
| `dek.json` | Dek kata pilihan aplikasi |
| `level.json`, `lv-*.json` | Label level CEFR dan kartu latihan per level |
| `idiom.json`, `akar.json` | Arti idiom tambahan dan akar kata (disusun AI) |
| `fonts/` | Aset font |
| `docs/` | Gambar untuk README |

**GitHub Pages untuk fork:** Settings → Pages → *Deploy from a branch* → `main`, folder `/ (root)`.

</details>

## 📚 Sumber data & lisensi

| Sumber | Dipakai untuk |
|---|---|
| [WordNet 3.0](https://wordnet.princeton.edu/), Princeton University | Kosakata dan definisi Inggris |
| [Wordnet Bahasa](https://sourceforge.net/projects/wn-msa/) (lisensi MIT) | Padanan Indonesia |
| [Langle](https://github.com/stkhat/langle) (CC BY-SA 4.0) | Inggris–Indonesia, serta Prancis dan Jerman ke Inggris/Indonesia |
| [Wiktionary](https://www.wiktionary.org/) lewat [Kaikki](https://kaikki.org/) | Sumber leksikografis data Langle |
| [CEFR-J Wordlist 1.5](https://github.com/openlanguageprofiles/olp-en-cefrj), Yukio Tono, Tokyo University of Foreign Studies | Level A1–B2 |
| [Octanove Vocabulary Profile 1.0](https://github.com/openlanguageprofiles/olp-en-cefrj) (CC BY-SA 4.0) | Level C1–C2 |
| [simplemma](https://github.com/adbar/simplemma) | Bentuk kata Prancis dan Jerman |
| [WORDS](https://github.com/mk270/whitakers-words), William A. Whitaker | Kamus Latin |

Tiap sumber punya ketentuan sendiri, dan lisensi satu dataset tidak otomatis berlaku untuk seluruh repository. Atribusi lengkap ada di [`LICENSE.txt`](LICENSE.txt); baca sebelum mendistribusikan ulang.

## 🗺️ Arah pengembangan

- Arti Indonesia yang lebih wajar dan penanda sumbernya
- Daftar idiom dan akar kata yang lebih lengkap, sebaiknya ditinjau manusia
- Latihan yang makin adaptif
- Sinkronisasi kosakata antarperangkat

## 🤝 Kontribusi

Menemukan arti yang keliru atau bug? Buka [Issue](https://github.com/kazadarojat/kata/issues) dan sertakan kata yang dicari, hasil yang diharapkan, serta HP dan browser yang dipakai.

---

<p align="center">
  <strong>⚡ Katakilat</strong><br>
  <em>Temukan kata. Pahami makna. Perkaya kosakata.</em><br><br>
  <sub>Endearingly Atelier</sub>
</p>
