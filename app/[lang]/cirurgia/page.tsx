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
    ? ["Esterilizações de cães e gatos, machos e fêmeas", "Cirurgias de tecidos moles, incluindo a remoção de tumores"]
    : ["Neutering and spaying of dogs and cats", "Soft-tissue surgery, including tumour removal"];
  return (
    <>
      <PageHero lang={lang} label={pt ? "Cirurgia" : "Surgery"} title={pt ? "Castração e cirurgia" : "Neutering and surgery"} lead={pt ? "Esterilizações e cirurgias de tecidos moles feitas com todo o cuidado, sempre por marcação, para cães e gatos." : "Neutering and soft-tissue surgery done with great care, always by appointment, for dogs and cats."} photo={photos.exam} />
      <section className="wrap page-body">
        <h2 className="split" data-reveal><Split text={pt ? "Cirurgias que fazemos" : "Procedures"} /></h2>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ul className="rows single">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          <p className="note">{pt ? "Antes de marcarmos qualquer cirurgia, vemos o seu animal em consulta e esclarecemos todas as suas dúvidas. Este não é um serviço de urgência." : "Before we book any surgery, we see your pet at a consultation and answer all your questions. This is not an emergency service."}</p>
          <BookActions lang={lang} />
        </div>
      </section>
    </>
  );
}
