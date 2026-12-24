import {useEffect} from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Minus,
  Moon,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import type {ProgramItem} from '../data/program';
import type {FontScale} from './HymnCard';

const MODAL_FONT_CLASS: Record<FontScale, string> = {
  sm: 'text-[18px] sm:text-[20px] leading-[1.75]',
  md: 'text-[21px] sm:text-[24px] leading-[1.8]',
  lg: 'text-[25px] sm:text-[28px] leading-[1.82]',
  xl: 'text-[28px] sm:text-[34px] leading-[1.8]',
};

interface PresentationModalProps {
  items: ProgramItem[];
  activeIndex: number;
  fontScale: FontScale;
  isDark: boolean;
  bookmarkedIds: string[];
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
  onChangeFontScale: (dir: 'dec' | 'inc') => void;
  onToggleTheme: () => void;
  onToggleBookmark: (id: string) => void;
}

export function PresentationModal({
  items,
  activeIndex,
  fontScale,
  isDark,
  bookmarkedIds,
  onClose,
  onNavigate,
  onChangeFontScale,
  onToggleTheme,
  onToggleBookmark,
}: PresentationModalProps) {
  const item = items[activeIndex];
  const isBookmarked = item ? bookmarkedIds.includes(item.id) : false;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && activeIndex < items.length - 1) {
        onNavigate(activeIndex + 1);
      } else if (event.key === 'ArrowLeft' && activeIndex > 0) {
        onNavigate(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  const prevItem = activeIndex > 0 ? items[activeIndex - 1] : null;
  const nextItem = activeIndex < items.length - 1 ? items[activeIndex + 1] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Reading view: ${item.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#FBF8F3] text-[#1F1B18] dark:bg-[#120F0E] dark:text-[#F3ECE1]"
    >
      {/* Top reader toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E4DCD0] px-4 py-3 sm:px-8 dark:border-[#2E2724]">
        <div className="flex items-center gap-3 min-w-0 text-[13px] text-[#6B5D51] dark:text-[#B5A594]">
          <span className="tabular-nums font-medium text-[#7F1D1D] dark:text-[#D4AF6A] shrink-0">
            {activeIndex + 1} / {items.length}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline truncate">{item.role}</span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onChangeFontScale('dec')}
            aria-label="Decrease text size"
            disabled={fontScale === 'sm'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#4A3F36] transition-colors hover:bg-[#EFE8DC] disabled:opacity-35 dark:text-[#CFC3B5] dark:hover:bg-[#241E1B]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChangeFontScale('inc')}
            aria-label="Increase text size"
            disabled={fontScale === 'xl'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#4A3F36] transition-colors hover:bg-[#EFE8DC] disabled:opacity-35 dark:text-[#CFC3B5] dark:hover:bg-[#241E1B]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(item.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark hymn'}
            aria-pressed={isBookmarked}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
              isBookmarked
                ? 'bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#D4AF6A]/15 dark:text-[#D4AF6A]'
                : 'text-[#4A3F36] hover:bg-[#EFE8DC] dark:text-[#CFC3B5] dark:hover:bg-[#241E1B]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light paper theme' : 'Switch to candlelight dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#4A3F36] transition-colors hover:bg-[#EFE8DC] dark:text-[#CFC3B5] dark:hover:bg-[#241E1B]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reading mode"
            className="ml-1 inline-flex h-10 items-center gap-1.5 rounded-md border border-[#D8CEC0] px-3 text-[13px] font-medium text-[#1F1B18] transition-colors hover:bg-[#EFE8DC] whitespace-nowrap shrink-0 dark:border-[#3A312C] dark:text-[#F3ECE1] dark:hover:bg-[#241E1B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Scrollable centered lyrics canvas */}
      <div className="flex-1 overflow-y-auto px-5 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#6B5D51] dark:text-[#B5A594]">
            <span className="tabular-nums font-medium text-[#7F1D1D] dark:text-[#D4AF6A]">
              {item.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.role}</span>
            <span aria-hidden="true">·</span>
            <span>{item.language}</span>
          </div>

          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#1F1B18] dark:text-[#F7F1E8]">
            {item.title}
          </h2>

          {item.subtitle && (
            <p className="mt-1 font-display text-xl italic text-[#6B5D51] dark:text-[#B5A594]">
              {item.subtitle}
            </p>
          )}

          {item.cue && (
            <p className="mt-3 text-[14px] italic text-[#7B6B5B] dark:text-[#A99888]">
              {item.cue}
            </p>
          )}

          <div className={`mt-10 space-y-8 font-lyrics ${MODAL_FONT_CLASS[fontScale]}`}>
            {item.blocks.map((block, index) => {
              if (block.emphasis === 'pause') {
                return (
                  <div key={index} className="pt-2">
                    {block.direction && (
                      <p className="mb-3 text-[15px] font-sans italic text-[#7F1D1D] dark:text-[#D4AF6A]">
                        {block.direction}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-[13px] font-sans text-[#7B6B5B] dark:text-[#A99888]">
                      <span className="h-px flex-1 bg-[#DED5C7] dark:bg-[#322A26]" aria-hidden="true" />
                      <span>Pause · {block.lines[0]}</span>
                      <span className="h-px flex-1 bg-[#DED5C7] dark:bg-[#322A26]" aria-hidden="true" />
                    </div>
                  </div>
                );
              }

              if (block.emphasis === 'reading') {
                return (
                  <ol
                    key={index}
                    className="divide-y divide-[#EAE2D6] border-y border-[#EAE2D6] dark:divide-[#2D2623] dark:border-[#2D2623]"
                  >
                    {block.lines.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-baseline justify-between gap-4 py-4 font-display text-2xl sm:text-3xl"
                      >
                        <span>{line}</span>
                        <span className="font-sans text-sm tabular-nums text-[#7B6B5B] dark:text-[#A99888]">
                          0{i + 1}
                        </span>
                      </li>
                    ))}
                  </ol>
                );
              }

              const isChorus = block.emphasis === 'chorus' || block.emphasis === 'refrain';

              return (
                <div
                  key={index}
                  className={
                    isChorus
                      ? 'rounded-lg bg-[#F3ECE1]/85 px-6 py-5 dark:bg-[#1E1916]'
                      : ''
                  }
                >
                  {(block.label || block.direction) && (
                    <div className="mb-2 flex flex-wrap items-center gap-x-2 text-[13px] font-sans font-medium tracking-wide text-[#7F1D1D] dark:text-[#D4AF6A]">
                      {block.label && <span>{block.label}</span>}
                      {block.label && block.direction && <span aria-hidden="true">·</span>}
                      {block.direction && (
                        <span className="italic font-normal text-[#6B5D51] dark:text-[#B5A594]">
                          {block.direction}
                        </span>
                      )}
                    </div>
                  )}

                  {block.lines.length > 0 && (
                    <div className="space-y-1 text-[#1F1B18] dark:text-[#F3ECE1]">
                      {block.lines.map((line, lineIdx) => (
                        <p key={lineIdx} className={isChorus ? 'font-medium' : ''}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom prev / next navigation bar */}
      <div className="flex items-center justify-between gap-4 border-t border-[#E4DCD0] px-4 py-3 sm:px-8 dark:border-[#2E2724]">
        <button
          type="button"
          onClick={() => prevItem && onNavigate(activeIndex - 1)}
          disabled={!prevItem}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 text-left text-[13px] text-[#1F1B18] transition-colors hover:bg-[#EFE8DC] disabled:opacity-30 dark:text-[#F3ECE1] dark:hover:bg-[#241E1B] max-w-[46%]"
        >
          <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {prevItem ? prevItem.title : 'Beginning'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => nextItem && onNavigate(activeIndex + 1)}
          disabled={!nextItem}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 text-right text-[13px] text-[#1F1B18] transition-colors hover:bg-[#EFE8DC] disabled:opacity-30 dark:text-[#F3ECE1] dark:hover:bg-[#241E1B] max-w-[46%]"
        >
          <span className="truncate">
            {nextItem ? nextItem.title : 'End of Program'}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
