"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { copy, href, type Lang } from "@/lib/site";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

function logicalPath(pathname: string) {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  if (pathname === "/pt") return "/";
  if (pathname.startsWith("/pt/")) return pathname.slice(3);
  return pathname || "/";
}

export function Nav({ lang }: { lang: Lang }) {
  const t = copy(lang);
  const pathname = usePathname();
  const path = logicalPath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);

  const moveTo = useCallback((el: HTMLElement | null | undefined) => {
    const blob = blobRef.current;
    if (!blob) return;
    if (!el) {
      blob.style.opacity = "0";
      return;
    }
    blob.style.opacity = "1";
    blob.style.width = `${el.offsetWidth}px`;
    blob.style.transform = `translateX(${el.offsetLeft}px)`;
  }, []);

  const active = useCallback(() => navRef.current?.querySelector<HTMLElement>("a.on"), []);

  useIso(() => {
    moveTo(active());
  }, [path, moveTo, active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onResize = () => moveTo(active());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [moveTo, active]);

  useEffect(() => setOpen(false), [pathname]);

  const links = t.nav.filter((n) => n.href !== "/marcar");

  return (
    <>
      <header className={`top${scrolled ? " scrolled" : ""}`}>
        <div className="top-inner glass">
          <Link className="brand" href={href(lang, "/")} aria-label="Anivet">
            <img src="/logo.png" alt="Anivet" />
          </Link>
          <nav ref={navRef} className="nav" aria-label={lang === "pt" ? "Secções" : "Sections"} onMouseLeave={() => moveTo(active())}>
            <span ref={blobRef} className="blobby" aria-hidden="true" />
            {links.map((item) => (
              <Link
                key={item.href}
                href={href(lang, item.href)}
                className={item.href === path ? "on" : undefined}
                aria-current={item.href === path ? "page" : undefined}
                onMouseEnter={(e) => moveTo(e.currentTarget)}
                onFocus={(e) => moveTo(e.currentTarget)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div className="langs">
              <Link className={lang === "pt" ? "on" : ""} href={href("pt", path)}>PT</Link>
              <Link className={lang === "en" ? "on" : ""} href={href("en", path)}>EN</Link>
            </div>
            <Link className="btn btn-primary" style={{ minHeight: 44, padding: "0 18px", fontSize: 14 }} href={href(lang, "/marcar")}>
              {lang === "pt" ? "Marcar" : "Book"}
            </Link>
            <button className="menu-btn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen((v) => !v)}>
              <span className="burger" aria-hidden="true" />
              Menu
            </button>
          </div>
        </div>
      </header>
      <div id="sheet" className={`sheet glass${open ? " open" : ""}`} aria-hidden={!open}>
        {t.nav.map((item) => (
          <Link key={item.href} href={href(lang, item.href)} className={item.href === path ? "on" : undefined} tabIndex={open ? 0 : -1}>
            {item.label}
          </Link>
        ))}
        <div className="langs">
          <Link className={lang === "pt" ? "on" : ""} href={href("pt", path)} tabIndex={open ? 0 : -1}>PT</Link>
          <Link className={lang === "en" ? "on" : ""} href={href("en", path)} tabIndex={open ? 0 : -1}>EN</Link>
        </div>
      </div>
    </>
  );
}
