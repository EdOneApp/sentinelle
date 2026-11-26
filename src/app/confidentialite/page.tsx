import { Head } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Confidentialit\u00e9" };
export default function Page() {
  return (
    <>
      <Head
        tag="INFORMATIONS"
        title="Confidentialité"
        text="Vitrine Sentinelle RH · 26 novembre 2026"
      />
      <section className="container editorial section compact">
        <p>
          Aucun compte, cookie publicitaire ni outil de mesure d’audience n’est
          intégré. Aucun visage, badge réel, localisation, document salarié ou
          gabarit biométrique n’est collecté. Les simulations conservent leurs
          sélections uniquement en mémoire pendant la navigation. Le formulaire
          prépare un message sur votre appareil puis ouvre WhatsApp, où vous
          décidez de l’envoyer. L’hébergeur reçoit les informations techniques
          nécessaires à la consultation. Contact :
          danielguedegbe10027@gmail.com.
        </p>
        <Link href="/contact" className="text-link">
          Nous contacter
        </Link>
      </section>
    </>
  );
}
