import { Shell } from "@/components/shell";

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  const lang = params.lang === "en" ? "en" : "pt";
  return <Shell lang={lang}>{children}</Shell>;
}
