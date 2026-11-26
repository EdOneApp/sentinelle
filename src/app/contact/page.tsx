import { Head } from "@/components/ui";
import Link from "next/link";
import Contact from "@/components/Contact";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <Head
        tag="PARLONS DE VOTRE ORGANISATION"
        title="Votre terrain. Vos équipes. Vos priorités."
        text="Présentez les usages à couvrir pour réfléchir à un périmètre adapté, sans transmettre de données personnelles de salariés."
      />
      <section className="container section compact contact-grid">
        <div>
          <h2>Daniel Guedegbe</h2>
          <p>
            Conception d’applications web et mobile,
            <br />
            systèmes métier sur mesure.
          </p>
          <a href="mailto:danielguedegbe10027@gmail.com">
            danielguedegbe10027@gmail.com
          </a>
          <a href="tel:+2250748733365">+225 07 48 73 33 65</a>
          <Link className="text-link" href="https://guedegbe.com">
            Le portfolio
          </Link>
        </div>
        <Contact />
      </section>
    </>
  );
}
