import {useEffect, useRef, useState} from 'react';
import {toCanvas, toDataURL} from 'qrcode';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Printer,
  X,
} from 'lucide-react';

const SHARED_APP_ORIGIN =
  'https://ais-pre-tk4osbjpvdgigjgchughrc-89500495071.us-east1.run.app';
const SONG_FILE = 'Filipino_Christmas_Choir_Songbook_2026.html';

function getDefaultBaseOrigin(): string {
  if (typeof window === 'undefined') return SHARED_APP_ORIGIN;
  const {origin, hostname} = window.location;
  if (hostname.includes('ais-dev-')) return SHARED_APP_ORIGIN;
  return origin || SHARED_APP_ORIGIN;
}

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

interface QrCodeModalProps {
  onClose: () => void;
}

export function QrCodeModal({onClose}: QrCodeModalProps) {
  const [mode, setMode] = useState<'download' | 'direct'>('download');
  const [customUrl, setCustomUrl] = useState<string>(
    () => `${getDefaultBaseOrigin()}/download.html`,
  );
  const [qrReady, setQrReady] = useState(false);
  const [qrError, setQrError] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trimmedUrl = customUrl.trim();
  const isValidUrl = isValidHttpUrl(trimmedUrl);
  const isPrivatePreviewUrl =
    trimmedUrl.includes('ais-dev-') || trimmedUrl.includes('ais-pre-');

  const switchMode = (nextMode: 'download' | 'direct') => {
    setMode(nextMode);
    const base = getDefaultBaseOrigin();
    setCustomUrl(
      nextMode === 'download'
        ? `${base}/download.html`
        : `${base}/${SONG_FILE}`,
    );
  };

  useEffect(() => {
    if (!trimmedUrl) {
      setQrReady(false);
      setQrError('Please enter a web URL starting with https://');
      return;
    }
    if (!isValidUrl) {
      setQrReady(false);
      setQrError('URL must start with https:// or http:// (e.g. https://yoursite.com/download.html)');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    toCanvas(canvas, trimmedUrl, {
      errorCorrectionLevel: 'M',
      margin: 3,
      width: 240,
      color: {
        dark: '#111111',
        light: '#FFFFFF',
      },
    })
      .then(() => {
        if (!cancelled) {
          setQrReady(true);
          setQrError('');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setQrReady(false);
          setQrError(
            err instanceof Error
              ? err.message
              : 'Could not generate QR code for this URL.',
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [trimmedUrl, isValidUrl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(trimmedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = trimmedUrl;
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

  const handleDownloadPosterPng = async () => {
    if (!isValidUrl || !qrReady) return;
    setDownloadStatus('Preparing PNG…');
    try {
      // Generate crisp 720x720 QR code offscreen directly into poster canvas
      const qrCanvas = document.createElement('canvas');
      await toCanvas(qrCanvas, trimmedUrl, {
        errorCorrectionLevel: 'M',
        margin: 3,
        width: 720,
        color: {
          dark: '#111111',
          light: '#FFFFFF',
        },
      });

      const poster = document.createElement('canvas');
      poster.width = 1200;
      poster.height = 1520;
      const ctx = poster.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Cream background
      ctx.fillStyle = '#FAF5EB';
      ctx.fillRect(0, 0, poster.width, poster.height);

      // Burgundy border
      ctx.strokeStyle = '#6D1A28';
      ctx.lineWidth = 18;
      ctx.strokeRect(36, 36, poster.width - 72, poster.height - 72);

      // Gold inner border
      ctx.strokeStyle = '#C59B27';
      ctx.lineWidth = 5;
      ctx.strokeRect(62, 62, poster.width - 124, poster.height - 124);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#7D5F0A';
      ctx.font = 'bold 28px Arial, Tahoma, sans-serif';
      ctx.fillText('OUR LADY OF THE HOLY ROSARY', 600, 150);

      ctx.fillStyle = '#6D1A28';
      ctx.font = 'bold 54px Arial, Tahoma, sans-serif';
      ctx.fillText('Christmas Eve Songbook', 600, 224);

      ctx.fillStyle = '#4A3B3E';
      ctx.font = '28px Arial, Tahoma, sans-serif';
      ctx.fillText('Thursday, December 24, 2026  ·  10:00 PM', 600, 282);
      ctx.font = '24px Arial, Tahoma, sans-serif';
      ctx.fillText('English Mass with Filipino Christmas Songs', 600, 326);

      // Crisp white QR frame
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(210, 378, 780, 780);
      ctx.strokeStyle = '#DFD1B8';
      ctx.lineWidth = 4;
      ctx.strokeRect(210, 378, 780, 780);
      ctx.drawImage(qrCanvas, 240, 408, 720, 720);

      // Instructions
      ctx.fillStyle = '#6D1A28';
      ctx.font = 'bold 38px Arial, Tahoma, sans-serif';
      ctx.fillText(
        mode === 'download' ? 'Scan to Download Songbook' : 'Scan to Open Songbook',
        600,
        1236,
      );

      ctx.fillStyle = '#24191B';
      ctx.font = '25px Arial, Tahoma, sans-serif';
      ctx.fillText(
        'Point your iPhone or Android camera at the QR code above',
        600,
        1292,
      );
      ctx.fillStyle = '#5E4B4F';
      ctx.font = '22px Arial, Tahoma, sans-serif';
      ctx.fillText(
        'Save the HTML file and open it in Safari or Chrome offline.',
        600,
        1334,
      );
      ctx.fillText(
        '2227 Highway 39 North, Louisburg NC  ·  919-340-0556',
        600,
        1406,
      );

      const pngUrl = poster.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = 'Filipino_Christmas_Choir_Songbook_QR_2026.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadStatus('QR poster PNG downloaded!');
      setTimeout(() => setDownloadStatus(''), 2500);
    } catch {
      // Fallback: download plain QR image data URL
      try {
        const plainUrl = await toDataURL(trimmedUrl, {
          errorCorrectionLevel: 'M',
          margin: 3,
          width: 720,
        });
        const link = document.createElement('a');
        link.href = plainUrl;
        link.download = 'Filipino_Christmas_Choir_Songbook_QR_2026.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDownloadStatus('QR image downloaded!');
        setTimeout(() => setDownloadStatus(''), 2500);
      } catch {
        setDownloadStatus('Could not export PNG. Try Print QR Poster.');
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="QR code to download songbook"
      className="qr-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onClose}
    >
      <div
        className="qr-modal-card flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-xl border-2 border-[#C59B27] bg-[#FAF5EB] text-[#24191B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between gap-3 border-b border-[#DFD1B8] bg-[#4F111C] px-5 py-3.5 text-white">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold">
              QR Code — Download Songbook
            </h2>
            <p className="text-xs text-[#F0D78B]">
              Scan with iPhone or Android camera
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR code dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-white/90 hover:bg-white/15"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          {/* Printable Poster Card */}
          <div className="rounded-lg border-2 border-[#6D1A28] bg-white px-5 py-6 text-center">
            <p className="text-[11px] font-bold tracking-[0.08em] text-[#7D5F0A] uppercase">
              Our Lady of the Holy Rosary
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#6D1A28]">
              Filipino Christmas Choir Songbook 2026
            </h3>
            <p className="mt-0.5 text-xs text-[#5E4B4F]">
              Thursday, December 24, 2026 · 10:00 PM
            </p>

            <div className="mx-auto mt-4 flex h-[256px] w-[256px] items-center justify-center rounded-lg border border-[#DFD1B8] bg-white p-2">
              <canvas
                ref={canvasRef}
                width={240}
                height={240}
                aria-label="QR code to download Filipino Christmas Choir Songbook 2026 HTML file"
                className={qrReady ? 'h-[240px] w-[240px]' : 'hidden'}
              />
              {!qrReady && (
                <p className="px-4 text-xs font-medium text-[#6D1A28]">
                  {qrError || 'Generating QR code…'}
                </p>
              )}
            </div>

            <p className="mt-3 text-sm font-bold text-[#24191B]">
              {mode === 'download'
                ? 'Scan to Automatically Download HTML'
                : 'Scan to Open Songbook in Browser'}
            </p>
            <p className="mt-1 text-[11px] text-[#5E4B4F]">
              2227 Highway 39 North, Louisburg NC · 919-340-0556
            </p>
          </div>

          {/* Controls */}
          <div className="no-print mt-4 space-y-3">
            {isPrivatePreviewUrl && (
              <div className="flex items-start gap-2.5 rounded-lg border border-[#C59B27] bg-[#FFF8E6] px-3.5 py-2.5 text-[12px] leading-snug text-[#5A3F06]">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9B6B00]"
                  aria-hidden="true"
                />
                <p>
                  <strong>Important:</strong> This preview link may ask phones to sign in.{' '}
                  <strong>Publish the app</strong> (or upload{' '}
                  <code>{SONG_FILE}</code> to a public host like Netlify Drop / GitHub Pages) and paste the public URL below so anyone can scan it without logging in.
                </p>
              </div>
            )}

            <div className="flex rounded-lg bg-[#EFE4CF] p-1">
              <button
                type="button"
                onClick={() => switchMode('download')}
                className={`flex-1 rounded-md py-2 text-xs font-bold transition-colors ${
                  mode === 'download'
                    ? 'bg-[#6D1A28] text-white'
                    : 'text-[#4F3E41] hover:text-[#24191B]'
                }`}
              >
                Auto-Download Page
              </button>
              <button
                type="button"
                onClick={() => switchMode('direct')}
                className={`flex-1 rounded-md py-2 text-xs font-bold transition-colors ${
                  mode === 'direct'
                    ? 'bg-[#6D1A28] text-white'
                    : 'text-[#4F3E41] hover:text-[#24191B]'
                }`}
              >
                Direct HTML Link
              </button>
            </div>

            <div>
              <label
                htmlFor="qrUrlInput"
                className="block text-xs font-bold text-[#5E4B4F]"
              >
                QR Code Target Link
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  id="qrUrlInput"
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="https://your-public-link.com/download.html"
                  className="min-w-0 flex-1 rounded-md border border-[#DFD1B8] bg-white px-3 py-2 text-xs text-[#24191B] focus:border-[#6D1A28] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  disabled={!isValidUrl}
                  className="inline-flex h-9 items-center gap-1 rounded-md border border-[#DFD1B8] bg-white px-2.5 text-xs font-bold text-[#24191B] hover:bg-[#F3EAD8] disabled:opacity-50 whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
                <a
                  href={isValidUrl ? trimmedUrl : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!isValidUrl}
                  onClick={(e) => {
                    if (!isValidUrl) e.preventDefault();
                  }}
                  className={`inline-flex h-9 items-center gap-1 rounded-md border border-[#DFD1B8] bg-white px-2.5 text-xs font-bold text-[#6D1A28] hover:bg-[#F3EAD8] whitespace-nowrap ${
                    !isValidUrl ? 'pointer-events-none opacity-50' : ''
                  }`}
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Test
                </a>
              </div>
              {downloadStatus && (
                <p className="mt-1.5 text-[11px] font-bold text-[#166534]">
                  {downloadStatus}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadPosterPng}
                disabled={!qrReady}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-[#C59B27] px-3 text-xs font-bold text-[#24191B] hover:bg-[#E7CB77] disabled:opacity-50"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download QR PNG
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                disabled={!qrReady}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-[#6D1A28] px-3 text-xs font-bold text-white hover:bg-[#4F111C] disabled:opacity-50"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print QR Poster
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
