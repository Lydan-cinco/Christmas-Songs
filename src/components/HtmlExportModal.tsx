import {useEffect, useMemo, useState} from 'react';
import {Check, Copy, Download, X} from 'lucide-react';
import {downloadStandaloneHtml, generateStandaloneHtml} from '../utils/exportHtml';

interface HtmlExportModalProps {
  onClose: () => void;
}

export function HtmlExportModal({onClose}: HtmlExportModalProps) {
  const [copied, setCopied] = useState(false);
  const htmlSource = useMemo(() => generateStandaloneHtml(), []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlSource);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = htmlSource;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export standalone HTML booklet"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#D8CEC0] bg-[#FBF8F3] text-[#1F1B18] shadow-xl dark:border-[#342C28] dark:bg-[#171311] dark:text-[#F3ECE1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DCD0] px-6 py-4 dark:border-[#2E2724]">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1B18] dark:text-[#F7F1E8]">
              Standalone HTML Booklet
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6B5D51] dark:text-[#B5A594]">
              One self-contained HTML file with the parish header, program outline, all lyrics, candlelight mode, and print styling.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close HTML export dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#5C4F44] hover:bg-[#EFE8DC] dark:text-[#CFC3B5] dark:hover:bg-[#26201D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DCD0] bg-[#F3ECE1]/60 px-6 py-3 dark:border-[#2E2724] dark:bg-[#1E1916]">
          <span className="text-[12px] text-[#6B5D51] tabular-nums dark:text-[#B5A594]">
            our-lady-of-the-holy-rosary-christmas.html · {(htmlSource.length / 1024).toFixed(1)} KB
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#D4C9BA] bg-[#FBF8F3] px-3.5 text-[13px] font-medium text-[#1F1B18] transition-colors hover:bg-[#EFE8DC] whitespace-nowrap dark:border-[#3A312C] dark:bg-[#171311] dark:text-[#F3ECE1] dark:hover:bg-[#241E1B]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#166534] dark:text-[#86EFAC]" aria-hidden="true" />
                  Copied HTML
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy HTML
                </>
              )}
            </button>
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#7F1D1D] px-4 text-[13px] font-medium text-[#FDF9F4] transition-colors hover:bg-[#651717] whitespace-nowrap dark:bg-[#D4AF6A] dark:text-[#17120E] dark:hover:bg-[#E0BE7C]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download .html
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#F7F3EC] p-5 dark:bg-[#110E0D]">
          <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-[#352E28] dark:text-[#D5C9BA]">
            {htmlSource}
          </pre>
        </div>
      </div>
    </div>
  );
}
