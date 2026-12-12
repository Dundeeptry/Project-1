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
**Xây dựng website tra cứu và đánh giá không gian học tập chuyên biệt cho sinh viên (`StudySpot`).**

### Bối cảnh & Số liệu thực tế
- Nhu cầu tìm địa điểm yên tĩnh để tự học hoặc thảo luận nhóm của sinh viên đô thị ngày càng tăng cao, đặc biệt vào các giai đoạn kiểm tra giữa kỳ, thi cuối kỳ và chạy đồ án.
- Theo khảo sát thói quen học tập của sinh viên đô thị, **hơn 65% sinh viên** gặp trở ngại khi tìm một không gian học tập vừa yên tĩnh, thuận tiện vừa phù hợp với ngân sách.

### 5 điểm nghẽn (Pain Points) chính
1. **Thư viện quá tải & giới hạn giờ mở cửa:** Thư viện trường hoặc thư viện công cộng thường kín chỗ vào giờ cao điểm/mùa thi và đóng cửa sớm vào buổi tối hoặc cuối tuần.
2. **Quán cà phê thông thường ồn ào (hoặc dễ hết yên tĩnh khi đông):** Phần lớn quán cà phê bán nước mở nhạc lớn, đông khách trò chuyện; ngay cả những quán ban đầu yên tĩnh chỉ vì *đang ít khách* cũng nhanh chóng bị ồn khi nhiều người biết tới.
3. **Thiếu ổ cắm & bàn ghế chưa tối ưu:** Nhiều địa điểm thiếu ổ cắm điện cho laptop, bàn ghế quá thấp hoặc chật, gây mỏi khi ngồi học liên tục 3–5 tiếng.
4. **Kết nối Wi-Fi thiếu ổn định:** Mạng chập chờn gây gián đoạn khi học online, họp nhóm từ xa hoặc tải tài liệu, nộp bài.
5. **Chi phí phát sinh cao & thiếu minh bạch:** Ngồi học lâu thường phải gọi thêm nước hoặc chưa nắm rõ các mô hình trả phí theo giờ/gói buổi (Study Hub, Co-study Space); đến nơi mới biết không phù hợp làm mất thời gian và chi phí di chuyển.

---

## 2. Định hình sản phẩm

### 2.1. Người dùng mục tiêu (User Personas)

#### Persona 1: Sinh viên tự học / Ôn thi cá nhân
- **Hồ sơ:** **Minh Anh** — 20 tuổi, sinh viên năm 2 tại thành phố lớn, ở trọ gần cụm trường đại học.
- **Thói quen học:** Tự học 3–5 tiếng/buổi (tăng dày vào mùa thi giữa kỳ/cuối kỳ), mang theo laptop và tai nghe; ngân sách **30.000đ – 50.000đ/buổi**.
- **Nỗi đau (Pain Points):**
  - Thư viện trường kín chỗ từ sáng sớm vào mùa thi.
  - Review trên Google Maps/TikTok chủ yếu khen đồ uống hoặc góc chụp ảnh; nhiều quán cà phê được giới thiệu là "yên tĩnh" nhưng thực tế bị ồn ngay khi đông khách vì không có mô hình hay nội quy giữ im lặng.
  - Khó đối chiếu rõ chi phí giữa các mô hình (mua nước ngồi lâu vs Study Hub tính phí theo giờ/gói buổi), tình trạng ổ cắm, dịch vụ đặc biệt đi kèm (như Free ChatGPT, nước lọc, mượn màn hình phụ) và khung giờ thường đông.
- **Mục tiêu (Goals):** Tìm nhanh trong 2 phút một **không gian học tập chuyên biệt** giữ được độ yên tĩnh & Wi-Fi ổn định sẵn có (Study Hub mua thời gian, thư viện, Study Cafe tách khu), nhiều **ổ cắm**, nhiều **dịch vụ hỗ trợ học tập** đi kèm và rõ **mô hình tính phí & khung giờ thường đông**.
- **Nhu cầu trên Web:** Bộ lọc theo **mô hình không gian & tiện ích học tập** *(Study Hub / Thư viện / Cafe tách khu, Có ổ cắm, Có dịch vụ đặc biệt, Giá ≤ 50k)*, bảng mô hình giá/giờ mở cửa và phần đánh giá tách rõ **3 tiêu chí** *(độ yên tĩnh & Wi-Fi ổn định đã là tiêu chuẩn mặc định của các mô hình được chọn)*.

#### Persona 2: Sinh viên họp nhóm / Chạy đồ án
- **Hồ sơ:** **Quốc Bảo** — 21 tuổi, sinh viên năm 3, thường làm nhóm trưởng các môn đồ án (nhóm **4–6 người**).
- **Thói quen học:** Họp nhóm 2–3 buổi/tuần để thảo luận, làm slide hoặc tập thuyết trình; ngân sách khoảng **30.000đ – 50.000đ/người** (150.000đ – 250.000đ/nhóm).
- **Nỗi đau (Pain Points):**
  - Thư viện cấm nói chuyện lớn; quán cà phê thông thường khó ghép bàn cho 4–6 người hoặc quá ồn, dễ ảnh hưởng người xung quanh.
  - Phải lướt nhiều hội nhóm/nhắn tin hỏi nhiều nơi mới biết Study Hub hoặc Study Cafe nào có khu thảo luận nhóm tách biệt, đủ ổ cắm và giá theo giờ/gói cho nhóm ra sao.
- **Mục tiêu (Goals):** Lọc nhanh các **không gian học tập chuyên biệt có khu vực thảo luận nhóm tách biệt**, xem trước **bảng giá theo giờ/gói, giờ mở cửa & thông tin liên hệ** để cả nhóm chủ động lựa chọn — đồng thời có thể **đóng góp địa điểm đạt chuẩn mới** sau khi trải nghiệm.
- **Nhu cầu trên Web:** Lọc theo *Mô hình không gian / Khu học nhóm tách biệt*, xem bảng giá theo giờ/gói & thông tin liên hệ, và điền **Form đóng góp địa điểm** khi phát hiện điểm học đạt chuẩn mới.

#### Liên kết Persona với cấu trúc trang HTML

| Persona | Luồng chính trên Web | Thành phần HTML nổi bật |
| :--- | :--- | :--- |
| **Minh Anh** (Tự học) | Tìm kiếm → Lọc mô hình & thuộc tính học tập → Xem chi tiết, nội quy, bảng giá & Review 3 tiêu chí | `<form>` bộ lọc mô hình/tiện ích, `<article>` danh sách địa điểm, `<table>` giá & giờ cao điểm |
| **Quốc Bảo** (Học nhóm) | Lọc mô hình có khu nhóm tách biệt → Xem bảng giá theo giờ/gói & liên hệ → So sánh nhanh & Đóng góp | `<table>` bảng giá & so sánh, `<form>` đóng góp bắt buộc chọn mô hình (`contribute.html`) |

---

### 2.2. Vấn đề sản phẩm giải quyết

| Điểm nghẽn thực tế | Giải pháp của StudySpot |
| :--- | :--- |
| Giới thiệu quán cà phê thường tạm vắng sẽ bị ồn khi đông người (tác dụng ngược) | **Chỉ tuyển chọn không gian có mô hình chuyên cho việc học** (Study Hub mua thời gian, thư viện, Study Cafe tách khu có nội quy yên tĩnh rõ ràng). |
| Khó biết quán có tiện ích học tập tốt, đủ ổ cắm hay dịch vụ hỗ trợ gì không | Chuẩn hóa thông tin tiện ích học tập, **nội quy giữ yên tĩnh** và hệ thống đánh giá tách riêng **3 tiêu chí** (Ổ cắm điện, Dịch vụ đặc biệt, Giá hợp lý) *(mức yên tĩnh cao & Wi-Fi ổn định đã là tiêu chuẩn sẵn có của các mô hình được chọn)*. |
| Mất công tìm kiếm giữa nhiều review đồ uống / "sống ảo" | Bộ lọc chuyên biệt theo **mô hình không gian** và nhu cầu học tập (khu học nhóm tách biệt, khu vực, ổ cắm, dịch vụ đặc biệt như Free ChatGPT/nước miễn phí, khoảng giá). |
| Chi phí giữa mô hình mua thời gian và gọi nước khó đối chiếu | Hiển thị **bảng chi phí theo mô hình tính phí** (theo giờ / gói buổi / vé ngày / miễn phí), giờ mở cửa và **khung giờ thường đông tham khảo**. |
| Giai đoạn đầu chưa có đánh giá cộng đồng hoặc thiếu địa điểm mới | Tách lớp **thông số khảo sát gốc** (dùng được ngay khi 0 review), hiển thị trạng thái rỗng trung thực (`< 3` review) và có form đóng góp (`contribute.html`). |

---

### 2.3. Tính khả thi về công nghệ, nguồn dữ liệu & kiểm soát nội dung

#### A. Tiêu chí tuyển chọn mô hình không gian (tránh tác dụng ngược)
Để tránh tình trạng web càng giới thiệu nhiều người tới thì quán càng ồn và mất giá trị cốt lõi, StudySpot **loại bỏ hoàn toàn quán cà phê bán nước thông thường** (chỉ tạm yên tĩnh do vắng khách), và chỉ liệt kê **3 mô hình thiết kế cho việc học**:
1. **Study Hub / Co-study Space (mô hình mua thời gian):** Trả phí theo giờ/gói buổi (tương tự *Way Station Hub*, thư viện tư nhân) — giữ yên tĩnh nhờ mô hình vận hành và tách khu im lặng với khu thảo luận nhóm.
2. **Thư viện công lập / Khu tự học đại học:** Có nội quy giữ im lặng cố định, chi phí thấp hoặc miễn phí.
3. **Study Cafe có khu/tầng yên tĩnh tách biệt & nội quy riêng:** Có không gian học tập độc lập, quy định hạn chế tiếng ồn rõ ràng.

#### B. Nguồn dữ liệu & giải quyết giai đoạn đầu chưa có đánh giá (Cold-Start)
- **Phạm vi khảo sát gốc chủ động 100%:** Do lọc bỏ quán cà phê thông thường, sinh viên thực hiện mở rộng bán kính khảo sát lên quy mô **quận / cụm đại học** để tự thu thập thực tế **8–12 địa điểm đạt chuẩn** làm dữ liệu gốc (lưu bằng JSON tĩnh ở giai đoạn Frontend, thuần HTML5/CSS + JS lọc cơ bản nếu mở rộng; không cần IoT, API đối tác hay cổng thanh toán).
- **Tách 2 lớp dữ liệu để dùng được ngay khi có 0 review:**
  - *Lớp 1 — Thông số khảo sát gốc:* vị trí, mô hình không gian, bảng giá theo giờ/gói, ổ cắm, dịch vụ đặc biệt đi kèm (Free ChatGPT/AI, nước lọc miễn phí, mượn màn hình phụ, bảng trắng, gửi xe...), nội quy yên tĩnh và khung giờ thường đông (gắn nhãn *"Khảo sát thực tế — Cập nhật tháng XX/2026"*).
  - *Lớp 2 — Đánh giá cộng đồng:* tích lũy dần theo thời gian.
- **Trạng thái rỗng trung thực (Empty State):** Địa điểm có dưới **3 lượt đánh giá** hiển thị nhãn *"Chưa đủ đánh giá cộng đồng"* (không bịa review ảo, không hiện `0/5` sao gây hiểu nhầm) kèm nút kêu gọi gửi đánh giá đầu tiên.
- **Thu thập đánh giá mồi thật & đối chiếu ngoài:** Mời **20–30 sinh viên cùng lớp / CLB** chấm 3 tiêu chí cho 8–12 địa điểm đã khảo sát, đồng thời gắn liên kết *"Xem thêm vị trí & nhận xét trên Google Maps"* trên `detail.html`.

#### C. Cơ chế phòng chống đánh giá bôi nhọ ác ý (khả thi, không cần AI)
1. **Chuẩn hóa biểu mẫu đánh giá:** Bắt buộc chấm **3 tiêu chí định lượng** (Ổ cắm điện, Dịch vụ đặc biệt, Giá hợp lý) + chọn thẻ mô tả khách quan có sẵn (ví dụ *"Ít ổ cắm"*, *"Tách khu rõ ràng"*), giới hạn độ dài nhận xét (`maxlength="300"`), và chỉ hiển thị điểm trung bình chính thức khi đạt từ **3 lượt đánh giá** trở lên.
2. **Hàng đợi chờ duyệt (`Pending` → `Approved`):** Bài đóng góp từ `contribute.html` (bắt buộc chọn mô hình không gian & xác nhận có nội quy yên tĩnh) và đánh giá có kèm chữ mặc định ở trạng thái `Pending`, được duyệt thủ công kết hợp danh sách từ khóa cấm cơ bản.
3. **Định danh email sinh viên & giới hạn tần suất *(khi mở rộng Backend)*:** Xác thực bằng email trường (`.edu.vn`), giới hạn **1 lượt đánh giá / tài khoản / địa điểm** (chỉ cho sửa bài cũ, không tạo bài mới để dìm điểm) kèm giới hạn số lượt gửi trong ngày.
4. **Báo cáo vi phạm (`Report`) & tự động tạm ẩn:** Mỗi bình luận có nút báo cáo vi phạm (*Ngôn từ công kích / Sai sự thật / Spam*); khi vượt ngưỡng (từ **3 tài khoản khác nhau**), trạng thái tự chuyển sang `Flagged` (tạm ẩn chờ kiểm tra).

---

### 2.4. Điểm khác biệt so với cách làm truyền thống

| Tiêu chí so sánh | **StudySpot** | Google Maps | Review Facebook / TikTok | Hỏi bạn bè / Tự đi thử |
| :--- | :--- | :--- | :--- | :--- |
| **Chọn lọc mô hình bền vững độ yên tĩnh** | Chỉ chọn Study Hub, Thư viện, Study Cafe tách khu (loại quán thường dễ ồn khi đông) | Trộn lẫn mọi quán cà phê bán nước | Thường review quán vắng tạm thời, dễ phản tác dụng khi đông | Phụ thuộc trải nghiệm tại thời điểm đi |
| **Bộ lọc tiêu chí & mô hình học tập** | Có (lọc mô hình, khu nhóm tách biệt, ổ cắm, dịch vụ đặc biệt, giá) | Không (chỉ lọc giờ mở cửa, đánh giá chung) | Không (tìm rời rạc theo từ khóa/video) | Không |
| **Minh bạch mô hình giá & nội quy yên tĩnh** | Bảng giá theo giờ/gói buổi, nội quy & khung giờ thường đông rõ ràng | Chỉ có khoảng giá chung, thiếu quy định học tập | Thường không ghi rõ giá gói hay nội quy | Mất công tự tới hoặc hỏi trực tiếp |
| **Tính nhất quán của đánh giá** | Tách dữ liệu khảo sát gốc + chấm điểm theo 3 tiêu chí học tập | Chấm sao chung chung (dịch vụ, đồ ăn) | Cảm tính, khó đối chiếu giữa các điểm | Không có hệ thống lưu trữ/đối chiếu |
| **Đóng góp & kiểm soát đầu vào** | Có form chuẩn hóa (bắt buộc xác nhận mô hình & nội quy) + duyệt `Pending` | Đánh giá tự do, không theo cấu trúc học tập | Bài đăng nhanh bị trôi, khó kiểm chứng | Không chia sẻ được rộng rãi |

---

## 3. Danh sách tính năng cốt lõi trên Web (MVP — HTML-first)

Các tính năng được thiết kế vừa sức cho **1 thành viên** thực hiện và tập trung thể hiện cấu trúc **HTML5 chuẩn ngữ nghĩa** qua 4 trang chính:

| Trang HTML | Mức độ | Tính năng & Mô tả ngắn | Thành phần HTML5 trọng tâm |
| :--- | :---: | :--- | :--- |
| `index.html` | **P0** | **Trang chủ, Tìm kiếm & Bộ lọc:** Giới thiệu nhanh StudySpot, thanh tìm kiếm + bộ lọc **mô hình không gian** (Study Hub mua thời gian / Thư viện / Study Cafe tách khu), **thời gian hoạt động** (mở khuya / 24/7), **nhu cầu & tiện ích** (khu học nhóm tách biệt, ổ cắm, dịch vụ đặc biệt như Free ChatGPT/nước lọc, mức giá) và danh sách địa điểm đạt chuẩn. | `<header>`, `<nav>`, `<main>`, `<form>`, `<section>`, `<article>` |
| `detail.html` | **P0** | **Chi tiết địa điểm & Đánh giá 3 tiêu chí:** Hiển thị lớp thông số khảo sát gốc (mô hình, địa chỉ/liên hệ, giờ mở cửa, **nội quy yên tĩnh & tách khu**, **dịch vụ đặc biệt đi kèm**), bảng giá theo **mô hình tính phí** (giờ/gói/miễn phí) & khung giờ thường đông, link Google Maps tham khảo, trạng thái rỗng trung thực (`< 3` review) và form đánh giá 3 tiêu chí. | `<figure>`, `<table>`, `<section>`, `<form>`, `<meter>` / trạng thái dữ liệu |
| `contribute.html` | **P0** | **Đóng góp địa điểm / Cập nhật thông tin:** Form chuẩn hóa **bắt buộc chọn Mô hình không gian** và **xác nhận có nội quy giữ yên tĩnh / tách khu học riêng** để loại quán cà phê thông thường ngay từ khâu duyệt `Pending`, kèm các trường địa chỉ, giá theo giờ/gói, ổ cắm, dịch vụ đặc biệt đi kèm, giờ mở cửa với HTML5 validation. | `<form>`, `<fieldset>`, `<legend>`, `<select>`, `<input type="checkbox/text/url/time/number/email">`, `required`, `min`, `max` |
| `saved.html` | **P1** | **Danh sách đã lưu & So sánh nhanh:** *(Mở rộng nếu còn thời gian)* Bảng tổng hợp các địa điểm đã lưu để đối chiếu nhanh mô hình, giá theo giờ/gói, ổ cắm, dịch vụ đặc biệt, khu nhóm tách biệt và giờ mở cửa. | `<table>`, `<thead>`, `<tbody>`, thẻ trạng thái |

**Các phần chủ động lược bỏ để đảm bảo tính khả thi:** Không liệt kê quán cà phê bán nước thông thường; không làm đặt bàn/đặt phòng trực tiếp qua hệ thống; không làm chỉ số độ đông/tiếng ồn realtime (tránh giả định IoT); không làm thanh toán trực tuyến hay phân quyền Host/Admin.

> **Luồng sử dụng cốt lõi dự kiến (tiền đề cho Tuần 2):** `index.html` (Tìm kiếm & lọc theo mô hình/tiện ích) → `detail.html` (Xem thông số khảo sát gốc, bảng giá/nội quy & đánh giá 3 tiêu chí) → `contribute.html` (Đóng góp điểm học đạt chuẩn mới) và `saved.html` (Lưu & so sánh nhanh — P1).

---

## 4. Phân công vai trò (Cá nhân) & Quản lý Git

### Lộ trình & Ma trận vai trò cá nhân (4 tuần — `Hồ Đặng Đăng Dương`)

| Giai đoạn | Vai trò kiêm nhiệm | Công việc chính | Đầu ra (Deliverable) |
| :--- | :--- | :--- | :--- |
| **Tuần 1** | **Product / BA & Git Maintainer** | Chốt đề tài 12 theo hướng tra cứu không gian học tập chuyên biệt (loại quán thường), phân tích Cold-Start & chống bôi nhọ, xây dựng User Persona, liệt kê tính năng và khởi tạo Git repo. | `README.md`, `.gitignore`, `docs/week1-product-definition.md`, Git repo (`main`) |
| **Tuần 2** | **UI / UX & Data Designer** | Phác thảo giao diện/bố cục màn hình chính & các trang chức năng, vẽ luồng người dùng hoàn chỉnh, xác định cấu trúc dữ liệu từng màn hình (trường thông tin, ô nhập liệu, trạng thái dữ liệu `Empty / Pending / Approved / Flagged`). | Wireframe các trang, sơ đồ User Flow, đặc tả cấu trúc dữ liệu màn hình |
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
