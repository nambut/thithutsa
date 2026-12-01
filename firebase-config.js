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

// Móc TSA_GO_HOME (port 33, 2026-12-01): shell mới bỏ location.reload khi
// bấm Trang chủ — thay bằng việc gọi móc này khi view-home đang ẩn (guard
// typeof trong shell: goNav, handler nav Trang chủ, nút Tài khoản).
// Định nghĩa đặt Ở ĐÂY (không nằm trong khối Firebase) để khối Firebase
// giữ nguyên md5 b9a5c3e6 và strip-equality của port không đổi: file này
// được khối Firebase nạp bằng <script src="firebase-config.js"> trước
// khối chính, nên móc có mặt trước mọi lần bấm của người dùng.
// Hành vi: đang LÀM BÀI (view-exam / stagebreak hiện) thì hỏi xác nhận
// trước khi thoát — bài làm dở sẽ không được lưu (đúng như reload cũ bỏ
// bài); các màn khác (giới thiệu, đã nộp, xem lại, lịch sử) thoát thẳng.
// Thoát = ẩn mọi view phòng thi, hiện lại view-home, trả topbar về mặc
// định, ẩn thanh tiến trình/đồng hồ phòng thi.
// Giới hạn đã biết: timer phòng thi nằm trên object session cục bộ trong
// shell nên móc ngoài không dừng được — nếu đã thoát mà tới giờ hết hạn
// gốc, phòng thi vẫn tự nộp bài làm dở và hiện màn kết quả. Muốn dừng hẳn
// thì shell cần expose thêm móc dừng (vd window.TSA_STOP_EXAM); đã báo hub.
// Chốt chống gọi trùng: nút Trang chủ mang cả data-nav + data-view nên 1 lần
// bấm chạy 2 handler (goNav + handler nav), mỗi handler gọi móc 1 lần. Khi
// người dùng đồng ý thoát, lần gọi đầu đã hiện view-home nên guard typeof
// của lần 2 tự chặn; chỉ khi TỪ CHỐI (phòng còn mở, view-home vẫn ẩn) móc
// mới bị hỏi lần 2. Cờ này chặn lần gọi thứ 2 trong cùng 1 lần bấm; cờ xả
// ở task sau nên lần bấm thật tiếp theo vẫn hỏi lại bình thường.
// (Gốc rễ nằm ở shell: nên bỏ data-nav ở các nút nav hoặc dedupe handler;
// đây chỉ là mitigation phía port — đã báo hub.)
var __tsaGoHomeGuard = false;
window.TSA_GO_HOME = function () {
  if (__tsaGoHomeGuard) return;
  var inProgress = false;
  ["view-exam", "view-stagebreak", "view-hsa-stagebreak"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && !el.classList.contains("hidden")) inProgress = true;
  });
  if (inProgress && typeof window.confirm === "function") {
    var ok = false;
    try { ok = window.confirm("Bạn đang làm bài dở. Thoát về Trang chủ sẽ không lưu bài làm này. Thoát?"); } catch (e) { ok = true; }
    if (!ok) {
      if (typeof setTimeout === "function") {
        __tsaGoHomeGuard = true;
        setTimeout(function () { __tsaGoHomeGuard = false; }, 0);
      }
      return;
    }
  }
  ["view-brief", "view-exam", "view-result", "view-review", "view-history", "view-history-review", "view-stagebreak", "view-hsa-stagebreak"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
  var home = document.getElementById("view-home");
  if (home) home.classList.remove("hidden");
  var sub = document.getElementById("topbar-sub");
  if (sub) sub.textContent = "Hệ thống luyện thi trực tuyến";
  var pt = document.getElementById("progress-track");
  if (pt) pt.classList.add("hidden");
  var tt = document.getElementById("topbar-timer");
  if (tt) tt.classList.add("hidden");
  try { window.scrollTo(0, 0); } catch (e) {}
};
