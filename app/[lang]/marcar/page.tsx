import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { OpenStatus } from "@/components/motion";
import { Phone, WhatsApp } from "@/components/icons";
import { clinic, copy, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Book a visit" : "Marcar consulta" };
}

export default function Book({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  return (
    <>
      <PageHero kicker={pt ? "Só por marcação" : "By appointment only"} title={pt ? "Marcar *consulta*" : "Book a *visit*"} lead={t.bookLead} />
      <section className="wrap">
        <div className="content glass" data-reveal>
          <OpenStatus lang={lang} />
          <div className="contact-grid" style={{ marginTop: 6 }}>
            <a className="contact-line" href="tel:+351212215823">
              <span className="ico"><Phone /></span>
              <span><small>{pt ? "Rede fixa" : "Landline"}</small><strong>212 215 823</strong></span>
            </a>
            <a className="contact-line" href="tel:+351960401002">
              <span className="ico"><Phone /></span>
              <span><small>{pt ? "Telemóvel" : "Mobile"}</small><strong>960 401 002</strong></span>
            </a>
          </div>
          <div className="actions">
            <a className="btn btn-wa" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />{pt ? "Marcar por WhatsApp" : "Book on WhatsApp"}</a>
          </div>
          <p style={{ marginTop: 22, color: "var(--ink-soft)" }}>{t.only}</p>
        </div>
      </section>
    </>
  );
}
