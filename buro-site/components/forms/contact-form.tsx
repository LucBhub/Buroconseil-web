"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  controlClass,
  fieldDescribedBy,
} from "@/components/ui/field";
import {
  CONTACT_SUBJECTS,
  buildContactBody,
  buildContactMailto,
  emptyContactValues,
  hasContactErrors,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactSubject,
  type ContactValues,
} from "@/lib/validation";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLAnchorElement>(null);
  const prefilled = useRef(false);
  const [values, setValues] = useState<ContactValues>(emptyContactValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [mailto, setMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const errorCount = Object.keys(errors).length;

  useEffect(() => {
    if (prefilled.current) {
      return;
    }
    prefilled.current = true;
    const params = new URLSearchParams(window.location.search);
    const sujet = params.get("sujet");
    const message = params.get("message");
    const sujetValide = CONTACT_SUBJECTS.includes(sujet as ContactSubject)
      ? (sujet as ContactSubject)
      : null;

    if (!sujetValide && !message) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setValues((previous) => ({
        ...previous,
        subject: sujetValide ?? previous.subject,
        message: message ? message.slice(0, 1500) : previous.message,
      }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!hasContactErrors(errors)) {
      return;
    }
    const firstInvalid =
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    firstInvalid?.focus();
  }, [errors]);

  useEffect(() => {
    if (mailto) {
      successRef.current?.focus();
    }
  }, [mailto]);

  function update<K extends ContactField>(field: K, value: ContactValues[K]) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }
      const next = { ...previous };
      delete next[field];
      return next;
    });
    setMailto(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (hasContactErrors(nextErrors)) {
      setMailto(null);
      return;
    }

    setMailto(buildContactMailto(values));
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="champs">
        <Field
          id="name"
          label="Nom et prénom"
          required
          error={errors.name}
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={fieldDescribedBy("name", undefined, errors.name)}
            className={controlClass}
          />
        </Field>

        <Field id="company" label="Société">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            className={controlClass}
          />
        </Field>

        <Field id="email" label="E-mail" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={fieldDescribedBy("email", undefined, errors.email)}
            className={controlClass}
          />
        </Field>

        <Field
          id="phone"
          label="Téléphone"
          hint="Pour vous rappeler plus vite."
          error={errors.phone}
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={fieldDescribedBy(
              "phone",
              "Pour vous rappeler plus vite.",
              errors.phone,
            )}
            className={controlClass}
          />
        </Field>

        <Field id="subject" label="Sujet" required error={errors.subject} className="champ-large">
          <select
            id="subject"
            name="subject"
            value={values.subject}
            onChange={(event) => update("subject", event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={fieldDescribedBy(
              "subject",
              undefined,
              errors.subject,
            )}
            className={controlClass}
          >
            <option value="">Choisir un sujet</option>
            {CONTACT_SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="message"
          label="Message"
          required
          hint="Le matériel, la panne, le volume, le budget : ce que vous avez sous la main."
          error={errors.message}
          className="champ-large"
        >
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={1500}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={fieldDescribedBy(
              "message",
              "Le matériel, la panne, le volume, le budget : ce que vous avez sous la main.",
              errors.message,
            )}
            className={controlClass}
          />
        </Field>
      </div>

      <div className="consentement">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={fieldDescribedBy("consent", undefined, errors.consent)}
        />
        <label htmlFor="consent">
          J&apos;accepte que mon message soit préparé dans mon logiciel de
          messagerie. Aucune donnée n&apos;est envoyée à un serveur.
        </label>
      </div>
      {errors.consent ? (
        <p id="consent-error" className="champ-erreur">
          {errors.consent}
        </p>
      ) : null}

      <Button type="submit">Préparer mon message</Button>
      <p className="formulaire-note">
        Démonstration locale : rien n&apos;est envoyé par le site.
      </p>

      <div aria-live="polite">
        {errorCount > 0 ? (
          <p className="erreurs-resume">
            Le formulaire contient {errorCount} champ
            {errorCount > 1 ? "s" : ""} à corriger. Le premier est sélectionné.
          </p>
        ) : null}

        {mailto ? (
          <div className="bon">
            <p>
              <strong>Votre message est prêt.</strong>
            </p>
            <p>
              Ouvrez-le dans votre messagerie pour l&apos;envoyer. Aucune donnée
              n&apos;a été transmise à un serveur.
            </p>
            <div className="bon-actions">
              <a ref={successRef} href={mailto} className="bouton bouton-buro">
                Ouvrir ma messagerie
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(buildContactBody(values));
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="copier"
              >
                {copied ? "Texte copié" : "Copier le texte"}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
