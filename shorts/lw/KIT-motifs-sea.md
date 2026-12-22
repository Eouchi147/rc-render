# KIT-motifs-sea: ships, the sea, finds (`engine-lw/motifs-sea.js`)

`M.name(x, y, s, o)` returns SVG for inside `svg()`, centred on (x, y), about 400 px wide at s = 1 (good from .3 to 3). See them all: `bash shorts/lw/still.sh _gallery-sea`, open /tmp/st/_gallery-sea.jpg.
Shared options: `c, c2, c3` main, second and dark colour · `at: 'wl'` puts the WATERLINE on y (all ships, iceberg, buoy) · `at: 'base'` puts the FOOT on y · `rot` degrees · `flip: 1` mirror (bows point right) · `a` a data-a move · `l` a data-l loop.
Sizes: `M.info.warship` gives `{w, h, wl}` at s = 1.

```js
svg(M.waves(1070, { c: '#2F6F93', foam: '#EAF4F4' }) + M.galleon(540, 1078, 2.2, { at: 'wl', l: 'bob 6 5 1.1' }))   // draw the ship after the water, or water with op .9 over the keel
```

## Ships (at: 'wl'; `keelc` colour under water, `keel: false` leaves it out)
| name | what | extra options |
| --- | --- | --- |
| liner | Titanic, 1912, four funnels | smoke: true, smokec, cap, rig: false |
| warship | Vasa's kind, 1628, very tall | sails: 'full', 'some', false; ports: false closes the lids; trim, gold, flag: [field, cross] |
| galleon | Spanish treasure ship, about 1700 | same, cross: false |
| carrack | Mary Rose's kind, 1545, high castles | same |
| cog | trading ship, about 1400 | sails: false, stripes |
| longship | Viking ship | stripes: false or a colour, oars, shield: [c1, c2], sails: false |
| merchant | ancient Mediterranean trader (Kyrenia, Uluburun) | sails: false |
| junk | Chinese trader (Nanhai One) | trim |
| dhow | Indian Ocean sewn ship, two slanting sails | |
| barge | ancient pleasure barge with a pavilion | oars, roof, drape |
| steamer | paddle steamer, 1850s | smoke: true, sails: true |
| barquentine (also endurance) | polar ship, 1914 | sails: true |
| destroyer | escort ship, 1944 | num: '413' |
| survey | modern research ship | tow: [dx, dy], fan: true, trim |

## Under water
| name | what | extra options |
| --- | --- | --- |
| sub (also hunley) | hand-cranked submarine, 1864 | cut: true shows the crew places |
| navysub | nuclear submarine, 1960s | |
| submersible | white research submarine | |
| rov | yellow camera robot | beam: true, tether: length |
| argo | towed camera sled, 1985 | cable: length, beam: true, beamLen |
| diver | scuba diver, lamp forward | beam: true, bubbles: false |
| hardhat | helmet diver, stands (at: 'base') | |
| liftBag | air balloon for lifting | |
| wreck | wooden ribs in the mud (at: 'base') | bed: mud colour, seed; kind: 'liner', split: true for a small far-off steel wreck. A big steel or whole wooden wreck: `WATER.hull3` |
| dugout | log boat from above | paddle |
| sonarFan | sonar beam, at: 'top' | w, h, c |

## Cargo and finds
amphora (kind: 'round' for the Canaanite jar, weed: colour) · anchor · cannon (bare: true for the barrel alone) · bell (text: ['LINE', '1717'], size) · coin (kind: 'plain' to write on it) · ingot (oxhide copper bar, mark: false) · bowl (stack: 4) · chest (open: true) · barrel · boiler · compass (letters: false). `at: 'base'` works on amphora, anchor, cannon, bowl, chest, barrel, boiler, kelp.

## Ice, plants, scenery across the frame (own arguments)
- `iceberg` (at: 'wl'), `kelp` (at: 'base', sways by itself), `buoy` (at: 'wl').
- `M.waves(y, {c, op, amp, len, foam, v, h})` water from y down with a moving crest; stack two or three.
- `M.seabed(y, {c, c2, stones, seed})` floor to the bottom of the frame. `M.iceFloes(y, {h, rows, c, c2, seed})` pack ice in perspective, on dark water.
- `M.bubbles(x, y, n, {w, h, c})` a rising string of air from (x, y).

## Mistakes to avoid
- A ship without `at: 'wl'` floats too high or too low: always give the anchor on water.
- Dark masts vanish on a night sky: pass a lighter `c3` (survey: '#5C7689').
- A move goes in the option `a`, never on a group that has its own transform attribute.
- A wreck of a sailing ship: `sails: false` and dull colours (see the last beat of vasa/film.js).
- On the dark sea floor lift the wreck's colours (`c: '#8A6B4A'`), the defaults are for light grounds.
