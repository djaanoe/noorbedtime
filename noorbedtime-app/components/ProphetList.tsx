import Link from "next/link";
import StoryCard from "@/components/StoryCard";
import { ALL_PROPHETS } from "@/lib/all-prophets";
import { getStoriesByProphet } from "@/lib/stories";
import { Story } from "@/types";

const outfit = { fontFamily: "Outfit, sans-serif" };

/** The prophet collection grouped by prophet, followed by any story that belongs to none of them. */
export default function ProphetList({ stories }: { stories: Story[] }) {
  const groups = ALL_PROPHETS.map((p) => ({
    ...p,
    id: p.name.replace(/[^A-Za-z-]/g, "").toLowerCase(),
    label: `Prophet ${p.name}${p.english ? ` (${p.english})` : ""}`,
    // Prophets without their own page are matched by "Prophet <name>" in the story's source line.
    stories: p.page
      ? getStoriesByProphet(p.page)
      : stories.filter((s) => s.source_detail?.includes(`Prophet ${p.name}`)),
  }));
  const grouped = new Set(groups.flatMap((g) => g.stories.map((s) => s.slug)));
  const others = stories.filter((s) => !grouped.has(s.slug));

  return (
    <>
      <h2 className="text-xl font-bold text-white mb-2" style={outfit}>
        All 25 prophets in the Quran
      </h2>
      <p className="text-gray-400 max-w-2xl leading-relaxed mb-4">
        The Quran mentions 25 prophets by name. Pick one to see what children can learn from him and the stories we have.
      </p>
      <nav aria-label="Prophets" className="flex flex-wrap gap-2 mb-10">
        {groups.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className={`text-sm px-3 py-1.5 rounded-full border transition-colors hover:border-gold hover:text-gold ${
              g.stories.length > 0 ? "border-gray-500 text-white" : "border-gray-700 text-gray-400"
            }`}
          >
            {g.name}
          </a>
        ))}
      </nav>

      <ol>
        {groups.map((g) => (
          <li
            key={g.id}
            id={g.id}
            className="scroll-mt-20 border-t border-gray-700/40 py-6 md:grid md:grid-cols-[300px_1fr] md:gap-8"
          >
            <div>
              <h3 className="text-lg font-bold text-white" style={outfit}>
                {g.page ? (
                  <Link href={`/prophets/${g.page}`} className="hover:text-gold transition-colors">{g.label}</Link>
                ) : (
                  g.label
                )}{" "}
                <span className="text-gold/70 font-normal" dir="rtl" lang="ar">{g.arabic}</span>
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mt-2">{g.lesson}</p>
              <p className="text-gray-400 text-xs mt-2">Quran {g.quran}</p>
              {g.page && (
                <Link href={`/prophets/${g.page}`} className="inline-block text-gold text-sm mt-3 hover:underline">
                  About {g.label}
                </Link>
              )}
            </div>
            {g.stories.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-5 md:mt-0">
                {g.stories.map((story) => (
                  <StoryCard key={story.slug} story={story} />
                ))}
              </div>
            ) : (
              <p className="self-center justify-self-start inline-block mt-4 md:mt-0 text-sm text-gray-400 border border-dashed border-gray-600 rounded-xl px-4 py-3">
                Story coming soon
              </p>
            )}
          </li>
        ))}
      </ol>

      {others.length > 0 && (
        <section className="border-t border-gray-700/40 pt-8">
          <h2 className="text-xl font-bold text-white mb-5" style={outfit}>
            More stories from the Quran and hadith
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {others.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
