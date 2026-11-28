# Bộ nhận diện Golden Duck Lab

[Ảnh tổng quan](preview.png)

Biểu tượng chữ G liền đầu vịt phát triển từ phương án B. Bản màu dùng chuyển sắc vàng kim từ `#E6A422`, qua `#F3BC3E`, tới `#FFE089`. Chữ trong logo là đường path và có thể mở bằng trình chỉnh sửa SVG mà không cần cài phông.

## Tệp sử dụng

| Nhóm | Tệp |
| --- | --- |
| Logo màu, đen, trắng | `icon`, `horizontal`, `vertical` ở dạng SVG và PNG. Bản đơn sắc có hậu tố `-black` hoặc `-white`. |
| Favicon và biểu tượng ứng dụng | `favicon-16` và `favicon-32` có SVG và PNG. `icon-48.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` và `icon-maskable-512.png`. |
| Ảnh đại diện | `avatar.png` · 1080 × 1080 px |
| Ảnh bìa | `facebook-cover.png` · 1640 × 624 px, `youtube-cover.png` · 2560 × 1440 px, `zalo-cover.png` · 1500 × 500 px |
| Bài đăng, story, chia sẻ link | `post.png` · 1080 × 1350 px, `story.png` · 1080 × 1920 px, `link.png` · 1200 × 630 px |
| Watermark | `watermark.png` · 900 × 232 px, logo trắng trên nền trong suốt |
| Văn phòng | `business-card-front.svg` và `business-card-back.svg` · 90 × 54 mm. `letterhead.svg` · A4. `email-signature.html` dùng làm mẫu chữ ký. |

## Màu và tương phản

Tỷ lệ tính theo độ chói tương đối sRGB. Chữ thông thường đạt tối thiểu 4,5:1 ở các cặp được chỉ định cho chữ bên dưới.

| Màu | Nền | Tỷ lệ | Cách dùng |
| --- | --- | ---: | --- |
| Than `#1D1A14` | Kem `#FBF8F1` | 16,36:1 | Chữ chính |
| Than `#1D1A14` | Vàng `#FFD45A` | 12,24:1 | Chữ trên nút vàng, cũng là tỷ lệ dấu vàng trên ô than |
| Gold đậm `#704500` | Kem `#FBF8F1` | 7,79:1 | Liên kết, điểm nhấn bằng chữ và viền khi dùng bàn phím |
| Gold đậm `#704500` | Vàng kem `#FFF1C9` | 7,35:1 | Chữ nhãn và thông báo |
| Gold đậm `#704500` | Nền chân trang `#F2EBDC` | 6,96:1 | Liên kết trên nền chân trang |
| Gold đậm `#704500` | Trắng `#FFFFFF` | 8,27:1 | Liên kết trong chữ ký email |
| Nâu xám `#5E5342` | Trắng kem `#FFFDF8` | 7,40:1 | Chữ phụ |
| Nâu xám `#5E5342` | Vàng kem `#FFF1C9` | 6,69:1 | Chữ phụ trong thông báo |
| Trắng `#FFFFFF` | Than `#1D1A14` | 17,35:1 | Chữ và logo trắng trên nền tối |
| Vàng kim `#E6A422` đến `#FFE089` | Than `#1D1A14` | 8,01–13,45:1 | Biểu tượng vàng kim trên nền than |
| Vàng `#FFD45A` | Kem `#FBF8F1` | 1,34:1 | Mảng trang trí |

## Phông và bố trí

- **Website.** Be Vietnam Pro 400 cho nội dung, 600 cho nhãn, 800 cho tiêu đề. Dự phòng `system-ui, sans-serif`.
- **Ấn phẩm và ảnh mạng xã hội.** Ubuntu 400 và 700, với DejaVu Sans làm phông dự phòng trong SVG có chữ sửa được. Dùng Arial trong chữ ký email.
- **Logo.** Giữ đúng tỷ lệ. Chừa khoảng trống quanh hình tương đương ít nhất một phần tư bề rộng biểu tượng. Dùng bản ngang cho vùng rộng, bản dọc cho bố cục giữa và biểu tượng riêng cho ô vuông.
- **Nền.** Dùng bản đen trên nền sáng và bản trắng hoặc biểu tượng vàng trên nền than. Với ảnh phức tạp, đặt biểu tượng trên ô than hoặc đặt watermark trắng ở góc ảnh tối đủ tương phản.
- **Cỡ nhỏ.** Chọn favicon đúng cỡ 16 px hoặc 32 px để giữ mắt và mỏ. Tệp maskable 512 px có nền kín, hình chính nằm trong vùng an toàn.
- **Mẫu liên hệ.** Sửa `[Tên]` và `[Email]` trước khi in hoặc sử dụng chữ ký. SVG danh thiếp có kích thước thành phẩm. Chữ ký tải biểu tượng từ đường dẫn công khai của website sau khi bản cập nhật được triển khai.
