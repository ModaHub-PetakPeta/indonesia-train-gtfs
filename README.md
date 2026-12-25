# Indonesia Train GTFS

Jadwal, stasiun, dan garis rel MRT, LRT, KRL, dan kereta api di Indonesia dalam format GTFS. Disusun oleh [ModaHub by PetakPeta](https://modahub.petakpeta.com).

*Unofficial GTFS feeds for metro, light rail, commuter rail and intercity trains in Indonesia. [English below](#english).*

> **Ini bukan feed resmi operator.** Periksa pengumuman resmi operator sebelum bepergian.

## Daftar feed

| Feed | Rute | Stasiun | Perjalanan hari kerja | Perjalanan Minggu | Tarif | Unduh |
|---|--:|--:|--:|--:|---|---|
| [MRT Jakarta](feeds/mrt-jakarta/) | 1 | 13 | 285 | 219 | Ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/mrt-jakarta.zip) |
| [LRT Jakarta](feeds/lrt-jakarta/) | 1 | 9 | 167 | 167 | Ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/lrt-jakarta.zip) |
| [LRT Jabodebek](feeds/lrt-jabodebek/) | 2 | 18 | 430 | 270 | Ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/lrt-jabodebek.zip) |
| [LRT Sumatera Selatan (Palembang)](feeds/lrt-palembang/) | 1 | 13 | 94 | 94 | Ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/lrt-palembang.zip) |
| [KRL Commuter Line Jabodetabek](feeds/krl-jabodetabek/) | 6 | 84 | 1.168 | 1.144 | Tidak ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/krl-jabodetabek.zip) |
| [KA jarak jauh dan KA lokal Jawa](feeds/ka-jawa/) | 100 | 259 | 516 | 516 | Tidak ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-jawa.zip) |
| [KA Bandara Soekarno-Hatta](feeds/ka-bandara-soekarno-hatta/) | 1 | 8 | 64 | 64 | Tidak ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-bandara-soekarno-hatta.zip) |
| [KA Sumatera](feeds/ka-sumatera/) | 16 | 108 | 110 | 110 | Tidak ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-sumatera.zip) |
| [KA Sulawesi Selatan (Makassar-Parepare)](feeds/ka-sulawesi-selatan/) ⚠️ | 2 | 14 | 6 | 6 | Tidak ada | [zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-sulawesi-selatan.zip) |

Perjalanan dihitung satu arah. Klik nama feed untuk melihat daftar rute, isi tiap berkas, dan sumbernya.

⚠️ Jam KA Sulawesi Selatan belum benar dan sedang diperbaiki. Lihat [penjelasannya](feeds/ka-sulawesi-selatan/).

## Cara pakai

- **Untuk aplikasi atau analisis:** unduh zip di [Releases](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest). Format ini bisa dibaca OpenTripPlanner, QGIS, dan alat GTFS lain.
- **Untuk melihat isinya:** buka folder [`feeds/`](feeds/). Isinya sama dengan zip, tetapi bisa dibaca langsung di GitHub.
- **Untuk versi terbaru:** ambil dari `https://modahub.petakpeta.com/gtfs/<nama-feed>.zip`. Repo ini adalah salinan per 25 Desember 2026.

Kesembilan feed diperiksa dengan [GTFS Validator](https://github.com/MobilityData/gtfs-validator) 7.1.0 pada 25 Desember 2026: tidak ada error. Beberapa feed masih punya peringatan kecil, misalnya nama rute yang terlalu panjang.

## Isi setiap feed

| Berkas | Isi |
|---|---|
| `agency.txt` | Operator |
| `stops.txt` | Stasiun, peron, dan pintu masuk beserta koordinat |
| `routes.txt` | Daftar lintas atau nama KA |
| `trips.txt` | Setiap perjalanan kereta |
| `stop_times.txt` | Jam datang dan berangkat di tiap stasiun |
| `calendar.txt` | Hari operasi |
| `shapes.txt` | Garis rel untuk digambar di peta |
| `fare_attributes.txt` | Harga tiket |
| `fare_rules.txt` | Aturan pemakaian harga tiket |
| `transfers.txt` | Waktu pindah kereta |
| `feed_info.txt` | Penerbit, masa berlaku, dan versi data |
| `attributions.txt` | Sumber data |
| `README.txt` | Catatan khusus feed ini |
| `LICENSE.txt` | Lisensi |

Tidak semua feed punya berkas tarif dan `transfers.txt`. Penjelasan setiap kolom ada di [dokumentasi GTFS](https://gtfs.org/documentation/schedule/reference/).

## Sumber jadwal

- **MRT Jakarta:** Jadwal resmi MRT Jakarta.
- **LRT Jakarta:** Jadwal resmi LRT Jakarta.
- **LRT Jabodebek:** Jadwal dan tarif resmi LRT Jabodebek (KAI).
- **LRT Sumatera Selatan (Palembang):** Jadwal dan tarif resmi LRT Sumsel.
- **KRL Commuter Line Jabodetabek:** SK Dirjen Perkeretaapian KP-DJKA 116 Tahun 2026 (GAPEKA 2026) dan jadwal KAI Commuter.
- **KA jarak jauh dan KA lokal Jawa:** SK Dirjen Perkeretaapian KP-DJKA 116 Tahun 2026 (GAPEKA 2026).
- **KA Bandara Soekarno-Hatta:** SK Dirjen Perkeretaapian KP-DJKA 116 Tahun 2026 (GAPEKA 2026).
- **KA Sumatera:** SK Dirjen Perkeretaapian KP-DJKA 117, 118, dan 119 Tahun 2026 (GAPEKA 2026).
- **KA Sulawesi Selatan (Makassar-Parepare):** Wikimedia Commons (CC BY 4.0) dan Wikipedia (CC BY-SA 4.0).

Garis rel, posisi stasiun, dan pintu masuk berasal dari OpenStreetMap. Tautan sumber ada di halaman tiap feed.

## Keterbatasan

- Posisi stasiun bisa meleset beberapa meter.
- Pada feed KRL dan KA, jam dengan `timepoint=0` adalah perhitungan ModaHub, bukan jam resmi.
- Tarif hanya ada di feed MRT dan LRT.
- KA fakultatif di Jawa, Bandara Soekarno-Hatta, dan Sumatera disimpan tanpa hari aktif, karena tanggal jalannya tidak tercantum di SK.
- Beberapa KA belum dimasukkan. Daftarnya ada di `README.txt` feed [KA Jawa](feeds/ka-jawa/README.txt) dan [KA Sumatera](feeds/ka-sumatera/README.txt).

## Lisensi dan sitasi

Data berlisensi [Open Database License (ODbL) 1.0](LICENSE). Boleh dipakai, diubah, dan dibagikan, termasuk untuk komersial, dengan syarat:

1. sumbernya dicantumkan di tempat yang terlihat pengguna;
2. basis data turunan yang dibagikan memakai lisensi yang sama.

Contoh sitasi:

> Data MRT Jakarta: ModaHub by PetakPeta (modahub.petakpeta.com) dan © kontributor OpenStreetMap, ODbL 1.0.

Nama dan logo operator tetap milik masing-masing operator.

## Menemukan kesalahan?

[Laporkan lewat formulir](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/issues/new?template=kesalahan-data.yml) atau kirim email ke team.petakpeta@gmail.com.

## English

Each folder in [`feeds/`](feeds/) holds one GTFS feed as plain text. Ready-to-use zips are in [Releases](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest).

- These feeds are unofficial. Check the operator's announcements before you travel.
- Timetables come from the operators and Indonesian government decrees, except South Sulawesi. **The South Sulawesi times are currently wrong**; use the [official timetable](https://www.instagram.com/p/DZ0zmCoE3Ww/) until the feed is updated.
- Tracks, stations and entrances come from OpenStreetMap. Station positions can be off by a few metres.
- In the KRL and intercity feeds, times with `timepoint=0` are calculated by ModaHub.
- Only the MRT and LRT feeds include fares.

Licensed under the [ODbL 1.0](LICENSE). Credit the source where your users can see it, and share derived databases under the same licence. Suggested credit:

> MRT Jakarta data: ModaHub by PetakPeta (modahub.petakpeta.com) and © OpenStreetMap contributors, ODbL 1.0.
