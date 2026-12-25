"use client";
import { ReactNode, useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AgeButtons, PickedStory, PickerStory, useStoryPicker } from "@/components/StoryPicker";
import { trackEvent } from "@/lib/analytics";
import { rollHero } from "@/lib/hero-rotation";

export interface HeroStory {
  slug: string;
  title: string;
  image: string;
  alt: string;
}

interface Props {
  heroStories: HeroStory[];
  pickerStories: PickerStory[];
  /** Headline and intro. */
  children: ReactNode;
  facts: ReactNode;
}

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function HomeHero({ heroStories, pickerStories, children, facts }: Props) {
  const picker = useStoryPicker(pickerStories, "home");

  // The inline script in app/page.tsx picks a story on a full page load. When someone comes
  // back to the homepage through a link, that script does not run again, so pick here.
  useBeforePaint(() => {
    const w = window as unknown as { heroRolled?: boolean };
    if (w.heroRolled) w.heroRolled = false;
    else rollHero(heroStories.map((s) => s.image));
  }, [heroStories]);

  return (
    <header className="relative pt-20 md:pt-14 overflow-hidden geo-pattern">
      <div className="relative max-w-6xl mx-auto px-4 flex flex-col md:min-h-[600px] md:justify-center md:py-10">
        <div className="relative z-10 md:max-w-[560px]">
          {children}
          <h2 className="mt-5 mb-3 text-lg font-bold md:mt-7">How old is your child? We&apos;ll pick a story.</h2>
          <AgeButtons picker={picker} primary />
          <PickedStory picker={picker} />
        </div>

        <div className="hero-scene relative -mx-4 mt-2 h-[290px] md:absolute md:m-0 md:h-auto md:inset-y-0 md:left-[42%] md:right-[calc(50%-50vw)]">
          {heroStories.map((s, i) => (
            <div key={s.slug} className={`hero-story hero-story-${i} absolute inset-0`}>
              <Image src={s.image} alt={s.alt} fill className="object-cover object-[50%_48%]" />
            </div>
          ))}
        </div>

        <div className="relative z-10 -mt-3 md:mt-7">
          {heroStories.map((s, i) => (
            <div key={s.slug} className={`hero-story hero-story-${i}`}>
              <p className="text-gold-light text-sm font-semibold">Or start with this one</p>
              <Link
                href={`/story/${s.slug}`}
                className="inline-block text-2xl font-bold mt-0.5 mb-3 hover:text-gold transition-colors"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {s.title}
              </Link>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/read/${s.slug}`}
                  onClick={() => trackEvent("home_read_tonight", { story: s.slug })}
                  className="flex-1 md:flex-none text-center border border-gray-500 bg-navy/70 text-white font-bold px-7 py-[11px] rounded-xl hover:border-gold hover:text-gold transition-colors"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Read it now
                </Link>
                <Link
                  href="/library"
                  onClick={() => trackEvent("home_browse_all")}
                  className="flex-1 md:flex-none text-center text-gray-200 font-bold px-4 py-3 rounded-xl hover:text-gold transition-colors"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  All stories
                </Link>
              </div>
            </div>
          ))}
        </div>
        {facts}
      </div>
    </header>
  );
}
