import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Outfit({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://anivet.com.pt"),
  title: { default: "Anivet — Serviços Veterinários", template: "%s · Anivet" },
  description: "Consultório veterinário em Aldeia de Paio Pires, Seixal. Cães e gatos, só por marcação, desde 2000.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = headers().get("x-locale") === "en" ? "en" : "pt";
  return (
    <html lang={locale === "en" ? "en" : "pt-PT"} className={`${serif.variable} ${sans.variable}`}>
      <body style={{ fontFamily: "var(--font-sans), Outfit, sans-serif" }}>{children}</body>
    </html>
  );
}
