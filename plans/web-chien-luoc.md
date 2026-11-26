# Sửa web goldenducklab theo chiến lược mới

Nguồn: [chien-luoc-gop.md](chien-luoc-gop.md). Nhánh: `feature/ke-vit-nghe`, làm tiếp trên form vừa chạy.

## Đổi gì
1. **Trang chủ**
   - Hero giữ slogan. Câu dẫn đổi thành định hướng: "Mang công nghệ đến những công việc mà công nghệ còn bỏ quên."
   - Thêm 3 nguyên tắc: bán thời gian tiết kiệm, không cần biết prompt hay lập trình, xuất đúng Word/Excel/PDF.
   - Thêm dải "Vịt đang lắng nghe": trader và công ty du lịch nhỏ (nhóm thử đầu), nút Kể Vịt nghe.
   - Đoạn giới thiệu đổi theo định vị mới.
2. **Lab**: mỗi ý tưởng ghi vấn đề, ai dùng, trạng thái (Đang khảo sát / Để sau), nút "Tôi cần cái này" mở Kể Vịt nghe đã gắn sẵn ý tưởng.
   - Thêm Duck Sheet và Duck Report (hai ứng viên MVP), trạng thái Đang khảo sát.
   - Máy tính lot Forex và Hồ sơ visa: Đang khảo sát, vì gần nhóm trader và du lịch.
   - Bé học và Game lịch sử: Để sau (90 ngày tới không làm).
3. **Kể Vịt nghe** nhận thêm trường `idea` (mã ý tưởng) để đếm ai cần ý tưởng nào.

## Ai làm
- Claude: dữ liệu, chữ, form, bộ nhận.
- Codex: giao diện các khối mới và thẻ ý tưởng, review code Claude.

## Không làm
Không thêm sản phẩm mới, không bình chọn, không trang Duck Radar, không đổi tên miền hay màu thương hiệu.

## Kiểm tra
`npm run build`, `node --test server/`, xem trên điện thoại (Codex).
