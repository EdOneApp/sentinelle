import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Icon from "@/components/Icon";
import { modules } from "@/data/content";
export const metadata = { title: "Les modules" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE PÉRIMÈTRE PRODUIT"
        title="Les présences méritent une vue complète."
        text="Huit domaines pour structurer le projet, du pointage au lien avec la paie. Les fonctions listées sont proposées et ne constituent pas un statut de livraison."
      />
      <section className="container section compact module-grid">
        {modules.map((m) => (
          <Link href={"/modules/" + m.slug} key={m.slug}>
            <span className="module-symbol">
              <Icon kind={m.icon} />
            </span>
            <h3>{m.name}</h3>
            <p>{m.text}</p>
            <span className="module-link">Voir les priorités</span>
          </Link>
        ))}
      </section>
      <CTA />
    </>
  );
}
