// Cấu hình Firebase cho web luyện thi TSA.
// Đã điền giá trị thật ngày 2026-11-29 từ Project settings của người dùng
// (dự án "nambut", ứng dụng Web "nambut"). Không sửa các giá trị này trừ
// khi người dùng tạo dự án/ứng dụng khác.
// Các giá trị này là khoá công khai của web app (không phải mật khẩu).
// Dữ liệu được bảo vệ bằng luật firestore.rules, không phải bằng cách
// giấu các giá trị này.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCZOuPIyORyxT9zkPqSUBfUW9P1UpSOrVY",
  authDomain: "nambut-8aed7.firebaseapp.com",
  projectId: "nambut-8aed7",
  storageBucket: "nambut-8aed7.firebasestorage.app",
  messagingSenderId: "941631112311",
  appId: "1:941631112311:web:babd1bfdd6be534630f272",
  measurementId: "G-RMTXYPHJGF"
};

// KHÔNG định nghĩa TSA_GO_HOME ở đây nữa (gỡ ở Port 34 — sửa lỗi nút thoát
// chết trên live, 2026-12-01 ~20:05). Lý do:
// - Móc port cũ (port 33–34) hỏi xác nhận bằng confirm() native. Trình
//   duyệt tự động (Playwright, dùng cho kiểm tra live) tự đóng dialog
//   native → confirm trả false → móc return, không thoát. Kiểm tra live
//   2026-12-01 19:58–19:59 và 20:02–20:03: bấm nút thoát → không dialog,
//   không về trang chủ, đồng hồ chạy tiếp, không lỗi console. Probe jsdom
//   trên đúng file port chứng minh handler đã bind và click TỚI ĐƯỢC
//   confirm() — lỗi nằm ở dialog native, không phải handler.
// - Shell (từ port 34) đã tự định nghĩa TSA_GO_HOME mặc định (guard
//   typeof): đang làm bài thì hỏi bằng modal DOM sẵn có (shellConfirmExit),
//   đồng ý mới thoát qua shellExitExam = TSA_STOP_EXAM() + shellShowHome()
//   (dừng hẳn đồng hồ, về trang chủ, reset sub-tab). Bản mặc định này là
//   superset của móc port cũ (cùng 5 view đang-làm-bài, cùng dừng timer)
//   nên port không cần định nghĩa riêng nữa — và không được ghi đè nó.
// - Lưu ý thứ tự nạp thật trong file port: script shell (định nghĩa bản
//   mặc định) chạy TRƯỚC, file này nạp SAU — comment trong shell nói
//   ngược ("config nạp trước khối này") là sai, nhưng không ảnh hưởng:
//   vì file này không định nghĩa móc nữa nên bản mặc định của shell được
//   giữ nguyên. Nếu shell tương lai bỏ bản mặc định, test exit-port
//   (modal-based, có bẫy confirm) sẽ bắt được ngay.
// - Chốt chống gọi trùng __tsaGoHomeGuard (port 33) đã gỡ ở port 34 và
//   không cần nữa: shell đã sửa tận gốc lỗi 2 handler.
