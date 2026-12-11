<!-- Script-based editing in Premiere Pro: cutting a paper edit from a text file · Figure 5 · https://figure5media.com/script-based-editing-premiere-pro -->

# Script-based editing in Premiere Pro: cutting a paper edit from a text file

Updated December 2026 · Figure 5

Premiere Pro has no built-in feature that takes a script or paper edit document and lines it up with your footage, the way Avid's ScriptSync does in Media Composer. What it has is transcripts: you can search them, select lines and build sequences from them, which is enough to cut a paper edit by hand. Here is the manual way, where it gets slow, and how a free panel, Pullquote, does it from a pasted script.

## What script-based editing means

In Avid Media Composer, [ScriptSync](https://avid.com/products/media-composer-scriptsync-option) links each line of a script or transcript to the clips where it was spoken, so you click a line and get the takes. In documentary, corporate and interview work the same idea shows up as the paper edit: a producer or client reads the transcripts and sends back a document of the lines they want, in order. Your job is to turn that document into a sequence.

## What Premiere has instead

- **Transcripts in the Text panel** (Window > Text). Premiere transcribes clips or a sequence on your computer, and you can search the transcript and click a word to move the playhead there ([text-based editing](https://helpx.adobe.com/premiere-pro/using/text-based-editing.html)).
- **Selecting from a source clip's transcript** and adding that stretch to your sequence, so you build the cut from text rather than scrubbing.
- **Paper Edit** (Premiere 26.5 and later): select passages anywhere in the transcript and create a new sequence from them ([Adobe Help](https://helpx.adobe.com/premiere/desktop/edit-projects/edit-video-using-text-based-editing/create-a-sequence-with-paper-edit.html)). More on it: [Pullquote and Premiere's Paper Edit](https://figure5media.com/pullquote-vs-paper-edit).

None of these reads your document. They start from the transcript and leave the matching to you.

## The manual way: from a text file to a sequence

1. Sync your cameras and recorder into one sequence first, so every line you pull keeps its angles.
2. Transcribe the sequence in the Text panel and wait for it to finish.
3. Open the paper edit document beside Premiere. For the first line, pick three or four distinctive words and search the transcript for them.
4. Listen to the result. If the line was said more than once, search on and pick the best take.
5. Select that passage and add it to your sequence (or mark it for Paper Edit). Then the next line.
6. When every line is in, build the sequence and tighten the cuts.

## Where the manual way gets slow

- **The wording rarely matches.** Producers tidy what people said, so searching for a whole sentence often finds nothing. You search on fragments and listen.
- **The order jumps.** The script runs in story order, not the order things were said, so you are moving all over the interview.
- **Repeated takes.** A line said three times means three places to compare, and the transcript doesn't group them for you.
- **Documents are messy.** Speaker names, timecodes, notes and highlighting have to be read past, line after line.

For a few lines that is fine. For a 40-line script against hours of interview, it is an afternoon.

## The same job with Pullquote

Pullquote is a free panel from Figure 5, the makers of this site, for Premiere 26.0 and later on Mac and Windows. You paste the paper edit as it is. It finds where each line was said in the sequence's transcript, even when the wording was tidied, and sets aside names, timecodes and notes. Lines it found turn green; lines it is less sure of turn amber and say Check, so you know which to listen to; lines nobody said stay plain. When a line was said more than once, the other takes are listed under it.

You can cross out words, drag blocks into another order and add a soundbite the script left out. Build Sequence then makes a new sequence of the soundbites in script order, with every camera angle and the recorder in sync. Your original sequence is not changed, and nothing is uploaded.

## What Pullquote does not do

- **It does not transcribe.** It reads the transcripts Premiere makes. Clips without one are skipped and named. If you add footage after transcribing, let Premiere finish transcribing it before you press Find Soundbites.
- **It can't find what wasn't said.** A scripted line nobody spoke stays plain and is left out of the sequence.
- **Very short lines are the hardest to place.** A line of a few words can match in several places, so listen to those. A very short paragraph can also come through joined to the one beside it.
- **Clips with a speed change aren't read yet,** and your sequence's own markers don't carry into the new sequence.
- **It doesn't replace your judgment.** It builds the assembly; trimming, pacing and the cut itself are still yours.

## Which to use

Choosing the lines yourself from the transcript: Premiere's text-based editing or Paper Edit. Handed a document of lines to find: the manual search works for a few; Pullquote does the finding and the assembling when there are many. Step by step for client scripts: [How to cut an interview to a client's script in Premiere](https://figure5media.com/cut-interview-to-script-premiere).

## Questions

### Does Premiere Pro have ScriptSync?
No. ScriptSync is an Avid Media Composer option. Premiere's closest tools are its transcripts in the Text panel, text-based editing and Paper Edit (Premiere 26.5 and later), which build a cut from transcript text you select. None of them reads a script document and matches it to the footage for you.

### How do I turn a paper edit document into a sequence in Premiere Pro?
By hand: transcribe the sequence, search the transcript for each line of the document, select the best take and add it to a sequence, line by line. With Pullquote, a free panel, you paste the document, check the lines it found, and press Build Sequence to get the soundbites in script order.

### Can I import a Word or text script into Premiere Pro?
Premiere has no import that matches a script document to footage. You can keep the document open beside Premiere and search the transcript line by line, or paste its text into Pullquote, which finds each line in the transcript.

### Does Pullquote transcribe my footage?
No. It reads the transcripts Premiere makes in its Text panel. Clips without a transcript are skipped and named so you know which to transcribe.

Sources (checked December 2026): [Avid: Media Composer ScriptSync option](https://avid.com/products/media-composer-scriptsync-option); [Adobe Help: Text-Based Editing](https://helpx.adobe.com/premiere-pro/using/text-based-editing.html); [Adobe Help: Create a sequence with Paper Edit](https://helpx.adobe.com/premiere/desktop/edit-projects/edit-video-using-text-based-editing/create-a-sequence-with-paper-edit.html); [Pullquote](https://figure5media.com/pullquote)

[Pullquote: paste the script, get the cut. A free panel for Adobe Premiere.](https://figure5media.com/pullquote)
