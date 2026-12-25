// SPDX-License-Identifier: MIT
import { Map as MapView, NavigationControl, AttributionControl } from "./vendor/maplibre-gl.mjs";

const DAY = 86400;
const WIB = 7 * 3600;
const AREAS = {
  jakarta: [[106.55, -6.62], [107.18, -6.08]],
  java: [[105.9, -8.4], [114.5, -5.9]],
  sumatra: [[97.6, -5.6], [106.0, 5.0]],
  sulawesi: [[119.3, -5.15], [119.85, -4.15]],
};
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};
const small = matchMedia("(max-width: 900px)");

let data, map;
let clock = realNow(); // seconds since 1970 in WIB
let speed = 60, playing = true, live = false;
let feedFilter = "", query = "";
let selected = null, following = false;
let running = [];

function realNow() { return Date.now() / 1000 + WIB; }
const dayOf = (t) => Math.floor(t / DAY);
const weekday = (day) => (((day + 3) % 7) + 7) % 7; // Monday = 0
const hhmm = (s) => {
  s = ((s % DAY) + DAY) % DAY;
  return String(Math.floor(s / 3600)).padStart(2, "0") + ":" + String(Math.floor((s % 3600) / 60)).padStart(2, "0");
};
const mercX = (lon) => (lon + 180) / 360;
const mercY = (lat) => 0.5 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / (2 * Math.PI);
const lonOf = (x) => x * 360 - 180;
const latOf = (y) => (Math.atan(Math.exp((0.5 - y) * 2 * Math.PI)) * 360) / Math.PI - 90;

function decode(text) {
  const out = [];
  let i = 0, lat = 0, lon = 0;
  const next = () => {
    let shift = 0, value = 0, byte;
    do { byte = text.charCodeAt(i++) - 63; value |= (byte & 31) << shift; shift += 5; } while (byte >= 32);
    return value & 1 ? ~(value >> 1) : value >> 1;
  };
  while (i < text.length) { lat += next(); lon += next(); out.push([lon / 1e5, lat / 1e5]); }
  return out;
}

function prepare(raw) {
  const shapes = raw.shapes.map(([text, route, draw]) => {
    const lonlat = decode(text);
    const x = new Float64Array(lonlat.length), y = new Float64Array(lonlat.length), d = new Float64Array(lonlat.length);
    lonlat.forEach(([lon, lat], i) => {
      x[i] = mercX(lon); y[i] = mercY(lat);
      if (i) d[i] = d[i - 1] + Math.hypot(x[i] - x[i - 1], y[i] - y[i - 1]);
    });
    return { lonlat, x, y, d, route, draw };
  });
  const patterns = raw.patterns.map(([s, calls]) => {
    const d = shapes[s].d;
    return {
      shape: shapes[s],
      stops: calls.map((c) => c[0]),
      passing: calls.map((c) => c[2] === 1),
      at: calls.map(([, p]) => { const i = Math.min(Math.floor(p), d.length - 2); return d[i] + (p - i) * (d[i + 1] - d[i]); }),
    };
  });
  const profiles = raw.profiles.map((p) => {
    const arr = [], dep = [];
    let t = 0;
    for (let i = 0; i < p.length; i += 2) { arr.push((t += p[i])); dep.push((t += p[i + 1])); }
    return { arr, dep, length: t };
  });
  const trips = raw.trips.map(([r, p, q, start, days, number, headsign], id) => {
    const route = raw.routes[r], pattern = patterns[p];
    const names = pattern.stops.map((s) => raw.stops[s][0]);
    return {
      id, route, pattern, times: profiles[q], start, days, number, headsign, names,
      ahead: raw.feeds[route.f].id === "ka-sulawesi-selatan" ? 3600 : 0,
      text: [route.n, number, headsign, ...names].join(" ").toLowerCase(),
    };
  });
  return { ...raw, shapes, trips };
}

function findRunning(t) {
  const day = dayOf(t), sec = t - day * DAY, out = [];
  for (const trip of data.trips) {
    if (feedFilter && data.feeds[trip.route.f].id !== feedFilter) continue;
    for (let back = 0; back < 2; back++) {
      const e = sec + back * DAY - trip.start;
      if (e < 0 || e > trip.times.length || !((trip.days >> weekday(day - back)) & 1)) continue;
      out.push({ trip, day: day - back, key: trip.id + "@" + (day - back), e });
    }
  }
  return out;
}

/** Distance along the line, and the index of the next call. */
function progress({ trip, e }) {
  const { arr, dep } = trip.times, at = trip.pattern.at;
  let lo = 0, hi = arr.length - 1;
  while (lo < hi) { const m = (lo + hi) >> 1; if (dep[m] >= e) hi = m; else lo = m + 1; }
  if (e >= arr[lo] || lo === 0) return { d: at[lo], next: lo, waiting: true };
  const span = arr[lo] - dep[lo - 1];
  return { d: at[lo - 1] + ((e - dep[lo - 1]) / span) * (at[lo] - at[lo - 1]), next: lo, waiting: false };
}

function pointAt(shape, d) {
  const all = shape.d;
  let lo = 0, hi = all.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (all[m] <= d) lo = m; else hi = m; }
  const span = all[hi] - all[lo], k = span ? Math.max(0, Math.min(1, (d - all[lo]) / span)) : 0;
  return { x: shape.x[lo] + k * (shape.x[hi] - shape.x[lo]), y: shape.y[lo] + k * (shape.y[hi] - shape.y[lo]), i: lo };
}

/* Trains */
const canvas = $("trains"), ctx = canvas.getContext("2d");
let drawn = [];
function draw() {
  if (!map || !data) return;
  const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const zoom = map.getZoom(), scale = 512 * 2 ** zoom, c = map.getCenter(), o = map.project(c);
  const ox = o.x - mercX(c.lng) * scale, oy = o.y - mercY(c.lat) * scale;
  const width = Math.max(4, Math.min(9, zoom - 4));
  // Longer than life when zoomed out so it stays visible, about 200 m when zoomed in.
  const body = Math.max(width * 2.6 / scale, 200 / 40075017);
  drawn = [];
  ctx.lineCap = ctx.lineJoin = "round";
  const items = selected ? [...running.filter((r) => r.key !== selected.key), ...running.filter((r) => r.key === selected.key)] : running;
  for (const run of items) {
    const { shape } = run.trip.pattern, pos = progress(run);
    const total = shape.d[shape.d.length - 1];
    const front = Math.min(total, pos.d + body / 2), rear = Math.max(0, front - body);
    const a = pointAt(shape, rear), b = pointAt(shape, front);
    const fx = b.x * scale + ox, fy = b.y * scale + oy;
    if (fx < -40 || fy < -40 || fx > w + 40 || fy > h + 40) continue;
    const mid = pointAt(shape, (front + rear) / 2);
    drawn.push({ run, x: mid.x * scale + ox, y: mid.y * scale + oy });
    const isSelected = selected && run.key === selected.key;
    ctx.beginPath();
    ctx.moveTo(a.x * scale + ox, a.y * scale + oy);
    for (let i = a.i + 1; i <= b.i; i++) ctx.lineTo(shape.x[i] * scale + ox, shape.y[i] * scale + oy);
    ctx.lineTo(fx, fy);
    if (isSelected) { ctx.lineWidth = width + 10; ctx.strokeStyle = "#172321"; ctx.stroke(); }
    ctx.lineWidth = width + 3; ctx.strokeStyle = "#fff"; ctx.stroke();
    ctx.lineWidth = width; ctx.strokeStyle = run.trip.route.c; ctx.stroke();
    ctx.beginPath(); ctx.arc(fx, fy, width * 0.28, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); // front of the train
  }
}

function hit(point, reach) {
  let best = null, near = reach;
  for (const item of drawn) {
    const d = Math.hypot(item.x - point.x, item.y - point.y);
    if (d < near) { near = d; best = item; }
  }
  return best;
}

/* Panel */
const rows = new Map();
function nextText(run) {
  const p = progress(run), { trip } = run;
  let i = p.next;
  while (trip.pattern.passing[i] && i < trip.names.length - 1) i++;
  const last = trip.names.length - 1;
  if (p.waiting && i === p.next) return i === last ? `Arrived at ${trip.names[last]}` : `At ${trip.names[i]}, leaves ${hhmm(trip.start + trip.times.dep[i] + trip.ahead)}`;
  return `Next: ${trip.names[i]}, ${hhmm(trip.start + trip.times.arr[i] + trip.ahead)}`;
}
function updateList() {
  $("count").textContent = running.length;
  $("count-label").textContent = running.length === 1 ? "train running" : "trains running";
  if (!$("detail").hidden) return updateDetail();
  const found = running.filter((r) => !query || r.trip.text.includes(query));
  const shown = found.slice(0, 80), keys = new Set(shown.map((r) => r.key));
  for (const [key, row] of rows) if (!keys.has(key)) { row.li.remove(); rows.delete(key); }
  shown.forEach((run, i) => {
    let row = rows.get(run.key);
    if (!row) {
      const li = el("li"), button = el("button"), swatch = el("i"), next = el("span", "next");
      swatch.style.setProperty("--c", run.trip.route.c);
      button.append(swatch, el("b", "", run.trip.route.n), el("span", "no", run.trip.number), next);
      button.onclick = () => select(run, true);
      li.append(button);
      rows.set(run.key, (row = { li, next }));
    }
    const text = nextText(run);
    if (row.next.textContent !== text) row.next.textContent = text;
    if ($("list").children[i] !== row.li) $("list").insertBefore(row.li, $("list").children[i] || null);
  });
  const more = found.length - shown.length;
  $("empty").hidden = found.length > 0 && !more;
  $("empty").textContent = more ? `${more} more. Search to narrow the list.`
    : query ? "No running train matches. Try another name, or move the time below."
    : "No trains are running at this time. Move the time below.";
}

function select(run, fly) {
  selected = { ...run };
  const { trip } = run, detail = $("detail");
  $("browse").hidden = true; detail.hidden = false; detail.scrollTop = 0;
  detail.style.setProperty("--c", trip.route.c);
  $("d-name").textContent = trip.route.n;
  const last = trip.names.length - 1;
  $("d-trip").textContent = `${trip.number ? `Train ${trip.number}, ` : ""}${trip.names[0]} to ${trip.names[last]}`;
  $("d-link").href = trip.route.u;
  $("d-zone").textContent = `Times are in ${trip.ahead ? "WITA (WIB + 1 hour)" : "WIB"}. Check the operator's announcements before you travel.`;
  $("d-stops").replaceChildren(...trip.names.flatMap((name, i) => {
    if (trip.pattern.passing[i]) return [];
    const li = el("li");
    li.dataset.i = i;
    li.append(el("time", "", hhmm(trip.start + (i === last ? trip.times.arr[i] : trip.times.dep[i]) + trip.ahead)), el("span", "", name));
    return [li];
  }));
  openPanel(true);
  setFollow(Boolean(fly));
  if (fly) {
    const p = pointAt(trip.pattern.shape, progress(run).d);
    map.jumpTo({ center: [lonOf(p.x), latOf(p.y)], zoom: Math.max(map.getZoom(), 11), padding: padding() });
  }
  highlight(trip.pattern.shape, trip.route.c);
  updateDetail();
  if (fly) $("back").focus({ preventScroll: true });
}
function updateDetail() {
  const run = running.find((r) => r.key === selected.key);
  $("follow").disabled = !run;
  if (!run) { $("d-status").textContent = "Not running at this time"; setFollow(false); }
  else $("d-status").textContent = nextText(run);
  const next = run ? progress(run).next : -1;
  let marked = false;
  for (const li of $("d-stops").children) {
    const i = +li.dataset.i;
    li.className = !run ? "" : i < next ? "past" : marked ? "" : ((marked = true), "next");
  }
}
function deselect() {
  const key = selected?.key;
  selected = null; setFollow(false);
  $("detail").hidden = true; $("browse").hidden = false;
  highlight(null);
  updateList();
  rows.get(key)?.li.firstChild.focus();
}
function setFollow(on) {
  following = on;
  $("follow").setAttribute("aria-pressed", on);
  $("follow").textContent = on ? "Following" : "Follow train";
}
function openPanel(open) {
  $("panel").classList.toggle("open", open);
  $("toggle").setAttribute("aria-expanded", open || !small.matches);
}

/* Map */
function padding() {
  if (!small.matches) return { left: 372, top: 0, right: 0, bottom: 0 };
  return { left: 0, right: 0, top: 56, bottom: $("panel").classList.contains("open") ? $("panel").offsetHeight : 48 };
}
function goTo(area, animate) {
  setFollow(false);
  map.setPadding({ left: 0, top: 0, right: 0, bottom: 0 });
  const p = padding();
  map.fitBounds(AREAS[area], { padding: { left: p.left + 20, right: p.right + 20, top: p.top + 20, bottom: p.bottom + 20 }, animate });
}
const collection = (features) => ({ type: "FeatureCollection", features });
const lineOf = (s, color) => ({ type: "Feature", properties: { color }, geometry: { type: "LineString", coordinates: s.lonlat } });
function highlight(shape, color) {
  map.getSource("picked")?.setData(collection(shape ? [lineOf(shape, color)] : []));
}
const urban = (s) => (data.feeds[data.routes[s.route].f].area === "jakarta" ? 1 : 0); // city lines on top
function addLayers() {
  if (map.getSource("tracks")) return;
  map.addSource("tracks", { type: "geojson", data: collection(data.shapes.filter((s) => s.draw).reverse().sort((a, b) => urban(a) - urban(b)).map((s) => lineOf(s, data.routes[s.route].c))), attribution: 'Timetables: <a href="https://modahub.petakpeta.com">ModaHub by PetakPeta</a>, ODbL 1.0' });
  map.addSource("picked", { type: "geojson", data: collection([]) });
  map.addSource("stations", { type: "geojson", data: collection(data.stops.map(([name, lon, lat, feed]) => ({ type: "Feature", properties: { name, city: data.feeds[feed].area === "jakarta" ? 1 : 0 }, geometry: { type: "Point", coordinates: [lon, lat] } }))) });
  const width = (k) => ["interpolate", ["linear"], ["zoom"], 5, 1 * k, 10, 1.8 * k, 15, 4 * k];
  map.addLayer({ id: "tracks", type: "line", source: "tracks", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": ["get", "color"], "line-opacity": 0.42, "line-width": width(1) } });
  map.addLayer({ id: "picked", type: "line", source: "picked", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": ["get", "color"], "line-width": width(2.2) } });
  map.addLayer({ id: "stations", type: "circle", source: "stations", minzoom: 9, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 9, 1.6, 14, 4.5], "circle-color": "#fff", "circle-stroke-color": "#52625d", "circle-stroke-width": 1.2 } });
  map.addLayer({ id: "station-names", type: "symbol", source: "stations", minzoom: 10.5, layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 12, "text-offset": [0, 0.9], "text-anchor": "top", "text-padding": 6 }, paint: { "text-color": "#172321", "text-halo-color": "#f7f7f3", "text-halo-width": 1.5 } });
}

/* Clock and day chart */
const chart = $("chart"), pen = chart.getContext("2d");
let bins = [], binsFor = "";
function countDay(day) {
  const key = day + feedFilter;
  if (key === binsFor) return;
  binsFor = key;
  bins = Array.from({ length: 144 }, (_, i) => findRunning(day * DAY + i * 600 + 300).length);
}
function drawChart() {
  const w = chart.clientWidth, h = chart.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
  if (!w) return;
  chart.width = w * ratio; chart.height = h * ratio;
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  const top = Math.max(1, ...bins), step = w / bins.length, now = ((clock % DAY) / DAY) * w;
  bins.forEach((n, i) => {
    const height = (n / top) * (h - 4);
    pen.fillStyle = i * step < now ? "#74d3bc" : "#526c65";
    pen.fillRect(i * step, h - height, step - 1, height);
  });
}
function showClock() {
  $("time").textContent = hhmm(clock);
  const date = new Date(dayOf(clock) * DAY * 1000).toISOString().slice(0, 10);
  if ($("date").value !== date && document.activeElement !== $("date")) $("date").value = date;
  if (document.activeElement !== $("scrub") || playing) $("scrub").value = clock % DAY;
  $("scrub").setAttribute("aria-valuetext", hhmm(clock) + " WIB");
  countDay(dayOf(clock));
  drawChart();
}
function showControls() {
  $("play").textContent = playing ? "Pause" : "Play";
  $("now").setAttribute("aria-pressed", live && playing);
  for (const b of document.querySelectorAll("[data-speed]")) b.setAttribute("aria-pressed", +b.dataset.speed === speed);
}
function setClock(t) { clock = t; live = false; refresh(); showControls(); }
function refresh() { running = findRunning(clock); showClock(); updateList(); draw(); }

let before = performance.now(), slow = 0;
function tick(now) {
  const gap = Math.min(1, (now - before) / 1000);
  before = now;
  if (playing) {
    clock = live ? realNow() : clock + gap * speed;
    running = findRunning(clock);
    if (following && selected && !map.isMoving()) {
      const run = running.find((r) => r.key === selected.key);
      if (run) { const p = pointAt(run.trip.pattern.shape, progress(run).d); map.jumpTo({ center: [lonOf(p.x), latOf(p.y)] }); }
    }
    draw();
    if (now - slow > 250) { slow = now; showClock(); updateList(); }
  }
  requestAnimationFrame(tick);
}

function fail(text) {
  const button = el("button", "", "Reload");
  button.onclick = () => location.reload();
  $("notice").replaceChildren(text, button);
  $("notice").hidden = false;
}

async function start() {
  try {
    const response = await fetch("data/trains.json");
    if (!response.ok) throw new Error(response.status);
    data = prepare(await response.json());
  } catch { return fail("The timetables did not load."); }
  try {
    map = new MapView({
      container: "map", style: "data/basemap.json", bounds: AREAS[small.matches ? "jakarta" : "java"],
      minZoom: 4, maxZoom: 17, maxPitch: 0, dragRotate: false, pitchWithRotate: false, renderWorldCopies: false, attributionControl: false,
    });
  } catch { return fail("The map needs WebGL, which this browser has turned off."); }
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  map.addControl(new AttributionControl({ compact: small.matches }), "bottom-right");
  if (!small.matches) map.addControl(new NavigationControl({ showCompass: false }), "top-right");
  map.on("style.load", addLayers);
  if (map.isStyleLoaded()) addLayers();
  map.on("render", draw);
  map.on("resize", draw);
  map.on("dragstart", () => setFollow(false));
  map.on("click", (e) => { const found = hit(e.point, small.matches ? 24 : 14); if (found) select(found.run, false); });
  map.on("mousemove", (e) => {
    const found = hit(e.point, 14), tip = $("tip");
    map.getCanvas().style.cursor = found ? "pointer" : "";
    tip.hidden = !found;
    if (found) { tip.textContent = [found.run.trip.route.n, found.run.trip.number].filter(Boolean).join(" "); tip.style.left = found.x + "px"; tip.style.top = found.y + "px"; }
  });
  map.on("mouseout", () => { $("tip").hidden = true; });
  goTo(small.matches ? "jakarta" : "java", false);
  if (small.matches) document.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");

  for (const feed of data.feeds) $("feed").append(new Option(feed.name, feed.id));
  $("feed").onchange = (e) => { feedFilter = e.target.value; refresh(); if (feedFilter) goTo(data.feeds.find((f) => f.id === feedFilter).area, true); };
  $("search").oninput = (e) => { query = e.target.value.trim().toLowerCase(); updateList(); };
  $("back").onclick = deselect;
  $("follow").onclick = () => { map.setPadding(padding()); setFollow(!following); };
  $("toggle").onclick = () => { if (small.matches) openPanel(!$("panel").classList.contains("open")); };
  $("play").onclick = () => { playing = !playing; showControls(); };
  $("now").onclick = () => { clock = realNow(); live = playing = true; speed = 1; refresh(); showControls(); };
  $("scrub").oninput = (e) => setClock(dayOf(clock) * DAY + +e.target.value);
  $("date").onchange = (e) => { if (e.target.value) setClock(Date.parse(e.target.value + "T00:00:00Z") / 1000 + (clock % DAY)); };
  for (const b of document.querySelectorAll("[data-speed]")) b.onclick = () => { speed = +b.dataset.speed; live = false; playing = true; showControls(); };
  for (const b of document.querySelectorAll("[data-area]")) b.onclick = () => goTo(b.dataset.area, true);
  addEventListener("resize", () => { drawChart(); openPanel($("panel").classList.contains("open")); });
  openPanel(false);
  $("notice").hidden = true;
  refresh(); showControls();
  requestAnimationFrame((t) => { before = t; tick(t); });
}
start();
