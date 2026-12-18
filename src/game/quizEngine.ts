import { TRANSPORTS, type TransportId, type TransportItem } from '../data/transports';

export type GameStatus = 'title' | 'playing' | 'paused' | 'gameover';

export interface QuizQuestion {
  roundNumber: number;
  target: TransportItem;
  options: TransportItem[];
}

export interface AnswerRecord {
  roundNumber: number;
  targetId: TransportId;
  selectedId: TransportId;
  isCorrect: boolean;
  usedHint: boolean;
}

export interface QuizState {
  status: GameStatus;
  questions: QuizQuestion[];
  currentIndex: number;
  selectedOptionId: TransportId | null;
  hintRevealed: boolean;
  score: number;
  streak: number;
  bestStreak: number;
  records: AnswerRecord[];
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuizDeck(
  items: readonly TransportItem[] = TRANSPORTS,
  rng: () => number = Math.random,
): QuizQuestion[] {
  const byId = new Map<TransportId, TransportItem>(items.map((item) => [item.id, item]));
  const ordered = shuffleArray(items, rng);

  return ordered.map((target, index) => {
    const distractors: TransportItem[] = [];
    for (const id of target.distractorIds) {
      const item = byId.get(id);
      if (item && item.id !== target.id) {
        distractors.push(item);
      }
    }

    const uniqueOptions = [target, ...distractors].slice(0, 4);
    const options = shuffleArray(uniqueOptions, rng);

    return {
      roundNumber: index + 1,
      target,
      options,
    };
  });
}

export function createInitialQuizState(
  startImmediately = false,
  rng: () => number = Math.random,
): QuizState {
  return {
    status: startImmediately ? 'playing' : 'title',
    questions: buildQuizDeck(TRANSPORTS, rng),
    currentIndex: 0,
    selectedOptionId: null,
    hintRevealed: false,
    score: 0,
    streak: 0,
    bestStreak: 0,
    records: [],
  };
}

export function startQuiz(state: QuizState, rng: () => number = Math.random): QuizState {
  return {
    ...createInitialQuizState(true, rng),
    status: 'playing',
  };
}

export function submitAnswer(state: QuizState, chosenId: TransportId): QuizState {
  if (state.status !== 'playing' || state.selectedOptionId !== null) {
    return state;
  }

  const currentQuestion = state.questions[state.currentIndex];
  if (!currentQuestion) {
    return state;
  }

  const isCorrect = chosenId === currentQuestion.target.id;
  const nextScore = isCorrect ? state.score + 1 : state.score;
  const nextStreak = isCorrect ? state.streak + 1 : 0;
  const nextBestStreak = Math.max(state.bestStreak, nextStreak);

  const record: AnswerRecord = {
    roundNumber: currentQuestion.roundNumber,
    targetId: currentQuestion.target.id,
    selectedId: chosenId,
    isCorrect,
    usedHint: state.hintRevealed,
  };

  return {
    ...state,
    selectedOptionId: chosenId,
    score: nextScore,
    streak: nextStreak,
    bestStreak: nextBestStreak,
    records: [...state.records, record],
  };
}

export function revealHint(state: QuizState): QuizState {
  if (state.status !== 'playing' || state.selectedOptionId !== null || state.hintRevealed) {
    return state;
  }
  return {
    ...state,
    hintRevealed: true,
  };
}

export function advanceRound(state: QuizState): QuizState {
  if (state.status !== 'playing' || state.selectedOptionId === null) {
    return state;
  }

  const isLastRound = state.currentIndex >= state.questions.length - 1;
  if (isLastRound) {
    return {
      ...state,
      status: 'gameover',
    };
  }

  return {
    ...state,
    currentIndex: state.currentIndex + 1,
    selectedOptionId: null,
    hintRevealed: false,
  };
}

export function togglePause(state: QuizState): QuizState {
  if (state.status === 'playing') {
    return { ...state, status: 'paused' };
  }
  if (state.status === 'paused') {
    return { ...state, status: 'playing' };
  }
  return state;
}

export function calculateAccuracy(score: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * 100);
}

export function getMasteryRank(score: number, total: number): {
  zh: string;
  en: string;
} {
  const accuracy = calculateAccuracy(score, total);
  if (accuracy === 100) {
    return { zh: '交通达人 · 满分通关', en: 'Transit Master' };
  }
  if (accuracy >= 80) {
    return { zh: '资深领航员', en: 'Senior Navigator' };
  }
  if (accuracy >= 60) {
    return { zh: '都市探索者', en: 'City Explorer' };
  }
  return { zh: '见习旅行家', en: 'Apprentice Traveler' };
}
