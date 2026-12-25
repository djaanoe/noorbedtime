import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { STORY_COUNT } from "@/lib/story-count";

export const metadata: Metadata = {
  title: {
    default: "Free Islamic Bedtime Stories for Kids | NoorBedtime",
    template: "%s | NoorBedtime",
  },
  description:
    `Free illustrated Islamic bedtime stories for kids aged 3-12, from the Quran and authentic hadith. Read ${STORY_COUNT} Muslim bedtime stories online, no sign-up needed.`,
  keywords: [
    "Islamic bedtime stories for kids",
    "free Islamic bedtime stories",
    "Islamic bedtime stories",
    "Muslim kids stories",
    "Quran stories for kids",
    "Prophet stories for children",
    "Islamic children books",
  ],
  openGraph: {
    type: "website",
    siteName: "NoorBedtime",
    url: "https://noorbedtime.com",
  },
  twitter: { card: "summary_large_image" },
  metadataBase: new URL("https://noorbedtime.com"),
  verification: {
    google: "FILNucUhFCmvI2fYsiBKkOCMEvVl-z8gK46384rQK0c",
  },
  other: {
    "google-adsense-account": "ca-pub-4772774051728006",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* AdSense — in <head> so the crawler finds it in static HTML */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4772774051728006"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-44748M67ZC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-44748M67ZC');
          `}
        </Script>
      </body>
    </html>
  );
}
