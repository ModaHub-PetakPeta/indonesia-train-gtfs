# KA Sumatera


Versi data `modahub-20261222-c935d17b`, berlaku 1 Desember 2026 sampai 31 Desember 2027. [Unduh zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-sumatera.zip) atau kembali ke [daftar semua feed](../../README.md).

## Ringkasan

- Operator: PT Kereta Api Indonesia (Persero), PT Railink
- 16 rute dan 108 stasiun yang melayani naik-turun
- 110 perjalanan pada hari kerja dan 110 pada hari Minggu, dihitung satu arah
- 15 perjalanan fakultatif tersimpan tanpa hari aktif, jadi tidak dihitung di tabel rute. Karena itu ada rute dengan angka 0.
- Data tarif: tidak ada

## Rute

| Rute | Stasiun ujung | Perjalanan hari kerja | Perjalanan Minggu |
|---|---|--:|--:|
| Amir Hamzah: Binjai – Besitang | Besitang – Binjai | 0 | 0 |
| Bukit Serelo: Kertapati – Lubuklinggau | Kertapati – Lubuklinggau | 2 | 2 |
| Cut Meutia: Kutablang – Muara Satu | Kutablang – Muara Satu; Bungkaih – Kutablang | 0 | 0 |
| Datuk Belambangan: Siantar – Tebing Tinggi – Lalang | Lalang – Tebing Tinggi; Siantar – Tebing Tinggi | 8 | 8 |
| Kuala Stabas: Tanjungkarang – Baturaja | Baturaja – Tanjungkarang | 4 | 4 |
| Kualanamu: Medan – Kualanamu (Bandara) | Kualanamu – Medan | 24 | 24 |
| Lembah Anai: Padang – Kayu Tanam | Kayu Tanam – Padang | 6 | 6 |
| Minangkabau Ekspres: Pulau Aie – Bandara Internasional Minangkabau | Bandara Internasional Minangkabau – Pulau Aie | 12 | 12 |
| Pariaman Ekspres: Pauh Lima – Naras | Naras – Pauh Lima; Naras – Padang | 10 | 10 |
| Putri Deli: Medan – Tanjungbalai | Medan – Tanjungbalai | 6 | 6 |
| Rajabasa: Kertapati – Tanjungkarang | Kertapati – Tanjungkarang | 2 | 2 |
| Siantar Ekspres: Medan – Pematangsiantar | Medan – Siantar | 4 | 4 |
| Sindang Marga: Kertapati – Lubuklinggau | Kertapati – Lubuklinggau | 2 | 2 |
| Sri Lelawangsa: Sri Lelawangsa (Medan – Binjai – Kuala Bingai) | Binjai – Medan; Kuala Bingai – Medan | 20 | 20 |
| Sri Lelawangsa: Sri Lelawangsa (Medan – Lubuk Pakam) | Lubuk Pakam – Medan | 4 | 4 |
| Sribilah Utama: Medan – Rantau Prapat | Medan – Rantau Prapat | 6 | 6 |

## Isi berkas

| Berkas | Isi | Baris data |
|---|---|--:|
| [agency.txt](agency.txt) | Operator | 2 |
| [stops.txt](stops.txt) | Stasiun, peron, dan pintu masuk beserta koordinat | 108 |
| [routes.txt](routes.txt) | Daftar lintas atau nama KA | 16 |
| [trips.txt](trips.txt) | Setiap perjalanan kereta | 125 |
| [stop_times.txt](stop_times.txt) | Jam datang dan berangkat di tiap stasiun | 1.029 |
| [calendar.txt](calendar.txt) | Hari operasi | 2 |
| [shapes.txt](shapes.txt) | Garis rel untuk digambar di peta | 53.179 |
| [feed_info.txt](feed_info.txt) | Penerbit, masa berlaku, dan versi data | 1 |
| [attributions.txt](attributions.txt) | Sumber data | 5 |
| [README.txt](README.txt) | Catatan khusus feed ini | - |
| [LICENSE.txt](LICENSE.txt) | Lisensi | - |

## Sumber

- [Direktorat Jenderal Perkeretaapian Kemenhub: KP-DJKA 117 Tahun 2026 tentang GAPEKA 2026 Sumatera Bagian Utara [perjalanan, urutan stasiun henti, jam datang dan berangkat]](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20117%20TAHUN%202026%20GAPEKA%20SUMBAGUT.pdf)
- [Direktorat Jenderal Perkeretaapian Kemenhub: KP-DJKA 118 Tahun 2026 tentang GAPEKA 2026 Sumatera Bagian Barat [perjalanan, urutan stasiun henti, jam datang dan berangkat]](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20118%20TAHUN%202026%20GAPEKA%20SUMBAGBAR.pdf)
- [Direktorat Jenderal Perkeretaapian Kemenhub: KP-DJKA 119 Tahun 2026 tentang GAPEKA 2026 Sumatera Bagian Selatan [perjalanan, urutan stasiun henti, jam datang dan berangkat]](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20119%20TAHUN%202026%20GAPEKA%20SUMBAGSEL.pdf)
- [© OpenStreetMap contributors (ODbL 1.0) [garis rel, posisi stasiun dan pintu masuk]](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta, modahub.petakpeta.com [penyusun GTFS, ODbL 1.0]](https://modahub.petakpeta.com)
