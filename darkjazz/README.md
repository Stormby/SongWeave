# SongWave Dark Jazz

A separate macOS VST3 and standalone MIDI composer. Install the package and open SongWave Dark Jazz on a MIDI track in Ableton Live 12. The built-in ensemble gives immediate synthesized playback. Choose a score setting, select the instruments you want, and click Generate & play. Choose 1–10 minutes. All parts drags a multitrack file containing only the selected instruments, tempo, meter and section markers. Individual drag handles provide stems at the same starting position. Match Live’s tempo to the displayed BPM for the stated duration.

## Five settings

| Setting | References and writing decisions |
|---|---|
| Badalamenti · Fire Walk With Me | The title theme puts trumpet over a slow rhythm section. The instrumental reading of Sycamore Trees uses breath-length phrases inspired by vocal delivery. The Chair informs the darker pauses. Piano thirds and sevenths, optional ninths, bass approaches and soft ride pickups frame a melody that passes between tenor and muted trumpet when both are enabled. |
| Badalamenti · Mystery Score | Heartbreaking, Mulholland Drive main title, Haunting & Heartbreaking, The Chair, Night and Dark Mood Woods are the mood references. A tonic pedal under changing upper notes, closely spaced minor harmony and long holes between solo entries keep the emphasis on register and colour. The recommended ensemble is piano, mallets, pad and drone. |
| Dale Cooper Quartet | Une Cellier and Ta Grenier belong to Parole de Navarre. Irregular reed entrances, isolated mallet replies and an electronic bed reflect the acoustic and processed character of the record. |
| Bohren & der Club of Gore | Prowler, Constant Fear and Im Rauch informed the slow pace, the return of a deliberately composed cell, and the distance between drum strokes. Restrained tenor and bass share the foreground. |
| Johnny Jewel | Windswept – Reprise, Slow Dreams and The Flame informed the choice of a repeating synth-bass pulse, soft evolving harmony and a sparing, late-entering lead. |

These are original generative interpretations of the references. No transcribed melodies, commercial MIDI, samples or recordings are embedded. Generate & play changes both song and melody seeds. Melody takes lets you hear and accept a different melodic idea with the backing in place. The piano roll can display all parts, a single instrument or four bars around a phrase. Toggle any ensemble box to customise the band; Use preset ensemble restores automatic instrument choices when changing settings.

## Kontakt and EZdrummer

| Lane | MIDI channel | Suggested instrument |
|---|---|---|
| Piano | 1 | Felt upright or dark grand. Pedal changes are embedded. |
| Tenor | 2 | 8Dio Studio Tenor Saxophone, Legato articulation, full Kontakt 8. Notes use concert pitch, a central register, short overlaps between connected tones, and gaps for rearticulation. CC1 follows the breath arc. Load the articulation manually. |
| Brass | 3 | Select Muted trumpet for a solo trumpet patch. Choose VALVES ensemble for simultaneous held voicings. Load a sustain-oriented sequence in VALVES. |
| Pad | 4 | Slow strings or soft analogue pad. Assign mod wheel to movement if supported. |
| Drone | 5 | Low bowed or synth drone. Suitable for FRAMES or another Kontakt texture. |
| Mallets | 6 | Soft vibraphone, preferably motor off or slow. |
| Bass | 7 | Upright pizzicato for acoustic settings or rounded synth bass for Johnny Jewel. |
| Drums | 10 | EZdrummer 3, Jazz EZX. Load the complete Brushes Delight or Tight Ambient preset, and choose the corresponding performance in Dark Jazz. Kick 36, snare 38, pedal hat 44 and ride 51 assume standard note assignments. Brushes Delight can add a Full Circle articulation. Enter the note displayed by your active kit under Instruments & routing; a blank field uses taps only. |

Choose Virtual MIDI in the output menu. In Live, enable Track for the named Dark Jazz ports, assign each receiver its matching port and Monitor In, and load the instrument on that receiving track. Kontakt instruments can accept Omni on separate tracks. Use Preview while Live is stopped, or run from Arrangement bar 1. The plug-in does not remotely load sample libraries or mixer presets.

## Sources

- [Fire Walk With Me track-level personnel](https://www.qobuz.com/us-en/album/twin-peaks-fire-walk-with-me-soundtrack-twin-peaks-fire-walk-with-me/0093624501961) and [Badalamenti on the low instrumental colours in Mulholland Drive](https://britishfilm.org.uk/lynch/schap3/).
- [Dale Cooper Quartet on Parole de Navarre](https://www.thedalecooperquartet.com/index.php?Itemid=108&id=5&option=com_content&view=article), [Bohren on slow playing and composed riffs](https://thequietus.com/interviews/bohren-und-der-club-of-gore-interview/), and [Johnny Jewel’s Windswept](https://johnnyjewel.bandcamp.com/album/windswept).
- [8Dio Studio Tenor Saxophone articulations](https://8dio.com/products/studio-tenor-saxophone), [8Dio legato dynamics demonstration](https://www.youtube.com/watch?v=Zs1JN1ZNDQM), [Native Instruments VALVES voice allocation](https://docs.native-instruments.com/online-guides/valves-manual/en/playing-valves.html), and [Jazz EZX brush articulation discussion](https://www.toontrack.com/forums/topic/no-sweeping-brushes-sound/).

## Version 1.1

A new take gives the tenor a four-note head. It states the head, plays a shorter answer, repeats the head, and breathes. The development changes the ending and the return recalls the original contour and timing. In the noir ensemble the tenor states the theme and muted trumpet can answer. Projects saved in 1.0 retain their melody. Generate & play or apply a new Melody take to use the updated writing.

Stop all MIDI stops the preview and releases notes and pedals on Dark Jazz outputs. If Live is playing, the plug-in stays silent until Live stops and starts again. CoreMIDI releases can be sent independently of audio processing. On the VST MIDI bus, releases are delivered in the next available process block. This control affects the generator's outputs. Clips dragged into Live follow Live's own transport.

## Version 1.2

New horn takes default to eight bars (32 beats). In Melody takes choose 16, 24 or 32 beats and audition the full phrase. Each line introduces a gesture, answers it, reaches a higher point and settles back into the harmony. Later phrases reshape the idea. In a duet, tenor and muted trumpet alternate foreground and answering roles; VALVES uses a moving upper melody with chord support on selected attacks. Earlier projects keep their saved notes until you generate or apply a new take or change the phrase length.
