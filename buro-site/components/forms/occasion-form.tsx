"use client";

import { useRef, useState, type FormEvent } from "react";

import { Field, controlClass } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

/**
 * Petite demande de disponibilité : le formulaire ne fait que préparer un
 * e-mail. Aucun prix, aucun stock, aucune garantie n'est promis ici.
 */
export function OccasionForm() {
  const [format, setFormat] = useState("A4");
  const [volume, setVolume] = useState("");
  const [budget, setBudget] = useState("");
  const [mailto, setMailto] = useState<string | null>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      "Bonjour,",
      "",
      "Je cherche un matériel d'occasion. Voici quelques précisions :",
      `- Format : ${format}`,
      `- Volume ou usage : ${volume.trim() || "(à préciser)"}`,
      `- Budget indicatif : ${budget.trim() || "(non précisé)"}`,
      "",
      "Merci de me dire ce qui passe à l'atelier et ce qui est disponible.",
      "",
      "Mes coordonnées :",
    ].join("\n");

    setMailto(
      `mailto:${site.email}?subject=${encodeURIComponent(
        "Disponibilités matériel d'occasion",
      )}&body=${encodeURIComponent(body)}`,
    );
    window.requestAnimationFrame(() => linkRef.current?.focus());
  }

  return (
    <form onSubmit={submit}>
      <div className="champs champs-une">
        <Field id="occasion-format" label="Format" required>
          <select
            id="occasion-format"
            value={format}
            onChange={(event) => setFormat(event.target.value)}
            className={controlClass}
          >
            <option value="A4">A4</option>
            <option value="A3">A3</option>
            <option value="A3 et A4">A3 et A4</option>
            <option value="Je ne sais pas">Je ne sais pas</option>
          </select>
        </Field>

        <Field
          id="occasion-volume"
          label="Volume ou usage"
          hint="Quelques pages par jour, un service partagé, un usage intensif…"
        >
          <input
            id="occasion-volume"
            type="text"
            value={volume}
            onChange={(event) => setVolume(event.target.value)}
            className={controlClass}
          />
        </Field>

        <Field
          id="occasion-budget"
          label="Budget indicatif"
          hint="Facultatif. Nous ne promettons ni prix ni disponibilité avant vérification."
        >
          <input
            id="occasion-budget"
            type="text"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className={controlClass}
          />
        </Field>
      </div>

      <Button type="submit">Préparer ma demande</Button>
      <p className="formulaire-note">Démonstration : rien n&apos;est envoyé par le site.</p>

      <div aria-live="polite">
        {mailto ? (
          <div className="bon">
            <p>
              <strong>Votre message est prêt.</strong>
            </p>
            <p>
              Ouvrez-le dans votre messagerie pour l&apos;envoyer. Les
              disponibilités seront confirmées après passage à l&apos;atelier.
            </p>
            <div className="bon-actions">
              <a ref={linkRef} href={mailto} className="bouton bouton-buro">
                Ouvrir ma messagerie
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
