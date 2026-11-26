import Link from "next/link";
import { clinic, copy, href, type Lang } from "@/lib/site";

export function Shell({ lang, path, children }: { lang: Lang; path: string; children: React.ReactNode }) {
  const t = copy(lang);
  return (
    <>
      <header className="top">
        <div className="wrap top-row">
          <Link className="brand" href={href(lang, "/")}>
            <img src="/logo.png" alt="Anivet" />
          </Link>
          <nav className="nav" aria-label={lang === "pt" ? "Secções" : "Sections"}>
            {t.nav.map((item) => (
              <Link key={item.href} href={href(lang, item.href)} aria-current={item.href === path ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="langs">
            <Link className={lang === "pt" ? "on" : ""} href={href("pt", path)}>PT</Link>
            <Link className={lang === "en" ? "on" : ""} href={href("en", path)}>EN</Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="wrap foot">
        <div>
          <strong>Anivet</strong>
          <p>{clinic.address[0]}<br />{clinic.address[1]}</p>
          <p>{clinic.landmark[lang]}</p>
        </div>
        <div>
          {clinic.phones.map((phone) => (
            <div key={phone.href}><a href={phone.href}>{phone.label}</a></div>
          ))}
          <div><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div>
        </div>
        <div>
          <div><a href={clinic.facebook}>Facebook</a></div>
          <div><a href={clinic.complaints}>{lang === "pt" ? "Livro de reclamações" : "Complaints book"}</a></div>
          <div><Link href={href(lang, "/termos")}>{lang === "pt" ? "Termos" : "Terms"}</Link></div>
        </div>
        <p className="legal">{t.footerNote} {clinic.legal}. {t.accredited}</p>
      </footer>
      <a className="wa" href={clinic.whatsapp} target="_blank" rel="noreferrer">WhatsApp · 960 401 002</a>
      <nav className="bar" aria-label={lang === "pt" ? "Contacto rápido" : "Quick contact"}>
        <a href="tel:+351212215823">{t.call}</a>
        <a href={clinic.whatsapp}>{t.whatsapp}</a>
      </nav>
    </>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = copy(lang);
  return (
    <section className="wrap hero">
      <div>
        <p className="kicker">{t.heroKicker}</p>
        <h1>{t.heroTitle}</h1>
        <p className="lead">{t.heroLead}</p>
        <div className="actions">
          <a className="btn btn-green" href="tel:+351960401002">{t.call} 960 401 002</a>
          <a className="btn btn-line" href={clinic.whatsapp}>{t.whatsapp}</a>
        </div>
      </div>
      <aside className="panel">
        <h2>{t.hoursTitle}</h2>
        <ul>
          {t.hours.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="note">{t.hoursNote}</p>
      </aside>
    </section>
  );
}
