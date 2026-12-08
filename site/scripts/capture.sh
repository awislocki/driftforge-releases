#!/usr/bin/env bash
# Takes the site's pictures from the game itself (the sample factory, Diorama look, full detail),
# then scripts/media.py turns them into src/media/.
#
#   bash scripts/capture.sh <game repo> <godot console exe> <work dir>
#
# Every run passes arguments after "--", so it is a dev run: it never touches a player's saves
# or settings. Takes about six minutes; the game opens and closes a window for each picture.
set -euo pipefail
GAME=${1:?game repo}; GODOT=${2:?godot exe}; WORK=${3:?work dir}
mkdir -p "$WORK/stills" "$WORK/frames"
cd "$GAME"
COMMON=(--demo --seed=7 --view=3d --winsize=1920x1080 --shotdelay=5)
diorama() { n=$1; shift; timeout 150 "$GODOT" --rendering-method forward_plus --path . -- "${COMMON[@]}" --style=diorama --detail=high "--shot=$WORK/stills/$n.png" "$@" > /dev/null 2>&1; echo "$n"; }
diorama factory --nohud --zoom=1.3
diorama terrain --nohud --at=1085,996 --zoom=0.45
diorama rock --nohud --rock --base=1
diorama path --nohud --beltread=path
diorama tech --codex=tech
diorama launch --nohud --travel=land:launch:0.6
timeout 150 "$GODOT" --path . -- "${COMMON[@]}" --nohud --zoom=1.3 "--shot=$WORK/stills/factory_pixel.png" > /dev/null 2>&1; echo factory_pixel
# The hero loop: nine seconds of the factory running, written as frames (the last four are used).
timeout 400 "$GODOT" --rendering-method forward_plus --path . --write-movie "$WORK/frames/f.png" --fixed-fps 24 --quit-after 220 -- --demo --seed=7 --view=3d --style=diorama --detail=high --nohud --zoom=1.3 > /dev/null 2>&1; echo frames
cd - > /dev/null
python scripts/media.py "$WORK/stills" "$WORK/frames" "$GAME"
