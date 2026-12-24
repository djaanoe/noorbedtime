export interface ProphetSummary {
  name: string;
  /** Name used in English Bibles, where it differs. */
  english?: string;
  arabic: string;
  lesson: string;
  quran: string;
  /** Slug in lib/prophets.ts, for prophets that have their own page. */
  page?: string;
}

// The 25 prophets mentioned by name in the Quran, in the traditional order.
export const ALL_PROPHETS: ProphetSummary[] = [
  { name: "Adam", arabic: "آدم", lesson: "The first human and the first prophet. Allah taught him the names of all things, and accepted his repentance when he said sorry.", quran: "2:30-37", page: "prophet-adam" },
  { name: "Idris", arabic: "إدريس", lesson: "The Quran calls him a man of truth and one of the patient, raised by Allah to a high place.", quran: "19:56-57, 21:85" },
  { name: "Nuh", english: "Noah", arabic: "نوح", lesson: "He called his people to Allah for 950 years and built the ark. He teaches children to keep going with patience.", quran: "11:25-48, 29:14", page: "prophet-nuh" },
  { name: "Hud", arabic: "هود", lesson: "He advised the strong people of 'Aad to be thankful to Allah, and stayed polite when they called him foolish.", quran: "11:50-60", page: "prophet-hud" },
  { name: "Salih", arabic: "صالح", lesson: "He asked the people of Thamud to look after the she-camel of Allah and share the water with her.", quran: "7:73-79", page: "prophet-salih" },
  { name: "Ibrahim", english: "Abraham", arabic: "إبراهيم", lesson: "He refused to worship idols, and Allah made the fire cool and safe for him. He teaches trust in Allah.", quran: "21:51-69", page: "prophet-ibrahim" },
  { name: "Lut", english: "Lot", arabic: "لوط", lesson: "He was a trustworthy messenger who kept calling his people to do right, and asked them for no payment.", quran: "26:160-170" },
  { name: "Ismail", english: "Ishmael", arabic: "إسماعيل", lesson: "He was true to his promise, and he helped his father Ibrahim raise the foundations of the Kaaba.", quran: "19:54-55, 2:127" },
  { name: "Ishaq", english: "Isaac", arabic: "إسحاق", lesson: "He was the good news Allah gave to Ibrahim: a son who would be a prophet and one of the righteous.", quran: "37:112-113" },
  { name: "Yaqub", english: "Jacob", arabic: "يعقوب", lesson: "He missed his son Yusuf for years, took his sadness to Allah, and told his sons never to lose hope in Him.", quran: "12:18, 12:86-87" },
  { name: "Yusuf", english: "Joseph", arabic: "يوسف", lesson: "His brothers threw him into a well. Years later he forgave them. His story fills a whole surah.", quran: "12:1-101", page: "prophet-yusuf" },
  { name: "Ayyub", english: "Job", arabic: "أيوب", lesson: "He stayed patient through illness and loss, and asked Allah for help with beautiful words.", quran: "21:83-84", page: "prophet-ayyub" },
  { name: "Shu'ayb", arabic: "شعيب", lesson: "He taught the people of Madyan to be fair when they bought and sold, and to give full measure.", quran: "11:84-88" },
  { name: "Musa", english: "Moses", arabic: "موسى", lesson: "He stood up to Pharaoh, and Allah parted the sea for him and his people. He teaches courage.", quran: "26:10-68", page: "prophet-musa" },
  { name: "Harun", english: "Aaron", arabic: "هارون", lesson: "He was the brother of Musa, a clear speaker who helped him carry the message.", quran: "28:34, 19:53" },
  { name: "Dhul-Kifl", arabic: "ذو الكفل", lesson: "The Quran praises him as one of the patient and one of the outstanding.", quran: "21:85-86, 38:48" },
  { name: "Dawud", english: "David", arabic: "داوود", lesson: "The mountains and the birds praised Allah along with him, and Allah made iron soft in his hands.", quran: "34:10-11" },
  { name: "Sulayman", english: "Solomon", arabic: "سليمان", lesson: "He understood the speech of an ant, smiled, and thanked Allah for His blessings.", quran: "27:16-19", page: "prophet-sulayman" },
  { name: "Ilyas", english: "Elijah", arabic: "إلياس", lesson: "He asked his people why they called on an idol and left Allah, the best of creators.", quran: "37:123-132" },
  { name: "Al-Yasa", english: "Elisha", arabic: "اليسع", lesson: "The Quran names him among those Allah preferred, and among the outstanding.", quran: "6:86, 38:48" },
  { name: "Yunus", english: "Jonah", arabic: "يونس", lesson: "Inside the great fish he called out to Allah and said sorry, and Allah saved him.", quran: "21:87-88", page: "prophet-yunus" },
  { name: "Zakariya", english: "Zechariah", arabic: "زكريا", lesson: "He was very old when he quietly asked Allah for a child, and Allah gave him Yahya.", quran: "19:2-11" },
  { name: "Yahya", english: "John", arabic: "يحيى", lesson: "He was given wisdom while he was still a boy, and he was kind to his parents.", quran: "19:12-15" },
  { name: "Isa", english: "Jesus", arabic: "عيسى", lesson: "The son of Maryam, who spoke in the cradle by Allah's permission and was good to his mother.", quran: "19:27-33" },
  { name: "Muhammad ﷺ", arabic: "محمد", lesson: "The last of the prophets, sent as a mercy to the worlds and the best example for us to follow.", quran: "21:107, 33:21, 33:40", page: "prophet-muhammad" },
];
