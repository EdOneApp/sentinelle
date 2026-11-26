import { Head, CTA } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Approche des donn\u00e9es" };
export default function Page() {
  return (
    <>
      <Head
        tag="LA CONFIANCE DÈS LA CONCEPTION"
        title="Le bon repère ne demande pas toutes les données."
        text="Une approche de cadrage pour les accès, les finalités et les intégrations sensibles. Ce site n’affirme aucune certification ni conformité réglementaire."
      />
      <section className="container editorial section compact">
        <h2>Ce que fait la vitrine.</h2>
        <p>
          Elle affiche des profils fictifs et des événements simulés. Elle
          n’active pas de caméra, de lecteur de badge ni de géolocalisation.
          Aucun gabarit biométrique ni dossier de salarié réel n’est collecté.
        </p>
        <h3>Ce qu’un déploiement devra préciser.</h3>
        <p>
          Les finalités, le fondement et les formalités applicables, les données
          nécessaires, la conservation, les accès, l’information des personnes
          et les possibilités de correction. Ces points doivent être validés
          avec les interlocuteurs compétents en Côte d’Ivoire avant une mise en
          service.
        </p>
        <h3>Les contrôles ont leurs limites.</h3>
        <p>
          Un QR dynamique, la détection du vivant ou un périmètre GPS ne
          constituent pas une garantie absolue contre les incohérences. Le
          choix, le test et l’encadrement des méthodes font partie du projet.
        </p>
        <h3>Des indicateurs, pas des décisions automatiques.</h3>
        <p>
          Les démonstrations n’attribuent aucun score à une personne et ne
          prennent aucune décision de paie, de sanction ou d’emploi. Les règles
          opérationnelles devront être définies et validées humainement.
        </p>
        <Link href="/feuille-de-route" className="text-link">
          Voir le périmètre proposé
        </Link>
      </section>
      <CTA />
    </>
  );
}
