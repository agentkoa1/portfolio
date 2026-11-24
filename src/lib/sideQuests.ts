import type { ImageMetadata } from 'astro';

// Drop a file named YYYY-MM-DD-location.jpg into src/assets/side-quests/.
// It is picked up automatically: the page counter and the homepage teaser update on their own.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/side-quests/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const titleCase = (s: string) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export type SideQuest = { src: ImageMetadata; date: string; location: string; caption: string };

export const sideQuests: SideQuest[] = Object.entries(files)
  .map(([path, mod]) => {
    const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
    const m = name.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
    if (!m) throw new Error(`Side Quests file "${name}" must be named YYYY-MM-DD-location`);
    const [, y, mo, d, loc] = m;
    const location = titleCase(loc);
    return { src: mod.default, date: `${y}-${mo}-${d}`, location, caption: `${location} · ${MONTHS[+mo - 1]} ${y}` };
  })
  .sort((a, b) => b.date.localeCompare(a.date)); // newest first

export const newestSideQuests = (n = 3) => sideQuests.slice(0, n);
