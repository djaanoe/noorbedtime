import { notFound } from "next/navigation";
import { storyMetadata, TranslatedStory } from "@/components/TranslatedPages";
import { getTranslatedSlugs } from "@/lib/translations";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getTranslatedSlugs("fr").map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  return storyMetadata("fr", params.slug);
}

export default function Page({ params }: Props) {
  if (!getTranslatedSlugs("fr").includes(params.slug)) notFound();
  return <TranslatedStory lang="fr" slug={params.slug} />;
}
