import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Check, Pencil } from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from './data/defaultSiteConfig';
import type {
  EditorTabId,
  LeadSubmission,
  QuickEditTarget,
  SiteConfig,
} from './types/site';
import { setValueByPath } from './utils/media';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OverviewSection } from './components/OverviewSection';
import { PolicySection } from './components/PolicySection';
import { MasterplanSection } from './components/MasterplanSection';
import { ProductsSection } from './components/ProductsSection';
import { VideoAndGallerySection } from './components/VideoAndGallerySection';
import { PricingAndCalculatorSection } from './components/PricingAndCalculatorSection';
import { ConsultationForm } from './components/ConsultationForm';
import { LightboxModal } from './components/LightboxModal';
import { QuickEditModal } from './components/QuickEditModal';
import { SiteEditorDrawer } from './components/SiteEditorDrawer';

// New key ensures fresh SSM Group authentic content loads cleanly
const STORAGE_CONFIG_KEY = 'kingpark_ssm_config_v2';
const STORAGE_LEADS_KEY = 'kingpark_leads_v1';

function loadStoredConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    if (!parsed.brandName || !parsed.hero || !parsed.firstWaveZones || !parsed.products) {
      return DEFAULT_SITE_CONFIG;
    }
    const mergedContact = {
      ...DEFAULT_SITE_CONFIG.contact,
      ...(parsed.contact || {}),
    };
    if (!mergedContact.webhookUrl) {
      mergedContact.webhookUrl = DEFAULT_SITE_CONFIG.contact.webhookUrl;
    }
    const mergedDistributor = {
      ...DEFAULT_SITE_CONFIG.distributor,
      ...(parsed.distributor || {}),
    };
    if (!mergedDistributor.commitmentsTitle) {
      mergedDistributor.commitmentsTitle = DEFAULT_SITE_CONFIG.distributor.commitmentsTitle;
    }
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      contact: mergedContact,
      distributor: mergedDistributor,
    } as SiteConfig;
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function loadStoredLeads(): LeadSubmission[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_LEADS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(loadStoredConfig);
  const [leads, setLeads] = useState<LeadSubmission[]>(loadStoredLeads);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTabId>('basic');
  const [quickEditTarget, setQuickEditTarget] = useState<QuickEditTarget | null>(null);
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);
  const [preselectedInterest, setPreselectedInterest] = useState('');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => setToast(message), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      showToast('Bộ nhớ trình duyệt gần đầy. Hãy dùng đường dẫn URL ảnh/video cho nhẹ hơn.');
    }
  }, [config, showToast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LEADS_KEY, JSON.stringify(leads));
    } catch {
      // ignore quota error
    }
  }, [leads]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 640);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleQuickSave = useCallback(
    (path: string, value: string) => {
      setConfig((prev) => setValueByPath(prev, path, value));
      showToast('Đã cập nhật nội dung trực tiếp.');
    },
    [showToast]
  );

  const handleSubmitLead = useCallback(
    (lead: Omit<LeadSubmission, 'id' | 'createdAt' | 'status'>) => {
      const next: LeadSubmission = {
        ...lead,
        id: `lead-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'Mới',
      };
      setLeads((prev) => [next, ...prev]);
      showToast('Đã lưu thông tin đăng ký tư vấn.');
    },
    [showToast]
  );

  const handleSelectInterest = useCallback(
    (productName: string) => {
      setPreselectedInterest(productName);
      handleNavigate('dang-ky');
    },
    [handleNavigate]
  );

  const openEditorWithTab = useCallback((tab: EditorTabId) => {
    setEditorTab(tab);
    setEditorOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      <Header brandName={config.brandName} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection
          config={config}
          isEditMode={isEditMode}
          onQuickEdit={setQuickEditTarget}
          onNavigate={handleNavigate}
        />

        <OverviewSection
          config={config}
          isEditMode={isEditMode}
          onQuickEdit={setQuickEditTarget}
          onOpenLightbox={(url, title, subtitle) => setLightbox({ url, title, subtitle })}
        />

        <PolicySection config={config} />

        <MasterplanSection
          config={config}
          isEditMode={isEditMode}
          onQuickEdit={setQuickEditTarget}
          onOpenLightbox={(url, title, subtitle) => setLightbox({ url, title, subtitle })}
        />

        <ProductsSection
          config={config}
          isEditMode={isEditMode}
          onQuickEdit={setQuickEditTarget}
          onOpenLightbox={(url, title, subtitle) => setLightbox({ url, title, subtitle })}
          onSelectInterest={handleSelectInterest}
        />

        <VideoAndGallerySection
          config={config}
          isEditMode={isEditMode}
          onQuickEdit={setQuickEditTarget}
          onOpenEditorVideo={() => openEditorWithTab('media')}
          onOpenLightbox={(url, title, subtitle) => setLightbox({ url, title, subtitle })}
        />

        <PricingAndCalculatorSection
          config={config}
          onSelectInterest={handleSelectInterest}
        />

        <ConsultationForm
          config={config}
          isEditMode={isEditMode}
          onQuickEdit={setQuickEditTarget}
          preselectedInterest={preselectedInterest}
          onSubmitLead={handleSubmitLead}
          onNavigate={handleNavigate}
          onOpenEditor={() => openEditorWithTab('basic')}
        />
      </main>

      {/* Compact floating edit dock (respects 15% mobile sticky cap) */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 max-w-[calc(100vw-2rem)]">
        {showTopBtn && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Lên đầu trang"
            className="w-10 h-10 shrink-0 rounded-full bg-white border border-[#DFE3E0] text-[#1F3F29] shadow-md hover:border-[#2F5A3B] flex items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => openEditorWithTab('basic')}
          className={`h-10 px-3.5 sm:px-4 rounded-full shadow-lg text-xs font-bold inline-flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
            isEditMode
              ? 'bg-[#B81D2C] text-white border-[#B81D2C]'
              : 'bg-[#1F3F29] text-white border-white/25 hover:bg-[#B81D2C]'
          }`}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>{isEditMode ? 'Đang sửa trang' : 'Chỉnh sửa trang'}</span>
        </button>
      </div>

      {lightbox && (
        <LightboxModal
          imageUrl={lightbox.url}
          title={lightbox.title}
          subtitle={lightbox.subtitle}
          onClose={() => setLightbox(null)}
        />
      )}

      {quickEditTarget && (
        <QuickEditModal
          target={quickEditTarget}
          onSave={handleQuickSave}
          onClose={() => setQuickEditTarget(null)}
        />
      )}

      <SiteEditorDrawer
        open={editorOpen}
        activeTab={editorTab}
        onChangeTab={setEditorTab}
        config={config}
        onChangeConfig={setConfig}
        leads={leads}
        onUpdateLeadStatus={(id, status) =>
          setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
        }
        onDeleteLead={(id) => setLeads((prev) => prev.filter((l) => l.id !== id))}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode((p) => !p)}
        onResetDefault={() => {
          setConfig(DEFAULT_SITE_CONFIG);
          try {
            window.localStorage.removeItem(STORAGE_CONFIG_KEY);
          } catch {
            // ignore
          }
          showToast('Đã khôi phục nội dung gốc SSM Group.');
        }}
        onClose={() => setEditorOpen(false)}
        onToast={showToast}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#1F3F29] text-white text-xs font-semibold rounded-sm shadow-xl border border-white/20 inline-flex items-center gap-2 animate-toast whitespace-nowrap"
        >
          <Check className="w-3.5 h-3.5 text-[#F4A58C]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
