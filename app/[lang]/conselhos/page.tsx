import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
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
  return (
    <Shell lang={lang} path="/conselhos">
      <section className="wrap section">
        <p className="kicker">Anivet</p>
        <h1>{t.adviceTitle}</h1>
        <p>{lang === "pt" ? "Textos curtos a partir dos conselhos já publicados pela clínica. Não substituem a consulta." : "Short notes from advice the clinic already publishes. They do not replace a visit."}</p>
        <div className="articles">
          {t.articles.map((article) => (
            <article className="article" key={article.title}>
              <h3>{article.title}</h3>
              <p>{article.text}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
