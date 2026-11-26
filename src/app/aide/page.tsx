import { Head, CTA } from "@/components/ui";
export const metadata = { title: "Questions fr\u00e9quentes" };
export default function Page() {
  return (
    <>
      <Head
        tag="LA SOLUTION, SANS ZONE FLOUE"
        title="Des réponses pour garder le bon repère."
        text="Ce qui fonctionne sur la vitrine, ce qui est simulé et ce qui reste à valider pour une application opérationnelle."
      />
      <section className="container faq">
        <details>
          <summary>Le pointage est-il réellement actif ici ?</summary>
          <p>
            Non. La borne est une simulation locale sans lecteur, caméra ou
            terminal connecté. Elle ne transmet aucun pointage à un service RH.
          </p>
        </details>
        <details>
          <summary>Les personnes du tableau sont-elles réelles ?</summary>
          <p>
            Non. Tous les noms, horaires et événements sont fictifs. Les
            indicateurs sont calculés sur ce jeu de démonstration.
          </p>
        </details>
        <details>
          <summary>Puis-je activer ma caméra ?</summary>
          <p>
            Cette vitrine ne propose aucune capture biométrique. Le mode visage
            est seulement une illustration de méthode à cadrer.
          </p>
        </details>
        <details>
          <summary>La borne fonctionne-t-elle hors ligne ?</summary>
          <p>
            Le mode hors ligne et la synchronisation font partie du périmètre
            proposé, à développer et à tester. Ils ne sont pas activés ici.
          </p>
        </details>
        <details>
          <summary>Les durées calculées déterminent-elles la paie ?</summary>
          <p>
            Non. Le calculateur retire une pause d’un créneau et gère un passage
            minuit. Il ne calcule ni majoration, ni retenue, ni droit légal.
          </p>
        </details>
        <details>
          <summary>La demande d’absence est-elle transmise ?</summary>
          <p>
            Non. Elle reste locale et utilise une hypothèse pédagogique
            lundi–vendredi, sans jours fériés. Aucun solde réel n’est modifié.
          </p>
        </details>
        <details>
          <summary>
            La conformité des traitements biométriques est-elle garantie ?
          </summary>
          <p>
            Aucune conformité n’est revendiquée par cette vitrine. Les exigences
            applicables et les garanties doivent être validées avant tout
            déploiement.
          </p>
        </details>
        <details>
          <summary>Comment discuter du projet ?</summary>
          <p>
            La page contact permet de préparer un message WhatsApp à Daniel
            Guedegbe. Vous pouvez aussi lui écrire par email.
          </p>
        </details>
      </section>
      <CTA />
    </>
  );
}
