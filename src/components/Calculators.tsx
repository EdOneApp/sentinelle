"use client";
import { useState } from "react";
import { weekdays, workedMinutes } from "@/lib/attendance";
export function TimeCalculator() {
  const [start, setStart] = useState("08:00"),
    [end, setEnd] = useState("17:00"),
    [pause, setPause] = useState(60);
  let result = "",
    error = "";
  try {
    const m = workedMinutes(start, end, pause);
    result = Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0");
  } catch {
    error = "Vérifiez les horaires et la pause.";
  }
  return (
    <div className="calculator">
      <p className="eyebrow">UN REPÈRE DE DURÉE</p>
      <h3>Le temps, dans le détail.</h3>
      <div className="calc-fields">
        <label>
          Début
          <input
            aria-label="Début du créneau"
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>
        <label>
          Fin
          <input
            aria-label="Fin du créneau"
            type="time"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </label>
        <label>
          Pause (minutes)
          <input
            type="number"
            min={0}
            max={1440}
            step={1}
            value={pause}
            onChange={(e) => setPause(+e.target.value)}
          />
        </label>
      </div>
      <div className="calc-result" aria-live="polite">
        <span>Durée nette illustrative</span>
        <b>{error || result}</b>
      </div>
      <p className="fine">
        Si la fin précède le début, le créneau passe minuit. Calcul de durée
        uniquement, sans règles de paie ni majorations.
      </p>
    </div>
  );
}
export function LeaveDemo() {
  const [start, setStart] = useState("2026-12-01"),
    [end, setEnd] = useState("2026-12-03"),
    [done, setDone] = useState(false);
  let n = 0,
    error = "";
  try {
    n = weekdays(start, end);
    if (n === 0)
      error = "Cette période ne contient aucun jour du lundi au vendredi.";
    if (n > 10) error = "Le solde fictif de 10 jours est dépassé.";
  } catch {
    error = "Choisissez une période valide, de 366 jours maximum.";
  }
  return (
    <div className="calculator leave-demo">
      <p className="eyebrow">ESPACE EMPLOYÉ · SIMULATION</p>
      <h3>Préparer une absence.</h3>
      <p>Profil fictif : Awa K. · solde d’exemple : 10 jours.</p>
      <div className="calc-fields">
        <label>
          Premier jour
          <input
            type="date"
            aria-label="Premier jour d’absence"
            value={start}
            onChange={(e) => {
              setStart(e.target.value);
              setDone(false);
            }}
          />
        </label>
        <label>
          Dernier jour
          <input
            type="date"
            aria-label="Dernier jour d’absence"
            value={end}
            onChange={(e) => {
              setEnd(e.target.value);
              setDone(false);
            }}
          />
        </label>
      </div>
      <div className="calc-result" aria-live="polite">
        <span>Du lundi au vendredi, bornes incluses</span>
        <b>{error || n + " jour" + (n > 1 ? "s" : "")}</b>
      </div>
      <button
        className="button"
        disabled={!!error}
        onClick={() => setDone(true)}
      >
        Préparer cette demande fictive
      </button>
      {done && (
        <p className="success" role="status">
          Demande préparée localement pour {n} jours. Solde illustratif restant
          : {10 - n}. Aucun envoi à un service RH.
        </p>
      )}
      <p className="fine">
        Hypothèse pédagogique : lundi à vendredi, sans jours fériés. Ce calcul
        ne détermine aucun droit à congé ni solde réel.
      </p>
    </div>
  );
}
