# Scene ambience credits

The per-scene sound in story mode (rain on the rainy street, traffic at the metro exit, trains on the
platform, the wok in the noodle shop…) is made of real recordings from openly licensed collections.
None of it is generated in code. Which scene plays which file is set in `src/lib/story/sceneAmbience.ts`.

Every file was edited for the app: the steadiest stretch of the recording cut into a seamless loop
(the last 2 s cross-faded into the first 2 s), loudness-normalised to −26 LUFS and re-encoded as a
small mono MP3. `scripts/build-scene-audio.sh` rebuilds them all from the original downloads.

## Attribution (CC BY 4.0)

Files marked "Oculus" come from **"Oculus Audio Pack 01" by Oculus VR, LLC**
(https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), downloaded from Meta's
[Meta-open-sound](https://github.com/facebookincubator/Meta-open-sound) repository.
Freesound recordings marked CC BY 4.0 are credited to their authors below.
Changes to all of them: trimmed, looped with a cross-fade, loudness-normalised, re-encoded.

## Files

| File | Used for | Original | Author | Licence |
| --- | --- | --- | --- | --- |
| city-rain.mp3 | Rainy Hangzhou street | RAIN_CityRain_LOOP_01 | Oculus | CC BY 4.0 |
| shanghai-traffic.mp3 | Traffic: metro entrance, pickup points, streets | [Shanghai Traffic Near Peoples Square](https://freesound.org/s/242922/) | timsc | CC0 1.0 |
| city-street.mp3 | Street outside shops, metro exit, breakfast stall, Leshan | [huinan_street_corner.wav](https://freesound.org/s/347021/) (Shanghai) | rasfrecci_w_donna | CC0 1.0 |
| quiet-street.mp3 | Campus, Weigongcun flat window, Zigong | [street quiet square light nearby activity, birds and distant heavy traffic Beijing, China](https://freesound.org/s/452411/) | kyles | CC0 1.0 |
| metro-platform.mp3 | Metro platform | [subway cross platform](https://freesound.org/s/534693/) (Shenzhen) | bodawei | CC0 1.0 |
| metro-hall.mp3 | Ticket hall, transfer concourse, lost & found | [Beijing Subway (China)](https://freesound.org/s/451018/) | EduFigueres | CC0 1.0 |
| airport.mp3 | Baiyun Airport terminal | [Airport 01](https://freesound.org/s/376199/) | LilMati | CC0 1.0 |
| car-interior.mp3 | Inside the DiDi car | [Car Driving Interior](https://freesound.org/s/237374/) | squareal | CC0 1.0 |
| crowd-cn.mp3 | Crowds: concourse, concert exit, forum, conference | [Chinese speaking crowd](https://freesound.org/s/401906/) | Lenguaverde | CC0 1.0 |
| wok.mp3 | Noodle shop, breakfast stall, night market, kitchen | [frying rice on a wok.wav](https://freesound.org/s/679946/) | soundofsong | CC0 1.0 |
| chopping.mp3 | Wang Popo's kitchen, shared-flat kitchen | [cutting peppers chopping board knife](https://freesound.org/s/272220/) | spanrucker | CC0 1.0 |
| teahouse.mp3 | Teahouse by Wenshu Monastery | [China Wenshu temple Chengdu.wav](https://freesound.org/s/478416/) | nikivanmechelen1 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| night-market.mp3 | Fuqin Night Market | [Chinese_New_Year_2009_Betelmouth_Night Market](https://freesound.org/s/66599/) | GaryBard | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| crickets.mp3 | Night scenes (concert station, edit suite) | [china_cricket.aif](https://freesound.org/s/139950/) | nikitralala | CC0 1.0 |
| computer-hum.mp3 | Job board, recruiter chat, edit suite | [room tone small room with computer fans in open enclosure](https://freesound.org/s/455828/) | kyles | CC0 1.0 |
| room-tone.mp3 | Flats, guest room, home desk | AMBHome_RoomTone_LOOP_01 | Oculus | CC BY 4.0 |
| boiler-room.mp3 | Property office & boiler room | AMBInd_RoomToneMachineRoom_LOOP_01 | Oculus | CC BY 4.0 |
| birds.mp3 | Campus, teahouse, Leshan, Zigong | WINDVege_LightWindTreesBirds_LOOP_01 | Oculus | CC BY 4.0 |
| river.mp3 | Leshan old street by the river | WATRFlow_River_LOOP_01 | Oculus | CC BY 4.0 |
| train-arrive.mp3 | Accent: a train pulling into the platform | TRNSbwy_SubwayPassbyEnter_OS_01 (first 18 s, faded) | Oculus | CC BY 4.0 |
| train-doors.mp3 | Accent: train doors closing | TRNDoor_TrainDoorsClose_OS_01 | Oculus | CC BY 4.0 |
| applause.mp3 | Accent: applause as the conference scene opens | [Applause 1.aif](https://freesound.org/s/439896/) (first 9 s, faded) | lchapman1980 | CC0 1.0 |
| horn.mp3 | Accent: a car horn now and then on streets | [Car Horn Beeps.mp3](https://freesound.org/s/254678/) | hsaunier10 | CC0 1.0 |

Scenes also reuse the story sets beside this folder (restaurant room, shop hum, market, café, office);
see `public/audio/story`, `public/audio/market`, `public/audio/luckin` and `public/audio/retail`.
CC0 recordings need no credit; it is given here anyway.
