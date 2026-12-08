# Báo cáo Tuần 1: Khởi động & Định hình sản phẩm

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập cho sinh viên |
| **Tên sản phẩm** | **StudySpot** |
| **Thực hiện** | Cá nhân — **Hồ Đặng Đăng Dương** (MSSV: `26665281`) |
| **Nền tảng & Phạm vi** | Web Frontend (HTML-first — bài tập đánh giá kỹ năng HTML) |
| **Giai đoạn** | Tuần 1: Khởi động & Định hình sản phẩm |

---

## 1. Chốt đề tài & Phân tích bài toán thực tế

### Chốt đề tài
**Xây dựng website tra cứu và đánh giá không gian học tập quanh trường cho sinh viên (`StudySpot`).**

### Bối cảnh & Số liệu thực tế
- Nhu cầu tìm địa điểm yên tĩnh để tự học hoặc thảo luận nhóm của sinh viên đô thị ngày càng tăng cao, đặc biệt vào các giai đoạn kiểm tra giữa kỳ, thi cuối kỳ và chạy đồ án.
- Theo khảo sát thói quen học tập của sinh viên đô thị, **hơn 65% sinh viên** gặp trở ngại khi tìm một không gian học tập vừa yên tĩnh, thuận tiện vừa phù hợp với ngân sách.

### 5 điểm nghẽn (Pain Points) chính
1. **Thư viện quá tải & giới hạn giờ mở cửa:** Thư viện trường hoặc thư viện công cộng thường kín chỗ vào giờ cao điểm/mùa thi và đóng cửa sớm vào buổi tối hoặc cuối tuần.
2. **Quán cà phê ồn ào:** Phần lớn quán cà phê quanh trường mở nhạc lớn, đông khách trò chuyện, không phù hợp để tập trung đọc tài liệu hoặc họp nhóm cần trao đổi rõ ràng.
3. **Thiếu ổ cắm & bàn ghế chưa tối ưu:** Nhiều địa điểm thiếu ổ cắm điện cho laptop, bàn ghế quá thấp hoặc chật, gây mỏi khi ngồi học liên tục 3–5 tiếng.
4. **Kết nối Wi-Fi thiếu ổn định:** Mạng chập chờn gây gián đoạn khi học online, họp nhóm từ xa hoặc tải tài liệu, nộp bài.
5. **Chi phí phát sinh cao & thiếu minh bạch:** Ngồi học lâu thường phải gọi thêm nước hoặc chịu phụ thu theo giờ không được báo trước rõ ràng; đến nơi mới biết hết chỗ hoặc không phù hợp làm mất thời gian và chi phí di chuyển.

---

## 2. Định hình sản phẩm

### 2.1. Người dùng mục tiêu (User Personas)

#### Persona 1: Sinh viên tự học / Ôn thi cá nhân
- **Hồ sơ:** **Minh Anh** — 20 tuổi, sinh viên năm 2 tại thành phố lớn, ở trọ gần trường.
- **Thói quen học:** Tự học 3–5 tiếng/buổi (tăng dày vào mùa thi giữa kỳ/cuối kỳ), mang theo laptop và tai nghe; ngân sách **30.000đ – 50.000đ/buổi**.
- **Nỗi đau (Pain Points):**
  - Thư viện trường kín chỗ từ sáng sớm vào mùa thi.
  - Review trên Google Maps/TikTok chủ yếu khen đồ uống hoặc góc chụp ảnh, thiếu thông tin về **độ ồn, số ổ cắm hay tốc độ Wi-Fi**.
  - Đi xa tới quán mới biết ít ổ cắm, giờ đó rất đông hoặc phải gọi thêm nước khi ngồi lâu làm đội chi phí.
- **Mục tiêu (Goals):** Tìm nhanh trong 2 phút một điểm học **yên tĩnh**, có **ổ cắm + Wi-Fi ổn định**, biết trước **chi phí & khung giờ thường đông tham khảo** và gần khu vực của mình.
- **Nhu cầu trên Web:** Bộ lọc các thuộc tính ổn định *(Yên tĩnh / Có ổ cắm / Wi-Fi tốt / Giá ≤ 50k)*, bảng giờ mở cửa/giờ thường đông tham khảo và phần đánh giá tách rõ 4 tiêu chí.

#### Persona 2: Sinh viên họp nhóm / Chạy đồ án
- **Hồ sơ:** **Quốc Bảo** — 21 tuổi, sinh viên năm 3, thường làm nhóm trưởng các môn đồ án (nhóm **4–6 người**).
- **Thói quen học:** Họp nhóm 2–3 buổi/tuần để thảo luận, làm slide hoặc tập thuyết trình; ngân sách khoảng **30.000đ – 50.000đ/người** (150.000đ – 250.000đ/nhóm).
- **Nỗi đau (Pain Points):**
  - Thư viện cấm nói chuyện lớn; nhiều quán cà phê bàn nhỏ, không ghép được bàn cho 4–6 người hoặc quá ồn để trao đổi.
  - Phải lướt nhiều hội nhóm/nhắn tin hỏi nhiều nơi mới biết quán nào cho phép họp nhóm, có bàn lớn và chi phí ra sao.
- **Mục tiêu (Goals):** Lọc nhanh các địa điểm **hỗ trợ học nhóm (có bàn lớn/khu trao đổi, đủ ổ cắm)**, xem trước **bảng giá tham khảo, giờ mở cửa & thông tin liên hệ của quán** để cả nhóm chủ động lựa chọn — đồng thời có thể **đóng góp địa điểm mới** sau khi trải nghiệm.
- **Nhu cầu trên Web:** Lọc theo *Hỗ trợ học nhóm / Sức chứa*, xem bảng giá tham khảo & thông tin liên hệ quán, và điền **Form đóng góp địa điểm** khi phát hiện điểm học mới quanh trường.

#### Liên kết Persona với cấu trúc trang HTML

| Persona | Luồng chính trên Web | Thành phần HTML nổi bật |
| :--- | :--- | :--- |
| **Minh Anh** (Tự học) | Tìm kiếm → Lọc thuộc tính học tập → Xem chi tiết, khung giờ & Review 4 tiêu chí | `<form>` bộ lọc, `<article>` danh sách địa điểm, `<table>` giờ mở cửa/cao điểm |
| **Quốc Bảo** (Học nhóm) | Lọc hỗ trợ học nhóm → Xem bảng giá/liên hệ quán → So sánh nhanh & Đóng góp địa điểm mới | `<table>` bảng chi phí & so sánh, `<form>` đóng góp địa điểm (`contribute.html`) |

---

### 2.2. Vấn đề sản phẩm giải quyết

| Điểm nghẽn thực tế | Giải pháp của StudySpot |
| :--- | :--- |
| Khó biết quán có yên tĩnh, đủ ổ cắm hay Wi-Fi mạnh không | Chuẩn hóa thông tin tiện ích học tập và hệ thống đánh giá tách riêng **4 tiêu chí** (Độ yên tĩnh, Ổ cắm điện, Wi-Fi, Giá hợp lý). |
| Mất công tìm kiếm giữa nhiều review đồ uống / "sống ảo" | Bộ lọc chuyên biệt cho nhu cầu học tập (tự học/học nhóm, khu vực, mức ồn trung bình, ổ cắm, Wi-Fi, khoảng giá). |
| Chi phí ngồi học lâu mập mờ, hay phát sinh phụ thu | Hiển thị **bảng chi phí tham khảo** theo loại hình không gian, giờ mở cửa và ghi chú quy định ngồi lâu/phụ thu. |
| Đi tới nơi đúng giờ cao điểm dễ gặp cảnh quá tải | Cung cấp **khung giờ thường đông tham khảo** (tổng hợp từ khảo sát & đánh giá sinh viên) cùng địa chỉ/liên hệ của quán để người dùng chủ động sắp xếp. |
| Thông tin địa điểm quanh trường nhanh lỗi thời hoặc thiếu quán mới | Có biểu mẫu cho phép sinh viên **đóng góp địa điểm mới hoặc báo cập nhật thông tin** (`contribute.html`). |

---

### 2.3. Tính khả thi về công nghệ, nguồn dữ liệu & kiểm soát nội dung

Để đảm bảo giải pháp khả thi 100% trên lý thuyết lẫn triển khai Web (loại bỏ các yêu cầu thiếu thực tế như đồng bộ lịch bàn với quán cà phê ngoài hay đo độ ồn realtime):
- **Tập trung thuộc tính ổn định (ít thay đổi theo ngày):** Thông tin hiển thị là các dữ liệu ít biến động như vị trí gần trường, khoảng giá/buổi, giờ mở cửa, tình trạng ổ cắm, chất lượng Wi-Fi trung bình, có bàn nhóm hay không và khung giờ thường đông tham khảo.
- **Nguồn dữ liệu ban đầu chủ động 100%:** Sinh viên thực hiện tự khảo sát thực tế **10–15 địa điểm** quanh trường (thư viện, khu tự học trong trường, quán cà phê học bài, co-study space) để làm dữ liệu gốc (lưu bằng JSON tĩnh ở giai đoạn Frontend).
- **Cập nhật thông qua cộng đồng sinh viên:** Thay cho cảm biến IoT hay cổng quản lý phía chủ quán, thông tin được bổ sung/làm mới nhờ form đánh giá 4 tiêu chí và form đóng góp địa điểm (`contribute.html`).
- **Công nghệ Web chuẩn, gọn:** Thuần HTML5 ngữ nghĩa + CSS (+ JS cơ bản cho lọc/hiển thị nếu áp dụng ở giai đoạn sau); không phụ thuộc API bên thứ ba, không cần cổng thanh toán hay vận hành đối tác.

#### Cơ chế phòng chống đánh giá bôi nhọ ác ý (khả thi, không cần AI)
1. **Chuẩn hóa biểu mẫu đánh giá:** Bắt buộc chấm **4 tiêu chí định lượng** + chọn thẻ mô tả khách quan có sẵn (ví dụ *"Ít ổ cắm"*, *"Nhạc lớn buổi tối"*), giới hạn độ dài nhận xét (`maxlength="300"`), và chỉ hiển thị điểm trung bình chính thức khi đạt từ **3 lượt đánh giá** trở lên (dưới mức này gắn nhãn *"Chưa đủ dữ liệu"*).
2. **Hàng đợi chờ duyệt (`Pending` → `Approved`):** Bài đóng góp từ `contribute.html` và đánh giá có kèm chữ mặc định ở trạng thái `Pending`, được duyệt thủ công kết hợp danh sách từ khóa cấm cơ bản (phù hợp quy mô 10–30 địa điểm quanh trường).
3. **Định danh email sinh viên & giới hạn tần suất *(khi mở rộng Backend)*:** Xác thực bằng email trường (`.edu.vn`), giới hạn **1 lượt đánh giá / tài khoản / địa điểm** (chỉ cho sửa bài cũ, không tạo bài mới để dìm điểm) kèm giới hạn số lượt gửi trong ngày.
4. **Báo cáo vi phạm (`Report`) & tự động tạm ẩn:** Mỗi bình luận có nút báo cáo vi phạm (*Ngôn từ công kích / Sai sự thật / Spam*); khi vượt ngưỡng (từ **3 tài khoản khác nhau**), trạng thái tự chuyển sang `Flagged` (tạm ẩn chờ kiểm tra).

---

### 2.4. Điểm khác biệt so với cách làm truyền thống

| Tiêu chí so sánh | **StudySpot** | Google Maps | Review Facebook / TikTok | Hỏi bạn bè / Tự đi thử |
| :--- | :--- | :--- | :--- | :--- |
| **Bộ lọc tiêu chí học tập** | Có (lọc độ ồn, ổ cắm, Wi-Fi, giá, tự học/nhóm) | Không (chỉ lọc giờ mở cửa, đánh giá chung) | Không (tìm rời rạc theo từ khóa/video) | Không |
| **Thông tin ổn định về độ ồn, ổ cắm, Wi-Fi** | Chuẩn hóa và hiển thị ngay trên trang chi tiết | Rời rạc, phải tự đọc hàng chục bình luận | Thiên về không gian đẹp, đồ uống | Phụ thuộc trải nghiệm cá nhân |
| **Minh bạch chi phí & giờ thường đông** | Bảng giá tham khảo & khung giờ thường đông rõ ràng | Chỉ có khoảng giá chung, thiếu quy định ngồi lâu | Thường không ghi rõ phụ thu ngồi lâu | Mất công tự tới hoặc hỏi trực tiếp |
| **Tính nhất quán của đánh giá** | Chấm điểm cố định theo 4 tiêu chí học tập | Chấm sao chung chung (dịch vụ, đồ ăn) | Cảm tính, khó đối chiếu giữa các quán | Không có hệ thống lưu trữ/đối chiếu |
| **Đóng góp & cập nhật từ sinh viên** | Có form chuẩn hóa bổ sung quán mới / báo sửa thông tin | Đánh giá tự do, không theo cấu trúc học tập | Bài đăng nhanh bị trôi, khó tra cứu lại | Không chia sẻ được rộng rãi |

---

## 3. Danh sách tính năng cốt lõi trên Web (MVP — HTML-first)

Các tính năng được thiết kế vừa sức cho **1 thành viên** thực hiện và tập trung thể hiện cấu trúc **HTML5 chuẩn ngữ nghĩa** qua 4 trang chính:

| Trang HTML | Mức độ | Tính năng & Mô tả ngắn | Thành phần HTML5 trọng tâm |
| :--- | :---: | :--- | :--- |
| `index.html` | **P0** | **Trang chủ, Tìm kiếm & Bộ lọc:** Giới thiệu nhanh StudySpot, thanh tìm kiếm + bộ lọc thuộc tính học tập (khu vực, tự học/nhóm, độ ồn, ổ cắm, Wi-Fi, mức giá) và danh sách địa điểm học tập nổi bật. | `<header>`, `<nav>`, `<main>`, `<form>`, `<section>`, `<article>` |
| `detail.html` | **P0** | **Chi tiết địa điểm & Đánh giá 4 tiêu chí:** Hiển thị ảnh, địa chỉ/liên hệ quán, giờ mở cửa, thuộc tính tiện ích học tập, bảng chi phí & khung giờ thường đông tham khảo, phần đánh giá tách riêng 4 tiêu chí + form viết đánh giá mới. | `<figure>`, `<table>`, `<section>`, `<form>`, `<meter>` / danh sách tiêu chí |
| `contribute.html` | **P0** | **Đóng góp địa điểm / Cập nhật thông tin:** Form chuẩn hóa cho phép sinh viên đề xuất quán/không gian học mới hoặc báo cập nhật (tên, địa chỉ, loại hình, giá tham khảo, ổ cắm, Wi-Fi, độ ồn, hỗ trợ nhóm, giờ mở cửa, ghi chú) với HTML5 validation. | `<form>`, `<fieldset>`, `<legend>`, `<select>`, `<input type="text/url/time/number/email">`, `required`, `min`, `max` |
| `saved.html` | **P1** | **Danh sách đã lưu & So sánh nhanh:** *(Mở rộng nếu còn thời gian)* Bảng tổng hợp các địa điểm đã lưu để đối chiếu nhanh mức giá, ổ cắm, Wi-Fi, hỗ trợ nhóm và giờ mở cửa. | `<table>`, `<thead>`, `<tbody>`, thẻ trạng thái |

**Các phần chủ động lược bỏ để đảm bảo tính khả thi:** Không làm đặt bàn/đặt phòng trực tiếp qua hệ thống (tránh phụ thuộc đồng bộ lịch với chủ quán bên ngoài), không làm chỉ số độ đông/tiếng ồn realtime (tránh giả định IoT) và không làm thanh toán trực tuyến hay phân quyền Host/Admin.

> **Luồng sử dụng cốt lõi dự kiến (tiền đề cho Tuần 2):** `index.html` (Tìm kiếm & lọc) → `detail.html` (Xem tiện ích, bảng giá/giờ cao điểm & đánh giá 4 tiêu chí) → `contribute.html` (Đóng góp địa điểm mới / báo cập nhật) và `saved.html` (Lưu & so sánh nhanh — P1).

---

## 4. Phân công vai trò (Cá nhân) & Quản lý Git

### Lộ trình & Ma trận vai trò cá nhân (4 tuần — `Hồ Đặng Đăng Dương`)

| Giai đoạn | Vai trò kiêm nhiệm | Công việc chính | Đầu ra (Deliverable) |
| :--- | :--- | :--- | :--- |
| **Tuần 1** | **Product / BA & Git Maintainer** | Chốt đề tài 12 theo hướng tra cứu & đánh giá khả thi, phân tích bài toán, xây dựng User Persona, liệt kê tính năng cốt lõi và khởi tạo Git repo. | `README.md`, `.gitignore`, `docs/week1-product-definition.md`, Git repo (`main`) |
| **Tuần 2** | **UI / UX & Data Designer** | Phác thảo giao diện/bố cục màn hình chính & các trang chức năng, vẽ luồng người dùng hoàn chỉnh, xác định cấu trúc dữ liệu từng màn hình (trường thông tin, ô nhập liệu, trạng thái dữ liệu). | Wireframe các trang, sơ đồ User Flow, đặc tả cấu trúc dữ liệu màn hình |
| **Tuần 3** | **Frontend Developer (HTML-first)** | Dựng các trang tính năng cốt lõi (`index.html`, `detail.html`, `contribute.html`), push code lên Git đúng hạn, demo bước đầu và ghi nhận danh sách lỗi/rào cản kỹ thuật. | Mã nguồn HTML ban đầu, bản demo ngắn, danh sách lỗi/rào cản |
| **Tuần 4** | **Integrator & QA** | Hoàn thiện toàn bộ tính năng cốt lõi, ghép nối thành sản phẩm liền mạch, kiểm thử toàn bộ luồng sử dụng thực tế (liên kết, HTML5 validation, W3C Validator), sửa lỗi và đẩy mã nguồn hoàn chỉnh lên Git. | Bản hoàn chỉnh trên Git, kết quả kiểm thử, bản demo chỉn chu |

### Quy ước sử dụng Git
- **Nhánh chính:** `main` (chỉ chứa các mốc tài liệu hoặc mã nguồn đã kiểm tra ổn định).
- **Nhánh phụ (khi code các tuần sau):** `docs/<ten-viec>`, `feat/<ten-tinh-nang>`, `fix/<ten-loi>`.
- **Quy ước commit message (Conventional Commits):**
  - `docs:` cập nhật tài liệu, kế hoạch, README.
  - `feat:` thêm trang hoặc thành phần giao diện mới.
  - `fix:` sửa lỗi hiển thị, đường dẫn hoặc thuộc tính HTML.
  - `chore:` cấu hình dự án, `.gitignore`.
- **Nguyên tắc:** Mỗi commit giải quyết gọn một đầu việc nhỏ, không commit file tạm hoặc file hệ điều hành.
