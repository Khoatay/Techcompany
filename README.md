# Golden Duck Lab

Website tiếng Việt giới thiệu sản phẩm, ý tưởng và dịch vụ của Golden Duck Lab. Astro 5 xuất HTML tĩnh, Nginx phục vụ thư mục build trong Docker. Font Be Vietnam Pro được đóng gói cùng website.

## Chạy trên máy

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Trang dev mặc định ở `http://localhost:4321`. Bản build nằm trong `dist/`.

## Cập nhật nội dung

- Mỗi sản phẩm, ý tưởng, demo và dịch vụ là một file JSON trong `src/data/<nhóm>/vi/`. Tên file dùng cho đường dẫn chi tiết của sản phẩm và demo. Trường `order` sắp xếp thứ tự, còn `draft: true` ẩn sản phẩm khỏi bản build.
- Đặt SVG trong `src/assets/` và dùng tên file trong trường `image.file`. Điền mô tả ảnh ở `image.alt` và khai rõ loại ảnh trong `image.type`. Astro kiểm tra dữ liệu theo `src/content.config.ts`. Sản phẩm nội bộ bị chặn link truy cập. Sản phẩm công khai cần link demo dùng dữ liệu giả.
- Chữ giao diện dùng chung nằm trong `src/i18n/vi.ts`. Khi có bản tiếng Anh, thêm locale `en` trong Astro, đặt trang ở `/en/` và dùng bộ chữ cùng dữ liệu tiếng Anh tương ứng.

## Biểu mẫu

Ba form HTML tự code, trường nằm trong [src/forms/config.ts](src/forms/config.ts), chữ trong `src/i18n/vi.ts`. Form soạn tin và sao chép để khách dán vào Zalo; website không nhận hay lưu dữ liệu.

## Docker

Để xem bản đóng gói trên máy có Docker, chạy:

```bash
docker build -t goldenducklab .
docker run --rm -p 8080:80 goldenducklab
```

Mở `http://localhost:8080`. Trên Coolify, chọn build pack Dockerfile, cổng container 80 và gắn tên miền. Chủ dự án kiểm tra bản preview trước khi triển khai.
