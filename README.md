# StudySpot — Đề tài 12: Không gian học tập cho sinh viên

Website **tra cứu và đánh giá** không gian học tập quanh trường (tự học cá nhân & học nhóm) dành cho sinh viên đô thị — thực hiện dưới dạng bài tập Web Frontend (HTML-first) cá nhân.

## Vấn đề & Tính khả thi

- **Bối cảnh:** Hơn 65% sinh viên đô thị gặp khó khăn tìm nơi học vừa yên tĩnh, đủ ổ cắm/Wi-Fi, vừa hợp ngân sách (đặc biệt vào mùa thi và chạy đồ án).
- **Hướng giải quyết khả thi:** Tập trung vào **dữ liệu thuộc tính ổn định** (tự khảo sát 10–15 điểm quanh trường kết hợp đóng góp từ sinh viên), bỏ qua đặt chỗ đối tác bên ngoài và cảm biến/realtime để đảm bảo khả thi hoàn toàn về mặt công nghệ lẫn vận hành.

## Tính năng cốt lõi (MVP — HTML-first)

- **`index.html` (`P0`):** Trang chủ, thanh tìm kiếm & bộ lọc tiêu chí học tập (khu vực, tự học/nhóm, độ ồn, ổ cắm, Wi-Fi, giá), danh sách không gian nổi bật.
- **`detail.html` (`P0`):** Chi tiết địa điểm, bảng chi phí & khung giờ thường đông tham khảo, đánh giá tách riêng 4 tiêu chí (Độ yên tĩnh, Ổ cắm, Wi-Fi, Giá hợp lý) + form viết đánh giá.
- **`contribute.html` (`P0`):** Biểu mẫu đóng góp địa điểm mới / báo cập nhật thông tin với HTML5 validation (`url`, `time`, `number`, `email`, `required`, `min`, `max`).
- **`saved.html` (`P1`):** Trang danh sách địa điểm đã lưu và bảng so sánh nhanh *(làm nếu dư thời gian)*.

> Chi tiết phân tích bài toán, User Persona, tính khả thi, điểm khác biệt và bảng phân công xem tại: [docs/week1-product-definition.md](docs/week1-product-definition.md)

## Lộ trình 4 tuần

- **Tuần 1 — Khởi động & Định hình sản phẩm *(Đã hoàn thành)*:** Chốt đề tài theo hướng khả thi, phân tích bài toán, User Persona, tính năng cốt lõi và khởi tạo Git repo.
- **Tuần 2 — Thiết kế luồng & Dữ liệu:** Phác thảo giao diện/bố cục màn hình chính & trang chức năng, vẽ luồng người dùng hoàn chỉnh và xác định cấu trúc dữ liệu từng màn hình.
- **Tuần 3 — Phát triển tính năng & Demo bước đầu:** Dựng các trang tính năng cốt lõi (`index.html`, `detail.html`, `contribute.html`), push code lên Git đúng hạn, demo ngắn và ghi nhận lỗi/rào cản kỹ thuật.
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
