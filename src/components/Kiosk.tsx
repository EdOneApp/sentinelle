"use client";
import { useState } from "react";
import Icon from "./Icon";
export default function Kiosk({
  interactive = false,
}: {
  interactive?: boolean;
}) {
  const [method, setMethod] = useState("Badge"),
    [person, setPerson] = useState("Mariam D."),
    [seen, setSeen] = useState<string[]>([]),
    [message, setMessage] = useState("");
  const methods = ["Badge", "QR", "Visage"];
  return (
    <div className="kiosk">
      <div className="kiosk-top">
        <span>
          <Icon kind="shield" />
          sentinelle.
        </span>
        <span>BORNE DE DÉMO</span>
      </div>
      <div className="kiosk-clock">
        08<span>:</span>15<small>JEUDI 26 NOVEMBRE · EXEMPLE</small>
      </div>
      <h3>
        Bonjour.
        <br />
        La journée commence ici.
      </h3>
      <div className="scan-zone">
        <span className="corner c1" />
        <span className="corner c2" />
        <span className="corner c3" />
        <span className="corner c4" />
        <Icon
          kind={method === "Badge" ? "badge" : method === "QR" ? "qr" : "face"}
        />
        <p>
          {method === "Badge"
            ? "Votre badge, votre repère."
            : method === "QR"
              ? "Un passage, un repère."
              : "Une méthode à cadrer."}
        </p>
        <small>
          {method === "QR"
            ? "Schéma QR non utilisable"
            : method === "Visage"
              ? "Aucune caméra activée"
              : "Aucun lecteur connecté"}
        </small>
        <div className="scan-line" />
      </div>
      {interactive ? (
        <>
          <div className="method-switch">
            {methods.map((m) => (
              <button
                key={m}
                aria-pressed={method === m}
                onClick={() => {
                  setMethod(m);
                  setMessage("");
                }}
              >
                {m}
              </button>
            ))}
          </div>
          <label className="kiosk-person">
            Profil fictif
            <select
              value={person}
              onChange={(e) => {
                setPerson(e.target.value);
                setMessage("");
              }}
            >
              <option>Mariam D.</option>
              <option>Kouamé S.</option>
            </select>
          </label>
          <button
            className="button mint"
            onClick={() => {
              if (seen.includes(person))
                setMessage(
                  person + " a déjà une entrée dans cette simulation.",
                );
              else {
                setSeen([...seen, person]);
                setMessage(
                  "Entrée simulée pour " +
                    person +
                    " via " +
                    method +
                    ". Aucun pointage réel transmis.",
                );
              }
            }}
          >
            Simuler une entrée
          </button>
          {message && (
            <p className="kiosk-message" role="status">
              {message}
            </p>
          )}
        </>
      ) : (
        <div className="kiosk-methods">
          {methods.map((m, i) => (
            <span key={m}>
              <Icon kind={["badge", "qr", "face"][i]} />
              {m}
            </span>
          ))}
        </div>
      )}
      <p className="kiosk-footer">
        Interface illustrative · sans capture biométrique
      </p>
    </div>
  );
}
