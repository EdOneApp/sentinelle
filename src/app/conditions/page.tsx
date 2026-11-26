import { Head } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Conditions de d\u00e9monstration" };
export default function Page() {
  return (
    <>
      <Head
        tag="INFORMATIONS"
        title="Conditions de démonstration"
        text="Vitrine Sentinelle RH · 26 novembre 2026"
      />
      <section className="container editorial section compact">
        <p>
          Cette vitrine utilise des données fictives et des événements simulés.
          Elle ne valide aucune identité, aucune présence réelle ni aucune
          demande RH. Les calculs de durée et d’absence sont pédagogiques, sans
          effet sur un droit, un salaire ou une décision d’emploi. Les
          fonctionnalités proposées, les intégrations et les exigences
          applicables restent à définir et à valider avant mise en service.
        </p>
        <Link href="/contact" className="text-link">
          Nous contacter
        </Link>
      </section>
    </>
  );
}
