import { Head } from "@/components/ui";
export const metadata = { title: "Cr\u00e9dits & m\u00e9dias" };
export default function Page() {
  return (
    <>
      <Head
        tag="LES MÉDIAS DU PROJET"
        title="Des illustrations pour expliquer les usages."
        text="Origine des visuels, des interfaces et des données utilisés dans la présentation Sentinelle RH."
      />
      <section className="container editorial section compact">
        <h2>Une scène d’accueil fictive.</h2>
        <p>
          L’image d’entreprise a été générée par IA avec l’outil intégré. Les
          personnes, l’entreprise et le dispositif sont illustratifs, sans
          témoignage client.
        </p>
        <h3>Des interfaces et animations originales.</h3>
        <p>
          La borne, le dashboard, le téléphone et le GIF sont réalisés en code.
          Ils ne sont pas des captures d’un système RH en production. Les
          événements, les noms et les horaires sont fictifs.
        </p>
        <h3>Le document de travail.</h3>
        <p>
          Les modules et priorités sont issus du brief fourni. Ils décrivent une
          vision à cadrer et ne prouvent pas une disponibilité opérationnelle ni
          une conformité.
        </p>
      </section>
    </>
  );
}
