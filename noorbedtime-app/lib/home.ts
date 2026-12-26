import fs from "fs";
import path from "path";
import type { HeroStory } from "@/components/HomeHero";
import type { PickerStory } from "@/components/StoryPicker";
import { readAloudMinutes } from "@/lib/reading-time";
import { getAllStories, getStoryBySlug } from "@/lib/stories";
import { Story } from "@/types";

// Stories that take turns in the homepage hero. `page` is the story page used as the picture:
// choose one that still reads well when cropped to its middle. The first story is the
// default, shown when scripts are off.
const HERO_STORIES = [
  { slug: "yunus-and-the-big-fish", page: 7, alt: "A great fish swimming through a starry sea with a warm light glowing inside" },
  { slug: "nuh-and-the-great-ship", page: 13, alt: "A wooden ship on calm water as light breaks through the clouds" },
  { slug: "musa-and-the-parting-sea", page: 10, alt: "A dry path opening between two tall walls of sea water" },
  { slug: "baby-musa-in-the-river", page: 1, alt: "A small basket floating on a quiet river at night" },
  { slug: "ibrahim-looks-at-the-sky", page: 8, alt: "Prophet Ibrahim pointing at a full moon above the desert" },
  { slug: "dawud-and-the-mountains", page: 4, alt: "Birds circling in the sky above Prophet Dawud" },
  { slug: "adam-learns-the-names", page: 12, alt: "Planets above a sea full of coral and fish" },
  { slug: "night-better-than-a-thousand-months", page: 1, alt: "A small town under a crescent moon" },
];

export function getHeroStories(): HeroStory[] {
  return HERO_STORIES.map(({ slug, page, alt }) => {
    const story = getStoryBySlug(slug);
    if (!story) throw new Error(`Homepage hero: no story "${slug}"`);
    return { slug, title: story.title, image: `/illustrations/${slug}/page-${String(page).padStart(2, "0")}.webp`, alt };
  });
}

/** Every story in the short form the age picker needs. */
export function getPickerStories(): PickerStory[] {
  return getAllStories().map((s) => ({
    slug: s.slug,
    title: s.title,
    tier: s.age_tier,
    minutes: readAloudMinutes(s.pages.map((p) => p.text)),
    cover: getCoverThumb(s.slug),
  }));
}

// Newest prophet stories, in the order they appear on the homepage shelf.
const NEW_PROPHET_STORIES = [
  "hajar-and-the-water-of-zamzam",
  "ibrahim-and-the-cool-fire",
  "yusuf-and-the-seven-years",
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
