import fs from "fs";
import path from "path";
import { getStoryBySlug } from "@/lib/stories";
import { Story } from "@/types";

export type Lang = "ur" | "tr" | "fr";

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
  fr: {
    code: "fr",
    htmlLang: "fr",
    dir: "ltr",
    nativeName: "Français",
    ui: {
      homeTitle: "Histoires islamiques pour enfants avant de dormir | Gratuites en français — NoorBedtime",
      homeH1: "Histoires islamiques gratuites pour enfants, à lire avant de dormir",
      homeDescription:
        "Histoires islamiques illustrées et gratuites pour enfants, inspirées du Coran et des hadiths authentiques, en français. Chaque histoire cite sa source. Idéales pour le coucher.",
      homeIntro:
        "Voici la version française des histoires de NoorBedtime. Chaque histoire est gratuite, inspirée du Coran ou d'un hadith authentique, et cite sa source.",
      storyTitleSuffix: "Histoire islamique pour enfants",
      breadcrumbHome: "Accueil",
      breadcrumbLibrary: "Histoires en français",
      source: "Source islamique",
      page: (n, t) => `Page ${n} sur ${t}`,
      minRead: (n) => `${n} min de lecture`,
      ages: (r) => `${r} ans`,
      readInEnglish: "Read in English",
      allStories: "Toutes les histoires en français",
      readStory: "Lire l'histoire",
      freeNote: "NoorBedtime est gratuit pour toutes les familles.",
      moreStories: "Autres histoires",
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
