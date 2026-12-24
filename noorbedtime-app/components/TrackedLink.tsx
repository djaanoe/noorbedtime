"use client";
import Link from "next/link";
import { ComponentProps } from "react";

type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** A link that also records a Google Analytics event when it is clicked. */
export default function TrackedLink({
  event,
  ...props
}: ComponentProps<typeof Link> & { event: string }) {
  return (
    <Link
      {...props}
      onClick={() => (window as unknown as { gtag?: Gtag }).gtag?.("event", event)}
    />
  );
}
