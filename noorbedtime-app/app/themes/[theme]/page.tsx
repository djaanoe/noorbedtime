import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllThemes,
  getStoriesByTheme,
  AGE_TIER_LABELS,
  AGE_TIER_RANGES,
} from "@/lib/stories";
import { THEME_HUBS } from "@/lib/themes";
import StoryCard from "@/components/StoryCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STORY_COUNT } from "@/lib/story-count";

interface Props {
  params: { theme: string };
}

export function generateStaticParams() {
  return getAllThemes().map((theme) => ({ theme }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const label = THEME_HUBS[params.theme]?.label;
  return {
    title: `Islamic Bedtime Stories About ${label} for Kids`,
    description: `Discover NoorBedtime's Islamic bedtime stories about ${label.toLowerCase()} for Muslim children aged 3-12. Tales from the Quran and authentic hadith, free to read.`,
    alternates: { canonical: `https://noorbedtime.com/themes/${params.theme}` },
    openGraph: {
      title: `Islamic Bedtime Stories About ${label} for Kids — NoorBedtime`,
      description: `Beautiful Islamic stories teaching ${label.toLowerCase()} to Muslim children.`,
    },
  };
}

export default function ThemePage({ params }: Props) {
  const stories = getStoriesByTheme(params.theme);
  if (stories.length === 0) notFound();

  const label = THEME_HUBS[params.theme].label;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Islamic Stories About ${label} for Kids`,
    description: `Islamic bedtime stories teaching ${label.toLowerCase()} to Muslim children`,
    url: `https://noorbedtime.com/themes/${params.theme}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://noorbedtime.com" },
        { "@type": "ListItem", position: 2, name: "Library", item: "https://noorbedtime.com/library" },
        { "@type": "ListItem", position: 3, name: label, item: `https://noorbedtime.com/themes/${params.theme}` },
      ],
    },
    hasPart: stories.map((s) => ({
      "@type": "Book",
      name: s.title,
      url: `https://noorbedtime.com/story/${s.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="pt-20 min-h-screen bg-navy">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <nav className="text-xs text-gray-500 mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>›</span>
            <Link href="/library" className="hover:text-gold transition-colors">Library</Link>
            <span>›</span>
            <span className="text-gray-400">{label}</span>
          </nav>

          <div className="mb-10">
            <p className="text-gold text-xs tracking-widest uppercase mb-2">Theme</p>
            <h1
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Islamic Stories About {label}
            </h1>
            <p className="text-gray-400 max-w-2xl leading-relaxed">
              {THEME_HUBS[params.theme].intro} {stories.length} stories for Muslim children
              aged 3–12, drawn from the Quran and the traditions of the Prophet ﷺ,
              with sources cited.
            </p>
          </div>

          {(["little_stars", "rising_moons", "young_explorers"] as const).map((tier) => {
            const inTier = stories.filter((s) => s.age_tier === tier);
            if (inTier.length === 0) return null;
            return (
              <section key={tier} className="mb-10">
                <h2 className="text-lg font-semibold text-gray-200 mb-4">
                  {AGE_TIER_LABELS[tier]} ({AGE_TIER_RANGES[tier]})
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {inTier.map((story) => (
                    <StoryCard key={story.slug} story={story} />
                  ))}
                </div>
              </section>
            );
          })}

          <div className="mt-12">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
              More Story Themes
            </h2>
            <div className="flex flex-wrap gap-2">
              {getAllThemes()
                .filter((t) => t !== params.theme)
                .map((t) => (
                  <Link
                    key={t}
                    href={`/themes/${t}`}
                    className="text-xs px-3 py-1.5 rounded-full border border-gray-600 text-gray-400 hover:border-gold/40 hover:text-gold transition-colors"
                  >
                    {THEME_HUBS[t].label}
                  </Link>
                ))}
            </div>
          </div>

          <div className="mt-16 bg-navy-lighter rounded-2xl border border-gray-700/30 p-8 text-center">
            <p className="text-gray-400 text-sm mb-4">
              All {STORY_COUNT} Islamic bedtime stories are free — explore every value and theme with no account needed.
            </p>
            <Link
              href="/library"
              className="inline-block text-gold hover:underline text-sm mr-6"
            >
              ← Browse all stories
            </Link>
            <Link
              href="/donate"
              className="inline-block bg-gold text-navy font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-gold-light transition-colors"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              ❤️ Support NoorBedtime — It&apos;s Free Forever
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
