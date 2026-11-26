import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, Split } from "@/components/shell";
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
          ? "Competência e experiência desde 2000, dedicada à profilaxia e aos cuidados de saúde de cães e gatos. A primeira consulta avalia o estado geral, o plano de vacinas e de desparasitação, e as dúvidas sobre alimentação, esterilização e microchip."
          : "Skill and experience since 2000, devoted to prevention and health care for dogs and cats. The first visit covers general health, the vaccine and deworming plan, and questions on food, neutering and microchipping."}
        photo={photos.cat}
      />
      <section className="wrap page-body">
        <h2 className="split" data-reveal><Split text={pt ? "Serviços" : "Services"} /></h2>
        <ul className="rows single" data-reveal style={{ ["--d" as string]: 1 }}>{t.clinicServices.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className="wrap page-body">
        <h2 className="split" data-reveal><Split text={t.teamTitle} /></h2>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ul className="rows">{t.core.map((p) => <li key={p.name}><b>{p.name}</b><span>{p.role}</span></li>)}</ul>
          <p className="note">{t.collabTitle}</p>
          <ul className="rows" style={{ marginTop: 12 }}>{t.collabs.map((name) => <li key={name}><b>{name}</b><span>{pt ? "Por marcação" : "By appointment"}</span></li>)}</ul>
        </div>
      </section>
    </>
  );
}
