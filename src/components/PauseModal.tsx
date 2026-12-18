import { Home, Play, RotateCcw } from 'lucide-react';

interface PauseModalProps {
  currentRound: number;
  totalRounds: number;
  score: number;
  onResume: () => void;
  onRestart: () => void;
  onQuitToTitle: () => void;
}

export function PauseModal({
  currentRound,
  totalRounds,
  score,
  onResume,
  onRestart,
  onQuitToTitle,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
      className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-sm bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-lg">
        <h2 id="pause-title" className="font-display font-chinese text-2xl font-bold text-slate-900">
          游戏已暂停 · Paused
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          当前进度：第 <span className="font-mono-num font-semibold">{currentRound} / {totalRounds}</span> 题 · 得分{' '}
          <span className="font-mono-num font-semibold">{score}</span>
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="min-h-[46px] w-full px-5 py-2.5 bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>继续游戏 · Resume</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-[44px] w-full px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>重新开始 · Restart</span>
          </button>

          <button
            type="button"
            onClick={onQuitToTitle}
            className="min-h-[44px] w-full px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-medium rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>返回首页 · Title Screen</span>
          </button>
        </div>
      </div>
    </div>
  );
}
