import type { LeadSubmission, SiteConfig } from '../types/site';

export interface ParsedVideoSource {
  kind: 'youtube' | 'vimeo' | 'direct' | 'empty';
  embedUrl?: string;
  directUrl?: string;
}

/**
 * Parses YouTube, Vimeo, MP4/WebM, blob, or data URLs into playable video sources.
 */
export function parseVideoUrl(rawUrl: string): ParsedVideoSource {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) {
    return { kind: 'empty' };
  }

  // Direct IndexedDB / blob / data / video extension
  if (
    trimmed.startsWith('idb:video:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('data:video/') ||
    /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(trimmed)
  ) {
    return { kind: 'direct', directUrl: trimmed };
  }

  // YouTube parsing
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`,
    };
  }

  // Vimeo parsing
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      kind: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Fallback to direct video tag for arbitrary URLs
  return { kind: 'direct', directUrl: trimmed };
}

/**
 * Compresses an uploaded image file via Canvas so it stores safely in localStorage.
 */
export async function compressImageFile(
  file: File,
  maxWidth = 1440,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp hình ảnh.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng hình ảnh không hợp lệ.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function formatVndBillions(valueBillion: number): string {
  if (!Number.isFinite(valueBillion)) return '0';
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: valueBillion % 1 === 0 ? 0 : 1,
    maximumFractionDigits: 2,
  }).format(valueBillion);
}

export function formatVndMillions(valueMillion: number): string {
  if (!Number.isFinite(valueMillion)) return '0';
  return new Intl.NumberFormat('vi-VN', {
    maximumFractionDigits: 1,
  }).format(valueMillion);
}

export function formatAnimatedNumber(value: number, decimals: number): string {
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function exportConfigAsJson(config: SiteConfig): void {
  const blob = new Blob([JSON.stringify(config, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vinhomes-king-park-config-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value: string): string {
  const safe = (value || '').replace(/"/g, '""');
  return `"${safe}"`;
}

export function exportLeadsAsCsv(leads: LeadSubmission[]): void {
  const headers = [
    'Thời gian',
    'Họ và tên',
    'Số điện thoại',
    'Email',
    'Sản phẩm quan tâm',
    'Khung giờ liên hệ',
    'Trạng thái',
    'Ghi chú',
  ];
  const rows = leads.map((lead) =>
    [
      new Date(lead.createdAt).toLocaleString('vi-VN'),
      lead.fullName,
      lead.phone,
      lead.email,
      lead.interest,
      lead.preferredTime,
      lead.status,
      lead.note,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  // Prepend UTF-8 BOM so Microsoft Excel reads Vietnamese characters accurately
  const csvContent = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `khach-hang-king-park-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Immutable helper to set a nested property path on SiteConfig (e.g. "hero.headline").
 */
export function setValueByPath<T>(obj: T, path: string, value: unknown): T {
  const keys = path.split('.');
  const clone = structuredClone(obj) as Record<string, unknown>;
  let current: Record<string, unknown> = clone;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (current[key] === undefined || typeof current[key] !== 'object') {
      return obj;
    }
    current = current[key] as Record<string, unknown>;
  }
  current[keys[keys.length - 1]] = value;
  return clone as T;
}
