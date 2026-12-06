# Báo cáo Tuần 1: Khởi động & Định hình sản phẩm

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập cho sinh viên |
| **Tên sản phẩm** | **StudySpot** |
| **Thực hiện** | Cá nhân (`Dundeeptry` — `[Họ và tên / MSSV]`) |
| **Nền tảng & Phạm vi** | Web Frontend (HTML-first — bài tập đánh giá kỹ năng HTML) |
| **Giai đoạn** | Tuần 1: Khởi động & Định hình sản phẩm |

---

## 1. Chốt đề tài & Phân tích bài toán thực tế

### Chốt đề tài
**Xây dựng website tìm kiếm, đánh giá và đặt chỗ không gian học tập cho sinh viên (`StudySpot`).**

### Bối cảnh & Số liệu thực tế
- Nhu cầu tìm địa điểm yên tĩnh để tự học hoặc thảo luận nhóm của sinh viên đô thị ngày càng tăng cao, đặc biệt vào các giai đoạn kiểm tra giữa kỳ, thi cuối kỳ và chạy đồ án.
- Theo khảo sát thói quen học tập của sinh viên đô thị, **hơn 65% sinh viên** gặp trở ngại khi tìm một không gian học tập vừa yên tĩnh, thuận tiện vừa phù hợp với ngân sách.

### 5 điểm nghẽn (Pain Points) chính
1. **Thư viện quá tải & giới hạn giờ mở cửa:** Thư viện trường hoặc thư viện công cộng thường kín chỗ vào giờ cao điểm/mùa thi và đóng cửa sớm vào buổi tối hoặc cuối tuần.
2. **Quán cà phê ồn ào:** Phần lớn quán cà phê quanh trường mở nhạc lớn, đông khách trò chuyện, không phù hợp để tập trung đọc tài liệu hoặc họp nhóm cần trao đổi rõ ràng.
3. **Thiếu ổ cắm & bàn ghế chưa tối ưu:** Nhiều địa điểm thiếu ổ cắm điện cho laptop, bàn ghế quá thấp hoặc chật, gây mỏi khi ngồi học liên tục 3–5 tiếng.
4. **Kết nối Wi-Fi thiếu ổn định:** Mạng chập chờn gây gián đoạn khi học online, họp nhóm từ xa hoặc tải tài liệu, nộp bài.
5. **Chi phí phát sinh cao & thiếu minh bạch:** Ngồi học lâu thường phải gọi thêm nước hoặc chịu phụ thu theo giờ không được báo trước rõ ràng; đến nơi mới biết hết chỗ cũng gây mất thời gian và chi phí di chuyển.

---

## 2. Định hình sản phẩm

### 2.1. Người dùng mục tiêu (User Personas)

> [!NOTE]
> Các số liệu ngân sách và thói quen dưới đây là giả định điển hình cho sinh viên đô thị. Phạm vi bài tập tập trung vào kỹ năng HTML phía sinh viên nên chưa xây dựng persona Chủ quán hay Admin.

#### Persona 1: Sinh viên tự học / Ôn thi cá nhân
- **Hồ sơ:** **Minh Anh** — 20 tuổi, sinh viên năm 2 tại thành phố lớn, ở trọ gần trường.
- **Thói quen học:** Tự học 3–5 tiếng/buổi (tăng dày vào mùa thi giữa kỳ/cuối kỳ), mang theo laptop và tai nghe; ngân sách **30.000đ – 50.000đ/buổi**.
- **Nỗi đau (Pain Points):**
  - Thư viện trường kín chỗ từ sáng sớm vào mùa thi.
  - Review trên Google Maps/TikTok chủ yếu khen đồ uống hoặc góc chụp ảnh, thiếu thông tin về **độ ồn, số ổ cắm hay tốc độ Wi-Fi**.
  - Đi xa tới quán mới biết hết chỗ gần ổ cắm hoặc phải gọi thêm nước khi ngồi lâu làm đội chi phí.
- **Mục tiêu (Goals):** Tìm nhanh trong 2 phút một điểm học **yên tĩnh**, có **ổ cắm + Wi-Fi ổn định**, **minh bạch chi phí** và gần khu vực của mình.
- **Nhu cầu trên Web:** Bộ lọc theo tiêu chí học tập *(Yên tĩnh / Có ổ cắm / Wi-Fi tốt / Giá ≤ 50k)* và phần đánh giá tách rõ 4 tiêu chí.

#### Persona 2: Sinh viên họp nhóm / Chạy đồ án
- **Hồ sơ:** **Quốc Bảo** — 21 tuổi, sinh viên năm 3, thường làm nhóm trưởng các môn đồ án (nhóm **4–6 người**).
- **Thói quen học:** Họp nhóm 2–3 buổi/tuần để thảo luận, làm slide hoặc tập thuyết trình; ngân sách khoảng **30.000đ – 50.000đ/người** (150.000đ – 250.000đ/nhóm).
- **Nỗi đau (Pain Points):**
  - Thư viện cấm nói chuyện lớn; quán cà phê thường không ghép được bàn hoặc quá ồn để trao đổi.
  - Muốn đặt phòng/bàn nhóm phải nhắn tin từng Fanpage/Zalo hỏi giá, hỏi giờ trống và chờ phản hồi rất lâu.
- **Mục tiêu (Goals):** Tìm được **bàn lớn hoặc phòng kín cho 4–6 người**, biết rõ **bảng giá theo giờ/người** và **đặt giữ chỗ trước** theo đúng khung giờ rảnh của cả nhóm.
- **Nhu cầu trên Web:** Lọc theo *Phòng nhóm / Sức chứa*, xem bảng giá & khung giờ rõ ràng, và điền **Form đặt chỗ** (chọn ngày, giờ, số người, loại phòng).

#### Liên kết Persona với cấu trúc trang HTML

| Persona | Luồng chính trên Web | Thành phần HTML nổi bật |
| :--- | :--- | :--- |
| **Minh Anh** (Tự học) | Tìm kiếm → Lọc tiện ích → Xem chi tiết & Review 4 tiêu chí | `<form>` bộ lọc, `<article>` danh sách địa điểm, khu vực đánh giá |
| **Quốc Bảo** (Học nhóm) | Lọc phòng nhóm → Xem bảng giá/sức chứa → Đặt giữ chỗ trước | `<table>` bảng giá & khung giờ, `<form>` đặt chỗ (`date`, `time`, `number`, `required`) |

---

### 2.2. Vấn đề sản phẩm giải quyết

| Điểm nghẽn thực tế | Giải pháp của StudySpot |
| :--- | :--- |
| Khó biết quán có yên tĩnh, đủ ổ cắm hay Wi-Fi mạnh không | Chuẩn hóa thông tin tiện ích học tập và hệ thống đánh giá tách riêng **4 tiêu chí** (Độ yên tĩnh, Ổ cắm điện, Wi-Fi, Giá hợp lý). |
| Mất công tìm kiếm giữa nhiều review đồ uống / "sống ảo" | Bộ lọc chuyên biệt cho nhu cầu học tập (cá nhân/nhóm, khu vực, mức ồn, ổ cắm, Wi-Fi, khoảng giá). |
| Chi phí ngồi học lâu mập mờ, hay phát sinh phụ thu | Hiển thị **bảng giá rõ ràng** theo loại chỗ ngồi, khung giờ và ghi chú quy định ngồi lâu. |
| Mất thời gian đến nơi mới biết hết chỗ hoặc phải nhắn tin từng quán đặt phòng nhóm | Cho phép xem sức chứa, khung giờ và gửi **form đặt giữ chỗ / phòng học nhóm** trực tiếp trên web. |
| Sinh viên ở trọ/nhóm đồ án khó chọn chỗ vừa túi tiền gần trường | Gắn nhãn phân khúc ngân sách sinh viên (ví dụ `≤ 50.000đ/buổi`) và khu vực gần trường. |

---

### 2.3. Điểm khác biệt so với cách làm truyền thống

| Tiêu chí so sánh | **StudySpot** | Google Maps | Review Facebook / TikTok | Nhắn tin Fanpage / Đi trực tiếp |
| :--- | :--- | :--- | :--- | :--- |
| **Bộ lọc tiêu chí học tập** | Có (lọc độ ồn, ổ cắm, Wi-Fi, giá, cá nhân/nhóm) | Không (chỉ lọc giờ mở cửa, đánh giá chung) | Không (tìm rời rạc theo từ khóa/video) | Không |
| **Thông tin độ ồn, ổ cắm, Wi-Fi** | Chuẩn hóa và hiển thị ngay trên trang chi tiết | Rời rạc, phải tự đọc hàng chục bình luận | Thiên về không gian đẹp, đồ uống | Phải hỏi thủ công hoặc tự tới kiểm tra |
| **Minh bạch chi phí ngồi lâu** | Bảng giá rõ theo khung giờ / loại chỗ | Chỉ có khoảng giá tham khảo chung | Thường không ghi rõ phụ thu ngồi lâu | Phải hỏi trực tiếp từng lần |
| **Đặt bàn / phòng nhóm trước** | Có form chọn ngày, khung giờ, số người trên Web | Không hỗ trợ đặt phòng học nhóm | Không | Chờ phản hồi chậm hoặc đến nơi mới biết hết chỗ |
| **Tính nhất quán của đánh giá** | Chấm điểm cố định theo 4 tiêu chí học tập | Chấm sao chung chung (dịch vụ, đồ ăn) | Cảm tính, khó đối chiếu giữa các quán | Không có hệ thống đánh giá |

---

## 3. Danh sách tính năng cốt lõi trên Web (MVP — HTML-first)

Các tính năng được thiết kế vừa sức cho **1 thành viên** thực hiện và tập trung thể hiện cấu trúc **HTML5 chuẩn ngữ nghĩa** qua 4 trang chính:

| Trang HTML | Mức độ | Tính năng & Mô tả ngắn | Thành phần HTML5 trọng tâm |
| :--- | :---: | :--- | :--- |
| `index.html` | **P0** | **Trang chủ, Tìm kiếm & Bộ lọc:** Giới thiệu nhanh StudySpot, thanh tìm kiếm + bộ lọc tiêu chí học tập (khu vực, độ ồn, ổ cắm, Wi-Fi, mức giá, cá nhân/nhóm) và danh sách địa điểm học tập nổi bật. | `<header>`, `<nav>`, `<main>`, `<form>`, `<section>`, `<article>` |
| `detail.html` | **P0** | **Chi tiết địa điểm & Đánh giá 4 tiêu chí:** Hiển thị ảnh, giờ mở cửa, thông tin tiện ích học tập, bảng giá & sức chứa theo loại chỗ/khung giờ, phần đánh giá tách riêng 4 tiêu chí + form viết đánh giá mới. | `<figure>`, `<table>`, `<section>`, `<form>`, `<meter>` / danh sách tiêu chí |
| `booking.html` | **P0** | **Đặt bàn / Phòng học nhóm:** Form chọn địa điểm, loại chỗ (bàn cá nhân / phòng nhóm), ngày, khung giờ, số lượng người, thông tin liên hệ và ghi chú; kiểm tra hợp lệ ngay bằng HTML5. | `<form>`, `<fieldset>`, `<legend>`, `<select>`, `<input type="date/time/number/tel/email">`, `required`, `min`, `max` |
| `saved.html` | **P1** | **Danh sách đã lưu & Lịch hẹn mẫu:** *(Mở rộng nếu còn thời gian)* Bảng tổng hợp các không gian đã đánh dấu yêu thích và các lịch đặt chỗ mẫu để tra cứu nhanh. | `<table>`, `<thead>`, `<tbody>`, thẻ trạng thái |

### Giới hạn phạm vi (Out of Scope)
Để bám sát mục tiêu bài tập HTML của mentor và tránh quá tải khi làm cá nhân, dự án **không** triển khai:
- Backend, cơ sở dữ liệu thật và hệ thống đăng nhập/phân quyền Host hoặc Admin (dữ liệu hiển thị là dữ liệu mẫu tĩnh trên Frontend).
- Cổng thanh toán trực tuyến thật (áp dụng mô hình đặt giữ chỗ trước — thanh toán tại quầy).
- Cảm biến IoT đo độ ồn/chỗ trống tự động hoặc chat realtime.
- Ứng dụng Mobile riêng (chỉ phát triển giao diện Web).

---

## 4. Phân công vai trò (Cá nhân) & Quản lý Git

### Ma trận tự quản lý công việc (1 thành viên — `Dundeeptry`)

| Vai trò kiêm nhiệm | Trách nhiệm chính | Đầu ra (Deliverable) | Giai đoạn |
| :--- | :--- | :--- | :--- |
| **Product / BA** | Chốt đề tài, phân tích bài toán, xây dựng User Persona, xác định tính năng MVP và phạm vi. | `docs/week1-product-definition.md`, `README.md` | Tuần 1 |
| **UI / Layout Designer** | Phác thảo bố cục (wireframe), luồng điều hướng giữa 4 trang và cấu trúc nội dung. | Sơ đồ luồng & bố cục các trang | Đầu Tuần 2 |
| **Frontend Developer (HTML-first)** | Dựng cấu trúc HTML5 chuẩn ngữ nghĩa (semantic tags, table, form validation, accessibility cơ bản) và CSS/JS bổ trợ ở các tuần sau. | `index.html`, `detail.html`, `booking.html`, `saved.html` | Tuần 2–3 |
| **QA & Git Maintainer** | Kiểm tra chuẩn HTML (W3C Validator), kiểm tra toàn bộ liên kết/form và duy trì lịch sử Git sạch sẽ. | Báo cáo kiểm tra & lịch sử commit rõ ràng | Xuyên suốt |

### Quy ước sử dụng Git
- **Nhánh chính:** `main` (chỉ chứa các mốc tài liệu hoặc mã nguồn đã kiểm tra ổn định).
- **Nhánh phụ (khi code các tuần sau):** `docs/<ten-viec>`, `feat/<ten-tinh-nang>`, `fix/<ten-loi>`.
- **Quy ước commit message (Conventional Commits):**
  - `docs:` cập nhật tài liệu, kế hoạch, README.
  - `feat:` thêm trang hoặc thành phần giao diện mới.
  - `fix:` sửa lỗi hiển thị, đường dẫn hoặc thuộc tính HTML.
  - `chore:` cấu hình dự án, `.gitignore`.
- **Nguyên tắc:** Mỗi commit giải quyết gọn một đầu việc nhỏ, không commit file tạm hoặc file hệ điều hành.
