# Kế hoạch gộp: làm lại web goldenducklab

- **Trạng thái:** chờ chủ dự án duyệt. Codex và Antigravity đã phản biện (xem `reviews/`), **chưa đưa các góp ý vào**. Chưa viết code.
- **Gộp từ:** `lam-lai-web-claude.md` và `lam-lai-web-codex.md`, viết độc lập ngày 2026-11-24.
- Chỗ nào ba bản khác nhau thì **bản này** có hiệu lực.

## 1. Tóm tắt

Làm lại web thành 5 phần: Trang chủ, Sản phẩm, Lab, Dịch vụ, Gửi vấn đề. Bản đầu bằng tiếng Việt, giao diện sáng, ưu tiên điện thoại, lấy EntryVN Ops làm case study đầu tiên.

Web vẫn là web tĩnh Astro + Nginx trong một container, nên cách deploy trên Coolify không phức tạp hơn bây giờ.

**Hai AI độc lập nhưng thống nhất:**

- Có thêm trang Liên hệ và một form thứ ba là "Đăng ký nhận tin" (cho nút ở EntryVN Ops).
- 3 sản phẩm chưa có mô tả thì chưa hiện lên web. Không tự bịa.
- Ưu tiên ảnh chụp từ dữ liệu giả. Ảnh che phải che vĩnh viễn trước khi đưa vào repo.
- Chưa có bản tiếng Anh thì chưa hiện nút đổi ngôn ngữ.
- Form lỗi thì giữ nguyên chữ khách đã gõ.

**Codex đề xuất, Claude nhận khi gộp:** bỏ bộ đếm, ô tìm kiếm, bộ lọc của trang chủ cũ; chia Dịch vụ thành 2 nhóm.

**Claude tự thêm khi gộp, Codex chưa xem:** dựng 2 phương án trang chủ để chọn; hai màu `#8A5A00` và `#8F8571`; chọn Formspree cho bản đầu; mốc 35 lượt/tháng để chuyển sang tự làm API.

## 2. Ba điểm cần chủ dự án quyết định

1. **Repo GitHub đang công khai.** `AGENTS.md` và thư mục `plans/` chứa mục tiêu kinh doanh và link nội bộ. *Khuyên:* chuyển repo sang riêng tư trước khi push. Coolify vẫn đọc được repo riêng tư. Đổi lại, gói GitHub miễn phí không có khóa nhánh `main` cho repo riêng tư.
2. **Form gửi về đâu?** *Khuyên:* bản đầu dùng Formspree gói miễn phí, báo về Telegram và email. Khi có nhiều lượt gửi thì chuyển sang tự làm (mục 3.5).
3. **Bản đầu công khai những gì?** *Khuyên:* chỉ EntryVN Ops và 4 ý tưởng Lab; 3 sản phẩm còn lại ẩn đến khi đủ nội dung. **Không** hiện link `entryvn.goldenducklab.tech`, vì đó là công cụ nội bộ có dữ liệu khách.

## 3. Web sẽ như thế nào

### 3.1 Các trang

| Trang | Đường dẫn | Nội dung chính |
|---|---|---|
| Trang chủ | `/` | Tiêu đề ngắn (biến vấn đề công việc thành app) + nút Xem sản phẩm → EntryVN Ops với ảnh → Dịch vụ → Lab → lời mời Gửi vấn đề |
| Sản phẩm | `/san-pham/` | Danh sách thẻ, có nhãn trạng thái |
| Chi tiết | `/san-pham/<tên>/` | Vấn đề → Giải pháp → Kết quả, ảnh đặt cạnh đoạn giải thích, nút hành động |
| Lab | `/lab/` | 4 thẻ, nhãn "Sắp ra mắt"; công cụ visa thêm dòng "Đang khảo sát nhu cầu" |
| Dịch vụ | `/dich-vu/` | 2 nhóm: Thiết kế và làm app (4 loại) · Hướng dẫn 1-1. Không ghi giá, nút Liên hệ chọn sẵn chủ đề |
| Gửi vấn đề | `/gui-van-de/` | Form khảo sát |
| Liên hệ | `/lien-he/` | Form ngắn + kênh liên hệ trực tiếp |
| Quyền riêng tư | `/quyen-rieng-tu/` | Thu thập gì, để làm gì, giữ bao lâu, cách yêu cầu xóa |
| 404 | | Lối quay về |

Menu: Sản phẩm · Lab · Dịch vụ · **Gửi vấn đề**. Trên điện thoại: logo + nút Menu mở đủ mục. Liên hệ và Quyền riêng tư ở chân trang.

### 3.2 Giao diện (Codex chủ trì)

- **Cảm giác:** đội nhỏ làm sản phẩm thật, gần gũi, chỉn chu. Biểu tượng vịt hiện có, chữ Be Vietnam Pro. Font đặt trên máy chủ của mình thay vì tải từ Google.
- **Điện thoại trước:** một cột, nút chính rộng theo khung, chữ khoảng 16 px, vùng chạm khoảng 44 px, nhãn nằm trên từng ô. Ảnh chi tiết bấm vào để phóng lớn.
- **Chọn bằng mắt:** trước khi áp dụng, Codex dựng 2 phương án trang chủ (ảnh điện thoại + máy tính) để chủ dự án chọn.
- **Màu:** giữ bảng của Codex, chỉnh lại theo số đo dưới đây.

| Cặp màu | Độ tương phản | Kết luận |
|---|---|---|
| Chữ nâu đen `#1D1A14` trên nền kem `#FBF8F1` | 16.36 | Dùng |
| Chữ nâu đen trên nút vàng `#D4900A` | 6.44 | Dùng |
| Chữ trắng trên nút vàng | 2.69 | **Không dùng** |
| Chữ vàng `#D4900A` trên nền kem | 2.54 | **Không dùng cho chữ** |
| Chữ vàng đậm `#B07405` trên vàng nhạt (nhãn hiện tại) | 3.47 | Không đủ cho chữ nhỏ |
| Viền ô nhập `#E7DFCD` trên trắng (hiện tại) | 1.33 | Quá nhạt |
| Viền vàng nhạt `#FDF0D2` trên trắng | 1.13 | Quá nhạt, chỉ để trang trí |
| *Đề xuất:* chữ vàng `#8A5A00` trên kem / vàng nhạt | 5.59 / 5.24 | Dùng cho chữ và link vàng |
| *Đề xuất:* viền ô nhập `#8F8571` trên trắng | 3.64 | Dùng |

Mốc cần đạt: chữ thường ≥ 4.5; chữ lớn và viền ô nhập ≥ 3.

### 3.3 Dữ liệu (Claude chủ trì)

- Mỗi sản phẩm, ý tưởng, dịch vụ là **một file nội dung**. Sửa nội dung không đụng code. Thiếu trường bắt buộc thì build báo lỗi.
- Sản phẩm có: tên, mô tả, trạng thái (nội bộ / có demo / dùng thật), Vấn đề, Giải pháp, Kết quả, ảnh, link, nút hành động, cờ `draft`.
- Luật tự kiểm tra: sản phẩm **nội bộ thì cấm có link dùng thật**; mỗi ảnh phải khai là "dữ liệu giả" hoặc "đã che"; sản phẩm thương mại thì link demo phải ghi rõ là dữ liệu giả.

### 3.4 Đa ngôn ngữ (Claude chủ trì)

- Tiếng Việt ở gốc, tiếng Anh sau này ở `/en/`, dùng tính năng có sẵn của Astro.
- Chữ giao diện (menu, nút, nhãn form, thông báo lỗi, thẻ SEO) nằm ở file riêng. Nội dung tách theo thư mục ngôn ngữ.
- Form lưu mã lựa chọn thay vì chữ hiển thị, để gộp được câu trả lời của hai ngôn ngữ.
- Script tự báo lỗi khi có chữ tiếng Việt viết cứng trong giao diện hoặc thiếu bản dịch.

### 3.5 Form và nơi nhận

| Form | Trường |
|---|---|
| Gửi vấn đề | 6 trường trong `AGENTS.md` + **1 ô liên hệ không bắt buộc** (email/Zalo/Telegram). Mức trả có lựa chọn "Chưa biết" |
| Liên hệ | Tên · Cách liên hệ lại · Chủ đề · Nội dung |
| Đăng ký nhận tin | Email · Sản phẩm (tự điền) |

Khi thu thông tin cá nhân thì có ô đồng ý **không tích sẵn**. Đồng ý nhận tin tách riêng, vì luật yêu cầu đồng ý theo từng mục đích.

| Cách nhận | Ưu | Nhược | Chi phí |
|---|---|---|---|
| **Formspree miễn phí** (khuyên cho bản đầu) | Xong trong một buổi; không có máy chủ phải trông; báo Telegram và email; có lọc spam; không mở thêm đường vào VPS (nơi có thể đang chạy EntryVN) | 50 lượt/tháng, quá thì lượt gửi **vẫn được giữ** trong mục Over Limit nhưng **không báo email/Telegram** cho đến khi xử lý lại; chỉ xem được 30 ngày gần nhất; **không xuất được file**; dữ liệu ở công ty nước ngoài | 0đ |
| Formspree trả phí | Nhiều lượt hơn, xuất được file | Tốn phí hằng tháng | Khoảng 10–15 USD/tháng |
| Tự làm API trên VPS, lưu lại rồi báo Telegram | Không giới hạn, giữ toàn bộ lịch sử, dùng lại cho mọi sản phẩm | Phải lo spam, sao lưu, cập nhật, bảo mật | 0đ thêm |
| n8n tự cài | Kéo thả, nối được nhiều thứ | Nặng; năm 2026 có lỗ hổng rất nặng đúng ở phần Form/Webhook | 0đ thêm |

**Cách giảm nhược điểm của bản miễn phí:** mỗi lượt gửi đều có bản sao trong email và Telegram; Formspree tự báo khi dùng hết 50/75/90%; form lỗi thì giữ chữ khách đã gõ và hiện kênh liên hệ trực tiếp.

**Chuyển sang tự làm API khi** có một trong ba: vượt 35 lượt trong một tháng; cần xuất danh sách thường xuyên; có sản phẩm thứ hai cần form. Nơi nhận để ở một chỗ cấu hình, nên đổi không phải làm lại giao diện.

**Telegram:** bị nhà mạng Việt Nam chặn từ tháng 5/2025, chưa xác minh được tình trạng hiện nay. Vì vậy email luôn là kênh nhận thứ hai.

**Cần thử khi tạo tài khoản:** thư rác có bị tính vào 50 lượt không.

## 4. Các bước cuối cùng

Nhánh `feature/lam-lai-web`. **Hết mỗi giai đoạn thì dừng** để chủ dự án xem, `/luu`, rồi mới làm tiếp trên cùng nhánh.

| GĐ | Việc | Ai làm | Ai kiểm tra | Xong khi |
|---|---|---|---|---|
| 0. Dọn nền | Nâng Astro 5 → 7 và Node trong Docker; thêm `.env.*` vào file bỏ qua; soát chữ bị dính nhau do Astro 7 đổi cách xử lý khoảng trắng | Claude | Codex | Build được, `npm audit` không còn critical/high |
| 1. Khung | Xóa 11 app mẫu; dữ liệu, đa ngôn ngữ, đường dẫn; đủ trang với giao diện thô | Claude | Codex | Đủ trang, script kiểm tra đạt |
| 2. Giao diện | 2 phương án trang chủ → chủ dự án chọn → áp dụng cho mọi trang | Codex (Claude gọi Codex viết) | Claude | Đạt mục 3.2 ở mọi cỡ màn hình |
| 3. Form | 3 form, nối nơi nhận, trang Quyền riêng tư | Claude + Codex (giao diện form) | Chéo nhau | Gửi dữ liệu giả thấy tin về đúng nơi |
| 4. SEO + đóng gói | Sitemap, robots, thẻ chia sẻ, header bảo mật, Docker, README mới | Claude | Codex | Chạy được bằng Docker trên máy dev |
| 5. Nội dung + nghiệm thu | Điền nội dung thật, test trình duyệt, người thứ hai test | Antigravity + 2 người | Claude | Đạt mục 8 |

Deploy lên VPS do chủ dự án tự bấm trên Coolify. AI chỉ viết hướng dẫn.

## 5. File sẽ đụng tới

| Nhóm | File |
|---|---|
| Xóa | `src/data/apps.ts`, `src/components/AppCard.astro`, `src/pages/apps/[slug].astro` |
| Sửa | `package.json`, `package-lock.json`, `astro.config.mjs`, `Dockerfile`, `nginx.conf`, `.gitignore`, `.dockerignore`, `README.md`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/404.astro`, `src/styles/global.css` |
| Thêm | `src/content.config.ts`, `src/content/{products,ideas,services,pages}/vi/`, `src/assets/products/`, `src/i18n/`, `src/views/`, `src/components/`, `src/forms/`, `src/pages/{san-pham,lab,dich-vu,gui-van-de,lien-he,quyen-rieng-tu}`, `scripts/` |

So với bản Claude: **không cần** `api/` và `docker-compose.yml` ở đợt này.

## 6. Điểm bất đồng

| # | Chủ đề | Claude | Codex | Đề xuất khi gộp |
|---|---|---|---|---|
| 1 | Nơi nhận form | Tự làm API trên VPS | Dịch vụ form, với điều kiện xuất được danh sách | **Theo hướng Codex cho bản đầu.** Claude đổi ý vì gói miễn phí có sẵn Telegram, và tránh mở API trên VPS có thể đang chạy EntryVN. Lưu ý gói miễn phí **chưa đạt** điều kiện xuất danh sách của Codex, nên có mốc chuyển sang API |
| 2 | Đường dẫn Sản phẩm | `/san-pham/` | Giữ `/apps/` | `/san-pham/`, cho khớp với `/dich-vu/`, `/gui-van-de/`. Nếu link cũ đã chia sẻ thì thêm chuyển hướng |
| 3 | Cách lưu nội dung | Mỗi mục một file, có luật kiểm tra | 2 file dữ liệu chung, gọn hơn | Mỗi mục một file: case study dài, cần bản dịch, và cần luật chặn lộ link nội bộ |
| 4 | Liên hệ trong Gửi vấn đề | Thêm ô liên hệ lại | Giữ 6 trường, hỏi chủ dự án về email tùy chọn | Thêm 1 ô **không bắt buộc** |
| 5 | Nâng Astro | Nâng lên 7 trước | Không nhắc | Nâng trước, vì có 1 lỗi critical và 3 lỗi high |
| 6 | Giao diện tối | Không nhắc | Duyệt bản sáng trước | Bản đầu chỉ có giao diện sáng |
| 7 | Viền vàng nhạt | Không nhắc | Dùng vàng nhạt cho viền | Chỉ để trang trí; viền ô nhập cần màu đậm hơn (mục 3.2) |
| 8 | Nơi để ảnh | Trong `src/` để tự nén | Trong `public/` | Trong `src/`, web tự tạo cỡ ảnh cho điện thoại |
| 9 | Trang Quyền riêng tư | Có | Không nhắc | Có, vì form thu thông tin cá nhân |

Các đề xuất 2–9 là **mặc định**: chủ dự án không nói gì thì làm theo.

## 7. Rủi ro chính

| Rủi ro | Cách xử lý |
|---|---|
| Lộ link hoặc dữ liệu EntryVN Ops | Luật build (3.3), quét bản build trước khi lên mạng, người thứ hai duyệt từng ảnh |
| Repo công khai | Quyết định số 1 |
| Hết 50 lượt form đúng lúc marketing có kết quả | Cảnh báo 50/75/90%, kênh liên hệ dự phòng, mốc chuyển sang API |
| Nâng Astro vượt 2 bản lớn | Làm riêng ở giai đoạn 0, dễ quay lại |
| Thiếu nội dung, case study thiếu bằng chứng | Dùng `draft`; chỉ đăng kết quả chủ dự án xác nhận |
| Forex/visa bị hiểu lầm | Ghi "công cụ tham khảo, không phải lời khuyên đầu tư", "không phải trang của cơ quan nhà nước"; không nhắc tên sàn |
| Luật dữ liệu cá nhân | Đã tính đồng ý theo mục đích và trang Quyền riêng tư. Phần chuyển dữ liệu ra nước ngoài và miễn trừ cho doanh nghiệp nhỏ **chưa xác minh**, nên hỏi người có chuyên môn |

## 8. Cách kiểm tra

1. Build đạt; cố tình bỏ một trường bắt buộc hoặc thêm link thật cho sản phẩm nội bộ thì build **phải** báo lỗi.
2. `npm audit` không còn critical/high; script chữ cứng và thiếu bản dịch đạt.
3. Thử bật tiếng Anh với một trang mẫu rồi bỏ: không phải sửa component.
4. Quét bản build: không còn 11 app mẫu, không có link nội bộ.
5. Ba form, bằng dữ liệu giả: gửi đúng, thiếu trường, sai định dạng, mất mạng, bấm liên tiếp, nơi nhận báo lỗi.
6. Antigravity: 320, 360, 390, 768, 1280 px; Safari iPhone và Chrome Android nếu có máy; bàn phím; không cuộn ngang; ảnh đọc được.
7. Độ tương phản đạt mục 3.2; Lighthouse điện thoại cả 4 điểm ≥ 90.
8. Chạy bằng Docker trên máy dev trước khi bàn giao.

## 9. Thông tin còn thiếu

| Cần | Chi tiết |
|---|---|
| EntryVN Ops | Vấn đề, Giải pháp, Kết quả được phép công khai; 3–5 ảnh (dữ liệu giả hoặc đã che bằng khối đặc); người duyệt |
| App entryvn.com | Mô tả, trạng thái, link, ảnh, link demo dữ liệu giả |
| Telegram Mini App cho khách Nga | Mô tả, trạng thái, link bot, ảnh, demo |
| Forex app | Mô tả, trạng thái, link, ảnh, demo |
| Liên hệ | Kênh muốn công khai (email, Zalo, Telegram); email nhận form |
| Thương hiệu | Logo gốc nếu khác biểu tượng vịt hiện có |
| Web cũ | Đã lên mạng chưa, có link `/apps/...` nào đã chia sẻ không |
| Hai app ở nhánh khác của repo | "Chụp & Quét" và "ChillSpace": có đưa vào Sản phẩm không |

## 10. Nguồn

- Astro 7: https://docs.astro.build/en/guides/upgrade-to/v7/ · i18n: https://docs.astro.build/en/guides/internationalization/
- Formspree: https://formspree.io/plans · https://help.formspree.io/articles/account-management/account-limits · https://help.formspree.io/hc/en-us/articles/6989843323923-Use-Telegram-to-receive-messages · https://help.formspree.io/hc/en-us/articles/4415183464979-Exporting-Submissions · https://help.formspree.io/articles/form-and-project-settings/system-limits
- n8n: https://www.rapid7.com/blog/post/etr-ni8mare-n8scape-flaws-multiple-critical-vulnerabilities-affecting-n8n/
- Telegram tại Việt Nam: https://explorer.ooni.org/findings/382823169800
- Coolify: https://coolify.io/docs/builds/packs/docker-compose · GitHub: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- Luật 91/2025/QH15 (phân tích): https://luatvietnam.vn/linh-vuc-khac/su-im-lang-cua-chu-the-du-lieu-co-duoc-coi-la-dong-y-khong-883-103801-article.html
