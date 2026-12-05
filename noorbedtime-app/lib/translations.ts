import fs from "fs";
import path from "path";
import { getStoryBySlug } from "@/lib/stories";
import { Story } from "@/types";

export type Lang = "ur" | "tr" | "zh";

export interface LangConfig {
  code: Lang;
  htmlLang: string; // BCP 47 tag used in lang= and hreflang
  dir: "rtl" | "ltr";
  nativeName: string;
  ui: {
    homeTitle: string;
    homeH1: string;
    homeDescription: string;
    homeIntro: string;
    storyTitleSuffix: string;
    breadcrumbHome: string;
    breadcrumbLibrary: string;
    source: string;
    page: (n: number, total: number) => string;
    minRead: (n: number) => string;
    ages: (range: string) => string;
    readInEnglish: string;
    allStories: string;
    readStory: string;
    freeNote: string;
    moreStories: string;
  };
}

export const LANGS: Record<Lang, LangConfig> = {
  ur: {
    code: "ur",
    htmlLang: "ur",
    dir: "rtl",
    nativeName: "اردو",
    ui: {
      homeTitle: "بچوں کے لیے اسلامی سونے کی کہانیاں | مفت اردو کہانیاں — NoorBedtime",
      homeH1: "بچوں کے لیے مفت اسلامی سونے کی کہانیاں",
      homeDescription:
        "قرآن اور صحیح احادیث پر مبنی بچوں کے لیے مفت تصویری اسلامی کہانیاں، اردو میں۔ ہر کہانی کا ماخذ درج ہے۔ سونے سے پہلے پڑھنے کے لیے بہترین۔",
      homeIntro:
        "یہ NoorBedtime کی کہانیوں کا اردو ایڈیشن ہے۔ ہر کہانی مفت ہے، قرآن یا صحیح حدیث پر مبنی ہے اور اس کا ماخذ ساتھ دیا گیا ہے۔",
      storyTitleSuffix: "بچوں کے لیے اسلامی کہانی",
      breadcrumbHome: "ہوم",
      breadcrumbLibrary: "اردو کہانیاں",
      source: "اسلامی ماخذ",
      page: (n, t) => `صفحہ ${n} از ${t}`,
      minRead: (n) => `${n} منٹ`,
      ages: (r) => `عمر ${r} سال`,
      readInEnglish: "Read in English",
      allStories: "تمام اردو کہانیاں",
      readStory: "کہانی پڑھیں",
      freeNote: "NoorBedtime ہر خاندان کے لیے مفت ہے۔",
      moreStories: "مزید کہانیاں",
    },
  },
  tr: {
    code: "tr",
    htmlLang: "tr",
    dir: "ltr",
    nativeName: "Türkçe",
    ui: {
      homeTitle: "Çocuklar için İslami Uyku Hikâyeleri | Ücretsiz Türkçe Hikâyeler — NoorBedtime",
      homeH1: "Çocuklar için Ücretsiz İslami Uyku Hikâyeleri",
      homeDescription:
        "Kur'an ve sahih hadislere dayanan, çocuklar için ücretsiz resimli İslami uyku hikâyeleri, Türkçe. Her hikâyenin kaynağı gösterilir. Yatmadan önce okumak için ideal.",
      homeIntro:
        "NoorBedtime hikâyelerinin Türkçe sürümü. Her hikâye ücretsizdir, Kur'an'a veya sahih hadise dayanır ve kaynağı belirtilir.",
      storyTitleSuffix: "Çocuklar için İslami Hikâye",
      breadcrumbHome: "Ana Sayfa",
      breadcrumbLibrary: "Türkçe Hikâyeler",
      source: "İslami Kaynak",
      page: (n, t) => `Sayfa ${n} / ${t}`,
      minRead: (n) => `${n} dk okuma`,
      ages: (r) => `${r} yaş`,
      readInEnglish: "Read in English",
      allStories: "Tüm Türkçe hikâyeler",
      readStory: "Hikâyeyi oku",
      freeNote: "NoorBedtime her aile için ücretsizdir.",
      moreStories: "Diğer hikâyeler",
    },
  },
  zh: {
    code: "zh",
    htmlLang: "zh-Hans",
    dir: "ltr",
    nativeName: "简体中文",
    ui: {
      homeTitle: "儿童伊斯兰睡前故事 | 免费中文故事 — NoorBedtime",
      homeH1: "免费儿童伊斯兰睡前故事",
      homeDescription:
        "根据《古兰经》和可靠圣训改编的免费儿童伊斯兰绘本睡前故事，中文版。每个故事都注明出处，适合睡前亲子共读。",
      homeIntro:
        "这是 NoorBedtime 故事的中文版。每个故事都免费，取材于《古兰经》或可靠圣训，并注明出处。",
      storyTitleSuffix: "儿童伊斯兰睡前故事",
      breadcrumbHome: "首页",
      breadcrumbLibrary: "中文故事",
      source: "伊斯兰出处",
      page: (n, t) => `第 ${n} 页，共 ${t} 页`,
      minRead: (n) => `阅读约 ${n} 分钟`,
      ages: (r) => `${r} 岁`,
      readInEnglish: "Read in English",
      allStories: "全部中文故事",
      readStory: "阅读故事",
      freeNote: "NoorBedtime 对每个家庭都是免费的。",
      moreStories: "更多故事",
    },
  },
};

export const LANG_CODES = Object.keys(LANGS) as Lang[];

export interface Translation {
  title: string;
  description: string;
  source_reference: string;
  source_detail?: string;
  pages: string[];
}

const DIR = path.join(process.cwd(), "translations");

export function getTranslation(lang: Lang, slug: string): Translation | null {
  const file = path.join(DIR, lang, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf-8")) as Translation;
}

export function getTranslatedSlugs(lang: Lang): string[] {
  const dir = path.join(DIR, lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getLangsForStory(slug: string): Lang[] {
  return LANG_CODES.filter((l) => getTranslation(l, slug) !== null);
}

export function getTranslatedStory(lang: Lang, slug: string): { story: Story; t: Translation } | null {
  const story = getStoryBySlug(slug);
  const t = getTranslation(lang, slug);
  if (!story || !t) return null;
  return { story, t };
}

// hreflang map for a story that has translations (includes English and x-default).
export function storyAlternates(slug: string): Record<string, string> {
  const langs = getLangsForStory(slug);
  if (langs.length === 0) return {};
  const map: Record<string, string> = {
    en: `https://noorbedtime.com/story/${slug}`,
    "x-default": `https://noorbedtime.com/story/${slug}`,
  };
  for (const l of langs) map[LANGS[l].htmlLang] = `https://noorbedtime.com/${l}/story/${slug}`;
  return map;
}
