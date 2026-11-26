import Link from "next/link";
import { clinic, copy, href, type Lang } from "@/lib/site";
import { Nav } from "@/components/nav";
import { Pointer, Reveal, OpenStatus } from "@/components/motion";
import { Paw, Phone, WhatsApp, Calendar, Heart, Arrow } from "@/components/icons";

const PAWS = [
  { left: "6%", top: "18%", r: -20, d: 0 },
  { left: "88%", top: "30%", r: 24, d: -2 },
  { left: "14%", top: "72%", r: 10, d: -4 },
  { left: "72%", top: "82%", r: -30, d: -6 },
  { left: "46%", top: "8%", r: 14, d: -3 },
];

function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="blob b4" />
      <div className="paws">
        {PAWS.map((p, i) => (
          <Paw key={i} style={{ left: p.left, top: p.top, ["--r" as string]: `${p.r}deg`, animationDelay: `${p.d}s` }} />
        ))}
      </div>
      <div className="grain" />
    </div>
  );
}

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = copy(lang);
  return (
    <>
      <Background />
      <Pointer />
      <Reveal />
      <Nav lang={lang} />
      <main>{children}</main>
      <footer className="wrap foot glass" data-reveal>
        <div>
          <img src="/logo.png" alt="Anivet" />
          <p>{clinic.address[0]}<br />{clinic.address[1]}</p>
          <p style={{ marginTop: 8 }}>{clinic.landmark[lang]}</p>
        </div>
        <div>
          <h4>{lang === "pt" ? "Contactos" : "Contact"}</h4>
          {clinic.phones.map((phone) => (
            <div key={phone.href}><a href={phone.href}>{phone.label}</a></div>
          ))}
          <div><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div>
        </div>
        <div>
          <h4>Anivet</h4>
          <div><a href={clinic.facebook} target="_blank" rel="noreferrer">Facebook</a></div>
          <div><a href={clinic.complaints} target="_blank" rel="noreferrer">{lang === "pt" ? "Livro de reclamações" : "Complaints book"}</a></div>
          <div><Link href={href(lang, "/termos")}>{lang === "pt" ? "Termos" : "Terms"}</Link></div>
        </div>
        <p className="legal">{t.footerNote} {clinic.legal}. {t.accredited}</p>
      </footer>
      <a className="wa glass" href={clinic.whatsapp} target="_blank" rel="noreferrer">
        <span className="dot"><WhatsApp /></span>960 401 002
      </a>
      <nav className="bar glass" aria-label={lang === "pt" ? "Contacto rápido" : "Quick contact"}>
        <a href="tel:+351212215823">{t.call}</a>
        <a href={clinic.whatsapp}>{t.whatsapp}</a>
      </nav>
    </>
  );
}

/** Headline that rises word by word. Words wrapped in *asterisks* get the liquid gradient. */
export function Words({ text, as: Tag = "h1", className }: { text: string; as?: "h1" | "h2"; className?: string }) {
  const parts = text.split(" ");
  return (
    <Tag className={`words ${className ?? ""}`} aria-label={text.replace(/\*/g, "")} data-reveal={Tag === "h2" ? "" : undefined}>
      {parts.map((word, i) => {
        const shine = word.startsWith("*");
        const clean = word.replace(/\*/g, "");
        return (
          <span className="w" key={i} aria-hidden="true">
            <span className={shine ? "shine" : undefined} style={{ ["--i" as string]: i }}>{clean}</span>
            {i < parts.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}

export function PageHero({ kicker = "Anivet", title, lead }: { kicker?: string; title: string; lead?: string }) {
  return (
    <section className="wrap page-hero">
      <span className="kicker"><i />{kicker}</span>
      <Words text={title} />
      {lead ? <p className="lead" data-reveal style={{ ["--d" as string]: 3 }}>{lead}</p> : null}
    </section>
  );
}

export function BookActions({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  return (
    <div className="actions">
      <a className="btn btn-primary" href="tel:+351212215823"><Phone />{pt ? "Marcar por telefone" : "Book by phone"}</a>
      <a className="btn btn-wa" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />WhatsApp</a>
    </div>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = copy(lang);
  const pt = lang === "pt";
  const title = pt ? "O veterinário de família do *Seixal,* desde 2000." : "The family vet of *Seixal,* since 2000.";
  const hours = pt
    ? [["2.ª, 3.ª, 4.ª, 6.ª", "10h–13h · 15h–20h"], ["5.ª feira", "15h–20h"], ["Sábado", "10h–13h"]]
    : [["Mon, Tue, Wed, Fri", "10–13 · 15–20"], ["Thursday", "15–20"], ["Saturday", "10–13"]];
  return (
    <section className="wrap hero">
      <div>
        <span className="kicker"><i />{t.heroKicker}</span>
        <Words text={title} />
        <p className="lead" data-reveal style={{ ["--d" as string]: 4 }}>{t.heroLead}</p>
        <div className="actions" data-reveal style={{ ["--d" as string]: 6 }}>
          <a className="btn btn-primary" href="tel:+351960401002"><Phone />{t.call} 960 401 002</a>
          <a className="btn btn-glass" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />{t.whatsapp}</a>
        </div>
      </div>
      <div className="hero-stage" data-reveal style={{ ["--d" as string]: 3 }}>
        <div className="orb o1" />
        <div className="orb o2" />
        <span className="chip c1 glass"><span className="dot">★</span>{pt ? "Desde 2000" : "Since 2000"}</span>
        <aside className="hours-card glass tilt">
          <OpenStatus lang={lang} />
          <h2>{t.hoursTitle}</h2>
          <ul className="hours-list">
            {hours.map(([d, h]) => <li key={d}><b>{d}</b><span>{h}</span></li>)}
          </ul>
          <p className="note">{t.hoursNote}</p>
        </aside>
        <span className="chip c2 glass"><span className="dot"><Heart /></span>{pt ? "Cães & gatos" : "Dogs & cats"}</span>
        <span className="chip c3 glass"><span className="dot"><Calendar /></span>{pt ? "Só por marcação" : "By appointment"}</span>
      </div>
    </section>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee glass" aria-hidden="true">
      <div className="track">
        {row.map((s, i) => <span key={i}>{s}</span>)}
      </div>
    </div>
  );
}

export { Arrow };
