import { Head, CTA } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Formules & cadrage" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE PÉRIMÈTRE AVANT LE PRIX"
        title="La bonne formule part de vos équipes."
        text="Aucun abonnement ni essai commercial n’est vendu sur ce site. Les niveaux ci-dessous servent à préparer un échange, sans prix ni engagement de disponibilité."
      />
      <section className="container section compact pricing-grid">
        {[
          {
            name: "Un site",
            title: "Poser les premiers repères.",
            items: [
              "Présences et horaires",
              "Méthodes à sélectionner",
              "Rôles à préciser",
            ],
          },
          {
            name: "Plusieurs sites",
            title: "Relier les équipes.",
            items: [
              "Vue multi-sites",
              "Bornes et connectivité à cadrer",
              "Rapports et validations à définir",
            ],
          },
          {
            name: "Sur mesure",
            title: "Adapter les relais.",
            items: [
              "Parcours sectoriels",
              "Exports et intégrations à étudier",
              "Matériel et accompagnement à définir",
            ],
          },
        ].map((p, i) => (
          <article className={i === 1 ? "featured-price" : ""} key={p.name}>
            <p className="eyebrow">{p.name}</p>
            <h3>{p.title}</h3>
            <strong>Sur devis</strong>
            <p>Périmètre et disponibilité à confirmer.</p>
            <ul>
              {p.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link href="/contact" className="button">
              Discuter de mon besoin
            </Link>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
