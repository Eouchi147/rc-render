# KIT-motifs-land: lost cities, buried sites, land archaeology (`engine-lw/motifs-land.js`)

`M.name(x, y, s, o)` returns SVG for inside `svg()`, centred on (x, y), about 400 px wide at s = 1 (good from .3 to 3). See them all: `bash shorts/lw/still.sh _gallery-land`, open /tmp/st/_gallery-land.jpg (every page twice: light ground, dark ground).

Shared options: `c, c2, c3` main, second and dark colour · `at: 'base'` puts the FOOT on y (`'top'`: the ground surface or the aircraft, `'wl'`: the water, where named) · `rot` degrees · `flip: 1` mirror · `a` a data-a move for the whole drawing · `l` a data-l loop.
**Reveal rule:** options marked (R) take `true`, or a data-a string that brings that part in on a word: `cut: 'fade @inside .5'`.
Sizes: `M.info.temple` gives `{w, h, base}` at s = 1 (offset of the anchor from the centre). Size column below: width x height at s = 1.

```js
svg(M.moundPyramid(540, 1080, 2.4, { at: 'base', cut: 'fade @pyramid .5' }))            // the hill opens on the word
svg(M.tell(540, 800, 2.4, { n: 26, build: '@twenty' }))                                 // 26 towns pile up
svg(M.lidarPlane(620, 330, 1.6, { at: 'top', fan: 420, fanw: 260, a: 'left +0 1.2 -500' }) + M.jungleBand(1010))
svg(M.digger(420, 1100, 2, { at: 'base', c: '#EADFC8' }))                               // people on a dark ground: give c a light colour
```

## Monuments (all have at: 'base')
| name | what | extra options | size |
| --- | --- | --- | --- |
| pyramid | Giza, true slope, two faces | casing: 'top' (Khafre's cap) or 'full' (white, gold tip: gold) · cut (R) passages and King's Chamber, hot | 400x226 |
| kushPyramid | Meroe: small, steep, pylon chapel | broken: true, top knocked off | 300x320 |
| stepPyramid | El Castillo, Chichen Itza: nine terraces, stair, temple | kind: 'tikal' (steep, roof comb, 236 wide) · inside: 1 or 2 older pyramids in a ghosted outer one (true sizes), insidea, insideb data-a for each, in1, hot their colours | 400x268 |
| ziggurat | Ur: three tiers, three stairs, shrine | | 400x204 |
| moundPyramid | Cholula: green hill, yellow church | cut (R) the stepped pyramid inside · brick, earth, tree, dome colours | 400x208 |
| temple | Greek Doric front | n columns (6) · ruin: true | 400x242 |
| column | Doric | kind: 'corinthian' · broken: true, drums on the ground | 220x404 |
| rockFacade (treasury) | Petra's Treasury in red rock | cliff: false, facade only · light, c, c2 (rock) | 400x436 |
| khmerTowers (khmerTower) | Angkor Wat, five towers | n: 3 · reflect: true or a colour, a moat strip 84 deep | 400x270 |
| stupa | Borobudur, whole | one: true, a single latticed bell stupa | 400x202 |
| stoneWall | Great Zimbabwe: curved wall, chevrons, Conical Tower | figure (R) a person for scale | 400x276 |
| machuPicchu | Huayna Picchu, houses, terraces | mist (R) | 400x350 |
| teotihuacan | Avenue of the Dead, Moon at the end, Sun on the right | ground, avenue, far | 400x276 |
| cityGate | stone gate with two towers | kind: 'ishtar' (blue, animals) or 'china' (arch, two-roofed hall: roof, gold) | 400x264 |
| cityWall | wall and two towers; repeats every 400 px | kind: 'brick' · ruin: true | 400x132 |
| tell | mound cut open, layers with walls, pots, ash | n layers (8, up to 26) · build: '@word' layers rise in turn · tones: [colours] · whole: true, the grassy outside | 400x170 |
| stoneCircle | Stonehenge at true proportions | kind: 'small' (Atlit Yam: stones, no lintels), seed · ground colour | 400x170 |
| earthMound | Monks Mound: terraces, log stair, hall | figure (R) two people at true scale, tiny on purpose | 400x152 |
| palaceColumns | Persepolis ruin, double-bull capitals, terrace | whole: true, with its roof | 400x372 |
| church | tower, spire, nave | ruin: true (Hvalsey) · spire: false | 400x304 |
| mithraeum | vault with stars, benches, bull relief | gold, cloak; altar flames flicker | 400x290 |

## Houses
| name | what | extra options | size |
| --- | --- | --- | --- |
| roofTown | Catalhoyuk: packed houses, hatches, ladders | figure, smoke (sways), seed | 400x280 |
| stiltHouses (at: 'wl') | Must Farm: two round houses over water | fire (R) · water: false · watercol | 400x286 |
| longhouse (base) | Makah cedar plank house, shed roof | | 400x142 |
| stoneHouse (base) | inside a Skara Brae house: dresser, beds, hearth | fire: false · turf, floor | 400x280 |
| villaSunken (base) | Roman villa, mosaic floor in perspective | tint: a colour, or false for dry land · red, sand | 400x260 |
| mudbrickRuins | excavated rooms at an angle | n rooms a side (4), seed · sand: a colour or false | 400x228 |
| thatchHouse (base) | Ceren farmhouse: posts, daub, thatch | kind: 'round' roundhouse · ash: 0 to 1 depth of ash (430 wide), ashc | 400x242 |

## Objects
| name | what | extra options | size |
| --- | --- | --- | --- |
| warrior (base) | terracotta soldier, plain face | paint: true, the lost colours · spear: true (+110 above) | 184x404 |
| stoneGiant (base) | Mont'e Prama boxer, shield over his head | broken: true, upper half only | 192x414 |
| helmet | Sutton Hoo, front | pieces: true, fragments drifting apart (about 400 wide) · red | 264x364 |
| tablet | cuneiform on clay | broken · rows, seed · hot: colour of one lit line, row: which | 280x380 |
| oracleBone | turtle shell, cracks, real sign forms (sun, moon, rain, king) | kind: 'scapula' · hot: colour of the last two signs | 280x380 |
| writingTablet | Roman wooden tablet with scratches (not legible text) | pair: true · stylus: true · seed | 400x280 |
| scroll | papyrus, lines of blocks | hot: one word lit · burnt: true, a Herculaneum roll | 400x240 |
| pot (base) | painted jar | kind: 'bowl' (food: true), 'cooking', 'beaker' | 300x330 |
| sherds | nine painted pieces | n (to 14), spread (1), seed | 380x260 |
| mosaic | square floor panel | kind: 'fish' · lost: true, a corner gone, bed | 380x380 |
| sarcophagus | plain black stone box | open: true, lid slid off; or data-a on the lid: 'move @open 1.2 -110 -64' · water: true or a colour | 400x310 |
| coinHoard (base) | pot spilling coins | kind: 'cash' (square holes) · pot: false, heap only | 400x230 |
| mask | plain gold mask, closed lids | half: true | 280x340 |
| skullWall | rows of rounded forms in lime | cols, rows · round: true, seen as a tower | 380x260 |
| jade | disc, tube, blade | kind: 'disc', 'tube', 'blade' for one alone | 340x340 |
| shipRivets | ship outline in sand, rows of rivets, from above | draw: '@word' rivets appear stern to bow · chamber (R) · sand: false | 400x160 |
| bricks | stack of mudbricks with straw | kind: 'fired' · stamp: true | 380x260 |

## Land and sky
| name | what | extra options | size |
| --- | --- | --- | --- |
| volcano (base, top) | cone with crater | plume (R) moving column, 330 taller, 440 wide · ash (R) falling to the right · lava (R) | 400x176 |
| mountains (base) | five peaks | snow: a colour or false | 400x176 |
| jungle (base) | canopy with palms that sway | palms: false, seed | 400x160 |
| palm, tree (base) | | tree kind: 'pine', 'bare' · palm seed | 300x336 |
| dunes (base) | two rows of dunes | wind: true | 400x142 |
| hillside (base) | wooded slope | slide (R): the scar and the mud, 'wd @slid .6' | 400x220 |
| field (base, top) | furrows to the horizon | crop: true or a colour | 400x180 |
| molehill (base) | heap with sherds, grass | sherds: false | 320x160 |
| skyline (base) | modern city | kind: 'london' (St Paul's, Gherkin, Shard) · lights: true · seed | 400x244 |
| street (top = road) | asphalt, gravel, pipes, metro tunnel | train: false, cars: false · hot (train stripe), earth c | 400x400 |
| plane (base) | airliner, side | gear: true | 390x124 |
| runway (top = surface) | airliner on tarmac; draw what lies below yourself | kind: 'plan', from the air | 400x122 |
| dam (base) | dam in a gorge, water running | cut: true, side section, water on the left | 400x230 |
| sun, moon | | sun rays: true, turning · moon kind: 'full' | 260, 200 |
| cloud | | dark: true, rain: true or its length | 360x146 |
| rain | falling, 400 square | n | 400x400 |
| flames (base) | flicker on their own | wide: true, a row | 300x310 |
| smoke (base) | swaying column | dark: true | 220x350 |

Across the whole frame: `M.jungleBand(y, {c, c2, c3, s: 1.6, h: 60})` (y is its foot, h fills below) · `M.dunesBand(y, {s: 1.8, h: 200, wind})` · `M.rainField({c, n, op})`.

## People, machines, tools
| name | what | extra options | size |
| --- | --- | --- | --- |
| digger (base) | kneeling with a trowel, the arm works | brush: true · still: true · c2 hat | 280x226 |
| farmer (base) | man, ox, wooden plough, going right | kind: 'tractor' (body colour) · stone: true, what the share hits, at (15, 14) · soil: a colour or false | 400x202 |
| surveyor (base) | pushing a magnetometer cart | vest, hat: false | 320x236 |
| lidarPlane (top = aircraft) | survey plane, running laser fan | fan: length (290) or false · fanw: half width (140) · fana data-a · hot | 300x400 |
| satellite | | beam: length of the scanned strip | 400x210 |
| drone | from the front, rotors flicker | beam: true or a length | 360x160 |
| laptop (base) | search results, one lit | row 0 to 5 (3), hita: 'wr @word .4' · blank: true, screen box x -146 to 146, y -112 to 66 | 400x240 |
| spade, trowel, pickaxe (base = tip) | upright, use rot | | 400 high |
| excavator (base) | | dig: true, boom works | 380x256 |
| crane (also towerCrane) (base) | hook sways | load: 'beam' or 'block' | 375x396 |
| metalDetector (base) | | held: true, a person · ping: true, rings | 320x244 |
| lantern (base, top) | flame flickers | glow: true, halo of 330 | 180x340 |
| mole (base) | side view | hill: true | 350x144 |
| trench | excavation square: layers, string grid, ladder | find: 'walls' (default), 'pots', false · ground, tones | 400x274 |
| well (top = ground) | stone ring, windlass | cut: true with depth: 260, shaft and water · water: false | 300x260 |
| drain (base) | looking along a vaulted stone channel | figure (R) · water: a colour or false | 380x330 |

## Mind
- `teotihuacan, machuPicchu, field, hillside, dunes, street, dam, villaSunken, drain` have straight cut edges: run them off the frame, or use them as a framed picture.
- Silhouettes are dark by default. On a dark ground pass `c` (light); the far limbs follow it.
- `skullWall`: use it calmly (respect), never as a joke. `warrior` and `mask` faces are plain on purpose.
- Marks on `tablet`, `writingTablet`, `scroll` are texture, not text: never present them as a real document.
- Below s = .4 leave out `figure`, and prefer pyramid, stepPyramid, temple, cityWall over the finely detailed khmerTowers, stupa, roofTown.
- `M.name` that the sea file already defines keeps the sea drawing (none clash today).
