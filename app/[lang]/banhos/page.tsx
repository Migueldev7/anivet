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
    ? ["Banho e tosquia para cão e gato, sempre por marcação.", "A muda da primavera e do outono é normal e não é doença.", "A queda localizada, ou que não pára, deve ser vista em consulta."]
    : ["Baths and grooming for dogs and cats, always by appointment.", "The spring and autumn moult is normal and not a disease.", "Patchy or continuous hair loss should be seen at a visit."];
  return (
    <>
      <PageHero lang={lang} label={pt ? "Higiene" : "Coat care"} title={pt ? "Banhos e tosquias" : "Baths and grooming"} lead={pt ? "Higiene do pêlo para cães e gatos, por marcação." : "Coat care for dogs and cats, by appointment."} photo={photos.groom} />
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
