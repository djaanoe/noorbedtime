import Link from "next/link";
import { ALL_PROPHETS } from "@/lib/all-prophets";
import { getStoriesByProphet } from "@/lib/stories";

export default function ProphetList() {
  return (
    <section className="mt-16" aria-labelledby="all-prophets">
      <h2 id="all-prophets" className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "Outfit, sans-serif" }}>
        All 25 prophets in the Quran, with a lesson for kids
      </h2>
      <p className="text-gray-400 max-w-2xl leading-relaxed mb-6">
        The Quran mentions 25 prophets by name. Here is what children can learn from each one, and where to read about
        them in the Quran.
      </p>
      <ol className="grid md:grid-cols-2 gap-x-8">
        {ALL_PROPHETS.map((p, i) => {
          const stories = p.page ? getStoriesByProphet(p.page) : [];
          const label = `Prophet ${p.name}${p.english ? ` (${p.english})` : ""}`;
          return (
            <li key={p.name} className="flex gap-4 py-4 border-t border-gray-700/40">
              <span className="text-gray-400 text-sm w-6 shrink-0 pt-0.5">{i + 1}</span>
              <div className="min-w-0">
                <h3 className="font-semibold text-white">
                  {p.page ? (
                    <Link href={`/prophets/${p.page}`} className="text-gold hover:underline">{label}</Link>
                  ) : (
                    label
                  )}{" "}
                  <span className="text-gray-400 font-normal" dir="rtl" lang="ar">{p.arabic}</span>
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mt-1">{p.lesson}</p>
                <p className="text-gray-400 text-xs mt-1">Quran {p.quran}</p>
                {stories.length > 0 && (
                  <p className="text-sm mt-2">
                    Read:{" "}
                    {stories.slice(0, 3).map((s, j) => (
                      <span key={s.slug}>
                        {j > 0 && ", "}
                        <Link href={`/story/${s.slug}`} className="text-gold hover:underline">{s.title}</Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
