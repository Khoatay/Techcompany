# Kế hoạch giai đoạn 2 (Claude)

## Hiện trạng

Web đã chạy ở goldenducklab.tech: 4 sản phẩm, 18 demo ý tưởng (chỉ có ảnh), trang Nuôi vịt, form soạn tin Zalo, logo B, Astro 7, 0 cảnh báo bảo mật. 22 thẻ đều "Website sắp có". Trade và EntryVN đang dùng cá nhân, cần tài khoản, còn lỗi, code không nằm trong repo này. Code chỉ có trên máy và VPS, chưa push.

## Mục tiêu

Có ít nhất một app người lạ dùng được, có người vào web, và không mất công sức đã làm.

## Các bước (theo thứ tự)

1. **An toàn:** sao lưu code ngoài máy (repo riêng tư); sao lưu dữ liệu EntryVN; thay khóa root bằng tài khoản deploy ít quyền; kiểm tra trade và EntryVN chặn người lạ. Vì hỏng ổ cứng là mất hết, và EntryVN có dữ liệu khách.
2. **App miễn phí đầu tiên: máy tính lot Forex.** Nhỏ, không cần tài khoản, không lưu dữ liệu, có thể kéo khách từ Google và dẫn sang trade. Làm ngay trong web Astro.
3. **Sửa lỗi và bản dùng thử:** trade trước (đơn giản hơn), EntryVN sau. Bản dùng thử tách riêng, dữ liệu giả, không nối với dữ liệu thật.
4. **Website lĩnh vực đầu tiên:** web trade gắn với app trade, vài bài hướng dẫn thật.
5. **Đo và nhận phản hồi:** thống kê không cookie; form gửi thẳng về thay vì dán Zalo.
6. **Nội dung:** thay ảnh AI của sản phẩm thật bằng ảnh màn hình dữ liệu giả; chủ dự án thay dần ý tưởng demo.
7. **Sau cùng:** một demo học tập (ghép nguyên tử), ảnh bìa mạng xã hội, tiếng Anh.

## Rủi ro

- Làm nhiều app cùng lúc thì không cái nào xong: mỗi lúc chỉ một app.
- Forex: chỉ là công cụ tính, không khuyến nghị, không kéo khách cho sàn.
- Bản dùng thử lộ dữ liệu thật: dùng máy chủ và cơ sở dữ liệu riêng.

## Kiểm tra

Mỗi bước có tiêu chí xong riêng: khôi phục thử bản sao lưu; kết quả lot khớp với MT5 ở các cặp tiền phổ biến; người lạ vào bản dùng thử không thấy dữ liệu thật.
