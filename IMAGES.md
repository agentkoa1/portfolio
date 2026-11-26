# Images guide

Where files go and how to name them. The site resizes images and converts them to WebP when it builds.

## Folders (drop files in, no code needed)

Everything lives in `src/assets/`. Each folder has a `_FILES.md` listing the exact file names it expects.

| Folder | What goes in |
|---|---|
| `src/assets/home/` | `cover.jpg` (or `cover.mp4`): the homepage cover |
| `src/assets/work/dating-around/` | Dating Around: `cover.jpg`, optional `preview.mp4`, case study slots |
| `src/assets/work/meridian/` | Meridian, same pattern |
| `src/assets/work/bark-to-me/` | Bark To Me, same pattern |
| `src/assets/work/costco-carepath/` | Costco CarePath, same pattern |
| `src/assets/side-quests/` | Photos and clips named `YYYY-MM-DD-city--country.jpg` / `.mp4` |
| `public/resume.pdf` | Your resume (the nav's Resume link) |

**How a file finds its slot:** its name matches the slot's label. "Board game map" ← `01-board-game-map.jpg` (the `01-` is optional, just for sorting). Images and videos both work; an image and a video with the same name = video with that image as its still frame.

## Side Quests
Name each file `YYYY-MM-DD-city--country.jpg` (or `.mp4`). `2026-03-12-north-vancouver--canada.jpg` becomes "North Vancouver, Canada · Mar 2026". The counter and the homepage's newest 3 update on their own. Delete the `sample` placeholders once real ones are in.

## Export settings
- **Width:** 1280px (2× the 640px column). Covers are 16:10, i.e. 1280×800.
- **Format:** JPG for photos, PNG only for flat UI graphics. Keep each file under ~3MB.
- **Loops:** MP4 (H.264), 720–1080p, muted, under ~8MB. Each needs a still frame.
- **Full films:** stay on YouTube. Put the link in `filmUrl` in the project's file in `src/content/projects/`.

## Where originals live
- **Site-ready exports:** this folder (backed up by GitHub once it's set up).
- **Raw and working files** (PSD, AE, Premiere, full-size photos): Google Drive, `Portfolio-masters/`. Don't link the site to Drive images.
