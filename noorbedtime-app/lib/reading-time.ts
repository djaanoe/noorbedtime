/** A calm bedtime pace. Quicker reading is nearer 150 words a minute. */
const WORDS_PER_MINUTE = 130;

/**
 * Minutes it takes to read a story aloud, counted from its text.
 * Use this for any time shown to parents. `reading_time_minutes` in the story
 * files runs far longer than the text, and only sorts the reading-time pages.
 */
export function readAloudMinutes(pageTexts: string[]): number {
  const words = pageTexts.reduce((sum, text) => sum + text.split(/\s+/).filter(Boolean).length, 0);
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
