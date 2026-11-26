"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Reveals [data-reveal] elements as they scroll into view. Re-runs on every route change. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/** Moves the specular highlight of the glass under the pointer, and tilts .tilt cards. */
export function Pointer() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last: HTMLElement | null = null;
    let frame = 0;
    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = (e.target as HTMLElement | null)?.closest?.(".glass") as HTMLElement | null;
        if (el !== last) reset(last);
        last = el;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
        if (el.classList.contains("tilt")) {
          el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
          el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
        }
      });
    };
    const onLeave = () => reset(last);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

/* ───────── Live "open now" status from the published hours (Europe/Lisbon) ───────── */
type Slot = [number, number];
const MORNING: Slot = [600, 780];
const AFTERNOON: Slot = [900, 1200];
// 0 = Sunday … 6 = Saturday
const WEEK: Slot[][] = [[], [MORNING, AFTERNOON], [MORNING, AFTERNOON], [MORNING, AFTERNOON], [AFTERNOON], [MORNING, AFTERNOON], [MORNING]];
const DAYS = {
  pt: ["domingo", "2.ª feira", "3.ª feira", "4.ª feira", "5.ª feira", "6.ª feira", "sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
const WD: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function nowInLisbon() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return { day: WD[get("weekday")] ?? 0, min: Number(get("hour")) * 60 + Number(get("minute")) };
}
const hh = (m: number) => (m % 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}` : `${m / 60}h`);

function status(lang: "pt" | "en") {
  const { day, min } = nowInLisbon();
  const open = WEEK[day].find(([a, b]) => min >= a && min < b);
  if (open) return { open: true, text: lang === "pt" ? `Aberto agora · fecha às ${hh(open[1])}` : `Open now · closes at ${hh(open[1])}` };
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const next = WEEK[d].find(([a]) => i > 0 || a > min);
    if (next) {
      const when = i === 0 ? (lang === "pt" ? "hoje" : "today") : i === 1 ? (lang === "pt" ? "amanhã" : "tomorrow") : DAYS[lang][d];
      return { open: false, text: lang === "pt" ? `Fechado · abre ${when} às ${hh(next[0])}` : `Closed · opens ${when} at ${hh(next[0])}` };
    }
  }
  return { open: false, text: "" };
}

export function OpenStatus({ lang }: { lang: "pt" | "en" }) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    setS(status(lang));
    const id = setInterval(() => setS(status(lang)), 30_000);
    return () => clearInterval(id);
  }, [lang]);
  return (
    <div className={`status ${s ? (s.open ? "open" : "closed") : ""}`} aria-live="polite">
      <i />
      {s ? s.text : lang === "pt" ? "Horário publicado" : "Published hours"}
    </div>
  );
}
