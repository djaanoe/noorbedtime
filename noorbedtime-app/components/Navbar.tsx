"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";
import { AGE_LINKS, MAIN_LINKS } from "@/lib/nav";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <nav aria-label="Main" className="fixed top-0 w-full z-50 bg-navy/90 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center py-2">
          <Logo className="text-xl" />
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {MAIN_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-300 hover:text-gold text-sm font-medium px-3 py-2 transition-colors">
              {l.label}
            </Link>
          ))}
          <Link href="/donate" className="ml-2 text-gray-200 text-sm font-semibold border border-gray-600 px-4 py-1.5 rounded-full hover:border-gold hover:text-gold transition-colors">
            ❤️ Donate
          </Link>
        </div>
        <button
          className="md:hidden -mr-3 p-3 text-gray-300 hover:text-gold"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-navy-light border-t border-gray-800 px-4 py-3 flex flex-col">
          {MAIN_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-200 hover:text-gold py-2.5" onClick={close}>
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 py-2.5">
            {AGE_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="flex-1 rounded-xl border border-gray-600 py-2.5 text-center text-sm text-gray-200 hover:border-gold hover:text-gold" onClick={close}>
                {l.label}
              </Link>
            ))}
          </div>
          <Link href="/donate" className="text-gold py-2.5" onClick={close}>❤️ Donate</Link>
        </div>
      )}
    </nav>
  );
}
