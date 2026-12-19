import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SafeImage } from './EditableElements';

interface LightboxModalProps {
  imageUrl: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  imageUrl,
  title,
  subtitle,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D1114]/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-fade-in"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng xem ảnh"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-6xl w-full flex flex-col items-center gap-4"
      >
        <div className="w-full max-h-[78vh] overflow-hidden rounded-sm bg-[#14191D] flex items-center justify-center">
          <SafeImage
            src={imageUrl}
            alt={title}
            className="max-h-[78vh] w-auto object-contain"
          />
        </div>
        <div className="text-center text-white">
          <h3 className="font-display text-2xl font-medium">{title}</h3>
          {subtitle && <p className="text-sm text-white/70 mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};
