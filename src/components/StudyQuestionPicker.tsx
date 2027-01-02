import { useMemo, useState } from 'react';
import {
  Check,
  FastForward,
  LayoutGrid,
  List,
  RotateCcw,
  X,
} from 'lucide-react';
import type { StudyCard } from '../types/medchamp';
import { findNextUnansweredIndex } from '../utils/studyProgress';

interface StudyQuestionPickerProps {
  open: boolean;
  cards: StudyCard[];
  currentIndex: number;
  answeredIds: ReadonlySet<string>;
  flaggedCardIds: readonly string[];
  onSelectIndex: (index: number) => void;
  onJumpNextUnanswered: () => void;
  onResetSession?: () => void;
  onClose: () => void;
}

export default function StudyQuestionPicker({
  open,
  cards,
  currentIndex,
  answeredIds,
  flaggedCardIds,
  onSelectIndex,
  onJumpNextUnanswered,
  onResetSession,
  onClose,
}: StudyQuestionPickerProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const flaggedSet = useMemo(() => new Set(flaggedCardIds), [flaggedCardIds]);
  const answeredCount = useMemo(
    () => cards.filter((c) => answeredIds.has(c.id)).length,
    [cards, answeredIds]
  );
  const nextUnansweredIndex = useMemo(
    () => findNextUnansweredIndex(cards, answeredIds, currentIndex),
    [cards, answeredIds, currentIndex]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[1px] flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Question Navigator"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg mc-card rounded-3xl p-4 sm:p-5 shadow-xl border border-mc-line-strong space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2 flex-wrap">
            <h3 className="text-sm sm:text-base font-bold text-mc-ink">
              Question Navigator
            </h3>
            <span className="px-2 py-0.5 rounded-full mc-pill-sage text-[11px] font-mono font-semibold tabular-nums">
              {answeredCount} / {cards.length} answered
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <div
              className="inline-flex p-0.5 rounded-xl bg-mc-well border border-mc-line-strong"
              role="group"
              aria-label="Picker layout"
            >
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`min-h-[30px] min-w-[30px] rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-mc-panel text-mc-link shadow-2xs'
                    : 'text-mc-muted hover:text-mc-ink'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`min-h-[30px] min-w-[30px] rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-mc-panel text-mc-link shadow-2xs'
                    : 'text-mc-muted hover:text-mc-ink'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close question navigator"
              className="min-h-[34px] min-w-[34px] rounded-xl inline-flex items-center justify-center text-mc-muted hover:text-mc-ink hover:bg-mc-well transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 1-tap Jump to Next Unanswered */}
        <button
          type="button"
          disabled={nextUnansweredIndex === -1}
          onClick={() => {
            if (nextUnansweredIndex !== -1) {
              onJumpNextUnanswered();
              onClose();
            }
          }}
          className="w-full min-h-[42px] px-4 py-2 rounded-2xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
        >
          <FastForward className="w-4 h-4 shrink-0" />
          <span>
            {nextUnansweredIndex === -1
              ? 'All questions answered'
              : `Jump to Next Unanswered (Q${nextUnansweredIndex + 1})`}
          </span>
        </button>

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-mc-sub">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-[#EEF8F1] border border-[#BDDDC8] text-[#266042] dark:bg-[#112C24] dark:border-[#276650] dark:text-[#8BE2B6] inline-flex items-center justify-center">
              <Check className="w-2.5 h-2.5" />
            </span>
            Answered
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-mc-panel border-2 border-mc-accent inline-block" />
            Current
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-mc-panel border border-mc-line-strong inline-block" />
            Unanswered
          </span>
        </div>

        {/* Grid or List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-[45vh] overflow-y-auto pr-1 py-1">
            {cards.map((card, i) => {
              const isAnswered = answeredIds.has(card.id);
              const isCurrent = i === currentIndex;
              const isFlagged = flaggedSet.has(card.id);
              return (
                <button
                  key={`${card.id}-${i}`}
                  type="button"
                  onClick={() => {
                    onSelectIndex(i);
                    onClose();
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Question ${i + 1}${isAnswered ? ', answered' : ', unanswered'}${isCurrent ? ', current' : ''}${isFlagged ? ', flagged' : ''}`}
                  className={`relative min-h-[44px] rounded-xl font-mono text-xs font-bold tabular-nums border transition-all flex items-center justify-center gap-0.5 cursor-pointer ${
                    isAnswered
                      ? 'bg-[#EEF8F1] border-[#BDDDC8] text-[#266042] dark:bg-[#112C24] dark:border-[#276650] dark:text-[#8BE2B6]'
                      : isCurrent
                        ? 'bg-[#E4F1FF] dark:bg-[#1B3763] border-mc-accent text-mc-link'
                        : 'bg-mc-panel border-mc-line-strong text-mc-ink hover:border-mc-accent'
                  } ${
                    isCurrent
                      ? 'ring-2 ring-mc-accent ring-offset-2 ring-offset-white dark:ring-offset-mc-card border-mc-accent'
                      : ''
                  }`}
                >
                  <span>{i + 1}</span>
                  {isAnswered && (
                    <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                  )}
                  {isFlagged && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#D94F7E] dark:bg-[#F9ADC7] absolute top-1 right-1"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1.5 max-h-[45vh] overflow-y-auto pr-1 py-1">
            {cards.map((card, i) => {
              const isAnswered = answeredIds.has(card.id);
              const isCurrent = i === currentIndex;
              const isFlagged = flaggedSet.has(card.id);
              return (
                <button
                  key={`${card.id}-${i}`}
                  type="button"
                  onClick={() => {
                    onSelectIndex(i);
                    onClose();
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all flex items-center gap-2.5 cursor-pointer ${
                    isAnswered
                      ? 'bg-[#EEF8F1] border-[#BDDDC8] text-[#266042] dark:bg-[#112C24] dark:border-[#276650] dark:text-[#8BE2B6]'
                      : 'bg-mc-panel border-mc-line-strong text-mc-ink hover:border-mc-accent'
                  } ${
                    isCurrent
                      ? 'ring-2 ring-mc-accent border-mc-accent'
                      : ''
                  }`}
                >
                  <span className="font-mono text-xs font-bold tabular-nums w-9 shrink-0">
                    Q{i + 1}
                  </span>
                  <span
                    className={`w-4 h-4 rounded-full shrink-0 inline-flex items-center justify-center ${
                      isAnswered
                        ? 'bg-[#266042] text-white dark:bg-[#8BE2B6] dark:text-[#091323]'
                        : isCurrent
                          ? 'border-2 border-mc-accent bg-transparent'
                          : 'border border-mc-line-strong bg-transparent'
                    }`}
                  >
                    {isAnswered && <Check className="w-2.5 h-2.5" />}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-white/80 dark:bg-mc-card border border-mc-line text-[10px] font-mono font-semibold text-mc-sub shrink-0">
                    {card.format}
                  </span>
                  <span className="text-xs font-medium text-mc-ink truncate flex-1">
                    {card.title}
                  </span>
                  {isFlagged && (
                    <span
                      aria-label="Flagged"
                      className="w-2 h-2 rounded-full bg-[#D94F7E] dark:bg-[#F9ADC7] shrink-0"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Footer Reset */}
        {answeredCount > 0 && onResetSession && (
          <div className="pt-2 border-t border-mc-line flex items-center justify-end">
            <button
              type="button"
              onClick={onResetSession}
              className="min-h-[34px] px-3 py-1.5 rounded-xl bg-mc-panel hover:bg-mc-well border border-mc-line-strong text-xs font-semibold text-mc-sub hover:text-mc-ink inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset / Review Again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
