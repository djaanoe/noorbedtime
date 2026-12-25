import { getAllStories } from "@/lib/stories";

/** Number of stories rounded down to the ten, counted from the story files at build time. */
const ROUNDED = Math.floor(getAllStories().length / 10) * 10;

/** For copy such as "70+ stories". Use this instead of typing a number. */
export const STORY_COUNT = `${ROUNDED}+`;
