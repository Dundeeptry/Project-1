# StudySpot — Đề tài 12: Không gian học tập cho sinh viên

Website tìm kiếm, đánh giá và đặt chỗ không gian học tập (tự học cá nhân & phòng học nhóm) dành cho sinh viên đô thị — thực hiện dưới dạng bài tập Web Frontend (HTML-first) cá nhân.

## Vấn đề & Mục tiêu

- **Bối cảnh:** Hơn 65% sinh viên đô thị gặp khó khăn tìm nơi học vừa yên tĩnh, đủ ổ cắm/Wi-Fi, vừa hợp ngân sách (đặc biệt vào mùa thi và chạy đồ án).
- **Mục tiêu:** Cung cấp giao diện Web giúp sinh viên tra cứu địa điểm theo đúng tiêu chí học tập, xem đánh giá chuẩn hóa và điền thông tin đặt giữ chỗ trước.

## Tính năng cốt lõi (MVP — HTML-first)

- **`index.html` (`P0`):** Trang chủ, thanh tìm kiếm & bộ lọc tiêu chí học tập (khu vực, độ ồn, ổ cắm, Wi-Fi, giá, cá nhân/nhóm), danh sách không gian nổi bật.
- **`detail.html` (`P0`):** Chi tiết địa điểm, bảng giá & sức chứa theo loại chỗ/khung giờ, đánh giá tách riêng 4 tiêu chí (Độ yên tĩnh, Ổ cắm, Wi-Fi, Giá hợp lý) + form viết đánh giá.
- **`booking.html` (`P0`):** Form đặt bàn / phòng học nhóm với HTML5 validation (`date`, `time`, `number`, `required`, `min`, `max`).
- **`saved.html` (`P1`):** Trang danh sách địa điểm yêu thích và lịch đã đặt mẫu *(làm nếu dư thời gian)*.

> Chi tiết phân tích bài toán, User Persona, điểm khác biệt và bảng phân công xem tại: [docs/week1-product-definition.md](docs/week1-product-definition.md)

## Lộ trình 4 tuần

- **Tuần 1 — Khởi động & Định hình sản phẩm *(Đã hoàn thành)*:** Chốt đề tài, phân tích bài toán, User Persona, tính năng cốt lõi và khởi tạo Git repo.
- **Tuần 2 — Thiết kế luồng & Dữ liệu:** Phác thảo giao diện/bố cục màn hình chính & trang chức năng, vẽ luồng người dùng hoàn chỉnh và xác định cấu trúc dữ liệu từng màn hình.
- **Tuần 3 — Phát triển tính năng & Demo bước đầu:** Dựng các trang tính năng cốt lõi, push code lên Git đúng hạn, demo ngắn và ghi nhận lỗi/rào cản kỹ thuật.
- **Tuần 4 — Tích hợp, Kiểm thử & Hoàn thiện:** Hoàn thiện tính năng, ghép nối sản phẩm liền mạch, kiểm thử luồng sử dụng thực tế, sửa lỗi và chuẩn bị bản demo chỉn chu trên Git.

## Cấu trúc thư mục (Tuần 1)

```text
PRJ1/
├── .gitignore
├── README.md
└── docs/
    └── week1-product-definition.md
```

## Quy ước Git & Thực hiện

- **Thực hiện:** Cá nhân (`Hồ Đặng Đăng Dương - 26665281`).
- **Nhánh chính:** `main` (tách nhánh `docs/*`, `feat/*`, `fix/*` cho các đầu việc mới).
- **Commit convention:** Conventional Commits (`docs:`, `feat:`, `fix:`, `chore:`).
