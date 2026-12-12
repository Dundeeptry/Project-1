# Báo cáo Tuần 2: Thiết kế luồng & Cấu trúc dữ liệu

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập chuyên biệt cho sinh viên (**StudySpot**) |
| **Thực hiện** | Cá nhân — **Hồ Đặng Đăng Dương** (MSSV: `26665281`) |
| **Giai đoạn** | Tuần 2: Thiết kế luồng & Dữ liệu |
| **Figma Layout (Desktop 1440px)** | [StudySpot — Week 2 Layout & UI](https://www.figma.com/design/lYm11OwNZLNXj7pkbcLMKZ) |
| **FigJam User Flow** | [StudySpot — Week 2 User Flow (End-to-End)](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7) |

---

## 1. Tổng quan bố cục 4 màn hình & Design Tokens

### 1.1. Tóm tắt 4 màn hình trên Figma (`1440px`)

| Màn hình | Mức độ | Khu vực bố cục chính | Thẻ HTML5 trọng tâm |
| :--- | :---: | :--- | :--- |
| `index.html` | **P0** | Top spec bar, Navbar, Deep Pine Hero + thanh tìm kiếm, khối bộ lọc (3 mô hình không gian + thời gian hoạt động mở khuya/24/7 + 4 tiện ích/nhu cầu), lưới 6 thẻ `SpaceCard` (3×2), Footer. | `<header>`, `<nav>`, `<main>`, `<form>`, `<section>`, `<article>`, `<footer>` |
| `detail.html` | **P0** | Breadcrumb, khối tổng quan Lớp 1 (`<figure>` + thông tin khảo sát gốc + Google Maps), 3 thẻ thông số nhanh, hộp nội quy yên tĩnh, bảng mô hình tính phí & giờ đông (`<table>`), Lớp 2 đánh giá 3 tiêu chí (`RatingBar` + review mẫu + Empty State `< 3`) và form gửi đánh giá. | `<figure>`, `<table>`, `<section>`, `<form>`, `<meter>`, `<fieldset>` |
| `contribute.html` | **P0** | Tiêu đề, hộp tiêu chí duyệt đầu vào (loại quán cà phê thường), form 3 `<fieldset>` (thông tin cơ bản & 3 mô hình, xác nhận nội quy yên tĩnh + giá/tiện ích/dịch vụ đặc biệt, email SV & ghi chú giờ cao điểm). | `<form>`, `<fieldset>`, `<legend>`, `<select>`, `<input type="checkbox/url/time/number/email">`, `required`, `min`, `max`, `maxlength` |
| `saved.html` | **P1** | Thanh tiêu đề + nút quay lại `index.html`, bảng so sánh 8 cột cho các địa điểm đã lưu, và thẻ minh họa Trạng thái rỗng (`Empty State`). | `<table>`, `<thead>`, `<tbody>`, `<section>` |

### 1.2. Bảng màu Design Tokens (`Warm Study & Forest Green`)

| Nhóm | Token | Mã Hex | Vai trò áp dụng ở Tuần 3–4 |
| :--- | :--- | :---: | :--- |
| **Nền** | `bg/page` · `bg/surface` · `bg/subtle` | `#EAECE6` · `#FFFFFF` · `#E6E3DB` | Nền trang xám rêu dịu, bề mặt thẻ nổi trắng, nền phụ ô ảnh/thead |
| **Chủ đạo** | `brand/navy` · `brand/primary` · `brand/green` | `#154234` · `#1B5E4A` · `#246A4D` | Hero trầm, nút CTA chính, thanh điểm 3 tiêu chí, badge Lớp 1 |
| **Điểm nhấn** | `brand/amber` · `bg/amber-soft` | `#C2652E` · `#FDF3E7` | Giá tham khảo, cảnh báo Cold-Start (`< 3` review), hộp tiêu chí đầu vào |
| **Chữ & Viền** | `text/primary` · `text/secondary` · `border/default` | `#1C1917` · `#57534E` · `#D8D2C6` | Chữ tương phản cao trên nền sáng và viền phân tách thẻ |

---

## 2. Luồng người dùng hoàn chỉnh (User Flow)

> Bản đồ tương tác trực quan lưu tại FigJam: **[StudySpot — Week 2 User Flow (End-to-End)](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7)**

```mermaid
flowchart LR
    startVisit(["Sinh viên truy cập"])

    subgraph exploreFlow ["1. Tìm kiếm & Lọc (index.html)"]
        homePage["Trang chủ index.html"]
        filterInput[/"Nhập từ khóa, chọn mô hình & tiện ích"/]
        hasResults{"Có kết quả khớp?"}
        emptyFilter["Thông báo trống & gợi ý đặt lại"]
        spaceList["Danh sách thẻ không gian"]
    end

    subgraph detailFlow ["2. Chi tiết & Đánh giá (detail.html)"]
        detailPage["Trang chi tiết (Lớp 1 khảo sát gốc)"]
        reviewCount{"Đủ 3 đánh giá?"}
        emptyReview["Nhãn Chưa đủ đánh giá (< 3)"]
        showRatings["Hiển thị điểm 3 tiêu chí"]
        submitReview[/"Gửi đánh giá 3 tiêu chí"/]
        reportReview["Báo cáo vi phạm (Flagged nếu >= 3)"]
        pendingReview(["Chờ duyệt Pending"])
    end

    subgraph contributeFlow ["3. Đóng góp địa điểm (contribute.html)"]
        contribPage["Form đóng góp contribute.html"]
        validForm{"Hợp lệ HTML5 & có nội quy?"}
        fixForm["Báo lỗi nhập lại"]
        pendingPlace(["Hàng đợi Pending -> Approved"])
    end

    subgraph savedFlow ["4. Đã lưu & So sánh (saved.html - P1)"]
        savedPage["Trang đã lưu saved.html"]
        hasSaved{"Đã lưu địa điểm?"}
        emptySaved["Trạng thái rỗng Empty"]
        compareTable["Bảng so sánh 8 cột"]
    end

    startVisit --> homePage
    homePage --> filterInput
    filterInput --> hasResults
    hasResults -->|"Không"| emptyFilter
    emptyFilter -.->|"Đặt lại lọc"| filterInput
    hasResults -->|"Có"| spaceList
    spaceList -->|"Xem chi tiet"| detailPage
    detailPage --> reviewCount
    reviewCount -->|"Chưa đủ"| emptyReview
    reviewCount -->|"Đủ 3+"| showRatings
    emptyReview --> submitReview
    showRatings --> submitReview
    showRatings -.-> reportReview
    submitReview --> pendingReview

    homePage -->|"Nút Đóng góp"| contribPage
    contribPage --> validForm
    validForm -->|"Lỗi"| fixForm
    fixForm -.-> contribPage
    validForm -->|"Hợp lệ"| pendingPlace

    homePage -->|"Menu Đã lưu"| savedPage
    spaceList -.->|"Bấm Lưu"| savedPage
    detailPage -.->|"Bấm Lưu"| savedPage
    savedPage --> hasSaved
    hasSaved -->|"Chua"| emptySaved
    emptySaved -.->|"Khám phá"| homePage
    hasSaved -->|"Có"| compareTable
    compareTable -->|"Xem chi tiết"| detailPage
```

### Diễn giải 3 hành trình theo User Persona
1. **Minh Anh (Tự học / Ôn thi):** Truy cập `index.html` → lọc theo mô hình (`Study Hub` / `Thư viện` / `Study Cafe tách khu`) + `Nhiều ổ cắm` + `Giá ≤ 50k/buổi` → mở `detail.html` kiểm tra Lớp 1 (giá buổi, khung giờ thường đông, nội quy) & Lớp 2 (3 tiêu chí: `Ổ cắm điện`, `Dịch vụ đặc biệt`, `Giá hợp lý`) → gửi đánh giá hoặc bấm `Lưu`.
2. **Quốc Bảo (Nhóm trưởng đồ án 4–6 người):** Lọc `Khu học nhóm tách biệt` trên `index.html` → bấm `Lưu` 2–3 điểm → vào `saved.html` so sánh nhanh 8 cột (giá nhóm, ổ cắm, dịch vụ đặc biệt, giờ mở cửa) → chọn điểm phù hợp và liên hệ quán; khi biết điểm học mới đạt chuẩn thì qua `contribute.html` đóng góp vào hàng đợi `Pending`.
3. **Kiểm soát chất lượng nội dung:** Đóng góp mới từ `contribute.html` bắt buộc qua xác nhận mô hình + nội quy yên tĩnh; đánh giá có nhận xét chữ đi qua trạng thái `Pending`; đánh giá bị từ 3 lượt `Report` tự chuyển sang `Flagged`.

---

## 3. Cấu trúc dữ liệu cốt lõi & Đặc tả từng màn hình

### 3.1. Mô hình thực thể dữ liệu (chuẩn bị JSON cho Tuần 3)

#### Thực thể 1: `StudySpace` (Dữ liệu gốc Lớp 1 — `spaces.json`)

| Trường | Kiểu dữ liệu | Bắt buộc | Giá trị / Ví dụ mẫu |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Có | `"way-station-q10"` |
| `name` | `string` | Có | `"Way Station Hub — Cơ sở Q.10"` |
| `spaceModel` | `enum` | Có | `"study_hub"` \| `"library"` \| `"study_cafe"` |
| `district` | `string` | Có | `"Quận 10"` |
| `nearCampus` | `string` | Có | `"Cách ĐH Bách Khoa 600m"` |
| `address` | `string` | Có | `"268 Lý Thường Kiệt, P.14, Q.10"` |
| `googleMapsUrl` | `string (URL)` | Có | `"https://maps.google.com/?q=..."` |
| `openHours` | `string` | Có | `"07:30 – 22:30"` *(hoặc `"24/7"`)* |
| `openType` | `enum` | Có | `"regular"` \| `"late_night"` \| `"24h"` *(VD: `"24h"`)* |
| `contact` | `string` | Có | `"0909 123 456"` |
| `outletsLevel` | `enum` | Có | `"all_tables"` \| `"most_tables"` \| `"wall_only"` |
| `specialPerks` | `string[]` | Không | `["Free ChatGPT Plus", "Nước lọc miễn phí", "Gửi xe free"]` |
| `groupSupport` | `boolean` | Có | `true` (Có phòng/khu thảo luận tách biệt) |
| `groupCapacity` | `string` | Không | `"4–8 người"` |
| `quietPolicy` | `string` | Có | `"Tầng 2 cấm nói chuyện; tầng 1 phòng nhóm cách âm"` |
| `pricingPackages` | `Array<PricingRow>` | Có | `[{ package, priceVnd, packageNote }]` *(chỉ ghi đặc điểm riêng của gói)* |
| `peakHoursNote` | `string` | Không | `"14:00 – 17:30 & 18:30 – 21:00 (mùa thi)"` *(thông tin chung của quán)* |
| `minSessionPriceVnd` | `number` | Có | `45000` (`0` nếu miễn phí) |
| `surveyUpdatedAt` | `string (YYYY-MM)` | Có | `"2026-12"` |
| `status` | `enum` | Có | `"approved"` \| `"pending"` \| `"rejected"` |

#### Thực thể 2: `Review` (Dữ liệu cộng đồng Lớp 2)

| Trường | Kiểu dữ liệu | Bắt buộc | Ràng buộc / Ví dụ mẫu |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Có | `"rev-101"` |
| `spaceId` | `string` (FK) | Có | `"way-station-q10"` |
| `authorLabel` | `string` | Có | `"Minh Anh (SV Năm 2)"` |
| `studentEmail` | `string (email)` | Không (Backend) | `"anh.sv@hcmut.edu.vn"` (1 lượt/quán) |
| `scores` | `object` | Có | `{ outlets: 5, specialPerks: 5, value: 4 }` (`1..5`) |
| `objectiveTags` | `string[]` | Không | Tối đa 3 thẻ (`"Ổ cắm mọi bàn"`, `"Tách khu rõ ràng"`) |
| `comment` | `string` | Không | Tối đa 300 ký tự (`maxlength="300"`) |
| `reportCount` | `number` | Có | `0` (nếu `>= 3` chuyển `status` sang `"flagged"`) |
| `status` | `enum` | Có | `"pending"` \| `"approved"` \| `"flagged"` |
| `createdAt` | `string (ISO)` | Có | `"2026-12-10"` |

---

### 3.2. Đặc tả dữ liệu chi tiết cho từng màn hình

#### Màn hình 1: `index.html` — Trang chủ, Tìm kiếm & Bộ lọc (`P0`)
- **Trường thông tin hiển thị (trên mỗi thẻ `SpaceCard`):**
  - Nhãn mô hình (`spaceModel`), tên địa điểm (`name`), khu vực + khoảng cách trường + giờ mở cửa (`district`, `nearCampus`, `openHours`), 3 chip tiện ích (`outletsLevel`, `specialPerks[0]`, `groupSupport`), mức giá tóm tắt (`minSessionPriceVnd`), và badge trạng thái điểm (`avgScore` + `reviewCount` hoặc `"Chưa đủ đánh giá (< 3)"`).
- **Ô nhập liệu & Ràng buộc HTML5 (`<form>` tìm kiếm & lọc):**
  - `q` (`<input type="search">`, `maxlength="100"`): từ khóa tên quán, quận hoặc trường ĐH.
  - `model` (`<input type="radio">`): `all` | `study_hub` | `library` | `study_cafe`.
  - `openType` (`<input type="radio">`): `all` | `late_night` *(mở khuya sau 22h)* | `24h` *(mở cửa 24/7)*.
  - `hasGroupZone` / `hasAllOutlets` / `hasSpecialPerks` / `maxPrice50k` (`<input type="checkbox">`).
  - `sort` (`<select>`): `rating_desc` | `price_asc` | `survey_newest`.
- **Trạng thái dữ liệu:**
  - `Has Data`: Hiển thị lưới thẻ khớp bộ lọc (`Hiển thị N / Tổng số địa điểm khảo sát`).
  - `Card Cold-Start (< 3 reviews)`: Thẻ vẫn hiển thị bình thường với thông số Lớp 1, riêng badge điểm đổi sang màu cam đất `"Chưa đủ đánh giá (< 3)"`.
  - `No Filter Results`: Không có thẻ nào khớp → hiển thị hộp thông báo `"Không tìm thấy địa điểm phù hợp bộ lọc"` + nút `Đặt lại bộ lọc`.

#### Màn hình 2: `detail.html` — Chi tiết địa điểm & Đánh giá 3 tiêu chí (`P0`)
- **Trường thông tin hiển thị:**
  - *Lớp 1 (Khảo sát gốc):* Breadcrumb mô hình, nhãn `"Khảo sát thực tế — Cập nhật surveyUpdatedAt"`, ảnh `<figure>`, tên, địa chỉ, giờ mở cửa, liên hệ quán, nút `Lưu so sánh`, link `googleMapsUrl`, 3 thẻ thông số nhanh (`Ổ cắm điện`, `Dịch vụ đặc biệt` chung cho mọi gói, `Hỗ trợ học nhóm`), hộp `quietPolicy`, dòng ghi chú chung `peakHoursNote` + dịch vụ miễn phí chung, và bảng 3 cột `pricingPackages` (`Gói / Loại chỗ ngồi`, `Mức giá tham khảo`, `Đặc điểm & Lưu ý của gói`).
  - *Lớp 2 (Đánh giá cộng đồng):* 3 thanh `RatingBar` (`Ổ cắm điện`, `Dịch vụ đặc biệt`, `Giá hợp lý`), danh sách đánh giá đã `approved` (tác giả, điểm, nội dung, thẻ khách quan, nút `Báo cáo vi phạm`).
- **Ô nhập liệu & Ràng buộc HTML5 (`<form>` gửi đánh giá):**
  - `scoreOutlets` (`<select>`, `required`, `1..5`): Ổ cắm điện.
  - `scorePerks` (`<select>`, `required`, `1..5`): Dịch vụ đặc biệt.
  - `scoreValue` (`<select>`, `required`, `1..5`): Giá hợp lý.
  - `objectiveTags` (`<input type="checkbox">`, tối đa 3 thẻ).
  - `comment` (`<textarea>`, `maxlength="300"`): Nhận xét ngắn.
- **Trạng thái dữ liệu:**
  - `Approved (>= 3 reviews)`: Hiển thị đầy đủ 3 thanh điểm trung bình + danh sách bình luận.
  - `Empty / Cold-Start (< 3 reviews)`: Ẩn điểm trung bình sao, hiển thị hộp cam đất `"Chưa đủ đánh giá cộng đồng (< 3 lượt)"` + lời mời gửi đánh giá đầu tiên.
  - `Submitted (Pending)`: Thông báo sau khi bấm gửi: `"Đánh giá có nhận xét đã vào hàng đợi Pending để kiểm duyệt"`.
  - `Flagged (Report >= 3)`: Bình luận bị báo cáo tự động ẩn khỏi danh sách công khai.

#### Màn hình 3: `contribute.html` — Đóng góp địa điểm đạt chuẩn (`P0`)
- **Trường thông tin hiển thị:**
  - Hộp **Tiêu chí duyệt đầu vào** (nhắc rõ không tiếp nhận quán cà phê bán nước thông thường), 3 nhóm `<fieldset>` có nhãn `<legend>` rõ ràng, và ghi chú trạng thái sau khi gửi (`Pending`).
- **Ô nhập liệu & Ràng buộc HTML5 (`<form>`):**
  - `name` (`<input type="text">`, `required`, `minlength="3"`, `maxlength="120"`).
  - `spaceModel` (`<select>`, `required`): bắt buộc chọn `study_hub` | `library` | `study_cafe`.
  - `address` (`<input type="text">`, `required`, `minlength="8"`, `maxlength="200"`).
  - `googleMapsUrl` (`<input type="url">`, `placeholder="https://maps.google.com/..."`).
  - `openTime` & `closeTime` (`<input type="time">`, bắt buộc nếu không chọn mở 24/7).
  - `isOpen24h` (`<input type="checkbox">`, tùy chọn — đánh dấu địa điểm mở cửa 24/7).
  - `confirmQuietPolicy` (`<input type="checkbox">`, **`required`**): bắt buộc tick xác nhận địa điểm có nội quy giữ yên tĩnh / tách khu học riêng.
  - `pricingModel` (`<select>`, `required`) & `pricePerSession` (`<input type="number">`, `min="0"`, `step="1000"`).
  - `outletsLevel` (`<select>`, `required`), `specialPerks` (`<input type="text">`, `maxlength="150"`), `groupSupport` (`<select>`, `required`).
  - `contributorEmail` (`<input type="email">`, ưu tiên `.edu.vn`) & `peakNotes` (`<textarea>`, `maxlength="300"`).
- **Trạng thái dữ liệu:**
  - `Editing`: Người dùng đang điền form.
  - `Validation Error`: Trình duyệt highlight ô thiếu `required`, sai định dạng `url`/`email`/`number` hoặc chưa tick xác nhận nội quy yên tĩnh.
  - `Pending`: Form hợp lệ → ghi nhận vào hàng đợi chờ duyệt trước khi xuất hiện trên `index.html`.

#### Màn hình 4: `saved.html` — Danh sách đã lưu & So sánh nhanh (`P1`)
- **Trường thông tin hiển thị (`<table>` 8 cột):**
  - `Địa điểm` (`name`), `Mô hình không gian` (`spaceModel`), `Giá / buổi` (`minSessionPriceVnd`), `Ổ cắm điện` (`outletsLevel`), `Dịch vụ đặc biệt` (`specialPerks`), `Khu học nhóm` (`groupSupport` + `groupCapacity`), `Giờ mở cửa` (`openHours`), `Hành động` (`Xem` → `detail.html` | `Bỏ lưu`).
- **Ô nhập liệu / Tương tác:**
  - Nút `Bỏ lưu` trên từng hàng (xóa `spaceId` khỏi danh sách `localStorage` ở Tuần 3–4 nếu có JS) và liên kết `← Tiếp tục khám phá` (`index.html`).
- **Trạng thái dữ liệu:**
  - `Has Saved Items (1–5 địa điểm)`: Hiển thị bảng so sánh 8 cột.
  - `Empty State (0 địa điểm)`: Ẩn bảng, hiển thị khung nét đứt `"Bạn chưa lưu địa điểm học tập nào"` + nút CTA `Khám phá không gian học ngay →`.

---

## 4. Kế hoạch chuyển tiếp sang Tuần 3 (Phát triển tính năng & Demo bước đầu)

1. Tạo bộ file HTML5 ngữ nghĩa cho 3 trang `P0` (`index.html`, `detail.html`, `contribute.html`) + CSS áp dụng bảng màu `Warm Study & Forest Green` từ Figma (và làm `saved.html` nếu còn thời gian).
2. Chuẩn bị tệp dữ liệu mẫu tĩnh (8–12 địa điểm đạt chuẩn quanh cụm đại học theo đúng schema `StudySpace` + `Review`).
3. Gắn GitHub remote `origin` cho repo `PRJ1` và push code đúng hạn để demo bước đầu cùng mentor, ghi nhận lỗi/rào cản kỹ thuật.
