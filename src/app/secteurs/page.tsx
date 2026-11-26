import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Icon from "@/components/Icon";
import { sectors } from "@/data/content";
export const metadata = { title: "Votre secteur" };
export default function Page() {
  return (
    <>
      <Head
        tag="PARTIR DU TERRAIN"
        title="Chaque organisation a son rythme."
        text="Les bureaux, les chantiers et les équipes en relais n’ont pas les mêmes contraintes. Le périmètre s’adapte après un cadrage des usages."
      />
      <section className="container section compact sector-grid">
        {sectors.map((s) => (
          <Link href={"/secteurs/" + s.slug} key={s.slug}>
            <Icon kind={s.icon} />
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </Link>
        ))}
      </section>
      <CTA />
    </>
  );
}
