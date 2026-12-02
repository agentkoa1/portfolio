# Bark To Me: drop files here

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
| Features · flipper (4:3, 640×480 → 1280×960) | Live two-way communication | `01-live-two-way-communication.jpg` or `.mp4` |
| Features | Personalized recommendation | `02-personalized-recommendation.jpg` or `.mp4` |
| Features | Archived translations | `03-archived-translations.jpg` or `.mp4` |
| Features | Smart collar | `04-smart-collar.jpg` or `.mp4` |
| Features | Profile page | `05-profile-page.jpg` or `.mp4` |
| Features | Health and activity tracking | `06-health-and-activity-tracking.jpg` or `.mp4` |
| Challenge | Key shots from the film | `07-key-shots-from-the-film.jpg` or `.mp4` |

## Export settings
- Images: 1280px wide, JPG, under ~3MB. Covers are 16:10 (1280×800).
- Videos: MP4 (H.264), 720–1080p, muted, under ~8MB.
- Full films stay on YouTube (set `filmUrl` in `src/content/projects/bark-to-me.md`).
