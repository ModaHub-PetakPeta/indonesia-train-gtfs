# LRT Jakarta


Versi data `modahub-20261114-4baddbbf`, berlaku 1 Januari 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/lrt-jakarta.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: LRT Jakarta
- 1 rute dan 9 stasiun yang melayani naik-turun, dengan 2 pintu masuk
- 167 perjalanan pada hari kerja dan 167 pada hari Minggu, dihitung satu arah
- Data tarif: ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| LRT Jakarta: Kelapa Gading - Manggarai | Kelapa Gading – Manggarai | 167 | 167 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 24 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 1 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 167 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 1.837 |
| [calendar.txt](calendar.txt) | Hari operasi | 1 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 1.362 |
| [fare_attributes.txt](fare_attributes.txt) | Harga tiket | 1 |
| [fare_rules.txt](fare_rules.txt) | Aturan pemakaian harga tiket | 1 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 6 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [Journalarta 18 Sep 2026 dan Dishub DKI (Media Indonesia, Jawapos): Pramuka, Matraman, Proklamasi belum dibuka, kereta melintas; Pramuka dibuka 11 Nov 2026 (Kompas). Matraman dan Proklamasi tanpa naik/turun, cek pemilik 14 Nov 2026](https://journalarta.com/news/2026/09/18/3-stasiun-lrt-kelapa-gading-manggarai-belum-beroperasi-ini-alasannya/)
- [LRT Jakarta: Jadwal Kereta resmi, diambil 11 Nov 2026 [jam berangkat per stasiun, headway 12 menit, Kelapa Gading - Manggarai 05.30-22.00]](https://www.lrtjakarta.co.id/schedule)
- [Kompas 10 Sep 2026: LRT Jakarta Velodrome-Manggarai [stasiun fase 1B, waktu tempuh 28 menit, jam uji coba]](https://megapolitan.kompas.com/read/2026/09/10/16552761/rute-baru-lrt-jakarta-velodrome-manggarai-mulai-beroperasi-ini-5)
- [Transport for Jakarta (FDTJ): Peta Integrasi Transportasi Umum Jakarta 2026-08c [rute Kelapa Gading - Manggarai, nama Kelapa Gading]](https://transportforjakarta.or.id/wp-content/uploads/2026/09/2026-08c-Peta-Integrasi-Jakarta-FDTJ-Web-3.pdf)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
