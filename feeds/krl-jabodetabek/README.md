# KRL Commuter Line Greater Jakarta

Data version `modahub-20261222-2eab93de-gh1`, valid 1 December 2026 to 31 December 2027. [Download the zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/krl-jabodetabek.zip) or go back to [all feeds](../../README.md).

## Summary

- Operator: KRL Commuterline
- 6 routes and 84 stations open to passengers, with 29 entrances
- 1,168 one-way trips on weekdays and 1,144 on Sundays
- Fares included: no

## Routes

| Route | End stations | Weekday trips | Sunday trips |
|---|---|--:|--:|
| BOG: Commuter Line Bogor | Bogor – Jakarta Kota; Bogor – Manggarai; Bogor – Depok; 3 more | 350 | 337 |
| CIK: Commuter Line Cikarang | Bekasi – Kampung Bandan; Angke – Bekasi; Cikarang – Kampung Bandan; 11 more | 391 | 391 |
| NAM: Commuter Line Nambo | Jakarta Kota – Nambo; Depok – Nambo | 36 | 36 |
| RAN: Commuter Line Rangkasbitung | Rangkasbitung – Tanah Abang; Parung Panjang – Tanah Abang; Tanah Abang – Tigaraksa; 6 more | 205 | 194 |
| TAN: Commuter Line Tangerang | Duri – Tangerang | 122 | 122 |
| TP: Commuter Line Tanjung Priok | Jakarta Kota – Tanjung Priok | 64 | 64 |

## Files

| File | Contents | Rows |
|---|---|--:|
| [agency.txt](agency.txt) | Operators | 1 |
| [stops.txt](stops.txt) | Stations, platforms and entrances with coordinates | 199 |
| [routes.txt](routes.txt) | Lines or named trains | 6 |
| [trips.txt](trips.txt) | Every train trip | 1,168 |
| [stop_times.txt](stop_times.txt) | Arrival and departure times at each station | 18,714 |
| [calendar.txt](calendar.txt) | Operating days | 2 |
| [shapes.txt](shapes.txt) | Track geometry for drawing on a map | 17,961 |
| [transfers.txt](transfers.txt) | Transfer times | 5 |
| [feed_info.txt](feed_info.txt) | Publisher, validity dates and data version | 1 |
| [attributions.txt](attributions.txt) | Data sources | 4 |
| [README.txt](README.txt) | Notes on this feed (in Indonesian) | - |
| [LICENSE.txt](LICENSE.txt) | Licence | - |

## Sources

- [Directorate General of Railways: decree KP-DJKA 116/2026, GAPEKA 2026 Java (trips, stops, times)](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20116%20TAHUN%202026%20GAPEKA%20JAWA.pdf)
- [KAI Commuter: Jabodetabek timetable (Jatake stops of trains 1607 and 1615)](https://kci.id/layanan/info-pelanggan/jadwal)
- [© OpenStreetMap contributors, ODbL 1.0 (tracks, stations, entrances)](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta (compiler of this feed; estimates where noted)](https://modahub.petakpeta.com)
