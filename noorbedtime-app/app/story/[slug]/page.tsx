import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoryCard from "@/components/StoryCard";
import { getAllStories, getStoryBySlug, getStoriesByTheme, AGE_TIER_LABELS, AGE_TIER_RANGES, themeToSlug, themeToLabel, CATEGORIES } from "@/lib/stories";
import { getPostsForStory, getProphetsForStory } from "@/lib/blog-related";
import { getGuide } from "@/lib/parent-guide";
import { readAloudMinutes } from "@/lib/reading-time";
import { getStoryAudio } from "@/lib/story-audio";
import ParentGuide from "@/components/ParentGuide";
import { LANGS, getLangsForStory, storyAlternates } from "@/lib/translations";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const stories = getAllStories();
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return {};
  return {
    title: `${story.title} — Islamic Bedtime Story for Kids`,
    description: story.description,
    alternates: {
      canonical: `https://noorbedtime.com/story/${slug}`,
      ...(getLangsForStory(slug).length > 0 ? { languages: storyAlternates(slug) } : {}),
    },
    openGraph: {
      title: story.title,
      description: story.description,
      type: "article",
      publishedTime: story.publish_date,
      images: [{ url: `/illustrations/${slug}/page-00.webp`, width: 1200, height: 800 }],
    },
  };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const firstSentence = (text: string) => {
    const t = text.replace(/\s+/g, " ").trim();
    const end = t.search(/[.!?](\s|$)/);
    const sentence = end > 0 ? t.slice(0, end + 1) : t;
    return sentence.length > 140 ? sentence.slice(0, 137) + "..." : sentence;
  };
  const ageUrl = AGE_TIER_RANGES[story.age_tier].replace("Ages ", "");
  const themeSlug = themeToSlug(story.theme);
  const relatedStories = getStoriesByTheme(themeSlug)
    .filter((s) => s.slug !== slug)
    .slice(0, 4);

  const translatedLangs = getLangsForStory(slug);
  const guides = getPostsForStory(slug);
  const parentGuide = getGuide(slug);
  const prophetPages = getProphetsForStory(slug);

  const prophetLink = prophetPages[0];
  const categoryMeta = story.category ? CATEGORIES[
    Object.keys(CATEGORIES).find((slug) => CATEGORIES[slug].categoryValue === story.category) ?? ""
  ] : null;
  const categorySlug = story.category
    ? Object.keys(CATEGORIES).find((slug) => CATEGORIES[slug].categoryValue === story.category)
    : null;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: story.title,
      description: story.description,
      genre: "Children's Story",
      audience: { "@type": "Audience", audienceType: `Children ${story.age_range}` },
      about: story.theme,
      citation: story.source_reference,
      isBasedOn: story.source_detail
        ? `${story.source_reference}: ${story.source_detail}`
        : story.source_reference,
      inLanguage: "en",
      datePublished: story.publish_date,
      isFamilyFriendly: true,
      isAccessibleForFree: true,
      numberOfPages: story.pages.length,
      typicalAgeRange: story.age_range,
      image: `https://noorbedtime.com/illustrations/${slug}/page-00.webp`,
      publisher: { "@type": "Organization", name: "NoorBedtime", url: "https://noorbedtime.com" },
      url: `https://noorbedtime.com/story/${slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://noorbedtime.com" },
        { "@type": "ListItem", position: 2, name: "Library", item: "https://noorbedtime.com/library" },
        { "@type": "ListItem", position: 3, name: story.title, item: `https://noorbedtime.com/story/${slug}` },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main className="pt-20 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>›</span>
            <Link href="/library" className="hover:text-gold transition-colors">Library</Link>
            <span>›</span>
            <span className="text-gray-300">{story.title}</span>
          </nav>

          <div className="grid md:grid-cols-[280px_1fr] gap-8">
            {/* Cover */}
            <div>
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-navy-lighter border border-gray-700/30">
                <Image
                  src={`/illustrations/${slug}/page-00.webp`}
                  alt={story.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Link href={`/ages/${ageUrl}`} className="bg-gold/20 text-gold text-xs font-bold px-3 py-1 rounded-full hover:bg-gold/30 transition-colors">
                  {AGE_TIER_LABELS[story.age_tier]}
                </Link>
                <Link href={`/ages/${ageUrl}`} className="bg-navy-lighter text-gray-400 text-xs px-3 py-1 rounded-full border border-gray-700 hover:border-gold/40 hover:text-gray-200 transition-colors">
                  {AGE_TIER_RANGES[story.age_tier]}
                </Link>
                <span className="bg-navy-lighter text-gray-400 text-xs px-3 py-1 rounded-full border border-gray-700">
                  {readAloudMinutes(story.pages.map((p) => p.text))} min read aloud
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "Outfit, sans-serif" }}>
                {story.title}
              </h1>
              <p className="text-gray-400 mb-4 leading-relaxed">{story.description}</p>

              <div className="bg-navy-lighter rounded-xl p-4 border border-gray-700/30 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-gold text-lg">📖</span>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Islamic Source</p>
                    <p className="text-sm font-semibold text-gold">{story.source_reference}</p>
                    {story.source_detail && (
                      <p className="text-xs text-gray-400 mt-1 italic">{story.source_detail}</p>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-400 mb-4">
                Published{" "}
                <time dateTime={story.publish_date}>
                  {new Date(story.publish_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </p>

              {translatedLangs.length > 0 && (
                <p className="text-xs text-gray-500 mb-4">
                  Also available in:{" "}
                  {translatedLangs.map((l, i) => (
                    <span key={l}>
                      {i > 0 && " · "}
                      <Link
                        href={`/${l}/story/${slug}`}
                        hrefLang={LANGS[l].htmlLang}
                        lang={LANGS[l].htmlLang}
                        className="text-gold hover:underline"
                      >
                        {LANGS[l].nativeName}
                      </Link>
                    </span>
                  ))}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link
                  href={`/read/${slug}`}
                  className="flex-1 bg-gold text-navy font-bold text-center py-3 rounded-xl hover:bg-gold-light transition-colors"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {getStoryAudio(story) ? "Read or listen →" : "Read Story →"}
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
                <span>Theme:{" "}
                  <Link href={`/themes/${themeSlug}`} className="text-gray-300 capitalize hover:text-gold transition-colors">
                    {themeToLabel(story.theme)}
                  </Link>
                </span>
                <span>·</span>
                {categoryMeta && categorySlug && (
                  <>
                    <Link href={`/${categorySlug}`} className="text-gray-400 hover:text-gold transition-colors">
                      {categoryMeta.icon} {categoryMeta.label}
                    </Link>
                    <span>·</span>
                  </>
                )}
                {prophetLink && (
                  <>
                    <Link href={`/prophets/${prophetLink.slug}`} className="text-gold/70 hover:text-gold transition-colors">
                      ✨ {prophetLink.name}
                    </Link>
                    <span>·</span>
                  </>
                )}
                <span>{story.pages.length} pages</span>
              </div>
            </div>
          </div>

          {/* Full story text, rendered on the server so search engines can read it */}
          <article className="mt-12">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2" style={{ fontFamily: "Outfit, sans-serif" }}>
              <span className="text-gold">✨</span> Read {story.title}
            </h2>
            <div className="space-y-6">
              {story.pages.map((page) => (
                <section
                  key={page.page_number}
                  className="bg-navy-lighter rounded-xl overflow-hidden border border-gray-700/30 grid sm:grid-cols-[240px_1fr]"
                >
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[180px]">
                    <Image
                      src={`/illustrations/${slug}/page-${String(page.page_number).padStart(2, "0")}.webp`}
                      alt={`${story.title}, page ${page.page_number}: ${firstSentence(page.text)}`}
                      fill
                      sizes="(min-width: 640px) 240px, 100vw"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-500 mb-2">Page {page.page_number} of {story.pages.length}</p>
                    <p className="text-gray-200 leading-relaxed">{page.text}</p>
                  </div>
                </section>
              ))}
            </div>
            <div className="mt-6 text-center py-6 border border-dashed border-gold/20 rounded-xl bg-gold/5">
              <p className="text-gray-400 text-sm mb-3">Reading with your child? Open the page-by-page reader.</p>
              <Link
                href={`/read/${slug}`}
                className="inline-block bg-gold text-navy font-bold px-6 py-2.5 rounded-xl hover:bg-gold-light transition-colors text-sm"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Open Story Reader →
              </Link>
            </div>
          </article>

          {parentGuide && (
            <section id="questions" className="mt-12 scroll-mt-24">
              <h2 className="text-xl font-bold mb-1">Questions your child might ask</h2>
              <p className="text-sm text-gray-400 mb-5">
                Short answers you can say out loud, with where each one comes from.
              </p>
              <ParentGuide questions={parentGuide.questions} />
            </section>
          )}

          {/* Donate */}
          <div className="mt-8 bg-gradient-to-br from-gold/10 to-navy-lighter rounded-xl p-5 border border-gold/20 text-center">
            <p className="text-white text-sm font-semibold mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
              NoorBedtime is free for every family 💛
            </p>
            <p className="text-gray-400 text-xs mb-3">
              Support us to keep the stories flowing for Muslim children everywhere.
            </p>
            <Link
              href="/donate"
              className="inline-block text-xs font-bold text-navy bg-gold px-4 py-2 rounded-full hover:bg-gold-light transition-colors"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              ❤️ Support NoorBedtime
            </Link>
          </div>

          {/* Related guides and prophet pages */}
          {(guides.length > 0 || prophetPages.length > 0) && (
            <div className="mt-12">
              <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>
                Go deeper
              </h2>
              <div className="space-y-3">
                {prophetPages.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/prophets/${p.slug}`}
                    className="block bg-navy-lighter rounded-xl p-4 border border-gray-700/30 hover:border-gold/30 transition-colors text-sm text-gray-200 hover:text-gold"
                  >
                    More stories about {p.name} →
                  </Link>
                ))}
                {guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/blog/${g.slug}`}
                    className="block bg-navy-lighter rounded-xl p-4 border border-gray-700/30 hover:border-gold/30 transition-colors text-sm text-gray-200 hover:text-gold"
                  >
                    Parent's guide: {g.title} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related stories */}
          {relatedStories.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold" style={{ fontFamily: "Outfit, sans-serif" }}>
                  More stories about{" "}
                  <Link href={`/themes/${themeSlug}`} className="text-gold hover:underline">
                    {themeToLabel(story.theme)}
                  </Link>
                </h2>
                <Link href={`/themes/${themeSlug}`} className="text-xs text-gold/70 hover:text-gold transition-colors">
                  See all →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {relatedStories.map((s) => (
                  <StoryCard key={s.slug} story={s} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
