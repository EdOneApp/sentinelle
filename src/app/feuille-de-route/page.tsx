import { Head, CTA } from "@/components/ui";
import ModuleExplorer from "@/components/ModuleExplorer";
export const metadata = { title: "P\u00e9rim\u00e8tre & priorit\u00e9s" };
export default function Page() {
  return (
    <>
      <Head
        tag="LES PRIORITÉS, EN CLAIR"
        title="Un socle proposé. Des évolutions à valider."
        text="Le brief est organisé par étapes de conception. Les priorités ne signifient pas que les fonctionnalités sont actives ou garanties."
      />
      <section className="container section compact">
        <ModuleExplorer />
      </section>
      <CTA />
    </>
  );
}
