# StudySpot — Đề tài 12: Không gian học tập cho sinh viên

Website **tra cứu và đối chiếu** các **không gian học tập chuyên biệt** (Study Hub mua thời gian, Thư viện, Study Cafe tách khu yên tĩnh) dành cho sinh viên đô thị — thực hiện dưới dạng bài tập Web Frontend (HTML-first) cá nhân.

## Vấn đề & Tính khả thi

- **Bối cảnh:** Hơn 65% sinh viên đô thị gặp khó khăn tìm nơi học vừa yên tĩnh, đủ ổ cắm/Wi-Fi, vừa hợp ngân sách (đặc biệt vào mùa thi và chạy đồ án).
- **Tránh tác dụng ngược & đảm bảo khả thi:** Loại bỏ quán cà phê bán nước thông thường (chỉ tạm vắng nên dễ bị ồn khi đông người), chỉ tuyển chọn không gian có **mô hình & nội quy giữ yên tĩnh bền vững**; tự khảo sát **8–12 điểm đạt chuẩn** quy mô quận/cụm đại học làm dữ liệu gốc, kết hợp hàng đợi duyệt `Pending` cho địa điểm đóng góp mới và liên kết trực tiếp đến website chính thức của quán cùng Google Maps để tra cứu thông tin cập nhật.

## Tính năng cốt lõi (MVP — HTML-first)

- **`index.html` (`P0`):** Trang chủ, thanh tìm kiếm & bộ lọc theo mô hình không gian, thời gian hoạt động (mở khuya / 24/7), khu học nhóm tách biệt, ổ cắm, dịch vụ đặc biệt (nước lọc, gửi xe, mượn đèn/bảng trắng...), mức giá và danh sách 8 điểm học có thật tại TP.HCM (gộp chuỗi nhiều chi nhánh thành 1 thẻ kèm số cơ sở).
- **`detail.html` (`P0`):** Chi tiết địa điểm (**khối chọn cơ sở** khi chuỗi có nhiều chi nhánh, thông số khảo sát thực tế + nội quy yên tĩnh + dịch vụ đặc biệt), bảng giá theo mô hình tính phí (giờ/gói/miễn phí) & khung giờ thường đông, **đường dẫn trực tiếp đến website chính thức của quán** (`target="_blank"`) và link Google Maps tham khảo.
- **`contribute.html` (`P0`):** Biểu mẫu đóng góp địa điểm đạt chuẩn mới (bắt buộc chọn mô hình & xác nhận có nội quy yên tĩnh, khai báo website quán và dịch vụ đặc biệt) với HTML5 validation (`url`, `time`, `number`, `email`, `required`, `min`, `max`).
- **`saved.html` (`P1`):** Trang danh sách địa điểm đã lưu (`localStorage`) và bảng so sánh nhanh 8 cột kèm trạng thái rỗng.
- **`login.html` (`Mở rộng Tuần 4`):** Cổng **Đăng nhập & Đăng ký** bắt buộc trước khi vào StudySpot cho 3 vai trò (**Sinh viên**, **Mod**, **Admin**), kiểm tra mật khẩu/trùng email, chặn Mod bị tạm khóa và điều hướng an toàn.
- **`admin.html` (`Mở rộng Tuần 4`):** Cổng Quản trị & Kiểm duyệt phân quyền **Admin / Mod** (duyệt/từ chối `Pending`, sửa giá/giờ mở cửa/website, thêm/xóa địa điểm, quản lý tài khoản Mod; không còn nút đổi vai trò trực tiếp).

> Chi tiết phân tích bài toán, User Persona, tiêu chí tuyển chọn mô hình, kiểm soát chất lượng đóng góp và bảng phân công xem tại:
> - **Tuần 1:** [docs/week1-product-definition.md](docs/week1-product-definition.md)
> - **Tuần 2 (User Flow, Data Flow & Đặc tả dữ liệu):** [docs/week2-flow-and-data.md](docs/week2-flow-and-data.md) · [Figma Layout](https://www.figma.com/design/lYm11OwNZLNXj7pkbcLMKZ) · [FigJam User Flow & Data Flow](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7)
> - **Tuần 3 (Nhật ký lỗi & rào cản kỹ thuật):** [docs/week3-issues-log.md](docs/week3-issues-log.md)
> - **Tuần 4 (Báo cáo kiểm thử & kịch bản demo):** [docs/week4-qa-report.md](docs/week4-qa-report.md)

## Lộ trình 4 tuần

- **Tuần 1 — Khởi động & Định hình sản phẩm *(Đã hoàn thành)*:** Chốt đề tài theo mô hình không gian học tập khả thi, phân tích bài toán, User Persona, tính năng cốt lõi và khởi tạo Git repo.
- **Tuần 2 — Thiết kế luồng & Dữ liệu *(Đã hoàn thành)*:** Phác thảo giao diện 4 trang trên Figma, vẽ luồng người dùng hoàn chỉnh trên FigJam và đặc tả cấu trúc dữ liệu từng màn hình (gồm trạng thái `Empty / Pending / Approved`).
- **Tuần 3 — Phát triển tính năng & Demo bước đầu *(Đã hoàn thành)*:** Hoàn thiện 4 trang HTML5 + CSS3 thuần, ghi nhận lỗi/rào cản kỹ thuật và đẩy mã nguồn lên GitHub.
- **Tuần 4 — Tích hợp, Kiểm thử & Hoàn thiện *(Đã hoàn thành)*:** Tích hợp JavaScript thuần cho cả 6 trang (`index.html`, `detail.html`, `contribute.html`, `saved.html`, `login.html`, `admin.html`), xử lý `B01`–`B04`, viết kiểm thử tự động và báo cáo QA.

## Cấu trúc thư mục (Tuần 4)

```text
PRJ1/
├── .gitignore
├── README.md
├── index.html
├── detail.html
├── contribute.html
├── saved.html
├── login.html
├── admin.html
├── assets/
│   └── img/
│       ├── chidori-coffee-in-bed.jpg
│       ├── library.svg
│       ├── nha-nam-books-coffee.jpg
│       ├── study-cafe.svg
│       ├── study-hub.svg
│       ├── the-workstation-coffee.jpg
│       ├── think-in-a-box.jpg
│       ├── three-oclock-24h.jpg
│       ├── thu-vien-khth-tphcm.jpg
│       ├── thu-vien-trung-tam-dhqg.jpg
│       └── ways-station-hub.jpg
├── css/
│   └── styles.css
├── data/
│   └── spaces.json
├── js/
│   ├── spaces-data.js
│   ├── store.js
│   ├── index-sync.js
│   ├── detail.js
│   ├── contribute.js
│   ├── saved.js
│   ├── login.js
│   └── admin.js
├── docs/
│   ├── Bao-cao-Tuan-1-StudySpot.docx
│   ├── Bao-cao-Tuan-2-StudySpot.docx
│   ├── week1-product-definition.md
│   ├── week2-flow-and-data.md
│   ├── week3-issues-log.md
│   └── week4-qa-report.md
└── tests/
    └── verify-data.mjs
```

## Cách chạy thử

- Mở **`login.html`** (hoặc mở `index.html`, hệ thống tự chuyển về `login.html` nếu chưa đăng nhập):
  - **Sinh viên demo:** `sinhvien@student.edu.vn` / `sv1234` (hoặc chuyển tab **Đăng ký** để tạo tài khoản mới) → vào `index.html`, tự động ẩn mục `Quản trị`.
  - **Mod demo:** `minhanh.mod@studyspot.edu.vn` / `mod123` → duyệt/từ chối `Pending`, sửa giá/giờ và xóa địa điểm đã đóng cửa.
  - **Admin demo:** `admin@studyspot.edu.vn` / `admin123` → toàn quyền (gồm thêm mới trực tiếp, khôi phục bản ghi, quản lý Mod).
  - **`index.html`:** Tìm kiếm tiếng Việt không dấu, lọc theo mô hình/giờ mở cửa/tiện ích, sắp xếp và lưu/bỏ lưu địa điểm.
  - **`detail.html?id=...`:** Xem chi tiết đúng từng quán trong 8 địa điểm có thật tại TP.HCM (`Ways Station Hub`, `Thư viện Khoa học Tổng hợp TP.HCM`, `Thư viện Trung tâm ĐHQG-HCM`, `Think in a Box`, `Chidori — Coffee in Bed & Study Box`, `The Workstation Coffee`, `Three O'Clock (24/7)`, `Nhã Nam Books N' Coffee`), đổi cơ sở mượt và mở website chính thức / Google Maps.
  - **`contribute.html`:** Gửi đề xuất mới vào hàng đợi `Pending` (HTML5 validation + tự khóa giờ khi chọn 24/7).
  - **`saved.html`:** Đối chiếu bảng so sánh 8 cột từ `localStorage` và bỏ lưu động.
  - **`admin.html`:** Chỉ cho phép **Admin / Mod** truy cập; tài khoản Sinh viên bị chuyển về `index.html`.
- Chạy `node tests/verify-data.mjs` để chạy toàn bộ kiểm thử tự động về dữ liệu, đăng nhập/phân quyền RBAC, tìm kiếm/lọc, `localStorage` và cấu trúc 6 trang HTML.

## Nguồn dữ liệu & Hình ảnh

- Bộ dữ liệu `data/spaces.json` (và bản mirror `js/spaces-data.js`) gồm **8 không gian học tập có thật tại TP.HCM** phủ đủ 3 mô hình (`study_hub`, `library`, `study_cafe`). Giá và giờ mở cửa có thể thay đổi theo từng thời điểm — xem trực tiếp trên website chính thức hoặc Google Maps của từng cơ sở.
- **`assets/img/thu-vien-khth-tphcm.jpg`:** Ảnh thật từ Wikimedia Commons (`File:Thư viện Khoa học Tổng hợp TP Hồ Chí Minh.jpg`), tác giả **Bùi Thụy Đào Nguyên**, giấy phép **CC BY-SA 3.0**.
- **7 file `.jpg` còn lại** (`ways-station-hub.jpg`, `thu-vien-trung-tam-dhqg.jpg`, `think-in-a-box.jpg`, `chidori-coffee-in-bed.jpg`, `the-workstation-coffee.jpg`, `three-oclock-24h.jpg`, `nha-nam-books-coffee.jpg`) là **ảnh nội thất minh họa** (chuẩn `960×540` 16:9, không cào từ Google Maps) để thuận tiện thay thế bằng ảnh tự chụp thực tế khi khảo sát.

## Quy ước Git & Thực hiện

- **Thực hiện:** Cá nhân (`Hồ Đặng Đăng Dương - 26665281`).
- **Nhánh chính:** `main` (tách nhánh `docs/*`, `feat/*`, `fix/*` cho các đầu việc mới).
- **Commit convention:** Conventional Commits (`docs:`, `feat:`, `fix:`, `chore:`).
