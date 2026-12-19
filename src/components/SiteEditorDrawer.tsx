import React, { useRef, useState } from 'react';
import {
  Download,
  ImagePlus,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import type {
  EditorTabId,
  LeadSubmission,
  PricingRow,
  ProductCategory,
  SiteConfig,
} from '../types/site';
import {
  compressImageFile,
  exportConfigAsJson,
  exportLeadsAsCsv,
  parseVideoUrl,
} from '../utils/media';
import {
  deleteVideoRecord,
  extractIdbVideoId,
  formatFileSize,
  saveVideoBlob,
} from '../utils/videoStorage';
import { useResolvedVideoUrl } from '../hooks/useResolvedVideoUrl';
import { SafeImage } from './EditableElements';
import { sendLeadToWebhook } from './ConsultationForm';

interface SiteEditorDrawerProps {
  open: boolean;
  activeTab: EditorTabId;
  onChangeTab: (tab: EditorTabId) => void;
  config: SiteConfig;
  onChangeConfig: (next: SiteConfig) => void;
  leads: LeadSubmission[];
  onUpdateLeadStatus: (id: string, status: LeadSubmission['status']) => void;
  onDeleteLead: (id: string) => void;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onResetDefault: () => void;
  onClose: () => void;
  onToast: (msg: string) => void;
}

const TABS: Array<{ id: EditorTabId; label: string }> = [
  { id: 'basic', label: 'Hero & Liên hệ' },
  { id: 'overview', label: 'Tổng quan & Vị trí' },
  { id: 'masterplan', label: 'Mặt bằng & PK' },
  { id: 'media', label: 'Video & Ảnh' },
  { id: 'products', label: 'Sản phẩm & Giá' },
  { id: 'leads', label: 'Khách đăng ký' },
  { id: 'backup', label: 'Sao lưu' },
];

const InputLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <label className="block text-[11px] font-bold text-[#2E3A46] mb-1">
    {children}
  </label>
);

const TextInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    className={`w-full px-3 py-2 text-sm bg-white border border-[#DFE3E0] rounded-sm text-[#222222] focus:border-[#2F5A3B] outline-none ${
      props.className || ''
    }`}
  />
);

const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea
    {...props}
    className={`w-full px-3 py-2 text-sm bg-white border border-[#DFE3E0] rounded-sm text-[#222222] focus:border-[#2F5A3B] outline-none resize-y leading-relaxed ${
      props.className || ''
    }`}
  />
);

const ImageField: React.FC<{
  label: string;
  value: string;
  onChange: (url: string) => void;
  onToast: (msg: string) => void;
}> = ({ label, value, onChange, onToast }) => {
  const [busy, setBusy] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast('Vui lòng chọn đúng tệp hình ảnh.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await compressImageFile(file, 1440, 0.8);
      onChange(dataUrl);
      onToast('Đã tải ảnh mới lên.');
    } catch {
      onToast('Không thể nén ảnh này.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <InputLabel>{label}</InputLabel>
      <div className="flex items-start gap-3">
        <div className="w-24 h-16 shrink-0 rounded-sm overflow-hidden border border-[#DFE3E0] bg-[#E3ECE5]">
          <SafeImage src={value} alt={label} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <TextInput
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Dán đường dẫn ảnh URL..."
          />
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#E3ECE5] hover:bg-[#D5E3D8] text-[#1F3F29] rounded-sm cursor-pointer">
            <ImagePlus className="w-3.5 h-3.5" />
            <span>{busy ? 'Đang xử lý...' : 'Tải ảnh từ máy'}</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
};

export const SiteEditorDrawer: React.FC<SiteEditorDrawerProps> = ({
  open,
  activeTab,
  onChangeTab,
  config,
  onChangeConfig,
  leads,
  onUpdateLeadStatus,
  onDeleteLead,
  isEditMode,
  onToggleEditMode,
  onResetDefault,
  onClose,
  onToast,
}) => {
  const jsonInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [testingWebhook, setTestingWebhook] = useState(false);
  const resolvedVideo = useResolvedVideoUrl(config.video.url);

  if (!open) return null;

  const updateSection = <K extends keyof SiteConfig>(section: K, value: SiteConfig[K]) => {
    onChangeConfig({ ...config, [section]: value });
  };

  const handleVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const isVideoMime = file.type.startsWith('video/');
    const isVideoExt = /\.(mp4|webm|ogg|mov|m4v)$/i.test(file.name);
    if (!isVideoMime && !isVideoExt) {
      input.value = '';
      onToast('Vui lòng chọn tệp video (.mp4, .webm, .mov).');
      return;
    }

    setUploadingVideo(true);
    try {
      const { url, meta } = await saveVideoBlob(file, 'main');
      updateSection('video', { ...config.video, url });
      onToast(`Đã lưu video ${meta.name} (${formatFileSize(meta.size)}) ngay trên trình duyệt.`);
    } catch (err) {
      onToast(
        err instanceof Error
          ? err.message
          : 'Không thể lưu tệp video này. Bạn có thể thử tệp nhẹ hơn hoặc dán link YouTube.'
      );
    } finally {
      setUploadingVideo(false);
      input.value = '';
    }
  };

  const handleClearVideo = async () => {
    const idbId = extractIdbVideoId(config.video.url);
    if (idbId) {
      await deleteVideoRecord(idbId);
    }
    updateSection('video', { ...config.video, url: '' });
    onToast('Đã xóa video dự án.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteConfig;
        if (!parsed.brandName || !parsed.hero || !parsed.pricing) {
          onToast('Tệp JSON không đúng cấu trúc trang.');
          return;
        }
        onChangeConfig(parsed);
        onToast('Đã nhập cấu hình từ tệp JSON.');
      } catch {
        onToast('Tệp JSON không hợp lệ.');
      }
    };
    reader.readAsText(file);
  };

  const parsedVideo = parseVideoUrl(config.video.url);

  const addPricingRow = () => {
    const newRow: PricingRow = {
      id: `pr-${Date.now()}`,
      code: 'NEW-01',
      name: 'Sản phẩm mới',
      category: 'Liền kề',
      area: '75 m²',
      floors: '5 tầng + tum',
      priceDisplay: 'Liên hệ',
      unitPrice: 'Đang cập nhật',
      status: 'Còn bảng hàng',
    };
    updateSection('pricing', { ...config.pricing, rows: [...config.pricing.rows, newRow] });
  };

  const addGalleryItem = () => {
    updateSection('gallery', [
      ...config.gallery,
      {
        id: `g-${Date.now()}`,
        title: 'Ảnh dự án mới',
        category: 'Phối cảnh',
        imageUrl: config.hero.keyVisualUrl,
      },
    ]);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] animate-fade-in"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Trình chỉnh sửa trang"
        className="relative z-10 w-full max-w-2xl bg-[#F7FAF8] text-[#222222] h-full flex flex-col shadow-2xl border-l border-[#DFE3E0]"
      >
        <div className="px-6 py-4 bg-white border-b border-[#DFE3E0] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#1F3F29]">
              Trình chỉnh sửa trang
            </h2>
            <p className="text-xs text-[#5F6469]">
              Sửa trực tiếp nội dung, thay ảnh & video — tự động lưu trên trình duyệt.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleEditMode}
              className={`px-3 py-1.5 text-xs font-bold rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                isEditMode
                  ? 'bg-[#B81D2C] text-white border-[#B81D2C]'
                  : 'bg-white text-[#1F3F29] border-[#2F5A3B] hover:bg-[#E3ECE5]'
              }`}
            >
              {isEditMode ? 'Đang bật sửa trực tiếp' : 'Bật sửa trên trang'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="w-9 h-9 rounded-sm hover:bg-[#E3ECE5] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-6 bg-white border-b border-[#DFE3E0] flex items-center gap-1 overflow-x-auto shrink-0">
          {TABS.map((t) => {
            const active = activeTab === t.id;
            const badge = t.id === 'leads' && leads.length > 0 ? ` (${leads.length})` : '';
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTab(t.id)}
                className={`px-3 py-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#B81D2C] text-[#B81D2C]'
                    : 'border-transparent text-[#5F6469] hover:text-[#1F3F29]'
                }`}
              >
                {t.label}
                {badge}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === 'basic' && (
            <>
              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#1F3F29]">Hero Banner & Thương hiệu</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <InputLabel>Tên thương hiệu (Header)</InputLabel>
                    <TextInput
                      value={config.brandName}
                      onChange={(e) => onChangeConfig({ ...config, brandName: e.target.value })}
                    />
                  </div>
                  <div>
                    <InputLabel>Nút hành động chính</InputLabel>
                    <TextInput
                      value={config.hero.primaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...config.hero, primaryCta: e.target.value })
                      }
                    />
                  </div>
                </div>
                <ImageField
                  label="Ảnh Banner chính đầu trang"
                  value={config.hero.keyVisualUrl}
                  onChange={(url) => updateSection('hero', { ...config.hero, keyVisualUrl: url })}
                  onToast={onToast}
                />
                <div>
                  <InputLabel>Đơn vị phân phối</InputLabel>
                  <TextInput
                    value={config.distributor.companyName}
                    onChange={(e) =>
                      updateSection('distributor', {
                        ...config.distributor,
                        companyName: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Mô tả đơn vị phân phối</InputLabel>
                  <TextArea
                    rows={3}
                    value={config.distributor.intro}
                    onChange={(e) =>
                      updateSection('distributor', { ...config.distributor, intro: e.target.value })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Ghi chú đào tạo / thông tin bổ sung</InputLabel>
                  <TextArea
                    rows={3}
                    value={config.distributor.trainingNote}
                    onChange={(e) =>
                      updateSection('distributor', {
                        ...config.distributor,
                        trainingNote: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="pt-3 border-t border-[#E9EEEA] space-y-3">
                  <div>
                    <InputLabel>Tiêu đề khung cam kết hỗ trợ</InputLabel>
                    <TextInput
                      value={config.distributor.commitmentsTitle || ''}
                      placeholder="Cam kết hỗ trợ từ..."
                      onChange={(e) =>
                        updateSection('distributor', {
                          ...config.distributor,
                          commitmentsTitle: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <InputLabel>Các dòng cam kết hỗ trợ</InputLabel>
                    {config.distributor.commitments.map((item, idx) => (
                      <TextInput
                        key={idx}
                        value={item}
                        onChange={(e) => {
                          const next = [...config.distributor.commitments];
                          next[idx] = e.target.value;
                          updateSection('distributor', {
                            ...config.distributor,
                            commitments: next,
                          });
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#1F3F29]">Thông tin liên hệ</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <InputLabel>Hotline</InputLabel>
                    <TextInput
                      value={config.contact.hotline}
                      onChange={(e) =>
                        updateSection('contact', { ...config.contact, hotline: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <InputLabel>Email</InputLabel>
                    <TextInput
                      value={config.contact.email}
                      onChange={(e) =>
                        updateSection('contact', { ...config.contact, email: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <InputLabel>Địa chỉ trụ sở</InputLabel>
                  <TextInput
                    value={config.contact.address}
                    onChange={(e) =>
                      updateSection('contact', { ...config.contact, address: e.target.value })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Tiêu đề form đăng ký</InputLabel>
                  <TextInput
                    value={config.contact.title}
                    onChange={(e) =>
                      updateSection('contact', { ...config.contact, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Mô tả phụ form đăng ký</InputLabel>
                  <TextArea
                    rows={2}
                    value={config.contact.subtitle}
                    onChange={(e) =>
                      updateSection('contact', { ...config.contact, subtitle: e.target.value })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Dòng chính sách bảo mật (dưới nút gửi)</InputLabel>
                  <TextArea
                    rows={2}
                    value={config.contact.privacyText}
                    onChange={(e) =>
                      updateSection('contact', { ...config.contact, privacyText: e.target.value })
                    }
                  />
                </div>
                <div className="pt-3 border-t border-[#E9EEEA] space-y-2.5">
                  <InputLabel>Link Webhook Google Sheets &amp; Email (Apps Script /exec)</InputLabel>
                  <TextInput
                    value={config.contact.webhookUrl || ''}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    onChange={(e) =>
                      updateSection('contact', { ...config.contact, webhookUrl: e.target.value })
                    }
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-[#5F6469]">
                      {config.contact.webhookUrl
                        ? 'Đã kết nối — mọi đăng ký sẽ tự gửi về Google Sheets & Email.'
                        : 'Chưa gắn link Webhook.'}
                    </span>
                    <button
                      type="button"
                      disabled={testingWebhook || !config.contact.webhookUrl?.trim()}
                      onClick={async () => {
                        setTestingWebhook(true);
                        try {
                          await sendLeadToWebhook(config.contact.webhookUrl || '', {
                            fullName: 'Khách hàng thử nghiệm',
                            phone: '0900000000',
                            email: config.contact.email,
                            interest: 'Kiểm tra kết nối form',
                            preferredTime: 'Bất cứ lúc nào',
                            note: 'Dòng test tự động từ landing page Vinhomes King Park',
                            source: 'Test kết nối',
                          });
                          onToast('Đã gửi dòng test — hãy kiểm tra Google Sheets và hộp thư Email.');
                        } catch {
                          onToast('Không gửi được dòng test. Kiểm tra lại kết nối mạng hoặc link /exec.');
                        } finally {
                          setTestingWebhook(false);
                        }
                      }}
                      className="px-3 py-1.5 text-xs font-bold bg-[#E3ECE5] hover:bg-[#D5E3D8] text-[#1F3F29] rounded-sm disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      {testingWebhook ? 'Đang gửi thử...' : 'Gửi test về Sheets'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#1F3F29]">Chân trang (Footer)</h3>
                <div>
                  <InputLabel>Tên công ty hiển thị ở chân trang</InputLabel>
                  <TextInput
                    value={config.contact.companyFullName}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...config.contact,
                        companyFullName: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Mô tả ngắn công ty</InputLabel>
                  <TextArea
                    rows={2}
                    value={config.contact.companyDesc}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...config.contact,
                        companyDesc: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Dòng lĩnh vực & quy mô</InputLabel>
                  <TextArea
                    rows={2}
                    value={config.contact.scaleText}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...config.contact,
                        scaleText: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Dòng bản quyền (Copyright)</InputLabel>
                  <TextInput
                    value={config.contact.copyrightNote}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...config.contact,
                        copyrightNote: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1F3F29]">8 Con số đại đô thị</h3>
                {config.stats.map((s, idx) => (
                  <div key={s.id} className="grid grid-cols-4 gap-2">
                    <TextInput
                      value={s.value}
                      onChange={(e) => {
                        const next = [...config.stats];
                        next[idx] = { ...s, value: e.target.value };
                        updateSection('stats', next);
                      }}
                    />
                    <TextInput
                      value={s.unit}
                      placeholder="đơn vị"
                      onChange={(e) => {
                        const next = [...config.stats];
                        next[idx] = { ...s, unit: e.target.value };
                        updateSection('stats', next);
                      }}
                    />
                    <TextInput
                      className="col-span-2"
                      value={s.label}
                      onChange={(e) => {
                        const next = [...config.stats];
                        next[idx] = { ...s, label: e.target.value };
                        updateSection('stats', next);
                      }}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'overview' && (
            <>
              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#1F3F29]">Tổng quan & Vị trí</h3>
                <div>
                  <InputLabel>Tiêu đề Tổng quan</InputLabel>
                  <TextInput
                    value={config.overview.title}
                    onChange={(e) =>
                      updateSection('overview', { ...config.overview, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <InputLabel>Mô tả Tổng quan</InputLabel>
                  <TextArea
                    rows={3}
                    value={config.overview.description}
                    onChange={(e) =>
                      updateSection('overview', { ...config.overview, description: e.target.value })
                    }
                  />
                </div>
                <ImageField
                  label="Ảnh phối cảnh Tổng quan"
                  value={config.overview.imageUrl}
                  onChange={(url) =>
                    updateSection('overview', { ...config.overview, imageUrl: url })
                  }
                  onToast={onToast}
                />
                <ImageField
                  label="Bản đồ vị trí dự án"
                  value={config.location.mapImageUrl}
                  onChange={(url) =>
                    updateSection('location', { ...config.location, mapImageUrl: url })
                  }
                  onToast={onToast}
                />
              </div>

              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#1F3F29]">Bắc Ninh & 4 Hạ tầng tương lai</h3>
                <ImageField
                  label="Ảnh TP. Bắc Ninh về đêm"
                  value={config.bacNinhGrowth.bannerImageUrl}
                  onChange={(url) =>
                    updateSection('bacNinhGrowth', {
                      ...config.bacNinhGrowth,
                      bannerImageUrl: url,
                    })
                  }
                  onToast={onToast}
                />
                {config.bacNinhGrowth.infras.map((inf, idx) => (
                  <div key={inf.id} className="pt-3 border-t border-[#E9EEEA] space-y-2">
                    <TextInput
                      value={inf.title}
                      onChange={(e) => {
                        const next = [...config.bacNinhGrowth.infras];
                        next[idx] = { ...inf, title: e.target.value };
                        updateSection('bacNinhGrowth', { ...config.bacNinhGrowth, infras: next });
                      }}
                    />
                    <ImageField
                      label={`Ảnh ${inf.title}`}
                      value={inf.imageUrl}
                      onChange={(url) => {
                        const next = [...config.bacNinhGrowth.infras];
                        next[idx] = { ...inf, imageUrl: url };
                        updateSection('bacNinhGrowth', { ...config.bacNinhGrowth, infras: next });
                      }}
                      onToast={onToast}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'masterplan' && (
            <div className="space-y-5">
              {config.masterplan.views.map((view, idx) => (
                <div key={view.id} className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-3">
                  <div className="text-xs font-bold text-[#2F5A3B]">Mặt bằng #{idx + 1}</div>
                  <TextInput
                    value={view.tabLabel}
                    onChange={(e) => {
                      const next = [...config.masterplan.views];
                      next[idx] = { ...view, tabLabel: e.target.value };
                      updateSection('masterplan', { ...config.masterplan, views: next });
                    }}
                  />
                  <ImageField
                    label="Ảnh mặt bằng"
                    value={view.imageUrl}
                    onChange={(url) => {
                      const next = [...config.masterplan.views];
                      next[idx] = { ...view, imageUrl: url };
                      updateSection('masterplan', { ...config.masterplan, views: next });
                    }}
                    onToast={onToast}
                  />
                </div>
              ))}

              {config.firstWaveZones.map((zone, idx) => (
                <div key={zone.id} className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-3">
                  <div className="text-xs font-bold text-[#B81D2C]">{zone.title}</div>
                  <TextArea
                    rows={3}
                    value={zone.summary}
                    onChange={(e) => {
                      const next = [...config.firstWaveZones];
                      next[idx] = { ...zone, summary: e.target.value };
                      updateSection('firstWaveZones', next);
                    }}
                  />
                  <ImageField
                    label={`Phối cảnh ${zone.title}`}
                    value={zone.perspectiveImage}
                    onChange={(url) => {
                      const next = [...config.firstWaveZones];
                      next[idx] = { ...zone, perspectiveImage: url };
                      updateSection('firstWaveZones', next);
                    }}
                    onToast={onToast}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#B81D2C]" />
                  <h3 className="text-sm font-bold text-[#1F3F29]">Video giới thiệu dự án</h3>
                </div>
                <TextInput
                  value={config.video.title}
                  placeholder="Tiêu đề video"
                  onChange={(e) =>
                    updateSection('video', { ...config.video, title: e.target.value })
                  }
                />
                <TextInput
                  value={extractIdbVideoId(config.video.url) ? '' : config.video.url}
                  placeholder={
                    extractIdbVideoId(config.video.url)
                      ? 'Đang dùng video tải từ máy (dán link mới nếu muốn đổi sang YouTube/MP4)'
                      : 'Dán link YouTube, Vimeo hoặc .mp4...'
                  }
                  onChange={(e) =>
                    updateSection('video', { ...config.video, url: e.target.value })
                  }
                />
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#E3ECE5] hover:bg-[#D5E3D8] text-[#1F3F29] rounded-sm ${
                      uploadingVideo ? 'opacity-60 pointer-events-none' : 'cursor-pointer'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingVideo ? 'Đang lưu video...' : 'Tải tệp video từ máy'}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/ogg,video/quicktime,video/*,.mp4,.webm,.mov,.m4v"
                      onChange={handleVideoFile}
                      className="hidden"
                    />
                  </label>
                  {config.video.url && (
                    <button
                      type="button"
                      onClick={handleClearVideo}
                      className="text-xs text-[#B81D2C] font-semibold hover:underline cursor-pointer"
                    >
                      Xóa video
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-[#5F6469] leading-relaxed">
                  {parsedVideo.kind === 'youtube' && 'Đã nhận diện video YouTube.'}
                  {parsedVideo.kind === 'vimeo' && 'Đã nhận diện video Vimeo.'}
                  {parsedVideo.kind === 'direct' &&
                    (resolvedVideo.isExpiredBlob || resolvedVideo.missingStoredVideo
                      ? '⚠ Tệp video cũ đã hết hạn sau khi tải lại trang. Vui lòng bấm "Tải tệp video từ máy" để lưu lại bền vững.'
                      : resolvedVideo.fileMeta
                        ? `✓ Đã lưu bền vững trong trình duyệt: ${resolvedVideo.fileMeta.name} (${formatFileSize(resolvedVideo.fileMeta.size)})`
                        : 'Đã nhận diện tệp video trực tiếp.')}
                  {parsedVideo.kind === 'empty' &&
                    'Chưa gắn đường dẫn video. Khuyên dùng tệp .MP4 (H.264) hoặc link YouTube.'}
                </p>
                {parsedVideo.kind === 'direct' &&
                  !resolvedVideo.loading &&
                  !resolvedVideo.isExpiredBlob &&
                  !resolvedVideo.missingStoredVideo &&
                  resolvedVideo.playableUrl && (
                    <div className="aspect-video w-full rounded-sm overflow-hidden border border-[#DFE3E0] bg-black">
                      <video
                        key={resolvedVideo.playableUrl}
                        src={resolvedVideo.playableUrl}
                        poster={config.video.posterUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                <ImageField
                  label="Ảnh bìa Poster Video"
                  value={config.video.posterUrl}
                  onChange={(url) =>
                    updateSection('video', { ...config.video, posterUrl: url })
                  }
                  onToast={onToast}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1F3F29]">
                    Thư viện ảnh ({config.gallery.length})
                  </h3>
                  <button
                    type="button"
                    onClick={addGalleryItem}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-[#2F5A3B] text-white rounded-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm ảnh</span>
                  </button>
                </div>
                {config.gallery.map((g, idx) => (
                  <div key={g.id} className="bg-white border border-[#DFE3E0] rounded-sm p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2F5A3B]">Ảnh #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'gallery',
                            config.gallery.filter((_, i) => i !== idx)
                          )
                        }
                        className="text-xs text-[#B81D2C] cursor-pointer"
                      >
                        Xóa
                      </button>
                    </div>
                    <TextInput
                      value={g.title}
                      onChange={(e) => {
                        const next = [...config.gallery];
                        next[idx] = { ...g, title: e.target.value };
                        updateSection('gallery', next);
                      }}
                    />
                    <ImageField
                      label="Hình ảnh"
                      value={g.imageUrl}
                      onChange={(url) => {
                        const next = [...config.gallery];
                        next[idx] = { ...g, imageUrl: url };
                        updateSection('gallery', next);
                      }}
                      onToast={onToast}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1F3F29]">
                  Bảng giá ({config.pricing.rows.length} dòng)
                </h3>
                <button
                  type="button"
                  onClick={addPricingRow}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-[#2F5A3B] text-white rounded-sm cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm dòng giá</span>
                </button>
              </div>
              {config.pricing.rows.map((row, idx) => (
                <div key={row.id} className="bg-white border border-[#DFE3E0] rounded-sm p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-xs font-bold text-[#2F5A3B]">
                      {row.code} · {row.name}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateSection('pricing', {
                          ...config.pricing,
                          rows: config.pricing.rows.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-xs text-[#B81D2C] cursor-pointer"
                    >
                      Xóa
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <TextInput
                      value={row.code}
                      onChange={(e) => {
                        const next = [...config.pricing.rows];
                        next[idx] = { ...row, code: e.target.value };
                        updateSection('pricing', { ...config.pricing, rows: next });
                      }}
                    />
                    <TextInput
                      className="sm:col-span-2"
                      value={row.name}
                      onChange={(e) => {
                        const next = [...config.pricing.rows];
                        next[idx] = { ...row, name: e.target.value };
                        updateSection('pricing', { ...config.pricing, rows: next });
                      }}
                    />
                    <select
                      value={row.category}
                      onChange={(e) => {
                        const next = [...config.pricing.rows];
                        next[idx] = { ...row, category: e.target.value as ProductCategory };
                        updateSection('pricing', { ...config.pricing, rows: next });
                      }}
                      className="px-2 py-2 text-xs border border-[#DFE3E0] rounded-sm bg-white"
                    >
                      <option value="Liền kề">Liền kề</option>
                      <option value="Shophouse">Shophouse</option>
                      <option value="Biệt thự song lập">Biệt thự song lập</option>
                      <option value="Biệt thự đơn lập">Biệt thự đơn lập</option>
                    </select>
                    <TextInput
                      value={row.area}
                      onChange={(e) => {
                        const next = [...config.pricing.rows];
                        next[idx] = { ...row, area: e.target.value };
                        updateSection('pricing', { ...config.pricing, rows: next });
                      }}
                    />
                    <TextInput
                      value={row.priceDisplay}
                      onChange={(e) => {
                        const next = [...config.pricing.rows];
                        next[idx] = { ...row, priceDisplay: e.target.value };
                        updateSection('pricing', { ...config.pricing, rows: next });
                      }}
                    />
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t border-[#DFE3E0] space-y-4">
                <h3 className="text-sm font-bold text-[#1F3F29]">Ảnh 4 dòng sản phẩm</h3>
                {config.products.map((p, idx) => (
                  <div key={p.id} className="bg-white border border-[#DFE3E0] rounded-sm p-4">
                    <ImageField
                      label={p.title}
                      value={p.imageUrl}
                      onChange={(url) => {
                        const next = [...config.products];
                        next[idx] = { ...p, imageUrl: url };
                        updateSection('products', next);
                      }}
                      onToast={onToast}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#1F3F29]">
                  Khách đăng ký tư vấn ({leads.length})
                </h3>
                {leads.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      exportLeadsAsCsv(leads);
                      onToast('Đã xuất danh sách CSV.');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#2F5A3B] text-white rounded-sm cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất CSV</span>
                  </button>
                )}
              </div>
              {leads.length === 0 ? (
                <div className="bg-white border border-[#DFE3E0] rounded-sm p-8 text-center text-sm text-[#5F6469]">
                  Chưa có khách đăng ký mới.
                </div>
              ) : (
                leads.map((lead) => (
                  <div key={lead.id} className="bg-white border border-[#DFE3E0] rounded-sm p-4 space-y-2 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-[#1F3F29]">{lead.fullName}</div>
                        <div className="text-xs text-[#5F6469] tabular-nums">
                          {lead.phone} {lead.email ? `· ${lead.email}` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            onUpdateLeadStatus(lead.id, e.target.value as LeadSubmission['status'])
                          }
                          className="text-xs px-2 py-1 border border-[#DFE3E0] rounded-sm bg-[#F7FAF8]"
                        >
                          <option value="Mới">Mới</option>
                          <option value="Đã liên hệ">Đã liên hệ</option>
                          <option value="Đã hẹn xem">Đã hẹn xem</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => onDeleteLead(lead.id)}
                          aria-label="Xóa"
                          className="p-1 text-[#B81D2C] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs text-[#2E3A46]">
                      Quan tâm: <strong>{lead.interest}</strong> · {lead.preferredTime}
                    </div>
                    {lead.note && <p className="text-xs text-[#5F6469] italic">"{lead.note}"</p>}
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1F3F29]">Sao lưu & Khôi phục JSON</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      exportConfigAsJson(config);
                      onToast('Đã xuất tệp sao lưu JSON.');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#2F5A3B] text-white rounded-sm cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => jsonInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#E3ECE5] text-[#1F3F29] rounded-sm cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Nhập JSON</span>
                  </button>
                  <input
                    ref={jsonInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#DFE3E0] rounded-sm p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1F3F29]">Khôi phục mặc định SSM Group</h3>
                {confirmReset ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs text-[#B81D2C] font-semibold">
                      Xác nhận khôi phục toàn bộ?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefault();
                        setConfirmReset(false);
                      }}
                      className="px-3.5 py-1.5 text-xs font-bold bg-[#B81D2C] text-white rounded-sm cursor-pointer"
                    >
                      Đồng ý
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs text-[#5F6469] cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold border border-[#DFE3E0] hover:border-[#B81D2C] hover:text-[#B81D2C] rounded-sm cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Khôi phục dữ liệu gốc</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
