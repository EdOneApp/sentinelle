import Link from "next/link";
import Image from "next/image";
import Dashboard from "./Dashboard";
import Phone from "./Phone";
import Kiosk from "./Kiosk";
import Motion from "./Motion";
import Icon from "./Icon";
import { CTA } from "./ui";
import { modules, sectors, guides } from "@/data/content";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> LE RYTHME DE VOS ÉQUIPES
            </p>
            <h1>
              Chaque présence
              <br />
              compte.
              <br />
              <em>Chaque repère aussi.</em>
            </h1>
            <p className="lead">
              Le pointage, les horaires, les absences. Sentinelle RH imagine une
              vue claire de vos équipes, de l’entrée au bureau RH.
            </p>
            <div className="actions">
              <Link href="/demo" className="button mint">
                Explorer la démonstration
              </Link>
              <Link href="/modules" className="text-link">
                Découvrir la solution
              </Link>
            </div>
            <div className="hero-detail">
              <span>
                <Icon kind="badge" />
                RFID
              </span>
              <span>
                <Icon kind="qr" />
                QR CODE
              </span>
              <span>
                <Icon kind="face" />
                VISAGE*
              </span>
            </div>
            <p className="hero-note">
              * Méthodes envisagées. Démonstration sans lecteur ni caméra.
            </p>
          </div>
          <div className="hero-kiosk">
            <div className="hero-orbit" />
            <Kiosk />
            <div className="hero-float">
              <span>
                <Icon kind="check" />
              </span>
              <div>
                Entrée simulée
                <br />
                <b>Awa K. · 08:02</b>
              </div>
              <small>EXEMPLE</small>
            </div>
            <span className="site-tag">PLATEAU · BORNE A</span>
          </div>
        </div>
      </section>
      <section className="promise-strip">
        <div className="container">
          <p>UN PROJET PENSÉ POUR LES ORGANISATIONS IVOIRIENNES</p>
          <span>Un repère à l’entrée</span>
          <span>Une lecture pour les RH</span>
          <span>Une place pour chacun</span>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">LE BON NIVEAU DE PERSPECTIVE</p>
            <h2>
              Les équipes bougent.
              <br />
              Les repères restent clairs.
            </h2>
          </div>
          <p>
            Une vue d’ensemble, le détail d’un site et le fil des passages.
            Explorez le tableau de bord avec huit profils fictifs.
          </p>
        </div>
        <div className="product-browser">
          <div className="browser-bar">
            <span />
            <span />
            <span />
            <p>sentinelle / espace RH</p>
            <b>APERÇU INTERACTIF</b>
          </div>
          <Dashboard compact />
        </div>
        <div className="below-dashboard">
          <p>Un jeu de données illustratif, sans surveillance ni flux réel.</p>
          <Link href="/demo" className="text-link">
            Essayer les filtres et les vues
          </Link>
        </div>
      </section>
      <section className="methods-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">PLUSIEURS MÉTHODES, UNE MÊME LOGIQUE</p>
              <h2>
                À chaque entrée,
                <br />
                son point de repère.
              </h2>
            </div>
            <p>
              Le matériel, les usages et les contraintes de votre site guident
              le choix. Les méthodes sont à valider avant déploiement.
            </p>
          </div>
          <div className="method-cards">
            {[
              {
                icon: "badge",
                name: "Le badge",
                title: "Un geste familier.",
                text: "RFID ou NFC, avec un lecteur et des règles d’usage adaptés.",
              },
              {
                icon: "qr",
                name: "Le QR code",
                title: "Un passage lisible.",
                text: "Une méthode à concevoir avec des contrôles et une procédure de secours.",
              },
              {
                icon: "face",
                name: "Le visage",
                title: "Un choix à encadrer.",
                text: "Une intégration biométrique à valider, sans capture dans cette vitrine.",
              },
            ].map((m) => (
              <Link href="/modules/pointage" key={m.name}>
                <div className={"method-art " + m.icon}>
                  <Icon kind={m.icon} />
                  <span className="art-corner" />
                </div>
                <p className="eyebrow">{m.name}</p>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container section flow-grid">
        <div>
          <p className="eyebrow">DU PASSAGE À LA PERSPECTIVE</p>
          <h2>
            Un événement.
            <br />
            Un fil <em>qui se dessine.</em>
          </h2>
          <p className="lead">
            Une entrée devient un repère dans la journée. Découvrez la logique
            d’un parcours de pointage jusqu’à la vue RH.
          </p>
          <Link href="/demo" className="text-link">
            Simuler une entrée
          </Link>
          <p className="fine">
            Animation illustrative, sans terminal ni salarié réel connecté.
          </p>
        </div>
        <Motion />
      </section>
      <section className="mobile-section">
        <div className="container mobile-story">
          <div className="phone-scene">
            <span className="phone-halo" />
            <Phone />
            <div className="phone-sticky">
              <Icon kind="calendar" />
              <span>
                Les bons repères,
                <br />
                <b>à portée de main.</b>
              </span>
            </div>
          </div>
          <div>
            <p className="eyebrow">L’EMPLOYÉ GARDE SA PLACE</p>
            <h2>
              Sa journée.
              <br />
              Ses informations.
              <br />
              Son espace.
            </h2>
            <p className="lead">
              Consulter un pointage, comprendre un horaire, préparer une
              absence. Une vision mobile qui rend les informations utiles
              accessibles.
            </p>
            <div className="benefit">
              <Icon kind="clock" />
              <div>
                <b>Comprendre son temps</b>
                <p>
                  Le détail d’un créneau, avec des hypothèses de calcul
                  explicites.
                </p>
              </div>
            </div>
            <div className="benefit">
              <Icon kind="calendar" />
              <div>
                <b>Préparer une demande</b>
                <p>
                  Une simulation d’absence, sans transmission à un service RH.
                </p>
              </div>
            </div>
            <Link href="/espace-employe" className="button">
              Explorer l’espace employé
            </Link>
          </div>
        </div>
      </section>
      <section className="container section merchant-grid">
        <div className="merchant-photo">
          <Image
            src="/images/accueil-entreprise.webp"
            alt="Scène fictive créée par IA : une employée présente un badge à l’accueil d’une entreprise"
            width={1500}
            height={1000}
          />
          <span>L’ACCUEIL, PREMIER POINT DE CONTACT</span>
        </div>
        <div>
          <p className="eyebrow">LE TERRAIN AVANT LA TECHNOLOGIE</p>
          <h2>
            Des équipes.
            <br />
            Des sites.
            <br />
            Des réalités.
          </h2>
          <p className="lead">
            Un siège au Plateau, une équipe à Cocody, un relais à Yopougon. La
            solution se prépare autour des lieux et des rythmes de votre
            organisation.
          </p>
          <p>
            Django, OpenCV et Redis forment la base technique du projet présenté
            au portfolio. La vitrine donne à voir sa vision, sans infrastructure
            RH connectée.
          </p>
          <Link href="/a-propos" className="text-link">
            Comprendre l’approche
          </Link>
          <p className="fine">
            Illustration générée par IA, personnages fictifs.
          </p>
        </div>
      </section>
      <section className="modules-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">HUIT DOMAINES, UNE MÊME VISION</p>
              <h2>
                Du premier passage
                <br />
                au bon relais.
              </h2>
            </div>
            <Link href="/modules" className="text-link">
              Explorer les modules
            </Link>
          </div>
          <div className="module-grid">
            {modules.map((m) => (
              <Link href={"/modules/" + m.slug} key={m.slug}>
                <span className="module-symbol">
                  <Icon kind={m.icon} />
                </span>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
                <span className="module-link">Voir le périmètre proposé</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">VOTRE ORGANISATION A SON RYTHME</p>
            <h2>
              Des usages différents.
              <br />
              Le même besoin de clarté.
            </h2>
          </div>
          <p>
            Des adaptations à construire selon les métiers et les sites. Le
            périmètre se définit ensemble.
          </p>
        </div>
        <div className="sector-grid">
          {sectors.map((s) => (
            <Link href={"/secteurs/" + s.slug} key={s.slug}>
              <Icon kind={s.icon} />
              <h3>{s.name}</h3>
              <p>{s.title}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="trust-section">
        <div className="container trust-grid">
          <div>
            <p className="eyebrow">LA CONFIANCE NE S’AJOUTE PAS À LA FIN</p>
            <h2>
              Concevoir les accès.
              <br />
              Encadrer les données.
            </h2>
            <p className="lead">
              Qui peut voir quoi, pour quelle finalité et pendant combien de
              temps ? Ces questions précèdent les intégrations sensibles.
            </p>
            <Link href="/protection-donnees" className="button secondary">
              Lire notre approche des données
            </Link>
          </div>
          <div className="trust-list">
            <div>
              <Icon kind="shield" />
              <h3>Un cadrage à valider.</h3>
              <p>
                Aucune certification ni conformité réglementaire revendiquée sur
                cette vitrine.
              </p>
            </div>
            <div>
              <Icon kind="people" />
              <h3>Des exemples fictifs.</h3>
              <p>
                Aucun visage, badge, déplacement ou dossier employé réel n’est
                collecté.
              </p>
            </div>
            <div>
              <Icon kind="terminal" />
              <h3>Une feuille de route claire.</h3>
              <p>
                Les contrôles, le hors ligne et les intégrations sont des
                fonctions proposées, à développer et tester.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">LE CARNET SENTINELLE</p>
            <h2>
              Préparer le terrain.
              <br />
              Poser les bonnes questions.
            </h2>
          </div>
          <Link href="/ressources" className="text-link">
            Toutes les ressources
          </Link>
        </div>
        <div className="guide-grid">
          {guides.map((g, i) => (
            <Link href={"/ressources/" + g.slug} key={g.slug}>
              <div className={"guide-art guide-" + i}>
                <Icon kind={["badge", "shield", "terminal"][i]} />
              </div>
              <p className="eyebrow">{g.tag}</p>
              <h3>{g.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
