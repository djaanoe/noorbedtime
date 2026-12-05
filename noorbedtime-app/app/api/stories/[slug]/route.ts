import { NextResponse } from "next/server";
import { getAllStories, getStoryBySlug } from "@/lib/stories";

// Pre-generated at build time as static JSON (the site is a static export).
export const dynamic = "force-static";

export function generateStaticParams() {
  return getAllStories().map((s) => ({ slug: s.slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(story);
}
