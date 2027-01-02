# Legacy Color: Free Classic Lumetri Color Panel Replacement for Premiere Pro

Bring back the classic Lumetri Color workflow in Premiere Pro 27 with Legacy Color, a free color grading plugin for Mac and Windows.

Your color workflow, back in Premiere. A free plugin for Adobe Premiere (Mac and Windows; Premiere 2026 and later).

A free plugin laid out like the classic Lumetri Color panel. Its own effect, not a remote for Lumetri. If Adobe retires Lumetri entirely, Legacy Color keeps working.

Premiere Pro 27 retired the Lumetri Color panel. Legacy Color is a free panel laid out like it, for Premiere Pro 2026
and later on Mac and Windows. The same controls, in the same places: Basic Correction, Creative, Curves, Color Wheels & Match, HSL Secondary and
Vignette. It drives an effect of its own, not Adobe's Lumetri Color.

## Demo video

Watch the demo (28 sec): https://youtu.be/ayjV_u1TevE

Transcript: If you're like me, you probably were a little bummed that Adobe retired the Lumetri Color panel. And you had your workflow based entirely on that, and now it's gone, so here's what I did for you. I rebuilt the workflow of Lumetri Color in this plugin called Legacy Color. It's totally free right now. And let me just go through all the options, so you can see that it works. So all the sliders work the way they used to. You can undo. You can go to Shadow Tint, Highlight Tint. Again, you can undo. The thing about this is it makes its own effect. So, see here, it says Legacy Color, like where Lumetri Color used to be. I've seen people try to make these plugins, but they have their plugin tied to the Lumetri effect, and now the Lumetri effect, it won't work the same way with curves and everything. So I had to rebuild all of this from scratch. Again, let's go over here. Look at some more options here. Color Wheels & Match. Let's look at HSL Secondary. So, you can click skin tone, raise it, lower it. All of this works just like you're used to. And one of the things that I've always had trouble with is log footage. So here's a shot in log. I made a setting here, Show De-Log button. Now, this button appears. Boom. You can totally undo log footage or De-Log footage with one click. So you don't have to go hunting for your LUT for that specific footage. Boom, De-Log, super easy. Now you can see I added this slider for the De-Log Amount. It's set to 100, but if that's too much for you, you can always pull it back. Another cool thing that I made here in Settings. I added a Midtones slider, which is something I always wanted. So now you go down here, Midtones appear. A lot of times when I correct something, I end up pulling up the shadows and I don't actually want to pull up the shadows. I like the shadows where they were. The overall image just needs to feel a little bit lighter. So now we have a Midtones slider. I used to have to go down to the Color Wheels and do the midtones right here, but now it's right there in Basic Correction, if you so choose. There's some things that are not the same as Lumetri Color, like in the Settings you can see here. I don't have all the settings that they had. I just couldn't build them because they changed the way that Premiere works. And so this is changing the way that this effect works. But you can add your folders here, and these will show up right here in your Input LUTs. Remember, this is an effect that I made. So projects that don't have this plugin won't be able to read this effect. And this also cannot read your old Lumetri Color, but it can export a LUT. I think. I'm not sure if I have that worked in yet, but I will be able to do that pretty soon. Again, it's free. You can download it super easy. The Color Mode might be great, but for now, it's just not what I'm used to. So I want to work with what I'm used to, and you can too, for free. Just go to my website here, Figure 5 Media. I have some other plugins for syncing, and this one's for scripting. Click Legacy Color, and you can download this one for free.

## Read this first

- Sharing projects: your color lives in the Legacy Color effect. Anyone who opens your project needs Legacy Color
  installed too (it's free) to see the color; without it the clips play ungraded, and the settings stay safe in the
  project. Exported videos are not affected: the color is baked in.
- Mac and Windows, Premiere 2026 and later. On Windows: Intel or AMD graphics. NVIDIA cards are not yet tested.
- It is early. The color is close to the old panel's, not identical. Check your clips before you deliver.
- Not made or endorsed by Adobe.

## Price

Free. No trial, no account, no subscription. Every control, no limits. Nothing is uploaded.

- Mac: https://figure5media.com/downloads/LegacyColor.pkg (signed and notarized by Apple). Uninstaller:
  https://figure5media.com/downloads/LegacyColor-Uninstaller.pkg
- Windows: https://figure5media.com/downloads/LegacyColor-Windows.zip (version 1.0.8; the uninstaller is in the zip)

## Also from Figure 5

[Syncpoint](https://figure5media.com/syncpoint) syncs a whole shoot inside Premiere with one click. 3 free syncs, then $49 once.

## Install

### On Mac

1. Quit Premiere and run the installer.
2. In Premiere, choose Window > UXP Plugins > Legacy Color.
3. Accept the license agreement in the panel.

### On Windows

1. Quit Premiere. Right-click the download, Extract All.
2. Double-click Install Legacy Color and choose Yes when Windows asks.
3. In Premiere, choose Window > UXP Plugins > Legacy Color.

Good to know on Windows:

- "Windows protected your PC"? Click More info, then Run anyway. The Windows version is not yet signed by Microsoft,
  so Windows does not recognize it.
- On PCs with Smart App Control turned on, Windows blocks the effect until a signed version is out.
- Needs Windows 10 or 11 (64-bit), Premiere 2026 (26.5) or later, the Creative Cloud app, and Intel or AMD graphics.
  NVIDIA cards are not yet tested.

## Questions

- **Can I export my grade as a LUT?** Yes. Choose Export .cube… in the panel's menu. Sharpening, the vignette and HSL Secondary's mask, blur and denoise can't go in a LUT and are left out.
- **Where did the Lumetri Color panel go in Premiere 2027?** Adobe retired it in Premiere 27.0. Adobe says the Lumetri Color effect remains available: clips graded with it keep their adjustments, and you can still change them in the Properties panel (Effects tab, Lumetri Color card) or in Effect Controls. In our use of Premiere Pro 27.0, that card shows basic sliders only, no curves or color wheels. Color work in 27 has moved to Adobe's new Color Mode. [What changed, and your options](https://figure5media.com/lumetri-color-panel-missing-premiere-pro-27).
- **How do I bring back the Lumetri panel layout in Premiere 2027?** Adobe's panel isn't part of Premiere Pro 27, but you can work in the same layout with Legacy Color: a free panel for Mac and Windows, opened from Window > UXP Plugins > Legacy Color. It has the same sections in the same order: Basic Correction, Creative, Curves, Color Wheels & Match, HSL Secondary and Vignette. It is a look-alike that drives an effect of its own, not Adobe's panel.
- **Is the color identical to Lumetri?** Close, not identical. Legacy Color is its own effect with its own color math, tuned by measuring against Lumetri control by control. Most controls match within a shade or two, and we keep closing the gaps. Being independent is the point: it doesn't break when Adobe changes Lumetri.
- **Does it change my existing Lumetri grades?** No. Lumetri grades stay in Lumetri. New grades you make in Legacy Color live in Legacy Color.
- **Do I have to use the new Color Mode?** No. You have three options: learn Adobe's Color Mode, finish your work in Premiere Pro 26, or install Legacy Color to keep the classic layout in Premiere Pro 27. For a project that relies heavily on Lumetri, Adobe suggests finishing it in 26.x before moving it to Color Mode. Legacy Color also runs in Premiere Pro 2026, so the same panel works on both versions; anyone who opens a project graded with it needs it installed to see the grade.
- **Is there a Lumetri Color panel alternative?** Adobe's own answer is Color Mode. If you want the old panel's layout instead, Legacy Color is a free alternative, made by Figure 5 and not affiliated with Adobe. It drives an effect of its own rather than Adobe's Lumetri Color.
- **How do I install Legacy Color?** Download the Mac installer or the Windows zip from this page and run it, then restart Premiere. Open the panel from Window > UXP Plugins > Legacy Color. Step-by-step instructions are in the Install section above. To remove it, use the uninstaller.
- **How is Legacy Color different from Adobe's Color Mode?** Color Mode is Adobe's new color workspace in Premiere 27 and replaces the Lumetri Color panel. Legacy Color keeps the old panel's layout and sections instead, as a free plugin you add yourself. You can use either one, or both on different clips.
- **How does Legacy Color compare with other Lumetri panel replacements?** Classic Color is a free, open-source panel that drives Adobe's own Lumetri Color effect, so its grades match Lumetri exactly and open on any machine, but it cannot reach every control (its author lists curves, color wheels and HSL ranges among them) and it is for Premiere 27 only. Legacy Color is its own effect, so those controls all work and it also runs in Premiere 2026 on Mac and Windows. The trade-off: anyone who opens your project needs Legacy Color installed to see the grade.
- **Does Legacy Color work in Premiere Pro 2026 as well as Premiere Pro 27?** Yes. It works in Premiere Pro 2026 (26.5) and later, on Mac and on Windows 10 and 11. On Windows it needs Intel or AMD graphics; NVIDIA cards are not yet tested.
- **Is Legacy Color really free?** Yes. There is no trial, no account and no subscription, and every control is included.
- **What if I send the project to someone without it?** The clips play ungraded until they install it. Nothing is lost.
  Render the graded clips if they can't.
- **Are Premiere's built-in looks in the Look menu?** The standard .cube looks are, with your own. Most others are in
  a format only Adobe's effect can read.
- **Is anything sent anywhere?** No project, clip or media. The panel asks us whether there is a newer version, saying which version it is and whether it has asked before today, this month or ever, so we can count copies in use. No identifier. Download clicks are counted (a number only; nothing about the visitor is kept).
- **How do I remove it?** Mac: run the uninstaller and restart Premiere. Windows: quit Premiere and double-click
  Uninstall Legacy Color in the folder you downloaded.
- **Does it work with NVIDIA graphics on Windows?** It is built for NVIDIA cards but not yet tested on one. If you try
  it, write to support@figure5media.com and tell us how it goes.
- **Something isn't right. How do I tell you?** Write to support@figure5media.com.
- **Can I use my own LUTs?** Yes. The Input LUT and Look menus list Premiere's own LUT folders and have Browse… to pick
  any .cube file. A LUT you add stays available in the menus.

© 2026 Figure 5 LLC. Adobe, Premiere, Premiere Pro and Lumetri are trademarks of Adobe. Legacy Color is not affiliated with or
endorsed by Adobe.
