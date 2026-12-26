import { getAllPosts, BlogPost } from "@/lib/blog";
import { getStoryBySlug, getStoriesByProphet } from "@/lib/stories";
import { Story } from "@/types";
import { PROPHETS, ProphetMeta } from "@/lib/prophets";

// Hand-picked stories each guide links to (slugs of files in /stories).
const BLOG_STORIES: Record<string, string[]> = {
  "best-islamic-bedtime-stories-for-kids": [
    "banana-lesson-kindness",
    "little-ant-big-thank-you",
    "prophet-smile",
    "light-of-patience-yusuf",
  ],
  "prophet-stories-for-children": [
    "cave-of-courage",
    "light-of-patience-yusuf",
    "shepherd-lost-lamb",
    "shepherd-promise",
  ],
  "how-to-teach-islamic-values-to-kids": [
    "honest-fisherman",
    "echo-of-kindness",
    "boy-shared-last-date",
    "grateful-hearts",
  ],
  "quran-stories-for-kids": [
    "light-of-patience-yusuf",
    "little-ant-big-thank-you",
    "fortress-of-faith",
    "cave-of-courage",
    "talut-and-the-river",
    "luqman-teaches-his-son",
  ],
  "muslim-bedtime-routine-for-kids": [
    "dawn-prayer-promise",
    "moon-friendship",
    "night-star-secret",
    "rainbow-after-rain",
  ],
  "islamic-stories-for-ramadan": [
    "from-suhoor-to-iftar",
    "the-woollen-toys",
    "night-better-than-a-thousand-months",
    "boy-shared-last-date",
    "looking-for-the-new-moon",
    "the-gate-called-ar-rayyan",
  ],
  "prophet-muhammad-stories-for-children": [
    "cave-of-courage",
    "prophet-smile",
    "forgotten-well",
    "spider-lesson",
    "the-camel-who-cried",
    "one-bowl-of-milk",
  ],
  "islamic-stories-about-gratitude-for-kids": [
    "little-ant-big-thank-you",
    "grateful-hearts",
    "banana-lesson-kindness",
    "boy-shared-last-date",
  ],
  "quran-stories-for-toddlers": [
    "little-ant-big-thank-you",
    "bird-trust",
    "lion-mercy",
    "twin-butterflies",
    "looking-for-the-new-moon",
  ],
  "prophet-yusuf-story-for-kids": [
    "light-of-patience-yusuf",
    "well-of-kindness",
    "mender-of-hearts",
    "traveler-thirst",
    "yusuf-and-the-seven-years",
  ],
};

export function getStoriesForPost(postSlug: string): Story[] {
  return (BLOG_STORIES[postSlug] ?? [])
    .map((s) => getStoryBySlug(s))
    .filter((s): s is Story => s !== null);
}

export function getPostsForStory(storySlug: string): BlogPost[] {
  const slugs = Object.entries(BLOG_STORIES)
    .filter(([, stories]) => stories.includes(storySlug))
    .map(([post]) => post);
  return getAllPosts().filter((p) => slugs.includes(p.slug));
}

export function getProphetsForStory(storySlug: string): ProphetMeta[] {
  return Object.values(PROPHETS).filter((p) =>
    getStoriesByProphet(p.slug).some((s) => s.slug === storySlug)
  );
}

