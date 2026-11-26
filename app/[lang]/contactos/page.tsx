import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { clinic, copy, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Contact and emergencies" : "Contactos e urgências" };
}

export default function Contact({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const t = copy(lang);
  return (
    <Shell lang={lang} path="/contactos">
      <section className="wrap section split">
        <div>
          <p className="kicker">Anivet</p>
          <h1>{lang === "pt" ? "Contactos e urgências" : "Contact and emergencies"}</h1>
          <p>{clinic.address[0]}<br />{clinic.address[1]}</p>
          <p>{clinic.landmark[lang]}</p>
          <p>
            {clinic.phones.map((phone) => (
              <span key={phone.href}><a href={phone.href}>{phone.label}</a><br /></span>
            ))}
            <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
          </p>
          <p><a href={clinic.map}>{lang === "pt" ? "Abrir no mapa" : "Open the map"}</a></p>
        </div>
        <aside className="panel">
          <h2>{t.hoursTitle}</h2>
          <ul>{t.hours.map((line) => <li key={line}>{line}</li>)}</ul>
          <p className="note">{t.hoursNote}</p>
          <h2>{t.urgentTitle}</h2>
          <p>{t.urgent}</p>
        </aside>
      </section>
    </Shell>
  );
}
