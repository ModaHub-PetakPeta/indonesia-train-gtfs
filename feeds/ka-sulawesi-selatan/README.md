# KA Sulawesi Selatan (Makassar-Parepare)

> **Jam di feed ini belum benar.** Sebagian besar jam adalah perkiraan, dan jadwal resmi Balai Pengelola Kereta Api Sulawesi Selatan ternyata berbeda. Misalnya, KA Lontara pagi berangkat dari Mandai pukul 07.00, bukan 07.30, dan KA Andalan Celebes berjalan sore, bukan pagi. Sampai feed ini diperbarui, pakai [jadwal resmi BPKA Sulsel](https://www.instagram.com/p/DZ0zmCoE3Ww/).

Versi data `modahub-20261222-54b8bd25`, berlaku 1 Oktober 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-sulawesi-selatan.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: PT Kereta Api Indonesia (Persero) dan PT Sulsel Citra Indonesia
- 2 rute dan 14 stasiun yang melayani naik-turun
- 6 perjalanan pada hari kerja dan 6 pada hari Minggu, dihitung satu arah
- Data tarif: tidak ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| Andalan Celebes: Mangilu – Garongkong | Garongkong – Mangilu | 2 | 2 |
| Lontara: Mandai – Palanro / Mandai – Garongkong | Mandai – Palanro; Garongkong – Mandai | 4 | 4 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 14 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 2 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 6 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 56 |
| [calendar.txt](calendar.txt) | Hari operasi | 1 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 3.501 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 4 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [Wikimedia Commons: Transit Network Map of Makassar 2026-04-20 (CC BY 4.0) [jam berangkat dari Mandai 07.30 dan 12.35]](https://commons.wikimedia.org/wiki/File:Transit_Network_Map_of_Makassar.pdf)
- [Wikipedia: Kereta api Andalan Celebes dan Lontara (CC BY-SA 4.0) [pola layanan dan waktu tempuh]](https://id.wikipedia.org/wiki/Kereta_api_Andalan_Celebes_dan_Lontara)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
