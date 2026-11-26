import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { clinic, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Terms" : "Termos" };
}

export default function Terms({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const pt = lang === "pt";
  return (
    <>
      <PageHero lang={lang} title={pt ? "Termos" : "Terms"} />
      <section className="wrap page-body">
        <span />
        <div data-reveal className="muted">
          <p>
            {pt
              ? "O conteúdo clínico é da Anivet — Consultório Veterinário (Beatriz Aniceto Pereira, Lda). O site é alojado pela Fantastic. Para aceder, rectificar ou apagar dados, escreva para geral@anivet.com.pt."
              : "Clinical content belongs to Anivet veterinary practice (Beatriz Aniceto Pereira, Lda). The site is hosted by Fantastic. To access, correct or delete data, write to geral@anivet.com.pt."}
          </p>
          <p>
            {pt ? "Resolução alternativa de litígios de consumo: Centro de Arbitragem de Conflitos de Consumo de Lisboa, Rua dos Douradores, 116, 2.º e 3.º, 1100-207 Lisboa." : "Consumer arbitration: Centro de Arbitragem de Conflitos de Consumo de Lisboa, Rua dos Douradores 116, 1100-207 Lisbon."}
          </p>
          <p><a href={clinic.complaints} target="_blank" rel="noreferrer" style={{ color: "var(--ink)", textDecoration: "underline" }}>{pt ? "Livro de reclamações" : "Complaints book"}</a></p>
        </div>
      </section>
    </>
  );
}
