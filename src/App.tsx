import { useCallback, useEffect, useState } from 'react';
import type { TransportId } from './data/transports';
import {
  advanceRound,
  createInitialQuizState,
  revealHint,
  startQuiz,
  submitAnswer,
  togglePause,
  type QuizState,
} from './game/quizEngine';
import { playTone, speakChinese } from './utils/sound';
import { TitleScreen } from './components/TitleScreen';
import { QuizStage } from './components/QuizStage';
import { PauseModal } from './components/PauseModal';
import { ResultsScreen } from './components/ResultsScreen';
import { FlashcardsModal } from './components/FlashcardsModal';

const BEST_SCORE_STORAGE_KEY = 'guess15_transports_best_score';

function readInitialBestScore(): number | null {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [state, setState] = useState<QuizState>(() =>
    createInitialQuizState(shouldAutostart()),
  );
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showEnglish, setShowEnglish] = useState<boolean>(true);
  const [showPhotoClue, setShowPhotoClue] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);
  const [flashcardsOpen, setFlashcardsOpen] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number | null>(() => readInitialBestScore());

  useEffect(() => {
    document.body.dataset.state = state.status;
  }, [state.status]);

  useEffect(() => {
    if (state.status === 'gameover') {
      setBestScore((prev) => {
        const nextBest = prev === null ? state.score : Math.max(prev, state.score);
        try {
          window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(nextBest));
        } catch {
          // Ignore storage quota errors
        }
        return nextBest;
      });
      playTone('victory', muted);
    }
  }, [state.status, state.score, muted]);

  const handleStart = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    playTone('click', muted);
    setFlashcardsOpen(false);
    setState((prev) => startQuiz(prev));
  }, [muted]);

  const handleSelectOption = useCallback(
    (id: TransportId) => {
      setState((prev) => {
        if (prev.status !== 'playing' || prev.selectedOptionId !== null) {
          return prev;
        }
        const current = prev.questions[prev.currentIndex];
        const isCorrect = current?.target.id === id;
        playTone(isCorrect ? 'correct' : 'wrong', muted);
        return submitAnswer(prev, id);
      });
    },
    [muted],
  );

  const handleRevealHint = useCallback(() => {
    playTone('hint', muted);
    setState((prev) => revealHint(prev));
  }, [muted]);

  const handleNext = useCallback(() => {
    playTone('click', muted);
    setState((prev) => advanceRound(prev));
  }, [muted]);

  const handlePauseToggle = useCallback(() => {
    playTone('click', muted);
    setState((prev) => togglePause(prev));
  }, [muted]);

  const handleBackToTitle = useCallback(() => {
    playTone('click', muted);
    setState((prev) => ({
      ...createInitialQuizState(false),
      questions: prev.questions,
      status: 'title',
    }));
  }, [muted]);

  const handleSpeak = useCallback(
    (text: string) => {
      speakChinese(text, muted);
    },
    [muted],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (flashcardsOpen) {
        if (e.key === 'Escape') {
          setFlashcardsOpen(false);
        }
        return;
      }

      if (state.status === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          const activeTag = document.activeElement?.tagName;
          if (activeTag !== 'BUTTON') {
            e.preventDefault();
            handleStart();
          }
        }
        return;
      }

      if (state.status === 'paused') {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
          e.preventDefault();
          handlePauseToggle();
        }
        return;
      }

      if (state.status === 'gameover') {
        if (e.key === 'Enter') {
          const activeTag = document.activeElement?.tagName;
          if (activeTag !== 'BUTTON') {
            e.preventDefault();
            handleStart();
          }
        }
        return;
      }

      if (state.status === 'playing') {
        const currentQ = state.questions[state.currentIndex];
        if (!currentQ) return;

        if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
          e.preventDefault();
          handlePauseToggle();
          return;
        }

        if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          handleStart();
          return;
        }

        if (e.key.toLowerCase() === 'h' && state.selectedOptionId === null) {
          e.preventDefault();
          handleRevealHint();
          return;
        }

        if (e.key.toLowerCase() === 's') {
          e.preventDefault();
          handleSpeak(
            state.selectedOptionId !== null
              ? currentQ.target.zh
              : currentQ.target.questionZh,
          );
          return;
        }

        if (['1', '2', '3', '4'].includes(e.key) && state.selectedOptionId === null) {
          const optionIndex = Number.parseInt(e.key, 10) - 1;
          const option = currentQ.options[optionIndex];
          if (option) {
            e.preventDefault();
            handleSelectOption(option.id);
          }
          return;
        }

        if (e.key === 'Enter' && state.selectedOptionId !== null) {
          e.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    flashcardsOpen,
    state.status,
    state.questions,
    state.currentIndex,
    state.selectedOptionId,
    handleStart,
    handlePauseToggle,
    handleRevealHint,
    handleSpeak,
    handleSelectOption,
    handleNext,
  ]);

  return (
    <>
      {state.status === 'title' && (
        <TitleScreen
          showPinyin={showPinyin}
          showEnglish={showEnglish}
          muted={muted}
          bestScore={bestScore}
          onTogglePinyin={() => setShowPinyin((v) => !v)}
          onToggleEnglish={() => setShowEnglish((v) => !v)}
          onToggleMute={() => setMuted((v) => !v)}
          onStart={handleStart}
          onOpenFlashcards={() => setFlashcardsOpen(true)}
        />
      )}

      {(state.status === 'playing' || state.status === 'paused') && (
        <QuizStage
          state={state}
          showPinyin={showPinyin}
          showEnglish={showEnglish}
          showPhotoClue={showPhotoClue}
          muted={muted}
          onSelectOption={handleSelectOption}
          onRevealHint={handleRevealHint}
          onNext={handleNext}
          onSpeak={handleSpeak}
          onPause={handlePauseToggle}
          onRestart={handleStart}
          onTogglePinyin={() => setShowPinyin((v) => !v)}
          onToggleEnglish={() => setShowEnglish((v) => !v)}
          onTogglePhotoClue={() => setShowPhotoClue((v) => !v)}
          onToggleMute={() => setMuted((v) => !v)}
        />
      )}

      {state.status === 'paused' && (
        <PauseModal
          currentRound={state.currentIndex + 1}
          totalRounds={state.questions.length}
          score={state.score}
          onResume={handlePauseToggle}
          onRestart={handleStart}
          onQuitToTitle={handleBackToTitle}
        />
      )}

      {state.status === 'gameover' && (
        <ResultsScreen
          state={state}
          showPinyin={showPinyin}
          showEnglish={showEnglish}
          onPlayAgain={handleStart}
          onBackToTitle={handleBackToTitle}
          onOpenFlashcards={() => setFlashcardsOpen(true)}
          onSpeak={handleSpeak}
        />
      )}

      {flashcardsOpen && (
        <FlashcardsModal
          showPinyin={showPinyin}
          showEnglish={showEnglish}
          onClose={() => setFlashcardsOpen(false)}
          onSpeak={handleSpeak}
        />
      )}
    </>
  );
}
