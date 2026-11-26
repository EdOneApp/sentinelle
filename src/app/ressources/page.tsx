import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Icon from "@/components/Icon";
import { guides } from "@/data/content";
export const metadata = { title: "Ressources" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE CARNET SENTINELLE"
        title="Préparer les usages. Clarifier les choix."
        text="Des repères pour réfléchir au pointage, aux données et au déploiement d’un outil métier."
      />
      <section className="container section compact guide-grid">
        {guides.map((g, i) => (
          <Link href={"/ressources/" + g.slug} key={g.slug}>
            <div className={"guide-art guide-" + i}>
              <Icon kind={["badge", "shield", "terminal"][i]} />
            </div>
            <p className="eyebrow">{g.tag}</p>
            <h3>{g.title}</h3>
          </Link>
        ))}
      </section>
      <CTA />
    </>
  );
}
