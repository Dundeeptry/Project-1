# Nhật ký Lỗi & Rào cản kỹ thuật — Tuần 3 (StudySpot)

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập chuyên biệt cho sinh viên (**StudySpot**) |
| **Thực hiện** | Cá nhân — **Hồ Đặng Đăng Dương** (MSSV: `26665281`) |
| **Giai đoạn** | Tuần 3: Phát triển tính năng & Demo bước đầu (HTML5 + CSS3 thuần, không dùng JS) |

## Danh sách lỗi / rào cản kỹ thuật ghi nhận

| ID | Vấn đề / Rào cản kỹ thuật | Nguyên nhân | Cách xử lý tạm ở Tuần 3 | Trạng thái / Kết quả Tuần 4 |
| :---: | :--- | :--- | :--- | :--- |
| **B01** | Ô tìm kiếm từ khóa (`input[type="search"]`) và sắp xếp (`select`) trên `index.html` chưa lọc động theo ký tự gõ | Ràng buộc thuần HTML + CSS (không dùng JavaScript) | Dùng CSS `:has()` + `:checked` lọc theo mô hình, giờ hoạt động và 4 tiện ích | **Đã xử lý:** `js/store.js` (`normalizeText`, `filterAndSortSpaces`) + `js/index-sync.js` lọc tiếng Việt không dấu, sắp xếp thật và hiện `#index-empty-state` khi 0 kết quả |
| **B02** | Nút `Lưu` và trang `saved.html` hiển thị danh sách mẫu cố định (3 mục) thay vì lưu động | Thuần HTML + CSS không truy cập được `localStorage` | Hiển thị sẵn 3 điểm mẫu + khối minh họa `Empty State` trên `saved.html` | **Đã xử lý:** Nối `localStorage` (`studyspot_saved_v1`) qua `js/index-sync.js`, `js/detail.js`, `js/saved.js` và đồng bộ `.nav-badge` trên cả 5 trang |
| **B03** | Form `contribute.html` chưa lưu trữ được bản ghi `Pending` | Chưa triển khai backend/database | Dùng HTML5 validation gốc và khối `#pending-confirm` qua `:target` | **Đã xử lý:** `js/contribute.js` lưu đề xuất vào hàng đợi `Pending` (`localStorage`), nối thẳng với `admin.html` để Admin/Mod duyệt công khai hoặc từ chối |
| **B04** | Chuyển cơ sở trên `detail.html` phụ thuộc CSS `:has()` | Chọn lọc phần tử cha theo radio không dùng JS | Viết sẵn 3 panel chi nhánh trong HTML | **Đã xử lý:** `js/detail.js` render động đủ 8 địa điểm theo `?id=...&branch=...`, chuyển cơ sở bằng class `.is-active` tương thích mọi trình duyệt, tự ẩn thanh chọn cơ sở nếu chỉ có 1 chi nhánh và xử lý fallback khi quán chưa có website riêng |
| **B05** | Ảnh minh họa dùng 3 SVG tĩnh và repo chưa gắn GitHub remote `origin` | Chưa thu thập ảnh thực địa từng quán và chưa cấu hình remote | Dùng 3 SVG nhẹ chuẩn bảng màu `Warm Study` | **Đã xử lý:** Tạo 8 ảnh nội thất riêng `960×540` JPG cho cả 8 quán (giữ 3 SVG làm fallback cho đề xuất mới), tự động nâng cấp cache `localStorage` và đã kết nối remote `origin` (`https://github.com/Dundeeptry/Project-1.git`) |
