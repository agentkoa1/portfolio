import type { ImageMetadata } from 'astro';
import { slug } from './slug';

// Drop-in media. Files in src/assets/work/<project>/ and src/assets/home/ fill their slots automatically.
// A file fills the slot whose label matches its name, e.g. "Board game map" ← board-game-map.jpg or 02-board-game-map.mp4.
const images = import.meta.glob<{ default: ImageMetadata }>(
  ['/src/assets/work/*/*.{jpg,jpeg,png,webp,avif,gif}', '/src/assets/home/*.{jpg,jpeg,png,webp,avif,gif}'],
  { eager: true },
);
const videos = import.meta.glob<string>(
  ['/src/assets/work/*/*.{mp4,webm,mov}', '/src/assets/home/*.{mp4,webm,mov}'],
  { eager: true, query: '?url', import: 'default' },
);

const key = (path: string) => {
  const parts = path.split('/');
  const folder = parts.at(-2)!;
  const name = parts.at(-1)!.replace(/\.[^.]+$/, '').toLowerCase().replace(/^\d+[-_ ]*/, ''); // drop "02-" order prefix
  return `${folder}/${slug(name)}`;
};
const imageMap = new Map(Object.entries(images).map(([p, m]) => [key(p), m.default]));
const videoMap = new Map(Object.entries(videos).map(([p, u]) => [key(p), u]));

/** Find the file for a slot. folder = project id or "home"; label = slot name. */
export function findMedia(folder: string, label: string): { src?: ImageMetadata; video?: string } {
  const k = `${folder}/${slug(label)}`;
  return { src: imageMap.get(k), video: videoMap.get(k) };
}
