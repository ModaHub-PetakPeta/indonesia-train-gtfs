# Soekarno-Hatta Airport Train

Data version `modahub-20261222-918c259e-gh1`, valid 1 December 2026 to 31 December 2027. [Download the zip](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest/download/ka-bandara-soekarno-hatta.zip) or go back to [all feeds](../../README.md).

## Summary

- Operator: PT KAI Commuter
- 1 route and 8 stations open to passengers
- 64 one-way trips on weekdays and 64 on Sundays
- 6 optional (fakultatif) trips are stored with no active days and are not counted in the route table, so some routes show 0
- Fares included: no

## Routes

| Route | End stations | Weekday trips | Sunday trips |
|---|---|--:|--:|
| KA Bandara Soetta: Bogor/Manggarai – Bandara Soekarno-Hatta | Bandara Soekarno-Hatta – Manggarai; Bandara Soekarno-Hatta – Bogor | 64 | 64 |

## Files

| File | Contents | Rows |
|---|---|--:|
| [agency.txt](agency.txt) | Operators | 1 |
| [stops.txt](stops.txt) | Stations, platforms and entrances with coordinates | 8 |
| [routes.txt](routes.txt) | Lines or named trains | 1 |
| [trips.txt](trips.txt) | Every train trip | 70 |
| [stop_times.txt](stop_times.txt) | Arrival and departure times at each station | 432 |
| [calendar.txt](calendar.txt) | Operating days | 2 |
| [shapes.txt](shapes.txt) | Track geometry for drawing on a map | 3,020 |
| [feed_info.txt](feed_info.txt) | Publisher, validity dates and data version | 1 |
| [attributions.txt](attributions.txt) | Data sources | 3 |
| [README.txt](README.txt) | Notes on this feed (in Indonesian) | - |
| [LICENSE.txt](LICENSE.txt) | Licence | - |

## Sources

- [Directorate General of Railways: decree KP-DJKA 116/2026, GAPEKA 2026 Java (trips, stops, times)](https://djka.kemenhub.go.id/uploads/202611/KP%20DJKA%20116%20TAHUN%202026%20GAPEKA%20JAWA.pdf)
- [© OpenStreetMap contributors, ODbL 1.0 (tracks, stations, entrances)](https://www.openstreetmap.org/copyright)
- [ModaHub by PetakPeta (compiler of this feed; estimates where noted)](https://modahub.petakpeta.com)
