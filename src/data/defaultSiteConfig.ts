import type { SiteConfig } from '../types/site';

export const SSM_IMG = {
  hero: '/src/assets/images/ssm/hero.jpg',
  keyVisual: '/src/assets/images/ssm/kp_01.jpg',
  overviewAerial: '/src/assets/images/ssm/kp_02.jpg',
  airportGiaBinh: '/src/assets/images/ssm/kp_03.jpg',
  ringRoad4: '/src/assets/images/ssm/kp_04.jpg',
  highSpeedRail: '/src/assets/images/ssm/kp_05.jpg',
  metroPort: '/src/assets/images/ssm/kp_06.jpg',
  bacNinhNight: '/src/assets/images/ssm/kp_07.jpg',
  masterplanTotal: '/src/assets/images/ssm/kp_08.jpg',
  masterplanAmenities: '/src/assets/images/ssm/kp_09.jpg',
  masterplanTwoZones: '/src/assets/images/ssm/kp_10.jpg',
  thoiDaiMap: '/src/assets/images/ssm/mb_01.jpg',
  thoiDaiPerspective: '/src/assets/images/ssm/mb_02.jpg',
  hungThinhMap3A: '/src/assets/images/ssm/mb_03.jpg',
  hungThinhMap3B: '/src/assets/images/ssm/mb_04.jpg',
  hungThinhPerspective: '/src/assets/images/ssm/mb_05.jpg',
  locationMap: '/src/assets/images/ssm/vitri.png',
  prodLienKe: '/src/assets/images/ssm/prod_lienke.jpg',
  prodShophouse: '/src/assets/images/ssm/prod_shophouse.png',
  prodSongLap: '/src/assets/images/ssm/prod_songlap.png',
  prodDonLap: '/src/assets/images/ssm/prod_donlap.jpg',
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'Vinhomes King Park',
  brandSubtitle: 'Vinhomes King Park Bắc Ninh · MIK Group',
  hero: {
    keyVisualUrl: SSM_IMG.keyVisual,
    aerialFallbackUrl: SSM_IMG.hero,
    headline: 'Vinhomes King Park Bắc Ninh',
    subheadline: 'Thành phố sáng tạo văn hóa tương lai · Bán đảo Hòa Long, phường Kinh Bắc',
    primaryCta: 'Nhận bảng giá đợt 1',
    secondaryCta: 'Xem mặt bằng tổng thể',
  },
  distributor: {
    label: 'Trang web thuộc đơn vị phân phối dự án',
    companyName: 'Công ty Cổ phần Tập đoàn Phát triển Bất động sản SSM Group',
    intro:
      'SSM Group là đơn vị phân phối bất động sản cao cấp, đối tác chiến lược của các chủ đầu tư lớn, trụ sở chính tại Sao Biển 01, Ocean Park 1, Gia Lâm, Hà Nội.',
    trainingNote:
      'Tại Vinhomes King Park, đội ngũ SSM trực tiếp tham dự chương trình đào tạo chuyên sâu dự án ngày 09/11/2026, nắm đầy đủ hồ sơ mặt bằng, mẫu nhà và cơ cấu sản phẩm từ chủ đầu tư.',
    commitmentsTitle: 'Cam kết hỗ trợ từ SSM Group',
    commitments: [
      'Gửi bảng giá & chính sách ngay khi chủ đầu tư phát hành',
      'Tư vấn chọn căn theo mặt tiền, hướng, vị trí trong dãy',
      'Hỗ trợ thủ tục vay vốn, đặt chỗ, ký hợp đồng',
    ],
  },
  stats: [
    { id: 's1', value: '268,8', unit: 'ha', label: 'Tổng quy mô dự án trên bán đảo Hòa Long' },
    { id: 's2', value: '101,69', unit: 'ha', label: 'Đất cây xanh – gần 38% diện tích dự án' },
    { id: 's3', value: '27,26', unit: 'ha', label: 'Mặt nước, hồ cảnh quan & kênh ven sông' },
    { id: 's4', value: '~90', unit: 'ha', label: 'Sân golf dự kiến 18 hố, vận hành bởi Vinpearl Golf' },
    { id: 's5', value: '18,5', unit: '%', label: 'Mật độ đất ở – thấp hiếm có tại Bắc Ninh' },
    { id: 's6', value: '100+', unit: '', label: 'Tiện ích nội khu: 65 sân thể thao, 4 bể bơi…' },
    { id: 's7', value: '1.210', unit: '', label: 'Sản phẩm đợt đầu tại 2 phân khu Thời Đại & Hưng Thịnh' },
    { id: 's8', value: '~41.271', unit: 'tỷ', label: 'Tổng vốn đầu tư dự án (đồng)' },
  ],
  highlights: [
    'Thế “thủy bao”: ba mặt giáp sông Cầu (sông Như Nguyệt) – nơi khởi nguồn văn hiến Kinh Bắc.',
    'Hai thương hiệu bắt tay: Vinhomes tạo nền tảng quy mô & chuẩn mực, MIK Group thổi hồn bản sắc và chiều sâu nhân văn.',
    'Hệ sinh thái All-in-One: Vinschool, phòng khám Vinmec, trung tâm thương mại, công viên nước, sân golf ngay nội khu.',
  ],
  overview: {
    title: 'Tổng quan dự án Vinhomes King Park Bắc Ninh',
    description:
      'Tên gọi King Park là cách chơi chữ của “Kinh Bắc” – đô thị phát triển quanh công viên trung tâm, lấy văn hóa Kinh Bắc làm linh hồn. Trước đây khách hàng quen gọi dự án là Vinhomes Hòa Long.',
    imageUrl: SSM_IMG.overviewAerial,
    imageCaption: 'Phối cảnh tổng thể đại đô thị Vinhomes King Park ven sông Cầu',
    legalRows: [
      { label: 'Tên thương mại', value: 'Vinhomes King Park' },
      { label: 'Tên pháp lý', value: 'KĐT mới phía Tây Bắc TP Bắc Ninh (Khu 1)' },
      { label: 'Vị trí', value: 'Bán đảo Hòa Long, phường Kinh Bắc, Bắc Ninh' },
      { label: 'Chủ đầu tư', value: 'Tập đoàn Vingroup – CTCP' },
      { label: 'Đối tác chiến lược', value: 'Tập đoàn MIK Group Việt Nam' },
      { label: 'Thiết kế / Thi công', value: 'Vinhomes / Vincons' },
      { label: 'Sở hữu', value: 'Lâu dài' },
      { label: 'Tiến độ', value: 'Khởi công T9/2026 · Hoàn thành dự kiến 2032' },
    ],
    scaleRows: [
      { label: 'Quy mô', value: '268,81 ha · Quy hoạch 1/500' },
      { label: 'Tổng vốn đầu tư', value: '~41.271 tỷ đồng' },
      { label: 'Dân số', value: '~31.444 – 33.000 người' },
      { label: 'Mật độ đất ở', value: '18,5%' },
      { label: 'Loại hình', value: 'Biệt thự đơn lập, song lập, shophouse, liền kề' },
      { label: 'PK Thời Đại', value: '535 căn · kiến trúc hiện đại' },
      { label: 'PK Hưng Thịnh', value: '675 căn · kiến trúc tân cổ điển' },
      { label: 'Cây xanh / mặt nước', value: '101,69 ha / 27,26 ha' },
    ],
  },
  location: {
    title: 'Vị trí dự án',
    mapImageUrl: SSM_IMG.locationMap,
    mapCaption: 'Bản đồ kết nối giao thông chiến lược dự án King Park Bắc Ninh',
    pillars: [
      {
        id: 'loc-1',
        title: '1. Thế Đất Ven Sông & Bán Đảo Độc Tôn (Phong Thủy & Cảnh Quan)',
        bullets: [
          'Ôm trọn bán đảo Hòa Long & Ven sông Cầu: Dự án nằm trọn trong khu vực bán đảo Hòa Long, được bao bọc bởi dòng sông Cầu. Trong bất động sản, đây là vị trí "Thủy hành ôm trọn" – tượng trưng cho sự vượng khí, tài lộc và thanh bình.',
        ],
      },
      {
        id: 'loc-2',
        title: '2. Tọa Độ Kết Nối Giao Thông Chiến Lược',
        bullets: [
          'Tiếp cận đường Quốc lộ 1A, Quốc lộ 18 và tuyến cao tốc Hà Nội – Bắc Giang – Lạng Sơn.',
          'Di chuyển về trung tâm Thủ đô Hà Nội chỉ khoảng 35–40 phút.',
          'Kết nối nhanh chóng tới Sân bay Quốc tế Nội Bài qua Quốc lộ 18.',
          'Thuận tiện sang tỉnh Bắc Giang qua cầu Như Nguyệt hoặc các cầu kết nối mới qua sông Cầu.',
        ],
      },
      {
        id: 'loc-3',
        title: '3. Tâm Điểm Bao Quanh Bởi Các "Thủ Phủ" Công Nghiệp',
        bullets: [
          'KCN Yên Phong I & II (Thủ phủ Samsung).',
          'KCN Quế Võ I, II, III.',
          'KCN VSIP Bắc Ninh & Tiên Sơn.',
          'Ý nghĩa đầu tư: Vị trí này đón đầu lượng cầu cực lớn về thuê và mua nhà ở chất lượng cao từ hàng chục nghìn chuyên gia nước ngoài (Hàn Quốc, Nhật Bản, Đài Loan...), quản lý cấp cao và kỹ sư đang làm việc tại các KCN lân cận.',
        ],
      },
    ],
  },
  bacNinhGrowth: {
    title: 'Bắc Ninh – “Mãnh hổ” kinh tế phía Bắc',
    subtitle: 'Thành phố trực thuộc Trung ương thứ 9',
    bannerImageUrl: SSM_IMG.bacNinhNight,
    macroStats: [
      { id: 'm1', value: '~182 tỷ USD', label: 'Kim ngạch xuất nhập khẩu 2025', rank: 'Số 1 cả nước' },
      { id: 'm2', value: '+10,27%', label: 'Tăng trưởng GRDP 2025', rank: 'Top 5 cả nước' },
      { id: 'm3', value: '52 tỷ USD', label: 'Vốn FDI đăng ký lũy kế', rank: 'Top 2 cả nước' },
      { id: 'm4', value: '22.678', label: 'Chuyên gia & lao động kỹ thuật nước ngoài', rank: 'Nhu cầu ở thực lớn' },
    ],
    resolutionText:
      'Theo Nghị quyết số 39/2026/QH16, từ 20/09/2026 Bắc Ninh chính thức trở thành thành phố trực thuộc Trung ương. Sau hợp nhất với Bắc Giang, Bắc Ninh mới rộng 4.718,6 km², dân số khoảng 4 triệu người với 40 khu công nghiệp – nhiều nhất miền Bắc.',
    laborInsight:
      'Khoảng 630.000 lao động tại 2.092 doanh nghiệp trong KCN, ~65% không phải người địa phương – nhu cầu nhà ở chất lượng cao, cho thuê chuyên gia, F&B, trường học quốc tế đang thiếu hụt lớn, trong khi Bắc Ninh vẫn vắng bóng khu đô thị đẳng cấp.',
    infraTitle: 'Hạ tầng tương lai đang tăng tốc',
    infras: [
      {
        id: 'inf-1',
        title: 'Sân bay quốc tế Gia Bình',
        description:
          '1.884,93 ha, cấp 4F, công suất ~30 triệu khách/năm; tổng vốn 196.378 tỷ đồng, được đẩy nhanh phục vụ APEC 2027.',
        imageUrl: SSM_IMG.airportGiaBinh,
      },
      {
        id: 'inf-2',
        title: 'Vành đai 4 – Vùng Thủ đô',
        description:
          'Đoạn qua Bắc Ninh đã giải phóng mặt bằng 99,5%, đi ngay sát dự án – rút ngắn kết nối Hà Nội, Bắc Giang.',
        imageUrl: SSM_IMG.ringRoad4,
      },
      {
        id: 'inf-3',
        title: 'Đường sắt tốc độ cao',
        description:
          'Tuyến Hà Nội – Quảng Ninh dài hơn 120 km, vốn hơn 143.000 tỷ đồng, ga chính đặt tại Bắc Ninh.',
        imageUrl: SSM_IMG.highSpeedRail,
      },
      {
        id: 'inf-4',
        title: 'Metro & cảng Quế Võ',
        description:
          'Metro Hà Nội – Bắc Ninh dài 49,52 km nối sân bay Gia Bình; Tân Cảng Quế Võ – “cánh tay nối dài” của cảng Hải Phòng.',
        imageUrl: SSM_IMG.metroPort,
      },
    ],
  },
  policy: {
    title: 'Chính sách bán hàng',
    subtitle: 'Vay tối đa 70% · Lãi suất 0% đến 36 tháng',
    loanMax: '70%',
    interestSurcharges: [
      { term: '18 tháng', add: '+3,5%' },
      { term: '24 tháng', add: '+8%' },
      { term: '36 tháng', add: '+19,5%' },
    ],
    depositNote: '* Liền kề: 100.000.000 VNĐ/căn · Biệt thự: 200.000.000 VNĐ/căn',
    vatNote: '** Giá trị không gồm VAT nhằm đảm bảo nghĩa vụ thực hiện HĐMB',
    rawBuildPlans: [
      {
        id: 'raw-std',
        label: 'Tiến độ thanh toán chuẩn',
        subtitle: 'Thanh toán theo tiến độ xây dựng tiêu chuẩn',
        milestones: [
          { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
          { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
          { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
          { step: 'Đợt tiếp', percent: '15%', timing: 'T+2 Tháng', phase: 'land' },
          { step: 'Đợt tiếp', percent: '15%', timing: 'T+4 Tháng', phase: 'land' },
          { step: 'Đợt tiếp', percent: '15%', timing: 'T+6 Tháng', phase: 'land' },
          {
            step: 'Bàn giao',
            percent: '30% + VAT của 5% tổng giá bán khảo sát + KPBT',
            timing: 'Dự kiến 12/2027',
            phase: 'handover',
          },
          { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
        ],
      },
      {
        id: 'raw-early',
        label: 'Tiến độ thanh toán sớm',
        subtitle: 'Ưu đãi chiết khấu tối đa khi thanh toán sớm bằng vốn tự có',
        milestones: [
          { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
          { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
          { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
          { step: 'Thanh toán sớm', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
          {
            step: 'Bàn giao',
            percent: '5% + VAT của 5% tổng giá bán khảo sát + KPBT',
            timing: 'Dự kiến 12/2027',
            phase: 'handover',
          },
          { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
        ],
      },
      {
        id: 'raw-loan',
        label: 'Tiến độ thanh toán vay ngân hàng HTLS 0%',
        subtitle: 'với tỷ lệ vay tối đa 70% · Phương án lãi suất 0% trong 18 - 24 - 36 tháng',
        milestones: [
          { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
          { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
          { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
          { step: 'Ngân hàng giải ngân', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
          {
            step: 'Bàn giao',
            percent: '5% + VAT của 5% tổng giá bán khảo sát + KPBT',
            timing: 'Dự kiến 12/2027',
            phase: 'handover',
          },
          { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
        ],
      },
    ],
    deferredBuildPlans: [
      {
        id: 'def-std',
        label: 'Tiến độ thanh toán chuẩn',
        subtitle: 'Tách riêng dòng tiền đất và tiền xây dựng · Giãn xây 18 tháng',
        milestones: [
          { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
          { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
          { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
          { step: 'Tiền đất', percent: '15%', timing: 'T+2 Tháng', phase: 'land' },
          { step: 'Tiền đất', percent: '15%', timing: 'T+4 Tháng', phase: 'land' },
          { step: 'Tiền đất', percent: '15%', timing: 'T+6 Tháng', phase: 'land' },
          { step: 'Tiền đất', percent: '30%', timing: '12/2027', phase: 'land' },
          { step: 'Tiền xây', percent: '15%+5%**', timing: 'T+16 tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+19 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+22 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+24 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+26 Tháng', phase: 'build' },
          {
            step: 'Bàn Giao',
            percent: '20% + VAT của 5% tổng giá bán khảo sát + KPBT',
            timing: 'Bàn Giao',
            phase: 'handover',
          },
          { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
        ],
      },
      {
        id: 'def-early',
        label: 'Tiến độ thanh toán sớm',
        subtitle: 'Thanh toán nhanh tiền đất + giãn xây 18 tháng',
        milestones: [
          { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
          { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
          { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
          { step: 'Thanh toán sớm', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
          { step: 'Tiền xây', percent: '15%+5%**', timing: 'T+16 tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+19 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+22 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+24 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+26 Tháng', phase: 'build' },
          {
            step: 'Bàn Giao',
            percent: '20% + 5% đất + VAT của 5% tổng giá bán khảo sát + KPBT',
            timing: 'Bàn Giao',
            phase: 'handover',
          },
          { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
        ],
      },
      {
        id: 'def-loan',
        label: 'Tiến độ thanh toán vay ngân hàng HTLS 0%',
        subtitle: 'với tỷ lệ vay tối đa 70% · Phương án lãi suất 0% trong 18 - 24 - 36 tháng',
        milestones: [
          { step: 'Đặt cọc *', percent: 'Đặt cọc *', timing: 'Ký TTKQ', phase: 'land' },
          { step: 'Ký TTKQ', percent: '10%', timing: '01/2027', phase: 'land' },
          { step: 'Ký HĐMB', percent: '10%+5%**', timing: '03/2027 (T)', phase: 'land' },
          { step: 'Ngân hàng giải ngân', percent: '70%', timing: 'T+30 ngày', phase: 'land' },
          { step: 'Tiền xây', percent: '15%+5%**', timing: 'T+16 tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+19 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+22 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+24 Tháng', phase: 'build' },
          { step: 'Tiền xây', percent: '15%', timing: 'T+26 Tháng', phase: 'build' },
          {
            step: 'Bàn Giao',
            percent: '20% + 5% đất + VAT của 5% tổng giá bán khảo sát + KPBT',
            timing: 'Bàn Giao',
            phase: 'handover',
          },
          { step: 'Nhận sổ', percent: 'GCN', timing: 'Theo thông báo', phase: 'handover' },
        ],
      },
    ],
  },
  masterplan: {
    title: 'Mặt bằng tổng thể',
    subtitle: '7 phân khu · 8 mạch nguồn · 4 đại lộ',
    subdivisions: ['Thời Đại', 'Hưng Thịnh', 'Vinh Hoa', 'Phú Quý', 'Lam Viên', 'Văn Hiến', 'Cát Tường'],
    boulevards: [
      {
        id: 'blv-1',
        name: 'Đại lộ Thịnh Vượng',
        width: '35m',
        description: 'Con đường ven sông Cầu, mang ước vọng ấm no vào từng khu phố.',
      },
      {
        id: 'blv-2',
        name: 'Đại lộ Tinh Hoa',
        width: '32m',
        description: 'Trục thương mại giao với trục di sản – nơi chắt lọc giá trị Kinh Bắc.',
      },
      {
        id: 'blv-3',
        name: 'Đại lộ Di Sản',
        width: '40m',
        description: 'Trục chính kết nối các phân khu cao cấp của dự án.',
      },
      {
        id: 'blv-4',
        name: 'Đại lộ Lam Viên',
        width: '32m',
        description: 'Đại lộ xanh dẫn vào phân khu Lam Viên, giữa vườn cây và mặt nước.',
      },
    ],
    views: [
      {
        id: 'mp-total',
        tabLabel: 'Tổng mặt bằng',
        title: 'Tổng mặt bằng dự án Vinhomes King Park',
        caption: 'Tổng mặt bằng dự án – hình ảnh minh họa, có thể điều chỉnh theo hồ sơ chủ đầu tư',
        imageUrl: SSM_IMG.masterplanTotal,
      },
      {
        id: 'mp-amenity',
        tabLabel: 'Mặt bằng tiện ích',
        title: 'Mặt bằng tiện ích toàn dự án (27 điểm nhấn)',
        caption: 'Từ sân Golf & quảng trường quốc tế, công viên Thủy Viên đến 20+ vườn chủ đề nội khu',
        imageUrl: SSM_IMG.masterplanAmenities,
      },
      {
        id: 'mp-zones',
        tabLabel: 'Thời Đại & Hưng Thịnh',
        title: 'Mặt bằng 2 phân khu mở bán đợt đầu: Thời Đại & Hưng Thịnh',
        caption: 'Tổng số 1.210 sản phẩm thấp tầng đợt đầu nằm hai bên trục Đại lộ Di Sản 40m',
        imageUrl: SSM_IMG.masterplanTwoZones,
      },
    ],
  },
  firstWaveZones: [
    {
      id: 'zone-thoidai',
      badge: 'Mở bán đợt đầu',
      title: 'Phân khu Thời Đại',
      styleNote: 'Kiến trúc hiện đại · 535 căn',
      summary:
        'Phân khu mở bán đợt đầu với ngôn ngữ kiến trúc hiện đại: mặt đứng phẳng, khung kính lớn, lam trang trí tông nâu – xám. Toàn bộ là nhà phố liền kề và shophouse 5 tầng, bám các trục Thời Đại 1–7, Đại lộ Tinh Hoa 32 m và đường Thời Đại 22 m.',
      stats: [
        { value: '535', label: 'căn thấp tầng' },
        { value: '334', label: 'căn liền kề (62,4%)' },
        { value: '201', label: 'căn shophouse (37,6%)' },
        { value: '5 tầng', label: '+ tum mái' },
      ],
      highlights: [
        { label: 'Phong cách', value: 'Hiện đại – tối giản' },
        { label: 'Liền kề', value: 'LKA mặt tiền 5 m · LKB mặt tiền 6 m, sâu 12 m' },
        { label: 'Shophouse', value: 'SHA 5 m · SHB 6 m · SHD 2 mặt tiền 6 m' },
        { label: 'Chiều cao', value: '5 tầng + tum, tầng 1 cao 4,1 m, tầng 2–4 cao 3,4 m' },
        { label: 'Trục đường', value: 'Thời Đại 1 – 7 · Đại lộ Tinh Hoa 32 m · Thời Đại 22 m' },
      ],
      tableRows: [
        { group: 'Liền kề', frontage: '5,0', area: '60', count: '250' },
        { group: 'Liền kề', frontage: '6,0', area: '72', count: '16' },
        { group: 'Liền kề', frontage: '7,5', area: '90 – 90,1', count: '20' },
        { group: 'Liền kề', frontage: '8,5', area: '102 – 102,1', count: '20' },
        { group: 'Liền kề', frontage: '9,5', area: '114', count: '4' },
        { group: 'Liền kề', frontage: '10,0', area: '120', count: '2' },
        { group: 'Liền kề', frontage: 'Khác', area: '88 – 106', count: '22' },
        { group: 'Shophouse', frontage: '5,0', area: '58,5 – 74', count: '118' },
        { group: 'Shophouse', frontage: '6,0', area: '72 – 91,5', count: '35' },
        { group: 'Shophouse', frontage: '7,5', area: '90 – 111,2', count: '4' },
        { group: 'Shophouse', frontage: '8,0', area: '96', count: '14' },
        { group: 'Shophouse', frontage: '8,5', area: '102 – 126', count: '4' },
        { group: 'Shophouse', frontage: '9,0', area: '137,2 – 137,3', count: '4' },
        { group: 'Shophouse', frontage: '9,5', area: '114', count: '4' },
        { group: 'Shophouse', frontage: '10,0', area: '120', count: '2' },
        { group: 'Shophouse', frontage: 'Khác', area: '73,7 – 149,4', count: '16' },
      ],
      mapImages: [
        { label: 'Mặt bằng vị trí các dãy mẫu gốc phân khu Thời Đại', url: SSM_IMG.thoiDaiMap },
      ],
      perspectiveImage: SSM_IMG.thoiDaiPerspective,
      perspectiveCaption: 'Phối cảnh mặt trước dãy liền kề mẫu LKA – phân khu Thời Đại',
    },
    {
      id: 'zone-hungthinh',
      badge: 'Mở bán đợt đầu',
      title: 'Phân khu Hưng Thịnh',
      styleNote: 'Tân cổ điển · 675 căn',
      summary:
        'Phân khu mang phong cách tân cổ điển: mái mansard, vòm cửa cong, phào chỉ trắng – kem. Gồm hai khu 3A (477 căn) và 3B (198 căn), đủ cả liền kề, shophouse và quỹ biệt thự song lập, đơn lập hiếm hoi của đợt đầu.',
      stats: [
        { value: '675', label: 'căn thấp tầng' },
        { value: '523', label: 'căn liền kề' },
        { value: '139', label: 'căn shophouse' },
        { value: '13', label: 'căn biệt thự' },
      ],
      highlights: [
        { label: 'Khu 3A · 477 căn', value: 'Liền kề 360 · Shophouse 117 (46 dãy mẫu)' },
        { label: 'Dãy mẫu Khu 3A', value: 'LKA.10 · LKB.8 · LKC.8 · SHB.8 · SHC.6 · SHD.9' },
        { label: 'Khu 3B · 198 căn', value: 'Liền kề 163 · Shophouse 22 · Biệt thự 13 (23 mẫu)' },
        { label: 'Dãy mẫu Khu 3B', value: 'LKE.9 · SHA.9 · SL1 – SL4 · DL1' },
      ],
      tableRows: [
        { group: 'Liền kề', frontage: '5,0', area: '60 – 75', count: '331' },
        { group: 'Liền kề', frontage: '6,0', area: '72 – 108', count: '54' },
        { group: 'Liền kề', frontage: '8,0', area: '96 – 120', count: '76' },
        { group: 'Liền kề', frontage: '9,0', area: '108 – 162', count: '16' },
        { group: 'Liền kề', frontage: 'Khác', area: '82,3 – 161,4', count: '46' },
        { group: 'Shophouse', frontage: '5,0', area: '75', count: '16' },
        { group: 'Shophouse', frontage: '6,0', area: '72 – 108,1', count: '81' },
        { group: 'Shophouse', frontage: '8,0', area: '120', count: '4' },
        { group: 'Shophouse', frontage: '9,0', area: '108 – 162,2', count: '22' },
        { group: 'Shophouse', frontage: 'Khác', area: '84,6 – 200,4', count: '16' },
        { group: 'Song lập', frontage: '9,0', area: '184,9', count: '1' },
        { group: 'Song lập', frontage: 'Khác', area: '186,4 – 304', count: '11' },
        { group: 'Đơn lập', frontage: 'Khác', area: '345,5', count: '1' },
      ],
      mapImages: [
        { label: 'Mặt bằng phân khu Hưng Thịnh – Khu 3A (477 căn)', url: SSM_IMG.hungThinhMap3A },
        { label: 'Mặt bằng phân khu Hưng Thịnh – Khu 3B (198 căn)', url: SSM_IMG.hungThinhMap3B },
      ],
      perspectiveImage: SSM_IMG.hungThinhPerspective,
      perspectiveCaption: 'Phối cảnh mặt trước dãy liền kề LKA.10 – khu 3A, phân khu Hưng Thịnh',
    },
  ],
  video: {
    kicker: 'Phim giới thiệu dự án',
    title: 'Toàn cảnh Vinhomes King Park Bắc Ninh',
    description:
      'Gắn liên kết video YouTube, Vimeo, MP4 hoặc tải tệp video trực tiếp từ máy tính trong nút Chỉnh sửa trang.',
    url: '',
    posterUrl: SSM_IMG.hero,
    durationLabel: '03:15 · Phim toàn cảnh dự án',
  },
  products: [
    {
      id: 'prod-lk',
      code: 'LIỀN KỀ',
      title: 'LIỀN KỀ - NHÀ PHỐ (MẶT TIỀN 5M)',
      tagline: '“Linh hoạt diện tích – Tối ưu công năng”',
      ctaLabel: 'Nhận ngay bảng giá liền kề',
      imageUrl: SSM_IMG.prodLienKe,
      sizes: [
        { size: '5 × 12', area: '60' },
        { size: '5 × 14', area: '70' },
        { size: '5 × 15', area: '75' },
        { size: '5 × 16', area: '80' },
        { size: '5 × 18', area: '90' },
      ],
      analyses: [
        {
          heading: 'Đặc điểm thiết kế',
          content:
            'Mặt tiền 5m chuẩn hiện đại, tối ưu không gian chiều sâu. Bố trí linh hoạt 1 thang máy/thang bộ, gara xe tầng 1 và 3–4 phòng ngủ rộng rãi.',
        },
        {
          heading: 'Khả năng khai thác',
          content:
            'Đáp ứng nhu cầu ở thực cho gia đình trẻ hoặc làm văn phòng nhỏ, spa, cửa hàng dịch vụ nhẹ ở các căn diện tích 75–90m².',
        },
        {
          heading: 'Ưu điểm đầu tư',
          content:
            'Tổng giá vừa túi tiền nhất trong bảng hàng thấp tầng. Mức độ thanh khoản cực cao trên thị trường nhờ tệp mua ở thực áp đảo.',
        },
      ],
    },
    {
      id: 'prod-sh',
      code: 'SHOPHOUSE',
      title: 'SHOPHOUSE (MẶT TIỀN 6M)',
      tagline: '“Không gian rộng rãi – Kinh doanh đa dạng”',
      ctaLabel: 'Nhận ngay bảng giá shophouse',
      imageUrl: SSM_IMG.prodShophouse,
      sizes: [
        { size: '6 × 12', area: '72' },
        { size: '6 × 15', area: '90' },
        { size: '6 × 16', area: '96' },
        { size: '6 × 18', area: '108' },
        { size: '6 × 18,5', area: '111' },
        { size: '6 × 19', area: '114' },
        { size: '6 × 20', area: '120' },
      ],
      analyses: [
        {
          heading: 'Đặc điểm thiết kế',
          content:
            'Mặt tiền 6m là tỷ lệ vàng cho Shophouse thương mại. Nhận diện thương hiệu vượt trội, dễ lắp đặt cửa kính showroom lớn.',
        },
        {
          heading: 'Khả năng khai thác',
          content:
            'Tối ưu mô hình "2 trong 1": Kinh doanh/cho thuê mặt bằng tầng 1–2 và để ở sinh hoạt gia đình ở các tầng trên.',
        },
        {
          heading: 'Ưu điểm đầu tư',
          content:
            'Khả năng tạo dòng tiền ổn định cao nhất dự án nhờ tệp khách thuê đa dạng từ nhà hàng, spa đến các chuỗi cửa hàng tiện lợi.',
        },
      ],
    },
    {
      id: 'prod-sl',
      code: 'SONG LẬP',
      title: 'BIỆT THỰ SONG LẬP',
      tagline: '“Riêng tư – Đẳng cấp – Không gian sống lý tưởng”',
      ctaLabel: 'Nhận ngay bảng giá song lập',
      imageUrl: SSM_IMG.prodSongLap,
      sizes: [
        { size: '9 × 18', area: '162' },
        { size: '9 × 20', area: '180' },
        { size: '10 × 20', area: '200' },
      ],
      analyses: [
        {
          heading: 'Đặc điểm thiết kế',
          content:
            'Mặt tiền lớn từ 9m–10m với 3 mặt thoáng. Bố trí được khoảng sân vườn bên hông, đón trọn ánh sáng và không khí sông Cầu.',
        },
        {
          heading: 'Khách hàng mục tiêu',
          content:
            'Dành cho giới chủ doanh nghiệp, chuyên gia nước ngoài hoặc gia đình đa thế hệ tìm kiếm chốn an cư xanh và an ninh.',
        },
        {
          heading: 'Ưu điểm đầu tư',
          content:
            'Số lượng tương đối hạn chế, giữ giá rất tốt và có biên độ tăng giá ổn định theo hạ tầng toàn khu.',
        },
      ],
    },
    {
      id: 'prod-dl',
      code: 'ĐƠN LẬP',
      title: 'BIỆT THỰ ĐƠN LẬP',
      tagline: '“Biểu tượng đẳng cấp – Khẳng định vị thế”',
      ctaLabel: 'Nhận ngay bảng giá đơn lập',
      imageUrl: SSM_IMG.prodDonLap,
      sizes: [
        { size: '15,5 × 18', area: '279' },
        { size: '15,5 × 19', area: '294,5' },
        { size: '15,5 × 20', area: '310' },
        { size: '15,5 × 21', area: '325,5' },
        { size: '15,5 × 28', area: '434' },
      ],
      analyses: [
        {
          heading: 'Đặc điểm thiết kế',
          content:
            'Mặt tiền siêu lớn 15,5m với 4 mặt thoáng độc lập. Không gian đủ lớn để làm hồ bơi riêng, chòi nghỉ và sân vườn tiểu cảnh.',
        },
        {
          heading: 'Vị trí độc tôn',
          content:
            'Nằm tại các vị trí đẹp nhất: Trực diện ven sông Cầu hoặc góc hồ điều hòa, mang lại phong thủy vượng khí.',
        },
        {
          heading: 'Tích sản di sản',
          content:
            'Chỉ hơn 100 căn toàn đại đô thị. Đây là dòng bất động sản "hàng hiệu" dành riêng cho giới tinh hoa tích sản lâu dài.',
        },
      ],
    },
  ],
  pricing: {
    title: 'Thống kê bảng giá chi tiết quỹ căn đợt 1',
    subtitle: 'Mức giá tham khảo tại thời điểm công bố quỹ căn Thời Đại & Hưng Thịnh',
    disclaimer:
      'Giá bán chi tiết theo từng mã căn, hướng và phương án thanh toán (xây thô / giãn xây / vay HTLS 0%) vui lòng đăng ký để nhận bảng hàng gốc từ SSM Group.',
    rows: [
      {
        id: 'pr-1',
        code: 'LKA-60',
        name: 'Liền kề mặt tiền 5m (60 m²)',
        category: 'Liền kề',
        area: '60 m²',
        floors: '5 tầng + tum',
        priceDisplay: '6,8 – 7,0 tỷ',
        unitPrice: '~113 tr/m²',
        status: 'Mở bán đợt 1',
      },
      {
        id: 'pr-2',
        code: 'LKB-72',
        name: 'Liền kề mặt tiền 6m (72–75 m²)',
        category: 'Liền kề',
        area: '72 – 75 m²',
        floors: '5 tầng + tum',
        priceDisplay: '7,9 – 8,6 tỷ',
        unitPrice: '~108 tr/m²',
        status: 'Còn bảng hàng',
      },
      {
        id: 'pr-3',
        code: 'SHB-96',
        name: 'Shophouse mặt tiền 6m (90–120 m²)',
        category: 'Shophouse',
        area: '90 – 120 m²',
        floors: '5 tầng + tum',
        priceDisplay: '11,5 – 13,5 tỷ',
        unitPrice: '~125 tr/m²',
        status: 'Số lượng giới hạn',
      },
      {
        id: 'pr-4',
        code: 'SL-180',
        name: 'Biệt thự song lập (162–200 m²)',
        category: 'Biệt thự song lập',
        area: '162 – 200 m²',
        floors: '3 – 4 tầng',
        priceDisplay: 'Từ 16,0 tỷ',
        unitPrice: '~120 tr/m²',
        status: 'Số lượng giới hạn',
      },
      {
        id: 'pr-5',
        code: 'DL-310',
        name: 'Biệt thự đơn lập (279–434 m²)',
        category: 'Biệt thự đơn lập',
        area: '279 – 434 m²',
        floors: '3 tầng',
        priceDisplay: 'Liên hệ VIP',
        unitPrice: 'Theo vị trí',
        status: 'Số lượng giới hạn',
      },
    ],
  },
  strengths: {
    title: 'DỰ ÁN KING PARK – 10 Điểm mạnh hấp dẫn đầu tư',
    intro:
      'DỰ ÁN KING PARK là dự án bất động sản đẳng cấp tại Bắc Ninh. Với tiềm năng đầy hứa hẹn và vị trí đắc địa, dự án thu hút sự quan tâm của đông đảo nhà đầu tư và người mua nhà.',
    conclusion:
      'Với sự kết hợp hoàn hảo giữa vị trí đắc địa, tiện ích đẳng cấp và phong cách sống hiện đại, dự án đang là lựa chọn hàng đầu của các nhà đầu tư và người mua nhà tại Bắc Ninh.',
    items: [
      {
        id: 'st-1',
        number: '01',
        title: 'Vị trí đắc địa',
        description:
          'Tiềm năng tăng giá cao khi Bắc Ninh đẩy mạnh hạ tầng đô thị ven sông Cầu và chính thức trở thành Thành phố trực thuộc Trung ương.',
      },
      {
        id: 'st-2',
        number: '02',
        title: 'Chủ đầu tư uy tín',
        description:
          'Vingroup là thương hiệu bất động sản số 1 tại Việt Nam, hợp tác chiến lược cùng MIK Group đảm bảo tiến độ và chất lượng vượt trội.',
      },
      {
        id: 'st-3',
        number: '03',
        title: 'Quy hoạch đồng bộ',
        description:
          'Quy mô 268,81 ha được quy hoạch bài bản với tỷ lệ cây xanh, công viên và mặt nước lớn, mật độ đất ở chỉ 18,5%.',
      },
      {
        id: 'st-4',
        number: '04',
        title: 'Sản phẩm đa dạng',
        description:
          'Liền kề phù hợp ở hoặc cho thuê; Shophouse tích hợp kinh doanh bền vững; Biệt thự song lập và đơn lập cho giới tinh hoa.',
      },
      {
        id: 'st-5',
        number: '05',
        title: 'Tiện ích nội khu vượt trội',
        description:
          'Hệ sinh thái All-in-One khép kín: Vinschool, phòng khám Vinmec, trung tâm thương mại, sân golf 18 hố Vinpearl Golf, công viên nước.',
      },
      {
        id: 'st-6',
        number: '06',
        title: 'An ninh 24/7',
        description:
          'Hệ thống camera giám sát thông minh, đội ngũ bảo vệ tuần tra 24/7 và kiểm soát ra vào nhiều lớp an toàn.',
      },
      {
        id: 'st-7',
        number: '07',
        title: 'Không gian xanh mở',
        description:
          '101,69 ha đất cây xanh kết hợp 27,26 ha mặt nước và 20+ vườn chủ đề nội khu giúp cư dân tận hưởng không khí trong lành quanh năm.',
      },
      {
        id: 'st-8',
        number: '08',
        title: 'Tiến độ và chất lượng đảm bảo',
        description:
          'Thi công bởi Vincons, khởi công tháng 9/2026 và bàn giao dự kiến từng giai đoạn đúng cam kết chủ đầu tư.',
      },
      {
        id: 'st-9',
        number: '09',
        title: 'Đội ngũ quản lý chuyên nghiệp',
        description:
          'Vận hành bởi Vinhomes với chuẩn dịch vụ cư dân đồng bộ, giữ gìn cảnh quan và giá trị tài sản bền vững.',
      },
      {
        id: 'st-10',
        number: '10',
        title: 'Cộng đồng cư dân đẳng cấp',
        description:
          'Quy tụ giới chủ doanh nghiệp, chuyên gia nước ngoài và các gia đình tri thức tại thủ phủ công nghiệp miền Bắc.',
      },
    ],
  },
  gallery: [
    { id: 'g1', title: 'Toàn cảnh bán đảo Hòa Long', category: 'Phối cảnh', imageUrl: SSM_IMG.hero },
    { id: 'g2', title: 'Key Visual Vinhomes King Park × MIK Group', category: 'Thương hiệu', imageUrl: SSM_IMG.keyVisual },
    { id: 'g3', title: 'Dãy nhà mẫu LKA – Phân khu Thời Đại', category: 'Thời Đại', imageUrl: SSM_IMG.thoiDaiPerspective },
    { id: 'g4', title: 'Dãy nhà mẫu LKA.10 – Phân khu Hưng Thịnh', category: 'Hưng Thịnh', imageUrl: SSM_IMG.hungThinhPerspective },
  ],
  contact: {
    title: 'Đăng ký nhận thông tin mới nhất từ dự án',
    subtitle: 'Chúng tôi hỗ trợ khách hàng liên tục 24/7 — Gửi ngay bảng giá gốc & hồ sơ mặt bằng chi tiết.',
    hotline: '0968 886 289',
    email: 'info@ssmgroup.com.vn',
    companyFullName: 'Công ty Cổ phần Tập đoàn Phát triển Bất động sản SSM Group',
    companyDesc:
      'SSM Group là đơn vị phân phối bất động sản cao cấp hàng đầu Việt Nam. Doanh nghiệp là đối tác chiến lược của các chủ đầu tư lớn.',
    scaleText: 'Lĩnh vực: Phân phối và tư vấn phát triển bất động sản cao cấp · Quy mô: Hơn 16 văn phòng, 800 nhân sự và 2.000 cộng tác viên trên toàn quốc.',
    address: 'Trụ sở chính tại Hà Nội: SB01-56 & SB01-58 đường Sao Biển 1, Ocean Park 1, Gia Lâm, Hà Nội',
    privacyText:
      'Khi sử dụng dịch vụ của chúng tôi, bạn tin tưởng cung cấp thông tin của bạn cho chúng tôi. Chúng tôi cam kết bảo vệ thông tin khách hàng và chỉ sử dụng để gửi tài liệu tư vấn dự án Vinhomes King Park.',
    copyrightNote: '© 2026 SSM Group · Đơn vị phân phối chính thức dự án Vinhomes King Park Bắc Ninh.',
    webhookUrl:
      'https://script.google.com/macros/s/AKfycbwWQBYNxXvMtZy4O4OvgK6ck1Egji6Kuekt2JHGxnTqrQOOAXRzvAhYe_vA5VL6G4a-2Q/exec',
  },
};
