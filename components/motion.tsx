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

/** Counts a number up when it scrolls into view. */
export function CountUp({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const [value, setValue] = useState(0);
  const [el, setEl] = useState<HTMLSpanElement | null>(null);
  useEffect(() => {
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [el, to, duration]);
  return <span ref={setEl}>{value}{suffix}</span>;
}

/** Moves [data-parallax] elements with the scroll. data-parallax="0.15" = speed. */
export function Parallax() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const speed = Number(el.dataset.parallax) || 0.1;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);
  return null;
}

/** Weekly hours with today's row highlighted (Europe/Lisbon). */
export function WeekHours({ lang }: { lang: "pt" | "en" }) {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    setToday(nowInLisbon().day);
    const id = setInterval(() => setToday(nowInLisbon().day), 60_000);
    return () => clearInterval(id);
  }, []);
  const names = lang === "pt" ? ["", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"] : ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return (
    <ul className="hc-list">
      {[1, 2, 3, 4, 5, 6].map((d) => (
        <li key={d} className={d === today ? "today" : undefined}>
          <span>{names[d]}{d === today ? <em className="tag">{lang === "pt" ? "Hoje" : "Today"}</em> : null}</span>
          <span>{WEEK[d].map(([a, b]) => `${hh(a)}–${hh(b)}`).join(" · ")}</span>
        </li>
      ))}
    </ul>
  );
}

/** Background video that only loads/plays while on screen. */
export function LazyVideo({ src, srcSmall, poster, label }: { src: string; srcSmall?: string; poster?: string; label?: string }) {
  const [el, setEl] = useState<HTMLVideoElement | null>(null);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!el.src) el.src = srcSmall && window.innerWidth * (window.devicePixelRatio || 1) < 1600 ? srcSmall : src;
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [el, src, srcSmall]);
  return <video ref={setEl} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}
