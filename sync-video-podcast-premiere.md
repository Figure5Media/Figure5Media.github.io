<!-- How to Sync a Multicam Video Podcast in Premiere Pro · Syncpoint · https://figure5media.com/sync-video-podcast-premiere -->

# How to sync a video podcast in Premiere

Updated November 2026 · Figure 5 LLC

**The short answer:** sync it by audio, against the podcast recorder: every camera's microphone hears the same conversation the podcast mics do. For one episode where each camera rolled as one file, Premiere's **multicam source sequence** does it. When cameras split their recordings into several files, stopped and started again, or recorded several episodes in one session, **Syncpoint** lines up every file in one press.

## Why a podcast is harder than it looks
- **Long recordings come in pieces.** Many cameras split a long recording into several files, and some stop after half an hour or when they overheat, so one camera's hour arrives as several clips.
- **One file per microphone.** Podcast recorders often write a file for each mic, plus a mix.
- **Several episodes in one session**, with the cameras stopped and started between them.
- **No shared timecode.** Many podcast recorders and cameras don't record timecode, or each keeps its own.

## Method 1: A multicam source sequence, for one unbroken episode
1. In the Project panel, select each camera's clip of the episode and the recorder's files.
1. Right-click and choose **Create Multi-Camera Source Sequence**.
1. Choose **Audio** as the synchronize point and click OK.
1. Put the new multicam sequence in a sequence and switch angles in the Multi-Camera view.

It works best when each camera rolled through the episode as one file. Recordings split into several files, or cameras stopped and started between episodes, mean sorting the clips into takes and making one for each.

## Method 2: Syncpoint, every file at once
1. Put every file from the session into one sequence, in any order: each camera's clips, the recorder's tracks and its mix. Several episodes can go in together.
1. Open Syncpoint from **Window > UXP Plugins** and press **Sync**.
1. A new sequence ending in "_synced" appears beside yours, with the cameras stacked and the recorder's tracks under them.

The recorder's files from one take stay together, lined up with each other. Where the recorder rolled, its sound replaces the cameras' scratch audio; to keep both, turn off **Replace camera audio with external audio** in Syncpoint's settings. Your own sequence stays exactly as it was. Syncpoint runs on Mac and Windows.

## Cutting between angles

Syncpoint builds a regular sequence, not a multicam source sequence, so you can cut it on the timeline as it is. To switch angles in Premiere's Multi-Camera view instead, turn off **Fewest video tracks** in Syncpoint's settings before you sync, so each camera keeps a track of its own. Then put the synced sequence inside a new sequence, right-click it and choose **Multi-Camera > Enable**. Each video track becomes an angle.

## Tips for a podcast that syncs on its own
- **Keep every camera's microphone on.** Its scratch audio is what lines it up with the podcast mics.
- **Start the recorder first and stop it last.** A recording that covers the whole episode is the anchor every camera lines up to.
- **Check the end of long takes.** Two devices' clocks run at very slightly different speeds, so over an hour the sound can drift a frame or two by the end. If it does, cut the audio at a pause and nudge the rest back into line.

## Questions

### How do I sync several cameras for a video podcast in Premiere?

By audio, against the podcast recorder. For one episode where every camera rolled as one file, use Create Multi-Camera Source Sequence with Audio as the synchronize point. For a session of split files, restarts and several episodes, Syncpoint syncs every file at once.

### How do I sync a podcast recorder's separate mic tracks with the video?

Put the mic tracks and the camera clips in one sequence and sync by audio. Syncpoint keeps a recorder's files from one take together, lined up with each other, and lines them up with the cameras.

### My camera split the recording into several files. Can I still sync it?

Yes. Syncpoint places every file where it belongs in time, with the rest of the session.

### Can I use Premiere's Multi-Camera view after syncing?

Yes. Turn off Fewest video tracks in Syncpoint's settings before you sync, then put the synced sequence in a new sequence, right-click it and choose Multi-Camera > Enable. Each video track becomes an angle.

## Sync a whole podcast session in one press

Download Syncpoint, open a sequence with the session's cameras and recorder, and press Sync. Your first 3 syncs are free, and if you buy, you have 14 days to get a refund. Needs Premiere 26.0 or later, Mac or Windows.

[Download free trial](https://figure5media.com/syncpoint-start) [See pricing](https://figure5media.com/syncpoint#pricing)
