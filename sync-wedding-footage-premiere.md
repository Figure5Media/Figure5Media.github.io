<!-- How to Sync Wedding Footage in Premiere Pro: Cameras and Lav Recorders · Syncpoint · https://figure5media.com/sync-wedding-footage-premiere -->

# How to sync wedding footage in Premiere

Updated November 2026 · Figure 5 LLC

**The short answer:** sync it by audio. Wedding cameras and lav recorders rarely share timecode, but they all heard the same vows, readings and toasts. Premiere's **Synchronize** lines up one moment at a time. **Syncpoint** syncs the whole day in one press, and can put every moment filmed from more than one angle first, with the rest of the day after it.

## What a wedding day looks like to a sync tool

Two or three cameras that start and stop all day. A lav recorder on the groom and one on the officiant, each running through the ceremony as one long file. A recorder on the DJ's board for the toasts. Maybe a phone, an action camera on the aisle, a drone. Almost none of it shares timecode, and the cameras' clocks are rarely set to the same minute. What they share is sound.

## Method 1: Synchronize, one moment at a time
1. Put the clips of one moment, say the vows, on separate tracks of a sequence: each camera's clip and each lav recording.
1. Select them, right-click one and choose **Synchronize**.
1. Choose **Audio**, pick the track channel with the clearest sound, and click OK.

Repeat for the processional, the readings, each toast and the first dance. That works for a few moments. On a full day of hundreds of clips, most of the time goes into sorting clips into moments, and Synchronize fails when clips overlap too little (see [why Premiere's sync fails](https://figure5media.com/premiere-sync-not-working)).

## Method 2: Syncpoint, the whole day at once
1. Put every clip from the day into one sequence, in any order: cameras, lav recorders, the DJ board's recording, phones, the drone. The rehearsal dinner can go in too.
1. Open Syncpoint from **Window > UXP Plugins** and press **Sync**.
1. A new sequence ending in "_synced" appears beside yours, with the cameras stacked, the lav recordings under them, and each shoot day marked.

Where a lav recorder rolled, its sound replaces the camera's scratch audio; to keep both, turn off **Replace camera audio with external audio** in Syncpoint's settings. A clip with neither sound nor timecode, like most drone shots, goes to the end under a red Unsynced marker, named, so you can place it by eye. Your own sequence stays exactly as it was. Syncpoint runs on Mac and Windows.

## The ceremony and the toasts first

In Syncpoint's settings, set **Arrange by** to **Multicam first**. Every moment that two or more cameras or recorders captured together comes first, synced: the processional, the vows, the toasts. Everything else follows, each camera's clips together in time order: getting ready, details, portraits. A marker shows where each part begins.

## Tips for a wedding that syncs on its own
- **Keep the camera microphones on**, even with a lav on everyone. The cameras' scratch audio is what the lav recordings are matched against.
- **Start the lav recorders early and let them run.** One long recording that covers the whole ceremony is the anchor every camera lines up to.
- **Let a camera roll through the vows and each toast.** Very short clips are hard to match by sound: Syncpoint needs about 20 seconds of sound to match a clip that has no timecode.
- **Set every camera's date and time** the morning of. It helps keep clips in order and the rehearsal dinner apart from the wedding day.

## Questions

### Can I sync wedding footage without timecode?

Yes, by audio. The cameras' microphones and the lav recorders heard the same vows and toasts, and that shared sound is what lines them up. Premiere's Synchronize does it one moment at a time; Syncpoint does the whole day at once.

### How do I sync a lav recorder to the ceremony cameras?

Put the lav recordings and the camera clips in one sequence and sync by audio. With Syncpoint, the lav's clean sound also replaces the cameras' scratch audio wherever it rolled.

### Can I keep the cameras' own audio?

Yes. Turn off Replace camera audio with external audio in Syncpoint's settings, and every camera keeps its sound beside the lav recordings.

### What happens to drone footage?

Most drones record no sound and no shared timecode, so nothing can line their clips up automatically. Syncpoint moves them to the end of the new sequence and names them, so you can place them by eye.

## Sync a whole wedding day in one press

Download Syncpoint, open a sequence with the day's cameras and recorders, and press Sync. Your first 3 syncs are free, and if you buy, you have 14 days to get a refund. Needs Premiere 26.0 or later, Mac or Windows.

[Download free trial](https://figure5media.com/syncpoint-start) [See pricing](https://figure5media.com/syncpoint#pricing)
