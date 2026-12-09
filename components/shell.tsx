import { Fragment } from "react";
import Link from "next/link";
import { clinic, copy, href, type Lang, type ServiceGroup } from "@/lib/site";
import { src, srcSet, type Photo as P } from "@/lib/photos";
import { Nav } from "@/components/nav";
import { Parallax, Reveal } from "@/components/motion";
import { Arrow, PawSolid, Phone, WhatsApp } from "@/components/icons";

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = copy(lang);
  const pt = lang === "pt";
  return (
    <>
      <Reveal />
      <Parallax />
      <Nav lang={lang} />
      <main>{children}</main>
      <footer className="foot-wrap">
      <div className="wrap foot">
        <div>
          <img src="/logo.png" alt="Anivet" className="foot-logo" />
          <p>{clinic.address[0]}<br />{clinic.address[1]}</p>
        </div>
        <div>
          <h4>{pt ? "Contactos" : "Contact"}</h4>
          {clinic.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
          <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
        </div>
        <div>
          <h4>Anivet</h4>
          <a href={clinic.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={clinic.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={clinic.complaints} target="_blank" rel="noreferrer">{pt ? "Livro de reclamações" : "Complaints book"}</a>
          <Link href={href(lang, "/termos")}>{pt ? "Termos" : "Terms"}</Link>
        </div>
        <p className="legal">{clinic.legal}. {t.accredited}</p>
      </div>
      <PawSolid className="foot-paw" />
      </footer>
      <nav className="bar" aria-label={pt ? "Contacto rápido" : "Quick contact"}>
        <a href="tel:+351212215823">{t.call}</a>
        <a href={clinic.whatsapp}>{t.whatsapp}</a>
      </nav>
    </>
  );
}

export function Photo({ photo, lang, className = "", sizes = "100vw", eager = false, children }: { photo: P; lang: Lang; className?: string; sizes?: string; eager?: boolean; children?: React.ReactNode }) {
  return (
    <figure className={`photo ${className}`} data-reveal>
      <img src={src(photo, 1200)} srcSet={srcSet(photo)} sizes={sizes} alt={photo.alt[lang]} loading={eager ? "eager" : "lazy"} decoding="async" />
      {children}
    </figure>
  );
}

/** Splits a heading into words that rise one by one when the heading scrolls into view. */
export function Split({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="w"><span style={{ ["--i" as string]: i }}>{w}</span></span>{i < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </>
  );
}

export function PageHero({ lang, label = "Anivet", title, lead, photo }: { lang: Lang; label?: string; title: string; lead?: string; photo?: P }) {
  return (
    <>
      <section className="wrap page-hero">
        <span className="label" data-reveal>{label}</span>
        <h1 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={title} /></h1>
        {lead ? <p className="lead" data-reveal style={{ ["--d" as string]: 2 }}>{lead}</p> : null}
      </section>
      {photo ? <div className="wrap"><Photo photo={photo} lang={lang} className="page-photo" eager /></div> : null}
    </>
  );
}

export function BookActions({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  return (
    <div className="actions">
      <a className="btn btn-dark" href="tel:+351212215823"><Phone />{pt ? "Marcar por telefone" : "Book by phone"}</a>
      <a className="btn btn-line" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />WhatsApp</a>
    </div>
  );
}

export const lang2 = (v: string): Lang => (v === "en" ? "en" : "pt");

/** Every service the clinic offers, in its two groups, with the clinic's own descriptions. */
export function ServiceList({ lang, groups }: { lang: Lang; groups: ServiceGroup[] }) {
  const pt = lang === "pt";
  let n = 0;
  return (
    <div className="svc">
      {groups.map((g) => (
        <div className="svc-group" key={g.title}>
          <h3 className="svc-group-title" data-reveal><PawSolid />{g.title}</h3>
          <div className="svc-grid">
            {g.items.map((item, i) => {
              n += 1;
              const body = (
                <>
                  <span className="svc-num">{String(n).padStart(2, "0")}</span>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                  {item.href ? <span className="svc-more">{pt ? "Saber mais" : "Learn more"}<Arrow /></span> : null}
                </>
              );
              return item.href ? (
                <Link className="svc-card" key={item.title} href={href(lang, item.href)} data-reveal style={{ ["--d" as string]: i % 3 }}>{body}</Link>
              ) : (
                <article className="svc-card" key={item.title} data-reveal style={{ ["--d" as string]: i % 3 }}>{body}</article>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
