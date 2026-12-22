# The Day Mark Zuckerberg Lost It — Remotion project

A 16:9, 1920×1080, 30fps Remotion composition generated from the supplied 17-page voiceover PDF.

## Install and render

```bash
npm install
npm run start
npm run build
```

Put the final narration file at `public/voiceover.mp3`. The composition automatically includes it when present. If no audio file is present, the video renders with estimated timings.

## Timing

`src/timing.ts` is the single timing control point. It estimates narration at 145 words per minute and converts each paragraph into frames at 30fps. Paragraphs have a minimum display time of 36 frames. Edit `WORDS_PER_MINUTE`, `FPS`, or `TRANSITION_FRAMES` to adjust pacing.

## Important production note

The provided PDF contains no word-level timestamps and no narration audio. Timing is therefore an estimate, not waveform-synchronized. For an accurate final cut, add `public/voiceover.mp3`, then tune the paragraph timing values in `src/scriptData.json` / `src/timing.ts` against the actual recording. The visual system is intentionally reusable: each paragraph beat gets a kinetic title, a moving abstract graphic, a progress line, and a bottom-safe caption.


## Visual design system — Dark Editorial

- **Palette:** near-black backgrounds (`#090909`), charcoal layers, soft white (`#F5F5F5`), muted grey (`#A1A1AA`), restrained signal red (`#E5484D`).
- **Main headlines:** Montserrat ExtraBold.
- **Secondary labels and captions:** Poppins.
- **Decorative scene labels:** Dancing Script, used sparingly.
- Fonts are loaded through `@remotion/google-fonts` in `src/fonts.ts` so Studio and rendered output share the same font choices.
