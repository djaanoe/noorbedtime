"use client";
import { AgeButtons, PickedStory, PickerStory, useStoryPicker } from "@/components/StoryPicker";

/** Optional helper above the library: give the child's age, get one story. */
export default function TonightPicker({ stories }: { stories: PickerStory[] }) {
  const picker = useStoryPicker(stories, "library");
  return (
    <section aria-labelledby="tonight" className="mb-10 rounded-2xl bg-navy-lighter p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div>
          <h2 id="tonight" className="text-lg font-bold">
            Not sure what to read tonight?
          </h2>
          <p className="text-sm text-gray-400">Tap your child&apos;s age and we&apos;ll pick one.</p>
        </div>
        <AgeButtons picker={picker} />
      </div>
      <PickedStory picker={picker} />
    </section>
  );
}
