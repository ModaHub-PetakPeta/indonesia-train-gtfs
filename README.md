# GTFS ModaHub by PetakPeta

Data GTFS untuk MRT, LRT, KRL, dan kereta api di Indonesia, disusun oleh [ModaHub by PetakPeta](https://modahub.petakpeta.com).

*GTFS feeds for metro, light rail, commuter rail and intercity trains in Indonesia. [English below](#english).*

> **Ini bukan feed resmi operator.** Periksa pengumuman resmi operator sebelum bepergian.

## Daftar data

| Layanan | Berkas | Rute | Trip | Sumber jadwal | Versi |
|---|---|--:|--:|---|---|
| MRT Jakarta | [mrt-jakarta.zip](gtfs/mrt-jakarta.zip) | 1 | 504 | Jadwal keberangkatan resmi MRT Jakarta | `modahub-20261030-5a529d00` |
| LRT Jakarta | [lrt-jakarta.zip](gtfs/lrt-jakarta.zip) | 1 | 167 | Jadwal resmi LRT Jakarta | `modahub-20261114-4baddbbf` |
| LRT Jabodebek | [lrt-jabodebek.zip](gtfs/lrt-jabodebek.zip) | 2 | 700 | Jadwal dan tarif resmi LRT Jabodebek (KAI) | `modahub-20261103-9d9f557f` |
| LRT Sumatera Selatan (Palembang) | [lrt-palembang.zip](gtfs/lrt-palembang.zip) | 1 | 94 | Jadwal dan tarif resmi LRT Sumsel | `modahub-20261220-8a894b34` |
| KRL Commuter Line Jabodetabek | [krl-jabodetabek.zip](gtfs/krl-jabodetabek.zip) | 6 | 1168 | SK Dirjen Perkeretaapian KP-DJKA 116 Tahun 2026 (GAPEKA 2026), jadwal KAI Commuter | `modahub-20261222-2eab93de` |
| KA jarak jauh dan KA lokal Jawa | [ka-jawa.zip](gtfs/ka-jawa.zip) | 100 | 555 | SK Dirjen Perkeretaapian KP-DJKA 116 Tahun 2026 (GAPEKA 2026) | `modahub-20261222-def923be` |
| KA Bandara Soekarno-Hatta | [ka-bandara-soekarno-hatta.zip](gtfs/ka-bandara-soekarno-hatta.zip) | 1 | 70 | SK Dirjen Perkeretaapian KP-DJKA 116 Tahun 2026 (GAPEKA 2026) | `modahub-20261222-918c259e` |
| KA Sumatera | [ka-sumatera.zip](gtfs/ka-sumatera.zip) | 16 | 125 | SK Dirjen Perkeretaapian KP-DJKA 117, 118, 119 Tahun 2026 (GAPEKA 2026) | `modahub-20261222-c935d17b` |
| KA Sulawesi Selatan (Makassar-Parepare) | [ka-sulawesi-selatan.zip](gtfs/ka-sulawesi-selatan.zip) | 2 | 6 | Wikimedia Commons (CC BY 4.0) dan Wikipedia (CC BY-SA 4.0); sebagian besar jam adalah perkiraan | `modahub-20261222-54b8bd25` |

Isi repo ini disalin dari berkas unduhan ModaHub pada 25 Desember 2026. Versi terbaru selalu ada di `https://modahub.petakpeta.com/gtfs/<nama-berkas>.zip`, misalnya [modahub.petakpeta.com/gtfs/mrt-jakarta.zip](https://modahub.petakpeta.com/gtfs/mrt-jakarta.zip).

## Yang perlu diketahui

- Rincian sumber tiap data ada di `attributions.txt`, dan catatan khususnya di `README.txt`, keduanya di dalam zip.
- Garis rel dan posisi stasiun berasal dari OpenStreetMap. Posisi stasiun bisa meleset beberapa meter.
- Pada KRL dan KA, jam dengan `timepoint=0` adalah perhitungan ModaHub, bukan jam resmi, dan bisa meleset beberapa menit.
- KRL dan KA tidak memuat tarif.
- KA fakultatif di Jawa dan Sumatera ada di service `G26_FAKULTATIF` tanpa hari aktif, karena tanggal jalannya tidak tercantum di SK.
- Beberapa KA belum dimasukkan. Daftarnya ada di `README.txt` dalam zip KA Jawa dan KA Sumatera.

## Lisensi dan sitasi

Data berlisensi [Open Database License (ODbL) 1.0](LICENSE). Boleh dipakai, diubah, dan dibagikan, termasuk untuk komersial, dengan syarat:

1. sumbernya dicantumkan di tempat yang terlihat pengguna;
2. basis data turunan yang dibagikan memakai lisensi yang sama.

Contoh sitasi:

> Data MRT Jakarta: ModaHub by PetakPeta (modahub.petakpeta.com) dan © kontributor OpenStreetMap, ODbL 1.0.

Nama dan logo operator tetap milik masing-masing operator.

## Menemukan kesalahan?

Buka *issue* di repo ini atau kirim email ke team.petakpeta@gmail.com. Sertakan nama berkas, stasiun atau nomor KA, dan sumber yang benar.

## English

Unofficial GTFS feeds compiled by [ModaHub by PetakPeta](https://modahub.petakpeta.com). They are not published by the operators, so check official announcements before you travel.

- Timetables come from the operators and from Indonesian government decrees, except South Sulawesi, which uses Wikimedia Commons and Wikipedia and is mostly estimated. Sources are listed in each zip's `attributions.txt`.
- Tracks and station positions come from OpenStreetMap. Station positions can be off by a few metres.
- In the KRL and intercity feeds, times with `timepoint=0` are calculated by ModaHub and can be off by a few minutes. These feeds have no fares.
- This repository is a copy made on 25 December 2026. The latest files are at `https://modahub.petakpeta.com/gtfs/<file-name>.zip`.

Licensed under the [ODbL 1.0](LICENSE). Credit the source where your users can see it, and share derived databases under the same licence. Suggested credit:

> MRT Jakarta data: ModaHub by PetakPeta (modahub.petakpeta.com) and © OpenStreetMap contributors, ODbL 1.0.
