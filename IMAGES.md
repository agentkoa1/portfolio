# Images guide

Where files go and how to name them. The site resizes images and converts them to WebP when it builds.

## Folders

| What | Put it in | Name it |
|---|---|---|
| Home cover | `src/assets/home/` | `cover.jpg` |
| Project cover | `src/assets/work/<project>/` | `cover.jpg` |
| Case study images | `src/assets/work/<project>/` | `01-concept.jpg`, `02-characters.jpg` … (number = section order) |
| Side Quests photos | `src/assets/side-quests/` | `YYYY-MM-DD-location.jpg`, e.g. `2026-03-12-whistler.jpg` |
| Short looping clips | `public/video/` | `<project>-01.mp4` and a still frame `<project>-01.jpg` |
| Resume | `public/` | `resume.pdf` |

Project folders: `dating-around`, `bark-to-me`, `meridian`, `costco-carepath`.

## Side Quests (no code needed)
1. Name the photo `YYYY-MM-DD-location.jpg`. Use hyphens between words: `2026-03-12-north-shore.jpg` becomes the caption "North Shore · Mar 2026".
2. Drop it into `src/assets/side-quests/`.
3. That's it. The counter (`01 / N`) updates on its own, and the homepage shows the newest 3.

Delete the `2026-01-0N-sample-0N.jpg` placeholders once you've added real photos.

## Export settings
- **Width:** 1280px (2× the 640px column). Covers are 16:10, i.e. 1280×800.
- **Format:** JPG for photos, PNG only for flat UI graphics. Keep each file under ~3MB.
- **Loops:** MP4 (H.264), 720–1080p, muted, under ~8MB. Each needs a still frame.
- **Full films:** stay on YouTube. Put the link in `filmUrl` in the project's file in `src/content/projects/`.

## Where originals live
- **Site-ready exports:** this folder (backed up by GitHub once it's set up).
- **Raw and working files** (PSD, AE, Premiere, full-size photos): Google Drive, `Portfolio-masters/`. Don't link the site to Drive images.
