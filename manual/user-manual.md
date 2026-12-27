---
title: Faden
subtitle: User Manual for Windows
date: Version 0.9.16, December 2026
lang: en-GB
---

# What Faden does

Faden was called Track Catalogue until version 0.9.11; only the name changed.

Faden builds music sets for holotropic breathwork sessions. It's for preparing a
session at home, not for playing live with decks.

You describe the set you want: how long it is, how its intensity rises and falls, and which
songs it may use. The app picks songs from your music, puts them in order, and blends each one
into the next. Then you adjust what you don't like and listen as often as you want. At the end
it makes one continuous audio file and a tracklist, ready to play in the session.

A set comes together in six steps:

1. **Add your music** to the catalogue. The app listens to every song and works out its tempo,
   rhythm, intensity and loudness.
2. **Correct** what the app got wrong, and add your own judgement: how intense a song is, where
   in a set it belongs.
3. **Shape the set**: its length and its intensity curve, such as the classic breathwork arc.
4. **Generate.** The app chooses and orders songs to follow the curve, and works out every
   transition.
5. **Adjust and listen.** Swap, move, pin or remove songs, change transitions, and play the set
   or any part of it.
6. **Export** one audio file with its tracklist.

Everything works with music files on your own computer or drives (MP3, FLAC, WAV, M4A and AIFF). Music from
streaming services can't be used, because it's copy-protected.

# Installing and starting

## Installing

Download it from <https://github.com/hdsjulian/TrackCatalogue-downloads>. There are two ways to
get Faden onto a PC. Both need Windows 10 or 11 on an ordinary (x64) PC.

- **The installer**, `Faden-Setup-0.9.12.exe`. It puts Faden in the Start menu,
  makes set files (`.tcset`) open with it, and can be removed again under **Settings › Apps**.
  It installs for you only and doesn't need an administrator.
- **The folder**, `Faden-Windows-0.9.12.zip`. Unzip it anywhere, for example into
  Documents, and start `Faden.exe`. Nothing is installed.

The app isn't signed, so the first time you start it Windows may say it **protected your PC**.
Click **More info**, then **Run anyway**. This happens only once.

## Language

Faden speaks German when Windows' display language is German, and English otherwise.
This manual uses the English names.

## Where your work is kept

- **Your catalogues and everything the app knows about your songs** (analysis, your ratings,
  corrections and tags) are kept in `%APPDATA%\TrackCatalogue`. That's the folder to back up.
  To open it, type `%APPDATA%\TrackCatalogue` into Explorer's address bar.
- **Sets** are files (`.tcset`) that you save wherever you like.
- **Your music** is never changed, moved or deleted by the app.

Only one copy of Faden runs at a time. If you open a set from Explorer while the app
is running, it opens in the copy that's already there.

# The catalogue

The catalogue window opens when you start the app. It lists your songs with what the analysis
found. Beside the list are the selected song's details.

![The catalogue window](images/catalogue.png)

## Adding music

- **Add Folder…** adds every MP3, FLAC, WAV, M4A and AIFF file in a folder and all its subfolders.
- **Add Songs…** adds the files you choose.
- You can also **drag** files and folders from Explorer onto the window.

Songs already in the catalogue aren't added twice. The app analyses each new song in the
background; the **Status** column shows **Waiting** or **Analysing…**, and the line at the
bottom counts how many are left. You can carry on working meanwhile.

**Look for New Songs** checks the folders you've added for new files since, and adds them. If
songs have disappeared from where they were added, it asks before removing them from the
catalogue.

**Remove** (or the Delete key) takes the selected songs out of the catalogue. The files stay
where they are.

### Songs without tags

Some files have no tags: no artist, title or album inside them. The app then reads the names from
the file and its folders: `Artist - Album\03 Title.wav`, `Artist\Album\03 Title.flac`, and
Bandcamp's `Artist - Album - 03 Title.mp3` all give the artist, the album and the title.

For each folder of such songs, a **Songs Without Tags** window shows what it read. Correct
anything that's wrong, then press **Confirm**; the files themselves aren't changed. **Skip** leaves
the songs as they were read, and **Skip All** does that for every folder still waiting. Ctrl+Z
undoes a confirmation.

A song without an album tag shows its folder's name as its album, in grey: `Artist - Album` gives
"Album", any other folder its whole name. Music, Downloads and the like give none. **Confirm** in
Songs Without Tags, or changing the album, makes it yours, in normal text.

## The columns

| Column | What it shows |
|------|----------------------|
| Title, Artist | From the file's tags, unless you've edited them. |
| Album | From the file's tags, unless you've edited it. Without an album tag, the folder's name, in grey. |
| Time | The song's length. |
| BPM | Its tempo in beats per minute. "–" means it has no steady beat. |
| Rhythm | **Regular** (the tempo holds steady), **Variable** (there's a pulse, but it drifts) or **Free** (no reliable pulse, such as drones or chant). |
| Intensity | From 1 (calmest) to 10 (most intense). A range such as "2–4" is a rating of yours. |
| Direction | Where the song belongs on the set's curve: **Up**, **Steady**, **Down** or **Either**. |
| Vocals | Whether the song has singing or speech: **None**, **Some** or **Throughout**. Empty until you set it. |
| Words | Whether people understand its words: **Understood**, **Not Understood** or **None**. **Unknown** while its language isn't known. Hover over it to see the language. |
| Character | A few words about how it sounds, such as "driving beat, percussive, bright". |
| Tags | Your own words, such as "drumming, chant, heart". |
| Sets | How many saved sets use the song. |
| Loudness | How loud it is, in LUFS. Sets level every song to the same loudness. |
| Format | MP3, FLAC, WAV, AIFF, AAC or ALAC (Apple Lossless, in M4A files), with its quality. |
| Status | What the analysis is doing, or why it failed. |

Values the app worked out itself are shown in grey. Values you've set are in normal text, and
**yours always win**.

Click a column's header to sort by it. Drag rows to put them in an order of your own.

## Listening

Double-click a song to hear it, or select it and press **Play**. **Stop** stops it. The line
at the bottom of the window says what's playing and where.

### Vocals or music alone

Under **Play** in the song details: **Hear:** **Both**, **Vocals** or **Music**. **Vocals** plays
only the singing and speech, **Music** everything else; **Both** is the song as it is. Use it to
check whether a song has vocals, or whether its words can be understood.

- Switching takes a few seconds the first time for each song ("Separating…"), then the song plays
  on from the same place.
- It holds for every song you play, until you switch back. Each time the app starts, it's Both.
- The first time, the app asks to download a model (80 MB). Everything happens on your PC;
  nothing is sent. **Settings** can remove the model.
- It's only for listening: sets, their preview and the export are unchanged.
- The separation isn't perfect: you may still hear the singing faintly in the music.

## Several catalogues

You can keep several catalogues, for example one for all the music on this PC, one for a
particular drive, and one for a selection you're working on. One is open at a time; switch with
the **Catalogue** list in the toolbar. The **▾** button next to it makes a **New Catalogue…**,
and renames or deletes the open one.

A song can be in several catalogues. What the app knows about a song (its analysis, your
ratings, corrections and tags) belongs to the song itself, so it's the same in every catalogue.
It even survives editing the file's tags in another program. Deleting a catalogue deletes only
its list of songs, never the music or what the app knows about it.

A set belongs to the catalogue it was made in, and uses only that catalogue's songs.

To share songs out between catalogues, right-click selected songs: **Copy to Catalogue** puts them
in another catalogue too, and **Move to Catalogue** puts them there and takes them out of this
one. They come with everything you've set. If sets of this catalogue use some of them, the app
names the sets and asks whether to move all, only the others, or none. Undo moves them back.
Afterwards it asks whether to open the other catalogue. Tick **Don't ask me again** to move songs
without that question; Settings turns it on again.

**File › Add Folder Not in Another Catalogue…** adds a folder without the songs another catalogue
has: choose the catalogue (or Any Other Catalogue), then the folder. The app reads each new file
first, so it recognises a song even when the other catalogue has it in another place. Look for
New Songs won't add the files left out; Add Folder… adds them if you want them after all.

## Drives

Songs can live on external drives. When a drive isn't connected, its songs show **Drive not
connected** and can't be played until you plug it in again; the app notices by itself. A set
that needs songs on a drive that isn't connected won't play or export, and tells you which
drive to connect.

If you move or rename a music file on the same drive, the app finds it again.

# Getting the songs right

The app's analysis is a good start, but it can't know what you know about a song. Correcting
it is worth the time: sets are only as good as what the app knows about their songs.

## Automatic values and your own

Every value (rhythm, BPM, intensity, direction and the markers) has an automatic value from the
analysis and, if you set one, your own. Your value always wins, survives re-analysis, and can be
taken back with **Reset to Automatic**.

## The song's details

Select a song to see its details beside the list. **Details** in the toolbar shows or hides
them.

![A song's details](images/song-details.png)

At the top is the song's intensity over time, from night blue (calm) to fire yellow (intense). Click
it to move the play line there, double-click to play from there, or drag the line to move through
the song; **Play**, **−15 s** and **+15 s** control playback. While a set plays this song, the line
shows where the set is in it. Below it:

**Classification**

- **Rhythm**: Automatic, or Regular, Variable or Free.
- **BPM**: type a tempo, or press **Tap** in time with the music several times. **½** and **×2**
  fix a tempo the analysis heard at half or double speed. **Detected** goes back to the tempo
  the analysis found. Your BPM counts everywhere a tempo matters.
- **Moved by half a beat**: tick this when the app's beats fall between the real ones (for
  example on off-beat hi-hats).
- **Fine in a set with a lower maximum**: see "Maximum BPM" under *Making a set*.
- **Intensity**: type a number from 1 to 10, or a range such as `2-4` when a song fits anywhere
  in it. **Confirm** keeps the automatic value as your own rating ("this one is right").
- **Direction**: **Up** songs are only placed on the way up to a peak, **Down** songs only on
  the way down, **Steady** songs on flat stretches; **Either** has no rule.

**Markers**

- **Intro ends** and **Outro starts** mark where the song's main part begins and ends. The app
  finds them itself; correct them by typing a time (m:ss), or press **Now** while the song
  plays there. **↺** goes back to automatic.
- **Use from** and **Use until** mark a part of the song. When a song has a part, every set uses
  only that part, as if it were the whole song. **Use only** offers the parts the analysis
  found (the intro, the song without its intro and outro, the outro, or a section livelier or
  calmer than the rest), and **The Whole Song** clears it. On the chart, the part is bright and
  the rest grey: drag across the chart to mark a part, drag its edges or its middle to change it.
  A click still moves the play line.
- **All Markers to Automatic** clears all four.

**Tags**: your own words about the song, separated by commas.

**Info**: the character words, loudness and pulse strength, and the title, artist and album.
Edit these to correct the file's tags (in the app only; the file isn't changed). **Revert to
File Info** goes back to the file's tags; **Reset to Automatic** clears every value of yours for
the song.

When you change a song's artist or album and other songs from its folder had the same one, the app
asks: "Also change the 4 other songs from “Artist - Album”?" **Change All** changes them too, as
one step for Ctrl+Z; **Only This Song** leaves them. Tick **Don't ask me again** to stop the
question; Settings turns it on again.

**Other Copies**: the same recording in other files, for example an MP3 of a song you also have as
FLAC, or the same file in two folders. The catalogue shows such a song once, as its best copy
(lossless before MP3, then the higher quality); the other copies are listed here with their format
and file name. Sets use the best copy, or the next best when its drive isn't connected, and your
ratings on any copy count for the song. The app recognises copies by how they sound, so different
spellings in the tags don't matter; a radio edit or a remaster stays a song of its own. If two
files aren't the same song after all, **These Are Different Songs** separates them for good.

Fields are kept when you press Enter or leave them.

## Keys

The analysis finds each song's **key**, such as "A minor", for the whole song and for each part
where the music changes. Songs with no clear key, such as drumming or a drone, show "–". The
**Key** column shows it, and the **Key** list in the song's details lets you set your own, or
**No Clear Key**.

When it generates a set, the app prefers neighbours whose keys go together where they overlap.
Keys never outweigh the intensity curve: they only decide between songs that fit about equally
well. In the timeline, a small orange dot by a transition's mark says the keys clash there, and
the transition's close-up names both. Songs always play at their own pitch.

## Level

In a set, every song plays equally loud: the app levels them by measurement. If one still sounds
too loud or too quiet next to the others, play it and drag **Level** in its details: −6 to +6 dB,
in steps of 0.5 dB, and you hear the change at once. Let go and it's kept, for this song in every
set; **↺** sets it back to as levelled. The preview plays songs as loud as a set does, so what you
hear is what the set will do. The level doesn't change a song's intensity. In a set, the song's
line says "level +1.5 dB, set in the catalogue".

## Vocals and words

A song whose words people understand pulls them into their heads. A chant in Sanskrit, humming or a
choir's "aah" doesn't. So each song has two values:

- **Vocals**: whether it has singing or speech: **None**, **Some** or **Throughout**. The analysis
  listens for voices, singing, speech, chant or a choir, second by second, and gives the share of
  seconds with them: a few makes **Some**, most of the song **Throughout**. Songs analysed before
  version 0.8 are listened to once, in the background.
- **Words**: whether people understand its words: **Understood**, **Not Understood** or **None**.

You never pick a language. For songs with vocals, the app looks up the language of the lyrics on
MusicBrainz, a public music database, after the song is analysed. Only its artist and title are
sent. Songs without vocals aren't looked up: their Words are **None**. If the
language is one people understand, Words says **Understood**; any other says **Not Understood**;
a song without lyrics says **None**. Until the language is known, Words says **Unknown**, in light
grey. Automatic values are grey, yours are in normal text, and **yours always win**. A song you've
set to Vocals **None** has no words.

Set both in the song's details, or right-click several songs and choose **Vocals** or **Words**.
**Words › Look Up Language Again**, or **Look Up Again** in the details, asks MusicBrainz again.
The details' **Language** line says what was found, such as "German, from MusicBrainz".

**Listening for the language.** MusicBrainz doesn't know every song. For songs with vocals it
doesn't find, the app offers once to listen on this computer: it downloads a language model of
about 140 MB once (Whisper, from OpenAI, free to use), and then hears the language in each song's
most vocal 30 seconds. Nothing is sent; the songs stay on your computer. The **Language** line then
says, for example, "German, from listening". If Whisper can't tell for sure, it says **Unclear**,
and Words counts as **Not Understood**: if the app can't tell, listeners mostly can't either.
**Words › Detect Language by Listening**, or **Listen** in the details, listens to selected songs
again, and asks to download the model if it isn't there.

**File › Settings** has three settings for this:

- **Look up song languages online**: on unless you switch it off. Off, nothing is sent, and Words
  stays Unknown unless you set it.
- **Language model**: whether the model for listening is downloaded; **Remove** deletes it.
- **Understood languages**: tick the languages your groups understand. English and the language
  of Windows are ticked at first. Changing the list changes every song's Words at once.

A set can leave out songs whose words people understand: see "The set's options" under *Making a
set*.

## Leaving parts out

To leave a stretch of a song out, such as a long silence or a spoken part, click **Leave Out
Parts…** under its intensity in the song's details, and drag across the stretch. Its edges snap to
where the music changes, or to a beat; drag an edge to move it. Click a stretch to select it: **−**
and **+** make its join shorter or longer, **Remove** takes it away. Play the song meanwhile: it
jumps over the stretches with a short crossfade, one beat long, or 2 seconds without a beat.

Then:

- **Edit This Song** keeps the stretches with the song: it leaves them out in every set, the
  preview and exports. The file isn't changed. **Play the Whole Song** brings them back.
- **Save as New Song…** adds a second song, "Title (edited)", with everything you set on this one.
  The app asks whether it should be its own file: **Yes** writes a FLAC (a WAV, for a WAV) next to
  the original, with its title, artist, album and cover; **No** adds a song that plays the original
  file without those parts. The original file is never changed.

## Changing several songs at once

Select several songs (Ctrl+click, Shift+click or Ctrl+A). The details then show **Artist** and
**Album** for all of them: type one and press Enter to set it for every selected song. A field
that says "Several" in grey is left as it is for each song while you leave it empty.

Right-click them for:

- **Rhythm**, **Intensity** and **Direction**, each with its choices.
- **Confirm Intensity**, **Reset to Automatic**, **Markers to Automatic**.
- **Edit Title…**, **Set Artist…**, **Set Album…** and **Revert to File Info**.
- **Re-analyse**.
- **Double BPM**, **Halve BPM** and **Use Detected BPM**.
- **Show in Explorer** and **Remove from Catalogue**.

## Rating intensity with the keyboard

Select one or more songs and press:

- **1** to **9** to rate their intensity, **0** for 10;
- **C** to confirm the automatic intensity as right.

## Teaching the app your sense of intensity

The automatic intensity starts from general rules. The more songs you rate or confirm, the
better it can learn how *you* hear intensity:

1. Rate at least 10 songs, especially ones it gets wrong, and confirm ones it gets right.
2. Press **Re-train** in the toolbar. It shows how many ratings are new, such as "Re-train (12
   new)".

Re-training takes about a second. It keeps the new way of judging intensity only if it matches
your ratings better than the one in use, and tells you either way, with the songs that changed
most. Songs you rated keep your rating. Ctrl+Z undoes a re-training. Each catalogue learns
separately.

The note at the bottom of a song's details says where the catalogue stands, and how many more
ratings it needs.

# Making a set

## Starting a set

Press **New Set** (Ctrl+N). If two or more songs are selected, the new set's **pool** (the songs
it may use) is those songs; otherwise it's the whole catalogue.

**Open Set…** (Ctrl+O) opens a saved set. You can also double-click a `.tcset` file in
Explorer.

## The set window

![A set: the options at the top, the timeline, the running order, and the selected transition's
close-up](images/set.png)

From top to bottom:

- **The options**: the length, Generate, the kind of transitions, the maximum BPM, the tempo
  line, and two choices about songs in other sets.
- **The transport**: Play, −30 s and +30 s, where the set is playing, and the zoom and view
  buttons.
- **The timeline**: the phases, the intensity curve, the songs as silhouettes of their own
  intensity, and the time.
- **The running order**: every song and every transition as a row, with its start, BPM,
  intensity and length.
- **The details** of the selected song or transition.
- **Saving and exporting**, and a line saying what the app did last.

The **pool** is on the left.

## Length and Generate

Set the **Length** as a range in minutes, such as 58 to 62 (the default). **Generate** (Ctrl+G)
chooses songs from the pool to fill a length in that range, following the curve, and arranges
the transitions.

A new set first asks **How Should This Set Be Made?**, with the settings that shape what Generate
picks: the length, long songs in several parts, cutting songs to follow the curve, the maximum BPM,
keys, understood words, the group and songs from other sets. Change what you like, or just press
Enter to generate. **All Options…** keeps your choices and opens the set's options instead. Tick
**Use for new sets** and every new set starts with these choices, all but the group; **Reset New
Sets to Standard** in Settings goes back.

- **Generate** keeps the songs you've pinned or placed by hand, and fills the time around them.
- **Generate Again** (Ctrl+Shift+G) tries a different set: it chooses afresh. Your settings for
  a transition come back wherever the same two songs meet again.
- **Set › Generate with Settings…** asks about the settings again, then generates.

If the pool can't fill the length, the app says so. Sets can be up to 4 hours long.

There's no separate "compile" step: whenever you change something, the set is arranged again
at once, and what you hear is always the current set.

### Regenerating part of a set

To redo a stretch of the set without touching the rest:

- In the timeline, click a song, then Shift-click another: the songs between them are selected as
  one run, outlined together. The line under the set says how many songs, where the run starts and
  ends, and how long it is.
- **Regenerate These Songs**, at the end of that line or in the right-click menu of a song in the
  run, chooses them again as Generate would: the curve, the set's options and the phases' rules all
  apply. The songs before and after the run stay, and so do pinned songs inside it.
- The new part takes the same time within 30 seconds; the line says by how much, such as
  "Regenerated 4 songs · +0:12". The songs it replaces come back only where nothing else fits.
- Press it again for another choice; Ctrl+Z goes back one press at a time.
- **Regenerate This Song**, in a song's right-click menu in the timeline, does the same for one
  song: it may become one or more songs of about its length.
- **Regenerate This Phase**, in a phase's right-click menu, does it for the songs whose middle is
  in the phase.

Not while a set is live: **Change** in the live window is the way then.

## The intensity curve

The curve says how intense the set should be from start to end. It's drawn as a landscape,
with the intensity (1 to 10) on the left. The songs' silhouettes below it show how well they
follow it.

- **Drag** a point to move it.
- **Click** the line to add a point (or press and drag).
- **Double-click** a point, or select it and press Delete, to remove it.
- **Right-click** for the same.
- **Curve ▾** offers ready-made shapes: **Breathwork Arc** (the default), **Long Build**, **Two
  Peaks** and **Gentle Wave**.

The curve is relative to the set's length, so the same shape fits a one-hour or a three-hour
set.

The app reads the curve in three kinds of stretches: **up** (into a peak), **down** (after a
peak), and **flat**. That's where a song's **Direction** matters.

## Phases

The strip above the curve names the stretches of the set. New sets start with the four phases
of the classic arc: **Evocative**, **Breakthrough**, **Heart** and **Meditative**.

- Drag the line between two phases to move it.
- Double-click a phase's name for its **Phase Rules**, where you can rename it too.
- Right-click for **Phase Rules…**, **Add Phase Here**, **Rename** and **Remove Phase**. When the
  set's **Understood Words** is **Per Phase**, the menu also has **Leave Out Understood Words**.

The lines between phases are tied to the curve: when you drag one of the curve's points, the
phases around it move along, so a phase stays with its part of the curve.

Phases are labels for you until you give them rules (below). A phase that leaves out understood
words has a small struck-through "Aa" after its name; a phase with rules lists them after its
name, in purple. Phases are shown while the set plays, and in the live window.

### Phase rules

Each phase can say which songs may play in it, and how they play. Every rule starts at **Any** or
**As the Set**, and a new set has none. **OK** keeps the changes, as one step to undo.

Which songs:

- **Vocals**: **Any**, **No Understood Words**, or **No Vocals**: no singing or speech at all, as
  the catalogue's Vocals column says, your corrections included.
- **Room to talk**: no vocals in the phase's first 1 to 5 minutes, crossfades included, while you
  guide the room. A song with a long instrumental opening can start the phase.
- **Beat**: **Any**, **Steady Beat** or **No Steady Beat**.
- **Tempo**: from … to … BPM, either end left empty. A song without a steady beat keeps any range.
- **Only tagged** and **Never tagged**: tags, separated by commas. The note at the foot lists the
  pool's tags.
- **Songs**: **Any**, **Fresh** or **Familiar**. With a group, fresh is a song the group hasn't had
  within the time Settings gives, and familiar one from the group's earlier sets; without a group,
  fresh is a song no other saved set uses, and familiar one another set uses.
- **One song per artist**.

How they play:

- **Whole songs**: not cut to follow the curve, no other part of the song coming back, no loop
  repeated, not starting after the intro.
- **No loops**: no loop repeated here.
- **Transitions**, **Crossfades**, **Fade shape** and **Keys**: this phase's own, or **As the
  Set**. A transition follows the phase of the song coming in.

A song is in every phase it touches, crossfades included; for how songs play, it belongs to the
phase where its middle is. The note at the foot says how many pool songs keep the rules.

Generate keeps the rules, and so do Prolong, Shorten and the other live changes. Where too few
songs keep them, Generate says which phase ran short; where none do, it says so before generating
and leaves the set as it is. A song you place by hand against a rule stays: it gets a purple
warning sign, its title says which rule, and the line under the set lists it. Templates keep the
rules.

## Templates

A set's shape can be kept as a **template**: its curve, phases, length, tempo line, maximum BPM,
kind of transition, crossfade length and understood words, but not its songs.

- **Curve ▾ › Save as Template…** saves the set's shape under a name. The same name replaces a
  template.
- The templates are listed in **Curve ▾**, under the presets: choose one to give the open set
  its shape.
- In the catalogue, the **▾** beside **New Set** starts a new set from a template.
- **Curve ▾ › Manage Templates** has **Export…** (a file to pass on), **Import…** and
  **Delete…** for each.

## The set's options

**Options ▾** holds a few choices for the whole set:

- **Starts At…**: when the session is planned to start, such as 10:15. The timeline's time axis
  and the running order then show clock times as well, such as "0:30 · 10:45". Leave it empty
  for none.
- **Group**: who the set is for, such as "Tuesday Group". Generate then prefers songs the
  group's other saved sets don't use, the more recently they were saved the more. **Settings**
  says when such a song is fresh again: after 4 weeks, 8 weeks, 3 months, or never. The pool's
  Notes say "Tuesday Group had it 3 weeks ago".
- **Pre Loop** and **Post Loop**: songs from the pool that play round again before and after
  the set (see Live play). Tick the songs in each menu.
- **Plan in Minutes**: each phase gets a length in minutes, and the set's length is their sum.
  **Phase Minutes…** asks for them in one line, such as "15, 20, 15, 10". The curve keeps its
  shape inside each phase, squeezed or stretched, and the set may come out up to 5 minutes
  shorter or longer. While it's on, the length fields only show the result.
- **Key Fit**: how much Generate cares that neighbouring songs' keys fit where they overlap: the
  same key, its relative, or one step on the circle of fifths. **Off** ignores keys; **Some** is the
  default; **Strong** weighs a clash five times as much; **Must Fit** never lets clashing keys follow
  each other. Songs without a clear key fit anything.
- **Understood Words**: whether Generate uses songs whose words people understand (see "Vocals
  and words" under *Getting the songs right*):
  - **Include**: it uses them like any other.
  - **Exclude**: it leaves them out of the whole set, transitions included.
  - **Per Phase**: it leaves them out in the phases you choose: right-click a phase in the strip
    above the curve and choose **Leave Out Understood Words**.
- **Cut Songs to Follow the Curve**: Generate may end a song early, or start it later, where its
  music changes and the curve has moved a point or more away from it. It may also leave out intros
  and outros where the set fits the curve better. On in new sets. **Play Uncut** in a song's
  details plays it whole again.
- **Shortest Time a Cut Song Plays Alone**: 30 s, 60 s, 90 s (the default), 2 min or 3 min. A cut
  song plays on its own for at least this long, between the crossfades into and out of it. Generate
  cuts a song only where it's long enough for that and two usual crossfades: at least 2:30 for
  90 s. Where those crossfades would take more, they're shorter. Whole songs keep their crossfades.
- **Use Long Songs in Several Parts**: Generate may play a long song whole, only its best part, or
  several parts at different places in the set, wherever each fits the curve. Of a 15-minute song
  that is calm, then wild, then calm again, the wild part may play at the set's peak and a calm one
  at its end. Only songs whose intensity clearly changes are split, where their music changes; a
  long song at one level stays whole. The parts needn't come in the song's order, but two never
  follow each other directly, and no stretch plays twice. On in new sets, off in sets you made
  before.
- **Long Songs: From**: how long a song has to be, from 6 to 20 minutes; 10 is the default.
- **Parts of a Long Song at Most**: 1, 2, 3 (the default) or no limit. With 1, a long song plays at
  one place only, whole or its best part.

  A song's details say which part plays, such as "Part 2 of 3 of a long song"; **Play Uncut** plays
  the whole song there. A long song you've pinned doesn't come back with other parts.

  Songs you've pinned stay where they are. Songs whose words aren't known yet may be used: after
  you choose, the status line says how many such songs the pool has. Prolong, Shorten and Change
  the Set keep to the same rule while the set plays. If the pool can't fill the set without them,
  Generate says where they were left out.

## Maximum BPM

**Maximum BPM** sets the fastest tempo the set should have; leave it empty for no limit. A song
over the maximum isn't slowed down. Generate leaves it out, unless you've required it or placed
it yourself, and then it's marked red with **too fast** and its tempo.

A song's BPM is the one shown in the catalogue, including your corrections: a drum track
detected at 220 BPM counts as too fast for a 130 maximum until you halve it.

If a song is fine anyway, tick **Fine in a set with a lower maximum** in its details, or choose
**It's Fine, Include It** in the pool. That applies to the song in every set.

## The tempo line

![The tempo line, being edited with Tempo switched on](images/tempo-line.png)

The tempo line is an optional guide for the songs' tempos across the set, drawn dashed over the
curve with a BPM scale on the right. Tick **Tempo line from** and set its range, for example 80
to 128 BPM.

At first it **follows the intensity curve**: it has the curve's shape, stretched over that
range. To give it a shape of its own, press **Tempo** and drag the tempo line's points, as with
the curve; **Follow Intensity** links it to the curve again.

The tempo line only guides which songs are chosen, gently: when it and the intensity curve
disagree, intensity wins. It never speeds up or slows down a song. Songs without a steady beat
ignore it.

## Songs in other sets

- **Prefer songs not used in other sets** (on for new sets): songs already in other saved sets
  are used only where they fit clearly better than the others. Songs you've required or placed
  yourself are always used.
- **In production**: tick this while you're still working on a set, so its songs don't count as
  used in your other sets.

The catalogue's **Sets** column, the pool and a song's details show which other sets use a song.

## The pool

![The pool, left, and a song selected in the set, with the songs that would fit its place](images/pool.png)

The pool lists the songs this set may use. To see long titles, drag the edge between the pool and
the set to the right; the pool keeps that width in every set. The first column shows each song's rule:

| Mark | Meaning |
|----|------------------------|
| ✔ | **Required**: it must be in the set somewhere. |
| ✗ | **Excluded**: it's never chosen. |
| · | It's in the set now. |
| (none) | **Allowed**: it may be chosen. |

The **Notes** column says what else matters: where in the set the song belongs (such as
"@2–4"), **too fast** for the maximum BPM, **also in** other sets, or a part of the song only.

- **Space** requires the selected songs, or makes them optional again.
- **Delete** takes them out of the pool.
- **Double-click** plays a song.
- **Right-click** for:
  - **Use**: Allowed, Required or Excluded.
  - **Position in Set…**: where in the set the song belongs, in tenths of the set. 1 is the
    first tenth and 10 the last; "2-4" means 10 to 40 % of the way through. Leave it empty to
    let intensity and direction decide.
  - **It's Fine, Include It**, for a song over the maximum BPM.
  - **Add to End of Set** and **Place After the Selected Song**.
  - **Remove from Pool**.
- **Pool ▾** at the bottom: **Add Whole Catalogue**, **Add the Songs Selected in the Catalogue**,
  **Remove Selected from Pool** and **Uncheck All Required**.

**Required** means "somewhere in this set". To keep a song exactly where it is, **pin** it
instead (see below).

**Repeats** (right-click) says whether Generate may use a song more than once. **As the Set**, the
default, leaves it to **Use Long Songs in Several Parts** in the set's options; **Once** keeps the
song to one place whatever the set says. The other two bring it back each time with another of its
parts, however long it is: the intro, the middle, the outro, or a section that stands out. **Other
Parts** plays each part at most once; **Middle Again Too** lets the middle come back as well. Two parts of a song never
follow each other directly. The Notes show "↻" with the choice. Dropping such a song on the
timeline when it's already in the set adds its next part.

When choosing songs, Generate also never puts more than two songs by the same artist in a row.

## Reading the timeline

- **The songs** are drawn as silhouettes of their own intensity, tapering into each other where
  they overlap. Click one to select it.
- **The transitions** are the marks between songs: a metronome where the beats are matched, a
  cross where the songs simply crossfade. Click one to select it.
- **A red dot** marks a song over the maximum BPM.
- **A hatched band** under the songs shows where fewer than four pool songs fit the curve
  ("Only 2 songs fit here", "No song fits here"). Add songs that would fit there, or change the
  curve.
- **The play line**: always there, also at 0:00, with its handle on the time axis. Click the time
  axis to move it there; playing or paused, the set stays as it was. Drag the line, or along the
  axis, to move through the set. Double-click the axis to play from there.
- **Zoomed in**, the timeline follows the line while the set plays. Scroll or zoom, and it stops
  following; **Follow** at the curve's top right, or Play, starts it again.

**← and →** step through the songs and transitions. **Double-click** a song to play from there.

**Zoom** with **−**, **+** and **Fit**, or Ctrl and the scroll wheel. Scroll along the set with
the scroll wheel or the scroll bar.

## Chart layers

The small buttons at the left, just above the songs, choose what the songs show. Each switches on
or off by itself, in any mix:

- **Intensity:** the song's intensity, as before. On by itself at first.
- **Waveform:** the song's loudness peaks, ten a second. Over Intensity it's an outline; alone, it's
  filled. Songs analysed before version 0.8 show their coarser loudness until their waveform is
  measured, once, in the background.
- **Vocals:** the stretches with singing or speech, lightly shaded.
- **Volume:** the set's volume line (below).

**Alt+1** to **Alt+4** switch them, also in the catalogue's **View** menu; **Alt+0** switches the
first three on, or back to Intensity alone. The choice counts for every chart (the timeline, the
part of a song in the set, the transition close-up and the song's chart in the catalogue) and is
kept.

## The set's volume line

**Volume** (Alt+4) shows a line across the songs: the set's volume, at 0 dB until you change it.
Click it to add a point, drag a point up or down (from −24 dB to +12 dB), and double-click it to
take it away. A point dragged near 0 dB snaps to it. The small diamond between two points bends
the line: faster first, or slower first. The line stays at its time in the set whatever songs play
there, and it's applied before the limiter, so louder never clips. Once it has points, the line is
always shown. Prolong, Shorten and Change the Set move it with the set. **Options › Reset Volume**
takes all the points away.

## A song in the set

![A song selected in the set](images/song-in-set.png)

The details under the timeline go through the set one item at a time: the bar under them, Shift
and the scroll wheel, or a sideways scroll, steps from song to transition to song, and selects
what it shows. While the set plays, the details follow what's playing, the transition while two
songs overlap. Once you step yourself they stop following; **Follow**, or selecting in the
timeline, brings it back.

Select a song, in the timeline or the running order, to see:

- **The part that plays**, drawn over the whole song with its fades. Drag its edges, or the grip
  on its top edge to move the whole part. This changes the song's part in every set, as its
  markers do, and the song plays what you dragged here at once. That holds for the last song too,
  which the set otherwise ends early so it fits its length: the set gets longer instead.
- **Leaving out a stretch, in this set only.** Drag across the part to mark a stretch, such as a
  quiet middle, then press **Leave Out** (or Delete). The song gets shorter here and the songs
  after it move earlier; other sets and the catalogue keep it whole. The app joins the two sides
  the way that suits that part of the song best: at the sections, in whole phrases, in whole bars,
  or as you marked it. Under the chart you can pick another way, **Hear the Join**, make the
  crossfade shorter or longer with **−** and **+**, or **Put Back** the stretch. With several
  stretches, click one in the chart to choose it. Without a mark, Delete removes the song, as
  before.
- **Would fit here**: the pool songs that would fit this place best. Choose one and press **Swap
  In** to put it in this song's place.
- **Pinned**: keeps the song where it is when you generate.
- **◀ Earlier** and **Later ▶** (or Alt+↑ and Alt+↓) move it in the running order.
- **After the intro**, where the song has one: the set leaves out its intro.
- **Remove from Set**.

The line at the bottom says the song's BPM and intensity, and how much it was made louder or
quieter to match the others.

## Building a set by hand

You don't have to generate. Drag songs from the pool onto the timeline: they're placed where
you let go. Drag songs along the timeline to change the order. Songs you place or move by hand
are pinned, so Generate keeps them, and fills only the time that's left.

To bring songs from the catalogue into the set's pool, select them in the catalogue and choose
**Pool ▾ › Add the Songs Selected in the Catalogue**.

# Transitions

Every song blends into the next; there are no hard cuts or silences. Each blend is a
transition, and each can be chosen and adjusted on its own.

## The kinds of transition

| Kind | What you hear |
|------|----------------------|
| **Crossfade** | One song fades out while the next fades in. Works with any music. |
| **Beatmatched Blend** | A crossfade with the two songs' beats locked together. |
| **Bass Swap** | Beatmatched, and only one song has the bass at a time. The incoming song comes in without its bass, and the bass changes over on one beat, the swap point. |
| **EQ Blend** | Beatmatched, and the gentlest handover: first the highs change over, then the mids, then the bass. |
| **Filter Sweep** | A rising filter thins the outgoing song until only air is left (**Out**), opens up the incoming one (**In**), or does both (**Both**). Beatmatched where it can be. |
| **Automatic** | The set's standard kind, shown in brackets, such as "Automatic (Bass Swap)". |

The kinds that match beats need two songs with steady beats at tempos close enough to meet.
Where they can't, the transition falls back to a crossfade, and its details say why.

## Choosing the kind

- **File › Settings** (Ctrl+,), or **Transitions in new sets** in the catalogue window: the kind
  every new set starts with. It starts as Recommended (below).
- **Transitions** in the set window: the set's standard, used by every transition still on
  Automatic.
- **Transition** in a transition's details: that one transition's own kind.

## Recommended transitions

The app recommends a kind for every transition, from what its two songs are like where they
meet: the end of the one and the start of the other. Nine criteria count, each with a number:

| | Criterion | Points to |
|---|---|---|
| 1 | No beat in either | Crossfade |
| 2 | Tempos too far apart to meet | Crossfade |
| 3 | Keys clash | Filter Sweep Out |
| 4 | A beat starts: only the incoming song has one | Filter Sweep In |
| 5 | A beat ends: only the outgoing song has one | Filter Sweep Out |
| 6 | Strong bass in both | Bass Swap |
| 7 | Vocals in both | EQ Blend |
| 8 | Intensity rises a lot, by 2 or more | Filter Sweep In |
| 9 | Intensity drops a lot, by 2 or more | Filter Sweep Out |

The kind most criteria point to is recommended, and they are its reasons: "Recommended: Filter
Sweep In, because of 4 (a beat starts) and 8 (intensity rises a lot)". Where none holds, both
songs have a beat and their tempos meet: a beatmatched blend.

- **Recommended** is a standard like the kinds, in Settings, for the set and for a phase. Every
  transition on Automatic then takes its recommended kind. New sets start with it.
- A transition's details say what's recommended and why. **Use Recommended** gives it that kind,
  as if you had chosen it.
- **Options ▾ › Transitions…** lists every transition: its kind now, the recommended one and the
  criteria's numbers. **Use** gives the selected one its recommended kind; **Use Recommended for
  All** makes Recommended the set's standard. Transitions you set yourself keep their kind.

## Crossfade length

The app makes each crossfade about as long as the incoming song's intro, between 15 seconds and
3 minutes. Without an intro, it's 30 seconds between two songs with a beat, and a minute if
either has none. It's never more than half of either song.

**Crossfades** in the set window makes all of them **Shorter**, **Normal**, **Longer** or **Much
Longer** (up to twice as long). Longer crossfades mean more songs in the same time.

## Fade shapes

A crossfade or a beatmatched blend fades in one of four shapes:

- **Even:** one song sinks as the other rises.
- **Smooth:** both hold longer, then cross quickly in the middle.
- **Slow Out:** the old song lingers and the new one comes in early.
- **Slow In:** the old song leaves early and the new one creeps in.

On **Automatic**, the app picks by the music: Smooth between two songs without a beat, Slow Out
where the set climbs, Slow In where it falls, and Even otherwise. **Options › Fade Shape** sets
one shape for the whole set; **Fade** in a transition's settings sets one for that transition.
Bass swaps, EQ blends and filter sweeps keep their own curves.

**Options › End with a Fade** lets the last song fade to silence, over 10 seconds to 2 minutes
(**End Fade Length**), in a shape of its own (**End Fade Shape**).

### Drawn fades

For a fade no shape gives, choose **Drawn** at the end of a transition's **Fade** list. For a bass
swap, EQ blend or filter sweep, press **Draw Volume** at the top right of its close-up instead. Two
lines appear over the overlap, the outgoing song's and the incoming song's volume, full at the top.
They start as the shape the transition had. Click a line to add a point, drag points anywhere in
the overlap, and double-click one to remove it; the small diamond between two points bends the
stretch. The ends stay where the overlap starts and ends, and a longer or shorter overlap stretches
the drawing. Over a bass swap, EQ blend or filter sweep the lines are the volume, on top of the
band curves. Choosing a shape again, or **Reset to Shape** in the close-up, goes back. The drawing
belongs to the transition, like its other settings: it comes back when the same song follows the
same song again.

## Beatmatching

When two songs' beats are matched, they **meet halfway**. Say one song is at 118 BPM and the
next at 122: the first slowly speeds up to 120, both play at 120 while they overlap, and the
second then slowly returns to its own 122. Each song is changed by at most 4 %, so songs up to
about 8 % apart can meet. **Outside transitions, every song plays exactly as recorded.**

The details show the tempos, such as "118.0 → 120.0 BPM over 0:30, then 120.0 → 122.0 BPM over
0:15".

## A transition close up

![A transition selected: its close-up and controls](images/transition.png)

Select a transition (click its mark, or its row) to see it close up: the outgoing song above,
the incoming one below, each drawn as the waveform of what plays, with the overlap shaded and the
tempo changes lighter. A **bass** mark shows the swap point; an EQ blend also shows **highs** and
**mids**.

- **Drag the overlap's edges** to make it longer or shorter: by whole beats when the beats are
  matched, by seconds otherwise.
- **Click** to move the play line there, **double-click** to play from there, or drag to move
  through the transition.

Below it:

- **Transition**: the kind of this transition.
- **Swap ◀ ▶**: moves the swap point a beat earlier or later (Bass Swap and EQ Blend). For a
  Filter Sweep, **Sweep** chooses Out, In or Both instead.
- **Length**: **−5 s**, **+5 s**, and **Automatic** to go back to the automatic length.
- **Beats ◀ ▶**: moves the incoming song a beat earlier or later against the outgoing one, if
  the beats aren't quite aligned.
- **Play Transition**: plays from 15 seconds before the overlap. While it plays, the button says
  **Pause Transition**.
- **Play from the Ramp**: plays from where the tempo starts changing.
- **Reset to Automatic**: undoes all your changes to this transition.

A transition's settings belong to its two songs. They're kept when you generate again or move
songs, and come back whenever the same two songs meet again.

# Listening to a set

- **Play** (or Space) plays the set from where it is; press again to pause.
- **−30 s** and **+30 s** skip back and forward.
- **Double-click** a song in the timeline, or the time axis, to play from there. A click on the
  time axis only moves the play line. In a selected song's chart, the line shows where the set is
  while it's in that song: click there to move it, double-click to play from there.
- One thing plays at a time: playing a set pauses a song playing in the catalogue, and the other
  way round. During a live session the catalogue stays silent, so only the set plays.
- The line beside the buttons says where the set is, which song is playing, and when the next
  one starts.

What you hear is exactly what the export will be, with every transition and every song levelled
to the same loudness.

## Live play

![The live window](images/session.png)

**Go Live** opens the live window for the session room: large, dark and calm, with a red **LIVE**
badge. It opens **ready but silent**: it checks that the drives are connected and the backup has
started, and the room hears nothing until you press the big red **Start** (or Space). The set then
plays from the beginning.

It shows the phase and how long until the next ("HEART · 12:30 LEFT"), the time in the set and
when it will really end, the song playing and the next, the set's shape with a red playhead, and
the time now.

- **Space** plays and pauses; **−15 s** and **+15 s** (or ← and →) skip.
- **Talk** (T) dips the music so you can speak, and brings it back.
- **Fade Out** (F) fades to silence over a few seconds and pauses; again, it fades back in.
- **+5**, **+10** and **+20 min** add songs after the one playing, at once; **Next Song** hands over
  to the next song within about 20 seconds. Both can be undone until they're heard.
- **Change…** opens Prolong, Shorten, Wrap Up Phase and Change the Set, with an overview first
  (see below).
- **Show Set** shows the set window. While live, the set is locked under a red bar; **Back to
  Live** returns.
- **End Session** (or closing the window) asks first, then stops the music and unlocks the set.
- **Full Screen** (or F11) fills the screen; Esc leaves it, and does nothing else here.

Only one set can be live at a time. The set window's play button says **Preview**: it plays the
set for you, while Go Live plays it for the room.

### Pre and post loops

When the set has a **Pre Loop** (Options ▾), **Pre Loop** appears before Start: its songs play in
turn and round again while everyone settles. **Start** fades it under the set's first song.
A **Post Loop** fades in over the set's last 20 seconds and plays on until **Stop the Post Loop**,
which fades it out over 10 seconds. Neither counts in the set's length or its export.

# Changing a set while it plays

Sometimes the room needs something else than you planned: more time at this level, an earlier
end, or the next phase sooner. **Change** in the live window does that while the music plays.

![Change: the overview of a change, before you confirm it](images/session-change.png)

## Prolong, Shorten, Wrap Up Phase

- **Prolong** stays at the current level for longer: songs are added after the song playing, for
  10, 20 or 30 minutes or any number of minutes you choose. The rest of the set follows, later.
  Songs come from the set's pool first; if too few fit, from the whole catalogue.
- **Shorten** takes songs from the end of the phase you're in, and from later phases if that isn't
  enough. The song playing finishes; each later phase keeps a song, and the last song stays.
- **Wrap Up Phase** ends the phase you're in: within about a minute, at a good point in the song
  playing, a longer transition leads into the first song of the next phase.

## Checking a change before the room hears it

Each change first shows an **overview**: when it will be heard (as a clock time), when the set will
end, and which songs come in and which go. Only **Confirm** makes the change. **Back** and **Cancel**
leave the set as it is.

After you confirm, a line above the play button says what you changed and how long until it's
heard, with **Undo**. Undo works until the change starts playing.

The set you prepared never changes: the session plays a copy with your changes.

## Listening first

With headphones or a second sound output, you can hear a change before the room does.

1. Choose the output in **File › Settings › Preview output** (not the one the room hears).
2. In a change's overview, click **Listen on the Preview Output**. It plays the change from 15
   seconds before it, on that output, while the room hears the set as it is.

## Change the Set

**Change the Set** opens the set window on the set as it plays, while the music goes on. A bar
at the top says **Adjusting the running set**.

- What has played and the song playing are **locked** and dimmed; everything after them can be
  changed: the curve, the phases, the songs.
- **−** and **+** in the bar make the set end 5 minutes sooner or later.
- **Preset for the Rest** lets the rest of the set follow one of the curve presets. It shows the
  preset with a suggested point where the session is now; click elsewhere to choose another.
- The room keeps hearing the set as it was until you click **Adjust Running Set**. That shows the
  overview in the live window, where you confirm it. **Cancel** drops your changes.

A change to the curve's shape takes over at a good point within about a minute, with a longer
transition.

## What is kept after a session

When a session with changes ends (you click **Done**), the app saves the set as it was played next
to the prepared set, for example "Tuesday Group – as played 20 Nov", with a FLAC and its tracklist.
For a set you never saved, they go to your Music folder. A session without changes saves nothing
extra.

If some songs can't be read then, for example because their drive isn't connected, the app names
them. **Yes** keeps the FLAC anyway, silent where they are; **No** keeps the set and its tracklists
now, and the FLAC for the next start, once the songs can be read again. If what was played can't be
saved at all, the next start offers to keep it.

## If the app or the computer stops during a session

- While a session runs, the app keeps a **backup** of the set as it plays in your Downloads folder,
  "TrackCatalogue session backup.wav". The live window says how far it's ready. As a last resort,
  play it in any player from the time where the session was.
- The next time you start Faden, it offers **Continue Session**. It opens the set with
  your changes and plays from where the music stopped, fading in.

## Settings for sessions

**File › Settings** has two settings for sessions:

- **Warn when a live change leaves the length range**: the overview then says when a change takes
  the set outside the length you set for it. You can still confirm.
- **Preview output**: the sound output for listening first.

# Saving and exporting

## Saving

**Save…** (Ctrl+S) saves the set as a `.tcset` file; **File › Save As…** (Ctrl+Shift+S) saves a
copy under a new name. The window's title says **(not saved)** while there are changes, and the
app asks before closing a set with unsaved changes.

A set file refers to the songs in your catalogue; it doesn't contain the music. If a song's file
is missing, the set still opens, and that song is silent.

## Exporting

**Export…** (Ctrl+E) makes the set into one audio file, in the format chosen in the list next
to it, and asks where to save it:

| Format | For |
|-----------|-----------|
| WAV, 16-bit (CD quality) | Any player; large files. |
| WAV, 24-bit | The best quality; the largest files. |
| FLAC (lossless, 24-bit) | The best quality in about half the size of WAV. |
| AAC, 192 kbps | Phones, laptops and sharing; small files. |
| MP3, 320 kbps | Any player, also old ones and websites that only take MP3. |

A **tracklist** is saved next to it, as text and as a spreadsheet (CSV): each song's start time,
artist and title. A song's start time is the middle of the transition into it.

**Stop** stops an export that's running. When it's done, **Show in Explorer** shows the files.

**Quick Export** (Ctrl+Shift+E) skips every question: it saves the set as AAC at 192 kbps,
with its tracklist as text, straight into your Downloads folder. It never overwrites an earlier
one: the next gets a number. A three-hour set is about 260 MB.

## Loudness

Every song is brought to the same loudness (−16 LUFS), raised or lowered by at most 12 dB, and
a limiter keeps the loudest moments from distorting. A quiet recording that's raised a lot also
raises its background noise; a song's details say how much it was raised or lowered.

# The box

A Faden Box is a small Raspberry Pi computer that plays sets by the speakers, controlled from a
phone, with no laptop in the room.

## Setting up a box

**File › Set Up a Box…** in the catalogue window writes everything a box needs onto an SD card.

1. Put the SD card into the PC, or into a card reader.
2. In **File › Set Up a Box…**, answer three questions:
   - **The box's name.** Faden suggests one from your name. The box uses it on the network and as
     the name of its own Wi-Fi, so it can't be very long.
   - **Your home Wi-Fi.** The Wi-Fi this PC is on is filled in, if Windows lets apps see it
     (Settings › Privacy & security › Location). **Fill In from This PC** takes the password Windows
     saved for it; Windows may ask first whether Faden may make changes, then click **Yes**. Or type
     both. A password left empty is the one Windows saved for that Wi-Fi; if there's none, Faden
     says so before it changes anything on the card. The box needs a 2.4 GHz Wi-Fi; most home
     Wi-Fis have one.
   - **The SD card.** Only cards and USB sticks of 8 to 512 GB are offered, never the PC's own disk.
     Each shows its drive letters and their names, so you can tell which is which.
3. Click **Set Up Box** and confirm: everything on the card is erased. Windows asks whether Faden
   may make changes to this device: click **Yes**. The first time, Faden downloads the card image
   (about 570 MB) and keeps it for next time. Writing and checking the card take a few minutes.
4. If Windows offers to format the card meanwhile, click **Cancel**: Windows can't read the box's
   part of the card.
5. When Faden says the card is ready, take it out, put it in the box, connect the speakers and
   switch the box on. In about two minutes it chimes: rising when it has joined your Wi-Fi, falling
   when it couldn't and opened its own Wi-Fi instead. The window says when the box is on your Wi-Fi.

If the box hasn't been seen after five minutes, check that it's switched on, that your Wi-Fi has
2.4 GHz, that the password was right, and that the power supply is strong enough (2.5 A). A card
can be set up again at any time; that erases what the box had on it.

## Sending a set to a box

**File › Send to Box…** in a set window sends the set to a box, over the network or on a USB stick.

- **Extra music per phase:** songs from the set's pool that fit each phase, for More Time, Prolong
  and a longer phase on the box, which has no catalogue of its own. The window says how much
  fits each phase, how many songs go and about how big they are.
- **Boxes on this network:** a box shows here when this PC is on its Wi-Fi, or both are on the same
  one. Choose it and click **Send**. Each song goes once, as FLAC; songs already on the box aren't
  sent again. A box that's playing a live session takes the set afterwards.
- **USB Stick…** writes the set into a folder named "Track Catalogue Box" on the stick you choose.
  Plug the stick into the box when no session is live; the phone shows what arrived.
- **The box's Wi-Fi** goes with the set if you fill it in: a Wi-Fi the box should join when it's in
  reach, such as your studio's, and a new password for its own Wi-Fi (at least 8 characters). Left
  empty, the box keeps what it has.
- **Make Reset Stick…** writes a stick that makes a box forget every phone: for a lost phone, or a
  box lent to someone else. The next phone to connect owns the box.

A set the box played with live changes comes back with the next send, from the box or from the
stick, and is kept next to the set's file as a session's is: as a set of its own, with a FLAC and
its tracklist.

Every song the set plays must be in the catalogue: a song that's gone is named, and the set isn't
sent until it's back or out of the set.

# Undo

Ctrl+Z undoes, and Ctrl+Y (or Ctrl+Shift+Z) redoes, every change: in the catalogue (ratings,
corrections, removing songs, re-training) and in a set (the curve, songs, transitions).

# Keyboard shortcuts

**Everywhere**

| Keys | What it does |
|:---|:---|
| Ctrl+Z | Undo |
| Ctrl+Y or Ctrl+Shift+Z | Redo |

**The catalogue**

| Keys | What it does |
|:---|:---|
| Ctrl+N | New Set |
| Ctrl+O | Open Set… |
| Ctrl+, | Settings |
| Ctrl+A | Select all songs |
| 1 to 9, 0 | Rate intensity (0 is 10) |
| C | Confirm the automatic intensity |
| Delete | Remove from the catalogue |
| Double-click | Play the song |

**A set**

| Keys | What it does |
|:---|:---|
| Space | Play or pause |
| Ctrl+G | Generate |
| Ctrl+Shift+G | Generate Again |
| Ctrl+S | Save |
| Alt+1 to Alt+4 | Switch the Intensity, Waveform, Vocals and Volume layers |
| Alt+0 | All layers, or Intensity only |
| Ctrl+Shift+S | Save As |
| Ctrl+E | Export |
| Ctrl+Shift+E | Quick Export |
| Ctrl+W | Close the set |
| Ctrl++ and Ctrl+− | Zoom in and out |
| Ctrl+0 | Fit the whole set |
| Ctrl+scroll wheel | Zoom |
| ← and → | The previous or next song or transition |
| Alt+↑ and Alt+↓ | Move the selected song earlier or later |
| Delete | Remove the selected curve point, or else the selected song |

**The pool**

| Keys | What it does |
|:---|:---|
| Space | Require, or make optional again |
| Delete | Remove from the pool |
| Double-click | Play the song |

**The live window**

| Keys | What it does |
|:---|:---|
| Space | Start; then play or pause |
| T | Talk: dip the music, and bring it back |
| F | Fade out and pause, and fade back in |
| ← and → | 15 seconds back or forward |
| F11 | Full screen |
| Esc | Leave full screen (nothing else) |

# When something isn't right

**Windows says it protected your PC.** The app isn't signed. Click **More info**, then **Run
anyway**.

**A song's BPM is half or double what it should be.** Right-click it and choose **Double BPM**
or **Halve BPM**, or use **½** and **×2** in its details. Tempos are detected between 40 and 260
BPM, and slow music is sometimes heard at double speed.

**The beats in a transition don't line up.** Select the transition and use **Beats ◀ ▶**. If it
happens with every transition of one song, tick **Moved by half a beat** in that song's details.

**A song is marked "too fast".** It's over the set's maximum BPM. Halve its BPM if that was
misread, raise the maximum, or choose **It's Fine, Include It**.

**There's a hatched band under the songs.** Fewer than four pool songs fit the curve there. Add
songs with the right intensity to the pool, or change the curve.

**A song's analysis failed.** Its **Status** says why. Try **Re-analyse**; if the file is
damaged, the app can't read it.

**A song shows "Drive not connected".** Plug in the drive it's on. A set that needs it won't play
or export until then.

**A set says it was made with another catalogue.** Switch to that catalogue in the catalogue
window, then open the set again.

**There's no sound.** Check Windows' sound output and volume. The app plays through Windows'
default output.

**The app or the computer stopped during a session.** Start Faden again and choose
**Continue Session**. Until then, "TrackCatalogue session backup.wav" in Downloads plays in any
player.

**Listen isn't offered.** Choose a preview output in **File › Settings**, and make sure it's
connected and isn't the output the room hears.

**The app stopped working.** Start it again. A song it was analysing when it stopped isn't
analysed again by itself: its **Status** says so, and **Re-analyse** tries again. Then choose
**Help › Save Diagnostics…**. It puts a zip file on the desktop with the app's log and, if it
crashed, a record of what it was doing. Send that file to whoever gave you the app.

# Words used in the app

| Word | Meaning |
|------|----------------------|
| Catalogue | A list of your songs. You can have several. |
| Pool | The songs a set may use. |
| Set | A running order of songs with transitions, for one session. |
| Intensity | How intense a song is, from 1 (calm) to 10 (most intense). |
| Curve | The set's planned intensity from start to end. |
| Phase | A named stretch of a set, such as "Heart". |
| Direction | Whether a song belongs on the way up to a peak, down from one, on a flat stretch, or anywhere. |
| Understood words | Words people listening understand, because they're in a language they know. |
| BPM | Beats per minute: a song's tempo. |
| Tempo line | An optional guide for the songs' tempos across the set. |
| Transition | The blend from one song into the next. |
| Beatmatched | Two songs' beats locked together while they overlap. |
| Swap point | The beat where the bass changes from one song to the next. |
| Pinned | Kept in its place when you generate. |
| Required | Must be in the set somewhere. |
| Part | The stretch of a song that sets use, if not the whole song. |
| LUFS | A measure of loudness. |
