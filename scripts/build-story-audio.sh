#!/usr/bin/env bash
# Rebuilds public/audio/story/* from the original licensed recordings (see public/audio/story/CREDITS.md).
# Needs curl, unzip and ffmpeg. Usage: scripts/build-story-audio.sh [work-dir]
set -euo pipefail
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/audio/story"
W="${1:-$(mktemp -d)}"
mkdir -p "$OUT" "$W"
OC=https://raw.githubusercontent.com/facebookincubator/Meta-open-sound/main/corpora/oculus-audio-pack/ogg
KN=https://raw.githubusercontent.com/mge372585-png/kenney-audio-packs/main
MU=https://raw.githubusercontent.com/SoundSafari/CC0-1.0-Music/main/chosic.com

get() { [ -s "$W/$2" ] || curl -sfL -m 120 -o "$W/$2" "$1"; }
for f in CRWDConv_Restaurant_LOOP_01 WATRBubl_WaterBubbles_LOOP_01 MACHHvac_HVAC_LOOP_01 AMBUrbn_CityEuroDaytime_LOOP_01 \
         CERMImpt_CeramicSmallImpact_OS_01 UIAlert_Notification_OS_01 UIAlert_MusicTone_OS_01 \
         UIAlert_CasualMusicalError_OS_01 UIClick_CasualMusicalConfirm_OS_01 DOORGlas_GlassDoorOpen_OS_01; do
  get "$OC/$f.ogg" "$f.ogg"
done
get "$KN/kenney_interface-sounds.zip" kenney-ui.zip
unzip -q -o "$W/kenney-ui.zip" -d "$W/kenney-ui"
get "$MU/John-Bartmann-Mellow-Cafe-Vibe(chosic.com).mp3" music-hotpot-src.mp3
get "$MU/Komiku_-_04_-_Shopping_List(chosic.com).mp3" music-store-src.mp3
K="$W/kenney-ui/Audio"

# Loudness-normalise to a common level; beds quieter than one-shots, music in between.
bed()   { ffmpeg -v error -y -i "$1" -af "loudnorm=I=-26:TP=-3:LRA=11" -ac "$3" -ar 44100 -b:a "$4" "$OUT/$2"; }
shot()  { ffmpeg -v error -y -i "$1" -af "$3loudnorm=I=-18:TP=-2:LRA=11,apad=pad_dur=0.05" -ac 1 -ar 44100 -b:a 96k "$OUT/$2"; }

bed "$W/CRWDConv_Restaurant_LOOP_01.ogg"      hotpot-room.mp3  2 112k
bed "$W/WATRBubl_WaterBubbles_LOOP_01.ogg"    hotpot-broth.mp3 1 80k
bed "$W/MACHHvac_HVAC_LOOP_01.ogg"            store-hum.mp3    1 64k
bed "$W/AMBUrbn_CityEuroDaytime_LOOP_01.ogg"  store-street.mp3 1 64k
ffmpeg -v error -y -i "$W/music-hotpot-src.mp3" -af "loudnorm=I=-20:TP=-2:LRA=11,afade=t=in:d=1.5" -ar 44100 -b:a 128k "$OUT/music-hotpot.mp3"
ffmpeg -v error -y -i "$W/music-store-src.mp3"  -af "loudnorm=I=-20:TP=-2:LRA=11,afade=t=in:d=1.5" -ar 44100 -b:a 128k "$OUT/music-store.mp3"

shot "$W/CERMImpt_CeramicSmallImpact_OS_01.ogg"   clink.mp3 ""
shot "$W/UIClick_CasualMusicalConfirm_OS_01.ogg"  correct.mp3 ""
shot "$W/UIAlert_CasualMusicalError_OS_01.ogg"    wrong.mp3 ""
shot "$W/UIAlert_Notification_OS_01.ogg"          scan.mp3 ""
shot "$W/UIAlert_MusicTone_OS_01.ogg"             queue.mp3 "atrim=0:2.2,afade=t=out:st=1.6:d=0.6,"
shot "$K/confirmation_004.ogg"                    chime.mp3 ""
shot "$K/confirmation_001.ogg"                    pay.mp3 ""
# Food going into the simmering pot: 1.3 s of the bubbling recording, faded in and out.
ffmpeg -v error -y -ss 6 -t 1.3 -i "$W/WATRBubl_WaterBubbles_LOOP_01.ogg" -af "afade=t=in:d=0.08,afade=t=out:st=0.8:d=0.5,loudnorm=I=-20:TP=-3" -ac 1 -ar 44100 -b:a 96k "$OUT/plop.mp3"
# Shop door: the glass door opening, with the entry chime 0.15 s in.
ffmpeg -v error -y -i "$W/DOORGlas_GlassDoorOpen_OS_01.ogg" -i "$K/confirmation_004.ogg" -filter_complex \
  "[0:a]aformat=channel_layouts=mono,volume=0.8[a];[1:a]aformat=channel_layouts=mono,adelay=150[b];[a][b]amix=inputs=2:normalize=0,loudnorm=I=-18:TP=-2" \
  -ac 1 -ar 44100 -b:a 96k "$OUT/door.mp3"
ls -la "$OUT"
