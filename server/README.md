# Kể Vịt nghe — bộ nhận form

Nhận câu trả lời từ trang `/gui-van-de/`, lưu vào `/var/lib/ke-vit-nghe/ke-vit-nghe.jsonl` (chỉ máy chủ đọc được), báo về Telegram, tự xóa bản ghi quá 90 ngày. Không cần cài thư viện.

Chạy test: `node --test server/`

## Cài lên VPS (chủ dự án tự chạy)

1. **Tạo bot Telegram:** nhắn `@BotFather` → `/newbot` → lấy mã bot. Nhắn cho bot một tin bất kỳ, rồi mở `https://api.telegram.org/bot<MÃ_BOT>/getUpdates` để lấy `chat.id`.
2. **Trên VPS:**
   ```bash
   sudo apt-get install -y nodejs   # bỏ qua nếu `node -v` đã từ 20 trở lên
   sudo useradd --system --no-create-home kevit
   sudo mkdir -p /opt/ke-vit-nghe /etc/ke-vit-nghe
   # chép server/ke-vit-nghe.mjs vào /opt/ke-vit-nghe/ và server/deploy/ke-vit-nghe.service vào /etc/systemd/system/
   sudo nano /etc/ke-vit-nghe/env
   #   TELEGRAM_BOT_TOKEN=...
   #   TELEGRAM_CHAT_ID=...
   sudo chmod 600 /etc/ke-vit-nghe/env
   sudo systemctl daemon-reload
   sudo systemctl enable --now ke-vit-nghe
   curl -s 127.0.0.1:8790/api/health   # phải ra {"ok":true}
   ```
3. **Caddy:** trong khối `goldenducklab.tech { ... }`, thêm dòng này **trước** `file_server`, rồi `sudo systemctl reload caddy`:
   ```
   reverse_proxy /api/* 127.0.0.1:8790
   ```
4. **Thử:** vào trang Kể Vịt nghe, gửi một câu dữ liệu giả, kiểm tra Telegram có tin.

## Xem câu trả lời
- Telegram: mỗi câu trả lời một tin.
- Toàn bộ: `sudo cat /var/lib/ke-vit-nghe/ke-vit-nghe.jsonl`
- Xóa sớm theo yêu cầu: sửa file đó, bỏ dòng tương ứng.

Nếu bộ nhận chưa chạy hoặc lỗi, form tự chuyển sang cách cũ (soạn tin Zalo), không mất câu trả lời.
