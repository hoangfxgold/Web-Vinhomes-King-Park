import React from 'react';
import { Maximize2 } from 'lucide-react';
import type { QuickEditTarget, SiteConfig } from '../types/site';
import { useInViewReveal } from '../hooks/useScrollEffects';
import { EditableMediaOverlay, EditableTextButton, SafeImage } from './EditableElements';

interface OverviewSectionProps {
  config: SiteConfig;
  isEditMode: boolean;
  onQuickEdit: (target: QuickEditTarget) => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  config,
  isEditMode,
  onQuickEdit,
  onOpenLightbox,
}) => {
  const { ref: ovRef, isVisible: ovVisible } = useInViewReveal<HTMLElement>(0.1);
  const { ref: locRef, isVisible: locVisible } = useInViewReveal<HTMLElement>(0.1);
  const { ref: bnRef, isVisible: bnVisible } = useInViewReveal<HTMLElement>(0.1);

  return (
    <>
      {/* 1. TỔNG QUAN DỰ ÁN */}
      <section
        id="tong-quan"
        ref={ovRef}
        className="py-16 md:py-24 bg-[#F7FAF8] border-b border-[#DFE3E0] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className={`max-w-3xl reveal-base ${ovVisible ? 'is-visible' : ''}`}>
            <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
              Tổng quan dự án
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29] leading-tight">
              {config.overview.title}
              <EditableTextButton
                active={isEditMode}
                label="Sửa tiêu đề"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'overview.title',
                    label: 'Tiêu đề Tổng quan',
                    currentValue: config.overview.title,
                  })
                }
              />
            </h2>
            <p className="mt-4 text-[15px] text-[#2E3A46] leading-relaxed">
              {config.overview.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Two spec tables side by side */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5">
                <h3 className="text-sm font-bold text-[#2F5A3B] pb-3 border-b border-[#DFE3E0]">
                  Thông tin pháp lý & chủ đầu tư
                </h3>
                <dl className="divide-y divide-[#E9EEEA] text-xs md:text-[13px]">
                  {config.overview.legalRows.map((row, idx) => (
                    <div key={idx} className="py-2.5 flex flex-col gap-0.5">
                      <dt className="text-[#5F6469]">{row.label}</dt>
                      <dd className="font-semibold text-[#222222]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5">
                <h3 className="text-sm font-bold text-[#2F5A3B] pb-3 border-b border-[#DFE3E0]">
                  Quy mô & sản phẩm
                </h3>
                <dl className="divide-y divide-[#E9EEEA] text-xs md:text-[13px]">
                  {config.overview.scaleRows.map((row, idx) => (
                    <div key={idx} className="py-2.5 flex flex-col gap-0.5">
                      <dt className="text-[#5F6469]">{row.label}</dt>
                      <dd className="font-semibold text-[#222222] tabular-nums">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Project aerial photo */}
            <div className="lg:col-span-6 flex flex-col">
              <div
                onClick={() =>
                  onOpenLightbox(
                    config.overview.imageUrl,
                    config.overview.title,
                    config.overview.imageCaption
                  )
                }
                className="relative flex-1 min-h-[320px] overflow-hidden rounded-sm border border-[#DFE3E0] bg-white media-hover-zoom cursor-zoom-in group"
              >
                <SafeImage
                  src={config.overview.imageUrl}
                  alt={config.overview.imageCaption}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1F3F29]/90 text-white text-xs font-medium rounded-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Phóng to</span>
                </span>
                <EditableMediaOverlay
                  active={isEditMode}
                  kind="image"
                  label="Đổi ảnh"
                  onClick={() =>
                    onQuickEdit({
                      type: 'image',
                      path: 'overview.imageUrl',
                      label: 'Ảnh mục Tổng quan',
                      currentValue: config.overview.imageUrl,
                    })
                  }
                />
              </div>
              <p className="mt-2.5 text-xs text-[#5F6469]">{config.overview.imageCaption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VỊ TRÍ DỰ ÁN */}
      <section
        id="vi-tri"
        ref={locRef}
        className="py-16 md:py-24 bg-white border-b border-[#DFE3E0] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className={`text-center max-w-2xl mx-auto mb-12 reveal-base ${locVisible ? 'is-visible' : ''}`}>
            <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
              Tọa độ kim cương
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29]">
              {config.location.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Location Map */}
            <div className="lg:col-span-7 flex flex-col">
              <div
                onClick={() =>
                  onOpenLightbox(
                    config.location.mapImageUrl,
                    'Bản đồ vị trí King Park Bắc Ninh',
                    config.location.mapCaption
                  )
                }
                className="relative flex-1 min-h-[340px] rounded-sm overflow-hidden border border-[#DFE3E0] bg-[#F7FAF8] cursor-zoom-in media-hover-zoom group"
              >
                <SafeImage
                  src={config.location.mapImageUrl}
                  alt={config.location.mapCaption}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1F3F29]/90 text-white text-xs font-medium rounded-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Xem bản đồ lớn</span>
                </span>
                <EditableMediaOverlay
                  active={isEditMode}
                  kind="image"
                  label="Đổi bản đồ vị trí"
                  onClick={() =>
                    onQuickEdit({
                      type: 'image',
                      path: 'location.mapImageUrl',
                      label: 'Bản đồ vị trí dự án',
                      currentValue: config.location.mapImageUrl,
                    })
                  }
                />
              </div>
              <p className="mt-2.5 text-xs text-[#5F6469]">{config.location.mapCaption}</p>
            </div>

            {/* 3 Strategic Location Pillars */}
            <div className="lg:col-span-5 space-y-6">
              {config.location.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-5 bg-[#F7FAF8] border border-[#DFE3E0] rounded-sm"
                >
                  <h3 className="text-sm md:text-base font-bold text-[#2F5A3B] mb-2.5">
                    {pillar.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#2E3A46] leading-relaxed">
                    {pillar.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#B81D2C] font-bold mt-0.5">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BẮC NINH – "MÃNH HỔ" KINH TẾ PHÍA BẮC & HẠ TẦNG TƯƠNG LAI */}
      <section
        ref={bnRef}
        className="py-16 md:py-24 bg-[#1F3F29] text-white"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal-base ${bnVisible ? 'is-visible' : ''}`}>
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold text-[#F4A58C] tracking-wide">
                {config.bacNinhGrowth.subtitle}
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white leading-tight">
                {config.bacNinhGrowth.title}
              </h2>
              <p className="text-sm md:text-[15px] text-white/85 leading-relaxed">
                {config.bacNinhGrowth.resolutionText}
              </p>
              <p className="text-sm text-[#D5E3D8] leading-relaxed">
                {config.bacNinhGrowth.laborInsight}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/15">
                <SafeImage
                  src={config.bacNinhGrowth.bannerImageUrl}
                  alt={config.bacNinhGrowth.title}
                  className="w-full h-full object-cover"
                />
                <EditableMediaOverlay
                  active={isEditMode}
                  kind="image"
                  label="Đổi ảnh Bắc Ninh"
                  onClick={() =>
                    onQuickEdit({
                      type: 'image',
                      path: 'bacNinhGrowth.bannerImageUrl',
                      label: 'Ảnh TP. Bắc Ninh về đêm',
                      currentValue: config.bacNinhGrowth.bannerImageUrl,
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* 4 Macro Stats */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {config.bacNinhGrowth.macroStats.map((ms) => (
              <div
                key={ms.id}
                className="p-5 bg-white/8 border border-white/15 rounded-sm text-center"
              >
                <div className="font-display text-2xl md:text-3xl font-extrabold text-[#F4A58C] tabular-nums">
                  {ms.value}
                </div>
                <div className="mt-1.5 text-xs md:text-sm font-medium text-white">
                  {ms.label}
                </div>
                <div className="mt-1 text-xs text-[#D5E3D8]">{ms.rank}</div>
              </div>
            ))}
          </div>

          {/* 4 Infrastructure Catalyst Cards */}
          <div className="mt-14 pt-12 border-t border-white/15">
            <h3 className="font-display text-xl md:text-3xl font-extrabold text-white mb-8">
              {config.bacNinhGrowth.infraTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {config.bacNinhGrowth.infras.map((inf, idx) => (
                <div
                  key={inf.id}
                  className="bg-white text-[#222222] rounded-sm overflow-hidden flex flex-col border border-white/10"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E3ECE5]">
                    <SafeImage
                      src={inf.imageUrl}
                      alt={inf.title}
                      className="w-full h-full object-cover"
                    />
                    <EditableMediaOverlay
                      active={isEditMode}
                      kind="image"
                      label="Đổi ảnh"
                      onClick={() =>
                        onQuickEdit({
                          type: 'image',
                          path: `bacNinhGrowth.infras.${idx}.imageUrl`,
                          label: `Ảnh hạ tầng: ${inf.title}`,
                          currentValue: inf.imageUrl,
                        })
                      }
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h4 className="font-display text-base font-bold text-[#1F3F29]">
                      {inf.title}
                    </h4>
                    <p className="mt-1.5 text-xs md:text-[13px] text-[#5F6469] leading-relaxed">
                      {inf.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
