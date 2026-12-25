"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Story } from "@/types";
import { getReadSlugs } from "@/lib/read-history";
import { trackEvent } from "@/lib/analytics";

type Tier = Story["age_tier"];

export interface PickerStory {
  slug: string;
  title: string;
  tier: Tier;
  minutes: number;
  cover: string;
}

/** `short` is the longest read-aloud time that still counts as a short one for that age. */
const AGES: { tier: Tier; label: string; short: number }[] = [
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

/** `place` says where the picker sits, for analytics. */
export function useStoryPicker(stories: PickerStory[], place: "home" | "library") {
  const [tier, setTier] = useState<Tier | null>(null);
  const [short, setShort] = useState(false);
  const [queue, setQueue] = useState<PickerStory[]>([]);
  const [index, setIndex] = useState(0);

  // Unread stories come first. Once all are read, the read ones come round again.
  function pick(nextTier: Tier, nextShort: boolean) {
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

  return {
    place,
    tier,
    short,
    story: queue[index] as PickerStory | undefined,
    pick,
    next: () => setIndex((i) => (i + 1) % queue.length),
  };
}

type Picker = ReturnType<typeof useStoryPicker>;

/** Links to the age pages, so they work before the script loads and search engines can follow them. */
export function AgeButtons({ picker, primary }: { picker: Picker; primary?: boolean }) {
  const { tier, short, pick, place } = picker;
  // Before a choice, the homepage buttons are the main call to action. After it, "Start reading" is.
  const solid = primary && !tier;
  return (
    <div className="flex gap-2 sm:gap-3" role="group" aria-label="Your child's age">
      {AGES.map((a) => (
        <Link
          key={a.tier}
          href={`/ages/${a.label}`}
          aria-current={tier === a.tier ? "true" : undefined}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            pick(a.tier, short);
            trackEvent("picker_age", { age: a.label, place });
          }}
          className={`flex items-center justify-center rounded-xl border font-bold transition-colors ${
            primary ? "min-h-[52px] flex-1 px-3 text-base md:flex-none md:px-7" : "min-h-[44px] min-w-[64px] px-4 text-sm"
          } ${
            solid || tier === a.tier
              ? "border-gold bg-gold text-navy hover:bg-gold-light"
              : "border-gray-600 text-gray-200 hover:border-gold hover:text-gold"
          }`}
        >
          {primary && <span className="mr-1">Ages</span>}
          {a.label}
        </Link>
      ))}
    </div>
  );
}

export function PickedStory({ picker }: { picker: Picker }) {
  const { tier, short, story, pick, next, place } = picker;
  if (!tier || !story) return null;
  return (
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
            onClick={() => trackEvent("picker_start", { story: story.slug, place })}
            className="flex min-h-[44px] items-center rounded-xl bg-gold px-5 text-sm font-bold text-navy hover:bg-gold-light transition-colors"
          >
            Start reading
          </Link>
          <button
            type="button"
            onClick={next}
            className="min-h-[44px] rounded-xl border border-gray-600 px-5 text-sm text-gray-200 hover:border-gold hover:text-gold transition-colors"
          >
            Pick another
          </button>
        </div>
      </div>
    </div>
  );
}
