import type { ImageMetadata } from 'astro';

// Drop a file into src/assets/side-quests/ named:
//   YYYY-MM-DD-city--country.jpg   →  "Whistler, Canada" · "Mar 2026"
//   YYYY-MM-DD-city.mp4            →  short looping video
// The page counter and the homepage teaser (newest 3) update on their own.
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/side-quests/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);
const videos = import.meta.glob<string>('/src/assets/side-quests/*.{mp4,webm,mov}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const words = (s: string) => s.split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export type SideQuest = {
  image?: ImageMetadata;
  video?: string;
  date: string;
  location: string;
  month: string;
};

function parse(path: string) {
  const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  const m = name.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!m) throw new Error(`Side Quests file "${name}" must be named YYYY-MM-DD-location`);
  const [, y, mo, d, loc] = m;
  return {
    date: `${y}-${mo}-${d}`,
    location: loc.split('--').map(words).join(', '),
    month: `${MONTHS[+mo - 1]} ${y}`,
  };
}

export const sideQuests: SideQuest[] = [
  ...Object.entries(images).map(([p, mod]) => ({ ...parse(p), image: mod.default })),
  ...Object.entries(videos).map(([p, url]) => ({ ...parse(p), video: url })),
].sort((a, b) => b.date.localeCompare(a.date)); // newest first

export const newestSideQuests = (n = 3) => sideQuests.slice(0, n);
