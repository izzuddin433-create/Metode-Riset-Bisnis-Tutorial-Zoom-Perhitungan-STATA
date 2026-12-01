import { Camera, Expand, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  SCREENSHOTS,
  ScreenshotCategory,
  ScreenshotItem,
} from '../data/meetingMaterial';

interface ScreenshotGalleryViewProps {
  onOpenScreenshot: (item: ScreenshotItem) => void;
}

export function ScreenshotGalleryView({
  onOpenScreenshot,
}: ScreenshotGalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ScreenshotCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCREENSHOTS.filter((item) => {
      const catOk = selectedCategory === 'all' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.calculationUse.toLowerCase().includes(q) ||
        (item.stataCommand && item.stataCommand.toLowerCase().includes(q)) ||
        item.keyNumbers.some((n) => n.toLowerCase().includes(q)) ||
        item.timestamp.includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              Galeri Screenshot Penting untuk Perhitungan ({SCREENSHOTS.length} Layar)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Tangkapan layar asli 1920×1008 dari video rekaman beserta angka perhitungan Stata dan tabel jurnal.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari perintah, angka, atau topik..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {(['all', 'prep', 'panel', 'advanced', 'refinitiv'] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-sky-700 bg-sky-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Screenshot */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <Camera className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            Tidak ada screenshot yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="mt-3 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((shot) => (
            <article
              key={shot.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-sky-300 hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => onOpenScreenshot(shot)}
                className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-900 text-left cursor-pointer"
              >
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-3 py-2 text-white">
                  <span className="font-mono text-[11px] font-medium tabular-nums">
                    Menit {shot.timestamp}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 text-[11px] backdrop-blur-xs">
                    <Expand className="h-3 w-3" />
                    Perbesar
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                    <span className="font-semibold text-sky-700">
                      #{String(shot.index).padStart(2, '0')}
                    </span>
                    <span className="truncate">{shot.categoryLabel}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-slate-900">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {shot.summary}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Angka Kunci Perhitungan
                  </div>
                  <ul className="space-y-1">
                    {shot.keyNumbers.slice(0, 2).map((num, idx) => (
                      <li
                        key={idx}
                        className="truncate rounded bg-slate-50 px-2 py-1 font-mono text-[11px] text-slate-700 tabular-nums border border-slate-100"
                      >
                        {num}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
