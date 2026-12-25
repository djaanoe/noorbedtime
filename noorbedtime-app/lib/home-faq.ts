import { STORY_COUNT } from "@/lib/story-count";

export interface HomeFaq {
  q: string;
  a: string;
}

// Single source for the visible FAQ on the homepage and its FAQPage schema.
export const HOME_FAQ: HomeFaq[] = [
  {
    q: "What are Islamic bedtime stories for kids?",
    a: "Islamic bedtime stories are short, gentle tales inspired by the Quran, Prophet traditions (Hadith), and Islamic history. They help Muslim children learn values like gratitude, patience, and kindness through the lives of prophets and companions.",
  },
  {
    q: "Where can I find free Islamic bed time stories for kids?",
    a: `Right here. NoorBedtime has ${STORY_COUNT} free, illustrated Islamic bed time stories for kids aged 3–12, from the Quran, authentic hadith and Muslim history. Pick a story by age or by theme, read it on any device, and no sign-up is needed.`,
  },
  {
    q: "How much does NoorBedtime cost?",
    a: `NoorBedtime is completely free. All ${STORY_COUNT} stories are available to every family — no account needed, no payment required.`,
  },
  {
    q: "Are the stories appropriate for young children?",
    a: "Yes. Stories are organized by age tier: Little Stars (ages 3–5), Rising Moons (ages 6–8), and Young Explorers (ages 9–12). Each tier uses age-appropriate language, pacing, and themes.",
  },
  {
    q: "Are the stories Islamically accurate?",
    a: "Every story cites its Quranic or Hadith source and is based on the Quran or authentic (sahih) hadith. We keep to the narrated text and do not invent dialogue for the prophets. Illustrations follow respectful Islamic art traditions — no faces of prophets are depicted.",
  },
  {
    q: "What devices can I use NoorBedtime on?",
    a: "NoorBedtime works on any device with a web browser — phones, tablets, and computers. No app download required.",
  },
];
