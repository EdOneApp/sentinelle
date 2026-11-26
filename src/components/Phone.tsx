import Icon from "./Icon";
export default function Phone() {
  return (
    <div className="phone">
      <div className="phone-status">
        <b>9:41</b>
        <span className="island" />
        <span>▰ ▮</span>
      </div>
      <div className="phone-content">
        <div className="phone-brand">
          <Icon kind="shield" />
          sentinelle.<span>AK</span>
        </div>
        <p className="phone-label">ESPACE EMPLOYÉ · DÉMO</p>
        <h3>
          Bonjour Awa,
          <br />
          votre journée, en clair.
        </h3>
        <div className="phone-amount">
          <small>VOTRE DERNIÈRE ENTRÉE</small>
          <b>08:02</b>
          <span>Plateau · Badge · exemple</span>
          <div className="attendance-ring">
            <Icon kind="check" />
          </div>
          <p>Présence simulée</p>
        </div>
        <div className="phone-info">
          <div>
            <small>Solde illustratif</small>
            <b>10 jours</b>
          </div>
          <div>
            <small>Prochaine demande</small>
            <b>1–3 déc.</b>
          </div>
        </div>
        <div className="phone-section-title">
          <b>Vos repères du jour</b>
          <span>Exemple</span>
        </div>
        <div className="phone-sale">
          <span>
            <Icon kind="badge" />
          </span>
          <div>
            <b>Entrée · Plateau</b>
            <small>Badge · 08:02</small>
          </div>
          <strong>Présent</strong>
        </div>
        <div className="phone-sale">
          <span>
            <Icon kind="calendar" />
          </span>
          <div>
            <b>Congé envisagé</b>
            <small>3 jours de démo</small>
          </div>
          <strong>À préparer</strong>
        </div>
        <div className="phone-alert">
          <Icon kind="shield" />
          <div>
            <b>Vos informations, à votre niveau</b>
            <small>Maquette sans compte connecté</small>
          </div>
        </div>
        <div className="phone-bottom">
          <span>
            <Icon kind="grid" />
            Accueil
          </span>
          <span>
            <Icon kind="clock" />
            Pointages
          </span>
          <span>
            <Icon kind="calendar" />
            Congés
          </span>
        </div>
      </div>
    </div>
  );
}
