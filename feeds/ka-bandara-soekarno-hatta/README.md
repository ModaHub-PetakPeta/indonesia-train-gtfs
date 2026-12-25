# KA Bandara Soekarno-Hatta


Versi data `modahub-20261222-918c259e`, berlaku 1 Desember 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-bandara-soekarno-hatta.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: PT KAI Commuter
- 1 rute dan 8 stasiun yang melayani naik-turun
- 64 perjalanan pada hari kerja dan 64 pada hari Minggu, dihitung satu arah
- 6 perjalanan fakultatif tersimpan tanpa hari aktif, jadi tidak dihitung di tabel rute. Karena itu ada rute dengan angka 0.
- Data tarif: tidak ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| KA Bandara Soetta: Bogor/Manggarai – Bandara Soekarno-Hatta | Bandara Soekarno-Hatta – Manggarai; Bandara Soekarno-Hatta – Bogor | 64 | 64 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 8 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 1 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 70 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 432 |
| [calendar.txt](calendar.txt) | Hari operasi | 2 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 3.020 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 3 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [Direktorat Jenderal Perkeretaapian Kemenhub: KP-DJKA 116 Tahun 2026 tentang GAPEKA 2026 Jawa [perjalanan, urutan stasiun henti, jam datang dan berangkat]](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20116%20TAHUN%202026%20GAPEKA%20JAWA.pdf)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
