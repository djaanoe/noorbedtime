// Story files keep their own fine-grained theme; pages are built per hub so none is thin.
export const THEME_HUBS: Record<string, { label: string; intro: string; themes: string[] }> = {
  "patience": {
    label: "Patience",
    intro: "Waiting, trying again and staying steady when things are hard. These stories show children that sabr is something they can practise every day.",
    themes: ["patience", "resilience", "discipline", "dedication"],
  },
  "kindness": {
    label: "Kindness and Mercy",
    intro: "Gentleness to people and animals, from the Prophet ﷺ returning baby birds to their mother to small favours at home.",
    themes: ["kindness", "compassion", "mercy", "respect"],
  },
  "trust-in-allah": {
    label: "Trust in Allah",
    intro: "Stories about relying on Allah when the way ahead looks closed, and finding the courage to take the next step.",
    themes: ["trust_in_allah", "trust", "faith", "courage", "guidance"],
  },
  "forgiveness": {
    label: "Forgiveness and Peace",
    intro: "Saying sorry, letting go and making peace, with Allah and with the people around us.",
    themes: ["forgiveness", "repentance", "peace", "unity"],
  },
  "honesty": {
    label: "Honesty and Justice",
    intro: "Telling the truth, being fair and looking after what we are trusted with.",
    themes: ["honesty", "justice", "responsibility"],
  },
  "wisdom": {
    label: "Wisdom and Knowledge",
    intro: "Learning, asking good questions and thinking about why we are here.",
    themes: ["wisdom", "knowledge", "reflection", "self-reflection", "purpose", "heritage"],
  },
  "gratitude": {
    label: "Gratitude",
    intro: "Noticing the blessings around us and thanking Allah for them, big and small.",
    themes: ["gratitude", "wonder"],
  },
  "generosity": {
    label: "Generosity",
    intro: "Sharing food, welcoming guests and giving even when we have little.",
    themes: ["generosity", "hospitality"],
  },
  "humility": {
    label: "Humility and Obedience",
    intro: "Listening, staying humble and following what is right even when we think we know better.",
    themes: ["humility", "obedience"],
  },
};

export function themeToSlug(theme: string): string {
  const raw = theme.replace(/-/g, "_");
  const hub = Object.entries(THEME_HUBS).find(([, h]) =>
    h.themes.some((t) => t.replace(/-/g, "_") === raw)
  );
  if (!hub) throw new Error(`Theme "${theme}" is not in any hub in lib/themes.ts`);
  return hub[0];
}
