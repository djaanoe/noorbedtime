"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Story } from "@/types";
import AdSlot from "@/components/AdSlot";
import ParentGuide from "@/components/ParentGuide";
import { StoryGuide } from "@/lib/parent-guide";
import { markAsRead } from "@/lib/read-history";
import { StoryAudio, VOICES } from "@/lib/voices";
import { useStoryAudio } from "@/lib/use-story-audio";
import { trackEvent } from "@/lib/analytics";

export default function ReadClient({
  story,
  guide,
  audio,
}: {
  story: Story;
  guide: StoryGuide | null;
  audio: StoryAudio | null;
}) {
  const slug = story.slug;
  const [currentPage, setCurrentPage] = useState(0);
  // Stories with a guide end with a question to talk about, then a dark goodnight screen.
  const [ending, setEnding] = useState<"talk" | "goodnight" | null>(null);
  const questionsRef = useRef<HTMLDialogElement>(null);

  const page = story.pages[currentPage];
  const totalPages = story.pages.length;
  const isFirst = currentPage === 0;
  const isLast = currentPage === totalPages - 1;

  const listen = useStoryAudio({
    slug,
    title: story.title,
    audio,
    page: currentPage,
    onPage: setCurrentPage,
    onEnd: () => {
      if (guide) setEnding("talk");
    },
  });

  function goToPage(target: number) {
    setEnding(null);
    setCurrentPage(target);
    listen.follow(target);
  }

  useEffect(() => {
    if (isLast) markAsRead(slug);
  }, [isLast, slug]);

  useEffect(() => {
    if (ending) window.scrollTo(0, 0);
  }, [ending]);

  function openQuestions() {
    questionsRef.current?.showModal();
    trackEvent("guide_open", { story: slug });
  }

  const askButton = guide && (
    <button
      type="button"
      onClick={openQuestions}
      className="min-h-[44px] self-start rounded-xl border border-gray-600 px-5 text-sm text-gray-200 hover:border-gold hover:text-gold transition-colors"
    >
      My child has a question
    </button>
  );

  if (guide && ending === "goodnight") {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 text-center">
        <p role="status" className="text-2xl text-gray-400" style={{ fontFamily: "Outfit, sans-serif" }}>
          Goodnight
        </p>
        <p className="mt-2 text-gray-500">You can put the phone away now.</p>
        <Link
          href={`/story/${slug}`}
          className="mt-16 flex min-h-[44px] items-center px-4 text-sm text-gray-500 hover:text-gray-300 transition-colors"
        >
          Back to the story page
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080F1A] flex flex-col">
      {guide && (
        <dialog
          ref={questionsRef}
          aria-labelledby="questions-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
          className="m-0 mt-auto w-full max-w-none max-h-[85dvh] overflow-y-auto overscroll-contain rounded-t-2xl bg-navy-light p-0 text-gray-100 backdrop:bg-black/70 md:m-auto md:max-w-xl md:rounded-2xl"
        >
          <div className="px-5 pb-8">
            <div className="sticky top-0 z-10 -mx-5 mb-2 flex items-center justify-between bg-navy-light px-5 py-3">
              <h2 id="questions-title" className="text-lg font-bold">
                When your child asks
              </h2>
              <button
                type="button"
                onClick={() => questionsRef.current?.close()}
                className="min-h-[44px] px-2 text-sm text-gold hover:text-gold-light"
              >
                Close
              </button>
            </div>
            <ParentGuide questions={guide.questions} />
          </div>
        </dialog>
      )}

      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-800/60">
        <Link href={`/story/${slug}`} className="text-gray-400 hover:text-gold transition-colors text-sm flex items-center gap-1">
          ← Back
        </Link>
        <span className="text-xs text-gray-500" style={{ fontFamily: "Outfit, sans-serif" }}>
          {story.title}
        </span>
        <span className="text-xs text-gray-600">{currentPage + 1} / {totalPages}</span>
      </header>

      {/* Progress bar */}
      <div className="h-0.5 bg-gray-800">
        <div
          className="h-full bg-gold transition-all duration-500"
          style={{ width: `${((currentPage + 1) / totalPages) * 100}%` }}
        />
      </div>

      {audio && <audio {...listen.audioProps} />}

      {audio && !ending && (
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 pt-4">
          <button
            type="button"
            onClick={listen.toggle}
            className="flex min-h-[44px] min-w-[112px] items-center justify-center gap-2 rounded-xl border border-gray-500 px-5 text-sm font-semibold text-white hover:border-gold hover:text-gold transition-colors"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
              <path d={listen.playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M3 1.5v13l11-6.5z"} />
            </svg>
            {listen.playing ? "Pause" : "Listen"}
          </button>
          <div role="group" aria-label="Voice" className="flex rounded-xl border border-gray-700">
            {VOICES.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={listen.voice === v.id}
                onClick={() => listen.changeVoice(v.id)}
                className={`min-h-[44px] rounded-xl px-4 text-sm transition-colors ${
                  listen.voice === v.id ? "bg-navy-lighter text-gray-100" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <p role="status" className="text-xs text-gray-400">
            {listen.failed ? "The audio didn't load. Check your connection and try again." : "AI voice"}
          </p>
        </div>
      )}

      {guide && ending === "talk" ? (
        <main className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full px-5 py-10 gap-7">
          <div>
            <p className="text-sm text-gray-400 mb-3">Talk about it together</p>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-balance">
              {guide.talk.question}
            </h1>
          </div>
          <div className="rounded-xl bg-gold/10 p-4">
            <p className="text-sm font-semibold text-gold mb-1">If they go quiet, start with yours</p>
            <p className="text-gray-100 leading-relaxed">&ldquo;{guide.talk.starter}&rdquo;</p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">What to take from this story</p>
            <p className="text-gray-200 leading-relaxed">{guide.talk.takeaway}</p>
          </div>
          {askButton}
        </main>
      ) : (
      <main className="flex-1 flex flex-col md:flex-row max-w-5xl mx-auto w-full px-4 py-6 gap-6">
        {/* Illustration */}
        <div className="md:w-1/2">
          <div className="relative aspect-[3/4] md:aspect-auto md:h-full min-h-[300px] rounded-2xl overflow-hidden bg-navy-lighter">
            <Image
              src={`/illustrations/${slug}/page-${String(page.page_number).padStart(2, "0")}.webp`}
              alt={`Page ${page.page_number}`}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <p className="text-xs text-gray-500 mb-4 tracking-widest uppercase">
            Page {currentPage + 1}
          </p>
          <p className="text-xl md:text-2xl text-gray-100 leading-relaxed font-light">
            {page.text}
          </p>

          {guide && <div className="mt-8 flex">{askButton}</div>}

          {isLast && !guide && (
            <div className="mt-8 space-y-4">
              <div className="bg-navy-lighter rounded-xl p-5 border border-gold/20">
                <p className="text-gold font-semibold mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                  The End 🌙
                </p>
                <p className="text-gray-400 text-sm">
                  May Allah bless your family with sweet dreams.
                </p>
                <Link
                  href="/library"
                  className="mt-3 inline-block text-sm text-gold hover:underline"
                >
                  Explore more stories →
                </Link>
              </div>

              {/* Donate section */}
              <div className="bg-gradient-to-br from-gold/10 to-navy-lighter rounded-xl p-5 border border-gold/20 text-center">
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

              <AdSlot id="reader-after-end" className="mt-2" />
            </div>
          )}
        </div>
      </main>
      )}

      {/* Navigation */}
      <footer className="border-t border-gray-800/60 px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => (ending ? setEnding(null) : goToPage(currentPage - 1))}
            disabled={isFirst}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-700 text-gray-300 text-sm hover:border-gold hover:text-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          {/* Too wide for phones, where the page count and progress bar above do this job */}
          <div className="hidden md:flex gap-1.5">
            {story.pages.map((_, i) => (
              <button
                key={i}
                onClick={() => goToPage(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentPage ? "bg-gold scale-125" : "bg-gray-700 hover:bg-gray-500"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              if (ending) {
                setEnding("goodnight");
                trackEvent("goodnight", { story: slug });
              } else if (isLast) {
                listen.pause();
                setEnding("talk");
              } else {
                goToPage(currentPage + 1);
              }
            }}
            disabled={isLast && !guide}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-navy font-bold text-sm hover:bg-gold-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {ending ? "Say goodnight" : isLast && guide ? "Finish" : "Next →"}
          </button>
        </div>
      </footer>
    </div>
  );
}
