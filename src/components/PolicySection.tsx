import React from 'react';
import type { SiteConfig } from '../types/site';
import { useInViewReveal } from '../hooks/useScrollEffects';

interface PolicySectionProps {
  config: SiteConfig;
}

interface TimelineStep {
  step?: string;
  percent: string;
  note?: string;
  timing: string;
  phase: 'land' | 'build' | 'handover';
  wide?: boolean;
}

interface PolicyTimelineRow {
  id: string;
  title: string;
  subtitle?: string;
  landSteps: TimelineStep[];
  buildSteps?: TimelineStep[];
}

const RAW_BUILD_ROWS: PolicyTimelineRow[] = [
  {
    id: 'raw-standard',
    title: 'Tiến độ thanh toán chuẩn',
    landSteps: [
      { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
      { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
      { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
      { step: 'Đợt tiếp theo', percent: '15%', timing: 'T+2 Tháng', phase: 'land' },
      { step: 'Đợt tiếp theo', percent: '15%', timing: 'T+4 Tháng', phase: 'land' },
      { step: 'Đợt tiếp theo', percent: '15%', timing: 'T+6 Tháng', phase: 'land' },
      {
        step: 'Bàn giao',
        percent: '30%',
        note: '+ VAT của 5% tổng giá bán khảo sát + KPBT',
        timing: 'Dự kiến 12/2027',
        phase: 'handover',
        wide: true,
      },
      { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
    ],
  },
  {
    id: 'raw-early',
    title: 'Tiến độ thanh toán sớm',
    landSteps: [
      { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
      { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
      { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
      { step: 'Thanh toán sớm', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
      {
        step: 'Bàn giao',
        percent: '5%',
        note: '+ VAT của 5% tổng giá bán khảo sát + KPBT',
        timing: 'Dự kiến 12/2027',
        phase: 'handover',
        wide: true,
      },
      { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
    ],
  },
  {
    id: 'raw-loan',
    title: 'Tiến độ thanh toán vay ngân hàng HTLS 0%',
    subtitle: 'với tỷ lệ vay tối đa 70% · Phương án lãi suất 0% trong 18 - 24 - 36 tháng',
    landSteps: [
      { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
      { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
      { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
      { step: 'Ngân hàng giải ngân', percent: '70%', timing: 'T+30 ngày', phase: 'land', wide: false },
      {
        step: 'Bàn giao',
        percent: '5%',
        note: '+ VAT của 5% tổng giá bán khảo sát + KPBT',
        timing: 'Dự kiến 12/2027',
        phase: 'handover',
        wide: true,
      },
      { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
    ],
  },
];

const DEFERRED_BUILD_ROWS: PolicyTimelineRow[] = [
  {
    id: 'def-standard',
    title: 'Tiến độ thanh toán chuẩn',
    landSteps: [
      { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
      { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
      { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
      { step: 'Tiền đất', percent: '15%', timing: 'T+2 Tháng', phase: 'land' },
      { step: 'Tiền đất', percent: '15%', timing: 'T+4 Tháng', phase: 'land' },
      { step: 'Tiền đất', percent: '15%', timing: 'T+6 Tháng', phase: 'land' },
      { step: 'Tiền đất', percent: '30%', timing: '12/2027', phase: 'land' },
    ],
    buildSteps: [
      { step: 'Tiền xây', percent: '15%+5%**', timing: 'T+16 tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+19 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+22 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+24 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+26 Tháng', phase: 'build' },
      {
        step: 'Bàn Giao',
        percent: '20%',
        note: '+ VAT của 5% tổng giá bán khảo sát + KPBT',
        timing: 'Bàn Giao',
        phase: 'handover',
        wide: true,
      },
      { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
    ],
  },
  {
    id: 'def-early',
    title: 'Tiến độ thanh toán sớm',
    landSteps: [
      { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
      { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
      { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
      { step: 'Thanh toán sớm', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
    ],
    buildSteps: [
      { step: 'Tiền xây', percent: '15%+5%**', timing: 'T+16 tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+19 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+22 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+24 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+26 Tháng', phase: 'build' },
      {
        step: 'Bàn Giao',
        percent: '20%',
        note: '+ 5% đất + VAT của 5% tổng giá bán khảo sát + KPBT',
        timing: 'Bàn Giao',
        phase: 'handover',
        wide: true,
      },
      { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
    ],
  },
  {
    id: 'def-loan',
    title: 'Tiến độ thanh toán vay ngân hàng HTLS 0%',
    subtitle: 'với tỷ lệ vay tối đa 70% · Phương án lãi suất 0% trong 18 - 24 - 36 tháng',
    landSteps: [
      { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
      { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
      { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
      { step: 'Ngân hàng giải ngân', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
    ],
    buildSteps: [
      { step: 'Tiền xây', percent: '15%+5%**', timing: 'T+16 tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+19 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+22 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+24 Tháng', phase: 'build' },
      { step: 'Tiền xây', percent: '15%', timing: 'T+26 Tháng', phase: 'build' },
      {
        step: 'Bàn Giao',
        percent: '20%',
        note: '+ 5% đất + VAT của 5% tổng giá bán khảo sát + KPBT',
        timing: 'Bàn Giao',
        phase: 'handover',
        wide: true,
      },
      { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
    ],
  },
];

const PHASE_STYLES = {
  land: {
    cap: 'bg-[#B81D2C] text-white',
    dot: 'bg-[#B81D2C] ring-[#F6D7DC]',
    accentText: 'text-[#B81D2C]',
    line: 'bg-[#E3C9CF]',
  },
  build: {
    cap: 'bg-[#2E3A46] text-white',
    dot: 'bg-[#2E3A46] ring-[#D6DCE2]',
    accentText: 'text-[#2E3A46]',
    line: 'bg-[#C9D2DA]',
  },
  handover: {
    cap: 'bg-[#6B1734] text-white',
    dot: 'bg-[#6B1734] ring-[#E8C9D4]',
    accentText: 'text-[#6B1734]',
    line: 'bg-[#D9BFC8]',
  },
} as const;

const TimelineTrack: React.FC<{ steps: TimelineStep[]; tierLabel?: string; tierColor?: string }> = ({
  steps,
  tierLabel,
  tierColor,
}) => (
  <div>
    {tierLabel && (
      <div className="mb-2 flex items-center gap-2">
        <span className={`inline-block w-2.5 h-2.5 rounded-[2px] ${tierColor ?? 'bg-[#B81D2C]'}`} />
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E3A46]">
          {tierLabel}
        </span>
      </div>
    )}

    <div className="overflow-x-auto pb-2 -mx-1 px-1">
      <div className="flex items-stretch w-full min-w-max gap-1.5 md:gap-2">
        {steps.map((s, idx) => {
          const style = PHASE_STYLES[s.phase];
          const isDeposit = s.percent === 'Đặt cọc *';
          const stepHeader = isDeposit ? 'Bước 1' : s.step;
          return (
            <div
              key={`${s.percent}-${s.timing}-${idx}`}
              className={`relative flex flex-col justify-between ${
                s.wide
                  ? 'w-[176px] lg:w-[205px] shrink-0'
                  : 'w-[100px] lg:flex-1 lg:min-w-[96px]'
              }`}
            >
              {/* Top stepped bar cap */}
              <div className="flex flex-col flex-1">
                <div
                  className={`rounded-t-[4px] px-2.5 py-2 flex flex-col items-center justify-center text-center min-h-[58px] ${style.cap}`}
                >
                  {stepHeader && !isDeposit && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-white/85 leading-tight mb-0.5">
                      {stepHeader}
                    </span>
                  )}
                  <span
                    className={`font-display font-extrabold tabular-nums leading-tight ${
                      isDeposit
                        ? 'text-[13px] md:text-sm'
                        : s.percent.length > 6
                          ? 'text-[13px] md:text-[15px]'
                          : 'text-[16px] md:text-[18px]'
                    }`}
                  >
                    {s.percent}
                  </span>
                  {s.note && (
                    <span className="text-[10px] font-medium text-white/90 leading-[1.25] mt-1">
                      {s.note}
                    </span>
                  )}
                </div>

                {/* Soft body anchor down to the timeline axis */}
                <div className="bg-white border-x border-b border-[#E3C9CF]/70 rounded-b-[4px] px-2 py-2 flex-1 flex items-center justify-center text-center">
                  <span className="text-[11px] md:text-xs font-semibold text-[#2E3A46] leading-snug tabular-nums">
                    {s.timing}
                  </span>
                </div>
              </div>

              {/* Axis line + node dot */}
              <div className="relative h-5 flex items-center justify-center mt-1">
                <div
                  className={`absolute top-1/2 -translate-y-1/2 h-[2px] ${style.line} ${
                    idx === 0
                      ? 'left-1/2 right-[-8px]'
                      : idx === steps.length - 1
                        ? 'left-[-8px] right-1/2'
                        : 'left-[-8px] right-[-8px]'
                  }`}
                />
                <span
                  className={`relative z-10 w-2.5 h-2.5 rounded-full ring-4 ${style.dot}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

interface PolicyBoardCardProps {
  boardTitle: string;
  boardTag?: string;
  showDeferredLegend?: boolean;
  rows: PolicyTimelineRow[];
  config: SiteConfig;
}

const PolicyBoardCard: React.FC<PolicyBoardCardProps> = ({
  boardTitle,
  boardTag,
  showDeferredLegend = false,
  rows,
  config,
}) => (
  <article className="bg-white rounded-[14px] shadow-[0_6px_24px_rgba(60,20,30,0.1)] border border-[#E3C9CF]/70 overflow-hidden">
    {/* Board Header: Co-brand King Park | MIK Group + Fund Badge */}
    <div className="px-5 md:px-8 pt-6 pb-5 border-b border-[#E3C9CF]/70 bg-gradient-to-b from-[#FAF7F9] to-white border-t-4 border-t-[#B81D2C]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl md:text-2xl font-black tracking-tight text-[#D94A2B]">
              King Park
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2E3A46]">
              BẮC NINH
            </span>
          </div>
          <span className="hidden sm:inline-block h-5 w-px bg-[#E3C9CF]" aria-hidden="true" />
          <span className="font-display text-base md:text-lg font-extrabold tracking-tight text-[#2E3A46]">
            MIK Group
          </span>
        </div>

        <div className="inline-flex items-center self-start md:self-auto px-4 md:px-5 py-2 rounded-[8px] bg-[#B81D2C] text-white shadow-sm">
          <span className="font-display text-xs md:text-sm font-extrabold uppercase tracking-[0.06em]">
            {boardTitle}
          </span>
        </div>
      </div>

      {(showDeferredLegend || boardTag) && (
        <div className="mt-4 pt-3.5 border-t border-[#E3C9CF]/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          {showDeferredLegend ? (
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-[#2E3A46] font-semibold">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-[2px] bg-[#B81D2C]" />
                Thanh toán tiền đất
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-[2px] bg-[#2E3A46]" />
                Thanh toán tiền xây
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-[2px] bg-[#6B1734]" />
                Bàn giao &amp; GCN
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-4 text-[#2E3A46] font-semibold">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-[2px] bg-[#B81D2C]" />
                Tiến độ thanh toán
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-[2px] bg-[#6B1734]" />
                Bàn giao &amp; GCN
              </span>
            </div>
          )}

          {boardTag && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#EDF4F0] text-[#44705A] border border-[#44705A]/30 text-[11px] font-bold uppercase tracking-wider">
              {boardTag}
            </span>
          )}
        </div>
      )}
    </div>

    {/* Stacked Payment Timelines (ALL 3 visible at once) */}
    <div className="p-4 sm:p-6 md:p-8 space-y-5">
      {rows.map((row, rowIdx) => (
        <div
          key={row.id}
          className="bg-[#F4F1F5] border border-[#E3C9CF]/75 rounded-[10px] p-4 md:p-5"
        >
          <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] bg-[#B81D2C] text-white font-display text-xs font-extrabold tabular-nums shrink-0">
                0{rowIdx + 1}
              </span>
              <h4 className="font-display text-sm md:text-base font-extrabold uppercase tracking-[0.02em] text-[#2E3A46]">
                {row.title}
              </h4>
            </div>
            {row.subtitle && (
              <p className="text-xs font-semibold text-[#B81D2C] sm:text-right pl-8 sm:pl-0">
                {row.subtitle}
              </p>
            )}
          </div>

          <TimelineTrack
            steps={row.landSteps}
            tierLabel={row.buildSteps ? 'Thanh toán tiền đất' : undefined}
            tierColor="bg-[#B81D2C]"
          />

          {row.buildSteps && (
            <>
              {/* Signature Giãn xây 18 tháng bracket divider */}
              <div className="my-3.5 flex items-center gap-3">
                <div className="h-px flex-1 border-t-2 border-dashed border-[#44705A]/45" />
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[6px] bg-[#44705A] text-white shadow-sm">
                  <span className="font-display text-xs font-extrabold uppercase tracking-[0.08em]">
                    Giãn xây 18 tháng
                  </span>
                </div>
                <div className="h-px flex-1 border-t-2 border-dashed border-[#44705A]/45" />
              </div>

              <TimelineTrack
                steps={row.buildSteps}
                tierLabel="Thanh toán tiền xây"
                tierColor="bg-[#2E3A46]"
              />
            </>
          )}
        </div>
      ))}

      {/* Bottom Footnotes + Signature Crimson HTLS 0% Summary Bar */}
      <div className="pt-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-4 bg-[#F6D7DC] border border-[#E3C9CF] rounded-[10px] p-4 md:p-5 flex flex-col justify-center gap-2 text-xs md:text-[13px] text-[#2E3A46] leading-relaxed">
          <p className="font-semibold">{config.policy.depositNote}</p>
          <p className="font-medium text-[#2E3A46]/90">{config.policy.vatNote}</p>
        </div>

        <div className="lg:col-span-8 bg-[#B81D2C] text-white rounded-[10px] p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFE3E3]">
              Hỗ trợ vay tối đa
            </p>
            <div className="font-display text-5xl md:text-[56px] font-black leading-none tracking-tight tabular-nums mt-1 text-white">
              {config.policy.loanMax}
            </div>
          </div>

          <div className="hidden md:block w-px self-stretch bg-white/25" aria-hidden="true" />

          <div className="flex-1 min-w-0">
            <p className="text-xs md:text-[13px] font-semibold text-[#FFE3E3] mb-3 leading-snug">
              Cộng thêm vào giá bán theo các phương án lãi suất 0%
            </p>
            <div className="grid grid-cols-3 gap-2.5 md:gap-3">
              {config.policy.interestSurcharges.map((item, idx) => (
                <div
                  key={`${item.term}-${idx}`}
                  className="border border-white/55 bg-white/10 rounded-[8px] px-2.5 py-2.5 text-center"
                >
                  <div className="text-[11px] font-semibold text-[#FFE3E3] leading-tight">
                    {item.term}
                  </div>
                  <div className="font-display text-lg md:text-2xl font-black text-white tabular-nums mt-1 leading-none">
                    {item.add}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </article>
);

export const PolicySection: React.FC<PolicySectionProps> = ({ config }) => {
  const { ref, isVisible } = useInViewReveal<HTMLElement>(0.08);

  return (
    <section
      id="chinh-sach"
      ref={ref}
      className="py-16 md:py-24 bg-[#EFECF0] border-b border-[#E3C9CF]/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div
          className={`text-center max-w-3xl mx-auto mb-10 md:mb-12 reveal-base ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#2E3A46]">
            {config.policy.title}
          </h2>
          <p className="mt-2.5 text-sm md:text-base font-bold text-[#B81D2C] tabular-nums">
            {config.policy.subtitle}
          </p>
        </div>

        <div className="space-y-8 md:space-y-10">
          <PolicyBoardCard
            boardTitle="Quỹ căn xây thô"
            rows={RAW_BUILD_ROWS}
            config={config}
          />

          <PolicyBoardCard
            boardTitle="Quỹ căn giãn xây"
            boardTag="Giãn xây 18 tháng"
            showDeferredLegend
            rows={DEFERRED_BUILD_ROWS}
            config={config}
          />
        </div>
      </div>
    </section>
  );
};
