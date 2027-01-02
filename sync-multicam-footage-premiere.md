<!-- How to Sync Multicam Footage in Premiere Pro · Syncpoint · https://figure5media.com/sync-multicam-footage-premiere -->

# How to sync multicam footage in Premiere

Updated November 2026 · Figure 5 LLC

**The short answer:** for a few clips recorded at the same time, select them in a sequence and use **Synchronize**. For one take filmed by several cameras, make a **multicam source sequence**. For a whole shoot, with many clips, several cameras and audio recorders, or several days, use a sync plugin: **Syncpoint** syncs the entire timeline in one press, by timecode and audio, and builds a new synced sequence.

## Before you sync
- **Every camera needs sound to sync by audio.** Even a camera's built-in microphone is enough. A camera with its audio turned off can only be placed by timecode.
- **Timecode helps, but it isn't required.** Cameras and recorders jammed to the same timecode line up fastest. Without it, audio does the work.
- **Let Premiere finish its waveforms.** Audio sync reads the waveforms Premiere builds after import. On a big shoot, that can take a while.

## Method 1: Synchronize, for a few clips
1. Put the clips recorded at the same time on separate tracks of a sequence: each camera on its own video track, the recorder on its own audio track.
1. Select them all, right-click one and choose **Synchronize**.
1. Choose **Timecode** if the devices share timecode, or **Audio** if they don't, then click OK.

This works one group at a time: the clips you select must have been recording at the same moment. For a shoot with many starts and stops, you repeat it for every group and check each one.

## Method 2: A multicam source sequence, for one take
1. In the Project panel, select the clips of one take: each camera's clip and the recorder's file.
1. Right-click and choose **Create Multi-Camera Source Sequence**.
1. Under the synchronize point, choose **Timecode** or **Audio**.
1. Put the new multicam sequence in a sequence and switch angles with the Multi-Camera view.

This is best for one continuous take: an interview, a song, a speech. A day of many takes means one multicam sequence per take.

## Method 3: Syncpoint, for a whole shoot at once
1. Put every clip from the shoot into one sequence, in any order: cameras, phones, drones, audio recorders, every day.
1. Open Syncpoint from **Window > UXP Plugins**. Press **Sync**.
1. A new sequence ending in "_synced" appears beside yours, with every camera and recorder lined up in time and each shoot day marked. Your original sequence and media stay as they were.

Syncpoint uses timecode where clips have it, checks it against the audio and corrects it where it's off, and syncs clips with no timecode by audio alone. Clips it can't sync go to the end under a red Unsynced marker, each with its reason, so nothing is lost. It runs on Mac and Windows, Premiere 26.0 or later, and the first 3 syncs are free. Coming from PluralEyes? See [how Syncpoint compares](https://figure5media.com/pluraleyes-alternative).

## When a clip won't sync
- **No sound on it.** Drones, gimbals and muted cameras can only sync by timecode.
- **Nothing else was recording.** B-roll shot on its own has nothing to match. It belongs in the edit, just not in sync with anything.
- **Very short clips.** A few seconds of sound may not be enough to match with confidence.
- **The waveform isn't ready.** Wait for Premiere to finish building waveforms, then sync again.

## Questions

### Can Premiere sync clips without timecode?

Yes, by audio, as long as each camera recorded sound. Synchronize and multicam source sequences both offer Audio, and Syncpoint syncs by audio alone when there's no timecode.

### Does syncing change my original sequence?

Premiere's Synchronize moves the clips in the sequence you run it on. Syncpoint never changes your sequence: it builds a new one beside it.

### Can I replace the camera audio with the recorder's audio?

Yes. In Syncpoint's settings, "Replace camera audio with external audio" leaves out camera audio wherever a recorder covers it.

## Sync your next shoot in one press

Download Syncpoint, open a sequence with two or more cameras or recorders, and press Sync. Your first 3 syncs are free, and if you buy, you have 14 days to get a refund. Needs Premiere 26.0 or later, Mac or Windows.

[Download free trial](https://figure5media.com/syncpoint-start) [See pricing](https://figure5media.com/syncpoint#pricing)
