import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell, Hero } from "@/components/shell";
import { clinic, copy, href, type Lang } from "@/lib/site";

const langs = ["pt", "en"] as const;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

function langOf(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = params.lang === "en" ? "en" : "pt";
  const t = copy(lang);
  return { title: { absolute: lang === "en" ? "Anivet — Veterinary services" : "Anivet — Serviços Veterinários" }, description: t.heroLead };
}

export default function Home({ params }: { params: { lang: string } }) {
  const lang = langOf(params.lang);
  const t = copy(lang);
  return (
    <Shell lang={lang} path="/">
      <Hero lang={lang} />
      <section className="wrap">
        <p>{t.only}</p>
        <h2>{t.servicesTitle}</h2>
        <div className="grid">
          {t.services.map((item) => (
            <a className="card" key={item.href} href={href(lang, item.href)}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap section split">
        <div>
          <h2>{t.teamTitle}</h2>
          <p>{t.teamLead}</p>
          <div className="people">
            {t.core.map((person) => (
              <div className="person" key={person.name}><strong>{person.name}</strong><span>{person.role}</span></div>
            ))}
          </div>
        </div>
        <div className="panel">
          <h2>{t.urgentTitle}</h2>
          <p>{t.urgent}</p>
          <p className="note">{t.accredited}</p>
          <p className="note">{clinic.legal} · {lang === "pt" ? "aberta desde" : "open since"} {clinic.since}</p>
        </div>
      </section>
    </Shell>
  );
}
