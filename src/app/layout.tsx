import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Chrome from "@/components/Chrome";
import { Footer } from "@/components/ui";
const font = localFont({
  src: [
    { path: "../../public/fonts/NeueMontreal-Regular.otf", weight: "400" },
    { path: "../../public/fonts/NeueMontreal-Bold.otf", weight: "700" },
  ],
  variable: "--font-main",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://sentinelle.myoctogone.com"),
  title: {
    default: "Sentinelle RH — Chaque présence compte.",
    template: "%s · Sentinelle RH",
  },
  description:
    "Découvrez Sentinelle RH, projet de gestion des présences pour les organisations ivoiriennes : pointage, horaires, absences et interfaces web et mobile.",
  openGraph: {
    title: "Sentinelle RH — Chaque présence compte.",
    images: ["/images/og-sentinelle.webp"],
    locale: "fr_FR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={font.variable}>
        <a className="skip" href="#main">
          Aller au contenu
        </a>
        <Chrome />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
