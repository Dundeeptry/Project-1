# Nhật ký Lỗi & Rào cản kỹ thuật — Tuần 3 (StudySpot)

| Hạng mục | Thông tin |
| :--- | :--- |
| **Đề tài** | Đề tài 12 — Không gian học tập chuyên biệt cho sinh viên (**StudySpot**) |
| **Thực hiện** | Cá nhân — **Hồ Đặng Đăng Dương** (MSSV: `26665281`) |
| **Giai đoạn** | Tuần 3: Phát triển tính năng & Demo bước đầu (HTML5 + CSS3 thuần, không dùng JS) |

## Danh sách lỗi / rào cản kỹ thuật ghi nhận

| ID | Vấn đề / Rào cản kỹ thuật | Nguyên nhân | Cách xử lý tạm ở Tuần 3 | Hướng hoàn thiện Tuần 4 |
| :---: | :--- | :--- | :--- | :--- |
| **B01** | Ô tìm kiếm từ khóa (`input[type="search"]`) và sắp xếp (`select`) trên `index.html` chưa lọc động theo ký tự gõ | Ràng buộc thuần HTML + CSS (không dùng JavaScript để đọc chuỗi tìm kiếm/sắp xếp DOM) | Dùng CSS `:has()` + `:checked` lọc trực tiếp theo 3 mô hình, giờ hoạt động (`24/7`, `mở khuya`) và 4 tiện ích; giữ nguyên form search ngữ nghĩa | Giữ thuần HTML/CSS hoặc chỉ bổ sung JS khi mentor yêu cầu cho giai đoạn tích hợp |
| **B02** | Nút `Lưu` và trang `saved.html` hiển thị danh sách mẫu cố định (3 mục) thay vì lưu động trên trình duyệt | Thuần HTML + CSS không truy cập được `localStorage` | Hiển thị sẵn bảng so sánh 8 cột với 3 điểm mẫu + khối minh họa `Empty State` trên `saved.html` | Nếu bổ sung JS ở Tuần 4 sẽ gắn `localStorage` cho luồng lưu/bỏ lưu thật |
| **B03** | Form `contribute.html` chưa lưu trữ được bản ghi `Pending` ra máy chủ hoặc file JSON | Chưa triển khai backend/database cho bài tập frontend HTML-first | Dùng HTML5 validation gốc (`required`, `minlength`, `url`, `email`, `number`) và hiển thị khối `#pending-confirm` qua `:target` | Kết nối API hoặc mô phỏng lưu danh sách chờ duyệt khi mở rộng phạm vi |
| **B04** | Chuyển cơ sở trên `detail.html` sử dụng `:has()` trên CSS (cần trình duyệt hiện đại như Chrome 105+, Edge 105+, Firefox 121+) | Chọn lọc phần tử cha theo `<input type="radio">` không dùng JS | Viết sẵn đầy đủ cả 3 panel chi nhánh trong HTML để đọc mã nguồn hay in ấn đều đủ nội dung | Kiểm thử chéo trên trình duyệt thực tế ở Tuần 4 (kèm fallback nếu cần) |
| **B05** | Ảnh minh họa hiện dùng 3 SVG tĩnh và repo chưa gắn GitHub remote `origin` | Chưa thu thập ảnh thực địa từng quán và chưa cấu hình remote GitHub | Dùng 3 SVG nhẹ chuẩn bảng màu `Warm Study` và lưu lịch sử Git cục bộ | Bổ sung ảnh thực tế, tạo repo GitHub, `git remote add origin` và `push` hoàn thiện |
