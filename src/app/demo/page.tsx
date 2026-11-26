import { Head, CTA } from "@/components/ui";
import Dashboard from "@/components/Dashboard";
import Kiosk from "@/components/Kiosk";
import { TimeCalculator, LeaveDemo } from "@/components/Calculators";
export const metadata = { title: "D\u00e9monstration" };
export default function Page() {
  return (
    <>
      <Head
        tag="PRENEZ LA VISION EN MAIN"
        title="Les bons repères commencent ici."
        text="Filtrez les présences, explorez les vues et simulez un passage. Aucun badge, caméra ou service RH réel n’est connecté."
      />
      <section className="container section compact">
        <Dashboard />
      </section>
      <section className="container section demo-kiosk">
        <div>
          <p className="eyebrow">LA BORNE, EN SIMULATION</p>
          <h2>
            Un passage.
            <br />
            Une entrée illustrative.
          </h2>
          <p className="lead">
            Choisissez une méthode et un profil fictif. Le simulateur mémorise
            l’entrée pour éviter un doublon dans cet exemple.
          </p>
          <p>
            Les événements de cette borne restent locaux et ne modifient pas le
            jeu de données du tableau de bord. Aucune capture ni
            authentification réelle n’a lieu.
          </p>
        </div>
        <Kiosk interactive />
      </section>
      <section className="container section calc-grid">
        <TimeCalculator />
        <LeaveDemo />
      </section>
      <CTA />
    </>
  );
}
