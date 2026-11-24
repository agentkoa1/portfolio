# Images guide

Where files go and how to name them. The site resizes images and converts them to WebP when it builds.

## Folders

| What | Put it in | Name it |
|---|---|---|
| Home cover | `src/assets/home/` | `cover.jpg` |
| Project cover | `src/assets/work/<project>/` | `cover.jpg` |
| Case study images | `src/assets/work/<project>/` | `01-concept.jpg`, `02-characters.jpg` … (number = section order) |
| Side Quests photos / clips | `src/assets/side-quests/` | `YYYY-MM-DD-city--country.jpg` (or `.mp4`), e.g. `2026-03-12-whistler--canada.jpg` |
| Short looping clips | `public/video/` | `<project>-01.mp4` and a still frame `<project>-01.jpg` |
| Resume | `public/` | `resume.pdf` |

Project folders: `dating-around`, `bark-to-me`, `meridian`, `costco-carepath`.

## Side Quests (no code needed)
1. Name the photo `YYYY-MM-DD-city--country.jpg`. Single hyphens between words, a double hyphen before the country: `2026-03-12-north-vancouver--canada.jpg` becomes "North Vancouver, Canada · Mar 2026". Short videos work the same way with `.mp4`.
2. Drop it into `src/assets/side-quests/`.
3. That's it. The counter (`01 / N`) updates on its own, and the homepage shows the newest 3.

Delete the `2026-01-0N-sample-0N.jpg` placeholders once you've added real photos.

## Case study images (one line each)
Each gray box on a case study is a slot in `src/content/projects/<project>.md`, e.g.

```yaml
- media: [{ label: Board game map }]
```

Add `src:` (an image) or `video:` (a clip in `public/video/`) to fill it:

```yaml
- media: [{ label: Board game map, src: ../../assets/work/dating-around/02-board-game-map.jpg }]
- media: [{ label: Key shots from the film, video: /video/dating-around-01.mp4 }]
```

The label stays as the image's description for screen readers (or add `alt:` to write a better one).
For the homepage grid card / hover preview clip, add `preview: /video/<project>-preview.mp4` at the top of the project file.

## Export settings
- **Width:** 1280px (2× the 640px column). Covers are 16:10, i.e. 1280×800.
- **Format:** JPG for photos, PNG only for flat UI graphics. Keep each file under ~3MB.
- **Loops:** MP4 (H.264), 720–1080p, muted, under ~8MB. Each needs a still frame.
- **Full films:** stay on YouTube. Put the link in `filmUrl` in the project's file in `src/content/projects/`.

## Where originals live
- **Site-ready exports:** this folder (backed up by GitHub once it's set up).
- **Raw and working files** (PSD, AE, Premiere, full-size photos): Google Drive, `Portfolio-masters/`. Don't link the site to Drive images.
