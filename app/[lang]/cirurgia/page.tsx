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
  return { title: params.lang === "en" ? "Neutering and surgery" : "Castração e cirurgia" };
}

export default function Surgery({ params }: { params: { lang: string } }) {
  const lang = useLang(params.lang);
  const pt = lang === "pt";
  const items = pt
    ? ["Castrações", "Ovariohisterectomias", "Cirurgia de tecidos moles", "Remoção de tumores"]
    : ["Neutering", "Spaying", "Soft-tissue surgery", "Tumour removal"];
  return (
    <>
      <PageHero lang={lang} label={pt ? "Cirurgia" : "Surgery"} title={pt ? "Castração e cirurgia" : "Neutering and surgery"} lead={pt ? "Pequenas cirurgias, sempre por marcação. Só cães e gatos." : "Minor surgery, always by appointment. Dogs and cats only."} photo={photos.exam} />
      <section className="wrap page-body">
        <h2 className="split" data-reveal><Split text={pt ? "Cirurgias que fazemos" : "Procedures"} /></h2>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ul className="rows single">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          <p className="note">{pt ? "Não é um serviço de urgência. O caso avalia-se na consulta antes de se marcar a cirurgia." : "This is not an emergency service. The case is assessed at a consultation before surgery is booked."}</p>
          <BookActions lang={lang} />
        </div>
      </section>
    </>
  );
}
