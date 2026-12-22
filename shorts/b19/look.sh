# look.sh <film>...: act check, stand-in timing (when there is no real one), contact sheet and dead-word check for each film
cd "$(dirname "$0")/.."; export PW=$(npm root -g)/playwright
one() { f=$1; node b19/acts.cjs $f; grep -q '"take"' films/$f/timeline.json 2>/dev/null || python3 provisional.py films/$f; bash tools/still.sh $f; montage /tmp/st/$f/*.jpg -tile 8x -geometry 256x455+3+3 -background "#444" -quality 82 /tmp/st/$f.jpg; node engine-19/thin19.mjs $f; }
for f in "$@"; do one $f > /tmp/st/$f.log 2>&1 & done; wait; for f in "$@"; do cat /tmp/st/$f.log; done
