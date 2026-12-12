#!/usr/bin/env bash
# Rebuilds public/audio/scenes/* (the per-scene ambience: rain, traffic, metro, wok, crowds…) from the
# original licensed recordings listed in public/audio/scenes/CREDITS.md.
# Needs curl and ffmpeg. Usage: scripts/build-scene-audio.sh [work-dir]
#
# Every bed is cut from the steadiest stretch of its recording, made into a seamless 30 s loop
# (the last 2 s are cross-faded into the first 2 s with an equal-power curve), padded with 30 ms of
# the loop's own tail / head at each end (the engine skips 30 ms at both ends to hide MP3 encoder
# padding, so the seam lands exactly on the loop point), loudness-normalised and encoded as small
# mono MP3s (48 kbps), so a scene's whole bed is ~180 KB.
set -euo pipefail
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/audio/scenes"
W="${1:-$(mktemp -d)}"
mkdir -p "$OUT" "$W"
OC=https://raw.githubusercontent.com/facebookincubator/Meta-open-sound/main/corpora/oculus-audio-pack/ogg
FS=https://cdn.freesound.org/previews

get() { [ -s "$W/$2" ] || curl -sfL -m 300 -o "$W/$2" "$1"; }
for f in RAIN_CityRain_LOOP_01 AMBHome_RoomTone_LOOP_01 AMBInd_RoomToneMachineRoom_LOOP_01 WINDVege_LightWindTreesBirds_LOOP_01 \
         WATRFlow_River_LOOP_01 TRNSbwy_SubwayPassbyEnter_OS_01 TRNDoor_TrainDoorsClose_OS_01; do
  get "$OC/$f.ogg" "$f.ogg"
done
# Freesound previews (id_user-hq.mp3); the page for each is https://freesound.org/s/<id>/
for p in 242/242922_266678 347/347021_6280432 534/534693_7446476 451/451018_2454586 376/376199_6142149 \
         237/237374_1502374 401/401906_1441734 679/679946_9782868 272/272220_220835 478/478416_7780722 \
         139/139950_2352202 66/66599_799050 455/455828_612689 452/452411_612689 439/439896_2896196 254/254678_1835926; do
  get "$FS/$p-hq.mp3" "fs$(basename "$p" | cut -d_ -f1).mp3"
done

L=30   # loop length (s)
X=2    # cross-fade (s)
E=0.03 # edge padding (s), matches LOOP_EDGE in soundscapeEngine.ts

# loop <src> <out> <start s> [loop length s, for short recordings]
# ffmpeg cuts and resamples; a few lines of numpy do the cross-fade and edge padding.
loop() {
  local src="$W/$1" out="$OUT/$2" ss="$3" len="${4:-$L}"
  ffmpeg -v error -y -ss "$ss" -t "$((len + X))" -i "$src" -ac 1 -ar 44100 -c:a pcm_f32le "$W/_cut.wav"
  python3 -I - "$W/_cut.wav" "$W/_loop.wav" "$len" "$X" "$E" <<'PY'
import sys, wave, numpy as np
src, dst, L, X, E = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
r = 44100
raw = open(src, "rb").read()
d = raw.index(b"data") + 8
a = np.frombuffer(raw[d:], dtype="<f4")
n, x, e = int(L * r), int(X * r), int(E * r)
a = a[: n + x]
t = np.linspace(0, np.pi / 2, x)
body = a[:n].copy()
body[:x] = a[:x] * np.sin(t) + a[n:n + x] * np.cos(t)  # equal-power: the tail fades into the head
out = np.concatenate([body[-e:], body, body[:e]])
with wave.open(dst, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(r)
    w.writeframes((np.clip(out, -1, 1) * 32767).astype("<i2").tobytes())
PY
  # Static gain (not loudnorm's dynamic mode) so the loop point stays seamless.
  local gain
  gain=$(ffmpeg -nostats -i "$W/_loop.wav" -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print -26 - v}')
  ffmpeg -v error -y -i "$W/_loop.wav" -af "volume=${gain}dB,alimiter=limit=0.6:level=false" -ac 1 -ar 44100 -b:a 48k "$out"
}
# shot <src> <out> [filters]
shot() { ffmpeg -v error -y -i "$W/$1" -af "${3:-}aformat=channel_layouts=mono,loudnorm=I=-24:TP=-4:LRA=11,apad=pad_dur=0.05" -ac 1 -ar 44100 -b:a 64k "$OUT/$2"; }

# beds                                                start  (steadiest 32 s of each recording)
loop RAIN_CityRain_LOOP_01.ogg               city-rain.mp3         4
loop fs242922.mp3                            shanghai-traffic.mp3  3
loop fs347021.mp3                            city-street.mp3       13
loop fs534693.mp3                            metro-platform.mp3    3
loop fs451018.mp3                            metro-hall.mp3        3
loop fs376199.mp3                            airport.mp3           0     26
loop fs237374.mp3                            car-interior.mp3      49
loop fs401906.mp3                            crowd-cn.mp3          4
loop fs679946.mp3                            wok.mp3               0     23
loop fs272220.mp3                            chopping.mp3          0     27
loop fs478416.mp3                            teahouse.mp3          0     27
loop fs139950.mp3                            crickets.mp3          14
loop fs66599.mp3                             night-market.mp3      59
loop fs455828.mp3                            computer-hum.mp3      132
loop fs452411.mp3                            quiet-street.mp3      105
loop AMBHome_RoomTone_LOOP_01.ogg            room-tone.mp3         10
loop AMBInd_RoomToneMachineRoom_LOOP_01.ogg  boiler-room.mp3       10
loop WINDVege_LightWindTreesBirds_LOOP_01.ogg birds.mp3            10
loop WATRFlow_River_LOOP_01.ogg              river.mp3             4

# accents (one-shots the engine drops in now and then)
shot TRNSbwy_SubwayPassbyEnter_OS_01.ogg  train-arrive.mp3  "afade=t=out:st=14:d=4,atrim=0:18,"
shot TRNDoor_TrainDoorsClose_OS_01.ogg    train-doors.mp3
shot fs439896.mp3                         applause.mp3      "afade=t=out:st=6:d=3,atrim=0:9,"
shot fs254678.mp3                         horn.mp3
ls -la "$OUT"
