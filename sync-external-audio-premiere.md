<!-- How to Sync External Audio to Video in Premiere Pro · Syncpoint · https://figure5media.com/sync-external-audio-premiere -->

# How to sync external audio to video in Premiere

Updated November 2026 · Figure 5 LLC

**The short answer:** for one camera clip and one audio file, select both in the Project panel and choose **Clip > Merge Clips**, synchronized by Audio. For clips already in a sequence, select them and choose **Synchronize** by Audio. For a whole shoot, with many camera clips and long recorder files, **Syncpoint** lines up every recording in one press and can replace the camera's scratch audio with the recorder's.

## What you need
- **Sound on the camera too.** Audio sync matches the recorder against the camera's own scratch audio. Keep the camera's microphone on, even if you'll never use its sound.
- **A clear sound both devices hear.** A clap at the start makes the match easy. Speech works as well.
- **Timecode, if you have it.** A recorder and a camera set to the same timecode line up without listening at all. It isn't required.

Many wireless microphone kits also record a backup on the transmitter. That file is external audio like any recorder's, and syncs the same way.

## Method 1: Merge Clips, for one clip and one file
1. In the Project panel, select the camera clip and the audio file.
1. Choose **Clip > Merge Clips**.
1. Under the synchronize point, choose **Audio**, or **Timecode** if both devices share it. Check **Remove Audio from AV Clip** to keep only the recorder's sound.
1. Premiere adds a merged clip to the Project panel. Edit with it in place of the camera clip.

This suits an interview with one camera and one recorder. Each pair is merged by hand, one at a time.

## Method 2: Synchronize, in a sequence
1. Put the camera clip on a video track, its own sound below it, and the recorder's file on another audio track, roughly where it belongs.
1. Select both, right-click one and choose **Synchronize**.
1. Choose **Audio**, pick the track channel that holds the camera's sound, and click OK.
1. Mute or delete the camera's audio, or keep it on its own track as a backup.

When one long recording runs under many short camera clips, you synchronize each camera clip against it, one at a time.

## Method 3: Syncpoint, for a whole shoot
1. Put every camera clip and every audio file from the shoot into one sequence, in any order.
1. Open Syncpoint from **Window > UXP Plugins** and press **Sync**.
1. A new sequence ending in "_synced" appears beside yours, with every camera clip lined up with the recording it belongs to. Where a recorder was rolling, its sound replaces the camera's scratch audio (a setting, on by default).

Syncpoint works out which recorder file goes with which camera clip on its own: one long recording under many short clips, several recorders, several shoot days. It uses timecode where the files have it, checks it against the audio, and syncs the rest by audio alone. Clips it can't place go to the end under a red Unsynced marker, each with its reason, and your original sequence and files stay as they were. It runs on Mac and Windows, and the first 3 syncs are free.

## Tips for a clean sync
- **Start the recorder first and stop it last.** A recording that runs through the whole scene gives every camera clip something to match.
- **Record at 48 kHz.** It's the standard for video, and it saves a conversion later.
- **Check the end of long takes.** Two devices' clocks run at very slightly different speeds, so over a long recording the sound can drift a frame or two by the end. If it does, cut the audio at a pause and nudge the rest back into line.
- **No need to rename or sort files first.** Audio sync goes by what the files sound like, not what they're called.

## Questions

### Do I need timecode to sync external audio in Premiere?

No. Audio sync matches the recorder's sound against the camera's scratch audio. Timecode makes it faster, and it's the only way to sync a camera that recorded no sound.

### Can I sync a wireless mic's backup recording?

Yes. A recording made on a wireless transmitter is a separate audio file like any recorder's, and it syncs the same way.

### What if one recording covers many camera clips?

Merge Clips and Synchronize handle one camera clip at a time against it. Syncpoint lines up every camera clip under the long recording in one press.

### Can I keep the camera audio as a backup?

Yes. In Premiere, keep it on its own track, muted. In Syncpoint, turn off "Replace camera audio with external audio" in its settings to keep both.

## Sync your next shoot in one press

Download Syncpoint, open a sequence with your camera clips and audio files, and press Sync. Your first 3 syncs are free, and if you buy, you have 14 days to get a refund. Needs Premiere 26.0 or later, Mac or Windows.

[Download free trial](https://figure5media.com/syncpoint-start) [See pricing](https://figure5media.com/syncpoint#pricing)
