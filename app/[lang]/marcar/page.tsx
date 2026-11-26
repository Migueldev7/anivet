import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { OpenStatus } from "@/components/motion";
import { Phone, WhatsApp } from "@/components/icons";
import { photos } from "@/lib/photos";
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
      <PageHero lang={lang} label={pt ? "Só por marcação" : "By appointment only"} title={t.bookTitle} lead={t.bookLead} photo={photos.golden} />
      <section className="wrap page-body">
        <div data-reveal>
          <OpenStatus lang={lang} />
          <div className="actions" style={{ marginTop: 20 }}>
            <a className="btn btn-dark" href="tel:+351212215823"><Phone />212 215 823</a>
            <a className="btn btn-dark" href="tel:+351960401002"><Phone />960 401 002</a>
            <a className="btn btn-line" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />WhatsApp</a>
          </div>
        </div>
        <div className="box green" data-reveal style={{ ["--d" as string]: 1 }}>
          <h3>{t.urgentTitle}</h3>
          <p>{t.only}</p>
        </div>
      </section>
    </>
  );
}
