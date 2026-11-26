import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container page-head section">
      <p className="eyebrow">404 · PAGE NON REPÉRÉE</p>
      <h1>
        Ce chemin
        <br />
        reste introuvable.
      </h1>
      <p className="lead">Revenons à une vue d’ensemble.</p>
      <Link className="button" href="/">
        Retour à l’accueil
      </Link>
    </section>
  );
}
