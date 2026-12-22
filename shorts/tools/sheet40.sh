# sheet40.sh <film>...: one still a scene (70% in) for each film, sheets at /tmp/st/<film>.jpg
cd "$(dirname "$0")/.."; export PW=${PW:-$(npm root -g)/playwright}; for f in "$@"; do [ -f films/$f/voice.txt ] || python3 provisional.py films/$f >/dev/null; done
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'rm -rf /tmp/st/{}; mkdir -p /tmp/st; node render.mjs films/{} pics stills /tmp/st/{} "" one 2>&1 | grep -v "^ \|^$" | tail -5; montage /tmp/st/{}/*.jpg -tile 10x -geometry 270x480+3+3 -background "#444" -quality 84 /tmp/st/{}.jpg'
