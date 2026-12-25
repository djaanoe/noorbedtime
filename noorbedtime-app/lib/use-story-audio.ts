"use client";
import { useEffect, useRef, useState } from "react";
import { StoryAudio, VOICES, VoiceId } from "@/lib/voices";
import { trackEvent } from "@/lib/analytics";

const VOICE_KEY = "noorbedtime-voice";

interface Options {
  slug: string;
  title: string;
  audio: StoryAudio | null;
  page: number;
  /** The recording has moved on to another page. */
  onPage: (page: number) => void;
  onEnd: () => void;
}

/** Plays the recording of a story and keeps it on the same page as the reader. */
export function useStoryAudio({ slug, title, audio, page, onPage, onEnd }: Options) {
  const ref = useRef<HTMLAudioElement>(null);
  const [voice, setVoice] = useState<VoiceId>("heart");
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  // The page the recording is on, and a jump still waiting for the file to load.
  const audioPage = useRef(0);
  const pendingSeek = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(VOICE_KEY);
      if (VOICES.some((v) => v.id === saved)) setVoice(saved as VoiceId);
    } catch {
      // Storage can be blocked. The first voice is used then.
    }
  }, []);

  // Set by hand rather than as a prop: a prop change would reload the file and cut off play().
  function loadVoice(el: HTMLAudioElement, wanted: VoiceId) {
    const src = `/audio/${wanted}/${slug}.mp3`;
    if (el.getAttribute("src") !== src) el.src = src;
    else if (el.error) el.load();
  }

  function seekToPage(target: number, inVoice: VoiceId = voice) {
    const el = ref.current;
    if (!el || !audio) return;
    audioPage.current = target;
    const seconds = audio[inVoice][target];
    if (el.readyState >= 1) {
      el.currentTime = seconds;
    } else {
      pendingSeek.current = seconds;
    }
  }

  function start() {
    setFailed(false);
    ref.current?.play().catch((error: Error) => {
      // AbortError only means that a pause or a new voice came first.
      if (error.name !== "AbortError") setFailed(true);
    });
  }

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    loadVoice(el, voice);
    // Carry on where it stopped, unless the reader has moved to another page or it had finished.
    if (audioPage.current !== page || el.ended) seekToPage(page);
    start();
    trackEvent("listen_start", { story: slug, voice });
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: "NoorBedtime",
        artwork: [{ src: `/illustrations/${slug}/page-00.webp`, type: "image/webp" }],
      });
    }
  }

  function changeVoice(next: VoiceId) {
    const el = ref.current;
    if (!el || next === voice) return;
    const wasPlaying = !el.paused;
    loadVoice(el, next);
    seekToPage(page, next);
    setVoice(next);
    try {
      localStorage.setItem(VOICE_KEY, next);
    } catch {
      // Only means the choice is not remembered.
    }
    if (wasPlaying) start();
  }

  const audioProps = {
    ref,
    preload: "none" as const,
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onLoadedMetadata: () => {
      if (ref.current && pendingSeek.current !== null) ref.current.currentTime = pendingSeek.current;
      pendingSeek.current = null;
    },
    onTimeUpdate: () => {
      const el = ref.current;
      if (!el || !audio || el.paused || el.seeking || pendingSeek.current !== null) return;
      const starts = audio[voice];
      let now = starts.length - 1;
      while (now > 0 && starts[now] > el.currentTime + 0.05) now--;
      if (now !== audioPage.current) {
        audioPage.current = now;
        onPage(now);
      }
    },
    onEnded: () => {
      setPlaying(false);
      onEnd();
    },
    onError: () => {
      setPlaying(false);
      setFailed(true);
      // Start again from the page on screen when the reader retries.
      audioPage.current = -1;
    },
  };

  return {
    voice,
    playing,
    failed,
    toggle,
    changeVoice,
    audioProps,
    pause: () => ref.current?.pause(),
    /** Call when the reader turns the page by hand. A playing recording follows along. */
    follow: (target: number) => {
      if (ref.current && !ref.current.paused) seekToPage(target);
    },
  };
}
