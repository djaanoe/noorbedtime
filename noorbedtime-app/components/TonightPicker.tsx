"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Story } from "@/types";
import { getReadSlugs } from "@/lib/read-history";
import { trackEvent } from "@/lib/analytics";

export interface PickerStory {
  slug: string;
  title: string;
  tier: Story["age_tier"];
  minutes: number;
  cover: string;
}

/** `short` is the longest read-aloud time that still counts as a short one for that age. */
const AGES: { tier: Story["age_tier"]; label: string; short: number }[] = [
  { tier: "little_stars", label: "3-5", short: 1 },
  { tier: "rising_moons", label: "6-8", short: 1 },
  { tier: "young_explorers", label: "9-12", short: 3 },
];

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Optional helper above the library: give the child's age, get one story. */
export default function TonightPicker({ stories }: { stories: PickerStory[] }) {
  const [tier, setTier] = useState<Story["age_tier"] | null>(null);
  const [short, setShort] = useState(false);
  const [queue, setQueue] = useState<PickerStory[]>([]);
  const [index, setIndex] = useState(0);

  // Unread stories come first. Once all are read, the read ones come round again.
  function pick(nextTier: Story["age_tier"], nextShort: boolean) {
    const age = AGES.find((a) => a.tier === nextTier)!;
    const read = new Set(getReadSlugs());
    const fits = shuffle(
      stories.filter((s) => s.tier === nextTier && (!nextShort || s.minutes <= age.short))
    );
    setTier(nextTier);
    setShort(nextShort);
    setQueue([...fits.filter((s) => !read.has(s.slug)), ...fits.filter((s) => read.has(s.slug))]);
    setIndex(0);
  }

  const story = queue[index];

  return (
    <section aria-labelledby="tonight" className="mb-10 rounded-2xl bg-navy-lighter p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div>
          <h2 id="tonight" className="text-lg font-bold">
            Not sure what to read tonight?
          </h2>
          <p className="text-sm text-gray-400">Tap your child&apos;s age and we&apos;ll pick one.</p>
        </div>
        <div className="flex gap-2" role="group" aria-label="Your child's age">
          {AGES.map((a) => (
            <button
              key={a.tier}
              type="button"
              aria-pressed={tier === a.tier}
              onClick={() => {
                pick(a.tier, short);
                trackEvent("picker_age", { age: a.label });
              }}
              className={`min-h-[44px] min-w-[64px] rounded-xl border px-4 text-sm font-semibold transition-colors ${
                tier === a.tier
                  ? "border-gold bg-gold text-navy"
                  : "border-gray-600 text-gray-200 hover:border-gold hover:text-gold"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {tier && story && (
        <div className="mt-5 flex gap-4 sm:gap-6">
          <div className="relative aspect-[3/4] w-28 shrink-0 self-start overflow-hidden rounded-xl bg-navy sm:w-36">
            <Image src={story.cover} alt="" fill sizes="144px" className="object-cover object-top" />
          </div>
          <div className="flex min-w-0 flex-col items-start">
            <div aria-live="polite">
              <h3 className="text-xl font-bold leading-tight">{story.title}</h3>
              <p className="mt-1 text-sm text-gray-400">About {story.minutes} min to read aloud</p>
            </div>
            <label className="mt-2 flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-gray-200">
              <input
                type="checkbox"
                checked={short}
                onChange={(e) => pick(tier, e.target.checked)}
                className="h-5 w-5 accent-gold"
              />
              Just a short one tonight
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              <Link
                href={`/read/${story.slug}`}
                onClick={() => trackEvent("picker_start", { story: story.slug })}
                className="flex min-h-[44px] items-center rounded-xl bg-gold px-5 text-sm font-bold text-navy hover:bg-gold-light transition-colors"
              >
                Start reading
              </Link>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % queue.length)}
                className="min-h-[44px] rounded-xl border border-gray-600 px-5 text-sm text-gray-200 hover:border-gold hover:text-gold transition-colors"
              >
                Pick another
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
