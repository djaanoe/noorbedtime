import Link from "next/link";
import { ReactNode } from "react";
import StoryCard from "@/components/StoryCard";
import { getCoverThumb } from "@/lib/home";
import { Story } from "@/types";

interface Props {
  title: ReactNode;
  stories: Story[];
  seeAllHref: string;
  seeAllLabel: string;
  linkClass: string;
  /** Keep one sideways-scrolling row on every screen, for shelves with more than five stories. */
  scroll?: boolean;
}

/** One row of covers. Phones swipe it sideways; larger screens show five across. */
export default function StoryShelf({ title, stories, seeAllHref, seeAllLabel, linkClass, scroll }: Props) {
  return (
    <div className="mb-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">{title}</h2>
      <div className={`shelf ${scroll ? "" : "shelf-grid"}`}>
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} cover={getCoverThumb(story.slug)} />
        ))}
      </div>
      <div className="mt-2 text-right">
        <Link href={seeAllHref} className={`inline-block py-2 text-sm transition-colors ${linkClass}`}>
          {seeAllLabel}
        </Link>
      </div>
    </div>
  );
}
