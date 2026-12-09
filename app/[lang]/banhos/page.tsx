import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookActions, PageHero, Split } from "@/components/shell";
import { photos } from "@/lib/photos";
import { type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Baths and grooming" : "Banhos e tosquias" };
}

export default function Grooming({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const pt = lang === "pt";
  const items = pt
    ? ["Banhos e tosquias para cães e gatos, feitos por um profissional externo que colabora com a clínica.", "Sempre com marcação, para que o seu animal seja atendido com toda a calma.", "Na primavera e no outono é normal o pelo cair mais. Se cair só numa zona, ou não parar, traga-o a uma consulta."]
    : ["Baths and grooming for dogs and cats, done by an outside professional who works with the clinic.", "Always by appointment, so your pet can be seen calmly.", "In spring and autumn it's normal for more hair to fall out. If it's only in one patch, or won't stop, bring them in for a check."];
  return (
    <>
      <PageHero lang={lang} label={pt ? "Higiene" : "Coat care"} title={pt ? "Banhos e tosquias" : "Baths and grooming"} lead={pt ? "Momentos de cuidado e higiene num ambiente calmo e afetuoso, respeitando sempre o bem-estar e a sensibilidade do seu animal." : "Moments of care and hygiene in a calm, caring setting, always respecting your pet's wellbeing and sensitivity."} photo={photos.groom} />
      <section className="wrap page-body">
        <h2 className="split" data-reveal><Split text={pt ? "O que saber" : "Good to know"} /></h2>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ul className="rows single">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          <BookActions lang={lang} />
        </div>
      </section>
    </>
  );
}
