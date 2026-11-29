# ForceFinder

A Google Earth–style 3D globe showing approximate locations of US military installations
and naval assets (aircraft carriers, amphibious assault ships), all from open sources.

Built with [CesiumJS](https://cesium.com/platform/cesiumjs/). It has no build step and needs no API keys.

## Features

- **~225 installations** worldwide (Army, Navy, Air Force, Marine Corps, Space Force, joint),
  with a symbol for each type (air base, naval base, HQ, space/missile defense, rotational site).
- **Carriers and big-deck amphibs** with a dated position, a confidence rating, and an
  uncertainty ring (±15 km in port, up to ±500 km when only the ocean area is known).
- **Live military aircraft** (optional) from public ADS-B feeds (adsb.lol, then airplanes.live as backup),
  filtered to the US military ICAO address block. This only shows aircraft that are broadcasting a transponder.
- **Recent conflict events** (Iran war / Strait of Hormuz, Russia–Ukraine, Israel–Gaza/Lebanon, Sudan,
  South China Sea, China–Taiwan), each with an icon for its type (strike, missile, drone, naval incident,
  ground fighting, exercise, diplomacy) and links to the news reports it comes from. Events from the last
  few days pulse, dashed arcs show approximate attack direction for long-range strikes, and you can filter
  by conflict and time window.
- **Conflict overviews:** click the ⓘ next to a conflict (currently Russia–Ukraine) for a sourced briefing
  on the battlefield, each side's strike campaign and diplomacy, with links for further reading.
- **Photos** in the details panel when you click an asset. Bases and ships use the lead image of
  the matching Wikipedia article. Live aircraft use a photo of that exact airframe (looked up by its
  transponder ID) from Planespotters.net. Each photo is credited and links to its source.
- **Cybersecurity:** notable cyberattacks, intrusions and major outages affecting the US and the
  conflicts on the map, each with its kind (sabotage, intrusion, ransomware, disruption, outage that
  turned out not to be an attack, official warning), who it is attributed to and how firmly
  (government attribution, suspected, claimed, unknown, or ruled out), and source links. A short
  situation note at the top of the section puts the week's headlines in context.
- **Strike data:** a permanent archive of every strike and attack shown on the map, kept after
  events age out. Each row records who fired, the target, weapon, outcome, reported killed and
  injured, and the nearest major city with its distance. Open "Strike data" in the sidebar to build
  charts (for example, cities with the most strikes, or reported deaths by who fired), filter the
  table, and download the dataset as a `.csv`. Everything the panel needs is stored in `data/strikes.csv`; the
  loaded dataset is also kept in the browser's `sessionStorage` under `ff-strike-dataset`.
- Satellite, dark and light basemaps, marker clustering, search, branch filters, and click-for-details.

## Run it

Open `index.html` in a browser, or serve the folder (recommended):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

To host it for free, enable GitHub Pages on this repo (Settings → Pages → deploy from `main`, root).

## Updating the data

| File | Contents |
|------|----------|
| `data/bases.js` | Installations (`n` name, optional `w` Wikipedia title for the photo, `b` branch, `c` category, `cc` location, `lat`/`lon`, `d` notes) |
| `data/events.js` | Conflict events (`date`, `title`, `type`, `conflict`, `lat`/`lon`, `d` summary, `src` links, optional `from` launch area) and `FF_EVENTS_AS_OF` |
| `data/conflicts.js` | Conflict overviews keyed by conflict name (`summary`, `facts` with sources, `reading` links, camera `view`, `asOf`) |
| `data/naval.js` | Ship positions (`w` = Wikipedia article title for the photo), `FF_NAVAL_AS_OF` date, and source links |
| `data/cyber.js` | Cyber incidents (`date`, `title`, `kind`, `sector`, `actor`, `attr`, `cc` location label, `lat`/`lon`, `d`, `src`), the `FF_CYBER_STATUS` situation note and `FF_CYBER_AS_OF`. Entries are kept for 60 days |
| `data/strikes.csv` | Strike archive and the single source for the Strike data panel: `id`, `date`, `conflict`, `weapon`, `fired_by`, `target`, `outcome`, `killed`, `injured`, `lat`/`lon`, nearest city columns, `title`, `summary`, `source_url`. Rows are never deleted |
| `data/cities.js` | Major cities (`n`, `cc`, `lat`/`lon`, `pop`), used only by `tools/strikes_csv.js` to fill in the nearest-city columns |

Ship positions change weekly. To refresh them, use the
[USNI News Fleet & Marine Tracker](https://news.usni.org/category/fleet-tracker) (published on Mondays)
or TWZ's "Where Are The Aircraft Carriers?" series. Update each ship's `lat`/`lon`, `status`, `area`,
`conf`, and `FF_NAVAL_AS_OF`.

To add strikes to the archive, append rows to `data/strikes.csv` (leave the four city columns empty),
then run `node tools/strikes_csv.js` to fill them in and check the file.

To add conflict events, append entries to `data/events.js` with at least one source link, then bump
`FF_EVENTS_AS_OF`. The time filter and pulsing rings are measured from that date.

## Daily briefing podcast

Each data update can include a short two-host audio episode (Avery and Cole) that walks through the day's
changes. It plays in the "Daily briefing" section of the sidebar and is published as a podcast feed at
`podcast/feed.xml`, which you can add to any podcast app using your GitHub Pages URL.

- `podcast/scripts/YYYY-MM-DD.json`: the episode script (two speakers, plus sources).
- `podcast/make_episode.py`: renders the script to `podcast/episodes/YYYY-MM-DD.mp3` with
  [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) (open-weight local text-to-speech), then updates
  `podcast/episodes.json` and `podcast/feed.xml`. Only the newest 14 episodes keep audio in the repo.

```sh
pip install kokoro-onnx soundfile   # ffmpeg is also required
python3 podcast/make_episode.py podcast/scripts/2026-11-01.json
```

If your Pages URL isn't `https://rwaynewhite15.github.io/ForceFinder/`, change `SITE_URL` in
`podcast/make_episode.py` so the feed links resolve.

## Video briefings

Occasional special video briefings (for example, the Western Hemisphere briefing) appear under
"Video briefings" in the sidebar and open in a player with a summary and source links.

- `briefings/index.json`: the list the app reads (newest first).
- `briefings/YYYY-MM-DD-<slug>.json`: the briefing script: scenes (map extent, highlighted countries,
  markers, key facts), the two-host narration and sources.
- `briefings/tools/build.py`: renders the JSON into `<same name>.mp4` and a `.jpg` poster, using the
  podcast's Kokoro voices, map frames drawn with d3-geo and Playwright, and ffmpeg.

```sh
(cd briefings/tools && npm install)
python3 briefings/tools/build.py briefings/2026-11-08-western-hemisphere.json
```

Then add an entry for the new video to `briefings/index.json`.

## Disclaimer

All data comes from publicly available reporting and is approximate. Ships at sea are placed at
a representative point in the reported body of water, and those reports are often several days old.
Do not use this for operational purposes.
