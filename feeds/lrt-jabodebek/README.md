# LRT Jabodebek


Versi data `modahub-20261103-9d9f557f`, berlaku 1 Januari 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/lrt-jabodebek.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: LRT Jabodebek
- 2 rute dan 18 stasiun yang melayani naik-turun, dengan 13 pintu masuk
- 430 perjalanan pada hari kerja dan 270 pada hari Minggu, dihitung satu arah
- Data tarif: ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| Lini Bekasi: Dukuh Atas - Jati Mulya | Dukuh Atas – Jati Mulya | 214 | 136 |
| Lini Cibubur: Dukuh Atas - Harjamukti | Dukuh Atas – Harjamukti | 216 | 134 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 49 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 2 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 700 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 9.100 |
| [calendar.txt](calendar.txt) | Hari operasi | 3 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 11.166 |
| [fare_attributes.txt](fare_attributes.txt) | Harga tiket | 32 |
| [fare_rules.txt](fare_rules.txt) | Aturan pemakaian harga tiket | 648 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 4 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [LRT Jabodebek (KAI): Jadwal Keberangkatan resmi, diambil 3 Nov 2026 [jam berangkat per stasiun, hari biasa dan libur]](https://lrtjabodebek.kai.id/jadwal-keberangkatan)
- [LRT Jabodebek (KAI): Informasi Tarif resmi, diambil 14 Des 2026 [tarif per pasangan stasiun, jam sibuk dan luar jam sibuk]](https://lrtjabodebek.kai.id/informasi-tarif)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
