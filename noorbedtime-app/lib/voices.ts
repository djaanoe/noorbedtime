export const VOICES = [
  { id: "heart", label: "Woman" },
  { id: "puck", label: "Man" },
] as const;

export type VoiceId = (typeof VOICES)[number]["id"];

/** For each voice, the second at which every page starts in that recording. */
export type StoryAudio = Record<VoiceId, number[]>;
