import { Story } from "@/types";
import { StoryAudio, VOICES } from "@/lib/voices";
import index from "./story-audio.json";

/**
 * Recordings come from scripts/make-story-audio.py. A story without one, or with
 * pages added since it was recorded, is shown without the Listen button.
 */
export function getStoryAudio(story: Story): StoryAudio | null {
  const audio = (index as Record<string, StoryAudio>)[story.slug];
  if (audio && VOICES.every((v) => audio[v.id].length === story.pages.length)) return audio;
  console.warn(`No up-to-date audio for "${story.slug}". Run scripts/make-story-audio.py.`);
  return null;
}
