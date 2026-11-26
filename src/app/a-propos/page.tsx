import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Image from "next/image";
export const metadata = { title: "Le projet" };
export default function Page() {
  return (
    <>
      <Head
        tag="SENTINELLE RH, UNE VISION DU TERRAIN"
        title="Le temps des équipes mérite de la clarté."
        text="Un projet de gestion des présences par RFID, QR code et reconnaissance faciale, présenté autour de Django, OpenCV, Redis et Django Channels."
      />
      <section className="container about-image">
        <Image
          src="/images/accueil-entreprise.webp"
          alt="Illustration générée par IA d’un accueil d’entreprise avec badge, personnes fictives"
          width={1500}
          height={1000}
        />
        <p className="fine">
          Scène générée par IA. Aucune personne représentée n’est un client ni
          un salarié suivi.
        </p>
      </section>
      <section className="container editorial section">
        <h2>De l’événement au repère.</h2>
        <p>
          La vision : donner du contexte aux passages, aux horaires et aux
          absences, avec une lecture adaptée aux responsables et aux employés.
        </p>
        <h3>Le projet et sa vitrine.</h3>
        <p>
          Django, OpenCV, Redis et Django Channels sont la base technique
          présentée au portfolio. Cette vitrine Next.js est indépendante : elle
          ne connecte aucun matériel, dossier salarié ou flux temps réel.
        </p>
        <h3>Décrire le périmètre avec précision.</h3>
        <p>
          Les priorités issues du brief ne sont pas des preuves de
          disponibilité. La biométrie, les contrôles, le hors ligne, la paie et
          les exports nécessitent cadrage, développement et validation avant
          tout usage réel.
        </p>
        <Link className="text-link" href="/feuille-de-route">
          Explorer les priorités
        </Link>
      </section>
      <CTA />
    </>
  );
}
