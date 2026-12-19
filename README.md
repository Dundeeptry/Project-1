# StudySpot — Đề tài 12: Không gian học tập cho sinh viên

Website **tra cứu và đối chiếu** các **không gian học tập chuyên biệt** (Study Hub mua thời gian, Thư viện, Study Cafe tách khu yên tĩnh) dành cho sinh viên đô thị — thực hiện dưới dạng bài tập Web Frontend (HTML-first) cá nhân.

## Vấn đề & Tính khả thi

- **Bối cảnh:** Hơn 65% sinh viên đô thị gặp khó khăn tìm nơi học vừa yên tĩnh, đủ ổ cắm/Wi-Fi, vừa hợp ngân sách (đặc biệt vào mùa thi và chạy đồ án).
- **Tránh tác dụng ngược & đảm bảo khả thi:** Loại bỏ quán cà phê bán nước thông thường (chỉ tạm vắng nên dễ bị ồn khi đông người), chỉ tuyển chọn không gian có **mô hình & nội quy giữ yên tĩnh bền vững**; tự khảo sát **8–12 điểm đạt chuẩn** quy mô quận/cụm đại học làm dữ liệu gốc, kết hợp hàng đợi duyệt `Pending` cho địa điểm đóng góp mới và liên kết trực tiếp đến website chính thức của quán cùng Google Maps để tra cứu thông tin cập nhật.

## Tính năng cốt lõi (MVP — HTML-first)

- **`index.html` (`P0`):** Trang chủ, thanh tìm kiếm & bộ lọc theo mô hình không gian, thời gian hoạt động (mở khuya / 24/7), khu học nhóm tách biệt, ổ cắm, dịch vụ đặc biệt (Free ChatGPT, nước lọc...), mức giá và danh sách điểm học đạt chuẩn (gộp chuỗi nhiều chi nhánh thành 1 thẻ kèm số cơ sở).
- **`detail.html` (`P0`):** Chi tiết địa điểm (**khối chọn cơ sở** khi chuỗi có nhiều chi nhánh, thông số khảo sát thực tế + nội quy yên tĩnh + dịch vụ đặc biệt), bảng giá theo mô hình tính phí (giờ/gói/miễn phí) & khung giờ thường đông, **đường dẫn trực tiếp đến website chính thức của quán** (`target="_blank"`) và link Google Maps tham khảo.
- **`contribute.html` (`P0`):** Biểu mẫu đóng góp địa điểm đạt chuẩn mới (bắt buộc chọn mô hình & xác nhận có nội quy yên tĩnh, khai báo website quán và dịch vụ đặc biệt) với HTML5 validation (`url`, `time`, `number`, `email`, `required`, `min`, `max`).
- **`saved.html` (`P1`):** Trang danh sách địa điểm đã lưu và bảng so sánh nhanh *(làm nếu dư thời gian)*.

> Chi tiết phân tích bài toán, User Persona, tiêu chí tuyển chọn mô hình, kiểm soát chất lượng đóng góp và bảng phân công xem tại:
> - **Tuần 1:** [docs/week1-product-definition.md](docs/week1-product-definition.md)
> - **Tuần 2 (User Flow, Data Flow & Đặc tả dữ liệu):** [docs/week2-flow-and-data.md](docs/week2-flow-and-data.md) · [Figma Layout](https://www.figma.com/design/lYm11OwNZLNXj7pkbcLMKZ) · [FigJam User Flow & Data Flow](https://www.figma.com/board/e5gLnBhz21csBh9yihNhK7)
> - **Tuần 3 (Nhật ký lỗi & rào cản kỹ thuật):** [docs/week3-issues-log.md](docs/week3-issues-log.md)

## Lộ trình 4 tuần

- **Tuần 1 — Khởi động & Định hình sản phẩm *(Đã hoàn thành)*:** Chốt đề tài theo mô hình không gian học tập khả thi, phân tích bài toán, User Persona, tính năng cốt lõi và khởi tạo Git repo.
- **Tuần 2 — Thiết kế luồng & Dữ liệu *(Đã hoàn thành)*:** Phác thảo giao diện 4 trang trên Figma, vẽ luồng người dùng hoàn chỉnh trên FigJam và đặc tả cấu trúc dữ liệu từng màn hình (gồm trạng thái `Empty / Pending / Approved`).
- **Tuần 3 — Phát triển tính năng & Demo bước đầu *(Đã hoàn thành bước đầu)*:** Hoàn thiện 4 trang HTML5 + CSS3 thuần (`index.html`, `detail.html`, `contribute.html`, `saved.html`, không dùng JavaScript), ghi nhận lỗi/rào cản kỹ thuật và đẩy mã nguồn lên GitHub.
- **Tuần 4 — Tích hợp, Kiểm thử & Hoàn thiện:** Hoàn thiện tính năng, ghép nối sản phẩm liền mạch, kiểm thử luồng sử dụng thực tế, sửa lỗi và chuẩn bị bản demo chỉn chu trên Git.

## Cấu trúc thư mục (Tuần 3)

```text
PRJ1/
├── .gitignore
├── README.md
├── index.html
├── detail.html
├── contribute.html
├── saved.html
├── assets/
│   └── img/
│       ├── library.svg
│       ├── study-cafe.svg
│       └── study-hub.svg
├── css/
│   └── styles.css
├── data/
│   └── spaces.json
├── docs/
│   ├── Bao-cao-Tuan-1-StudySpot.docx
│   ├── Bao-cao-Tuan-2-StudySpot.docx
│   ├── week1-product-definition.md
│   ├── week2-flow-and-data.md
│   └── week3-issues-log.md
└── tests/
    └── verify-data.mjs
```

## Cách chạy thử

- Mở trực tiếp `index.html` trên trình duyệt hiện đại (Chrome/Edge 105+, Firefox 121+) để trải nghiệm bộ lọc CSS `:has()`, đổi chi nhánh trên `detail.html`, HTML5 validation trên `contribute.html` và bảng so sánh 8 cột trên `saved.html`.
- Chạy `node tests/verify-data.mjs` để tự kiểm tra cấu trúc HTML5/CSS3 thuần và dữ liệu tham chiếu `data/spaces.json`.

## Quy ước Git & Thực hiện

- **Thực hiện:** Cá nhân (`Hồ Đặng Đăng Dương - 26665281`).
- **Nhánh chính:** `main` (tách nhánh `docs/*`, `feat/*`, `fix/*` cho các đầu việc mới).
- **Commit convention:** Conventional Commits (`docs:`, `feat:`, `fix:`, `chore:`).
