import type { ServiceSlug } from "@/lib/routes";

/** Les sept pièces que le schéma de la page /diagnostic peut allumer. */
export const DIAGNOSTIC_PIECES = [
  "chargeur",
  "vitre",
  "reseau",
  "toner",
  "tambour",
  "four",
  "sortie",
] as const;

export type DiagnosticPiece = (typeof DIAGNOSTIC_PIECES)[number];

export type DiagnosticOption = {
  readonly id: string;
  readonly label: string;
  readonly next: string;
  /** Pièces du schéma concernées par cette réponse. */
  readonly pieces?: readonly DiagnosticPiece[];
};

export type DiagnosticQuestion = {
  readonly kind: "question";
  readonly id: string;
  readonly step: number;
  readonly question: string;
  readonly hint?: string;
  readonly options: readonly DiagnosticOption[];
  /**
   * Conservé pour les arbres qui convergent vers un résultat calculé.
   * L'arbre actuel utilise des liens directs.
   */
  readonly resolveOutcome?: {
    readonly fromQuestion: string;
    readonly prefix: string;
  };
};

export type DiagnosticOutcome = {
  readonly kind: "outcome";
  readonly id: string;
  readonly title: string;
  readonly advice: string;
  /** Gestes sans risque, à faire avant l'appel ou le passage à l'atelier. */
  readonly actions: readonly string[];
  /** Ce que l'atelier vérifiera. */
  readonly atelier?: string;
  readonly serviceSlug: ServiceSlug;
  readonly pieces?: readonly DiagnosticPiece[];
};

export type DiagnosticNode = DiagnosticQuestion | DiagnosticOutcome;

export const diagnosticIntro = {
  eyebrow: "Diagnostic",
  title: "Dites-nous où ça coince.",
  text: "Quatre besoins, quelques questions, pas de jargon. Vous repartez avec une piste et un message prêt à envoyer à l'atelier.",
  totalSteps: 4,
  cta: "Préparer mon e-mail",
} as const;

/* --------------------------------------------------------------------------
   Réparer : 5 symptômes × 3 précisions = 15 chemins
   -------------------------------------------------------------------------- */

const symptomeOptions: readonly DiagnosticOption[] = [
  {
    id: "bourrage",
    label: "Bourrage papier",
    next: "bourrage-cas",
    pieces: ["four", "sortie"],
  },
  {
    id: "traces",
    label: "Lignes, taches ou traces",
    next: "traces-cas",
    pieces: ["vitre", "tambour", "four"],
  },
  {
    id: "pale",
    label: "Impressions trop pâles",
    next: "pale-cas",
    pieces: ["toner", "tambour"],
  },
  {
    id: "entrainement",
    label: "Le papier ne part pas",
    next: "entrainement-cas",
    pieces: ["sortie"],
  },
  {
    id: "reseau",
    label: "N'imprime plus depuis un ordinateur",
    next: "reseau-cas",
    pieces: ["reseau"],
  },
];

const bourrageCas: readonly DiagnosticOption[] = [
  {
    id: "depart",
    label: "Au départ, près du bac à papier",
    next: "reparation-bourrage-depart",
    pieces: ["sortie"],
  },
  {
    id: "milieu",
    label: "Au milieu, dans la machine",
    next: "reparation-bourrage-milieu",
    pieces: ["tambour", "four"],
  },
  {
    id: "sortie",
    label: "À la sortie, dans le four",
    next: "reparation-bourrage-sortie",
    pieces: ["four", "sortie"],
  },
];

const tracesCas: readonly DiagnosticOption[] = [
  {
    id: "chargeur",
    label: "Seulement en copie avec le chargeur",
    next: "reparation-traces-chargeur",
    pieces: ["chargeur", "vitre"],
  },
  {
    id: "partout",
    label: "En copie et en impression",
    next: "reparation-traces-partout",
    pieces: ["tambour", "toner", "four"],
  },
  {
    id: "verticales",
    label: "Une ligne verticale qui se répète",
    next: "reparation-traces-verticales",
    pieces: ["vitre", "tambour"],
  },
];

const paleCas: readonly DiagnosticOption[] = [
  {
    id: "progressive",
    label: "Petit à petit, depuis quelques semaines",
    next: "reparation-pale-progressive",
    pieces: ["toner", "tambour"],
  },
  {
    id: "cartouche",
    label: "Juste après un changement de cartouche",
    next: "reparation-pale-cartouche",
    pieces: ["toner"],
  },
  {
    id: "partie",
    label: "Sur une partie de la page seulement",
    next: "reparation-pale-partie",
    pieces: ["tambour", "four"],
  },
];

const entrainementCas: readonly DiagnosticOption[] = [
  {
    id: "aucune",
    label: "Aucune feuille n'est prise",
    next: "reparation-entrainement-aucune",
    pieces: ["sortie"],
  },
  {
    id: "plusieurs",
    label: "Plusieurs feuilles partent à la fois",
    next: "reparation-entrainement-plusieurs",
    pieces: ["sortie"],
  },
  {
    id: "bruit",
    label: "La machine force et fait du bruit",
    next: "reparation-entrainement-bruit",
    pieces: ["four", "sortie"],
  },
];

const reseauCas: readonly DiagnosticOption[] = [
  {
    id: "un-poste",
    label: "Un seul poste est concerné",
    next: "reparation-reseau-un-poste",
    pieces: ["reseau"],
  },
  {
    id: "tous",
    label: "Tous les postes sont concernés",
    next: "reparation-reseau-tous",
    pieces: ["reseau"],
  },
  {
    id: "intermittent",
    label: "C'est intermittent",
    next: "reparation-reseau-intermittent",
    pieces: ["reseau"],
  },
];

/* --------------------------------------------------------------------------
   Imprimer : 3 usages × 5 volumes = 15 chemins
   -------------------------------------------------------------------------- */

const usageOptions: readonly DiagnosticOption[] = [
  {
    id: "bureau",
    label: "Un bureau individuel",
    next: "impression-volume-bureau",
    pieces: ["sortie"],
  },
  {
    id: "service",
    label: "Un service qui partage la machine",
    next: "impression-volume-service",
    pieces: ["chargeur", "reseau"],
  },
  {
    id: "production",
    label: "Un usage intensif ou reprographie",
    next: "impression-volume-production",
    pieces: ["chargeur", "sortie", "reseau"],
  },
];

function volumeOptions(next: string): readonly DiagnosticOption[] {
  return [
    {
      id: "faible",
      label: "Quelques pages par jour",
      next,
      pieces: ["sortie"],
    },
    {
      id: "500",
      label: "Moins de 500 pages par mois",
      next,
      pieces: ["sortie"],
    },
    {
      id: "2000",
      label: "De 500 à 2 000 pages par mois",
      next,
      pieces: ["sortie", "toner"],
    },
    {
      id: "10000",
      label: "De 2 000 à 10 000 pages par mois",
      next,
      pieces: ["sortie", "toner", "tambour"],
    },
    {
      id: "plus",
      label: "Plus de 10 000 pages par mois",
      next,
      pieces: ["chargeur", "sortie", "tambour", "four"],
    },
  ];
}

/* --------------------------------------------------------------------------
   Équiper : 5 contextes × 4 configurations × 3 priorités = 60 chemins
   -------------------------------------------------------------------------- */

const contexteOptions: readonly DiagnosticOption[] = [
  { id: "tpe", label: "TPE ou PME", next: "equiper-configuration" },
  {
    id: "commerce",
    label: "Commerce ou profession libérale",
    next: "equiper-configuration",
  },
  {
    id: "ecole",
    label: "École, collectivité ou association",
    next: "equiper-configuration",
  },
  { id: "association", label: "Association", next: "equiper-configuration" },
  { id: "particulier", label: "Particulier", next: "equiper-configuration" },
];

const configurationOptions: readonly DiagnosticOption[] = [
  { id: "un", label: "Un seul poste", next: "equiper-priorite" },
  { id: "deux-cinq", label: "De 2 à 5 postes", next: "equiper-priorite" },
  { id: "six-vingt", label: "De 6 à 20 postes", next: "equiper-priorite" },
  { id: "plateau", label: "Un plateau complet", next: "equiper-priorite" },
];

const prioriteOptions: readonly DiagnosticOption[] = [
  {
    id: "informatique",
    label: "L'informatique et les postes",
    next: "equiper-informatique",
    pieces: ["reseau"],
  },
  {
    id: "mobilier",
    label: "Le mobilier et l'aménagement",
    next: "equiper-mobilier",
    pieces: [],
  },
  {
    id: "ensemble",
    label: "Les deux, avec l'impression",
    next: "equiper-ensemble",
    pieces: ["reseau", "sortie"],
  },
];

/* --------------------------------------------------------------------------
   Consommables : 5 articles × 3 modes = 15 chemins
   -------------------------------------------------------------------------- */

const articleOptions: readonly DiagnosticOption[] = [
  {
    id: "toner",
    label: "Un toner ou une cartouche",
    next: "conso-mode",
    pieces: ["toner"],
  },
  {
    id: "tambour",
    label: "Un tambour ou une pièce d'usure",
    next: "conso-mode",
    pieces: ["tambour"],
  },
  {
    id: "papier",
    label: "Du papier",
    next: "conso-mode",
    pieces: ["sortie"],
  },
  {
    id: "classement",
    label: "Du classement ou du petit matériel",
    next: "conso-mode",
    pieces: [],
  },
  {
    id: "autre",
    label: "Autre chose",
    next: "conso-mode",
    pieces: [],
  },
];

const consoModeOptions: readonly DiagnosticOption[] = [
  {
    id: "reference",
    label: "J'ai la référence exacte",
    next: "conso-reference",
    pieces: ["toner"],
  },
  {
    id: "etiquette",
    label: "J'ai une photo de l'étiquette",
    next: "conso-etiquette",
    pieces: ["toner"],
  },
  {
    id: "aide",
    label: "Je ne sais pas quoi prendre",
    next: "conso-aide",
    pieces: [],
  },
];

/* --------------------------------------------------------------------------
   Résultats
   -------------------------------------------------------------------------- */

const chaud =
  "Éteignez la machine avant d'ouvrir un capot. La zone du four reste brûlante plusieurs minutes.";

function reparation(
  id: string,
  title: string,
  advice: string,
  actions: readonly string[],
  atelier: string,
  pieces: readonly DiagnosticPiece[],
): DiagnosticOutcome {
  return {
    kind: "outcome",
    id,
    title,
    advice,
    actions,
    atelier,
    serviceSlug: "reparation",
    pieces,
  };
}

function impression(
  id: string,
  title: string,
  advice: string,
): DiagnosticOutcome {
  return {
    kind: "outcome",
    id,
    title,
    advice,
    actions: [
      "Notez le volume et les formats réellement imprimés",
      "Précisez couleur ou noir et blanc, recto-verso et finitions",
      "Nous vérifions le coût à la page avant toute proposition",
    ],
    serviceSlug: "impression",
    pieces: ["sortie", "toner"],
  };
}

function equiper(
  id: string,
  title: string,
  advice: string,
  pieces: readonly DiagnosticPiece[],
): DiagnosticOutcome {
  return {
    kind: "outcome",
    id,
    title,
    advice,
    actions: [
      "Mesurez la pièce et notez les contraintes d'accès",
      "Listez le matériel à conserver et celui à remplacer",
      "Nous pouvons équiper par phases, sans tout changer d'un coup",
    ],
    serviceSlug: "mobilier",
    pieces,
  };
}

function consommables(
  id: string,
  title: string,
  advice: string,
  pieces: readonly DiagnosticPiece[],
): DiagnosticOutcome {
  return {
    kind: "outcome",
    id,
    title,
    advice,
    actions: [
      "Notez la marque et le modèle de la machine",
      "Gardez l'ancienne cartouche ou photographiez son étiquette",
      "Appelez-nous : nous vérifions la référence et le stock",
    ],
    serviceSlug: "fournitures",
    pieces,
  };
}

const reparationOutcomes: readonly DiagnosticOutcome[] = [
  reparation(
    "reparation-bourrage-depart",
    "Un bourrage au départ du bac",
    "La feuille est mal engagée ou les galets d'entraînement patinent. C'est souvent réparable sans changer la machine.",
    [
      "Retirez la ramette, aérez-la et remettez-la sous le repère de remplissage.",
      "Réglez les guides du bac contre le papier.",
      "Tirez la feuille coincée dans le sens normal d'avancée, sans la déchirer.",
    ],
    "L'usure des galets d'entraînement et l'état du bac.",
    ["sortie"],
  ),
  reparation(
    "reparation-bourrage-milieu",
    "Un bourrage au milieu du chemin papier",
    "Un fragment de papier ou un galet de calage peut bloquer le passage. Ouvrez uniquement les capots prévus par la notice.",
    [
      "Ouvrez les capots indiqués par la notice, un par un.",
      "Retirez les fragments visibles sans toucher le tambour.",
      "Ne forcez jamais une feuille : notez où elle bloque.",
    ],
    "Les galets de calage, les capteurs et les fragments restés à l'intérieur.",
    ["tambour", "four"],
  ),
  reparation(
    "reparation-bourrage-sortie",
    "Un bourrage à la sortie, près du four",
    "Le four ou les galets de sortie sont souvent en cause. La zone est chaude : laissez refroidir avant toute manipulation.",
    [
      chaud,
      "N'utilisez aucun objet métallique pour dégager la feuille.",
      "Attendez le refroidissement complet avant de refermer le capot.",
    ],
    "Le four, ses rouleaux et les doigts de détachement.",
    ["four", "sortie"],
  ),
  reparation(
    "reparation-traces-chargeur",
    "Des traces uniquement en copie avec le chargeur",
    "La petite vitre de lecture, à côté de la grande, est probablement salie. Un nettoyage doux suffit souvent.",
    [
      "Essuyez la bande de verre étroite avec un chiffon doux et sec.",
      "Vérifiez qu'il n'y a ni colle ni correcteur sur les originaux.",
      "Refaites une copie de test avec le chargeur.",
    ],
    "La vitre, le miroir et la lampe de numérisation.",
    ["chargeur", "vitre"],
  ),
  reparation(
    "reparation-traces-partout",
    "Des traces en copie et en impression",
    "Le tambour, le toner ou le four peuvent laisser des marques. L'espacement des taches aide à identifier la pièce.",
    [
      "Imprimez trois pages et gardez-les : l'espacement des taches nous renseigne.",
      "Vérifiez qu'aucune cartouche ne fuit, sans la secouer fort.",
      "Ne nettoyez pas le tambour avec un produit ménager.",
    ],
    "L'état du tambour, du toner et des rouleaux du four.",
    ["tambour", "toner", "four"],
  ),
  reparation(
    "reparation-traces-verticales",
    "Une ligne verticale qui se répète",
    "Une poussière sur la vitre ou un défaut du tambour peut créer une ligne nette. La position de la ligne oriente le diagnostic.",
    [
      "Nettoyez la grande vitre avec un chiffon doux.",
      "Notez si la ligne apparaît en copie, en impression, ou les deux.",
      "Gardez une page témoin pour l'atelier.",
    ],
    "La vitre, le tambour et le bloc de transfert.",
    ["vitre", "tambour"],
  ),
  reparation(
    "reparation-pale-progressive",
    "Des impressions qui pâlissent progressivement",
    "Le toner arrive souvent en fin de vie. La pâleur peut aussi venir du tambour si elle persiste après remplacement.",
    [
      "Relevez le niveau de toner affiché à l'écran.",
      "Notez la référence de la cartouche en place.",
      "Sortez la cartouche et remettez-la jusqu'au déclic, sans forcer.",
    ],
    "La cartouche, puis le tambour si la pâleur persiste.",
    ["toner", "tambour"],
  ),
  reparation(
    "reparation-pale-cartouche",
    "Des impressions pâles après un changement de cartouche",
    "La cartouche est peut-être mal engagée, ou sa référence n'est pas adaptée à la machine.",
    [
      "Retirez puis remettez la cartouche jusqu'au déclic.",
      "Vérifiez que les protections de transport ont été retirées.",
      "Contrôlez la référence sur l'étiquette de la machine.",
    ],
    "La référence exacte de la cartouche pour votre modèle.",
    ["toner"],
  ),
  reparation(
    "reparation-pale-partie",
    "Une partie de la page seulement est pâle",
    "Le papier humide, le bloc d'écriture ou le transfert peuvent produire ce défaut. Une page témoin est précieuse.",
    [
      "Essayez une ramette de papier neuve et sèche.",
      "Imprimez une page de test et gardez-la.",
      "Ne démontez pas le bloc d'écriture vous-même.",
    ],
    "Le bloc d'écriture, le tambour et le transfert.",
    ["tambour", "four"],
  ),
  reparation(
    "reparation-entrainement-aucune",
    "La machine ne prend aucune feuille",
    "Le galet d'entraînement est peut-être lisse, ou le bac mal fermé. Vérifiez d'abord le chargement.",
    [
      "Refermez le bac à fond jusqu'au déclic.",
      "Vérifiez que le format réglé correspond au papier.",
      "Aérez la ramette avant de la remettre.",
    ],
    "Le galet d'entraînement et le capteur de présence du bac.",
    ["sortie"],
  ),
  reparation(
    "reparation-entrainement-plusieurs",
    "Plusieurs feuilles partent à la fois",
    "Les feuilles collent entre elles ou le tampon de séparation est usé.",
    [
      "Aérez la ramette avant de la poser.",
      "Restez sous le repère de remplissage du bac.",
      "Vérifiez que le papier n'a pas pris l'humidité.",
    ],
    "Le tampon de séparation et l'état du papier.",
    ["sortie"],
  ),
  reparation(
    "reparation-entrainement-bruit",
    "La machine force et fait du bruit",
    "Un obstacle ou une pièce d'usure peut faire forcer l'entraînement. Arrêtez la machine si le bruit est inhabituel.",
    [
      "Arrêtez l'impression et coupez la machine.",
      "Vérifiez qu'aucun objet n'est tombé dans le bac.",
      "Ne démontez pas les rouleaux du four.",
    ],
    "Les rouleaux d'entraînement, le four et les engrenages accessibles.",
    ["four", "sortie"],
  ),
  reparation(
    "reparation-reseau-un-poste",
    "Un seul poste n'imprime plus",
    "Le pilote, la file d'attente ou le port d'impression de ce poste sont les premiers suspects.",
    [
      "Redémarrez le poste concerné.",
      "Videz la file d'attente d'impression.",
      "Vérifiez que le poste est sur le même réseau que la machine.",
    ],
    "Le pilote et le port d'impression du poste.",
    ["reseau"],
  ),
  reparation(
    "reparation-reseau-tous",
    "Tous les postes ont perdu l'impression",
    "La machine elle-même a probablement perdu sa connexion réseau. Un redémarrage propre suffit parfois.",
    [
      "Vérifiez le câble réseau ou le Wi-Fi de la machine.",
      "Éteignez puis rallumez la machine, attendez deux minutes.",
      "Notez l'adresse réseau affichée, si elle est visible.",
    ],
    "L'adresse réseau et la configuration de la machine.",
    ["reseau"],
  ),
  reparation(
    "reparation-reseau-intermittent",
    "L'impression réseau est intermittente",
    "Un Wi-Fi faible, une adresse qui change ou un conflit de file d'attente peuvent expliquer les coupures.",
    [
      "Notez les heures des coupures et les postes concernés.",
      "Évitez de débrancher la machine pendant une impression.",
      "Vérifiez la qualité du signal si la machine est en Wi-Fi.",
    ],
    "La stabilité du réseau, l'adressage et les files d'attente.",
    ["reseau"],
  ),
];

const impressionOutcomes: readonly DiagnosticOutcome[] = [
  impression(
    "impression-bureau",
    "Un multifonction A4 de bureau",
    "Pour un usage individuel, un A4 compact suffit souvent. Le choix se joue sur le recto-verso, le scan et le coût à la page.",
  ),
  impression(
    "impression-service",
    "Un multifonction A4 partagé",
    "Pour un service, prévoyez le réseau, les comptes utilisateurs et un volume mensuel confortable. Le scan vers e-mail ou dossier fait la différence.",
  ),
  impression(
    "impression-production",
    "Un multifonction A3 robuste",
    "Pour un usage intensif, le A3, le chargeur et la capacité papier comptent autant que la vitesse. Nous vérifions le coût à la page avant de proposer.",
  ),
];

const equiperOutcomes: readonly DiagnosticOutcome[] = [
  equiper(
    "equiper-informatique",
    "Des postes de travail prêts à l'emploi",
    "Nous partons de l'usage réel : logiciels, écrans, réseau et périphériques. Le matériel est configuré avant la mise en service.",
    ["reseau"],
  ),
  equiper(
    "equiper-mobilier",
    "Du mobilier qui supporte l'usage",
    "Bureaux, sièges, rangements et tables de réunion. Nous privilégions le mobilier robuste, réparable et adapté au local.",
    [],
  ),
  equiper(
    "equiper-ensemble",
    "Un bureau complet, par étapes",
    "Postes, impression, réseau et mobilier peuvent être planifiés ensemble. Nous pouvons commencer par ce qui bloque le plus.",
    ["reseau", "sortie"],
  ),
];

const consommablesOutcomes: readonly DiagnosticOutcome[] = [
  consommables(
    "conso-reference",
    "La bonne référence, d'abord",
    "Avec la référence exacte, nous vérifions le stock et la compatibilité avant de commander.",
    ["toner"],
  ),
  consommables(
    "conso-etiquette",
    "Une photo de l'étiquette suffit",
    "La marque, le modèle et la référence figurent souvent sur l'étiquette. Une photo nous évite une erreur de commande.",
    ["toner"],
  ),
  consommables(
    "conso-aide",
    "Nous identifions la référence avec vous",
    "Appelez-nous avec la marque et le modèle de la machine. Nous retrouvons la cartouche ou la pièce correspondante.",
    [],
  ),
];

/* --------------------------------------------------------------------------
   Arbre complet
   -------------------------------------------------------------------------- */

export const diagnosticTree: Readonly<Record<string, DiagnosticNode>> = {
  besoin: {
    kind: "question",
    id: "besoin",
    step: 1,
    question: "Que cherchez-vous ?",
    hint: "Une seule réponse. Si vous hésitez, choisissez ce qui vous bloque aujourd'hui.",
    options: [
      { id: "reparer", label: "Réparer un appareil", next: "symptome" },
      { id: "imprimer", label: "Imprimer, scanner", next: "impression-usage" },
      { id: "equiper", label: "Équiper un bureau", next: "equiper-contexte" },
      {
        id: "consommables",
        label: "Commander des consommables",
        next: "conso-article",
      },
    ],
  },

  symptome: {
    kind: "question",
    id: "symptome",
    step: 2,
    question: "Que se passe-t-il ?",
    hint: "Choisissez le symptôme le plus gênant. Le schéma à droite peut aussi vous aider.",
    options: symptomeOptions,
  },
  "bourrage-cas": {
    kind: "question",
    id: "bourrage-cas",
    step: 3,
    question: "Où la feuille reste-t-elle bloquée ?",
    options: bourrageCas,
  },
  "traces-cas": {
    kind: "question",
    id: "traces-cas",
    step: 3,
    question: "Quand les traces apparaissent-elles ?",
    options: tracesCas,
  },
  "pale-cas": {
    kind: "question",
    id: "pale-cas",
    step: 3,
    question: "Comment la pâleur est-elle apparue ?",
    options: paleCas,
  },
  "entrainement-cas": {
    kind: "question",
    id: "entrainement-cas",
    step: 3,
    question: "Que fait la machine exactement ?",
    options: entrainementCas,
  },
  "reseau-cas": {
    kind: "question",
    id: "reseau-cas",
    step: 3,
    question: "Quels postes sont concernés ?",
    options: reseauCas,
  },

  "impression-usage": {
    kind: "question",
    id: "impression-usage",
    step: 2,
    question: "Quel est l'usage de la machine ?",
    options: usageOptions,
  },
  "impression-volume-bureau": {
    kind: "question",
    id: "impression-volume-bureau",
    step: 3,
    question: "Combien de pages, à peu près ?",
    hint: "Un ordre de grandeur suffit. Nous affinerons ensemble.",
    options: volumeOptions("impression-bureau"),
  },
  "impression-volume-service": {
    kind: "question",
    id: "impression-volume-service",
    step: 3,
    question: "Combien de pages, à peu près ?",
    hint: "Un ordre de grandeur suffit. Nous affinerons ensemble.",
    options: volumeOptions("impression-service"),
  },
  "impression-volume-production": {
    kind: "question",
    id: "impression-volume-production",
    step: 3,
    question: "Combien de pages, à peu près ?",
    hint: "Un ordre de grandeur suffit. Nous affinerons ensemble.",
    options: volumeOptions("impression-production"),
  },

  "equiper-contexte": {
    kind: "question",
    id: "equiper-contexte",
    step: 2,
    question: "Quel est votre contexte ?",
    options: contexteOptions,
  },
  "equiper-configuration": {
    kind: "question",
    id: "equiper-configuration",
    step: 3,
    question: "Combien de postes faut-il équiper ?",
    options: configurationOptions,
  },
  "equiper-priorite": {
    kind: "question",
    id: "equiper-priorite",
    step: 4,
    question: "Par quoi voulez-vous commencer ?",
    options: prioriteOptions,
  },

  "conso-article": {
    kind: "question",
    id: "conso-article",
    step: 2,
    question: "Que vous faut-il ?",
    options: articleOptions,
  },
  "conso-mode": {
    kind: "question",
    id: "conso-mode",
    step: 3,
    question: "Avez-vous la référence ?",
    options: consoModeOptions,
  },

  ...Object.fromEntries(reparationOutcomes.map((node) => [node.id, node])),
  ...Object.fromEntries(impressionOutcomes.map((node) => [node.id, node])),
  ...Object.fromEntries(equiperOutcomes.map((node) => [node.id, node])),
  ...Object.fromEntries(consommablesOutcomes.map((node) => [node.id, node])),
};

export const diagnosticStartId = "besoin";
