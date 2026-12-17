"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FeatherGlyph } from "@/components/illustrations/PeacockFeather";
import type { Content } from "@/lib/i18n";
import { pageFromPath, pathFor, type Locale } from "@/lib/routes";
import { FluteToggle } from "./FluteToggle";
import { LanguageSwitch } from "./LanguageSwitch";

interface HeaderProps {
  locale: Locale;
  nav: Content["nav"];
  siteName: string;
}

export function Header({ locale, nav, siteName }: HeaderProps) {
  const current = pageFromPath(usePathname());
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const links = [
    { page: "", label: nav.home },
    { page: "write", label: nav.write },
    { page: "about", label: nav.about },
  ] as const;

  return (
    <header
      className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-10 sm:py-6"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <Link href={pathFor(locale)} onClick={closeMenu} className="flex min-h-11 items-center gap-3">
        <FeatherGlyph className="h-9 w-auto" />
        <span className="font-display text-2xl leading-none whitespace-nowrap">{siteName}</span>
      </Link>

      <div className="flex items-center gap-1 sm:gap-3 md:gap-8">
        <nav
          id="site-menu"
          aria-label={nav.label}
          className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full border-y border-beige bg-ivory px-5 py-4 sm:px-10 md:static md:block md:border-0 md:p-0`}
        >
          <ul className="flex flex-col md:flex-row md:gap-8">
            {links.map(({ page, label }) => (
              <li key={page}>
                <Link
                  href={pathFor(locale, page)}
                  onClick={closeMenu}
                  aria-current={current === page ? "page" : undefined}
                  className="flex min-h-12 items-center font-display text-2xl decoration-gold decoration-1 underline-offset-8 transition-colors duration-500 hover:text-krishna-deep aria-[current]:underline md:min-h-11 md:font-sans md:text-[0.95rem]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <FluteToggle label={nav.flute} />
          <LanguageSwitch locale={locale} page={current} label={nav.language} />
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-label={nav.menu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
          </button>
        </div>
      </div>
    </header>
  );
}
