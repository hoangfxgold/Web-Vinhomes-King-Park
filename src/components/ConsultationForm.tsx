import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, Pencil, Phone } from 'lucide-react';
import type { LeadSubmission, QuickEditTarget, SiteConfig } from '../types/site';
import { EditableTextButton } from './EditableElements';

interface ConsultationFormProps {
  config: SiteConfig;
  isEditMode: boolean;
  onQuickEdit: (target: QuickEditTarget) => void;
  preselectedInterest: string;
  onSubmitLead: (lead: Omit<LeadSubmission, 'id' | 'createdAt' | 'status'>) => void;
  onNavigate: (sectionId: string) => void;
  onOpenEditor: () => void;
}

const INTEREST_OPTIONS = [
  'Liền kề mặt tiền 5m (60 – 90 m²)',
  'Shophouse mặt tiền 6m (72 – 120 m²)',
  'Biệt thự song lập (162 – 200 m²)',
  'Biệt thự đơn lập (279 – 434 m²)',
  'Phân khu Thời Đại (535 căn)',
  'Phân khu Hưng Thịnh (675 căn)',
  'Nhận bảng giá & chính sách đợt 1',
];

const TIME_OPTIONS = [
  'Sáng (08:00 – 11:30)',
  'Chiều (13:30 – 17:30)',
  'Tối (17:30 – 20:00)',
  'Bất cứ lúc nào',
];

function getLeadSourceLabel(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const utmMedium = params.get('utm_medium');
    const utmCampaign = params.get('utm_campaign');
    const utmTerm = params.get('utm_term');
    const gclid = params.get('gclid');

    const parts: string[] = [];
    if (utmSource) parts.push(utmSource);
    if (utmMedium) parts.push(utmMedium);
    if (utmCampaign) parts.push(utmCampaign);
    if (utmTerm) parts.push(`kw:${utmTerm}`);
    if (gclid) parts.push(`Google Ads (gclid)`);

    if (parts.length > 0) return parts.join(' / ');
    return document.referrer ? `Website (${document.referrer})` : 'Website';
  } catch {
    return 'Website';
  }
}

export async function sendLeadToWebhook(
  webhookUrl: string,
  payload: {
    fullName: string;
    phone: string;
    email: string;
    interest: string;
    preferredTime: string;
    note: string;
    source: string;
  }
): Promise<boolean> {
  const url = (webhookUrl || '').trim();
  if (!url) return false;
  // Use text/plain + no-cors so Google Apps Script Web App receives JSON in e.postData.contents
  // without triggering a blocked CORS preflight request from browser clients.
  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  return true;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  config,
  isEditMode,
  onQuickEdit,
  preselectedInterest,
  onSubmitLead,
  onNavigate,
  onOpenEditor,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [preferredTime, setPreferredTime] = useState(TIME_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitWarning, setSubmitWarning] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedInterest) setInterest(preselectedInterest);
  }, [preselectedInterest]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Vui lòng nhập họ và tên đầy đủ.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9 || digitsOnly.length > 12) {
      next.phone = 'Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Địa chỉ email chưa đúng định dạng.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    const leadPayload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      interest,
      preferredTime,
      note: note.trim(),
    };

    setSubmitting(true);
    setSubmitWarning('');

    try {
      const webhookUrl = config.contact.webhookUrl || '';
      if (webhookUrl.trim()) {
        await sendLeadToWebhook(webhookUrl, {
          ...leadPayload,
          source: getLeadSourceLabel(),
        });
      }
    } catch {
      setSubmitWarning(
        'Thông tin đã được lưu tạm trên trang nhưng kết nối mạng bị gián đoạn khi gửi sang Google Sheets.'
      );
    } finally {
      setSubmitting(false);
    }

    onSubmitLead(leadPayload);
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setNote('');
    setErrors({});
  };

  return (
    <>
      <section
        id="dang-ky"
        className="py-16 md:py-24 bg-[#1F3F29] text-white scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left SSM Group Info */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold text-[#F4A58C] tracking-wide">
                Hỗ trợ khách hàng liên tục 24/7
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white leading-tight">
                {config.contact.title}
                <EditableTextButton
                  active={isEditMode}
                  dark
                  label="Sửa tiêu đề"
                  onClick={() =>
                    onQuickEdit({
                      type: 'text',
                      path: 'contact.title',
                      label: 'Tiêu đề form đăng ký',
                      currentValue: config.contact.title,
                    })
                  }
                />
              </h2>
              <p className="text-sm md:text-[15px] text-[#D5E3D8] leading-relaxed">
                {config.contact.subtitle}
              </p>

              <div className="pt-5 border-t border-white/15 space-y-4 text-sm">
                <a
                  href={`tel:${config.contact.hotline.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3 text-white hover:text-[#F4A58C] transition-colors"
                >
                  <Phone className="w-4 h-4 mt-1 text-[#F4A58C] shrink-0" />
                  <div>
                    <div className="text-xs text-[#D5E3D8]">Hotline tư vấn</div>
                    <div className="text-xl font-extrabold tabular-nums">
                      {config.contact.hotline}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-white/90">
                  <Mail className="w-4 h-4 mt-1 text-[#F4A58C] shrink-0" />
                  <div>
                    <div className="text-xs text-[#D5E3D8]">Email</div>
                    <div className="break-all">{config.contact.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-white/90">
                  <MapPin className="w-4 h-4 mt-1 text-[#F4A58C] shrink-0" />
                  <div>
                    <div className="text-xs text-[#D5E3D8]">{config.contact.companyFullName}</div>
                    <div className="mt-0.5 leading-snug">{config.contact.address}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 bg-white text-[#222222] rounded-sm p-6 md:p-9 shadow-xl">
              {submitted ? (
                <div className="py-10 text-center space-y-4 animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-[#2F5A3B] mx-auto" strokeWidth={1.6} />
                  <h3 className="font-display text-2xl font-extrabold text-[#1F3F29]">
                    Đăng ký thành công
                  </h3>
                  <p className="text-sm text-[#5F6469] max-w-md mx-auto leading-relaxed">
                    Cảm ơn quý khách đã quan tâm dự án {config.brandName}. Chuyên viên tư vấn sẽ liên hệ gửi bảng giá gốc &amp; chính sách ưu đãi trong thời gian sớm nhất.
                  </p>
                  {submitWarning && (
                    <p className="text-xs text-[#B81D2C] max-w-md mx-auto">{submitWarning}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitWarning('');
                    }}
                    className="px-5 py-2.5 text-sm font-bold border border-[#2F5A3B] text-[#2F5A3B] hover:bg-[#2F5A3B] hover:text-white rounded-sm transition-colors cursor-pointer"
                  >
                    Gửi thêm yêu cầu
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h3 className="font-display text-lg font-extrabold text-[#1F3F29] mb-1">
                    Nhận báo giá và chính sách mới nhất
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lead-name" className="block text-xs font-bold text-[#2E3A46] mb-1">
                        Họ và tên <span className="text-[#B81D2C]">*</span>
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder="Nguyễn Minh Anh"
                        className="w-full px-3.5 py-2.5 border border-[#DFE3E0] rounded-sm text-sm focus:border-[#2F5A3B] outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#B81D2C]">{errors.fullName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="lead-phone" className="block text-xs font-bold text-[#2E3A46] mb-1">
                        Số điện thoại <span className="text-[#B81D2C]">*</span>
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder="0912 345 678"
                        className="w-full px-3.5 py-2.5 border border-[#DFE3E0] rounded-sm text-sm focus:border-[#2F5A3B] outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#B81D2C]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lead-email" className="block text-xs font-bold text-[#2E3A46] mb-1">
                        Email
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="email@domain.vn"
                        className="w-full px-3.5 py-2.5 border border-[#DFE3E0] rounded-sm text-sm focus:border-[#2F5A3B] outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B81D2C]">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="lead-time" className="block text-xs font-bold text-[#2E3A46] mb-1">
                        Khung giờ liên hệ
                      </label>
                      <select
                        id="lead-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#DFE3E0] rounded-sm text-sm bg-white focus:border-[#2F5A3B] outline-none"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-interest" className="block text-xs font-bold text-[#2E3A46] mb-1">
                      Sản phẩm quan tâm
                    </label>
                    <select
                      id="lead-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#DFE3E0] rounded-sm text-sm bg-white focus:border-[#2F5A3B] outline-none"
                    >
                      {!INTEREST_OPTIONS.includes(interest) && (
                        <option value={interest}>{interest}</option>
                      )}
                      {INTEREST_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-note" className="block text-xs font-bold text-[#2E3A46] mb-1">
                      Ghi chú thêm
                    </label>
                    <textarea
                      id="lead-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Nhu cầu hướng nhà, tài chính dự kiến hoặc lịch tham quan dự án..."
                      className="w-full px-3.5 py-2.5 border border-[#DFE3E0] rounded-sm text-sm focus:border-[#2F5A3B] outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#B81D2C] hover:bg-[#A00009] disabled:opacity-70 text-white text-sm font-bold rounded-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang gửi đăng ký...</span>
                      </>
                    ) : (
                      <span>ĐĂNG KÝ NHẬN BẢNG GIÁ & CHÍNH SÁCH MỚI NHẤT</span>
                    )}
                  </button>

                  <p className="text-[11px] text-[#5F6469] leading-relaxed">
                    {config.contact.privacyText}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer matching SSM Group */}
      <footer className="bg-[#152B1C] text-white/75 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-2">
            <div className="font-display text-xl font-extrabold text-white">
              {config.contact.companyFullName}
              <EditableTextButton
                active={isEditMode}
                dark
                label="Sửa tên công ty"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'contact.companyFullName',
                    label: 'Tên công ty (Footer)',
                    currentValue: config.contact.companyFullName,
                  })
                }
              />
            </div>
            <p className="text-xs leading-relaxed text-[#D5E3D8]">
              {config.contact.companyDesc}
              <EditableTextButton
                active={isEditMode}
                dark
                label="Sửa mô tả"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'contact.companyDesc',
                    label: 'Mô tả công ty (Footer)',
                    currentValue: config.contact.companyDesc,
                    multiline: true,
                  })
                }
              />
            </p>
            <p className="text-xs leading-relaxed text-white/65">
              {config.contact.scaleText}
              <EditableTextButton
                active={isEditMode}
                dark
                label="Sửa quy mô"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'contact.scaleText',
                    label: 'Lĩnh vực & quy mô (Footer)',
                    currentValue: config.contact.scaleText,
                    multiline: true,
                  })
                }
              />
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col lg:items-end gap-4">
            <nav
              aria-label="Liên kết chân trang"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold"
            >
              <button type="button" onClick={() => onNavigate('tong-quan')} className="hover:text-white cursor-pointer">
                Tổng quan
              </button>
              <button type="button" onClick={() => onNavigate('vi-tri')} className="hover:text-white cursor-pointer">
                Vị trí
              </button>
              <button type="button" onClick={() => onNavigate('chinh-sach')} className="hover:text-white cursor-pointer">
                Chính sách
              </button>
              <button type="button" onClick={() => onNavigate('mat-bang')} className="hover:text-white cursor-pointer">
                Mặt bằng
              </button>
              <button type="button" onClick={() => onNavigate('san-pham')} className="hover:text-white cursor-pointer">
                Sản phẩm
              </button>
              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-1 text-[#F4A58C] hover:text-white cursor-pointer"
              >
                <Pencil className="w-3 h-3" />
                <span>Chỉnh sửa trang</span>
              </button>
            </nav>
            <p className="text-[11px] text-white/50">
              {config.contact.copyrightNote}
              <EditableTextButton
                active={isEditMode}
                dark
                label="Sửa bản quyền"
                onClick={() =>
                  onQuickEdit({
                    type: 'text',
                    path: 'contact.copyrightNote',
                    label: 'Dòng bản quyền (Copyright)',
                    currentValue: config.contact.copyrightNote,
                  })
                }
              />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
