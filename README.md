# Katakilat

Kamus kilat untuk dibuka di HP sambil main game. Inggris, Prancis, Jerman, dan Latin ke bahasa Indonesia, bisa dipakai tanpa internet.

## Memasang di GitHub Pages

1. Buka **Settings → Pages** di repo ini.
2. Pada **Build and deployment**, pilih **Deploy from a branch**, lalu cabang **main** dan folder **/ (root)**. Klik **Save**.
3. Tunggu beberapa menit, lalu buka <https://kazadarojat.github.io/kata/> di HP.
4. Biarkan terbuka sampai muncul **Siap offline** (unduhan sekitar 40 MB, sekali saja). Lewat menu browser, pilih **Tambahkan ke layar utama**.

Favorit dan catatan tersimpan di browser HP, terpisah untuk tiap alamat. Untuk memindahkannya, pakai **Cadangkan** dan **Pulihkan** di tab Favorit.

## Isi

| Berkas | Isi |
| --- | --- |
| `index.html`, `*.js`, `sw.js` | Aplikasi dan mode offline |
| `d/`, `starts.json`, `exc.json`, `words.txt`, `dek.json` | Kamus Inggris, koreksi typo, dek latihan |
| `l/fr`, `l/de`, `l/la` | Kamus Prancis, Jerman, Latin (JSON terkompresi gzip) |
| `fonts/` | Font, beserta lisensinya |

## Yang perlu diketahui

- Alur Latin: Latin → Inggris → Indonesia. Arti Indonesianya otomatis, jadi cek arti Inggrisnya kalau terasa janggal.
- Sebagian arti Prancis dan Jerman ditulis AI oleh penyusun datanya (Langle). Kata yang jarang atau teknis bisa hanya punya arti Inggris.
- Koreksi typo hanya untuk bahasa Inggris. Prancis, Jerman, dan Latin tetap ketemu walau aksennya tidak diketik.

## Sumber data dan lisensi

Datanya sudah diolah dari sumber aslinya (diringkas, dipotong per huruf, dijembatani ke bahasa Indonesia).

- **WordNet 3.0**, Princeton University (lisensi WordNet, lihat `LICENSE.txt`).
- **Wordnet Bahasa**, Noor, Sapuan, dan Bond (MIT, lihat `LICENSE.txt`).
- **Prancis dan Jerman** (`l/fr`, `l/de`): paket `@langle/fr-en`, `fr-id`, `de-en`, `de-id`, `en-id` dari [Langle](https://github.com/stkhat/langle), bersumber dari Wiktionary lewat kaikki.org/wiktextract. Lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); turunannya di repo ini memakai lisensi yang sama.
- **Bentuk kata Prancis dan Jerman**: [simplemma](https://github.com/adbar/simplemma), Adrien Barbaresi (MIT); datanya antara lain dari lemmatization-lists (Open Database License) dan UniMorph (CC BY-SA).
- **Latin** (`l/la`): [WORDS](https://github.com/mk270/whitakers-words), Copyright William A. Whitaker (1936-2010). "Permission is hereby freely given for any and all use of program and data."
