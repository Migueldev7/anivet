import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookActions, PageHero } from "@/components/shell";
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
  return (
    <>
      <PageHero
        kicker={pt ? "Higiene" : "Coat care"}
        title={pt ? "Banhos e *tosquias*" : "Baths and *grooming*"}
        lead={pt ? "Higiene do pêlo para cães e gatos, por marcação." : "Coat care for dogs and cats, by appointment."}
      />
      <section className="wrap">
        <div className="content glass" data-reveal>
          <ul className="checks">
            <li>{pt ? "Banho e tosquia para cão e gato, sempre por marcação." : "Baths and grooming for dogs and cats, always by appointment."}</li>
            <li>{pt ? "A muda da primavera e do outono é normal e não é doença." : "The spring and autumn moult is normal and not a disease."}</li>
            <li>{pt ? "A queda localizada, ou que não pára, deve ser vista em consulta." : "Patchy or continuous hair loss should be seen at a visit."}</li>
          </ul>
          <BookActions lang={lang} />
        </div>
      </section>
    </>
  );
}
