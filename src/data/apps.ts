// ============================================================
//  DANH MỤC APP CỦA GOLDEN DUCK LAB
//  Thêm / sửa app chỉ cần chỉnh file này rồi deploy lại.
// ============================================================

export type CategoryId = 'finance' | 'education' | 'travel';

export type Status = 'live' | 'beta' | 'building' | 'idea';

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  tagline: string;
}

export interface Site {
  /** Tên hiển thị, ví dụ "Blog kiến thức" */
  label: string;
  /** URL đầy đủ, ví dụ "https://blog.example.com" */
  url: string;
}

export interface App {
  /** Dùng làm đường dẫn: /apps/<slug> */
  slug: string;
  name: string;
  category: CategoryId;
  status: Status;
  icon: string;
  /** Mô tả ngắn hiển thị trên thẻ */
  summary: string;
  /** Mô tả dài hơn ở trang chi tiết (tuỳ chọn) */
  description?: string;
  /** Link mở app (để trống nếu chưa chạy) */
  url?: string;
  /** Các web chạy song song gắn với app này */
  sites?: Site[];
  tags?: string[];
}

export const categories: Category[] = [
  {
    id: 'finance',
    name: 'Tài chính',
    icon: '📈',
    tagline: 'Trade, chứng khoán, crypto và bất động sản',
  },
  {
    id: 'education',
    name: 'Học tập',
    icon: '🎓',
    tagline: 'Ngoại ngữ và các môn học theo hướng trò chơi',
  },
  {
    id: 'travel',
    name: 'Du lịch',
    icon: '🧭',
    tagline: 'Khám phá điểm đến và công cụ quản lý cho người làm du lịch',
  },
];

export const statusLabel: Record<Status, string> = {
  live: 'Đang chạy',
  beta: 'Beta',
  building: 'Đang làm',
  idea: 'Ý tưởng',
};

// Lưu ý: các app dưới đây là danh sách khởi đầu dựa trên kế hoạch.
// Khi app nào lên sóng, đổi status thành 'live' và điền url / sites.
export const apps: App[] = [
  // ---------------- TÀI CHÍNH ----------------
  {
    slug: 'trade-journal',
    name: 'Trade Journal',
    category: 'finance',
    status: 'idea',
    icon: '📒',
    summary: 'Nhật ký giao dịch: ghi lệnh, thống kê winrate, R:R và cảm xúc khi trade.',
    tags: ['trade', 'thống kê'],
    sites: [],
  },
  {
    slug: 'stock-watch',
    name: 'Stock Watch VN',
    category: 'finance',
    status: 'idea',
    icon: '🏦',
    summary: 'Theo dõi danh mục cổ phiếu Việt Nam, cảnh báo giá và ghi chú phân tích.',
    tags: ['chứng khoán'],
  },
  {
    slug: 'crypto-tracker',
    name: 'Crypto Tracker',
    category: 'finance',
    status: 'idea',
    icon: '🪙',
    summary: 'Tổng hợp tài sản crypto từ nhiều ví/sàn, lãi lỗ theo thời gian thực.',
    tags: ['coin', 'portfolio'],
  },
  {
    slug: 'bds-calculator',
    name: 'BĐS Calculator',
    category: 'finance',
    status: 'idea',
    icon: '🏠',
    summary: 'Tính khoản vay, dòng tiền cho thuê và lợi suất khi đầu tư bất động sản.',
    tags: ['bất động sản', 'công cụ'],
  },

  // ---------------- HỌC TẬP ----------------
  {
    slug: 'english-quest',
    name: 'English Quest',
    category: 'education',
    status: 'idea',
    icon: '🇬🇧',
    summary: 'Học tiếng Anh qua nhiệm vụ hằng ngày, flashcard và luyện phát âm.',
    tags: ['tiếng Anh', 'game hoá'],
  },
  {
    slug: 'han-tu',
    name: 'Hán Tự Dojo',
    category: 'education',
    status: 'idea',
    icon: '🇨🇳',
    summary: 'Học tiếng Trung: luyện chữ Hán, HSK và hội thoại theo cấp độ.',
    tags: ['tiếng Trung', 'HSK'],
  },
  {
    slug: 'su-viet',
    name: 'Sử Việt Hành Trình',
    category: 'education',
    status: 'idea',
    icon: '🏯',
    summary: 'Game nhập vai xuyên suốt các triều đại, trả lời câu hỏi lịch sử để mở khoá màn chơi.',
    tags: ['lịch sử', 'game'],
  },
  {
    slug: 'math-arena',
    name: 'Math Arena',
    category: 'education',
    status: 'idea',
    icon: '🧮',
    summary: 'Đấu trường toán học: giải đố tốc độ, xếp hạng với bạn bè.',
    tags: ['toán', 'game'],
  },

  // ---------------- DU LỊCH ----------------
  {
    slug: 'trip-planner',
    name: 'Trip Planner',
    category: 'travel',
    status: 'idea',
    icon: '🗺️',
    summary: 'Lên lịch trình du lịch theo ngày, chia sẻ chi phí cho cả nhóm.',
    tags: ['lịch trình'],
  },
  {
    slug: 'tour-manager',
    name: 'Tour Manager',
    category: 'travel',
    status: 'idea',
    icon: '🚌',
    summary: 'Quản lý tour, khách, hướng dẫn viên và lịch khởi hành cho công ty lữ hành.',
    tags: ['quản lý', 'B2B'],
  },
  {
    slug: 'homestay-desk',
    name: 'Homestay Desk',
    category: 'travel',
    status: 'idea',
    icon: '🛎️',
    summary: 'Quản lý phòng, đặt chỗ và doanh thu cho homestay, khách sạn nhỏ.',
    tags: ['quản lý', 'lưu trú'],
  },
];

export const appsByCategory = (id: CategoryId) => apps.filter((a) => a.category === id);
export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!;
