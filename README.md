# Golden Duck Lab — goldenducklab.tech

Trang chủ của lab: giới thiệu tất cả app (Tài chính, Học tập, Du lịch) và các website gắn với từng app.

Xây bằng [Astro](https://astro.build), xuất ra web tĩnh, phục vụ bằng Nginx trong Docker.

## Thêm / sửa app

Chỉ cần sửa **`src/data/apps.ts`**:

```ts
{
  slug: 'english-quest',          // đường dẫn: /apps/english-quest
  name: 'English Quest',
  category: 'education',          // finance | education | travel
  status: 'live',                 // live | beta | building | idea
  icon: '🇬🇧',
  summary: 'Mô tả ngắn trên thẻ',
  description: 'Mô tả dài ở trang chi tiết (tuỳ chọn)',
  url: 'https://english.goldenducklab.tech',
  sites: [
    { label: 'Blog học tiếng Anh', url: 'https://blog.englishquest.vn' },
  ],
  tags: ['tiếng Anh', 'game hoá'],
}
```

Muốn thêm lĩnh vực mới: thêm vào mảng `categories` và vào kiểu `CategoryId`.

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # xuất ra thư mục dist/
```

## Deploy lên VPS Hostinger

### Cách 1 — Coolify / Dokploy (khuyên dùng khi có nhiều app)

1. Cài Coolify hoặc Dokploy trên VPS (Hostinger có template sẵn).
2. Tạo app mới → nguồn GitHub → chọn repo này, build pack **Dockerfile**, cổng **80**.
3. Gắn domain `goldenducklab.tech` (và `www.goldenducklab.tech`). SSL được cấp tự động.
4. Bật auto-deploy: mỗi lần push lên GitHub là web tự cập nhật.

### Cách 2 — Docker thủ công

```bash
git clone <repo> goldenducklab && cd goldenducklab
docker build -t goldenducklab .
docker run -d --name goldenducklab --restart unless-stopped -p 8080:80 goldenducklab
```

Sau đó cho reverse proxy (Nginx/Caddy) trỏ `goldenducklab.tech` về `localhost:8080`.

### DNS

Tại nơi quản lý tên miền, tạo bản ghi:

| Loại | Tên | Giá trị |
|---|---|---|
| A | `@` | IP của VPS |
| A | `www` | IP của VPS |
| A | `*` | IP của VPS (để dùng subdomain cho từng app, ví dụ `trade.goldenducklab.tech`) |
