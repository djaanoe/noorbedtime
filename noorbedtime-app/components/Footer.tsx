import Link from "next/link";
import Logo from "@/components/Logo";
import { AGE_LINKS, MAIN_LINKS } from "@/lib/nav";
import { getAllCategories, CATEGORIES } from "@/lib/stories";
import { THEME_HUBS } from "@/lib/themes";
import { LANG_CODES, LANGS } from "@/lib/translations";

interface FooterLink {
  href: string;
  label: string;
  lang?: string;
}

// Same links and order as the header first, then the rest of the site's collection pages.
const inMain = new Set(MAIN_LINKS.map((l) => l.href));
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: "Explore", links: [...MAIN_LINKS, { href: "/donate", label: "Donate" }] },
  {
    title: "Collections",
    links: [
      ...getAllCategories()
        .map((slug) => ({ href: `/${slug}`, label: CATEGORIES[slug].label }))
        .filter((l) => !inMain.has(l.href)),
      { href: "/quick-reads", label: "Quick Reads" },
      { href: "/bedtime-reads", label: "Bedtime Reads" },
    ],
  },
  {
    title: "Themes",
    links: Object.entries(THEME_HUBS).map(([slug, hub]) => ({ href: `/themes/${slug}`, label: hub.label })),
  },
  { title: "By age", links: AGE_LINKS },
  {
    title: "Other languages",
    links: LANG_CODES.map((code) => ({ href: `/${code}`, label: LANGS[code].nativeName, lang: LANGS[code].htmlLang })),
  },
];

export default function Footer() {
  return (
    <footer className="py-10 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <div>
            <Logo className="text-xl mb-2" />
            <p className="text-gray-400 text-sm">Stories of Light, Before Goodnight</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold text-white mb-2">{column.title}</h2>
                <ul>
                  {column.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} lang={l.lang} className="inline-block py-1.5 text-sm text-gray-400 hover:text-gold transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-wrap gap-x-6 gap-y-3 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} NoorBedtime. Made with love for the Muslim Ummah.</p>
          <p>
            Made by <span className="text-gray-300">Janu Prasetya</span> on{" "}
            <a href="https://www.threads.net/@djaanoe" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">Threads</a>{" "}
            and{" "}
            <a href="https://www.linkedin.com/in/januprasetya/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">LinkedIn</a>
          </p>
          <p className="flex gap-4 md:ml-auto">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
