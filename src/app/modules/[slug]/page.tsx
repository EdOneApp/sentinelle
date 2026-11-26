import { modules, stages } from "@/data/content";
import { Head, CTA } from "@/components/ui";
import Icon from "@/components/Icon";
import Link from "next/link";
import Dashboard from "@/components/Dashboard";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: modules.find((m) => m.slug === slug)?.name };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = modules.find((m) => m.slug === slug);
  if (!m) notFound();
  return (
    <>
      <Head tag={m.name} title={m.title} text={m.text} />
      <section className="container section compact module-detail">
        <div>
          <span className="module-symbol big-symbol">
            <Icon kind={m.icon} />
          </span>
          <h2>
            Les repères
            <br />
            du module.
          </h2>
          <p>
            Ces fonctions constituent un périmètre proposé. Les étapes indiquent
            des priorités et non un statut de livraison.
          </p>
          <Link className="button" href="/contact">
            Discuter de ce besoin
          </Link>
        </div>
        <ul className="feature-list">
          {m.features.map((f) => (
            <li key={f.label}>
              <b>{f.label}</b>
              <small className={"stage " + f.stage}>
                {stages[f.stage as keyof typeof stages]}
              </small>
            </li>
          ))}
        </ul>
      </section>
      <section className="container section compact">
        <Dashboard />
      </section>
      <CTA />
    </>
  );
}
