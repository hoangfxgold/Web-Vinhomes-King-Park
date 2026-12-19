import React, { useState, useEffect } from 'react';
import { Building2, ImagePlus, Pencil, Video } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE6DC] via-[#DFDACD] to-[#D4CFC0] text-[#5C5447] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-2 opacity-50" strokeWidth={1.5} />
        <span className="text-sm font-medium opacity-75 max-w-xs">
          {fallbackTitle || alt || 'Hình ảnh dự án'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};

interface EditableMediaOverlayProps {
  active: boolean;
  kind: 'image' | 'video';
  label: string;
  onClick: () => void;
  positionClass?: string;
}

export const EditableMediaOverlay: React.FC<EditableMediaOverlayProps> = ({
  active,
  kind,
  label,
  onClick,
  positionClass = 'top-3 right-3',
}) => {
  if (!active) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute ${positionClass} z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#14191D]/90 text-[#F6E8C8] border border-[#D4B475]/60 text-xs font-medium shadow-lg hover:bg-[#9E7B3B] hover:text-white transition-colors cursor-pointer whitespace-nowrap`}
    >
      {kind === 'video' ? (
        <Video className="w-3.5 h-3.5" strokeWidth={1.75} />
      ) : (
        <ImagePlus className="w-3.5 h-3.5" strokeWidth={1.75} />
      )}
      <span>{label}</span>
    </button>
  );
};

interface EditableTextButtonProps {
  active: boolean;
  label?: string;
  onClick: () => void;
  dark?: boolean;
}

export const EditableTextButton: React.FC<EditableTextButtonProps> = ({
  active,
  label = 'Sửa chữ',
  onClick,
  dark = false,
}) => {
  if (!active) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 ml-2 rounded text-[11px] font-sans font-medium align-middle transition-colors cursor-pointer whitespace-nowrap ${
        dark
          ? 'bg-[#D4B475]/20 text-[#F0D9A8] border border-[#D4B475]/45 hover:bg-[#D4B475] hover:text-[#14191D]'
          : 'bg-[#F5EFE2] text-[#7A5E29] border border-[#9E7B3B]/35 hover:bg-[#9E7B3B] hover:text-white'
      }`}
    >
      <Pencil className="w-3 h-3" strokeWidth={1.75} />
      <span>{label}</span>
    </button>
  );
};
