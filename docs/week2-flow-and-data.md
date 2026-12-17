# Báo cáo Tuần 2: Thiết kế luồng & Cấu trúc dữ liệu

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập chuyên biệt cho sinh viên (**StudySpot**) |
| **Thực hiện** | Cá nhân — **Hồ Đặng Đăng Dương** (MSSV: `26665281`) |
| **Giai đoạn** | Tuần 2: Thiết kế luồng & Dữ liệu |
| **Figma Layout (Desktop 1440px)** | [StudySpot — Week 2 Layout & UI](https://www.figma.com/design/lYm11OwNZLNXj7pkbcLMKZ) |
| **FigJam User Flow** | [StudySpot — Week 2 User Flow (End-to-End)](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7) |
| **FigJam Data Flow (DFD)** | [StudySpot — Data Flow Diagram (DFD Level 1)](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7) |

---

## 1. Tổng quan bố cục 4 màn hình & Design Tokens

### 1.1. Tóm tắt 4 màn hình trên Figma (`1440px`)

| Màn hình | Mức độ | Khu vực bố cục chính | Thẻ HTML5 trọng tâm |
| :--- | :---: | :--- | :--- |
| `index.html` | **P0** | Top spec bar, Navbar, Deep Pine Hero + thanh tìm kiếm, khối bộ lọc (3 mô hình không gian + thời gian hoạt động mở khuya/24/7 + 4 tiện ích/nhu cầu), lưới 6 thẻ `SpaceCard` (3×2, chuỗi nhiều chi nhánh gộp 1 thẻ kèm số cơ sở), Footer. | `<header>`, `<nav>`, `<main>`, `<form>`, `<section>`, `<article>`, `<footer>` |
| `detail.html` | **P0** | Breadcrumb, khối chọn cơ sở (`BranchSelectorSection` `<nav>` khi chuỗi có > 1 chi nhánh), khối tổng quan thông số khảo sát (`<figure>` + thông tin khảo sát gốc + Google Maps), 3 thẻ thông số nhanh, hộp nội quy yên tĩnh, bảng mô hình tính phí & giờ đông (`<table>`), và khối liên kết **Website chính thức của quán** (mở tab mới). | `<nav>`, `<figure>`, `<table>`, `<section>`, `<a target="_blank">` |
| `contribute.html` | **P0** | Tiêu đề, hộp tiêu chí duyệt đầu vào (loại quán cà phê thường), form 3 `<fieldset>` (thông tin cơ bản & 3 mô hình + link website/Fanpage quán, xác nhận nội quy yên tĩnh + giá/tiện ích/dịch vụ đặc biệt, email SV & ghi chú giờ cao điểm). | `<form>`, `<fieldset>`, `<legend>`, `<select>`, `<input type="checkbox/url/time/number/email">`, `required`, `min`, `max`, `maxlength` |
| `saved.html` | **P1** | Thanh tiêu đề + nút quay lại `index.html`, bảng so sánh 8 cột cho các địa điểm đã lưu, và thẻ minh họa Trạng thái rỗng (`Empty State`). | `<table>`, `<thead>`, `<tbody>`, `<section>` |

### 1.2. Bảng màu Design Tokens (`Warm Study & Forest Green`)

| Nhóm | Token | Mã Hex | Vai trò áp dụng ở Tuần 3–4 |
| :--- | :--- | :---: | :--- |
| **Nền** | `bg/page` · `bg/surface` · `bg/subtle` | `#EAECE6` · `#FFFFFF` · `#E6E3DB` | Nền trang xám rêu dịu, bề mặt thẻ nổi trắng, nền phụ ô ảnh/thead |
| **Chủ đạo** | `brand/navy` · `brand/primary` · `brand/green` | `#154234` · `#1B5E4A` · `#246A4D` | Hero trầm, nút CTA chính, badge khảo sát thực tế, nút truy cập website quán |
| **Điểm nhấn** | `brand/amber` · `bg/amber-soft` | `#C2652E` · `#FDF3E7` | Giá tham khảo, hộp tiêu chí duyệt đầu vào trên `contribute.html` |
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

    subgraph detailFlow ["2. Chi tiết & Website quán (detail.html)"]
        detailPage["Trang chi tiết (Khảo sát, nội quy & bảng giá)"]
        switchBranch["Chọn / chuyển đổi cơ sở (nếu nhiều chi nhánh)"]
        visitWebsite(["Truy cập Website chính thức (tab mới)"])
        visitMaps(["Mở vị trí trên Google Maps"])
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
    spaceList -->|"Xem chi tiết"| detailPage
    detailPage <-->|"Đổi cơ sở (nếu có)"| switchBranch
    detailPage -->|"Mở website quán"| visitWebsite
    detailPage -->|"Mở Google Maps"| visitMaps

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
1. **Minh Anh (Tự học / Ôn thi):** Truy cập `index.html` → lọc theo mô hình (`Study Hub` / `Thư viện` / `Study Cafe tách khu`) + `Nhiều ổ cắm` + `Giá ≤ 50k/buổi` → mở `detail.html`, chọn cơ sở phù hợp (nếu là chuỗi nhiều chi nhánh như Way Station Hub), kiểm tra thông số khảo sát (giá buổi, khung giờ thường đông, nội quy, ổ cắm, dịch vụ đặc biệt) → bấm `Truy cập website quán` (mở tab mới) để xem thông tin/ưu đãi mới nhất hoặc bấm `Lưu`.
2. **Quốc Bảo (Nhóm trưởng đồ án 4–6 người):** Lọc `Khu học nhóm tách biệt` trên `index.html` → bấm `Lưu` 2–3 điểm → vào `saved.html` so sánh nhanh 8 cột (giá nhóm, ổ cắm, dịch vụ đặc biệt, giờ mở cửa) → chọn điểm phù hợp và liên hệ quán; khi biết điểm học mới đạt chuẩn thì qua `contribute.html` đóng góp vào hàng đợi `Pending`.
3. **Kiểm soát chất lượng nội dung:** Đóng góp mới từ `contribute.html` bắt buộc qua xác nhận mô hình + nội quy yên tĩnh và đi qua hàng đợi `Pending` trước khi hiển thị công khai trên `index.html`.

---

## 3. Cấu trúc dữ liệu cốt lõi & Đặc tả từng màn hình

### 3.1. Mô hình thực thể dữ liệu (chuẩn bị JSON cho Tuần 3)

#### Thực thể `StudySpace` (Dữ liệu khảo sát chuẩn hóa — `spaces.json`)

| Trường | Kiểu dữ liệu | Bắt buộc | Giá trị / Ví dụ mẫu |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Có | `"way-station-hub"` |
| `name` | `string` | Có | `"Way Station Hub"` |
| `spaceModel` | `enum` | Có | `"study_hub"` \| `"library"` \| `"study_cafe"` |
| `websiteUrl` | `string (URL)` | Không | `"https://waystationhub.vn"` |
| `specialPerks` | `string[]` | Không | `["Free ChatGPT Plus", "Nước lọc miễn phí", "Gửi xe free"]` |
| `quietPolicy` | `string` | Có | `"Tầng 2 cấm nói chuyện; tầng 1 phòng nhóm cách âm"` |
| `pricingPackages` | `Array<PricingRow>` | Có | `[{ package, priceVnd, packageNote }]` *(chỉ ghi đặc điểm riêng của gói)* |
| `peakHoursNote` | `string` | Không | `"14:00 – 17:30 & 18:30 – 21:00 (mùa thi)"` *(thông tin chung của quán)* |
| `minSessionPriceVnd` | `number` | Có | `45000` (`0` nếu miễn phí) |
| `branches` | `Array<Branch>` | Có | Danh sách `1..N` cơ sở thuộc thương hiệu (`branches.length > 1` hiện thanh chọn cơ sở) |
| `surveyUpdatedAt` | `string (YYYY-MM)` | Có | `"2026-12"` |
| `status` | `enum` | Có | `"approved"` \| `"pending"` \| `"rejected"` |

##### Cấu trúc con `Branch` (trong `StudySpace.branches`)

| Trường | Kiểu dữ liệu | Bắt buộc | Giá trị / Ví dụ mẫu |
| :--- | :--- | :---: | :--- |
| `branchId` | `string` | Có | `"q10"` *(hoặc `"binh-thanh"`, `"thu-duc"`)* |
| `branchName` | `string` | Có | `"Cơ sở Quận 10"` |
| `district` | `string` | Có | `"Quận 10"` |
| `nearCampus` | `string` | Có | `"Cách ĐH Bách Khoa 600m"` |
| `address` | `string` | Có | `"268 Lý Thường Kiệt, P.14, Q.10"` |
| `googleMapsUrl` | `string (URL)` | Có | `"https://maps.google.com/?q=..."` |
| `openHours` | `string` | Có | `"07:30 – 22:30"` *(hoặc `"24/7"`)* |
| `openType` | `enum` | Có | `"regular"` \| `"late_night"` \| `"24h"` *(VD: `"24h"`)* |
| `contact` | `string` | Có | `"0909 123 456"` |
| `outletsLevel` | `enum` | Có | `"all_tables"` \| `"most_tables"` \| `"wall_only"` |
| `groupSupport` | `boolean` | Có | `true` (Có phòng/khu thảo luận tách biệt) |
| `groupCapacity` | `string` | Không | `"4–8 người"` |

---

### 3.2. Đặc tả dữ liệu chi tiết cho từng màn hình

#### Màn hình 1: `index.html` — Trang chủ, Tìm kiếm & Bộ lọc (`P0`)
- **Trường thông tin hiển thị (trên mỗi thẻ `SpaceCard`):**
  - Nhãn mô hình (`spaceModel`), tên địa điểm (`name`), khu vực + khoảng cách trường + giờ mở cửa (`branches[].district`, `nearCampus`, `openHours` — nếu chuỗi có nhiều chi nhánh thì gộp thành **1 thẻ thương hiệu** hiển thị số cơ sở & danh sách quận, VD: `"3 cơ sở (Q.10 · Bình Thạnh · Thủ Đức) · 07:30–24/7"`), 3 chip tiện ích (`outletsLevel`, `specialPerks[0]`, `groupSupport`), mức giá tóm tắt (`minSessionPriceVnd`), và badge trạng thái khảo sát / giờ hoạt động (`surveyUpdatedAt` / `openType`, VD: `"3 cơ sở · ✓ 12/2026"` hoặc `"✓ Khảo sát 12/2026"`).
- **Ô nhập liệu & Ràng buộc HTML5 (`<form>` tìm kiếm & lọc):**
  - `q` (`<input type="search">`, `maxlength="100"`): từ khóa tên quán, quận hoặc trường ĐH.
  - `model` (`<input type="radio">`): `all` | `study_hub` | `library` | `study_cafe`.
  - `openType` (`<input type="radio">`): `all` | `late_night` *(mở khuya sau 22h)* | `24h` *(mở cửa 24/7)*.
  - `hasGroupZone` / `hasAllOutlets` / `hasSpecialPerks` / `maxPrice50k` (`<input type="checkbox">`).
  - `sort` (`<select>`): `price_asc` | `survey_newest` | `open_late`.
- **Trạng thái dữ liệu:**
  - `Has Data`: Hiển thị lưới thẻ khớp bộ lọc (`Hiển thị N / Tổng số địa điểm khảo sát`).
  - `No Filter Results`: Không có thẻ nào khớp → hiển thị hộp thông báo `"Không tìm thấy địa điểm phù hợp bộ lọc"` + nút `Đặt lại bộ lọc`.

#### Màn hình 2: `detail.html` — Chi tiết địa điểm, Chọn cơ sở & Website quán (`P0`)
- **Trường thông tin hiển thị:**
  - *Khối chọn cơ sở (`BranchSelectorSection`, `<nav aria-label="Chọn cơ sở">` — đặt ngay dưới Breadcrumb):* Hiển thị danh sách thẻ cơ sở (`branchName`, nhãn trạng thái `Đang xem` / `Mở 24/7` / `Mở khuya`, `address`, `nearCampus`, `openHours`, `groupCapacity`) để sinh viên chuyển cơ sở trực tiếp qua `?branch=...` hoặc liên kết neo (HTML-first) mà không phải quay lại trang tìm kiếm.
  - *Khối thông số khảo sát:* Breadcrumb mô hình + tên thương hiệu + tên cơ sở đang chọn, nhãn `"Thông số khảo sát thực tế bởi StudySpot (Cập nhật surveyUpdatedAt)"`, ảnh `<figure>`, tên, địa chỉ, giờ mở cửa, liên hệ của cơ sở đang chọn, nút `Lưu so sánh`, link `googleMapsUrl`, 3 thẻ thông số nhanh (`Ổ cắm điện`, `Dịch vụ đặc biệt` chung cho mọi gói, `Hỗ trợ học nhóm`), hộp `quietPolicy`, dòng ghi chú chung `peakHoursNote` + dịch vụ miễn phí chung, và bảng 3 cột `pricingPackages` (`Gói / Loại chỗ ngồi`, `Mức giá tham khảo`, `Đặc điểm & Lưu ý của gói`).
  - *Khối Website chính thức của quán (`OfficialWebsiteSection`):* Nhãn `"Kênh thông tin chính thức"`, tiêu đề `"Website chính thức của <Tên quán>"`, mô tả ngắn hướng dẫn xem bảng giá/ưu đãi/lịch mở cửa mới nhất, hiển thị URL `websiteUrl` và nút CTA `"Truy cập website quán ↗"` (`<a href="..." target="_blank" rel="noopener noreferrer">`).
- **Tương tác chính:**
  - Không có biểu mẫu đánh giá nội bộ (tránh dữ liệu lỗi thời và spam); tương tác chính là chọn/chuyển đổi cơ sở (nếu có nhiều chi nhánh), nút `Lưu vào danh sách so sánh` và liên kết ngoài tới Website quán / Google Maps.
- **Trạng thái dữ liệu:**
  - `Multi-Branch (branches.length > 1)`: Hiển thị đầy đủ `BranchSelectorSection` ngay trên `OverviewCard`, làm nổi bật cơ sở đang xem.
  - `Single Location (branches.length === 1)`: Ẩn `BranchSelectorSection` để giữ giao diện gọn cho địa điểm chỉ có 1 cơ sở duy nhất.
  - `Has Official Website`: Hiển thị đầy đủ URL `websiteUrl` và nút `"Truy cập website quán ↗"` mở trong tab mới.
  - `Fallback (Chưa có website riêng)`: Nếu `websiteUrl` trống (ví dụ thư viện/quán nhỏ chỉ có trang thông tin hoặc Maps), hiển thị liên kết Fanpage/cổng thông tin hoặc nút chuyển sang `googleMapsUrl`.

#### Màn hình 3: `contribute.html` — Đóng góp địa điểm đạt chuẩn (`P0`)
- **Trường thông tin hiển thị:**
  - Hộp **Tiêu chí duyệt đầu vào** (nhắc rõ không tiếp nhận quán cà phê bán nước thông thường), 3 nhóm `<fieldset>` có nhãn `<legend>` rõ ràng, và ghi chú trạng thái sau khi gửi (`Pending`).
- **Ô nhập liệu & Ràng buộc HTML5 (`<form>`):**
  - `name` (`<input type="text">`, `required`, `minlength="3"`, `maxlength="120"`).
  - `spaceModel` (`<select>`, `required`): bắt buộc chọn `study_hub` | `library` | `study_cafe`.
  - `address` (`<input type="text">`, `required`, `minlength="8"`, `maxlength="200"`).
  - `googleMapsUrl` (`<input type="url">`, `placeholder="https://maps.google.com/..."`).
  - `websiteUrl` (`<input type="url">`, tùy chọn, `placeholder="https://waystationhub.vn hoặc https://facebook.com/..."`).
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

### 3.3. Sơ đồ luồng dữ liệu (Data Flow Diagram — DFD Level 1)

> Bản đồ tương tác trực quan lưu cùng board trên FigJam: **[StudySpot — Data Flow Diagram (DFD Level 1)](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7)**

```mermaid
flowchart LR
    student(["Sinh viên"])
    admin(["Quản trị / Khảo sát viên"])
    extLinks(["Website quán & Google Maps"])

    subgraph frontendGroup ["Giao diện Frontend (HTML5 + JS tĩnh)"]
        p1Explore["P1. Tìm kiếm & Lọc (index.html)"]
        p2Detail["P2. Chi tiết & Chọn cơ sở (detail.html)"]
        p3Contribute["P3. Đóng góp & Validate (contribute.html)"]
        p4Saved["P4. Đã lưu & So sánh 8 cột (saved.html)"]
    end

    subgraph storageGroup ["Kho dữ liệu (Data Stores)"]
        d1Spaces[("D1. spaces.json (StudySpace + branches, Approved)")]
        d2LocalStorage[("D2. localStorage (savedSpaceIds)")]
        d3Pending[("D3. Hàng đợi Pending (Chờ duyệt)")]
    end

    subgraph moderationGroup ["Khảo sát & Kiểm duyệt"]
        p5Moderation["P5. Xác minh 3 mô hình & Cập nhật dữ liệu"]
    end

    student -->|"Từ khóa, mô hình, giờ mở, tiện ích"| p1Explore
    p1Explore -->|"Danh sách SpaceCard hoặc Empty State"| student
    p1Explore -->|"Query ?id=spaceId"| p2Detail
    p1Explore -->|"Thêm / bỏ spaceId"| d2LocalStorage

    student -->|"Chọn / đổi cơ sở (?branch=...)"| p2Detail
    p2Detail -->|"Thông số khảo sát, bảng giá, nội quy"| student
    p2Detail -->|"Lưu / bỏ lưu spaceId"| d2LocalStorage
    p2Detail -->|"Mở tab mới (websiteUrl / googleMapsUrl)"| extLinks

    student -->|"Form 3 fieldset + xác nhận nội quy"| p3Contribute
    p3Contribute -->|"Lỗi HTML5 validation hoặc trạng thái Pending"| student
    p3Contribute -->|"Bản ghi đề xuất (status: pending)"| d3Pending

    student -->|"Mở danh sách đã lưu / bấm Bỏ lưu"| p4Saved
    p4Saved -->|"Bảng so sánh 8 cột hoặc Empty State"| student
    p4Saved -->|"Xóa spaceId"| d2LocalStorage
    p4Saved -->|"Xem chi tiết (?id=spaceId)"| p2Detail

    d1Spaces -->|"Danh sách StudySpace đã duyệt"| p1Explore
    d1Spaces -->|"Chi tiết thương hiệu, branches và bảng giá"| p2Detail
    d1Spaces -->|"Thông số đối chiếu 8 cột"| p4Saved
    d2LocalStorage -->|"savedSpaceIds"| p1Explore
    d2LocalStorage -->|"savedSpaceIds"| p2Detail
    d2LocalStorage -->|"savedSpaceIds"| p4Saved

    d3Pending -->|"Đề xuất chờ xác minh"| p5Moderation
    admin -->|"Khảo sát gốc 8-12 điểm & rà soát giá"| p5Moderation
    p5Moderation -->|"Đạt chuẩn (status: approved)"| d1Spaces
    p5Moderation -->|"Không đạt (status: rejected)"| admin

    style frontendGroup fill:#EEF5F0,stroke:#1B5E4A,stroke-width:2px
    style storageGroup fill:#FDF3E7,stroke:#C2652E,stroke-width:2px
    style moderationGroup fill:#F3F4F6,stroke:#57534E,stroke-width:2px
```

#### Bảng đặc tả 5 tiến trình & 3 kho dữ liệu

| Tiến trình / Kho | Đầu vào (Input) | Xử lý chính | Đầu ra & Kho dữ liệu (Output / Store) |
| :--- | :--- | :--- | :--- |
| **`P1` (`index.html`)** | Từ khóa `q`, bộ lọc `model` / `openType` / tiện ích, `sort`; danh sách từ `D1` & `D2` | Lọc/sắp xếp địa điểm `approved`, gộp chuỗi nhiều cơ sở thành 1 thẻ `SpaceCard` | Danh sách `SpaceCard` hoặc `Empty State` → Sinh viên; truyền `?id=spaceId` → `P2`; ghi `savedSpaceIds` → `D2` |
| **`P2` (`detail.html`)** | `?id=spaceId`, lựa chọn cơ sở `?branch=...`, dữ liệu `StudySpace + branches` từ `D1`, `D2` | Hiển thị `BranchSelectorSection` (khi `branches.length > 1`), thông số khảo sát, `quietPolicy`, bảng 3 cột `pricingPackages` | Thông tin chi tiết → Sinh viên; cập nhật `savedSpaceIds` → `D2`; mở tab mới tới Website quán / Google Maps |
| **`P3` (`contribute.html`)** | Dữ liệu form 3 `<fieldset>` + checkbox `confirmQuietPolicy` từ Sinh viên | Kiểm tra ràng buộc HTML5 (`required`, `url`, `time`, `number`, `email`) và xác nhận nội quy | Báo lỗi nhập lại hoặc xác nhận `Pending` → Sinh viên; tạo bản ghi `status: pending` → `D3` |
| **`P4` (`saved.html` - P1)** | Lệnh mở trang / bấm `Bỏ lưu` từ Sinh viên; `savedSpaceIds` (`D2`) và thông số từ `D1` | Đối chiếu mã đã lưu với dữ liệu khảo sát; kiểm tra trạng thái rỗng (`0` mục) | Bảng so sánh 8 cột hoặc `Empty State` → Sinh viên; xóa `spaceId` → `D2`; mở `?id=spaceId` → `P2` |
| **`P5` (Khảo sát & Kiểm duyệt)** | Bản ghi chờ duyệt từ `D3`; dữ liệu khảo sát gốc 8–12 điểm & rà soát giá từ Quản trị / Khảo sát viên | Xác minh thuộc 3 mô hình chuẩn (`study_hub` / `library` / `study_cafe`), loại quán cà phê thường, chuẩn hóa `branches` | Đạt chuẩn (`status: approved`) → ghi vào `D1` (`spaces.json`); không đạt (`status: rejected`) → phản hồi Quản trị |

> **Giới hạn kỹ thuật Tuần 3 (Static Frontend):** `D1 (spaces.json)` là tệp dữ liệu tĩnh đọc phía client, `D2 (localStorage)` lưu danh sách `savedSpaceIds` trên trình duyệt không cần đăng nhập, và `D3 (Hàng đợi Pending)` ở phạm vi bài tập tĩnh Tuần 3 được mô phỏng qua HTML5 validation + màn hình xác nhận (chưa triển khai backend/DB thật).

---

## 4. Tổng hợp các điều chỉnh thiết kế theo góp ý của Mentor (Tuần 2)

| Hạng mục điều chỉnh | Phản hồi / Vấn đề thực tế | Giải pháp đã cập nhật trên Figma, FigJam & Tài liệu |
| :--- | :--- | :--- |
| **1. Thay thế tiêu chí thừa bằng Dịch vụ đặc biệt** | Độ yên tĩnh và Wi-Fi ổn định đã là tiêu chuẩn mặc định của 3 mô hình chọn lọc; không cần chấm/lọc trùng lặp. | Loại bỏ đánh giá/lọc *Độ yên tĩnh* và *Wi-Fi*; thay bằng **Dịch vụ đặc biệt** (`Free ChatGPT`, nước lọc miễn phí, mượn màn hình phụ, gửi xe...) trên bộ lọc và thẻ địa điểm. |
| **2. Tách dịch vụ chung & giờ cao điểm khỏi bảng giá** | Ghi lặp lại nước lọc hay khung giờ đông ở từng dòng gói giá gây dư thừa dữ liệu. | Chuyển `specialPerks` và `peakHoursNote` thành thông tin chung cấp địa điểm phía trên bảng 3 cột `pricingPackages`; mỗi hàng chỉ mô tả đặc điểm riêng của từng gói. |
| **3. Bộ lọc Thời gian hoạt động (Mở khuya / 24/7)** | Sinh viên ôn thi khuya hoặc chạy đồ án xuyên đêm cần lọc riêng quán mở sau 22h hoặc 24/7. | Thêm hàng bộ lọc `Thời gian hoạt động` (`Tất cả` · `Mở khuya (sau 22h)` · `Mở cửa 24/7`) trên `index.html`, trường `openType` trong schema và checkbox `24/7` trên `contribute.html`. |
| **4. Bỏ đánh giá cộng đồng nội bộ → Link Website quán** | Đánh giá tự tạo ít dữ liệu dễ lỗi thời hoặc bị spam; khi quán đổi giá cần đối chiếu nguồn chính thức. | Bỏ toàn bộ phần đánh giá 3 tiêu chí; thay bằng khối **Website chính thức của quán** (`websiteUrl`, `target="_blank"`) + Google Maps. Xử lý lệch giá theo **3 lớp**: *(1) Ghi rõ "Giá tham khảo" + tháng khảo sát* → *(2) Dẫn link website chính thức* → *(3) Báo cập nhật qua `contribute.html` (duyệt `Pending`) kết hợp rà soát định kỳ 8–12 điểm*. |
| **5. Hỗ trợ chuỗi nhiều chi nhánh** | Chuỗi có nhiều cơ sở (như Way Station Hub) sẽ làm loãng danh sách tìm kiếm nếu tách từng thẻ rời. | Gộp thành **1 thẻ thương hiệu** trên `index.html`; thêm khối **Chọn cơ sở (`BranchSelectorSection` `<nav>`)** ngay đầu `detail.html` cùng schema `StudySpace.branches`. **Quy tắc mở rộng theo ngưỡng:** `1` cơ sở → ẩn khối; `2–6` → thẻ chọn nhanh; `7–12` → thêm lọc theo quận; `> 12` → thêm ô tìm kiếm cơ sở / `<select><optgroup>`. |

---

## 5. Kế hoạch chuyển tiếp sang Tuần 3 (Phát triển tính năng & Demo bước đầu)

1. Tạo bộ file HTML5 ngữ nghĩa cho 3 trang `P0` (`index.html`, `detail.html`, `contribute.html`) + CSS áp dụng bảng màu `Warm Study & Forest Green` từ Figma (và làm `saved.html` nếu còn thời gian).
2. Chuẩn bị tệp dữ liệu mẫu tĩnh (8–12 địa điểm đạt chuẩn quanh cụm đại học theo đúng schema `StudySpace` + `Branch`).
3. Gắn GitHub remote `origin` cho repo `PRJ1` và push code đúng hạn để demo bước đầu cùng mentor, ghi nhận lỗi/rào cản kỹ thuật.
