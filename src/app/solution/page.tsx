import { Head, CTA } from "@/components/ui";
import Dashboard from "@/components/Dashboard";
import Kiosk from "@/components/Kiosk";
import Phone from "@/components/Phone";
export const metadata = { title: "Les interfaces" };
export default function Page() {
  return (
    <>
      <Head
        tag="UNE VISION POUR CHAQUE RÔLE"
        title="À l’entrée. Au bureau. Dans la poche."
        text="Découvrez les interfaces de la borne, de l’équipe RH et de l’espace employé, avec des données fictives et des parcours illustratifs."
      />
      <section className="container section compact">
        <Dashboard />
      </section>
      <section className="container section two-devices">
        <div>
          <p className="eyebrow">LA BORNE</p>
          <Kiosk />
        </div>
        <div>
          <p className="eyebrow">L’ESPACE EMPLOYÉ</p>
          <Phone />
        </div>
      </section>
      <CTA />
    </>
  );
}
