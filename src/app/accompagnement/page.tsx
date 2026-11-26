import { Head, CTA } from "@/components/ui";
import Icon from "@/components/Icon";
export const metadata = { title: "Accompagnement" };
export default function Page() {
  return (
    <>
      <Head
        tag="UN PROJET QUI SE PRÉPARE SUR SITE"
        title="Comprendre les rythmes avant de brancher les bornes."
        text="Un parcours de cadrage proposé pour passer des usages au périmètre, puis à une recette métier et technique."
      />
      <section className="container section compact method-list">
        {[
          {
            title: "Recenser les lieux et les rythmes",
            text: "Sites, horaires, pauses, rotations et responsables : poser les repères de l’organisation.",
          },
          {
            title: "Définir les accès et les méthodes",
            text: "Choisir les parcours, les solutions de secours et le cadrage nécessaire aux données sensibles.",
          },
          {
            title: "Tester les cas du quotidien",
            text: "Oubli, passage de nuit, perte de réseau, correction motivée : vérifier les exceptions.",
          },
          {
            title: "Valider avant de déployer",
            text: "Confirmer les règles métier, le matériel, les intégrations et les modalités d’accompagnement.",
          },
        ].map((s) => (
          <article key={s.title}>
            <Icon kind="check" />
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
