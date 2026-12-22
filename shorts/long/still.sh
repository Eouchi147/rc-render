# still.sh <film id> [--chapter k] [t,t,...] [--cols n]: contact sheets /tmp/st/<id>_01.jpg, _02 ... (two moments a scene, or the times given);
# every frame at full size in /tmp/st/<id>/. Needs films/<id>/timeline.json: python3 shorts/long/provisional.py shorts/long/films/<id>
mkdir -p /tmp/st; PW=${PW:-$(npm root -g)/playwright} node "$(cd "$(dirname "$0")" && pwd)/still.mjs" "$@"
