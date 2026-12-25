# Sumatra trains

Data version `modahub-20261222-c935d17b`, valid 1 December 2026 to 31 December 2027. [Download the zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-sumatera.zip) or go back to [all feeds](../../README.md).

## Summary

- Operator: PT Kereta Api Indonesia (Persero), PT Railink
- 16 routes and 108 stations open to passengers
- 110 one-way trips on weekdays and 110 on Sundays
- 15 optional (fakultatif) trips are stored with no active days and are not counted in the route table, so some routes show 0
- Fares included: no

## Routes

| Route | End stations | Weekday trips | Sunday trips |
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

## Files

| File | Contents | Rows |
|---|---|--:|
| [agency.txt](agency.txt) | Operators | 2 |
| [stops.txt](stops.txt) | Stations, platforms and entrances with coordinates | 108 |
| [routes.txt](routes.txt) | Lines or named trains | 16 |
| [trips.txt](trips.txt) | Every train trip | 125 |
| [stop_times.txt](stop_times.txt) | Arrival and departure times at each station | 1,029 |
| [calendar.txt](calendar.txt) | Operating days | 2 |
| [shapes.txt](shapes.txt) | Track geometry for drawing on a map | 53,179 |
| [feed_info.txt](feed_info.txt) | Publisher, validity dates and data version | 1 |
| [attributions.txt](attributions.txt) | Data sources | 5 |
| [README.txt](README.txt) | Notes on this feed (in Indonesian) | - |
| [LICENSE.txt](LICENSE.txt) | Licence | - |

## Sources

- [Directorate General of Railways: decree KP-DJKA 117/2026, GAPEKA 2026 Northern Sumatra (trips, stops, times)](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20117%20TAHUN%202026%20GAPEKA%20SUMBAGUT.pdf)
- [Directorate General of Railways: decree KP-DJKA 118/2026, GAPEKA 2026 Western Sumatra (trips, stops, times)](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20118%20TAHUN%202026%20GAPEKA%20SUMBAGBAR.pdf)
- [Directorate General of Railways: decree KP-DJKA 119/2026, GAPEKA 2026 Southern Sumatra (trips, stops, times)](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20119%20TAHUN%202026%20GAPEKA%20SUMBAGSEL.pdf)
- [© OpenStreetMap contributors, ODbL 1.0 (tracks, stations, entrances)](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta (compiler of this feed; estimates where noted)](https://modahub.petakpeta.com)
