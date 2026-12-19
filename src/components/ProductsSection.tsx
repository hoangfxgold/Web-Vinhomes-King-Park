import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import type { QuickEditTarget, SiteConfig } from '../types/site';
import { useInViewReveal } from '../hooks/useScrollEffects';
import { EditableMediaOverlay, SafeImage } from './EditableElements';

interface ProductsSectionProps {
  config: SiteConfig;
  isEditMode: boolean;
  onQuickEdit: (target: QuickEditTarget) => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
  onSelectInterest: (productLabel: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  config,
  isEditMode,
  onQuickEdit,
  onOpenLightbox,
  onSelectInterest,
}) => {
  const { ref, isVisible } = useInViewReveal<HTMLElement>(0.08);

  return (
    <section
      id="san-pham"
      ref={ref}
      className="py-16 md:py-24 bg-[#F7FAF8] border-b border-[#DFE3E0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div
          className={`text-center max-w-3xl mx-auto mb-14 reveal-base ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
            Hệ sản phẩm thấp tầng
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29]">
            Các sản phẩm tại dự án King Park – Bắc Ninh
          </h2>
        </div>

        <div className="space-y-12">
          {config.products.map((prod, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={prod.id}
                className="bg-white border border-[#DFE3E0] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm"
              >
                {/* Media */}
                <div
                  className={`lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-[#E3ECE5] cursor-zoom-in media-hover-zoom ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                  onClick={() =>
                    onOpenLightbox(prod.imageUrl, prod.title, prod.tagline)
                  }
                >
                  <SafeImage
                    src={prod.imageUrl}
                    alt={prod.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#1F3F29]/85 text-white text-[11px] font-medium rounded-sm">
                    <Maximize2 className="w-3 h-3" />
                    <span>Phóng to</span>
                  </span>
                  <EditableMediaOverlay
                    active={isEditMode}
                    kind="image"
                    label="Đổi ảnh sản phẩm"
                    onClick={() =>
                      onQuickEdit({
                        type: 'image',
                        path: `products.${idx}.imageUrl`,
                        label: `Ảnh ${prod.title}`,
                        currentValue: prod.imageUrl,
                      })
                    }
                  />
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-[#B81D2C] tracking-wide">
                      {prod.code} · Vinhomes King Park
                    </p>
                    <h3 className="mt-1 font-display text-xl md:text-2xl font-extrabold text-[#1F3F29]">
                      {prod.title}
                    </h3>
                    <p className="mt-1 text-sm italic text-[#2F5A3B] font-medium">
                      {prod.tagline}
                    </p>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Size & Area Table */}
                      <div className="md:col-span-5">
                        <p className="text-xs font-bold text-[#1F3F29] mb-2">
                          Thông số kích thước & diện tích
                        </p>
                        <table className="w-full text-left border-collapse text-xs md:text-[13px] border border-[#DFE3E0]">
                          <thead>
                            <tr className="bg-[#E3ECE5] text-[#1F3F29] font-bold">
                              <th className="py-2 px-3">Kích thước (m)</th>
                              <th className="py-2 px-3 text-right">Diện tích (m²)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E9EEEA]">
                            {prod.sizes.map((s, si) => (
                              <tr key={si}>
                                <td className="py-1.5 px-3 tabular-nums text-[#2E3A46]">
                                  {s.size}
                                </td>
                                <td className="py-1.5 px-3 text-right font-semibold tabular-nums text-[#1F3F29]">
                                  {s.area}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Deep Analysis */}
                      <div className="md:col-span-7 space-y-3">
                        <p className="text-xs font-bold text-[#1F3F29]">
                          Đánh giá & phân tích chuyên sâu
                        </p>
                        {prod.analyses.map((a, ai) => (
                          <div key={ai} className="text-xs md:text-[13px] leading-relaxed">
                            <span className="font-bold text-[#2F5A3B]">{a.heading}: </span>
                            <span className="text-[#2E3A46]">{a.content}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectInterest(prod.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B81D2C] hover:bg-[#A00009] text-white text-xs md:text-sm font-bold rounded-sm transition-colors cursor-pointer"
                    >
                      <span>{prod.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
