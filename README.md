# Dari Planck ke Semesta

Web sains interaktif berbahasa Indonesia: satu perjalanan zoom out 3D melewati 62 orde besaran, dari panjang Planck sampai alam semesta teramati.

## Fitur

- 48 objek dengan model 3D, ukuran, penjelasan singkat, dan perbandingan, dari quark sampai Laniakea
- Gulir untuk menjauh, geser untuk memutar, ketuk label untuk mendatangi objek lain
- Penggeser skala, putar otomatis, dan katalog yang bisa dicari
- Glosarium 66 istilah sains, terhubung dari teks penjelasan (`#glosarium`)
- Lubang hitam dengan pembelokan cahaya yang dihitung langsung di shader

## Menjalankan

Tidak ada proses build. Jalankan server statis apa saja, karena `land.json` dan `jupiter.jpg` dimuat lewat HTTP:

```bash
npx serve .
# atau
python3 -m http.server 8000
```

Perlu koneksi internet untuk memuat Three.js 0.170.0, Anime.js 4.0.2, dan Google Fonts dari CDN.

## Isi repo

| Berkas | Isi |
| --- | --- |
| `index.html` | Seluruh halaman: gaya, data objek, glosarium, model 3D, dan kendali |
| `land.json` | Garis daratan untuk tekstur Bumi |
| `jupiter.jpg` | Tekstur Jupiter 360° |
| `tools/land.cjs` | Pembuat `land.json` (perlu `npm i world-atlas topojson-client`) |

Untuk menambah objek, isi satu entri di `STOPS` (data) dan satu fungsi dengan nama yang sama di `B` (model 3D berukuran 1 satuan).

## Catatan

- Ukuran objek yang tampil bersamaan sesuai skala. Jarak antarobjek, warna, dan bentuk benda subatom adalah ilustrasi.
- Pada lubang hitam, bagian gelapnya digambar seukuran cakrawala peristiwa. Aslinya, bayangan itu tampak sekitar 2,6 kali lebih lebar.
- Sisi Jupiter yang tidak terpotret disusun dari pita awan yang sama, bukan rupa aslinya.

## Kredit

- Foto Jupiter: NASA, ESA, A. Simon (Goddard Space Flight Center), dan M.H. Wong (University of California, Berkeley)
- Garis daratan: Natural Earth lewat [world-atlas](https://github.com/topojson/world-atlas)
- [Three.js](https://threejs.org) dan [Anime.js](https://animejs.com)
- Terjemahan QS Al-Qamar 54:49: Kementerian Agama RI
