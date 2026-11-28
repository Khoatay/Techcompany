# Kế hoạch làm lại website Golden Duck Lab

## 1. Mục tiêu

- Giúp khách lần đầu ghé goldenducklab.tech hiểu Golden Duck Lab làm gì, xem một sản phẩm đã áp dụng vào công việc và biết cách liên hệ thuê làm app hoặc học 1-1.
- Tách rõ **Sản phẩm** đã có ứng dụng thực tế và **Lab** dành cho ý tưởng. Bản đầu lấy EntryVN Ops làm điểm nhấn, đồng thời mở lối để khách gửi một vấn đề họ đang gặp trong công việc.
- Ưu tiên tiếng Việt và trải nghiệm trên điện thoại. Giữ nền tảng Astro hiện tại, chuẩn bị đường dẫn `/en/` cho phiên bản tiếng Anh sau này.

## 2. Giao diện và thương hiệu

- **Cảm giác.** Một đội nhỏ làm sản phẩm thực tế, gần gũi và chỉn chu. Dùng biểu tượng vịt hiện có ở đầu trang, chữ Be Vietnam Pro và ảnh giao diện có chú thích để người xem hiểu app giúp xử lý việc gì.
- **Màu đề xuất.** Nền kem `#FBF8F1`, khung nội dung trắng `#FFFFFF`, chữ nâu đen `#1D1A14`, nút chính vàng gold `#D4900A` với chữ tối. Dùng vàng nhạt `#FDF0D2` cho nhãn, viền và các vùng nhấn. Dùng chữ tối cho nội dung dài và kiểm tra độ tương phản của nút, nhãn, trạng thái lỗi và viền khi dùng bàn phím. Website hiện tự đổi sáng/tối theo máy. Đề xuất duyệt bản sáng trước và chốt phạm vi bản tối cùng chủ dự án.
- **Điều hướng.** Logo dẫn về Trang chủ. Thanh đầu trang có Sản phẩm, Lab, Dịch vụ và Gửi vấn đề. Trên điện thoại, đặt logo cạnh nút Menu, mở ra danh sách đủ mục và đánh dấu trang đang xem. Cuối trang có các lối đi chính để khách chuyển trang sau khi đọc xong.
- **Điện thoại.** Dùng một cột, tiêu đề ngắt dòng tự nhiên và nút chính rộng theo khung; khi đủ chỗ mới chuyển thẻ sang hai cột hoặc đặt ảnh cạnh chữ. Mục tiêu cỡ chữ nội dung khoảng 16 px, vùng chạm khoảng 44 px, form có nhãn ngay trên từng ô. Ảnh chi tiết có thể phóng lớn khi cần đọc chữ; nút và thanh điều hướng để đủ khoảng trống cho nội dung.

## 3. Bố cục từng trang

| Trang | Thứ tự nội dung và hành động chính |
|---|---|
| **Trang chủ** `/` | Mở đầu với một tiêu đề ngắn về việc biến vấn đề công việc thành ứng dụng, mô tả Golden Duck Lab và nút **Xem sản phẩm**. Tiếp đến là EntryVN Ops với ảnh đã duyệt và link **Xem câu chuyện sản phẩm**. Sau đó giới thiệu vắn tắt Dịch vụ, dẫn sang Lab và kết bằng lời mời **Gửi vấn đề**. Trên điện thoại, tiêu đề và nút xuất hiện trước ảnh. Bỏ bộ đếm, tìm kiếm và bộ lọc lĩnh vực của danh mục mẫu. |
| **Sản phẩm** `/apps/` | Giới thiệu ngắn, rồi một thẻ EntryVN Ops có mô tả, nhãn **Đang dùng nội bộ** và link vào trang chi tiết. Giữ đường dẫn `/apps/` đang dùng cho các trang chi tiết. Khi có thêm sản phẩm đủ thông tin, danh sách dùng lại cùng kiểu thẻ. |
| **EntryVN Ops** `/apps/entryvn-ops/` | Tên, nhãn **Đang dùng nội bộ** và mô tả quản lý đơn fast track, e-visa, dịch vụ cho người nước ngoài tại Việt Nam. Bên dưới lần lượt kể **Vấn đề gặp phải → Giải pháp → Kết quả**, đặt ảnh cùng chú thích gần đoạn giải thích liên quan. Phần kết quả dùng mô tả hoặc số liệu do chủ dự án xác nhận. Nút **Đăng ký nhận tin bản thương mại** dẫn đến form đăng ký email. Case study là trang giới thiệu công khai của sản phẩm nội bộ. Với các sản phẩm thương mại sau này, mẫu trang có chỗ cho link demo dùng dữ liệu giả hoặc link dùng thật được duyệt. |
| **Lab** `/lab/` | Dùng bốn thẻ, mỗi thẻ có tên, mô tả ngắn và nhãn **Sắp ra mắt**. Bé học dành cho trẻ 2–5 tuổi, là ứng dụng web có thể cài lên tablet Android, có giọng đọc, trải nghiệm học không quảng cáo và khu vực phụ huynh để giới hạn thời gian. Game lịch sử Việt Nam dành cho trẻ cấp 1, phiêu lưu qua các triều đại và sưu tầm nhân vật. Máy tính khối lượng lệnh (lot) Forex là công cụ miễn phí dự kiến, giúp người dùng tìm thấy Lab qua Google. Công cụ hồ sơ xin visa nước ngoài cho người Việt có dòng **Đang khảo sát nhu cầu**. Ngày mở dùng và link chỉ xuất hiện khi đã có thông tin xác nhận. |
| **Dịch vụ** `/dich-vu/` | Hai nhóm rõ ràng. Nhóm **Thiết kế và làm app** nêu web app, PWA, Telegram Mini App và tự động hóa bằng AI. Nhóm **Hướng dẫn 1-1** giới thiệu việc làm app bằng AI từ ý tưởng đến sản phẩm thật. Mỗi nhóm có nút **Liên hệ** dẫn đến cùng trang form và chọn sẵn nhóm tương ứng. |
| **Liên hệ** `/lien-he/` | Form ngắn với email để phản hồi, nhóm dịch vụ và nội dung cần trao đổi. Hiển thị thông báo gần chỗ nhập khi thiếu thông tin và xác nhận ngay trên trang khi đã gửi thành công. |
| **Gửi vấn đề** `/gui-van-de/` | Form gồm sáu trường theo thứ tự **Ngành nghề**, **Quy mô**, **Việc lặp lại hằng ngày hoặc hằng tuần**, **Hiện đang làm bằng gì**, **Số giờ mỗi tuần** và **Mức sẵn sàng trả nếu có công cụ giải quyết**. Dùng ví dụ hư cấu ngắn tại những trường dễ hiểu nhầm, ghi rõ đơn vị giờ/tuần và đơn vị tiền sau khi chốt. Cho phép trả lời “Chưa biết” ở mục mức chi trả. |

Mỗi form có trạng thái đang gửi, gửi thành công và gửi lỗi. Khi có lỗi, giữ nội dung đã nhập để khách sửa hoặc gửi lại. Với form đăng ký bản thương mại, giải thích ngay cạnh ô email rằng địa chỉ dùng để gửi tin về bản thương mại EntryVN Ops.

## 4. Ý kiến về cấu trúc, dữ liệu, ngôn ngữ và form

- **Cấu trúc.** Giữ năm mục chính theo AGENTS.md. Tách trang Liên hệ giúp nút ở Dịch vụ có đích rõ ràng và giữ form Gửi vấn đề tập trung vào khảo sát. Đổi lại có thêm một trang cần kiểm tra; hai form có thể dùng chung cách hiển thị lỗi và xác nhận.
- **Dữ liệu.** Giữ sản phẩm và ý tưởng ở hai tệp riêng để đội nhỏ có thể chỉnh nội dung trong repo. Cách này dễ rà soát, mỗi lần cập nhật cần build lại site. Xóa 11 app mẫu khỏi `src/data/apps.ts` và các nội dung dẫn xuất. EntryVN Ops là mục sản phẩm duy nhất ở bản đầu. App entryvn.com, Telegram Mini App cho khách Nga của EntryVN và Forex app vẫn **CHƯA CÓ** mô tả và link đã cung cấp; chờ chủ dự án bổ sung trước khi tạo mục công khai. Bốn ý tưởng Lab dùng dữ liệu đã nêu trong AGENTS.md.
- **Đa ngôn ngữ.** Tách menu, nút, nhãn form, thông báo lỗi và chữ dùng chung vào tệp tiếng Việt. Trang, thẻ và bố cục dùng lại được; nội dung sản phẩm có chỗ lưu bản dịch và dùng mã định danh ổn định. Giai đoạn đầu xuất bản tiếng Việt ở đường dẫn gốc; khi có bản dịch, xuất bản dưới `/en/` và bật nút đổi ngôn ngữ cho trang có bản tương ứng. Cách này thêm một bước khi sửa câu chữ nhưng giảm việc tìm chữ rải rác trong giao diện sau này.
- **Nơi nhận form.** Dùng mục phân loại riêng cho Gửi vấn đề, Liên hệ và Đăng ký nhận tin để đội dễ theo dõi và xuất danh sách email nhận tin khi cần.

| Cách nhận | Ưu điểm | Nhược điểm |
|---|---|---|
| **Dịch vụ nhận form** | Phù hợp web tĩnh, triển khai nhanh. Có thể chọn dịch vụ có hộp thư, báo email và chức năng xuất dữ liệu. | Phụ thuộc nhà cung cấp. Cần kiểm tra giới hạn lượt gửi, chi phí, cách lưu và xóa dữ liệu trước khi chọn. |
| **Telegram qua một điểm nhận phía máy chủ** | Có thông báo nhanh, tiện cho đội đang theo dõi công việc trong Telegram. | Cần duy trì điểm nhận, xác thực dữ liệu, chống spam và xử lý gửi lỗi. Duyệt hồ sơ cũ và quản lý danh sách email kém tiện nếu chỉ dùng tin nhắn. Khóa bot phải ở phía máy chủ. |

Đề xuất dùng dịch vụ nhận form cho bản đầu nếu đáp ứng ngân sách, xuất được danh sách đăng ký và phù hợp yêu cầu lưu dữ liệu. Telegram có thể phù hợp nếu thao tác chính của đội là đọc thông báo trong chat và đội sẵn sàng duy trì phần nhận phía máy chủ.

## 5. Các bước triển khai và tệp dự kiến

| Bước | Việc thực hiện | Tệp hoặc thư mục dự kiến |
|---|---|---|
| 1 | Chốt bố cục trên điện thoại, bảng màu, nội dung EntryVN Ops và ảnh được phép công khai. Tạo nhánh riêng khi bắt đầu triển khai. | `src/styles/global.css`, `src/layouts/Base.astro`; dùng `public/favicon.svg` hiện có. |
| 2 | Bỏ dữ liệu mẫu, chuẩn bị dữ liệu cho danh mục và Lab, chuyển chữ giao diện dùng chung ra tệp riêng. | `src/data/apps.ts`, `src/data/lab.ts` (mới), `src/i18n/vi.ts` (mới). |
| 3 | Làm trang chủ, danh sách và trang chi tiết sản phẩm, Lab, Dịch vụ. Cập nhật lối quay về trên trang 404 và đưa ảnh đã duyệt vào repo. | `src/pages/index.astro`, `src/pages/apps/index.astro` (mới), `src/pages/apps/[slug].astro`, `src/pages/lab.astro` và `src/pages/dich-vu.astro` (mới), `src/pages/404.astro`, `src/components/AppCard.astro`, `public/images/products/entryvn-ops/` (mới). |
| 4 | Làm form, nối nơi nhận đã chốt và kiểm tra gửi thử tới đích. | `src/pages/gui-van-de.astro`, `src/pages/lien-he.astro` và `src/components/CommercialSignup.astro` (mới). Nếu chọn Telegram, bổ sung điểm nhận phía máy chủ theo phương án kỹ thuật đã chốt. |
| 5 | Chạy build, duyệt bản xem trước trên máy tính và điện thoại, rồi rà nội dung trước khi bàn giao. | Xem mục kiểm tra bên dưới. |

## 6. Rủi ro và cách xử lý

- **Lộ dữ liệu khách trong ảnh hoặc demo.** Ưu tiên dựng ảnh bằng dữ liệu giả. Nếu dùng ảnh nội bộ, chủ dự án cung cấp bản đã che vĩnh viễn trước khi đưa vào repo. Kiểm tra cả khi phóng lớn, ảnh thu nhỏ và thông tin đính kèm của tệp. Dùng dữ liệu giả cho mọi lần gửi thử.
- **Thiếu bằng chứng cho case study.** Xin chủ dự án xác nhận từng phần Vấn đề, Giải pháp và Kết quả. Chỉ công bố kết quả có thể xác nhận; nếu thiếu ảnh hoặc nội dung cần thiết, chốt bản được phép công khai trước khi đưa trang lên.
- **Link danh mục mẫu hết hiệu lực.** Rà menu, chân trang và trang 404. Nếu có link mẫu từng được chia sẻ, chủ dự án xác nhận đường dẫn nào cần chuyển hướng tới một trang thực sự tương ứng.
- **Form gửi thất bại hoặc nhận spam.** Hiển thị kết quả dựa trên phản hồi của nơi nhận, kiểm tra các trường bắt buộc ở nơi nhận và chọn biện pháp chống spam phù hợp với lượng gửi. Thử cả trường hợp lỗi mạng và bấm gửi liên tiếp.
- **Ảnh chữ nhỏ và tải chậm trên điện thoại.** Xuất ảnh ở kích thước phù hợp, nén ảnh, dùng chú thích bằng chữ và cho xem ảnh rõ hơn khi cần.

## 7. Cách kiểm tra sau khi triển khai

- Chạy `npm run build`, ghi lại lỗi nếu có, rồi mở bản xem trước bằng `npm run preview`. Kiểm tra năm mục chính, trang Liên hệ, case study và đường dẫn 404.
- Duyệt ở các cỡ khoảng 320, 390, 768 và 1280 px. Ưu tiên thử Safari trên iPhone và Chrome trên Android nếu có thiết bị. Kiểm tra menu đầy đủ, nút dễ bấm, chữ tiếng Việt không tràn, ảnh đọc được, không cuộn ngang và bàn phím điện thoại không che thao tác gửi.
- Dùng bàn phím để mở menu và đi qua từng nút, link, trường nhập. Kiểm tra trạng thái đang chọn nhìn rõ, nhãn form dễ hiểu và lỗi gắn với đúng trường.
- Rà bản build để xác nhận 11 app mẫu đã biến mất, Lab có đủ bốn ý tưởng, case study hiển thị đúng trạng thái nội bộ và nút nhận tin dẫn đúng đích. Mở ảnh công khai ở kích thước đầy đủ và kiểm tra không thấy thông tin khách.
- Gửi dữ liệu giả ở cả ba luồng. Xác nhận từng lượt đến đúng nơi với đúng loại, kiểm tra gửi thiếu, sai định dạng, lỗi mạng và thử lại. Kiểm tra tiếng Việt ở đường dẫn gốc, chữ dùng chung lấy từ tệp ngôn ngữ và nút đổi ngôn ngữ chỉ xuất hiện khi có bản dịch.

## 8. Điểm cần chủ dự án quyết định

1. **EntryVN Ops.** Cung cấp nội dung Vấn đề, Giải pháp, Kết quả có thể công khai và bộ ảnh đã che dữ liệu hoặc ảnh dựng bằng dữ liệu giả. Chốt người duyệt trang trước khi công khai.
2. **Thương hiệu.** Duyệt bảng vàng gold và biểu tượng vịt hiện có. Chốt làm giao diện tối ngay đợt đầu hay duyệt bổ sung sau.
3. **Nơi nhận dữ liệu.** Chọn dịch vụ form hoặc Telegram, mức chi phí chấp nhận được, ai theo dõi phản hồi, ai quản lý danh sách nhận tin và thời gian lưu các lượt gửi.
4. **Form Gửi vấn đề.** Chốt trường bắt buộc, cách hỏi quy mô và đơn vị tiền. Chốt có mời khách để lại email tùy chọn để trao đổi thêm hay giữ đúng sáu trường khảo sát.
5. **Đường dẫn.** Duyệt đề xuất giữ `/apps/` cho mục Sản phẩm, và cho biết có đường dẫn mẫu cũ nào đã được chia sẻ cần xử lý.
