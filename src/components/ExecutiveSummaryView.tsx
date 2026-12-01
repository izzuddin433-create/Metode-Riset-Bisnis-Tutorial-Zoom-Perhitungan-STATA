import {
  ArrowRight,
  BookOpen,
  Calculator,
  Camera,
  CheckCircle2,
  HelpCircle,
  Layers,
  Terminal,
} from 'lucide-react';
import {
  EXECUTIVE_POINTS,
  METHOD_COMPARISON,
  QA_ITEMS,
  SCREENSHOTS,
  ScreenshotItem,
  WORKFLOW_STAGES,
} from '../data/meetingMaterial';

interface ExecutiveSummaryViewProps {
  onNavigateModule: (moduleId: string) => void;
  onNavigateTab: (tab: 'summary' | 'modules' | 'calculator' | 'gallery') => void;
  onOpenScreenshot: (item: ScreenshotItem) => void;
}

export function ExecutiveSummaryView({
  onNavigateModule,
  onNavigateTab,
  onOpenScreenshot,
}: ExecutiveSummaryViewProps) {
  const featuredScreens = [
    SCREENSHOTS[4], // sum ROA2, d
    SCREENSHOTS[10], // xttest0
    SCREENSHOTS[11], // hausman
    SCREENSHOTS[15], // GMM diagnostics
    SCREENSHOTS[18], // 2SLS xtivreg2
    SCREENSHOTS[19], // Refinitiv Screener
  ].filter(Boolean);

  return (
    <div className="space-y-10">
      {/* Editorial Summary Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 font-mono">
              <span className="text-sky-700 font-semibold uppercase tracking-wider">
                Ringkasan Eksekutif Workshop
              </span>
              <span>·</span>
              <span>Pemateri: Bimo Saktiawan (S1 UNS, S2 UGM)</span>
              <span>·</span>
              <span className="tabular-nums">Durasi Rekaman 63m 52d</span>
            </div>

            <h1 className="font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl leading-snug">
              Panduan Praktis Regresi Data Keuangan Menggunakan Stata: Panel Statis, GMM, 2SLS &amp; Refinitiv Eikon
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Sesi ini membedah alur lengkap pengolahan data keuangan sekunder perbankan (studi kasus{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-slate-800">
                Bank_Conventional.xlsx
              </code>{' '}
              periode 2020–2025, 39 bank) mulai dari pembersihan kolom teks di Stata, pemilihan model Pooled OLS vs
              Random Effects vs Fixed Effects, penanganan pelanggaran asumsi klasik dan endogeneitas, hingga penarikan
              data otomatis di Refinitiv Eikon serta cara membaca tabel jurnal ilmiah.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:w-72 shrink-0">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Sampel Demo
              </div>
              <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                39 Bank
              </div>
              <div className="text-xs text-slate-500 tabular-nums">N = 230–232</div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Model Terpilih
              </div>
              <div className="mt-1 font-mono text-lg font-semibold text-sky-700">
                Random (RE)
              </div>
              <div className="text-xs text-slate-500 tabular-nums">Hausman p = 0.458</div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Modul Belajar
              </div>
              <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                8 Tahap
              </div>
              <div className="text-xs text-slate-500">Sintaks .do siap pakai</div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Screenshot Kunci
              </div>
              <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {SCREENSHOTS.length} Layar
              </div>
              <div className="text-xs text-slate-500">1920×1008 HD</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => onNavigateTab('modules')}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="h-4 w-4" />
            <span>Pelajari Materi Step-by-Step</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('calculator')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calculator className="h-4 w-4 text-sky-700" />
            <span>Buka Simulator Uji Statistik</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('gallery')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="h-4 w-4 text-slate-600" />
            <span>Lihat Semua {SCREENSHOTS.length} Screenshot</span>
          </button>
        </div>
      </section>

      {/* 6 Poin Eksekutif Inti */}
      <section className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              6 Poin Penting Ringkasan Eksekutif
            </h2>
            <p className="text-sm text-slate-600">
              Intisari keputusan metodologis dan teknis yang ditekankan sepanjang pertemuan.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {EXECUTIVE_POINTS.map((point) => (
            <article
              key={point.code}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-sky-700">POIN {point.code}</span>
                  <span className="text-slate-500 tabular-nums">{point.metric}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {point.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Peta Alur Kerja 6 Tahap */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              Alur Kerja End-to-End (Klik Tahap untuk Membuka Materi)
            </h2>
            <p className="text-sm text-slate-600">
              Urutan eksekusi dari file Excel mentah hingga pelaporan tabel regresi publikasi.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_STAGES.map((stage) => (
            <button
              key={stage.step}
              type="button"
              onClick={() => onNavigateModule(stage.moduleId)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-sky-300 hover:bg-sky-50/30 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-slate-900">{stage.step}</span>
                  <span className="text-slate-500 tabular-nums">{stage.time}</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-sky-800">
                    {stage.title}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-700 shrink-0" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {stage.outcome}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 font-mono text-[11px] text-sky-700">
                <Terminal className="h-3 w-3 shrink-0" />
                <span className="truncate">{stage.command}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Tabel Matriks Perbandingan Metode Ekonometrika */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-slate-900">
            Matriks Perbandingan Estimator &amp; Hasil Sesi
          </h2>
          <p className="text-sm text-slate-600">
            Ringkasan kapan menggunakan setiap metode regresi beserta angka aktual pada dataset latihan.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap">
                    Metode
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap">
                    Sintaks Stata
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Kapan Dipakai &amp; Syarat Validitas
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Catatan Hasil Workshop
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {METHOD_COMPARISON.map((row) => (
                  <tr key={row.method} className="align-top hover:bg-slate-50/60">
                    <td className="px-4 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                      {row.method}
                    </td>
                    <td className="px-4 py-3.5">
                      <code className="inline-block rounded bg-slate-100 px-2 py-1 font-mono text-xs text-slate-800 whitespace-nowrap">
                        {row.stataCommand}
                      </code>
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 min-w-60">
                      <p>{row.whenToUse}</p>
                      <p className="mt-1 font-medium text-sky-800">
                        Syarat: {row.keyCriteria}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-700 min-w-56 tabular-nums">
                      {row.sessionNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Screenshot Pilihan untuk Perhitungan */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              Screenshot Kunci untuk Perhitungan &amp; Pembacaan Output
            </h2>
            <p className="text-sm text-slate-600">
              Klik gambar mana saja untuk memperbesar resolusi penuh 1920×1008 dan melihat anotasi angkanya.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('gallery')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lihat semua {SCREENSHOTS.length} screenshot</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredScreens.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => onOpenScreenshot(shot)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all hover:border-sky-300 hover:shadow-sm cursor-pointer"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2.5 bottom-2.5 rounded bg-slate-900/85 px-2 py-0.5 font-mono text-[11px] font-medium text-white tabular-nums">
                  {shot.timestamp}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="text-[11px] font-mono text-sky-700 font-medium">
                    #{String(shot.index).padStart(2, '0')} · {shot.categoryLabel}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-sky-800">
                    {shot.title}
                  </h3>
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-600 tabular-nums line-clamp-2">
                  {shot.keyNumbers[0]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Tanya Jawab Kelas */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-slate-900">
            Sorotan Tanya Jawab Kelas (Q&amp;A)
          </h2>
          <p className="text-sm text-slate-600">
            Pertanyaan praktis peserta terkait error paket Stata, batas instrumen GMM, dan akses database perbankan.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {QA_ITEMS.map((qa) => (
            <div
              key={qa.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <HelpCircle className="h-3.5 w-3.5 text-sky-700" />
                  Penanya: {qa.speaker}
                </span>
                <span className="tabular-nums">Menit {qa.timestamp}</span>
              </div>
              <h3 className="text-sm font-semibold leading-snug text-slate-900">
                &ldquo;{qa.question}&rdquo;
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                {qa.answerSummary}
              </p>
              <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 text-xs text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0" />
                <span>{qa.actionableTakeaway}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Catatan Dataset Kelas */}
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Layers className="mt-0.5 h-5 w-5 text-slate-500 shrink-0" />
          <p className="text-xs leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-800">Konteks Dataset Latihan:</strong> File{' '}
            <code className="font-mono text-slate-800">Bank_Conventional.xlsx</code> berasal dari pengumpulan data
            Kelompok 5 (Dhion, Kevin Alifiano, Arina) mencakup 39 bank konvensional 2020–2025. Pemateri menyarankan
            penambahan observasi hingga minimal <span className="font-mono font-medium">N ≥ 500</span> apabila data
            akan dipakai untuk publikasi jurnal ilmiah.
          </p>
        </div>
      </section>
    </div>
  );
}
