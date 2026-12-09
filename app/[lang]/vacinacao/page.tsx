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
  return { title: params.lang === "en" ? "Vaccination and deworming" : "Vacinação e desparasitação" };
}

export default function Vaccines({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const pt = lang === "pt";
  const points = pt
    ? [
        "Na primeira consulta, definimos juntos o plano de vacinas e desparasitações do seu patudo.",
        "Para que as vacinas continuem a proteger, o reforço é feito todos os anos.",
        "A desparasitação interna faz-se de 4 em 4 meses — e protege também a família, porque vários parasitas passam para as pessoas.",
        "A desparasitação externa, contra pulgas, carraças, moscas e mosquitos, é mensal. Os mosquitos podem transmitir leishmaniose e dirofilariose.",
        "Existe vacina para a babesiose e para a doença de Lyme. Para os restantes agentes da febre da carraça, a melhor proteção é o produto mensal que escolhemos consigo na consulta.",
      ]
    : [
        "At the first visit, we set your pet's vaccine and deworming plan together.",
        "To keep vaccines working, boosters are given every year.",
        "Internal deworming is every 4 months — and it protects the family too, because several parasites can pass to people.",
        "External protection against fleas, ticks, flies and mosquitoes is monthly. Mosquitoes can transmit leishmaniosis and heartworm.",
        "There are vaccines for babesiosis and Lyme disease. For the other tick-fever agents, the best protection is the monthly product we choose with you at the visit.",
      ];
  return (
    <>
      <PageHero lang={lang} label={pt ? "Prevenção" : "Prevention"} title={pt ? "Vacinação e desparasitação" : "Vaccination and deworming"} lead={pt ? "Planos de proteção à medida de cada cão e gato, para prevenir doenças graves e manter toda a família protegida." : "Protection plans tailored to each dog and cat, to prevent serious disease and keep the whole family safe."} photo={photos.vaccine} />
      <section className="wrap page-body">
        <h2 className="split" data-reveal><Split text={pt ? "Como funciona" : "How it works"} /></h2>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ul className="rows single">{points.map((i) => <li key={i}>{i}</li>)}</ul>
          <BookActions lang={lang} />
        </div>
      </section>
    </>
  );
}
