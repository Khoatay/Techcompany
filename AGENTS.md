# Golden Duck Lab — bối cảnh dự án

Dành cho mọi AI làm việc trong repo này (Claude, Codex, Antigravity). Đọc trước khi làm, để chủ dự án không phải giải thích lại.

Quy ước: **CHƯA CÓ** = đang chờ chủ dự án cung cấp. Không tự bịa.

## 1. Về lab

- **Đội:** 2 người. Chủ dự án code (cùng AI); người còn lại test và làm marketing.
- **Mục tiêu:**
  1. Kiếm tiền và dùng chính các sản phẩm cho công việc của mình.
  2. PR năng lực để nhận job thiết kế/làm app và dạy 1-1 có thu phí.
- **Web goldenducklab.tech:** nơi tổng hợp sản phẩm đang có, ý tưởng sắp làm, giới thiệu năng lực làm app.
- **Ngôn ngữ:** tiếng Việt trước. Phải chuẩn bị sẵn đa ngôn ngữ: chữ giao diện tách ra file riêng, tiếng Anh sau này nằm ở `/en/`.
- **Thương hiệu:** Golden Duck Lab, tông màu vàng gold.

## 2. Cấu trúc web cần có

| # | Phần | Nội dung |
|---|---|---|
| 1 | Trang chủ | Giới thiệu lab và các sản phẩm nổi bật |
| 2 | Sản phẩm | Mỗi sản phẩm có trang riêng dạng case study (vấn đề gặp phải → giải pháp → kết quả), ảnh chụp màn hình, link demo hoặc link dùng thật |
| 3 | Lab | Các ý tưởng sắp làm, gắn nhãn "Sắp ra mắt" |
| 4 | Dịch vụ | Nhận thiết kế/làm app (web app, PWA, Telegram Mini App, tự động hóa bằng AI) và hướng dẫn 1-1 "làm app bằng AI từ ý tưởng đến sản phẩm thật". Chưa ghi giá, chỉ để nút "Liên hệ" |
| 5 | Gửi vấn đề | Form để người xem gửi vấn đề trong công việc (các trường ở dưới) |

Trường của form "Gửi vấn đề": ngành nghề; quy mô; việc lặp lại hằng ngày/tuần; hiện đang làm bằng gì; tốn bao nhiêu giờ mỗi tuần; sẵn sàng trả bao nhiêu nếu có công cụ giải quyết.

## 3. Sản phẩm thật

Xóa hết 11 app mẫu trong `src/data/apps.ts`. Các sản phẩm thương mại đều có bản demo dùng **DỮ LIỆU GIẢ**.

| Sản phẩm | Mô tả | Link | Cách hiển thị |
|---|---|---|---|
| EntryVN Ops | Quản lý đơn fast track, e-visa, dịch vụ cho người nước ngoài tại Việt Nam | entryvn.goldenducklab.tech | Đang dùng **NỘI BỘ**, sẽ đóng gói bản thương mại sau. Chỉ hiển thị case study + ảnh đã che dữ liệu khách, kèm nút "Đăng ký nhận tin bản thương mại" |
| App entryvn.com | CHƯA CÓ | CHƯA CÓ | |
| Telegram Mini App cho khách Nga của entryvn | CHƯA CÓ | CHƯA CÓ | |
| Forex app | CHƯA CÓ (bối cảnh: chủ dự án trade forex trên MT5, dùng Exness VPS) | CHƯA CÓ | |

## 4. Ý tưởng trong Lab

- **Bé học:** app học cho trẻ 2–5 tuổi (PWA cho tablet Android, có giọng đọc, không quảng cáo, có khu vực phụ huynh và giới hạn thời gian).
- **Game lịch sử Việt Nam** cho trẻ cấp 1 (phiêu lưu qua các triều đại, sưu tầm nhân vật).
- **Máy tính khối lượng lệnh (lot) Forex:** công cụ miễn phí, kéo người dùng từ Google.
- **Công cụ hồ sơ xin visa nước ngoài cho người Việt** (đang khảo sát nhu cầu).

## 5. Kỹ thuật

- Hiện tại: Astro (web tĩnh) + Docker/Nginx, deploy lên VPS Hostinger (sẽ dùng Coolify, tự deploy từ GitHub).
- Form "Gửi vấn đề" và "Liên hệ" cần nơi nhận dữ liệu: ưu tiên cách đơn giản, rẻ, dễ bảo trì (ví dụ gửi về Telegram của chủ dự án hoặc một dịch vụ form).

## 6. Đội AI

| AI | Việc |
|---|---|
| Claude | Backend, logic, ghép code, cùng lên kế hoạch |
| Codex (lệnh `codex`) | Frontend, giao diện, hình ảnh, cùng lên kế hoạch, review code của Claude |
| Antigravity (lệnh `agy`) | Đọc tài liệu dài, nghiên cứu, test trình duyệt |
