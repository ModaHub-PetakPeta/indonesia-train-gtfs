# KRL Commuter Line Jabodetabek


Versi data `modahub-20261222-2eab93de`, berlaku 1 Desember 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/krl-jabodetabek.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: KRL Commuterline
- 6 rute dan 84 stasiun yang melayani naik-turun, dengan 29 pintu masuk
- 1.168 perjalanan pada hari kerja dan 1.144 pada hari Minggu, dihitung satu arah
- Data tarif: tidak ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| BOG: Commuter Line Bogor | Bogor – Jakarta Kota; Bogor – Manggarai; Bogor – Depok; 3 relasi lain | 350 | 337 |
| CIK: Commuter Line Cikarang | Bekasi – Kampung Bandan; Angke – Bekasi; Cikarang – Kampung Bandan; 11 relasi lain | 391 | 391 |
| NAM: Commuter Line Nambo | Jakarta Kota – Nambo; Depok – Nambo | 36 | 36 |
| RAN: Commuter Line Rangkasbitung | Rangkasbitung – Tanah Abang; Parung Panjang – Tanah Abang; Tanah Abang – Tigaraksa; 6 relasi lain | 205 | 194 |
| TAN: Commuter Line Tangerang | Duri – Tangerang | 122 | 122 |
| TP: Commuter Line Tanjung Priok | Jakarta Kota – Tanjung Priok | 64 | 64 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 1 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 199 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 6 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 1.168 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 18.714 |
| [calendar.txt](calendar.txt) | Hari operasi | 2 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 17.961 |
| [transfers.txt](transfers.txt) | Waktu pindah kereta | 5 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 4 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [Direktorat Jenderal Perkeretaapian Kemenhub: KP-DJKA 116 Tahun 2026 tentang GAPEKA 2026 Jawa [perjalanan, urutan stasiun henti, jam di titik waktu]](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20116%20TAHUN%202026%20GAPEKA%20JAWA.pdf)
- [KAI Commuter: Jadwal Commuter Line Jabodetabek sesuai GAPEKA 2026 [henti Jatake KA 1607 dan 1615 yang di SK tertulis lewat]](https://kci.id/layanan/info-pelanggan/jadwal)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
