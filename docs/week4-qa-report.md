# Báo cáo Kiểm thử & Hoàn thiện Tuần 4 — StudySpot

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập chuyên biệt cho sinh viên (**StudySpot**) |
| **Thực hiện** | Cá nhân — **Hồ Đặng Đăng Dương** (MSSV: `26665281`) |
| **Giai đoạn** | Tuần 4: Tích hợp JavaScript, Cổng Admin/Mod & Kiểm thử (QA) |
| **GitHub Remote** | `https://github.com/Dundeeptry/Project-1.git` |

---

## 1. Ma trận kiểm thử tích hợp (Test Cases)

| ID | Trang / Luồng | Kịch bản kiểm thử | Kết quả mong đợi | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| **TC01** | `index.html` | Tìm kiếm không dấu `"bach khoa"` và `"nuoc loc"` | Lọc khớp Thư viện Trung tâm ĐHQG-HCM / Chidori và các địa điểm có nước lọc miễn phí | Pass (Unit test) |
| **TC02** | `index.html` | Kết hợp bộ lọc `24/7` + `Khu học nhóm` + `≤ 50k/buổi` | Chỉ hiển thị địa điểm thỏa cả 3 tiêu chí; cập nhật dòng đếm `Hiển thị N / Tổng` | Pass (Unit test) |
| **TC03** | `index.html` | Nhập từ khóa không khớp (`khong-ton-tai-xyz-999`) | Ẩn lưới thẻ, hiện `#index-empty-state` và nút `Đặt lại bộ lọc` | Pass (Unit test) |
| **TC04** | `index.html` | Sắp xếp `Giá thấp đến cao` / `Ưu tiên mở 24/7` | Đưa quán miễn phí lên đầu (`price_asc`) và quán 24/7 lên đầu (`open_late`) | Pass (Unit test) |
| **TC05** | `detail.html` | Mở `?id=ways-station-hub` (3 cơ sở) và `?id=the-workstation-coffee` (1 cơ sở, không web) | Ways Station hiện khối chọn 3 cơ sở & đổi bằng click; The Workstation Coffee ẩn khối chọn cơ sở & hiện fallback Google Maps | Pass (Code check) |
| **TC06** | `saved.html` | Lưu/bỏ lưu từ `index.html`, `detail.html` rồi vào `saved.html` | `.nav-badge` đồng bộ trên cả 5 trang; xóa hết chuyển sang trạng thái rỗng | Pass (Unit test) |
| **TC07** | `contribute.html` | Tick `24/7`, gửi form hợp lệ HTML5 | Khóa ô giờ mở/đóng, lưu bản ghi vào hàng đợi `Pending` trong `localStorage`, hiện link tới `admin.html` | Pass (Unit test) |
| **TC08** | `admin.html` | Phân quyền **Mod** vs **Admin** | Mod duyệt/từ chối/sửa giá/xóa quán đóng cửa được; Mod bị chặn khi tạo quán trực tiếp, khôi phục bản ghi từ chối hoặc quản lý Mod | Pass (Unit test) |
| **TC09** | Bảo mật client | Kiểm tra `sanitizeHttpUrl` và `escapeHtml` | Chặn `javascript:` / `data:` URL và thoát thẻ HTML khi render chuỗi người dùng | Pass (Unit test) |
| **TC10** | `login.html` → `admin.html` | Đăng nhập sai mật khẩu, Mod bị tạm khóa, truy cập thẳng `admin.html` khi chưa đăng nhập | Sai mật khẩu báo lỗi; Mod bị khóa bị chặn & mất phiên; chưa đăng nhập tự chuyển về `login.html`; không có nút đổi vai trò nhanh trong `admin.html` | Pass (Unit test) |
| **TC11** | `login.html` (Cổng vào & Đăng ký) | Mở thẳng `index.html` khi chưa đăng nhập; đăng ký tài khoản sinh viên mới; kiểm tra trùng email / mật khẩu ngắn / lệch xác nhận; SV thử vào `admin.html` | Chưa đăng nhập tự chuyển về `login.html`; đăng ký hợp lệ vào thẳng `index.html` và ẩn mục `Quản trị`; chặn trùng email & open redirect; SV mở `admin.html` bị chuyển về `index.html` | Pass (Unit test) |

## 2. Kết quả kiểm tra tự động

- **Kiểm tra cú pháp JS (`node --check`):** Toàn bộ 8 file (`spaces-data.js`, `store.js`, `admin.js`, `login.js`, `contribute.js`, `index-sync.js`, `detail.js`, `saved.js`) đều không lỗi.
- **Kiểm thử tích hợp dữ liệu & store (`node tests/verify-data.mjs`):** Đạt toàn bộ kiểm tra parity `data/spaces.json` ↔ `js/spaces-data.js`, đăng nhập/đăng ký sinh viên/khóa tài khoản Mod, chống open redirect, tìm kiếm tiếng Việt không dấu, bộ lọc/sắp xếp, `localStorage` saved cascade, phân quyền Admin/Mod và cấu trúc cả 6 trang HTML.

## 3. Kịch bản Demo 2–3 phút cùng Mentor

1. **Cổng Đăng nhập & Đăng ký (`login.html`):** Mở `index.html` (tự chuyển về `login.html`) → chuyển tab **Đăng ký** tạo tài khoản sinh viên mới → tự vào `index.html` (thanh menu hiện tên + tag `SV` + nút `Đăng xuất`, ẩn mục `Quản trị`).
2. **Minh Anh (Tự học):** Trên `index.html`, gõ `"bach khoa"` → lọc `Mở cửa 24/7` → bấm **Chi tiết** trên `Ways Station Hub` → chuyển qua `Cơ sở Thủ Đức` → mở nút **Truy cập website quán** (và minh họa fallback Google Maps của `The Workstation Coffee`).
3. **Quốc Bảo (Học nhóm):** Bấm **Lưu** 2–3 quán → mở `saved.html` đối chiếu bảng 8 cột → thử **Bỏ lưu** thấy badge tự giảm → qua `contribute.html` gửi 1 địa điểm mới (email tự điền theo tài khoản đang đăng nhập, tick `24/7` và xác nhận nội quy yên tĩnh).
4. **Kiểm duyệt (Mod / Admin):** Bấm **Đăng xuất** → đăng nhập **Mod** (`minhanh.mod@studyspot.edu.vn` / `mod123`) → tự vào `admin.html`, duyệt đề xuất vừa gửi, sửa giá hoặc xóa quán đã đóng cửa → **Đăng xuất** → đăng nhập **Admin** (`admin@studyspot.edu.vn` / `admin123`) để xem thêm quyền Thêm mới quán trực tiếp, Khôi phục bản ghi và Quản lý Mod (thêm/tạm khóa Mod) → quay lại `index.html` thấy dữ liệu cập nhật ngay.
