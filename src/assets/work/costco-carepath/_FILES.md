# Costco CarePath: drop files here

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
| Product | Walk-through (top of section, 16:9) | `walk-through.mp4` |
| Product · flipper | Home dashboard | `01-home-dashboard.jpg` or `.mp4` |
| Product · flipper | Reminders | `02-reminders.jpg` or `.mp4` |
| Product | Medication management | `03-medication-management.jpg` or `.mp4` |
| Product | Symptom logging | `04-symptom-logging.jpg` or `.mp4` |
| Product | Refills | `05-refills.jpg` or `.mp4` |
| Product | Calendar | `06-calendar.jpg` or `.mp4` |
| Product | Care Passport | `07-care-passport.jpg` or `.mp4` |
| Product | Design system | `08-design-system.jpg` or `.mp4` |
| Testing & Pitch | Key shots from the film | `09-key-shots-from-the-film.jpg` or `.mp4` |

## Export settings
- Images: 1280px wide, JPG, under ~3MB. Covers are 16:10 (1280×800).
- Videos: MP4 (H.264), 720–1080p, muted, under ~8MB.
- Full films stay on YouTube (set `filmUrl` in `src/content/projects/costco-carepath.md`).
