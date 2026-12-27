(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.STUDYSPOT_DEFAULT_SPACES = factory();
  }
}(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return [
    {
      "id": "ways-station-hub",
      "name": "Ways Station Hub",
      "spaceModel": "study_hub",
      "websiteUrl": "https://waysstation.vn",
      "image": "assets/img/ways-station-hub.jpg",
      "imageCaption": "Ảnh minh họa khu tự học yên tĩnh & phòng nhóm tại Ways Station Hub",
      "specialPerks": [
        "Nước lọc miễn phí",
        "Gửi xe miễn phí",
        "Mượn đèn & phụ kiện học"
      ],
      "quietPolicy": "Tách biệt rõ khu tự học yên tĩnh cá nhân và khu bàn nhóm thảo luận; hỗ trợ mượn đèn bàn, tai nghe hoặc màn hình phụ tùy chi nhánh để tối ưu tập trung.",
      "pricingPackages": [
        {
          "package": "Gói 4 giờ tự học",
          "priceVnd": 25000,
          "priceLabel": "25.000đ / 4 giờ",
          "packageNote": "Kèm nước uống tự chọn theo gói, nước lọc & gửi xe miễn phí"
        },
        {
          "package": "Gói cả ngày / xuyên đêm",
          "priceVnd": 49000,
          "priceLabel": "49.000đ / ngày",
          "packageNote": "Phù hợp sinh viên ôn thi hoặc chạy đồ án nhiều giờ liên tục"
        }
      ],
      "peakHoursNote": "14:00 – 17:30 & 19:00 – 23:00 (mùa thi & chạy deadline)",
      "minSessionPriceVnd": 25000,
      "branches": [
        {
          "branchId": "binh-thanh",
          "branchName": "Cơ sở Bình Thạnh",
          "district": "Bình Thạnh",
          "nearCampus": "Gần ĐH HUTECH / GTVT",
          "address": "Lầu 2, 165 Ung Văn Khiêm, P.25, Bình Thạnh, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Ways+Station+165+Ung+Van+Khiem+Binh+Thanh+TPHCM",
          "openHours": "Mở cửa 24/7",
          "openType": "24h",
          "contact": "Xem trên waysstation.vn",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "4–8 người"
        },
        {
          "branchId": "thu-duc",
          "branchName": "Cơ sở Thủ Đức",
          "district": "Thủ Đức",
          "nearCampus": "Gần ĐH SPKT / Ngã tư Thủ Đức",
          "address": "6 Trương Văn Hải, P. Tăng Nhơn Phú B, TP. Thủ Đức",
          "googleMapsUrl": "https://maps.google.com/?q=Ways+Station+6+Truong+Van+Hai+Thu+Duc+TPHCM",
          "openHours": "Mở cửa 24/7",
          "openType": "24h",
          "contact": "Xem trên waysstation.vn",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "4–6 người"
        },
        {
          "branchId": "tan-binh",
          "branchName": "Cơ sở Tân Bình",
          "district": "Tân Bình",
          "nearCampus": "Gần trục Âu Cơ / Tân Bình",
          "address": "1 Thái Thị Nhạn, P.10, Tân Bình, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Ways+Station+1+Thai+Thi+Nhan+Tan+Binh+TPHCM",
          "openHours": "Mở cửa 24/7",
          "openType": "24h",
          "contact": "Xem trên waysstation.vn",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "Khu tự học & thảo luận"
        }
      ],
      "surveyUpdatedAt": "2026-12",
      "status": "approved"
    },
    {
      "id": "thu-vien-khth-tphcm",
      "name": "Thư viện Khoa học Tổng hợp TP.HCM",
      "spaceModel": "library",
      "websiteUrl": "https://thuvientphcm.gov.vn",
      "image": "assets/img/thu-vien-khth-tphcm.jpg",
      "imageCaption": "Thư viện Khoa học Tổng hợp TP.HCM (Ảnh: Bùi Thụy Đào Nguyên / Wikimedia Commons, CC BY-SA 3.0)",
      "specialPerks": [
        "Kho tài liệu học thuật",
        "Gửi xe giá sinh viên"
      ],
      "quietPolicy": "Quy định giữ im lặng tuyệt đối trong phòng đọc A, B và khu nghiên cứu; không mang đồ ăn, nước có màu vào khu vực bàn học.",
      "pricingPackages": [
        {
          "package": "Thẻ bạn đọc theo buổi / ngày",
          "priceVnd": 0,
          "priceLabel": "Miễn phí",
          "packageNote": "Xuất trình thẻ sinh viên hoặc CCCD để đăng ký đọc tại chỗ"
        },
        {
          "package": "Thẻ bạn đọc cả năm",
          "priceVnd": 40000,
          "priceLabel": "40.000đ / năm",
          "packageNote": "Mượn tài liệu về nhà và dùng phòng đọc máy lạnh toàn thời gian"
        }
      ],
      "peakHoursNote": "09:00 – 11:30 & 14:00 – 16:30 các ngày cuối tuần trước kỳ thi",
      "minSessionPriceVnd": 0,
      "branches": [
        {
          "branchId": "q1",
          "branchName": "Trụ sở Quận 1",
          "district": "Quận 1",
          "nearCampus": "Gần ĐH KHXH&NV / ĐH Sài Gòn",
          "address": "69 Lý Tự Trọng, P. Bến Thành, Quận 1, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Thu+vien+Khoa+hoc+Tong+hop+69+Ly+Tu+Trong+Quan+1+TPHCM",
          "openHours": "T2–T5: 07:30 – 19:00 · T7–CN: 09:00 – 17:00 (Nghỉ T6)",
          "openType": "regular",
          "contact": "(028) 3822 5055",
          "outletsLevel": "most_tables",
          "groupSupport": false
        }
      ],
      "surveyUpdatedAt": "2026-12",
      "status": "approved"
    },
    {
      "id": "thu-vien-trung-tam-dhqg",
      "name": "Thư viện Trung tâm ĐHQG-HCM",
      "spaceModel": "library",
      "websiteUrl": "https://www.vnulib.edu.vn",
      "image": "assets/img/thu-vien-trung-tam-dhqg.jpg",
      "imageCaption": "Ảnh minh họa khu tự học và phòng thảo luận nhóm tại Làng Đại học ĐHQG-HCM",
      "specialPerks": [
        "Phòng máy tra cứu",
        "Kho giáo trình ĐHQG",
        "Phòng thảo luận nhóm"
      ],
      "quietPolicy": "Khu vực phòng đọc yên tĩnh yêu cầu tắt âm thiết bị và giữ trật tự; sinh viên cần thảo luận nhóm đăng ký phòng nhóm riêng tại quầy.",
      "pricingPackages": [
        {
          "package": "Sinh viên hệ thống ĐHQG-HCM",
          "priceVnd": 0,
          "priceLabel": "Miễn phí",
          "packageNote": "Sử dụng thẻ sinh viên để ra vào và học tại cả 2 cơ sở"
        },
        {
          "package": "Sinh viên trường ngoài (tham khảo)",
          "priceVnd": 15000,
          "priceLabel": "15.000đ / ngày",
          "packageNote": "Đăng ký tại sảnh tiếp đón kèm CCCD / thẻ sinh viên"
        }
      ],
      "peakHoursNote": "08:30 – 11:00 & 13:30 – 16:30 mùa ôn thi cuối kỳ",
      "minSessionPriceVnd": 0,
      "branches": [
        {
          "branchId": "lang-dh",
          "branchName": "Trụ sở chính (Làng ĐH)",
          "district": "Thủ Đức",
          "nearCampus": "Trung tâm Làng ĐH: Bách Khoa, KHTN, CNTT",
          "address": "Đường Võ Trường Toản, Khu đô thị ĐHQG-HCM, P. Linh Xuân, TP. Thủ Đức",
          "googleMapsUrl": "https://maps.google.com/?q=Thu+vien+Trung+tam+DHQG+HCM+Vo+Truong+Toan+Thu+Duc",
          "openHours": "T2–T7: 08:00 – 18:00",
          "openType": "regular",
          "contact": "(028) 3724 2181",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "6–10 người"
        },
        {
          "branchId": "ktx-khu-b",
          "branchName": "Chi nhánh KTX Khu B",
          "district": "Thủ Đức",
          "nearCampus": "Khu KTX Khu B ĐHQG",
          "address": "Tòa nhà C1-C2, Ký túc xá Khu B ĐHQG-HCM, TP. Thủ Đức",
          "googleMapsUrl": "https://maps.google.com/?q=Thu+vien+Trung+tam+DHQG+KTX+Khu+B",
          "openHours": "T2–T6: 14:00 – 21:00 · T7–CN: 08:00 – 16:00",
          "openType": "regular",
          "contact": "(028) 3724 2181",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "4–8 người"
        }
      ],
      "surveyUpdatedAt": "2026-12",
      "status": "approved"
    },
    {
      "id": "think-in-a-box",
      "name": "Think in a Box",
      "spaceModel": "study_hub",
      "websiteUrl": "https://www.facebook.com/thinkinabox",
      "image": "assets/img/think-in-a-box.jpg",
      "imageCaption": "Ảnh minh họa không gian tự học & phòng họp nhóm tại Think in a Box",
      "specialPerks": [
        "Bảng trắng & máy chiếu",
        "Nước lọc miễn phí",
        "Phòng họp nhóm cách âm"
      ],
      "quietPolicy": "Khu vực làm việc chung giữ yên tĩnh cho cá nhân tự học; các buổi thảo luận đồ án hoặc workshop được bố trí trong phòng họp nhóm khép kín.",
      "pricingPackages": [
        {
          "package": "Khu tự học chung (kèm nước)",
          "priceVnd": 50000,
          "priceLabel": "50.000đ / buổi",
          "packageNote": "Tham khảo cho chỗ ngồi cá nhân tại khu chung, có wifi & ổ cắm đầy đủ"
        },
        {
          "package": "Phòng họp nhóm riêng (bảng trắng & máy chiếu)",
          "priceVnd": 150000,
          "priceLabel": "150.000đ / giờ",
          "packageNote": "Phù hợp nhóm 4–12 người họp đồ án, thuyết trình thử"
        }
      ],
      "peakHoursNote": "13:30 – 17:30 các ngày trong tuần & cuối tuần",
      "minSessionPriceVnd": 50000,
      "branches": [
        {
          "branchId": "q1",
          "branchName": "Cơ sở Nguyễn Văn Thủ (Q.1)",
          "district": "Quận 1",
          "nearCampus": "Gần ĐH KHXH&NV / ĐH Kinh tế",
          "address": "116 Nguyễn Văn Thủ, P. Đa Kao, Quận 1, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Think+in+a+Box+116+Nguyen+Van+Thu+Quan+1+TPHCM",
          "openHours": "08:00 – 22:00",
          "openType": "regular",
          "contact": "0968 797 996",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "4–12 người"
        }
      ],
      "surveyUpdatedAt": "2026-12",
      "status": "approved"
    },
    {
      "id": "chidori-coffee-in-bed",
      "name": "Chidori — Coffee in Bed & Study Box",
      "spaceModel": "study_hub",
      "websiteUrl": "https://chidori.vn",
      "image": "assets/img/chidori-coffee-in-bed.jpg",
      "imageCaption": "Ảnh minh họa không gian Study Box & Café Space tại Chidori",
      "specialPerks": [
        "Cabin Study Box riêng tư",
        "Chỗ ngả lưng nghỉ trưa",
        "Đèn bàn cá nhân"
      ],
      "quietPolicy": "Không gian theo phong cách Nhật tối giản, giữ âm lượng nhỏ toàn quán; các cabin Study Box và phòng nằm tách biệt đảm bảo sự riêng tư khi học bài.",
      "pricingPackages": [
        {
          "package": "Café Space / Study Box (gọi nước)",
          "priceVnd": 55000,
          "priceLabel": "55.000đ / buổi",
          "packageNote": "Mức tham khảo gọi 1 đồ uống, ngồi học tập trung tại bàn/box riêng"
        },
        {
          "package": "Combo Coffee in Bed (2–4 giờ)",
          "priceVnd": 150000,
          "priceLabel": "150.000đ / gói",
          "packageNote": "Kèm giường nằm nghỉ ngơi, đèn học và đồ uống tùy chi nhánh"
        }
      ],
      "peakHoursNote": "14:00 – 19:00 thứ 6 đến Chủ nhật",
      "minSessionPriceVnd": 55000,
      "branches": [
        {
          "branchId": "su-van-hanh",
          "branchName": "Cơ sở Sư Vạn Hạnh (Q.10)",
          "district": "Quận 10",
          "nearCampus": "Gần ĐH HUFLIT / ĐH Bách Khoa",
          "address": "796/2A Sư Vạn Hạnh, Quận 10, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Chidori+796/2A+Su+Van+Hanh+Quan+10+TPHCM",
          "openHours": "08:00 – 23:00",
          "openType": "late_night",
          "contact": "Xem trên chidori.vn",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "2–4 người"
        },
        {
          "branchId": "vo-oanh",
          "branchName": "Cơ sở Võ Oanh (Bình Thạnh)",
          "district": "Bình Thạnh",
          "nearCampus": "Gần ĐH GTVT / HUTECH",
          "address": "66 Võ Oanh, Bình Thạnh, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Chidori+66+Vo+Oanh+Binh+Thanh+TPHCM",
          "openHours": "08:00 – 23:00",
          "openType": "late_night",
          "contact": "Xem trên chidori.vn",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "2–4 người"
        },
        {
          "branchId": "hoa-cau",
          "branchName": "Cơ sở Hoa Cau (Phú Nhuận)",
          "district": "Phú Nhuận",
          "nearCampus": "Gần ĐH Công nghiệp / ĐH Mở",
          "address": "6 Hoa Cau, Phú Nhuận, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Chidori+6+Hoa+Cau+Phu+Nhuan+TPHCM",
          "openHours": "08:00 – 23:00",
          "openType": "late_night",
          "contact": "Xem trên chidori.vn",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "2–4 người"
        }
      ],
      "surveyUpdatedAt": "2026-12",
      "status": "approved"
    },
    {
      "id": "the-workstation-coffee",
      "name": "The Workstation Coffee",
      "spaceModel": "study_cafe",
      "websiteUrl": "",
      "image": "assets/img/the-workstation-coffee.jpg",
      "imageCaption": "Ảnh minh họa không gian nhiều tầng làm việc & học tập tại The Workstation Coffee",
      "specialPerks": [
        "Thang máy nhiều tầng",
        "Gửi xe miễn phí",
        "Nước lọc miễn phí"
      ],
      "quietPolicy": "Thiết kế theo mô hình coworking cafe với nhiều tầng bố trí bàn cao tiêu chuẩn ngồi laptop lâu; tách biệt rõ khu bàn đơn yên tĩnh và bàn dài làm nhóm.",
      "pricingPackages": [
        {
          "package": "Đồ uống tiêu chuẩn (ngồi học thoải mái)",
          "priceVnd": 45000,
          "priceLabel": "45.000đ / buổi",
          "packageNote": "Mức giá tham khảo 40.000đ – 70.000đ/món, gửi xe miễn phí"
        }
      ],
      "peakHoursNote": "13:30 – 18:00 & 19:00 – 22:00 (khu Hàng Xanh)",
      "minSessionPriceVnd": 45000,
      "branches": [
        {
          "branchId": "binh-thanh",
          "branchName": "Cơ sở Điện Biên Phủ (Bình Thạnh)",
          "district": "Bình Thạnh",
          "nearCampus": "Gần ngã tư Hàng Xanh / ĐH HUTECH / GTVT",
          "address": "449 Điện Biên Phủ, P.25, Bình Thạnh, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=The+Workstation+Coffee+449+Dien+Bien+Phu+Binh+Thanh+TPHCM",
          "openHours": "07:00 – 23:00",
          "openType": "late_night",
          "contact": "Xem trên Google Maps",
          "outletsLevel": "all_tables",
          "groupSupport": true,
          "groupCapacity": "4–8 người"
        }
      ],
      "surveyUpdatedAt": "2026-11",
      "status": "approved"
    },
    {
      "id": "three-oclock-24h",
      "name": "Three O'Clock (24/7)",
      "spaceModel": "study_cafe",
      "websiteUrl": "https://threeoclock.vn",
      "image": "assets/img/three-oclock-24h.jpg",
      "imageCaption": "Ảnh minh họa không gian cà phê học bài xuyên đêm 24/7 tại Three O'Clock",
      "specialPerks": [
        "Mở xuyên đêm 24/7",
        "Nhiều tầng tách khu học",
        "Wifi tốc độ cao"
      ],
      "quietPolicy": "Tầng trên bố trí bàn dài và ghế cao chuyên cho sinh viên học bài, chạy deadline xuyên đêm; tầng trệt ưu tiên khách gọi món và trò chuyện ngắn.",
      "pricingPackages": [
        {
          "package": "Đồ uống tiêu chuẩn (24/7)",
          "priceVnd": 45000,
          "priceLabel": "45.000đ / buổi",
          "packageNote": "Mức giá tham khảo theo menu đồ uống, ngồi học không giới hạn giờ"
        }
      ],
      "peakHoursNote": "20:00 – 02:00 mùa thi giữa kỳ & cuối kỳ",
      "minSessionPriceVnd": 45000,
      "branches": [
        {
          "branchId": "nguyen-gia-tri",
          "branchName": "Cơ sở Nguyễn Gia Trí (Bình Thạnh)",
          "district": "Bình Thạnh",
          "nearCampus": "Gần ĐH HUTECH / Ngoại thương FTU",
          "address": "26–28 Nguyễn Gia Trí, P.25, Bình Thạnh, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Three+O+Clock+26+Nguyen+Gia+Tri+Binh+Thanh+TPHCM",
          "openHours": "Mở cửa 24/7",
          "openType": "24h",
          "contact": "Xem trên threeoclock.vn",
          "outletsLevel": "most_tables",
          "groupSupport": true,
          "groupCapacity": "4–6 người"
        },
        {
          "branchId": "tran-hung-dao",
          "branchName": "Cơ sở Trần Hưng Đạo (Q.5)",
          "district": "Quận 5",
          "nearCampus": "Gần ĐH KHTN / ĐH Sư phạm",
          "address": "771 Trần Hưng Đạo, P.1, Quận 5, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Three+O+Clock+771+Tran+Hung+Dao+Quan+5+TPHCM",
          "openHours": "Mở cửa 24/7",
          "openType": "24h",
          "contact": "Xem trên threeoclock.vn",
          "outletsLevel": "most_tables",
          "groupSupport": true,
          "groupCapacity": "4–6 người"
        },
        {
          "branchId": "ho-tung-mau",
          "branchName": "Cơ sở Hồ Tùng Mậu (Q.1)",
          "district": "Quận 1",
          "nearCampus": "Gần ĐH Ngân hàng / UEH",
          "address": "50 Hồ Tùng Mậu, P. Bến Nghé, Quận 1, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Three+O+Clock+50+Ho+Tung+Mau+Quan+1+TPHCM",
          "openHours": "Mở cửa 24/7",
          "openType": "24h",
          "contact": "Xem trên threeoclock.vn",
          "outletsLevel": "most_tables",
          "groupSupport": true,
          "groupCapacity": "4–6 người"
        }
      ],
      "surveyUpdatedAt": "2026-12",
      "status": "approved"
    },
    {
      "id": "nha-nam-books-coffee",
      "name": "Nhã Nam Books N' Coffee",
      "spaceModel": "study_cafe",
      "websiteUrl": "https://nhanam.vn",
      "image": "assets/img/nha-nam-books-coffee.jpg",
      "imageCaption": "Ảnh minh họa không gian cà phê sách gỗ yên tĩnh tại Nhã Nam Books N' Coffee",
      "specialPerks": [
        "Đọc sách tại chỗ miễn phí",
        "Không gian gỗ yên tĩnh"
      ],
      "quietPolicy": "Mô hình cà phê sách với kệ sách lớn và tông gỗ trầm; khuyến khích giữ trật tự khi đọc sách, tự học cá nhân.",
      "pricingPackages": [
        {
          "package": "Đồ uống đọc sách / tự học",
          "priceVnd": 45000,
          "priceLabel": "45.000đ / buổi",
          "packageNote": "Đọc sách tại chỗ miễn phí theo menu đồ uống của quán"
        }
      ],
      "peakHoursNote": "09:00 – 11:30 & 14:30 – 17:30 cuối tuần",
      "minSessionPriceVnd": 45000,
      "branches": [
        {
          "branchId": "binh-thanh-d5",
          "branchName": "Cơ sở Đường D5 (Bình Thạnh)",
          "district": "Bình Thạnh",
          "nearCampus": "Gần ĐH Ngoại thương FTU / GTVT",
          "address": "24A Đường D5, P.25, Bình Thạnh, TP.HCM",
          "googleMapsUrl": "https://maps.google.com/?q=Nha+Nam+Books+N+Coffee+24A+Duong+D5+Binh+Thanh+TPHCM",
          "openHours": "07:00 – 22:00",
          "openType": "regular",
          "contact": "(028) 3510 6778",
          "outletsLevel": "wall_only",
          "groupSupport": false
        }
      ],
      "surveyUpdatedAt": "2026-10",
      "status": "approved"
    }
  ];
}));
