import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Sigma,
  Terminal,
} from 'lucide-react';
import {
  SCREENSHOTS,
  ScreenshotItem,
  STUDY_MODULES,
} from '../data/meetingMaterial';
import { CopyButton } from './CopyButton';

interface StudyModulesViewProps {
  activeModuleId: string;
  onSelectModule: (id: string) => void;
  onOpenScreenshot: (item: ScreenshotItem) => void;
}

export function StudyModulesView({
  activeModuleId,
  onSelectModule,
  onOpenScreenshot,
}: StudyModulesViewProps) {
  const currentIndex = Math.max(
    0,
    STUDY_MODULES.findIndex((m) => m.id === activeModuleId)
  );
  const current = STUDY_MODULES[currentIndex];

  const relatedScreens = current.screenshotIds
    .map((id) => SCREENSHOTS.find((s) => s.id === id))
    .filter((s): s is ScreenshotItem => Boolean(s));

  const prevModule = currentIndex > 0 ? STUDY_MODULES[currentIndex - 1] : null;
  const nextModule =
    currentIndex < STUDY_MODULES.length - 1
      ? STUDY_MODULES[currentIndex + 1]
      : null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar Daftar Modul */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-3">
          <div className="px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Kurikulum 8 Modul
          </div>
          <nav className="mt-1 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {STUDY_MODULES.map((mod) => {
              const isActive = mod.id === current.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`flex flex-col rounded-lg border px-3 py-2.5 text-left transition-colors shrink-0 lg:shrink cursor-pointer ${
                    isActive
                      ? 'border-sky-300 bg-sky-50/70 text-slate-900'
                      : 'border-transparent bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span
                      className={
                        isActive ? 'font-semibold text-sky-700' : 'text-slate-500'
                      }
                    >
                      {mod.number}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {mod.timestampRange}
                    </span>
                  </div>
                  <span className="mt-0.5 text-xs font-semibold leading-snug line-clamp-2 max-w-48 lg:max-w-none">
                    {mod.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Konten Modul Aktif */}
      <div className="space-y-6 lg:col-span-8 xl:col-span-9">
        <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          {/* Header Modul */}
          <div className="border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500">
              <span className="font-semibold text-sky-700">{current.number}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" />
                Menit {current.timestampRange}
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
              {current.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-sky-900">
              Tujuan Belajar: {current.goal}
            </p>
          </div>

          {/* Penjelasan Mudah Dipahami */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Penjelasan Konsep &amp; Alur Logika
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {current.plainExplanation}
            </p>
          </div>

          {/* Rumus / Aturan Keputusan */}
          {current.formulaOrRule && (
            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-900">
                <Sigma className="h-4 w-4 text-sky-700" />
                <span>{current.formulaOrRule.label}</span>
              </div>
              <div className="mt-2 overflow-x-auto rounded-lg border border-sky-200/80 bg-white px-3.5 py-2.5 font-mono text-xs font-medium text-slate-900 sm:text-sm tabular-nums">
                {current.formulaOrRule.expression}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-sky-950">
                {current.formulaOrRule.note}
              </p>
            </div>
          )}

          {/* Poin Penting */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Poin Kunci &amp; Angka Acuan
            </h3>
            <ul className="space-y-2.5">
              {current.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/60 p-3 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                  <span className="tabular-nums">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Perintah Stata & Output Sesi */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Sintaks Stata &amp; Ringkasan Output Sesi
            </h3>
            {current.stataCommands.map((cmd, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-200">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    {cmd.label}
                  </span>
                  <CopyButton
                    text={cmd.code}
                    className="border-slate-700! bg-slate-800! text-slate-200! hover:bg-slate-700!"
                  />
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-100">
                  {cmd.code}
                </pre>
                <div className="border-t border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs text-slate-300 tabular-nums">
                  <span className="font-semibold text-emerald-400">Output Aktual: </span>
                  {cmd.outputSummary}
                </div>
              </div>
            ))}
          </div>

          {/* Peringatan / Catatan Kritis */}
          {current.caution && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
              <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-700 shrink-0" />
              <div>
                <span className="font-semibold">Catatan Praktis &amp; Kehati-hatian: </span>
                {current.caution}
              </div>
            </div>
          )}

          {/* Screenshot Perhitungan Terkait */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Screenshot Layar Pendukung ({relatedScreens.length})
              </h3>
              <span className="text-xs text-slate-500">
                Klik gambar untuk zoom detail angka
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {relatedScreens.map((shot) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => onOpenScreenshot(shot)}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left transition-all hover:border-sky-300 hover:bg-white cursor-pointer"
                >
                  <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-900">
                    <img
                      src={shot.src}
                      alt={shot.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent px-3 py-2 text-white">
                      <span className="font-mono text-[11px] tabular-nums">
                        Menit {shot.timestamp}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-white/15 px-1.5 py-0.5 text-[11px] backdrop-blur-xs">
                        <Expand className="h-3 w-3" />
                        Perbesar
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 space-y-1.5">
                    <h4 className="text-xs font-semibold text-slate-900 group-hover:text-sky-800">
                      #{String(shot.index).padStart(2, '0')} · {shot.title}
                    </h4>
                    <p className="text-[11px] leading-relaxed text-slate-600 line-clamp-2">
                      {shot.calculationUse}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigasi Antar Modul */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            {prevModule ? (
              <button
                type="button"
                onClick={() => onSelectModule(prevModule.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>
                  {prevModule.number}: {prevModule.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextModule && (
              <button
                type="button"
                onClick={() => onSelectModule(nextModule.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-800 cursor-pointer"
              >
                <span>
                  Lanjut {nextModule.number}: {nextModule.title}
                </span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
