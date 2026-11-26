import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { clinic, type Lang } from "@/lib/site";

function useLang(value: string): Lang {
  if (value === "pt" || value === "en") return value;
  notFound();
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return { title: params.lang === "en" ? "Neutering and surgery" : "Castração e cirurgia" };
}

export default function Surgery({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const pt = lang === "pt";
  return (
    <Shell lang={lang} path="/cirurgia">
      <section className="wrap section">
        <p className="kicker">Anivet</p>
        <h1>{pt ? "Castração e cirurgia" : "Neutering and surgery"}</h1>
        <p className="lead">
          {pt
            ? "Pequenas cirurgias, sempre por marcação: castrações, ovariohisterectomias, tecidos moles e remoção de tumores. Só cães e gatos."
            : "Minor surgery, always by appointment: neutering, spaying, soft tissue and tumour removal. Dogs and cats only."}
        </p>
        <p>{pt ? "Não é um serviço de urgência. O caso avalia-se na consulta antes de se marcar a cirurgia." : "This is not an emergency service. The case is assessed at a consultation before surgery is booked."}</p>
        <div className="actions">
          <a className="btn btn-green" href="tel:+351212215823">{pt ? "Marcar por telefone" : "Book by phone"}</a>
          <a className="btn btn-line" href={clinic.whatsapp}>WhatsApp</a>
        </div>
      </section>
    </Shell>
  );
}
