"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { Coupe, type Zone } from "@/components/diagnostic/coupe";
import type { DiagnosticOption, DiagnosticPiece } from "@/content/diagnostic";
import { phoneHref, site } from "@/content/site";
import {
  answerDiagnostic,
  getCurrentNode,
  getDiagnosticAnswers,
  getDiagnosticPieces,
  initialDiagnosticState,
  isOutcome,
  previousDiagnosticState,
  type DiagnosticState,
} from "@/lib/diagnostic-engine";
import { ROUTES } from "@/lib/routes";

/* --------------------------------------------------------------------------
   Présentation seulement : quelles pièces du dessin s'allument.
   Table issue de design/pages/accueil.md §3. Le contenu typé n'en connaît que
   sept ; les autres cas retombent sur ses pièces (voir PIECE_VERS_ZONE).
   -------------------------------------------------------------------------- */

const ZONES: Partial<Record<string, readonly Zone[]>> = {
  "symptome:bourrage": ["cassette", "pickup", "regist", "fuser"],
  "symptome:traces": ["glass", "drum", "fuser"],
  "symptome:pale": ["toner", "drum", "laser"],
  "symptome:entrainement": ["pickup", "cassette"],
  "symptome:reseau": ["net"],
  "bourrage-cas:depart": ["cassette", "pickup"],
  "bourrage-cas:milieu": ["regist", "drum"],
  "bourrage-cas:sortie": ["fuser", "exit"],
  "traces-cas:chargeur": ["glass", "adf"],
  "traces-cas:partout": ["drum", "toner", "fuser"],
  "traces-cas:verticales": ["glass", "drum"],
  "pale-cas:progressive": ["toner", "drum"],
  "pale-cas:cartouche": ["toner"],
  "pale-cas:partie": ["laser", "drum"],
  "entrainement-cas:aucune": ["pickup", "cassette"],
  "entrainement-cas:plusieurs": ["pickup"],
  "entrainement-cas:bruit": ["pickup", "regist", "fuser"],
  "conso-article:papier": ["cassette"],
};

const PIECE_VERS_ZONE: Record<DiagnosticPiece, Zone> = {
  chargeur: "adf",
  vitre: "glass",
  reseau: "net",
  toner: "toner",
  tambour: "drum",
  four: "fuser",
  sortie: "exit",
};

/** Toucher une pièce ouvre le symptôme le plus fréquent pour elle. */
const ZONE_VERS_SYMPTOME: Record<Zone, string> = {
  adf: "bourrage",
  glass: "traces",
  laser: "pale",
  toner: "pale",
  drum: "traces",
  fuser: "bourrage",
  exit: "bourrage",
  regist: "bourrage",
  pickup: "entrainement",
  cassette: "entrainement",
  net: "reseau",
};

/** La famille de couleurs de chaque besoin (design/color-relief.md). */
const METIERS: Record<string, string> = {
  reparer: "reparation",
  imprimer: "impression",
  equiper: "mobilier",
  consommables: "fournitures",
  conso: "fournitures",
};

const choisirBesoin = (besoin: string) => answerDiagnostic(initialDiagnosticState, besoin);

const DEPART = choisirBesoin("reparer");

const BESOINS = (() => {
  const premier = getCurrentNode(initialDiagnosticState);
  return isOutcome(premier) ? [] : premier.options;
})();

function zonesVisees(state: DiagnosticState): readonly Zone[] {
  const derniere = state.path.at(-1);
  if (!derniere || derniere === "besoin") {
    return [];
  }
  const reponse = state.answers[derniere]!;
  const exactes =
    ZONES[`${derniere}:${reponse}`] ??
    // dans la suite d'un parcours, la réponse précise précédente reste lisible
    (derniere === "conso-mode"
      ? ZONES[`conso-article:${state.answers["conso-article"]}`]
      : undefined);
  return exactes ?? getDiagnosticPieces(state).map((piece) => PIECE_VERS_ZONE[piece]);
}

type DiagnosticAppProps = {
  /** Niveau des titres de question : 3 sur l'accueil, 2 sur /diagnostic. */
  readonly niveau?: 2 | 3;
};

/**
 * Module de diagnostic, le même sur l'accueil et sur /diagnostic. L'état vit
 * dans le moteur typé (lib/diagnostic-engine) : ce composant ne fait que le
 * mettre en scène.
 */
export function DiagnosticApp({ niveau = 3 }: DiagnosticAppProps) {
  const [state, setState] = useState<DiagnosticState>(DEPART);
  const [annonce, setAnnonce] = useState("");
  const [modele, setModele] = useState("");
  const titreRef = useRef<HTMLHeadingElement>(null);
  const bonRef = useRef<HTMLDivElement>(null);
  const suivreFocus = useRef(false);
  const champId = useId();
  const Titre = niveau === 2 ? "h2" : "h3";

  const node = getCurrentNode(state);
  const question = isOutcome(node) ? null : node;
  const outcome = isOutcome(node) ? node : null;
  const besoin = state.answers["besoin"] ?? "reparer";
  const reparer = besoin === "reparer";
  const reponses = getDiagnosticAnswers(state).slice(1);
  const visees = zonesVisees(state);

  function aller(next: DiagnosticState, focus = true) {
    suivreFocus.current = focus;
    setModele("");
    setState(next);
    const suivant = getCurrentNode(next);
    setAnnonce(
      isOutcome(suivant) ? `Résultat prêt : ${suivant.title}.` : suivant.question,
    );
  }

  useEffect(() => {
    const demande = new URLSearchParams(window.location.search).get("besoin");
    if (!demande || !BESOINS.some((item) => item.id === demande)) {
      return;
    }
    const frame = window.requestAnimationFrame(() => setState(choisirBesoin(demande)));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Le focus suit la question, puis le bon, uniquement après un geste.
  useEffect(() => {
    if (!suivreFocus.current) {
      return;
    }
    suivreFocus.current = false;
    const bon = bonRef.current;
    if (bon) {
      bon.focus({ preventScroll: true });
      const haut = bon.getBoundingClientRect().top;
      if (haut < 72 || haut > window.innerHeight * 0.55) {
        bon.scrollIntoView({ block: "start" });
      }
      return;
    }
    titreRef.current?.focus({ preventScroll: true });
  }, [state]);

  function repondre(option: DiagnosticOption) {
    aller(answerDiagnostic(state, option.id));
  }

  function piece(zone: Zone) {
    aller(answerDiagnostic(DEPART, ZONE_VERS_SYMPTOME[zone]));
  }

  const peutRevenir = state.path.length > 1;

  function revenir() {
    aller(previousDiagnosticState(state));
  }

  function recommencer() {
    aller(choisirBesoin(besoin));
  }

  const labels = reponses.map((item) => item.label);
  const mailto = outcome
    ? `mailto:${site.email}?subject=${encodeURIComponent(
        `${reparer ? "Pré-diagnostic" : "Demande"} : ${outcome.title}`,
      )}&body=${encodeURIComponent(
        [
          "Bonjour,",
          "",
          `Besoin : ${BESOINS.find((item) => item.id === besoin)?.label ?? besoin}`,
          ...labels.map((label) => `- ${label}`),
          `Piste indiquée : ${outcome.advice}`,
          "",
          `${besoin === "equiper" ? "Détail" : "Marque et modèle"} : ${modele.trim() || "(à préciser)"}`,
          "",
          "Mes coordonnées :",
        ].join("\n"),
      )}`
    : "";

  return (
    <div className="module" data-metier={METIERS[besoin]}>
      <div className="modes" role="group" aria-label="Que cherchez-vous ?">
        {BESOINS.map((item) => (
          <button
            key={item.id}
            type="button"
            data-metier={METIERS[item.id]}
            aria-pressed={item.id === besoin}
            onClick={() => aller(choisirBesoin(item.id), false)}
          >
            {item.id === "imprimer" ? "Imprimer ou scanner" : item.label}
          </button>
        ))}
      </div>

      <div className="poste">
        {question ? (
          <div className="questions">
            {peutRevenir ? (
              <p className="fil">
                {labels.map((label) => (
                  <span key={label} className="fil-etiquette">
                    {label}
                  </span>
                ))}
                <button type="button" onClick={revenir}>
                  Retour
                </button>
              </p>
            ) : null}
            <Titre ref={titreRef} tabIndex={-1} className="question-titre">
              {question.question}
            </Titre>
            {/* le schéma n'est pas « à droite » en mobile : cette aide-là est omise */}
            {question.hint && question.id !== "symptome" ? (
              <p className="question-aide">{question.hint}</p>
            ) : null}
            <ul className="choix">
              {question.options.map((option) => (
                <li key={`${question.id}-${option.id}`}>
                  <button type="button" onClick={() => repondre(option)}>
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {outcome ? (
          <div className="liasse" data-metier={outcome.serviceSlug}>
          <div ref={bonRef} tabIndex={-1} className="ticket" aria-labelledby={`${champId}-titre`} role="group">
            <div className="ticket-tete">
              <span>{reparer ? "Bon de pré-diagnostic" : "Votre demande"}</span>
              <div>
                {peutRevenir ? (
                  <button type="button" onClick={revenir}>
                    Retour
                  </button>
                ) : null}
                <button type="button" onClick={recommencer}>
                  Recommencer
                </button>
              </div>
            </div>
            <Titre id={`${champId}-titre`} className="ticket-titre">
              {outcome.title}
            </Titre>
            <p className="ticket-avis">{outcome.advice}</p>
            <dl>
              <dt>{reparer ? "Symptôme" : "Vos réponses"}</dt>
              <dd>{labels.join(". ")}.</dd>
              <dt>{reparer ? "Sans risque, vous pouvez" : "À préparer"}</dt>
              <dd>
                <ul>
                  {outcome.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </dd>
              {outcome.atelier ? (
                <>
                  <dt>À l&apos;atelier, nous vérifions</dt>
                  <dd>{outcome.atelier}</dd>
                </>
              ) : null}
            </dl>

            <label htmlFor={champId}>
              {besoin === "equiper"
                ? "Un détail à ajouter"
                : "Marque et modèle, si vous les connaissez"}
            </label>
            <input
              id={champId}
              autoComplete="off"
              value={modele}
              onChange={(event) => setModele(event.target.value)}
              placeholder={
                besoin === "equiper"
                  ? "Surface, délai, contraintes"
                  : "Inscrits sur la façade ou à l'arrière"
              }
            />
            <div className="ticket-actions">
              <a className="bouton bouton-buro" href={phoneHref}>
                Appeler le {site.phoneDisplay}
              </a>
              <a className="bouton bouton-trait" href={mailto}>
                Préparer mon e-mail
              </a>
            </div>
            <p className="ticket-note">
              C&apos;est une piste, pas un verdict. Rien n&apos;est envoyé depuis
              cette page : l&apos;e-mail s&apos;ouvre dans votre messagerie et
              vous décidez de l&apos;expédier.
            </p>
            <Link className="lien" href={ROUTES.service(outcome.serviceSlug)}>
              Voir le service concerné
            </Link>
          </div>
          </div>
        ) : null}

        <Coupe visees={visees} onPiece={piece} panne={reparer} bon={outcome !== null} />
      </div>

      <noscript>
        <p className="module-noscript">
          Le diagnostic demande JavaScript. Appelez le {site.phoneDisplay}.
        </p>
      </noscript>

      <p className="sr-only" aria-live="polite">
        {annonce}
      </p>
    </div>
  );
}
