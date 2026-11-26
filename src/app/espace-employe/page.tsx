import { Head, CTA } from "@/components/ui";
import Phone from "@/components/Phone";
import { TimeCalculator, LeaveDemo } from "@/components/Calculators";
export const metadata = { title: "Espace employ\u00e9" };
export default function Page() {
  return (
    <>
      <Head
        tag="SA JOURNÉE, EN CLAIR"
        title="Un espace pour garder ses repères."
        text="Une vision mobile pour consulter ses passages et préparer ses demandes. Aucun compte employé réel n’est créé."
      />
      <section className="container section compact employee-stage">
        <div>
          <h2>
            Les informations utiles.
            <br />À son niveau.
          </h2>
          <p className="lead">
            La maquette illustre le parcours d’Awa K., un profil fictif. Les
            droits d’accès et les circuits de validation restent à développer.
          </p>
          <ul className="checklist">
            <li>Consulter un passage</li>
            <li>Lire ses horaires</li>
            <li>Préparer une demande d’absence</li>
            <li>Comprendre les hypothèses de calcul</li>
          </ul>
        </div>
        <Phone />
      </section>
      <section className="container section calc-grid">
        <LeaveDemo />
        <TimeCalculator />
      </section>
      <CTA />
    </>
  );
}
