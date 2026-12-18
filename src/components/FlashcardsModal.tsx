import { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { TRANSPORTS, type TransportCategory } from '../data/transports';
import { TransportMedia } from './TransportIllustration';

interface FlashcardsModalProps {
  showPinyin: boolean;
  showEnglish: boolean;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

const CATEGORIES: { id: 'all' | TransportCategory; zh: string; en: string }[] = [
  { id: 'all', zh: '全部 (15)', en: 'All' },
  { id: 'land', zh: '陆路', en: 'Land' },
  { id: 'rail', zh: '轨道与索道', en: 'Rail' },
  { id: 'water', zh: '水上', en: 'Water' },
  { id: 'air', zh: '空中', en: 'Air' },
];

export function FlashcardsModal({
  showPinyin,
  showEnglish,
  onClose,
  onSpeak,
}: FlashcardsModalProps) {
  const [category, setCategory] = useState<'all' | TransportCategory>('all');

  const filtered =
    category === 'all'
      ? TRANSPORTS
      : TRANSPORTS.filter((item) => item.category === category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="flashcards-title"
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4 sm:p-6"
    >
      <div className="w-full max-w-5xl max-h-[90vh] bg-[#F7F8FA] border border-slate-200 rounded-2xl flex flex-col overflow-hidden animate-settle">
        {/* Modal Header */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="flashcards-title" className="font-display font-chinese text-xl font-bold text-slate-900">
              15种交通工具中文词卡 · 15 Transport Flashcards
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              点击喇叭图标可收听标准中文发音
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭词卡 Close flashcards"
            className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>关闭 Close</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white border-b border-slate-200 px-6 py-3">
          <div className="inline-flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.zh}
                {showEnglish && ` · ${cat.en}`}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of 15 Transport Cards */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item, index) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-mono-num">#{String(index + 1).padStart(2, '0')}</span>
                    <span>
                      {item.categoryZh}
                      {showEnglish && ` · ${item.categoryEn}`}
                    </span>
                  </div>

                  <div className="w-full aspect-[4/3] rounded-lg bg-slate-50 border border-slate-200 overflow-hidden">
                    <TransportMedia item={item} className="w-full h-full" />
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-chinese text-xl font-bold text-slate-900">
                        {item.zh}
                      </h3>
                      {(showPinyin || showEnglish) && (
                        <div className="text-xs text-slate-600 mt-0.5">
                          {showPinyin && <span>{item.pinyin}</span>}
                          {showPinyin && showEnglish && <span className="mx-1.5">·</span>}
                          {showEnglish && <span>{item.en}</span>}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSpeak(item.zh)}
                      aria-label={`朗读 ${item.zh}`}
                      className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-blue-700" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-xs text-slate-600 font-chinese leading-relaxed">
                    {item.questionZh}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
