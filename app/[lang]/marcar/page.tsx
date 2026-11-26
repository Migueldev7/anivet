import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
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
  return (
    <Shell lang={lang} path="/marcar">
      <section className="wrap section">
        <p className="kicker">Anivet</p>
        <h1>{t.bookTitle}</h1>
        <p className="lead">{t.bookLead}</p>
        <div className="actions">
          <a className="btn btn-green" href="tel:+351212215823">212 215 823</a>
          <a className="btn btn-green" href="tel:+351960401002">960 401 002</a>
          <a className="btn btn-line" href={clinic.whatsapp}>WhatsApp</a>
        </div>
        <p>{t.only}</p>
      </section>
    </Shell>
  );
}
