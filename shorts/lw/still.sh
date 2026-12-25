# still.sh <film> [t,t,...] [columns]: contact sheet at /tmp/st/<film>.jpg. Makes a stand-in timeline when the film has none yet.
cd "$(dirname "$0")/.."; f=$1; rm -rf /tmp/st/$f; mkdir -p /tmp/st
[ -e films/$f/timeline.json ] || python3 provisional.py films/$f > /dev/null
PW=${PW:-$(npm root -g)/playwright} node render.mjs films/$f pics stills /tmp/st/$f $2 && montage /tmp/st/$f/*.jpg -tile ${3:-6}x -geometry 360x640+4+4 -background '#444' -quality 82 /tmp/st/$f.jpg && echo /tmp/st/$f.jpg
