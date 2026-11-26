import { sectors } from "@/data/content";
import { Head, CTA } from "@/components/ui";
import Icon from "@/components/Icon";
import Phone from "@/components/Phone";
import Link from "next/link";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return sectors.map((m) => ({ slug: m.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: sectors.find((m) => m.slug === slug)?.name };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = sectors.find((m) => m.slug === slug);
  if (!s) notFound();
  return (
    <>
      <Head tag={s.name} title={s.title} text={s.text} />
      <section className="container section compact sector-detail">
        <div>
          <span className="module-symbol big-symbol">
            <Icon kind={s.icon} />
          </span>
          <h2>Partir du terrain.</h2>
          <ul className="checklist">
            {s.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>
            Pistes d’adaptation à cadrer. Aucun matériel, dossier réel ni
            contrôle d’accès connecté sur cette vitrine.
          </p>
          <Link href="/contact" className="button">
            Décrire mon organisation
          </Link>
        </div>
        <Phone />
      </section>
      <CTA />
    </>
  );
}
