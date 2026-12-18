import { useState } from 'react';
import { BookOpen, Check, Home, RotateCcw, Volume2, X } from 'lucide-react';
import { TRANSPORTS } from '../data/transports';
import { calculateAccuracy, getMasteryRank, type QuizState } from '../game/quizEngine';
import { TransportMedia } from './TransportIllustration';

interface ResultsScreenProps {
  state: QuizState;
  showPinyin: boolean;
  showEnglish: boolean;
  onPlayAgain: () => void;
  onBackToTitle: () => void;
  onOpenFlashcards: () => void;
  onSpeak: (text: string) => void;
}

export function ResultsScreen({
  state,
  showPinyin,
  showEnglish,
  onPlayAgain,
  onBackToTitle,
  onOpenFlashcards,
  onSpeak,
}: ResultsScreenProps) {
  const [filter, setFilter] = useState<'all' | 'missed'>('all');
  const total = state.questions.length;
  const accuracy = calculateAccuracy(state.score, total);
  const rank = getMasteryRank(state.score, total);
  const byId = new Map(TRANSPORTS.map((t) => [t.id, t]));

  const missedCount = state.records.filter((r) => !r.isCorrect).length;
  const visibleRows = state.questions.filter((q, idx) => {
    const rec = state.records[idx];
    if (filter === 'missed') {
      return rec && !rec.isCorrect;
    }
    return true;
  });

  return (
    <main className="min-h-screen bg-[#F7F8FA] text-slate-900 px-4 sm:px-8 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto">
        {/* Top Summary Card */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="text-sm font-medium text-slate-500">
                15题挑战完成 · Challenge Complete
              </div>
              <h1 className="mt-1 font-display font-chinese text-3xl sm:text-4xl font-extrabold text-slate-900">
                {rank.zh}
                {showEnglish && (
                  <span className="block sm:inline sm:ml-3 text-xl font-semibold text-slate-500">
                    {rank.en}
                  </span>
                )}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-start="true"
                onClick={onPlayAgain}
                className="min-h-[46px] px-6 py-2.5 bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>再玩一次 · Play Again</span>
              </button>
              <button
                type="button"
                onClick={onOpenFlashcards}
                className="min-h-[46px] px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>15种词卡</span>
              </button>
              <button
                type="button"
                onClick={onBackToTitle}
                className="min-h-[46px] px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-medium rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>首页</span>
              </button>
            </div>
          </div>

          {/* 3 Tabular Mastery Metrics */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200">
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-4">
              <div className="text-xs font-medium text-slate-500">总分 Score</div>
              <div className="mt-1 font-mono-num text-3xl font-bold text-slate-900">
                {state.score} / {total}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-4">
              <div className="text-xs font-medium text-slate-500">准确率 Accuracy</div>
              <div className="mt-1 font-mono-num text-3xl font-bold text-slate-900">
                {accuracy}%
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-4">
              <div className="text-xs font-medium text-slate-500">最高连对 Best Streak</div>
              <div className="mt-1 font-mono-num text-3xl font-bold text-slate-900">
                {state.bestStreak}
              </div>
            </div>
          </div>
        </section>

        {/* Full 15-Transport Review Section */}
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h2 className="font-display font-chinese text-xl font-bold text-slate-900">
              15道题复习清单 · Review All 15 Transports
            </h2>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                全部 All ({total})
              </button>
              <button
                type="button"
                onClick={() => setFilter('missed')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === 'missed'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                答错 Missed ({missedCount})
              </button>
            </div>
          </div>

          {visibleRows.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-600">
              太棒了！你没有答错任何题目。Perfect score—no missed questions!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleRows.map((q) => {
                const record = state.records.find((r) => r.roundNumber === q.roundNumber);
                const chosenItem = record ? byId.get(record.selectedId) : undefined;
                const correct = record?.isCorrect ?? false;

                return (
                  <article
                    key={q.target.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                        <span className="font-mono-num text-slate-500">
                          第 {q.roundNumber} 题
                        </span>
                        {correct ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <Check className="w-3.5 h-3.5" />
                            <span>正确</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                            <X className="w-3.5 h-3.5" />
                            <span>答错</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="w-20 h-15 rounded-lg bg-slate-50 border border-slate-200 overflow-hidden shrink-0">
                          <TransportMedia item={q.target} className="w-full h-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-chinese text-lg font-bold text-slate-900">
                              {q.target.zh}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onSpeak(q.target.zh)}
                              aria-label={`朗读 ${q.target.zh}`}
                              className="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 inline-flex items-center justify-center text-slate-700 shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {showPinyin && <span>{q.target.pinyin}</span>}
                            {showPinyin && showEnglish && <span className="mx-1.5">·</span>}
                            {showEnglish && <span>{q.target.en}</span>}
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-slate-600 font-chinese leading-relaxed">
                        {q.target.questionZh}
                      </p>
                    </div>

                    {!correct && chosenItem && (
                      <div className="pt-2 border-t border-slate-100 text-xs text-red-700 font-chinese">
                        你的选择：{chosenItem.zh}（{chosenItem.en}）
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
