import { Head } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Mentions l\u00e9gales" };
export default function Page() {
  return (
    <>
      <Head
        tag="INFORMATIONS"
        title="Mentions légales"
        text="Vitrine Sentinelle RH · 26 novembre 2026"
      />
      <section className="container editorial section compact">
        <p>
          Éditeur : Daniel Guedegbe, danielguedegbe10027@gmail.com, +225 07 48
          73 33 65. Hébergement : GitHub Pages, GitHub, Inc. Cette adresse
          présente le projet Sentinelle RH. Elle ne fournit pas de service de
          pointage en production, de paie ou d’abonnement commercial.
        </p>
        <Link href="/contact" className="text-link">
          Nous contacter
        </Link>
      </section>
    </>
  );
}
