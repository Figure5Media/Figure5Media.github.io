<!-- How to Sync Footage Without Timecode in Premiere Pro · Syncpoint · https://figure5media.com/sync-footage-without-timecode-premiere -->

# How to sync footage without timecode in Premiere

Updated November 2026 · Figure 5 LLC

**The short answer:** sync it by audio. As long as each clip recorded sound, Premiere's **Synchronize** and multicam source sequences can line clips up by Audio, and a clap marked in each clip works where the sound is poor. For a whole shoot of phones, action cameras and cameras without timecode, **Syncpoint** syncs the entire timeline by audio in one press.

## Footage that has no timecode to share

Phones, action cameras, most drones and many mirrorless cameras record no timecode, or a clock of their own that no other device shares. Either way, their timecode can't line them up with anything else. What's left to sync by is the sound each clip recorded, and when it was recorded.

## Method 1: Synchronize by audio, for a few clips
1. Put the clips recorded at the same moment on separate tracks of a sequence.
1. Select them, right-click one and choose **Synchronize**.
1. Choose **Audio**, pick the track channel with the clearest sound, and click OK.

Repeat for every group of clips that were recording together.

## Method 2: A clap and a marker, when the sound is poor
1. Open each clip in the Source Monitor, find the frame of the clap (or any sharp moment every camera saw), and press **M** to add a marker.
1. Put the clips on separate tracks, select them, choose **Synchronize**, and sync by the clip marker.

Slower, but it works when one camera's sound is too faint or noisy to match.

## Method 3: Syncpoint, for a whole shoot
1. Put every clip from the shoot into one sequence, in any order: phones, cameras, action cameras, audio recorders, every day.
1. Open Syncpoint from **Window > UXP Plugins** and press **Sync**. When no clip has usable timecode, it syncs by audio on its own. To ignore timecode entirely, choose **Audio only** under Sync by in its settings.
1. A new sequence ending in "_synced" appears beside yours, with every device lined up in time and each shoot day marked.

Syncpoint uses when each clip was recorded to narrow where to listen, then lets the sound set the exact spot. On a mixed shoot, with some cameras on timecode and some without, it uses timecode where it's there and audio for the rest. A clip with neither sound nor timecode, like most drone shots, has nothing to line up by: it goes to the end under a red Unsynced marker, named, so you can place it by eye. It runs on Mac and Windows, and the first 3 syncs are free.

## What makes sync without timecode work
- **Keep every microphone on.** A camera's built-in microphone is enough to match by.
- **Something rolling through.** Each clip needs something else recording at the same moment. An audio recorder or one camera left running through the scene is the best anchor for everything else.
- **Enough sound.** Very short clips are hard to match by sound alone. Syncpoint needs about 20 seconds of sound to match a clip that has no timecode.
- **Set the camera's date and time.** Phones set their own. On a camera, the right date and time help keep shoot days apart and clips in order.

## Questions

### Can Premiere sync clips without timecode?

Yes, by audio, as long as each clip recorded sound. Synchronize and multicam source sequences both offer Audio as the sync point.

### Can I sync phone footage with a professional camera?

Yes. A phone's sound matches a camera's like any other device's. Syncpoint lines up phones, cameras and audio recorders together in one sequence.

### What about clips with no sound?

With neither timecode nor sound, nothing can line a clip up automatically, so it has to be placed by eye. Syncpoint moves such clips to the end and names them.

### Do the files need to be renamed or organized first?

No. Syncpoint goes by sound, timecode and when each clip was recorded, so you don't need to rename or sort anything before you sync.

## Sync your phones and cameras in one press

Download Syncpoint, open a sequence with two or more devices, and press Sync. Your first 3 syncs are free, and if you buy, you have 14 days to get a refund. Needs Premiere 26.0 or later, Mac or Windows.

[Download free trial](https://figure5media.com/syncpoint-start) [See pricing](https://figure5media.com/syncpoint#pricing)
