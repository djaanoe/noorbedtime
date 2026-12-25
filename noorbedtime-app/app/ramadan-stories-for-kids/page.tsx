import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCoverThumb } from "@/lib/home";
import { getGuide } from "@/lib/parent-guide";
import { RAMADAN_FAQ, RAMADAN_PARTS, RAMADAN_PATH } from "@/lib/ramadan";
import { readAloudMinutes } from "@/lib/reading-time";
import { getStoryBySlug } from "@/lib/stories";

const URL = `https://noorbedtime.com${RAMADAN_PATH}`;
const HEADING = "30 Ramadan Stories for Kids";
const DESCRIPTION =
  "A free Ramadan reading plan for Muslim kids: 30 illustrated bedtime stories, one for each night, rooted in the Quran and hadith, with a question to talk about.";

export const metadata: Metadata = {
  title: "30 Ramadan Stories for Kids, One for Every Night",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "30 Ramadan Stories for Kids, One for Every Night", description: DESCRIPTION, url: URL },
};

const outfit = { fontFamily: "Outfit, sans-serif" };

const parts = RAMADAN_PARTS.map((part, p) => ({
  ...part,
  nights: part.nights.map((night, i) => {
    const story = getStoryBySlug(night.slug);
    // Fail the build rather than publish a plan with a missing night.
    if (!story) throw new Error(`Ramadan plan: no story "${night.slug}"`);
    return { slug: night.slug, ask: getGuide(night.slug)?.talk.question ?? night.ask, story, number: p * 10 + i + 1 };
  }),
}));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: HEADING,
    description: DESCRIPTION,
    url: URL,
    inLanguage: "en",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://noorbedtime.com" },
        { "@type": "ListItem", position: 2, name: "Library", item: "https://noorbedtime.com/library" },
        { "@type": "ListItem", position: 3, name: "Ramadan Stories", item: URL },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: 30,
      itemListElement: parts.flatMap((part) =>
        part.nights.map((n) => ({
          "@type": "ListItem",
          position: n.number,
          name: n.story.title,
          url: `https://noorbedtime.com/story/${n.slug}`,
        }))
      ),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: RAMADAN_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function RamadanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="pt-20 min-h-screen bg-navy">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>›</span>
            <Link href="/library" className="hover:text-gold transition-colors">Library</Link>
            <span>›</span>
            <span>Ramadan Stories</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4" style={outfit}>
            {HEADING}
          </h1>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl leading-relaxed">
            One bedtime story for every night of Ramadan, rooted in the Quran and hadith. Read it before sleep, then ask your
            child the question under it. All 30 stories are free, with no sign-up.
          </p>
          <nav aria-label="Jump to nights" className="flex flex-wrap gap-2 mt-6">
            {parts.map((part) => (
              <a
                key={part.id}
                href={`#${part.id}`}
                className="text-sm px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:border-gold hover:text-gold transition-colors"
              >
                {part.title}
              </a>
            ))}
          </nav>

          {parts.map((part) => (
            <section key={part.id} id={part.id} className="scroll-mt-20 mt-14">
              <h2 className="text-2xl font-bold text-white" style={outfit}>{part.title}</h2>
              <p className="text-gray-400 mt-2 mb-4 max-w-2xl leading-relaxed">{part.intro}</p>
              <ol start={part.nights[0].number} className="grid md:grid-cols-2 md:gap-x-10">
                {part.nights.map((n) => (
                  <li key={n.slug} className="border-t border-gray-700/40">
                    <Link href={`/story/${n.slug}`} className="group flex gap-4 py-4">
                      <span className="relative shrink-0 w-20 h-[120px] rounded-lg overflow-hidden bg-navy-lighter">
                        <Image src={getCoverThumb(n.slug)} alt="" fill sizes="80px" className="object-cover" />
                      </span>
                      <span className="min-w-0 self-center">
                        <span className="block text-gold text-sm font-semibold">Night {n.number}</span>
                        <span
                          className="block text-lg font-bold text-white leading-snug group-hover:text-gold transition-colors"
                          style={outfit}
                        >
                          {n.story.title}
                        </span>
                        <span className="block text-gray-400 text-xs mt-1">
                          Ages {n.story.age_range}, {readAloudMinutes(n.story.pages.map((s) => s.text))} min
                        </span>
                        <span className="block text-gray-300 text-sm leading-relaxed mt-2">Ask: {n.ask}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <section className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold text-white mb-2" style={outfit}>Questions parents ask</h2>
            {RAMADAN_FAQ.map((f) => (
              <div key={f.q} className="border-t border-gray-700/40 py-5">
                <h3 className="font-semibold text-white mb-2" style={outfit}>{f.q}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
            <p className="border-t border-gray-700/40 pt-5 text-gray-300 text-sm leading-relaxed">
              Want to choose by age instead? Read{" "}
              <Link href="/blog/islamic-stories-for-ramadan" className="text-gold hover:underline">
                our Ramadan story picks for each age group
              </Link>{" "}
              or{" "}
              <Link href="/prophet-stories" className="text-gold hover:underline">browse the prophet stories</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
