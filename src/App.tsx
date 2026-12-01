import {
  BookOpen,
  Calculator,
  Camera,
  FileCode2,
  FileText,
} from 'lucide-react';
import { useCallback, useState } from 'react';
import { CalculatorSandboxView } from './components/CalculatorSandboxView';
import { DoFileModal } from './components/DoFileModal';
import { ExecutiveSummaryView } from './components/ExecutiveSummaryView';
import { LightboxModal } from './components/LightboxModal';
import { ScreenshotGalleryView } from './components/ScreenshotGalleryView';
import { StudyModulesView } from './components/StudyModulesView';
import { SCREENSHOTS, ScreenshotItem } from './data/meetingMaterial';

type ActiveTab = 'summary' | 'modules' | 'calculator' | 'gallery';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('summary');
  const [activeModuleId, setActiveModuleId] = useState<string>('mod-1');
  const [lightboxItem, setLightboxItem] = useState<ScreenshotItem | null>(null);
  const [doFileOpen, setDoFileOpen] = useState(false);

  const switchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setActiveTab('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevScreenshot = useCallback(() => {
    setLightboxItem((curr) => {
      if (!curr) return null;
      const idx = SCREENSHOTS.findIndex((s) => s.id === curr.id);
      const prevIdx = (idx - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
      return SCREENSHOTS[prevIdx];
    });
  }, []);

  const handleNextScreenshot = useCallback(() => {
    setLightboxItem((curr) => {
      if (!curr) return null;
      const idx = SCREENSHOTS.findIndex((s) => s.id === curr.id);
      const nextIdx = (idx + 1) % SCREENSHOTS.length;
      return SCREENSHOTS[nextIdx];
    });
  }, []);

  const navItems: { id: ActiveTab; label: string; icon: typeof FileText }[] = [
    { id: 'summary', label: 'Ringkasan Eksekutif', icon: FileText },
    { id: 'modules', label: 'Materi & Rumus', icon: BookOpen },
    { id: 'calculator', label: 'Simulator Uji', icon: Calculator },
    { id: 'gallery', label: 'Galeri Screenshot', icon: Camera },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => switchTab('summary')}
            className="flex flex-col text-left cursor-pointer shrink-0"
          >
            <span className="font-serif text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
              Ekonometrika &amp; Stata
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Materi Workshop · Bank_Conventional.xlsx
            </span>
          </button>

          {/* Center: Navigation Tabs */}
          <nav
            aria-label="Navigasi utama"
            className="order-3 flex w-full items-center gap-1 overflow-x-auto border-t border-slate-100 pt-2 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Do-File Utility */}
          <div className="order-2 flex items-center gap-2 lg:order-3 shrink-0">
            <button
              type="button"
              onClick={() => setDoFileOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50/60 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCode2 className="h-4 w-4 text-sky-700 shrink-0" />
              <span>Skrip .do Lengkap</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'summary' && (
          <ExecutiveSummaryView
            onNavigateModule={handleNavigateModule}
            onNavigateTab={switchTab}
            onOpenScreenshot={(item) => setLightboxItem(item)}
          />
        )}

        {activeTab === 'modules' && (
          <StudyModulesView
            activeModuleId={activeModuleId}
            onSelectModule={(id) => {
              setActiveModuleId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenScreenshot={(item) => setLightboxItem(item)}
          />
        )}

        {activeTab === 'calculator' && <CalculatorSandboxView />}

        {activeTab === 'gallery' && (
          <ScreenshotGalleryView
            onOpenScreenshot={(item) => setLightboxItem(item)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>
            Disusun dari rekaman video &amp; transkrip sesi Regresi Data Keuangan Menggunakan Stata (Bimo Saktiawan).
          </span>
          <span className="font-mono tabular-nums">
            8 Modul · {SCREENSHOTS.length} Screenshot HD · Simulator Uji Panel/GMM/2SLS
          </span>
        </div>
      </footer>

      {/* Modals */}
      <LightboxModal
        item={lightboxItem}
        totalCount={SCREENSHOTS.length}
        onClose={() => setLightboxItem(null)}
        onPrev={handlePrevScreenshot}
        onNext={handleNextScreenshot}
      />

      <DoFileModal open={doFileOpen} onClose={() => setDoFileOpen(false)} />
    </div>
  );
}
