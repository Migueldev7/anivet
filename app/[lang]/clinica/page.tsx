import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shell";
import { copy, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "The clinic" : "A Clínica" };
}

const AVATAR = ["linear-gradient(135deg,#1f8f3a,#11b5a0)", "linear-gradient(135deg,#ff9f7a,#e8584a)", "linear-gradient(135deg,#7cc8ff,#3b8ff0)"];
const initials = (name: string) => name.replace(/^(Dra?\.)\s*/, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

export default function Clinic({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  return (
    <>
      <PageHero
        kicker={pt ? "Desde 2000" : "Since 2000"}
        title={pt ? "A *clínica*" : "The *clinic*"}
        lead={pt
          ? "Competência e experiência desde 2000, dedicada à profilaxia e aos cuidados de saúde de cães e gatos. A primeira consulta avalia o estado geral, o plano de vacinas e de desparasitação, e as dúvidas sobre alimentação, esterilização e microchip."
          : "Skill and experience since 2000, devoted to prevention and health care for dogs and cats. The first visit covers general health, the vaccine and deworming plan, and questions on food, neutering and microchipping."}
      />
      <section className="wrap split" style={{ marginTop: 36 }}>
        <div className="content glass" data-reveal style={{ marginTop: 0 }}>
          <h2>{pt ? "Serviços" : "Services"}</h2>
          <ul className="checks">{t.clinicServices.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="content glass" data-reveal style={{ marginTop: 0, ["--d" as string]: 1 }}>
          <h2>{t.teamTitle}</h2>
          <div className="people">
            {t.core.map((person, i) => (
              <div className="person glass" key={person.name}>
                <span className="avatar" style={{ ["--g" as string]: AVATAR[i % AVATAR.length] }}>{initials(person.name)}</span>
                <div><strong>{person.name}</strong><span>{person.role}</span></div>
              </div>
            ))}
          </div>
          <h3>{t.collabTitle}</h3>
          <div className="people" style={{ marginTop: 0 }}>
            {t.collabs.map((name) => (
              <div className="person glass" key={name}>
                <span className="avatar" style={{ ["--g" as string]: "linear-gradient(135deg,#b9e85c,#1f8f3a)" }}>{initials(name)}</span>
                <div><strong>{name}</strong></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
