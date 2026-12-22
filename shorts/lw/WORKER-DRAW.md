# Drawing helper: turn finished scripts into film.js

Read in this order: WORKER-START.md, KIT-CONTRACT.md, KIT-core.md, the KIT page of your format, KIT-motifs-sea.md or KIT-motifs-land.md, then your format's exemplar film.js next to its script.json. Open /tmp/st/_gallery-land.jpg or _gallery-sea.jpg if it exists (or make it with still.sh).

You draw `shorts/films/<id>/film.js` for the ids in your task, in the order given. The words are finished and may already be recording: never change `say` in script.json. If a fact or label looks wrong, draw it right as far as the script allows and report it.

For each film:
1. Read script.json (say, shots, data) and facts.json. Decide the one striking image and a palette of its own: a viewer scrolling the profile must see films that differ. Do not reuse the exemplar's palette or its scene order unchanged.
2. Write film.js. One idea on screen at a time, big and legible on a phone. Every picture must show what the voice says at that moment. No scene longer than about 6 s without something new appearing; split beats where needed. Beats must draw something specific to this place or ship, never a generic stand-in where the shape is known (Cholula is a hill with a church on top; Great Zimbabwe has curved dry-stone walls and no mortar).
3. The kit is there to be used, not a cage: put special drawings in your own film.js. Never edit shorts/engine-lw/ or the motif files (others read them now). A bug in the kit goes in your report, with the workaround you used.
4. `shorts/lw/still.sh <id>`, open the sheet with Read, look at it hard: text over drawing, clipped text, collisions with the caption bar, wrong side of a map, empty frames, ugly shapes. Fix and look again until you would post it.
5. `node shorts/lw/thin.mjs <id>`: miss 0, no errors, no empty moments.

Honesty: approximate places get a soft area, not a sharp pin. Reconstructions say "drawn for this film" or "not to scale" small. No bodies shown in distress. Only numbers that are in script.json or facts.json appear on screen. Real voices will shift timings a little, so tie every appearance to words (cues), not to fixed seconds.

Do not wait for anything. If the machine is busy a sheet can take a minute; do not start two at once.

Report (short): per film one line (id, done or not, the weak spot if any), then kit bugs, then facts to check.
