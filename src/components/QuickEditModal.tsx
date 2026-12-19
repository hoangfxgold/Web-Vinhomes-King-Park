import React, { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import type { QuickEditTarget } from '../types/site';
import { compressImageFile } from '../utils/media';
import { SafeImage } from './EditableElements';

interface QuickEditModalProps {
  target: QuickEditTarget;
  onSave: (path: string, value: string) => void;
  onClose: () => void;
}

export const QuickEditModal: React.FC<QuickEditModalProps> = ({
  target,
  onSave,
  onClose,
}) => {
  const [value, setValue] = useState(target.currentValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setValue(target.currentValue);
    setError('');
  }, [target]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chọn tệp hình ảnh (.jpg, .png, .webp).');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const dataUrl = await compressImageFile(file, 1440, 0.8);
      setValue(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xử lý ảnh.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={target.label}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D1114]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white text-[#171A1D] rounded-sm shadow-2xl border border-[#E4E2DB] overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#E4E2DB] flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-[#171A1D]">
            {target.label}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-8 h-8 rounded-sm hover:bg-[#F3F1EC] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {target.type === 'image' ? (
            <>
              <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#EFECE5] border border-[#E4E2DB]">
                <SafeImage
                  src={value}
                  alt={target.label}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D4349] mb-1.5">
                  Đường dẫn hình ảnh (URL)
                </label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="https://... hoặc tải ảnh từ máy"
                  className="w-full px-3 py-2 text-sm border border-[#D8D4C9] rounded-sm focus:border-[#9E7B3B] outline-none"
                />
              </div>

              <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F3F1EC] hover:bg-[#EAE6DC] text-[#171A1D] rounded-sm transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{busy ? 'Đang xử lý ảnh...' : 'Tải ảnh từ máy tính'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFile}
                  className="hidden"
                />
              </label>
            </>
          ) : target.type === 'text' && target.multiline ? (
            <textarea
              rows={5}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-[#D8D4C9] rounded-sm focus:border-[#9E7B3B] outline-none leading-relaxed"
            />
          ) : (
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-[#D8D4C9] rounded-sm focus:border-[#9E7B3B] outline-none"
            />
          )}

          {error && <p className="text-xs text-[#9E2A2B]">{error}</p>}
        </div>

        <div className="px-6 py-4 bg-[#FAFAF7] border-t border-[#E4E2DB] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#464D53] hover:text-[#171A1D] cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              onSave(target.path, value);
              onClose();
            }}
            className="px-5 py-2 text-xs font-semibold bg-[#9E7B3B] text-white hover:bg-[#84652D] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            Lưu thay đổi
          </button>
        </div>
      </div>
    </div>
  );
};
