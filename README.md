# CẨM NANG HỌC TẬP KHÍ CỤ ĐIỆN & SƠ ĐỒ MẠCH ĐIỀU KHIỂN CÔNG NGHIỆP

Trang web ứng dụng học tập trực quan, toàn diện và tương tác dành cho sinh viên, kỹ sư điện và kỹ thuật viên tự động hóa. Tuân thủ tiêu chuẩn kỹ thuật quốc tế **IEC 60617, IEC 60947, IEC 60204-1** và **TCVN 5143**.

---

## 🌟 CÁC TÍNH NĂNG NỔI BẬT

1. **📚 Thư viện Khí cụ điện toàn diện**:
   - Cung cấp đầy đủ: Tên tiếng Việt/Anh, ký hiệu chữ (Letter code: `KM`, `QF`, `FR`, `KT`, `KA`, `FU`, `CT`, `RCBO`...), ký hiệu hình vẽ chuẩn IEC bằng vector SVG sắc nét.
   - Thuyết minh cấu tạo, nguyên lý làm việc chi tiết, thông số kỹ thuật then chốt, đặc tuyến tác động.
   - Ứng dụng thực tế và kinh nghiệm kiểm tra, đo kiểm bảo dưỡng tủ điện (dùng đồng hồ VOM).
   - Bộ lọc tìm kiếm thông minh theo danh mục và từ khóa.

2. **⚡ Bàn Thực nghiệm Sơ đồ Mạch & Mô phỏng Ảo**:
   - Sơ đồ mạch động lực (Power Circuit) và Mạch điều khiển (Control Circuit) chuẩn kỹ thuật.
   - Bảng danh mục bóc tách vật tư thiết bị (Bill of Materials - BOM).
   - Các mạch điện thông dụng hàng đầu:
     * **Mạch khởi động trực tiếp DOL** (Direct-On-Line Motor Starter) 3 pha.
     * **Mạch đảo chiều quay động cơ 3 pha** có khóa liên động kép (Điện học & Cơ học).
     * **Mạch khởi động Sao - Tam giác tự động** (Star - Delta Y/Δ Starter) dùng Timer On-Delay đếm lùi.
     * **Mạch điều khiển 2 máy bơm luân phiên & dự phòng** theo mức phao nước.
   - **Tương tác trực tiếp**: Thao tác ấn `START`, `STOP`, `TRIP QUÁ TẢI`, `RESET`, `GẠT CB` trên giao diện, quan sát đường dẫn dòng điện sáng rực (active wire), động cơ quay, cuộn coil hút và đèn báo đổi màu thời gian thực!

3. **📑 Bảng Tra cứu Ký hiệu IEC / TCVN (Cheat Sheet)**:
   - Tra cứu nhanh mã hiệu, hình vẽ sơ đồ, ý nghĩa chân cực và ứng dụng.
   - Hỗ trợ định dạng in ấn khổ A4 / PDF để ôn tập.

4. **🔄 Bảng So sánh Chuyên sâu**:
   - Phân biệt các thiết bị dễ nhầm lẫn: MCB vs MCCB, Contactor vs Rơ le trung gian, Timer On-Delay vs Off-Delay.

5. **📝 Bộ Trắc nghiệm Ôn tập Kiến thức (Quiz)**:
   - Hệ thống câu hỏi trắc nghiệm khách quan có chấm điểm tự động và lời giải thích kỹ thuật chi tiết sau khi nộp bài.

6. **🌙 Trải nghiệm người dùng cao cấp**:
   - Chế độ Sáng / Tối (Dark Mode / Light Mode) bảo vệ mắt.
   - Tương thích 100% trên cả máy tính để bàn, máy tính bảng và điện thoại di động.

---

## 🚀 HƯỚNG DẪN MỞ VÀ SỬ DỤNG TRANG WEB

Bạn có thể mở và sử dụng trang web ngay lập tức bằng một trong hai cách đơn giản sau:

### Cách 1: Mở trực tiếp bằng trình duyệt (Khuyên dùng)
- Truy cập vào thư mục: `D:\KHI_CU_DIEN\`
- Nhấp đúp chuột vào tệp [index.html](file:///d:/KHI_CU_DIEN/index.html) để mở bằng bất kỳ trình duyệt nào (Google Chrome, Microsoft Edge, Firefox, Cốc Cốc...).

### Cách 2: Chạy qua Live Server / Python (Nếu muốn)
Mở terminal trong thư mục `D:\KHI_CU_DIEN` và gõ:
```bash
python -m http.server 8080
```
Sau đó truy cập: `http://localhost:8080` trên trình duyệt.

---

## 📁 CẤU TRÚC DỰ ÁN

```
d:\KHI_CU_DIEN/
│
├── index.html          # Trang chủ ứng dụng, bố cục SPA, các tab chức năng & modal
├── README.md           # Hướng dẫn chi tiết & tài liệu học tập
│
├── css/
│   └── style.css       # Hiệu ứng dây điện sáng, động cơ quay, đèn báo, font chữ & in ấn
│
└── js/
    ├── data.js         # Dữ liệu lý thuyết khí cụ, ký hiệu SVG, thông số & sơ đồ mạch
    ├── circuits.js     # Bộ máy mô phỏng tương tác mạch điện & xử lý logic thao tác
    ├── quiz.js         # Bộ trắc nghiệm kiểm tra kiến thức tự động chấm điểm
    └── app.js          # Điều khiển giao diện, bộ lọc tìm kiếm, bảng so sánh & Dark mode
```
