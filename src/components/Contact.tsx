"use client";
import { useState } from "react";
export default function Contact() {
  const [name, setName] = useState(""),
    [company, setCompany] = useState(""),
    [need, setNeed] = useState("Présences et pointage"),
    [message, setMessage] = useState("");
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(
          "https://wa.me/2250748733365?text=" +
            encodeURIComponent(
              "Bonjour Daniel, je suis " +
                name +
                ", organisation : " +
                company +
                ". Projet Sentinelle RH : " +
                need +
                ". " +
                message,
            ),
          "_blank",
          "noopener,noreferrer",
        );
      }}
    >
      <div className="form-row">
        <label>
          Votre nom
          <input
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Votre organisation
          <input
            autoComplete="organization"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>
      <label>
        Votre priorité
        <select value={need} onChange={(e) => setNeed(e.target.value)}>
          <option>Présences et pointage</option>
          <option>Horaires et absences</option>
          <option>Bornes et multi-sites</option>
          <option>Un système RH sur mesure</option>
        </select>
      </label>
      <label>
        Votre besoin
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <button className="button">Préparer mon message WhatsApp</button>
      <p className="fine">
        Aucun dossier employé ni document personnel n’est demandé. Le message
        s’ouvre dans WhatsApp ; vous choisissez de l’envoyer.
      </p>
    </form>
  );
}
