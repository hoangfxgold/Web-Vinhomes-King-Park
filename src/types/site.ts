export interface StatItem {
  id: string;
  value: string;
  unit: string;
  label: string;
}

export interface KeyValueRow {
  label: string;
  value: string;
}

export interface LocationPillar {
  id: string;
  title: string;
  bullets: string[];
}

export interface MacroStat {
  id: string;
  value: string;
  label: string;
  rank: string;
}

export interface InfraCatalyst {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface PaymentMilestone {
  step: string;
  percent: string;
  timing: string;
  phase?: 'land' | 'build' | 'handover';
}

export interface PaymentPlan {
  id: string;
  label: string;
  subtitle: string;
  milestones: PaymentMilestone[];
}

export interface BoulevardItem {
  id: string;
  name: string;
  width: string;
  description: string;
}

export interface MasterplanView {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
  imageUrl: string;
}

export interface ZoneUnitRow {
  group: string;
  frontage: string;
  area: string;
  count: string;
}

export interface FirstWaveZone {
  id: string;
  badge: string;
  title: string;
  styleNote: string;
  summary: string;
  stats: Array<{ value: string; label: string }>;
  highlights: KeyValueRow[];
  tableRows: ZoneUnitRow[];
  mapImages: Array<{ label: string; url: string }>;
  perspectiveImage: string;
  perspectiveCaption: string;
}

export interface ProductSizeRow {
  size: string;
  area: string;
}

export interface ProductDetail {
  id: string;
  code: string;
  title: string;
  tagline: string;
  ctaLabel: string;
  imageUrl: string;
  sizes: ProductSizeRow[];
  analyses: Array<{ heading: string; content: string }>;
}

export type ProductCategory = 'Liền kề' | 'Shophouse' | 'Biệt thự song lập' | 'Biệt thự đơn lập';

export interface PricingRow {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  area: string;
  floors: string;
  priceDisplay: string;
  unitPrice: string;
  status: 'Mở bán đợt 1' | 'Còn bảng hàng' | 'Số lượng giới hạn';
}

export interface StrengthItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface VideoConfig {
  title: string;
  kicker: string;
  description: string;
  url: string;
  posterUrl: string;
  durationLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface SiteConfig {
  brandName: string;
  brandSubtitle: string;
  hero: {
    keyVisualUrl: string;
    aerialFallbackUrl: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  distributor: {
    label: string;
    companyName: string;
    intro: string;
    trainingNote: string;
    commitmentsTitle?: string;
    commitments: string[];
  };
  stats: StatItem[];
  highlights: string[];
  overview: {
    title: string;
    description: string;
    imageUrl: string;
    imageCaption: string;
    legalRows: KeyValueRow[];
    scaleRows: KeyValueRow[];
  };
  location: {
    title: string;
    mapImageUrl: string;
    mapCaption: string;
    pillars: LocationPillar[];
  };
  bacNinhGrowth: {
    title: string;
    subtitle: string;
    bannerImageUrl: string;
    macroStats: MacroStat[];
    resolutionText: string;
    laborInsight: string;
    infraTitle: string;
    infras: InfraCatalyst[];
  };
  policy: {
    title: string;
    subtitle: string;
    loanMax: string;
    interestSurcharges: Array<{ term: string; add: string }>;
    depositNote: string;
    vatNote: string;
    rawBuildPlans: PaymentPlan[];
    deferredBuildPlans: PaymentPlan[];
  };
  masterplan: {
    title: string;
    subtitle: string;
    subdivisions: string[];
    boulevards: BoulevardItem[];
    views: MasterplanView[];
  };
  firstWaveZones: FirstWaveZone[];
  video: VideoConfig;
  products: ProductDetail[];
  pricing: {
    title: string;
    subtitle: string;
    disclaimer: string;
    rows: PricingRow[];
  };
  strengths: {
    title: string;
    intro: string;
    conclusion: string;
    items: StrengthItem[];
  };
  gallery: GalleryItem[];
  contact: {
    title: string;
    subtitle: string;
    hotline: string;
    email: string;
    companyFullName: string;
    companyDesc: string;
    scaleText: string;
    address: string;
    privacyText: string;
    copyrightNote: string;
    webhookUrl?: string;
  };
}

export interface LeadSubmission {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  interest: string;
  preferredTime: string;
  note: string;
  createdAt: string;
  status: 'Mới' | 'Đã liên hệ' | 'Đã hẹn xem';
}

export type EditorTabId =
  | 'basic'
  | 'overview'
  | 'masterplan'
  | 'media'
  | 'products'
  | 'leads'
  | 'backup';

export type QuickEditTarget =
  | { type: 'image'; path: string; label: string; currentValue: string }
  | { type: 'video'; path: 'video.url'; label: string; currentValue: string }
  | { type: 'text'; path: string; label: string; currentValue: string; multiline?: boolean };
