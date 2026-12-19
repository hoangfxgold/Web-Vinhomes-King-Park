import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollEffects';

interface HeaderProps {
  brandName: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'tong-quan', label: 'Tổng quan' },
  { id: 'vi-tri', label: 'Vị trí' },
  { id: 'chinh-sach', label: 'Chính sách' },
  { id: 'mat-bang', label: 'Mặt bằng' },
  { id: 'san-pham', label: 'Sản phẩm' },
];

export const Header: React.FC<HeaderProps> = ({ brandName, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DFE3E0] text-[#1F3F29] shadow-sm'
          : 'bg-[#1F3F29]/90 backdrop-blur-sm text-white border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-lg md:text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
        >
          {brandName}
        </button>

        {/* Zone 2: 5 concise single-line nav links matching SSM Group */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer group ${
                scrolled
                  ? 'text-[#2E3A46] hover:text-[#2F5A3B]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
              <span
                className={`absolute left-0 right-0 bottom-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ${
                  scrolled ? 'bg-[#B81D2C]' : 'bg-[#F4A58C]'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('dang-ky')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-white bg-[#B81D2C] hover:bg-[#A00009] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            Nhận bảng giá
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[#B81D2C] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#DFE3E0] text-[#222222] px-6 py-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="block w-full text-left py-3 text-base font-semibold border-b border-[#E3ECE5] last:border-b-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => handleLinkClick('dang-ky')}
              className="w-full py-3 bg-[#B81D2C] text-white text-sm font-bold rounded-sm cursor-pointer"
            >
              Nhận bảng giá
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
