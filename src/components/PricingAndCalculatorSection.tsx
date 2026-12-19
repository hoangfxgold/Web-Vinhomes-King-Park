import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory, SiteConfig } from '../types/site';
import { useInViewReveal } from '../hooks/useScrollEffects';
import { formatVndBillions, formatVndMillions } from '../utils/media';

interface PricingAndCalculatorSectionProps {
  config: SiteConfig;
  onSelectInterest: (productName: string) => void;
}

const FILTER_OPTIONS: Array<'Tất cả' | ProductCategory> = [
  'Tất cả',
  'Liền kề',
  'Shophouse',
  'Biệt thự song lập',
  'Biệt thự đơn lập',
];

export const PricingAndCalculatorSection: React.FC<PricingAndCalculatorSectionProps> = ({
  config,
  onSelectInterest,
}) => {
  const [filter, setFilter] = useState<'Tất cả' | ProductCategory>('Tất cả');
  const { ref, isVisible } = useInViewReveal<HTMLElement>(0.08);

  const [propertyPriceBillion, setPropertyPriceBillion] = useState(7.5);
  const [loanPercent, setLoanPercent] = useState(70);
  const [termYears, setTermYears] = useState(20);
  const [annualRate, setAnnualRate] = useState(8.5);

  const filteredRows = useMemo(() => {
    if (filter === 'Tất cả') return config.pricing.rows;
    return config.pricing.rows.filter((r) => r.category === filter);
  }, [config.pricing.rows, filter]);

  const calc = useMemo(() => {
    const loanAmountBillion = propertyPriceBillion * (loanPercent / 100);
    const equityBillion = propertyPriceBillion - loanAmountBillion;
    const months = termYears * 12;
    const principalMonthlyMillion = (loanAmountBillion * 1000) / months;
    const firstMonthInterestMillion = (loanAmountBillion * 1000 * (annualRate / 100)) / 12;
    const monthlyPaymentAnnuityMillion = (() => {
      const r = annualRate / 100 / 12;
      if (r === 0) return principalMonthlyMillion;
      const p = loanAmountBillion * 1000;
      return (p * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    })();
    return {
      equityBillion,
      loanAmountBillion,
      firstMonthDecliningMillion: principalMonthlyMillion + firstMonthInterestMillion,
      monthlyPaymentAnnuityMillion,
    };
  }, [propertyPriceBillion, loanPercent, termYears, annualRate]);

  return (
    <>
      <section
        id="bang-gia"
        ref={ref}
        className="py-16 md:py-24 bg-white border-b border-[#DFE3E0] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 reveal-base ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
                Bảng giá & công cụ tài chính
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29]">
                {config.pricing.title}
              </h2>
              <p className="mt-2.5 text-sm text-[#5F6469]">{config.pricing.subtitle}</p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#E3ECE5] rounded-sm overflow-x-auto shrink-0">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFilter(opt)}
                  className={`px-3 py-2 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === opt
                      ? 'bg-[#2F5A3B] text-white shadow-sm'
                      : 'text-[#1F3F29] hover:text-[#2F5A3B]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-x-auto border border-[#DFE3E0] rounded-sm">
            <table className="w-full min-w-[740px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#2F5A3B] text-white text-xs font-bold">
                  <th className="py-3.5 px-4">Mã</th>
                  <th className="py-3.5 px-4">Sản phẩm</th>
                  <th className="py-3.5 px-4">Diện tích</th>
                  <th className="py-3.5 px-4">Quy mô</th>
                  <th className="py-3.5 px-4">Giá tham khảo</th>
                  <th className="py-3.5 px-4">Đơn giá</th>
                  <th className="py-3.5 px-4">Tình trạng</th>
                  <th className="py-3.5 px-4 text-right">Đăng ký</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE3E0]">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F7FAF8] transition-colors">
                    <td className="py-3.5 px-4 font-mono text-xs text-[#5F6469] tabular-nums whitespace-nowrap">
                      {row.code}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#1F3F29]">{row.name}</td>
                    <td className="py-3.5 px-4 tabular-nums text-[#2E3A46] whitespace-nowrap">
                      {row.area}
                    </td>
                    <td className="py-3.5 px-4 text-[#2E3A46] whitespace-nowrap">
                      {row.floors}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-[#B81D2C] tabular-nums whitespace-nowrap">
                      {row.priceDisplay}
                    </td>
                    <td className="py-3.5 px-4 text-[#5F6469] tabular-nums whitespace-nowrap">
                      {row.unitPrice}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-[#2F5A3B] whitespace-nowrap">
                      {row.status}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectInterest(`${row.name} (${row.area})`)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#B81D2C] hover:underline cursor-pointer"
                      >
                        <span>Tải giá ưu đãi</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#5F6469]">{config.pricing.disclaimer}</p>

          {/* Interactive Loan Calculator */}
          <div className="mt-12 p-6 md:p-8 bg-[#F7FAF8] border border-[#DFE3E0] rounded-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <p className="text-xs font-bold text-[#B81D2C] mb-1">
                    Ước tính dòng tiền vay ngân hàng
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-extrabold text-[#1F3F29]">
                    Công cụ tính trả góp tối đa 70% · HTLS 0% đến 36 tháng
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-xs md:text-sm mb-2">
                      <label htmlFor="calc-price" className="text-[#2E3A46] font-medium">
                        Giá trị căn
                      </label>
                      <span className="font-bold text-[#1F3F29] tabular-nums">
                        {formatVndBillions(propertyPriceBillion)} tỷ
                      </span>
                    </div>
                    <input
                      id="calc-price"
                      type="range"
                      min={4}
                      max={35}
                      step={0.5}
                      value={propertyPriceBillion}
                      onChange={(e) => setPropertyPriceBillion(Number(e.target.value))}
                      className="king-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs md:text-sm mb-2">
                      <label htmlFor="calc-loan" className="text-[#2E3A46] font-medium">
                        Tỷ lệ vay vốn
                      </label>
                      <span className="font-bold text-[#1F3F29] tabular-nums">
                        {loanPercent}%
                      </span>
                    </div>
                    <input
                      id="calc-loan"
                      type="range"
                      min={10}
                      max={70}
                      step={5}
                      value={loanPercent}
                      onChange={(e) => setLoanPercent(Number(e.target.value))}
                      className="king-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs md:text-sm mb-2">
                      <label htmlFor="calc-term" className="text-[#2E3A46] font-medium">
                        Thời gian vay
                      </label>
                      <span className="font-bold text-[#1F3F29] tabular-nums">
                        {termYears} năm
                      </span>
                    </div>
                    <input
                      id="calc-term"
                      type="range"
                      min={5}
                      max={35}
                      step={1}
                      value={termYears}
                      onChange={(e) => setTermYears(Number(e.target.value))}
                      className="king-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs md:text-sm mb-2">
                      <label htmlFor="calc-rate" className="text-[#2E3A46] font-medium">
                        Lãi suất sau ưu đãi
                      </label>
                      <span className="font-bold text-[#1F3F29] tabular-nums">
                        {annualRate.toFixed(1)}%/năm
                      </span>
                    </div>
                    <input
                      id="calc-rate"
                      type="range"
                      min={6}
                      max={12}
                      step={0.5}
                      value={annualRate}
                      onChange={(e) => setAnnualRate(Number(e.target.value))}
                      className="king-slider"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#DFE3E0] rounded-sm p-6 space-y-4">
                <div className="flex justify-between items-baseline border-b border-[#E9EEEA] pb-3">
                  <span className="text-xs md:text-sm text-[#5F6469]">Vốn tự có ban đầu</span>
                  <span className="font-display text-2xl font-extrabold text-[#1F3F29] tabular-nums">
                    {formatVndBillions(calc.equityBillion)} tỷ
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-[#E9EEEA] pb-3">
                  <span className="text-xs md:text-sm text-[#5F6469]">Số tiền vay dự kiến</span>
                  <span className="font-display text-2xl font-extrabold text-[#2F5A3B] tabular-nums">
                    {formatVndBillions(calc.loanAmountBillion)} tỷ
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-[#E9EEEA] pb-3">
                  <span className="text-xs md:text-sm text-[#5F6469]">
                    Trả đều hàng tháng
                  </span>
                  <span className="text-lg font-extrabold text-[#B81D2C] tabular-nums">
                    {formatVndMillions(calc.monthlyPaymentAnnuityMillion)} tr/tháng
                  </span>
                </div>
                <p className="text-[11px] text-[#5F6469] leading-relaxed">
                  Tháng đầu tiên theo dư nợ giảm dần ước tính khoảng{' '}
                  <strong className="text-[#1F3F29] tabular-nums">
                    {formatVndMillions(calc.firstMonthDecliningMillion)} triệu đồng
                  </strong>
                  . Trong thời gian HTLS 0% (18–36 tháng) khách hàng không phải trả gốc & lãi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 ĐIỂM MẠNH HẤP DẪN ĐẦU TƯ */}
      <section className="py-16 md:py-24 bg-[#F7FAF8] border-b border-[#DFE3E0]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold text-[#B81D2C] tracking-wide mb-2">
              Phân tích giá trị đầu tư
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-[#1F3F29]">
              {config.strengths.title}
            </h2>
            <p className="mt-3 text-sm md:text-[15px] text-[#2E3A46] leading-relaxed">
              {config.strengths.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {config.strengths.items.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white border border-[#DFE3E0] rounded-sm flex items-start gap-4"
              >
                <span className="font-display text-2xl font-black text-[#2F5A3B] tabular-nums shrink-0 leading-none pt-0.5">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#1F3F29]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-[#5F6469] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm font-medium text-[#2F5A3B] max-w-3xl mx-auto leading-relaxed">
            {config.strengths.conclusion}
          </p>
        </div>
      </section>
    </>
  );
};
