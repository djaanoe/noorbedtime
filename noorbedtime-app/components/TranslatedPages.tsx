import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  LANGS,
  Lang,
  getTranslatedSlugs,
  getTranslatedStory,
  getTranslation,
  storyAlternates,
} from "@/lib/translations";
import { readAloudMinutes } from "@/lib/reading-time";
import { getStoryBySlug } from "@/lib/stories";
import { STORY_COUNT } from "@/lib/story-count";

export function landingMetadata(lang: Lang): Metadata {
  const c = LANGS[lang];
  const languages: Record<string, string> = { en: "https://noorbedtime.com" };
  for (const l of Object.keys(LANGS) as Lang[]) languages[LANGS[l].htmlLang] = `https://noorbedtime.com/${l}`;
  return {
    title: { absolute: c.ui.homeTitle },
    description: c.ui.homeDescription,
    alternates: { canonical: `https://noorbedtime.com/${lang}`, languages },
    openGraph: { title: c.ui.homeH1, description: c.ui.homeDescription, locale: c.htmlLang },
  };
}

export function storyMetadata(lang: Lang, slug: string): Metadata {
  const data = getTranslatedStory(lang, slug);
  if (!data) return {};
  const c = LANGS[lang];
  return {
    title: { absolute: `${data.t.title} | ${c.ui.storyTitleSuffix} — NoorBedtime` },
    description: data.t.description,
    alternates: {
      canonical: `https://noorbedtime.com/${lang}/story/${slug}`,
      languages: storyAlternates(slug),
    },
    openGraph: {
      title: data.t.title,
      description: data.t.description,
      type: "article",
      locale: c.htmlLang,
      images: [{ url: `/illustrations/${slug}/page-00.webp`, width: 1200, height: 800 }],
    },
  };
}

export function TranslatedLanding({ lang }: { lang: Lang }) {
  const c = LANGS[lang];
  const slugs = getTranslatedSlugs(lang);
  const items = slugs
    .map((s) => ({ slug: s, story: getStoryBySlug(s), t: getTranslation(lang, s) }))
    .filter((x) => x.story && x.t);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.ui.homeH1,
    description: c.ui.homeDescription,
    inLanguage: c.htmlLang,
    url: `https://noorbedtime.com/${lang}`,
    hasPart: items.map((i) => ({
      "@type": "Book",
      name: i.t!.title,
      url: `https://noorbedtime.com/${lang}/story/${i.slug}`,
      inLanguage: c.htmlLang,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="pt-20 min-h-screen" lang={c.htmlLang} dir={c.dir}>
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{c.ui.homeH1}</h1>
          <p className="text-gray-400 leading-relaxed mb-10">{c.ui.homeIntro}</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {items.map(({ slug, story, t }) => (
              <Link
                key={slug}
                href={`/${lang}/story/${slug}`}
                className="block bg-navy-lighter rounded-xl overflow-hidden border border-gray-700/30 hover:border-gold/40 transition-colors"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={`/illustrations/${slug}/page-00.webp`}
                    alt={t!.title}
                    fill
                    sizes="(min-width: 640px) 400px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-bold text-lg mb-2">{t!.title}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">{t!.description}</p>
                  <p className="text-gold text-xs mt-3">
                    {c.ui.ages(story!.age_range)} · {c.ui.minRead(readAloudMinutes(t!.pages))}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-12 text-center text-sm" dir="ltr">
            <Link href="/library" className="text-gold hover:underline">
              Browse all {STORY_COUNT} stories in English →
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function TranslatedStory({ lang, slug }: { lang: Lang; slug: string }) {
  const data = getTranslatedStory(lang, slug);
  if (!data) return null;
  const { story, t } = data;
  const c = LANGS[lang];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: t.title,
      description: t.description,
      genre: "Children's Story",
      audience: { "@type": "Audience", audienceType: `Children ${story.age_range}` },
      citation: t.source_reference,
      inLanguage: c.htmlLang,
      translationOfWork: { "@type": "Book", name: story.title, inLanguage: "en", url: `https://noorbedtime.com/story/${slug}` },
      isFamilyFriendly: true,
      isAccessibleForFree: true,
      numberOfPages: t.pages.length,
      typicalAgeRange: story.age_range,
      image: `https://noorbedtime.com/illustrations/${slug}/page-00.webp`,
      publisher: { "@type": "Organization", name: "NoorBedtime", url: "https://noorbedtime.com" },
      url: `https://noorbedtime.com/${lang}/story/${slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.ui.breadcrumbHome, item: "https://noorbedtime.com" },
        { "@type": "ListItem", position: 2, name: c.ui.breadcrumbLibrary, item: `https://noorbedtime.com/${lang}` },
        { "@type": "ListItem", position: 3, name: t.title, item: `https://noorbedtime.com/${lang}/story/${slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="pt-20 min-h-screen" lang={c.htmlLang} dir={c.dir}>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">{c.ui.breadcrumbHome}</Link>
            <span>›</span>
            <Link href={`/${lang}`} className="hover:text-gold transition-colors">{c.ui.breadcrumbLibrary}</Link>
            <span>›</span>
            <span className="text-gray-300">{t.title}</span>
          </nav>

          <div className="grid md:grid-cols-[280px_1fr] gap-8">
            <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-navy-lighter border border-gray-700/30">
              <Image src={`/illustrations/${slug}/page-00.webp`} alt={t.title} fill className="object-cover" priority />
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-3 text-xs">
                <span className="bg-gold/20 text-gold font-bold px-3 py-1 rounded-full">{c.ui.ages(story.age_range)}</span>
                <span className="bg-navy-lighter text-gray-400 px-3 py-1 rounded-full border border-gray-700">
                  {c.ui.minRead(readAloudMinutes(t.pages))}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-3">{t.title}</h1>
              <p className="text-gray-400 mb-4 leading-relaxed">{t.description}</p>
              <div className="bg-navy-lighter rounded-xl p-4 border border-gray-700/30 mb-6">
                <p className="text-xs text-gray-500 mb-1">{c.ui.source}</p>
                <p className="text-sm font-semibold text-gold">{t.source_reference}</p>
                {t.source_detail && <p className="text-xs text-gray-400 mt-1">{t.source_detail}</p>}
              </div>
              <Link href={`/story/${slug}`} className="text-xs text-gold hover:underline" dir="ltr">
                {c.ui.readInEnglish} →
              </Link>
            </div>
          </div>

          <article className="mt-12">
            <div className="space-y-6">
              {t.pages.map((text, i) => {
                const n = i + 1;
                return (
                  <section
                    key={n}
                    className="bg-navy-lighter rounded-xl overflow-hidden border border-gray-700/30 grid sm:grid-cols-[240px_1fr]"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[180px]">
                      <Image
                        src={`/illustrations/${slug}/page-${String(n).padStart(2, "0")}.webp`}
                        alt={`${t.title}, ${c.ui.page(n, t.pages.length)}`}
                        fill
                        sizes="(min-width: 640px) 240px, 100vw"
                        className="object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-gray-500 mb-2">{c.ui.page(n, t.pages.length)}</p>
                      <p className="text-gray-200 leading-loose text-lg">{text}</p>
                    </div>
                  </section>
                );
              })}
            </div>
          </article>

          <div className="mt-10 text-center">
            <Link href={`/${lang}`} className="text-gold hover:underline text-sm">{c.ui.allStories}</Link>
            <p className="text-gray-500 text-xs mt-3">{c.ui.freeNote}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
