<!-- How to open Lumetri Color in Premiere Pro 27 · Figure 5 · https://figure5media.com/open-lumetri-color-premiere-pro-27 -->

# How to open Lumetri Color in Premiere Pro 27

Updated December 2026 · Figure 5

You can't open the Lumetri Color panel in Premiere Pro 27: Adobe retired it in version 27.0. The Lumetri Color effect is still there, though: add it from the Effects panel, then adjust it in the Properties panel or in Effect Controls. Here is how, step by step, with what we could and could not confirm.

## What is still in Premiere Pro 27

- **The Lumetri Color effect.** Adobe's [Premiere 27.0 announcement](https://community.adobe.com/announcements-727/new-in-adobe-premiere-27-0-meet-color-mode-1655034) says it remains available, that you can keep adding it from the Effects panel, and that existing Lumetri grades open with their adjustments preserved.
- **Its controls,** in the Properties panel (per Adobe's help page [Changes to Lumetri Color](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/lumetri-color.html)) and in Effect Controls (per the announcement).
- **Not the panel.** The dedicated Lumetri Color panel, with its sections in one column beside the monitor, is gone. Adobe says the new Color Management panel takes its place for turning log and raw media into SDR or HDR, and color grading moves to Color Mode, opened from the Color tab next to Edit in the header bar ([Changes to Lumetri Color](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/lumetri-color.html)).

## Add Lumetri Color to a clip

1. Open the Effects panel (Window > Effects).
2. Type **Lumetri** in its search box. Adobe says Lumetri Color stays in the Color Correction bin of the Effects panel.
3. Drag Lumetri Color onto a clip in the timeline. To add it to several clips at once, select them in the timeline and double-click the effect in the Effects panel, a tip from Adobe's community forum.
4. To grade many clips together, add it to an adjustment layer above them instead (File > New > Adjustment Layer, then place it on a track above the clips).

## Adjust it in the Properties panel

1. Select the clip (or adjustment layer) in the timeline.
2. Open the Properties panel (Window > Properties) if it isn't showing.
3. Select the **Effects** tab, expand **Video effects**, then expand the Lumetri Color card and adjust it there.
4. Tip from an experienced community member: dock the Properties panel where the Lumetri Color panel used to be, and save the workspace, so the controls are where your hands expect them.

What Adobe says and what we see differ. Adobe's help says the controls of new and existing Lumetri Color effects are fully editable in the Properties panel, but it does not list them. In our use of Premiere Pro 27.0, the Lumetri Color card there shows only some basic sliders: no curves and no color wheels. Don't confuse the Lumetri card with the Color section on the Properties panel's Video tab: that is a short set of Color Mode's basic sliders (Temperature, Tint, Saturation, Contrast, Exposure and a few more), not Lumetri ([Adobe: the Properties panel](https://helpx.adobe.com/premiere/desktop/edit-projects/intro-to-editing/edit-video-using-the-properties-panel.html), [color adjustment in Edit mode](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/color-adjustment-in-edit-mode.html)).

## Or adjust it in Effect Controls

1. Select the clip and open Effect Controls (Window > Effect Controls).
2. Expand Lumetri Color to see its controls. Adobe says existing Lumetri Color effects can still be adjusted here; we could not confirm whether its curves and color wheels can be edited here in 27.
3. Use the stopwatch beside a control to keyframe it, as before.

Adobe points here too: its [Color Mode page](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/color-mode-basics.html) says you can keep making Lumetri adjustments and adding Lumetri Color effects using Effect Controls, and grades made in earlier versions open there with their adjustments intact.

## Where the scopes went

Adobe's help page on [working with video scopes](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/working-with-video-scopes.html) describes a Video Scopes panel built for Color Mode, with Vectorscope, Waveform, RGB Parade and RGB Overlay, and says that if you need the older Lumetri Scopes, you choose Show Legacy Scopes from the menu next to the panel's title. The old Window > Lumetri Scopes menu item is gone in Premiere Pro 27.0 (in our use); Show Legacy Scopes in the Video Scopes panel is the way to the older scopes.

## Lumetri and Color Mode together

Adobe recommends Color Mode for new projects rather than combining it with new Lumetri Color effects, saying that mixing the two can limit some of Color Mode's capabilities. For a project that relies heavily on Lumetri, Adobe suggests finishing it in Premiere 26.x first ([announcement](https://community.adobe.com/announcements-727/new-in-adobe-premiere-27-0-meet-color-mode-1655034)).

## If you want the old panel layout

- **Stay on Premiere Pro 2026** for current Lumetri work: it still has the panel. See [Going back to Premiere Pro 2026](https://figure5media.com/go-back-to-premiere-pro-2026).
- **Legacy Color,** a free panel from Figure 5, the makers of this site, laid out like the classic Lumetri Color panel, with curves, wheels and HSL secondary working, in Premiere 2026 and later on Mac and Windows. It drives an effect of its own rather than Lumetri Color, so its color is close but not identical, and anyone opening the project needs it installed. [See Legacy Color](https://figure5media.com/legacy-color).

All the options compared: [Premiere Pro 27 without the Lumetri Color panel](https://figure5media.com/premiere-pro-27-lumetri-color-alternatives).

## Questions

### Where is the Lumetri Color panel in Premiere Pro 27?
It isn't there: Adobe retired the Lumetri Color panel in Premiere 27.0. The Lumetri Color effect remains. Add it from the Effects panel and adjust it in the Properties panel (Effects tab, Lumetri Color card; in our use of 27 it shows basic sliders only, no curves or color wheels) or Effect Controls. Adobe's new color workspace is Color Mode, on the Color tab next to Edit.

### Is Lumetri Color removed from Premiere Pro 27?
No. Only the panel was retired. Adobe says the Lumetri Color effect remains available, can still be added from the Effects panel, and existing Lumetri grades open with their adjustments preserved.

### How do I apply Lumetri Color to many clips at once in Premiere Pro 27?
Select the clips in the timeline and double-click Lumetri Color in the Effects panel, or put the effect on an adjustment layer above the clips.

### Are Lumetri Scopes still in Premiere Pro 27?
Adobe's help describes a new Video Scopes panel built for Color Mode. Window > Lumetri Scopes is gone from the menu in Premiere Pro 27.0 (in our use). To get the older Lumetri Scopes, open the Video Scopes panel and choose Show Legacy Scopes from the menu next to the panel's title.

Sources (checked December 2026): [Adobe Community: New in Adobe Premiere 27.0: Meet Color Mode (Nov 10, 2026)](https://community.adobe.com/announcements-727/new-in-adobe-premiere-27-0-meet-color-mode-1655034); [Adobe Help: Changes to Lumetri Color](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/lumetri-color.html); [Adobe Help: Color Mode in Adobe Premiere](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/color-mode-basics.html); [Adobe Help: Working with Video Scopes](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/working-with-video-scopes.html); [Adobe Help: Edit video using the Properties panel](https://helpx.adobe.com/premiere/desktop/edit-projects/intro-to-editing/edit-video-using-the-properties-panel.html); [Adobe Help: Color adjustment in Edit mode](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/color-adjustment-in-edit-mode.html); [Adobe Community: Why did you remove Lumetri Color (tips on Properties and applying to many clips)](https://community.adobe.com/questions-105/why-did-you-remove-lumetri-color-1655129)

[Legacy Color: the color panel you know, back in Premiere. A free panel for Premiere Pro 2026 and later.](https://figure5media.com/legacy-color)
