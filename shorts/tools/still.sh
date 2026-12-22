# still.sh <film> [t,t,...] [columns]: contact sheet at /tmp/st/<film>.jpg (needs films/<film>/timeline.json: provisional.py or a take)
cd "$(dirname "$0")/.."; f=$1; rm -rf /tmp/st/$f; mkdir -p /tmp/st
PW=${PW:-$(npm root -g)/playwright} node render.mjs films/$f pics stills /tmp/st/$f $2 && montage /tmp/st/$f/*.jpg -tile ${3:-8}x -geometry 360x640+4+4 -background '#444' -quality 85 /tmp/st/$f.jpg
