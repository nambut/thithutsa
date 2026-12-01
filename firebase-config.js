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

// Móc TSA_GO_HOME (port 33, cập nhật port 34, 2026-12-01): shell bỏ
// location.reload khi bấm Trang chủ — thay bằng việc gọi móc này khi
// view-home đang ẩn (guard typeof trong shell: goNav, handler nav Trang
// chủ, nút Tài khoản, nút thoát phòng thi #btn-exit-exam).
// Định nghĩa đặt Ở ĐÂY (không nằm trong khối Firebase) để khối Firebase
// giữ nguyên md5 b9a5c3e6 và strip-equality của port không đổi: file này
// được khối Firebase nạp bằng <script src="firebase-config.js"> trước
// khối chính, nên móc có mặt trước mọi lần bấm của người dùng — và shell
// chỉ định nghĩa bản mặc định khi chưa có, nên bản port này vẫn thắng.
// Hành vi: đang LÀM BÀI (các view trong IN_EXAM_VIEWS của shell) thì hỏi
// xác nhận trước khi thoát — bài làm dở sẽ không được lưu (đúng như reload
// cũ bỏ bài); các màn khác (giới thiệu, đã nộp, xem lại, lịch sử) thoát
// thẳng. Thoát thật = gọi window.TSA_STOP_EXAM() để dừng hẳn đồng hồ
// (kẻo tới giờ hết hạn gốc phòng thi tự nộp bài làm dở — giới hạn của
// port 33, shell đã expose móc dừng ở port 34), ẩn mọi view phòng thi,
// hiện lại view-home, trả topbar về mặc định, ẩn thanh tiến trình/đồng
// hồ, dọn modal.
// Lưu ý: móc hỏi bằng confirm() native (không dùng được modal riêng của
// shell vì shellConfirmExit là hàm cục bộ trong shell, không phơi ra
// window; bản mặc định của shell mới dùng modal đó — chỉ chạy khi móc
// port này vắng mặt).
// Chốt chống gọi trùng __tsaGoHomeGuard (port 33) ĐÃ GỠ ở port 34: shell
// đã sửa tận gốc lỗi 2 handler (binding [data-nav] bỏ qua nút trong
// #home-nav) nên 1 lần bấm chỉ gọi móc 1 lần — kiểm chứng bằng test
// noreload-port (ca từ chối chỉ hỏi 1 lần) và test exit-port.
window.TSA_GO_HOME = function () {
  var inProgress = false;
  ["view-exam", "view-stagebreak", "view-thpt-exam", "view-hsa-exam", "view-hsa-stagebreak"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && !el.classList.contains("hidden")) inProgress = true;
  });
  if (inProgress && typeof window.confirm === "function") {
    var ok = false;
    try { ok = window.confirm("Bạn đang làm bài dở. Thoát về Trang chủ sẽ không lưu bài làm này. Thoát?"); } catch (e) { ok = true; }
    if (!ok) return;
  }
  if (typeof window.TSA_STOP_EXAM === "function") {
    try { window.TSA_STOP_EXAM(); } catch (e) {}
  }
  ["view-brief", "view-exam", "view-stagebreak", "view-result", "view-review", "view-history", "view-history-review", "view-hoctoan", "view-thpt-brief", "view-thpt-exam", "view-thpt-result", "view-thpt-review", "view-hsa-brief", "view-hsa-exam", "view-hsa-stagebreak", "view-hsa-result", "view-hsa-review"].forEach(function (id) {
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
  var mr = document.getElementById("modal-root");
  if (mr) mr.innerHTML = "";
  try { window.scrollTo(0, 0); } catch (e) {}
};
