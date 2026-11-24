Dưới đây là kết quả kiểm tra độc lập đối với bản kế hoạch gộp `plans/lam-lai-web.md` dựa trên `AGENTS.md`, hai bản gốc của Claude và Codex, cùng kết quả tra cứu web.

---

### PHẦN 1: NHỮNG ĐIỂM KHÔNG ĐỒNG Ý, LỖI, THIẾU SÓT VÀ RỦI RO (Xếp theo mức nghiêm trọng)

#### MỨC ĐỘ 1: NGHIÊM TRỌNG (Rủi ro cao nhất, ảnh hưởng trực tiếp tới kinh doanh và tiến độ)

**1. Quyết định dùng Formspree gói miễn phí làm mất dữ liệu khách hàng tiềm năng**
- **Nằm ở mục:** 1, 2 (Quyết định 2), 3.5, 6 (Bất đồng 1).
- **Vì sao không đồng ý:**
  - Formspree gói miễn phí **không cho xuất file** (CSV hay Excel) và **chỉ lưu dữ liệu tối đa 30 ngày**. 
  - Nút "Đăng ký nhận tin bản thương mại EntryVN Ops" thu thập danh sách email của khách hàng muốn mua sản phẩm. Nếu không xuất được danh sách ra file, sau 30 ngày các email này sẽ biến mất khỏi bảng điều khiển. Chủ dự án sẽ phải mở từng email thông báo để ghi chép thủ công.
  - Giới hạn 50 lượt/tháng tính chung cho cả tài khoản (gồm cả form Gửi vấn đề, Liên hệ, Đăng ký nhận tin). Khi vượt quá 50 lượt, hệ thống Formspree sẽ khóa và **báo lỗi trực tiếp cho khách truy cập**, khiến khách hàng tưởng website bị hỏng.
- **Nên sửa thế nào:** 
  - Không dùng Formspree miễn phí cho mục đích thu thập email và khảo sát.
  - Thay bằng giải pháp **Google Sheets qua Google Apps Script** (chủ dự án tạo 1 file Google Trang tính, gắn 1 đoạn mã ngắn làm điểm nhận form): chi phí 0đ, lưu vĩnh viễn, xem và tải file Excel bất kỳ lúc nào, không giới hạn 50 lượt, và có thể tự gửi thông báo về email/Telegram. Hoặc quay lại phương án tự viết 1 API nhỏ trên VPS như bản gốc của Claude.

**2. Đưa việc nâng cấp Astro 5 lên Astro 7 vào Giai đoạn 0 ("Dọn nền")**
- **Nằm ở mục:** 4 (GĐ 0), 6 (Bất đồng 5), 7 (Rủi ro).
- **Vì sao không đồng ý:**
  - Nâng cấp nhảy cóc 2 phiên bản lớn (Astro 5 lên 7) đi kèm việc phải nâng phiên bản Node.js trong Docker. Astro 7 có nhiều thay đổi lớn (breaking changes) về xử lý khoảng trắng chữ, cơ chế nạp nội dung (Content Layer), dễ gây lỗi vỡ giao diện hoặc dính chữ tiếng Việt.
  - Website của lab là web tĩnh xuất ra file HTML chạy qua Nginx, không dùng máy chủ động (SSR). Các cảnh báo bảo mật (`npm audit`) của Astro 5 không đe dọa đến web tĩnh này trong thực tế (chính Claude đã thừa nhận điều này trong bản gốc).
  - Tự tạo thêm việc khó và rủi ro lỗi ngay từ bước đầu tiên khi chưa làm được trang nào.
- **Nên sửa thế nào:** 
  - Tách việc nâng Astro ra khỏi đợt làm lại website. Giữ nguyên Astro 5 hiện tại để tập trung làm nhanh giao diện và nội dung. Sau khi web mới chạy ổn định trên thực tế, việc nâng cấp phiên bản sẽ làm riêng trên một nhánh git khác.

**3. Đặt cược vào Telegram để nhận thông báo tại Việt Nam**
- **Nằm ở mục:** 3.5, 7.
- **Vì sao không đồng ý:**
  - Bản gộp chọn Telegram làm kênh báo tin chính song song với email, nhưng lại ghi "chưa xác minh được tình trạng chặn hiện nay".
  - Thực tế các nhà mạng lớn tại Việt Nam (Viettel, VNPT, FPT) đang chặn gắt gao các kết nối tới Telegram. Nếu chủ dự án không bật VPN (như 1.1.1.1) hoặc cấu hình Proxy trên điện thoại, tin nhắn báo có khách gửi form sẽ không bao giờ hiển thị.
- **Nên sửa thế nào:**
  - Phải coi **Email là kênh nhận thông báo chính thức**, Telegram chỉ là kênh phụ. Khi có khách gửi form, nơi nhận phải ưu tiên gửi thẳng vào hộp thư Gmail của chủ dự án.

---

#### MỨC ĐỘ 2: TRUNG BÌNH (Thiếu sót quy trình và trải nghiệm người dùng)

**4. Phân công vai trò AI sai với quy định chung của dự án**
- **Nằm ở mục:** 4 (Bảng các giai đoạn, GĐ 2 và GĐ 5).
- **Vì sao không đồng ý:**
  - Ở GĐ 2 ghi "Codex (Claude gọi Codex viết)". Trong thực tế, AI không thể tự gọi một AI khác; mỗi AI được điều khiển bằng lệnh riêng biệt của chủ dự án (`codex`, `agy`...).
  - Ở GĐ 5 ghi "Ai làm: Antigravity + 2 người", "Ai kiểm tra: Claude". Theo luật chung (`RULE[user_global]`), Antigravity là bên kiểm tra (test trình duyệt, đọc tài liệu, soát code), **không phải người điền nội dung để Claude kiểm tra lại**.
- **Nên sửa thế nào:** 
  - GĐ 2: Chủ dự án chạy lệnh `codex` để Codex dựng giao diện, sau đó để Claude hoặc Antigravity kiểm tra.
  - GĐ 5: Chủ dự án và người cộng sự chuẩn bị nội dung thật; Antigravity phụ trách kiểm tra hiển thị trên các kích thước màn hình và kiểm tra liên kết.

**5. Form "Gửi vấn đề" tự ý tăng thêm độ dài, dễ làm khách bỏ cuộc**
- **Nằm ở mục:** 3.5, 6 (Bất đồng 4).
- **Vì sao không đồng ý:**
  - Form gốc theo `AGENTS.md` gồm 6 câu hỏi nhằm khảo sát khó khăn của khách. Bản gộp tự ý bổ sung thêm trường liên hệ, ô checkbox đồng ý quyền riêng tư, đẩy tổng số mục lên 8 trường trên màn hình điện thoại.
  - Bắt khách trả lời quá nhiều chi tiết ngay lần đầu tiếp cận (ngành nghề, quy mô, số giờ, mức tiền sẵn sàng trả) sẽ tạo cảm giác như bị điều tra, làm giảm mạnh tỷ lệ người điền form.
- **Nên sửa thế nào:** 
  - Rút gọn lại: các trường về quy mô, số giờ, mức chi trả nên để dạng chọn nhanh 1 chạm (trắc nghiệm) và không bắt buộc; trường mô tả công việc và cách liên hệ lại là bắt buộc.

**6. Đổi đường dẫn `/apps/` sang `/san-pham/` khi chưa rõ tình trạng web cũ**
- **Nằm ở mục:** 3.1, 6 (Bất đồng 2), 9.
- **Vì sao không đồng ý:**
  - Bản gộp tự quyết định đổi sang `/san-pham/` nhưng ở mục 9 lại để trống câu hỏi: *"Web cũ đã lên mạng chưa, có link /apps/... nào đã chia sẻ không"*. Nếu đã từng chia sẻ đường dẫn cũ mà đổi tên mà quên cấu hình chuyển hướng (redirect) thì khách bấm vào sẽ gặp lỗi 404.
- **Nên sửa thế nào:** 
  - Xác nhận với chủ dự án trước: Nếu web cũ chưa từng chia sẻ link thì đổi sang `/san-pham/`. Nếu đã chia sẻ, phải giữ nguyên `/apps/` hoặc bắt buộc viết sẵn luật chuyển hướng trong cấu hình Nginx.

---

#### MỨC ĐỘ 3: THẤP (Chi tiết nhỏ cần làm rõ)

**7. Chưa nêu giải pháp thay thế khi GitHub Free không khóa được nhánh `main`**
- **Nằm ở mục:** 2 (Quyết định 1).
- **Vì sao không đồng ý:**
  - Bản gộp khuyên chuyển repo sang riêng tư (Private) và cảnh báo gói miễn phí sẽ không khóa được nhánh `main`. Tuy nhiên, bản gộp dừng lại ở đó mà không hướng dẫn chủ dự án cách phòng tránh bị ghi đè nhánh chính.
- **Nên sửa thế nào:** 
  - Bổ sung quy ước thao tác rõ ràng cho 2 người trong đội: Luôn tạo nhánh mới (ví dụ `feature/ten-tinh-nang`), commit và kiểm tra xong mới tạo Pull Request để gộp vào `main`, tuyệt đối không chạy lệnh đẩy thẳng (`git push origin main`).

---

### PHẦN 2: CHỖ BẢN GỘP TRÁI VỚI AGENTS.MD HOẶC GHI SAI Ý HAI BẢN GỐC

**1. Ghi sai ý điều kiện tiên quyết của Codex về việc chọn nơi nhận form:**
- *Bản Codex ghi:* Đề xuất dùng dịch vụ nhận form với điều kiện: **phải xuất được danh sách đăng ký** (mục 4 trong `lam-lai-web-codex.md`).
- *Bản gộp ghi:* "Theo hướng Codex cho bản đầu... chọn Formspree" (mục 6, dòng 137). 
- *Sai lệch:* Formspree gói miễn phí **hoàn toàn không có tính năng xuất file**. Bản gộp đã nhận định là làm theo Codex nhưng lại chọn một dịch vụ vi phạm trực tiếp điều kiện mà Codex đặt ra.

**2. Bản gộp tự đảo ngược lập trường của Claude mà thiếu giải pháp bảo đảm:**
- *Bản Claude gốc:* Phân tích rất kỹ nhược điểm của Formspree miễn phí (bị giới hạn 50 lượt, hết lượt đúng lúc marketing có kết quả, dữ liệu nằm ở bên thứ ba) và kiên quyết chọn tự làm API nhỏ (mục 6.2 trong `lam-lai-web-claude.md`).
- *Bản gộp:* Claude tự gộp lại vội vàng chọn Formspree miễn phí chỉ vì "có sẵn Telegram" mà không giải quyết được các nhược điểm nghiêm trọng mình đã tự chỉ ra trước đó.

**3. Tự ý thêm các trang nằm ngoài cấu trúc cốt lõi của AGENTS.md:**
- *AGENTS.md mục 2:* Web cần có đúng **5 phần**: Trang chủ, Sản phẩm, Lab, Dịch vụ, Gửi vấn đề.
- *Bản gộp:* Tự ý bổ sung thêm 2 trang độc lập là `/lien-he/` và `/quyen-rieng-tu/` (tổng cộng thành 7 trang). Dù trang liên hệ và chính sách riêng tư có ích, việc tách thành các trang riêng biệt chưa được chủ dự án yêu cầu trong `AGENTS.md`. Đáng lẽ các nội dung này có thể tích hợp gọn gàng ở chân trang hoặc trong các mục hiện có.

**4. Khác biệt về việc hiển thị link `entryvn.goldenducklab.tech`:**
- *AGENTS.md mục 3:* Có ghi rõ địa chỉ link `entryvn.goldenducklab.tech` trong bảng sản phẩm, kèm ghi chú: *"Chỉ hiển thị case study + ảnh đã che dữ liệu khách, kèm nút Đăng ký nhận tin bản thương mại"*.
- *Bản gộp mục 2.3:* Quyết định cấm hoàn toàn việc hiện link này. Xét về mặt bảo mật thì quyết định của bản gộp là đúng đắn (tránh để lộ công cụ nội bộ ra ngoài), nhưng bản gộp cần giải thích rõ với chủ dự án rằng đây là điểm điều chỉnh so với bảng kê trong `AGENTS.md`.

---

### PHẦN 3: KẾT QUẢ KIỂM CHỨNG TỪ WEB

Tất cả 3 vấn đề kỹ thuật bạn yêu cầu đều đã được tra cứu và xác minh chính xác từ các nguồn tài liệu chính thức:

#### 1. Formspree gói miễn phí (Free Plan)
- **50 lượt gửi mỗi tháng:** **XÁC MINH ĐƯỢC - ĐÚNG.** Formspree áp dụng giới hạn cứng 50 lượt/tháng tính gộp cho toàn bộ tài khoản (không phải tính riêng từng form). Khi chạm mốc 50, hệ thống ngừng tiếp nhận form cho đến chu kỳ tháng tiếp theo. Formspree có gửi email cảnh báo khi dùng đến 50%, 75% và 90%.
- **Có thông báo qua Telegram:** **XÁC MINH ĐƯỢC - ĐÚNG.** Gói Free vẫn cho phép kết nối tiện ích gửi thông báo tức thì về Telegram, Discord, Slack.
- **Không xuất được file:** **XÁC MINH ĐƯỢC - ĐÚNG.** Tính năng tải dữ liệu ra file CSV hoặc JSON bị khóa hoàn toàn ở gói Free. Muốn xuất file phải nâng cấp lên gói trả phí (Personal plan, giá từ 10$ – 15$/tháng). Ngoài ra, gói Free chỉ lưu lịch sử trên web trong vòng 30 ngày.
- **Nguồn dẫn chứng:**
  - Bảng giá Formspree: https://formspree.io/plans
  - Tài liệu giới hạn tài khoản: https://help.formspree.io/articles/account-management/account-limits
  - Tài liệu xuất dữ liệu: https://help.formspree.io/hc/en-us/articles/4415183464979-Exporting-Submissions
  - Hướng dẫn tích hợp Telegram: https://help.formspree.io/hc/en-us/articles/6989843323923-Use-Telegram-to-receive-messages

#### 2. Tình trạng chặn Telegram tại Việt Nam
- **Telegram bị chặn ở Việt Nam:** **XÁC MINH ĐƯỢC - ĐÚNG.** Việc ngăn chặn bắt đầu thực hiện đồng loạt từ ngày 21/5/2025 theo Công văn số 2312/CVT-CS của Cục Viễn thông (chuyển tiếp yêu cầu từ Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao - A05). Lý do là nền tảng này chưa tuân thủ quy định quản lý dịch vụ viễn thông trên Internet tại Việt Nam và xuất hiện nhiều hội nhóm lừa đảo, phát tán mã độc.
- **Tình trạng hiện nay:** **XÁC MINH ĐƯỢC - VẪN ĐANG BỊ CHẶN.**
  - Các nhà mạng lớn (Viettel, VNPT, FPT) tiếp tục chặn ở tầng DNS và địa chỉ IP đối với các tên miền `telegram.org`, `t.me` và cổng lập trình `api.telegram.org`.
  - Người dùng trong nước truy cập ứng dụng thường bị treo ở trạng thái *"Connecting..."* hoặc *"Updating..."*, trừ khi bật VPN (như 1.1.1.1 WARP) hoặc dùng Proxy MTProto.
  - Các hệ thống bot tự động nếu gọi từ máy chủ đặt trong nước sẽ bị lỗi không gửi được tin nhắn.
- **Nguồn dẫn chứng:**
  - Báo điện tử VnExpress (tin tức chỉ đạo của cơ quan quản lý): https://vnexpress.net
  - Dữ liệu đo kiểm can thiệp mạng OONI: https://explorer.ooni.org/findings/382823169800
  - Báo cáo kỹ thuật chặn mạng từ CyStack: https://cystack.net

#### 3. GitHub Free không khóa được nhánh cho kho riêng tư (Private Repo)
- **XÁC MINH ĐƯỢC - ĐÚNG.**
  - Trên GitHub, tính năng bảo vệ nhánh (**Branch protection rules**) và bộ quy tắc (**Repository Rulesets**) được cung cấp miễn phí cho tất cả các kho **Công khai (Public)**.
  - Đối với các kho **Riêng tư (Private)**, GitHub khóa hoàn toàn tính năng này ở gói GitHub Free. Muốn khóa nhánh `main` để ngăn người khác đẩy code đè lên trong kho riêng tư, bắt buộc phải trả phí nâng cấp lên **GitHub Pro** (4$/tháng cho cá nhân) hoặc **GitHub Team**.
- **Nguồn dẫn chứng:**
  - Tài liệu quản lý Rulesets của GitHub: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
  - Bảng tính năng các gói dịch vụ GitHub: https://docs.github.com/en/get-started/learning-about-github/githubs-plans
