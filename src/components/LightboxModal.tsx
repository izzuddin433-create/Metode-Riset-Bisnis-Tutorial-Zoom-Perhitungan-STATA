import { ChevronLeft, ChevronRight, Clock, Terminal, X } from 'lucide-react';
import { useEffect } from 'react';
import { ScreenshotItem } from '../data/meetingMaterial';
import { CopyButton } from './CopyButton';

interface LightboxModalProps {
  item: ScreenshotItem | null;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  item,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono">
              <span>Screenshot #{String(item.index).padStart(2, '0')} / {totalCount}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-sky-700 font-medium">
                <Clock className="h-3.5 w-3.5" />
                Menit {item.timestamp}
              </span>
              <span>·</span>
              <span>{item.categoryLabel}</span>
            </div>
            <h3 className="mt-0.5 truncate text-base font-semibold text-slate-900 sm:text-lg">
              {item.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Screenshot sebelumnya"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Screenshot berikutnya"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
          <div className="flex items-center justify-center bg-slate-900 p-2 sm:p-4 lg:col-span-8">
            <img
              src={item.src}
              alt={item.title}
              className="max-h-[68vh] w-full rounded border border-slate-700/60 object-contain bg-white"
            />
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Ringkasan Layar
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.summary}
              </p>
            </div>

            {item.stataCommand && (
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Terminal className="h-3.5 w-3.5 text-sky-700" />
                    Perintah Terkait
                  </span>
                  <CopyButton text={item.stataCommand} />
                </div>
                <pre className="mt-2 overflow-x-auto text-xs leading-relaxed text-slate-800 font-mono whitespace-pre-wrap break-all">
                  {item.stataCommand}
                </pre>
              </div>
            )}

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Angka Kunci pada Layar
              </h4>
              <ul className="mt-2 space-y-1.5">
                {item.keyNumbers.map((num, idx) => (
                  <li
                    key={idx}
                    className="rounded bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-800 tabular-nums border border-slate-100"
                  >
                    {num}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-900">
                Kegunaan untuk Perhitungan
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-sky-950">
                {item.calculationUse}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
