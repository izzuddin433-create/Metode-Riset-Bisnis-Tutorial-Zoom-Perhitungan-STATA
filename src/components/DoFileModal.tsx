import { Download, FileCode2, X } from 'lucide-react';
import { FULL_DO_FILE } from '../data/meetingMaterial';
import { CopyButton } from './CopyButton';

interface DoFileModalProps {
  open: boolean;
  onClose: () => void;
}

export function DoFileModal({ open, onClose }: DoFileModalProps) {
  if (!open) return null;

  const handleDownload = () => {
    const blob = new Blob([FULL_DO_FILE], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Workshop_Panel_GMM_2SLS.do';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Skrip Do-File Stata Lengkap"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileCode2 className="h-5 w-5 text-sky-700 shrink-0" />
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                Skrip Do-File Stata Lengkap (Bank_Conventional.xlsx)
              </h3>
              <p className="text-xs text-slate-500">
                Urutan sintaks dari impor Excel hingga GMM dan 2SLS sesuai rekaman workshop
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <CopyButton text={FULL_DO_FILE} label="Salin Semua" />
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-700 px-2.5 py-1 text-xs font-medium text-white hover:bg-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh .do</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto bg-slate-950 p-5">
          <pre className="font-mono text-xs leading-relaxed text-slate-100 whitespace-pre">
            {FULL_DO_FILE}
          </pre>
        </div>
      </div>
    </div>
  );
}
