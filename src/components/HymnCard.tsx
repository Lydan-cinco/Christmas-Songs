import {Bookmark, Maximize2} from 'lucide-react';
import type {ProgramItem} from '../data/program';

export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

const FONT_SIZE_CLASS: Record<FontScale, string> = {
  sm: 'text-[15px] leading-[1.75]',
  md: 'text-[17px] leading-[1.8]',
  lg: 'text-[20px] leading-[1.82]',
  xl: 'text-[23px] leading-[1.85]',
};

interface HymnCardProps {
  item: ProgramItem;
  fontScale: FontScale;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onOpenFocus: (id: string) => void;
}

export function HymnCard({
  item,
  fontScale,
  isBookmarked,
  onToggleBookmark,
  onOpenFocus,
}: HymnCardProps) {
  return (
    <article
      id={item.id}
      className="scroll-mt-32 border-b border-[#E4DCD0] pb-12 pt-10 first:pt-2 dark:border-[#2E2724]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#6B5D51] dark:text-[#B5A594]">
            <span className="tabular-nums font-medium text-[#7F1D1D] dark:text-[#D4AF6A]">
              {item.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.role}</span>
            <span aria-hidden="true">·</span>
            <span>{item.language}</span>
          </div>

          <h3 className="mt-2 font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] tracking-[-0.01em] text-[#1F1B18] dark:text-[#F5EFE6]">
            {item.title}
          </h3>

          {item.subtitle && (
            <p className="mt-1 font-display text-lg italic text-[#6B5D51] dark:text-[#B5A594]">
              {item.subtitle}
            </p>
          )}

          {item.cue && (
            <p className="mt-2 text-[13px] italic text-[#7B6B5B] dark:text-[#A99888]">
              {item.cue}
            </p>
          )}
        </div>

        <div className="no-print flex items-center gap-1 shrink-0 pt-1">
          <button
            type="button"
            onClick={() => onToggleBookmark(item.id)}
            aria-label={
              isBookmarked
                ? `Remove ${item.title} from saved`
                : `Save ${item.title}`
            }
            aria-pressed={isBookmarked}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
              isBookmarked
                ? 'bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#D4AF6A]/15 dark:text-[#D4AF6A]'
                : 'text-[#6B5D51] hover:bg-[#EFE8DC] hover:text-[#1F1B18] dark:text-[#B5A594] dark:hover:bg-[#26201D] dark:hover:text-[#F5EFE6]'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onOpenFocus(item.id)}
            aria-label={`Open ${item.title} in full-screen reading mode`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#6B5D51] transition-colors hover:bg-[#EFE8DC] hover:text-[#1F1B18] dark:text-[#B5A594] dark:hover:bg-[#26201D] dark:hover:text-[#F5EFE6]"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={`mt-7 max-w-[64ch] space-y-6 font-lyrics ${FONT_SIZE_CLASS[fontScale]}`}>
        {item.blocks.map((block, index) => {
          if (block.emphasis === 'pause') {
            return (
              <div key={index} className="pt-2">
                {block.direction && (
                  <p className="mb-3 text-[14px] font-sans italic text-[#7F1D1D] dark:text-[#D4AF6A]">
                    {block.direction}
                  </p>
                )}
                <div className="flex items-center gap-4 text-[12px] font-sans tracking-wide text-[#7B6B5B] dark:text-[#A99888]">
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
                    className="flex items-baseline justify-between gap-4 py-3.5 text-[#1F1B18] dark:text-[#F3ECE1]"
                  >
                    <span className="font-display text-xl font-medium">{line}</span>
                    <span className="font-sans text-[12px] tabular-nums text-[#7B6B5B] dark:text-[#A99888]">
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
                  ? 'rounded-lg bg-[#F3ECE1]/80 px-5 py-4 dark:bg-[#1E1916]'
                  : ''
              }
            >
              {(block.label || block.direction) && (
                <div className="mb-1.5 flex flex-wrap items-center gap-x-2 text-[12px] font-sans font-medium tracking-wide text-[#7F1D1D] dark:text-[#D4AF6A]">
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
                <div className="space-y-0.5 text-[#241F1C] dark:text-[#EFE7DC]">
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
    </article>
  );
}
