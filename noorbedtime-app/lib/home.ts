import fs from "fs";
import path from "path";
import { getStoryBySlug } from "@/lib/stories";
import { Story } from "@/types";

// The story shown in the homepage hero, and the page of it used as the picture.
export const TONIGHT = {
  slug: "yunus-and-the-big-fish",
  image: "/illustrations/yunus-and-the-big-fish/page-07.webp",
  alt: "A great fish swimming through a starry sea with a warm light glowing inside",
};

// Newest prophet stories, in the order they appear on the homepage shelf.
const NEW_PROPHET_STORIES = [
  "yunus-and-the-big-fish",
  "musa-and-the-parting-sea",
  "nuh-and-the-great-ship",
  "the-first-word-was-read",
  "yusuf-forgives-his-brothers",
  "musa-asks-for-his-brother",
  "shuayb-and-the-fair-scale",
  "dawud-and-the-mountains",
  "yaqub-never-lost-hope",
  "the-guests-who-brought-good-news",
  "the-quiet-prayer-of-zakariya",
  "ilyas-speaks-the-truth",
  "three-prophets-to-remember",
  "ibrahim-looks-at-the-sky",
  "baby-musa-in-the-river",
  "salih-and-the-she-camel",
  "give-the-little-birds-back",
  "hud-and-the-strong-wind",
];

export function getNewProphetStories(): Story[] {
  return NEW_PROPHET_STORIES.map(getStoryBySlug).filter((s): s is Story => s !== null);
}

/** Small cover made by scripts/make-cover-thumbs.py, or the full cover if there is none yet. */
export function getCoverThumb(slug: string): string {
  const thumb = `/thumbs/${slug}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", thumb))
    ? thumb
    : `/illustrations/${slug}/page-00.webp`;
}
