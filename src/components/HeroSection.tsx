import React from 'react';
import { ArrowDownRight, Check } from 'lucide-react';
import type { QuickEditTarget, SiteConfig } from '../types/site';
import { useHeroParallax, useInViewReveal } from '../hooks/useScrollEffects';
import { EditableMediaOverlay, EditableTextButton, SafeImage } from './EditableElements';

interface HeroSectionProps {
  config: SiteConfig;
  isEditMode: boolean;
  onQuickEdit: (target: QuickEditTarget) => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  isEditMode,
  onQuickEdit,
  onNavigate,
}) => {
  const parallaxY = useHeroParallax();
  const { ref: statsRef, isVisible: statsVisible } = useInViewReveal<HTMLDivElement>(0.1);

  return (
    <section aria-label="Banner chính" className="w-full pt-16 bg-white">
      {/* Full-width Official Key Visual Banner */}
      <div className="relative w-full aspect-[16/9] max-h-[82vh] min-h-[380px] bg-[#1F3F29] overflow-hidden">
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY * 0.45}px, 0) scale(1.02)` }}
        >
          <SafeImage
            src={config.hero.keyVisualUrl}
            alt={config.hero.headline}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Subtle bottom scrim strictly for action controls */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F3F29]/85 via-[#1F3F29]/30 to-transparent"
        />

        <EditableMediaOverlay
          active={isEditMode}
          kind="image"
          label="Đổi ảnh Banner Hero"
          positionClass="top-4 right-4"
          onClick={() =>
            onQuickEdit({
              type: 'image',
              path: 'hero.keyVisualUrl',
              label: 'Ảnh Banner chính đầu trang',
              currentValue: config.hero.keyVisualUrl,
            })
          }
        />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-5 md:px-10 flex items-end pb-6 md:pb-10">
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('dang-ky')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#B81D2C] hover:bg-[#A00009] text-white text-sm font-bold rounded-sm shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{config.hero.primaryCta}</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mat-bang')}
              className="inline-flex items-center px-6 py-3 bg-white/95 hover:bg-white text-[#1F3F29] text-sm font-bold rounded-sm shadow-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {config.hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* SSM Group Official Distributor Strip */}
      <div className="bg-[#F7FAF8] border-b border-[#DFE3E0]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold text-[#B81D2C] tracking-wide">
              {config.distributor.label}
              <EditableTextButton
                active={isEditMode}
                label="Sửa nhãn"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'distributor.label',
                    label: 'Nhãn đơn vị phân phối',
                    currentValue: config.distributor.label,
                  })
                }
              />
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1F3F29] leading-tight">
              {config.distributor.companyName}
              <EditableTextButton
                active={isEditMode}
                label="Sửa tên đơn vị"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'distributor.companyName',
                    label: 'Tên đơn vị phân phối',
                    currentValue: config.distributor.companyName,
                  })
                }
              />
            </h1>
            <p className="text-sm md:text-[15px] text-[#2E3A46] leading-relaxed">
              {config.distributor.intro}
              <EditableTextButton
                active={isEditMode}
                label="Sửa mô tả"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'distributor.intro',
                    label: 'Mô tả đơn vị phân phối',
                    currentValue: config.distributor.intro,
                    multiline: true,
                  })
                }
              />
            </p>
            <p className="text-sm text-[#5F6469] leading-relaxed">
              {config.distributor.trainingNote}
              <EditableTextButton
                active={isEditMode}
                label="Sửa ghi chú"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'distributor.trainingNote',
                    label: 'Ghi chú đào tạo / năng lực',
                    currentValue: config.distributor.trainingNote,
                    multiline: true,
                  })
                }
              />
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE3E0] rounded-sm p-6 space-y-3.5 shadow-sm">
            <p className="text-sm font-bold text-[#2F5A3B]">
              {config.distributor.commitmentsTitle || 'Cam kết hỗ trợ từ SSM Group'}
              <EditableTextButton
                active={isEditMode}
                label="Sửa tiêu đề"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'distributor.commitmentsTitle',
                    label: 'Tiêu đề khung cam kết hỗ trợ',
                    currentValue:
                      config.distributor.commitmentsTitle || 'Cam kết hỗ trợ từ SSM Group',
                  })
                }
              />
            </p>
            {config.distributor.commitments.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm text-[#222222]">
                <Check className="w-4 h-4 text-[#2F5A3B] mt-0.5 shrink-0" strokeWidth={2.5} />
                <span className="leading-snug">
                  {item}
                  <EditableTextButton
                    active={isEditMode}
                    label="Sửa dòng"
                    onClick={() =>
                      onQuickEdit({
                        type: 'text',
                        path: `distributor.commitments.${idx}`,
                        label: `Dòng cam kết #${idx + 1}`,
                        currentValue: item,
                      })
                    }
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8-Stat Iconic Strip ("Những con số làm nên đại đô thị") */}
      <div ref={statsRef} className="bg-white border-b border-[#DFE3E0]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-16">
          <div className={`text-center max-w-2xl mx-auto mb-10 reveal-base ${statsVisible ? 'is-visible' : ''}`}>
            <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
              {config.hero.subheadline}
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29]">
              Những con số làm nên đại đô thị
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {config.stats.map((st, idx) => (
              <div
                key={st.id}
                className={`p-5 md:p-6 bg-[#F7FAF8] border border-[#DFE3E0] rounded-sm text-center reveal-base ${
                  idx % 2 === 1 ? 'reveal-delay-1' : ''
                } ${statsVisible ? 'is-visible' : ''}`}
              >
                <div className="font-display text-2xl md:text-4xl font-black text-[#2F5A3B] tabular-nums leading-none">
                  {st.value}
                  {st.unit && (
                    <span className="text-base md:text-xl font-bold text-[#B81D2C] ml-1">
                      {st.unit}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-xs md:text-sm text-[#2E3A46] leading-snug">
                  {st.label}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Strategic Brand Highlights */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 pt-8 border-t border-[#DFE3E0]">
            {config.highlights.map((hl, idx) => (
              <div key={idx} className="text-sm text-[#2E3A46] leading-relaxed">
                <span className="font-display font-bold text-[#2F5A3B] mr-1.5">
                  0{idx + 1}.
                </span>
                {hl}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
