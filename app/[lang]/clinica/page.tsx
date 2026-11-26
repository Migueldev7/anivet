import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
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
  return (
    <Shell lang={lang} path="/clinica">
      <section className="wrap section">
        <p className="kicker">Anivet</p>
        <h1>{lang === "pt" ? "A clínica" : "The clinic"}</h1>
        <p className="lead">
          {lang === "pt"
            ? "Competência e experiência desde 2000, dedicada à profilaxia e aos cuidados de saúde de cães e gatos. A primeira consulta avalia o estado geral, o plano de vacinas e de desparasitação, e as dúvidas sobre alimentação, esterilização e microchip."
            : "Skill and experience since 2000, devoted to prevention and health care for dogs and cats. The first visit covers general health, the vaccine and deworming plan, and questions on food, neutering and microchipping."}
        </p>
        <div className="split">
          <div>
            <h2>{lang === "pt" ? "Serviços" : "Services"}</h2>
            <ul className="list">{t.clinicServices.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h2>{t.teamTitle}</h2>
            <div className="people">
              {t.core.map((person) => (
                <div className="person" key={person.name}><strong>{person.name}</strong><span>{person.role}</span></div>
              ))}
            </div>
            <h3>{t.collabTitle}</h3>
            <ul className="list">{t.collabs.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
        </div>
      </section>
    </Shell>
  );
}
