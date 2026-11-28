# Kế hoạch của Claude: làm lại web goldenducklab

- **Yêu cầu:** làm lại web theo cấu trúc trong `AGENTS.md`. Chưa viết code.
- **Trọng tâm bản này:** cấu trúc, dữ liệu, đa ngôn ngữ, form. Phần giao diện do Codex lo; ở đây chỉ nêu ràng buộc kỹ thuật mà giao diện phải theo.
- **Ngày viết:** 2026-11-24. Viết độc lập, chưa xem bản của Codex.

## 1. Mục tiêu

Coi là xong khi:

1. Đủ 5 phần: Trang chủ, Sản phẩm, Lab, Dịch vụ, Gửi vấn đề. Thêm 3 trang phụ bắt buộc phải có: Liên hệ, Quyền riêng tư, 404.
2. Không còn 11 app mẫu.
3. Thêm hoặc sửa một sản phẩm chỉ cần sửa một file nội dung, không đụng code.
4. Mọi chữ giao diện nằm ở file riêng. Sau này bật tiếng Anh ở `/en/` mà không phải sửa component.
5. Ba form chạy được: Gửi vấn đề, Liên hệ, Đăng ký nhận tin. Không mất dữ liệu kể cả khi Telegram lỗi.
6. Không lộ dữ liệu khách thật, link nội bộ hay khóa bí mật.
7. `npm audit` không còn mức critical/high.

**Không làm đợt này:** bản dịch tiếng Anh, giá dịch vụ, thanh toán, đăng nhập, blog, thống kê truy cập, bản thân các app trong Lab.

## 2. Hiện trạng (đã kiểm tra trên máy)

| Mục | Kết quả |
|---|---|
| Build | Chạy được, 13 trang (11 app mẫu + trang chủ + 404) |
| Astro | Đang 5.18.2, có 5 cảnh báo (1 critical, 3 high, 1 low). Bản vá là Astro 7.4.13, cần Node ≥ 22.23.4 |
| Rủi ro thực tế | Thấp: code hiện tại không dùng các tính năng bị lỗi. Nhưng ta sắp dùng tối ưu ảnh, nên phải nâng cấp trước |
| Chữ giao diện | Viết thẳng trong file `.astro`, chưa tách |
| Font | Tải từ Google mỗi lần mở trang |
| Nginx | Chưa có header bảo mật, chưa có đường cho form |
| File bí mật | `.gitignore` chỉ bỏ qua `.env`, chưa bỏ qua `.env.local`…; `.dockerignore` chưa bỏ qua file nào loại này |
| Repo GitHub | Đang **công khai**. `AGENTS.md` và `plans/` sẽ công khai nếu push |

## 3. Sơ đồ trang

| Trang | Đường dẫn tiếng Việt | Đường dẫn tiếng Anh (sau) | Nguồn dữ liệu |
|---|---|---|---|
| Trang chủ | `/` | `/en/` | Chữ giao diện + sản phẩm có cờ "nổi bật" |
| Danh sách sản phẩm | `/san-pham/` | `/en/products/` | Bộ `products` |
| Chi tiết sản phẩm | `/san-pham/<tên>/` | `/en/products/<tên>/` | Bộ `products` |
| Lab | `/lab/` | `/en/lab/` | Bộ `ideas` (chưa có trang riêng từng ý tưởng) |
| Dịch vụ | `/dich-vu/` | `/en/services/` | Bộ `services` |
| Gửi vấn đề | `/gui-van-de/` | `/en/submit-a-problem/` | Định nghĩa form |
| Liên hệ | `/lien-he/` | `/en/contact/` | Định nghĩa form + kênh liên hệ |
| Quyền riêng tư | `/quyen-rieng-tu/` | `/en/privacy/` | Một file nội dung |
| 404 | `/404` | dùng chung | Chữ giao diện |

Menu chính: Sản phẩm · Lab · Dịch vụ · **Gửi vấn đề** (nút nổi bật). Liên hệ và Quyền riêng tư nằm ở chân trang.

## 4. Dữ liệu

Dùng **Content Collections** của Astro: mỗi sản phẩm/ý tưởng/dịch vụ là một file văn bản. Thiếu trường bắt buộc thì build báo lỗi ngay, không để lên mạng trang dở dang.

**Sản phẩm (`products`)**

| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| Tên, mô tả một câu | Có | |
| Trạng thái | Có | `internal` (dùng nội bộ) · `demo` (có bản demo) · `live` (dùng thật) |
| Vấn đề, Giải pháp, Kết quả | Có | Ba ô riêng để máy kiểm tra được là đã điền đủ |
| Ảnh chụp | Có (≥ 1) | Mỗi ảnh phải khai: chữ mô tả, chú thích, nguồn dữ liệu là `fake` (dữ liệu giả) hoặc `masked` (đã che) |
| Link demo, link dùng thật | Không | |
| Nút hành động | Có | `waitlist` · `demo` · `live` · `contact` |
| Nổi bật, thứ tự, thẻ | Không | |
| `draft` | Có | `true` thì không xuất hiện trên web |

Ba luật kiểm tra tự động khi build:

1. Trạng thái `internal` thì **cấm** có link dùng thật. Luật này bảo vệ EntryVN Ops khỏi bị lộ link do sơ ý.
2. Nút `demo`/`live` thì phải có link tương ứng.
3. Sản phẩm thương mại thì link demo phải ghi rõ là dữ liệu giả.

**Ý tưởng Lab (`ideas`):** tên, mô tả, dành cho ai, 2–4 điểm chính, nhãn "Sắp ra mắt", ghi chú phụ (ví dụ "Đang khảo sát nhu cầu" cho công cụ hồ sơ visa), thứ tự.

**Dịch vụ (`services`):** web app, PWA, Telegram Mini App, tự động hóa bằng AI, hướng dẫn 1-1. Mỗi mục: tên, mô tả, khách nhận được gì, nút Liên hệ điền sẵn chủ đề. Không có trường giá.

**Nội dung còn thiếu:** 3 trên 4 sản phẩm chưa có mô tả. Tạo sẵn file `draft: true` cho cả 3, điền xong mới bật. Bản đầu có thể lên mạng chỉ với EntryVN Ops. Không đăng trang rỗng, không tự bịa nội dung.

**Ảnh:** ưu tiên chụp từ bản dữ liệu giả. Nếu buộc phải che ảnh thật thì chủ dự án tự che bằng khối đặc trước khi đưa cho AI. Không dùng làm mờ, vì có thể khôi phục. Không đưa ảnh gốc vào repo, vì lịch sử git giữ lại mãi.

## 5. Đa ngôn ngữ

- Bật i18n có sẵn của Astro: ngôn ngữ `vi`, `en`; mặc định `vi` không có tiền tố; `en` nằm ở `/en/`.
- **Chữ giao diện:** một file cho mỗi ngôn ngữ (`vi`, sau này `en`). Gồm cả menu, nút, nhãn form, thông báo lỗi, thẻ SEO, chữ mô tả ảnh chung.
- **Nội dung:** tách theo thư mục ngôn ngữ (`products/vi/…`, sau này `products/en/…`), ghép cặp bằng cùng tên file.
- **Đường dẫn:** một bảng ánh xạ trang → đường dẫn theo ngôn ngữ. Component không viết cứng đường dẫn.
- **Tách khung và trang:** phần thân trang viết một lần trong `src/views/`; file trong `src/pages/` chỉ gọi lại kèm ngôn ngữ. Thêm tiếng Anh là thêm file mỏng + bản dịch.
- **Chưa bật tiếng Anh:** không hiện nút đổi ngôn ngữ, không tạo `hreflang` tới trang chưa có.
- **Dữ liệu form lưu bằng mã** (ví dụ `hours_5_10`), không lưu chữ hiển thị, để gộp được câu trả lời của hai ngôn ngữ.
- **Tự kiểm tra:** một script báo lỗi nếu có chữ tiếng Việt viết thẳng trong file giao diện; một script báo lỗi nếu thiếu khóa dịch.

## 6. Form và nơi nhận dữ liệu

### 6.1 Ba form (không phải hai)

`AGENTS.md` nhắc "Gửi vấn đề" và "Liên hệ", nhưng nút "Đăng ký nhận tin bản thương mại" của EntryVN Ops là form thứ ba.

| Form | Trường |
|---|---|
| Gửi vấn đề | Ngành nghề · Quy mô · Việc lặp lại hằng ngày/tuần · Đang làm bằng gì · Số giờ mỗi tuần · Sẵn sàng trả bao nhiêu · **Tên (tùy chọn) · Cách liên hệ lại** · Đồng ý |
| Liên hệ | Tên · Cách liên hệ lại · Chủ đề (làm app / hướng dẫn 1-1 / khác) · Nội dung · Đồng ý |
| Đăng ký nhận tin | Email · Sản phẩm quan tâm (tự điền) · Đồng ý nhận tin |

Danh sách trường trong `AGENTS.md` **chưa có cách liên hệ lại**. Không có nó thì nhận được vấn đề cũng không trả lời được, nên tôi đề xuất thêm.

Ô chọn khoảng (quy mô, số giờ, mức trả) dùng danh sách sẵn, có mục "Chưa biết" để người xem không bỏ ngang.

### 6.2 So sánh nơi nhận

Web tĩnh không thể tự gửi Telegram, vì khóa bot sẽ lộ trong trình duyệt. Phải có một phần chạy phía máy chủ.

| Cách | Ưu | Nhược | Chi phí |
|---|---|---|---|
| **A. API nhỏ trên VPS, lưu lại rồi báo Telegram** (đề xuất) | Không giới hạn lượt; giữ toàn bộ lịch sử để phân tích nhu cầu; cùng tên miền; dùng lại cho mọi sản phẩm sau này | Phải tự chống spam, sao lưu, cập nhật; thêm một container trên VPS | 0đ thêm |
| B. Dịch vụ form (Formspree…) | Xong trong một buổi, không phải trông máy chủ, có lọc spam | Formspree miễn phí 50 lượt/tháng, chỉ xem được 30 ngày gần nhất; hết lượt đúng lúc marketing có kết quả; dữ liệu ở bên thứ ba | 0đ, rồi khoảng 10–15 USD/tháng |
| C. n8n tự cài | Kéo thả, nối Google Sheets/AI dễ | Nặng cho 3 form; năm 2026 có nhiều lỗ hổng rất nặng đúng ở phần Form/Webhook (CVE-2026-21858, CVE-2026-27493), phải vá liên tục | 0đ thêm |
| D. Nhúng Google Forms/Tally | Nhanh nhất, có sẵn bảng tính | Lệch thương hiệu, khó đa ngôn ngữ, không khoe được năng lực làm app | 0đ |

**Đề xuất: A**, làm thật gọn:

- Không dùng thư viện ngoài, để ít phải cập nhật.
- Thứ tự bắt buộc: **lưu vào file dữ liệu trước, báo Telegram sau**. Telegram lỗi thì tự gửi lại, người xem vẫn thấy "đã nhận".
- Nếu API hỏng: trang web vẫn sống bình thường; form giữ nguyên chữ người xem đã gõ và hiện kênh liên hệ trực tiếp.
- Khóa Telegram do chủ dự án tự nhập trên Coolify. AI không bao giờ thấy.

**Lưu ý về Telegram:** Telegram bị nhà mạng Việt Nam chặn từ tháng 5/2025, tôi chưa xác minh được tình trạng hiện nay. VPS ở nước ngoài vẫn gửi được, nhưng chủ dự án phải chắc chắn mình đọc được. Đây là lý do phải lưu trước, báo sau.

### 6.3 Chống spam và quyền riêng tư

- Chống spam: ô bẫy ẩn, thời gian điền tối thiểu, giới hạn số lần gửi theo IP, giới hạn độ dài. Cloudflare Turnstile (miễn phí) chỉ thêm khi thật sự bị spam.
- Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15, hiệu lực 1/1/2026): phải nói rõ thu thập gì và để làm gì, đồng ý **theo từng mục đích**, lưu được bằng chứng đồng ý. Vì vậy: ô đồng ý không tích sẵn, lưu thời điểm và phiên bản thông báo, tách riêng đồng ý nhận tin.
- Không lưu địa chỉ IP. Đặt hạn xóa dữ liệu (đề xuất 24 tháng). Có cách yêu cầu xóa.
- Phần miễn trừ cho doanh nghiệp nhỏ và việc chuyển dữ liệu ra nước ngoài tôi chưa xác minh được, cần người có chuyên môn luật xác nhận.

## 7. Các bước

Làm trên nhánh `feature/lam-lai-web`. **Hết mỗi giai đoạn thì dừng**, chủ dự án xem rồi `/luu`, sau đó mới sang giai đoạn sau.

| GĐ | Việc | Ai | Xong khi |
|---|---|---|---|
| 0. Dọn nền | Nâng Astro 5 → 7, Node trong Docker khớp máy dev (26); thêm `.env.*` vào file bỏ qua; kiểm tra chữ không bị dính nhau (Astro 7 đổi cách xử lý khoảng trắng) | Claude | Build được, `npm audit` sạch critical/high |
| 1. Khung | Xóa 11 app mẫu; tạo bộ dữ liệu, kiểm tra build, i18n, bảng đường dẫn; dựng đủ trang với giao diện thô | Claude | Đủ trang, script kiểm tra chữ cứng đạt |
| 2. Giao diện | Áp thiết kế lên khung, bản điện thoại trước | Codex | Đạt tiêu chí giao diện của Codex |
| 3. Form + API | Định nghĩa form dùng chung, API, lưu trữ, Telegram, chống spam, trang Quyền riêng tư | Claude (Codex làm giao diện form) | Test API đạt; gửi thử bằng dữ liệu giả thấy tin báo |
| 4. SEO + triển khai | Sitemap, robots, thẻ chia sẻ, header bảo mật, `docker-compose`, cập nhật README | Claude | Chạy được bằng Docker trên máy dev |
| 5. Nội dung + nghiệm thu | Điền nội dung thật, test trên trình duyệt, bạn đồng hành test thử | Antigravity + 2 người | Đạt mục 10 |

Triển khai lên VPS do chủ dự án tự bấm trên Coolify. AI chỉ viết hướng dẫn.

## 8. File sẽ đụng tới

| Nhóm | File |
|---|---|
| Xóa | `src/data/apps.ts`, `src/components/AppCard.astro`, `src/pages/apps/[slug].astro` |
| Sửa | `package.json`, `package-lock.json`, `astro.config.mjs`, `Dockerfile`, `nginx.conf`, `.gitignore`, `.dockerignore`, `README.md`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/404.astro`, `src/styles/global.css` |
| Thêm (dữ liệu) | `src/content.config.ts`, `src/content/{products,ideas,services,pages}/vi/*` |
| Thêm (ngôn ngữ) | `src/i18n/*` |
| Thêm (trang) | `src/views/*`, `src/pages/{san-pham,lab,dich-vu,gui-van-de,lien-he,quyen-rieng-tu}` |
| Thêm (form) | `shared/` (định nghĩa form dùng chung), `api/*`, `docker-compose.yml`, `.env.example` (chỉ tên biến) |
| Thêm (kiểm tra) | `scripts/*` |

## 9. Rủi ro

| Rủi ro | Cách xử lý |
|---|---|
| Lộ link hoặc dữ liệu EntryVN Ops | Luật build ở mục 4; quét thư mục kết quả trước khi lên mạng; người thứ hai duyệt từng ảnh |
| Repo công khai làm lộ bối cảnh kinh doanh | Chuyển repo sang private trước khi push. Coolify đọc được repo private qua GitHub App. Đổi lại: gói GitHub miễn phí không có khóa nhánh `main` cho repo private |
| Nâng Astro vượt 2 bản lớn | Làm riêng ở giai đoạn 0, trước mọi thay đổi khác, dễ quay lại |
| API công khai có thể nằm cùng VPS với EntryVN (có dữ liệu khách thật) | Container riêng, không mở cổng ra ngoài, không quyền root, không chung mạng hay ổ đĩa với EntryVN |
| Giới hạn gửi theo IP chặn nhầm tất cả mọi người | Nginx nằm sau proxy của Coolify, phải đọc đúng IP thật; có bước test riêng |
| Mất dữ liệu form khi deploy lại | Tài liệu Coolify không nói rõ, nên test: gửi thử → deploy lại → kiểm tra còn dữ liệu |
| Nội dung Forex/visa bị hiểu lầm | Ghi "công cụ tham khảo, không phải lời khuyên đầu tư" và "không phải trang của cơ quan nhà nước"; không nhắc tên sàn |
| Thiếu nội dung làm chậm | `draft: true`, lên mạng trước với phần đã đủ |

## 10. Cách kiểm tra

1. `npm run build` và kiểm tra kiểu dữ liệu đạt; cố tình bỏ một trường bắt buộc thì build phải báo lỗi.
2. `npm audit` không còn critical/high.
3. Script chữ cứng và script thiếu khóa dịch đạt.
4. Thử bật tiếng Anh với một trang mẫu rồi bỏ đi: không phải sửa component nào.
5. Test API: gửi đúng, thiếu trường, quá dài, ô bẫy, gửi dồn dập, Telegram lỗi (dữ liệu vẫn còn).
6. Quét thư mục kết quả: không có link nội bộ, không có tên 11 app mẫu, không có `AGENTS.md`/`plans`.
7. Mở bằng Docker trên máy dev, thử cả 3 form bằng dữ liệu giả.
8. Antigravity: 360, 390, 768, 1280 px; bàn phím; tắt JavaScript vẫn đọc được nội dung.
9. Lighthouse điện thoại: cả 4 điểm ≥ 90.

## 11. Nguồn đã tra

- Nâng cấp Astro 7: https://docs.astro.build/en/guides/upgrade-to/v7/ · i18n: https://docs.astro.build/en/guides/internationalization/
- Formspree: https://formspree.io/plans · https://help.formspree.io/articles/account-management/account-limits
- Turnstile: https://developers.cloudflare.com/turnstile/plans/
- n8n: https://www.rapid7.com/blog/post/etr-ni8mare-n8scape-flaws-multiple-critical-vulnerabilities-affecting-n8n/ · https://thehackernews.com/2026/03/critical-n8n-flaws-allow-remote-code.html?m=1
- Telegram tại Việt Nam: https://explorer.ooni.org/findings/382823169800
- Coolify Docker Compose: https://coolify.io/docs/builds/packs/docker-compose
- GitHub rulesets: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- Luật 91/2025/QH15 (phân tích): https://luatvietnam.vn/linh-vuc-khac/su-im-lang-cua-chu-the-du-lieu-co-duoc-coi-la-dong-y-khong-883-103801-article.html
