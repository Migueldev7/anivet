import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { clinic, type Lang } from "@/lib/site";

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
    <Shell lang={lang} path="/banhos">
      <section className="wrap section">
        <p className="kicker">Anivet</p>
        <h1>{pt ? "Banhos e tosquias" : "Baths and grooming"}</h1>
        <p className="lead">
          {pt
            ? "Higiene do pêlo para cães e gatos, por marcação. A queda normal da primavera e do outono não é doença; a queda localizada ou contínua deve ser vista em consulta."
            : "Coat care for dogs and cats, by appointment. The normal spring and autumn moult is not disease; patchy or continuous loss should be seen at a visit."}
        </p>
        <div className="actions">
          <a className="btn btn-green" href="tel:+351212215823">{pt ? "Marcar por telefone" : "Book by phone"}</a>
          <a className="btn btn-line" href={clinic.whatsapp}>WhatsApp</a>
        </div>
      </section>
    </Shell>
  );
}
