# Story mode sound credits

Every sound in the Haidilao and 美宜佳 stories is a real recording or a published track from an
openly licensed collection. None of it is generated in code. The files were edited for the app:
loudness-normalised, re-encoded to MP3, and trimmed or faded where noted.
`scripts/build-story-audio.sh` rebuilds them from the original downloads.

## Attribution (CC BY 4.0)

Sound effects and ambience marked "Oculus" below come from **"Oculus Audio Pack 01" by Oculus VR, LLC**
(https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Downloaded from Meta's
[Meta-open-sound](https://github.com/facebookincubator/Meta-open-sound) repository.
Changes: loudness-normalised, re-encoded, and trimmed or mixed as described in the table.

## Files

| File | Used for | Original | Source and licence |
| --- | --- | --- | --- |
| hotpot-room.mp3 | Haidilao dining-room ambience (loop) | CRWDConv_Restaurant_LOOP_01 | Oculus, CC BY 4.0 |
| hotpot-broth.mp3 | Simmering broth under the room sound (loop) | WATRBubl_WaterBubbles_LOOP_01 | Oculus, CC BY 4.0 |
| plop.mp3 | Food going into the pot | WATRBubl_WaterBubbles_LOOP_01, 1.3 s excerpt with fades | Oculus, CC BY 4.0 |
| clink.mp3 | Bowls, plates, confirming a choice | CERMImpt_CeramicSmallImpact_OS_01 | Oculus, CC BY 4.0 |
| correct.mp3 | A good reply | UIClick_CasualMusicalConfirm_OS_01 | Oculus, CC BY 4.0 |
| wrong.mp3 | "Try again" | UIAlert_CasualMusicalError_OS_01 | Oculus, CC BY 4.0 |
| queue.mp3 | Queue-number call at reception | UIAlert_MusicTone_OS_01, trimmed to 2.2 s | Oculus, CC BY 4.0 |
| scan.mp3 | 美宜佳 barcode scanner beep | UIAlert_Notification_OS_01 | Oculus, CC BY 4.0 |
| store-hum.mp3 | 美宜佳 shop hum: fridges and air-con (loop) | MACHHvac_HVAC_LOOP_01 | Oculus, CC BY 4.0 |
| store-street.mp3 | Street outside the 美宜佳 door (loop) | AMBUrbn_CityEuroDaytime_LOOP_01 | Oculus, CC BY 4.0 |
| door.mp3 | 美宜佳 door opening with the entry chime | DOORGlas_GlassDoorOpen_OS_01 mixed with Kenney confirmation_004 | Oculus, CC BY 4.0, and Kenney, CC0 |
| chime.mp3 | Service bell when a task is done | confirmation_004 from Kenney "Interface Sounds" | [Kenney](https://kenney.nl/assets/interface-sounds), CC0 1.0 |
| pay.mp3 | QR payment confirmed at the 美宜佳 till | confirmation_001 from Kenney "Interface Sounds" | [Kenney](https://kenney.nl/assets/interface-sounds), CC0 1.0 |
| music-hotpot.mp3 | Haidilao background music (loop) | "Mellow Cafe Vibe" by John Bartmann | CC0 1.0, via [chosic.com](https://www.chosic.com/) and the [SoundSafari CC0 music corpus](https://github.com/SoundSafari/CC0-1.0-Music) |
| music-store.mp3 | 美宜佳 background music (loop) | "Shopping List" by Komiku (album *Ultra Person Vol. 3*) | CC0 1.0, via [Free Music Archive](https://freemusicarchive.org/music/Komiku/) and the [SoundSafari CC0 music corpus](https://github.com/SoundSafari/CC0-1.0-Music) |

Kenney's sounds are CC0 (public domain); credit is optional and given here anyway.
John Bartmann and Komiku released these tracks under CC0; credit is optional and given here anyway.

## Scene ambience

The per-scene sound (rain, traffic, metro, wok, crowds…) is credited in
[`/audio/scenes/CREDITS.md`](../scenes/CREDITS.md).
