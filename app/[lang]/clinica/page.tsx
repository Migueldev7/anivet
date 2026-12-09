import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, ServiceList, Split } from "@/components/shell";
import { photos } from "@/lib/photos";
import { copy, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "The clinic" : "A Clínica" };
}

export default function Clinic({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  return (
    <>
      <PageHero
        lang={lang}
        label={pt ? "Desde 2000" : "Since 2000"}
        title={pt ? "A clínica" : "The clinic"}
        lead={pt
          ? "Desde 2000 que cuidamos de cães e gatos em Aldeia de Paio Pires, num ambiente familiar e com um atendimento personalizado. Na primeira consulta avaliamos o estado geral do seu animal, definimos juntos o plano de vacinas e desparasitação e esclarecemos as suas dúvidas sobre alimentação, esterilização e microchip."
          : "Since 2000 we have cared for dogs and cats in Aldeia de Paio Pires, in a family atmosphere and with personal attention. At the first visit we check your pet's general health, set the vaccine and deworming plan together, and answer your questions about food, neutering and microchips."}
        photo={photos.cat}
      />
      <section className="wrap section">
        <div className="head">
          <div>
            <span className="label" data-reveal>{pt ? "Serviços" : "Services"}</span>
            <h2 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={t.allServicesTitle} /></h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 2 }}>{t.allServicesLead}</p>
        </div>
        <ServiceList lang={lang} groups={t.allServices} />
      </section>
      <section className="wrap page-body">
        <div>
          <h2 className="split" data-reveal><Split text={t.teamTitle} /></h2>
          <p className="note" data-reveal style={{ ["--d" as string]: 1 }}>{t.teamLead}</p>
        </div>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ul className="rows">{t.core.map((p) => <li key={p.name}><b>{p.name}</b><span>{p.role}</span></li>)}</ul>
          <p className="note">{t.collabTitle}</p>
          <ul className="rows" style={{ marginTop: 12 }}>{t.collabs.map((name) => <li key={name}><b>{name}</b><span>{pt ? "Por marcação" : "By appointment"}</span></li>)}</ul>
          <p className="note" style={{ marginTop: 28 }}>{t.areas}</p>
        </div>
      </section>
    </>
  );
}
