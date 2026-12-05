import {
  diagnosticStartId,
  diagnosticTree,
  diagnosticIntro,
  type DiagnosticNode,
  type DiagnosticOutcome,
  type DiagnosticPiece,
  type DiagnosticQuestion,
} from "@/content/diagnostic";

export type DiagnosticState = {
  /** Identifiants des questions déjà répondues, dans l'ordre. */
  readonly path: readonly string[];
  /** Réponses choisies, indexées par identifiant de question. */
  readonly answers: Readonly<Record<string, string>>;
};

export const initialDiagnosticState: DiagnosticState = {
  path: [],
  answers: {},
};

export function isQuestion(node: DiagnosticNode): node is DiagnosticQuestion {
  return node.kind === "question";
}

export function isOutcome(node: DiagnosticNode): node is DiagnosticOutcome {
  return node.kind === "outcome";
}

export function getDiagnosticNode(id: string): DiagnosticNode | undefined {
  return diagnosticTree[id];
}

/** Nœud courant : la première question, puis la cible de la dernière réponse. */
export function getCurrentNode(state: DiagnosticState): DiagnosticNode {
  const lastQuestionId = state.path.at(-1);
  if (!lastQuestionId) {
    return requireNode(diagnosticStartId);
  }

  const lastNode = requireNode(lastQuestionId);
  const answerId = state.answers[lastQuestionId];
  if (!isQuestion(lastNode) || !answerId) {
    return lastNode;
  }

  // Branchement différé : la réponse finale dépend d'une question antérieure.
  if (lastNode.resolveOutcome) {
    const { fromQuestion, prefix } = lastNode.resolveOutcome;
    const sourceAnswer = state.answers[fromQuestion];
    if (sourceAnswer) {
      return requireNode(`${prefix}${sourceAnswer}`);
    }
  }

  const option = lastNode.options.find((item) => item.id === answerId);
  return option ? requireNode(option.next) : lastNode;
}

/** Répond à la question courante et renvoie le nouvel état. */
export function answerDiagnostic(
  state: DiagnosticState,
  optionId: string,
): DiagnosticState {
  const current = getCurrentNode(state);
  if (!isQuestion(current)) {
    return state;
  }

  const option = current.options.find((item) => item.id === optionId);
  if (!option) {
    return state;
  }

  if (state.path.includes(current.id)) {
    return state;
  }

  return {
    path: [...state.path, current.id],
    answers: { ...state.answers, [current.id]: optionId },
  };
}

/** Revient à la question précédente (ou à l'accueil du diagnostic). */
export function previousDiagnosticState(
  state: DiagnosticState,
): DiagnosticState {
  const lastQuestionId = state.path.at(-1);
  if (!lastQuestionId) {
    return state;
  }

  const answers = { ...state.answers };
  delete answers[lastQuestionId];

  return {
    path: state.path.slice(0, -1),
    answers,
  };
}

export function resetDiagnosticState(): DiagnosticState {
  return initialDiagnosticState;
}

export type DiagnosticProgress = {
  readonly step: number;
  readonly total: number;
  readonly ratio: number;
};

export function getDiagnosticProgress(
  state: DiagnosticState,
): DiagnosticProgress {
  const current = getCurrentNode(state);
  const total = diagnosticIntro.totalSteps;

  if (isOutcome(current)) {
    return { step: total, total, ratio: 1 };
  }

  const step = Math.min(current.step, total);
  return { step, total, ratio: step / total };
}

/** Résultat final, ou null tant que le parcours n'est pas terminé. */
export function getDiagnosticOutcome(
  state: DiagnosticState,
): DiagnosticOutcome | null {
  const current = getCurrentNode(state);
  return isOutcome(current) ? current : null;
}

/** Valeur lisible de la réponse à une question (utile au récapitulatif). */
export function getAnswerLabel(
  state: DiagnosticState,
  questionId: string,
): string | undefined {
  const node = getDiagnosticNode(questionId);
  const answerId = state.answers[questionId];
  if (!node || !isQuestion(node) || !answerId) {
    return undefined;
  }

  return node.options.find((option) => option.id === answerId)?.label;
}

/** Parcours complet à partir de l'état, pour le récapitulatif et les tests. */
export function getDiagnosticAnswers(
  state: DiagnosticState,
): readonly { question: DiagnosticQuestion; label: string }[] {
  return state.path.flatMap((questionId) => {
    const node = getDiagnosticNode(questionId);
    const label = getAnswerLabel(state, questionId);
    if (!node || !isQuestion(node) || !label) {
      return [];
    }
    return [{ question: node, label }];
  });
}

/**
 * Toutes les réponses possibles, du besoin jusqu'au résultat.
 * Sert à vérifier la couverture de l'arbre (105 chemins aujourd'hui).
 */
export type DiagnosticPath = {
  readonly answers: Readonly<Record<string, string>>;
  readonly outcome: DiagnosticOutcome;
};

export function getAllDiagnosticPaths(): readonly DiagnosticPath[] {
  const paths: DiagnosticPath[] = [];

  function walk(state: DiagnosticState) {
    const node = getCurrentNode(state);
    if (isOutcome(node)) {
      paths.push({ answers: state.answers, outcome: node });
      return;
    }

    for (const option of node.options) {
      walk({
        path: [...state.path, node.id],
        answers: { ...state.answers, [node.id]: option.id },
      });
    }
  }

  walk(initialDiagnosticState);
  return paths;
}

/** Pièces du schéma concernées par les réponses déjà données. */
export function getDiagnosticPieces(
  state: DiagnosticState,
): readonly DiagnosticPiece[] {
  const pieces = new Set<DiagnosticPiece>();

  for (const questionId of state.path) {
    const node = getDiagnosticNode(questionId);
    const answerId = state.answers[questionId];
    if (!node || !isQuestion(node) || !answerId) {
      continue;
    }
    const option = node.options.find((item) => item.id === answerId);
    option?.pieces?.forEach((piece) => pieces.add(piece));
  }

  const outcome = getDiagnosticOutcome(state);
  outcome?.pieces?.forEach((piece) => pieces.add(piece));

  return [...pieces];
}

function requireNode(id: string): DiagnosticNode {
  const node = getDiagnosticNode(id);
  if (!node) {
    throw new Error(`Nœud de diagnostic inconnu : ${id}`);
  }
  return node;
}
