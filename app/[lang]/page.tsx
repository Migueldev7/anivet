import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero, Marquee, Words } from "@/components/shell";
import { Arrow, Drop, Phone, Scissors, Stetho, Syringe, WhatsApp } from "@/components/icons";
import { clinic, copy, href, type Lang } from "@/lib/site";

const langs = ["pt", "en"] as const;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

function langOf(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = params.lang === "en" ? "en" : "pt";
  const t = copy(lang);
  return { title: { absolute: lang === "en" ? "Anivet — Veterinary services" : "Anivet — Serviços Veterinários" }, description: t.heroLead };
}

const ICONS: Record<string, { Icon: (p: { className?: string }) => JSX.Element; g: string; c: string }> = {
  "/vacinacao": { Icon: Syringe, g: "linear-gradient(135deg,#2bb04b,#11b5a0)", c: "rgba(17,181,160,.6)" },
  "/cirurgia": { Icon: Scissors, g: "linear-gradient(135deg,#ff9f7a,#e8584a)", c: "rgba(232,88,74,.55)" },
  "/banhos": { Icon: Drop, g: "linear-gradient(135deg,#7cc8ff,#3b8ff0)", c: "rgba(59,143,240,.55)" },
  "/clinica": { Icon: Stetho, g: "linear-gradient(135deg,#ffcf5c,#f39c2b)", c: "rgba(243,156,43,.55)" },
};

const AVATAR = [
  "linear-gradient(135deg,#1f8f3a,#11b5a0)",
  "linear-gradient(135deg,#ff9f7a,#e8584a)",
  "linear-gradient(135deg,#7cc8ff,#3b8ff0)",
];
const initials = (name: string) => name.replace(/^(Dra?\.)\s*/, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

export default function Home({ params }: { params: { lang: string } }) {
  const lang = langOf(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  const marquee = pt
    ? ["Consultas", "Vacinação", "Desparasitação", "Laboratório próprio", "Microchip", "Ecografia", "Castração", "Banhos e tosquias", "Oftalmologia"]
    : ["Consultations", "Vaccines", "Deworming", "In-house lab", "Microchip", "Ultrasound", "Neutering", "Grooming", "Ophthalmology"];
  const stats = pt
    ? [
        { big: "1×", small: "por ano", text: "Reforço das vacinas, para manterem o efeito." },
        { big: "4", small: "em 4 meses", text: "Desparasitação interna. Vários parasitas também afectam pessoas." },
        { big: "30", small: "dias", text: "Desparasitação externa contra pulgas, carraças e mosquitos." },
      ]
    : [
        { big: "1×", small: "a year", text: "Vaccine boosters, so they keep working." },
        { big: "4", small: "months apart", text: "Internal deworming. Several parasites also affect people." },
        { big: "30", small: "days", text: "External parasite control against fleas, ticks and mosquitoes." },
      ];

  return (
    <>
      <Hero lang={lang} />
      <Marquee items={marquee} />

      <section className="wrap section">
        <div className="section-head">
          <Words as="h2" text={pt ? "O que *tratamos*" : "What we *do*"} />
          <p data-reveal>{t.only}</p>
        </div>
        <div className="grid">
          {t.services.map((item, i) => {
            const { Icon, g, c } = ICONS[item.href];
            return (
              <Link className="card glass tilt" key={item.href} href={href(lang, item.href)} data-reveal style={{ ["--d" as string]: i, ["--g" as string]: g, ["--c" as string]: c }}>
                <span className="ico"><Icon /></span>
                <span className="go"><Arrow /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <Words as="h2" text={pt ? "Prevenir é o *melhor* tratamento" : "Prevention is the *best* treatment"} />
          <p data-reveal>{pt ? "O plano define-se na primeira consulta e é individual." : "The plan is set at the first visit and is individual."}</p>
        </div>
        <div className="stats">
          {stats.map((s, i) => (
            <div className="stat glass" key={s.small} data-reveal style={{ ["--d" as string]: i }}>
              <strong>{s.big}</strong>
              <small>{s.small}</small>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section split">
        <div className="glass panel" data-reveal>
          <Words as="h2" text={pt ? "Quem vos *recebe*" : "Who you will *meet*"} />
          <div className="people">
            {t.core.map((person, i) => (
              <div className="person glass" key={person.name} data-reveal style={{ ["--d" as string]: i + 1 }}>
                <span className="avatar" style={{ ["--g" as string]: AVATAR[i % AVATAR.length] }}>{initials(person.name)}</span>
                <div><strong>{person.name}</strong><span>{person.role}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass glass-dark panel" data-reveal style={{ ["--d" as string]: 1 }}>
          <span className="badge">{t.urgentTitle}</span>
          <h2>{pt ? "Não fazemos urgências." : "No emergency service."}</h2>
          <p>{t.urgent}</p>
          <p className="note">{t.accredited}</p>
          <p className="note">{clinic.legal} · {pt ? "aberta desde" : "open since"} {clinic.since}</p>
          <a className="btn btn-glass" href="tel:+351212215823"><Phone />212 215 823</a>
        </div>
      </section>

      <section className="wrap">
        <div className="cta glass glass-dark" data-reveal>
          <div>
            <h2>{pt ? "Marque a consulta do seu companheiro." : "Book a visit for your companion."}</h2>
            <p className="lead" style={{ color: "rgba(242,251,243,.8)" }}>{t.bookLead}</p>
          </div>
          <div className="actions">
            <a className="btn btn-glass" href="tel:+351960401002"><Phone />960 401 002</a>
            <a className="btn btn-wa" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
