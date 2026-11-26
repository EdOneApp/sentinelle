import Link from "next/link";
import Icon from "./Icon";
export function Head({
  tag,
  title,
  text,
}: {
  tag: string;
  title: string;
  text: string;
}) {
  return (
    <section className="container page-head">
      <p className="eyebrow">{tag}</p>
      <h1>{title}</h1>
      <p className="lead">{text}</p>
    </section>
  );
}
export function CTA() {
  return (
    <section className="container cta">
      <span className="cta-mark">
        <Icon kind="shield" />
      </span>
      <div>
        <p className="eyebrow">UN PROJET À CONSTRUIRE ENSEMBLE</p>
        <h2>
          Les bonnes présences.
          <br />
          Les bons repères.
        </h2>
        <p>Parlons de vos sites, de vos équipes et de leurs rythmes.</p>
      </div>
      <Link className="button mint" href="/contact">
        Présenter mon organisation
      </Link>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="container">
      <div className="footer-top">
        <div>
          <Link className="brand" href="/">
            <span className="brand-icon">
              <Icon kind="shield" />
            </span>
            sentinelle<span className="brand-rh">RH</span>
          </Link>
          <p>
            Les présences, en perspective.
            <br />
            Un projet pensé pour les équipes ivoiriennes.
          </p>
        </div>
        <div>
          <h3>La solution</h3>
          {[
            ["Les interfaces", "solution"],
            ["Les modules", "modules"],
            ["La démonstration", "demo"],
            ["Le périmètre", "feuille-de-route"],
          ].map(([l, h]) => (
            <Link key={h} href={"/" + h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h3>Le projet</h3>
          {[
            ["Notre approche", "a-propos"],
            ["Accompagnement", "accompagnement"],
            ["Questions fréquentes", "aide"],
            ["Contact", "contact"],
          ].map(([l, h]) => (
            <Link key={h} href={"/" + h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h3>Une question ?</h3>
          <a href="mailto:danielguedegbe10027@gmail.com">Écrire à Daniel</a>
          <a href="https://wa.me/2250748733365">WhatsApp</a>
          <Link href="https://guedegbe.com">Le portfolio</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Sentinelle RH · Présentation du projet</p>
        <Link href="/mentions-legales">Mentions légales</Link>
        <Link href="/confidentialite">Confidentialité</Link>
        <Link href="/credits">Crédits</Link>
      </div>
      <p className="fine">
        Données fictives, pointages simulés. Aucun visage, badge réel,
        localisation ou dossier salarié n’est collecté. Les fonctionnalités
        opérationnelles décrites restent à valider.
      </p>
    </footer>
  );
}
