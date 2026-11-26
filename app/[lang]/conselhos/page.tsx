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
      <PageHero
        kicker={pt ? "Para tutores" : "For owners"}
        title={pt ? "*Conselhos* da clínica" : "*Advice* from the clinic"}
        lead={pt ? "Textos curtos a partir dos conselhos já publicados pela clínica. Não substituem a consulta." : "Short notes from advice the clinic already publishes. They do not replace a visit."}
      />
      <section className="wrap">
        <div className="articles">
          {t.articles.map((article, i) => (
            <article className="article glass tilt" key={article.title} data-reveal style={{ ["--d" as string]: i % 2 }}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{article.title}</h3>
              <p>{article.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
