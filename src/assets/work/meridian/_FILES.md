# Meridian: drop files here

Drop images and videos straight into this folder. Each file fills its slot on the site automatically once the name matches.
Image (`.jpg` `.png` `.webp`) or video (`.mp4`) both work. If you add a video **and** an image with the same name, the image becomes the video's still frame while it loads.

## Required
| Slot | File name |
|---|---|
| Project cover (homepage card + top of the case study) | `cover.jpg` |
| Homepage hover / grid clip (optional) | `preview.mp4` |

## Case study slots (in page order)
The `NN-` number is only for sorting in Finder. `board-game-map.jpg` works too.

| Section | Slot | File name |
|---|---|---|
| Overview · flipper (Full 640×360 → 1280×720) | Skiing | `001-skiing.jpg` or `.mp4` |
| Overview · flipper | Trail running | `001-trail-running.jpg` or `.mp4` |
| Overview · flipper | Full frame (same file as below) | `05-full-frame.mp4` |
| Product | Product (top of section) | `01-product.jpg` |
| Product | Initializing flow state | `01-initializing-flow-state.jpg` or `.mp4` |
| Product · flipper (Full 640×360 → 1280×720) | BPM error | `02-bpm-error.jpg` or `.mp4` |
| Product · flipper | Speed error | `03-speed-error.jpg` or `.mp4` |
| Product · flipper | Posture error | `04-posture-error.jpg` or `.mp4` |
| Product · flipper | Full frame | `05-full-frame.jpg` or `.mp4` |
| Challenge | Key shots from the film | `06-key-shots-from-the-film.jpg` or `.mp4` |

## Export settings
- Images: 1280px wide, JPG, under ~3MB. Covers are 16:10 (1280×800).
- Videos: MP4 (H.264), 720–1080p, muted, under ~8MB.
- Full films stay on YouTube (set `filmUrl` in `src/content/projects/meridian.md`).
