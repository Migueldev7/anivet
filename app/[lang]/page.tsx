import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo, ServiceList, Split } from "@/components/shell";
import { CountUp, LazyVideo, OpenStatus, WeekHours } from "@/components/motion";
import { Arrow, Bone, Heart, PawSolid, Phone, WhatsApp } from "@/components/icons";
import { photos } from "@/lib/photos";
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

// Cão a dar a pata — vídeo gratuito do Pexels (KoolShooters, id 7682708). Para produção, descarregar para /public/video.
const PAW_VIDEO = "https://videos.pexels.com/video-files/7682708/7682708-hd_1280_720_25fps.mp4";

// Faixa de cinema — vídeo gratuito do Pexels (id 7515876). Para produção, descarregar para /public/video.
const CINE_VIDEO = "https://videos.pexels.com/video-files/7515876/7515876-hd_1920_1080_30fps.mp4";
const CINE_VIDEO_SMALL = "https://videos.pexels.com/video-files/7515876/7515876-hd_1280_720_30fps.mp4";
const CINE_POSTER = "https://images.pexels.com/videos/7515876/pexels-photo-7515876.jpeg?auto=compress&w=1600";
const OPENED = new Date("2000-02-07T00:00:00Z");

const SERVICE_PHOTO = {
  "/vacinacao": photos.vaccine,
  "/cirurgia": photos.exam,
  "/banhos": photos.groom,
  "/clinica": photos.cat,
} as const;

const initials = (name: string) => name.replace(/^(Dra?\.)\s*/, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

/** Headline that rises word by word; words between [brackets] are highlighted. */
function Rise({ text }: { text: string }) {
  let hl = false;
  return (
    <>
      {text.split(" ").map((raw, i) => {
        if (raw.startsWith("[")) hl = true;
        const word = raw.replace(/[\[\]]/g, "");
        const cls = hl ? "hl" : undefined;
        if (raw.endsWith("]")) hl = false;
        return (
          <Fragment key={i}>
            <span className="w"><span className={cls} style={{ ["--i" as string]: i }}>{word}</span></span>{" "}
          </Fragment>
        );
      })}
    </>
  );
}

function PawTrail({ count = 8 }: { count?: number }) {
  return (
    <div className="trail" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <PawSolid key={i} style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}

export default function Home({ params }: { params: { lang: string } }) {
  const lang = langOf(params.lang);
  const t = copy(lang);
  const pt = lang === "pt";
  const years = Math.floor((Date.now() - OPENED.getTime()) / (365.25 * 24 * 3600 * 1000));
  const numbers = pt
    ? [
        { to: 1, suffix: "×", title: "Vacinas, por ano", text: "O reforço anual mantém as vacinas a funcionar." },
        { to: 4, suffix: "", title: "Meses entre desparasitações", text: "Desparasitação interna, que protege também a família: vários parasitas passam para as pessoas." },
        { to: 30, suffix: "", title: "Dias, proteção externa", text: "Contra pulgas, carraças e mosquitos." },
      ]
    : [
        { to: 1, suffix: "×", title: "Vaccines, per year", text: "A yearly booster keeps vaccines working." },
        { to: 4, suffix: "", title: "Months between dewormings", text: "Internal prevention. Several parasites also affect people." },
        { to: 30, suffix: "", title: "Days, external protection", text: "Against fleas, ticks and mosquitoes." },
      ];
  const marquee = pt
    ? ["Consultas", "Vacinação", "Desparasitação", "Microchip", "Análises clínicas", "Consultas de especialidade", "Ecografia e radiografia", "Castração", "Banhos e tosquias", "Profilaxia dentária", "Aconselhamento nutricional", "Petshop", "Pediatria e geriatria", "Serviços fúnebres"]
    : ["Consultations", "Vaccines", "Deworming", "Microchip", "Lab tests", "Specialist consultations", "Ultrasound and X-ray", "Neutering", "Grooming", "Dental care", "Nutrition advice", "Pet shop", "Puppy, kitten and senior care", "Aftercare and farewell"];
  const badge = pt ? "ANIVET · DESDE 2000 · CÃES E GATOS · " : "ANIVET · SINCE 2000 · DOGS AND CATS · ";

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="mega">
          <PawTrail />
          <Bone className="sticker s-bone" data-parallax="-0.12" />
          <Heart className="sticker s-heart" />
          <div className="wrap mega-inner">
          <div className="mega-copy">
            <span className="label label-light">{t.heroKicker}</span>
            <h1 className="rise">
              <Rise text={pt ? "Cuidamos de quem [te dá a pata.]" : "We care for the ones [who give you their paw.]"} />
            </h1>
            <p className="lead lead-light">{t.heroLead}</p>
            <div className="actions">
              <a className="btn btn-lime" href="tel:+351960401002"><Phone />{t.call} 960 401 002</a>
              <a className="btn btn-ghost" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />WhatsApp</a>
            </div>
            <div className="mega-status"><OpenStatus lang={lang} /></div>
          </div>
          <div className="mega-media">
            <div className="paw-video">
              <video src={PAW_VIDEO} autoPlay muted loop playsInline preload="auto" aria-label={pt ? "Cão a dar a pata" : "Dog giving its paw"} />
            </div>
            <div className="badge-spin" aria-hidden="true">
              <svg className="badge-text" viewBox="0 0 200 200">
                <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                <text><textPath href="#circ">{badge.repeat(2)}</textPath></text>
              </svg>
              <PawSolid className="badge-paw" />
            </div>
          </div>
          </div>
      </section>

      {/* ───────── Marquee ───────── */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...marquee, ...marquee].map((s, i) => (
            <span key={i}>{s}<PawSolid /></span>
          ))}
        </div>
      </div>

      {/* ───────── Services ───────── */}
      <section className="wrap section">
        <div className="head">
          <div>
            <span className="label" data-reveal>{pt ? "Serviços" : "Services"}</span>
            <h2 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={t.servicesTitle} /></h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 2 }}>{pt ? "Cuidamos de cães e gatos, sempre por marcação." : "We care for dogs and cats, always by appointment."} {t.only}</p>
        </div>
        <div className="accordion" data-reveal style={{ ["--d" as string]: 1 }}>
          {t.services.map((item, i) => (
            <Link className="acc-card" key={item.href} href={href(lang, item.href)}>
              <Photo photo={SERVICE_PHOTO[item.href as keyof typeof SERVICE_PHOTO]} lang={lang} sizes="(max-width: 1000px) 100vw, 50vw" />
              <span className="service-paw"><PawSolid /></span>
              <div className="acc-body">
                <span className="acc-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <div className="acc-more">
                  <div>
                    <p>{item.text}</p>
                    <span className="acc-go">{pt ? "Saber mais" : "Learn more"}<Arrow /></span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── All services ───────── */}
      <section className="wrap section">
        <div className="head">
          <div>
            <span className="label" data-reveal>{pt ? "Todos os serviços" : "All services"}</span>
            <h2 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={t.allServicesTitle} /></h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 2 }}>{t.allServicesLead}</p>
        </div>
        <ServiceList lang={lang} groups={t.allServices} />
      </section>

      {/* ───────── Prevention ───────── */}
      <section className="section">
        <div className="green-band">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="label label-light" data-reveal>{pt ? "Prevenção" : "Prevention"}</span>
                <h2 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={pt ? "Prevenir é o melhor tratamento." : "Prevention is the best treatment."} /></h2>
              </div>
              <p data-reveal style={{ ["--d" as string]: 2 }}>{pt ? "Cada animal tem o seu plano, que definimos juntos logo na primeira consulta." : "Every pet gets its own plan, which we set together at the first visit."}</p>
            </div>
            <div className="numbers">
              {numbers.map((n, i) => (
                <div key={n.title} data-reveal style={{ ["--d" as string]: i }}>
                  <strong><CountUp to={n.to} suffix={n.suffix} /></strong>
                  <span>{n.title}</span>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
          </div>
          <PawSolid className="band-paw" data-parallax="0.18" />
        </div>
      </section>

      {/* ───────── Cinema band ───────── */}
      <section className="cine">
        <LazyVideo src={CINE_VIDEO} srcSmall={CINE_VIDEO_SMALL} poster={CINE_POSTER} label={pt ? "Criança a fazer festas a um golden retriever" : "Child petting a golden retriever"} />
        <div className="cine-shade" />
        <PawSolid className="cine-paw" data-parallax="0.2" />
        <div className="wrap cine-inner">
          <span className="label label-light" data-reveal>{pt ? "Desde 7 de fevereiro de 2000" : "Since 7 February 2000"}</span>
          <h2 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={pt ? "Os animais são a nossa paixão." : "Animals are our passion."} /></h2>
          <div className="cine-row">
            <div className="cine-stat" data-reveal style={{ ["--d" as string]: 3 }}>
              <strong><CountUp to={years} duration={2000} /></strong>
              <span>{pt ? "anos a cuidar de cães e gatos em Aldeia de Paio Pires" : "years caring for dogs and cats in Aldeia de Paio Pires"}</span>
            </div>
            <Link className="btn btn-lime" href={href(lang, "/clinica")} data-reveal style={{ ["--d" as string]: 4 }}>{pt ? "Conhecer a clínica" : "Meet the clinic"}<Arrow /></Link>
          </div>
        </div>
      </section>

      {/* ───────── Team + hours ───────── */}
      <section className="wrap section">
        <div className="head">
          <div>
            <span className="label" data-reveal>{pt ? "Equipa e horário" : "Team and hours"}</span>
            <h2 className="split" data-reveal style={{ ["--d" as string]: 1 }}><Split text={pt ? "Quem vos recebe, e quando." : "Who you'll meet, and when."} /></h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 2 }}>{t.accredited} {pt ? "Atendimento só por marcação." : "By appointment only."}</p>
        </div>
        <div className="meet">
          <div className="team-grid">
            {t.core.map((p, i) => (
              <article className={`person-card${i === 0 ? " main" : ""}`} key={p.name} data-reveal style={{ ["--d" as string]: i }}>
                <PawSolid className="pc-paw" />
                <span className="avatar">{initials(p.name)}</span>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </article>
            ))}
            <article className="person-card collab" data-reveal style={{ ["--d" as string]: 3 }}>
              <span className="mini">{t.collabTitle}</span>
              <ul>{t.collabs.map((n) => <li key={n}>{n}</li>)}</ul>
            </article>
          </div>
          <aside className="hours-card" data-reveal style={{ ["--d" as string]: 1 }}>
            <PawSolid className="hc-paw" />
            <OpenStatus lang={lang} />
            <h3>{pt ? "Horário" : "Opening hours"}</h3>
            <WeekHours lang={lang} />
            <p className="hc-note">{t.hoursNote}</p>
            <a className="btn btn-lime" href="tel:+351212215823"><Phone />{pt ? "Ligar para marcar" : "Call to book"}</a>
          </aside>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="wrap">
        <div className="cta" data-reveal>
          <PawTrail count={6} />
          <div>
            <h2 className="split" data-reveal><Split text={pt ? "Marque a consulta do seu animal." : "Book a visit for your pet."} /></h2>
            <p>{t.bookLead} {t.urgent}</p>
          </div>
          <div className="actions">
            <a className="btn btn-lime" href="tel:+351212215823"><Phone />212 215 823</a>
            <a className="btn btn-ghost" href={clinic.whatsapp} target="_blank" rel="noreferrer"><WhatsApp />WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
