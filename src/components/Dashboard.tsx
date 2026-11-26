"use client";
import { useState } from "react";
import { employees, events } from "@/data/content";
import { normalize, summary } from "@/lib/attendance";
import Icon from "./Icon";
export default function Dashboard({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState("Présences"),
    [site, setSite] = useState("Tous les sites"),
    [query, setQuery] = useState("");
  const stats = summary(employees);
  const filtered = employees.filter(
    (e) =>
      (site === "Tous les sites" || site === e.site) &&
      normalize(e.name + " " + e.role).includes(normalize(query)),
  );
  return (
    <div className={"dashboard " + (compact ? "compact-dashboard" : "")}>
      <aside className="dash-sidebar">
        <b className="dash-brand">
          <Icon kind="shield" />
          sentinelle.
        </b>
        <span className="dash-workspace">
          AKWABA SERVICES<small>Organisation fictive</small>
        </span>
        <small className="dash-label">ESPACE RH</small>
        {["Présences", "Planning", "Absences", "Bornes"].map((t, i) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            <Icon kind={["people", "calendar", "clock", "terminal"][i]} />
            {t}
          </button>
        ))}
        <div className="dash-user">
          <span>AD</span>
          <div>
            Aminata D.<small>Profil RH fictif</small>
          </div>
        </div>
      </aside>
      <div className="dash-main">
        <div className="dash-top">
          <span>
            Mon organisation <span className="crumb">/ {tab}</span>
          </span>
          <span className="demo-pill">SIMULATION</span>
        </div>
        <div className="dash-greeting">
          <div>
            <p>LE RYTHME DE VOTRE ORGANISATION</p>
            <h3>
              {tab === "Présences"
                ? "Une vue claire de vos équipes."
                : tab === "Planning"
                  ? "Des horaires, un même rythme."
                  : tab === "Absences"
                    ? "Préparer les relais."
                    : "Un repère pour chaque site."}
            </h3>
          </div>
          <span className="date-chip">26 NOV. · EXEMPLE</span>
        </div>
        <div className="kpis">
          <div>
            <span>
              <Icon kind="people" />
              Sur site
            </span>
            <b>
              {stats.present}
              <small>/ {stats.total} profils</small>
            </b>
            <small>Dont {stats.late} arrivée tardive fictive</small>
          </div>
          <div>
            <span>
              <Icon kind="clock" />
              Attendus
            </span>
            <b>{stats.absent}</b>
            <small>Absents dans cet exemple</small>
          </div>
          <div>
            <span>
              <Icon kind="calendar" />
              En congé
            </span>
            <b>{stats.leave}</b>
            <small>Absence illustrative</small>
          </div>
        </div>
        {tab === "Présences" ? (
          <div className="dash-body">
            <div className="dash-card roster-card">
              <div className="card-heading">
                <h4>Les équipes, maintenant</h4>
                <span>JEU DE DÉMO</span>
              </div>
              <div className="roster-filters">
                <label className="dash-search">
                  <Icon kind="search" />
                  <input
                    aria-label="Rechercher un profil fictif"
                    placeholder="Nom ou service…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <label className="site-select">
                  <span>Site</span>
                  <select
                    aria-label="Filtrer les présences par site"
                    value={site}
                    onChange={(e) => setSite(e.target.value)}
                  >
                    {["Tous les sites", "Plateau", "Cocody", "Yopougon"].map(
                      (s) => (
                        <option key={s}>{s}</option>
                      ),
                    )}
                  </select>
                </label>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Collaborateur fictif</th>
                      <th>Site</th>
                      <th>Arrivée</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((e) => (
                      <tr key={e.id}>
                        <td>
                          <span className="avatar">{e.initials}</span>
                          <div>
                            <b>{e.name}</b>
                            <small>{e.role}</small>
                          </div>
                        </td>
                        <td>{e.site}</td>
                        <td>{e.time}</td>
                        <td>
                          <span
                            className={
                              "status " +
                              (e.status === "Retard"
                                ? "warning"
                                : e.status === "Absent"
                                  ? "absent"
                                  : e.status === "Congé"
                                    ? "leave"
                                    : "")
                            }
                          >
                            {e.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!filtered.length && (
                <p className="empty">Aucun profil fictif pour ces filtres.</p>
              )}
            </div>
            <div className="dash-card event-card">
              <div className="card-heading">
                <h4>Le fil des passages</h4>
                <span className="simulation-dot" />
              </div>
              {events.map((e) => (
                <div className="event-line" key={e.id}>
                  <span className="event-time">{e.time}</span>
                  <div>
                    <b>{e.name}</b>
                    <small>
                      {e.site} · {e.method}
                    </small>
                  </div>
                  <Icon kind="check" />
                </div>
              ))}
              <div className="event-summary">
                <span>3</span>
                <p>
                  sites illustrés
                  <br />
                  <b>un même tableau de bord</b>
                </p>
              </div>
              <p className="event-note">
                Flux archivé fictif, sans données en direct.
              </p>
            </div>
          </div>
        ) : tab === "Planning" ? (
          <div className="dash-card">
            <div className="card-heading">
              <h4>Une semaine de démonstration</h4>
              <span>HORAIRES FICTIFS</span>
            </div>
            <div className="planning-grid">
              {["Lun. 23", "Mar. 24", "Mer. 25", "Jeu. 26", "Ven. 27"].map(
                (d, i) => (
                  <div key={d}>
                    <b>{d}</b>
                    <span className={"shift " + (i === 3 ? "today" : "")}>
                      Équipe journée<small>08:00 — 17:00</small>
                    </span>
                    <span className="shift night">
                      Équipe relais<small>14:00 — 22:00</small>
                    </span>
                    <p>Organisation à confirmer</p>
                  </div>
                ),
              )}
            </div>
          </div>
        ) : tab === "Absences" ? (
          <div className="dash-card">
            <div className="card-heading">
              <h4>Calendrier des absences</h4>
              <span>EXEMPLES, SANS VALIDATION RÉELLE</span>
            </div>
            <div className="absence-row">
              <span className="avatar">FA</span>
              <div>
                <b>Fatou A.</b>
                <small>26 novembre · journée fictive</small>
              </div>
              <span className="status leave">Congé</span>
            </div>
            <div className="absence-row">
              <span className="avatar">AK</span>
              <div>
                <b>Awa K.</b>
                <small>1–3 décembre · exemple de demande</small>
              </div>
              <span className="status warning">À examiner · démo</span>
            </div>
            <p className="empty">
              Les validations hiérarchiques ne sont pas connectées sur ce site.
            </p>
          </div>
        ) : (
          <div className="terminal-cards">
            {["Plateau", "Cocody", "Yopougon"].map((s, i) => (
              <div key={s}>
                <Icon kind="terminal" />
                <h4>{s}</h4>
                <p>Borne {["A", "B", "C"][i]} · fictive</p>
                <span className={"status " + (i === 2 ? "warning" : "")}>
                  {i === 2 ? "Hors ligne · exemple" : "En ligne · exemple"}
                </span>
                <small>Aucun appareil réel connecté</small>
              </div>
            ))}
          </div>
        )}
        <p className="dash-disclaimer">
          8 profils fictifs · indicateurs de l’ensemble du jeu de démo · aucun
          suivi de salarié réel
        </p>
      </div>
    </div>
  );
}
