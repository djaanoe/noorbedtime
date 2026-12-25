/**
 * "When your child asks": short answers a parent can say out loud, per story.
 *
 * Rules for every entry:
 * - Each answer names where it comes from and links to it. No source, no answer.
 * - If the Quran or hadith does not say, the answer says so. Never guess.
 * - Questions of religious ruling, or where scholars disagree, go to a local imam.
 */

export type AnswerOrigin = "quran" | "hadith" | "scholars" | "not_told" | "pictures";

export const ORIGIN_LABELS: Record<AnswerOrigin, string> = {
  quran: "In the Quran",
  hadith: "In a hadith",
  scholars: "Scholars' explanation",
  not_told: "The Quran does not say",
  pictures: "About our pictures",
};

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideQuestion {
  question: string;
  /** One to three short sentences, worded so a parent can say them as they are. */
  say: string;
  /** Background for the parent, or for an older child who keeps asking. */
  more?: string;
  origin: AnswerOrigin;
  sources: GuideSource[];
}

export interface StoryGuide {
  questions: GuideQuestion[];
  talk: { question: string; starter: string; takeaway: string };
}

/** quran("37:139") or quran("37:139-148") */
const quran = (ref: string): GuideSource => ({
  label: `Quran ${ref}`,
  url: `https://quran.com/${ref.replace(":", "/")}`,
});

const ibnKathir = (ref: string): GuideSource => ({
  label: `Tafsir Ibn Kathir on ${ref}`,
  url: `https://quran.com/${ref}/tafsirs/en-tafisr-ibn-kathir`,
});

const COLLECTIONS = {
  bukhari: "Sahih al-Bukhari",
  muslim: "Sahih Muslim",
  abudawud: "Sunan Abi Dawud",
  tirmidhi: "Jami at-Tirmidhi",
};
const hadith = (collection: keyof typeof COLLECTIONS, number: string): GuideSource => ({
  label: `${COLLECTIONS[collection]} ${number}`,
  url: `https://sunnah.com/${collection}:${number}`,
});

const goldFace: GuideQuestion = {
  question: "Why is his face gold?",
  say: "We have no picture that shows what he really looked like, so we don't draw his face. It is our way of showing respect.",
  more: "Some families prefer no pictures of prophets at all. The story works just as well read aloud without the pictures.",
  origin: "pictures",
  sources: [],
};

const prophetNotDrawn: GuideQuestion = {
  question: "Why can't I see the Prophet in the pictures?",
  say: "We never draw the Prophet Muhammad, peace be upon him. We leave him out to show our love and respect.",
  origin: "pictures",
  sources: [],
};

const GUIDES: Record<string, StoryGuide> = {
  "yunus-and-the-big-fish": {
    questions: [
      {
        question: "Is Yunus the same as Jonah?",
        say: "Yes. Yunus is his name in Arabic, and Jonah is his name in English. He was one of Allah's messengers.",
        origin: "quran",
        sources: [quran("37:139")],
      },
      {
        question: "Why did Yunus leave?",
        say: "He was upset because his people would not listen, so he went away. Later he was sorry, and he called out to Allah.",
        more: "The Quran says he went off in anger. The reason, that his people had turned down his message, comes from scholars who explain the Quran.",
        origin: "scholars",
        sources: [quran("21:87"), ibnKathir("21:87")],
      },
      {
        question: "Was it a whale?",
        say: "The Quran calls it a big fish. It does not tell us which kind, so nobody knows for sure.",
        more: "The Arabic word is al-hut. Many people picture a whale.",
        origin: "not_told",
        sources: [quran("37:142")],
      },
      {
        question: "How did he stay alive inside the fish?",
        say: "Allah kept him safe. Allah can do anything, even things we can't explain.",
        more: "The Quran does not describe how he breathed or ate. It does say he would have stayed inside if he had not been someone who praised Allah.",
        origin: "quran",
        sources: [quran("37:143-145")],
      },
      {
        question: "How long was he in there?",
        say: "The Quran does not tell us. It tells us what he did there: he called out to Allah.",
        more: "You may hear different numbers of days. The Quran itself does not give one.",
        origin: "not_told",
        sources: [quran("21:87")],
      },
      {
        question: "Did Allah forgive him?",
        say: "Yunus turned back to Allah, and Allah answered him and saved him. Then Allah chose him and made him one of the righteous.",
        origin: "quran",
        sources: [quran("21:88"), quran("68:50")],
      },
      {
        question: "Can I say his prayer too?",
        say: "Yes. The Prophet Muhammad, peace be upon him, taught that any Muslim can call on Allah with it.",
        origin: "hadith",
        sources: [hadith("tirmidhi", "3505")],
      },
      goldFace,
    ],
    talk: {
      question: "When you feel scared or alone, what would you like to say to Allah?",
      starter: "I'll go first. When I'm worried, I ask Allah to help me.",
      takeaway: "Yunus called out to Allah in the darkest place, and Allah heard him.",
    },
  },

  "adam-learns-the-names": {
    questions: [
      {
        question: "What was Adam made from?",
        say: "Allah made Adam from earth, from clay. Then Allah said \"Be,\" and he was.",
        origin: "quran",
        sources: [quran("15:26"), quran("3:59")],
      },
      {
        question: "What names did Adam learn?",
        say: "The Quran says Allah taught him the names, all of them. It does not give us a list.",
        more: "Ibn Kathir explains it as the names of everything: people, animals, sky, land, sea, even a plate and a pot.",
        origin: "quran",
        sources: [quran("2:31"), ibnKathir("2:31")],
      },
      {
        question: "What are angels?",
        say: "Angels are made from light. They always do what Allah tells them to do.",
        origin: "hadith",
        sources: [hadith("muslim", "2996"), quran("66:6")],
      },
      {
        question: "Why did the angels bow to Adam? Don't we only bow to Allah?",
        say: "We worship only Allah. The angels bowed because Allah told them to, to honour Adam. They were not worshipping him.",
        origin: "scholars",
        sources: [quran("2:34"), ibnKathir("2:34")],
      },
      {
        question: "Who is Iblis? Was he a bad angel?",
        say: "He was not an angel. The Quran says he was one of the jinn. He was too proud to do what Allah asked.",
        more: "Iblis is the name of Shaytan, or Satan. If your child is frightened, you can add that we ask Allah to protect us, and Allah is stronger than anything.",
        origin: "quran",
        sources: [quran("18:50"), quran("2:34")],
      },
      {
        question: "Did Adam have a wife?",
        say: "Yes. Her name was Hawwa. In English people call her Eve.",
        more: "The Quran speaks of Adam's wife without giving her name. The name Hawwa comes from hadith.",
        origin: "hadith",
        sources: [quran("4:1"), hadith("bukhari", "3330")],
      },
      goldFace,
    ],
    talk: {
      question: "What is something new you learned today?",
      starter: "I'll go first. Today I learned something I didn't know this morning.",
      takeaway: "Adam knew the names because Allah taught him. Everything we learn is a gift.",
    },
  },

  "nuh-and-the-great-ship": {
    questions: [
      {
        question: "Is Nuh the same as Noah?",
        say: "Yes. Nuh is his name in Arabic, and Noah is his name in English.",
        origin: "quran",
        sources: [quran("29:14")],
      },
      {
        question: "Did he really stay with them for 950 years?",
        say: "Yes, the Quran says a thousand years minus fifty. That is a very, very long time to keep trying.",
        origin: "quran",
        sources: [quran("29:14")],
      },
      {
        question: "Which animals were on the ship?",
        say: "The Quran says two of every kind. It does not name them, so we can only imagine which ones.",
        origin: "quran",
        sources: [quran("11:40")],
      },
      {
        question: "How big was the ship?",
        say: "The Quran does not tell us its size. It says it was made with planks and nails.",
        origin: "not_told",
        sources: [quran("54:13")],
      },
      {
        question: "Did everyone in his family get on?",
        say: "No. One of his sons would not come, even when Nuh called him. That was very sad for Nuh.",
        more: "The Quran says the son was among those who drowned. Our story leaves this out because it is heavy for bedtime. You can decide how much to tell.",
        origin: "quran",
        sources: [quran("11:42-46")],
      },
      {
        question: "Why did Allah send the flood?",
        say: "Nuh's people kept doing wrong for a very long time and would not listen. Allah saved Nuh and everyone who was with him on the ship.",
        origin: "quran",
        sources: [quran("29:14-15"), quran("71:5-7")],
      },
      {
        question: "Where is Mount Judi?",
        say: "The Quran gives us the mountain's name, but not where it is.",
        more: "Ibn Kathir passes on an early explanation that it is in al-Jazirah, the north of Mesopotamia, around today's Iraq, Syria and Turkey.",
        origin: "scholars",
        sources: [quran("11:44"), ibnKathir("11:44")],
      },
      goldFace,
    ],
    talk: {
      question: "What is something hard that you want to keep trying?",
      starter: "I'll go first. Something is hard for me too, and I'm going to try again tomorrow.",
      takeaway: "Nuh kept going even when people laughed, and Allah took care of him.",
    },
  },

  "hud-and-the-strong-wind": {
    questions: [
      {
        question: "Will a wind like that come to us?",
        say: "The wind you hear at night is not that wind. Allah also sends winds that bring us rain and good things.",
        more: "When a strong wind blew, the Prophet Muhammad, peace be upon him, asked Allah for the good in it and for protection from any harm in it. You can do the same together.",
        origin: "quran",
        sources: [quran("30:46"), hadith("muslim", "899b")],
      },
      {
        question: "Who were the people of 'Aad?",
        say: "They lived a long time ago, after the time of Nuh. They were big and strong, and famous for their tall pillars.",
        origin: "quran",
        sources: [quran("7:69"), quran("89:6-8")],
      },
      {
        question: "Where did they live?",
        say: "The Quran calls the place al-Ahqaf. Scholars say it was a land of sand hills in Yemen.",
        origin: "scholars",
        sources: [quran("46:21"), ibnKathir("46:21")],
      },
      {
        question: "Why were they punished?",
        say: "Hud warned them kindly, but they said no to Allah's signs and followed cruel leaders instead.",
        origin: "quran",
        sources: [quran("11:59")],
      },
      {
        question: "What happened to Hud?",
        say: "Allah kept him safe, and everyone who believed with him.",
        origin: "quran",
        sources: [quran("11:58"), quran("7:72")],
      },
      goldFace,
    ],
    talk: {
      question: "What are you good at that you want to thank Allah for?",
      starter: "I'll go first. I'm thankful that Allah gave me hands that can hug you.",
      takeaway: "Being strong is a gift from Allah. It should make us thankful, not proud.",
    },
  },

  "salih-and-the-she-camel": {
    questions: [
      {
        question: "Where did the she-camel come from?",
        say: "Allah sent her as a sign, so people would know Salih was telling the truth.",
        more: "The Quran does not describe how she came. Ibn Kathir passes on that she came out of a rock after the people asked Salih for a miracle.",
        origin: "quran",
        sources: [quran("7:73"), ibnKathir("7:73")],
      },
      {
        question: "Why did they hurt her?",
        say: "They did not want to listen to Salih. One of them hurt her, and the others had called him to do it.",
        origin: "quran",
        sources: [quran("54:29"), quran("91:11-14")],
      },
      {
        question: "How did they share the water?",
        say: "They took turns. One day was for the camel to drink, and one day was for the people.",
        origin: "quran",
        sources: [quran("26:155"), quran("54:28")],
      },
      {
        question: "What was the camel's name?",
        say: "The Quran does not give her a name. It calls her \"the she-camel of Allah.\"",
        origin: "not_told",
        sources: [quran("7:73")],
      },
      {
        question: "What happened to Salih?",
        say: "Allah kept him safe, and everyone who believed with him.",
        origin: "quran",
        sources: [quran("11:66")],
      },
      {
        question: "Is their place still there?",
        say: "The Quran calls it al-Hijr. Long after, the Prophet Muhammad, peace be upon him, passed by it on a journey.",
        more: "He told his companions not to go into those homes unless they were weeping, to remember what happened there.",
        origin: "hadith",
        sources: [quran("15:80"), hadith("bukhari", "3380")],
      },
      goldFace,
    ],
    talk: {
      question: "Which animal would you like to be gentle with?",
      starter: "I'll go first. I'd like to be gentle with the cats on our street.",
      takeaway: "Animals belong to Allah. We share with them and never hurt them.",
    },
  },

  "ibrahim-looks-at-the-sky": {
    questions: [
      {
        question: "Did Ibrahim really think the star was his Lord?",
        say: "He was helping his people think. He wanted them to see that a star goes away, but Allah never does.",
        more: "This is how Ibn Kathir explains it: Ibrahim was debating with his people. In the verses he ends by telling them he is free from what they worship.",
        origin: "scholars",
        sources: [quran("6:76-79"), ibnKathir("6:76")],
      },
      {
        question: "Can we see Allah?",
        say: "Not in this life. Allah sees us all the time. The Quran tells us that some people will look at Allah in the next life.",
        origin: "quran",
        sources: [quran("6:103"), quran("75:22-23")],
      },
      {
        question: "What is an idol?",
        say: "It is a statue that people pray to. Ibrahim asked them, \"Can it hear you? Can it help you?\"",
        origin: "quran",
        sources: [quran("21:52"), quran("26:70-74")],
      },
      {
        question: "Was his father angry with him?",
        say: "Yes, his father sent him away. Ibrahim still answered with \"Peace be upon you\" and said he would pray for him.",
        more: "The father threatened to stone him. You may want to leave that part for when your child is older.",
        origin: "quran",
        sources: [quran("19:42-47")],
      },
      {
        question: "Can I still love the moon and the stars?",
        say: "Of course. They are signs that Allah made. We enjoy them, and we pray only to the One who made them.",
        origin: "quran",
        sources: [quran("41:37")],
      },
      {
        question: "Is Ibrahim the same as Abraham?",
        say: "Yes. Abraham is his name in English. The Quran says Allah took him as a close friend.",
        origin: "quran",
        sources: [quran("4:125")],
      },
      goldFace,
    ],
    talk: {
      question: "What is the most beautiful thing Allah made that you saw today?",
      starter: "I'll go first. I looked at the sky today, and I thought about who made it.",
      takeaway: "Stars, moon and sun come and go. Allah made them all, and Allah is always there.",
    },
  },

  "baby-musa-in-the-river": {
    questions: [
      {
        question: "Would you ever put me in a river?",
        say: "No, never. Allah gave Musa's mother a special message and promised to bring him back. You are staying right here with me.",
        origin: "quran",
        sources: [quran("28:7")],
      },
      {
        question: "Why did his mother put him in the river?",
        say: "She was afraid for him, and Allah told her what to do to keep him safe. She trusted Allah.",
        more: "In another verse Allah told her to put him in a chest first, and then in the river.",
        origin: "quran",
        sources: [quran("28:7"), quran("20:39")],
      },
      {
        question: "Why was Pharaoh so cruel?",
        say: "He thought he was greater than everyone, and he hurt people who were weaker. Allah was watching, and Allah helped them.",
        more: "The Quran says Pharaoh was killing the newborn sons of Musa's people. Our story only says he was harming them, so you can choose how much to tell.",
        origin: "quran",
        sources: [quran("28:4-6")],
      },
      {
        question: "Did his mother get him back?",
        say: "Yes. Musa would not drink milk from anyone else, so he was brought back to her. Allah kept His promise.",
        origin: "quran",
        sources: [quran("28:12-13")],
      },
      {
        question: "Was Pharaoh's wife good?",
        say: "Yes. She believed in Allah, and she asked Him for a house in Paradise. Her name was Asiyah.",
        more: "The Quran calls her an example for people who believe. Her name comes from hadith.",
        origin: "quran",
        sources: [quran("66:11"), hadith("bukhari", "3411")],
      },
      {
        question: "What was his sister's name?",
        say: "The Quran does not tell us in this story. It tells us she was clever and brave, and watched over her brother.",
        more: "\"Clever and brave\" is our way of putting it. The verses say she followed him from a distance without being noticed, and then offered to find him a family.",
        origin: "not_told",
        sources: [quran("28:11-12")],
      },
      goldFace,
    ],
    talk: {
      question: "Is there something you are worried about tonight?",
      starter: "I'll go first. I worry sometimes too, and then I ask Allah to look after us.",
      takeaway: "Musa's mother was worried, and Allah kept His promise to her.",
    },
  },

  "musa-and-the-parting-sea": {
    questions: [
      {
        question: "How did the sea open?",
        say: "Allah told Musa to strike it with his staff, and it split. The staff did not do it. Allah did.",
        origin: "quran",
        sources: [quran("26:63")],
      },
      {
        question: "Which sea was it?",
        say: "The Quran just calls it \"the sea.\" It does not give the name in this story.",
        more: "You will often hear that it was the Red Sea. That name is not in these verses.",
        origin: "not_told",
        sources: [quran("26:63")],
      },
      {
        question: "Was Musa scared?",
        say: "His people were scared. Musa told them, \"My Lord is with me. He will guide me.\"",
        origin: "quran",
        sources: [quran("26:61-62")],
      },
      {
        question: "What happened to Pharaoh?",
        say: "He was drowned. At the very end he said he believed, but he had waited until it was too late.",
        origin: "quran",
        sources: [quran("10:90-92")],
      },
      {
        question: "Is this the same Musa as the baby in the river?",
        say: "Yes, the same Musa, now grown up. In English people call him Moses.",
        origin: "quran",
        sources: [quran("28:7"), quran("26:52")],
      },
      {
        question: "Do we still remember that day?",
        say: "Yes. It is the day of Ashura. The Prophet Muhammad, peace be upon him, fasted on it and told Muslims to fast too.",
        more: "Once fasting in Ramadan was required, fasting on Ashura became a choice.",
        origin: "hadith",
        sources: [hadith("bukhari", "2004"), hadith("bukhari", "2002")],
      },
      goldFace,
    ],
    talk: {
      question: "When did something feel too hard, and then it got better?",
      starter: "I'll go first. Something felt too hard for me once, and Allah helped me through it.",
      takeaway: "When there seemed to be no way out, Musa trusted that Allah was with him.",
    },
  },

  "yusuf-forgives-his-brothers": {
    questions: [
      {
        question: "Why were his brothers mean to him?",
        say: "They were jealous. They thought their father loved Yusuf more than them.",
        origin: "quran",
        sources: [quran("12:8-9")],
      },
      {
        question: "How did he get out of the well?",
        say: "Some travellers stopped for water. They let down a bucket, and they found Yusuf!",
        more: "The Quran then says they sold him for a few coins, and that is how he came to live in Egypt.",
        origin: "quran",
        sources: [quran("12:19-21")],
      },
      {
        question: "How did he get such an important job?",
        say: "The king trusted him. Yusuf asked to look after the food stores, because he knew how to take care of them.",
        origin: "quran",
        sources: [quran("12:54-55")],
      },
      {
        question: "Did he see his father again?",
        say: "Yes. His father had lost his sight from sadness. Yusuf's shirt was laid over his face and he could see again. Then the whole family came to Egypt.",
        origin: "quran",
        sources: [quran("12:84"), quran("12:93-100")],
      },
      {
        question: "Do I have to forgive someone who hurts me?",
        say: "Forgiving is a beautiful thing, and Allah rewards it. But always tell me if someone hurts you, so I can help keep you safe.",
        more: "The Quran allows a fair response to a wrong, and says the one who pardons and makes peace has a reward from Allah. Telling a grown-up is our own advice to families.",
        origin: "quran",
        sources: [quran("42:40")],
      },
      {
        question: "Is Yusuf the same as Joseph?",
        say: "Yes. Joseph is his name in English. His father was the prophet Yaqub, or Jacob.",
        origin: "quran",
        sources: [quran("12:4-6")],
      },
      goldFace,
    ],
    talk: {
      question: "Is there someone you want to make up with?",
      starter: "I'll go first. If I was grumpy with you today, I'm sorry.",
      takeaway: "Yusuf could have punished his brothers. He chose to forgive them.",
    },
  },

  "the-first-word-was-read": {
    questions: [
      {
        question: "Who was the angel?",
        say: "The angel was Jibril. In English people call him Gabriel. Allah sent him to bring the Quran to the Prophet Muhammad, peace be upon him.",
        origin: "quran",
        sources: [quran("2:97"), hadith("bukhari", "3")],
      },
      {
        question: "Why couldn't the Prophet read?",
        say: "He had never learned to read or write. So people could know the Quran came from Allah and that he did not make it up.",
        origin: "quran",
        sources: [quran("29:48"), quran("7:157")],
      },
      {
        question: "Was he scared?",
        say: "Yes, his heart was beating fast. He went home to Khadijah, and she comforted him. Even the best people need a hug sometimes.",
        more: "The hadith says he asked to be covered, and Khadijah covered him until the fear passed. The hug is our way of saying it to a child.",
        origin: "hadith",
        sources: [hadith("bukhari", "3")],
      },
      {
        question: "Who was Khadijah?",
        say: "She was his wife. When he was afraid, she told him Allah would never let him down, because he was so good to people.",
        origin: "hadith",
        sources: [hadith("bukhari", "3")],
      },
      {
        question: "How old was he?",
        say: "He was forty years old when the Quran began to come to him.",
        origin: "hadith",
        sources: [hadith("bukhari", "3902")],
      },
      {
        question: "Did the whole Quran come that night?",
        say: "No, only the first few verses. The rest came little by little, over many years.",
        origin: "quran",
        sources: [quran("96:1-5"), quran("17:106")],
      },
      {
        question: "Why do we say \"peace be upon him\"?",
        say: "Because Allah asks us to in the Quran. It is a little prayer for the Prophet every time we say his name.",
        origin: "quran",
        sources: [quran("33:56")],
      },
      prophetNotDrawn,
    ],
    talk: {
      question: "What would you love to learn tomorrow?",
      starter: "I'll go first. I want to learn one new thing about the Quran.",
      takeaway: "The first word of the Quran to come down was \"Read.\" Every new thing we learn is a good way to follow it.",
    },
  },

  "give-the-little-birds-back": {
    questions: [
      {
        question: "Did the mother bird get her babies back?",
        say: "The Prophet, peace be upon him, saw that she was upset, and he told the men to give her babies back.",
        origin: "hadith",
        sources: [hadith("abudawud", "2675")],
      },
      {
        question: "Were the men bad?",
        say: "They made a mistake. The Prophet did not leave it there. He told them how to put it right.",
        origin: "hadith",
        sources: [hadith("abudawud", "2675")],
      },
      {
        question: "Can we keep a bird as a pet?",
        say: "A little boy the Prophet knew had a small bird, and the Prophet used to ask him about it. If we keep an animal, we have to look after it well.",
        more: "In another hadith a woman was punished because she shut a cat in and did not feed it. If you want to know the ruling on keeping a certain animal, ask your local imam.",
        origin: "hadith",
        sources: [hadith("bukhari", "6203"), hadith("bukhari", "3318")],
      },
      {
        question: "Does Allah reward us for being kind to animals?",
        say: "Yes. A man once gave water to a thirsty dog, and Allah forgave him. The Prophet said there is a reward for being kind to any living thing.",
        origin: "hadith",
        sources: [hadith("bukhari", "2363")],
      },
      {
        question: "What happened to the ants?",
        say: "Someone had burnt their home. The Prophet told them nobody should punish with fire except Allah, the Lord of fire.",
        origin: "hadith",
        sources: [hadith("abudawud", "2675")],
      },
      {
        question: "How do we know this story?",
        say: "Abdullah ibn Mas'ud was there. He told other people, and they passed it on until it was written down. That is called a hadith.",
        origin: "hadith",
        sources: [hadith("abudawud", "2675")],
      },
      prophetNotDrawn,
    ],
    talk: {
      question: "How can we be kind to an animal tomorrow?",
      starter: "I'll go first. I could put out some water for the birds.",
      takeaway: "The Prophet, peace be upon him, noticed when even a little bird was sad.",
    },
  },
};

export function getGuide(slug: string): StoryGuide | null {
  return GUIDES[slug] ?? null;
}
