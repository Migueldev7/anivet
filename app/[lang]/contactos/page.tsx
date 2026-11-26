import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { OpenStatus } from "@/components/motion";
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
      <PageHero lang={lang} label="Aldeia de Paio Pires" title={pt ? "Contactos" : "Contact"} lead={clinic.landmark[lang]} />
      <section className="wrap page-body">
        <div data-reveal>
          <ul className="rows">
            <li><b>{pt ? "Morada" : "Address"}</b><span><a href={clinic.map} target="_blank" rel="noreferrer">{clinic.address[0]}<br />{clinic.address[1]}</a></span></li>
            {clinic.phones.map((p) => <li key={p.href}><b>{pt ? "Telefone" : "Phone"}</b><span><a href={p.href}>{p.label}</a></span></li>)}
            <li><b>WhatsApp</b><span><a href={clinic.whatsapp} target="_blank" rel="noreferrer">960 401 002</a></span></li>
            <li><b>Email</b><span><a href={`mailto:${clinic.email}`}>{clinic.email}</a></span></li>
          </ul>
        </div>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <div className="box">
            <OpenStatus lang={lang} />
            <h3 style={{ marginTop: 14 }}>{t.hoursTitle}</h3>
            <ul className="rows single">{t.hours.map((line) => <li key={line}>{line}</li>)}</ul>
            <p className="note">{t.hoursNote}</p>
          </div>
          <div className="box green">
            <h3>{t.urgentTitle}</h3>
            <p>{t.urgent}</p>
          </div>
        </div>
      </section>
    </>
  );
}
