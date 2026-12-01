/* ═══ CẤU HÌNH BOT GIA SƯ GEMINI ═══
   Khối bot gia sư ở cuối index.html đọc khóa API từ DANH SÁCH
   window.TSA_GEMINI_KEYS dưới đây. Dán các khóa Gemini API đã GIỚI HẠN
   THEO TÊN MIỀN (HTTP referrer) của web vào danh sách — mỗi khóa một
   chuỗi trong ngoặc kép, cách nhau bằng dấu phẩy, ví dụ:
   window.TSA_GEMINI_KEYS = ["khóa-1", "khóa-2"];
   Bot thử các khóa theo thứ tự, bắt đầu từ khóa đang dùng tốt gần nhất;
   gặp lỗi 429/hết quota thì tự chuyển sang khóa tiếp theo (xoay khóa).
   Giới hạn 50 lượt hỏi/ngày/người không đổi.
   Để trống ([""] hoặc []) = bot chưa được cấu hình: bấm nút chat sẽ báo
   thân thiện "bot chưa được cấu hình" và KHÔNG gọi API. */
window.TSA_GEMINI_KEYS = [""];
/* Khóa đơn giữ lại để tương thích code cũ = khóa đầu tiên trong danh sách. */
window.TSA_GEMINI_KEY = window.TSA_GEMINI_KEYS[0] || "";
/* Email CHỦ SỞ HỮU bảng quản lý khóa API trong panel Tài khoản: chỉ tài
   khoản đăng nhập bằng đúng email này mới Thêm/Xóa được khóa (khóa lưu ở
   Firestore doc config/geminiKeys qua hook window.TSA_GEMINI_KEYS_STORE
   do bản port triển khai; shell không có logic Firebase). Tài khoản khác
   chỉ xem được danh sách rút gọn. Để "" = chưa cấu hình chủ sở hữu: bảng
   chỉ xem, nút Thêm/Xóa báo "chưa cấu hình email chủ sở hữu". */
window.TSA_GEMINI_OWNER_EMAIL = "nambut678@gmail.com";
