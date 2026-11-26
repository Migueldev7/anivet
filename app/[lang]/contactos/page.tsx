import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { OpenStatus } from "@/components/motion";
import { Mail, Phone, Pin, WhatsApp } from "@/components/icons";
import { clinic, copy, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Contact and emergencies" : "Contactos e urgências" };
}

export default function Contact({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  return (
    <>
      <PageHero
        kicker={pt ? "Aldeia de Paio Pires" : "Aldeia de Paio Pires"}
        title={pt ? "Contactos e *urgências*" : "Contact and *emergencies*"}
        lead={clinic.landmark[lang]}
      />
      <section className="wrap contact-grid">
        <div className="content glass" data-reveal style={{ marginTop: 0 }}>
          <div className="stack">
            <a className="contact-line" href={clinic.map} target="_blank" rel="noreferrer">
              <span className="ico"><Pin /></span>
              <span><small>{pt ? "Morada" : "Address"}</small><strong>{clinic.address[0]}</strong><br />{clinic.address[1]}</span>
            </a>
            {clinic.phones.map((phone) => (
              <a className="contact-line" key={phone.href} href={phone.href}>
                <span className="ico"><Phone /></span>
                <span><small>{pt ? "Telefone" : "Phone"}</small><strong>{phone.label}</strong></span>
              </a>
            ))}
            <a className="contact-line" href={clinic.whatsapp} target="_blank" rel="noreferrer">
              <span className="ico" style={{ background: "linear-gradient(135deg,#3ee07a,#1fae5b)" }}><WhatsApp /></span>
              <span><small>WhatsApp</small><strong>960 401 002</strong></span>
            </a>
            <a className="contact-line" href={`mailto:${clinic.email}`}>
              <span className="ico"><Mail /></span>
              <span><small>Email</small><strong>{clinic.email}</strong></span>
            </a>
          </div>
        </div>
        <div className="stack" style={{ gap: 18 }}>
          <div className="content glass tilt" data-reveal style={{ marginTop: 0, ["--d" as string]: 1 }}>
            <OpenStatus lang={lang} />
            <h2>{t.hoursTitle}</h2>
            <ul className="checks">{t.hours.map((line) => <li key={line}>{line}</li>)}</ul>
            <p style={{ marginTop: 14, fontSize: 14, color: "var(--ink-soft)" }}>{t.hoursNote}</p>
          </div>
          <div className="content glass glass-dark panel" data-reveal style={{ marginTop: 0, ["--d" as string]: 2 }}>
            <span className="badge">{t.urgentTitle}</span>
            <p>{t.urgent}</p>
          </div>
        </div>
      </section>
    </>
  );
}
