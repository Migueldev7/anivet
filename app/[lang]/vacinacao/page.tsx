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
        "Na primeira consulta define-se o programa de vacinas e de desparasitações.",
        "Para as vacinas manterem efeito, o reforço é anual.",
        "A desparasitação interna, de prevenção, faz-se de 4 em 4 meses. Vários parasitas também afectam pessoas.",
        "A desparasitação externa, contra pulgas, carraças, moscas e mosquitos, é mensal. Mosquitos podem transmitir leishmaniose e dirofilariose.",
        "Há vacina para a babesiose e para a doença de Lyme. Para os outros agentes da febre da carraça, a prevenção é o produto mensal escolhido na consulta.",
      ]
    : [
        "The first visit sets the vaccine and deworming plan.",
        "Boosters are yearly, so the vaccines keep working.",
        "Internal parasite prevention is every 4 months. Several parasites also affect people.",
        "External parasite prevention, against fleas, ticks, flies and mosquitoes, is monthly. Mosquitoes can transmit leishmaniosis and heartworm.",
        "There is a vaccine for babesiosis and for Lyme disease. For the other tick-fever agents, prevention is the monthly product chosen at the visit.",
      ];
  return (
    <>
      <PageHero lang={lang} label={pt ? "Prevenção" : "Prevention"} title={pt ? "Vacinação e desparasitação" : "Vaccination and deworming"} lead={pt ? "Cães e gatos. O plano é individual e marca-se na consulta." : "Dogs and cats. The plan is individual and set at the visit."} photo={photos.vaccine} />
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
