# MRT Jakarta


Versi data `modahub-20261030-5a529d00`, berlaku 1 Januari 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/mrt-jakarta.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: PT MRT Jakarta (Perseroda)
- 1 rute dan 13 stasiun yang melayani naik-turun, dengan 60 pintu masuk
- 285 perjalanan pada hari kerja dan 219 pada hari Minggu, dihitung satu arah
- Data tarif: ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| M1: Jalur Utara-Selatan (Lebak Bulus - Bundaran HI) | Bundaran HI Bank Jakarta – Lebak Bulus Bank Syariah Indonesia; Blok M BCA – Lebak Bulus Bank Syariah Indonesia; Blok M BCA – Bundaran HI Bank Jakarta | 285 | 219 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 86 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 1 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 504 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 6.528 |
| [calendar.txt](calendar.txt) | Hari operasi | 2 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 377 |
| [fare_attributes.txt](fare_attributes.txt) | Harga tiket | 12 |
| [fare_rules.txt](fare_rules.txt) | Aturan pemakaian harga tiket | 156 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 5 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [MRT Jakarta: jadwal keberangkatan resmi [jam berangkat tiap stasiun, hari biasa dan libur; dicocokkan 21 Des 2026]](https://jakartamrt.co.id/jadwal-keberangkatan)
- [Transport for Jakarta (FDTJ): Peta Integrasi Transportasi Umum Jakarta 2026-08c [nama hak penamaan stasiun]](https://transportforjakarta.or.id/wp-content/uploads/2026/09/2026-08c-Peta-Integrasi-Jakarta-FDTJ-Web-3.pdf)
- [ANTARA: Visa Indonesia pegang hak penamaan stasiun MRT Blok A](https://www.antaranews.com/berita/5688779/visa-indonesia-pegang-hak-penamaan-stasiun-mrt-blok-a)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
