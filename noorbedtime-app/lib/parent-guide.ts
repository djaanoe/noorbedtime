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

  "hajar-and-the-water-of-zamzam": {
    questions: [
      {
        question: "Why did Ibrahim leave them there?",
        say: "Because Allah told him to. When Hajar heard that, she said Allah would not forget them. And He didn't.",
        origin: "hadith",
        sources: [hadith("bukhari", "3364")],
      },
      {
        question: "Didn't Ibrahim love them?",
        say: "He loved them very much. As he walked away he prayed for them, and asked Allah to fill people's hearts with love for them.",
        origin: "quran",
        sources: [quran("14:37"), hadith("bukhari", "3364")],
      },
      {
        question: "Who made the water come out?",
        say: "Allah sent an angel, and the water came up from the ground.",
        origin: "hadith",
        sources: [hadith("bukhari", "3364")],
      },
      {
        question: "Why do people walk between Safa and Marwah?",
        say: "Hajar went back and forth between those two hills seven times, looking for help. Muslims walk there too, when they go for Hajj or Umrah.",
        origin: "hadith",
        sources: [hadith("bukhari", "3364"), quran("2:158")],
      },
      {
        question: "Did Ibrahim ever come back?",
        say: "Yes. When Ismail was grown up, the two of them raised the walls of the Kaaba together.",
        origin: "quran",
        sources: [quran("2:127"), hadith("bukhari", "3364")],
      },
      goldFace,
    ],
    talk: {
      question: "What do you do when something is hard and you want to give up?",
      starter: "I'll go first. I ask Allah for help, and then I try one more time.",
      takeaway: "Hajar trusted Allah, and she kept on trying.",
    },
  },

  "ibrahim-and-the-cool-fire": {
    questions: [
      {
        question: "Did the fire hurt Ibrahim?",
        say: "No. Allah told the fire to be cool and safe for him, and it was.",
        origin: "quran",
        sources: [quran("21:69")],
      },
      {
        question: "Was he scared?",
        say: "The Quran does not tell us how he felt. A companion of the Prophet told us what he said: \"Allah is enough for us, and He is the best to look after us.\"",
        origin: "hadith",
        sources: [hadith("bukhari", "4563")],
      },
      {
        question: "Why did he break the statues?",
        say: "He wanted his people to think. The statues could not speak, and they could not even look after themselves. So why pray to them?",
        origin: "quran",
        sources: [quran("21:57-67")],
      },
      {
        question: "Can I break things that other people pray to?",
        say: "No. Ibrahim was a prophet, and that was his own people. Allah tells us not even to insult what other people pray to.",
        origin: "quran",
        sources: [quran("6:108")],
      },
      {
        question: "What happened to him after that?",
        say: "Allah saved him and took him to a blessed land. Prophet Lut went with him.",
        origin: "quran",
        sources: [quran("21:71")],
      },
      goldFace,
    ],
    talk: {
      question: "When is it hard to say what is right?",
      starter: "I'll go first. It is hard for me when everyone else says something different.",
      takeaway: "Ibrahim was alone, but Allah was with him.",
    },
  },

  "yusuf-and-the-seven-years": {
    questions: [
      {
        question: "Why was Yusuf in prison?",
        say: "People told a lie about him, and he was locked up for something he did not do. Later, the truth came out.",
        origin: "quran",
        sources: [quran("12:35"), quran("12:51")],
      },
      {
        question: "How did he know what the dream meant?",
        say: "Allah taught him. Yusuf said so himself.",
        origin: "quran",
        sources: [quran("12:37")],
      },
      {
        question: "Do my dreams mean something too?",
        say: "A good dream is from Allah, so thank Him and tell someone. If you have a bad dream, ask Allah to keep you safe. It cannot hurt you.",
        origin: "hadith",
        sources: [hadith("bukhari", "6985")],
      },
      {
        question: "Who was the king?",
        say: "The Quran only calls him the king. It does not tell us his name.",
        origin: "not_told",
        sources: [quran("12:43")],
      },
      {
        question: "Did Yusuf see his family again?",
        say: "Yes. He forgave his brothers, and he welcomed his parents to Egypt.",
        origin: "quran",
        sources: [quran("12:92"), quran("12:99")],
      },
      goldFace,
    ],
    talk: {
      question: "What could we save now, so we can share it later?",
      starter: "I'll go first. We could keep a little jar for people who need help.",
      takeaway: "Yusuf planned ahead so that everyone would have something to eat.",
    },
  },

  "maryam-and-the-gift-in-her-room": {
    questions: [
      {
        question: "Is Maryam the same as Mary?",
        say: "Yes. Maryam is her name in Arabic. She is the mother of Prophet Isa, who is called Jesus in English.",
        origin: "quran",
        sources: [quran("3:45")],
      },
      {
        question: "What food did she get?",
        say: "The Quran does not say what it was. It says that it came from Allah.",
        more: "Some scholars said it was summer fruit in winter and winter fruit in summer. Our picture is only an idea of it.",
        origin: "not_told",
        sources: [quran("3:37"), ibnKathir("3:37")],
      },
      {
        question: "Who was Zakariya?",
        say: "He was a prophet, and he took care of Maryam. When he heard her answer, he asked Allah for a child of his own.",
        origin: "quran",
        sources: [quran("3:37-38")],
      },
      {
        question: "Was Maryam special?",
        say: "Yes. The angels told her that Allah had chosen her, and the Quran calls her a woman of truth.",
        origin: "quran",
        sources: [quran("3:42"), quran("5:75")],
      },
      goldFace,
    ],
    talk: {
      question: "What did you eat today that you want to thank Allah for?",
      starter: "I'll go first. I'm thankful for our dinner tonight.",
      takeaway: "Maryam knew that everything she had came from Allah.",
    },
  },

  "talut-and-the-river": {
    questions: [
      {
        question: "Is Talut in the Bible too?",
        say: "Yes. In English he is called Saul.",
        origin: "quran",
        sources: [quran("2:247")],
      },
      {
        question: "Why couldn't they drink the water?",
        say: "It was a test from Allah, to see who would listen even when they were very thirsty. One scoop with the hand was allowed.",
        origin: "quran",
        sources: [quran("2:249")],
      },
      {
        question: "How many people passed the test?",
        say: "A little more than three hundred and ten. The companions of the Prophet used to talk about that number.",
        origin: "hadith",
        sources: [hadith("bukhari", "3958")],
      },
      {
        question: "What did Dawud do?",
        say: "He beat Goliath, with Allah's permission. Later, Allah made him a king and a prophet.",
        origin: "quran",
        sources: [quran("2:251")],
      },
      {
        question: "What was the prophet's name?",
        say: "The Quran does not tell us. It only says he was a prophet who came after Musa.",
        origin: "not_told",
        sources: [quran("2:246")],
      },
    ],
    talk: {
      question: "When was it hard for you to wait?",
      starter: "I'll go first. It is hard for me to wait when I am hungry.",
      takeaway: "The people who could wait were the ones who stood firm.",
    },
  },

  "dhul-qarnayn-and-the-great-wall": {
    questions: [
      {
        question: "Was Dhul-Qarnayn a prophet?",
        say: "The Quran does not say. It tells us that Allah made him strong, and that he was fair.",
        origin: "not_told",
        sources: [quran("18:83-88")],
      },
      {
        question: "Where is the wall now?",
        say: "The Quran does not tell us where it is, so nobody can say for sure.",
        origin: "not_told",
        sources: [quran("18:93-98")],
      },
      {
        question: "Who are Gog and Magog?",
        say: "They were people who did a lot of harm. The wall kept them out.",
        more: "In Arabic they are called Yajuj and Majuj. The Quran says that one day they will be let out. You can leave that part for when your child is older.",
        origin: "quran",
        sources: [quran("18:94"), quran("21:96")],
      },
      {
        question: "Did the sun really go into the water?",
        say: "No, it only looked that way to him, just like when we watch the sun go down over the sea.",
        origin: "scholars",
        sources: [quran("18:86"), ibnKathir("18:86")],
      },
      {
        question: "Why didn't he take their money?",
        say: "He said that what Allah had given him was better. He asked them to help him with the work instead.",
        origin: "quran",
        sources: [quran("18:95")],
      },
    ],
    talk: {
      question: "What are you good at, and who could you help with it?",
      starter: "I'll go first. I'm good at cooking, so I could cook for a neighbour.",
      takeaway: "Dhul-Qarnayn did something great, and he said it was a mercy from Allah.",
    },
  },

  "looking-for-the-new-moon": {
    questions: [
      {
        question: "Why do we look for the moon?",
        say: "The new moon tells us that a new month has started. Allah made it to help people count time.",
        origin: "quran",
        sources: [quran("2:189")],
      },
      {
        question: "What if there are clouds?",
        say: "Then we finish thirty days of the month before, and after that Ramadan starts.",
        origin: "hadith",
        sources: [hadith("bukhari", "1909")],
      },
      {
        question: "Why does the moon change shape?",
        say: "Allah gave the moon its stages. It grows round, and then it gets thin again.",
        origin: "quran",
        sources: [quran("36:39")],
      },
      {
        question: "Why do we fast?",
        say: "Allah asked us to, and He asked people long before us too. It helps us remember Him.",
        origin: "quran",
        sources: [quran("2:183")],
      },
      {
        question: "Do I have to fast too?",
        say: "Not yet, but you can practise. In Madinah, children practised too, and they played with woollen toys while they waited.",
        more: "If your child is close to growing up, or is unwell, ask your local imam or your doctor.",
        origin: "hadith",
        sources: [hadith("bukhari", "1960")],
      },
    ],
    talk: {
      question: "What are you looking forward to in Ramadan?",
      starter: "I'll go first. I'm looking forward to eating iftar together.",
      takeaway: "One small moon in the sky starts the whole month.",
    },
  },

  "the-gate-called-ar-rayyan": {
    questions: [
      {
        question: "Who can go through the gate?",
        say: "The people who fasted. When they have all gone in, the gate is closed.",
        origin: "hadith",
        sources: [hadith("bukhari", "1896")],
      },
      {
        question: "What are the other gates?",
        say: "There are eight gates. One is for people who prayed, and one is for people who gave to others.",
        origin: "hadith",
        sources: [hadith("bukhari", "3257"), hadith("bukhari", "1897")],
      },
      {
        question: "Can children fast?",
        say: "You can practise a little. The children of Madinah did, and they had woollen toys to help them wait.",
        more: "If you want to know from what age fasting is a duty, ask your local imam.",
        origin: "hadith",
        sources: [hadith("bukhari", "1960")],
      },
      {
        question: "Is Allah happy when we fast?",
        say: "Yes. Allah said that fasting is for Him, and that He will give the reward for it.",
        origin: "hadith",
        sources: [hadith("bukhari", "1904")],
      },
    ],
    talk: {
      question: "What is something wonderful you once had to wait for?",
      starter: "I'll go first. I waited a long time to meet you!",
      takeaway: "Someone who fasts is happy twice: at iftar, and when they meet Allah.",
    },
  },

  "more-generous-than-the-wind": {
    questions: [
      {
        question: "Who is Jibril?",
        say: "Jibril is an angel. He brought the Quran down to the Prophet, peace be upon him.",
        origin: "quran",
        sources: [quran("2:97")],
      },
      {
        question: "Did he really come every night?",
        say: "Yes. He came every night of Ramadan until the end of the month, and the Prophet recited the Quran to him.",
        origin: "hadith",
        sources: [hadith("bukhari", "1902")],
      },
      {
        question: "Why do we read the Quran more in Ramadan?",
        say: "Because Ramadan is the month when the Quran was sent down.",
        origin: "quran",
        sources: [quran("2:185")],
      },
      {
        question: "Was the Prophet generous in other months too?",
        say: "Yes. He was the most generous of all people, and in Ramadan he gave even more.",
        origin: "hadith",
        sources: [hadith("bukhari", "1902")],
      },
      prophetNotDrawn,
    ],
    talk: {
      question: "What could you give someone this week?",
      starter: "I'll go first. I could bring our neighbour some food.",
      takeaway: "The more he read the Quran, the more he gave.",
    },
  },

  "the-guard-of-the-ramadan-food": {
    questions: [
      {
        question: "Who was the thief?",
        say: "It was Shaytan. Abu Hurayrah did not know that until the Prophet told him.",
        origin: "hadith",
        sources: [hadith("bukhari", "2311")],
      },
      {
        question: "Can Shaytan come into my room?",
        say: "When we read Ayat al-Kursi before we sleep, Allah looks after us, and Shaytan cannot come near us until morning.",
        origin: "hadith",
        sources: [hadith("bukhari", "2311")],
      },
      {
        question: "What is Ayat al-Kursi?",
        say: "It is a verse of the Quran about how great Allah is. He never gets tired and He never sleeps.",
        origin: "quran",
        sources: [quran("2:255")],
      },
      {
        question: "Why did Abu Hurayrah let him go?",
        say: "The thief said he was poor and had a family to feed, and Abu Hurayrah felt sorry for him.",
        origin: "hadith",
        sources: [hadith("bukhari", "2311")],
      },
      {
        question: "What else can we read at bedtime?",
        say: "Every night the Prophet read the last three surahs of the Quran, blew into his hands, and wiped them over himself.",
        origin: "hadith",
        sources: [hadith("bukhari", "5017")],
      },
      prophetNotDrawn,
    ],
    talk: {
      question: "What would you like to read before you sleep tonight?",
      starter: "I'll go first. I'll read Ayat al-Kursi with you.",
      takeaway: "Allah never sleeps, so we can sleep without being afraid.",
    },
  },

  "the-one-who-cleaned-the-mosque": {
    questions: [
      {
        question: "Was it a man or a woman?",
        say: "The people who passed the story on were not sure. One of them said it was most probably a woman, so we tell it that way.",
        origin: "hadith",
        sources: [hadith("bukhari", "458"), hadith("bukhari", "460")],
      },
      {
        question: "What was her name?",
        say: "This hadith does not tell us. But the Prophet remembered her, and Allah knows her name.",
        origin: "hadith",
        sources: [hadith("bukhari", "458")],
      },
      {
        question: "What happens when someone dies?",
        say: "We all belong to Allah, and we all go back to Him. When we miss someone, we can pray for them.",
        origin: "quran",
        sources: [quran("2:156")],
      },
      {
        question: "Why didn't they tell the Prophet?",
        say: "They thought it was not important enough. He showed them that every person is important.",
        origin: "hadith",
        sources: [hadith("bukhari", "1337")],
      },
      {
        question: "Does cleaning up count as a good deed?",
        say: "Yes. The Prophet said that moving something harmful out of the way is charity.",
        origin: "hadith",
        sources: [hadith("bukhari", "2989")],
      },
      prophetNotDrawn,
    ],
    talk: {
      question: "Who does quiet work for you, and how could you thank them?",
      starter: "I'll go first. I want to thank the person who collects our rubbish.",
      takeaway: "The Prophet noticed the person nobody else talked about.",
    },
  },
};

export function getGuide(slug: string): StoryGuide | null {
  return GUIDES[slug] ?? null;
}
