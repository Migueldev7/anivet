import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { copy, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Advice" : "Conselhos" };
}

export default function Advice({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  return (
    <>
      <PageHero lang={lang} label={pt ? "Para tutores" : "For owners"} title={t.adviceTitle} lead={pt ? "Textos curtos a partir dos conselhos já publicados pela clínica. Não substituem a consulta." : "Short notes from advice the clinic already publishes. They do not replace a visit."} />
      <section className="wrap">
        <div className="articles">
          {t.articles.map((a, i) => (
            <article className="article" key={a.title} data-reveal style={{ ["--d" as string]: i % 2 }}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
