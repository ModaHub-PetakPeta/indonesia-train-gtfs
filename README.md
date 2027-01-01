# Indonesia Train GTFS

[![GTFS downloads and clones](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmodahub.petakpeta.com%2Fangka-pemakaian.json&query=%24.unduhan&label=GTFS+downloads+and+clones&color=blue)](https://modahub.petakpeta.com/#pemakaian-judul)
[![ModaHub downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmodahub.petakpeta.com%2Fangka-pemakaian.json&query=%24.unduhSitus&label=ModaHub+downloads&color=blue)](https://modahub.petakpeta.com/#data)
[![GitHub release downloads recorded](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmodahub.petakpeta.com%2Fangka-pemakaian.json&query=%24.unduhGithub&label=GitHub+release+downloads+recorded&color=blue)](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases)
[![GitHub clones recorded](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmodahub.petakpeta.com%2Fangka-pemakaian.json&query=%24.salinGithub&label=GitHub+clones+recorded&color=blue)](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs)

The total matches ModaHub and includes website GTFS downloads, recorded GitHub release downloads and recorded clones.

Timetables, stations and track geometry for metro, light rail, commuter and airport trains in Greater Jakarta (Jabodetabek), Indonesia, in GTFS format. Compiled by [ModaHub by PetakPeta](https://modahub.petakpeta.com).


**[Open the live map](https://modahub-petakpeta.github.io/indonesia-train-gtfs/)** to watch the trains in these feeds move. Positions are calculated from the timetables, not GPS.

**Planning a trip?** Use [ModaHub](https://modahub.petakpeta.com), the full app with buses, trains, fares and directions across Indonesia.

> **These feeds are unofficial.** Check the operator's announcements before you travel.

**Outside Greater Jakarta?** [Download other Indonesian rail feeds from ModaHub](https://modahub.petakpeta.com/#data), including Whoosh, Java, Sumatra, South Sulawesi and Palembang LRT.

**Di luar Jabodetabek?** [Unduh GTFS wilayah lain di situs ModaHub](https://modahub.petakpeta.com/#data).

## Feeds

| Feed | Routes | Stations | Weekday trips | Sunday trips | Fares |
|---|--:|--:|--:|--:|---|
| [MRT Jakarta](feeds/mrt-jakarta/) | 1 | 13 | 285 | 219 | Yes |
| [LRT Jakarta](feeds/lrt-jakarta/) | 1 | 9 | 167 | 167 | Yes |
| [LRT Jabodebek](feeds/lrt-jabodebek/) | 2 | 18 | 430 | 270 | Yes |
| [KRL Commuter Line Greater Jakarta](feeds/krl-jabodetabek/) | 6 | 84 | 1,168 | 1,144 | No |
| [Soekarno-Hatta Airport Train](feeds/ka-bandara-soekarno-hatta/) | 1 | 8 | 64 | 64 | No |

Trips are counted one way. Open a feed to see its routes, files and sources. All zips are in [Releases](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/releases/latest).

## Projects using this data

- [Jangkau](https://jangkau-indol.vercel.app) ([code](https://github.com/Nbilfr/jangkau)): how far you can go in Greater Jakarta without a car
- [LopoRail Live](https://live.loporail.com/): a map of moving trains in many countries
- [id-transit](https://id-mcp.kentandrian.com) ([code](https://github.com/KenTandrian/mcp-servers/tree/main/packages/id-transit)): train timetables for AI assistants
<!-- made-with:start -->
- [Napzo-V0.12](https://github.com/RafaelDmitry/Napzo-V0.12) by RafaelDmitry
- [Matej – KRL Jabodetabek](https://9s5s79bmjc-star.github.io/matej/nove-radary/id/) by 9s5s79bmjc-star
<!-- made-with:end -->

### Get your project listed

Using this data? We will show your project here and on the [ModaHub website](https://modahub.petakpeta.com/dibuat-dengan-modahub). There are two ways:

1. **Credit the data properly.** Put this in your repository's README, or on a page your users can see. An automatic check looks for new projects every Monday and adds those with a proper credit.

   ```
   Data: ModaHub by PetakPeta (https://modahub.petakpeta.com), © OpenStreetMap contributors, ODbL 1.0
   ```

2. **Submit it.** Send the name and link of your project through the [form on ModaHub](https://modahub.petakpeta.com/tentang#masukan) or email team.petakpeta@gmail.com. The credit above still has to be visible.

The project must be open to the public. To change or remove your entry, use the same form or email.

## Support this project

ModaHub by PetakPeta collects and checks this data and shares it for free. If it helps you, you can support the work:

- [Ko-fi](https://ko-fi.com/petakpeta)
- [Saweria](https://saweria.co/petakpeta)
- [Mayar](https://mayar.gg/petakpeta)

## How to use

- **For the newest data:** this repository is an archive from 1 January 2027 (timetable data from 29 December 2026) and may be updated as needed. To get changes as soon as they are out, go to [ModaHub](https://modahub.petakpeta.com/#data).

**GitHub feed IDs.** Stop, trip and shape IDs start with `MH_GH_`. Reload each complete feed together or add the prefix to corresponding stored IDs. Route IDs and timetables are unchanged. A few station labels carry a trailing period. The GitHub archive has its own provenance markers, so coordinates and shape sampling can differ slightly from the website export.

The five feeds in this release were checked with [GTFS Validator](https://github.com/MobilityData/gtfs-validator) 7.1.0 on 29 December 2026. It found no errors. Warnings include long route names and some stop distances from shapes.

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

- **MRT Jakarta:** Official MRT Jakarta timetable.
- **LRT Jakarta:** Official LRT Jakarta timetable.
- **LRT Jabodebek:** Official LRT Jabodebek (KAI) timetable and fares.
- **KRL Commuter Line Greater Jakarta:** Directorate General of Railways decree KP-DJKA 116 of 2026 (GAPEKA 2026 timetable) and the KAI Commuter timetable.
- **Soekarno-Hatta Airport Train:** Directorate General of Railways decree KP-DJKA 116 of 2026 (GAPEKA 2026 timetable).

Tracks, station positions and entrances come from OpenStreetMap. Each feed page links to its sources.

## Limitations

- Station positions can be off by a few metres.
- In the KRL and airport train feeds, times with `timepoint=0` are calculated by ModaHub, not official.
- The KRL and airport train feeds do not include fares.
- Fares are the regular ones. Short promotions are not included, such as the Rp1 fare on Transjakarta, MRT Jakarta and LRT Jakarta on 24, 25 and 31 December 2026 and 1 January 2027.
- Optional (fakultatif) trains on the airport line have no active days, because the decrees do not give their running dates.
- Names and notes inside the GTFS files are in Indonesian.

## Licence and credit

The data is licensed under the [Open Database License (ODbL) 1.0](LICENSE).

Suggested credit:

> MRT Jakarta data: ModaHub by PetakPeta (modahub.petakpeta.com) and © OpenStreetMap contributors, ODbL 1.0.

Our bot checks public credits every Monday. [Get your project listed](#get-your-project-listed) or email team.petakpeta@gmail.com with your project and credit links.

The code of the live map is under the [MIT licence](docs/LICENSE).

Operator names and logos belong to their owners.

## Found an error?

[Report it here](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs/issues/new?template=data-error.yml) or email team.petakpeta@gmail.com.
