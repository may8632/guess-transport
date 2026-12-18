import { useState } from 'react';
import { BookOpen, Play, Volume2, VolumeX } from 'lucide-react';
import titleBackdropImg from '../assets/images/title_transport_backdrop_1797476710817.jpg';
import { TransportIllustration } from './TransportIllustration';

interface TitleScreenProps {
  showPinyin: boolean;
  showEnglish: boolean;
  muted: boolean;
  bestScore: number | null;
  onTogglePinyin: () => void;
  onToggleEnglish: () => void;
  onToggleMute: () => void;
  onStart: () => void;
  onOpenFlashcards: () => void;
}

export function TitleScreen({
  showPinyin,
  showEnglish,
  muted,
  bestScore,
  onTogglePinyin,
  onToggleEnglish,
  onToggleMute,
  onStart,
  onOpenFlashcards,
}: TitleScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="min-h-screen flex flex-col justify-between bg-[#F7F8FA] text-slate-900 px-6 py-8 md:px-12 lg:px-16">
      <div className="max-w-6xl w-full mx-auto flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Title Lockup, Preferences & Primary Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            {/* Bespoke SVG Transit Emblem */}
            <div className="mb-6 flex items-center gap-4">
              <svg
                viewBox="0 0 64 64"
                className="w-12 h-12 shrink-0"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="60" height="60" rx="14" fill="#1D4ED8" />
                <circle cx="32" cy="32" r="21" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.35" />
                <path
                  d="M16 37 L42 37 Q49 37 51 31 Q47 25 38 25 L20 25 Z"
                  fill="#FFFFFF"
                />
                <circle cx="24" cy="43" r="4" fill="#FBBF24" />
                <circle cx="42" cy="43" r="4" fill="#FBBF24" />
                <rect x="24" y="28" width="12" height="5" rx="1.5" fill="#1D4ED8" />
              </svg>
              <div className="text-sm font-medium text-slate-500">
                <span>15关中文猜猜乐</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>15 Chinese Transport Riddles</span>
              </div>
            </div>

            <h1 className="font-display font-chinese text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] text-balance">
              猜猜交通工具
              <span className="block text-2xl sm:text-3xl font-bold text-slate-600 mt-2">
                Guess 15 Transports in Chinese
              </span>
            </h1>

            <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
              每一道题目与四个选项均包含中文词汇。根据中文提示猜出对应的交通工具，解锁全部 15 张交通插画与词卡。
            </p>

            {/* Unboxed Stats Summary */}
            {bestScore !== null && (
              <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                <span>历史最高分 Best Score</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num font-bold text-slate-900">
                  {bestScore} / 15
                </span>
              </div>
            )}

            {/* Helper Display Toggles */}
            <div className="mt-7">
              <div className="text-xs font-medium text-slate-500 mb-2.5">
                学习辅助显示 Study Helpers
              </div>
              <div className="inline-flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onTogglePinyin}
                  aria-pressed={showPinyin}
                  className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    showPinyin
                      ? 'bg-blue-50 border-blue-700 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  拼音 Pinyin: {showPinyin ? '开 On' : '关 Off'}
                </button>

                <button
                  type="button"
                  onClick={onToggleEnglish}
                  aria-pressed={showEnglish}
                  className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    showEnglish
                      ? 'bg-blue-50 border-blue-700 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  英文 English: {showEnglish ? '开 On' : '关 Off'}
                </button>

                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-pressed={!muted}
                  aria-label={muted ? '开启声音 Enable audio' : '静音 Mute audio'}
                  className="min-h-[42px] px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{muted ? '静音' : '音效'}</span>
                </button>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-start="true"
                onClick={onStart}
                className="min-h-[48px] px-7 py-3 bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold text-base rounded-xl transition-colors inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>开始猜题 · Start Quiz</span>
              </button>

              <button
                type="button"
                onClick={onOpenFlashcards}
                className="min-h-[48px] px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium text-base rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <BookOpen className="w-4 h-4 text-slate-600" />
                <span>15种交通词卡 · Flashcards</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Key-Art Transit Hub Illustration */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full min-h-[300px] lg:min-h-[480px] rounded-2xl border border-slate-200 bg-white overflow-hidden relative">
              {!imgError ? (
                <img
                  src={titleBackdropImg}
                  alt="现代城市海港交通枢纽插画，包含高铁、双层巴士、轮船与飞机"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-[200%] max-w-none h-full object-cover -translate-x-1/2"
                />
              ) : (
                <div className="w-full h-full bg-slate-50 p-8 flex flex-col items-center justify-center gap-6">
                  <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                    <div className="bg-white border border-slate-200 rounded-xl p-3">
                      <TransportIllustration id="hsr" className="w-full h-24" />
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3">
                      <TransportIllustration id="airplane" className="w-full h-24" />
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3">
                      <TransportIllustration id="bus" className="w-full h-24" />
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3">
                      <TransportIllustration id="ship" className="w-full h-24" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Flat, borderless keyboard control hint line */}
      <div className="max-w-6xl w-full mx-auto pt-6 text-center text-xs text-slate-500">
        Enter / Space 开始游戏 · 1–4 选择答案 · H 显示提示 · S 朗读中文 · Esc 暂停
      </div>
    </main>
  );
}
