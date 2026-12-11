#!/usr/bin/env bash
# Rebuilds public/audio/retail/* (零售求职冒险) from the original licensed recordings
# (see public/audio/retail/CREDITS.md). Needs curl and ffmpeg. Usage: scripts/build-retail-audio.sh [work-dir]
set -euo pipefail
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/audio/retail"
W="${1:-$(mktemp -d)}"
mkdir -p "$OUT" "$W"
OC=https://raw.githubusercontent.com/facebookincubator/Meta-open-sound/main/corpora/oculus-audio-pack/ogg
MU=https://raw.githubusercontent.com/SoundSafari/CC0-1.0-Music/main/chosic.com

get() { [ -s "$W/$2" ] || curl -sfL -m 120 -o "$W/$2" "$1"; }
for f in AMBHome_RoomTone_LOOP_02 MACHHvac_HVAC_LOOP_01 CRWDConv_Restaurant_LOOP_01 \
         UIAlert_Notification_OS_02 SWSH_Swoosh_OS_03 PAPRHndl_BookPageTurns_OS_01; do
  get "$OC/$f.ogg" "$f.ogg"
done
get "$MU/Frederic_Lardon_-_04_-_Stay_Calm(chosic.com).mp3" music-office-src.mp3
get "$MU/Komiku_-_02_-_Chill_Out_Theme(chosic.com).mp3" music-retail-src.mp3

bed()  { ffmpeg -v error -y -i "$1" -af "$5loudnorm=I=-26:TP=-3:LRA=11" -ac "$3" -ar 44100 -b:a "$4" "$OUT/$2"; }
shot() { ffmpeg -v error -y -i "$1" -af "$3loudnorm=I=-18:TP=-2:LRA=11,apad=pad_dur=0.05" -ac 1 -ar 44100 -b:a 96k "$OUT/$2"; }

# Office: a quiet room tone with the air-con under it. Store floor: shoppers' murmur, kept low.
bed "$W/AMBHome_RoomTone_LOOP_02.ogg"     office-room.mp3 1 64k ""
bed "$W/MACHHvac_HVAC_LOOP_01.ogg"        office-hvac.mp3 1 64k ""
bed "$W/CRWDConv_Restaurant_LOOP_01.ogg"  store-floor.mp3 2 96k "highpass=f=120,"
ffmpeg -v error -y -i "$W/music-office-src.mp3" -af "atrim=0:150,loudnorm=I=-21:TP=-2:LRA=11,afade=t=in:d=1.5,afade=t=out:st=146:d=4" -ar 44100 -b:a 96k "$OUT/music-office.mp3"
ffmpeg -v error -y -i "$W/music-retail-src.mp3" -af "atrim=0:150,loudnorm=I=-21:TP=-2:LRA=11,afade=t=in:d=1.5,afade=t=out:st=146:d=4" -ar 44100 -b:a 96k "$OUT/music-retail.mp3"

shot "$W/UIAlert_Notification_OS_02.ogg"    message.mp3 ""
shot "$W/SWSH_Swoosh_OS_03.ogg"             slide.mp3 ""
shot "$W/PAPRHndl_BookPageTurns_OS_01.ogg"  paper.mp3 "atrim=0:1.4,afade=t=out:st=1.0:d=0.4,"
ls -la "$OUT"
