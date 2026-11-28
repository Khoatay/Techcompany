# Kế hoạch giai đoạn 2 (gộp)

Trạng thái: chờ chủ dự án duyệt. Gộp từ giai-doan-2-claude.md và giai-doan-2-codex.md (viết độc lập). Codex chưa xem bản gộp.

## Tóm tắt

Web đã chạy nhưng khách chưa dùng thử được gì: 18 demo chỉ là ảnh, 2 app thật cần tài khoản. Giai đoạn này: giữ an toàn những gì đã có, ra một app người lạ dùng được, rồi hoàn thiện trade và EntryVN.

## Các bước

1. **An toàn** (chủ dự án + Claude): chốt nơi lưu code; rà file trước khi push; sao lưu dữ liệu EntryVN và khôi phục thử; tài khoản deploy thay khóa root; kiểm tra trade và EntryVN chặn người lạ. *Xong khi* có bản sao ngoài máy và người lạ không vào được.
2. **App thật đầu tiên** (Claude + Codex): Đóng dấu ảnh, chạy trong trình duyệt, không tài khoản. Xem lại app "Chụp & Quét" ở nhánh claude/affectionate-cannon-q77lry, có thể dùng lại. *Xong khi* người lạ dùng được trên điện thoại từ nút trên thẻ.
3. **Trade và EntryVN** (chủ dự án + Claude, Codex review): lập danh sách lỗi, sửa, rồi bản dùng thử riêng với dữ liệu giả. Mỗi lúc một app. *Xong khi* nút "Dùng thử" chạy và không chạm dữ liệu thật.
4. **Máy tính lot Forex** (Claude + Codex): công cụ miễn phí kéo khách từ Google. *Xong khi* kết quả khớp MT5.
5. **Website lĩnh vực đầu tiên**: gắn với app nào xong trước. Cấu hình hiện chặn link website cho app nội bộ, cần nới.
6. **Đo và phản hồi**: thống kê không cookie; người thứ hai ghi lỗi và câu hỏi; đổi form gửi thẳng nếu khách bỏ dở ở Zalo.
7. **Nội dung**: ảnh màn hình thật (dữ liệu giả), chủ dự án thay ý tưởng demo; ảnh bìa mạng xã hội.

## Điểm bất đồng

| Chủ đề | Claude | Codex | Đề xuất |
|---|---|---|---|
| App thật đầu tiên | Máy tính lot Forex | Đóng dấu ảnh hàng loạt | Đóng dấu ảnh: dễ thấy, rộng khách, có sẵn code liên quan ở nhánh khác |
| Dùng thử app nào trước | Trade | EntryVN Ops | Chờ danh sách lỗi; app ít lỗi hơn làm trước |
| Nút chính của app nội bộ | Giữ "Đăng nhập" | "Xem sản phẩm" | Chủ dự án quyết |
| Số thẻ ở trang chủ | Giữ 22 thẻ | Chỉ vài thẻ nổi bật | Giữ 22: chủ dự án yêu cầu nhiều thẻ |
| Website lĩnh vực | Làm sau bản dùng thử, theo trade | Chỉ hiện khi có link thật | Theo app xong trước; vẫn giữ ô "Website sắp có" |
| Đo lượt xem, sao lưu EntryVN | Có | Không nhắc | Có |

## Rủi ro

Ôm nhiều app cùng lúc; lộ dữ liệu thật qua bản dùng thử; Forex bị hiểu là tư vấn đầu tư.
