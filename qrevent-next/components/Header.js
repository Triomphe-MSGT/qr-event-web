"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { NAV, SITE } from "@/lib/site";
import { IconMenu, IconClose } from "./Icons";

// overHero: l'en-tête est transparent au-dessus de la photo d'ouverture, puis devient blanc au défilement.
export default function Header({ overHero = false }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const onApp = pathname === "/app" || pathname.startsWith("/app/");
  const transparent = overHero && !onApp && !scrolled && !open;

  return (
    <header className={`header ${transparent ? "header--clear" : "header--solid"}`}>
      <div className="container header__inner">
        <Logo light={transparent} />

        <nav className="header__nav" aria-label="Navigation principale">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="header__link"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <a href={SITE.apkUrl} download="QR-Event.apk" className="btn btn--primary btn--sm header__cta">
            Télécharger
          </a>
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} hidden={!open}>
        <nav className="container mobile-menu__nav" aria-label="Navigation mobile">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="mobile-menu__link">
              {item.label}
            </Link>
          ))}
          <a href={SITE.apkUrl} download="QR-Event.apk" className="btn btn--primary btn--block" onClick={() => setOpen(false)}>
            Télécharger l'application
          </a>
        </nav>
      </div>
    </header>
  );
}
