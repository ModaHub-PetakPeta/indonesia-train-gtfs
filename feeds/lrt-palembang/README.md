# LRT Sumatera Selatan (Palembang)


Versi data `modahub-20261220-8a894b34`, berlaku 1 Oktober 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/lrt-palembang.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: LRT Sumatera Selatan
- 1 rute dan 13 stasiun yang melayani naik-turun
- 94 perjalanan pada hari kerja dan 94 pada hari Minggu, dihitung satu arah
- Data tarif: ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| 1: LRT Palembang (DJKA -> Bandara) | Bandara – DJKA | 94 | 94 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 13 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 1 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 94 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 1.222 |
| [calendar.txt](calendar.txt) | Hari operasi | 1 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 776 |
| [fare_attributes.txt](fare_attributes.txt) | Harga tiket | 2 |
| [fare_rules.txt](fare_rules.txt) | Aturan pemakaian harga tiket | 3 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 4 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [LRT Sumsel (BPKARSS, Kemenhub): Jadwal Perjalanan LRT Sumsel per 1 Januari 2026 [jam 94 perjalanan di 13 stasiun]](https://drive.google.com/file/d/1V076qJiyYE3zHRpZuHh_-OBBsOzjvD2x/view)
- [LRT Sumsel (BPKARSS, Kemenhub): Tarif dan Pembayaran [Rp5.000 DJKA-Asrama Haji, Rp10.000 ke/dari Bandara]](https://lrtsumsel.com/pricing)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
