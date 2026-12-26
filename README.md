# Indonesia Train GTFS

Timetables, stations and track geometry for metro, light rail, commuter rail, intercity and high-speed trains in Indonesia, in GTFS format. Compiled by [ModaHub by PetakPeta](https://modahub.petakpeta.com).

[![Trains moving across Java and Greater Jakarta by their timetables](docs/demo.gif)](https://modahub-petakpeta.github.io/indonesia-train-gtfs/)

**[Open the live map](https://modahub-petakpeta.github.io/indonesia-train-gtfs/)** to watch the trains in these feeds move. Positions are calculated from the timetables, not GPS.

**Planning a trip?** Use [ModaHub](https://modahub.petakpeta.com), the full app with buses, trains, fares and directions across Indonesia.

> **These feeds are unofficial.** Check the operator's announcements before you travel.

## Feeds

| Feed | Routes | Stations | Weekday trips | Sunday trips | Fares |
|---|--:|--:|--:|--:|---|
| [Whoosh (Jakarta-Bandung high-speed rail)](feeds/whoosh/) | 1 | 4 | 62 | 56 | No |
| [MRT Jakarta](feeds/mrt-jakarta/) | 1 | 13 | 285 | 219 | Yes |
| [LRT Jakarta](feeds/lrt-jakarta/) | 1 | 9 | 167 | 167 | Yes |
| [LRT Jabodebek](feeds/lrt-jabodebek/) | 2 | 18 | 430 | 270 | Yes |
| [LRT South Sumatra (Palembang)](feeds/lrt-palembang/) | 1 | 13 | 94 | 94 | Yes |
| [KRL Commuter Line Greater Jakarta](feeds/krl-jabodetabek/) | 6 | 84 | 1,168 | 1,144 | No |
| [Java intercity and local trains](feeds/ka-jawa/) | 100 | 259 | 516 | 516 | No |
| [Soekarno-Hatta Airport Train](feeds/ka-bandara-soekarno-hatta/) | 1 | 8 | 64 | 64 | No |
| [Sumatra trains](feeds/ka-sumatera/) | 16 | 108 | 110 | 110 | No |
| [South Sulawesi trains (Makassar-Parepare)](feeds/ka-sulawesi-selatan/) | 2 | 14 | 6 | 6 | Yes |

Trips are counted one way. Open a feed to see its routes, files and sources. All zips are in [Releases](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest).

## Support this project

ModaHub by PetakPeta collects and checks this data and shares it for free. If it helps you, you can support the work:

- [Ko-fi](https://ko-fi.com/petakpeta)
- [Saweria](https://saweria.co/petakpeta)
- [Mayar](https://mayar.gg/petakpeta)

## How to use

- **In an app or analysis:** download a zip from [Releases](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest). OpenTripPlanner, QGIS and other GTFS tools can read it.
- **To browse the data:** open [`feeds/`](feeds/). It holds the same files as the zips, readable on GitHub.
- **For the latest version:** use `https://modahub.petakpeta.com/gtfs/<feed-name>.zip`. This repository is a copy made on 26 December 2026.

All ten feeds were checked with [GTFS Validator](https://github.com/MobilityData/gtfs-validator) 7.1.0 on 25 and 26 December 2026. It found no errors. Some feeds have minor warnings, such as long route names.

## Live map

The map in [`docs/`](docs/) is a static page with no server or API key. To run your own copy:

```bash
python3 scripts/build_demo.py          # feeds/ -> docs/data/trains.json
python3 -m http.server 8000 -d docs    # then open http://localhost:8000
```

Fork it, swap the feeds or change the style. Keep the data credit visible (see [Licence and credit](#licence-and-credit)). The basemap comes from [OpenFreeMap](https://openfreemap.org).

## What is in each feed

| File | Contents |
|---|---|
| `agency.txt` | Operators |
| `stops.txt` | Stations, platforms and entrances with coordinates |
| `routes.txt` | Lines or named trains |
| `trips.txt` | Every train trip |
| `stop_times.txt` | Arrival and departure times at each station |
| `calendar.txt` | Operating days |
| `shapes.txt` | Track geometry for drawing on a map |
| `fare_attributes.txt` | Ticket prices |
| `fare_rules.txt` | Which price applies to which trip |
| `transfers.txt` | Transfer times |
| `feed_info.txt` | Publisher, validity dates and data version |
| `attributions.txt` | Data sources |
| `README.txt` | Notes on this feed (in Indonesian) |
| `LICENSE.txt` | Licence |

Not every feed has fare files or `transfers.txt`. The [GTFS reference](https://gtfs.org/documentation/schedule/reference/) explains each column.

## Timetable sources

- **Whoosh (Jakarta-Bandung high-speed rail):** Official KCIC departure table, updated 12 March 2026 and still published on 25 December 2026.
- **MRT Jakarta:** Official MRT Jakarta timetable.
- **LRT Jakarta:** Official LRT Jakarta timetable.
- **LRT Jabodebek:** Official LRT Jabodebek (KAI) timetable and fares.
- **LRT South Sumatra (Palembang):** Official LRT Sumsel timetable and fares.
- **KRL Commuter Line Greater Jakarta:** Directorate General of Railways decree KP-DJKA 116 of 2026 (GAPEKA 2026 timetable) and the KAI Commuter timetable.
- **Java intercity and local trains:** Directorate General of Railways decree KP-DJKA 116 of 2026 (GAPEKA 2026 timetable).
- **Soekarno-Hatta Airport Train:** Directorate General of Railways decree KP-DJKA 116 of 2026 (GAPEKA 2026 timetable).
- **Sumatra trains:** Directorate General of Railways decree KP-DJKA 117, 118 and 119 of 2026 (GAPEKA 2026 timetable).
- **South Sulawesi trains (Makassar-Parepare):** Official BPKA Sulsel (Ministry of Transportation) timetable and fares.

Tracks, station positions and entrances come from OpenStreetMap. Each feed page links to its sources.

## Limitations

- Station positions can be off by a few metres.
- In the KRL, Java, Sumatra and airport train feeds, times with `timepoint=0` are calculated by ModaHub, not official.
- The Whoosh, KRL, Java, Sumatra and airport train feeds do not include fares.
- Fares are the regular ones. Short promotions are not included, such as the Rp1 fare on Transjakarta, MRT Jakarta and LRT Jakarta on 24, 25 and 31 December 2026 and 1 January 2027.
- Optional (fakultatif) trains in Java, Sumatra and on the airport line have no active days, because the decrees do not give their running dates.
- Some trains are not included yet. They are listed in `README.txt` of the [Java](feeds/ka-jawa/README.txt) and [Sumatra](feeds/ka-sumatera/README.txt) feeds.
- Names and notes inside the GTFS files are in Indonesian.

## Licence and credit

The data is licensed under the [Open Database License (ODbL) 1.0](LICENSE).

Suggested credit:

> MRT Jakarta data: ModaHub by PetakPeta (modahub.petakpeta.com) and © OpenStreetMap contributors, ODbL 1.0.

The code of the live map is under the [MIT licence](docs/LICENSE).

Operator names and logos belong to their owners.

## Found an error?

[Report it here](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/issues/new?template=data-error.yml) or email team.petakpeta@gmail.com.
