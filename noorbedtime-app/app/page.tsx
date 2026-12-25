import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoryShelf from "@/components/StoryShelf";
import TrackedLink from "@/components/TrackedLink";
import { getAllStories, getStoryBySlug, CATEGORIES } from "@/lib/stories";
import { TONIGHT, getNewProphetStories } from "@/lib/home";
import { getAllPosts } from "@/lib/blog";
import { HOME_FAQ } from "@/lib/home-faq";
import { STORY_COUNT } from "@/lib/story-count";

export const metadata: Metadata = {
  title: { absolute: "Free Islamic Bedtime Stories for Kids | Quran & Prophet Tales — NoorBedtime" },
  description:
    `Free illustrated Islamic bedtime stories for kids aged 3-12, from the Quran and authentic hadith. Read ${STORY_COUNT} Muslim bedtime stories online, no sign-up needed.`,
  alternates: { canonical: "https://noorbedtime.com" }
};

const HOME_JSON_LD = [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "NoorBedtime",
        url: "https://noorbedtime.com",
        logo: "https://noorbedtime.com/icon.png",
        description: "Free illustrated Islamic bedtime stories for Muslim children aged 3-12",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "NoorBedtime",
        url: "https://noorbedtime.com",
        description: "Free illustrated Islamic bedtime stories for kids aged 3-12",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://noorbedtime.com/library?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HOME_FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
];


export default function HomePage() {
  const allStories = getAllStories();
  const newProphetStories = getNewProphetStories();
  const tonight = getStoryBySlug(TONIGHT.slug);
  const blogPosts = getAllPosts().slice(0, 3);

  const littleStars = allStories.filter((s) => s.age_tier === "little_stars").slice(0, 5);
  const risingMoons = allStories.filter((s) => s.age_tier === "rising_moons").slice(0, 5);
  const youngExplorers = allStories.filter((s) => s.age_tier === "young_explorers").slice(0, 5);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <header className="relative pt-20 md:pt-14 overflow-hidden geo-pattern">
          <div className="relative max-w-6xl mx-auto px-4 flex flex-col md:min-h-[540px] md:justify-center md:py-10">
            <div className="relative z-10 md:max-w-[560px]">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-3 [text-wrap:balance]">
                Free Islamic Bedtime Stories<br />
                <span className="text-gold block [text-wrap:balance]">for Kids Your Family Will Love</span>
              </h1>
              <p className="text-base md:text-lg text-gray-300 max-w-md">
                {STORY_COUNT} illustrated stories from the Quran &amp; Prophetic traditions. Each story teaches a beautiful Islamic value. All free, always.
              </p>
            </div>

            <div className="hero-scene relative -mx-4 -mt-4 h-[290px] md:absolute md:m-0 md:h-auto md:inset-y-0 md:left-[42%] md:right-[calc(50%-50vw)]">
              <Image src={TONIGHT.image} alt={TONIGHT.alt} fill priority className="object-cover object-[50%_48%]" />
            </div>

            {tonight && (
              <div className="relative z-10 -mt-3 md:mt-7">
                <p className="text-gold-light text-sm font-semibold">Tonight&apos;s story</p>
                <Link href={`/story/${tonight.slug}`} className="inline-block text-2xl font-bold mt-0.5 mb-3 hover:text-gold transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                  {tonight.title}
                </Link>
                <div className="flex flex-wrap gap-3">
                  <TrackedLink
                    event="home_read_tonight"
                    href={`/read/${tonight.slug}`}
                    className="flex-1 md:flex-none text-center bg-gold text-navy font-bold px-7 py-3 rounded-xl hover:bg-gold-light transition-colors"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Read it now
                  </TrackedLink>
                  <TrackedLink
                    event="home_browse_all"
                    href="/library"
                    className="flex-1 md:flex-none text-center border-2 border-gold/60 bg-navy/70 text-gold-light font-bold px-6 py-2.5 rounded-xl hover:bg-gold/10 transition-colors"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    All stories
                  </TrackedLink>
                </div>
              </div>
            )}
            <div className="relative z-10 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400 mt-6">
              <span className="flex items-center gap-1"><span className="text-gold">★</span> {STORY_COUNT} Stories</span>
              <span className="flex items-center gap-1"><span className="text-teal">●</span> Ages 3-12</span>
              <span className="flex items-center gap-1"><span className="text-gold">✓</span> Quran &amp; Sahih Hadith</span>
              <span className="flex items-center gap-1"><span className="text-teal">♥</span> 100% Free</span>
            </div>
          </div>
        </header>

        {/* Story Library */}
        <section className="pt-10 pb-8 md:pb-12" id="library">
          <div className="max-w-6xl mx-auto px-4">

            <StoryShelf
              title={
                <>
                  <span className="text-gold">✨</span> New Prophet Stories
                </>
              }
              stories={newProphetStories}
              seeAllHref="/prophet-stories"
              seeAllLabel="See all prophet stories →"
              linkClass="text-gold/80 hover:text-gold"
              scroll
            />
            <StoryShelf
              title={
                <>
                  <span className="text-amber-300">⭐</span> Little Stars{" "}
                  <span className="text-gray-400 text-base font-normal">Ages 3-5</span>
                </>
              }
              stories={littleStars}
              seeAllHref="/ages/3-5"
              seeAllLabel="See all Little Stars stories →"
              linkClass="text-gold/80 hover:text-gold"
            />
            <StoryShelf
              title={
                <>
                  <span className="text-teal">🌙</span> Rising Moons{" "}
                  <span className="text-gray-400 text-base font-normal">Ages 6-8</span>
                </>
              }
              stories={risingMoons}
              seeAllHref="/ages/6-8"
              seeAllLabel="See all Rising Moons stories →"
              linkClass="text-teal hover:text-gold"
            />
            <StoryShelf
              title={
                <>
                  <span className="text-lavender">🦋</span> Young Explorers{" "}
                  <span className="text-gray-400 text-base font-normal">Ages 9-12</span>
                </>
              }
              stories={youngExplorers}
              seeAllHref="/ages/9-12"
              seeAllLabel="See all Young Explorers stories →"
              linkClass="text-lavender/80 hover:text-lavender"
            />

            {/* Browse by Category */}
            <div className="mt-10 mb-4">
              <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                <span className="text-gold">🗂</span> Browse by Category
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {Object.entries(CATEGORIES).map(([slug, cat]) => (
                  <Link
                    key={slug}
                    href={`/${slug}`}
                    className="bg-navy-lighter rounded-xl p-4 border border-gray-700/30 hover:border-gold/40 transition-colors group"
                  >
                    <div className="text-2xl mb-2">{cat.icon}</div>
                    <div className="text-sm font-semibold text-gray-200 group-hover:text-gold transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                      {cat.label}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Browse by Prophet */}
            <div className="mt-6 mb-6">
              <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                <span className="text-gold">✨</span> Browse by Prophet
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  { slug: "prophet-muhammad", name: "Prophet Muhammad ﷺ" },
                  { slug: "prophet-yusuf", name: "Prophet Yusuf" },
                  { slug: "prophet-ibrahim", name: "Prophet Ibrahim" },
                  { slug: "prophet-musa", name: "Prophet Musa" },
                  { slug: "prophet-sulayman", name: "Prophet Sulayman" },
                  { slug: "prophet-nuh", name: "Prophet Nuh" },
                  { slug: "prophet-yunus", name: "Prophet Yunus" },
                  { slug: "prophet-ayyub", name: "Prophet Ayyub" },
                  { slug: "prophet-adam", name: "Prophet Adam" },
                ].map(({ slug, name }) => (
                  <Link
                    key={slug}
                    href={`/prophets/${slug}`}
                    className="text-sm px-4 py-2 rounded-full border border-gold/30 text-gold/80 hover:bg-gold/10 hover:text-gold transition-colors"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-center mt-4">
              <Link href="/library" className="inline-block border-2 border-gold/50 text-gold font-semibold px-8 py-3 rounded-xl hover:bg-gold/10 transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                Browse All {STORY_COUNT} Stories →
              </Link>
            </div>

            {/* Blog teaser */}
            <div className="mt-12">
              <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                <span className="text-gold">📝</span> For Muslim Parents
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {blogPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="bg-navy-lighter rounded-xl p-4 border border-gray-700/30 hover:border-gold/30 transition-colors group"
                  >
                    <p className="text-xs text-gray-500 mb-2">{post.readingTimeMinutes} min read</p>
                    <h3 className="text-sm font-semibold text-gray-200 group-hover:text-gold transition-colors leading-snug" style={{ fontFamily: "Outfit, sans-serif" }}>
                      {post.title}
                    </h3>
                  </Link>
                ))}
              </div>
              <div className="mt-3 text-right">
                <Link href="/blog" className="text-gold/70 text-xs hover:text-gold transition-colors">
                  See all articles →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Donate / Support */}
        <section className="py-12 md:py-20 px-4 bg-navy-light/50" id="support">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
              Free for Every Muslim Family
            </h2>
            <p className="text-gray-400 mb-8 text-sm">
              NoorBedtime is free forever. If these stories bring light to your home, consider supporting us so we can keep growing.
            </p>
            <div className="bg-gradient-to-br from-gold/10 to-navy-lighter rounded-2xl p-8 border border-gold/30 relative mb-3">
              <div className="text-3xl mb-4">💛</div>
              <p className="text-gray-300 text-sm mb-6">
                Every donation helps us create more illustrated Islamic stories for Muslim children everywhere.
              </p>
              <Link
                href="/donate"
                className="cta-glow block bg-gold text-navy font-bold py-3.5 rounded-xl hover:bg-gold-light transition-colors text-sm"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                ❤️ Support NoorBedtime
              </Link>
            </div>
            <p className="text-teal text-xs">All {STORY_COUNT} stories are always free. No account needed.</p>
          </div>
        </section>

        {/* How it works */}
        <section className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10" style={{ fontFamily: "Outfit, sans-serif" }}>
              Bedtime Made Beautiful
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl mb-3">📖</div>
                <h3 className="text-base font-bold mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>1. Pick a Story</h3>
                <p className="text-gray-400 text-sm">Browse by age, theme, or prophet. All {STORY_COUNT} stories are free — no signup needed.</p>
              </div>
              <div>
                <div className="text-3xl mb-3">🌙</div>
                <h3 className="text-base font-bold mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>2. Read Together</h3>
                <p className="text-gray-400 text-sm">Beautiful illustrations, gentle pace, dark mode. Perfect for bedtime.</p>
              </div>
              <div>
                <div className="text-3xl mb-3">😴</div>
                <h3 className="text-base font-bold mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>3. Sweet Dreams</h3>
                <p className="text-gray-400 text-sm">Every story ends warm and peaceful — designed to ease into sleep.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust badges */}
        <section className="py-12 md:py-16 px-4 bg-navy-light/50">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { icon: "📖", title: "Quran & Hadith", desc: "Every story cites its source" },
                { icon: "✅", title: "Sahih Sources", desc: "Quran and authentic hadith only" },
                { icon: "🆓", title: "Always Free", desc: "No account, no payment" },
                { icon: "✨", title: "Respectful Art", desc: "No face depictions" },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="bg-navy-lighter rounded-xl p-5 border border-gray-700/20">
                  <div className="text-2xl mb-2">{icon}</div>
                  <h3 className="font-bold text-sm mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>{title}</h3>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO content */}
        <section className="py-12 md:py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center mb-6" style={{ fontFamily: "Outfit, sans-serif" }}>
              About Islamic Bedtime Stories for Kids
            </h2>
            <div className="text-gray-400 leading-relaxed space-y-4 text-sm">
              <p>
                Islamic bedtime stories help Muslim children connect with their faith through the timeless art of storytelling. At NoorBedtime, we bring the beauty of the Quran, the wisdom of Prophet Muhammad (peace be upon him), and the courage of Islamic heroes to life through short, illustrated stories designed for the moments before sleep.
              </p>
              <p>
                Our library of Muslim kids stories spans ages 3 to 12, covering prophet stories like the patience of Yusuf, the bravery of Ibrahim, and the compassion of Muhammad — alongside everyday tales of kindness, honesty, and gratitude rooted in Quranic teachings.
              </p>
              <p>
                Unlike generic children&apos;s story apps, NoorBedtime is built exclusively for Muslim families who want their children to hear stories that reflect their values. Our illustrations follow Islamic art traditions — no faces of prophets are depicted — creating a unique, respectful visual experience.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-16 px-4" id="faq">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center" style={{ fontFamily: "Outfit, sans-serif" }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {HOME_FAQ.map((f) => (
                <details key={f.q} className="group bg-navy-lighter rounded-xl border border-gray-700/30 p-5">
                  <summary
                    className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-sm text-white"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    <h3 className="text-sm font-semibold">{f.q}</h3>
                    <span className="text-gold text-lg shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
