import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { QuickEditTarget, SiteConfig } from '../types/site';
import { useInViewReveal } from '../hooks/useScrollEffects';
import { EditableMediaOverlay, SafeImage } from './EditableElements';

interface MasterplanSectionProps {
  config: SiteConfig;
  isEditMode: boolean;
  onQuickEdit: (target: QuickEditTarget) => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export const MasterplanSection: React.FC<MasterplanSectionProps> = ({
  config,
  isEditMode,
  onQuickEdit,
  onOpenLightbox,
}) => {
  const [viewIdx, setViewIdx] = useState(0);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const { ref, isVisible } = useInViewReveal<HTMLElement>(0.08);

  const activeView = config.masterplan.views[viewIdx] || config.masterplan.views[0];
  const activeZone = config.firstWaveZones[activeZoneIdx] || config.firstWaveZones[0];

  return (
    <section
      id="mat-bang"
      ref={ref}
      className="py-16 md:py-24 bg-white border-b border-[#DFE3E0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Heading */}
        <div className={`text-center max-w-3xl mx-auto reveal-base ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
            {config.masterplan.subtitle}
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29]">
            {config.masterplan.title}
          </h2>
          <p className="mt-3 text-sm text-[#5F6469]">
            {config.masterplan.subdivisions.join(' · ')}
          </p>
        </div>

        {/* 4 Boulevards strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {config.masterplan.boulevards.map((blv) => (
            <div
              key={blv.id}
              className="p-5 bg-[#F7FAF8] border border-[#DFE3E0] rounded-sm"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#2F5A3B]">
                  {blv.name}
                </h3>
                <span className="text-xs font-bold text-[#B81D2C] tabular-nums shrink-0">
                  {blv.width}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#5F6469] leading-relaxed">
                {blv.description}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Official Masterplan Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {config.masterplan.views.map((view, idx) => (
            <button
              key={view.id}
              type="button"
              onClick={() => setViewIdx(idx)}
              className={`px-5 py-2.5 text-xs md:text-sm font-bold rounded-sm transition-colors cursor-pointer ${
                idx === viewIdx
                  ? 'bg-[#2F5A3B] text-white shadow-sm'
                  : 'bg-[#F7FAF8] text-[#1F3F29] border border-[#DFE3E0] hover:border-[#2F5A3B]'
              }`}
            >
              {view.tabLabel}
            </button>
          ))}
        </div>

        {activeView && (
          <div className="mt-6 animate-fade-in">
            <div
              onClick={() =>
                onOpenLightbox(activeView.imageUrl, activeView.title, activeView.caption)
              }
              className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#DFE3E0] bg-[#1F3F29] cursor-zoom-in group"
            >
              <SafeImage
                src={activeView.imageUrl}
                alt={activeView.title}
                className="w-full h-full object-contain bg-[#1F3F29]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#B81D2C] text-white text-xs font-bold rounded-sm shadow-lg">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Phóng to mặt bằng</span>
              </span>
              <EditableMediaOverlay
                active={isEditMode}
                kind="image"
                label="Đổi ảnh mặt bằng"
                onClick={() =>
                  onQuickEdit({
                    type: 'image',
                    path: `masterplan.views.${viewIdx}.imageUrl`,
                    label: activeView.title,
                    currentValue: activeView.imageUrl,
                  })
                }
              />
            </div>
            <p className="mt-2.5 text-xs text-center text-[#5F6469] italic">
              {activeView.caption}
            </p>
          </div>
        )}

        {/* 2 FIRST-WAVE ZONES: THỜI ĐẠI & HƯNG THỊNH */}
        <div className="mt-20 pt-14 border-t border-[#DFE3E0]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-1.5">
                Cơ cấu sản phẩm đợt đầu · 1.210 căn thấp tầng
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#1F3F29]">
                Chi tiết phân khu Thời Đại & Hưng Thịnh
              </h3>
            </div>

            <div className="inline-flex p-1 bg-[#E3ECE5] rounded-sm shrink-0">
              {config.firstWaveZones.map((z, idx) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZoneIdx(idx)}
                  className={`px-4 py-2 text-xs md:text-sm font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    idx === activeZoneIdx
                      ? 'bg-[#2F5A3B] text-white shadow-sm'
                      : 'text-[#1F3F29]'
                  }`}
                >
                  {z.title}
                </button>
              ))}
            </div>
          </div>

          {activeZone && (
            <div key={activeZone.id} className="space-y-8 animate-fade-in">
              {/* Zone header stats + narrative */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-xs font-bold text-[#B81D2C]">{activeZone.styleNote}</p>
                  <h4 className="font-display text-2xl font-extrabold text-[#1F3F29]">
                    {activeZone.title}
                  </h4>
                  <p className="text-sm md:text-[15px] text-[#2E3A46] leading-relaxed">
                    {activeZone.summary}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {activeZone.stats.map((s, i) => (
                      <div
                        key={i}
                        className="p-3 bg-[#F7FAF8] border border-[#DFE3E0] rounded-sm text-center"
                      >
                        <div className="font-display text-lg font-extrabold text-[#2F5A3B] tabular-nums">
                          {s.value}
                        </div>
                        <div className="text-[11px] text-[#5F6469]">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <dl className="divide-y divide-[#E9EEEA] border-t border-b border-[#DFE3E0] text-sm">
                    {activeZone.highlights.map((h, i) => (
                      <div key={i} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-[#5F6469] shrink-0">{h.label}</dt>
                        <dd className="font-semibold text-[#222222] sm:text-right">{h.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Official Unit Count Table */}
                <div className="lg:col-span-6 bg-[#F7FAF8] border border-[#DFE3E0] rounded-sm p-5 overflow-x-auto">
                  <p className="text-sm font-bold text-[#1F3F29] mb-3">
                    Bảng cơ cấu diện tích — {activeZone.title}
                  </p>
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[360px]">
                    <thead>
                      <tr className="border-b border-[#2F5A3B]/25 text-[#2F5A3B] font-bold">
                        <th className="py-2 pr-3">Loại hình</th>
                        <th className="py-2 px-3">Mặt tiền (m)</th>
                        <th className="py-2 px-3">Diện tích lô (m²)</th>
                        <th className="py-2 pl-3 text-right">Số căn</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFE3E0]">
                      {activeZone.tableRows.map((r, i) => (
                        <tr key={i} className="hover:bg-white/70">
                          <td className="py-2 pr-3 font-medium text-[#222222]">{r.group}</td>
                          <td className="py-2 px-3 tabular-nums text-[#2E3A46]">{r.frontage}</td>
                          <td className="py-2 px-3 tabular-nums text-[#2E3A46]">{r.area}</td>
                          <td className="py-2 pl-3 text-right font-bold text-[#1F3F29] tabular-nums">
                            {r.count}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Official Perspective & Concept Map */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div
                  onClick={() =>
                    onOpenLightbox(
                      activeZone.perspectiveImage,
                      activeZone.perspectiveCaption
                    )
                  }
                  className={`${
                    activeZone.mapImages.length > 1 ? 'lg:col-span-4' : 'lg:col-span-6'
                  } relative aspect-[16/10] overflow-hidden rounded-sm border border-[#DFE3E0] bg-white cursor-zoom-in media-hover-zoom`}
                >
                  <SafeImage
                    src={activeZone.perspectiveImage}
                    alt={activeZone.perspectiveCaption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent text-xs text-white font-medium">
                    {activeZone.perspectiveCaption}
                  </div>
                  <EditableMediaOverlay
                    active={isEditMode}
                    kind="image"
                    label="Đổi ảnh phối cảnh"
                    onClick={() =>
                      onQuickEdit({
                        type: 'image',
                        path: `firstWaveZones.${activeZoneIdx}.perspectiveImage`,
                        label: `Phối cảnh ${activeZone.title}`,
                        currentValue: activeZone.perspectiveImage,
                      })
                    }
                  />
                </div>

                {activeZone.mapImages.map((mapImg, mi) => (
                  <div
                    key={mi}
                    onClick={() => onOpenLightbox(mapImg.url, mapImg.label)}
                    className={`${
                      activeZone.mapImages.length > 1 ? 'lg:col-span-4' : 'lg:col-span-6'
                    } relative aspect-[16/10] overflow-hidden rounded-sm border border-[#DFE3E0] bg-white cursor-zoom-in`}
                  >
                    <SafeImage
                      src={mapImg.url}
                      alt={mapImg.label}
                      className="w-full h-full object-contain bg-white p-1"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#1F3F29]/85 to-transparent text-[11px] text-white font-medium">
                      {mapImg.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
