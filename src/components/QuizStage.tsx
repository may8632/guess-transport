import { ArrowRight, Check, Image, Lightbulb, Pause, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import type { TransportId } from '../data/transports';
import type { QuizState } from '../game/quizEngine';
import { MysteryEnvironmentBackdrop, TransportMedia } from './TransportIllustration';

interface QuizStageProps {
  state: QuizState;
  showPinyin: boolean;
  showEnglish: boolean;
  showPhotoClue: boolean;
  muted: boolean;
  onSelectOption: (id: TransportId) => void;
  onRevealHint: () => void;
  onNext: () => void;
  onSpeak: (text: string) => void;
  onPause: () => void;
  onRestart: () => void;
  onTogglePinyin: () => void;
  onToggleEnglish: () => void;
  onTogglePhotoClue: () => void;
  onToggleMute: () => void;
}

export function QuizStage({
  state,
  showPinyin,
  showEnglish,
  showPhotoClue,
  muted,
  onSelectOption,
  onRevealHint,
  onNext,
  onSpeak,
  onPause,
  onRestart,
  onTogglePinyin,
  onToggleEnglish,
  onTogglePhotoClue,
  onToggleMute,
}: QuizStageProps) {
  const question = state.questions[state.currentIndex];
  if (!question) return null;

  const { target, options, roundNumber } = question;
  const isAnswered = state.selectedOptionId !== null;
  const isCorrect = state.selectedOptionId === target.id;
  const isLastRound = state.currentIndex === state.questions.length - 1;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      {/* Compact Transit Route HUD Strip */}
      <div className="w-full border-b border-slate-200 bg-white px-4 sm:px-8 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Left: Round & 15-Station Route Progress */}
          <div className="flex items-center gap-4">
            <div className="font-mono-num text-sm font-bold text-slate-900 whitespace-nowrap">
              第 {roundNumber} / {state.questions.length} 题
            </div>
            <div
              className="hidden sm:flex items-center gap-1.5"
              aria-label={`Progress: question ${roundNumber} of ${state.questions.length}`}
            >
              {state.questions.map((q, idx) => {
                const record = state.records[idx];
                let dotClass = 'bg-slate-200 border-slate-300';
                if (record) {
                  dotClass = record.isCorrect
                    ? 'bg-emerald-600 border-emerald-600'
                    : 'bg-red-600 border-red-600';
                } else if (idx === state.currentIndex) {
                  dotClass = 'bg-blue-700 border-blue-700 scale-125';
                }
                return (
                  <span
                    key={q.target.id}
                    className={`w-2.5 h-2.5 rounded-full border transition-transform ${dotClass}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right: Live Score, Streak & Compact Utility Controls */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-slate-500">
                得分 <strong className="font-mono-num text-slate-900">{state.score}</strong>
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-500">
                连对 <strong className="font-mono-num text-slate-900">{state.streak}</strong>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onTogglePinyin}
                aria-pressed={showPinyin}
                className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showPinyin
                    ? 'bg-blue-50 border-blue-700 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                拼音
              </button>
              <button
                type="button"
                onClick={onToggleEnglish}
                aria-pressed={showEnglish}
                className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showEnglish
                    ? 'bg-blue-50 border-blue-700 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={onTogglePhotoClue}
                aria-pressed={showPhotoClue}
                aria-label="看图猜题 Toggle photo clue"
                className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  showPhotoClue
                    ? 'bg-blue-50 border-blue-700 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Image className="w-3.5 h-3.5" />
                <span>看图</span>
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? '开启音效 Unmute' : '静音 Mute'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onRestart}
                aria-label="重新开始 Restart"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onPause}
                aria-label="暂停 Pause"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Pause className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Play Stage */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-4 sm:py-8 flex flex-col justify-center">
        {/* Question Card */}
        <section
          aria-label="Question clue"
          className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
            {/* Visual Clue / Answer Reveal Window */}
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[180px] sm:max-w-[260px] aspect-[4/3] rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                {isAnswered || showPhotoClue ? (
                  <TransportMedia item={target} className="w-full h-full animate-settle" />
                ) : (
                  <MysteryEnvironmentBackdrop category={target.category} className="w-full h-full" />
                )}
              </div>
              <div className="mt-2.5 text-xs text-slate-500 font-medium">
                {isAnswered ? (
                  <span className="font-chinese text-slate-800 font-semibold">
                    {target.zh} · {target.en}
                  </span>
                ) : (
                  <span>
                    {target.categoryZh}
                    {showEnglish && ` · ${target.categoryEn}`}
                  </span>
                )}
              </div>
            </div>

            {/* Chinese Question Prompt + Helpers */}
            <div className="md:col-span-8 flex flex-col">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
                <span>
                  第 {roundNumber} 题 · 请猜出这种交通工具
                </span>
                <button
                  type="button"
                  onClick={() => onSpeak(isAnswered ? target.zh : target.questionZh)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-blue-700" />
                  <span>{isAnswered ? `朗读“${target.zh}”` : '朗读题目'}</span>
                </button>
              </div>

              <h2 className="font-chinese text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
                {target.questionZh}
              </h2>

              {showPinyin && (
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {target.questionPinyin}
                </p>
              )}

              {showEnglish && (
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {target.questionEn}
                </p>
              )}

              {/* Hint Area */}
              {!isAnswered && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {!state.hintRevealed ? (
                    <button
                      type="button"
                      onClick={onRevealHint}
                      className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Lightbulb className="w-4 h-4 text-amber-600" />
                      <span>显示提示 · Hint (H)</span>
                    </button>
                  ) : (
                    <div className="w-full rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950 animate-settle">
                      <div className="font-medium font-chinese">
                        提示：{target.hintZh}
                      </div>
                      {showEnglish && (
                        <div className="text-xs text-amber-800 mt-1">
                          {target.hintEn}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4 Answer Options Grid */}
        <section
          aria-label="Answer choices"
          className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5"
        >
          {options.map((option, idx) => {
            const isSelected = state.selectedOptionId === option.id;
            const isTargetOption = option.id === target.id;

            let cardStyle =
              'bg-white border-slate-200 hover:border-blue-600 hover:bg-blue-50/40 text-slate-900';
            let statusTag: { text: string; icon: 'check' | 'x'; className: string } | null = null;

            if (isAnswered) {
              if (isTargetOption) {
                cardStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                statusTag = {
                  text: showEnglish ? '正确 Correct' : '正确',
                  icon: 'check',
                  className: 'text-emerald-700',
                };
              } else if (isSelected && !isTargetOption) {
                cardStyle = 'bg-red-50 border-red-600 text-red-950';
                statusTag = {
                  text: showEnglish ? '不对 Incorrect' : '不对',
                  icon: 'x',
                  className: 'text-red-700',
                };
              } else {
                cardStyle = 'bg-white border-slate-200 opacity-60 text-slate-500';
              }
            }

            return (
              <button
                key={option.id}
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(option.id)}
                className={`min-h-[68px] sm:min-h-[84px] w-full text-left rounded-xl border-2 px-4 sm:px-5 py-3 sm:py-4 transition-all flex items-center justify-between gap-3 sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${cardStyle} ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono-num w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-sm font-bold inline-flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-chinese text-xl sm:text-2xl font-bold leading-tight">
                      {option.zh}
                    </div>
                    {(showPinyin || showEnglish) && (
                      <div className="mt-1 text-sm text-slate-600 flex flex-wrap items-center gap-x-2">
                        {showPinyin && <span>{option.pinyin}</span>}
                        {showPinyin && showEnglish && <span aria-hidden="true">·</span>}
                        {showEnglish && <span>{option.en}</span>}
                      </div>
                    )}
                  </div>
                </div>

                {statusTag && (
                  <div className={`inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 ${statusTag.className}`}>
                    {statusTag.icon === 'check' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <X className="w-4 h-4" />
                    )}
                    <span>{statusTag.text}</span>
                  </div>
                )}
              </button>
            );
          })}
        </section>

        {/* Answer Feedback & Vocabulary Note + Next CTA */}
        {isAnswered && (
          <section
            aria-live="polite"
            className="mt-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-settle"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-base font-bold">
                {isCorrect ? (
                  <span className="text-emerald-700 inline-flex items-center gap-1.5">
                    <Check className="w-5 h-5" />
                    <span>答对了！答案是 {target.zh}（{target.pinyin}）</span>
                  </span>
                ) : (
                  <span className="text-red-700 inline-flex items-center gap-1.5">
                    <X className="w-5 h-5" />
                    <span>答错了，正确答案是 {target.zh}（{target.pinyin}）</span>
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm text-slate-600 font-chinese leading-relaxed">
                {target.factZh}
              </p>
              {showEnglish && (
                <p className="mt-1 text-xs text-slate-500">{target.factEn}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onNext}
              className="min-h-[46px] px-6 py-2.5 bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>{isLastRound ? '查看成绩 · Results' : '下一题 · Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
