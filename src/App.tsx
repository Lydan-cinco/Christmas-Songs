import {useState} from 'react';
import {Check, Copy, Download, ExternalLink, FileCode2, QrCode, Share2, X} from 'lucide-react';
import {QrCodeModal} from './components/QrCodeModal';

const FILE_NAME = 'Filipino_Christmas_Choir_Songbook_2026.html';
const FILE_URL = `/${FILE_NAME}`;

export default function App() {
  const [showSource, setShowSource] = useState(false);
  const [sourceText, setSourceText] = useState('');
  const [loadingSource, setLoadingSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState('');
  const [showQr, setShowQr] = useState(false);

  const openSourceModal = async () => {
    setShowSource(true);
    if (!sourceText) {
      setLoadingSource(true);
      try {
        const res = await fetch(FILE_URL);
        const text = await res.text();
        setSourceText(text);
      } catch {
        setSourceText('Could not load source preview. Please use the Download HTML button.');
      } finally {
        setLoadingSource(false);
      }
    }
  };

  const handleCopy = async () => {
    try {
      const text = sourceText || (await (await fetch(FILE_URL)).text());
      if (!sourceText) setSourceText(text);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = sourceText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleShareFile = async () => {
    setShareNote('');
    try {
      const res = await fetch(FILE_URL);
      const html = await res.text();
      const file = new File([html], FILE_NAME, {type: 'text/html'});
      if (
        typeof navigator.canShare === 'function' &&
        navigator.canShare({files: [file]}) &&
        typeof navigator.share === 'function'
      ) {
        await navigator.share({
          title: 'Filipino Christmas Choir Songbook 2026',
          text: 'Download this HTML file from Messenger, save it to your phone, and open it using Safari or Chrome.',
          files: [file],
        });
        return;
      }
    } catch {
      // Fall back to direct guidance below
    }
    setShareNote('Click Download HTML, then attach the saved file in Facebook Messenger.');
    setTimeout(() => setShareNote(''), 4000);
  };

  return (
    <div className="flex h-screen flex-col bg-[#FAF5EB] text-[#24191B]">
      {/* Slim Top Delivery Bar */}
      <header className="no-print flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#C59B27] bg-[#4F111C] px-4 py-2.5 text-white shrink-0">
        <div className="min-w-0">
          <p className="truncate font-bold text-sm sm:text-base tracking-tight">
            {FILE_NAME}
          </p>
          <p className="truncate text-[11px] sm:text-xs text-[#F0D78B]">
            {shareNote ||
              'Works in Messenger preview (no JS needed) & offline in Safari / Chrome'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowQr(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E7CB77]/70 bg-[#6D1A28] px-3 text-xs font-bold text-[#FFF4D6] transition-colors hover:bg-[#822031] whitespace-nowrap"
          >
            <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>QR Code</span>
          </button>

          <button
            type="button"
            onClick={openSourceModal}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/30 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
          >
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Code</span>
          </button>

          <button
            type="button"
            onClick={handleShareFile}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/30 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send</span>
          </button>

          <a
            href={FILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/30 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open File</span>
          </a>

          <a
            href={FILE_URL}
            download={FILE_NAME}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#C59B27] px-3.5 text-xs font-bold text-[#24191B] transition-colors hover:bg-[#E7CB77] whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download HTML</span>
          </a>
        </div>
      </header>

      {/* Live Preview of the Exact Standalone HTML Songbook */}
      <main className={`relative flex-1 min-h-0 ${showQr ? 'no-print' : ''}`}>
        <iframe
          src={FILE_URL}
          title="Filipino Christmas Choir Songbook 2026"
          className="h-full w-full border-0 bg-[#FAF5EB]"
        />
      </main>

      {/* Source Code Copy Modal */}
      {showSource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="HTML source code"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowSource(false)}
        >
          <div
            className="flex max-h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border-2 border-[#C59B27] bg-[#FAF5EB] text-[#24191B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#DFD1B8] bg-white px-5 py-3.5">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold text-[#6D1A28]">
                  {FILE_NAME}
                </h2>
                <p className="text-xs text-[#5E4B4F]">
                  Pre-rendered static HTML5, CSS3, and progressive-enhancement JS (zero external dependencies)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSource(false)}
                aria-label="Close code view"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#5E4B4F] hover:bg-[#F3EAD8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-[#DFD1B8] bg-[#F3EAD8] px-5 py-2.5">
              <span className="text-xs font-medium text-[#5E4B4F] tabular-nums">
                {loadingSource
                  ? 'Loading source…'
                  : `${(sourceText.length / 1024).toFixed(1)} KB · 0 external dependencies`}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={loadingSource}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DFD1B8] bg-white px-3 text-xs font-bold text-[#24191B] hover:bg-[#F5E6E8] disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy HTML
                    </>
                  )}
                </button>
                <a
                  href={FILE_URL}
                  download={FILE_NAME}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#6D1A28] px-3.5 text-xs font-bold text-white hover:bg-[#4F111C]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#1D1517] p-4 text-[#F8F1E5]">
              <pre className="whitespace-pre-wrap break-words font-mono text-[11.5px] leading-relaxed">
                {loadingSource ? 'Loading…' : sourceText}
              </pre>
            </div>
          </div>
        </div>
      )}
      {/* QR Code Poster Modal */}
      {showQr && <QrCodeModal onClose={() => setShowQr(false)} />}
    </div>
  );
}
