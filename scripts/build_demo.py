#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Turn the GTFS feeds in feeds/ into the compact JSON used by the live map in docs/.

Usage: python3 scripts/build_demo.py [--sitemap routes.xml]

Needs only the Python standard library. The output is a database derived from the
feeds, so it stays under ODbL 1.0.
"""
import argparse
import csv
import json
import math
import re
import urllib.request
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITEMAP = "https://modahub.petakpeta.com/sitemap-routes.xml"
INTERCITY, REGIONAL = "#D9480F", "#216D60"

# id, label, area, simplification tolerance in metres, minutes ahead of WIB
FEEDS = [
    ("mrt-jakarta", "MRT Jakarta", "jakarta", 2, 0),
    ("lrt-jakarta", "LRT Jakarta", "jakarta", 2, 0),
    ("lrt-jabodebek", "LRT Jabodebek", "jakarta", 2, 0),
    ("krl-jabodetabek", "KRL Commuter Line", "jakarta", 4, 0),
    ("ka-bandara-soekarno-hatta", "Soekarno-Hatta Airport Train", "jakarta", 4, 0),
    ("whoosh", "Whoosh high-speed rail", "java", 8, 0),
    ("ka-jawa", "Java intercity and local", "java", 15, 0),
    ("ka-sumatera", "Sumatra trains", "sumatra", 15, 0),
    ("lrt-palembang", "LRT Palembang", "sumatra", 2, 0),
    ("ka-sulawesi-selatan", "South Sulawesi trains", "sulawesi", 8, 60),
]
DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]


def rows(feed, name):
    with open(ROOT / "feeds" / feed / f"{name}.txt", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def seconds(text):
    h, m, s = map(int, text.split(":"))
    return h * 3600 + m * 60 + s


def metres(points):
    """Project to local metres. Good enough for lines a few hundred km long."""
    k = math.cos(math.radians(sum(p[0] for p in points) / len(points)))
    return [(p[1] * 111320 * k, p[0] * 110574) for p in points]


def simplify(xy, tolerance, keep):
    """Douglas-Peucker, iterative. Indexes in keep always survive."""
    kept = sorted({0, len(xy) - 1, *keep})
    out = set(kept)
    stack = list(zip(kept, kept[1:]))
    while stack:
        a, b = stack.pop()
        (ax, ay), (bx, by) = xy[a], xy[b]
        dx, dy = bx - ax, by - ay
        length = dx * dx + dy * dy
        worst, at = tolerance * tolerance, None
        for i in range(a + 1, b):
            px, py = xy[i][0] - ax, xy[i][1] - ay
            t = max(0, min(1, (px * dx + py * dy) / length)) if length else 0
            d = (px - t * dx) ** 2 + (py - t * dy) ** 2
            if d > worst:
                worst, at = d, i
        if at is not None:
            out.add(at)
            stack += [(a, at), (at, b)]
    return sorted(out)


def along(xy):
    total, out = 0.0, [0.0]
    for (ax, ay), (bx, by) in zip(xy, xy[1:]):
        total += math.hypot(bx - ax, by - ay)
        out.append(total)
    return out


def locate(distances, target):
    lo, hi = 0, len(distances) - 1
    while hi - lo > 1:
        mid = (lo + hi) // 2
        lo, hi = (mid, hi) if distances[mid] <= target else (lo, mid)
    span = distances[hi] - distances[lo]
    return lo + (max(0, min(1, (target - distances[lo]) / span)) if span else 0)


def project(xy, dist, stops):
    """Place stops on the line in travel order, as close to each station as possible."""
    candidates = []
    for sx, sy in stops:
        near = []
        for i, ((ax, ay), (bx, by)) in enumerate(zip(xy, xy[1:])):
            dx, dy = bx - ax, by - ay
            length = dx * dx + dy * dy
            t = max(0, min(1, ((sx - ax) * dx + (sy - ay) * dy) / length)) if length else 0
            near.append((math.hypot(sx - ax - t * dx, sy - ay - t * dy), dist[i] + t * (dist[i + 1] - dist[i])))
        best = min(near)[0]
        candidates.append([n for n in near if n[0] <= best + 60])
    # Cheapest increasing sequence.
    layer = [(c[0], c[1], None) for c in candidates[0]]
    layers = [layer]
    for options in candidates[1:]:
        nxt = []
        for off, d in options:
            prev = [(p[0], i) for i, p in enumerate(layer) if p[1] <= d]
            if prev:
                cost, i = min(prev)
                nxt.append((cost + off, d, i))
        if not nxt:
            raise ValueError("stops are not in line order")
        layer = nxt
        layers.append(layer)
    i = min(range(len(layer)), key=lambda n: layer[n][0])
    out = []
    for layer in reversed(layers):
        out.append(layer[i][1])
        i = layer[i][2]
    return out[::-1]


def encode(points):
    """Google polyline encoding, 5 decimals."""
    out, last = [], (0, 0)
    for lat, lon in points:
        now = (round(lat * 1e5), round(lon * 1e5))
        for value in (now[0] - last[0], now[1] - last[1]):
            value = ~(value << 1) if value < 0 else value << 1
            while value >= 0x20:
                out.append(chr((0x20 | (value & 0x1F)) + 63))
                value >>= 5
            out.append(chr(value + 63))
        last = now
    return "".join(out)


def colour(feed, route):
    if feed in ("ka-jawa", "ka-sumatera", "ka-sulawesi-selatan"):
        local = "Commuter Line" in route["route_long_name"]
        return REGIONAL if local else INTERCITY
    return "#" + route["route_color"]


def modahub_pages(source):
    if source.startswith("http"):
        request = urllib.request.Request(source, headers={"User-Agent": "indonesia-train-gtfs build"})
        text = urllib.request.urlopen(request, timeout=60).read().decode()
    else:
        text = Path(source).read_text()
    return {u.split("/")[5]: u for u in re.findall(r"<loc>([^<]+)</loc>", text) if u.count("/") >= 6}


def build(pages):
    out = {"feeds": [], "routes": [], "shapes": [], "stops": [], "patterns": [], "profiles": [], "trips": []}
    covered, report = set(), []
    for number, (feed, label, area, tolerance, ahead) in enumerate(FEEDS):
        info = rows(feed, "feed_info")[0]
        out["feeds"].append({"id": feed, "name": label, "area": area, "version": info["feed_version"]})
        services = {
            c["service_id"]: sum(1 << i for i, d in enumerate(DAYS) if c[d] == "1") for c in rows(feed, "calendar")
        }
        routes = {}
        for r in rows(feed, "routes"):
            short, long = r["route_short_name"], r["route_long_name"]
            routes[r["route_id"]] = len(out["routes"])
            out["routes"].append({
                "f": number,
                "n": long if feed in ("krl-jabodetabek", "ka-jawa") else
                     label if feed in ("mrt-jakarta", "lrt-jakarta", "lrt-palembang", "ka-bandara-soekarno-hatta") else
                     f"{label} {short}" if feed == "lrt-jabodebek" else short,
                "c": colour(feed, r),
                "u": pages.get(r["route_id"], "https://modahub.petakpeta.com"),
            })
        stations = {s["stop_id"]: s for s in rows(feed, "stops")}
        times = defaultdict(list)
        for r in rows(feed, "stop_times"):
            times[r["trip_id"]].append(r)
        lines = defaultdict(list)
        for p in rows(feed, "shapes"):
            lines[p["shape_id"]].append(p)

        groups = defaultdict(list)
        for t in rows(feed, "trips"):
            if not services[t["service_id"]]:
                continue  # optional trains without running dates
            calls = sorted(times[t["trip_id"]], key=lambda r: int(r["stop_sequence"]))
            groups[t["shape_id"]].append((t, calls))

        used, profiles = {}, {}
        for shape_id, trips in groups.items():
            points = sorted(lines[shape_id], key=lambda p: int(p["shape_pt_sequence"]))
            line = [(float(p["shape_pt_lat"]), float(p["shape_pt_lon"])) for p in points]
            xy = metres(line)
            dist = along(xy)
            given = [p.get("shape_dist_traveled") for p in points]
            keep = simplify(xy, tolerance, [])
            small = [xy[i] for i in keep]
            small_dist = [dist[i] for i in keep]
            k = math.cos(math.radians(sum(p[0] for p in line) / len(line)))

            patterns = {}
            for trip, calls in trips:
                key = tuple((c["stop_id"], c.get("pickup_type") == "1" and c.get("drop_off_type") == "1") for c in calls)
                if key not in patterns:
                    if all(given) and all(c.get("shape_dist_traveled") for c in calls):
                        g = [float(v) for v in given]
                        spots = []
                        for c in calls:
                            at = locate(g, float(c["shape_dist_traveled"]))
                            i = min(int(at), len(dist) - 2)
                            spots.append(dist[i] + (at - i) * (dist[i + 1] - dist[i]))
                    else:
                        target = [(float(stations[s]["stop_lon"]) * 111320 * k, float(stations[s]["stop_lat"]) * 110574)
                                  for s, _ in key]
                        spots = project(xy, dist, target)
                    for (s, _), d in zip(key, spots):
                        at = locate(dist, d)
                        i = min(int(at), len(xy) - 2)
                        x = xy[i][0] + (at - i) * (xy[i + 1][0] - xy[i][0])
                        y = xy[i][1] + (at - i) * (xy[i + 1][1] - xy[i][1])
                        off = math.hypot(float(stations[s]["stop_lon"]) * 111320 * k - x,
                                         float(stations[s]["stop_lat"]) * 110574 - y)
                        if off > 250:
                            report.append(f"{feed} {shape_id} {stations[s]['stop_name']}: {off:.0f} m from line")
                    if any(b < a for a, b in zip(spots, spots[1:])):
                        report.append(f"{feed} {trip['trip_id']}: stops go backwards")
                    calls_out = []
                    for (s, passing), d in zip(key, spots):
                        if s not in used:
                            used[s] = len(out["stops"])
                            st = stations[s]
                            name = re.sub(r"^Stasiun ", "", st["stop_name"])
                            out["stops"].append([name, round(float(st["stop_lon"]), 5), round(float(st["stop_lat"]), 5), number])
                        calls_out.append([used[s], round(locate(small_dist, d), 3)] + ([1] if passing else []))
                    patterns[key] = len(out["patterns"])
                    out["patterns"].append([len(out["shapes"]), calls_out])
                start = seconds(calls[0]["arrival_time"])
                clock, last = [], start
                for c in calls:
                    a, d = seconds(c["arrival_time"]), seconds(c["departure_time"])
                    if a < last or d < a:
                        report.append(f"{feed} {trip['trip_id']}: time goes backwards at {c['stop_id']}")
                    clock += [a - last, d - a]
                    last = d
                profile = tuple(clock)
                if profile not in profiles:
                    profiles[profile] = len(out["profiles"])
                    out["profiles"].append(profile)
                out["trips"].append([
                    routes[trip["route_id"]], patterns[key], profiles[profile], start - ahead * 60,
                    services[trip["service_id"]], trip.get("trip_short_name") or "", trip["trip_headsign"],
                ])
            # Draw only lines that add track not drawn yet: trains share most of it.
            cells = set()
            for (ax, ay), (bx, by) in zip(xy, xy[1:]):
                for step in range(int(math.hypot(bx - ax, by - ay) / 150) + 1):
                    t = step * 150 / max(math.hypot(bx - ax, by - ay), 1)
                    lon, lat = (ax + t * (bx - ax)) / 111320 / k, (ay + t * (by - ay)) / 110574
                    cells.add((round(lon * 300), round(lat * 300)))
            colour_key = out["routes"][routes[trips[0][0]["route_id"]]]["c"]
            fresh = {(colour_key, *c) for c in cells} - covered
            draw = len(fresh) > 4
            if draw:
                covered |= {(colour_key, x + i, y + j) for x, y in cells for i in (-1, 0, 1) for j in (-1, 0, 1)}
            out["shapes"].append([encode([line[i] for i in keep]), routes[trips[0][0]["route_id"]], int(draw)])
    return out, report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sitemap", default=SITEMAP, help="ModaHub route sitemap, URL or file")
    result, notes = build(modahub_pages(parser.parse_args().sitemap))
    target = ROOT / "docs" / "data" / "trains.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for note in notes:
        print("check:", note)
    print({k: len(v) for k, v in result.items()}, f"{target.stat().st_size / 1e6:.2f} MB")
