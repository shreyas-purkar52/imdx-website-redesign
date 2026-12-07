# IMDX Hero Video Asset

Active looping hero video installed:

- `imdx-hero-mobility.mp4` (`5.5 MB`, 1080p automotive manufacturing robotics loop, played muted + `autoplay` + `loop` + `playsinline` in the hero stage)

## Fallback & Optional Formats
- `assets/images/hero-mobility-factory.jpg` serves as the instant `poster` frame during initial buffering and as the static visual under `prefers-reduced-motion: reduce`.
- To also supply a VP9 `.webm` companion source (`imdx-hero-mobility.webm`), encode with `-an` (no audio) and add `<source src="assets/videos/imdx-hero-mobility.webm" type="video/webm">` above the MP4 `<source>` in `index.html`.
