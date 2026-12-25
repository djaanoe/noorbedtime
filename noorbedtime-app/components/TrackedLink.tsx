"use client";
import Link from "next/link";
import { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";

/** A link that also records a Google Analytics event when it is clicked. */
export default function TrackedLink({
  event,
  ...props
}: ComponentProps<typeof Link> & { event: string }) {
  return <Link {...props} onClick={() => trackEvent(event)} />;
}
