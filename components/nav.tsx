"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { copy, href, type Lang } from "@/lib/site";

function logicalPath(pathname: string) {
  for (const prefix of ["/en", "/pt"]) {
    if (pathname === prefix) return "/";
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  }
  return pathname || "/";
}

export function Nav({ lang }: { lang: Lang }) {
  const t = copy(lang);
  const pathname = usePathname();
  const path = logicalPath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const links = t.nav.filter((n) => n.href !== "/" && n.href !== "/marcar");
  const pt = lang === "pt";

  return (
    <>
      <header className={`top${scrolled || open ? " scrolled" : ""}${path === "/" && !scrolled && !open ? " on-dark" : ""}`}>
        <div className="wrap top-inner">
          <Link className="brand" href={href(lang, "/")} aria-label="Anivet">
            <img src="/logo.png" alt="Anivet" />
          </Link>
          <nav className="nav" aria-label={pt ? "Secções" : "Sections"}>
            {links.map((item) => (
              <Link key={item.href} href={href(lang, item.href)} className={item.href === path ? "on" : undefined} aria-current={item.href === path ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="top-right">
            <div className="langs">
              <Link className={lang === "pt" ? "on" : ""} href={href("pt", path)}>PT</Link>
              <Link className={lang === "en" ? "on" : ""} href={href("en", path)}>EN</Link>
            </div>
            <Link className="btn btn-green btn-sm" href={href(lang, "/marcar")}>{pt ? "Marcar consulta" : "Book a visit"}</Link>
            <button className="menu-btn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen((v) => !v)}>
              {open ? (pt ? "Fechar" : "Close") : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <div id="sheet" className={`sheet${open ? " open" : ""}`} aria-hidden={!open}>
        {t.nav.map((item) => (
          <Link key={item.href} href={href(lang, item.href)} className={item.href === path ? "on" : undefined} tabIndex={open ? 0 : -1}>
            {item.label}
          </Link>
        ))}
        <div className="langs">
          <Link className={lang === "pt" ? "on" : ""} href={href("pt", path)} tabIndex={open ? 0 : -1}>Português</Link>
          <Link className={lang === "en" ? "on" : ""} href={href("en", path)} tabIndex={open ? 0 : -1}>English</Link>
        </div>
      </div>
    </>
  );
}
