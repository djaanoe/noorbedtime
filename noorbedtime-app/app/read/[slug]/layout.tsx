import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

// The reader is rendered in the browser, so search engines only see a loading screen.
// Keep it out of the index and point to /story/[slug], which carries the full text.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    alternates: { canonical: `https://noorbedtime.com/story/${slug}` },
    robots: { index: false, follow: true },
  };
}

export default function ReadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
