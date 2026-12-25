export const RAMADAN_PATH = "/ramadan-stories-for-kids";

export interface RamadanNight {
  slug: string;
  /** One question to ask after the story. Stories with a parent guide use the question from there. */
  ask: string;
}

export interface RamadanPart {
  id: string;
  title: string;
  intro: string;
  nights: RamadanNight[];
}

// One story per night, ten nights per part. Prophets appear in the order they are
// usually told, and the story of Laylat al-Qadr opens the last ten nights.
export const RAMADAN_PARTS: RamadanPart[] = [
  {
    id: "first-ten-nights",
    title: "Nights 1 to 10",
    intro: "Two stories about fasting to begin with, then the first prophets, from Adam to Ibrahim.",
    nights: [
      { slug: "from-suhoor-to-iftar", ask: "What are you looking forward to most at iftar?" },
      { slug: "the-woollen-toys", ask: "What helps you when you have to wait?" },
      { slug: "adam-learns-the-names", ask: "What is something new you learned today?" },
      { slug: "three-prophets-to-remember", ask: "What small good thing did you do today?" },
      { slug: "nuh-and-the-great-ship", ask: "When is it hard to keep trying?" },
      { slug: "hud-and-the-strong-wind", ask: "What did Allah give you that makes you strong?" },
      { slug: "salih-and-the-she-camel", ask: "What has someone trusted you to take care of?" },
      { slug: "ibrahim-looks-at-the-sky", ask: "What do you see in the sky tonight, and who made it?" },
      { slug: "the-guests-who-brought-good-news", ask: "Who would you like to invite for iftar?" },
      { slug: "shepherd-lost-lamb", ask: "What do you do when something is very hard?" },
    ],
  },
  {
    id: "middle-ten-nights",
    title: "Nights 11 to 20",
    intro: "The family of Yusuf, then Shu'ayb, Musa, Dawud and Sulayman. Yusuf's story runs over three nights.",
    nights: [
      { slug: "well-of-kindness", ask: "What can you do when you feel jealous?" },
      { slug: "yusuf-forgives-his-brothers", ask: "Is there someone you would like to forgive tonight?" },
      { slug: "yaqub-never-lost-hope", ask: "What are you hoping for?" },
      { slug: "shuayb-and-the-fair-scale", ask: "How can you be fair when you share something?" },
      { slug: "baby-musa-in-the-river", ask: "How do you think Musa's mother felt when he came back?" },
      { slug: "shepherd-promise", ask: "What promise did you keep this week?" },
      { slug: "musa-asks-for-his-brother", ask: "Who could you help tomorrow?" },
      { slug: "musa-and-the-parting-sea", ask: "What did Musa say when everyone was afraid?" },
      { slug: "dawud-and-the-mountains", ask: "What would you like to thank Allah for?" },
      { slug: "little-ant-big-thank-you", ask: "Who did you say thank you to today?" },
    ],
  },
  {
    id: "last-ten-nights",
    title: "Nights 21 to 30",
    intro: "Laylat al-Qadr comes first, because Muslims look for it in the last ten nights. The final story is about sharing, just before Eid.",
    nights: [
      { slug: "night-better-than-a-thousand-months", ask: "What would you like to ask Allah for tonight?" },
      { slug: "ilyas-speaks-the-truth", ask: "When is it hard to tell the truth?" },
      { slug: "yunus-and-the-big-fish", ask: "What can we say to Allah when we make a mistake?" },
      { slug: "the-quiet-prayer-of-zakariya", ask: "What would you whisper in a quiet prayer?" },
      { slug: "the-first-word-was-read", ask: "Which part of the Quran do you know by heart?" },
      { slug: "cave-of-courage", ask: "Who can you remember when you are afraid?" },
      { slug: "give-the-little-birds-back", ask: "How can you be gentle with an animal?" },
      { slug: "prophet-smile", ask: "Who did you make smile today?" },
      { slug: "honest-fisherman", ask: "What would you do if you found something that is not yours?" },
      { slug: "boy-shared-last-date", ask: "What could you share with someone for Eid?" },
    ],
  },
];

export const RAMADAN_FAQ = [
  {
    q: "What are good Ramadan stories for kids?",
    a: "Start with stories about the month itself: a day of fasting from suhoor to iftar, the children of Madinah who played with woollen toys while they learned to fast, and Laylat al-Qadr. After that, stories of the prophets in the Quran work well, because Ramadan is the month the Quran was revealed (Quran 2:185).",
  },
  {
    q: "Which story should we read on Laylat al-Qadr?",
    a: "Read The Night Better Than a Thousand Months, from Surah Al-Qadr. In this plan it is on night 21. The Prophet ﷺ told Muslims to look for Laylat al-Qadr in the odd nights of the last ten (Sahih al-Bukhari 2017), so you can read it again on nights 23, 25, 27 and 29.",
  },
  {
    q: "What if we miss a night, or Ramadan has only 29 days?",
    a: "Read two short stories the next night, or skip one. Each story stands on its own, except Yusuf's, which runs over nights 11 to 13. If the month has 29 days, keep the last story for the night of Eid.",
  },
  {
    q: "What age is this plan for?",
    a: "Most stories are for ages 6 to 8, and several are for ages 3 to 5. Each night shows its age and reading time, so you can swap a story for one that fits your child better.",
  },
];
